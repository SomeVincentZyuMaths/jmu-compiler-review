'use strict';
const fs = require('node:fs/promises');
const { createReadStream, constants } = require('node:fs');
const { createHash, randomUUID } = require('node:crypto');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

function clean(name) {
  const s = String(name).normalize('NFC').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim().replace(/[. ]+$/, '');
  if (!s || s.length > 170 || /^(con|aux|prn|nul|com\d|lpt\d)(\.|$)/i.test(s)) throw Error('文件名无效');
  return s;
}

function plan(group, records) {
  const tasks = [];
  for (const item of records) {
    const permit = group === '互动课件' ? item.task?.allowdown : item.candownload;
    if (String(permit) !== '1') throw Error('未确认下载许可，跳过整个清单并提示检查：' + item.title);
    if (!item.attachment?.length) throw Error('没有找到附件：' + item.title);
    for (const a of item.attachment) tasks.push({group, name:clean(a.name), title:item.title, attachment:a});
  }
  return tasks;
}

async function inspect(file, expected, name=path.basename(file)) {
  const s = await fs.lstat(file);
  if (!s.isFile() || s.size < 10 || (expected && s.size !== +expected)) throw Error('文件大小与清单不符');
  const fh = await fs.open(file, 'r');
  const head = Buffer.alloc(16), tail = Buffer.alloc(Math.min(65560, s.size));
  try {
    await fh.read(head, 0, head.length, 0);
    await fh.read(tail, 0, tail.length, s.size - tail.length);
  } finally { await fh.close(); }
  const ext = path.extname(name).toLowerCase();
  if (ext === '.pdf' && !(head.subarray(0,5).toString() === '%PDF-' && tail.includes('%%EOF'))) throw Error('PDF 标志缺失');
  if (['.zip','.docx','.xlsx','.pptx'].includes(ext) && !(head.readUInt16LE(0)===0x4b50 && tail.includes(Buffer.from([80,75,5,6])))) throw Error('ZIP 结构标志缺失');
  if (ext === '.exe' && head.subarray(0,2).toString()!=='MZ') throw Error('无效的 EXE 文件头');
  if (/^\s*<(?:html|!doctype)/i.test(head.toString())) throw Error('下载返回了网页');
  const sha = createHash('sha256');
  for await(const chunk of createReadStream(file)) sha.update(chunk);
  return {bytes:s.size,sha256:sha.digest('hex')};
}

async function getOne(page, job, target, temp, previous) {
  const {group,name,attachment:a} = job;
  const url = new URL(a.url);
  if (url.origin !== 'https://ktopenapi.jmu.edu.cn' || !url.pathname.startsWith('/File/download/')) throw Error('非本校附件下载链接');
  const expected = Number(a.orgin_size || 0);
  const file = path.join(target, group, name);
  try {
    const meta = await inspect(file,expected);
    if (previous && previous.sha256 !== meta.sha256) throw Error('原文件可能已修改');
    if (previous && a.date && previous.date !== a.date) throw Error('平台日期有变化');
    return {...meta,existing:true};
  } catch (e) {
    if (e.code !== 'ENOENT') throw Error('同名文件需要检查，已保留原文件');
  }
  const staging = path.join(temp,randomUUID()+'.part');
  let dl;
  try {
    const incoming = page.waitForEvent('download',{timeout:35000}).catch(()=>null);
    const nav = page.goto(a.url,{waitUntil:'commit',timeout:30000}).catch(()=>null);
    [dl] = await Promise.all([incoming,nav]);
    if (!dl) throw Error('浏览器未收到文件');
    await dl.saveAs(staging);
    const meta = await inspect(staging, expected, name);
    await fs.copyFile(staging, file, constants.COPYFILE_EXCL);
    if (process.platform === 'win32' && /\.(zip|exe|docx|pptx|xlsx)$/i.test(name)) {
      // 仅标记为网络来源，不保存包含签名的原始下载地址。
      await fs.writeFile(file + ':Zone.Identifier', '[ZoneTransfer]\r\nZoneId=3\r\n').catch(()=>{});
    }
    return meta;
  } finally {
    if(dl) await dl.delete().catch(()=>{});
    await fs.rm(staging,{force:true}).catch(()=>{});
  }
}

async function transfer(ctx, tasks, target, temp, opts={}) {
  const {parallel=2, progress=()=>{}, old=[]} = opts;
  const used = new Set(), completed=[], failures=[];
  const queue = [...tasks];
  for(const {group,name} of tasks) {
    if(clean(group)!==group || clean(name)!==name) throw Error('不安全的文件名');
    const key = (group + '/' + name).toLowerCase();
    if (used.has(key)) throw Error('清单重名：'+name);
    used.add(key);
    await fs.mkdir(path.join(target,group),{recursive:true});
  }
  async function worker() {
    const pg = await ctx.newPage();
    try {
      while(queue.length) {
        const job = queue.shift();
        const {name,group,title} = job;
        const prior = old.find(o=>o.group===group && o.name===name);
        let error;
        for(let attempt=0;attempt<3;attempt++) {
          try {
            const meta = await getOne(pg,job,target,temp,prior);
            const record = {group,name,title,date:job.attachment.date,bytes:meta.bytes,sha256:meta.sha256};
            completed.push(record);
            progress(record,meta.existing?'已校验':'已保存');
            error=null;
            break;
          } catch(e) {
            error=/^(同名文件|文件大小|浏览器未|非本校|PDF |ZIP |无效的)/.test(e.message)?e.message:'下载异常';
            if (error.startsWith('同名文件') || error.startsWith('非本校')) break;
            if(attempt<2) await delay(1200*(attempt+1));
          }
        }
        if(error) {failures.push({name,group,error});progress({name,group},error);}
        await delay(220);
      }
    } finally { await pg.close().catch(()=>{}); }
  }
  await Promise.all(Array.from({length:Math.min(parallel,tasks.length)},worker));
  return {completed,failures};
}
module.exports = { clean, plan, inspect, transfer };

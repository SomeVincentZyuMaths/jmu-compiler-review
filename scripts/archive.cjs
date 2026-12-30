'use strict';
const path = require('node:path');
const fs = require('node:fs/promises');
const { createHash } = require('node:crypto');
const { clean } = require('./files.cjs');

function time(epoch) {
  if (!+epoch) return '未设置';
  return new Date((Number(epoch)+8*3600)*1000).toISOString().slice(0,16).replace('T',' ');
}
function plain(html) {
  if (!html || /<(?!\/?(?:p|br|span|strong|em|b|i|u|div)\b)/i.test(html)) {
    throw Error('作业包含非文本内容或未返回正文，需查看原页面');
  }
  return html.replace(/<br\b[^>]*>/gi,'\n').replace(/<\/(?:p|div)>/gi,'\n\n')
    .replace(/<[^>]+>/g,'').replace(/&(nbsp|amp|lt|gt|apos|quot);/g,(_,k)=>
      ({nbsp:' ',amp:'&',lt:'<',gt:'>',apos:"'",quot:'"'})[k])
    .replace(/&#(x[0-9a-f]+|\d+);/ig,(_,s)=>String.fromCodePoint(s[0].toLowerCase()==='x'?parseInt(s.slice(1),16):Number(s)))
    .replace(/\r/g,'').replace(/\n{3,}/g,'\n\n').trim();
}
function digest(text) { return createHash('sha256').update(text).digest('hex'); }
const order = (a,b)=>a.name.localeCompare(b.name,'zh-CN',{numeric:true});
async function homeworks(root, list, details, old=[]) {
  const group = '作业', records=[];
  await fs.mkdir(path.join(root,group),{recursive:true});
  if (list.length!==details.length || new Set(list.map(i=>i.title)).size!==list.length) throw Error('作业数量或标题异常');
  for(const item of list) {
    const h = details.find(d=>d.title===item.title);
    if(!h || String(h.endtime)!==String(item.endtime)) throw Error('作业详情不匹配：'+item.title);
    if(h.attachment?.length || h.answer_attachment?.length || h.answer?.trim()) throw Error('该作业新增了附件或解答，请检查：'+item.title);
    const name=clean(h.title+'.md'), file=path.join(root,group,name);
    const content=plain(h.description);
    if(!content) throw Error('正文为空：'+h.title);
    const start=time(item.publish_time), end=time(h.endtime);
    const source=['# '+h.title,'','编译原理 · 个人作业 · 北京时间','',
      '- 开始时间　'+start,'- 截止时间　'+end,'','## 作业原文','',content.replace(/([^\n])\n(?=[^\n])/g,'$1  \n'),''].join('\n');
    const existing=await fs.readFile(file,'utf8').catch(e=>{if(e.code!=='ENOENT')throw e;return null;});
    if(existing!==source) {
      const prev=old.find(o=>o.group===group && o.name===name);
      if(existing!==null && digest(existing)!==prev?.sha256) throw Error('保留本地改动，请先备份：'+name);
      await fs.writeFile(file,source,{flag:existing===null?'wx':'w'});
    }
    records.push({group,name,title:h.title,start,end,bytes:Buffer.byteLength(source),sha256:digest(source),content});
  }
  return records.sort(order);
}
async function publish(root,attachments,assignments) {
  const items=[...attachments].sort((a,b)=>a.group.localeCompare(b.group,'zh-CN')||order(a,b)).concat(assignments.map(({content,...meta})=>meta));
  const counts=Object.fromEntries(['互动课件','作业','资料'].map(k=>[k,items.filter(i=>i.group===k).length]));
  const manifest={course:'编译原理',counts,items};
  await fs.writeFile(path.join(root,'清单.json'),JSON.stringify(manifest,null,2)+'\n');
  return manifest;
}
module.exports = { homeworks, publish, plain, time };

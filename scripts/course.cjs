'use strict';
const path = require('node:path');
const fs = require('node:fs/promises');
const { setTimeout: pause } = require('node:timers/promises');
const files = require('./files.cjs');
const archive = require('./archive.cjs');

const COURSE = 'https://kt.jmu.edu.cn/#/main/classDetail?courseid=MDAwMDAwMDAwMLOcx96Hz7-xhqVyoQ&courserole=0&modulename=CourseContent&submodulename=2,8';
const ID = new URLSearchParams(COURSE.split('?')[1]).get('courseid');
const ORIGIN = 'https://ktopenapi.jmu.edu.cn';
const TITLE = 'h6.info-title:visible';

async function responseFor(page, suffix, click) {
  const [res] = await Promise.all([
    page.waitForResponse(r => {
      const u = new URL(r.url());
      return u.origin===ORIGIN && u.pathname.toLowerCase().endsWith(suffix.toLowerCase())
        && r.request().method()!=='OPTIONS';
    },{timeout:25000}), click()
  ]);
  if (!res.ok()) throw Error('课程读取失败，HTTP '+res.status());
  const body = await res.json();
  if (!body.data) throw Error('没有课程数据，请确认登录状态');
  return body.data;
}

async function readTab(page, label) {
  const button=page.locator('.el-tabs__item:visible').filter({hasText:new RegExp('^'+label+'$')});
  const data=await responseFor(page,'/CourseMeans/getCourseContent',()=>button.click({timeout:10000}));
  if(!Array.isArray(data.list) || data.list.length!==Number(data.total) || data.pageTotal>1) {
    throw Error('平台列表分页或结构已变化，未写入残缺清单：'+label);
  }
  if(data.list.some(v=>v.courseid && v.courseid!==ID)) throw Error('课程不符');
  if(data.list.length) {
    await page.locator(TITLE).filter({hasText:data.list[0].title}).first().waitFor({timeout:10000});
  }
  await pause(320);
  return data.list;
}

async function readHomework(page, item) {
  const link = page.locator(TITLE).filter({hasText:item.title});
  if ((await link.count())!==1 || (await link.innerText()).trim()!==item.title) throw Error('作业标题需要人工确认');
  const h=await responseFor(page,'/Homework/getHomework',()=>link.click({timeout:10000}));
  if(h.title!==item.title || h.courseid!==ID || (h.id && h.id!==item.id)) throw Error('作业详情不匹配');
  const back=page.locator('button.topbar-back-link:visible').filter({hasText:'作业'});
  await back.waitFor({timeout:10000});
  await pause(420);
  const plain=archive.plain(h.description).replace(/\s/g,'');
  const visible=(await page.locator('body').innerText()).replace(/\s/g,'');
  if (!plain || !visible.includes(plain)) throw Error('正文与详情页面不符：'+item.title);
  await back.click({timeout:10000});
  await page.locator(TITLE).first().waitFor({timeout:10000});
  await pause(250);
  return {title:h.title,endtime:h.endtime,description:h.description,attachment:h.attachment,
    answer:h.answer,answer_attachment:h.answer_attachment};
}

async function readCourse(page, log=console.log) {
  await page.goto(COURSE,{waitUntil:'domcontentloaded',timeout:30000});
  await page.getByText('编译原理',{exact:true}).first().waitFor({timeout:30000});
  await page.locator(TITLE).first().waitFor({timeout:20000});
  await pause(450);
  const slides = await readTab(page,'互动课件');
  const materials = await readTab(page,'资料');
  for (const label of ['慕课资料','录屏录像','直播录像']) {
    const extra=await readTab(page,label);
    if (extra.length) throw Error(label+'新增内容，请先检查授权和文件格式');
  }
  const assignments=await readTab(page,'作业');
  log('互动课件 '+slides.length+'，资料 '+materials.length+'，作业 '+assignments.length);
  const details=[];
  for (const item of assignments) {
    details.push(await readHomework(page,item));
    log('已核对 '+item.title);
  }
  return {slides,materials,assignments,details};
}

async function sync(page, root, temp, log=console.log) {
  const {slides,materials,assignments,details}=await readCourse(page,log);
  const jobs=[...files.plan('互动课件',slides), ...files.plan('资料',materials)];
  const old=await fs.readFile(path.join(root,'清单.json'),'utf8')
    .then(s=>JSON.parse(s).items).catch(e=>{if(e.code!=='ENOENT')throw e;return [];});
  const hw=await archive.homeworks(root,assignments,details,old);
  const result=await files.transfer(page.context(),jobs,root,temp,{parallel:3,old,
    progress:({name},s)=>log(s+'  '+name)});
  if(result.failures.length || result.completed.length!==jobs.length) {
    throw Error('存在下载失败或同名冲突，请按提示检查后重跑。旧清单已保留');
  }
  const manifest=await archive.publish(root,result.completed,hw);
  return {manifest, hw};
}
module.exports = {COURSE, readCourse, sync};

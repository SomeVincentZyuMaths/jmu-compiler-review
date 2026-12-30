'use strict';
const path = require('node:path');
const fs = require('node:fs/promises');
const { existsSync } = require('node:fs');
const { execSync } = require('node:child_process');
const { sync } = require('./course.cjs');

const OUT = path.resolve(__dirname, '../download');
const BASE = path.resolve('D:/temp/codex/jmu-compiler');
async function driver(dir) {
  const local = path.join(__dirname, 'node_modules/playwright-core');
  if (existsSync(local)) return require(local);
  for (const name of ['package.json','package-lock.json']) {
    await fs.copyFile(path.join(__dirname,name),path.join(dir,name));
  }
  console.log('正在为这次运行准备 Playwright 驱动…');
  execSync('npm ci --ignore-scripts --no-audit --no-fund', {
    cwd:dir,windowsHide:true,stdio:'inherit',env:{...process.env,TEMP:dir,TMP:dir}
  });
  return require(path.join(dir,'node_modules/playwright-core'));
}
async function run() {
  const chrome = [process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    path.join(process.env.LOCALAPPDATA||'','Google/Chrome/Application/chrome.exe')].find(x=>x&&existsSync(x));
  if (!chrome) throw Error('请安装 Chrome 或指定 CHROME_PATH');
  await fs.mkdir(BASE,{recursive:true});
  const tmp=await fs.mkdtemp(path.join(BASE,'run-'));
  let ctx;
  try {
    const {chromium}=await driver(tmp);
    ctx=await chromium.launchPersistentContext(path.join(tmp,'profile'),{
      executablePath:chrome,chromiumSandbox:true,headless:false,acceptDownloads:true,
      downloadsPath:path.join(tmp,'downloads'),viewport:null,
      args:['--window-size=1320,900','--disable-sync','--no-default-browser-check']
    });
    const page=ctx.pages()[0] || await ctx.newPage();
    await page.goto('https://kt.jmu.edu.cn/',{waitUntil:'domcontentloaded',timeout:45000});
    console.log('请在打开的 Chrome 窗口完成学校认证。登录成功后自动开始，最长等待 10 分钟。');
    const login=page.getByText('登录',{exact:true}).first();
    await login.click({timeout:10000}).catch(()=>{});
    await page.waitForURL(u=>u.origin==='https://kt.jmu.edu.cn' && u.hash.startsWith('#/main'),{timeout:600000});
    await page.getByText('编译原理',{exact:true}).first().waitFor({timeout:12000}).catch(()=>{});
    const {manifest}=await sync(page,OUT,tmp);
    await require('./index.cjs').writeIndex(OUT);
    console.log('下载完成',manifest.counts,OUT);
  } finally {
    if(ctx) await ctx.close().catch(()=>{});
    const real=await fs.realpath(tmp);
    if (path.dirname(real)===await fs.realpath(BASE) && path.basename(real)===path.basename(tmp)
        && /^run-[a-z0-9]{6}$/i.test(path.basename(real)) && !(await fs.lstat(tmp)).isSymbolicLink()) {
      await fs.rm(tmp,{recursive:true,force:true,maxRetries:6,retryDelay:500});
    } else throw Error('临时目录路径变化，已停止清理');
  }
}
if (require.main===module) run().catch(e=>{
  // 浏览器异常可能带有临时签名、自动登录票据等，禁止直接记录原始报错。
  const msg=String(e.message).split('\n')[0];
  console.error('运行中止', /[一-龥]/.test(msg)&&!/(https?:|token|ticket|sign\/)/i.test(msg) ? msg : '请检查网络、浏览器和认证状态。');
  process.exitCode=1;
});
module.exports={driver};

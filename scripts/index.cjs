'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');

const escape=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);
const cn=(s)=>s.replace(/^《编译原理》/,'').replace(/（2026年下半年）/,'').replace(/\.[a-z0-9]+$/i,'').replace(/^（([^（）]+)）$/,'$1');
const size=b=>b>=1048576?(b/1048576).toFixed(1)+' MB':Math.ceil(b/1024)+' KB';
const order=s=>s.replace(/实验([一二三四])/g,(_,k)=>'实验'+('一二三四'.indexOf(k)+1));
const groups=[
  ['互动课件','总复习',/总复习/],['互动课件','课堂讲义',/讲/],['互动课件','实验课件',/实验/],
  ['作业','课后习题',/次作业/],['作业','实验要求',/实验/],
  ['资料','习题答案',/习题答案/],['资料','实践教程',/及实践教程/],
  ['资料','实验报告模板',/模板/],['资料','实验与示例程序',/实验|sample|第\d+章程序/i],
  ['资料','大纲与日历',/教学大纲|教学日历/],['资料','软件工具',/./]
];
async function writeIndex(root, destination=path.join(root,'复习索引.html'), absolute=false) {
  const {items,counts}=JSON.parse(await fs.readFile(path.join(root,'清单.json'),'utf8'));
  for(const i of items) {
    const src=path.resolve(root,i.group,i.name);
    if(!['互动课件','作业','资料'].includes(i.group)||path.dirname(src)!==path.join(root,i.group)) throw Error('清单中有异常路径');
    i.href=escape(absolute?pathToFileURL(src).href:[i.group,i.name].map(encodeURIComponent).join('/'));
    if(i.group==='作业') {
      const md=await fs.readFile(src,'utf8');
      if(createHash('sha256').update(md).digest('hex')!==i.sha256) throw Error('作业与清单不一致，请检查 '+i.name);
      i.content=md.split('## 作业原文\n\n').at(-1).trim();
    }
  }
  const leftover=new Set(items);
  function row(item) {
    const {name,href,group,bytes,end,content}=item;
    const short=escape(cn(name));
    const ext=escape(path.extname(name).slice(1).toUpperCase());
    const search=escape([group,name,content||'',end||''].join(' '));
    const open='<div class="row" data-search="'+search+'">';
    if(group==='作业') {
      const simple=/^(第\d+题\s*)+$/.test(content);
      const title='<strong>'+short+'</strong><span class="time">截止 '+escape(end)+'</span>';
      const md='<a class="md" href="'+href+'" download>保存原文 ↓</a>';
      if(simple) {
        const nums=content.match(/第\d+题/g).map(n=>'<b>'+n.match(/\d+/)[0]+'</b>').join('');
        return open+'<div class="work">'+title+'<div class="nums">题号 '+nums+'</div>'+md+'</div></div>';
      }
      return open+'<details><summary>'+title+'<span class="expand">查看要求</span></summary><div class="text">'+escape(content)+'</div>'+md+'</details></div>';
    }
    const format='<span class="format '+ext+'">'+ext+'</span>';
    const desc='<span class="fname">'+escape(name.endsWith('.pdf')?cn(name):name)+'</span>';
    const right='<small>'+size(bytes)+'</small>';
    if(ext==='EXE') return open+'<div class="file" title="程序仅标记位置，未运行">'+format+desc+'<span class="warn">已保存至资料文件夹</span>'+right+'</div></div>';
    return open+'<a class="file" href="'+href+'" title="'+escape(name)+'" '+(ext==='PDF'?'target="_blank" rel="noopener"':'download')+'>'+format+desc+right+'<span class="arrow">'+(ext==='PDF'?'↗':'↓')+'</span></a></div>';
  }
  const parts=[];
  for(const [section,label,re] of [...groups,...Object.keys(counts).map(k=>[k,'其他',/./])]){
    const values=[...leftover].filter(i=>i.group===section && re.test(i.name));
    if (!values.length) continue;
    values.sort((a,b)=>order(a.name).localeCompare(order(b.name),'zh-CN',{numeric:true}));
    values.forEach(i=>leftover.delete(i));
    const extra=label==='实验要求'?'<span class="hint">点击展开原文</span>':label==='课后习题'?'<span class="hint">按老师发布的题号列出</span>':'';
    parts.push('<section data-group="'+section+'"><h2><span>'+section+'</span>'+label+'<em>'+values.length+'</em>'+extra+'</h2>'+values.map(row).join('')+'</section>');
  }
  if(leftover.size) throw Error('仍有内容未索引');
  const nav=Object.entries({'全部':items.length,...counts}).map(([label,n])=>
    '<button data-filter="'+label+'" aria-pressed="'+(label==='全部')+'">'+label+' <span>'+n+'</span></button>').join('');
  const template=await fs.readFile(path.join(__dirname,'index.template.html'),'utf8');
  const html=template.replace('<!--NAV-->',()=>nav).replace('<!--ROWS-->',()=>parts.join('\n'));
  await fs.writeFile(destination,html);
}
module.exports = {writeIndex};
if(require.main===module) writeIndex(path.resolve(__dirname,'../download')).catch(e=>{console.error(e.message);process.exitCode=1;});

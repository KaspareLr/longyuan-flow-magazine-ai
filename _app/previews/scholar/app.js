(()=>{
const catalogURL=new URL('catalog.json',document.currentScript.src)
const host=document.querySelector('#view-academic')
// Clicking the current route doesn't cause a hashchange.
document.querySelector('a[data-route="academic"]')?.addEventListener('click',event=>{
 if(!host.classList.contains('active') || event.defaultPrevented || event.button!==0 ||
    event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return
 event.preventDefault()
 window.scrollTo({top:0,behavior:'instant'})
})
// A reload should show the heading, while history navigation keeps its position.
if(/^#\/academic(?:[?]|$)/.test(location.hash) &&
   performance.getEntriesByType('navigation')[0]?.type==='reload'){
 window.addEventListener('pageshow',()=>{
  requestAnimationFrame(()=>{
   if(host.classList.contains('active'))window.scrollTo({top:0,behavior:'instant'})
  })
 },{once:true})
}
const el=document.createElement('div')
el.id='scholar'
host.append(el)
// Keep page-level wheel gestures from other views out of the results.
// Passive listeners leave scrolling and browser zoom to the browser.
el.addEventListener('wheel',event=>{
 if(!event.ctrlKey && Math.abs(event.deltaY)>Math.abs(event.deltaX))event.stopPropagation()
},{passive:true})
const $=s=>el.querySelector(s), text=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=n=>'<i aria-hidden="true" class="iconfont icon-'+n+'"></i>'
const arrow=icon('Arrow_Down')
let papers=[],tab=0,page=1,q='',titleTerm='',wordTerm='',order=0,subject='',years=[],sources=[],author='',journal='',ready=false
const sorts=['相关度','时间降序','时间升序']
el.innerHTML=`<header><h1>从一个问题，<wbr>走向有依据的理解。</h1><p>发现文献、整理线索，让研究和阅读在这里连接。</p>
<form id="sch-query">
<input aria-label="检索内容" placeholder="输入篇名、关键词、作者或刊名" autocomplete="off">
<button type="button" id="advanced" aria-controls="more-search" aria-expanded="false">${icon('Fliter')}<span>高级检索</span></button>
<div id="more-search" hidden>
<label>篇名<input name="paperTitle" placeholder="输入篇名中的文字" autocomplete="off"></label>
<label>关键词<input name="paperWord" placeholder="输入关键词或主题词" autocomplete="off"></label>
<label>作者<input name="author" placeholder="请输入作者姓名" autocomplete="off"></label>
<label>来源期刊<span class="sch-choice"><input name="journal" role="combobox" aria-autocomplete="list" placeholder="请选择或输入期刊名称" autocomplete="off">${arrow}</span></label>
<div class="date-range"><span>发表时间</span><div class="sch-choice"><input readonly role="combobox" placeholder="不限" name="start" aria-label="起始年份">${arrow}</div>至<div class="sch-choice"><input readonly role="combobox" placeholder="不限" name="end" aria-label="结束年份">${arrow}</div></div><div id="year-error" role="alert" hidden>结束年份不能早于起始年份</div>
</div>
<div class="query-actions"><button class="btn-text" id="clear-advanced" type="button" hidden>重置条件</button><button class="submit">检索</button></div></form>
<div class="topics"><span>热门研究方向</span>${['人工智能','城市','数字经济'].map(t=>'<button data-term="'+t+'">'+t+'</button>').join('')}</div></header>
<div class="workspace"><aside><div class="side-head"><h2>筛选条件</h2><button class="btn-text" id="clear">重置</button></div><div id="facets"></div></aside>
<section class="results"><div class="result-bar"><div class="tabs"></div><div class="info"><span role="status"></span><button data-menu="sort" aria-expanded="false">相关度 ${arrow}</button></div></div><div id="records"></div>
<div class="cs-page sch-pages"><nav class="cf-pagination" aria-label="文献分页"><button>上一页</button><span></span><button>下一页</button></nav></div></section></div>`
const form=$('#sch-query'),input=$('#sch-query > input'),advanced=$('#more-search')
const {paperTitle,paperWord,author:byAuthor,journal:byJournal,start,end}=form.elements
let fromYear='',toYear=''
function showAdvanced(open){
 advanced.hidden=!open
 $('.topics').hidden=open
 $('#clear-advanced').hidden=!open
 form.classList.toggle('expanded',open)
 $('#advanced').setAttribute('aria-expanded',open)
}
function syncAdvanced(){
 paperTitle.value=titleTerm
 paperWord.value=wordTerm
 byAuthor.value=author
 byJournal.value=journal
 start.value=fromYear
 end.value=toYear
 $('#year-error').hidden=true
 const count=[titleTerm,wordTerm,author,journal,fromYear||toYear].filter(Boolean).length
 $('#advanced span').textContent='高级检索'+(count?' · '+count:'')
}
function resetAdvanced(){
 titleTerm=wordTerm=author=journal=fromYear=toYear=''
 syncAdvanced()
}
for(const year of [start,end])year.onchange=()=>$('#year-error').hidden=true

const terms='区域一体化 消费中心城市 经济发展 支点效应 首发经济 城市商业 跨境电商 数字经济 经济增长 技术创新 产业升级 可持续发展 人工智能 新质生产力 数据分析 大数据 计算机 软件工程 新闻传播 乡村振兴 社会治理 新媒体 信息安全 商业模式 消费需求 消费市场 公共空间 城市更新 市场营销 企业管理 人才培养 中小企业 数字化转型 供应链 人力资源 电子商务 金融服务 网络安全 云计算 教学改革 高质量发展 城市 经济'.split(' ')
function classify(p){
 if(p.subject)return p.subject
 const j=p.journal
 if(/商论|粮食|管理/.test(j))return '经济'
 if(/医学/.test(j))return '医药卫生'
 if(/社|求是|民主/.test(j))return '社会科学'
 if(/新闻/.test(j))return '文化与传播'
 return '工业技术'
}
const query=p=>[p.title,p.words.join(' '),p.authors,p.journal,p.abstract].join(' ').toLowerCase()
function matches(p,skip){
 const includes=(value,term)=>term.toLowerCase().split(/\s+/).every(w=>value.toLowerCase().includes(w))
 return includes(p.search,q)&&includes(p.title,titleTerm)&&includes(p.words.join(' '),wordTerm)
 &&includes(p.authors,author)&&includes(p.journal,journal)
 &&(!fromYear||p.year>=+fromYear)&&(!toYear||p.year<=+toYear)
 &&(skip==='subject'||!subject||p.area===subject)&&(skip==='year'||!years.length||years.includes(String(p.year)))&&(skip==='journal'||!sources.length||sources.includes(p.journal))
}
function facets(){
 const old=[...el.querySelectorAll('details')].map(d=>d.open)
 $('#facets').innerHTML=['subject','year','journal'].map((k,i)=>{
 const list=papers.filter(p=>matches(p,k)), count=new Map()
 papers.forEach(p=>count.set(k==='subject'?p.area:String(p[k]),0))
 list.forEach(p=>{const v=k==='subject'?p.area:String(p[k]);count.set(v,count.get(v)+1)})
 const items=[...count].sort((a,b)=>i===1?b[0]-a[0]:b[1]-a[1])
 if(!i)items.unshift(['',list.length])
 return `<details ${(old[i]??(i<2&&innerWidth>760))?'open':''}><summary>${['学科分类','发表年份','来源期刊'][i]} ${arrow}</summary>${items.map(([v,n])=>i===0?`<button data-sub="${text(v)}" aria-pressed="${v===subject}">${text(v)||'全部学科'}<small>${n}</small></button>`:`<label><input type="checkbox" name="${k}" value="${text(v)}" ${(i===1?years:sources).includes(v)?'checked':''}>${text(v)}<small>${n}</small></label>`).join('')}</details>`
 }).join('')
}
function paper(p){
 return `<article data-id="${p.id}"><h3><a href="${p.url}" target="_blank" rel="noopener">${text(p.title)}</a></h3>
 <div class="meta">${p.author?text(p.author)+'<em></em>':''}${text(p.journal)}　${p.year} 年第 ${p.number} 期</div>
 ${p.abstract?'<p><b>摘要</b>'+text(p.abstract)+'</p>':''}
 ${p.words.length?'<div class="words"><span>'+(p.keywords?'关键词':'主题词')+'</span>'+p.words.map(t=>'<button data-term="'+text(t)+'">'+text(t)+'</button>').join('')+'</div>':''}
 </article>`
}
function journalRow(p){
 const name=text(p.journal)
 return `<a class="cf-result cs-result-杂志" data-j="${name}" href="https://qkw-test.qikan.com.cn/#/issue/${encodeURIComponent(p.issueId)}">
 <img class="cf-cover cf-cover-杂志" loading="lazy" src="https://qkw-test.qikan.com.cn/api/v1/issues/${encodeURIComponent(p.issueId)}/cover" alt="">
 <div class="cs-result-copy"><div><small>杂志</small><h3>${name}</h3></div>
 <small class="cs-result-meta">${p.year}年第${p.number}期</small></div></a>`
}
$('#records').addEventListener('error',e=>{
 if(e.target.matches('img.cf-cover'))e.target.hidden=true
},true)
function render(reset=true){
 if(reset)page=1
 facets()
 $('.tabs').innerHTML=['发现文献','期刊导航'].map((t,i)=>'<button data-tab="'+i+'" aria-pressed="'+(tab===i)+'">'+t+'</button>').join('')
 let rows=papers.filter(p=>matches(p))
 const score=p=>q?Number(p.title.toLowerCase().includes(q)):0
 rows.sort((a,b)=>order?(order===1?1:-1)*(b.year-a.year||b.number-a.number):score(b)-score(a))
 if(tab===1)rows=[...new Map(rows.map(p=>[p.journal,p])).values()]
 const pages=Math.max(1,Math.ceil(rows.length/10));page=Math.min(page,pages)
 $('.info span').textContent=ready?'共 '+rows.length+(tab===1?' 种期刊':' 篇文献'):'正在读取文献…'
 $('[data-menu=sort]').hidden=tab===1
 $('#records').className=tab===1?'cs-page':''
 $('#records').innerHTML=rows.slice((page-1)*10,page*10).map(tab===1?journalRow:paper).join('')||(ready?'<div class="cf-empty">没有匹配结果　<button id="back">查看全部文献</button></div>':'')
 $('.sch-pages').hidden=pages<=1
 $('.cf-pagination span').textContent=page+'/'+pages
 $('.cf-pagination button').disabled=page===1
 $('.cf-pagination button:last-child').disabled=page===pages
}
function placeholder(){input.placeholder=innerWidth<=760?'输入检索内容':'输入篇名、关键词、作者或刊名'}
placeholder()
window.addEventListener('resize',placeholder)
function search(){
 closeMenu()
 if(!advanced.hidden){
  if(start.value&&end.value&&+start.value>+end.value){
   $('#year-error').hidden=false
   end.focus()
   return
  }
  titleTerm=paperTitle.value.trim()
  wordTerm=paperWord.value.trim()
  author=byAuthor.value.trim()
  journal=byJournal.value.trim()
  fromYear=start.value
  toYear=end.value
  syncAdvanced()
  showAdvanced(false)
 }
 q=input.value.trim().toLowerCase()
 tab=0
 render()
}
form.onsubmit=e=>{e.preventDefault();search()}
$('#clear-advanced').onclick=()=>{resetAdvanced();render()}
$('#advanced').onclick=()=>{
 if(!advanced.hidden)syncAdvanced()
 showAdvanced(advanced.hidden)
}
form.onkeydown=e=>{
 if(!e.defaultPrevented&&e.key==='Escape'&&!advanced.hidden&&!e.isComposing){
  syncAdvanced()
  showAdvanced(false)
  $('#advanced').focus()
 }
}
function clear(){subject='';sources=[];years=[];resetAdvanced();render()}
$('#clear').onclick=clear
$('#facets').onchange=e=>{const a=e.target.name==='year'?years:sources,v=e.target.value;e.target.checked?a.push(v):a.splice(a.indexOf(v),1);render()}
const menu=document.createElement('div')
menu.className='cs-select-menu'
menu.id='sch-options'
menu.popover='manual'
menu.role='listbox'
document.body.append(menu)
let trigger=null,active=-1,journals=[],dates=[]
const controls=[...el.querySelectorAll('[data-menu]'),byJournal,start,end]
function closeMenu(){
 if(!trigger)return
 trigger.setAttribute('aria-expanded','false')
 trigger.removeAttribute('aria-activedescendant')
 menu.hidePopover()
 trigger=null
 active=-1
}
function highlight(i){
 const items=menu.querySelectorAll('[role=option]')
 if(!items.length)return
 active=(i+items.length)%items.length
 items.forEach((o,n)=>o.classList.toggle('keyboard',n===active))
 trigger.setAttribute('aria-activedescendant',items[active].id)
 items[active].scrollIntoView({block:'nearest'})
}
function options(b,typing=false){
 if(trigger!==b)closeMenu()
 trigger=b
 const sort=b.dataset.menu==='sort',journalBox=b===byJournal
 const items=sort?sorts:journalBox?journals.filter(j=>!typing||j.includes(b.value.trim())):['',...dates]
 const selected=sort?sorts[order]:b.value
 active=-1
 b.removeAttribute('aria-activedescendant')
 menu.innerHTML=items.map((v,i)=>'<button type="button" tabindex="-1" id="sch-opt-'+i+'" role="option" aria-selected="'+(v===selected)+'">'+text(v||'不限')+'</button>').join('')||'<span role="status">没有匹配的期刊</span>'
 const r=b.getBoundingClientRect()
 const below=innerHeight-r.bottom-14,above=r.top-14
 const up=below<Math.min(200,items.length*40+24)&&above>below
 menu.style.maxHeight=Math.min(288,Math.max(60,up?above:below))+'px'
 menu.style.width=Math.min(innerWidth-16,Math.max(r.width,sort?144:0))+'px'
 if(!menu.matches(':popover-open'))menu.showPopover()
 menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,sort?r.right-menu.offsetWidth:r.left))+'px'
 menu.style.top=(up?r.top-menu.offsetHeight-6:r.bottom+6)+'px'
 menu.scrollTop=0
 b.setAttribute('aria-expanded','true')
 ;[...menu.querySelectorAll('button')].forEach((o,i)=>o.onclick=()=>{
  closeMenu()
  if(sort){
   b.innerHTML=items[i]+' '+arrow
   order=i;render()
  }else{
   b.value=items[i]
   b.dispatchEvent(new Event('change',{bubbles:true}))
   b.focus({preventScroll:true})
  }
 })
}
menu.onmousedown=e=>e.preventDefault()
for(const b of controls){
 b.setAttribute('aria-controls',menu.id)
 b.setAttribute('aria-haspopup','listbox')
 b.setAttribute('aria-expanded','false')
 b.onclick=()=>trigger===b?closeMenu():options(b)
 b.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Tab'){closeMenu();return}
  if(e.key==='Escape'&&trigger){e.preventDefault();closeMenu();return}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   if(trigger!==b)options(b)
   highlight(active<0?(e.key==='ArrowDown'?0:-1):active+(e.key==='ArrowDown'?1:-1))
  }else if(e.key==='Enter'&&trigger===b&&active>=0){
   e.preventDefault()
   menu.children[active].click()
  }else if((b===start||b===end)&&['Enter',' '].includes(e.key)){
   e.preventDefault();b.click()
  }
 }
}
byJournal.oninput=()=>options(byJournal,true)
document.addEventListener('pointerdown',e=>{
 if(trigger&&!menu.contains(e.target)&&!trigger.contains(e.target))closeMenu()
})
for(const ev of ['scroll','resize','hashchange'])window.addEventListener(ev,closeMenu)
el.onclick=e=>{
 const b=e.target.closest('button,a[data-j]');if(!b)return
 const d=b.dataset
 if(d.tab!=null){tab=+d.tab;render()}
 if(d.sub!=null){subject=d.sub;render()}
 if(d.j){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();sources=[d.j];tab=0;render();$('.results').scrollIntoView()}
 if(d.term||b.id==='back'){input.value=d.term||'';if(!d.term)clear();search();$('.results').scrollIntoView()}
 if(b.closest('.cf-pagination')){page+=b=== $('.cf-pagination button')?-1:1;render(false);$('.results').scrollIntoView()}

}
async function load(){
 try{
 papers=await (await fetch(catalogURL)).json()
 for(const p of papers){
 p.authors=p.author||'';p.area=classify(p);p.url='https://qkw-test.qikan.com.cn/#/article/'+encodeURIComponent(p.id)
 p.words=[...new Set(p.keywords?p.keywords.split(/[;；:：,，、\s]+/).filter(Boolean):terms.filter(t=>(p.title+p.abstract).includes(t)&&!terms.some(u=>u!==t&&u.includes(t)&&(p.title+p.abstract).includes(u))))].slice(0,5)
 p.search=query(p)
 }
 journals=[...new Set(papers.map(p=>p.journal))].sort((a,b)=>a.localeCompare(b,'zh'))
 dates=[...new Set(papers.map(p=>String(p.year)))].sort((a,b)=>b-a)
 if(trigger)options(trigger)
 ready=true;render()
 }catch{ $('.info span').innerHTML='读取失败　<button class="btn-text">重试</button>';$('.info span button').onclick=load }
}
load()
})()

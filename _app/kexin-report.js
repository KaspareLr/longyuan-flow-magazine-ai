// Local fixtures only. No retrieval, model calls or account transactions.
(()=>{
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const icon=name=>`<i aria-hidden="true" class="iconfont icon-${name}"></i>`
 const sample='新能源车销量上涨、利润率下降，是竞争力增强还是价格战加剧？'
  const tableTools='<div class="kr-table-head"><div class="kr-actions">'+[['table-copy','Copy','复制表格'],['csv','Download','下载 CSV'],['expand','zoom','展开表格']].map(([a,n,t])=>`<button data-kr="${a}" title="${t}" aria-label="${t}">${icon(n)}${a==='table-copy'?'复制':a==='csv'?'下载':'放大'}</button>`).join('')+'<span role="status"></span></div></div>'
 // Visible search results from Wenkoo conversation 2135267086594420737.
 // Empty host = journal. A leading "-" records the globe shown instead of a favicon.
 const evSearch=[
  ['新能源汽车 行业 2025年 销量 利润率 下滑 乘用车 毛利率',[
   ['-www.sohu.com','七大车企业绩拆解：销量不再决定利润，出海与高端化成“新引擎”','https://www.sohu.com/a/1005624449_260616?scm=10001.7746_13-119000.0.0-0-0-0.0#1'],
   ['m.sohu.com','七大车企业绩拆解：销量不再决定利润，出海与高端化成“新引擎”','https://m.sohu.com/a/1005624449_260616/?pvid=000115_3w_a#1'],
   ['cqcb.com','七大车企业绩拆解：销量不再决定利润，出海与高端化成“新引擎”-上游新闻 汇聚向上的力量','https://www.cqcb.com/news/64/2026-04-05/6109564.html#1'],
   ['finance.sina.com.cn','“增量不增利”压力显现 278家汽车行业上市公司年报透露供应链新考题','https://finance.sina.com.cn/wm/2026-04-30/doc-inhwftwn6242809.shtml?cref=cj#1'],
   ['','经济中国新能源汽车销量天花板有多高？'],
   ['d.drcnet.com.cn','告别单一造车模式，新能源车企借力AI跃迁','https://d.drcnet.com.cn/?version=emerging&docid=8289653&leafid=18548&chnid=4805#1'],
   ['finance.sina.com.cn','中国车企的盈利能力笼罩阴影','https://finance.sina.com.cn/wm/2026-04-07/doc-inhtseyy3549849.shtml#1'],
   ['','2025年国产新能源汽车销量1649万辆'],
   ['autoreview.com.cn','主流车企年度财报出炉，到底谁在真赚钱？','https://autoreview.com.cn/m/show_article-25881.html#1'],
   ['','新能源汽车的“大目标”'],
   ['','2025新能源乘用车型销量排行榜'],
   ['iautodaily.com','“有销量就有利润”的时代，彻底结束了丨一句话点评','https://www.iautodaily.com/news/review/youxiaoliangjiuyoulirundeshidaichedijieshulegunyijuhua/#1'],
   ['m.163.com','七大新能源车企业绩解析：比亚迪领跑，“蔚小理”承压，出海高端化成新引擎','https://m.163.com/dy/article/KQNGRMS205568W0A.html?spss=adap_pc#1'],
   ['','主流车企年度财报出炉，到底谁在真赚钱？'],
   ['mp.weixin.qq.com','车企正沦为电池厂“打工人”｜远光灯','http://mp.weixin.qq.com/s?__biz=MjM5OTA0Mzc2MA==&mid=2651473353&idx=1&sn=b15852035526137f2ec167446715d978#1'],
   ['','2025年新能源 汽车产业盘点'],
   ['','合力破解“亏本卖车”难题'],
   ['','2025城市新能源汽车销量排行榜'],
   ['','2025中国汽车行业十大年度热点'],
   ['','2025年11月国产新能源汽车销量182.3万辆']
  ]],
  ['新能源车企 销量增长 利润率下降 规模效应 价格战',[
   ['jiemian.com','零跑和小鹏卖更多的车，赚更少的钱','https://www.jiemian.com/article/15362586.html#1'],
   ['','上半年谁是挖金能手？'],
   ['','极度内卷下,新能源车只剩出海一条王道?'],
   ['pro.huxiu.com','汽车产业，正在重写利润公式','https://pro.huxiu.com/article/4873516.html?type=text#1'],
   ['','新能源车企自始就没有舒适区'],
   ['-nev.ofweek.com','汽车进入规模不经济时代','https://nev.ofweek.com/2026-11/ART-71008-8420-30713671.html#1'],
   ['21jingji.com','拆解比亚迪的利润账：压力之下，钱去哪了','https://www.21jingji.com/article/20260402/herald/8ce31ca6f42046dc55ad9278398bb452.html#1'],
   ['stcn.com','蔚小理零，距离真正的安全区还有多远','https://stcn.com/article/detail/3704066.html#1'],
   ['','新能源汽车产业链“吸金兽”'],
   ['m.tmtpost.com','销量向好，新势力为何还在亏钱？-钛媒体官方网站','https://m.tmtpost.com/8051936.html#1'],
   ['','“价格战”同时开启全球化战略新能源车企如何内外兼修'],
   ['stcn.com','新势力半年考 零跑狂卖35万辆登顶 多数车企折戟半年KPI','https://stcn.com/article/detail/4001440.html#1'],
   ['','新能源汽车走到新赛点　车企掌门人如何破浪而上？'],
   ['','中国车企风险预警'],
   ['','新能源汽车行业的三条残酷事实'],
   ['','汽车股何以集体暴跌？'],
   ['','车企鏖战2024“油电之争”见分晓'],
   ['-english.scio.gov.cn',"China's EV makers seek new formula for growth amid intensifying competition",'http://english.scio.gov.cn/in-depth/2026-12/21/content_118821929.html'],
   ['english.news.cn',"Xinhua Headlines-Yearender: China's EV makers seek new formula for growth amid intensifying competition",'https://english.news.cn/20261219/9d6ba9c678a748058aac1fb4d05c7127/c.html'],
   ['bloomberg.com','BYD, Chery-Led China Auto Exports Boom Comes With $270 Billion Cost','https://www.bloomberg.com/graphics/2026-chery-byd-china-automakers-export-boom-cost/?utm_campaign=trueanthem&utm_content=business&utm_medium=social&utm_source=linkedin#1']
  ]]
 ]
 const searchRows=evSearch.flatMap(g=>g[1])
 const sources=evSearch.flatMap(([query,rows])=>rows.map(([host,title,url])=>[
  title,'',host.replace(/^-/,'')||'龙源期刊数据集','',query,host,url
 ]))
 // Local reading notes, indexed by search result (including duplicate titles).
 const notes={
  1:'将七家车企的销量与利润放在一起看，出海和高端车型的贡献是理解盈利差异的两个切入点。',
  2:'相同的销量增长，背后可能是低价车型放量，也可能是高端车型占比提高。两种增长对应的利润空间不同。',
  3:'278 家汽车行业上市公司的年报显示，营收与归母净利润走势出现背离。整车厂的降价压力还会沿供应链传导。',
  20:'零跑和小鹏的交付量都在增长。对比两家公司的毛利率、车型结构与服务收入，可以看到销量和盈利之间的差距。',
  38:'新能源汽车在国内市场和海外出货中的占比提高。竞争从单纯的规模扩张，逐渐延伸到产品质量、价值与技术创新。',
  37:'在竞争加剧的背景下，车企需要在技术投入、产品价值与盈利能力之间寻找新的平衡。',
  26:'拆分比亚迪的国内和海外业务，可以看到终端降价与海外市场毛利率的不同影响。',
  6:'终端让利压低成交价，零部件成本上升又挤压了单车利润。两端同时承压，销量增加也未必带来利润增长。',
  27:'判断新势力车企是否进入安全区，除了交付规模，还要看毛利率、经营现金流和持续盈利能力。'
 }
 for(const [i,note] of Object.entries(notes))sources[i][1]=note
 const title='📌 核心判断：销量增长与利润率下滑的背离'
 const intro='销量增长与利润率下滑可以同时发生。价格战直接压缩了单车利润，但不同企业的竞争力正在分化。'
 const body=`<h1>${title}</h1>
 <p>新能源车企在2025年至2026年期间呈现出显著的“增量不增利”特征。<strong>价格战压力加大是导致利润率下滑的首要直接原因，但这并不完全等同于竞争力的削弱。</strong>部分头部企业通过高端化、出海和产业链垂直整合，在规模扩张的同时维持了相对健康的盈利结构。[2][4]</p>
 <h2>📊 行业宏观数据：规模扩张与利润萎缩并存</h2>
 <ul><li><strong>销量与渗透率：</strong>2025年中国汽车销量达3440万辆，其中新能源汽车销量1649万辆，同比增长28.2%。[8]</li>
 <li><strong>利润率触底：</strong>A股278家汽车上市公司营收同比增长约7.14%，归母净利润却同比下降4.73%。[4]</li>
 <li><strong>单车均价下行：</strong>2025年中国乘用车平均销售价格为17万元，较2024年下降8%。[14]</li></ul>
 <h2>⚔️ 压力之源：价格战与成本上行的双重挤压</h2>
 <p>利润率下滑并非单一因素所致，而是终端价格战与上游成本反弹共同作用的结果。</p>
 <ul><li><strong>终端让利：</strong>为争夺市场份额，车企推出限时一口价等促销活动，销量上涨的同时，实际成交价下降。[7]</li>
 <li><strong>规模效应减弱：</strong>当存储芯片等零部件供应紧张时，新增采购量反而可能需要支付更高溢价。[26]</li>
 <li><strong>原材料价格波动：</strong>电池成本上升时，车企在价格战中难以将成本转嫁给消费者。[15]</li></ul>
 <h2>🏆 分化表现：竞争力增强的结构性证据</h2>
 <p>销量增长若伴随毛利率的稳定或提升，则更能说明竞争力的增强。</p>
 @tools<div class="kr-table"><table aria-label="车企表现对比"><thead><tr><th>企业</th><th>2025年关键表现</th><th>盈利能力分析</th><th>竞争力体现</th></tr></thead><tbody>
 <tr><td><strong>赛力斯</strong></td><td>营收1650.54亿元 (+13.69%)</td><td>净利润59.57亿元，毛利率28.8% [2]</td><td><strong>高端化：</strong>依托问界系列提升产品溢价。</td></tr>
 <tr><td><strong>奇瑞</strong></td><td>营收3002.87亿元 (+11.3%)</td><td>净利润190.19亿元 (+34.6%) [2]</td><td><strong>出海：</strong>海外单车均价比国内高1.47万元。</td></tr>
 <tr><td><strong>比亚迪</strong></td><td>营收8039.65亿元 (+3.46%)</td><td>净利润326.19亿元 (-18.97%) [27]</td><td><strong>全产业链优势：</strong>垂直整合和海外高毛利缓冲国内降价压力。</td></tr>
 <tr><td><strong>零跑</strong></td><td>交付59.66万辆 (+103.1%)</td><td>净利润5.4亿元，毛利率14.5% [21]</td><td><strong>成本控制：</strong>通过性价比实现规模突破并盈利。</td></tr>
 <tr><td><strong>小鹏</strong></td><td>营收767.2亿元 (+87.7%)</td><td>净亏损11.4亿元，毛利率18.9% [21]</td><td><strong>技术变现：</strong>通过技术授权寻找新增长点。</td></tr>
 </tbody></table></div>
 <h2>💡 结论与建议</h2>
 <p><strong>结论：</strong>新能源车企销量增长但利润率下滑，主要说明价格战压力加大、传统规模效应的边际收益递减。判断一家企业的竞争力是否增强，还要看它能否在销量增长的同时维持或改善盈利结构。</p>
 <ol><li><strong>关注产品结构。</strong>区分降价带来的短期放量与高端车型带来的溢价。[3]</li>
 <li><strong>比较海外业务。</strong>核对海外单车均价和毛利率能否抵消国内压力。[27]</li>
 <li><strong>核对供应链成本。</strong>观察关键零部件价格变化对单车成本的影响。[26]</li>
 <li><strong>关注现金流与账期。</strong>结合经营现金流和供应商付款周期判断增长能否持续。[4][28]</li></ol>`
 // Assign display numbers in first-citation order, then append uncited results.
 const order=[...new Set([...Array.from(body.matchAll(/\[(\d+)\]/g),m=>Number(m[1])-1),...sources.keys()])]
 const resultIds=new Map(order.map((id,i)=>[searchRows[id],i]))
 const orderedSources=order.map(i=>sources[i])
 const readNote='正在读取相关来源，核对原文中的信息。'
 const blocks=[
  ['analysis','先对照销量、成交价与利润率，再比较不同车企的盈利结构。'],
  ['search',evSearch],
  ['analysis',readNote],['read',[1,'dycy20260912',2,3,20]],
  ['analysis',readNote],['read',[38,'dycy20260902',37,26]],
  ['analysis',readNote],['read',[6,'dycy20260904',27]],
  ['analysis','现有证据已覆盖 2025 年和 2026 年前三季度，足以支撑核心判断。我先归纳已确认的发现和剩下的口径问题。'],
  ['report',body]
 ]
 function build(){return {online:true,mode:'深度搜索',sources:orderedSources,title,intro,blocks}}
 const articles=new Map(window.clubEditorialArticleData.map(a=>[a.id,a]))
 const excerpts={
  1:'其中六家车企实现盈利、一家亏损，多家净利润下滑',
  2:'赛力斯、比亚迪等通过高端化战略打造产品差异化优势',
  3:'资本市场关注的重点，也正从销量和营收扩展至毛利率、经营现金流以及供应链付款周期等经营指标。',
  20:'卖出更多汽车，却变得越来越难直接换来更多利润。',
  38:'the industry has continued to make technological strides, from ultra-fast charging to intelligent driving',
  37:'competition increasingly centers on vehicle quality and value',
  26:'比亚迪的营收、利润一路狂飙三年后，首次踩下了利润的刹车。',
  6:'低价位车型的销量增加，车载电池和驾驶辅助功能等的研发投资也在增加，挤压了车企利润。',
  27:'而“蔚小理零”这四家真正意义上的头部新势力，总交付175.84万辆，在整个市场中占比10.66%。'
 }
 function prose(article){
  return article.blocks.map(b=>{
   if(b.type==='figure')return `<figure><img loading="lazy" src="${esc(b.src)}" alt="${esc(b.alt||'')}" width="${b.width}" height="${b.height}">${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:''}</figure>`
   return b.type==='heading'?`<h3>${esc(b.text)}</h3>`:`<p>${esc(b.text)}</p>`
  }).join('')
 }
 const issue='第一财经 · 2026年 · 第9期'
 const byline=a=>[issue,...a.authors].join(' · ')
 const cite=i=>`<ag-reference-part><button class="kr-cite" aria-haspopup="dialog" aria-expanded="false" data-source="${i}" aria-label="查看信源 ${i+1}">${i+1}</button></ag-reference-part>`
 function glyph(host){
  if(!host)return icon('Paper')
  if(host.startsWith('-'))return icon('btnj')
  return `<i class="wk-site iconfont icon-btnj"><img hidden referrerpolicy="no-referrer" src="https://${esc(host)}/favicon.ico" alt="" onload="this.parentElement.classList.remove('iconfont','icon-btnj');this.hidden=false" onerror="this.remove()"></i>`
 }
 const renderBlock={
  analysis:text=>`<details class="kr-process"><summary>${icon('RMYD-Yunjieyue4')}查看研究过程${icon('Arrow_Down')}</summary><p>${esc(text)}</p></details>`,
  search:groups=>`<div class="wk-grid">${groups.map(([query,rows])=>`<article class="ag-card"><div class="ag-card-query"><span>${esc(query)}</span></div><div class="wk-results wk-ev-results">${rows.map(row=>`<button data-read="${resultIds.get(row)}" title="${esc(row[1])}">${glyph(row[0])}<span>${esc(row[1])}</span></button>`).join('')}</div></article>`).join('')}</div>`,
  read:ids=>`<div class="wk-reads">${ids.map(i=>{
   const article=articles.get(i)
   const [name,note,site,,,host]=article?[article.title]:sources[i]
   const content=article?`<small>${esc(byline(article))}</small>${prose(article)}`:
    `<small>${esc(site)} · 原文节选</small><p>“${esc(excerpts[i])}”</p><p>${esc(note)}</p>`
   return `<details><summary><i class="wk-paper">${glyph(host)}</i><span>${esc(name)}</span><button class="wk-full-title" data-read="${article?i:order.indexOf(i)}">${esc(name)}</button>${icon('Arrow_Down')}</summary><div class="kr-source"><div class="kr-feature">${content}</div></div></details>`
  }).join('')}</div>`,
  report:markup=>`<expert-block data-block-kind="report"><data-report-body><ag-text-part><stream-markdown class="kr-body">${markup.replace(/\[(\d+)\]/g,(_,n)=>cite(order.indexOf(n-1))).replaceAll('@tools',tableTools)}</stream-markdown></ag-text-part></data-report-body></expert-block>`
 }
 function html(r){
  const d=build(r)
  const tools=[['copy','Copy','复制'],['share','Share1','分享'],['export','Upload','导出'],['sources','Info','查看信源']]
  return `<section class="kr-report wk-report"><div class="kr-note">${d.mode}${r.time?' · '+esc(r.time):''}</div>
   ${d.blocks.map(([type,value])=>renderBlock[type](value)).join('')}
   <div class="kr-actions">${tools.map(([a,n,t])=>`<button data-kr="${a}">${icon(n)}${t}</button>`).join('')}<span role="status"></span></div></section>`
 }
 const dialog=document.createElement('dialog')
 dialog.className='kr-dialog'
 dialog.setAttribute('aria-label','可信研究详情')
 document.body.append(dialog)
 function watchEdges(root,scroller){
  root.stopEdgeWatch?.()
  const controller=new AbortController()
  const observer=new ResizeObserver(entries=>{
   for(const {target} of entries)update(target.closest('.kr-table')||scroller)
  })
  function update(el){
   if(!el)return
   if(el===scroller)el.classList.toggle('kr-scrolled',el.scrollTop>1)
   const more=el===scroller?el.scrollHeight-el.clientHeight-el.scrollTop:el.scrollWidth-el.clientWidth-el.scrollLeft
   el.classList.toggle('kr-more',more>1)
  }
  for(const el of [...root.querySelectorAll('.kr-table'),scroller].filter(Boolean)){
   el.addEventListener('scroll',()=>update(el),{passive:true,signal:controller.signal})
   observer.observe(el)
   observer.observe(el===scroller?root:el.querySelector('table'))
   update(el)
  }
  root.stopEdgeWatch=()=>{observer.disconnect();controller.abort();scroller?.classList.remove('kr-more','kr-scrolled')}
 }
 function show(title,body,wide=false){
  dialog.className='kr-dialog'+(wide?' kr-wide':'')
  dialog.setAttribute('aria-label',title)
  dialog.innerHTML=`<header><strong>${title}</strong><button aria-label="关闭">${icon('Close')}</button></header>${body}`
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.showModal()
  dialog.scrollTop=0
  watchEdges(dialog)
  dialog.addEventListener("close",dialog.stopEdgeWatch,{once:true})
 }
 const copyStates=new WeakMap()
 async function copy(text,button){
  copyStates.get(button)?.restore()
  try{await navigator.clipboard.writeText(text)}
  catch{
   const field=document.createElement('textarea')
   field.value=text
   const parent=dialog.open?dialog:document.body
   field.style.cssText='position:fixed;top:0;opacity:0;width:100px;height:30px'
   parent.append(field);field.focus({preventScroll:true});field.select()
   let ok=false
   try{ok=document.execCommand('copy')}catch{}
   field.remove()
   if(!ok){
    if(!dialog.open)show('手动复制','<p>浏览器未允许直接写入剪贴板，请复制下方内容。</p><textarea readonly></textarea>')
    const area=dialog.querySelector('textarea')||dialog.appendChild(document.createElement('textarea'))
    area.value=text;area.select();return
   }
  }
  if(!button.isConnected)return
  copyStates.get(button)?.restore()
  const original=[...button.childNodes]
  const width=button.style.width
  const label=button.getAttribute('aria-label')
  button.style.width=button.getBoundingClientRect().width+'px'
  button.setAttribute('aria-label','已复制')
  button.textContent='已复制'
  function restore(){
   clearTimeout(timer)
   button.replaceChildren(...original)
   button.style.width=width
   if(label===null)button.removeAttribute('aria-label')
   else button.setAttribute('aria-label',label)
   copyStates.delete(button)
  }
  const timer=setTimeout(restore,1600)
  copyStates.set(button,{restore})
 }
 function plain(q,r){
  const d=build(r)
  const node=document.createElement('div')
  node.innerHTML=html(r)
  node.querySelectorAll('.kr-cite').forEach(b=>b.replaceWith('['+b.textContent+']'))
  const body=[...node.querySelectorAll('.kr-body :is(h1,h2,h3,p,li,tr)')].map(e=>e.cells?[...e.cells].map(c=>c.textContent).join('\t'):e.textContent)
  return [d.mode,q,...body,'信源',...d.sources.map(([t,p],i)=>'['+(i+1)+'] '+t+'　'+p)].join('\n\n')
 }
 function choices(anchor,labels,selected,choose){
  if(anchor.getAttribute('aria-expanded')==='true'){
   document.getElementById(anchor.getAttribute('aria-controls'))?.hidePopover()
   return
  }
  const menu=document.createElement('div')
  menu.id='kr-choice-'+anchor.dataset.kr
  menu.popover='manual'
  menu.className='kr-choices'
  menu.setAttribute('role','menu')
  menu.setAttribute('aria-label',anchor.title||anchor.textContent)
  anchor.setAttribute('aria-controls',menu.id)
  anchor.setAttribute('aria-expanded','true')
  const items=labels.map((text,i)=>{
   const item=document.createElement('button')
   item.type='button'
   item.textContent=text
   if(i===selected && anchor.dataset.kr==='library')item.insertAdjacentHTML('beforeend',icon('Check'))
   item.setAttribute('role',selected<0?'menuitem':'menuitemradio')
   if(selected>=0)item.setAttribute('aria-checked',String(i===selected))
   item.onclick=()=>{menu.hidePopover();anchor.focus({preventScroll:true});choose(i)}
   menu.append(item)
   return item
  })
  menu.onkeydown=e=>{
   if(!['ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault()
   items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
  }
  const events=new AbortController()
  const opts={capture:true,signal:events.signal}
  function outside(e){
   if(!menu.contains(e.target)&&!anchor.contains(e.target))menu.hidePopover()
  }
  document.addEventListener('pointerdown',outside,opts)
  document.addEventListener('focusin',outside,opts)
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();menu.hidePopover();anchor.focus()}
  },opts)
  window.addEventListener('hashchange',()=>menu.hidePopover(),opts)
  menu.onbeforetoggle=e=>{
   if(e.newState!=='closed')return
   events.abort()
   anchor.setAttribute('aria-expanded','false')
   anchor.removeAttribute('aria-controls')
   queueMicrotask(()=>menu.remove())
  }
  document.body.append(menu)
  menu.showPopover()
  const place=()=>{
   const r=anchor.getBoundingClientRect()
   const bottom=Math.min(innerHeight,anchor.closest('.ai-scroll,.kr-document')?.getBoundingClientRect().bottom||innerHeight)
   if(!anchor.isConnected||r.bottom<0||r.top>bottom)return menu.hidePopover()
   const up=bottom-r.bottom<menu.offsetHeight+16&&r.top>bottom-r.bottom
   menu.style.left=Math.max(8,Math.min(r.left,innerWidth-menu.offsetWidth-8))+'px'
   menu.style.top=Math.max(8,up?r.top-menu.offsetHeight-8:r.bottom+8)+'px'
  }
  place()
  items[Math.max(0,selected)].focus({preventScroll:true})
  window.addEventListener('resize',place,{signal:events.signal})
  window.addEventListener('scroll',place,{capture:true,signal:events.signal})
 }
 function libraryPicker(form){
  const toggle=form.elements.knowledge
  const label=toggle.closest('label')
  const picker=document.createElement('button')
  picker.type='button'
  picker.className='kx-pill kr-library'
  picker.setAttribute('aria-haspopup','menu')
  picker.setAttribute('aria-expanded','false')
  picker.dataset.kr='library'
  const sync=()=>{
   const name=toggle.checked?(form.dataset.library==='academic'?'学术期刊库':'龙源期刊库'):'知识库关闭'
   picker.innerHTML='<span class="kx-label-full">'+name+'</span><span class="kx-label-short">'+(toggle.checked?'知识库':'已关闭')+'</span>'+icon('Arrow_Down')
   picker.title=name
   picker.classList.toggle('active',toggle.checked)
  }
  label.after(picker)
  form.addEventListener('change',sync)
  form.addEventListener('librarysync',sync)
  sync()
  picker.onclick=()=>{
   if(picker.getAttribute('aria-expanded')==='true'){
    document.getElementById(picker.getAttribute('aria-controls'))?.hidePopover()
    return
   }
   choices(picker,['龙源期刊库','学术期刊库','不使用知识库'],!toggle.checked?2:form.dataset.library==='academic'?1:0,i=>{
    form.dataset.library=i===1?'academic':'all'
    toggle.checked=i!==2
    toggle.dispatchEvent(new Event('change',{bubbles:true}))
    sync()
   })
  }
 }
 function bind(thread,c){
  closeDrawer()
  const form=thread.closest('.ai-main').querySelector('.ai-composer')
  if(form.elements.knowledge&&!form.querySelector('.kr-library'))libraryPicker(form)
  const scroller=thread.closest('.ai-scroll')
  watchEdges(thread,scroller)
  const jump=document.createElement('div')
  jump.className='kr-jump'
  jump.innerHTML='<button title="回到顶部" aria-label="回到顶部">'+icon('Arrow_Top')+'</button><button title="跳到最新" aria-label="跳到最新">'+icon('Arrow_Down')+'</button>'
  jump.firstChild.onclick=()=>scroller.scrollTop=0
  jump.lastChild.onclick=()=>scroller.scrollTop=scroller.scrollHeight
  scroller.parentNode.querySelector('.kr-jump')?.remove()
  scroller.after(jump)
  thread.querySelectorAll('[data-kr=export]').forEach(el=>{
   el.setAttribute('aria-haspopup','menu')
   el.setAttribute('aria-expanded','false')
  })
  thread.onpointerover=event=>{
   const b=event.target.closest('.kr-cite')
   if(!b||event.pointerType!=='mouse'||b.getAttribute('aria-expanded')==='true')return
   const turn=b.closest('[data-report]')
   const d=build(c.messages[+turn.dataset.report].report)
   openCitation(b,citationCard(d,+b.dataset.source),i=>openSource(thread,d,i),true)
  }
  thread.onclick=event=>{
   const b=event.target.closest('[data-kr],[data-source],[data-read]')
   if(!b)return
   const i=Number(b.closest('[data-report]').dataset.report)
   const q=c.messages[i-1].text,r=c.messages[i].report,d=build(r)
   const turn=b.closest('[data-report]')
   const status=(b.closest('.kr-actions')||turn.querySelector('.kr-actions:last-child')).querySelector('[role=status]')
   const table=turn.querySelector('table')
   const cells=[...(table?.rows||[])].map(row=>[...row.cells].map(c=>c.textContent))
   const read=i=>openSource(thread,d,i)
   if(b.dataset.read!=null)return read(articles.has(b.dataset.read)?b.dataset.read:+b.dataset.read)
   dialog.onclick=e=>{
    const target=e.target.closest('[data-read]')
    if(target){dialog.close();read(+target.dataset.read)}
   }
   if(b.dataset.source!=null&&b.getAttribute('aria-expanded')==='true'&&!document.querySelector('.kr-preview[data-hover]'))return dismissCitation()
   if(b.dataset.source!=null)return openCitation(b,citationCard(d,+b.dataset.source),read)
   switch(b.dataset.kr){
    case 'sources':{
     const used=new Set([...turn.querySelectorAll('.kr-cite')].map(el=>+el.dataset.source))
     return showSources(d,used)
    }
    case 'table-copy':return copy(cells.map(row=>row.join('\t')).join('\n'),b)
    case 'csv':return download('研究数据表.csv',new Blob(['\ufeff'+cells.map(row=>row.join(',')).join('\r\n')],{type:'text/csv'}))
    case 'expand':{
     const content='<div class="kr-body kr-table">'+table.outerHTML+'</div>'
     show(table.getAttribute('aria-label')||'数据表',d.online?'<div class="wk-report">'+content+'</div>':content,true)
     dialog.onclick=e=>{
      const ref=e.target.closest('[data-source]')
      if(ref){dialog.close();read(+ref.dataset.source)}
     }
     return
    }
    case 'question':return copy(q,b)
    case 'copy':return copy(plain(q,r),b)
    case 'export':{
     return choices(b,['长图 PNG','Markdown','PDF（打印另存）','Word（RTF）'],-1,
      format=>exportReport(format,plain(q,r),d,cells,status))
    }
    case 'share':{
     const url=new URL(location.pathname,location.origin)
     url.hash='/search?'+new URLSearchParams({from:'kexin',example:JSON.stringify(r)})
     show('分享报告','<p>链接包含问题和研究设置，仅限能访问本站的人打开。</p><textarea readonly aria-label="分享链接"></textarea><button class="btn-text">复制链接</button> <span role="status"></span>')
     dialog.querySelector('textarea').value=url.href
     dialog.querySelector('.btn-text').onclick=()=>copy(url.href,dialog.querySelector('.btn-text'))
    }
   }
  }
 }
 let dismissCitation=()=>{}
 function showSources(d,used){
  dismissCitation()
  dialog.className='kr-dialog wk-sources'
  dialog.setAttribute('aria-label','信源列表')
  dialog.innerHTML=`<header>
    <div class="wk-heading">
     <h2>信源列表</h2>
     <div class="wk-count"><span>共 ${d.sources.length} 个信源</span><span>文中引用 ${used.size} 个</span></div>
    </div>
    <div class="wk-tools">
     <label><input type="checkbox" checked>仅显示文中引用</label>
     <button class="wk-close" aria-label="关闭信源列表" autofocus>${icon('Close')}</button>
    </div>
   </header>
   <div class="wk-list">${d.sources.map((_,i)=>`
    <article class="kr-citation" data-cited="${used.has(i)}">${citationCard(d,i,true)}</article>`).join('')}</div>`
  const filter=dialog.querySelector('input'),list=dialog.querySelector('.wk-list')
  // Each card occupies its own height plus the gutter. Keep citation order in the DOM.
  const cards=[...list.children]
  function layout(){
   const heights=cards.map(card=>card.offsetHeight)
   const gap=parseFloat(getComputedStyle(list).columnGap)
   cards.forEach((card,i)=>{if(heights[i])card.style.gridRowEnd='span '+(heights[i]+gap)})
  }
  const observer=new ResizeObserver(layout)
  dialog.addEventListener('close',()=>observer.disconnect(),{once:true})
  function apply(){
   list.querySelectorAll('[data-cited=false]').forEach(el=>el.hidden=filter.checked)
   layout()
   list.scrollTop=0
  }
  filter.onchange=apply
  dialog.querySelector('.wk-close').onclick=()=>dialog.close()
  dialog.showModal()
  apply()
  cards.forEach(card=>observer.observe(card))
 }
 const journalDetails=new Map([
  ['主流车企年度财报出炉，到底谁在真赚钱？',{
   publication:'汽车纵横 · 2026年 · 第5期',info:'热点追踪 · 马瑶 · 6584字',
   abstract:'2025年，中国汽车行业全年销量达3400万辆，新能源渗透率突破50，产业发展迈上新台阶。然而在激烈市场竞争下，行业整体利润率仅4.1，偏低的盈利水平，已成为制约行业高质量发展的核心…'
  }]
 ])
 function citationCard(d,i,numbered=false){
  const [title,note,site,,,host,url]=d.sources[i]
  const journal=!url&&journalDetails.get(title)
  const abstract=journal?.abstract||note
  const origin=url?`${glyph(host)}${esc(site)}`:esc(site)
  return `<div class="kr-origin">${numbered?`<b>${i+1}</b>`:''}${origin}</div>
   <button class="kr-title" data-read="${i}">${esc(title)}</button>
   ${abstract?`<p>${esc(abstract)}</p>`:''}
   ${journal?`<div class="kr-biblio"><div>${esc(journal.publication)}</div>${esc(journal.info)}</div>`:''}
   <div class="kr-preview-foot"><small>${url?'网页':journal?'已精读':'期刊文章'}</small><button class="kr-full" data-read="${i}">${url?'打开原文':'查看详情'}</button></div>`
 }
 function openCitation(anchor,body,read,hover=false){
  dismissCitation()
  const pop=document.createElement('div')
  pop.className='kr-preview kr-citation'
  pop.setAttribute('role','dialog')
  pop.setAttribute('aria-label','引用信源')
  pop.innerHTML=body
  document.body.append(pop)
  const scroll=anchor.closest('.ai-scroll,.kr-document')
  const events=new AbortController()
  const opts={signal:events.signal}
  let timeout
  if(hover){
   pop.dataset.hover=''
   for(const target of [anchor,pop]){
    target.addEventListener('pointerenter',()=>clearTimeout(timeout),opts)
    target.addEventListener('pointerleave',()=>{timeout=setTimeout(close,260)},opts)
   }
  }
  function close(){
   clearTimeout(timeout)
   events.abort()
   anchor.setAttribute('aria-expanded','false')
   pop.remove()
   dismissCitation=()=>{}
  }
  dismissCitation=close
  function place(){
   const r=anchor.getBoundingClientRect()
   const bar=document.querySelector('.topbar')?.getBoundingClientRect()
   const top=Math.max(10,scroll.getBoundingClientRect().top+6,bar && bar.height<innerHeight/2 ? bar.bottom+6 : 0)
   const bottom=Math.min(innerHeight-10,scroll.getBoundingClientRect().bottom-6)
   if(!anchor.isConnected||r.bottom<top||r.top>bottom)return close()
   const below=bottom-r.bottom-8,above=r.top-top-8
   pop.style.maxHeight=Math.max(above,below)+'px'
   const up=below<pop.offsetHeight && above>below
   const left=Math.max(10,Math.min(innerWidth-pop.offsetWidth-10,r.left+r.width/2-pop.offsetWidth/2))
   pop.style.left=left+'px'
   pop.style.top=(up?r.top-pop.offsetHeight-8:r.bottom+8)+'px'
  }
  anchor.setAttribute('aria-expanded','true')
  place()
  scroll.addEventListener('scroll',place,{...opts,capture:true})
  window.addEventListener('resize',place,opts)
  document.addEventListener('pointerdown',e=>{
   if(!pop.contains(e.target)&&!anchor.contains(e.target))close()
  },opts)
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){
    e.preventDefault();e.stopImmediatePropagation();close();anchor.focus({preventScroll:true})
   }
  },{...opts,capture:true})
  pop.onclick=e=>{
   const link=e.target.closest('[data-read]')
   if(link){close();read(+link.dataset.read)}
  }
  if(!hover)pop.querySelector('button').focus({preventScroll:true})
 }
 function closeDrawer(){
  dismissCitation()
  document.querySelector('.kr-drawer')?.remove()
 }
 window.addEventListener('hashchange',closeDrawer)
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&document.querySelector('.kr-drawer')){
   e.preventDefault();closeDrawer()
  }
 },true)
 function openSource(thread,d,i){
  const url=d.sources[i]?.[6]
  if(url){
   window.open(url,'_blank','noopener,noreferrer')
   return
  }
  closeDrawer()
  const drawer=document.createElement('aside')
  drawer.className='kr-drawer'
  drawer.setAttribute('aria-label','文献详情')
  const article=articles.get(i)||articles.get('dycy20260912')
  drawer.innerHTML=`<header><span role="status"></span><button class="btn-text">${icon('Copy')}复制</button><button aria-label="关闭文献详情">${icon('Close')}</button></header>
   <article class="kr-reader">
    <div class="kr-issue"><strong>第一财经</strong><span>2026年 第9期</span></div>
    <div class="kr-article-head"><h2>${esc(article.title)}</h2>
     ${article.authors.length?`<div class="kr-meta">${esc(article.authors.join('、'))}</div>`:''}
    </div>
    <div class="kr-prose">${prose(article)}</div>
   </article>`
  drawer.querySelector('header button:last-child').onclick=closeDrawer
  drawer.querySelector('.btn-text').onclick=()=>copy([article.title,byline(article),...article.blocks.map(b=>b.text||b.caption)].filter(Boolean).join('\n\n'),drawer.querySelector('.btn-text'))
  thread.closest('.ai-workspace').append(drawer)
  drawer.querySelector('header button:last-child').focus({preventScroll:true})
 }
 function download(name,blob){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name;link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 function exportReport(format,text,d,cells,status){
  const name='可信研究报告'
  if(format===1){
   const markdown=text.split('\n\n').map(line=>{
    if(line===d.title)return '# '+line
    if(/^\d+\. /.test(line))return '## '+line
    if(line.includes('\t'))return null
    return line
   })
   const grid=cells.map(row=>'| '+row.join(' | ')+' |')
   grid.splice(1,0,'| --- | --- | --- | --- |')
   const at=markdown.indexOf(null)
   if(at>=0)markdown.splice(at,0,grid.join('\n'))
   return download(name+'.md',new Blob([markdown.filter(Boolean).join('\n\n')],{type:'text/markdown;charset=utf-8'}))
  }
  if(format===3){
   const body=text.replace(/[^ -~]|[{}\\]/g,c=>c==='\n'?'\\par\n':c==='\t'?'\\tab ':'\\u'+(c.charCodeAt(0)<<16>>16)+'?')
   return download(name+'.rtf',new Blob(['{\\rtf1\\ansi\\uc1\\fs24 '+body+'}'],{type:'application/rtf'}))
  }
  if(format===2){
   const frame=document.createElement('iframe')
   frame.hidden=true
   document.body.append(frame)
   const doc=frame.contentDocument
   doc.title=name
   doc.body.innerHTML='<style>body{font:14px/1.7 sans-serif;overflow-wrap:anywhere}h2{break-after:avoid}td{border:1px solid #ccc;padding:7px}table{border-collapse:collapse}</style>'
   for(const line of text.split('\n\n')){
    if(line.includes('\t')){
     if(line===cells[0].join('\t'))doc.body.insertAdjacentHTML('beforeend','<table>'+cells.map(row=>'<tr>'+row.map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>').join('')+'</table>')
    }else{
     const el=doc.createElement(line===d.title?'h1':/^\d+\. /.test(line)?'h2':'p')
     el.textContent=line;doc.body.append(el)
    }
   }
   frame.contentWindow.onafterprint=()=>frame.remove()
   frame.contentWindow.print()
   return
  }
  const canvas=document.createElement('canvas')
  canvas.width=1440
  const ctx=canvas.getContext('2d')
  const lines=[]
  for(const p of text.split('\n\n')){
   const bold=p===d.title||/^\d+\. /.test(p)
   const font=bold?'bold 38px sans-serif':'28px sans-serif'
   ctx.font=font
   let line=''
   for(const c of p.replaceAll('\t','     ')){
    if(ctx.measureText(line+c).width>1270){lines.push([font,line]);line=''}
    line+=c
   }
   lines.push([font,line],[font,''])
  }
  canvas.height=lines.length*49+130
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.fillStyle='#131921'
  lines.forEach(([font,line],i)=>{ctx.font=font;ctx.fillText(line,80,100+i*49)})
  canvas.toBlob(blob=>{if(blob)download(name+'.png',blob);else status.textContent='长图过大，请导出 Markdown'})
 }
 function shared(raw){
  if(raw==="ev")return {q:"新能源车销量上涨、利润率下降，是竞争力增强还是价格战加剧？",root:"",knowledge:true,web:true,deep:false,library:"all"}
  if(raw==="classroom")return {q:sample,root:"",knowledge:true,web:false,deep:false,library:"all"}
  try{
   const {q,root,deep,knowledge,web,library}=JSON.parse(raw)
   if(typeof q==='string'&&q.trim()&&q.length<=4000&&typeof root==='string'&&root.length<=4000)
    return {q,root,library:library==="academic"?"academic":"all",deep:!!deep,knowledge:!!knowledge,web:!!web}
  }catch{}
 }
 function showOverviewReport(panel,thread,report){
  const d=build(report)
  const markup=d.blocks.find(([type])=>type==='report')[1]
  panel.innerHTML=`<div class="kr-map"><div class="kr-orbit"></div></div>
   <article class="kr-turn"><div class="kr-report">${renderBlock.report(markup.replaceAll('@tools',''))}</div></article>`
  const read=i=>openSource(thread,d,i)
  panel.onpointerover=e=>{
   const button=e.target.closest('.kr-cite')
   if(!button||e.pointerType!=='mouse'||button.getAttribute('aria-expanded')==='true')return
   openCitation(button,citationCard(d,+button.dataset.source),read,true)
  }
  panel.onclick=e=>{
   const button=e.target.closest('.kr-cite')
   if(!button)return
   dismissCitation()
   read(+button.dataset.source)
  }
  panel.scrollTop=0
 }
 window.kxReport={showOverviewReport,libraryPicker,closeDrawer,html,build,bind,shared,sample}
})()

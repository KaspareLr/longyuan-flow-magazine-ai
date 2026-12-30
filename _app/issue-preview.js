/* Existing historical directory/details become an issue preview stream. */
(()=>{
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const issueEdition='2026年09期',issuePrice=48;
 function fullArticle(a){const id=a.url?.match(/dycy\d+/)?.[0];return (window.clubEditorialArticleData||[]).find(x=>x.id===id||x.title===a.title);}
 function issueExcerpt(content){
  const total=content.reduce((length,block)=>length+(block.type==='paragraph'?block.text.length:0),0);
  const budget=Math.min(560,Math.floor(total*0.7));
  let remaining=budget;
  const excerpt=[];
  for(const block of content){
   if(remaining<=0)break;
   if(block.type!=='paragraph'){
    if(block.type!=='figure'||!excerpt.some(item=>item.type==='figure'))excerpt.push(block);
    continue;
   }
   if(block.text.length<=remaining){
    excerpt.push(block);
    remaining-=block.text.length;
    continue;
   }
   const text=block.text.slice(0,remaining);
   const end=Math.max(text.lastIndexOf('。'),text.lastIndexOf('！'),text.lastIndexOf('？'));
   if(end>=remaining*0.55)excerpt.push({...block,text:text.slice(0,end+1)});
   else if(remaining>40)excerpt.push({...block,text:text.slice(0,-1).trimEnd()+'…'});
   break;
  }
  while(excerpt.at(-1)?.type==='heading')excerpt.pop();
  return excerpt;
 }
 function blocks(a,content){
  return content.map(b=>b.type==='figure'?`<figure><img src="${esc(b.src)}" alt="${esc(b.alt||b.caption||a.title+'配图')}" loading="lazy" ${b.width?`width="${b.width}"`:''} ${b.height?`height="${b.height}"`:''}>${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:''}</figure>`:b.type==='heading'?`<h2>${esc(b.text)}</h2>`:`<p>${esc(b.text)}</p>`).join('');}
 function trial(a){const id=a.url?.match(/dycy\d+/)?.[0];return (window.clubIssueTrialData||[]).find(x=>x.id===id||x.title===a.title);}
 function trialBody(a){const sample=trial(a);return sample?sample.paragraphs.map(p=>`<p>${esc(p)}</p>`).join(''):`<p>${esc(a.summary||a.excerpt||'试读内容暂未加载。')}</p>`;}
 function previewBody(a){
  const full=fullArticle(a);
  return full?blocks(a,issueExcerpt(full.blocks)):trialBody(a);
 }
 const mobileDirectory=matchMedia('(max-width:760px)');
 let railFrame=0,directoryState=null,directoryDialog=null;
 function openMobileDirectory(toggle,slot){
  const rail=slot.querySelector('.portal-toc');
  if(!rail)return;
  const dialog=document.createElement('dialog');
  dialog.className='reader-directory-dialog issue-directory-dialog';
  dialog.id='issue-directory-modal';
  dialog.setAttribute('aria-label','本期目录');
  dialog.innerHTML='<header class="reader-directory-heading"><h2>本期目录</h2><button type="button" aria-label="关闭目录" autofocus><i class="iconfont icon-Close" aria-hidden="true"></i></button></header><div class="reader-directory-body"></div>';
  dialog.querySelector('.reader-directory-body').append(rail);
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  function restore(){
   slot.append(rail);
   dialog.remove();
   directoryDialog=null;
   document.body.classList.remove('issue-directory-open');
   toggle.setAttribute('aria-expanded','false');
   toggle.setAttribute('aria-controls','issue-preview-directory');
   if(toggle.isConnected&&mobileDirectory.matches)toggle.focus({preventScroll:true});
  }
  dialog.addEventListener('close',restore,{once:true});
  document.body.append(dialog);
  directoryDialog=dialog;
  document.body.classList.add('issue-directory-open');
  toggle.setAttribute('aria-expanded','true');
  toggle.setAttribute('aria-controls','issue-directory-modal');
  dialog.showModal();
  rail.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
 }
 mobileDirectory.addEventListener('change',()=>directoryDialog?.close());
 function syncCurrentArticle(){
  if(!directoryState)return;
  const {articles,links,rail}=directoryState;
  const readingLine=Math.max(145,Math.min(180,innerHeight*.23));
  let index=0;
  for(let i=1;i<articles.length;i++){
   if(articles[i].getBoundingClientRect().top>readingLine)break;
   index=i;
  }
  const current=links.get(String(index));
  if(directoryState.current!==current){
   directoryState.index=index;
   for(const button of directoryState.arrows){
    const next=index+Number(button.dataset.issueStep);
    button.disabled=!articles[next];
    button.title=button.disabled?(next<0?'已经是第一篇':'已经是最后一篇'):button.getAttribute('aria-label')+'：'+articles[next].querySelector('h1').textContent;
   }

   directoryState.current?.removeAttribute('aria-current');
   current?.setAttribute('aria-current','page');
   directoryState.current=current;
  }
  if(!current||directoryState.revealed===current||!rail.clientHeight)return;
  directoryState.revealed=current;
  const scroller=rail.querySelector("nav");
  const box=scroller.getBoundingClientRect(),row=current.getBoundingClientRect(),style=getComputedStyle(scroller);
  const top=box.top+(parseFloat(style.scrollPaddingTop)||16);
  const bottom=box.top+scroller.clientHeight-(parseFloat(style.scrollPaddingBottom)||16);
  if(row.top<top||row.bottom>bottom){
   scroller.scrollTop+=(row.top+row.bottom-top-bottom)/2;
  }
 }

 const railOffsets=new WeakMap();
 function updateRails(){
  railFrame=0;
  if(!document.body.classList.contains('issue-preview-page'))return;
  syncCurrentArticle();
  const top=document.querySelector('.issue-purchase-top,.issue-stream-heading');
  if(top){
   const boundary=document.querySelector('.site-header')?.getBoundingClientRect().bottom||0;
   const identity=directoryState?.rail.querySelector('.reader-resource');
   if(identity){
    const pinned=top.getBoundingClientRect().bottom<=boundary;
    if(identity.classList.contains('is-pinned')!==pinned){
     identity.classList.toggle('is-pinned',pinned);
     directoryState.revealed=null;
     scheduleRails();
    }
    const edition=editionOf(directoryState.issue.list[directoryState.index]);
    const label=identity.querySelector('small');
    if(label&&label.textContent!==edition)label.textContent=edition;
   }
   const docked=top.getBoundingClientRect().bottom<=boundary-240;
   const dock=document.querySelector('body > .issue-purchase-entry');
   if(dock){
    dock.inert=!docked;
    dock.classList.toggle('is-docked',docked);
    top.inert=docked;
   }
  }
  const footer=document.querySelector('.club-site-footer');
  if(!footer)return;
  const boundary=footer.getBoundingClientRect().top-16;
  const rails=document.querySelectorAll('.issue-toc-slot > .portal-toc,.reader-guide-widget .pe-chat,.issue-directory-toggle');
  for(const rail of rails){
   const previous=railOffsets.get(rail)||0;
   const fixed=getComputedStyle(rail).position==='fixed'&&rail.getClientRects().length;
   const nominalBottom=rail.getBoundingClientRect().bottom-previous;
   const offset=fixed?Math.min(0,boundary-nominalBottom):0;
   railOffsets.set(rail,offset);
   rail.style.setProperty('--issue-rail-offset',offset+'px');
  }
 }
 function scheduleRails(){
  if(!railFrame)railFrame=requestAnimationFrame(updateRails);
 }
 window.addEventListener('scroll',scheduleRails,{passive:true});
 window.addEventListener('resize',()=>{if(directoryState)directoryState.revealed=null;scheduleRails();});
 function refreshIssuePurchase(){
  const purchase=document.querySelector('.issue-purchase-top [data-issue-purchase]');
  if(purchase){
   const owned=window.qikanDSU.ownsIssue('第一财经',issueEdition);
   const dock=document.querySelector('body > .issue-purchase-entry');
   if(dock)dock.hidden=owned;
   purchase.disabled=Boolean(owned);
   purchase.textContent=owned?'已购买':'购买本期';
  }
  window.syncReaderGuide?.();
 }
 window.addEventListener('club-session-change',()=>{
  refreshIssuePurchase();
  if(!directoryState)return;
  preservePosition(()=>{
   directoryState.articles.forEach((article,index)=>{
    const item=clubArticleDetail.infoAt(index);
    article.querySelector('.issue-preview-reading').innerHTML=reading(item);
    const saved=clubSession.read('savedArticles',[]).some(entry=>(entry.title||entry)===item.title);
    const button=article.querySelector('[data-save-article]');
    button.setAttribute('aria-pressed',String(saved));
    button.setAttribute('aria-label',button.title=saved?'取消收藏文章':'收藏文章');
    button.querySelector('i').className='iconfont club-local-icon '+(saved?'icon-StarFill':'icon-Star');
    article.querySelector('[data-save-label]').textContent=saved?'已收藏':'收藏文章';
   });
  });
 });
 function capturePosition(){
  const article=directoryState?.articles[directoryState.index];
  if(!article)return ()=>{};
  const anchor=[...article.querySelectorAll('h1,.portal-prose p,figure')].find(el=>el.getBoundingClientRect().bottom>=110)||article;
  const before=anchor.getBoundingClientRect().top,top=article.getBoundingClientRect().top;
  return ()=>{
   const delta=anchor.isConnected?anchor.getBoundingClientRect().top-before:article.getBoundingClientRect().top-top;
   if(article.isConnected)window.scrollBy({top:delta,behavior:'instant'});
   scheduleRails();
  };
 }
 function preservePosition(change){
  const restore=capturePosition();
  change();
  restore();
 }
 document.addEventListener('click',event=>{
  if(event.target.closest('.issue-preview-stream [data-reader-font-cycle]'))requestAnimationFrame(capturePosition());
 },true);
 let demoBody;
 function editionOf(item){
  return item.journalIssueLabel||item.issueLabel||issueEdition;
 }
 function reading(item){
  if(item.rid&&item.rid!=='第一财经'){
   const locked=(item.rid==='南风窗'||item.bodyHtml)&&!qikanDSU.canRead(item);
   const summary='<p>'+esc(item.excerpt||item.summary||'')+'</p>';
   if(locked)return qikanDSU.gate(item,summary+(item.bodyHtml?'':demoBody(item,true)));
   return '<div class="portal-prose issue-preview-excerpt">'+(item.bodyHtml||summary+demoBody(item))+'</div>';
  }
  const full=fullArticle(item);
  if(!full)return '<div class="issue-preview-excerpt portal-prose">'+trialBody(item)+'</div><p class="issue-trial-notice">本篇仅提供试读，暂不支持解锁。</p>';
  if(qikanDSU.canRead(item))return '<div class="issue-preview-excerpt portal-prose">'+blocks(item,full.blocks)+'</div>';
  return qikanDSU.gate(item,previewBody(item));
 }
 function singleLink(index){
  return '#/article/'+index+'?context=magazine&resource='+encodeURIComponent('第一财经')+'&full=1&single=1';
 }
 function singleMetadata(a,authors,content){
  const page=qikanDSU.page(a);
  const prefix=location.hostname==='kasparelr.github.io'&&!location.pathname.includes('/_app/')?'_app/':'';
  const url=page?new URL(prefix+page,location.href).href:location.href;
  const description=(a.index===0?'赵嘉从睡眠困扰写起，联系换枕、助眠消费与睡眠医疗服务，引出本期对睡眠经济的调查。':content.querySelector('.portal-prose')?.textContent.trim()||a.summary||a.title).replace(/\s+/g,' ').slice(0,150);
  const article={'@type':'Article',headline:a.title,url,description,inLanguage:'zh-CN',articleSection:a.group,
   isAccessibleForFree:!fullArticle(a),identifier:qikanDSU.articleId(a),
   isPartOf:{'@type':'PublicationIssue',name:issueEdition,issueNumber:9,isPartOf:{'@type':'Periodical',name:a.resource}}};
  if(authors)article.author=authors.split('、').map(name=>({'@type':'Person',name}));
  const crumbs={'@type':'BreadcrumbList',itemListElement:[['期刊网','index.html'],[a.resource,'magazine-home.html'],[a.title,url]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:new URL(path,location.href).href}))};
  document.head.querySelectorAll('[data-single-meta]').forEach(el=>el.remove());
  for(const [tag,attrs] of [['link',{rel:'canonical',href:url}],['meta',{name:'description',content:description}],['script',{type:'application/ld+json',textContent:JSON.stringify({'@context':'https://schema.org','@graph':[article,crumbs]}).replace(/</g,'\\u003c')}]]) {
   const el=Object.assign(document.createElement(tag),attrs);
   el.dataset.singleMeta='';
   document.head.append(el);
  }
  const cleanup=new MutationObserver(()=>{
   if(content.isConnected)return;
   cleanup.disconnect();
   if(!document.querySelector('.issue-single'))document.head.querySelectorAll('[data-single-meta]').forEach(el=>el.remove());
  });
  cleanup.observe(document.querySelector('#portal-main'),{childList:true,subtree:true});
 }
 function singleSettings(reader){
  const night=reader.querySelector('[data-reader-night]');
  const font=reader.querySelector('[data-reader-font-cycle]');
  try{
   if(localStorage.getItem('single-night')==='true'){
    reader.classList.add('night');
    night.setAttribute('aria-pressed','true');
    night.setAttribute('aria-label',night.title='日间阅读');
   }
   const step=Number(localStorage.getItem('single-font'));
   if(step===1||step===2){
    reader.dataset.readerFontStep=step-1;
    font.click();
   }
  }catch{}
  reader.addEventListener('click',event=>{
   if(!event.target.closest('[data-reader-night],[data-reader-font-cycle]'))return;
   requestAnimationFrame(()=>{
    try{
     localStorage.setItem('single-night',reader.classList.contains('night'));
     localStorage.setItem('single-font',reader.dataset.readerFontStep||0);
    }catch{}
   });
  });
 }
 let revealTools;
 addEventListener('scroll',()=>{
  const reader=document.querySelector('.issue-single');
  if(!reader||innerWidth>760)return;
  reader.classList.add('single-scrolling');
  clearTimeout(revealTools);
  revealTools=setTimeout(()=>reader.classList.remove('single-scrolling'),850);
 },{passive:true});
 function singleActions(a,authors,content,full){
  const actions=content.querySelector('.portal-article-actions');
  const link=new URL(singleLink(a.index),location.href).href;
  const citation=[authors,'《'+a.title+'》','《'+a.resource+'》'+issueEdition,a.group].filter(Boolean).join('，');
  actions.querySelector('[data-save-article]').dataset.articleRoute=singleLink(a.index).slice(1);
  actions.insertAdjacentHTML('beforeend',`
   <button type="button" data-copy="link">分享链接</button>
   <button type="button" data-copy="citation">复制引用</button>
   <span role="status"></span>`);
  actions.querySelectorAll('[data-copy]').forEach(button=>button.onclick=async()=>{
   const share=button.dataset.copy==='link';
   if(share)return window.qikanShare('文章',a.title,link);
   const value=citation+' '+link;
   try{
    await navigator.clipboard.writeText(value);
    const status=actions.querySelector('[role=status]');
    status.textContent=share?'链接已复制':'引用已复制';
    setTimeout(()=>status.textContent='',2200);
   }catch{window.prompt(share?'复制文章链接':'复制引用',value)}
  });
  const account=qikanDSU.accountSummary(),usage=qikanDSU.summary();
  const gate=content.querySelector('.dsu-reading-unlock');
  const note=!full?'本篇仅提供试读，暂不支持单篇解锁。':gate?'可使用会员额度或充值余额。':'本篇已解锁，可随时回来阅读。';
  actions.insertAdjacentHTML('beforebegin',`
   <div class="single-access"><p>${note} <a href="${esc(qikanDSU.accountURL)}">DSU 余额与充值</a></p></div>
   <section class="single-member" aria-label="期刊网会员权益">
    <div class="member-intro">
     <div><h2>${account.expires?esc(account.plan):'期刊网会员'}</h2>
      <p>${account.expires?'额度有效至 '+esc(account.expires):'一份额度，读整刊、选单篇，也能向 AI 提问。'}</p>
     </div>
     <div class="member-quota"><strong>${account.expires?usage.left:300}</strong> DSU<small>${account.expires?'剩余额度 · 共 '+usage.quota+' DSU':'月度会员每月额度'}</small></div>
    </div>
    <dl>
     <div><dt>单篇阅读</dt><dd>每篇 ${qikanDSU.articlePrice} DSU，解锁后可重读</dd></div>
     <div><dt>整刊阅读</dt><dd>按期购买，完整阅读本期内容</dd></div>
     <div><dt>AI 问答</dt><dd>每次 ${qikanDSU.aiPrice} DSU，追问文中细节</dd></div>
    </dl>
    <div class="member-more"><span>还可使用可信搜索，查找更多资料</span>
     <a href="${esc(account.expires?qikanDSU.accountURL:qikanDSU.membershipURL)}">${account.expires?'查看账户':'了解会员权益'}</a>
    </div>
   </section>`);
 }
 function mountSingle(a){
  const reader=document.querySelector('#portal-main .portal-reader');
  if(!reader)return;
  reader.classList.add('issue-single');
  const content=reader.querySelector('.portal-reader-content');
  const full=fullArticle(a);
  const authors=full?.authors?.join('、')||(!a.author?.includes('待补充')?a.author:'');
  const head=content.querySelector('.portal-article-head');
  const meta=head.querySelector('.portal-article-meta');
  head.querySelector('.club-overline').textContent=[String(a.index+1).padStart(2,'0'),a.group].filter(Boolean).join(' · ');
  meta.innerHTML=(authors?'<span>'+esc(authors)+'</span>':'')+'<a href="magazine-home.html">'+esc(a.resource)+' · '+issueEdition+'</a>';
  head.classList.toggle('long-title',a.title.length>14);
  if(!full){
   const prose=content.querySelector('.portal-prose');
   if(prose)prose.innerHTML=trialBody(a);
  }
  singleMetadata(a,authors,content);
  singleSettings(reader);
  const settings=document.createElement('div');
  settings.className='single-inline-settings';
  const night=reader.querySelector('[data-reader-night]');
  const toggleTheme=document.createElement('button');
  toggleTheme.type='button';
  const syncTheme=()=>{
   toggleTheme.textContent=reader.classList.contains('night')?'日间':'夜间';
   toggleTheme.title=night.title;
  };
  toggleTheme.onclick=()=>night.click();
  new MutationObserver(syncTheme).observe(night,{attributes:true,attributeFilter:['title']});
  syncTheme();
  settings.append(toggleTheme);
  meta.append(settings);
  singleActions(a,authors,content,full);
  reader.querySelectorAll('.reader-toc-article').forEach((link,index)=>link.href=singleLink(index));
  reader.querySelectorAll('[data-reader-article]').forEach(button=>{
   if(button.dataset.readerArticle)button.dataset.readerArticle+='&single=1';
  });
  const archive=window.magazineArchiveData||[];
  const issue=archive.find(row=>row.label===issueEdition);
  const toc=reader.querySelector('.portal-toc');
  if(toc){
   reader.classList.add('reader-has-directory');
   const rail=document.createElement('aside');
   rail.className='single-rail';
   rail.setAttribute('aria-label','期刊信息与目录');
   rail.innerHTML=`<div class="single-rail-inner">
    <a class="single-issue" href="magazine-home.html">
     ${issue?'<img src="'+esc(issue.cover)+'" alt="">':''}
     <span><strong>${esc(a.resource)}</strong><small>${issueEdition}</small><small>月刊 · 商业财经</small></span>
    </a>
    <button type="button" aria-controls="single-contents" aria-expanded="false">本期目录</button>
    <strong class="single-rail-label">本期目录</strong>
   </div>`;
   const nav=toc.querySelector('nav');
   nav.id='single-contents';
   const toggle=rail.querySelector('button');
   toggle.onclick=()=>{
    const open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));
    if(open)positionCurrent();
   };
   rail.firstElementChild.append(nav);
   toc.replaceWith(rail);
   function positionCurrent(){
    const active=nav.querySelector('[aria-current]');
    if(active&&nav.clientHeight)nav.scrollTop=Math.max(0,active.getBoundingClientRect().top-nav.getBoundingClientRect().top-nav.clientHeight/2);
   }
   requestAnimationFrame(positionCurrent);
  }
  const past=archive.filter(row=>row.year<2026||row.year===2026&&row.issue<9);
  const years=[...new Set(past.map(row=>row.year))].sort((a,b)=>b-a);
  const magazines=window.magazinesHomeData.magazines;
  const related=['财经','证券市场周刊','中国商论','审计与理财','人力资源','南都周刊','瞭望东方周刊','民生周刊']
   .map(title=>magazines.find(row=>row.title===title)).filter(Boolean);
  function coverLink(row){
   const title=row.title||row.label;
   const href=row.title?'magazine-home.html?publication='+encodeURIComponent(row.title):row.url;
   return `<a data-publication-opening href="${esc(href)}" ${row.title?'':'target="_blank" rel="noopener"'}>
    <span class="hinged-cover"><img loading="lazy" src="${esc(row.cover)}" alt=""></span>
    <strong>${esc(title)}</strong></a>`;
  }
  content.insertAdjacentHTML('beforeend',`
   <aside class="single-extras" aria-label="延伸阅读">
    <section>
     <div class="single-history-head"><h2>过往期刊</h2>
      <div class="single-years" role="tablist" aria-label="过刊年份">
       ${years.map(year=>`<button type="button" role="tab" id="single-year-${year}" aria-controls="single-history">${year}</button>`).join('')}
      </div>
     </div>
     <div class="single-archive" role="tabpanel" id="single-history"></div>
    </section>
    <section><h2>相关杂志</h2><div class="single-archive single-magazines">
     ${related.map(coverLink).join('')}
    </div></section>
   </aside>`);
  const historyGrid=content.querySelector('#single-history');
  const tabs=[...content.querySelectorAll('.single-years button')];
  function selectYear(index){
   tabs.forEach((tab,i)=>{
    tab.tabIndex=i===index?0:-1;
    tab.setAttribute('aria-selected',String(i===index));
   });
   historyGrid.setAttribute('aria-labelledby',tabs[index].id);
   historyGrid.innerHTML=past.filter(row=>row.year===years[index])
    .sort((a,b)=>b.issue-a.issue).map(coverLink).join('');
  }
  tabs.forEach((tab,i)=>{
   tab.onclick=()=>selectYear(i);
   tab.onkeydown=event=>{
    const n=tabs.length;
    const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    selectYear(next);
    tabs[next].focus();
   };
  });
  if(tabs.length)selectYear(0);
  else historyGrid.closest('section').hidden=true;
 }
 const api={
 reveal(article){
  const item=clubArticleDetail.infoAt(Number(article.dataset.previewIndex));
  article.querySelector('.issue-preview-reading').innerHTML=reading(item);
  scheduleRails();
 },
 isPreview:(a,params)=>a.context==='magazine'&&(a.rid==='第一财经'||(params.get('continuous')==='1'&&['南风窗','十月少年文学'].includes(a.rid)))&&params.get('full')!=='1',
 hasFull:a=>Boolean(fullArticle(a)),
 previewBody,
 fullBody:a=>{const full=fullArticle(a);return full?blocks(a,full.blocks):trial(a)?previewBody(a):null;},
 render(a,toc,saveArticleButton,bodyRenderer){
  demoBody=bodyRenderer;
  const finance=a.rid==='第一财经';
  const resourceQuery='?context=magazine&resource='+encodeURIComponent(a.rid)+(a.topicId?'&topic='+encodeURIComponent(a.topicId):'');
  const list=a.list;const mk=i=>'#issue-preview-'+i;
  const rows=list.map((item,index)=>({...item,rid:a.rid,index,summary:item.excerpt||item.summary,resource:a.resource,group:item.group||'本期文章'}));
  const tocData={...a,list:list.map(item=>({...item,excerpt:'',summary:''}))};
  return `<div class="portal-reader issue-preview-reader"><button type="button" class="issue-directory-toggle" aria-expanded="false" aria-controls="issue-preview-directory">本期目录 <i class="iconfont icon-list" aria-hidden="true"></i></button><div class="issue-toc-slot" id="issue-preview-directory">${toc(tocData,mk).replace(/<img[^>]*>/g,'').replace(/aria-label="返回期刊详情"/,'aria-label="返回刊物首页"')}</div><section class="portal-reader-content issue-preview-stream" aria-label="本期文章预览"><div class="portal-reader-tools" role="group" aria-label="阅读工具">
   <div class="reader-tool-group">
    <button type="button" data-issue-step="-1" aria-label="上一篇"><i class="iconfont club-local-icon icon-Arrow_Top"></i></button>
    <button type="button" data-issue-step="1" aria-label="下一篇"><i class="iconfont club-local-icon icon-Arrow_Down"></i></button>
   </div>
   <div class="reader-tool-section">
    <button type="button" data-reader-font-cycle aria-label="当前：标准 16/28，点击切换字号" title="切换字号"><i class="iconfont club-local-icon icon-FontNew"></i></button>
    <button type="button" data-reader-night aria-label="夜间阅读" title="夜间阅读" aria-pressed="false"><i class="iconfont club-local-icon icon-Moon"></i></button>
   </div>
  </div>${finance?`<nav class="issue-purchase-entry issue-purchase-top" aria-label="购买本期">
   <div class="issue-purchase-summary">
    <div class="issue-purchase-identity"><strong>${esc(a.resource)}</strong><span>${issueEdition}</span></div>
    <strong class="issue-purchase-price">${issuePrice.toFixed(2)} DSU</strong>
   </div>
   <button type="button" class="button" data-issue-purchase aria-haspopup="dialog">购买</button>
  </nav>`:`<header class="issue-stream-heading"><strong>${esc(a.resource)}</strong> ${esc(editionOf(a))}</header>`}
  ${rows.map(item=>{const full=finance?fullArticle(item):null;return `<article class="issue-preview-article" id="issue-preview-${item.index}" data-preview-index="${item.index}"><header class="portal-article-head"><span class="club-overline">${String(item.index+1).padStart(2,'0')} · ${esc(item.group)}</span><h1>${esc(item.title)}</h1><div class="portal-article-meta">${full?.authors?.length?`<span>${esc(full.authors.join(' / '))}</span>`:esc(item.author||'')}<span>${esc(a.resource)} · ${esc(editionOf(item))}</span>${finance?`<a class="single-entry" href="${singleLink(item.index)}" aria-label="查看《${esc(item.title)}》单篇详情" title="查看单篇详情"><i class="iconfont icon-File" aria-hidden="true"></i></a>`:''}</div></header><div class="issue-preview-reading">${reading(item)}</div>
  <footer class="portal-article-actions">${saveArticleButton(item,'/article/'+item.index+resourceQuery+(finance?'&full=1':'&continuous=1'))}</footer></article>`;}).join('')}</section></div>`;
 },
 mount(a,params){
  directoryDialog?.close();
  const preview=api.isPreview(a,params);if(params.get('full')==='1'&&a.rid==='第一财经'){try{localStorage.setItem('magazine-home:last-read',JSON.stringify({index:a.index}));}catch{}}document.body.classList.toggle('issue-preview-page',preview);document.body.classList.toggle('issue-full-page',a.context==='magazine'&&params.get('full')==='1');
  refreshIssuePurchase();
  if(api.directoryObserver){api.directoryObserver.disconnect();api.directoryObserver=null;}
  document.querySelector('body > .issue-purchase-entry')?.remove();
  directoryState=null;
  if(!preview){
   if(a.context==='magazine'&&a.rid==='第一财经'&&!a.topicId)mountSingle(a);
   return;
  }
  const top=document.querySelector('.issue-purchase-top,.issue-stream-heading');
  if(a.rid==='第一财经'){
  const dock=top.cloneNode(true);
  dock.classList.remove('issue-purchase-top');
  dock.inert=true;
  document.body.append(dock);
  dock.querySelector('button').onclick=()=>top.querySelector('button').click();
  }
  const arrows=document.querySelectorAll('[data-issue-step]');
  for(const button of arrows)button.onclick=()=>{
   const next=directoryState?.index+Number(button.dataset.issueStep);
   directoryState?.articles[next]?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  };
  const purchase=top.querySelector('[data-issue-purchase]');
  if(purchase)window.qikanDSU.mountPublicationPurchase(purchase,{
   kind:'issue',id:'dycy202609',publication:'第一财经',edition:issueEdition,
   title:'购买《第一财经》本期',product:'单期电子版',price:issuePrice,
   issue:'2026 年第 09 期',success:'购买成功',
   onPaid(){
    window.clubSession?.recordContent('issue','dycy202609',{title:'第一财经',edition:'2026年09期',route:'portal.html#/article/0?context=magazine&resource='+encodeURIComponent('第一财经')});
    refreshIssuePurchase();
    window.dispatchEvent(new Event('issue-ownership-change'));
    preservePosition(()=>document.querySelectorAll('.issue-preview-reading').forEach((el,index)=>{
     if(el.querySelector('.dsu-gate'))el.innerHTML=reading({...a.list[index],resource:a.resource,rid:a.rid});
    }));
   },
   onDone(){document.querySelector('[data-issue-mode=jev]')?.focus({preventScroll:true});}
  });
  refreshIssuePurchase();
  document.querySelectorAll('.issue-toc-slot .reader-toc-article').forEach(link=>{link.title=link.querySelector('strong')?.textContent||'';});
  const slot=document.querySelector('.issue-toc-slot');
  const fit=()=>{scheduleRails();if(!slot||!slot.isConnected)return;const box=slot.getBoundingClientRect();slot.style.setProperty('--toc-left',box.left+'px');slot.style.setProperty('--toc-width',box.width+'px');};
  if(slot){fit();api.directoryObserver=new ResizeObserver(fit);api.directoryObserver.observe(document.querySelector('.issue-preview-reader'));}

  const target=document.getElementById('issue-preview-'+a.index);if(target&&a.index>0){
   // Font loading and the mobile header can shift preceding articles after first paint.
   const controller=new AbortController();
   const stop=()=>controller.abort();
   for(const event of ['wheel','touchstart','pointerdown','keydown','hashchange']){
    window.addEventListener(event,stop,{once:true,passive:true,signal:controller.signal});
   }
   const align=()=>{
    if(!controller.signal.aborted&&target.isConnected)target.scrollIntoView({block:'start',behavior:'instant'});
   };
   requestAnimationFrame(()=>{
    align();
    document.fonts.ready.then(()=>requestAnimationFrame(align));
    setTimeout(()=>{align();stop()},550);
   });
  }
  const rail=slot?.querySelector('.portal-toc');
  if(rail){
   const links=new Map([...rail.querySelectorAll('a[href^="#issue-preview-"]')].map(link=>
    [link.getAttribute('href').slice('#issue-preview-'.length),link]));
   rail.querySelectorAll('[aria-current]').forEach(link=>link.removeAttribute('aria-current'));
   directoryState={issue:a,rail,links,arrows,index:0,articles:[...document.querySelectorAll('.issue-preview-article')],current:null,revealed:null};
   scheduleRails();
  }
 }
 };
 window.clubIssuePreview=api;
 window.addEventListener('keydown',event=>{if(event.key==='Escape'&&!directoryDialog?.open){document.querySelector('.issue-toc-slot')?.classList.remove('is-open');document.querySelector('.issue-directory-toggle')?.setAttribute('aria-expanded','false');}});
 window.addEventListener('click',event=>{const toggle=event.target.closest('.issue-directory-toggle,.qikan-header-directory');if(toggle){const slot=document.querySelector('.issue-toc-slot');if(mobileDirectory.matches&&slot&&document.body.classList.contains('qikan-mobile-ready')){openMobileDirectory(toggle,slot);return;}const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));document.querySelector('.issue-toc-slot')?.classList.toggle('is-open',open);if(directoryState)directoryState.revealed=null;scheduleRails();return;}const link=event.target.closest('a[href^="#issue-preview-"]');if(!link||!document.body.classList.contains('issue-preview-page'))return;if(event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();event.stopImmediatePropagation();directoryDialog?.close();document.querySelector('.issue-toc-slot')?.classList.remove('is-open');document.querySelector('.issue-directory-toggle')?.setAttribute('aria-expanded','false');document.querySelector(link.getAttribute('href'))?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});},true);
})();

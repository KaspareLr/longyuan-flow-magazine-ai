/* Shared resource shell; issue, publication community and book remain distinct objects. */
(() => {
 const chapters={10:['FDE 的崛起','解决正确的问题','赢得客户','激活部署','守住续约','扩大收入','规模化复制','完整案例集'],8:['希腊古典时代的科学','西学东渐与近代中国科学技术的落后','中世纪后期欧洲学术的复兴'],7:['绪论','轴向拉伸、压缩与剪切','扭转','弯曲内力','弯曲应力','弯曲变形','应力、应变分析及强度理论','组合变形','压杆稳定','动载荷','交变应力','能量法','超静定结构']};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icon=n=>`<i class="iconfont icon-${n}" aria-hidden="true"></i>`;
 const route=(type,id,query='')=>`#/${type}/${encodeURIComponent(id)}${query?'?'+query:''}`;
 const link=(text,url,primary=false)=>`<a class="rd-button ${primary?'rd-primary':''}" href="${esc(url)}">${text}</a>`;
 const action=(text,key,primary=false)=>`<button class="rd-button ${primary?'rd-primary':''}" data-rd-action="${key}">${text}</button>`;
 let context={};
 // Explicit demo metadata shared by the shelf and routed details, not a real certification.
 const publicationState=m=>({claimed:m.title==='南风窗',demo:true});
 const modal=document.createElement('dialog');modal.className='rd-modal';modal.setAttribute('aria-label','资源预览');document.body.append(modal);
 const nativeClose=modal.close.bind(modal),nativeShow=modal.showModal.bind(modal);let modalMotion;
 modal.showModal=function(){modalMotion?.cancel();nativeShow();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)modalMotion=modal.animate([{opacity:0,transform:'translateY(16px) scale(.98)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});};
 modal.close=function(){if(!modal.open)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){nativeClose();return;}const current=getComputedStyle(modal);const start={opacity:current.opacity,transform:current.transform};modalMotion?.cancel();const animation=modal.animate([start,{opacity:0,transform:'translateY(16px) scale(.98)'}],{duration:180,easing:'ease-in',fill:'forwards'});modalMotion=animation;animation.finished.then(()=>{nativeClose();animation.cancel();}).catch(()=>{});};
 modal.addEventListener('cancel',e=>{e.preventDefault();modal.close();});

 function openModal(title,body){modal.classList.remove('pe-archive-modal');modal.innerHTML=`<div class="rd-modal-top"><span>龙源阅读 · 内容预览</span><button class="rd-button" data-rd-close aria-label="关闭预览">${icon('Close')}</button></div><h2>${esc(title)}</h2>${body}`;modal.showModal()}
 const notes='';
 function demoNav(active){return ''}
 function shell(type,hero,body){return `<div class="rd-page rd-periodical rd-editorial rd-editorial-${type}"><div class="pe-edition"><span>龙源阅读 / ${type==='book'?'图书与教材':'刊社与共读'}</span><span>READING RESOURCE</span></div><div class="rd-editorial-layout">${hero}<main class="rd-editorial-content">${body}</main></div>${window.renderResourceChat(type==='book'?'这本书':'这本刊')}</div>`}
 const resourceIcon=(label,key,name)=>`<button class="rd-button pe-icon-button" data-rd-action="${key}" data-rd-icon="${name}" aria-label="${label}" title="${label}">${icon(name)}<span class="pe-tooltip">${label}</span></button>`;
 function hero({type,title,cover,meta,summary,actions,extra=''}){return `<header class="rd-hero"><div class="rd-cover"><img src="${esc(cover)}" alt="${esc(title)}封面"></div><div class="rd-heading"><span class="rd-eyebrow">${type}</span><h1>${esc(title)}</h1><p class="rd-meta">${esc(meta)}</p><p class="rd-summary">${esc(summary)}</p>${extra}<div class="rd-actions">${actions}${resourceIcon("收藏","save","mark")}${resourceIcon("分享","share","Share")}</div></div></header>`}
 const section=(id,label,body)=>`<section class="rd-section" id="${id}"><h2>${label}</h2>${body}</section>`;
 const jump=items=>`<nav class="rd-jump" aria-label="页内导航">${items.map(([id,t])=>`<button data-rd-jump="${id}">${t}</button>`).join('')}</nav>`;
 function issues(m,index,claimed){return `<div class="rd-issues">${m.issues.map((issue,i)=>`<a href="${route('magazine',m.title,'issue='+i+(claimed?'&claimed=1':''))}" ${i===index?'aria-current="true"':''}><img loading="lazy" src="${issue.src}" alt="${esc(m.title+' '+issue.label)}"><span>${esc(issue.label)}</span>${i===index?'<small>当前浏览</small>':''}</a>`).join('')}</div>`}
 const articleGroups=[['封面故事',['商业变化中的新机会']],['公司与产业',['重新理解一家公司的增长','技术如何改变行业竞争']],['城市与生活',['消费选择背后的新趋势','在城市里发现商业的细节']]];
 function catalog(claimed){return `<div class="rd-section-top"><label class="rd-filter"><input type="checkbox" data-rd-free> 只看可试读</label></div>${articleGroups.map(([group,titles],g)=>`<div class="rd-article-group"><h3>${group}</h3>${titles.map((title,i)=>`<button class="rd-article" data-rd-article="${esc(title)}" data-readable="${g===0||i===0}"><span><strong>${esc(title)}</strong><small>${group}</small></span><em>${g===0||i===0?'试读':claimed?'会员阅读':'购买全文'}</em>${icon('Arrow_Forward-2')}</button>`).join('')}</div>`).join('')}<p class="rd-empty" hidden>暂无可试读文章。</p>`}
 function magazine(m,q){
  if(m.title==='南风窗')m={...m,src:window.nanfcIssueReference.cover,category:'时政综合',issues:window.nanfcIssues};
  if(m.title==='第一财经'){m={...m,issues:window.periodicalReference.archive.map(a=>({src:a.cover,label:a.issue}))};}
  const claimed=q.has('claimed')?q.get('claimed')==='1':publicationState(m).claimed;const index=Math.min(m.issues.length-1,Math.max(0,Math.floor(Number(q.get('issue'))||0)));const issue=m.issues[index];context={type:'magazine',m,issue,claimed};
  if(q.get('page')==='membership'){location.replace('portal.html#/membership');return '';}
  if(q.has('page')||q.has('club')||!q.has('issue')||claimed){
   location.replace(window.magazineHomeDestination?.(m.title)||'index.html#/magazines');
   return '';
  }
  return window.renderOrdinaryPeriodical(m,issue);
 }
 const toolsList=[['AI','AI 对话','围绕原文追问，答案关联章节'],['Paper2','原文本','回到完整上下文'],['Knowledge','增强文本','概念解释与重点整理'],['Card','Anki 卡片','用间隔复习巩固所学'],['Paper2','音频课','换一种节奏理解章节'],['Paper2','自测','检验理解，回看薄弱处'],['Knowledge','知识地图','看见知识之间的关系']];
 function book(b){context={type:'book',b};const counts=b.id===10?[61,122,200,100,8,1,373]:b.id===8?[22,44,1039,538,3,1,145]:null;
 return shell('book',hero({type:'图书与教材 / BOOK',title:b.title,cover:b.cover,meta:[b.author==='未知作者'?'作者信息未提供':b.author,b.publisher,b.chapters+'章'].join(' · '),summary:b.summary,extra:`<span class="rd-state">${esc(b.access)}</span>`,actions:action('查看试读入口','book-trial',true)+`<a class="rd-button" href="${b.url}" target="_blank" rel="noopener noreferrer">阅读全文</a>`}),
 jump([['rd-tools','学习工具'],['rd-chapters','章节目录'],['rd-book-about','图书简介'],['rd-author','关于作者'],['rd-stats','资源概览']])+
 section('rd-tools','读懂一本书，有更多路径',`<div class="rd-tools">${toolsList.map(([ico,t,d])=>`<button data-rd-tool="${t}">${icon(ico)}<strong>${t}</strong><small>${d}</small></button>`).join('')}</div>`)+
 `<div class="rd-columns"><div>${section('rd-chapters',`章节目录 <small>${b.chapters} 章</small>`,`${(chapters[b.id]||[]).map((title,i)=>`<details class="rd-chapter"><summary><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(title)}</strong><small>展开</small></summary><p>本章的小节目录与增强资源将在授权接入后显示。</p><a class="rd-inline" href="${b.url}" target="_blank" rel="noopener noreferrer">查看本章 ${icon('Arrow_Forward-2')}</a></details>`).join('')}`)}${section('rd-book-about','关于这本书',`<p>${esc(b.summary)}</p><dl class="rd-facts"><div><dt>出版社</dt><dd>${esc(b.publisher)}</dd></div><div><dt>学科分类</dt><dd>${esc(b.category||'待补充')}</dd></div><div><dt>ISBN / 版次</dt><dd>待补充</dd></div></dl>`)}${section('rd-author','关于作者',`<h3>${esc(b.author==='未知作者'?'作者信息未提供':b.author)}</h3><p>暂无作者简介</p>`)}</div><aside class="rd-side"><span class="rd-eyebrow">阅读与学习</span><h2>先理解，<br>再巩固。</h2><p>原文 → 增强解释 → 卡片复习 → 章节自测。学习工具围绕同一本书展开。</p>${action('了解 AI 对话','book-ai',true)}<hr><h3>访问说明</h3><p>当前标记为登录后可读。试读范围与增强工具权限以原站为准。</p><small>不预设图书售价或单刊会员权益</small></aside></div>`+
 section('rd-stats','这本书的学习资源',counts?`<div class="rd-stats">${['原文本','增强学习','学习卡片','章节测验','音频课程','知识图谱','学习分类'].map((name,i)=>`<div><strong>${counts[i]}</strong><span>${name}</span></div>`).join('')}</div><p class="rd-note">资源数量来自提供的内容梳理，非实时统计。</p>`:'<p>增强资源数量待接入。</p>'));}
 window.longyuanResourceDetails={
  publicationState,
  mountSpread(dialog,m,index=0){
   const holder=document.createElement('div');holder.innerHTML=magazine(m,new URLSearchParams({issue:String(index)}));
   const page=holder.querySelector('.rd-page');
   page.querySelector('.rd-demo')?.remove();
   const content=dialog.querySelector('.ly-open-volume');
   const closeRow=content.querySelector(':scope > .ly-close-row');
   content.replaceChildren(...(closeRow?[closeRow,page]:[page]));content.scrollTop=0;
   // The component stays intact. Only IDs are scoped for simultaneous page/dialog mounts.
   content.querySelectorAll('[id]').forEach(el=>el.id='spread-'+el.id);
   content.querySelectorAll('[data-rd-jump]').forEach(el=>el.dataset.rdJump='spread-'+el.dataset.rdJump);
   content.querySelectorAll('a').forEach(a=>{const url=new URL(a.getAttribute('href'),location.href);if(decodeURIComponent(url.hash.split('?')[0])===route('magazine',m.title).replace(encodeURIComponent(m.title),m.title)){const i=new URLSearchParams(url.hash.split('?')[1]).get('issue');if(i!==null)a.dataset.issue=i}});
   dialog.dataset.resourceTitle=m.title;dialog.dataset.resourceIssue=String(index);
   syncSaved(dialog);
  }
 };
 function syncSaved(root=document.querySelector('.view.active')){if(!context.type)return;try{const key='rd-saved:'+context.type+':'+(context.m?.title||context.b?.id)+':'+(context.issue?.label||'');const saved=localStorage.getItem(key)==='1';(root?.querySelectorAll('[data-rd-action=save]')||[]).forEach(b=>{if(b.dataset.rdIcon){b.title=saved?'已收藏':'收藏';b.setAttribute('aria-label',b.title);b.querySelector('.pe-tooltip').textContent=b.title;b.querySelector('i').className='iconfont icon-'+(b.dataset.rdIcon==='mark'?(saved?'mark_Fill':'mark'):(saved?'StarFill':'Star'))}else b.textContent=saved?'已收藏':'收藏';b.setAttribute('aria-pressed',String(saved))})}catch{}}
 function magazineResource(id){
  const resource=[...flowShelfData,...archivedShelfData,...(window.packageJournalResources||[])].find(m=>m.title===id||m.title.replaceAll(' ','')===id);
  if(resource)return resource;
  const listing=window.magazinesHomeData?.magazines.find(m=>m.title===id);
  if(listing)return {...listing,src:listing.cover,issues:[{src:listing.cover,label:listing.issue}]};
 }
 function render(){const raw=location.hash.slice(2).split('?');let type,id;try{[type,id]=raw[0].split('/').map(decodeURIComponent)}catch{return}if(type==='membership'){
  location.replace('portal.html#/membership'+(raw[1]?'?'+raw[1]:''));
  return;
 }
 
 if(type==='club'){
  location.replace(window.magazineHomeDestination?.(id)||'index.html#/magazines');
  return;
 }
 if(!['magazine','book','club'].includes(type))return;context={};const q=new URLSearchParams(raw[1]);const node=document.getElementById('view-'+type);if(type==='book'){const b=editorialBooks.find(x=>String(x.id)===id);node.innerHTML=b?book(b):'<div class="rd-page"><h1>未找到这本书</h1><a href="#/books">返回图书馆</a></div>';}else{const m=magazineResource(id);node.innerHTML=m?magazine(m,q):'<div class="rd-page"><h1>未找到这本刊</h1><a href="#/magazines">返回期刊馆</a></div>';}}
 document.addEventListener('click',async e=>{
  const year=e.target.closest('[data-pe-archive-year]');if(year){const selected=year.dataset.peArchiveYear;modal.querySelectorAll('[data-pe-archive-year]').forEach(b=>b.setAttribute('aria-pressed',String(b===year)));let count=0;modal.querySelectorAll('[data-pe-archive-issue]').forEach(item=>{item.hidden=item.dataset.peArchiveIssue!==selected;if(!item.hidden)count++});modal.querySelector('.pe-archive-empty').hidden=count>0;return}
  const issueLink=e.target.closest('.pe-archive-dialog-grid a');if(issueLink){modal.close();}
  const close=e.target.closest('[data-rd-close]');if(close){modal.close();return}
  const jumpTo=e.target.closest('[data-rd-jump]');if(jumpTo){document.getElementById(jumpTo.dataset.rdJump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
  const article=e.target.closest('[data-rd-article]');if(article){location.hash='#/find?q='+encodeURIComponent(article.dataset.rdArticle);return}
  const tool=e.target.closest('[data-rd-tool]');if(tool){showBookTool(tool.dataset.rdTool);return}
  const content=e.target.closest('[data-rd-content]');if(content){location.hash='#/find?q='+encodeURIComponent(content.dataset.rdContent);return}
  const a=e.target.closest('[data-rd-action]');if(!a)return;const key=a.dataset.rdAction;

  if(key==='archive'){
   const m=context.m;const entries=m.title==='第一财经'?window.magazineArchiveData.map(a=>({src:a.cover,label:a.label,href:a.year===2026&&a.issue===9?'portal.html#/article/0?context=magazine&resource='+encodeURIComponent(m.title):a.url})):m.issues.map((a,i)=>({...a,index:i}));
   const latest=Math.max(...entries.map(a=>Number(a.label.match(/\d{4}/)?.[0])||2026));
   modal.classList.add('pe-archive-modal');modal.setAttribute('aria-label',m.title+' · 往期杂志');
   modal.innerHTML=`<div class="pe-archive-top"><h2>往期杂志</h2><button class="pe-archive-close" type="button" data-rd-close aria-label="关闭往期杂志" title="关闭">${icon('Close')}</button></div><div class="pe-archive-promo-wrap"><section class="pe-archive-promo" aria-label="全年订阅"><div class="pe-archive-promo-title"><span>A YEAR OF READING</span><h3>把阅读，留给一整年</h3></div><div class="pe-archive-rights"><strong>全年订阅权益</strong><div><span>该本杂志即日起至未来1年内所有更新电子版杂志的使用权限</span><span>赠送该杂志的部分往期的杂志的使用权限，有效期1年</span></div></div><div class="pe-archive-subscribe"><div class="pe-archive-price-block"><div class="pe-archive-price">${m.title==='第一财经'?'<strong>188</strong><span>.00</span><span> DSU / 年</span>':m.title==='南风窗'?'<strong>259</strong><span>.20</span><span> DSU / 年</span>':'<strong>待配置</strong>'}</div>${m.title==='第一财经'?'<small>原价：<del>576.00 DSU</del></small>':''}</div><button type="button" data-rd-action="subscribe">订阅全年</button></div></section></div><div class="pe-archive-heading"><div class="pe-archive-years" aria-label="选择年份">${Array.from({length:6},(_,i)=>latest-i).map(y=>`<button type="button" data-pe-archive-year="${y}" aria-pressed="${y===latest}">${y}</button>`).join('')}</div></div><div class="pe-archive-dialog-grid">${entries.map(a=>`<a data-pe-archive-issue="${a.label.match(/\d{4}/)?.[0]||latest}" ${Number(a.label.match(/\d{4}/)?.[0]||latest)!==latest?'hidden':''} href="${esc(a.href||route('magazine',m.title,'issue='+a.index+(context.claimed&&m.title==='南风窗'?'&club=1':'')))}"><img loading="lazy" src="${esc(a.src)}" alt="${esc(m.title+' '+a.label)}"><span>${esc(a.label)}</span></a>`).join('')}</div><p class="pe-archive-empty" hidden>这一年的往期资源暂未收录。</p>`;if(context.claimed)modal.querySelector('.pe-archive-promo-wrap')?.remove();modal.showModal();return;
  }
  if(key==='save'){const storageKey='rd-saved:'+context.type+':'+(context.m?.title||context.b?.id)+':'+(context.issue?.label||'');try{const saved=localStorage.getItem(storageKey)!=='1';localStorage.setItem(storageKey,saved?'1':'0');if(a.dataset.rdIcon){a.title=saved?'已收藏':'收藏';a.setAttribute('aria-label',a.title);a.querySelector('.pe-tooltip').textContent=a.title;a.querySelector('i').className='iconfont icon-'+(a.dataset.rdIcon==='mark'?(saved?'mark_Fill':'mark'):(saved?'StarFill':'Star'))}else a.textContent=saved?'已收藏':'收藏';a.setAttribute('aria-pressed',String(saved))}catch{showToast('当前环境暂不支持保存收藏')}return}
  if(key==='share'){window.qikanShare(context.m?'刊物':'图书',(context.m||context.b).title,location.href);return}
  if(key==='book-trial'||key==='book-ai'){showBookTool(key==='book-ai'?'AI 对话':'免费试读');return}
  if(['purchase','subscribe','facsimile','member'].includes(key)){
   if(key!=='facsimile'&&(!window.qikanDSU.signedIn()||!window.qikanDSU.requireMember(key==='subscribe'?'subscription':'issue')))return;
   location.assign(key==='member'?'portal.html#/membership':window.magazineHomeDestination?.(context.m?.title)||'index.html#/magazines');
  }
 });
 function showBookTool(name){openModal(name,`<p class="rd-meta">《${esc(context.b.title)}》</p><p>${esc(toolsList.find(x=>x[1]===name)?.[2]||'请在原站查看开放的试读章节。')}</p><a class="rd-button rd-primary" href="${context.b.url}" target="_blank" rel="noopener noreferrer">前往原站查看</a>`)}
 document.addEventListener('change',e=>{if(!e.target.matches('[data-rd-free]'))return;e.target.closest('.rd-resource-body, .rd-page').querySelectorAll('.rd-article').forEach(row=>row.hidden=e.target.checked&&row.dataset.readable!=='true')});
 modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
 window.addEventListener('hashchange',()=>{if(modal.open)modal.close();render();syncSaved()});render();syncSaved();
 const entry=document.createElement('div');entry.className='rd-catalog-entry';entry.innerHTML=demoNav('magazine');document.querySelector('#view-magazines .page-hero')?.after(entry);
})();

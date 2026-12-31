/* One persisted conversation model for the full workspace and reading guide. */
(()=>{
 const key='longyuan-ai-conversations-v1',esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icon=n=>`<i class="iconfont icon-${n}" aria-hidden="true"></i>`;
 let state;try{state=JSON.parse(localStorage.getItem(key))}catch{};if(!state?.items)state={items:[],active:null};
 let playing=null,timer=null,busy=false,editing=null, quote=null;
 const current=()=>state.items.find(x=>x.id===state.active);
 const guideReturnKey='longyuan-ai-guide-return';
 const researchRoute=()=>location.hash.startsWith('#/search')&&new URLSearchParams(location.hash.split('?')[1]||'').get('from')==='kexin';
 function guideReturn(){return location.hash.startsWith('#/search')&&new URLSearchParams(location.hash.split('?')[1]||'').get('from')==='guide'?sessionStorage.getItem(guideReturnKey):null;}
 function save(){localStorage.setItem(key,JSON.stringify(state));}
 function fresh(context=null){stop();const c={id:(crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4)), value=>value.toString(16).padStart(8,'0')).join('')),title:'新对话',messages:[],draft:'',context,updated:Date.now()};state.items.unshift(c);state.active=c.id;save();return c;}
 function context(){return {title:document.querySelector('#portal-main h1,.pe-identity h1,.oc-header h1,.books-home-copy h1')?.textContent.trim()||document.querySelector('.view.active h1')?.textContent.trim()||'当前阅读',url:location.href};}
 const tools=(m,i)=>m.role==='user'?`<button data-ai-edit="${i}" title="编辑提问" aria-label="编辑提问">${icon('EditPen')}</button>`:`<button data-ai-copy="${i}" title="复制回答" aria-label="复制回答">${icon('Copy')}</button><button data-ai-retry="${i}" title="重新生成" aria-label="重新生成">${icon('Refresh2')}</button>`;
 function researchSources(){
  const articles=window.nanfcIssueReference?.groups.flatMap(group=>group.articles).slice(0,2)||[];
  if(!articles.length)return '';
  return `<section class="ai-research-sources" aria-label="参考来源">
   <h2>参考来源</h2>
   <ol>${articles.map((article,index)=>{
    const href='portal.html#/article/'+index+'?'+new URLSearchParams({context:'magazine',resource:'南风窗'});
    return `<li><a href="${esc(href)}"><strong>${esc(article.title)}</strong><small>南风窗 2026年09期</small></a></li>`;
   }).join('')}</ol>
  </section>`;
 }
 function questionTools(sentAt){
  const time=sentAt?new Date(sentAt).toTimeString().slice(0,5):''
  return `<span class="kr-question-tools"><span role="status"></span><button data-kr="question" aria-label="复制问题" title="复制问题">${icon('Copy')}复制</button>${time?'<time>'+time+'</time>':''}</span>`
 }
 function messageHTML(c,inlineQuote=true){
  if(!inlineQuote&&c.reportDemo&&window.kxReport){
   return c.messages.map((m,i)=>m.report?`<div class="kr-turn" data-report="${i}"><div class="kr-question">${esc(m.report.q)}${questionTools(c.messages[i-1]?.sentAt)}</div>${kxReport.html(m.report)}</div>`:'').join('')
  }
  const history=c.messages.map((m,i)=>`<article class="ai-message ai-${m.role}"><div class="ai-message-body">${esc(m.report?m.text.replace(/^演示数据 · /,''):m.text).replace(/\n/g,'<br>')}${busy&&i===c.messages.length-1?'<span class="ai-cursor"></span>':''}</div>${!inlineQuote&&(c.research||c.researchURL||researchRoute())&&m.role==='assistant'&&m.status==='complete'?researchSources():''}<div class="ai-message-actions">${tools(m,i)}</div></article>`).join('');
  if(quote?.conversation!==c.id)return history;
  const question=quote.retry===null?`<article class="ai-message ai-user"><div class="ai-message-body">${esc(quote.question)}</div></article>`:'';
  return history+question;
 }
 function presentQuote(request){
  if(!qikanDSU.requireMember(request.report?.deep?'deep':'ai'))return;
  const sufficient=qikanDSU.summary().available>=qikanDSU.aiPrice;
  const preference=sufficient?qikanDSU.aiPromptKey('confirm'):null;
  quote={...request,preference};
  try{quote.skip=!!preference&&localStorage.getItem(preference)==='1'}catch{}
  if(quote.skip&&sufficient)return confirmQuote();
  render();
 }
 function remember(request){
  if(!request?.remember||!request.preference)return;
  try{localStorage.setItem(request.preference,'1')}catch{}
 }
 function quoteHTML(quoteState=quote){
  const request=quoteState;
  const {available}=qikanDSU.summary();
  const guest=request.report&&!window.clubSession?.profile
  const sufficient=available>=qikanDSU.aiPrice;
  if(request.skip&&request.charging&&sufficient&&!guest)return '';
  return `
   <div class="ai-cost-prompt">
    <button type="button" data-ai-cost-cancel aria-label="关闭" title="关闭" ${request.charging?'disabled':''}>${icon('Close')}</button>
    <div class="ai-cost-copy">
     <span class="ai-cost-title">每次 ${qikanDSU.aiPrice} DSU</span>
     <span>提问、追问、重新生成、深度搜索同价。</span>
     <span class="ai-cost-balance">${guest?"登录后查看可用额度":sufficient?`当前可用 ${available} DSU`:'额度不足，请充值'}</span>
     ${!guest&&sufficient&&request.preference?`<label class="ai-cost-choice"><input type="checkbox" data-ai-remember ${request.remember?'checked':''} ${request.charging?'disabled':''}><span>以后自动扣费，不再确认</span></label>`:''}
     ${request.error?`<span role="alert">${esc(request.error)}</span>`:''}
    </div>
    <div class="ai-cost-actions">
     ${guest?`<button type="button" data-ai-cost-login>登录</button>`:sufficient?`<button type="button" data-ai-cost-confirm ${request.charging?'disabled':''}>确认</button>`:`<a href="${esc(qikanDSU.membershipURL)}">购买</a>`}
    </div>
   </div>`;
 }
 const welcomeChoices=[['帮我挑一篇','说说此刻的心情或兴趣，我按你的状态选'],['给自己十分钟','选一篇轻松、可读全文的短文'],['问一个主题','先告诉我想聊什么，答案带原文出处']];
 const researchChoices=[
  ['梳理内容','所选知识库主要涵盖哪些主题？请概括核心内容并给出来源。'],
  ['提炼要点','从所选知识库中选取一个核心主题，整理关键结论与支持依据。'],
  ['深入研究','围绕所选知识库的核心主题，梳理主要观点、差异与值得进一步研究的问题。']
 ]
 function welcomeHTML(full=false){
  const research=full&&researchRoute()
  const heading=full?'h1':'h3'
  const choices=research?researchChoices:welcomeChoices
  return `<div class="pe-guide-welcome guide-unified-welcome ${full?'ai-welcome':''}">
   <${heading}>${research?'今天想研究什么？':'此刻，想读点什么？'}</${heading}>
   <p>${research?'查资料、做对比、深入研究。':'说说你的想法，或从这里开始。'}</p>
   <div class="ai-guide-choices">${choices.map(([title,desc])=>`<button type="button" class="pe-guide-prompt" ${full?'data-ai-prompt':'data-pe-prompt'}="${esc(research?desc:title)}"><span><strong>${title}</strong><small>${desc}</small></span>${icon('Arrow_Forward-2')}</button>`).join('')}</div></div>`
 }
 const view=document.querySelector('#view-search');
 if(view&&!state.historyPreviewInitialized){const examples=[['如何保持深度阅读？','可以先从十分钟不被打断的阅读开始。选择一篇感兴趣的文章，带着一个问题读完，再用自己的话概括主要观点。'],['城市更新如何影响日常生活？','不妨从熟悉的街道观察：步行是否更方便，是否有可以停留的空间，原有的小店与邻里关系是否被保留下来。这些细节让城市更新与日常生活联系起来。']];for(const [q,a] of examples){if(state.items.filter(x=>x.messages.length&&(!researchRoute()||x.reportDemo)).length>=2)break;if(state.items.some(x=>x.title===q))continue;state.items.push({id:(crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4)), value=>value.toString(16).padStart(8,'0')).join('')),title:q,messages:[{role:'user',text:q},{role:'assistant',text:a}],draft:'',context:null,updated:Date.now()});}state.historyPreviewInitialized=true;state.active=null;save();}

 if(view)view.innerHTML=`<div class="ai-workspace"><aside class="ai-history"><header><strong>可信 AI</strong><button data-ai-sidebar aria-label="收起历史记录" title="收起历史记录">${icon('Slider')}</button></header><button class="ai-new" data-ai-new>新对话</button><span class="ai-history-label">对话记录</span><div class="ai-history-list"></div><footer>内容由 AI 生成，请核对引用后使用</footer></aside><main class="ai-main"><header class="ai-main-header"><button data-ai-sidebar aria-label="展开历史记录" title="展开历史记录">${icon('Slider')}</button><button data-ai-restore hidden title="恢复阅读向导" aria-label="恢复阅读向导">${icon('ZoomIN-2')}</button></header><div class="kr-modes" role="group" aria-label="切换视图"><button type="button" aria-pressed="true">对话</button><button type="button" aria-pressed="false">全景</button></div><div class="kr-overview" role="region" aria-label="全景占位" hidden><header class="kr-overview-bar"><strong></strong><span>已完成</span><button type="button">${icon('Paper')}查看报告</button></header>
<div class="kr-overview-layout">
 <div class="kr-map" aria-label="知识图谱占位"><div class="kr-orbit" aria-hidden="true"><i></i><i></i><i></i></div></div>
 <aside class="kr-feed"><strong>信息流</strong><div aria-hidden="true">${'<i></i>'.repeat(7)}</div></aside>
</div><div class="kr-document" hidden></div></div><div class="ai-scroll"><div class="ai-thread" role="log" aria-label="对话记录"></div></div><div class="ai-composer-area"><a class="ai-context" hidden></a><div class="ai-composer-quote" aria-live="polite"></div><form class="ai-composer guide-unified-composer"><textarea rows="1" aria-label="发送消息" placeholder="说说你想读什么，或问一个问题…" maxlength="4000"></textarea><div class="ai-composer-tools"><label class="guide-unified-attach" tabindex="0" role="button" title="添加内容" aria-label="添加内容">${icon('Link')}<input type="file" hidden></label><button type="submit" class="ai-send" aria-label="发送消息">${icon('Arrow_Top')}</button></div></form><p class="ai-composer-hint">结合原文阅读，让理解更进一步。</p></div></main></div>`;
 const modes=view?.querySelector('.kr-modes')
 const overview=view?.querySelector('.kr-overview')
 function toggleDocument(show){
  const panel=overview.querySelector('.kr-document')
  panel.hidden=!show
  overview.querySelector('.kr-overview-layout').hidden=show
  overview.querySelector('.kr-overview-bar button').lastChild.textContent=show?'返回全景':'查看报告'
  window.kxReport?.closeDrawer()
  if(show)kxReport.showOverviewReport(panel,view.querySelector('.ai-thread'),current()?.messages?.findLast(m=>m.report)?.report)
  else panel.replaceChildren()
 }
 function switchMode(wide){
  if(!modes)return
  if(wide){
   const title=overview.querySelector('.kr-overview-bar strong')
   title.textContent=current()?.messages?.findLast(m=>m.role==='user')?.text || '从所选知识库中选取一个核心主题，整理关键结论与支持依据。'
   title.title=title.textContent
  }
  toggleDocument(false)
  overview.hidden=!wide
  modes.firstElementChild.setAttribute('aria-pressed',String(!wide))
  modes.lastElementChild.setAttribute('aria-pressed',String(wide))
 }
 if(modes){
  overview.querySelector('.kr-overview-bar button').onclick=()=>toggleDocument(overview.querySelector('.kr-document').hidden)
  modes.firstElementChild.onclick=()=>switchMode(false)
  modes.lastElementChild.onclick=()=>switchMode(true)
 }
 const historyOpener=view?.querySelector('.ai-main-header > [data-ai-sidebar]');
 if(historyOpener){
  const header=document.querySelector('body > .topbar');
  if(header){
   historyOpener.classList.add('ai-history-opener');
   header.insertBefore(historyOpener,header.querySelector(':scope > .qikan-nav'));
   const workspace=view.querySelector('.ai-workspace');
   const glyphs={frontpage:'Home',find:'Search',kexin:'Zuowenpigai',magazines:'Magazine-2',academic:'Edu',books:'Book'};
   header.querySelectorAll('.qikan-nav nav [data-route]').forEach(link=>{
    const name=glyphs[link.dataset.route];
    if(name)link.insertAdjacentHTML('afterbegin','<i aria-hidden="true" class="kr-channel-icon iconfont icon-'+name+'"></i>');
   });
   const narrowHistory=matchMedia('(max-width:760px)');
   function syncHistoryOpener(){
    const open=!workspace.classList.contains('ai-sidebar-collapsed');
    const showClose=narrowHistory.matches&&open;
    const label=showClose?'关闭历史记录':'展开历史记录';
    historyOpener.setAttribute('aria-expanded',String(open));
    historyOpener.setAttribute('aria-label',label);
    historyOpener.title=label;
    historyOpener.querySelector('.iconfont').className='iconfont '+(showClose?'icon-Close':'icon-Slider');
   }
   new MutationObserver(syncHistoryOpener).observe(workspace,{attributes:true,attributeFilter:['class']});
   narrowHistory.addEventListener('change',syncHistoryOpener);
   syncHistoryOpener();
  }
 }
 function leaveAnswerDemo(){
  const [route, query] = location.hash.split('?');
  const params = new URLSearchParams(query);
  if(!['demo','alternate'].includes(params.get('a2ui')))return;
  params.delete('a2ui');
  history.replaceState(history.state,'',route+(params.size?'?'+params:''));
 }
 function syncDemoSend(form, active){
  const send=form?.querySelector('button[type="submit"]');
  if(!send)return;
  if(active){
   send.dataset.a2uiEmptyGuard='true';
   send.disabled=!form.querySelector('textarea')?.value.trim();
  }else if(send.hasAttribute('data-a2ui-empty-guard')){
   delete send.dataset.a2uiEmptyGuard;
   send.disabled=false;
  }
 }
 function answerDemo(mode){
  const [route, query] = location.hash.split('?');
  const params = new URLSearchParams(query);
  const scene = params.get('a2ui');
  if(!['demo','alternate'].includes(scene))return null;
  if(!window.longyuanA2UIAnswers){
   if(mode!=='guide'||params.get('resource')!=='第一财经')return null;
   const link=document.createElement('a');
   link.className='dsu-button';
   link.href='portal.html#/article/0?context=magazine&resource=第一财经&continuous=1';
   link.textContent='阅读《你睡得好吗？》原文';
   return link;
  }
  const matches = mode==='research' ? researchRoute() :
   route.startsWith('#/article/') && params.get('resource')==='第一财经' && params.get('full')!=='1';
  return matches ? window.longyuanA2UIAnswers.demoThread(mode,Number(scene==='alternate')) : null;
 }
 function render(){
  if(overview&&!overview.hidden)switchMode(false)
  const c=current();if(view){view.querySelector('.ai-workspace').classList.toggle('kr-conversation',Boolean(c?.reportDemo));const list=view.querySelector('.ai-history-list');list.innerHTML=state.items.filter(x=>x.messages.length&&(!researchRoute()||x.reportDemo)).map(x=>`<div class="ai-history-item ${x.id===state.active?'selected':''}"><button data-ai-select="${x.id}" title="${esc(x.title)}">${esc(x.title)}</button><button data-ai-delete="${x.id}" title="删除对话" aria-label="删除对话">${icon('Delete2')}</button></div>`).join('')||'<p class="ai-history-empty">暂无对话记录</p>';
   const thread=view.querySelector('.ai-thread');thread.innerHTML=c&&(c.messages.length||(!quote?.report&&quote?.conversation===c.id))?messageHTML(c,false):welcomeHTML(true);
   if(c?.reportDemo){kxReport.bind(thread,c);streamReply(thread,c)}
   else {thread.stopEdgeWatch?.();thread.onclick=null;window.kxReport?.closeDrawer()}
   const demo=researchRoute()?null:answerDemo('research');
   if(demo)thread.replaceChildren(demo);
   syncDemoSend(view.querySelector('.ai-composer'),Boolean(demo));
   view.querySelector('.ai-composer-quote').innerHTML=c&&quote?.conversation===c.id?quoteHTML():'';
   const input=view.querySelector('textarea');if(document.activeElement!==input)input.value=c?.draft||'';
   view.querySelector('.ai-composer').classList.toggle('is-kexin-composer',researchRoute()||Boolean(c?.research||c?.researchURL));
   const ctx=view.querySelector('.ai-context');
   ctx.hidden=!c?.context;
   if(c?.context){ctx.textContent='正在讨论 · '+c.context.title;ctx.href=c.context.url;}
   view.querySelector('[data-ai-restore]').hidden=!guideReturn();
   view.querySelectorAll('.ai-send').forEach(send=>{send.innerHTML=icon(busy?'Stop':'Arrow_Forward-2');send.setAttribute('aria-label',busy?'停止生成':'发送消息');});
  }
  document.querySelectorAll('.pe-chat:not([data-issue-guide])').forEach(chat=>{const box=chat.querySelector('.pe-chat-messages');const demo=answerDemo('guide');
  const composer=chat.querySelector('.pe-chat-form');
  syncDemoSend(composer,Boolean(demo));
  chat.querySelector('[data-guide-quote]')?.remove();
  if(!demo&&composer&&c&&quote?.conversation===c.id){
   const prompt=document.createElement('div');
   prompt.dataset.guideQuote='';
   prompt.innerHTML=quoteHTML();
   composer.before(prompt);
   box.scrollTop=box.scrollHeight;
  }
  if(demo){box.replaceChildren(demo);box.dataset.aiSynced='true';return;}
  if(c&&(c.messages.length||quote?.conversation===c.id)){box.innerHTML=messageHTML(c);box.dataset.aiSynced='true';}else if(box.dataset.aiSynced){box.innerHTML=welcomeHTML();delete box.dataset.aiSynced;}const submit=chat.querySelector('[type=submit]');if(submit){submit.innerHTML=icon(busy?'Stop':'Arrow_Forward-2');submit.setAttribute('aria-label',busy?'停止生成':'发送提问');}const input=chat.querySelector('textarea');if(input&&document.activeElement!==input)input.value=c?.draft||'';});
 }
 function answer(q,c){const t=c.context?.title;return `${t?'围绕《'+t+'》，':'关于“'+q+'”，'}我们可以先抓住问题的核心，再回到具体内容中寻找线索。\n\n先建立整体认识\n明确你最想了解的是背景、观点还是实际应用。带着一个具体问题阅读，比一次性接收所有信息更容易形成理解。\n\n再比较不同视角\n留意作者讨论的对象、使用的案例和结论成立的条件。把相近的观点放在一起，看看它们如何补充彼此。\n\n最后形成自己的判断\n用自己的话概括主要观点，并记录仍然好奇的地方。${t?'你也可以回到当前阅读内容，选一段我们继续讨论。':'你更想从哪个角度继续聊？'}`;}
 let generation=0;
 function stop(){generation++;clearTimeout(timer);timer=null;busy=false;const c=current();if(c?.pending){const response=c.messages.at(-1);if(response?.role==='assistant'&&response.cost&&!response.status)response.status='stopped';delete c.pending;}save();}
 function pump(c,m,full){
  busy=true;c.pending=full;let pos=m.text.length;
  
  const token=++generation;
  function tick(){
   if(token!==generation)return;
   pos=Math.min(full.length,pos+5);m.text=full.slice(0,pos);
   if(pos===full.length){m.status='complete';stop();}
   else timer=setTimeout(tick,25);
   save();render();
   const sc=view?.querySelector('.ai-scroll');
   if(sc&&sc.scrollHeight-sc.scrollTop-sc.clientHeight<220)sc.scrollTop=sc.scrollHeight;
   document.querySelectorAll('.pe-chat-messages').forEach(x=>x.scrollTop=x.scrollHeight);
  }
  render();timer=setTimeout(tick,25);
 }
 function generate(c,q){stop();const m={role:'assistant',text:'',cost:qikanDSU.aiPrice};c.messages.push(m);pump(c,m,answer(q,c));}
 function showQuote(question,fromGuide=false,retry=null){
  question=question.trim();
  if(!question||busy||quote?.charging||!qikanDSU.signedIn())return;
  const c=current()||fresh();
  presentQuote({conversation:c.id,question,retry,editing,context:fromGuide?context():null});
  requestAnimationFrame(()=>document.querySelectorAll('.ai-cost-prompt').forEach(node=>{
   if(!node.getClientRects().length)return;
   const scroller=node.closest('.pe-chat')?.querySelector('.pe-chat-messages')||node.closest('.ai-workspace')?.querySelector('.ai-scroll');
   if(scroller)scroller.scrollTop=scroller.scrollHeight;
  }));
 }
 async function confirmQuote(){
  const c=current(),request=quote;
  if(!c||request?.conversation!==c.id||request.charging||busy)return;
  request.charging=true;
  render();
  try{
   await qikanDSU.chargeAI(request.question);
   if(request.preference===qikanDSU.aiPromptKey('confirm'))remember(request);
  }catch(error){
   request.charging=false;
   request.error=qikanDSU.summary().available>=qikanDSU.aiPrice?error.message:'';
   render();
   return;
  }
  quote=null;
  if(request.report){
   const input=view.querySelector('.ai-composer textarea')
   input.value='';input.style.height='auto'
   submitReport(c,request.report,true)
   return
  }
  if(request.context)c.context=request.context;
  if(request.retry!==null)c.messages.splice(request.retry);
  else{
   if(request.editing!==null)c.messages.splice(request.editing);
   c.messages.push({role:'user',text:request.question});
   if(c.messages.length===1)c.title=request.question.slice(0,28);
   editing=null;
   c.draft='';
  }
  c.updated=Date.now();
  document.querySelectorAll('.ai-composer textarea,.pe-chat:not([data-issue-guide]) textarea').forEach(input=>{input.value=c.draft;});
  generate(c,request.question);
 }
 document.addEventListener('submit',event=>{const form=event.target.closest('.ai-composer,.pe-chat-form');if(!form||form.closest('[data-issue-guide]'))return;event.preventDefault();event.stopImmediatePropagation();if(busy){stop();render();return;}const input=form.querySelector('textarea');
  if(input.value.trim()&&!qikanDSU.signedIn())return;
  if(form.classList.contains('is-kexin-composer')&&!window.kexinComposer?.canSend(form,input.value.trim()))return;
  if(form.classList.contains('is-kexin-composer')&&window.kxReport&&(current()?.reportDemo||(!current()?.messages.length&&researchRoute()))){
   const q=input.value.trim()
   if(!q)return
   leaveAnswerDemo()
   const c=current()||fresh()
   if(quote?.charging)return
   c.draft=input.value
   presentQuote({conversation:c.id,question:q,report:settings(q,form,c.messages[1]?.report?.q||'')})
   return
  }
  if(input.value.trim()){leaveAnswerDemo();showQuote(input.value,form.matches('.pe-chat-form'));}},true);
 document.addEventListener('change',event=>{
  if(quote&&!event.target.closest('[data-local-quote]')&&event.target.matches('[data-ai-remember]'))quote.remember=event.target.checked;
 });
 document.addEventListener('input',event=>{
  if(!event.target.matches('textarea'))return;
  const form=event.target.form;
  if(quote?.report&&!quote.charging&&form?.classList.contains('is-kexin-composer')){
   quote=null
   view.querySelector('.ai-composer-quote').replaceChildren()
  }
  if(event.target.matches('textarea')&&form?.querySelector('[data-a2ui-empty-guard]'))syncDemoSend(form,true);
  if(!event.target.closest('[data-issue-guide]')&&event.target.matches('.ai-composer textarea,.pe-chat-form textarea')){const c=current()||fresh(event.target.closest('.pe-chat-form')?context():null);c.draft=event.target.value;save();event.target.style.height='auto';event.target.style.height=Math.min(event.target.scrollHeight,200)+'px';}});
 document.addEventListener('keydown',event=>{if(!event.target.closest('[data-issue-guide]')&&event.target.matches('.ai-composer textarea,.pe-chat-form textarea')&&event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();if(!busy&&(!event.target.form.querySelector('[data-a2ui-empty-guard]')||event.target.value.trim()))event.target.form.requestSubmit();}});
 function closeMobileHistory(){
  if(!view?.classList.contains('active')||!matchMedia('(max-width:760px)').matches)return false;
  const workspace=view.querySelector('.ai-workspace');
  if(!workspace||workspace.classList.contains('ai-sidebar-collapsed'))return false;
  workspace.classList.add('ai-sidebar-collapsed');
  historyOpener?.focus({preventScroll:true});
  return true;
 }
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!event.defaultPrevented&&!document.querySelector('dialog[open]')&&closeMobileHistory())event.preventDefault();
 });
 document.addEventListener('click',async event=>{
  const b=event.target.closest('button');if(!b||b.closest('[data-local-quote]'))return;
  if(b.hasAttribute('data-ai-cost-login')){quote=null;render();window.clubSession.login();return}
  if(b.hasAttribute('data-ai-cost-cancel')){quote=null;render();return;}
  if(b.hasAttribute('data-ai-cost-confirm')){await confirmQuote();return;}
  if(quote?.charging&&b.matches('[data-ai-new],[data-ai-select],[data-ai-delete],[data-ai-edit]'))return;
  if(b.matches('[data-ai-new],[data-ai-select],[data-ai-delete],[data-ai-edit]'))quote=null;
  if(b.hasAttribute('data-ai-new')){leaveAnswerDemo();const next=fresh();if(researchRoute()){next.research=true;next.reportDemo=true;save();history.replaceState(history.state,'','#/search?from=kexin&conversation='+next.id)}editing=null;render();closeMobileHistory();view?.querySelector('textarea').focus();}
  if(b.dataset.aiSelect){leaveAnswerDemo();stop();state.active=b.dataset.aiSelect;editing=null;
   if(view?.classList.contains('active'))history.replaceState(history.state,'','#/search?'+(current()?.research?'from=kexin&':'')+'conversation='+encodeURIComponent(state.active))
   view.querySelector('.ai-scroll').scrollTop=0;save();render();closeMobileHistory();}
  if(b.dataset.aiDelete){stop();state.items=state.items.filter(x=>x.id!==b.dataset.aiDelete);if(state.active===b.dataset.aiDelete)state.active=state.items[0]?.id||null;save();render();}
  if(b.hasAttribute('data-ai-sidebar')){
   const collapsed=view?.querySelector('.ai-workspace').classList.toggle('ai-sidebar-collapsed');
   (collapsed||matchMedia('(max-width:760px)').matches?historyOpener:view?.querySelector('.ai-history [data-ai-sidebar]'))?.focus({preventScroll:true});
  }
  if(b.hasAttribute('data-ai-restore')){const returnUrl=guideReturn();if(returnUrl){sessionStorage.setItem('club-demo-reading-guide-collapsed','false');sessionStorage.setItem('longyuan-reading-guide-collapsed','false');sessionStorage.removeItem(guideReturnKey);location.href=returnUrl;}}
  if(b.dataset.aiPrompt&&researchRoute()){
   const input=view.querySelector('.ai-composer textarea')
   input.value=b.dataset.aiPrompt
   input.dispatchEvent(new Event('input',{bubbles:true}))
   input.focus()
   return
  }
  if(b.dataset.aiPrompt)showQuote(b.dataset.aiPrompt);
  if(b.hasAttribute('data-ai-copy')){await navigator.clipboard.writeText(current().messages[Number(b.dataset.aiCopy)].text);b.innerHTML='已复制';}
  if(b.hasAttribute('data-ai-edit')){stop();editing=Number(b.dataset.aiEdit);const input=view?.classList.contains('active')?view.querySelector('textarea'):b.closest('.pe-chat').querySelector('textarea');input.value=current().messages[editing].text;input.focus();}
  if(b.hasAttribute('data-ai-retry')){const c=current(),i=Number(b.dataset.aiRetry),question=c.messages[i-1]?.text;if(question)showQuote(question,false,i);}
  const prompt=event.target.closest('[data-pe-prompt]');if(prompt){event.stopImmediatePropagation();showQuote(prompt.dataset.pePrompt,true);}
 },true);
 if(view&&matchMedia('(max-width:800px)').matches)view.querySelector('.ai-workspace').classList.add('ai-sidebar-collapsed');
 const mounted=new WeakSet();
 function mount(){
  document.querySelectorAll('.pe-chat').forEach(chat=>{
   if(mounted.has(chat))return;
   mounted.add(chat);
   chat.querySelector('.pe-guide-welcome')?.classList.add('guide-unified-welcome');
   chat.querySelector('.pe-chat-form')?.classList.add('guide-unified-composer');
   const heading=chat.querySelector('.pe-guide-heading'),collapse=heading.querySelector('.pe-chat-toggle');
   if(collapse?.querySelector('i'))collapse.querySelector('i').className='iconfont icon-a-4';
   render();
  });
 }
 new MutationObserver(mount).observe(document.body,{subtree:true,childList:true});mount();
 function open(q){
  if(researchRoute()&&window.kxReport){
   const raw=new URLSearchParams(location.hash.split('?')[1]).get('example')
   const report=raw&&kxReport.shared(raw)
   if(report){submitReport(fresh(),report);return}
  }
  const id=new URLSearchParams(location.hash.split('?')[1]||'').get('conversation');if(id){
   if(state.items.some(x=>x.id===id))state.active=id;
   else {
    const blank=state.items.find(x=>!x.messages.length&&!x.draft&&!x.context);
    state.active=blank?.id||fresh().id;
    const params=new URLSearchParams(location.hash.split('?')[1]);
    params.delete('conversation');
    history.replaceState(history.state,'','#/search?'+params);
   }
  }render();if(q&&current()?.messages.at(-2)?.text!==q)showQuote(q);}
 const mobile=matchMedia('(max-width:800px)');mobile.addEventListener('change',event=>{if(event.matches)view?.querySelector('.ai-workspace').classList.add('ai-sidebar-collapsed');});
 function settings(q,form,root=''){
  return {q,root,library:form.dataset.library||"all",deep:form.elements.mode.value==='DEEP_RESEARCH',knowledge:form.elements.knowledge.checked,web:form.elements.webSearch.checked}
 }
 // Keep streaming transient. Reopening a conversation always shows the completed report.
 function streamReply(thread,c){
  if(!playing)return
  if(playing!==c.messages.at(-1)?.report){playing=null;return}
  const report=thread.querySelector('.kr-turn:last-child .wk-report')
  if(!report)return
  const scroll=thread.closest('.ai-scroll')
  const parts=[...report.querySelectorAll(':scope > .kr-process,:scope > .wk-grid,.wk-reads details,.kr-body > :not(.kr-table-head),:scope > .kr-actions')]
  const controls=report.querySelector('.kr-table-head')
  const progress=document.createElement('div')
  progress.className='kr-progress'
  progress.setAttribute('role','status')
  progress.innerHTML='<i class="iconfont icon-Refresh" aria-hidden="true"></i><span>正在分析问题...</span>'
  report.querySelector('.kr-note').after(progress)
  let follow=true
  const pause=()=>{follow=false}
  const abort=new AbortController()
  scroll.addEventListener('wheel',e=>{if(e.deltaY<0)pause()},{signal:abort.signal})
  scroll.addEventListener('touchstart',pause,{signal:abort.signal})
  scroll.addEventListener('pointerdown',pause,{signal:abort.signal})
  let index=0
  const active=playing
  report.setAttribute('aria-busy','true')

  for(const el of [...parts,controls])if(el)el.classList.add('kr-pending')
  function alive(){
   if(report.isConnected&&active===playing&&researchRoute())return true
   abort.abort()
   if(report.isConnected){
    report.querySelectorAll('.kr-pending').forEach(el=>el.classList.remove('kr-pending'))
    report.removeAttribute('aria-busy');progress.remove()
   }
   return false
  }
  function advance(){
   if(follow&&scroll.scrollHeight>scroll.clientHeight)scroll.scrollTo({top:scroll.scrollHeight,behavior:'smooth'})
  }
  function tick(){
   if(!alive())return
   const el=parts[index++]
   if(el.closest('.kr-body'))progress.remove()
   if(el.matches('.kr-table'))controls?.classList.remove('kr-pending')
   el.classList.remove('kr-pending')
   if(el.matches('p,h1,h2,ol,ul')){
    // Keep links, emphasis and citation buttons intact as each phrase appears.
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
    const chunks=[]
    for(let node=walker.nextNode();node;node=walker.nextNode()){
     const item=node.parentElement.closest('li,ag-reference-part')
     if(item)item.classList.add('kr-pending')
     const text=node.data
     if(!text.trim())continue
     chunks.push({node,item,text})
     node.data=''
    }
    let j=0
    function write(){
     if(!alive()){chunks.forEach(c=>c.node.data=c.text);return}
     let remaining=9
     while(j<chunks.length&&remaining>0){
      const {node,item,text}=chunks[j]
      item?.closest('li')?.classList.remove('kr-pending')
      item?.classList.remove('kr-pending')
      const slice=Array.from(text.slice(node.length)).slice(0,remaining)
      node.appendData(slice.join(''))
      remaining-=slice.length
      if(node.length===text.length)j++
     }
     advance()
     if(j<chunks.length)setTimeout(write,36)
     else setTimeout(tick,90)
    }
    write()
    return
   }
   if(progress.isConnected)(el.closest('.wk-reads')||el).after(progress)
   const next=parts[index]
   let delay=165
   if(el.matches('.kr-process')){
    const search=next?.matches('.wk-grid')
    const reading=next?.matches('.wk-reads details')
    progress.lastChild.textContent=search?'正在搜索资料...':reading?'正在阅读文章...':'正在撰写报告...'
    delay=search?2400:reading?1300:2800
   }else if(el.matches('.wk-grid,.wk-reads details')){
    if(next?.matches('.kr-process'))progress.lastChild.textContent='正在整理资料...'
    delay=next?.matches('.kr-process')?1200:520
   }else progress.remove()
   advance()
   if(next)setTimeout(tick,delay)
   else{
    report.removeAttribute('aria-busy');progress.remove()
    playing=null
    abort.abort()
   }
  }
  setTimeout(tick,1600)
 }
 function submitReport(c,r,animate=false){
  playing=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?r:null
  r.time=new Date().toTimeString().slice(0,5)

  c.reportDemo=c.research=true
  c.updated=Date.now()
  c.draft=''
  if(!c.messages.length)c.title=r.q.slice(0,28)
  c.messages.push({role:'user',text:r.q,sentAt:c.updated},{role:'assistant',report:r,text:kxReport.build(r).intro})
  save()
  const hash='#/search?from=kexin&conversation='+encodeURIComponent(c.id)
  if(researchRoute())history.replaceState(history.state,'',hash)
  else location.hash=hash
  render()
  requestAnimationFrame(()=>{
   const container=view.querySelector('.ai-scroll')
   const turn=container.querySelector('.kr-turn:last-child')
   if(turn)container.scrollTop+=turn.getBoundingClientRect().top-container.getBoundingClientRect().top-104
  })
 }
 function startResearch(question,animate=true){
  if(!view||quote?.charging)return;
  quote=null;
  editing=null;
  const c=fresh();
  if(question&&window.kxReport){
   submitReport(c,settings(question,document.querySelector('#view-kexin .kx-composer')),animate)
   return
  }
  c.draft=question;
  c.reportDemo=true;
  c.research=true;
  save();
  location.hash='#/search?from=kexin&conversation='+encodeURIComponent(c.id);
  render();
  if(question&&window.clubSession?.profile)showQuote(question);
 }
 // Use the same inline prompt for standalone guide and topic forms.
 function confirmAt(question,anchor){
  if(!anchor||!qikanDSU.signedIn()||!qikanDSU.requireMember('ai'))return false;
  const preference=qikanDSU.aiPromptKey('confirm'),request={question,preference};
  if(!preference||anchor.previousElementSibling?.hasAttribute('data-local-quote'))return false;
  const host=document.createElement('div');
  host.setAttribute('data-local-quote','');
  anchor.before(host);
  return new Promise(resolve=>{
   function finish(ok){
    window.removeEventListener('hashchange',cancel);
    host.remove();resolve(ok);
   }
   function cancel(){if(!request.charging)finish(false)}
   async function submit(){
    if(request.charging)return;
    if(preference!==qikanDSU.aiPromptKey('confirm'))return finish(false);
    request.charging=true;host.innerHTML=quoteHTML(request);
    try{await qikanDSU.chargeAI(question);remember(request);finish(true)}
    catch(error){request.charging=false;request.error=error.message;host.innerHTML=quoteHTML(request)}
   }
   window.addEventListener('hashchange',cancel);
   host.onchange=e=>{e.stopPropagation();request.remember=e.target.checked};
   host.onclick=e=>{
    e.stopPropagation();
    if(e.target.closest('[data-ai-cost-confirm]'))submit();
    else if(e.target.closest('[data-ai-cost-cancel],a'))cancel();
   };
   host.innerHTML=quoteHTML(request);
   try{if(localStorage.getItem(preference)==='1'&&qikanDSU.summary().available>=qikanDSU.aiPrice)submit()}catch{}
  });
 }
 window.longyuanConversation={open,startResearch,confirmAt,refresh:render};window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#/search'))open(new URLSearchParams(location.hash.split('?')[1]||'').get('q'));else render();});
 window.addEventListener('storage',event=>{if(event.key===key){try{state=JSON.parse(event.newValue);render();}catch{}}});if(location.hash.split('?')[0]==='#/search')open(new URLSearchParams(location.hash.split('?')[1]||'').get('q'));else render();const pending=current();if(pending?.pending&&pending.messages.at(-1)?.role==='assistant')pump(pending,pending.messages.at(-1),pending.pending);
})();

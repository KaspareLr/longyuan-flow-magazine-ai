/* Add original/text modes to the existing detail/reader UI, without replacing it. */
(()=>{
 const base=new URL('.',document.currentScript.src),states=new WeakMap();
 const icon=n=>`<i class="iconfont club-local-icon icon-${n}" aria-hidden="true"></i>`;
 const pageFigures=data=>data.pages.map(p=>`<figure data-native-page="${p.page}"><div class="native-original-tiles" role="img" aria-label="原貌试读第${p.page}页" style="aspect-ratio:${p.width}/${p.height};grid-template-columns:${p.columns.map(x=>x+'fr').join(' ')};grid-template-rows:${p.rows.map(x=>x+'fr').join(' ')}">${p.tiles.map(t=>`<img data-src="${new URL(t.src,base).href}" alt="" aria-hidden="true" width="${t.width}" height="${t.height}" style="grid-column:${t.col+1};grid-row:${t.row+1}" loading="lazy">`).join('')}</div><figcaption>${String(p.page).padStart(2,'0')} / ${data.pages.length}</figcaption></figure>`).join('');
 const artwork=name=>`<img src="assets/original-reader-ui/${name}.svg" alt="">`;
 function canReadOriginal(){
  return Boolean(window.qikanDSU?.ownsIssue('第一财经','2026年09期'));
 }
 function syncOriginalAccess(){
  const button=document.querySelector('.portal-reader-tools .native-original-toggle');
  if(!button)return;
  const owned=canReadOriginal();
  button.disabled=!owned;
  const label=owned?'原貌阅读':'原貌阅读（购买本期后可用）';
  button.title=label;
  button.setAttribute('aria-label',label);
  if(!owned)document.querySelector('.native-original-spread[open]')?.close();
 }
 window.addEventListener('club-session-change',syncOriginalAccess);
 window.addEventListener('dsu-change',syncOriginalAccess);
 window.addEventListener('issue-ownership-change',syncOriginalAccess);
 function mountSpread(host,tools,data,trigger){
  const dialog=document.createElement('dialog');
  dialog.className='native-original-spread';
  dialog.setAttribute('aria-label','第一财经原貌阅读');
  const colors={white:'白色',green:'浅绿色',yellow:'浅黄色',blue:'浅蓝色'};
  const spreads=[[data.pages[0]],...data.pages.slice(1).filter((_,i)=>i%2===0).map((_,i)=>data.pages.slice(i*2+1,i*2+3))];
  const thumbnails=spreads.map(pages=>{
   const first=pages[0].page,last=pages.at(-1).page,label=first===1?'封面':`第 ${first}–${last} 页`;
   return `<button type="button" data-original-jump="${first}" aria-label="${label}">
    <span class="original-thumbnail-pages">${pageFigures({pages}).replaceAll('data-src=', 'src=')}</span></button>`;
  }).join('');
  dialog.innerHTML=`
   <div class="original-rail original-rail-left" aria-label="向前翻页">
    <button data-original-step="-1" aria-label="上一原貌页">${artwork('5623e')}</button>
    <button data-original-edge="first" aria-label="跳到首页">${artwork('98641')}</button>
   </div>
   <div class="native-original-pages original-spread-pages">${pageFigures(data)}<button class="original-open-cover" type="button" aria-label="打开杂志封面"></button></div>
   <div class="original-rail original-rail-right" aria-label="原貌阅读工具">
    <button data-original-directory aria-label="原貌目录" aria-expanded="false">${artwork('8d639')}</button>
    <div class="original-rail-group">
     <button data-original-step="1" aria-label="下一原貌页">${artwork('5623e')}</button>
     <button data-original-edge="last" aria-label="跳到末页">${artwork('0fb05')}</button>
    </div>
    <button class="original-mode-active" data-original-close aria-label="切换为文本阅读">${icon('double')}</button>
    <div class="original-color-settings">
     <div class="original-color-options" role="group" aria-label="阅读背景色" aria-hidden="true" inert>
      ${Object.entries(colors).map(([color,label])=>`<button type="button" data-original-color="${color}" aria-label="${label}" title="${label}" aria-pressed="${color==='white'}"></button>`).join('')}
     </div>
     <button data-original-more aria-label="更多阅读选项" aria-expanded="false">${artwork('cc41b')}${artwork('98ae5')}</button>
    </div>
   </div>
   <output class="original-spread-number" aria-live="polite"></output>
   <section class="original-thumbnail-directory" aria-label="原貌目录" hidden>${thumbnails}</section>
   <a class="original-official-link" hidden href="${data.source}" target="_blank" rel="noopener">在官网查看原貌</a>`;
  const stage=dialog.querySelector('.original-spread-pages');
  const figures=[...stage.querySelectorAll('figure')];
  const pageButtons=figures.map(figure=>{
   const button=document.createElement('button');
   button.type='button';button.className='original-page-turn';button.hidden=true;
   figure.append(button);
   return button;
  });
  const panel=dialog.querySelector('.original-color-options');
  const more=dialog.querySelector('[data-original-more]');
  const rail=dialog.querySelector('.original-rail-right');
  const directory=dialog.querySelector('.original-thumbnail-directory');
  const coverButton=stage.querySelector('.original-open-cover');
  const breakpoint=matchMedia('(max-width:760px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let current=0, opening=null, exiting=false;
  function loadPage(figure){
   figure.querySelectorAll('img[data-src]').forEach(img=>{img.src=img.dataset.src;delete img.dataset.src;});
  }
  const spreadSize=()=>breakpoint.matches?1:2;
  const startAt=index=>index===0?0:1+Math.floor((index-1)/spreadSize())*spreadSize();
  const lastStart=()=>startAt(figures.length-1);
  function showPanel(mode){
   const expanded=mode==='more';
   directory.hidden=mode!=='directory';
   panel.inert=!expanded;panel.setAttribute('aria-hidden',String(!expanded));
   more.setAttribute('aria-expanded',String(expanded));
   more.setAttribute('aria-label',expanded?'收起背景色选项':'更多阅读选项');
   dialog.querySelector('[data-original-directory]').setAttribute('aria-expanded',String(!directory.hidden));
   dialog.querySelector('.original-official-link').hidden=!expanded;
   dialog.classList.toggle('has-color-options',expanded);
   stage.inert=!directory.hidden;
   dialog.classList.toggle('is-directory',!directory.hidden);
  }
  const readerMotion={duration:650,easing:'cubic-bezier(.2,.75,.25,1)'};
  const coverMotion=[
   {transform:'perspective(1100px) translateY(110dvh) rotateX(26deg) rotateY(-14deg)',opacity:.45},
   {transform:'translateY(-2%) var(--original-cover-pose)',opacity:1,offset:.82},
   {transform:'var(--original-cover-pose)',opacity:1}
  ];
  function railOffset(){
   const from=tools.getBoundingClientRect(),to=rail.getBoundingClientRect();
   return `${from.x+from.width/2-to.x-to.width/2}px ${from.y+from.height/2-to.y-to.height/2}px`;
  }
  async function returnToText(){
   if(exiting)return;
   if(reduced.matches){dialog.close();return;}
   exiting=true;clearTurn();showPanel(null);
   const destination=railOffset();
   rail.getAnimations().forEach(animation=>animation.cancel());
   figures[0].getAnimations().forEach(animation=>animation.cancel());
   dialog.classList.add('is-returning');
   const page=startAt(current)===0?figures[0]:stage;
   const frames=page===stage?[
    {transform:'translateY(85dvh) scale(.9)',opacity:0},
    {transform:'translateY(0) scale(1)',opacity:1}
   ]:coverMotion;
   const retreat=page.animate(frames,{...readerMotion,fill:'both'});
   retreat.playbackRate=-1;retreat.currentTime=readerMotion.duration;
   const toolbar=rail.animate([
    {translate:'0 0',opacity:1},
    {translate:destination,opacity:.1}
   ],{duration:450,delay:170,easing:'cubic-bezier(.35,0,.8,.35)',fill:'both'});
   const dismiss=dialog.animate([
    {backgroundColor:getComputedStyle(dialog).backgroundColor},{backgroundColor:'transparent'}
   ],{duration:620,fill:'forwards'});
   await Promise.allSettled([retreat.finished,toolbar.finished,dismiss.finished]);
   if(dialog.open)dialog.close();
   [retreat,toolbar,dismiss].forEach(animation=>animation.cancel());
  }
  function pageHeight(pages,cover=false){
   const inset=cover ? .82 : 1;
   const widthLimit=stage.clientWidth*inset/pages.length;
   return Math.min(stage.clientHeight*inset,...pages.map(page=>widthLimit*page.height/page.width));
  }
  function draw(){
   if(!dialog.open)return;
   const start=startAt(current),size=start===0?1:spreadSize();
   dialog.classList.toggle('is-cover',start===0);coverButton.hidden=start!==0;
   const visible=data.pages.slice(start,start+size);
   const height=pageHeight(visible,start===0);
   if(start===0){coverButton.style.width=height*visible[0].width/visible[0].height+"px";coverButton.style.height=height+"px";}
   figures.forEach((figure,index)=>{
    figure.hidden=index<start||index>=start+visible.length;
    if(figure.hidden)return;
    const page=data.pages[index], tiles=figure.querySelector('.native-original-tiles');
    tiles.style.width=height*page.width/page.height+'px';
    tiles.style.height=height+'px';
    loadPage(figure);
    const direction=index===start?-1:1;
    const button=pageButtons[index];
    button.hidden=start===0||size!==2||(direction===1&&start===lastStart());
    button.dataset.originalStep=direction;
    button.setAttribute('aria-label',direction<0?'点击左页翻回上一跨页':'点击右页翻到下一跨页');
   });
   if(!reduced.matches&&spreadSize()===2){
    const first=Math.max(1,start-1),last=Math.min(figures.length,start+4);
    for(let index=first;index<last;index++){
     loadPage(figures[index]);
     window.originalPaperMesh?.prepare(data.pages[index],figures[index]);
    }
   }
   const first=visible[0].page,last=visible.at(-1).page;
   dialog.querySelector('output').textContent=(first===last?first:first+'–'+last)+'  共 '+figures.length+' 页';
   directory.querySelectorAll('[data-original-jump]').forEach(item=>item.setAttribute('aria-current',String(Number(item.dataset.originalJump)===data.pages[startAt(current)].page)));
   dialog.querySelectorAll('[data-original-step="-1"],[data-original-edge="first"]').forEach(button=>button.disabled=start===0);
   dialog.querySelectorAll('[data-original-step="1"],[data-original-edge="last"]').forEach(button=>button.disabled=start===lastStart());
  }
  async function turnCover(next){
   const [cover,left,right]=data.pages;
   const closedHeight=pageHeight([cover],true),closedWidth=closedHeight*cover.width/cover.height;
   const height=pageHeight([left,right]);
   const leftWidth=height*left.width/left.height,rightWidth=height*right.width/right.height;
   const spine=(stage.clientWidth+leftWidth-rightWidth)/2;
   const shift=(stage.clientWidth-closedWidth)/2-spine;
   const scene=document.createElement('div');
   scene.className='original-turn-scene';
   scene.setAttribute('aria-hidden','true');
   Object.assign(scene.style,{left:spine+'px',top:(stage.clientHeight-height)/2+'px',width:rightWidth+'px',height:height+'px'});
   const pose=document.createElement('div');
   pose.className='original-turn-pose';
   const leaf=document.createElement('div');
   leaf.className='original-turning-leaf';
   const [front,back,under]=[0,1,2].map(copyPage);
   back.classList.add('original-leaf-back');
   leaf.append(front,back);pose.append(under,leaf);scene.append(pose);stage.append(scene);
   figures[0].getAnimations().forEach(animation=>animation.cancel());
   const closed='translateX('+shift+'px) scale('+closedWidth/rightWidth+', '+closedHeight/height+')';
   const duration=820, flatten=.28;
   const easing='cubic-bezier(.35,.12,.25,1)';
   const options={duration,fill:'both'};
   const animations=[
    scene.animate([{transform:closed},{transform:closed,offset:flatten,easing},{transform:'none'}],options),
    pose.animate([{transform:'var(--original-cover-pose)',easing},{transform:'none',offset:flatten},{transform:'none'}],options),
    leaf.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(0deg)',offset:flatten,easing},{transform:'rotateY(-180deg)'}],options)
   ];
   await finishTurn(scene,animations,next,next===0,duration);
  }
  function copyPage(index){
   const figure=figures[index];
   loadPage(figure);
   const tiles=figure.querySelector('.native-original-tiles').cloneNode(true);
   tiles.style.width='100%';tiles.style.height='100%';
   tiles.querySelectorAll('img').forEach(img=>img.loading='eager');
   return tiles;
  }
  function spreadGeometry(start){
   const pages=data.pages.slice(start,start+2);
   const height=pageHeight(pages);
   const [left,right=0]=pages.map(page=>height*page.width/page.height);
   return {height,left,right,spine:(stage.clientWidth+left-right)/2,top:(stage.clientHeight-height)/2};
  }
  function curlLeaf(leaf,front,back,width,options){
   const count=16;
   const samples=[0,.12,.26,.42,.58,.74,.88,1];
   const animations=[];
   for(let index=0;index<count;index++){
    const strip=document.createElement('div');
    strip.className='original-paper-strip';
    strip.style.width=(100/count)+'%';
    for(const [page,reverse] of [[front,false],[back,true]]){
     const face=document.createElement('div');
     face.className=reverse?'original-paper-face original-paper-back':'original-paper-face';
     const texture=page.cloneNode(true);
     texture.style.width=width+'px';
     texture.style.left=(-width/count*(reverse?count-1-index:index))+'px';
     const shade=document.createElement('span');
     shade.className='original-paper-shade';
     face.append(texture,shade);strip.append(face);
     animations.push(shade.animate(samples.map(offset=>({
      offset,opacity:Math.sin(Math.PI*offset)**2*(.06+.23*(index/count))*(reverse ? .7 : 1)
     })),options));
    }
    leaf.append(strip);
    animations.push(strip.animate(samples.map(offset=>{
     const bend=1.2*Math.sin(Math.PI*offset)**1.6;
     const position=index/count;
     const angle=bend*position;
     const x=bend>1e-5?width*Math.sin(angle)/bend:width*position;
     const z=bend>1e-5?width*(1-Math.cos(angle))/bend:0;
     return {offset,transform:`translate3d(${x}px,0,${z}px) rotateY(${-angle}rad)`};
    }),options));
   }
   return animations;
  }
  function turnSpread(from,to,corner){
   const early=Math.min(from,to),late=Math.max(from,to);
   const a=spreadGeometry(early),b=spreadGeometry(late);
   const scene=document.createElement('div');
   scene.className='original-spread-turn';
   scene.setAttribute('aria-hidden','true');
   function place(element,x,y,width,height){
    Object.assign(element.style,{position:'absolute',left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
    scene.append(element);
   }
   place(copyPage(early),a.spine-a.left,a.top,a.left,a.height);
   if(b.right)place(copyPage(late+1),b.spine,b.top,b.right,b.height);
   const leaf=document.createElement('div');
   leaf.className='original-turning-leaf';
   const front=copyPage(early+1),back=copyPage(late);
   place(leaf,a.spine,a.top,a.right,a.height);
   stage.append(scene);
   const duration=640;
   const options={duration,easing:'cubic-bezier(.32,.12,.24,1)',fill:'both'};
   const animation=leaf.animate([
    {transform:'translate3d(0,0,0) rotateY(0deg) scale(1)'},
    {transform:`translate3d(${b.spine-a.spine}px,${b.top-a.top}px,0) rotateY(-180deg) scale(${b.left/a.right},${b.height/a.height})`}
   ],options);
   const cleanup=window.originalPaperMesh?.mount({
    scene,stage,front:data.pages[early+1],back:data.pages[late],
    from:a,to:b,clock:animation,corner
   });
   const curves=cleanup?[]:curlLeaf(leaf,front,back,a.right,options);
   const shadow=document.createElement('div');
   shadow.className='original-paper-cast-shadow';
   place(shadow,a.spine-a.right,a.top,2*a.right,a.height);
   const cast=shadow.animate([
    {opacity:0,transform:'translateX(15%)'},
    {opacity:.28,transform:'translateX(0)'},
    {opacity:0,transform:'translateX(-15%)'}
   ],options);
   void finishTurn(scene,[animation,...curves,cast],to,to<from,duration,cleanup);
  }
  async function finishTurn(scene,animations,next,reverse,duration,cleanup){
   const focusDirection=document.activeElement?.classList.contains('original-page-turn')?
    document.activeElement.dataset.originalStep:null;
   const turn={animations,scene,cleanup};
   opening=turn;
   stage.classList.add('is-turning');
   if(reverse)for(const animation of animations){
    animation.playbackRate=-1;animation.currentTime=duration;
   }
   try {
    await Promise.all(animations.map(animation=>animation.finished));
    if(opening===turn){
     current=next;clearTurn();draw();
     const active=document.activeElement;
     if(focusDirection&&(active===document.body||stage.contains(active))){
      const control=pageButtons.find(button=>!button.hidden&&!button.closest('figure').hidden&&button.dataset.originalStep===focusDirection);
      (control||dialog.querySelector('.original-mode-active')).focus({preventScroll:true});
     }
    }
   } catch {
    // Closing the reader or resizing the stage cancels the temporary scene.
   } finally {
    if(opening===turn)clearTurn();
   }
  }
  function clearTurn(){
   if(!opening)return;
   const {animations,scene,cleanup}=opening;
   opening=null;
   animations.forEach(animation=>animation.cancel());
   cleanup?.();scene.remove();stage.classList.remove('is-turning');
  }
  function go(index,animateSpread=false,corner=0){
   if(opening)return;
   const next=Math.max(0,Math.min(figures.length-1,index));
   const from=startAt(current),to=startAt(next);
   if(((from===0&&to===1)||(from===1&&to===0))&&spreadSize()===2&&figures.length>=3&&!reduced.matches){
    void turnCover(next);return;
   }
   if(animateSpread&&from>0&&Math.abs(to-from)===2&&spreadSize()===2&&!reduced.matches){
    turnSpread(from,to,corner);return;
   }
   current=next;draw();
  }
  function step(direction,corner=0){
   showPanel(null);
   const start=startAt(current);
   go(direction>0?(start===0?1:start+spreadSize()):start-spreadSize(),true,corner);
  }
  const observer=new ResizeObserver(()=>{
   if(opening)clearTurn();
   draw();
  });
  dialog.addEventListener('click',event=>{
   const button=event.target.closest('button');
   if(!button||exiting)return;
   if(button.hasAttribute('data-original-close')){void returnToText();return;}
   if(button===coverButton)step(1);
   if(button.dataset.originalStep){
    const bounds=button.getBoundingClientRect();
    const corner=button.classList.contains('original-page-turn')&&event.detail?
     1-2*(event.clientY-bounds.top)/bounds.height:0;
    step(Number(button.dataset.originalStep),corner);
   }
   if(button.dataset.originalEdge){showPanel(null);go(button.dataset.originalEdge==='first'?0:lastStart());}
   if(button.hasAttribute('data-original-directory'))showPanel(directory.hidden?'directory':null);
   if(button===more)showPanel(panel.inert?'more':null);
   if(button.dataset.originalJump){
    showPanel(null);go(data.pages.findIndex(page=>page.page===Number(button.dataset.originalJump)));
    dialog.querySelector('[data-original-directory]').focus();
   }
   if(button.dataset.originalColor){
    dialog.dataset.background=button.dataset.originalColor;
    panel.querySelectorAll('button').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
   }
  });
  dialog.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&(!directory.hidden||!panel.inert)){
    event.preventDefault();
    const control=directory.hidden?more:dialog.querySelector("[data-original-directory]");showPanel(null);control.focus();
   }
   if(exiting||!['ArrowLeft','ArrowRight'].includes(event.key))return;
   event.preventDefault();step(event.key==='ArrowLeft'?-1:1);
  });
  dialog.addEventListener('cancel',event=>{event.preventDefault();void returnToText();});
  trigger.addEventListener('click',()=>{
   if(dialog.open||!canReadOriginal())return;
   current=0;
   host.classList.add('native-spread-open');
   trigger.setAttribute('aria-pressed','true');
   dialog.showModal();observer.observe(stage);draw();
   figures.slice(1,3).forEach(loadPage);
   if(!reduced.matches){
    figures[0].animate(coverMotion,readerMotion);
    rail.animate([{translate:railOffset()},{translate:'0 0'}],
     {duration:450,easing:readerMotion.easing});
   }
  });
  dialog.addEventListener('close',()=>{
   clearTurn();exiting=false;dialog.classList.remove('is-returning');
   observer.disconnect();host.classList.remove('native-spread-open');trigger.setAttribute('aria-pressed','false');showPanel(null);
   const focus=trigger.closest('[inert]')?tools.querySelector('.reader-tools-toggle'):trigger;
   focus?.focus({preventScroll:true});
  });
  states.set(host,dialog);tools.append(trigger);host.append(dialog);syncOriginalAccess();
 }
 function mount(host,tools){
  if(!host||!tools||states.has(host))return;
  const data=window.magazineOriginalData;if(!data?.pages?.length)return;
  const button=document.createElement('button');button.type='button';button.className='native-original-toggle rd-button pe-icon-button';button.setAttribute('aria-label','切换为原貌阅读');button.setAttribute('title','原貌阅读');button.setAttribute('aria-pressed','false');button.innerHTML=icon('double')+'<span class="pe-tooltip">原貌阅读</span>';
  if(tools.matches('.portal-reader-tools')){mountSpread(host,tools,data,button);return;}
  const view=document.createElement('section');view.className='native-original-view';view.hidden=true;view.setAttribute('aria-label','第一财经原貌试读');
  view.innerHTML=`<header class="native-original-heading"><div><span class="pe-kicker">ORIGINAL EDITION</span><h2>第一财经 · 原貌阅读</h2><p>2026年09期 · 已收录11页试读</p></div></header><div class="native-original-controls"><button type="button" data-native-prev aria-label="上一原貌页">${icon('Arrow_Forward-2')}</button><label>原貌页 <select aria-label="跳转原貌页">${data.pages.map(p=>`<option value="${p.page}">${String(p.page).padStart(2,'0')}</option>`).join('')}</select> / ${data.pages.length}</label><button type="button" data-native-next aria-label="下一原貌页">${icon('Arrow_Forward-2')}</button></div><div class="native-original-pages">${pageFigures(data)}</div><p class="native-original-end">已读完本地收录的试读部分。<a href="${data.source}" target="_blank" rel="noopener">前往官方继续阅读</a></p>`;
  const state={button,view,original:false,page:1,textY:0,originalY:0};states.set(host,state);tools.append(button);host.append(view);
  function fit(){
   if(!state.original)return;
   const topbar=document.querySelector('.site-header,body>.topbar');
   const bottom=topbar?.getBoundingClientRect().bottom||0;
   const top=Math.max(16,Math.min(innerHeight*.35,bottom+16));
   view.style.setProperty('--native-top',top+'px');
   const stage=view.querySelector('.native-original-pages'),tile=view.querySelector(`[data-native-page="${state.page}"] .native-original-tiles`);
   const page=data.pages[state.page-1],height=Math.max(40,stage.clientHeight-28),width=Math.min(stage.clientWidth,height*page.width/page.height);
   tile.style.width=width+'px';tile.style.height=(width*page.height/page.width)+'px';
  }
  function controls(){
   view.querySelector('select').value=String(state.page);view.querySelector('[data-native-prev]').disabled=state.page===1;view.querySelector('[data-native-next]').disabled=state.page===data.pages.length;
   view.querySelectorAll('[data-native-page]').forEach(fig=>{fig.hidden=Number(fig.dataset.nativePage)!==state.page;if(!fig.hidden&&state.original)fig.querySelectorAll('img[data-src]').forEach(img=>{img.src=img.dataset.src;delete img.dataset.src});});
   requestAnimationFrame(fit);
  }
  function go(n){state.page=Math.max(1,Math.min(data.pages.length,Number(n)));controls();}
  button.addEventListener('click',()=>{
   if(state.original)state.originalY=scrollY;else state.textY=scrollY;
   state.original=!state.original;host.classList.toggle('native-original-mode',state.original);view.hidden=!state.original;button.setAttribute('aria-pressed',String(state.original));button.setAttribute('aria-label',state.original?'切换为文本阅读':'切换为原貌阅读');button.title=state.original?'文本阅读':'原貌阅读';button.innerHTML=icon(state.original?'FontNew':'double')+`<span class="pe-tooltip">${state.original?'文本阅读':'原貌阅读'}</span>`;
   if(state.original){controls();requestAnimationFrame(()=>{fit();const top=parseFloat(view.style.getPropertyValue('--native-top'));window.scrollTo({top:scrollY+view.getBoundingClientRect().top-top,behavior:'instant'});requestAnimationFrame(fit);});}
   else requestAnimationFrame(()=>window.scrollTo({top:state.textY,behavior:'instant'}));
  });
  view.querySelector('select').addEventListener('change',ev=>go(ev.target.value));view.querySelector('[data-native-prev]').addEventListener('click',()=>go(state.page-1));view.querySelector('[data-native-next]').addEventListener('click',()=>go(state.page+1));
  new ResizeObserver(fit).observe(view.querySelector('.native-original-pages'));
  window.addEventListener('resize',fit,{passive:true});
  view.addEventListener('keydown',event=>{if(event.target.matches('select,input,textarea'))return;if(event.key==='ArrowRight'){event.preventDefault();go(state.page+1);}if(event.key==='ArrowLeft'){event.preventDefault();go(state.page-1);}});
  controls();
 }
 function sync(){
  const hash=decodeURIComponent(location.hash);
  if(location.pathname.endsWith('/portal.html')&&hash.includes('context=magazine')&&hash.includes('resource=第一财经'))mount(document.querySelector('.portal-reader-content'),document.querySelector('.portal-reader-tools'));
  document.querySelectorAll('.view.active .pe-resource-detail').forEach(detail=>{if(detail.querySelector('.pe-identity-top h1')?.textContent.trim()!=='第一财经'||!/2026.*0?9\s*期/.test(detail.querySelector('.pe-metadata')?.textContent||''))return;mount(detail.querySelector('.pe-reading'),detail.querySelector('.pe-social'));});
 }
 let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;sync();});}).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',sync);sync();
})();

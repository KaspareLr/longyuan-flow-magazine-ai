/* Shared route motion for local documents, hash routes, and browser history. */
(()=>{
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const root=()=>document.querySelector('#app > .view.active,#portal-main,body > main:not(#app)');
 const easing='cubic-bezier(.23,1,.32,1)';
 const handoffKey='club-publication-arrival';
 const accountHandoffKey='club-account-arrival';
 const isAccount=url=>url.pathname.endsWith('/portal.html')&&/^#\/me(?:\?|$)/.test(url.hash);
 let accountSource=history.state?.clubAccountSource||null;

 function rememberAccountSource(source){
  accountSource=source;
  history.replaceState({...history.state,clubAccountSource:source},'');
 }

 // A cross-document entry needs the full source URL, including its hash route.
 try{
  const arrival=JSON.parse(sessionStorage.getItem(accountHandoffKey));
  if(arrival?.target===location.href&&isAccount(new URL(location.href))){
   sessionStorage.removeItem(accountHandoffKey);
   rememberAccountSource(arrival.source);
  }
 }catch{}
 let historyRestore=null;
 const content=main=>main?.querySelector('.oc-publication .oc-main')||main;
 const special=()=>!!document.querySelector('.book-opening-stage,.publication-entry-stage,.book-entry-veil');
 let sequence=0,exitAnimation=null,entryAnimation=null,routeFrame=0,lastURL=location.href;
 function cancel(){
  entryAnimation?.cancel();
  entryAnimation=null;
  exitAnimation?.cancel();
  exitAnimation=null;
  cancelAnimationFrame(routeFrame);
 }
 function remember(){
  if(!document.querySelector('#view-find.active,#view-magazines.active'))return;
  try{history.replaceState({...history.state,clubScroll:scrollY},'');}catch{}
 }
 function restore(){
  if(historyRestore===null)return;
  const y=historyRestore;
  historyRestore=null;
  requestAnimationFrame(()=>scrollTo({top:y,behavior:'instant'}));
 }
 function enter(){
  const main=root();
  let arrival=false;
  try{
   const pending=JSON.parse(sessionStorage.getItem(handoffKey)||'null');
   arrival=pending?.url===location.href&&Date.now()-pending.at<10000;
   if(arrival){
    sessionStorage.removeItem(handoffKey);
    history.replaceState({...history.state,clubPublicationSource:pending.from},'');
   }
  }catch{}
  if(main&&!reduced()&&!special()){
   if(arrival){
    entryAnimation=main.querySelector('.mh-identity')?.animate([{opacity:.78,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:190,easing});
   }else if(!main.matches('#view-home')&&!main.querySelector('.people-guide-hero,.books-home-hero,.magazines-home-hero')){
    entryAnimation=content(main).animate([{opacity:.72},{opacity:1}],{duration:180,easing});
   }
  }
  if(!document.querySelector('#view-find.active'))restore();
 }
 async function publicationHome(destination,image){
  const target=new URL(destination,location.href);
  remember();
  const token=++sequence;cancel();
  if(!reduced()&&image?.complete&&image.naturalWidth){
   const volume=image.closest('[data-book-tilt]')?.querySelector('.oc-book-object');
   const surface=volume||image;
   if(surface.getBoundingClientRect().width){
    const frames=volume?[
     {transform:getComputedStyle(volume).transform,translate:'0 0'},
     {transform:'rotateY(0deg)',translate:'0 -7px'}
    ]:[{translate:'0 0'},{translate:'0 -7px'}];
    exitAnimation=surface.animate(frames,{duration:145,easing,fill:'forwards',id:'publication-departure'});
    await exitAnimation.finished.catch(()=>{});
   }
  }
  if(token!==sequence)return;
  try{sessionStorage.setItem(handoffKey,JSON.stringify({url:target.href,from:location.href,at:Date.now()}));}catch{}
  location.assign(target.href);
 }
 function scheduleEntry(){
  cancelAnimationFrame(routeFrame);
  routeFrame=requestAnimationFrame(enter);
 }
 async function navigate(destination){
  const target=new URL(destination,location.href);if(target.href===location.href)return;
  if(target.origin!==location.origin||target.protocol!==location.protocol){location.assign(target.href);return;}
  remember();
  const sameDocument=target.pathname===location.pathname&&target.search===location.search;
  if(sameDocument){
   const token=++sequence;cancel();
   const surface=content(root());
   const navigationExit=window.clubNavigation?.exitTo(target);
   if(surface&&!reduced()&&!special()){
    exitAnimation=surface.animate([{opacity:1},{opacity:.82}],{duration:90,easing,fill:'forwards'});
    await Promise.all([exitAnimation.finished.catch(()=>{}),navigationExit]);
   }else if(navigationExit)await navigationExit;
   if(token===sequence)location.hash=target.hash;
   return;
  }
  const token=++sequence;cancel();const main=root();
  const navigationExit=window.clubNavigation?.exitTo(target);
  if(main&&!reduced()&&!special()){
   exitAnimation=main.animate([{opacity:1},{opacity:.82}],{duration:110,easing,fill:'forwards'});await Promise.all([exitAnimation.finished.catch(()=>{}),navigationExit]);
  }else await navigationExit;
  if(token!==sequence)return;
  if(isAccount(target)&&!isAccount(new URL(location.href))){
   try{sessionStorage.setItem(accountHandoffKey,JSON.stringify({target:target.href,source:location.href}));}catch{}
  }
  location.assign(target.href);
 }
 async function back(fallback){const token=++sequence;cancel();const main=root();
  const previous=window.navigation?.entries().find(entry=>entry.index===window.navigation.currentEntry?.index-1)?.url;
  const navigationExit=window.clubNavigation?.exitTo(previous||fallback);
  if(main&&!reduced()){
   exitAnimation=main.animate([{opacity:1},{opacity:.82}],{duration:110,easing,fill:'forwards'});
   await Promise.all([exitAnimation.finished.catch(()=>{}),navigationExit]);
  }else await navigationExit;if(token!==sequence)return;if(history.length>1)history.back();else navigate(fallback||new URL('index.html',document.currentScript?.src||location.href));}
 function publicationBack(fallback){
  if(history.state?.clubPublicationSource&&history.length>1)return back(fallback);
  return navigate(fallback);
 }
 function accountBack(){
  const entries=window.navigation?.entries()||[];
  const index=window.navigation?.currentEntry?.index;
  const source=entries.slice(0,index).reverse().find(entry=>{
   const url=entry.url&&new URL(entry.url);
   return url?.origin===location.origin&&!isAccount(url)&&(!accountSource||url.href===accountSource);
  });
  if(source){history.go(source.index-index);return;}
  return navigate(accountSource||'index.html#/frontpage');
 }
 window.clubPageMotion={navigate,back,accountBack,publicationHome,publicationBack,restore,update(callback){++sequence;cancel();callback();scheduleEntry();}};
 window.addEventListener('hashchange',()=>{
  if(lastURL===location.href)return;
  const previous=new URL(lastURL);lastURL=location.href;
  if(isAccount(new URL(lastURL))){
   if(!isAccount(previous))rememberAccountSource(history.state?.clubAccountSource||previous.href);
   else if(accountSource)rememberAccountSource(accountSource);
  }else accountSource=null;
  if(previous.hash.split('?')[0]===location.hash.split('?')[0]&&location.hash.startsWith('#/find'))return;
  if(!document.querySelector('#app,#portal-main')&&!location.hash.startsWith('#/'))return;
  ++sequence;cancel();
  scheduleEntry();
 },true);
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download')||link.target&&link.target!=='_self')return;
  if(link.matches('.login,.nav-login,[data-club-login],[data-publication-opening]'))return;
  const target=new URL(link.href,location.href);if(target.origin!==location.origin||target.protocol!==location.protocol||target.href===location.href)return;
  const sameDocument=target.pathname===location.pathname&&target.search===location.search;
  if(sameDocument&&!link.closest('body > header .qikan-nav nav,.oc-dock')){remember();return;}
  // Specialized magazine links outside the header retain their route handlers.
  event.preventDefault();event.stopImmediatePropagation();navigate(target.href);
 },true);
 window.addEventListener('popstate',()=>{historyRestore=history.state?.clubScroll??null;});
 document.addEventListener('DOMContentLoaded',()=>{
  if(performance.getEntriesByType('navigation')[0]?.type==='back_forward')historyRestore=history.state?.clubScroll??null;
  scheduleEntry();
 },{once:true});
 window.addEventListener('pageshow',event=>{if(event.persisted){cancel();lastURL=location.href;}});
 window.addEventListener('pagehide',()=>{++sequence;cancel();});
})();

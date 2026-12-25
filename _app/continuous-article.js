/* Single-article progress only. Article navigation is explicit. */
(()=>{
 const main=document.querySelector('#portal-main');
 const bar=document.querySelector('body > .portal-reading-progress');
 if(!main||!bar)return;
 let frame=0;
 function update(){
  frame=0;
  if(!document.body.classList.contains('issue-full-page'))return;
  const reader=main.querySelector('.portal-reader');
  if(!reader||reader.querySelector('.native-original-mode'))return;
  const edge=Math.min(180,innerHeight*.25);
  const top=reader.getBoundingClientRect().top;
  const bottom=(reader.querySelector('.single-extras')||reader).getBoundingClientRect();
  const end=reader.querySelector('.single-extras')?bottom.top:bottom.bottom;
  const progress=(edge-top)/Math.max(1,end-top-innerHeight+edge);
  bar.style.transform='scaleX('+Math.max(0,Math.min(1,progress))+')';
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 new ResizeObserver(schedule).observe(main);
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 addEventListener('hashchange',schedule);
 schedule();
})();

(() => {
 "use strict";
 const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const plan = [
  [".hero .badge-live","type"],[".hero h1","warp"],[".hero .lead","left"],
  [".hero .wrap > div:last-child","bottom"],[".kinetic-band","flash"],
  [".stack-section .sec-head","right"],[".card-3d:nth-child(odd)","left"],
  [".card-3d:nth-child(even)","right"],[".h-scroll-sticky > div","type"],
  [".slide-card:nth-child(odd)","warp"],[".slide-card:nth-child(even)","bottom"],
  [".calc-sec .sec-head","top"],[".est-grid","flash"],["footer","warp"]
 ];
 const assigned = new Map();
 plan.forEach(([selector,effect]) => document.querySelectorAll(selector).forEach(node => {
  if(!assigned.has(node)) assigned.set(node,effect);
 }));
 const nodes=[...assigned.keys()];
 nodes.forEach((node,i)=>{
  node.dataset.reveal=assigned.get(node);
  if(node.matches(".card-3d,.slide-card")) node.style.setProperty("--delay",(i%4)*110+"ms");
 });
 if(reduce || !("IntersectionObserver" in window)){
  nodes.forEach(node=>node.classList.add("is-visible"));
 }else{
  const observer=new IntersectionObserver((entries,obs)=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}
   });
  },{threshold:.12,rootMargin:"0px 0px -55px 0px"});
  nodes.forEach(node=>observer.observe(node));
 }
 const progress=document.getElementById("prog");
 let ticking=false;
 const update=()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  if(progress)progress.style.width=(max>0?scrollY/max*100:0)+"%";
  ticking=false;
 };
 addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
 update();
 // Small pointer parallax on desktop only; never blocks touch scrolling.
 if(!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches){
  const hero=document.querySelector(".hero");
  hero?.addEventListener("pointermove",e=>{
   const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   hero.style.setProperty("--pointer-x",(x*14).toFixed(1)+"px");
   hero.style.setProperty("--pointer-y",(y*10).toFixed(1)+"px");
  },{passive:true});
 }
 // Studio-created sections can be revealed after the initial page load.
 if(!reduce && "MutationObserver" in window){
  const dynamicObserver=new MutationObserver(records=>{
   records.flatMap(r=>[...r.addedNodes]).filter(n=>n.nodeType===1).forEach(n=>{
    const candidates=[n,...n.querySelectorAll?.(".custom-sec,.custom-card,.sec-head,h2")||[]];
    candidates.forEach((el,i)=>{
     if(el.matches?.(".custom-sec,.custom-card,.sec-head,h2")&&!el.dataset.reveal){
      el.dataset.reveal=i%2?"left":"right";requestAnimationFrame(()=>el.classList.add("is-visible"));
     }
    });
   });
  });
  dynamicObserver.observe(document.body,{childList:true,subtree:true});
 }
})();
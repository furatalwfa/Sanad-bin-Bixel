(() => {
 "use strict";
 const root=document.querySelector(".hero .wrap");
 if(!root || root.querySelector(".hero-stage")) return;
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const stage=document.createElement("div");
 stage.className="hero-stage";
 stage.setAttribute("aria-label","الشعار الهندسي لسند بن بكسل");
 stage.innerHTML='<div class="hero-stage-grid" aria-hidden="true"></div><div class="hero-stage-orbit" aria-hidden="true"></div><span class="hero-stage-index" aria-hidden="true">SBX / 001 — DIGITAL ARCHITECTURE</span><div class="hero-stage-mark"><img src="assets/sanad-geometric-mark.svg" alt="شعار سند بن بكسل الهندسي"></div><span class="hero-stage-caption" aria-hidden="true">FORM FOLLOWS EXPERIENCE</span>';
 const heading=root.querySelector("h1");
 if(heading) root.insertBefore(stage,heading);
 if(!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches){
  let raf=0;
  stage.addEventListener("pointermove",e=>{
   const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   cancelAnimationFrame(raf);
   raf=requestAnimationFrame(()=>{
    stage.style.setProperty("--tilt-x",(y*-9).toFixed(2)+"deg");
    stage.style.setProperty("--tilt-y",(x*11).toFixed(2)+"deg");
   });
  },{passive:true});
  stage.addEventListener("pointerleave",()=>{
   stage.style.setProperty("--tilt-x","0deg");
   stage.style.setProperty("--tilt-y","0deg");
  });
 }
 const cards=[...document.querySelectorAll(".card-3d")];
 if(cards.length && "IntersectionObserver" in window && !reduce){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     const card=entry.target;
     card.style.setProperty("--sbx-seen","1");
     observer.unobserve(card);
    }
   });
  },{threshold:.3});
  cards.forEach(card=>observer.observe(card));
 }
 document.documentElement.classList.add("sbx-architectural-ready");
})();
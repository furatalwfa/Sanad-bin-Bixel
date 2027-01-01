(() => {
 "use strict";
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const root=document.querySelector(".hero .wrap");
 if(root && !root.querySelector(".hero-stage")){
  const stage=document.createElement("div");stage.className="hero-stage";
  stage.innerHTML='<div class="hero-stage-grid"></div><div class="hero-stage-orbit"></div><span class="hero-stage-index">SBP / 001 — DIGITAL ARCHITECTURE</span><div class="hero-stage-mark"><img src="assets/sanad-geometric-mark.svg" alt="شعار SBP الهندسي"></div><span class="hero-stage-caption">FORM FOLLOWS EXPERIENCE</span>';
  root.insertBefore(stage,root.querySelector("h1"));
  if(!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches){
   let raf=0;stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{stage.style.setProperty("--tilt-x",(-y*10)+"deg");stage.style.setProperty("--tilt-y",(x*12)+"deg")})},{passive:true});
   stage.addEventListener("pointerleave",()=>{stage.style.setProperty("--tilt-x","0deg");stage.style.setProperty("--tilt-y","0deg")});
  }
 }
 const ambientTargets=[".hero",".stack-section",".h-scroll-outer",".calc-sec"];
 const symbols=["{ }","</>","0x01","[ ]","⌘","∑","◇","△","//","<div>","{SBP}","↗"];
 ambientTargets.forEach((sel,idx)=>{const el=document.querySelector(sel);if(!el||el.querySelector(".sbp-ambient"))return;const layer=document.createElement("div");layer.className="sbp-ambient";layer.setAttribute("aria-hidden","true");symbols.slice(idx*2,idx*2+7).forEach((v,i)=>{const s=document.createElement("span");s.className="sbp-glyph";s.textContent=v;s.style.left=(8+(i*13)%84)+"%";s.style.top=(10+(i*17)%78)+"%";s.style.setProperty("--dur",(13+i*2)+"s");s.style.setProperty("--dx",(i%2?22:-25)+"px");s.style.setProperty("--dy",(i%2?-35:24)+"px");s.style.setProperty("--rot",(i*13-25)+"deg");layer.appendChild(s)});el.prepend(layer);});
 if(!reduce && "IntersectionObserver" in window){
  const nodes=[...document.querySelectorAll(".card-3d,.slide-card,.sec-head")];
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("sbp-reveal");if(e.target.matches(".slide-card:nth-child(even)"))e.target.classList.add("sbp-flash");io.unobserve(e.target)}}),{threshold:.14});
  nodes.forEach(n=>io.observe(n));
 }
 const track=document.getElementById("h-track"),outer=document.getElementById("h-outer");
 if(track&&outer){track.style.transform="none";outer.style.height="auto";outer.style.minHeight="0"}
 document.documentElement.classList.add("sbp-experience-ready");
})();
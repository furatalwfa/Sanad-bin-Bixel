(() => {
 "use strict";
 const root=document.documentElement;
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const finePointer=window.matchMedia("(hover:hover) and (pointer:fine)").matches;


 // Floating source-code windows create a visible engineering atmosphere.
 const snippets=[
  'const experience = {\\n  clarity: true,\\n  motion: "intentional",\\n  outcome: <span class="code-val">"measurable"</span>\\n};\\n\\n<span class="code-fn">render</span>(experience);',
  'function <span class="code-fn">morph</span>(shape, target) {\\n  return <span class="code-key">transition</span>(shape, target, {\\n    duration: 920,\\n    easing: "cubic-bezier(.2,.75,.18,1)"\\n  });\\n}',
  'const <span class="code-key">layout</span> = await compose({\\n  image: <span class="code-val">"move"</span>,\\n  typography: "kinetic",\\n  geometry: "organic"\\n});'
 ];
 document.querySelectorAll(".hero,.stack-section,.h-scroll-outer,.calc-sec").forEach((section,index)=>{
  if(section.querySelector(".sbp-code-cloud"))return;
  const cloud=document.createElement("div");cloud.className="sbp-code-cloud";cloud.setAttribute("aria-hidden","true");
  const count=index===0?2:1;
  for(let i=0;i<count;i++){
   const windowEl=document.createElement("div");windowEl.className="sbp-code-window";
   windowEl.style.setProperty("--code-x",(i*16-8)+"px");
   windowEl.style.setProperty("--code-y",(i*22-10)+"px");
   windowEl.style.setProperty("--code-r",(i%2?4:-5)+"deg");
   windowEl.style.setProperty("--code-duration",(18+i*5+index*2)+"s");
   const code=document.createElement("code");code.innerHTML=snippets[(index+i)%snippets.length];
   windowEl.append(code);cloud.append(windowEl);
  }
  section.prepend(cloud);
 });
\n // Decorative depth layers are separate from readable content.
 [".hero",".stack-section",".h-scroll-outer",".calc-sec"].forEach((selector,index)=>{
  document.querySelectorAll(selector).forEach((section,i)=>{
   if(!section.querySelector(":scope > .sbp-motion-grid")){
    const grid=document.createElement("span");grid.className="sbp-motion-grid";grid.setAttribute("aria-hidden","true");section.prepend(grid);
   }
   if(!section.querySelector(":scope > .sbp-morph-blob")){
    const blob=document.createElement("span");blob.className="sbp-morph-blob"+((index+i)%2?" blob-alt":"");blob.setAttribute("aria-hidden","true");section.append(blob);
   }
  });
 });

 // Reveal paired copy and imagery with alternating directions.
 const motionTargets=[
  [".sec-head","sbp-from-top"],[".method-copy","sbp-from-left"],[".visual-widget","sbp-zoom-in"],
  [".slide-info","sbp-from-right"],[".ui-canvas","sbp-zoom-in"],[".est-grid","sbp-scale-in"],
  [".hero .lead","sbp-from-bottom"],[".hero-stage","sbp-scale-in"],["footer .wrap","sbp-from-top"]
 ];
 const targets=new Set();
 motionTargets.forEach(([selector,variant])=>document.querySelectorAll(selector).forEach((node,index)=>{
  if(node.closest("#sbb-studio"))return;
  node.classList.add("sbp-motion-item",variant);
  node.style.setProperty("--sbp-stagger",(index%4)*85+"ms");
  targets.add(node);
 }));
 if(reduce||!("IntersectionObserver" in window)){targets.forEach(n=>n.classList.add("sbp-inview"));}
 else{
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("sbp-inview");observer.unobserve(entry.target);}
  }),{threshold:.16,rootMargin:"0px 0px -7% 0px"});
  targets.forEach(n=>observer.observe(n));
 }

 // Controlled glitch text and subtle kinetic type treatment.
 const title=document.querySelector(".hero .grad-text");
 if(title){title.dataset.glitch=title.textContent.trim();title.classList.add("sbp-glitch-active");}
 const kinetic=document.querySelector(".kinetic-band");
 if(kinetic&&!reduce)kinetic.classList.add("sbp-kinetic-live");

 // Color-only logo palette: same supplied geometric mark, no shape edits.
 const stage=document.querySelector(".hero-stage");
 if(stage&&!stage.querySelector(".sbp-logo-palette")){
  const palette=document.createElement("div");palette.className="sbp-logo-palette";palette.setAttribute("role","group");palette.setAttribute("aria-label","تغيير ألوان الشعار");
  palette.innerHTML='<span>لون الشعار</span><button type="button" class="sbp-logo-tone" data-tone="original" aria-label="الألوان الأصلية" aria-pressed="true"></button><button type="button" class="sbp-logo-tone" data-tone="ocean" aria-label="الأزرق والتركواز" aria-pressed="false"></button><button type="button" class="sbp-logo-tone" data-tone="mono" aria-label="أحادي" aria-pressed="false"></button>';
  stage.append(palette);
  palette.addEventListener("click",event=>{
   const button=event.target.closest("button[data-tone]");if(!button)return;
   const tone=button.dataset.tone;root.dataset.logoTone=tone;
   palette.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  });
 }
 if(!root.dataset.logoTone)root.dataset.logoTone="original";

 // Background parallax: restrained, desktop-only, and independent of content.
 if(!reduce&&finePointer){
  let raf=0;
  const hero=document.querySelector(".hero");
  hero?.addEventListener("pointermove",event=>{
   const rect=hero.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
   cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
    hero.style.setProperty("--sbp-parallax-x",(x*12).toFixed(1)+"px");
    hero.style.setProperty("--sbp-parallax-y",(y*9).toFixed(1)+"px");
   });
  },{passive:true});
  hero?.addEventListener("pointerleave",()=>{hero.style.setProperty("--sbp-parallax-x","0px");hero.style.setProperty("--sbp-parallax-y","0px");});
 }
 if(!reduce){
  let scrollRaf=0;
  addEventListener("scroll",()=>{
   if(scrollRaf)return;scrollRaf=requestAnimationFrame(()=>{
    scrollRaf=0;const hero=document.querySelector(".hero");if(!hero)return;
    const y=Math.max(-24,Math.min(24,scrollY*.035));hero.style.setProperty("--sbp-scroll-depth",y.toFixed(1)+"px");
   });
  },{passive:true});
 }
})();
(() => {
 "use strict";
 const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const stage = document.querySelector(".hero-stage");
 if (!stage || reduce || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
 let frame = 0;
 stage.addEventListener("pointermove", event => {
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
   stage.style.setProperty("--stage-x", (x * 9).toFixed(2) + "deg");
   stage.style.setProperty("--stage-y", (y * -8).toFixed(2) + "deg");
  });
 }, { passive: true });
 stage.addEventListener("pointerleave", () => {
  stage.style.setProperty("--stage-x", "0deg");
  stage.style.setProperty("--stage-y", "0deg");
 });
})();
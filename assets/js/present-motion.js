(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = [
    ".hero .badge-live", ".hero h1", ".hero .lead", ".hero .wrap > div:last-child",
    ".kinetic-band", ".sec-head", ".card-3d", ".h-scroll-sticky > div",
    ".slide-card", ".est-grid", ".custom-sec", "footer"
  ];
  const nodes = [...new Set(targets.flatMap(s => [...document.querySelectorAll(s)]))];
  nodes.forEach((node, i) => {
    node.dataset.reveal = node.matches(".hero h1,.sec-head h2") ? "mask" : "up";
    if (node.matches(".card-3d,.slide-card")) node.style.setProperty("--delay", (i % 4) * 85 + "ms");
  });
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach(n => n.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
      });
    }, {threshold: .12, rootMargin: "0px 0px -42px 0px"});
    nodes.forEach(n => observer.observe(n));
  }
  const progress = document.getElementById("prog");
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, {passive:true});
  update();
})();
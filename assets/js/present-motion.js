(() => {
  "use strict";

  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const selectors = [
    ".hero .badge-live",
    ".hero h1",
    ".hero .lead",
    ".hero .wrap > div:last-child",
    ".kinetic-band",
    ".sec-head",
    ".card-3d",
    ".slide-card",
    ".est-grid",
    ".custom-sec",
    "footer"
  ];

  const nodes = [...new Set(
    selectors.flatMap((selector) => Array.from(document.querySelectorAll(selector)))
  )];

  if (reduceMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  nodes.forEach((node) => {
    node.setAttribute("data-reveal", node.matches(".hero h1,.sec-head h2") ? "clip" : "up");
  });

  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      instance.unobserve(entry.target);
    });
  }, {
    threshold: 0.14,
    rootMargin: "0px 0px -48px 0px"
  });

  nodes.forEach((node) => observer.observe(node));
})();
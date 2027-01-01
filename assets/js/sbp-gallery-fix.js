(() => {
 "use strict";
 const gallery = document.getElementById("h-outer");
 const track = document.getElementById("h-track");
 if (!gallery || !track) return;
 const normalize = () => {
  gallery.style.setProperty("height","auto","important");
  gallery.style.setProperty("min-height","0","important");
  const sticky = gallery.querySelector(".h-scroll-sticky");
  if (sticky) {
   sticky.style.setProperty("position","relative","important");
   sticky.style.setProperty("height","auto","important");
   sticky.style.setProperty("min-height","0","important");
  }
  track.style.setProperty("transform","none","important");
 };
 normalize();
 window.addEventListener("resize",normalize,{passive:true});
 window.addEventListener("load",normalize,{once:true});
})();
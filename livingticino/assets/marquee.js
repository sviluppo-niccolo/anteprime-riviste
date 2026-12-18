// Striscia partner: al passaggio del mouse rallenta gradualmente, senza fermarsi.
(function () {
  var box = document.querySelector('.marquee');
  if (!box || !box.getAnimations) return;
  var SLOW = 0.5, target = 1, rate = 1, raf = 0;
  function anims() { return box.getAnimations({ subtree: true }); }
  function tick() {
    rate += (target - rate) * 0.12;
    if (Math.abs(target - rate) < 0.01) rate = target;
    anims().forEach(function (a) { a.playbackRate = rate; });
    raf = rate === target ? 0 : requestAnimationFrame(tick);
  }
  function go(t) { target = t; if (!raf) raf = requestAnimationFrame(tick); }
  box.addEventListener('mouseenter', function () { go(SLOW); });
  box.addEventListener('mouseleave', function () { go(1); });
})();

// Mobile menu
(function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    });
  }
})();

// "Appear" animations: blocks start in their animated-from state and settle when scrolled into view
(function () {
  var els = document.querySelectorAll('.anim-pending, .ga-pending');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.remove('anim-pending', 'ga-pending'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.remove('anim-pending', 'ga-pending'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px 0px 0px', threshold: 0 });
  els.forEach(function (el) { io.observe(el); });
})();

// Autoplaying background videos: muted, and only play while visible
(function () {
  var vids = document.querySelectorAll('video[data-autoplay]');
  vids.forEach(function (v) { v.muted = true; });
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  });
  vids.forEach(function (v) { io.observe(v); });
})();


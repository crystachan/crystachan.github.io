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
  function tryPlay(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  vids.forEach(function (v) { v.muted = true; v.defaultMuted = true; v.controls = false; tryPlay(v); });
  // Phones can hold autoplay back (e.g. Low Power Mode): start as soon as the visitor touches or scrolls
  function kick() { vids.forEach(function (v) { if (v.paused && v._inView !== false) tryPlay(v); }); }
  ['touchstart', 'scroll', 'click', 'keydown'].forEach(function (t) {
    window.addEventListener(t, kick, { passive: true, once: true });
  });
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      v._inView = e.isIntersecting;
      if (e.isIntersecting) tryPlay(v);
      else v.pause();
    });
  });
  vids.forEach(function (v) { io.observe(v); });
})();


// Contact form: send through FormSubmit without leaving the page, and say thank you
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('.form-submit');
  var next = form.querySelector('[name=_next]');
  if (next) next.value = location.origin + '/contact/?sent=1';   // FormSubmit needs a full address
  if (/[?&]sent=1/.test(location.search)) { form.classList.add('sent'); status.textContent = form.dataset.thanks || 'Thank you!'; }
  form.addEventListener('submit', function (ev) {
    if (!window.fetch || !window.FormData) return;           // old browsers: normal form post
    ev.preventDefault();
    if (!form.reportValidity()) return;
    btn.disabled = true; status.textContent = 'Sending…';
    var data = new FormData(form);
    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST', headers: { 'Accept': 'application/json' }, body: data
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || String(res.j.success) !== 'true') {
          if (/activat/i.test(res.j.message || '')) { btn.disabled = false; status.textContent = res.j.message; return; }
          throw new Error(res.j.message || 'failed');
        }
        form.classList.add('sent'); status.textContent = form.dataset.thanks || 'Thank you!';
      })
      .catch(function () {
        btn.disabled = false;
        status.textContent = 'Sorry, your message could not be sent. Please email contact@crystalchan.co.uk instead.';
      });
  });
})();

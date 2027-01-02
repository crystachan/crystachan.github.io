// Moonbug on larger screens (desktop, iPad): the gap between section 04 and 05 was twice the others; it is made the
// same as the gap between the other sections, with the divider line centred in it
(function () {
  if (!/\/crystalchan\/kids-tv-shows\//.test(location.pathname)) return;
  function q(id) { return document.querySelector('.fe-block-' + id); }
  var hr = q('377dbe1aabb7349cb623'), moved = ['7afc16492486cc6679d2', 'e49d4881962e0a2308a2', '3c76cc6d4bb5bff2dba9', '5e8b95e3603c31d0e1d4', '1581d64687e012ee00ee', 'fdd7ad9f7306d1fb91f4'].map(q);
  function byPre(k) { return document.querySelector('[class*="fe-block-' + k + '"]'); }
  var s3 = [byPre('f1cb4f4e'), byPre('f9a8bbdb')], v4 = byPre('93dd78ee'), i4 = byPre('2ab99593'), n5 = q('e49d4881962e0a2308a2');
  if (!hr || !n5 || !v4 || !i4 || !s3[0] || !s3[1] || moved.some(function (b) { return !b; })) return;
  var sec = hr.closest('section');
  function fit() {
    var all = moved.concat([hr]);
    all.forEach(function (b) { b.style.translate = ''; }); sec.style.marginBottom = '';
    if (innerWidth < 768) return;   // phones have their own spacing
    var T = function (e) { return e.getBoundingClientRect().top; }, B = function (e) { return e.getBoundingClientRect().bottom; };
    var want = T(v4) - Math.max(B(s3[0]), B(s3[1])), imgB = B(i4), d = (T(n5) - imgB) - want;
    if (!(d > 4)) return;
    moved.forEach(function (b) { b.style.translate = '0 ' + (-d) + 'px'; });
    var hrLine = hr.querySelector('hr') || hr, lt = T(hrLine), hd = lt - (imgB + want / 2);
    hr.style.translate = '0 ' + (-hd) + 'px';
    sec.style.marginBottom = (-d) + 'px';
  }
  fit(); addEventListener('load', fit);
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 100); });
})();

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

// Project pages on phones: a numbered project with no divider line above it (Squarespace's phone layout hides some)
// gets one, like every other project. Made before the fade-ins are set up, so the line fades up in its place too.
(function () {
  if (innerWidth > 767 || !/\/crystalchan\/(dr-barbara-sturm|aura-reality|shophouse|kids-tv-shows|nexusstudios)\//.test(location.pathname)) return;
  var blocks = [].slice.call(document.querySelectorAll('main .fe-block')).filter(function (b) { return b.getClientRects().length && b.offsetHeight; });
  blocks.forEach(function (b) {
    var tx = b.querySelector('[data-t]'); if (!tx || !/^\d\d\.$/.test(tx.textContent.trim())) return;
    var s = b.closest('section'), t = b.getBoundingClientRect().top;
    if (blocks.some(function (x) { var h = x.querySelector('hr'); if (!h || x.closest('section') !== s) return false; var ht = h.getBoundingClientRect().top; return ht < t && ht > t - 200; })) return;
    var d = document.createElement('div'); d.className = 'st-rule ga ga-s ga-pending'; d.innerHTML = '<hr>';
    d._num = b; s.appendChild(d); d.style.top = (t - s.getBoundingClientRect().top - 10).toFixed(1) + 'px';
  });
  // Nexus Studios: the subtitle (moved under its title later) comes in straight after the title
  var sb = document.querySelector('.fe-block-9c1e3de8351788d5a361'), ti = document.querySelector('.fe-block-9de7166c2bb6462e57e2');
  var tg = document.querySelector('.fe-block-a0b2dd2dc6f9e3a907d2');   // (and its tags after it)
  if (sb && ti && tg) { var y0 = ti.getBoundingClientRect().bottom + scrollY; sb.setAttribute('data-seq-at', y0.toFixed(0)); tg.setAttribute('data-seq-at', (y0 + 10).toFixed(0)); }
})();

// About: the photo comes in after all the text (top to bottom: skills line, "I'm Crystal", the paragraphs, then the photo)
(function () {
  if (!/^\/about\//.test(location.pathname)) return;
  var ph = document.querySelector('.fe-block-2ef49677bd8c84b6b9e9'); if (ph) ph.setAttribute('data-seq-at', '999999');
})();

// "Appear" animations: blocks start in their animated-from state and settle when scrolled into view
(function () {
  // fades given only for phones (ga-m) and iPad (ga-t) stay off where they don't belong: desktop keeps just its own
  var isTab = document.documentElement.classList.contains('tab');
  if (innerWidth >= 768 && !isTab) [].forEach.call(document.querySelectorAll('.ga-m.ga-pending, .anim-m.anim-pending, .ga-t.ga-pending, .anim-t.anim-pending'), function (e) { e.classList.remove('ga-pending', 'anim-pending'); });
  if (innerWidth < 768) [].forEach.call(document.querySelectorAll('.ga-t.ga-pending, .anim-t.anim-pending'), function (e) { e.classList.remove('ga-pending', 'anim-pending'); });
  var els = document.querySelectorAll('.anim-pending, .ga-pending');
  // Creative Process: mark what fades in, for the one consistent fade-up in the stylesheet
  if (document.documentElement.classList.contains('cp-page')) [].forEach.call(els, function (e) { if (e.closest('main, .site-footer')) e.classList.add('cpf'); });
  // reveal; if the overlap check is mid-measure (animations briefly off), wait a frame so the slide-in is seen
  // Like Squarespace, the first slide/fade-ins start once the page has settled (fonts in, then a short beat),
  // so the text is seen moving in properly rather than flicking straight into place. Capped so nothing waits long.
  var ready = false, waiting = [];
  function go() {
    if (ready) return;
    // a page with an intro screen holds the reveals until the intro lifts
    if (window.__introHold && !window.__introDone) { if (!go._w) { go._w = 1; window.__introHold.then(function () { window.__introDone = 1; go(); }); } return; }
    ready = true;
    // settle the layout (overlap guard) while everything is still hidden, so nothing shifts once it shows
    if (window.__ovRun) { try { window.__ovRun(true); } catch (e) {} }
    document.documentElement.classList.remove('js-wait');
    // Squarespace's block slide-ins start alongside its staggered text fades, about 0.3s in
    waiting.forEach(function (el) { if (el.classList.contains('anim-pending')) setTimeout(function () { unpend(el); }, 300); else unpend(el); });
    waiting = [];
    if (seqOn) setTimeout(pump, 0);
  }
  var fr = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fr.then(function () { setTimeout(go, 400); });
  setTimeout(go, 3000);
  function unpend(el) {
    if (!ready) { waiting.push(el); return; }
    if (document.documentElement.classList.contains('ov-hold')) { requestAnimationFrame(function () { unpend(el); }); return; }
    // Creative Process: the layer-breakdown rows come in one line at a time, top to bottom, like the desktop:
    // each waits for the line above it (the first for storyboard row 2 to settle), then follows a beat later
    if (sb2 && !seqOn && el.classList.contains('lb-row')) {
      var k = lbRows.indexOf(el), prev = k ? lbRows[k - 1] : sb2, pr = prev.getBoundingClientRect();
      var pend = prev.classList.contains('ga-pending') || prev.classList.contains('anim-pending');
      if ((pend && pr.bottom > 0) || (!k && sb2.dataset.moving)) { el._lbWait = 1; if (!k && !pend) setTimeout(function () { unpend(el); }, 60); return; }
      var lw = (window.__lbLast || 0) + 160 - performance.now();
      if (k && lw > 0) { setTimeout(function () { unpend(el); }, lw); return; }
      window.__lbLast = performance.now();
    }
    if (el === sb2 && !seqOn) {
      var lb1 = lbRows[0];
      if (lb1 && !lb1.classList.contains('ga-pending')) { el.classList.add('ga-noslide'); el.style.transition = 'none'; void el.offsetWidth; el.style.transition = ''; }
      else { el.dataset.moving = '1'; setTimeout(function () { delete el.dataset.moving; }, Math.min(600, (parseFloat(getComputedStyle(el).getPropertyValue('--gd')) || 0) * 1000 + 450)); }
    }
    // Moonbug / Nexus: strictly top to bottom (left to right within a row): nothing appears before what is above it
    if (el._seqHold) return;
    if (seqOn && el._seq !== undefined && !el._seqGo) { seqReady[el._seq] = true; pump(); return; }
    el.classList.remove('anim-pending', 'ga-pending');
    if (sb2 && !seqOn && (el === sb2 || el.classList.contains('lb-row'))) {
      var nx = el === sb2 ? lbRows[0] : lbRows[lbRows.indexOf(el) + 1];
      if (nx && nx._lbWait) { nx._lbWait = 0; setTimeout(function () { unpend(nx); }, el === sb2 ? 0 : 160); }
    }
  }
  var domNext = 0;
  var seqHome = !!document.querySelector('.grid-item.dom'), seqAbout = /^\/about\//.test(location.pathname) && (innerWidth < 768 || document.documentElement.classList.contains('tab')), seqOn = seqHome || seqAbout || /\/crystalchan\/[^\/]+/.test(location.pathname) || (/\/creativeprocess\//.test(location.pathname) && (innerWidth < 768 || document.documentElement.classList.contains('tab'))), seq = [], seqReady = [], seqI = 0, seqLast = 0, seqTimer = 0, SEQ_GAP = seqHome ? 140 : seqAbout ? 200 : 160, RULE_MAX = 700;
    var seqCP = /\/creativeprocess\//.test(location.pathname) || (/\/(dr-barbara-sturm|aura-reality|shophouse|kids-tv-shows|nexusstudios)\//.test(location.pathname) && innerWidth < 768);   // (the project pages on phones: the same timing)
    var seqFast = /\/(dr-barbara-sturm|aura-reality|shophouse|kids-tv-shows|nexusstudios)\//.test(location.pathname) && innerWidth < 768;   // these pages: fade up the moment a line comes onto the screen   // Creative Process: a heading close above its text still comes first
    if (seqOn) {
    var cand = Array.prototype.filter.call(els, function (e) { return seqHome ? e.matches('.dom') : !e.closest('header, .header, .burger') && !e.matches('.burger'); });
    // something nested inside another fading block comes in with it, not as a separate step
    var top = cand.filter(function (e) { return !cand.some(function (a) { return a !== e && a.contains(e); }); });
    cand.forEach(function (e) { if (top.indexOf(e) < 0) { var a = top.filter(function (t) { return t.contains(e); })[0]; if (a) { (a._kids = a._kids || []).push(e); e._seqHold = true; } } });
    // order by where things sit once settled (their start offsets switched off while measuring)
    document.documentElement.classList.add('seq-measure');
    // (a picture shown smaller than its box, letterboxed: where the picture itself starts, so text beside it keeps its turn; Creative Process)
    var picTop = function (e, r) {
      if (!seqCP) return r.top;
      var v = e.matches('img, video') ? e : e.querySelector('img, video'); if (!v) return r.top;
      var q = v.getBoundingClientRect(), nw = v.videoWidth || v.naturalWidth || +v.getAttribute('width'), nh = v.videoHeight || v.naturalHeight || +v.getAttribute('height');
      if (getComputedStyle(v).objectFit === 'contain' && nw && nh && q.width && q.height) return Math.max(r.top, q.top + (q.height - nh * Math.min(q.width / nw, q.height / nh)) / 2);
      return Math.max(r.top, q.top);
    };
    var meas = top.map(function (e) { var r = e.getBoundingClientRect(), a = e.closest('[data-seq-at]'); return { e: e, t: a ? +a.getAttribute('data-seq-at') : picTop(e, r) + scrollY, l: r.left }; });
    document.documentElement.classList.remove('seq-measure');
    seq = meas
      .sort(function (a, b) { return Math.abs(a.t - b.t) > (seqCP ? 4 : 24) ? a.t - b.t : a.l - b.l; })
      .map(function (o, i) { o.e._seq = i; o.e.style.setProperty('--gd', '0s'); o.e.style.setProperty('--dly', '0s'); return o.e; });
    // images/videos side by side on one row come in together; a divider line waits until the text above has settled
    var isMedia = function (e) { return e.matches('img, video, .fluid-image-container, .classic-image, .embed-box, .video-wrap') || !!e.querySelector('img, video, iframe, .vthumb'); };
    seq.forEach(function (e, i) {
      e._rule = !!(e.matches('.horizontalrule-block') || e.querySelector('.horizontalrule-block'));
      var p = seq[i - 1];
      e._row = (p && isMedia(e) && isMedia(p) && !p._rule && Math.abs(meas[i].t - meas[i - 1].t) < 30) ? p._row : i;
    });
    meas.sort(function (a, b) { return a.e._seq - b.e._seq; });
  }
  var seqEnd = 0;
  // how long an element's slide/fade takes (longest transition, delay included)
  function motionMs(e) {
    var cs = getComputedStyle(e), d = cs.transitionDuration.split(','), l = cs.transitionDelay.split(','), m = 0;
    d.forEach(function (x, i) { m = Math.max(m, (parseFloat(x) + parseFloat(l[i % l.length] || 0)) * 1000); });
    return m || 800;
  }
  function release(e) { e._seqGo = true; unpend(e); (e._kids || []).forEach(function (k) { k.style.setProperty('--gd', '0s'); k.style.setProperty('--dly', '0s'); k._seqHold = false; unpend(k); }); }
  function ruleClear(e) {
    var h = e.querySelector('hr') || e, r = h.getBoundingClientRect(), ok = true;
    [].forEach.call(document.querySelectorAll('main p, main h1, main h2, main h3, main h4, main pre, main li'), function (t) {
      if (!ok) return; var q = t.getBoundingClientRect();
      if (q.width && q.right > r.left && q.left < r.right && q.bottom > r.top - 8 && q.top < r.bottom + 8) ok = false;
    });
    return ok;
  }
  function pump() {
    if (seqTimer || !ready) return;
    while (seqI < seq.length) {
      var e = seq[seqI];
      if (!e.classList.contains('ga-pending') && !e.classList.contains('anim-pending')) { seqI++; continue; }
      var r = e.getBoundingClientRect();
      // hidden at this screen size, or already scrolled past: no reason to hold the rest back
      if (!e.getClientRects().length || (!r.width && !r.height) || r.bottom < 0) { seqI++; release(e); continue; }
      // the whole row (everything sharing this row id) must be ready before any of it shows
      var j = seqI, ok = true;
      while (j < seq.length && seq[j]._row === e._row) {
        var x = seq[j], xr = x.getBoundingClientRect();
        if (!seqReady[j] && x.getClientRects().length && (xr.width || xr.height) && xr.bottom >= 0) { ok = false; break; }
        j++;
      }
      if (!ok) return;
      var wait = seqLast + SEQ_GAP - performance.now();
      // a divider line waits until no text is passing over it (text above may still be sliding into place)
      if (e._rule && !seqFast && !ruleClear(e) && performance.now() - seqLast < 1400) wait = Math.max(wait, 50);
      // the visitor is scrolling faster than the cascade: catch up rather than let things show late (About on phones: always one section after another, top to bottom)
      if (!seqAbout && r.top < innerHeight * (seqFast ? 1 : seqCP ? 0.5 : 0.3) && !e._rule) wait = seqCP ? Math.min(wait, seqLast + 70 - performance.now()) : 0;   // Creative Process: still one after another, just quicker
      if (wait > 0) { seqTimer = setTimeout(function () { seqTimer = 0; pump(); }, wait); return; }
      seqLast = performance.now();
      for (; seqI < j; seqI++) { release(seq[seqI]); seqEnd = Math.max(seqEnd, seqLast + motionMs(seq[seqI])); }
    }
  }
  if (seqOn) addEventListener('scroll', function () { var e = seq[seqI]; if (seqTimer && e && !e._rule && e.getBoundingClientRect().top < innerHeight * (seqFast ? 1 : seqCP ? 0.5 : 0.3)) { clearTimeout(seqTimer); seqTimer = 0; } pump(); }, { passive: true });
  var sb2 = document.querySelector('img[src*="storyboard-row2"]'); sb2 = sb2 && sb2.closest('.ga');
  var lbRows = [].slice.call(document.querySelectorAll('.lb-row'));
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.remove('anim-pending', 'ga-pending'); });
    return;
  }
  function seen(entries, obs) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; obs.unobserve(el);
      // like Squarespace, an image waits until it has loaded so the fade-up is actually seen
      var img = el.tagName === 'IMG' ? el : (el.matches('.fluid-image-container, .classic-image, .grid-item, .embed-box') ? el.querySelector('img') : null);
      if (img && !img.closest('.autoplay-cover') && !(img.complete && img.naturalWidth)) {
        var done = false, show = function () { if (done) return; done = true; requestAnimationFrame(function () { unpend(el); }); };
        img.addEventListener('load', show); img.addEventListener('error', show); setTimeout(show, seqFast ? 700 : 1500);
        if (img.loading === 'lazy') img.loading = 'eager';
      } else if (el.querySelector && el.querySelector('video.native-video[poster]:not([data-autoplay])')) {
        // a click-to-play video: wait for its cover picture, so an empty (black) frame is never what fades up
        var pv = el.querySelector('video.native-video[poster]:not([data-autoplay])'), pdone = false, pshow = function () { if (pdone) return; pdone = true; requestAnimationFrame(function () { unpend(el); }); };
        var pi = new Image(); pi.onload = pi.onerror = function () { (pi.decode ? pi.decode().catch(function () {}) : Promise.resolve()).then(pshow); }; pi.src = pv.getAttribute('poster');
        if (pi.complete && pi.naturalWidth) pshow();
        setTimeout(pshow, 8000);   // (only if the picture never answers)
      } else if (el.matches('.embed-box') && el.querySelector('iframe') && !el.querySelector('.vthumb')) {
        // a video player with no thumbnail: fade it up once the player has loaded, so it isn't blank during the fade
        var fr = el.querySelector('iframe'), went = false, go2 = function () { if (went) return; went = true; requestAnimationFrame(function () { unpend(el); }); };
        // the player paints its own preview a moment after it loads; slide up once that is showing
        if (fr._ld) setTimeout(go2, 300); else { fr.addEventListener('load', function () { setTimeout(go2, 600); }); setTimeout(go2, 2500); }
        if (fr.loading === 'lazy') fr.loading = 'eager';
      } else unpend(el);
    });
  }
  // Creative Process on phones: things wait until they are a little way onto the screen, so the fade-up is seen
  var io = new IntersectionObserver(seen, { rootMargin: (seqCP && innerWidth < 768 && !seqFast) ? '0px 0px -15% 0px' : '0px 0px 0px 0px', threshold: 0 });
  // home page Selected Work: fade in once it has clearly come onto the screen (not before, not long after)
  var ioWork = new IntersectionObserver(seen, { rootMargin: '0px 0px -10% 0px', threshold: 0 });   // once its top is a little way up the screen
  var grid = document.querySelector('.portfolio-grid');
  if (grid) {   // fetch the pictures once the page itself has loaded, so they are ready when the list comes up
    var eager = function () { [].forEach.call(grid.querySelectorAll('img[loading="lazy"]'), function (i) { i.loading = 'eager'; }); };
    if (document.readyState === 'complete') eager(); else addEventListener('load', function () { setTimeout(eager, 300); });
  }
  // project pages on phones: the players and pictures start loading as soon as the page has, so they are ready when scrolled to
  if (seqFast) { var eagerF = function () { [].forEach.call(document.querySelectorAll('.embed-box iframe[loading="lazy"], main img[loading="lazy"]'), function (f) { f.loading = 'eager'; }); }; if (document.readyState === 'complete') eagerF(); else addEventListener('load', function () { setTimeout(eagerF, 300); }); }
  // note players that finish loading before they scroll into view, so they are not waited on again
  [].forEach.call(document.querySelectorAll('.embed-box iframe'), function (f) { f.addEventListener('load', function () { f._ld = true; }); });
  els.forEach(function (el) { (el.closest('.portfolio-grid') ? ioWork : io).observe(el); });
  // fetch the videos' cover pictures once the page has loaded, so they are ready before the visitor scrolls to them
  var posters = function () { [].forEach.call(document.querySelectorAll('video.native-video[poster]'), function (v) { var i = new Image(); i.src = v.getAttribute('poster'); }); };
  if (document.readyState === 'complete') setTimeout(posters, 300); else addEventListener('load', function () { setTimeout(posters, 300); });
})();

// Autoplaying background videos (home page loop): muted, no controls, and they keep playing.
// Safari can refuse or pause a muted loop on its own (page still fading in, Low Power Mode, coming back to
// the page from the menu), so keep asking until it really plays, and ask again on every tap or click.
(function () {
  var vids = [].slice.call(document.querySelectorAll('video[data-autoplay]'));
  if (!vids.length) return;
  function setup(v) {
    var lazy = v.classList.contains('gifv');   // Creative Process animations: only fetched and played once near the screen
    v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.loop = true; v.autoplay = !lazy;
    v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    v.controls = false; v.removeAttribute('controls');
    v.disablePictureInPicture = true; v.setAttribute('disablepictureinpicture', '');
    v.disableRemotePlayback = true; v.setAttribute('disableremoteplayback', ''); v.setAttribute('x-webkit-airplay', 'deny');
    v.setAttribute('controlslist', 'nodownload nofullscreen noremoteplayback');
    v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
    // a clear layer on top, so a tap never reaches the video and can't bring up the browser's own play/pause button
    var host = v.parentElement;
    if (host && !host.querySelector('.vid-shield')) {
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      var sh = document.createElement('div'); sh.className = 'vid-shield'; sh.setAttribute('aria-hidden', 'true'); host.appendChild(sh);
    }
  }
  function tryPlay(v) {
    if (!v.paused || v._inView === false || document.hidden) return;
    if (v.classList.contains('gifv') && !v._inView) return;
    v.muted = true; v.controls = false;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function all() { vids.forEach(tryPlay); }
  vids.forEach(function (v) {
    setup(v); tryPlay(v);
    ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'].forEach(function (t) { v.addEventListener(t, function () { tryPlay(v); }); });
    // the browser paused it by itself (there are no controls, so it wasn't the visitor): start again
    v.addEventListener('pause', function () { if (!v.ended) tryPlay(v); });
    v.addEventListener('ended', function () { v.currentTime = 0; tryPlay(v); });
    v.addEventListener('play', function () { v.controls = false; });
  });
  // any tap, click, key or scroll is a fresh chance (Low Power Mode only lets video start after one)
  ['touchend', 'pointerup', 'click', 'keydown', 'scroll'].forEach(function (t) { window.addEventListener(t, all, { passive: true }); });
  // back on the page (from the menu, another tab, or Safari's back/forward memory)
  window.addEventListener('pageshow', function () { vids.forEach(setup); all(); setTimeout(all, 300); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) all(); });
  window.addEventListener('focus', all);
  window.addEventListener('load', all);
  // and a check every half second, in case Safari let it stall (only asks to play; never restarts the download)
  setInterval(all, 500);
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { var v = e.target; v._inView = e.isIntersecting; if (e.isIntersecting) tryPlay(v); });
  });
  var ioNear = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { var v = e.target; v._inView = e.isIntersecting; if (e.isIntersecting) { if (v.preload !== 'auto') v.preload = 'auto'; tryPlay(v); } });
  }, { rootMargin: '600px 0px 600px 0px' });
  vids.forEach(function (v) { (v.classList.contains('gifv') ? ioNear : io).observe(v); });
})();


// Contact form: send through FormSubmit without leaving the page, and say thank you.
// If that fails for any reason, fall back to a normal form post to FormSubmit's own page.
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('.form-submit');
  var next = form.querySelector('[name=_next]');
  if (next) next.value = location.origin + '/contact/?sent=1';   // FormSubmit needs a full address
  var thanks = form.dataset.thanks || 'Thank you!';
  if (/[?&]sent=1/.test(location.search)) { form.classList.add('sent'); status.textContent = thanks; }
  var fallback = false;
  form.addEventListener('submit', function (ev) {
    if (fallback || !window.fetch) return;                 // let the browser post the form normally
    ev.preventDefault();
    if (form.reportValidity && !form.reportValidity()) return;
    btn.disabled = true; status.textContent = 'Sending…';
    var data = {};
    new FormData(form).forEach(function (v, k) { if (k !== '_next') data[k] = v; });
    data._captcha = 'false';
    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); })
      .then(function (j) {
        if (String(j.success) === 'true') { form.classList.add('sent'); status.textContent = thanks; return; }
        if (/activat/i.test(j.message || '')) { btn.disabled = false; status.textContent = j.message; return; }
        throw new Error(j.message || 'failed');
      })
      .catch(function () {
        status.textContent = 'Sending…';
        fallback = true;
        form.submit();                                     // normal post: FormSubmit's page takes it from here
      });
  });
})();

/* Scaled text: like Squarespace, size each scaled line so it fills its box width.
   The result is kept within 20% below / 25% above the normal size, so a bad early measurement can't blow it up. */
(function(){
  var els=[].slice.call(document.querySelectorAll('.sqsrte-scaled-text-container'));
  if(!els.length)return;
  function fitOne(k){
    var span=k.querySelector('.sqsrte-scaled-text');if(!span)return;
    var t=span.querySelector('code')||span;
    var cw=k.offsetWidth;if(!cw||!t.offsetParent)return;
    t.style.removeProperty('font-size');
    var base=parseFloat(getComputedStyle(t).fontSize)||0;
    t.style.setProperty('font-size','20px','important');
    var ws=t.style.whiteSpace;t.style.whiteSpace='nowrap';   // a long line must not wrap while it is measured, or it is made too big and runs off the page
    var w=t.getBoundingClientRect().width/(k.getBoundingClientRect().width/cw||1);
    t.style.whiteSpace=ws;
    if(!w||!base){t.style.removeProperty('font-size');return;}
    var fs=Math.floor(200*cw/w)/10;
    fs=Math.min(Math.max(fs,base*0.8),base*1.25);
    // section numbers (01., 02. ...): one size for all of them. Sized as if every number read "00.",
    // so a narrow "1" isn't blown up, and on phones the same size on every page.
    var tx=(t.textContent||'').trim();
    if(/^\d\d\.$/.test(tx)&&!/[?&]nonum\b/.test(location.search)){
      var tn=null;for(var c=t.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.data.trim()){tn=c;break;}
      if(tn){var old=tn.data;t.style.setProperty('font-size','100px','important');var wa=t.getBoundingClientRect().width;tn.data=old.replace(/\d\d\./,'00.');var w0=t.getBoundingClientRect().width;tn.data=old;
        if(wa&&w0)fs=fs*wa/w0;}
      if(innerWidth<768){var fe=k.closest('.fe-block'),m=fe&&getComputedStyle(fe).getPropertyValue('--bt').match(/scale\(([\d.]+)/),sc=m?parseFloat(m[1]):1;
        fs=0.0616*innerWidth/sc;}
    }
    // small capitals labels above a section ("SELECTED DIGITAL CAMPAIGNS", "VERTICAL SOCIAL CONTENT · 9:16"): one size on phones too
    else if(innerWidth<768&&/[A-Z]{3}/.test(tx)&&tx===tx.toUpperCase()&&tx.length>8&&!/[?&]nonum\b/.test(location.search)){
      var fe2=k.closest('.fe-block'),m2=fe2&&getComputedStyle(fe2).getPropertyValue('--bt').match(/scale\(([\d.]+)/),sc2=m2?parseFloat(m2[1]):1;
      var kr=k.getBoundingClientRect(),rat=kr.width/cw||1,room=innerWidth-24-kr.left;
      fs=Math.min(0.0252*innerWidth/sc2,20*room/(w*rat));   // the common size, but never wider than the page (the About page's long list stays inside)
    }
    t.style.setProperty('font-size',fs+'px','important');
  }
  function fit(){els.forEach(fitOne);}
  fit();
  if(document.fonts){if(document.fonts.ready)document.fonts.ready.then(fit);if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',fit);}
  window.addEventListener('load',fit);window.addEventListener('pageshow',fit);
  if(window.ResizeObserver){var ro=new ResizeObserver(function(es){es.forEach(function(e){fitOne(e.target)})});els.forEach(function(k){ro.observe(k)});}
  else{var to;window.addEventListener('resize',function(){clearTimeout(to);to=setTimeout(fit,50)});}
})();

/* Autoplay videos: show the still image on top until the video is really playing,
   so a browser that blocks autoplay (e.g. iPhone Low Power Mode) never shows its play button */
(function(){
  [].forEach.call(document.querySelectorAll('video[data-autoplay][data-poster]'),function(v){
    var wrap=v.parentNode,img=document.createElement('img');
    img.src=v.getAttribute('data-poster');img.alt='';img.className='autoplay-cover';img.setAttribute('aria-hidden','true');
    function place(){img.style.left=v.offsetLeft+'px';img.style.top=v.offsetTop+'px';img.style.width=v.offsetWidth+'px';img.style.height=v.offsetHeight+'px';}
    wrap.appendChild(img);place();
    window.addEventListener('resize',place);if(window.ResizeObserver)new ResizeObserver(place).observe(v);
    function shown(){if(!v.paused&&v.currentTime>0)img.classList.add('gone');}
    v.addEventListener('timeupdate',shown);v.addEventListener('playing',function(){setTimeout(shown,100)});
    v.addEventListener('pause',function(){img.classList.remove('gone')});
  });
})();

/* Autoplay video blocks: wait until the video has loaded, then rise and fade in */
(function(){
  [].forEach.call(document.querySelectorAll('video[data-autoplay]'),function(v){
    var fe=v.closest('.fe-block');if(!fe)return;
    if(!fe.classList.contains('vr-pending'))return;
    var ready=v.readyState>=2,seen=false,done=false,loaded=document.readyState==='complete';
    if(!loaded){var ok=function(){loaded=true;go();};window.addEventListener('load',ok);/* don't wait for slow images further down: fonts settled is enough */if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ok);setTimeout(ok,1500);}
    function play(){if(!v.paused)return;v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');var p=v.play();if(p&&p.catch)p.catch(function(){});}
    function go(){if(done||!ready||!seen||!loaded)return;if(window.__introHold&&!window.__introDone){if(!go._w){go._w=1;window.__introHold.then(function(){setTimeout(go,0)});}return;}done=true;requestAnimationFrame(function(){requestAnimationFrame(function(){fe.classList.remove('vr-pending');play();setTimeout(play,100);})});
      fe.addEventListener('transitionend',play);setTimeout(play,900);}
    /* Safari won't start a video that was invisible when it loaded, so ask again once it can play */
    v.addEventListener('canplay',function(){if(done)play();});
    function isReady(){ready=true;go();}
    if(!ready){v.addEventListener('loadeddata',isReady);v.addEventListener('canplay',isReady);v.addEventListener('error',isReady,true);setTimeout(isReady,4000);}
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){seen=true;io.disconnect();go();}})});io.observe(fe);}
    else{seen=true;go();}
  });
})();

/* Video check: add ?vdebug to the address to see why a browser won't start the home video */
(function(){
  if(location.search.indexOf('vdebug')<0)return;
  var box=document.createElement('pre');box.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;background:#ff0;color:#000;font:12px/1.4 monospace;padding:8px;max-width:95vw;white-space:pre-wrap;margin:0';
  document.body.appendChild(box);var log=[];function add(t){log.push(((performance.now()/1000).toFixed(1))+'s '+t);box.textContent=navigator.userAgent.replace(/^.*?\) /,'')+'\n'+log.slice(-12).join('\n');}
  [].forEach.call(document.querySelectorAll('video[data-autoplay]'),function(v,i){
    if(!v.getBoundingClientRect().width&&!v.offsetParent)return;
    ['loadedmetadata','canplay','play','playing','pause','stalled','error'].forEach(function(e){v.addEventListener(e,function(){add('video'+i+' '+e+' paused='+v.paused+' ready='+v.readyState)})});
    var orig=v.play.bind(v);v.play=function(){var p=orig();if(p&&p.then)p.then(function(){add('play() ok')},function(err){add('play() refused: '+err.name+' '+err.message)});return p;};
    add('video'+i+' found muted='+v.muted+' autoplay='+v.autoplay+' ready='+v.readyState);
  });
})();
/* once a block has animated in, drop its start delay so hover effects respond straight away */
document.addEventListener('transitionend', function (e) {
  var el = e.target;
  if (el.classList && el.classList.contains('anim-appear') && !el.classList.contains('anim-pending')) el.classList.add('anim-done');
});
/* Overlap guard: wherever visible text would touch another block's visible content,
   push the lower item (and everything under it) down, or shrink side-by-side text a little. */
(function () {
  var alphaBox = {};
  function imgBox(im, r) {
    var cs = getComputedStyle(im), L = r.left, T = r.top, W = r.width, H = r.height;
    var nat = (im.getAttribute('data-nat') || '').split(',').map(Number), nw = im.naturalWidth || nat[0], nh = im.naturalHeight || nat[1];
    if (!nw || !nh) return { l: L, t: T, r: L + W, b: T + H };
    if (cs.objectFit === 'contain') {
      var s = Math.min(W / nw, H / nh), dw = nw * s, dh = nh * s;
      var pos = cs.objectPosition.split(' ').map(function (v) { return parseFloat(v) / 100; });
      L += (W - dw) * (isNaN(pos[0]) ? .5 : pos[0]); T += (H - dh) * (isNaN(pos[1]) ? .5 : pos[1]); W = dw; H = dh;
    }
    var key = im.currentSrc || im.src, a = alphaBox[key];
    var vis = im.getAttribute('data-vis');
    if (vis) a = vis.split(',').map(Number);          // worked out when the site was built
    else if (a === undefined) {
      a = null;
      try {
        var c = document.createElement('canvas'), cw = Math.min(800, im.naturalWidth), ch = Math.max(1, Math.round(cw * im.naturalHeight / im.naturalWidth));
        c.width = cw; c.height = ch; var g = c.getContext('2d'); g.drawImage(im, 0, 0, cw, ch);
        var d = g.getImageData(0, 0, cw, ch).data, x0 = cw, y0 = ch, x1 = -1, y1 = -1;
        for (var y = 0; y < ch; y++) for (var x = 0; x < cw; x++) { var o = (y * cw + x) * 4; if (d[o + 3] > 100 && (d[o] < 240 || d[o + 1] < 240 || d[o + 2] < 240)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
        if (x1 >= 0) a = [x0 / cw, y0 / ch, (x1 + 1) / cw, (y1 + 1) / ch];
      } catch (e) {}
      alphaBox[key] = a;
    }
    if (a) return { l: L + a[0] * W, t: T + a[1] * H, r: L + a[2] * W, b: T + a[3] * H };
    return { l: L, t: T, r: L + W, b: T + H };
  }
  var projPhone = innerWidth < 768 && /\/crystalchan\/(dr-barbara-sturm|aura-reality|shophouse|kids-tv-shows|nexusstudios)\//.test(location.pathname);
  function content(fe) {
    var boxes = [], text = false, w = document.createTreeWalker(fe, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (!n.textContent.trim()) continue;
      var el = n.parentElement; if (el.closest('video,button,.plyr,script,style,[aria-hidden="true"]')) continue;
      var fs = parseFloat(getComputedStyle(el).fontSize), rg = document.createRange(); rg.selectNodeContents(n);
      [].forEach.call(rg.getClientRects(), function (q) {
        if (q.width < 1) return; var hq = q.bottom - q.top;   // the font's own box: capitals start ~18% down, tails of g/y/p end ~5% up
        boxes.push({ l: q.left, r: q.right, t: q.top + hq * .18, b: q.bottom - hq * .05, txt: 1 }); text = true;
      });
    }
    [].forEach.call(fe.querySelectorAll('img:not(.autoplay-cover),video,iframe,.btn'), function (m) {
      var r = m.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
      var ld = !(m.tagName === 'IMG' && !(m.complete && m.naturalWidth) && !m.getAttribute('data-vis'));
      if (!ld && !projPhone) return;   // judged once it has loaded
      boxes.push(m.tagName === 'IMG' && ld ? imgBox(m, r) : { l: r.left, t: r.top, r: r.right, b: r.bottom });   // (project pages on phones: until then it fills its box, so nothing moves into its place and back)
    });
    if (!boxes.length) return null;
    var u = { l: 1e9, t: 1e9, r: -1e9, b: -1e9, text: text, boxes: boxes };
    boxes.forEach(function (b) { u.l = Math.min(u.l, b.l); u.t = Math.min(u.t, b.t); u.r = Math.max(u.r, b.r); u.b = Math.max(u.b, b.b); });
    return u;
  }
  function hit(A, B) { // deepest overlap between two blocks' visible pieces
    var best = null;
    A.boxes.forEach(function (a) { B.boxes.forEach(function (b) {
      var ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
      var need = (a.txt && b.txt) ? 3 : -3;          // text must also keep a few pixels clear of pictures
      if (ox > 3 && oy > need && (!best || ox * oy > best.ox * best.oy)) best = { ox: ox, oy: oy, a: a, b: b };
    }); });
    return best;
  }
  function reset() {
    [].forEach.call(document.querySelectorAll('.ov-moved'), function (e) { e.style.top = ''; e.classList.remove('ov-moved'); });
    [].forEach.call(document.querySelectorAll('.ov-grown'), function (e) { e.style.marginBottom = ''; e.classList.remove('ov-grown'); });
    [].forEach.call(document.querySelectorAll('.ov-shrunk'), function (e) { e.style.scale = ''; e.style.transformOrigin = ''; e.classList.remove('ov-shrunk'); });
    [].forEach.call(document.querySelectorAll('.td-x'), function (e) { e.style.left = ''; e.classList.remove('td-x'); });
    [].forEach.call(document.querySelectorAll('[data-tg]'), function (e) { e.removeAttribute('data-tg'); });
    [].forEach.call(document.querySelectorAll('.td-m'), function (e) { e.style.margin = ''; e.classList.remove('td-m'); });
  }
  /* Tidy: every numbered (or labelled) project section uses the same left edge and the same spacing:
     label, title, (subtitle), tag pills, paragraph. On phones the picture or video below follows at a set distance too. */
  function tidy() {
    var para = parseFloat(getComputedStyle(document.body).fontSize) || 16;
    var main = document.querySelector('main p'); if (main) para = parseFloat(getComputedStyle(main).fontSize) || para;
    var G = { title: .25 * para, sub: .6 * para, pills: .85 * para, para: 1.2 * para, after: 1.6 * para };
    var phone = innerWidth <= 767, tgN = 0;
    function sticky(el) { return getComputedStyle(el).position === 'sticky'; }   // sticky blocks read top/left as stick points, so they move by margin
    function move(x, dy) {
      if (Math.abs(dy) < .5) return;
      if (sticky(x.el)) { x.el.style.marginTop = ((parseFloat(x.el.style.marginTop) || 0) + dy) + 'px'; x.el.style.marginBottom = ((parseFloat(x.el.style.marginBottom) || 0) - dy) + 'px'; x.el.classList.add('td-m'); }
      else { x.el.style.top = ((parseFloat(x.el.style.top) || 0) + dy) + 'px'; x.el.classList.add('ov-moved'); }
      x.c.t += dy; x.c.b += dy;
    }
    [].forEach.call(document.querySelectorAll('.fluid-engine'), function (fl) {
      var blocks = [].filter.call(fl.children, function (b) { return b.classList.contains('fe-block') && b.offsetParent; });
      var info = blocks.map(function (b) {
        var c = content(b); if (!c) return null;
        var txt = c.text ? (b.innerText || '').trim() : '';
        var fs = 0; [].forEach.call(b.querySelectorAll('p,h1,h2,h3,h4,span,strong,em'), function (e) { if ((e.textContent || '').trim()) fs = Math.max(fs, parseFloat(getComputedStyle(e).fontSize) || 0); });
        return { el: b, c: c, txt: txt, fs: fs, hr: !!b.querySelector('hr'), media: !c.text && (c.b - c.t) > 90 };
      }).filter(Boolean);
      var labels = info.filter(function (x) { return /^\d\d\.$/.test(x.txt); });
      labels.forEach(function (n) {
        var col = info.filter(function (x) { return x !== n && x.c.t >= n.c.t - 4 && x.c.t < n.c.t + 700 && x.c.l > n.c.l - 60 && x.c.l < n.c.l + 250 && x.c.r > n.c.l + 20; })
          .sort(function (a, b) { return a.c.t - b.c.t; });
        var g = [n], kinds = ['label'], seenPara = false;
        for (var i = 0; i < col.length; i++) {
          var x = col[i]; if (x.hr || x.media || /^\d\d\.$/.test(x.txt)) break;
          var lines = x.c.text ? x.c.boxes.length : 0, kind;
          if (!x.c.text) kind = 'pills';
          else if (kinds.length === 1) kind = 'title';            // the first words under the number are the project's name
          else if (x.txt.length < 60 && x.txt.indexOf('\n') < 0 && !seenPara && kinds.indexOf('title') >= 0 && kinds.indexOf('pills') < 0) kind = 'sub';
          else kind = 'para';
          if (kind === 'pills' && seenPara) break;            // pictures after the text belong to the gallery
          g.push(x); kinds.push(kind); if (kind === 'para') { seenPara = true; break; }
        }
        if (g.length < 2) return;
        if (window.__tdLog) window.__tdLog.push(g.map(function (x, i) { return kinds[i] + ':' + Math.round(x.c.t) + '-' + Math.round(x.c.b) + ':' + x.txt.slice(0, 12); }).join(' | ') + ' para=' + para);
        var tg = 'g' + (++tgN); g.forEach(function (x) { x.el.setAttribute('data-tg', tg); });
        // one left edge: the paragraph's (or the title's)
        var ref = g[kinds.indexOf('para')] || g[kinds.indexOf('title')] || g[1], L = ref.c.l;
        if (phone) { var lg = document.querySelector('.site-title'); if (lg) { var ll = lg.getBoundingClientRect().left; if (Math.abs(ll - L) < 40) L = ll; } }   // phones: the page's own text edge, the same as the logo's
        g.forEach(function (x) { var dx = L - x.c.l; if (Math.abs(dx) > .5 && Math.abs(dx) < 40) { var pr = sticky(x.el) ? 'marginLeft' : 'left'; x.el.style[pr] = ((parseFloat(x.el.style[pr]) || 0) + dx) + 'px'; if (pr === 'marginLeft') x.el.style.marginRight = ((parseFloat(x.el.style.marginRight) || 0) - dx) + 'px'; x.el.classList.add(pr === 'left' ? 'td-x' : 'td-m'); x.c.l += dx; x.c.r += dx; } });
        // one rhythm, top to bottom
        var oldBottom = g[g.length - 1].c.b;
        for (var k = 1; k < g.length; k++) {
          var gap = kinds[k] === 'title' ? G.title : kinds[k] === 'sub' ? G.sub : kinds[k] === 'pills' ? G.pills : G.para;
          if (kinds[k] === 'pills' && kinds[k - 1] === 'para') gap = G.pills;
          move(g[k], g[k - 1].c.b + gap - g[k].c.t);
        }
        // phones: what follows the text (video, pictures, the next line) keeps the same distance, and so does everything after it
        if (phone) {
          var last = g[g.length - 1], rest = info.filter(function (x) { return g.indexOf(x) < 0 && x.c.t >= oldBottom - 2; });
          if (!rest.length) return;
          var next = rest.reduce(function (a, b) { return a.c.t < b.c.t ? a : b; });
          var dy = last.c.b + G.after - next.c.t;
          if (Math.abs(dy) < .5 || next.hr) return;
          rest.forEach(function (x) { move(x, dy); });
          fl.style.marginBottom = ((parseFloat(fl.style.marginBottom) || 0) + dy) + 'px'; fl.classList.add('ov-grown');
        }
      });
    });
  }
  function pass() {
    var changed = false;
    [].forEach.call(document.querySelectorAll('.fluid-engine'), function (fl) {
      var blocks = [].filter.call(fl.children, function (b) { return b.classList.contains('fe-block') && b.offsetParent && getComputedStyle(b).position !== 'sticky'; });   // sticky labels slide past things on purpose
      var info = blocks.map(function (b) { return { el: b, c: content(b) }; }).filter(function (x) { return x.c; });
      for (var i = 0; i < info.length; i++) for (var j = 0; j < info.length; j++) {
        if (i === j) continue; var A = info[i], B = info[j];
        if (!A.c.text) continue;                       // only overlaps that involve text
        if (B.c.text && j < i) continue;               // text/text: look at each pair once
        if (A.el.getAttribute('data-tg') && A.el.getAttribute('data-tg') === B.el.getAttribute('data-tg')) continue;   // already spaced by tidy()
        var h = hit(A.c, B.c); if (!h) continue;
        // the item that starts higher stays; if text and a picture start at about the same height, the text stays
        var upper = A.c.t <= B.c.t ? A : B;
        if (A.c.text !== B.c.text && Math.abs(A.c.t - B.c.t) < 30) upper = A.c.text ? A : B;
        var lower = upper === A ? B : A;
        if (h.ox < h.oy && h.ox < 40) {                // side by side: shrink the text a little
          var tx = A, tb = A.el.querySelector('.sqs-html-content') || A.el.querySelector('.sqs-block-content');
          if (!tb) continue;
          var cur = parseFloat(tb.style.scale) || 1, w = A.c.r - A.c.l, f = Math.max(.85, cur * (w - h.ox - 4) / w);
          if (window.__ovDebug) console.log('shrink', A.el.className.slice(9,30), B.el.className.slice(9,30), h.ox, h.oy, f); tb.style.transformOrigin = (A.c.l < B.c.l ? '0' : '100%') + ' 0'; tb.style.scale = f; tb.classList.add('ov-shrunk'); changed = true;
        } else {                                       // stacked: push the lower item (and all below it) down
          var d = Math.ceil(upper.c.b - lower.c.t + 10);
          if (d <= 0) continue;
          if (window.__ovDebug) console.log('push', lower.el.className.slice(9,30), 'below', upper.el.className.slice(9,30), d);
          // move the lower item and everything whose content starts at or below it (never the item above)
          var y0 = lower.c.t - 1, up = upper.el;
          info.forEach(function (x) { if (x.el !== up && x.c.t >= y0) { x.el.style.top = ((parseFloat(x.el.style.top) || 0) + d) + 'px'; x.el.classList.add('ov-moved'); } });
          blocks.forEach(function (b) { if (b !== up && !b.classList.contains('ov-moved') && !content(b) && b.getBoundingClientRect().top >= y0) { b.style.top = ((parseFloat(b.style.top) || 0) + d) + 'px'; b.classList.add('ov-moved'); } });
          fl.style.marginBottom = ((parseFloat(fl.style.marginBottom) || 0) + d) + 'px'; fl.classList.add('ov-grown');
          changed = true; return;                      // re-measure this section after moving things
        }
      }
    });
    return changed;
  }
  var busy = false;
  function run(force) {
    if (/[?&]noov\b/.test(location.search)) return;
    if (busy) { later(); return; }
    // never measure while a slide/fade-in is playing: that would cut it short
    if (force !== true && document.getAnimations && window.CSSTransition && document.getAnimations().some(function (a) {
      return a instanceof CSSTransition && a.playState === 'running';
    })) { later(); return; }
    busy = true;
    var root = document.documentElement;
    root.classList.add('ov-hold', 'ov-measure');
    if (window.__stReset) try { window.__stReset(); } catch (e) {}   // (project pages on phones: without the page spacing, so every check starts from the same place)
    reset();
    if (!/[?&]notidy\b/.test(location.search)) try { tidy(); } catch (e) { if (window.__ovDebug) console.log(e); }
    for (var k = 0; k < 40 && pass(); k++) {}
    root.classList.remove('ov-measure'); void root.offsetHeight;   // settle back without starting transitions
    if (window.__afterOv) try { window.__afterOv(); } catch (e) {}   // page spacing that builds on the guard's result
    requestAnimationFrame(function () { root.classList.remove('ov-hold'); busy = false; });
  }
  window.__ovRun = run; window.__ovContent = content; window.__ovHit = hit; window.__ovTidy = tidy; window.__ovReset = reset; window.__ovPass = pass;
  var t; function later() { clearTimeout(t); t = setTimeout(run, 150); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.addEventListener('resize', later);
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') later(); }, true);
  if (document.fonts) document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', later);
  // re-check whenever text or sections change size (late fonts, text fitting, images arriving)
  if ('ResizeObserver' in window) {
    var sizes = new WeakMap(), ro = new ResizeObserver(function (es) {
      var go = false;
      es.forEach(function (e) { var h = Math.round(e.contentRect.height) + 'x' + Math.round(e.contentRect.width); if (sizes.get(e.target) !== h) { if (sizes.has(e.target)) go = true; sizes.set(e.target, h); } });
      if (go) later();
    });
    [].forEach.call(document.querySelectorAll('.fluid-engine, .sqs-html-content, .fe-block img'), function (e) { ro.observe(e); });
  }
})();

// No black slivers: when a video (or its preview frame) is a hair off its box's shape, fill the box edge to edge
(function () {
  function fit(v, w, h) {
    if (!w || !h) return;
    var r = v.getBoundingClientRect(); if (!r.width || !r.height) return;
    var d = Math.abs((w / h) / (r.width / r.height) - 1);
    v.style.objectFit = d < 0.03 ? 'cover' : '';
  }
  function check(v) {
    if (v.videoWidth) return fit(v, v.videoWidth, v.videoHeight);
    if (v.poster) { var im = new Image(); im.onload = function () { if (!v.videoWidth) fit(v, im.naturalWidth, im.naturalHeight); }; im.src = v.poster; }
  }
  var vids = document.querySelectorAll('video');
  vids.forEach(function (v) { check(v); v.addEventListener('loadedmetadata', function () { check(v); }); });
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { vids.forEach(check); }, 150); });
})();

// Custom video thumbnails (as on Squarespace): the player loads and starts when the thumbnail is clicked
(function () {
  function play(t) {
    var tpl = t.querySelector('template'); if (!tpl) return;
    var f = tpl.content.querySelector('iframe').cloneNode(true);
    f.src = f.src + (f.src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1';
    f.removeAttribute('loading');
    t.replaceWith(f);
  }
  // larger screens keep the player itself, as before, but with its picture underneath: the film fades up as soon as the
  // picture is there (instead of waiting for YouTube's player to load), and the player appears over it once ready
  if (innerWidth >= 768) document.querySelectorAll('.vthumb img[data-yt]').forEach(function (im) {
    var t = im.closest('.vthumb'), f = t.querySelector('template').content.querySelector('iframe').cloneNode(true), ic = t.querySelector('.vthumb-icon');
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .4s ease';
    f.addEventListener('load', function () { setTimeout(function () { f.style.opacity = '1'; }, 400); });
    t.removeAttribute('role'); t.removeAttribute('tabindex'); t.style.cursor = 'auto'; if (ic) ic.remove();
    t.appendChild(f);
  });
  // YouTube's large picture is missing for some films (it answers with a tiny grey one): use its standard picture then
  document.querySelectorAll('.vthumb img[data-yt]').forEach(function (im) {
    function chk() { if (im.naturalWidth && im.naturalWidth <= 120 && im.src.indexOf('maxres') > 0) im.src = 'https://i.ytimg.com/vi/' + im.getAttribute('data-yt') + '/hqdefault.jpg'; }
    im.addEventListener('load', chk); im.addEventListener('error', function () { if (im.src.indexOf('maxres') > 0) im.src = 'https://i.ytimg.com/vi/' + im.getAttribute('data-yt') + '/hqdefault.jpg'; });
    if (im.complete) chk();
  });
  document.querySelectorAll('.vthumb').forEach(function (t) {
    t.addEventListener('click', function () { play(t); });
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(t); } });
  });
})();

// Homepage: the intro text, About button and "Selected Work" heading start on the same line as the name, at every screen size
(function () {
  var logo = document.querySelector('.site-title');
  if (!logo || !document.querySelector('.portfolio-grid')) return;
  var ids = ['dce3fc686f198d525a14', '551e49af10610b45f8ba', 'c4f98bc660654f1cedd1', 'yui_3_17_2_1_1795576187444_1352', '49981a725abdc96bef86'];
  // where the visible content starts on screen: the button's edge, or the first line of text
  function contentLeft(b) {
    var a = b.querySelector('a.btn, .sqs-block-button-element');
    if (a) return a.getBoundingClientRect().left;
    var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { if (n.textContent.trim() && !n.parentElement.closest('style')) {
      var r = document.createRange(); r.selectNodeContents(n); var c = r.getClientRects()[0]; if (c) return c.left;
    } }
    return b.getBoundingClientRect().left;
  }
  // phones: the paragraph is no wider than the (slightly smaller) headline, and sits the same distance under it as before
  function phone() {
    var h = document.querySelector('.fe-block-551e49af10610b45f8ba'), pa = document.querySelector('.fe-block-c4f98bc660654f1cedd1'), bt = document.querySelector('.fe-block-yui_3_17_2_1_1795576187444_1352');
    if (!h || !pa) return;
    [pa, bt].forEach(function (b) { if (b) b.style.marginTop = ''; });
    pa.style.removeProperty('--hw');
    if (innerWidth > 767 || /[?&]nohome\b/.test(location.search)) return;
    var t = h.querySelector('[data-t="0"]') || h, r = document.createRange(); r.selectNodeContents(t);
    var rs = [].slice.call(r.getClientRects()), w = 0, top = 1e9, bot = -1e9;
    rs.forEach(function (q) { if (q.width > 1) { w = Math.max(w, q.right - rs[0].left); top = Math.min(top, q.top); bot = Math.max(bot, q.bottom); } });
    if (w) pa.style.setProperty('--hw', Math.ceil(w + 2) + 'px');
    var up = Math.round((bot - top) / .9 * .1);          // what the headline gave up in height
    [pa, bt].forEach(function (b) { if (b) b.style.marginTop = (-up) + 'px'; });
  }
  // phones: a slightly smaller gap from the looping video down to "Selected Work"
  function workGap() {
    var hd = document.querySelector('.fe-block-49981a725abdc96bef86'), sec = document.querySelector('.portfolio-section'), vid = document.querySelector('video[data-autoplay]');
    if (!hd || !sec || !vid) return;
    hd.style.top = ''; sec.style.marginTop = '';
    if (innerWidth > 767 || /[?&]nogap\b/.test(location.search)) return;   // phones only: desktop and tablet stay as they are
    var root = document.documentElement, had = root.classList.contains('seq-measure'), hadM = root.classList.contains('ov-measure'), hadH = root.classList.contains('ov-hold');
    root.classList.add('ov-hold', 'ov-measure', 'seq-measure');   // measure where things settle, not where they start their fade-up
    var vb = vid.getBoundingClientRect().bottom, r = document.createRange(); r.selectNodeContents(hd.querySelector('em, h1, h2, h3, p') || hd);
    var t = r.getBoundingClientRect(), g = sec.querySelector('.grid-image'), gt = g ? g.getBoundingClientRect().top : t.bottom + 40;
    if (!had) root.classList.remove('seq-measure');
    if (!hadM) { root.classList.remove('ov-measure'); void root.offsetHeight; }
    if (!hadH) requestAnimationFrame(function () { if (!root.classList.contains('ov-measure')) root.classList.remove('ov-hold'); });
    var want = 50, up = Math.max(0, (t.top - vb) - want);
    var room = Math.max(0, Math.round((t.bottom - t.top) * .55) - (gt - t.bottom));   // pictures never crowd the heading
    if (up) { hd.style.position = 'relative'; hd.style.top = (-up) + 'px'; }
    if (up || room) sec.style.marginTop = (room - up) + 'px';
  }
  function run() {
    phone(); workGap();
    // every width: the label, headline, paragraph, About me button and "Selected Work" all start on the name's line
    var target = logo.getBoundingClientRect().left;
    ids.forEach(function (id) {
      var b = document.querySelector('.fe-block-' + id); if (!b) return;
      var cur = parseFloat(b.style.left) || 0;
      var d = +(cur + target - contentLeft(b)).toFixed(2);
      b.style.position = 'relative'; b.style.left = d + 'px';
    });
  }
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(run, 100); });
  run();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  addEventListener('load', run);                         // the video's size is only known once it has loaded
  var hv = document.querySelector('video[data-autoplay]'); if (hv) hv.addEventListener('loadedmetadata', run);
})();

// Squarespace-style round play button in the middle of click-to-play videos (hidden while playing)
(function () {
  document.querySelectorAll('video.native-video:not([data-autoplay])').forEach(function (v) {
    var host = v.parentElement; if (!host) return;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'vplay'; b.setAttribute('aria-label', 'Play video');
    host.appendChild(b);
    function place() {
      var w = v.offsetWidth, h = v.offsetHeight, d = Math.max(44, Math.min(96, Math.round(Math.min(w, h * 1.6) * 0.122)));
      b.style.width = b.style.height = d + 'px';
      b.style.left = (v.offsetLeft + w / 2) + 'px'; b.style.top = (v.offsetTop + h / 2) + 'px';
    }
    b.addEventListener('click', function (e) { e.preventDefault(); var p = v.play(); if (p && p.catch) p.catch(function () {}); });
    // Safari darkens the whole picture while its own controls show on a paused video, so (like Squarespace's
    // player) the browser controls only appear once the film is playing; the round button starts it
    var over = false, ht = 0;
    v.controls = false; v.style.cursor = 'pointer';
    function rest() { clearTimeout(ht); ht = setTimeout(function () { if (v.paused && !over && !v.seeking) v.controls = false; }, over ? 0 : 1800); }
    v.addEventListener('click', function (e) { if (!v.controls && v.paused) { e.preventDefault(); var p = v.play(); if (p && p.catch) p.catch(function () {}); } });
    v.addEventListener('mouseenter', function () { over = true; });
    v.addEventListener('mouseleave', function () { over = false; if (v.paused) rest(); });
    v.addEventListener('play', function () { clearTimeout(ht); v.controls = true; b.classList.add('off'); });
    v.addEventListener('pause', function () { b.classList.remove('off'); rest(); });
    v.addEventListener('ended', function () { b.classList.remove('off'); over = false; rest(); });
    v.addEventListener('loadedmetadata', place);
    addEventListener('resize', place); place(); setTimeout(place, 600);
  });
})();

// Divider lines that sit beside a video or picture line up with its bottom edge, and share one start and end
(function () {
  // where an element rests once its reveal has finished, worked out from the layout alone, so
  // measuring never touches (or interrupts) animations that are running
  function off(e) { var x = 0, y = 0, o = e; while (o) { x += o.offsetLeft; y += o.offsetTop; o = o.offsetParent; } return { l: x, t: y, r: x + e.offsetWidth, b: y + e.offsetHeight }; }
  var mCache = new WeakMap();
  function feMatrix(fe) {
    var cs = getComputedStyle(fe), bt = cs.getPropertyValue('--bt').trim(), k = bt + '|' + cs.transformOrigin + '|' + fe.offsetWidth + 'x' + fe.offsetHeight, c = mCache.get(fe);
    if (c && c.k === k) return c;
    var M = null; if (bt && bt !== 'none') { try { M = new DOMMatrix(bt); } catch (e) { M = null; } }
    var o = cs.transformOrigin.split(' ').map(parseFloat);
    c = { k: k, M: M, ox: o[0] || 0, oy: o[1] || 0 }; mCache.set(fe, c); return c;
  }
  function rest(e) {
    var b = off(e), fe = e.closest('.fe-block');
    if (!fe) return b;
    var m = feMatrix(fe); if (!m.M || m.M.isIdentity) return b;
    var f = off(fe), ox = f.l + m.ox, oy = f.t + m.oy, xs = [], ys = [];
    [[b.l, b.t], [b.r, b.t], [b.l, b.b], [b.r, b.b]].forEach(function (p) {
      var q = new DOMPoint(p[0] - ox, p[1] - oy).matrixTransform(m.M); xs.push(q.x + ox); ys.push(q.y + oy);
    });
    return { l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys), kx: m.M.a || 1, ky: m.M.d || 1 };
  }
  function set(el, prop, v) { var k = '_al_' + prop; if (el[k] === v) return; el[k] = v; el.style[prop] = v; }
  function align() {
    var hrs = [].slice.call(document.querySelectorAll('.fe-block hr'));
    if (!hrs.length) return;
    // phones and tablets keep Squarespace's own layout: undo anything set at a wider size
    if (innerWidth <= 1024) {
      hrs.forEach(function (h) { set(h, 'transformOrigin', ''); set(h, 'scale', ''); set(h, 'translate', ''); });
      moved.forEach(function (f) { set(f, 'translate', ''); }); moved = []; return;
    }
    var media = [].slice.call(document.querySelectorAll('.fe-block video, .fe-block iframe, .fe-block .embed-box, .fe-block img'))
      .filter(function (m) { return m.offsetWidth > 60 && m.offsetHeight > 60 && !m.closest('.cp-ov'); }).map(function (m) { var b = rest(m); b.el = m; return b; });
    var text = [].slice.call(document.querySelectorAll('main p, main h1, main h2, main h3, main h4, main pre, main li, main .btn'))
      .filter(function (t) { return t.offsetHeight && t.textContent.trim(); }).map(rest);
    var jobs = [], movedNow = [];
    hrs.forEach(function (h) {
      var a = rest(h), d = 0, best = null, down = 0;
      if (a.r - a.l > 5) media.forEach(function (m) {
        if (!(m.r <= a.l + 4 || m.l >= a.r - 4) || m.t >= a.t || Math.abs(m.b - a.b) > 320) return;
        if (!best || Math.abs(m.b - a.b) < Math.abs(best.b - a.b)) best = m;
      });
      if (best) {
        d = best.b - a.b;
        // never bring the line closer than 16px to the text above it
        var above = -1e9;
        text.forEach(function (t) { if (t.r > a.l && t.l < a.r && t.b <= a.t + 2 && t.b > a.t - 600) above = Math.max(above, t.b); });
        if (a.t + d - above < 16) {
          d = 0;
          // the text runs longer than the picture (narrower screens): bring the picture down to the line instead,
          // as long as the space it moves into is empty
          down = a.b - best.b; var f = best.el.closest('.fe-block'), free = down > 0 && down < 320 && f;
          if (free) media.concat(text).forEach(function (o) { if (o.el && f.contains(o.el)) return; if (o.r > best.l + 2 && o.l < best.r - 2 && o.t < best.b + down + 12 && o.b > best.b - 2) free = false; });
          if (free && movedNow.indexOf(f) < 0) { set(f, 'translate', '0px ' + down.toFixed(1) + 'px'); movedNow.push(f); }
        }
      }
      jobs.push({ h: h, a: a, d: d, side: !!best });
    });
    // anything moved last time but not now goes back
    moved.forEach(function (f) { if (movedNow.indexOf(f) < 0) set(f, 'translate', ''); }); moved = movedNow;
    // lines beside pictures share the most common start and end, so none sticks out
    var ls = {}, rs = {}, mode = function (o) { var k = null; for (var x in o) if (k === null || o[x] > o[k]) k = x; return k === null ? null : +k; };
    jobs.forEach(function (j) { if (!j.side) return; var l = Math.round(j.a.l), r = Math.round(j.a.r); ls[l] = (ls[l] || 0) + 1; rs[r] = (rs[r] || 0) + 1; });
    var L = mode(ls), Rr = mode(rs);
    jobs.forEach(function (j) {
      var h = j.h, a = j.a, kx = a.kx || 1, ky = a.ky || 1, tx = 0, sx = 1;
      if (j.side && L !== null && Rr > L && Math.abs(a.l - L) > 2 && Math.abs(a.l - L) < 160 && Math.abs(a.r - Rr) < 160) { tx = (L - a.l) / kx; sx = (Rr - L) / (a.r - a.l); }
      set(h, 'transformOrigin', tx || sx !== 1 ? '0 50%' : '');
      set(h, 'scale', sx !== 1 ? sx.toFixed(4) + ' 1' : '');
      set(h, 'translate', tx || Math.abs(j.d) > .5 ? tx.toFixed(2) + 'px ' + (j.d / ky).toFixed(2) + 'px' : '');
    });
  }
  var moved = [];
  var t = 0; function later() { clearTimeout(t); t = setTimeout(align, 80); }
  align(); addEventListener('load', later); addEventListener('resize', later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  // the overlap guard moves blocks around (their top/margins): re-check when a block's layout style changes
  if ('MutationObserver' in window) new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var e = ms[i].target; if (e.classList && e.classList.contains('fe-block') && (e.style.top !== (e._al_top || '') || e.style.marginBottom !== (e._al_mb || ''))) { e._al_top = e.style.top; e._al_mb = e.style.marginBottom; later(); return; } }
  }).observe(document.querySelector('main') || document.body, { subtree: true, attributes: true, attributeFilter: ['style'] });
  [800, 2000, 4000].forEach(function (ms) { setTimeout(align, ms); });
})();

// Creative Process on phones: clean, even spacing (Squarespace's phone layout had uneven gaps and overlaps here)
//  - the layer animations sit on a tidy grid: the same 12px gap down as across
//  - the three social cutdowns are stacked with the same 12px gap
//  - every divider line sits the same distance under its section, and the email the same under the last video
(function () {
  if (!/\/creativeprocess\//.test(location.pathname)) return;
  var G = 12, SEC = 64, END = 64;
  var grid = [['d727f0d13815215b2b74', 'e4161474d615dd3777d0'], ['307bc0a2c08cc66b266b', 'eb3ce37243a6185604a2'], ['yui_3_17_2_1_1796016387071_10274'],
              ['9ee7eb9448e2396bd1cb', 'da8040df22d9266492af'], ['2de81547c0fb64d064fe']];
  var cuts = [['yui_3_17_2_1_1796191954757_11354'], ['yui_3_17_2_1_1796191954757_12058'], ['yui_3_17_2_1_1796191954757_12471']];
  function blk(id) { return document.querySelector('.fe-block-' + id); }
  // where the picture itself is, not its (sometimes taller) box
  function vis(b) {
    var v = b.matches('video, img') ? b : b.querySelector('video, img'); if (!v) return null;
    var r = v.getBoundingClientRect(), t = r.top, h = r.height;
    if (getComputedStyle(v).objectFit === 'contain') {
      var nw = v.videoWidth || v.naturalWidth || +v.getAttribute('width'), nh = v.videoHeight || v.naturalHeight || +v.getAttribute('height');
      if (nw && nh) { var H = nh * Math.min(r.width / nw, r.height / nh); t += (h - H) / 2; h = H; }
    } else if (v.matches('video.native-video')) { t += h * .01; h *= .98; }   // the 1% edge crop
    return { t: t, b: t + h };
  }
  function stack(rows) {
    var y = null;
    rows.forEach(function (row) {
      var bs = row.map(blk).filter(Boolean); if (!bs.length) return;
      var rs = bs.map(vis); if (rs.some(function (r) { return !r; })) return;
      if (y === null) y = rs[0].t;
      var h = 0;
      bs.forEach(function (b, i) {
        var d = y - rs[i].t; b.style.position = 'relative'; b.style.top = ((parseFloat(b.style.top) || 0) + d) + 'px'; b.classList.add('cp-st');
        h = Math.max(h, rs[i].b - rs[i].t);
      });
      y += h + G;
    });
  }
  function run() {
    [].forEach.call(document.querySelectorAll('.cp-st'), function (b) { b.style.top = ''; b.classList.remove('cp-st'); });
    [].forEach.call(document.querySelectorAll('main section'), function (s) { s.style.marginBottom = ''; });
    if (innerWidth > 767 || /[?&]nocp\b/.test(location.search)) return;
    var root = document.documentElement, keep = ['ov-hold', 'ov-measure', 'seq-measure'].filter(function (c) { return !root.classList.contains(c); });
    root.classList.add('ov-hold', 'ov-measure', 'seq-measure');
    stack(grid); stack(cuts);
    // the gap from each section's last picture/text to the divider (or the email) that follows
    var secs = [].slice.call(document.querySelectorAll('main section'));
    function lastBottom(s) {
      var m = -1e9;
      [].forEach.call(s.querySelectorAll('.fe-block'), function (b) {
        var ms = b.querySelectorAll('video, img'), r = null;
        [].forEach.call(ms, function (v) { var q = vis(v); if (q && q.b - q.t > 1 && (!r || q.b > r.b)) r = q; });
        if (!r) { var q = b.getBoundingClientRect(); if (!q.height || b.querySelector('hr, .horizontalrule-block') || !b.textContent.trim()) return;
          var rg = document.createRange(); rg.selectNodeContents(b); q = rg.getBoundingClientRect(); r = { b: q.bottom }; }
        m = Math.max(m, r.b);
      });
      return m;
    }
    secs.forEach(function (s, i) {
      var nx = secs[i + 1], lb = lastBottom(s); if (lb < -1e8) return;
      var target, want;
      if (nx) { var hr = nx.querySelector('hr'); if (!hr) return; target = hr.getBoundingClientRect().top; want = SEC; }
      else { var f = document.querySelector('.footer-email'); if (!f) return; target = f.getBoundingClientRect().top; want = END; }
      var d = Math.round(want - (target - lb));
      if (Math.abs(d) > 1) s.style.marginBottom = d + 'px';
    });
    keep.forEach(function (c) { if (c !== 'ov-hold') root.classList.remove(c); });
    if (keep.indexOf('ov-hold') >= 0) requestAnimationFrame(function () { if (!root.classList.contains('ov-measure')) root.classList.remove('ov-hold'); });
  }
  window.__cpRun = run;
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(run, 150); });
  run();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  addEventListener('load', run);
})();

// Project pages on phones (Dr. Barbara Sturm, Aura Reality, Shophouse): one set of spacing rules, the same on every page,
// worked out divider line by divider line from the top:
//  - each divider line sits the same distance above the first letters under it, and the same distance below the last
//    picture or video above it; the last video sits the same distance above Previous / Next
//  - text to the picture below it: the same in every project (a little more above the vertical videos and the opening picture)
//  - the vertical social videos (and Sturm's animations after them) are all the same width, centred, with one even gap
//  - a run of films one under another (Sturm's Paid Campaigns, Shophouse's campaign film) sits close together, 12px apart
(function () {
  var P = {
    'dr-barbara-sturm': {
      ids: ['b7d70cbd37a5895774b2', 'yui_3_17_2_1_1795909418913_14066', 'yui_3_17_2_1_1795908257231_13120', 'yui_3_17_2_1_1795838905586_10093',
            'yui_3_17_2_1_1795908514812_18024', 'yui_3_17_2_1_1795908514812_20484', '7bd9e3587ac8b6e7a14b', 'f70e65f1978988477cfb', '89e4ac6f3277e3100e51'],
      stacks: [['6fdbc9dd97e7e9abd089', '259688335a37815ef91a', '4ce36bb9f16f27b3aab0']] },
    'aura-reality': {
      ids: ['316dbf0c2c1c94235b98', '3f1f6c9589b2f0a8d60c', '749879068c34dd6091e3'], stacks: [] },
    'shophouse': {
      ids: [], stacks: [['yui_3_17_2_1_1796273140528_10390', '12475ffc199df1bbe1b4', '13c3af7c8d52b5b5cb65']],
      scale: { '427053db583f57c39357': 18.5 / 23.5 } },   // its top row of tags was drawn larger than on the other pages
    'kids-tv-shows': {
      ids: [], stacks: [['1581d64687e012ee00ee', 'fdd7ad9f7306d1fb91f4']], grid: 11,
      scale: { '699bfd35b7f1be874607': 18.5 / 21.5, '07fa0bfc19b5a1271f73': 21 / 22.25, '354eafbc7166c009736a': 21 / 22.25, '60a2d8aa9ff504a464ac': 21 / 22.25, '519fd1aa42c3f90614ea': 21 / 22.25 } },   // its rows of tags were drawn a little larger
    'nexusstudios': {
      ids: [], stacks: [['5306d9a61b87033396b6', '58155570eff46590db35', '526a3364ec45f4aa1ebc', '6e5f99b6b14f989a8cac']], grid: 11,
      sub: [['9c1e3de8351788d5a361', '9de7166c2bb6462e57e2']] }   // a subtitle Squarespace left stuck to the screen, far below its title
  };
  var m0 = location.pathname.match(/\/crystalchan\/([^\/]+)\//), cfg = m0 && P[m0[1]];
  if (!cfg) return;
  var ids = cfg.ids, stacks = cfg.stacks, PG = 12;
  var SEC = 97;    // last picture above a divider line to the line
  var END = 124;   // last video to Previous / Next
  var LINE = 31;   // divider line to the first letters under it
  var TXT = 31, TXT_V = 60;   // text (or the last row of tags) to the picture below it; a little more above the vertical videos
  function blk(id) { return document.querySelector('.fe-block-' + id); }
  function pic(b) { return b.querySelector('.embed-box') || b.querySelector('video, img'); }   // its picture, film or embedded player
  function vis(v) {
    var r = v.getBoundingClientRect(), l = r.left, t = r.top, w = r.width, h = r.height;
    if (getComputedStyle(v).objectFit === 'contain') {
      var nw = v.naturalWidth || v.videoWidth || +v.getAttribute('width'), nh = v.naturalHeight || v.videoHeight || +v.getAttribute('height');
      if (nw && nh) { var k = Math.min(w / nw, h / nh); l += (w - nw * k) / 2; t += (h - nh * k) / 2; w = nw * k; h = nh * k; }
    } else if (v.matches('video.native-video')) { l += w * .01; t += h * .01; w *= .98; h *= .98; }   // the 1% edge crop
    return { l: l, t: t, w: w, h: h, b: t + h };
  }
  function shift(b, dy) {   // moves a block without touching its top (the overlap guard's) or the space it takes up
    if (Math.abs(dy) < .25) return;
    if (b.classList.contains('st-rule')) { b.style.top = ((parseFloat(b.style.top) || 0) + dy).toFixed(1) + 'px'; return; }
    b._stdy = (b._stdy || 0) + dy; b.style.marginTop = b._stdy.toFixed(1) + 'px'; b.style.marginBottom = (-b._stdy).toFixed(1) + 'px'; b.classList.add('st-m');
  }
  function texts(b) {
    var out = [], w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (!n.data.trim() || n.parentElement.closest('video,[aria-hidden="true"]')) continue;
      var rg = document.createRange(); rg.selectNodeContents(n);
      [].forEach.call(rg.getClientRects(), function (q) { if (q.width > 1) out.push({ q: q, el: n.parentElement, txt: n.data.trim() }); });
    }
    return out;
  }
  function isRule(b) { return b.classList.contains('st-rule') || !!b.querySelector('hr'); }
  function ruleTop(b) { return (b.querySelector('hr') || b).getBoundingClientRect().top; }
  function media(b) {   // a picture or film (the rows of tags are pictures too, but count as text)
    var v = pic(b); if (!v || (v.tagName === 'IMG' && /tags/i.test(v.getAttribute('src') || ''))) return null;
    var q = vis(v); return q.h > 40 ? q : null;
  }
  // where a block's content starts (its letters, the picture itself, or the line), not its sometimes taller box
  function ctop(b) {
    if (isRule(b)) return ruleTop(b);
    var t = 1e9, v = pic(b); if (v) t = vis(v).t;
    texts(b).forEach(function (x) { t = Math.min(t, x.q.top); });
    b.querySelectorAll('.btn').forEach(function (e) { var q = e.getBoundingClientRect(); if (q.height) t = Math.min(t, q.top); });
    return t;
  }
  function inkTop(bs) {   // where the first letters start (their ink, not the line box)
    var best = null;
    bs.forEach(function (b) { texts(b).forEach(function (x) { if (!x.el.closest('.btn') && (!best || x.q.top < best.q.top)) best = x; }); });
    if (!best) return null;
    var cs = getComputedStyle(best.el), cv = inkTop.c || (inkTop.c = document.createElement('canvas').getContext('2d'));
    cv.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    var m = cv.measureText(best.txt.split('\n')[0]), fa = m.fontBoundingBoxAscent, fd = m.fontBoundingBoxDescent;
    if (!(fa > 0)) return best.q.top;
    return best.q.top + (fa - m.actualBoundingBoxAscent) * (best.q.height / (fa + fd));
  }
  var inkC = {};
  function tagInk(img) {   // the rows of tags inside their picture (its empty margins left out), as fractions of its height
    var k = img.getAttribute('src'); if (inkC[k]) return inkC[k];
    var di = img.getAttribute('data-ink'); if (di) { di = di.split(','); return (inkC[k] = { t: +di[0], b: +di[1] }); }   // (worked out in advance)
    if (!(img.complete && img.naturalWidth)) return null;
    try {
      var W = 240, H = Math.max(1, Math.round(W * img.naturalHeight / img.naturalWidth)), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, W, H); var d = cx.getImageData(0, 0, W, H).data, t = -1, b = -1;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var i = (y * W + x) * 4; if (d[i + 3] > 30 && (765 - d[i] - d[i + 1] - d[i + 2]) > 12) { if (t < 0) t = y; b = y; break; } }
      return (inkC[k] = t < 0 ? { t: 0, b: 1 } : { t: t / H, b: (b + 1) / H });
    } catch (e) { return null; }
  }
  function textBottom(bs) {
    var tb = -1e9;
    bs.forEach(function (b) {
      var tg = b.querySelector('img'); if (tg && /tags/i.test(tg.getAttribute('src') || '')) { var q = vis(tg), f = tagInk(tg); if (f) tb = Math.max(tb, q.t + f.b * q.h); return; }
      if (media(b)) return;
      texts(b).forEach(function (x) { tb = Math.max(tb, x.q.bottom); });
      b.querySelectorAll('.btn, .sqs-block-button-element').forEach(function (e) { var q = e.getBoundingClientRect(); if (q.height) tb = Math.max(tb, q.bottom); });
    });
    return tb;
  }
  function stack(list, gap, centre, y0) {   // one under another, the same gap; optionally the same width and centred
    var bs = list.map(blk); if (bs.some(function (b) { return !b || !pic(b); })) return;
    var ms = bs.map(pic), rs = ms.map(vis);
    if (rs.some(function (r) { return !(r.w > 20 && r.h > 20); })) return;
    var W = rs[0].w, y = y0 !== undefined ? y0 : rs[0].t, cx = innerWidth / 2;
    bs.forEach(function (b, i) {
      var r = rs[i];
      if (centre && ms[i].tagName === 'IMG' && Math.abs(r.w - W) > .5) { ms[i].style.scale = (W / r.w).toFixed(4); r = vis(ms[i]); }
      b.style.position = 'relative';
      if (centre) b.style.left = (cx - (r.l + r.w / 2)).toFixed(1) + 'px';
      b.style.top = ((parseFloat(b.style.top) || 0) + y - r.t).toFixed(1) + 'px';
      b.classList.add('st-v');
      y += r.h + gap;
    });
  }
  function reset() {   // back to the layout before this spacing (the overlap guard measures from that, every time)
    var secs = [].slice.call(document.querySelectorAll('main section'));
    ids.concat.apply(ids, stacks).forEach(function (id) { var b = blk(id); if (!b) return; b.style.top = ''; b.style.left = ''; b.classList.remove('st-v'); var m = b.querySelector('img'); if (m) m.style.scale = ''; });
    secs.forEach(function (x) { x.style.marginBottom = ''; });
    [].forEach.call(document.querySelectorAll('.st-m'), function (b) { b.style.marginTop = b.style.marginBottom = ''; b._stdy = 0; b.classList.remove('st-m'); });
    Object.keys(cfg.scale || {}).forEach(function (id) { var m = blk(id); m = m && m.querySelector('img'); if (m) { m.style.scale = ''; m.style.transformOrigin = ''; } });
    // the resized rows of tags are part of the starting layout, so the overlap guard measures them at their real size
    if (innerWidth <= 767 && !/[?&]nost\b/.test(location.search)) Object.keys(cfg.scale || {}).forEach(function (id) {   // shrink from its top left corner, so it stays in line
      var m = blk(id); m = m && m.querySelector('img'); if (!m) return; var r = m.getBoundingClientRect(), q = vis(m);
      m.style.transformOrigin = (q.l - r.left).toFixed(1) + 'px ' + (q.t - r.top).toFixed(1) + 'px'; m.style.scale = cfg.scale[id];
    });
    (cfg.sub || []).forEach(function (pr) { var sb = blk(pr[0]); if (sb) sb.style.position = innerWidth > 767 ? '' : 'relative'; });   // (never stuck to the screen on phones: where it sat would depend on the scroll)
  }
  function run() {
    var root = document.documentElement, secs = [].slice.call(document.querySelectorAll('main section'));
    reset();
    if (innerWidth > 767 || /[?&]nost\b/.test(location.search)) return;
    var keep = ['ov-hold', 'ov-measure', 'seq-measure'].filter(function (c) { return !root.classList.contains(c); });
    root.classList.add('ov-hold', 'ov-measure', 'seq-measure');
    // each added line starts just above its own number (then moves to its place below)
    [].forEach.call(document.querySelectorAll('.st-rule'), function (d) { if (d._num) d.style.top = (d._num.getBoundingClientRect().top - d.parentNode.getBoundingClientRect().top - 10).toFixed(1) + 'px'; });
    (cfg.sub || []).forEach(function (pr) {   // a subtitle goes straight under its title, and what followed the title moves down to make room
      var sb = blk(pr[0]), ti = blk(pr[1]); if (!sb || !ti) return;
      sb.style.position = 'relative'; sb.style.marginTop = sb.style.marginBottom = '';
      var sec = ti.closest('section'), tb0 = textBottom([ti]), tt0 = ctop(ti), tt = texts(sb); if (!tt.length) return;
      var below = [].filter.call(sec.querySelectorAll('.fe-block'), function (b) { return b !== sb && b !== ti && b.getClientRects().length && !isRule(b) && ctop(b) > tt0 + 5; });
      if (!below.length) return;
      var st = Math.min.apply(null, tt.map(function (x) { return x.q.top; })), sbb = Math.max.apply(null, tt.map(function (x) { return x.q.bottom; }));
      shift(sb, tb0 + 5 - st);
      var nb = sbb + (tb0 + 5 - st), ft = Math.min.apply(null, below.map(function (b) { var tg = b.querySelector('img'), f = tg && /tags/i.test(tg.getAttribute('src') || '') && tagInk(tg); if (f) { var q = vis(tg); return q.t + f.t * q.h; } return ctop(b); }));
      var dy = nb + 15 - ft; below.forEach(function (b) { shift(b, dy); });   // its first row of tags a set distance under it
    });
    var last = null, prevSec = null, lastSec = null, vfirst = ids.length ? blk(ids[0]) : null;
    secs.forEach(function (s, si) {
      var all = [].filter.call(s.querySelectorAll('.fe-block, .st-rule'), function (b) { return b.getClientRects().length && b.getBoundingClientRect().height > 0 && (isRule(b) || media(b) || texts(b).length || pic(b)); });
      if (!all.length) return;
      lastSec = s;
      var rules = all.filter(isRule).sort(function (a, b) { return ruleTop(a) - ruleTop(b); });
      // the pieces of this section: what comes before its first line (if anything), then from each line to the next
      var cuts = [null].concat(rules);
      var u0len = 0;
      cuts.forEach(function (d, k) {
        var nx = cuts[k + 1];
        function unit() {
          var from = d ? ruleTop(d) - 2 : -1e9, to = nx ? ruleTop(nx) - 2 : 1e9;
          return all.filter(function (b) { if (isRule(b)) return false; var t = ctop(b); return t >= from && t < to; });
        }
        var ub = unit();
        if (!d && !ub.length) return;
        if (d) {
          // the line sits LINE above the first letters under it
          var it = inkTop(ub); if (it !== null) { var dl = (it - ruleTop(d)) - LINE; if (Math.abs(dl) > .5 && Math.abs(dl) < 80) shift(d, dl); }
          // and SEC below the last picture above it: everything from the line down moves (or, at the top of a section, the section does)
          if (last !== null) {
            var dd = SEC - (ruleTop(d) - last);
            if (Math.abs(dd) > .5) {
              var first = k === 1 && !u0len;   // nothing of this section comes before this line
              if (first && prevSec) prevSec.style.marginBottom = ((parseFloat(prevSec.style.marginBottom) || 0) + dd).toFixed(1) + 'px';
              else { var from = ruleTop(d) - 2; all.forEach(function (b) { if (ctop(b) >= from) shift(b, dd); }); }
            }
          }
          ub = unit();
        } else u0len = ub.length;
        // the first picture sits the same distance under the text (everything under it in this piece moves with it)
        var tb = textBottom(ub);
        if (tb > -1e8) {
          var med = ub.filter(function (b) { var q = media(b); return q && q.t > tb - 5; });
          if (med.length) {
            var mt = Math.min.apply(null, med.map(function (b) { return media(b).t; }));
            var want = (si === 0 && !d) ? TXT : (vfirst && ub.indexOf(vfirst) >= 0) ? TXT_V : TXT, dm = want - (mt - tb);
            if (Math.abs(dm) > .5 && Math.abs(dm) < 160) med.forEach(function (b) { shift(b, dm); });
          }
        }
        if (vfirst && ub.indexOf(vfirst) >= 0) stack(ids, Math.round(innerWidth * 0.1), true);
        stacks.forEach(function (st) { var b = blk(st[0]); if (b && ub.indexOf(b) >= 0) stack(st, cfg.grid || PG, false); });
        if (cfg.grid) {   // rows of pictures and films: the same gap down as across
          for (var guard = 0; guard < 20; guard++) {
            var ms = ub.map(function (b) { return { b: b, q: media(b) }; }).filter(function (x) { return x.q && x.q.t > tb - 5; }).sort(function (a, b) { return a.q.t - b.q.t; });
            var rows = []; ms.forEach(function (x) { var r = rows[rows.length - 1]; if (r && Math.abs(x.q.t - r.t) < 8) { r.bs.push(x.b); r.b = Math.max(r.b, x.q.b); } else rows.push({ t: x.q.t, b: x.q.b, bs: [x.b] }); });
            var moved = false;
            for (var ri = 1; ri < rows.length; ri++) { var dg = rows[ri - 1].b + cfg.grid - rows[ri].t; if (Math.abs(dg) > .5) { rows.slice(ri).forEach(function (r) { r.bs.forEach(function (b) { shift(b, dg); }); }); moved = true; break; } }
            if (!moved) break;
          }
        }
        ub.forEach(function (b) { var q = media(b); if (q) last = last === null ? q.b : Math.max(last, q.b); });
      });
      prevSec = s;
    });
    var pag = document.querySelector('.item-pagination');
    if (pag && lastSec && last !== null) { var de = END - (pag.getBoundingClientRect().top - last); lastSec.style.marginBottom = ((parseFloat(lastSec.style.marginBottom) || 0) + de).toFixed(1) + 'px'; }
    keep.forEach(function (c) { if (c !== 'ov-hold') root.classList.remove(c); });
    if (keep.indexOf('ov-hold') >= 0) requestAnimationFrame(function () { if (!root.classList.contains('ov-measure')) root.classList.remove('ov-hold'); });
  }
  window.__stRun = run; window.__afterOv = run; window.__stReset = reset;
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(run, 150); });
  run();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  addEventListener('load', run);
  ids.forEach(function (id) { var m = document.querySelector('.fe-block-' + id + ' img'); if (m && !m.complete) m.addEventListener('load', function () { clearTimeout(t); t = setTimeout(run, 50); }); });
})();

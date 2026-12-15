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
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      // like Squarespace, an image waits until it has loaded so the fade-up is actually seen
      var img = el.tagName === 'IMG' ? el : (el.matches('.fluid-image-container, .classic-image') ? el.querySelector('img') : null);
      if (img && !img.closest('.autoplay-cover') && !(img.complete && img.naturalWidth)) {
        var done = false, show = function () { if (done) return; done = true; requestAnimationFrame(function () { el.classList.remove('anim-pending', 'ga-pending'); }); };
        img.addEventListener('load', show); img.addEventListener('error', show); setTimeout(show, 5000);
        if (img.loading === 'lazy') img.loading = 'eager';
      } else el.classList.remove('anim-pending', 'ga-pending');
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
    });
  });
  vids.forEach(function (v) { io.observe(v); });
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
    var w=t.getBoundingClientRect().width/(k.getBoundingClientRect().width/cw||1);
    if(!w||!base){t.style.removeProperty('font-size');return;}
    var fs=Math.floor(200*cw/w)/10;
    fs=Math.min(Math.max(fs,base*0.8),base*1.25);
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
    function go(){if(done||!ready||!seen||!loaded)return;done=true;requestAnimationFrame(function(){requestAnimationFrame(function(){fe.classList.remove('vr-pending');play();setTimeout(play,100);})});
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

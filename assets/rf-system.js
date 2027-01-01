/* ============================================================
   روافد — منظومة السلوك الواحدة  |  RF SYSTEM v1
   لوحة ألوان · وضع ليلي · قائمة الموبايل · تثبيت · مشاركة · كشف عند التمرير
   ملف واحد لكل الصفحات. بدون مكتبات.
   ============================================================ */
(function () {
  'use strict';
  if (window.__rfSystem) return;
  window.__rfSystem = 1;

  var HTML = document.documentElement;
  var LS_P = 'rf.palette', LS_M = 'rf.mode';
  var PALETTES = [
    { id: 'rawafed',   ar: 'هوية روافد', en: 'Rawafed',   a: '#faf6ec', b: '#0e4b57', c: '#a9824c' },
    { id: 'turquoise', ar: 'تركوازي',    en: 'Turquoise', a: '#eef8f7', b: '#0b5563', c: '#0f8b8d' },
    { id: 'sand',      ar: 'رملي',       en: 'Sand',      a: '#f7f0e0', b: '#4a3a26', c: '#b07a2e' },
    { id: 'olive',     ar: 'زيتوني',     en: 'Olive',     a: '#f4f6ec', b: '#3f5233', c: '#6d8a3a' },
    { id: 'plum',      ar: 'برقوقي',     en: 'Plum',      a: '#f8f1f7', b: '#4a2b46', c: '#8e4b7a' },
    { id: 'royal', ar: 'أزرق ملكي', en: 'Royal Blue', a: '#eef3fb', b: '#163f72', c: '#c49a4a' }
  ];
  var PAL_IDS = PALETTES.map(function (p) { return p.id; });
  var DEFAULT_PAL = 'rawafed';
  var LANG = (HTML.getAttribute('lang') || 'ar').slice(0, 2);
  var EN = LANG === 'en';
  var T = EN ? {
    colors: 'Colours', mode: 'Day / night', light: 'Day', dark: 'Night', reset: 'Reset',
    menu: 'Menu', install: 'Install app', share: 'Share page', lang: 'Language',
    installed: 'App installed', installHint: 'Open the browser menu and choose “Install app”.',
    copied: 'Link copied', nav: 'Site sections', palette: 'Colour palette'
  } : {
    colors: 'الألوان', mode: 'النهاري والليلي', light: 'نهاري', dark: 'ليلي', reset: 'الافتراضي',
    menu: 'القائمة', install: 'ثبّت التطبيق', share: 'شارك الصفحة', lang: 'اللغة',
    installed: 'التطبيق اتثبّت', installHint: 'افتح قائمة المتصفح واختار «تثبيت التطبيق».',
    copied: 'اتنسخ الرابط', nav: 'أقسام الموقع', palette: 'باليتة الألوان'
  };

  function store(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------- الوضع ---------- */
  function setMode(m) {
    HTML.setAttribute('data-rf-mode', m === 'dark' ? 'dark' : 'light');
    store(LS_M, m === 'dark' ? 'dark' : 'light');
    var b = document.querySelector('[data-rf-mode-btn]');
    if (b) {
      b.setAttribute('aria-pressed', m === 'dark' ? 'true' : 'false');
      b.setAttribute('aria-label', m === 'dark' ? T.light : T.dark);
      b.setAttribute('title', m === 'dark' ? T.light : T.dark);
      var label = b.querySelector('[data-rf-mode-label]');
      if (label) label.textContent = m === 'dark' ? T.light : T.dark;
      var sun = b.querySelector('[data-ic-sun]'), moon = b.querySelector('[data-ic-moon]');
      if (sun && moon) { sun.style.display = m === 'dark' ? 'block' : 'none'; moon.style.display = m === 'dark' ? 'none' : 'block'; }
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', m === 'dark' ? '#0f1a1c' : '#0e4b57');
  }
  function setPalette(p) {
    if (PAL_IDS.indexOf(p) < 0) p = DEFAULT_PAL;
    HTML.setAttribute('data-rf-palette', p);
    store(LS_P, p);
    var sw = document.querySelectorAll('[data-rf-set]');
    for (var i = 0; i < sw.length; i++) sw[i].setAttribute('aria-pressed', sw[i].getAttribute('data-rf-set') === p ? 'true' : 'false');
  }

  /* ---------- لوحة الألوان ---------- */
  function buildPanel() {
    var host = document.querySelector('[data-rf-panel]');
    if (!host) return null;
    var CLOSE_LBL = EN ? 'Close' : 'إغلاق';
    var html = '<div class="rf-panel__head"><p class="rf-panel__title">' + T.palette + '</p>' +
      '<button type="button" class="rf-panel__close" data-rf-close aria-label="' + CLOSE_LBL + '" title="' + CLOSE_LBL + '">' +
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6 6 18"/></svg></button></div>' +
      '<div class="rf-swatches">';
    for (var i = 0; i < PALETTES.length; i++) {
      var p = PALETTES[i];
      html += '<button type="button" class="rf-swatch" data-rf-set="' + p.id + '" aria-pressed="false" title="' + (EN ? p.en : p.ar) + '">' +
        '<span class="rf-dot" style="--rf-swatch-color:' + p.b + ';--rf-swatch-accent:' + p.c + ';background:' + p.b + '" aria-hidden="true"></span>' +
        '<span>' + (EN ? p.en : p.ar) + '</span></button>';
    }
    html += '</div><div class="rf-panel__row">' +
      '<button type="button" class="rf-pillbtn" data-rf-mode-btn><span data-ic-sun aria-hidden="true">☀</span><span data-ic-moon aria-hidden="true">☾</span><span data-rf-mode-label>' + T.dark + '</span></button>' +
      '<button type="button" class="rf-pillbtn" data-rf-reset>' + T.reset + '</button></div>';
    host.innerHTML = html;
    return host;
  }

  function closePanel() {
    var p = document.querySelector('[data-rf-panel]');
    if (p) p.setAttribute('data-open', '0');
    var b = document.querySelector('[data-rf-colors-btn]');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  /* ---------- القائمة ---------- */
  function closeMenu() {
    var n = document.querySelector('.rf-nav'), bd = document.querySelector('.rf-backdrop'), b = document.querySelector('[data-rf-menu-btn]');
    if (n) n.setAttribute('data-open', '0');
    if (bd) bd.setAttribute('data-open', '0');
    if (b) b.setAttribute('aria-expanded', 'false');
    document.body.style.removeProperty('overflow');
  }
  function toggleMenu() {
    var n = document.querySelector('.rf-nav'), bd = document.querySelector('.rf-backdrop'), b = document.querySelector('[data-rf-menu-btn]');
    if (!n) return;
    var open = n.getAttribute('data-open') === '1';
    n.setAttribute('data-open', open ? '0' : '1');
    if (bd) bd.setAttribute('data-open', open ? '0' : '1');
    if (b) b.setAttribute('aria-expanded', open ? 'false' : 'true');
    document.body.style.overflow = open ? '' : 'hidden';
  }

  /* ---------- توست ---------- */
  function toast(msg) {
    var el = document.getElementById('rfToast');
    if (!el) { el = document.createElement('div'); el.id = 'rfToast'; el.className = 'rf-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el.__t); el.__t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ---------- التثبيت ---------- */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });

  function doInstall() {
    if (deferred && deferred.prompt) {
      try {
        var pr = deferred.prompt();
        if (pr && pr.catch) pr.catch(function () { toast(T.installHint); });
        if (deferred.userChoice && deferred.userChoice.then) {
          deferred.userChoice.then(function () { deferred = null; }).catch(function () { deferred = null; });
        }
        return;
      } catch (e) { /* نكمل للتنبيه */ }
    }
    toast(T.installHint);
    var d = document.getElementById('rfInstallHint');
    if (d) d.hidden = false;
  }

  /* ---------- اللغة ---------- */
  function langTarget() {
    var path = location.pathname;
    var base = path;
    // شيل بادئة مستودع جيت هاب لو موجودة
    var m = base.match(/^\/rawafed(\/.*)?$/);
    if (m) base = m[1] || '/';
    var prefix = m ? '/rawafed' : '';
    // صفحات الأقسام الثنائية اللغة لها مسارات متجاورة داخل القسم نفسه.
    if (/^\/eshtaghal\/en(?:\/|$)/.test(base)) {
      return prefix + (base.replace('/eshtaghal/en', '/eshtaghal') || '/eshtaghal/');
    }
    if (/^\/sanad\/en(?:\/|$)/.test(base)) {
      return prefix + (base.replace('/sanad/en', '/sanad') || '/sanad/');
    }
    if (/^\/eshtaghal(?:\/|$)/.test(base)) return prefix + base.replace('/eshtaghal', '/eshtaghal/en');
    if (/^\/sanad(?:\/|$)/.test(base)) return prefix + base.replace('/sanad', '/sanad/en');
    if (/^\/en(\/|$)/.test(base)) {
      var ar = base.replace(/^\/en/, '') || '/';
      return prefix + ar;
    }
    return prefix + '/en' + (base === '/' ? '/' : base);
  }

  /* ---------- العدادات (نفس عامل sami-counters) ---------- */
  function counters() {
    var el = document.getElementById('sami-counter');
    if (!el || el.getAttribute('data-rf-cnt') === '1') return;
    el.setAttribute('data-rf-cnt', '1');
    var API = 'https://sami-counters.samisaleh875.workers.dev/api/count';
    /* ١ يناير ٢٠٢٧: كل موقع ياخد عدّاده هو — كان مثبّت على rawafed فسند ومشروعك
       كانوا بيعرضوا أرقام روافد. المفتاح بيتحدد من المسار. */
    var SITEKEY = (function () {
      var p = location.pathname || '/';
      if (/\/sanad(\/|$)/.test(p)) return 'sanad';
      if (/\/projects(\/|$)/.test(p)) return 'mashro3ak';
      if (/\/eshtaghal(\/|$)/.test(p)) return 'eshtaghal';
      if (/\/store(\/|$)/.test(p)) return 'rawafed-store';
      return 'rawafed';
    })();
    var V = API + '?site=' + SITEKEY, D = API + '?site=' + SITEKEY + '-dl';
    var LS = 'rf.counts.v3';
    var st = { v: null, t: null, dl: null };
    function today() { try { return new Date(Date.now() + 7200000).toISOString().slice(0, 10); } catch (e) { return ''; } }
    function ar(n) {
      var s; try { s = Number(n || 0).toLocaleString('en-US'); } catch (e) { s = String(n || 0); }
      if (EN) return s;
      return s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); });
    }
    function paint() {
      var parts = [];
      if (st.v !== null) parts.push('<span class="rf-cnt-lab">' + (EN ? 'Visitors ' : 'زوار الموقع ') + '</span><b>' + ar(st.v) + '</b>');
      if (st.t !== null) parts.push('<span class="rf-cnt-lab">' + (EN ? 'Today ' : 'اليوم ') + '</span><b>' + ar(st.t) + '</b>');
      if (st.dl !== null) parts.push('<span class="rf-cnt-lab">' + (EN ? 'App downloads ' : 'تحميلات التطبيق ') + '</span><b>' + ar(st.dl) + '</b>');
      el.innerHTML = parts.join('<span class="rf-cnt-sep">·</span>');
      el.hidden = parts.length === 0;
    }
    function save() { try { localStorage.setItem(LS, JSON.stringify({ d: today(), v: st.v, t: st.t, dl: st.dl })); } catch (e) {} }
    function get(url) {
      return fetch(url, { mode: 'cors', cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    }
    try {
      var c = JSON.parse(localStorage.getItem(LS) || 'null');
      if (c && c.d === today()) { st.v = c.v; st.t = c.t; st.dl = c.dl; paint(); }
    } catch (e) {}
    var ua = navigator.userAgent || '';
    var bot = /bot|crawl|spider|preview|facebookexternalhit|slackbot|telegrambot|lighthouse/i.test(ua) || navigator.webdriver;
    var vq = V + (bot ? '' : '&hit=1');
    var pending = 2;
    function done() { pending--; if (pending <= 0) { paint(); save(); } }
    get(vq).then(function (d) {
      if (d && !d.error) {
        var v = (typeof d.real === 'number') ? d.real : (typeof d.views === 'number' ? d.views : null);
        if (v !== null) st.v = v;
        if (typeof d.today === 'number') st.t = d.today;
      }
      done();
    }, done);
    get(D).then(function (d) {
      if (d && !d.error) {
        var n = (typeof d.downloads === 'number') ? d.downloads : (typeof d.total === 'number' ? d.total : null);
        if (n !== null) st.dl = n;
      }
      done();
    }, done);
    // عدّاد التحميل: ضغطة APK واحدة في الجلسة
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="app.apk"]') : null;
      if (!a || bot) return;
      try { if (sessionStorage.getItem('rf.dl') === '1') return; sessionStorage.setItem('rf.dl', '1'); } catch (e) {}
      st.dl = (Number(st.dl) || 0) + 1; paint(); save();
      var q = D + '&hit=1&type=download&f=app.apk';
      try { if (!navigator.sendBeacon || !navigator.sendBeacon(q)) fetch(q, { mode: 'cors', cache: 'no-store', keepalive: true }); } catch (e) {}
    }, true);
  }

  /* ---------- التمرير ---------- */
  function revealPass() {
    var els = document.querySelectorAll('.rf-reveal:not(.is-in)');
    var lim = innerHeight * 0.94;
    for (var i = 0; i < els.length; i++) {
      var b = els[i].getBoundingClientRect();
      if (b.top < lim) els[i].classList.add('is-in');
    }
  }
  window.__rfRevealPass = revealPass;

  function progress() {
    var bar = document.querySelector('.rf-progress');
    var hdr = document.querySelector('.rf-header');
    var y = scrollY || 0;
    if (hdr) { if (y > 24) hdr.classList.add('is-scrolled'); else hdr.classList.remove('is-scrolled'); }
    if (y > 160) HTML.classList.add('rf-scrolled'); else HTML.classList.remove('rf-scrolled');
    if (bar) {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    // عمق الهيرو: حركة خفيفة جدًا
    if (!window.matchMedia || !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var hero = document.querySelector('.hero');
      if (hero && y < 900) {
        var kids = hero.children;
        for (var i = 0; i < kids.length; i++) kids[i].style.transform = 'translate3d(0,' + (y * 0.06) + 'px,0)';
      }
    }
  }

  function reveal() {
    var els = document.querySelectorAll('.card, .section > h2, .hero > *, .toolhead, .notice, .rf-sec');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.02 });
    window.__rfIO = io;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('.rf-header') || el.closest('.rf-footer')) continue;
      el.classList.add('rf-reveal');
      el.style.setProperty('--rf-i', String(i % 6));
      io.observe(el);
    }
  }

  /* ---------- أزرار التنقل: عائمة على الديسكتوب، جوه القائمة على الموبايل ---------- */
  function placeNavBtns() {
    var box = document.querySelector('.navbtns');
    var nav = document.querySelector('.rf-nav');
    var strip = document.querySelector('.nbstrip');
    if (!box) return;
    if (innerWidth <= 900 && nav) {
      if (box.parentNode !== nav) nav.appendChild(box);
    } else if (strip && box.parentNode !== strip) {
      strip.appendChild(box);
    }
  }
  window.__rfPlaceNav = placeNavBtns;

  /* ---------- الأقسام الطويلة ---------- */
  function moreButtons() {
    var secs = document.querySelectorAll('[data-rf-collapse]');
    for (var i = 0; i < secs.length; i++) {
      (function (sec) {
        var grid = sec.querySelector('.grid');
        if (!grid) return;
        var cards = grid.querySelectorAll(':scope > .card');
        var limit = parseInt(sec.getAttribute('data-rf-collapse'), 10) || 10;
        if (cards.length <= limit) return;
        var hidden = cards.length - limit;
        var wrap = document.createElement('div');
        wrap.className = 'rf-more__wrap';
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'rf-more';
        b.setAttribute('aria-expanded', 'false');
        var lbl = document.createElement('span');
        var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
        function paint() {
          var open = sec.getAttribute('data-open') === '1';
          lbl.textContent = open
            ? (EN ? 'Show less' : 'اختصر القائمة')
            : (EN ? 'Show the rest (' + hidden + ')' : 'اعرض الباقي (' + hidden + ')');
        }
        b.appendChild(lbl);
        b.insertAdjacentHTML('beforeend', arrow);
        paint();
        b.addEventListener('click', function () {
          var open = sec.getAttribute('data-open') === '1';
          if (open) sec.removeAttribute('data-open'); else sec.setAttribute('data-open', '1');
          b.setAttribute('aria-expanded', open ? 'false' : 'true');
          paint();
        });
        wrap.appendChild(b);
        grid.parentNode.insertBefore(wrap, grid.nextSibling);
      })(secs[i]);
    }
  }

  /* ---------- التشغيل ---------- */
  function init() {
    HTML.classList.add('rf-js');
    // الحالة المحفوظة
    var savedP = read(LS_P) || DEFAULT_PAL;
    if (PAL_IDS.indexOf(savedP) < 0) savedP = DEFAULT_PAL;
    var savedM = read(LS_M);
    if (!savedM) savedM = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    setPalette(savedP); setMode(savedM);

    var panel = buildPanel();
    if (panel) { setPalette(savedP); setMode(savedM); }

    document.addEventListener('click', function (e) {
      var t = e.target;
      var colorsBtn = t.closest && t.closest('[data-rf-colors-btn]');
      var menuBtn = t.closest && t.closest('[data-rf-menu-btn]');
      var modeBtn = t.closest && t.closest('[data-rf-mode-btn]');
      var resetBtn = t.closest && t.closest('[data-rf-reset]');
      var swatch = t.closest && t.closest('[data-rf-set]');
      var closeBtn = t.closest && t.closest('[data-rf-close]');
      var langBtn = t.closest && t.closest('[data-rf-lang-btn]');
      var installBtn = t.closest && t.closest('[data-rf-install-btn]');
      var shareBtn = t.closest && t.closest('[data-rf-share-btn]');
      var backdrop = t.closest && t.closest('.rf-backdrop');

      if (colorsBtn) {
        e.preventDefault();
        var open = panel && panel.getAttribute('data-open') === '1';
        if (panel) panel.setAttribute('data-open', open ? '0' : '1');
        colorsBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (!open) closeMenu();
        return;
      }
      if (closeBtn) { e.preventDefault(); closePanel(); return; }
      if (swatch) { e.preventDefault(); setPalette(swatch.getAttribute('data-rf-set')); return; }
      if (modeBtn) {
        e.preventDefault();
        var now = HTML.getAttribute('data-rf-mode') === 'dark' ? 'light' : 'dark';
        setMode(now);
        var lbl = document.querySelector('[data-rf-mode-label]');
        if (lbl) lbl.textContent = now === 'dark' ? T.light : T.dark;
        return;
      }
      if (resetBtn) { e.preventDefault(); setPalette(DEFAULT_PAL); setMode('light'); var l2 = document.querySelector('[data-rf-mode-label]'); if (l2) l2.textContent = T.dark; return; }
      if (menuBtn) { e.preventDefault(); closePanel(); toggleMenu(); return; }
      if (langBtn) { e.preventDefault(); location.href = langTarget(); return; }
      if (installBtn) { e.preventDefault(); doInstall(); return; }
      if (shareBtn) {
        e.preventDefault();
        var data = { title: document.title, url: location.href };
        if (navigator.share) { navigator.share(data).catch(function () {}); }
        else if (navigator.clipboard) { navigator.clipboard.writeText(location.href).then(function () { toast(T.copied); }).catch(function () {}); }
        return;
      }
      if (backdrop) { closeMenu(); return; }
      if (!(t.closest && (t.closest('[data-rf-panel]') || t.closest('[data-rf-colors-btn]')))) closePanel();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePanel(); closeMenu(); }
    });

    // تنقّل لوحة المفاتيح جوه اللوحة
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !panel || panel.getAttribute('data-open') !== '1') return;
      var f = panel.querySelectorAll('button');
      if (!f.length) return;
      if (document.activeElement === f[f.length - 1] && !e.shiftKey) { e.preventDefault(); f[0].focus(); }
      if (document.activeElement === f[0] && e.shiftKey) { e.preventDefault(); f[f.length - 1].focus(); }
    });

    window.addEventListener('resize', function () { if (innerWidth >= 1200) closeMenu(); placeNavBtns(); }, { passive: true });
    var _rp = 0;
    addEventListener('scroll', function () { progress(); if (!_rp) { _rp = 1; requestAnimationFrame(function () { _rp = 0; revealPass(); }); } }, { passive: true });
    addEventListener('scroll', revealPass, { passive: true });
    progress();
    reveal();
    revealPass();
    counters();
    setTimeout(revealPass, 900);
    setTimeout(revealPass, 2200);

    // أزرار قديمة كانت في الصفحات: نوصلها بالمنظومة
    ['rfInstall', 'installbtn'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) { b.addEventListener('click', function (e) { e.preventDefault(); doInstall(); }); }
    });
    var sh = document.getElementById('rfShare');
    if (sh) sh.addEventListener('click', function (e) {
      e.preventDefault();
      if (navigator.share) navigator.share({ title: document.title, url: location.href }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { toast(T.copied); }).catch(function () {});
    });

    window.rfToast = toast;
    moreButtons();
    placeNavBtns();
    setTimeout(placeNavBtns, 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

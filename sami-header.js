/* © سامي صالح — هيدر موحّد v1
   مكوّن واحد لكل المواقع: يمين = أيقونة الموقع ٤٠×٤٠ + اسمه · شمال = ٣ أزرار أيقونات (الألوان، اللغات، تثبيت التطبيق).
   مفيش أي عنصر عائم. زرار الألوان بيفتح لوحة sami-colors.js.
   سمات: data-site · data-name · data-icon · data-lang (رابط صفحة اللغات) · data-install (رابط/ملف التطبيق) */
(function () {
  'use strict';
  if (window.__samiHeader) return;
  window.__samiHeader = 1;
  var me = document.currentScript || document.querySelector('script[src*="sami-header.js"]');
  var CFG = window.SAMI_HEADER || {};
  function at(k) {
    var v = (me && me.getAttribute(k)) || '';
    if (!v && CFG[k.replace('data-','')]) v = CFG[k.replace('data-','')];
    return v;
  }
  var SITE = at('data-site') || (location.hostname.split('.')[0] || 'site');
  var ICON = at('data-icon') || ('/brand/' + SITE + '-v1/icon-192.png');
  var NAME = at('data-name') || '';
  var LANG = at('data-lang');
  var INSTALL = at('data-install');
  (function () {
    var ls = at('data-langs');
    /* ٢٦ ديسمبر ٢٠٢٦: لينك اللغة بيتحسب من المسار الحالي — ممنوع /en/ مرتين */
    window.__samiLangTarget = function () {
      var p = location.pathname;
      if (/\/en(\/index\.html)?\/?$/.test(p)) return p.replace(/\/en(\/index\.html)?\/?$/, '/') || '/';
      if (/\/index\.html$/.test(p)) p = p.replace(/\/index\.html$/, '/');
      return p.replace(/\/*$/, '/') + 'en/';
    };
    if (!LANG && ls) {
      var parts = ls.split(',');
      for (var i = 0; i < parts.length; i++) {
        var f = parts[i].split(':');
        if (f.length >= 3 && f[0].trim() !== 'ar') { LANG = window.__samiLangTarget(); break; }
      }
    }
  })();
  var HIDE = at('data-hide');
  var MOUNT = at('data-mount');
  var INFO = { install: '', lang: '', colors: '', header: '' };

  var CSS = ''
    + '.sh-tools{display:inline-flex;flex-direction:row;align-items:center;gap:8px;direction:rtl;flex:0 0 auto;margin:0 0 0 6px;padding:0;list-style:none}'
    + '.sh-tools>*{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;'
    + 'border-radius:12px!important;border:1px solid rgba(255,255,255,.42)!important;background:rgba(255,255,255,.16)!important;color:#fff!important;padding:0!important;margin:0!important;cursor:pointer!important;'
    + 'box-shadow:none!important;text-decoration:none!important;line-height:1!important}'
    + '.sh-tools>*:hover,.sh-tools>*:focus-visible{background:rgba(255,255,255,.3)!important}'
    + '#accessibility-slot{display:inline-flex!important;align-items:center!important;justify-content:center!important}'
    + '#accessibility-slot sami-a11y{display:inline-flex!important;position:static!important;inset:auto!important;z-index:auto!important;color:inherit!important}'
    + '.sh-tools svg{width:22px!important;height:22px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.9!important;stroke-linecap:round!important;stroke-linejoin:round!important}'
    + '.sh-tools svg *{fill:none!important;stroke:currentColor!important}'
    + '.sh-brand{display:inline-flex!important;align-items:center!important;gap:10px!important;min-width:0!important;flex:0 0 auto!important}'
    + '.sh-brand img{width:40px!important;height:40px!important;min-width:40px!important;border-radius:10px!important;object-fit:cover!important;display:block!important;border:1px solid rgba(255,255,255,.5)!important;background:#fff!important}'
    + '.sh-brand b{font-size:21px!important;font-weight:800!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'
    + '@media(max-width:600px){.sh-brand b{font-size:17px!important}.sh-tools>*{width:44px!important;height:44px!important}}'
    + '.sh-toast{position:fixed;z-index:2147483602;inset-inline-start:50%;transform:translateX(-50%);bottom:24px;background:#14202b;color:#fff;padding:12px 18px;border-radius:12px;font-size:15px;line-height:1.6;max-width:calc(100vw - 32px);box-shadow:0 8px 26px rgba(0,0,0,.35);direction:rtl;text-align:right}'
    + '.sh-toast[hidden]{display:none}'
    + '.sami-hdr-own{position:sticky;top:0;z-index:900}'
    + 'html,body{overflow-x:clip!important}';
  var CSS2 = ''
    + 'html{--sh-icon:url("' + ICON + '")}'
    + 'background-image:var(--sh-icon)!important;background-size:26px 26px!important;background-repeat:no-repeat!important;'
    + 'background-position:center!important;border-radius:10px!important}'
    + '#themebtn{background-image:url(%27data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23142a3a%27 stroke-width=%271.7%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.1-.8-1.7-.8-2.6 0-.8.6-1.5 1.5-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z%27/%3E%3Ccircle cx=%278.2%27 cy=%2710.2%27 r=%271.15%27 fill=%27%23142a3a%27 stroke=%27none%27/%3E%3Ccircle cx=%2712%27 cy=%277.6%27 r=%271.15%27 fill=%27%23142a3a%27 stroke=%27none%27/%3E%3Ccircle cx=%2715.8%27 cy=%2710.2%27 r=%271.15%27 fill=%27%23142a3a%27 stroke=%27none%27/%3E%3C/svg%3E%27)!important;background-size:24px 24px!important;background-repeat:no-repeat!important;'
    + 'background-position:center!important;border-radius:10px!important}'
    + '#stdColors{display:none!important}'
    + '.stdhdr-left{display:flex!important;align-items:center;gap:8px}'
    + '.stdhdr-left #stdInstall{order:3}'
    + '.stdhdr-left .sh-lang-link{order:2}'
    + '.stdhdr-left #themebtn{order:1}'
    + '#stdBar,#stdThumb{display:none!important}'
    + '.si-fab{position:fixed!important;bottom:16px!important;top:auto!important;left:12px!important;right:auto!important;'
    + 'width:48px!important;height:48px!important;min-width:48px!important;border-radius:50%!important}'
    + 'body{padding-bottom:72px!important}'
    + '@media(max-width:768px){body{padding-bottom:80px!important}}';
  var st = document.createElement('style'); st.id = 'sami-header-css'; st.textContent = CSS + CSS2;
  (document.head || document.documentElement).appendChild(st);

  var IC = {
    colors: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="9.6" r="1.25"/><circle cx="15" cy="9.6" r="1.25"/><circle cx="9.6" cy="15" r="1.25"/><circle cx="14.6" cy="15" r="1.25"/></svg>',
    lang: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg>',
    install: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11"/><path d="M8 11l4 4 4-4"/><path d="M4.5 18.5h15"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.4 8.4 0 1 0 20 14.2z"/></svg>'
  };

  function pickHeader() {
    var sels = ['header .wrap', 'header.site > .wrap', '.site-header .wrap', 'header.topbar .wrap', 'header .bar', 'header.site', '.site-header', 'header'];
    for (var i = 0; i < sels.length; i++) {
      var el = document.querySelector(sels[i]);
      if (el) return el;
    }
    return null;
  }

  function ensureBrand(host) {
    var b = host.querySelector('.sh-brand');
    if (b) return b;
    var old = host.querySelector('.brand') || host.querySelector('h1');
    b = document.createElement('div'); b.className = 'sh-brand';
    var img = document.createElement('span'); img.className = 'sh-ico';
    var nm = NAME;
    if (!nm) {
      var h = host.querySelector('h1, .brand h1, .brand h2');
      nm = (h && h.textContent.trim()) || document.title || SITE;
    }
    var t = document.createElement('b'); t.textContent = nm;
    b.appendChild(t);
    if (old && old !== host) {
      if (old.classList && old.classList.contains('brand')) {
        old.insertBefore(b, old.firstChild);
        (function () { var kids = old.childNodes; for (var i = kids.length - 1; i >= 0; i--) { var n = kids[i]; if (n.nodeType === 3 && n.textContent.trim()) old.removeChild(n); } })();
        var inner = old.querySelector('img');
        if (inner) inner.style.display = 'none';
        return b;
      }
      old.parentNode.insertBefore(b, old);
      old.style.display = 'none';
      INFO.header = 'replaced';
      return b;
    }
    host.insertBefore(b, host.firstChild);
    return b;
  }

  function toast(msg) {
    var t = document.querySelector('.sh-toast');
    if (!t) { t = document.createElement('div'); t.className = 'sh-toast'; t.hidden = true; document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false;
    clearTimeout(t.__tm); t.__tm = setTimeout(function () { t.hidden = true; }, 6000);
  }

  function hasManifest() { return !!document.querySelector('link[rel="manifest"]'); }

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; });

  function build() {
    var host = pickHeader();
    if (!host) { INFO.header = 'none'; return; }
    ensureBrand(host);

    var tools = document.createElement('div');
    tools.className = 'sh-tools';

    /* لوحة الأدوات (حجم الخط والتباين): زرار رابع في نفس الصف، واللوحة بتتركّب على السلوت */
    var a11ySlot = document.createElement('span');
    a11ySlot.id = 'accessibility-slot';
    a11ySlot.className = 'a11y-slot';
    tools.appendChild(a11ySlot);
    setTimeout(function () {
      if (document.querySelector('sami-a11y') || document.querySelector('script[data-a11y]')) return;
      var a11yS = document.createElement('script');
      a11yS.src = '/rawafed/sami-a11y.js?v=20261226a11y3';
      a11yS.defer = true;
      a11yS.setAttribute('data-mount', 'accessibility-slot');
      a11yS.setAttribute('data-a11y', '1');
      (document.body || document.head).appendChild(a11yS);
    }, 0);

    // ١) الألوان
    var existing = null;
    try { if (MOUNT) existing = document.querySelector(MOUNT); } catch (e) { existing = null; }
    if (!existing) {
    var cbtn = document.createElement('button');
    cbtn.type = 'button'; cbtn.setAttribute('data-sami-colors', '1');
    cbtn.setAttribute('aria-label', 'لون الموقع والوضع الليلي'); cbtn.title = 'الألوان';
    var cimg = document.createElement('img');
    cimg.src = ICON; cimg.alt = ''; cimg.width = 22; cimg.height = 22;
    cimg.setAttribute('style', 'display:block;width:22px;height:22px;border-radius:50%;object-fit:cover');
    cbtn.appendChild(cimg);
    cbtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (window.SamiColors) window.SamiColors.toggle();
    });
    INFO.colors = window.SamiColors ? 'ok' : 'no-colors-js';
    tools.appendChild(cbtn);
    } else {
      existing.innerHTML = '';
      var ximg = document.createElement('img');
      ximg.src = ICON; ximg.alt = ''; ximg.width = 22; ximg.height = 22;
      ximg.setAttribute('style','display:block;width:22px;height:22px;border-radius:50%;object-fit:cover');
      existing.appendChild(ximg);
      existing.setAttribute('aria-label', 'لون الموقع والوضع الليلي');
      existing.title = 'الألوان';
      tools.appendChild(existing);
      INFO.colors = 'mounted';
    }

    // ٢) اللغات
    if (LANG && LANG !== 'existing') {
      var l = document.createElement('a');
      l.href = (window.__samiLangTarget && LANG !== 'existing') ? window.__samiLangTarget() : LANG;
      l.addEventListener('click', function (ev) {
        if (!window.__samiLangTarget) return;
        var t = window.__samiLangTarget();
        if (t && t !== l.getAttribute('href')) { ev.preventDefault(); location.href = t; }
      });
      l.setAttribute('aria-label', 'اللغات'); l.title = 'اللغات'; l.innerHTML = IC.lang;
      tools.appendChild(l); INFO.lang = LANG;
    } else { INFO.lang = 'none'; }

    // ٣) تثبيت التطبيق
    var canInstall = (hasManifest() || !!INSTALL) && INSTALL !== 'existing';
    if (canInstall) {
      var ib = document.createElement('button');
      ib.type = 'button'; ib.setAttribute('aria-label', 'تثبيت التطبيق'); ib.title = 'تثبيت التطبيق'; ib.innerHTML = IC.install;
      ib.addEventListener('click', function (e) {
        e.stopPropagation();
        if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; return; }
        if (INSTALL) { location.href = INSTALL; return; }
        toast('لتثبيت التطبيق: من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».');
      });
      tools.appendChild(ib);
      INFO.install = deferredPrompt ? 'prompt-ready' : (INSTALL ? 'link' : 'manifest');
    } else { INFO.install = INSTALL === 'existing' ? 'existing' : 'no-manifest'; }

    (function () {
      if (document.getElementById('shModeBtn')) return;
      var modeBtn = document.createElement('button');
      modeBtn.type = 'button'; modeBtn.id = 'shModeBtn';
      function cur() { try { return localStorage.getItem('sami.mode') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
      function paintMode() {
        var d = cur() === 'dark';
        modeBtn.innerHTML = d ? IC.sun : IC.moon;
        modeBtn.setAttribute('aria-label', d ? 'الوضع النهاري' : 'الوضع الليلي');
        modeBtn.title = d ? 'نهاري' : 'ليلي';
      }
      modeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var nv = cur() === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('sami.mode', nv); } catch (err) {}
        document.documentElement.setAttribute('data-mode', nv);
        try { document.dispatchEvent(new CustomEvent('sami:mode')); } catch (err) {}
        paintMode();
      });
      paintMode();
      tools.appendChild(modeBtn);
    })();

    // ترتيب RTL: الألوان أقصى الشمال = آخر عنصر
    var order = [];
    for (var ci = tools.children.length - 1; ci >= 0; ci--) order.push(tools.children[ci]);
    tools.innerHTML = '';
    order.sort(function (a, b) {
      function rank(e) {
        if (e.hasAttribute('data-sami-colors')) return 3;
        if (e.tagName === 'A') return 2;
        return 1;
      }
      return rank(a) - rank(b);
    });
    order.sort(function (a, b) {
      function rank(e) {
        if (e.hasAttribute('data-sami-colors') || e.id === 'stdColors') return 3;
        if (e.tagName === 'A') return 2;
        return 1;
      }
      return rank(a) - rank(b);
    });
    for (var oi = 0; oi < order.length; oi++) tools.appendChild(order[oi]);
    var leftCluster = host.querySelector('.stdhdr-left, .tools, .hdr-left');
    (leftCluster || host).appendChild(tools);
    paintIcons();
    var langs = document.querySelectorAll('sami-lang,.sami-lang-btn,#samiLang,#samiLangBtn');
    for (var li = 0; li < langs.length; li++) { if (langs[li].parentNode) langs[li].parentNode.removeChild(langs[li]); }
    if (HIDE) {
      HIDE.split(',').forEach(function (id) {
        var el = document.getElementById(id.trim());
        if (el) el.style.display = 'none';
      });
    }
    document.documentElement.setAttribute('data-sami-header', '1');
  }

  function paintIcons() {
    var h = document.querySelector('header') || document.querySelector('.topbar');
    if (!h) return;
    // ١) أيقونة الموقع ٤٠×٤٠ جنب الاسم
    if (!h.querySelector('.sami-brand-ico')) {
      var brand = h.querySelector('.sh-brand b, .brand h1, .brand, h1, .site-name');
      if (brand) {
        var img = document.createElement('img');
        img.src = ICON; img.className = 'sami-brand-ico'; img.width = 40; img.height = 40; img.alt = '';
        img.style.cssText = 'width:40px;height:40px;border-radius:10px;object-fit:cover;margin-inline-end:8px;display:inline-block;vertical-align:middle';
        if (brand.parentNode) {
          /* ٢٦ ديسمبر ٢٠٢٦: صورة البراند كانت شكلها زرار ومش بتعمل حاجة — بقت لينك للرئيسية */
          var bl = document.createElement('a');
          /* جذر الموقع الحقيقي = أول جزء من المسار (روافد على /rawafed/، مِعراج على /miraj/) */
          var SEG0 = (location.pathname.split('/')[1] || '');
          bl.href = SEG0 ? '/' + SEG0 + '/' : '/';
          bl.setAttribute('aria-label', 'الرئيسية');
          bl.style.cssText = 'display:inline-flex;align-items:center;text-decoration:none;flex:0 0 auto';
          bl.appendChild(img);
          brand.parentNode.insertBefore(bl, brand);
        }
      }
    }
    // ٢) زر الألوان: أيقونة لوحة ألوان SVG حقيقية (كان بيحط أيقونة الموقع فبتطلع مربع غامق برمز غريب)
    var cb = h.querySelector('[data-sami-colors], #stdColors, #colorBtn');
    if (cb) {
      if (!cb.querySelector('svg.sami-pal-ico')) {
        cb.innerHTML = '';
        /* أيقونة البالِت بالأربع ألوان الفعلية للثيم (٢٦ ديسمبر ٢٠٢٦ — موافقة سامي) */
        var NS = 'http://www.w3.org/2000/svg';
        var pal = document.createElementNS(NS, 'svg');
        pal.setAttribute('class', 'sami-pal-ico');
        pal.setAttribute('viewBox', '0 0 24 24');
        pal.setAttribute('width', '24'); pal.setAttribute('height', '24');
        pal.setAttribute('aria-hidden', 'true'); pal.setAttribute('focusable', 'false');
        pal.setAttribute('style', 'display:block;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round');
        var ring = document.createElementNS(NS, 'circle');
        ring.setAttribute('cx', '12'); ring.setAttribute('cy', '12'); ring.setAttribute('r', '8.4');
        pal.appendChild(ring);
        var PALC = ['#8a5a30', '#b3893f', '#0b5a46', '#17607e'];
        var PALP = [[8.6, 8.6], [15.4, 8.6], [8.6, 15.4], [15.4, 15.4]];
        for (var pi = 0; pi < 4; pi++) {
          var d = document.createElementNS(NS, 'circle');
          d.setAttribute('cx', PALP[pi][0]); d.setAttribute('cy', PALP[pi][1]); d.setAttribute('r', '1.85');
          d.setAttribute('fill', PALC[pi]); d.setAttribute('stroke', 'none');
          pal.appendChild(d);
        }
        cb.appendChild(pal);
        cb.setAttribute('aria-label', 'لون الموقع');
        cb.setAttribute('title', 'الألوان');
      }
    }
    // ٢ب) نفس الأيقونة على زر القمر (#themebtn) — inline عشان يتغلب على أي !important في الموقع
    var tb = h.querySelector('#themebtn, .themebtn');
    if (tb) {
      tb.style.setProperty('background-image', 'url("' + ICON + '")', 'important');
      tb.style.setProperty('background-size', '26px 26px', 'important');
      tb.style.setProperty('background-repeat', 'no-repeat', 'important');
      tb.style.setProperty('background-position', 'center', 'important');
      tb.style.setProperty('border-radius', '10px', 'important');
      tb.setAttribute('data-sami-colors', '1');
      if (!tb.getAttribute('data-sami-wired')) {
        tb.setAttribute('data-sami-wired', '1');
        tb.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          var pn = document.querySelector('.sc-panel');
          if (pn) { pn.hidden = !pn.hidden; }
          else if (window.SamiColors) window.SamiColors.toggle();
        }, true);
      }
      var kids = tb.children;
      for (var ki = 0; ki < kids.length; ki++) kids[ki].style.setProperty('opacity', '0', 'important');
    }
    // ٢د) ترتيب الأزرار من الشمال: الألوان · اللغات · تثبيت  (RTL: الأعلى order = الأيسر)
    var cbEl = h.querySelector('#stdColors, [data-sami-colors]');
    if (cbEl) {
      var par = cbEl.parentNode;
      if (par && par.style) par.style.display = 'flex';
      cbEl.style.setProperty('order', '3', 'important');
      var langEl = h.querySelector('.sh-lang-link');
      if (langEl && cbEl.parentNode !== langEl.parentNode) {
        langEl.parentNode.insertBefore(cbEl, langEl.nextSibling);
      }
      if (langEl) langEl.style.setProperty('order', '2', 'important');
      var insEl = h.querySelector('#stdInstall');
      if (insEl) insEl.style.setProperty('order', '1', 'important');
    }
    // ٢ج) منع تكرار اسم الموقع: لو المكوّن حاطط براند، اخفي اسم الموقع الأصلي
    var brandBox = h.querySelector('.sh-brand');
    var siteName = h.querySelector('.stdhdr-name, .site-name');
    if (brandBox && siteName) siteName.style.display = 'none';
    // ٣) شيل أزرار الوضع الليلي والمشاركة من الهيدر (الليل والنهار جوه البانل)
    var btns = h.querySelectorAll('button,a');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.hasAttribute('data-sami-colors') || b.classList.contains('sami-brand-ico')) continue;
      var lab = (b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('title') || '');
      if (/الوضع الليلي|النهاري|الليلي|مشاركة|المفضلة|فهرس/.test(lab)) b.style.display = 'none';
      if (b.id === 'themebtn' || (b.className && String(b.className).indexOf('themebtn') > -1)) b.style.display = 'none';
    }
  }
  function boot() {
    build();
    paintIcons();
    setTimeout(paintIcons, 800);
    setTimeout(paintIcons, 2000);
    try { new MutationObserver(paintIcons).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.__samiHeaderInfo = INFO;
})();

/* سامي — أيقونات الهيدر الموحّدة: تحميل التطبيق + اللغات (كرة أرضية) + قايمة لغات منبثقة. */
(function () {
  if (window.__samiHead) return;
  window.__samiHead = 1;
  var me = document.currentScript || document.querySelector('script[src*="sami-header.js"]');
  var APK = (me && me.getAttribute('data-apk')) || '';
  var SITE = (me && me.getAttribute('data-site')) || 'site';
  var HIDE = (me && me.getAttribute('data-hide')) || '';
  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  var T = {
    ar: ['تحميل التطبيق', 'اللغة', 'اختر اللغة'], en: ['Download app', 'Language', 'Choose language'],
    fr: ["Télécharger l'app", 'Langue', 'Choisir la langue'], es: ['Descargar app', 'Idioma', 'Elegir idioma'],
    de: ['App laden', 'Sprache', 'Sprache wählen'], tr: ['Uygulamayı indir', 'Dil', 'Dil seç'],
    ur: ['ایپ ڈاؤن لوڈ', 'زبان', 'زبان منتخب کریں'], id: ['Unduh app', 'Bahasa', 'Pilih bahasa'],
    ru: ['Скачать', 'Язык', 'Выбрать язык']
  }[lang] || ['تحميل التطبيق', 'اللغة', 'اختر اللغة'];

  var CSS = ''
    + '.sami-headbar{position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:8px;z-index:2147482500;'
    + 'display:flex;flex-direction:row;gap:8px;align-items:center;direction:ltr}'
    + '.sami-headbar .sami-hb-a11y{font-weight:800;font-size:15px;line-height:1;letter-spacing:0;font-family:inherit}'
    + '.sami-headbar a,.sami-headbar button{width:46px;height:46px;min-width:46px;display:flex;align-items:center;'
    + 'justify-content:center;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(12,20,30,.82);'
    + 'color:#fff;cursor:pointer;padding:0;box-shadow:0 3px 12px rgba(0,0,0,.28);backdrop-filter:blur(6px);'
    + '-webkit-backdrop-filter:blur(6px);text-decoration:none;line-height:0}'
    + '.sami-headbar a:active,.sami-headbar button:active{transform:scale(.96)}'
    + '.sami-headbar.inline{position:static!important;top:auto!important;left:auto!important;inset:auto!important;display:inline-flex;flex-direction:row;gap:6px;align-items:center;direction:ltr;margin:0 6px;vertical-align:middle;z-index:auto}'
    + '.sami-headbar.inline a,.sami-headbar.inline button{width:36px;height:36px;min-width:36px;border-radius:50%;border:0;background:transparent;color:inherit;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}'
    + '.sami-headbar.inline a:active,.sami-headbar.inline button:active{transform:scale(.94)}'
    + '.sami-headbar svg{width:26px;height:26px;display:block}'
    + '.sami-headbar .sami-headbar-apk{background:#16a34a;border-color:rgba(255,255,255,.4)}'
    + '.sami-langmenu{position:fixed;top:calc(env(safe-area-inset-top,0px) + 62px);left:8px;z-index:2147482600;'
    + 'min-width:190px;max-height:64vh;overflow-y:auto;background:#0f1622;color:#fff;border:1px solid rgba(255,255,255,.18);'
    + 'border-radius:16px;padding:8px;box-shadow:0 10px 30px rgba(0,0,0,.4);display:none}'
    + '.sami-langmenu.on{display:block}'
    + '.sami-langmenu .t{font-size:13px;opacity:.7;padding:4px 10px 8px}'
    + '.sami-langmenu a{display:block;padding:11px 12px;border-radius:10px;color:#fff;text-decoration:none;'
    + 'font-size:16px;line-height:1.5}'
    + '.sami-langmenu a:hover,.sami-langmenu a.cur{background:rgba(255,255,255,.12)}'
    + '.sami-langmenu a.cur{font-weight:700}'
    + '@media print{.sami-headbar,.sami-langmenu{display:none}}';

  var APK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2.2" width="11" height="19.6" rx="2.6"/><path d="M12 7.5v6.2"/><path d="M9.4 11.2 12 13.8l2.6-2.6"/><path d="M10 19.2h4"/></svg>';
  var GLOBE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:26px;height:26px;display:block;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><circle cx="12" cy="12" r="8.9" style="fill:none;stroke:currentColor"/><path d="M3.1 12h17.8" style="fill:none;stroke:currentColor"/><ellipse cx="12" cy="12" rx="4" ry="8.9" style="fill:none;stroke:currentColor"/><path d="M5.3 7.3c1.85 1 4.15 1.5 6.7 1.5s4.85-.5 6.7-1.5" style="fill:none;stroke:currentColor"/><path d="M5.3 16.7c1.85-1 4.15-1.5 6.7-1.5s4.85.5 6.7 1.5" style="fill:none;stroke:currentColor"/></svg>';

  var FALLBACK = (me && me.getAttribute('data-langs')) || '';

  function collect() {
    var seen = {}, out = [];
    var as = document.querySelectorAll('a[hreflang]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      var code = (a.getAttribute('hreflang') || '').toLowerCase();
      if (!code || seen[code]) continue;
      var txt = (a.textContent || '').replace(/\s+/g, ' ').trim() || code.toUpperCase();
      if (txt.length > 24) txt = code.toUpperCase();
      seen[code] = 1;
      out.push({ code: code, label: txt, href: a.getAttribute('href'), cur: a.getAttribute('aria-current') === 'true' || /(^|\s)cur(\s|$)/.test(a.className || '') });
    }
    if (!out.length && FALLBACK) {
      FALLBACK.split(',').forEach(function (row) {
        var p = row.split(':');
        if (p.length < 3) return;
        out.push({ code: p[0], label: p[1], href: p[2], cur: p[0] === lang });
      });
    }
    return out;
  }

  function toggle(menu) {
    menu.classList.toggle('on');
  }

  function build() {
    if (document.querySelector('.sami-headbar')) return;
    var st = document.createElement('style');
    st.id = 'sami-head-css';
    st.textContent = CSS + ((me && me.getAttribute('data-css')) || '');
    (document.head || document.documentElement).appendChild(st);

    if (HIDE) {
      var hs = HIDE.split(',');
      hs.forEach(function (sel) {
        sel = sel.trim();
        if (!sel) return;
        try {
          document.querySelectorAll(sel).forEach(function (el) {
            if (el.closest && el.closest('.sami-headbar')) return;
            el.style.setProperty('display', 'none', 'important');
          });
        } catch (e) {}
      });
    }

    var a11y = null;
    try {
      var cand = document.querySelectorAll('sami-a11y,[id*="a11y"],[class*="a11y"]');
      for (var ai = 0; ai < cand.length; ai++) {
        var ar = cand[ai].getBoundingClientRect();
        if (ar.width > 20 && ar.height > 20 && ar.top < 80) { a11y = cand[ai]; break; }
      }
    } catch (e) {}
    var bar = document.createElement('div');
    bar.className = 'sami-headbar';
    if (a11y) bar.style.left = '64px';
    var BARPOS = (me && me.getAttribute('data-bar')) || '';
    if (BARPOS) {
      var pp = BARPOS.split(',');
      if (pp[0]) bar.style.left = pp[0].trim() + 'px';
      if (pp[1]) bar.style.top = 'calc(env(safe-area-inset-top,0px) + ' + pp[1].trim() + 'px)';
    }
    /* أداة الوصول: زر واضح في الهيدر، ومفيش زر عايم فوق المحتوى */
    function a11yToggle() {
      var h = document.querySelector('sami-a11y');
      var t = h && h.shadowRoot && h.shadowRoot.getElementById('toggle');
      return t || null;
    }
    function dockA11y() {
      var n = 0;
      (function tick() {
        var t = a11yToggle();
        if (t) { try { t.style.setProperty('display', 'none', 'important'); } catch (e) {} return; }
        if (n++ < 25) setTimeout(tick, 150);
      })();
    }
    function openA11y() {
      var t = a11yToggle();
      if (t) { t.click(); return; }
      setTimeout(openA11y, 200);
    }
    bar.setAttribute('role', 'group');
    var apkHtml = APK
      ? '<a class="sami-headbar-apk" href="' + APK + '" download rel="noopener" aria-label="' + T[0] + '" title="' + T[0] + '">' + APK_ICON + '</a>'
      : '';
    var GLOBE = !(me && me.getAttribute('data-globe') === '0');
    /* صف أيقونات الهيدر الحقيقي: بنحط الأزرار جوّه الهيدر، مفيش شريط عايم فوق المحتوى */
    var hdr = document.querySelector('header');
    var siteHasApk = !!(hdr && hdr.querySelector('[data-install],a[download][href*=".apk"],a[href*=".apk"]'));
    var siteHasLang = !!(hdr && hdr.querySelector('[data-lang-btn],[data-lang],[aria-label*="لغ"]'));
    /* لو الموقع بيخفي أزراره بـdata-hide، لازم إحنا نعرضها دايمًا */
    var forceOwn = !!HIDE;
    var showApk = !!APK && (!siteHasApk || forceOwn);
    var showLang = GLOBE && (!siteHasLang || forceOwn);
    var apkOnly = showApk
      ? '<a class="sami-headbar-apk" href="' + APK + '" download rel="noopener" aria-label="' + T[0] + '" title="' + T[0] + '">' + APK_ICON + '</a>'
      : '';
    var A11Y_BTN = '<button type="button" class="sami-hb-a11y" aria-label="حجم الخط والتباين" title="حجم الخط والتباين">أ+</button>';
    bar.innerHTML = (showLang ? '<button type="button" class="sami-headbar-lang" aria-label="' + T[1] + '" title="' + T[1] + '">' + GLOBE_ICON + '</button>' : '') + apkOnly + A11Y_BTN;
    var host = null, anchor = null;
    if (hdr) {
      /* نفس صف الهيدر: أول حاوية داخلية فيه، ونحط الأزرار في آخرها */
      host = hdr.querySelector('.header-in,.top-in,.bar,.row,.hdr .row') || hdr.firstElementChild || hdr;
      anchor = null;
    }
    if (host && (bar.innerHTML || true)) {
      bar.className = 'sami-headbar inline';
      host.appendChild(bar);
      var ab = bar.querySelector('.sami-hb-a11y');
      if (ab) ab.addEventListener('click', openA11y);
      dockA11y();
      var settle = function () {
        var h = document.querySelector('header');
        if (!h) return;
        var host2 = h.querySelector('.header-in,.top-in,.bar,.row,div[class*="max-w-"]') || h.firstElementChild || h;
        if (bar.parentElement !== host2) host2.appendChild(bar);
        try { dockA11y(); } catch (e) {}
      };
      setTimeout(settle, 200); setTimeout(settle, 900); setTimeout(settle, 2000);
      window.addEventListener('load', settle);
      try { new MutationObserver(function () { settle(); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
    } else {
      bar.innerHTML = apkHtml + (GLOBE ? '<button type="button" class="sami-headbar-lang" aria-label="' + T[1] + '" title="' + T[1] + '">' + GLOBE_ICON + '</button>' : '');
      (document.body || document.documentElement).appendChild(bar);
    }

    /* تيليجرام: زر في الهيدر لو الصفحة مرّرت data-tg */
    var TGURL = (me && me.getAttribute('data-tg')) || '';
    if (TGURL && !bar.querySelector('.sami-headbar-tg')) {
      var tga = document.createElement('a');
      tga.className = 'sami-headbar-tg';
      tga.href = TGURL;
      tga.target = '_blank';
      tga.rel = 'noopener noreferrer';
      var tgl = (document.documentElement.lang || 'ar').slice(0, 2) === 'en' ? 'Telegram' : 'تليجرام';
      tga.setAttribute('aria-label', tgl);
      tga.title = tgl;
      tga.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:26px;height:26px;display:block"><path fill="currentColor" d="' + 'M9.04 15.51l-.38 5.36c.54 0 .78-.23 1.06-.51l2.55-2.44 5.29 3.87c.97.54 1.66.26 1.92-.9l3.48-16.29c.31-1.44-.52-2-1.47-1.65L1.9 9.98c-1.4.55-1.38 1.33-.24 1.68l4.83 1.51L17.7 5.6c.53-.35 1.01-.16.61.19l-9.27 8.72z' + '"/></svg>';
      bar.appendChild(tga);
    }

    var menu = document.createElement('div');
    menu.className = 'sami-langmenu';
    if (BARPOS) {
      var q = BARPOS.split(',');
      if (q[0]) menu.style.left = q[0].trim() + 'px';
      if (q[1]) menu.style.top = 'calc(env(safe-area-inset-top,0px) + ' + (Number(q[1].trim()) + 54) + 'px)';
    }
    menu.setAttribute('role', 'menu');
    (document.body || document.documentElement).appendChild(menu);

    var lb = bar.querySelector('.sami-headbar-lang');
    if (!lb) {
      var apk0 = bar.querySelector('.sami-headbar-apk');
      if (apk0) apk0.addEventListener('click', function () {
        try { fetch('https://sami-stats.samisaleh875.workers.dev/dl?site=' + SITE + '&f=' + encodeURIComponent(APK.split('/').pop()), { method: 'POST', keepalive: true }); } catch (e) {}
      });
      return;
    }
    var LCLICK = (me && me.getAttribute('data-langclick')) || '';
    lb.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (LCLICK) {
        var t = null;
        try { t = document.querySelector(LCLICK); } catch (e) {}
        if (t && t.tagName === 'SELECT') {
          var h2 = '<div class="t">' + T[2] + '</div>';
          for (var oi = 0; oi < t.options.length; oi++) {
            var o = t.options[oi];
            h2 += '<a role="menuitem" href="#" data-ix="' + oi + '"' + (o.value === t.value ? ' class="cur"' : '') + '>' + ((o.textContent || o.value).trim()) + '</a>';
          }
          menu.innerHTML = h2;
          menu.querySelectorAll('a[data-ix]').forEach(function (a) {
            a.addEventListener('click', function (ev2) {
              ev2.preventDefault();
              var o2 = t.options[Number(a.getAttribute('data-ix'))];
              if (!o2) return;
              t.value = o2.value;
              t.dispatchEvent(new Event('change', { bubbles: true }));
              menu.classList.remove('on');
            });
          });
          toggle(menu);
          return;
        }
        if (t) { t.click(); return; }
      }
      var items = collect();
      if (!items.length) { location.href = '/'; return; }
      var html = '<div class="t">' + T[2] + '</div>';
      items.forEach(function (it) {
        html += '<a role="menuitem" href="' + it.href + '"' + (it.cur ? ' class="cur" aria-current="true"' : '') + '>' + it.label + '</a>';
      });
      menu.innerHTML = html;
      toggle(menu);
    });
    document.addEventListener('click', function (ev) {
      if (!menu.contains(ev.target) && !bar.contains(ev.target)) menu.classList.remove('on');
    });


    var apk = bar.querySelector('.sami-headbar-apk');
    if (apk) apk.addEventListener('click', function () {
      try { fetch('https://sami-stats.samisaleh875.workers.dev/dl?site=' + SITE + '&f=' + encodeURIComponent(APK.split('/').pop()), { method: 'POST', keepalive: true }); } catch (e) {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  function rehide() {
    if (!HIDE) return;
    HIDE.split(',').forEach(function (sel) {
      sel = sel.trim(); if (!sel) return;
      try { document.querySelectorAll(sel).forEach(function (el) { el.style.setProperty('display', 'none', 'important'); }); } catch (e) {}
    });
  }
  [600, 1500, 3000, 6000, 10000].forEach(function (t) { setTimeout(rehide, t); });
  try {
    new MutationObserver(function () { rehide(); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
})();
/* sami-hb-inflow: الأزرار العايمة تدخل في التخطيط تحت الهيدر */

(function(){
  try{
    var st=document.createElement('style'); st.id='sami-hb-inflow-css';
    st.textContent='.sami-headbar{position:static!important;top:auto!important;left:auto!important;'
      +'margin:8px 10px 4px!important;justify-content:flex-start!important;flex-wrap:wrap!important}'
      +'.sami-headbar+.sami-langmenu{position:static!important;margin:0 10px 8px!important;max-width:none!important}';
    (document.head||document.documentElement).appendChild(st);
    function place(){
      var bar=document.querySelector('.sami-headbar');
      if(!bar||bar.dataset.inflow==='1') return;
      var hdr=document.querySelector('header,.top,.site-header,.hdr,.headbar');
      if(!hdr) return;
      hdr.insertAdjacentElement('afterend', bar);
      bar.dataset.inflow='1';
      var lm=document.querySelector('.sami-langmenu');
      if(lm){ bar.insertAdjacentElement('afterend', lm); }
    }
    place(); setTimeout(place,500); setTimeout(place,1500); setTimeout(place,3500);
    window.addEventListener('load',place);
  }catch(e){}
})();

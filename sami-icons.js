/* © روافد ٢٠٢٦ — إشراف: سامي صالح — طقم الأيقونات الموحّد v1. ملف واحد لكل المواقع. لا طلبات شبكة. */
(function () {
  'use strict';
  if (window.__samiIcons) return; window.__samiIcons = 1;

  var ROOT = document.documentElement;
  var CSS = 'si', CLS = 'si-btn';
  var P = {
    back:     'M15 5l-7 7 7 7',
    forward:  'M9 5l7 7-7 7',
    up:       'M12 19.5V5.5M6 11.5l6-6 6 6',
    down:     'M12 4.5v14M6 12.5l6 6 6-6',
    share:    'M12 15.5V4M8 8l4-4 4 4M5 13.5v5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-5',
    install:  'M12 4v9.5M8 10l4 4 4-4M4.5 19.5h15',
    lang:     'M12 3.6a8.4 8.4 0 1 0 0 16.8 8.4 8.4 0 0 0 0-16.8ZM3.6 12h16.8M12 3.6c2.9 3.4 2.9 13.4 0 16.8M12 3.6c-2.9 3.4-2.9 13.4 0 16.8',
    stats:    'M2.6 12S6.2 5.8 12 5.8 21.4 12 21.4 12 17.8 18.2 12 18.2 2.6 12 2.6 12Z',
    menu:     'M4 7h16M4 12h16M4 17h16',
    search:   'M10.6 4.2a6.4 6.4 0 1 0 0 12.8 6.4 6.4 0 0 0 0-12.8ZM15.4 15.4 20.6 20.6',
    settings: 'M4 7h6M14 7h6M4 12h11M19 12h1M4 17h3M11 17h9',
    dots:     'M7.2 12h.01M12 12h.01M16.8 12h.01',
    /* أقسام روافد الستة — نفس لغة الطقم (٢٦ ديسمبر ٢٠٢٦، بموافقة سامي) */
    sanad:    'M12 3.4 19.2 6.1v6.3c0 3.7-3 6.6-7.2 8.2-4.2-1.6-7.2-4.5-7.2-8.2V6.1ZM8.9 11.9l2.3 2.3 4-4.4',
    project:  'M3.6 8.6a2 2 0 0 1 2-2h3.1l1.9 2.3h7.8a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2Z',
    workhome: 'M3.9 10.9 12 4.2l8.1 6.7M5.9 10.6v9.2h12.2v-9.2M10.3 19.8v-4.5h3.4v4.5',
    store:    'M3.6 9.4 5.9 4.6h12.2l2.3 4.8ZM5.6 9.4v10h12.8v-10M9.8 19.4v-4.6h4.4v4.6',
    library:  'M12 7.4c-1.9-1.5-4.3-1.9-7.2-1.6v11.4c2.9-.3 5.3.1 7.2 1.6 1.9-1.5 4.3-1.9 7.2-1.6V5.8c-2.9-.3-5.3.1-7.2 1.6ZM12 7.4v11.4',
    tools:    'M4.2 9.6h15.6v9.4a1.4 1.4 0 0 1-1.4 1.4H5.6a1.4 1.4 0 0 1-1.4-1.4ZM9.2 9.6V7.4a1.8 1.8 0 0 1 1.8-1.8h2a1.8 1.8 0 0 1 1.8 1.8v2.2M4.2 13.6h15.6'
  };
  var KNOBS = { settings: [[13,7],[17,12],[8,17]] };


  /* أيقونات مضمّنة في الصفحة: <span data-si="sanad" data-si-size="26"></span> */
  function mountInline() {
    var els = document.querySelectorAll('[data-si]'), i;
    for (i = 0; i < els.length; i++) {
      var el = els[i], n = el.getAttribute('data-si');
      if (!P[n] || el.getAttribute('data-si-done')) continue;
      var sz = parseInt(el.getAttribute('data-si-size') || '24', 10) || 24;
      el.innerHTML = svg(n);
      var v = el.querySelector('svg');
      if (v) {
        v.setAttribute('width', sz); v.setAttribute('height', sz);
        v.style.width = sz + 'px'; v.style.height = sz + 'px';
        v.style.fill = 'none'; v.style.stroke = 'currentColor';
        v.style.strokeWidth = '1.75'; v.style.strokeLinecap = 'round'; v.style.strokeLinejoin = 'round';
      }
      el.setAttribute('data-si-done', '1');
    }
  }
  /* زر الألوان: دايرة + أربع نقط بالألوان الفعلية (٢٦ ديسمبر ٢٠٢٦ — موافقة سامي) */
  var PAL = ['#8a5a30', '#b3893f', '#0b5a46', '#17607e'];
  var PAL_POS = [[8.6, 8.6], [15.4, 8.6], [8.6, 15.4], [15.4, 15.4]];
  function paletteSVG(sz) {
    var dots = '', i;
    for (i = 0; i < 4; i++) {
      dots += '<circle cx="' + PAL_POS[i][0] + '" cy="' + PAL_POS[i][1] + '" r="1.85" fill="' + PAL[i] + '" stroke="none"/>';
    }
    return '<svg viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" aria-hidden="true" focusable="false" ' +
      'style="width:' + sz + 'px;height:' + sz + 'px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round">' +
      '<circle cx="12" cy="12" r="8.4"/>' + dots + '</svg>';
  }

  /* استبدال صورة البراند جوّه زر «لون الموقع» بأيقونة البالِت (البراند نفسه مايتلمسش) */
  function swapColorBtn() {
    var imgs = document.querySelectorAll('.sami-cb-img, button[aria-label="لون الموقع"] img'), n = 0;
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.getAttribute('data-pal-swapped')) continue;
      var r = img.getBoundingClientRect();
      var sz = Math.round(r.width) || 24;
      var tmp = document.createElement('span');
      tmp.innerHTML = paletteSVG(sz);
      var sv = tmp.firstChild;
      sv.setAttribute('data-pal-swapped', '1');
      sv.setAttribute('class', img.className || '');
      img.parentNode.replaceChild(sv, img);
      n++;
    }
    return n;
  }

  function svg(name, extra) {
    if (name === 'a11y') return '<svg class="' + CSS + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="5.9" r="2.2" fill="currentColor" stroke="none"/>' +
      '<path d="M12 9.2v5.4"/><path d="M7.4 11c3 1.2 6.2 1.2 9.2 0"/>' +
      '<path d="M12 14.6 9.4 20.4"/><path d="M12 14.6 14.6 20.4"/></svg>';
    var d = P[name] || '';
    var body = '<path d="' + d + '"/>';
    if (KNOBS[name]) body += KNOBS[name].map(function (c) {
      return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="1.7" fill="currentColor" stroke="none"/>';
    }).join('');
    if (name === 'stats') body += '<circle cx="12" cy="12" r="2.9"/>';
    return '<svg class="' + CSS + (name === 'back' || name === 'forward' ? ' si-dir' : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + (extra || '') + '>' + body + '</svg>';
  }

  /* الأربع ألوان: بتتقري من theme.css نفسها (CSSOM)، وأي رقم مكتوب هنا احتياطي بس */
  var FALLBACK = { gold: ['#7d5430', '#b3893f'], emerald: ['#0b5a46', '#0d6b52'], bronze: ['#8a5a30', '#a8763f'], sky: ['#17607e', '#1b6d8c'] };
  var NAMES = { gold: 'ذهبي', emerald: 'زمردي', bronze: 'برونزي', sky: 'سماوي' };
  var ORDER = ['bronze', 'gold', 'emerald', 'sky'];
  function palettes() {
    var out = {}, k;
    try {
      for (var i = 0; i < document.styleSheets.length; i++) {
        var rules; try { rules = document.styleSheets[i].cssRules; } catch (e) { continue; }
        if (!rules) continue;
        for (var j = 0; j < rules.length; j++) {
          var r = rules[j], sel = r.selectorText || '';
          var m = sel.match(/data-jqt\s*=\s*["']?([a-z]+)/i);
          if (m && r.style && r.style.getPropertyValue('--t-accent2')) {
            out[m[1].toLowerCase()] = [r.style.getPropertyValue('--t-accent').trim(), r.style.getPropertyValue('--t-accent2').trim()];
          }
        }
      }
    } catch (e) {}
    for (k in FALLBACK) if (!out[k] || !out[k][1]) out[k] = FALLBACK[k];
    return out;
  }
  function themeIcon() {
    var pal = palettes(), seq = ORDER.filter(function (k) { return pal[k]; }).slice(0, 4);
    /* أربع شرائح داخل المربع: كل شريحة بلون ثيم حقيقي، وبتتقري من theme.css */
    var paths = [
      'M12 3h4.6A4.4 4.4 0 0 1 21 7.4V12h-9z',
      'M21 12v4.6A4.4 4.4 0 0 1 16.6 21H12v-9z',
      'M12 21H7.4A4.4 4.4 0 0 1 3 16.6V12h9z',
      'M3 12V7.4A4.4 4.4 0 0 1 7.4 3H12v9z'
    ];
    var shapes = seq.map(function (k, i) {
      return '<path d="' + paths[i] + '" fill="' + pal[k][1] + '" stroke="none"/>';
    }).join('');
    return '<svg class="' + CSS + ' si-theme" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="3" width="18" height="18" rx="5.2"/>' + shapes + '</svg>';
  }

  function store() {
    try { return JSON.parse(localStorage.getItem('sami.a11y.v2')) || {}; } catch (e) { return {}; }
  }
  function setPalette(key) {
    var s = store(); s.palette = key;
    try { localStorage.setItem('sami.a11y.v2', JSON.stringify(s)); } catch (e) {}
    ROOT.setAttribute('data-jqt', key);
  }
  function curPalette() {
    return ROOT.getAttribute('data-jqt') || store().palette || 'bronze';
  }

  function btn(name, label, cls, tag) {
    var el = document.createElement(tag || 'button');
    if (!tag) el.type = 'button';
    el.className = CLS + (cls ? ' ' + cls : '');
    el.setAttribute('aria-label', label);
    el.setAttribute('title', label);
    el.innerHTML = svg(name);
    return el;
  }
  function pop(anchor) {
    closePop();
    var el = document.createElement('div');
    el.className = 'si-theme-pop'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'ألوان الموقع');
    var pal = palettes(), cur = curPalette();
    ORDER.forEach(function (k) {
      if (!pal[k]) return;
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-pressed', String(k === cur));
      b.innerHTML = '<i style="background:' + pal[k][1] + '"></i><span>' + (NAMES[k] || k) + '</span>';
      b.addEventListener('click', function () { setPalette(k); closePop(); });
      el.appendChild(b);
    });
    document.body.appendChild(el);
    var r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    var left = Math.min(Math.max(8, r.left - w / 2 + r.width / 2), innerWidth - w - 8);
    var top = r.top - h - 10; if (top < 8) top = Math.min(r.bottom + 10, innerHeight - h - 8);
    el.style.left = left + 'px'; el.style.top = top + 'px';
    document.addEventListener('keydown', esc, true);
    setTimeout(function () { document.addEventListener('click', closePop, true); }, 0);
    el._anchor = anchor;
  }
  function esc(e) { if (e.key === 'Escape') closePop(); }
  function closePop() {
    var p = document.querySelector('.si-theme-pop');
    if (p) p.remove();
    document.removeEventListener('click', closePop, true);
    document.removeEventListener('keydown', esc, true);
  }

  function bar() {
    var vis = function (el) { return !!el && el.getClientRects().length > 0 && getComputedStyle(el).display !== 'none'; };
    var pill = document.querySelector('.kitpill'), nav = document.querySelector('.saminav, .sami-nav, #samiNav, [data-sami-nav]');
    var host = vis(nav) ? nav : (vis(pill) ? pill : null);
    var th = btn('theme', 'ألوان الموقع', 'si-theme-btn nb-extra'); th.innerHTML = themeIcon();
    th.addEventListener('click', function (e) { e.stopPropagation(); pop(th); });
    var st = btn('settings', 'الإعدادات', 'nb-extra si-settings-btn');
    st.addEventListener('click', function (e) { e.stopPropagation(); settings(st); });
    if (host) { /* الشريط موجود: نضيف عليه الألوان والإعدادات بس */
      /* زرار الألوان بقى واحد بس في الهيدر (sami-header.js) — منع التكرار */
      if (!host.querySelector('.si-theme-btn') && !document.querySelector('[data-sami-colors]')) host.appendChild(th);
      if (!host.querySelector('.si-settings-btn')) host.appendChild(st);
      return host;
    }
    if (document.querySelector('.si-bar')) return null;
    var b = document.createElement('div');
    b.className = 'si-bar'; b.setAttribute('role', 'toolbar'); b.setAttribute('aria-label', 'أدوات الصفحة');
    var back = btn('back', 'رجوع'), fwd = btn('forward', 'تقدم'), up = btn('up', 'لأعلى'), dn = btn('down', 'لأسفل');
    back.addEventListener('click', function () { history.back(); });
    fwd.addEventListener('click', function () { history.forward(); });
    up.addEventListener('click', function () { scrollTo({ top: 0, behavior: motion() }); });
    dn.addEventListener('click', function () { scrollTo({ top: document.body.scrollHeight, behavior: motion() }); });
    [back, fwd, up, dn, th, st].forEach(function (x) { b.appendChild(x); });
    document.body.appendChild(b);
    return b;
  }
  function motion() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }

  function settings(anchor) {
    closePop();
    var el = document.createElement('div');
    el.className = 'si-theme-pop'; el.style.gridTemplateColumns = '1fr'; el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'الإعدادات');
    var pal = palettes(), cur = curPalette();
    var row1 = document.createElement('div');
    row1.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px';
    ORDER.forEach(function (k) {
      if (!pal[k]) return;
      var b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-pressed', String(k === cur));
      b.innerHTML = '<i style="background:' + pal[k][1] + '"></i><span>' + (NAMES[k] || k) + '</span>';
      b.addEventListener('click', function () { setPalette(k); });
      row1.appendChild(b);
    });
    el.appendChild(row1);
    var fs = document.createElement('div');
    fs.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:15px';
    fs.innerHTML = '<span>حجم الخط</span>';
    var minus = document.createElement('button'), plus = document.createElement('button'), mid = document.createElement('button');
    minus.type = plus.type = mid.type = 'button';
    minus.textContent = 'أ−'; mid.textContent = 'عادي'; plus.textContent = 'أ+';
    [minus, mid, plus].forEach(function (b) { b.style.cssText = 'min-height:44px;min-width:52px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer'; });
    var a11y = document.querySelector('sami-a11y, [data-existing-a11y]');
    function clickText(t) {
      if (!a11y) return false;
      var bs = a11y.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) if ((bs[i].textContent || '').trim() === t) { bs[i].click(); return true; }
      return false;
    }
    minus.addEventListener('click', function () { if (!clickText('−')) clickText('－'); });
    plus.addEventListener('click', function () { if (!clickText('+')) clickText('＋'); });
    mid.addEventListener('click', function () { try { localStorage.removeItem('sami.a11y.v2'); } catch (e) {} location.reload(); });
    fs.appendChild(minus); fs.appendChild(mid); fs.appendChild(plus);
    if (a11y) el.appendChild(fs);

    var langs = document.querySelectorAll('link[rel="alternate"][hreflang]');
    if (langs.length) {
      var sel = document.createElement('select');
      sel.style.cssText = 'min-height:44px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;padding:0 .5rem';
      var o0 = document.createElement('option'); o0.textContent = 'اللغة'; o0.value = ''; sel.appendChild(o0);
      for (var i = 0; i < langs.length; i++) {
        var o = document.createElement('option'); o.value = langs[i].href; o.textContent = langs[i].getAttribute('hreflang'); sel.appendChild(o);
      }
      sel.addEventListener('change', function () { if (sel.value) location.href = sel.value; });
      el.appendChild(sel);
    }
    var clr = document.createElement('button'); clr.type = 'button';
    clr.textContent = 'مسح البيانات وإعادة الضبط';
    clr.style.cssText = 'min-height:44px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer';
    clr.addEventListener('click', function () {
      try { Object.keys(localStorage).filter(function (k) { return /^sami\./i.test(k); }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
      location.reload();
    });
    el.appendChild(clr);
    document.body.appendChild(el);
    var r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = Math.min(Math.max(8, r.left - w + r.width), innerWidth - w - 8) + 'px';
    var top = r.top - h - 10; if (top < 8) top = Math.max(8, innerHeight - h - 8);
    el.style.top = top + 'px';
    document.addEventListener('keydown', esc, true);
    setTimeout(function () { document.addEventListener('click', closePop, true); }, 0);
  }

  /* ترقية الأزرار الموجودة في مكانها — بالمطابقة على aria-label/title بس، مش على نص الصفحة */
  var UP = [
    [/^رجوع|^back$/i, 'back'], [/^تقدم|^forward$/i, 'forward'],
    [/لأعلى|^أعلى|صعود|^فوق|to ?top/i, 'up'], [/لأسفل|^أسفل|نزول|^تحت|to ?bottom/i, 'down'],
    [/مشاركة|شارك|share/i, 'share'], [/ثبّت|تثبيت|تحميل التطبيق|install/i, 'install'],
    [/اللغات|اللغة|language|lang/i, 'lang'], [/القائمة|فتح القائمة|^menu$/i, 'menu'],
    [/بحث|search/i, 'search'], [/الإعدادات|^settings$/i, 'settings'], [/العدادات|زوار|stats|visitors/i, 'stats'],
    [/حجم الخط والتباين|Text, contrast|accessibility|إتاحة/i, 'a11y']
  ];
  function upgrade() {
    var els = document.querySelectorAll('[aria-label],[title]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('.si-theme-pop') || el.closest('.si-bar')) continue;
      if (el.tagName !== 'BUTTON' && el.tagName !== 'A') continue;
      if (el.querySelector('svg.' + CSS)) continue;
      var lab = (el.getAttribute('aria-label') || el.getAttribute('title') || '').trim();
      if (!lab || lab.length > 40) continue;
      for (var j = 0; j < UP.length; j++) {
        if (UP[j][0].test(lab)) {
          var name = UP[j][1], iconOnly = (el.textContent || '').trim().length <= 2;
          el.classList.add('si-host');
          if (iconOnly) el.innerHTML = svg(name);
          else el.insertAdjacentHTML('afterbegin', svg(name) + ' ');
          break;
        }
      }
    }
  }

  /* زر أداة الإتاحة (أ) جوه عنصر مخصّص: بنحاول نوحّد شكله من غير ما نلمس وظيفته */
  function a11yTrigger() {
    var host = document.querySelector('sami-a11y, [data-existing-a11y]');
    if (!host) return;
    var root = host.shadowRoot || host;
    var b = root.querySelector('button[aria-controls], button[aria-expanded]');
    if (!b || b.querySelector('svg.' + CSS)) return;
    var lab = b.getAttribute('aria-label') || '';
    b.innerHTML = svg('a11y');
    var g = b.querySelector('svg');
    if (g) { /* جوه shadow DOM مفيش CSS بتاعنا — كل حاجة inline */
      g.setAttribute('width', '22'); g.setAttribute('height', '22');
      g.style.cssText = 'width:22px;height:22px;display:block;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round';
      var head = g.querySelector('circle'); if (head) head.style.fill = 'currentColor';
    }
    b.classList.add('si-host');
    b.style.background = 'transparent';
    b.style.borderColor = 'transparent';
    b.style.color = 'inherit';
    if (!b.getAttribute('title')) b.setAttribute('title', lab);
  }

  /* ٢٦ ديسمبر ٢٠٢٦: زرار الألوان بقى واحد في الهيدر (sami-header.js).
     سامي-أيكونز بيعمل زراره قبل ما زرار الهيدر يتولد، فالنسخة القديمة كانت بتفضل
     في الصفحة كزرار تاني بنفس الاسم. بنشيلها أول ما نلاقي زرار الهيدر. */
  function dropDupTheme() {
    try {
      if (!document.querySelector('[data-sami-colors]')) return;
      var els = document.querySelectorAll('.si-theme-btn');
      for (var i = 0; i < els.length; i++) { if (els[i].parentNode) els[i].parentNode.removeChild(els[i]); }
    } catch (e) {}
  }

  function run() {
    if (!document.body) return;
    try { upgrade(); } catch (e) {}
    try { a11yTrigger(); } catch (e) {}
    try { bar(); } catch (e) {}
    dropDupTheme();
    if (!ROOT.getAttribute('data-jqt') && store().palette) ROOT.setAttribute('data-jqt', store().palette);
  }
  try { mountInline(); } catch (e) {}
  try { swapColorBtn(); } catch (e) {}
  /* زر الألوان بيتزرع بعد تحميل الهيدر — نراقب لحد ما يظهر ونسيب المراقبة بعده */
  try {
    var palT = null;
    var mo = new MutationObserver(function () {
      if (palT) return;
      palT = setTimeout(function () { palT = null; try { swapColorBtn(); } catch (e) {} }, 120);
    });
    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    else document.addEventListener('DOMContentLoaded', function () {
      try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    });
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { run(); try { mountInline(); } catch (e) {} });
  else run();
  /* بعض المواقع بتبني شريط أدواتها بالجافاسكربت بعدنا — بنعيد المحاولة ونشيل شريطنا لو ظهر شريط الموقع */
  [300, 900, 1800, 3000, 5000, 8000, 12000].forEach(function (t) {
    setTimeout(function () {
      try { upgrade(); } catch (e) {}
      try { a11yTrigger(); } catch (e) {}
      try { swapColorBtn(); } catch (e) {}
      try {
        var nav = document.querySelector('.saminav'), pill = document.querySelector('.kitpill');
        var target = nav || (vis(pill) ? pill : null);
        if (!target) return;
        dropDupTheme();
        var th = document.querySelector('.si-theme-btn'), st = document.querySelector('.si-settings-btn');
        if (th && !target.contains(th)) target.appendChild(th);
        if (st && !target.contains(st)) target.appendChild(st);
        var own = document.querySelector('.si-bar');
        if (own) own.remove();
      } catch (e) {}
    }, t);
  });
  window.SamiIcons = { svg: svg, themeIcon: themeIcon, palettes: palettes, mount: run, setPalette: setPalette, mountInline: mountInline, palette: paletteSVG, swapColorBtn: swapColorBtn };
})();

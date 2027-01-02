/* © سند ٢٠٢٦ — إشراف: سامي صالح — زرار لون الموقع: أربعة ألوان يختارها الزائر وتُحفظ على جهازه.
   بيشتغل مع sami-themes.css (html[data-jqt="gold|emerald|bronze|sky"]).
   لو الصفحة مفيهاش sami-themes.css، السكربت بيحقن نفس المتغيّرات بنفسه. */
(function () {
  'use strict';
  var KEY = 'sami_colors';
  var THEMES = [
    { id: 'gold', name: 'ذهبي', dot: '#b3893f' },
    { id: 'emerald', name: 'زمردي', dot: '#0d6b52' },
    { id: 'bronze', name: 'برونزي', dot: '#a8763f' },
    { id: 'sky', name: 'سماوي', dot: '#1b6d8c' }
  ];
  var CSS = 'html[data-jqt="bronze"]{--si-bg:#f8f1e6;--si-hd1:#5a3418;--si-hd2:#8a5527;--si-card:#fffaf2;--si-line:#e6d5bd;--si-ink:#2b1d12;--si-muted:#6d5641}'
    + 'html[data-jqt="gold"]{--si-bg:#f7f2e6;--si-hd1:#5b3d1f;--si-hd2:#7d5430;--si-card:#fffdf7;--si-line:#e7dcc2;--si-ink:#2a2214;--si-muted:#6b5a41}'
    + 'html[data-jqt="emerald"]{--si-bg:#f2f6f2;--si-hd1:#073f32;--si-hd2:#0b5a46;--si-card:#ffffff;--si-line:#d9e5dc;--si-ink:#16241e;--si-muted:#54655c}'
    + 'html[data-jqt="sky"]{--si-bg:#eaf6fd;--si-hd1:#17607e;--si-hd2:#2b8fb5;--si-card:#ffffff;--si-line:#cfe3ec;--si-ink:#16242c;--si-muted:#4a6070}'
    + 'html[data-jqt]{background:var(--si-bg)!important;--gold:#e8c477;--gold-2:#f0d79a}'
    + 'html[data-jqt] body{background-color:var(--si-bg)!important;color:var(--si-ink)!important}'
    + 'html[data-jqt] header,html[data-jqt] header.site,html[data-jqt] .site-header,html[data-jqt] .topbar,html[data-jqt] .navbar,html[data-jqt] .hin{background:linear-gradient(135deg,var(--si-hd1),var(--si-hd2))!important;color:#fff!important}'
    + 'html[data-jqt] header a,html[data-jqt] .site-header a{color:#fff!important}'
    // بنستهدف الكروت الخفيفة بس — ممنوع section/article: أي قسم غامق (هيرو/بانر) بيتحوّل أبيض على أبيض
    + 'html[data-jqt] .card,html[data-jqt] .box,html[data-jqt] .panel{background-color:var(--si-card)}'
    + 'html[data-jqt] a{color:var(--si-hd2)}'
    + 'html[data-jqt] [class*="var(--gold)"]{color:#e8c477!important}'
    + 'html[data-jqt] .btn,html[data-jqt] button.primary,html[data-jqt] .cta{background:var(--si-hd1)!important;color:#fff!important;border-color:var(--si-hd1)!important}';
  var UI = '.sc-colorbtn{width:34px;height:34px;min-width:34px;border-radius:50%;border:1px solid rgba(0,0,0,.18);background:#fff;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.18);display:inline-grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:1.5px;padding:4px;box-sizing:border-box;vertical-align:middle;margin:0 4px;flex:0 0 auto}'
    + '.sc-colorbtn.sc-float{position:fixed;inset-inline-start:14px;bottom:88px;z-index:9997;width:46px;height:46px;padding:6px;gap:2px;box-shadow:0 6px 18px rgba(0,0,0,.22)}'
    + '.sc-colorbtn i{display:block;width:100%;height:100%;border-radius:50%}'
    + '.sc-colorbtn i:nth-child(1){background:#b3893f}'
    + '.sc-colorbtn i:nth-child(2){background:#0d6b52}'
    + '.sc-colorbtn i:nth-child(3){background:#a8763f}'
    + '.sc-colorbtn i:nth-child(4){background:#1b6d8c}'
    + '.sc-colorpanel{position:fixed;inset-inline-start:14px;bottom:140px;z-index:9998;background:#fff;color:#14213d;border-radius:14px;padding:10px;box-shadow:0 12px 34px rgba(0,0,0,.24);display:none;gap:8px;flex-direction:column;min-width:150px;font:600 14px/1.6 system-ui,Tahoma,sans-serif}'
    + '.sc-colorpanel.on{display:flex}'
    + '.sc-colorpanel .row{display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 6px;border-radius:9px;background:transparent;border:0;font:inherit;color:inherit;text-align:start;width:100%}'
    + '.sc-colorpanel .row:hover,.sc-colorpanel .row[aria-checked="true"]{background:#f1f4f9}'
    + '.sc-colorpanel .dot{width:18px;height:18px;border-radius:50%;flex:0 0 auto;border:1px solid rgba(0,0,0,.15)}'
    + '.sc-colorpanel .ttl{font-size:12px;opacity:.6;margin:0 0 2px}';
  function apply(id) {
    var html = document.documentElement;
    if (id) html.setAttribute('data-jqt', id); else html.removeAttribute('data-jqt');
    try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch (e) {}
  }
  function saved() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function style() {
    if (document.getElementById('sami-colors-css')) return;
    var st = document.createElement('style');
    st.id = 'sami-colors-css';
    st.textContent = CSS + UI;
    (document.head || document.documentElement).appendChild(st);
  }
  function build() {
    if (document.getElementById('sc-colorbtn')) return;
    // ممنوع زرارين ألوان جنب بعض: لو الموقع عنده زرار ألوان بتاعه، منعملش بتاعنا
    var own = document.querySelector('[data-colors-icon],#colorsbtn,.colorsbtn,#palette-btn,.palette-btn,#nx-colors,[data-palette],.si-theme-btn,.si-site-ico,.sami-theme-btn');
    if (own && own.id !== 'sc-colorbtn') return;   // الموقع عنده زرار ألوان بأيقونته — مفيش تكرار
    style();
    var btn = document.createElement('button');
    btn.id = 'sc-colorbtn';
    btn.type = 'button';
    btn.className = 'sc-colorbtn';
    btn.setAttribute('aria-label', 'لون الموقع');
    btn.setAttribute('title', 'لون الموقع');
    btn.style.cssText = 'position:relative;width:34px;height:34px;min-width:34px;border-radius:50%;background-color:#fff;'
      + 'border:1px solid rgba(0,0,0,.2);box-sizing:border-box;padding:0;overflow:hidden;display:block;'
      + 'cursor:pointer;box-shadow:0 1px 5px rgba(0,0,0,.28);margin:0 5px;z-index:60;vertical-align:middle;flex:0 0 auto;';
    // قاعدة سامي (نهائية): زرار الألوان = أيقونة الموقع نفسها اللي بعتها. ممنوع بالِت أو حرف.
    var icoUrl = '';
    // الأولوية: صورة اللوجو اللي في هيدر الموقع نفسه — دي أيقونة سامي لكل موقع
    var logoImg = document.querySelector('header a.brand img, header .brand img, header .logo img, header img.logo, header a[class*=brand] img');
    if (logoImg && logoImg.getAttribute('src')) icoUrl = logoImg.getAttribute('src');
    var touch = document.querySelector('link[rel="apple-touch-icon"]');
    if (!icoUrl && touch) icoUrl = touch.getAttribute('href') || '';
    if (!icoUrl) {
      var icons = [].slice.call(document.querySelectorAll('link[rel~="icon"]'));
      for (var n = 0; n < icons.length; n++) {
        var h = icons[n].getAttribute('href') || '';
        if (/\.png$/i.test(h)) { icoUrl = h; break; }
      }
    }
    if (!icoUrl) {
      var ico = document.querySelector('link[rel~="icon"]');
      icoUrl = ico ? (ico.getAttribute('href') || '') : '';
    }
    if (!icoUrl) {
      var og = document.querySelector('meta[property="og:image"]');
      icoUrl = og ? og.getAttribute('content') : '';
    }
    if (icoUrl) {
      btn.style.backgroundImage = 'url("' + icoUrl + '")';
      btn.style.backgroundSize = '86% 86%';
      btn.style.backgroundPosition = 'center';
      btn.style.backgroundRepeat = 'no-repeat';
    }
    var panel = document.createElement('div');
    panel.className = 'sc-colorpanel';
    panel.id = 'sc-colorpanel';
    panel.setAttribute('role', 'radiogroup');
    panel.setAttribute('aria-label', 'اختر لون الموقع');
    var t = document.createElement('p');
    t.className = 'ttl';
    t.textContent = 'لون الموقع';
    panel.appendChild(t);
    function row(id, name, dot, current) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'row';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(current === id));
      var d = document.createElement('span');
      d.className = 'dot';
      d.style.background = dot || 'linear-gradient(135deg,#e9eef5,#cfd8e3)';
      var s = document.createElement('span');
      s.textContent = name;
      b.appendChild(d); b.appendChild(s);
      b.addEventListener('click', function () {
        apply(id);
        panel.querySelectorAll('.row').forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
        panel.classList.remove('on');
      });
      return b;
    }
    THEMES.forEach(function (th) { panel.appendChild(row(th.id, th.name, th.dot, saved())); });
    panel.appendChild(row('', 'الافتراضي', '', saved()));
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      panel.classList.toggle('on');
    });
    document.addEventListener('click', function (e) {
      if (!panel.classList.contains('on')) return;
      if (panel.contains(e.target) || e.target === btn) return;
      panel.classList.remove('on');
    });
    // الزرار جوه صف الهيدر جنب أيقونات الموقع — قاعدة سامي: كل الأيقونات جنب بعضها فوق
    var hdr = document.querySelector('header') || document.querySelector('.site-header') || document.querySelector('.topbar') || document.querySelector('.hin');
    var ref = null;
    if (hdr) {
      var cands = hdr.querySelectorAll('#themebtn, #sharebtn, .langmenu, #installbtn, #menuBtn, .menu-btn, button, a.btn');
      for (var ci = 0; ci < cands.length; ci++) {
        var cc = cands[ci];
        if (cc.id === 'sc-colorbtn' || cc.classList.contains('sc-colorbtn')) continue;
        var r = cc.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.top < 200) { ref = cc; break; }
      }
    }
    if (ref && ref.parentNode) {
      btn.classList.add('sc-colorbtn');
      btn.style.display = 'inline-grid';
      ref.parentNode.insertBefore(btn, ref.nextSibling);
    } else {
      btn.classList.add('sc-float');
      (document.body || document.documentElement).appendChild(btn);
    }
    (document.body || document.documentElement).appendChild(panel);
  }
  // بعض المواقع بتعيد بناء الهيدر بعد التحميل (sami-header.js) — فبنركّب الزرار تاني لو اتشال
  var tries = 0;
  function keep() {
    if (++tries > 24) return;
    var b = document.getElementById('sc-colorbtn');
    if (!b || !document.body.contains(b)) {
      var old = document.getElementById('sc-colorbtn'); if (old) old.remove();
      var pn = document.getElementById('sc-colorpanel'); if (pn) pn.remove();
      build();
    }
    setTimeout(keep, 700);
  }
  var s = saved();
  if (s) apply(s);           // قبل الرسم: مفيش وميض
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { build(); keep(); });
  else { build(); keep(); }
  window.SamiColors = { apply: apply, themes: THEMES };
})();

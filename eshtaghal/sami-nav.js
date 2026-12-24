/* سامي — أزرار تنقل ثابتة: رجوع، تقدم، لأعلى، لأسفل. ملف واحد، بدون مكتبات. */
(function () {
  if (window.__samiNav) return; window.__samiNav = 1;
  var me = document.currentScript || document.querySelector('script[src*="sami-nav.js"]');
  var BG = (me && me.getAttribute('data-bg')) || '#fffdf8';
  var FG = (me && me.getAttribute('data-fg')) || '#1d2a24';
  var BD = (me && me.getAttribute('data-bd')) || 'rgba(0,0,0,.16)';
  var BT = (me && me.getAttribute('data-btn')) || '#ffffff';
  var L = {
    ar: ['رجوع', 'تقدم', 'لأعلى', 'لأسفل', 'أزرار التنقل'],
    en: ['Back', 'Forward', 'Top', 'Bottom', 'Page navigation'],
    fr: ['Retour', 'Avancer', 'Haut', 'Bas', 'Navigation de page'],
    es: ['Atrás', 'Adelante', 'Arriba', 'Abajo', 'Navegación de página'],
    de: ['Zurück', 'Vorwärts', 'Oben', 'Unten', 'Seitennavigation'],
    tr: ['Geri', 'İleri', 'Yukarı', 'Aşağı', 'Sayfa gezinme'],
    ur: ['واپس', 'آگے', 'اوپر', 'نیچے', 'صفحہ نیویگیشن'],
    id: ['Kembali', 'Maju', 'Atas', 'Bawah', 'Navigasi halaman'],
    ru: ['Назад', 'Вперёд', 'Вверх', 'Вниз', 'Навигация по странице']
  };
  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  var t = L[lang] || L.ar;
  var S = function (d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  };
  var I = {
    back: S('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
    fwd: S('<path d="M9.5 5.5 16 12l-6.5 6.5"/>'),
    up: S('<path d="M12 19V6"/><path d="M6 11.5 12 5.5l6 6"/>'),
    down: S('<path d="M12 5v13"/><path d="M6 12.5 12 18.5l6-6"/>')
  };
  var CSS = '.saminav{position:fixed;inset-inline-end:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);'
    + 'z-index:2147482000;display:flex;flex-direction:row;gap:6px;padding:6px;border-radius:16px;'
    + 'background:' + BG + ';border:1px solid ' + BD + ';box-shadow:0 6px 20px rgba(0,0,0,.22);opacity:.97}'
    + '.saminav button{width:44px;height:44px;min-width:44px;display:flex;align-items:center;justify-content:center;'
    + 'border-radius:12px;border:1px solid ' + BD + ';background:' + BT + ';color:' + FG + ';cursor:pointer;padding:0}'
    + '.saminav button:disabled{opacity:.38;cursor:default}'
    + '.saminav svg{width:20px;height:20px}'
    + '@media print{.saminav{display:none}}';
  function build() {
    if (document.querySelector('.saminav')) return;
    var st = document.createElement('style');
    st.id = 'sami-nav-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
    var box = document.createElement('div');
    box.className = 'saminav';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', t[4]);
    box.innerHTML =
      '<button type="button" class="nb-back" aria-label="' + t[0] + '" title="' + t[0] + '">' + I.back + '</button>' +
      '<button type="button" class="nb-fwd" aria-label="' + t[1] + '" title="' + t[1] + '">' + I.fwd + '</button>' +
      '<button type="button" class="nb-up" aria-label="' + t[2] + '" title="' + t[2] + '">' + I.up + '</button>' +
      '<button type="button" class="nb-down" aria-label="' + t[3] + '" title="' + t[3] + '">' + I.down + '</button>';
    document.body.appendChild(box);
    var bBack = box.querySelector('.nb-back'), bFwd = box.querySelector('.nb-fwd'),
        bUp = box.querySelector('.nb-up'), bDown = box.querySelector('.nb-down'), wentBack = false;
    function refresh() {
      var canBack = (window.history && history.length > 1);
      bBack.disabled = !canBack;
      bFwd.disabled = !(canBack && wentBack);
    }
    bBack.addEventListener('click', function () {
      if (!(window.history && history.length > 1)) return;
      wentBack = true; refresh();
      try { history.back(); } catch (e) {}
    });
    bFwd.addEventListener('click', function () {
      if (!wentBack) return;
      wentBack = false; refresh();
      try { history.forward(); } catch (e) {}
    });
    bUp.addEventListener('click', function () {
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
    });
    bDown.addEventListener('click', function () {
      var h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      try { window.scrollTo({ top: h, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, h); }
    });
    window.addEventListener('popstate', function () { wentBack = false; refresh(); });
    function edgeState() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight;
      bUp.disabled = y <= 2;
      bDown.disabled = y >= h - 2;
    }
    window.addEventListener('scroll', edgeState, { passive: true });
    window.addEventListener('resize', edgeState);
    refresh(); edgeState();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
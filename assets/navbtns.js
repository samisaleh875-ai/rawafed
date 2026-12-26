/* بوصلة — أزرار تنقل ثابتة: رجوع، تقدم، لأعلى، لأسفل. بدون مكتبات. */
(function () {
  if (window.__bsNav) return; window.__bsNav = 1;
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
  var t = L[lang] || L.en;

  var S = function (d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  };
  var I = {
    back: S('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
    fwd: S('<path d="M9.5 5.5 16 12l-6.5 6.5"/>'),
    up: S('<path d="M12 19V6"/><path d="M6 11.5 12 5.5l6 6"/>'),
    down: S('<path d="M12 5v13"/><path d="M6 12.5 12 18.5l6-6"/>')
  };

  function build() {
    if (document.querySelector('.navbtns')) return;
    var box = document.createElement('div');
    box.className = 'navbtns';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', t[4]);
    box.innerHTML =
      '<button type="button" class="nb nb-back" aria-label="' + t[0] + '" title="' + t[0] + '">' + I.back + '</button>' +
      '<button type="button" class="nb nb-fwd" aria-label="' + t[1] + '" title="' + t[1] + '">' + I.fwd + '</button>' +
      '<button type="button" class="nb nb-up" aria-label="' + t[2] + '" title="' + t[2] + '">' + I.up + '</button>' +
      '<button type="button" class="nb nb-down" aria-label="' + t[3] + '" title="' + t[3] + '">' + I.down + '</button>';
    function place() {
      /* منظومة روافد: على الموبايل تنتقل الأزرار إلى قائمة التنقل */
      if (window.__rfPlaceNav && window.innerWidth <= 900 && document.querySelector('.rf-nav')) { window.__rfPlaceNav(); return; }
      var bar = document.querySelector('.mbar');
      var barShown = bar && getComputedStyle(bar).display !== 'none';
      if (barShown) {
        bar.appendChild(box); box.classList.add('in-bar');
        var st = document.querySelector('.nbstrip');
        if (st && !st.querySelector('.navbtns')) st.parentNode.removeChild(st);
        document.body.classList.remove('has-nbstrip');
      }
      else {
        var strip = document.querySelector('.nbstrip');
        if (!strip) { strip = document.createElement('div'); strip.className = 'nbstrip'; document.body.appendChild(strip); }
        strip.appendChild(box); document.body.classList.add('has-nbstrip');
      }
    }
    place();
    setTimeout(place, 60);
    document.addEventListener('DOMContentLoaded', place);
    window.addEventListener('load', place);
    var rz = null;
    window.addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(function () {
        var bar = document.querySelector('.mbar');
        var shown = bar && getComputedStyle(bar).display !== 'none';
        if (shown && !box.closest('.mbar')) place();
        if (!shown && box.closest('.mbar')) place();
      }, 200);
    });
    document.body.classList.add('has-navbtns');

    var bBack = box.querySelector('.nb-back'),
        bFwd = box.querySelector('.nb-fwd'),
        bUp = box.querySelector('.nb-up'),
        bDown = box.querySelector('.nb-down'),
        wentBack = false;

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
    var fadeT = null;
    window.addEventListener('scroll', function () {
      box.classList.add('scrolling');
      edgeState();
      clearTimeout(fadeT);
      fadeT = setTimeout(function () { box.classList.remove('scrolling'); }, 500);
    }, { passive: true });
    window.addEventListener('resize', edgeState);
    refresh(); edgeState();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

/* phones: one button opens the main menu; closed by default */
(function () {
  if (window.__bsNavToggle) return; window.__bsNavToggle = 1;
  document.documentElement.classList.add('jsnav'); // no JS: the menu stays visible
  function init() {
    var nav = document.querySelector('nav.main');
    if (!nav || document.querySelector('.navtoggle')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'navtoggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'mainnav');
    var code = (document.documentElement.lang || 'ar').slice(0, 2);
    var names = {ar: 'القائمة', en: 'Menu', fr: 'Menu', es: 'Menú', de: 'Menü', tr: 'Menü', ur: 'مینو', id: 'Menu', ru: 'Меню'};
    btn.setAttribute('aria-label', names[code] || 'Menu');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>';
    nav.id = nav.id || 'mainnav';
    nav.parentNode.insertBefore(btn, nav);
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

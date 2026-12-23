/* سند — توحيد الهيدر: صف واحد جوّه عمود المحتوى، الاسم يمين، الأيقونات شمال، ☰ أقصى الشمال.
   من غير أي لون جديد: أبيض / #E3B047 على التركواز بس. */
(function () {
  if (window.__sanadUnify) return; window.__sanadUnify = 1;
  function go() {
    var hdr = document.querySelector('header.hdr');
    if (!hdr) return;
    var row = hdr.querySelector('.row');
    if (!row) return;
    var nav = hdr.querySelector('.navrow');
    if (nav && nav.parentElement !== row) row.appendChild(nav);
    if (nav && !row.querySelector('.sanad-burger')) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sanad-burger';
      b.setAttribute('aria-label', 'القائمة'); b.setAttribute('aria-expanded', 'false');
      b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = nav.classList.toggle('open');
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      row.appendChild(b);
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !b.contains(e.target)) { nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  [300, 900, 2000, 4000].forEach(function (t) { setTimeout(go, t); });
})();

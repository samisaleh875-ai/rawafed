/* مجموعة أيقونات الهيدر لقالب rf-chrome (٢٦ ديسمبر ٢٠٢٦)
   نفس ترتيب الهيدر الكامل: ألوان · لغة · تثبيت · وضع ليلي — في أقصى الشمال. */
(function () {
  'use strict';
  function svg(p) { return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  function build() {
    var h = document.querySelector('header.rf-chrome');
    if (!h || h.querySelector('.rf-tools')) return;
    var box = document.createElement('div');
    box.className = 'rf-tools';
    var colors = document.createElement('button');
    colors.type = 'button'; colors.className = 'rf-ico'; colors.setAttribute('data-sami-colors', '1');
    colors.setAttribute('aria-label', 'لون الموقع'); colors.title = 'الألوان';
    colors.innerHTML = svg('<path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.2-3.6 1.6 1.6 0 0 1 1-2.9H17a4 4 0 0 0 4-4c0-4.1-4-7.5-9-7.5Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15.5" cy="9.5" r="1"/>');
    var lang = document.createElement('a');
    lang.className = 'rf-ico'; lang.href = '/en/'; lang.setAttribute('aria-label', 'English'); lang.title = 'English';
    lang.innerHTML = svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/>');
    var inst = document.createElement('a');
    inst.className = 'rf-ico'; inst.href = '/download/'; inst.setAttribute('aria-label', 'تثبيت التطبيق'); inst.title = 'تثبيت التطبيق';
    inst.innerHTML = svg('<path d="M12 4v11m0 0l4-4m-4 4l-4-4M5 19h14"/>');
    box.appendChild(colors); box.appendChild(lang); box.appendChild(inst);
    h.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

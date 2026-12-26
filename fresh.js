/* التحديث يظهر على طول: service worker (نسخة جديدة + updateViaCache none) + فحص نسخة + أرقام من JSON */
(function () {
  'use strict';
  var s = document.currentScript;
  var src = s && s.src ? s.src : '';
  var m = src.match(/^(https?:\/\/[^\/]+)(\/[^?]*\/)/);
  var base = m ? m[2] : '/';

  /* ١) مفيش service worker — اتشال بقرار ٢٥ ديسمبر: التحديث يظهر على طول */

  /* ٢) فحص نسخة: لو الـbuild اتغير، reload مرة واحدة */
  function checkVersion() {
    fetch(base + 'version.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (!v || !v.build) return;
        var k = 'bld:' + base, seen = null;
        try { seen = sessionStorage.getItem(k); sessionStorage.setItem(k, v.build); } catch (e) { return; }
        if (seen && seen !== v.build) { try { location.reload(); } catch (e) {} }
      })
      .catch(function () {});
  }
  checkVersion();

  /* ٣) الأرقام اتشالت من روافد (٢٦ ديسمبر ٢٠٢٦): مفيش counts.json في المستودع،
     والطلب كان بيرجّع ٤٠٤. ممنوع نعمل ملف بأرقام مخترعة — لو احتجنا أرقام، تتولد من مصدرها. */
})();

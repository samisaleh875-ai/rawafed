/* اشتغل من البيت — التطبيق: تثبيت، لغات، نسخ النصوص، تشغيل وضع عدم الاتصال */
(function (w, d) {
  'use strict';
  var IS_EN = (d.documentElement.lang || '').indexOf('en') === 0;
  var T = IS_EN ? {
    install: 'Install app', installed: 'Installed', hint: 'Add to home screen',
    langTitle: 'Language', ar: 'العربية', arSub: 'Arabic — original', en: 'English', enSub: 'English version',
    note: 'Both versions are written by hand, not machine translated.',
    copied: 'Copied', manual: 'Text selected — long press to copy', offline: 'Offline ready'
  } : {
    install: 'ثبّت التطبيق', installed: 'متثبت', hint: 'ثبّت على الشاشة',
    langTitle: 'اللغات', ar: 'العربية', arSub: 'النسخة الأصلية', en: 'English', enSub: 'نسخة إنجليزية كاملة',
    note: 'النسختين مكتوبين بإيد، مش ترجمة آلية.',
    copied: 'اتنسخ', manual: 'اتحدد النص — اضغط عليه مطوّل وانسخ', offline: 'جاهز من غير إنترنت'
  };
  var q = w.location.search || '';
  function ls(k, v) { try { if (v === undefined) return w.localStorage.getItem(k); w.localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- تفضيل اللغة ---------- */
  var pref = ls('eshtaghal_lang');
  var path = w.location.pathname || '/';
  if (pref === 'en' && path === '/' && !/[?&]stay=1/.test(q)) { w.location.replace('/en/' + q); return; }
  ls('eshtaghal_lang', IS_EN ? 'en' : 'ar');

  /* ---------- نسخ النصوص ---------- */
  function flash(btn, msg) {
    var old = btn.getAttribute('data-old') || btn.textContent;
    btn.setAttribute('data-old', old);
    btn.textContent = msg;
    setTimeout(function () { btn.textContent = old; }, 2600);
  }
  function selectText(el) {
    try {
      var r = d.createRange(); r.selectNodeContents(el);
      var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
    } catch (e) {}
  }
  d.addEventListener('click', function (e) {
    var b = e.target;
    while (b && b !== d.body && !(b.getAttribute && b.getAttribute('data-copy'))) { b = b.parentNode; }
    if (!b || !b.getAttribute || !b.getAttribute('data-copy')) return;
    var el = d.getElementById(b.getAttribute('data-copy'));
    if (!el) return;
    var ok = false;
    try {
      var ta = d.createElement('textarea');
      ta.value = el.textContent;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
      d.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, ta.value.length);
      ok = d.execCommand('copy');
      d.body.removeChild(ta);
    } catch (err) { ok = false; }
    if (ok) { flash(b, T.copied); return; }
    selectText(el); flash(b, T.manual);
  });

  /* ---------- شيت اللغات ---------- */
  function langSheet() {
    if (d.getElementById('lang-sheet')) return;
    var qs = q.replace(/^\?/, '').replace(/(^|&)stay=1/g, '').replace(/^&/, '');
    var tail = '?stay=1' + (qs ? '&' + qs : '');
    var sheet = d.createElement('div');
    sheet.id = 'lang-sheet';
    sheet.className = 'nx-sheet';
    sheet.innerHTML = '<div class="nx-in" role="dialog" aria-modal="true">' +
      '<button class="nx-x" type="button" aria-label="close">×</button>' +
      '<h3>' + T.langTitle + '</h3>' +
      '<a class="nx-opt' + (IS_EN ? '' : ' on') + '" href="/' + tail + '">' + T.ar + ' <small>' + T.arSub + '</small></a>' +
      '<a class="nx-opt' + (IS_EN ? ' on' : '') + '" href="/en/' + tail + '">' + T.en + ' <small>' + T.enSub + '</small></a>' +
      '<p class="nx-note">' + T.note + '</p></div>';
    d.body.appendChild(sheet);
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet || e.target.className === 'nx-x') sheet.remove();
      var a = e.target.closest ? e.target.closest('.nx-opt') : null;
      if (a) ls('eshtaghal_lang', a.getAttribute('href').indexOf('/en') === 0 ? 'en' : 'ar');
    });
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-lang-btn]') : null;
    if (!b) return;
    e.preventDefault(); langSheet();
  });

  /* ---------- تثبيت التطبيق ---------- */
  var deferred = null;
  var btns = d.querySelectorAll('[data-install]');
  function showInstall(on) {
    for (var i = 0; i < btns.length; i++) { btns[i].hidden = !on; }
  }
  w.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e; showInstall(true);
  });
  w.addEventListener('appinstalled', function () { deferred = null; showInstall(false); });
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; showInstall(false); });
      } else {
        alert(T.hint);
      }
    });
  }
  if (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches) showInstall(false);

  /* ---------- خدمة عدم الاتصال: متوقفة بأمر سامي (٢١ ديسمبر) ----------
     مفيش sw.js في الموقع. service worker على موقع بيتغير كل يوم بيعلّق الزوار
     على نسخة قديمة. لو رجعنا له، يبقى بمشروع وخطة تحديث، مش بسطر هنا. */
})(window, document);
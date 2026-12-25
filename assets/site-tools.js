/* تعطيل تسجيل service worker — عطل حي ٢٥ ديسمبر: التسجيل كان بيعمل حلقة reload مع sw.js اللي بيلغي نفسه */
try { if (navigator.serviceWorker) { navigator.serviceWorker.register = function () { return Promise.reject(new Error("sw disabled")); }; } } catch (e) {}
/* روافد — أدوات روافد: زر المشاركة وأيقونة التثبيت على الشاشة */
(function () {
  'use strict';

  function toast(msg) {
    var el = document.getElementById('rfToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'rfToast';
      el.className = 'rf-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 4200);
  }

  /* ---------- المشاركة ---------- */
  var sh = document.getElementById('rfShare');
  if (sh) {
    sh.addEventListener('click', function () {
      var u = new URL(location.href);
      ['owner', 'me', 'internal', 'nocount', 'src', 'v', 'cb'].forEach(function (k) { u.searchParams.delete(k); });
      var url = u.toString();
      var data = { title: document.title, text: 'روافد — فرص وأدلة وأدوات بالعربي', url: url };
      function copyLink() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { toast('اتنسخ لينك الصفحة'); }, function () { toast('انسخ اللينك من شريط العنوان'); });
        } else {
          toast('انسخ اللينك من شريط العنوان');
        }
      }
      if (navigator.share) {
        navigator.share(data).catch(function (err) {
          /* لو المستخدم قفل نافذة المشاركة مش بنعمل حاجة، لكن لو المشاركة نفسها فشلت بننسخ اللينك */
          if (err && err.name === 'AbortError') return;
          copyLink();
        });
      } else {
        copyLink();
      }
    });
  }

  /* ---------- التثبيت على الشاشة ---------- */
  var inst = document.getElementById('rfInstall');
  var deferred = null;
  var standalone = false;
  try {
    standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  } catch (e) {}

  function labelInstalled() {
    if (!inst) return;
    inst.textContent = '✓ مثبَّت على الشاشة';
    inst.classList.add('is-installed');
  }
  if (standalone) labelInstalled();

  /* سفاري على iOS مبيطلقش beforeinstallprompt، فبنوري زرار الإضافة
     اللي بيشرح الخطوات اليدوية بدل ما نخليه مخفي للأبد */
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (inst && !standalone && isIOS) inst.classList.add('ready');

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (inst && !standalone) inst.classList.add('ready');
  });
  window.addEventListener('appinstalled', function () { deferred = null; labelInstalled(); toast('روافد اتضاف على الشاشة'); });

  if (inst) {
    inst.addEventListener('click', function () {
      if (standalone) { toast('روافد مثبَّت بالفعل على شاشتك'); return; }
      function instructions() {
        var iOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        toast(iOS
          ? 'من زر المشاركة في سفاري اختار «إضافة إلى الشاشة الرئيسية»'
          : 'من قائمة المتصفح (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»');
      }
      if (deferred) {
        var d = deferred;
        deferred = null;
        try { d.prompt(); } catch (e) { instructions(); return; }
        d.userChoice.then(function () {}, function () {});
        return;
      }
      instructions();
    });
  }

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();

/* sami-lang-kit v1 — التسميات الإنجليزية لأدوات الصفحة لما لغة الصفحة مش عربي. لا طلبات شبكة. */
(function () {
  if (window.__samiLangKit) return; window.__samiLangKit = 1;
  if (/^ar/i.test(document.documentElement.lang || 'ar')) return;
  var M = {
    'حجم الخط':'Text size','شكل الخلفية':'Background','لون الموقع':'Site colour','اللون':'Colour',
    'تباين عالي:':'High contrast:','رجوع للحجم العادي':'Back to normal size','قفل':'Lock',
    'أحمر':'Red','أخضر':'Green','أزرق':'Blue','افتراضي':'Default','الافتراضي':'Default',
    'برتقالي':'Orange','بنفسجي':'Purple','تركواز':'Teal','تغيير لون الموقع':'Change site colour',
    'حجم الخط والتباين':'Text size and contrast','داكن':'Dark','ذهبي':'Gold','رملي':'Sand',
    'شغال':'On','متوقف':'Off','فاتح':'Light','أدوات الصفحة':'Page tools','رجوع':'Back',
    'تقدم':'Forward','لأعلى':'To top','لأسفل':'To bottom','القائمة':'Menu','الإعدادات':'Settings',
    'اللغة':'Language','ألوان الموقع':'Site colours','عادي':'Normal','برونزي':'Bronze',
    'زمردي':'Emerald','سماوي':'Sky','مسح البيانات وإعادة الضبط':'Clear data and reset',
    'ثبّت':'Install','تحميل التطبيق':'Download the app','العدادات':'Statistics',
    'زوار الموقع':'Visitors','تحميلات التطبيق':'App downloads','اليوم':'Today'
  };
  var SEL = ['.st-tools','.st-pop','.si-bar','.si-theme-pop','sami-a11y','[data-existing-a11y]'];
  function swapText(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var t = (n.nodeValue || '').trim();
      if (t && M[t]) n.nodeValue = n.nodeValue.replace(t, M[t]);
    }
    var els = root.querySelectorAll ? root.querySelectorAll('[title],[aria-label]') : [];
    for (var i = 0; i < els.length; i++) {
      ['title','aria-label'].forEach(function (a) {
        var v = els[i].getAttribute(a);
        if (v && M[v.trim()]) els[i].setAttribute(a, M[v.trim()]);
      });
    }
  }
  function run() {
    for (var i = 0; i < SEL.length; i++) {
      var list = document.querySelectorAll(SEL[i]);
      for (var j = 0; j < list.length; j++) swapText(list[j]);
    }
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(run, 120); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', soon);
  else soon();
  setTimeout(run, 600); setTimeout(run, 1600); setTimeout(run, 3000);
  try { new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();

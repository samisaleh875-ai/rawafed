/* © روافد ٢٠٢٦ — إشراف: سامي صالح — شريط التنقّل (رجوع · تقدم · أعلى · أسفل) + ترتيب الفوتر والعدادات.
   المصدر الوحيد: shared/sami-ui.js — بيتنزّل على كل المواقع زي ما هو. */
(function () {
  'use strict';
  if (window.__samiUiLoaded) return;
  window.__samiUiLoaded = true;

  var COUNTER_SEL = '[data-counter],.counter,#counter,.counters,#counters,[id*="count"],[class*="counter"],[class*="counts"],[class*="visit"]';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* شريط التنقّل — رجوع/تقدم في التاريخ، وأعلى/أسفل في الصفحة */
  function mountNav() {
    if (document.querySelector('.samiui-nav')) return;
    var nav = document.createElement('div');
    nav.className = 'samiui-nav';
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', 'تنقّل سريع');
    var mk = function (label, title, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.title = title; b.setAttribute('aria-label', title);
      b.addEventListener('click', fn);
      nav.appendChild(b); return b;
    };
    var back = mk('→', 'رجوع', function () { history.back(); });
    var fwd = mk('←', 'تقدّم', function () { history.forward(); });
    var up = mk('↑', 'أعلى الصفحة', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var down = mk('↓', 'أسفل الصفحة', function () { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); });
    var sync = function () {
      back.disabled = history.length < 2;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      up.disabled = window.scrollY <= 4;
      down.disabled = max <= 4 || window.scrollY >= max - 4;
    };
    window.addEventListener('scroll', sync, { passive: true });
    document.body.appendChild(nav);

    /* ٢٣ ديسمبر ٢٠٢٦ (قرار سامي): مفيش أي عنصر عائم فوق المحتوى.
       زر الوصولية (SAMI-A11Y) بيتنقل جوه الشريط السفلي كزر خامس بنفس مقاس الأسهم. */
    var dockA11y = function () {
      var host = document.querySelector('sami-a11y');
      if (!host) return;
      if (host.parentElement !== nav) nav.appendChild(host);
      host.setAttribute('data-mounted', '');
      host.setAttribute('data-in-nav', '');
      host.style.setProperty('position', 'static', 'important');
      host.style.setProperty('inset', 'auto', 'important');
      host.style.setProperty('top', 'auto', 'important');
      host.style.setProperty('bottom', 'auto', 'important');
      host.style.setProperty('display', 'inline-flex', 'important');
      host.style.setProperty('align-items', 'center', 'important');
      host.style.setProperty('justify-content', 'center', 'important');
      host.style.setProperty('margin', '0', 'important');
      host.style.setProperty('z-index', 'auto', 'important');
    };
    dockA11y();
    setTimeout(dockA11y, 120); setTimeout(dockA11y, 600); setTimeout(dockA11y, 1600);
    window.addEventListener('load', dockA11y);
    if (window.MutationObserver) { try { new MutationObserver(dockA11y).observe(document.body, { childList: true }); } catch (e) {} }
    var rafPending = false;
    window.addEventListener('scroll', function () {
      if (rafPending) return; rafPending = true;
      requestAnimationFrame(function () { rafPending = false; dockA11y(); });
    }, { passive: true });
    sync();

    /* مساحة أسفل الصفحة = ارتفاع الشريط الحقيقي بالظبط، مقيس وقت التشغيل
       (مش رقم مكتوب بالإيد)، وبتتحدّث لو الشريط أو الشاشة اتغيّروا */
    var applyPad = function () {
      var h = Math.ceil(nav.getBoundingClientRect().height) + 12;
      document.body.style.setProperty('padding-bottom', h + 'px', 'important'); // بعض المواقع عندها padding-bottom!important
      nav.setAttribute('data-h', String(h));
    };
    applyPad();
    window.addEventListener('resize', applyPad);
    window.addEventListener('orientationchange', applyPad);
    if (window.ResizeObserver) { try { new ResizeObserver(applyPad).observe(nav); } catch (e) {} }
  }

  /* الفوتر: العدادات صغيرة وآخر حاجة، وبعدها الحقوق */
  function fixFooter() {
    var footer = document.querySelector('footer, .footer, #footer');
    if (!footer) return;
    footer.classList.add('samiui-footer');
    var counters = Array.prototype.slice.call(footer.querySelectorAll(COUNTER_SEL));
    if (!counters.length) return;
    // كل عناصر العدّاد في صندوق واحد، آخر حاجة قبل الحقوق
    var box = footer.querySelector('.samiui-counters');
    if (!box) {
      box = document.createElement('div');
      box.className = 'samiui-counters';
      footer.appendChild(box);
    }
    counters.forEach(function (el) {
      if (el.closest('.samiui-counters') === box && el.parentElement === box) return;
      if (el.closest('.samiui-counters') && el.closest('.samiui-counters') !== box) return;
      box.appendChild(el);
    });
    var copy = footer.querySelector('.samiui-copy, .copyright, [class*="copyright"], [id*="copyright"]');
    if (!copy) {
      // مواقع بتحط الحقوق في <span> من غير كلاس — نلاقيها بالنص
      var cands = footer.querySelectorAll('span,p,div,small');
      for (var i = 0; i < cands.length; i++) {
        var t = (cands[i].textContent || '').trim();
        if (cands[i].children.length === 0 && t && /©|جميع الحقوق|الحقوق محفوظة|all rights reserved/i.test(t)) { copy = cands[i]; break; }
      }
    }
    if (copy) {
      // العدادات آخر حاجة قبل الحقوق مباشرة، في نفس المكان اللي فيه الحقوق
      copy.parentElement.insertBefore(box, copy);
    } else footer.appendChild(box);
  }

  ready(function () {
    try { fixFooter(); } catch (e) {}
    try { mountNav(); } catch (e) {}
    // عدّادات بعض المواقع بتتحقن بعد التحميل — نعيد الترتيب بعدها
    window.addEventListener('load', function () { try { fixFooter(); } catch (e) {} });
    setTimeout(function () { try { fixFooter(); } catch (e) {} }, 1500);
  });
})();

(function () {
  var me = document.currentScript;
  var CFG = {
    site: (me && me.getAttribute('data-site')) || '',
    apk: (me && me.getAttribute('data-apk')) || '',
    apkLabel: (me && me.getAttribute('data-apk-label')) || '⬇️ حمّل التطبيق (APK)',
    counter: (me && me.getAttribute('data-counter')) || '',
    rawabeti: 'https://samisaleh875-ai.github.io/rawabti/'
  };
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  var CSS = ''
    + '.sami-fo{flex:1 0 100%;width:100%;grid-column:1/-1;box-sizing:border-box;clear:both;margin:18px auto 0;max-width:760px;padding:14px 10px 6px;text-align:center;font-family:inherit;line-height:1.9;border-top:1px solid rgba(128,128,128,.25)}'
    + '.sami-fo{display:block!important}'+ '.sami-fo>*{margin:6px 0;display:block;width:100%;max-width:100%;box-sizing:border-box}'+ '.sami-cnt{text-align:center}'
    + '.sami-fo .sami-apk{display:inline-block;padding:9px 18px;border-radius:999px;background:#b8860b;color:#fff;font-weight:700;text-decoration:none}'
    + '.sami-fo .sami-links{font-size:14px;opacity:.92}'
    + '.sami-fo .sami-links a{color:inherit;text-decoration:none;border-bottom:1px dotted rgba(128,128,128,.6)}'
    + '.sami-fo .sami-copy{font-size:13.5px;opacity:.85;margin-top:10px}'
    + '.sami-nav{position:fixed;left:10px;bottom:16px;z-index:2147482000;display:flex;flex-direction:column;gap:8px}' + '@media (max-width:600px){.sami-nav{left:50%;right:auto;transform:translateX(-50%);bottom:10px;flex-direction:row;padding:6px;border-radius:999px;background:rgba(18,14,26,.94);border:1px solid rgba(255,255,255,.14)} .sami-fo{padding-bottom:70px} body>div{min-width:0!important;max-width:100vw!important}}'
    + '.sami-nav button{min-width:44px;min-height:44px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(20,20,20,.72);color:#fff;font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)}'
    + '.sami-nav button:active{transform:scale(.94)}'
    + '@media(min-width:900px){.sami-nav{bottom:24px}}';

  function norm(t) { return (t || '').replace(/\s+/g, ' ').trim(); }
  function has(t, re) { return re.test(t); }

  ready(function () {
    try {
      var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      /* ممنوع لمس تخطيط body: كان بيكسر أي موقع body بتاعه flex column */

      var footer = document.querySelector('footer') || document.querySelector('[role=contentinfo]');
      if (!footer) {
        var cands = [].slice.call(document.querySelectorAll('div,p,section')).filter(function (el) {
          var t = norm(el.textContent);
          return has(t, /©/) && t.length < 400 && el.querySelectorAll('a').length <= 12;
        });
        footer = cands.length ? cands[cands.length - 1] : null;
      }
      if (!footer) footer = document.body;

      var moved = [];
      function take(el) { if (el && el.parentNode && moved.indexOf(el) < 0) { moved.push(el); el.parentNode.removeChild(el); } return el; }

      // existing pieces
      var apkEl = footer.querySelector('a[href*=".apk"], a[data-app-download]');
      var copyEl = null, linkEl = null, cntEl = null;
      var kids = [].slice.call(footer.querySelectorAll('p,div,span,small,li,section'));
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i], t = norm(el.textContent);
        if (!t || t.length > 300) continue;
        if (!copyEl && has(t, /©/) && el.children.length <= 3) copyEl = el;
        if (!linkEl && has(t, /سياسة الخصوصية|الشروط|شروط الاستخدام|اتصل بنا|تواصل معنا|روابطي|Privacy/i) && el.querySelectorAll('a').length >= 1) linkEl = el;
        if (!cntEl && has(t, /زائر|زيارة|زوار|تحميل|views|visitor/i) && /[0-9٠-٩]/.test(t) && el.querySelectorAll('a').length <= 2) cntEl = el;
      }
      var shadowCounter = document.getElementById('sami-counter');

      var box = document.createElement('div');
      box.className = 'sami-fo';

      // 1) APK
      if (apkEl) { take(apkEl); apkEl.classList.add('sami-apk'); box.appendChild(apkEl); }
      else if (CFG.apk) {
        var a = document.createElement('a');
        a.href = CFG.apk; a.setAttribute('download', ''); a.className = 'sami-apk'; a.textContent = CFG.apkLabel;
        box.appendChild(a);
      }

      // 2) counters
      var cntHost = document.createElement('div');
      cntHost.className = 'sami-cnt';
      box.appendChild(cntHost);
      if (shadowCounter && shadowCounter.parentNode) { shadowCounter.parentNode.removeChild(shadowCounter); cntHost.appendChild(shadowCounter); }
      else if (cntEl) { take(cntEl); cntHost.appendChild(cntEl); }
      else if (CFG.counter) {
        var cs = document.createElement('script');
        cs.src = 'https://sami-stats.samisaleh875.workers.dev/c.js?site=' + encodeURIComponent(CFG.counter);
        cntHost.appendChild(cs);
      } else { cntHost.style.display = 'none'; }

      // 3) links row
      var linksRow = document.createElement('div');
      linksRow.className = 'sami-links';
      if (linkEl) { take(linkEl); linksRow.appendChild(linkEl); }
      else { linksRow.appendChild(document.createTextNode('')); }
      var hasRaw = /روابطي/.test(norm(linksRow.textContent));
      if (!hasRaw) {
        if (linksRow.textContent.trim()) linksRow.appendChild(document.createTextNode(' · '));
        var r = document.createElement('a'); r.href = CFG.rawabeti; r.textContent = 'روابطي'; r.target = '_blank'; r.rel = 'noopener';
        linksRow.appendChild(r);
      }
      box.appendChild(linksRow);

      // 4) copyright last
      var copy = document.createElement('div');
      copy.className = 'sami-copy';
      if (copyEl) { take(copyEl); copy.appendChild(copyEl); }
      else copy.textContent = '© ' + (new Date().getFullYear()) + ' سامي صالح — جميع الحقوق محفوظة';
      box.appendChild(copy);

      footer.appendChild(box);
      try { footer.style.paddingBottom = '104px'; } catch (e) {}

      function keepCounter() {
        var c = document.getElementById('sami-counter');
        var host = document.querySelector('.sami-cnt');
        if (c && host && c.parentNode !== host) { host.appendChild(c); }
      }
      keepCounter();
      [300, 900, 1800, 3000].forEach(function (d) { setTimeout(keepCounter, d); });
      try {
        var mo = new MutationObserver(function () { keepCounter(); });
        mo.observe(footer, { childList: true, subtree: false });
        setTimeout(function () { mo.disconnect(); }, 6000);
      } catch (e) {}

      // nav buttons
      if (!document.querySelector('.sami-nav')) {
        var nav = document.createElement('div');
        nav.className = 'sami-nav';
        nav.setAttribute('dir', 'ltr');
        /* قرار main (٢٠ ديسمبر): «أعلى الصفحة» بس. المتصفح فيه رجوع/تقدم، والتمرير بالإصبع أسرع */
        var defs = [
          ['↑', 'أعلى الصفحة', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }]
        ];
        defs.forEach(function (d) {
          var b = document.createElement('button');
          b.type = 'button'; b.textContent = d[0]; b.title = d[1];
          b.setAttribute('aria-label', d[1]);
          b.addEventListener('click', d[2]);
          nav.appendChild(b);
        });
        document.body.appendChild(nav);
        (function lift() {
          try {
            var t = document.querySelector('.st-tools');
            if (!t || getComputedStyle(t).position !== 'fixed') return false;
            var th = Math.round(t.getBoundingClientRect().height) || 0;
            if (!th) return false;
            nav.style.bottom = (th + 16) + 'px';
            var fo = document.querySelector('.sami-fo');
            if (fo) fo.style.paddingBottom = (th + 78) + 'px';
            return true;
          } catch (e) { return false; }
        })();
        [400, 1200, 2500].forEach(function (ms) {
          setTimeout(function () {
            try {
              var n = document.querySelector('.sami-nav'), t = document.querySelector('.st-tools');
              if (!n || !t || getComputedStyle(t).position !== 'fixed') return;
              var th = Math.round(t.getBoundingClientRect().height) || 0;
              if (th && n.style.bottom !== (th + 16) + 'px') n.style.bottom = (th + 16) + 'px';
              var fo = document.querySelector('.sami-fo');
              if (th && fo && fo.style.paddingBottom !== (th + 78) + 'px') fo.style.paddingBottom = (th + 78) + 'px';
            } catch (e) { }
          }, ms);
        });
      }
    } catch (e) { }
  });
})();

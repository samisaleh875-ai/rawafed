/* سامي — أزرار الواجهة المشتركة (ES5). ٢٠ ديسمبر ٢٠٢٦ — نسخة ٥
   (١) زر «أضف للمفضلة» #stdFav — يحفظ ويغيّر النص و aria-pressed.
   (٢) البحث: يفلتر كروت الصفحة الحالية، ويحدّث عدّاد القسم، ويخفي الأقسام اللي مالهاش نتايج،
       وبيعرض رسالة + زرار مسح لو مفيش أي نتيجة. مش بيمنع مسار بحث حقيقي لو الموقع عنده واحد.
   آمن على أي صفحة مفيهاش الأزرار. */
(function () {
  'use strict';

  /* ── ١) المفضلة ───────────────────────────────────────────── */
  var fav = document.getElementById('stdFav');
  if (fav && !fav.getAttribute('data-wired')) {
    fav.setAttribute('data-wired', '1');
    var KEY = 'sami.fav.' + location.pathname;
    var isOn = function () { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
    var paint = function () {
      var on = isOn();
      fav.setAttribute('aria-pressed', on ? 'true' : 'false');
      fav.setAttribute('aria-label', on ? 'إزالة من المفضلة' : 'أضف للمفضلة');
      fav.setAttribute('title', on ? 'إزالة من المفضلة' : 'أضف للمفضلة');
      var lbl = fav.querySelector('span');
      if (lbl) { lbl.textContent = on ? 'في المفضلة ✓' : 'أضف للمفضلة'; }
    };
    fav.addEventListener('click', function () {
      try { if (isOn()) { localStorage.removeItem(KEY); } else { localStorage.setItem(KEY, '1'); } } catch (e) {}
      paint();
    });
    paint();
  }

  /* ── ٢) البحث ─────────────────────────────────────────────── */
  var AR = /[\u064B-\u0652\u0670\u0640]/g;
  function norm(s) {
    return String(s || '').replace(AR, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ').toLowerCase();
  }

  function searchInput() {
    return document.getElementById('stdQ') ||
      document.querySelector('input[type="search"]') ||
      document.querySelector('input[type="text"]');
  }

  var SEL = ['.card', 'article', '.item', '.tool', '.service'];

  function items() {
    var pool = [];
    for (var s = 0; s < SEL.length; s++) {
      var all = [].slice.call(document.querySelectorAll(SEL[s]));
      if (all.length < 4) continue;
      for (var i = 0; i < all.length; i++) pool.push(all[i]);
    }
    var out = [];
    for (var a = 0; a < pool.length; a++) {
      var nested = false;
      for (var b = 0; b < pool.length; b++) {
        if (a !== b && pool[b] !== pool[a] && pool[b].contains(pool[a])) { nested = true; break; }
      }
      if (!nested && out.indexOf(pool[a]) < 0) out.push(pool[a]);
    }
    return out.length >= 4 ? out : [];
  }

  /* القسم: أقرب SECTION، وإلا أقرب أب فيه عنوان (h1..h4) بره كل الكروت */
  var CUR = [];
  function inItem(node) {
    for (var i = 0; i < CUR.length; i++) if (CUR[i].contains(node)) return true;
    return false;
  }
  function sectionOf(el) {
    var n = el.parentNode, depth = 0;
    while (n && n.nodeType === 1 && depth < 10) {
      if (n.tagName === 'SECTION') return n;
      n = n.parentNode; depth++;
    }
    n = el.parentNode; depth = 0;
    while (n && n.nodeType === 1 && depth < 8) {
      var hs = n.querySelectorAll('h1,h2,h3,h4');
      for (var i = 0; i < hs.length; i++) {
        if (!el.contains(hs[i]) && !inItem(hs[i])) return n;
      }
      n = n.parentNode; depth++;
    }
    return null;
  }

  function numOf(txt) {
    var m = String(txt || '').match(/[\u0660-\u0669\d]{2,}/);
    if (!m) return null;
    var s = m[0], out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      out += (c >= 1632 && c <= 1641) ? String(c - 1632) : s.charAt(i);
    }
    return { raw: m[0], val: parseInt(out, 10), idx: m.index };
  }

  var state = { on: false };

  function restore() {
    var hid = document.querySelectorAll('[data-sami-hid]');
    for (var i = 0; i < hid.length; i++) {
      hid[i].style.display = hid[i].getAttribute('data-sami-hid');
      hid[i].removeAttribute('data-sami-hid');
    }
    var its = document.querySelectorAll('[data-sami-d0]');
    for (var j = 0; j < its.length; j++) {
      its[j].style.display = its[j].getAttribute('data-sami-d0');
      its[j].removeAttribute('data-sami-d0');
    }
    var cnt = document.querySelectorAll('[data-sami-cnt]');
    for (var k = 0; k < cnt.length; k++) {
      cnt[k].setAttribute('data-sami-cnum', '');
      cnt[k].innerHTML = cnt[k].getAttribute('data-sami-cnt');
      cnt[k].removeAttribute('data-sami-cnt');
    }
    var st = document.getElementById('samiSearchStatus');
    if (st && st.parentNode) st.parentNode.removeChild(st);
    state.on = false;
  }

  function status(host, q, n) {
    var st = document.getElementById('samiSearchStatus');
    if (!st) {
      st = document.createElement('div');
      st.id = 'samiSearchStatus';
      st.setAttribute('role', 'status');
      st.setAttribute('aria-live', 'polite');
      st.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0;' +
        'padding:12px 16px;border-radius:12px;font:600 15px/1.6 system-ui,Tahoma,sans-serif;' +
        'background:rgba(127,127,127,.12);border:1px solid rgba(127,127,127,.35);';
      if (host && host.parentNode) host.parentNode.insertBefore(st, host);
      else document.body.insertBefore(st, document.body.firstChild);
    }
    st.textContent = '';
    var t = document.createElement('span');
    t.textContent = n > 0
      ? (n + ' نتيجة عن «' + q + '»')
      : ('مفيش نتيجة عن «' + q + '» — جرّب كلمة تانية');
    st.appendChild(t);
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'مسح البحث';
    b.style.cssText = 'cursor:pointer;border:0;border-radius:9px;padding:6px 14px;font:inherit;' +
      'background:rgba(127,127,127,.25);color:inherit;';
    b.addEventListener('click', function () {
      var inp = searchInput();
      if (inp) { inp.value = ''; try { inp.focus(); } catch (e) {} }
      restore();
    });
    st.appendChild(b);
    return st;
  }

  function apply(q) {
    var list = items();
    var inp = searchInput();
    if (!list.length) { if (inp) { try { inp.focus(); } catch (e) {} } return -1; }
    var nq = norm(q);
    if (!nq) { if (state.on) restore(); return -1; }

    /* إرجاع الحالة السابقة قبل الفلترة الجديدة */
    var prevHid = document.querySelectorAll('[data-sami-hid]');
    for (var h = 0; h < prevHid.length; h++) {
      prevHid[h].style.display = prevHid[h].getAttribute('data-sami-hid');
      prevHid[h].removeAttribute('data-sami-hid');
    }
    var prevCnt = document.querySelectorAll('[data-sami-cnt]');
    for (var c0 = 0; c0 < prevCnt.length; c0++) {
      prevCnt[c0].innerHTML = prevCnt[c0].getAttribute('data-sami-cnt');
      prevCnt[c0].removeAttribute('data-sami-cnt');
    }

    CUR = list;
    var shown = 0, secMap = [], i, it;
    for (i = 0; i < list.length; i++) {
      it = list[i];
      if (it.getAttribute('data-sami-d0') === null) {
        it.setAttribute('data-sami-d0', it.style.display || '');
      }
      var hit = norm(it.textContent).indexOf(nq) >= 0;
      it.style.display = hit ? it.getAttribute('data-sami-d0') : 'none';
      if (hit) shown++;
      var sec = sectionOf(it);
      if (sec) {
        var rec = null;
        for (var s2 = 0; s2 < secMap.length; s2++) if (secMap[s2].sec === sec) { rec = secMap[s2]; break; }
        if (!rec) { rec = { sec: sec, total: 0, shown: 0 }; secMap.push(rec); }
        rec.total++;
        if (hit) rec.shown++;
      }
    }

    /* عدّاد القسم + إخفاء القسم الفاضي */
    for (var m = 0; m < secMap.length; m++) {
      var sc = secMap[m], hs = sc.sec.querySelectorAll('h1,h2,h3,h4');
      for (var h2 = 0; h2 < hs.length; h2++) {
        var head = hs[h2];
        if (sc.sec.contains(list[0]) && head.contains(list[0])) continue;
        var nm = numOf(head.textContent);
        if (!nm || nm.val !== sc.total) continue;
        if (head.getAttribute('data-sami-cnt') === null) {
          head.setAttribute('data-sami-cnt', head.innerHTML);
        }
        var html = head.getAttribute('data-sami-cnt');
        head.innerHTML = html.split(nm.raw).join(String(sc.shown));
        break;
      }
      if (sc.shown === 0 && sc.total < list.length) {
        sc.sec.setAttribute('data-sami-hid', sc.sec.style.display || '');
        sc.sec.style.display = 'none';
      }
    }

    var anchor = sectionOf(list[0]) || list[0];
    var st = status(anchor, q, shown);
    if (st && st.scrollIntoView) {
      try { st.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e2) { st.scrollIntoView(); }
    }
    state.on = true;
    return shown;
  }

  var timer = 0;
  function debounced(q) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () { apply(q); }, 220);
  }

  /* لو الصفحة ليها مسار بحث حقيقي (action فيه search) سيبها تنقّل زي ما هي */
  var formEl = document.getElementById('stdSearchForm');
  var hasRoute = !!(formEl && /search/i.test(formEl.getAttribute('action') || ''));

  var inp0 = hasRoute ? null : searchInput();
  if (inp0 && !inp0.getAttribute('data-sami-search')) {
    inp0.setAttribute('data-sami-search', '1');
    inp0.addEventListener('input', function () { debounced(inp0.value); });
    inp0.addEventListener('keyup', function (e) {
      if (e.keyCode === 27) { inp0.value = ''; apply(''); }
    });
  }

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.querySelector || !f.querySelector('input[type="search"],#stdQ')) return;
    if (hasRoute) return;
    var i1 = f.querySelector('#stdQ') || f.querySelector('input[type="search"]');
    apply(i1 ? i1.value : '');
  }, true);

  var btns = [].slice.call(document.querySelectorAll('button,a[role="button"],a'));
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      if (b.id === 'stdFav' || b.getAttribute('data-wired-search')) return;
      var label = (b.getAttribute('aria-label') || '') + ' ' + (b.textContent || '');
      if (!/ابحث|بحث|search/i.test(label)) return;
      b.setAttribute('data-wired-search', '1');
      b.addEventListener('click', function () {
        if (hasRoute) return;
        var inp = searchInput();
        if (!inp) return;
        var q = (inp.value || '').trim();
        if (q) { if (apply(q) >= 0) return; }
        try { inp.focus(); } catch (e) {}
        try { inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e2) { inp.scrollIntoView(); }
      });
    })(btns[i]);
  }
})();

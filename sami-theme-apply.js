/* © سامي صالح — طبقة السمة الواحدة (قبل الرسم)
   سمة واحدة على <html>: data-jqt للّون، وdata-mode للّيل/النهار.
   مفتاحان فقط: sami.color و sami.mode. أي قيمة قديمة مش في القائمة بتترمي ويرجع الافتراضي. */
(function () {
  var CK = 'sami.color', MK = 'sami.mode', DEF = 'bronze';
  var VALID = { bronze: 1, gold: 1, emerald: 1, sky: 1, sand: 1, olive: 1, rose: 1, amber: 1, turquoise: 1, violet: 1 };
  function color() {
    try {
      var v = localStorage.getItem(CK);
      if (v && !VALID[v]) { localStorage.removeItem(CK); return DEF; }
      return v || DEF;
    } catch (e) { return DEF; }
  }
  function mode() { try { return localStorage.getItem(MK) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function paint() {
    var r = document.documentElement;
    r.setAttribute('data-jqt', color());
    r.setAttribute('data-mode', mode());
    r.removeAttribute('data-theme');
  }
  paint();
  document.addEventListener('sami:color', paint);
  document.addEventListener('sami:mode', paint);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
})();

/* لوحة الأدوات: زرار في صف أدوات الهيدر (sh-tools اللي بيبنيه sami-header.js)،
   واللوحة بتتركّب على السلوت — مش عايمة ومش جوه أي عنصر فيه backdrop-filter.
   sami-a11y.js بيتحمّل من الـHTML قبل ما الهيدر يتبني، فبيوصل قبل السلوت؛
   بنعيد تحميله مرة واحدة بعد ما السلوت يبقى في مكانه. */
(function () {
  var done = false;
  function ensureScript() {
    if (document.querySelector('sami-a11y')) { done = true; return; }
    var old = document.querySelectorAll('script[data-a11y-retry]');
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var s = document.createElement('script');
    s.src = '/rawafed/sami-a11y.js?v=20261226a11y2';
    s.defer = true;
    s.setAttribute('data-mount', 'accessibility-slot');
    s.setAttribute('data-a11y-retry', '1');
    document.body.appendChild(s);
    done = true;
  }
  function pickHost(allowFallback) {
    var tools = document.querySelector('.sh-tools') || document.querySelector('header .tools') ||
                document.querySelector('header .top-in');
    if (tools) return tools;
    if (!allowFallback) return null;
    return document.querySelector('header.site') || document.querySelector('header') || null;
  }
  function tryMount(allowFallback) {
    var host = pickHost(allowFallback);
    if (!host) return false;
    var slot = document.getElementById('accessibility-slot');
    if (!slot) {
      slot = document.createElement('span');
      slot.id = 'accessibility-slot';
      slot.className = 'a11y-slot';
    }
    if (slot.parentElement !== host && !host.contains(slot) && !slot.contains(host)) host.appendChild(slot);
    return slot.parentElement === host;
  }
  function loadA11y() {
    if (document.querySelector('sami-a11y') || document.querySelector('script[data-a11y]')) return;
    var s = document.createElement('script');
    s.src = '/rawafed/sami-a11y.js?v=20261226a11y5';
    s.defer = true;
    s.setAttribute('data-mount', 'accessibility-slot');
    s.setAttribute('data-a11y', '1');
    (document.body || document.head).appendChild(s);
  }
  var n = 0;
  var t = setInterval(function () {
    n++;
    if (tryMount(false) || (n > 14 && tryMount(true))) { clearInterval(t); loadA11y(); }
    else if (n > 40) clearInterval(t);
  }, 150);
})();

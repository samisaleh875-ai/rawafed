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
   الهيدر بيتبني بعد السكربت ده، فبنستنى ظهور الصف بدل ما نركّب على header فاضي. */
(function () {
  function slotIn(host) {
    var slot = document.getElementById('accessibility-slot');
    if (!slot) {
      slot = document.createElement('span');
      slot.id = 'accessibility-slot';
      slot.className = 'a11y-slot';
    }
    if (slot.parentElement !== host) host.appendChild(slot);
    if (document.querySelector('script[data-a11y]')) return;
    var s = document.createElement('script');
    s.src = '/rawafed/sami-a11y.js?v=20261226a11y';
    s.defer = true;
    s.setAttribute('data-mount', 'accessibility-slot');
    s.setAttribute('data-a11y', '1');
    document.body.appendChild(s);
  }
  function tryMount() {
    var host = document.querySelector('.sh-tools') || document.querySelector('header .tools') ||
               document.querySelector('header .top-in') || document.querySelector('header.site') ||
               document.querySelector('header');
    if (host) { slotIn(host); return true; }
    return false;
  }
  if (!tryMount()) {
    var n = 0;
    var t = setInterval(function () {
      n++;
      if (tryMount() || n > 40) clearInterval(t);
    }, 150);
  }
})();

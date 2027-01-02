/* © روافد ٢٠٢٦ — إشراف: سامي صالح — طبقة السمة الواحدة (قبل الرسم)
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

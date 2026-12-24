/* بوصلة — دليل أدوات AI: بحث وفلترة */
(function () {
  var q = document.getElementById('aq');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.fchip[data-f]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.atool'));
  var secs = Array.prototype.slice.call(document.querySelectorAll('.acat'));
  var count = document.getElementById('acount');
  var empty = document.getElementById('aempty');
  if (!cards.length) return;

  var state = { cat: 'all', cardOnly: false, text: '' };

  function apply() {
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = state.cat === 'all' || c.getAttribute('data-cat') === state.cat;
      var okCard = !state.cardOnly || c.getAttribute('data-card') === 'no';
      var okText = !state.text || (c.getAttribute('data-q') || '').indexOf(state.text) > -1;
      var show = okCat && okCard && okText;
      c.hidden = !show;
      if (show) shown++;
    });
    secs.forEach(function (s) {
      var any = s.querySelectorAll('.atool:not([hidden])').length > 0;
      s.hidden = !any;
    });
    if (count) {
      var tpl = (shown === 1 && count.getAttribute('data-tpl1')) || count.getAttribute('data-tpl') || '{n}';
      count.textContent = tpl.replace('{n}', shown);
    }
    if (empty) empty.hidden = shown !== 0;
  }

  chips.forEach(function (ch) {
    ch.addEventListener('click', function () {
      var f = ch.getAttribute('data-f');
      if (f === 'card') {
        state.cardOnly = !state.cardOnly;
        ch.classList.toggle('on', state.cardOnly);
      } else {
        state.cat = f;
        chips.forEach(function (o) { if (o.getAttribute('data-f') !== 'card') o.classList.remove('on'); });
        ch.classList.add('on');
      }
      apply();
    });
  });

  if (q) {
    var t;
    q.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        state.text = q.value.trim().toLowerCase();
        apply();
      }, 120);
    });
  }
  apply();
})();

/* بوصلة — فلتر داخل صفحة التصنيف */
(function () {
  var grid = document.querySelector('.grid');
  if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll('.card'));
  if (cards.length < 12) return;
  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  var T = {
    ar: ['ابحث في هذا التصنيف…', 'أداة معروضة', 'مفيش أداة بالاسم ده'],
    en: ['Search this category…', 'tools shown', 'No tool matches that'],
    fr: ['Rechercher dans cette catégorie…', 'outils affichés', 'Aucun outil ne correspond'],
    es: ['Buscar en esta categoría…', 'herramientas mostradas', 'Ninguna herramienta coincide'],
    de: ['Diese Kategorie durchsuchen…', 'Tools angezeigt', 'Kein Tool passt dazu'],
    tr: ['Bu kategoride ara…', 'araç gösteriliyor', 'Eşleşen araç yok'],
    ur: ['اس زمرے میں تلاش کریں…', 'ٹولز دکھائے گئے', 'کوئی ٹول نہیں ملا'],
    id: ['Cari di kategori ini…', 'alat ditampilkan', 'Tidak ada alat yang cocok'],
    ru: ['Поиск в этой категории…', 'инструментов показано', 'Ничего не найдено']
  };
  var t = T[lang] || T.en;

  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[ًٌٍَُِّْ]/g, '').replace(/[\u0640]/g, '');
  }

  var box = document.createElement('div');
  box.className = 'catfilter';
  box.innerHTML = '<input type="search" id="catq" placeholder="' + t[0] + '" aria-label="' + t[0] + '" autocomplete="off">' +
                  '<span class="catcount" id="catcount"></span>';
  var anchor = document.querySelector('.secsub');
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
  else grid.parentNode.insertBefore(box, grid);

  var inp = box.querySelector('#catq'), cnt = box.querySelector('#catcount');

  function apply() {
    var q = norm(inp.value.trim());
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var hit = !q || norm(c.textContent).indexOf(q) > -1;
      c.style.display = hit ? '' : 'none';
      if (hit) shown++;
    }
    if (q) cnt.textContent = shown + ' ' + t[1];
    else cnt.textContent = cards.length + ' ' + t[1];
    var empty = document.getElementById('catempty');
    if (!shown) {
      if (!empty) {
        empty = document.createElement('p');
        empty.id = 'catempty';
        empty.className = 'catempty';
        empty.textContent = t[2];
        grid.parentNode.insertBefore(empty, grid.nextSibling);
      }
    } else if (empty) {
      empty.remove();
    }
  }
  inp.addEventListener('input', apply);
  try {
    var q0 = new URLSearchParams(location.search).get('q');
    if (q0) inp.value = q0;
  } catch (e) {}
  apply();
})();

/* news page UI: filter, instant search, save, share. No signup, no network. */
(function () {
  "use strict";
  if (window.__newsUI) return;
  var grid = document.querySelector(".block .grid") || document.querySelector(".grid");
  if (!grid) return;
  window.__newsUI = 1;

  var L = (document.documentElement.lang || "ar").toLowerCase().slice(0, 2);
  var D = {
    ar: { ph: "دوّر في الأخبار…", all: "الكل", saved: "محفوظاتي", save: "حفظ", savedOn: "محفوظ",
          share: "شارك", n: function (x) { return x + " خبر"; }, r: function (x) { return x + " نتيجة"; },
          none: "مفيش خبر بالبحث ده.", reset: "امسح البحث", copied: "اتنسخ لينك المصدر",
          nosave: "مفيش أخبار محفوظة لسه — اضغط «حفظ» على أي خبر." },
    en: { ph: "Search the news…", all: "All", saved: "Saved", save: "Save", savedOn: "Saved",
          share: "Share", n: function (x) { return x + " stories"; }, r: function (x) { return x + " results"; },
          none: "No story matches that search.", reset: "Clear search", copied: "Source link copied",
          nosave: "Nothing saved yet — tap “Save” on any story." },
    fr: { ph: "Chercher dans les actus…", all: "Tout", saved: "Enregistrés", save: "Enregistrer", savedOn: "Enregistré",
          share: "Partager", n: function (x) { return x + " actus"; }, r: function (x) { return x + " résultats"; },
          none: "Aucune actu ne correspond.", reset: "Effacer la recherche", copied: "Lien source copié",
          nosave: "Rien d’enregistré — touchez « Enregistrer »." },
    es: { ph: "Buscar en las noticias…", all: "Todo", saved: "Guardadas", save: "Guardar", savedOn: "Guardada",
          share: "Compartir", n: function (x) { return x + " noticias"; }, r: function (x) { return x + " resultados"; },
          none: "Ninguna noticia coincide.", reset: "Borrar búsqueda", copied: "Enlace de la fuente copiado",
          nosave: "Aún no has guardado nada — pulsa «Guardar»." }
  };
  var T = D[L] || D.en;
  var AR = L === "ar";
  function num(n) { try { return String(n); } catch (e) { return String(n); } }

  var SVG = {
    search: '<svg class="nic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h12v17l-6-4-6 4z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 14v5.5h14V14"/></svg>'
  };

  var KEY = "bs-news-saved-v1";
  function loadSaved() { try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function storeSaved(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  var saved = loadSaved();

  var cards = [].slice.call(grid.querySelectorAll(".card"));
  var data = cards.map(function (c) {
    var link = c.querySelector("h3 a") || c.querySelector(".cardlinks a");
    var badge = c.querySelector(".badge");
    var cat = badge ? badge.textContent.trim() : "";
    var title = link ? link.textContent.trim() : "";
    return { el: c, url: link ? link.getAttribute("href") : "", cat: cat, title: title,
             text: norm(title + " " + (c.textContent || "")) };
  });

  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[’'`]/g, "").replace(/\s+/g, " ").trim();
  }

  /* ---------- bar ---------- */
  var bar = document.createElement("div");
  bar.className = "nbar";
  var wrap = document.createElement("div");
  wrap.className = "wrap";
  var sbox = document.createElement("div");
  sbox.className = "nsearch";
  sbox.innerHTML = SVG.search + '<input type="search" id="nq" autocomplete="off" enterkeyhint="search" aria-label="' + T.ph + '" placeholder="' + T.ph + '"><button class="nclear" type="button" id="nqc" hidden aria-label="' + T.reset + '">×</button>';
  var chips = document.createElement("div");
  chips.className = "chips";
  var count = document.createElement("p");
  count.className = "ncount";
  count.setAttribute("aria-live", "polite");
  wrap.appendChild(sbox); wrap.appendChild(chips); wrap.appendChild(count);
  bar.appendChild(wrap);
  var block = grid.closest(".block") || grid.parentNode;
  /* inside the same wrapper as the grid, so the bar and the cards can never overlap */
  (grid.parentNode || block).insertBefore(bar, grid);

  var input = sbox.querySelector("#nq");
  var clearBtn = sbox.querySelector("#nqc");

  var cats = [], seen = {};
  data.forEach(function (d) {
    if (!d.cat) return;
    if (!(d.cat in seen)) { seen[d.cat] = 0; cats.push(d.cat); }
    seen[d.cat]++;
  });

  var active = "";
  function chip(label, value, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (value === active ? " on" : "");
    b.setAttribute("data-cat", value);
    b.innerHTML = label + ' <b>' + num(n) + "</b>";
    /* keep the tap from stealing focus and nudging the page under the sticky bar */
    b.addEventListener("mousedown", function (e) { e.preventDefault(); });
    b.addEventListener("click", function () {
      active = (active === value) ? "" : value;
      syncChips(); apply(); revealGrid(); scrollChipIntoView(b);
    });
    return b;
  }
  function syncChips() {
    [].slice.call(chips.children).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-cat") === active); });
  }
  function buildChips() {
    chips.innerHTML = "";
    chips.appendChild(chip(T.all, "", data.length));
    cats.forEach(function (c) { chips.appendChild(chip(c, c, seen[c])); });
    if (saved.length) chips.appendChild(chip(T.saved, "@saved", saved.length));
  }

  /* ---------- card actions ---------- */
  data.forEach(function (d) {
    var links = d.el.querySelector(".cardlinks") || d.el;
    var act = document.createElement("div");
    act.className = "nact";
    var s = document.createElement("button");
    s.type = "button"; s.className = "nbtn nsave";
    s.innerHTML = SVG.save + "<span>" + T.save + "</span>";
    s.setAttribute("aria-pressed", saved.indexOf(d.url) > -1 ? "true" : "false");
    if (saved.indexOf(d.url) > -1) { s.classList.add("on"); s.querySelector("span").textContent = T.savedOn; }
    s.addEventListener("click", function () {
      var i = saved.indexOf(d.url);
      if (i > -1) { saved.splice(i, 1); s.classList.remove("on"); s.querySelector("span").textContent = T.save; s.setAttribute("aria-pressed", "false"); }
      else { saved.push(d.url); s.classList.add("on"); s.querySelector("span").textContent = T.savedOn; s.setAttribute("aria-pressed", "true"); toast(T.savedOn); }
      storeSaved(saved); buildChips(); apply();
    });
    var sh = document.createElement("button");
    sh.type = "button"; sh.className = "nbtn nshare";
    sh.innerHTML = SVG.share + "<span>" + T.share + "</span>";
    sh.addEventListener("click", function () { share(d.url, d.title); });
    act.appendChild(s); act.appendChild(sh);
    links.appendChild(act);
  });

  /* ---------- filtering ---------- */
  var empty = document.createElement("div");
  empty.className = "nempty"; empty.hidden = true;
  empty.innerHTML = "<p>" + T.none + "</p>";
  var resetBtn = document.createElement("button");
  resetBtn.type = "button"; resetBtn.textContent = T.reset;
  resetBtn.addEventListener("click", function () { input.value = ""; active = ""; clearBtn.hidden = true; syncChips(); apply(); input.focus(); });
  empty.appendChild(resetBtn);
  block.appendChild(empty);

  function apply() {
    var q = norm(input.value);
    var shown = 0, savedMode = active === "@saved";
    data.forEach(function (d) {
      var ok = true;
      if (savedMode) ok = saved.indexOf(d.url) > -1;
      else if (active) ok = d.cat === active;
      if (ok && q) ok = d.text.indexOf(q) > -1;
      d.el.hidden = !ok;
      if (ok) shown++;
    });
    clearBtn.hidden = !input.value;
    if (shown === 0) {
      empty.hidden = false;
      empty.querySelector("p").textContent = (savedMode && !q) ? T.nosave : T.none;
    } else empty.hidden = true;
    count.textContent = (q || active) ? T.r(num(shown)) : T.n(num(data.length));
  }

  /* the chosen chip must stay visible inside the sideways-scrolling row */
  function scrollChipIntoView(b) {
    var br = b.getBoundingClientRect(), cr = chips.getBoundingClientRect();
    if (br.left < cr.left || br.right > cr.right) {
      chips.scrollLeft += (br.left - cr.left) - (cr.width - br.width) / 2;
    }
  }

  /* after any filter, the first result must start below the sticky bar, never under it */
  function revealGrid() {
    var b = bar.getBoundingClientRect(), g = grid.getBoundingClientRect();
    var need = g.top - (b.bottom + 10);
    if (need < -2) window.scrollBy({ top: need, behavior: "smooth" });
  }

  var t;
  input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { apply(); revealGrid(); }, 90); });
  input.addEventListener("keydown", function (e) { if (e.key === "Escape") { input.value = ""; apply(); } });
  clearBtn.addEventListener("click", function () { input.value = ""; apply(); input.focus(); });

  /* ---------- share / copy / toast ---------- */
  var toastEl = document.createElement("div");
  toastEl.className = "ntoast"; toastEl.setAttribute("role", "status");
  document.body.appendChild(toastEl);
  var tt;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 1900);
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).catch(function () {}); return; }
    var a = document.createElement("textarea"); a.value = text; a.style.position = "fixed"; a.style.opacity = "0";
    document.body.appendChild(a); a.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(a);
  }
  function share(url, title) {
    if (!url) return;
    if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
    copy(url); toast(T.copied);
  }

  /* ---------- keep the bar glued under the sticky header ---------- */
  var hdr = document.querySelector("header.site");
  function syncTop() {
    var h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
    bar.style.top = h + "px";
  }
  syncTop();
  /* the header collapses its nav after app.js runs, so re-measure instead of trusting the first read */
  window.addEventListener("load", syncTop);
  window.addEventListener("resize", syncTop);
  if (window.ResizeObserver && hdr) { try { new ResizeObserver(syncTop).observe(hdr); } catch (e) {} }
  document.addEventListener("DOMContentLoaded", syncTop);

  /* ---------- phones: the trust note goes under the stories, not above them ---------- */
  var note = document.querySelector(".note");
  var noteParent = note ? note.parentNode : null;
  var noteNext = note ? note.nextSibling : null;
  var mq = window.matchMedia("(max-width:640px)");
  function placeNote() {
    if (!note) return;
    if (mq.matches) {
      if (note.previousElementSibling !== block) block.parentNode.insertBefore(note, block.nextSibling);
    } else if (note.parentNode !== noteParent) {
      noteParent.insertBefore(note, noteNext);
    }
  }
  placeNote();
  if (mq.addEventListener) mq.addEventListener("change", placeNote);
  else if (mq.addListener) mq.addListener(placeNote);

  buildChips();
  apply();
})();

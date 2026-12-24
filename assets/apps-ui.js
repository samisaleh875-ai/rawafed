/* /apps/ : instant search + category filter over every card on the page. No signup, no network. */
(function () {
  "use strict";
  if (window.__appsUI) return;
  var all = [].slice.call(document.querySelectorAll("section.block"));
  var sections = all.filter(function (s) { return s.querySelector(".grid .card"); });
  if (!sections.length) return;
  window.__appsUI = 1;

  var L = (document.documentElement.lang || "ar").toLowerCase().slice(0, 2);
  var D = {
    ar: { ph: "دوّر على تطبيق أو موقع…", all: "الكل", n: function (x) { return x + " أداة"; },
          r: function (x) { return x + " نتيجة"; }, none: "مفيش حاجة بالاسم ده.", reset: "امسح البحث" },
    en: { ph: "Find an app or site…", all: "All", n: function (x) { return x + " tools"; },
          r: function (x) { return x + " results"; }, none: "Nothing matches that.", reset: "Clear search" },
    fr: { ph: "Trouver une app ou un site…", all: "Tout", n: function (x) { return x + " outils"; },
          r: function (x) { return x + " résultats"; }, none: "Aucun résultat.", reset: "Effacer la recherche" },
    es: { ph: "Buscar una app o sitio…", all: "Todo", n: function (x) { return x + " herramientas"; },
          r: function (x) { return x + " resultados"; }, none: "Sin resultados.", reset: "Borrar búsqueda" }
  };
  var T = D[L] || D.en;
  var AR = L === "ar";
  function num(n) { try { return String(n); } catch (e) { return String(n); } }
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[’'`]/g, "").replace(/\s+/g, " ").trim();
  }

  var data = sections.map(function (s) {
    var sub = s.querySelector(".secsub");
    return {
      el: s,
      id: s.id || "",
      sub: sub,
      subText: sub ? sub.textContent.trim() : "",
      cards: [].slice.call(s.querySelectorAll(".grid .card")).map(function (c) {
        return { el: c, text: norm(c.textContent || "") };
      })
    };
  });
  var totalCards = data.reduce(function (a, d) { return a + d.cards.length; }, 0);

  /* ---------- bar ---------- */
  var bar = document.createElement("div");
  bar.className = "abar";
  var wrap = document.createElement("div");
  wrap.className = "wrap";

  var sbox = document.createElement("div");
  sbox.className = "asearch";
  sbox.innerHTML = '<svg class="aic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>' +
    '<input type="search" id="aq" autocomplete="off" enterkeyhint="search" aria-label="' + T.ph + '" placeholder="' + T.ph + '">' +
    '<button class="aclear" type="button" id="aqc" hidden aria-label="' + T.reset + '">×</button>';
  var input = sbox.querySelector("#aq");
  var clearBtn = sbox.querySelector("#aqc");

  /* the page's own category chips become filters instead of jump links */
  var chipsEl = document.querySelector(".chips");
  if (!chipsEl) { chipsEl = document.createElement("div"); chipsEl.className = "chips"; }
  var oldChips = [].slice.call(chipsEl.querySelectorAll("a.chip"));

  var count = document.createElement("p");
  count.className = "acount";
  count.setAttribute("aria-live", "polite");

  var allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "chip on";
  allBtn.setAttribute("data-sec", "");
  allBtn.innerHTML = T.all + " <b>" + num(totalCards) + "</b>";

  var byId = {};
  data.forEach(function (d) { byId[d.id] = d; });

  var active = "";
  function syncActive() {
    [].slice.call(chipsEl.children).forEach(function (c) {
      c.classList.toggle("on", (c.getAttribute("data-sec") || "") === active);
    });
  }
  function setActive(id) { active = (active === id) ? "" : id; syncActive(); }
  function clearActive() { active = ""; syncActive(); }

  var chips = [];
  chips.push(allBtn);
  oldChips.forEach(function (a) {
    var id = (a.getAttribute("href") || "").replace(/^#/, "");
    var d = byId[id];
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.setAttribute("data-sec", id);
    b.innerHTML = a.innerHTML + (d ? ' <b>' + num(d.cards.length) + "</b>" : "");
    b.addEventListener("mousedown", function (e) { e.preventDefault(); });
    b.addEventListener("click", function () {
      setActive(id); apply(); scrollChipIntoView(b); revealTop();
    });
    chips.push(b);
  });
  allBtn.addEventListener("mousedown", function (e) { e.preventDefault(); });
  allBtn.addEventListener("click", function () { clearActive(); apply(); revealTop(); });

  chipsEl.innerHTML = "";
  chips.forEach(function (c) { chipsEl.appendChild(c); });

  wrap.appendChild(sbox);
  wrap.appendChild(chipsEl);
  wrap.appendChild(count);
  bar.appendChild(wrap);
  sections[0].parentNode.insertBefore(bar, sections[0]);

  /* ---------- empty state ---------- */
  var empty = document.createElement("div");
  empty.className = "aempty";
  empty.hidden = true;
  empty.innerHTML = "<p>" + T.none + "</p>";
  var resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.textContent = T.reset;
  resetBtn.addEventListener("click", function () { input.value = ""; clearActive(); apply(); input.focus(); });
  empty.appendChild(resetBtn);
  bar.parentNode.insertBefore(empty, bar.nextSibling);

  /* ---------- filtering ---------- */
  function apply() {
    var q = norm(input.value);
    var shown = 0;
    data.forEach(function (d) {
      var inScope = !active || d.id === active;
      var vis = 0;
      d.cards.forEach(function (c) {
        var ok = inScope && (!q || c.text.indexOf(q) > -1);
        c.el.hidden = !ok;
        if (ok) vis++;
      });
      d.el.hidden = vis === 0;
      if (d.sub) {
        if (vis === 0) d.sub.hidden = true;
        else if (vis < d.cards.length) { d.sub.hidden = false; d.sub.textContent = num(vis) + " / " + num(d.cards.length); }
        else { d.sub.hidden = false; d.sub.textContent = d.subText; }
      }
      shown += vis;
    });
    clearBtn.hidden = !input.value;
    empty.hidden = shown !== 0;
    count.textContent = (q || active) ? T.r(num(shown)) : T.n(num(totalCards));
  }

  function scrollChipIntoView(b) {
    var br = b.getBoundingClientRect(), cr = chipsEl.getBoundingClientRect();
    if (br.left < cr.left || br.right > cr.right) chipsEl.scrollLeft += (br.left - cr.left) - (cr.width - br.width) / 2;
  }
  function revealTop() {
    var b = bar.getBoundingClientRect();
    var firstVisible = null;
    for (var i = 0; i < data.length; i++) { if (!data[i].el.hidden) { firstVisible = data[i].el; break; } }
    if (!firstVisible) return;
    var need = firstVisible.getBoundingClientRect().top - (b.bottom + 8);
    if (need < -2) window.scrollBy({ top: need, behavior: "smooth" });
  }

  var t;
  input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { apply(); revealTop(); }, 90); });
  input.addEventListener("keydown", function (e) { if (e.key === "Escape") { input.value = ""; apply(); } });
  clearBtn.addEventListener("click", function () { input.value = ""; apply(); input.focus(); });

  /* ---------- keep the bar under the sticky header ---------- */
  var hdr = document.querySelector("header.site");
  function syncTop() { bar.style.top = (hdr ? Math.round(hdr.getBoundingClientRect().height) : 0) + "px"; }
  syncTop();
  /* the header collapses its nav after app.js runs, so re-measure instead of trusting the first read */
  window.addEventListener("load", syncTop);
  window.addEventListener("resize", syncTop);
  if (window.ResizeObserver && hdr) { try { new ResizeObserver(syncTop).observe(hdr); } catch (e) {} }
  document.addEventListener("DOMContentLoaded", syncTop);

  apply();
})();

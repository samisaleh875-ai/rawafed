/* home: lift the tool filters out of the bottom of a 177,000px page and pin them under the header. */
(function () {
  "use strict";
  if (window.__homeUI) return;
  var fbar = document.querySelector(".fbar");
  var header = document.querySelector("header.site");
  var grid = document.getElementById("allgrid");
  if (!fbar || !header || !grid) return;
  window.__homeUI = 1;

  var bar = document.createElement("div");
  bar.className = "hbar";
  header.parentNode.insertBefore(bar, header.nextSibling);
  bar.appendChild(fbar);

  /* one rail: price pills first (dashed), then the category pills */
  var filters = fbar.querySelector(".filters");
  var chips = fbar.querySelector(".chips");
  if (filters && chips) {
    var firstChip = chips.firstChild;
    [].slice.call(filters.querySelectorAll("label")).forEach(function (l) {
      l.classList.add("hbar-pr");
      chips.insertBefore(l, firstChip); /* keeps free, freemium, trial, paid, android order */
    });
    filters.parentNode.removeChild(filters);
  }

  /* keep the rail under the sticky header at any header height */
  function syncTop() {
    var h = Math.round(header.getBoundingClientRect().height);
    bar.style.top = h + "px";
  }
  /* a filter applied from the top must land on the results, not leave them 86,000px below */
  function revealGrid() {
    var g = grid.getBoundingClientRect();
    var b = bar.getBoundingClientRect();
    if (g.top >= b.bottom && g.top < window.innerHeight - 40) return; /* results already on screen */
    var target = window.scrollY + g.top - b.bottom - 14;
    if (Math.abs(target - window.scrollY) < 60) return;
    /* an 86,000px jump: force it instant, the site sets scroll-behavior:smooth globally */
    var de = document.documentElement;
    var prev = de.style.scrollBehavior;
    de.style.scrollBehavior = "auto";
    window.scrollTo(0, Math.max(0, target));
    de.style.scrollBehavior = prev;
  }
  document.addEventListener("change", function (e) {
    if (e.target && (e.target.classList.contains("fpr") || e.target.id === "fand")) setTimeout(revealGrid, 80);
  });
  document.addEventListener("click", function (e) {
    var pill = e.target && e.target.closest ? e.target.closest(".fcat") : null;
    if (!pill) return;
    /* keep the pill the visitor just chose visible inside the sideways rail */
    var pr = pill.getBoundingClientRect(), cr = chips ? chips.getBoundingClientRect() : null;
    if (cr && (pr.left < cr.left || pr.right > cr.right)) {
      chips.scrollLeft += (pr.left - cr.left) - (cr.width - pr.width) / 2;
    }
    setTimeout(revealGrid, 80);
  });

  syncTop();
  window.addEventListener("load", syncTop);
  window.addEventListener("resize", syncTop);
  if (window.ResizeObserver) { try { new ResizeObserver(syncTop).observe(header); } catch (e) {} }
})();

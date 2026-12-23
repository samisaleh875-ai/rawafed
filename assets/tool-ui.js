/* tool pages: real "similar tools" cards + a category exit + a sticky main action on phones. */
(function () {
  "use strict";
  if (window.__toolUI) return;
  var ALL = window.BS_TOOLS;
  if (!ALL) return;
  var m = (location.pathname || "").match(/\/tools\/([^\/]+)\//);
  if (!m) return;
  var slug = m[1];
  window.__toolUI = 1;

  var L = (document.documentElement.lang || "ar").toLowerCase().slice(0, 2);
  var D = {
    ar: { more: "المزيد من", all: "شوف كل أدوات", visit: "زيارة الموقع الرسمي", short: "الموقع الرسمي", sim: "أدوات زيها",
          sub: function (n, c) { return n + " أداة تانية في قسم " + c; }, go: "التفاصيل والحدود ←" },
    en: { more: "More from", all: "See every", visit: "Visit the official site", short: "Official site", sim: "Similar tools",
          sub: function (n, c) { return n + " more tools in " + c; }, go: "Details and limits →" },
    fr: { more: "Plus de", all: "Voir tous les", visit: "Voir le site officiel", short: "Site officiel", sim: "Outils similaires",
          sub: function (n, c) { return n + " autres outils dans " + c; }, go: "Détails et limites →" },
    es: { more: "Más de", all: "Ver todas", visit: "Visitar el sitio oficial", short: "Sitio oficial", sim: "Herramientas similares",
          sub: function (n, c) { return n + " herramientas más en " + c; }, go: "Detalles y límites →" }
  };
  var T = D[L] || D.en;
  var AR = L === "ar";
  function num(n) { try { return String(n); } catch (e) { return String(n); } }

  var crumbCat = document.querySelector('.crumbs a[href*="/category/"]');
  var cat = "", pre = "", catLabel = "";
  if (crumbCat) {
    var cm = (crumbCat.getAttribute("href") || "").match(/^(.*)\/category\/([^\/]+)\/?$/);
    if (cm) { pre = cm[1]; cat = cm[2]; }
    catLabel = crumbCat.textContent.trim();
  }
  if (!cat) return;

  var bySlug = {}, byCat = {};
  ALL.forEach(function (t) {
    bySlug[t[0]] = t;
    (byCat[t[2]] = byCat[t[2]] || []).push(t);
  });

  var PRICE = { free: "b-free", freemium: "b-freemium", trial: "b-trial", paid: "b-paid" };
  var PRICE_LABEL = AR
    ? { free: "مجاني بالكامل", freemium: "مجاني بحدود", trial: "تجربة مجانية", paid: "مدفوع" }
    : { free: "Free", freemium: "Freemium", trial: "Trial", paid: "Paid" };

  function badge(price) {
    var b = document.createElement("span");
    b.className = "badge " + (PRICE[price] || "b-freemium");
    b.textContent = PRICE_LABEL[price] || price;
    return b;
  }
  function card(t) {
    var a = document.createElement("a");
    a.className = "tcard";
    a.href = pre + "/tools/" + t[0] + "/";
    a.appendChild(badge(t[3]));
    var n = document.createElement("b"); n.textContent = t[1]; a.appendChild(n);
    if (AR && t[4]) { var s = document.createElement("span"); s.textContent = t[4]; a.appendChild(s); }
    var g = document.createElement("span"); g.className = "tgo"; g.textContent = T.go; a.appendChild(g);
    return a;
  }

  /* ---------- 1. the free-alternatives list becomes scannable rows ---------- */
  var used = { };
  used[slug] = 1;
  var lists = [].slice.call(document.querySelectorAll("article.body h2"));
  lists.forEach(function (h) {
    if (!/بدائل|alternatives|alternatif|alternativas/i.test(h.textContent)) return;
    var ul = h.nextElementSibling;
    if (!ul || ul.tagName !== "UL") return;
    ul.classList.add("trellist");
    [].slice.call(ul.querySelectorAll("a[href^='/tools/']")).forEach(function (a) {
      var sl = (a.getAttribute("href") || "").split("/").filter(Boolean).pop();
      if (!sl) return;
      used[sl] = 1;
      var t = bySlug[sl];
      if (!t) return;
      var li = a.closest("li");
      if (!li) return;
      var txt = li.textContent.replace(a.textContent, "").replace(/^[\s—–-]+/, "").trim();
      [].slice.call(li.childNodes).forEach(function (n) { if (n.nodeType === 3) li.removeChild(n); });
      a.innerHTML = "";
      a.appendChild(badge(t[3]));
      var b = document.createElement("b"); b.textContent = t[1]; a.appendChild(b);
      if (txt) { var s = document.createElement("span"); s.textContent = txt; a.appendChild(s); }
    });
  });

  /* ---------- 2. more tools from the same category ---------- */
  var pool = (byCat[cat] || []).filter(function (t) { return !used[t[0]]; });
  if (pool.length) {
    var shown = pool.slice(0, 6);
    var sec = document.createElement("section");
    sec.className = "tmore";
    sec.id = "related";
    var wrap = document.createElement("div");
    wrap.className = "wrap";
    var h2 = document.createElement("h2");
    h2.textContent = T.more + " " + catLabel;
    var sub = document.createElement("p");
    sub.className = "tsub";
    sub.textContent = T.sub(num(pool.length), catLabel);
    var grid = document.createElement("div");
    grid.className = "tgrid";
    shown.forEach(function (t) { grid.appendChild(card(t)); });
    var all = document.createElement("a");
    all.className = "tall";
    all.href = pre + "/category/" + cat + "/";
    all.textContent = T.all + " " + catLabel + " (" + num((byCat[cat] || []).length) + ") ←";
    wrap.appendChild(h2); wrap.appendChild(sub); wrap.appendChild(grid); wrap.appendChild(all);
    sec.appendChild(wrap);
    var art = document.querySelector("article.body");
    if (art && art.parentNode) art.parentNode.insertBefore(sec, art.nextSibling);
    else document.body.appendChild(sec);
  }

  /* ---------- 3. phones: the main action joins the site's own bottom bar ---------- */
  var official = document.querySelector('.toolhead .meta-row a.btn[href^="http"]') || document.querySelector('.meta-row a.btn[href^="http"]');
  var href = official ? official.getAttribute("href") : "";
    function ownBar() {
      var bar = document.createElement("div");
      bar.className = "tbar";
      var a1 = document.createElement("a");
      a1.className = "prim";
      if (href) { a1.href = href; a1.target = "_blank"; a1.rel = "noopener"; a1.textContent = T.visit + " \u2197"; }
      else if (document.getElementById("related")) { a1.href = "#related"; a1.textContent = T.sim; }
      else return;
      bar.appendChild(a1);
      document.body.appendChild(bar);
    }
    function place(mbar) {
      if (!mbar || placed) return;
      placed = 1;
      if (mbar.querySelector("a.tvisit")) return;
      var old = mbar.querySelector("a.prim");
      if (old) old.classList.remove("prim");
      var a = document.createElement("a");
      a.className = "prim tvisit";
      if (href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = (T.short || T.visit); }
      else { a.href = "#related"; a.textContent = T.sim; }
      mbar.insertBefore(a, mbar.firstChild);
    }
  if (!href && !document.getElementById("related")) return;
  var placed = 0;
  function start() {
    var tries = 0;
    (function poll() {
      var mbar = document.querySelector(".mbar");
      if (mbar) { place(mbar); return; }
      if (tries++ < 14) { setTimeout(poll, 80); return; }
      ownBar();
    })();
  }
  /* the official-site link is no longer added to the bottom bar (asked 14 Dec 2026):
     the page already has a big blue button for it, and the bar was getting crowded */
})();

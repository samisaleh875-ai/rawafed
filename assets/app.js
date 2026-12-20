/* روافد — سلوك الصفحة. لا مكتبات خارجية. */
(function () {
  "use strict";

  /* ---------- القائمة ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- تصفية الفرص ---------- */
  var jobs = Array.prototype.slice.call(document.querySelectorAll("#jobs .card"));
  var filterBtns = document.querySelectorAll(".filters button");
  var jobsEmpty = document.getElementById("jobsEmpty");

  function applyFilter(cat) {
    var shown = 0;
    jobs.forEach(function (card) {
      var ok = cat === "all" || card.getAttribute("data-cat") === cat;
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (jobsEmpty) jobsEmpty.hidden = shown !== 0;
    filterBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-f") === cat ? "true" : "false");
    });
  }
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-f")); });
  });

  /* ---------- البحث ---------- */
  var q = document.getElementById("q");
  var results = document.getElementById("results");
  if (q && results) {
    function searchWords(text) {
      return (text.toLowerCase()
        .replace(/[\u0640\u064B-\u065F\u0670]/g, "")
        .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي")
        .match(/[\u0621-\u063A\u0641-\u064A\u0660-\u0669a-z0-9]+/g) || [])
        .map(function (word) {
          if (word.length > 4 && word.indexOf("ال") === 0) word = word.slice(2);
          // Common inflections of short terms used in the suggestions.
          if (/^منح(?:ة|ه|ات)?$/.test(word)) return "منح";
          if (/^دور(?:ة|ه|ات)$/.test(word)) return "دور";
          return word.replace(/[ةه]$/, "");
        }).filter(Boolean);
    }
    var index = [];
    document.querySelectorAll(".card, #tools .tool").forEach(function (card, i) {
      var h = card.querySelector("h3");
      if (!h) return;
      var a = card.querySelector("a.src, a[href]");
      var section = card.closest("section[id]");
      if (!a && !card.id) card.id = "rf-search-item-" + i;
      var title = h.textContent.trim();
      index.push({ t: title, u: a ? a.getAttribute("href") : "#" + (card.id || section.id),
        key: searchWords(title + " " + (card.getAttribute("data-cat") || "")), words: searchWords(card.textContent) });
    });
    document.querySelectorAll("nav.main-nav a").forEach(function (a) {
      var title = a.textContent.trim();
      if (title) index.push({ t: title, u: a.getAttribute("href"), key: searchWords(title), words: [] });
    });
    function matches(words, tokens) {
      return tokens.every(function (t) { return words.some(function (w) { return w.indexOf(t) === 0; }); });
    }
    function findHits(tokens) {
      if (!tokens.length) return [];
      var ranked = [[], []];
      index.forEach(function (it) {
        if (matches(it.key, tokens)) ranked[0].push(it);
        else if (matches(it.key.concat(it.words), tokens)) ranked[1].push(it);
      });
      return ranked[0].concat(ranked[1]);
    }
    var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-q]"));
    function runSearch() {
      var term = q.value.trim();
      results.textContent = "";
      if (!term) return;
      var tokens = searchWords(term);
      var hits = findHits(tokens);
      if (!hits.length) {
        var fallback = document.createElement("p");
        fallback.className = "res";
        var suggestions = chips.map(function (c) { return c.getAttribute("data-q"); }).filter(function (value) {
          var words = searchWords(value);
          return words.join(" ") !== tokens.join(" ") && findHits(words).length > 0;
        });
        fallback.textContent = "لا توجد نتيجة مطابقة لـ «" + term + "»." +
          (suggestions.length ? " جرّب: " + suggestions.join("، ") + "." : "");
        results.appendChild(fallback);
        return;
      }
      hits.slice(0, 12).forEach(function (it) {
        var row = document.createElement("div");
        row.className = "res";
        var link = document.createElement("a");
        link.href = it.u;
        var external = /^https?:\/\//i.test(it.u);
        if (external) { link.target = "_blank"; link.rel = "noopener"; }
        link.textContent = it.t + (external ? " ↗" : "");
        row.appendChild(link);
        results.appendChild(row);
      });
    }
    q.addEventListener("input", runSearch);
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); runSearch(); } });
    var searchBtn = document.getElementById("searchBtn");
    if (searchBtn) searchBtn.addEventListener("click", runSearch);
    chips.forEach(function (c) {
      c.addEventListener("click", function () { q.value = c.getAttribute("data-q"); runSearch(); });
    });
  }

  /* ---------- حاسبة الوحدات ---------- */
  var units = {
    length: { name: "طول", list: [["mm", "ملّيمتر", 0.001], ["cm", "سنتيمتر", 0.01], ["m", "متر", 1], ["km", "كيلومتر", 1000], ["in", "بوصة", 0.0254], ["ft", "قدم", 0.3048], ["yd", "يارد", 0.9144], ["mi", "ميل", 1609.344]] },
    weight: { name: "وزن", list: [["g", "جرام", 1], ["kg", "كيلوجرام", 1000], ["ton", "طن", 1000000], ["oz", "أونصة", 28.349523125], ["lb", "رطل", 453.59237]] },
    volume: { name: "حجم", list: [["ml", "ملّيلتر", 0.001], ["l", "لتر", 1], ["m3", "متر مكعب", 1000], ["gal", "جالون أمريكي", 3.785411784], ["cup", "كوب", 0.2365882365]] },
    area: { name: "مساحة", list: [["m2", "متر مربع", 1], ["km2", "كيلومتر مربع", 1000000], ["ha", "هكتار", 10000], ["fed", "فدان", 4200.83], ["ac", "أكر", 4046.8564224]] },
    speed: { name: "سرعة", list: [["kmh", "كم/ساعة", 1], ["ms", "متر/ثانية", 3.6], ["mph", "ميل/ساعة", 1.609344], ["kn", "عقدة", 1.852]] },
    time: { name: "وقت", list: [["s", "ثانية", 1], ["min", "دقيقة", 60], ["h", "ساعة", 3600], ["d", "يوم", 86400]] },
    temp: { name: "حرارة", list: [["c", "مئوية", 1], ["f", "فهرنهايت", 1], ["k", "كلفن", 1]] }
  };

  var cat = document.getElementById("convCat");
  var from = document.getElementById("convFrom");
  var to = document.getElementById("convTo");
  var val = document.getElementById("convVal");
  var out = document.getElementById("convOut");

  function fillUnits() {
    if (!cat || !from || !to) return;
    var list = units[cat.value].list;
    var html = list.map(function (u) { return '<option value="' + u[0] + '">' + u[1] + "</option>"; }).join("");
    from.innerHTML = html;
    to.innerHTML = html;
    to.selectedIndex = Math.min(1, list.length - 1);
  }

  function convert() {
    if (!cat || !out) return;
    var v = parseFloat(val.value);
    if (isNaN(v)) { out.textContent = "اكتب رقمًا أولًا."; return; }
    var c = cat.value, f = from.value, t = to.value, res, label = "";
    if (c === "temp") {
      var celsius = f === "c" ? v : f === "f" ? (v - 32) * 5 / 9 : v - 273.15;
      res = t === "c" ? celsius : t === "f" ? celsius * 9 / 5 + 32 : celsius + 273.15;
    } else {
      var list = units[c].list, fv = 0, tv = 0;
      list.forEach(function (u) { if (u[0] === f) fv = u[2]; if (u[0] === t) tv = u[2]; });
      res = v * fv / tv;
    }
    var rounded = Math.abs(res) >= 1000 ? Math.round(res).toLocaleString("ar-EG") : (Math.round(res * 1000) / 1000).toLocaleString("ar-EG");
    var fname = from.options[from.selectedIndex].text;
    var tname = to.options[to.selectedIndex].text;
    label = v.toLocaleString("ar-EG") + " " + fname + " = " + rounded + " " + tname;
    out.textContent = label;
  }

  if (cat) {
    fillUnits();
    cat.addEventListener("change", function () { fillUnits(); convert(); });
    from.addEventListener("change", convert);
    to.addEventListener("change", convert);
    val.addEventListener("input", convert);
    document.getElementById("convBtn").addEventListener("click", convert);
  }

  /* ---------- قائمة المهام (محفوظة) ---------- */
  var TASK_KEY = "rawafed_tasks_v1";
  var taskIn = document.getElementById("taskIn");
  var taskList = document.getElementById("tasks");
  var taskCount = document.getElementById("taskCount");

  function loadTasks() {
    try { return JSON.parse(localStorage.getItem(TASK_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveTasks(list) {
    try { localStorage.setItem(TASK_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function renderTasks() {
    if (!taskList) return;
    var list = loadTasks();
    taskList.innerHTML = "";
    list.forEach(function (t, i) {
      var li = document.createElement("li");
      if (t.done) li.className = "done";
      var txt = document.createElement("span");
      txt.className = "txt";
      txt.textContent = t.text;
      var tg = document.createElement("button");
      tg.type = "button";
      tg.textContent = t.done ? "↩" : "✓";
      tg.setAttribute("aria-label", t.done ? "إرجاع المهمة" : "تمّت");
      tg.addEventListener("click", function () {
        var l = loadTasks(); l[i].done = !l[i].done; saveTasks(l); renderTasks();
      });
      var del = document.createElement("button");
      del.type = "button";
      del.className = "del";
      del.textContent = "✕";
      del.setAttribute("aria-label", "حذف المهمة");
      del.addEventListener("click", function () {
        var l = loadTasks(); l.splice(i, 1); saveTasks(l); renderTasks();
      });
      li.appendChild(txt); li.appendChild(tg); li.appendChild(del);
      taskList.appendChild(li);
    });
    var left = list.filter(function (t) { return !t.done; }).length;
    if (taskCount) taskCount.textContent = list.length ? ("المهام: " + list.length + " — المتبقي: " + left) : "لا توجد مهام بعد.";
  }
  function addTask() {
    if (!taskIn) return;
    var v = taskIn.value.trim();
    if (!v) return;
    var l = loadTasks();
    l.push({ text: v, done: false, at: Date.now() });
    saveTasks(l);
    taskIn.value = "";
    renderTasks();
  }
  if (taskIn) {
    document.getElementById("taskAdd").addEventListener("click", addTask);
    taskIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); addTask(); } });
    document.getElementById("taskClear").addEventListener("click", function () {
      saveTasks(loadTasks().filter(function (t) { return !t.done; }));
      renderTasks();
    });
    renderTasks();
  }

  /* ---------- مختبر مشروع صغير (محفوظ على الجهاز) ---------- */
  var LAB_KEY = "rawafed_lab_v1";
  var labOut = document.getElementById("labOut");
  var labSaved = document.getElementById("labSaved");
  var labInputs = function () { return document.querySelectorAll("[data-lab]"); };
  var LAB_FIELDS = ["idea", "aud", "prob", "sol", "cost", "steps"];
  var LAB_TITLES = { idea: "الفكرة", aud: "الجمهور", prob: "المشكلة", sol: "الحل", cost: "التكلفة الأولية", steps: "خطوات أول أسبوع" };

  function labLoad() {
    try { return JSON.parse(localStorage.getItem(LAB_KEY) || "{}"); } catch (e) { return {}; }
  }
  function labSave() {
    var o = {};
    labInputs().forEach(function (el) { o[el.getAttribute("data-lab")] = el.value; });
    try { localStorage.setItem(LAB_KEY, JSON.stringify(o)); } catch (e) {}
    labNote();
  }
  function labNote() {
    if (!labSaved) return;
    var o = labLoad(), n = 0;
    LAB_FIELDS.forEach(function (k) { if (String(o[k] || "").trim() !== "") n++; });
    labSaved.textContent = n ? ("محفوظ على جهازك: " + n + " من 6 خانات مليانة.") : "لسه مفيش حاجة محفوظة على جهازك.";
  }
  function labFill() {
    var o = labLoad();
    labInputs().forEach(function (el) {
      var k = el.getAttribute("data-lab");
      if (o[k] != null) el.value = o[k];
    });
    labNote();
  }
  function labSteps(raw) {
    return String(raw || "").split("\n").map(function (x) { return x.replace(/^[\s\-•*]+/, "").trim(); })
      .filter(function (x) { return x !== ""; });
  }
  function labBuild(quiet) {
    if (!labOut) return false;
    var o = labLoad();
    var filled = LAB_FIELDS.filter(function (k) { return String(o[k] || "").trim() !== ""; });
    if (!filled.length) {
      labOut.innerHTML = "";
      labOut.textContent = "اكتب الخانات الأول، وبعدها اضغط «جهّز الملخص».";
      return false;
    }
    var box = document.createElement("div");
    box.className = "labsum";

    var head = document.createElement("div");
    head.className = "labhead";
    var t = document.createElement("h4");
    t.textContent = "خطة مشروع صغير";
    var d = document.createElement("p");
    d.textContent = "ملخص من مختبر روافد — " + new Date().toLocaleDateString("ar-EG");
    head.appendChild(t); head.appendChild(d);
    box.appendChild(head);

    ["idea", "aud", "prob", "sol"].forEach(function (k) {
      if (String(o[k] || "").trim() === "") return;
      var sec = document.createElement("div");
      sec.className = "labsec";
      var h = document.createElement("b");
      h.textContent = LAB_TITLES[k];
      var p = document.createElement("p");
      p.textContent = o[k].trim();
      sec.appendChild(h); sec.appendChild(p);
      box.appendChild(sec);
    });

    if (String(o.cost || "").trim() !== "") {
      var sec2 = document.createElement("div");
      sec2.className = "labsec";
      var h2 = document.createElement("b");
      h2.textContent = "التكلفة الأولية (تقديرية)";
      var p2 = document.createElement("p");
      var n = Number(o.cost);
      p2.textContent = isNaN(n) ? String(o.cost) : (n.toLocaleString("ar-EG") + " جنيه");
      var note = document.createElement("p");
      note.className = "labnote";
      note.textContent = "رقم تقديري كتبته أنت. الأداة لا تحسب أرباحًا ولا تتوقع دخلًا.";
      sec2.appendChild(h2); sec2.appendChild(p2); sec2.appendChild(note);
      box.appendChild(sec2);
    }

    var steps = labSteps(o.steps);
    if (steps.length) {
      var sec3 = document.createElement("div");
      sec3.className = "labsec";
      var h3 = document.createElement("b");
      h3.textContent = "خطوات أول أسبوع";
      var ol = document.createElement("ol");
      steps.forEach(function (x) {
        var li = document.createElement("li");
        li.textContent = x;
        ol.appendChild(li);
      });
      sec3.appendChild(h3); sec3.appendChild(ol);
      box.appendChild(sec3);
    }

    var cp = document.createElement("p");
    cp.className = "labcopy";
    cp.textContent = "© ٢٠٢٦ سامي صالح — جميع الحقوق محفوظة";
    box.appendChild(cp);

    labOut.innerHTML = "";
    labOut.appendChild(box);
    if (!quiet) labOut.scrollIntoView({ block: "nearest" });
    return true;
  }
  if (labOut) {
    labFill();
    if (labLoad().idea) labBuild(true);
    labInputs().forEach(function (el) {
      el.addEventListener("input", labSave);
      el.addEventListener("change", labSave);
    });
    document.getElementById("labBuild").addEventListener("click", function () { labSave(); labBuild(false); });
    document.getElementById("labPrint").addEventListener("click", function () {
      labSave();
      if (!labBuild(true)) return;
      setTimeout(function () { window.print(); }, 120);
    });
    document.getElementById("labClear").addEventListener("click", function () {
      if (!window.confirm("تمسح كل الخانات المحفوظة على الجهاز؟")) return;
      try { localStorage.removeItem(LAB_KEY); } catch (e) {}
      labInputs().forEach(function (el) { el.value = ""; });
      if (labOut) labOut.innerHTML = "";
      labNote();
    });
  }

  /* ---------- أفكار محتوى ---------- */
  var ideas = [
    "كيف تكتب سيرة ذاتية تُقرأ في 30 ثانية؟",
    "خمس مهارات يحتاجها كل مبتدئ في العمل الحر",
    "كيف تقرأ شروط منحة قبل أن تضيّع وقتك في التقديم؟",
    "أخطاء شائعة في أول رسالة إلى عميل",
    "كيف تحسب سعر خدمتك بدلًا من التخمين؟",
    "ما الفرق بين السيرة الذاتية والملف المهني؟",
    "خطة أسبوع لتعلم مهارة رقمية من الصفر",
    "كيف تتحقق من صحة معلومة قبل نشرها؟",
    "ثلاث طرق مجانية لتحسين لغتك الإنجليزية",
    "كيف تتعامل مع عميل يطلب تعديلات بلا حد؟",
    "كيف تحوّل مهمة واحدة إلى نموذج في ملف أعمالك؟",
    "علامات المنحة أو الوظيفة غير الموثوقة"
  ];
  var ideaBtn = document.getElementById("ideaBtn");
  var ideaOut = document.getElementById("ideaOut");
  if (ideaBtn) {
    ideaBtn.addEventListener("click", function () {
      ideaOut.textContent = ideas[Math.floor(Math.random() * ideas.length)];
    });
  }

  /* ---------- مساعد الصياغة: قواعد ثابتة ---------- */
  var RULES = [
    ["عايز", "أرغب في"], ["عاوز", "أرغب في"], ["محتاج", "أحتاج"],
    ["فاضي", "متاح"], ["بسرعة", "في أقرب وقت ممكن"], ["دلوقتي", "الآن"],
    ["علشان", "لأجل"], ["عشان", "لأجل"], ["كمان", "أيضًا"], ["بس", "لكن"],
    ["مش", "ليس"],
    ["هعمل", "سأقوم بـ"], ["هبعت", "سأرسل"], ["هبعتلك", "سأرسل إليك"],
    ["تمام", "حسنًا"], ["لو سمحت", "أرجو"],
    ["انا", "أنا"], ["انت", "أنت"], ["ورايا", "لدي"], ["معايا", "لدي"],
    ["شغل", "عمل"], ["شغال", "أعمل"], ["مشغول", "منشغل"]
  ];

  var GREET = {
    request: "السلام عليكم ورحمة الله،",
    apply: "السلام عليكم ورحمة الله،",
    thanks: "السلام عليكم ورحمة الله،"
  };
  var CLOSE = {
    request: "أرجو إفادتي بالتفاصيل والمواعيد المتاحة. شكرًا لكم.",
    apply: "أرفقت لكم سيرتي الذاتية، وأنا على استعداد لتوضيح أي تفاصيل. شكرًا لكم.",
    thanks: "شكرًا لكم على وقتكم، وأتطلع إلى ردكم."
  };

  var polishBtn = document.getElementById("polishBtn");
  var polishOut = document.getElementById("polishOut");
  var polishType = document.getElementById("polishType");
  var phrase = document.getElementById("phrase");

  if (polishBtn) {
    polishBtn.addEventListener("click", function () {
      var src = (phrase.value || "").trim();
      if (!src) { polishOut.textContent = "اكتب جملة أولًا."; return; }
      var text = src, changes = 0;
      RULES.forEach(function (r) {
        var re = new RegExp(r[0], "g");
        var before = text;
        text = text.replace(re, r[1]);
        if (text !== before) changes++;
      });
      text = text.replace(/\s{2,}/g, " ").replace(/\s+([،.!؟])/g, "$1").trim();
      if (!/[.!؟]$/.test(text)) text += ".";
      var type = polishType.value;
      var finalText = GREET[type] + "\n" + text + "\n" + CLOSE[type];
      polishOut.style.whiteSpace = "pre-line";
      polishOut.textContent = finalText;
      var noteEl = document.getElementById("polishNote");
      if (noteEl) {
        noteEl.textContent = "طُبِّق " + changes + " استبدالًا بقواعد ثابتة، وليست ذكاءً اصطناعيًا. راجع النص قبل إرساله.";
      }
    });
  }


  /* ---------- حاسبة راتب العمل الحر ---------- */
  var freeBtn = document.getElementById("freeBtn");
  if (freeBtn) {
    freeBtn.addEventListener("click", function () {
      var h = parseFloat(document.getElementById("hrs").value);
      var r = parseFloat(document.getElementById("rate").value);
      var out = document.getElementById("freeOut");
      if (isNaN(h) || isNaN(r) || h <= 0 || r <= 0) { out.textContent = "اكتب عدد ساعات وسعر ساعة أكبر من صفر."; return; }
      var gross = h * r;
      out.textContent = "الدخل الشهري التقديري: " + gross.toLocaleString("ar-EG") + " جنيه — بمعدل " + (gross / 30).toFixed(0) + " جنيه يوميًا.";
    });
  }

  /* ---------- مولد اسم مشروع ---------- */
  var PREFIX = ["دار", "بيت", "مشروع", "ركن", "مساحة", "نواة"];
  var SUFFIX = ["النور", "الأثر", "البداية", "الرواق", "المرسى", "العطاء"];
  var nameBtn = document.getElementById("nameBtn");
  if (nameBtn) {
    nameBtn.addEventListener("click", function () {
      var n = document.getElementById("niche").value.trim();
      var out = document.getElementById("nameOut");
      if (!n) { out.textContent = "اكتب مجالك أولًا."; return; }
      var a = PREFIX[Math.floor(Math.random() * PREFIX.length)];
      var b = SUFFIX[Math.floor(Math.random() * SUFFIX.length)];
      out.textContent = a + " " + n + " — " + n + " " + b;
    });
  }

  /* ---------- اختيار خدمة ---------- */
  document.querySelectorAll("[data-order]").forEach(function (b) {
    b.addEventListener("click", function () {
      var s = document.getElementById("cService");
      if (s) s.value = b.getAttribute("data-order");
      var c = document.getElementById("contact");
      if (c) c.scrollIntoView({ behavior: "smooth" });
      var sent = document.getElementById("sent");
      if (sent) sent.textContent = "تم اختيار: " + b.getAttribute("data-order") + " — املأ بياناتك وأرسل.";
    });
  });

  /* ---------- إرسال الطلب ---------- */
  var WEB3FORMS_KEY = "695ce5bd-52db-42c7-b87f-fabe3eceebf1";
  var INBOX_URL = "https://rawafed-inbox.samisaleh875.workers.dev";
  var form = document.getElementById("contactForm");
  var sentEl = document.getElementById("sent");
  var sendBtn = document.getElementById("sendBtn");
  var HISTORY_KEY = "rawafed_requests_v1";

  function showHistory() {
    var ul = document.getElementById("history");
    if (!ul) return;
    var h = [];
    try { h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); } catch (e) {}
    ul.innerHTML = h.length
      ? h.map(function (x) { return "<li>" + x.service + " — " + x.date + "</li>"; }).join("")
      : "<li>لا توجد طلبات بعد</li>";
  }
  showHistory();

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cName").value.trim();
      var email = document.getElementById("cEmail").value.trim();
      var service = document.getElementById("cService").value.trim();
      var message = document.getElementById("cMsg").value.trim();
      var bot = document.getElementById("cBot");

      if (!name || !message) { sentEl.textContent = "من فضلك اكتب اسمك ورسالتك."; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { sentEl.textContent = "اكتب بريدًا إلكترونيًا صحيحًا."; return; }
      if (bot && bot.checked) { return; }

      sendBtn.disabled = true;
      sendBtn.textContent = "جارٍ الإرسال...";
      sentEl.textContent = "";

      var payload = {
        access_key: WEB3FORMS_KEY,
        subject: "طلب جديد من موقع روافد",
        from_name: "موقع روافد",
        name: name,
        email: email,
        service: service || "غير محدد",
        message: message
      };

      fetch(INBOX_URL + "/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!(d && d.success && d.stored && d.id)) throw new Error("not stored");
          return { id: d.id };
        })
        .then(function (res) {
            sentEl.textContent = "✅ وصل طلبك" + (res && res.id ? " — رقم الطلب: " + res.id : "") + ". سنرد عليك على بريدك: " + email;
            var h = [];
            try { h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); } catch (err) {}
            h.push({ service: service || "طلب", date: new Date().toLocaleDateString("ar-EG") });
            try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); } catch (err) {}
            showHistory();
            form.reset();
        })
        .catch(function () {
          sentEl.innerHTML = "⚠️ ما قدرناش نأكد تسجيل طلبك. تواصل معانا على واتساب: " +
            '<a href="https://wa.me/201015484014" target="_blank" rel="noopener">واتساب روافد</a>' +
            ' أو <a href="mailto:samisaleh875@gmail.com">samisaleh875@gmail.com</a> — ومتقفلش الصفحة قبل ما تتأكد إن الرسالة اتبعتت.';
        })
        .then(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = "إرسال الطلب";
        });
    });
  }
})();

/* اشتغل من البيت — أدوات تفاعلية: حاسبة الصافي، حاسبة الهدف، متتبع الخطة، مولّد الرسائل */
(function (w, d) {
  'use strict';

  function $(id) { return d.getElementById(id); }
  function num(el, def) {
    var v = parseFloat((el && el.value || '').replace(/[^\d.]/g, ''));
    return isFinite(v) ? v : (def || 0);
  }
  function fmt(n, dec) {
    if (!isFinite(n)) return '—';
    var s = (dec === 0 ? Math.round(n) : Math.round(n * 100) / 100).toFixed(dec === 0 ? 0 : 2);
    var p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return p.join('.');
  }
  function store(k, v) { try { w.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function read(k) { try { var s = w.localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } }

  /* ---------- 1) حاسبة صافي المشروع ---------- */
  function calcNet() {
    var amount = num($('c-amount'), 0);
    var feePct = num($('c-fee'), 20);
    var withdraw = num($('c-withdraw'), 0);
    var rate = num($('c-rate'), 0);
    var count = num($('c-count'), 1) || 1;

    var fee = amount * (feePct / 100);
    var net = amount - fee - withdraw;
    if (net < 0) net = 0;
    var monthly = net * count;

    $('c-fee-out').textContent = fmt(fee) + ' $';
    $('c-net-usd').textContent = fmt(net) + ' $';
    $('c-monthly').textContent = fmt(monthly) + ' $';
    $('c-net-egp').textContent = rate > 0 ? fmt(net * rate, 0) + ' جنيه' : 'اكتب سعر الدولار تحت';
    $('c-monthly-egp').textContent = rate > 0 ? fmt(monthly * rate, 0) + ' جنيه' : '—';
  }

  /* ---------- 2) حاسبة الهدف الشهري ---------- */
  function calcGoal() {
    var target = num($('g-target'), 0);
    var price = num($('g-price'), 0);
    var rate = num($('g-rate'), 0);
    var feePct = num($('g-fee'), 20);

    var netPerProject = price * (1 - feePct / 100);
    if (netPerProject <= 0 || target <= 0 || rate <= 0) {
      $('g-need').textContent = '—';
      $('g-week').textContent = '—';
      $('g-note').textContent = 'كمّل الأرقام التلاتة: الهدف بالجنيه، سعر المشروع بالدولار، وسعر الدولار.';
      return;
    }
    var need = target / (netPerProject * rate);
    var perWeek = need / 4.3;
    $('g-need').textContent = fmt(need, 1) + ' مشروع/شهر';
    $('g-week').textContent = fmt(perWeek, 1) + ' مشروع/أسبوع';
    $('g-note').textContent = 'الحسبة على صافي ' + fmt(netPerProject) + ' $ للمشروع بعد العمولة. لو السعر اللي بتاخده أقل، الرقم هيزيد.';
  }

  /* ---------- 3) متتبع خطة الأربع أسابيع ---------- */
  var TKEY = 'eshtaghal_plan_v1';
  function planBoxes() { return d.querySelectorAll('[data-plan]'); }
  function paintPlan() {
    var boxes = planBoxes(), done = 0;
    for (var i = 0; i < boxes.length; i++) if (boxes[i].checked) done++;
    var total = boxes.length || 1;
    var pct = Math.round(done / total * 100);
    var bar = $('t-bar'), out = $('t-prog');
    if (bar) bar.style.width = pct + '%';
    if (out) out.textContent = done + ' من ' + total + ' (' + pct + '%)';
  }
  function initPlan() {
    var boxes = planBoxes();
    if (!boxes.length) return;
    var saved = read(TKEY) || {};
    for (var i = 0; i < boxes.length; i++) {
      var k = boxes[i].getAttribute('data-plan');
      boxes[i].checked = !!saved[k];
      boxes[i].addEventListener('change', function () {
        var all = planBoxes(), obj = {};
        for (var j = 0; j < all.length; j++) obj[all[j].getAttribute('data-plan')] = all[j].checked;
        store(TKEY, obj);
        paintPlan();
      });
    }
    var r = $('t-reset');
    if (r) r.addEventListener('click', function () {
      var all = planBoxes();
      for (var j = 0; j < all.length; j++) all[j].checked = false;
      store(TKEY, {});
      paintPlan();
    });
    paintPlan();
  }

  /* ---------- 4) مولّد رسائل العميل ---------- */
  var MSG = {
    offer: function (v) {
      return 'السلام عليكم ' + v.name + '،\n'
        + 'أنا سامي، بشتغل ' + v.service + '.\n'
        + 'شوفت طلبك وعندي فكرة واضحة ليه. سعري ' + v.price + ' $، والتسليم في ' + v.days + ' يوم.\n'
        + 'لو تحب أبعتلك عيّنة من شغلي أو أشرح الخطوات، قوللي وأنا جاهز.\n'
        + 'شكرًا لوقتك.';
    },
    follow: function (v) {
      return 'السلام عليكم ' + v.name + '،\n'
        + 'بتابع معاك بخصوص ' + v.service + '. لو لسه محتاج الشغل، أقدر أبدأ فورًا وأسلّم في ' + v.days + ' يوم بسعر ' + v.price + ' $.\n'
        + 'ولو عندك أي سؤال قبل ما تقرر، اسألني.';
    },
    deliver: function (v) {
      return 'السلام عليكم ' + v.name + '،\n'
        + 'الشغل خلص وجاهز: ' + v.service + '.\n'
        + 'بعتلك الملفات كاملة، وأي تعديل في حدود الاتفاق أنا جاهز أعمله.\n'
        + 'لو كل حاجة تمام، ياريت تقفل الطلب وتقيّم التجربة — ده بيساعدني أكمل. شكرًا!';
    },
    delay: function (v) {
      return 'السلام عليكم ' + v.name + '،\n'
        + 'عايز أكون صريح معاك: محتاج ' + v.days + ' يوم زيادة على ' + v.service + ' عشان أسلّمه بالجودة اللي تستاهلها.\n'
        + 'لو ده مش مناسب، أقدر أرجّعلك المبلغ كامل من غير مشاكل.\n'
        + 'آسف على الإزعاج، وبفضّل أقولك بدري على إني أسيبك تستنى.';
    }
  };
  function buildMsg() {
    var kind = ($('m-kind') || {}).value || 'offer';
    var v = {
      name: (($('m-name') || {}).value || '').trim() || 'باشمهندس',
      service: (($('m-service') || {}).value || '').trim() || 'التصميم',
      price: (($('m-price') || {}).value || '').trim() || '10',
      days: (($('m-days') || {}).value || '').trim() || '3'
    };
    var out = $('m-out');
    if (out) out.value = (MSG[kind] || MSG.offer)(v);
  }
  function copyMsg(btn) {
    var out = $('m-out');
    if (!out) return;
    var done = function () {
      var old = btn.getAttribute('data-old') || btn.textContent;
      btn.setAttribute('data-old', old);
      btn.textContent = 'اتنسخت ✓';
      setTimeout(function () { btn.textContent = old; }, 2200);
    };
    if (w.navigator.clipboard && w.navigator.clipboard.writeText) {
      w.navigator.clipboard.writeText(out.value).then(done, function () { out.select(); d.execCommand('copy'); done(); });
    } else {
      out.select();
      try { d.execCommand('copy'); } catch (e) {}
      done();
    }
  }

  function bind() {
    var ids = ['c-amount', 'c-fee', 'c-withdraw', 'c-rate', 'c-count'];
    for (var i = 0; i < ids.length; i++) {
      var el = $(ids[i]);
      if (el) { el.addEventListener('input', calcNet); el.addEventListener('change', calcNet); }
    }
    var gids = ['g-target', 'g-price', 'g-rate', 'g-fee'];
    for (var j = 0; j < gids.length; j++) {
      var g = $(gids[j]);
      if (g) { g.addEventListener('input', calcGoal); g.addEventListener('change', calcGoal); }
    }
    var mids = ['m-kind', 'm-name', 'm-service', 'm-price', 'm-days'];
    for (var k = 0; k < mids.length; k++) {
      var m = $(mids[k]);
      if (m) { m.addEventListener('input', buildMsg); m.addEventListener('change', buildMsg); }
    }
    var copyBtn = $('m-copy');
    if (copyBtn) copyBtn.addEventListener('click', function () { copyMsg(copyBtn); });
    initPlan();
    calcNet(); calcGoal(); buildMsg();
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', bind);
  else bind();
})(window, document);
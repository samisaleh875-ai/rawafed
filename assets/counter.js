/* بوصلة — عدّاد الزوار وتحميلات التطبيق. ملف واحد، بدون مكتبات وبدون كوكيز.
   التخزين على العامل المشترك sami-counters (Durable Object) — مش Workers KV،
   فمفيش سقف 1000 كتابة في اليوم على حساب سامي. */
(function () {
  var L = {
    ar: { foot: function (d) { return 'زوار اليوم: ' + d.today + ' · إجمالي الزيارات: ' + d.total + ' · من ' + d.countries + ' دولة · تحميلات التطبيق: ' + d.dlTotal; } },
    en: { foot: function (d) { return 'Visitors today: ' + d.today + ' · Total visits: ' + d.total + ' · From ' + d.countries + ' countries · App downloads: ' + d.dlTotal; } },
    fr: { foot: function (d) { return "Visiteurs aujourd'hui : " + d.today + ' · Visites au total : ' + d.total + ' · De ' + d.countries + ' pays · Téléchargements : ' + d.dlTotal; } },
    es: { foot: function (d) { return 'Visitantes hoy: ' + d.today + ' · Visitas totales: ' + d.total + ' · De ' + d.countries + ' países · Descargas: ' + d.dlTotal; } },
    de: { foot: function (d) { return 'Besucher heute: ' + d.today + ' · Besuche insgesamt: ' + d.total + ' · Aus ' + d.countries + ' Ländern · App-Downloads: ' + d.dlTotal; } },
    tr: { foot: function (d) { return 'Bugünkü ziyaretçi: ' + d.today + ' · Toplam ziyaret: ' + d.total + ' · ' + d.countries + ' ülkeden · Uygulama indirme: ' + d.dlTotal; } },
    ur: { foot: function (d) { return 'آج کے زائرین: ' + d.today + ' · کل ملاقاتیں: ' + d.total + ' · ' + d.countries + ' ممالک سے · ایپ ڈاؤن لوڈز: ' + d.dlTotal; } },
    id: { foot: function (d) { return 'Pengunjung hari ini: ' + d.today + ' · Total kunjungan: ' + d.total + ' · Dari ' + d.countries + ' negara · Unduhan aplikasi: ' + d.dlTotal; } },
    ru: { foot: function (d) { return 'Посетителей сегодня: ' + d.today + ' · Всего посещений: ' + d.total + ' · Из ' + d.countries + ' стран · Загрузок приложения: ' + d.dlTotal; } }
  };
  var API = 'https://sami-counters.samisaleh875.workers.dev/api/count';
  var SITE = 'bawsala';
  var KEY = 'bs_internal';
  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  var T = L[lang] || L.ar;
  function flag(on) {
    try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {}
    try {
      if (on) document.cookie = KEY + '=1;path=/;max-age=31536000;SameSite=Lax';
      else document.cookie = KEY + '=;path=/;max-age=0;SameSite=Lax';
    } catch (e) {}
  }
  function isInternal() {
    try { if (localStorage.getItem(KEY) === '1') return true; } catch (e) {}
    try { if (new RegExp('(^|;\\s*)' + KEY + '=1').test(document.cookie)) return true; } catch (e) {}
    return false;
  }
  try {
    var q = location.search;
    if (/[?&](internal|owner|me)=1\b/.test(q)) flag(true);
    else if (/[?&](internal|owner)=0\b/.test(q)) flag(false);
  } catch (e) {}
  var INTERNAL = isInternal();
  var UA = navigator.userAgent || '';
  var AGENT = !UA || UA.length < 30 ||
    /bot\b|bot\/|crawl|spider|slurp|headless|phantom|selenium|puppeteer|playwright|webdriver|chrome-latest|\bpython|curl\/|wget|axios|node-fetch|libwww|httpclient|okhttp|go-http|scrapy|java\/|perl|ruby|aiohttp|httpx/i.test(UA) ||
    /googlebot|bingbot|yandex|duckduck|baidu|applebot|ahrefs|semrush|mj12|dotbot|petal|bytespider|gptbot|chatgpt-user|oai-searchbot|claudebot|anthropic|perplexity|ccbot|amazonbot|facebookexternalhit|twitterbot|linkedinbot|embedly|pinterest|slackbot|telegrambot|discordbot|whatsapp|skypeuripreview|vkshare|redditbot|quora|feedly|feedspot|uptime|pingdom|statuscake|site24x7|gtmetrix|lighthouse|pagespeed|monitor|ping\b/i.test(UA);
  try { if (navigator.webdriver) AGENT = true; } catch (e) {}
  try { if (!navigator.languages || !navigator.languages.length) AGENT = true; } catch (e) {}
  try { if (typeof navigator.plugins !== 'undefined' && navigator.plugins && navigator.plugins.length === 0 && /chrome/i.test(UA) && !/mobile/i.test(UA)) AGENT = true; } catch (e) {}
  var PREVIEW = /^[0-9a-f]{8}\./i.test(location.hostname) || location.hostname.indexOf('--') > -1;
  try { if (/[?&]nocount=1\b/.test(location.search)) AGENT = true; if (/[?&]count=1\b/.test(location.search)) { AGENT = false; PREVIEW = false; } } catch (e) {}
  if (AGENT || PREVIEW) INTERNAL = true;   /* وكيل/معاينة/سكربت: بيقرأ الأرقام من غير ما يزوّدها */

  var vid = '';
  try {
    vid = localStorage.getItem('bs_vid') || '';
    if (!vid) {
      vid = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('bs_vid', vid);
    }
  } catch (e) { vid = ''; }

  function fmt(n) {
    var v = Number(n) || 0;
    try { return new Intl.NumberFormat('en-US').format(v); } catch (e) { return String(v); }
  }
  function pickLang() {
    var m = location.pathname.match(/^\/(en|fr|es|de|tr|ur|id|ru)\//);
    var k = m ? m[1] : 'ar';
    return L[k] ? k : 'ar';
  }
  /* حالة الصفر: مانعرضش «من 6 دولة» قبل ما يبقى فيه زوار حقيقيين */
  var ZERO = {
    ar: 'زوار اليوم: 0 · إجمالي الزيارات: 0',
    en: 'Visitors today: 0 · Total visits: 0',
    fr: "Visiteurs aujourd'hui : 0 · Visites au total : 0",
    es: 'Visitantes hoy: 0 · Visitas totales: 0',
    de: 'Besucher heute: 0 · Insgesamt: 0',
    tr: 'Bugünkü ziyaretçi: 0 · Toplam ziyaret: 0',
    ur: 'آج کے زائرین: 0 · کل ملاقاتیں: 0',
    id: 'Pengunjung hari ini: 0 · Total kunjungan: 0',
    ru: 'Посетителей сегодня: 0 · Всего посещений: 0'
  };
  function paint(d) {
    if (!d || d.error) return;
    try {
      var t = Number(d.today) || 0;
      var tot = Number(d.total) || 0;
      var dl = Number(d.dlTotal !== undefined ? d.dlTotal : d.downloads) || 0;
      var cs = (d.countries && d.countries.length !== undefined) ? d.countries.length : (Number(d.countries) || 0);
      var T = L[pickLang()];
      if (!T) return;
      var el = document.getElementById('bs-count');
      if (!el) {
        var cp = document.querySelector('footer.site .copy') || document.querySelector('.copy');
        var f = document.querySelector('footer.site .wrap') || document.querySelector('footer');
        if (!cp && !f) return;
        el = document.createElement('div');
        el.id = 'bs-count';
        el.style.cssText = 'margin-top:10px;font-size:12.5px;opacity:.6;text-align:center';
        if (cp && cp.parentNode) cp.parentNode.insertBefore(el, cp); else f.appendChild(el);
      }
      var kk = pickLang();
      el.textContent = T.foot({ today: fmt(t), total: fmt(tot), countries: fmt(cs), dlTotal: fmt(dl) });
    } catch (e) {}
  }
  function get(extra) {
    var u = API + '?site=' + SITE + '&vid=' + encodeURIComponent(vid) + (INTERNAL ? '&internal=1' : '&hit=1') + (extra || '');
    try {
      var c = window.AbortController ? new AbortController() : null;
      var t = setTimeout(function () { if (c) c.abort(); }, 6000);
      fetch(u, { cache: 'no-store', signal: c && c.signal })
        .then(function (r) { return r.json(); })
        .then(function (d) { clearTimeout(t); paint(d); })
        .catch(function () {});
    } catch (e) {}
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  /* زيارة واحدة لكل متصفح في اليوم: بعد أول تسجيل لا نرسل أي طلب بقية اليوم */
  function alreadyPinged() {
    try { return localStorage.getItem('bs_ping') === todayStr(); } catch (e) { return false; }
  }
  function markPinged() {
    try { localStorage.setItem('bs_ping', todayStr()); } catch (e) {}
  }
  function init() {
    /* أول زيارة في اليوم تُحسب؛ باقي زيارات اليوم تُقرأ من غير ما تزوّد العدد */
    if (!alreadyPinged()) { markPinged(); get(''); } else { get('&internal=1'); }
    var links = document.querySelectorAll('[data-count-download]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        try {
          if (INTERNAL) return;
          var u = API + '?site=' + SITE + '&vid=' + encodeURIComponent(vid) + '&type=download&hit=1';
          if (navigator.sendBeacon) navigator.sendBeacon(u); else fetch(u, { keepalive: true });
        } catch (e) {}
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

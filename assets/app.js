/* تعطيل تسجيل service worker — عطل حي ٢٥ ديسمبر: التسجيل كان بيعمل حلقة reload مع sw.js اللي بيلغي نفسه */
try { if (navigator.serviceWorker) { navigator.serviceWorker.register = function () { return Promise.reject(new Error("sw disabled")); }; } } catch (e) {}
/* بوصلة — UI v2 */
var IDX=null, IDXQ={};
function norm(s){return (s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ]/g,'');}
function loadIdx(cb,lang){if(IDX)return cb(IDX);if(IDXQ[lang]){IDXQ[lang].push(cb);return;}
  IDXQ[lang]=[cb];fetch('/rawafed/data/tools-'+lang+'.json').then(function(r){return r.json();}).then(function(d){IDX=d;IDXQ[lang].forEach(function(f){f(d);});IDXQ[lang]=[];});}

/* ---------- theme ---------- */
function themeSet(t){
  document.documentElement.setAttribute('data-theme',t);
  try{localStorage.setItem('bs-theme',t);}catch(e){}
  var SUN='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
  var MOON='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var b=document.getElementById('themebtn');if(b){b.innerHTML=t==='dark'?SUN:MOON;b.setAttribute('aria-pressed',t==='dark');}
  var m=document.querySelector('meta[name="theme-color"]:not([media])');if(m){m.setAttribute('content',t==='dark'?'#0b0e1a':'#f6f7fb');}
}
function themeInit(){
  var t=document.documentElement.getAttribute('data-theme');
  if(!t){try{t=localStorage.getItem('bs-theme');}catch(e){}}
  if(!t){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}
  themeSet(t);
  var b=document.getElementById('themebtn');
  if(b){b.addEventListener('click',function(){themeSet(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');});}
}

/* ---------- search with suggestions ---------- */
function esc(s){return (s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function mark(text,q){
  var t=esc(text||'');if(!q)return t;
  var i=norm(t).indexOf(q);
  if(i<0)return t;
  return t.slice(0,i)+'<mark>'+t.slice(i,i+q.length)+'</mark>'+t.slice(i+q.length);
}
function searchUI(inpId,resId,lang){
  var inp=document.getElementById(inpId),res=document.getElementById(resId);if(!inp||!res)return;
  var hits=[],sel=-1;
  inp.setAttribute('autocomplete','off');inp.setAttribute('role','combobox');
  inp.setAttribute('aria-expanded','false');inp.setAttribute('aria-controls',resId);
  function place(){
    var r=inp.getBoundingClientRect();
    res.style.width='max-content';
    var nat=res.getBoundingClientRect().width;
    var w=Math.min(400,Math.max(260,Math.round(nat)));
    w=Math.min(w,Math.round(r.width));
    var rtl=(getComputedStyle(inp).direction==='rtl')||(document.documentElement.dir==='rtl');
    var l=rtl?(r.right-w):r.left;
    l=Math.max(8,Math.min(l,window.innerWidth-w-8));
    res.style.width=w+'px';res.style.left=l+'px';res.style.top=(r.bottom+8)+'px';
  }
  function paint(){
    var foot='<a class="seeall" href="/rawafed/search/?q='+encodeURIComponent(inp.value.trim())+'">شوف كل النتائج ←</a>';
    if(!hits.length){res.innerHTML='<div class="none">—</div>'+foot;return;}
    res.innerHTML=hits.map(function(t,i){
      var cat=esc(t.c||''),pr=esc(t.p||'');
      return '<a href="'+t.u+'" data-i="'+i+'"'+(i===sel?' class="on"':'')+'>'+
        '<span class="av">'+esc((t.n||'?').slice(0,1))+'</span>'+
        '<span class="tx"><b>'+mark(t.n,inp.value.trim()?norm(inp.value.trim()):'')+'</b><small>'+cat+'</small></span>'+
        (pr?'<span class="pr">'+pr+'</span>':'')+'<span class="arw">↗</span></a>';
    }).join('')+foot;
  }
  function run(){
    var q=norm(inp.value.trim());
    if(q.length<2){res.style.display='none';inp.setAttribute('aria-expanded','false');return;}
    loadIdx(function(d){
      function score(t){
        var n=norm(t.n),al=norm(t.al||''),c=norm(t.c||''),k=norm((t.g||'')+' '+(t.ga||'')+' '+(t.ke||'')+' '+(t.ka||''));
        if(n.indexOf(q)===0||al.indexOf(q)===0)return 0;
        if(n.indexOf(q)>-1||al.indexOf(q)>-1)return 1;
        if(c.indexOf(q)>-1)return 2;
        if(k.indexOf(q)>-1)return 3;
        var w=q.split(/\s+/).filter(function(x){return x.length>2;});
        if(w.length>1){var hit=w.filter(function(x){return k.indexOf(x)>-1||n.indexOf(x)>-1;}).length;if(hit>0)return 4+(w.length-hit);}
        return 9;
      }
      hits=d.map(function(t){return {t:t,s:score(t)};}).filter(function(x){return x.s<4;})
            .sort(function(a,b){return a.s-b.s||a.t.n.length-b.t.n.length;}).slice(0,6).map(function(x){return x.t;});
      sel=-1;paint();res.style.display='block';place();inp.setAttribute('aria-expanded','true');
    },lang);
  }
  window.addEventListener('resize',function(){if(res.style.display==='block')place();});
  window.addEventListener('scroll',function(){if(res.style.display==='block')place();},{passive:true});
  var t=null;
  inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(run,90);});
  inp.addEventListener('keydown',function(e){
    if(res.style.display!=='block')return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();sel=(e.key==='ArrowDown')?(sel+1)%hits.length:(sel-1+hits.length)%hits.length;
      paint();var on=res.querySelector('a.on');if(on)on.scrollIntoView({block:'nearest'});
    } else if(e.key==='Enter'&&sel>-1&&hits[sel]){location.href=hits[sel].u;}
    else if(e.key==='Escape'){res.style.display='none';inp.setAttribute('aria-expanded','false');}
  });
  inp.addEventListener('focus',function(){if(inp.value.trim().length>=2)run();});
  try{
    var q0=new URLSearchParams(location.search).get('q');
    if(q0){inp.value=q0;setTimeout(run,120);}
  }catch(e){}
  document.addEventListener('click',function(e){if(!res.contains(e.target)&&e.target!==inp){res.style.display='none';inp.setAttribute('aria-expanded','false');}});
}

/* ---------- filters ---------- */
var _hay=null;
var _limit=50,_shown=50;
function filterGrid(){
  var pr=[].slice.call(document.querySelectorAll('.fpr:checked')).map(function(x){return x.value;});
  var cat=[].slice.call(document.querySelectorAll('.fcat.on')).map(function(x){return x.dataset.c;});
  var and=document.getElementById('fand')&&document.getElementById('fand').checked;
  var cards=document.querySelectorAll('#allgrid .card');var shown=0;
  if(!_hay){_hay=[];cards.forEach(function(c){_hay.push((c.textContent||'').toLowerCase());});}
  cards.forEach(function(c,i){
    var okp=!pr.length||pr.indexOf(c.dataset.p)>-1;
    var okc=!cat.length||cat.indexOf(c.dataset.c)>-1;
    var oka=!and||!!c.querySelector('a[href*="play.google.com"]');
    var vis=okp&&okc&&oka;
    if(vis){shown++;c.style.display=(shown<=_shown)?'':'none';}
    else{c.style.display='none';}
  });
  var fc=document.getElementById('fcount');
  if(fc){var tot=cards.length;fc.textContent=shown===tot?'':(shown+' / '+tot);}
  moreBtn(shown);
}
function moreBtn(shown){
  var b=document.getElementById('allmore');
  if(!b){
    var grid=document.getElementById('allgrid');if(!grid)return;
    var wrap=document.createElement('div');
    wrap.style.cssText='text-align:center;margin:18px 0 4px';
    b=document.createElement('button');
    b.type='button';b.id='allmore';b.className='chip';
    wrap.appendChild(b);grid.parentNode.insertBefore(wrap,grid.nextSibling);
    b.addEventListener('click',function(){_shown+=_limit;filterGrid();});
  }
  var rest=shown-_shown;
  if(rest>0){b.style.display='';b.textContent='شوف المزيد ('+rest+' أداة)';}
  else{b.style.display='none';}
}
document.addEventListener('change',function(e){if(e.target&&(e.target.classList.contains('fpr')||e.target.id==='fand')){_shown=_limit;filterGrid();}});
document.addEventListener('click',function(e){
  var ch=e.target.closest?e.target.closest('.fcat'):null;
  if(ch){ch.classList.toggle('on');_shown=_limit;filterGrid();}
});
document.addEventListener('DOMContentLoaded',function(){themeInit();try{filterGrid();}catch(e){}});

/* ---------- compare ---------- */
function cmpPage(labels,data){
  var sels=document.querySelectorAll('.cmpsel');if(!sels.length)return;
  function render(){
    var picks=[].slice.call(sels).map(function(s){return s.value;}).filter(Boolean);
    var tools=picks.map(function(sl){return data.filter(function(t){return t.sl===sl;})[0];}).filter(Boolean);
    var box=document.getElementById('cmpout');
    if(tools.length<2){box.innerHTML='';return;}
    var h='<table class="compare-table"><tr><th></th>'+tools.map(function(t){return '<th>'+esc(t.n)+'</th>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.cat+'</th>'+tools.map(function(t){return '<td>'+esc(t.c)+'</td>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.price+'</th>'+tools.map(function(t){return '<td>'+esc(t.p)+'</td>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.what+'</th>'+tools.map(function(t){return '<td>'+esc(t.w)+'</td>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.limits+'</th>'+tools.map(function(t){return '<td><ul>'+t.l.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></td>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.best+'</th>'+tools.map(function(t){return '<td>'+esc(t.b)+'</td>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.cons+'</th>'+tools.map(function(t){return '<td><ul>'+t.o.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></td>';}).join('')+'</tr>';
    h+='<tr><th>'+labels.link+'</th>'+tools.map(function(t){return '<td><a href="'+esc(t.off)+'" rel="nofollow noopener" target="_blank">'+labels.official+'</a></td>';}).join('')+'</tr></table>';
    box.innerHTML=h;
  }
  sels.forEach(function(s){s.addEventListener('change',render);});
  var q=new URLSearchParams(location.search);
  [['a',0],['b',1],['c',2]].forEach(function(p){if(q.get(p[0])&&sels[p[1]]){sels[p[1]].value=q.get(p[0]);}});
  render();
}

/* ---------- share ---------- */
var SHARE_TXT={
 ar:'بوصلة — دليل أدوات الذكاء الاصطناعي المجانية: 319 أداة مشروحة بحدود خططها المجانية.',
 en:'Bawsala — a guide to free AI tools: 120 tools with their free-plan limits explained.',
 fr:'Bawsala — un guide des outils IA gratuits : 120 outils avec les limites de leurs offres gratuites.',
 es:'Bawsala — una guía de herramientas de IA gratis: 120 herramientas con los límites de sus planes gratuitos.',
 de:'Bawsala — ein Leitfaden zu kostenlosen KI-Tools: 120 Tools mit den Grenzen ihrer Gratis-Tarife.',
 tr:'Bawsala — ücretsiz yapay zekâ araçları rehberi: 120 araç ve ücretsiz plan sınırları.',
 ur:'بوصلة — مفت اے آئی ٹولز کی گائیڈ: 120 ٹولز اور ان کے مفت پلان کی حدیں۔',
 id:'Bawsala — panduan alat AI gratis: 120 alat dengan batas paket gratisnya.',
 ru:'Bawsala — гид по бесплатным ИИ-инструментам: 120 инструментов с лимитами бесплатных тарифов.'
};
var SHARE_L={
 ar:{title:'شارك الصفحة',copy:'انسخ اللينك',wa:'واتساب',tg:'تليجرام',fb:'فيسبوك',x:'إكس',close:'إغلاق',done:'تم نسخ اللينك ✓'},
 en:{title:'Share this page',copy:'Copy link',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Close',done:'Link copied ✓'},
 fr:{title:'Partager la page',copy:'Copier le lien',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Fermer',done:'Lien copié ✓'},
 es:{title:'Compartir la página',copy:'Copiar enlace',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Cerrar',done:'Enlace copiado ✓'},
 de:{title:'Seite teilen',copy:'Link kopieren',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Schließen',done:'Link kopiert ✓'},
 tr:{title:'Sayfayı paylaş',copy:'Bağlantıyı kopyala',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Kapat',done:'Bağlantı kopyalandı ✓'},
 ur:{title:'صفحہ شیئر کریں',copy:'لنک کاپی کریں',wa:'واٹس ایپ',tg:'ٹیلی گرام',fb:'فیس بک',x:'X',close:'بند کریں',done:'لنک کاپی ہو گیا ✓'},
 id:{title:'Bagikan halaman',copy:'Salin tautan',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Tutup',done:'Tautan disalin ✓'},
 ru:{title:'Поделиться',copy:'Копировать ссылку',wa:'WhatsApp',tg:'Telegram',fb:'Facebook',x:'X',close:'Закрыть',done:'Ссылка скопирована ✓'}
};
function cleanURL(){var p=location.pathname.replace(/index\.html$/,'');if(p==='/'){return location.origin;}if(p.slice(-1)==='/'){p=p.slice(0,-1);}return location.origin+p;}
function toast(msg){var t=document.getElementById('bstoast');if(!t){t=document.createElement('div');t.id='bstoast';t.className='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on');},2200);}
function copyText(txt){
  if(navigator.clipboard&&navigator.clipboard.writeText){return navigator.clipboard.writeText(txt);}
  return new Promise(function(res){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(a);res();});
}
function initShare(){
  var btn=document.getElementById('sharebtn');if(!btn)return;
  var lang=(document.documentElement.lang||'ar').slice(0,2);
  var L=SHARE_L[lang]||SHARE_L.ar, TXT=SHARE_TXT[lang]||SHARE_TXT.ar;
  var sheet=null;
  function build(){
    if(sheet)return sheet;
    sheet=document.createElement('div');sheet.className='sheet';sheet.id='bssheet';
    var u=encodeURIComponent(cleanURL()), t=encodeURIComponent(TXT), ut=u+'%20'+t;
    sheet.innerHTML='<div class="sheetbox" role="dialog" aria-modal="true" aria-label="'+L.title+'">'+
      '<h3>'+L.title+'</h3><p class="shurl">'+cleanURL()+'</p>'+
      '<div class="shrow">'+
      '<button type="button" class="shcopy">'+L.copy+'</button>'+
      '<a class="wa" href="https://wa.me/?text='+ut+'" target="_blank" rel="noopener">'+L.wa+'</a>'+
      '<a class="tg" href="https://t.me/share/url?url='+u+'&text='+t+'" target="_blank" rel="noopener">'+L.tg+'</a>'+
      '<a class="fb" href="https://www.facebook.com/sharer/sharer.php?u='+u+'" target="_blank" rel="noopener">'+L.fb+'</a>'+
      '<a class="xx" href="https://twitter.com/intent/tweet?url='+u+'&text='+t+'" target="_blank" rel="noopener">'+L.x+'</a>'+
      '</div><button type="button" class="shclose">'+L.close+'</button></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('click',function(e){if(e.target===sheet){sheet.classList.remove('on');}});
    sheet.querySelector('.shclose').addEventListener('click',function(){sheet.classList.remove('on');});
    sheet.querySelector('.shcopy').addEventListener('click',function(){copyText(cleanURL()+'\n'+TXT).then(function(){toast(L.done);});});
    return sheet;
  }
  btn.addEventListener('click',function(){
    var url=cleanURL();
    if(navigator.share&&(window.matchMedia('(pointer: coarse)').matches||window.innerWidth<760)){
      navigator.share({title:document.title,text:TXT,url:url}).catch(function(){build().classList.add('on');});
      return;
    }
    build().classList.add('on');
  });
}
document.addEventListener('DOMContentLoaded',initShare);

/* ---------- PWA ---------- */
var INSTALL_L={ar:'ثبّت التطبيق',en:'Install app',fr:'Installer',es:'Instalar',de:'App installieren',tr:'Uygulamayı kur',ur:'ایپ انسٹال کریں',id:'Pasang aplikasi',ru:'Установить'};
var _deferred=null;
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}
window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();_deferred=e;
  window.__bsPrompt=e;
  var b=document.getElementById('installbtn');
  if(b){b.hidden=false;}
});
function initInstall(){
  var b=document.getElementById('installbtn');if(!b)return;
  var lang=(document.documentElement.lang||'ar').slice(0,2);
  b.textContent='⤓ '+(INSTALL_L[lang]||INSTALL_L.ar);
  if(window.matchMedia('(display-mode: standalone)').matches){b.hidden=true;return;}
  b.hidden=false;
  b.addEventListener('click',function(){
    if(_deferred){_deferred.prompt();_deferred.userChoice.then(function(){_deferred=null;b.hidden=true;});}
    else{location.href='/rawafed/download/';}
  });
}
document.addEventListener('DOMContentLoaded',initInstall);

/* ---------- phone: bottom shortcuts + short search hint ---------- */
var MBAR_L={ar:['الرئيسية','ابحث'],en:['Home','Search'],fr:['Accueil','Rechercher'],es:['Inicio','Buscar'],de:['Start','Suchen'],tr:['Ana sayfa','Ara'],ur:['ہوم','تلاش'],id:['Beranda','Cari'],ru:['Главная','Поиск']};
var PH_L={ar:'ابحث عن أداة… مثال: ترجمة',en:'Search a tool… e.g. translation',fr:'Chercher un outil… ex. traduction',es:'Buscar una herramienta… ej. traducción',de:'Tool suchen… z. B. Übersetzung',tr:'Araç ara… ör. çeviri',ur:'ٹول تلاش کریں… مثلاً ترجمہ',id:'Cari alat… mis. terjemahan',ru:'Поиск инструмента… напр. перевод'};
function initMBar(){
  var lang=(document.documentElement.lang||'ar').slice(0,2);
  var path=location.pathname.replace(/index\.html$/,'');
  if(/^\/([a-z]{2}\/)?$/.test(path))return;
  var baseMatch=path.match(/^\/rawafed(?:\/|$)/);var m=path.match(/^\/([a-z]{2})\//), root=baseMatch?'/rawafed/':(m?('/'+m[1]+'/'):'/');
  var L=MBAR_L[lang]||MBAR_L.ar;
  var bar=document.createElement('div');bar.className='mbar on';
  bar.innerHTML='<a href="'+root+'"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5.5 9.5V20h13V9.5\"/></svg> '+L[0]+'</a><a class="prim" href="'+root+'?focus=q"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg> '+L[1]+'</a>';
  document.body.appendChild(bar);document.body.classList.add('has-mbar');
  var nb=document.querySelector('.navbtns');if(nb&&!nb.closest('.mbar')){bar.appendChild(nb);nb.classList.add('in-bar');}
}
function initSearchHint(){
  var q=document.getElementById('q');if(!q)return;
  if(window.innerWidth<520){var lang=(document.documentElement.lang||'ar').slice(0,2);if(PH_L[lang])q.setAttribute('placeholder',PH_L[lang]);}
  if(/[?&]focus=q\b/.test(location.search)){q.focus();q.scrollIntoView({block:'center'});}
}
document.addEventListener('DOMContentLoaded',function(){initMBar();initSearchHint();});
/* ---- search index: warm it only when the visitor shows search intent ---- */
(function(){
  var warmed=false;
  function warm(){
    if(warmed)return;warmed=true;
    try{
      var lang=(document.documentElement.lang||'ar').slice(0,2);
      if(!lang) return;
      fetch('/rawafed/data/tools-'+lang+'.json',{cache:'force-cache'}).catch(function(){});
    }catch(e){}
  }
  function arm(){
    ['pointerdown','touchstart','keydown','focusin'].forEach(function(ev){
      document.addEventListener(ev,function(e){
        var t=e.target;
        if(t&&(t.id==='q'||t.closest&&t.closest('.searchbox,.search')))warm();
      },{passive:true,once:false});
    });
    setTimeout(warm,12000);
  }
  if(document.readyState==='complete')arm();
  else window.addEventListener('load',arm);
})();

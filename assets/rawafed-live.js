/* Rawafed Live Experience — local-first interactions, no external libraries */
(function(){
  'use strict';
  if(window.__rawafedLive)return;window.__rawafedLive=true;
  var $=function(s,r){return (r||document).querySelector(s);};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var KEY='rawafed.saved.v1', host;
  function read(){try{var x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x:[]}catch(e){return[]}}
  function write(x){try{localStorage.setItem(KEY,JSON.stringify(x));return true}catch(e){return false}}
  function clean(s){return String(s||'').replace(/[<>]/g,'').trim().slice(0,180)}
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;')}
  function ar(n){return new Intl.NumberFormat('ar-EG').format(n)}
  function tile(href,icon,title,sub){return '<a class="rf-live__tile" href="'+href+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg><span><b>'+title+'</b><small>'+sub+'</small></span></a>'}
  function mount(){
    if($('.rf-live'))return;
    var section=$('.rf-secgrid');if(!section)return;
    host=document.createElement('section');host.className='rf-live';host.setAttribute('aria-label','مركز روافد التفاعلي');
    host.innerHTML='<div class="rf-live__bar"><div class="rf-live__identity"><span class="rf-live__pulse" aria-hidden="true"></span><div><div class="rf-live__title">مركز روافد الحي</div><div class="rf-live__sub">مساحتك للوصول السريع والمتابعة والحفظ على جهازك</div></div></div><div><div class="rf-live__sub" id="rfLiveDate"></div><div class="rf-live__clock" id="rfLiveClock" aria-live="off">--:--:--</div></div></div>'+
    '<div class="rf-live__grid">'+
    tile('./#foras','<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/>','الفرص','تصفّح الفرص ومصادرها')+
    tile('./tools/','<path d="M14.7 6.3a4 4 0 1 0 3 3L21 12.5 12.5 21l-3-3z"/>','الأدوات','أدوات عملية داخل الموقع')+
    tile('./#library','<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5v14"/>','المكتبة','أدلة قابلة للتطبيق')+
    tile('./projects/','<path d="M3 7h18v13H3z"/><path d="M8 7V4h8v3M3 12h18"/>','مشروعك','حوّل الفكرة إلى خطة')+
    tile('./sanad/','<path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>','سند','مساندة وخدمات')+
    tile('./eshtaghal/','<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8M12 18v4"/>','العمل من البيت','موارد وأدلة العمل')+
    tile('./store/','<path d="M4 8h16l-1 12H5L4 8z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>','المتجر','منتجات وحزم روافد')+
    tile('https://samisaleh875-ai.github.io/rawabti/','<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>','كل الروابط','بوابة مشاريع سامي صالح')+
    '</div><div class="rf-live__saved"><div><strong>قائمة المحفوظات</strong><div class="rf-live__sub">تُحفظ محليًا على هذا الجهاز فقط</div></div><span class="rf-live__saved-count" id="rfSavedCount">٠</span><button class="rf-save" type="button" id="rfSavedToggle" aria-expanded="false">عرض المحفوظات</button></div><div class="rf-live__list" id="rfSavedList" hidden></div><p class="rf-live__searchhint">اختصار سريع: اضغط Ctrl + K للانتقال إلى البحث، أو استخدم زر البحث أعلى الصفحة.</p>';
    section.insertAdjacentElement('afterend',host);
    var top=document.createElement('button');top.className='rf-live__top';top.type='button';top.textContent='↑';top.setAttribute('aria-label','العودة إلى أعلى الصفحة');top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});document.body.appendChild(top);
    window.addEventListener('scroll',function(){top.classList.toggle('is-visible',window.scrollY>500)},{passive:true});
    $('#rfSavedToggle').addEventListener('click',function(){var list=$('#rfSavedList');var open=list.hidden;list.hidden=!open;this.setAttribute('aria-expanded',String(open));this.textContent=open?'إخفاء المحفوظات':'عرض المحفوظات';});
    renderSaved();updateClock();setInterval(updateClock,1000);addSaveButtons();
    var q=$('#q');if(q){document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q.focus();q.scrollIntoView({behavior:'smooth',block:'center'});}})}
  }
  function updateClock(){
    var now=new Date(),c=$('#rfLiveClock'),d=$('#rfLiveDate');if(!c||!d)return;
    c.textContent=new Intl.DateTimeFormat('ar-EG',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(now);
    d.textContent=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
  }
  function cardData(card){
    var title=clean(($('h3',card)||{}).textContent),link=$('a.src[href]',card);
    var url=link?link.href:location.href;if(!/^https?:$/.test(new URL(url,location.href).protocol))url=location.href;return {id:(link?link.getAttribute('href'):'')+'|'+title,title:title,url:url};
  }
  function addSaveButtons(){
    $$('#jobs .card').forEach(function(card){
      if($('.rf-save',card))return;
      var data=cardData(card);if(!data.title)return;
      var b=document.createElement('button');b.type='button';b.className='rf-save';b.dataset.rfSave='1';b.setAttribute('aria-pressed',String(read().some(function(x){return x.id===data.id})));b.textContent=b.getAttribute('aria-pressed')==='true'?'★ محفوظ':'☆ احفظ الفرصة';
      b.addEventListener('click',function(){
        var items=read(),at=items.findIndex(function(x){return x.id===data.id});
        if(at>=0)items.splice(at,1);else items.unshift(data);
        if(!write(items)){alert('تعذّر الحفظ على هذا الجهاز.');return}
        b.setAttribute('aria-pressed',String(at<0));b.textContent=at<0?'★ محفوظ':'☆ احفظ الفرصة';renderSaved();
      });
      var verify=$('.verify',card);(verify||card).insertAdjacentElement(verify?'beforebegin':'beforeend',b);
    });
  }
  function renderSaved(){
    var items=read(),count=$('#rfSavedCount'),list=$('#rfSavedList');if(count)count.textContent=ar(items.length);if(!list)return;
    if(!items.length){list.innerHTML='<p class="rf-live__empty">لم تحفظ فرصًا بعد. استخدم زر «احفظ الفرصة» بجوار أي فرصة للعودة إليها لاحقًا.</p>';return}
    list.innerHTML=items.map(function(x,i){return '<div class="rf-live__saved-item"><a href="'+String(x.url).replace(/"/g,'&quot;')+'">'+esc(clean(x.title))+'</a><button type="button" class="rf-live__remove" data-remove="'+i+'">إزالة</button></div>'}).join('');
    $$('[data-remove]',list).forEach(function(b){b.addEventListener('click',function(){var a=read();a.splice(Number(b.dataset.remove),1);write(a);renderSaved();$$('#jobs .card').forEach(function(card){var d=cardData(card),btn=$('.rf-save',card);if(btn&&btn.getAttribute('aria-pressed')==='true'&&!a.some(function(x){return x.id===d.id})){btn.setAttribute('aria-pressed','false');btn.textContent='☆ احفظ الفرصة'}})})});
  }
  function init(){mount();if(!host)return;var target=$('#jobs');if(target&&window.MutationObserver){new MutationObserver(addSaveButtons).observe(target,{childList:true,subtree:true})}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
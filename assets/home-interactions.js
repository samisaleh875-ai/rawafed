/* Rawafed homepage search + opportunity filters */
(function(){
 'use strict';
 var q=document.getElementById('q'),results=document.getElementById('results');
 var cards=Array.prototype.slice.call(document.querySelectorAll('#jobs .card'));
 var filters=Array.prototype.slice.call(document.querySelectorAll('.filters [data-f]'));
 var active='all',query='';
 function norm(s){return String(s||'').toLocaleLowerCase('ar').replace(/[\u064B-\u065F\u0670]/g,'').trim();}
 function apply(){
  var needle=norm(query),shown=[];
  cards.forEach(function(card,i){
   if(!card.id)card.id='rawafed-job-'+(i+1);
   var category=card.getAttribute('data-cat')||'';
   var categoryOK=active==='all'||category===active;
   var text=norm(card.textContent);
   var queryOK=!needle||text.indexOf(needle)!==-1;
   var visible=categoryOK&&queryOK;
   card.hidden=!visible;
   if(visible)shown.push(card);
  });
  filters.forEach(function(b){var on=(b.getAttribute('data-f')||'all')===active;b.setAttribute('aria-pressed',String(on));});
  if(results){
   if(!needle){results.innerHTML='';results.removeAttribute('data-active');return;}
   results.setAttribute('data-active','1');
   results.innerHTML=shown.length
    ? '<p class="rf-search-summary">نتائج البحث: <b>'+shown.length.toLocaleString('ar-EG')+'</b></p><ul class="rf-search-results">'+shown.slice(0,12).map(function(card){var h=card.querySelector('h3');return '<li><a href="#'+card.id+'">'+(h?h.textContent.trim():'فرصة متاحة')+'</a></li>';}).join('')+'</ul>'
    : '<p class="rf-search-summary">لا توجد نتائج مطابقة. جرّب كلمة أخرى أو اختر «الكل».</p>';
  }
 }
 function search(value){query=value||'';active='all';apply();var first=cards.find(function(c){return !c.hidden;});if(first&&query){first.scrollIntoView({behavior:'smooth',block:'center'});}}
 if(q){
  q.addEventListener('input',function(){query=q.value;apply();});
  q.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();search(q.value);}});
 }
 var btn=document.getElementById('searchBtn');if(btn)btn.addEventListener('click',function(){search(q?q.value:'');});
 document.querySelectorAll('.chips [data-q]').forEach(function(b){b.addEventListener('click',function(){if(q)q.value=b.getAttribute('data-q')||'';search(q?q.value:b.getAttribute('data-q'));});});
 filters.forEach(function(b){b.addEventListener('click',function(){active=b.getAttribute('data-f')||'all';query='';if(q)q.value='';apply();});});
 apply();
})();
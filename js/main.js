(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

/* Меню: мобільне + випадне «Більше» */
var mb=$('.menu-btn'), list=$('.nav-list');
if(mb){mb.addEventListener('click',function(){var o=list.classList.toggle('open');mb.setAttribute('aria-expanded',o)})}
$$('.has-sub').forEach(function(h){
  var b=$('button',h);
  function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(e){e.stopPropagation();set(!h.classList.contains('open'))});
  h.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus()}});
  document.addEventListener('click',function(e){if(!h.contains(e.target))set(false)});
  h.addEventListener('focusout',function(e){if(!h.contains(e.relatedTarget))set(false)});
});

/* Панель доступності самого сайту: розмір тексту і високий контраст */
var fs=parseFloat(store('fs'))||1; document.documentElement.style.setProperty('--fs',fs);
if(store('hc')==='1')document.body.classList.add('hc');
function bump(d){fs=Math.min(1.6,Math.max(.85,Math.round((fs+d)*100)/100));document.documentElement.style.setProperty('--fs',fs);store('fs',fs)}
var t=$('.a11y-tools');
if(t){
  $('[data-a="up"]',t).onclick=function(){bump(.1)};
  $('[data-a="down"]',t).onclick=function(){bump(-.1)};
  $('[data-a="hc"]',t).onclick=function(){var on=document.body.classList.toggle('hc');this.setAttribute('aria-pressed',on);store('hc',on?'1':'0')};
}

/* Вбудовування готових матеріалів із config.js */
$$('[data-embed]').forEach(function(el){
  var k=el.getAttribute('data-embed'), url=(window.SITE_EMBEDS||{})[k], title=el.getAttribute('data-title')||k;
  if(url){
    el.classList.add('has');
    var f;
    if(/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(url)){f=document.createElement('img');f.src=url;f.alt=title}
    else if(/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)){f=document.createElement('video');f.src=url;f.controls=true;f.setAttribute('aria-label',title);f.style.cssText='width:100%;border-radius:12px'}
    else{f=document.createElement('iframe');f.src=url;f.title=title;f.loading='lazy';f.setAttribute('allowfullscreen','')}
    el.innerHTML='';el.appendChild(f);
    if(f.tagName==='IFRAME'){var o=document.createElement('a');o.href=url.replace(/[?&]embedded=true/,'').replace(/#.*$/,'');o.target='_blank';o.rel='noopener';o.className='embed-open';o.textContent='Відкрити «'+title+'» в новій вкладці';el.appendChild(o)}
  }else{
    el.innerHTML='<strong>'+title+'</strong><small>Матеріал ще не додано. Вставте посилання з ключем «'+k+'» у js/config.js.</small>';
  }
});
$$('[data-file]').forEach(function(a){
  var u=(window.SITE_FILES||{})[a.getAttribute('data-file')];
  if(u){a.href=u;a.setAttribute('download','')}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.style.opacity=.55;a.title='Файл ще не додано (js/config.js)'}
});

$$('[data-link]').forEach(function(a){
  var u=(window.SITE_LINKS||{})[a.getAttribute('data-link')];
  if(u){a.href=u}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.style.opacity=.55;a.title='Посилання ще не додано (js/config.js)'}
});

/* Схема-орбіта на сторінці «Анотація» */
var cap=$('#orbit-cap');
$$('[data-node]').forEach(function(n){
  var s=function(){cap.textContent=n.getAttribute('data-info')};
  n.addEventListener('mouseenter',s);n.addEventListener('focus',s);n.addEventListener('click',s);
  n.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();s()}});
});

/* Демо-кнопки на головній: застосувати ефект до блоку */
$$('[data-demo]').forEach(function(b){
  b.addEventListener('click',function(){
    var el=document.getElementById(b.getAttribute('data-target'));
    el.classList.remove('fx-blur','fx-lowc','fx-gray');
    var c=b.getAttribute('data-demo'); if(c)el.classList.add(c);
  });
});

/* Калькулятор оцінювання (сторінка «Засоби оцінювання») */
var calc=$('#calc');
if(calc){
  var ins=$$('input[type=number]',calc);
  var upd=function(){
    var s=0;ins.forEach(function(i){var v=Math.max(0,Math.min(100,+i.value||0));s+=v});
    $('#total').textContent=s;$('#pct').textContent=Math.round(s/ins.length)+'%';
    $('#calc-bar').style.width=(s/ins.length)+'%';
  };
  ins.forEach(function(i){i.addEventListener('input',upd)});upd();
}

/* Інтерактивний чек-лист «10 правил» */
var cl=$('#checklist');
if(cl){
  var boxes=$$('input',cl),saved=(store('cl')||'').split(',');
  var up=function(){
    var n=boxes.filter(function(b){return b.checked}).length;
    $('#cl-n').textContent=n;$('#cl-bar').style.width=n*10+'%';
    store('cl',boxes.map(function(b,i){return b.checked?i:''}).filter(String).join(','));
  };
  boxes.forEach(function(b,i){b.checked=saved.indexOf(String(i))>-1;b.addEventListener('change',up)});up();
}
})();

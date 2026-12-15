(function(){
'use strict';
var stage=document.getElementById('stage'); if(!stage)return;
var body=document.body, fake=document.getElementById('fake-cursor'), log=document.getElementById('sr-log');
var mode='none', bad=false, t0=Date.now(), misses=0, done=false, timers=[], orig=new WeakMap();

var INFO={
 none:['Звичайний перегляд','Так бачить сайт більшість розробників. Саме тому проблеми інших користувачів лишаються непоміченими.','—'],
 blur:['Порушення зору (розмите бачення)','Дрібний текст і тонкі шрифти стають нечитабельними. Допомагають масштабування до 200 %, відносні розміри шрифту та адаптивна верстка.','WCAG 1.4.4, 1.4.10'],
 color:['Порушення кольоросприйняття','Інформація, передана лише кольором (червоне/зелене), зникає. Додавайте текст, значки або візерунки.','WCAG 1.4.1'],
 lowc:['Низький контраст','Світлий сірий текст на білому читається лише в ідеальних умовах: на сонці, при втомі, з віком. Мінімум 4,5 : 1 для звичайного тексту.','WCAG 1.4.3'],
 tremor:['Тремор рук / моторні порушення','Курсор не потрапляє у дрібні цілі. Робіть кнопки великими (мінімум 24×24 px, краще 44×44), з відступами, без дій «наведи і утримуй».','WCAG 2.5.8, 2.5.5'],
 keys:['Лише клавіатура','Миша вимкнена. Користувачі з моторними порушеннями та екранними зчитувачами працюють Tab/Enter. Без видимого фокусу ви не знаєте, де перебуваєте.','WCAG 2.1.1, 2.4.7'],
 sr:['Екранний зчитувач','Зір вимкнено: сторінку «читає» лише програма. Без alt-текстів, підписів полів і зрозумілих назв кнопок вона озвучує сміття.','WCAG 1.1.1, 1.3.1, 4.1.2'],
 dys:['Дислексія / труднощі з читанням','Літери всередині слів «пливуть». Допомагають простий шрифт, широкі інтервали, короткі абзаци і прості слова.','WCAG 1.4.12, 3.1.5'],
 noise:['Когнітивне навантаження та увага','Мигання, спливні вікна і реклама заважають завершити просте завдання. Вимкніть автоанімацію й не відволікайте від мети.','WCAG 2.2.2, 3.3.2']
};

function html(b){
 var alt='Світла кав\'ярня: барна стійка, столики з білими скатертинами, великі вікна';
 var img='<img class="photo" src="images/cafe.jpg"'+(b?'':' alt="'+alt+'"')+(b?' data-sr="Зображення: IMG_4021 крапка jpg (опису немає, незрозуміло, що на картинці)"':' data-sr="Зображення: '+alt+'"')+'>';
 var h=b?'<div style="font-size:2rem;font-weight:700;margin-bottom:.5em" data-sr="Кав\'ярня «Лісова» (звичайний текст: заголовка немає, зчитувач не дасть перейти до нього клавішею H)">Кав\'ярня «Лісова»</div>'
        :'<h2 data-sr="Заголовок рівня 2: Кав\'ярня «Лісова»">Кав\'ярня «Лісова»</h2>';
 var p='<p data-sr="Забронюйте столик на вечір. Ми працюємо щодня з 9:00 до 22:00." style="color:'+(b?'#aaa':'#333')+'">Забронюйте столик на вечір. Ми працюємо щодня з 9:00 до 22:00.</p>';
 return '<div class="noise-banner" aria-hidden="true">ЗНИЖКА 70 %!!! ТІЛЬКИ СЬОГОДНІ</div>'+h+p+img+
 '<form id="bk" novalidate>'+
 (b?'<div style="margin-bottom:10px"><input id="n" placeholder="Ім\'я" style="width:100%;border:1px solid #ddd;padding:8px" data-sr="Поле введення без підпису (є лише підказка всередині поля, яка зникає при введенні)"></div>'
   :'<div style="margin-bottom:10px"><label for="n">Ваше ім\'я</label><input id="n" autocomplete="name" style="width:100%" data-sr="Ваше ім\'я, поле введення"></div>')+
 '<div style="margin-bottom:14px">'+(b?'<select id="g" style="border:1px solid #ddd" data-sr="Випадний список без підпису: 2"><option>2</option><option>4</option></select>':'<label for="g">Кількість гостей</label><select id="g" data-sr="Кількість гостей, випадний список: 2"><option>2</option><option>4</option></select>')+'</div>'+
 (b?'<button type="submit" class="btn" data-sr="Кнопка «галочка» (що вона робить, незрозуміло)" style="padding:2px 6px;font-size:11px;background:#9c9;border-color:#9c9;color:#fff">✔</button>'
   :'<button type="submit" class="btn" data-sr="Кнопка: Забронювати столик">Забронювати столик</button>')+
 ' <a href="#" onclick="return false" data-sr="'+(b?'Посилання: Натисніть тут (куди веде, незрозуміло)':'Посилання: Умови скасування броні')+'">'+(b?'Натисніть тут':'Умови скасування броні')+'</a></form>'+
 '<p id="ok" role="status" style="color:#1d6a1d;font-weight:700;margin-top:14px"></p>'+
 '<div class="noise-pop" aria-hidden="true">Підпишіться на розсилку!<button type="button" aria-label="Закрити">×</button></div>';
}

function render(){
 stage.innerHTML=html(bad);done=false;
 var f=document.getElementById('bk');
 f.addEventListener('submit',function(e){
   e.preventDefault();
   if(!document.getElementById('n').value.trim()){document.getElementById('ok').style.color='#a1161b';document.getElementById('ok').textContent='Введіть ім\'я.';return}
   if(!done){done=true;document.getElementById('ok').style.color='#1d6a1d';
   document.getElementById('ok').textContent='Столик заброньовано!';if(mode==='sr')srAdd('Статус: Столик заброньовано!',true);stat()}
 });
 apply();
}
function stat(){
 var s=((Date.now()-t0)/1000).toFixed(1);
 document.getElementById('m-time').textContent=done?s+' с':'—';
 document.getElementById('m-miss').textContent=misses;
}
function clear(){
 timers.forEach(clearInterval);timers=[];if(typeof srStop==='function')srStop();
 stage.style.filter='';body.classList.remove('keys-only','sr-mode','noisy','tremor');
 fake.style.display='none';
}
function apply(){
 clear();
 var i=INFO[mode];
 document.getElementById('m-title').textContent=i[0];
 document.getElementById('m-text').textContent=i[1];
 document.getElementById('m-wcag').textContent=i[2];
 var blurR=document.getElementById('blur-r');
 if(mode==='blur')stage.style.filter='blur('+blurR.value+'px)';
 if(mode==='color')stage.style.filter='url(#'+document.getElementById('cb-type').value+')';
 if(mode==='lowc')stage.style.filter='contrast(.28) brightness(1.3)';
 if(mode==='tremor')body.classList.add('tremor');
 if(mode==='keys')body.classList.add('keys-only');
 if(mode==='sr'){body.classList.add('sr-mode');srReset()}
 if(mode==='noise')body.classList.add('noisy');
 if(mode==='dys')scramble();
}
/* Дислексія: переставляємо літери всередині слів */
function scramble(){
 var w=document.createTreeWalker(stage,NodeFilter.SHOW_TEXT),n,nodes=[];
 while((n=w.nextNode())){if(n.nodeValue.trim().length>3)nodes.push(n)}
 nodes.forEach(function(n){orig.set(n,n.nodeValue)});
 function run(){nodes.forEach(function(n){
   n.nodeValue=orig.get(n).replace(/[А-Яа-яІіЇїЄєҐґ'’A-Za-z]{4,}/g,function(m){
     var a=m.split(''),mid=a.slice(1,-1);
     for(var i=mid.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=mid[i];mid[i]=mid[j];mid[j]=x}
     return a[0]+mid.join('')+a[a.length-1]})})}
 run();timers.push(setInterval(run,1100));
}
/* Тремор: червона крапка тремтить навколо справжнього курсора, клік іде у її позицію */
var jx=0,jy=0,mx=0,my=0,syn=false;
document.addEventListener('mousemove',function(e){
 mx=e.clientX;my=e.clientY;
 if(mode!=='tremor')return;
 var r=stage.getBoundingClientRect(),inside=mx>=r.left&&mx<=r.right&&my>=r.top&&my<=r.bottom;
 fake.style.display=inside?'block':'none';place();
});
setInterval(function(){if(mode==='tremor'){jx+=(Math.random()-.5)*40;jy+=(Math.random()-.5)*40;jx*=.85;jy*=.85;place()}},60);
function place(){fake.style.left=(mx+jx)+'px';fake.style.top=(my+jy)+'px'}
['mousedown','click'].forEach(function(ev){
 stage.addEventListener(ev,function(e){
  if(mode!=='tremor'||syn)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(ev!=='click')return;
  fake.style.display='none';
  var el=document.elementFromPoint(mx+jx,my+jy);fake.style.display='block';
  var hit=el&&el.closest&&el.closest('button,input,select,a,label');
  if(hit&&stage.contains(hit)){hit.focus&&hit.focus();syn=true;hit.click();syn=false}else{misses++;stat()}
 },true);
});
/* Екранний зчитувач: послідовне читання з розшифровкою і (за бажанням) голосом */
var srTok=0;
function srReset(){srStop();log.innerHTML='<b>Зчитувач:</b> натисніть «Прочитати сторінку» або користуйтеся Tab.'}
function srStop(){srTok++;if(window.speechSynthesis)speechSynthesis.cancel()}
function srAdd(t,cur){
 var d=document.createElement('div');d.textContent='▸ '+t;if(cur)d.className='cur';
 log.querySelectorAll('.cur').forEach(function(x){x.classList.remove('cur')});
 log.appendChild(d);log.scrollTop=log.scrollHeight;
 if(document.getElementById('sr-voice').checked&&window.speechSynthesis){
  var u=new SpeechSynthesisUtterance(t);u.lang='uk-UA';speechSynthesis.speak(u)}
 return d;
}
function srRead(){
 srStop();var tok=srTok,items=[].slice.call(stage.querySelectorAll('[data-sr]')),k=0;
 log.innerHTML='<b>Зчитувач читає сторінку зверху вниз:</b>';
 (function next(){
  if(tok!==srTok)return;
  if(k>=items.length){srAdd('Кінець сторінки.');return}
  srAdd(items[k++].getAttribute('data-sr'),true);
  setTimeout(next,document.getElementById('sr-voice').checked?3200:1300);
 })();
}
document.getElementById('sr-read').addEventListener('click',srRead);
stage.addEventListener('focusin',function(e){
 if(mode!=='sr')return;var t=e.target.closest('[data-sr]');if(t){srStop();srAdd(t.getAttribute('data-sr'),true)}
});
/* Керування */
document.querySelectorAll('input[name=mode]').forEach(function(r){r.addEventListener('change',function(){
 mode=r.value;t0=Date.now();misses=0;document.getElementById('sr-read').hidden=mode!=='sr';
 document.getElementById('opt-blur').hidden=mode!=='blur';document.getElementById('opt-color').hidden=mode!=='color';
 document.getElementById('opt-focus').hidden=mode!=='keys';document.getElementById('opt-sr').hidden=mode!=='sr';render();stat();
})});
document.getElementById('blur-r').addEventListener('input',apply);
document.getElementById('cb-type').addEventListener('change',apply);
document.getElementById('bad-toggle').addEventListener('change',function(e){bad=e.target.checked;render()});
document.getElementById('nofocus').addEventListener('change',function(e){body.classList.toggle('nofocus',e.target.checked)});
document.getElementById('reset').addEventListener('click',function(){t0=Date.now();misses=0;render();stat()});

/* Перевірка контрасту WCAG */
function lum(h){var c=[1,3,5].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function cc(){
 var f=document.getElementById('fg').value,b=document.getElementById('bg').value;
 var l1=lum(f),l2=lum(b),r=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
 var sw=document.getElementById('sw');sw.style.color=f;sw.style.background=b;
 document.getElementById('ratio').textContent=r.toFixed(2)+' : 1';
 function p(id,ok){var e=document.getElementById(id);e.textContent=ok?'Так':'Ні';e.className=ok?'pass':'fail'}
 p('aa-n',r>=4.5);p('aa-l',r>=3);p('aaa-n',r>=7);
}
['fg','bg'].forEach(function(i){document.getElementById(i).addEventListener('input',cc)});cc();
render();stat();
})();

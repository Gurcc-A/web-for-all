(function(){
'use strict';
var Q=[
['Який мінімальний контраст тексту з фоном вимагає WCAG AA для звичайного тексту?',['2 : 1','3 : 1','4,5 : 1','10 : 1'],2,'Для звичайного тексту потрібно щонайменше 4,5 : 1, для великого 3 : 1. Рівень AAA вимагає 7 : 1.'],
['Для чого потрібен alt-текст до зображення?',['Для швидшого завантаження сторінки','Щоб зчитувач міг описати зображення, а також коли воно не завантажилось','Тільки для пошукових систем','Щоб зображення було більшим'],1,'Alt-текст озвучує екранний зчитувач і показується, якщо картинка не завантажилась. Суто декоративним зображенням дають порожній alt.'],
['Кому потрібна навігація лише з клавіатури?',['Тільки незрячим користувачам','Користувачам з порушеннями моторики, незрячим і тим, хто тимчасово не може користуватися мишею','Тільки програмістам','Нікому, мишка є в усіх'],1,'Клавіатуру використовують люди з тремором чи травмою руки, незрячі користувачі та просто ті, кому так зручніше.'],
['Як погано показувати помилку у формі?',['Текстом біля поля з поясненням','Лише червоною рамкою поля без тексту','Значком і текстом разом','Повідомленням, яке читає зчитувач'],1,'Люди з порушеннями кольоросприйняття можуть не побачити червоний колір. Помилку потрібно пояснювати текстом.'],
['Яка частина населення світу має інвалідність, за даними ВООЗ?',['Приблизно 1 з 100','Приблизно 1 з 50','Приблизно 1 з 6','Приблизно 1 з 1000'],2,'Близько 16 % людей, тобто приблизно кожен шостий. Це величезна аудиторія клієнтів.'],
['Який національний стандарт вебдоступності діє в Україні?',['ДСТУ EN 301 549:2022','ISO 9001','ДСТУ 3008','GDPR'],0,'ДСТУ EN 301 549:2022 базується на WCAG 2.1. Він згаданий у нормативній базі проєкту.'],
['Яка назва посилання краща для користувача зчитувача?',['Натисніть тут','Детальніше','Умови скасування броні','Посилання'],2,'Зчитувач може озвучити список посилань окремо від тексту, тому назва має бути зрозумілою без контексту.'],
['Який інструмент для перевірки доступності вбудований у Chrome DevTools?',['Lighthouse','Photoshop','Excel','Padlet'],0,'Lighthouse оцінює доступність, швидкість та інше. WAVE і WebAIM Contrast Checker є безкоштовними додатковими інструментами.']
];
var box=document.getElementById('quiz'),i=0,score=0;
function show(){
 if(i>=Q.length)return end();
 var q=Q[i],h='<p><b>Питання '+(i+1)+' з '+Q.length+'</b></p><div class="bar" role="presentation" style="margin-bottom:16px"><i style="width:'+(i/Q.length*100)+'%"></i></div>'+
 '<form><fieldset class="modes"><legend><h2 style="font-size:1.7rem">'+q[0]+'</h2></legend>';
 q[1].forEach(function(o,k){h+='<label><input type="radio" name="a" value="'+k+'"> '+o+'</label>'});
 h+='</fieldset><p style="margin-top:14px"><button class="btn dark" type="submit">Перевірити</button></p></form><div id="fb" role="status" aria-live="polite"></div>';
 box.innerHTML=h;
 var f=box.querySelector('form');
 f.addEventListener('submit',function(e){
  e.preventDefault();var c=f.querySelector('input:checked');
  if(!c){document.getElementById('fb').innerHTML='<p class="fail">Оберіть варіант відповіді.</p>';return}
  var ok=+c.value===q[2];if(ok)score++;
  f.querySelectorAll('input').forEach(function(x){x.disabled=true});
  f.querySelectorAll('label')[q[2]].style.outline='3px solid #1d6a1d';
  document.getElementById('fb').innerHTML='<div class="info"><p class="'+(ok?'pass':'fail')+'">'+(ok?'Правильно.':'Неправильно. Правильна відповідь: '+q[1][q[2]]+'.')+'</p><p>'+q[3]+'</p><button class="btn dark" id="nx">'+(i+1<Q.length?'Далі':'Показати результат')+'</button></div>';
  f.querySelector('button').hidden=true;
  var n=document.getElementById('nx');n.focus();n.onclick=function(){i++;show()};
 });
}
function end(){
 var lvl=score>=7?'Ви вже майже аудитор доступності.':score>=4?'Гарна база, є що поглибити в групових завданнях.':'Усе тільки починається: після проєкту ви будете знати значно більше.';
 box.innerHTML='<h2>Результат: <span class="out">'+score+' з '+Q.length+'</span></h2><p>'+lvl+'</p><p><a class="btn dark" href="simulator.html">Відчути бар’єри в симуляторі</a> <button class="btn" id="re">Пройти ще раз</button></p>';
 document.getElementById('re').onclick=function(){i=0;score=0;show()};
}
show();
})();

/* Інтерактивна хмара тегів проєкту «Сайт для всіх».
   Дані — у масиві TAGS нижче: щоб додати чи змінити тег, правте лише його. */
(function () {
  'use strict';
  var root = document.getElementById('tagcloud');
  if (!root) return;

  var GROUPS = {
    all: { name: 'Усі' },
    c:  { name: 'Спільні поняття' },
    g1: { name: 'Дослідники потреб' },
    g2: { name: 'Аудитори' },
    g3: { name: 'Конструктори' }
  };

  /* id, назва, група, вага 1–5 (розмір), опис, пов’язані теги, [посилання, підпис] */
  var TAGS = [
    // Спільні поняття
    { id: 'dostupnist', t: 'цифрова доступність', g: 'c', w: 5, rel: ['inkluziia', 'wcag', 'barieri', 'audit'],
      d: 'Можливість для кожного — з будь-якими особливостями зору, слуху, моторики чи сприйняття — користуватися сайтами та застосунками. Це головна тема всього проєкту.',
      a: ['quiz.html', 'Перевірити себе у вікторині'] },
    { id: 'inkluziia', t: 'інклюзія', g: 'c', w: 4, rel: ['dostupnist', 'empatiia', 'klient'],
      d: 'Підхід, за якого продукти й послуги з самого початку створюють так, щоб ними могли користуватися всі, а не «адаптують» пізніше для окремих людей.' },
    { id: 'wcag', t: 'WCAG', g: 'c', w: 5, rel: ['kontrast', 'alt', 'klaviatura', 'audit', 'zvit'],
      d: 'Міжнародні рекомендації щодо доступності вебвмісту від W3C. Вони описують критерії, за якими аудитори перевіряють сайти.',
      a: ['resursy.html', 'Джерела й інструменти'] },
    { id: 'atlas', t: '«Атлас доступності»', g: 'c', w: 4, rel: ['checklist', 'doPisliaT', 'konstr'],
      d: 'Спільний сайт, який три групи збирають наприкінці проєкту: довідник потреб, результати аудитів, виправлення та чек-лист.',
      a: ['pryklady.html', 'Звіт про проєкт'] },
    { id: 'empatiia', t: 'емпатія', g: 'c', w: 4, rel: ['inkluziia', 'karta', 'barieri'],
      d: 'Здатність поставити себе на місце користувача. Один із п’яти навичок 21 століття, які розвиває проєкт.',
      a: ['simulator.html', 'Відчути бар’єри самому'] },
    { id: 'krytychne', t: 'критичне мислення', g: 'c', w: 3, rel: ['blum', 'audit', 'gipotezy'],
      d: 'Уміння аналізувати інформацію, перевіряти джерела й аргументувати власну думку.' },
    { id: 'spivpratsia', t: 'співпраця', g: 'c', w: 3, rel: ['telekom', 'padlet', 'disk'],
      d: 'Компанії працюють у міжкомпанійних парах і разом створюють спільний продукт.' },
    { id: 'komunikatsiia', t: 'комунікація', g: 'c', w: 2, rel: ['spivpratsia', 'padlet'],
      d: 'Відеозустрічі, месенджер, електронна пошта та дошка Padlet — так партнери обмінюються результатами.' },
    { id: 'hramotnist', t: 'цифрова грамотність', g: 'c', w: 3, rel: ['audit', 'wave', 'lighthouse'],
      d: 'Упевнена робота з цифровими інструментами: від таблиць і презентацій до інструментів перевірки сайтів.' },
    { id: 'blum', t: 'мислення за Блумом', g: 'c', w: 3, rel: ['krytychne', 'gipotezy'],
      d: 'Рівні мислення від запам’ятовування до створення. У проєкті співробітники працюють переважно на вищих рівнях: аналізують, оцінюють і створюють.' },
    { id: 'gipotezy', t: 'гіпотези', g: 'c', w: 2, rel: ['blum', 'krytychne', 'opytuvannia'],
      d: 'Припущення, які група формулює на початку й перевіряє опитуваннями та аудитами.' },
    { id: 'klient', t: 'клієнтський досвід', g: 'c', w: 3, rel: ['inkluziia', 'vebdyzain'],
      d: 'Те, наскільки зручно клієнтові взаємодіяти з компанією. Доступний сайт розширює аудиторію й робить досвід кращим для всіх.' },
    { id: 'vebdyzain', t: 'вебдизайн', g: 'c', w: 2, rel: ['kontrast', 'zaholovky', 'klient'],
      d: 'Колір, шрифти, структура сторінок. Доступність — частина якісного дизайну, а не окремий «додаток».' },
    { id: 'korp', t: 'корпоративне навчання', g: 'c', w: 2, rel: ['telekom', 'hramotnist'],
      d: 'Проєкт навчає співробітників компаній на реальних завданнях: перевірка й поліпшення робочих сайтів.' },
    { id: 'telekom', t: 'телекомунікаційний проєкт', g: 'c', w: 3, rel: ['spivpratsia', 'padlet', 'disk'],
      d: 'Формат, за якого учасники з різних міст працюють спільно через інтернет упродовж чотирьох тижнів.',
      a: ['planuvannia.html', 'План проєкту'] },
    { id: 'padlet', t: 'Padlet', g: 'c', w: 2, rel: ['komunikatsiia', 'disk'],
      d: 'Онлайн-дошка для обміну ідеями та результатами між компаніями-партнерами.',
      a: ['anotatsiia.html#padlet', 'Дошка Padlet нижче'] },
    { id: 'disk', t: 'Google Диск', g: 'c', w: 2, rel: ['padlet', 'tablytsi'],
      d: 'Спільне сховище документів, таблиць і презентацій для всіх трьох компаній.' },

    // Дослідники потреб
    { id: 'dopomizhni', t: 'допоміжні технології', g: 'g1', w: 4, rel: ['zchytuvachi', 'subtytry', 'holos', 'barieri'],
      d: 'Програми та пристрої, які допомагають людям користуватися цифровими сервісами: екранні зчитувачі, субтитри, голосове керування, збільшення екрана.' },
    { id: 'zchytuvachi', t: 'екранні зчитувачі', g: 'g1', w: 3, rel: ['dopomizhni', 'alt', 'zaholovky'],
      d: 'Програми, що озвучують вміст екрана. Без alt-текстів і правильних заголовків сторінка для них перетворюється на набір «безіменних» елементів.',
      a: ['simulator.html', 'Спробувати режим зчитувача'] },
    { id: 'subtytry', t: 'субтитри', g: 'g1', w: 3, rel: ['dopomizhni', 'video'],
      d: 'Текстова версія звуку у відео. Потрібні людям із порушеннями слуху, а також тим, хто дивиться без звуку.',
      a: ['video.html', 'Відеоматеріали'] },
    { id: 'holos', t: 'голосове керування', g: 'g1', w: 2, rel: ['dopomizhni', 'klaviatura'],
      d: 'Керування комп’ютером чи телефоном голосом. Корисне, зокрема, коли користуватися мишею складно.' },
    { id: 'barieri', t: 'бар’єри', g: 'g1', w: 4, rel: ['karta', 'dopomizhni', 'dovidnyk', 'kontrast'],
      d: 'Усе, що заважає людині скористатися сайтом: дрібний текст, низький контраст, відсутність підписів, керування лише мишею.',
      a: ['simulator.html', 'Відчути бар’єри'] },
    { id: 'karta', t: 'карта емпатії', g: 'g1', w: 3, rel: ['empatiia', 'barieri', 'dovidnyk'],
      d: 'Інструмент, який допомагає описати, що користувач бачить, чує, думає й відчуває. Група складає її для трьох типів користувачів.' },
    { id: 'dovidnyk', t: 'довідник потреб', g: 'g1', w: 3, rel: ['karta', 'mindmap', 'opytuvannia'],
      d: 'Підсумок роботи першої групи: потреби користувачів, технології та бар’єри в одному розділі «Атласу доступності».' },
    { id: 'opytuvannia', t: 'опитування', g: 'g1', w: 3, rel: ['gipotezy', 'tablytsi', 'dovidnyk'],
      d: 'Google-анкета «Чи зручно всім користуватися сайтами?». Результати йдуть до спільної таблиці, а відсотки й діаграми будують в Excel.',
      a: ['metodychni.html', 'Завдання груп'] },
    { id: 'mindmap', t: 'інтелект-карта', g: 'g1', w: 2, rel: ['dovidnyk', 'barieri'],
      d: 'Схема, у якій бар’єри в цифровому середовищі згруповано за типами.' },

    // Аудитори
    { id: 'audit', t: 'аудит сайту', g: 'g2', w: 5, rel: ['wcag', 'wave', 'lighthouse', 'zvit', 'tablytsi'],
      d: 'Систематична перевірка сторінок за єдиним протоколом. Аудитори перевіряють публічні сайти компаній-партнерів і заносять результати до спільної таблиці.',
      a: ['metodychni.html', 'Завдання аудиторів'] },
    { id: 'wave', t: 'WAVE', g: 'g2', w: 3, rel: ['audit', 'lighthouse', 'alt'],
      d: 'Безкоштовний інструмент, який позначає на сторінці помилки доступності: відсутні alt-тексти, порожні кнопки, проблеми з контрастом.',
      a: ['resursy.html', 'Посилання на інструмент'] },
    { id: 'lighthouse', t: 'Lighthouse', g: 'g2', w: 3, rel: ['audit', 'wave', 'doPisliaT'],
      d: 'Інструмент, вбудований у Chrome DevTools. Дає оцінку доступності сторінки й підказки, що виправити. Саме ним порівнюють показники до і після виправлень.',
      a: ['resursy.html', 'Посилання на інструмент'] },
    { id: 'kontrast', t: 'контраст', g: 'g2', w: 4, rel: ['wcag', 'barieri', 'vebdyzain', 'kolir'],
      d: 'Для звичайного тексту потрібне співвідношення кольору тексту й фону щонайменше 4,5 : 1, для великого — 3 : 1.',
      a: ['simulator.html', 'Перевірити контраст кольорів'] },
    { id: 'kolir', t: 'не лише колір', g: 'g2', w: 2, rel: ['kontrast', 'wcag'],
      d: 'Інформація не повинна передаватися тільки кольором: людина з порушенням кольоровідчуття може її не розрізнити.' },
    { id: 'alt', t: 'alt-текст', g: 'g2', w: 4, rel: ['zchytuvachi', 'wcag', 'wave'],
      d: 'Текстовий опис зображення. Змістові картинки мають alt-текст, а суто декоративні — порожній alt, щоб зчитувач їх пропускав.' },
    { id: 'klaviatura', t: 'навігація з клавіатури', g: 'g2', w: 3, rel: ['fokus', 'wcag', 'holos'],
      d: 'Усе на сторінці має бути доступним без миші, і фокус не повинен «застрягати» в одному елементі.' },
    { id: 'zaholovky', t: 'структура заголовків', g: 'g2', w: 2, rel: ['zchytuvachi', 'vebdyzain'],
      d: 'Логічна ієрархія h1–h6 дозволяє швидко орієнтуватися на сторінці, особливо з екранним зчитувачем.' },
    { id: 'masshtab', t: 'масштабування', g: 'g2', w: 2, rel: ['wcag', 'vebdyzain'],
      d: 'Текст має збільшуватися до 200 % без втрати змісту та функцій. Спробуйте кнопки A+ та A− на цьому сайті.' },
    { id: 'zvit', t: 'аудит-звіт', g: 'g2', w: 3, rel: ['audit', 'tablytsi', 'konstr'],
      d: 'Документ, який аудитори надсилають партнерам: що знайдено, наскільки це серйозно і що виправити насамперед.' },
    { id: 'tablytsi', t: 'спільна таблиця', g: 'g2', w: 2, rel: ['audit', 'disk', 'opytuvannia'],
      d: 'Єдиний бланк, до якого всі групи вносять дані. З нього будують діаграми «Найчастіші помилки доступності».' },

    // Конструктори
    { id: 'konstr', t: 'виправлення помилок', g: 'g3', w: 4, rel: ['zvit', 'doPisliaT', 'alt', 'kontrast'],
      d: 'Конструктори беруть аудит-звіти, ставлять пріоритети та виправляють 3–5 помилок на власній сторінці або прототипі.' },
    { id: 'checklist', t: 'чек-лист «10 правил»', g: 'g3', w: 4, rel: ['atlas', 'wcag', 'konstr'],
      d: 'Спільний перелік із десяти правил доступного сайту. На сторінці прикладів його можна проходити інтерактивно: прогрес зберігається в браузері.',
      a: ['pryklady.html#checklist', 'Пройти чек-лист'] },
    { id: 'doPisliaT', t: 'до і після', g: 'g3', w: 3, rel: ['lighthouse', 'konstr', 'atlas'],
      d: 'Порівняння показників сторінки до виправлень і після них — у таблиці та на окремій сторінці «до/після».' },
    { id: 'pidpysy', t: 'підписи форм', g: 'g3', w: 2, rel: ['konstr', 'klaviatura'],
      d: 'Кожне поле форми має підпис, а повідомлення про помилку пояснює, що саме виправити.' },
    { id: 'fokus', t: 'видимий фокус', g: 'g3', w: 2, rel: ['klaviatura', 'konstr'],
      d: 'Користувач клавіатури має бачити, який елемент зараз активний. Тому індикатор фокусу не прибирають.' },
    { id: 'video', t: 'відео з субтитрами', g: 'g3', w: 2, rel: ['subtytry', 'konstr'],
      d: 'Відео без субтитрів — один із найпростіших для виявлення бар’єрів. Тому ми перевіряємо його першим.',
      a: ['video.html', 'Відеоматеріали'] }
  ];

  /* ---------- допоміжне ---------- */
  var byId = {};
  TAGS.forEach(function (t) { byId[t.id] = t; });
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function seeded(n) { // детермінований «випадковий» порядок для першого показу
    var s = 7;
    return function () { s = (s * 9301 + 49297) % 233280; return s / 233280 * n; };
  }
  function shuffle(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd(i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }

  /* ---------- розмітка ---------- */
  root.textContent = '';
  var bar = el('div', 'tc-bar');
  var filters = el('div', 'tc-filters'); filters.setAttribute('role', 'group'); filters.setAttribute('aria-label', 'Показати теги групи');
  var fbtn = {};
  Object.keys(GROUPS).forEach(function (k) {
    var b = el('button', 'tc-f tc-' + k, GROUPS[k].name);
    b.type = 'button'; b.setAttribute('aria-pressed', k === 'all');
    b.addEventListener('click', function () { setFilter(k); });
    filters.appendChild(b); fbtn[k] = b;
  });
  var mix = el('button', 'tc-mix', 'Перемішати'); mix.type = 'button';
  bar.appendChild(filters); bar.appendChild(mix);

  var layout = el('div', 'tc-layout');
  var cloudBox = el('div', 'tc-cloudbox');
  var hint = el('p', 'tc-hint', 'Оберіть тег: праворуч з’явиться пояснення і пов’язані поняття. Між тегами можна рухатися стрілками на клавіатурі.');
  var list = el('ul', 'tc-cloud'); list.setAttribute('aria-label', 'Хмара тегів');
  var status = el('p', 'tc-status'); status.setAttribute('aria-live', 'polite');
  cloudBox.appendChild(hint); cloudBox.appendChild(list); cloudBox.appendChild(status);

  var info = el('aside', 'card tc-info'); info.setAttribute('aria-live', 'polite'); info.setAttribute('aria-label', 'Пояснення до тега');
  layout.appendChild(cloudBox); layout.appendChild(info);
  root.appendChild(bar); root.appendChild(layout);

  var nodes = {};   // id -> button
  var items = {};   // id -> li
  TAGS.forEach(function (t, i) {
    var li = el('li', 'tc-li');
    var b = el('button', 'tc-tag tc-' + t.g + ' w' + t.w, t.t);
    b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.tabIndex = -1;
    b.setAttribute('data-id', t.id);
    b.title = GROUPS[t.g].name;
    b.style.setProperty('--d', ((i * 0.37) % 4).toFixed(2) + 's');
    b.addEventListener('click', function () { select(selected === t.id ? null : t.id); });
    b.addEventListener('mouseenter', function () { if (!selected) mark(t.id); });
    b.addEventListener('mouseleave', function () { if (!selected) mark(null); });
    li.appendChild(b); items[t.id] = li; nodes[t.id] = b;
  });

  /* ---------- стан ---------- */
  var selected = null, filter = 'all', order = shuffle(TAGS.map(function (t) { return t.id; }), seeded(1));

  function render() {
    order.forEach(function (id) { list.appendChild(items[id]); });
  }
  function visible(id) { return filter === 'all' || byId[id].g === filter; }
  function mark(id) {
    var rel = id ? byId[id].rel : [];
    TAGS.forEach(function (t) {
      var b = nodes[t.id];
      b.classList.toggle('rel', rel.indexOf(t.id) > -1);
      b.classList.toggle('lit', id === t.id);
    });
    list.classList.toggle('has-focus', !!id);
  }
  function applyFilter() {
    var n = 0;
    TAGS.forEach(function (t) {
      var on = visible(t.id); if (on) n++;
      nodes[t.id].classList.toggle('dim', !on);
      nodes[t.id].setAttribute('aria-disabled', on ? 'false' : 'true');
    });
    status.textContent = 'Показано тегів: ' + n + ' з ' + TAGS.length + '.';
    fixTab();
  }
  function fixTab() {
    var cur = selected && visible(selected) ? selected : null;
    if (!cur) { cur = order.filter(visible)[0]; }
    TAGS.forEach(function (t) { nodes[t.id].tabIndex = (t.id === cur) ? 0 : -1; });
  }
  function setFilter(k) {
    filter = k;
    Object.keys(fbtn).forEach(function (x) { fbtn[x].setAttribute('aria-pressed', x === k); });
    if (selected && !visible(selected)) select(null);
    applyFilter();
  }
  function select(id) {
    selected = id;
    TAGS.forEach(function (t) { nodes[t.id].setAttribute('aria-pressed', t.id === id); });
    mark(id); fixTab(); showInfo(id);
    if (id && window.matchMedia('(max-width:900px)').matches) {
      var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
      info.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }
  }

  function showInfo(id) {
    info.textContent = '';
    if (!id) {
      info.appendChild(el('h3', null, 'Оберіть тег'));
      info.appendChild(el('p', null, 'Розмір слова показує, наскільки важливе поняття для проєкту. Тип рамки позначає групу, до якої воно найближче. Кожен тег можна відкрити й дізнатися більше.'));
      var key = el('ul', 'tc-key');
      ['c', 'g1', 'g2', 'g3'].forEach(function (g) {
        var li = el('li'); var s = el('span', 'tc-swatch tc-' + g); s.setAttribute('aria-hidden', 'true');
        li.appendChild(s); li.appendChild(document.createTextNode(GROUPS[g].name)); key.appendChild(li);
      });
      info.appendChild(key);
      return;
    }
    var t = byId[id];
    info.appendChild(el('h3', null, t.t));
    var badge = el('p', 'tc-badge tc-' + t.g, GROUPS[t.g].name); info.appendChild(badge);
    info.appendChild(el('p', null, t.d));
    if (t.a) {
      var p = el('p'); var a = el('a', 'btn dark', t.a[1]); a.href = t.a[0]; p.appendChild(a); info.appendChild(p);
    }
    if (t.rel && t.rel.length) {
      info.appendChild(el('h4', null, 'Пов’язані поняття'));
      var ul = el('ul', 'tc-related');
      t.rel.forEach(function (r) {
        if (!byId[r]) return;
        var li = el('li'); var b = el('button', 'tc-rbtn tc-' + byId[r].g, byId[r].t); b.type = 'button';
        b.addEventListener('click', function () {
          if (!visible(r)) setFilter('all');
          select(r); nodes[r].focus();
        });
        li.appendChild(b); ul.appendChild(li);
      });
      info.appendChild(ul);
    }
  }

  /* ---------- клавіатура: стрілки між тегами ---------- */
  list.addEventListener('keydown', function (e) {
    var b = e.target.closest ? e.target.closest('.tc-tag') : null; if (!b) return;
    var seq = order.filter(visible); var i = seq.indexOf(b.getAttribute('data-id')); var n = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % seq.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + seq.length) % seq.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = seq.length - 1;
    else return;
    e.preventDefault();
    TAGS.forEach(function (t) { nodes[t.id].tabIndex = -1; });
    nodes[seq[n]].tabIndex = 0; nodes[seq[n]].focus();
  });
  list.addEventListener('focusin', function (e) {
    var b = e.target.closest ? e.target.closest('.tc-tag') : null;
    if (b && !selected) mark(b.getAttribute('data-id'));
  });
  list.addEventListener('focusout', function () { if (!selected) mark(null); });

  mix.addEventListener('click', function () {
    order = shuffle(order, function (n) { return Math.random() * n; });
    render(); fixTab();
    status.textContent = 'Теги перемішано.';
  });

  render(); applyFilter(); showInfo(null);
})();

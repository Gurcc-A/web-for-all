# -*- coding: utf-8 -*-
import os
OUT=os.environ.get('SITE_OUT','/mnt/user-data/outputs/site')
NAV=[('index.html','Головна'),('planuvannia.html','Планування'),('metodychni.html','Методичні матеріали'),
('dydaktychni.html','Дидактичні матеріали'),('anotatsiia.html','Анотація'),('video.html','Відеоматеріали'),
('pryklady.html','Звіт'),('resursy.html','Інтернет-ресурси'),('quiz.html','Перевір себе'),('simulator.html','Відчуй бар’єри')]
LOGO='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#3e4a14"/><circle cx="20" cy="11" r="3.2" fill="#f3efd6"/><path d="M9 16h22M20 16v8m0 0-5 9m5-9 5 9" stroke="#f3efd6" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>'
SVGF='''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="protanopia"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"/></filter>
<filter id="deuteranopia"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter>
<filter id="tritanopia"><feColorMatrix type="matrix" values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"/></filter>
<filter id="achromatopsia"><feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"/></filter></defs></svg>'''

def page(fn,title,body,extra_js=''):
    nav=''.join('<li><a href="%s"%s>%s</a></li>'%(f,' aria-current="page"' if f==fn else '',t) for f,t in NAV)
    return f'''<!DOCTYPE html>
<html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — Сайт для всіх</title>
<meta name="description" content="Телекомунікаційний проєкт «Сайт для всіх: цифрова доступність очима співробітників»">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;500;600&family=Manrope:wght@400;500;600;700&subset=cyrillic&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css"></head><body>
<a class="skip" href="#main">Перейти до змісту</a>{SVGF if fn=='simulator.html' else ''}
<nav class="site-nav" aria-label="Головне меню"><a class="brand" href="index.html">{LOGO}Сайт для всіх</a>
<button class="menu-btn" aria-expanded="false" aria-controls="nl">Меню</button>
<ul class="nav-list" id="nl">{nav}</ul></nav>
<main id="main" class="wrap">{body}</main>
<footer><div class="wrap"><p class="logo">Сайт для всіх</p>
<p>Автор проєкту: Гурц Олександра Миколаївна. Тренер: Куцак Лариса Вікторівна.<br>Вінницький державний педагогічний університет імені Михайла Коцюбинського, Навчально-науковий інститут педагогіки, психології, підготовки фахівців вищої кваліфікації.</p>
<p>Телекомунікаційний проєкт, 01.09.2026 — 20.12.2026.</p></div></footer>
<div class="a11y-tools" role="group" aria-label="Доступність цього сайту"><button data-a="down" aria-label="Зменшити текст">A−</button><button data-a="up" aria-label="Збільшити текст">A+</button><button data-a="hc" aria-pressed="false" aria-label="Високий контраст" style="font-size:.85rem">Контраст</button></div>
<script src="js/config.js"></script><script src="js/main.js"></script>{extra_js}</body></html>'''

HEROART='''<img class="hero-art" src="images/hero.jpg" width="1045" height="585" alt="Різні люди — літня людина, жінка, користувач на візку, людина з білою тростиною, чоловік у навушниках, жінка — стоять навколо великого вікна сайту; навколо значки доступності: лупа, контраст, клавіша Tab, озвучення, шрифт Брайля.">'''
def emb(key,title,video=False,cls=''): return f'<div class="embed{" video" if video else ""} {cls}" data-embed="{key}" data-title="{title}"></div>'
def w(fn,t,b,j=''): open(os.path.join(OUT,fn),'w',encoding='utf-8').write(page(fn,t,b,j))

# ---------- ГОЛОВНА ----------
w('index.html','Головна','''
<section class="panel olive"><div class="hero"><div>
<h1>Сайт для всіх: цифрова доступність очима співробітників</h1>
<p class="lead">Чотири тижні, п’ять етапів, три групи. Ми перевіряємо сайти, виправляємо помилки й збираємо спільний «Атлас доступності».</p>
<a class="btn solid" href="simulator.html">Відчути бар’єри самому</a> <a class="btn" href="planuvannia.html">План проєкту</a></div>
<div class="hero-side">'''+HEROART+'''<div class="card" id="keycard"><h3>Ключове питання</h3><p><em>Як зробити цифрові продукти компанії зручними для кожного клієнта і співробітника?</em></p>
<div class="demo-bar" role="group" aria-label="Подивитися на це питання очима іншого користувача">
<button class="btn dark" data-demo="fx-blur" data-target="keycard">Розмите бачення</button>
<button class="btn dark" data-demo="fx-lowc" data-target="keycard">Низький контраст</button>
<button class="btn dark" data-demo="fx-gray" data-target="keycard">Без кольорів</button>
<button class="btn dark" data-demo="" data-target="keycard">Скинути</button></div></div></div></div></section>

<section class="panel cream" aria-labelledby="h-goal"><h2 id="h-goal">Наша основна ціль</h2>
<p>Навчити співробітників збирати інформацію, аналізувати її, висувати гіпотези, аргументувати думку, оцінювати цифрові продукти та створювати власні рішення. Для компанії результат — не лише навчена команда, а й конкретні поліпшення сайтів та сервісів, ширша аудиторія клієнтів і готовність до вимог щодо доступності.</p>
<div class="grid g4"><div class="card"><span class="stat">4</span>тижні роботи</div><div class="card"><span class="stat">5</span>етапів проєкту</div><div class="card"><span class="stat">3</span>групи в кожній компанії</div></div></section>

<section class="panel olive" aria-labelledby="h-groups"><h2 id="h-groups">Три групи, три питання</h2><div class="grid g3">
<article class="card"><h3>Дослідники потреб</h3><p><b>Що таке цифрова доступність і кому вона потрібна?</b></p><p>Вивчають потреби клієнтів і колег та допоміжні технології. Результат: розділ «Довідник потреб» і презентація.</p></article>
<article class="card"><h3>Аудитори</h3><p><b>Як перевірити, чи доступні сайти та застосунки?</b></p><p>Перевіряють сайти партнерів за критеріями WCAG. Результат: аудит-звіт і презентація.</p></article>
<article class="card"><h3>Конструктори</h3><p><b>Як зробити наші цифрові продукти доступнішими для всіх?</b></p><p>Виправляють помилки, порівнюють «до» і «після». Результат: чек-лист і «Атлас доступності».</p></article></div></section>

<section class="panel brown" aria-labelledby="h-way"><h2 id="h-way">Ваш шлях у проєкті</h2><ol class="steps">
<li><div><b>Знайомство (тиждень 1)</b>Відеозустріч компаній-партнерів, спільний онлайн-простір, вхідне опитування.</div></li>
<li><div><b>Групи й пари (тиждень 1–2)</b>Поділ на групи, міжкомпанійні пари, робота з джерелами.</div></li>
<li><div><b>Взаємний аудит (тиждень 2–3)</b>Перевірка публічних сайтів партнерів за єдиним протоколом.</div></li>
<li><div><b>Виправлення (тиждень 3–4)</b>Усунення помилок, чек-лист «10 правил доступного сайту», «Атлас доступності».</div></li>
<li><div><b>Підсумок (тиждень 4)</b>Відеоконференція, презентації, взаємооцінювання, рефлексія.</div></li></ol></section>

<section class="panel cream" aria-labelledby="h-faq"><h2 id="h-faq">Популярні запитання</h2>
<details><summary>Чи потрібні попередні знання про доступність?</summary><p>Ні. Потрібні лише навички роботи в браузері, текстовому й табличному редакторах, презентаціях і початкові навички створення вебсторінок.</p></details>
<details><summary>Які сайти ми перевіряємо?</summary><p>Лише публічні сторінки компаній-партнерів. Доступ до внутрішніх систем не потрібен.</p></details>
<details><summary>Якими інструментами користуємося?</summary><p>WAVE, Lighthouse у Chrome, перевірка контрасту WebAIM, Google Диск і Таблиці, Google Meet або Zoom, Padlet.</p></details></section>''')

# ---------- ПЛАНУВАННЯ ----------
w('planuvannia.html','Планування','''
<section class="panel olive"><h1>Планування</h1><p>Паспорт і структура телекомунікаційного проєкту «Сайт для всіх: цифрова доступність очима співробітників».</p></section>
<section class="panel cream"><div class="scroll"><table><caption>Паспорт проєкту</caption><tbody>
<tr><th scope="row">Автор проєкту</th><td>Гурц Олександра Миколаївна, м. Гнівань</td></tr>
<tr><th scope="row">Місце роботи</th><td>Вінницький державний педагогічний університет імені Михайла Коцюбинського, Навчально-науковий інститут педагогіки, психології, підготовки фахівців вищої кваліфікації</td></tr>
<tr><th scope="row">Тренер</th><td>Куцак Лариса Вікторівна</td></tr>
<tr><th scope="row">Дати тренінгу</th><td>01.09.2026 — 20.12.2026</td></tr>
<tr><th scope="row">Тривалість проєкту</th><td>4 тижні</td></tr>
<tr><th scope="row">Тип проєкту</th><td>Телекомунікаційний, дослідницько-практичний, груповий</td></tr></tbody></table></div></section>

<section class="panel olive"><h2>Основні питання</h2>
<div class="card"><h3>Ключове питання</h3><p><em>Як зробити цифрові продукти компанії зручними для кожного клієнта і співробітника?</em></p></div><br>
<details open><summary>Тематичні питання</summary><ol><li>Що таке цифрова доступність і кому вона потрібна?</li><li>Як перевірити, чи доступні сайти та застосунки?</li><li>Як зробити наші цифрові продукти доступнішими для всіх?</li></ol></details>
<details><summary>Змістові питання до теми 1</summary><ol><li>Що таке цифрова доступність (accessibility, a11y)?</li><li>Як сприймають інформацію люди з порушеннями зору, слуху, моторики та когнітивними особливостями?</li><li>Які допоміжні технології існують?</li><li>Що вимагають WCAG, ДСТУ EN 301 549 і Європейський акт про доступність?</li><li>Чому доступність вигідна бізнесу?</li></ol></details>
<details><summary>Змістові питання до теми 2</summary><ol><li>За якими критеріями оцінюють доступність?</li><li>Які безкоштовні інструменти перевіряють доступність?</li><li>Як провести ручний аудит за єдиним протоколом?</li><li>Наскільки доступні сайти компаній-партнерів і місцевих сервісів?</li><li>Як подати результати аудиту таблицею та діаграмами?</li></ol></details>
<details><summary>Змістові питання до теми 3</summary><ol><li>Які помилки найпоширеніші та як їх виправити?</li><li>Як створити чек-лист цифрової доступності для команд?</li><li>Як сформулювати зрозумілі рекомендації власникам сайтів?</li><li>Як змінилася доступність сайту «до» і «після»?</li><li>Як переконати керівництво інвестувати в доступність?</li></ol></details></section>

<section class="panel cream"><h2>Мета проєкту</h2><div class="grid g3">
<div class="card"><h3>Навчальна</h3><p>Ознайомити з поняттям цифрової доступності та критеріями оцінювання сайтів; навчити користуватися інструментами перевірки й табличним процесором.</p></div>
<div class="card"><h3>Розвивальна</h3><p>Розвивати критичне й аналітичне мислення, дистанційну командну роботу, навички створення вебсторінок і сайтів.</p></div>
<div class="card"><h3>Ціннісна</h3><p>Формувати повагу до людей з особливими потребами, відповідальність і культуру інклюзії та користувача мережі.</p></div></div></section>

<section class="panel brown"><h2>Етапи роботи</h2><ol class="steps">
<li><div><b>Знайомство компаній-партнерів</b>Спільний онлайн-простір, вхідне опитування (тиждень 1).</div></li>
<li><div><b>Групи й міжкомпанійні пари</b>Ознайомлення з питаннями проєкту, опрацювання друкованих та електронних джерел (тиждень 1–2).</div></li>
<li><div><b>Взаємний аудит</b>Перевірка публічних сайтів партнерів за єдиним протоколом, надсилання звітів (тиждень 2–3).</div></li>
<li><div><b>Виправлення помилок</b>Власні сайти компанії, чек-лист «10 правил доступного сайту», «Атлас доступності» (тиждень 3–4).</div></li>
<li><div><b>Підсумкова відеоконференція</b>Презентації, чек-лист, спільний сайт, взаємооцінювання й рефлексія (тиждень 4).</div></li></ol></section>

<section class="panel cream"><h2>Нормативна база</h2><ul><li>ДСТУ EN 301 549:2022 — національний стандарт вебдоступності на основі WCAG 2.1;</li><li>Національна стратегія зі створення безбар’єрного простору в Україні на період до 2030 року;</li><li>Європейський акт про доступність (для компаній, що працюють з ринком ЄС);</li><li>внутрішні політики компанії щодо інклюзії та якості клієнтського сервісу (за наявності).</li></ul></section>

<section class="panel olive"><h2>Ресурси та диференціація</h2><div class="grid g2">
<div class="card"><h3>Обладнання та програми</h3><p>Комп’ютери, інтернет, проєктор, принтер, обладнання для відеоконференцій. Браузер, текстовий і табличний редактори, програми для презентацій, зображень, публікацій і створення сайтів, електронна пошта.</p></div>
<div class="card"><h3>Диференціація</h3><p>Репродуктивні, творчі та практичні завдання різного рівня. Групу обирають за інтересами, роллю і підготовкою. Міжкомпанійні пари підтримують одна одну, є підказки-інструкції та консультації модератора.</p></div></div>
<p style="margin-top:16px">Ключові слова: цифрова доступність, інклюзія, WCAG, аудит сайту, допоміжні технології, вебдизайн, корпоративне навчання, клієнтський досвід.</p></section>
<section class="panel brown" id="plan-doc"><h2>План проєкту (документ)</h2><p>Повний текст плану телекомунікаційного проєкту. Його можна читати тут або завантажити.</p>'''+emb('plan','План телекомунікаційного проєкту',False,'wide tall')+'''<p style="margin-top:16px"><a class="btn solid" data-file="plan">Завантажити .docx</a></p></section>''')

# ---------- АНОТАЦІЯ ----------
ORBIT='''<svg class="orbit" viewBox="0 0 600 430" role="img" aria-labelledby="ot od">
<title id="ot">Схема проєкту</title><desc id="od">У центрі проєкт «Сайт для всіх», навколо три групи: Дослідники потреб, Аудитори, Конструктори.</desc>
<circle cx="300" cy="215" r="150" fill="none" stroke="#f3efd6" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 9"/>
<g class="spin"><circle cx="300" cy="65" r="7" fill="#d9c46a"/><circle cx="430" cy="290" r="7" fill="#d9c46a"/><circle cx="170" cy="290" r="7" fill="#d9c46a"/></g>
<g stroke="#f3efd6" stroke-opacity=".5" stroke-width="2"><line x1="300" y1="215" x2="300" y2="85"/><line x1="300" y1="215" x2="412" y2="280"/><line x1="300" y1="215" x2="188" y2="280"/></g>
<circle cx="300" cy="215" r="64" fill="#f3efd6"/><g transform="translate(300 215)" stroke="#3e4a14" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="0" cy="-30" r="6" fill="#3e4a14"/><path d="M-26 -14h52M0 -14v26m0 0-14 24m14-24 14 24"/></g>
<g class="node" tabindex="0" role="button" aria-label="Дослідники потреб" data-node data-info="Дослідники потреб: що таке цифрова доступність і кому вона потрібна? Результат: «Довідник потреб», карта емпатії, інтелект-карта, презентація."><circle cx="300" cy="62" r="54"/><text x="300" y="58" text-anchor="middle">Дослідники</text><text x="300" y="76" text-anchor="middle">потреб</text></g>
<g class="node" tabindex="0" role="button" aria-label="Аудитори" data-node data-info="Аудитори: як перевірити, чи доступні сайти та застосунки? Результат: аудит-звіт за критеріями WCAG, діаграми помилок, звітна презентація."><circle cx="440" cy="298" r="54"/><text x="440" y="303" text-anchor="middle">Аудитори</text></g>
<g class="node" tabindex="0" role="button" aria-label="Конструктори" data-node data-info="Конструктори: як зробити наші цифрові продукти доступнішими? Результат: сторінка «до/після», чек-лист «10 правил», «Атлас доступності»."><circle cx="160" cy="298" r="54"/><text x="160" y="303" text-anchor="middle">Конструктори</text></g></svg>'''
POST=[('poster-1','Плакат 1. Що таке цифрова доступність і кому вона потрібна?'),('poster-2','Плакат 2. Як перевірити, чи доступні сайти та застосунки?'),('poster-3','Плакат 3. Як зробити наші цифрові продукти доступнішими для всіх?')]
w('anotatsiia.html','Анотація','''
<section class="panel olive"><h1>Анотація до проєкту</h1><div class="hero"><div><p class="lead">Чотири тижні, п’ять етапів, три групи й одне питання: як зробити цифрові продукти зручними для кожного.</p>
<p>Наведіть курсор або натискайте Tab на групи, щоб побачити, чим вони займаються.</p><div class="info" id="orbit-cap" aria-live="polite" style="color:var(--ink)">Оберіть групу на схемі.</div></div>'''+ORBIT+'''</div></section>
<section class="panel cream"><div class="split"><div><p>Телекомунікаційний проєкт «Сайт для всіх: цифрова доступність очима співробітників» для команд компаній, у якому беруть участь працівники трьох компаній із різних міст. Він пов’язаний з веброзробкою та ІТ, маркетингом і комунікаціями, HR та навчанням персоналу, підтримкою клієнтів.</p>
<p>Основна ідея полягає в розвитку навичок мислення високого рівня за Блумом: співробітники збирають та класифікують інформацію, висувають гіпотези, аргументують думку, оцінюють цифрові продукти, створюють власні рішення й демонструють роботу. Вони виступають «цифровими аудиторами»: взаємно перевіряють сайти партнерів, обмінюються результатами й разом створюють спільний продукт.</p>
<p>Так формуються навички 21 століття: критичне мислення, співпраця, комунікація, цифрова грамотність та емпатія. Взаємодія компаній відбувається через спільний Google Диск і таблиці, відеоконференції (Google Meet або Zoom), месенджер, електронну пошту та дошку Padlet.</p>
</div><aside class="card side"><h3>Навички 21 століття</h3><ul class="chips"><li>Критичне мислення</li><li>Співпраця</li><li>Комунікація</li><li>Цифрова грамотність</li><li>Емпатія</li></ul><h3>Ключові слова</h3><ul class="chips"><li>цифрова доступність</li><li>інклюзія</li><li>WCAG</li><li>аудит сайту</li><li>допоміжні технології</li><li>вебдизайн</li><li>корпоративне навчання</li><li>клієнтський досвід</li></ul><h3>Взаємодія компаній</h3><p>Google Диск і Таблиці, Google Meet або Zoom, месенджер, електронна пошта, дошка Padlet.</p></aside></div><h2>Розробник і керівник</h2><div class="grid g2"><div class="card"><h3>Розробник</h3><p>Гурц Олександра Миколаївна<br>Вінницький державний педагогічний університет імені Михайла Коцюбинського</p></div><div class="card"><h3>Тренер</h3><p>Куцак Лариса Вікторівна</p></div></div></section>''')

MOVED='''<section class="panel brown"><h2>Ментальна карта проєкту</h2>'''+emb('mindmap','Ментальна карта проєкту',False,'wide')+'''</section>
<section class="panel cream"><h2>Плакати за ключовими питаннями</h2><div class="grid g3">'''+''.join(emb(k,t,False,'poster') for k,t in POST)+'''</div></section>
<section class="panel olive" aria-labelledby="h-cloud"><h2 id="h-cloud">Хмара тегів</h2><p>Інтерактивна хмара ключових понять проєкту: чим більше слово, тим важливіше поняття. Відфільтруйте теги за групою, відкрийте будь-який і перейдіть до відповідного матеріалу.</p><div id="tagcloud"><p>Для хмари тегів потрібен JavaScript. Ключові поняття: цифрова доступність, інклюзія, WCAG, аудит сайту, допоміжні технології, контраст, alt-текст, «Атлас доступності».</p></div><p style="margin-top:20px">Є й друга версія хмари — у WordArt: <a class="btn solid" href="https://wordart.com/2vk26nrlrzyf/%D1%81%D0%B0%D0%B9%D1%82-%D0%B4%D0%BB%D1%8F-%D0%B2%D1%81%D1%96%D1%85" target="_blank" rel="noopener">Відкрити хмару в WordArt<span style="position:absolute;left:-999px"> (відкриється в новій вкладці)</span></a></p></section>
<section class="panel brown"><h2>Буклет проєкту</h2><p>Короткий візуальний путівник по проєкту: завдання, групи й результати.</p><p><a class="btn solid" href="https://canva.link/nql5ddg2y4ont1i" target="_blank" rel="noopener">Відкрити буклет у Canva<span style="position:absolute;left:-999px"> (відкриється в новій вкладці)</span></a></p></section>
<section class="panel cream" id="padlet"><h2>Дошка Padlet</h2>'''+emb('padlet','Дошка Padlet проєкту',False,'wide tall')+'''<p style="margin-top:16px"><a class="btn dark" href="https://padlet.com/gurrcc/padlet-s026427qqa8tk1i66n8p" target="_blank" rel="noopener">Відкрити Padlet в новій вкладці<span style="position:absolute;left:-999px"> (відкриється в новій вкладці)</span></a></p></section>'''
# ---------- МЕТОДИЧНІ ----------
def grp(name,q,tasks,res,ext):
    t=''.join(f'<li>{x}</li>' for x in tasks); r=''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a,b in res)
    return f'<details><summary>{name}</summary><p><b>{q}</b></p><ol class="tasks">{t}</ol><div class="scroll"><table><thead><tr><th>Мета роботи</th><th>Результат</th></tr></thead><tbody>{r}</tbody></table></div><p><br>{ext}</p></details>'
w('metodychni.html','Методичні матеріали','''
<section class="panel olive"><h1>Методичні матеріали</h1><p>Завдання груп і очікувані результати, а також ментальна карта, плакати, хмара тегів, буклет і дошка Padlet проєкту.</p></section>
<section class="panel cream"><h2>Завдання груп</h2>'''+
grp('Група 1. Дослідники потреб','Що таке цифрова доступність і кому вона потрібна?',
['Створити Google-анкету «Чи зручно всім користуватися сайтами?», провести опитування й додати результати до спільної таблиці.','Скласти таблицю «Потреба — технологія» (екранні зчитувачі, субтитри, голосове керування, збільшення екрана).','Опрацювати матеріали ПРООН і Мінцифри, виписати основні бар’єри.','Скласти «карту емпатії» для трьох типів користувачів.','Класифікувати бар’єри, створити інтелект-карту, підготувати «Довідник потреб».','Створити Word-завдання зі схемами (3 схеми).','Занести результати опитування до Excel, обчислити відсотки, побудувати діаграми.'],
[('Визначити обізнаність колег','Таблиця «Результати опитування»'),('Вивчити допоміжні технології','Таблиця «Потреба — технологія»'),('Поставити себе на місце користувача','«Карта емпатії»'),('Виділити головне','Інтелект-карта «Бар’єри в цифровому середовищі»')],
'Кінцевий результат: розділ «Довідник потреб» в «Атласі доступності» та презентація.')+
grp('Група 2. Аудитори','Як перевірити, чи доступні сайти та застосунки?',
['Вивчити вимоги WCAG: контраст, alt-текст, заголовки, навігація з клавіатури, масштабування.','Опанувати WAVE, Lighthouse і перевірку контрасту, перевірити власний сайт.','Провести аудит 3 сайтів партнера за єдиним протоколом і внести дані до спільної таблиці.','Побудувати діаграми, визначити пріоритетні проблеми.','Надіслати аудит-звіт партнерам, підготувати презентацію.','Створити Word-завдання зі схемами «Критерії WCAG».','Провести опитування «Перевірка доступності сайтів», побудувати діаграми в Excel.'],
[('Засвоїти критерії WCAG','«Шпаргалка» з 10 критеріїв'),('Опанувати інструменти перевірки','Звіт про тестування одного сайту'),('Систематизувати дані','Спільна таблиця аудиту'),('Узагальнити результати','Діаграми «Найчастіші помилки доступності»')],
'Кінцевий результат: аудит-звіт для компанії-партнера та звітна презентація.')+
grp('Група 3. Конструктори','Як зробити наші цифрові продукти доступнішими для всіх?',
['Вивчити отримані аудит-звіти й розподілити проблеми за пріоритетом.','Виправити 3–5 помилок на власній сторінці або прототипі (alt-тексти, контраст, заголовки, підписи форм).','Скласти спільний чек-лист «10 правил доступного сайту» (Google Docs і плакат).','Порівняти показники до та після виправлень (Lighthouse), оформити таблицею.','Зібрати «Атлас доступності» — спільний сайт.','Створити Word-завдання «Від аудиту до виправлень» (3 схеми).','Провести опитування «Виправлення помилок доступності», побудувати діаграми в Excel.'],
[('Проаналізувати аудит-звіти','План виправлень'),('Виправити типові помилки','Оновлена сторінка «до/після»'),('Створити узагальнений продукт','Чек-лист «10 правил доступного сайту»'),('Оцінити зміни','Порівняльна таблиця «до і після»')],
'Кінцевий результат: «Атлас доступності» (спільний сайт).')+
'''</section>'''+
'''<section class="panel brown"><h2>Google-форми проєкту</h2><p>Заповнюйте форми прямо на сторінці або відкрийте їх в окремій вкладці.</p><div class="grid g3">'''+
emb('reg-form','Реєстраційна форма',False,'tall')+emb('survey-form','Вхідне опитування «Цифрова доступність: сайт для всіх»',False,'tall')+emb('final-form','Підсумкове опитування «Цифрова доступність: сайт для всіх»',False,'tall')+'</div></section>'+MOVED,'<script src="js/tagcloud.js"></script>')

# ---------- ДИДАКТИЧНІ ----------
def did(n,title,x):
    return (f'<article class="card did"><h3>Група {n}</h3><p><b>{title}</b></p>'
      f'<div class="grid g2"><div><h4>Word-завдання, 3 схеми</h4>{emb("did-g%d"%n,title,False,"tall")}<p><br><a class="btn dark" data-file="did-g{n}">Завантажити .docx</a></p></div>'
      f'<div><h4>Excel: {x}</h4>{emb("xls-g%d"%n,x,False,"tall")}<p><br><a class="btn dark" data-file="xls-g{n}">Завантажити .xlsx</a></p></div></div></article>')
w('dydaktychni.html','Дидактичні матеріали','''
<section class="panel olive"><h1>Дидактичні матеріали</h1><p>Завдання зі схемами та файли Excel з діаграмами, по одному набору на кожну групу.</p></section>
<section class="panel cream"><div class="did-list">'''+did(1,'Бар’єри та допоміжні технології: хто і чим користується','«Результати опитування»')+did(2,'Критерії WCAG: як перевірити сайт на доступність','«Перевірка доступності сайтів»')+did(3,'Від аудиту до виправлень: робимо сайт доступнішим','«Виправлення помилок доступності»')+'</div></section>')

# ---------- ВІДЕО ----------
w('video.html','Відеоматеріали','''
<section class="panel olive"><h1>Відеоматеріали</h1><p>Відео мають бути з субтитрами. Це перший критерій доступності, який ми перевіряємо.</p></section>
<section class="panel cream"><div class="grid g2">'''+emb('video-intro','Вступне відео: Форум цифрової доступності 2026 (Мінцифри)',True)+emb('video-tools','Мітап №36. Цифрова доступність: Дмитро Попов, AccessLab',True)+emb('video-interview','Чому доступність — це нове SEO: WCAG, пошук та ШІ',True)+'</div></section>')

# ---------- ПРИКЛАДИ + ЧЕК-ЛИСТ ----------
RULES=['Текстові альтернативи: кожне змістове зображення має alt-текст, декоративні мають порожній alt.','Контраст тексту з фоном щонайменше 4,5 : 1 (великий текст 3 : 1).','Інформація не передається лише кольором.','Усе керується з клавіатури, без «пасток» фокусу.','Видимий індикатор фокусу на кожному інтерактивному елементі.','Логічна структура заголовків h1–h6.','Кожне поле форми має підпис, а помилки пояснюють, що виправити.','Текст масштабується до 200 % без втрати змісту.','Відео мають субтитри, аудіо має текстову розшифровку.','Посилання й кнопки мають зрозумілі назви («Забронювати столик», а не «Натисніть тут»).']
cl=''.join(f'<li><label><input type="checkbox"> {r}</label></li>' for r in RULES)
w('pryklady.html','Звіт про проєкт','''
<section class="panel olive"><h1>Звіт про проєкт</h1><p class="lead">Підсумок чотирьох тижнів роботи: відеозвіт і презентація.</p></section>
<section class="panel cream" id="report-video" aria-labelledby="h-rv"><h2 id="h-rv">Відеозвіт</h2><p>Відеоогляд проєкту, створений у NotebookLM: мета, групи, результати та висновки.</p>'''+emb('report-video','Відеозвіт про проєкт (NotebookLM)',True,'wide')+'''</section>
<section class="panel brown" id="report-slides" aria-labelledby="h-rs"><h2 id="h-rs">Презентація</h2><p>Презентація з підсумками роботи груп і результатами проєкту.</p>'''+emb('report-presentation','Презентація про проєкт',False,'wide')+'''<p style="margin-top:16px"><a class="btn solid" data-file="report-presentation">Завантажити презентацію</a></p></section>

<section class="panel olive"><h2>Чек-лист «10 правил доступного сайту»</h2><p>Відмічайте пункти під час перевірки свого сайту. Прогрес зберігається в браузері.</p>
<p>Виконано: <b id="cl-n">0</b> з 10</p><div class="bar" role="presentation" style="margin-bottom:16px"><i id="cl-bar"></i></div><ul class="checklist" id="checklist">'''+cl+'</ul></section>')

# ---------- РЕСУРСИ ----------
LINKS=[('ПРООН: «Просуваючи вебдоступність: працюємо над тим, щоб зробити державні сайти в Україні доступними для усіх»','https://www.undp.org/uk/node/369781'),
('ПРООН: «Рівень вебдоступності державних сайтів в Україні поступово зростає четвертий рік поспіль»','https://www.undp.org/uk/node/511446'),
('ПРООН: «Усі цифрові сервіси в Україні будуть доступними — Уряд схвалив проєкт закону, розроблений за стандартами ЄС»','https://www.undp.org/uk/node/555016'),
('Кабінет Міністрів України: «Цифровий простір без бар’єрів: презентували результати аудиту держсайтів на першому Форумі цифрової доступності»','https://www.kmu.gov.ua/news/tsyfrovyi-prostir-bez-barieriv-prezentuvaly-rezultaty-audytu-derzhsaitiv-na-pershomu-forumi-tsyfrovoi-dostupnosti'),
('Мінцифри: «Критерії WCAG 2.1 AA, що порушуються найчастіше. Типові помилки та шляхи їх усунення»','https://storage.thedigital.gov.ua/files/b/4b/ef37c2a0d765ac134278677e408e44ba.pdf'),
('Вінницька ОВА: «Сайт Вінницької ОВА у четвірці лідерів України за рівнем базової доступності»','https://new.vin.gov.ua/news/ostanni-novyny/61017-sait-vinnytskoi-ova-u-chetvirtsi-lideriv-ukrainy-za-rivnem-bazovoi-dostupnosti-2'),
('W3C WAI: стандарти WCAG','https://www.w3.org/WAI/standards-guidelines/wcag/'),
('WebAIM: перевірка контрасту кольорів','https://webaim.org/resources/contrastchecker/'),
('WAVE: інструмент оцінювання вебдоступності','https://wave.webaim.org/'),
('Google Lighthouse (вбудований у Chrome DevTools)','https://developer.chrome.com/docs/lighthouse')]
w('resursy.html','Використані Інтернет-ресурси','''
<section class="panel olive"><h1>Використані Інтернет-ресурси</h1></section>
<section class="panel cream"><ol class="tasks">'''+''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}<span class="sr" style="position:absolute;left:-999px"> (відкриється в новій вкладці)</span></a></li>' for t,u in LINKS)+'</ol></section>')

# ---------- СИМУЛЯТОР ----------
MODES=[('none','Звичайний перегляд'),('blur','Розмите бачення'),('color','Порушення кольоросприйняття'),('lowc','Низький контраст'),('tremor','Тремор рук'),('keys','Лише клавіатура'),('sr','Екранний зчитувач'),('dys','Дислексія'),('noise','Відволікання та перевантаження')]
mr=''.join(f'<label><input type="radio" name="mode" value="{v}"{" checked" if v=="none" else ""}> {t}</label>' for v,t in MODES)
w('simulator.html','Відчуй бар’єри','''
<section class="panel olive"><h1>Відчуй бар’єри</h1><p class="lead">Оберіть стан і спробуйте виконати просте завдання на «сайті кав’ярні»: ввести ім’я та забронювати столик. Те, що для вас займає секунди, для багатьох користувачів перетворюється на випробування.</p></section>
<section class="panel cream"><div class="lab"><div><fieldset class="modes"><legend><h2 style="font-size:1.6rem">Оберіть стан</h2></legend>'''+mr+'''</fieldset>
<div id="opt-blur" class="info" hidden><label for="blur-r">Сила розмиття</label><input id="blur-r" type="range" min="1" max="8" value="3"></div>
<div id="opt-color" class="info" hidden><label for="cb-type">Тип</label><select id="cb-type"><option value="protanopia">Протанопія (немає червоного)</option><option value="deuteranopia">Дейтеранопія (немає зеленого)</option><option value="tritanopia">Тританопія (немає синього)</option><option value="achromatopsia">Ахроматопсія (лише відтінки сірого)</option></select></div>
<div id="opt-sr" class="info" hidden><label><input type="checkbox" id="sr-voice" style="width:20px;height:20px"> Озвучувати голосом (якщо браузер підтримує)</label><p style="margin:6px 0 0">Сторінка розмита: ви її не бачите. Натисніть «Прочитати сторінку» або ходіть Tab.</p></div>
<div id="opt-focus" class="info" hidden><label><input type="checkbox" id="nofocus" style="width:20px;height:20px"> Приховати індикатор фокусу (як на багатьох сайтах)</label><p style="margin:6px 0 0">Використовуйте Tab, Shift+Tab, Enter та пробіл.</p></div>
<div class="info"><label><input type="checkbox" id="bad-toggle" style="width:20px;height:20px"> Погана розмітка: без alt, підписів і з сірим текстом</label></div></div>
<div class="stage-wrap"><div id="stage" aria-label="Демонстраційний сайт"></div><div id="fake-cursor"></div><div class="sr-log" id="sr-log"></div>
<p><button class="btn dark" id="sr-read" hidden>Прочитати сторінку</button> <button class="btn" id="reset">Спробувати знову</button></p>
<div class="info" aria-live="polite"><h3 id="m-title"></h3><p id="m-text"></p><p><b>Критерії WCAG:</b> <span id="m-wcag"></span></p><div class="metrics"><span>Час: <span id="m-time">—</span></span><span>Промахів кліком: <span id="m-miss">0</span></span></div></div></div></div></section>
<section class="panel brown"><h2>Перевірка контрасту</h2><div class="row"><div><label for="fg">Колір тексту</label><input id="fg" type="color" value="#767676"></div><div><label for="bg">Колір фону</label><input id="bg" type="color" value="#ffffff"></div></div>
<p class="swatch" id="sw" style="margin-top:16px">Так виглядатиме ваш текст на сайті.</p>
<p>Коефіцієнт: <span class="out" id="ratio"></span></p>
<p>Звичайний текст, AA (4,5): <span id="aa-n"></span> · Великий текст, AA (3): <span id="aa-l"></span> · Звичайний текст, AAA (7): <span id="aaa-n"></span></p></section>''','<script src="js/simulator.js"></script>')
w('quiz.html','Перевір себе','''
<section class="panel olive"><h1>Перевір себе</h1><p class="lead">Вісім коротких запитань про цифрову доступність. Це міні-версія вхідного опитування проєкту: дізнайтесь, з чого починаєте.</p></section>
<section class="panel cream"><div id="quiz"></div></section>
<section class="panel brown" id="vpravy"><h2>Вправи LearningApps</h2><p>Інтерактивні вправи для закріплення понять. Виконуйте їх прямо на сторінці.</p><div class="grid g2">'''+emb('app-1','Вправа 1 (LearningApps)',False,'wide')+emb('app-2','Вправа 2 (LearningApps)',False,'wide')+emb('app-3','Вправа 3 (LearningApps)',False,'wide')+'''</div></section>''','<script src="js/quiz.js"></script>')
print('built')

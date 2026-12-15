
(() => {
  "use strict";

  if (document.getElementById("ltApp")) return;

  const old = document.getElementById("test");

  const root = old
    && old.tagName === "SECTION"
    && !old.closest("#modules")
    ? old : document.createElement("section");

  if (!root.isConnected) {

    root.id = old ? "test-lab" : "test";
    root.className = "section panel";

    const prev =
      document.getElementById("lqApp")?.closest("section")
      || document.getElementById("lrApp")?.closest("section")
      || document.getElementById("scan");

    if (prev) prev.after(root);

    else (document.querySelector("main")
      || document.body).append(root);

  }

  root.style.scrollMarginTop = "100px";

  // ==========================================
  // LINGVO TEST
  // ДИАГНОСТИКА ФИЛОЛОГИЧЕСКОЙ ПОДГОТОВКИ
  // 25 входных и 25 итоговых заданий
  // ==========================================

  const groups = [

    "Языковые нормы",
    "Классификация языковых единиц",
    "Стилистическая уместность",
    "Чистота и корректность речи",
    "Редактирование и интерпретация"

  ];

  // Формат задания:
  // Вопрос, правильный ответ,
  // два альтернативных ответа, пояснение.

  // ==========================================
  // ВХОДНАЯ ДИАГНОСТИКА
  // ==========================================

  const pre = [

    // БЛОК 1. ЯЗЫКОВЫЕ НОРМЫ

    [
      "Какое сочетание нормативно в нейтральном письменном тексте?",
      "Их проект",
      "Ихний проект",
      "Ихняя работа",
      "Притяжательная форма «их» неизменяема."
    ],

    [
      "Выбери нормативное управление.",
      "Согласно расписанию",
      "Согласно расписания",
      "Согласно расписанием",
      "Предлог «согласно» требует дательного падежа."
    ],

    [
      "Как правильно написать в объявлении?",
      "Оплатить проезд",
      "Оплатить за проезд",
      "Оплатить по проезду",
      "Оплатить что? Заплатить за что?"
    ],

    [
      "Выбери точный глагол: перед выходом нужно … куртку.",
      "Надеть",
      "Одеть",
      "Одевать",
      "Надевают предмет одежды, одевают человека."
    ],

    [
      "Какое сочетание соответствует строгой нейтральной норме?",
      "Горячий кофе",
      "Горячее кофе",
      "Горячая кофе",
      "В нейтральной речи «кофе» употребляется в мужском роде."
    ],

    // БЛОК 2. КЛАССИФИКАЦИЯ

    [
      "«Домашка» в неформальном учебном общении — это прежде всего…",
      "Разговорная единица",
      "Научный термин",
      "Канцеляризм",
      "Сниженное разговорное обозначение домашнего задания."
    ],

    [
      "«Ихний» в бытовой речи — это…",
      "Просторечная форма",
      "Профессиональный термин",
      "Нейтральное местоимение",
      "Форма не соответствует литературной норме."
    ],

    [
      "«Хвост» в значении несданного зачёта — это…",
      "Студенческий жаргон",
      "Диалектизм",
      "Нейтральное пространственное значение",
      "Значение связано с речью определённой социальной группы."
    ],

    [
      "«Морфема» в учебнике русского языка — это…",
      "Научный термин",
      "Молодёжный сленг",
      "Просторечие",
      "Термин обозначает специальное лингвистическое понятие."
    ],

    [
      "«Кринж» в дружеской переписке — это…",
      "Молодёжный сленг",
      "Официальная терминология",
      "Диалектное название предмета",
      "Слово выражает неловкость или стыд в неформальном общении."
    ],

    // БЛОК 3. СТИЛИСТИЧЕСКАЯ УМЕСТНОСТЬ

    [
      "Как уместнее попросить преподавателя объяснить задание?",
      "Подскажите, пожалуйста, как выполнить задание.",
      "Эй, объясните задание.",
      "Требую немедленно объяснить!",
      "Уважительный тон и конкретная просьба соответствуют адресату."
    ],

    [
      "Как естественнее ответить близкому другу на приглашение?",
      "Спасибо! Давай встретимся в пять.",
      "Настоящим подтверждаю участие.",
      "Прошу зарегистрировать моё согласие.",
      "Дружеское общение не требует канцелярских формул."
    ],

    [
      "В сказке герой говорит: «Вон ихний дом!» Что делать редактору?",
      "Учитывать речевую характеристику героя.",
      "Всегда заменять на «их дом».",
      "Признать «ихний» нейтральной нормой.",
      "Ненормативная форма может быть намеренным средством стилизации."
    ],

    [
      "Какой вывод подходит для научного доклада?",
      "В исследованных текстах выявлены разговорные единицы.",
      "Весь язык захвачен сленгом!",
      "Тексты были просто топ.",
      "Научный вывод ограничен исследованным материалом."
    ],

    [
      "Как лучше сообщить о несданном зачёте в официальной справке?",
      "Имеется академическая задолженность.",
      "Есть хвост.",
      "Зачёт завален.",
      "Для официальной справки нужна нейтральная точная лексика."
    ],

    // БЛОК 4. ЧИСТОТА И КОРРЕКТНОСТЬ

    [
      "Что избыточно в объявлении «В апреле месяце начнутся занятия»?",
      "Месяце",
      "В апреле",
      "Занятия",
      "Апрель уже является названием месяца."
    ],

    [
      "Что следует убрать из чистовой расшифровки «Мы, э-э, начали работу»?",
      "Э-э",
      "Мы",
      "Работу",
      "Заполнитель паузы здесь не меняет содержание."
    ],

    [
      "Как оценить сочетание «путь-дорога» в народной сказке?",
      "Может выполнять художественную функцию.",
      "Всегда является ошибкой.",
      "Является нарушением падежного управления.",
      "Смысловой повтор может создавать фольклорную выразительность."
    ],

    [
      "Какой фрагмент нарушает лексическую сочетаемость?",
      "Одержать поражение",
      "Одержать победу",
      "Потерпеть поражение",
      "Нормативно: потерпеть поражение, одержать победу."
    ],

    [
      "Означают ли 10% словарных совпадений ровно 10% речевых ошибок?",
      "Нет, нужно учитывать значение и контекст.",
      "Да, совпадение всегда ошибка.",
      "Да, если текст длинный.",
      "Частотность совпадений не является долей ошибок."
    ],

    // БЛОК 5. РЕДАКТИРОВАНИЕ

    [
      "Адаптируй для отчёта: «Мы тусили во дворе».",
      "Мы проводили время во дворе.",
      "Мы работали в кабинете.",
      "Мы кринжевали во дворе.",
      "Нейтральный вариант сохраняет содержание."
    ],

    [
      "Исправь: «Это играет большое значение».",
      "Это имеет большое значение.",
      "Это играет большое внимание.",
      "Это имеет большую игру.",
      "Нормативно: иметь значение или играть роль."
    ],

    [
      "Выбери краткий вариант без потери смысла.",
      "Открыта вакансия специалиста.",
      "Открыта свободная вакансия специалиста.",
      "Закрыта вакансия специалиста.",
      "Вакансия уже обозначает незанятое место."
    ],

    [
      "Нужно ли менять «крайний дом» в описании улицы?",
      "Нет, здесь речь о расположении у края.",
      "Да, всегда заменять на «последний».",
      "Да, заменить на «первый».",
      "Пространственное значение слова нормативно."
    ],

    [
      "Преобразуй для письма преподавателю: «Скиньте материалы».",
      "Пришлите, пожалуйста, материалы.",
      "Срочно скиньте материалы.",
      "Пришлите расписание встреч.",
      "Сохраняется предмет просьбы, меняется тон и лексика."
    ]

  ];

  // ==========================================
  // ИТОГОВАЯ ДИАГНОСТИКА
  // ==========================================

  const post = [

    // БЛОК 1. ЯЗЫКОВЫЕ НОРМЫ

    [
      "Как правильно написать в учебном отчёте?",
      "Их результаты",
      "Ихние результаты",
      "Ихняя оценка",
      "Нормативная притяжательная форма — «их»."
    ],

    [
      "Выбери нормативное сочетание.",
      "Согласно договору",
      "Согласно договора",
      "Согласно договором",
      "После «согласно» необходим дательный падеж."
    ],

    [
      "Как правильно сообщить о внесении платы?",
      "Заплатить за билет",
      "Заплатить билет",
      "Заплатить по билету",
      "Заплатить за что? Оплатить что?"
    ],

    [
      "Выбери глагол: мама помогла … ребёнка.",
      "Одеть",
      "Надеть",
      "Одеться в",
      "Одевают человека; надевают предмет одежды."
    ],

    [
      "Какое сочетание подходит для официального меню?",
      "Ароматный кофе",
      "Ароматное кофе",
      "Ароматная кофе",
      "Мужской род соответствует строгой нейтральной норме."
    ],

    // БЛОК 2. КЛАССИФИКАЦИЯ

    [
      "«Общага» в бытовом разговоре — это…",
      "Разговорная сниженная единица",
      "Научный термин",
      "Официальное название учреждения",
      "Разговорное обозначение общежития."
    ],

    [
      "Форма «ложить» без приставки в значении «класть» — это…",
      "Ненормативная просторечная форма",
      "Научный термин",
      "Нейтральный литературный вариант",
      "В таком значении нейтральная норма — «класть»."
    ],

    [
      "«Шпора» в значении записки для экзамена — это…",
      "Учебно-студенческий жаргон",
      "Диалектное название растения",
      "Нейтральный научный термин",
      "Сниженное обозначение шпаргалки в учебной среде."
    ],

    [
      "«Суффикс» в лингвистической статье — это…",
      "Научный термин",
      "Молодёжный сленг",
      "Просторечная форма",
      "Слово обозначает специальное понятие словообразования."
    ],

    [
      "«Рофл» в неформальном чате — это…",
      "Молодёжный сленг",
      "Официально-деловая формула",
      "Термин синтаксиса",
      "Сленговая единица со значением шутки или смеха."
    ],

    // БЛОК 3. СТИЛИСТИЧЕСКАЯ УМЕСТНОСТЬ

    [
      "Как уместнее попросить преподавателя перенести срок?",
      "Можно ли сдать работу завтра?",
      "Я сдам когда захочу.",
      "Дедлайн отменяйте немедленно.",
      "Вежливая просьба оставляет решение адресату."
    ],

    [
      "Как естественнее поблагодарить близкого друга?",
      "Спасибо, что выручил меня!",
      "Выражаю официальную признательность.",
      "Прошу принять уведомление о благодарности.",
      "Тёплая разговорная реплика соответствует близким отношениям."
    ],

    [
      "Герой рассказа говорит: «Не ложи туда!» Как оценить форму?",
      "Может характеризовать речь героя.",
      "Всегда нужно исправлять даже в авторской стилизации.",
      "Форма стала нейтральной литературной нормой.",
      "Ненормативная форма в художественной реплике может быть мотивирована."
    ],

    [
      "Как выразить результат исследования в докладе?",
      "В нашей выборке отмечены случаи просторечного употребления.",
      "Теперь все люди говорят неправильно!",
      "Ну, там вообще жесть.",
      "Вывод относится к выборке, а не ко всем носителям языка."
    ],

    [
      "Как написать в официальном отчёте о выполнении задачи?",
      "Участник не выполнил поставленную задачу.",
      "Участник забил на задачу.",
      "С задачкой вообще не вышло.",
      "Для документа выбирают нейтральную лексику без жаргона."
    ],

    // БЛОК 4. ЧИСТОТА И КОРРЕКТНОСТЬ

    [
      "Что избыточно в нейтральном сообщении «В мае месяце пройдёт конкурс»?",
      "Месяце",
      "В мае",
      "Конкурс",
      "Май уже обозначает месяц."
    ],

    [
      "Что можно убрать из чистовой записи «Мы, м-м, нашли ответ»?",
      "М-м",
      "Мы",
      "Ответ",
      "Заполнитель паузы не добавляет содержания."
    ],

    [
      "Как оценить «грусть-тоска» в стилизованной народной песне?",
      "Повтор может усиливать выразительность.",
      "Любой повтор всегда является ошибкой.",
      "Это нарушение управления.",
      "Повтор близких значений может выполнять эстетическую функцию."
    ],

    [
      "Какое выражение нарушает сочетаемость?",
      "Играть значение",
      "Играть роль",
      "Иметь значение",
      "Смешаны сочетания «играть роль» и «иметь значение»."
    ],

    [
      "Если анализатор не нашёл совпадений, значит ли это, что ошибок нет?",
      "Нет, словарь и алгоритм ограничены.",
      "Да, текст полностью грамотный.",
      "Да, если текст официальный.",
      "Отсутствие совпадений не гарантирует отсутствия ошибок."
    ],

    // БЛОК 5. РЕДАКТИРОВАНИЕ

    [
      "Адаптируй для нейтрального отчёта: «В парке было кайфово».",
      "В парке было приятно.",
      "В парке было опасно.",
      "В парке был сплошной кринж.",
      "Нейтральный эквивалент сохраняет положительную оценку."
    ],

    [
      "Исправь: «Команда одержала поражение».",
      "Команда потерпела поражение.",
      "Команда одержала победу.",
      "Команда выиграла матч.",
      "Исправление не должно менять факт поражения."
    ],

    [
      "Выбери лаконичный вариант без потери смысла.",
      "Сформулируйте суть вопроса.",
      "Сформулируйте главную суть вопроса.",
      "Не формулируйте вопрос.",
      "Суть — самое существенное; уточнение «главная» здесь лишнее."
    ],

    [
      "Нужно ли менять «крайнее место у окна» в описании ряда?",
      "Нет, имеется в виду место у края ряда.",
      "Да, слово «крайний» всегда ошибочно.",
      "Да, заменить на «среднее».",
      "Употреблено нормативное пространственное значение."
    ],

    [
      "Преобразуй для письма администрации: «Скиньте адрес организации».",
      "Сообщите, пожалуйста, адрес организации.",
      "Скиньте срочно адресок.",
      "Сообщите расписание мероприятий.",
      "Вежливость и нейтральность сочетаются с сохранением цели."
    ]

  ];

  // ==========================================
  // НАСТРОЙКИ И ХРАНЕНИЕ РЕЗУЛЬТАТОВ
  // ==========================================

  const banks = {pre, post};

  const key = "lingvo.test.v1";

  const esc = s => String(s).replace(
    /[&<>"']/g,
    c => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#39;"
    }[c])
  );

  const signed = n =>
    n > 0 ? "+"+n : String(n);

  let data = [];
  let persistent = true;
  let code = "";
  let mode = "";
  let answers = [];
  let index = 0;
  let selected = -1;

  try {

    const raw = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    if (Array.isArray(raw)) data = raw;

    localStorage.setItem(
      key, JSON.stringify(data)
    );

  } catch(e) {

    persistent = false;

  }

  const find = () =>
    data.find(p => p.code === code);

  function save() {

    try {

      localStorage.setItem(
        key, JSON.stringify(data)
      );

    } catch(e) {

      persistent = false;

    }

  }

  // РАСПРЕДЕЛЕНИЕ ВАРИАНТОВ ОТВЕТА

  function options(m,i) {

    const q = banks[m][i];

    const positions = m === "pre"

      ? [
          1,0,2,2,1,
          0,1,2,0,2,
          1,1,0,2,0,
          2,1,0,1,2,
          0,2,1,0,1
        ]

      : [
          2,1,0,1,2,
          2,0,1,0,1,
          2,0,2,1,0,
          0,2,1,2,0,
          1,2,0,1,2
        ];

    const pos = positions[i];

    const items = [q[2],q[3]];

    items.splice(pos,0,q[1]);

    return {items,pos};

  }

  // ПОДСЧЁТ БАЛЛОВ

  function result(m,a) {

    const scores = groups.map(

      (g,k) => a.slice(k*5,k*5+5)

        .filter(
          (v,j) =>
            v === options(m,k*5+j).pos
        ).length

    );

    return {

      points:scores.reduce((x,y)=>x+y,0),

      max:25,

      scores,

      answers:a.slice(),

      date:new Date().toISOString()

    };

  }

  // ==========================================
  // ДИЗАЙН PEACH & CHERRY
  // ==========================================

  const css = document.createElement("style");

  css.textContent = `

    #ltApp {
      color:#492B39;
      line-height:1.6;
      width:100%;
      text-align:left;
    }

    #ltApp * {
      box-sizing:border-box;
    }

    #ltApp .t-banner {
      background:linear-gradient(
        135deg,#492B39,#9D405A
      );
      color:#FFF8F2;
      padding:30px;
      border-radius:24px;
      position:relative;
      overflow:hidden;
    }

    #ltApp .t-banner h2 {
      font:normal clamp(
        30px,5vw,54px
      ) Georgia;
      color:#FFF8F2;
      margin:12px 0;
      position:relative;
    }

    #ltApp .t-banner p {
      color:#F8D9CF;
      position:relative;
    }

    #ltApp .t-kicker {
      font-size:11px;
      font-weight:bold;
      letter-spacing:1.6px;
    }

    #ltApp .t-panel {
      background:#FFF8F2;
      border:1px solid #EBCDC6;
      border-radius:18px;
      padding:20px;
      margin:15px 0;
      overflow-wrap:anywhere;
    }

    #ltApp .t-paper {
      background:#F5E8D8;
      padding:14px;
      border-radius:12px;
      margin:10px 0;
    }

    #ltApp .t-row {
      display:flex;
      align-items:center;
      gap:10px;
      flex-wrap:wrap;
      margin:10px 0;
    }

    #ltApp .t-grid {
      display:grid;
      grid-template-columns:
        repeat(2,minmax(0,1fr));
      gap:10px;
    }

    #ltApp .t-muted {
      color:#79505D;
      font-size:13px;
    }

    #ltApp .t-btn {
      font:inherit;
      min-height:44px;
      padding:11px 18px;
      border:1px solid #9D405A;
      border-radius:30px;
      background:#9D405A;
      color:white;
      cursor:pointer;
    }

    #ltApp .t-alt {
      color:#9D405A;
      background:#FFF8F2;
    }

    #ltApp button:disabled {
      opacity:.5;
      cursor:default;
    }

    #ltApp .t-field {
      width:100%;
      padding:12px;
      border:1px solid #D9AAA9;
      border-radius:12px;
      background:white;
      color:#492B39;
      font:inherit;
    }

    #ltApp .t-option {
      display:flex;
      gap:10px;
      align-items:flex-start;
      background:white;
      border:1px solid #EBCDC6;
      border-radius:12px;
      padding:13px;
      margin:9px 0;
      cursor:pointer;
    }

    #ltApp .t-option:has(input:checked) {
      background:#F8D9CF;
      border-color:#9D405A;
    }

    #ltApp input[type=radio] {
      accent-color:#9D405A;
      width:18px;
      height:18px;
      flex-shrink:0;
      margin:4px 0 0;
    }

    #ltApp .t-track {
      height:10px;
      border-radius:10px;
      background:#EEDFD8;
      overflow:hidden;
      margin:5px 0 12px;
    }

    #ltApp .t-fill {
      height:100%;
      background:#9D405A;
      border-radius:10px;
    }

    #ltApp .t-number {
      font:normal 38px Georgia;
      color:#9D405A;
      margin:8px 0;
    }

    #ltApp summary {
      color:#9D405A;
      cursor:pointer;
      font-weight:bold;
      margin:10px 0;
    }

    #ltApp textarea {
      min-height:130px;
    }

    #ltApp [hidden] {
      display:none!important;
    }

    @media(max-width:650px) {

      #ltApp .t-grid {
        grid-template-columns:1fr;
      }

      #ltApp .t-panel,
      #ltApp .t-banner {
        padding:16px;
      }

      #ltApp .t-btn {
        width:100%;
      }

    }

  `;

  document.head.append(css);

  // ==========================================
  // ГЛАВНЫЙ ЭКРАН
  // ==========================================

  root.innerHTML = `

    <div id="ltApp">

      <div class="t-banner">

        <span class="t-kicker">

          07 / LINGVO TEST · V1

        </span>

        <h2>Траектория развития.</h2>

        <p>
          Измерь. Исследуй. Сравни результаты.
        </p>

      </div>

      <div id="ltContent"></div>

    </div>

  `;

  const box = root.querySelector("#ltContent");

  box.style.scrollMarginTop = "100px";

  const $ = id =>
    box.querySelector("#"+id);

  const move = () =>
    box.scrollIntoView({block:"start"});

  const warning = () => persistent

    ? ""

    : `<p class="t-muted">

        Локальное сохранение недоступно.
        Результаты останутся только
        до закрытия или обновления страницы.
        Скопируй отчёт.

      </p>`;

  // ==========================================
  // ВВОД КОДА УЧАСТНИКА
  // ==========================================

  function home() {

    box.innerHTML = `

      <div class="t-panel">

        <h3>Диагностический маршрут</h3>

        <p>
          25 заданий до обучения и 25 после.
          В каждом тесте пять блоков
          по пять вопросов.
        </p>

        <div class="t-paper">

          Входной тест →
          работа с лабораторией →
          итоговый тест →
          сравнение.

        </div>

        <label for="ltCode">

          Анонимный код участника

        </label>

        <input class="t-field"
          id="ltCode"
          maxlength="24"
          placeholder="Например, U001">

        <p class="t-muted">

          Используй один код на одном устройстве
          и в одном браузере.
          Не вводи имя.
          Результаты не передаются на сервер.

        </p>

        ${warning()}

        <button type="button"
          class="t-btn"
          id="ltEnter">

          Открыть диагностику

        </button>

        <p id="ltError"
          aria-live="polite"></p>

      </div>

    `;

    $("ltCode").value = code;

    $("ltEnter").onclick = () => {

      const v = $("ltCode")
        .value.trim().toUpperCase();

      if (
        !/^[A-ZА-ЯЁ0-9][A-ZА-ЯЁ0-9_-]{2,23}$/
          .test(v)
      ) {

        $("ltError").textContent =

          "Код: 3–24 символа; начни с буквы или цифры. Допустимы также дефис и подчёркивание.";

        return;

      }

      code = v;

      dashboard();
      move();

    };

  }

  // ==========================================
  // ЛИЧНЫЙ ДИАГНОСТИЧЕСКИЙ МАРШРУТ
  // ==========================================

  function dashboard() {

    const p = find();

    const a = p?.pre;
    const b = p?.post;

    box.innerHTML = `

      <div class="t-panel">

        <span class="t-kicker">

          УЧАСТНИК ${esc(code)}

        </span>

        <h3>
          Твой диагностический маршрут
        </h3>

        <div class="t-grid">

          <div class="t-paper">

            <h3>01. Входной тест</h3>

            <p>

              ${a
                ? "Завершён: "+a.points+"/25"
                : "25 вопросов · 25 баллов"}

            </p>

            <button type="button"
              class="t-btn"
              id="ltPre"
              ${a?"disabled":""}>

              ${a?"Пройден":"Начать"}

            </button>

          </div>

          <div class="t-paper">

            <h3>02. Итоговый тест</h3>

            <p>

              ${b

                ? "Завершён: "+b.points+"/25"

                : a

                  ? "Доступен после обучения"

                  : "Сначала пройди входной тест"}

            </p>

            <button type="button"
              class="t-btn"
              id="ltPost"
              ${!a||b?"disabled":""}>

              ${b?"Пройден":"Начать"}

            </button>

          </div>

        </div>

        <p class="t-muted">

          Итоговый тест проходи после работы
          с обучающими модулями.
          Повторная попытка под тем же кодом
          не заменяет сохранённый результат.

        </p>

        ${warning()}

        <div class="t-row">

          <button type="button"
            class="t-btn t-alt"
            id="ltOther">

            Сменить код

          </button>

          ${a?`

            <button type="button"
              class="t-btn"
              id="ltResults">

              Открыть результаты

            </button>

          `:""}

        </div>

      </div>

    `;

    $("ltPre").onclick =
      () => start("pre");

    $("ltPost").onclick =
      () => start("post");

    $("ltOther").onclick = () => {

      code="";
      home();

    };

    if(a) {

      $("ltResults").onclick = () => {

        showResults();
        move();

      };

    }

  }

  // ==========================================
  // НАЧАЛО ТЕСТИРОВАНИЯ
  // ==========================================

  function start(m) {

    const p = find();

    if (
      p?.[m] ||
      (m==="post"&&!p?.pre)
    ) return;

    mode=m;
    answers=[];
    index=0;

    render();
    move();

  }

  // ==========================================
  // ОТОБРАЖЕНИЕ ВОПРОСОВ
  // ==========================================

  function render() {

    const q = banks[mode][index];

    const {items} = options(mode,index);

    selected=-1;

    box.innerHTML = `

      <div class="t-panel">

        <div class="t-row">

          <b>

            ${mode==="pre"
              ?"Входная"
              :"Итоговая"}

            диагностика

          </b>

          <span>

            Вопрос ${index+1}/25

          </span>

        </div>

        <div class="t-track">

          <div class="t-fill"
            style="width:${index*4}%">
          </div>

        </div>

        <span class="t-kicker">

          БЛОК ${Math.floor(index/5)+1}/5

          · ${esc(groups[Math.floor(index/5)])}

        </span>

        <h3>${esc(q[0])}</h3>

        ${items.map((v,i)=>`

          <label class="t-option">

            <input type="radio"
              name="ltAnswer"
              value="${i}">

            <span>${esc(v)}</span>

          </label>

        `).join("")}

        <div class="t-row">

          <button type="button"
            class="t-btn"
            id="ltNext"
            disabled>

            ${index===24

              ?"Завершить тест"

              :"Следующий вопрос →"}

          </button>

          <button type="button"
            class="t-btn t-alt"
            id="ltQuit">

            Выйти

          </button>

        </div>

        <p class="t-muted">

          Один ответ на вопрос.
          Правильные ответы откроются
          после обеих диагностик.
          Не обновляй страницу
          до завершения теста.

        </p>

      </div>

    `;

    box.querySelectorAll(
      '[name="ltAnswer"]'
    ).forEach(r=>{

      r.onchange = () => {

        selected=Number(r.value);

        $("ltNext").disabled=false;

      };

    });

    $("ltQuit").onclick = () => {

      if(confirm(

        "Незавершённые ответы будут потеряны. Выйти?"

      )) dashboard();

    };

    $("ltNext").onclick = () => {

      if(selected<0)return;

      $("ltNext").disabled=true;

      answers.push(selected);

      index++;

      if(index<25){

        render();
        move();

        return;

      }

      let p = find();

      if(!p){

        p={code};

        data.push(p);

      }

      if(!p[mode]) {

        p[mode]=result(mode,answers);

      }

      save();

      showResults();
      move();

    };

  }

  // ==========================================
  // СРАВНИТЕЛЬНАЯ ДИАГРАММА
  // ==========================================

  function bar(n,color){

    return `

      <div class="t-track">

        <div class="t-fill"
          style="
            width:${n*20}%;
            background:${color}
          ">
        </div>

      </div>

    `;

  }

  // ==========================================
  // РЕЗУЛЬТАТЫ ДИАГНОСТИКИ
  // ==========================================

  function showResults(){

    const p = find();

    const a = p?.pre;
    const b = p?.post;

    if(!a){

      dashboard();

      return;

    }

    const diff = b
      ? b.points-a.points : 0;

    const weak = (b||a).scores;

    const recommendation =

      weak.every(n=>n===5)

      ? "Все задания этого комплекта выполнены верно."

      : "Рекомендуется повторить направления: "+

        groups.filter(

          (g,i)=>weak[i]===Math.min(...weak)

        ).join(", ")+ ".";

    const rows = groups.map((g,i)=>`

      <div class="t-paper">

        <b>${esc(g)}</b>

        <p>До: ${a.scores[i]}/5</p>

        ${bar(a.scores[i],"#D9AAA9")}

        ${b?`

          <p>

            После: ${b.scores[i]}/5

            · изменение:

            ${signed(b.scores[i]-a.scores[i])}

          </p>

          ${bar(b.scores[i],"#9D405A")}

        `:""}

      </div>

    `).join("");

    box.innerHTML = `

      <div class="t-panel">

        <span class="t-kicker">

          DIAGNOSTIC REPORT · ${esc(code)}

        </span>

        <h3>Твой результат</h3>

        <div class="t-grid">

          <div class="t-paper">

            До обучения

            <div class="t-number">

              ${a.points}/25

            </div>

            ${a.points*4}%

          </div>

          <div class="t-paper">

            После обучения

            <div class="t-number">

              ${b?b.points+"/25":"—"}

            </div>

            ${b

              ? b.points*4+"%"

              : "Ожидается итоговый тест"}

          </div>

        </div>

        ${b?`

          <h3>

            Динамика: ${signed(diff)} балл.

            (${signed(diff*4)} п. п.)

          </h3>

        `:`

          <p>

            Подробный разбор откроется
            после итоговой диагностики.

          </p>

        `}

        <h3>

          Профиль по пяти направлениям

        </h3>

        ${rows}

        <p>${esc(recommendation)}</p>

        <p class="t-muted">

          Авторские учебные тесты,
          не стандартизированная методика.
          Результаты описывают выполнение
          данных заданий.
          Изменение баллов не доказывает
          причинный эффект платформы.

        </p>

        ${warning()}

        <div class="t-row">

          <button type="button"
            class="t-btn"
            id="ltCopy">

            Копировать отчёт

          </button>

          <button type="button"
            class="t-btn t-alt"
            id="ltCSV">

            Скачать CSV

          </button>

          <button type="button"
            class="t-btn t-alt"
            id="ltPrint">

            Версия для печати

          </button>

          <button type="button"
            class="t-btn t-alt"
            id="ltBack">

            К маршруту

          </button>

        </div>

        <textarea class="t-field"
          id="ltReport"
          readonly hidden>
        </textarea>

        ${b?`

          <details>

            <summary>

              Разбор 50 заданий

            </summary>

            ${["pre","post"].map(m=>`

              <h3>

                ${m==="pre"

                  ?"Входной тест"

                  :"Итоговый тест"}

              </h3>

              ${banks[m].map((q,i)=>`

                <p>

                  <b>

                    ${i+1}. ${esc(q[0])}

                  </b>

                  <br>

                  Ответ:

                  ${esc(
                    options(m,i)
                      .items[p[m].answers[i]]
                  )}

                  <br>

                  Образец: ${esc(q[1])}

                  <br>

                  ${esc(q[4])}

                </p>

              `).join("")}

            `).join("")}

          </details>

        `:""}

      </div>

    `;

    // ==========================================
    // ИНДИВИДУАЛЬНЫЙ ОТЧЁТ
    // ==========================================

    const report = [

      "LINGVO TEST — диагностический отчёт",

      "Код: "+code,

      "До: "+a.points+"/25 ("+a.points*4+"%)",

      "После: "+(

        b

        ? b.points+"/25 ("+b.points*4+"%)"

        : "не пройден"

      ),

      b

      ? "Динамика: "+signed(diff)+
        " балл.; "+signed(diff*4)+" п. п."

      : "",

      ...groups.map(

        (g,i)=>g+": "+a.scores[i]+"/5"+

          (b?" → "+b.scores[i]+"/5":"")

      ),

      recommendation,

      "Дата входной диагностики: "+a.date,

      "Дата итоговой: "+(b?b.date:"—"),

      "Авторские тесты; результат не является стандартизированной оценкой."

    ].filter(Boolean).join("\n");

    // КОПИРОВАНИЕ ОТЧЁТА

    $("ltCopy").onclick=async()=>{

      try{

        await navigator.clipboard
          .writeText(report);

        if($("ltCopy")) {

          $("ltCopy").textContent=

            "Скопировано ✓";

        }

      }catch(e){

        const f=$("ltReport");

        if(f){

          f.hidden=false;
          f.value=report;
          f.select();

        }

      }

    };

    // ==========================================
    // ЭКСПОРТ РЕЗУЛЬТАТОВ В CSV
    // ==========================================

    $("ltCSV").onclick=()=>{

      const csv=[

        [

          "Код",

          "До /25",

          "После /25",

          "Изменение баллов",

          "Изменение п.п.",

          ...groups.flatMap(

            g=>[
              g+" до /5",
              g+" после /5"
            ]

          )

        ],

        [

          code,

          a.points,

          b?b.points:"",

          b?diff:"",

          b?diff*4:"",

          ...a.scores.flatMap(

            (v,i)=>[v,b?b.scores[i]:""]

          )

        ]

      ].map(

        r=>r.map(

          v=>'"'+String(v)
            .replace(/"/g,'""')+'"'

        ).join(";")

      ).join("\r\n");

      const url=URL.createObjectURL(

        new Blob(

          ["\uFEFF"+csv],

          {type:"text/csv;charset=utf-8"}

        )

      );

      const link=document.createElement("a");

      link.href=url;

      link.download=

        "lingvo-test-"+code+".csv";

      document.body.append(link);

      link.click();
      link.remove();

      setTimeout(

        ()=>URL.revokeObjectURL(url),

        1000

      );

    };

    // ==========================================
    // ПЕЧАТЬ И СОХРАНЕНИЕ В PDF
    // ==========================================

    $("ltPrint").onclick=()=>{

      const w=window.open("","_blank");

      if(!w){

        const f=$("ltReport");

        f.hidden=false;
        f.value=report;
        f.select();

        return;

      }

      w.opener=null;

      w.document.title=

        "LINGVO TEST — отчёт";

      const s=

        w.document.createElement("style");

      s.textContent=`

        body {
          font:14px/1.6 Arial;
          margin:30px;
        }

        pre {
          white-space:pre-wrap;
          overflow-wrap:anywhere;
          font:inherit;
        }

        @media print {
          button {
            display:none;
          }
        }

      `;

      w.document.head.append(s);

      const p=

        w.document.createElement("pre");

      p.textContent=report;

      const btn=

        w.document.createElement("button");

      btn.textContent=

        "Печать / сохранить PDF";

      btn.onclick=()=>w.print();

      w.document.body.append(btn,p);

    };

    $("ltBack").onclick=()=>{

      dashboard();
      move();

    };

  }

  // ==========================================
  // ПОДКЛЮЧЕНИЕ К КАРТОЧКЕ МОДУЛЯ
  // ==========================================

  const card=[

    ...document.querySelectorAll(

      "article,.module,.tile"

    )

  ].find(el=>

    /LINGVO\s*TEST|входная и итоговая диагностика/i

      .test(el.textContent)

    && !root.contains(el)

    && !el.contains(root)

  );

  if(card){

    card.querySelectorAll("*")

      .forEach(el=>{

        if(

          !el.children.length

          && /^в разработке$/i
            .test(el.textContent.trim())

        ){

          el.textContent="Доступно";

        }

      });

    if(card.tagName==="A"){

      card.href="#"+root.id;

    }else{

      const link=

        document.createElement("a");

      link.href="#"+root.id;

      link.textContent=

        "Открыть лабораторию →";

      link.style.cssText=`

        display:inline-block;

        margin-top:12px;

        padding:10px 18px;

        background:#9D405A;

        color:white;

        border-radius:30px;

        text-decoration:none;

      `;

      card.append(link);

    }

  }

  // ЗАПУСК МОДУЛЯ

  home();

})();

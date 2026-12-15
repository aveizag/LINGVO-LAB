
(() => {
  "use strict";

  if (document.getElementById("lcApp")) return;

  // ==========================================
  // LINGVO COURT
  // Суд над словом — 15 судебных дел
  // ==========================================

  const existing = document.getElementById("court");

  const root = existing?.tagName === "SECTION"
    ? existing
    : document.createElement("section");

  if (!root.isConnected) {
    root.id = existing ? "court-lab" : "court";
    root.className = "section panel";

    const scan = document.getElementById("scan");

    if (scan) {
      scan.after(root);
    } else {
      (document.querySelector("main") ||
        document.body).append(root);
    }
  }

  // СЛОВАРНЫЕ И СПРАВОЧНЫЕ ИСТОЧНИКИ

  const dictionary = word =>
    "https://gramota.ru/poisk?mode=slovari&query=" +
    encodeURIComponent(word);

  const reference = word =>
    "https://gramota.ru/poisk?mode=spravka&query=" +
    encodeURIComponent(word);

  const sources = {
    coffee: "https://gramota.ru/spravka/vopros/315859",
    their: dictionary("ихний"),
    last: "https://gramota.ru/spravka/vopros/289064",
    edge: dictionary("крайний"),
    clothes: reference("одеть надеть"),
    cringe: "https://gramota.ru/journal/monologi/krinzh-ili-ne-krinzh-lingvisticheskiy-vzglyad-na-chuvstvo-nelovkosti-v-kommunikatsii",
    tail: dictionary("хвост"),
    payment: reference("оплатить проезд"),
    order: reference("согласно приказу"),
    biography: dictionary("автобиография"),
    pleonasm: dictionary("плеоназм"),
    introductory: "https://gramota.ru/biblioteka/spravochniki/pravila-russkoy-orfografii-i-punktuatsii/znaki-prepinaniya-pri-vvodnykh-slovakh-sochetaniyakh-slov-i-predlozheniyakh"
  };

  // ==========================================
  // АРХИВ СУДЕБНЫХ ДЕЛ
  // ==========================================

  const cases = [

    // ДЕЛО № 01

    {
      word: "Вкусное кофе",
      type: "Вариативность морфологической нормы",
      context: "Дружеский разговор в кафе",
      phrase: "Попробуй, здесь очень вкусное кофе!",

      prosecution:
        "Строгая литературная норма предполагает употребление существительного «кофе» в мужском роде.",

      defense:
        "В неофициальной разговорной речи допускается употребление среднего рода.",

      evidence:
        "Современные нормативные словари преимущественно разграничивают мужской род как нейтральный вариант и средний род как разговорный.",

      source: sources.coffee,

      correct: 1,

      explanation:
        "В дружеском разговоре средний род слова «кофе» допустим. Однако в нейтральной и официальной речи предпочтительным остаётся мужской род.",

      edit:
        "Нейтральный вариант: «Попробуй, здесь очень вкусный кофе!»"
    },

    // ДЕЛО № 02

    {
      word: "Вкусное кофе",
      type: "Стилистическая уместность",
      context: "Официальная презентация продукции",
      phrase: "Наша компания предлагает ароматное и вкусное кофе.",

      prosecution:
        "Официальная презентация предполагает соблюдение нейтральной литературной нормы.",

      defense:
        "Средний род существительного «кофе» встречается в повседневном общении.",

      evidence:
        "Допустимый разговорный вариант не является стилистически нейтральным во всех ситуациях общения.",

      source: sources.coffee,

      correct: 2,

      explanation:
        "В официальном выступлении рекомендуется использовать мужской род. Допустимость формы в разговорной речи не означает её уместности в любом функциональном стиле.",

      edit:
        "Наша компания предлагает ароматный и вкусный кофе."
    },

    // ДЕЛО № 03

    {
      word: "Ихний проект",
      type: "Просторечие",
      context: "Публичная презентация проекта",
      phrase: "Ихний проект посвящён охране природы.",

      prosecution:
        "Притяжательная форма «ихний» не соответствует литературной норме.",

      defense:
        "Эта форма встречается в бытовой речи и понятна слушателям.",

      evidence:
        "Нормативной притяжательной формой является «их». Форма «ихний» относится к просторечию.",

      source: sources.their,

      correct: 2,

      explanation:
        "Распространённость просторечной формы не делает её литературной. В публичной презентации проекта следует употреблять нормативный вариант.",

      edit:
        "Их проект посвящён охране природы."
    },

    // ДЕЛО № 04

    {
      word: "Ихний дом",
      type: "Художественная стилизация",
      context: "Реплика персонажа рассказа",
      phrase: "Да вон же ихний дом, за деревьями!",

      prosecution:
        "Слово «ихний» является просторечной ненормативной формой.",

      defense:
        "Автор намеренно использует просторечие для передачи речевых особенностей персонажа.",

      evidence:
        "Просторечная форма обладает сниженной стилистической окраской. В художественном произведении такая окраска может использоваться для характеристики героя.",

      source: sources.their,

      correct: 1,

      explanation:
        "Ненормативная форма может быть художественно мотивированной. Здесь она характеризует речь персонажа. Это не означает, что сама форма становится литературной.",

      edit:
        "В реплике персонажа исправление необязательно. В нейтральном повествовании: «их дом»."
    },

    // ДЕЛО № 05

    {
      word: "Крайний вопрос",
      type: "Лексическая норма",
      context: "Официальное завершение доклада",
      phrase: "Это крайний на сегодня вопрос.",

      prosecution:
        "В данной ситуации необходимо обозначить завершение последовательности вопросов.",

      defense:
        "Некоторые говорящие избегают слова «последний» из-за связанных с ним суеверий.",

      evidence:
        "Употребление слова «крайний» вместо «последний» в таком контексте не соответствует нейтральной литературной норме.",

      source: sources.last,

      correct: 2,

      explanation:
        "Для обозначения завершающего вопроса следует употреблять слово «последний». Речевые суеверия не изменяют нормативное значение слова.",

      edit:
        "Это последний на сегодня вопрос."
    },

    // ДЕЛО № 06

    {
      word: "Крайний дом",
      type: "Многозначность слова",
      context: "Нейтральное описание местности",
      phrase: "Крайний дом на улице стоял возле реки.",

      prosecution:
        "Слово «крайний» иногда неоправданно употребляют вместо слова «последний».",

      defense:
        "В данном предложении обозначается пространственное расположение дома.",

      evidence:
        "Одно из нормативных значений слова «крайний» связано с расположением предмета у края.",

      source: sources.edge,

      correct: 0,

      explanation:
        "Слово употреблено в нормативном пространственном значении. Нарушения лексической нормы нет.",

      edit:
        "Исправление не требуется."
    },

    // ДЕЛО № 07

    {
      word: "Одеть пальто",
      type: "Паронимия и лексическая сочетаемость",
      context: "Нейтральный письменный рассказ",
      phrase: "Перед выходом я решил одеть пальто.",

      prosecution:
        "Глаголы «одеть» и «надеть» различаются лексической сочетаемостью.",

      defense:
        "Подобное употребление встречается в повседневной речи, а смысл предложения понятен.",

      evidence:
        "Глагол «надеть» употребляется по отношению к предмету одежды, а «одеть» — по отношению к тому, кого одевают.",

      source: sources.clothes,

      correct: 2,

      explanation:
        "В данном предложении речь идёт о предмете одежды. Поэтому необходимо употребить глагол «надеть».",

      edit:
        "Перед выходом я решил надеть пальто."
    },

    // ДЕЛО № 08

    {
      word: "Одеть ребёнка",
      type: "Лексическая сочетаемость",
      context: "Нейтральное повествование",
      phrase: "Мама помогла одеть ребёнка перед прогулкой.",

      prosecution:
        "Глаголы «одеть» и «надеть» часто смешиваются в речи.",

      defense:
        "В данном предложении действие направлено на человека, а не на предмет одежды.",

      evidence:
        "Глагол «одеть» нормативно сочетается с обозначением человека, которого одевают.",

      source: sources.clothes,

      correct: 0,

      explanation:
        "Сочетание «одеть ребёнка» соответствует литературной норме. Оснований для замены глагола нет.",

      edit:
        "Исправление не требуется."
    },

    // ДЕЛО № 09

    {
      word: "Это просто кринж!",
      type: "Молодёжный сленг",
      context: "Дружеская переписка",
      phrase: "Ты видел этот неловкий ролик? Это просто кринж!",

      prosecution:
        "Слово имеет выраженную сленговую окраску и подходит не для всех ситуаций общения.",

      defense:
        "Собеседники понимают значение слова. Оно эмоционально передаёт чувство неловкости.",

      evidence:
        "Слово «кринж» обозначает переживание стыда или неловкости, а также поведение или ситуацию, которые вызывают это переживание.",

      source: sources.cringe,

      correct: 1,

      explanation:
        "В дружеской переписке сленговая единица выполняет эмоционально-экспрессивную функцию. Заимствование и стилистическая маркированность сами по себе не являются речевой ошибкой.",

      edit:
        "Нейтральный вариант: «Это вызывает чувство неловкости!»"
    },

    // ДЕЛО № 10

    {
      word: "У студента два хвоста",
      type: "Студенческий жаргон",
      context: "Официальный отчёт об успеваемости",
      phrase: "По итогам семестра у студента осталось два хвоста.",

      prosecution:
        "Слово «хвост» в данном значении имеет сниженную окраску и не соответствует официально-деловому стилю.",

      defense:
        "Значение слова известно студентам и преподавателям.",

      evidence:
        "В студенческой речи слово «хвост» может обозначать несданный экзамен или зачёт. Понятность выражения не гарантирует его стилистической нейтральности.",

      source: sources.tail,

      correct: 2,

      explanation:
        "В официальном отчёте рекомендуется использовать точную и нейтральную терминологию. Студенческий жаргон уместен преимущественно в неофициальном общении.",

      edit:
        "По итогам семестра у студента осталось две академические задолженности."
    },

    // ДЕЛО № 11

    {
      word: "Оплатить за проезд",
      type: "Синтаксическое управление",
      context: "Объявление в общественном транспорте",
      phrase: "Уважаемые пассажиры, не забудьте оплатить за проезд.",

      prosecution:
        "Нарушена норма глагольного управления. Предлог «за» в данной конструкции лишний.",

      defense:
        "Выражение распространено в повседневной речи и понятно пассажирам.",

      evidence:
        "Глагол «оплатить» требует прямого дополнения. Глагол «заплатить» допускает конструкцию с предлогом «за».",

      source: sources.payment,

      correct: 2,

      explanation:
        "Произошло смешение двух моделей управления: «оплатить проезд» и «заплатить за проезд». Распространённость конструкции не отменяет литературную норму.",

      edit:
        "Уважаемые пассажиры, не забудьте оплатить проезд."
    },

    // ДЕЛО № 12

    {
      word: "Согласно приказа",
      type: "Падежное управление",
      context: "Официальный документ",
      phrase: "Согласно приказа директора рабочая встреча начнётся в девять часов.",

      prosecution:
        "После предлога «согласно» неправильно употреблён родительный падеж.",

      defense:
        "Такая конструкция иногда встречается в деловой переписке.",

      evidence:
        "В современном русском литературном языке предлог «согласно» требует дательного падежа.",

      source: sources.order,

      correct: 2,

      explanation:
        "Официальный характер высказывания не оправдывает нарушения грамматической нормы. Необходимо употребить существительное в дательном падеже.",

      edit:
        "Согласно приказу директора рабочая встреча начнётся в девять часов."
    },

    // ДЕЛО № 13

    {
      word: "Своя автобиография",
      type: "Плеоназм и речевая экономия",
      context: "Лаконичный письменный отчёт",
      phrase: "Каждый участник написал свою автобиографию.",

      prosecution:
        "Слово «автобиография» уже содержит значение описания собственной жизни.",

      defense:
        "Притяжательное местоимение может выполнять функцию смыслового уточнения или противопоставления.",

      evidence:
        "Плеоназм связан с дублированием компонентов значения. Однако не всякая смысловая избыточность является безусловной ошибкой.",

      source: sources.biography,

      correct: 2,

      explanation:
        "Для краткого отчёта рекомендуется исключить местоимение, поскольку дополнительного смыслового противопоставления нет. Это рекомендация по речевой экономии, а не запрет на сочетание во всех контекстах.",

      edit:
        "Каждый участник написал автобиографию."
    },

    // ДЕЛО № 14

    {
      word: "Путь-дорога",
      type: "Художественная выразительность",
      context: "Русская народная сказка",
      phrase: "Отправился добрый молодец в дальний путь-дорогу.",

      prosecution:
        "Слова «путь» и «дорога» семантически близки, поэтому возникает смысловая избыточность.",

      defense:
        "Сочетание характерно для фольклорной речи и создаёт особый ритм повествования.",

      evidence:
        "В художественной речи смысловые повторы могут выполнять эстетическую и эмоционально-выразительную функции.",

      source: sources.pleonasm,

      correct: 1,

      explanation:
        "В данном случае избыточность стилистически мотивирована. Сочетание выступает средством художественной выразительности и передаёт фольклорный колорит.",

      edit:
        "В народной сказке исправление не требуется. Нейтральный вариант: «Отправился в дальний путь»."
    },

    // ДЕЛО № 15

    {
      word: "Короче говоря",
      type: "Вводные конструкции и речевые функции",
      context: "Неформальное объяснение коллеге",
      phrase: "Мы изучили несколько источников и сравнили результаты. Короче говоря, первоначальная гипотеза подтвердилась.",

      prosecution:
        "Выражение «короче говоря» может восприниматься как речевая привычка или слово-паразит.",

      defense:
        "В данном случае сочетание обозначает переход от подробного объяснения к краткому выводу.",

      evidence:
        "Сочетание «короче говоря» относится к вводным конструкциям, характеризующим способ выражения мысли.",

      source: sources.introductory,

      correct: 0,

      explanation:
        "В данном контексте вводное сочетание употреблено нормативно и выполняет коммуникативную функцию. Его нельзя считать словом-паразитом только на основании формы.",

      edit:
        "Исправление не требуется. Для строгого научного доклада возможен вариант: «Таким образом, первоначальная гипотеза подтвердилась»."
    }

  ];

  const verdicts = [
    "Употреблено нормативно и уместно; специального стилистического оправдания не требуется",
    "Стилистически маркировано или ненормативно, но оправдано контекстом",
    "В данном контексте требуется или рекомендуется исправление"
  ];

  const esc = s => String(s).replace(
    /[&<>"']/g,
    c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c])
  );

  let current = 0;
  let answers = [];

  // ==========================================
  // ДИЗАЙН PEACH & CHERRY
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `

    #lcApp {
      color: #492B39;
      text-align: left;
      line-height: 1.6;
      width: 100%;
      box-sizing: border-box;
    }

    #lcApp * {
      box-sizing: border-box;
    }

    #lcApp .lc-banner {
      background: linear-gradient(
        135deg,#492B39,#794052
      );
      color: #FFF8F2;
      padding: 35px;
      border-radius: 24px;
      position: relative;
      overflow: hidden;
      margin-bottom: 24px;
    }

    #lcApp .lc-banner h2 {
      color: #FFF8F2;
      font-family: Georgia,serif;
      font-size: clamp(30px,5vw,56px);
      margin: 14px 0;
      position: relative;
      z-index: 1;
    }

    #lcApp .lc-banner p {
      color: #F8D9CF;
      position: relative;
      z-index: 1;
    }

    #lcApp .lc-art {
      position: absolute;
      right: 18px;
      bottom: 0;
      width: 170px;
      opacity: .23;
      pointer-events: none;
    }

    #lcApp .lc-kicker {
      font-size: 11px;
      letter-spacing: 2px;
      font-weight: 700;
    }

    #lcApp .lc-panel {
      padding: 22px;
      border-radius: 18px;
      background: #FFF8F2;
      border: 1px solid #EBCDC6;
      margin: 16px 0;
      overflow-wrap: anywhere;
    }

    #lcApp .lc-word {
      font: normal clamp(
        26px,4vw,40px
      ) Georgia;
      color: #492B39;
      margin: 10px 0;
    }

    #lcApp .lc-grid {
      display: grid;
      grid-template-columns:
        repeat(2,minmax(0,1fr));
      gap: 14px;
    }

    #lcApp .lc-archive {
      display: grid;
      grid-template-columns:
        repeat(3,minmax(0,1fr));
      gap: 10px;
      margin-top: 15px;
    }

    #lcApp .lc-file {
      padding: 15px;
      border-radius: 12px;
      background: #F5E8D8;
      overflow-wrap: anywhere;
    }

    #lcApp .lc-file strong {
      color: #9D405A;
      font-size: 12px;
    }

    #lcApp .lc-side {
      padding: 20px;
      border-radius: 18px;
    }

    #lcApp .lc-muted {
      color: #79505D;
      font-size: 13px;
    }

    #lcApp .lc-button {
      border: 0;
      background: #9D405A;
      color: #FFFFFF;
      border-radius: 30px;
      padding: 12px 22px;
      font: inherit;
      cursor: pointer;
      min-height: 44px;
      transition: transform .2s;
    }

    #lcApp .lc-button:active {
      transform: scale(.96);
    }

    #lcApp .lc-button:disabled {
      opacity: .45;
      cursor: not-allowed;
    }

    #lcApp .lc-alt {
      background: #FFF8F2;
      color: #9D405A;
      border: 1px solid #D9AAA9;
    }

    #lcApp .lc-option {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      background: #FFFFFF;
      border: 1px solid #EBCDC6;
      border-radius: 14px;
      padding: 14px;
      margin: 8px 0;
      cursor: pointer;
    }

    #lcApp .lc-option:has(input:checked) {
      border-color: #9D405A;
      background: #F8D9CF;
    }

    #lcApp input[type=radio] {
      accent-color: #9D405A;
      width: 18px;
      height: 18px;
      margin-top: 4px;
      flex-shrink: 0;
    }

    #lcApp textarea {
      width: 100%;
      min-height: 95px;
      background: #FFFFFF;
      border: 1px solid #D9AAA9;
      border-radius: 12px;
      padding: 12px;
      font: inherit;
      color: #492B39;
    }

    #lcApp .lc-track {
      height: 8px;
      border-radius: 10px;
      background: #EEDFD8;
      overflow: hidden;
      margin: 10px 0 20px;
    }

    #lcApp .lc-fill {
      height: 100%;
      background: #9D405A;
      transition: width .4s ease;
    }

    #lcApp .lc-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    #lcApp .lc-seal {
      display: inline-block;
      border: 3px double #9D405A;
      border-radius: 8px;
      color: #9D405A;
      padding: 9px 17px;
      font-size: 13px;
      font-weight: bold;
      letter-spacing: 1px;
      animation: lcStamp .35s ease both;
    }

    @keyframes lcStamp {
      from {
        opacity: 0;
        transform: scale(1.4) rotate(-12deg);
      }
      to {
        opacity: 1;
        transform: scale(1) rotate(-3deg);
      }
    }

    #lcApp a {
      color: #9D405A;
      text-decoration: underline;
    }

    #lcApp summary {
      cursor: pointer;
      font-weight: bold;
      color: #9D405A;
    }

    #lcApp blockquote {
      border-left: 3px solid #9D405A;
      margin: 16px 0;
      padding: 12px 18px;
      background: #FFF8F2;
      border-radius: 0 10px 10px 0;
    }

    #lcApp .lc-appear {
      animation: lcAppear .35s ease both;
    }

    @keyframes lcAppear {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    #lcApp [hidden] {
      display: none !important;
    }

    @media(max-width:650px) {

      #lcApp .lc-grid {
        grid-template-columns: 1fr;
      }

      #lcApp .lc-archive {
        grid-template-columns:
          repeat(2,minmax(0,1fr));
      }

      #lcApp .lc-panel,
      #lcApp .lc-banner {
        padding: 17px;
      }

      #lcApp .lc-button {
        width: 100%;
      }

    }

    @media(max-width:380px) {
      #lcApp .lc-archive {
        grid-template-columns: 1fr;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #lcApp * {
        animation: none !important;
        transition: none !important;
      }
    }

    #lcPrintSheet {
      display: none;
    }

    @media print {

      body > :not(#lcPrintSheet) {
        display: none !important;
      }

      #lcPrintSheet {
        display: block !important;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        background: white;
        color: black;
        font: 12pt/1.5 Arial,sans-serif;
      }

    }

  `;

  document.head.append(style);

  root.style.scrollMarginTop = "100px";

  // ==========================================
  // ГЛАВНЫЙ ЭКРАН
  // ==========================================

  root.innerHTML = `

    <div id="lcApp">

      <div class="lc-banner">

        <span class="lc-kicker">
          04 / LINGVO COURT
        </span>

        <h2>Суд над словом.</h2>

        <p>
          Не спеши обвинять.
          Исследуй. Доказывай.
          Выноси вердикт.
        </p>

        <svg class="lc-art"
          viewBox="0 0 150 160"
          aria-hidden="true">

          <g fill="none"
            stroke="#F8D9CF"
            stroke-width="3"
            stroke-linecap="round">

            <circle cx="75" cy="75"
              r="70" opacity=".5"/>

            <path d="M75 15 V135
              M45 140 H105
              M25 55 H125
              M75 25 L25 55
              M75 25 L125 55
              M25 55 L5 100 H45 Z
              M125 55 L105 100 H145 Z"/>

            <circle cx="75" cy="15"
              r="5" fill="#F8D9CF"/>

          </g>

        </svg>

      </div>

      <div id="lcContent"></div>

    </div>

  `;

  const content = root.querySelector("#lcContent");

  content.style.scrollMarginTop = "100px";

  const score = () => answers.filter(
    a => a.choice === a.correct
  ).length;

  const number = i =>
    String(i + 1).padStart(2,"0");

  function scrollToCase() {

    content.scrollIntoView({

      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth",

      block: "start"

    });

  }

  // ==========================================
  // СУДЕБНЫЙ АРХИВ
  // ==========================================

  function home() {

    content.innerHTML = `

      <div class="lc-panel lc-appear">

        <span class="lc-kicker">
          THE LANGUAGE COURT
        </span>

        <h3 class="lc-word">
          Добро пожаловать, эксперт.
        </h3>

        <p>
          Перед тобой пятнадцать речевых дел.
          Каждое из них связано с языковой нормой,
          культурой речи или стилистической
          уместностью.
        </p>

        <p>
          Изучи аргументы обвинения и защиты,
          ознакомься со словарными доказательствами
          и вынеси обоснованный вердикт.
        </p>

        <div class="lc-archive">

          <div class="lc-file">
            <strong>СУДЕБНЫЕ ДЕЛА</strong>
            <h3>15</h3>
          </div>

          <div class="lc-file">
            <strong>АРГУМЕНТЫ СТОРОН</strong>
            <h3>30</h3>
          </div>

          <div class="lc-file">
            <strong>МАКСИМАЛЬНЫЙ БАЛЛ</strong>
            <h3>15</h3>
          </div>

        </div>

        <p class="lc-muted">
          За каждый верный выбор начисляется
          1 балл. Письменное обоснование
          сохраняется в протоколе и предназначено
          для самоанализа и проверки преподавателем.
        </p>

        <button type="button"
          class="lc-button" id="lcStart">

          Открыть судебный архив ✦

        </button>

      </div>

      <div class="lc-panel">

        <h3>Архив судебных дел</h3>

        <div class="lc-archive">

          ${cases.map((c,i) => `

            <div class="lc-file">

              <strong>CASE № ${number(i)}</strong>

              <p><b>${esc(c.word)}</b></p>

              <span class="lc-muted">
                ${esc(c.type)}
              </span>

            </div>

          `).join("")}

        </div>

      </div>

    `;

    content.querySelector("#lcStart")
      .onclick = () => {

        current = 0;
        answers = [];

        renderCase();
        scrollToCase();

      };

  }

  // ==========================================
  // КАРТОЧКА СУДЕБНОГО ДЕЛА
  // ==========================================

  function renderCase() {

    const c = cases[current];

    content.innerHTML = `

      <div class="lc-appear">

        <div class="lc-row">

          <b>
            Дело ${current + 1}
            из ${cases.length}
          </b>

          <span>Баллы: ${score()}</span>

        </div>

        <div class="lc-track">

          <div class="lc-fill"
            style="width:${answers.length /
              cases.length * 100}%">
          </div>

        </div>

        <div class="lc-panel"
          style="background:#F5E8D8">

          <span class="lc-kicker">
            CASE № ${number(current)}
          </span>

          <h3 class="lc-word">
            «${esc(c.word)}»
          </h3>

          <p class="lc-muted">
            ${esc(c.type)}
          </p>

          <p>
            <b>Ситуация общения:</b>
            ${esc(c.context)}
          </p>

          <blockquote>
            ${esc(c.phrase)}
          </blockquote>

        </div>

        <div class="lc-grid">

          <div class="lc-side"
            style="background:#F8D9CF">

            <span class="lc-kicker">
              СТОРОНА 01
            </span>

            <h3>Обвинение</h3>

            <p>${esc(c.prosecution)}</p>

          </div>

          <div class="lc-side"
            style="background:#F5E8D8">

            <span class="lc-kicker">
              СТОРОНА 02
            </span>

            <h3>Защита</h3>

            <p>${esc(c.defense)}</p>

          </div>

        </div>

        <div class="lc-panel">

          <details>

            <summary>
              Открыть словарное доказательство
            </summary>

            <p>${esc(c.evidence)}</p>

            <a href="${esc(c.source)}"
              target="_blank"
              rel="noopener noreferrer">

              Изучить словарь или справочный
              источник ↗

            </a>

          </details>

        </div>

        <div class="lc-panel">

          <h3>Твой вердикт</h3>

          ${verdicts.map((v,i) => `

            <label class="lc-option">

              <input type="radio"
                name="lcVerdict"
                value="${i}">

              <span>${esc(v)}</span>

            </label>

          `).join("")}

          <label for="lcReason">
            <b>Обоснование решения</b>
          </label>

          <textarea id="lcReason"
            maxlength="1000"
            placeholder="Объясни, какую роль играют языковая норма и контекст..."></textarea>

          <p class="lc-muted">
            Обоснование желательно,
            но не оценивается автоматически.
          </p>

          <button type="button"
            id="lcSubmit"
            class="lc-button"
            disabled>

            Вынести вердикт

          </button>

        </div>

        <div id="lcFeedback"
          aria-live="polite"></div>

      </div>

    `;

    const submit =
      content.querySelector("#lcSubmit");

    const radios =
      content.querySelectorAll(
        'input[name="lcVerdict"]'
      );

    radios.forEach(r => {

      r.onchange = () => {
        submit.disabled = false;
      };

    });

    submit.onclick = () => {

      const selected = content.querySelector(
        'input[name="lcVerdict"]:checked'
      );

      if (!selected || submit.disabled) return;

      const choice = Number(selected.value);

      const reason = content
        .querySelector("#lcReason")
        .value.trim();

      answers.push({

        index: current,
        choice,
        correct: c.correct,
        reason

      });

      submit.disabled = true;

      radios.forEach(r => {
        r.disabled = true;
      });

      content.querySelector("#lcReason")
        .readOnly = true;

      const correct = choice === c.correct;

      content.querySelector(".lc-fill")
        .style.width =
          answers.length / cases.length * 100
          + "%";

      content.querySelector(".lc-row span")
        .textContent = "Баллы: " + score();

      const feedback =
        content.querySelector("#lcFeedback");

      feedback.innerHTML = `

        <div class="lc-panel lc-appear"
          style="background:#F5E8D8">

          <span class="lc-seal">

            ${correct
              ? "ВЕРДИКТ ПРИНЯТ"
              : "РЕШЕНИЕ ПЕРЕСМОТРЕНО"}

          </span>

          <h3>

            ${correct
              ? "Верно! +1 балл"
              : "Решение эксперта"}

          </h3>

          <p>

            <b>Экспертный вердикт:</b>

            ${esc(verdicts[c.correct])}

          </p>

          <p>${esc(c.explanation)}</p>

          <p>

            <b>Рекомендация:</b>

            ${esc(c.edit)}

          </p>

          <button type="button"
            class="lc-button"
            id="lcNext">

            ${current === cases.length - 1

              ? "Получить итоговый результат"

              : "Следующее дело →"}

          </button>

        </div>

      `;

      feedback.querySelector("#lcNext")
        .onclick = () => {

          current++;

          if (current < cases.length) {

            renderCase();

          } else {

            finish();

          }

          scrollToCase();

        };

      feedback.scrollIntoView({

        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",

        block: "nearest"

      });

    };

  }

  // ==========================================
  // ИТОГОВЫЙ ЭКРАН
  // ==========================================

  function finish() {

    const points = score();
    document.dispatchEvent(new CustomEvent("lingvo:game-completed",{detail:{module:"COURT",points}}));

    const percent = Math.round(
      points / cases.length * 100
    );

    const title = points === cases.length

      ? "Мастер лингвистической экспертизы"

      : points >= 10

        ? "Уверенный речевой эксперт"

        : "Начинающий исследователь";

    const recommendation =

      points === cases.length

      ? "Ты успешно разграничиваешь языковую норму и стилистическую уместность в предложенных ситуациях."

      : points >= 10

        ? "Продолжай совершенствовать навыки контекстуального и стилистического анализа."

        : "Повтори основные языковые нормы и обрати особое внимание на роль коммуникативной ситуации.";

    content.innerHTML = `

      <div class="lc-panel lc-appear"
        style="text-align:center;
               background:#F8D9CF">

        <span class="lc-kicker">
          FINAL VERDICT
        </span>

        <svg viewBox="0 0 120 120"
          width="110"
          aria-hidden="true">

          <circle cx="60" cy="60" r="51"
            fill="#F5E8D8"
            stroke="#9D405A"
            stroke-width="2"/>

          <circle cx="60" cy="60" r="44"
            stroke="#9D405A"
            stroke-dasharray="2 4"
            fill="none"/>

          <g fill="none"
            stroke="#9D405A"
            stroke-width="2.2"
            stroke-linecap="round">

            <path d="M60 29 V88
              M42 88 H78
              M33 43 H87
              M60 34 L33 43
              M60 34 L87 43
              M33 43 L21 68 H45 Z
              M87 43 L75 68 H99 Z"/>

          </g>

        </svg>

        <h2 class="lc-word"
          style="font-size:64px">

          ${points}/${cases.length}

        </h2>

        <h3>${esc(title)}</h3>

        <p>Верных решений: ${percent}%</p>

        <div class="lc-track"
          style="background:#FFF8F2">

          <div class="lc-fill"
            style="width:${percent}%">
          </div>

        </div>

        <p>${esc(recommendation)}</p>

        <span class="lc-seal">

          СУДЕБНЫЙ АРХИВ ЗАКРЫТ

        </span>

      </div>

      <div class="lc-panel">

        <h3>Протокол судебных решений</h3>

        <p class="lc-muted">
          Открой любое рассмотренное дело,
          чтобы ознакомиться со своим ответом
          и экспертным пояснением.
        </p>

        ${answers.map(a => {

          const c = cases[a.index];

          return `

            <details style="margin:14px 0">

              <summary>

                ${a.choice === a.correct
                  ? "✓" : "○"}

                Дело № ${number(a.index)}
                — ${esc(c.word)}

              </summary>

              <p>
                <b>Контекст:</b>
                ${esc(c.context)}
              </p>

              <p>
                <b>Твой ответ:</b>
                ${esc(verdicts[a.choice])}
              </p>

              <p>
                <b>Экспертный вердикт:</b>
                ${esc(verdicts[c.correct])}
              </p>

              <p>
                <b>Обоснование:</b>
                ${esc(a.reason ||
                  "Не предоставлено")}
              </p>

              <p>
                <b>Решение эксперта:</b>
                ${esc(c.explanation)}
              </p>

              <p>
                <b>Рекомендация:</b>
                ${esc(c.edit)}
              </p>

              <a href="${esc(c.source)}"
                target="_blank"
                rel="noopener noreferrer">

                Изучить источник ↗

              </a>

            </details>

          `;

        }).join("")}

        <p class="lc-muted">
          Результаты отражают правильность
          выбора в пятнадцати учебных ситуациях.
          Игровые достижения не являются
          официальной шкалой оценивания
          общей грамотности.
        </p>

      </div>

      <div class="lc-row">

        <button type="button"
          class="lc-button" id="lcCopy">

          Копировать протокол

        </button>

        <button type="button"
          class="lc-button lc-alt" id="lcPrint">

          Распечатать / сохранить PDF

        </button>

        <button type="button"
          class="lc-button lc-alt"
          id="lcRestart">

          Пройти заново

        </button>

      </div>

      <textarea id="lcReport"
        readonly hidden></textarea>

    `;

    // ФОРМИРОВАНИЕ ПРОТОКОЛА

    const report = [

      "LINGVO COURT — ПРОТОКОЛ СУДЕБНЫХ РЕШЕНИЙ",

      "Результат: " + points +
        " из " + cases.length,

      "Верных решений: " + percent + "%",

      "Игровое достижение: " + title,

      ...answers.map(a => {

        const c = cases[a.index];

        return [

          "Дело № " + number(a.index),

          c.word,

          "Языковое явление: " + c.type,

          "Контекст: " + c.context,

          "Пример: " + c.phrase,

          "Ответ участника: " +
            verdicts[a.choice],

          "Экспертный вердикт: " +
            verdicts[c.correct],

          "Обоснование: " +
            (a.reason || "Не предоставлено"),

          "Результат: " +
            (a.choice === a.correct
              ? "1 балл" : "0 баллов"),

          "Решение эксперта: " +
            c.explanation,

          "Рекомендация: " + c.edit,

          "Источник: " + c.source

        ].join("\n");

      }),

      "Индивидуальная рекомендация: " +
        recommendation,

      "Примечание: письменные обоснования автоматически не оцениваются."

    ].join("\n\n");

    // КОПИРОВАНИЕ ПРОТОКОЛА

    content.querySelector("#lcCopy")
      .onclick = async () => {

        try {

          await navigator.clipboard
            .writeText(report);

          const button =
            content.querySelector("#lcCopy");

          if (button) {
            button.textContent =
              "Скопировано ✓";
          }

        } catch {

          const field =
            content.querySelector("#lcReport");

          if (field) {

            field.hidden = false;
            field.value = report;
            field.select();

          }

        }

      };

    // ПЕЧАТЬ ПРОТОКОЛА

    content.querySelector("#lcPrint")
      .onclick = () => {

        document.getElementById(
          "lcPrintSheet"
        )?.remove();

        const sheet =
          document.createElement("pre");

        sheet.id = "lcPrintSheet";

        sheet.textContent = report;

        document.body.append(sheet);

        window.print();

      };

    // ПОВТОРНОЕ ПРОХОЖДЕНИЕ

    content.querySelector("#lcRestart")
      .onclick = () => {

        answers = [];

        current = 0;

        home();

        scrollToCase();

      };

  }

  // ==========================================
  // ПОДКЛЮЧЕНИЕ К КАРТОЧКЕ МОДУЛЯ
  // ==========================================

  const moduleCard = [
    ...document.querySelectorAll(
      "article, .module"
    )
  ].find(el =>

    /LINGVO\s*COURT|суд над словом/i
      .test(el.textContent)

    && !root.contains(el)

    && !el.contains(root)

  );

  if (moduleCard) {

    moduleCard.querySelectorAll("*")
      .forEach(el => {

        if (

          el.children.length === 0 &&

          el.textContent.trim() ===
            "В разработке"

        ) {

          el.textContent = "Доступно";

        }

      });

    const link = document.createElement("a");

    link.href = "#" + root.id;

    link.textContent =
      "Открыть лабораторию →";

    link.style.cssText = `

      display:inline-block;

      margin-top:12px;

      padding:10px 18px;

      background:#9D405A;

      color:white;

      border-radius:30px;

      text-decoration:none;

    `;

    moduleCard.append(link);

  }

  // ЗАПУСК МОДУЛЯ

  home();

})();


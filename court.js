
(() => {
  "use strict";

  if (document.getElementById("lcApp")) return;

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

  // НАУЧНЫЕ ИСТОЧНИКИ

  const sources = {
    coffee: "https://gramota.ru/spravka/vopros/282821",
    their: "https://gramota.ru/biblioteka/spravochniki/slovar-trudnostey/ikh-i-ikhniy",
    last: "https://gramota.ru/spravka/vopros/289064",
    edge: "https://gramota.ru/poisk?mode=all&query=" +
      encodeURIComponent("крайний"),
    clothes: "https://gramota.ru/spravka/vopros/291110"
  };

  // АРХИВ СУДЕБНЫХ ДЕЛ

  const cases = [
    {
      word: "Вкусное кофе",
      type: "Морфологическая норма",
      context: "Дружеский разговор в кафе",
      phrase: "Попробуй, здесь очень вкусное кофе!",
      prosecution: "Строгая литературная норма предполагает мужской род.",
      defense: "В неофициальном общении допускается употребление среднего рода.",
      evidence: "Словари разграничивают строгую норму и допустимый разговорный вариант.",
      source: sources.coffee,
      correct: 1,
      explanation: "Средний род слова «кофе» допустим в разговорной речи. Для нейтрального и официального употребления выбирают мужской род.",
      edit: "Попробуй, здесь очень вкусный кофе!"
    },
    {
      word: "Вкусное кофе",
      type: "Морфология и стилистика",
      context: "Официальная презентация продукции",
      phrase: "Наша компания предлагает ароматное и вкусное кофе.",
      prosecution: "Официальная речь требует соблюдения строгой литературной нормы.",
      defense: "Средний род встречается в повседневном общении.",
      evidence: "Разговорный вариант не равнозначен стилистически нейтральному.",
      source: sources.coffee,
      correct: 2,
      explanation: "В официальной презентации рекомендуется мужской род. Разговорная допустимость не распространяется автоматически на все стили.",
      edit: "Наша компания предлагает ароматный и вкусный кофе."
    },
    {
      word: "Ихний проект",
      type: "Морфологическая норма",
      context: "Школьный учебный доклад",
      phrase: "Ихний проект посвящён охране природы.",
      prosecution: "Форма «ихний» не соответствует литературной норме.",
      defense: "Эта форма распространена в бытовой речи.",
      evidence: "В литературном языке используется притяжательная форма «их».",
      source: sources.their,
      correct: 2,
      explanation: "Широкая употребительность просторечной формы не делает её литературной. В учебном докладе требуется нормативный вариант.",
      edit: "Их проект посвящён охране природы."
    },
    {
      word: "Ихний дом",
      type: "Художественная стилизация",
      context: "Реплика персонажа рассказа",
      phrase: "Да вон же ихний дом, за деревьями!",
      prosecution: "Слово «ихний» является просторечной формой.",
      defense: "Автор намеренно передаёт речевые особенности персонажа.",
      evidence: "Форма обладает сниженной просторечной окраской.",
      source: sources.their,
      correct: 1,
      explanation: "Ненормативная форма может быть художественно мотивирована. Здесь она служит средством речевой характеристики героя.",
      edit: "В авторском нейтральном повествовании: «их дом»."
    },
    {
      word: "Крайний вопрос",
      type: "Лексическая норма",
      context: "Официальное завершение доклада",
      phrase: "Это крайний на сегодня вопрос.",
      prosecution: "В данной ситуации необходимо обозначить завершение последовательности.",
      defense: "Некоторые говорящие избегают слова «последний».",
      evidence: "Замена слова «последний» словом «крайний» не всегда соответствует литературной норме.",
      source: sources.last,
      correct: 2,
      explanation: "В нейтральной официальной речи здесь уместно слово «последний». Речевые суеверия не являются основанием для изменения нормы.",
      edit: "Это последний на сегодня вопрос."
    },
    {
      word: "Крайний дом",
      type: "Лексическое значение",
      context: "Нейтральное описание местности",
      phrase: "Крайний дом на улице стоял возле реки.",
      prosecution: "Слово «крайний» иногда употребляют вместо слова «последний» неоправданно.",
      defense: "Здесь обозначено пространственное расположение дома.",
      evidence: "Одно из значений слова «крайний» связано с нахождением у края.",
      source: sources.edge,
      correct: 0,
      explanation: "Слово употреблено в нормативном пространственном значении. Нарушения лексической нормы нет.",
      edit: "Исправление не требуется."
    },
    {
      word: "Одеть пальто",
      type: "Лексическая сочетаемость",
      context: "Школьное сочинение",
      phrase: "Перед выходом я решил одеть пальто.",
      prosecution: "Глаголы «одеть» и «надеть» различаются сочетаемостью.",
      defense: "Подобное употребление встречается в повседневной речи.",
      evidence: "Надевают предмет одежды, одевают человека.",
      source: sources.clothes,
      correct: 2,
      explanation: "В этом контексте необходимо употребить глагол «надеть», поскольку речь идёт о предмете одежды.",
      edit: "Перед выходом я решил надеть пальто."
    },
    {
      word: "Одеть ребёнка",
      type: "Лексическая сочетаемость",
      context: "Нейтральное повествование",
      phrase: "Мама помогла одеть ребёнка перед прогулкой.",
      prosecution: "Глагол «одеть» часто смешивают с глаголом «надеть».",
      defense: "В данном предложении действие направлено на человека.",
      evidence: "Глагол «одеть» нормативно сочетается с обозначением человека, которого одевают.",
      source: sources.clothes,
      correct: 0,
      explanation: "Сочетание «одеть ребёнка» соответствует литературной норме.",
      edit: "Исправление не требуется."
    }
  ];

  const verdicts = [
    "Соответствует нейтральной литературной норме",
    "Допустимо или оправдано в данном контексте",
    "Требует исправления в данном контексте"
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

  // ОФОРМЛЕНИЕ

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
      background: linear-gradient(135deg,#492B39,#794052);
      color: #FFF8F2;
      padding: 32px;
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

    #lcApp .lc-art {
      position: absolute;
      right: 10px;
      bottom: 0;
      width: 150px;
      opacity: .22;
      pointer-events: none;
    }

    #lcApp .lc-kicker {
      font-size: 11px;
      letter-spacing: 2px;
      font-weight: 700;
    }

    #lcApp .lc-panel {
      padding: 20px;
      border-radius: 18px;
      background: #FFF8F2;
      border: 1px solid #EBCDC6;
      margin: 16px 0;
      overflow-wrap: anywhere;
    }

    #lcApp .lc-word {
      font: normal clamp(26px,4vw,40px) Georgia;
      color: #492B39;
      margin: 10px 0;
    }

    #lcApp .lc-grid {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 14px;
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

    @media(max-width:600px) {
      #lcApp .lc-grid {
        grid-template-columns: 1fr;
      }
      #lcApp .lc-panel,
      #lcApp .lc-banner {
        padding: 17px;
      }
      #lcApp .lc-button {
        width: 100%;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #lcApp * {
        animation: none !important;
        transition: none !important;
      }
    }
  `;

  document.head.append(style);

  root.style.scrollMarginTop = "100px";

  // ГЛАВНЫЙ ЭКРАН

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

  const score = () => answers.filter(
    a => a.choice === a.correct
  ).length;

  function number(i) {
    return String(i + 1).padStart(2, "0");
  }

  // НАЧАЛО ИГРЫ

  function home() {

    content.innerHTML = `
      <div class="lc-panel">

        <span class="lc-kicker">
          THE LANGUAGE COURT
        </span>

        <h3 class="lc-word">
          Добро пожаловать, эксперт.
        </h3>

        <p>
          Перед тобой восемь речевых дел.
          Изучи аргументы обвинения и защиты,
          проверь доказательства и вынеси
          обоснованный вердикт.
        </p>

        <p class="lc-muted">
          За верный выбор начисляется 1 балл.
          Письменное обоснование предназначено
          для самоанализа и проверки учителем.
        </p>

        <button type="button"
          class="lc-button" id="lcStart">
          Открыть судебный архив ✦
        </button>

      </div>

      <div class="lc-panel">

        <h3>Архив дел</h3>

        ${cases.map((c,i) => `
          <p>
            <b>№ ${number(i)}</b>
            · ${esc(c.word)}
            <span class="lc-muted">
              — ${esc(c.context)}
            </span>
          </p>
        `).join("")}

      </div>
    `;

    content.querySelector("#lcStart").onclick =
      () => {
        current = 0;
        answers = [];
        renderCase();
        scrollToCase();
      };
  }

  function scrollToCase() {
    content.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth",
      block: "start"
    });
  }

  content.style.scrollMarginTop = "100px";

  // КАРТОЧКА СУДЕБНОГО ДЕЛА

  function renderCase() {

    const c = cases[current];

    content.innerHTML = `

      <div class="lc-row">

        <b>Дело ${current + 1} из ${cases.length}</b>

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
          <b>Ситуация:</b>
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
            Изучить источник — Грамота.ру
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

        <div class="lc-panel"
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
            <b>Правильный вердикт:</b>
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
    };
  }

  // ИТОГОВЫЙ ЭКРАН

  function finish() {

    const points = score();
    const percent = Math.round(
      points / cases.length * 100
    );

    const title = points === cases.length
      ? "Мастер лингвистической экспертизы"
      : points >= 5
        ? "Уверенный речевой эксперт"
        : "Начинающий исследователь";

    content.innerHTML = `

      <div class="lc-panel"
        style="text-align:center;
               background:#F8D9CF">

        <span class="lc-kicker">
          FINAL VERDICT
        </span>

        <h2 class="lc-word"
          style="font-size:64px">
          ${points}/${cases.length}
        </h2>

        <h3>${title}</h3>

        <p>
          Верных решений: ${percent}%
        </p>

        <span class="lc-seal">
          СУДЕБНЫЙ АРХИВ ЗАКРЫТ
        </span>

      </div>

      <div class="lc-panel">

        <h3>Протокол судебных решений</h3>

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
                <b>Обоснование:</b>
                ${esc(a.reason ||
                  "Не предоставлено")}
              </p>

              <p>
                <b>Решение эксперта:</b>
                ${esc(c.explanation)}
              </p>

            </details>
          `;

        }).join("")}

        <p class="lc-muted">
          Баллы отражают правильность выбора
          в восьми учебных ситуациях,
          а не общий уровень грамотности.
        </p>

      </div>

      <div class="lc-row">

        <button type="button"
          class="lc-button" id="lcCopy">
          Копировать протокол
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

    const report = [

      "LINGVO COURT — протокол судебных решений",

      "Результат: " + points +
        " из " + cases.length,

      ...answers.map(a => {

        const c = cases[a.index];

        return [
          "Дело № " + number(a.index),
          c.word,
          "Контекст: " + c.context,
          "Ответ: " + verdicts[a.choice],
          "Обоснование: " +
            (a.reason || "Не предоставлено"),
          "Решение эксперта: " +
            c.explanation
        ].join("\n");

      })

    ].join("\n\n");

    content.querySelector("#lcCopy")
      .onclick = async () => {

        try {

          await navigator.clipboard
            .writeText(report);

          content.querySelector("#lcCopy")
            .textContent = "Скопировано ✓";

        } catch {

          const field =
            content.querySelector("#lcReport");

          field.hidden = false;
          field.value = report;
          field.select();

        }
      };

    content.querySelector("#lcRestart")
      .onclick = () => {

        answers = [];
        current = 0;
        home();
        scrollToCase();

      };
  }

  // ПОДКЛЮЧЕНИЕ К КАРТОЧКЕ МОДУЛЯ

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
          el.textContent.trim() === "В разработке"
        ) {
          el.textContent = "Доступно";
        }

      });

    const link = document.createElement("a");

    link.href = "#" + root.id;
    link.textContent = "Открыть лабораторию →";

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

  home();

})();

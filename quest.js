
(() => {
  "use strict";

  if (document.getElementById("lqApp")) return;

  const old = document.getElementById("quest");

  const root = old
    && old.tagName === "SECTION"
    && !old.closest("#modules")
    ? old : document.createElement("section");

  if (!root.isConnected) {

    root.id = old ? "quest-lab" : "quest";
    root.className = "section panel";

    const prev =
      document.getElementById("lrApp")?.closest("section")
      || document.getElementById("lcApp")?.closest("section")
      || document.getElementById("scan");

    if (prev) prev.after(root);

    else (document.querySelector("main")
      || document.body).append(root);

  }

  root.style.scrollMarginTop = "100px";

  // ==========================================
  // LINGVO QUEST
  // ТАЙНЫ РЕЧЕВОГО АРХИВА
  // 10 расследований — 30 заданий
  // ==========================================

  const cases = [

    // ДОСЬЕ 01

    [
      "Загадочный приказ",

      "В архиве организации найден приказ с подозрительной грамматической формой.",

      "Найди фрагмент с нарушением падежного управления.",

      [
        "Согласно приказа",
        "директора",
        "встреча начнётся в десять часов."
      ],

      0,

      [
        "Падежное управление",
        "Паронимия",
        "Речевой этикет"
      ],

      0,

      "Предлог «согласно» требует дательного падежа: согласно приказу.",

      [
        "Согласно приказу директора",
        "встреча начнётся",
        "в десять часов."
      ]
    ],

    // ДОСЬЕ 02

    [
      "Билет с ошибкой",

      "Редактор проверяет объявление в автобусе перед публикацией.",

      "Найди смешение двух моделей глагольного управления.",

      [
        "Просим пассажиров",
        "оплатить за проезд",
        "до следующей остановки."
      ],

      1,

      [
        "Диалектизм",
        "Глагольное управление",
        "Художественный повтор"
      ],

      1,

      "Нормативно: оплатить проезд или заплатить за проезд. Эти модели не следует смешивать.",

      [
        "Просим пассажиров",
        "оплатить проезд",
        "до следующей остановки."
      ]
    ],

    // ДОСЬЕ 03

    [
      "Перехваченная переписка",

      "Дружеское сообщение хотят использовать в нейтральном отчёте о мероприятии.",

      "Найди сленговый фрагмент, который нужно адаптировать для отчёта.",

      [
        "Вчера мы",
        "тусили во дворе,",
        "а потом пошли домой."
      ],

      1,

      [
        "Орфографическая ошибка",
        "Падежное управление",
        "Молодёжный сленг"
      ],

      2,

      "«Тусили» допустимо в дружеской речи. Для нейтрального отчёта подходит «проводили время».",

      [
        "Вчера мы",
        "проводили время во дворе,",
        "а потом пошли домой."
      ]
    ],

    // ДОСЬЕ 04

    [
      "Подмена в отчёте о выставке",

      "В официальной записи о выставке проектов обнаружена просторечная форма.",

      "Найди ненормативное притяжательное местоимение.",

      [
        "Ихний",
        "проект занял первое место",
        "на выставке."
      ],

      0,

      [
        "Просторечная форма",
        "Научный термин",
        "Плеоназм"
      ],

      0,

      "«Ихний» — просторечная форма. В нейтральной литературной речи используется «их».",

      [
        "Их проект",
        "занял первое место",
        "на выставке."
      ]
    ],

    // ДОСЬЕ 05

    [
      "Лишние слова",

      "Организаторы хотят сделать публичное объявление кратким и точным.",

      "Найди фрагмент, в котором повторяется уже выраженный смысл.",

      [
        "В апреле месяце",
        "состоится выставка",
        "авторских проектов."
      ],

      0,

      [
        "Жаргонизм",
        "Речевая избыточность",
        "Паронимия"
      ],

      1,

      "Апрель уже является названием месяца. В этом объявлении слово «месяце» не добавляет информации.",

      [
        "В апреле",
        "состоится выставка",
        "авторских проектов."
      ]
    ],

    // ДОСЬЕ 06

    [
      "Тайна гардероба",

      "В письменном рассказе редактор обнаружил смешение близких по звучанию слов.",

      "Найди сочетание, требующее замены паронима.",

      [
        "Перед выходом он решил",
        "одеть пальто",
        "и взять зонт."
      ],

      1,

      [
        "Просторечное местоимение",
        "Речевая избыточность",
        "Паронимия и сочетаемость"
      ],

      2,

      "Надевают предмет одежды, одевают человека. Здесь необходимо «надеть пальто».",

      [
        "Перед выходом он решил",
        "надеть пальто",
        "и взять зонт."
      ]
    ],

    // ДОСЬЕ 07

    [
      "Повреждённая аудиозапись",

      "Из устного интервью нужно подготовить чистовую письменную расшифровку, сохранив содержание.",

      "Найди обозначение паузы, которое можно убрать из чистового текста.",

      [
        "Мы,",
        "э-э,",
        "проверили все записи."
      ],

      1,

      [
        "Заполнитель речевой паузы",
        "Диалектизм",
        "Ошибка управления"
      ],

      0,

      "«Э-э» здесь заполняет паузу. В дословной стенограмме оно может быть сохранено, в чистовой версии — опущено.",

      [
        "Мы",
        "проверили",
        "все записи."
      ]
    ],

    // ДОСЬЕ 08

    [
      "Загадка старой рукописи",

      "Автоматический редактор отметил сказочную формулу как избыточность. Нужно проверить, прав ли он.",

      "Найди стилистически значимое сочетание, которое следует сохранить.",

      [
        "На рассвете герой",
        "отправился",
        "в путь-дорогу."
      ],

      2,

      [
        "Ошибка управления",
        "Художественно мотивированное сочетание",
        "Канцеляризм"
      ],

      1,

      "«Путь-дорога» создаёт фольклорный колорит. В сказке такой повтор оправдан; исправление не требуется.",

      [
        "На рассвете герой",
        "отправился",
        "в путь-дорогу."
      ]
    ],

    // ДОСЬЕ 09

    [
      "Дом на краю улицы",

      "Редактор подозревает, что слово «крайний» ошибочно заменило слово «последний».",

      "Найди фрагмент, который следует проверить, а не автоматически исправлять.",

      [
        "Крайний дом",
        "на улице",
        "стоял возле реки."
      ],

      0,

      [
        "Смешение паронимов",
        "Молодёжный сленг",
        "Нормативное пространственное значение"
      ],

      2,

      "«Крайний» означает расположенный у края. В этом предложении слово употреблено нормативно.",

      [
        "Крайний дом",
        "на улице",
        "стоял возле реки."
      ]
    ],

    // ДОСЬЕ 10

    [
      "Секрет студенческого архива",

      "В отчёт об успеваемости попало выражение из неофициальной студенческой переписки.",

      "Найди фрагмент, который следует адаптировать для официального отчёта.",

      [
        "По итогам семестра",
        "у студента",
        "два хвоста."
      ],

      2,

      [
        "Студенческий жаргон",
        "Падежная ошибка",
        "Диалектизм"
      ],

      0,

      "«Хвосты» — разговорное обозначение учебных задолженностей. В официальном отчёте нужен нейтральный эквивалент.",

      [
        "По итогам семестра",
        "у студента",
        "две академические задолженности."
      ]
    ]

  ];

  // ==========================================
  // НАСТРОЙКИ ИГРЫ
  // ==========================================

  const letters = Array.from("РЕЧЬИНОРМА");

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

  const num = i =>
    String(i+1).padStart(2,"0");

  let index = 0;
  let step = 0;
  let selected = -1;
  let order = [];
  let locked = false;
  let records = [];

  const score = () =>
    records.filter(r => r.ok).length;

  // ==========================================
  // ДИЗАЙН PEACH & CHERRY
  // ==========================================

  const css = document.createElement("style");

  css.textContent = `

    #lqApp {
      color:#492B39;
      line-height:1.6;
      text-align:left;
      width:100%;
    }

    #lqApp * {
      box-sizing:border-box;
    }

    #lqApp .q-banner {
      background:linear-gradient(
        135deg,#492B39,#794052
      );
      color:#FFF8F2;
      border-radius:24px;
      padding:30px;
      position:relative;
      overflow:hidden;
    }

    #lqApp .q-banner h2 {
      color:#FFF8F2;
      font:normal clamp(
        30px,5vw,54px
      ) Georgia;
      margin:12px 0;
      position:relative;
    }

    #lqApp .q-banner p {
      color:#F8D9CF;
      position:relative;
    }

    #lqApp .q-art {
      position:absolute;
      right:12px;
      bottom:8px;
      width:150px;
      opacity:.23;
      pointer-events:none;
    }

    #lqApp .q-kicker {
      font-size:11px;
      letter-spacing:1.7px;
      font-weight:bold;
    }

    #lqApp .q-panel {
      background:#FFF8F2;
      border:1px solid #EBCDC6;
      border-radius:18px;
      padding:20px;
      margin:15px 0;
      overflow-wrap:anywhere;
    }

    #lqApp .q-paper {
      background:#F5E8D8;
      border-radius:14px;
      padding:15px;
      margin:12px 0;
    }

    #lqApp .q-grid {
      display:grid;
      grid-template-columns:
        repeat(2,minmax(0,1fr));
      gap:10px;
    }

    #lqApp .q-row {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      align-items:center;
      margin:10px 0;
    }

    #lqApp .q-muted {
      color:#79505D;
      font-size:13px;
    }

    #lqApp .q-btn,
    #lqApp .q-chip {
      font:inherit;
      cursor:pointer;
      border:1px solid #D9AAA9;
      padding:10px 16px;
      min-height:44px;
      color:#492B39;
      background:#FFF8F2;
      border-radius:12px;
      white-space:normal;
      text-align:left;
    }

    #lqApp .q-btn {
      background:#9D405A;
      color:#fff;
      border-radius:30px;
      text-align:center;
    }

    #lqApp .q-alt {
      background:#FFF8F2;
      color:#9D405A;
    }

    #lqApp .q-chip[aria-pressed=true] {
      background:#ECAAA8;
      border-color:#9D405A;
    }

    #lqApp button:disabled {
      opacity:.55;
      cursor:default;
    }

    #lqApp .q-track {
      height:8px;
      background:#EEDFD8;
      border-radius:12px;
      overflow:hidden;
      margin:10px 0;
    }

    #lqApp .q-fill {
      height:100%;
      background:#9D405A;
      transition:width .25s;
    }

    #lqApp .q-slots {
      display:grid;
      grid-template-columns:
        repeat(10,minmax(0,1fr));
      gap:4px;
      margin:10px 0;
    }

    #lqApp .q-letter {
      background:#F5E8D8;
      color:#9D405A;
      border-radius:7px;
      min-height:32px;
      display:grid;
      place-items:center;
      font-weight:bold;
    }

    #lqApp .q-field {
      width:100%;
      padding:12px;
      border:1px solid #D9AAA9;
      border-radius:12px;
      color:#492B39;
      background:white;
      font:inherit;
      box-sizing:border-box;
    }

    #lqApp textarea {
      min-height:150px;
    }

    #lqApp summary {
      cursor:pointer;
      color:#9D405A;
      font-weight:bold;
    }

    #lqApp [hidden] {
      display:none!important;
    }

    @media(max-width:650px) {

      #lqApp .q-grid {
        grid-template-columns:1fr;
      }

      #lqApp .q-panel,
      #lqApp .q-banner {
        padding:16px;
      }

      #lqApp .q-btn {
        width:100%;
      }

    }

    @media(prefers-reduced-motion:reduce) {

      #lqApp .q-fill {
        transition:none;
      }

    }

  `;

  document.head.append(css);

  // ==========================================
  // ГЛАВНЫЙ ЭКРАН
  // ==========================================

  root.innerHTML = `

    <div id="lqApp">

      <div class="q-banner">

        <span class="q-kicker">
          06 / LINGVO QUEST · V1
        </span>

        <h2>Тайны речевого архива.</h2>

        <p>
          Найди улику.
          Восстанови текст.
          Раскрой дело.
        </p>

        <svg class="q-art"
          viewBox="0 0 150 120"
          aria-hidden="true">

          <g fill="none"
            stroke="#F8D9CF"
            stroke-width="3"
            stroke-linejoin="round">

            <path d="M8 20H44L58 34H132V98H8Z
              M20 50H110
              M20 62H85
              M20 74H75"/>

            <circle cx="97" cy="67" r="26"/>

            <path d="M116 86L143 113"
              stroke-width="8"
              stroke-linecap="round"/>

          </g>

        </svg>

      </div>

      <div id="lqContent"></div>

    </div>

  `;

  const box = root.querySelector("#lqContent");

  box.style.scrollMarginTop = "100px";

  const $ = id =>
    box.querySelector("#"+id);

  const move = () =>
    box.scrollIntoView({
      block:"start",
      behavior:"auto"
    });

  // ==========================================
  // СЕКРЕТНЫЙ ШИФР
  // ==========================================

  function cipher(n) {

    return `

      <div class="q-kicker">
        СЕКРЕТНЫЙ ШИФР · ${n}/10
      </div>

      <div class="q-slots">

        ${letters.map((l,i)=>`

          <span class="q-letter">
            ${i<n?l:"?"}
          </span>

        `).join("")}

      </div>

    `;

  }

  // ==========================================
  // ДЕТЕКТИВНЫЙ АРХИВ
  // ==========================================

  function home() {

    box.innerHTML = `

      <div class="q-panel">

        <span class="q-kicker">
          DETECTIVE AGENCY / CONFIDENTIAL
        </span>

        <h3>
          Детектив, архив ждёт тебя.
        </h3>

        <p>
          Десять документов требуют проверки.
          Не все подозрительные фрагменты
          являются ошибками.
          Найди улику, определи явление
          и собери восстановленный текст.
        </p>

        <p>

          <b>
            10 дел · 30 заданий ·
            30 баллов · 10 букв
          </b>

        </p>

        <p class="q-muted">

          За верное решение — 1 балл.
          Буква выдаётся после рассмотрения
          дела независимо от результата.

        </p>

        ${cipher(0)}

        <button type="button"
          class="q-btn" id="lqStart">

          Начать расследование ✦

        </button>

      </div>

      <div class="q-panel">

        <h3>Архив досье</h3>

        <div class="q-grid">

          ${cases.map((c,i)=>`

            <div class="q-paper">

              <span class="q-kicker">

                ДЕЛО № ${num(i)}

              </span>

              <p><b>${esc(c[0])}</b></p>

            </div>

          `).join("")}

        </div>

      </div>

    `;

    $("lqStart").onclick = () => {

      index=0;
      step=0;
      records=[];

      render();
      move();

    };

  }

  // ==========================================
  // ТРИ ЭТАПА РАССЛЕДОВАНИЯ
  // ==========================================

  function render() {

    const c = cases[index];

    selected=-1;
    order=[];
    locked=false;

    const shuffled =
      index%2===0 ? [2,0,1] : [1,2,0];

    const task = step===0

      ? c[2]

      : step===1

        ? `Какое языковое явление представлено во фрагменте «${c[3][c[4]]}»?`

        : "Собери редакторский вариант. Сохрани исходный порядок мысли: начало, продолжение, завершение.";

    box.innerHTML = `

      <div class="q-panel">

        <div class="q-row">

          <b>

            Дело ${index+1}/10
            · Этап ${step+1}/3

          </b>

          <span id="lqScore">

            Баллы: ${score()}/30

          </span>

        </div>

        <div class="q-track">

          <div class="q-fill"
            id="lqFill"
            style="width:${records.length/30*100}%">
          </div>

        </div>

        ${cipher(index)}

        <span class="q-kicker">

          ДОСЬЕ № ${num(index)}

        </span>

        <h3>${esc(c[0])}</h3>

        <p class="q-paper">
          ${esc(c[1])}
        </p>

        <h3>

          ${[
            "1. Поиск улики",
            "2. Экспертиза",
            "3. Восстановление документа"
          ][step]}

        </h3>

        <p>${esc(task)}</p>

        ${step!==0

          ? `<p class="q-paper">
               ${esc(c[3].join(" "))}
             </p>`

          : ""

        }

        <div class="q-row"
          id="lqChoices">
        </div>

        ${step===2

          ? `

            <div class="q-paper">

              <b>Собранный текст:</b>

              <p id="lqBuilt">

                Выбери первый фрагмент…

              </p>

            </div>

            <button type="button"
              class="q-btn q-alt"
              id="lqUndo">

              Отменить последний фрагмент

            </button>

          `

          : ""

        }

        <button type="button"
          class="q-btn"
          id="lqCheck"
          disabled>

          ${[
            "Зафиксировать улику",
            "Проверить классификацию",
            "Проверить документ"
          ][step]}

        </button>

        <div id="lqFeedback"
          aria-live="polite">
        </div>

      </div>

    `;

    const choices = step===0

      ? c[3]

      : step===1

        ? c[5]

        : c[8];

    const indices =
      step===2 ? shuffled : [0,1,2];

    // ОБНОВЛЕНИЕ ВЫБРАННЫХ ФРАГМЕНТОВ

    function refresh() {

      $("lqChoices")
        .querySelectorAll("button")
        .forEach(b=>{

          const i=Number(b.dataset.i);

          b.disabled=locked
            || (step===2 && order.includes(i));

          b.setAttribute(
            "aria-pressed",
            String(
              step===2
                ? order.includes(i)
                : selected===i
            )
          );

        });

      $("lqCheck").disabled=locked

        || (step===2
          ? order.length!==3
          : selected<0);

      if(step===2){

        $("lqBuilt").textContent=

          order.map(i=>choices[i]).join(" ")

          || "Выбери первый фрагмент…";

        $("lqUndo").disabled=

          locked || !order.length;

      }

    }

    $("lqChoices").innerHTML=

      indices.map(i=>`

        <button type="button"
          class="q-chip"
          data-i="${i}"
          aria-pressed="false">

          ${esc(choices[i])}

        </button>

      `).join("");

    $("lqChoices")
      .querySelectorAll("button")
      .forEach(b=>{

        b.onclick=()=>{

          if(locked)return;

          const i=Number(b.dataset.i);

          if(step===2){

            if(!order.includes(i))
              order.push(i);

          }else{

            selected=i;

          }

          refresh();

        };

      });

    if(step===2){

      $("lqUndo").onclick=()=>{

        if(!locked)order.pop();

        refresh();

      };

    }

    refresh();

    // ==========================================
    // ПРОВЕРКА РЕШЕНИЯ
    // ==========================================

    $("lqCheck").onclick=()=>{

      if(locked || $("lqCheck").disabled)
        return;

      locked=true;

      const expected=
        step===0?c[4]:c[6];

      const ok=step===2

        ? order.join(",")==="0,1,2"

        : selected===expected;

      const answer=step===2

        ? order.map(i=>choices[i]).join(" ")

        : choices[selected];

      const model=step===2

        ? choices.join(" ")

        : choices[expected];

      records.push({

        index,
        step,
        ok,
        answer,
        model

      });

      refresh();

      $("lqScore").textContent=

        `Баллы: ${score()}/30`;

      $("lqFill").style.width=

        records.length/30*100+"%";

      $("lqFeedback").innerHTML=`

        <div class="q-paper">

          <h3>

            ${ok

              ? "Верно! +1 балл"

              : "Изучи экспертное решение"}

          </h3>

          <p>

            <b>Ответ:</b>
            ${esc(model)}

          </p>

          <p>${esc(c[7])}</p>

          ${step===2

            ? `

              <p class="q-muted">

                Проверяется порядок заданного
                редакторского варианта;
                возможны и другие
                корректные формулировки.

              </p>

              <p>

                <b>

                  Дело раскрыто.
                  Получена буква:
                  ${letters[index]}

                </b>

              </p>

            `

            : ""

          }

          <button type="button"
            class="q-btn"
            id="lqNext">

            ${step<2

              ? "Следующий этап →"

              : index<9

                ? "Следующее досье →"

                : "Расшифровать архив →"}

          </button>

        </div>

      `;

      $("lqNext").onclick=()=>{

        if(step<2){

          step++;
          render();

        }else{

          index++;
          step=0;

          if(index<cases.length){

            render();

          }else{

            finish();

          }

        }

        move();

      };

    };

  }

  // ==========================================
  // ФИНАЛЬНАЯ РАСШИФРОВКА
  // ==========================================

  function finish() {

    const points=score();

    const achievement=points>=27

      ? "Главный лингвистический детектив"

      : points>=18

        ? "Речевой следователь"

        : "Начинающий детектив";

    const stageScores=[0,1,2].map(

      s=>records.filter(
        r=>r.step===s&&r.ok
      ).length

    );

    const stageNames=[

      "Поиск улик",
      "Классификация",
      "Восстановление"

    ];

    // ЛОКАЛЬНОЕ СОХРАНЕНИЕ РЕЗУЛЬТАТА

    try {

      localStorage.setItem(

        "lingvo.quest.v1",

        JSON.stringify({

          points,
          max:30,
          stageScores,

          date:new Date().toISOString()

        })

      );

    }catch(e){}

    // ФОРМИРОВАНИЕ ПРОТОКОЛА

    const report=[

      "LINGVO QUEST — протокол расследования",

      `Результат: ${points}/30`,

      ...stageNames.map(

        (s,i)=>`${s}: ${stageScores[i]}/10`

      ),

      ...records.map(r=>

        `Дело ${num(r.index)}. ${cases[r.index][0]} — ${stageNames[r.step]}\nОтвет: ${r.answer}\nОбразец: ${r.model}\nБалл: ${r.ok?1:0}`

      ),

      "Шкала игровая; результат не является оценкой общей грамотности."

    ].join("\n\n");

    box.innerHTML=`

      <div class="q-panel">

        <span class="q-kicker">
          FINAL CIPHER
        </span>

        <h3>Все досье рассмотрены!</h3>

        ${cipher(10)}

        <label for="lqCode">

          Введи пароль из найденных букв:

        </label>

        <input class="q-field"
          id="lqCode"
          placeholder="Секретная фраза"
          maxlength="30">

        <div class="q-row">

          <button type="button"
            class="q-btn"
            id="lqUnlock">

            Открыть архив

          </button>

          <button type="button"
            class="q-btn q-alt"
            id="lqHint">

            Подсказка

          </button>

        </div>

        <p id="lqMessage"
          aria-live="polite">
        </p>

      </div>

      <div class="q-panel"
        id="lqFinal" hidden>

        <div class="q-paper"
          style="text-align:center">

          <span class="q-kicker">

            CASE CLOSED

          </span>

          <h2 style="
            color:#9D405A;
            font:normal 50px Georgia
          ">

            ${points}/30

          </h2>

          <h3>${esc(achievement)}</h3>

          <p>

            ${Math.round(points/30*100)}%
            верных решений

          </p>

        </div>

        <h3>Профиль детектива</h3>

        ${stageNames.map((s,i)=>`

          <p>

            ${s}:
            <b>${stageScores[i]}/10</b>

          </p>

          <div class="q-track">

            <div class="q-fill"
              style="width:${stageScores[i]*10}%">
            </div>

          </div>

        `).join("")}

        <p class="q-muted">

          ${stageScores.every(n=>n===10)

            ? "Все задания выполнены верно."

            : "Повтори этапы с наименьшим результатом: "+

              esc(stageNames.filter(
                (s,i)=>stageScores[i]===
                  Math.min(...stageScores)
              ).join(", "))+"."}

        </p>

        <h3>Протокол расследования</h3>

        ${cases.map((c,i)=>`

          <details>

            <summary>

              Дело № ${num(i)}
              — ${esc(c[0])}
              · ${records.filter(
                r=>r.index===i&&r.ok
              ).length}/3

            </summary>

            ${records.filter(
              r=>r.index===i
            ).map(r=>`

              <p>

                <b>

                  ${stageNames[r.step]}:

                </b>

                ${r.ok?"✓":"○"}

                <br>

                Ответ: ${esc(r.answer)}

                <br>

                Образец: ${esc(r.model)}

              </p>

            `).join("")}

            <p>${esc(c[7])}</p>

          </details>

        `).join("")}

        <p class="q-muted">

          Баллы отражают выполнение
          учебных заданий,
          а не общий уровень грамотности.

        </p>

        <div class="q-row">

          <button type="button"
            class="q-btn"
            id="lqCopy">

            Копировать протокол

          </button>

          <button type="button"
            class="q-btn q-alt"
            id="lqPrint">

            Версия для печати

          </button>

          <button type="button"
            class="q-btn q-alt"
            id="lqRestart">

            Пройти заново

          </button>

        </div>

        <textarea class="q-field"
          id="lqReport"
          readonly hidden>
        </textarea>

      </div>

    `;

    // ПРОВЕРКА СЕКРЕТНОГО ПАРОЛЯ

    $("lqHint").onclick=()=>{

      $("lqMessage").textContent=

        "Два существительных и союз: РЕЧЬ И НОРМА.";

    };

    $("lqUnlock").onclick=()=>{

      if(

        $("lqCode").value
          .toUpperCase()
          .replace(/\s/g,"")

        !==letters.join("")

      ){

        $("lqMessage").textContent=

          "Пароль не совпал. Проверь порядок букв.";

        return;

      }

      $("lqMessage").textContent=

        "Пароль принят! Архив открыт.";

      $("lqFinal").hidden=false;
      document.dispatchEvent(new CustomEvent("lingvo:game-completed",{detail:{module:"QUEST",points}}));

      $("lqFinal").scrollIntoView({

        block:"start"

      });

    };

    // КОПИРОВАНИЕ ПРОТОКОЛА

    $("lqCopy").onclick=async()=>{

      try{

        await navigator.clipboard
          .writeText(report);

        if($("lqCopy")){

          $("lqCopy").textContent=

            "Скопировано ✓";

        }

      }catch(e){

        const f=$("lqReport");

        if(f){

          f.hidden=false;
          f.value=report;
          f.select();

        }

      }

    };

    // ПЕЧАТЬ В ОТДЕЛЬНОМ ОКНЕ

    $("lqPrint").onclick=()=>{

      const w=window.open("","_blank");

      if(!w){

        const f=$("lqReport");

        f.hidden=false;
        f.value=report;
        f.select();

        return;

      }

      w.opener=null;

      w.document.title=

        "LINGVO QUEST — протокол";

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

      const b=

        w.document.createElement("button");

      b.textContent=

        "Печать / сохранить PDF";

      b.onclick=()=>w.print();

      const p=

        w.document.createElement("pre");

      p.textContent=report;

      w.document.head.append(s);

      w.document.body.append(b,p);

    };

    // ПОВТОРНОЕ ПРОХОЖДЕНИЕ

    $("lqRestart").onclick=()=>{

      records=[];
      index=0;
      step=0;

      home();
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

    /LINGVO\s*QUEST|лингвистическое расследование/i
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

      const a=

        document.createElement("a");

      a.href="#"+root.id;

      a.textContent=

        "Открыть лабораторию →";

      a.style.cssText=`

        display:inline-block;

        margin-top:12px;

        padding:10px 18px;

        background:#9D405A;

        color:white;

        border-radius:30px;

        text-decoration:none;

      `;

      card.append(a);

    }

  }

  // ЗАПУСК МОДУЛЯ

  home();

})();

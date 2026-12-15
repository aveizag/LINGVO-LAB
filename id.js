
(() => {
  "use strict";

  if (document.getElementById("liApp")) return;

  const old = document.getElementById("id");

  const root = old
    && old.tagName === "SECTION"
    && !old.closest("#modules")
    ? old : document.createElement("section");

  if (!root.isConnected) {

    root.id = old ? "id-lab" : "id";
    root.className = "section panel";

    const prev =
      document.getElementById("ltApp")?.closest("section")
      || document.getElementById("lqApp")?.closest("section");

    if (prev) prev.after(root);

    else (document.querySelector("main")
      || document.body).append(root);

  }

  root.style.scrollMarginTop = "100px";

  // ==========================================
  // LINGVO ID
  // ИНДИВИДУАЛЬНЫЙ РЕЧЕВОЙ ПАСПОРТ
  // ==========================================

  const TEST = "lingvo.test.v1";
  const GAME = "lingvo.id.games.v1";
  const ACTIVE = "lingvo.id.active.v1";

  const groups = [
    "Языковые нормы",
    "Классификация языковых единиц",
    "Стилистическая уместность",
    "Чистота и корректность речи",
    "Редактирование и интерпретация"
  ];

  const plans = [

    [
      "court",
      "COURT: разбери нормативные формы и аргументируй решение."
    ],

    [
      "base",
      "BASE: повтори термины; затем классифицируй единицы в QUEST."
    ],

    [
      "role",
      "ROLE: адаптируй реплики к адресату, цели и ситуации."
    ],

    [
      "scan",
      "SCAN: проверь текст и объясни, какие совпадения требуют правки."
    ],

    [
      "quest",
      "QUEST: восстанови документы, сохраняя смысл и контекст."
    ]

  ];

  // ==========================================
  // КОЛЛЕКЦИЯ ДОСТИЖЕНИЙ
  // ==========================================

  const games = [

    {
      name:"COURT",
      app:"lcApp",
      start:"lcStart",
      restart:"lcRestart",
      max:15,
      threshold:15,
      medal:"Эксперт речевых решений",
      icon:"§"
    },

    {
      name:"ROLE",
      app:"lrApp",
      start:"lrStart",
      restart:"lrRestart",
      max:20,
      threshold:17,
      medal:"Мастер речевых регистров",
      icon:"✦"
    },

    {
      name:"QUEST",
      app:"lqApp",
      start:"lqStart",
      restart:"lqRestart",
      max:30,
      threshold:27,
      medal:"Главный детектив",
      icon:"◇"
    }

  ];

  const $ = id =>
    document.getElementById(id);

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

  const valid = s =>

    typeof s === "string"

    && /^[A-ZА-ЯЁ0-9][A-ZА-ЯЁ0-9_-]{2,23}$/
      .test(s);

  const signed = n =>
    n>0 ? "+"+n : String(n);

  const format = d => {

    const t = new Date(d);

    return Number.isNaN(t.getTime())
      ? "—"
      : t.toLocaleString("ru-RU");

  };

  // ==========================================
  // ХРАНЕНИЕ ДАННЫХ
  // ==========================================

  let available = true;
  let gameMemoryOnly = false;
  let memory = [];

  function read(key, fallback) {

    try {

      const v = localStorage.getItem(key);

      return v ? JSON.parse(v) : fallback;

    } catch {

      available=false;
      return fallback;

    }

  }

  try {

    localStorage.setItem(
      GAME,
      localStorage.getItem(GAME)||"[]"
    );

  } catch {

    available=false;

  }

  let active = "";

  try {

    const v = sessionStorage.getItem(ACTIVE);

    if(valid(v)) active=v;

  } catch {}

  function gameRows() {

    if(gameMemoryOnly)return memory;

    const v = read(GAME,memory);

    return Array.isArray(v)?v:memory;

  }

  function saveGame(owner,g,points,written,restored=false) {

    const rows=gameRows().filter(

      r=>!(r.code===owner
        && r.module===g.name)

    );

    const entry={

      code:owner,
      module:g.name,
      points,
      max:g.max,
      date:restored?null:new Date().toISOString()

    };
    if(restored){entry.source="protocol-recovery";entry.restoredAt=new Date().toISOString();}

    if(
      Number.isInteger(written)
      && written>=0
      && written<=20
    ){

      entry.written=written;

    }

    rows.push(entry);

    memory=rows;

    try {

      localStorage.setItem(
        GAME,
        JSON.stringify(rows)
      );

    } catch {

      available=false;
      gameMemoryOnly=true;

    }

  }

  function validTest(r) {

    return !!r

      && Array.isArray(r.scores)

      && r.scores.length===5

      && r.scores.every(

        n=>Number.isInteger(n)
          && n>=0 && n<=5

      )

      && r.points===r.scores.reduce(

        (a,b)=>a+b,0

      );

  }

  // ==========================================
  // ОБЪЕДИНЕНИЕ РЕЗУЛЬТАТОВ МОДУЛЕЙ
  // ==========================================

  function snapshot() {

    const list=read(TEST,[]);

    const p=Array.isArray(list)

      ? list.find(r=>r.code===active)

      : null;

    const clean=r=>validTest(r)

      ? {

          points:r.points,
          max:25,
          scores:r.scores.slice(),
          date:r.date

        }

      : null;

    return {

      schema:"lingvo-passport-v1",

      code:active,

      pre:clean(p?.pre),

      post:clean(p?.post),

      games:games.map(g=>

        gameRows().find(r=>

          r.code===active

          && r.module===g.name

          && r.max===g.max

          && Number.isInteger(r.points)

          && r.points>=0

          && r.points<=g.max

        )

      ).filter(Boolean)

    };

  }

  function moduleLink(name) {

    const ids={

      court:"lcApp",
      role:"lrApp",
      quest:"lqApp",
      scan:"scan",
      base:"base",
      test:"ltApp"

    };

    const app=$(ids[name]);

    return "#"+(

      app?.closest("section")?.id

      || app?.id

      || name

    );

  }

  // ==========================================
  // ДИЗАЙН PEACH & CHERRY
  // ==========================================

  const style=document.createElement("style");

  style.textContent=`

    #liApp {
      color:#492B39;
      width:100%;
      line-height:1.55;
      text-align:left;
    }

    #liApp * {
      box-sizing:border-box;
    }

    #liApp .i-banner {
      background:linear-gradient(
        135deg,#492B39,#9D405A
      );
      color:#FFF8F2;
      border-radius:24px;
      padding:28px;
      position:relative;
      overflow:hidden;
    }

    #liApp .i-banner h2 {
      font:normal clamp(
        30px,5vw,53px
      ) Georgia;
      color:#FFF8F2;
      margin:12px 0;
    }

    #liApp .i-banner p {
      color:#F8D9CF;
    }

    #liApp .i-kicker {
      font-size:11px;
      letter-spacing:1.5px;
      font-weight:bold;
    }

    #liApp .i-panel {
      background:#FFF8F2;
      border:1px solid #EBCDC6;
      border-radius:18px;
      padding:20px;
      margin:15px 0;
      overflow-wrap:anywhere;
    }

    #liApp .i-paper {
      background:#F5E8D8;
      border-radius:14px;
      padding:14px;
    }

    #liApp .i-pink {
      background:#F8D9CF;
    }

    #liApp .i-grid {
      display:grid;
      grid-template-columns:
        repeat(2,minmax(0,1fr));
      gap:12px;
    }

    #liApp .i-medals {
      display:grid;
      grid-template-columns:
        repeat(3,minmax(0,1fr));
      gap:10px;
    }

    #liApp .i-row {
      display:flex;
      flex-wrap:wrap;
      gap:9px;
      align-items:center;
      margin:10px 0;
    }

    #liApp .i-muted {
      color:#79505D;
      font-size:13px;
    }

    #liApp .i-number {
      font:normal 38px Georgia;
      color:#9D405A;
      margin:5px 0;
    }

    #liApp .i-btn {
      display:inline-block;
      background:#9D405A;
      color:white;
      text-decoration:none;
      border:1px solid #9D405A;
      border-radius:30px;
      min-height:44px;
      padding:10px 16px;
      font:inherit;
      cursor:pointer;
      text-align:center;
    }

    #liApp .i-alt {
      background:#FFF8F2;
      color:#9D405A;
    }

    #liApp .i-field {
      width:100%;
      background:white;
      color:#492B39;
      border:1px solid #D9AAA9;
      border-radius:12px;
      font:inherit;
      padding:12px;
    }

    #liApp .i-track {
      height:10px;
      border-radius:10px;
      background:#EEDFD8;
      overflow:hidden;
      margin:5px 0 12px;
    }

    #liApp .i-fill {
      height:100%;
      border-radius:10px;
    }

    #liApp .i-medal {
      display:grid;
      place-items:center;
      width:54px;
      height:54px;
      border:2px solid #9D405A;
      border-radius:50%;
      color:#9D405A;
      font:28px Georgia;
      margin:0 auto 12px;
    }

    #liApp .i-medals article {
      text-align:center;
      margin:0;
      min-width:0;
    }

    #liApp .i-link {
      color:#9D405A;
      font-weight:bold;
      text-decoration:underline;
    }

    #liApp svg {
      display:block;
      width:100%;
      max-width:430px;
      margin:0 auto;
    }

    #liApp [hidden] {
      display:none!important;
    }

    [data-li-owner] {
      padding:10px 14px;
      margin:12px 0;
      border:1px solid #EBCDC6;
      border-radius:12px;
      background:#FFF8F2;
      color:#79505D;
      font:13px/1.5 Arial,sans-serif;
    }

    [data-li-owner] a {
      color:#9D405A;
      font-weight:bold;
      margin-left:8px;
    }

    @media(max-width:650px){

      #liApp .i-grid,
      #liApp .i-medals {
        grid-template-columns:1fr;
      }

      #liApp .i-panel,
      #liApp .i-banner {
        padding:16px;
      }

      #liApp .i-btn {
        width:100%;
      }

    }

  `;

  document.head.append(style);

  // ==========================================
  // ГЛАВНЫЙ ЭКРАН
  // ==========================================

  root.innerHTML=`

    <div id="liApp">

      <div class="i-banner">

        <span class="i-kicker">

          LINGVO ID / DIGITAL PASSPORT

        </span>

        <h2>Мой речевой профиль.</h2>

        <p>

          Узнай свои сильные стороны.
          Построй маршрут развития.

        </p>

      </div>

      <div class="i-panel">

        <label for="liCode">

          Анонимный код участника

        </label>

        <input id="liCode"
          class="i-field"
          maxlength="24"
          placeholder="Например, U001">

        <div class="i-row">

          <button type="button"
            class="i-btn"
            id="liOpen">

            Открыть паспорт

          </button>

          <button type="button"
            class="i-btn i-alt"
            id="liClear">

            Снять выбор кода

          </button>

        </div>

        <p class="i-muted">

          Используй тот же код, что и в TEST.
          Это локальный профиль,
          а не защищённый аккаунт.

        </p>

        <p id="liMessage"
          aria-live="polite">
        </p>

      </div>

      <div id="liContent"></div>

    </div>

  `;

  // ==========================================
  // ПРИВЯЗКА ПОПЫТОК К УЧАСТНИКУ
  // ==========================================

  const owners=new Map();
  const stamps=new Map();

  function status() {

    games.forEach(g=>{

      const el=stamps.get(g.name);

      if(!el)return;

      const begun=owners.has(g.name);

      const owner=owners.get(g.name);

      const text=begun

        ? (

          owner

          ? "Текущая попытка закреплена за "+owner

          : "Текущая попытка без кода; в паспорт не попадёт."

        )

        : (

          active

          ? "Следующая попытка: "+active

          : "Код не выбран; результат не попадёт в паспорт."

        );

      el.querySelector("span").textContent=text;

    });

  }

  function activate(code) {

    active=code;

    try {

      if(code)

        sessionStorage.setItem(ACTIVE,code);

      else

        sessionStorage.removeItem(ACTIVE);

    } catch {}

    $("liCode").value=code;

    $("liMessage").textContent="";

    status();

    render();

  }

  // ==========================================
  // ЛЕПЕСТКОВАЯ ДИАГРАММА
  // ==========================================

  function chart(a,b) {

    if(!a&&!b)return "";

    const point=(i,n)=>{

      const angle=-Math.PI/2
        +i*2*Math.PI/5;

      return [

        180+85*n/5*Math.cos(angle),

        130+85*n/5*Math.sin(angle)

      ];

    };

    const poly=n=>Array.from(

      {length:5},

      (_,i)=>point(i,n).join(",")

    ).join(" ");

    const series=(r,col)=>r

      ? `

        <polygon
          points="${r.scores.map(

            (n,i)=>point(i,n).join(",")

          ).join(" ")}"
          fill="${col}"
          fill-opacity=".18"
          stroke="${col}"
          stroke-width="2.5"/>

      `

      : "";

    const labels=[

      [180,27,"Нормы"],

      [292,101,"Классиф."],

      [250,222,"Уместность"],

      [111,222,"Чистота"],

      [61,101,"Редактир."]

    ];

    return `

      <svg viewBox="0 0 360 245"
        role="img"
        aria-label="Диаграмма по пяти направлениям">

        <g fill="none" stroke="#DFC0B9">

          ${[1,2,3,4,5].map(n=>`

            <polygon points="${poly(n)}"/>

          `).join("")}

          ${Array.from({length:5},(_,i)=>`

            <line x1="180" y1="130"
              x2="${point(i,5)[0]}"
              y2="${point(i,5)[1]}"/>

          `).join("")}

        </g>

        ${series(a,"#B88282")}

        ${series(b,"#9D405A")}

        ${labels.map(([x,y,t])=>`

          <text x="${x}"
            y="${y}"
            fill="#492B39"
            font-size="11"
            text-anchor="middle">

            ${t}

          </text>

        `).join("")}

      </svg>

    `;

  }

  function bar(n,c) {

    return `

      <div class="i-track">

        <div class="i-fill"
          style="
            width:${n*20}%;
            background:${c}
          ">
        </div>

      </div>

    `;

  }

  // ==========================================
  // ФОРМИРОВАНИЕ РЕЧЕВОГО ПАСПОРТА
  // ==========================================

  function render() {

    const box=$("liContent");

    if(!active){

      box.innerHTML=`

        <div class="i-panel">

          <h3>Паспорт пока не открыт</h3>

          <p>

            Введи код или открой
            диагностику в TEST.
            Выбранный код будет указан
            над игровыми модулями.

          </p>

        </div>

      `;

      return;

    }

    const p=snapshot();

    const a=p.pre;
    const b=p.post;

    const latest=b||a;

    const diff=b&&a
      ? b.points-a.points
      : null;

    const strong=latest

      ? groups.filter(

          (_,i)=>latest.scores[i]>=4

        )

      : [];

    const weak=latest

      ? groups.filter(

          (_,i)=>latest.scores[i]<=3

        )

      : [];

    const advice=latest

      ? plans.map((v,i)=>({v,i}))

        .filter(x=>latest.scores[x.i]<=3)

        .sort((x,y)=>

          latest.scores[x.i]
          -latest.scores[y.i]

        )

      : [];

    const medalCount=games.filter(

      g=>p.games.some(

        r=>r.module===g.name

          && r.points>=g.threshold

      )

    ).length;

    box.innerHTML=`

      <div class="i-panel">

        <div class="i-paper i-pink">

          <span class="i-kicker">

            PERSONAL LEARNING ID

          </span>

          <h3>

            Участник ${esc(active)}

          </h3>

          <p>

            Диагностики:
            ${Number(!!a)+Number(!!b)}/2

            · Игровые модули:
            ${p.games.length}/3

            · Медали:
            ${medalCount}/3

          </p>

        </div>

        <div class="i-grid"
          style="margin-top:12px">

          <div class="i-paper">

            До обучения

            <div class="i-number">

              ${a?a.points+"/25":"—"}

            </div>

            ${a

              ? a.points*4+"%"

              : "Не пройдено"}

          </div>

          <div class="i-paper i-pink">

            После обучения

            <div class="i-number">

              ${b?b.points+"/25":"—"}

            </div>

            ${b

              ? b.points*4+"%"

              : "Не пройдено"}

          </div>

        </div>

        <h3>

          ${diff===null

            ? "Сравнение пока недоступно"

            : "Динамика: "+signed(diff)

              +" балл. / "+signed(diff*4)

              +" п. п."}

        </h3>

        <p class="i-muted">

          ${!a

            ? "Начни с входной диагностики."

            : !b

              ? "После работы с модулями пройди итоговую диагностику."

              : "Сравниваются результаты двух авторских комплектов заданий."}

        </p>

        <a class="i-btn i-alt"
          href="${moduleLink("test")}">

          Перейти в TEST

        </a>

      </div>

      <div class="i-panel">

        <h3>Карта компетенций</h3>

        ${latest

          ? `

            <p class="i-muted">

              Светлый контур — до,
              бордовый — после.
              Максимум по направлению:
              5 баллов.

            </p>

            ${chart(a,b)}

            ${groups.map((g,i)=>`

              <p><b>${g}</b></p>

              ${a?`

                <span class="i-muted">

                  До: ${a.scores[i]}/5

                </span>

                ${bar(a.scores[i],"#B88282")}

              `:""}

              ${b?`

                <span class="i-muted">

                  После: ${b.scores[i]}/5

                </span>

                ${bar(b.scores[i],"#9D405A")}

              `:""}

            `).join("")}

          `

          : `

            <p>

              Диаграмма появится
              после входного теста.
              Нет данных — не означает
              ноль баллов.

            </p>

          `

        }

      </div>

      <div class="i-panel">

        <h3>Коллекция достижений</h3>

        <div class="i-medals">

          ${games.map(g=>{

            const r=p.games.find(

              v=>v.module===g.name

            );

            const earned=r
              && r.points>=g.threshold;

            return `

              <article class="i-paper
                ${earned?"i-pink":""}">

                <div class="i-medal">

                  ${earned?g.icon:"○"}

                </div>

                <span class="i-kicker">

                  LINGVO ${g.name}

                </span>

                <h3>

                  ${r?r.points+"/"+g.max:"—"}

                </h3>

                <p>

                  ${earned

                    ? g.medal

                    : r

                      ? "Модуль завершён"

                      : "Нет привязанного результата"}

                </p>

                ${r?.written!==undefined?`

                  <p class="i-muted">

                    Написано реплик:
                    ${r.written}/20
                    (без оценки качества)

                  </p>

                `:""}

                <p class="i-muted">

                  Медаль:
                  от ${g.threshold}/${g.max}

                </p>

                ${r?`

                  <p class="i-muted">

                    ${r.source==="protocol-recovery"?"Восстановлено из протокола · дата выполнения неизвестна":esc(format(r.date))}

                  </p>

                `:""}

                <a class="i-link"
                  href="${moduleLink(
                    g.name.toLowerCase()
                  )}">

                  Открыть модуль

                </a>

              </article>

            `;

          }).join("")}

        </div>

        <p class="i-muted">

          Показана последняя завершённая
          попытка каждого модуля.
          BASE и SCAN не имеют сопоставимой
          итоговой шкалы.

        </p>

      </div>

      <div class="i-panel">

        <h3>Индивидуальная траектория</h3>

        ${latest

          ? `

            <div class="i-grid">

              <div class="i-paper">

                <b>

                  Сильные стороны (4–5/5)

                </b>

                <p>

                  ${strong.length

                    ? esc(strong.join("; "))

                    : "Пока нет блоков с 4–5 баллами."}

                </p>

              </div>

              <div class="i-paper">

                <b>

                  Зоны развития (0–3/5)

                </b>

                <p>

                  ${weak.length

                    ? esc(weak.join("; "))

                    : "Все блоки достигли 4–5 баллов."}

                </p>

              </div>

            </div>

            <p class="i-muted">

              Рекомендации основаны на

              ${b?"итоговом":"входном"}

              тесте.

            </p>

            ${advice.length

              ? advice.map(x=>`

                <p>

                  <a class="i-link"
                    href="${moduleLink(x.v[0])}">

                    ${esc(x.v[1])}

                  </a>

                </p>

              `).join("")

              : `

                <p>

                  Закрепи навыки
                  самостоятельным анализом
                  нового текста в SCAN.

                </p>

              `}

          `

          : `

            <p>

              Пройди входную диагностику,
              чтобы получить рекомендации.

            </p>

          `

        }

        <p class="i-muted">

          Порог 4/5 — авторский
          учебный ориентир,
          не стандартизированная
          оценка компетенций.

        </p>

      </div>

      <div class="i-panel">
        <h3>Восстановление игрового результата</h3>
        <p>Если завершённый модуль не привязался к коду, вставь его полный текстовый протокол. Существующие результаты и диагностика не заменяются.</p>
        <label for="liRecovery">Протокол COURT, ROLE или QUEST</label>
        <textarea id="liRecovery" class="i-field" rows="5" placeholder="Вставь текст, скопированный кнопкой «Копировать протокол»"></textarea>
        <button type="button" class="i-btn i-alt" id="liRecover">Восстановить из протокола</button>
        <p id="liRecoveryNotice" aria-live="polite"></p>
        <p class="i-muted">Дата исходной попытки не восстанавливается. Запись будет помечена как восстановленная вручную.</p>
      </div>

      <div class="i-panel">

        <h3>Экспорт речевого паспорта</h3>

        ${!available?`

          <p>

            Хранилище недоступно.
            Диагностические данные
            могут отсутствовать;
            игровые данные сохраняются
            только до обновления страницы.

          </p>

        `:""}

        <p class="i-muted">

          Данные хранятся в этом браузере.
          JSON содержит код, баллы, даты и отметку восстановления,
          без текстов ответов.

        </p>

        <div class="i-row">

          <button type="button"
            class="i-btn"
            id="liCopy">

            Копировать отчёт

          </button>

          <button type="button"
            class="i-btn i-alt"
            id="liPrint">

            Версия для печати / PDF

          </button>

          <button type="button"
            class="i-btn i-alt"
            id="liJSON">

            Экспорт JSON

          </button>

          <button type="button"
            class="i-btn i-alt"
            id="liRefresh">

            Обновить данные

          </button>

        </div>

        <textarea id="liReport"
          class="i-field"
          rows="8"
          readonly hidden>
        </textarea>

        <p id="liNotice"
          aria-live="polite">
        </p>

      </div>

    `;

    // ==========================================
    // ТЕКСТОВЫЙ ОТЧЁТ
    // ==========================================

    const report=[

      "LINGVO ID — речевой паспорт",

      "Код: "+active,

      "До: "+(a?a.points+"/25":"нет данных"),

      "После: "+(b?b.points+"/25":"нет данных"),

      diff===null

        ? ""

        : "Динамика: "+signed(diff)

          +" балл.; "+signed(diff*4)

          +" п. п.",

      ...groups.map((g,i)=>

        g+": "

        +(a?a.scores[i]+"/5":"—")

        +" → "

        +(b?b.scores[i]+"/5":"—")

      ),

      ...games.map(g=>{

        const r=p.games.find(

          v=>v.module===g.name

        );

        return g.name+": "

          +(r?r.points+"/"+g.max+(r.source==="protocol-recovery"?" (восстановлено из протокола)":""):"нет данных");

      }),

      "Сильные стороны: "+(

        latest

          ? strong.join("; ")

            || "нет блоков 4–5/5"

          : "нет данных"

      ),

      "Зоны развития: "+(

        latest

          ? weak.join("; ")

            || "нет блоков 0–3/5"

          : "нет данных"

      ),

      ...advice.map(x=>x.v[1]),

      "Авторские учебные показатели; не стандартизированная диагностика."

    ].filter(Boolean).join("\n");

    function fallback(value){

      const f=$("liReport");

      f.hidden=false;

      f.value=value;

      f.select();

    }

    // КОПИРОВАНИЕ

    $("liCopy").onclick=async()=>{

      try{

        await navigator.clipboard
          .writeText(report);

        if($("liNotice")){

          $("liNotice").textContent=

            "Отчёт скопирован.";

        }

      }catch{

        if($("liReport"))

          fallback(report);

      }

    };

    // ==========================================
    // ЭКСПОРТ ДЛЯ КАБИНЕТА ПРЕПОДАВАТЕЛЯ
    // ==========================================

    $("liJSON").onclick=()=>{

      const json=JSON.stringify(p,null,2);

      try{

        const url=URL.createObjectURL(

          new Blob([json],{

            type:"application/json"

          })

        );

        const link=document.createElement("a");

        link.href=url;

        link.download=

          "lingvo-id-"+p.code+".json";

        document.body.append(link);

        link.click();

        link.remove();

        setTimeout(

          ()=>URL.revokeObjectURL(url),

          1000

        );

      }catch{

        fallback(json);

      }

    };

    // ==========================================
    // ВЕРСИЯ ДЛЯ ПЕЧАТИ
    // ==========================================

    $("liPrint").onclick=()=>{

      const w=window.open("","_blank");

      if(!w){

        fallback(report);

        return;

      }

      w.opener=null;

      w.document.title=

        "LINGVO ID — "+p.code;

      const s=

        w.document.createElement("style");

      s.textContent=`

        body {
          font:15px/1.6 Arial;
          margin:32px;
          color:#492B39;
        }

        pre {
          white-space:pre-wrap;
          font:inherit;
          overflow-wrap:anywhere;
        }

        @media print {
          button {
            display:none;
          }
        }

      `;

      w.document.head.append(s);

      const btn=

        w.document.createElement("button");

      btn.textContent=

        "Печать / сохранить PDF";

      btn.onclick=()=>w.print();

      const h=

        w.document.createElement("h1");

      h.textContent="LINGVO ID";

      const pre=

        w.document.createElement("pre");

      pre.textContent=report;

      w.document.body.append(btn,h,pre);

    };

    $("liRecover").onclick=()=>{
      const message=$("liRecoveryNotice");
      try{
        const result=parseProtocol($("liRecovery").value);
        if(snapshot().games.some(r=>r.module===result.g.name)){
          throw Error("Этот модуль уже сохранён. Существующая запись не изменена.");
        }
        if(!confirm("Восстановить LINGVO "+result.g.name+": "+result.points+"/"+result.g.max+" для кода "+active+"? Подтверди, что это твой исходный протокол."))return;
        saveGame(active,result.g,result.points,result.written,true);
        render();
        $("liRecoveryNotice").textContent=available?"Результат восстановлен.":"Хранилище недоступно; результат восстановлен только в памяти страницы.";
      }catch(e){message.textContent=e.message;}
    };

    $("liRefresh").onclick=render;

  }

  // ==========================================
  // ОТКРЫТИЕ ЛИЧНОГО ПРОФИЛЯ
  // ==========================================

  $("liOpen").onclick=()=>{

    const v=$("liCode")

      .value.trim().toUpperCase();

    if(!valid(v)){

      $("liMessage").textContent=

        "Введи код из 3–24 букв, цифр, дефисов или подчёркиваний.";

      return;

    }

    activate(v);

  };

  $("liClear").onclick=()=>activate("");

  // ==========================================
  // АВТОМАТИЧЕСКИЙ СБОР РЕЗУЛЬТАТОВ
  // COURT + ROLE + QUEST
  // ==========================================

  // Проверка структуры и суммы баллов исходного протокола.
  function parseProtocol(raw){
    const body=raw.trim();
    const head=body.split(/\r?\n/,1)[0];
    const module=head.match(/^LINGVO (COURT|ROLE|QUEST)\s*[—–-]/i)?.[1]?.toUpperCase();
    const g=games.find(x=>x.name===module);
    if(!g)throw Error("Вставь полный протокол COURT, ROLE или QUEST.");
    const summary=body.match(/^Результат:\s*(\d+)\s*(?:\/|из)\s*(\d+)/mi);
    const scores=Array.from(body.matchAll(g.name==="COURT"?/^Результат:\s*([01])\s+балл(?:а|ов)?\s*$/gmi:/^Баллы?:\s*([01])\s*$/gmi),m=>Number(m[1]));
    if(!summary||Number(summary[2])!==g.max||scores.length!==g.max||scores.reduce((a,b)=>a+b,0)!==Number(summary[1]))throw Error("Не удалось сверить баллы. Вставь полный неизменённый протокол.");
    const written=module==="ROLE"?body.match(/Самостоятельных реплик:\s*(\d+)\s*\/20/i):null;
    if(written&&Number(written[1])>20)throw Error("Некорректное число самостоятельных реплик.");
    return {g,points:Number(summary[1]),written:written?Number(written[1]):undefined};
  }

  function completeGame(g,n,written){
    if(!owners.has(g.name)||!Number.isInteger(n)||n<0||n>g.max)return;
    const owner=owners.get(g.name);
    owners.delete(g.name);
    if(owner)saveGame(owner,g,n,written);
    status();
    render();
    const stamp=stamps.get(g.name);
    if(stamp)stamp.querySelector("span").textContent=owner
      ? (available?"Результат сохранён: ":"Результат в памяти страницы: ")+owner+" · "+n+"/"+g.max
      : "Попытка завершена без кода; для восстановления сохрани протокол.";
  }

  document.addEventListener("lingvo:game-completed",event=>{
    const d=event.detail;
    const g=games.find(x=>x.name===d?.module);
    if(g)completeGame(g,d.points,d.written);
  });

  function collect(g) {

    if(!owners.has(g.name))return;

    const app=$(g.app);

    const final=$(g.restart);

    if(!app||!final||!app.contains(final))

      return;

    if(

      g.name==="QUEST"

      && $("lqFinal")?.hidden

    )return;

    const re=new RegExp(

      "^\\s*(\\d+)\\s*/\\s*"

      +g.max+"\\s*$"

    );

    const match=Array.from(

      app.querySelectorAll(

        "h1,h2,h3,b,strong,div,p,span"

      )

    ).map(

      el=>el.textContent.match(re)

    ).find(Boolean);

    if(!match)return;

    const n=Number(match[1]);

    if(n<0||n>g.max)return;

    const written=g.name==="ROLE"?app.textContent.match(/Самостоятельных реплик:\s*(\d+)\s*\/20/i):null;
    completeGame(g,n,written?Number(written[1]):undefined);

  }

  games.forEach(g=>{

    const app=$(g.app);

    if(!app)return;

    const stamp=

      document.createElement("div");

    stamp.dataset.liOwner=g.name;

    stamp.innerHTML=`

      <span></span>

      <a href="#${root.id}">

        Речевой паспорт

      </a>

    `;

    if(app.firstElementChild)

      app.firstElementChild.after(stamp);

    else

      app.append(stamp);

    stamps.set(g.name,stamp);

    const observer=new MutationObserver(

      ()=>collect(g)

    );

    observer.observe(app,{

      childList:true,

      subtree:true,

      attributes:g.name==="QUEST",

      attributeFilter:g.name==="QUEST"

        ? ["hidden"]

        : undefined

    });

  });

  // ==========================================
  // СИНХРОНИЗАЦИЯ С LINGVO TEST
  // ==========================================

  document.addEventListener(

    "click",

    event=>{

      const btn=event.target.closest("button");

      if(!btn||btn.disabled)return;

      if(btn.id==="ltEnter"){

        const v=$("ltCode")

          ?.value.trim().toUpperCase();

        if(valid(v))activate(v);

      }

      if(btn.id==="ltOther")

        activate("");

      if(

        btn.id==="ltPre"

        || btn.id==="ltPost"

      ){

        const v=$("ltContent")

          ?.querySelector(".t-kicker")

          ?.textContent.trim()

          .replace(/^УЧАСТНИК\s+/i,"");

        if(valid(v))activate(v);

      }

      if(btn.id==="ltNext"){

        queueMicrotask(()=>{

          if($("ltResults")||!$("ltNext"))

            render();

        });

      }

      games.forEach(g=>{

        if(btn.id===g.start){
          if(!active){
            if(!confirm("Код участника не выбран. Начать без сохранения в паспорт? Нажми «Отмена», чтобы выбрать код.")){
              event.preventDefault();
              event.stopImmediatePropagation();
              root.scrollIntoView({block:"start"});
              $("liCode").focus();
              return;
            }
          }
          owners.set(g.name,active);

          status();

        }else if(btn.id===g.restart){

          collect(g);

          owners.delete(g.name);

          status();

        }

      });

    },

    true

  );

  window.addEventListener(

    "storage",

    e=>{

      if(e.key===TEST||e.key===GAME)

        render();

    }

  );

  // ==========================================
  // ПОДКЛЮЧЕНИЕ К КАРТОЧКЕ МОДУЛЯ
  // ==========================================

  const card=Array.from(

    document.querySelectorAll(

      "#modules article,#modules .module,#modules .tile,article.module,.module,.tile"

    )

  ).find(el=>

    /LINGVO\s*ID\b|индивидуальный речевой паспорт/i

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

        "Открыть речевой паспорт →";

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

  activate(active);

})();

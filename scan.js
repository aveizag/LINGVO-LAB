
(() => {
  "use strict";

  const root = document.getElementById("scan");
  if (!root) return;

  const types = [
    ["Сленг и жаргон", "#F2C6C9"],
    ["Разговорная лексика", "#F5DFC4"],
    ["Ненормативные формы", "#E7C9E8"],
    ["Возможная речевая избыточность", "#F4C7B2"],
    ["Контекстно зависимые единицы", "#DCE5CA"],
    ["Возможная речевая ошибка", "#F5C9C5"]
  ];

  // СЛОВАРНАЯ БАЗА

  const entries = [
    ["кринж|кринжа|кринжовый|кринжовая",0,"Неловкость; неловкий (по контексту)"],
    ["кайф|кайфово|кайфовый|кайфовая",0,"Удовольствие; приятно"],
    ["тусить|тусили|тусим|тусил|тусила|тусовка",0,"Проводить время; встреча"],
    ["быковать|быкует|быковал",0,"Вести себя агрессивно"],
    ["рофл|рофлить|рофлили",0,"Шутка; шутить"],
    ["хайп|хайпить|хайповый",0,"Ажиотаж; привлекать внимание"],
    ["чилить|чиллить|чилили|чиллили",0,"Отдыхать"],
    ["краш|краша",0,"Человек, который нравится"],
    ["имба|имбовый",0,"Очень сильный; превосходный"],
    ["зашквар|зашкварный",0,"Нечто постыдное; неприемлемое"],
    ["топчик",0,"Отлично; превосходно"],
    ["флексить|флексил",0,"Хвастаться; демонстрировать (по контексту)"],
    ["изи",0,"Легко"],
    ["лол",0,"Выражение смеха или иронии"],

    ["домашка|домашку|домашки",1,"Домашнее задание"],
    ["общага|общаге|общагу",1,"Общежитие"],
    ["болтать|болтали|болтает",1,"Разговаривать (если речь об общении)"],
    ["ребята|ребят",1,"Дети; учащиеся; коллеги (по контексту)"],
    ["здорово|классно|клево",1,"Отлично (если выражена положительная оценка)"],
    ["потихоньку",1,"Постепенно; тихо (по контексту)"],
    ["малость",1,"Немного (в соответствующем значении)"],

    ["ихний|ихняя|ихнее|ихние|ихнего|ихнюю",2,"Их"],
    ["ложить|ложу|ложит|ложат",2,"Класть; кладу; кладёт; кладут"],
    ["ехай|ехайте",2,"Поезжай; поезжайте"],
    ["обои ученицы",2,"Обе ученицы"],
    ["более лучше",2,"Лучше"],
    ["самый наилучший",2,"Наилучший; самый лучший"],

    ["подняться вверх",3,"Подняться (если направление не требует уточнения)"],
    ["главная суть",3,"Суть"],
    ["свободная вакансия",3,"Вакансия"],
    ["памятный сувенир",3,"Сувенир (если уточнение избыточно)"],
    ["в апреле месяце",3,"В апреле"],
    ["вернуться обратно",3,"Вернуться (если уточнение не нужно)"],
    ["совместное сотрудничество",3,"Сотрудничество"],
    ["заранее предупредить",3,"Предупредить (если время не требуется уточнять)"],

    ["ну|типа|значит|короче",4,"Проверь функцию: связка, частица, значение или лишнее слово"],
    ["как бы|это самое|в общем|так сказать",4,"Убрать только при отсутствии смысловой или коммуникативной функции"],
    ["вау|окей",4,"Проверь экспрессию, жанр и адресата"],
    ["скинуть|скинь|скинули",4,"Отправить (если речь о сообщении или файле)"],
    ["хвост|хвосты",4,"Академическая задолженность (только в студенческом контексте)"],
    ["шапка|шапку",4,"Верхняя часть документа (в соответствующем контексте)"],

    ["оплатить за проезд",5,"Оплатить проезд; заплатить за проезд"],
    ["играть большое значение",5,"Иметь большое значение; играть большую роль"],
    ["одеть пальто",5,"Надеть пальто (на себя)"],
    ["одержать поражение",5,"Потерпеть поражение; одержать победу"],
    ["рассказать рассказ",5,"Рассказать историю (если повтор не мотивирован)"]
  ];

  // ОБРАБОТКА ТЕКСТА

  const norm = s => s.toLowerCase()
    .replace(/ё/g,"е");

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

  const rules = entries.flatMap(
    ([forms,type,tip]) =>
      forms.split("|").map(form => ({
        parts:norm(form).split(" "),
        type,
        tip
      }))
  ).sort(
    (a,b) => b.parts.length-a.parts.length
  );

  function scan(text) {

    const tokens = [
      ...text.matchAll(/\p{L}+(?:-\p{L}+)*/gu)
    ].map(m => ({
      word:m[0],
      start:m.index,
      end:m.index+m[0].length
    }));

    const hits = [];
    let covered = 0;

    for(let i=0;i<tokens.length;) {

      const rule = rules.find(
        r => r.parts.every(
          (p,j) =>
            tokens[i+j] &&
            norm(tokens[i+j].word)===p &&
            (!j || /^\s+$/.test(
              text.slice(
                tokens[i+j-1].end,
                tokens[i+j].start
              )
            ))
        )
      );

      if(!rule){
        i++;
        continue;
      }

      const start = tokens[i].start;
      const end =
        tokens[i+rule.parts.length-1].end;

      hits.push({
        start,
        end,
        word:text.slice(start,end),
        type:rule.type,
        tip:rule.tip
      });

      covered += rule.parts.length;
      i += rule.parts.length;
    }

    return {
      text,
      total:tokens.length,
      hits,
      covered
    };
  }

  const pct = d => d.total
    ? (100*d.covered/d.total)
        .toLocaleString("ru-RU",{
          maximumFractionDigits:1
        })+"%"
    : "—";

  // ОФОРМЛЕНИЕ PEACH & CHERRY

  const style = document.createElement("style");

  style.textContent = `

    #scan .sc-banner {
      background:linear-gradient(
        135deg,#FFF0E5,#F8D9CF
      );
      padding:28px;
      border-radius:24px;
      position:relative;
      overflow:hidden;
    }

    #scan .sc-banner::after {
      content:'Aa.';
      position:absolute;
      right:8px;
      bottom:-35px;
      font:italic 150px Georgia;
      color:#9D405A;
      opacity:.1;
      pointer-events:none;
    }

    #scan .sc-banner h2 {
      position:relative;
      margin:10px 0;
    }

    #scan .sc-grid {
      display:grid;
      grid-template-columns:
        repeat(3,minmax(0,1fr));
      gap:10px;
      margin:20px 0;
    }

    #scan .sc-stat {
      background:#F5E8D8;
      border-radius:16px;
      padding:15px 8px;
      text-align:center;
      overflow-wrap:anywhere;
    }

    #scan .sc-stat b {
      display:block;
      font:normal clamp(
        22px,4vw,36px
      ) Georgia;
      color:#9D405A;
    }

    #scan .sc-stat small {
      font-size:12px;
      color:#79505D;
    }

    #scan .sc-panel {
      background:#FFF8F2;
      border:1px solid #EBCDC6;
      border-radius:20px;
      padding:20px;
      margin:16px 0;
      overflow-wrap:anywhere;
    }

    #scan .sc-text {
      white-space:pre-wrap;
      line-height:2.1;
    }

    #scan mark {
      border-radius:5px;
      padding:2px 4px;
      color:#492B39;
    }

    #scan .sc-muted {
      color:#79505D;
      font-size:13px;
      line-height:1.6;
    }

    #scan .sc-row {
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      align-items:center;
      margin:12px 0;
    }

    #scan .sc-btn {
      font:inherit;
      background:#9D405A;
      color:white;
      border:0;
      border-radius:30px;
      padding:12px 19px;
      cursor:pointer;
      transition:transform .2s;
      min-height:44px;
    }

    #scan .sc-btn:active {
      transform:scale(.96);
    }

    #scan .sc-alt {
      background:#FFF8F2;
      color:#9D405A;
      border:1px solid #D9AAA9;
    }

    #scan .sc-track {
      height:9px;
      border-radius:9px;
      background:#EEDFD8;
      overflow:hidden;
      margin:6px 0 13px;
    }

    #scan .sc-bar {
      height:100%;
      border-radius:9px;
      min-width:0;
    }

    #scan .sc-chip {
      display:inline-block;
      padding:5px 9px;
      border-radius:8px;
      font-size:12px;
      color:#492B39;
    }

    #scan .sc-hit {
      border:1px solid #EBCDC6;
      border-radius:14px;
      padding:14px;
      margin:12px 0;
      background:white;
    }

    #scan .sc-hit label {
      font-size:14px;
      margin:10px 0 5px;
    }

    #scan textarea {
      min-height:115px;
      margin-bottom:10px;
    }

    #scan .sc-expert {
      animation:scIn .35s ease;
    }

    @keyframes scIn {
      from {
        opacity:0;
        transform:translateY(6px);
      }
      to {
        opacity:1;
        transform:translateY(0);
      }
    }

    @media(max-width:650px) {
      #scan .sc-panel,
      #scan .sc-banner {
        padding:16px;
      }

      #scan .sc-btn {
        width:100%;
      }

      #scan .sc-grid {
        gap:5px;
      }

      #scan .sc-stat small {
        font-size:10px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #scan .sc-expert {
        animation:none;
      }

      #scan .sc-btn {
        transition:none;
      }
    }

  `;

  document.head.append(style);

  // ГЛАВНЫЙ ЭКРАН АНАЛИЗАТОРА

  root.innerHTML = `

    <span class="eyebrow">
      03 / LINGVO SCAN
    </span>

    <div class="sc-banner">

      <span class="eyebrow">
        THE ART OF LANGUAGE / EXPERTISE
      </span>

      <h2>Текст под микроскопом.</h2>

      <p>
        Исследуй. Классифицируй. Аргументируй.
      </p>

    </div>

    <label for="scContext">
      Ситуация общения
    </label>

    <select id="scContext">
      <option>Дружеская переписка</option>
      <option>Школьное сочинение</option>
      <option>Официальное обращение</option>
      <option>Художественный текст</option>
      <option>Научный доклад</option>
    </select>

    <label for="scInput">
      Исходный текст
    </label>

    <textarea
      id="scInput"
      maxlength="10000"
      placeholder="Введи текст для экспертизы..."
    ></textarea>

    <div class="sc-row">

      <button class="sc-btn" id="scAnalyze">
        Провести анализ ✦
      </button>

      <button class="sc-btn sc-alt" id="scDemo">
        Загрузить пример
      </button>

    </div>

    <p class="sc-muted">

      Учебный словарь:
      ${entries.length} групп единиц и выражений.

      Совпадения не равны ошибкам.
      Учитываются только внесённые словоформы;
      это не автоматическая оценка грамотности.

    </p>

    <div id="scResult" aria-live="polite"></div>

  `;

  const $ = id => root.querySelector("#"+id);

  const input = $("scInput");
  const context = $("scContext");
  const out = $("scResult");

  const demo =
    "Вчера мы с друзьями тусили в парке. " +
    "Там было очень кайфово, но один парень " +
    "начал быковать. Мы решили уйти домой.";

  // КОЛИЧЕСТВЕННЫЙ АНАЛИЗ

  function stats(d) {

    return `

      <div class="sc-grid">

        ${[
          [d.total,"Всего слов"],
          [d.hits.length,"Фрагментов"],
          [pct(d),"Доля слов в совпадениях"]
        ].map(([v,l])=>`

          <div class="sc-stat">
            <b>${v}</b>
            <small>${l}</small>
          </div>

        `).join("")}

      </div>

    `;
  }

  // ЦВЕТОВАЯ МАРКИРОВКА

  function highlighted(d) {

    let last = 0;
    let html = "";

    for(const h of d.hits) {

      html += esc(
        d.text.slice(last,h.start)
      );

      html += `
        <mark
          style="background:${types[h.type][1]}"
          title="${esc(types[h.type][0])}"
        >
          ${esc(h.word)}
        </mark>
      `;

      last = h.end;

    }

    return html + esc(d.text.slice(last));
  }

  // ДИАГРАММА

  function chart(d) {

    return types.map(([name,color],i)=>{

      const n = d.hits.filter(
        h => h.type===i
      ).length;

      return `

        <div class="sc-muted">
          ${name}: ${n}
        </div>

        <div class="sc-track">

          <div
            class="sc-bar"
            style="
              background:${color};
              width:${d.hits.length
                ? 100*n/d.hits.length
                : 0}%
            "
          ></div>

        </div>

      `;

    }).join("");
  }

  // КОНТЕКСТУАЛЬНЫЕ ПОДСКАЗКИ

  function advice(h) {

    if(h.type===2) {
      return "Проверь нормативность; в цитате или речи персонажа отклонение может быть намеренным.";
    }

    if(h.type===3 || h.type===5) {
      return "Проверь смысл, сочетаемость и стилистическую мотивацию.";
    }

    if(h.type===4) {
      return "Значение и функция зависят от контекста. Не исправляй автоматически.";
    }

    return context.value==="Дружеская переписка"
      || context.value==="Художественный текст"

      ? "Может быть уместно: учитывай адресата, замысел и экспрессию."

      : "Проверь, соответствует ли единица жанру; возможно, нужен нейтральный вариант.";
  }

  const options = [
    "Не оценено",
    "Уместно",
    "Неуместно",
    "Недостаточно контекста"
  ];

  // КАРТОЧКА РЕЧЕВОЙ ЭКСПЕРТИЗЫ

  function hitCard(h,i) {

    return `

      <div class="sc-hit">

        <span
          class="sc-chip"
          style="background:${types[h.type][1]}"
        >
          ${types[h.type][0]}
        </span>

        <h3>${i+1}. ${esc(h.word)}</h3>

        <p>
          <b>Подсказка:</b>
          ${esc(h.tip)}
        </p>

        <p class="sc-muted">
          ${advice(h)}
        </p>

        <label for="scV${i}">
          Экспертное решение
        </label>

        <select id="scV${i}">

          ${options.map((v,j)=>`
            <option value="${j}">
              ${v}
            </option>
          `).join("")}

        </select>

        <label for="scN${i}">
          Обоснование
        </label>

        <input
          id="scN${i}"
          class="sc-reason"
          style="
            width:100%;
            padding:10px;
            border:1px solid #D9AAA9;
            border-radius:10px;
            font:inherit
          "
          placeholder="Почему?"
          maxlength="300"
        >

      </div>

    `;
  }

  // ЗАПУСК АНАЛИЗА

  function run() {

    const d = scan(input.value.trim());

    if(!d.total) {
      out.textContent =
        "Введи текст, содержащий слова.";
      return;
    }

    out.innerHTML = `

      <div class="sc-expert">

        <h3>Результаты экспертизы</h3>

        ${stats(d)}

        <div class="sc-panel sc-text">
          ${highlighted(d)}
        </div>

        <div class="sc-row">

          ${types.map(([n,c])=>`

            <span
              class="sc-chip"
              style="background:${c}"
            >
              ${n}
            </span>

          `).join("")}

        </div>

        <div class="sc-panel">

          <h3>Распределение совпадений</h3>

          ${chart(d)}

          <p class="sc-muted">

            Диаграмма отражает число
            найденных фрагментов.

            Доля слов = число слов в совпадениях /
            общее число слов × 100%.

          </p>

        </div>

        <h3>Экспертные решения</h3>

        ${d.hits.length
          ? d.hits.map(hitCard).join("")
          : "<p>Совпадений нет. Это не подтверждает отсутствие ошибок.</p>"
        }

        <p
          id="scProgress"
          class="sc-muted"
        ></p>

        <div class="sc-panel">

          <h3>Лаборатория редактирования</h3>

          <label for="scEdited">
            Отредактированный текст
          </label>

          <textarea
            id="scEdited"
            maxlength="10000"
          ></textarea>

          <button class="sc-btn" id="scCompare">
            Сравнить тексты
          </button>

          <div id="scComparison"></div>

        </div>

        <div class="sc-panel">

          <h3>Экспертное заключение</h3>

          <label for="scConclusion">
            Твой вывод
          </label>

          <textarea
            id="scConclusion"
            placeholder="Что удалось выяснить? Какие изменения оправданы?"
            maxlength="2000"
          ></textarea>

          <button class="sc-btn" id="scReport">
            Сформировать отчёт
          </button>

          <div id="scReportBox"></div>

        </div>

      </div>

    `;

    $("scEdited").value = d.text;

    // СОХРАНЕНИЕ РЕШЕНИЙ УЧАЩЕГОСЯ

    const decisions = () => d.hits.map(
      (h,i)=>({
        word:h.word,
        status:Number($("scV"+i).value),
        note:$("scN"+i).value.trim()
      })
    );

    const progress = () => {

      $("scProgress").textContent =
        `Оценено фрагментов:
        ${decisions().filter(
          x=>x.status!==0
        ).length} из ${d.hits.length}`;

      $("scReportBox").replaceChildren();
    };

    d.hits.forEach((h,i)=>{

      $("scV"+i).addEventListener(
        "change",progress
      );

      $("scN"+i).addEventListener(
        "input",progress
      );

    });

    progress();

    $("scEdited").addEventListener(
      "input",()=>{

        $("scComparison").replaceChildren();

        $("scReportBox").replaceChildren();

      }
    );

    $("scConclusion").addEventListener(
      "input",
      ()=>$("scReportBox").replaceChildren()
    );

    // СРАВНЕНИЕ ДО И ПОСЛЕ

    $("scCompare").onclick = () => {

      const e = scan(
        $("scEdited").value.trim()
      );

      if(!e.total) {

        $("scComparison").textContent =
          "Введи отредактированный текст.";

        return;
      }

      $("scComparison").innerHTML = `

        <p>
          <b>До:</b>
          ${d.hits.length} фрагм. · ${pct(d)}
        </p>

        <p>
          <b>После:</b>
          ${e.hits.length} фрагм. · ${pct(e)}
        </p>

        <div class="sc-text">
          ${highlighted(e)}
        </div>

        <p class="sc-muted">

          Снижение частотности само по себе
          не доказывает улучшения текста.

        </p>

      `;

    };

    // ФОРМИРОВАНИЕ ЭКСПЕРТНОГО ОТЧЁТА

    $("scReport").onclick = () => {

      const a = decisions();

      const e = scan(
        $("scEdited").value.trim()
      );

      const report = [

        "LINGVO SCAN — учебное экспертное заключение",

        "Ситуация: "+context.value,

        "Исходный текст: "+d.text,

        `Слов: ${d.total};
        фрагментов: ${d.hits.length};
        доля слов в совпадениях: ${pct(d)}`,

        "Решения учащегося:",

        ...a.map(
          (x,i)=>`${i+1}. ${x.word}:
          ${options[x.status]}.
          ${x.note||"Без обоснования"}`
        ),

        "Отредактированный текст: "+e.text,

        `После редактирования:
        ${e.hits.length} фрагм.; ${pct(e)}`,

        "Вывод: "+(
          $("scConclusion").value.trim()
          ||"Не сформулирован"
        ),

        "Примечание: словарный поиск ограничен; результаты не являются автоматической оценкой грамотности."

      ].join("\n");

      const box = $("scReportBox");

      box.innerHTML = `

        <label for="scReportText">
          Готовый отчёт
        </label>

        <textarea
          id="scReportText"
          readonly
        ></textarea>

        <button
          class="sc-btn sc-alt"
          id="scCopy"
        >
          Копировать отчёт
        </button>

      `;

      $("scReportText").value = report;

      $("scCopy").onclick = async () => {

        try {

          await navigator.clipboard
            .writeText(report);

          $("scCopy").textContent =
            "Скопировано ✓";

        } catch {

          $("scReportText").select();

          $("scCopy").textContent =
            "Нажми Ctrl + C";

        }

      };

    };

  }

  // РАБОТА КНОПОК

  $("scAnalyze").onclick = run;

  $("scDemo").onclick = () => {

    input.value = demo;

    context.selectedIndex = 0;

    run();

  };

  [input,context].forEach(
    el=>el.addEventListener(
      el===input?"input":"change",
      ()=>{

        if(out.hasChildNodes()) {

          out.textContent =
            "Текст или ситуация изменились. Нажми «Провести анализ» снова.";

        }

      }
    )
  );


  // ==========================================
  // LINGVO SCAN — ДВА РЕЖИМА ЭКСПЕРТИЗЫ
  // ==========================================

  const modeBox = document.createElement("div");

  modeBox.className = "sc-panel";

  modeBox.innerHTML = `

    <label for="scMode">
      Режим экспертизы
    </label>

    <select id="scMode">

      <option value="study">
        Учебный режим
      </option>

      <option value="auto">
        Автоматическая экспертиза
      </option>

    </select>

    <p class="sc-muted" id="scModeHint"></p>

  `;

  root.querySelector(
    'label[for="scContext"]'
  ).before(modeBox);

  const mode = $("scMode");

  function updateMode() {

    $("scModeHint").textContent =
      mode.value === "auto"

      ? "Система сама сформирует предварительное заключение и рекомендации."

      : "Оценивай уместность самостоятельно. Используй примеры обоснований.";

  }

  updateMode();

  // ==========================================
  // АВТОМАТИЧЕСКОЕ ЗАКЛЮЧЕНИЕ
  // ==========================================

  function autoText(d) {

    const lines = [

      "Ситуация общения: " +
      context.value + ".",

      `В тексте ${d.total} слов;
      найдено фрагментов: ${d.hits.length}.
      Доля слов в совпадениях: ${pct(d)}.`

    ];

    if (!d.hits.length) {

      lines.push(
        "Совпадений с учебным словарём нет. Это не гарантирует отсутствия ошибок."
      );

    } else {

      types.forEach(([name], i) => {

        const hits = d.hits.filter(
          h => h.type === i
        );

        if (hits.length) {

          lines.push(

            name + " (" + hits.length + "): " +

            [...new Set(
              hits.map(
                h => "«" + h.word + "»"
              )
            )].join(", ") + "."

          );

        }

      });

      lines.push(
        "Чистота речи: доля совпадений не равна доле ошибок. Необходимо учитывать функцию каждого фрагмента."
      );

      if (d.hits.some(
        h => h.type === 0 || h.type === 1
      )) {

        lines.push(

          context.selectedIndex === 0 ||
          context.selectedIndex === 3

          ? "Стилистическая уместность: разговорные и сленговые единицы могут быть оправданы неофициальным общением или художественным замыслом."

          : "Стилистическая уместность: проверьте соответствие разговорных и сленговых единиц жанру. При необходимости используйте нейтральные эквиваленты."

        );

      }

      if (d.hits.some(h => h.type === 2)) {

        lines.push(
          "Нормативность: обнаружены формы, требующие проверки по литературной норме. Учитывайте цитирование и речь персонажей."
        );

      }

      if (d.hits.some(
        h => h.type === 3 || h.type === 5
      )) {

        lines.push(
          "Корректность: проверьте смысловую избыточность, лексическую сочетаемость и мотивацию повторов."
        );

      }

      if (d.hits.some(h => h.type === 4)) {

        lines.push(
          "Контекст: некоторые совпадения могут быть нормативными. Не заменяйте их без анализа значения и функции."
        );

      }

    }

    lines.push(
      "Итог: это предварительная словарная экспертиза, а не окончательная оценка грамотности."
    );

    return lines.join("\n\n");

  }

  // ==========================================
  // ПЕЧАТЬ И СОХРАНЕНИЕ ОТЧЁТА
  // ==========================================

  const printStyle =
    document.createElement("style");

  printStyle.textContent = `

    #scPrintSheet {
      display: none;
    }

    @media print {

      body > :not(#scPrintSheet) {
        display: none !important;
      }

      #scPrintSheet {

        display: block !important;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        color: #000;
        background: #fff;
        font: 12pt/1.5 Arial, sans-serif;
        margin: 0;

      }

    }

  `;

  document.head.append(printStyle);

  function printReport(text) {

    document.getElementById(
      "scPrintSheet"
    )?.remove();

    const sheet =
      document.createElement("pre");

    sheet.id = "scPrintSheet";

    sheet.textContent = text;

    document.body.append(sheet);

    window.print();

  }

  function addPrint(container, getText) {

    const button =
      document.createElement("button");

    button.type = "button";

    button.className = "sc-btn sc-alt";

    button.textContent =
      "Распечатать / сохранить PDF";

    button.onclick = () =>
      printReport(getText());

    container.append(button);

  }

  // ==========================================
  // АВТОМАТИЧЕСКИЙ РЕЖИМ
  // ==========================================

  function runAuto(d) {

    const conclusion = autoText(d);

    const recommendations = [

      ...new Map(

        d.hits.map(h => [

          norm(h.word) + h.type,

          h

        ])

      ).values()

    ];

    out.innerHTML = `

      <h3>
        Результаты автоматической экспертизы
      </h3>

      ${stats(d)}

      <div class="sc-panel sc-text">

        ${highlighted(d)}

      </div>

      <div class="sc-panel">

        <h3>Распределение совпадений</h3>

        ${chart(d)}

      </div>

      <div class="sc-panel">

        <h3>
          Рекомендации по редактированию
        </h3>

        ${recommendations.map(h => `

          <div class="sc-hit">

            <b>${esc(h.word)}</b>

            · ${esc(types[h.type][0])}

            <p>${esc(h.tip)}</p>

            <p class="sc-muted">
              ${esc(advice(h))}
            </p>

          </div>

        `).join("") ||

        "<p>Словарных совпадений нет.</p>"}

      </div>

      <div class="sc-panel" id="scAutoPanel">

        <span class="eyebrow">
          LINGVO SCAN / EXPERT REPORT
        </span>

        <h3>
          Автоматическое экспертное заключение
        </h3>

        <div class="sc-text">

          ${esc(conclusion)}

        </div>

        <label for="scAutoReport">

          Готовый отчёт

        </label>

        <textarea
          id="scAutoReport"
          readonly
        ></textarea>

        <div
          class="sc-row"
          id="scAutoActions"
        >

          <button
            class="sc-btn"
            id="scAutoCopy"
          >

            Копировать отчёт

          </button>

        </div>

      </div>

    `;

    const report = [

      "LINGVO SCAN — предварительная экспертиза",

      "Исходный текст: " + d.text,

      conclusion,

      "Рекомендации:",

      ...recommendations.map(

        h => h.word + ": " +
        h.tip + ". " + advice(h)

      )

    ].join("\n\n");

    $("scAutoReport").value = report;

    $("scAutoCopy").onclick = async () => {

      try {

        await navigator.clipboard
          .writeText(report);

        $("scAutoCopy").textContent =
          "Скопировано ✓";

      } catch {

        $("scAutoReport").select();

        $("scAutoCopy").textContent =
          "Скопируй выделенный текст";

      }

    };

    addPrint(
      $("scAutoActions"),
      () => report
    );

  }

  // ==========================================
  // УЧЕБНЫЙ РЕЖИМ
  // ==========================================

  function runPlus() {

    const d = scan(input.value.trim());

    if (!d.total) {

      out.textContent =
        "Введи текст, содержащий слова.";

      return;

    }

    if (mode.value === "auto") {

      runAuto(d);

      return;

    }

    run();

    // ПРИМЕРЫ ОБОСНОВАНИЙ

    d.hits.forEach((h, i) => {

      const details =
        document.createElement("details");

      const summary =
        document.createElement("summary");

      summary.textContent =
        "Как обосновать решение?";

      const p =
        document.createElement("p");

      p.textContent =

        "Образец рассуждения: «" +

        h.word + "» — " +

        types[h.type][0].toLowerCase() +

        " (предварительная классификация). " +

        advice(h) +

        " Например: «Единица уместна, если выполняет выразительную функцию в данном контексте; иначе необходима замена». Уточни свой вывод по тексту.";

      details.append(summary, p);

      $("scN" + i).after(details);

    });

    // АВТОМАТИЧЕСКАЯ ПОМОЩЬ С ВЫВОДОМ

    const help =
      document.createElement("button");

    help.type = "button";

    help.className = "sc-btn sc-alt";

    help.textContent =
      "Подставить черновик вывода";

    help.onclick = () => {

      if (

        $("scConclusion").value.trim()

        && !confirm(
          "Заменить текущий вывод черновиком?"
        )

      ) return;

      $("scConclusion").value =
        autoText(d);

      $("scConclusion").dispatchEvent(
        new Event("input")
      );

    };

    $("scConclusion").after(help);

    // ПЕЧАТЬ УЧЕБНОГО ОТЧЁТА

    const oldReport =
      $("scReport").onclick;

    $("scReport").onclick = () => {

      oldReport();

      addPrint(

        $("scReportBox"),

        () => $("scReportText").value

      );

    };

  }

  // ==========================================
  // ПОДКЛЮЧЕНИЕ ОБНОВЛЁННЫХ ФУНКЦИЙ
  // ==========================================

  $("scAnalyze").onclick = runPlus;

  $("scDemo").onclick = () => {

    input.value = demo;

    context.selectedIndex = 0;

    runPlus();

  };

  mode.onchange = () => {

    updateMode();

    out.textContent =

      "Режим изменён. Нажми «Провести анализ».";

  };

})();


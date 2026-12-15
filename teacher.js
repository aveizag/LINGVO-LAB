
(() => {
  "use strict";

  if(document.getElementById("lhApp")) return;

  const $ = id => document.getElementById(id);
  const old = $("teacher");

  const root =
    old?.tagName === "SECTION"
    && !old.closest("#modules")
    ? old : document.createElement("section");

  if(!root.isConnected){

    root.id = old ? "teacher-lab" : "teacher";
    root.className = "section panel";

    const prev =
      $("liApp")?.closest("section")
      || $("ltApp")?.closest("section");

    if(prev) prev.after(root);

    else (document.querySelector("main")
      || document.body).append(root);

  }

  root.style.scrollMarginTop = "100px";

  // ==========================================
  // LINGVO TEACHER
  // МЕТОДИЧЕСКИЙ КАБИНЕТ ПРЕПОДАВАТЕЛЯ
  // ==========================================

  const G = [

    "Языковые нормы",
    "Классификация языковых единиц",
    "Стилистическая уместность",
    "Чистота и корректность речи",
    "Редактирование и интерпретация"

  ];

  const M = {

    COURT:15,
    ROLE:20,
    QUEST:30

  };

  const KEY = "lingvo.teacher.import.v1";

  const HEAD = [

    "Код",
    "До /25",
    "После /25",
    "Изменение баллов",
    "Изменение п.п.",

    ...G.flatMap(g=>[
      g+" до /5",
      g+" после /5"
    ])

  ];

  const esc = x => String(x??"").replace(
    /[&<>"']/g,
    c=>({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#39;"
    }[c])
  );

  const valid = c =>

    typeof c === "string"

    && /^[A-ZА-ЯЁ0-9][A-ZА-ЯЁ0-9_-]{2,23}$/
      .test(c);

  const num = (v,max) =>

    Number.isInteger(v)
    && v>=0
    && v<=max;

  const fmt = n => n==null

    ? "—"

    : n.toLocaleString("ru-RU",{
        maximumFractionDigits:2
      });

  const sign = n => n==null

    ? "—"

    : (n>0?"+":"")+fmt(n);

  const avg = a => a.length

    ? a.reduce((x,y)=>x+y,0)/a.length

    : null;

  let storageOK = true;
  let imported = [];
  let tab = "monitor";
  let demo = false;
  let prefix = "";
  let message = "";
  let report = "";
  let conflicts = [];

  // ==========================================
  // ХРАНЕНИЕ И ПРОВЕРКА ДАННЫХ
  // ==========================================

  function read(key){

    try{

      const v=JSON.parse(
        localStorage.getItem(key)||"[]"
      );

      return Array.isArray(v)?v:[];

    }catch{

      storageOK=false;
      return [];

    }

  }

  function stage(r){

    if(r==null)return null;

    if(

      !Array.isArray(r.scores)

      || r.scores.length!==5

      || !r.scores.every(n=>num(n,5))

      || r.points!==r.scores.reduce(
        (a,b)=>a+b,0
      )

    )throw Error(
      "Некорректные баллы диагностики."
    );

    return {

      points:r.points,

      scores:r.scores.slice(),

      date:
        typeof r.date==="string"
        && Number.isFinite(Date.parse(r.date))
        ? r.date:null

    };

  }

  function game(r,code){

    if(

      !r
      || !Object.hasOwn(M,r.module)
      || r.code!==code
      || r.max!==M[r.module]
      || !num(r.points,r.max)

    )throw Error(
      "Некорректные игровые данные."
    );

    return {

      code,

      module:r.module,

      points:r.points,

      max:r.max,

      date:
        typeof r.date==="string"
        && Number.isFinite(Date.parse(r.date))
        ? r.date:null,
      ...(r.source==="protocol-recovery"?{
        source:"protocol-recovery",
        restoredAt:typeof r.restoredAt==="string"&&Number.isFinite(Date.parse(r.restoredAt))?r.restoredAt:null
      }:{})

    };

  }

  function clean(r){

    if(!r||!valid(r.code))

      throw Error(
        "Некорректный код участника."
      );

    const pre=stage(r.pre);
    const post=stage(r.post);

    if(post&&!pre)

      throw Error(
        "Нет входного результата."
      );

    if(r.games!=null&&!Array.isArray(r.games))

      throw Error(
        "Неверный формат игр."
      );

    const games=(r.games||[]).map(
      x=>game(x,r.code)
    );

    if(

      new Set(
        games.map(x=>x.module)
      ).size!==games.length

    )throw Error(
      "Дубли игровых модулей."
    );

    if(!pre&&!post&&!games.length)

      throw Error("Нет результатов.");

    return {

      code:r.code,
      pre,
      post,
      games

    };

  }

  // ==========================================
  // ОБЪЕДИНЕНИЕ РЕЗУЛЬТАТОВ
  // ==========================================

  function merge(a,b){

    if(!a)return b;

    const r={

      ...a,

      games:a.games.slice()

    };

    for(const k of ["pre","post"]){

      if(

        a[k]&&b[k]

        && JSON.stringify(a[k].scores)
          !==JSON.stringify(b[k].scores)

      )throw Error(
        "Конфликт результатов: "+a.code
      );

      if(

        a[k]?.date&&b[k]?.date

        && Date.parse(a[k].date)
          !==Date.parse(b[k].date)

      )throw Error(
        "Разные даты попытки: "+a.code
      );

      r[k]=a[k]?.date

        ? a[k]

        : (b[k]||a[k]);

    }

    for(const g of b.games){

      const i=r.games.findIndex(
        x=>x.module===g.module
      );

      if(i<0)r.games.push(g);

      else if(

        Date.parse(g.date||0)

        >Date.parse(r.games[i].date||0)

      )r.games[i]=g;

    }

    return r;

  }

  imported=read(KEY).flatMap(r=>{

    try{return [clean(r)];}

    catch{return [];}

  });

  function all(){

    const map=new Map();
    const bad=new Set();

    conflicts=[];

    function add(r){

      try{

        const x=clean(r);

        map.set(
          x.code,
          merge(map.get(x.code),x)
        );

      }catch(e){

        if(valid(r?.code))bad.add(r.code);

        conflicts.push(e.message);

      }

    }

    read("lingvo.test.v1").forEach(

      r=>add({...r,games:[]})

    );

    read("lingvo.id.games.v1").forEach(

      g=>add({

        code:g.code,

        games:[g]

      })

    );

    imported.forEach(add);

    return [...map.values()]

      .filter(r=>!bad.has(r.code))

      .sort((a,b)=>
        a.code.localeCompare(b.code)
      );

  }

  function rows(){

    return all().filter(r=>

      (demo||!r.code.startsWith("DEMO"))

      && r.code.startsWith(prefix)

    );

  }

  // ==========================================
  // СТАТИСТИЧЕСКАЯ ОБРАБОТКА
  // ==========================================

  function stats(r){

    const paired=r.filter(
      x=>x.pre&&x.post
    );

    const diff=paired.map(
      x=>x.post.points-x.pre.points
    );

    return {

      n:r.length,

      pre:r.filter(x=>x.pre).length,

      post:r.filter(x=>x.post).length,

      p:paired.length,

      a:avg(paired.map(x=>x.pre.points)),

      b:avg(paired.map(x=>x.post.points)),

      d:avg(diff),

      up:diff.filter(n=>n>0).length,

      same:diff.filter(n=>n===0).length,

      down:diff.filter(n=>n<0).length,

      ga:G.map((_,i)=>

        avg(paired.map(
          x=>x.pre.scores[i]
        ))

      ),

      gb:G.map((_,i)=>

        avg(paired.map(
          x=>x.post.scores[i]
        ))

      )

    };

  }

  function save(){

    try{

      localStorage.setItem(
        KEY,
        JSON.stringify(imported)
      );

    }catch{

      storageOK=false;

    }

  }

  // ==========================================
  // ИМПОРТ CSV ИЗ LINGVO TEST
  // ==========================================

  function parseCSV(text){

    const out=[];

    let row=[];
    let s="";
    let q=false;

    text=text.replace(/^\uFEFF/,"");

    for(let i=0;i<text.length;i++){

      const c=text[i];

      if(c==='"'){

        if(q&&text[i+1]==='"'){

          s+='"';
          i++;

        }else q=!q;

      }else if(!q&&c===";"){

        row.push(s);
        s="";

      }else if(
        !q&&(c==="\n"||c==="\r")
      ){

        if(c==="\r"&&text[i+1]==="\n")
          i++;

        row.push(s);

        if(row.some(Boolean))out.push(row);

        row=[];
        s="";

      }else s+=c;

    }

    if(q)throw Error(
      "Незакрытая кавычка CSV."
    );

    row.push(s);

    if(row.some(Boolean))out.push(row);

    if(

      JSON.stringify(out.shift())
      !==JSON.stringify(HEAD)

    )throw Error(
      "Нужен исходный CSV из LINGVO TEST."
    );

    if(!out.length)

      throw Error(
        "CSV не содержит участников."
      );

    const integer=s=>{

      if(!/^\d+$/.test(s))

        throw Error("Неверное число CSV.");

      return Number(s);

    };

    return out.map(r=>{

      if(r.length!==HEAD.length)

        throw Error(
          "Неверное число столбцов CSV."
        );

      const p=integer(r[1]);

      const a=G.map(
        (_,i)=>integer(r[5+2*i])
      );

      const b=r[2]===""

        ? null

        : {

          points:integer(r[2]),

          scores:G.map(
            (_,i)=>integer(r[6+2*i])
          )

        };

      if(

        b&&(r[3]!==String(b.points-p)

        || r[4]!==String((b.points-p)*4))

      )throw Error(
        "Неверная динамика CSV."
      );

      if(

        !b&&(r[3]||r[4]

        || G.some((_,i)=>r[6+2*i]))

      )throw Error(
        "Неполный итоговый результат CSV."
      );

      return clean({

        code:r[0],

        pre:{

          points:p,

          scores:a

        },

        post:b,

        games:[]

      });

    });

  }

  // ==========================================
  // ЗАГРУЗКА ФАЙЛОВ CSV И JSON
  // ==========================================

  async function loadFiles(files){

    let added=0;
    let errors=[];

    for(const file of files){

      try{

        if(file.size>2000000)

          throw Error("Файл больше 2 МБ.");

        const text=await file.text();

        let batch;

        if(/\.json$/i.test(file.name)){

          const p=JSON.parse(
            text.replace(/^\uFEFF/,"")
          );

          if(p.schema!=="lingvo-passport-v1")

            throw Error(
              "Нужен JSON из LINGVO ID."
            );

          batch=[clean(p)];

        }else if(/\.csv$/i.test(file.name)){

          batch=parseCSV(text);

        }else{

          throw Error(
            "Допустимы CSV и JSON."
          );

        }

        const current=new Map(

          all().map(r=>[r.code,r])

        );

        const next=new Map(

          imported.map(r=>[r.code,r])

        );

        for(const x of batch){

          current.set(

            x.code,

            merge(current.get(x.code),x)

          );

          next.set(

            x.code,

            merge(next.get(x.code),x)

          );

        }

        imported=[...next.values()];

        added+=batch.length;

        save();

      }catch(e){

        errors.push(

          file.name+": "+e.message

        );

      }

    }

    message=

      "Обработано записей: "+added+". "

      +"Повторный импорт не увеличивает число участников."

      +(errors.length

        ?" Отклонено: "+errors.join("; ")

        :"");

    render();

  }

  // ==========================================
  // ЭКСПОРТ ЧИСЛОВЫХ ДАННЫХ
  // ==========================================

  function download(name,text,type){

    const u=URL.createObjectURL(

      new Blob([text],{type})

    );

    const a=document.createElement("a");

    a.href=u;
    a.download=name;

    document.body.append(a);

    a.click();
    a.remove();

    setTimeout(
      ()=>URL.revokeObjectURL(u),
      1000
    );

  }

  function exportCSV(r){

    const csv=[

      HEAD,

      ...r.filter(x=>x.pre).map(x=>[

        x.code,

        x.pre.points,

        x.post?.points??"",

        x.post
          ?x.post.points-x.pre.points
          :"",

        x.post
          ?4*(x.post.points-x.pre.points)
          :"",

        ...x.pre.scores.flatMap(

          (n,i)=>[n,x.post?.scores[i]??""]

        )

      ])

    ].map(row=>

      row.map(x=>

        '"'+String(x)
          .replace(/"/g,'""')+'"'

      ).join(";")

    ).join("\r\n");

    download(

      "lingvo-class.csv",

      "\uFEFF"+csv,

      "text/csv;charset=utf-8"

    );

  }

  // ==========================================
  // МЕТОДИЧЕСКАЯ КОПИЛКА
  // ==========================================

  const methods=[

    [

      "BASE",

      "Актуализация понятий",

      "5–8 мин",

      "Найти термин, объяснить определение и привести собственный пример.",

      "Различает понятия; объясняет термин своими словами."

    ],

    [

      "SCAN",

      "Проблемный анализ текста",

      "10–15 мин",

      "Исследовать текст, проверить словарные совпадения, обосновать правки.",

      "Различает совпадение и ошибку; сохраняет смысл при редактировании."

    ],

    [

      "COURT",

      "Дискуссия и аргументация",

      "10–15 мин",

      "Рассмотреть речевое дело, сопоставить аргументы, вынести решение.",

      "Учитывает норму и контекст; обосновывает решение."

    ],

    [

      "ROLE",

      "Коммуникативный тренинг",

      "10–15 мин",

      "Выбрать реплику и самостоятельно адаптировать её к адресату.",

      "Сохраняет цель общения; выбирает уместный регистр."

    ],

    [

      "QUEST",

      "Проблемно-игровое обучение",

      "10–20 мин",

      "Найти улику, классифицировать явление и восстановить документ.",

      "Находит значимый фрагмент; объясняет характер правки."

    ],

    [

      "TEST",

      "Диагностическое оценивание",

      "По индивидуальному темпу участников",

      "Провести входную или итоговую диагностику без подсказок.",

      "Выбирает нормативные и контекстуально уместные варианты."

    ],

    [

      "ID",

      "Рефлексия и индивидуализация",

      "5–8 мин",

      "Изучить речевой паспорт и выбрать направление дальнейшей работы.",

      "Интерпретирует собственный результат; формулирует учебную цель."

    ]

  ];

  // ==========================================
  // КРИТЕРИИ И ДЕСКРИПТОРЫ
  // ==========================================

  const rubric=[

    [

      "Нормативность",

      "Распознаёт нарушение и предлагает нормативную форму."

    ],

    [

      "Классификация",

      "Называет явление и объясняет его признаки."

    ],

    [

      "Уместность",

      "Учитывает адресата, жанр и коммуникативную цель."

    ],

    [

      "Чистота речи",

      "Различает немотивированное употребление и функционально оправданные единицы."

    ],

    [

      "Редактирование",

      "Исправляет фрагмент без искажения исходного смысла."

    ]

  ];

  // ==========================================
  // ДИЗАЙН PEACH & CHERRY
  // ==========================================

  const style=document.createElement("style");

  style.textContent=`

    #lhApp {
      color:#492B39;
      line-height:1.55;
      text-align:left;
      width:100%;
    }

    #lhApp * {
      box-sizing:border-box;
    }

    #lhApp .h-banner {
      background:linear-gradient(
        135deg,#492B39,#9D405A
      );
      color:#FFF8F2;
      border-radius:24px;
      padding:28px;
    }

    #lhApp .h-banner h2 {
      font:normal clamp(
        30px,5vw,54px
      ) Georgia;
      color:#FFF8F2;
      margin:10px 0;
    }

    #lhApp .h-banner p {
      color:#F8D9CF;
    }

    #lhApp .h-panel {
      background:#FFF8F2;
      border:1px solid #EBCDC6;
      border-radius:18px;
      padding:18px;
      margin:14px 0;
      overflow-wrap:anywhere;
    }

    #lhApp .h-paper {
      background:#F5E8D8;
      border-radius:12px;
      padding:14px;
      margin:8px 0;
    }

    #lhApp .h-grid {
      display:grid;
      grid-template-columns:
        repeat(2,minmax(0,1fr));
      gap:10px;
    }

    #lhApp .h-row {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      align-items:center;
      margin:10px 0;
    }

    #lhApp .h-btn {
      font:inherit;
      padding:10px 15px;
      min-height:44px;
      border:1px solid #9D405A;
      border-radius:24px;
      background:#9D405A;
      color:white;
      cursor:pointer;
    }

    #lhApp .h-alt {
      background:#FFF8F2;
      color:#9D405A;
    }

    #lhApp .h-btn:disabled {
      opacity:.5;
      cursor:default;
    }

    #lhApp .h-muted {
      font-size:13px;
      color:#79505D;
    }

    #lhApp .h-kicker {
      font-size:11px;
      font-weight:bold;
      letter-spacing:1.3px;
    }

    #lhApp .h-num {
      font:normal 34px Georgia;
      color:#9D405A;
    }

    #lhApp .h-field {
      width:100%;
      background:white;
      border:1px solid #D9AAA9;
      border-radius:10px;
      padding:10px;
      color:#492B39;
      font:inherit;
    }

    #lhApp input[type=checkbox] {
      accent-color:#9D405A;
    }

    #lhApp .h-track {
      height:9px;
      background:#EEDFD8;
      border-radius:8px;
      overflow:hidden;
      margin:4px 0 9px;
    }

    #lhApp .h-track div {
      height:100%;
    }

    #lhApp .h-scroll {
      overflow:auto;
    }

    #lhApp table {
      border-collapse:collapse;
      width:100%;
      font-size:13px;
    }

    #lhApp th,
    #lhApp td {
      border-bottom:1px solid #EBCDC6;
      padding:9px;
      text-align:left;
      white-space:nowrap;
    }

    #lhApp summary {
      cursor:pointer;
      font-weight:bold;
      color:#9D405A;
    }

    #lhApp pre {
      font:inherit;
      white-space:pre-wrap;
      overflow-wrap:anywhere;
    }

    #lhApp [hidden] {
      display:none!important;
    }

    @media(max-width:650px){

      #lhApp .h-grid {
        grid-template-columns:1fr;
      }

      #lhApp .h-banner,
      #lhApp .h-panel {
        padding:14px;
      }

    }

  `;

  document.head.append(style);

  // ==========================================
  // ГЛАВНЫЙ ЭКРАН КАБИНЕТА
  // ==========================================

  root.innerHTML=`

    <div id="lhApp">

      <div class="h-banner">

        <span class="h-kicker">

          LINGVO TEACHER / METHODICAL SPACE

        </span>

        <h2>Искусство обучать.</h2>

        <p>

          Наблюдай. Анализируй. Развивай.

        </p>

      </div>

      <div class="h-panel">

        <div id="lhNav"
          class="h-row">
        </div>

        <p class="h-muted">

          Локальный кабинет без авторизации.
          Не вводите имена и другие персональные данные участников.
          Данные не отправляются на сервер.

        </p>

      </div>

      <div id="lhBody"></div>

    </div>

  `;

  const body=$("lhBody");

  const tabs={

    monitor:"Мониторинг",

    journal:"Журнал",

    import:"Импорт",

    methods:"Методическая копилка",

    lesson:"Конструктор занятия",

    report:"Апробация"

  };

  const button=(id,text,alt=false)=>`

    <button type="button"
      id="${id}"
      class="h-btn ${alt?"h-alt":""}">

      ${text}

    </button>

  `;

  const on=(id,fn)=>{

    if($(id))$(id).onclick=fn;

  };

  const card=(title,value,desc="")=>`

    <div class="h-paper">

      <b>${title}</b>

      <div class="h-num">

        ${value}

      </div>

      <span class="h-muted">

        ${desc}

      </span>

    </div>

  `;

  const bar=(v,c)=>`

    <div class="h-track">

      <div style="
        width:${v==null?0:v*20}%;
        background:${c}
      ">
      </div>

    </div>

  `;

  // ==========================================
  // ФИЛЬТРАЦИЯ ГРУППЫ
  // ==========================================

  function filterUI(){

    return `

      <div class="h-panel">

        <label for="lhPrefix">

          Префикс кодов группы
          (необязательно)

        </label>

        <input class="h-field"
          id="lhPrefix"
          value="${esc(prefix)}"
          placeholder="Например, 8А">

        <div class="h-row">

          <label>

            <input type="checkbox"
              id="lhDemo"
              ${demo?"checked":""}>

            Включить DEMO

          </label>

          ${button(
            "lhFilter",
            "Применить"
          )}

          ${button(
            "lhRefresh",
            "Обновить",
            true
          )}

        </div>

        <p class="h-muted">

          Фильтр применяется
          к мониторингу, журналу и отчёту.
          Конфликтующие коды исключаются.

        </p>

      </div>

    `;

  }

  function warning(){

    return (

      !storageOK

        ? `<p class="h-muted">

            Хранилище недоступно
            или повреждено.
            Экспортируйте нужные данные.

          </p>`

        : ""

    )+(

      conflicts.length

        ? `<p class="h-muted">

            Исключены конфликтующие
            или повреждённые записи:

            ${esc(
              [...new Set(conflicts)].join("; ")
            )}.

            Проверьте исходные файлы.

          </p>`

        : ""

    );

  }

  // ==========================================
  // АВТОМАТИЧЕСКИЙ НАУЧНЫЙ ОТЧЁТ
  // ==========================================

  function reportText(s){

    const weakest=s.p

      ? G.filter(

          (_,i)=>s.gb[i]===Math.min(...s.gb)

        )

      : [];

    return [

      "LINGVO LAB — отчёт по результатам апробации",

      "Дата формирования: "+
        new Date().toLocaleDateString("ru-RU"),

      "Фильтр: "+(prefix||"все коды")

        +"; DEMO: "+(
          demo?"включены":"исключены"
        ),

      "Участников с данными: "+s.n

        +". Входной тест: "+s.pre

        +". Итоговый: "+s.post

        +". Обе диагностики: "+s.p+".",

      s.p

        ? "Сопоставимая группа (n="+s.p

          +"): средний балл до — "

          +fmt(s.a)+"/25 ("

          +fmt(s.a*4)+"%); после — "

          +fmt(s.b)+"/25 ("

          +fmt(s.b*4)+"%). Изменение: "

          +sign(s.d)+" балл.; "

          +sign(s.d*4)+" п. п."

        : "Парных данных недостаточно для расчёта динамики.",

      s.p

        ? "Положительная динамика: "+s.up

          +"; без изменений: "+s.same

          +"; отрицательная: "+s.down+"."

        : "",

      ...G.map((g,i)=>

        g+": "+fmt(s.ga[i])

        +" → "+fmt(s.gb[i])+" /5."

      ),

      s.p

        ? "Направления для дальнейшей работы: "

          +weakest.join("; ")+"."

        : "",

      "Организация апробации (состав группы, сроки, условия и фактическое использование модулей) описывается преподавателем отдельно.",

      "Ограничения: авторские нестандартизированные тесты; сравнительная сложность не подтверждена; без контрольной группы динамика не доказывает причинного эффекта. Данные незавершённых пар исключены из сравнительных средних.",

      conflicts.length

        ? "Имеются исключённые конфликтующие или повреждённые записи."

        : ""

    ].filter(Boolean).join("\n\n");

  }

  // ==========================================
  // ПЕЧАТЬ И КОПИРОВАНИЕ
  // ==========================================

  function print(text){

    const w=window.open("","_blank");

    if(!w){

      message=

        "Окно печати заблокировано. Скопируйте текст.";

      if($("lhNotice"))

        $("lhNotice").textContent=message;

      return;

    }

    w.opener=null;

    w.document.title="LINGVO TEACHER";

    const s=w.document.createElement("style");

    s.textContent=`

      body {
        font:14px/1.6 Arial;
        margin:30px;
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

    const b=w.document.createElement("button");

    b.textContent=

      "Печать / сохранить PDF";

    b.onclick=()=>w.print();

    const p=w.document.createElement("pre");

    p.textContent=text;

    w.document.body.append(b,p);

  }

  async function copy(text){

    try{

      await navigator.clipboard.writeText(text);

      if($("lhNotice"))

        $("lhNotice").textContent="Скопировано.";

    }catch{

      const t=$("lhFallback");

      if(t){

        t.hidden=false;

        t.value=text;

        t.select();

      }

    }

  }

  const actions=()=>`

    <div class="h-row">

      ${button(
        "lhCopy",
        "Копировать"
      )}

      ${button(
        "lhPrint",
        "Печать / PDF",
        true
      )}

    </div>

    <textarea class="h-field"
      rows="7"
      id="lhFallback"
      readonly hidden>
    </textarea>

    <p id="lhNotice"
      aria-live="polite">
    </p>

  `;

  // ==========================================
  // НАСТРОЙКИ КОНСТРУКТОРА ЗАНЯТИЯ
  // ==========================================

  let lesson={

    topic:"Взаимодействие литературной и нелитературной речи",

    grade:"Индивидуальная работа или группа",

    duration:45,

    module:"SCAN"

  };

  // ==========================================
  // ОТОБРАЖЕНИЕ РАЗДЕЛОВ
  // ==========================================

  function render(){

    $("lhNav").innerHTML=

      Object.entries(tabs).map(([k,v])=>`

        <button type="button"
          class="h-btn ${tab===k?"":"h-alt"}"
          data-tab="${k}"
          aria-pressed="${tab===k}">

          ${v}

        </button>

      `).join("");

    $("lhNav").querySelectorAll("button")

      .forEach(b=>b.onclick=()=>{

        tab=b.dataset.tab;

        render();

      });

    const r=rows();

    const s=stats(r);

    let html="";

    if(

      ["monitor","journal","report"]
        .includes(tab)

    )html+=filterUI();

    // ========================================
    // РАЗДЕЛ 1. МОНИТОРИНГ
    // ========================================

    if(tab==="monitor")html+=`

      <div class="h-panel">

        <h3>Мониторинг группы</h3>

        <div class="h-grid">

          ${card(

            "Участники",

            s.n,

            "С диагностикой или игровой записью"

          )}

          ${card(

            "Обе диагностики",

            s.p,

            "Вход: "+s.pre+"; итог: "+s.post

          )}

          ${card(

            "Средний балл до",

            fmt(s.a),

            s.p

              ?"Из 25; только парные данные"

              :"Нет парных данных"

          )}

          ${card(

            "Средний балл после",

            fmt(s.b),

            s.p

              ?"Из 25; только парные данные"

              :"Нет парных данных"

          )}

        </div>

        <h3>

          Динамика:
          ${sign(s.d)} балл. /

          ${sign(
            s.d==null?null:s.d*4
          )} п. п.

        </h3>

        ${s.p?`

          <p>

            Рост: ${s.up}

            · Без изменений: ${s.same}

            · Снижение: ${s.down}

          </p>

          ${G.map((g,i)=>`

            <div class="h-paper">

              <b>${g}</b>

              <div>

                До: ${fmt(s.ga[i])}/5

              </div>

              ${bar(
                s.ga[i],
                "#D9AAA9"
              )}

              <div>

                После: ${fmt(s.gb[i])}/5

              </div>

              ${bar(
                s.gb[i],
                "#9D405A"
              )}

            </div>

          `).join("")}

        `:`

          <p>

            Сравнение появится
            после получения хотя бы одной
            полной пары результатов.

          </p>

        `}

        ${warning()}

      </div>

    `;

    // ========================================
    // РАЗДЕЛ 2. ЭЛЕКТРОННЫЙ ЖУРНАЛ
    // ========================================

    if(tab==="journal")html+=`

      <div class="h-panel">

        <h3>Электронный журнал</h3>

        <div class="h-scroll">

          <table>

            <thead>

              <tr>

                ${[

                  "Код",

                  "До /25",

                  "После /25",

                  "Δ балл.",

                  "COURT /15",

                  "ROLE /20",

                  "QUEST /30"

                ].map(x=>`

                  <th>${x}</th>

                `).join("")}

              </tr>

            </thead>

            <tbody>

              ${r.map(x=>`

                <tr>

                  <td>${esc(x.code)}</td>

                  <td>

                    ${x.pre?.points??"—"}

                  </td>

                  <td>

                    ${x.post?.points??"—"}

                  </td>

                  <td>

                    ${sign(

                      x.pre&&x.post

                        ?x.post.points-x.pre.points

                        :null

                    )}

                  </td>

                  ${Object.keys(M).map(k=>`

                    <td>

                      ${x.games.find(
                        g=>g.module===k
                      )?.points??"—"}${x.games.find(g=>g.module===k)?.source==="protocol-recovery"?" (восст.)":""}

                    </td>

                  `).join("")}

                </tr>

              `).join("")}

            </tbody>

          </table>

        </div>

        ${r.length?"":`

          <p>

            Нет записей
            по выбранному фильтру.

          </p>

        `}

        <p class="h-muted">

          «—» означает отсутствие данных,
          а не нулевой балл.
          CSV включает только
          диагностические баллы,
          игровые показатели остаются
          в журнале и JSON паспорта.

        </p>

        ${button(
          "lhCSV",
          "Экспорт диагностики CSV"
        )}

        ${warning()}

      </div>

    `;

    // ========================================
    // РАЗДЕЛ 3. ИМПОРТ РЕЗУЛЬТАТОВ
    // ========================================

    if(tab==="import")html+=`

      <div class="h-panel">

        <h3>Импорт результатов</h3>

        <p>

          Выберите оригинальные CSV из TEST
          и JSON из ID.
          Можно выбрать несколько файлов
          сразу.
          Максимум 2 МБ на файл.

        </p>

        <input class="h-field"
          type="file"
          id="lhFiles"
          accept=".csv,.json"
          multiple>

        <div class="h-row">

          ${button(
            "lhLoad",
            "Загрузить"
          )}

          ${button(
            "lhClear",
            "Очистить импорт",
            true
          )}

        </div>

        <p id="lhImportMsg"
          aria-live="polite">

          ${esc(message)}

        </p>

        <p>

          Импортированных кодов:
          ${imported.length}

        </p>

        <p class="h-muted">

          Совпадающие записи объединяются.

          Разные диагностические попытки
          под одним кодом не перезаписываются.

          Очистка удаляет только
          импортированные копии,
          не TEST и ID.

        </p>

        ${warning()}

      </div>

    `;

    // ========================================
    // РАЗДЕЛ 4. МЕТОДИЧЕСКАЯ КОПИЛКА
    // ========================================


if(tab==="methods") {

  const levels = [

    [
      "Определяет соответствие языковым нормам",

      "Правильно выявляет нарушения литературной нормы и предлагает нормативные варианты.",

      "Выявляет нарушения частично или допускает неточности при их исправлении.",

      "Не выявляет нарушения литературной нормы или предлагает неверные варианты."
    ],

    [
      "Классифицирует языковые единицы",

      "Правильно определяет тип языковых единиц и объясняет их характерные признаки.",

      "Частично классифицирует языковые единицы или недостаточно объясняет их признаки.",

      "Не определяет тип языковых единиц или классифицирует их неверно."
    ],

    [
      "Определяет стилистическую уместность",

      "Правильно оценивает уместность языковых единиц с учётом адресата, ситуации и цели общения.",

      "Определяет уместность частично, учитывая не все компоненты речевой ситуации.",

      "Не учитывает речевую ситуацию или неверно определяет стилистическую уместность."
    ],

    [
      "Оценивает чистоту и корректность речи",

      "Разграничивает речевые нарушения и контекстуально оправданные языковые единицы, аргументирует решение.",

      "Частично разграничивает речевые нарушения и оправданные употребления или недостаточно аргументирует решение.",

      "Не разграничивает речевые нарушения и контекстуально оправданные употребления."
    ],

    [
      "Редактирует текст",

      "Корректно исправляет речевые нарушения, сохраняя исходный смысл и стилистическую целостность текста.",

      "Исправляет нарушения частично или допускает отдельные смысловые и стилистические неточности.",

      "Не исправляет нарушения или существенно искажает исходное содержание текста."
    ]

  ];

  html += `

    <div class="h-panel">

      <h3>Методическая копилка</h3>

      ${methods.map(m=>`

        <details class="h-paper">

          <summary>
            LINGVO ${m[0]} — ${m[1]}
          </summary>

          <p>
            Ориентир по времени: ${m[2]}.
          </p>

          <p>
            <b>Задание:</b> ${m[3]}
          </p>

          <p>
            <b>Дескриптор:</b> ${m[4]}
          </p>

        </details>

      `).join("")}

      <h3>

        Рубрикатор оценивания самостоятельного
        лингвистического анализа текста

      </h3>

      <p>

        <b>Цель оценивания:</b>

        определить умение участника
        анализировать литературные
        и нелитературные языковые единицы,
        оценивать чистоту и корректность речи,
        аргументировать решения
        и редактировать текст.

      </p>

      <p>

        <b>Максимальный балл: 10.</b>

      </p>

      <style>

        #lhRubric {
          min-width:540px;
          table-layout:fixed;
          border-collapse:collapse;
        }

        #lhRubric th,
        #lhRubric td {
          white-space:normal;
          border:1px solid #D9AAA9;
          padding:10px;
          vertical-align:middle;
        }

        #lhRubric thead th {
          background:#9D405A;
          color:white;
        }

        #lhRubric th[scope="rowgroup"] {
          background:#F8D9CF;
        }

        #lhRubric td:last-child,
        #lhRubric th:last-child {
          text-align:center;
        }

        #lhRubric tfoot td {
          background:#F5E8D8;
          font-weight:bold;
        }

        #lhRubric tfoot td:first-child {
          text-align:left;
        }

      </style>

      <div class="h-scroll">

        <table id="lhRubric">

          <colgroup>

            <col style="width:29%">

            <col style="width:59%">

            <col style="width:12%">

          </colgroup>

          <thead>

            <tr>

              <th scope="col">

                Критерий оценивания

              </th>

              <th scope="col">

                Дескриптор. Обучающийся:

              </th>

              <th scope="col">

                Балл

              </th>

            </tr>

          </thead>

          ${levels.map(m=>`

            <tbody>

              ${m.slice(1).map((d,i)=>`

                <tr>

                  ${i===0?`

                    <th scope="rowgroup"
                      rowspan="3">

                      ${esc(m[0])}

                    </th>

                  `:""}

                  <td>${esc(d)}</td>

                  <td>${2-i}</td>

                </tr>

              `).join("")}

            </tbody>

          `).join("")}

          <tfoot>

            <tr>

              <td colspan="2">

                Максимальный балл

              </td>

              <td>10</td>

            </tr>

          </tfoot>

        </table>

      </div>

      <h3>Шкала оценивания</h3>

      <div class="h-scroll">

        <table>

          <thead>

            <tr>

              <th>Баллы</th>

              <th style="white-space:normal">

                Уровень сформированности
                оцениваемых умений

              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>9–10</td>

              <td>Высокий</td>

            </tr>

            <tr>

              <td>7–8</td>

              <td>Достаточный</td>

            </tr>

            <tr>

              <td>5–6</td>

              <td>Средний</td>

            </tr>

            <tr>

              <td>0–4</td>

              <td>Низкий</td>

            </tr>

          </tbody>

        </table>

      </div>

      <p class="h-muted">

        По каждому критерию выставляется
        один балл: 0, 1 или 2.

        Результаты пяти критериев
        суммируются.

        Рубрика и шкала авторские,
        не являются официальной шкалой
        или баллами TEST.

      </p>

    </div>

  `;

}

    // ========================================
    // РАЗДЕЛ 5. КОНСТРУКТОР ЗАНЯТИЯ
    // ========================================

    if(tab==="lesson")html+=`

      <div class="h-panel">

        <h3>Конструктор занятия</h3>

        <label for="lhTopic">

          Тема

        </label>

        <input class="h-field"
          id="lhTopic"
          maxlength="160"
          value="${esc(lesson.topic)}">

        <label for="lhGrade">

          Группа / формат обучения

        </label>

        <input class="h-field"
          id="lhGrade"
          maxlength="40"
          value="${esc(lesson.grade)}">

        <label for="lhDuration">

          Продолжительность
          (20–90 минут)

        </label>

        <input class="h-field"
          type="number"
          min="20"
          max="90"
          id="lhDuration"
          value="${lesson.duration}">

        <label for="lhModule">

          Основной модуль

        </label>

        <select class="h-field"
          id="lhModule">

          ${methods.filter(

            m=>!["TEST","ID"].includes(m[0])

          ).map(m=>`

            <option
              ${m[0]===lesson.module
                ?"selected":""}>

              ${m[0]}

            </option>

          `).join("")}

        </select>

        <div class="h-row">

          ${button(
            "lhBuild",
            "Составить план"
          )}

        </div>

        <p id="lhPlanError"></p>

        <div id="lhPlan"></div>

      </div>

    `;

    // ========================================
    // РАЗДЕЛ 6. АПРОБАЦИЯ
    // ========================================

    if(tab==="report"){

      report=reportText(s);

      html+=`

        <div class="h-panel">

          <h3>Отчёт по апробации</h3>

          <pre>${esc(report)}</pre>

          ${actions()}

          ${button(

            "lhCSV",

            "Экспорт числовых данных CSV",

            true

          )}

          ${warning()}

        </div>

      `;

    }

    body.innerHTML=html;

    // ========================================
    // ОБРАБОТЧИКИ КНОПОК
    // ========================================

    on("lhFilter",()=>{

      prefix=$("lhPrefix")
        .value.trim().toUpperCase();

      demo=$("lhDemo").checked;

      render();

    });

    on("lhRefresh",render);

    on("lhCSV",()=>exportCSV(r));

    on("lhCopy",()=>copy(report));

    on("lhPrint",()=>print(report));

    on("lhLoad",async()=>{

      const input=$("lhFiles");

      if(!input.files.length){

        $("lhImportMsg").textContent=

          "Выберите файлы.";

        return;

      }

      const files=[...input.files];

      $("lhLoad").disabled=true;

      await loadFiles(files);

    });

    on("lhClear",()=>{

      if(confirm(

        "Удалить только импортированные копии?"

      )){

        imported=[];

        save();

        message="Импорт очищен.";

        render();

      }

    });

    // ========================================
    // ГЕНЕРАЦИЯ ПЛАНА ЗАНЯТИЯ
    // ========================================

    on("lhBuild",()=>{

      const topic=$("lhTopic").value.trim();

      const grade=$("lhGrade").value.trim();

      const duration=Number(
        $("lhDuration").value
      );

      const module=$("lhModule").value;

      if(

        !topic

        || !grade

        || !Number.isInteger(duration)

        || duration<20

        || duration>90

      ){

        $("lhPlanError").textContent=

          "Укажите тему, группу или формат обучения и целое число минут от 20 до 90.";

        return;

      }

      lesson={

        topic,
        grade,
        duration,
        module

      };

      $("lhPlanError").textContent="";

      const m=methods.find(
        x=>x[0]===module
      );

      const start=Math.round(duration*.15);

      const theory=Math.round(duration*.2);

      const end=Math.round(duration*.15);

      const practice=
        duration-start-theory-end;

      const plan=[

        "LINGVO LAB — проект плана занятия",

        "Тема: "+topic,

        "Группа / формат обучения: "+grade,

        "Продолжительность: "+duration+" мин.",

        "Цель: анализировать языковые единицы с учётом нормы и контекста, аргументировать решение.",

        "1. Актуализация — "+start

          +" мин. Преподаватель предлагает проблемный пример; участники формулируют гипотезу. При самостоятельной работе участник анализирует пример самостоятельно.",

        "2. Теория — "+theory

          +" мин. BASE: уточнение терминов, обсуждение критериев.",

        "3. Практика — "+practice

          +" мин. LINGVO "+module+": "

          +m[3]

          +" Преподаватель задаёт уточняющие вопросы и наблюдает за работой; при самостоятельной работе участник проверяет и обосновывает своё решение.",

        "4. Рефлексия — "+end

          +" мин. Участники объясняют решение и формулируют следующую цель обучения.",

        "Дескриптор: "+m[4],

        "Дифференциация: опора на пример для нуждающихся в помощи; самостоятельное обоснование и альтернативная редакция для продвинутых.",

        "Оценивание: обратная связь преподавателя или самооценка по рубрике кабинета.",

        "Это авторский шаблон занятия, а не утверждённая учебная программа. Цели, материалы и формат уточняются с учётом задач и уровня подготовки участников."

      ].join("\n\n");

      $("lhPlan").innerHTML=`

        <div class="h-paper">

          <pre>${esc(plan)}</pre>

        </div>

        ${actions()}

      `;

      on("lhCopy",()=>copy(plan));

      on("lhPrint",()=>print(plan));

    });

  }

  // ==========================================
  // СИНХРОНИЗАЦИЯ С TEST И ID
  // ==========================================

  window.addEventListener("storage",e=>{

    if(

      [

        "lingvo.test.v1",

        "lingvo.id.games.v1",

        KEY

      ].includes(e.key)

    ){

      if(e.key===KEY){

        imported=read(KEY).flatMap(r=>{

          try{return [clean(r)];}

          catch{return [];}

        });

      }

      if(

        ["monitor","journal","report"]
          .includes(tab)

      )render();

    }

  });

  document.addEventListener("click",e=>{

    if(

      e.target.closest("button")?.id==="ltNext"

      || ["lcNext","lrNext","lqUnlock"]

        .includes(
          e.target.closest("button")?.id
        )

    ){

      queueMicrotask(()=>{

        if(

          ["monitor","journal","report"]
            .includes(tab)

        )render();

      });

    }

  },true);

  if($("liContent")){

    new MutationObserver(()=>{

      if(

        ["monitor","journal","report"]
          .includes(tab)

      )render();

    }).observe(

      $("liContent"),

      {childList:true}

    );

  }

  // ==========================================
  // ПОДКЛЮЧЕНИЕ К КАРТОЧКЕ МОДУЛЯ
  // ==========================================

  const cardEl=[

    ...document.querySelectorAll(
      "article,.module,.tile"
    )

  ].find(el=>

    /LINGVO\s*TEACHER|методический кабинет преподавателя|кабинет преподавателя|методический кабинет учителя|кабинет учителя/i

      .test(el.textContent)

    && !root.contains(el)

    && !el.contains(root)

  );

  if(cardEl){

    cardEl.querySelectorAll("*")

      .forEach(el=>{

        if(

          !el.children.length

          && /^в разработке$/i

            .test(el.textContent.trim())

        ){

          el.textContent="Доступно";

        }

      });

    if(cardEl.tagName==="A"){

      cardEl.href="#"+root.id;

    }else{

      const a=document.createElement("a");

      a.href="#"+root.id;

      a.textContent=

        "Открыть кабинет преподавателя →";

      a.style.cssText=`

        display:inline-block;

        margin-top:12px;

        padding:10px 18px;

        background:#9D405A;

        color:white;

        border-radius:30px;

        text-decoration:none;

      `;

      cardEl.append(a);

    }

  }

  // ==========================================
  // ЗАПУСК ПОСЛЕДНЕГО МОДУЛЯ LINGVO LAB
  // ==========================================

  render();

})();

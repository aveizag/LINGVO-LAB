
// ==========================================
// LINGVO BASE
// Интерактивная библиотека знаний
// 5 категорий · 30 научных терминов
// ==========================================

(() => {

    "use strict";

    const root = document.getElementById("base");

    if (!root) return;

    // НАУЧНЫЕ ИСТОЧНИКИ

    const sources = {

        krysin: [
            "Л. П. Крысин (отв. ред.). Современный русский язык: социальная и функциональная дифференциация. 2003.",
            "https://www.directmedia.ru/book-211242-sovremennyiy-russkiy-yazyik-sotsialnaya/",
            "Описание и фрагмент книги"
        ],

        golovin: [
            "Б. Н. Головин. Основы культуры речи. 1988.",
            "https://search.rsl.ru/ru/record/01001440126",
            "Карточка Российской государственной библиотеки"
        ],

        kozhina: [
            "Стилистический энциклопедический словарь русского языка / под ред. М. Н. Кожиной. 2011.",
            "https://www.encyclopedia.ru/cat/books/book/34891/",
            "Библиографическое описание словаря"
        ],

        slang: [
            "М. К. Абайдельданова, Р. Гусман Тирадо. Русский язык в интернете: анализ молодежного сленга с оценочным значением. 2024.",
            "https://journal.sfu-kras.ru/article/152491",
            "Статья в научном журнале"
        ],

        jargon: [
            "А. А. Карамова, А. Ю. Сметанина. Специфические особенности современного молодежного жаргона. 2024.",
            "https://doi.org/10.30853/phil20240032",
            "Научная статья"
        ],

        register: [
            "V. N. Pescuma et al. Situating language register across the ages, languages, modalities, and cultural aspects. DOI: 10.3389/fpsyg.2022.964658.",
            "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.964658/full",
            "Научная статья на английском языке"
        ],

        errors: [
            "Н. М. Харлова. Методы и приемы организации работы над речевыми ошибками учащихся на уроках литературы в средней школе. 2024.",
            "https://pedobrazovanie.ru/archive/2024/3/metody-i-priemy-organizatsii-raboty-nad-rechevymi-oshibkami-uchashchikhsya-na-urokakh-literatury-v-srednej-shkole",
            "Статья в научном журнале"
        ],

        corpus: [
            "Национальный корпус русского языка. Портрет слова.",
            "https://ruscorpora.ru/page/tool-word/",
            "Инструмент корпусного анализа"
        ]

    };

    // ==========================================
    // КАТЕГОРИЯ 1
    // ==========================================

    const groups = [

        {
            title: "Основы языка и языковой нормы",
            art: "Аа.",
            subtitle: "Система, норма и живое употребление",

            entries: [

                [
                    "Национальный язык",
                    "Совокупность языковых разновидностей и средств, используемых национальной общностью.",
                    "Литературный русский язык, территориальные диалекты, просторечие и социальные жаргоны.",
                    "Национальный язык шире литературного: последний составляет одну из его форм.",
                    "krysin"
                ],

                [
                    "Литературный язык",
                    "Общепринятая, нормированная и кодифицированная форма национального языка, обслуживающая различные сферы общения.",
                    "Сегодня состоится научная конференция.",
                    "Литературный язык существует в устной и письменной формах. Он не ограничивается языком художественных произведений.",
                    "krysin"
                ],

                [
                    "Литературная речь",
                    "Практическая реализация литературного языка в конкретных устных и письменных высказываниях.",
                    "Здравствуйте! Не могли бы вы уточнить время встречи?",
                    "Литературная речь может быть непринуждённой. Например, высказывание «Ну что, идём?» не нарушает литературной нормы.",
                    "kozhina"
                ],

                [
                    "Языковая норма",
                    "Исторически сложившиеся и общественно признанные правила и образцы употребления языковых средств.",
                    "Звони́т, догово́р, их тетради.",
                    "Языковые нормы могут изменяться и допускать варианты. Распространённость формы сама по себе не делает её нормативной.",
                    "golovin"
                ],

                [
                    "Кодификация",
                    "Осознанное закрепление языковых норм в словарях, грамматиках и нормативных справочниках.",
                    "Орфоэпический словарь фиксирует нормативные варианты ударения.",
                    "Кодификация фиксирует норму, но не тождественна реальной речевой практике.",
                    "krysin"
                ],

                [
                    "Узус",
                    "Сложившаяся практика употребления языковых единиц носителями языка.",
                    "Форма «ихний» встречается в живой речи, хотя нормативная форма — «их».",
                    "Узус и кодифицированная литературная норма могут расходиться.",
                    "krysin"
                ]

            ]
        },

        // ======================================
        // КАТЕГОРИЯ 2
        // ======================================

        {
            title: "Разновидности речи и лексики",
            art: "«…»",
            subtitle: "От повседневной речи до социальных разновидностей",

            entries: [

                [
                    "Нелитературная речь",
                    "Речь, в которой реализуются разновидности и средства, находящиеся за пределами кодифицированного литературного языка.",
                    "Просторечное «ихний», диалектное «кочет».",
                    "Употребление нелитературных единиц может быть оправдано художественным замыслом или условиями неофициального общения.",
                    "krysin"
                ],

                [
                    "Разговорная речь",
                    "Речь, характерная для непринуждённого, преимущественно неофициального общения.",
                    "Ну что, пойдём гулять?",
                    "Разговорная разновидность литературного языка нормативна. Не следует смешивать её с просторечием.",
                    "krysin"
                ],

                [
                    "Просторечие",
                    "Некодифицированная разновидность национального языка, для которой характерны формы, не соответствующие литературной норме.",
                    "Ихний → их; ложить без приставки → класть.",
                    "В художественном диалоге просторечные формы могут использоваться для речевой характеристики персонажа.",
                    "krysin"
                ],

                [
                    "Диалектизм",
                    "Языковая единица территориального диалекта, в том числе при её включении в литературный текст.",
                    "Кочет — петух.",
                    "Диалектизмы отражают региональную специфику языка и могут создавать местный колорит художественного произведения.",
                    "krysin"
                ],

                [
                    "Жаргонизм",
                    "Языковая единица, характерная для общения определённой социальной или профессиональной группы.",
                    "Хвост — академическая задолженность в студенческой речи.",
                    "Внутри социальной группы жаргонизм может быть уместным. В официальном документе предпочтителен нейтральный эквивалент.",
                    "jargon"
                ],

                [
                    "Молодёжный сленг",
                    "Совокупность неофициальных слов и выражений, распространённых в молодёжной среде и выполняющих оценочные, экспрессивные и групповые функции.",
                    "Кринж — нечто вызывающее неловкость или смущение.",
                    "Сленг быстро изменяется. Его оценка зависит от ситуации общения, адресата и коммуникативной цели.",
                    "slang"
                ],

                [
                    "Профессионализм",
                    "Неофициальное или ограниченное профессиональной средой обозначение предмета, процесса или явления деятельности.",
                    "Шапка — верхняя часть документа в редакционной практике.",
                    "В отличие от строгого научного термина, профессионализм не обязательно имеет формально закреплённое определение.",
                    "krysin"
                ],

                [
                    "Арготизм",
                    "Единица арго — речи относительно замкнутой социальной группы, которая может служить разграничению своих и чужих или сокрытию смысла.",
                    "Фраер — слово уголовного арго, значение которого зависит от контекста.",
                    "Не всякий жаргонизм служит сокрытию информации. Границы между арго и жаргоном трактуются исследователями по-разному.",
                    "krysin"
                ],

                [
                    "Заимствование",
                    "Переход языкового элемента из одного языка в другой, а также результат такого перехода.",
                    "Компьютер, интернет, файл.",
                    "Освоенное и уместное заимствование не является речевой ошибкой. Замена необходима только при смысловой или стилистической необходимости.",
                    "jargon"
                ]

            ]
        },

        // ======================================
        // КАТЕГОРИЯ 3
        // ======================================

        {
            title: "Культура речи и стилистика",
            art: "§",
            subtitle: "Искусство точного и уместного слова",

            entries: [

                [
                    "Культура речи",
                    "Владение нормами литературного языка и умение выбирать языковые средства, обеспечивающие эффективное и этически приемлемое общение.",
                    "Одна просьба может быть выражена по-разному в беседе с другом и в деловой переписке.",
                    "Культура речи не сводится исключительно к орфографической грамотности.",
                    "golovin"
                ],

                [
                    "Чистота речи",
                    "Коммуникативное качество речи, предполагающее отсутствие функционально неоправданных языковых элементов, мешающих её восприятию или не соответствующих условиям общения.",
                    "«Я, это самое, хотел, ну, спросить» → «Я хотел спросить».",
                    "Чистота речи не означает запрета всех заимствований, разговорных слов и цитат.",
                    "golovin"
                ],

                [
                    "Правильность речи",
                    "Соответствие высказывания действующим нормам литературного языка.",
                    "Оплатить проезд; заплатить за проезд.",
                    "Нормативная конструкция может быть стилистически неуместной. Правильность и уместность необходимо оценивать отдельно.",
                    "golovin"
                ],

                [
                    "Точность речи",
                    "Соответствие значения выбранных языковых средств выражаемой мысли и обозначаемому предмету или явлению.",
                    "Надеть пальто; одеть ребёнка.",
                    "Близкие по звучанию слова могут различаться значениями и лексической сочетаемостью.",
                    "golovin"
                ],

                [
                    "Стилистическая уместность",
                    "Соответствие языковых средств цели, адресату, жанру и обстоятельствам общения.",
                    "Другу: «Скинь файл». В деловом письме: «Пришлите, пожалуйста, файл».",
                    "Выразительное слово не становится ошибочным только потому, что имеет сниженную стилистическую окраску.",
                    "kozhina"
                ],

                [
                    "Функциональный стиль",
                    "Разновидность литературного языка, обусловленная сферой, целью и задачами общения.",
                    "«В результате проведённого исследования установлено…» — пример научного изложения.",
                    "Стилевые признаки могут сочетаться в одном тексте. Важно учитывать его ведущую коммуникативную задачу.",
                    "kozhina"
                ],

                [
                    "Речевой регистр",
                    "Ситуативно обусловленный способ употребления языка, связанный с отношениями собеседников, целью и степенью официальности общения.",
                    "«Привет!» — неофициальное приветствие; «Добрый день!» — более нейтральное.",
                    "Речевой регистр может изменяться даже в пределах одного разговора.",
                    "register"
                ],

                [
                    "Стилистическая окраска",
                    "Дополнительная характеристика языковой единицы, указывающая на сферу употребления, эмоциональную оценку или экспрессивность.",
                    "Очи — высокое, поэтическое; глаза — нейтральное.",
                    "Стилистические пометы зависят от конкретного значения слова и особенностей его употребления.",
                    "kozhina"
                ]

            ]
        },

        // ======================================
        // КАТЕГОРИЯ 4
        // ======================================

        {
            title: "Речевые нарушения",
            art: "✎",
            subtitle: "Распознаём, объясняем и редактируем",

            entries: [

                [
                    "Речевая ошибка",
                    "Нарушение норм или правил выбора и сочетания языковых средств, приводящее к неправильности, неточности или неуместности высказывания.",
                    "«Играть большое значение» → «Иметь большое значение» или «Играть большую роль».",
                    "В некоторых учебных классификациях речевые ошибки разграничивают с грамматическими; границы категорий зависят от принятой классификации.",
                    "errors"
                ],

                [
                    "Слова-паразиты",
                    "Слова и выражения, регулярно употребляемые без необходимой смысловой или коммуникативной функции.",
                    "«Я, типа, прочитал, ну, эту книгу» → «Я прочитал эту книгу».",
                    "Слова «ну», «значит» и «как бы» не являются словами-паразитами во всех контекстах.",
                    "golovin"
                ],

                [
                    "Речевая избыточность",
                    "Неоправданное дублирование уже выраженного содержания языковыми средствами.",
                    "В апреле месяце → в апреле; главная суть → суть.",
                    "В художественной речи повтор может выполнять выразительную функцию.",
                    "kozhina"
                ],

                [
                    "Плеоназм",
                    "Смысловая избыточность, возникающая при сочетании языковых единиц с частично или полностью дублирующимися значениями.",
                    "Свободная вакансия → вакансия; главная суть → суть; памятный сувенир → сувенир.",
                    "Плеоназм может быть намеренным стилистическим приёмом. Не всякое сочетание близких по смыслу слов является неоправданно избыточным.",
                    "kozhina"
                ],

                [
                    "Тавтология",
                    "Повторение одинаковых или однокоренных слов либо уже выраженного смысла, которое при отсутствии стилистической мотивации может быть речевым недостатком.",
                    "Рассказать рассказ → рассказать историю.",
                    "Сочетание «жизнь прожить» может быть выразительным. Необходимо учитывать контекст, а не только совпадение корней.",
                    "kozhina"
                ]

            ]
        },

        // ======================================
        // КАТЕГОРИЯ 5
        // ======================================

        {
            title: "Лингвистический анализ и оценивание",
            art: "%",
            subtitle: "От наблюдения к экспертному заключению",

            entries: [

                [
                    "Корректность текста",
                    "В рамках LINGVO LAB — комплексная учебная характеристика текста, учитывающая соблюдение языковых норм, смысловую точность и коммуникативную уместность.",
                    "«Оплатить за проезд» → «Оплатить проезд»; использование нейтральной лексики в официальном обращении.",
                    "Это рабочее определение нашего проекта, а не универсальная научная шкала. Оценивание корректности требует анализа контекста.",
                    "errors"
                ],

                [
                    "Относительная частотность",
                    "Число употреблений исследуемых языковых единиц, соотнесённое с объёмом анализируемого материала. В нашей лаборатории выражается в процентах от общего количества слов.",
                    "5 отмеченных словоупотреблений из 100 слов: 5 / 100 × 100% = 5%.",
                    "Частотность маркированных единиц не равна проценту ошибок. В корпусной лингвистике также используется частота на миллион слов (IPM).",
                    "corpus"
                ]

            ]
        }

    ];

    // ==========================================
    // ПОДГОТОВКА ДАННЫХ
    // ==========================================

    const flat = groups.flatMap((group, gi) =>

        group.entries.map((entry, ei) => ({

            group,
            gi,
            ei,
            entry,

            id: groups
                .slice(0, gi)
                .reduce(
                    (a, b) => a + b.entries.length,
                    0
                ) + ei + 1

        }))

    );

    const normalize = text => text
        .toLocaleLowerCase("ru")
        .replace(/ё/g, "е")
        .trim();

    const esc = text => String(text).replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char])
    );

    let category = null;
    let selected = null;
    let query = "";

    // ==========================================
    // ДИЗАЙН PEACH & CHERRY
    // ==========================================

    const style = document.createElement("style");

    style.id = "lingvo-base-v2-style";

    style.textContent = `

        #base .lb-banner {
            position: relative;
            overflow: hidden;
            padding: 35px 28px;
            background: linear-gradient(
                125deg, #FFF0E5, #F8D9CF
            );
            border: 1px solid #ECD0C8;
            border-radius: 24px;
            margin: 18px 0 25px;
            color: #492B39;
        }

        #base .lb-banner h2 {
            position: relative;
            margin: 12px 0;
            line-height: 1.14;
            letter-spacing: -1px;
        }

        #base .lb-banner p {
            position: relative;
            margin: 10px 0;
            max-width: 72%;
            color: #79505D;
        }

        #base .lb-art {
            position: absolute;
            right: 18px;
            bottom: -32px;
            font: italic 150px Georgia, serif;
            color: #9D405A;
            opacity: 0.12;
            pointer-events: none;
        }

        #base .lb-search {
            display: block;
            width: 100%;
            padding: 16px 20px;
            background: #FFF8F2;
            color: #492B39;
            border: 1px solid #D9AAA9;
            border-radius: 15px;
            font: inherit;
            min-height: 48px;
            margin: 0 0 20px;
        }

        #base .lb-search:focus-visible,
        #base .lb-button:focus-visible,
        #base .lb-back:focus-visible,
        #base .lb-link:focus-visible {
            outline: 3px solid #9D405A;
            outline-offset: 3px;
        }

        #base .lb-path {
            font-size: 12px;
            color: #79505D;
            line-height: 1.6;
            margin: 14px 0;
            overflow-wrap: anywhere;
        }

        #base .lb-back {
            font: inherit;
            font-size: 14px;
            color: #9D405A;
            background: none;
            border: 1px solid #D9AAA9;
            border-radius: 30px;
            padding: 10px 16px;
            cursor: pointer;
            min-height: 44px;
            margin: 0 0 12px;
            transition: 0.25s;
        }

        #base .lb-back:hover {
            background: #F8D9CF;
        }

        #base .lb-grid {
            display: grid;
            grid-template-columns:
                repeat(2, minmax(0, 1fr));
            gap: 15px;
        }

        #base .lb-button {
            width: 100%;
            min-width: 0;
            text-align: left;
            border: 1px solid #E6C5BE;
            background: #FFF8F2;
            border-radius: 20px;
            padding: 22px;
            color: #492B39;
            cursor: pointer;
            font: inherit;
            transition:
                transform 0.25s,
                box-shadow 0.25s;
            overflow-wrap: anywhere;
        }

        #base .lb-button:hover {
            transform: translateY(-4px);
            box-shadow:
                0 10px 24px #9D405A20;
        }

        #base .lb-button:active,
        #base .lb-back:active {
            transform: scale(0.97);
        }

        #base .lb-category {
            min-height: 180px;
        }

        #base .lb-category:nth-child(3n+1) {
            background: #F8D9CF;
        }

        #base .lb-category:nth-child(3n+2) {
            background: #F5E8D8;
        }

        #base .lb-category:nth-child(3n) {
            background: #F2C6C9;
        }

        #base .lb-meta {
            display: block;
            font-size: 11px;
            color: #854055;
            letter-spacing: 1px;
            margin: 0 0 9px;
        }

        #base .lb-symbol {
            font: italic 48px Georgia, serif;
            display: block;
            color: #9D405A;
            margin: 0 0 12px;
        }

        #base .lb-title {
            display: block;
            font: normal 23px/1.25 Georgia, serif;
            margin: 0 0 8px;
        }

        #base .lb-sub {
            display: block;
            font-size: 13px;
            color: #79505D;
            line-height: 1.5;
        }

        #base .lb-card {
            background: #FFF8F2;
            border: 1px solid #E6C5BE;
            border-radius: 25px;
            padding: 30px;
            overflow-wrap: anywhere;
        }

        #base .lb-card h3 {
            font: normal clamp(
                28px, 5vw, 46px
            )/1.12 Georgia, serif;
            color: #492B39;
            margin: 12px 0 22px;
        }

        #base .lb-card p {
            margin: 8px 0 18px;
            line-height: 1.8;
            color: #492B39;
        }

        #base .lb-example,
        #base .lb-note {
            padding: 20px;
            border-radius: 16px;
            margin: 16px 0;
            background: #F8D9CF;
            color: #492B39;
            line-height: 1.7;
        }

        #base .lb-note {
            background: #F5E8D8;
        }

        #base .lb-source {
            border-top: 1px solid #E6C5BE;
            padding-top: 20px;
            margin-top: 22px;
            font-size: 14px;
            line-height: 1.7;
            color: #79505D;
        }

        #base .lb-link {
            display: inline-block;
            margin: 12px 0;
            padding: 12px 20px;
            background: #9D405A;
            color: #FFFFFF;
            text-decoration: none;
            border-radius: 30px;
            min-height: 44px;
            font-size: 14px;
            transition: 0.25s;
        }

        #base .lb-link:hover {
            background: #492B39;
            transform: translateY(-2px);
        }

        #base .lb-hint {
            color: #79505D;
            font-size: 12px;
            line-height: 1.7;
            margin: 20px 0 0;
        }

        #base .lb-screen {
            animation: lbEnter 0.35s ease both;
        }

        @keyframes lbEnter {

            from {
                opacity: 0;
                transform: translateY(8px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }

        }

        @media (max-width: 650px) {

            #base .lb-grid {
                grid-template-columns: 1fr;
            }

            #base .lb-card {
                padding: 20px;
            }

            #base .lb-banner {
                padding: 22px;
            }

            #base .lb-banner p {
                max-width: 100%;
            }

            #base .lb-title {
                font-size: 21px;
            }

            #base .lb-category {
                min-height: 150px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            #base .lb-screen {
                animation: none;
            }

            #base .lb-button,
            #base .lb-back,
            #base .lb-link {
                transition: none;
            }

        }

    `;

    document.getElementById(style.id)?.remove();

    document.head.append(style);

    // ==========================================
    // ГЛАВНЫЙ ЭКРАН СПРАВОЧНИКА
    // ==========================================

    root.innerHTML = `

        <span class="eyebrow">
            02 / LINGVO BASE
        </span>

        <div class="lb-banner">

            <span class="lb-art" aria-hidden="true">
                Aa.
            </span>

            <span class="eyebrow">
                THE ART OF LANGUAGE · 30 ТЕРМИНОВ
            </span>

            <h2>Библиотека знаний.</h2>

            <p>Слово. Значение. Контекст.</p>

            <p>
                Пять тематических глав.
                Выбирай понятие, исследуй его
                значение и открывай научные
                источники.
            </p>

        </div>

        <label for="lbSearch">
            Поиск по всем терминам
        </label>

        <input
            class="lb-search"
            id="lbSearch"
            type="search"
            placeholder="Например, плеоназм…"
            autocomplete="off"
        >

        <div id="lbView"></div>

        <p class="lb-hint">
            Определения и примеры представлены
            в учебной адаптации LINGVO LAB.
            Они не являются дословными цитатами.
            Ссылки ведут к рекомендуемым научным
            и учебным материалам.
        </p>

    `;

    const search = root.querySelector("#lbSearch");
    const view = root.querySelector("#lbView");

    const find = (gi, ei) => flat.find(
        item => item.gi === gi && item.ei === ei
    );

    // ==========================================
    // КНОПКИ ТЕРМИНОВ
    // ==========================================

    function termButton(item) {

        return `

            <button
                type="button"
                class="lb-button"
                data-term="${item.gi}:${item.ei}"
            >

                <span class="lb-meta">
                    ТЕРМИН
                    ${String(item.id).padStart(2, "0")}
                </span>

                <span class="lb-title">
                    ${esc(item.entry[0])} ↗
                </span>

                ${query ? `
                    <span class="lb-sub">
                        ${esc(item.group.title)}
                    </span>
                ` : ""}

            </button>

        `;

    }

    function back(label) {

        return `

            <button
                type="button"
                class="lb-back"
                data-back
            >
                ← ${esc(label)}
            </button>

        `;

    }

    // ==========================================
    // ТРЁХУРОВНЕВАЯ НАВИГАЦИЯ
    // ==========================================

    function render(focus = false) {

        let html = "";

        // УРОВЕНЬ 3 — СЛОВАРНАЯ КАРТОЧКА

        if (selected) {

            const item = selected;

            const [
                name,
                definition,
                example,
                note,
                sourceKey
            ] = item.entry;

            const source = sources[sourceKey];

            html = `

                ${back(
                    query
                    ? "К результатам поиска"
                    : "К списку терминов"
                )}

                <div class="lb-path">

                    Справочник /
                    ${esc(item.group.title)} /
                    ${esc(name)}

                </div>

                <article class="lb-card">

                    <span class="lb-meta">
                        СЛОВАРНАЯ СТАТЬЯ /
                        ${String(item.id).padStart(2, "0")}
                    </span>

                    <h3 tabindex="-1">
                        ${esc(name)}
                    </h3>

                    <strong>Определение</strong>

                    <p>${esc(definition)}</p>

                    <div class="lb-example">

                        <span class="lb-meta">
                            ЯЗЫКОВОЙ ПРИМЕР
                        </span>

                        ${esc(example)}

                    </div>

                    <div class="lb-note">

                        <span class="lb-meta">
                            ✦ ВАЖНО ЗНАТЬ
                        </span>

                        ${esc(note)}

                    </div>

                    <div class="lb-source">

                        <strong>
                            Рекомендуемый источник
                        </strong>

                        <br>

                        ${esc(source[0])}

                        <br>

                        <a
                            class="lb-link"
                            href="${esc(source[1])}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Открыть источник ↗
                        </a>

                        <br>

                        <small>
                            ${esc(source[2])}
                            · новая вкладка
                        </small>

                    </div>

                </article>

            `;

        }

        // ПОИСК ПО ВСЕМ ТЕРМИНАМ

        else if (query) {

            const found = flat.filter(item =>

                normalize(
                    item.entry[0] + " " +
                    item.entry[1] + " " +
                    item.entry[2]
                ).includes(query)

            );

            html = `

                ${back("К категориям")}

                <div class="lb-path" role="status">

                    Найдено терминов: ${found.length}

                </div>

                <div class="lb-grid">

                    ${found.map(termButton).join("")}

                </div>

                ${found.length ? "" : `
                    <p>
                        Ничего не найдено.
                        Попробуй другое слово.
                    </p>
                `}

            `;

        }

        // УРОВЕНЬ 2 — СПИСОК ТЕРМИНОВ

        else if (category !== null) {

            const group = groups[category];

            html = `

                ${back("Все категории")}

                <div class="lb-path">

                    Справочник / Категория
                    ${String(category + 1).padStart(2, "0")}

                </div>

                <h3 tabindex="-1">
                    ${esc(group.title)}
                </h3>

                <p class="lb-sub">

                    ${group.entries.length} терминов
                    · выбери нужное понятие

                </p>

                <div class="lb-grid">

                    ${flat
                        .filter(
                            item => item.gi === category
                        )
                        .map(termButton)
                        .join("")
                    }

                </div>

            `;

        }

        // УРОВЕНЬ 1 — ПЯТЬ КАТЕГОРИЙ

        else {

            html = `

                <div class="lb-path">

                    Справочник /
                    5 тематических категорий

                </div>

                <div class="lb-grid">

                    ${groups.map((group, i) => `

                        <button
                            type="button"
                            class="lb-button lb-category"
                            data-category="${i}"
                        >

                            <span class="lb-meta">

                                ГЛАВА
                                ${String(i + 1).padStart(2, "0")}
                                / ${group.entries.length} ТЕРМ.

                            </span>

                            <span
                                class="lb-symbol"
                                aria-hidden="true"
                            >
                                ${esc(group.art)}
                            </span>

                            <span class="lb-title">
                                ${esc(group.title)} ↗
                            </span>

                            <span class="lb-sub">
                                ${esc(group.subtitle)}
                            </span>

                        </button>

                    `).join("")}

                </div>

            `;

        }

        view.innerHTML = `

            <div class="lb-screen">

                ${html}

            </div>

        `;

        if (focus) {

            const element =
                view.querySelector("h3") ||
                view.querySelector("button");

            if (element) {
                element.focus({
                    preventScroll: true
                });
            }

        }

    }

    // ==========================================
    // РАБОТА ПОИСКА
    // ==========================================

    search.addEventListener("input", () => {

        query = normalize(search.value);

        selected = null;

        category = null;

        render();

    });

    // ==========================================
    // ОБРАБОТКА НАЖАТИЙ
    // ==========================================

    view.addEventListener("click", event => {

        const button = event.target.closest("button");

        if (!button) return;

        if (button.hasAttribute("data-category")) {

            category = Number(
                button.dataset.category
            );

            selected = null;

            render(true);

        }

        else if (button.hasAttribute("data-term")) {

            const [gi, ei] = button
                .dataset.term
                .split(":")
                .map(Number);

            selected = find(gi, ei);

            category = gi;

            render(true);

        }

        else if (button.hasAttribute("data-back")) {

            if (selected) {

                selected = null;

            } else {

                category = null;

                query = "";

                search.value = "";

            }

            render(true);

        }

    });

    render();

})();

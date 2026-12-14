
const dictionary = new Map([
    ["кринж", {
        type: "Молодёжный сленг",
        replacement: "Неловкость, смущение"
    }],
    ["кайфово", {
        type: "Сниженная разговорная лексика",
        replacement: "Приятно, замечательно"
    }],
    ["тусили", {
        type: "Сленговая лексика",
        replacement: "Проводили время, отдыхали"
    }],
    ["быковать", {
        type: "Жаргонная лексика",
        replacement: "Вести себя агрессивно"
    }],
    ["домашка", {
        type: "Разговорная лексика",
        replacement: "Домашнее задание"
    }],
    ["ихний", {
        type: "Ненормативная просторечная форма",
        replacement: "Их",
        nonstandard: true
    }],
    ["ложить", {
        type: "Ненормативная глагольная форма",
        replacement: "Класть",
        nonstandard: true
    }],
    ["вау", {
        type: "Экспрессивное междометие",
        replacement: "Как замечательно!"
    }]
]);

const button = document.getElementById("analyzeButton");
const input = document.getElementById("textInput");
const result = document.getElementById("result");

button.addEventListener("click", analyzeText);

function analyzeText() {

    const text = input.value.trim();
    const context = document.getElementById("context").value;

    result.replaceChildren();

    if (!text) {
        result.textContent = "Пожалуйста, введи текст.";
        return;
    }

    const words = text.match(/\p{L}+(?:-\p{L}+)*/gu) || [];
    const found = [];

    const highlighted = document.createElement("p");

    let lastIndex = 0;

    for (const match of text.matchAll(
        /\p{L}+(?:-\p{L}+)*/gu
    )) {

        highlighted.append(
            text.slice(lastIndex, match.index)
        );

        const word = match[0];
        const entry = dictionary.get(word.toLowerCase());

        if (entry) {

            const mark = document.createElement("mark");
            mark.textContent = word;
            highlighted.append(mark);

            found.push({ word, ...entry });

        } else {

            highlighted.append(word);

        }

        lastIndex = match.index + word.length;
    }

    highlighted.append(text.slice(lastIndex));

    const frequency = words.length
        ? (found.length / words.length * 100).toFixed(1)
        : "0";

    const heading = document.createElement("h3");
    heading.textContent = "Результаты экспертизы";

    const stats = document.createElement("p");
    stats.textContent =
        `Всего слов: ${words.length} · ` +
        `Словарных совпадений: ${found.length} · ` +
        `Частотность: ${frequency}%`;

    result.append(heading, stats, highlighted);

    if (found.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "Совпадений в демонстрационном словаре нет. " +
            "Это не гарантирует отсутствия речевых ошибок.";
        result.append(message);
        return;
    }

    found.forEach(item => {

        const card = document.createElement("div");
        card.className = "result-card";

        const title = document.createElement("strong");
        title.textContent = item.word.toUpperCase();

        const type = document.createElement("p");
        type.textContent = "Характеристика: " + item.type;

        const replacement = document.createElement("p");
        replacement.textContent =
            "Возможная замена: " + item.replacement;

        const note = document.createElement("p");

        if (item.nonstandard) {
            note.textContent =
                "Форма находится за пределами литературной " +
                "нормы. В художественной речи может " +
                "использоваться намеренно.";
        } else if (context === "friendly") {
            note.textContent =
                "Может быть уместно в неофициальном общении.";
        } else if (context === "fiction") {
            note.textContent =
                "Возможно использование для речевой " +
                "характеристики персонажа или экспрессии.";
        } else {
            note.textContent =
                "Проверь стилистическую уместность. " +
                "Может потребоваться нейтральная замена.";
        }

        card.append(title, type, replacement, note);
        result.append(card);
    });

    const conclusion = document.createElement("p");

    conclusion.textContent =
        "Задание эксперта: определи, какие из обнаруженных " +
        "единиц действительно неуместны в данном контексте, " +
        "и аргументируй своё решение.";

    result.append(conclusion);
}

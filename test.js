const questions = [
  {
    text: "Мне трудно по-настоящему расслабиться, даже когда внешне ничего срочного не происходит.",
    category: "anxiety"
  },
  {
    text: "Я часто замечаю внутреннее напряжение, суету мыслей или ощущение тревожного фона.",
    category: "anxiety"
  },
  {
    text: "Мне бывает сложно замедлиться и просто побыть в моменте.",
    category: "anxiety"
  },
  {
    text: "Даже небольшие поводы могут вызывать у меня сильное беспокойство.",
    category: "anxiety"
  },
  {
    text: "У меня есть ощущение, что я всё время должна что-то удерживать под контролем.",
    category: "overload"
  },
  {
    text: "Мне трудно сосредоточиться на одной задаче, потому что в голове слишком много всего одновременно.",
    category: "overload"
  },
  {
    text: "Я часто чувствую, что дел слишком много, а внутренних сил недостаточно.",
    category: "overload"
  },
  {
    text: "Мне тяжело понять, с чего начать, когда задач или переживаний накапливается слишком много.",
    category: "overload"
  },
  {
    text: "В последнее время я чувствую усталость, которую не всегда удаётся восстановить даже после отдыха.",
    category: "exhaustion"
  },
  {
    text: "У меня стало меньше энергии на обычные дела, которые раньше давались легче.",
    category: "exhaustion"
  },
  {
    text: "Мне сложно включаться в дела, даже если я понимаю, что они важны.",
    category: "exhaustion"
  },
  {
    text: "Иногда мне хочется просто отстраниться от всего и никого не видеть.",
    category: "exhaustion"
  },
  {
    text: "Мне бывает трудно понять, что я чувствую на самом деле.",
    category: "self_contact"
  },
  {
    text: "Я часто замечаю, что живу на автомате и не успеваю услышать себя.",
    category: "self_contact"
  },
  {
    text: "Мне непросто назвать, в чём я сейчас действительно нуждаюсь.",
    category: "self_contact"
  },
  {
    text: "Я откладываю важные разговоры с собой или с другими, даже если внутри уже накопилось много.",
    category: "self_contact"
  },
  {
    text: "Сейчас мне особенно нужна опора, ясность или внутреннее разрешение замедлиться.",
    category: "support"
  },
  {
    text: "Я чувствую, что мне была бы полезна одна небольшая, но посильная практика поддержки.",
    category: "support"
  },
  {
    text: "Мне важно не просто справляться, а делать это более бережно по отношению к себе.",
    category: "support"
  },
  {
    text: "Сейчас мне хочется лучше понять своё состояние перед встречей с психологом или важным разговором.",
    category: "support"
  }
];

const answers = [
  { value: 0, label: "Почти не про меня" },
  { value: 1, label: "Иногда" },
  { value: 2, label: "Часто" },
  { value: 3, label: "Почти постоянно" }
];

const resultsMap = {
  anxiety: {
    title: "Сейчас более заметно тревожное напряжение",
    description:
      "Похоже, внутри накопилось много напряжения, ожидания и фоновой тревоги. Возможно, сейчас особенно важно не усиливать контроль, а немного замедлиться и вернуть себе ощущение опоры.",
    practiceTitle: "Практика: дыхание 4–6 в течение 2 минут",
    practiceText:
      "Сделай спокойный вдох на 4 счёта и мягкий длинный выдох на 6 счётов. Не стремись дышать идеально — важно лишь немного снизить внутреннюю интенсивность.",
    reflection:
      "Вопрос для размышления: что именно я сейчас пытаюсь удержать слишком сильно?"
  },
  overload: {
    title: "Сейчас более заметен перегруз",
    description:
      "Возможно, у тебя накопилось слишком много задач, мыслей или эмоционального материала одновременно. В такие периоды важно не требовать от себя невозможного, а сузить фокус до одного посильного шага.",
    practiceTitle: "Практика: один следующий шаг",
    practiceText:
      "Выбери только одно небольшое действие, которое можно сделать в ближайшие 10–15 минут. Не весь план, а только ближайший шаг.",
    reflection:
      "Вопрос для размышления: что сейчас действительно является самым важным, а что можно отпустить или отложить?"
  },
  exhaustion: {
    title: "Сейчас более заметно истощение",
    description:
      "Похоже, твоей системе нужно не дополнительное давление, а восстановление. Возможно, сейчас особенно важно замечать уровень усталости, снижать внутренние требования и возвращать себе ресурс маленькими шагами.",
    practiceTitle: "Практика: пауза на восстановление",
    practiceText:
      "Спроси себя: что может поддержать меня в ближайшие 15 минут? Вода, тишина, еда, воздух, плед, короткий отдых, отказ от лишнего — выбери одно реальное действие.",
    reflection:
      "Вопрос для размышления: в чём я сейчас нуждаюсь больше всего — в усилии или в восстановлении?"
  },
  self_contact: {
    title: "Сейчас особенно важен контакт с собой",
    description:
      "Похоже, внутри есть чувства, мысли или потребности, которым пока не хватает места и внимания. Возможно, тебе сейчас полезнее не торопиться с решениями, а сначала услышать себя чуть яснее.",
    practiceTitle: "Практика: свободное письмо 5 минут",
    practiceText:
      "Поставь таймер на 5 минут и пиши без редактирования всё, что приходит в голову, начиная с фразы: «Сейчас со мной происходит…».",
    reflection:
      "Вопрос для размышления: что внутри меня давно просится быть замеченным и названным?"
  },
  support: {
    title: "Сейчас особенно важны опора и бережность к себе",
    description:
      "Похоже, ты уже замечаешь потребность не просто справляться, а делать это мягче и внимательнее к себе. Это хорошая точка для маленьких, но устойчивых шагов поддержки.",
    practiceTitle: "Практика: вопрос к себе",
    practiceText:
      "Остановись на минуту и спроси себя: «Что может поддержать меня сегодня по-настоящему, а не формально?» Запиши первый честный ответ.",
    reflection:
      "Вопрос для размышления: какая форма поддержки сейчас была бы для меня действительно живой и посильной?"
  }
};

const form = document.getElementById("stateTestForm");
const resultContent = document.getElementById("resultContent");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const downloadBtn = document.getElementById("downloadBtn");

let latestResultText = "";

function renderQuestions() {
  questions.forEach((question, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "question-block";

    const title = document.createElement("p");
    title.className = "question-title";
    title.textContent = `${index + 1}. ${question.text}`;
    wrapper.appendChild(title);

    const answersWrap = document.createElement("div");
    answersWrap.className = "answers";

    answers.forEach((answer) => {
      const label = document.createElement("label");
      label.className = "answer-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question-${index}`;
      input.value = answer.value;

      const span = document.createElement("span");
      span.textContent = answer.label;

      label.appendChild(input);
      label.appendChild(span);
      answersWrap.appendChild(label);
    });

    wrapper.appendChild(answersWrap);
    form.appendChild(wrapper);
  });
}

function calculateResult() {
  const categoryScores = {
    anxiety: 0,
    overload: 0,
    exhaustion: 0,
    self_contact: 0,
    support: 0
  };

  for (let i = 0; i < questions.length; i++) {
    const selected = document.querySelector(`input[name="question-${i}"]:checked`);
    if (!selected) {
      alert("Пожалуйста, ответь на все вопросы, чтобы получить результат.");
      return;
    }

    const value = Number(selected.value);
    const category = questions[i].category;
    categoryScores[category] += value;
  }

  let topCategory = "support";
  let maxScore = -1;

  for (const category in categoryScores) {
    if (categoryScores[category] > maxScore) {
      maxScore = categoryScores[category];
      topCategory = category;
    }
  }

  const result = resultsMap[topCategory];

  resultContent.innerHTML = `
    <div class="result-highlight">
      <h3>${result.title}</h3>
      <p>${result.description}</p>
    </div>

    <h3>${result.practiceTitle}</h3>
    <p>${result.practiceText}</p>

    <h3>Что можно взять с собой</h3>
    <p>${result.reflection}</p>

    <p class="small-note">
      Этот результат не является диагнозом. Он может быть мягкой опорой для самонаблюдения,
      разговора с собой или подготовки к встрече со специалистом.
    </p>
  `;

  latestResultText =
`Путеводитель — результат оценки состояния

Результат:
${result.title}

Описание:
${result.description}

Рекомендованная практика:
${result.practiceTitle}
${result.practiceText}

Вопрос для размышления:
${result.reflection}

Важно:
Этот результат не является диагнозом. Он предназначен только для мягкого самонаблюдения и подготовки к сессии.

Создатель «Путеводителя» — психолог Даниэла Шандлоренко
Сайт психолога: https://danielapsy.github.io/

Разработка сайта — Любовь Зимина
`;
}

function resetTest() {
  form.reset();
  resultContent.innerHTML = `
    <p>
      После прохождения теста здесь появится мягкое описание состояния,
      одна рекомендация по практике и вопрос, который можно взять с собой в размышление или на сессию.
    </p>
  `;
  latestResultText = "";
}

function downloadResult() {
  if (!latestResultText) {
    alert("Сначала пройди тест и получи результат.");
    return;
  }

  const blob = new Blob([latestResultText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "putevoditel-rezultat-sostoyaniya.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

renderQuestions();

calculateBtn.addEventListener("click", calculateResult);
resetBtn.addEventListener("click", resetTest);
downloadBtn.addEventListener("click", downloadResult);

const questions = [
  { text: "Мне трудно по-настоящему расслабиться, даже когда ничего срочного не происходит.", category: "anxiety", label: "Тревожное напряжение" },
  { text: "Я замечаю внутреннюю суету, напряжение в теле или фон тревоги без понятной причины.", category: "anxiety", label: "Тревожное напряжение" },
  { text: "Даже небольшие поводы могут вызывать у меня сильное беспокойство.", category: "anxiety", label: "Тревожное напряжение" },
  { text: "Мне сложно остановить поток мыслей и вернуть себе спокойствие.", category: "anxiety", label: "Тревожное напряжение" },

  { text: "У меня ощущение, что на мне слишком много всего одновременно.", category: "overload", label: "Перегруз" },
  { text: "Мне трудно выбрать, с чего начать, потому что задач и мыслей слишком много.", category: "overload", label: "Перегруз" },
  { text: "Я как будто всё время должна что-то удерживать под контролем.", category: "overload", label: "Перегруз" },
  { text: "Даже отдых не всегда помогает почувствовать, что я разгрузилась.", category: "overload", label: "Перегруз" },

  { text: "В последнее время мне не хватает энергии даже на привычные дела.", category: "exhaustion", label: "Истощение" },
  { text: "Я чувствую усталость, которая накапливается и не проходит быстро.", category: "exhaustion", label: "Истощение" },
  { text: "Иногда мне хочется отстраниться от всего и никого не видеть.", category: "exhaustion", label: "Истощение" },
  { text: "Мне трудно включаться в дела, даже если я понимаю, что они важны.", category: "exhaustion", label: "Истощение" },

  { text: "Мне бывает трудно понять, что я на самом деле чувствую.", category: "self_contact", label: "Контакт с собой" },
  { text: "Я замечаю, что живу на автомате и редко успеваю услышать себя.", category: "self_contact", label: "Контакт с собой" },
  { text: "Мне непросто назвать, в чём я сейчас действительно нуждаюсь.", category: "self_contact", label: "Контакт с собой" },
  { text: "Внутри как будто есть важные чувства, которым не хватает места.", category: "self_contact", label: "Контакт с собой" },

  { text: "Мне сложно принимать решения, даже небольшие, потому что я сомневаюсь в себе.", category: "uncertainty", label: "Неопределённость" },
  { text: "Я часто зависаю между вариантами и откладываю выбор.", category: "uncertainty", label: "Неопределённость" },
  { text: "Сейчас мне особенно не хватает ясности и внутренней опоры.", category: "uncertainty", label: "Неопределённость" },
  { text: "Я боюсь ошибиться, поэтому мне трудно двигаться дальше.", category: "uncertainty", label: "Неопределённость" },

  { text: "Сейчас мне особенно нужна мягкость, поддержка и разрешение замедлиться.", category: "support", label: "Потребность в поддержке" },
  { text: "Мне важнее не 'собраться любой ценой', а обойтись с собой бережнее.", category: "support", label: "Потребность в поддержке" },
  { text: "Я чувствую, что одна небольшая практика могла бы меня заметно поддержать.", category: "support", label: "Потребность в поддержке" },
  { text: "Мне хочется поговорить о моей проблеме с психологом.", category: "support", label: "Потребность в поддержке" }
];

const answers = [
  { value: 0, label: "Почти не про меня" },
  { value: 1, label: "Скорее редко" },
  { value: 2, label: "Иногда" },
  { value: 3, label: "Часто" },
  { value: 4, label: "Очень откликается" }
];

const resultsMap = {
  anxiety: {
    title: "Сейчас более заметно тревожное напряжение",
    description:
      "Похоже, внутри накопилось напряжение, ожидание и желание всё удержать под контролем. Сейчас тебе может быть особенно важно не усиливать внутреннее давление, а возвращать ощущение безопасности и опоры шаг за шагом.",
    focus:
      "Фокус внимания: снизить внутреннюю интенсивность, дать телу сигнал безопасности и сократить количество одновременных переживаний.",
    practiceTitle: "Практика: дыхание 4–6",
    practiceText:
      "Сделай вдох на 4 счёта и мягкий выдох на 6. Повтори 8–10 циклов. Не нужно дышать идеально — достаточно просто сделать выдох чуть длиннее вдоха.",
    secondPractice: "Дополнительно: назови 3 вещи, которые ты видишь вокруг, 2 звука, которые слышишь, и 1 телесное ощущение прямо сейчас.",
    reflection:
      "Вопрос к размышлению: что именно я сейчас пытаюсь удержать слишком сильно?"
  },
  overload: {
    title: "Сейчас более заметен перегруз",
    description:
      "Возможно, в твоей системе слишком много задач, мыслей, ожиданий или незавершённостей одновременно. В такие периоды важно не требовать от себя всего сразу, а сузить фокус до одного следующего шага.",
    focus:
      "Фокус внимания: разгрузить голову, уменьшить объём одновременных задач и вернуть ощущение управляемости.",
    practiceTitle: "Практика: один следующий шаг",
    practiceText:
      "Спроси себя: какой один небольшой шаг я могу сделать в ближайшие 10–15 минут? Запиши только его. Не весь план — только ближайшее действие.",
    secondPractice: "Дополнительно: выпиши всё, что крутится в голове, в список и отметь одно действительно важное на сегодня.",
    reflection:
      "Вопрос к размышлению: что сейчас правда важно, а что можно временно отпустить?"
  },
  exhaustion: {
    title: "Сейчас более заметно истощение",
    description:
      "Похоже, твоей системе сейчас нужнее не мобилизация, а восстановление. Возможно, накопившаяся усталость уже стала фоном, и потому важно не давить на себя ещё сильнее, а замечать реальные потребности тела и психики.",
    focus:
      "Фокус внимания: восстановление, снижение требований к себе и возвращение минимального ресурса маленькими действиями.",
    practiceTitle: "Практика: пауза на восстановление",
    practiceText:
      "Остановись и ответь на вопрос: что реально может поддержать меня в ближайшие 15 минут? Вода, еда, плед, тишина, воздух, короткий отдых, отказ от лишнего — выбери одно и сделай это.",
    secondPractice: "Дополнительно: убери из сегодняшнего дня одно необязательное действие.",
    reflection:
      "Вопрос к размышлению: в чём я нуждаюсь больше — в усилии или в восстановлении?"
  },
  self_contact: {
    title: "Сейчас особенно важен контакт с собой",
    description:
      "Похоже, внутри есть чувства, мысли или потребности, которым пока не хватает места. Возможно, сейчас тебе полезнее не спешить с решениями, а сначала услышать себя немного яснее.",
    focus:
      "Фокус внимания: замедление, называние чувств и возвращение себе внутреннего пространства.",
    practiceTitle: "Практика: свободное письмо 5 минут",
    practiceText:
      "Поставь таймер на 5 минут и пиши без редактирования всё, что приходит в голову, начиная с фразы: «Сейчас со мной происходит…».",
    secondPractice: "Дополнительно: заверши фразу «Если честно, мне сейчас очень важно…».",
    reflection:
      "Вопрос к размышлению: что во мне давно просится быть замеченным и названным?"
  },
  uncertainty: {
    title: "Сейчас более заметна неопределённость",
    description:
      "Возможно, тебе сейчас сложно выбирать направление, принимать решения или доверять себе в выборе. Такое состояние часто требует не резкости, а прояснения: что важно, что реально и на что можно опереться уже сейчас.",
    focus:
      "Фокус внимания: уменьшить хаос выбора, вернуть себе чувство внутреннего компаса и опереться на ценности.",
    practiceTitle: "Практика: три опоры выбора",
    practiceText:
      "Запиши три пункта: 1) что для меня сейчас важно, 2) что реально в моих силах, 3) какой самый бережный следующий шаг возможен сегодня.",
    secondPractice: "Дополнительно: убери из рассмотрения хотя бы один вариант, который тебя только перегружает.",
    reflection:
      "Вопрос к размышлению: какой выбор был бы сейчас не идеальным, а достаточно хорошим?"
  },
  support: {
    title: "Сейчас особенно важны опора и бережность к себе",
    description:
      "Похоже, ты уже замечаешь, что тебе нужна не только эффективность, но и более тёплое, внимательное отношение к себе. Это хорошая точка для маленьких, устойчивых шагов поддержки.",
    focus:
      "Фокус внимания: не усиливать внутреннюю критику, а искать живую и посильную форму поддержки на сегодня.",
    practiceTitle: "Практика: вопрос поддержки",
    practiceText:
      "Остановись на минуту и спроси себя: «Что могло бы поддержать меня сегодня по-настоящему, а не формально?» Запиши первый честный ответ.",
    secondPractice: "Дополнительно: сделай одно маленькое действие заботы о себе в ближайший час.",
    reflection:
      "Вопрос к размышлению: какая форма поддержки сейчас ощущается для меня живой и реальной?"
  }
};

const currentQuestionEl = document.getElementById("currentQuestion");
const totalQuestionsEl = document.getElementById("totalQuestions");
const progressFill = document.getElementById("progressFill");
const questionCategoryEl = document.getElementById("questionCategory");
const questionTextEl = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const prevBtn = document.getElementById("prevBtn");
const resetBtn = document.getElementById("resetBtn");
const restartBtn = document.getElementById("restartBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resultContent = document.getElementById("resultContent");
const resultActions = document.getElementById("resultActions");
const questionCard = document.getElementById("questionCard");

let currentIndex = 0;
let selectedAnswers = new Array(questions.length).fill(null);
let latestResultText = "";

totalQuestionsEl.textContent = questions.length;

function updateProgress() {
  currentQuestionEl.textContent = Math.min(currentIndex + 1, questions.length);
  const answeredCount = selectedAnswers.filter((item) => item !== null).length;
  const progress = Math.max(((answeredCount) / questions.length) * 100, ((currentIndex) / questions.length) * 100);
  progressFill.style.width = `${progress}%`;
}

function renderQuestion() {
  const question = questions[currentIndex];
  questionCategoryEl.textContent = question.label;
  questionTextEl.textContent = question.text;
  answersContainer.innerHTML = "";

  const answersToRender = currentIndex === 19
  ? [
      { value: 4, label: "Да" },
      { value: 0, label: "Нет" },
      { value: 2, label: "Не уверен(а)" }
    ]
  : answers;

answersToRender.forEach((answer) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "answer-card";

  if (selectedAnswers[currentIndex] === answer.value) {
    button.classList.add("selected");
  }

  button.innerHTML = `
    <span class="answer-dot"></span>
    <span class="answer-text">${answer.label}</span>
  `;

  button.addEventListener("click", () => {
    selectedAnswers[currentIndex] = answer.value;
    renderQuestion();
    updateProgress();

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        currentIndex += 1;
        renderQuestion();
        updateProgress();
        scrollToQuestion();
      } else {
        showResult();
      }
    }, 180);
  });

  answersContainer.appendChild(button);
});

  prevBtn.disabled = currentIndex === 0;
}

function scrollToQuestion() {
  questionCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getScores() {
  const scores = {
    anxiety: 0,
    overload: 0,
    exhaustion: 0,
    self_contact: 0,
    uncertainty: 0,
    support: 0
  };

  questions.forEach((question, index) => {
    const answer = selectedAnswers[index];
    if (answer !== null) {
      scores[question.category] += answer;
    }
  });

  return scores;
}

function getTopCategory(scores) {
  let topCategory = "support";
  let maxScore = -1;

  Object.keys(scores).forEach((category) => {
    if (scores[category] > maxScore) {
      maxScore = scores[category];
      topCategory = category;
    }
  });

  return topCategory;
}

function showResult() {
  const unanswered = selectedAnswers.some((item) => item === null);
  if (unanswered) return;

  const scores = getScores();
  const topCategory = getTopCategory(scores);
  const result = resultsMap[topCategory];

  resultContent.innerHTML = `
    <div class="result-badge">${result.title}</div>
    <p class="result-description">${result.description}</p>

    <div class="result-block">
      <h3>Что сейчас может быть важным</h3>
      <p>${result.focus}</p>
    </div>

    <div class="result-block">
      <h3>${result.practiceTitle}</h3>
      <p>${result.practiceText}</p>
      <p class="second-practice">${result.secondPractice}</p>
    </div>

    <div class="result-block">
      <h3>Вопрос для размышления</h3>
      <p>${result.reflection}</p>
    </div>

    <p class="small-note">
      Этот результат не является диагнозом. Он может быть мягкой опорой для самонаблюдения,
      разговора с собой или подготовки к встрече со специалистом.
    </p>
  `;

  resultActions.classList.remove("hidden");

  progressFill.style.width = "100%";
  currentQuestionEl.textContent = questions.length;

  latestResultText =
`Путеводитель — результат оценки состояния

Результат:
${result.title}

Описание:
${result.description}

Что сейчас может быть важным:
${result.focus}

Рекомендованная практика:
${result.practiceTitle}
${result.practiceText}

Дополнительная практика:
${result.secondPractice}

Вопрос для размышления:
${result.reflection}

Важно:
Этот результат не является диагнозом. Он предназначен только для мягкого самонаблюдения и подготовки к сессии.

Создатель «Путеводителя» — психолог Даниэла Шандлоренко
Сайт психолога: https://danielapsy.github.io/

Разработка сайта — Любовь Зимина
`;

  document.getElementById("resultPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
    updateProgress();
    scrollToQuestion();
  }
}

function resetTest() {
  currentIndex = 0;
  selectedAnswers = new Array(questions.length).fill(null);
  latestResultText = "";
  resultActions.classList.add("hidden");
  resultContent.innerHTML = `
    <h3>Здесь появится итог</h3>
    <p>
      После последнего ответа ты увидишь бережное описание состояния,
      подходящую практику, фокус внимания и сможешь сохранить результат себе.
    </p>
  `;
  renderQuestion();
  updateProgress();
  scrollToQuestion();
}

function downloadResult() {
  if (!latestResultText) {
    alert("Сначала заверши тест, чтобы сохранить результат.");
    return;
  }

  const blob = new Blob([latestResultText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "putevoditel-ocenka-sostoyaniya.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

prevBtn.addEventListener("click", goPrev);
resetBtn.addEventListener("click", resetTest);
restartBtn.addEventListener("click", resetTest);
downloadBtn.addEventListener("click", downloadResult);

renderQuestion();
updateProgress();
async function exportElementToPDF(element, filename, secondElement = null) {
  if (!element) return;

  const { jsPDF } = window.jspdf;
  const elements = secondElement ? [element, secondElement] : [element];

  document.body.classList.add("pdf-capture");

  try {
    const pdf = new jsPDF("p", "pt", "a4");

    for (let i = 0; i < elements.length; i++) {
      const target = elements[i];

      const canvas = await html2canvas(target, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#fcfaf8"
      });

      const imgData = canvas.toDataURL("image/png");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const maxWidth = pageWidth - 40;
      const maxHeight = pageHeight - 40;

      const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);
      const imgWidth = canvas.width * scale;
      const imgHeight = canvas.height * scale;

      const x = (pageWidth - imgWidth) / 2;
      const y = (pageHeight - imgHeight) / 2;

      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);
    }

    pdf.save(filename);
  } finally {
    document.body.classList.remove("pdf-capture");
  }
}

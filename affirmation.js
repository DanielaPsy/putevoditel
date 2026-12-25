const affirmationsByTheme = {
  happiness: {
    name: "Счастье",
    colorClass: "theme-happiness",
    items: [
      "Счастье - это мое первородство. Я принимаю счастье как отправную точку всей моей жизни.",
      "Я чувствую себя счастливым и радостным в любой момент своей жизни.",
      "Я просыпаюсь утром, с ощущением блаженства и благодарности.",
      "Когда я захочу, я могу всегда перейти в состояние внутреннего счастья.",
      "Позволив себе быть счастливым, я вдохновляю других людей.",
      "Я получаю удовольствие от всех моих занятий, даже самых обычных.",
      "Я смотрю на окружающий мир, и я не могу не улыбаться.",
      "Я нахожу счастье и удовольствие в самых простых вещах.",
      "У меня активное чувство юмора и я заряжаю других позитивом.",
      "Сейчас мое сердце находится на вершине счастья.",
      "Я с удовольствием отдыхаю, когда ложусь спать. Я знаю, что в моей жизни все в порядке."
    ]
  },

  relationships: {
    name: "Отношения",
    colorClass: "theme-relationships",
    items: [
      "Мой партнер и я разделяем глубокую и сильную любовь друг к другу.",
      "Я уважаю и восхищаюсь своим любимым, и я вижу лучшие качества, которые у него есть.",
      "Я люблю своего партнера, и его уникальные качества.",
      "Мой партнер и я разделяем фантастическую эмоциональную близость каждый день.",
      "У меня близкая и здоровая связь с моим партнером.",
      "Мой любимый и я веселимся вместе, и мы всегда ищем новые способы обмена качественным временем.",
      "Мой партнер и я общаемся открыто и решаем проблемы в уважительной и мирной манере.",
      "Я могу быть полностью собой, когда я со своим человеком.",
      "Я сообщаю свои пожелания и потребности четко и уверенно своему любимому.",
      "Я хочу лучшего для своего партнера, и я готова дать все, чтобы поддержать его."
    ]
  },

  success: {
    name: "Успех",
    colorClass: "theme-success",
    items: [
      "Я знаю, что буду успешной во всех своих действиях. Успех - это мой естественный путь.",
      "Я быстро и легко нахожу решения для проблем и трудностей, и я быстро их преодолеваю.",
      "Я принимаю ошибки и падения на пути к успеху, потому что я их преодолеваю и учусь у них.",
      "Каждый день и всеми возможными способами я становлюсь все более успешным.",
      "Я чувствую себя успешной в своей жизни прямо сейчас. Даже если я буду добиваться больших успехов в будущем.",
      "Я точно знаю, что мне нужно сделать для достижения успеха.",
      "Я вижу страх как топливо моего успеха, и я осмеливаюсь смело действовать, чтобы его преодолеть.",
      "Я чувствую себя мощной, способной, уверенной, полной энергии и силы. Я на вершине мира.",
      "Я намерен добиться абсолютного успеха, и я знаю, что он ждет меня.",
      "Я достигаю цели, которую я поставил себе, и я чувствую себя невероятно хорошо с моими достижениями.",
      "Сегодня я буду успешным. Завтра я буду успешным. Каждый день я буду успешным."
    ]
  },

  trust: {
    name: "Доверие",
    colorClass: "theme-trust",
    items: [
      "Когда я дышу, я вдыхаю уверенность и выдыхаю застенчивость.",
      "Мне нравится встречаться с незнакомцами, и я подхожу к ним с искренним любопытством и энтузиазмом.",
      "Я живу в настоящем, и я уверен в будущем.",
      "Моя личность излучает уверенность в себе. Я веселая и общительная.",
      "Я думаю, что я достаточно уверен и настойчив во всем, что я делаю.",
      "Я энергичная и восторженная. Доверие - это моя вторая натура.",
      "Я всегда привлекаю только самые лучшие обстоятельства и самых позитивных людей в мою жизнь.",
      "Я решаю проблемы легко. Я всегда сосредотачиваюсь на решениях и нахожу способ решить все.",
      "Мне нравятся перемены, и я легко адаптируюсь к новым ситуациям.",
      "У меня хорошее здоровье, и я полон уверенности. Мое внешнее существо отражает мое внутреннее благополучие."
    ]
  },

  selfworth: {
    name: "Самооценка и здоровье",
    colorClass: "theme-selfworth",
    items: [
      "Я полностью свободна от боли, и мое тело полно энергии.",
      "Я всегда питаю свое тело здоровой пищей.",
      "Все системы организма работают отлично.",
      "Мое тело исцеляется, и я чувствую себя лучше и лучше с каждым днем.",
      "Мне нравится тренироваться и укреплять мышцы.",
      "С каждым вдохом я снимаю стресс из своего тела.",
      "Я посылаю любовь и исцеление каждому органу моего тела.",
      "Я дышу глубоко, я регулярно тренируюсь, я питаю свое тело здоровой пищей.",
      "Я обращаю внимание и слушаю свое тело, оно прекрасно себя чувствует и излучает здоровье.",
      "Я сплю глубоко и спокойно. Я просыпаюсь с энергией и жизненной силой.",
      "Меня окружают люди, которые мотивируют меня делать здоровый выбор."
    ]
  },

  calm: {
    name: "Внутреннее спокойствие",
    colorClass: "theme-calm",
    items: [
      "Спокойствие нисходит на меня с каждым глубоким вдохом.",
      "Каждый день я все спокойнее и спокойнее.",
      "Быть спокойным и расслабленным это здорово. Все мое существо желает этого.",
      "Все мышцы моего тела отпускают беспокойство.",
      "Вся негативность испаряется из моего тела и разума.",
      "Я вдыхаю расслабление при вдохе. И я отпускаю стресс, когда я делаю выдох.",
      "Даже когда меня окружает хаос, я остаюсь в тишине и спокойствии.",
      "Я оставляю стресс любого рода, потому что мне нравится жить в мире.",
      "Я чувствую себя свободным от беспокойства. Внутреннее спокойствие - мой флаг.",
      "В моем мире все в порядке. Я счастлива и гармонична."
    ]
  },

  women: {
    name: "Для женщин",
    colorClass: "theme-women",
    items: [
      "Я позволяю своей любви свободно течь.",
      "Мне нравится быть женщиной.",
      "Я чувствую себя комфортно со всеми, кого знаю.",
      "Все мои отношения здоровы и обнадеживают.",
      "Я благодарю других за доброту, которую они мне показывают.",
      "Я открыта и восприимчива к любви.",
      "В каждом человеке, включая меня, я ищу положительное.",
      "В моих отношениях есть гармония.",
      "Я выражаю свою внутреннюю любовь и гармонию.",
      "Теперь я привлекаю новых друзей, близких по духу.",
      "Я прощаю себя за то, что я не была идеальным человеком.",
      "Я живу наилучшим образом.",
      "Я не могу изменить других людей. Я позволяю другим быть такими, какими они есть.",
      "Я свободна в этот момент от всех травм своего детства. Я живу в любви.",
      "Я знаю, что не могу взять на себя ответственность за других людей. Мы все под законом собственной совести.",
      "Я излучаю любовь и сочувствие. Я прекрасный человек, и все меня любят.",
      "Моя любовь к себе творит чудеса в моей жизни.",
      "Я считаю себя красивой, уважаемой и достойной женщиной, которую можно любить.",
      "Я горжусь тем, кем я являюсь.",
      "Я люблю себя, и мне нравится в себе все.",
      "Я чувствую спокойствие и с партнером и без него.",
      "Я заслуживаю того, чтобы наслаждаться жизнью.",
      "Мой дом наполняет все мои желания и потребности, и я наполняю его вибрацией любви.",
      "Я мудра и красива.",
      "Мне нравится то, что я вижу в себе.",
      "Мое сердце открыто.",
      "Я готова отказаться от всего сопротивления.",
      "Я достойна любви и уважения.",
      "Теперь я восстанавливаю свою женскую силу."
    ]
  }
};

const themesGrid = document.getElementById("themesGrid");
const themeBadge = document.getElementById("themeBadge");
const affirmationQuote = document.getElementById("affirmationQuote");
const affirmationHelper = document.getElementById("affirmationHelper");
const newAffirmationBtn = document.getElementById("newAffirmationBtn");
const copyAffirmationBtn = document.getElementById("copyAffirmationBtn");
const downloadAffirmationBtn = document.getElementById("downloadAffirmationBtn");
const affirmationResultCard = document.getElementById("affirmationResultCard");

let currentTheme = null;
let currentAffirmation = "";
let lastIndexByTheme = {};

function vibrateSoft() {
  if (navigator.vibrate) {
    navigator.vibrate(18);
  }
}

function getRandomAffirmation(themeKey) {
  const items = affirmationsByTheme[themeKey].items;
  if (!items || items.length === 0) return "";

  let randomIndex = Math.floor(Math.random() * items.length);

  if (items.length > 1 && lastIndexByTheme[themeKey] === randomIndex) {
    randomIndex = (randomIndex + 1) % items.length;
  }

  lastIndexByTheme[themeKey] = randomIndex;
  return items[randomIndex];
}

function clearThemeSelection() {
  document.querySelectorAll(".theme-chip").forEach((button) => {
    button.classList.remove("active");
  });
}

function applyThemeVisual(themeKey) {
  affirmationResultCard.classList.remove(
    "result-happiness",
    "result-relationships",
    "result-success",
    "result-trust",
    "result-selfworth",
    "result-calm",
    "result-women"
  );

  affirmationResultCard.classList.add(`result-${themeKey}`);
}

function showAffirmation(themeKey) {
  currentTheme = themeKey;
  currentAffirmation = getRandomAffirmation(themeKey);
  const themeData = affirmationsByTheme[themeKey];

  clearThemeSelection();
  const activeButton = document.querySelector(`[data-theme="${themeKey}"]`);
  if (activeButton) activeButton.classList.add("active");

  themeBadge.textContent = themeData.name;
  affirmationQuote.textContent = currentAffirmation;
  affirmationHelper.textContent =
    "Сделайте паузу, прочитайте эту фразу медленно и заметьте, как она отзывается в теле, мыслях и настроении.";

  applyThemeVisual(themeKey);
  vibrateSoft();

  affirmationResultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

themesGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".theme-chip");
  if (!button) return;

  const themeKey = button.dataset.theme;
  showAffirmation(themeKey);
});

newAffirmationBtn.addEventListener("click", () => {
  if (!currentTheme) {
    alert("Сначала выберите тему, чтобы получить послание.");
    return;
  }
  showAffirmation(currentTheme);
});

copyAffirmationBtn.addEventListener("click", async () => {
  if (!currentAffirmation) {
    alert("Сначала выберите тему и получите аффирмацию.");
    return;
  }

  const textToCopy = `Путеводитель — Аффирмация дня

Тема: ${affirmationsByTheme[currentTheme].name}

${currentAffirmation}

Психолог Даниэла Шандлоренко
Разработка сайта — Любовь Зимина`;

  try {
    await navigator.clipboard.writeText(textToCopy);
    vibrateSoft();
    copyAffirmationBtn.textContent = "Скопировано";
    setTimeout(() => {
      copyAffirmationBtn.textContent = "Скопировать текст";
    }, 1600);
  } catch (error) {
    alert("Не удалось автоматически скопировать текст. Попробуйте ещё раз.");
  }
});

async function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(`Не удалось загрузить ${src}`)), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.addEventListener("load", () => {
      script.dataset.loaded = "true";
      resolve();
    }, { once: true });
    script.addEventListener("error", () => reject(new Error(`Не удалось загрузить ${src}`)), { once: true });
    document.head.appendChild(script);
  });
}

async function ensurePdfLibraries() {
  if (window.html2canvas && window.jspdf) return;

  await loadScript("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js");
  await loadScript("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js");
}

async function exportElementToPDF(element, filename) {
  if (!element) return;

  await ensurePdfLibraries();
  const { jsPDF } = window.jspdf;

  document.body.classList.add("pdf-capture");

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#fcfaf8",
      scrollY: -window.scrollY
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const maxWidth = pageWidth - 40;
    const maxHeight = pageHeight - 40;

    const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);
    const imgWidth = canvas.width * scale;
    const imgHeight = canvas.height * scale;

    const x = (pageWidth - imgWidth) / 2;
    const y = (pageHeight - imgHeight) / 2;

    pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);
    pdf.save(filename);
  } finally {
    document.body.classList.remove("pdf-capture");
  }
}

downloadAffirmationBtn.addEventListener("click", async () => {
  if (!currentAffirmation) {
    alert("Сначала выберите тему и получите аффирмацию.");
    return;
  }

  await exportElementToPDF(
    document.getElementById("affirmationResultCard"),
    "putevoditel-affirmation.pdf"
  );

  vibrateSoft();
});

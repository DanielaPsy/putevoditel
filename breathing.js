const breathingModes = {
  calm46: {
    title: "Мягкое дыхание 4–6",
    description: "Спокойный ритм с более длинным выдохом помогает мягко снижать напряжение.",
    sequence: [
      { name: "Вдох", helper: "Мягко наполняйте дыхание.", duration: 4, from: 0.92, to: 1.16, tone: "inhale" },
      { name: "Выдох", helper: "Плавно отпускайте напряжение.", duration: 6, from: 1.16, to: 0.90, tone: "exhale" }
    ]
  },
  balance44: {
    title: "Ровное дыхание 4–4",
    description: "Стабильный ритм помогает выровнять внутреннее состояние и вернуть ощущение опоры.",
    sequence: [
      { name: "Вдох", helper: "Вдохните ровно и спокойно.", duration: 4, from: 0.92, to: 1.14, tone: "inhale" },
      { name: "Выдох", helper: "Выдыхайте спокойно и мягко.", duration: 4, from: 1.14, to: 0.92, tone: "exhale" }
    ]
  },
  box4444: {
    title: "Квадрат 4–4–4–4",
    description: "Ритм с паузами помогает собраться, замедлиться и вернуть ясность.",
    sequence: [
      { name: "Вдох", helper: "Медленно вдохните.", duration: 4, from: 0.92, to: 1.14, tone: "inhale" },
      { name: "Пауза", helper: "Сохраните мягкую неподвижность.", duration: 4, from: 1.14, to: 1.14, tone: "hold" },
      { name: "Выдох", helper: "Плавно отпустите воздух.", duration: 4, from: 1.14, to: 0.92, tone: "exhale" },
      { name: "Пауза", helper: "Ненадолго остановитесь.", duration: 4, from: 0.92, to: 0.92, tone: "hold" }
    ]
  },
  deep55: {
    title: "Глубокое дыхание 5–5",
    description: "Ровный более глубокий ритм подходит для мягкой стабилизации и восстановления контакта с телом.",
    sequence: [
      { name: "Вдох", helper: "Дышите глубже, но без усилия.", duration: 5, from: 0.92, to: 1.18, tone: "inhale" },
      { name: "Выдох", helper: "Отпускайте воздух плавно.", duration: 5, from: 1.18, to: 0.90, tone: "exhale" }
    ]
  }
};

const durationLabels = {
  120: "2 минуты",
  300: "5 минут",
  600: "10 минут"
};

const remainingTimeEl = document.getElementById("remainingTime");
const phaseLabelEl = document.getElementById("phaseLabel");
const phaseCountEl = document.getElementById("phaseCount");
const phaseHelperEl = document.getElementById("phaseHelper");
const currentModeTitleEl = document.getElementById("currentModeTitle");
const currentDurationLabelEl = document.getElementById("currentDurationLabel");
const modeDescriptionEl = document.getElementById("modeDescription");
const breathOrb = document.getElementById("breathOrb");
const breathOrbShell = document.getElementById("breathOrbShell");
const breathOrbButton = document.getElementById("breathOrbButton");
const breathOrbButtonLabel = document.getElementById("breathOrbButtonLabel");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const completeMessage = document.getElementById("completeMessage");
const modeButtons = document.getElementById("modeButtons");
const durationButtons = document.getElementById("durationButtons");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  modeKey: "calm46",
  sessionSeconds: 120,
  running: false,
  paused: false,
  startedAt: 0,
  pausedAt: 0,
  totalPausedMs: 0,
  phaseIndex: 0,
  phaseStartedAt: 0,
  lastPhaseMarker: "",
  rafId: null
};

function vibrateSoft() {
  if (navigator.vibrate) {
    navigator.vibrate(14);
  }
}

function easeInOutSine(x) {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function setActiveButton(container, selectorValue, attributeName) {
  container.querySelectorAll(".breath-chip").forEach((button) => {
    button.classList.toggle("active", button.getAttribute(attributeName) === String(selectorValue));
  });
}

function updateStaticTexts() {
  const mode = breathingModes[state.modeKey];
  currentModeTitleEl.textContent = mode.title;
  currentDurationLabelEl.textContent = durationLabels[state.sessionSeconds];
  modeDescriptionEl.textContent = mode.description;
  remainingTimeEl.textContent = formatTime(state.sessionSeconds);
}

function setOrbLabel(text) {
  breathOrbButtonLabel.textContent = text;
}

function applyTone(tone) {
  breathOrb.classList.remove("tone-inhale", "tone-exhale", "tone-hold", "tone-calm");
  breathOrbShell.classList.remove("shell-inhale", "shell-exhale", "shell-hold", "shell-calm");

  if (tone === "inhale") {
    breathOrb.classList.add("tone-inhale");
    breathOrbShell.classList.add("shell-inhale");
  } else if (tone === "exhale") {
    breathOrb.classList.add("tone-exhale");
    breathOrbShell.classList.add("shell-exhale");
  } else if (tone === "hold") {
    breathOrb.classList.add("tone-hold");
    breathOrbShell.classList.add("shell-hold");
  } else {
    breathOrb.classList.add("tone-calm");
    breathOrbShell.classList.add("shell-calm");
  }
}

function setIdleState() {
  phaseLabelEl.textContent = "Готово к началу";
  phaseCountEl.textContent = "Сделайте мягкий вдох";
  phaseHelperEl.textContent = "Нажмите на круг или кнопку «Старт», чтобы начать практику.";
  breathOrb.style.transform = prefersReducedMotion ? "scale(1)" : "scale(0.94)";
  applyTone("calm");
  setOrbLabel("Старт");
}

function announcePhase(phase) {
  phaseLabelEl.textContent = phase.name;
  phaseCountEl.textContent = `${phase.duration} сек`;
  phaseHelperEl.textContent = phase.helper;
  applyTone(phase.tone);
  setOrbLabel("Пауза");
  vibrateSoft();
}

function stopAnimationLoop() {
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
}

function completeSession() {
  state.running = false;
  state.paused = false;
  stopAnimationLoop();
  remainingTimeEl.textContent = "00:00";
  phaseLabelEl.textContent = "Практика завершена";
  phaseCountEl.textContent = "Можно сделать паузу";
  phaseHelperEl.textContent = "Побудьте ещё немного в этом состоянии и заметьте, что изменилось.";
  breathOrb.style.transform = "scale(0.98)";
  applyTone("calm");
  completeMessage.classList.remove("hidden");
  startBtn.textContent = "Старт";
  setOrbLabel("Ещё раз");
  vibrateSoft();
}

function animate(now) {
  if (!state.running || state.paused) return;

  const mode = breathingModes[state.modeKey];
  const sessionMs = state.sessionSeconds * 1000;
  const elapsedMs = now - state.startedAt - state.totalPausedMs;

  if (elapsedMs >= sessionMs) {
    completeSession();
    return;
  }

  const remainingSeconds = Math.max(0, Math.ceil((sessionMs - elapsedMs) / 1000));
  remainingTimeEl.textContent = formatTime(remainingSeconds);

  const phase = mode.sequence[state.phaseIndex];
  const phaseMarker = `${state.modeKey}-${state.phaseIndex}`;

  if (state.lastPhaseMarker !== phaseMarker) {
    announcePhase(phase);
    state.lastPhaseMarker = phaseMarker;
  }

  const phaseElapsedMs = now - state.phaseStartedAt;
  const phaseDurationMs = phase.duration * 1000;

  if (phaseElapsedMs >= phaseDurationMs) {
    state.phaseIndex = (state.phaseIndex + 1) % mode.sequence.length;
    state.phaseStartedAt = now;
    state.lastPhaseMarker = "";
    state.rafId = requestAnimationFrame(animate);
    return;
  }

  const progress = Math.min(phaseElapsedMs / phaseDurationMs, 1);
  const eased = easeInOutSine(progress);
  const scale = phase.from + (phase.to - phase.from) * eased;
  breathOrb.style.transform = prefersReducedMotion ? "scale(1)" : `scale(${scale})`;

  state.rafId = requestAnimationFrame(animate);
}

function startBreathing() {
  const now = performance.now();
  completeMessage.classList.add("hidden");

  if (!state.running) {
    state.running = true;
    state.paused = false;
    state.startedAt = now;
    state.pausedAt = 0;
    state.totalPausedMs = 0;
    state.phaseIndex = 0;
    state.phaseStartedAt = now;
    state.lastPhaseMarker = "";
    startBtn.textContent = "Продолжить";
    setOrbLabel("Пауза");
    stopAnimationLoop();
    state.rafId = requestAnimationFrame(animate);
    return;
  }

  if (state.paused) {
    const pausedDelta = now - state.pausedAt;
    state.totalPausedMs += pausedDelta;
    state.phaseStartedAt += pausedDelta;
    state.paused = false;
    startBtn.textContent = "Продолжить";
    setOrbLabel("Пауза");
    stopAnimationLoop();
    state.rafId = requestAnimationFrame(animate);
  }
}

function pauseBreathing() {
  if (!state.running || state.paused) return;

  state.paused = true;
  state.pausedAt = performance.now();
  stopAnimationLoop();
  phaseLabelEl.textContent = "Пауза";
  phaseCountEl.textContent = "Можно передохнуть";
  phaseHelperEl.textContent = "Когда будете готовы, нажмите на круг или кнопку «Продолжить».";
  applyTone("hold");
  setOrbLabel("Продолжить");
}

function resetBreathing() {
  stopAnimationLoop();
  state.running = false;
  state.paused = false;
  state.startedAt = 0;
  state.pausedAt = 0;
  state.totalPausedMs = 0;
  state.phaseIndex = 0;
  state.phaseStartedAt = 0;
  state.lastPhaseMarker = "";
  completeMessage.classList.add("hidden");
  startBtn.textContent = "Старт";
  updateStaticTexts();
  setIdleState();
}

function toggleOrbAction() {
  if (!state.running) {
    startBreathing();
    return;
  }

  if (state.paused) {
    startBreathing();
    return;
  }

  pauseBreathing();
}

function updateMode(modeKey) {
  state.modeKey = modeKey;
  setActiveButton(modeButtons, modeKey, "data-mode");
  updateStaticTexts();
  resetBreathing();
}

function updateDuration(seconds) {
  state.sessionSeconds = Number(seconds);
  setActiveButton(durationButtons, seconds, "data-duration");
  updateStaticTexts();
  resetBreathing();
}

modeButtons.addEventListener("click", (event) => {
  const button = event.target.closest(".breath-chip");
  if (!button) return;
  updateMode(button.dataset.mode);
});

durationButtons.addEventListener("click", (event) => {
  const button = event.target.closest(".breath-chip");
  if (!button) return;
  updateDuration(button.dataset.duration);
});

startBtn.addEventListener("click", startBreathing);
pauseBtn.addEventListener("click", pauseBreathing);
resetBtn.addEventListener("click", resetBreathing);
breathOrbButton.addEventListener("click", toggleOrbAction);

updateStaticTexts();
setIdleState();

document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.running && !state.paused) {
    pauseBreathing();
    phaseHelperEl.textContent = "Практика поставлена на паузу, потому что вкладка стала неактивной.";
  }
});

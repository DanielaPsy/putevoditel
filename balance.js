const balanceCategories = [
  { key: "health", name: "Здоровье", short: "Здоровье", color: "#8EA2FF", value: 7 },
  { key: "relationships", name: "Отношения", short: "Отношения", color: "#E6A1C6", value: 6 },
  { key: "finance", name: "Финансы", short: "Финансы", color: "#D8B56A", value: 5 },
  { key: "career", name: "Карьера и реализация", short: "Карьера", color: "#8DBAA8", value: 7 },
  { key: "rest", name: "Отдых и восстановление", short: "Отдых", color: "#C8B4EA", value: 4 },
  { key: "growth", name: "Личностный рост", short: "Рост", color: "#F0B28B", value: 8 },
  { key: "friends", name: "Окружение", short: "Окружение", color: "#85C7D7", value: 6 },
  { key: "joy", name: "Яркость жизни", short: "Радость", color: "#C989A7", value: 5 }
];

const initialBalanceValues = balanceCategories.map((item) => item.value);

const categoriesContainer = document.getElementById("categoriesContainer");
const wheelStage = document.getElementById("wheelStage");
const wheelLegend = document.getElementById("wheelLegend");
const averageScore = document.getElementById("averageScore");
const bestCategory = document.getElementById("bestCategory");
const lowestCategory = document.getElementById("lowestCategory");
const sessionNotes = document.getElementById("sessionNotes");
const downloadSvgBtn = document.getElementById("downloadSvgBtn");
const downloadTxtBtn = document.getElementById("downloadTxtBtn");
const downloadNotesBtn = document.getElementById("downloadNotesBtn");
const resetBalanceBtn = document.getElementById("resetBalanceBtn");

let activeDragIndex = null;

function polarPoint(cx, cy, radius, angleDeg) {
  const angleRad = (angleDeg - 90) * Math.PI / 180;
  return {
    x: cx + radius * Math.cos(angleRad),
    y: cy + radius * Math.sin(angleRad)
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getPolygonPoints(radius, cx, cy) {
  return balanceCategories
    .map((_, index) => {
      const angle = (360 / balanceCategories.length) * index;
      const point = polarPoint(cx, cy, radius, angle);
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

function getShapePoints(cx, cy, maxRadius) {
  return balanceCategories
    .map((item, index) => {
      const angle = (360 / balanceCategories.length) * index;
      const radius = (item.value / 10) * maxRadius;
      const point = polarPoint(cx, cy, radius, angle);
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

function textAnchorByAngle(angle) {
  if (angle === 0 || angle === 180) return "middle";
  return angle > 180 ? "end" : "start";
}

function buildWheelSVG() {
  const size = 560;
  const cx = 280;
  const cy = 280;
  const maxRadius = 175;
  const labelRadius = 225;

  const rings = Array.from({ length: 10 }, (_, index) => {
    const ringRadius = ((index + 1) / 10) * maxRadius;
    return `
      <polygon
        points="${getPolygonPoints(ringRadius, cx, cy)}"
        fill="none"
        stroke="${index === 9 ? "rgba(111,98,104,0.24)" : "rgba(111,98,104,0.10)"}"
        stroke-width="${index === 9 ? "1.4" : "1"}"
      />
    `;
  }).join("");

  const spokes = balanceCategories.map((_, index) => {
    const angle = (360 / balanceCategories.length) * index;
    const point = polarPoint(cx, cy, maxRadius, angle);
    return `
      <line
        x1="${cx}"
        y1="${cy}"
        x2="${point.x}"
        y2="${point.y}"
        stroke="rgba(111,98,104,0.12)"
        stroke-width="1"
      />
    `;
  }).join("");

  const labels = balanceCategories.map((item, index) => {
    const angle = (360 / balanceCategories.length) * index;
    const point = polarPoint(cx, cy, labelRadius, angle);
    return `
      <text
        x="${point.x}"
        y="${point.y}"
        text-anchor="${textAnchorByAngle(angle)}"
        dominant-baseline="middle"
        font-size="13"
        font-family="Segoe UI, sans-serif"
        fill="#544a50"
        font-weight="600"
      >
        ${item.short}
      </text>
    `;
  }).join("");

  const handles = balanceCategories.map((item, index) => {
    const angle = (360 / balanceCategories.length) * index;
    const radius = (item.value / 10) * maxRadius;
    const point = polarPoint(cx, cy, radius, angle);

    return `
      <circle
        cx="${point.x}"
        cy="${point.y}"
        r="18"
        fill="transparent"
        data-handle-index="${index}"
        style="cursor: grab;"
      />
      <circle
        cx="${point.x}"
        cy="${point.y}"
        r="7"
        fill="${item.color}"
        stroke="#fcfaf8"
        stroke-width="3"
        filter="url(#glow)"
        data-handle-index="${index}"
        style="cursor: grab;"
      />
    `;
  }).join("");

  const scoreMarks = [2, 4, 6, 8, 10].map((mark) => {
    const y = cy - (mark / 10) * maxRadius;
    return `
      <text
        x="${cx + 8}"
        y="${y - 4}"
        font-size="11"
        font-family="Segoe UI, sans-serif"
        fill="rgba(111,98,104,0.55)"
      >
        ${mark}
      </text>
    `;
  }).join("");

  const shapePoints = getShapePoints(cx, cy, maxRadius);

  return `
    <svg
      id="balanceSvg"
      viewBox="0 0 ${size} ${size}"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Колесо баланса"
      style="touch-action:none; user-select:none;"
    >
      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="rgba(197,184,215,0.30)" />
          <stop offset="100%" stop-color="rgba(197,184,215,0)" />
        </radialGradient>

        <linearGradient id="shapeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c5b8d7" stop-opacity="0.55" />
          <stop offset="50%" stop-color="#8c9b9a" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#e5d8c8" stop-opacity="0.55" />
        </linearGradient>

        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="${cx}" cy="${cy}" r="${maxRadius + 18}" fill="url(#centerGlow)" />

      ${rings}
      ${spokes}

      <polygon
        points="${shapePoints}"
        fill="url(#shapeGradient)"
        stroke="#6f6268"
        stroke-width="2.2"
      />

      ${handles}
      ${labels}
      ${scoreMarks}

      <circle cx="${cx}" cy="${cy}" r="10" fill="#6f6268" opacity="0.9" />
    </svg>
  `;
}

function buildLegend() {
  wheelLegend.innerHTML = balanceCategories.map((item) => `
    <div class="legend-item">
      <span class="legend-color" style="background:${item.color};"></span>
      <span class="legend-name">${item.name}</span>
      <span class="legend-score">${item.value}/10</span>
    </div>
  `).join("");
}

function updateSummary() {
  const values = balanceCategories.map((item) => item.value);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
  averageScore.textContent = avg.toFixed(1);

  const sorted = [...balanceCategories].sort((a, b) => b.value - a.value);
  bestCategory.textContent = `${sorted[0].name} — ${sorted[0].value}/10`;
  lowestCategory.textContent = `${sorted[sorted.length - 1].name} — ${sorted[sorted.length - 1].value}/10`;
}

function createCells(count, activeCount, color) {
  return Array.from({ length: count }, (_, index) => `
    <span
      class="balance-cell ${index < activeCount ? "active" : ""}"
      style="${index < activeCount ? `background:${color}; border-color:${color};` : ""}"
    ></span>
  `).join("");
}

function syncControlValue(index) {
  const item = balanceCategories[index];
  const score = document.getElementById(`score-${index}`);
  const cells = document.getElementById(`cells-${index}`);
  const range = document.getElementById(`range-${index}`);

  if (score) score.textContent = item.value;
  if (cells) cells.innerHTML = createCells(10, item.value, item.color);
  if (range) range.value = item.value;
}

function renderControls() {
  categoriesContainer.innerHTML = balanceCategories.map((item, index) => `
    <article class="balance-control-card" style="--accent:${item.color};">
      <div class="control-header">
        <div>
          <h3>${item.name}</h3>
          <p>Оцените от 1 до 10, насколько эта сфера сейчас вас удовлетворяет.</p>
        </div>
        <div class="control-score" id="score-${index}">${item.value}</div>
      </div>

      <div class="balance-cells" id="cells-${index}">
        ${createCells(10, item.value, item.color)}
      </div>

      <input
        class="balance-range"
        id="range-${index}"
        type="range"
        min="1"
        max="10"
        step="1"
        value="${item.value}"
      />
    </article>
  `).join("");

  balanceCategories.forEach((item, index) => {
    const range = document.getElementById(`range-${index}`);
    range.addEventListener("input", (event) => {
      item.value = Number(event.target.value);
      syncControlValue(index);
      renderWheel();
    });
  });
}

function getSvgPoint(event, svg) {
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(svg.getScreenCTM().inverse());
}

function updateValueFromPointer(event, index) {
  const svg = document.getElementById("balanceSvg");
  if (!svg) return;

  const cx = 280;
  const cy = 280;
  const maxRadius = 175;
  const angle = (360 / balanceCategories.length) * index;
  const point = getSvgPoint(event, svg);

  const vectorX = point.x - cx;
  const vectorY = point.y - cy;

  const axisAngleRad = (angle - 90) * Math.PI / 180;
  const axisX = Math.cos(axisAngleRad);
  const axisY = Math.sin(axisAngleRad);

  const projection = vectorX * axisX + vectorY * axisY;
  const normalized = clamp(projection / maxRadius, 0.1, 1);
  const value = clamp(Math.round(normalized * 10), 1, 10);

  balanceCategories[index].value = value;
  syncControlValue(index);
  renderWheel();
}

function attachWheelDrag() {
  const svg = document.getElementById("balanceSvg");
  if (!svg) return;

  svg.querySelectorAll("[data-handle-index]").forEach((handle) => {
    handle.addEventListener("pointerdown", (event) => {
      const index = Number(handle.getAttribute("data-handle-index"));
      activeDragIndex = index;
      handle.setPointerCapture?.(event.pointerId);
      updateValueFromPointer(event, index);
    });
  });

  svg.addEventListener("pointermove", (event) => {
    if (activeDragIndex === null) return;
    updateValueFromPointer(event, activeDragIndex);
  });

  const stopDrag = () => {
    activeDragIndex = null;
  };

  svg.addEventListener("pointerup", stopDrag);
  svg.addEventListener("pointercancel", stopDrag);
  svg.addEventListener("pointerleave", (event) => {
    if (event.buttons === 0) stopDrag();
  });

  window.addEventListener("pointerup", stopDrag);
}

function renderWheel() {
  wheelStage.innerHTML = buildWheelSVG();
  buildLegend();
  updateSummary();
  attachWheelDrag();
}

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

async function exportElementToPDF(element, filename, secondElement = null) {
  if (!element) return;

  await ensurePdfLibraries();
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
        backgroundColor: "#fcfaf8",
        scrollY: -window.scrollY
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
  } catch (error) {
    console.error("Ошибка при создании PDF:", error);
    alert("Не удалось создать PDF. Попробуйте ещё раз.");
  } finally {
    document.body.classList.remove("pdf-capture");
  }
}

async function downloadWheelPDF() {
  const wheelCard = document.querySelector(".balance-visual-card");
  await exportElementToPDF(wheelCard, "putevoditel-koleso-balansa.pdf");
}

async function downloadFullBalancePDF() {
  const wheelCard = document.querySelector(".balance-visual-card");
  const notesCard = document.querySelector(".session-note-card");
  await exportElementToPDF(wheelCard, "putevoditel-polnyj-rezultat-balansa.pdf", notesCard);
}

async function downloadNotesPDF() {
  const notesCard = document.querySelector(".session-note-card");
  await exportElementToPDF(notesCard, "putevoditel-zametki-k-sessii.pdf");
}

function resetBalance() {
  balanceCategories.forEach((item, index) => {
    item.value = initialBalanceValues[index];
  });

  sessionNotes.value = "";
  renderControls();
  renderWheel();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

downloadSvgBtn.addEventListener("click", downloadWheelPDF);
downloadTxtBtn.addEventListener("click", downloadFullBalancePDF);
downloadNotesBtn.addEventListener("click", downloadNotesPDF);
resetBalanceBtn.addEventListener("click", resetBalance);

renderControls();
renderWheel();

import "./style.css";

const PLANES = [
  {
    productionPlanId: "4b6abfcb-4b47-44de-98f1-a8a1feed5c47",
    blockName: "201",
    cycleAbbreviation: "P2",
    specieAbbreviation: "XLE",
    areaAbbreviation: "A-4",
    plantingOrPruningDate: "2026-02-24",
    ciclo: "P2",
    camas: 37,
    pambiles: 190,
    plantas: 55840,
    muestra: 17,
    listos: 7,
    estado: "en-curso",
  },
  {
    productionPlanId: "12c99557-b06c-4cab-a6a6-c95a8a0b7a71",
    blockName: "202",
    cycleAbbreviation: "S",
    specieAbbreviation: "XLE",
    areaAbbreviation: "A-4",
    plantingOrPruningDate: "2026-03-31",
    ciclo: "S",
    camas: 37,
    pambiles: 191,
    plantas: 56230,
    muestra: 17,
    listos: 4,
    estado: "en-curso",
  },
  {
    productionPlanId: "7008d4a1-ee5a-4a09-a335-a97ab88cb410",
    blockName: "10",
    cycleAbbreviation: "P2",
    specieAbbreviation: "XLE",
    areaAbbreviation: "CV",
    plantingOrPruningDate: "2026-03-23",
    ciclo: "P2",
    camas: 37,
    pambiles: 188,
    plantas: 57120,
    muestra: 17,
    listos: 0,
    estado: "pendiente",
  },
  {
    productionPlanId: "c8cd9f18-389a-4b03-871b-3b8b5c162ade",
    blockName: "11",
    cycleAbbreviation: "P2",
    specieAbbreviation: "XLE",
    areaAbbreviation: "CV",
    plantingOrPruningDate: "2026-03-26",
    ciclo: "P2",
    camas: 37,
    pambiles: 189,
    plantas: 55960,
    muestra: 17,
    listos: 2,
    estado: "en-curso",
  },
  {
    productionPlanId: "021648f9-98f8-433c-8c91-5414c0e233c6",
    blockName: "304A",
    cycleAbbreviation: "P2",
    specieAbbreviation: "CLO",
    areaAbbreviation: "MH1",
    plantingOrPruningDate: "2025-10-20",
    ciclo: "P2",
    camas: 37,
    pambiles: 192,
    plantas: 58250,
    muestra: 17,
    listos: 17,
    estado: "completado",
  },
  {
    productionPlanId: "a3389138-3624-48fe-bdcb-540c31f6bbae",
    blockName: "304B",
    cycleAbbreviation: "P2",
    specieAbbreviation: "XLE",
    areaAbbreviation: "MH1",
    plantingOrPruningDate: "2026-02-11",
    ciclo: "P2",
    camas: 37,
    pambiles: 190,
    plantas: 56780,
    muestra: 17,
    listos: 8,
    estado: "en-curso",
  },
  {
    productionPlanId: "caf7eee2-6aa9-4bb9-993f-6dd9c4ed288b",
    blockName: "66",
    cycleAbbreviation: "P2",
    specieAbbreviation: "XLE",
    areaAbbreviation: "MH2",
    plantingOrPruningDate: "2026-03-13",
    ciclo: "P2",
    camas: 37,
    pambiles: 193,
    plantas: 57540,
    muestra: 17,
    listos: 1,
    estado: "en-curso",
  },
  {
    productionPlanId: "106b7d2a-eabe-45c1-bac9-9c9315ac5ccf",
    blockName: "68",
    cycleAbbreviation: "P1",
    specieAbbreviation: "XLE",
    areaAbbreviation: "MH2",
    plantingOrPruningDate: "2026-01-15",
    ciclo: "P1",
    camas: 37,
    pambiles: 190,
    plantas: 55620,
    muestra: 17,
    listos: 10,
    estado: "en-curso",
  },
];

const PAMBILES_POR_CAMA = [
  4, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7,
  7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7,
];

const MUESTRA = [
  { cama: 1, pam: 3, estrato: "borde", done: true },
  { cama: 3, pam: 2, estrato: "borde", done: true },
  { cama: 7, pam: 4, estrato: "interior", done: true },
  { cama: 10, pam: 5, estrato: "interior", done: true },
  { cama: 13, pam: 3, estrato: "interior", done: true },
  { cama: 16, pam: 1, estrato: "borde", done: true },
  { cama: 18, pam: 4, estrato: "interior", done: true },
  { cama: 11, pam: 7, estrato: "interior", done: false, active: true },
  { cama: 20, pam: 2, estrato: "interior", done: false },
  { cama: 22, pam: 6, estrato: "interior", done: false },
  { cama: 24, pam: 4, estrato: "interior", done: false },
  { cama: 26, pam: 1, estrato: "borde", done: false },
  { cama: 28, pam: 5, estrato: "interior", done: false },
  { cama: 31, pam: 3, estrato: "interior", done: false },
  { cama: 33, pam: 7, estrato: "interior", done: false },
  { cama: 35, pam: 2, estrato: "borde", done: false },
  { cama: 37, pam: 6, estrato: "borde", done: false },
];

const DEAD_CAMA_VALUES = Array.from({ length: 37 }, (_, i) => ({
  cama: i + 1,
  muertas: i % 9 === 0 ? 2 : i % 5 === 0 ? 1 : 0,
}));

const MODULES = {
  muertas: {
    id: "muertas",
    nombre: "Registro de plantas muertas",
    subtitle: "Selecciona plan para ingresar conteos por cama",
    tipo: "dead",
  },
  alturas: {
    id: "alturas",
    nombre: "Toma de alturas",
    subtitle: "Selecciona plan para ingreso de altura por pambil",
    tipo: "capture-altura",
  },
  r20: {
    id: "r20",
    nombre: "Registro a 20 cm",
    subtitle: "Selecciona plan para ingreso completo por pambil",
    tipo: "capture-complete",
    label: "20 cm",
  },
  r80: {
    id: "r80",
    nombre: "Registro a 80 cm",
    subtitle: "Selecciona plan para ingreso completo por pambil",
    tipo: "capture-complete",
    label: "80 cm",
  },
};

const appState = {
  currentModule: null,
  currentPlan: null,
  captureValues: {
    altura: "",
    diametro: "42.5",
    estructura: "",
    plantas: "",
  },
};

const numPadState = {
  targetType: null,
  targetKey: null,
  value: "",
  allowDecimal: false,
};

const screenModules = document.getElementById("screen-modules");
const screenPlans = document.getElementById("screen-plans");
const screenDead = document.getElementById("screen-dead");
const screenMain = document.getElementById("screen-main");
const screenCaptura = document.getElementById("screen-captura");
const tip = document.getElementById("tip");
const numPad = document.getElementById("num-pad");

function getMuestra(cama, pam) {
  return MUESTRA.find((m) => m.cama === cama && m.pam === pam) || null;
}

function hideAllScreens() {
  [screenModules, screenPlans, screenDead, screenMain, screenCaptura].forEach(
    (s) => {
      s.classList.remove("active");
      s.classList.remove("behind");
    },
  );
}

function showScreen(screen) {
  hideAllScreens();
  screen.classList.add("active");
  hideTip();
  closeNumPad();
}

function goToModules() {
  showScreen(screenModules);
}

function goToPlans() {
  showScreen(screenPlans);
}

function openPlan(plan) {
  appState.currentPlan = plan;
  const module = MODULES[appState.currentModule];
  if (!module) return;

  if (module.tipo === "dead") {
    document.getElementById("dead-title").textContent =
      `Bloque ${plan.blockName} · Plantas muertas`;
    document.getElementById("dead-sub").textContent =
      `${plan.camas} camas · ${plan.specieAbbreviation} · Ciclo ${plan.ciclo}`;
    buildDeadStats();
    showScreen(screenDead);
    return;
  }

  document.getElementById("main-title").textContent =
    `Bloque ${plan.blockName} · ${plan.ciclo}`;
  document.getElementById("main-sub").textContent =
    `${plan.camas} camas · ${plan.pambiles} pambiles · ${plan.muestra} seleccionados`;

  const badge = document.getElementById("main-badge");
  const estadoMap = {
    "en-curso": ["badge-ok", "En curso"],
    completado: ["badge-ok", "Completado"],
    pendiente: ["badge-borde", "Pendiente"],
  };
  const [cls, txt] = estadoMap[plan.estado] || ["badge-ok", plan.estado];
  badge.className = `badge ${cls}`;
  badge.textContent = txt;

  showScreen(screenMain);
}

function goBack() {
  showScreen(screenMain);
}

window.goBack = goBack;
window.goToModules = goToModules;
window.goToPlans = goToPlans;

function switchTab(tab) {
  document
    .getElementById("tab-mapa")
    .classList.toggle("active", tab === "mapa");
  document
    .getElementById("tab-lista")
    .classList.toggle("active", tab === "lista");
  document
    .getElementById("view-mapa")
    .classList.toggle("active", tab === "mapa");
  document
    .getElementById("view-lista")
    .classList.toggle("active", tab === "lista");
  hideTip();
}
window.switchTab = switchTab;

function switchDeadTab(tab) {
  document
    .getElementById("tab-dead-mapa")
    .classList.toggle("active", tab === "mapa");
  document
    .getElementById("tab-dead-lista")
    .classList.toggle("active", tab === "lista");
  document
    .getElementById("view-dead-mapa")
    .classList.toggle("active", tab === "mapa");
  document
    .getElementById("view-dead-lista")
    .classList.toggle("active", tab === "lista");
}
window.switchDeadTab = switchDeadTab;

function showTip(e, cama, pam, m) {
  let inner = `<div class="tip-title">Cama ${cama} · Pambil ${pam}</div>`;
  if (m) {
    const bc =
      m.estrato === "borde"
        ? "background:#FAEEDA;color:#854F0B;"
        : "background:#E6F1FB;color:#185FA5;";
    const plantas = m.done ? "3 / 3" : m.active ? "1 / 3" : "0 / 3";
    const estado = m.done
      ? "Completado"
      : m.active
        ? "En progreso"
        : "Pendiente";
    inner += `<span class="tip-badge" style="${bc}">${m.estrato}</span>`;
    inner += `<div class="tip-row">Plantas: <span>${plantas}</span></div>`;
    inner += `<div class="tip-row">Estado: <span>${estado}</span></div>`;
    inner += `<div class="tip-row" style="margin-top:4px;color:var(--color-text-info);font-weight:500;">Toca para registrar</div>`;
  } else {
    inner += `<div class="tip-row">No seleccionado</div>`;
  }
  tip.innerHTML = inner;
  tip.style.display = "block";
  positionTip(e);
}

function positionTip(e) {
  const x = Math.min(e.clientX + 10, window.innerWidth - 150);
  const y = Math.max(10, e.clientY - 90);
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
}

function hideTip() {
  tip.style.display = "none";
}

function configureCaptureForModule() {
  const module = MODULES[appState.currentModule];
  const isAlturas = module && module.id === "alturas";
  const isR20orR80 = module && (module.id === "r20" || module.id === "r80");
  const label = module?.label;

  document.getElementById("cap-fields-title").textContent = isAlturas
    ? "Variable a registrar"
    : "Variables a registrar";

  const altura = document.getElementById("cap-field-altura");
  const diametro = document.getElementById("cap-field-diametro");
  const estructura = document.getElementById("cap-field-estructura");
  const plantas = document.getElementById("cap-field-plantas");
  const suplenteBtn = document.getElementById("cap-suplente-btn");

  if (isAlturas) {
    altura.style.display = "block";
    diametro.style.display = "none";
    estructura.style.display = "none";
    plantas.style.display = "none";
    suplenteBtn.style.display = "none";
  } else {
    altura.style.display = "block";
    diametro.style.display = "block";
    estructura.style.display = "block";
    plantas.style.display = isR20orR80 ? "block" : "none";
    suplenteBtn.style.display = "block";
  }

  const progress = document.getElementById("cap-progress-text");
  if (label) {
    progress.textContent = `Planta 2 de 3 en este pambil · Medición ${label}`;
  } else {
    progress.textContent = "Planta 2 de 3 en este pambil";
  }

  const saveBtn = document.getElementById("cap-save-btn");
  saveBtn.textContent = isAlturas
    ? "Guardar altura de planta"
    : "Guardar planta 2 de 3";

  document.getElementById("cap-field-altura").classList.add("input-target");
  if (isAlturas) {
    document
      .getElementById("cap-field-diametro")
      .classList.remove("input-target");
    document
      .getElementById("cap-field-estructura")
      .classList.remove("input-target");
    document
      .getElementById("cap-field-plantas")
      .classList.remove("input-target");
  } else {
    document.getElementById("cap-field-diametro").classList.add("input-target");
    document
      .getElementById("cap-field-estructura")
      .classList.add("input-target");
    if (isR20orR80) {
      document
        .getElementById("cap-field-plantas")
        .classList.add("input-target");
    } else {
      document
        .getElementById("cap-field-plantas")
        .classList.remove("input-target");
    }
  }

  renderCaptureValues();
}

function renderCaptureValues() {
  document.getElementById("cap-altura-val").textContent =
    appState.captureValues.altura || "—";
  document.getElementById("cap-diametro-val").textContent =
    appState.captureValues.diametro || "—";
  document.getElementById("cap-estructura-val").textContent =
    appState.captureValues.estructura || "—";
  document.getElementById("cap-plantas-val").textContent =
    appState.captureValues.plantas || "—";
}

function openCaptura(m) {
  const target = m || MUESTRA.find((x) => x.active) || MUESTRA[7];
  document.getElementById("cap-title").textContent =
    `Cama ${target.cama} · Pambil ${target.pam}`;
  document.getElementById("cap-sub").textContent =
    `Planta ID: P${target.pam}-F3-0${(target.cama % 3) + 1}`;

  const badge = document.getElementById("cap-badge");
  badge.textContent = target.estrato === "borde" ? "Borde" : "Interior";
  badge.className =
    "badge " + (target.estrato === "borde" ? "badge-borde" : "badge-interior");

  configureCaptureForModule();
  showScreen(screenCaptura);
}
window.openCaptura = openCaptura;

function buildGrid() {
  const grid = document.getElementById("block-grid");
  let html = "";
  for (let c = 1; c <= 37; c++) {
    const total = PAMBILES_POR_CAMA[c - 1];
    html += `<div class="cama-row"><div class="cama-num">${c}</div><div class="pambiles-track">`;
    for (let p = 1; p <= total; p++) {
      const m = getMuestra(c, p);
      let cls = "pam-normal";
      if (m) {
        if (m.active) cls = "pam-active";
        else if (m.done) cls = "pam-done";
        else cls = m.estrato === "borde" ? "pam-borde" : "pam-interior";
      }
      html += `<div class="pam ${cls}" data-c="${c}" data-p="${p}">${p}</div>`;
    }
    html += "</div></div>";
  }
  grid.innerHTML = html;

  grid.querySelectorAll(".pam").forEach((el) => {
    const c = +el.dataset.c;
    const p = +el.dataset.p;
    const m = getMuestra(c, p);

    el.addEventListener("mouseenter", (e) => showTip(e, c, p, m));
    el.addEventListener("mousemove", (e) => positionTip(e));
    el.addEventListener("mouseleave", hideTip);

    if (m) {
      el.addEventListener("click", () => openCaptura(m));
    }
  });
}

function buildList() {
  const list = document.getElementById("pambil-list");
  let html = "";
  MUESTRA.forEach((m, i) => {
    const num = i + 1;
    let cc;
    let ct;
    let sc;
    let st;
    if (m.done) {
      cc = "c-ok";
      ct = "✓";
      sc = "";
      st = "3 de 3 plantas medidas";
    } else if (m.active) {
      cc = "c-act";
      ct = "→";
      sc = "blue";
      st = "En progreso · 1 de 3 plantas";
    } else {
      cc = "c-pend";
      ct = num;
      sc = "";
      st = "Pendiente";
    }

    const bc = m.estrato === "borde" ? "pb-borde" : "pb-interior";
    const bl = m.estrato === "borde" ? "Borde" : "Interior";
    const pw = m.done ? 100 : m.active ? 33 : 0;
    const prog =
      m.done || m.active
        ? `<div class="progbar"><div class="progfill" style="width:${pw}%"></div></div>`
        : "";

    html += `<div class="prow ${m.active ? "active-row" : ""}" data-idx="${i}">
      <div class="circle ${cc}">${ct}</div>
      <div class="prow-info">
        <div class="prow-name">Cama ${m.cama} · Pambil ${m.pam}</div>
        <div class="prow-sub ${sc}">${st}</div>${prog}
      </div>
      <span class="pbadge ${bc}">${bl}</span>
    </div>`;
  });
  list.innerHTML = html;

  list.querySelectorAll(".prow").forEach((el) => {
    el.addEventListener("click", () => {
      const m = MUESTRA[+el.dataset.idx];
      openCaptura(m);
    });
  });
}

function buildPlans() {
  const container = document.getElementById("plan-list");
  const estadoInfo = {
    "en-curso": { cls: "badge-ok", txt: "En curso" },
    completado: { cls: "badge-complet", txt: "Completado" },
    pendiente: { cls: "badge-borde", txt: "Pendiente" },
  };
  let html = "";

  PLANES.forEach((plan) => {
    const { cls, txt } = estadoInfo[plan.estado];
    const fechaFmt = new Date(
      plan.plantingOrPruningDate + "T00:00:00",
    ).toLocaleDateString("es-EC", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    html += `
    <div class="plan-card" data-plan-id="${plan.productionPlanId}">
      <div class="plan-card-header">
        <div class="plan-bloque-num">${plan.blockName}</div>
        <span class="badge ${cls}">${txt}</span>
      </div>
      <div class="plan-meta-row">
        <div class="plan-meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20c4 0 7-3 7-7V4c-4 0-7 3-7 7v9z"/><path d="M10 11c2 0 4 2 4 4"/></svg>
          <span>Variedad ${plan.specieAbbreviation}</span>
        </div>
        <div class="plan-meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/></svg>
          <span>Área ${plan.areaAbbreviation}</span>
        </div>
      </div>
      <div class="plan-meta-row">
        <div class="plan-meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>Poda ${fechaFmt}</span>
        </div>
        <div class="plan-meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          <span>Ciclo ${plan.ciclo} · ${plan.camas} camas</span>
        </div>
      </div>
      <div class="plan-meta-row">
        <div class="plan-meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="12" x2="15" y2="9"/></svg>
          <span>${plan.plantas.toLocaleString("es-EC")} plantas</span>
        </div>
        <div class="plan-meta-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><line x1="10" y1="7" x2="14" y2="7"/></svg>
          <span>${plan.pambiles} pambiles</span>
        </div>
      </div>
    </div>`;
  });

  container.innerHTML = html;

  container.querySelectorAll(".plan-card").forEach((el) => {
    el.addEventListener("click", () => {
      const plan = PLANES.find((p) => p.productionPlanId === el.dataset.planId);
      if (plan) openPlan(plan);
    });
  });
}

function buildDeadStats() {
  const totalMuertas = DEAD_CAMA_VALUES.reduce((sum, x) => sum + x.muertas, 0);
  const reportadas = DEAD_CAMA_VALUES.filter((x) => x.muertas > 0).length;
  const avg = totalMuertas / DEAD_CAMA_VALUES.length;
  document.getElementById("dead-stat-total").textContent = `${totalMuertas}`;
  document.getElementById("dead-stat-report").textContent = `${reportadas}`;
  document.getElementById("dead-stat-avg").textContent = avg.toFixed(1);
}

function buildDeadGrid() {
  const grid = document.getElementById("dead-grid");
  let html = "";
  DEAD_CAMA_VALUES.forEach((item) => {
    const cls =
      item.muertas === 0
        ? "dead-cama-zero"
        : item.muertas <= 2
          ? "dead-cama-low"
          : "dead-cama-high";
    const pambiles = PAMBILES_POR_CAMA[item.cama - 1];
    const maxWidth = (pambiles / 7) * 100;
    html += `<div class="dead-cama-row" style="max-width: ${maxWidth}%;"><div class="dead-cama-num">${item.cama}</div><button class="dead-cama-track ${cls}" data-cama="${item.cama}"><span class="dead-cama-v">${item.muertas}</span></button></div>`;
  });
  grid.innerHTML = html;

  grid.querySelectorAll(".dead-cama-track").forEach((el) => {
    el.addEventListener("click", () => {
      const cama = +el.dataset.cama;
      const target = DEAD_CAMA_VALUES.find((x) => x.cama === cama);
      if (!target) return;
      openNumPad({
        title: `Cama ${cama} · Plantas muertas`,
        value: String(target.muertas),
        allowDecimal: false,
        targetType: "dead",
        targetKey: cama,
      });
    });
  });
}

function buildDeadList() {
  const list = document.getElementById("dead-list");
  let html = "";
  DEAD_CAMA_VALUES.forEach((item) => {
    html += `<div class="dead-row"><div class="dead-row-main"><span class="dead-row-cama">Cama ${item.cama}</span><span class="dead-row-hint">Plantas muertas registradas</span></div><div class="dead-stepper"><button class="dead-step-value dead-step-value-btn" data-cama="${item.cama}">${item.muertas}</button></div></div>`;
  });
  list.innerHTML = html;

  list.querySelectorAll(".dead-step-value-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cama = +btn.dataset.cama;
      const target = DEAD_CAMA_VALUES.find((x) => x.cama === cama);
      if (!target) return;
      openNumPad({
        title: `Cama ${cama} · Plantas muertas`,
        value: String(target.muertas),
        allowDecimal: false,
        targetType: "dead",
        targetKey: cama,
      });
    });
  });
}

function openNumPad({ title, value, allowDecimal, targetType, targetKey }) {
  numPadState.targetType = targetType;
  numPadState.targetKey = targetKey;
  numPadState.allowDecimal = allowDecimal;
  numPadState.value = value ?? "";
  document.getElementById("num-pad-title").textContent = title;
  renderNumPadValue();
  numPad.classList.add("open");
}

function closeNumPad() {
  numPad.classList.remove("open");
}

function renderNumPadValue() {
  document.getElementById("num-pad-value").textContent =
    numPadState.value === "" ? "0" : numPadState.value;
}

function applyNumPadValue() {
  if (numPadState.targetType === "capture") {
    appState.captureValues[numPadState.targetKey] = numPadState.value;
    renderCaptureValues();
  }

  if (numPadState.targetType === "dead") {
    const cama = numPadState.targetKey;
    const target = DEAD_CAMA_VALUES.find((x) => x.cama === cama);
    if (target) {
      const parsed = Number.parseInt(numPadState.value || "0", 10);
      target.muertas = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
      buildDeadGrid();
      buildDeadList();
      buildDeadStats();
    }
  }

  closeNumPad();
}

function bindNumPad() {
  document.getElementById("cap-field-altura").addEventListener("click", () => {
    openNumPad({
      title: "Altura (cm)",
      value: appState.captureValues.altura,
      allowDecimal: true,
      targetType: "capture",
      targetKey: "altura",
    });
  });

  document
    .getElementById("cap-field-diametro")
    .addEventListener("click", () => {
      if (
        document.getElementById("cap-field-diametro").style.display === "none"
      )
        return;
      openNumPad({
        title: "Diámetro (mm)",
        value: appState.captureValues.diametro,
        allowDecimal: true,
        targetType: "capture",
        targetKey: "diametro",
      });
    });

  document
    .getElementById("cap-field-estructura")
    .addEventListener("click", () => {
      if (
        document.getElementById("cap-field-estructura").style.display === "none"
      )
        return;
      openNumPad({
        title: "Estructura (cm)",
        value: appState.captureValues.estructura,
        allowDecimal: true,
        targetType: "capture",
        targetKey: "estructura",
      });
    });

  document.getElementById("cap-field-plantas").addEventListener("click", () => {
    if (document.getElementById("cap-field-plantas").style.display === "none")
      return;
    openNumPad({
      title: "Número de plantas",
      value: appState.captureValues.plantas,
      allowDecimal: false,
      targetType: "capture",
      targetKey: "plantas",
    });
  });

  numPad.querySelectorAll(".num-key").forEach((keyBtn) => {
    keyBtn.addEventListener("click", () => {
      const key = keyBtn.dataset.key;
      if (key === "del") {
        numPadState.value = numPadState.value.slice(0, -1);
        renderNumPadValue();
        return;
      }
      if (key === ".") {
        if (!numPadState.allowDecimal || numPadState.value.includes("."))
          return;
        numPadState.value =
          numPadState.value === "" ? "0." : `${numPadState.value}.`;
        renderNumPadValue();
        return;
      }
      numPadState.value += key;
      renderNumPadValue();
    });
  });

  document
    .getElementById("num-pad-cancel")
    .addEventListener("click", closeNumPad);
  document
    .getElementById("num-pad-ok")
    .addEventListener("click", applyNumPadValue);
}

function bindModules() {
  const subtitle = document.getElementById("plans-subtitle");
  document.querySelectorAll(".module-card").forEach((card) => {
    card.addEventListener("click", () => {
      const moduleId = card.dataset.module;
      const module = MODULES[moduleId];
      if (!module) return;
      appState.currentModule = moduleId;
      subtitle.textContent = module.subtitle;
      showScreen(screenPlans);
    });
  });
}

buildPlans();
buildGrid();
buildList();
buildDeadGrid();
buildDeadList();
buildDeadStats();
bindModules();
bindNumPad();
showScreen(screenModules);

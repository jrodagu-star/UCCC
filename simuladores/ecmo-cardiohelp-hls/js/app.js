(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const STORE = 'uccc-ecmo-cardiohelp-hls';

let tab = 'inicio';
let modePref = 'va';
const model = new EcmoModel();
const heroModel = new EcmoModel();
const heroFace = $('.console-face[data-face="hero"]');
const deviceFace = $('.console-face[data-face="device"]');
let screen = 'presiones';
const SCREENS = {
  arranque: ['assets/pantalla-arranque.jpg', 'Pantalla de arranque Maquet Getinge'],
  presiones: ['assets/pantalla-presiones.jpg', 'Pantalla de inicio con flujo, rpm, Pven, Part, ΔP y SvO₂'],
  sangre: ['assets/consola-cardiohelp.jpg', 'Pantalla de parámetros de la sangre'],
  menu: ['assets/pantalla-menu.jpg', 'Menú de funciones del Cardiohelp'],
  terapia: ['assets/pantalla-terapia.jpg', 'Selección del tipo de terapia'],
  bateria: ['assets/pantalla-bateria.jpg', 'Estado de las baterías'],
};

const LPM_SCALE = [[10, 94], [8, 150], [6, 206], [4, 272], [2, 341], [0, 396]];
const ML_SCALE = [[1000, 112], [800, 158], [600, 204], [400, 273], [200, 321], [100, 365], [0, 400]];
const FLOW_H = 509;
const MIX = { cx: 109, cy: 332, w: 208, h: 407 };

function fmt1(n) { return n.toFixed(1).replace('.', ','); }
function yOnScale(scale, value) {
  const v = Math.max(scale[scale.length - 1][0], Math.min(scale[0][0], value));
  for (let i = 0; i < scale.length - 1; i++) {
    const [v1, y1] = scale[i], [v0, y0] = scale[i + 1];
    if (v <= v1 && v >= v0) {
      const t = (v1 === v0) ? 0 : (v1 - v) / (v1 - v0);
      return y1 + (y0 - y1) * t;
    }
  }
  return scale[scale.length - 1][1];
}
function valueOnScale(scale, y) {
  const top = scale[0][1], bot = scale[scale.length - 1][1];
  const yy = Math.max(top, Math.min(bot, y));
  for (let i = 0; i < scale.length - 1; i++) {
    const [v1, y1] = scale[i], [v0, y0] = scale[i + 1];
    if (yy >= y1 && yy <= y0) {
      const t = (y0 === y1) ? 0 : (yy - y1) / (y0 - y1);
      return v1 + (v0 - v1) * t;
    }
  }
  return scale[scale.length - 1][0];
}
function fio2Angle(f) {
  const a0 = 223, span = 265;
  const t = (Math.max(21, Math.min(100, f)) - 21) / 79;
  return (a0 + span * t) % 360;
}
function angleToFio2(deg) {
  let d = (deg - 223 + 360) % 360;
  if (d > 265) d = d < 312 ? 265 : 0;
  return Math.round(21 + (d / 265) * 79);
}
function paintFace(face, m) {
  if (!face) return;
  const set = (k, text, warn) => {
    const el = face.querySelector(`[data-k="${k}"]`);
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('warn', !!warn);
  };
  set('flow', fmt1(m.flow), m.flow < 2);
  set('rpm', String(Math.round(m.rpm)), m.rpm < 1500);
  set('tven', fmt1(m.tven), m.tven < 35 || m.tven > 38);
  set('tart', fmt1(m.tart), false);
  set('hb', fmt1(m.hb), m.hb < 8);
  set('hct', fmt1(m.hct), false);
  set('svo2', fmt1(m.svo2), m.svo2 < 65);
  const alarm = face.querySelector('[data-k="alarm"]');
  if (m.alarm) {
    alarm.hidden = false;
    alarm.textContent = m.alarm.title;
    alarm.classList.toggle('mid', m.alarm.level !== 'high');
  } else alarm.hidden = true;
}
function setScreen(name) {
  if (!SCREENS[name]) return;
  screen = name;
  deviceFace.className = 'console-face screen-' + name;
  const img = $('#deviceImg');
  img.src = SCREENS[name][0];
  img.alt = SCREENS[name][1];
  $$('.screen-keys button').forEach(b => b.setAttribute('aria-pressed', b.dataset.screen === name));
  paintDevice(model);
  if (name === 'arranque') {
    clearTimeout(setScreen.bootT);
    setScreen.bootT = setTimeout(() => { if (screen === 'arranque') setScreen('presiones'); }, 1600);
  }
}
function paintDevice(m) {
  if (!deviceFace) return;
  paintFace(deviceFace, m);
  const set = (k, text, warn) => {
    const el = deviceFace.querySelector(`[data-p="${k}"]`);
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('warn', !!warn);
  };
  set('flow', fmt1(m.flow), m.flow < 2);
  set('rpm', String(Math.round(m.rpm)), m.rpm < 1500);
  set('pven', String(Math.round(m.pven)), m.pven < -80);
  set('part', String(Math.round(m.part)), m.part > 300);
  set('dp', String(Math.round(m.dp)), m.dp > 50);
  set('svo2', fmt1(m.svo2), m.svo2 < 65);
  const alarm = deviceFace.querySelector('[data-p="alarm"]');
  alarm.textContent = m.alarm ? m.alarm.title : 'Sin alarmas';
  alarm.classList.toggle('on', !!m.alarm);
  const pct = m.battery ? '64 %' : '100 %';
  set('bat1', pct, m.battery);
  set('bat2', m.battery ? '58 %' : '100 %', m.battery);
  set('batsrc', m.battery ? 'En batería' : 'Conectado a red', m.battery);
}
function paintGas(m) {
  const low = Math.min(1, Math.max(0, m.sweep)) * 1000;
  $('#ballLow').style.top = (yOnScale(ML_SCALE, low) / FLOW_H * 100) + '%';
  $('#ballSweep').style.top = (yOnScale(LPM_SCALE, m.sweep) / FLOW_H * 100) + '%';
  $('#mixerPointer').style.transform = `rotate(${fio2Angle(m.fdo2)}deg)`;
  $('#mixer').setAttribute('aria-valuenow', String(Math.round(m.fdo2)));
  $('#flows').setAttribute('aria-valuenow', m.sweep.toFixed(1));
}

const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { return {}; } })();
const doneSet = new Set(saved.done || []);
function persist() {
  localStorage.setItem(STORE, JSON.stringify({ done: [...doneSet], quiz: saved.quiz || null }));
}

const toastEl = $('#toast'); let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); }

function setTab(t) {
  tab = t;
  $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + t));
  if (t === 'consola' || t === 'sim') placeConsole(t);
  if (t === 'quiz' && !$('#quiz').dataset.ready) { $('#quiz').dataset.ready = '1'; quizMenu(); }
  window.scrollTo({ top: 0 });
}
$$('.tabs button').forEach(b => b.onclick = () => setTab(b.dataset.tab));
$$('[data-goto]').forEach(b => b.onclick = () => setTab(b.dataset.goto));

function placeConsole(where) {
  const slot = where === 'consola' ? $('#slotConsola') : $('#slotSim');
  const device = $('#device');
  if (device.parentElement !== slot) slot.appendChild(device);
}

$$('.screen-keys button').forEach(b => b.onclick = () => setScreen(b.dataset.screen));
deviceFace.addEventListener('click', (e) => {
  const hot = e.target.closest('.hot');
  if (!hot) return;
  if (hot.dataset.screen) setScreen(hot.dataset.screen);
  if (hot.dataset.go === 'pagina') setScreen(screen === 'sangre' ? 'presiones' : 'sangre');
  if (hot.dataset.therapy === 'va' || hot.dataset.therapy === 'vv') {
    const btn = $(`[data-mode="${hot.dataset.therapy}"]`);
    if (btn) btn.click();
    setScreen('presiones');
  }
  if (hot.dataset.therapy === 'otra') toast('Este simulador practica v-a ECLS y v-v ECLS');
});

$$('[data-mode]').forEach(b => b.onclick = () => {
  modePref = b.dataset.mode;
  $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x.dataset.mode === modePref));
  const first = SCENARIOS.find(s => s.mode === modePref && s.steps.length === 0) || SCENARIOS[0];
  if (tab === 'sim') engine.load(first.id);
  else { model.resetFrom(first); paintPatient(); }
  if (tab === 'cebado') renderProc();
  toast(modePref === 'va' ? 'Modalidad VA' : 'Modalidad VV');
});

function paintPatient() {
  const m = model;
  $('#ptMap').textContent = Math.round(m.map);
  $('#ptPulse').textContent = Math.round(m.pulse);
  $('#ptSpo2').textContent = Math.round(m.harlequin ? m.spo2pre : m.spo2);
  $('#ptLac').textContent = m.lactate.toFixed(1).replace('.', ',');
  $('#rpmOut').textContent = Math.round(m.rpm) + ' rpm';
  $('#flowOut').textContent = m.flow.toFixed(1).replace('.', ',') + ' L/min';
  $('#fdo2Out').textContent = Math.round(m.fdo2) + ' %';
  $('#sweepOut').textContent = m.sweep.toFixed(1).replace('.', ',') + ' L/min';
  const press = $('#device');
  const setP = (k, v, warn) => {
    const el = press.querySelector(`[data-k="${k}"]`);
    el.textContent = Math.round(v) + ' mmHg';
    el.classList.toggle('warn', !!warn);
  };
  setP('pven', m.pven, m.pven < -80);
  setP('pint', m.pint, false);
  setP('part', m.part, m.part > 300);
  setP('dp', m.dp, m.dp > 50);
  paintDevice(m);
  paintGas(m);
}

$('#rpmDown').onclick = () => { model.setRpm(model.rpm - 100); engine.onConsole('rpm-down'); paintPatient(); };
$('#rpmUp').onclick = () => { model.setRpm(model.rpm + 100); engine.onConsole('rpm-up'); paintPatient(); };
function setFdo2(v) { model.fdo2 = Math.max(21, Math.min(100, Math.round(v))); paintPatient(); }
function setSweep(v) { model.sweep = Math.max(0, Math.min(10, Math.round(v * 10) / 10)); paintPatient(); }
function bindDrag(el, onPoint) {
  const point = (e) => {
    const r = el.getBoundingClientRect();
    onPoint((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  };
  el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); point(e); });
  el.addEventListener('pointermove', (e) => { if (el.hasPointerCapture(e.pointerId)) point(e); });
}
bindDrag($('#mixer'), (x, y) => {
  const dx = x * MIX.w - MIX.cx;
  const dy = y * MIX.h - MIX.cy;
  const deg = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
  setFdo2(angleToFio2(deg));
});
$('#mixer').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setFdo2(model.fdo2 + 1); e.preventDefault(); }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setFdo2(model.fdo2 - 1); e.preventDefault(); }
});
bindDrag($('#flows'), (x, y) => {
  const py = y * FLOW_H;
  if (x < 0.5) setSweep(valueOnScale(ML_SCALE, py) / 1000);
  else setSweep(valueOnScale(LPM_SCALE, py));
});
$('#flows').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { setSweep(model.sweep + 0.1); e.preventDefault(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { setSweep(model.sweep - 0.1); e.preventDefault(); }
});
$('#btnFdo2').onclick = () => { model.fdo2 = Math.min(100, model.fdo2 + 20); engine.onConsole('fdo2-up'); paintPatient(); };
$('#btnSweep').onclick = () => { model.sweep = Math.min(10, model.sweep + 1); engine.onConsole('sweep-up'); paintPatient(); };
$('#btnClamp').onclick = () => { model.clamped = true; engine.act('clamp'); };
$('#btnCrank').onclick = () => { model.manual = true; model.pumpStop = false; model.setRpm(2500); engine.act('manivela'); paintPatient(); };
$('#btnMains').onclick = () => { model.battery = false; if (model.alarm && model.s.battery) model.alarm = null; engine.act('red'); };

function buildCircuit() {
  const svg = $('#hlsSvg');
  svg.innerHTML = `
    <rect x="20" y="70" width="860" height="18" rx="9" fill="#244056"/>
    <rect x="20" y="250" width="860" height="18" rx="9" fill="#6a3030"/>
    <text x="28" y="62" fill="#8fb7c9" font-size="13">Drenaje venoso</text>
    <text x="28" y="292" fill="#e0a0a0" font-size="13">Retorno</text>
    <rect x="300" y="108" width="250" height="130" rx="16" fill="#1a2833" stroke="#4d6678"/>
    <circle cx="355" cy="173" r="34" fill="#243848" stroke="#7ddec8"/>
    <text x="355" y="178" text-anchor="middle" fill="#d7efe9" font-size="12">Bomba</text>
    <rect x="410" y="128" width="118" height="90" rx="8" fill="#203140" stroke="#7aa0b5"/>
    <text x="469" y="178" text-anchor="middle" fill="#d7efe9" font-size="12">Oxigenador</text>
    <rect x="548" y="96" width="18" height="28" rx="3" fill="#d7c27a"/>
    <text x="575" y="112" fill="#d7c27a" font-size="12">Gas</text>
  `;
  PARTS.forEach((p, i) => {
    const pos = [
      [48, 79], [170, 79], [355, 173], [400, 128], [469, 173], [500, 210],
      [545, 173], [640, 259], [760, 259], [850, 259], [250, 79], [210, 120],
      [557, 88], [600, 150],
    ][i];
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'hs');
    g.setAttribute('data-id', p.id);
    g.innerHTML = `<circle class="b" cx="${pos[0]}" cy="${pos[1]}" r="12"></circle><text x="${pos[0]}" y="${pos[1] + 4}">${i + 1}</text>`;
    g.onclick = () => selectPart(p.id);
    svg.appendChild(g);
  });
  const list = $('#partList');
  PARTS.forEach((p, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" data-id="${p.id}">${i + 1}. ${p.name}</button>`;
    li.querySelector('button').onclick = () => selectPart(p.id);
    list.appendChild(li);
  });
  selectPart('bomba');
}
function selectPart(id) {
  const p = PARTS.find(x => x.id === id);
  $$('.hs').forEach(g => g.classList.toggle('on', g.dataset.id === id));
  $$('#partList button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
  $('#partInfo').innerHTML = `<p class="eyebrow">Set HLS</p><h3>${p.name}</h3><p>${p.desc}</p>`;
}

const proc = { id: PROCEDURES[0].id, done: [], alarm: null };
function procLog(cls, msg) {
  const li = document.createElement('li');
  li.className = cls; li.textContent = msg;
  $('#primeLog').prepend(li);
}
function stepLabel(st) {
  if (st.a === 'terapia') return 'Elegir la aplicación de terapia ECMO-' + modePref.toUpperCase();
  return st.label;
}
function renderProcList() {
  const box = $('#procList');
  box.innerHTML = '';
  PROCEDURES.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.id = p.id;
    b.textContent = p.name;
    b.classList.toggle('on', p.id === proc.id);
    b.onclick = () => loadProc(p.id);
    box.appendChild(b);
  });
}
function loadProc(id) {
  const p = PROCEDURES.find(x => x.id === id);
  proc.id = id;
  proc.done = p.steps.map(() => false);
  proc.alarm = null;
  $('#primeLog').innerHTML = '';
  procLog('info', p.goal);
  renderProcList();
  renderProc();
}
function renderProc() {
  const p = PROCEDURES.find(x => x.id === proc.id);
  const next = proc.done.findIndex(x => !x);
  $('#procCat').textContent = 'Procedimiento';
  $('#procName').textContent = p.name;
  $('#procGoal').textContent = p.goal;
  const alarm = $('#procAlarm');
  if (proc.alarm) {
    alarm.hidden = false;
    alarm.textContent = proc.alarm.title;
    alarm.classList.toggle('mid', proc.alarm.level !== 'high');
  } else alarm.hidden = true;
  $('#procNext').textContent = next < 0 ? 'Procedimiento completado.' : 'Siguiente: ' + stepLabel(p.steps[next]);
  const state = $('#procState');
  state.innerHTML = '';
  p.steps.forEach((st, i) => {
    const s = document.createElement('span');
    s.textContent = (i + 1) + '';
    s.title = stepLabel(st);
    if (proc.done[i]) s.classList.add('on');
    state.appendChild(s);
  });
  const actions = [];
  p.steps.forEach(st => { if (!actions.includes(st.a)) actions.push(st.a); });
  (p.distractors || []).forEach(a => { if (!actions.includes(a)) actions.push(a); });
  const grid = $('#procActions');
  grid.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.innerHTML = '<div class="row"></div>';
  actions.forEach(id => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'abtn';
    b.dataset.a = id;
    b.textContent = id === 'terapia' ? 'Elegir terapia ECMO-' + modePref.toUpperCase() : (PROC_ACTIONS[id] || id);
    b.onclick = () => procAct(id);
    wrap.querySelector('.row').appendChild(b);
  });
  grid.appendChild(wrap);
}
function procAct(id) {
  const p = PROCEDURES.find(x => x.id === proc.id);
  const next = proc.done.findIndex(x => !x);
  if (next < 0) { procLog('info', 'Procedimiento terminado. Reinicia o elige otro.'); return; }
  const st = p.steps[next];
  const btn = $(`.abtn[data-a="${id}"]`);
  const flash = (c) => { if (btn) { btn.classList.add(c); setTimeout(() => btn.classList.remove(c), 800); } };
  if (id !== st.a) {
    const later = p.steps.findIndex((s, i) => s.a === id && !proc.done[i]);
    const msg = (p.wrong && p.wrong[id]) || (later > next ? 'Todavía no: antes, «' + stepLabel(st) + '».' : 'Esa acción no corresponde a este momento del procedimiento.');
    procLog('bad', msg);
    flash('bad');
    return;
  }
  proc.done[next] = true;
  if (st.alarm) proc.alarm = st.alarm;
  if (st.clearAlarm) proc.alarm = null;
  if (st.a === 'inicializar') setScreen('arranque');
  if (st.a === 'terapia') setScreen('terapia');
  if (st.a === 'baterias') setScreen('bateria');
  procLog('good', stepLabel(st));
  flash('good');
  if (proc.done.every(Boolean)) procLog('good', 'Procedimiento docente completado.');
  renderProc();
}
$('#primeReset').onclick = () => loadProc(proc.id);

const engine = {
  s: null, done: [], resolved: false,
  load(id) {
    const s = SCENARIOS.find(x => x.id === id);
    this.s = s; this.done = s.steps.map(() => false); this.resolved = false;
    model.resetFrom(s);
    modePref = s.mode;
    $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x.dataset.mode === modePref));
    $$('#scenList button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    $('#scCat').textContent = s.cat;
    $('#scName').textContent = s.name;
    $('#scVignette').textContent = s.vignette;
    $('#log').innerHTML = '';
    $('#explain').hidden = true;
    this.log(s.alarm ? 'warn' : 'info', s.alarm ? s.alarm.title : 'Sin alarmas. Explora la consola.');
    this.renderSteps(); this.renderActions(); paintPatient();
    if (!s.steps.length) this.explain(false);
  },
  log(cls, msg) { const li = document.createElement('li'); li.className = cls; li.textContent = msg; $('#log').prepend(li); },
  renderList() {
    const box = $('#scenList');
    box.innerHTML = '';
    let cat = '';
    SCENARIOS.forEach(s => {
      if (s.cat !== cat) { cat = s.cat; const h = document.createElement('h4'); h.textContent = cat; box.appendChild(h); }
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.id = s.id;
      b.textContent = s.name;
      if (doneSet.has(s.id)) b.classList.add('done');
      b.onclick = () => this.load(s.id);
      box.appendChild(b);
    });
  },
  renderSteps() {
    const ol = $('#stepsList'); ol.innerHTML = '';
    $('#stepsCard').hidden = !this.s.steps.length;
    let next = false;
    this.s.steps.forEach((st, i) => {
      const li = document.createElement('li');
      li.textContent = st.label;
      if (this.done[i]) li.className = 'done';
      else if (!next) { li.className = 'next'; next = true; }
      ol.appendChild(li);
    });
    $('#stepsCard').classList.toggle('hide-steps', !$('#showSteps').checked);
  },
  renderActions() {
    const g = $('#actionGrid'); g.innerHTML = '';
    const groups = {};
    ACTIONS.forEach(a => (groups[a.group] = groups[a.group] || []).push(a));
    Object.entries(groups).forEach(([name, list]) => {
      const wrap = document.createElement('div');
      wrap.innerHTML = `<h5>${name}</h5><div class="row"></div>`;
      list.forEach(a => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'abtn'; b.dataset.a = a.id; b.textContent = a.label;
        b.onclick = () => this.act(a.id);
        wrap.querySelector('.row').appendChild(b);
      });
      g.appendChild(wrap);
    });
  },
  onConsole(id) {
    if (!this.s || !this.s.steps.length) return;
    this.act(id, true);
  },
  act(id, fromConsole) {
    if (!this.s) return;
    if (this.resolved) { this.log('info', 'Escenario resuelto. Elige otro o pulsa Reiniciar.'); return; }
    const s = this.s;
    const idx = s.steps.findIndex((st, i) => st.a === id && !this.done[i]);
    const btn = $(`.abtn[data-a="${id}"]`);
    const flash = (c) => { if (btn) { btn.classList.add(c); setTimeout(() => btn.classList.remove(c), 800); } };
    if (idx >= 0) {
      const prev = this.done.findIndex((d, i) => !d && i < idx);
      if (prev >= 0) { this.log('warn', 'Todavía no: antes, «' + s.steps[prev].label + '».'); flash('bad'); return; }
      this.done[idx] = true; flash('good');
      this.applyEffect(id);
      this.log('good', s.steps[idx].label);
      this.renderSteps(); this.check(); paintPatient();
      return;
    }
    if (s.steps.some((st, i) => st.a === id && this.done[i])) { this.log('info', 'Ya realizado.'); return; }
    if (!s.steps.length) { this.log('info', 'Escenario libre: observa cómo cambian flujo y presiones.'); return; }
    const fb = (s.wrong && s.wrong[id]) || DEFAULT_FEEDBACK[id] || 'No indicado ahora.';
    this.log('bad', fb); flash('bad');
    if (id === 'rpm-up' && s.chatter) { model.setRpm(model.rpm + 200); model.chatter = true; }
  },
  applyEffect(id) {
    if (id === 'rpm-down') model.setRpm(Math.max(1800, model.rpm - 300));
    if (id === 'volumen' || id === 'acodar' || id === 'rpm-down') {
      model.chatter = false;
      model.pven = -48;
      model.flow = Math.max(model.flow, 3.8);
      model.s = { ...model.s, flow: Math.max(model.s.flow, 3.8), pven: -48, chatter: false };
    }
    if (id === 'fdo2-up') model.fdo2 = 100;
    if (id === 'sweep-up') { model.sweep = 4; model.paco2 = 42; }
    if (id === 'clamp') { model.clamped = true; model.flow = 0; model.retro = false; }
    if (id === 'red') { model.battery = false; model.alarm = null; }
    if (id === 'reset-burbuja' || id === 'manivela') { model.bubble = false; model.pumpStop = false; model.clamped = false; }
  },
  check() {
    if (this.s.steps.length && this.done.every(Boolean)) {
      this.resolved = true;
      doneSet.add(this.s.id); persist();
      model.alarm = null; model.chatter = false; model.pumpStop = false; model.clamped = false;
      if (model.flow < 3) { model.s = { ...model.s, flow: 4.0 }; model.flow = 4.0; }
      this.log('good', 'Problema resuelto.');
      this.explain(true); this.renderList(); toast('Escenario resuelto');
    }
  },
  explain(resolved) {
    const s = this.s, e = $('#explain'); e.hidden = false;
    e.innerHTML = `<h3>${resolved ? 'Resuelto' : 'Qué observar'}</h3><ul>${s.see.map(x => `<li>${x}</li>`).join('')}</ul><p class="muted">${s.teach}</p>`;
  },
};
$('#showSteps').onchange = () => engine.renderSteps();
$('#restartBtn').onclick = () => engine.load(engine.s.id);

function quizMenu() {
  $('#quiz').innerHTML = `<div class="qcard"><p class="eyebrow">Autoevaluación</p><h2>16 preguntas</h2><p class="muted">Circuito HLS, consola, montaje, alarmas y prioridades de la unidad.</p><button class="btn primary" id="qStart" type="button">Empezar</button></div>`;
  $('#qStart').onclick = startQuiz;
}
function startQuiz() {
  const qs = QUIZ.map(q => q).sort(() => Math.random() - 0.5);
  let i = 0, score = 0;
  const show = () => {
    if (i >= qs.length) {
      saved.quiz = { score, total: qs.length }; persist();
      $('#quiz').innerHTML = `<div class="qcard"><p class="eyebrow">Resultado</p><h2>${score} / ${qs.length}</h2><p class="muted">${score >= 10 ? 'Buen dominio de las prioridades del circuito.' : 'Repasa los escenarios y la pestaña de manejo.'}</p><div class="qend"><button class="btn primary" id="qAgain" type="button">Repetir</button></div></div>`;
      $('#qAgain').onclick = startQuiz;
      return;
    }
    const q = qs[i];
    $('#quiz').innerHTML = `<div class="qcard"><div class="qtop"><span>Pregunta ${i + 1} de ${qs.length}</span><span>Aciertos: ${score}</span></div><div class="qprog"><i style="width:${i / qs.length * 100}%"></i></div><h3>${q.q}</h3><div class="qopts"></div></div>`;
    const opts = $('#quiz .qopts');
    q.o.forEach((o, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = o;
      b.onclick = () => {
        [...opts.children].forEach(x => x.disabled = true);
        b.classList.add(k === q.a ? 'right' : 'wrong');
        opts.children[q.a].classList.add('right');
        if (k === q.a) score++;
        const ex = document.createElement('p');
        ex.className = 'muted';
        ex.textContent = q.e;
        const nx = document.createElement('button');
        nx.className = 'btn primary'; nx.type = 'button'; nx.textContent = i + 1 < qs.length ? 'Siguiente' : 'Ver resultado';
        nx.onclick = () => { i++; show(); };
        $('#quiz .qcard').append(ex, nx);
      };
      opts.appendChild(b);
    });
  };
  show();
}

function buildManejo() {
  const care = [
    'Consola enchufada, batería y manivela localizadas',
    '4 pinzas y tijeras a pie de cama',
    'Circuito recorrido de drenaje a retorno',
    'Cánulas fijadas, sin tracción',
    'Flujo, rpm, Pven, Part y ΔP anotados',
    'FdO₂ y sweep contrastados con la pauta',
    'Pierna y DPC exploradas si el retorno es femoral',
    'Gasometría identificando siempre el punto de muestra',
  ];
  care.forEach(c => {
    const li = document.createElement('li');
    li.innerHTML = `<input type="checkbox"><span>${c}</span>`;
    $('#careList').appendChild(li);
  });
}
$$('.subtabs [data-sub]').forEach(b => b.onclick = () => {
  $$('.subtabs [data-sub]').forEach(x => x.setAttribute('aria-selected', x === b));
  $$('#tab-manejo .subpanel').forEach(sp => { sp.hidden = sp.id !== 'sub-' + b.dataset.sub; });
});

buildCircuit();
loadProc(PROCEDURES[0].id);
buildManejo();
engine.renderList();
engine.load('va-normal');
placeConsole('sim');

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (tab === 'sim' || tab === 'consola') { model.tick(dt); paintPatient(); }
  if (tab === 'inicio') { heroModel.tick(dt); paintFace(heroFace, heroModel); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();

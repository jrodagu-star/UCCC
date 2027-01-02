(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const STORE = 'uccc-ecmo-cardiohelp-hls';

let tab = 'inicio';
let modePref = 'va';
const model = new EcmoModel();
const consola = $('#consola');
let situacion = null; // pantalla abierta en la consola, para recuperarla al cambiar de pestaña
let giro = 0;
let giroT;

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
const enviado = new WeakMap();
function enviarConsola(marco, m, restaurar) {
  const datos = {
    flujo: Math.round(m.flow * 100) / 100, rpm: Math.round(m.rpm), pven: m.pven, part: m.part, pint: m.pint, dp: m.dp,
    svo2: m.svo2, tart: m.tart, tven: m.tven, hb: m.hb, hct: m.hct, burbuja: m.bubble, bateria: m.battery,
  };
  const texto = JSON.stringify(datos);
  if (!restaurar && enviado.get(marco) === texto) return;
  enviado.set(marco, texto);
  marco.contentWindow?.postMessage({ canal: 'cardiohelp', tipo: 'estado', datos, restaurar }, '*');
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

const DESTINO = {
  hls: ['circuito', 'circ-hls'],
  canulas: ['circuito', 'circ-canulas'],
  consola: ['circuito', 'circ-consola'],
};

function mostrarCircuito(sub) {
  sub = sub || 'circ-esquema';
  const menu = $('#circuitoMenu');
  if (!menu) return;
  menu.querySelectorAll('[data-sub]').forEach(b => b.classList.toggle('on', b.dataset.sub === sub));
  $$('#tab-circuito .proc-detalle > .subpanel').forEach(sp => {
    sp.hidden = sp.id !== 'sub-' + sub;
  });
  if (sub === 'circ-consola') placeConsole('consola');
}

function setTab(t) {
  const dest = DESTINO[t];
  let sub;
  if (dest) {
    sub = dest[1];
    t = dest[0];
  }
  tab = t;
  $$('.tabs [data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + t));
  if (t === 'circuito') mostrarCircuito(sub);
  else if (t === 'sim') placeConsole('sim');
  if (t === 'quiz' && !$('#quiz').dataset.ready) { $('#quiz').dataset.ready = '1'; quizMenu(); }
  window.scrollTo({ top: 0 });
}
$$('.tabs [data-tab]').forEach(b => b.onclick = () => setTab(b.dataset.tab));
$$('[data-goto]').forEach(b => b.onclick = () => setTab(b.dataset.goto));
$$('#circuitoMenu [data-sub]').forEach(b => b.onclick = () => mostrarCircuito(b.dataset.sub));

function placeConsole(where) {
  const slot = where === 'consola' ? $('#slotConsola') : $('#slotSim');
  const device = $('#device');
  if (device.parentElement !== slot) slot.appendChild(device);
}

// La rueda manda muchos pasos seguidos: la maniobra se valora cuando se detiene.
function girarRueda(cambio) {
  model.setRpm(model.rpm + cambio);
  giro += cambio;
  paintPatient();
  clearTimeout(giroT);
  giroT = setTimeout(() => {
    if (Math.abs(giro) >= 100) engine.onConsole(giro > 0 ? 'rpm-up' : 'rpm-down', true);
    giro = 0;
    paintPatient();
  }, 700);
}

window.addEventListener('message', (e) => {
  const d = e.data;
  if (d?.canal !== 'cardiohelp') return;
  if (e.source !== consola.contentWindow) return;
  if (d.tipo === 'alto') consola.style.height = d.alto + 'px';
  else if (d.tipo === 'listo') {
    enviado.delete(consola);
    enviarConsola(consola, model, situacion);
  } else if (d.tipo === 'vista') situacion = d.situacion;
  else if (d.tipo === 'girar') girarRueda(d.cambio);
  else if (d.tipo === 'terapia') $(`[data-mode="${d.modo}"]`)?.click();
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
  for (const k of ['pven', 'pint', 'part', 'dp']) BarrasPresion.poner(press, k, m[k]);
  for (const k of ['pven', 'pint', 'part']) BarrasPresion.rotular($('#esquemaPresiones'), k, m[k]);
  const setB = (k, text, warn) => {
    const el = press.querySelector(`[data-k="${k}"]`);
    el.textContent = text;
    el.classList.toggle('warn', !!warn);
  };
  setB('svo2', fmt1(m.svo2) + ' %', m.svo2 < 65);
  setB('hb', fmt1(m.hb) + ' g/dL', m.hb < 8);
  setB('hct', fmt1(m.hct) + ' %', false);
  setB('tven', fmt1(m.tven) + ' °C', m.tven < 35 || m.tven > 38);
  setB('tart', fmt1(m.tart) + ' °C', false);
  const alarma = $('#alarmaCaso');
  const textoAlarma = m.alarm ? 'Alarma del caso: ' + m.alarm.title : 'El caso no tiene alarmas activas';
  if (alarma.textContent !== textoAlarma) alarma.textContent = textoAlarma;
  alarma.className = 'alarma-caso' + (m.alarm ? (m.alarm.level === 'high' ? ' alta' : ' media') : '');
  enviarConsola(consola, m);
  paintGas(m);
  MonitorPaciente.pintar({
    modo: modePref, fc: m.s.fc, fr: 10, map: m.map, pulso: m.pulse,
    sat: m.harlequin ? m.spo2pre : m.spo2, satPie: m.harlequin ? m.spo2 : null,
  });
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
  svg.innerHTML = '<image href="assets/circuito-ecmo.jpg?v=20261227c" width="1536" height="1024"/>';
  PARTS.forEach((p, i) => {
    const [x, y] = {
      drenaje: [660, 219], 'linea-v': [200, 322], bomba: [472, 578], pint: [622, 517], oxigenador: [795, 632],
      termo: [795, 862], part: [1147, 522], fbs: [1275, 522], 'linea-a': [1275, 345], retorno: [810, 219],
      pven: [329, 513], sonda: [200, 517], gas: [798, 340], membrana: [884, 420],
    }[p.id];
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'hs');
    g.setAttribute('data-id', p.id);
    g.innerHTML = `<circle class="b" cx="${x}" cy="${y}" r="23"></circle><text x="${x}" y="${y + 8}">${i + 1}</text>`;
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
  $('#partInfo').innerHTML = `<p class="eyebrow">Circuito ECMO</p><h3>${p.name}</h3><p>${p.desc}</p>`;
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
  const crrt = p.id === 'crrt';
  $('#procGuia').hidden = !crrt;
  $('#crrtApoyo').hidden = !crrt;
  $('#crrtSeguridad').hidden = !crrt;
  $('#procSeguridad').hidden = crrt;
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
    clearTimeout(giroT); giro = 0;
    modePref = s.mode || modePref;
    $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x.dataset.mode === modePref));
    $$('#scenList button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    $('#scCat').textContent = s.cat;
    $('#scName').textContent = s.name;
    $('#scVignette').textContent = s.vignette;
    this.renderGasos();
    $('#log').innerHTML = '';
    $('#explain').hidden = true;
    this.log(s.alarm ? 'warn' : 'info', s.alarm ? s.alarm.title : 'Sin alarmas. Explora la consola.');
    this.renderSteps(); this.renderActions(); paintPatient();
    if (!s.steps.length) this.explain(false);
  },
  log(cls, msg) { const li = document.createElement('li'); li.className = cls; li.textContent = msg; $('#log').prepend(li); },
  renderList() {
    const box = $('#scenList');
    const abiertos = new Set($$('details[open]', box).map(d => d.dataset.cat));
    box.innerHTML = '';
    const apartados = new Map();
    SCENARIOS.forEach(s => {
      let apartado = apartados.get(s.cat);
      if (!apartado) {
        apartado = document.createElement('details');
        apartado.name = 'escenarios'; apartado.dataset.cat = s.cat; apartado.open = abiertos.has(s.cat);
        const titulo = document.createElement('summary'); titulo.textContent = s.cat;
        apartado.appendChild(titulo); box.appendChild(apartado); apartados.set(s.cat, apartado);
      }
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.id = s.id;
      b.textContent = s.name;
      if (doneSet.has(s.id)) b.classList.add('done');
      b.onclick = () => this.load(s.id);
      apartado.appendChild(b);
    });
  },
  renderGasos() {
    const g = this.s.gasos;
    $('#scGasos').hidden = !g;
    if (!g) return;
    const muestras = [['Paciente', g.sitio, g.paciente], ['Preoxigenador', '', g.pre], ['Postoxigenador', '', g.post]];
    $('#scGasos tbody').innerHTML = muestras.map(([nombre, sitio, [po2, sat]]) =>
      `<tr><th scope="row">${nombre}${sitio ? `<small>${sitio}</small>` : ''}</th><td>${po2}</td><td>${sat} %</td></tr>`).join('');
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
  onConsole(id, conRueda) {
    if (!this.s || !this.s.steps.length || (conRueda && this.resolved)) return;
    this.act(id, conRueda);
  },
  act(id, conRueda) {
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
      this.applyEffect(id, conRueda);
      this.log('good', s.steps[idx].label);
      this.renderSteps(); this.check(); paintPatient();
      return;
    }
    if (s.steps.some((st, i) => st.a === id && this.done[i])) { this.log('info', 'Ya realizado.'); return; }
    if (!s.steps.length) { this.log('info', 'Escenario libre: observa cómo cambian flujo y presiones.'); return; }
    const fb = (s.wrong && s.wrong[id]) || DEFAULT_FEEDBACK[id] || 'No indicado ahora.';
    this.log('bad', fb); flash('bad');
    if (id === 'rpm-up' && s.chatter) { if (!conRueda) model.setRpm(model.rpm + 200); model.chatter = true; }
  },
  applyEffect(id, conRueda) {
    if (id === 'rpm-down' && !conRueda) model.setRpm(Math.max(1800, model.rpm - 300));
    if (id === 'volumen' || id === 'acodar' || id === 'rpm-down') {
      const normales = { pven: -65, part: 244, pint: 268, dp: 24, svo2: Math.max(model.svo2, 70) };
      model.chatter = false;
      model.flow = Math.max(model.flow, 3.8);
      Object.assign(model, normales);
      model.s = { ...model.s, ...normales, flow: Math.max(model.s.flow, 3.8), chatter: false };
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
      if (!model.rpm) {
        const { rpm, flow, pven, pint, part, dp } = SCENARIOS[0];
        Object.assign(model, { rpm, flow, pven, pint, part, dp });
        model.s = { ...model.s, rpm, flow, pven, pint, part, dp };
      } else if (model.flow < 3) { model.s = { ...model.s, flow: 4.0 }; model.flow = 4.0; }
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
function mostrarSub(btn) {
  const tabs = btn.closest('.subtabs');
  const host = tabs.parentElement;
  const sub = btn.dataset.sub;
  tabs.querySelectorAll('[data-sub]').forEach(x => x.setAttribute('aria-selected', x.dataset.sub === sub));
  [...host.children].filter(el => el.classList.contains('subpanel')).forEach(sp => {
    sp.hidden = sp.id !== 'sub-' + sub;
  });
}
$$('.subtabs [data-sub]').forEach(b => b.onclick = () => mostrarSub(b));
$$('[data-ir]').forEach(b => b.onclick = () => {
  const host = b.closest('#sub-circ-hls') || b.closest('.panel');
  const btn = host.querySelector(`.subtabs [data-sub="${b.dataset.ir}"]`);
  if (btn) mostrarSub(btn);
  window.scrollTo({ top: 0 });
});

function buildVisor() {
  const fotos = $$('#visorGrande figure');
  const botones = fotos.map((foto, i) => {
    const img = foto.querySelector('img');
    foto.style.setProperty('--ratio', img.getAttribute('width') / img.getAttribute('height'));
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Foto ${i + 1}: ${img.alt}`);
    b.innerHTML = `<img src="${img.getAttribute('src')}" alt="" loading="lazy"><span>${i + 1}</span>`;
    b.onclick = () => ver(i);
    $('#miniaturas').appendChild(b);
    return b;
  });
  function ver(n) {
    fotos.forEach((foto, i) => { foto.hidden = i !== n; });
    botones.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  }
  ver(0);
}

function ampliar(figura) {
  const copia = figura.cloneNode(true);
  copia.removeAttribute('id');
  const img = copia.querySelector('img');
  img.removeAttribute('loading');
  $('#ampliada').style.setProperty('--ratio', img.getAttribute('width') / img.getAttribute('height'));
  $('#ampliadaFoto').replaceChildren(copia);
  $('#ampliada').showModal();
}
function buildMiniaturas() {
  $$('#crrtFotos figure').forEach((figura, i) => {
    const img = figura.querySelector('img');
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Ampliar la foto ${i + 1}: ${img.alt}`);
    b.innerHTML = `<img src="${img.getAttribute('src')}" alt="" loading="lazy"><span>${i + 1}</span>`;
    b.onclick = () => ampliar(figura);
    $('#crrtMiniaturas').appendChild(b);
  });
}
$('#crrtApoyo').onclick = () => ampliar($('#crrtApoyoFigura'));
$('#pacienteFoto').onclick = () => ampliar($('#pacienteFigura'));
$('#monitorFoto').onclick = () => ampliar($('#monitorFigura'));
$('#respiradorFoto').onclick = () => ampliar($('#respiradorFigura'));
$('#ampliadaCerrar').onclick = () => $('#ampliada').close();
// Un clic en el fondo oscuro llega con el propio diálogo como destino.
$('#ampliada').onclick = (e) => { if (e.target === $('#ampliada')) $('#ampliada').close(); };

buildCircuit();
loadProc(PROCEDURES[0].id);
buildManejo();
buildVisor();
buildMiniaturas();
engine.renderList();
BarrasPresion.crear($('#presBars'));
engine.load('va-normal');
placeConsole('sim');

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (tab === 'sim' || tab === 'consola') { model.tick(dt); paintPatient(); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();

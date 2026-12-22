(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const STORE = 'uccc-ecmo-cardiohelp-hls';

let tab = 'inicio';
let modePref = 'va';
const model = new EcmoModel();
const screen = new EcmoScreen($('#scr'));
const hero = new EcmoScreen($('#heroCanvas'));
const heroModel = new EcmoModel();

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
  requestAnimationFrame(() => screen.resize());
}

$$('[data-mode]').forEach(b => b.onclick = () => {
  modePref = b.dataset.mode;
  $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x.dataset.mode === modePref));
  const first = SCENARIOS.find(s => s.mode === modePref && s.steps.length === 0) || SCENARIOS[0];
  if (tab === 'sim') engine.load(first.id);
  else { model.resetFrom(first); paintPatient(); }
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
  if (document.activeElement !== $('#fdo2In')) $('#fdo2In').value = m.fdo2;
  if (document.activeElement !== $('#sweepIn')) $('#sweepIn').value = m.sweep;
}

$('#rpmDown').onclick = () => { model.setRpm(model.rpm - 100); engine.onConsole('rpm-down'); paintPatient(); };
$('#rpmUp').onclick = () => { model.setRpm(model.rpm + 100); engine.onConsole('rpm-up'); paintPatient(); };
$('#fdo2In').oninput = (e) => { model.fdo2 = +e.target.value; paintPatient(); };
$('#sweepIn').oninput = (e) => { model.sweep = +e.target.value; paintPatient(); };
$('#btnFdo2').onclick = () => { model.fdo2 = Math.min(100, model.fdo2 + 20); engine.onConsole('fdo2-up'); paintPatient(); };
$('#btnSweep').onclick = () => { model.sweep = Math.min(12, model.sweep + 1); engine.onConsole('sweep-up'); paintPatient(); };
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

const prime = { done: [] };
function renderPrime() {
  const box = $('#primeSteps');
  box.innerHTML = '';
  PRIME_STEPS.forEach((st, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = (i + 1) + '. ' + st.label;
    if (prime.done[i]) b.classList.add('done');
    b.onclick = () => {
      if (prime.done[i]) return;
      const next = prime.done.findIndex(x => !x);
      const idx = next === -1 ? prime.done.length : next;
      if (i !== idx) { primeLog('bad', 'Todavía no: antes, «' + PRIME_STEPS[idx].label + '».'); return; }
      prime.done[i] = true;
      primeLog('good', st.label);
      renderPrime();
      if (prime.done.every(Boolean)) primeLog('good', 'Cebado docente completado. El circuito queda listo para la conexión.');
    };
    box.appendChild(b);
  });
}
function primeLog(cls, msg) {
  const li = document.createElement('li');
  li.className = cls; li.textContent = msg;
  $('#primeLog').prepend(li);
}
$('#primeReset').onclick = () => { prime.done = PRIME_STEPS.map(() => false); $('#primeLog').innerHTML = ''; renderPrime(); };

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
  $('#quiz').innerHTML = `<div class="qcard"><p class="eyebrow">Autoevaluación</p><h2>12 preguntas</h2><p class="muted">Circuito HLS, consola, alarmas y prioridades de la unidad.</p><button class="btn primary" id="qStart" type="button">Empezar</button></div>`;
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
prime.done = PRIME_STEPS.map(() => false);
renderPrime();
buildManejo();
engine.renderList();
engine.load('va-normal');
placeConsole('sim');

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (tab === 'sim' || tab === 'consola') { model.tick(dt); screen.draw(model); paintPatient(); }
  if (tab === 'inicio') { heroModel.tick(dt); hero.draw(heroModel); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();

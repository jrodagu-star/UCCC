/* Lógica de la aplicación: pestañas, consola interactiva, escenarios, purga, manejo y autoevaluación */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const fmt = (n, d = 1) => n.toFixed(d).replace('.', ',');

let tab = 'inicio';
const toastEl = $('#toast'); let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2200); }
function modal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; }
$('#modalX').onclick = () => $('#modal').hidden = true;
$('#modal').onclick = (e) => { if (e.target.id === 'modal') $('#modal').hidden = true; };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#modal').hidden = true; });
document.addEventListener('click', (e) => { const f = e.target.closest('[data-zoom]'); if (!f) return; const i = $('img', f); modal(`<img src="${i.src}" alt="${i.alt}"><p class="muted small" style="margin-top:.5rem">${i.alt}. ${$('figcaption', f).textContent}</p>`); });
$$('.gallery figure').forEach(f => f.onclick = () => { const i = $('img', f); modal(`<img src="${i.src}" alt="${i.alt}"><p class="muted small" style="margin-top:.5rem">${$('figcaption', f).textContent}</p>`); });

// ---------- Consola principal ----------
const aic = $('#aicTpl').content.firstElementChild.cloneNode(true);
$('#slotSim').appendChild(aic);
const M = new ImpellaModel();
const S = new ImpellaScreen($('#scr', aic), M);
$('#scr', aic).addEventListener('click', (e) => {
  if (!M.proc || !M.proc.tap) return;
  const r = e.currentTarget.getBoundingClientRect(), cx = (e.clientX - r.left) * 760 / r.width, cy = (e.clientY - r.top) * 500 / r.height;
  M.proc.tap((cx - PROC_X) / PROC_K, (cy - PROC_Y) / PROC_K);
});

function placeConsole() {
  const slot = tab === 'consola' ? $('#slotConsola') : tab === 'purga' ? $('#slotPurga') : $('#slotSim');
  if (aic.parentElement !== slot) { slot.appendChild(aic); requestAnimationFrame(() => S.resize()); }
  aic.classList.toggle('explore', tab === 'consola');
  if (tab === 'sim' || tab === 'purga') { aic.classList.remove('door-open'); aic.classList.add('cath-on', 'flap-up'); }
  if (tab === 'purga' && bag.ctx !== 'purga' && deair.ctx !== 'purga') { if (purgaMode === 'deair') deair.reset(deair.caseId, 'purga'); else bag.reset(bag.caseId, 'purga'); }
  if (tab === 'sim' && (bag.ctx === 'purga' || deair.ctx === 'purga') && engine.s) engine.load(engine.s.id);
  requestAnimationFrame(placeSideBtn);
  if (tab !== 'consola') $$('.hl', aic).forEach(e => e.classList.remove('hl'));
}

// ---------- Pestañas ----------
function setTab(t) {
  tab = t;
  $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + t));
  if (t === 'consola' || t === 'sim' || t === 'purga') placeConsole();
  if (t === 'inicio') requestAnimationFrame(() => heroS.resize());
  if (t === 'quiz' && !quiz.started) { quiz.started = true; quizMenu(); }
  if (t === 'quiz') requestAnimationFrame(() => quiz.screen && quiz.screen.resize());
  window.scrollTo({ top: 0 });
}
$$('.tabs button').forEach(b => b.onclick = () => setTab(b.dataset.tab));
$$('[data-goto]').forEach(b => b.onclick = () => setTab(b.dataset.goto));

// ---------- Hero ----------
const heroM = new ImpellaModel();
const heroS = new ImpellaScreen($('#heroCanvas'), heroM);

// ---------- Control de nivel P ----------
function setP(P, auto = false) {
  M.P = P; M.auto = auto; M._norm();
  $('#pNow').textContent = M.pLabel();
  engine.onP();
}
$('#pDown').onclick = () => { if (M.auto) setP(8); else if (M.P > 0) setP(M.P - 1); toast('Nivel ' + M.pLabel()); };
$('#pUp').onclick = () => { if (!M.auto && M.P < 9) setP(M.P + 1); toast('Nivel ' + M.pLabel()); };

// ---------- Menús de la consola ----------
const PAGES = [['main', 'Pantalla principal'], ['position', 'Pantalla de posición'], ['purge', 'Tendencias de purga (12 h)'], ['smart', 'SmartAssist']];
const alarmHist = [];
const FLUIDS = [
  { label: 'Heparina 50 UI/mL', en: 'Heparin 50 IU/mL', ui: 50, type: 'hep' },
  { label: 'Heparina 25 UI/mL', en: 'Heparin 25 IU/mL', ui: 25, type: 'hep' },
  { label: 'Heparina 12,5 UI/mL', en: 'Heparin 12.5 IU/mL', ui: 12.5, type: 'hep' },
  { label: 'Bicarbonato 25 mEq/L', en: 'Bicarbonate 25 mEq/L', ui: 0, type: 'bic' },
];
function openMenu(kind) {
  if (kind === 'flow') {
    const items = P_TABLE.map(r => ({ label: tr(`P-${r.p}    (${fmt(r.lo)}–${fmt(r.hi)} L/min)`, `P-${r.p}    (${r.lo.toFixed(1)}–${r.hi.toFixed(1)} L/min)`), act: () => setP(r.p), current: !M.auto && M.P === r.p }));
    items.push({ label: tr('AUTO  (procedimientos · evita succión · 3 h)', 'AUTO  (procedures · avoids suction · 3 h)'), act: () => setP(9, true), current: M.auto });
    M.menu = { kind, title: tr('FLOW CONTROL — nivel de asistencia', 'FLOW CONTROL — Performance Level'), items, idx: M.auto ? 10 : M.P };
  } else if (kind === 'purge') {
    M.menu = { kind, title: tr('MENÚ DE PURGA', 'PURGE MENU'), idx: 0, items: [
      { label: tr('Cambiar bolsa de fluido de purga', 'Change Purge Fluid Bag'), act: () => bag.begin() },
      { label: tr('Editar datos del líquido de purga', 'Edit Purge Fluid Data'), act: () => openMenu('fluid') },
      { label: tr('Cambiar casete de purga', 'Change Purge Cassette'), act: () => { toast('Casete de purga sustituido'); engine.onAction('casete', true); } },
      { label: tr('De-Air del sistema de purga', 'De-Air Purge System'), act: () => deair.begin() },
      { label: tr('Ver pantalla de purga', 'Purge Display'), act: () => { M.page = 'purge'; } },
      { label: tr('Salir', 'Exit'), act: () => {} },
    ] };
  } else if (kind === 'fluid') {
    const items = FLUIDS.map(f => ({ label: tr(f.label, f.en), current: M.conc.label === f.label, act: () => { M.conc = f; toast('Líquido de purga: ' + f.label); engine.onAction('conc', true); } }));
    items.push({ label: tr('Volver', 'Back'), act: () => openMenu('purge') });
    M.menu = { kind, title: tr('Cambiar líquido de purga', 'Purge Fluid'), items, idx: Math.max(0, FLUIDS.findIndex(f => f.label === M.conc.label)) };
  } else if (kind === 'menu') {
    M.menu = { kind, title: tr('MENÚ', 'MENU'), idx: 0, items: [
      { label: tr('Guía de recolocación', 'Repositioning Guide'), act: () => { M.overlay = { title: tr('Guía de recolocación (Repositioning Guide)', 'Repositioning Guide'), lines: tr(['1. Reduzca el nivel a P-2.', '2. Confirme la posición con ecocardiografía o fluoroscopia.', '3. Desbloquee el mecanismo antidesplazamiento.', '4. Ajuste: entrada ≈3,5 cm por debajo del anillo aórtico.', '5. Bloquee el mecanismo y anote la referencia en cm.', '6. Vuelva al nivel P previo y confirme la posición.'], ['1. Reduce the performance level to P-2.', '2. Confirm position with echocardiography or fluoroscopy.', '3. Unlock the anti-migration mechanism.', '4. Adjust: inlet ≈3.5 cm below the aortic annulus.', '5. Lock the mechanism and record the cm marking.', '6. Return to the previous P-level and confirm position.']) }; } },
      { label: tr('Ajustar señal de VI', 'Adjust LV Signal'), act: () => lvadj.begin() },
      { label: tr('Historial de alarmas', 'Alarm History'), act: () => { M.overlay = { title: tr('Historial de alarmas', 'Alarm History'), lines: alarmHist.length ? alarmHist.slice(-8).reverse() : [tr('Sin alarmas registradas.', 'No alarms recorded.')] }; } },
      { label: tr('Vista SmartAssist', 'SmartAssist View'), act: () => { M.page = 'smart'; } },
      { label: tr('Salir', 'Exit'), act: () => {} },
    ] };
  }
}
function soft(kind, btn) {
  if (M.proc) { if (btn) { btn.classList.add('pressed'); setTimeout(() => btn.classList.remove('pressed'), 150); } M.proc.soft(kind); return; }
  if (btn) { btn.classList.add('pressed'); setTimeout(() => btn.classList.remove('pressed'), 150); }
  M.overlay = null;
  if (kind === 'mute') { M.muteUntil = performance.now() + 120000; M.menu = null; toast(M.alarm ? 'Alarma sonora silenciada 2 min (la causa persiste)' : 'Silencio de alarma activado 2 min'); return; }
  if (kind === 'display') { M.menu = null; const i = PAGES.findIndex(p => p[0] === M.page); const n = PAGES[(i + 1) % PAGES.length]; M.page = n[0]; toast('DISPLAY: ' + n[1]); return; }
  if (M.menu && (M.menu.kind === kind || (kind === 'purge' && M.menu.kind === 'fluid'))) { M.menu = null; return; }
  if (kind === 'flow' || kind === 'menu' || kind === 'purge') { if (kind === 'flow') M.page = 'main'; openMenu(kind); }
}
let knobAngle = 0;
function knobTurn(dir) {
  knobAngle += dir * 24; $('#knob', aic).style.transform = `rotate(${knobAngle}deg)`;
  if (M.proc) { M.proc.knob(dir); return; }
  if (M.menu) { const n = M.menu.items.length; M.menu.idx = (M.menu.idx + dir + n) % n; }
  else if (!M.overlay && tab !== 'consola') toast('Pulsa FLOW CONTROL, PURGE MENU o MENU para usar la rueda');
}
function knobPress() {
  if (M.proc) { M.proc.press(); return; }
  if (M.overlay) { M.overlay = null; return; }
  if (M.menu) { const it = M.menu.items[M.menu.idx]; M.menu = null; it.act(); return; }
  if (M.page !== 'main') { M.page = 'main'; toast('Pantalla principal'); }
}
$$('.soft', aic).forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); soft(b.dataset.soft, b); if (tab === 'consola') showPart(b.dataset.part); }));
$$('.knob-arrow', aic).forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); knobTurn(+b.dataset.knob); if (tab === 'consola') showPart('knob'); }));
// rueda: clic = pulsar, arrastrar = girar, rueda del ratón = girar
(() => {
  const k = $('#knob', aic); let drag = null, moved = false;
  const ang = (e) => { const r = k.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  k.addEventListener('pointerdown', (e) => { drag = ang(e); moved = false; k.setPointerCapture(e.pointerId); });
  k.addEventListener('pointermove', (e) => { if (drag == null) return; let d = ang(e) - drag; if (d > 180) d -= 360; if (d < -180) d += 360; if (Math.abs(d) >= 28) { knobTurn(d > 0 ? 1 : -1); drag = ang(e); moved = true; } });
  k.addEventListener('pointerup', (e) => { if (!moved) { knobPress(); if (tab === 'consola') showPart('knob'); } drag = null; e.stopPropagation(); });
  k.addEventListener('click', (e) => e.stopPropagation());
  k.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); knobTurn(-1); } if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); knobTurn(1); } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); knobPress(); } });
  $('.knob-wrap', aic).addEventListener('wheel', (e) => { e.preventDefault(); knobTurn(e.deltaY > 0 ? 1 : -1); }, { passive: false });
})();

// ---------- Idioma de los menús de la consola ----------
const KEYS_ES = { START: 'INICIAR', NEXT: 'SIGUIENTE', EDIT: 'EDITAR', DONE: 'HECHO', CANCEL: 'CANCELAR' };
const K = (k) => tr(KEYS_ES[k], k);
const keyText = (t) => (window.IMP_LANG === 'en' ? t : t.replace(/\b(START|NEXT|EDIT|DONE|CANCEL)\b/g, (w) => KEYS_ES[w]));
function setLang(l) {
  window.IMP_LANG = l;
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  if (M.menu) { const { kind, idx } = M.menu; openMenu(kind); M.menu.idx = Math.min(idx, M.menu.items.length - 1); }
  M.overlay = null; bag.renderSteps(); deair.renderSteps(); deair.renderView();
  toast(l === 'en' ? 'Menús de la consola en inglés' : 'Menús de la consola en español');
}
$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));

// ---------- Cambio de bolsa de purga (procedimiento guiado con las pantallas reales) ----------
const HEP_LIST = [0, 5, 6.25, 10, 12.5, 20, 25, 40, 50];
const BAG_ORDERS = {
  A: { hep: 50, text: 'SG5 % 500 mL + heparina 25.000 UI (50 UI/mL). Misma composición que la bolsa actual.' },
  B: { hep: 12.5, text: 'ACT 195 s solo con la purga: SG5 % 500 mL + heparina 6.250 UI (12,5 UI/mL). Hay que editar la heparina.' },
};
const BAG_STEPS = [
  'PURGE MENU → «Cambiar bolsa de fluido de purga» (gira y pulsa la rueda)',
  'Pantalla «Purge Fluid Bag Change»: leer los avisos (90 s, húmedo-húmedo) y pulsar START',
  'Paso 1: retirar la bolsa vacía, pinchar y colgar la nueva → NEXT',
  'Paso 2: confirmar los datos del líquido. Si la heparina no coincide con la orden: EDIT → elegir con ▲ ▼ o la rueda → SELECT → DONE. Después NEXT',
  'Esperar «Priming Impella» (barra de progreso)',
  'Paso 3: desconectar el luer amarillo a mano, sin pinza (toca los luer en la pantalla o pulsa la rueda)',
  'Esperar «Priming Purge System» sin conectar los luer (SKIP PRIME solo si no cambia el líquido)',
  'Paso 4: conectar los luer amarillo con amarillo, húmedo-húmedo (toca los luer o pulsa la rueda)',
  'Paso 5: «Purge Fluid Bag Change complete» → DONE',
  'Comprobar Purge System: presión alta y flujo «--» unos segundos (bolo al reservorio) y vuelta al rango normal; ver el patrón en DISPLAY → tendencias de purga',
];
const PROC_IMG = {}; // precarga de las pantallas reales del procedimiento
['1-inicio', '2-cambiar-bolsa', '3-confirmar-datos', '4-editar-datos', '5-priming-impella', '6-desconectar-luer', '7-priming-purga', '8-conectar-luer', '9-completado'].forEach(n => { const i = new Image(); i.src = `assets/proc-${n}.png`; PROC_IMG[n.split('-')[0]] = i; });
const PHASE_IMG = { intro: '1', replace: '2', confirm: '3', edit: '4', primeImpella: '5', disconnect: '6', primePurge: '7', connect: '8', complete: '9' };
const fmtHep = (v) => String(v) + ' IU/ml';
const bag = {
  ctx: null, caseId: 'A',
  reset(caseId = this.caseId, ctx = 'purga') {
    this.caseId = caseId; this.ctx = ctx; if (ctx === 'purga') { deair.ctx = null; setPurgaMode('bag', true); }
    this.phase = 'alarm'; this.luerT0 = null; this.luerOff = 0; this.lateWarned = false;
    this.hep = 50; this.sel = HEP_LIST.indexOf(50); this.prog = 0; this.errors = 0; this.skip = [];
    this.done = BAG_STEPS.map(() => false); this.hint = null; this.flash = 0;
    if (ctx === 'purga') { M.setScenario(SCENARIOS.find(s => s.id === 'purge-volume')); M.page = 'main'; S.clearBuffers(); $('#bagLog').innerHTML = ''; }
    M.purgeVol = 28; M.conc = FLUIDS[0]; M.proc = null; M.menu = null;
    $$('.bag-cases [data-case]').forEach(b => b.classList.toggle('on', b.dataset.case === caseId));
    const o = $('#bagOrder'); if (o && (ctx === 'sim' ? purgaMode === 'bag' : true)) { o.textContent = BAG_ORDERS[caseId].text; $('#orderEyebrow').textContent = 'Orden médica · bolsa nueva'; }
    this.log('warn', `Aviso blanco «Purge Volume Low»: quedan unos 28 mL. Orden médica: ${BAG_ORDERS[caseId].text} Abre PURGE MENU.`);
    this.renderSteps();
  },
  active() { return this.ctx && (tab === 'purga' || (tab === 'sim' && engine.s && engine.s.id === 'purge-volume')); },
  log(cls, msg) {
    if (cls === 'bad') { this.errors++; this.flash = performance.now(); }
    if (this.ctx === 'sim') { engine.log(cls, msg); return; }
    if (purgaMode !== 'bag') return;
    const ul = $('#bagLog'); if (!ul) return; const li = el('li', { class: cls }); li.textContent = msg; ul.prepend(li);
  },
  mark(i) { if (!this.done[i]) { this.done[i] = true; this.renderSteps(); } },
  renderSteps() {
    const ol = $('#bagSteps'); if (!ol || purgaMode !== 'bag' || !this.done) return; ol.innerHTML = ''; let next = false;
    BAG_STEPS.forEach((t, i) => { const li = el('li'); li.textContent = t; if ((this.skip || []).includes(i)) { li.className = 'skip'; li.textContent += ' — omitido'; } else if (this.done[i]) li.className = 'done'; else if (!next) { li.className = 'next'; next = true; } ol.appendChild(li); });
  },
  go(phase) { this.phase = phase; this.prog = 0; },
  begin() {
    if (!this.active()) {
      setTab('purga'); if (this.ctx !== 'purga') this.reset(this.caseId, 'purga'); toast('El cambio de bolsa se practica en esta pestaña');
      setTimeout(() => $('.bag-sim').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    if (this.phase !== 'alarm') { toast('El procedimiento ya está en curso'); return; }
    M.proc = this; M.menu = null; M.overlay = null; this.go('intro'); this.mark(0);
    this.log('good', 'Consola: pantalla «Purge Fluid Bag Change». Ten la bolsa nueva a mano y pulsa START.');
  },
  cancel() {
    M.proc = null; this.go('alarm'); this.done = BAG_STEPS.map(() => false); this.skip = []; this.renderSteps();
    this.log('info', 'CANCEL: procedimiento cancelado. El aviso de volumen bajo persiste.');
  },
  view() { return { img: PROC_IMG[PHASE_IMG[this.phase]], phase: this.phase, prog: this.prog, hep: this.hep, sel: this.sel, hepList: HEP_LIST, timer: this.luerT0 != null ? (performance.now() - this.luerT0) / 1000 : null, hint: this.hintText(), flash: this.flash }; },
  hintText() {
    return ({
      intro: tr('Lea los avisos. START: tecla superior. CANCEL: tecla inferior.', 'Read the warnings. START: top key. CANCEL: bottom key.'),
      replace: tr('Retire la bolsa vacía, pinche y cuelgue la nueva. Luego NEXT.', 'Remove the empty bag, spike and hang the new one. Then NEXT.'),
      confirm: tr('Compare con la etiqueta de la bolsa. NEXT si coincide; EDIT si no.', 'Compare with the bag label. NEXT if it matches; EDIT if not.'),
      edit: tr('Elija la heparina con ▲ ▼ o la rueda. SELECT y DONE.', 'Pick heparin with ▲ ▼ or the knob. SELECT, then DONE.'),
      primeImpella: tr('Espere...', 'Please wait...'),
      disconnect: tr('Toque los luer de la imagen o pulse la rueda para desconectar.', 'Tap the luers in the picture or press the knob to disconnect.'),
      primePurge: tr('Espere. No conecte todavía los luer.', 'Wait. Do not connect the luers yet.'),
      connect: tr('Toque los luer o pulse la rueda para conectar húmedo-húmedo.', 'Tap the luers or press the knob to connect wet-to-wet.'),
      complete: tr('Pulse DONE.', 'Press DONE.'),
    })[this.phase] || '';
  },
  // teclas físicas: la imagen coloca sus etiquetas junto a MUTE, FLOW, DISPLAY y PURGE
  soft(k) {
    const P = this.phase;
    const no = () => toast('Esta tecla no tiene función en esta pantalla');
    if (P === 'intro') { if (k === 'mute') { this.go('replace'); this.mark(1); this.log('good', 'START: paso 1, cambiar y pinchar la bolsa nueva.'); } else if (k === 'purge') this.cancel(); else no(); return; }
    if (P === 'replace') {
      if (k === 'mute') { this.go('confirm'); this.mark(2); this.log('good', 'Bolsa vacía retirada y bolsa nueva pinchada y colgada. NEXT: paso 2, confirmar los datos del líquido.'); }
      else if (k === 'purge') this.cancel(); else no(); return;
    }
    if (P === 'confirm') {
      if (k === 'mute') {
        const want = BAG_ORDERS[this.caseId].hep;
        if (this.hep !== want) { this.log('bad', `La heparina guardada (${String(this.hep).replace('.', ',')} UI/mL) no coincide con la bolsa nueva (${String(want).replace('.', ',')} UI/mL): pulsa EDIT. Con datos erróneos la consola calcula mal la dosis de heparina.`); return; }
        this.go('primeImpella'); this.mark(3); this.log('good', 'NEXT: datos confirmados. La consola ceba el Impella.'); return;
      }
      if (k === 'flow') { this.go('edit'); this.sel = HEP_LIST.indexOf(this.hep); this.log('info', 'EDIT: elige la concentración de heparina con ▲ ▼ o la rueda y pulsa SELECT.'); return; }
      no(); return;
    }
    if (P === 'edit') {
      if (k === 'flow') { this.knob(-1); return; }
      if (k === 'display') { this.knob(1); return; }
      if (k === 'purge') { this.press(); return; }
      if (k === 'mute') { this.go('confirm'); this.log('info', `DONE: vuelve a la confirmación con heparina ${String(this.hep).replace('.', ',')} UI/mL.`); return; }
      no(); return;
    }
    if ((P === 'disconnect' || P === 'primePurge') && k === 'purge') {
      const changed = BAG_ORDERS[this.caseId].hep !== 50;
      if (P === 'disconnect') {
        if (changed) this.log('bad', 'SKIP PRIME con un líquido distinto: el catéter seguiría con la heparina antigua. Solo se omite el cebado si la composición no cambia.');
        else this.log('info', 'SKIP PRIME: mismo líquido, no hace falta desconectar ni cebar.');
        this.skip = [5, 6, 7]; this.go('complete'); this.mark(4); this.renderSteps(); return;
      }
      this.log(changed ? 'bad' : 'info', changed ? 'SKIP PRIME: cebado incompleto con un líquido nuevo.' : 'SKIP PRIME: cebado omitido.');
      this.skip = [6]; this.go('connect'); this.renderSteps(); return;
    }
    if (P === 'complete' && k === 'mute') { this.finish(); return; }
    if (['primeImpella', 'primePurge'].includes(P)) { toast('Espere a que termine el cebado'); return; }
    no();
  },
  knob(dir) {
    if (this.phase === 'edit') { this.sel = (this.sel + dir + HEP_LIST.length) % HEP_LIST.length; }
    return true;
  },
  press() {
    const P = this.phase;
    if (P === 'edit') { this.hep = HEP_LIST[this.sel]; this.log('info', `SELECT: heparina ${String(this.hep).replace('.', ',')} UI/mL. Pulsa DONE.`); return true; }
    if (P === 'disconnect') { this.disconnect(); return true; }
    if (P === 'connect') { this.connect(); return true; }
    if (P === 'primePurge') { this.log('bad', 'No conectes los luer mientras se ceba el sistema de purga.'); return true; }
    return true;
  },
  // toque sobre la imagen (coordenadas de la imagen original)
  tap(ix, iy) {
    const P = this.phase;
    if ((P === 'disconnect' || P === 'connect') && ix > 70 && ix < 168 && iy > 60 && iy < 225) { this.log('bad', 'No uses pinza hemostática en los luer: puede dañar el sistema de purga.'); return; }
    if (P === 'disconnect' && ix > 168 && ix < 420 && iy > 60 && iy < 225) { this.disconnect(); return; }
    if (P === 'connect' && ix > 168 && ix < 420 && iy > 60 && iy < 225) { this.connect(); return; }
    if (P === 'primePurge' && iy > 40 && iy < 230) { this.log('bad', 'DO NOT connect YELLOW luers: espera a que termine el cebado.'); return; }
  },
  disconnect() { this.luerT0 = performance.now(); this.go('primePurge'); this.mark(5); this.log('good', 'Luer amarillo desconectado a mano. Empieza el cebado del sistema de purga; corre el tiempo de 90 s.'); },
  connect() {
    if (this.luerT0 != null) this.luerOff = (performance.now() - this.luerT0) / 1000;
    this.luerT0 = null; this.go('complete'); this.mark(7);
    this.log(this.luerOff > 90 ? 'bad' : 'good', `Luer amarillo conectado húmedo-húmedo a los ${Math.round(this.luerOff)} s${this.luerOff > 90 ? ' (más de 90 s)' : ''}.`);
  },
  tick(dt) {
    if (this.phase === 'primeImpella') { this.prog += dt / 5; if (this.prog >= 1) { this.go('disconnect'); this.mark(4); this.log('info', 'Paso 3: la consola pide desconectar el luer amarillo del catéter.'); } }
    if (this.phase === 'primePurge') { this.prog += dt / 10; if (this.prog >= 1) { this.go('connect'); this.mark(6); this.log('info', 'Cebado completado. Paso 4: conecta los luer amarillo con amarillo.'); } }
    if (this.luerT0 != null && !this.lateWarned && (performance.now() - this.luerT0) / 1000 > 90) { this.lateWarned = true; this.log('bad', 'Más de 90 s con el luer desconectado: el reservorio elastomérico ya no mantiene la presión de purga.'); }
    if (this.phase === 'alarm' || this.phase === 'intro') { if (M.purgeVol != null && M.purgeVol > 2) M.purgeVol -= dt * 11 / 3600 * 20; }
  },
  finish() {
    M.proc = null; this.go('done'); this.mark(8);
    setTimeout(() => { if (this.phase === 'done') this.mark(9); }, 26000);
    const f = FLUIDS.find(x => x.ui === this.hep && x.type === 'hep') || FLUIDS[0]; M.conc = f;
    if (this.ctx === 'sim') engine.onAction('bolsa', true);
    M.purgeVol = 500; M.alarm = null; M.purgeOverride = null;
    M.bagChangeEvent();
    const sum = this.errors ? `${this.errors} error${this.errors > 1 ? 'es' : ''} durante el procedimiento.` : 'Sin errores.';
    this.log('good', `DONE: cambio de bolsa completado. ${sum} Mira Purge System: presión alta y flujo «--» durante unos segundos por el bolo que rellenó el reservorio; vuelve solo a su rango normal. No es un acodamiento ni hay que actuar. Pulsa DISPLAY hasta la pantalla de purga para ver el patrón característico en la tendencia.`);
    toast('Cambio completado: presión alta y flujo «--» unos segundos es normal');
  },
};

// ---------- Procedimiento visible en la pestaña Purga ----------
let purgaMode = 'bag';
function setPurgaMode(m, quiet) {
  purgaMode = m;
  $$('[data-pmode]').forEach(b => b.setAttribute('aria-selected', b.dataset.pmode === m ? 'true' : 'false'));
  $$('#tab-purga [data-pm]').forEach(e => { e.hidden = e.dataset.pm !== m; });
  if (!quiet) { $('#bagLog').innerHTML = ''; }
}

// ---------- De-Air del sistema de purga (procedimiento guiado con las pantallas reales) ----------
const DA_IMG = {};
['1-inicio', '2-comprobar', '3-desconectar', '4-eliminando', '5-confirmar', '6-conectar', '7-completado'].forEach(n => { const i = new Image(); i.src = `assets/dair-${n}.png`; DA_IMG[n.split('-')[0]] = i; });
const DA_PHASE_IMG = { dIntro: '1', dCheck: '2', dDisc: '3', dAir: '4', dConfirm: '5', dConn: '6', dComplete: '7' };
const DA_CASES = {
  A: { need: 1, text: 'Vuelve del TAC: la bolsa de purga ha ido tumbada en el traslado. Alarma roja «Air in Purge System». La bolsa ya está colgada en vertical y con volumen suficiente.' },
  B: { need: 2, text: 'Alarma roja «Air in Purge System» con un tramo largo de burbujas en el tubo de purga. Tras el primer ciclo de eliminación todavía queda aire.' },
};
const DA_STEPS = [
  'PURGE MENU → «De-Air del sistema de purga» (gira y pulsa la rueda)',
  'Pantalla «De-Air»: todas las conexiones húmedo-húmedo → START',
  'Paso 1: comprobar que el tubo de purga no está acodado (1a) y que la bolsa no está invertida ni vacía (1b) → NEXT',
  'Paso 2: desconectar el luer amarillo del catéter a mano, sin pinza (toca los luer en la pantalla o pulsa la rueda)',
  'Esperar «De-Airing Purge System» sin conectar los luer',
  '«Confirm air is removed»: mirar el tubo en la vista junto a la cama. Si quedan burbujas, BACK para repetir; si no, NEXT',
  'Paso 3: conectar los luer amarillo con amarillo, húmedo-húmedo (toca los luer o pulsa la rueda)',
  'Paso 4: «De-Air process complete» → DONE',
  'Comprobar Purge System: la alarma desaparece, la purga se reanuda y presión y flujo vuelven a su rango',
];
// tubo de purga junto a la cama: burbujas, goteo por el luer abierto o tubo limpio
function tubeSvg(mode) {
  const bub = (mode === 'air' || mode === 'moving') ? [[40, 4], [62, 3], [95, 5], [118, 3], [150, 4.5], [176, 3], [205, 4], [228, 3]] : mode === 'few' ? [[70, 4.5], [132, 5.5], [190, 4]] : [];
  const drip = mode !== 'closed';
  return `<svg class="tube-svg${mode === 'moving' ? ' moving' : ''}" viewBox="0 0 320 120" role="img" aria-label="Tubo de purga y luer amarillo">
    <rect x="0" y="0" width="320" height="120" rx="10" fill="#e9eef2"/>
    <text x="10" y="22" font-size="11" fill="#55616b">← bolsa y casete</text>
    <text x="300" y="22" font-size="11" fill="#55616b" text-anchor="end">${mode === 'closed' ? 'luer conectado' : 'luer amarillo abierto'}</text>
    <path d="M6 62 H252" stroke="#9fb4c2" stroke-width="16" stroke-linecap="round"/>
    <path d="M6 62 H252" stroke="#f4fbff" stroke-width="12" stroke-linecap="round"/>
    <path d="M6 62 H252" stroke="#cfe8f6" stroke-width="7"/>
    <g class="bubbles">${bub.map(([x, r], i) => `<circle cx="${x}" cy="${62 + (i % 2 ? -1.5 : 1.5)}" r="${r}" fill="#fff" stroke="#6f8796" stroke-width="1.2" style="animation-delay:${-i * 0.35}s"/>`).join('')}</g>
    <rect x="250" y="50" width="34" height="24" rx="4" fill="#f2c21b" stroke="#b38b06"/>
    <rect x="284" y="55" width="14" height="14" rx="2" fill="#f7d75a" stroke="#b38b06"/>
    ${mode === 'closed' ? '<rect x="298" y="50" width="20" height="24" rx="4" fill="#f2c21b" stroke="#b38b06"/>' : ''}
    ${drip ? '<circle class="drop" cx="296" cy="78" r="3.6" fill="#7fc3ea"/>' : ''}
    <text x="10" y="108" font-size="11" fill="#55616b">${bub.length ? 'Burbujas de aire en el tubo' : (mode === 'closed' ? 'Sin aire · purga conectada' : 'Sin burbujas · sale líquido por el luer')}</text>
  </svg>`;
}
const deair = {
  ctx: null, caseId: 'A', phase: 'alarm',
  reset(caseId = this.caseId, ctx = 'purga') {
    this.caseId = caseId; this.ctx = ctx;
    if (ctx === 'purga') { bag.ctx = null; setPurgaMode('deair', true); }
    this.phase = 'alarm'; this.prog = 0; this.cycles = 0; this.errors = 0; this.flash = 0;
    this.luerT0 = null; this.luerOff = 0; this.lateWarned = false; this.repeatOk = false;
    this.done = DA_STEPS.map(() => false);
    if (ctx === 'purga') { M.setScenario(SCENARIOS.find(s => s.id === 'purge-air')); M.page = 'main'; S.clearBuffers(); $('#bagLog').innerHTML = ''; }
    M.proc = null; M.menu = null; M.purgeOverride = null;
    $$('[data-dcase]').forEach(b => b.classList.toggle('on', b.dataset.dcase === caseId));
    if (ctx === 'purga') { $('#bagOrder').textContent = DA_CASES[caseId].text; $('#orderEyebrow').textContent = 'Situación'; }
    this.log('warn', 'Alarma roja «Air in Purge System»: la consola ha detectado aire y ha detenido la purga (flujo 0 mL/h). Abre PURGE MENU → De-Air.');
    this.renderSteps(); this.renderView();
  },
  need() { return this.ctx === 'sim' ? 1 : DA_CASES[this.caseId].need; },
  airLeft() { return this.cycles < this.need(); },
  active() { return this.ctx && (tab === 'purga' || (tab === 'sim' && engine.s && engine.s.id === 'purge-air')); },
  log(cls, msg) {
    if (cls === 'bad') { this.errors++; this.flash = performance.now(); }
    if (this.ctx === 'sim') { engine.log(cls, msg); return; }
    if (purgaMode !== 'deair') return;
    const ul = $('#bagLog'); if (!ul) return; const li = el('li', { class: cls }); li.textContent = msg; ul.prepend(li);
  },
  mark(i) { if (!this.done[i]) { this.done[i] = true; this.renderSteps(); } },
  renderSteps() {
    if (this.ctx !== 'purga' || purgaMode !== 'deair') return;
    const ol = $('#bagSteps'); if (!ol) return; ol.innerHTML = ''; let next = false;
    DA_STEPS.forEach((t, i) => { const li = el('li'); li.textContent = t; if (this.done[i]) li.className = 'done'; else if (!next) { li.className = 'next'; next = true; } ol.appendChild(li); });
  },
  // vista junto a la cama: fotos de apoyo y estado del tubo de purga
  renderView() {
    if (!this.ctx) return;
    const box = $(this.ctx === 'sim' ? '#dvSim' : '#dvPurga'); if (!box) return;
    if (this.ctx === 'sim') box.hidden = false;
    const P = this.phase; let body = '', cap = '';
    if (P === 'dDisc') { body = '<img src="assets/dair-apoyo-desconectar.jpg" alt="Desconexión manual del luer amarillo del catéter Impella">'; cap = 'Desconecta el luer amarillo del catéter a mano, sin pinza hemostática. Mantén los extremos limpios.'; }
    else if (P === 'dConn') { body = '<img src="assets/dair-apoyo-conectar.jpg" alt="Conexión del luer amarillo con el luer amarillo del catéter">'; cap = 'Conecta amarillo con amarillo, húmedo-húmedo: con una gota en ambos extremos antes de enroscar.'; }
    else if (P === 'dAir') { body = tubeSvg('moving'); cap = 'La consola impulsa líquido de purga y el aire sale por el luer abierto. No conectes todavía.'; }
    else if (P === 'dConfirm') { body = tubeSvg(this.airLeft() ? 'few' : 'clear'); cap = 'Revisa todo el tubo hasta el luer antes de decidir: NEXT si no queda aire, BACK si quedan burbujas.'; }
    else if (P === 'dComplete' || P === 'done') { body = tubeSvg('closed'); cap = P === 'done' ? 'Purga conectada. Comprueba Purge System en la pantalla principal.' : 'Luer conectado. Pulsa DONE.'; }
    else { body = tubeSvg('air'); cap = 'Aire en el tubo de purga. Antes de empezar: bolsa vertical y con volumen, tubo sin acodamientos.'; }
    const zoom = /<img/.test(body) ? ' data-zoom' : '';
    box.innerHTML = `<h4>Vista junto a la cama</h4><figure class="dv-fig"${zoom}>${body}<figcaption>${cap}</figcaption></figure>`;
  },
  go(phase) { this.phase = phase; this.prog = 0; this.renderView(); },
  begin() {
    if (!this.active()) {
      setTab('purga'); deair.reset(deair.caseId, 'purga'); toast('El De-Air se practica en esta pestaña');
      setTimeout(() => $('.bag-sim').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    if (this.phase !== 'alarm') { toast('El procedimiento ya está en curso'); return; }
    M.proc = this; M.menu = null; M.overlay = null; this.go('dIntro'); this.mark(0);
    this.log('good', 'Consola: pantalla «De-Air». Todas las conexiones deben ser húmedo-húmedo. Pulsa START.');
  },
  cancel() {
    if (this.luerT0 != null) { this.log('bad', 'CANCEL con el luer amarillo desconectado: conecta la purga cuanto antes.'); }
    M.proc = null; this.luerT0 = null; this.cycles = 0; this.go('alarm'); this.done = DA_STEPS.map(() => false); this.renderSteps();
    this.log('info', 'CANCEL: De-Air cancelado. La alarma «Air in Purge System» persiste.');
  },
  view() {
    const ring = this.phase === 'dDisc' ? { x: 262, y: 155, rx: 50, ry: 30 } : this.phase === 'dConn' ? { x: 222, y: 150, rx: 48, ry: 30 } : null;
    const bar = this.phase === 'dAir' ? { x: 116, y: 130, w: 276, h: 18 } : null;
    return { img: DA_IMG[DA_PHASE_IMG[this.phase]], phase: this.phase, prog: this.prog, ring, bar, timer: this.luerT0 != null ? (performance.now() - this.luerT0) / 1000 : null, hint: this.hintText(), flash: this.flash };
  },
  hintText() {
    return ({
      dIntro: tr('START: tecla superior. CANCEL: tecla inferior.', 'START: top key. CANCEL: bottom key.'),
      dCheck: tr('Compruebe el tubo (sin acodar) y la bolsa (ni invertida ni vacía). Luego NEXT.', 'Check tubing (not kinked) and bag (not inverted or empty). Then NEXT.'),
      dDisc: tr('Toque los luer de la imagen o pulse la rueda para desconectar.', 'Tap the luers in the picture or press the knob to disconnect.'),
      dAir: tr('Espere. No conecte los luer.', 'Wait. Do not connect the luers.'),
      dConfirm: tr('Mire el tubo en la vista junto a la cama. NEXT: sin aire. BACK: repetir.', 'Look at the tubing at the bedside view. NEXT: no air. BACK: repeat.'),
      dConn: tr('Toque los luer o pulse la rueda para conectar húmedo-húmedo.', 'Tap the luers or press the knob to connect wet-to-wet.'),
      dComplete: tr('Pulse DONE.', 'Press DONE.'),
    })[this.phase] || '';
  },
  // teclas: la etiqueta superior (START, NEXT, DONE) queda junto a MUTE, BACK junto a DISPLAY y CANCEL junto a PURGE
  soft(k) {
    const P = this.phase, no = () => toast('Esta tecla no tiene función en esta pantalla');
    if (P === 'dIntro') { if (k === 'mute') { this.go('dCheck'); this.mark(1); this.log('good', 'START: paso 1, comprobar el tubo y la bolsa.'); } else if (k === 'purge') this.cancel(); else no(); return; }
    if (P === 'dCheck') { if (k === 'mute') { this.go('dDisc'); this.mark(2); this.log('good', 'NEXT: tubo sin acodar y bolsa vertical y con volumen. Paso 2: desconectar el luer amarillo.'); } else if (k === 'purge') this.cancel(); else no(); return; }
    if (P === 'dDisc') { if (k === 'purge') this.cancel(); else no(); return; }
    if (P === 'dAir') { toast('Espere a que termine la eliminación de aire'); return; }
    if (P === 'dConfirm') {
      if (k === 'mute') {
        if (this.airLeft()) { this.log('bad', 'Todavía hay burbujas en el tubo de purga: pulsa BACK para repetir la eliminación de aire antes de conectar.'); return; }
        this.go('dConn'); this.mark(5); this.log('good', 'NEXT: no queda aire en el tubo. Paso 3: conecta los luer amarillo con amarillo.'); return;
      }
      if (k === 'display') {
        if (this.airLeft()) this.log('good', 'BACK: quedaban burbujas. La consola repite la eliminación de aire.');
        else this.log('info', 'BACK: ya no quedaba aire; el ciclo extra no es necesario, aunque no es un error.');
        this.go('dAir'); return;
      }
      no(); return;
    }
    if (P === 'dComplete') { if (k === 'mute') this.finish(); else no(); return; }
    no();
  },
  knob() { return true; },
  press() {
    const P = this.phase;
    if (P === 'dDisc') this.disconnect();
    else if (P === 'dConn') this.connect();
    else if (P === 'dAir') this.log('bad', 'DO NOT connect YELLOW luers: espera a que termine la eliminación de aire.');
    return true;
  },
  tap(ix, iy) {
    const P = this.phase;
    if (P === 'dDisc' && ix > 62 && ix < 165 && iy > 62 && iy < 235) { this.log('bad', 'No uses pinza hemostática en los luer: puede dañar el sistema de purga.'); return; }
    if (P === 'dDisc' && ix >= 165 && ix < 415 && iy > 62 && iy < 235) { this.disconnect(); return; }
    if (P === 'dConn' && ix > 62 && ix < 415 && iy > 55 && iy < 235) { this.connect(); return; }
    if (P === 'dAir' && iy > 40 && iy < 230) { this.log('bad', 'DO NOT connect YELLOW luers: espera a que termine la eliminación de aire.'); }
  },
  disconnect() { this.luerT0 = performance.now(); this.go('dAir'); this.mark(3); this.log('good', 'Luer amarillo desconectado a mano. La consola empieza a eliminar el aire del sistema de purga.'); },
  connect() {
    if (this.luerT0 != null) this.luerOff = (performance.now() - this.luerT0) / 1000;
    this.luerT0 = null; this.go('dComplete'); this.mark(6);
    this.log(this.luerOff > 90 ? 'bad' : 'good', `Luer amarillo conectado húmedo-húmedo a los ${Math.round(this.luerOff)} s${this.luerOff > 90 ? ' (tiempo desconectado prolongado)' : ''}.`);
  },
  tick(dt) {
    if (this.phase === 'dAir') {
      this.prog += dt / 8;
      if (this.prog >= 1) {
        this.cycles++; this.go('dConfirm'); this.mark(4);
        this.log('info', `Ciclo de eliminación de aire ${this.cycles} terminado. «Confirm air is removed»: revisa el tubo en la vista junto a la cama.`);
      }
    }
    if (this.luerT0 != null && !this.lateWarned && (performance.now() - this.luerT0) / 1000 > 90) { this.lateWarned = true; this.log('bad', 'Más de 90 s con el luer desconectado: el catéter no recibe purga. Completa el procedimiento y conecta cuanto antes.'); }
  },
  finish() {
    M.proc = null; this.go('done'); this.mark(7);
    const sum = this.errors ? `${this.errors} error${this.errors > 1 ? 'es' : ''} durante el procedimiento.` : 'Sin errores.';
    if (this.ctx === 'sim') engine.onAction('deair', true);
    else { M.alarm = null; M.purgeOverride = { f: 11, p: 503 }; M.purgeSlowUntil = M.time + 18; }
    setTimeout(() => { if (this.phase === 'done') this.mark(8); }, 12000);
    this.log('good', `DONE: De-Air completado en ${this.cycles} ciclo${this.cycles > 1 ? 's' : ''}. ${sum} La alarma desaparece y la purga se reanuda: en Purge System la presión y el flujo vuelven a su rango en unos segundos.`);
    toast('De-Air completado: la purga se reanuda');
  },
};

// ---------- Ajuste de la señal de colocación de VI (MENÚ → Ajustar señal de VI) ----------
const lvadj = {
  val: 0, prev: 0, flash: 0,
  sim() { return tab === 'sim' && engine.s && engine.s.id.startsWith('lv-adjust') && !engine.resolved; },
  log(cls, msg) { if (this.sim()) engine.log(cls, msg); else toast(msg); },
  begin() {
    const a = M.alarm;
    if (M.effP() < 4) { M.overlay = { title: tr('Ajustar señal de VI', 'Adjust LV Signal'), lines: tr(['No disponible con P-3 o inferior:', 'la señal de VI no se muestra.', 'Aumente a P-4 o superior para activarla.'], ['Not available at P-3 or lower:', 'the LV signal is not displayed.', 'Increase to P-4 or higher to activate it.']) }; this.log('bad', 'Ajuste de VI no disponible: con P-3 o inferior no hay señal ni estimaciones de VI.'); return; }
    if (a && /Position|Suction|Outflow/.test(a.title)) { M.overlay = { title: tr('Ajustar señal de VI', 'Adjust LV Signal'), lines: tr(['No disponible con alarmas de posición,', 'succión o señal de colocación no fiable.', 'Resuelva primero la alarma.'], ['Not available with position, suction', 'or unreliable placement signal alarms.', 'Resolve the alarm first.']) }; this.log('bad', 'Ajuste de VI no disponible con alarmas de posición o succión: resuelve primero la alarma.'); return; }
    this.prev = M.lvAdj; this.sug = M.scen.lvSuggest != null ? M.scen.lvSuggest : 0;
    this.setVal(this.sug); // la consola propone por defecto el ajuste sugerido
    M.proc = this; M.menu = null; M.overlay = null;
    if (this.sim() && !engine.done[0]) engine.onAction('lvmenu', true);
    else this.log('info', 'Herramienta de ajuste de VI abierta.');
  },
  setVal(v) {
    v = Math.max(-60, Math.min(60, v));
    const d = v - M.lvAdj; this.val = v; M.lvAdj = v;
    if (d) for (let i = 0; i < S.bufLv.length; i++) if (!isNaN(S.bufLv[i])) S.bufLv[i] += d; // vista previa inmediata de la curva
  },
  exit() { M.proc = null; M.page = 'main'; },
  soft(k) {
    if (k === 'mute') { M.muteUntil = performance.now() + 120000; toast('Alarma sonora silenciada 2 min'); return; }
    if (k === 'display') { this.setVal(this.val + 1); return; }
    if (k === 'purge') { this.setVal(this.val - 1); return; }
    if (k === 'menu') { this.setVal(this.prev); this.exit(); this.log('info', 'CANCELAR: se sale sin cambiar el ajuste de VI.'); return; }
    if (k === 'flow') this.confirm();
  },
  knob(dir) { this.setVal(this.val + (dir > 0 ? 1 : -1)); return true; },
  press() { this.confirm(); return true; },
  tap() {},
  tick() {},
  confirm() {
    const ok = this.val === this.sug;
    this.exit();
    if (ok) {
      if (M.scen.lvSuggest != null) { M.alarm = null; }
      if (this.sim()) engine.onAction('lvadj', true);
      else this.log('good', `LISTO: ajuste de VI de ${this.val} mmHg confirmado.`);
      toast('Ajuste de la señal de VI confirmado');
    } else {
      this.flash = performance.now();
      this.log('bad', `LISTO con ${this.val > 0 ? '+' : ''}${this.val} mmHg, distinto del sugerido (${this.sug} mmHg): las fases sistólicas de VI y Ao quedan desalineadas. Recomendación: no efectuar un ajuste distinto del sugerido. Repite desde MENÚ.`);
    }
  },
  view() { return { soft: { flow: tr('LISTO', 'DONE'), display: '▲', purge: '▼', menu: tr('CANCELAR', 'CANCEL') } }; },
  draw(x, scr, N) {
    const navy = '#1b2a6b';
    x.fillStyle = '#000'; x.fillRect(0, 20, 760, 480);
    x.fillStyle = '#fff'; x.fillRect(0, 84, 658, 416);
    x.fillStyle = navy; scr.rr(x, -10, 90, 40, 24, 10); x.fill();
    x.font = '700 19px Arial, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
    x.fillText(tr('Ajustar señal de VI:', 'Adjust LV Signal:'), 42, 102);
    x.fillStyle = '#000'; scr.rr(x, 0, 114, 658, 154, 6); x.fill();
    scr.drawPlacement(x, N);
    x.fillStyle = navy; x.font = 'italic 700 14px Arial, sans-serif'; x.textAlign = 'center';
    x.fillText(tr(`Ajuste sugerido: ${this.sug} mmHg`, `Suggested adjustment: ${this.sug} mmHg`), 330, 292);
    x.strokeStyle = '#9aa0b4'; x.lineWidth = 2; x.fillStyle = '#fff'; scr.rr(x, 70, 318, 520, 66, 33); x.fill(); x.stroke();
    x.save(); scr.rr(x, 70, 318, 520, 66, 33); x.clip(); x.fillStyle = navy; x.fillRect(420, 318, 170, 66); x.restore();
    x.fillStyle = '#222'; x.font = '20px Arial, sans-serif'; x.fillText(tr('Ajuste de VI', 'LV Adjust'), 245, 352);
    x.fillStyle = '#fff'; x.font = '700 22px Arial, sans-serif'; x.fillText(`${this.val > 0 && this.val !== this.sug ? '+' : ''}${this.val} mmHg`, 505, 352);
    x.fillStyle = '#5b6275'; x.font = '12px Arial, sans-serif';
    x.fillText(tr('▲ ▼ o la rueda: mover la curva de VI (1 mmHg)  ·  LISTO: confirmar  ·  CANCELAR: salir', '▲ ▼ or the knob: move the LV curve (1 mmHg)  ·  DONE: confirm  ·  CANCEL: exit'), 330, 420);
    x.fillText(tr('Alinea las fases ascendentes sistólicas de VI (blanca) y Ao (roja).', 'Align the systolic upstrokes of LV (white) and Ao (red).'), 330, 440);
  },
};

// ---------- Carcasa: puerta de purga y conector ----------
aic.classList.add('cath-on', 'flap-up');
function placeSideBtn() {
  const bay = $('.aic-bay', aic), b = $('.aic-sidebtn', aic); if (!bay || !b) return;
  const r = bay.getBoundingClientRect(), ra = aic.getBoundingClientRect(); if (!r.height) return;
  b.style.top = (r.top - ra.top + r.height * 0.18) + 'px'; b.style.height = Math.max(30, r.height * 0.64) + 'px';
  const cn = $('.conn', aic), rr = $('.aic-right', aic).getBoundingClientRect();
  cn.style.bottom = 'auto'; cn.style.top = (r.top - rr.top + r.height / 2 - cn.offsetHeight / 2) + 'px';
}
addEventListener('resize', placeSideBtn);
function setDoor(open, quiet) {
  aic.classList.toggle('door-open', open);
  if (!quiet) toast(open ? 'Puerta abierta: casete y disco de purga visibles' : 'Puerta del compartimento de purga cerrada');
}
$('.aic-sidebtn', aic).addEventListener('click', (e) => {
  const b = e.currentTarget; b.classList.add('pressed'); setTimeout(() => b.classList.remove('pressed'), 160);
  setDoor(!aic.classList.contains('door-open'));
});
$('.door', aic).addEventListener('click', () => {
  if (aic.classList.contains('door-open')) setDoor(false);
  else toast('La puerta se abre con el botón del borde lateral izquierdo');
});
$('.conn-flap', aic).addEventListener('click', (e) => {
  e.stopPropagation();
  if (tab === 'consola') showPart('flap');
  if (aic.classList.contains('cath-on')) { toast('Con el cable conectado la pestaña queda apoyada sobre él. Desconecta primero el catéter'); return; }
  const up = !aic.classList.contains('flap-up'); aic.classList.toggle('flap-up', up);
  toast(up ? 'Pestaña levantada: toma del catéter accesible' : 'Pestaña cerrada: toma protegida');
});
$('.conn', aic).addEventListener('click', (e) => {
  if (e.target.closest('.conn-flap')) return;
  if (!aic.classList.contains('flap-up')) { toast('Levanta primero la pestaña que cubre la toma'); return; }
  const on = !aic.classList.contains('cath-on'); aic.classList.toggle('cath-on', on);
  toast(on ? 'Catéter conectado: alinear y empujar hasta que encaje' : 'Catéter desconectado: en la consola real la bomba se detiene y salta una alarma de alta prioridad');
});

// ---------- Exploración de la consola ----------
const partN = {}; CONSOLE_PARTS.forEach((p, i) => partN[p.id] = i + 1);
$$('[data-part]', aic).forEach(e => { if (partN[e.dataset.part]) e.dataset.n = partN[e.dataset.part]; });
$('.door-back', aic).dataset.n = partN.door;
const conList = $('#conList');
CONSOLE_PARTS.forEach((p, i) => { const li = el('li'); const b = el('button', { type: 'button' }, p.name); b.onclick = () => showPart(p.id); li.appendChild(b); conList.appendChild(li); });
function showPart(id) {
  const p = CONSOLE_PARTS.find(x => x.id === id); if (!p) return;
  if ((id === 'cassette' || id === 'disc') && !aic.classList.contains('door-open')) setDoor(true, true);
  $$('[data-part]', aic).forEach(e => e.classList.toggle('hl', e.dataset.part === id));
  $$('button', conList).forEach((b, i) => b.classList.toggle('on', CONSOLE_PARTS[i].id === id));
  const info = $('#conInfo');
  [...info.children].forEach(c => { if (c.id !== 'conList') c.remove(); });
  info.prepend(el('p', {}, p.desc)); if (p.img) info.prepend(el('img', { class: 'part-img', src: 'assets/' + p.img, alt: p.name })); info.prepend(el('h3', {}, `${partN[id]}. ${p.name}`)); info.prepend(el('p', { class: 'eyebrow' }, 'Parte de la consola'));
}
aic.addEventListener('click', (e) => {
  if (tab !== 'consola') return;
  const t = e.target.closest('[data-part]'); if (!t) return;
  // el bisel contiene la pantalla y las teclas
  showPart(t.dataset.part);
});

// ---------- Catéter ----------
function buildCatheter() {
  // puntos numerados sobre las imágenes reales (sección distal y conexiones proximales)
  CATHETER_PARTS.forEach((p, i) => {
    const wrap = $(p.img === 'd' ? '#catDistal .hs-img' : '#catProx .hs-img');
    const b = el('button', { type: 'button', class: 'hs-dot', 'data-id': p.id, 'aria-label': p.name, title: p.name, style: `left:${p.px}%;top:${p.py}%` }, String(i + 1));
    b.onclick = () => showCat(p.id); wrap.appendChild(b);
  });
  const info = $('#catInfo'); const ol = el('ol', { class: 'part-list' });
  CATHETER_PARTS.forEach(p => { const li = el('li'); const b = el('button', { type: 'button' }, p.name); b.onclick = () => showCat(p.id); li.appendChild(b); ol.appendChild(li); });
  info.appendChild(ol);
}
function showCat(id) {
  const i = CATHETER_PARTS.findIndex(p => p.id === id), p = CATHETER_PARTS[i];
  $$('.hs-dot').forEach(g => g.classList.toggle('on', g.dataset.id === id));
  const info = $('#catInfo'); const ol = $('ol', info);
  info.innerHTML = `<p class="eyebrow">Parte ${i + 1} de ${CATHETER_PARTS.length}</p><h3>${p.name}</h3><p>${p.desc}</p>`;
  info.appendChild(ol); $$('button', ol).forEach((b, j) => b.classList.toggle('on', j === i));
}

// ---------- Vista anatómica ----------
function drawAnat(svg, type) {
  svg.innerHTML = '';
  const small = type === 'suction';
  sv('rect', { x: 122, y: 0, width: 56, height: 124, fill: '#5c1d22', stroke: '#9a3a3f', 'stroke-width': 2 }, svg);
  const lvPath = small ? 'M118 122 C92 150 96 230 150 270 C204 230 208 150 182 122 Z' : 'M116 122 C55 150 45 255 150 308 C255 255 245 150 184 122 Z';
  sv('path', { d: lvPath, fill: '#4a1519', stroke: '#b3393f', 'stroke-width': 2.5 }, svg);
  sv('path', { d: 'M122 124 L146 134 M178 124 L154 134', stroke: '#f3e6d0', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
  const lab = (x, y, t, c = '#c9a9ab', a = 'start') => { const e = sv('text', { x, y, fill: c, 'font-size': 12, 'font-family': 'IBM Plex Sans', 'text-anchor': a }, svg); e.textContent = t; };
  lab(116, 20, 'Aorta', '#c9a9ab', 'end'); lab(116, 34, 'ascendente', '#c9a9ab', 'end'); lab(190, 128, 'Válvula aórtica', '#f3e6d0'); lab(small ? 112 : 92, 215, small ? 'VI colapsado' : 'VI', '#c9a9ab', 'middle');
  const pos = { ok: [160, 95], suction: [160, 95], deep: [228, 163], wall: [222, 157], aorta: [84, 19] }[type] || [160, 95];
  const [inY, outY] = pos;
  const g = sv('g', {}, svg);
  if (type === 'wall') g.setAttribute('transform', 'rotate(-22 150 120)');
  sv('line', { x1: 150, y1: -10, x2: 150, y2: outY - 26, stroke: '#cfd6dc', 'stroke-width': 5 }, g);
  sv('rect', { x: 142, y: outY - 30, width: 16, height: 22, rx: 3, fill: '#9aa6b0' }, g);
  sv('rect', { x: 143, y: outY - 8, width: 14, height: 16, rx: 2, fill: '#c5ced6', stroke: '#2a3138' }, g);
  sv('rect', { x: 145, y: outY + 8, width: 10, height: inY - outY - 18, fill: '#d6dee5' }, g);
  sv('rect', { x: 143, y: inY - 10, width: 14, height: 20, rx: 3, fill: '#c5ced6', stroke: '#2a3138' }, g);
  sv('path', { d: `M150 ${inY + 10} C150 ${inY + 26} 168 ${inY + 30} 168 ${inY + 42} A13 13 0 1 1 150 ${inY + 40}`, fill: 'none', stroke: '#e9eef2', 'stroke-width': 3.5 }, g);
  if (type === 'ok' || type === 'suction') {
    sv('path', { d: `M110 124 L104 124 L104 ${inY} L110 ${inY}`, fill: 'none', stroke: '#f0a83a', 'stroke-width': 1.5 }, svg);
    lab(98, (124 + inY) / 2 + 4, '≈3,5 cm', '#f0a83a', 'end');
  }
  lab(162, outY + 2, 'salida', '#9fc6e6'); lab(162, inY + 4, 'entrada', '#9fc6e6');
  if (type === 'wall' || type === 'deep') lab(150, 316, type === 'wall' ? 'Entrada contra pared / papilar' : 'Salida por debajo de la válvula', '#ff8a80', 'middle');
  if (type === 'aorta') lab(150, 258, 'Entrada por encima de la válvula', '#ff8a80', 'middle');
}

// ---------- Purga ----------
// ---------- Partes del sistema de purga: detalle de la parte seleccionada ----------
const PURGE_PARTS = {
  bolsa: { img: 'bolsa-de-purga.png', title: 'Bolsa de purga', cap: 'Bolsa de glucosado de 500 mL con la composición documentada.', items: [
    ['Composición', 'SG5 % 500 mL + heparina 25.000 UI (50 UI/mL), o bicarbonato 25 mEq/L (1/6 M, 12,5 mL/500 mL) si no se puede usar heparina.'],
    ['Solo glucosado', 'Del 5 % al 20 %: cambia la viscosidad y la velocidad del sistema. El suero fisiológico cristaliza en el motor y lo daña.'],
    ['Cambio', 'Siempre desde PURGE MENU → «Cambiar bolsa de fluido de purga», para que la consola actualice el volumen y los datos del líquido.'],
    ['Vigilancia', 'Documentar dosis y composición en la bolsa. Mantenerla vertical y con volumen suficiente: vacía o invertida entra aire en el sistema.'],
  ] },
  casete: { img: 'casete.png', title: 'Casete de purga', cap: 'Casete que se carga en el compartimento de purga de la consola.', items: [
    ['Función', 'Es la bomba de purga: impulsa el líquido desde la bolsa hacia el catéter.'],
    ['Control de presión', 'La consola ajusta el flujo entre 2 y 30 mL/h para mantener la presión de purga entre 300 y 1100 mmHg.'],
    ['Heparina', 'Dosis de heparina (UI/h) = flujo de purga (mL/h) × concentración (UI/mL).'],
    ['Recambio', 'Cada 96 h, o antes si hay fugas o presión baja con flujo alto (PURGE MENU → Cambiar casete de purga).'],
  ] },
  disco: { img: 'sensor-presion-purga.png', title: 'Disco de purga', cap: 'Disco con el sensor de presión de purga, colocado en la consola junto al casete.', items: [
    ['Función', 'Mide la presión del líquido de purga que llega al catéter.'],
    ['Regulación', 'Con esa presión la consola regula el flujo del casete para mantener 300–1100 mmHg.'],
    ['Alarmas', 'Presión > 1100 mmHg con flujo < 2 mL/h: acodamiento u obstrucción. Presión < 300 mmHg con flujo alto: fuga.'],
  ] },
  reservorio: { img: 'reservorio-partes.png', title: 'Luer amarillo · reservorio', cap: 'Conjunto del reservorio, entre la línea de purga y el catéter.', items: [
    ['Filtro', 'Filtro de 0,2 micras en la entrada del líquido de purga. La flecha marca el sentido del flujo hacia el catéter.'],
    ['Reservorio', 'Reservorio elastomérico. Mantiene la presión de purga mientras el luer amarillo está desconectado, unos 90 s en el cambio de bolsa.'],
    ['Válvula check unidireccional', 'Deja pasar el líquido solo hacia el catéter e impide que retroceda. Está junto al luer amarillo.'],
    ['Brazo lateral', 'Pieza transparente que sujeta el conjunto al cuerpo del catéter.'],
  ] },
  motor: { img: 'motor-impella.png', title: 'Motor del Impella', cap: 'Esquema del motor: la hélice impulsa la sangre y la purga sale por la zona de salida.', items: [
    ['Recorrido', 'El líquido de purga llega al motor en sentido contrario a la sangre y sale a la circulación del paciente.'],
    ['Función', 'Lubrica y refrigera el motor, e impide que la sangre entre en él.'],
    ['Nunca interrumpir', 'Sin purga, la sangre entra en el motor y puede trombosarlo o detenerlo.'],
    ['Al paciente', 'La heparina de la purga llega a la sangre: contarla en la anticoagulación (ACT/TTPa).'],
  ] },
};
function showPurgePart(k) {
  const P = PURGE_PARTS[k]; if (!P) return;
  $$('.pchain [data-part]').forEach(b => b.setAttribute('aria-selected', b.dataset.part === k ? 'true' : 'false'));
  $('#partDetail').innerHTML = `<figure class="res-fig" data-zoom><img src="assets/${P.img}" alt="${P.title}"><figcaption>${P.cap} Pulsa para ampliar.</figcaption></figure>` +
    `<div class="res-parts"><h3>${P.title}</h3><dl>${P.items.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></div>`;
}
$$('.pchain [data-part]').forEach(b => b.onclick = () => showPurgePart(b.dataset.part));
showPurgePart('bolsa');

function buildPurge() {
  const s = $('#purgeSvg');
  const node = (x, w, title, sub, col = '#1e2a36') => {
    sv('rect', { x, y: 60, width: w, height: 70, rx: 10, fill: col, stroke: '#3b4c5c' }, s);
    const t = sv('text', { x: x + w / 2, y: 90, fill: '#e7ebef', 'font-size': 14, 'font-weight': 600, 'text-anchor': 'middle', 'font-family': 'IBM Plex Sans' }, s); t.textContent = title;
    const u = sv('text', { x: x + w / 2, y: 110, fill: '#93a1ae', 'font-size': 11.5, 'text-anchor': 'middle', 'font-family': 'IBM Plex Sans' }, s); u.textContent = sub;
  };
  node(20, 140, 'Bolsa de purga', 'SG5 % + heparina / bic.');
  node(205, 140, 'Casete de purga', 'bomba: 2–30 mL/h');
  node(390, 140, 'Disco de purga', 'sensor de presión');
  node(575, 140, 'Filtro y reservorio', 'brazo transparente');
  node(760, 220, 'Motor del Impella', 'purga → motor → sangre', '#2a1c20');
  [[160, 205], [345, 390], [530, 575], [715, 760]].forEach(([a, b]) => sv('line', { x1: a, y1: 95, x2: b, y2: 95, stroke: '#4fa3d9', 'stroke-width': 4, class: 'flowdash' }, s));
  const t = sv('text', { x: 500, y: 40, fill: '#4fa3d9', 'font-size': 13, 'text-anchor': 'middle', 'font-family': 'IBM Plex Sans' }, s); t.textContent = 'Sentido del líquido de purga  →  presión mantenida 300–1100 mmHg';
  sv('line', { x1: 980, y1: 170, x2: 770, y2: 170, stroke: '#e2242a', 'stroke-width': 3, class: 'flowdash' }, s);
  const t2 = sv('text', { x: 870, y: 195, fill: '#ff8a80', 'font-size': 12, 'text-anchor': 'middle', 'font-family': 'IBM Plex Sans' }, s); t2.textContent = 'la purga se opone a la entrada de sangre';
  const upd = () => {
    const p = +$('#ppIn').value, f = +$('#pfIn').value;
    $('#ppOut').textContent = p + ' mmHg'; $('#pfOut').textContent = fmt(f) + ' mL/h';
    const box = $('#purgeStatus');
    if (p > 1100 && f < 2) { box.className = 'status-box warn'; box.innerHTML = '<strong>Alarma: presión alta y flujo bajo</strong>Revisar acodamientos y el casete; líquido demasiado concentrado; si persiste, posible problema del motor (avisar a soporte).'; }
    else if (p < 300 && f >= 29.5) { box.className = 'status-box warn'; box.innerHTML = '<strong>Alarma: presión baja y flujo alto</strong>Buscar fugas en el sistema y cambiar el casete; concentración del líquido muy baja; problema del motor.'; }
    else if (p > 1100 || p < 300 || f < 2 || f >= 29.5) { box.className = 'status-box warn'; box.innerHTML = '<strong>Fuera de rango</strong>La consola intenta compensar ajustando el flujo para volver a 300–1100 mmHg. Vigilar la tendencia en la pantalla de purga.'; }
    else { box.className = 'status-box ok'; box.innerHTML = '<strong>Purga en rango</strong>Flujo entre 2 y 30 mL/h y presión entre 300 y 1100 mmHg.'; }
  };
  ['ppIn', 'pfIn'].forEach(id => $('#' + id).addEventListener('input', upd)); upd();
  const calc = () => {
    const c = +$('#hcConc').value, f = +$('#hcFlow').value || 0, kg = +$('#hcKg').value || 1;
    if (c === 0) { $('#hcOut').innerHTML = 'Purga con bicarbonato: <b>0 UI/h</b> de heparina por la purga.<br>Anticoagulación sistémica por otra vía si está indicada.'; return; }
    const uh = f * c;
    $('#hcOut').innerHTML = `Heparina por la purga: <b>${Math.round(uh)} UI/h</b><br>${fmt(uh / kg, 1)} UI/kg/h · ${Math.round(uh * 24).toLocaleString('es-ES')} UI/día` + (uh / kg > 10 ? '<br><span style="color:var(--yellow)">Dosis relevante: controlar ACT/TTPa; valorar 12,5 UI/mL si ACT &gt; 180 s.</span>' : '');
  };
  ['hcConc', 'hcFlow', 'hcKg'].forEach(id => $('#' + id).addEventListener('input', calc)); calc();
}

// ---------- Manejo ----------
function buildManejo() {
  const tb = $('#ptable tbody');
  P_TABLE.forEach(r => { const tr = el('tr', { 'data-p': r.p }, `<td>P-${r.p}</td><td>${fmt(r.lo)} – ${fmt(r.hi)}</td>`); tb.appendChild(tr); });
  const upd = () => {
    const P = +$('#plIn').value, r = P_TABLE[P];
    $('#plOut').textContent = 'P-' + P;
    $$('#ptable tr').forEach(tr => tr.classList.toggle('on', +tr.dataset.p === P));
    let note = '', cls = 'pnote';
    if (P === 0) { note = 'P-0: sin flujo anterógrado. Solo con el catéter ya en la aorta (retirada) o en modo quirúrgico manteniendo la purga.'; cls += ' warn'; }
    else if (P < 2) { note = 'Por debajo de P-2 puede haber flujo retrógrado: no mantener mucho tiempo, solo para retirarlo.'; cls += ' warn'; }
    else if (P < 4) note = 'Por debajo de P-4 no se muestra la curva de presión del VI.';
    else if (P <= 8) note = 'Rango habitual de trabajo (P-4 a P-8).';
    else { note = 'Máxima potencia: más riesgo de hemólisis y eventos de succión.'; cls += ' warn'; }
    $('#pflow').innerHTML = `<div class="pbar"><i style="left:${r.lo / 4 * 100}%;width:${Math.max(1, (r.hi - r.lo) / 4 * 100)}%"></i></div><div class="muted small" style="display:flex;justify-content:space-between"><span>0</span><span>1</span><span>2</span><span>3</span><span>4 L/min</span></div><p style="margin-top:.6rem"><strong>${fmt(r.lo)} – ${fmt(r.hi)} L/min</strong></p><p class="${cls}">${note}</p>`;
  };
  $('#plIn').addEventListener('input', upd); upd();
  const care = ['Batería ≈1 h: mantener la consola enchufada', 'Controlar el tamaño del introductor', 'Vigilar el sangrado del punto de punción', 'Revisar la fijación del catéter', 'Decúbito supino con cabecero a 30º', 'Inmovilizar la pierna', 'Pulsos, color y temperatura de la pierna', 'Anotar la referencia del catéter en cm', 'Bolsa de purga con dosis y composición documentadas'];
  care.forEach(c => { const li = el('li'); li.innerHTML = `<input type="checkbox" aria-label="${c}"><span>${c}</span>`; $('#careList').appendChild(li); });
}

// ---------- Motor de escenarios ----------
const doneSet = new Set();
const engine = {
  s: null, done: [], resolved: false, ecoCount: 0,
  load(id) {
    const s = SCENARIOS.find(x => x.id === id); this.s = s; this.done = s.steps.map(() => false); this.resolved = false; this.ecoCount = 0;
    M.setScenario(s); M.page = 'main'; S.clearBuffers(); $('#pNow').textContent = M.pLabel();
    $$('#scenList button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    $('#scCat').textContent = s.cat; $('#scName').textContent = s.name; $('#scVignette').textContent = s.vignette;
    $('#log').innerHTML = ''; $('#explain').hidden = true; $('#ecoCard').hidden = true;
    $('#realBtn').disabled = !s.img; $('#realBtn').style.opacity = s.img ? 1 : .45;
    drawAnat($('#anatSim'), s.anat);
    if (s.id === 'purge-volume') bag.reset('A', 'sim'); else if (bag.ctx === 'sim' || bag.ctx === 'purga') { bag.ctx = null; M.proc = null; }
    if (s.id === 'purge-air') deair.reset('A', 'sim'); else { if (deair.ctx) { deair.ctx = null; M.proc = null; } $('#dvSim').hidden = true; }
    if (s.alarm) { alarmHist.push(`${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}  ${s.alarm.title.replace('\n', ' ')}`); this.log('warn', `Alarma: ${scrT(s.alarm.title.replace('\n', ' '))}. Lee el banner de la consola y actúa.`); }
    else this.log('info', 'Sin alarmas. Explora libremente la consola.');
    this.renderSteps(); this.renderActions();
    if (!s.steps.length) this.explain(false);
  },
  log(cls, msg) { const li = el('li', { class: cls }); li.textContent = msg; const ul = $('#log'); ul.prepend(li); },
  ready(i) { return (this.s.steps[i].req || []).every(j => this.done[j]); },
  nextLabel(i) { const r = (this.s.steps[i].req || []).find(j => !this.done[j]); return r != null ? this.s.steps[r].label : ''; },
  showEco() {
    const s = this.s, moved = s.steps.some((st, i) => ['avanzar', 'retirar'].includes(st.a) && this.done[i]);
    const a = this.resolved || moved ? 'ok' : s.anat;
    const E = ECO_VIEWS[a === 'aorta' ? 'aorta' : (a === 'deep' || a === 'wall') ? 'deep' : 'ok'];
    $('#ecoImg').src = `assets/${E.img}.jpg`; $('#ecoImg').alt = 'Ecocardiografía: ' + E.name; $('#ecoCap').textContent = E.cap;
    $('#ecoCard').hidden = false;
  },
  onAction(id, fromConsole) {
    if (id === 'eco' && this.s) this.showEco();
    if (this.resolved) { if (!fromConsole) this.log('info', 'Escenario resuelto. Elige otro o pulsa Reiniciar.'); return; }
    const s = this.s; const btn = $(`.abtn[data-a="${id}"]`);
    const flash = (c) => { if (btn) { btn.classList.add(c); setTimeout(() => btn.classList.remove(c), 900); } };
    const idx = s.steps.findIndex((st, i) => st.a === id && !this.done[i]);
    if (idx >= 0) {
      if (!this.ready(idx)) { this.log('warn', `Todavía no: antes, «${this.nextLabel(idx)}».`); flash('bad'); return; }
      this.done[idx] = true; flash('good');
      let f = s.findings && s.findings[id];
      if (id === 'eco') { this.ecoCount++; if (this.ecoCount > 1 && s.findings.eco2) f = s.findings.eco2; }
      this.log('good', f || s.steps[idx].label);
      this.onP(true); this.renderSteps(); this.check(); return;
    }
    if (s.steps.some((st, i) => st.a === id && this.done[i])) { this.log('info', 'Ya realizado.'); return; }
    if (fromConsole && (id === 'conc')) { this.log('info', `Líquido de purga cambiado a ${M.conc.label}.`); return; }
    if (fromConsole && id === 'casete' && !s.steps.length) { this.log('info', 'Casete de purga sustituido.'); return; }
    const fb = (s.wrong && s.wrong[id]) || (s.findings && s.findings[id]) || DEFAULT_FEEDBACK[id] || 'No indicado ahora.';
    const neutral = !s.steps.length || (s.findings && s.findings[id] && !(s.wrong && s.wrong[id]));
    this.log(neutral ? 'info' : 'bad', fb); if (!neutral) flash('bad');
  },
  onP(silent) {
    const s = this.s; if (!s) return; $('#pNow').textContent = M.pLabel();
    if (this.resolved) return;
    const P = M.effP(); let changed = false;
    s.steps.forEach((st, i) => {
      if (!st.p || this.done[i]) return;
      if (st.p(P, M)) {
        if (this.ready(i)) { this.done[i] = true; changed = true; this.log('good', `${M.pLabel()}: ${st.label}.`); }
        else if (!silent && P > 2) this.log('warn', `Aún no conviene subir el nivel P: antes, «${this.nextLabel(i)}».`);
      }
    });
    if (!silent && s.cat === 'Succión' && P > M.startP) this.log('bad', 'Subir el nivel P empeora la succión.');
    if (!silent && !s.steps.length && P <= 1) this.log('warn', `${M.pLabel()}: por debajo de P-2 puede haber flujo retrógrado.`);
    if (!silent && !s.steps.length && P >= 4 && P <= 8) { /* sin mensaje */ }
    if (changed) { this.renderSteps(); this.check(); }
  },
  check() {
    if (this.s.steps.length && this.done.every(Boolean)) {
      this.resolved = true; doneSet.add(this.s.id);
      const keepP = M.P, keepAuto = M.auto;
      M.setScenario({ ...SCENARIOS[0], id: 'resolved' }, true); M.P = keepP; M.auto = keepAuto; M._norm();
      drawAnat($('#anatSim'), 'ok');
      this.log('good', 'Problema resuelto: la pantalla vuelve a la normalidad.');
      this.explain(true); this.renderList(); toast('Escenario resuelto');
    }
  },
  explain(resolved) {
    const s = this.s, e = $('#explain'); e.hidden = false;
    e.innerHTML = `<h3>${resolved ? 'Resuelto' : 'Qué observar'}</h3><h4>Qué ves en la pantalla</h4><ul>${s.see.map(x => `<li>${x}</li>`).join('')}</ul>` +
      (s.causes.length ? `<h4>Causas a considerar</h4><ul>${s.causes.map(x => `<li>${x}</li>`).join('')}</ul>` : '') +
      (s.prec ? `<h4>Precauciones</h4><ul>${s.prec.map(x => `<li>${x}</li>`).join('')}</ul>` : '') + `<h4>Clave docente</h4><p class="muted" style="font-size:.88rem">${s.teach}</p>` + (s.img ? `<button class="btn sm" id="realBtn2">Comparar con captura real</button>` : '');
    const b = $('#realBtn2'); if (b) b.onclick = showReal;
  },
  renderSteps() {
    const s = this.s, ol = $('#stepsList'); ol.innerHTML = '';
    $('#stepsCard').hidden = !s.steps.length;
    let nextMarked = false;
    s.steps.forEach((st, i) => { const li = el('li'); li.textContent = st.label + (st.p ? ' (consola)' : ''); if (this.done[i]) li.className = 'done'; else if (!nextMarked) { li.className = 'next'; nextMarked = true; } ol.appendChild(li); });
    $('#stepsCard').classList.toggle('hide-steps', !$('#showSteps').checked);
  },
  renderActions() {
    const g = $('#actionGrid'); g.innerHTML = '';
    const groups = {}; ACTIONS.forEach(a => (groups[a.group] = groups[a.group] || []).push(a));
    Object.entries(groups).forEach(([name, list]) => {
      const d = el('div', { class: 'agroup' }); d.appendChild(el('h5', {}, name)); const w = el('div');
      list.forEach(a => { const b = el('button', { class: 'abtn', 'data-a': a.id, type: 'button' }, a.label); b.onclick = () => this.onAction(a.id); w.appendChild(b); });
      d.appendChild(w); g.appendChild(d);
    });
  },
  renderList() {
    const L = $('#scenList'); L.innerHTML = ''; let cat = '';
    SCENARIOS.forEach(s => {
      if (s.cat !== cat) { cat = s.cat; L.appendChild(el('h4', {}, cat)); }
      const b = el('button', { 'data-id': s.id, type: 'button', class: (this.s && this.s.id === s.id ? 'on ' : '') + (doneSet.has(s.id) ? 'done' : '') }, `<span class="dot ${s.alarm ? s.alarm.lv : 'none'}"></span>${s.name}`);
      b.onclick = () => this.load(s.id); L.appendChild(b);
    });
  },
};
const ECO_VIEWS = {
  ok: { img: 'eco-posicion-correcta', name: 'posición correcta', cap: 'Posición correcta: zona de entrada en el VI a ≈3,5 cm del anillo aórtico, libre de la válvula mitral y de las cuerdas; zona de salida en la aorta ascendente.' },
  deep: { img: 'eco-demasiado-introducido-vi', name: 'demasiado introducido en el VI', cap: 'Demasiado introducido: la entrada se acerca al músculo papilar y las cuerdas mitrales, y la zona de salida queda a nivel de la válvula aórtica o por debajo. Retirar bajo imagen.' },
  aorta: { img: 'eco-demasiado-fuera-aorta', name: 'demasiado fuera, en aorta', cap: 'Demasiado fuera: la zona de entrada está a nivel de la válvula aórtica o por encima; el catéter recircula sangre aórtica. Avanzar bajo imagen.' },
};
function showReal() { const s = engine.s; if (!s.img) return; modal(`<p class="eyebrow">Captura real · ${s.name}</p><img src="assets/${s.img}" alt="Captura real: ${s.name}"><p class="muted small" style="margin-top:.6rem">Compara la morfología de las curvas, la corriente del motor y los valores con la simulación.</p>`); }
$('#realBtn').onclick = showReal;
$('#restartBtn').onclick = () => engine.load(engine.s.id);
$('#showSteps').onchange = () => engine.renderSteps();

// ---------- Sonido ----------
let actx = null, lastBeep = 0;
function beep(n) {
  if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
  for (let i = 0; i < n; i++) {
    const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = n === 3 ? 880 : 660;
    const t0 = actx.currentTime + i * 0.22; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.08, t0 + 0.02); g.gain.linearRampToValueAtTime(0, t0 + 0.16);
    o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.2);
  }
}
$('#soundOn').onchange = (e) => { if (e.target.checked) { beep(1); } };
function soundTick(now) {
  if (!$('#soundOn').checked || !M.alarm || M.muted() || (tab !== 'sim' && tab !== 'consola' && tab !== 'purga')) return;
  const iv = M.alarm.lv === 'red' ? 2500 : M.alarm.lv === 'yellow' ? 5000 : 10000;
  if (now - lastBeep > iv) { lastBeep = now; beep(M.alarm.lv === 'red' ? 3 : M.alarm.lv === 'yellow' ? 2 : 1); }
}

// ---------- Autoevaluación ----------
const quiz = { started: false };
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const QUIZ_TOPICS = [
  { id: 'alarm', n: 1, t: 'Alarmas', d: 'Purga, succión, batería y PCR: qué hacer ante cada alarma' },
  { id: 'gen', n: 2, t: 'Funcionamiento general', d: 'Anticoagulación, inserción, retirada, manejo de P y sistema de purga' },
  { id: 'pant', n: 3, t: 'Significado de las pantallas', d: 'Interpreta la pantalla sin el banner de alarma y las tendencias' },
  { id: 'parts', n: 4, t: 'Partes de la consola, catéter y purga', d: 'Reconoce cada componente por su función' },
  { id: 'pos', n: 5, t: 'Alarmas de posición', d: 'Ventrículo, aorta, salida bloqueada, posición desconocida y eco' },
  { id: 'all', n: 6, t: 'Todo', d: 'Preguntas mezcladas de todas las temáticas' },
];
const KTAGS = [['gen'], ['gen'], ['gen'], ['gen'], ['pant'], ['gen'], ['pant', 'gen'], ['pant'], ['gen'], ['alarm', 'gen'], ['gen'], ['gen'], ['alarm', 'gen'], ['gen'], ['gen'], ['gen'], ['gen']];
const ALARM_ACT = {
  suction: 'Reducir el nivel P y valorar volemia y posición',
  'suction-preload': 'Valorar el llenado del VI y reponer volumen',
  'purge-high': 'Buscar acodamientos en la línea de purga',
  'purge-low': 'Buscar fugas y cambiar el casete si es preciso',
  'purge-volume': 'Cambiar la bolsa desde PURGE MENU',
  'purge-air': 'De-Air del sistema de purga desde PURGE MENU',
  battery: 'Conectar la consola a la red eléctrica',
  pcr: 'Bajar a P-2, iniciar RCP y desfibrilar',
  ventricle: 'Bajar a P-2 y retirar el catéter bajo imagen',
  aorta: 'Bajar a P-2 y avanzar el catéter bajo imagen',
  blocked: 'Confirmar la posición con imagen y retirar 2 cm',
  unknown: 'Valorar la función cardiaca y el ritmo',
  'suction-malpos': 'Comprobar y corregir la posición con eco',
  'lv-adjust': 'MENÚ → Ajustar señal de VI y confirmar el sugerido',
};
function quizMenu() {
  quiz.screen = null;
  const box = $('#quiz');
  box.innerHTML = `<div class="qcard"><p class="eyebrow">Elige la temática que quieres repasar</p><div class="qtopics">${QUIZ_TOPICS.map(t => `<button type="button" class="qtopic" data-topic="${t.id}"><span class="qnum">${t.n}</span><span><strong>${t.t}</strong><small>${t.d}</small></span></button>`).join('')}</div></div>`;
  $$('[data-topic]', box).forEach(b => b.onclick = () => startQuiz(b.dataset.topic));
}
function quizPool(topic) {
  const kq = (k) => { const idx = shuffle([0, 1, 2, 3]); return { type: 'k', q: k.q, o: idx.map(i => k.o[i]), a: idx.indexOf(k.a), e: k.e }; };
  const knowledge = (tag) => QUIZ_KNOWLEDGE.filter((k, i) => (k.t || KTAGS[i] || ['gen']).includes(tag)).map(kq);
  const screenQ = (ids) => ids.map(id => {
    const s = SCENARIOS.find(x => x.id === id);
    const others = shuffle(ids.filter(x => x !== id && SCENARIOS.find(y => y.id === x).name !== s.name)).slice(0, 3).map(x => SCENARIOS.find(y => y.id === x).name);
    const opts = shuffle([s.name, ...others]);
    return { type: 'screen', id, q: '¿Qué situación muestra esta pantalla? (banner de alarma oculto)', o: opts, a: opts.indexOf(s.name), e: s.see.join(' ') };
  });
  const actQ = (ids) => ids.map(id => {
    const s = SCENARIOS.find(x => x.id === id), right = ALARM_ACT[id];
    const opts = shuffle([right, ...shuffle(Object.values(ALARM_ACT).filter(v => v !== right)).slice(0, 3)]);
    return { type: 'screen', banner: 'title', id, q: `${s.vignette} ¿Cuál es la actuación correcta?`, o: opts, a: opts.indexOf(right), e: `${s.name}: ${s.see.join(' ')}` };
  });
  const ecoOpts = ['Posición correcta (entrada a ≈3,5 cm del anillo aórtico)', 'Demasiado introducido en el ventrículo izquierdo', 'Demasiado fuera: entrada en la aorta', 'Pigtail enrollado en la aurícula izquierda'];
  const ecoQ = ['ok', 'deep', 'aorta'].map(k => {
    const ans = { ok: 0, deep: 1, aorta: 2 }[k], idx = shuffle([0, 1, 2, 3]);
    return { type: 'eco', img: `assets/${ECO_VIEWS[k].img}-quiz.jpg`, q: '¿Qué posición del Impella muestra esta ecocardiografía (eje largo paraesternal)?', o: idx.map(i => ecoOpts[i]), a: idx.indexOf(ans), e: ECO_VIEWS[k].cap };
  });
  const partsQ = () => {
    const groups = [
      ['del catéter', CATHETER_PARTS.map(p => ({ n: p.name, d: p.desc }))],
      ['de la consola', CONSOLE_PARTS.map(p => ({ n: p.name, d: p.desc, img: p.img }))],
      ['del sistema de purga', Object.values(PURGE_PARTS).map(p => ({ n: p.title, d: p.items.map(([t, d]) => `${t}: ${d}`).slice(0, 2).join(' '), img: p.img }))],
    ];
    return groups.flatMap(([g, list]) => list.map(p => {
      const opts = shuffle([p.n, ...shuffle(list.filter(x => x.n !== p.n)).slice(0, 3).map(x => x.n)]);
      return { type: p.img ? 'img' : 'k', img: p.img && `assets/${p.img}`, q: `¿Qué parte ${g} es? «${p.d}»`, o: opts, a: opts.indexOf(p.n), e: `${p.n}: ${p.d}` };
    }));
  };
  const posIds = ['ventricle', 'aorta', 'blocked', 'unknown', 'suction-malpos'];
  const alarmIds = ['lv-adjust', 'suction', 'suction-preload', 'purge-high', 'purge-low', 'purge-volume', 'purge-air', 'battery', 'pcr'];
  const pantIds = ['normal', 'ventricle', 'aorta', 'suction', 'suction-malpos', 'blocked', 'unknown', 'purge-high', 'purge-low', 'lowpulse'];
  const P = {
    alarm: () => [...shuffle(actQ(alarmIds)).slice(0, 5), ...shuffle(knowledge('alarm')).slice(0, 5)],
    gen: () => shuffle(knowledge('gen')).slice(0, 10),
    pant: () => [...shuffle(screenQ(pantIds)).slice(0, 7), ...shuffle(knowledge('pant')).slice(0, 3)],
    parts: () => shuffle(partsQ()).slice(0, 10),
    pos: () => [...shuffle(actQ(posIds)).slice(0, 3), ...shuffle(ecoQ).slice(0, 2), ...shuffle(knowledge('pos')).slice(0, 5)],
  };
  if (topic === 'all') return ['alarm', 'gen', 'pant', 'parts', 'pos'].flatMap(t => shuffle(P[t]()).slice(0, t === 'gen' || t === 'pant' ? 3 : 2));
  return P[topic]();
}
function startQuiz(topic) {
  if (!topic) return quizMenu();
  quiz.started = true; quiz.i = 0; quiz.score = 0; quiz.topic = topic;
  const seen = new Set();
  quiz.qs = shuffle(quizPool(topic)).filter(q => !seen.has(q.q + q.id + q.img) && seen.add(q.q + q.id + q.img));
  renderQ();
}
function renderQ() {
  const box = $('#quiz'); box.innerHTML = '';
  if (quiz.i >= quiz.qs.length) {
    quiz.screen = null;
    box.innerHTML = `<div class="qcard"><p class="eyebrow">Resultado</p><h2>${quiz.score} / ${quiz.qs.length}</h2><p class="muted">${quiz.score >= Math.ceil(quiz.qs.length * 0.8) ? 'Muy bien: reconoces las pantallas y los conceptos clave.' : 'Repasa los escenarios del simulador y la sección de manejo clínico.'}</p><div class="qend"><button class="btn primary" id="qAgain">Repetir con otras preguntas</button><button class="btn" id="qTopics">Cambiar de temática</button></div></div>`;
    $('#qAgain').onclick = () => startQuiz(quiz.topic); $('#qTopics').onclick = quizMenu; return;
  }
  const q = quiz.qs[quiz.i];
  const c = el('div', { class: 'qcard' });
  c.innerHTML = `<div class="qtop"><span>Pregunta ${quiz.i + 1} de ${quiz.qs.length}</span><span>${QUIZ_TOPICS.find(t => t.id === quiz.topic).t} · Aciertos: ${quiz.score} · <button type="button" class="linkbtn" id="qBack">Cambiar temática</button></span></div><div class="qprog"><i style="width:${quiz.i / quiz.qs.length * 100}%"></i></div><h3>${q.q}</h3>`;
  if (q.type === 'screen') {
    const cv = el('canvas', { 'aria-label': 'Pantalla para interpretar' }); c.appendChild(cv);
    box.appendChild(c);
    const m = new ImpellaModel(); m.setScenario(SCENARIOS.find(x => x.id === q.id));
    quiz.screen = new ImpellaScreen(cv, m, { showBanner: !!q.banner, bannerTitleOnly: q.banner === 'title' }); quiz.model = m; quiz.screen.prefill();
  } else if (q.type === 'eco') { quiz.screen = null; c.appendChild(el('img', { class: 'eco-q', src: q.img, alt: 'Ecocardiografía para interpretar' })); box.appendChild(c); }
  else if (q.type === 'img') { quiz.screen = null; c.appendChild(el('img', { class: 'eco-q part-q', src: q.img, alt: 'Parte que hay que identificar' })); box.appendChild(c); }
  else { quiz.screen = null; box.appendChild(c); }
  $('#qBack', c).onclick = quizMenu;
  const opts = el('div', { class: 'qopts' });
  q.o.forEach((o, i) => { const b = el('button', { type: 'button' }, o); b.onclick = () => {
    $$('button', opts).forEach(x => x.disabled = true);
    b.classList.add(i === q.a ? 'right' : 'wrong'); opts.children[q.a].classList.add('right');
    if (i === q.a) quiz.score++;
    if (q.type === 'screen') { quiz.screen.opts.showBanner = true; quiz.screen.opts.bannerTitleOnly = false; }
    const ex = el('div', { class: 'qexp' }, (i === q.a ? '<strong style="color:var(--ok)">Correcto.</strong> ' : '<strong style="color:var(--bad)">No.</strong> ') + q.e);
    const nx = el('button', { class: 'btn primary', style: 'margin-top:.8rem', type: 'button' }, quiz.i + 1 < quiz.qs.length ? 'Siguiente' : 'Ver resultado');
    nx.onclick = () => { quiz.i++; renderQ(); };
    c.appendChild(ex); c.appendChild(nx);
  }; opts.appendChild(b); });
  c.appendChild(opts);
}

// ---------- Bucle de animación ----------
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (tab === 'sim' || tab === 'consola' || tab === 'purga') { M.tick(dt, now / 1000); if (bag.active()) bag.tick(dt); if (deair.active()) deair.tick(dt); S.step(dt); S.draw(); soundTick(now); }
  else if (tab === 'inicio') { heroM.tick(dt, now / 1000); heroS.step(dt); heroS.draw(); }
  else if (tab === 'quiz' && quiz.screen) { quiz.model.tick(dt, now / 1000); quiz.screen.step(dt); quiz.screen.draw(); }
  requestAnimationFrame(loop);
}

// ---------- Inicio ----------
$$('.subtabs [data-sub]').forEach(b => b.onclick = () => {
  $$('.subtabs [data-sub]').forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
  $$('#tab-manejo .subpanel').forEach(sp => { const on = sp.id === 'sub-' + b.dataset.sub; sp.hidden = !on; sp.classList.toggle('active', on); });
});
buildCatheter(); $$('svg.anat[data-anat]').forEach(s => drawAnat(s, s.dataset.anat));
buildPurge(); buildManejo();
engine.renderList(); engine.load('normal');
$$('.bag-cases [data-case]').forEach(b => b.onclick = () => bag.reset(b.dataset.case, 'purga'));
$('#bagReset').onclick = () => bag.reset(bag.caseId, 'purga');
$$('[data-dcase]').forEach(b => b.onclick = () => deair.reset(b.dataset.dcase, 'purga'));
$('#dairReset').onclick = () => deair.reset(deair.caseId, 'purga');
$$('[data-pmode]').forEach(b => b.onclick = () => { if (b.dataset.pmode === purgaMode) return; if (b.dataset.pmode === 'deair') deair.reset(deair.caseId, 'purga'); else bag.reset(bag.caseId, 'purga'); });
placeConsole();
requestAnimationFrame(loop);
})();

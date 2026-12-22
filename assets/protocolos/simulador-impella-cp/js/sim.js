window.IMP_LANG = 'es';
window.tr = (es, en) => (window.IMP_LANG === 'en' ? en : es);

// ---------- Traducción de los textos de la pantalla (ES) ----------
const SCREEN_ES = {
  'Placement Signals': 'Señales de colocación', 'Ao': 'Aorta', 'Motor Current': 'Corriente del motor', '10 sec.': '10 s',
  'LV': 'VI', 'Impella Flow': 'Flujo del Imp.', 'Purge System': 'Purgar sistema', 'Purge Flow:': 'Flujo de purga:',
  'Purge Pressure:': 'Presión de purga:', 'Cardiac Output:': 'Gasto cardíaco:', 'Cardiac Power Output:': 'Gasto pot. card.:',
  'L/Min': 'L/min', 'Watts': 'Vatios', 'Impella Position OK': 'Posición Impella correcta', 'Cardiac Output': 'Gasto cardiaco',
  'Cardiac Power Output': 'Potencia cardiaca (CPO)', 'LVEDP (estimada)': 'PTDVI (estimada)', 'Purge': 'Purga', 'Flow': 'Flujo',
  'Pressure': 'Presión', 'Impella CP With SmartAssist   SN: SIM-0001': 'Impella CP con SmartAssist   N.º S.: SIM-0001',
  'ALARM MUTED': 'ALARMA SILENCIADA',
  // títulos de alarma (líneas del banner)
  'Impella Position': 'Posición Impella', 'in Ventricle': 'en ventrículo', 'in Aorta': 'en aorta', 'Unknown': 'desconocida',
  'Impella Position in Ventricle': 'Posición Impella en ventrículo', 'Impella Position in Aorta': 'Posición Impella en aorta',
  'Impella Position Unknown': 'Posición Impella desconocida', 'Suction': 'Succión', 'Impella Outflow': 'Salida Impella',
  'Blocked': 'bloqueada', 'Impella Outflow Blocked': 'Salida Impella bloqueada', 'Purge Pressure': 'Presión de purga',
  'High': 'alta', 'Low': 'baja', 'Purge Volume': 'Volumen de purga', 'Running on': 'Funcionando', 'Battery': 'con batería',
  'Air in Purge': 'Aire en el sistema', 'System': 'de purga',
  // instrucciones de alarma
  '1. Reduce P-level to P-2': '1. Reducir el nivel P a P-2',
  '2. When ready to reposition, press the MENU soft key': '2. Para recolocar, pulsar la tecla MENÚ',
  '    then select Repositioning Guide': '    y seleccionar Guía de recolocación',
  '1. Reduce the P-Level to P-2 until imaging is available.': '1. Reducir el nivel P a P-2 hasta disponer de imagen.',
  '2. Reposition with imaging.': '2. Recolocar bajo imagen.',
  '3. Return to preferred P-Level and confirm position with imaging.': '3. Volver al nivel P deseado y confirmar la posición con imagen.',
  'Impella position unknown due to low pulsatility,': 'Posición del Impella desconocida por baja pulsatilidad,',
  'assess cardiac function.': 'valorar la función cardiaca.',
  '1. Reduce P-Level.': '1. Reducir el nivel P.', '2. Check filling and volume status.': '2. Comprobar el llenado y la volemia.',
  '3. Check Impella position.': '3. Comprobar la posición del Impella.',
  '1. Check left side filling and volume status.': '1. Comprobar el llenado izquierdo y la volemia.',
  '2. Check Impella position.': '2. Comprobar la posición del Impella.', '3. Reduce P-Level.': '3. Reducir el nivel P.',
  '1. Confirm Impella position with imaging.': '1. Confirmar la posición del Impella con imagen.',
  '2. Pull Impella back 2 cm.': '2. Retirar el Impella 2 cm.', '3. Follow repositioning guide if needed.': '3. Seguir la guía de recolocación si es preciso.',
  'Purge pressure > 1100 mmHg and purge flow < 2 mL/hr.': 'Presión de purga > 1100 mmHg y flujo de purga < 2 mL/h.',
  '1. Check purge tubing for kinks.': '1. Buscar acodamientos en la línea de purga.',
  '2. Check purge fluid / purge cassette.': '2. Revisar el líquido / el casete de purga.',
  'Purge pressure < 300 mmHg and purge flow 30 mL/hr.': 'Presión de purga < 300 mmHg y flujo de purga 30 mL/h.',
  '1. Check purge system for leaks.': '1. Buscar fugas en el sistema de purga.', '2. Change purge cassette if needed.': '2. Cambiar el casete de purga si es preciso.',
  'Purge fluid volume is low (≤ 30 mL).': 'Volumen de líquido de purga bajo (≤ 30 mL).', 'Change purge fluid bag:': 'Cambiar la bolsa de purga:',
  'PURGE MENU → Change Purge Fluid Bag.': 'MENÚ DE PURGA → Cambiar bolsa de fluido de purga.',
  'The purge system has stopped.': 'El sistema de purga se ha detenido.', 'There is air in the purge tubing.': 'Hay aire en el tubo de purga.',
  'PURGE MENU → De-Air Purge System.': 'MENÚ DE PURGA → De-Air del sistema de purga.',
  'Adjust LV': 'Ajustar señal', 'Signal': 'de VI', 'Adjust LV Signal': 'Ajustar señal de VI',
  'Adjustment recommended. Press the MENU soft key': 'Ajuste recomendado disponible. Pulse el botón MENÚ y',
  'and select Adjust LV Signal.': 'seleccione Ajustar señal de VI.',
  'Controller is running on battery power.': 'La consola funciona con batería.', 'Connect to AC power.': 'Conectar a la red eléctrica.',
};
window.SCREEN_ES = SCREEN_ES;
window.scrT = (t) => (window.IMP_LANG === 'en' || typeof t !== 'string') ? t : (SCREEN_ES[t] ?? t.replace(/^(\d\d:\d\d  )(.+)$/, (_, h, r) => h + (SCREEN_ES[r] ?? r)).replace(/ ml\/hr$/, ' mL/h'));
/* Modelo fisiológico simplificado + renderizador de la pantalla de la consola */

// ---------- Formas de onda normalizadas (fase 0..1) ----------
const Shapes = {
  art(p) {
    if (p < 0.06) return 0;
    if (p < 0.16) return Math.sin(((p - 0.06) / 0.10) * Math.PI / 2);
    if (p < 0.36) return 1 - 0.22 * ((p - 0.16) / 0.20);
    if (p < 0.39) return 0.78 - 0.16 * ((p - 0.36) / 0.03);
    if (p < 0.43) return 0.62 + 0.08 * ((p - 0.39) / 0.04);
    const k = 2.4, x = (p - 0.43) / 0.57;
    return 0.70 * (Math.exp(-k * x) - Math.exp(-k)) / (1 - Math.exp(-k));
  },
  vent(p) {
    if (p < 0.02) return 0.06;
    if (p < 0.10) return 0.06 + 0.94 * Math.sin(((p - 0.02) / 0.08) * Math.PI / 2);
    if (p < 0.30) { const u = (p - 0.20) / 0.10; return 1 - 0.06 * u * u; }
    if (p < 0.40) return 0.94 * (0.5 + 0.5 * Math.cos(((p - 0.30) / 0.10) * Math.PI));
    if (p < 0.85) return 0.03 * ((p - 0.40) / 0.45);
    if (p < 0.95) return 0.03 + 0.05 * Math.sin(((p - 0.85) / 0.10) * Math.PI);
    return 0.04;
  },
  sine(p) { return 0.5 + 0.5 * Math.sin(2 * Math.PI * p); },
  low(p) {
    if (p > 0.08 && p < 0.34) return Math.pow(Math.sin(((p - 0.08) / 0.26) * Math.PI), 1.5);
    return 0;
  },
};

function shapeVal(t, phase, time) {
  if (t === 'vf') {
    return 0.5 + 0.22 * Math.sin(time * 31) + 0.18 * Math.sin(time * 47 + 1.3) + 0.1 * Math.sin(time * 13.7);
  }
  return Shapes[t](phase);
}

// ---------- Modelo ----------
class ImpellaModel {
  constructor() {
    this.P = 8; this.auto = false;
    this.menu = null; this.page = 'main';
    this.muteUntil = 0; this.battery = 100; this.onBattery = false;
    this.conc = { label: 'Heparina 50 UI/mL', ui: 50, type: 'hep' };
    this.purgeHist = []; this.time = 0;
    this.overlay = null; // guía de recolocación, etc.
    this.proc = null; // procedimiento guiado (cambio de bolsa de purga)
    this.purgeOverride = null; this.purgeSlowUntil = 0; this.purgeFlowHiddenUntil = 0; this.purgeVol = null;
    this.lvAdj = 0; // ajuste de la señal de VI (mmHg)
    this.setScenario(SCENARIOS[0]);
  }
  setScenario(s, keepP) {
    this.scen = s;
    if (!keepP) { this.P = s.refP; this.auto = false; }
    this.startP = this.effP();
    this.alarm = s.alarm;
    this.onBattery = !!s.battery;
    if (s.battery) this.battery = 71;
    this.purgeNow = { f: s.purge.f, p: s.purge.p };
    this.menu = null; this.overlay = null; this.proc = null; this.lvAdj = 0;
    this.purgeOverride = null; this.purgeSlowUntil = 0; this.purgeFlowHiddenUntil = 0; this.purgeVol = null;
    this.purgeHist = []; this._ph = 0; for (let i = 0; i < 228; i++) this.purgeHist.push(this.trendPt(s.purge.f, s.purge.p));
    this._norm();
  }
  effP() { return this.auto ? 9 : this.P; }
  _norm() {
    // rango de la diferencia Ao–VI para normalizar la corriente del motor
    const s = this.scen; let mn = 1e9, mx = -1e9;
    for (let i = 0; i < 200; i++) {
      const ph = i / 200; const d = this._ao(ph, 0) - (s.lv ? this._lv(ph, 0) : 0);
      mn = Math.min(mn, d); mx = Math.max(mx, d);
    }
    this.dmin = mn; this.dmax = mx;
  }
  params() {
    const s = this.scen, P = this.effP();
    const dP = P - s.refP;
    const normalLike = !s.alarm || s.normalLike || s.id.startsWith('purge') || s.id === 'battery';
    let ao = { ...s.ao }, lv = s.lv ? { ...s.lv } : null;
    if (normalLike && s.ao.t === 'art') {
      ao.s += dP * 0.8; ao.d += dP * 1.6;
      if (lv) { lv.s -= dP * 1.4; }
      if (P <= 1) { ao.d -= 6; ao.s -= 4; }
    }
    return { ao, lv };
  }
  _ao(ph, time) { const a = this.params().ao; return a.d + (a.s - a.d) * shapeVal(a.t, ph, time); }
  _lv(ph, time) { const l = this.params().lv; return l.d + (l.s - l.d) * shapeVal(l.t, ph, time); }
  sample(time) {
    const s = this.scen;
    const hrv = 1 + 0.015 * Math.sin(time * 0.7);
    const ph = ((time * s.hr * hrv) / 60) % 1;
    const ao = this._ao(ph, time);
    const lv = s.lv ? this._lv(ph, time) : null;
    const m = this.mcRange();
    let n;
    if (s.mc.flat || !s.lv) n = 0.5 + 0.5 * Math.sin(2 * Math.PI * ph);
    else n = ((ao - lv) - this.dmin) / Math.max(1, this.dmax - this.dmin);
    const mc = m.min + (m.max - m.min) * n + Math.sin(time * 9) * 3;
    return { ao, lv: lv == null || this.effP() < 4 ? null : lv + this.lvOff(), mc }; // la curva de VI solo se muestra con P-4 o más
  }
  lvOff() { return (this.scen.lvBias || 0) + this.lvAdj; }
  mcRange() {
    const s = this.scen, P = this.effP();
    const f = (250 + 65 * P) / (250 + 65 * s.refP);
    return { max: s.mc.max * f, min: s.mc.min * f };
  }
  flowRef(P) { const r = P_TABLE[P]; return (r.lo + r.hi) / 2; }
  numbers(time) {
    const s = this.scen, P = this.effP();
    const { ao, lv } = this.params();
    const mean = (o) => Math.round(o.d + (o.s - o.d) / 3);
    const ratio = P === 0 ? 0 : this.flowRef(P) / this.flowRef(s.refP);
    const jitter = Math.sin(time * 0.9) * 0.05 + Math.sin(time * 2.3) * 0.03;
    let flow, fmax, fmin;
    if (!s.alarm || s.normalLike || s.id.startsWith('purge') || s.id === 'battery') {
      const r = P_TABLE[P];
      flow = P === 0 ? 0 : Math.max(0, (r.lo + r.hi) / 2 + jitter);
      fmax = P === 0 ? 0 : r.hi + 0.2; fmin = P === 0 ? 0 : Math.max(0, r.lo - 0.1);
      if (this.auto) { flow = 3.6 + jitter; fmax = 4.3; fmin = 3.2; }
      if ((s.id === 'lowpulse' || s.fixFlow) && P === s.refP) { flow = s.flow + jitter; fmax = s.fmax; fmin = s.fmin; }
    } else {
      const sj = s.cat === 'Succión' ? Math.sin(time * 1.7) * 0.35 : jitter;
      flow = Math.max(0, s.flow * ratio + sj); fmax = s.fmax * ratio; fmin = s.fmin * ratio;
    }
    const m = this.mcRange();
    const aoMean = s.aoMean && P === s.refP ? s.aoMean : mean(ao);
    let co = null, cpo = null;
    if (s.co != null) {
      co = s.co + (flow - (s.flow || 3.3)) * 0.35;
      cpo = (aoMean * co) / 451;
    }
    const lvedp = lv && s.co != null ? Math.max(4, Math.round(lv.d + 9 - (P - 4) * 0.4)) : null;
    return {
      ao: { s: Math.round(ao.s), d: Math.round(ao.d), m: aoMean },
      lv: lv && P >= 4 ? { s: Math.round(lv.s + this.lvOff()), d: Math.round(lv.d + this.lvOff()) } : null,
      mc: { max: Math.round(m.max), min: Math.round(m.min), m: s.mcMean && P === s.refP ? s.mcMean : Math.round((m.max + m.min) / 2) },
      flow, fmax, fmin, co, cpo, lvedp,
      purge: this.purgeNow,
    };
  }
  tick(dt, time) {
    this.time = time;
    // purga: aproximación suave al objetivo
    const tgt = this.purgeOverride || this.scen.purge;
    const k = (this.purgeSlowUntil && time < this.purgeSlowUntil) ? 0.09 : 0.8;
    this.purgeNow.f += (tgt.f - this.purgeNow.f) * Math.min(1, dt * k);
    this.purgeNow.p += (tgt.p - this.purgeNow.p) * Math.min(1, dt * k);
    if (this.onBattery) this.battery = Math.max(5, this.battery - dt * 0.05);
    else if (this.battery < 100) this.battery = Math.min(100, this.battery + dt * 0.4);
    // tendencia de 12 h comprimida: un punto cada 2 s de simulación
    // (durante el transitorio tras el cambio de bolsa no se muestrea: el patrón ya se ha insertado)
    const inTransient = this.purgeSlowUntil && time < this.purgeSlowUntil;
    if (!this._lastHist || time - this._lastHist > 2) {
      this._lastHist = time;
      if (!inTransient) this.pushTrend(this.trendPt(this.purgeNow.f, this.purgeNow.p));
    }
  }
  trendPt(f, p) {
    this._ph = (this._ph || 0) + 1;
    const saw = ((this._ph * 7) % 5) / 4 - 0.5; // dientes de sierra del controlador de presión
    return { f: Math.max(0, f + (Math.random() - 0.5) * 0.35 + (Math.random() < 0.04 ? -0.6 : 0)), p: Math.max(0, p + saw * 110 + (Math.random() - 0.5) * 40 + (Math.random() < 0.03 ? 90 : 0)) };
  }
  pushTrend(pt) { this.purgeHist.push(pt); while (this.purgeHist.length > 240) this.purgeHist.shift(); }
  // tras un cambio de bolsa: bolo al reservorio → pico de presión y caída breve del flujo medido
  bagChangeEvent() {
    const f = this.scen.purge.f, p = this.scen.purge.p;
    const ev = [[f, p], [0.2, p * 0.95], [f * 0.55, p * 2.15], [0.4, p * 1.7], [f * 1.25, p * 1.25], [f * 1.12, p * 1.08], [f * 1.04, p]];
    ev.forEach(([ff, pp]) => this.pushTrend({ f: ff, p: pp }));
    this.purgeNow.p = Math.max(950, p * 1.9); this.purgeNow.f = f * 0.3;
    this.purgeSlowUntil = this.time + 26; this.purgeFlowHiddenUntil = this.time + 12;
  }
  muted() { return performance.now() < this.muteUntil; }
  pLabel() { return this.auto ? 'AUTO' : 'P-' + this.P; }
}

// ---------- Renderizador ----------
const SW = 760, SH = 500;
// pantallas del cambio de bolsa: escala y origen para que sus etiquetas queden junto a MUTE, FLOW, DISPLAY y PURGE
const PROC_K = 1.232, PROC_X = 128, PROC_Y = 45;
const POS_OK_IMG = new Image(); POS_OK_IMG.src = 'assets/pantalla-posicion-ok.png';
const WX0 = 6, WX1 = 488, NW = WX1 - WX0;

class ImpellaScreen {
  constructor(canvas, model, opts = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.m = model;
    { const c = this.ctx, f = c.fillText.bind(c); c.fillText = (t, ...a) => f(scrT(t), ...a); }
    this.opts = Object.assign({ showBanner: true, showSoft: true, live: true }, opts);
    this.bufAo = new Float32Array(NW).fill(NaN);
    this.bufLv = new Float32Array(NW).fill(NaN);
    this.bufMc = new Float32Array(NW).fill(NaN);
    this.cursor = 0; this.acc = 0; this.simT = 0; this.fan = 0;
    this.resize();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => this.resize()).observe(canvas);
  }
  resize() {
    const r = this.c.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(200, r.width || SW);
    this.c.width = Math.round(w * dpr); this.c.height = Math.round(w * SH / SW * dpr);
    this.scale = this.c.width / SW;
  }
  prefill() {
    // rellena todo el barrido (para vistas estáticas)
    const dtc = 10 / NW;
    for (let i = 0; i < NW; i++) {
      const v = this.m.sample(this.simT + i * dtc);
      this.bufAo[i] = v.ao; this.bufLv[i] = v.lv == null ? NaN : v.lv; this.bufMc[i] = v.mc;
    }
    this.simT += 10; this.cursor = NW - 1;
  }
  clearBuffers() { this.bufAo.fill(NaN); this.bufLv.fill(NaN); this.bufMc.fill(NaN); }
  step(dt) {
    const dtc = 10 / NW; this.acc += dt;
    while (this.acc >= dtc) {
      this.acc -= dtc; this.simT += dtc;
      const v = this.m.sample(this.simT);
      this.cursor = (this.cursor + 1) % NW;
      this.bufAo[this.cursor] = v.ao; this.bufLv[this.cursor] = v.lv == null ? NaN : v.lv; this.bufMc[this.cursor] = v.mc;
      for (let g = 1; g <= 6; g++) { const k = (this.cursor + g) % NW; this.bufAo[k] = NaN; this.bufLv[k] = NaN; this.bufMc[k] = NaN; }
    }
    this.fan += dt * (this.m.effP() * 1.4);
  }
  draw() {
    const x = this.ctx, m = this.m, s = m.scen;
    x.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    x.fillStyle = '#000'; x.fillRect(0, 0, SW, SH);
    const N = m.numbers(this.simT);
    this.drawStatus(x);
    if (m.proc && m.proc.draw) { m.proc.draw(x, this, N); this.drawSoft(x); if (m.overlay) this.drawOverlay(x); return; }
    if (m.proc) this.drawProc(x);
    else if (m.page === 'main') {
      if (this.opts.showBanner && m.alarm) this.drawBanner(x);
      this.drawPlacement(x, N); this.drawMotor(x, N);
    } else if (m.page === 'position') this.drawPositionPage(x);
    else if (m.page === 'purge') this.drawPurgePage(x, N);
    else if (m.page === 'smart') this.drawSmartPage(x, N);
    this.drawBottom(x, N);
    if (this.opts.showSoft && !m.proc) this.drawSoft(x);
    if (m.menu && !m.proc) this.drawMenu(x);
    if (m.overlay) this.drawOverlay(x);
  }
  drawStatus(x) {
    const m = this.m;
    x.font = '600 11px Arial, sans-serif'; x.fillStyle = '#e8e8e8'; x.textBaseline = 'middle';
    x.textAlign = 'left'; x.fillText('Impella CP With SmartAssist   SN: SIM-0001', 6, 10);
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    x.textAlign = 'center';
    x.fillText(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`, 380, 10);
    x.textAlign = 'right';
    x.fillText(`AIC SN: SIM   V8.5   ${Math.round(m.battery)}%`, 712, 10);
    // batería
    const bx = 718, by = 4;
    x.strokeStyle = '#ddd'; x.lineWidth = 1; x.strokeRect(bx, by, 22, 12); x.fillStyle = '#ddd'; x.fillRect(bx + 22, by + 4, 2, 4);
    x.fillStyle = m.battery < 25 ? '#f2d21b' : '#3ccf4e'; x.fillRect(bx + 2, by + 2, 18 * m.battery / 100, 8);
    if (!m.onBattery) { x.fillStyle = '#3ccf4e'; x.beginPath(); x.moveTo(746, 4); x.lineTo(752, 4); x.lineTo(750, 9); x.lineTo(754, 9); x.lineTo(747, 17); x.lineTo(748, 11); x.lineTo(744, 11); x.closePath(); x.fill(); }
    if (m.muted()) { x.fillStyle = '#f2d21b'; x.textAlign = 'left'; x.fillText('ALARM MUTED', 240, 10); }
  }
  drawBanner(x) {
    const a = this.m.alarm, blink = a.lv === 'red' && Math.floor(this.simT * 2) % 2 === 0;
    const col = a.lv === 'red' ? (blink ? '#ff2a1f' : '#c81810') : a.lv === 'yellow' ? '#f2d21b' : '#f4f4f4';
    x.fillStyle = col; this.rr(x, 6, 26, 142, 54, 4); x.fill();
    x.fillStyle = a.lv === 'red' ? '#2a0000' : '#111'; x.font = '700 14px Arial, sans-serif'; x.textAlign = 'center';
    const tl = a.title.split('\n'); tl.forEach((t, i) => x.fillText(t, 77, 53 + (i - (tl.length - 1) / 2) * 17));
    if (this.opts.bannerTitleOnly) return;
    x.fillStyle = '#fff'; this.rr(x, 152, 22, 500, 62, 6); x.fill();
    x.fillStyle = '#111'; x.font = '600 12.5px Arial, sans-serif'; x.textAlign = 'left';
    a.lines.forEach((l, i) => x.fillText(l, 160, 34 + i * 16));
  }
  yMap(v, lo, hi, top, bot) { return bot - ((v - lo) / (hi - lo)) * (bot - top); }
  drawPlacement(x, N) {
    const s = this.m.scen, [lo, hi] = s.scale || [-20, 160];
    const top = 132, bot = 250;
    x.strokeStyle = '#a3141a'; x.lineWidth = 1.5; this.rr(x, 2, 118, 486, 146, 6); x.stroke();
    this.rr(x, 492, 118, 164, 146, 6); x.stroke();
    x.strokeStyle = '#b3141a'; x.lineWidth = 1.2;
    x.beginPath(); x.moveTo(WX0, top); x.lineTo(WX1, top); x.moveTo(WX0, bot); x.lineTo(WX1, bot); x.stroke();
    x.fillStyle = '#ff5b52'; x.font = '11px Arial, sans-serif'; x.textAlign = 'left';
    x.fillText(String(hi), 10, top - 7); x.fillText(String(lo), 10, bot + 8);
    this.trace(x, this.bufLv, lo, hi, top, bot, '#d8d8d8', 1.6);
    this.trace(x, this.bufAo, lo, hi, top, bot, '#e2242a', 1.8);
    this.cursorLine(x, 120, 262);
    // números
    x.textAlign = 'right'; x.fillStyle = '#e2242a'; x.font = '700 13px Arial, sans-serif';
    x.fillText('Placement Signals', 650, 134);
    x.font = '10px Arial, sans-serif'; x.fillText('(mmHg)', 650, 152);
    x.textAlign = 'left'; x.font = '700 11px Arial, sans-serif'; x.fillText('Ao', 500, 152);
    x.textAlign = 'center'; x.font = '700 24px Arial, sans-serif';
    x.fillText(`${N.ao.s}/${N.ao.d}`, 574, 178);
    x.font = '16px Arial, sans-serif'; x.fillText(`(${N.ao.m})`, 574, 200);
    x.fillStyle = '#e8e8e8'; x.textAlign = 'left'; x.font = '700 11px Arial, sans-serif';
    x.fillText('LV', 500, 220); x.textAlign = 'right'; x.font = '10px Arial, sans-serif'; x.fillText('(mmHg)', 650, 220);
    x.textAlign = 'center'; x.font = '700 22px Arial, sans-serif';
    x.fillText(N.lv ? `${N.lv.s}/${N.lv.d}` : '--', 590, 244);
    x.fillStyle = '#e2242a'; x.font = '700 10px Arial, sans-serif'; x.textAlign = 'left'; x.fillText('10 sec.', 498, 258);
  }
  drawMotor(x, N) {
    const s = this.m.scen, [lo, hi] = s.mc.scale; const top = 284, bot = 392;
    x.strokeStyle = '#167a3c'; x.lineWidth = 1.5; this.rr(x, 2, 268, 486, 138, 6); x.stroke(); this.rr(x, 492, 268, 164, 138, 6); x.stroke();
    x.strokeStyle = '#1c9a4a'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(WX0, top); x.lineTo(WX1, top); x.moveTo(WX0, bot); x.lineTo(WX1, bot); x.stroke();
    x.fillStyle = '#3ccf6e'; x.font = '11px Arial, sans-serif'; x.textAlign = 'left';
    x.fillText(String(hi), 10, top - 7); x.fillText(String(lo), 10, bot + 8);
    this.trace(x, this.bufMc, lo, hi, top, bot, '#2fd16a', 1.6);
    this.cursorLine(x, 270, 404);
    x.textAlign = 'right'; x.fillStyle = '#2fd16a'; x.font = '700 13px Arial, sans-serif'; x.fillText('Motor Current', 650, 285);
    x.font = '10px Arial, sans-serif'; x.fillText('(mA)', 650, 302);
    x.textAlign = 'center'; x.font = '700 24px Arial, sans-serif'; x.fillText(`${N.mc.max}/${N.mc.min}`, 574, 332);
    x.font = '16px Arial, sans-serif'; x.fillText(`(${N.mc.m})`, 574, 356);
    x.font = '700 10px Arial, sans-serif'; x.textAlign = 'left'; x.fillText('10 sec.', 498, 398);
  }
  trace(x, buf, lo, hi, top, bot, col, lw) {
    x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = 'round'; x.beginPath();
    let pen = false;
    for (let i = 0; i < NW; i++) {
      const v = buf[i];
      if (Number.isNaN(v)) { pen = false; continue; }
      const cv = Math.max(lo - 2, Math.min(hi + 2, v));
      const y = this.yMap(cv, lo, hi, (top), (bot));
      if (!pen) { x.moveTo(WX0 + i, y); pen = true; } else x.lineTo(WX0 + i, y);
    }
    x.stroke();
  }
  cursorLine(x, y0, y1) {
    x.strokeStyle = '#f0f0f0'; x.lineWidth = 1; x.beginPath();
    const cx = WX0 + ((this.cursor + 3) % NW); x.moveTo(cx, y0); x.lineTo(cx, y1); x.stroke();
  }
  drawBottom(x, N) {
    const m = this.m, alarm = !!m.alarm && !m.scen.id.startsWith('purge') && m.scen.id !== 'battery';
    x.strokeStyle = '#ccc'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, 410); x.lineTo(656, 410);
    x.moveTo(200, 412); x.lineTo(200, 498); x.moveTo(432, 412); x.lineTo(432, 498); x.stroke();
    x.fillStyle = '#f0f0f0'; x.textAlign = 'left'; x.font = '700 13px Arial, sans-serif'; x.fillText('Impella Flow', 8, 424);
    x.font = '700 13px Arial, sans-serif'; x.fillText(N.fmax.toFixed(1), 8, 452); x.font = '10px Arial, sans-serif'; x.fillText('Max', 34, 453);
    x.fillRect(8, 460, 50, 1);
    x.font = '700 13px Arial, sans-serif'; x.fillText(N.fmin.toFixed(1), 8, 474); x.font = '10px Arial, sans-serif'; x.fillText('Min', 34, 475);
    x.fillStyle = alarm ? '#f2e21b' : '#fff'; x.font = '700 40px Arial, sans-serif'; x.textAlign = 'center';
    x.fillText(N.flow.toFixed(1), 104, 466);
    x.fillStyle = '#f0f0f0'; x.font = '12px Arial, sans-serif'; x.fillText('L/min', 166, 470);
    // ventilador
    const fx = 160, fy = 432, r = 11; x.save(); x.translate(fx, fy); x.rotate(this.fan);
    x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#111'; for (let q = 0; q < 2; q++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r - 1, q * Math.PI, q * Math.PI + Math.PI / 2); x.closePath(); x.fill(); }
    x.restore();
    // purga
    const pf = N.purge.f, pp = N.purge.p;
    const pAlarm = pp > 1100 || pp < 300 || pf < 2 || pf >= 29.5;
    x.textAlign = 'left'; x.fillStyle = '#f0f0f0'; x.font = '700 12px Arial, sans-serif'; x.fillText('Purge System', 210, 424);
    const seg = Math.floor(this.simT * 1.5) % 6;
    for (let i = 0; i < 6; i++) { x.strokeStyle = '#ddd'; x.strokeRect(212 + i * 34, 436, 32, 9); x.fillStyle = (i === seg || i === (seg + 3) % 6) ? '#bbb' : '#555'; x.fillRect(213 + i * 34, 437, 30, 7); }
    x.fillStyle = '#f0f0f0'; x.font = '600 12px Arial, sans-serif';
    x.fillText('Purge Flow:', 210, 466); x.fillText('Purge Pressure:', 210, 488);
    x.fillStyle = pAlarm ? '#f2e21b' : '#f0f0f0'; x.textAlign = 'right';
    const hid = m.purgeFlowHiddenUntil && m.time < m.purgeFlowHiddenUntil;
    x.fillText(hid ? '--  ml/hr' : `${pf.toFixed(1)}  ml/hr`, 424, 466); x.fillText(`${Math.round(pp)}  mmHg`, 424, 488);
    if (m.purgeSlowUntil && m.time < m.purgeSlowUntil && this.opts.showSoft && !m.proc) {
      const a = 0.45 + 0.45 * Math.sin(performance.now() / 300);
      x.strokeStyle = `rgba(242,194,27,${a})`; x.lineWidth = 2; x.setLineDash([5, 4]); x.strokeRect(204, 413, 226, 84); x.setLineDash([]);
    }
    // GC
    x.textAlign = 'left'; x.fillStyle = '#f0f0f0'; x.font = '600 12px Arial, sans-serif';
    x.fillText('Cardiac Output:', 442, 436); x.fillText('Cardiac Power Output:', 442, 476);
    x.font = '700 22px Arial, sans-serif'; x.textAlign = 'right';
    x.fillText(N.co != null ? N.co.toFixed(1) : '--', 612, 440); x.fillText(N.cpo != null ? N.cpo.toFixed(1) : '--', 612, 480);
    x.font = '11px Arial, sans-serif'; x.textAlign = 'left'; x.fillText('L/Min', 618, 440); x.fillText('Watts', 618, 480);
  }
  drawSoft(x) {
    const m = this.m; x.fillStyle = '#f0f0f0'; x.font = '700 12.5px Arial, sans-serif'; x.textAlign = 'right';
    const lab = (lines, y) => { lines.forEach((l, i) => x.fillText(l, 744, y + i * 16 - (lines.length - 1) * 8)); this.tri(x, 750, y); };
    lab(tr(['SILENCIAR', 'ALARMA'], ['MUTE', 'ALARM']), 82);
    if (m.proc) {
      const v = m.proc.view(), Y = { flow: 160, display: 250, purge: 326, menu: 420 };
      Object.entries(v.soft || {}).forEach(([k, t]) => { if (!t) return; x.fillStyle = '#5aa9e6'; this.rr(x, 668, Y[k] - 13, 70, 26, 4); x.fill(); x.fillStyle = '#fff'; let fs = 12.5; x.font = `700 ${fs}px Arial, sans-serif`; while (x.measureText(t).width > 64 && fs > 9) { fs -= 0.5; x.font = `700 ${fs}px Arial, sans-serif`; } x.textAlign = 'center'; x.fillText(t, 703, Y[k] + 1); x.textAlign = 'right'; this.tri(x, 750, Y[k]); });
      return;
    }
    lab(tr(['CONTROL', 'DE FLUJO'], ['FLOW', 'CONTROL']), 160); lab([tr('MOSTRAR', 'DISPLAY')], 250); lab(tr(['MENÚ DE', 'PURGA'], ['PURGE', 'MENU']), 326); lab([tr('MENÚ', 'MENU')], 420);
    x.fillStyle = '#fff'; x.fillRect(664, 186, 92, 32); x.fillStyle = '#000'; x.font = '700 15px Arial, sans-serif'; x.textAlign = 'center';
    x.fillText(m.pLabel(), 710, 203);
  }
  tri(x, cx, cy) { x.beginPath(); x.moveTo(cx, cy - 8); x.lineTo(cx + 7, cy); x.lineTo(cx, cy + 8); x.closePath(); x.fill(); }
  drawMenu(x) {
    const mn = this.m.menu; const n = mn.items.length;
    const h = 60 + n * 28, y0 = Math.max(100, 262 - h / 2), x0 = 150, w = 360;
    x.fillStyle = 'rgba(10,14,22,0.97)'; this.rr(x, x0, y0, w, h, 6); x.fill();
    x.strokeStyle = '#9fb3c8'; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = '#fff'; x.font = '700 14px Arial, sans-serif'; x.textAlign = 'left'; x.fillText(mn.title, x0 + 14, y0 + 22);
    mn.items.forEach((it, i) => {
      const y = y0 + 40 + i * 28;
      if (i === mn.idx) { x.fillStyle = '#e8edf2'; x.fillRect(x0 + 8, y, w - 16, 24); x.fillStyle = '#000'; } else x.fillStyle = '#e0e0e0';
      x.font = (it.current ? '700 ' : '') + '13px Arial, sans-serif'; x.fillText(it.label + (it.current ? tr('   ◀ actual', '   ◀ current') : ''), x0 + 18, y + 13);
    });
    x.fillStyle = '#8aa'; x.font = '10.5px Arial, sans-serif'; x.fillText(tr('Gire la rueda para elegir · Pulse la rueda para confirmar', 'Turn the knob to select · Press the knob to confirm'), x0 + 14, y0 + h - 10);
  }
  drawOverlay(x) {
    const o = this.m.overlay; const x0 = 70, y0 = 110, w = 520, h = 40 + o.lines.length * 20 + 24;
    x.fillStyle = 'rgba(8,12,20,0.97)'; this.rr(x, x0, y0, w, h, 6); x.fill(); x.strokeStyle = '#5aa9e6'; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = '#fff'; x.font = '700 14px Arial, sans-serif'; x.textAlign = 'left'; x.fillText(o.title, x0 + 14, y0 + 22);
    x.font = '12.5px Arial, sans-serif'; o.lines.forEach((l, i) => x.fillText(l, x0 + 14, y0 + 46 + i * 20));
    x.fillStyle = '#8aa'; x.font = '10.5px Arial, sans-serif'; x.fillText(tr('Pulse la rueda para cerrar', 'Press the knob to close'), x0 + 14, y0 + h - 10);
  }
  drawPositionPage(x) {
    const m = this.m, a = m.alarm, posAlarm = a && /Position|Outflow|Suction/.test(a.title);
    if (!posAlarm && POS_OK_IMG.complete && POS_OK_IMG.naturalWidth) {
      const H = 380, W = H * POS_OK_IMG.naturalWidth / POS_OK_IMG.naturalHeight, w = Math.min(W, 654), h = w / W * H;
      x.drawImage(POS_OK_IMG, 2 + (654 - w) / 2, 26 + (380 - h) / 2, w, h); return;
    }
    x.textAlign = 'center'; x.font = '700 28px Arial, sans-serif';
    x.fillStyle = posAlarm ? (a.lv === 'red' ? '#ff3b30' : '#f2d21b') : '#3ccf6e';
    x.fillText(posAlarm ? a.title.replace('\n', ' ') : 'Impella Position OK', 200, 250);
    // corazón esquemático
    x.save(); x.translate(470, 250);
    x.fillStyle = '#7a1414'; x.beginPath(); x.ellipse(0, 30, 70, 95, -0.35, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#b52323'; x.beginPath(); x.ellipse(-8, 40, 48, 70, -0.35, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#d04545'; x.lineWidth = 18; x.beginPath(); x.moveTo(-10, -50); x.bezierCurveTo(-20, -120, 70, -130, 80, -60); x.stroke();
    const anat = m.scen.anat;
    const tip = anat === 'deep' || anat === 'wall' ? [28, 95] : anat === 'aorta' ? [-8, -50] : [12, 60];
    x.strokeStyle = '#ddd'; x.lineWidth = 4; x.beginPath(); x.moveTo(80, -60); x.bezierCurveTo(60, -125, -25, -110, -5, -40); x.lineTo(tip[0], tip[1]); x.stroke();
    x.restore();
  }
  drawProc(x) {
    const v = this.m.proc.view(), K = PROC_K;
    x.fillStyle = 'rgb(225,224,227)'; x.fillRect(0, 20, SW, 388);
    if (v.img && v.img.complete && v.img.naturalWidth) x.drawImage(v.img, PROC_X, PROC_Y, v.img.naturalWidth * K, v.img.naturalHeight * K);
    x.save(); x.translate(PROC_X, PROC_Y); x.scale(K, K);
    const blue = 'rgb(51,72,165)';
    if ((v.phase === 'primeImpella' || v.phase === 'primePurge')) {
      const y0 = v.phase === 'primeImpella' ? 128 : 129, h = v.phase === 'primeImpella' ? 27 : 27;
      x.fillStyle = 'rgb(225,224,227)'; x.fillRect(131, y0, 256, h);
      x.fillStyle = blue; x.fillRect(131, y0, 256 * Math.min(1, v.prog), h);
    }
    if (v.phase === 'confirm') {
      x.fillStyle = 'rgb(222,222,224)'; x.fillRect(304, 200, 92, 40);
      x.fillStyle = '#3a3a3a'; x.font = '17px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(String(v.hep) + ' IU/ml', 350, 220);
    }
    if (v.phase === 'edit') {
      x.fillStyle = 'rgb(221,221,223)'; x.fillRect(302, 12, 110, 227);
      x.font = '16px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      v.hepList.forEach((h, i) => {
        const cy = 22 + i * 25.6;
        if (i === v.sel) { x.fillStyle = 'rgb(145,143,222)'; x.fillRect(303, cy - 12, 108, 24); }
        x.fillStyle = '#2a2a2a'; x.fillText(String(h) + ' IU/ml', 357, cy + 1);
      });
      x.strokeStyle = blue; x.lineWidth = 1.5; x.strokeRect(303, cy0(v.sel) - 12, 108, 24);
    }
    if (v.phase === 'disconnect' || v.phase === 'connect' || v.ring) {
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 260), R = v.ring || { x: 287, y: 140, rx: 52, ry: 34 };
      x.strokeStyle = `rgba(242,194,27,${0.45 + 0.5 * pulse})`; x.lineWidth = 3; x.setLineDash([6, 4]);
      x.beginPath(); x.ellipse(R.x, R.y, R.rx, R.ry, 0, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
    }
    if (v.bar) {
      // barra de progreso de «De-Airing Purge System» sobre la imagen real
      const B = v.bar, r = B.h / 2;
      x.fillStyle = 'rgb(226,224,227)'; this.rr(x, B.x, B.y, B.w, B.h, r); x.fill();
      const w = Math.max(B.h, B.w * Math.min(1, v.prog));
      x.fillStyle = 'rgb(51,62,203)'; this.rr(x, B.x, B.y, w, B.h, r); x.fill();
    }
    x.restore();
    // columna izquierda: ayuda y cronómetro del luer
    x.textAlign = 'left'; x.textBaseline = 'top';
    const wrap = (t, X, Y, W, lh) => { const w = t.split(' '); let line = '', y = Y; w.forEach(word => { const tt = line ? line + ' ' + word : word; if (x.measureText(tt).width > W && line) { x.fillText(line, X, y); line = word; y += lh; } else line = tt; }); if (line) x.fillText(line, X, y); return y + lh; };
    x.fillStyle = 'rgb(51,72,165)'; x.font = '700 11px Arial, sans-serif'; x.fillText(tr('SIMULACIÓN', 'SIMULATION'), 10, 52);
    x.fillStyle = '#333'; x.font = '12px Arial, sans-serif'; let y = wrap(v.hint || '', 10, 70, 110, 15);
    if (v.timer != null) {
      const t = Math.max(0, v.timer), late = t > 90; y = Math.max(y + 8, 250);
      x.fillStyle = late ? '#d93025' : '#f2c21b'; this.rr(x, 8, y, 114, 50, 5); x.fill();
      x.fillStyle = '#111'; x.font = '700 10px Arial, sans-serif'; x.textAlign = 'center'; x.fillText(tr('Luer desconectado', 'Luer disconnected'), 65, y + 7);
      x.font = '700 18px Arial, sans-serif'; x.fillText(`${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')} / 1:30`, 65, y + 23);
      x.textAlign = 'left';
    }
    if (v.flash && performance.now() - v.flash < 900) { x.strokeStyle = '#d93025'; x.lineWidth = 4; x.strokeRect(3, 23, 754, 383); }
    x.textBaseline = 'middle';
    function cy0(i) { return 22 + i * 25.6; }
  }
  drawPurgePage(x, N) {
    const m = this.m, C = '#a9dcf2', H = m.purgeHist, n = 240;
    const hid = m.purgeFlowHiddenUntil && m.time < m.purgeFlowHiddenUntil;
    const panel = (top, bot, key, hi, lab, unit, val) => {
      x.strokeStyle = C; x.lineWidth = 1.5;
      this.rr(x, 4, top, 476, bot - top, 8); x.stroke();
      this.rr(x, 486, top, 168, bot - top, 8); x.stroke();
      const y0 = top + 14, y1 = bot - 14;
      x.lineWidth = 1; x.beginPath(); x.moveTo(46, y0); x.lineTo(470, y0); x.moveTo(46, y1); x.lineTo(470, y1); x.stroke();
      x.fillStyle = C; x.font = '13px Arial, sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle';
      x.fillText(String(hi), 42, y0); x.fillText('0', 42, y1);
      x.lineWidth = 1.6; x.beginPath();
      H.forEach((h, i) => { const px = 48 + i * (420 / (n - 1)); const py = this.yMap(Math.min(hi, Math.max(0, h[key])), 0, hi, y0, y1); i ? x.lineTo(px, py) : x.moveTo(px, py); });
      x.stroke();
      x.textAlign = 'right'; x.font = '14px Arial, sans-serif';
      lab.forEach((l, i) => x.fillText(l, 644, top + 18 + i * 18));
      x.font = '700 19px Arial, sans-serif'; x.fillText(val, 644, top + 30 + lab.length * 18);
      x.textAlign = 'left'; x.font = '11px Arial, sans-serif'; x.fillText('12h', 494, bot - 11);
    };
    panel(32, 214, 'f', 20, ['Purge', 'Flow', '(ml/h)'], 'ml/h', hid ? '--' : N.purge.f.toFixed(1));
    panel(222, 392, 'p', 1500, ['Purge', 'Pressure', '(mmHg)'], 'mmHg', String(Math.round(N.purge.p)));
    const hep = m.conc.type === 'hep' ? tr(`${Math.round(N.purge.f * m.conc.ui)} UI/h de heparina`, `Heparin ${Math.round(N.purge.f * m.conc.ui)} IU/h`) : tr('Bicarbonato 25 mEq/L (sin heparina)', 'Bicarbonate 25 mEq/L (no heparin)');
    x.fillStyle = '#9fb3c8'; x.font = '11px Arial, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
    x.fillText(`${tr(m.conc.label, m.conc.en || m.conc.label)} · ${hep}` + (m.purgeVol != null ? ` · ${tr('Vol. restante', 'Remaining')}: ${Math.round(m.purgeVol)} mL` : ''), 8, 402);
  }
  drawSmartPage(x, N) {
    x.strokeStyle = '#666'; x.lineWidth = 1; this.rr(x, 2, 30, 654, 376, 6); x.stroke();
    x.fillStyle = '#fff'; x.font = '700 15px Arial, sans-serif'; x.textAlign = 'left'; x.fillText('SmartAssist', 16, 52);
    const box = (bx, by, lab, val, unit, col) => {
      x.strokeStyle = '#444'; this.rr(x, bx, by, 300, 150, 6); x.stroke();
      x.fillStyle = '#bbb'; x.font = '600 13px Arial, sans-serif'; x.textAlign = 'left'; x.fillText(lab, bx + 14, by + 24);
      x.fillStyle = col; x.font = '700 52px Arial, sans-serif'; x.textAlign = 'center'; x.fillText(val, bx + 150, by + 90);
      x.fillStyle = '#bbb'; x.font = '13px Arial, sans-serif'; x.fillText(unit, bx + 150, by + 128);
    };
    box(16, 70, 'Impella Flow', N.flow.toFixed(1), 'L/min', '#fff');
    box(340, 70, 'Cardiac Output', N.co != null ? N.co.toFixed(1) : '--', 'L/min', '#fff');
    box(16, 236, 'Cardiac Power Output', N.cpo != null ? N.cpo.toFixed(2) : '--', 'W', '#7fd3ff');
    box(340, 236, 'LVEDP (estimada)', N.lvedp != null ? String(N.lvedp) : '--', 'mmHg', '#f2d21b');
  }
  rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
}

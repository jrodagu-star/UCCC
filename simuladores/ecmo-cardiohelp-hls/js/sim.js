/* Modelo y pantalla docente del Cardiohelp. No reproduce la interfaz del fabricante. */
class EcmoModel {
  constructor() {
    this.mode = 'va';
    this.ctrl = 'rpm';
    this.resetFrom(SCENARIOS[0]);
  }
  resetFrom(s) {
    this.s = s;
    this.mode = s.mode;
    this.rpm = s.rpm;
    this.flow = s.flow;
    this.pven = s.pven;
    this.pint = s.pint;
    this.part = s.part;
    this.dp = s.dp;
    this.svo2 = s.svo2;
    this.hb = s.hb;
    this.hct = s.hct;
    this.tven = s.tven;
    this.tart = s.tart;
    this.fdo2 = s.fdo2;
    this.sweep = s.sweep;
    this.map = s.map;
    this.pulse = s.pulse;
    this.spo2 = s.spo2;
    this.spo2pre = s.spo2pre || s.spo2;
    this.paco2 = s.paco2 || 40;
    this.lactate = s.lactate;
    this.chatter = !!s.chatter;
    this.pumpStop = !!s.pumpStop;
    this.bubble = !!s.bubble;
    this.retro = !!s.retro;
    this.battery = !!s.battery;
    this.harlequin = !!s.harlequin;
    this.alarm = s.alarm;
    this.t = 0;
    this.clamped = false;
    this.manual = false;
  }
  setRpm(v) {
    if (this.pumpStop && !this.manual) return;
    this.rpm = Math.max(0, Math.min(5000, Math.round(v / 50) * 50));
  }
  tick(dt) {
    this.t += dt;
    if (this.clamped) { this.flow = 0; this.rpm = this.manual ? this.rpm : 0; return; }
    if (this.pumpStop && !this.manual) {
      this.rpm = 0;
      this.flow = this.retro ? -1.2 - 0.15 * Math.sin(this.t * 3) : 0;
      return;
    }
    const wobble = this.chatter ? Math.sin(this.t * 9) * 0.55 : Math.sin(this.t * 2.2) * 0.04;
    const base = this.s.flow;
    const rpmRatio = this.s.rpm ? this.rpm / this.s.rpm : 1;
    this.flow = Math.max(-2, base * rpmRatio + wobble);
    if (this.chatter) this.pven = this.s.pven + Math.sin(this.t * 9) * 18;
    else this.pven = this.s.pven - (this.rpm - this.s.rpm) * 0.02;
    this.dp = Math.max(0, this.s.dp * (0.7 + 0.3 * Math.abs(this.flow) / Math.max(0.5, Math.abs(this.s.flow))));
    this.part = this.s.part + (this.rpm - this.s.rpm) * 0.03;
    this.pint = this.part + this.dp;
  }
}

class EcmoScreen {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.resize();
  }
  resize() {
    const r = this.canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(r.width || 640));
    const h = Math.round(w * 0.62);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }
  draw(m) {
    this.resize();
    const c = this.ctx, w = this.canvas.width, h = this.canvas.height;
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#07141c';
    c.fillRect(0, 0, w, h);
    const alarm = m.alarm;
    c.fillStyle = alarm ? (alarm.level === 'high' ? '#8d1e24' : '#7a5a12') : '#12352f';
    c.fillRect(0, 0, w, 36);
    c.fillStyle = '#f4f7f8';
    c.font = '600 13px Segoe UI, sans-serif';
    c.fillText((m.mode === 'va' ? 'ECMO-VA' : 'ECMO-VV') + '  ·  HLS 7.0  ·  ' + (m.ctrl === 'rpm' ? 'modo rpm' : 'modo LPM'), 12, 23);
    c.textAlign = 'right';
    c.fillText(alarm ? alarm.title : 'Sin alarmas', w - 12, 23);
    c.textAlign = 'left';

    const big = (x, y, label, value, unit, color) => {
      c.fillStyle = '#8aa0ae';
      c.font = '600 12px Segoe UI, sans-serif';
      c.fillText(label, x, y);
      c.fillStyle = color;
      c.font = '700 42px ui-monospace, monospace';
      c.fillText(value, x, y + 46);
      c.fillStyle = '#8aa0ae';
      c.font = '600 13px Segoe UI, sans-serif';
      c.fillText(unit, x, y + 66);
    };
    big(18, 62, 'FLUJO', m.flow.toFixed(1).replace('.', ','), 'L/min', m.flow < 0 ? '#ff6d62' : '#7ddec8');
    big(w * 0.38, 62, 'VELOCIDAD', String(Math.round(m.rpm)), 'rpm', '#f2f6f8');

    const cell = (x, y, label, value, warn) => {
      c.fillStyle = '#10202a';
      c.fillRect(x, y, w * 0.22, 54);
      c.fillStyle = '#8aa0ae';
      c.font = '600 11px Segoe UI, sans-serif';
      c.fillText(label, x + 8, y + 16);
      c.fillStyle = warn ? '#ffb15a' : '#eef4f6';
      c.font = '700 20px ui-monospace, monospace';
      c.fillText(value, x + 8, y + 40);
    };
    const y0 = h - 128;
    cell(12, y0, 'Pven', Math.round(m.pven) + ' mmHg', m.pven < -80);
    cell(12 + w * 0.24, y0, 'Pint', Math.round(m.pint) + ' mmHg', false);
    cell(12 + w * 0.48, y0, 'Part', Math.round(m.part) + ' mmHg', m.part > 300);
    cell(12 + w * 0.72, y0, 'ΔP', Math.round(m.dp) + ' mmHg', m.dp > 50);
    const y1 = h - 66;
    cell(12, y1, 'SvO₂', Math.round(m.svo2) + ' %', m.svo2 < 65);
    cell(12 + w * 0.24, y1, 'Hb / Hct', m.hb.toFixed(1).replace('.', ',') + ' · ' + Math.round(m.hct), false);
    cell(12 + w * 0.48, y1, 'Tven / Tart', m.tven.toFixed(1).replace('.', ',') + ' · ' + m.tart.toFixed(1).replace('.', ','), false);
    cell(12 + w * 0.72, y1, 'FdO₂ / sweep', Math.round(m.fdo2) + ' % · ' + m.sweep.toFixed(1).replace('.', ','), m.fdo2 < 80 || m.sweep < 1.5);
  }
}

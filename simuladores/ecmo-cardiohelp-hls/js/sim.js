/* Modelo docente del Cardiohelp: calcula las lecturas que muestra la consola. */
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
    this.rpm = Math.max(0, Math.min(5000, Math.round(v / 10) * 10));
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
    this.flow = this.rpm ? Math.max(-2, base * rpmRatio + wobble) : 0;
    if (this.chatter) this.pven = this.s.pven + Math.sin(this.t * 9) * 18;
    else this.pven = this.s.pven - (this.rpm - this.s.rpm) * 0.02;
    this.dp = Math.max(0, this.s.dp * (0.7 + 0.3 * Math.abs(this.flow) / Math.max(0.5, Math.abs(this.s.flow))));
    this.part = this.s.part + (this.rpm - this.s.rpm) * 0.03;
    this.pint = this.part + this.dp;
  }
}

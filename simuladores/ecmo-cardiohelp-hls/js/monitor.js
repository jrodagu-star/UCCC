/* Pantalla del monitor del paciente, dibujada sobre su foto con los datos del caso.
   Las curvas son esquemáticas. */
const MonitorPaciente = (() => {
  const W = 636, H = 326, X = 168;
  const VERDE = '#9fdc1f', ROJO = '#ff3b30', CIAN = '#35c7d8', BLANCO = '#f2f4f5';
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

  const campana = (u, centro, alto, ancho) => alto * Math.exp(-(((u - centro) / ancho) ** 2) / 2);
  const ecg = (u) => campana(u, .14, .12, .028) + campana(u, .245, -.14, .009) + campana(u, .27, 1, .011)
    + campana(u, .297, -.26, .011) + campana(u, .54, .27, .055);

  // Pulso arterial: subida sistólica, muesca dícrota y caída.
  const PULSO = [[0, 0], [.16, 1], [.4, .42], [.47, .52], [1, 0]];
  function pulso(u) {
    for (let i = 1; i < PULSO.length; i++) {
      const [u1, v1] = PULSO[i], [u0, v0] = PULSO[i - 1];
      if (u <= u1) return v0 + (v1 - v0) * (1 - Math.cos(Math.PI * (u - u0) / (u1 - u0))) / 2;
    }
    return 0;
  }
  const fase = (t, porMinuto, retraso = 0) => (((t * porMinuto / 60 - retraso) % 1) + 1) % 1;

  function trazo(c, t, ventana, color, altura) {
    const ancho = W - X, cabeza = (t % ventana) / ventana * ancho;
    c.strokeStyle = color;
    c.lineWidth = 2;
    c.beginPath();
    let suelto = true;
    for (let x = 0; x <= ancho; x += 1) {
      if ((x - cabeza + ancho) % ancho < 12) { suelto = true; continue; }
      const y = altura(t - ((cabeza - x + ancho) % ancho) / ancho * ventana);
      if (suelto) c.moveTo(X + x, y); else c.lineTo(X + x, y);
      suelto = false;
    }
    c.stroke();
  }

  function texto(c, valor, x, y, tam, color, peso = 500, alinear = 'left') {
    c.font = `${peso} ${tam}px system-ui, sans-serif`;
    c.fillStyle = color;
    c.textAlign = alinear;
    c.fillText(valor, x, y);
  }

  function dibujar(c, d, t) {
    const sis = Math.round(d.map + d.pulso * 2 / 3), dia = Math.round(d.map - d.pulso / 3);
    const amplitud = Math.max(.1, Math.min(1, d.pulso / 35));
    c.fillStyle = '#000';
    c.fillRect(0, 0, W, H);

    texto(c, `PACIENTE ECMO-${d.modo.toUpperCase()} · Adulto`, 8, 17, 15, BLANCO, 600);
    texto(c, new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), W - 8, 17, 16, BLANCO, 500, 'right');

    texto(c, 'FC', 8, 40, 16, VERDE, 600);
    texto(c, String(d.fc), X - 16, 92, 62, VERDE, 500, 'right');
    texto(c, 'II', X + 4, 36, 13, VERDE);
    texto(c, 'V4', X + 4, 78, 13, VERDE);
    trazo(c, t, 7, VERDE, (s) => 60 - 30 * ecg(fase(s, d.fc)));
    trazo(c, t, 7, VERDE, (s) => 104 - 24 * ecg(fase(s, d.fc)) - 5 * campana(fase(s, d.fc), .42, 1, .07));

    texto(c, 'ART', 8, 128, 16, ROJO, 600);
    texto(c, `${sis}/${dia}`, X - 16, 157, 40, ROJO, 500, 'right');
    texto(c, `(${Math.round(d.map)})`, X - 16, 184, 28, ROJO, 500, 'right');
    trazo(c, t, 7, ROJO, (s) => 188 - (dia + d.pulso * pulso(fase(s, d.fc, .34))) / 130 * 74);

    texto(c, d.satPie === null ? 'SpO₂' : 'SpO₂ mano D', 8, 210, 16, CIAN, 600);
    texto(c, String(Math.round(d.sat)), X - 16, 256, 50, CIAN, 500, 'right');
    if (d.satPie !== null) texto(c, `pie ${Math.round(d.satPie)}`, 8, 250, 17, CIAN);
    trazo(c, t, 7, CIAN, (s) => 254 - 46 * amplitud * pulso(fase(s, d.fc, .46)));

    texto(c, 'FR', 8, 282, 16, BLANCO, 600);
    texto(c, String(d.fr), X - 16, 316, 40, BLANCO, 500, 'right');
    trazo(c, t, 24, BLANCO, (s) => 318 - 44 * pulso(fase(s, d.fr)));
  }

  function pintar(datos) {
    const t = quieto.matches ? 100 : performance.now() / 1000;
    for (const lienzo of document.querySelectorAll('canvas.monitor-vivo')) {
      if (!lienzo.clientWidth) continue;
      const ancho = Math.round(lienzo.clientWidth * window.devicePixelRatio);
      const alto = Math.round(lienzo.clientHeight * window.devicePixelRatio);
      if (lienzo.width !== ancho || lienzo.height !== alto) { lienzo.width = ancho; lienzo.height = alto; }
      const c = lienzo.getContext('2d');
      c.setTransform(ancho / W, 0, 0, alto / H, 0, 0);
      dibujar(c, datos, t);
    }
  }

  return { pintar };
})();

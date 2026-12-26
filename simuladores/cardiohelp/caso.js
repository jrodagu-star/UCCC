// Modo incrustado (?caso): las lecturas las marca el programa de casos clínicos que contiene la consola.
(() => {
  const parametros = new URLSearchParams(location.search);
  if (!parametros.has('caso') || window.parent === window) return;

  // Color del fondo que tapa los guiones o la cifra fija de la foto en cada vista.
  const FONDO = { principal: '#a6c3f6', presiones: '#cbe8f7', menu: '#c4e3f8', tubo: '#c6e2f4', ambulancia: '#c6e2f4' };
  let datos = null;
  let ultimaVista = '';

  const enviar = (tipo, extra) => window.parent.postMessage({ canal: 'cardiohelp', tipo, ...extra }, '*');
  const celda = (x, y, ancho, alto, fondo) => `<rect x="${x}" y="${y}" width="${ancho}" height="${alto}" fill="${fondo}"/>`;
  const cifra = (dato, x, y, texto, extra = '') => `<text data-dato="${dato}" x="${x}" y="${y}" fill="#2d40c7" ${extra}>${texto}</text>`;

  function informar() {
    const situacion = { pantalla: actual, vista, override, bloqueado, modo, sonidoLuz, sonidoLuzPrevio, grabacion, historial, alarmasActivas, cronos, cuentaAtras };
    const texto = JSON.stringify(situacion);
    if (texto === ultimaVista) return;
    ultimaVista = texto;
    enviar('vista', { situacion });
  }

  globalThis.caso = {
    burbuja: () => Boolean(datos?.burbuja),
    enBateria: () => Boolean(datos?.bateria),
    aplicar() {
      if (!datos) return;
      const { flujo, pven, part, pint, dp } = datos;
      medidas = { flujo, pven, part, pint, dp };
      rpm = datos.rpm;
      $('ruedaGiro').style.transform = `rotate(${rpm * GRADOS_POR_RPM}deg)`;
    },
    pintar() {
      if (!datos) return;
      const conPantalla = Boolean(ESTADOS[actual].reloj);
      $('parcheSinAlarma').hidden = !(conPantalla && !datos.burbuja && $('alarmaBarra').hidden);
      let extra = '';
      if (actual === 'tubo') {
        const tapa = (x, y, ancho) => celda(x, y, ancho, 58, FONDO.tubo);
        extra += tapa(270, 314, 150) + cifra('tven', 413, 364, datos.tven.toFixed(1))
          + celda(610, 288, 214, 86, FONDO.tubo) + cifra('tart', 818, 368, datos.tart.toFixed(1))
          + tapa(270, 466, 150) + cifra('hb', 413, 517, datos.hb.toFixed(1))
          + tapa(270, 618, 150) + cifra('hct', 413, 668, Math.round(datos.hct))
          + tapa(606, 604, 218) + cifra('svo2', 818, 660, Math.round(datos.svo2));
      } else if (actual === 'ambulancia') {
        extra += celda(560, 596, 264, 56, FONDO.ambulancia) + cifra('svo2', 818, 668, Math.round(datos.svo2), 'font-size="150"');
      } else if (FONDO[actual]) extra += celda(660, 620, 166, 48, FONDO[actual]) + cifra('svo2', 818, 668, Math.round(datos.svo2));
      if (actual === 'presiones') extra += celda(590, 432, 236, 102, FONDO.presiones) + cifra('tart', 818, 520, datos.tart.toFixed(1));
      if (actual === 'bateria' && datos.bateria) {
        // Baterías a medio gastar: se vacía la parte alta de cada una y se reescriben las cifras.
        const vacio = '#c9e5f6';
        extra += celda(228, 345, 36, 39, vacio) + celda(355, 345, 36, 45, vacio)
          + celda(200, 472, 95, 38, vacio) + celda(327, 472, 95, 38, vacio) + celda(530, 350, 295, 58, vacio)
          + cifra('bat1', 285, 502, '64 %', 'style="font-size:33px"') + cifra('bat2', 412, 502, '58 %', 'style="font-size:33px"')
          + cifra('autonomia', 815, 399, '6h : 02min', 'style="font-size:56px"');
      }
      $('valores').innerHTML += extra;
      informar();
    },
    girar(cambio) {
      // En modo LPM el giro pide l/min: se traducen a revoluciones con la relación actual del caso.
      const porLitro = datos?.flujo > 0.5 ? datos.rpm / datos.flujo : 380;
      enviar('girar', { cambio: modo === 'lpm' ? Math.round(cambio * LPM_POR_PASO * porLitro) : cambio });
    },
    calibrar() {
      estado.textContent = 'En los casos clínicos las lecturas las marca el caso: la calibración no las cambia.';
    },
    pulsar(id) {
      if (id !== 'va-ecls' && id !== 'vv-ecls') return false;
      enviar('terapia', { modo: id.slice(0, 2) });
      ir(vista);
      return true;
    }
  };

  window.addEventListener('message', (evento) => {
    const mensaje = evento.data;
    if (evento.source !== window.parent || mensaje?.canal !== 'cardiohelp' || mensaje.tipo !== 'estado') return;
    datos = mensaje.datos;
    const previa = mensaje.restaurar;
    if (!previa) {
      pintarValores();
      return;
    }
    override = previa.override;
    bloqueado = previa.bloqueado;
    modo = previa.modo;
    sonidoLuz = previa.sonidoLuz;
    vista = previa.vista;
    historial = previa.historial;
    alarmasActivas = previa.alarmasActivas;
    cronos = previa.cronos;
    cuentaAtras = previa.cuentaAtras;
    ir(['bootloader', 'carga'].includes(previa.pantalla) ? 'principal' : previa.pantalla);
    sonidoLuzPrevio = previa.sonidoLuzPrevio;
    grabacion = previa.grabacion;
    vigilarCronos();
  });

  document.documentElement.classList.add('caso');
  if (parametros.has('demo')) document.documentElement.classList.add('demo');
  ESTADOS.principal.texto = 'Pantalla principal con las lecturas del caso.';
  ir('principal');

  const principal = document.querySelector('main');
  new ResizeObserver(() => {
    if (principal.offsetHeight) enviar('alto', { alto: principal.offsetHeight });
  }).observe(principal);
  enviar('listo');
})();

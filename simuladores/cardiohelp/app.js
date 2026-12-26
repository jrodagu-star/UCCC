// Las imágenes fijas no dan los tiempos reales: duraciones provisionales.
const DURACION_BOOTLOADER = 3000;
const DURACION_CARGA = 6000;
const SEGMENTOS_BARRA = 20;

const ESTADOS = {
  apagado: {
    encendido: false,
    pantalla: null,
    texto: 'Apagado y conectado a la red. Pulsa el botón de encendido.',
    botones: { encendido: 'bootloader' }
  },
  bootloader: {
    encendido: true,
    pantalla: 'assets/pantalla-bootloader.jpg',
    texto: 'Arranque: validando el firmware.',
    despues: { ms: DURACION_BOOTLOADER, estado: 'carga' }
  },
  carga: {
    encendido: true,
    pantalla: 'assets/pantalla-carga.jpg',
    texto: 'Cargando el sistema.',
    barra: DURACION_CARGA,
    despues: { ms: DURACION_CARGA + 500, estado: 'principal' }
  },
  principal: {
    encendido: true,
    pantalla: 'assets/pantalla-principal.jpg',
    texto: 'Pantalla principal. Alarma activa: Arterial bubble detected.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria' }
  },
  menu: {
    encendido: true,
    pantalla: 'assets/pantalla-menu-terapias.jpg',
    texto: 'Menú de terapias. La X lo cierra.',
    reloj: true,
    botones: { cerrar: 'principal', thapp: 'thapps' }
  },
  thapps: {
    encendido: true,
    pantalla: 'assets/pantalla-thapps.jpg',
    texto: 'thApps: elige el tipo de terapia.',
    reloj: true,
    botones: { cancelar: 'principal', confirmar: 'principal' }
  },
  bateria: {
    encendido: true,
    pantalla: 'assets/pantalla-bateria.jpg',
    texto: 'Baterías al 100 %, con la consola conectada a la red. El ✓ vuelve a la pantalla principal.',
    reloj: true,
    botones: { aceptar: 'principal' }
  }
};

// Zonas táctiles: [id, nombre, x, y, ancho, alto] sobre una pantalla de 1024 × 768.
const ZONAS = {
  principal: [
    ['alarma', 'Barra de alarma', 8, 10, 694, 58],
    ['candado', 'Candado de la pantalla', 704, 10, 64, 58],
    ['reloj', 'Reloj', 770, 10, 250, 58],
    ['flujo', 'Flujo (lpm)', 16, 76, 410, 200],
    ['rpm', 'Revoluciones (rpm)', 430, 76, 402, 200],
    ['pven', 'Pven', 16, 280, 410, 198],
    ['part', 'Part', 430, 280, 402, 198],
    ['dp', 'Δp', 16, 482, 410, 198],
    ['svo2', 'SvO₂', 430, 482, 402, 198],
    ['inicio', 'Icono de casa', 856, 74, 154, 112],
    ['cuadricula', 'Menú de terapias', 856, 190, 154, 112],
    ['silenciar', 'S con alarma tachada', 854, 318, 154, 90],
    ['campana', 'Campana', 854, 424, 154, 90],
    ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114],
    ['pestana-inicio', 'Pestaña de la casa', 16, 684, 138, 74],
    ['pestana-lista', 'Pestaña de la lista', 156, 684, 134, 74],
    ['pestana-tubo', 'Pestaña del tubo de muestra', 292, 684, 132, 74],
    ['pestana-ambulancia', 'Pestaña de la ambulancia', 426, 684, 134, 74],
    ['pestana-eslabones', 'Pestaña de los eslabones', 562, 684, 134, 74],
    ['pestana-cronometro', 'Pestaña del cronómetro', 698, 684, 134, 74]
  ],
  menu: [
    ['ajustes', 'Icono de engranajes', 428, 207, 125, 123],
    ['thapp', 'thApp', 569, 207, 124, 123],
    ['rotor', 'Icono del rotor con flecha', 710, 207, 125, 123],
    ['carpeta', 'Icono de carpeta con flecha', 428, 348, 125, 123],
    ['perfiles', 'Icono de pantallas con campana', 569, 348, 124, 123],
    ['cerrar', 'Cerrar (X)', 710, 348, 125, 123]
  ],
  thapps: [
    ['va-ecls', 'v-a ECLS', 60, 322, 156, 180],
    ['vad', 'VAD', 262, 322, 138, 180],
    ['mecc', 'MECC', 455, 322, 138, 180],
    ['vv-ecls', 'v-v ECLS', 60, 552, 156, 180],
    ['palp', 'PALP', 262, 552, 138, 180],
    ['cancelar', 'Cancelar (X)', 574, 650, 92, 92],
    ['confirmar', 'Confirmar (✓)', 706, 650, 92, 92]
  ],
  bateria: [
    ['aceptar', 'Aceptar (✓)', 708, 650, 92, 92]
  ]
};

const NOMBRES = { s: 'S', cero: '0 l/min', bloqueo: 'Bloqueo', encendido: 'Encendido', rueda: 'Rueda' };

const $ = (id) => document.getElementById(id);
const imagenPantalla = $('imagenPantalla');
const barra = $('barra');
const estado = $('estado');

let actual = 'apagado';
let temporizadores = [];
let tictac = null;

function detener() {
  temporizadores.forEach(clearTimeout);
  temporizadores = [];
  clearInterval(tictac);
}

function marcarHora() {
  $('reloj').textContent = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function pintarZonas(nombre) {
  $('zonas').replaceChildren(...(ZONAS[nombre] || []).map(([id, etiqueta, x, y, ancho, alto]) => {
    const zona = document.createElement('button');
    zona.type = 'button';
    zona.className = 'zona';
    zona.setAttribute('aria-label', etiqueta);
    Object.assign(zona.style, {
      left: `${x / 10.24}%`,
      top: `${y / 7.68}%`,
      width: `${ancho / 10.24}%`,
      height: `${alto / 7.68}%`
    });
    zona.addEventListener('click', () => pulsar(id, etiqueta));
    return zona;
  }));
}

function llenar(segmentos) {
  barra.style.clipPath = `inset(0 ${100 - (segmentos / SEGMENTOS_BARRA) * 100}% 0 0)`;
}

function ir(nombre) {
  detener();
  actual = nombre;
  const e = ESTADOS[nombre];

  $('pilotoEncendido').hidden = !e.encendido;
  imagenPantalla.hidden = !e.pantalla;
  if (e.pantalla) imagenPantalla.src = e.pantalla;
  estado.textContent = e.texto;

  barra.hidden = !e.barra;
  llenar(0);
  if (e.barra) {
    for (let i = 1; i <= SEGMENTOS_BARRA; i++) {
      temporizadores.push(setTimeout(() => llenar(i), (e.barra / SEGMENTOS_BARRA) * i));
    }
  }

  pintarZonas(nombre);
  $('reloj').hidden = !e.reloj;
  if (e.reloj) {
    marcarHora();
    tictac = setInterval(marcarHora, 1000);
  }

  if (e.despues) temporizadores.push(setTimeout(() => ir(e.despues.estado), e.despues.ms));
}

function pulsar(id, nombre = NOMBRES[id]) {
  const destino = ESTADOS[actual].botones?.[id];
  if (destino) ir(destino);
  else estado.textContent = `${nombre}: todavía sin programar en este momento del simulador.`;
}

document.querySelectorAll('[data-boton]').forEach((b) => {
  b.addEventListener('click', () => pulsar(b.dataset.boton));
});
$('reiniciar').addEventListener('click', () => ir('apagado'));

// Precarga para que no haya parpadeo al cambiar de pantalla.
Object.values(ESTADOS).forEach((e) => {
  if (e.pantalla) new Image().src = e.pantalla;
});

ir('apagado');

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
    textoFinal: 'Falta la imagen de la pantalla que aparece al terminar la carga.'
  }
};

const NOMBRES = { s: 'S', cero: '0 l/min', bloqueo: 'Bloqueo', encendido: 'Encendido', rueda: 'Rueda' };

const $ = (id) => document.getElementById(id);
const imagenPantalla = $('imagenPantalla');
const barra = $('barra');
const estado = $('estado');

let actual = 'apagado';
let temporizadores = [];

function detener() {
  temporizadores.forEach(clearTimeout);
  temporizadores = [];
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
      temporizadores.push(setTimeout(() => {
        llenar(i);
        if (i === SEGMENTOS_BARRA) estado.textContent = e.textoFinal;
      }, (e.barra / SEGMENTOS_BARRA) * i));
    }
  }

  if (e.despues) temporizadores.push(setTimeout(() => ir(e.despues.estado), e.despues.ms));
}

function pulsar(boton) {
  const destino = ESTADOS[actual].botones?.[boton];
  if (destino) ir(destino);
  else estado.textContent = `${NOMBRES[boton]}: todavía sin programar en este momento del simulador.`;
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

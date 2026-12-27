// Las imágenes fijas no dan los tiempos reales: duraciones provisionales.
const DURACION_BOOTLOADER = 3000;
const DURACION_CARGA = 6000;
const SEGMENTOS_BARRA = 20;

const ESTADOS = {
  apagado: {
    encendido: false,
    pantalla: null,
    texto: 'Apagado. Pulsa el botón de encendido.',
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
    fotoSinOverride: true,
    fondoOscuro: true,
    texto: 'Pantalla principal. Alarma activa: Arterial bubble detected.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria', 'pestana-lista': 'presiones', 'pestana-tubo': 'tubo', 'pestana-ambulancia': 'ambulancia', 'pestana-eslabones': 'eslabones', 'pestana-cronometro': 'cronometro', flujo: 'flujo' }
  },
  presiones: {
    encendido: true,
    pantalla: 'assets/pantalla-presiones.jpg',
    texto: 'Vista de presiones. La pestaña de la casa vuelve a la pantalla principal.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria', inicio: 'principal', 'pestana-inicio': 'principal', 'pestana-tubo': 'tubo', 'pestana-ambulancia': 'ambulancia', 'pestana-eslabones': 'eslabones', 'pestana-cronometro': 'cronometro', flujo: 'flujo', svo2: 'svo2', pven: 'pven', part: 'part', pint: 'pint' }
  },
  eslabones: {
    encendido: true,
    pantalla: 'assets/pantalla-eslabones.jpg',
    limpia: true,
    texto: 'Vista de la pestaña de los eslabones, con los sensores de burbujas venoso y arterial.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria', inicio: 'principal', 'pestana-inicio': 'principal', 'pestana-lista': 'presiones', 'pestana-tubo': 'tubo', 'pestana-ambulancia': 'ambulancia', 'pestana-cronometro': 'cronometro', flujo: 'flujo', pven: 'pven', part: 'part', pint: 'pint' }
  },
  tubo: {
    encendido: true,
    pantalla: 'assets/pantalla-tubo.jpg',
    limpia: true,
    texto: 'Vista de la pestaña del tubo: temperaturas venosa y arterial, hemoglobina, hematocrito y SvO₂.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria', inicio: 'principal', 'pestana-inicio': 'principal', 'pestana-lista': 'presiones', 'pestana-ambulancia': 'ambulancia', 'pestana-eslabones': 'eslabones', 'pestana-cronometro': 'cronometro', flujo: 'flujo', svo2: 'svo2' }
  },
  ambulancia: {
    encendido: true,
    pantalla: 'assets/pantalla-ambulancia.jpg',
    limpia: true,
    texto: 'Vista de la pestaña de la ambulancia, con las lecturas en grande para el traslado.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria', inicio: 'principal', 'pestana-inicio': 'principal', 'pestana-lista': 'presiones', 'pestana-tubo': 'tubo', 'pestana-eslabones': 'eslabones', 'pestana-cronometro': 'cronometro', flujo: 'flujo', pven: 'pven', svo2: 'svo2' }
  },
  cronometro: {
    encendido: true,
    pantalla: 'assets/pantalla-cronometro.jpg',
    limpia: true,
    texto: 'Cronómetros. Toca un tiempo para empezar o parar y mantenlo pulsado 1 s para ponerlo a cero. El símbolo de la cuenta atrás abre su ajuste.',
    reloj: true,
    botones: { cuadricula: 'menu', alimentacion: 'bateria', inicio: 'principal', 'pestana-inicio': 'principal', 'pestana-lista': 'presiones', 'pestana-tubo': 'tubo', 'pestana-ambulancia': 'ambulancia', 'pestana-eslabones': 'eslabones', flujo: 'flujo', 'ajustar-cuenta': 'cuenta-atras' }
  },
  'cuenta-atras': {
    encendido: true,
    pantalla: 'assets/pantalla-cuenta-atras.jpg',
    limpia: true,
    texto: 'Ajuste de la cuenta atrás: toca las horas, los minutos o los segundos y cámbialos con + y −. ✓ guarda y ✗ descarta.',
    reloj: true,
    botones: { inicio: 'principal', cuadricula: 'menu', alimentacion: 'bateria', cancelar: 'cronometro', aceptar: 'cronometro' }
  },
  flujo: {
    encendido: true,
    pantalla: 'assets/pantalla-flujo.jpg',
    limpia: true,
    texto: 'Alarmas de flujo (sensor V̇). El botón 0 con las dos flechas calibra el flujo a cero. ✓ o ✗ cierran la ventana.',
    reloj: true,
    botones: { calibrar: 'calibracion-flujo', cancelar: 'vista', aceptar: 'vista' }
  },
  'calibracion-flujo': {
    encendido: true,
    pantalla: 'assets/pantalla-calibracion-flujo.jpg',
    limpia: true,
    texto: 'Calibración de flujo: el tubo tiene que estar pinzado antes y después del sensor de flujo. ✓ calibra a cero y ✗ cancela.',
    reloj: true,
    botones: { cancelar: 'flujo', aceptar: 'flujo' }
  },
  svo2: {
    encendido: true,
    pantalla: 'assets/pantalla-svo2.jpg',
    texto: 'Alarmas de SvO₂. «Meas. cell detected: 3/8" HLS» es un mensaje informativo normal: la sonda venosa está conectada y ha reconocido la celda de medición de 3/8" del HLS Set. ✓ o ✗ cierran la ventana.',
    reloj: true,
    botones: { cancelar: 'vista', aceptar: 'vista' }
  },
  pven: {
    encendido: true,
    pantalla: 'assets/pantalla-pven.jpg',
    texto: 'Alarmas de presión pVen. El botón 0 con las dos flechas calibra el sensor. ✓ o ✗ cierran la ventana.',
    reloj: true,
    botones: { calibrar: 'calibracion', cancelar: 'vista', aceptar: 'vista' }
  },
  calibracion: {
    encendido: true,
    pantalla: 'assets/pantalla-calibracion.jpg',
    texto: 'Calibración de presión: se hace antes del purgado del circuito. El aparato pregunta si el sistema está libre de líquidos. ✓ confirma y ✗ cancela.',
    reloj: true,
    botones: { cancelar: 'pven', aceptar: 'pven' }
  },
  part: {
    encendido: true,
    pantalla: 'assets/pantalla-part.jpg',
    texto: 'Alarmas de presión pArt. El botón 0 con las dos flechas calibra el sensor. ✓ o ✗ cierran la ventana.',
    reloj: true,
    botones: { calibrar: 'calibracion-part', cancelar: 'vista', aceptar: 'vista' }
  },
  'calibracion-part': {
    encendido: true,
    pantalla: 'assets/pantalla-calibracion-part.jpg',
    texto: 'Calibración de presión: se hace antes del purgado del circuito. El aparato pregunta si el sistema está libre de líquidos. ✓ confirma y ✗ cancela.',
    reloj: true,
    botones: { cancelar: 'part', aceptar: 'part' }
  },
  pint: {
    encendido: true,
    pantalla: 'assets/pantalla-pint.jpg',
    texto: 'Alarmas de presión pInt. El botón 0 con las dos flechas calibra el sensor. ✓ o ✗ cierran la ventana.',
    reloj: true,
    botones: { calibrar: 'calibracion-pint', cancelar: 'vista', aceptar: 'vista' }
  },
  'calibracion-pint': {
    encendido: true,
    pantalla: 'assets/pantalla-calibracion-pint.jpg',
    texto: 'Calibración de presión: se hace antes del purgado del circuito. El aparato pregunta si el sistema está libre de líquidos. ✓ confirma y ✗ cancela.',
    reloj: true,
    botones: { cancelar: 'pint', aceptar: 'pint' }
  },
  menu: {
    encendido: true,
    pantalla: 'assets/pantalla-menu-terapias.jpg',
    fotoSinOverride: true,
    texto: 'Menú de terapias. La X lo cierra.',
    reloj: true,
    botones: { cerrar: 'vista', thapp: 'thapps', rotor: 'bomba', ajustes: 'ajustes', carpeta: 'grabacion', perfiles: 'historial' }
  },
  ajustes: {
    encendido: true,
    pantalla: 'assets/pantalla-ajustes.jpg',
    limpia: true,
    texto: 'Ajustes. La casa vuelve a la pantalla principal y la cuadrícula al menú de terapias.',
    reloj: true,
    botones: { inicio: 'principal', cuadricula: 'menu', alimentacion: 'bateria', brillo: 'brillo' }
  },
  brillo: {
    encendido: true,
    pantalla: 'assets/pantalla-brillo.jpg',
    limpia: true,
    texto: 'Brillo y volumen. ✓ guarda los cambios y ✗ los descarta.',
    reloj: true,
    botones: { cancelar: 'ajustes', aceptar: 'ajustes' }
  },
  bomba: {
    encendido: true,
    pantalla: 'assets/pantalla-bomba.jpg',
    limpia: true,
    texto: 'Ajuste de bomba. Las flechas eligen el modo de control, RPM o LPM; ✓ confirma y ✗ cancela.',
    reloj: true,
    botones: { cancelar: 'vista', aceptar: 'vista' }
  },
  grabacion: {
    encendido: true,
    pantalla: 'assets/pantalla-grabacion.jpg',
    limpia: true,
    texto: 'Grabación de datos. Las flechas eligen el intervalo y el botón superior de la carpeta empieza o detiene la grabación.',
    reloj: true,
    botones: { inicio: 'principal', cuadricula: 'menu', alimentacion: 'bateria', cancelar: 'vista', aceptar: 'vista' }
  },
  'aviso-grabacion': {
    encendido: true,
    pantalla: 'assets/pantalla-grabacion.jpg',
    limpia: true,
    texto: 'Se borrarán los datos grabados antes. ✓ empieza la grabación y ✗ cancela.',
    reloj: true,
    botones: { cancelar: 'grabacion', aceptar: 'grabacion' }
  },
  historial: {
    encendido: true,
    pantalla: 'assets/pantalla-historial.jpg',
    limpia: true,
    texto: 'Historial de alarmas, la más reciente arriba. El ✓ cierra la ventana.',
    reloj: true,
    botones: { inicio: 'principal', cuadricula: 'menu', alimentacion: 'bateria', aceptar: 'vista' }
  },
  thapps: {
    encendido: true,
    pantalla: 'assets/pantalla-thapps.jpg',
    fotoSinOverride: true,
    texto: 'thApps: elige el tipo de terapia.',
    reloj: true,
    botones: { cancelar: 'vista', confirmar: 'vista' }
  },
  bateria: {
    encendido: true,
    pantalla: 'assets/pantalla-bateria.jpg',
    fotoSinOverride: true,
    texto: 'Baterías al 100 %, con la consola conectada a la red. El ✓ cierra esta ventana.',
    reloj: true,
    botones: { aceptar: 'vista' }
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
    ['silenciar', 'Global override (alarma tachada)', 854, 318, 154, 90],
    ['campana', 'Campana', 854, 424, 154, 90],
    ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114],
    ['pestana-inicio', 'Pestaña de la casa', 16, 684, 138, 74],
    ['pestana-lista', 'Cambio de pantalla', 156, 684, 134, 74],
    ['pestana-tubo', 'Pestaña del tubo de muestra', 292, 684, 132, 74],
    ['pestana-ambulancia', 'Pestaña de la ambulancia', 426, 684, 134, 74],
    ['pestana-eslabones', 'Pestaña de los eslabones', 562, 684, 134, 74],
    ['pestana-cronometro', 'Pestaña del cronómetro', 698, 684, 134, 74]
  ],
  presiones: [
    ['alarma', 'Barra de alarma', 8, 10, 694, 58],
    ['candado', 'Candado de la pantalla', 704, 10, 64, 58],
    ['reloj', 'Reloj', 770, 10, 250, 58],
    ['flujo', 'Flujo (lpm)', 16, 74, 408, 148],
    ['rpm', 'Revoluciones (rpm)', 428, 74, 402, 148],
    ['pven', 'Pven', 16, 226, 408, 148],
    ['part', 'Part', 428, 226, 402, 148],
    ['pint', 'Pint', 16, 378, 408, 148],
    ['tart', 'Tart', 428, 378, 402, 148],
    ['dp', 'Δp', 16, 530, 408, 150],
    ['svo2', 'SvO₂', 428, 530, 402, 150],
    ['inicio', 'Icono de casa', 856, 74, 154, 112],
    ['cuadricula', 'Menú de terapias', 856, 190, 154, 112],
    ['silenciar', 'Global override (alarma tachada)', 854, 318, 154, 90],
    ['campana', 'Campana', 854, 424, 154, 90],
    ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114],
    ['pestana-inicio', 'Pestaña de la casa', 16, 684, 138, 74],
    ['pestana-lista', 'Cambio de pantalla', 156, 684, 134, 74],
    ['pestana-tubo', 'Pestaña del tubo de muestra', 292, 684, 132, 74],
    ['pestana-ambulancia', 'Pestaña de la ambulancia', 426, 684, 134, 74],
    ['pestana-eslabones', 'Pestaña de los eslabones', 562, 684, 134, 74],
    ['pestana-cronometro', 'Pestaña del cronómetro', 698, 684, 134, 74]
  ],
  svo2: [
    ['limite-alto', 'Límite alto de SvO₂', 50, 332, 264, 62],
    ['limite-bajo', 'Límite bajo de SvO₂', 50, 419, 264, 62],
    ['mas', 'Subir (+)', 450, 306, 90, 104],
    ['menos', 'Bajar (−)', 450, 412, 90, 106],
    ['sensor', 'Botón inferior de la columna derecha', 614, 540, 188, 78],
    ['cancelar', 'Cancelar (X)', 574, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 708, 650, 92, 92]
  ],
  pven: [
    ['limite-bajo', 'Límite bajo de aviso de pVen', 50, 478, 264, 60],
    ['limite-intervencion', 'Límite bajo de intervención de pVen', 50, 565, 264, 62],
    ['mas', 'Subir (+)', 450, 368, 90, 104],
    ['menos', 'Bajar (−)', 450, 474, 90, 104],
    ['calibrar', 'Calibrar a cero', 614, 364, 188, 76],
    ['cancelar', 'Cancelar (X)', 574, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 708, 650, 92, 92]
  ],
  calibracion: [
    ['cancelar', 'No (X)', 197, 464, 92, 92],
    ['aceptar', 'Sí (✓)', 576, 464, 92, 92]
  ],
  part: [
    ['limite-intervencion', 'Límite alto de intervención de pArt', 50, 302, 264, 62],
    ['limite-alto', 'Límite alto de aviso de pArt', 50, 387, 264, 62],
    ['mas', 'Subir (+)', 450, 365, 90, 104],
    ['menos', 'Bajar (−)', 450, 471, 90, 104],
    ['calibrar', 'Calibrar a cero', 614, 362, 188, 76],
    ['cancelar', 'Cancelar (X)', 574, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 708, 650, 92, 92]
  ],
  menu: [
    ['ajustes', 'Ajustes (engranaje)', 428, 207, 125, 123],
    ['thapp', 'thApp', 569, 207, 124, 123],
    ['rotor', 'Ajuste de bomba (rotor)', 710, 207, 125, 123],
    ['carpeta', 'Grabación de datos (carpeta con flecha)', 428, 348, 125, 123],
    ['perfiles', 'Historial de alarmas (pantallas con campana)', 569, 348, 124, 123],
    ['cerrar', 'Cerrar (X)', 710, 348, 125, 123]
  ],
  ajustes: [
    ['informacion', 'System information', 18, 226, 406, 174],
    ['bloqueo-programado', 'System lock', 428, 226, 404, 174],
    ['brillo', 'Brightness/volume', 18, 404, 406, 174],
    ['servicio', 'Service', 428, 404, 404, 174],
    ['idioma', 'Language', 18, 582, 406, 172],
    ['fecha', 'Time/date', 428, 582, 404, 172],
    ['inicio', 'Icono de casa', 856, 74, 154, 112],
    ['cuadricula', 'Menú de terapias', 856, 190, 154, 112],
    ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114]
  ],
  brillo: [
    ['menos-brillo', 'Bajar brillo', 66, 340, 92, 92],
    ['mas-brillo', 'Subir brillo', 655, 338, 92, 92],
    ['menos-volumen', 'Bajar volumen', 66, 482, 92, 92],
    ['mas-volumen', 'Subir volumen', 356, 480, 92, 92],
    ['tonos', 'Botón de la nota musical', 66, 624, 140, 76],
    ['noche', 'Botón de la luna', 263, 624, 186, 76],
    ['cancelar', 'Cancelar (X)', 576, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 710, 650, 92, 92]
  ],
  bomba: [
    ['modo-rpm', 'Flecha arriba (RPM)', 54, 376, 308, 72],
    ['modo-lpm', 'Flecha abajo (LPM)', 54, 594, 308, 72],
    ['continuo', 'Pump mode: Continuous', 490, 372, 296, 76],
    ['cancelar', 'Cancelar (X)', 578, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 710, 650, 92, 92]
  ],
  grabacion: [
    ['intervalo-anterior', 'Intervalo anterior (flecha arriba)', 61, 368, 310, 72],
    ['intervalo-siguiente', 'Intervalo siguiente (flecha abajo)', 61, 637, 310, 72],
    ['grabar', 'Empezar o detener la grabación', 505, 302, 296, 76],
    ['exportar', 'Exportar los datos a USB', 505, 458, 296, 76],
    ['cancelar', 'Cancelar (X)', 578, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 710, 650, 92, 92],
    ['inicio', 'Icono de casa', 856, 74, 154, 112],
    ['cuadricula', 'Menú de terapias', 856, 190, 154, 112],
    ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114]
  ],
  'aviso-grabacion': [
    ['cancelar', 'No (X)', 288, 462, 92, 92],
    ['aceptar', 'Sí (✓)', 666, 462, 92, 92]
  ],
  historial: [
    ['aceptar', 'Aceptar (✓)', 710, 650, 92, 92],
    ['inicio', 'Icono de casa', 856, 74, 154, 112],
    ['cuadricula', 'Menú de terapias', 856, 190, 154, 112],
    ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114]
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
  ],
  flujo: [
    ['limite-alto', 'Límite alto de flujo', 50, 332, 264, 62],
    ['limite-bajo', 'Límite bajo de flujo', 50, 419, 264, 62],
    ['mas', 'Subir (+)', 450, 306, 90, 104],
    ['menos', 'Bajar (−)', 450, 412, 90, 106],
    ['calibrar', 'Calibrar a cero', 614, 304, 188, 76],
    ['cancelar', 'Cancelar (X)', 574, 650, 92, 92],
    ['aceptar', 'Aceptar (✓)', 708, 650, 92, 92]
  ],
  'calibracion-flujo': [
    ['cancelar', 'No (X)', 197, 461, 92, 92],
    ['aceptar', 'Sí (✓)', 576, 461, 92, 92]
  ]
};

const NOMBRES = { s: 'S', cero: '0 l/min', bloqueo: 'Bloqueo', encendido: 'Encendido' };

// Con el sistema bloqueado la pantalla solo atiende a los dos símbolos de llave.
const ZONAS_BLOQUEO = [
  ['llave-1', 'Símbolo 1 para desbloquear', 122, 540, 98, 100],
  ['llave-2', 'Símbolo 2 para desbloquear', 812, 540, 98, 100]
];
const MS_DESBLOQUEO = 1000;
const MS_APAGADO = 3000;
const MS_PUESTA_A_CERO = 1000;

// Presiones: 3 / -10 / -11 antes de arrancar la bomba; 77 / 81 / 80 con ella parada después, y -25 / 208 / 225 a 3000 rpm.
const ANTES_DE_GIRAR = { flujo: 0.05, pven: 3, part: -10, pint: -11 };
const RPM_MAX = 5000;
const GRADOS_POR_RPM = 0.1;
// En modo LPM cada salto de 10 de la rueda son 0,05 l/min.
const LPM_POR_PASO = 0.005;
const LPM_MAX = 7;
const BRILLO_MAX = 10;
const VOLUMEN_MAX = 3;
const AJUSTES_DE_FABRICA = { brillo: BRILLO_MAX, volumen: 1 };
const INTERVALOS = ['3 s', '15 s', '30 s', '45 s', '1 min', '2 min', '5 min', '10 min'];
const FILAS_LISTA = 4;
const GRABACION_DE_FABRICA = { activa: false, intervalo: 2, marcado: 2, primera: 0 };
const ALARMA_BURBUJA = 'Arterial bubble detected';
const ALARMA_FLUJO = 'LPM below limit';
const FILAS_HISTORIAL = 6;
const ALARMA_BATERIA = 'Switched to battery supply';
const ALARMA_CUENTA = 'Countdown time elapsed';
const CAMPOS_CUENTA = { h: { x: 60, max: 23 }, min: { x: 220, max: 59 }, s: { x: 380, max: 59 } };
const CAJAS_CRONO = [[103, 348], [511, 348], [103, 573], [511, 573]];
const FOTO_BATERIA_SIN_RED = 'assets/pantalla-bateria-red-fuera.jpg';

// Recuadro del valor que controla la rueda [x, y, ancho, alto] y sus colores [recuadro, fondo] en cada foto.
// El de LPM es el mismo recuadro desplazado a la celda del flujo.
const CAJA_PRINCIPAL = [440, 192, 384, 79];
const CAJA_VISTA = [576, 141, 248, 77];
const CAJA_AMBULANCIA = [437, 251, 386, 118];
const CAJA_POR_PANTALLA = { principal: CAJA_PRINCIPAL, menu: CAJA_PRINCIPAL, ambulancia: CAJA_AMBULANCIA };
const DESPLAZAMIENTO_LPM = -405;
const COLOR_CAJA = {
  principal: ['#6f6bbd', '#bfd5f7'],
  menu: ['#6f6bbd', '#bfd5f7'],
  bomba: ['#3d419a', '#bcdaf2'],
  ajustes: ['#3c3f92', '#badcf2'],
  brillo: ['#3c4099', '#c4def3'],
  bateria: ['#6f6dc1', '#c7def6'],
  grabacion: ['#3a3f9a', '#b9d3ea'],
  'aviso-grabacion': ['#3a3f9a', '#b9d3ea'],
  historial: ['#3b3f9a', '#bbd6ec'],
  tubo: ['#3a3f94', '#c6e2f4'],
  cronometro: ['#3d4296', '#c2def2'],
  'cuenta-atras': ['#3c4099', '#c4def3'],
  ambulancia: ['#3e4395', '#c6e2f4'],
  resto: ['#7175d6', '#d0e9f8']
};

// Dónde escribe cada pantalla sus números: [x del borde derecho, línea base] sobre 1024 × 768.
const CELDAS = {
  principal: { flujo: [413, 267], rpm: [818, 267], pven: [413, 470], part: [818, 470], dp: [413, 668] },
  presiones: { flujo: [413, 215], rpm: [818, 215], pven: [413, 369], part: [818, 369], pint: [413, 520], dp: [413, 668] },
  eslabones: { flujo: [413, 215], rpm: [818, 215], pven: [413, 369], part: [818, 369], pint: [413, 520] },
  menu: { flujo: [413, 267], pven: [413, 470], dp: [413, 668] },
  ambulancia: { flujo: [414, 362], rpm: [818, 362], pven: [413, 668] },
  emergente: { flujo: [413, 215], rpm: [818, 215] }
};
const TAMANO_CIFRAS = { ambulancia: 150 };
const COLOR_CIFRAS = { principal: '#2841a7', menu: '#2841a7' };

const $ = (id) => document.getElementById(id);
const imagenPantalla = $('imagenPantalla');
const barra = $('barra');
const estado = $('estado');

let actual = 'apagado';
let temporizadores = [];
let tictac = null;
let rpm = 0;
let medidas = null; // null hasta girar la rueda o calibrar: se ven las fotos originales.
let calibrado = false;
let override = false;
let esperandoS = false; // el equipo real pide el triángulo y S a la vez; aquí van seguidos.
let bloqueado = false;
let primeraLlave = false;
let modo = 'rpm'; // magnitud que fija la rueda: 'rpm' o 'lpm'
let eleccion = 'rpm'; // modo marcado en el ajuste de bomba, antes de confirmar
let consigna = 0; // l/min pedidos en modo LPM
let sonidoLuz = { ...AJUSTES_DE_FABRICA };
let sonidoLuzPrevio = sonidoLuz; // lo que se recupera al cancelar
let grabacion = { ...GRABACION_DE_FABRICA };
let historial = []; // alarmas saltadas, la más reciente primero
let alarmasActivas = [];
let desenchufada = false;
const cronoACero = () => ({ acumulado: 0, desde: null }); // en ms; `desde` solo mientras corre.
let cronos = [cronoACero(), cronoACero(), cronoACero()];
let cuentaAtras = { inicio: 0, vencida: false, ...cronoACero() }; // `inicio` en segundos.
let edicionCuenta = null;
let vigilancia = null;
let inercia = null;
let mostrada = null;

function detener() {
  temporizadores.forEach(clearTimeout);
  temporizadores = [];
  clearInterval(tictac);
}

// En los casos clínicos la red la marca el caso.
const enBateria = () => (globalThis.caso ? globalThis.caso.enBateria() : desenchufada);

const transcurrido = (c) => c.acumulado + (c.desde === null ? 0 : Date.now() - c.desde);
const restante = () => Math.max(0, Math.ceil(cuentaAtras.inicio - transcurrido(cuentaAtras) / 1000));
const dosCifras = (n) => String(n).padStart(2, '0');
const partesDe = (segundos) => ({ h: Math.floor(segundos / 3600), min: Math.floor(segundos / 60) % 60, s: segundos % 60 });
const comoHora = (segundos) => Object.values(partesDe(segundos)).map(dosCifras).join(':');

function alternarCrono(c) {
  if (c.desde === null) c.desde = Date.now();
  else Object.assign(c, { acumulado: transcurrido(c), desde: null });
}

// Los cronómetros siguen contando aunque se cambie de pantalla.
function vigilarCronos() {
  clearTimeout(vigilancia);
  if (cuentaAtras.desde !== null && restante() === 0) {
    Object.assign(cuentaAtras, { acumulado: cuentaAtras.inicio * 1000, desde: null, vencida: true });
    estado.textContent = 'Cuenta atrás terminada. Para quitar la alarma, toca su símbolo y confirma con ✓.';
  }
  pintarValores();
  if ([...cronos, cuentaAtras].some((c) => c.desde !== null)) vigilancia = setTimeout(vigilarCronos, 200);
}

function pintarCronos() {
  const tiempos = cronos.map((c) => {
    const segundos = Math.floor(transcurrido(c) / 1000);
    return `${dosCifras(Math.floor(segundos / 86400))} - ${comoHora(segundos % 86400)}`;
  });
  const simbolo = cuentaAtras.vencida ? '<rect x="448" y="475" width="128" height="83" rx="40" fill="#ffe34d" style="mix-blend-mode:multiply"/>' : '';
  return simbolo + [...tiempos, comoHora(restante())].map((texto, i) => {
    const [x, y] = CAJAS_CRONO[i];
    return `<text x="${x + 149}" y="${y + 50}" font-size="34" text-anchor="middle" fill="#5d668f">${texto}</text>`;
  }).join('');
}

function pintarAjusteCuenta() {
  return Object.entries(CAMPOS_CUENTA).map(([campo, { x }]) => {
    const marcado = edicionCuenta.campo === campo;
    return `<rect x="${x}" y="372" width="112" height="64" fill="${marcado ? '#444998' : 'none'}" stroke="#444998" stroke-width="3"/>`
      + `<text x="${x + 56}" y="418" font-size="40" text-anchor="middle" fill="${marcado ? '#eef6ff' : '#444998'}">${dosCifras(edicionCuenta[campo])}</text>`;
  }).join('');
}

function marcarHora() {
  $('reloj').textContent = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function pintarZonas(nombre) {
  $('zonas').replaceChildren(...((bloqueado ? ZONAS_BLOQUEO : ZONAS[nombre]) || []).map(([id, etiqueta, x, y, ancho, alto]) => {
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
    const crono = id === 'cuenta' ? cuentaAtras : cronos[Number(id.split('crono-')[1]) - 1];
    if (crono) {
      zona.classList.add('mantener');
      conPulsacionLarga(zona, { ms: MS_PUESTA_A_CERO, activa: () => true, accion: () => {
        Object.assign(crono, cronoACero());
        estado.textContent = `${etiqueta}: ${id === 'cuenta' ? 'vuelve al tiempo de partida' : 'a cero'}.`;
        vigilarCronos();
      } }, () => pulsar(id, etiqueta));
    } else zona.addEventListener('click', () => pulsar(id, etiqueta));
    return zona;
  }));
}

ZONAS['calibracion-part'] = ZONAS.calibracion;
ZONAS['calibracion-pint'] = ZONAS.calibracion;
ZONAS.pint = ZONAS.part.map(([id, nombre, ...caja]) => [id, nombre.replace('pArt', 'pInt'), ...caja]);

ZONAS.eslabones = [
  ...ZONAS.presiones.filter(([id]) => !['tart', 'dp', 'svo2'].includes(id)),
  ['burbujas-ven', 'Sensor de burbujas venoso', 16, 530, 408, 150],
  ['burbujas-art', 'Sensor de burbujas arterial', 428, 530, 402, 150]
];

const comunes = ZONAS.principal.filter(([id]) => !['flujo', 'rpm', 'pven', 'part', 'dp', 'svo2'].includes(id));
ZONAS.ambulancia = [
  ...comunes,
  ['flujo', 'Flujo (lpm)', 16, 76, 410, 300],
  ['rpm', 'Revoluciones (rpm)', 430, 76, 402, 300],
  ['pven', 'Pven', 16, 380, 410, 300],
  ['svo2', 'SvO₂', 430, 380, 402, 300]
];
ZONAS.tubo = [
  ...comunes,
  ['flujo', 'Flujo (lpm)', 16, 76, 410, 150],
  ['rpm', 'Revoluciones (rpm)', 430, 76, 402, 150],
  ['tven', 'Temperatura venosa', 16, 228, 410, 150],
  ['tart', 'Temperatura arterial', 430, 228, 402, 150],
  ['hb', 'Hemoglobina', 16, 380, 410, 150],
  ['hct', 'Hematocrito', 16, 532, 410, 150],
  ['svo2', 'SvO₂', 430, 380, 402, 302]
];

ZONAS.cronometro = [
  ...comunes,
  ['flujo', 'Flujo (lpm)', 16, 76, 410, 150],
  ['rpm', 'Revoluciones (rpm)', 430, 76, 402, 150],
  ['crono-1', 'Cronómetro 1', 103, 348, 298, 76],
  ['crono-2', 'Cronómetro 2', 511, 348, 298, 76],
  ['crono-3', 'Cronómetro 3', 103, 573, 298, 76],
  ['ajustar-cuenta', 'Ajuste de la cuenta atrás', 446, 472, 132, 89],
  ['cuenta', 'Cuenta atrás', 511, 573, 298, 76]
];
ZONAS['cuenta-atras'] = [
  ['campo-h', 'Horas', 60, 372, 112, 64],
  ['campo-min', 'Minutos', 220, 372, 112, 64],
  ['campo-s', 'Segundos', 380, 372, 112, 64],
  ['mas', 'Subir (+)', 600, 320, 90, 106],
  ['menos', 'Bajar (−)', 600, 428, 90, 106],
  ['cancelar', 'Cancelar (X)', 576, 650, 92, 92],
  ['aceptar', 'Aceptar (✓)', 710, 650, 92, 92],
  ['inicio', 'Icono de casa', 856, 74, 154, 112],
  ['cuadricula', 'Menú de terapias', 856, 190, 154, 112],
  ['alimentacion', 'Alimentación y batería', 854, 642, 156, 114]
];

// El override se puede activar desde cualquier pantalla que muestre la columna derecha.
Object.entries(ESTADOS).forEach(([nombre, e]) => {
  if (e.reloj && !ZONAS[nombre].some(([id]) => id === 'silenciar')) {
    ZONAS[nombre] = [...ZONAS[nombre], ...ZONAS.principal.filter(([id]) => ['silenciar', 'campana'].includes(id))];
  }
});

// Las ventanas emergentes se cierran volviendo a la vista desde la que se abrieron.
const VISTAS = ['principal', 'presiones', 'eslabones', 'tubo', 'ambulancia', 'cronometro'];
let vista = 'principal';

function llenar(segmentos) {
  barra.style.clipPath = `inset(0 ${100 - (segmentos / SEGMENTOS_BARRA) * 100}% 0 0)`;
}

function objetivo() {
  const r = (rpm / 3000) ** 2;
  // Sin calibrar, el sensor marca -0.04 con la bomba parada, como en las capturas.
  let flujo = calibrado ? 0 : -0.04;
  if (rpm > 0) flujo = rpm <= 850 ? -0.04 : Math.min(7, -0.04 + (rpm - 850) * (5.65 / 2150));
  if (modo === 'lpm' && consigna > 0) flujo = consigna;
  return { flujo, pven: 77 - 102 * r, part: 81 + 127 * r, pint: 80 + 145 * r };
}

function pintarValores() {
  globalThis.caso?.aplicar();
  const e = ESTADOS[actual];
  // Las pantallas "limpia" no traen números en la foto: se escriben siempre.
  const sinRed = enBateria();
  const fotoBateria = sinRed && actual === 'bateria';
  const escribir = Boolean(e.reloj) && (medidas !== null || modo === 'lpm' || Boolean(e.limpia) || fotoBateria);
  const datos = medidas || ANTES_DE_GIRAR;
  const alarma = Boolean(e.reloj) && medidas !== null && Math.round(medidas.flujo * 100) < 0;
  const enVista = VISTAS.includes(actual);
  if (e.reloj) registrarAlarmas(alarma);
  $('burbujaArterial').hidden = !(actual === 'eslabones' && alarmasActivas.includes(ALARMA_BURBUJA));

  const foto = fotoBateria ? FOTO_BATERIA_SIN_RED : e.pantalla && (escribir && !e.limpia ? e.pantalla.replace('.jpg', '-vivo.jpg') : e.pantalla);
  if (foto && foto !== mostrada) imagenPantalla.src = mostrada = foto;

  $('alarmaBarra').hidden = !alarma;
  $('alarmaFlujo').hidden = !(alarma && enVista);
  $('alarmaEslabones').hidden = !(alarma && (enVista || actual === 'menu'));
  $('alarmaEslabones').src = `assets/alarma-eslabones${actual === 'eslabones' ? '-activa' : ''}.png`;
  $('reloj').style.color = alarma ? '#fff' : '';
  $('pantalla').style.filter = sonidoLuz.brillo < BRILLO_MAX ? `brightness(${0.4 + 0.06 * sonidoLuz.brillo})` : '';
  $('listaLpm').hidden = !(actual === 'bomba' && eleccion === 'lpm');
  $('ventanaBloqueo').hidden = $('pilotoBloqueo').hidden = !bloqueado;
  $('candadoCerrado').toggleAttribute('hidden', !bloqueado);
  $('candadoCerrado').style.color = alarma ? '#ffd8ea' : '#7f8672';
  $('iconoGrabacion').toggleAttribute('hidden', !(e.reloj && grabacion.activa));
  $('iconoGrabacion').style.color = $('candadoCerrado').style.color;
  const enGrabacion = actual === 'grabacion' || actual === 'aviso-grabacion';
  $('botonGrabando').hidden = !(enGrabacion && grabacion.activa);
  $('avisoGrabacion').hidden = actual !== 'aviso-grabacion';

  const parche = $('parcheOverride');
  parche.hidden = !(e.reloj && override === Boolean(e.fotoSinOverride && !fotoBateria));
  if (!parche.hidden) parche.src = `assets/override-${override ? 'si' : 'no'}${override && e.fondoOscuro ? '-oscuro' : ''}.png`;
  $('pilotoRed').hidden = !sinRed;
  $('iconoMenuBateria').hidden = $('botonBateria').hidden = !(e.reloj && sinRed);
  // La cuenta atrás es de prioridad baja: solo llega a la barra si no hay otra alarma.
  const avisoCuenta = cuentaAtras.vencida && !sinRed && !alarmasActivas.includes(ALARMA_BURBUJA);
  $('avisoBarra').toggleAttribute('hidden', !(e.reloj && !alarma && (sinRed || avisoCuenta)));
  $('textoAviso').textContent = sinRed ? ALARMA_BATERIA : ALARMA_CUENTA;
  $('textoAviso').setAttribute('textLength', sinRed ? 424 : 390);
  $('red').textContent = desenchufada ? 'Conectar a la red' : 'Desconectar de la red';

  if (!escribir) {
    $('valores').innerHTML = '';
    globalThis.caso?.pintar();
    return;
  }
  const segmentos = (cuantos, y) => Array.from({ length: cuantos }, (_, i) => `<rect x="${200 + i * 42.75}" y="${y}" width="29" height="30" rx="7" fill="#2c3178"/>`).join('');
  const niveles = actual === 'brillo' ? segmentos(sonidoLuz.brillo, 370) + segmentos(sonidoLuz.volumen, 512) : '';
  const entero = (v) => String(Math.round(v) || 0);
  const textos = {
    flujo: medidas ? (Math.round(datos.flujo * 100) / 100 || 0).toFixed(2) : '----',
    rpm: String(rpm),
    pven: entero(datos.pven),
    part: entero(datos.part),
    pint: entero(datos.pint),
    dp: entero(datos.dp ?? Math.round(datos.pint) - Math.round(datos.part))
  };
  $('valores').innerHTML = niveles + (enGrabacion ? listaIntervalos() : '') + (actual === 'historial' ? filasHistorial(alarma) : '')
    + (actual === 'cronometro' ? pintarCronos() : '') + (actual === 'cuenta-atras' ? pintarAjusteCuenta() : '') + (modo === 'lpm' ? recuadroLpm() : '') + Object.entries(CELDAS[actual] || CELDAS.emergente).map(([dato, [x, y]]) => {
    let color = COLOR_CIFRAS[actual] || '#2d40c7';
    if (dato === (modo === 'lpm' ? 'flujo' : 'rpm')) color = '#eef6ff';
    if (dato === 'flujo' && alarma) color = modo === 'lpm' ? '#ffc4dc' : '#c23a72';
    const tamano = TAMANO_CIFRAS[actual] ? ` font-size="${TAMANO_CIFRAS[actual]}"` : '';
    return `<text data-dato="${dato}" x="${x}" y="${y}" fill="${color}"${tamano}>${textos[dato]}</text>`;
  }).join('');
  globalThis.caso?.pintar();
}

// Cada alarma se apunta en el historial en el momento en que salta.
function registrarAlarmas(flujoBajo) {
  const activas = [];
  if (!globalThis.caso || globalThis.caso.burbuja()) activas.push(ALARMA_BURBUJA);
  if (flujoBajo) activas.push(ALARMA_FLUJO);
  if (enBateria()) activas.push(ALARMA_BATERIA);
  if (cuentaAtras.vencida) activas.push(ALARMA_CUENTA);
  const ahora = new Date();
  for (const texto of activas.filter((a) => !alarmasActivas.includes(a))) {
    const fecha = ahora.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
    const hora = ahora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    historial = [{ fecha, hora, texto }, ...historial].slice(0, FILAS_HISTORIAL);
  }
  alarmasActivas = activas;
}

// Se resalta la entrada de la alarma que muestra la barra superior.
function filasHistorial(flujoBajo) {
  const enBarra = [flujoBajo && ALARMA_FLUJO, ALARMA_BATERIA, ALARMA_BURBUJA, ALARMA_CUENTA].find((a) => alarmasActivas.includes(a));
  const resaltada = historial.findIndex((a) => a.texto === enBarra);
  return historial.map(({ fecha, hora, texto }, i) => {
    const y = 341 + i * 47.4;
    const roja = i === resaltada && texto === ALARMA_FLUJO;
    const fondo = i === resaltada ? `<rect x="17" y="${y}" width="812" height="46" fill="${roja ? '#cc5e7f' : '#eef79a'}"/>` : '';
    const celda = (x, valor) => `<text x="${x}" y="${y + 34}" font-size="29" text-anchor="start" fill="${roja ? '#fff' : '#66739f'}">${valor}</text>`;
    return fondo + celda(20, fecha) + celda(128, hora) + celda(242, texto);
  }).join('');
}

// La lista solo se desplaza cuando la selección se sale de las cuatro filas visibles.
function listaIntervalos() {
  return INTERVALOS.slice(grabacion.primera, grabacion.primera + FILAS_LISTA).map((texto, i) => {
    const y = 443 + i * 48.25;
    const marcado = grabacion.primera + i === grabacion.marcado;
    return (marcado ? `<rect x="62" y="${y}" width="309" height="48" fill="#444998"/>` : '')
      + `<text x="64" y="${y + 35}" font-size="31" text-anchor="start" fill="${marcado ? '#eef6ff' : '#7b8ab8'}">${texto}</text>`;
  }).join('');
}

function marcarIntervalo(indice) {
  grabacion.marcado = Math.min(INTERVALOS.length - 1, Math.max(0, indice));
  grabacion.primera = Math.min(grabacion.marcado, Math.max(grabacion.primera, grabacion.marcado - FILAS_LISTA + 1));
  pintarValores();
}

// En modo LPM el recuadro pasa de las revoluciones al flujo.
function recuadroLpm() {
  const [x, y, ancho, alto] = CAJA_POR_PANTALLA[actual] || CAJA_VISTA;
  const clave = actual === 'bateria' && enBateria() ? 'historial' : actual;
  const [color, fondo] = COLOR_CAJA[clave] || COLOR_CAJA.resto;
  const rect = (rx, ry, rw, rh, relleno) => `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${relleno}"/>`;
  // En el menú de terapias la ventana tapa las revoluciones.
  const tapar = actual === 'menu' ? '' : rect(x - 3, y - 3, ancho + 6, alto + 6, fondo);
  return tapar + rect(x + DESPLAZAMIENTO_LPM, y, ancho, alto, color);
}

// El flujo y las presiones siguen a las revoluciones con algo de retraso.
function acercar() {
  const meta = objetivo();
  let quieto = true;
  for (const dato in meta) {
    const resto = meta[dato] - medidas[dato];
    if (Math.abs(resto) < (dato === 'flujo' ? 0.005 : 0.5)) medidas[dato] = meta[dato];
    else {
      medidas[dato] += resto * (dato === 'flujo' ? 0.07 : 0.12);
      quieto = false;
    }
  }
  pintarValores();
  inercia = quieto ? null : setTimeout(acercar, 100);
}

function girar(cambio) {
  if (!ESTADOS[actual].reloj) {
    estado.textContent = 'La rueda actúa cuando el sistema ha terminado de arrancar.';
    return;
  }
  if (bloqueado) {
    estado.textContent = 'Sistema bloqueado: la rueda no actúa hasta desbloquear.';
    return;
  }
  if (globalThis.caso) {
    globalThis.caso.girar(cambio);
    return;
  }
  if (modo === 'lpm') girarFlujo(cambio);
  else girarRevoluciones(cambio);
}

function girarRevoluciones(cambio) {
  const nuevas = Math.min(RPM_MAX, Math.max(0, rpm + cambio));
  if (nuevas === rpm) return;
  rpm = nuevas;
  seguirBomba(`${rpm} rpm. Para resetear la alarma de burbujas hay que volver a 0 rpm.`);
}

// En modo LPM la rueda fija el flujo y la bomba busca las revoluciones que lo dan.
function girarFlujo(cambio) {
  const nueva = Math.min(LPM_MAX, Math.max(0, Math.round((consigna + cambio * LPM_POR_PASO) * 100) / 100));
  if (nueva === consigna) return;
  consigna = nueva;
  rpm = consigna ? Math.round((850 + (consigna + 0.04) * (2150 / 5.65)) / 10) * 10 : 0;
  medidas ||= { ...ANTES_DE_GIRAR };
  medidas.flujo = objetivo().flujo;
  seguirBomba(`${consigna.toFixed(2)} l/min en modo LPM (${rpm} rpm).`);
}

function seguirBomba(mensaje) {
  medidas ||= { ...ANTES_DE_GIRAR };
  $('ruedaGiro').style.transform = `rotate(${rpm * GRADOS_POR_RPM}deg)`;
  if (rpm) estado.textContent = mensaje;
  else if (calibrado) estado.textContent = 'Revoluciones a cero.';
  else estado.textContent = 'Revoluciones a cero. Pinza la línea roja por encima del sensor de burbujas y calibra el flujo a «zero» desde el botón V̇.';
  pintarValores();
  if (inercia === null) inercia = setTimeout(acercar, 100);
}

function cambiarModo(nuevo) {
  if (nuevo === modo) return;
  // Al pasar a LPM se mantiene el flujo que hay en ese momento.
  consigna = rpm ? Math.max(0, Math.round(objetivo().flujo * 100) / 100) : 0;
  modo = nuevo;
}

function pararBomba() {
  clearTimeout(inercia);
  inercia = null;
  medidas = null;
  calibrado = false;
  rpm = 0;
  modo = 'rpm';
  consigna = 0;
  $('ruedaGiro').style.transform = '';
}

function ir(nombre) {
  detener();
  const reabrir = nombre === 'grabacion' && actual !== 'aviso-grabacion';
  actual = nombre;
  esperandoS = false;
  if (VISTAS.includes(nombre)) vista = nombre;
  if (nombre === 'bomba') eleccion = modo;
  if (nombre === 'brillo') sonidoLuzPrevio = { ...sonidoLuz };
  if (reabrir) marcarIntervalo(grabacion.intervalo);
  if (nombre === 'cuenta-atras') edicionCuenta = { ...partesDe(cuentaAtras.inicio), campo: 'min' };
  const e = ESTADOS[nombre];

  $('pilotoEncendido').hidden = !e.encendido;
  imagenPantalla.hidden = !e.pantalla;
  if (nombre === 'apagado') {
    $('terapia').hidden = true;
    pararBomba();
    override = false;
    bloqueado = false;
    grabacion.activa = false;
    alarmasActivas = [];
    clearTimeout(vigilancia);
    cronos = [cronoACero(), cronoACero(), cronoACero()];
    cuentaAtras = { inicio: 0, vencida: false, ...cronoACero() };
  }
  estado.textContent = nombre === 'bateria' && enBateria() ? 'Funcionando con batería. El ✓ cierra esta ventana.' : e.texto;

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

  pintarValores();
  if (e.despues) temporizadores.push(setTimeout(() => ir(e.despues.estado), e.despues.ms));
}

function calibrarFlujo() {
  ir('flujo');
  if (globalThis.caso) {
    globalThis.caso.calibrar();
    return;
  }
  if (rpm > 0) {
    estado.textContent = 'El flujo no se calibra con la bomba en marcha: primero pon las revoluciones a cero.';
    return;
  }
  calibrado = true;
  medidas = { ...(medidas || ANTES_DE_GIRAR), flujo: 0 };
  pintarValores();
  estado.textContent = 'Flujo calibrado a cero.';
}

function cambiarOverride(activo) {
  override = activo;
  pintarValores();
  estado.textContent = activo
    ? 'Global override activado: alarmas desactivadas.'
    : 'Global override desactivado.';
}

function bloquear(activo) {
  bloqueado = activo;
  primeraLlave = false;
  esperandoS = false;
  pintarZonas(actual);
  pintarValores();
  estado.textContent = activo
    ? 'Sistema bloqueado. Toca el símbolo 1 y después el 2, o mantén pulsado 1 s el botón del candado.'
    : 'Sistema desbloqueado.';
}

function pulsarBloqueado(id) {
  if (id === 'llave-2' && primeraLlave) {
    bloquear(false);
    return;
  }
  primeraLlave = id === 'llave-1';
  estado.textContent = primeraLlave
    ? 'Ahora toca el símbolo 2.'
    : 'Sistema bloqueado. Toca el símbolo 1 y después el 2, o mantén pulsado 1 s el botón del candado.';
}

// Textos del esquema de la unidad; PALP, que no figura en él, sale de los folletos de Getinge.
const TERAPIAS = {
  'vv-ecls': {
    nombre: 'v-v ECLS', titulo: 'Asistencia respiratoria', set: 'HLS Set Advanced 5.0',
    indicaciones: ['SDRA', 'Embolismo pulmonar', 'Shock séptico', 'Puente al trasplante de pulmón'],
    duracion: 'Hasta 30 días', lugar: 'UCI / Urgencias', transporte: 'Aire / tierra'
  },
  'va-ecls': {
    nombre: 'v-a ECLS', titulo: 'Asistencia cardiorrespiratoria', set: 'HLS Set Advanced 7.0',
    indicaciones: ['Fallo respiratorio con fallo cardíaco', 'Fallo circulatorio con fallo respiratorio'],
    duracion: 'Hasta 30 días', lugar: 'UCI / Sala de hemodinámica / Urgencias', transporte: 'Aire / tierra'
  },
  vad: {
    nombre: 'VAD', titulo: 'Asistencia cardíaca', set: 'ROTASSIST Set',
    indicaciones: ['Fallo postcardiotomía', 'Shock cardiogénico', 'Infarto de miocardio', 'Puente a la decisión o a la recuperación', 'Asistencia pre y postrasplante'],
    duracion: 'Hasta 30 días', lugar: 'UCI', transporte: 'Aire / tierra'
  },
  mecc: {
    nombre: 'MECC', titulo: 'Derivación cardiopulmonar', set: 'MECC Set · MECC-i Set (membrana QUADROX-iR y atrapaburbujas venoso, VBT)',
    indicaciones: ['CABG', 'AVR', 'Asistencia cardiopulmonar pre y postoperatoria'],
    duracion: 'Hasta 6 horas', lugar: 'Quirófano', transporte: 'No'
  },
  palp: {
    nombre: 'PALP', titulo: 'Protección pulmonar asistida por bomba', set: 'PALP Set 2.8',
    indicaciones: ['SDRA precoz', 'EPOC hipercápnica descompensada', 'Hipercapnia'],
    duracion: 'Hasta 30 días', lugar: 'UCI / Cuidados intermedios / Urgencias', transporte: 'Aire / tierra'
  }
};

function explicarTerapia(id) {
  const t = TERAPIAS[id];
  $('terapiaTexto').innerHTML = `<h2>${t.nombre === t.titulo ? t.nombre : `${t.nombre} · ${t.titulo}`}</h2><p class="set">${t.set}</p><ul>${t.indicaciones.map((i) => `<li>${i}</li>`).join('')}</ul>`
    + `<dl><div><dt>Duración</dt><dd>${t.duracion}</dd></div><div><dt>Lugar</dt><dd>${t.lugar}</dd></div><div><dt>Transporte</dt><dd>${t.transporte}</dd></div></dl>`;
  $('terapia').dataset.terapia = id;
  $('terapia').hidden = false;
  estado.textContent = `${t.nombre}: explicación debajo de la consola.`;
}
$('terapiaCerrar').addEventListener('click', () => { $('terapia').hidden = true; });

function pulsar(id, nombre = NOMBRES[id]) {
  if (bloqueado) {
    pulsarBloqueado(id);
    return;
  }
  if (id === 'bloqueo' && ESTADOS[actual].reloj) {
    bloquear(true);
    return;
  }
  const armado = esperandoS;
  esperandoS = false;
  const terapia = actual === 'thapps' && Object.hasOwn(TERAPIAS, id);
  if (terapia) explicarTerapia(id);
  if (globalThis.caso?.pulsar(id)) return;
  if (terapia) return;
  if (id === 's' && armado) {
    cambiarOverride(true);
    return;
  }
  if (id === 'silenciar') {
    if (override) cambiarOverride(false);
    else {
      esperandoS = true;
      estado.textContent = 'Global override: ahora pulsa el botón S de la consola (en el equipo real, los dos a la vez).';
    }
    return;
  }
  if (id === 'campana' && override) {
    estado.textContent = 'Con el global override activado, este botón queda deshabilitado.';
    return;
  }
  if (id === 'bloqueo-programado') {
    estado.textContent = 'System lock aparece desactivado y no se puede pulsar.';
    return;
  }
  if (actual === 'brillo') {
    const [sentido, ajuste] = id.split('-');
    if (ajuste) {
      const maximo = ajuste === 'brillo' ? BRILLO_MAX : VOLUMEN_MAX;
      sonidoLuz[ajuste] = Math.min(maximo, Math.max(1, sonidoLuz[ajuste] + (sentido === 'mas' ? 1 : -1)));
      pintarValores();
      estado.textContent = `${ajuste === 'brillo' ? 'Brillo' : 'Volumen'} ${sonidoLuz[ajuste]} de ${maximo}.`;
      return;
    }
    if (id === 'cancelar') sonidoLuz = { ...sonidoLuzPrevio };
  }
  if (id.startsWith('crono-')) {
    const crono = cronos[Number(id.slice(6)) - 1];
    alternarCrono(crono);
    estado.textContent = `${nombre} ${crono.desde === null ? 'parado' : 'en marcha'}.`;
    vigilarCronos();
    return;
  }
  if (id === 'cuenta') {
    if (cuentaAtras.vencida) estado.textContent = 'Para quitar la alarma, toca el símbolo de la cuenta atrás y confirma con ✓.';
    else if (!cuentaAtras.inicio) estado.textContent = 'Primero pon el tiempo de partida: toca el símbolo de la cuenta atrás.';
    else {
      alternarCrono(cuentaAtras);
      estado.textContent = `Cuenta atrás ${cuentaAtras.desde === null ? 'parada' : 'en marcha'}.`;
      vigilarCronos();
    }
    return;
  }
  if (actual === 'cuenta-atras') {
    if (id.startsWith('campo-')) {
      edicionCuenta.campo = id.slice(6);
      pintarValores();
      return;
    }
    if (id === 'mas' || id === 'menos') {
      const { campo } = edicionCuenta;
      const vueltas = CAMPOS_CUENTA[campo].max + 1;
      edicionCuenta[campo] = (edicionCuenta[campo] + (id === 'mas' ? 1 : -1) + vueltas) % vueltas;
      pintarValores();
      return;
    }
    if (id === 'aceptar') {
      const inicio = edicionCuenta.h * 3600 + edicionCuenta.min * 60 + edicionCuenta.s;
      // Confirmar sin cambiar nada no interrumpe una cuenta en marcha.
      if (inicio !== cuentaAtras.inicio || cuentaAtras.vencida) cuentaAtras = { inicio, vencida: false, ...cronoACero() };
      ir('cronometro');
      return;
    }
  }
  if (actual === 'grabacion') {
    if (id === 'intervalo-anterior' || id === 'intervalo-siguiente') {
      marcarIntervalo(grabacion.marcado + (id === 'intervalo-anterior' ? -1 : 1));
      estado.textContent = `Intervalo marcado: ${INTERVALOS[grabacion.marcado]}.`;
      return;
    }
    if (id === 'grabar') {
      if (!grabacion.activa) {
        ir('aviso-grabacion');
        return;
      }
      grabacion.activa = false;
      pintarValores();
      estado.textContent = 'Grabación detenida.';
      return;
    }
    if (id === 'exportar') {
      estado.textContent = 'La exportación a USB aparece desactivada y no se puede pulsar.';
      return;
    }
    if (id === 'aceptar') grabacion.intervalo = grabacion.marcado;
  }
  if (actual === 'aviso-grabacion' && id === 'aceptar') {
    grabacion.intervalo = grabacion.marcado;
    grabacion.activa = true;
    ir('grabacion');
    estado.textContent = `Grabación en curso, un dato cada ${INTERVALOS[grabacion.intervalo]}. El icono de la barra superior lo indica.`;
    return;
  }
  if (actual === 'bomba') {
    if (id === 'modo-rpm' || id === 'modo-lpm') {
      eleccion = id.slice(5);
      pintarValores();
      estado.textContent = `Modo ${eleccion.toUpperCase()} marcado. Confírmalo con ✓.`;
      return;
    }
    if (id === 'continuo') {
      estado.textContent = 'Pump mode: Continuous aparece desactivado y no se puede cambiar.';
      return;
    }
    if (id === 'aceptar') {
      cambiarModo(eleccion);
      ir(vista);
      estado.textContent = modo === 'lpm' ? 'Modo LPM: la rueda cambia los l/min.' : 'Modo RPM: la rueda cambia las revoluciones.';
      return;
    }
  }
  if (actual === 'calibracion-flujo' && id === 'aceptar') {
    calibrarFlujo();
    return;
  }
  if (id === 'encendido' && ESTADOS[actual].encendido) {
    estado.textContent = 'Para apagar, mantén pulsado 3 s el botón de encendido.';
    return;
  }
  const destino = ESTADOS[actual].botones?.[id];
  if (destino) ir(destino === 'vista' ? vista : destino);
  else if (rpm > 0 && ['alarma', 'campana'].includes(id)) estado.textContent = 'Para resetear la alarma de burbujas, primero pon las revoluciones a cero.';
  else estado.textContent = `${nombre}: todavía sin programar en este momento del simulador.`;
}

// El candado desbloquea manteniéndolo 1 s y el de encendido apaga manteniéndolo 3 s.
const PULSACION_LARGA = {
  bloqueo: { ms: MS_DESBLOQUEO, activa: () => bloqueado, accion: () => bloquear(false) },
  encendido: { ms: MS_APAGADO, activa: () => ESTADOS[actual].encendido && !bloqueado, accion: () => ir('apagado') }
};

// Toque corto o pulsación mantenida sobre el mismo botón.
function conPulsacionLarga(b, larga, corta) {
  let pulsacion = null;
  let ignorarClic = false;
  const empezar = () => {
    ignorarClic = false;
    clearTimeout(pulsacion);
    if (!larga.activa()) return;
    pulsacion = setTimeout(() => {
      ignorarClic = true; // el clic que llega al soltar no cuenta como pulsación corta.
      larga.accion();
    }, larga.ms);
  };
  const soltar = () => clearTimeout(pulsacion);
  b.addEventListener('pointerdown', empezar);
  ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((tipo) => b.addEventListener(tipo, soltar));
  b.addEventListener('keydown', (evento) => {
    if (!['Enter', ' '].includes(evento.key)) return;
    if (evento.repeat || larga.activa()) evento.preventDefault();
    if (!evento.repeat) empezar();
  });
  b.addEventListener('keyup', (evento) => {
    const enEspera = pulsacion !== null && !ignorarClic && larga.activa() && ['Enter', ' '].includes(evento.key);
    soltar();
    if (!enEspera) return;
    evento.preventDefault();
    corta();
  });
  b.addEventListener('contextmenu', (evento) => evento.preventDefault());
  b.addEventListener('click', () => {
    if (!ignorarClic) corta();
    ignorarClic = false;
  });
}

document.querySelectorAll('[data-boton]').forEach((b) => {
  const id = b.dataset.boton;
  if (PULSACION_LARGA[id]) conPulsacionLarga(b, PULSACION_LARGA[id], () => pulsar(id));
  else b.addEventListener('click', () => pulsar(id));
});
$('reiniciar').addEventListener('click', () => {
  desenchufada = false;
  sonidoLuz = { ...AJUSTES_DE_FABRICA };
  grabacion = { ...GRABACION_DE_FABRICA };
  historial = [];
  ir('apagado');
});
$('red').addEventListener('click', () => {
  desenchufada = !desenchufada;
  pintarValores();
  estado.textContent = desenchufada ? 'Desconectada de la red: la consola sigue con la batería.' : 'Conectada a la red.';
});

const rueda = $('rueda');
let arrastre = null;
let rpmAlPulsar = null;
let restoRaton = 0;

function anguloDe(evento) {
  const caja = rueda.getBoundingClientRect();
  return Math.atan2(evento.clientY - caja.top - caja.height / 2, evento.clientX - caja.left - caja.width / 2) * (180 / Math.PI);
}

// Acumula recorrido hasta completar saltos de 10 rpm y devuelve lo que sobra.
function girarAcumulado(total) {
  const saltos = Math.trunc(total / 10) * 10;
  if (saltos) girar(saltos);
  return total - saltos;
}

rueda.addEventListener('pointerdown', (evento) => {
  evento.preventDefault();
  rueda.focus();
  rueda.setPointerCapture(evento.pointerId);
  rpmAlPulsar = rpm;
  arrastre = { angulo: anguloDe(evento), resto: 0 };
});
rueda.addEventListener('pointermove', (evento) => {
  if (!arrastre) return;
  const angulo = anguloDe(evento);
  const giro = ((angulo - arrastre.angulo + 540) % 360) - 180;
  arrastre.angulo = angulo;
  arrastre.resto = girarAcumulado(arrastre.resto + giro / GRADOS_POR_RPM);
});
['pointerup', 'pointercancel'].forEach((tipo) => rueda.addEventListener(tipo, () => { arrastre = null; }));
rueda.addEventListener('click', () => {
  if (rpmAlPulsar === null || rpmAlPulsar === rpm) estado.textContent = 'Gira la rueda arrastrando en círculo, con la rueda del ratón o con las flechas del teclado.';
  rpmAlPulsar = null;
});
rueda.addEventListener('wheel', (evento) => {
  evento.preventDefault();
  const pixeles = evento.deltaMode === 1 ? evento.deltaY * 33 : evento.deltaY;
  restoRaton = girarAcumulado(restoRaton - pixeles / 2);
}, { passive: false });
rueda.addEventListener('keydown', (evento) => {
  const salto = { ArrowUp: 10, ArrowRight: 10, ArrowDown: -10, ArrowLeft: -10, PageUp: 100, PageDown: -100 }[evento.key];
  if (!salto) return;
  evento.preventDefault();
  girar(salto);
});

// Precarga para que no haya parpadeo al cambiar de pantalla.
['no', 'si', 'si-oscuro'].forEach((n) => { new Image().src = `assets/override-${n}.png`; });
['ventana-bloqueo', 'bomba-lpm', 'grabacion-aviso', 'grabacion-en-curso', 'pantalla-bateria-red-fuera', 'menu-bateria', 'boton-bateria', 'burbuja-arterial'].forEach((n) => { new Image().src = `assets/${n}.jpg`; });
Object.values(ESTADOS).forEach((e) => {
  if (e.pantalla) new Image().src = e.pantalla;
  if (e.pantalla && e.reloj && !e.limpia) new Image().src = e.pantalla.replace('.jpg', '-vivo.jpg');
});

ir('apagado');

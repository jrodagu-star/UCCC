/* Calentador Maquet HU 35 sobre la foto del equipo. Funcionamiento según el manual de Getinge
   (MCP-GA-10000708); el calentamiento va acelerado para no esperar los 5-10 minutos reales. */
(() => {
const raiz = document.querySelector('#calentador');
if (!raiz) return;

const PASO = 0.1;
/* La columna va de 0 (marca inferior) a 1 (marca superior): sube al encender y baja al apagar. */
const st = {
  fase: 'off', t: 0, real: 25.3, consigna: 35, nivel: 0, agua: 1,
  espera38: false, armado: 0, sujeto38: false, silencio: 0, aviso: '', tAviso: 0, reloj: 0,
};

// Matriz de 5x7 de la pantalla: cinco columnas por carácter, bit 0 arriba.
const LETRAS = {
  ' ': '0000000000', '!': '00005f0000', '-': '0808080808', '.': '0060600000', '>': '0041221408', '?': '0201510906',
  '°': '0006090906', 0: '3e5149453e', 1: '00427f4000', 2: '4261514946', 3: '2141454b31', 4: '1814127f10',
  5: '2745454539', 6: '3c4a494930', 7: '0171090503', 8: '3649494936', 9: '064949291e', A: '7e1111117e',
  B: '7f49494936', C: '3e41414122', E: '7f49494941', F: '7f09090901', G: '3e4149497a', H: '7f0808087f',
  I: '00417f4100', K: '7f08142241', L: '7f40404040', M: '7f020c027f', N: '7f0408107f', O: '3e4141413e',
  P: '7f09090906', R: '7f09192946', S: '4649494931', T: '01017f0101', U: '3f4040403f', V: '1f2040201f',
  W: '3f4038403f', Y: '0708700807',
};
const SEGMENTOS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcfgd'];
const VISORES = { real: { x: [467, 524, 581], y: 92, h: 52 }, consigna: { x: [470, 527, 583], y: 400, h: 51 } };

const coma = (n) => n.toFixed(1).replace('.', ',');

function visor(id, v) {
  const h = v.h, m = h / 2;
  const trazos = {
    a: [3, 0, 24, 0], b: [27, 3, 27, m - 3], c: [27, m + 3, 27, h - 3], d: [3, h, 24, h],
    e: [0, m + 3, 0, h - 3], f: [0, 3, 0, m - 3], g: [3, m, 24, m],
  };
  return v.x.map((x, i) => `<g data-visor="${id}" data-cifra="${i}" transform="matrix(1 0 ${-9 / h} 1 ${x} ${v.y})">` +
    Object.entries(trazos).map(([s, [x1, y1, x2, y2]]) => `<line class="seg" data-s="${s}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`).join('') +
    (i === 1 ? `<circle class="seg punto" cx="35" cy="${h}" r="3.6"/>` : '') + '</g>').join('');
}

function rotor() {
  const punto = (g) => `${796 + 100 * Math.cos(g * Math.PI / 180)} ${756 + 100 * Math.sin(g * Math.PI / 180)}`;
  let aspas = '';
  for (let g = 0; g < 360; g += 45) aspas += `<path d="M796 756 L${punto(g)} L${punto(g + 22)} Z"/>`;
  return aspas;
}

function tecla(id, nombre, forma) {
  return forma.replace('/>', ` class="hk" data-k="${id}" role="button" tabindex="0" aria-label="${nombre}"/>`);
}

raiz.innerHTML = `
  <p class="gas-label">Calentador · Maquet HU 35</p>
  <svg class="hu35" viewBox="0 0 1041 966" aria-label="Panel del calentador Maquet HU 35">
    <defs>
      <linearGradient id="huAgua"><stop offset="0" stop-color="#8f5a08"/><stop offset=".42" stop-color="#f4bd3a"/><stop offset="1" stop-color="#b57812"/></linearGradient>
      <clipPath id="huCupula"><path d="M706 756 A90 84 0 0 1 886 756 Z"/></clipPath>
    </defs>
    <image href="assets/calentador-hu35.jpg?v=20261227d" width="1041" height="966"/>
    <path id="huNivel" fill="url(#huAgua)" opacity=".88"/>
    <path d="M136 125H180M140 410H184" stroke="#1d1a55" stroke-width="3"/>
    ${visor('real', VISORES.real)}${visor('consigna', VISORES.consigna)}
    <path id="huTexto" fill="#14321f"/>
    <circle id="huPiloto" cx="276" cy="269" r="8"/>
    <g clip-path="url(#huCupula)"><g id="huRotor">${rotor()}</g></g>
    <circle id="huHundido" cx="536" cy="861" r="21"/>
    ${tecla('power', 'Encender o apagar', '<circle cx="536" cy="861" r="60"/>')}
    ${tecla('test', 'Test de funcionamiento', '<rect x="743" y="232" width="78" height="74" rx="10"/>')}
    ${tecla('silencio', 'Silenciar alarma', '<rect x="848" y="232" width="78" height="74" rx="10"/>')}
    ${tecla('subir', 'Subir temperatura', '<rect x="743" y="382" width="78" height="77" rx="10"/>')}
    ${tecla('mas38', 'Habilitar más de 38 grados', '<rect x="849" y="382" width="78" height="77" rx="10"/>')}
    ${tecla('bajar', 'Bajar temperatura', '<rect x="746" y="492" width="77" height="76" rx="10"/>')}
  </svg>
  <p class="hu-estado" id="huEstado" role="status"></p>
  <p class="hu-nivel" id="huNivelTexto"></p>
  <div class="hu-botones">
    <button class="btn sm" id="huLlenar" type="button">Añadir agua</button>
    <button class="btn sm" id="huVaciar" type="button">Quitar agua</button>
  </div>`;

const q = (s) => raiz.querySelector(s);
const encendido = () => st.fase !== 'off';
const faltaAgua = () => st.agua < 0;
const alarma = () => st.fase === 'marcha' && (st.espera38 || faltaAgua());
const avisar = (texto) => { st.aviso = texto; st.tAviso = 5; };

function pantalla() {
  if (st.fase === 'off') return '';
  if (st.fase === 'test') return 'FUNCTION. TEST';
  if (st.fase === 'ok') return 'FUNCTION.TEST OK';
  if (st.espera38) return Math.floor(st.reloj / 1.5) % 2 ? 'ENABLE KEY ->' : 'SET VALUE >38°C';
  if (faltaAgua()) return 'WATER LEVEL!?';
  if (st.real < st.consigna - 0.05) return 'WARMING-UP TIME';
  const vatios = st.real > st.consigna + 0.05 ? 0 : Math.round((st.real - 30) * 14);
  return 'HEAT EMISS.' + String(vatios).padStart(3) + ' W';
}

function puntos(texto) {
  let d = '';
  [...texto].forEach((letra, i) => {
    const hex = LETRAS[letra] || LETRAS[' '];
    for (let col = 0; col < 5; col++) {
      const bits = parseInt(hex.substr(col * 2, 2), 16);
      for (let fila = 0; fila < 7; fila++) {
        if (bits & (1 << fila)) d += `M${(364 + i * 21 + col * 3.5).toFixed(1)} ${(253 + fila * 4.75).toFixed(2)}h3.5v4.75h-3.5z`;
      }
    }
  });
  return d;
}

function estado() {
  if (st.tAviso > 0) return st.aviso;
  if (st.fase === 'off') return 'Apagado. Pulsa el botón redondo para encenderlo.';
  if (st.fase !== 'marcha') return 'Test de seguridad en curso…';
  const sonido = st.silencio > 0 ? ' Aviso acústico silenciado 10 min.' : ' Suena el aviso acústico.';
  if (st.espera38) return 'Consigna por encima de 38 °C: confirma con la tecla >38°C.' + sonido;
  if (faltaAgua()) return 'Alarma: falta agua. Apaga el calentador y rellénalo.' + sonido;
  if (st.real < st.consigna - 0.05) return `Calentando hasta ${coma(st.consigna)} °C (tiempo acelerado).`;
  if (st.real > st.consigna + 0.05) return 'Enfriando de forma pasiva: el equipo no enfría.';
  return `Temperatura alcanzada: ${coma(st.consigna)} °C.`;
}

let pintado = '';
function pintar() {
  const test = st.fase === 'test';
  const lecturas = { real: st.real, consigna: st.consigna };
  const texto = pantalla();
  const y = 410 - st.nivel * 285;
  const clave = [st.fase, st.real.toFixed(1), st.consigna.toFixed(1), texto, y.toFixed(1), st.agua, alarma(), estado()].join('|');
  if (clave === pintado) return;
  pintado = clave;
  Object.entries(lecturas).forEach(([id, valor]) => {
    const cifras = !encendido() ? '' : test ? '888' : String(Math.round(valor * 10)).padStart(3, '0');
    raiz.querySelectorAll(`[data-visor="${id}"]`).forEach((g, i) => {
      const activos = cifras ? SEGMENTOS[+cifras[i]] : '';
      g.querySelectorAll('line').forEach(l => l.classList.toggle('luz', activos.includes(l.dataset.s)));
      g.querySelector('.punto')?.classList.toggle('luz', !!cifras);
    });
  });
  q('#huTexto').setAttribute('d', puntos(texto));
  const x = 138 + (y - 70) / 78;
  q('#huNivel').setAttribute('d', `M${x} ${y}h39L${182} 446Q${164} 466 ${142} 446Z`);
  q('#huPiloto').classList.toggle('luz', test || alarma());
  q('#huRotor').classList.toggle('gira', encendido());
  q('#huHundido').classList.toggle('luz', encendido());
  q('#huEstado').textContent = estado();
  q('#huEstado').classList.toggle('alarma', alarma());
  q('#huNivelTexto').textContent = faltaAgua() ? 'Nivel de agua por debajo de la marca inferior.'
    : !encendido() ? 'Al encender, la columna de agua sube desde la marca inferior.'
      : st.nivel < st.agua - 0.005 ? 'El agua está subiendo…'
        : st.nivel < 0.99 ? 'Nivel de agua bajo: la columna no llega a la marca superior.'
          : 'Nivel de agua correcto: la columna llega arriba.';
}

function paso() {
  st.reloj += PASO;
  st.t += PASO;
  st.tAviso = Math.max(0, st.tAviso - PASO);
  st.silencio = Math.max(0, st.silencio - PASO);
  if (!st.sujeto38) st.armado = Math.max(0, st.armado - PASO);
  const destino = encendido() ? st.agua : Math.min(st.agua, 0);
  st.nivel += Math.max(-0.03, Math.min(0.016, destino - st.nivel));
  if (st.fase === 'test' && st.t >= 3) { st.fase = 'ok'; st.t = 0; }
  else if (st.fase === 'ok' && st.t >= 1.5) st.fase = 'marcha';
  if (st.fase === 'off') st.real = Math.max(Math.min(st.real, 25.3), st.real - 0.03 * PASO);
  else if (st.fase === 'marcha' && !st.espera38) {
    st.real = st.real < st.consigna ? Math.min(st.consigna, st.real + 0.25 * PASO) : Math.max(st.consigna, st.real - 0.04 * PASO);
  }
  pintar();
}

function mover(signo) {
  if (st.fase !== 'marcha') return;
  const nueva = Math.round(st.consigna * 10 + signo) / 10;
  if (nueva < 33 || nueva > 39) return;
  if (signo > 0 && nueva > 38) {
    if (st.armado <= 0) { avisar('Por encima de 38 °C hay que pulsar a la vez >38°C y la flecha arriba.'); return; }
    st.armado = 3;
  }
  st.consigna = nueva;
  st.tAviso = 0;
  if (st.consigna <= 38) st.espera38 = false;
}

const ACCIONES = {
  power() {
    st.fase = encendido() ? 'off' : 'test';
    st.t = st.silencio = st.armado = st.tAviso = 0;
    st.espera38 = st.consigna > 38;
  },
  test() { if (st.fase === 'marcha') { st.fase = 'test'; st.t = 0; } },
  silencio() { if (alarma()) st.silencio = 600; },
  subir: () => mover(1),
  bajar: () => mover(-1),
  mas38() {
    if (st.fase !== 'marcha') return;
    if (st.espera38) st.espera38 = false;
    else st.armado = 3;
  },
};
function pulsar(id) { ACCIONES[id](); pintar(); }

let espera, repeticion;
const soltar = () => { clearTimeout(espera); clearInterval(repeticion); st.sujeto38 = false; };
raiz.querySelectorAll('.hk').forEach(k => {
  const id = k.dataset.k;
  k.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    soltar();
    if (id === 'mas38') st.sujeto38 = true;
    pulsar(id);
    if (id === 'subir' || id === 'bajar') espera = setTimeout(() => { repeticion = setInterval(() => pulsar(id), 120); }, 500);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => k.addEventListener(n, soltar));
  k.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pulsar(id); } });
});

q('#huLlenar').onclick = () => {
  if (encendido()) avisar('El manual pide rellenar con el calentador apagado y desenchufado.');
  else st.agua = 1;
  pintar();
};
q('#huVaciar').onclick = () => { st.agua = Math.max(-0.15, st.agua - 0.4); pintar(); };

pintar();
setInterval(paso, PASO * 1000);
})();

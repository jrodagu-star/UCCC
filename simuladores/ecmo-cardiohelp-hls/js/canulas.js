(() => {
  const raiz = document.getElementById('selector');
  if (!raiz) return;

  const MM = { 13: '4,3', 15: '5,0', 17: '5,7', 19: '6,3', 21: '7,0', 23: '7,7', 25: '8,3', 29: '9,7' };
  const SERIES = {
    PAS: { largo: 15, frs: [13, 15, 17, 19, 21, 23], perforada: 1, orificios: {}, arterial: true },
    PAL: { largo: 23, frs: [15, 17, 19, 21, 23], perforada: 1, orificios: {}, arterial: true },
    PVS: { largo: 38, frs: [19, 21, 23, 25], perforada: 10, orificios: { 19: 12, 21: 12, 23: 16, 25: 20 } },
    PVL: { largo: 55, frs: [21, 23, 25, 29], perforada: 20, orificios: { 21: 20, 23: 20, 25: 24, 29: 32 } },
  };

  const VASOS = {
    vfd: 'Vena femoral derecha',
    vfi: 'Vena femoral izquierda',
    afi: 'Arteria femoral izquierda',
    vyd: 'Vena yugular interna derecha',
  };

  /* Recorridos sobre el esquema: desde el conector, fuera de la piel, hasta la punta. */
  const DESDE = {
    vfd: [[80, 535], [122, 482], [134, 452], [165, 385]],
    vfi: [[262, 555], [230, 495], [212, 450], [178, 385]],
    afi: [[300, 535], [250, 482]],
    vyd: [[95, 68], [148, 102], [160, 135], [165, 150]],
  };
  const via = (vaso, ...puntos) => [...DESDE[vaso], ...puntos];

  const ELSO_VV = 'ELSO: en un varón de 180 cm suele bastar un drenaje de 25 Fr; en insuficiencia respiratoria grave, unos 29 Fr.';
  const ELSO_ART = 'ELSO: 15–17 Fr suele bastar; 19–21 Fr solo si se necesita más flujo. A más calibre, más riesgo de isquemia.';

  const retornoArterial = () => ({
    rol: 'retorno', vaso: 'afi', nota: ELSO_ART,
    series: {
      PAS: { punta: 'arteria ilíaca', via: via('afi', [236, 455], [226, 440]) },
      PAL: { punta: 'ilíaca, cerca de la aorta', via: via('afi', [225, 440], [198, 392]) },
    },
  });
  const retornoYugular = () => ({
    rol: 'retorno', vaso: 'vyd',
    series: {
      PAS: { punta: 'vena cava superior', via: via('vyd', [165, 170]) },
      PAL: { punta: 'unión cava superior–aurícula derecha', via: via('vyd', [166, 198]) },
      PVS: { punta: 'cava superior–aurícula derecha, sin introducirla entera', via: via('vyd', [167, 204]) },
    },
  });
  const drenajeFemoralCentral = nota => ({
    rol: 'drenaje', vaso: 'vfd', nota,
    series: {
      PVL: { punta: 'unión cava inferior–aurícula derecha (o cava superior según protocolo)', via: via('vfd', [168, 340], [168, 262], [171, 222]) },
      PVS: { punta: 'aurícula derecha, en pacientes de baja estatura', via: via('vfd', [168, 340], [168, 262], [169, 240]) },
    },
  });

  const CONFIGS = {
    'VV': {
      texto: 'Soporte respiratorio: un drenaje venoso y retorno venoso.',
      accesos: {
        'Femoro-yugular': {
          canulas: [{
            rol: 'drenaje', vaso: 'vfd', nota: ELSO_VV,
            series: {
              PVL: { punta: 'cava inferior, a 10 cm o más de la punta de retorno', via: via('vfd', [167, 340], [167, 290]) },
              PVS: { punta: 'cava inferior, en pacientes de baja estatura', via: via('vfd', [167, 340], [167, 305]) },
            },
          }, retornoYugular()],
        },
        'Femoro-femoral': {
          aviso: 'Deja 10–15 cm o más entre las dos puntas. La de 55 cm tiene orificios en sus últimos 20 cm y parte del retorno puede salir en la cava inferior: comprueba la posición por eco y vigila la SvO₂ preoxigenador.',
          canulas: [{
            rol: 'drenaje', vaso: 'vfd', nota: ELSO_VV + ' Con 38 cm el máximo es 25 Fr.',
            series: { PVS: { punta: 'cava inferior', via: via('vfd', [163, 345], [163, 322]) } },
          }, {
            rol: 'retorno', vaso: 'vfi',
            series: { PVL: { punta: 'aurícula derecha', via: via('vfi', [173, 340], [173, 262], [173, 224]) } },
          }],
        },
      },
    },
    'VA': {
      texto: 'Soporte circulatorio y respiratorio: drenaje venoso y retorno arterial.',
      accesos: {
        'Femoro-femoral': {
          distal: true,
          aviso: 'ELSO prefiere vena y arteria en piernas distintas, con la venosa en la derecha. Controla la saturación en la mano derecha por la posible hipoxemia diferencial.',
          canulas: [drenajeFemoralCentral(), retornoArterial()],
        },
        'Yugulo-femoral': {
          distal: true,
          aviso: 'Controla la saturación en la mano derecha por la posible hipoxemia diferencial.',
          canulas: [{
            rol: 'drenaje', vaso: 'vyd',
            series: { PVS: { punta: 'aurícula derecha', via: via('vyd', [168, 192], [171, 225]) } },
          }, retornoArterial()],
        },
      },
    },
    'V-VA': {
      texto: 'Un drenaje venoso y dos retornos, arterial y venoso. Se añade el retorno yugular a un VA cuando la parte superior del cuerpo está mal oxigenada.',
      accesos: {
        'Femoral + yugular': {
          distal: true,
          canulas: [drenajeFemoralCentral(), retornoArterial(), retornoYugular()],
        },
      },
    },
    'VV-A': {
      texto: 'Dos drenajes venosos y retorno arterial. Se añade el segundo drenaje cuando el flujo con uno no basta.',
      accesos: {
        'Femoral + yugular': {
          distal: true,
          canulas: [drenajeFemoralCentral(), {
            rol: 'drenaje', vaso: 'vyd',
            series: { PVS: { punta: 'vena cava superior', via: via('vyd', [165, 178]) } },
          }, retornoArterial()],
        },
      },
    },
  };

  const estado = { config: 'VV', acceso: {}, serie: {}, fr: {}, diametro: {}, sexo: '', edad: 0, calculado: false };
  const accesoActual = () => {
    const accesos = CONFIGS[estado.config].accesos;
    return accesos[estado.acceso[estado.config]] ? estado.acceso[estado.config] : Object.keys(accesos)[0];
  };
  const clave = c => `${estado.config}/${accesoActual()}/${c.rol}/${c.vaso}`;
  const serieDe = c => estado.serie[clave(c)] || Object.keys(c.series)[0];
  const frDe = c => {
    const fr = estado.fr[clave(c)];
    return SERIES[serieDe(c)].frs.includes(fr) && ajuste(fr, c.vaso) !== 'no' ? fr : sugerido(c);
  };
  /* French = 3 × mm: con fr > 3·D no cabe y con fr > 2·D pasa de dos tercios del vaso. */
  function ajuste(fr, vaso) {
    const d = diametroDe(vaso);
    if (!d) return '';
    if (fr > 3 * d + 1e-9) return 'no';
    return fr > 2 * d + 1e-9 ? 'justa' : 'bien';
  }
  const modelo = (serie, fr) => `${serie} ${fr}${SERIES[serie].largo}`;

  /* Medias en adultos, en mm. Arteria femoral común: Sandgren 1999. Vena femoral común: Fronek 2001,
     que publica sexo y edad por separado (global 11,84). Yugular interna derecha, anteroposterior: sin
     diferencia por sexo en J Cukurova Anesth Surg 9(3):612. */
  const ARTERIA = [
    { hasta: 32, texto: '18–32', hombre: 9.0, mujer: 7.5 },
    { hasta: 53, texto: '33–53', hombre: 10.0, mujer: 8.2 },
    { hasta: 100, texto: '54 o más', hombre: 10.4, mujer: 9.2 },
  ];
  const VENA_SEXO = { hombre: 12.9, mujer: 11.22 }, VENA_GLOBAL = 11.84;
  const VENA_EDAD = [
    { hasta: 49, texto: '18–49', media: 12.14 },
    { hasta: 59, texto: '50–59', media: 12.15 },
    { hasta: 69, texto: '60–69', media: 11.61 },
    { hasta: 100, texto: '70 o más', media: 11.21 },
  ];
  const YUGULAR = [
    { hasta: 50, texto: '18–50', media: 8.67 },
    { hasta: 100, texto: '51 o más', media: 10.64 },
  ];
  const redondo = n => Math.round(n * 10) / 10;
  const coma = n => String(redondo(n)).replace('.', ',');
  const tramo = (tabla, edad) => tabla.find(t => edad <= t.hasta);
  const venaFemoral = (sexo, fila) => redondo(VENA_SEXO[sexo] + fila.media - VENA_GLOBAL);
  const pacienteValido = () => Boolean(estado.sexo) && estado.edad >= 18 && estado.edad <= 100;

  function referencia(vaso) {
    if (!estado.calculado || !pacienteValido()) return 0;
    if (vaso === 'afi') return tramo(ARTERIA, estado.edad)[estado.sexo];
    if (vaso === 'vyd') return redondo(tramo(YUGULAR, estado.edad).media);
    return venaFemoral(estado.sexo, tramo(VENA_EDAD, estado.edad));
  }
  const diametroDe = vaso => estado.diametro[vaso] || referencia(vaso);

  /* El mayor de la serie dentro de dos tercios del vaso; en la arteria, además, sin pasar de 17 Fr. */
  function sugerido(c) {
    const d = diametroDe(c.vaso);
    if (!estado.calculado || !d) return null;
    const tope = c.vaso === 'afi' ? Math.min(2 * d, 17) : 2 * d;
    return SERIES[serieDe(c)].frs.filter(fr => fr <= tope + 1e-9).pop() || null;
  }

  const NS = 'http://www.w3.org/2000/svg';
  function el(padre, tag, attrs = {}, texto) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (texto !== undefined) n.textContent = texto;
    padre.appendChild(n);
    return n;
  }
  const trazo = puntos => 'M' + puntos.map(p => p.join(' ')).join(' L');

  function puntosFinales(puntos, largo, paso) {
    const salida = [];
    let recorrido = 0, siguiente = 2;
    for (let i = puntos.length - 1; i > 0 && siguiente <= largo; i--) {
      const [ax, ay] = puntos[i], [bx, by] = puntos[i - 1];
      const tramo = Math.hypot(bx - ax, by - ay);
      while (siguiente <= largo && siguiente <= recorrido + tramo) {
        const t = (siguiente - recorrido) / tramo;
        salida.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
        siguiente += paso;
      }
      recorrido += tramo;
    }
    return salida;
  }

  function dibujarPaciente(svg) {
    el(svg, 'path', { class: 'sel-cuerpo', d: 'M150 62 C132 46 140 6 180 6 C220 6 228 46 210 62 L212 100 C240 112 290 118 300 150 L318 300 L296 304 L270 185 L262 330 L276 470 L288 610 L206 610 L184 500 L176 500 L154 610 L72 610 L84 470 L98 330 L90 185 L64 304 L42 300 L60 150 C70 118 120 112 148 100 Z' });
    el(svg, 'path', { class: 'sel-corazon', d: 'M160 196 C190 178 232 205 226 236 C222 262 188 270 166 252 C150 236 146 208 160 196 Z' });
    el(svg, 'path', { class: 'sel-diafragma', d: 'M100 278 Q180 250 260 278' });
    const vasos = [
      ['art', 'M196 206 C196 170 214 176 208 214 L190 262 L188 375 L226 440 L250 482 L258 610'],
      ['art', 'M188 375 L142 442 L106 482 L102 610'],
      ['ven', 'M146 88 L160 135 L166 175 L169 226'],
      ['ven', 'M214 88 L196 135 L166 165'],
      ['ven', 'M169 226 L167 300 L165 385 L134 452 L122 482 L116 610'],
      ['ven', 'M165 385 L212 450 L230 482 L240 610'],
    ];
    for (const [tipo, d] of vasos) el(svg, 'path', { class: 'sel-vaso ' + tipo, d });
    const rotulos = [
      [8, 20, 'Derecha del paciente'], [352, 20, 'Izquierda', 'end'],
      [132, 178, 'VCS', 'end'], [234, 226, 'AD / corazón'], [146, 352, 'VCI', 'end'], [203, 330, 'Aorta'],
    ];
    for (const [x, y, texto, ancla] of rotulos) el(svg, 'text', { x, y, class: 'sel-rotulo', 'text-anchor': ancla || 'start' }, texto);
  }

  const ROTULOS = { vfd: [2, 428], vfi: [252, 428], afi: [252, 428], vyd: [2, 84] };

  function rotular(g, c, i) {
    const serie = serieDe(c), fr = frDe(c), d = diametroDe(c.vaso);
    const [x, y] = ROTULOS[c.vaso];
    const lineas = [
      `${i + 1} · ${serie}${fr ? ` ${fr} Fr` : ''}`,
      fr ? `Ø ${MM[fr]} mm` : 'Ø sin elegir',
      `Largo ${SERIES[serie].largo} cm`,
    ];
    if (d) lineas.push(`Vaso ${estado.diametro[c.vaso] ? '' : '≈ '}${coma(d)} mm`);
    el(g, 'rect', { class: 'sel-caja', x, y, width: 106, height: 8 + lineas.length * 14, rx: 7 });
    lineas.forEach((texto, n) => el(g, 'text', { class: 'sel-dato' + (n ? '' : ' titulo'), x: x + 7, y: y + 16 + n * 14 }, texto));
  }

  function dibujarCanula(svg, c, i) {
    const serie = serieDe(c), s = SERIES[serie], fr = frDe(c);
    const puntos = c.series[serie].via;
    const grosor = 3 + (fr || 19) / 6;
    const g = el(svg, 'g', { class: 'sel-canula ' + c.rol, 'data-i': i });
    el(g, 'path', { class: 'sel-tubo', d: trazo(puntos), 'stroke-width': grosor });
    el(g, 'path', { class: 'sel-flujo', d: trazo(puntos), 'stroke-width': Math.max(1.5, grosor / 3) });
    const perforada = Math.max(8, s.perforada * 6);
    for (const [cx, cy] of puntosFinales(puntos, perforada, s.arterial ? 5 : 9)) el(g, 'circle', { class: 'sel-orificio', cx, cy, r: 1.8 });
    const [x, y] = puntos[0];
    el(g, 'circle', { class: 'sel-conector', cx: x, cy: y, r: 11 });
    el(g, 'text', { class: 'sel-num', x, y: y + 4.5, 'text-anchor': 'middle' }, i + 1);
    el(g, 'title', {}, `${i + 1}. ${serie} en ${VASOS[c.vaso].toLowerCase()}`);
    rotular(g, c, i);
    g.addEventListener('click', () => {
      const ficha = raiz.querySelector(`.sel-ficha[data-i="${i}"]`);
      ficha.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      ficha.classList.add('destacada');
      setTimeout(() => ficha.classList.remove('destacada'), 1200);
    });
  }

  function dibujarPerfusion(svg) {
    const puntos = [[300, 575], [256, 545], [258, 600]];
    el(svg, 'path', { class: 'sel-distal', d: trazo(puntos) });
    el(svg, 'text', { x: 352, y: 630, class: 'sel-rotulo', 'text-anchor': 'end' }, 'Perfusión distal (6–8 Fr)');
  }

  const boton = (texto, activo, datos) => `<button type="button" aria-pressed="${activo}" ${datos}>${texto}</button>`;

  function eleccion(c, i) {
    const serie = serieDe(c), s = SERIES[serie], fr = frDe(c), d = diametroDe(c.vaso), propuesto = sugerido(c);
    const calibres = s.frs.map(f => {
      const a = ajuste(f, c.vaso);
      return boton(`${f} Fr`, f === fr, `class="${a}${f === propuesto ? ' sugerido' : ''}" data-fr="${f}" data-i="${i}"${a === 'no' ? ' disabled' : ''}`);
    }).join('');
    const orificios = s.arterial ? '2 orificios laterales' : fr ? `${s.orificios[fr]} orificios` : `${Math.min(...Object.values(s.orificios))} a ${Math.max(...Object.values(s.orificios))} orificios`;
    const datos = [
      ['Modelo', fr ? modelo(serie, fr) : 'elige el calibre'],
      ['Diámetro externo', fr ? `${fr} Fr (${MM[fr]} mm)` : '—'],
      ['Longitud de inserción', `${s.largo} cm`],
      ['Zona perforada', `${s.perforada} cm, ${orificios}`],
      ['Conector', s.arterial ? '3/8" con Luer lock' : '3/8"'],
      ['Kit de inserción', s.arterial ? 'PIK 100 (guía 100 cm)' : 'PIK 150 (guía 150 cm)'],
    ];
    const sinSitio = d && s.frs.every(f => ajuste(f, c.vaso) === 'no');
    const regla = c.vaso === 'afi' ? 'el mayor dentro de dos tercios del vaso, sin pasar de 17 Fr' : 'el mayor dentro de dos tercios del vaso';
    const consejo = !estado.calculado || !d ? '' : propuesto
      ? `<p class="sel-sugerencia">★ Sugerido: <b>${modelo(serie, propuesto)}</b>, ${regla}.</p>`
      : '<p class="aviso">Ningún calibre de esta serie queda dentro de dos tercios del vaso.</p>';
    return `${d ? `<p class="sel-maximo">Vaso ${coma(d)} mm (${estado.diametro[c.vaso] ? 'medido' : 'estimado por sexo y edad'}) · máximo ${Math.floor(3 * d + 1e-9)} Fr · dos tercios: hasta ${Math.floor(2 * d + 1e-9)} Fr</p>` : ''}
      ${consejo}
      <div class="sel-grupo sel-calibres" role="group" aria-label="Calibre">${calibres}</div>
      ${sinSitio ? '<p class="aviso">Ningún calibre de esta serie cabe en un vaso de ese diámetro.</p>' : ''}
      <dl>${datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  }

  function ficha(c, i) {
    const serie = serieDe(c);
    const tipos = Object.keys(c.series).map(n => boton(`<b>${n}</b> ${SERIES[n].largo} cm`, n === serie, `data-serie="${n}" data-i="${i}"`)).join('');
    return `<article class="sel-ficha ${c.rol}" data-i="${i}">
      <header><span class="sel-badge">${i + 1}</span><div><h4>${c.rol}</h4><strong>${VASOS[c.vaso]}</strong></div></header>
      <p class="sel-punta">Punta: ${c.series[serie].punta}.</p>
      <div class="sel-grupo" role="group" aria-label="Tipo de cánula">${tipos}</div>
      <label class="sel-diametro">Diámetro del vaso por eco (mm)
        <input type="number" inputmode="decimal" min="1" max="40" step="0.1" data-vaso="${c.vaso}" value="${estado.diametro[c.vaso] || ''}" placeholder="${referencia(c.vaso) ? `≈ ${coma(referencia(c.vaso))}` : 'mm'}"></label>
      <div class="sel-eleccion">${eleccion(c, i)}</div>
      ${c.nota ? `<p class="sel-nota">${c.nota}</p>` : ''}
    </article>`;
  }

  function tablaNormal(titulo, columnas, filas, nota) {
    return `<div><h4>${titulo}</h4><div class="tabla-hls"><table>
      <thead><tr><th scope="col">Edad (años)</th>${columnas.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${filas.map(([texto, celdas]) => `<tr><th scope="row">${texto}</th>${celdas.map(([v, marcada]) => `<td${marcada ? ' class="paciente"' : ''}>${coma(v)} mm</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div><p class="set-fuente">${nota}</p></div>`;
  }

  function pintarPaciente() {
    const valido = pacienteValido();
    raiz.querySelector('#selSexo').innerHTML = [['hombre', 'Hombre'], ['mujer', 'Mujer']].map(([k, t]) => boton(t, k === estado.sexo, `data-sexo="${k}"`)).join('');
    raiz.querySelector('#selCalcular').disabled = !valido;
    raiz.querySelector('#selLimpiar').hidden = !estado.calculado;
    raiz.querySelector('#selEstimado').innerHTML = estado.calculado && valido
      ? '<p class="aviso"><b>Diámetros estimados con medias de población.</b> Cada persona se aparta de la media: mide el vaso por ecografía y escríbelo en su ficha, que sustituye a la estimación.</p>'
      : valido ? '' : '<p class="sel-pista">Elige sexo y edad (adultos, de 18 a 100 años) para calcular.</p>';

    const marca = (tabla, fila, sexo) => valido && tramo(tabla, estado.edad) === fila && (!sexo || sexo === estado.sexo);
    const sexos = ['hombre', 'mujer'];
    const enlace = (doi, texto) => `<a href="https://doi.org/${doi}" target="_blank" rel="noopener">${texto}</a>`;
    raiz.querySelector('#selNormales').innerHTML =
      tablaNormal('Vena femoral común', ['Hombre', 'Mujer'],
        VENA_EDAD.map(f => [f.texto, sexos.map(x => [venaFemoral(x, f), marca(VENA_EDAD, f, x)])]),
        `${enlace('10.1067/mva.2001.113496', 'Fronek 2001')}, 1975 adultos. Combina sus medias por sexo y por edad, publicadas por separado.`) +
      tablaNormal('Arteria femoral común', ['Hombre', 'Mujer'],
        ARTERIA.map(f => [f.texto, sexos.map(x => [f[x], marca(ARTERIA, f, x)])]),
        `${enlace('10.1016/S0741-5214(99)70279-X', 'Sandgren 1999')}. Grupos con edad media de 25, 40 y 67 años.`) +
      tablaNormal('Vena yugular interna derecha', ['Hombre y mujer'],
        YUGULAR.map(f => [f.texto, [[f.media, marca(YUGULAR, f)]]]),
        `${enlace('10.36516/jocass.1812317', 'Estudio en 156 adultos')}. Diámetro anteroposterior en reposo, sin diferencia por sexo.`);
  }

  /* Lo que depende del calibre, aparte, para no repintar el campo mientras se escribe. */
  function pintarEleccion() {
    const nombre = accesoActual(), acceso = CONFIGS[estado.config].accesos[nombre];
    acceso.canulas.forEach((c, i) => { raiz.querySelector(`.sel-ficha[data-i="${i}"] .sel-eleccion`).innerHTML = eleccion(c, i); });

    const svg = raiz.querySelector('#selSvg');
    svg.textContent = '';
    svg.setAttribute('aria-label', `Esquema ${estado.config} ${nombre}: ` + acceso.canulas.map((c, i) => `${i + 1}, ${c.rol} por ${VASOS[c.vaso].toLowerCase()} con ${serieDe(c)}`).join('; '));
    dibujarPaciente(svg);
    if (acceso.distal) dibujarPerfusion(svg);
    acceso.canulas.forEach((c, i) => dibujarCanula(svg, c, i));

    const elegidas = acceso.canulas.map((c, i) => `<li><span class="sel-badge ${c.rol}">${i + 1}</span>${frDe(c) ? modelo(serieDe(c), frDe(c)) : `${serieDe(c)} · falta el calibre`}</li>`);
    if (acceso.distal) elegidas.push('<li><span class="sel-badge distal">+</span>Perfusión distal 6–8 Fr</li>');
    raiz.querySelector('#selResumen').innerHTML = elegidas.join('');
    raiz.querySelectorAll('input[data-vaso]').forEach(campo => { campo.placeholder = referencia(campo.dataset.vaso) ? `≈ ${coma(referencia(campo.dataset.vaso))}` : 'mm'; });
    pintarPaciente();
  }

  function pintar() {
    const config = CONFIGS[estado.config], nombre = accesoActual(), acceso = config.accesos[nombre];
    raiz.querySelector('#selConfig').innerHTML = Object.keys(CONFIGS).map(k => boton(k, k === estado.config, `data-config="${k}"`)).join('');
    raiz.querySelector('#selAcceso').innerHTML = Object.keys(config.accesos).map(k => boton(k, k === nombre, `data-acceso="${k}"`)).join('');
    raiz.querySelector('#selTexto').textContent = config.texto;

    raiz.querySelector('#selAviso').innerHTML = acceso.aviso ? `<p class="aviso">${acceso.aviso}</p>` : '';
    raiz.querySelector('#selFichas').innerHTML = acceso.canulas.map(ficha).join('') + (acceso.distal ? `<article class="sel-ficha distal">
      <header><span class="sel-badge">+</span><div><h4>Perfusión distal</h4><strong>Arteria femoral superficial izquierda</strong></div></header>
      <p>Cánula reforzada corta de 6–8 Fr, en la misma pierna que la arterial y conectada a su toma lateral. Flujo de 100 ml/min o más. ELSO la recomienda desde la canulación. No es una cánula HLS.</p>
    </article>` : '');

    pintarEleccion();
  }

  raiz.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'selCalcular' || b.id === 'selLimpiar') {
      estado.calculado = b.id === 'selCalcular';
      estado.fr = {};
      pintar();
      return;
    }
    const { config, acceso, serie, fr, sexo, i } = b.dataset;
    const canula = i === undefined ? null : CONFIGS[estado.config].accesos[accesoActual()].canulas[i];
    if (config) estado.config = config;
    if (acceso) estado.acceso[estado.config] = acceso;
    if (serie) estado.serie[clave(canula)] = serie;
    if (fr) estado.fr[clave(canula)] = Number(fr);
    if (sexo) estado.sexo = sexo;
    const atributo = ['config', 'acceso', 'serie', 'fr', 'sexo'].find(a => b.dataset[a] !== undefined);
    pintar();
    raiz.querySelector(`button[data-${atributo}="${b.dataset[atributo]}"]${i === undefined ? '' : `[data-i="${i}"]`}`)?.focus({ preventScroll: true });
  });

  raiz.addEventListener('input', e => {
    if (e.target.id === 'selEdad') {
      estado.edad = Number(e.target.value);
      pintarEleccion();
      return;
    }
    const campo = e.target.closest('input[data-vaso]');
    if (!campo) return;
    const d = Number(campo.value);
    estado.diametro[campo.dataset.vaso] = d >= 1 && d <= 40 ? d : 0;
    pintarEleccion();
  });

  pintar();
})();

(() => {
  const mm = document.getElementById('ecoMm');
  const max = document.getElementById('ecoMax');
  const rec = document.getElementById('ecoRec');
  const hint = document.getElementById('ecoHint');
  if (!mm || !max || !rec) return;
  const fr = n => `${Math.round(n)} Fr`;
  const pintarEco = () => {
    const d = Number(mm.value);
    if (!(d >= 3 && d <= 20)) {
      max.textContent = '—';
      rec.textContent = '—';
      return;
    }
    const tope = 3 * d;
    const dosTercios = 2 * d;
    max.textContent = fr(tope);
    rec.textContent = fr(dosTercios);
    if (hint) {
      hint.innerHTML = `<b>Elige unos French menos que el máximo.</b> En un vaso de ${String(d).replace('.', ',')} mm, ${fr(tope)} lo llenaría. Hasta dos tercios: ${fr(dosTercios)}.`;
    }
  };
  mm.addEventListener('input', pintarEco);
  pintarEco();
})();

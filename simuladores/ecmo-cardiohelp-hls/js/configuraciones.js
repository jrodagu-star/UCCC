(() => {
  const raiz = document.getElementById('configEcmo');
  if (!raiz) return;

  const VASOS = {
    vfd: 'Vena femoral derecha',
    vfi: 'Vena femoral izquierda',
    afd: 'Arteria femoral derecha',
    afi: 'Arteria femoral izquierda',
    vyd: 'Vena yugular interna derecha',
    vyi: 'Vena yugular interna izquierda',
    vscd: 'Vena subclavia derecha',
    aad: 'Arteria axilar derecha',
    ad: 'Aurícula derecha',
    ao: 'Aorta ascendente',
    ap: 'Arteria pulmonar',
    inn: 'Tronco braquiocefálico',
  };

  const DESDE = {
    vfd: [[80, 535], [122, 482], [134, 452], [165, 385]],
    vfi: [[262, 555], [230, 495], [212, 450], [178, 385]],
    afd: [[60, 535], [106, 482], [142, 442], [188, 375]],
    afi: [[300, 535], [250, 482], [226, 440], [188, 375]],
    vyd: [[95, 68], [148, 102], [160, 135], [165, 150]],
    vyi: [[268, 68], [214, 104], [198, 138], [188, 158]],
    vscd: [[42, 148], [108, 142], [148, 148], [166, 168]],
    aad: [[38, 128], [112, 132], [168, 148], [198, 168]],
    ad: [[214, 248], [188, 228]],
    ao: [[228, 268], [208, 214], [198, 178]],
    ap: [[214, 214], [236, 198], [252, 188]],
    inn: [[198, 168], [176, 148], [162, 128]],
  };
  const via = (vaso, ...puntos) => [...DESDE[vaso], ...puntos];

  const canula = (rol, vaso, puntos, punta) => ({ rol, vaso, via: puntos, punta });

  const drenajeFemoral = (hasta = 'ad') => canula(
    'drenaje', 'vfd',
    hasta === 'vci' ? via('vfd', [167, 340], [167, 300]) : via('vfd', [168, 340], [168, 262], [171, 222]),
    hasta === 'vci' ? 'vena cava inferior' : 'unión cava inferior–aurícula derecha',
  );
  const drenajeYugular = () => canula('drenaje', 'vyd', via('vyd', [168, 192], [171, 225]), 'aurícula derecha');
  const drenajeFemoralIzq = () => canula('drenaje', 'vfi', via('vfi', [173, 340], [173, 290]), 'vena cava inferior');
  const retornoYugular = () => canula('retorno', 'vyd', via('vyd', [166, 198]), 'unión cava superior–aurícula derecha');
  const retornoYugularIzq = () => canula('retorno', 'vyi', via('vyi', [176, 198]), 'vena cava superior');
  const retornoSubclavia = () => canula('retorno', 'vscd', via('vscd', [169, 200]), 'vena cava superior');
  const retornoFemoralIzq = () => canula('retorno', 'vfi', via('vfi', [173, 340], [173, 262], [173, 224]), 'aurícula derecha');
  const retornoArterialFem = () => canula('retorno', 'afi', via('afi', [198, 392]), 'arteria ilíaca, flujo retrógrado en aorta');
  const retornoAxilar = () => canula('retorno', 'aad', via('aad', [200, 188]), 'cayado aórtico, por injerto en axilar derecha');
  const retornoAorta = () => canula('retorno', 'ao', via('ao'), 'aorta ascendente, flujo anterógrado');
  const retornoInnominada = () => canula('retorno', 'inn', via('inn'), 'tronco braquiocefálico, injerto en chimenea');
  const drenajeCentral = () => canula('drenaje', 'ad', via('ad', [176, 214]), 'aurícula derecha');
  const drenajeAvalon = () => canula('drenaje', 'vyd', via('vyd', [166, 198], [169, 250], [167, 320], [165, 368]), 'vena cava superior e inferior');
  const retornoAvalon = () => canula('retorno', 'vyd', via('vyd', [166, 198], [170, 214]), 'aurícula derecha, hacia la tricúspide');
  const drenajeProteK = () => canula('drenaje', 'vyd', via('vyd', [168, 192], [171, 225]), 'aurícula derecha');
  const retornoProteK = () => canula('retorno', 'ap', via('vyd', [168, 192], [176, 220], [214, 214], [236, 198], [252, 188]), 'arteria pulmonar');

  const SOPORTES = {
    vv: { nombre: 'VV', texto: 'Soporte respiratorio. El corazón nativo mantiene la circulación.' },
    va: { nombre: 'VA', texto: 'Soporte cardiorrespiratorio. El retorno es arterial.' },
    hibrido: { nombre: 'Híbrido', texto: 'Un solo circuito con ramas en Y: V-AV o VV-A.' },
    paralelo: { nombre: 'Paralelo', texto: 'Dos circuitos independientes, cada uno con su bomba y su oxigenador.' },
  };

  const CONFIGS = {
    'vv-fy': {
      soporte: 'vv', nombre: 'VV femoro-yugular',
      drenajes: [{ id: 'vfd', label: 'Femoral derecha', canulas: [drenajeFemoral('vci')] }],
      retornos: [
        { id: 'vyd', label: 'Yugular derecha', canulas: [retornoYugular()] },
        { id: 'vscd', label: 'Subclavia derecha', canulas: [retornoSubclavia()] },
      ],
      caracteristicas: [
        'Soporte respiratorio exclusivo, sin apoyo hemodinámico.',
        'Drenaje por vena femoral hacia la cava inferior y retorno venoso hacia la aurícula derecha.',
        'Es la VV periférica más habitual cuando hay acceso yugular o subclavio.',
      ],
      problemas: [
        'Recirculación si las puntas quedan demasiado cerca.',
        'La saturación del paciente puede seguir baja aunque el circuito esté bien oxigenado.',
        'No descarga el ventrículo ni sustituye el gasto cardíaco.',
      ],
    },
    'vv-ff': {
      soporte: 'vv', nombre: 'VV bifemoral',
      drenajes: [{ id: 'vfd', label: 'Femoral derecha', canulas: [drenajeFemoral('vci')] }],
      retornos: [{ id: 'vfi', label: 'Femoral izquierda', canulas: [retornoFemoralIzq()] }],
      caracteristicas: [
        'Alternativa periférica si no es posible el acceso yugular.',
        'Drenaje en cava inferior y retorno por la femoral contralateral hasta la aurícula derecha.',
        'Hace falta dejar 10–15 cm o más entre las dos puntas.',
      ],
      problemas: [
        'Limita la movilización.',
        'Más riesgo de recirculación que la femoro-yugular.',
        'La cánula larga de retorno puede soltar parte del flujo en la cava inferior.',
      ],
    },
    'vv-avalon': {
      soporte: 'vv', nombre: 'VV doble luz bicava',
      drenajes: [{ id: 'avalon-d', label: 'Luces en cava superior e inferior', canulas: [drenajeAvalon()] }],
      retornos: [{ id: 'avalon-r', label: 'Luz hacia la tricúspide', canulas: [retornoAvalon()] }],
      caracteristicas: [
        'Una sola punción por yugular interna derecha, con cánula de doble luz tipo Avalon.',
        'Drena a la vez cava superior e inferior y devuelve la sangre hacia la válvula tricúspide.',
        'Facilita la movilización respecto a dos accesos periféricos.',
      ],
      problemas: [
        'Hay que colocarla con escopia o ecocardiografía transesofágica.',
        'El flujo máximo suele ser menor que con dos cánulas.',
        'Si rota, el chorro de retorno puede mirar a una cava y aumentar la recirculación.',
      ],
    },
    'vvp': {
      soporte: 'vv', nombre: 'V-VP · ProtekDuo',
      drenajes: [{ id: 'ad', label: 'Aurícula derecha', canulas: [drenajeProteK()] }],
      retornos: [{ id: 'ap', label: 'Arteria pulmonar', canulas: [retornoProteK()] }],
      caracteristicas: [
        'Drenaje en aurícula derecha y retorno venoso en arteria pulmonar.',
        'Pensada para fallo respiratorio con disfunción del ventrículo derecho.',
        'El circuito oxigena y, a la vez, descarga el ventrículo derecho.',
      ],
      problemas: [
        'La colocación atraviesa cavidades derechas y exige control de imagen.',
        'Puede haber arritmias o desplazamiento hacia el ventrículo.',
        'No sustituye el soporte del ventrículo izquierdo.',
      ],
    },
    'va-ff': {
      soporte: 'va', nombre: 'VA femoro-femoral', distal: true,
      drenajes: [
        { id: 'vfd', label: 'Femoral derecha', canulas: [drenajeFemoral()] },
        { id: 'vyd', label: 'Yugular derecha', canulas: [drenajeYugular()] },
      ],
      retornos: [{ id: 'afi', label: 'Arteria femoral izquierda', canulas: [retornoArterialFem()] }],
      caracteristicas: [
        'Soporte cardiorrespiratorio rápido por accesos periféricos.',
        'Drenaje venoso y retorno arterial femoral con flujo retrógrado en la aorta.',
        'En la pierna del retorno arterial se suele añadir perfusión distal.',
      ],
      problemas: [
        'Síndrome norte-sur: el hemicuerpo superior puede quedar peor oxigenado.',
        'Isquemia del miembro canulado si no hay perfusión distal.',
        'El ventrículo izquierdo puede distenderse si apenas eyecta.',
      ],
    },
    'va-ax': {
      soporte: 'va', nombre: 'VA axilar / subclavia',
      drenajes: [
        { id: 'vfd', label: 'Femoral derecha', canulas: [drenajeFemoral()] },
        { id: 'vyd', label: 'Yugular derecha', canulas: [drenajeYugular()] },
      ],
      retornos: [{ id: 'aad', label: 'Axilar derecha', canulas: [retornoAxilar()] }],
      caracteristicas: [
        'Drenaje venoso femoral o yugular y retorno por arteria axilar o subclavia derecha, casi siempre con injerto.',
        'El flujo llega antes al cayado que en el retorno femoral.',
        'Se usa para reducir la hipoxemia diferencial del VA femoral.',
      ],
      problemas: [
        'Exige cirugía para el injerto.',
        'Hiperperfusión del brazo derecho.',
        'Riesgo de embolia cerebral por el retorno cercano a los troncos supraaórticos.',
      ],
    },
    'va-central': {
      soporte: 'va', nombre: 'VA central',
      drenajes: [{ id: 'ad', label: 'Aurícula derecha', canulas: [drenajeCentral()] }],
      retornos: [{ id: 'ao', label: 'Aorta ascendente', canulas: [retornoAorta()] }],
      caracteristicas: [
        'Drenaje directo en aurícula derecha y retorno anterógrado en aorta ascendente.',
        'Permite flujos altos y evita el síndrome norte-sur del VA femoral.',
        'Habitual tras cirugía cardíaca o cuando el tórax ya está abierto.',
      ],
      problemas: [
        'Requiere esternotomía.',
        'Más riesgo hemorrágico y de infección mediastínica.',
        'El retorno en aorta ascendente puede embolizar a cerebro o coronarias.',
      ],
    },
    'vav': {
      soporte: 'hibrido', nombre: 'V-AV', distal: true,
      drenajes: [{ id: 'vfd', label: 'Femoral derecha', canulas: [drenajeFemoral()] }],
      retornos: [
        { id: 'afi-vyd', label: 'Femoral + yugular', canulas: [retornoArterialFem(), retornoYugular()] },
        { id: 'aad-vyd', label: 'Axilar + yugular', canulas: [retornoAxilar(), retornoYugular()] },
      ],
      caracteristicas: [
        'Un drenaje venoso y dos retornos en Y: uno arterial y otro venoso.',
        'Trata el síndrome norte-sur de un VA o el fallo cardíaco que aparece en un VV.',
        'Cada rama necesita pinza y, si es posible, sensor de flujo.',
      ],
      problemas: [
        'Si una rama se lleva casi todo el flujo, la otra queda corta: se buscan al menos 1–1,5 L/min por rama.',
        'Más cánulas, más puntos de sangrado y de infección.',
        'Hay que reequilibrar las pinzas cuando cambian las resistencias del paciente.',
      ],
    },
    'vav-avalon': {
      soporte: 'hibrido', nombre: 'V-AV con doble luz', distal: true,
      drenajes: [{ id: 'avalon-d', label: 'Doble luz bicava', canulas: [drenajeAvalon()] }],
      retornos: [
        { id: 'avalon-afi', label: 'Luz venosa + femoral', canulas: [retornoAvalon(), retornoArterialFem()] },
      ],
      caracteristicas: [
        'Drenaje bicava por yugular con cánula de doble luz.',
        'Un retorno venoso por la luz de la misma cánula y otro arterial femoral.',
        'Variante descrita para mitigar la recirculación del componente VV.',
      ],
      problemas: [
        'Suma los cuidados de la doble luz y los del retorno arterial femoral.',
        'La orientación de la luz de retorno sigue siendo crítica.',
        'El flujo se reparte entre la rama venosa y la arterial.',
      ],
    },
    'vva': {
      soporte: 'hibrido', nombre: 'VV-A', distal: true,
      drenajes: [
        { id: 'vfd-vyd', label: 'Femoral + yugular', canulas: [drenajeFemoral(), drenajeYugular()] },
        { id: 'vfd-vfi', label: 'Ambas femorales', canulas: [drenajeFemoral(), canula('drenaje', 'vfi', via('vfi', [173, 340], [173, 280]), 'vena cava inferior')] },
      ],
      retornos: [{ id: 'afi', label: 'Arteria femoral izquierda', canulas: [retornoArterialFem()] }],
      caracteristicas: [
        'Dos drenajes venosos en Y y un solo retorno arterial.',
        'Se añade el segundo drenaje cuando con uno no se alcanza el flujo del VA.',
        'El retorno sigue siendo arterial, como en un VA.',
      ],
      problemas: [
        'El aumento de flujo suele ser moderado, del orden de 0,5–1 L/min.',
        'Puede no bastar si la hipoxemia diferencial es grave.',
        'Dos drenajes venosos aumentan el riesgo de recirculación y de sangrado.',
      ],
    },
    'va-chimenea': {
      soporte: 'hibrido', nombre: 'Drenaje yugular + retorno central',
      drenajes: [{ id: 'vyd', label: 'Yugular derecha', canulas: [drenajeYugular()] }],
      retornos: [{ id: 'inn', label: 'Tronco braquiocefálico', canulas: [retornoInnominada()] }],
      caracteristicas: [
        'Drenaje venoso periférico por yugular y retorno arterial central por injerto en chimenea.',
        'Se usa a menudo como puente al trasplante, porque deja libres las femorales.',
        'El retorno es anterógrado, parecido al de una canulación central.',
      ],
      problemas: [
        'Comparte el riesgo de embolia cerebral de la canulación central.',
        'El injerto en chimenea exige cirugía.',
        'El drenaje yugular puede ser insuficiente si la cánula se acoda o se desplaza.',
      ],
    },
    'paralelo-va': {
      soporte: 'paralelo', nombre: 'VA paralelo', distal: true,
      drenajes: [{
        id: 'dos', label: 'Femoral derecha VA + femoral izquierda VV',
        canulas: [drenajeFemoral(), drenajeFemoralIzq()],
      }],
      retornos: [{
        id: 'dos', label: 'Arterial femoral + yugular VV',
        canulas: [retornoArterialFem(), retornoYugular()],
      }],
      caracteristicas: [
        'Dos circuitos independientes: uno VA y otro VV, cada uno con su bomba y su oxigenador.',
        'El VA drena vena y devuelve a arteria; el VV drena la otra femoral y devuelve a la yugular.',
        'Alternativa a la V-AV cuando hacen falta flujos altos o mandos separados.',
      ],
      problemas: [
        'Cuatro accesos: más sangrado, infección y dificultad para movilizar.',
        'Los dos circuitos pueden competir por el volumen venoso.',
        'Hay que vigilar por separado el flujo y la oxigenación de cada consola.',
      ],
    },
    'paralelo-vv': {
      soporte: 'paralelo', nombre: 'VV paralelo',
      drenajes: [{
        id: 'dos', label: 'Una femoral por circuito',
        canulas: [drenajeFemoral('vci'), drenajeFemoralIzq()],
      }],
      retornos: [{
        id: 'dos', label: 'Yugular derecha + yugular izquierda',
        canulas: [retornoYugular(), retornoYugularIzq()],
      }],
      caracteristicas: [
        'Dos circuitos VV independientes, cada uno con drenaje femoral y retorno yugular.',
        'Se usa cuando un solo oxigenador no cubre el intercambio gaseoso.',
        'Cada consola se ajusta por separado: flujo, FdO₂ y sweep.',
      ],
      problemas: [
        'Cuatro cánulas venosas: más recirculación si las puntas quedan cerca.',
        'Los dos drenajes pueden competir y hacer caer el flujo de uno de ellos.',
        'Más puntos de sangrado y de infección que un VV simple.',
      ],
    },
  };

  const IMPELLA = {
    via: via('afd', [188, 375], [190, 262], [200, 220], [186, 232]),
    salida: [[186, 232], [198, 214], [206, 196]],
  };

  const estado = { soporte: 'vv', config: 'vv-fy', drenaje: 'vfd', retorno: 'vyd', impella: false };
  const PACIENTE_X = 210;

  const configsDe = soporte => Object.keys(CONFIGS).filter(id => CONFIGS[id].soporte === soporte);
  const configActual = () => CONFIGS[estado.config];
  const opcion = (lista, id) => lista.find(o => o.id === id) || lista[0];
  const canulasActuales = () => {
    const cfg = configActual();
    return [...opcion(cfg.drenajes, estado.drenaje).canulas, ...opcion(cfg.retornos, estado.retorno).canulas];
  };

  const NS = 'http://www.w3.org/2000/svg';
  function el(padre, tag, attrs = {}, texto) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (texto !== undefined) n.textContent = texto;
    padre.appendChild(n);
    return n;
  }
  const trazo = puntos => 'M' + puntos.map(p => p.join(' ')).join(' L');

  function dibujarPaciente(svg) {
    el(svg, 'path', { class: 'sel-cuerpo', d: 'M150 62 C132 46 140 6 180 6 C220 6 228 46 210 62 L212 100 C240 112 290 118 300 150 L318 300 L296 304 L270 185 L262 330 L276 470 L288 610 L206 610 L184 500 L176 500 L154 610 L72 610 L84 470 L98 330 L90 185 L64 304 L42 300 L60 150 C70 118 120 112 148 100 Z' });
    el(svg, 'path', { class: 'sel-corazon', d: 'M160 196 C190 178 232 205 226 236 C222 262 188 270 166 252 C150 236 146 208 160 196 Z' });
    el(svg, 'path', { class: 'sel-diafragma', d: 'M100 278 Q180 250 260 278' });
    const vasos = [
      ['art', 'M196 206 C196 170 214 176 208 214 L190 262 L188 375 L226 440 L250 482 L258 610'],
      ['art', 'M188 375 L142 442 L106 482 L102 610'],
      ['art', 'M200 176 C176 150 150 138 118 132 L48 128'],
      ['ven', 'M146 88 L160 135 L166 175 L169 226'],
      ['ven', 'M214 88 L196 135 L166 165'],
      ['ven', 'M214 88 L200 140 L188 175'],
      ['ven', 'M166 168 L120 148 L42 148'],
      ['ven', 'M169 226 L167 300 L165 385 L134 452 L122 482 L116 610'],
      ['ven', 'M165 385 L212 450 L230 482 L240 610'],
      ['art', 'M214 214 C236 198 252 188 268 186'],
    ];
    for (const [tipo, d] of vasos) el(svg, 'path', { class: 'sel-vaso ' + tipo, d });
    const rotulos = [
      [8, 20, 'Derecha del paciente'], [352, 20, 'Izquierda', 'end'],
      [132, 178, 'VCS', 'end'], [234, 226, 'AD / corazón'], [146, 352, 'VCI', 'end'], [203, 330, 'Aorta'],
    ];
    for (const [x, y, texto, ancla] of rotulos) el(svg, 'text', { x, y, class: 'sel-rotulo', 'text-anchor': ancla || 'start' }, texto);
  }

  function dibujarCanula(svg, c, i) {
    const g = el(svg, 'g', { class: 'sel-canula ' + c.rol });
    el(g, 'path', { class: 'sel-tubo', d: trazo(c.via), 'stroke-width': 7 });
    el(g, 'path', { class: 'sel-flujo', d: trazo(c.via), 'stroke-width': 2.4 });
    const [x, y] = c.via[0];
    el(g, 'circle', { class: 'sel-conector', cx: x, cy: y, r: 11 });
    el(g, 'text', { class: 'sel-num', x, y: y + 4.5, 'text-anchor': 'middle' }, i + 1);
    el(g, 'title', {}, `${i + 1}. ${c.rol} por ${VASOS[c.vaso].toLowerCase()}: ${c.punta}`);
  }

  function dibujarImpella(svg) {
    const g = el(svg, 'g', { class: 'sel-canula impella' });
    el(g, 'path', { class: 'sel-tubo', d: trazo(IMPELLA.via), 'stroke-width': 5 });
    el(g, 'path', { class: 'sel-flujo', d: trazo(IMPELLA.salida), 'stroke-width': 2.6 });
    const [x, y] = IMPELLA.via[0];
    el(g, 'circle', { class: 'sel-conector', cx: x, cy: y, r: 11 });
    el(g, 'text', { class: 'sel-num', x, y: y + 4.5, 'text-anchor': 'middle' }, 'I');
    el(g, 'title', {}, 'Impella: entra por arteria femoral derecha, aspira en ventrículo izquierdo y expulsa en aorta ascendente');
    el(svg, 'text', { x: 352, y: 612, class: 'sel-rotulo', 'text-anchor': 'end' }, 'Impella: VI → aorta');
  }

  function dibujarPerfusion(svg) {
    el(svg, 'path', { class: 'sel-distal', d: trazo([[300, 575], [256, 545], [258, 600]]) });
    el(svg, 'text', { x: 352, y: 630, class: 'sel-rotulo', 'text-anchor': 'end' }, 'Perfusión distal');
  }

  const mundo = ([x, y]) => [x + PACIENTE_X, y];
  const curva = (a, b, comba) => `M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2 + comba} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`;

  function dibujarUnidad(svg, x, y, titulo) {
    const g = el(svg, 'g', { class: 'cfg-unidad' });
    el(g, 'rect', { class: 'cfg-oxy', x: x - 28, y: y - 78, width: 56, height: 46, rx: 8 });
    el(g, 'text', { class: 'cfg-unidad-txt', x, y: y - 50, 'text-anchor': 'middle' }, 'Oxy');
    el(g, 'circle', { class: 'cfg-bomba', cx: x, cy: y, r: 26 });
    el(g, 'circle', { class: 'cfg-bomba-eje', cx: x, cy: y, r: 8 });
    el(g, 'text', { class: 'cfg-unidad-txt', x, y: y + 5, 'text-anchor': 'middle' }, 'Bomba');
    el(g, 'rect', { class: 'cfg-consola-caja', x: x - 34, y: y + 38, width: 68, height: 28, rx: 6 });
    el(g, 'text', { class: 'cfg-unidad-txt', x, y: y + 56, 'text-anchor': 'middle' }, 'Consola');
    el(g, 'text', { class: 'sel-rotulo', x, y: y + 84, 'text-anchor': 'middle' }, titulo);
    return { bomba: [x, y + 26], oxy: [x, y - 78], oxySalida: [x, y - 32] };
  }

  function lineaCircuito(svg, rol, d) {
    const g = el(svg, 'g', { class: 'sel-canula ' + rol });
    el(g, 'path', { class: 'cfg-linea', d });
    el(g, 'path', { class: 'sel-flujo', d, 'stroke-width': 2.2 });
  }

  function dibujarCircuitos(svg, canulas) {
    const cfg = configActual();
    const dren = opcion(cfg.drenajes, estado.drenaje).canulas;
    const ret = opcion(cfg.retornos, estado.retorno).canulas;
    const paralelo = cfg.soporte === 'paralelo';
    const izq = dibujarUnidad(svg, 78, 360, paralelo ? (estado.config === 'paralelo-vv' ? 'VV 1' : 'VA') : 'ECMO');
    const der = paralelo ? dibujarUnidad(svg, 702, 360, estado.config === 'paralelo-vv' ? 'VV 2' : 'VV') : null;

    const unirDrenajes = (lista, unidad, lado) => {
      const puntos = lista.map(c => mundo(c.via[0]));
      if (puntos.length === 1) {
        lineaCircuito(svg, 'drenaje', curva(puntos[0], unidad.bomba, lado * 40));
        return;
      }
      const y = [unidad.bomba[0] + lado * 36, unidad.bomba[1] + 28];
      puntos.forEach((p, i) => lineaCircuito(svg, 'drenaje', curva(p, y, lado * (28 + i * 10))));
      lineaCircuito(svg, 'drenaje', `M${y[0]} ${y[1]} L${unidad.bomba[0]} ${unidad.bomba[1]}`);
      el(svg, 'circle', { class: 'cfg-ye', cx: y[0], cy: y[1], r: 5 });
    };
    const unirRetornos = (lista, unidad, lado) => {
      lineaCircuito(svg, 'retorno', `M${unidad.oxy[0]} ${unidad.oxy[1] + 46} L${unidad.bomba[0]} ${unidad.bomba[1] - 52}`);
      const puntos = lista.map(c => mundo(c.via[0]));
      if (puntos.length === 1) {
        lineaCircuito(svg, 'retorno', curva(unidad.oxy, puntos[0], lado * 50));
        return;
      }
      const y = [unidad.oxy[0] + lado * 42, unidad.oxy[1] - 18];
      lineaCircuito(svg, 'retorno', `M${unidad.oxy[0]} ${unidad.oxy[1]} L${y[0]} ${y[1]}`);
      puntos.forEach((p, i) => lineaCircuito(svg, 'retorno', curva(y, p, lado * (24 + i * 12))));
      el(svg, 'circle', { class: 'cfg-ye', cx: y[0], cy: y[1], r: 5 });
    };

    if (paralelo) {
      unirDrenajes([dren[0]], izq, -1);
      unirRetornos([ret[0]], izq, -1);
      unirDrenajes([dren[1]], der, 1);
      unirRetornos([ret[1]], der, 1);
    } else {
      unirDrenajes(dren, izq, -1);
      unirRetornos(ret, izq, -1);
    }

    if (estado.impella) {
      const bomba = [78, 560];
      el(svg, 'rect', { class: 'cfg-impella-caja', x: 40, y: 538, width: 76, height: 36, rx: 7 });
      el(svg, 'text', { class: 'cfg-unidad-txt', x: 78, y: 560, 'text-anchor': 'middle' }, 'Impella');
      lineaCircuito(svg, 'impella', curva(mundo(IMPELLA.via[0]), bomba, -30));
    }
    void canulas;
  }

  const boton = (texto, activo, datos) => `<button type="button" aria-pressed="${activo}" ${datos}>${texto}</button>`;

  function circuitos() {
    const cfg = configActual();
    const dren = opcion(cfg.drenajes, estado.drenaje);
    const ret = opcion(cfg.retornos, estado.retorno);
    if (cfg.soporte === 'paralelo') {
      const nombres = estado.config === 'paralelo-vv' ? ['Circuito VV 1', 'Circuito VV 2'] : ['Circuito VA', 'Circuito VV'];
      return [
        { id: 'a', titulo: nombres[0], drenaje: VASOS[dren.canulas[0].vaso], retorno: VASOS[ret.canulas[0].vaso] },
        { id: 'b', titulo: nombres[1], drenaje: VASOS[dren.canulas[1].vaso], retorno: VASOS[ret.canulas[1].vaso] },
      ];
    }
    if (cfg.soporte === 'hibrido' && (ret.canulas.length > 1 || dren.canulas.length > 1)) {
      return [{
        id: 'ecmo',
        titulo: 'Un Cardiohelp con ramas en Y',
        drenaje: dren.canulas.map(c => VASOS[c.vaso]).join(' + '),
        retorno: ret.canulas.map(c => VASOS[c.vaso]).join(' + '),
      }];
    }
    return [{
      id: 'ecmo',
      titulo: 'Circuito ECMO',
      drenaje: dren.canulas.map(c => VASOS[c.vaso]).join(' + '),
      retorno: ret.canulas.map(c => VASOS[c.vaso]).join(' + '),
    }];
  }

  function relacionConsolas() {
    const lista = circuitos();
    if (lista.length === 2) {
      return estado.config === 'paralelo-vv'
        ? 'Hay dos consolas. Cada una mueve un circuito VV completo: su drenaje, su bomba y su oxigenador. No comparten membrana.'
        : 'Hay dos consolas. La de la izquierda mueve el VA; la de la derecha, el VV. Cada circuito tiene su drenaje, su bomba y su oxigenador.';
    }
    if (configActual().soporte === 'hibrido') {
      return 'Hay una sola consola Cardiohelp. El flujo sale del oxigenador y se reparte en Y hacia las ramas de retorno, o llega en Y desde los dos drenajes.';
    }
    if (estado.impella) {
      return 'El Cardiohelp mueve el circuito de ECMO. La consola Impella mueve solo el catéter: aspira sangre del ventrículo izquierdo y la expulsa en la aorta. No oxigena.';
    }
    return 'Una consola Cardiohelp mueve este circuito: aspira por la cánula de drenaje y devuelve por la de retorno.';
  }

  function resumenImpella() {
    if (!estado.impella) return { extraC: [], extraP: [] };
    const va = estado.soporte === 'va' || estado.config === 'vav' || estado.config === 'vav-avalon' || estado.config === 'paralelo-va';
    return {
      extraC: [
        va
          ? 'ECPELLA: el ECMO mantiene drenaje venoso y retorno arterial; el Impella descarga el ventrículo izquierdo hacia la aorta ascendente.'
          : 'El Impella apoya al ventrículo izquierdo. El ECMO elegido sigue ocupándose de su propio drenaje y retorno.',
        'Las dos consolas trabajan a la vez y se vigilan por separado.',
      ],
      extraP: [
        'Las circulaciones del ECMO y del Impella pueden chocar: cambia el punto de mezcla en la aorta y la oxigenación cerebral.',
        'Migración del catéter, hemólisis o isquemia del miembro del acceso arterial.',
        'Si el Impella se para, el ventrículo izquierdo puede distenderse otra vez.',
      ],
    };
  }

  function asegurarSeleccion() {
    if (!configsDe(estado.soporte).includes(estado.config)) estado.config = configsDe(estado.soporte)[0];
    const cfg = configActual();
    estado.drenaje = opcion(cfg.drenajes, estado.drenaje).id;
    estado.retorno = opcion(cfg.retornos, estado.retorno).id;
  }

  function pintarMandos() {
    raiz.querySelector('#cfgSoporte').innerHTML = Object.entries(SOPORTES).map(([id, s]) => boton(s.nombre, id === estado.soporte, `data-soporte="${id}"`)).join('');
    raiz.querySelector('#cfgImpella').innerHTML = [
      boton('Sin Impella', !estado.impella, 'data-impella="0"'),
      boton('Con Impella', estado.impella, 'data-impella="1"'),
    ].join('');
    raiz.querySelector('#cfgLista').innerHTML = configsDe(estado.soporte).map(id => boton(CONFIGS[id].nombre, id === estado.config, `data-config="${id}"`)).join('');
    const cfg = configActual();
    raiz.querySelector('#cfgDrenaje').innerHTML = cfg.drenajes.map(o => boton(o.label, o.id === estado.drenaje, `data-drenaje="${o.id}"`)).join('');
    raiz.querySelector('#cfgRetorno').innerHTML = cfg.retornos.map(o => boton(o.label, o.id === estado.retorno, `data-retorno="${o.id}"`)).join('');
    raiz.querySelector('#cfgTexto').textContent = SOPORTES[estado.soporte].texto;
  }

  function pintarEsquema() {
    const svg = raiz.querySelector('#cfgSvg');
    const canulas = canulasActuales();
    svg.textContent = '';
    dibujarCircuitos(svg, canulas);
    const paciente = el(svg, 'g', { transform: `translate(${PACIENTE_X} 0)` });
    dibujarPaciente(paciente);
    if (configActual().distal) dibujarPerfusion(paciente);
    canulas.forEach((c, i) => dibujarCanula(paciente, c, i));
    if (estado.impella) dibujarImpella(paciente);
    svg.setAttribute('aria-label', `${configActual().nombre}: ` + canulas.map((c, i) => `${i + 1}, ${c.rol} por ${VASOS[c.vaso].toLowerCase()}`).join('; ') + (estado.impella ? '; Impella' : ''));
    raiz.querySelector('#cfgLeyendaImpella').hidden = !estado.impella;
  }

  function pintarConsolas() {
    raiz.querySelector('#cfgRelacion').textContent = relacionConsolas();
  }

  function pintarResumen() {
    const cfg = configActual();
    const { extraC, extraP } = resumenImpella();
    const canulas = canulasActuales();
    raiz.querySelector('#cfgResumen').innerHTML = `
      <p class="eyebrow">${SOPORTES[cfg.soporte].nombre}${estado.impella ? ' + Impella' : ''}</p>
      <h3>${cfg.nombre}</h3>
      <ul class="cfg-accesos">${canulas.map((c, i) => `<li><span class="sel-badge ${c.rol}">${i + 1}</span><span><b>${c.rol}</b> · ${VASOS[c.vaso]}<small>${c.punta}</small></span></li>`).join('')}${estado.impella ? '<li><span class="sel-badge impella">I</span><span><b>Impella</b> · arteria femoral derecha<small>Ventrículo izquierdo → aorta ascendente</small></span></li>' : ''}</ul>
      <h4>Características</h4>
      <ul>${[...cfg.caracteristicas, ...extraC].map(t => `<li>${t}</li>`).join('')}</ul>
      <h4>Posibles problemas</h4>
      <ul>${[...cfg.problemas, ...extraP].map(t => `<li>${t}</li>`).join('')}</ul>`;
  }

  function pintar() {
    asegurarSeleccion();
    pintarMandos();
    pintarEsquema();
    pintarConsolas();
    pintarResumen();
  }

  raiz.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.soporte) {
      estado.soporte = b.dataset.soporte;
      estado.config = configsDe(estado.soporte)[0];
      estado.drenaje = '';
      estado.retorno = '';
    }
    if (b.dataset.config) {
      estado.config = b.dataset.config;
      estado.drenaje = '';
      estado.retorno = '';
    }
    if (b.dataset.drenaje) estado.drenaje = b.dataset.drenaje;
    if (b.dataset.retorno) estado.retorno = b.dataset.retorno;
    if (b.dataset.impella) estado.impella = b.dataset.impella === '1';
    pintar();
    const clave = ['soporte', 'config', 'drenaje', 'retorno', 'impella'].find(k => b.dataset[k] !== undefined);
    if (clave) raiz.querySelector(`button[data-${clave}="${b.dataset[clave]}"]`)?.focus({ preventScroll: true });
  });

  pintar();
})();

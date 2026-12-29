/* Barras de las presiones del circuito. Los límites son los normales que se explican en «La consola». */
const BarrasPresion = (() => {
  const PRESIONES = [
    { k: 'pven', nombre: 'Pven', min: -150, max: 0, lo: -100, hi: -50, bajo: ['mal', 'Muy negativa'], alto: ['aviso', 'Poco negativa'] },
    { k: 'pint', nombre: 'Pint', min: 0, max: 450, lo: 250, hi: 350, bajo: ['aviso', 'Baja'], alto: ['mal', 'Alta'] },
    { k: 'part', nombre: 'Part', min: 0, max: 400, lo: 200, hi: 300, bajo: ['aviso', 'Baja'], alto: ['mal', 'Alta'] },
    { k: 'dp', nombre: 'ΔP', min: 0, max: 100, lo: 0, hi: 50, alto: ['mal', 'Alto'] },
  ];
  const COLOR = { mal: 'var(--bad)', aviso: 'var(--amber)' };
  const cifra = n => String(n).replace('-', '−');
  const posicion = (p, v) => Math.max(0, Math.min(100, (v - p.min) / (p.max - p.min) * 100));

  function estado(p, v) {
    if (v < p.lo && p.bajo) return p.bajo;
    if (v > p.hi && p.alto) return p.alto;
    return ['ok', 'Normal'];
  }

  function crear(contenedor) {
    contenedor.innerHTML = PRESIONES.map(p => {
      const marcas = [p.lo, p.hi].filter(n => n > p.min).map(n => `<i style="left:${posicion(p, n)}%">${cifra(n)}</i>`).join('');
      const zonas = `--lo:${posicion(p, p.lo)}%;--hi:${posicion(p, p.hi)}%;--c-bajo:${COLOR[p.bajo?.[0]] || 'var(--ok)'};--c-alto:${COLOR[p.alto?.[0]] || 'var(--ok)'}`;
      return `<div class="pres" data-p="${p.k}">
        <p class="pres-cab"><span>${p.nombre}</span><b>—</b></p>
        <div class="pres-barra" style="${zonas}" role="meter" aria-label="${p.nombre}" aria-valuemin="${p.min}" aria-valuemax="${p.max}"><i class="pres-marca"></i></div>
        <div class="pres-escala" aria-hidden="true">${marcas}</div>
        <p class="pres-estado"></p>
      </div>`;
    }).join('');
  }

  function poner(contenedor, k, valor) {
    const p = PRESIONES.find(x => x.k === k);
    const caja = contenedor.querySelector(`[data-p="${k}"]`);
    const v = Math.round(valor);
    if (caja.dataset.v === String(v)) return;
    caja.dataset.v = v;
    const [clase, texto] = estado(p, v);
    caja.className = 'pres es-' + clase;
    caja.querySelector('b').textContent = `${cifra(v)} mmHg`;
    caja.querySelector('.pres-estado').textContent = texto;
    caja.querySelector('.pres-marca').style.left = posicion(p, v) + '%';
    const barra = caja.querySelector('.pres-barra');
    barra.setAttribute('aria-valuenow', Math.max(p.min, Math.min(p.max, v)));
    barra.setAttribute('aria-valuetext', `${v} mmHg, ${texto.toLowerCase()}`);
  }

  function rotular(esquema, k, valor) {
    const rotulo = esquema.querySelector(`[data-r="${k}"]`);
    const v = Math.round(valor);
    if (rotulo.dataset.v === String(v)) return;
    rotulo.dataset.v = v;
    const [clase, texto] = estado(PRESIONES.find(x => x.k === k), v);
    rotulo.setAttribute('class', 'ep es-' + clase);
    const cifraEl = rotulo.querySelector('.rot-valor');
    cifraEl.textContent = cifra(v);
    cifraEl.setAttribute('aria-label', `${v} mmHg, ${texto.toLowerCase()}`);
  }

  return { crear, poner, rotular };
})();

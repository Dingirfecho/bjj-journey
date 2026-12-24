import es from '../textos/es.js';

const T = es, ui = T.ui, $ = (id) => document.getElementById(id);
const ORDEN = ['blanco', 'azul', 'violeta', 'marron', 'negro'];
const ropa = { piel: '#c48a62', pelo: '#2a1a12', short: '#1b1c21' };
const compa = { piel: '#e6bb99', pelo: '#70492b', remera: '#dedad2', short: '#8f9198' };
const CINTA = {
  blanco: { c: '#ffffff', punta: '#17130f', yo: '#fbfaf7', fondo: '#dfe2e4', tatami: '#e9ebec', linea: '#7d858b', otro: { remera: '#c8321f', short: '#5a2a24' }, corto: '#e4e1da' },
  azul: { c: '#2a62d4', punta: '#111', yo: '#2459c4', fondo: '#c9d6ef', tatami: '#dce5f6', linea: '#5f7db8' },
  violeta: { c: '#7a43b8', punta: '#111', yo: '#6a35a5', fondo: '#dacdea', tatami: '#e7def2', linea: '#8a6cae' },
  marron: { c: '#7b4a2b', punta: '#111', yo: '#6b3f24', fondo: '#e2d3c6', tatami: '#eee3d9', linea: '#a1836c' },
  negro: { c: '#17130f', punta: '#c8321f', yo: '#1d1a18', fondo: '#d3d0cb', tatami: '#e2dfda', linea: '#837d75' },
};
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* Lo elegido queda en el dispositivo. */
const CLAVE = 'oss.caminos';
let elegidos = {};
try { elegidos = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { /* sin almacenamiento */ }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(elegidos)); } catch { /* idem */ } };

/* ---------- Escena ---------- */
let esce = null, datos = null, tecActual = null, cintaActual = null;
const ICONO = {
  play: '<path d="M6 3.5v17l14-8.5z"/>', pausa: '<path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/>',
  antes: '<path d="M5 4h3v16H5zM20 4v16L9 12z"/>', despues: '<path d="M16 4h3v16h-3zM4 4v16l11-8z"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONO[k]}</svg>`;
const VEL = [0.5, 1, 2];

function armarMandos() {
  $('botones').innerHTML = `<button id="bAntes" aria-label="${ui.antes}">${svg('antes')}</button><button class="play" id="bPlay"></button>
    <button id="bDespues" aria-label="${ui.despues}">${svg('despues')}</button>
    <input type="range" id="barra" min="0" step="0.01" value="0" aria-label="${ui.recorrido}"><button class="vel" id="bVel">1×</button>`;
  $('camara').innerHTML = ['frente', 'lado', 'atras', 'arriba'].map((k) => `<button data-vista="${k}" aria-label="${ui.vista}: ${ui[k]}">${ui[k]}</button>`).join('')
    + `<button data-zoom="0.82" aria-label="${ui.acercar}">+</button><button data-zoom="1.22" aria-label="${ui.alejar}">−</button>`;
  $('lienzo').setAttribute('aria-label', ui.lienzo); $('lienzo').title = ui.ayuda;
  $('bPlay').onclick = () => esce?.tocar(!esce.andando);
  const saltar = (d) => {
    if (!esce?.tec) return;
    const c = esce.tec.cortes, t = esce.tiempo;
    esce.tocar(false);
    esce.ir(d > 0 ? c.find((x) => x > t + 0.01) ?? c.at(-1) : c.findLast((x) => x < t - 0.01) ?? 0);
  };
  $('bAntes').onclick = () => saltar(-1); $('bDespues').onclick = () => saltar(1);
  $('barra').oninput = (e) => { if (esce?.tec) { esce.tocar(false); esce.ir(+e.target.value); } };
  $('bVel').onclick = () => {
    if (!esce) return;
    esce.velocidad = VEL[(VEL.indexOf(esce.velocidad) + 1) % VEL.length]; rotularVel();
  };
  const rotularVel = () => { const v = esce?.velocidad ?? 1; $('bVel').textContent = `${v === 0.5 ? '½' : v}×`; $('bVel').setAttribute('aria-label', `${ui.velocidad}: ${v}`); };
  rotularVel();
  $('camara').onclick = (e) => {
    const b = e.target.closest('button'); if (!b || !esce) return;
    b.dataset.vista ? esce.vista(b.dataset.vista) : esce.zoom(+b.dataset.zoom);
  };
  $('lienzo').onkeydown = (e) => {
    const g = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
    if (g) { e.preventDefault(); esce?.girar(...g); }
    if (e.key === ' ') { e.preventDefault(); esce?.tocar(!esce.andando); }
  };
}

function alCambiar(t, paso) {
  if (!tecActual) return;
  const pasos = T.tecnicas[tecActual].pasos;
  const txt = `${ui.pasoN.replace('{a}', paso + 1).replace('{b}', pasos.length)}. ${pasos[paso]}`;
  if ($('tecPaso').textContent !== txt) $('tecPaso').textContent = txt;
  $('barra').value = t;
  const k = esce.andando ? 'pausa' : 'play';
  if ($('bPlay').dataset.k !== k) { $('bPlay').dataset.k = k; $('bPlay').innerHTML = svg(k); $('bPlay').setAttribute('aria-label', ui[k === 'pausa' ? 'pausa' : 'play']); }
}

function vestir(cint) {
  document.documentElement.dataset.cinturon = cint;
  if (cint === cintaActual) return;
  cintaActual = cint;
  const c = CINTA[cint], otro = { ...compa, ...c.otro };
  $('leyenda').innerHTML = `<span><i style="background:${c.yo}"></i>${ui.vos}</span><span><i style="background:${otro.remera}"></i>${ui.otro}</span>`;
  esce?.colores({ ...c, yo: { ...ropa, remera: c.yo, ...(c.corto && { short: c.corto }) }, otro });
}

function mostrar(id, tocar = true) {
  if (id === tecActual) return;
  tecActual = id;
  $('tecNombre').textContent = T.tecnicas[id].nombre;
  $('tecPaso').textContent = T.tecnicas[id].pasos[0];
  if (!esce || !datos) return;
  esce.andando = false; $('barra').max = datos[id].cuadros.length - 1;
  esce.cargar(datos[id]);
  if (tocar && !matchMedia('(prefers-reduced-motion:reduce)').matches) esce.tocar(true);
  document.querySelectorAll('[data-tec]').forEach(rotular);
}
const rotular = (b) => { const s = b.querySelector('small'); if (s) s.textContent = b.dataset.tec === tecActual ? ui.viendo : ui.ver; };

/* ---------- Páginas ---------- */
const enlaceDilema = (id) => `<a href="#${id}">${esc(T.dilemas[id].titulo)}</a>`;
const pie = () => `<div class="pie"><a href="#mi-camino">${ui.mi}</a><a href="#fuentes">${ui.fuentes}</a></div>`;

function pagCinturon(c) {
  const x = T.cinturones[c];
  const ds = Object.entries(T.dilemas).filter(([, d]) => d.cinturon === c);
  const ts = Object.entries(T.tecnicas).filter(([, t]) => t.cinturon === c);
  mostrarPagina(c, ts[0][0], `<h1>${x.nombre}: ${x.titulo.toLowerCase()}</h1><p class="lead">${esc(x.texto)}</p><p class="regla">${esc(x.regla)}</p>
    <h2>${ui.dilemas}</h2><ul class="lista">${ds.map(([id, d]) => `<li><a href="#${id}"><span>${esc(d.titulo)}</span>${elegidos[id] && d.caminos[elegidos[id]] ? `<small>${esc(d.caminos[elegidos[id]].titulo)}</small>` : ''}</a></li>`).join('')}</ul>
    <h2>${ui.tecnicas}</h2><ul class="lista">${ts.map(([id, t]) => `<li><button class="fila" data-tec="${id}"><span>${esc(t.nombre)}</span><small></small></button></li>`).join('')}</ul>
    <p class="regla">${ui.cuidado}</p>${pie()}`);
}

function pagDilema(id, abierto = elegidos[id]) {
  const d = T.dilemas[id], ks = Object.keys(d.caminos), n = ks.length;
  // Un tronco en el medio y una rama hasta el centro de cada tarjeta.
  const ramas = ks.map((_, i) => { const x = ((i + 0.5) / n) * 600; return `<path vector-effect="non-scaling-stroke" d="M300 0C300 26 ${x} 16 ${x} 46"/>`; }).join('');
  const c = T.cinturones[d.cinturon];
  mostrarPagina(d.cinturon, d.tec, `<a class="volver" href="#${d.cinturon}">← ${ui.volver} ${c.nombre.toLowerCase()}</a>
    <h1>${esc(d.titulo)}</h1><p class="lead">${esc(d.texto)}</p>
    ${d.postura ? `<p class="postura"><b>${ui.postura}</b>${esc(d.postura)}</p>` : ''}
    <svg class="horqueta" viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true">${ramas}</svg>
    <div class="caminos" style="--n:${n}">${ks.map((k) => `<button data-camino="${k}" aria-expanded="false" aria-controls="detalle">${esc(d.caminos[k].titulo)}<small></small></button>`).join('')}</div>
    <div id="detalle" aria-live="polite"></div>${pie()}`);
  const abrir = (k) => {
    const x = d.caminos[k];
    document.querySelectorAll('[data-camino]').forEach((b) => {
      b.setAttribute('aria-expanded', b.dataset.camino === k);
      b.querySelector('small').textContent = elegidos[id] === b.dataset.camino ? ui.elegido : '';
    });
    if (!x) return;
    $('detalle').innerHTML = `<div class="detalle"><h3>${esc(x.titulo)}</h3><dl>${[['ganas', ui.ganas], ['cuesta', ui.cuesta], ['para', ui.para], ['paso', ui.paso]]
      .map(([q, r]) => `<div><dt>${r}</dt><dd>${esc(q === 'para' ? x[q][0].toUpperCase() + x[q].slice(1) : x[q])}</dd></div>`).join('')}</dl>
      ${elegidos[id] === k ? `<p class="elegido">${ui.elegido}<small>${ui.cambiar}</small></p>` : `<button class="boton" id="elegir">${ui.elegir}</button>`}
      <p class="sigue">${ui.sigue}<br>${enlaceDilema(x.sigue)}</p></div>`;
    if ($('elegir')) $('elegir').onclick = () => { elegidos[id] = k; guardar(); abrir(k); };
  };
  document.querySelectorAll('[data-camino]').forEach((b) => { b.onclick = () => abrir(b.dataset.camino); });
  if (abierto) abrir(abierto);
}

function pagMia() {
  const filas = ORDEN.map((c) => {
    const e = Object.keys(T.dilemas).filter((id) => T.dilemas[id].cinturon === c && T.dilemas[id].caminos[elegidos[id]]);
    return e.length ? `<h2>${T.cinturones[c].nombre}</h2><ul class="lista">${e.map((id) => `<li class="eleccion"><div>${enlaceDilema(id)}<p>${esc(T.dilemas[id].caminos[elegidos[id]].titulo)}</p></div><button class="boton linea" data-sacar="${id}" aria-label="${ui.sacar}: ${esc(T.dilemas[id].titulo)}">${ui.sacar}</button></li>`).join('')}</ul>` : '';
  }).join('');
  mostrarPagina(cintaActual || 'blanco', tecActual || 'upa', `<h1>${ui.mi}</h1><p class="lead">${filas ? ui.miBajada : ui.miVacio}</p>${filas}${pie()}`);
  document.querySelectorAll('[data-sacar]').forEach((b) => { b.onclick = () => { delete elegidos[b.dataset.sacar]; guardar(); pagMia(); }; });
}

function pagFuentes() {
  mostrarPagina(cintaActual || 'blanco', tecActual || 'upa', `<div class="fuentes"><h1>${ui.fuentes}</h1>${T.fuentes.map(([t, d, u]) => `<h2>${t}</h2><p>${esc(d)}</p>${u ? `<a href="${u}" rel="noopener">${u.replace('https://', '')}</a>` : ''}`).join('')}</div>${pie()}`);
}

function mostrarPagina(cint, tec, html) {
  vestir(cint);
  $('marca').href = `#${cint}`;
  $('cinturones').innerHTML = ORDEN.map((c) => `<a href="#${c}" style="--c:${CINTA[c].c};--punta:${CINTA[c].punta}"${c === cint ? ' aria-current="true"' : ''}><i></i>${T.cinturones[c].nombre}</a>`).join('');
  $('contenido').innerHTML = html;
  mostrar(tec);
  document.querySelectorAll('[data-tec]').forEach((b) => {
    rotular(b);
    b.onclick = () => { if (b.dataset.tec === tecActual) { esce?.ir(0); esce?.tocar(true); } else mostrar(b.dataset.tec); };
  });
}

function ruta(e) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (T.dilemas[h]) pagDilema(h); else if (h === 'mi-camino') pagMia(); else if (h === 'fuentes') pagFuentes();
  else pagCinturon(ORDEN.includes(h) ? h : 'blanco');
  if (e) { scrollTo(0, 0); $('contenido').focus({ preventScroll: true }); }
}

$('cinturones').setAttribute('aria-label', ui.cinturones);
armarMandos(); ruta(); addEventListener('hashchange', ruta);

try {
  const [{ Escenario }, d] = await Promise.all([import('./escena.js'), fetch('data/tecnicas.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })]);
  datos = d; esce = new Escenario($('lienzo'), { alCambiar });
  window.oss = esce;
  const c = cintaActual, t = tecActual; cintaActual = tecActual = null;
  vestir(c); mostrar(t);
} catch (err) {
  console.error(err);
  $('sin3d').textContent = ui.sin3d; $('sin3d').hidden = false; $('camara').hidden = $('leyenda').hidden = true; $('botones').hidden = true;
}

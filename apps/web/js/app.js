// Lo elegido queda en el dispositivo. En las apps, native.js guarda además una copia.
const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const anotar = (k, v) => { try { localStorage.setItem(k, v); self.NATIVA?.copiar(); } catch { /* sin almacenamiento */ } };

// Siempre arranca en castellano; solo cambia si la persona elige otro idioma.
const IDIOMAS = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', el: 'Ελληνικά', hi: 'हिन्दी' };
const V = new URL(import.meta.url).search; // la versión del sitio, para que el navegador no mezcle archivos viejos
const guardado = leer('oss.idioma') ?? new URLSearchParams(location.search).get('idioma'); // en la dirección, solo si no se puede guardar
const idioma = Object.hasOwn(IDIOMAS, guardado ?? '') ? guardado : 'es';
const T = (await import(`../textos/${idioma}.js${V}`)).default;
const ui = T.ui, $ = (id) => document.getElementById(id);
document.documentElement.lang = idioma;
document.querySelector('meta[name=description]').content = ui.meta;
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

const CLAVE = 'oss.caminos';
let elegidos = {};
try { elegidos = JSON.parse(leer(CLAVE)) || {}; } catch { /* guardado ilegible: se empieza de nuevo */ }
const guardar = () => anotar(CLAVE, JSON.stringify(elegidos));

/* ---------- Escena ---------- */
let esce = null, tecActual = null, cintaActual = null;
let leyendas = [], pedido = 0; // el texto de cada paso en pantalla, y el último movimiento pedido
const datos = {}; // un archivo por cinturón, que se baja cuando hace falta
const traer = (c) => (datos[c] ||= fetch(`data/${c}.json${V}`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { delete datos[c]; throw e; }));
const quieto = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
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
  $('barra').value = t;
  const k = esce.andando ? 'pausa' : 'play';
  if ($('bPlay').dataset.k !== k) { $('bPlay').dataset.k = k; $('bPlay').innerHTML = svg(k); $('bPlay').setAttribute('aria-label', ui[k]); }
  const txt = leyendas.length > 1 ? `${ui.pasoN.replace('{a}', paso + 1).replace('{b}', leyendas.length)}. ${leyendas[paso]}` : leyendas[0];
  if (txt && $('tecPaso').textContent !== txt) $('tecPaso').textContent = txt;
}

/* Pone un movimiento en la escena. `armar` recibe los datos del cinturón y devuelve { tec, desde, conservar, tocar }. */
async function escenificar(cint, titulo, textos, armar) {
  const n = ++pedido;
  leyendas = textos;
  $('tecNombre').textContent = titulo; $('tecPaso').textContent = textos[0];
  if (!esce) return;
  esce.andando = false;
  let d;
  try { d = await traer(cint); } catch (err) { console.error(err); if (n === pedido) avisar(ui.sinDatos); return; }
  if (n !== pedido) return;
  avisar('');
  const { tec, desde = 0, conservar = false, tocar = true } = armar(d);
  $('barra').max = tec.cuadros.length - 1;
  esce.cargar(tec, conservar);
  if (desde) esce.ir(desde);
  if (tocar && !quieto()) esce.tocar(true); else if (tocar && conservar) esce.ir(tec.cuadros.length - 1); else esce.tocar(false);
}
function avisar(t) { $('sin3d').textContent = t; $('sin3d').hidden = !t; }

function vestir(cint) {
  document.documentElement.dataset.cinturon = cint;
  if (cint === cintaActual) return;
  cintaActual = cint;
  const c = CINTA[cint], otro = { ...compa, ...c.otro };
  $('leyenda').innerHTML = `<span><i style="background:${c.yo}"></i>${ui.vos}</span><span><i style="background:${otro.remera}"></i>${ui.otro}</span>`;
  esce?.colores({ ...c, yo: { ...ropa, remera: c.yo, ...(c.corto && { short: c.corto }) }, otro });
}

function mostrar(id) {
  if (id === tecActual) return;
  tecActual = id;
  const t = T.tecnicas[id];
  escenificar(t.cinturon, t.nombre, t.pasos, (d) => ({ tec: d.tecnicas[id] }));
  document.querySelectorAll('[data-tec]').forEach(rotular);
}
const rotular = (b) => { const s = b.querySelector('small'); if (s) s.textContent = b.dataset.tec === tecActual ? ui.viendo : ui.ver; };

/* Un dilema en la escena: la amenaza sola (cuerno null) o la amenaza seguida de un cuerno. */
function mostrarDilema(id, cuerno, sigue) {
  const d = T.dilemas[id];
  tecActual = null;
  const resp = cuerno === null ? null : d.cuernos[cuerno].join('. ');
  escenificar(d.cinturon, d.titulo, resp ? [d.amenaza, resp] : [d.amenaza], (dat) => {
    const { inicio, tramos } = dat.dilemas[id], a = tramos.a;
    if (!resp) return { tec: { cortes: [0, (a?.length || 2) - 1], cuadros: a || [inicio, inicio] }, tocar: !!a };
    const c = tramos['bcd'[cuerno]];
    if (!a) { leyendas = [resp]; $('tecPaso').textContent = resp; return { tec: { cortes: [0, c.length - 1], cuadros: c }, conservar: sigue }; }
    const k = a.length - 1;
    return { tec: { cortes: [0, k, k + c.length - 1], cuadros: [...a, ...c.slice(1)] }, desde: sigue ? k : 0, conservar: sigue };
  });
}

/* ---------- Páginas ---------- */
const enlace = (id) => `<a href="#${id}">${esc(T.decisiones[id].titulo)}</a>`;
// Las apps en las tiendas. No se muestran adentro de la app.
const TIENDAS = [['App Store', 'https://apps.apple.com/app/id6852121586'], ['Google Play', 'https://play.google.com/store/apps/details?id=fit.artesmarciales.oss']];
const tiendas = () => self.NATIVA ? '' : TIENDAS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('');
const pie = () => `<div class="pie"><a href="#la-cueva">${ui.cueva}</a><a href="#mi-camino">${ui.mi}</a><a href="#fuentes">${ui.fuentes}</a><a href="privacidad.html#${idioma}">${ui.privacidad}</a>${tiendas()}</div>`;
const invitacion = () => `<aside class="cueva"><h2>${ui.cuevaTitulo}</h2><p>${ui.cuevaTexto}</p><a class="boton" href="#la-cueva">${ui.cueva}</a></aside>`;

const SECCION = ['dilemas', 'guia', 'tecnicas'];
function pagCinturon(c, sec = 'dilemas') {
  const x = T.cinturones[c], de = (o) => Object.entries(o).filter(([, d]) => d.cinturon === c);
  const ls = de(T.dilemas), ts = de(T.tecnicas);
  const tabs = `<nav class="tabs" aria-label="${ui.secciones}">${SECCION.map((k) => `<a href="#${c}${k === 'dilemas' ? '' : `-${k}`}"${k === sec ? ' aria-current="page"' : ''}>${ui[k]}</a>`).join('')}</nav>`;
  const cab = `<h1>${x.nombre}: ${x.titulo.toLowerCase()}</h1>${tabs}`;
  if (sec === 'dilemas') {
    mostrarPagina(c, null, `${cab}<p class="baj">${ui.dilemaBajada}</p>
      <ol class="lista numerada">${ls.map(([id, d]) => `<li><a href="#d-${id}"><span>${esc(d.titulo)}<em>${esc(d.posicion)}</em></span></a></li>`).join('')}</ol>${pie()}`);
    mostrarDilema(ls[0][0], null);
  } else if (sec === 'guia') {
    const g = T.guias[c], li = (a) => `<ul class="puntos">${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
    mostrarPagina(c, g.pasos[0][2], `${cab}<p class="lead">${esc(x.texto)}</p><p class="regla">${esc(x.regla)}</p>
      <h2>${ui.guiaPasos}</h2><ol class="guia">${g.pasos.map(([t, d, k]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p><button class="ver" data-tec="${k}"><span>${esc(T.tecnicas[k].nombre)}</span> <small></small></button></li>`).join('')}</ol>
      <h2>${ui.guiaErrores}</h2>${li(g.errores)}<h2>${ui.guiaSenales}</h2>${li(g.senales)}
      <h2>${ui.fuera}</h2><p class="baj">${ui.fueraBajada}</p>
      <ul class="lista">${de(T.decisiones).map(([id, d]) => `<li><a href="#${id}"><span>${esc(d.titulo)}</span>${d.caminos[elegidos[id]] ? `<small>${esc(d.caminos[elegidos[id]].titulo)}</small>` : ''}</a></li>`).join('')}</ul>${invitacion()}${pie()}`);
  } else {
    mostrarPagina(c, ts[0][0], `${cab}<ul class="lista">${ts.map(([id, t]) => `<li><button class="fila" data-tec="${id}"><span>${esc(t.nombre)}</span><small></small></button></li>`).join('')}</ul>
      ${cuidado(c)}${pie()}`);
  }
}
const cuidado = (c) => `<p class="regla">${ui.cuidado}${c === 'marron' || c === 'negro' ? ` ${ui.cuidadoLlaves}` : ''} <a href="#la-cueva">${ui.cueva}</a></p>`;

// Un tronco en el medio y una rama hasta el centro de cada tarjeta.
const horqueta = (n) => `<svg class="horqueta" viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const x = ((i + 0.5) / n) * 600; return `<path vector-effect="non-scaling-stroke" d="M300 0C300 26 ${x} 16 ${x} 46"/>`; }).join('')}</svg>`;

function pagDilema(id) {
  const d = T.dilemas[id], n = d.cuernos.length;
  const ids = Object.keys(T.dilemas).filter((k) => T.dilemas[k].cinturon === d.cinturon), i = ids.indexOf(id), otro = ids[(i + 1) % ids.length];
  mostrarPagina(d.cinturon, null, `<a class="volver" href="#${d.cinturon}">← ${ui.volver} ${T.cinturones[d.cinturon].nombre.toLowerCase()} (${i + 1}/${ids.length})</a>
    <h1>${esc(d.titulo)}</h1><p class="donde">${esc(d.posicion)}</p>
    <button class="amenaza" data-cuerno="" aria-pressed="true"><small>${ui.amenaza}</small>${esc(d.amenaza)}</button>
    ${horqueta(n)}
    <div class="cuernos" style="--n:${n}">${d.cuernos.map(([si, hace], k) => `<button data-cuerno="${k}" aria-pressed="false"><b>${esc(si)}</b><span>${esc(hace)}</span></button>`).join('')}</div>
    <h2>${ui.clave}</h2><p class="clave">${esc(d.clave)}</p>
    ${cuidado(d.cinturon)}
    <div class="pie"><a href="#d-${otro}">${ui.siguiente}: ${esc(T.dilemas[otro].titulo)}</a><a href="#${d.cinturon}-guia">${ui.verGuia}</a></div>`, true);
  const bs = [...document.querySelectorAll('[data-cuerno]')];
  bs.forEach((b) => { b.onclick = () => {
    bs.forEach((x) => x.setAttribute('aria-pressed', x === b));
    mostrarDilema(id, b.dataset.cuerno === '' ? null : +b.dataset.cuerno, b.dataset.cuerno !== '');
  }; });
  mostrarDilema(id, null);
}

function pagDecision(id, abierto = elegidos[id]) {
  const d = T.decisiones[id], ks = Object.keys(d.caminos), n = ks.length;
  const c = T.cinturones[d.cinturon];
  mostrarPagina(d.cinturon, d.tec, `<a class="volver" href="#${d.cinturon}">← ${ui.volver} ${c.nombre.toLowerCase()}</a>
    <h1>${esc(d.titulo)}</h1><p class="lead">${esc(d.texto)}</p>
    ${d.postura ? `<p class="postura"><b>${ui.postura}</b>${esc(d.postura)}</p>` : ''}
    ${horqueta(n)}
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
      <p class="sigue">${ui.sigue}<br>${enlace(x.sigue)}</p></div>`;
    if ($('elegir')) $('elegir').onclick = () => { elegidos[id] = k; guardar(); abrir(k); };
  };
  document.querySelectorAll('[data-camino]').forEach((b) => { b.onclick = () => abrir(b.dataset.camino); });
  if (abierto) abrir(abierto);
}

function pagMia() {
  const filas = ORDEN.map((c) => {
    const e = Object.keys(T.decisiones).filter((id) => T.decisiones[id].cinturon === c && T.decisiones[id].caminos[elegidos[id]]);
    return e.length ? `<h2>${T.cinturones[c].nombre}</h2><ul class="lista">${e.map((id) => `<li class="eleccion"><div>${enlace(id)}<p>${esc(T.decisiones[id].caminos[elegidos[id]].titulo)}</p></div><button class="boton linea" data-sacar="${id}" aria-label="${ui.sacar}: ${esc(T.decisiones[id].titulo)}">${ui.sacar}</button></li>`).join('')}</ul>` : '';
  }).join('');
  mostrarPagina(cintaActual || 'blanco', tecActual || 'upa', `<h1>${ui.mi}</h1><p class="lead">${filas ? ui.miBajada : ui.miVacio}</p>${filas}${pie()}`);
  document.querySelectorAll('[data-sacar]').forEach((b) => { b.onclick = () => { delete elegidos[b.dataset.sacar]; guardar(); pagMia(); }; });
}

/* El dojo de Federico: la app llega hasta la idea, y acá se pasa a aprenderlo en persona. */
const CUEVA = {
  wa: 'https://wa.me/5491128575753', web: 'https://lacuevadojo.ninja/', instagram: 'https://www.instagram.com/lacuevadojo/',
  mapa: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('La Cueva Dojo, Av. Gaona 3198, Buenos Aires')}`,
};
function pagCueva() {
  const fuera = (u, t, c = 'boton linea') => `<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
  mostrarPagina(cintaActual || 'blanco', tecActual || 'upa', `<h1>${ui.cuevaTitulo}</h1><p class="lead">${ui.cuevaTexto}</p>
    <div class="acciones">${fuera(`${CUEVA.wa}?text=${encodeURIComponent(ui.cuevaMsg)}`, ui.cuevaWa, 'boton')}${fuera(CUEVA.mapa, ui.cuevaMapa)}${fuera(CUEVA.instagram, 'Instagram')}${fuera(CUEVA.web, ui.cuevaWeb)}</div>
    <h2>${ui.cuevaClases}</h2><p>Av. Gaona 3198, Buenos Aires</p><ul class="puntos"><li>${ui.cuevaAdultos}</li><li>${ui.cuevaChicos}</li></ul><p class="regla">${ui.cuevaNota}</p>
    <p class="lead">${ui.cuevaLejos}</p>${pie()}`);
}

function pagFuentes() {
  mostrarPagina(cintaActual || 'blanco', tecActual || 'upa', `<div class="fuentes"><h1>${ui.fuentes}</h1>${T.fuentes.map(([t, d, u]) => `<h2>${t}</h2><p>${esc(d)}</p>${u ? `<a href="${u}" rel="noopener">${u.replace('https://', '')}</a>` : ''}`).join('')}</div>${pie()}`);
}

function mostrarPagina(cint, tec, html, compacta = false) {
  vestir(cint);
  document.body.classList.toggle('compacta', compacta);
  $('marca').href = `#${cint}`;
  $('cinturones').innerHTML = ORDEN.map((c) => `<a href="#${c}" style="--c:${CINTA[c].c};--punta:${CINTA[c].punta}"${c === cint ? ' aria-current="true"' : ''}><i></i>${T.cinturones[c].nombre}</a>`).join('');
  $('contenido').innerHTML = html;
  if (tec) mostrar(tec);
  document.querySelectorAll('[data-tec]').forEach((b) => {
    rotular(b);
    b.onclick = () => { if (b.dataset.tec === tecActual) { esce?.ir(0); esce?.tocar(true); } else mostrar(b.dataset.tec); };
  });
}

function ruta(e) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (T.decisiones[h]) pagDecision(h); else if (h.startsWith('d-') && T.dilemas[h.slice(2)]) pagDilema(h.slice(2)); else if (h === 'mi-camino') pagMia(); else if (h === 'fuentes') pagFuentes(); else if (h === 'la-cueva') pagCueva();
  else { const [c, s] = h.split('-'); pagCinturon(ORDEN.includes(c) ? c : 'blanco', SECCION.includes(s) ? s : 'dilemas'); }
  if (e) { scrollTo(0, 0); $('contenido').focus({ preventScroll: true }); }
}

$('cinturones').setAttribute('aria-label', ui.cinturones);
$('escena').setAttribute('aria-label', ui.lienzo);
$('idioma').setAttribute('aria-label', ui.idioma);
$('idioma').innerHTML = Object.entries(IDIOMAS).map(([k, n]) => `<option value="${k}" lang="${k}"${k === idioma ? ' selected' : ''}>${n}</option>`).join('');
$('idioma').onchange = (e) => { const l = e.target.value; anotar('oss.idioma', l); if (leer('oss.idioma') === l) location.reload(); else location.search = `?idioma=${l}`; };
armarMandos(); ruta(); addEventListener('hashchange', ruta);

try {
  const { Escenario } = await import(`./escena.js${V}`);
  esce = new Escenario($('lienzo'), { alCambiar });
  window.oss = esce;
  cintaActual = tecActual = null; ruta();
} catch (err) {
  console.error(err);
  avisar(ui.sin3d); $('camara').hidden = $('leyenda').hidden = true; $('botones').hidden = true;
}

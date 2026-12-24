// Controla que los seis idiomas tengan la misma estructura que es.js: mismas claves, mismos pasos y ningún texto vacío.
import es from '../apps/web/textos/es.js';

const FIJOS = new Set(['cinturon', 'tec', 'sigue']); // no se traducen
let fallas = 0;
const mal = (l, donde, que) => { fallas++; console.error(`${l}: ${donde}: ${que}`); };
const llaves = (s) => (s.match(/\{\w+\}/g) || []).sort().join();

function comparar(l, a, b, donde, clave) {
  if (typeof a !== typeof b) return mal(l, donde, 'falta o tiene otro tipo');
  if (typeof a === 'string') {
    if (a && !b.trim()) mal(l, donde, 'está vacío');
    if ((FIJOS.has(clave) && !donde.startsWith('textos.ui')) || a.startsWith('https://')) { if (a !== b) mal(l, donde, 'tenía que ser igual al castellano'); }
    if (llaves(a) !== llaves(b)) mal(l, donde, 'cambian los {huecos}');
    if (l !== 'es' && a === b && a.length > 45 && !a.startsWith('https://')) mal(l, donde, 'quedó sin traducir');
    return;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (!(k in b)) mal(l, `${donde}.${k}`, 'falta'); else if (!(k in a)) mal(l, `${donde}.${k}`, 'sobra'); else comparar(l, a[k], b[k], `${donde}.${k}`, k);
  }
}

for (const l of ['en', 'pt', 'fr', 'el', 'hi']) comparar(l, es, (await import(`../apps/web/textos/${l}.js`)).default, 'textos');
for (const [id, t] of Object.entries(es.dilemas)) if (!es.cinturones[t.cinturon]) mal('es', id, 'cinturón desconocido');
console.log(fallas ? `${fallas} fallas` : 'Los seis idiomas coinciden.');
process.exit(fallas ? 1 : 0);

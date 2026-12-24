// Arma www/ para las apps: el sitio más el puente con el teléfono (native.js).
// Todo va adentro del paquete, así las apps funcionan sin conexión.
import { cpSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aca = dirname(fileURLToPath(import.meta.url));
const www = join(aca, 'www');

rmSync(www, { recursive: true, force: true });
cpSync(join(aca, '../web'), www, { recursive: true });
cpSync(join(aca, 'node_modules/@capacitor/core/dist/capacitor.js'), join(www, 'js/capacitor.js'));
cpSync(join(aca, 'native.js'), join(www, 'js/native.js'));

const index = join(www, 'index.html'), html = readFileSync(index, 'utf8');
const marca = /<script type="module" src="js\/app\.js[^"]*"><\/script>/;
if (!marca.test(html)) throw new Error('Cambió index.html: no encuentro dónde poner native.js');
writeFileSync(index, html.replace(marca, (m) => `<script src="js/capacitor.js"></script>\n<script src="js/native.js"></script>\n${m}`));
console.log('www listo:', www);

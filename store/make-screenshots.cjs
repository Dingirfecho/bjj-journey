// Saca las capturas de las tiendas de la app real, en los seis idiomas y los tres tamaños que piden.
// Necesita Playwright:  npx -p playwright node store/make-screenshots.cjs [es en ...] [iphone ipad android]
const { chromium } = require('playwright');
const { mkdirSync, readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { extname, join } = require('node:path');

const WEB = join(__dirname, '../apps/web');
const MEDIDAS = { iphone: [440, 956, 3], ipad: [1032, 1376, 2], android: [400, 800, 2.7] }; // 1320 × 2868, 2064 × 2752, 1080 × 2160
const pedido = process.argv.slice(2), solo = (todo) => { const x = todo.filter((k) => pedido.includes(k)); return x.length ? x : todo; };
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer((q, r) => {
  try { const p = join(WEB, q.url.split('?')[0]), b = readFileSync(p); r.writeHead(200, { 'content-type': TIPOS[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
});

// [archivo, página, cuadro de la animación (fracción), botón que se toca antes]
const ESCENAS = [
  ['1-dilema', 'd-mariposa-slx', 1, '[data-cuerno="1"]'],
  ['2-dilemas', 'azul', 0.5],
  ['3-guia', 'violeta-guia', 0.7],
  ['4-tecnicas', 'marron-tecnicas', 0.8],
  ['5-decision', 'blanco-tapear', 1, '[data-camino=preguntar]'],
  ['6-la-cueva', 'la-cueva', 0.4],
];

async function sacar(browser, medida, idioma) {
  const [width, height, deviceScaleFactor] = MEDIDAS[medida];
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor, reducedMotion: 'reduce' }), page = await ctx.newPage();
  await ctx.addInitScript((l) => { localStorage.clear(); localStorage.setItem('oss.idioma', l); }, idioma);
  const dir = join(__dirname, 'screenshots', idioma, medida); mkdirSync(dir, { recursive: true });
  await page.goto(`http://localhost:${server.address().port}/index.html`);
  await page.waitForFunction(() => window.oss?.tec, null, { timeout: 60000 });
  for (const [archivo, ancla, cuadro, boton] of ESCENAS) {
    await page.evaluate((h) => { location.hash = h; }, ancla); await page.mouse.move(1, height - 1); await page.waitForTimeout(800);
    if (boton) { await page.click(boton); await page.mouse.move(1, height - 1); await page.waitForTimeout(250); }
    await page.evaluate((c) => { oss.tocar(false); oss.ir(oss.ultimo * c); document.activeElement?.blur(); scrollTo(0, 0); }, cuadro);
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
    await page.screenshot({ path: join(dir, `${archivo}.jpg`), type: 'jpeg', quality: 88, timeout: 60000 });
  }
  await ctx.close();
}

server.listen(0, async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const m of solo(Object.keys(MEDIDAS))) for (const l of solo(['es', 'en', 'pt', 'fr', 'el', 'hi'])) await sacar(browser, m, l);
  await browser.close(); server.close();
});

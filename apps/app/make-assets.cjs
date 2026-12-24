// Dibuja los íconos y las pantallas de inicio de las dos apps, y el banner de Google Play.
// Necesita Playwright:  npx -p playwright node make-assets.cjs   (solo cuando cambia el dibujo)
const { chromium } = require('playwright');
const { mkdirSync, readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { dirname, extname, join } = require('node:path');

const raiz = join(__dirname, '..'), web = join(raiz, 'web'), res = join(raiz, 'android/app/src/main/res'), xc = join(raiz, 'ios/App/App/Assets.xcassets'), store = join(raiz, '../store');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const ROJO = '#c8321f';

// El nudo del cinturón, como en icono.svg. `ancho` es cuánto ocupa la cinta; la cruza entera si pasa del borde.
const nudo = (k, desde = -20, hasta = 84) => `<g transform="translate(32 34) scale(${k}) translate(-32 -36)">
  <path d="M29 38 20 56l8 2 6-18zM35 38l9 18-8 2-6-18z" fill="#fff"/>
  <path d="M${desde} 27H${hasta}v10H${desde}z" fill="#fff"/><path d="M27 24h10v16H27z" fill="#fff" stroke="${ROJO}" stroke-width="2"/></g>`;
const svg = (dentro) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style="position:fixed;inset:0;width:100%;height:100%">${dentro}</svg>`;
const DIBUJO = {
  icon: `<body style="margin:0;background:${ROJO}">${svg(nudo(1.12))}`,
  round: `<body style="margin:0;background:none"><div style="position:fixed;inset:0;border-radius:50%;overflow:hidden;background:${ROJO}">${svg(nudo(1))}</div>`,
  // Los íconos adaptables de Android se dibujan en 108 × 108 y muestran los 72 del medio.
  bg: `<body style="margin:0;background:${ROJO}">`,
  fg: `<body style="margin:0;background:none">${svg(nudo(0.74))}`,
  splash: `<body style="margin:0;background:${ROJO}">${svg(nudo(0.42, 8, 56))}`,
};

const server = createServer((q, r) => {
  try { const p = join(web, q.url.split('?')[0]), b = readFileSync(p); r.writeHead(200, { 'content-type': TIPOS[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
});

server.listen(0, async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), page = await browser.newPage();
  const guardar = async (path, que, width, height = width) => {
    mkdirSync(dirname(path), { recursive: true });
    await page.setViewportSize({ width, height }); await page.setContent(`<!DOCTYPE html>${DIBUJO[que]}`);
    // Las tiendas no aceptan transparencia en el ícono ni en el banner.
    await page.screenshot({ path, omitBackground: que === 'round' || que === 'fg' });
  };
  await guardar(join(store, 'play-icon-512.png'), 'icon', 512);
  await guardar(join(xc, 'AppIcon.appiconset/AppIcon-512@2x.png'), 'icon', 1024);
  for (const s of [1, 2, 3]) for (const d of ['', '-dark']) await guardar(join(xc, `Splash.imageset/Default@${s}x~universal~anyany${d}.png`), 'splash', 2732);
  for (const [d, k] of Object.entries({ ldpi: 0.75, mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
    const dir = join(res, `mipmap-${d}`);
    await guardar(join(dir, 'ic_launcher.png'), 'icon', 48 * k); await guardar(join(dir, 'ic_launcher_round.png'), 'round', 48 * k);
    await guardar(join(dir, 'ic_launcher_background.png'), 'bg', 108 * k); await guardar(join(dir, 'ic_launcher_foreground.png'), 'fg', 108 * k);
  }
  await guardar(join(res, 'drawable/splash.png'), 'splash', 320, 480);
  for (const [d, [a, b]] of Object.entries({ ldpi: [240, 320], mdpi: [320, 480], hdpi: [480, 800], xhdpi: [720, 1280], xxhdpi: [960, 1600], xxxhdpi: [1280, 1920] })) {
    await guardar(join(res, `drawable-port-${d}/splash.png`), 'splash', a, b); await guardar(join(res, `drawable-land-${d}/splash.png`), 'splash', b, a);
  }

  // El banner sale de la escena real: las dos figuras a la derecha y el nombre a la izquierda.
  const b = await browser.newPage({ viewport: { width: 1024, height: 500 }, reducedMotion: 'reduce' });
  await b.goto(`http://localhost:${server.address().port}/index.html#azul`);
  await b.waitForFunction(() => window.oss?.tec, null, { timeout: 60000 });
  await b.addStyleTag({ content: '.panel,.mando,.camara,.leyenda{display:none!important}body{display:block!important}.escena{position:fixed!important;inset:0;height:100%!important}.nombre{position:fixed;z-index:9;left:64px;top:158px;font:150px/1 Dela;color:#fff}.cinta{position:fixed;z-index:8;left:0;top:0;bottom:0;width:560px;background:#c8321f;clip-path:polygon(0 0,100% 0,80% 100%,0 100%)}' });
  await b.evaluate(() => { document.body.insertAdjacentHTML('beforeend', '<div class="cinta"></div><div class="nombre">Oss!</div>'); });
  await b.waitForTimeout(800);
  await b.evaluate(() => { oss.ir(4); oss.zoom(0.9); oss.cam.setViewOffset(1024, 500, -255, 0, 1024, 500); oss.pedir(); });
  await b.waitForTimeout(800);
  await b.screenshot({ path: join(store, 'play-banner-1024x500.png') });
  await browser.close(); server.close();
});

/* Chụp nhiều tư thế camera/mặt cắt trong một lần để chỉnh cảnh: node tests/gallery.mjs <thư-mục-ra> <rộng> <cao> <url> '<json [{name, js}]>' */
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [dir, w, h, url, spec] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errs = [];
page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !/GL Driver|GPU stall/.test(m.text()))) errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 });
for (const { name, js } of JSON.parse(spec)) {
  await page.evaluate(js);
  await page.waitForTimeout(1200);
  const el = await page.$('#canvas-mount');
  await el.screenshot({ path: `${dir}/${name}.png` });
}
console.log(errs.length ? errs.join('\n') : 'console sạch');
await browser.close();

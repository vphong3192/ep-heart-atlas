/* Chụp ảnh nhanh để chỉnh cảnh 3D: node tests/shot.mjs <ra.png> <rộng> <cao> <url> [js chạy sau khi cảnh sẵn sàng] [chờ ms]
   Cần playwright (đã cài sẵn trong môi trường Claude Code web). In ra lỗi console nếu có. */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [out, w, h, url, js, wait] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 }).catch(() => errs.push('scene not ready'));
if (js) { const r = await page.evaluate(js); if (r !== undefined) console.log('eval:', JSON.stringify(r)); }
await page.waitForTimeout(+(wait || 1500));
await page.screenshot({ path: out });
console.log(errs.length ? errs.join('\n') : 'console sạch');
await browser.close();

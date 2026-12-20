/* Chụp ảnh trang xem thử: node models/preview/shoot.mjs <url> <thư mục ra> [w] [h] [scale]
   Mỗi cảnh: [tên file, đoạn JS gọi window.preview]. */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [url, outDir, w = 1100, h = 900, scale = 1, only] = process.argv.slice(2);
const CAM_RA = "const t=[-2.4,-0.4,-0.3]; preview.controls.target.set(...t); preview.camera.position.set(-26,2,3); preview.camera.lookAt(...t); preview.controls.update()";
const SHOTS = [
  ['L1-lai-ap', "preview.setPalette('hybrid'); preview.setView('ap')"],
  ['L2-lai-lao45', "preview.setView('lao45')"],
  ['L3-lai-bon-buong', "preview.setCut('four'); preview.lookCut(); preview.setSites(true); preview.selectSite('site_ap_left_free_wall')"],
  ['L4-lai-mo-nhi-phai', "preview.setCut('none'); preview.setDoor(true); preview.selectSite('site_avnrt_slow'); preview.setLabel('Mở thành tự do nhĩ phải: vị trí đường chậm đang chọn'); " + CAM_RA],
  ['01-ap', "preview.setSites(false); preview.setDoor(false); preview.controls.target.copy(preview.center); preview.setPalette('teaching'); preview.setView('ap')"],
  ['02-rao30', "preview.setView('rao30')"],
  ['03-lao45', "preview.setView('lao45')"],
  ['04-sau', "preview.setView('post')"],
  ['05-cat-dung-ngang', "preview.setView('ap'); preview.setCut('frontal')"],
  ['06-bon-buong', "preview.setCut('four'); preview.lookCut()"],
  ['07-mo-nhi-phai', "preview.setCut('none'); preview.setDoor(true); preview.setLabel('Mở thành tự do nhĩ phải, nhìn từ bên phải'); const t=[-2.4,-0.4,-0.3]; preview.controls.target.set(...t); preview.camera.position.set(-26,2,3); preview.camera.lookAt(...t); preview.controls.update()"],
  ['08-theme-lao45', "preview.setDoor(false); preview.controls.target.copy(preview.center); preview.setPalette('theme'); preview.setView('lao45')"],
  ['09-theme-bon-buong', "preview.setPalette('theme'); preview.setCut('four'); preview.lookCut()"],
];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
const errs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 60000 });
for (const [name, js] of SHOTS) {
  if (only && !name.startsWith(only)) continue;
  await page.evaluate(js); await page.waitForTimeout(700);
  await page.locator('#stage').screenshot({ path: `${outDir}/${name}.png` });
}
console.log(errs.length ? errs.join('\n') : 'console sạch');
await browser.close();

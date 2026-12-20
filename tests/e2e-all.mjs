/* Kiểm thử tổng thể mọi thủ thuật trong content/procedures/manifest.json (luồng D):
   node tests/e2e-all.mjs [http://localhost:8765] [thư-mục-ảnh] [báo-cáo.md]
   Mỗi thủ thuật, trên máy tính 1440×900 và điện thoại 390×844 (cảm ứng): chọn thủ thuật → marker khớp danh sách,
   camera đổi; chọn từng vị trí → tiêu đề, marker đỏ + viền trắng, không bị che (tia từ camera), ảnh (Atlas và ngoài Atlas)
   tải được và có dòng nguồn; mặt cắt mặc định của thủ thuật/vị trí (nếu có); console sạch. Chụp ảnh thủ thuật + từng vị trí. */
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8765';
const shots = process.argv[3] || 'docs/screenshots/v1';
const reportPath = process.argv[4] || null;
fs.mkdirSync(shots, { recursive: true });
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const browser = await chromium.launch({ args });
const rows = [];
const ok = (dev, proc, item, pass, note = '') => { rows.push({ dev, proc, item, pass: !!pass, note }); if (process.env.VERBOSE) console.error(`${pass ? 'ĐẠT ' : 'HỎNG'} ${dev} ${proc} ${item} ${note}`); };

const DEVICES = {
  pc: { viewport: { width: 1440, height: 900 } },
  mb: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }
};
const manifest = await (await fetch(base + '/content/procedures/manifest.json')).json();

for (const [dev, opts] of Object.entries(DEVICES)) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver|GPU stall/.test(t)) errs.push(t); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  await page.goto(base + '/index.html?splash=0&preview=1', { waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 60000 });
  ok(dev, '-', 'mô hình GLB nạp', await page.evaluate(() => window.EP.model.source === 'glb'));

  for (const id of manifest.procedures) {
    const data = await (await fetch(`${base}/content/procedures/${id}.json`)).json();
    const sites = data.sites || [];
    const camBefore = await page.evaluate(() => window.EP.stage.camera.position.toArray());
    await page.evaluate((pid) => document.dispatchEvent(new CustomEvent('ep:select-procedure', { detail: { id: pid } })), id);
    await page.waitForTimeout(2600);
    const st = await page.evaluate(() => {
      const M = window.EP.model, shown = Object.keys(M.markers).filter((n) => M.markers[n].root.visible);
      return { title: document.querySelector('#proc-title').textContent, shown, cam: window.EP.stage.camera.position.toArray(), cut: window.EP.clipper.preset };
    });
    const missing = sites.map((s) => s.marker).filter((m) => !st.shown.includes(m));
    ok(dev, id, `chọn thủ thuật: tiêu đề, ${sites.length} marker`, st.title && missing.length === 0 && st.shown.length === sites.length, missing.length ? 'thiếu ' + missing.join(',') : `${st.shown.length} marker`);
    const moved = Math.hypot(...st.cam.map((v, i) => v - camBefore[i]));
    ok(dev, id, 'camera về góc mặc định', moved > 0.5 || id === manifest.procedures[0], `dời ${moved.toFixed(1)} cm`);
    if (data.cut) ok(dev, id, `mặt cắt mặc định (${JSON.stringify(data.cut)})`, st.cut && st.cut !== 'none', st.cut);
    await page.screenshot({ path: `${shots}/${dev}-${id}-0.png` });

    for (let i = 0; i < sites.length; i++) {
      const s = sites[i];
      await page.evaluate((m) => document.dispatchEvent(new CustomEvent('ep:select-site', { detail: { id: m } })), s.marker);
      await page.waitForTimeout(3200);
      const r = await page.evaluate(async (m) => {
        const E = window.EP, M = E.model, k = M.markers[m], T = E.THREE;
        const figs = [...document.querySelectorAll('#site-figures figure')];
        /* ảnh để loading=lazy ngoài khung cuộn sẽ không tải: ép tải ngay, chờ tối đa 8 s */
        await Promise.all(figs.map((f) => { const im = f.querySelector('img'); if (!im) return null; im.loading = 'eager';
          return im.complete ? null : Promise.race([new Promise((res) => { im.onload = im.onerror = res; }), new Promise((res) => setTimeout(res, 8000))]); }));
        const imgs = figs.map((f) => { const im = f.querySelector('img'), src = f.querySelector('.atlas-source');
          return { ok: !!im && im.naturalWidth > 0, src: im && im.getAttribute('src'), credit: !!(src && src.textContent.trim()) }; });
        /* marker có bị che: tia từ camera tới tâm marker, bỏ qua mesh mờ (opacity < 1) */
        const eye = E.stage.camera.position.clone(), p = M.sitePosition(m), dir = p.clone().sub(eye), d = dir.length();
        const rc = new T.Raycaster(eye, dir.normalize(), 0, d - 0.15);
        const opaque = M.names.filter((n) => M.state[n].visible && M.opacityOf(n) >= 1).map((n) => M.meshes[n]);
        const block = rc.intersectObjects(opaque, false).map((h) => h.object.name);
        const ndc = p.clone().project(E.stage.camera);
        return { title: document.querySelector('#site-title').textContent, red: k.mat.color.getHex(),
          halo: k.halo.visible, block: [...new Set(block)], onScreen: Math.abs(ndc.x) < 0.95 && Math.abs(ndc.y) < 0.95, imgs,
          cut: E.clipper.preset };
      }, s.marker);
      const nAtlas = (s.atlas || []).length, nExtra = (s.extra_figures || []).length;
      ok(dev, id, `${s.marker}: tiêu đề + marker đỏ viền trắng`, r.title.length > 0 && r.red === 0xEE2F51 && r.halo);
      ok(dev, id, `${s.marker}: marker trong khung hình, không bị che`, r.onScreen && r.block.length === 0, r.block.length ? 'che: ' + r.block.join(',') : (r.onScreen ? '' : 'ngoài khung'));
      const bad = r.imgs.filter((x) => !x.ok || !x.credit);
      ok(dev, id, `${s.marker}: ${nAtlas} hình Atlas + ${nExtra} hình khác tải được, có dòng nguồn`, r.imgs.length === nAtlas + nExtra && bad.length === 0, bad.map((x) => x.src).join(',') || `${r.imgs.length} hình`);
      if (s.cut) ok(dev, id, `${s.marker}: mặt cắt (${JSON.stringify(s.cut)})`, r.cut && r.cut !== 'none', r.cut);
      await page.screenshot({ path: `${shots}/${dev}-${id}-${i + 1}.png` });
    }
    await page.evaluate(() => document.dispatchEvent(new CustomEvent('ep:back-to-procedure')));
    await page.waitForTimeout(600);
  }
  ok(dev, '-', 'console không lỗi/cảnh báo của app', errs.length === 0, errs.slice(0, 5).join(' | '));
  await ctx.close();
}
await browser.close();

const pass = rows.filter((r) => r.pass).length;
for (const r of rows) console.log(`${r.pass ? 'ĐẠT ' : 'HỎNG'} ${r.dev} ${r.proc.padEnd(12)} ${r.item}${r.note ? ' – ' + r.note : ''}`);
console.log(`\n${pass}/${rows.length} đạt`);
if (reportPath) {
  const L = ['| Thiết bị | Thủ thuật | Mục | Kết quả | Ghi chú |', '|---|---|---|---|---|'];
  for (const r of rows) L.push(`| ${r.dev === 'pc' ? 'Máy tính' : 'Điện thoại'} | ${r.proc} | ${r.item.replace(/\|/g, '/')} | ${r.pass ? 'đạt' : '**hỏng**'} | ${r.note.replace(/\|/g, '/')} |`);
  fs.writeFileSync(reportPath, `Tổng: ${pass}/${rows.length} đạt.\n\n` + L.join('\n') + '\n');
}
process.exit(pass === rows.length ? 0 : 1);

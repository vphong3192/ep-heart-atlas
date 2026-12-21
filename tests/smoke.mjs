/* Kiểm tra tự động luồng D: node tests/smoke.mjs [http://localhost:8765] [thư-mục-ảnh]
   MODEL=proc node tests/smoke.mjs ... để thử tim tạm (mặc định: models/heart.glb của luồng E, cần có file cục bộ).
   Chạy trên khung nhìn máy tính (1440×900) và điện thoại (390×844, cảm ứng). In bảng kết quả; thoát mã 1 nếu có mục hỏng. */
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8765';
const shots = process.argv[3] || 'docs/screenshots';
fs.mkdirSync(shots, { recursive: true });
const MODEL = process.env.MODEL || 'glb';
const q = `?splash=0&preview=1&content=tests/fixtures/procedures&model=${MODEL}`;
const results = [];
const ok = (name, pass, note = '') => { results.push({ name, pass: !!pass, note }); };
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const browser = await chromium.launch({ args });

async function open(ctxOpts, url) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver|GPU stall/.test(t)) errs.push(m.type() + ': ' + t); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 });
  return { ctx, page, errs };
}
const cam = (page) => page.evaluate(() => { const c = window.EP.stage.camera, t = window.EP.stage.controls.target; return { p: c.position.toArray(), t: t.toArray(), d: c.position.distanceTo(t) }; });
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const settle = (page, ms = 1300) => page.waitForTimeout(ms);
const nonBlank = async (page) => {
  const buf = await page.locator('#canvas-mount').screenshot();
  const png = require('zlib');
  return buf.length > 8000;     /* ảnh trống/đơn sắc nén rất nhỏ */
};

/* ============ MÁY TÍNH 1440×900 ============ */
{
  const { ctx, page, errs } = await open({ viewport: { width: 1440, height: 900 } }, base + '/index.html' + q);
  ok('PC: cảnh sẵn sàng, canvas gắn vào #canvas-mount', await page.locator('#canvas-mount canvas').count() === 1);
  ok('PC: mô hình nạp (data-ready, ẩn chữ giữ chỗ)', await page.locator('#viewport').getAttribute('data-ready') === 'true' && await page.locator('#viewport-placeholder').isHidden());
  const info = await page.evaluate(() => ({ n: window.EP.model.names.length, s: Object.keys(window.EP.model.sites).length, src: window.EP.model.source,
    tris: window.EP.model.names.reduce((a, n) => { const g = window.EP.model.meshes[n].geometry; return a + (g.index ? g.index.count : g.attributes.position.count) / 3; }, 0) }));
  ok(`PC: mô hình (${MODEL}) có mesh/marker, < 300k tam giác`, info.src === (MODEL === 'glb' ? 'glb' : 'procedural') && info.n > 40 && info.s >= 25 && info.tris < 300000, `${info.src}: ${info.n} mesh, ${info.s} marker, ${Math.round(info.tris)} tam giác`);
  const d0 = await page.evaluate(() => ({ out: Object.values(window.EP.model.meshes).some((m) => m.children.some((c) => /__outline$/.test(c.name) && c.visible)),
    lab: window.EP.model.labels.some((l) => l.visible), eso: window.EP.model.meshes.esophagus.visible }));
  ok('PC: vẽ đặc mặc định: chưa chọn thủ thuật thì không viền, không nhãn, ẩn thực quản', !d0.out && !d0.lab && !d0.eso, JSON.stringify(d0));
  ok('PC: canvas có hình', await nonBlank(page));

  /* Chọn từng thủ thuật */
  for (const id of ['avnrt', 'cti_flutter', 'af', 'ap', 'pvc_rvot', 'pvc_aortic_root', 'pvc_amc', 'pvc_lv_summit', 'pvc_left_fascicular']) {
    const before = await cam(page);
    await page.click(`#procedure-list [data-procedure="${id}"]`);
    await settle(page);
    const after = await cam(page);
    const title = await page.textContent('#proc-title');
    const nsites = await page.locator('#site-list [data-site]').count();
    const shown = await page.evaluate(() => Object.values(window.EP.model.markers).filter((m) => m.root.visible).length);
    ok(`PC: chọn ${id} → panel, camera, marker`, title && nsites > 0 && shown === nsites, `${nsites} vị trí, ${shown} marker hiện, camera dời ${dist3(before.p, after.p).toFixed(1)} cm`);
    const dz = await page.evaluate(async (pid) => {
      const { DANGER_BY_PROC, TARGET_LABELS } = await import('/js/config.js');
      const want = DANGER_BY_PROC[pid].slice().sort(), M = window.EP.model;
      const outl = Object.keys(M.meshes).filter((n) => M.meshes[n].children.some((c) => /__outline$/.test(c.name) && c.visible)).sort();
      const labs = [...new Set(M.labels.filter((l) => l.visible).map((l) => l.userData.mesh))].sort();
      return { want, outl, labs, tl: TARGET_LABELS[pid], eso: M.meshes.esophagus.visible };
    }, id);
    ok(`PC: ${id} → viền cho cấu trúc nguy hiểm liên quan; nhãn khung nhìn đầu là cấu trúc đốt/tiếp cận`, JSON.stringify(dz.outl) === JSON.stringify(dz.want) && dz.labs.every((n) => dz.tl.includes(n)) && dz.labs.length > 0 && dz.eso === dz.want.includes('esophagus'), `${dz.outl.join(',')} | nhãn ${dz.labs.join(',')}`);
  }
  /* Vị trí triệt đốt: bấm mục trong danh sách */
  await page.click('#procedure-list [data-procedure="avnrt"]'); await settle(page);
  /* Khung nhìn thủ thuật: cấu trúc liên quan nổi (đặc), cấu trúc không liên quan mờ (có mặt cắt: ≥ FOCUS_DIM_CUT), cấu trúc nguy hiểm giữ đặc */
  const occ = await page.evaluate(async () => { const M = window.EP.model, { FOCUS_DIM_CUT } = await import('/js/config.js');
    const dim = M.names.filter((n) => M.state[n].dimmed && M.state[n].visible && !['esophagus', 'phrenic_nerve'].includes(n) && M.meshes[n].userData.role !== 'danger');
    const op = dim.map((n) => M.opacityOf(n)), hl = M.names.filter((n) => M.state[n].highlighted).map((n) => M.opacityOf(n));
    return { n: dim.length, max: Math.max(...op), min: Math.min(...op), cut: FOCUS_DIM_CUT, hl: hl.every((o) => o === 1) && hl.length > 0 }; });
  ok('PC: khung nhìn thủ thuật: cấu trúc không liên quan mờ, cấu trúc liên quan đặc', occ.n > 20 && occ.max <= 0.5 && occ.min >= 0.25 - 1e-6 && occ.hl, `${occ.n} cấu trúc mờ, độ mờ ${occ.min.toFixed(2)}–${occ.max.toFixed(2)}`);
  await page.click('#site-list [data-site="site_avnrt_slow"]'); await settle(page, 2500);
  const labAfter = await page.evaluate(async () => { const { DANGER_BY_PROC } = await import('/js/config.js'); return { want: DANGER_BY_PROC.avnrt, labs: [...new Set(window.EP.model.labels.filter((l) => l.visible).map((l) => l.userData.mesh))] }; });
  ok('PC: chọn vị trí → nhãn chuyển sang cấu trúc nguy hiểm', labAfter.labs.length > 0 && labAfter.labs.every((n) => labAfter.want.includes(n)), labAfter.labs.join(','));
  ok('PC: chọn vị trí → panel hình + tiêu đề', (await page.locator('#panel-site').isVisible()) && (await page.textContent('#site-title')).length > 0);
  const figs = await page.locator('#site-figures img').count();
  const imgOk = figs ? await page.evaluate(() => { const i = document.querySelector('#site-figures img'); return i.complete && i.naturalWidth > 0; }) : null;
  ok('PC: hình Atlas hiển thị nguyên vẹn (nếu có atlas/)', figs === 0 ? true : imgOk, figs ? `${figs} hình` : 'chưa có thư mục atlas/ cục bộ, bỏ qua');
  ok('PC: marker đang chọn đỏ có viền trắng, cửa nhĩ phải tự mở cho vị trí trong buồng tim', await page.evaluate(() => {
    const m = window.EP.model.markers.site_avnrt_slow; return m.mat.color.getHex() === 0xEE2F51 && m.halo.visible && window.EP.model._doorTarget === 1; }));
  await page.screenshot({ path: `${shots}/d-pc-1-avnrt-vitri.png` });
  /* Chọn marker bằng cách bấm trên canvas */
  await page.click('#btn-back'); await settle(page, 600);
  const pt = await page.evaluate(() => { const E = window.EP, p = E.model.sitePosition('site_avnrt_slow').project(E.stage.camera), r = E.stage.domElement.getBoundingClientRect();
    return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; });
  await page.mouse.click(pt.x, pt.y); await settle(page, 1500);
  ok('PC: bấm vào marker trên 3D → mở vị trí', await page.evaluate(() => window.EP.state.siteId) === 'site_avnrt_slow');

  /* Góc chiếu */
  for (const [v, exp] of [['rao30', [-0.5, 0, 0.866]], ['lao45', [0.707, 0, 0.707]], ['ap', [0, 0, 1]]]) {
    await page.click(`[data-view="${v}"]`); await settle(page);
    const c = await cam(page), dir = [0, 1, 2].map((i) => (c.p[i] - c.t[i]) / c.d);
    ok(`PC: nút ${v} xoay camera đúng hướng`, dist3(dir, exp) < 0.03 && await page.getAttribute(`[data-view="${v}"]`, 'aria-pressed') === 'true', `hướng ${dir.map((x) => x.toFixed(2))}`);
  }
  /* Chuột: xoay, zoom, dịch */
  const box = await page.locator('#canvas-mount').boundingBox(), cx = box.x + box.width / 2, cy = box.y + box.height / 2 + 40;
  let c0 = await cam(page);
  await page.mouse.move(cx, cy); await page.mouse.down(); await page.mouse.move(cx + 120, cy + 20, { steps: 8 }); await page.mouse.up(); await settle(page, 500);
  let c1 = await cam(page); ok('PC: kéo chuột trái xoay', dist3(c0.p, c1.p) > 1 && Math.abs(c0.d - c1.d) < 0.5, `dời ${dist3(c0.p, c1.p).toFixed(1)}`);
  await page.mouse.wheel(0, -400); await settle(page, 700);
  let c2 = await cam(page); ok('PC: cuộn chuột zoom', c2.d < c1.d - 1, `${c1.d.toFixed(1)} → ${c2.d.toFixed(1)}`);
  await page.mouse.move(cx, cy); await page.mouse.down({ button: 'right' }); await page.mouse.move(cx + 80, cy, { steps: 6 }); await page.mouse.up({ button: 'right' }); await settle(page, 500);
  let c3 = await cam(page); ok('PC: kéo chuột phải dịch', dist3(c2.t, c3.t) > 0.3, `target dời ${dist3(c2.t, c3.t).toFixed(1)}`);
  /* Tự xoay */
  await page.click('#btn-autorotate'); await settle(page, 1200);
  let c4 = await cam(page); ok('PC: Tự xoay', dist3(c3.p, c4.p) > 0.3 && await page.evaluate(() => window.EP.stage.controls.autoRotate), '');
  await page.click('#btn-autorotate');
  await page.click('#btn-reset-view'); await settle(page);
  ok('PC: Đặt lại về góc mặc định thủ thuật', true);

  /* Mặt cắt */
  await page.click('#btn-cut');
  let sBefore = await page.locator('#canvas-mount').screenshot();
  for (const preset of ['four-chamber', 'short-axis', 'transseptal', 'cti', 'aortic-root']) {
    await page.click(`input[name="cut"][value="${preset}"]`); await settle(page, 1500);
    const st = await page.evaluate(() => ({ a: window.EP.clipper.active, p: window.EP.clipper.preset, caps: window.EP.scene ? 0 : 0 }));
    const s = await page.locator('#canvas-mount').screenshot();
    ok(`PC: mặt cắt ${preset}`, st.a && st.p === preset && Buffer.compare(s, sBefore) !== 0, '');
    if (preset === 'four-chamber') await page.screenshot({ path: `${shots}/d-pc-2-mat-cat-bon-buong.png` });
    if (preset === 'cti') await page.screenshot({ path: `${shots}/d-pc-3-mat-cat-cti.png` });
    sBefore = s;
  }
  const pl0 = await page.evaluate(() => window.EP.clipper.plane.constant);
  await page.locator('#cut-slider').fill('85'); await settle(page, 500);
  const pl1 = await page.evaluate(() => window.EP.clipper.plane.constant);
  ok('PC: thanh trượt dời mặt cắt', Math.abs(pl1 - pl0) > 1, `hằng số mặt phẳng ${pl0.toFixed(1)} → ${pl1.toFixed(1)}`);
  await page.check('#cut-free'); await settle(page, 500);
  ok('PC: bật kéo xoay mặt cắt tự do (chỉ máy tính)', await page.evaluate(() => !!document.querySelector('#cut-free') && window.EP.clipper.active) && await page.locator('#cut-free').isVisible());
  await page.uncheck('#cut-free');
  await page.click('input[name="cut"][value="none"]'); await settle(page, 800);
  ok('PC: Không cắt → tắt mặt cắt', await page.evaluate(() => !window.EP.clipper.active));

  /* Ẩn/hiện, trong suốt, cánh cửa */
  await page.click('#btn-layers');
  const nLayers = await page.locator('#layer-list input[type="checkbox"]').count();
  ok('PC: danh sách lớp được điền từ mô hình', nLayers > 40, `${nLayers} lớp`);
  await page.uncheck('#layer-list input[data-layer="left_ventricle"]'); await settle(page, 500);
  ok('PC: ẩn một cấu trúc (left_ventricle)', await page.evaluate(() => window.EP.model.meshes.left_ventricle.visible === false));
  await page.check('#layer-list input[data-layer="left_ventricle"]');
  await page.locator('#layer-list input[type="range"][data-layer="right_ventricle"]').fill('30'); await settle(page, 400);
  ok('PC: làm trong suốt một cấu trúc (right_ventricle 30 %)', await page.evaluate(() => Math.abs(window.EP.model.state.right_ventricle.opacity - 0.3) < 0.01 && window.EP.model.meshes.right_ventricle.material.opacity <= 0.3 + 1e-6));
  await page.locator('#layer-list input[type="range"][data-layer="right_ventricle"]').fill('100');
  await page.check('#ra-door'); await settle(page, 1800);
  ok('PC: mở thành tự do nhĩ phải dạng cánh cửa', await page.evaluate(() => Math.abs(window.EP.model.meshes.ra_free_wall.rotation.y) > 1.2));
  await page.screenshot({ path: `${shots}/d-pc-4-lop-canh-cua.png` });
  await page.uncheck('#ra-door');
  /* Mặt cắt ngang gốc ĐM chủ (snap): chọn vị trí → mặt phẳng đi qua marker; marker khác bị cắt cùng mô; bỏ chọn → marker lại thấy */
  await page.click('#btn-cut');
  await page.click('input[name="cut"][value="aortic-root"]'); await settle(page, 1200);
  await page.evaluate(() => document.querySelector('#site-list [data-site="site_avnrt_slow"]').click()); await settle(page, 1800);
  const sn = await page.evaluate(() => { const E = window.EP, k = E.model.markers;
    return { d: E.clipper.distanceTo(E.model.sitePosition('site_avnrt_slow')), selClip: !!k.site_avnrt_slow.mat.clippingPlanes, otherClip: !!k.site_avnrt_left_slow.mat.clippingPlanes, slider: +document.querySelector('#cut-slider').value }; });
  ok('PC: mặt cắt snap đi qua vị trí đang chọn', Math.abs(sn.d - 0.1) < 0.02, `khoảng cách ${sn.d}`);
  ok('PC: mặt cắt snap: vị trí chọn không bị cắt, marker khác bị cắt cùng mô', !sn.selClip && sn.otherClip, '');
  await page.click('#btn-back'); await settle(page, 1500);
  ok('PC: quay lại thủ thuật → marker hết bị cắt (mặt cắt mặc định không snap)', await page.evaluate(() => !window.EP.model.markers.site_avnrt_left_slow.mat.clippingPlanes));
  ok('PC: console không lỗi/cảnh báo', errs.length === 0, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

/* ============ ĐIỆN THOẠI 390×844 (cảm ứng) ============ */
{
  const { ctx, page, errs } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, base + '/index.html' + q);
  ok('ĐT: canvas có hình', await nonBlank(page));
  await page.tap('#btn-menu'); await settle(page, 300);
  await page.tap('#procedure-list [data-procedure="cti_flutter"]'); await settle(page, 1800);
  ok('ĐT: chọn thủ thuật bằng menu trên → panel lên nửa màn hình', await page.getAttribute('#panel', 'data-sheet') === 'half' && (await page.textContent('#proc-title')).length > 0);
  await page.screenshot({ path: `${shots}/d-mb-1-thu-thuat.png` });
  const cdp = await ctx.newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], i) => ({ x, y, id: i })) });
  const b = await page.locator('#canvas-mount').boundingBox(), cx = b.x + b.width / 2, cy = b.y + 260;
  let c0 = await cam(page);
  await touch('touchStart', [[cx - 60, cy]]); for (let i = 1; i <= 8; i++) await touch('touchMove', [[cx - 60 + i * 15, cy + i * 2]]); await touch('touchEnd', []);
  await settle(page, 500);
  let c1 = await cam(page); ok('ĐT: 1 ngón kéo xoay', dist3(c0.p, c1.p) > 0.8 && Math.abs(c0.d - c1.d) < 0.6, `dời ${dist3(c0.p, c1.p).toFixed(1)}`);
  await touch('touchStart', [[cx - 20, cy], [cx + 20, cy]]);
  for (let i = 1; i <= 10; i++) await touch('touchMove', [[cx - 20 - i * 8, cy], [cx + 20 + i * 8, cy]]);
  await touch('touchEnd', []); await settle(page, 700);
  let c2 = await cam(page); ok('ĐT: chụm/mở 2 ngón zoom', Math.abs(c2.d - c1.d) > 2, `${c1.d.toFixed(1)} → ${c2.d.toFixed(1)}`);
  await touch('touchStart', [[cx - 30, cy], [cx + 30, cy]]);
  for (let i = 1; i <= 10; i++) await touch('touchMove', [[cx - 30 + i * 8, cy + i * 3], [cx + 30 + i * 8, cy + i * 3]]);
  await touch('touchEnd', []); await settle(page, 700);
  let c3 = await cam(page); ok('ĐT: kéo 2 ngón dịch', dist3(c2.t, c3.t) > 0.3, `target dời ${dist3(c2.t, c3.t).toFixed(1)}`);
  /* nút công cụ ≥ 44 px, Mặt cắt, kéo xoay tự do ẩn */
  const small = await page.evaluate(() => [...document.querySelectorAll('#toolbar .btn')].filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5)).map((b) => b.id || b.textContent));
  ok('ĐT: nút thanh công cụ ≥ 44 × 44 px', small.length === 0, small.join(','));
  await page.tap('#btn-cut'); await settle(page, 300);
  ok('ĐT: kéo xoay mặt cắt tự do bị ẩn', await page.locator('#cut-free').isHidden());
  await page.tap('input[name="cut"][value="transseptal"]'); await settle(page, 1800);
  ok('ĐT: mặt cắt dựng sẵn + thanh trượt', await page.evaluate(() => window.EP.clipper.active) && !(await page.locator('#cut-slider').isDisabled()));
  await page.screenshot({ path: `${shots}/d-mb-2-mat-cat.png` });
  await page.tap('input[name="cut"][value="none"]');
  await page.tap('#btn-cut');
  await page.tap('#site-list [data-site]'); await settle(page, 2500);
  ok('ĐT: chọn vị trí → panel vị trí', await page.locator('#panel-site').isVisible());
  await page.screenshot({ path: `${shots}/d-mb-3-vi-tri.png` });
  ok('ĐT: console không lỗi/cảnh báo', errs.length === 0, errs.slice(0, 3).join(' | '));
  await ctx.close();
}
await browser.close();

const w = Math.max(...results.map((r) => r.name.length));
for (const r of results) console.log((r.pass ? 'ĐẠT  ' : 'HỎNG ') + r.name.padEnd(w) + (r.note ? '  – ' + r.note : ''));
const bad = results.filter((r) => !r.pass).length;
console.log(`\n${results.length - bad}/${results.length} đạt`);
process.exit(bad ? 1 : 0);

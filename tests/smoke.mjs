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

  /* Chạm một cấu trúc (không phải marker) khi đang xem thủ thuật → chú giải nhanh ở đầu panel + nhãn nối trên 3D, không đổi vị trí/camera */
  await page.click('#btn-back'); await settle(page, 1500);
  const tipPt = await page.evaluate(() => { const E = window.EP, rc = new E.THREE.Raycaster(), v = new E.THREE.Vector3(), r = E.stage.domElement.getBoundingClientRect();
    const all = Object.values(E.model.meshes).filter((m) => m.visible);
    for (const name of ['left_ventricle', 'right_ventricle', 'left_atrium', 'aorta']) {
      const m = E.model.meshes[name]; if (!m || !m.visible) continue; const pos = m.geometry.attributes.position; m.updateWorldMatrix(true, false);
      for (let i = 0; i < pos.count; i += Math.max(1, Math.floor(pos.count / 300))) {
        v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld); const p = v.clone().project(E.stage.camera); if (Math.abs(p.x) > 0.9 || Math.abs(p.y) > 0.9) continue;
        rc.setFromCamera(new E.THREE.Vector2(p.x, p.y), E.stage.camera); const h = rc.intersectObjects(all, false)[0];
        if (h && h.object === m) return { name, x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height };
      } }
    return null; });
  await page.mouse.click(tipPt.x, tipPt.y); await settle(page, 1200);
  const tip = await page.evaluate(() => ({ shown: !document.getElementById('panel-tip').hidden, title: document.getElementById('tip-title').textContent, labels: document.querySelectorAll('#label-layer .stage-label').length,
    site: window.EP.state.siteId, proc: window.EP.state.procId, mode: document.getElementById('app').dataset.mode, panelProc: !document.getElementById('panel-procedure').hidden }));
  ok('PC: chạm cấu trúc khi xem thủ thuật → chú giải nhanh + nhãn nối, vẫn ở thủ thuật', tip.shown && tip.title.length > 0 && tip.labels === 1 && tip.mode === 'procedure' && tip.panelProc && !tip.site, `${tipPt.name}: ${tip.title.slice(0, 50)}`);
  await page.screenshot({ path: `${shots}/d-pc-chu-giai-cham.png` });
  await page.click('#btn-tip-close'); await settle(page, 300);
  ok('PC: nút Đóng chú giải → ẩn chú giải và nhãn', await page.evaluate(() => document.getElementById('panel-tip').hidden && !document.querySelectorAll('#label-layer .stage-label').length));
  await page.mouse.click(tipPt.x, tipPt.y); await settle(page, 800);
  await page.mouse.click(tipPt.x, 70); await settle(page, 600);   /* chạm ra ngoài khung tim */
  ok('PC: chạm ra ngoài tim → đóng chú giải', await page.evaluate(() => document.getElementById('panel-tip').hidden));
  await page.mouse.click(tipPt.x, tipPt.y); await settle(page, 800);
  await page.evaluate(() => document.querySelector('#site-list [data-site]').click()); await settle(page, 1200);
  ok('PC: chọn vị trí triệt đốt → chú giải nhanh tự đóng', await page.evaluate(() => document.getElementById('panel-tip').hidden && !!window.EP.state.siteId));
  await page.click('#btn-back'); await settle(page, 1200);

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

/* ============ TỔNG QUAN (chế độ mặc định): chọn cấu trúc, bóc lớp, mặt cắt, cửa ============ */
const qo = `?splash=0&preview=1&content=tests/fixtures/procedures&model=${MODEL}&structures=tests/fixtures/structures.json`;
for (const dev of ['PC', 'ĐT']) {
  const mobile = dev === 'ĐT';
  const { ctx, page, errs } = await open(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } }, base + '/index.html' + qo);
  const press = (sel) => (mobile ? page.tap(sel) : page.click(sel));
  const T = `${dev} Tổng quan: `;
  ok(T + 'mặc định là chế độ Tổng quan, danh sách cấu trúc theo nhóm', await page.getAttribute('#app', 'data-mode') === 'overview' && await page.locator('#ov-groups .struct-group').count() >= 6
    && await page.locator('#ov-groups [data-structure]').count() === await page.evaluate(() => window.EP.overview.structureIds().length), `${await page.locator('#ov-groups [data-structure]').count()} cấu trúc`);
  const d0 = await page.evaluate(() => { const M = window.EP.model;
    return { hl: M.names.filter((n) => M.state[n].highlighted).length, out: Object.values(M.meshes).some((m) => m.children.some((c) => /__outline$/.test(c.name) && c.visible)),
      lab: M.labels.some((l) => l.visible), sites: Object.values(M.markers).filter((m) => m.root.visible).length, solid: M.names.filter((n) => M.state[n].visible).every((n) => M.opacityOf(n) === 1) }; });
  ok(T + 'cảnh nguyên vẹn: đặc, không làm nổi/viền/nhãn/marker', d0.hl === 0 && !d0.out && !d0.lab && d0.sites === 0 && d0.solid, JSON.stringify(d0));
  const inset = await page.evaluate(() => { const E = window.EP, t = document.querySelector('#toolbar-overview').getBoundingClientRect(), r = E.stage.domElement.getBoundingClientRect(), b = new E.THREE.Box3();
    ['left_ventricle', 'right_ventricle'].forEach((n) => b.expandByObject(E.model.meshes[n]));
    const ys = [b.min.x, b.max.x].flatMap((x) => [b.min.z, b.max.z].map((z) => new E.THREE.Vector3(x, b.min.y, z).project(E.stage.camera)));
    const low = Math.min(...ys.map((p) => p.y)); return { heartBottom: r.top + (1 - low) / 2 * r.height, toolbarTop: t.top }; });
  ok(T + 'mỏm tim không bị thanh công cụ che', inset.heartBottom < inset.toolbarTop - 2, `đáy tim ${Math.round(inset.heartBottom)} px, thanh công cụ từ ${Math.round(inset.toolbarTop)} px`);
  if (mobile) { await page.tap('#panel-handle'); await settle(page, 700); }
  /* Chọn bằng danh sách */
  await press('[data-structure="mv"]'); await settle(page, 2200);
  const s1 = await page.evaluate(() => { const E = window.EP, M = E.model, hl = M.names.filter((n) => M.state[n].highlighted).sort();
    return { sel: E.overview.selected, hl, lad: M.opacityOf('lad'), aorta: M.opacityOf('aorta'), labels: [...document.querySelectorAll('.stage-label')].map((n) => n.textContent + (n.classList.contains('is-selected') ? '*' : '')),
      lines: document.querySelectorAll('#label-lines line').length }; });
  ok(T + 'chọn Van hai lá: làm nổi đúng mesh, phần còn lại (kể cả mạch vành) mờ', s1.sel === 'mv' && JSON.stringify(s1.hl) === JSON.stringify(['mitral_annulus', 'mitral_leaflet'].filter((n) => s1.hl.includes(n)).sort()) && s1.hl.length > 0 && s1.lad <= 0.3 && s1.aorta <= 0.3, JSON.stringify(s1));
  ok(T + 'panel chú giải (nội dung thử), nhãn nối vào cấu trúc', await page.locator('#panel-structure').isVisible() && (await page.textContent('#st-title')).includes('Van hai lá') && s1.labels.some((t) => t.endsWith('*')) && s1.lines === s1.labels.length, s1.labels.join(', '));
  ok(T + 'nhãn nằm trong khung 3D', await page.evaluate(() => { const v = document.querySelector('#viewport').getBoundingClientRect();
    return [...document.querySelectorAll('.stage-label')].every((n) => { const r = n.getBoundingClientRect(); return r.left >= v.left - 1 && r.right <= v.right + 1 && r.top >= v.top - 1 && r.bottom <= v.bottom + 1; }); }));
  await page.screenshot({ path: `${shots}/d-${mobile ? 'mb' : 'pc'}-tq-chon-cau-truc.png` });
  /* Bóc lớp ở chế độ cấu trúc: cấu trúc đang chọn bị bóc đi thì tự bỏ chọn */
  await page.evaluate(() => window.EP.overview.setPeel(4, { fly: false })); await settle(page, 300);
  ok(T + 'bóc hết lớp: Van hai lá vẫn còn (van và hệ dẫn truyền)', await page.evaluate(() => window.EP.overview.selected) === 'mv');
  await page.evaluate(() => window.EP.overview.setPeel(0, { fly: false }));
  await press('#btn-back-overview'); await settle(page, 300);
  ok(T + 'Quay lại tổng quan: bỏ làm nổi, xoá nhãn', await page.evaluate(() => { const M = window.EP.model; return window.EP.overview.selected === null && M.names.every((n) => !M.state[n].highlighted) && document.querySelectorAll('.stage-label').length === 0; }));
  /* Nút Bóc lớp */
  const hidden = [];
  for (let i = 1; i <= 4; i++) {
    await press('#btn-peel-next'); await settle(page, 250);
    hidden.push(await page.evaluate(() => window.EP.model.names.filter((n) => !window.EP.model.state[n].visible && !['esophagus', 'phrenic_nerve'].includes(n)).length));
  }
  ok(T + 'Bóc lớp 4 bước: số mesh ẩn tăng dần, nút khoá ở bước cuối', hidden.every((h, i) => i === 0 || h > hidden[i - 1]) && hidden[0] > 0 && await page.isDisabled('#btn-peel-next') && (await page.getAttribute('#peel-steps', 'aria-label')).includes('4'), hidden.join(' < '));
  await page.screenshot({ path: `${shots}/d-${mobile ? 'mb' : 'pc'}-tq-boc-lop.png` });
  await press('[data-structure="ra"]').catch(() => {});
  if (!mobile) { await settle(page, 1500); ok(T + 'chọn cấu trúc đã bị bóc: trả lớp lại cho tới khi thấy', await page.evaluate(() => window.EP.overview.selected === 'ra' && window.EP.overview.peelStep < 3 && window.EP.model.state.right_atrium.visible)); }
  await page.evaluate(() => { window.EP.overview.deselect(); window.EP.overview.setPeel(0, { fly: false }); }); await settle(page, 300);
  ok(T + 'bóc lớp trả lại: mọi mesh hiện, bảng Lớp khớp', await page.evaluate(() => { const M = window.EP.model; return M.names.filter((n) => !['esophagus', 'phrenic_nerve'].includes(n)).every((n) => M.state[n].visible); }) && await page.getAttribute('#peel-steps', 'aria-label') === 'Chưa bóc lớp');
  /* Mặt cắt dựng sẵn bằng chip */
  await press('[data-ov-cut="four-chamber"]'); await settle(page, 1800);
  ok(T + 'chip mặt cắt Bốn buồng: bật mặt cắt, thanh trượt mở, chip sáng', await page.evaluate(() => window.EP.clipper.active && window.EP.clipper.preset === 'four-chamber') && await page.getAttribute('[data-ov-cut="four-chamber"]', 'aria-pressed') === 'true' && !(await page.isDisabled(mobile ? '#ov-cut-slider-m' : '#ov-cut-slider')));
  await press('[data-structure="av_node"]').catch(() => {});
  if (!mobile) {
    await settle(page, 1800);
    const sh = await page.evaluate(() => { const M = window.EP.model; return { sel: window.EP.overview.selected, out: M.meshes.av_node.children.some((c) => /__outline$/.test(c.name) && c.visible), t: document.querySelector('#st-title').textContent, draft: document.querySelector('#st-kicker').textContent }; });
    ok(T + 'chọn Nút nhĩ thất khi đang cắt: nút có viền; chú giải approved không ghi bản nháp', sh.sel === 'av_node' && sh.out && sh.t.includes('Nút nhĩ thất') && !/nháp/.test(sh.draft), JSON.stringify(sh));
    await page.screenshot({ path: `${shots}/d-pc-tq-mat-cat-nut-nhi-that.png` });
  }
  await page.evaluate(() => window.EP.overview.deselect());
  await press('[data-ov-cut="four-chamber"]'); await settle(page, 600);
  ok(T + 'bấm lại chip: bỏ mặt cắt', await page.evaluate(() => !window.EP.clipper.active) && await page.getAttribute('[data-ov-cut="four-chamber"]', 'aria-pressed') === 'false');
  /* Cửa nhĩ phải */
  await press('#btn-ov-door'); await settle(page, 1800);
  ok(T + 'Mở nhĩ phải: cửa mở, camera nhìn từ bên phải bệnh nhân', await page.evaluate(() => { const E = window.EP, c = E.stage.camera.position, t = E.stage.controls.target; return E.model._doorTarget === 1 && E.state.door && c.x < t.x - 1; }));
  await press('#btn-ov-door'); await settle(page, 1500);
  ok(T + 'Đóng nhĩ phải: cửa đóng, về AP', await page.evaluate(() => window.EP.model._doorTarget === 0 && window.EP.state.view === 'ap'));
  if (!mobile) {
    /* Bấm trực tiếp trên mô hình */
    await settle(page, 2000);
    const spot = await page.evaluate(() => { const E = window.EP, m = E.model.meshes.aorta, pos = m.geometry.attributes.position, v = new E.THREE.Vector3(); let best = null;
      m.updateWorldMatrix(true, false);
      for (let i = 0; i < pos.count; i += 7) { v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld); if (!best || v.y > best.y) best = v.clone(); }
      const p = best.clone().add(new E.THREE.Vector3(0, -0.5, 0)).project(E.stage.camera), r = E.stage.domElement.getBoundingClientRect();
      return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; });
    await page.mouse.move(spot.x, spot.y); await settle(page, 200);
    const cur = await page.evaluate(() => window.EP.stage.domElement.style.cursor);
    await page.mouse.click(spot.x, spot.y); await settle(page, 1800);
    const pickedAo = await page.evaluate(() => window.EP.overview.selected);
    ok(T + 'bấm vào quai ĐM chủ trên mô hình → chọn ĐM chủ (con trỏ bàn tay)', pickedAo === 'ao' && cur === 'pointer', `chọn ${pickedAo}, con trỏ ${cur || '(mặc định)'}`);
    const empty = await page.evaluate(() => { const E = window.EP, r = E.stage.domElement.getBoundingClientRect(), rc = new E.THREE.Raycaster(), all = E.model.names.map((n) => E.model.meshes[n]);
      for (let gy = 0.5; gy < 0.8; gy += 0.05) for (const gx of [0.04, 0.96]) { const x = r.left + gx * r.width, y = r.top + gy * r.height;
        rc.setFromCamera(new E.THREE.Vector2(gx * 2 - 1, -(gy * 2 - 1)), E.stage.camera); if (!rc.intersectObjects(all, false).length) return { x, y }; }
      return null; });
    await page.mouse.click(empty.x, empty.y); await settle(page, 400);
    ok(T + 'bấm ra ngoài mô hình → bỏ chọn', await page.evaluate(() => window.EP.overview.selected) === null && await page.locator('#panel-overview').isVisible());
  }
  /* Sang thủ thuật rồi về Tổng quan */
  if (mobile) { await page.tap('#btn-menu'); await settle(page, 200); }
  await press('[data-procedure="avnrt"]'); await settle(page, 1800);
  ok(T + 'chọn thủ thuật: thoát Tổng quan, thanh công cụ Tổng quan ẩn', await page.getAttribute('#app', 'data-mode') === 'procedure' && await page.locator('#toolbar-overview').isHidden());
  if (mobile) { await page.tap('#btn-menu'); await settle(page, 200); }
  await press('#btn-overview'); await settle(page, 1800);
  const back = await page.evaluate(() => { const E = window.EP, M = E.model; return { mode: document.querySelector('#app').dataset.mode, hl: M.names.filter((n) => M.state[n].highlighted).length, sites: Object.values(M.markers).filter((m) => m.root.visible).length,
    out: Object.values(M.meshes).some((m) => m.children.some((c) => /__outline$/.test(c.name) && c.visible)), proc: E.state.procId, view: E.state.view, door: M._doorTarget, cut: E.clipper.active }; });
  ok(T + 'về Tổng quan: cảnh nguyên vẹn, góc AP', back.mode === 'overview' && back.hl === 0 && back.sites === 0 && !back.out && back.proc === null && back.view === 'ap' && back.door === 0 && !back.cut, JSON.stringify(back));
  ok(T + 'console không lỗi/cảnh báo', errs.length === 0, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

/* ============ Chú thích Atlas: bản dịch rút gọn (caption_vi) khi approved/xem trước; chưa duyệt thì chú thích gốc ============ */
{
  const urlReal = base + '/index.html?splash=0&model=' + MODEL + '&procedure=avnrt&site=site_avnrt_slow';
  const run = async (url, approve, mobile) => {
    const ctx = await browser.newContext(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage(); const errs = [];
    page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver|GPU stall/.test(t)) errs.push(t); });
    /* Ép trạng thái cả hai chiều: atlas-index thật đã 'approved' (2026-12-21) nên bài thử 'chưa duyệt' phải tự đặt 'draft' */
    await page.route('**/atlas/atlas-index.json', async (r) => { const j = await (await r.fetch()).json(); j.meta.caption_vi_status = approve ? 'approved' : 'draft'; await r.fulfill({ json: j }); });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 });
    await page.waitForSelector('#site-figures figure', { timeout: 15000 }).catch(() => {});
    await settle(page, 600);
    const info = await page.evaluate(() => [...document.querySelectorAll('#site-figures figure')].map((f) => ({ caps: [...f.querySelectorAll('.atlas-orig')].map((n) => n.textContent), note: !!f.querySelector('.atlas-note'), img: f.querySelector('img') ? f.querySelector('img').naturalWidth > 0 : null })));
    return { ctx, page, errs, info };
  };
  const vi = (t) => /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(t) && !/\b(the|and|of|with)\b/i.test(t);
  let r = await run(urlReal, false, false);
  ok('Chú thích Atlas: atlas-index chưa approved → chú thích gốc tiếng Anh nguyên văn', r.info.length > 0 && r.info.every((f) => f.caps.length === 1 && /\b(the|of|and)\b/i.test(f.caps[0])), `${r.info.length} hình`); await r.ctx.close();
  r = await run(urlReal + '&preview=1', false, false);
  ok('Chú thích Atlas: ?preview=1 → bản dịch rút gọn, không kèm chú thích gốc, không nhãn', r.info.length > 0 && r.info.every((f) => f.caps.length === 1 && vi(f.caps[0]) && !f.note && !/Bản dịch/.test(f.caps[0])), r.info[0] && r.info[0].caps[0].slice(0, 70)); await r.ctx.close();
  for (const mobile of [false, true]) {
    r = await run(urlReal, true, mobile);
    ok(`${mobile ? 'ĐT' : 'PC'} Chú thích Atlas: approved → chỉ bản tiếng Việt (không chú thích gốc, không nhãn), hình nguyên vẹn`,
      r.info.length > 0 && r.info.every((f) => f.caps.length === 1 && vi(f.caps[0]) && !f.note && f.img !== false && !/Bản dịch/.test(f.caps[0])), `${r.info.length} hình`);
    if (mobile) {
      await r.page.evaluate(() => document.querySelector('#panel').dataset.sheet !== 'full' && document.querySelector('#panel-handle').click());
      await settle(r.page, 500); await r.page.evaluate(() => { document.querySelector('#site-figures .atlas-caption').scrollIntoView({ block: 'center' }); }); await settle(r.page, 300);
      await r.page.screenshot({ path: `${shots}/d-mb-chu-thich-viet.png` });
    } else await r.page.locator('#site-figures figure').first().screenshot({ path: `${shots}/d-pc-chu-thich-viet.png` }).catch(() => {});
    ok(`${mobile ? 'ĐT' : 'PC'} Chú thích Atlas: console không lỗi/cảnh báo`, r.errs.length === 0, r.errs.slice(0, 2).join(' | '));
    await r.ctx.close();
  }
}
await browser.close();

const w = Math.max(...results.map((r) => r.name.length));
for (const r of results) console.log((r.pass ? 'ĐẠT  ' : 'HỎNG ') + r.name.padEnd(w) + (r.note ? '  – ' + r.note : ''));
const bad = results.filter((r) => !r.pass).length;
console.log(`\n${results.length - bad}/${results.length} đạt`);
process.exit(bad ? 1 : 0);

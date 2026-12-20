/* Sinh docs/mesh-names.md (nguồn sự thật cho tên mesh/marker) từ mô hình GLB của luồng E và tim tạm của luồng D:
   node tests/gen-mesh-names.mjs http://localhost:8765 > docs/mesh-names.md
   Cần models/heart.glb có mặt ở thư mục phục vụ (nếu không, chỉ liệt kê tim tạm). */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8765';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

async function collect(model) {
  const page = await browser.newPage();
  await page.goto(`${base}/index.html?splash=0&model=${model}`);
  await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 60000 });
  const data = await page.evaluate(async () => {
    const { labelOf } = await import('/js/labels-vi.js');
    const { countTriangles } = await import('/js/geom.js');
    const E = window.EP, rows = [];
    let tris = 0;
    for (const n of E.model.names) {
      const m = E.model.meshes[n], t = countTriangles(m.geometry); tris += t;
      rows.push({ n, vi: labelOf(n), role: m.userData.role, capped: !!m.userData.capped, door: !!m.userData.door, tris: t });
    }
    return { source: E.model.source, rows, sites: Object.keys(E.model.sites), tris };
  });
  await page.close();
  return data;
}
const glb = await collect('glb'), proc = await collect('proc');
await browser.close();
const hasGlb = glb.source === 'glb';
const main = hasGlb ? glb : proc;
const inProc = new Set(proc.rows.map((r) => r.n)), procSites = new Set(proc.sites);
const extraProc = proc.rows.filter((r) => !main.rows.some((x) => x.n === r.n));

const L = [];
L.push('# Tên mesh và marker', '',
  `Sinh tự động bằng \`node tests/gen-mesh-names.mjs\` từ ${hasGlb ? '`models/heart.glb` (luồng E, chủ dự án duyệt 2026-12-20) và' : ''} tim tạm \`js/heart-proc.js\` (luồng D). Luồng B dùng danh sách này cho \`highlight\`, \`danger\` và \`sites[].marker\`. Tên mới: E thêm vào GLB, D thêm vào tim tạm rồi chạy lại script (snake_case, tiếng Anh, mục 7 của project).`, '',
  '- **Đặc/kín** (`capped`): tham gia tô đặc mặt cắt; mesh phải kín (watertight). Mảnh hở (mốc, vòng van, lá van, vách) không tô đặc: trong GLB đặt `extras: {"capped": false}`.',
  '- **Cửa**: `ra_free_wall` có `extras.door`; gốc xoay (origin) của mesh tại bản lề đứng ở mép sau của cửa sổ thành tự do.',
  '- Vai trò màu lấy từ `js/theme.js` theo tên (cột "Vai trò").', '',
  `Tổng ${main.rows.length} mesh, ${main.tris} tam giác (${hasGlb ? 'GLB' : 'tim tạm'})${hasGlb ? `; tim tạm ${proc.rows.length} mesh, ${proc.tris} tam giác` : ''}.`, '',
  '## Mesh', '', '| Tên | Tiếng Việt (CẦN DUYỆT) | Vai trò màu | Đặc/kín | Tam giác | Có trong tim tạm |', '|---|---|---|---|---|---|');
for (const r of main.rows) L.push(`| \`${r.n}\` | ${r.vi} | ${r.role} | ${r.capped ? 'có' : 'không'}${r.door ? ' (cửa)' : ''} | ${r.tris} | ${inProc.has(r.n) ? 'có' : 'không'} |`);
for (const r of extraProc) L.push(`| \`${r.n}\` | ${r.vi} | ${r.role} | ${r.capped ? 'có' : 'không'} | (chỉ tim tạm) | có |`);
L.push('', '## Marker vị trí triệt đốt (Object3D rỗng)', '',
  'Tên dạng `site_<thủ-thuật>_<tên>`. Luồng B chỉ dùng các tên dưới đây trong `sites[].marker`; cần vị trí mới thì ghi yêu cầu vào `docs/STATUS.md` để D/E thêm.', '', '| Marker | Thủ thuật (mã) | Có trong tim tạm |', '|---|---|---|');
const proc_ = (s) => s.startsWith('site_avnrt') ? 'avnrt' : s.startsWith('site_flutter') ? 'cti_flutter' : s.startsWith('site_af') ? 'af' : s.startsWith('site_ap') ? 'ap' : (s === 'site_ovt_rvot' || s === 'site_ovt_pulmonary_sinus') ? 'pvc_rvot' : s === 'site_ovt_amc' ? 'pvc_amc' : s === 'site_ovt_lv_summit' ? 'pvc_lv_summit' : s === 'site_ovt_left_bundle' ? 'pvc_left_fascicular' : 'pvc_aortic_root';
const allSites = [...main.sites, ...proc.sites.filter((s) => !main.sites.includes(s))];
for (const s of allSites) L.push(`| \`${s}\` | ${proc_(s)} | ${procSites.has(s) ? 'có' : 'không'} |`);
console.log(L.join('\n'));

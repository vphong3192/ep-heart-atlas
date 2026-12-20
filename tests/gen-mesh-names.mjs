/* Sinh docs/mesh-names.md từ tim tạm (nguồn sự thật cho tên mesh/marker): node tests/gen-mesh-names.mjs http://localhost:8765 > docs/mesh-names.md */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8765';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.goto(base + '/index.html?splash=0&model=proc');
await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 });
const data = await page.evaluate(async () => {
  const { THEME, roleOf } = await import('/js/theme.js');
  const { labelOf } = await import('/js/labels-vi.js');
  const { countTriangles } = await import('/js/geom.js');
  const E = window.EP, rows = [];
  let tris = 0;
  for (const n of E.model.names) {
    const m = E.model.meshes[n], t = countTriangles(m.geometry); tris += t;
    rows.push({ n, vi: labelOf(n), role: E.model.meshes[n].userData.role, capped: !!m.userData.capped, door: !!m.userData.door, tris: t });
  }
  const sites = Object.keys(E.model.sites);
  return { rows, sites, tris };
});
await browser.close();
const L = [];
L.push('# Tên mesh và marker (tim tạm của luồng D)', '',
  'Sinh tự động bằng `node tests/gen-mesh-names.mjs` từ `js/heart-proc.js` (nguồn sự thật tên). Luồng B dùng danh sách này cho `highlight` và `sites[].marker`; luồng E đặt đúng các tên này trong `models/heart.glb` (snake_case, tiếng Anh, mục 7 của project).', '',
  '- **Đặc/kín** (`capped`): tham gia tô đặc mặt cắt; mesh phải kín (watertight). Mảnh hở (mốc, vòng van, lá van, vách) không tô đặc: trong GLB đặt `extras: {"capped": false}`.',
  '- **Cửa**: `ra_free_wall` có `userData.door`; trong GLB cần gốc xoay (origin) tại bản lề đứng ở mép sau của cửa sổ thành tự do.',
  '- Vai trò màu lấy từ `js/theme.js` theo tên (cột "Vai trò"); tên chưa có quy tắc đang được D ánh xạ tạm (xem `docs/STATUS.md`).', '',
  `Tổng ${data.rows.length} mesh, ${data.tris} tam giác (tim tạm).`, '',
  '## Mesh', '', '| Tên | Tiếng Việt (CẦN DUYỆT) | Vai trò màu | Đặc/kín | Tam giác |', '|---|---|---|---|---|');
for (const r of data.rows) L.push(`| \`${r.n}\` | ${r.vi} | ${r.role} | ${r.capped ? 'có' : 'không'}${r.door ? ' (cửa)' : ''} | ${r.tris} |`);
L.push('', '## Marker vị trí triệt đốt (Object3D rỗng)', '',
  'Tên dạng `site_<thủ-thuật>_<tên>`. Luồng B chỉ dùng các tên dưới đây trong `sites[].marker`; cần vị trí mới thì ghi yêu cầu vào `docs/STATUS.md` để D/E thêm.', '', '| Marker | Thủ thuật (mã) |', '|---|---|');
const proc = (s) => s.startsWith('site_avnrt') ? 'avnrt' : s.startsWith('site_flutter') ? 'cti_flutter' : s.startsWith('site_af') ? 'af' : s.startsWith('site_ap') ? 'ap' : 'outflow_pvc';
for (const s of data.sites) L.push(`| \`${s}\` | ${proc(s)} |`);
console.log(L.join('\n'));

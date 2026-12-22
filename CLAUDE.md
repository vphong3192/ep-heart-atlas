# CLAUDE.md – quy ước code cho mọi thread (EP Heart Atlas 3D)

Web app tĩnh (HTML + ES module + Three.js), chạy trên GitHub Pages, **không bước build**. Chủ dự án và người duyệt cuối nội dung chuyên môn, thiết kế: BS V.Phong. Trả lời tiếng Việt, xưng "tôi", gọi chủ dự án là "anh".

## Chạy và kiểm thử
- Server tĩnh: `python3 -m http.server 8765` rồi mở `http://localhost:8765/index.html`.
- Tham số URL: `?splash=0` (bỏ màn hình mở đầu), `?preview=1` (hiện nội dung `draft`), `?content=<thư mục>` (đọc nội dung từ thư mục khác, vd. `tests/fixtures/procedures`), `?model=proc` (ép dùng tim tạm), `?procedure=<id>&site=<marker>` (mở thẳng), `?ui-demo=<trạng thái>` (giao diện với dữ liệu giữ chỗ, luồng F), `?structure=<mã>&peel=<0-4>` (mở thẳng một cấu trúc/bước bóc lớp ở chế độ Tổng quan), `?structures=<json>` (chú giải cấu trúc từ file khác), `?lang=en|vi` (ngôn ngữ giao diện và nội dung, mặc định tiếng Việt; nút VI | EN ở màn hình chính).
- Chụp ảnh/kiểm thử bằng Playwright có sẵn: `node tests/shot.mjs <ra.png> 1440 900 "<url>"`; `node tests/smoke.mjs http://localhost:8765` (kiểm tra tự động, in kết quả); `node tests/gallery.mjs ...` (nhiều tư thế camera); `node tests/i18n-e2e.mjs http://localhost:8765 <thư-mục-ảnh>` (chuyển ngôn ngữ Việt/Anh); `node tests/e2e-all.mjs http://localhost:8765 <thư-mục-ảnh> <báo-cáo.md>` (kiểm thử tổng thể mọi thủ thuật trong `manifest.json`, mọi vị trí, máy tính + điện thoại; cần `?preview=1` cho nội dung draft – script tự thêm).
- Console phải sạch (không lỗi, không cảnh báo của app). Riêng `404` của `content/procedures/<id>.json` chưa viết là bình thường; luồng B thêm `content/procedures/manifest.json` (`{"procedures": ["avnrt", ...]}`) thì app chỉ nạp các mã có trong đó và hết 404.
- Mô hình: `js/config.js` có cờ `USE_GLB = true` → nạp `models/heart.glb` (luồng E); thiếu file thì tự dùng tim tạm. `?model=proc` ép tim tạm, `?model=glb` ép GLB. Kiểm thử: `node tests/smoke.mjs` (GLB, cần file cục bộ) và `MODEL=proc node tests/smoke.mjs`.

## Sở hữu file (không sửa file của luồng khác; cần đổi thì ghi `docs/STATUS.md` và báo điều phối)
| Luồng | File |
|---|---|
| A Atlas | `atlas/` |
| B Nội dung | `content/procedures/*.json`, `content/glossary.md` |
| C Rà soát | `docs/reviews/` |
| D App | `js/*.js` (trừ `js/theme.js`), `js/vendor/`, `tests/`, `CLAUDE.md`, `docs/mesh-names.md`; phần gắn logic trong `index.html` (importmap, `<script type="module">`) |
| E Mô hình | `models/` |
| F Giao diện | `css/`, `docs/ui-spec.md`, `js/theme.js`, khung `index.html`, `assets/brand/` |

## Quy ước chung
- Mỗi thread: nhánh mới, **một draft PR**, tên `[A|B|C|D|E|F] mô tả ngắn`. Không merge, không force-push, không đổi cài đặt GitHub Pages khi chưa được chủ dự án đồng ý (merge vào `main` = xuất bản).
- Bàn giao bằng file trong repo; cập nhật `docs/STATUS.md`.
- Màu chỉ từ `css/tokens.css` (giao diện) và `js/theme.js` (vật liệu 3D). Không đặt mã màu, font, bố cục trong JS. Đỏ chỉ cho vị trí triệt đốt đang chọn.
- Dữ liệu vào DOM chỉ bằng `textContent` (qua `window.EPUI`), không `innerHTML` với nội dung từ JSON.
- Song ngữ (`docs/i18n.md`): chuỗi giao diện mới viết tiếng Việt trong code như thường, thêm bản Anh vào `js/i18n-en.js` (HTML: `data-i18n`; JS: `T('…')`), chạy `node tests/check-i18n.mjs`. Nội dung chuyên môn bản Anh là file phủ `content/procedures/en/<id>.json`, `content/en/structures.json` (luồng B); thiếu bản Anh thì app hiện tiếng Việt, không để trống.
- Tiếng Việt chuyên khoa theo mục 12 project: "capture" = "tạo nhịp"/"dẫn", không "bắt"; số thập phân dùng dấu phẩy; thuật ngữ mới đánh dấu [CẦN DUYỆT].
- Không bịa trích dẫn, số liệu, thông số năng lượng (mục 13). Hình Atlas hiển thị nguyên vẹn, không lớp phủ (mục 9, điều chỉnh theo `docs/ui-spec.md` mục 8).

## Three.js (luồng D)
- Three.js r187 đã đóng gói (rút gọn) tại `js/vendor/three/` (lõi + OrbitControls, TransformControls, GLTFLoader, DRACOLoader, meshopt, bộ giải Draco). Nạp qua importmap trong `index.html`: `import * as THREE from 'three'`, `import {...} from 'three/addons/...'`. Cập nhật phiên bản: cài `three` bằng npm ở thư mục tạm, rút gọn bằng esbuild (`--minify --format=esm`), chép đè, ghi vào `docs/STATUS.md`.
- Hệ trục tim tạm (cm): x+ trái bệnh nhân, y+ trên, z+ trước. Góc chiếu: AP camera ở +z; RAO 30° ở (−sin30°, 0, cos30°); LAO 45° ở (+sin45°, 0, cos45°).
- Cấu trúc module: `scene.js` (renderer, camera, bay camera, chọn marker) · `model.js` (nạp GLB hoặc tim tạm, vật liệu theo theme, marker, nhãn nguy hiểm, cửa nhĩ phải) · `clipping.js` (mặt cắt + tô đặc stencil) · `heart-proc.js` + `geom.js` (tim tạm) · `content.js` (đọc JSON, atlas) · `app.js` (nối `ep:*` ↔ cảnh 3D) · `anchors.js` (tâm khung nhìn, mặt cắt tính từ mốc của GLB) · `overview.js` + `structures.js` (chế độ Tổng quan: chọn cấu trúc, bóc lớp, nhãn nối; dữ liệu nhóm cấu trúc và các bước bóc lớp ở `structures.js`) · `i18n.js` + `i18n-en.js` + `labels-en.js` (song ngữ Việt/Anh, xem `docs/i18n.md`) · `config.js` (mã thủ thuật, góc chiếu, mặt cắt chỉnh tay cho tim tạm, `DANGER_BY_PROC`, `NEIGHBOURS`, `LOOK`).
- Tên mesh/marker: `docs/mesh-names.md` là nguồn sự thật (sinh bằng `node tests/gen-mesh-names.mjs` từ GLB + tim tạm). Tên mới: E thêm vào GLB, D thêm vào `js/heart-proc.js` (và `js/labels-vi.js`), chạy lại script, báo B/F.
- Viền + nhãn nguy hiểm chỉ hiện cho thủ thuật đang chọn (`DANGER_BY_PROC` hoặc trường `danger` của JSON). Mặc định vẽ đặc, không viền, không nhãn.
- Mesh tham gia tô đặc mặt cắt phải **kín**. Mảnh hở (mốc, vòng van, lá van, vách) đặt `userData.capped = false` (GLB: `extras.capped`).
- Hiệu năng: mục tiêu GLB < 15 MB, < 300k tam giác; hạn chế chồng nhiều lớp trong suốt; vòng lặp chỉ vẽ khi có thay đổi.

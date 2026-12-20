# Trạng thái dự án và yêu cầu giữa các luồng

Cập nhật lần cuối: 2026-12-20 (luồng D thêm mục D; mục F do luồng F). Giao diện F đã được chủ dự án duyệt sơ bộ, luồng D có thể dựng scene trên khung này; PR #2 chưa merge.

## Luồng F – giao diện
| Hạng mục | Trạng thái |
|---|---|
| `assets/brand/logo_khoa.png` | xong (chỉ logo Khoa, theo yêu cầu chủ dự án) |
| `css/tokens.css`, `css/app.css` | xong, chủ dự án duyệt sơ bộ 2026-12-20 (chưa merge) |
| `js/theme.js` | xong (màu 3D theo tên mesh) |
| `index.html` (màn hình mở đầu, thanh thủ thuật, khung 3D, thanh công cụ, panel, Giới thiệu) | xong |
| `docs/ui-spec.md` | xong |

## Luồng D – scene 3D
| Hạng mục | Trạng thái |
|---|---|
| Three.js r187 đóng gói tại `js/vendor/three/` (importmap, không build) | xong |
| Tim tạm dựng bằng code (44 mesh, 25 marker, ~75k tam giác), tên theo mục 7; có thêm cấu trúc PVC ngoài RVOT: `aortic_root`, `aortic_cusp_*`, `aortomitral_continuity`, `lv_summit`, `left_bundle_branch` | xong, danh sách ở `docs/mesh-names.md` |
| Camera: kéo/cuộn/chụm/dịch, RAO 30° / LAO 45° / AP, tự xoay, bay mượt, góc mặc định theo thủ thuật | xong |
| Mặt cắt dựng sẵn (bốn buồng, trục ngắn, qua vách liên nhĩ, dọc qua CTI) + thanh trượt + tô đặc stencil; xoay tự do chỉ máy tính | xong |
| Ẩn/hiện, trong suốt từng cấu trúc; mở thành tự do nhĩ phải dạng cánh cửa; viền đứt nét + nhãn cho cấu trúc nguy hiểm | xong |
| Đọc `content/procedures/<id>.json` (draft ẩn trừ `?preview=1`), hình Atlas từ `atlas/atlas-index.json` | xong, thử bằng `tests/fixtures/procedures` |
| Nạp `models/heart.glb` (Draco/meshopt) | viết xong, đã thử vòng xuất–nạp bằng GLB sinh từ tim tạm (đổi cm→m); bật bằng `USE_GLB` trong `js/config.js` |
| Tự kiểm tra: `node tests/smoke.mjs` | 43/43 đạt (2026-12-20): máy tính 1440×900 và điện thoại 390×844 cảm ứng; console sạch |

Mã thủ thuật: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`. Marker: `site_<…>` (xem `docs/mesh-names.md`).

## Yêu cầu cho luồng D (từ F)
- Gắn renderer vào `#canvas-mount`; đọc sự kiện `ep:*` và dùng `window.EPUI` (mục 7 của `docs/ui-spec.md`).
- Khối script "SHELL" cuối `index.html` hiện do F viết; D chưa chuyển, chỉ thêm importmap và `<script type="module" src="js/app.js">`.
- Màu 3D lấy từ `js/theme.js` (`specFor`, `siteSpec`); không đặt màu trong code scene.

## Đã xử lý yêu cầu của D (2026-12-20)
- `theme.js`: thêm quy tắc `landmark` cho `aortomitral_continuity`, `lv_summit`, `left_bundle_branch`; thêm `THEME.dim.opacityCut` = 0,55. D đã xóa bảng `EXTRA_ROLE` và `DIM_CUT` tạm trong `js/model.js` (dùng `specFor` và `THEME.dim.opacityCut`).
- HTML mặc định đã đổi mã thủ thuật cho khớp luồng A/B: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`.
- Cỡ chữ/độ lớn nhãn 3D nguy hiểm: F không yêu cầu thay đổi, D giữ sprite hiện tại.

## Đã xử lý yêu cầu của E: bảng màu lai (2026-12-20)
- `js/theme.js`: màu theo nhóm giải phẫu (`THEME.groups`, `groupOf`), `cap.color` = #B8665A, `site.selected` thêm `halo` trắng, thêm `THEME.gizmo`. `specFor` trả thêm `group`; API cũ giữ nguyên.
- `css/tokens.css`: thêm `--c3d-*` cho chú giải; chú giải HTML liệt kê các nhóm màu; `docs/ui-spec.md` mục 1 và 9 ghi ngoại lệ so với mục 6.
- Việc cho D: dùng `siteSpec(true).halo/haloScale` để vẽ viền trắng; dùng `THEME.gizmo` thay `THEME.roles.valve.color` trong `js/clipping.js` (`tc.setColors`); xem lại màu nền khung 3D khi có GLB của E.

## Yêu cầu của D cho luồng B
- Dùng đúng tên mesh/marker trong `docs/mesh-names.md` cho `highlight` và `sites[].marker`. Cần vị trí/mesh mới thì ghi vào đây.
- Thêm `content/procedures/manifest.json` dạng `{"procedures": ["avnrt", "cti_flutter"]}` để app chỉ nạp file có thật.
- Dạng dữ liệu app chấp nhận: `camera` = `"rao30"|"lao45"|"ap"` hoặc `{view, azimuth, elevation, dist, target}`; `cut` = `"four-chamber"|"short-axis"|"transseptal"|"cti"` hoặc `{preset, offset}`; `tips[]`/`pitfalls[]`/`refs[]` = chuỗi hoặc `{text, source, cite}`; `sites[].atlas` = mã hình (vd. `fig_2-19`); trường tùy chọn của vị trí: `name` (tên ngắn trong danh sách), `camera`, `cut`, `door` (true: mở cửa nhĩ phải).
- Chọn `highlight` gọn (cấu trúc mấu chốt, không liệt kê cả buồng tim): phần còn lại bị làm mờ.

## Yêu cầu của D cho luồng E
- GLB đặt tên mesh/marker đúng `docs/mesh-names.md`; mesh đặc phải kín; mảnh hở `extras.capped=false`; `ra_free_wall` có gốc xoay (origin) tại bản lề đứng ở mép sau cửa sổ thành tự do. GLB khai báo `scenes[0].extras.units = "cm"` thì app giữ nguyên toạ độ (hệ trục bệnh nhân của tim tạm); GLB khác được chuẩn hóa tâm/kích thước.

## Yêu cầu cho luồng E
- Tên mesh/marker theo mục 7 của project. `js/theme.js` gán màu theo tên (bảng `RULES`); mesh tên mới cần bổ sung quy tắc ở đó (báo F).

## Việc cần chủ dự án quyết định
- Giữ phần ghi tên "Chủ dự án và người duyệt nội dung chuyên môn: BS V.Phong" trong hộp Giới thiệu không? [CẦN DUYỆT]
- Hộp Giới thiệu ghi "dùng với sự cho phép cho mục đích giáo dục", chưa nêu tên bên cấp phép. Chủ dự án cho biết đã xin được phép; bổ sung tên bên cấp phép nếu muốn. [CẦN DUYỆT]
- Ghi nguồn Atlas một lần ở Giới thiệu, không ghi từng hình (theo chủ dự án 2026-12-20). Dòng nguồn từng hình là tùy chọn.

## Trạng thái thủ thuật (nội dung)
Chưa có (luồng B chưa chạy). App đọc được bản thử `tests/fixtures/procedures/` (nội dung giữ chỗ, không phải chuyên môn).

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

## Yêu cầu của D cho luồng F
- `js/theme.js` thiếu quy tắc cho 3 tên mesh mới: `aortomitral_continuity`, `lv_summit` → `landmark`; `left_bundle_branch` → `landmark` (hoặc vai trò riêng nếu F muốn). D đang ánh xạ tạm trong `js/model.js` (`EXTRA_ROLE`); khi F thêm quy tắc thì D xóa bảng tạm.
- Khi có mặt cắt, cấu trúc bị làm mờ ở 0,25 khó đọc mặt cắt; D tạm dùng sàn độ mờ 0,55 (`DIM_CUT` trong `js/model.js`). Đề nghị F thêm `THEME.dim.opacityCut`.
- Nhãn 3D (nguy hiểm) hiện là sprite dựng từ `THEME.danger.label`; nếu F muốn cỡ chữ/độ lớn khác, ghi vào đây.
- `docs/ui-spec.md` ghi id mặc định `flutter`, `ovt` trong HTML; D thay danh sách bằng `EPUI.renderProcedureList` với mã `cti_flutter`, `outflow_pvc` (khớp luồng A/B). Nên cập nhật HTML mặc định cho khớp.

## Yêu cầu của D cho luồng B
- Dùng đúng tên mesh/marker trong `docs/mesh-names.md` cho `highlight` và `sites[].marker`. Cần vị trí/mesh mới thì ghi vào đây.
- Thêm `content/procedures/manifest.json` dạng `{"procedures": ["avnrt", "cti_flutter"]}` để app chỉ nạp file có thật.
- Dạng dữ liệu app chấp nhận: `camera` = `"rao30"|"lao45"|"ap"` hoặc `{view, azimuth, elevation, dist, target}`; `cut` = `"four-chamber"|"short-axis"|"transseptal"|"cti"` hoặc `{preset, offset}`; `tips[]`/`pitfalls[]`/`refs[]` = chuỗi hoặc `{text, source, cite}`; `sites[].atlas` = mã hình (vd. `fig_2-19`); trường tùy chọn của vị trí: `name` (tên ngắn trong danh sách), `camera`, `cut`, `door` (true: mở cửa nhĩ phải).
- Chọn `highlight` gọn (cấu trúc mấu chốt, không liệt kê cả buồng tim): phần còn lại bị làm mờ.

## Yêu cầu của D cho luồng E
- GLB đặt tên mesh/marker đúng `docs/mesh-names.md`; mesh đặc phải kín; mảnh hở `extras.capped=false`; `ra_free_wall` có gốc xoay (origin) tại bản lề đứng ở mép sau cửa sổ thành tự do. App tự chuẩn hóa kích thước/tâm. Mặt cắt dựng sẵn (`js/config.js`, `CUTS`) và các góc nhìn đang đặt theo tim tạm, sẽ chỉnh lại khi có GLB thật.

## Yêu cầu cho luồng E
- Tên mesh/marker theo mục 7 của project. `js/theme.js` gán màu theo tên (bảng `RULES`); mesh tên mới cần bổ sung quy tắc ở đó (báo F).

## Việc cần chủ dự án quyết định
- Giữ phần ghi tên "Chủ dự án và người duyệt nội dung chuyên môn: BS V.Phong" trong hộp Giới thiệu không? [CẦN DUYỆT]
- Hộp Giới thiệu ghi "dùng với sự cho phép cho mục đích giáo dục", chưa nêu tên bên cấp phép. Chủ dự án cho biết đã xin được phép; bổ sung tên bên cấp phép nếu muốn. [CẦN DUYỆT]
- Ghi nguồn Atlas một lần ở Giới thiệu, không ghi từng hình (theo chủ dự án 2026-12-20). Dòng nguồn từng hình là tùy chọn.
- Mã (`id`) thủ thuật mặc định trong HTML (`avnrt`, `flutter`, `af`, `ap`, `ovt`) chỉ là đề xuất; luồng B quyết định khi đặt tên `content/procedures/<id>.json`.

## Trạng thái thủ thuật (nội dung)
Chưa có (luồng B chưa chạy). App đọc được bản thử `tests/fixtures/procedures/` (nội dung giữ chỗ, không phải chuyên môn).

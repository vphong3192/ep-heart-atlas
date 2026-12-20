# Trạng thái dự án và yêu cầu giữa các luồng

Cập nhật lần cuối: 2026-12-20 (luồng D thêm mục D; mục F do luồng F; luồng E thêm mục E, chủ dự án duyệt mô hình mẫu). Giao diện F đã được chủ dự án duyệt sơ bộ, luồng D có thể dựng scene trên khung này; PR #2 chưa merge.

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

## Luồng E – mô hình 3D (bản mẫu, chờ duyệt)
| Hạng mục | Trạng thái |
|---|---|
| `models/heart.glb` dựng bằng SDF (`models/src/build_heart.py`): bề mặt liền khối, van + dây chằng, bè cơ, hệ dẫn truyền, mạch vành trong rãnh; 46 mesh (44 tên cũ + `mitral_leaflet`, `tricuspid_leaflet`), 25 marker; 206k tam giác, 3,7 MB | **chủ dự án duyệt hình 2026-12-20**; `USE_GLB = true` (PR #5) |
| Trang xem thử `models/preview/` (hai bảng màu đề xuất `models/preview/palette.js`), ảnh `models/preview/shots/` | xong |
| Nạp vào app (mặc định) | `node tests/smoke.mjs`: 41/43 đạt; 2 mục hỏng chỉ do thiếu ảnh Atlas trên nhánh này (`atlas/` chưa merge từ PR #1), không liên quan mô hình |

## Yêu cầu của E cho luồng D (anh đã duyệt mẫu 2026-12-20, D làm tiếp)
- GLB dùng cm, hệ trục bệnh nhân như tim tạm (`scenes[0].extras.units = "cm"`); loader đã giữ nguyên toạ độ (D, PR #4). Chỉnh `CUTS`/`SITE_HINTS`/`HEART_CENTER` theo `models/src/build-meta.json` (mốc `TV_C`, `MV_C`, `AV`, `CS_OS`, `AVN`, trục mỏm `apex_dir`).
- Mặt cắt bốn buồng gợi ý: mặt phẳng qua `TV_C`, `MV_C` và mỏm (xem `models/preview/index.html`, hàm `setCut('four')`).
- Hiển thị mặc định nên **đặc (không trong suốt)**, chỉ làm mờ khi chọn thủ thuật; viền đứt nét chỉ hiện cho cấu trúc nguy hiểm liên quan thủ thuật đang chọn. Đây là phần chính làm hình "đỡ rối mắt".
- Mesh mới `mitral_leaflet`, `tricuspid_leaflet` cần thêm vào `docs/mesh-names.md`.
- Marker mới `site_avnrt_left_slow` (đường chậm trái, theo yêu cầu luồng B): đặt ở phía nhĩ trái của vòng van hai lá vùng sau vách, cạnh lỗ xoang vành. E đã thêm vào GLB và một dòng trong `docs/mesh-names.md`; D thêm tên vào `SITE_NAMES` trong `js/heart-proc.js` để script sinh danh sách không làm mất dòng này.

## Yêu cầu của E cho luồng F (anh đã chọn bảng màu lai, 2026-12-20)
- Anh Phong chọn phương án **lai** (`hybrid` trong `models/preview/palette.js`): ĐM đỏ gạch trầm `#9C4B3E` (ĐM chủ, gốc ĐM chủ, TM phổi, ĐM vành), TM xanh `#6F87B5` (TM chủ, ĐM phổi, xoang vành, TM tim lớn), cơ thất `#D98A78`, thành nhĩ `#E3A291`, van/vòng van `#EFE3C8`, lá van–dây chằng `#F5F1E8`, dẫn truyền `#E6B42E`, mặt cắt `#B8665A`.
- Vị trí triệt đốt đang chọn giữ đỏ thương hiệu `#EE2F51` **kèm viền trắng**; các vị trí khác navy. Đỏ tươi thương hiệu vẫn chỉ dành cho vị trí đang chọn (đỏ gạch của ĐM là màu khác).
- Đề nghị F đưa bảng này vào `js/theme.js` (vai trò theo nhóm tên trong `GROUPS` của `palette.js`) và ghi rõ ngoại lệ mục 6 vào `docs/ui-spec.md`. Cấu trúc liên quan thủ thuật vẫn làm nổi bằng navy.

## Yêu cầu cho luồng D (từ F)
- Gắn renderer vào `#canvas-mount`; đọc sự kiện `ep:*` và dùng `window.EPUI` (mục 7 của `docs/ui-spec.md`).
- Khối script "SHELL" cuối `index.html` hiện do F viết; D chưa chuyển, chỉ thêm importmap và `<script type="module" src="js/app.js">`.
- Màu 3D lấy từ `js/theme.js` (`specFor`, `siteSpec`); không đặt màu trong code scene.

## Đã xử lý yêu cầu của D (2026-12-20)
- `theme.js`: thêm quy tắc `landmark` cho `aortomitral_continuity`, `lv_summit`, `left_bundle_branch`; thêm `THEME.dim.opacityCut` = 0,55. D đã xóa bảng `EXTRA_ROLE` và `DIM_CUT` tạm trong `js/model.js` (dùng `specFor` và `THEME.dim.opacityCut`).
- HTML mặc định đã đổi mã thủ thuật cho khớp luồng A/B: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`.
- Cỡ chữ/độ lớn nhãn 3D nguy hiểm: F không yêu cầu thay đổi, D giữ sprite hiện tại.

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

## Trạng thái thủ thuật (nội dung)
Chưa có (luồng B chưa chạy). App đọc được bản thử `tests/fixtures/procedures/` (nội dung giữ chỗ, không phải chuyên môn).

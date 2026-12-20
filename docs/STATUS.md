# Trạng thái dự án và yêu cầu giữa các luồng

Cập nhật lần cuối: 2026-12-20 (luồng F). Giao diện F đã được chủ dự án duyệt sơ bộ, luồng D có thể dựng scene trên khung này; PR #2 chưa merge.

## Luồng F – giao diện
| Hạng mục | Trạng thái |
|---|---|
| `assets/brand/logo_khoa.png` | xong (chỉ logo Khoa, theo yêu cầu chủ dự án) |
| `css/tokens.css`, `css/app.css` | xong, chủ dự án duyệt sơ bộ 2026-12-20 (chưa merge) |
| `js/theme.js` | xong (màu 3D theo tên mesh) |
| `index.html` (màn hình mở đầu, thanh thủ thuật, khung 3D, thanh công cụ, panel, Giới thiệu) | xong |
| `docs/ui-spec.md` | xong |

## Yêu cầu cho luồng D
- Gắn renderer vào `#canvas-mount`; đọc sự kiện `ep:*` và dùng `window.EPUI` (mục 7 của `docs/ui-spec.md`).
- Khối script "SHELL" cuối `index.html` hiện do F viết. D muốn chuyển sang `js/ui-shell.js` thì ghi vào đây.
- Màu 3D lấy từ `js/theme.js` (`specFor`, `siteSpec`); không đặt màu trong code scene.

## Đã xử lý yêu cầu của D (2026-12-20)
- `theme.js`: thêm quy tắc `landmark` cho `aortomitral_continuity`, `lv_summit`, `left_bundle_branch`; thêm `THEME.dim.opacityCut` = 0,55. D xóa bảng `EXTRA_ROLE` và `DIM_CUT` tạm trong `js/model.js`.
- HTML mặc định đã đổi mã thủ thuật cho khớp luồng A/B: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`.
- Cỡ chữ/độ lớn nhãn 3D nguy hiểm: F không yêu cầu thay đổi, D giữ sprite hiện tại.

## Yêu cầu cho luồng E
- Tên mesh/marker theo mục 7 của project. `js/theme.js` gán màu theo tên (bảng `RULES`); mesh tên mới cần bổ sung quy tắc ở đó (báo F).

## Việc cần chủ dự án quyết định
- Giữ phần ghi tên "Chủ dự án và người duyệt nội dung chuyên môn: BS V.Phong" trong hộp Giới thiệu không? [CẦN DUYỆT]
- Hộp Giới thiệu ghi "dùng với sự cho phép cho mục đích giáo dục", chưa nêu tên bên cấp phép. Chủ dự án cho biết đã xin được phép; bổ sung tên bên cấp phép nếu muốn. [CẦN DUYỆT]
- Ghi nguồn Atlas một lần ở Giới thiệu, không ghi từng hình (theo chủ dự án 2026-12-20). Dòng nguồn từng hình là tùy chọn.

## Trạng thái thủ thuật (nội dung)
Chưa có (luồng B chưa chạy).

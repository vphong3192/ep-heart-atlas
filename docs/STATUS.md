# Trạng thái dự án và yêu cầu giữa các luồng

Cập nhật lần cuối: 2026-12-20 (luồng F).

## Luồng F – giao diện
| Hạng mục | Trạng thái |
|---|---|
| `assets/brand/logo_khoa.png` | xong (chỉ logo Khoa, theo yêu cầu chủ dự án) |
| `css/tokens.css`, `css/app.css` | xong, chờ chủ dự án duyệt |
| `js/theme.js` | xong (màu 3D theo tên mesh) |
| `index.html` (màn hình mở đầu, thanh thủ thuật, khung 3D, thanh công cụ, panel, Giới thiệu) | xong |
| `docs/ui-spec.md` | xong |

## Yêu cầu cho luồng D
- Gắn renderer vào `#canvas-mount`; đọc sự kiện `ep:*` và dùng `window.EPUI` (mục 7 của `docs/ui-spec.md`).
- Khối script "SHELL" cuối `index.html` hiện do F viết. D muốn chuyển sang `js/ui-shell.js` thì ghi vào đây.
- Màu 3D lấy từ `js/theme.js` (`specFor`, `siteSpec`); không đặt màu trong code scene.

## Yêu cầu cho luồng E
- Tên mesh/marker theo mục 7 của project. `js/theme.js` gán màu theo tên (bảng `RULES`); mesh tên mới cần bổ sung quy tắc ở đó (báo F).

## Việc cần chủ dự án quyết định
- Giữ phần ghi tên "Chủ dự án và người duyệt nội dung chuyên môn: BS V.Phong" trong hộp Giới thiệu không? [CẦN DUYỆT]
- Link Cardiotext trong dữ liệu demo (`cardiotextpublishing.com`) chỉ là giữ chỗ; luồng A xác nhận link đúng cho chuỗi ghi nguồn.
- Mã (`id`) thủ thuật mặc định trong HTML (`avnrt`, `flutter`, `af`, `ap`, `ovt`) chỉ là đề xuất; luồng B quyết định khi đặt tên `content/procedures/<id>.json`.

## Trạng thái thủ thuật (nội dung)
Chưa có (luồng B chưa chạy).

# STATUS

## Luồng A – Atlas
- **Chỉ mục**: `atlas/atlas-index.json` hoàn tất bản nháp (155/155 hình, 14 spotlight khớp mục lục sách). Chưa trích ảnh.
- **Thủ thuật (id dùng trong chỉ mục)**: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`. Luồng B nên dùng cùng id cho `content/procedures/<id>.json` (hoặc báo để đổi).
- **Phủ theo thủ thuật** (primary / tổng hình có thẻ): avnrt 6/40, cti_flutter 4/19, af 7/23, ap 5/35, outflow_pvc 30/65.
- **Khoảng trống của sách** (không phải lỗi chỉ mục): không có hình riêng về thực quản, cửa tĩnh mạch phổi, mái/thành sau nhĩ trái ngoài hình 4-17; AF chỉ phủ qua 4-1, 4-4, 4-9/4-10, 4-17 và các hình chọc xuyên vách (2-9, 2-10). Đường phụ thành tự do phải/trái hầu như không có hình riêng. Cần nguồn hình khác hoặc chấp nhận dùng mô hình 3D thay hình.
- **Chờ chủ dự án**: (1) xác nhận giấy phép Atlas (xem `atlas/README.md`); (2) có trích ảnh không và quyết định về 6 trang ảnh tiếp nối không chú thích (3-6: 4 trang; 3-29: 1; 4-21: 1); (3) tên cấu trúc `structures[]` cần đối chiếu với danh sách mesh của luồng E.
- **Lưu ý kỹ thuật cho bước trích ảnh**: ảnh nhúng trong PDF chủ yếu ~725 px rộng (~100 ppi); chỉ vài trang có bản 1456 px.

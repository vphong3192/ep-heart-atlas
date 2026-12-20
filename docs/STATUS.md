# STATUS

## Luồng A – Atlas
- **Chỉ mục**: `atlas/atlas-index.json` hoàn tất bản nháp (155/155 hình, 14 spotlight khớp mục lục sách). 
- **Thủ thuật (id dùng trong chỉ mục)**: `avnrt`, `cti_flutter`, `af`, `ap`, `outflow_pvc`. Luồng B nên dùng cùng id cho `content/procedures/<id>.json` (hoặc báo để đổi).
- **Phủ theo thủ thuật** (primary / tổng hình có thẻ): avnrt 6/40, cti_flutter 4/19, af 7/23, ap 5/35, outflow_pvc 30/65.
- **Khoảng trống của sách** (không phải lỗi chỉ mục): không có hình riêng về thực quản, cửa tĩnh mạch phổi, mái/thành sau nhĩ trái ngoài hình 4-17; AF chỉ phủ qua 4-1, 4-4, 4-9/4-10, 4-17 và các hình chọc xuyên vách (2-9, 2-10). Đường phụ thành tự do phải/trái hầu như không có hình riêng. Cần nguồn hình khác hoặc chấp nhận dùng mô hình 3D thay hình.
- **Ảnh**: đã trích 161 ảnh (155 hình + 6 trang tiếp nối) vào `atlas/images/`, nguyên vẹn. `caption_full` đã có trong chỉ mục.
- **Giấy phép**: theo chủ dự án (2026-12-20) đã xin phép dùng giáo dục, ghi nguồn một lần trong app (`meta.license.app_credit` cho luồng D/F). Nên lưu văn bản cấp phép; không dùng chuỗi CC BY-NC-ND trừ khi văn bản nêu.
- **Còn mở**: tên `structures[]` cần đối chiếu mesh của luồng E.
- **Lưu ý kỹ thuật cho bước trích ảnh**: ảnh nhúng trong PDF chủ yếu ~725 px rộng (~100 ppi), không có bản độ phân giải cao hơn.

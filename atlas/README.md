# Atlas – chỉ mục hình (luồng A)

`atlas-index.json` liệt kê **155 hình** của *Atlas of Interventional Electrophysiology* (Tung R, Mori S, Shivkumar K; Cardiotext 2024) và gắn mỗi hình với thủ thuật/cấu trúc của phiên bản 1. **Chưa trích ảnh**: `atlas/images/` còn trống, `image.extracted = false`.

## Cấu trúc file
- `meta`: nguồn sách, danh sách thủ thuật (`procedures`), mức liên quan, ghi chú giấy phép, thống kê.
- `figures[]`, mỗi hình:
  - `id` (`fig_<chương>-<số>`, trùng tên file ảnh dự kiến `atlas/images/<id>.jpg`), `figure`, `chapter`, `caption_title` (tiêu đề nguyên văn tiếng Anh), `spotlight`, `pair_with`.
  - `pages.pdf` / `pages.printed`: trang trong PDF và số trang in trong sách (lệch 20). Với cặp "Figures X and Y", hình đầu nằm ở trang chứa chú thích, hình sau ở trang kế tiếp.
  - `extra_pages`: trang ảnh tiếp nối không có chú thích riêng (chỉ 3-6, 3-29, 4-21), cần chủ dự án quyết định có trích hay không.
  - `view`: góc nhìn lấy từ tiêu đề (AP/RAO/LAO/…), `null` nếu tiêu đề không nêu.
  - `procedures[]`: `{id, relevance}` với `id` ∈ `avnrt | cti_flutter | af | ap | outflow_pvc` và `relevance` ∈ `primary | related | background`.
  - `structures[]`: tên cấu trúc snake_case, **tạm thời** cho tới khi luồng E chốt tên mesh.
  - `scope`: `v1` (gắn ít nhất một thủ thuật) hoặc `outside_v1`; `general`: hình định hướng chung; `tag_note`: cơ sở gắn thẻ (một câu).
  - `credit`: chuỗi ghi nguồn (không gồm giấy phép, xem dưới).
  - `image.source_px`: kích thước ảnh nhúng lớn nhất trên trang PDF (thường 725 px rộng).

## Giấy phép – CHƯA XÁC NHẬN
Hướng dẫn dự án ghi Atlas theo CC BY-NC-ND 4.0, nhưng trang bản quyền của PDF ghi *"All rights reserved… without the prior permission of the publisher"* và trang Cardiotext không nêu giấy phép. Vì vậy:
- Chỉ lưu **tiêu đề hình** nguyên văn; phần chú giải dài **không** nằm trong repo.
- App không hiển thị chuỗi "CC BY-NC-ND 4.0" cho tới khi chủ dự án xác nhận (`meta.license.status`).

## Dựng lại
```
python3 -I atlas/tools/parse_atlas.py <atlas.pdf> /tmp/raw.json
python3 -I atlas/tools/build_atlas_index.py /tmp/raw.json atlas/tools/atlas_tags.txt atlas/atlas-index.json /tmp/legends-full.json
python3 -I atlas/tools/validate_atlas_index.py atlas/atlas-index.json
```
Cần `pdftotext` và `pdfimages` (poppler). Muốn sửa thẻ: sửa `atlas/tools/atlas_tags.txt` (mỗi dòng một cặp hình; `A/C/F/P/O` = AVNRT/CTI/AF/AP/outflow PVC, `1/2/3` = primary/related/background) rồi chạy lại.

# Atlas – chỉ mục hình (luồng A)

`atlas-index.json` liệt kê **155 hình** của *Atlas of Interventional Electrophysiology* (Tung R, Mori S, Shivkumar K; Cardiotext 2024) và gắn mỗi hình với thủ thuật/cấu trúc của phiên bản 1. Đã trích **161 ảnh** vào `atlas/images/` (155 hình + 6 trang tiếp nối): JPEG nhúng gốc, nguyên vẹn, không xử lý lại (1 ảnh đổi định dạng sang JPEG q95). Tên file `fig_<chương>-<số>.jpg`; trang tiếp nối `fig_<số>_p<trang in>.jpg`.

## Cấu trúc file
- `meta`: nguồn sách, danh sách thủ thuật (`procedures`), mức liên quan, ghi chú giấy phép, thống kê.
- `figures[]`, mỗi hình:
  - `id` (`fig_<chương>-<số>`, trùng tên file ảnh dự kiến `atlas/images/<id>.jpg`), `figure`, `chapter`, `caption_title` (tiêu đề), `caption_full` (chú giải nguyên văn), `spotlight`, `pair_with`.
  - `pages.pdf` / `pages.printed`: trang trong PDF và số trang in trong sách (lệch 20). Với cặp "Figures X and Y", hình đầu nằm ở trang chứa chú thích, hình sau ở trang kế tiếp.
  - `extra_pages`: trang ảnh tiếp nối không có chú thích riêng (chỉ 3-6, 3-29, 4-21), đã trích (`file`); 3-6 gồm hai cặp nửa trái/phải của ảnh trải rộng hai trang.
  - `view`: góc nhìn lấy từ tiêu đề (AP/RAO/LAO/…), `null` nếu tiêu đề không nêu.
  - `procedures[]`: `{id, relevance}` với `id` ∈ `avnrt | cti_flutter | af | ap | outflow_pvc` và `relevance` ∈ `primary | related | background`.
  - `structures[]`: tên cấu trúc snake_case, **tạm thời** cho tới khi luồng E chốt tên mesh.
  - `scope`: `v1` (gắn ít nhất một thủ thuật) hoặc `outside_v1`; `general`: hình định hướng chung; `tag_note`: cơ sở gắn thẻ (một câu).
  - `credit`: chuỗi ghi nguồn dự phòng (app chỉ cần dùng `meta.license.app_credit`).
  - `image.source_px`: kích thước ảnh nhúng lớn nhất trên trang PDF (thường 725 px rộng).

## Giấy phép và ghi nguồn
Chủ dự án xác nhận (2026-12-20) đã xin được phép dùng Atlas cho mục đích giáo dục, được trích ảnh và chú thích; ghi nguồn **một lần** trong phần thông tin/Giới thiệu của app (`meta.license.app_credit`), không cần trên từng hình. PDF ghi "All rights reserved" nên **không** dùng chuỗi CC BY-NC-ND 4.0 trừ khi văn bản cấp phép nêu vậy; nên lưu thư/email cấp phép ngoài repo. Ràng buộc còn lại: hình nguyên vẹn, không cắt, không chú thích đè, không ghép, không dịch lại rồi trình bày như chú thích gốc.

`caption_full` là chú giải tiếng Anh nguyên văn lấy từ text layer PDF (còn dấu gạch nối cuối dòng như "cor- onary" và số chú thích dính sau câu).

## Dựng lại
```
python3 -I atlas/tools/parse_atlas.py <atlas.pdf> /tmp/raw.json
python3 -I atlas/tools/build_atlas_index.py /tmp/raw.json atlas/tools/atlas_tags.txt atlas/atlas-index.json /tmp/legends-full.json atlas/images
python3 -I atlas/tools/validate_atlas_index.py atlas/atlas-index.json
```
Cần `pdftotext` và `pdfimages` (poppler). Muốn sửa thẻ: sửa `atlas/tools/atlas_tags.txt` (mỗi dòng một cặp hình; `A/C/F/P/O` = AVNRT/CTI/AF/AP/outflow PVC, `1/2/3` = primary/related/background) rồi chạy lại.

# Nội dung thủ thuật (luồng B)

`procedures/<id>.json` theo schema mục 8 của project instructions. Mọi file hiện là `"status": "draft"`; app chỉ hiện khi `?preview=1` cho tới khi chủ dự án duyệt.

## Quy ước các trường mà schema chưa chi tiết (luồng D đọc)
- `camera`: `{ "view": "rao30" | "lao45" | "ap" }` (D chấp nhận cả chuỗi trần hoặc `{view, azimuth, elevation}`), trùng nút góc chiếu. Góc mặc định là đề xuất [CẦN DUYỆT].
- `cut`: một trong `none`, `four-chamber`, `short-axis`, `transseptal`, `cti` (khớp `docs/ui-spec.md` mục `ep:cut`).
- `highlight`: danh sách tên mesh (mục 7). Cấu trúc nguy hiểm (`av_node`, `his_bundle`, `rca`...) giữ tông trung tính + viền theo `js/theme.js`.
- `sites[].tips[]`: `{ text, source: "tài liệu"|"kinh nghiệm", cite: [refId] }`. `cite` trỏ tới `sites[].refs[].id`. `source = "kinh nghiệm"` chỉ khi chủ dự án cung cấp.
- `sites[].pitfalls[]`: mảng chuỗi.
- `sites[].refs[]`: `{ id, citation, pmid?, doi?, atlas? }`; `atlas` là mã hình trong `atlas/atlas-index.json`.
- `sites[].atlas[]`: mã hình (`fig_<chương>-<số>`), thứ tự quan trọng nhất trước. Hình hiển thị nguyên vẹn theo mục 9.
- Mọi chỗ chưa có nguồn đã kiểm được ghi `[CHƯA KIỂM CHỨNG]` ngay trong câu; luồng C lập bảng kiểm chứng.

## Marker và mesh dùng trong nội dung (đề nghị cho D/E)
Tên lấy từ `docs/mesh-names.md` của luồng D (nhánh `claude/project-thread-nk50i7`). Marker đang dùng: `site_avnrt_slow`, `site_flutter_cti`, và `site_avnrt_left_slow` (CHƯA có trong tim tạm, đã yêu cầu thêm ở `docs/STATUS.md`).

## Kiểm tra
```
python3 -I content/tools/validate_content.py [atlas/atlas-index.json] [danh-sách-mesh.txt]
```
Kiểm cấu trúc, `title` ≤ 120 ký tự, `cite` khớp `refs`, mã hình có trong atlas-index, marker/highlight có trong danh sách mesh nếu cung cấp.

## Bản tiếng Anh (luồng D dựng cơ chế, luồng B dịch)
Bản gốc tiếng Việt ở các file trên không đổi. Bản tiếng Anh là file phủ `content/procedures/en/<id>.json` và `content/en/structures.json`, khai báo trong `manifest.json` (`"en": {"procedures": [...], "structures": true}`). Chỗ chưa dịch app hiện tiếng Việt. Quy ước trường, cách ghép, kiểm tra (`python3 -I content/tools/validate_en.py`): `docs/i18n.md`.

# Trạng thái luồng B (nội dung)

Cập nhật: 2026-12-20. Ghép vào `docs/STATUS.md` sau khi PR của F được merge (tránh xung đột file).

## Trạng thái thủ thuật
| id | trạng thái | ghi chú |
|---|---|---|
| `avnrt` | draft | 2 vị trí: `site_avnrt_slow`, `site_avnrt_left_slow` (chỉ dựa Atlas) |
| `cti_flutter` | draft | 1 vị trí: `site_flutter_cti` |
| `outflow_pvc` | draft (nhánh/PR riêng, luồng B2) | 9 vị trí `site_ovt_*`: RVOT, xoang phổi trái kề, LCC, RCC, NCC, LCC–RCC, AMC, LV summit, phân nhánh trái. Danh sách chưa kiểm chứng: `docs/outflow_pvc-chua-kiem-chung.md` |

## Yêu cầu cho luồng khác
- **D** (yêu cầu marker mới): `site_avnrt_left_slow` (đường chậm trái, hiếm; đặt ở vùng cạnh vách tiền đình van hai lá, phía nhĩ trái). Các tên còn lại trong JSON đã khớp `docs/mesh-names.md` của D (nhánh `claude/project-thread-nk50i7`); nếu chủ dự án bỏ vị trí này thì B sẽ xoá khỏi `avnrt.json`.
- **D**: đọc `camera.view`, `cut`, `tips[].cite` → `refs[]` như mô tả trong `content/README.md`.
- **A**: trong atlas-index, `fig_2-17` và `fig_2-18` gắn cấu trúc `right_phrenic_nerve` nhưng chú thích nguyên văn chỉ nói tới động mạch vành phải; nên đổi sang `rca`.
- **C**: kiểm chứng các mục `[CHƯA KIỂM CHỨNG]` trong JSON (sheath, curve, năng lượng, đường vào, tiêu chuẩn block hai chiều, chỉ định đường chậm trái, mức khuyến cáo guideline) và các số liệu lấy từ abstract PubMed (Jackman 1992, Jentzer 1994, CYRANO 2010, Pothineni 2019).

## Đã chốt với chủ dự án (2026-12-20)
- Góc chiếu mặc định (AVNRT RAO 30°, CTI LAO 45°) OK. Giữ đường chậm trái nhưng chỉ nói sơ lược.
- Đã thêm `content/procedures/manifest.json` cho D.

## Câu hỏi cho chủ dự án
- Đã thêm 2 tip `source: "kinh nghiệm"` của anh P (tìm His bằng catheter đốt ở RAO 30°/LAO 30°, rồi quặp nhẹ và kéo xuống, ra sau) vào `site_avnrt_slow`. Cần luồng C ghi nhận đây là kinh nghiệm, không phải tài liệu.

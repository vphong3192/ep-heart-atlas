# Trạng thái luồng B (nội dung)

Cập nhật: 2026-12-20. Ghép vào `docs/STATUS.md` sau khi PR của F được merge (tránh xung đột file).

## Trạng thái thủ thuật
| id | trạng thái | ghi chú |
|---|---|---|
| `avnrt` | draft | 2 vị trí: `site_avnrt_slow`, `site_avnrt_left_slow` (chỉ dựa Atlas) |
| `cti_flutter` | draft | 1 vị trí: `site_flutter_cti` |
| `outflow_pvc` | chưa làm | chủ dự án bổ sung phạm vi: ngoài RVOT, gồm gốc ĐM chủ (xoang vành), AMC, LV summit, bó nhánh trái |

## Yêu cầu cho luồng khác
- **D** (yêu cầu marker mới): `site_avnrt_left_slow` (đường chậm trái, hiếm; đặt ở vùng cạnh vách tiền đình van hai lá, phía nhĩ trái). Các tên còn lại trong JSON đã khớp `docs/mesh-names.md` của D (nhánh `claude/project-thread-nk50i7`); nếu chủ dự án bỏ vị trí này thì B sẽ xoá khỏi `avnrt.json`.
- **D**: đọc `camera.view`, `cut`, `tips[].cite` → `refs[]` như mô tả trong `content/README.md`.
- **A**: trong atlas-index, `fig_2-17` và `fig_2-18` gắn cấu trúc `right_phrenic_nerve` nhưng chú thích nguyên văn chỉ nói tới động mạch vành phải; nên đổi sang `rca`.
- **C**: kiểm chứng các mục `[CHƯA KIỂM CHỨNG]` trong JSON (sheath, curve, năng lượng, đường vào, tiêu chuẩn block hai chiều, chỉ định đường chậm trái, mức khuyến cáo guideline) và các số liệu lấy từ abstract PubMed (Jackman 1992, Jentzer 1994, CYRANO 2010, Pothineni 2019).

## Câu hỏi cho chủ dự án
- Góc chiếu mặc định: AVNRT = RAO 30°, CTI = LAO 45° có phù hợp? [CẦN DUYỆT]
- Tip dạng "kinh nghiệm" hiện chưa có; muốn bổ sung thì gửi nội dung để ghi `source: "kinh nghiệm"`.
- Có giữ vị trí đường chậm trái (hiếm, chỉ dựa Atlas) trong bản v1 không?

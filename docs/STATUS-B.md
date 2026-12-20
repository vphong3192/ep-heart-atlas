# Trạng thái luồng B (nội dung)

Cập nhật: 2026-12-20. Ghép vào `docs/STATUS.md` sau khi PR của F được merge (tránh xung đột file).

## Trạng thái thủ thuật
| id | trạng thái | ghi chú |
|---|---|---|
| `avnrt` | draft | 2 vị trí: `site_avnrt_slow`, `site_avnrt_left_slow` (chỉ dựa Atlas) |
| `cti_flutter` | draft | 1 vị trí: `site_flutter_cti` |
| `outflow_pvc` | chưa làm | chủ dự án bổ sung phạm vi: ngoài RVOT, gồm gốc ĐM chủ (xoang vành), AMC, LV summit, bó nhánh trái |

## Yêu cầu cho luồng khác
- **E/D**: marker `site_avnrt_slow`, `site_avnrt_left_slow`, `site_flutter_cti`; mesh dùng trong `highlight`: xem `content/README.md`. `site_avnrt_left_slow`, `tendon_of_todaro`, `eustachian_valve`, `cti` có thể chưa có trong tim tạm.
- **D**: đọc `camera.view`, `cut`, `tips[].cite` → `refs[]` như mô tả trong `content/README.md`.
- **A**: trong atlas-index, `fig_2-17` và `fig_2-18` gắn cấu trúc `right_phrenic_nerve` nhưng chú thích nguyên văn chỉ nói tới động mạch vành phải; nên đổi sang `rca`.
- **C**: kiểm chứng các mục `[CHƯA KIỂM CHỨNG]` trong JSON (sheath, curve, năng lượng, đường vào, tiêu chuẩn block hai chiều, chỉ định đường chậm trái, mức khuyến cáo guideline) và các số liệu lấy từ abstract PubMed (Jackman 1992, Jentzer 1994, CYRANO 2010, Pothineni 2019).

## Câu hỏi cho chủ dự án
- Góc chiếu mặc định: AVNRT = RAO 30°, CTI = LAO 45° có phù hợp? [CẦN DUYỆT]
- Tip dạng "kinh nghiệm" hiện chưa có; muốn bổ sung thì gửi nội dung để ghi `source: "kinh nghiệm"`.
- Có giữ vị trí đường chậm trái (hiếm, chỉ dựa Atlas) trong bản v1 không?

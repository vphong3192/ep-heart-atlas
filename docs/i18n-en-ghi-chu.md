# Bản dịch tiếng Anh của nội dung (luồng B) – ghi chú để anh P duyệt

Phạm vi: 9 thủ thuật (`avnrt`, `cti_flutter`, `af`, `ap`, `pvc_rvot`, `pvc_aortic_root`, `pvc_amc`, `pvc_lv_summit`, `pvc_left_fascicular`) và chú giải 33 cấu trúc. File: `content/procedures/en/<id>.json`, `content/en/structures.json`; khai báo ở `content/procedures/manifest.json` → `"en"`.

**Trạng thái: tất cả `"draft"`** (chỉ hiện với `?preview=1`). Anh duyệt xong thì đổi `status` sang `approved` bằng PR riêng; thiếu bản Anh nào thì app hiện tiếng Việt.

## Cách dịch
- Dịch từ bản tiếng Việt đã duyệt, giữ đúng ý, số liệu và nguồn; không thêm nhận định, không thêm nguồn mới. Bản tiếng Việt không sửa.
- Thuật ngữ theo `content/glossary.md` (ngược lại Việt → Anh), tên cấu trúc theo `js/labels-en.js`, tên cấu trúc Atlas theo `caption_full`. Chính tả Mỹ. Số thập phân dùng dấu chấm.
- Câu `title` vẫn là câu khẳng định, đã rút ngắn cho ≤ 120 ký tự (validator không còn cảnh báo độ dài).
- `refs[].citation` của hình Atlas dịch máy móc: "Hình 2-19 (tr. 52)" → "Figure 2-19 (p. 52)"; Tzeis 2024: "đồng xuất bản" → "co-published".
- Tip có `source: "kinh nghiệm"` giữ nguyên là chuỗi (nhãn "(experience-based)" do app tự gắn).
- Hai đoạn giải thích riêng cho người đọc tiếng Việt (chưa có cách dịch thống nhất, "tạm dịch: mỏm lỗ trái", "(tam giác sợi trái)") bỏ phần giải thích tiếng Việt, giữ tên gốc `left ostial process`, `left fibrous trigone`.
- "khoang tháp dưới" = `inferior pyramidal space`; "bánh sandwich nhĩ thất" = AV 'sandwich'; "xoang Valsalva lá vành trái/phải/không vành" = left/right/non-coronary cusp (LCC/RCC/NCC) hoặc sinus of Valsalva tuỳ ngữ cảnh gốc.

## Chỗ tiếng Việt mơ hồ hoặc cần anh xác nhận (không sửa bản Việt)
1. **`pvc_rvot` / `site_ovt_pulmonary_sinus`, pitfalls[1]**: câu gốc "Ổ khởi phát trong xoang Valsalva của ĐM phổi và ổ khởi phát RVOT vách khó phân biệt bằng ECG, ổ khởi phát ở ĐM phổi trên van (Zhang 2016)" bị lệch dấu phẩy, thiếu động từ/liên từ. Bản Anh dịch: "… difficult to tell apart from a septal RVOT source on ECG, as is a supravalvular pulmonary artery source". Anh xem lại ý đúng chưa.
2. **`pvc_left_fascicular`, approach**: "đi từ thất phải qua vách (mặt vách không có cơ nhú)" dịch sát nghĩa "from the right ventricle through the septum"; catheter không đi xuyên vách được, có lẽ ý là "tiếp cận từ nội mạc thất phải/vách phải". Cần anh chốt ý.
3. **`avnrt`, tip 1 (kinh nghiệm)**: "mốc trên X-quang (như lưng catheter thất)" dịch "the back of the ventricular catheter"; chưa chắc "lưng" nghĩa là gì (thân/đoạn gần catheter?).
4. **`pvc_lv_summit`**: "phần nền (phía trong)" và "phần đỉnh (phía ngoài)" dịch "basal part (medial)" / "apical part (lateral)"; "tĩnh mạch xuyên vách" dịch "perforating veins". Cần anh kiểm tra cặp trong/ngoài và tên tĩnh mạch.
5. **`pvc_aortic_root`**: "hoạt hoá sớm nhất dưới 30 ms" dịch sát "earliest activation of less than 30 ms" (không nêu mốc so với QRS vì bản Việt không nêu).
6. **`af`, LIPV tip (kinh nghiệm)**: "nhiều trường hợp phải đốt đường sâu vào trong" dịch "the lesion line has to be placed deeper inside" (vào trong tĩnh mạch? vào trong antrum?).
7. **`ap` / `site_ap_left_free_wall`**: "mép van phía trên–ngoài" dịch "superolateral edge of the valve".
8. **`af`**: "gờ trước LIPV" dịch "the ridge in front of the LIPV"; "đường chéo của thực quản" dịch "oblique course of the esophagus".

## Việc còn lại cho luồng D
- Trường `credit` của `extra_figures` (hình crux Amara Yad ở `ap`) còn tiếng Việt ("Hình 1", "Dùng với mục đích đào tạo…") vì bản phủ chưa có trường `credit` (chỉ có `note`, `alt`). Đề nghị D thêm `extra_figures[].credit` vào danh sách trường dịch được; B sẽ bổ sung bản Anh khi có.

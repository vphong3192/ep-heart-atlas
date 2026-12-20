# outflow_pvc – các phần chưa kiểm chứng và câu hỏi cần duyệt

Luồng B2, 2026-12-20. Nội dung ở `content/procedures/outflow_pvc.json` (status `draft`). Nguồn đã dùng: Atlas (chú thích hình trong `atlas-index.json`) và abstract PubMed. **Chưa đọc toàn văn bài báo nào, chưa đọc nội dung đồng thuận 2019**; các số liệu lấy từ abstract ghi rõ trong bảng.

## A. Chỗ ghi [CHƯA KIỂM CHỨNG] trong JSON (cần tìm nguồn)
| # | Vị trí | Nội dung chưa có nguồn | Cần tìm gì |
|---|---|---|---|
| 1 | Cả 7 vị trí (`approach`) | Đường vào mạch máu, sheath, curve catheter, kích thước đầu catheter, công suất, nhiệt độ, thời gian phát năng lượng | Đồng thuận 2019 HRS/EHRA/APHRS/LAHRS (PMID 31085023, toàn văn), sách giáo khoa EP |
| 2 | Tổng quan | Chỉ định, mức khuyến cáo triệt đốt PVC đường ra | Mục PVC trong đồng thuận 2019 |
| 3 | LCC | Ngưỡng khoảng cách an toàn tới lỗ ĐM vành; công suất/thời gian khi đốt trong xoang | Đồng thuận, tổng quan Cheung 2019 (PMID 30678772, toàn văn) |
| 4 | RCC | Nguy cơ tổn thương bó nhánh phải/hệ dẫn truyền khi đốt sát vách màng; khoảng cách an toàn tới lỗ RCA | Bài tổng quan đốt từ xoang vành; báo cáo biến chứng block |
| 5 | LV summit | Giới hạn công suất trong tĩnh mạch tim lớn, ethanol, đốt lưỡng cực | Yamada 2016/2010 (toàn văn), Santangeli 2016 (PMID 26920177) |
| 6 | Bó nhánh trái | Đường vào, tiêu chí điện đồ nhận diện, dấu hiệu dừng đốt, số liệu block nhánh/nhĩ thất | Tài liệu về PVC/VT từ hệ His–Purkinje trái (Atlas chỉ có giải phẫu) |
| 7 | Bó nhánh trái, tip 1 | Điện thế Purkinje đi trước QRS (Atlas, Hình 5-8) mô tả hoạt hoá sinh lý, chưa có nguồn để dùng làm đích đốt PVC | Như dòng 6 |

## B. Số liệu lấy từ abstract PubMed (chưa đối chiếu toàn văn)
| Số liệu | Nguồn (PMID) |
|---|---|
| 44/265 ca (16,6%) đốt trong/dưới xoang vành; LCC 24, RCC 14, chỗ nối LCC–RCC 5, NCC 1; R tối đa ở chuyển đạo dưới và tỷ số R II/III lớn hơn ở LCC | Yamada 2008 (18598894) |
| RVOT so với xoang vành: chỉ số thời gian R 31,8% so với 58,3%, tỷ số R/S 14,9% so với 56,7%; LCC cách lỗ thân chung trung bình 12,2 mm (7,3–16,1); 15 bệnh nhân | Ouyang 2002 (11823089) |
| Điểm đốt ở ĐM phổi trung bình 10,8 mm trên van phổi (độ lệch chuẩn 15,1); tạo nhịp dò thường không dẫn được | Zhang 2016 (25957038) |
| LAD nằm khoảng 2–3 cm dưới van phổi tại vị trí vách trước RVOT (báo cáo hai ca) | Benhayon 2017 (27885742) |
| Đốt từ phía đối diện giải phẫu: 22/39 ca thành công trong loạt 229 ca; LV summit nền chỉ 25% | Yamada 2017 (28500177) |
| LV summit đỉnh 22/22 ca thành công, nền 11/23 ca (48%); 14 ca nền bỏ vì sát ĐM vành, mỡ dày | Yamada 2016 (27729345) |
| MDI ≥ 0,55: độ nhạy 100%, đặc hiệu 98,7% (12 ca thượng tâm mạc/138) | Daniels 2006 (16567566) |
| Thượng tâm mạc qua da thành công 5/23 ca; Q aVL/aVR > 1,85, R/S V1 > 2, không q ở V1 | Santangeli 2015 (25637596) |
| Bản đồ hoạt hoá rồi tạo nhịp dò là chiến lược nền tảng | Dragasis 2022 (35345270) |
| Tĩnh mạch tim lớn chia LV summit thành phần dưới tiếp cận được và phần trên không tiếp cận | Yamada 2010 (20855374) |

## C. Chỗ dựa vào chú thích Atlas (nguồn chính thức nhưng cần chuyên gia đối chiếu)
- Mọi mô tả giải phẫu và các tip ECG gắn `atlas-*` lấy nguyên từ chú thích hình; không thêm ngoài chú thích.
- Tip RVOT 2 và LV summit 1–2 (chuyển tiếp V3, R/S, II/III, aVL/aVR) là nhận định của Atlas; luồng C nên đối chiếu với các tiêu chí ECG đã công bố.
- Thuật ngữ AMC: Atlas nêu AMC thật là vùng sợi, vùng EP từng gọi AMC là mỏm lỗ trái (Hình 5-39). Tôi giữ "AMC" theo mục 7 và giải thích trong `anatomy`.

## D. Câu hỏi cho chủ dự án
1. **"Bó nhánh trái"** tôi hiểu là vùng hệ dẫn truyền trái (bó nhánh trái và phân nhánh) liên quan PVC. Anh muốn nói PVC nguồn phân nhánh trái (fascicular PVC), hay vùng bó nhánh trái gần RCC/vách màng (cạnh His)? Hiện vị trí này mỏng nhất vì Atlas chỉ có giải phẫu.
2. Camera mặc định `lao45` (tách RCC/LCC theo Atlas Hình 1-16) và mặt cắt `short-axis`: [CẦN DUYỆT]. Có muốn RAO 30° cho RVOT không?
3. Xoang phổi (đặc biệt xoang phổi trái kề) và NCC được nhắc trong `anatomy`/`tips` của RVOT, RCC, LV summit nhưng chưa có marker riêng. Nếu muốn có, cần thêm marker `site_ovt_pulmonary_sinus` (và `site_ovt_ncc`) vào mô hình (luồng E/D).
4. Thuật ngữ mới trong `content/glossary.md` đánh dấu [CẦN DUYỆT]: tam giác gian lá, liềm cơ, mỏm lỗ trái, hố vành trái, tam giác động–tĩnh mạch, chỉ số độ lệch tối đa, catheter gập chữ U, tạo nhịp dò.
5. Chưa có tip nào `source: "kinh nghiệm"`. Nếu anh có tip kinh nghiệm cho các vị trí này (đặc biệt LV summit, bó nhánh trái), anh gửi để thêm.

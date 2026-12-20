# outflow_pvc: phần chưa kiểm chứng (bản tập trung giải phẫu)

Cập nhật 2026-12-20, theo định hướng của anh P: app tập trung vào hiểu giải phẫu, không cần nhiều tip đốt hay lái catheter. Nội dung `content/procedures/outflow_pvc.json` (status `draft`) gồm 9 vị trí và 21 tip. Các tip và chỗ [CHƯA KIỂM CHỨNG] về sheath, curve, đường vào, công suất, thời gian, chỉ định và mức khuyến cáo đã được bỏ, không chờ nguồn. Trường `approach` chỉ còn nêu điểm nhìn giải phẫu của vị trí.

## 1. Không còn chỗ [CHƯA KIỂM CHỨNG] trong JSON
Chỗ cuối cùng (lỗ ĐM vành phải so với RCC) đã bỏ khỏi nội dung, vì cả Atlas lẫn Cheung 2019 (đã đọc toàn văn) đều không mô tả quan hệ này. Nếu cần, anh bổ sung nguồn giải phẫu mạch vành sau.

## 2. Số liệu lấy từ abstract PubMed, chưa đối chiếu toàn văn
- Yamada 2008 (PMID 18598894): phân bố nguồn ở LCC, RCC, chỗ nối LCC–RCC, NCC (44/265 ca) và các chỉ số R ở chuyển đạo dưới.
- Ouyang 2002 (PMID 11823089): nguồn ở LCC nằm trung bình 12,2 mm dưới lỗ thân chung ĐM vành trái, 5 ca.
- Zhang 2016 (PMID 25957038): nguồn từ ĐM phổi nằm trung bình 10,8 mm trên van phổi.
- Benhayon 2017 (PMID 27885742): LAD nằm khoảng 2–3 cm dưới van phổi ở vị trí vách trước RVOT, báo cáo hai ca.
- Yamada 2010 (PMID 20855374): tĩnh mạch tim lớn chia LV summit thành phần tiếp cận được và không tiếp cận được.
- Yamada 2017 (PMID 28500177): nguồn trong thành giữa LCC, AMC và thượng tâm mạc hay gặp trong ca khó đốt.
- Zhang J 2019 (PMID 30340061): 27/648 PVC phân nhánh; 15 phân nhánh trước, 7 sau, 2 giữa, 3 thân chung; điện thế phân nhánh trước QRS trung bình 32,7 ms.
- Yamada 2016 (PMID 27729345): chỉ dùng làm nguồn cho quan hệ ĐM vành với LV summit.
- Cheung 2019 (PMID 30678772) đã đọc toàn văn; các số liệu giải phẫu tim ở mục 3 là số liệu của tác giả dẫn lại từ nghiên cứu giải phẫu (Sanchez-Quintana và cộng sự), chưa đối chiếu bản gốc.

Mô tả giải phẫu và các tip ECG còn lại lấy nguyên từ chú thích Atlas. Luồng C nên đối chiếu các tiêu chí ECG (chuyển tiếp V3, tỷ số R ở II/III, Q ở aVL/aVR) với tài liệu đã công bố.

## 3. Toàn văn đã đọc
- Cheung JW, Anderson RH, Markowitz SM, Lerman BB. JACC Clin Electrophysiol 2019;5(1):1-12 (PMID 30678772): đã đọc toàn văn và thêm các ý giải phẫu vào 8 vị trí: RVOT quấn trên, ra trước và sang trái gốc ĐM chủ và áp vào RCC; lượng cơ ở LCC ít hơn ở RCC (604 tim giải phẫu); thân sợi trung tâm, vách màng và bó His quanh NCC; vùng AMC có cơ nâng đỡ hình tam giác; định nghĩa LV summit và tĩnh mạch tim lớn chia vùng này; VA từ chỗ nối LCC–RCC bắt nguồn từ mô ở mức chỗ nối thất–động mạch.
- Không còn bài nào cần anh cung cấp cho phần giải phẫu. Tuỳ chọn: Yamada 2008 (PMID 18598894) nếu anh muốn đối chiếu số liệu phân bố các xoang.

## 4. Đã chốt với anh P
- "Bó nhánh trái" là PVC phân nhánh trái (left fascicular); marker `site_ovt_left_bundle` giữ nguyên ở gốc bó nhánh trái.
- Góc LAO 45° để tách RCC và LCC là ổn; mặt cắt `short-axis` vẫn là đề xuất [CẦN DUYỆT].
- Đã có marker `site_ovt_pulmonary_sinus` và `site_ovt_ncc` trong mô hình.

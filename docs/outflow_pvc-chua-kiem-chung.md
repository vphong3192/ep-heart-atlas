# outflow_pvc: các phần chưa kiểm chứng, câu hỏi và danh sách toàn văn cần đọc

Luồng B2, cập nhật 2026-12-20. Nội dung ở `content/procedures/outflow_pvc.json` (status `draft`, 9 vị trí, 45 tip). Nguồn đã dùng là chú thích hình Atlas, abstract PubMed và các mục 4.1, 4.3, 4.6 của đồng thuận 2019 (đọc qua bản PMC truy cập mở; trình đọc cắt ở khoảng 100.000 ký tự đầu nên các mục kỹ thuật thủ thuật chưa đọc được). Chưa đọc toàn văn bài báo nào khác.

## 1. Những điều anh đã chốt
- "Bó nhánh trái" nghĩa là PVC phân nhánh trái (left fascicular). Vị trí `site_ovt_left_bundle` đã viết lại theo hướng này, tiêu đề là "PVC phân nhánh trái xuất phát từ mạng Purkinje ở vách thất trái và dễ nhầm với PVC cơ nhú".
- Dùng LAO 45° để tách RCC và LCC, nên góc mặc định `lao45` được giữ nguyên. Mặt cắt `short-axis` vẫn là đề xuất [CẦN DUYỆT] vì anh chưa nhắc tới.
- Anh đồng ý thêm marker cho xoang phổi và NCC. Luồng E đã thêm `site_ovt_pulmonary_sinus` và `site_ovt_ncc` vào mô hình (nay ở main), và JSON có thêm hai vị trí tương ứng. Marker `site_ovt_left_bundle` giữ nguyên tên và vị trí ở gốc bó nhánh trái (vách nền), đại diện cho hệ phân nhánh.

## 2. Các chỗ còn ghi [CHƯA KIỂM CHỨNG] trong JSON
1. Ở cả 7 vị trí, đường vào mạch máu, sheath, curve catheter, công suất, nhiệt độ và thời gian phát năng lượng vẫn chưa có nguồn. Các mục 4.1, 4.3 và 4.6 của đồng thuận 2019 không nêu các thông số này; chúng nằm ở phần kỹ thuật thủ thuật mà tôi chưa đọc được.
2. Ở LCC, xoang phổi trái kề và NCC, ngưỡng khoảng cách an toàn tới lỗ ĐM vành, công suất và thời gian khi đốt trong xoang chưa có nguồn. Cần Cheung 2019 và phần kỹ thuật của đồng thuận.
3. Ở RCC, nguy cơ tổn thương bó nhánh phải khi đốt sát vách màng và khoảng cách an toàn tới lỗ ĐM vành phải chưa có nguồn. Cần Cheung 2019.
4. Ở LV summit, giới hạn công suất trong tĩnh mạch tim lớn, ethanol và đốt lưỡng cực khi thất bại chưa có nguồn. Cần Yamada 2016 và phần kỹ thuật của đồng thuận.
5. Ở PVC phân nhánh trái, đường vào, dấu hiệu dừng phát năng lượng và nguy cơ block nhánh hoặc block nhĩ thất do PVC chưa có nguồn. Cần Zhang 2019. Đồng thuận 2019 chỉ nêu cho nhịp nhanh phân nhánh: thành công trên 95%, block phân nhánh sau khi đốt qua vách sau.
6. Hai tip phân nhánh dựa vào Atlas, Hình 5-7 và 5-8, mô tả hoạt hoá sinh lý; việc suy ra trục QRS của PVC từ đó chưa có nguồn.

Đã giải quyết nhờ đồng thuận 2019: chỉ định và mức khuyến cáo (PVC RVOT COR I, LVOT nội mạc và thượng tâm mạc/LV summit COR IIa, bệnh cơ tim do PVC COR I). Các khuyến cáo này tôi đọc qua trình đọc rút gọn, nên anh hoặc luồng C nên đối chiếu câu chữ gốc.

## 3. Số liệu đã dùng chỉ từ abstract PubMed (chưa đối chiếu toàn văn)
- Yamada 2008 (PMID 18598894): 44/265 ca đốt trong hoặc dưới xoang vành, phân bố LCC, RCC, LCC–RCC, NCC, và các chỉ số R ở chuyển đạo dưới.
- Ouyang 2002 (PMID 11823089): chỉ số thời gian R và tỷ số R/S phân biệt RVOT với xoang vành; LCC cách lỗ thân chung trung bình 12,2 mm; 15 bệnh nhân.
- Zhang 2016 (PMID 25957038): nguồn ĐM phổi, điểm đốt trên van phổi trung bình 10,8 mm.
- Benhayon 2017 (PMID 27885742): tắc LAD sau đốt RVOT, báo cáo hai ca.
- Yamada 2017 (PMID 28500177): đốt từ phía đối diện giải phẫu, 22/39 ca; LV summit nền 25%.
- Yamada 2016 (PMID 27729345): LV summit đỉnh 22/22 ca, nền 11/23 ca (48%).
- Daniels 2006 (PMID 16567566): MDI từ 0,55 trở lên.
- Santangeli 2015 (PMID 25637596): đốt thượng tâm mạc qua da thành công 5/23 ca.
- Yamada 2010 (PMID 20855374): tĩnh mạch tim lớn chia LV summit thành phần tiếp cận được và không tiếp cận được.
- Zhang J 2019 (PMID 30340061): 27/648 PVC phân nhánh, điện thế phân nhánh sớm hơn QRS 32,7 ms, thành công tức thì 100%, một lần thủ thuật 88,9%.
- Talib 2016 (PMID 27729344): nhịp nhanh phân nhánh không tái vào, điện thế Purkinje trước QRS 25 ms, đốt theo tạo nhịp dò kém hiệu quả hơn.
- Dragasis 2022 (PMID 35345270) và Cheung 2019 (PMID 30678772): chỉ dùng ý chung từ abstract.
- Các tỷ lệ trong đồng thuận 2019 (RVOT 80–95%, nhịp nhanh phân nhánh trên 95%) lấy từ bản PMC rút gọn, chưa đối chiếu bản PDF.

## 4. Toàn văn cần anh cung cấp (đồng thuận 2019 là bài truy cập mở nên tôi đã tự đọc phần đọc được)
1. **Cheung JW, Anderson RH, Markowitz SM, Lerman BB.** Catheter ablation of arrhythmias originating from the left ventricular outflow tract. JACC Clin Electrophysiol 2019;5(1):1-12, PMID 30678772, DOI 10.1016/j.jacep.2018.11.012. Giải quyết mục 2 và 3 (khoảng cách tới ĐM vành, xoang phổi, đốt trên và dưới lá van, công suất), và một phần mục 4.
2. **Zhang J, Tang C, Zhang Y, Su X.** Catheter ablation of premature ventricular complexes arising from the left fascicular system. Heart Rhythm 2019;16(4):527-535, PMID 30340061, DOI 10.1016/j.hrthm.2018.10.009. Giải quyết mục 5 (đường vào, tiêu chí điện đồ, biến chứng).
3. **Yamada T, Doppalapudi H, Litovsky SH, McElderry HT, Kay GN.** Circ Arrhythm Electrophysiol 2016;9(10):e004202, PMID 27729345, DOI 10.1161/CIRCEP.116.004202. Giải quyết mục 4 (đốt trong tĩnh mạch tim lớn).
4. **Bản PDF đồng thuận 2019 (Cronin, Heart Rhythm 2020;17(1):e2-e154, PMID 31085023)**, chỉ để đọc phần kỹ thuật thủ thuật (mapping, đốt, thông số năng lượng) mà trình đọc PMC không lấy được. Giải quyết mục 1.
5. **Sung RK, Scheinman MM.** Spectrum of fascicular arrhythmias. Card Electrophysiol Clin 2016;8(3):567-580, PMID 27521090, DOI 10.1016/j.ccep.2016.04.006. Tuỳ chọn, bổ sung cho mục 5.

Nếu chỉ lấy ba bài, lấy bài 1, 2 và 4: ba bài này đóng phần lớn mục 1, 2, 3 và 5. Mục 4 sẽ còn thiếu và cần thêm bài 3.

# outflow_pvc: các phần chưa kiểm chứng, câu hỏi và danh sách toàn văn cần đọc

Luồng B2, cập nhật 2026-12-20. Nội dung ở `content/procedures/outflow_pvc.json` (status `draft`, 7 vị trí, 33 tip). Nguồn đã dùng là chú thích hình Atlas và abstract PubMed. Chưa đọc toàn văn bài báo nào, và chưa đọc nội dung đồng thuận 2019.

## 1. Những điều anh đã chốt
- "Bó nhánh trái" nghĩa là PVC phân nhánh trái (left fascicular). Vị trí `site_ovt_left_bundle` đã viết lại theo hướng này, tiêu đề là "PVC phân nhánh trái xuất phát từ mạng Purkinje ở vách thất trái và dễ nhầm với PVC cơ nhú".
- Dùng LAO 45° để tách RCC và LCC, nên góc mặc định `lao45` được giữ nguyên. Mặt cắt `short-axis` vẫn là đề xuất [CẦN DUYỆT] vì anh chưa nhắc tới.
- Anh đồng ý thêm marker cho xoang phổi và NCC. Luồng E sẽ thêm marker và báo tên; sau đó tôi sẽ thêm hai vị trí tương ứng vào JSON, hiện nội dung về chúng đang nằm trong phần giải phẫu và tip của RVOT, RCC, LV summit.

## 2. Các chỗ ghi [CHƯA KIỂM CHỨNG] trong JSON
1. Ở cả 7 vị trí, đường vào mạch máu, sheath, curve catheter, công suất, nhiệt độ và thời gian phát năng lượng chưa có nguồn. Cần đọc toàn văn đồng thuận 2019 (Cronin).
2. Chỉ định và mức khuyến cáo triệt đốt PVC đường ra chưa có nguồn. Cũng cần đồng thuận 2019, mục 4.1 và 4.3.
3. Ở LCC, ngưỡng khoảng cách an toàn tới lỗ ĐM vành, công suất và thời gian khi đốt trong xoang chưa có nguồn. Cần Cheung 2019 và đồng thuận 2019.
4. Ở RCC, nguy cơ tổn thương bó nhánh phải khi đốt sát vách màng và khoảng cách an toàn tới lỗ ĐM vành phải chưa có nguồn. Cần Cheung 2019.
5. Ở LV summit, giới hạn công suất trong tĩnh mạch tim lớn, ethanol và đốt lưỡng cực khi thất bại chưa có nguồn. Cần Yamada 2016 và Santangeli 2016.
6. Ở PVC phân nhánh trái, đường vào, dấu hiệu dừng phát năng lượng và nguy cơ block nhánh hoặc block nhĩ thất chưa có nguồn. Cần Zhang 2019 và Sung 2016.
7. Hai tip phân nhánh dựa vào Atlas, Hình 5-7 và 5-8, mô tả hoạt hoá sinh lý; việc suy ra trục QRS của PVC từ đó chưa có nguồn.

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

## 4. Toàn văn cần đọc, xếp theo số điểm giải quyết được
1. **Đồng thuận 2019 HRS/EHRA/APHRS/LAHRS về triệt đốt loạn nhịp thất.** Cronin EM và cộng sự, Heart Rhythm 2020;17(1):e2-e154, PMID 31085023, DOI 10.1016/j.hrthm.2019.03.002. Bài truy cập mở (PMC8453449). Giải quyết mục 1 và 2, và một phần mục 3, 4, 6. Cần mục 4.1 (PVC đường ra, LV summit, thượng tâm mạc), 4.3 (PVC) và mục 9 (kỹ thuật thủ thuật).
2. **Cheung JW, Anderson RH, Markowitz SM, Lerman BB.** Catheter ablation of arrhythmias originating from the left ventricular outflow tract. JACC Clin Electrophysiol 2019;5(1):1-12, PMID 30678772, DOI 10.1016/j.jacep.2018.11.012. Giải quyết mục 3 và 4 (khoảng cách tới ĐM vành, đốt trên và dưới lá van, công suất), và một phần mục 5.
3. **Yamada T, Doppalapudi H, Litovsky SH, McElderry HT, Kay GN.** Challenging radiofrequency catheter ablation of idiopathic ventricular arrhythmias originating from the left ventricular summit near the left main coronary artery. Circ Arrhythm Electrophysiol 2016;9(10):e004202, PMID 27729345, DOI 10.1161/CIRCEP.116.004202. Giải quyết mục 5 (đốt trong tĩnh mạch tim lớn, trở kháng, cách xử lý) và đối chiếu các số liệu LV summit.
4. **Zhang J, Tang C, Zhang Y, Su X.** Catheter ablation of premature ventricular complexes arising from the left fascicular system. Heart Rhythm 2019;16(4):527-535, PMID 30340061, DOI 10.1016/j.hrthm.2018.10.009. Giải quyết mục 6 (đường vào, tiêu chí điện đồ, biến chứng).
5. **Sung RK, Scheinman MM.** Spectrum of fascicular arrhythmias. Card Electrophysiol Clin 2016;8(3):567-580, PMID 27521090, DOI 10.1016/j.ccep.2016.04.006. Bổ sung cho mục 6 (phân loại và nguy cơ block).

Nếu chỉ lấy ba bài, thì lấy bài 1, 2 và 4: ba bài này giải quyết phần lớn mục 1 đến 4 và 6. Mục 5 sẽ còn thiếu và cần thêm bài 3.

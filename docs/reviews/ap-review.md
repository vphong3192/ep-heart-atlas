# Rà soát nội dung: đường phụ (`content/procedures/ap.json`)

Luồng C, 2026-12-20 (đợt 4). Rà soát bản `ap.json` trên nhánh PR #15 (`claude/project-thread-74o1nh`), trạng thái `draft`, 5 vị trí. Không sửa file nội dung; đề xuất sửa nằm ở cột cuối để luồng B4 áp dụng sau khi anh duyệt. Bản hiện tại giữ nguyên cách anh đã sửa; chỉ nêu chỗ sai, thiếu nguồn hoặc dễ đọc nhầm.

**Kết luận ngắn:** không có nhận định sai về số liệu; số liệu của Birati 2012, Lesh 1993, Sun 2002, Pothineni 2019 và các chú thích Atlas đều khớp. Có **3 việc cần anh quyết**, tất cả xoay quanh hình bổ sung "crux" (Shivkumar 2025) ở vị trí sau vách phải: (1) tôi không kiểm chứng được bài này trên PubMed nên chưa xác nhận được điều khoản truy cập mở; (2) ô "Chú thích gốc" đang là bản diễn giải tiếng Việt, trái quy tắc mục 9; (3) một câu về rối loạn nhịp thất đốt từ nhĩ phải mạnh hơn nguồn Atlas. Ngoài ra có 3 mục **CẦN SỬA** về diễn đạt (P16, P22, P24; P22 và P24 thuộc nhóm hình crux), 2 câu mang tính thao tác kỹ thuật anh có thể rút gọn (P12, P34) và 1 khoảng trống nội dung (vị trí trước vách phải).

**Cách làm:**
1. Chú thích nguyên văn Atlas cho các hình được dẫn (1-10, 1-11, 1-12, 1-20, 1-21, 2-3, 2-4, 2-19, 2-23 đến 2-26, 2-29, 2-30, 2-33, 2-34, 3-6, 4-4, 4-6, 4-7, 4-8, 4-18, 4-19, 5-12, 5-37).
2. Abstract PubMed cho 5 bài (Birati 2012, Lesh 1993, Sun 2002, Pothineni 2019, và Tzeis 2024 đã đọc toàn văn trước đó); PMID, tác giả, tạp chí, năm, tập, trang đều khớp. Chưa đọc toàn văn.
3. Bài Shivkumar 2025 (JACC): tìm trên PubMed bằng tên bài và tên tác giả, không thấy bản ghi. Xem mục "Việc anh cần quyết".

Nhãn: **ĐÚNG**, **CẦN SỬA**, **[CHƯA KIỂM CHỨNG]**.

## Việc anh cần quyết
1. **Nguồn của hình "crux" (Shivkumar 2025) [CHƯA KIỂM CHỨNG].** JSON ghi: Shivkumar K. *Amara Yad Image: Understanding of the "Crux" of the Heart*. J Am Coll Cardiol 2025;86(13):1012–1014, doi 10.1016/j.jacc.2025.08.044, kèm "bài truy cập mở theo chủ dự án". Tôi không tìm thấy bản ghi trên PubMed và không mở được trang tạp chí, nên **chưa xác nhận** được tên bài, trang, DOI và nhất là điều khoản cấp phép (ví dụ CC BY cho phép đăng lại kèm ghi nguồn, còn CC BY-NC-ND thì giống Atlas: không sửa, không cắt). Đề nghị anh mở bài, xem dòng "Open access / Creative Commons" ở trang đầu, và gửi lại cho tôi hoặc B4 điều khoản đó để ghi vào `credit`. Nếu không rõ, tạm bỏ `extra_figures` và giữ nguyên lời văn.
2. **Ô "Chú thích gốc" đang là diễn giải (P22).** Câu bắt đầu bằng "Chú thích gốc: …" bằng tiếng Việt, nhưng theo mục 9 không được dịch chú thích gốc rồi trình bày như chú thích của hình. Đề xuất hai phần tách riêng: (a) chú thích tiếng Anh nguyên văn của bài, đặt ngay dưới hình; (b) đoạn giải thích của dự án, đặt trong panel văn bản, không gọi là "chú thích gốc". Anh cần gửi chú thích nguyên văn (tôi không đọc được bài).
3. **Câu "đốt được từ nhĩ phải" (P24).** "…là lý do rối loạn nhịp thất từ vùng đáy dưới–trong thất trái có thể đốt được từ nhĩ phải (Shivkumar 2025)". Atlas 2-29 chỉ nói vùng này là "vantage point" (điểm quan sát) cho rối loạn nhịp từ mỏm vách dưới, và 2-34 nói đây là vùng cần hiểu cho loại rối loạn nhịp đó. "Đốt được" là mạnh hơn. Đề xuất: "là lý do vùng này là điểm quan sát cho rối loạn nhịp xuất phát từ mỏm vách dưới (Atlas, Hình 2-29, 2-34)". Nếu anh giữ "đốt được", cần nguồn đã đọc được.
4. **Thiếu vị trí trước vách phải.** Tổng quan nêu trước vách phải chiếm 7% (Birati 2012) và `docs/mesh-names.md` có marker `site_ap_anteroseptal`, nhưng nội dung chỉ có 5 vị trí, không có vị trí này. Có thể cố ý (vùng này gần His, đã gộp vào "Giữa vách (cạnh His)"). Anh xác nhận giữ nguyên hay bổ sung?

## Bảng nhận định

### Tổng quan (`overview`)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| P1 | Đường phụ là đường dẫn nhĩ thất nằm ngoài hệ nút nhĩ thất–His, đi qua rãnh nhĩ thất, gọi tên theo vị trí quanh vòng van | ĐÚNG | Kiến thức chuẩn; phù hợp Atlas 2-3, 2-4 (vị trí theo mặt đồng hồ vòng van) | Không. |
| P2 | 804 bệnh nhân hai trung tâm ở Israel: thành tự do trái 57,8%; sau vách 22,8%; thành tự do phải 9,3%; trước vách phải 7%; vị trí khác 3,1% | ĐÚNG | Birati 2012 (PMID 22580632); abstract | Không. |
| P3 | Vòng van ba lá nằm về phía mỏm hơn vòng van hai lá nên vùng cạnh vách có nhĩ phải và thất trái đối diện nhau qua lớp mỡ thượng tâm mạc | ĐÚNG | Atlas 2-29, 2-33, 2-34 | Không. |

### Vị trí `site_ap_left_free_wall` (thành tự do trái)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| P4 | Vòng van hai lá nằm về phía đáy tim hơn vòng van ba lá | ĐÚNG | Atlas 1-11 | Không. |
| P5 | Catheter CS nằm trong rãnh nhĩ thất trái, cho biết mặt phẳng vòng van; điện cực gần ở phía nhĩ, điện cực xa gần phía thất hơn nên A/V thấp hơn | ĐÚNG | Atlas 1-11, 1-20 | Không. |
| P6 | Lỗ tiểu nhĩ trái ở khoảng 10–11 giờ; van hai lá mở xiên, mép trên–ngoài gần tiểu nhĩ | ĐÚNG | Atlas 4-4 | Không. |
| P7 | ĐM mũ đi ngay dưới tiểu nhĩ trái | ĐÚNG | Atlas 1-21 | Không. |
| P8 | Hai đường tới vòng van hai lá: xuyên vách (từ phía nhĩ) và ngược dòng qua ĐM chủ (từ phía thất); catheter xuyên vách cũng có thể quay chữ U xuống dưới van | ĐÚNG | Atlas 5-12, 5-37 | Không. |
| P9 | 106 bệnh nhân: phối hợp hai đường cho tỷ lệ thành công 96,2% | ĐÚNG | Lesh 1993 (PMID 8335827); abstract | Không. |
| P10 | Biến chứng nặng nhất của đường ngược dòng: bóc tách ĐM vành trái gây nhồi máu, ở một ca; biến chứng chung 6,7% so với 6,1% giữa hai đường | ĐÚNG | Lesh 1993 | Không. |
| P11 | Tip: dùng catheter CS xác định mặt phẳng vòng van hai lá | ĐÚNG | Atlas 1-11 | Không. |
| P12 | Tip: khi chọc vách, đặt pigtail ở NCC làm mốc vì hố bầu dục sát xoang này, tránh chọc nhầm ĐM chủ | ĐÚNG, nhưng là kỹ thuật | Atlas 1-12 | Mang tính thao tác hơn giải phẫu. Nếu muốn rút gọn theo định hướng "hiểu giải phẫu", có thể đổi thành câu quan hệ: "hố bầu dục nằm sát xoang Valsalva lá không vành" (Atlas 1-12). |

### Vị trí `site_ap_left_posteroseptal` (sau vách trái)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| P13 | Vùng cạnh vách phía dưới nhĩ trái ("sau vách") ở tiền đình van hai lá cạnh lỗ xoang vành là đích quan trọng; cũng là vùng đốt đường chậm trái, trùng đám rối hạch nhĩ trái sau trong | ĐÚNG | Atlas 4-6, 4-7 | Không. |
| P14 | Đáy thất trái ở vùng này đối diện sàn tam giác Koch | ĐÚNG | Atlas 4-7, 2-29 | Không. |
| P15 | Một số đường phụ sau vách và sau trái nối giữa lớp áo cơ xoang vành (dọc TM tim giữa hoặc TM sau) với cơ thất; 171/480 ca (khoảng 36%) | ĐÚNG | Sun 2002 (PMID 12221053); 171/480 = 35,6% | Không. |
| P16 | Tiêu đề: "...trần xoang vành nằm sát đường nhanh" | **CẦN SỬA** (diễn đạt) | Atlas 4-6 chỉ nói "đốt ở trần xoang vành có nguy cơ tổn thương đường nhanh cao hơn", không nói về khoảng cách giải phẫu | "…nên đốt ở trần xoang vành có nguy cơ cho đường nhanh" hoặc tương đương. |
| P17 | Tip: điện thế đường phụ hoặc hoạt hoá sớm nhất ở TM tim giữa hay TM sau gợi ý đường phụ qua lớp áo cơ xoang vành | ĐÚNG | Sun 2002 | Không. |
| P18 | Tip: chụp xoang vành bình thường ở 120/171 ca (70%); túi thừa chỉ ở 36 ca (21%) | ĐÚNG | Sun 2002 | Không. |
| P19 | Bẫy: đốt ở trần xoang vành tăng nguy cơ tổn thương đường nhanh; từ trong xoang vành, nhánh sau–bên RCA nằm sát | ĐÚNG | Atlas 4-6 ("inferolateral/posterolateral branch of the right coronary artery") | Không. |
| P20 | Bẫy: tổng quan 61 ca tổn thương mạch vành: sau vách 35,6%, RCA là vị trí ở hơn hai phần ba; không phải tỷ lệ biến chứng | ĐÚNG | Pothineni 2019 (PMID 30288838) | Không (đã nêu rõ "mọi loại thủ thuật"). |

### Vị trí `site_ap_right_posteroseptal` (sau vách phải)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| P21 | Vùng đích là sàn phía mỏm tam giác Koch; mỏm vách dưới thất trái đối diện phần trong–phía mỏm nhĩ phải; vùng này không phải vách nhĩ thất vì có mỡ khoang tháp dưới (chứa ĐM nút nhĩ thất) xen giữa; gọi là "bánh sandwich" nhĩ thất | ĐÚNG | Atlas 2-29, 2-30, 2-33, 2-34 | Không. |
| P22 | "Chú thích gốc" của hình bổ sung bằng tiếng Việt | **CẦN SỬA** (vi phạm mục 9 nếu coi là chú thích gốc) | Quy tắc mục 9: không dịch chú thích gốc rồi trình bày như chú thích của hình | Xem quyết định số 2. |
| P23 | Sơ đồ bốn buồng ngầm cho thấy bốn buồng gặp nhau ở một điểm; thực tế không có điểm giao như vậy vì thất trái và vòng van hai lá ở các mặt phẳng khác nhau (Shivkumar 2025) | ĐÚNG về ý (phần "không phải chữ thập điển hình do lệch hai vòng van" có trong Atlas); câu dẫn **[CHƯA KIỂM CHỨNG]** về bài | Atlas 2-33: "not a typical cross due to the offset of the mitral and tricuspid valve annuli". Bài Shivkumar 2025 không kiểm chứng được | Dẫn thêm Atlas 2-33, 2-34 cho câu này (đã có ở câu sau); bài Shivkumar ghi như nguồn bổ sung sau khi anh xác nhận bài. |
| P24 | "...là lý do rối loạn nhịp thất từ vùng đáy dưới–trong thất trái có thể đốt được từ nhĩ phải" | **CẦN SỬA** (mạnh hơn nguồn) | Atlas 2-29: "important vantage point for arrhythmias arising from the inferoseptal process"; 2-34: vùng chung cần hiểu cho loại rối loạn nhịp này. Không nói "đốt được" | Xem quyết định số 3. |
| P25 | Lỗ xoang vành ở khoảng 4–5 giờ trên vòng van ba lá (LAO) | ĐÚNG | Atlas 2-4 | Không. |
| P26 | Bẫy: mỡ khoang tháp dưới chứa ĐM nuôi nút; sàn tam giác Koch gần nút nhĩ thất, cần phân biệt đích đốt với vùng của nút | ĐÚNG | Atlas 2-29, 2-30 | Không. |
| P27 | Bẫy: đốt đường phụ sau vách chiếm 35,6% trong 61 ca tổn thương mạch vành; đây là số ca | ĐÚNG | Pothineni 2019 | Không. |
| P28 | Tip: trên mặt cắt bốn buồng thấy rõ độ lệch của hai vòng van | ĐÚNG | Atlas 2-29 | Không. |

### Vị trí `site_ap_right_free_wall` (thành tự do phải)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| P29 | Vòng van ba lá như mặt đồng hồ trên LAO: His 1–2 giờ, xoang vành 4–5 giờ, CTI 6 giờ, thành tự do 8–10 giờ | ĐÚNG | Atlas 2-3, 2-4 | Không. |
| P30 | Chỗ nối nhĩ thất phải đánh dấu bởi mỡ thượng tâm mạc dày của rãnh nhĩ thất phải quanh RCA, hiện trên X-quang như dải sáng | ĐÚNG | Atlas 1-10 | Không. |
| P31 | Mặt phẳng vòng van ba lá (được RCA đánh dấu) nằm về phía mỏm hơn vòng van hai lá | ĐÚNG | Atlas 1-11 | Không. |
| P32 | Thành tự do phải 9,3% số đường phụ; nhiều hơn ở nữ (13% so với 7,2% ở nam) | ĐÚNG | Birati 2012 | Không. |
| P33 | Bẫy: RCA ở rãnh nhĩ thất phải sát vòng van; trong 61 ca, RCA là vị trí tổn thương ở hơn hai phần ba | ĐÚNG | Pothineni 2019 | Không. |
| P34 | Bẫy: vùng 8–10 giờ khó nhất vì phải xoay catheter ngược chiều kim đồng hồ và giữ ổn định, thường cần catheter dáng chữ C ngược | ĐÚNG, nhưng là kỹ thuật | Atlas 2-4 (nguyên văn "reverse C-shaped catheter profile") | Mang tính lái catheter; có thể bỏ theo định hướng "hiểu giải phẫu". Anh quyết. |
| P35 | Tiêu đề (104 ký tự): "...sát RCA trong rãnh nhĩ thất phải" | ĐÚNG | Atlas 1-10 | Không. |

### Vị trí `site_ap_midseptal` (giữa vách, cạnh His)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| P36 | Bó His xuyên thân sợi trung tâm; rối loạn nhịp từ phía sau His là của nhĩ, từ phía trước là của thất | ĐÚNG | Atlas 2-24 | Không. |
| P37 | Vùng cạnh His chia sáu đoạn quanh điện thế His cận trường: đoạn 2 là His, đoạn 4 dưới–sau His có nút nhĩ thất, đoạn 5 và 6 dưới bó nhĩ thất | ĐÚNG | Atlas 2-25, 2-26 | Không. |
| P38 | His thường ở 1–2 giờ trên vòng van ba lá | ĐÚNG | Atlas 2-3 | Không. |
| P39 | NCC là cấu trúc của nhĩ, tiếp giáp thành trước–trong hai nhĩ, là điểm quan sát cho vùng trước vách, gồm cạnh His phía trên vách màng | ĐÚNG | Atlas 4-18, 4-19 | Không. |
| P40 | Bẫy: đoạn 4 nguy hiểm nhất; đoạn 3 có nguy cơ block nhánh phải; đoạn 1 khá an toàn nhưng vẫn có thể tổn thương nút nhĩ thất nếu catheter tì sâu vào xoang Valsalva; đường qua NCC là lựa chọn an toàn hơn | ĐÚNG | Atlas 2-25, 2-26 | Không. |
| P41 | Tip: đoạn 5 và 6 là vùng an toàn hơn để đốt | ĐÚNG | Atlas 2-25 ("safer regions to ablate") | Đây là hướng dẫn thủ thuật nhưng gắn chặt giải phẫu; nên giữ. |
| P42 | Tiêu đề (đúng 120 ký tự, ở giới hạn) | ĐÚNG | — | Nếu sửa thêm chữ cần rút gọn để ≤ 120. |

## Trích dẫn (`refs`)
Birati 2012 (22580632), Lesh 1993 (8335827), Sun 2002 (12221053), Pothineni 2019 (30288838) khớp PMID, tác giả, tạp chí, năm, tập, trang. **Shivkumar 2025 (JACC 2025;86(13):1012–1014): [CHƯA KIỂM CHỨNG]** (xem quyết định số 1).

## Thuật ngữ
- "Xoang Valsalva lá không vành (NCC)" đúng quy ước anh đã chốt. "xoang vành" chỉ dùng cho coronary sinus. "Tiền đình", "khoang tháp dưới", "về phía đáy tim hơn" đúng quy ước.
- "Bánh sandwich nhĩ thất" (atrioventricular sandwich) và "mỏm vách dưới" (inferoseptal process) là cách dịch mới; nên đánh dấu [CẦN DUYỆT].

## Kiểm tra cơ học
- Mọi `highlight`, `marker`, `atlas[]` có trong `docs/mesh-names.md` và `atlas/atlas-index.json`; mọi `cite` có trong `refs[]`; tiêu đề 104–120 ký tự (≤ 120).
- Số thập phân dùng dấu phẩy.
- `extra_figures`, `name` theo vị trí và `camera` theo vị trí là trường ngoài schema mục 8. Tôi chưa thấy `js/content.js` trên `main` đọc `extra_figures`; D cần xác nhận app hiển thị được (và hiển thị chú thích tiếng Anh nguyên văn riêng với phần giải thích).
- Tệp `content/figures/ap_crux_shivkumar2025.jpg` có trên nhánh PR #15; nên chỉ merge sau khi điều khoản cấp phép được xác nhận.

# Rà soát nội dung: AVNRT (`content/procedures/avnrt.json`)

Luồng C, 2026-12-20. Bản rà soát trên `main` (commit fcbfe90). Trạng thái nội dung: `draft`. Không sửa file nội dung; mọi đề xuất sửa nằm ở cột cuối để luồng B áp dụng sau khi anh duyệt.

**Kết luận ngắn:** không có nhận định sai. Số liệu và trích dẫn khớp nguồn (đối chiếu PubMed và chú thích Atlas). Có 3 chỗ cần sửa (A8, A10, A15; hai chỗ sau là diễn đạt mạnh hơn nguồn hoặc thiếu ngữ cảnh) và 1 chỗ về giải phẫu nút nhĩ thất (A8) mà anh đã quyết định viết lại cho tường minh. Hai tip "kinh nghiệm" không có tài liệu để đối chiếu; anh quyết giữ. Hai tip "kinh nghiệm" không có tài liệu để đối chiếu.

**Cách làm:** (1) chú thích Atlas (`caption_full` trong `atlas/atlas-index.json`) cho 10 hình được dẫn; (2) abstract PubMed cho 7 bài trong `refs` (mã PMID khớp, tác giả, tạp chí, năm, tập, trang đều khớp); chưa đọc toàn văn các bài này. Nhãn: **ĐÚNG**, **CẦN SỬA**, **[CHƯA KIỂM CHỨNG]**.

## Quyết định của chủ dự án (2026-12-20)
1. **A8:** giữ ý, viết lại cho tường minh (câu cũ tối nghĩa trong tiếng Việt). Đề xuất câu thay thế, bám sát Atlas 2-19, 2-29, 2-31: "Khi bỏ thành nhĩ phải ở sàn tam giác Koch sẽ thấy nút nhĩ thất và động mạch nuôi nút; Atlas gọi chúng là cấu trúc thượng tâm mạc. Mỡ thượng tâm mạc của không gian tháp dưới chèn từ góc dưới vách tim (inferior crux) về phía thân sợi trung tâm và chứa động mạch nuôi nút." Áp dụng cho cả `anatomy` và cạm bẫy thứ 3. Vẫn chưa có nguồn thứ hai cho ý "nút ở thượng tâm mạc", nên giữ cụm "Atlas gọi".
2. **A13:** giữ hai tip kinh nghiệm (không đổi).
3. **Tiền đình:** giữ cách dịch "tiền đình" (vestibule); không đổi.

## Bảng nhận định

### Tổng quan (`overview`)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| A1 | AVNRT là dạng nhịp nhanh trên thất hay gặp nhất | ĐÚNG | Jackman 1992 (PMID 1620170): "the most common form of supraventricular tachycardia" | Thêm `cite` Jackman 1992 vào câu này (hiện chưa có dẫn nguồn trong văn bản). |
| A2 | Vòng vào gồm đường nhanh và đường chậm của nút nhĩ thất | ĐÚNG | Jackman 1992 | Không. |
| A3 | Đường chậm ở eo vách tam giác Koch, ngay trước lỗ xoang vành; nút và His ở phía trên–trước của tam giác | ĐÚNG | Atlas 2-20, 1-14 (nút ở dưới và nền hơn bó His, dưới và sau vách màng) | Không. |

### Vị trí `site_avnrt_slow`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| A4 | Tam giác Koch có ba cạnh: lỗ xoang vành, chỗ bám lá vách van ba lá, dây chằng Todaro | ĐÚNG | Atlas 2-19 | Không. |
| A5 | Dây chằng Todaro là dải sợi dưới nội mạc từ van Eustachian tới thân sợi trung tâm | ĐÚNG | Atlas 2-19 | Không. |
| A6 | Tam giác không phẳng mà cong, có sàn đỉnh và sàn trong | ĐÚNG | Atlas 2-20 ("apical and medial floor") | Không. |
| A7 | Nút nhĩ thất nằm dưới và sau vách màng | ĐÚNG | Atlas 2-20, 1-13 | Không. |
| A8 | "Nút và động mạch nuôi nút là cấu trúc thượng tâm mạc, nằm trong mỡ của không gian tháp dưới sát sàn tam giác" (có lặp lại ở pitfall thứ 3) | **CẦN SỬA** + **[CHƯA KIỂM CHỨNG]** | Atlas 2-19: nút và động mạch nuôi nút "là cấu trúc thượng tâm mạc". Atlas 2-29, 2-31: mỡ không gian tháp dưới *có chứa động mạch nuôi nút*. Atlas không viết nút nằm trong mỡ. Mô tả "nút ở thượng tâm mạc" khác cách mô tả quen thuộc (nút gọn ở đỉnh tam giác Koch, phía nội mạc nhĩ phải); chưa tìm được nguồn thứ hai trong lượt rà này. | **Đã chốt: viết lại.** Dùng câu thay thế ở mục "Quyết định của chủ dự án". Bỏ "nút nằm trong mỡ". Nguồn thứ hai về nút ở thượng tâm mạc vẫn chưa có; luồng C tìm khi anh yêu cầu. |
| A9 | Vùng hoạt hoá nhĩ sớm nhất qua đường chậm nằm trước lỗ xoang vành; đầu vào nhĩ–nút dạng dải | ĐÚNG | Atlas 2-22 (các vùng này là nối nhĩ–nút chứ chưa phải vị trí thật của đường; dạng dải, không phải sợi riêng) | Có thể thêm nửa câu: "đây là nối nhĩ–nút, không phải vị trí thật của đường chậm". |
| A10 | "Đường nhanh có điểm hoạt hoá nhĩ sớm nhất ngay sau bó His" | **CẦN SỬA** (nhẹ) | Atlas 2-22: vùng hoạt hoá nhĩ sớm nhất *ngược dòng* của đường nhanh *theo truyền thống*, trong AVNRT thường gặp, ở nhĩ phải ngay sau bó His. | Thêm "ngược dòng, trong AVNRT thường gặp, theo mô tả truyền thống" để câu không bị đọc thành vị trí giải phẫu của đường nhanh. |
| A11 | Phần kéo dài sau bên phải của nút gặp ở 20/21 tim, dài trung bình 4,4 mm (độ lệch chuẩn 2,0), có thể tới mức lỗ xoang vành; các tác giả giả thuyết liên quan đường chậm | ĐÚNG | Inoue 1998 (PMID 9445172): 20/21; 16/20 tới mức lỗ xoang vành, 7 vượt qua; 4,4 ± 2,0 mm; "tempting to speculate" liên quan đường chậm. Abstract có đính chính (Circulation 1998;97:1216), nội dung đính chính chưa kiểm tra. | Nên nêu cụ thể "16/20 tim đến mức lỗ xoang vành". Kiểm tra đính chính khi có toàn văn. |
| A12 | Vùng đích ở eo vách giữa lỗ xoang vành và vòng van ba lá, thiên về phía thất của tiền đình nhĩ phải; A/V khoảng 1:3–4 | ĐÚNG | Atlas 2-20 ("most optimal A/V ratio of 1:3-4") | Câu `approach` và tip 3 nói cùng ý: giữ một. |

### Tip và cạm bẫy của `site_avnrt_slow`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| A13 | Tip 1–2 (kinh nghiệm): tìm vị trí His ở RAO 30° và LAO 30°, đánh dấu His; từ His quặp nhẹ catheter rồi kéo xuống dưới và ra sau | [CHƯA KIỂM CHỨNG] (kinh nghiệm của chủ dự án, không có tài liệu để đối chiếu) | Không có | **Đã chốt: giữ.** Luồng B cân nhắc ghi rõ LAO 30° là thói quen của chủ dự án (nút góc chiếu của app là LAO 45°). |
| A14 | Tip 3: nhắm A/V khoảng 1:3–4 ở eo vách ngay trước lỗ xoang vành | ĐÚNG | Atlas 2-20 | Trùng `approach`; bỏ một trong hai. |
| A15 | Tip 4: "Không đốt ở hoặc cao hơn mức mái xoang vành, vì có thể tổn thương sợi đường nhanh" | **CẦN SỬA** (nhẹ) | Atlas 2-20: đốt ở hoặc trên mái xoang vành "tăng nguy cơ" tổn thương sợi đường nhanh | Viết thành nhận định giải phẫu ("đốt ở hoặc trên mái xoang vành làm tăng nguy cơ tổn thương…") thay vì mệnh lệnh; trùng cạm bẫy thứ 2, nên giữ ở cạm bẫy và bỏ tip. |
| A16 | Cạm bẫy 1: nút nằm dưới và sau vách màng; bó His xuyên thân sợi trung tâm | ĐÚNG | Atlas 5-5, 2-20 | Không. |
| A17 | Cạm bẫy 2: đốt ở hoặc trên mái xoang vành tăng nguy cơ tổn thương sợi đường nhanh | ĐÚNG | Atlas 2-20 | Không. |
| A18 | Cạm bẫy 3: vùng này là "bánh sandwich" nhĩ thất, không phải vách thuần tuý | ĐÚNG phần sandwich; phần "nút và động mạch nuôi nút nằm trong mỡ" xem A8 | Atlas 2-29, 2-31 | Sửa theo A8. |

### Vị trí `site_avnrt_left_slow`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| A19 | Đường chậm bên trái là đầu vào nhĩ trái lệch tâm, hiếm, gần mái xoang vành | ĐÚNG | Atlas 2-22 | Không. |
| A20 | Vòng van hai lá ở phía nền so với vòng ba lá, nên thất trái nền đối diện sàn tam giác Koch | ĐÚNG | Atlas 4-7, 2-29 | Không. |
| A21 | Chỉ thử bên vách trái khi đốt bên phải không thành công; vị trí thường là vòng van hai lá sau vách | ĐÚNG | Katritsis 2016 (PMID 27617092): "if right septal attempts are unsuccessful, the left septal side should be tried". Kilic 2005 (PMID 16394598): đốt ở sau vách vòng van hai lá 6 ca, giữa vách 2 ca. Narayanan 2021 (PMID 33129971): sau vách vòng van hai lá. | Không. |
| A22 | Có thể cần thành phần thất lớn hơn trong điện đồ | ĐÚNG | Atlas 4-7 | Là chi tiết kỹ thuật điện đồ; cân nhắc bỏ theo định hướng giải phẫu. |
| A23 | Cần đốt bên trái: 9/587 (1,5%) ở Kilic 2005 và 5/154 (3,2%) ở Narayanan 2021, đều là loạt đơn trung tâm | ĐÚNG | PubMed: Kilic 9/587 (1,5%); Narayanan 5/154 (3,2%) | Nên ghi "đốt bên phải thất bại, rồi đốt từ vách nhĩ trái"; 9 ca của Kilic gồm 1 ca thất bại cả bên trái. |
| A24 | Vùng này trùng vùng đám rối hạch nhĩ trái sau trong, đích của cardioneuroablation | ĐÚNG | Atlas 4-7 (đích cho "nhịp chậm chức năng nút nhĩ thất") | Thêm "nhịp chậm chức năng nút nhĩ thất" cho đủ ngữ cảnh. |

## Trích dẫn (`refs`)
Cả 7 bài đối chiếu PubMed: PMID, DOI, tác giả đầu, tạp chí, năm, tập và trang đều khớp. Jackman 1992 và Inoue 1998 được liệt kê nhưng chưa được dẫn trong câu nào (xem A1, A11). Atlas 2-21 xuất hiện ở `atlas[]` của vị trí thứ hai nhưng chú thích trùng 2-22, không sai.

## Thuật ngữ
Đúng theo `content/glossary.md`: "lỗ xoang vành", "dây chằng Todaro", không dùng "bắt" theo nghĩa capture, số thập phân dùng dấu phẩy. Các từ còn [CẦN DUYỆT] trong glossary mà bài này dùng: thân sợi trung tâm, không gian tháp dưới, "bánh sandwich" nhĩ thất, đám rối hạch nhĩ trái sau trong, cardioneuroablation.

## Kiểm tra cơ học
JSON hợp lệ; `title` ≤ 100 ký tự (≤ 120); mọi `marker`, `highlight` có trong `docs/mesh-names.md`; mọi mã hình trong `atlas[]` có trong chỉ mục; mọi `cite` có trong `refs`.

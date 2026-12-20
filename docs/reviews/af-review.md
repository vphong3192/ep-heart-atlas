# Rà soát nội dung: rung nhĩ (`content/procedures/af.json`)

Luồng C, 2026-12-20 (đợt 4). Rà soát bản `af.json` trên nhánh PR #16 (`claude/project-thread-woxrz0`), trạng thái `draft`, kèm ghi chú nguồn `docs/af-ghi-chu-nguon.md`. Không sửa file nội dung; đề xuất sửa nằm ở cột cuối để luồng B3 áp dụng sau khi anh duyệt. Bản hiện tại giữ nguyên cách anh đã sửa; chỉ nêu chỗ sai, thiếu nguồn hoặc dễ đọc nhầm.

**Kết luận ngắn:** không có nhận định sai. Số liệu trong 8 vị trí khớp nguồn. Có 7 mục **CẦN SỬA**, đều là diễn đạt mạnh hơn nguồn hoặc thiếu nhất quán, không phải sai số liệu: F3 (hai khoảng độ dày khác phương pháp), F6 ("dày hơn" so với "nổi rõ hơn"), F10 ("kém ổn định nhất"), F27 ("bóng áp lạnh" so với "thiết bị dạng bóng"), F32 (thiếu `fig_2-14` trong `atlas[]`), F54 (tiêu đề sàn) và F57 (tiêu đề eo van hai lá). Có 1 tip kinh nghiệm của anh (F21), giữ nguyên. Hai con số của Tzeis 2024 là số dẫn lại từ bài khác nên ghi như vậy (F35, F48).

**Cách làm:**
1. Chú thích nguyên văn Atlas cho các hình được dẫn (2-9, 2-10, 2-13, 2-14, 4-1, 4-4, 4-5, 4-9, 4-10, 4-11, 4-12, 4-16, 4-17).
2. Toàn văn Tzeis 2024 (PMID 38587017) các mục 3.1 đến 3.10, 8.1.1, 8.2.2, 8.2.5, 11.3.1.
3. Abstract PubMed cho 10 bài trong `refs` (PMID, DOI, tác giả, tạp chí, năm, tập, trang đều khớp; chưa đọc toàn văn).

Nhãn: **ĐÚNG**, **CẦN SỬA**, **[CHƯA KIỂM CHỨNG]**.

## Việc anh cần quyết
1. **Hai con số về độ dày thành nhĩ trái (F3, F37).** Tiêu đề LSPV và tổng quan nói gờ dày tới 8 mm (giải phẫu, Tzeis 3.1), còn mục trần dẫn Beinart 2011 (CT, chỉ tính cơ, bệnh nhân AF dai dẳng) với khoảng 0,5–3,5 mm. Hai khoảng này khác phương pháp chứ không mâu thuẫn. Đề xuất: ghi rõ phương pháp ngay trong câu để fellow không thấy lệch. Anh muốn B3 sửa như vậy không?
2. **Tip kinh nghiệm ở LIPV (F21) – đã chốt: giữ** (anh cung cấp, nhãn "kinh nghiệm"). Câu hỏi gốc: "Gờ trước LIPV thường khó cố định catheter, nhiều trường hợp phải đốt đường sâu vào trong." Tôi không kiểm chứng được. Tip này mang tính kỹ thuật đốt hơn là giải phẫu. Giữ (nhãn "kinh nghiệm") hay bỏ theo định hướng "hiểu giải phẫu"?
3. **Tiêu đề eo van hai lá (F57).** "ĐM mũ nằm sát mặt ngoài" nghe như luôn luôn, trong khi nguồn (Randhawa 2016) chỉ thấy ĐM mũ nằm thẳng trên mặt ngoài eo ở 12% và chen giữa xoang vành với eo ở 20%. Đề xuất "có thể nằm sát".
4. Các thuật ngữ [CẦN DUYỆT] trong `docs/af-ghi-chu-nguon.md` (bao cơ, gờ nhĩ trái, bó vách–phổi, đệm mỡ, carina, antrum) vẫn chờ anh chốt.

## Bảng nhận định

### Tổng quan (`overview`)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F1 | Ổ ngoại vị trong TM phổi thường khởi kích AF; PVI là phần bắt buộc của mọi thủ thuật triệt đốt AF | ĐÚNG | Tzeis 2024, mục 3.1, 8.1.1 | Không. |
| F2 | Đường trần, thành sau và eo van hai lá là đường bổ sung, giá trị chưa chứng minh chắc chắn | ĐÚNG | Tzeis 2024, mục 8.2.2, 8.2.5: chưa có RCT chứng minh lợi ích thêm của đường tuyến tính; RCT cô lập thành sau âm tính (CAPLA 53,3% so với 54,1%) | Không. |
| F3 | Thành nhĩ trái dày từ khoảng 2 mm ở thành sau tới 8 mm ở gờ giữa LSPV và LAA | **CẦN SỬA** (nhất quán) | Tzeis 2024, mục 3.1. Xem quyết định số 1: mục trần dẫn Beinart 2011 là 0,5–3,5 mm bằng CT | Thêm phương pháp: "(đo trên giải phẫu; CT chỉ đo cơ cho khoảng 0,5–3,5 mm, Beinart 2011)". |
| F4 | Vùng đích nằm ở mặt sau nhĩ trái nên mặc định nhìn từ phía sau; đường vào đi qua hố bầu dục, phần mỏng nhất của vách liên nhĩ | ĐÚNG | Tzeis 2024, mục 3.3 | Không. |

### Vị trí `site_af_lspv_antrum` (TM phổi trên trái)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F5 | Lỗ LAA nằm ở 10–11 giờ trên vòng van hai lá | ĐÚNG | Atlas 4-4 | Không. |
| F6 | Giữa LAA và các TM phổi trái có gờ nhĩ trái; **"dày hơn ở phần trên"** | **CẦN SỬA** (diễn đạt) | Atlas 4-4: phần trên "more prominent" (nổi rõ hơn), không nói "dày hơn" | "nổi rõ hơn ở phần trên". |
| F7 | Bao cơ kéo vào TM phổi 2–3 cm, dài nhất ở TM phổi trên trái | ĐÚNG | Tzeis 2024, mục 3.1; Ho 1999 (PMID 10571372) | Không. |
| F8 | Hơn một nửa nối thượng tâm mạc của TM phổi nằm ở TM phổi trái, đi qua dây chằng Marshall; Marshall chạy trong nếp gấp cùng bó cơ và sợi thần kinh | ĐÚNG | Tzeis 2024, mục 3.2; Atlas 4-9, 4-12 | Không. |
| F9 | Tiêu đề: "gờ dày tới 8 mm, dày hơn nhiều so với thành sau" | ĐÚNG | Tzeis 2024, mục 3.1 (2 mm so với 8 mm) | Xem F3. |
| F10 | Tip 1: "Gờ nhĩ trái là vùng giữ catheter kém ổn định **nhất** quanh các TM phổi trái" | **CẦN SỬA** (so sánh quá mức) | Atlas 4-9: vị trí "less optimal" cho tiếp xúc, không so sánh "nhất"; bề dày 2–8 mm là khó khăn (Tzeis 3.1) | Bỏ "nhất" hoặc viết "kém thuận lợi cho tiếp xúc catheter". |
| F11 | Tip ICE: thấy gờ khi đặt đầu dò ở phần thấp RVOT, xoay thuận chiều kim đồng hồ từ lát cắt đáy thất trái, ngay trước khi thấy trục ngắn van ĐM chủ | ĐÚNG | Atlas 4-10 | Không. |
| F12 | Bẫy: cầu nối thượng tâm mạc qua gờ, gồm bó Marshall, dẫn xung vào TM phổi trái dù nội mạc đã tổn thương | ĐÚNG | Atlas 4-12 | Không. |
| F13 | Bẫy: ĐM nút xoang sau chạy trong nếp gấp tương ứng với gờ | ĐÚNG | Atlas 4-16 | Không. |
| F14 | Bẫy: thần kinh hoành trái ở mặt ngoài màng tim cạnh LAA; khoảng cách từ nội mạc thường trên 7–10 mm nên tổn thương hiếm | ĐÚNG | Tzeis 2024, mục 3.9 | Không. |
| F15 | Bẫy: thực quản thường gần TM phổi trái hơn phải, đường đi thay đổi | ĐÚNG | Tzeis 2024, mục 3.10 | Không. |

### Vị trí `site_af_lipv_antrum` (TM phổi dưới trái)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F16 | LIPV đổ vào nhĩ trái ở phía sau–dưới so với LSPV; eo van hai lá chạy từ lỗ LIPV tới vòng van ("inferior mitral line") | ĐÚNG | Tzeis 2024, mục 3.1; Atlas 4-10 | Không. |
| F17 | Dây chằng Marshall nối vào thành tự do nhĩ trái ngang mức LIPV; đám rối hạch ở thành bên–sau gần LIPV | ĐÚNG | Tzeis 2024, mục 3.2, 3.7 | Không. |
| F18 | CT 50 bệnh nhân AF: thực quản cách lỗ TM phổi trái 10 ± 6 mm ở 56% | ĐÚNG | Lemola 2004 (PMID 15569839) | Không. |
| F19 | Hai TM phổi trái có thể đổ chung thân; 8% khi thân dài từ 1,5 cm trở lên (428 CT) | ĐÚNG, kèm lưu ý | Kaseno 2008 (PMID 18489943). Bài này có đính chính đã đăng (Am J Cardiol 2008;102(4):508); tôi chưa xem nội dung đính chính. Một nghiên cứu khác (PMID 38890232) cho tỷ lệ 44% theo định nghĩa khác, B3 đã ghi ở ghi chú nguồn | Giữ câu "tỷ lệ này phụ thuộc định nghĩa". Nên kiểm tra đính chính trước khi chuyển `approved`. |
| F20 | Tip: tĩnh mạch Marshall chạy từ nếp gấp giữa LAA và TM phổi trái xuống xoang vành, gần eo van hai lá | ĐÚNG | Atlas 4-12; Tzeis 2024, mục 3.5 | Không. |
| F21 | **[kinh nghiệm]** Gờ trước LIPV thường khó cố định catheter, nhiều ca phải đốt đường sâu vào trong | Kinh nghiệm của chủ dự án | Không có nguồn để đối chiếu; nhãn "kinh nghiệm" đúng quy ước | Giữ (anh đã chốt). |
| F22 | Bẫy: phần lớn TM phổi dưới không có đệm mỡ quanh tĩnh mạch che giữa nhĩ trái và thực quản | ĐÚNG | Tzeis 2024, mục 3.10 | Không. |
| F23 | Bẫy: đám rối hạch có thể bị tác động ngoài ý muốn khi PVI | ĐÚNG | Tzeis 2024, mục 3.7 | Không. |

### Vị trí `site_af_rspv_antrum` (TM phổi trên phải)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F24 | RSPV áp vào mặt sau–trong SVC ở rãnh liên nhĩ sau; thần kinh hoành phải đi từ mặt bên SVC qua giữa hai nhĩ dọc phần trước–vách RSPV rồi vòng ra sau | ĐÚNG | Atlas 4-1, 2-14; Tzeis 2024, mục 3.9 | Không. |
| F25 | 19 xác: thần kinh cách SVC tối thiểu 0,3 ± 0,5 mm, cách RSPV 2,1 ± 0,4 mm; thành trước RSPV cách thần kinh dưới 2 mm ở 32% | ĐÚNG | Sánchez-Quintana 2005 (PMID 15817092) | Không. |
| F26 | Bó liên tĩnh mạch chủ làm khó cô lập TM phổi phải nếu không tác động vào carina | ĐÚNG | Atlas 2-14 | Không. |
| F27 | Bẫy: tổn thương thần kinh gặp nhiều nhất khi cô lập RSPV, "đặc biệt với **bóng áp lạnh**" | **CẦN SỬA** (chọn từ hẹp hơn nguồn) | Tzeis 2024, mục 3.9: "especially while using balloon devices" (thiết bị dạng bóng nói chung) | "đặc biệt khi dùng thiết bị dạng bóng". |
| F28 | Bẫy: đường kính TM phổi phải lớn và góc phẳng với thân nhĩ trái dự báo tổn thương thần kinh hoành; nhĩ trái giãn có thể bảo vệ | ĐÚNG | Tzeis 2024, mục 3.9 | Không. |
| F29 | Bẫy: vùng vách trên hố bầu dục (nếp gấp giữa SVC và TM phổi phải, có mỡ ngoài tim): chọc nhầm gây bóc tách, tụ máu thành nhĩ, tràn máu màng tim | ĐÚNG | Tzeis 2024, mục 3.3 | Không. |
| F30 | Tip: điện thế xa của SVC thấy trong RSPV; nhịp nhanh nhĩ từ RSPV có thể cho điểm sớm nhất bên phải ở bờ trong SVC | ĐÚNG | Atlas 4-1 | Không. |

### Vị trí `site_af_ripv_antrum` (TM phổi dưới phải)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F31 | Rãnh liên nhĩ sau (rãnh Waterston) là ranh giới hai nhĩ ở mặt sau; đám rối hạch nhĩ phải sau nằm trong mỡ của rãnh | ĐÚNG | Atlas 2-13; Tzeis 2024, mục 3.7 | Không. |
| F32 | **Thiếu hình trong `atlas[]`**: lời văn dẫn Atlas 2-14 (ở bẫy cuối) nhưng danh sách `atlas` chỉ có `fig_2-13` | **CẦN SỬA** (kỹ thuật) | Atlas 2-14 | Thêm `fig_2-14` vào `atlas[]` của vị trí này. |
| F33 | Thực quản đi chéo từ LSPV tới RIPV ở 36% (Lemola); TM phổi giữa bên phải ở 13% (Kaseno, 428 CT) | ĐÚNG | Lemola 2004; Kaseno 2008 (xem lưu ý đính chính ở F19) | Không. |
| F34 | Bao cơ TM phổi phải có thể nối nhĩ phải hoặc thành sau nhĩ trái qua nối thượng tâm mạc; do đó cô lập có thể không hoàn toàn | ĐÚNG | Tzeis 2024, mục 3.2; Atlas 2-14 | Không. |
| F35 | Tip: PVI antrum rộng tác động đám rối hạch ngoài ý muốn ở khoảng 20–50% bệnh nhân | ĐÚNG, là số dẫn lại | Tzeis 2024, mục 3.7 (số này Tzeis dẫn từ bài khác) | Thêm "(theo Tzeis 2024, dẫn lại)". Tip này thuộc dạng hậu quả của kỹ thuật, có thể bỏ nếu anh muốn rút gọn. |

### Vị trí `site_af_roof` (trần nhĩ trái)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F36 | Trần nối phần trên của hai vòng TM phổi; đường trần chạy từ phía LSPV sang RSPV | ĐÚNG | Tzeis 2024, mục 8.2.2 | Không. |
| F37 | CT 60 bệnh nhân AF dai dẳng: trần dày hơn thành sau và sàn; độ dày nhĩ trái chung 0,5–3,5 mm | ĐÚNG | Beinart 2011 (PMID 21615817); abstract | Xem F3 (khác phương pháp với 8 mm). |
| F38 | Bó vách–phổi phủ thượng tâm mạc qua trần tới tiền đình; chồng lên bó vách–nhĩ ở trần và thành sau tạo cấu trúc hai lớp; mỡ xen giữa có thể cách điện | ĐÚNG | Atlas 4-17; Tzeis 2024, mục 3.4 | Không. |
| F39 | Các xoang màng ngoài tim giới hạn đường đưa catheter; phần giữa trần không tiếp cận được từ thượng tâm mạc | ĐÚNG | Tzeis 2024, mục 3.8 | Không. |
| F40 | Tiêu đề: "...nên đường trần **có thể** không xuyên thành" | ĐÚNG (suy luận hợp lý) | Atlas 4-5, 4-17; Tzeis 2024, mục 3.4 (mỡ cách điện). Nguồn không nói trực tiếp về xuyên thành của đường trần | Giữ từ "có thể". |
| F41 | Tip: dấu hiệu cầu nối thượng tâm mạc là hoạt hoá khu trú giữa hộp; dò thượng tâm mạc xác nhận | ĐÚNG | Atlas 4-17 | Không. |
| F42 | Tip: bó vách–phổi, Bachmann, liên TM chủ và cơ lược LAA là vùng dày hơn của thành | ĐÚNG | Atlas 4-5 | Không. |
| F43 | Bẫy: đường trần không đạt block có thể thành chất nền cho nhịp nhanh nhĩ trái | ĐÚNG | Tzeis 2024, mục 8.2.2 | Không. |

### Vị trí `site_af_posterior_wall` (thành sau)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F44 | Thành sau là phần "tĩnh mạch" của nhĩ trái, giữa bốn TM phổi, giới hạn trên bởi đường trần, dưới bởi sàn | ĐÚNG | Tzeis 2024, mục 3.4, 8.2.5 | Không. |
| F45 | Dày khoảng 2 mm (Tzeis); trên xác dày nhất sát xoang vành, mỏng nhất ở phần cao | ĐÚNG | Tzeis 2024, mục 3.1; Sánchez-Quintana 2005 (PMID 16129790). Một nghiên cứu khác (Tan 2012, PMID 22340458) cho độ dày khác; B3 chỉ trích Sánchez-Quintana và đã ghi mâu thuẫn ở ghi chú nguồn | Giữ. |
| F46 | CT 50 bệnh nhân: đoạn thực quản tiếp xúc nhĩ trái dài 58 ± 14 mm, rộng 13 ± 6 mm; thành sau nhĩ trái 2,2 ± 0,9 mm; thành trước thực quản 3,6 ± 1,7 mm; mỡ giữa hai thành ở 98% nhưng không liên tục | ĐÚNG | Lemola 2004 | Không. |
| F47 | Trên xác: thành thực quản cách nội mạc nhĩ trái dưới 5 mm ở 40%; ĐM thực quản đường kính khoảng 0,4 mm | ĐÚNG | Sánchez-Quintana 2005 (15 xác; 0,4 ± 0,2 mm) | Không. |
| F48 | Thực quản dịch ngang từ 2 cm trở lên trong thủ thuật ở 67% bệnh nhân | ĐÚNG, là số dẫn lại | Tzeis 2024, mục 3.10 (trích bài khác, ghi ở ghi chú nguồn) | Ghi "(theo Tzeis 2024, dẫn lại)". |
| F49 | Thành sau cùng nguồn gốc phôi với TM phổi, có đám rối phó giao cảm tới antrum | ĐÚNG | Tzeis 2024, mục 3.4, 3.7 | Không. |
| F50 | Dò nhĩ–thực quản 0,025% (POTTER-AF, 553 729 thủ thuật), khác nhau nhiều giữa các trung tâm | ĐÚNG | Tzeis 2024, mục 11.3.1 | Không. |
| F51 | Bẫy: thành sau bị đẩy "lều" về phía thực quản đang bị cột sống hoặc ĐM chủ xuống chặn lại; tổn thương mạch nuôi thực quản làm loét khó lành, có thể thủng và dò | ĐÚNG | Tzeis 2024, mục 3.10 | Không. |

### Vị trí `site_af_floor` (sàn nhĩ trái)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F52 | Sàn nối phần dưới hai vòng TM phổi; cùng đường trần khép hộp thành sau | ĐÚNG | Tzeis 2024, mục 8.2.5 | Không. |
| F53 | Sàn mỏng hơn trần, eo van hai lá và gờ giữa TM phổi trái với LAA (CT, AF dai dẳng) | ĐÚNG | Beinart 2011 | Không. |
| F54 | Tiêu đề: sàn "thiếu đệm mỡ che thực quản" | **CẦN SỬA** (nhẹ, diễn đạt) | Tzeis 3.10 nói phần lớn **TM phổi dưới** không có đệm mỡ; không nói riêng về sàn. Lemola 2004: mỡ giữa thực quản và nhĩ trái có ở 98% nhưng không liên tục | "thường thiếu đệm mỡ che thực quản ở các TM phổi dưới", hoặc đổi tiêu đề sang ý "mỏng hơn trần". |
| F55 | Cơ nhĩ trái kéo xuống thành xoang vành; xoang vành có lớp cơ riêng cách nhĩ trái bằng mỡ, nối thưa qua các dải cơ | ĐÚNG | Ho 1999; Tzeis 2024, mục 3.5 | Không. |
| F56 | Đám rối hạch ở phía sau–dưới nơi nhĩ trái gặp nhĩ phải | ĐÚNG | Tzeis 2024, mục 3.7; Atlas 2-14 | Không. |

### Vị trí `site_af_mitral_isthmus` (eo van hai lá)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| F57 | Tiêu đề: "Marshall, xoang vành và ĐM mũ **nằm sát** mặt ngoài" | **CẦN SỬA** (mức độ) | Randhawa 2016 (PMID 27318127): ĐM mũ trực tiếp trên mặt ngoài eo ở 12%, chen giữa xoang vành–TM tim lớn với eo ở 20% (50 tim); West 2008: ĐM mũ cách thành nhĩ trung vị 3,3 mm (0,7–19,6) | "…có thể nằm sát mặt ngoài" (xem quyết định số 3). |
| F58 | Khoảng cách từ vòng van hai lá: 29 ± 11,2 mm (LIPV), 39 ± 8,2 mm (RIPV), 48 ± 8,2 mm (RSPV); LCx và xoang vành gần nhất ở đường LIPV–vòng van | ĐÚNG | Cismaru 2015 (PMID 26227785) | Không. |
| F59 | Thành bên nhĩ trái ở eo dày, hiếm khi vượt 4 mm; trên CT eo dày hơn thành sau và sàn | ĐÚNG | Tzeis 2024, mục 3.5; Beinart 2011 | Không. |
| F60 | Nhiều túi thừa nhỏ ở eo, dưới lỗ LAA | ĐÚNG | Atlas 4-4 | Không. |
| F61 | TM tim lớn: khoảng cách tới van 17–51 mm trên 20 tim, nên không phải mốc chính xác | ĐÚNG | Becker 2004 (PMID 15250867) | Không. |
| F62 | Cầu nối thượng tâm mạc dọc gờ qua TM Marshall có thể làm đường eo không đạt block | ĐÚNG | Atlas 4-11, 4-12 | Không. |
| F63 | ICE từ xoang vành: ĐM mũ thấy ở 25/30 bệnh nhân, cách thành nhĩ trung vị 3,3 mm; thực quản thấy ở 17/30, cách xoang vành trung vị 4,0 mm | ĐÚNG | West 2008 (PMID 18180018) | Không. |
| F64 | Bẫy: đường eo không đạt block có thể thành chất nền cho nhịp nhanh nhĩ trái | ĐÚNG | Tzeis 2024, mục 8.2.2 | Không. |

## Trích dẫn (`refs`)
Tất cả 10 bài khớp PMID, tác giả, tạp chí, năm, tập, trang với PubMed: Tzeis 2024 (38587017), Ho 1999 (10571372), Lemola 2004 (15569839), Kaseno 2008 (18489943), Sánchez-Quintana 2005 hai bài (15817092, 16129790), Beinart 2011 (21615817), Becker 2004 (15250867), Cismaru 2015 (26227785), Randhawa 2016 (27318127), West 2008 (18180018). Số liệu đã so với abstract; riêng Tzeis 2024 đã đọc đúng các mục được dẫn.

## Thuật ngữ
- Dùng đúng quy ước anh đã chốt: "TM phổi trên trái/dưới trái/trên phải/dưới phải", "cô lập TM phổi bền vững", "khởi kích từ ổ ngoại vị", "lều" cho tenting, "tiền đình". Không thêm ĐM mũ vào danh sách nguy hiểm (đúng như anh đã chốt); ĐM mũ chỉ xuất hiện ở phần giải phẫu eo van hai lá.
- Đề xuất thống nhất: "tiểu nhĩ trái (LAA)" thay cho "lỗ tiểu nhĩ trái" ở chỗ ghi cả hai. [CẦN DUYỆT]

## Kiểm tra cơ học
- Mọi `highlight`, `marker`, `atlas[]` có trong `docs/mesh-names.md` và `atlas/atlas-index.json`; mọi `cite` có trong `refs[]`; tiêu đề 75–115 ký tự (≤ 120).
- Số thập phân dùng dấu phẩy. Không dùng "bắt" cho capture.
- Lỗi duy nhất: F32 (thiếu `fig_2-14` ở `site_af_ripv_antrum`).
- Cờ `camera` theo vị trí và mặc định nhìn từ sau (azimuth 180°) là trường ngoài schema §8 như AP; D cần xác nhận app đọc.

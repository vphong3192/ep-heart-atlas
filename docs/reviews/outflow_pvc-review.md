# Rà soát nội dung: PVC đường ra (`content/procedures/outflow_pvc.json`)

Luồng C, 2026-12-20. Bản rà soát trên `main` (commit fcbfe90). Trạng thái nội dung: `draft`, 9 vị trí. Không sửa file nội dung; đề xuất sửa nằm ở cột cuối để luồng B2 áp dụng sau khi anh duyệt.

**Kết luận ngắn:** không có nhận định sai. Toàn bộ số liệu giải phẫu từ Cheung 2019 khớp toàn văn; số liệu từ Atlas khớp chú thích; số liệu từ 8 bài khác khớp abstract PubMed. Các tiêu chí ECG: 8/10 có nguồn độc lập hoặc nguồn gốc rõ; 2 tiêu chí chỉ có Atlas làm nguồn và đang để **[CHƯA KIỂM CHỨNG]** (mục E9, E10). Cần sửa 13 chỗ (đánh dấu **CẦN SỬA** trong bảng): phần lớn là diễn đạt mạnh hơn nguồn hoặc thiếu ngữ cảnh, kèm 2 chỗ nhãn nội bộ lọt vào văn bản hiển thị (O0.5), 1 chỗ thiếu cảnh báo an toàn (O2.6) và 1 vấn đề thuật ngữ "xoang vành" dùng cho cả xoang ĐM chủ lẫn xoang vành (CS).

**Cách làm:** (1) chú thích Atlas của 54 hình được dẫn; (2) toàn văn Cheung 2019 (bản PDF anh gửi); (3) abstract PubMed cho 8 bài còn lại trong `refs` (PMID, tác giả, tạp chí, năm, tập, trang khớp; Yamada 2016 là bài không có số trang, chỉ mã e004202) và 5 bài tìm thêm để đối chiếu ECG (Lin 2008, Liao 2021, Zhao 2022, Clark 2020, Liu 2016). Chưa đọc toàn văn Yamada 2008/2010/2016/2017, Ouyang 2002, Zhang 2016/2019, Benhayon 2017. Cheung 2019 có đính chính (JACC CEP 2019;5(4):535, PMID 31000115); nội dung đính chính không đọc được qua PubMed, chưa kiểm tra. Nhãn: **ĐÚNG**, **CẦN SỬA**, **[CHƯA KIỂM CHỨNG]**.

## Việc anh cần quyết
1. **O0.3 (thuật ngữ):** "xoang vành" đang chỉ cả xoang ĐM chủ (LCC, RCC, NCC) trong bài này lẫn xoang vành (coronary sinus, CS) trong AVNRT và CTI ("lỗ xoang vành"). Fellow dễ nhầm. Đề xuất đổi bài PVC sang "xoang Valsalva vành trái / phải / không vành" (hoặc "xoang ĐM chủ vành trái…"); giữ "xoang vành" riêng cho CS. Đây là thuật ngữ anh đã chốt cho CS nên cần anh chọn.
2. **E9, E10 (ECG):** hai tiêu chí chỉ có Atlas làm nguồn: (a) PVC phân nhánh trái và cơ nhú trùng lặp, QRS rộng và RBBB không điển hình gợi ý cơ nhú; (b) mô tả R đồng pha cho rìa van hai lá của LV summit. Giữ kèm nhãn "theo Atlas" hay tìm tài liệu thứ hai (luồng C làm khi anh yêu cầu).
3. **O-AMC:** tiêu đề vị trí AMC kết luận "VA gọi là từ AMC thường xuất phát từ cơ kế cận ở mỏm lỗ trái". Atlas chỉ nói vùng này trước đây gọi là AMC, còn AMC thật là màn sợi; câu "nguồn nằm ở cơ kế cận" là suy luận hợp lý nhưng chưa có câu nguyên văn. Anh duyệt cách diễn đạt.

## O0. Phần chung
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O0.1 | PVC đường ra có trục dưới (R dương ở II, III, aVF) | ĐÚNG | Kiến thức chuẩn; Yamada 2008 (PMID 18598894) tuyển chọn "inferior QRS-axis" | Không. |
| O0.2 | RVOT nằm trước và trái gốc ĐM chủ, hai đường ra bắt chéo nhau nên ECG có thể giống nhau | ĐÚNG | Atlas 1-24 (giải phẫu). ECG giống nhau: Ouyang 2002 (PMID 11823089) "QRS morphology similar to RVOT"; Zhang 2016 (PMID 25957038) ĐM phổi "indistinguishable from RVOT" | Không. |
| O0.3 | Dùng "xoang vành" cho xoang ĐM chủ (LCC, RCC, NCC) | **CẦN SỬA** (thuật ngữ) | `content/glossary.md` dòng 29 so với dòng 12 ("lỗ xoang vành" = CS). Atlas dùng "left coronary aortic sinus". | Xem "Việc anh cần quyết" 1. |
| O0.4 | Văn bản nhắc hình nhưng `atlas[]` của vị trí không có: RVOT (3-18, 3-28), LCC–RCC (3-10, 5-29), LV summit (5-2), phân nhánh trái (5-4, 5-15) | **CẦN SỬA** (nhất quán) | So khớp tự động văn bản với `atlas[]` | Thêm các mã hình vào `atlas[]` hoặc bỏ dẫn chiếu. |
| O0.5 | Nhãn nội bộ nằm trong văn bản hiển thị: pitfall xoang phổi có "(Zhang 2016, chỉ đọc abstract)"; `anatomy` bó nhánh trái có "marker 3D đặt ở gốc bó nhánh trái… đại diện cho cả hệ phân nhánh" | **CẦN SỬA** | Rà văn bản | Bỏ "chỉ đọc abstract" (ghi ở tài liệu nội bộ). Câu về marker chuyển sang chú thích giao diện hoặc `docs/`, không để trong nội dung giải phẫu. |

## Bảng tiêu chí ECG (yêu cầu ưu tiên)
Nguồn gốc các tiêu chí: phần lớn là mô tả của Atlas (lập luận vector và ca minh họa), nên đối chiếu thêm với các bài đã công bố.

| # | Tiêu chí ECG trong nội dung | Kết luận | Nguồn đối chiếu | Đề xuất sửa |
|---|---|---|---|---|
| E1 | V2 nằm trước RVOT: vector ra sau từ RVOT cho sóng S ở V1–V2; vector ra trước từ LVOT cho R lớn ở V1–V2 | ĐÚNG (lập luận giải phẫu) | Atlas 3-26, 3-27, 3-28. Chiều hướng nhất quán với Ouyang 2002 (R-wave duration và R/S amplitude index thấp hơn ở RVOT, cao hơn ở cusp) và Liu 2016 (PMID 26549840, chỉ số vùng chuyển tiếp). | Không. Atlas không đưa số liệu; không nên thêm ngưỡng nếu chưa có nguồn. |
| E2 | "Chuyển tiếp ở V3 không phân biệt được RVOT với LVOT" | **CẦN SỬA** (nhẹ) | Atlas 3-26: "V3 transition *may represent* right or left outflow tract origins". Zhao 2022 (PMID 34826636): V3 là chuyển tiếp thường gặp nhất ở cả RVOT sau-vách và RCC. Clark 2020 (PMID 32040211): chuyển tiếp ở V3 hoặc sớm hơn gặp ở cusp nhiều hơn RVOT (73% so với 15%, nhi khoa). | Viết "chuyển tiếp ở V3 có thể gặp ở cả nguồn phải lẫn trái", bỏ "không phân biệt được". |
| E3 | Biên độ R tối đa ở chuyển đạo dưới và tỷ số R ở II/III lớn hơn gợi ý LCC hơn RCC | ĐÚNG | Yamada 2008 (PMID 18598894): biên độ R tối đa ở chuyển đạo dưới lớn hơn (p < 0,05) và tỷ số R II/III lớn hơn (p < 0,01) ở LCC so với RCC | Không. |
| E4 | NCC: tỷ số R II/III nhỏ nhất và tỷ số biên độ nhĩ/thất của điện đồ lớn nhất so với các xoang khác | ĐÚNG | Yamada 2008 (cả hai p < 0,0001) | Chỉ có 1 ca NCC trong loạt (1/44): nên nêu "dựa trên rất ít ca". |
| E5 | RCC / liềm cơ: dạng block nhánh trái, chuyển tiếp quanh V3 | ĐÚNG | Atlas 5-41. Lin 2008 (PMID 18452867): tạo nhịp từ RCC cho dạng block nhánh trái, R nhỏ rộng ở V2, chuyển tiếp thường ở V3 | Có thể thêm Lin 2008 làm nguồn thứ hai. |
| E6 | NCC: bất thường điện thế thất trên điện đồ His và chuyển đạo II/III không cùng chiều gợi ý nguồn cạnh His, kể cả NCC | **CẦN SỬA** (nhẹ) | Atlas 3-7/3-8 là ca minh họa duy nhất ("in this case", "suggestive"). Lin 2008: tạo nhịp ở NCC cho kết quả "atrial capture" (dẫn nhĩ), phù hợp NCC ít là nguồn thất. | Ghi rõ nguồn là một ca minh họa của Atlas. Có thể thêm Lin 2008 cho ý NCC là cấu trúc kề nhĩ. |
| E7 | Dạng W/khía ở V1 kèm chuyển tiếp V3 đột ngột là dấu ECG đặc trưng của VA từ vùng đáy tam giác gian lá (và rìa vách của LV summit: LBBB, chuyển tiếp V3 đột ngột) | ĐÚNG, có nguồn độc lập | Liao 2021 (PMID 32707175; Tung là tác giả cuối): dạng LBBB + chuyển tiếp V3 đột ngột (ATV3) báo hiệu nguồn từ rìa vách của LV summit; 80% được loại bỏ từ vị trí tam giác gian lá dưới chỗ nối trái–phải; 92% số ca được bản đồ đồng thời có nguồn trong thành hoặc thượng tâm mạc; ATV3 chính xác hơn tiêu chí cũ (khía/W ở V1, qrS V1–V3, ngắt mẫu ở V2). | Thêm Liao 2021 vào `refs`. Đổi "dấu đặc trưng" thành "dấu hiệu gợi ý; chuyển tiếp V3 đột ngột chính xác hơn dạng W ở V1". |
| E8 | LV summit cạnh LCC: R ở II nhỏ hơn R ở III; Q ở aVL lớn hơn Q ở aVR | ĐÚNG | Yamada 2010 (PMID 20855374): tỷ số biên độ R III/II và Q aVL/aVR dự đoán chính xác vị trí | Có thể thêm Yamada 2010 vào `cite` của tip này (hiện chỉ dẫn Atlas 5-42). |
| E9 | PVC phân nhánh trái: QRS hẹp (117,4 ms), dạng block nhánh phải; điện thế phân nhánh sớm hơn QRS 32,7 ms; QRS rộng và block nhánh phải không điển hình gợi ý cơ nhú, hai loại trùng lặp đáng kể | Phần Zhang: ĐÚNG. Phần cơ nhú: **[CHƯA KIỂM CHỨNG]** | Zhang 2019 (PMID 30340061): 648/27 ca; QRS 117,4 ± 8,6 ms; 32,7 ± 6,4 ms; phân bố 15/7/2/3. Phần cơ nhú chỉ có Atlas 5-13 (dẫn tài liệu số 57 của Atlas); lượt tìm PubMed của luồng C chưa ra bài phù hợp. | Giữ kèm "theo Atlas" hoặc tìm nguồn: bài về PVC cơ nhú và phân biệt với phân nhánh (cần tìm thêm). |
| E10 | Rìa van hai lá của LV summit: R đồng pha với QRS rộng hơn; rìa vách: LBBB với chuyển tiếp V3 đột ngột | Rìa vách: ĐÚNG (Liao 2021). Rìa van hai lá: **[CHƯA KIỂM CHỨNG]** | Atlas 5-42, 3-28. Không có bài nào trong lượt rà xác nhận R đồng pha cho rìa hai lá. Lin 2008 mô tả tạo nhịp vùng AMC cho dạng qR ở V1: khác vùng và khác phương pháp, không mâu thuẫn trực tiếp. | Giữ kèm "theo Atlas". Nếu muốn tiêu chí ECG cho AMC, cần tìm nguồn riêng. |

## O1. `site_ovt_rvot`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O1.1 | RVOT nằm trước và trái gốc ĐM chủ (LAO: bắt chéo với LVOT) | ĐÚNG | Atlas 1-24, 3-29. Cheung 2019 (toàn văn): RVOT "wraps superiorly, anteriorly, and leftward above the aortic root". | Không. |
| O1.2 | RVOT có sáu đoạn; đoạn vách ở sau–dưới; dưới van phổi là thành tự do bao quanh | ĐÚNG | Atlas 3-26 | Không. |
| O1.3 | Thành tự do sau–bên chỉ cách phía trước RCC một lớp mô sợi mỏng, lỏng | ĐÚNG | Atlas 3-15, 3-16; Cheung 2019: đoạn gần RVOT "abuts the right coronary ASV" | Không. |
| O1.4 | "Vách trước" thực chất là thành tự do mỏng kề LAD; là vị trí hay gặp thủng thất phải và tổn thương LAD | ĐÚNG (mức "một trong những vị trí thường gặp") | Atlas 3-19, 3-20 ("one of the common sites") | "Hay gặp" nên thành "là một trong các vị trí thường gặp". |
| O1.5 | Cả ba xoang phổi được nâng đỡ bởi liềm cơ của phễu dưới van phổi, có thể là nguồn PVC | ĐÚNG | Atlas 3-11, 3-14 | Không. |
| O1.6 | Ở một số người, phần trái nhất của RVOT cách tĩnh mạch liên thất trước và LV summit < 10 mm | ĐÚNG | Cheung 2019 toàn văn: "In some patients… (<10 mm)" | Không. |
| O1.7 | LAD cách van phổi khoảng 2–3 cm ở vị trí vách trước RVOT (báo cáo hai ca) | ĐÚNG | Benhayon 2017 (PMID 27885742): "approximately 2-3 cm under the pulmonic valve"; một ca tắc LAD và một ca ICE + bản đồ 3D | Không. |
| O1.8 | Xoang phổi trái kề nằm sát thân chung ĐM vành trái và LAD | ĐÚNG | Atlas 3-10, 3-18 | Không. |

## O2. `site_ovt_pulmonary_sinus`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O2.1 | Xoang phổi trái kề là xoang sau–dưới nhất, điểm nhìn cho rìa vách của LV summit | ĐÚNG | Atlas 3-10, 5-38 | Không. |
| O2.2 | Thân chung ĐM vành trái xuất hiện ngay xa chỗ nối xoang–ống hoặc tại đó, ra sau gốc ĐM phổi, ngay trước miệng tiểu nhĩ trái; LAD ôm sát xoang | ĐÚNG | Atlas 3-17, 3-18 | Không. |
| O2.3 | Xoang phổi trái và phải cùng lớp cơ áp phía sau nằm sát LCC và chỗ nối LCC–RCC; tam giác gian lá của hai bên phủ lên nhau | ĐÚNG | Cheung 2019 toàn văn; Atlas 3-29, 5-30 | Không. |
| O2.4 | Xoang phổi trái kề là thành trước của hố vành trái | ĐÚNG | Atlas 4-2 | Không. |
| O2.5 | Tip: "VT nguồn từ ĐM phổi có ECG không phân biệt được với RVOT vách; điểm nguồn trung bình 10,8 mm trên van phổi (độ lệch chuẩn 15,1)" | **CẦN SỬA** (nhẹ) | Zhang 2016 (PMID 25957038): 20 bệnh nhân nguồn ĐM phổi, "10,8 ± 15,1 mm above the PV", ECG "indistinguishable from RVOT VT, particularly septal RVOT". Nghiên cứu nói về ĐM phổi trên van, không riêng xoang phổi trái kề. | Ghi "ĐM phổi trên van (không riêng xoang trái kề)". |
| O2.6 | Atlas yêu cầu chụp mạch vành trước khi đốt trong xoang phổi trái kề; nội dung hiện không nêu | **CẦN SỬA** (thiếu an toàn) | Atlas 3-10 ("coronary angiography is necessary"), 3-18 ("strongly recommended") | Thêm vào cạm bẫy: "cần xác định đường đi của thân chung và LAD bằng chụp mạch vành trước khi đốt trong xoang này". Đây là điểm an toàn giải phẫu, không phải kỹ thuật lái catheter. |
| O2.7 | `approach`: tiếp cận từ gốc ĐM phổi hoặc từ phía gốc ĐM chủ (ngược dòng) vì hai tam giác gian lá sát nhau | **CẦN SỬA** (nhẹ) | Atlas 5-30 chỉ cho thấy hai catheter ở gốc ĐM chủ và gốc ĐM phổi xác nhận hai tam giác sát nhau, không nói đường tiếp cận xoang phổi trái kề từ phía ĐM chủ | Viết lại thành nhận định giải phẫu "hai tam giác gian lá sát nhau" hoặc bỏ phần đường tiếp cận. |

## O3. `site_ovt_lcc`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O3.1 | LAO tách tốt xoang phải và trái; thân chung hiện rõ từ LCC | ĐÚNG | Atlas 1-16 | Không. |
| O3.2 | RCC và nửa trước LCC được nâng đỡ trực tiếp bởi liềm cơ; cơ nâng đỡ LCC mỏng, hình mỏ chim, ở rìa ĐM chủ của LV summit | ĐÚNG | Atlas 5-27, 5-2, 5-26 | Không. |
| O3.3 | Lá van trái: phần trước tiếp xúc cơ LVOT, phần sau kề tam giác sợi trái và AMC, nên cơ trong LCC ít hơn RCC | ĐÚNG | Cheung 2019 toàn văn | Không. |
| O3.4 | 604 tim giải phẫu: mô thất kéo dài trên chỗ bám lá van trung bình tối đa 1,5 mm (độ lệch chuẩn 0,5) ở LCC so với 2,8 mm (1,2) ở RCC | ĐÚNG | Cheung 2019 toàn văn ("604 hearts… 2.8 ± 1.2 mm right… 1.5 ± 0.5 mm left", dẫn lại nghiên cứu giải phẫu) | Dữ liệu là của nghiên cứu gốc mà Cheung dẫn; nên ghi "theo Cheung 2019, dẫn nghiên cứu giải phẫu 604 tim". |
| O3.5 | 265 bệnh nhân: 44 ca (16,6%) đốt được trong hoặc dưới xoang; LCC 24 (54,5%), RCC 14 (31,8%), LCC–RCC 5 (11,4%), NCC 1 (2,3%) | ĐÚNG | Yamada 2008 (PMID 18598894): khớp hoàn toàn | Không. |
| O3.6 | Nguồn ở LCC (5 ca): trung bình 12,2 mm (7,3–16,1) dưới lỗ thân chung ĐM vành trái | ĐÚNG | Ouyang 2002 (PMID 11823089): 12,2 ± 3,2 mm (7,3–16,1) | Không. Nên ghi "5 ca" ngay trong tip để người đọc thấy cỡ mẫu nhỏ (đã có). |
| O3.7 | Nguồn trong thành: LCC là điểm nhìn tốt nhất cho đoạn 3; đoạn 4 cách đều các điểm tiếp cận | ĐÚNG | Atlas 5-36 | Không. |

## O4. `site_ovt_rcc`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O4.1 | RCC là xoang trước nhất, chung cơ vách nền với RVOT vách ở dưới chỗ nối thất–ĐM; phía trên chỗ nối, thành sau–bên RVOT phủ lên RCC | ĐÚNG | Atlas 5-41; Cheung 2019 | Không. |
| O4.2 | ICE trục ngắn: catheter ở RCC và RVOT hội tụ, thành sau–bên RVOT kẹp giữa | ĐÚNG | Atlas 3-16 | Không. |
| O4.3 | Bó nhánh phải ghi được ở vị trí dưới RCC; vùng cạnh His nằm gần | ĐÚNG | Atlas 1-13 ("inferior to the right coronary aortic sinus") | Không. |
| O4.4 | Lá van phải tạo chỗ bám trước của ĐM chủ vào LVOT; RCC chứa nhiều cơ hơn LCC | ĐÚNG | Cheung 2019 toàn văn | Không. |
| O4.5 | PVC từ liềm cơ thường block nhánh trái, chuyển tiếp quanh V3 | ĐÚNG | Atlas 5-41; Lin 2008 (xem E5) | Không. |

## O5. `site_ovt_ncc`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O5.1 | NCC được xem là cấu trúc kề nhĩ vì tiếp xúc thành trước–giữa của cả hai nhĩ; điểm nhìn cho vùng cạnh His phía trên vách màng | ĐÚNG | Atlas 4-18, 3-7 | Không. |
| O5.2 | Lá không vành tạo phần chính của vùng AMC; bờ phải thuộc thân sợi trung tâm; vách màng ở đáy tam giác gian lá phải–không vành; bó His xuyên qua phần nhĩ thất của vách màng tới đỉnh vách cơ | ĐÚNG | Cheung 2019 toàn văn | Không. |
| O5.3 | Hiếm khi lá không vành có cơ nâng đỡ; ngoại lệ hiếm là đáy cơ chỗ bám sau–bên của thất phải kéo dài nâng đỡ NCC | ĐÚNG | Cheung 2019 ("Rarely, the noncoronary leaflet… may have myocardial support"); Atlas 3-8, 3-9 | Không. |
| O5.4 | NCC chỉ 1/44 ca trong loạt 265 (2,3%) | ĐÚNG | Yamada 2008 | Không. |
| O5.5 | Nguy cơ cạnh His: nút nhĩ thất ở sau–dưới bó His (khu vực nguy hiểm nhất); block nhánh phải ở khu vực kề bó His | ĐÚNG | Atlas 2-25 ("Section 4… most dangerous"; "Section 3 carries the risk of right bundle branch block") | Không. |
| O5.6 | Tiêu chí ECG cạnh His (II/III không cùng chiều, điện thế thất bất thường trên điện đồ His) | **CẦN SỬA** (nhẹ) | Xem E6 | Xem E6. |

## O6. `site_ovt_lcc_rcc_commissure`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O6.1 | Trong ba tam giác gian lá, chỉ tam giác LCC–RCC được cơ lỗ ra thất trái nâng đỡ; là cấu trúc dưới lá van, chỉ phần đáy có cơ | ĐÚNG | Atlas 5-28, 5-27 | Không. |
| O6.2 | Tiêu đề: "…nên nguồn nằm dưới lá van" | **CẦN SỬA** (nhẹ) | Atlas 5-28: cần tiếp cận từ dưới lá van để nhắm vùng này. Cheung 2019: VA ở chỗ nối LCC–RCC "likely originate from tissue at the level of the VAJ, just below the base of the interleaflet triangle". Hai nguồn không nói "nguồn nằm dưới lá van" như một khẳng định chắc. | Đổi thành "nên VA vùng này cần được tiếp cận từ dưới lá van" hoặc "nhiều khả năng nguồn ở mức chỗ nối thất–ĐM, dưới đáy tam giác". |
| O6.3 | Chỗ nối LCC–RCC 5/44 (11,4%) | ĐÚNG | Yamada 2008 | Không. |
| O6.4 | Gọi tên nguồn theo xoang có thể tuỳ ý, phụ thuộc cách bản đồ từ trên hay dưới lá van | ĐÚNG | Cheung 2019 toàn văn ("can be arbitrary… more a function of the mapping approach") | Không. |
| O6.5 | Nguồn trong thành: hoạt hoá rộng, sớm nhất < 30 ms, bằng nhau giữa nội mạc và thượng tâm mạc, điện đồ xa | ĐÚNG | Atlas 5-31 | Không. |
| O6.6 | Tam giác gian lá nằm sát thân chung, LAD và xoang phổi trái kề | ĐÚNG (một phần) | Atlas 3-29, 5-30 (kề xoang phổi); 5-29 (dưới thân chung). Quan hệ với LAD không có ở các hình được dẫn (3-10 nói xoang phổi trái kề, không nói tam giác). | Bỏ "LAD" khỏi câu này hoặc dẫn hình khác. |

## O7. `site_ovt_amc`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O7.1 | Van hai lá và van ĐM chủ nối nhau bằng màn sợi; khi tháo cả hai thấy lỗ liền là lỗ ra thất trái; LV summit phía trên, inferoseptal process phía dưới–vách | ĐÚNG | Atlas 5-21 | Không. |
| O7.2 | Mỏm lỗ trái là góc giữa rìa vách và rìa hai lá của LV summit, tương ứng tam giác sợi trái; vùng này trước đây gọi là AMC; AMC thật là vùng sợi không có liên tục cơ | ĐÚNG | Atlas 5-39 | Không. |
| O7.3 | Vùng AMC được nâng đỡ bởi vùng cơ hình tam giác, là nơi có VA vô căn và VA liên quan sẹo | ĐÚNG | Cheung 2019 toàn văn | Không. |
| O7.4 | Tiêu đề và cạm bẫy: VA "gọi là từ AMC" thường xuất phát từ cơ kế cận ở mỏm lỗ trái, không phải ở chính vùng sợi | **CẦN SỬA** (diễn đạt, anh duyệt) | Suy luận từ Atlas 5-39 + Cheung (AMC được cơ hình tam giác nâng đỡ); không có câu nguyên văn của nguồn khẳng định điều này | Đề xuất: "AMC thật là màn sợi không có cơ tim, nên VA gọi là từ vùng này nhiều khả năng xuất phát từ cơ kế cận (mỏm lỗ trái)". |
| O7.5 | Nguồn trong thành giữa LCC, AMC và thượng tâm mạc hay gặp trong các ca khó đốt | **CẦN SỬA** (nhẹ) | Yamada 2017 (PMID 28500177): trong 22 ca anatomic ablation thành công (trên 39 ca khó đốt), nguồn ở LVOT trong thành 17 ca, "commonly arose from the intramural LVOT among the LCC, AMC and epicardium" | Ghi rõ: "trong nhóm ca khó đốt đã đốt được bằng cách tiếp cận từ phía đối diện (22/39 ca)". |
| O7.6 | ĐM mũ và tĩnh mạch tim lớn nằm gần rìa van hai lá của LV summit | **CẦN SỬA** (nhẹ) | Atlas 5-37 chỉ nêu cần chụp mạch vành xác nhận đường đi ĐM mũ; không nói tĩnh mạch tim lớn. Tĩnh mạch tim lớn ở vùng này có trong Cheung 2019 và Yamada 2010/2016. | Bỏ chỗ dẫn "(Atlas, Hình 5-37)" cho tĩnh mạch tim lớn hoặc dẫn đúng nguồn (Cheung 2019). |

## O8. `site_ovt_lv_summit`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O8.1 | LV summit là điểm cao nhất của thất trái dưới đoạn gần ĐM vành trái | ĐÚNG | Atlas 5-2 | Không. |
| O8.2 | Về thượng tâm mạc, là vùng tam giác: đỉnh ở chỗ chia LAD và ĐM mũ, đáy là cung từ nhánh vách đầu tiên của LAD tới ĐM mũ | ĐÚNG | Cheung 2019 toàn văn; Yamada 2010 (cùng định nghĩa) | Không. |
| O8.3 | Tĩnh mạch tim lớn chia vùng thành phần nền (trong, gần thân chung, có mỡ) và phần đỉnh (ngoài); các nhánh thông đi trên thượng tâm mạc, các tĩnh mạch xuyên vách dẫn lưu cơ trong thành | ĐÚNG | Cheung 2019 toàn văn | Không. |
| O8.4 | Chỉ phần dưới tĩnh mạch tim lớn tiếp cận dễ | ĐÚNG | Yamada 2010 (PMID 20855374): GCV chia vùng thành khu vực dưới tiếp cận được và khu vực trên không tiếp cận; Yamada 2016: B-LV summit khó (thành công 48% so với 100% ở A-LV summit) | Không. |
| O8.5 | Bốn rìa của LV summit và đối ứng | ĐÚNG | Atlas 5-22 | Không. |
| O8.6 | Hố vành trái chứa mỡ dày, ĐM vành trái, TM tim lớn, TM liên thất trước; mỡ ở hố gần bằng thành thất trái | ĐÚNG | Atlas 5-26, 4-2, 4-3 | Không. |
| O8.7 | Tam giác động–tĩnh mạch (LAD gần, ĐM mũ, TM liên thất trước) là vùng "không tiếp cận" chỉ đến được bằng phẫu thuật hoặc thượng tâm mạc | ĐÚNG | Atlas 5-25 | Không. |
| O8.8 | Mô hình sáu đoạn: đoạn 5–6 là LV summit thật, 1–2 ngay dưới LCC, 3–4 trong thành | ĐÚNG | Atlas 5-36 | Không. |
| O8.9 | Bốn điểm nhìn: LCC; dưới lá van; nội mạc phía dưới lá van; thượng tâm mạc qua hệ tĩnh mạch vành | ĐÚNG | Atlas 5-33, 5-34 | Là nội dung đường tiếp cận: giữ ở mức điểm nhìn giải phẫu như hiện tại. |
| O8.10 | Tiêu chí ECG (II/III, aVL/aVR; rìa vách; rìa hai lá) | Xem E8, E10 | | |

## O9. `site_ovt_left_bundle`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| O9.1 | Bó nhánh trái chia dạng cây ở nội mạc thất trái của vách; phân nhánh "trước" hướng lên, "sau" hướng xuống | ĐÚNG | Atlas 5-7 | Không. |
| O9.2 | Bản đồ mật độ cao cho ba vùng hoạt hoá (trên, vách, dưới) với điện thế Purkinje đi trước QRS | ĐÚNG | Atlas 5-8 | Câu "vùng đích rộng vì phân nhánh dạng cây" dựa vào Atlas 5-9, nói về vùng đích đặt lead tạo nhịp hệ dẫn truyền (không phải đốt): nên ghi rõ là suy từ giải phẫu. |
| O9.3 | Mặt vách thất trái không có cơ nhú; cơ nhú là cấu trúc thành tự do | ĐÚNG | Atlas 5-3, 5-4 | Không. |
| O9.4 | Bó nhánh trái tách từ bó His ngay dưới vách màng và sát gốc ĐM chủ | ĐÚNG (một phần) | Atlas 2-24 ("His penetrates central fibrous body before giving rise to LBB"), 5-6 (His ở bờ dưới vách màng); "sát gốc ĐM chủ" không được nêu thẳng ở các hình dẫn. Atlas 1-14: độ dày, độ dài, nguồn gốc bó nhánh trái thay đổi giữa người. | Giữ; thêm 1-14 làm hình dẫn cho ý "thay đổi giữa người". |
| O9.5 | 27/648 (4,2%) PVC phân nhánh trái: 15 trước, 7 sau, 2 giữa, 3 thân chung; QRS 117,4 ms; block nhánh phải; điện thế phân nhánh sớm 32,7 ms | ĐÚNG | Zhang 2019 (PMID 30340061): khớp hoàn toàn | Không. |
| O9.6 | PVC phân nhánh trùng lặp với PVC cơ nhú; QRS rộng và block nhánh phải không điển hình gợi ý cơ nhú | **[CHƯA KIỂM CHỨNG]** (nguồn thứ hai) | Atlas 5-13 | Xem E9. |

## Trích dẫn (`refs`)
Mọi PMID khớp metadata PubMed (tác giả đầu, tạp chí, năm, tập, trang): Cheung 2019, Benhayon 2017, Zhang 2016, Yamada 2008, Ouyang 2002, Yamada 2010, Yamada 2016 (e004202), Yamada 2017 (e004959), Zhang 2019. Ghi chú: Cheung 2019 có đính chính (PMID 31000115, chưa đọc được nội dung). Nên thêm vào `refs` nếu anh duyệt: Liao 2021 (E7), Lin 2008 (E5, E6).

## Thuật ngữ
Dùng "tạo nhịp", không dùng "bắt" theo nghĩa capture ("bắt chéo", "bắt nguồn" không phải nghĩa này); số thập phân dùng dấu phẩy. Thuật ngữ còn [CẦN DUYỆT] trong glossary mà bài này dùng: tam giác gian lá, liềm cơ, LV summit, AMC, mỏm lỗ trái, hố vành trái, tam giác động–tĩnh mạch, pace mapping. Xem thêm O0.3.

## Kiểm tra cơ học
JSON hợp lệ; `title` ≤ 100 ký tự (≤ 120); 9 `marker` và 12 `highlight` có trong `docs/mesh-names.md`; mọi mã hình trong `atlas[]` có trong chỉ mục; mọi `cite` có trong `refs`. Ngoại lệ: xem O0.4.

## Tài liệu nội bộ cần cập nhật
`docs/outflow_pvc-chua-kiem-chung.md` ghi "nên đối chiếu tiêu chí ECG (chuyển tiếp V3, tỷ số R II/III, Q aVL/aVR) với tài liệu đã công bố": đã làm trong bảng ECG ở trên (E1–E10).

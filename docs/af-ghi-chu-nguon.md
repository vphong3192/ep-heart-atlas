# Rung nhĩ (`af`): ghi chú nguồn cho luồng C và chủ dự án

Luồng B3, 2026-12-20. Nội dung ở `content/procedures/af.json` (status `draft`). Mục tiêu app là hiểu giải phẫu, nên không có thông số năng lượng, sheath, curve catheter.

## Đã đọc đến đâu
| Nguồn | Mức đã đọc | Dùng cho |
|---|---|---|
| Tzeis 2024, đồng thuận EHRA/HRS/APHRS/LAHRS (PMID 38587017, PMC11000153) | toàn văn: mục 3 (giải phẫu), 8.1.1, 8.2.2, 8.2.5, 11.3.1 | khung chung, bề dày thành, bao cơ, nối thượng tâm mạc, bó vách–phổi, đám rối hạch, thần kinh hoành, thực quản, các số liệu POTTER-AF, STAR-AF II, CAPLA |
| Chú thích Atlas (Hình 2-9, 2-10, 2-13, 2-14, 4-1, 4-4, 4-5, 4-9 đến 4-12, 4-16, 4-17) | chú thích nguyên văn trong `atlas-index.json` | giải phẫu gờ nhĩ trái, tĩnh mạch Marshall, bó vách–phổi, thần kinh hoành phải |
| Sánchez-Quintana 2005 thực quản (16129790); thần kinh hoành (15817092) | abstract PubMed | khoảng cách thực quản–nhĩ trái, độ dày thành sau, khoảng cách thần kinh hoành tới SVC và RSPV |
| Lemola 2004 (15569839) | abstract | số đo CT thực quản–nhĩ trái |
| Ho 1999 (10571372), Becker 2004 (15250867), Beinart 2011 (21615817), Kaseno 2008 (18489943), Cismaru 2015 (26227785), Randhawa 2016 (27318127), West 2008 (18180018) | abstract | bao cơ, eo van hai lá, độ dày thành theo vùng, biến thể TM phổi, khoảng cách, ĐM mũ |

## Cần luồng C xem
- Các số liệu lấy từ abstract (bảng trên) chưa đối chiếu toàn văn.
- Hai số liệu trong Tzeis 2024 mục 3.10 và 3.7 thực ra Tzeis trích từ bài khác: thực quản dịch ngang từ 2 cm trở lên ở 67% bệnh nhân; đám rối hạch bị triệt đốt ngẫu nhiên ở 20–50% bệnh nhân PVI antrum rộng. Tôi chỉ dẫn Tzeis; nếu C muốn dẫn nguồn gốc cần mở tài liệu 235 và 214–215 của Tzeis.
- Hai bài về độ dày thành cho kết quả khác nhau về chiều dày thành sau theo độ cao (Sánchez-Quintana 2005 trên xác: mỏng nhất ở phần cao; Tan 2012 Chin Med J, PMID 22340458: dày dần từ trên xuống theo một số mặt phẳng). Nội dung chỉ nêu Sánchez-Quintana kèm nhãn "trên xác" và dùng mức "khoảng 2 mm" của Tzeis cho chung; Tan 2012 không dùng.
- Tỷ lệ thân chung TM phổi trái rất khác nhau tùy định nghĩa (8% với thân từ 1,5 cm, Kaseno 2008; 44% với "common left ostium", PMID 38890232). Nội dung chỉ dẫn Kaseno kèm định nghĩa.
- Các câu "đường trần/thành sau/eo van hai lá không đạt block có thể thành chất nền nhịp nhanh nhĩ trái" lấy từ Tzeis mục 8.2.2.

## Câu hỏi cho chủ dự án
1. Trường `danger` của `af` thêm `lcx` (ĐM mũ) bên cạnh thực quản và thần kinh hoành, vì eo van hai lá nằm sát ĐM mũ. Đồng ý không?
2. Góc nhìn mặc định từ phía sau (azimuth 180°) thay vì RAO/LAO: PV, trần, thành sau nằm ở mặt sau nhĩ trái. Đồng ý không?
3. Các thuật ngữ mới trong `content/glossary.md` (bao cơ, gờ nhĩ trái, bó vách–phổi, đệm mỡ, carina, antrum…) đều đang [CẦN DUYỆT].

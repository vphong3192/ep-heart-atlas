# Rà soát nội dung: cuồng nhĩ phụ thuộc CTI (`content/procedures/cti_flutter.json`)

Luồng C, 2026-12-20. Bản rà soát trên `main` (commit fcbfe90). Trạng thái nội dung: `draft`. Không sửa file nội dung; đề xuất sửa nằm ở cột cuối để luồng B áp dụng sau khi anh duyệt.

**Kết luận ngắn:** không có nhận định sai. Số liệu và trích dẫn khớp nguồn. Có 1 chỗ cần sửa vì dễ đọc nhầm (C8: "hơn hai phần ba" là của toàn bộ 61 ca, không phải của riêng ca CTI) và vài chỗ diễn đạt nên chỉnh (C5, C7, C12). Mục này ít nội dung nhất trong ba thủ thuật, một vị trí duy nhất.

**Cách làm:** (1) chú thích Atlas cho 5 hình được dẫn (2-15, 2-16, 2-17, 2-18, 2-36); (2) abstract PubMed cho 4 bài trong `refs` (PMID, DOI, tác giả, tạp chí, năm, tập, trang đều khớp); chưa đọc toàn văn các bài này. Nhãn: **ĐÚNG**, **CẦN SỬA**, **[CHƯA KIỂM CHỨNG]**.

## Việc anh cần quyết
1. **C12:** tip về điện thế tách đôi và vị trí chấm dứt cuồng nhĩ là kiến thức điện đồ, không phải giải phẫu. Giữ hay bỏ theo định hướng "hiểu giải phẫu".
2. Thêm tên hướng vòng vào (ngược chiều kim đồng hồ ở cuồng nhĩ điển hình thường gặp) vào tổng quan hay không: Atlas 2-15 dùng "common typical (counterclockwise)". Hiện JSON không nêu hướng; không phải lỗi.

## Bảng nhận định

### Tổng quan (`overview`)
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| C1 | Cuồng nhĩ điển hình là vòng vào lớn ở nhĩ phải, giới hạn bởi vòng van ba lá, mào tận và miệng các tĩnh mạch chủ | ĐÚNG | Saoudi 2001 (PMID 11469446): vòng vào lớn ở nhĩ phải "bounded by the tricuspid valve, terminal crest, and caval vein orifices" | Thêm `cite` Saoudi 2001 (hiện liệt kê trong `refs` nhưng không được dẫn). |
| C2 | Eo CTI là đoạn bắt buộc của vòng vào; block qua eo làm chấm dứt cuồng nhĩ | ĐÚNG | Cosio 1993 (PMID 8447269): eo "essential to close the circuit", ngắt cuồng nhĩ ở cả 9 bệnh nhân do block hoạt hoá. Atlas 2-15. | Thêm `cite` Cosio 1993. |
| C3 | Eo có hình thái rất thay đổi và nằm sát động mạch vành phải | ĐÚNG | Atlas 2-16, 2-18 | Không. |

### Vị trí `site_flutter_cti`
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| C4 | Eo nằm giữa vòng van ba lá và tĩnh mạch chủ dưới; hình thái thay đổi: có nơi phẳng, có nơi túi và bè cơ nổi | ĐÚNG | Atlas 2-16 | Không. |
| C5 | Phần trong (gần lỗ xoang vành) thường nhiều túi hơn, phần ngoài nhiều gờ và bè hơn | ĐÚNG | Atlas 2-16 ("tends to have more pouches"; "may have more ridges") | Nguồn dùng "thường có / có thể": nên viết "thường nhiều túi hơn / có thể nhiều gờ và bè hơn". |
| C6 | Van Eustachian cao tạo điểm tựa làm giảm tiếp xúc mô khi kéo catheter lùi từ vòng van ba lá | ĐÚNG | Atlas 2-17, 2-18 ("limited by the top of the fulcrum") | Là mô tả kỹ thuật; có thể giữ vì gắn với giải phẫu van Eustachian. |
| C7 | Động mạch vành phải nằm sát eo; mỡ thượng tâm mạc và dòng máu là rào bảo vệ; tổn thương và nhồi máu đã được báo cáo | ĐÚNG | Atlas 2-18 ("fortuitous barriers") | "Rào bảo vệ" nên kèm "không chắc chắn": Atlas dùng "fortuitous" (tình cờ, không đảm bảo). |
| C8 | Tổng quan hệ thống 61 ca tổn thương mạch vành do đốt: cuồng nhĩ phụ thuộc CTI chiếm 19,3% số ca và RCA là vị trí tổn thương ở hơn hai phần ba số ca; đây là số ca báo cáo, không phải tỷ lệ biến chứng | **CẦN SỬA** (diễn đạt) | Pothineni 2019 (PMID 30288838): 61 ca; đường phụ sau vách 35,6%, cuồng nhĩ CTI 19,3%; "RCA was the site of injury in over two-thirds of all reported cases". Hai phần ba áp dụng cho *toàn bộ* 61 ca (mọi loại thủ thuật), không riêng ca CTI. | Viết rõ: "RCA là vị trí tổn thương ở hơn hai phần ba trong toàn bộ 61 ca (mọi loại thủ thuật)". Giữ câu cảnh báo "không phải tỷ lệ biến chứng". |
| C9 | Dấu hiệu sớm gợi ý liên quan RCA: chậm dẫn nhĩ thất khi tạo nhịp xoang vành, mô tả trong một ca; các ca trước đều phát hiện sau đốt qua ST chênh lên thành dưới | ĐÚNG | Caldwell 2010 (PMID 20345628): báo cáo ca; "only four cases of arterial injury… all detected postablation by inferior ST elevation"; chậm dẫn nhĩ thất khi tạo nhịp xoang vành là "possible early sign" | Giữ nguyên mức "gợi ý"; không nâng thành tiêu chí. |
| C10 | Van Eustachian nổi rõ có thể làm vướng hoặc quấn catheter | ĐÚNG | Atlas 2-36 ("entrapment, entanglement") | Không. |
| C11 | Mạng Chiari (van Eustachian có lỗ) di động, có thể giống huyết khối di động trên ICE; theo dõi ngược về chỗ nối tĩnh mạch chủ dưới–nhĩ phải để phân biệt | ĐÚNG | Atlas 2-36 | Không. |

### Tip và đường vào
| # | Nhận định | Kết luận | Nguồn | Đề xuất sửa |
|---|---|---|---|---|
| C12 | Cuồng nhĩ thường chấm dứt khi tạo block eo, "giữa hoạt hoá thành bên thấp nhĩ phải và xoang vành gần"; điện thế tách đôi xuất hiện trước khi chấm dứt | ĐÚNG (diễn đạt khó hiểu) | Atlas 2-15 ("Termination of flutter is observed between low lateral right atrial activation and the proximal coronary sinus with the creation of isthmus block"; "splitting of local potentials… prior to termination") | Câu tiếng Việt khó hiểu: nên viết "cuồng nhĩ chấm dứt khi block eo hình thành, ở thời điểm giữa hoạt hoá thành bên thấp nhĩ phải và xoang vành gần". Đây là kiến thức điện đồ; cân nhắc bỏ. |
| C13 | Dùng ICE để thấy độ cao van Eustachian và độ gồ ghề nội mạc vì tia X khó đánh giá | ĐÚNG | Atlas 2-16 | Không. |
| C14 | `approach`: đường đốt đi từ vòng van ba lá về phía tĩnh mạch chủ dưới | ĐÚNG | Atlas 2-17, 2-18 | Không. |

## Trích dẫn (`refs`)
Cả 4 bài đối chiếu PubMed: PMID, DOI, tác giả đầu, tạp chí, năm, tập và trang đều khớp. Saoudi 2001 và Cosio 1993 chưa được dẫn trong câu nào (xem C1, C2).

## Thuật ngữ
Đúng theo `content/glossary.md`. Từ còn [CẦN DUYỆT] mà bài này dùng: mạng Chiari, catheter gập vòng (prolapse).

## Kiểm tra cơ học
JSON hợp lệ; `title` 101 ký tự (≤ 120); `marker` và `highlight` có trong `docs/mesh-names.md`; mọi mã hình trong `atlas[]` có trong chỉ mục; mọi `cite` có trong `refs`. Trong văn bản, "bắt buộc" không phải nghĩa capture.

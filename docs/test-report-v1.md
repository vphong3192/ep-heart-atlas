# Kiểm thử tổng thể v1 (luồng D, 2026-12-20)

**Kết quả: 182/182 mục đạt** trên máy tính 1440×900 và điện thoại 390×844 (cảm ứng), cả 5 thủ thuật, 25 vị trí. Console không có lỗi hay cảnh báo của app.

## Cách chạy
- Môi trường: `main` (sau PR #14) gộp cục bộ với nhánh PR #15 (`ap`, B4) và PR #16 (`af`, B3), `manifest.json` gồm cả 5 mã, mô hình `models/heart.glb` của E, `?preview=1`. Các nhánh B chưa merge nên bản gộp chỉ dùng để thử, không commit.
- Lệnh: `node tests/e2e-all.mjs http://localhost:8765 <thư-mục-ảnh> <báo-cáo.md>` (đọc `content/procedures/manifest.json`, chạy mọi thủ thuật và mọi vị trí).
- Mỗi thủ thuật: tiêu đề panel, đủ marker theo `sites[]`, camera đổi về góc mặc định, mặt cắt mặc định (nếu nội dung có).
- Mỗi vị trí: tiêu đề, marker đỏ có viền trắng, marker nằm trong khung hình và **không bị mesh đặc nào che** (tia từ camera), đủ số hình Atlas + hình ngoài Atlas, ảnh tải được và có dòng nguồn, mặt cắt (nếu có).
- Ảnh tổng hợp: `docs/screenshots/v1/tong-hop-pc.jpg`, `docs/screenshots/v1/tong-hop-mb.jpg` (mỗi ô là một thủ thuật hoặc một vị trí, theo thứ tự af, ap, avnrt, cti_flutter, outflow_pvc).

## Sửa trong đợt này
- Hình ngoài Atlas (`sites[].extra_figures`, yêu cầu của B4): hiển thị nguyên vẹn sau hình Atlas; `title_original` + `caption_original` như chú thích gốc, `note_vi` thành đoạn riêng, `credit` là dòng nguồn (đường link https tách thành liên kết). Chỉ nhận đường dẫn tương đối trong repo; thiếu `credit` thì không hiện hình. Ảnh: `docs/screenshots/v1/pc-ap-sau-vach-phai-hinh-ngoai-atlas.png`.
- AF nhìn từ sau trên điện thoại (B3 báo): thực quản và thần kinh hoành khi chắn tim mờ hẳn (`THEME.dim.opacity`), nhãn thực quản đặt trên nhĩ trái thay vì đè lên; nhãn không còn chồng nhau (nhãn nào chồng nhãn đã đặt hoặc chồng marker đỏ thì tạm ẩn). Ảnh: `docs/screenshots/v1/mb-af-nhin-tu-sau.png`, `mb-af-thanh-sau.png`.
- Vị trí đang chọn luôn thấy được: nếu cấu trúc được làm nổi che marker (vd. thành nhĩ trái khi marker ở mặt trong), cấu trúc đó cũng mờ xuống ≥ 0,55.

## Nhận xét khi xem ảnh (không phải lỗi chặn)
- Máy tính: chú giải 3D mở sẵn vẫn che góc dưới phải của tim ở một số góc (việc của F, đã ghi STATUS).
- `outflow_pvc` dùng mặt cắt trục ngắn: tim nằm hơi thấp trong khung, phần mỏm ra ngoài khung; đọc được vùng đường ra.
- Vị trí nhĩ phải (mở cửa, nhìn từ bên phải) với `ap`: tim lệch trái khung nhưng vị trí đỏ ở giữa.
- Khi mở thẳng `?procedure=…&site=…` trên điện thoại, camera bay lại sau khi bảng nội dung đổi nấc (~1 s); kiểm thử chờ đủ thời gian này.

## Bảng kết quả
| Thiết bị | Thủ thuật | Mục | Kết quả | Ghi chú |
|---|---|---|---|---|
| Máy tính | - | mô hình GLB nạp | đạt |  |
| Máy tính | avnrt | chọn thủ thuật: tiêu đề, 2 marker | đạt | 2 marker |
| Máy tính | avnrt | camera về góc mặc định | đạt | dời 28.4 cm |
| Máy tính | avnrt | mặt cắt mặc định ("four-chamber") | đạt | four-chamber |
| Máy tính | avnrt | site_avnrt_slow: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | avnrt | site_avnrt_slow: marker trong khung hình, không bị che | đạt |  |
| Máy tính | avnrt | site_avnrt_slow: 8 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 8 hình |
| Máy tính | avnrt | site_avnrt_left_slow: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | avnrt | site_avnrt_left_slow: marker trong khung hình, không bị che | đạt |  |
| Máy tính | avnrt | site_avnrt_left_slow: 3 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 3 hình |
| Máy tính | cti_flutter | chọn thủ thuật: tiêu đề, 1 marker | đạt | 1 marker |
| Máy tính | cti_flutter | camera về góc mặc định | đạt | dời 8.3 cm |
| Máy tính | cti_flutter | mặt cắt mặc định ("cti") | đạt | cti |
| Máy tính | cti_flutter | site_flutter_cti: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | cti_flutter | site_flutter_cti: marker trong khung hình, không bị che | đạt |  |
| Máy tính | cti_flutter | site_flutter_cti: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Máy tính | af | chọn thủ thuật: tiêu đề, 8 marker | đạt | 8 marker |
| Máy tính | af | camera về góc mặc định | đạt | dời 73.5 cm |
| Máy tính | af | site_af_lspv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_lspv_antrum: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_lspv_antrum: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Máy tính | af | site_af_lipv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_lipv_antrum: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_lipv_antrum: 2 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 2 hình |
| Máy tính | af | site_af_rspv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_rspv_antrum: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_rspv_antrum: 4 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 4 hình |
| Máy tính | af | site_af_ripv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_ripv_antrum: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_ripv_antrum: 1 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 1 hình |
| Máy tính | af | site_af_roof: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_roof: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_roof: 2 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 2 hình |
| Máy tính | af | site_af_posterior_wall: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_posterior_wall: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_posterior_wall: 3 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 3 hình |
| Máy tính | af | site_af_floor: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_floor: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_floor: 1 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 1 hình |
| Máy tính | af | site_af_mitral_isthmus: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | af | site_af_mitral_isthmus: marker trong khung hình, không bị che | đạt |  |
| Máy tính | af | site_af_mitral_isthmus: 4 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 4 hình |
| Máy tính | ap | chọn thủ thuật: tiêu đề, 5 marker | đạt | 5 marker |
| Máy tính | ap | camera về góc mặc định | đạt | dời 63.7 cm |
| Máy tính | ap | mặt cắt mặc định ("four-chamber") | đạt | four-chamber |
| Máy tính | ap | site_ap_left_free_wall: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | ap | site_ap_left_free_wall: marker trong khung hình, không bị che | đạt |  |
| Máy tính | ap | site_ap_left_free_wall: 7 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 7 hình |
| Máy tính | ap | site_ap_left_posteroseptal: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | ap | site_ap_left_posteroseptal: marker trong khung hình, không bị che | đạt |  |
| Máy tính | ap | site_ap_left_posteroseptal: 6 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 6 hình |
| Máy tính | ap | site_ap_right_posteroseptal: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | ap | site_ap_right_posteroseptal: marker trong khung hình, không bị che | đạt |  |
| Máy tính | ap | site_ap_right_posteroseptal: 6 hình Atlas + 1 hình khác tải được, có dòng nguồn | đạt | 7 hình |
| Máy tính | ap | site_ap_right_free_wall: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | ap | site_ap_right_free_wall: marker trong khung hình, không bị che | đạt |  |
| Máy tính | ap | site_ap_right_free_wall: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Máy tính | ap | site_ap_midseptal: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | ap | site_ap_midseptal: marker trong khung hình, không bị che | đạt |  |
| Máy tính | ap | site_ap_midseptal: 7 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 7 hình |
| Máy tính | outflow_pvc | chọn thủ thuật: tiêu đề, 9 marker | đạt | 9 marker |
| Máy tính | outflow_pvc | camera về góc mặc định | đạt | dời 64.3 cm |
| Máy tính | outflow_pvc | mặt cắt mặc định ("short-axis") | đạt | short-axis |
| Máy tính | outflow_pvc | site_ovt_rvot: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_rvot: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_rvot: 12 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 12 hình |
| Máy tính | outflow_pvc | site_ovt_pulmonary_sinus: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_pulmonary_sinus: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_pulmonary_sinus: 9 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 9 hình |
| Máy tính | outflow_pvc | site_ovt_lcc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_lcc: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_lcc: 8 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 8 hình |
| Máy tính | outflow_pvc | site_ovt_rcc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_rcc: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_rcc: 6 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 6 hình |
| Máy tính | outflow_pvc | site_ovt_ncc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_ncc: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_ncc: 6 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 6 hình |
| Máy tính | outflow_pvc | site_ovt_lcc_rcc_commissure: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_lcc_rcc_commissure: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_lcc_rcc_commissure: 8 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 8 hình |
| Máy tính | outflow_pvc | site_ovt_amc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_amc: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_amc: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Máy tính | outflow_pvc | site_ovt_lv_summit: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_lv_summit: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_lv_summit: 12 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 12 hình |
| Máy tính | outflow_pvc | site_ovt_left_bundle: tiêu đề + marker đỏ viền trắng | đạt |  |
| Máy tính | outflow_pvc | site_ovt_left_bundle: marker trong khung hình, không bị che | đạt |  |
| Máy tính | outflow_pvc | site_ovt_left_bundle: 11 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 11 hình |
| Máy tính | - | console không lỗi/cảnh báo của app | đạt |  |
| Điện thoại | - | mô hình GLB nạp | đạt |  |
| Điện thoại | avnrt | chọn thủ thuật: tiêu đề, 2 marker | đạt | 2 marker |
| Điện thoại | avnrt | camera về góc mặc định | đạt | dời 65.9 cm |
| Điện thoại | avnrt | mặt cắt mặc định ("four-chamber") | đạt | four-chamber |
| Điện thoại | avnrt | site_avnrt_slow: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | avnrt | site_avnrt_slow: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | avnrt | site_avnrt_slow: 8 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 8 hình |
| Điện thoại | avnrt | site_avnrt_left_slow: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | avnrt | site_avnrt_left_slow: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | avnrt | site_avnrt_left_slow: 3 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 3 hình |
| Điện thoại | cti_flutter | chọn thủ thuật: tiêu đề, 1 marker | đạt | 1 marker |
| Điện thoại | cti_flutter | camera về góc mặc định | đạt | dời 27.6 cm |
| Điện thoại | cti_flutter | mặt cắt mặc định ("cti") | đạt | cti |
| Điện thoại | cti_flutter | site_flutter_cti: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | cti_flutter | site_flutter_cti: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | cti_flutter | site_flutter_cti: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Điện thoại | af | chọn thủ thuật: tiêu đề, 8 marker | đạt | 8 marker |
| Điện thoại | af | camera về góc mặc định | đạt | dời 206.2 cm |
| Điện thoại | af | site_af_lspv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_lspv_antrum: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_lspv_antrum: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Điện thoại | af | site_af_lipv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_lipv_antrum: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_lipv_antrum: 2 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 2 hình |
| Điện thoại | af | site_af_rspv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_rspv_antrum: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_rspv_antrum: 4 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 4 hình |
| Điện thoại | af | site_af_ripv_antrum: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_ripv_antrum: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_ripv_antrum: 1 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 1 hình |
| Điện thoại | af | site_af_roof: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_roof: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_roof: 2 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 2 hình |
| Điện thoại | af | site_af_posterior_wall: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_posterior_wall: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_posterior_wall: 3 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 3 hình |
| Điện thoại | af | site_af_floor: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_floor: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_floor: 1 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 1 hình |
| Điện thoại | af | site_af_mitral_isthmus: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | af | site_af_mitral_isthmus: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | af | site_af_mitral_isthmus: 4 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 4 hình |
| Điện thoại | ap | chọn thủ thuật: tiêu đề, 5 marker | đạt | 5 marker |
| Điện thoại | ap | camera về góc mặc định | đạt | dời 179.9 cm |
| Điện thoại | ap | mặt cắt mặc định ("four-chamber") | đạt | four-chamber |
| Điện thoại | ap | site_ap_left_free_wall: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | ap | site_ap_left_free_wall: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | ap | site_ap_left_free_wall: 7 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 7 hình |
| Điện thoại | ap | site_ap_left_posteroseptal: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | ap | site_ap_left_posteroseptal: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | ap | site_ap_left_posteroseptal: 6 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 6 hình |
| Điện thoại | ap | site_ap_right_posteroseptal: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | ap | site_ap_right_posteroseptal: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | ap | site_ap_right_posteroseptal: 6 hình Atlas + 1 hình khác tải được, có dòng nguồn | đạt | 7 hình |
| Điện thoại | ap | site_ap_right_free_wall: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | ap | site_ap_right_free_wall: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | ap | site_ap_right_free_wall: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Điện thoại | ap | site_ap_midseptal: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | ap | site_ap_midseptal: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | ap | site_ap_midseptal: 7 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 7 hình |
| Điện thoại | outflow_pvc | chọn thủ thuật: tiêu đề, 9 marker | đạt | 9 marker |
| Điện thoại | outflow_pvc | camera về góc mặc định | đạt | dời 176.0 cm |
| Điện thoại | outflow_pvc | mặt cắt mặc định ("short-axis") | đạt | short-axis |
| Điện thoại | outflow_pvc | site_ovt_rvot: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_rvot: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_rvot: 12 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 12 hình |
| Điện thoại | outflow_pvc | site_ovt_pulmonary_sinus: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_pulmonary_sinus: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_pulmonary_sinus: 9 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 9 hình |
| Điện thoại | outflow_pvc | site_ovt_lcc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_lcc: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_lcc: 8 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 8 hình |
| Điện thoại | outflow_pvc | site_ovt_rcc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_rcc: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_rcc: 6 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 6 hình |
| Điện thoại | outflow_pvc | site_ovt_ncc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_ncc: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_ncc: 6 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 6 hình |
| Điện thoại | outflow_pvc | site_ovt_lcc_rcc_commissure: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_lcc_rcc_commissure: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_lcc_rcc_commissure: 8 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 8 hình |
| Điện thoại | outflow_pvc | site_ovt_amc: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_amc: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_amc: 5 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 5 hình |
| Điện thoại | outflow_pvc | site_ovt_lv_summit: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_lv_summit: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_lv_summit: 12 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 12 hình |
| Điện thoại | outflow_pvc | site_ovt_left_bundle: tiêu đề + marker đỏ viền trắng | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_left_bundle: marker trong khung hình, không bị che | đạt |  |
| Điện thoại | outflow_pvc | site_ovt_left_bundle: 11 hình Atlas + 0 hình khác tải được, có dòng nguồn | đạt | 11 hình |
| Điện thoại | - | console không lỗi/cảnh báo của app | đạt |  |

## Chạy lại trên main (2026-12-20, sau PR #22, commit 7ac2d43)
- Môi trường: `main` nguyên bản (không gộp nhánh thử), `manifest.json` gồm cả 5 mã, `models/heart.glb`, server tĩnh `python3 -m http.server 8765`.
- `node tests/e2e-all.mjs`: **188/188 đạt** (182 mục của bản v1 + 6 mục do `ap` thêm vị trí và hình ngoài Atlas khi gộp vào `main`), máy tính 1440×900 và điện thoại 390×844, cả 5 thủ thuật, mọi vị trí. Không mục nào hỏng.
- `node tests/smoke.mjs`: 50/50 (GLB); `MODEL=proc node tests/smoke.mjs`: 50/50 (tim tạm).
- Mở `index.html?splash=0` không có `?preview=1`: cả 5 thủ thuật hiện trong danh sách (máy tính và điện thoại). Console điện thoại sạch; trên máy tính chỉ có thông báo hiệu năng của trình điều khiển WebGL phần mềm (`GPU stall due to ReadPixels`) khi chạy headless, không phải lỗi của app.
- Server tĩnh không ghi 404 nào trong lượt chạy.

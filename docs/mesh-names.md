# Tên mesh và marker

Sinh tự động bằng `node tests/gen-mesh-names.mjs` từ `models/heart.glb` (luồng E, chủ dự án duyệt 2026-12-20) và tim tạm `js/heart-proc.js` (luồng D). Luồng B dùng danh sách này cho `highlight`, `danger` và `sites[].marker`. Tên mới: E thêm vào GLB, D thêm vào tim tạm rồi chạy lại script (snake_case, tiếng Anh, mục 7 của project).

- **Đặc/kín** (`capped`): tham gia tô đặc mặt cắt; mesh phải kín (watertight). Mảnh hở (mốc, vòng van, lá van, vách) không tô đặc: trong GLB đặt `extras: {"capped": false}`.
- **Cửa**: `ra_free_wall` có `extras.door`; gốc xoay (origin) của mesh tại bản lề đứng ở mép sau của cửa sổ thành tự do.
- Vai trò màu lấy từ `js/theme.js` theo tên (cột "Vai trò").

Tổng 46 mesh, 206122 tam giác (GLB); tim tạm 44 mesh, 75356 tam giác.

## Mesh

| Tên | Tiếng Việt (CẦN DUYỆT) | Vai trò màu | Đặc/kín | Tam giác | Có trong tim tạm |
|---|---|---|---|---|---|
| `right_atrium` | Nhĩ phải (RA) | atrium | có | 20000 | có |
| `ra_free_wall` | Thành tự do nhĩ phải | atrium | có (cửa) | 7998 | có |
| `left_atrium` | Nhĩ trái (LA) | atrium | có | 18000 | có |
| `right_ventricle` | Thất phải (RV) | myocardium | có | 22000 | có |
| `left_ventricle` | Thất trái (LV) | myocardium | có | 30000 | có |
| `laa` | Tiểu nhĩ trái (LAA) | atrium | có | 5998 | có |
| `raa` | Tiểu nhĩ phải (RAA) | atrium | có | 6000 | có |
| `svc` | Tĩnh mạch chủ trên (SVC) | vessel | có | 5000 | có |
| `ivc` | Tĩnh mạch chủ dưới (IVC) | vessel | có | 5000 | có |
| `aortic_root` | Gốc động mạch chủ | vessel | có | 9000 | có |
| `aorta` | Động mạch chủ lên và quai | vessel | có | 12000 | có |
| `rvot` | Đường ra thất phải (RVOT) | myocardium | có | 7998 | có |
| `pulmonary_artery` | Động mạch phổi | vessel | có | 11998 | có |
| `lspv` | TM phổi trái trên (LSPV) | vessel | có | 3000 | có |
| `lipv` | TM phổi trái dưới (LIPV) | vessel | có | 3000 | có |
| `rspv` | TM phổi phải trên (RSPV) | vessel | có | 3000 | có |
| `ripv` | TM phổi phải dưới (RIPV) | vessel | có | 3000 | có |
| `interatrial_septum` | Vách liên nhĩ | septum | không | 1190 | có |
| `fossa_ovalis` | Hố bầu dục | septum | không | 335 | có |
| `koch_triangle` | Tam giác Koch | landmark | không | 139 | có |
| `cti` | Eo tĩnh mạch chủ dưới–van ba lá (CTI) | landmark | không | 527 | có |
| `eustachian_ridge` | Gờ Eustachian | landmark | không | 438 | có |
| `crista_terminalis` | Mào tận (crista terminalis) | landmark | không | 1014 | có |
| `cs_ostium` | Lỗ xoang vành | landmark | không | 576 | có |
| `tricuspid_annulus` | Vòng van ba lá | valve | không | 1280 | có |
| `mitral_annulus` | Vòng van hai lá | valve | không | 1280 | có |
| `pulmonic_annulus` | Vòng van động mạch phổi | valve | không | 1120 | có |
| `aortic_annulus` | Vòng van động mạch chủ | valve | không | 1120 | có |
| `aortic_cusp_right` | Xoang vành phải (RCC) | valve | không | 256 | có |
| `aortic_cusp_left` | Xoang vành trái (LCC) | valve | không | 256 | có |
| `aortic_cusp_non` | Xoang không vành (NCC) | valve | không | 256 | có |
| `aortomitral_continuity` | Vùng liên tục ĐM chủ–van hai lá (AMC) | landmark | không | 246 | có |
| `lv_summit` | LV summit | landmark | không | 441 | có |
| `av_node` | Nút nhĩ thất | danger | không | 360 | có |
| `his_bundle` | Bó His | danger | không | 384 | có |
| `left_bundle_branch` | Bó nhánh trái | landmark | không | 1152 | có |
| `left_main` | Thân chung ĐM vành trái | danger | không | 400 | có |
| `lad` | ĐM liên thất trước (LAD) | danger | không | 2200 | có |
| `lcx` | ĐM mũ (LCx) | danger | không | 2200 | có |
| `rca` | ĐM vành phải (RCA) | danger | không | 2200 | có |
| `cs` | Xoang vành (CS) | vessel | có | 4000 | có |
| `great_cardiac_vein` | Tĩnh mạch tim lớn | vessel | có | 1600 | có |
| `esophagus` | Thực quản | danger | có | 1600 | có |
| `phrenic_nerve` | Thần kinh hoành | danger | không | 2240 | có |
| `mitral_leaflet` | Lá van hai lá | valve | không | 2160 | không |
| `tricuspid_leaflet` | Lá van ba lá | valve | không | 2160 | không |

## Marker vị trí triệt đốt (Object3D rỗng)

Tên dạng `site_<thủ-thuật>_<tên>`. Luồng B chỉ dùng các tên dưới đây trong `sites[].marker`; cần vị trí mới thì ghi yêu cầu vào `docs/STATUS.md` để D/E thêm.

| Marker | Thủ thuật (mã) | Có trong tim tạm |
|---|---|---|
| `site_avnrt_slow` | avnrt | có |
| `site_avnrt_left_slow` | avnrt | có |
| `site_flutter_cti` | cti_flutter | có |
| `site_flutter_cti_tv_end` | cti_flutter | có |
| `site_flutter_cti_ivc_end` | cti_flutter | có |
| `site_af_lspv_antrum` | af | có |
| `site_af_lipv_antrum` | af | có |
| `site_af_rspv_antrum` | af | có |
| `site_af_ripv_antrum` | af | có |
| `site_af_roof` | af | có |
| `site_af_posterior_wall` | af | có |
| `site_af_floor` | af | có |
| `site_af_mitral_isthmus` | af | có |
| `site_ap_left_free_wall` | ap | có |
| `site_ap_left_posteroseptal` | ap | có |
| `site_ap_right_free_wall` | ap | có |
| `site_ap_right_posteroseptal` | ap | có |
| `site_ap_midseptal` | ap | có |
| `site_ap_anteroseptal` | ap | có |
| `site_ovt_rvot` | pvc_rvot | có |
| `site_ovt_lcc` | pvc_aortic_root | có |
| `site_ovt_rcc` | pvc_aortic_root | có |
| `site_ovt_lcc_rcc_commissure` | pvc_aortic_root | có |
| `site_ovt_amc` | pvc_amc | có |
| `site_ovt_lv_summit` | pvc_lv_summit | có |
| `site_ovt_left_bundle` | pvc_left_fascicular | có |
| `site_ovt_ncc` | pvc_aortic_root | có |
| `site_ovt_pulmonary_sinus` | pvc_rvot | có |

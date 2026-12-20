# Tên mesh và marker (tim tạm của luồng D)

Sinh tự động bằng `node tests/gen-mesh-names.mjs` từ `js/heart-proc.js` (nguồn sự thật tên). Luồng B dùng danh sách này cho `highlight` và `sites[].marker`; luồng E đặt đúng các tên này trong `models/heart.glb` (snake_case, tiếng Anh, mục 7 của project).

- **Đặc/kín** (`capped`): tham gia tô đặc mặt cắt; mesh phải kín (watertight). Mảnh hở (mốc, vòng van, lá van, vách) không tô đặc: trong GLB đặt `extras: {"capped": false}`.
- **Cửa**: `ra_free_wall` có `userData.door`; trong GLB cần gốc xoay (origin) tại bản lề đứng ở mép sau của cửa sổ thành tự do.
- Vai trò màu lấy từ `js/theme.js` theo tên (cột "Vai trò").

Tổng 44 mesh, 75356 tam giác (tim tạm).

## Mesh

| Tên | Tiếng Việt (CẦN DUYỆT) | Vai trò màu | Đặc/kín | Tam giác |
|---|---|---|---|---|
| `right_atrium` | Nhĩ phải (RA) | atrium | có | 4828 |
| `ra_free_wall` | Thành tự do nhĩ phải | atrium | có (cửa) | 1516 |
| `left_atrium` | Nhĩ trái (LA) | atrium | có | 8064 |
| `right_ventricle` | Thất phải (RV) | myocardium | có | 8064 |
| `left_ventricle` | Thất trái (LV) | myocardium | có | 8064 |
| `laa` | Tiểu nhĩ trái (LAA) | atrium | có | 2816 |
| `raa` | Tiểu nhĩ phải (RAA) | atrium | có | 2816 |
| `svc` | Tĩnh mạch chủ trên (SVC) | vessel | có | 2952 |
| `ivc` | Tĩnh mạch chủ dưới (IVC) | vessel | có | 2952 |
| `aortic_root` | Gốc động mạch chủ | vessel | có | 1512 |
| `aorta` | Động mạch chủ lên và quai | vessel | có | 4680 |
| `rvot` | Đường ra thất phải (RVOT) | myocardium | có | 1512 |
| `pulmonary_artery` | Động mạch phổi | vessel | có | 5112 |
| `lspv` | TM phổi trái trên (LSPV) | vessel | có | 1080 |
| `lipv` | TM phổi trái dưới (LIPV) | vessel | có | 1080 |
| `rspv` | TM phổi phải trên (RSPV) | vessel | có | 1080 |
| `ripv` | TM phổi phải dưới (RIPV) | vessel | có | 1080 |
| `interatrial_septum` | Vách liên nhĩ | septum | không | 336 |
| `fossa_ovalis` | Hố bầu dục | septum | không | 240 |
| `koch_triangle` | Tam giác Koch | landmark | không | 128 |
| `cti` | Eo tĩnh mạch chủ dưới–van ba lá (CTI) | landmark | không | 160 |
| `eustachian_ridge` | Gờ Eustachian | landmark | không | 132 |
| `crista_terminalis` | Mào tận (crista terminalis) | landmark | không | 144 |
| `cs_ostium` | Lỗ xoang vành | landmark | không | 800 |
| `tricuspid_annulus` | Vòng van ba lá | valve | không | 800 |
| `mitral_annulus` | Vòng van hai lá | valve | không | 800 |
| `pulmonic_annulus` | Vòng van động mạch phổi | valve | không | 800 |
| `aortic_annulus` | Vòng van động mạch chủ | valve | không | 800 |
| `aortic_cusp_right` | Xoang vành phải (RCC) | valve | không | 520 |
| `aortic_cusp_left` | Xoang vành trái (LCC) | valve | không | 520 |
| `aortic_cusp_non` | Xoang không vành (NCC) | valve | không | 520 |
| `aortomitral_continuity` | Vùng liên tục ĐM chủ–van hai lá (AMC) | landmark | không | 520 |
| `lv_summit` | LV summit | landmark | không | 128 |
| `av_node` | Nút nhĩ thất | danger | không | 520 |
| `his_bundle` | Bó His | danger | không | 320 |
| `left_bundle_branch` | Bó nhánh trái | landmark | không | 1152 |
| `left_main` | Thân chung ĐM vành trái | danger | không | 280 |
| `lad` | ĐM liên thất trước (LAD) | danger | không | 1040 |
| `lcx` | ĐM mũ (LCx) | danger | không | 1040 |
| `rca` | ĐM vành phải (RCA) | danger | không | 1160 |
| `cs` | Xoang vành (CS) | vessel | có | 1008 |
| `great_cardiac_vein` | Tĩnh mạch tim lớn | vessel | có | 640 |
| `esophagus` | Thực quản | danger | có | 616 |
| `phrenic_nerve` | Thần kinh hoành | danger | không | 1024 |

## Marker vị trí triệt đốt (Object3D rỗng)

Tên dạng `site_<thủ-thuật>_<tên>`. Luồng B chỉ dùng các tên dưới đây trong `sites[].marker`; cần vị trí mới thì ghi yêu cầu vào `docs/STATUS.md` để D/E thêm.

| Marker | Thủ thuật (mã) |
|---|---|
| `site_avnrt_slow` | avnrt |
| `site_avnrt_left_slow` | avnrt (đường chậm trái; chỉ có trong `models/heart.glb`, luồng E thêm 2026-12-20) |
| `site_flutter_cti` | cti_flutter |
| `site_flutter_cti_tv_end` | cti_flutter |
| `site_flutter_cti_ivc_end` | cti_flutter |
| `site_af_lspv_antrum` | af |
| `site_af_lipv_antrum` | af |
| `site_af_rspv_antrum` | af |
| `site_af_ripv_antrum` | af |
| `site_af_roof` | af |
| `site_af_posterior_wall` | af |
| `site_af_floor` | af |
| `site_af_mitral_isthmus` | af |
| `site_ap_left_free_wall` | ap |
| `site_ap_left_posteroseptal` | ap |
| `site_ap_right_free_wall` | ap |
| `site_ap_right_posteroseptal` | ap |
| `site_ap_midseptal` | ap |
| `site_ap_anteroseptal` | ap |
| `site_ovt_rvot` | outflow_pvc |
| `site_ovt_lcc` | outflow_pvc |
| `site_ovt_rcc` | outflow_pvc |
| `site_ovt_lcc_rcc_commissure` | outflow_pvc |
| `site_ovt_amc` | outflow_pvc |
| `site_ovt_lv_summit` | outflow_pvc |
| `site_ovt_left_bundle` | outflow_pvc |

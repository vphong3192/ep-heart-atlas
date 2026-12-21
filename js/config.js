/* ==========================================================================
   EP HEART ATLAS 3D – cấu hình (luồng D)
   Mã thủ thuật dùng chung với luồng A (atlas-index) và B (content/procedures/<id>.json).
   ========================================================================== */
import * as THREE from 'three';

export const PROCEDURES = [
  { id: 'avnrt', number: 1, name: 'AVNRT', sub: 'Nhịp nhanh vòng vào nút nhĩ thất: triệt đốt đường chậm' },
  { id: 'cti_flutter', number: 2, name: 'Cuồng nhĩ phụ thuộc CTI', sub: 'Eo tĩnh mạch chủ dưới–van ba lá' },
  { id: 'af', number: 3, name: 'Rung nhĩ (AF)', sub: 'Cô lập tĩnh mạch phổi ± đường mái, eo van hai lá, thành sau' },
  { id: 'ap', number: 4, name: 'Đường phụ (AP)', sub: 'Thành tự do trái, sau vách, thành tự do phải' },
  { id: 'pvc_rvot', number: 5, name: 'PVC đường ra thất phải',
    sub: 'RVOT, xoang Valsalva của ĐM phổi' },
  { id: 'pvc_aortic_root', number: 6, name: 'PVC xoang Valsalva ĐM chủ',
    sub: 'LCC, RCC, NCC, tam giác gian lá LCC–RCC' },
  { id: 'pvc_amc', number: 7, name: 'PVC vùng AMC',
    sub: 'Màn sợi ĐM chủ–van hai lá, mỏm lỗ trái' },
  { id: 'pvc_lv_summit', number: 8, name: 'PVC LV summit',
    sub: 'Dưới thân chung ĐM vành trái, tĩnh mạch tim lớn' },
  { id: 'pvc_left_fascicular', number: 9, name: 'PVC phân nhánh trái',
    sub: 'Bó nhánh trái và các phân nhánh, phân biệt với cơ nhú' }
];

/* Thư mục nội dung; ghi đè bằng ?content=<đường dẫn> khi thử (vd. tests/fixtures/procedures) */
export const CONTENT_DIR = 'content/procedures';
export const ATLAS_INDEX = 'atlas/atlas-index.json';
export const STRUCTURES_URL = 'content/structures.json';   /* chú giải cấu trúc, chế độ Tổng quan (luồng B); chỉ nạp khi manifest.json có "structures": true */
export const MODEL_URL = 'models/heart.glb';
/* true: nạp models/heart.glb (mô hình của luồng E, chủ dự án đã duyệt 2026-12-20); thiếu file thì tự dùng tim tạm.
   ?model=proc ép dùng tim tạm, ?model=glb ép thử GLB. */
export const USE_GLB = true;

/* Góc chiếu huỳnh quang: hướng từ tâm tim tới camera (hệ bệnh nhân: x+ trái, y+ trên, z+ trước).
   RAO: ống phát ở phía sau-trái, camera nhìn từ trước-phải bệnh nhân. */
const rad = (d) => d * Math.PI / 180;
export const VIEWS = {
  rao30: { label: 'RAO 30°', dir: new THREE.Vector3(-Math.sin(rad(30)), 0, Math.cos(rad(30))) },
  lao45: { label: 'LAO 45°', dir: new THREE.Vector3(Math.sin(rad(45)), 0, Math.cos(rad(45))) },
  ap:    { label: 'AP',      dir: new THREE.Vector3(0, 0, 1) }
};
export const DEFAULT_VIEW = 'lao45';

/* Mặt cắt dựng sẵn. Với GLB, js/anchors.js tính lại n, p từ mốc giải phẫu của mô hình (vòng van, mỏm, nhĩ);
   giá trị dưới đây chỉnh tay cho tim tạm và là giá trị dự phòng khi thiếu mốc. n: pháp tuyến hướng về PHẦN GIỮ LẠI (camera nhìn từ phía bị cắt bỏ);
   p: điểm trên mặt phẳng; range: biên độ thanh trượt (cm). */
export const CUTS = {
  'four-chamber': { n: new THREE.Vector3(-0.16, -0.78, -0.57).normalize(), p: new THREE.Vector3(-0.55, -0.6, -0.2), range: 7, label: 'Bốn buồng' },
  'short-axis':   { n: new THREE.Vector3(0.505, -0.778, 0.375).normalize(), p: new THREE.Vector3(2.4, -1.9, 0.2), range: 8, label: 'Trục ngắn' },
  'transseptal':  { n: new THREE.Vector3(0.75, 0.0, -0.66).normalize(), p: new THREE.Vector3(-1.7, 0.8, -1.6), range: 7, label: 'Qua vách liên nhĩ' },
  'cti':          { n: new THREE.Vector3(1, 0, 0), p: new THREE.Vector3(-3.1, 0, 0), range: 6, label: 'Dọc qua CTI' },
  /* Ngang qua các xoang Valsalva, nhìn từ trên xuống: thấy trọn ba xoang ĐM chủ, RVOT, xoang ĐM phổi, AMC cùng một mặt phẳng.
     snap: khi chọn một vị trí triệt đốt, mặt phẳng tự dịch để đi qua vị trí đó (marker nằm trên mặt cắt, không lơ lửng, không chìm). */
  'aortic-root':  { n: new THREE.Vector3(0, -0.94, -0.33).normalize(), p: new THREE.Vector3(0, 1.55, 0.4), range: 5, label: 'Ngang gốc ĐM chủ', snap: true }
};

/* Cấu trúc lân cận ngoài tim: ẩn mặc định, chỉ hiện khi thủ thuật đang chọn cần cảnh báo (hoặc người dùng bật ở Lớp) */
export const NEIGHBOURS = ['esophagus', 'phrenic_nerve'];

/* Cấu trúc nguy hiểm được viền đứt nét + gắn nhãn theo thủ thuật đang chọn. Không chọn thủ thuật: không viền, không nhãn.
   Nội dung JSON có trường "danger": [...] thì dùng danh sách đó. [CẦN DUYỆT] chủ dự án. */
export const DANGER_BY_PROC = {
  avnrt:       ['av_node', 'his_bundle'],
  cti_flutter: ['rca'],
  af:          ['esophagus', 'phrenic_nerve'],
  ap:          ['av_node', 'his_bundle', 'lcx', 'rca'],
  pvc_rvot:    ['left_main', 'lad'],
  pvc_aortic_root: ['left_main', 'his_bundle', 'av_node'],
  pvc_amc:     ['lcx'],
  pvc_lv_summit: ['left_main', 'lad', 'lcx'],
  pvc_left_fascicular: ['his_bundle', 'av_node']
};

/* Chế độ làm nổi khi chọn thủ thuật (chủ dự án yêu cầu 2026-12-21): cấu trúc liên quan + vị trí triệt đốt nổi (navy), mọi cấu trúc khác mờ
   (THEME.dim.opacity); FOCUS_DIM_CUT: sàn độ mờ khi đang có mặt cắt để vẫn đọc được mặt cắt (cao hơn thì ít mờ hơn). */
export const FOCUS_DIM_CUT = 0.4;

/* Nhãn ở khung nhìn ban đầu của thủ thuật (chưa chọn vị trí): chú thích cấu trúc đốt/tiếp cận, theo thứ tự ưu tiên
   (điện thoại chỉ hiện vài nhãn đầu). Chọn một vị trí thì nhãn chuyển sang cấu trúc nguy hiểm lân cận. */
export const TARGET_LABELS = {
  avnrt:        ['koch_triangle', 'cs_ostium', 'tricuspid_annulus', 'his_bundle'],
  cti_flutter:  ['cti', 'ivc', 'tricuspid_annulus', 'eustachian_ridge'],
  af:           ['lspv', 'lipv', 'rspv', 'ripv', 'left_atrium', 'laa'],
  ap:           ['mitral_annulus', 'tricuspid_annulus', 'cs_ostium', 'his_bundle'],
  pvc_rvot:     ['rvot', 'pulmonic_annulus', 'aortic_root'],
  pvc_aortic_root: ['aortic_cusp_left', 'aortic_cusp_right', 'aortic_cusp_non', 'aortic_root'],
  pvc_amc:      ['aortomitral_continuity', 'aortic_root', 'mitral_annulus'],
  pvc_lv_summit: ['lv_summit', 'great_cardiac_vein', 'aortic_root'],
  pvc_left_fascicular: ['left_bundle_branch', 'his_bundle']
};

/* Ánh sáng và độ bóng khớp bản mẫu chủ dự án đã duyệt (luồng E, models/preview). Chỉ là cường độ/độ nhám, không có màu:
   màu đèn lấy từ THEME.scene. Nếu luồng F bổ sung THEME.scene.look thì giá trị của F được ưu tiên. */
export const LOOK = {
  hemi: 1.35, key: 1.6, rim: 0.55, keyOffset: [6, 10, 4], rimLift: 8,
  roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.45
};

export const MARKER_SCALE = 36;      /* bán kính marker = theme.site.radius × MARKER_SCALE (cm) */
export const MODEL_SIZE = 16;        /* GLB được chuẩn hóa để cạnh lớn nhất của phần tim ≈ 16 đơn vị */

/* Gợi ý hiển thị khi nội dung không nêu camera/mặt cắt cho vị trí (marker nằm trong buồng tim cần mở cửa nhĩ phải).
   Nội dung JSON (luồng B) luôn được ưu tiên. */
/* Vị trí trong nhĩ phải: mở cửa thành tự do và nhìn từ bên phải bệnh nhân (rõ hơn RAO xuyên thấu).
   target/dir theo bản mẫu của luồng E (models/preview/shots/L4-lai-mo-nhi-phai.png); zoom nhân với khoảng cách vừa khung. */
export const RA_OPEN = { door: true, target: [-2.4, -0.4, -0.3], dir: [-23.6, 2.4, 3.3], zoom: 0.85 };
export const SITE_HINTS = {
  site_avnrt_slow: RA_OPEN,
  site_flutter_cti: RA_OPEN, site_flutter_cti_tv_end: RA_OPEN, site_flutter_cti_ivc_end: RA_OPEN,
  site_ap_right_posteroseptal: RA_OPEN, site_ap_midseptal: RA_OPEN, site_ap_anteroseptal: RA_OPEN
};

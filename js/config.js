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
  { id: 'outflow_pvc', number: 5, name: 'Ngoại tâm thu thất đường ra',
    sub: 'RVOT, gốc động mạch chủ (xoang vành), AMC, LV summit, bó nhánh trái' }
];

/* Thư mục nội dung; ghi đè bằng ?content=<đường dẫn> khi thử (vd. tests/fixtures/procedures) */
export const CONTENT_DIR = 'content/procedures';
export const ATLAS_INDEX = 'atlas/atlas-index.json';
export const MODEL_URL = 'models/heart.glb';
/* Luồng E: đặt true khi models/heart.glb đã được commit. false → dùng tim tạm (không gửi yêu cầu tới file chưa có,
   tránh lỗi 404 trong console). Có thể thử bằng ?model=glb. */
export const USE_GLB = true;      /* luồng E: tim mẫu SDF, anh Phong duyệt 2026-12-20 */

/* Góc chiếu huỳnh quang: hướng từ tâm tim tới camera (hệ bệnh nhân: x+ trái, y+ trên, z+ trước).
   RAO: ống phát ở phía sau-trái, camera nhìn từ trước-phải bệnh nhân. */
const rad = (d) => d * Math.PI / 180;
export const VIEWS = {
  rao30: { label: 'RAO 30°', dir: new THREE.Vector3(-Math.sin(rad(30)), 0, Math.cos(rad(30))) },
  lao45: { label: 'LAO 45°', dir: new THREE.Vector3(Math.sin(rad(45)), 0, Math.cos(rad(45))) },
  ap:    { label: 'AP',      dir: new THREE.Vector3(0, 0, 1) }
};
export const DEFAULT_VIEW = 'lao45';

/* Mặt cắt dựng sẵn. n: pháp tuyến hướng về PHẦN GIỮ LẠI (camera nhìn từ phía bị cắt bỏ);
   p: điểm trên mặt phẳng; range: biên độ thanh trượt (cm). */
export const CUTS = {
  'four-chamber': { n: new THREE.Vector3(-0.16, -0.78, -0.57).normalize(), p: new THREE.Vector3(-0.55, -0.6, -0.2), range: 7, label: 'Bốn buồng' },
  'short-axis':   { n: new THREE.Vector3(0.505, -0.778, 0.375).normalize(), p: new THREE.Vector3(2.4, -1.9, 0.2), range: 8, label: 'Trục ngắn' },
  'transseptal':  { n: new THREE.Vector3(0.75, 0.0, -0.66).normalize(), p: new THREE.Vector3(-1.7, 0.8, -1.6), range: 7, label: 'Qua vách liên nhĩ' },
  'cti':          { n: new THREE.Vector3(1, 0, 0), p: new THREE.Vector3(-3.1, 0, 0), range: 6, label: 'Dọc qua CTI' }
};

export const MARKER_SCALE = 36;      /* bán kính marker = theme.site.radius × MARKER_SCALE (cm) */
export const MODEL_SIZE = 16;        /* GLB được chuẩn hóa để cạnh lớn nhất của phần tim ≈ 16 đơn vị */

/* Gợi ý hiển thị khi nội dung không nêu camera/mặt cắt cho vị trí (marker nằm trong buồng tim cần mở cửa nhĩ phải).
   Nội dung JSON (luồng B) luôn được ưu tiên. */
export const SITE_HINTS = {
  site_avnrt_slow:          { door: true, view: 'rao30', zoom: 0.8 },
  site_flutter_cti:         { door: true, view: 'rao30', zoom: 0.8 },
  site_flutter_cti_tv_end:  { door: true, view: 'rao30', zoom: 0.8 },
  site_flutter_cti_ivc_end: { door: true, view: 'rao30', zoom: 0.8 },
  site_ap_right_posteroseptal: { door: true, view: 'rao30', zoom: 0.8 },
  site_ap_midseptal:        { door: true, view: 'rao30', zoom: 0.8 },
  site_ap_anteroseptal:     { door: true, view: 'rao30', zoom: 0.8 }
};

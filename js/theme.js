/* ==========================================================================
   EP HEART ATLAS 3D – bảng màu vật liệu 3D (luồng F sở hữu; luồng D dùng)
   - ES module, không phụ thuộc Three.js: chỉ trả dữ liệu (số hex, độ mờ, vai trò).
     D tạo vật liệu: new THREE.MeshStandardMaterial({ color: spec.color, opacity: spec.opacity, ... }).
   - GLB để vật liệu trung tính; màu hiển thị do file này gán theo TÊN MESH (mục 7 project).
   - Nguyên tắc (mục 6): tông trung tính, nhạt; cấu trúc liên quan thủ thuật nổi bằng navy;
     ĐỎ CHỈ cho vị trí triệt đốt đang chọn; cấu trúc nguy hiểm có viền/nhãn rõ + chú giải.
   Cách dùng:
     import { THEME, specFor, roleOf, DANGER_LABELS } from './theme.js';
     const s = specFor('ra_free_wall', { highlighted: set.has(name) });
   ========================================================================== */

/* Màu thương hiệu: PHẢI trùng css/tokens.css (--navy, --red, --pale, --ink). */
const BRAND = Object.freeze({ navy: 0x00387B, red: 0xEE2F51, pale: 0xF3F5F9, ink: 0x1F2937, white: 0xFFFFFF });

export const THEME = Object.freeze({
  brand: BRAND,

  scene: Object.freeze({
    background: BRAND.pale,       /* trùng nền khung 3D (--pale) */
    ambient: { color: 0xFFFFFF, intensity: 0.85 },
    key:     { color: 0xFFFFFF, intensity: 0.75, position: [2, 3, 4] },
    fill:    { color: 0xFFFFFF, intensity: 0.25, position: [-3, -1, -2] }
  }),

  /* Vai trò vật liệu. Màu 3D trung tính nhạt; chỉ hai màu thương hiệu (navy, đỏ) mang nghĩa nhấn. */
  roles: Object.freeze({
    myocardium: { color: 0xE6D3CF, opacity: 1.0, roughness: 0.85 },  /* cơ tim: hồng nhạt/xám ấm */
    atrium:     { color: 0xE9DAD6, opacity: 1.0, roughness: 0.85 },  /* thành nhĩ: sáng hơn một chút */
    septum:     { color: 0xDCC8C4, opacity: 1.0, roughness: 0.85 },  /* vách */
    vessel:     { color: 0xC9D2E2, opacity: 1.0, roughness: 0.80 },  /* mạch máu: xám xanh nhạt */
    valve:      { color: 0xA9B4C8, opacity: 1.0, roughness: 0.70 },  /* van/vòng van: xám navy */
    landmark:   { color: 0xD4C2BE, opacity: 1.0, roughness: 0.85 },  /* mốc: tam giác Koch, hố bầu dục, gờ... */
    danger:     { color: 0xCFC9CF, opacity: 1.0, roughness: 0.80 },  /* cấu trúc nguy hiểm: xám trung tính + viền ink */
    other:      { color: 0xDAD6D6, opacity: 1.0, roughness: 0.90 }
  }),

  /* Cấu trúc liên quan của thủ thuật đang chọn: làm nổi bằng navy */
  highlight: Object.freeze({ color: BRAND.navy, opacity: 1.0, roughness: 0.60 }),

  /* Vị trí triệt đốt: đỏ chỉ dành cho site đang chọn; các site còn lại dùng navy */
  site: Object.freeze({
    selected: { color: BRAND.red,  radius: 0.012, emissive: BRAND.red, emissiveIntensity: 0.25 },
    other:    { color: BRAND.navy, radius: 0.009, emissive: BRAND.navy, emissiveIntensity: 0.0 }
  }),

  /* Cấu trúc nguy hiểm: viền + nhãn rõ (viền màu ink, KHÔNG dùng đỏ), có mục trong chú giải */
  danger: Object.freeze({
    outline: { color: BRAND.ink, width: 2, dashed: true },
    label:   { text: BRAND.ink, background: BRAND.white, border: BRAND.ink }
  }),

  /* Làm mờ cấu trúc không liên quan khi một thủ thuật được chọn (hạn chế chồng nhiều lớp trong suốt) */
  dim: Object.freeze({ opacity: 0.25, opacityCut: 0.55 }),  /* opacityCut: sàn độ mờ khi đang có mặt cắt, để đọc được mặt cắt */

  /* Mặt cắt tô đặc (stencil cap) */
  cap: Object.freeze({ color: 0xF2E9E7 })
});

/* Nhãn tiếng Việt của các cấu trúc nguy hiểm, dùng cho nhãn 3D và chú giải */
export const DANGER_LABELS = Object.freeze({
  av_node:       'Nút nhĩ thất',
  his_bundle:    'Bó His',
  esophagus:     'Thực quản',
  phrenic_nerve: 'Thần kinh hoành',
  rca:           'Động mạch vành phải',
  lad:           'Động mạch liên thất trước',
  lcx:           'Động mạch mũ',
  left_main:     'Thân chung động mạch vành trái'
});

/* Quy tắc theo tên mesh (snake_case, tiếng Anh; mục 7). Thứ tự quan trọng: khớp đầu tiên thắng.
   Mesh tên lạ rơi vào "other". E/D thêm quy tắc mới tại đây, không tự đặt màu ở nơi khác. */
const RULES = [
  [/^ra_free_wall$/, 'atrium'],  /* thành tự do nhĩ phải: thuộc nhĩ, đặt trước quy tắc tâm thất */
  [/^(av_node|his_bundle|esophagus|phrenic_nerve|rca|lad|lcx|left_main)$/, 'danger'],
  [/(^|_)(valve|annulus|cusp|leaflet)(_|$)/,                              'valve'],
  [/(^|_)(septum|fossa_ovalis)(_|$)/,                                     'septum'],
  [/^(aortomitral_continuity|lv_summit|left_bundle_branch|koch_triangle|cti|isthmus|crista_terminalis|eustachian_ridge|cs_ostium|ridge|coumadin_ridge)/, 'landmark'],
  [/^(svc|ivc|aorta|pulmonary_artery|pa$|cs$|great_cardiac_vein|[lr][si]pv|aortic_root|sinus_of_valsalva)/, 'vessel'],
  [/^(right_atrium|left_atrium|ra_|la_|laa|raa|ra$|la$)/,                 'atrium'],
  [/^(right_ventricle|left_ventricle|rv|lv|rvot|lvot|ra_free_wall)/,      'myocardium']
];

export function roleOf(meshName) {
  const n = String(meshName || '').toLowerCase();
  for (const [re, role] of RULES) if (re.test(n)) return role;
  return 'other';
}

export function isDanger(meshName) { return roleOf(meshName) === 'danger'; }

/**
 * Thông số vật liệu cho một mesh.
 * @param {string} meshName  tên mesh trong GLB
 * @param {{highlighted?:boolean, dimmed?:boolean}} [state]
 * @returns {{role:string,color:number,opacity:number,roughness:number,outline:(object|null)}}
 */
export function specFor(meshName, state = {}) {
  const role = roleOf(meshName);
  const base = THEME.roles[role];
  const out = {
    role,
    color: base.color,
    opacity: base.opacity,
    roughness: base.roughness,
    outline: role === 'danger' ? THEME.danger.outline : null
  };
  if (state.highlighted && role !== 'danger') {         /* cấu trúc nguy hiểm giữ tông trung tính + viền, không chuyển navy */
    out.color = THEME.highlight.color;
    out.roughness = THEME.highlight.roughness;
  }
  if (state.dimmed && !state.highlighted && role !== 'danger') out.opacity = THEME.dim.opacity;
  return out;
}

/** Thông số marker vị trí triệt đốt: đỏ cho vị trí đang chọn, navy cho các vị trí còn lại. */
export function siteSpec(selected) { return selected ? THEME.site.selected : THEME.site.other; }

/** Số hex -> chuỗi "#RRGGBB" (cho nhãn HTML/canvas nếu cần) */
export function hex(n) { return '#' + n.toString(16).padStart(6, '0').toUpperCase(); }

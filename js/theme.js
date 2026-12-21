/* ==========================================================================
   EP HEART ATLAS 3D – bảng màu vật liệu 3D (luồng F sở hữu; luồng D dùng)
   - ES module, không phụ thuộc Three.js: chỉ trả dữ liệu (số hex, độ mờ, vai trò).
     D tạo vật liệu: new THREE.MeshStandardMaterial({ color: spec.color, opacity: spec.opacity, ... }).
   - GLB để vật liệu trung tính; màu hiển thị do file này gán theo TÊN MESH (mục 7 project).
   - Bảng màu LAI (chủ dự án chọn 2026-12-20, theo mô hình giảng dạy: động mạch đỏ gạch trầm,
     tĩnh mạch xanh, cơ tim hồng cá hồi, van trắng ngà, hệ dẫn truyền vàng). Ngoại lệ có chủ đích so với
     mục 6 ban đầu ("3D tông trung tính").
   - Vẫn giữ: cấu trúc liên quan thủ thuật nổi bằng navy; ĐỎ TƯƠI THƯƠNG HIỆU (#EE2F51) CHỈ cho vị trí
     triệt đốt đang chọn (kèm viền trắng); đỏ gạch của động mạch là màu khác; cấu trúc nguy hiểm có
     viền/nhãn rõ + chú giải.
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
    ambient: { color: 0xFFFFFF }, /* màu đèn bán cầu (cường độ: look.hemi) */
    key:     { color: 0xFFFFFF }, /* màu đèn chính và đèn viền (cường độ: look.key, look.rim) */
    ground:  0xD9CFC9,            /* màu "đất" của đèn bán cầu, theo bản mẫu đã duyệt */
    /* Đèn và độ bóng khớp bản mẫu chủ dự án đã duyệt (chuyển từ LOOK của config.js theo yêu cầu của D) */
    look: Object.freeze({
      hemi: 1.35, key: 1.6, rim: 0.55, keyOffset: [6, 10, 4], rimLift: 8,
      roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.45
    })
  }),
  /* Màu theo NHÓM giải phẫu (bảng lai). Mã khớp --c3d-* trong css/tokens.css (dùng cho chú giải HTML). */
  groups: Object.freeze({
    ventricle:  0xD98A78,  /* cơ tâm thất */
    atrium:     0xE3A291,  /* thành nhĩ, vách liên nhĩ */
    artery:     0x9C4B3E,  /* ĐM chủ, gốc ĐM chủ, TM phổi, ĐM vành: đỏ gạch trầm */
    vein:       0x6F87B5,  /* TM chủ, ĐM phổi, xoang vành, TM tim lớn */
    valve:      0xEFE3C8,  /* vòng van, vùng liên tục ĐM chủ–hai lá */
    leaflet:    0xF5F1E8,  /* lá van, xoang Valsalva */
    conduction: 0xE6B42E,  /* nút nhĩ thất, bó His, bó nhánh trái */
    landmark:   0xE8AE9A,  /* tam giác Koch, CTI, hố bầu dục, LV summit */
    ridge:      0xCF7E6C,  /* gờ Eustachian, mào tận */
    esophagus:  0xD8B89A,
    nerve:      0xE2C866,
    other:      0xDAD6D6
  }),

  /* Vai trò (hành vi: nguy hiểm, mở/kín...) giữ nguyên tên; màu mặc định của vai trò lấy theo nhóm đại diện.
     Màu thực của từng mesh do specFor() lấy theo nhóm. */
  roles: Object.freeze({
    myocardium: { color: 0xD98A78, opacity: 1.0, roughness: 0.85 },
    atrium:     { color: 0xE3A291, opacity: 1.0, roughness: 0.85 },
    septum:     { color: 0xE3A291, opacity: 1.0, roughness: 0.85 },
    vessel:     { color: 0x6F87B5, opacity: 1.0, roughness: 0.80 },
    valve:      { color: 0xEFE3C8, opacity: 1.0, roughness: 0.70 },
    landmark:   { color: 0xE8AE9A, opacity: 1.0, roughness: 0.85 },
    danger:     { color: 0xE6B42E, opacity: 1.0, roughness: 0.80 },
    other:      { color: 0xDAD6D6, opacity: 1.0, roughness: 0.90 }
  }),

  /* Cấu trúc liên quan của thủ thuật đang chọn: làm nổi bằng navy */
  highlight: Object.freeze({ color: BRAND.navy, opacity: 1.0, roughness: 0.60 }),

  /* Vị trí triệt đốt: đỏ chỉ dành cho site đang chọn. Các site còn lại: chấm TRẮNG viền ink (không dùng navy vì trùng màu cấu trúc
     được làm nổi), nhỏ hơn site đang chọn. `ghost`: màu bóng mờ khi marker nằm khuất sau mô. (Chủ dự án 2026-12-21: marker quá to, trùng màu.) */
  site: Object.freeze({
    /* halo: viền trắng quanh vị trí đang chọn để luôn nổi nhất trên nền màu */
    selected: { color: BRAND.red,   radius: 0.0075, emissive: BRAND.red,   emissiveIntensity: 0.25, halo: BRAND.white, haloScale: 1.5, ghost: BRAND.red },
    other:    { color: BRAND.white, radius: 0.004, emissive: BRAND.white, emissiveIntensity: 0.0,  halo: BRAND.ink,   haloScale: 1.5, ghost: BRAND.ink }
  }),

  /* Cấu trúc nguy hiểm: viền + nhãn rõ (viền màu ink, KHÔNG dùng đỏ), có mục trong chú giải */
  danger: Object.freeze({
    outline: { color: BRAND.ink, width: 2, dashed: true },
    label:   { text: BRAND.ink, background: BRAND.white, border: BRAND.ink }
  }),

  /* Làm mờ cấu trúc không liên quan khi một thủ thuật được chọn (hạn chế chồng nhiều lớp trong suốt) */
  dim: Object.freeze({ opacity: 0.25, opacityCut: 0.55 }),  /* opacityCut: sàn độ mờ khi đang có mặt cắt, để đọc được mặt cắt */

  /* Mặt cắt tô đặc (stencil cap) */
  cap: Object.freeze({ color: 0xB8665A }),

  /* Màu tay nắm xoay mặt cắt (TransformControls): không dùng đỏ thương hiệu */
  gizmo: Object.freeze({ x: BRAND.navy, y: BRAND.ink, z: 0xA9B4C8, view: BRAND.navy })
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

/* Nhóm màu theo tên mesh. Thứ tự quan trọng: khớp đầu tiên thắng. */
const GROUP_RULES = [
  [/^(left_ventricle|right_ventricle|rvot|lvot|lv|rv)$/,                          'ventricle'],
  [/^(right_atrium|ra_free_wall|left_atrium|laa|raa|interatrial_septum|ra|la)$/, 'atrium'],
  [/^(aortic_root|aorta|[lr][si]pv|left_main|lad|lcx|rca)$/,                      'artery'],
  [/^(svc|ivc|pulmonary_artery|pa|cs|great_cardiac_vein|cs_ostium)$/,             'vein'],
  [/(^|_)(leaflet|cusp)(_|$)/,                                                    'leaflet'],
  [/(^|_)annulus$|^aortomitral_continuity$/,                                      'valve'],
  [/^(av_node|his_bundle|left_bundle_branch)$/,                                   'conduction'],
  [/^(eustachian_ridge|crista_terminalis)$/,                                      'ridge'],
  [/^(koch_triangle|cti|fossa_ovalis|lv_summit)$/,                                'landmark'],
  [/^esophagus$/,                                                                 'esophagus'],
  [/^phrenic_nerve$/,                                                             'nerve']
];

export function groupOf(meshName) {
  const n = String(meshName || '').toLowerCase();
  for (const [re, g] of GROUP_RULES) if (re.test(n)) return g;
  return 'other';
}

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
 * @returns {{role:string,group:string,color:number,opacity:number,roughness:number,outline:(object|null)}}
 */
export function specFor(meshName, state = {}) {
  const role = roleOf(meshName);
  const base = THEME.roles[role];
  const group = groupOf(meshName);
  const out = {
    role,
    group,
    color: THEME.groups[group],
    opacity: base.opacity,
    roughness: base.roughness,
    outline: role === 'danger' ? THEME.danger.outline : null
  };
  if (state.highlighted && role !== 'danger') {         /* cấu trúc nguy hiểm giữ màu nhóm + viền, không chuyển navy */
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

/* ==========================================================================
   Bảng màu ĐỀ XUẤT cho tim mẫu (luồng E) – chỉ dùng ở trang xem thử models/preview/.
   Khi anh Phong duyệt, luồng F đưa bảng được chọn vào js/theme.js (F sở hữu màu 3D).
   Hai phương án:
   - "teaching": giống mô hình giảng dạy (ĐM đỏ, TM xanh, cơ tim hồng cá hồi, van trắng ngà,
                 hệ dẫn truyền vàng). Trái quy tắc hiện tại "đỏ chỉ cho vị trí triệt đốt đang chọn".
   - "hybrid":   anh Phong chọn 2026-12-20: như "teaching" nhưng ĐM đỏ gạch trầm, khác hẳn đỏ thương hiệu;
                 vị trí triệt đốt đang chọn giữ #EE2F51 và thêm viền trắng để luôn nổi nhất.
   - "theme":    giữ quy tắc hiện tại của js/theme.js (tông trung tính nhạt), chỉ thêm màu cho mesh mới.
   ========================================================================== */
export const GROUPS = {
  ventricle: ['left_ventricle', 'right_ventricle', 'rvot'],
  atrium: ['right_atrium', 'ra_free_wall', 'left_atrium', 'laa', 'raa'],
  artery: ['aortic_root', 'aorta', 'lspv', 'lipv', 'rspv', 'ripv'],
  vein: ['svc', 'ivc', 'pulmonary_artery', 'cs', 'great_cardiac_vein'],
  coronary: ['left_main', 'lad', 'lcx', 'rca'],
  valve: ['tricuspid_annulus', 'mitral_annulus', 'pulmonic_annulus', 'aortic_annulus', 'aortomitral_continuity'],
  leaflet: ['mitral_leaflet', 'tricuspid_leaflet', 'aortic_cusp_right', 'aortic_cusp_left', 'aortic_cusp_non'],
  conduction: ['av_node', 'his_bundle', 'left_bundle_branch'],
  landmark: ['koch_triangle', 'cti', 'fossa_ovalis', 'lv_summit'],
  ridge: ['eustachian_ridge', 'crista_terminalis'],
  septum: ['interatrial_septum'],
  ostium: ['cs_ostium'],
  esophagus: ['esophagus'],
  nerve: ['phrenic_nerve']
};

/* Màu theo nhóm; cap = màu mặt cắt tô đặc */
export const PALETTES = {
  hybrid: {
    label: 'Lai (anh chọn)',
    background: 0xF3F5F9,
    cap: 0xB8665A,
    colors: {
      ventricle: 0xD98A78, atrium: 0xE3A291, artery: 0x9C4B3E, vein: 0x6F87B5, coronary: 0x9C4B3E,
      valve: 0xEFE3C8, leaflet: 0xF5F1E8, conduction: 0xE6B42E, landmark: 0xE8AE9A, ridge: 0xCF7E6C,
      septum: 0xE3A291, ostium: 0x6F87B5, esophagus: 0xD8B89A, nerve: 0xE2C866
    },
    /* vị trí triệt đốt: đang chọn = đỏ thương hiệu (#EE2F51) + viền trắng; còn lại = navy */
    site: { selected: 0xEE2F51, halo: 0xFFFFFF, other: 0x00387B },
    legend: [
      ['ventricle', 'Cơ tâm thất'], ['atrium', 'Thành nhĩ'], ['artery', 'Động mạch chủ, TM phổi, ĐM vành (đỏ gạch trầm)'],
      ['vein', 'TM chủ, ĐM phổi, xoang vành'], ['leaflet', 'Lá van, dây chằng'], ['conduction', 'Nút nhĩ thất, bó His, bó nhánh trái'],
      ['landmark', 'Mốc: tam giác Koch, CTI, hố bầu dục, LV summit']
    ]
  },
  teaching: {
    label: 'Kiểu mô hình giảng dạy',
    background: 0xF3F5F9,
    cap: 0xB8665A,
    colors: {
      ventricle: 0xD98A78, atrium: 0xE3A291, artery: 0xC64A3E, vein: 0x6F87B5, coronary: 0xC64A3E,
      valve: 0xEFE3C8, leaflet: 0xF5F1E8, conduction: 0xE6B42E, landmark: 0xE8AE9A, ridge: 0xCF7E6C,
      septum: 0xE3A291, ostium: 0x6F87B5, esophagus: 0xD8B89A, nerve: 0xE2C866
    },
    legend: [
      ['ventricle', 'Cơ tâm thất'], ['atrium', 'Thành nhĩ'], ['artery', 'Động mạch chủ, TM phổi, ĐM vành'],
      ['vein', 'TM chủ, ĐM phổi, xoang vành'], ['leaflet', 'Lá van, dây chằng'], ['conduction', 'Nút nhĩ thất, bó His, bó nhánh trái'],
      ['landmark', 'Mốc: tam giác Koch, CTI, hố bầu dục, LV summit']
    ]
  },
  theme: {
    label: 'Theo quy tắc màu hiện tại',
    background: 0xF3F5F9,
    cap: 0xF2E9E7,
    colors: {
      ventricle: 0xE6D3CF, atrium: 0xE9DAD6, artery: 0xC9D2E2, vein: 0xC9D2E2, coronary: 0xCFC9CF,
      valve: 0xA9B4C8, leaflet: 0xA9B4C8, conduction: 0xCFC9CF, landmark: 0xD4C2BE, ridge: 0xD4C2BE,
      septum: 0xDCC8C4, ostium: 0xD4C2BE, esophagus: 0xCFC9CF, nerve: 0xCFC9CF
    },
    legend: [
      ['ventricle', 'Cơ tim'], ['vein', 'Mạch máu'], ['valve', 'Van, vòng van'], ['landmark', 'Mốc giải phẫu'],
      ['conduction', 'Cấu trúc nguy hiểm (app thêm viền đứt nét + nhãn)']
    ]
  }
};

export function groupOf(name) {
  for (const [g, list] of Object.entries(GROUPS)) if (list.includes(name)) return g;
  return 'ventricle';
}

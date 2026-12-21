/* ==========================================================================
   EP HEART ATLAS 3D – cấu trúc chọn được ở chế độ Tổng quan, các bước bóc lớp (luồng D)
   Chỉ là dữ liệu: đổi nhóm, tên, mesh, bước bóc lớp tại đây, không cần sửa logic (js/overview.js).
   Tên mesh theo docs/mesh-names.md. Tên tiếng Việt theo content/glossary.md. [CẦN DUYỆT] chủ dự án.
   Nội dung chú giải (câu khẳng định, giải thích, cấu trúc nguy hiểm) KHÔNG nằm ở đây: do luồng B soạn
   trong content/structures.json (xem docs/STATUS.md); chưa có thì panel chỉ ghi tên và các mesh gồm trong cấu trúc.
   ========================================================================== */

const CHAMBERS = ['ra', 'rv', 'la', 'lv'];

/* id: mã ngắn do D quy ước (dùng trong content/structures.json); meshes: mesh gom thành một cấu trúc;
   near: cấu trúc được gắn nhãn kèm khi chọn (chỉ khi nhìn thấy, chỉ trên máy tính); dir: hướng nhìn gợi ý khi chọn (hệ trục bệnh nhân,
   z âm = nhìn từ phía sau); không có dir thì giữ hướng nhìn hiện tại. */
export const STRUCTURE_GROUPS = [
  { name: 'Buồng tim', items: [
    { id: 'ra', name: 'Nhĩ phải', meshes: ['right_atrium', 'ra_free_wall', 'raa'] },
    { id: 'la', name: 'Nhĩ trái', meshes: ['left_atrium', 'laa'], dir: [0, 0.2, -1] },
    { id: 'rv', name: 'Thất phải', meshes: ['right_ventricle', 'rvot'] },
    { id: 'lv', name: 'Thất trái', meshes: ['left_ventricle'] }
  ] },
  { name: 'Van tim', items: [
    { id: 'tv', name: 'Van ba lá', meshes: ['tricuspid_annulus', 'tricuspid_leaflet'], near: CHAMBERS },
    { id: 'mv', name: 'Van hai lá', meshes: ['mitral_annulus', 'mitral_leaflet'], near: CHAMBERS },
    { id: 'av', name: 'Van ĐM chủ', meshes: ['aortic_annulus', 'aortic_cusp_left', 'aortic_cusp_right', 'aortic_cusp_non'], near: CHAMBERS },
    { id: 'pv', name: 'Van ĐM phổi', meshes: ['pulmonic_annulus'], near: CHAMBERS }
  ] },
  { name: 'Mạch lớn', items: [
    { id: 'ao', name: 'ĐM chủ', meshes: ['aorta', 'aortic_root'] },
    { id: 'pa', name: 'ĐM phổi', meshes: ['pulmonary_artery'] },
    { id: 'svc', name: 'TM chủ trên', meshes: ['svc'] },
    { id: 'ivc', name: 'TM chủ dưới', meshes: ['ivc'] },
    { id: 'pvs', name: 'TM phổi', meshes: ['lspv', 'lipv', 'rspv', 'ripv'], dir: [0, 0.2, -1] },
    { id: 'cs', name: 'Xoang vành', meshes: ['cs'], dir: [0, 0.2, -1] },
    { id: 'gcv', name: 'TM tim lớn', meshes: ['great_cardiac_vein'] }
  ] },
  { name: 'Mạch vành', items: [
    { id: 'left_main', name: 'Thân chung', meshes: ['left_main'] },
    { id: 'lad', name: 'LAD', meshes: ['lad'] },
    { id: 'lcx', name: 'LCx', meshes: ['lcx'] },
    { id: 'rca', name: 'RCA', meshes: ['rca'] }
  ] },
  { name: 'Hệ dẫn truyền', items: [
    { id: 'av_node', name: 'Nút nhĩ thất', meshes: ['av_node'], near: CHAMBERS },
    { id: 'his', name: 'Bó His', meshes: ['his_bundle'], near: CHAMBERS },
    { id: 'lbb', name: 'Bó nhánh trái', meshes: ['left_bundle_branch'], near: CHAMBERS }
  ] },
  { name: 'Mốc nhĩ phải', items: [
    { id: 'koch', name: 'Tam giác Koch', meshes: ['koch_triangle'], near: ['ra'] },
    { id: 'cti', name: 'Eo CTI', meshes: ['cti'], near: ['ra'] },
    { id: 'eustachian', name: 'Gờ Eustachian', meshes: ['eustachian_ridge'], near: ['ra'] },
    { id: 'crista', name: 'Mào tận', meshes: ['crista_terminalis'], near: ['ra'] },
    { id: 'fossa', name: 'Hố bầu dục', meshes: ['fossa_ovalis'], near: ['ra', 'la'] },
    { id: 'ias', name: 'Vách liên nhĩ', meshes: ['interatrial_septum'], near: ['ra', 'la'] },
    { id: 'cs_ostium', name: 'Lỗ xoang vành', meshes: ['cs_ostium'], near: ['ra'] }
  ] },
  { name: 'Mốc thất và gốc ĐM chủ', items: [
    { id: 'amc', name: 'AMC', meshes: ['aortomitral_continuity'], near: CHAMBERS },
    { id: 'lv_summit', name: 'LV summit', meshes: ['lv_summit'], near: CHAMBERS }
  ] },
  { name: 'Lân cận tim', items: [
    { id: 'esophagus', name: 'Thực quản', meshes: ['esophagus'], dir: [0, 0.2, -1] },
    { id: 'phrenic', name: 'Thần kinh hoành', meshes: ['phrenic_nerve'] }
  ] }
];

/* Bóc lớp: mỗi bước ẩn thêm các mesh trong `hide` (cộng dồn các bước trước). view: hướng nhìn camera bay tới khi vào bước đó
   (từ bước này trở xuống dưới thì về AP). Đề xuất của luồng F (STATUS.md) [CẦN DUYỆT]. */
export const PEEL_STEPS = [
  { label: 'Bỏ mạch lớn và tiểu nhĩ',
    hide: ['aorta', 'pulmonary_artery', 'svc', 'ivc', 'lspv', 'lipv', 'rspv', 'ripv', 'laa', 'raa'] },
  { label: 'Bỏ thành tự do nhĩ phải',
    hide: ['ra_free_wall'] },
  { label: 'Bỏ hai nhĩ, nhìn từ trên xuống thấy các vòng van',
    hide: ['right_atrium', 'left_atrium', 'interatrial_septum', 'fossa_ovalis', 'koch_triangle', 'cti', 'eustachian_ridge', 'crista_terminalis'],
    view: [0, 1, 0.35] },
  { label: 'Chỉ còn van và hệ dẫn truyền',
    hide: ['right_ventricle', 'left_ventricle', 'rvot', 'aortic_root', 'cs', 'cs_ostium', 'great_cardiac_vein',
      'left_main', 'lad', 'lcx', 'rca', 'lv_summit'],
    view: [0, 1, 0.35] }
];

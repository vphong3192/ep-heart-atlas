/* Tên tiếng Việt cho cấu trúc (danh sách lớp, nhãn 3D). [CẦN DUYỆT] theo content/glossary.md.
   Quy ước mục 12: lần đầu nêu tên tiếng Anh đầy đủ – tiếng Việt (viết tắt); ở đây dùng dạng ngắn: Việt (viết tắt). */
/* Tên theo ngôn ngữ đang chọn: labelOf() trả tên tiếng Anh (js/labels-en.js) khi giao diện ở tiếng Anh và có bản dịch, còn lại tiếng Việt. */
import { LABELS_EN, DANGER_LABELS_EN } from './labels-en.js';

export const LABELS_VI = {
  right_atrium: 'Nhĩ phải (RA)', ra_free_wall: 'Thành tự do nhĩ phải', raa: 'Tiểu nhĩ phải (RAA)',
  left_atrium: 'Nhĩ trái (LA)', laa: 'Tiểu nhĩ trái (LAA)',
  right_ventricle: 'Thất phải (RV)', left_ventricle: 'Thất trái (LV)', rvot: 'Đường ra thất phải (RVOT)',
  svc: 'Tĩnh mạch chủ trên (SVC)', ivc: 'Tĩnh mạch chủ dưới (IVC)',
  aortic_root: 'Gốc động mạch chủ', aorta: 'Động mạch chủ lên và quai', pulmonary_artery: 'Động mạch phổi',
  lspv: 'TM phổi trái trên (LSPV)', lipv: 'TM phổi trái dưới (LIPV)', rspv: 'TM phổi phải trên (RSPV)', ripv: 'TM phổi phải dưới (RIPV)',
  cs: 'Xoang vành (CS)', great_cardiac_vein: 'Tĩnh mạch tim lớn',
  interatrial_septum: 'Vách liên nhĩ', fossa_ovalis: 'Hố bầu dục', koch_triangle: 'Tam giác Koch',
  cti: 'Eo tĩnh mạch chủ dưới–van ba lá (CTI)', eustachian_ridge: 'Gờ Eustachian', crista_terminalis: 'Mào tận (crista terminalis)',
  cs_ostium: 'Lỗ xoang vành',
  tricuspid_annulus: 'Vòng van ba lá', mitral_annulus: 'Vòng van hai lá', pulmonic_annulus: 'Vòng van động mạch phổi', aortic_annulus: 'Vòng van động mạch chủ',
  mitral_leaflet: 'Lá van hai lá', tricuspid_leaflet: 'Lá van ba lá',
  aortic_cusp_left: 'Xoang vành trái (LCC)', aortic_cusp_right: 'Xoang vành phải (RCC)', aortic_cusp_non: 'Xoang không vành (NCC)',
  aortomitral_continuity: 'Vùng liên tục ĐM chủ–van hai lá (AMC)', lv_summit: 'LV summit',
  av_node: 'Nút nhĩ thất', his_bundle: 'Bó His', left_bundle_branch: 'Bó nhánh trái',
  esophagus: 'Thực quản', phrenic_nerve: 'Thần kinh hoành',
  left_main: 'Thân chung ĐM vành trái', lad: 'ĐM liên thất trước (LAD)', lcx: 'ĐM mũ (LCx)', rca: 'ĐM vành phải (RCA)'
};
const isEn = () => window.EPI18N && window.EPI18N.lang === 'en';
/* Tên cấu trúc theo ngôn ngữ đang chọn (js/i18n.js); thiếu bản tiếng Anh thì dùng tên tiếng Việt, thiếu cả hai thì tên mesh */
export const labelOf = (n) => (isEn() && LABELS_EN[n]) || LABELS_VI[n] || n.replace(/_/g, ' ');
/* Nhãn 3D của cấu trúc nguy hiểm: dạng đầy đủ của theme (vi) hoặc DANGER_LABELS_EN; chưa có thì labelOf */
export const dangerLabel = (n, themeLabels) => (isEn() ? DANGER_LABELS_EN[n] : themeLabels[n]) || labelOf(n);

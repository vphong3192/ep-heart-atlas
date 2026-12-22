/* Tên tiếng Anh cho cấu trúc (danh sách lớp, nhãn 3D): bản đối ứng của LABELS_VI trong js/labels-vi.js (luồng D).
   Chuỗi chưa có ở đây thì labelOf() hiện tên tiếng Việt, không để trống. Cấu trúc chưa có tên nào thì hiện mã mesh. */
export const LABELS_EN = {
  right_atrium: 'Right atrium (RA)', ra_free_wall: 'Right atrial free wall', raa: 'Right atrial appendage (RAA)',
  left_atrium: 'Left atrium (LA)', laa: 'Left atrial appendage (LAA)',
  right_ventricle: 'Right ventricle (RV)', left_ventricle: 'Left ventricle (LV)', rvot: 'Right ventricular outflow tract (RVOT)',
  svc: 'Superior vena cava (SVC)', ivc: 'Inferior vena cava (IVC)',
  aortic_root: 'Aortic root', aorta: 'Ascending aorta and arch', pulmonary_artery: 'Pulmonary artery',
  lspv: 'Left superior pulmonary vein (LSPV)', lipv: 'Left inferior pulmonary vein (LIPV)', rspv: 'Right superior pulmonary vein (RSPV)', ripv: 'Right inferior pulmonary vein (RIPV)',
  cs: 'Coronary sinus (CS)', great_cardiac_vein: 'Great cardiac vein',
  interatrial_septum: 'Interatrial septum', fossa_ovalis: 'Fossa ovalis', koch_triangle: 'Triangle of Koch',
  cti: 'Cavotricuspid isthmus (CTI)', eustachian_ridge: 'Eustachian ridge', crista_terminalis: 'Crista terminalis',
  cs_ostium: 'Coronary sinus ostium',
  tricuspid_annulus: 'Tricuspid annulus', mitral_annulus: 'Mitral annulus', pulmonic_annulus: 'Pulmonic annulus', aortic_annulus: 'Aortic annulus',
  mitral_leaflet: 'Mitral leaflet', tricuspid_leaflet: 'Tricuspid leaflet',
  aortic_cusp_left: 'Left coronary cusp (LCC)', aortic_cusp_right: 'Right coronary cusp (RCC)', aortic_cusp_non: 'Non-coronary cusp (NCC)',
  aortomitral_continuity: 'Aortomitral continuity (AMC)', lv_summit: 'LV summit',
  av_node: 'AV node', his_bundle: 'His bundle', left_bundle_branch: 'Left bundle branch',
  esophagus: 'Esophagus', phrenic_nerve: 'Phrenic nerve',
  left_main: 'Left main coronary artery', lad: 'Left anterior descending artery (LAD)', lcx: 'Left circumflex artery (LCx)', rca: 'Right coronary artery (RCA)'
};

/* Nhãn 3D cho cấu trúc nguy hiểm (bản đối ứng của DANGER_LABELS trong js/theme.js) */
export const DANGER_LABELS_EN = {
  av_node: 'AV node', his_bundle: 'His bundle', esophagus: 'Esophagus', phrenic_nerve: 'Phrenic nerve',
  rca: 'Right coronary artery', lad: 'Left anterior descending artery', lcx: 'Circumflex artery', left_main: 'Left main coronary artery'
};

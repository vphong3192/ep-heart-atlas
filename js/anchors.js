/* ==========================================================================
   EP HEART ATLAS 3D – mốc hình học lấy từ chính mô hình (luồng D)
   Tâm khung nhìn và mặt cắt dựng sẵn được tính từ vị trí thật của vòng van, mỏm, nhĩ... trong mô hình đã nạp,
   nên khớp với mọi phiên bản GLB của luồng E (cùng hệ trục bệnh nhân, đơn vị cm).
   Tim tạm (heart-proc.js) vẫn dùng giá trị chỉnh tay trong config.CUTS.
   ========================================================================== */
import * as THREE from 'three';
import { CUTS, NEIGHBOURS } from './config.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function centreOf(mesh) { return new THREE.Box3().setFromObject(mesh).getCenter(V()); }

/* Đỉnh xa nhất của thất trái tính từ tâm vòng van hai lá = mỏm tim */
function apexOf(lv, from) {
  const pos = lv.geometry.attributes.position, p = V(), best = V();
  let d = -1;
  lv.updateWorldMatrix(true, false);
  for (let i = 0; i < pos.count; i += 3) {
    p.fromBufferAttribute(pos, i).applyMatrix4(lv.matrixWorld);
    const k = p.distanceToSquared(from);
    if (k > d) { d = k; best.copy(p); }
  }
  return best;
}

/** Tâm khung nhìn: hộp bao phần tim (bỏ thực quản, thần kinh hoành), hạ 0,6 cm như bản xem thử luồng E. */
export function viewCentre(meshes, fallback) {
  const box = new THREE.Box3();
  for (const [n, m] of Object.entries(meshes)) if (!NEIGHBOURS.includes(n)) box.expandByObject(m);
  if (box.isEmpty()) return fallback.clone();
  return box.getCenter(V()).add(V(0, -0.6, 0));
}

/**
 * Mặt cắt dựng sẵn tính từ mốc giải phẫu. n hướng về PHẦN GIỮ LẠI (camera nhìn từ phía bị cắt bỏ).
 * Thiếu mốc nào thì giữ giá trị trong config.CUTS cho mặt cắt đó.
 * @returns {{cuts: object, anchors: object}}
 */
export function deriveCuts(meshes) {
  const m = meshes, out = {}, anchors = {};
  for (const k of Object.keys(CUTS)) out[k] = { ...CUTS[k], n: CUTS[k].n.clone(), p: CUTS[k].p.clone() };
  const has = (...ns) => ns.every((n) => m[n]);

  if (has('tricuspid_annulus', 'mitral_annulus', 'left_ventricle')) {
    const tv = centreOf(m.tricuspid_annulus), mv = centreOf(m.mitral_annulus);
    const apex = apexOf(m.left_ventricle, mv), axis = apex.clone().sub(mv).normalize();
    Object.assign(anchors, { TV_C: tv, MV_C: mv, APEX: apex, LV_AXIS: axis });

    /* Bốn buồng: mặt phẳng qua hai vòng van nhĩ thất và mỏm; giữ nửa sau, camera nhìn từ trước */
    const n4 = mv.clone().sub(tv).cross(apex.clone().sub(tv)).normalize();
    if (n4.z > 0) n4.negate();
    out['four-chamber'] = { ...out['four-chamber'], n: n4, p: tv.clone().add(mv).multiplyScalar(0.5) };

    /* Trục ngắn: vuông góc trục dài thất trái, ở khoảng 40 % từ vòng van hai lá tới mỏm; giữ phía mỏm */
    out['short-axis'] = { ...out['short-axis'], n: axis.clone(), p: mv.clone().lerp(apex, 0.4) };
  }

  if (has('aortic_cusp_left', 'aortic_cusp_right', 'aortic_cusp_non', 'aortic_root')) {
    /* Ngang gốc ĐM chủ: trục gốc = từ tâm ba xoang Valsalva tới tâm gốc ĐM chủ; giữ phía dưới (thất), camera nhìn từ trên xuống.
       Mặt phẳng nằm cao hơn tâm các xoang 0,85 cm dọc trục để cắt qua phần giữa-trên của xoang, RVOT và xoang ĐM phổi. */
    const c3 = centreOf(m.aortic_cusp_left).add(centreOf(m.aortic_cusp_right)).add(centreOf(m.aortic_cusp_non)).multiplyScalar(1 / 3);
    const axis = centreOf(m.aortic_root).sub(c3);
    if (axis.lengthSq() > 1e-6) {
      axis.normalize();
      out['aortic-root'] = { ...out['aortic-root'], n: axis.clone().negate(), p: c3.clone().addScaledVector(axis, 0.85) };
      Object.assign(anchors, { AO_SINUS_C: c3, AO_AXIS: axis });
    }
  }

  if (has('right_atrium', 'left_atrium')) {
    const ra = centreOf(m.right_atrium), la = centreOf(m.left_atrium);
    const n = la.clone().sub(ra).normalize();
    const sep = m.fossa_ovalis ? centreOf(m.fossa_ovalis) : (m.interatrial_septum ? centreOf(m.interatrial_septum) : ra.clone().lerp(la, 0.5));
    /* Qua vách liên nhĩ: giữ phía nhĩ trái, đặt mặt phẳng lệch 0,5 cm về nhĩ phải để thấy trọn mặt phải của vách */
    out.transseptal = { ...out.transseptal, n, p: sep.clone().addScaledVector(n, -0.5) };
    Object.assign(anchors, { RA_C: ra, LA_C: la, SEPTUM: sep });
  }

  if (has('cti', 'ivc', 'tricuspid_annulus')) {
    /* Dọc qua CTI: mặt phẳng đứng chứa đường IVC → vòng van ba lá, đặt ngay bên ngoài CTI; giữ phía trong (vách) */
    const cti = centreOf(m.cti), ivc = centreOf(m.ivc), tv = anchors.TV_C || centreOf(m.tricuspid_annulus);
    const run = tv.clone().sub(ivc); run.y = 0;
    if (run.lengthSq() > 1e-6) {
      run.normalize();
      const n = V(0, 1, 0).cross(run).normalize();
      if (n.x < 0) n.negate();
      out.cti = { ...out.cti, n, p: cti.clone().addScaledVector(n, -0.6) };
      Object.assign(anchors, { CTI_C: cti, IVC_C: ivc });
    }
  }
  return { cuts: out, anchors };
}

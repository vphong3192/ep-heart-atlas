/* ==========================================================================
   EP HEART ATLAS 3D – tim tạm dựng bằng code (luồng D)
   Dùng khi chưa có models/heart.glb (luồng E). Tên mesh/marker theo mục 7 của project:
   snake_case tiếng Anh; vị trí triệt đốt là Object3D rỗng tên site_<thủ-thuật>_<tên>.
   Mô hình minh họa giản lược: đúng quan hệ không gian giữa các cấu trúc, không chính xác từng milimét.
   Hệ trục (cm): x+ = bên trái bệnh nhân, y+ = phía trên, z+ = phía trước.
   userData của mesh: capped (đặc, tham gia tô đặc mặt cắt), door ({pivot, axis, max}) cho phần mở được.
   Không đặt màu ở đây: màu do js/theme.js gán theo tên mesh.
   ========================================================================== */
import * as THREE from 'three';
import {
  Ellipsoid, shellGeometry, tubeGeometry, patchGeometry, trianglePatchGeometry,
  ellipsoidSolid, ringGeometry, mergeGeometries
} from './geom.js';

const { Vector3 } = THREE;
const V = (x, y, z) => new Vector3(x, y, z);
const curveOf = (pts) => new THREE.CatmullRomCurve3(pts.map(p => (p.isVector3 ? p : V(...p))), false, 'centripetal');
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

/* Tên mesh và marker (nguồn sự thật cho luồng B/E; xem docs/mesh-names.md) */
export const SITE_NAMES = [
  'site_avnrt_slow', 'site_avnrt_left_slow',
  'site_flutter_cti', 'site_flutter_cti_tv_end', 'site_flutter_cti_ivc_end',
  'site_af_lspv_antrum', 'site_af_lipv_antrum', 'site_af_rspv_antrum', 'site_af_ripv_antrum',
  'site_af_roof', 'site_af_posterior_wall', 'site_af_floor', 'site_af_mitral_isthmus',
  'site_ap_left_free_wall', 'site_ap_left_posteroseptal',
  'site_ap_right_free_wall', 'site_ap_right_posteroseptal', 'site_ap_midseptal', 'site_ap_anteroseptal',
  'site_ovt_rvot', 'site_ovt_lcc', 'site_ovt_rcc', 'site_ovt_lcc_rcc_commissure',
  'site_ovt_amc', 'site_ovt_lv_summit', 'site_ovt_left_bundle', 'site_ovt_pulmonary_sinus', 'site_ovt_ncc'
];

/** Tâm khung nhìn mặc định (cm) */
export const HEART_CENTER = V(0.4, -0.2, -0.3);

export function buildHeart() {
  const group = new THREE.Group(); group.name = 'heart';
  const meshes = {}, sites = {}, scratch = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const add = (name, geom, { capped = false } = {}) => {
    const m = new THREE.Mesh(geom, scratch); m.name = name; m.userData.capped = capped;
    group.add(m); meshes[name] = m; return m;
  };
  const site = (name, p) => { const o = new THREE.Object3D(); o.name = name; o.position.copy(p); group.add(o); sites[name] = o; return o; };

  /* ================= Các buồng tim ================= */
  const RA = new Ellipsoid({ center: [-3.6, 0.6, -0.6], radii: [2.4, 3.4, 2.4], wall: 0.3 });
  const LA = new Ellipsoid({ center: [0.4, 1.9, -3.5], radii: [3.4, 2.0, 2.3], wall: 0.3 });
  const LV = new Ellipsoid({ center: [2.4, -1.9, 0.2], radii: [3.0, 4.7, 3.0], wall: 0.95, rotZ: 33, rotX: -22 });
  const RV = new Ellipsoid({ center: [-1.5, -2.5, 3.0], radii: [3.0, 3.7, 2.0], wall: 0.5, rotZ: 28, rotX: -18 });

  /* Nhĩ phải: hở hai cực (SVC trên, IVC dưới) và khoét "cửa sổ" thành tự do bên phải */
  const TOP = 5, nV = 36, nU = 56;
  const WIN = { phi: [2.1, 4.1], th: [0.75, 2.45] };
  const inWin = (p, t) => p > WIN.phi[0] && p < WIN.phi[1] && t > WIN.th[0] && t < WIN.th[1];
  const inBand = (t) => t > (TOP * Math.PI / nV) && t < Math.PI - TOP * Math.PI / nV;
  add('right_atrium', shellGeometry(RA, { nU, nV, include: (p, t) => inBand(t) && !inWin(p, t) }), { capped: true });
  {
    const g = shellGeometry(RA, { nU, nV, include: (p, t) => inBand(t) && inWin(p, t) });
    const pivot = RA.point(WIN.phi[1], Math.PI / 2);               /* bản lề ở mép sau (rãnh tận), cửa lật ra sau–phải, lộ mặt trong thành tự do */
    g.translate(-pivot.x, -pivot.y, -pivot.z);
    const m = add('ra_free_wall', g, { capped: true });
    m.position.copy(pivot);
    m.userData.door = { axis: V(0, 1, 0), max: -1.75 };        /* mở dạng cánh cửa quanh bản lề đứng */
  }
  add('left_atrium', shellGeometry(LA, { nU, nV }), { capped: true });
  add('right_ventricle', shellGeometry(RV, { nU, nV }), { capped: true });
  add('left_ventricle', shellGeometry(LV, { nU, nV }), { capped: true });
  /* tiểu nhĩ */
  const LAAe = new Ellipsoid({ center: [4.5, 3.3, -1.0], radii: [1.0, 1.9, 0.9], wall: 0.2, rotZ: -35 });
  add('laa', shellGeometry(LAAe, { nU: 32, nV: 22 }), { capped: true });
  const RAAe = new Ellipsoid({ center: [-2.3, 3.3, 1.8], radii: [1.4, 1.5, 1.0], wall: 0.2, rotZ: 25 });
  add('raa', shellGeometry(RAAe, { nU: 32, nV: 22 }), { capped: true });

  /* ================= Mạch máu lớn ================= */
  const hollow = (name, pts, ro, ri, nT = 40) =>
    add(name, tubeGeometry(curveOf(pts), { r: ro, rInner: ri, nT }), { capped: true });
  hollow('svc', [[-3.6, 3.4, -0.6], [-3.5, 7, -0.5], [-3.3, 10.5, -0.3]], 1.0, 0.76);
  hollow('ivc', [[-3.6, -3.0, -0.6], [-3.6, -6.5, -0.9], [-3.6, -9.8, -1.3]], 1.05, 0.8);

  const rootC = curveOf([[0.25, 0.2, 0.3], [0.1, 1.5, 0.55], [-0.2, 2.8, 0.8]]);
  add('aortic_root', tubeGeometry(rootC, { r: (t) => 1.5 - 0.35 * smooth(0.55, 1, t), rInner: (t) => 1.18 - 0.2 * smooth(0.55, 1, t), nT: 20 }), { capped: true });
  hollow('aorta', [[-0.2, 2.8, 0.8], [-0.7, 4.8, 1.0], [-0.9, 6.5, 1.1], [-0.3, 8.2, 0.3], [1.5, 9.1, -1.1], [3.3, 8.4, -2.4], [3.7, 6.2, -3.0], [3.8, 3.8, -3.2]], 1.15, 0.9, 64);

  /* Phễu thoát RV, van động mạch phổi, thân và hai nhánh ĐM phổi */
  const rvotC = curveOf([[-0.9, -0.4, 3.3], [0.1, 1.0, 3.3], [1.0, 2.3, 2.7]]);
  add('rvot', tubeGeometry(rvotC, { r: 1.55, rInner: 1.15, nT: 20 }), { capped: true });
  const trunk = curveOf([[1.0, 2.3, 2.7], [1.5, 3.9, 1.5], [1.9, 5.2, -0.1]]);
  const rpa = curveOf([[1.9, 5.2, -0.1], [-0.7, 5.7, -1.8], [-3.6, 5.8, -2.4]]);
  const lpa = curveOf([[1.9, 5.2, -0.1], [3.9, 5.4, -1.0], [5.7, 4.6, -2.5]]);
  add('pulmonary_artery', mergeGeometries([
    tubeGeometry(trunk, { r: 1.3, rInner: 1.0, nT: 20 }),
    tubeGeometry(rpa, { r: 0.85, rInner: 0.6, nT: 24 }),
    tubeGeometry(lpa, { r: 0.85, rInner: 0.6, nT: 24 })]), { capped: true });

  /* Tĩnh mạch phổi: bám vào mặt ngoài nhĩ trái */
  const pv = (name, phi, th) => {
    const p = LA.point(phi, th), n = LA.normal(phi, th);
    const d = n.clone().add(V(0, 0, -0.35)).normalize();
    add(name, tubeGeometry(curveOf([p.clone().addScaledVector(d, -0.35), p.clone().addScaledVector(d, 1.6), p.clone().addScaledVector(d, 3.4)]),
      { r: 0.68, rInner: 0.46, nT: 14 }), { capped: true });
    return { p, d };
  };
  const pvs = {
    lspv: pv('lspv', -0.30, 0.95), lipv: pv('lipv', -0.30, 1.85),
    rspv: pv('rspv', Math.PI + 0.30, 0.95), ripv: pv('ripv', Math.PI + 0.30, 1.85)
  };
  void pvs;

  /* ================= Mốc trong nhĩ phải (mảnh bám mặt trong, không tô mặt cắt) ================= */
  const RAin = (phi, th, off = -0.03) => RA.surf(phi, th, { inner: true, off });   /* off < 0: nhô vào khoang */
  const RAout = (phi, th, off = 0) => RA.surf(phi, th, { off });
  add('interatrial_septum', patchGeometry((p, t) => RAin(p, t, -0.012), [-1.5, 0.45], [0.85, 2.45], 14, 12));
  add('fossa_ovalis', patchGeometry((p, t) => RAin(p, t, -0.045), [-0.95, -0.15], [1.3, 1.95], 12, 10));
  add('koch_triangle', trianglePatchGeometry((p, t) => RAin(p, t, -0.04), [[0.85, 1.62], [1.0, 2.32], [0.0, 2.38]], 8));
  add('cti', patchGeometry((p, t) => RAin(p, t, -0.035), [0.9, 1.6], [2.22, 2.68], 10, 8));
  add('eustachian_ridge', patchGeometry((p, t) => RAin(p, t, -0.1), [0.55, 2.45], [2.64, 2.76], 22, 3));
  add('crista_terminalis', patchGeometry((p, t) => RAin(p, t, -0.12), [3.52, 3.68], [0.7, 2.45], 3, 24));
  {
    const os = RAin(-0.2, 2.4, -0.04);
    add('cs_ostium', ringGeometry(os.p, os.n.clone().negate(), 0.5, 0.1));
  }

  /* ================= Van ================= */
  const tvS = RAout(1.25, 1.75, -0.1);                                    /* vòng ba lá trên mặt nhĩ phải, hướng RA → RV */
  const tvAxis = tvS.n.clone(), tvR = 1.35;
  add('tricuspid_annulus', ringGeometry(tvS.p, tvAxis, tvR, 0.17));
  const maS = LA.surf(0.75, 2.35, { off: -0.1 });                          /* vòng hai lá giữa nhĩ trái và thất trái */
  const maAxis = maS.n.clone(), maR = 1.5;
  add('mitral_annulus', ringGeometry(maS.p, maAxis, maR, 0.17));
  add('pulmonic_annulus', ringGeometry(rvotC.getPointAt(1), rvotC.getTangentAt(1), 1.35, 0.15));
  add('aortic_annulus', ringGeometry(rootC.getPointAt(0.04), rootC.getTangentAt(0.04), 1.28, 0.17));

  /* Xoang Valsalva và lá van ĐM chủ (ba lá van trong gốc ĐM chủ) */
  const rc = rootC.getPointAt(0.34), T = rootC.getTangentAt(0.34);
  const Xp = V(1, 0, 0).sub(T.clone().multiplyScalar(T.x)).normalize();   /* trái–phải trong mặt phẳng gốc ĐM chủ */
  const Zp = new Vector3().crossVectors(Xp, T).normalize();                /* ra trước */
  const cuspDir = (ang) => Xp.clone().multiplyScalar(Math.cos(ang)).addScaledVector(Zp, Math.sin(ang));
  const ANG = { rcc: 1.95, lcc: 1.95 - 2.094, ncc: 1.95 + 2.094 };         /* RCC ở trước, LCC trái–sau, NCC phải–sau */
  const cuspAt = (ang, up = 0) => rc.clone().addScaledVector(cuspDir(ang), 0.78).addScaledVector(T, up);
  for (const [nm, key] of [['aortic_cusp_right', 'rcc'], ['aortic_cusp_left', 'lcc'], ['aortic_cusp_non', 'ncc']]) {
    const dir = cuspDir(ANG[key]), c = cuspAt(ANG[key], -0.05);
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), dir);
    const g = ellipsoidSolid([0, 0, 0], [0.52, 0.5, 0.2]);
    g.applyMatrix4(new THREE.Matrix4().compose(c, q, V(1, 1, 1)));
    add(nm, g);
  }

  /* Vùng liên tục động mạch chủ–van hai lá (AMC) */
  const amcDir = cuspDir((ANG.lcc + ANG.ncc) / 2 + Math.PI * 0 + 0.0);
  const amcC = rc.clone().addScaledVector(amcDir, 0.95).addScaledVector(T, -0.9);
  {
    const g = ellipsoidSolid([0, 0, 0], [0.85, 0.75, 0.16]);
    g.applyMatrix4(new THREE.Matrix4().compose(amcC, new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), amcDir), V(1, 1, 1)));
    add('aortomitral_continuity', g);
  }

  /* LV summit: mảng thượng tâm mạc ở đỉnh cao nhất của thất trái, cạnh chỗ chia của thân chung ĐM vành trái */
  const lmBif = V(2.3, 1.3, 0.6);
  const nearest = (E, target, inner = false) => {
    let best = null;
    for (let i = 0; i < 120; i++) for (let j = 1; j < 60; j++) {
      const phi = i / 120 * Math.PI * 2, th = j / 60 * Math.PI, d = E.point(phi, th, { inner }).distanceToSquared(target);
      if (!best || d < best.d) best = { d, phi, th };
    }
    return best;
  };
  const sm = nearest(LV, lmBif);
  add('lv_summit', patchGeometry((p, t) => LV.surf(p, t, { off: 0.03 }), [sm.phi - 0.32, sm.phi + 0.32], [sm.th - 0.3, sm.th + 0.3], 8, 8));

  /* ================= Hệ thống dẫn truyền và cấu trúc nguy hiểm ================= */
  const avn = RAin(0.85, 1.66, 0.0);
  {
    const g = ellipsoidSolid([0, 0, 0], [0.42, 0.28, 0.28]);
    g.applyMatrix4(new THREE.Matrix4().compose(avn.p.clone(), new THREE.Quaternion(), V(1, 1, 1)));
    add('av_node', g);
  }
  const lvIn = nearest(LV, V(-0.7, -0.6, 1.0), true);
  const lbbStart = LV.point(lvIn.phi, lvIn.th, { inner: true, off: -0.1 });
  const hisMid = avn.p.clone().lerp(lbbStart, 0.55);
  add('his_bundle', tubeGeometry(curveOf([avn.p.clone(), hisMid, lbbStart.clone()]), { r: 0.16, nT: 14, nR: 10 }));
  {
    const fas = (dphi, dth, n = 5) => {
      const pts = [];
      for (let k = 0; k <= n; k++) { const s = k / n; pts.push(LV.point(lvIn.phi + dphi * s, lvIn.th + dth * s, { inner: true, off: -0.09 })); }
      return tubeGeometry(curveOf(pts), { r: 0.085, nT: 16, nR: 8 });
    };
    add('left_bundle_branch', mergeGeometries([fas(-0.2, 0.28, 3), fas(-0.95, 0.85), fas(0.15, 1.15), fas(-0.5, 1.2)]));
  }
  /* Động mạch vành: bám theo mặt ngoài tim bằng cách chiếu tia */
  const hull = ['right_atrium', 'right_ventricle', 'left_ventricle', 'left_atrium', 'laa', 'raa', 'rvot', 'pulmonary_artery', 'aortic_root']
    .map(n => meshes[n]);
  const rc0 = new THREE.Raycaster(), H = V(0.3, -0.5, 0.2);
  const snapCurve = (pts, off, n = 36) => {
    const cur = curveOf(pts), out = [];
    for (let k = 0; k <= n; k++) {
      const p = cur.getPointAt(k / n), dir = p.clone().sub(H).normalize();
      rc0.set(H.clone().addScaledVector(dir, 25), dir.clone().negate());
      scratch.side = THREE.DoubleSide;
      const hit = rc0.intersectObjects(hull, false)[0];
      out.push(hit ? hit.point.clone().addScaledVector(dir, off) : p);
    }
    return curveOf(out);
  };
  const lccP = cuspAt(ANG.lcc).addScaledVector(cuspDir(ANG.lcc), 0.75), rccP = cuspAt(ANG.rcc).addScaledVector(cuspDir(ANG.rcc), 0.75);
  add('left_main', tubeGeometry(curveOf([lccP, lccP.clone().lerp(lmBif, 0.5).add(V(0, 0.1, 0)), lmBif]), { r: 0.2, nT: 12, nR: 10 }));
  add('lad', tubeGeometry(snapCurve([lmBif, [1.7, 0.2, 3.4], [2.3, -2.2, 4.1], [3.6, -4.6, 3.6], [4.6, -6.0, 2.2]], 0.1), { r: 0.17, nT: 50, nR: 10 }));
  add('lcx', tubeGeometry(snapCurve([lmBif, [4.2, 0.4, -1.2], [5.3, -1.0, -2.6], [3.6, -2.0, -4.6], [1.6, -2.6, -4.9]], 0.1), { r: 0.17, nT: 50, nR: 10 }));
  add('rca', tubeGeometry(snapCurve([rccP, [-1.6, 0.6, 3.0], [-3.7, -1.2, 3.1], [-5.3, -3.2, 1.6], [-4.6, -4.5, -0.8], [-3.0, -4.2, -2.6]], 0.1), { r: 0.17, nT: 56, nR: 10 }));

  /* Xoang vành và tĩnh mạch tim lớn */
  const osP = RAin(-0.2, 2.4, 0).p;
  add('cs', tubeGeometry(snapCurve([osP.clone().add(V(0.3, 0, -0.5)), [-1.2, -2.1, -3.4], [1.0, -1.9, -4.9], [3.4, -1.7, -4.6], [5.0, -1.0, -2.8]], 0.05), { r: 0.45, nT: 40, nR: 12 }), { capped: true });
  add('great_cardiac_vein', tubeGeometry(snapCurve([[5.0, -1.0, -2.8], [5.7, 0.3, -1.0], [4.9, 1.4, 1.0], [3.2, 1.9, 2.2]], 0.05), { r: 0.33, nT: 30, nR: 10 }), { capped: true });

  add('esophagus', tubeGeometry(curveOf([[0.4, 7.0, -6.9], [0.3, 2.0, -7.0], [0.7, -3.0, -6.4]]), { r: 0.85, nT: 20, nR: 14 }), { capped: true });
  add('phrenic_nerve', mergeGeometries([
    tubeGeometry(curveOf([[-6.3, 6.5, 0.2], [-6.6, 1.0, -0.2], [-6.3, -3.0, -0.5], [-5.4, -6.0, -0.9]]), { r: 0.13, nT: 30, nR: 8 }),
    tubeGeometry(curveOf([[5.2, 6.3, 0.5], [7.0, 1.5, 0.9], [7.4, -2.5, 2.2], [6.6, -6.0, 3.2]]), { r: 0.13, nT: 30, nR: 8 })]));

  /* ================= Vị trí triệt đốt (marker) ================= */
  const P = (s) => s.p ? s.p : s;
  site('site_avnrt_slow', RAin(0.5, 2.3, -0.05).p);
  site('site_flutter_cti', RAin(1.25, 2.45, -0.05).p);
  site('site_flutter_cti_tv_end', RAin(1.25, 2.26, -0.05).p);
  site('site_flutter_cti_ivc_end', RAin(1.25, 2.62, -0.05).p);

  site('site_af_lspv_antrum', pvs.lspv.p.clone().addScaledVector(pvs.lspv.d, 0.1));
  site('site_af_lipv_antrum', pvs.lipv.p.clone().addScaledVector(pvs.lipv.d, 0.1));
  site('site_af_rspv_antrum', pvs.rspv.p.clone().addScaledVector(pvs.rspv.d, 0.1));
  site('site_af_ripv_antrum', pvs.ripv.p.clone().addScaledVector(pvs.ripv.d, 0.1));
  site('site_af_roof', LA.point(Math.PI * 1.5, 0.45, { off: 0.08 }));
  site('site_af_posterior_wall', LA.point(Math.PI * 1.5, 1.45, { off: 0.08 }));
  site('site_af_floor', LA.point(Math.PI * 1.5, 2.55, { off: 0.08 }));
  site('site_af_mitral_isthmus', LA.point(0.15, 2.3, { off: 0.08 }));

  const ringToward = (centre, axis, R, target, off = 0) => {
    const d = target.clone().sub(centre); d.addScaledVector(axis, -d.dot(axis));
    return centre.clone().addScaledVector(d.normalize(), R).addScaledVector(axis, off);
  };
  const osR = RAin(-0.2, 2.4, 0).p;
  site('site_ap_left_free_wall', ringToward(maS.p, maAxis, maR, maS.p.clone().add(V(10, 0, 0))));
  site('site_ap_left_posteroseptal', ringToward(maS.p, maAxis, maR, osR));
  /* Đường chậm trái (luồng E thêm 2026-12-20 theo yêu cầu B): mặt nhĩ trái gần vòng van hai lá vùng sau vách, phía lỗ xoang vành */
  site('site_avnrt_left_slow', ringToward(maS.p, maAxis, maR, osR).lerp(osR, 0.25));
  site('site_ap_right_free_wall', ringToward(tvS.p, tvAxis, tvR, tvS.p.clone().add(V(-10, 0, -2))));
  site('site_ap_right_posteroseptal', ringToward(tvS.p, tvAxis, tvR, osR));
  site('site_ap_midseptal', ringToward(tvS.p, tvAxis, tvR, avn.p));
  site('site_ap_anteroseptal', ringToward(tvS.p, tvAxis, tvR, avn.p.clone().add(V(0, 3, 1))));

  site('site_ovt_rvot', rvotC.getPointAt(0.55).add(V(0, 0.15, 1.55)));
  site('site_ovt_lcc', cuspAt(ANG.lcc).addScaledVector(cuspDir(ANG.lcc), 0.1));
  site('site_ovt_rcc', cuspAt(ANG.rcc).addScaledVector(cuspDir(ANG.rcc), 0.1));
  site('site_ovt_ncc', cuspAt(ANG.ncc).addScaledVector(cuspDir(ANG.ncc), 0.1));
  /* Xoang van ĐM phổi (luồng E thêm 2026-12-20): ngay trên vòng van ĐM phổi, sát thành sau–trái */
  { const c = rvotC.getPointAt(1), t = rvotC.getTangentAt(1), side = V(1, 0, -0.6); side.addScaledVector(t, -side.dot(t)).normalize();
    site('site_ovt_pulmonary_sinus', c.clone().addScaledVector(t, 0.5).addScaledVector(side, 1.1)); }
  site('site_ovt_lcc_rcc_commissure', cuspAt((ANG.lcc + ANG.rcc) / 2, 0.15).addScaledVector(cuspDir((ANG.lcc + ANG.rcc) / 2), 0.35));
  site('site_ovt_amc', amcC.clone().addScaledVector(amcDir, 0.2));
  site('site_ovt_lv_summit', LV.point(sm.phi, sm.th, { off: 0.12 }));
  site('site_ovt_left_bundle', lbbStart.clone());

  /* Mọi mesh cùng một vật liệu tạm; model.js sẽ gán vật liệu theo theme */
  for (const m of Object.values(meshes)) m.material = scratch;
  return { group, meshes, sites, center: HEART_CENTER.clone() };
}

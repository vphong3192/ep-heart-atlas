/* ==========================================================================
   EP HEART ATLAS 3D – mặt cắt (clipping plane) tô đặc bằng stencil (luồng D)
   - Mặt cắt dựng sẵn (model.cuts: tính từ mốc của GLB, hoặc config.CUTS với tim tạm) + thanh trượt dịch mặt phẳng dọc pháp tuyến.
   - Tô đặc: mỗi mesh đặc (userData.capped) có cặp mesh stencil (mặt sau +1, mặt trước −1) và một tấm
     bít riêng đặt tại mặt phẳng; stencil được xóa sau mỗi tấm nên mỗi cấu trúc tô đúng màu/độ mờ của nó.
   - Kéo xoay mặt cắt tự do chỉ trên máy tính (TransformControls, chế độ xoay).
   Không làm cắt tự do kiểu "dao mổ".
   ========================================================================== */
import * as THREE from 'three';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { THEME } from './theme.js';
import { CUTS } from './config.js';

export function createClipper(stage, model) {
  const cuts = model.cuts || CUTS;
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const capped = model.names.filter((n) => model.meshes[n].userData.capped);
  const base = { preset: 'none', offset: 0.5 };
  const delta = new THREE.Quaternion();           /* xoay tự do so với mặt cắt dựng sẵn */
  let active = false, freeOn = false, tc = null, gizmo = null;

  const caps = [];                                 /* {mesh, cap, stencils[]} */
  capped.forEach((name, i) => {
    const m = model.meshes[name], g = m.geometry;
    const mk = (side, op) => {
      const mat = new THREE.MeshBasicMaterial({
        side, colorWrite: false, depthWrite: false, depthTest: false, transparent: true, clippingPlanes: [plane],
        stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc,
        stencilFail: op, stencilZFail: op, stencilZPass: op
      });
      const s = new THREE.Mesh(g, mat); s.renderOrder = 3 * i + 1; s.visible = false; s.raycast = () => {}; s.name = name + '__stencil';
      m.add(s); return s;
    };
    const back = mk(THREE.BackSide, THREE.IncrementWrapStencilOp);
    const front = mk(THREE.FrontSide, THREE.DecrementWrapStencilOp);
    const capMat = new THREE.MeshStandardMaterial({
      color: THEME.cap.color, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, transparent: true,
      stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc,
      stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp
    });
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), capMat);
    cap.renderOrder = 3 * i + 2; cap.visible = false; cap.raycast = () => {}; cap.name = name + '__cap';
    cap.onAfterRender = (renderer) => renderer.clearStencil();
    cap.frustumCulled = false;
    stage.scene.add(cap);
    caps.push({ name, mesh: m, cap, stencils: [back, front], idx: i });
  });

  function currentNormalPoint() {
    const def = cuts[base.preset]; if (!def) return null;
    const n = def.n.clone().applyQuaternion(delta).normalize();
    const p = def.p.clone().addScaledVector(def.n, (base.offset - 0.5) * 2 * def.range);
    return { n, p, def };
  }
  function update() {
    const np = currentNormalPoint();
    if (!np) return;
    plane.setFromNormalAndCoplanarPoint(np.n, np.p);
    for (const c of caps) {
      const vis = active && c.mesh.visible && model.state[c.name].visible;
      const op = model.opacityOf(c.name);
      c.cap.visible = vis; c.stencils.forEach((s) => { s.visible = vis; });
      c.cap.material.opacity = op;
      c.cap.material.depthWrite = op >= 0.5;
      c.cap.position.copy(np.p);
      c.cap.lookAt(np.p.clone().sub(np.n));
      c.mesh.renderOrder = 3 * c.idx + 3;
      c.mesh.updateMatrixWorld(true);
    }
    if (gizmo && !tc.dragging) gizmo.position.copy(np.p);
    stage.requestRender();
  }
  function setPlanesOnMaterials(on) {
    for (const n of model.names) {
      const m = model.meshes[n];
      m.material.clippingPlanes = on ? [plane] : null;
      m.material.clipShadows = false; m.material.needsUpdate = true;
      const o = m.children.find((c) => c.name === n + '__outline');
      if (o) { o.material.clippingPlanes = on ? [plane] : null; o.material.needsUpdate = true; }
    }
    /* Marker không bị cắt: luôn thấy vị trí triệt đốt */
  }

  /* TransformControls: kéo xoay mặt cắt (máy tính) */
  function ensureGizmo() {
    if (tc) return;
    gizmo = new THREE.Object3D(); stage.scene.add(gizmo);
    tc = new TransformControls(stage.camera, stage.domElement);
    tc.setMode('rotate'); tc.setSize(0.8); tc.setSpace('world');
    tc.setColors(THEME.gizmo.x, THEME.gizmo.y, THEME.gizmo.z, THEME.gizmo.view);   /* không dùng đỏ: đỏ chỉ cho vị trí triệt đốt */
    tc.attach(gizmo);
    const helper = tc.getHelper(); helper.visible = false; stage.scene.add(helper);
    tc.addEventListener('dragging-changed', (e) => { stage.controls.enabled = !e.value; });
    tc.addEventListener('objectChange', () => { delta.copy(gizmo.quaternion); update(); });
    tc.addEventListener('change', stage.requestRender);
    tc._helper = helper;
  }

  const api = {
    get active() { return active; },
    get preset() { return base.preset; },
    get plane() { return plane; },
    /** Trả về { n, p } của mặt cắt hiện tại để camera nhìn từ phía bị cắt bỏ */
    pose() { const np = currentNormalPoint(); return np ? { n: np.n.clone(), p: np.p.clone() } : null; },
    setPreset(name) {
      if (!cuts[name]) { api.clear(); return; }
      base.preset = name; delta.identity();
      if (gizmo) { gizmo.quaternion.identity(); }
      active = true; model.setClipActive(true); setPlanesOnMaterials(true); update();
    },
    /** Khoảng cách có dấu từ điểm tới mặt cắt hiện tại: < 0 là điểm nằm phía bị cắt bỏ (marker sẽ lơ lửng ngoài tim). null nếu không cắt. */
    distanceTo(point) { return active ? plane.distanceToPoint(point) : null; },
    /** Dịch mặt phẳng dọc pháp tuyến để đi qua điểm (tâm điểm nằm trong phần giữ lại `depth` cm); trả về offset 0…1 đã áp dụng. */
    snapTo(point, depth = 0.1) {
      const def = cuts[base.preset]; if (!def || !active) return null;
      const off = def.n.dot(point.clone().sub(def.p)) - depth;
      api.setOffset(0.5 + off / (2 * def.range));
      return base.offset;
    },
    get snaps() { return !!(cuts[base.preset] && cuts[base.preset].snap); },
    setOffset(v) { base.offset = Math.min(1, Math.max(0, v)); if (active) update(); },
    clear() {
      active = false; base.preset = 'none'; delta.identity();
      if (tc) { tc._helper.visible = false; }
      freeOn = false;
      model.setClipActive(false); setPlanesOnMaterials(false); update();
      for (const c of caps) { c.cap.visible = false; c.stencils.forEach((s) => { s.visible = false; }); }
      stage.requestRender();
    },
    /** Kéo xoay mặt cắt tự do (chỉ khi đang có mặt cắt) */
    setFree(on) {
      if (!active) return;
      ensureGizmo(); freeOn = !!on;
      tc._helper.visible = freeOn; tc.enabled = freeOn;
      if (!freeOn) stage.controls.enabled = true;
      update();
    },
    refresh: update
  };
  return api;
}

/* ==========================================================================
   EP HEART ATLAS 3D – renderer, camera, điều khiển, bay camera mượt (luồng D)
   Gắn canvas vào #canvas-mount. Chuột: kéo trái xoay, cuộn zoom, kéo phải dịch.
   Cảm ứng: 1 ngón xoay, chụm 2 ngón zoom, kéo 2 ngón dịch (mặc định của OrbitControls).
   Màu nền, đèn lấy từ THEME (js/theme.js).
   ========================================================================== */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { THEME } from './theme.js';
import { LOOK } from './config.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function createStage(mount) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(THEME.scene.background, 1);
  renderer.localClippingEnabled = true;
  const T = (vi) => (window.EPI18N ? window.EPI18N.t(vi) : vi);
  const setAria = () => renderer.domElement.setAttribute('aria-label', T('Mô hình tim 3D: kéo để xoay, cuộn hoặc chụm để phóng to'));
  setAria(); document.addEventListener('ep:lang', setAria);
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.style.display = 'block';
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  /* Đèn như bản mẫu đã duyệt: bán cầu + đèn chính bám theo camera (luôn sáng mặt đang nhìn) + đèn viền phía sau.
     Màu đèn từ THEME.scene; cường độ từ THEME.scene.look (nếu F đã thêm) hoặc config.LOOK. */
  const look = { ...LOOK, ...(THEME.scene.look || {}) };
  const { ambient, key } = THEME.scene;
  const ground = THEME.scene.ground != null ? THEME.scene.ground : THEME.groups.other;
  scene.add(new THREE.HemisphereLight(ambient.color, ground, look.hemi));
  const kl = new THREE.DirectionalLight(key.color, look.key); scene.add(kl, kl.target);
  const rl = new THREE.DirectionalLight(key.color, look.rim); scene.add(rl, rl.target);
  const keyOff = new THREE.Vector3(...look.keyOffset);

  const camera = new THREE.PerspectiveCamera(30, 1, 1, 400);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.12;
  controls.minDistance = 8; controls.maxDistance = 120;
  controls.autoRotateSpeed = 2.0;
  controls.screenSpacePanning = true;

  let dirty = true, inset = 0, insetTop = 0, tween = null;
  const frameHooks = [];
  const requestRender = () => { dirty = true; };
  controls.addEventListener('change', requestRender);
  controls.addEventListener('start', () => { tween = null; });

  function resize() {
    const w = Math.max(1, mount.clientWidth), h = Math.max(1, mount.clientHeight);
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h;
    applyInset(w, h);
    camera.updateProjectionMatrix();
    requestRender();
  }
  function applyInset(w, h) {
    const shift = (inset - insetTop) / 2;          /* dời tâm hình lên khi đáy bị che nhiều hơn đỉnh */
    if (Math.abs(shift) > 0.5) camera.setViewOffset(w, h, 0, shift, w, h); else camera.clearViewOffset();
  }
  /* Điện thoại: bảng nội dung che đáy khung 3D; dời tâm hình lên để tim không bị che */
  function setInsets(bottom, top = 0) {
    const b = Math.max(0, Math.round(bottom || 0)), t = Math.max(0, Math.round(top || 0));
    const changed = Math.abs(b - inset) > 12 || Math.abs(t - insetTop) > 12;
    inset = b; insetTop = t;
    applyInset(Math.max(1, mount.clientWidth), Math.max(1, mount.clientHeight));
    camera.updateProjectionMatrix(); requestRender();
    return changed;
  }
  new ResizeObserver(resize).observe(mount);
  resize();

  /* Khoảng cách camera để thấy trọn phần tim (rộng ~ size cm), tính theo tỉ lệ khung hình */
  function fitDistance(height = 15, width = 16) {
    const vf = THREE.MathUtils.degToRad(camera.fov), hh = 1 / Math.tan(vf / 2) / 2;
    const h = Math.max(1, mount.clientHeight), free = Math.max(0.3, (h - inset - insetTop) / h);
    const dh = height * hh / free, dw = width * hh / camera.aspect;
    return Math.max(dh, dw) * 1.22;   /* chừa lề để thấy trọn mỏm tim và quai ĐM chủ */
  }

  /* Bay camera: đích gồm target (Vector3), dir (hướng từ target tới camera), dist */
  function current() {
    const off = camera.position.clone().sub(controls.target);
    return { target: controls.target.clone(), dir: off.clone().normalize(), dist: off.length() };
  }
  function flyTo({ target, dir, dist, duration = 800 }, instant = false) {
    const from = current();
    const to = {
      target: (target || from.target).clone(),
      dir: (dir ? dir.clone() : from.dir).normalize(),
      dist: dist || from.dist
    };
    if (instant || duration <= 0) { setPose(to); tween = null; return; }
    tween = { from, to, t0: performance.now(), duration, q: new THREE.Quaternion().setFromUnitVectors(from.dir, to.dir) };
    controls.autoRotate = false;
    requestRender();
  }
  function setPose({ target, dir, dist }) {
    controls.target.copy(target);
    camera.position.copy(target).addScaledVector(dir, dist);
    camera.lookAt(target);
    controls.update(); requestRender();
  }
  const tmpQ = new THREE.Quaternion(), idQ = new THREE.Quaternion();
  function stepTween(now) {
    if (!tween) return;
    const k = Math.min(1, (now - tween.t0) / tween.duration), e = ease(k);
    const { from, to } = tween;
    const target = from.target.clone().lerp(to.target, e);
    tmpQ.copy(idQ).slerp(tween.q, e);
    const dir = from.dir.clone().applyQuaternion(tmpQ);
    const dist = from.dist + (to.dist - from.dist) * e;
    controls.target.copy(target);
    camera.position.copy(target).addScaledVector(dir, dist);
    camera.lookAt(target);
    if (k >= 1) tween = null;
    dirty = true;
  }

  function placeLights() {
    const t = controls.target;
    kl.target.position.copy(t); kl.position.copy(camera.position).add(keyOff);
    rl.target.position.copy(t); rl.position.copy(t).multiplyScalar(2).sub(camera.position); rl.position.y += look.rimLift;
  }
  /* Camera dừng hẳn (hết bay, hết quán tính) ~150 ms thì gọi các hàm onSettle (vd. tính lại cấu trúc che khuất) */
  const settleHooks = [], lastPos = new THREE.Vector3(), lastQ = new THREE.Quaternion();
  let movedAt = 0, settled = true;
  function trackSettle(now) {
    if (!camera.position.equals(lastPos) || !camera.quaternion.equals(lastQ)) {
      lastPos.copy(camera.position); lastQ.copy(camera.quaternion); movedAt = now; settled = false;
    } else if (!settled && !tween && now - movedAt > 150) {
      settled = true; for (const f of settleHooks) f();
    }
  }
  function loop(now) {
    stepTween(now);
    if (controls.update()) dirty = true;
    trackSettle(now);
    for (const f of frameHooks) if (f(now)) dirty = true;
    if (dirty) { dirty = false; placeLights(); renderer.render(scene, camera); }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* Chọn đối tượng bằng bấm (không phải kéo) */
  function onPick(handler, onHover) {
    const el = renderer.domElement; let down = null;
    const ndc = (e) => { const r = el.getBoundingClientRect(); return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
    el.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    el.addEventListener('pointerup', (e) => {
      if (!down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
      if (moved < 6) handler(ndc(e));
    });
    if (onHover) el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && e.buttons === 0) onHover(ndc(e)); });
  }

  return {
    renderer, scene, camera, controls, requestRender, resize, setInsets, fitDistance,
    flyTo, setPose, current, onPick, onFrame: (f) => frameHooks.push(f), onSettle: (f) => settleHooks.push(f),
    get domElement() { return renderer.domElement; }
  };
}

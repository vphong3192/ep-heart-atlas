/* ==========================================================================
   EP HEART ATLAS 3D – mô hình, vật liệu theo theme, marker, nhãn nguy hiểm (luồng D)
   Nguồn mô hình: models/heart.glb (luồng E) nếu có; nếu không dùng tim tạm js/heart-proc.js.
   Vật liệu trong GLB trung tính; màu hiển thị do js/theme.js gán theo TÊN MESH.
   ========================================================================== */
import * as THREE from 'three';
import { THEME, specFor, roleOf, siteSpec, DANGER_LABELS, hex } from './theme.js';
import { buildHeart, HEART_CENTER } from './heart-proc.js';
import { MODEL_URL, MARKER_SCALE, MODEL_SIZE } from './config.js';
import { labelOf } from './labels-vi.js';

/* Tên mesh chưa có quy tắc trong js/theme.js (luồng F): ánh xạ tạm sang vai trò có sẵn của theme.
   Yêu cầu F thêm quy tắc rồi xóa bảng này (ghi tại docs/STATUS.md). */
const EXTRA_ROLE = { aortomitral_continuity: 'landmark', lv_summit: 'landmark', left_bundle_branch: 'landmark' };
const roleFor = (n) => EXTRA_ROLE[n] || roleOf(n);

/* Mesh đặc, kín: tham gia tô đặc mặt cắt. Mảnh hở (mốc, vòng van, lá van, vách) thì không. */
const OPEN_ROLES = new Set(['landmark', 'valve', 'septum']);

/* Nhãn 3D cho cấu trúc nguy hiểm: [mesh, vị trí neo (hoặc hàm), nhãn] */
const LABEL_TEXT = (n) => DANGER_LABELS[n] || labelOf(n);

function specOf(name, state) {
  const role = roleFor(name);
  if (EXTRA_ROLE[name]) {
    const base = THEME.roles[role], s = { role, color: base.color, opacity: base.opacity, roughness: base.roughness, outline: null };
    if (state.highlighted) { s.color = THEME.highlight.color; s.roughness = THEME.highlight.roughness; }
    if (state.dimmed && !state.highlighted) s.opacity = THEME.dim.opacity;
    return s;
  }
  return specFor(name, state);
}

/* ---------- Viền đứt nét cho cấu trúc nguy hiểm: vỏ lật mặt, bỏ từng sọc theo tọa độ màn hình ---------- */
function outlineMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, clipping: true, transparent: false, depthWrite: false,
    uniforms: { color: { value: new THREE.Color(THEME.danger.outline.color) }, width: { value: 0.07 } },
    vertexShader: `
      #include <clipping_planes_pars_vertex>
      uniform float width;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position + normal * width, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }`,
    fragmentShader: `
      #include <clipping_planes_pars_fragment>
      uniform vec3 color;
      void main() {
        #include <clipping_planes_fragment>
        if (mod(gl_FragCoord.x + gl_FragCoord.y, 12.0) > 6.0) discard;
        gl_FragColor = vec4(color, 1.0);
      }`
  });
}

function labelSprite(text, fontFamily) {
  const t = THEME.danger.label, scale = 3;
  const c = document.createElement('canvas'), g = c.getContext('2d');
  const font = `700 ${14 * scale}px ${fontFamily}`;
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + 14 * scale, h = 26 * scale;
  c.width = w; c.height = h;
  g.font = font; g.textBaseline = 'middle';
  g.fillStyle = hex(t.background); g.fillRect(0, 0, w, h);
  g.strokeStyle = hex(t.border); g.lineWidth = 2 * scale; g.strokeRect(scale, scale, w - 2 * scale, h - 2 * scale);
  g.fillStyle = hex(t.text); g.fillText(text, 7 * scale, h / 2 + scale / 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: true, transparent: true }));
  const hh = 0.45; s.scale.set(hh * w / h, hh, 1); s.renderOrder = 900;
  return s;
}

/* ---------- Nạp mô hình ---------- */
async function loadGLB() {
  try {
    const head = await fetch(MODEL_URL, { method: 'HEAD' });
    if (!head.ok) return null;
  } catch (e) { return null; }
  const [{ GLTFLoader }, { DRACOLoader }, { MeshoptDecoder }] = await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/loaders/DRACOLoader.js'),
    import('three/addons/libs/meshopt_decoder.module.js')]);
  const loader = new GLTFLoader();
  const draco = new DRACOLoader(); draco.setDecoderPath('js/vendor/three/addons/libs/draco/gltf/');
  loader.setDRACOLoader(draco); loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(MODEL_URL);
  const group = new THREE.Group(); group.name = 'heart'; group.add(gltf.scene);
  const meshes = {}, sites = {};
  gltf.scene.traverse((o) => {
    if (o.isMesh && o.name) meshes[o.name] = o;
    else if (/^site_/.test(o.name)) sites[o.name] = o;
  });
  /* chuẩn hóa: tâm về HEART_CENTER, cạnh lớn nhất của phần tim (không tính site) = MODEL_SIZE */
  const box = new THREE.Box3();
  for (const m of Object.values(meshes)) box.expandByObject(m);
  const size = box.getSize(new THREE.Vector3()), k = MODEL_SIZE / Math.max(size.x, size.y, size.z);
  gltf.scene.scale.multiplyScalar(k);
  gltf.scene.updateMatrixWorld(true);
  const c = new THREE.Box3().setFromObject(gltf.scene).getCenter(new THREE.Vector3());
  gltf.scene.position.sub(c).add(HEART_CENTER);
  group.updateMatrixWorld(true);
  return { group, meshes, sites, center: HEART_CENTER.clone(), source: 'glb' };
}

export async function loadModel(stage, { tryGlb = false } = {}) {
  let built = !tryGlb ? null : await loadGLB().catch((e) => { console.warn('[EP] Không nạp được models/heart.glb, dùng tim tạm.', e); return null; });
  if (!built) { built = buildHeart(); built.source = 'procedural'; }
  return createModel(stage, built);
}

/* ---------- Mô hình đã nạp: trạng thái hiển thị ---------- */
function createModel(stage, built) {
  const { group, meshes, sites } = built;
  stage.scene.add(group);
  const font = getComputedStyle(document.documentElement).getPropertyValue('--font').trim() || 'Arial, Helvetica, sans-serif';
  const names = Object.keys(meshes);
  const state = {};               /* name -> {highlighted, dimmed, visible, opacity} */
  let hasFocus = false, clipActive = false;
  const outlines = {}, labels = [];

  for (const n of names) {
    const m = meshes[n];
    const role = roleFor(n);
    const capped = m.userData.capped != null ? !!m.userData.capped : !OPEN_ROLES.has(role);
    m.userData.capped = capped; m.userData.role = role;
    if (n === 'ra_free_wall') {                /* GLB: extras là JSON thuần, dựng lại trục xoay; gốc xoay của mesh phải ở bản lề */
      const d = m.userData.door || {}, a = d.axis || { x: 0, y: 1, z: 0 };
      m.userData.door = { axis: new THREE.Vector3(a.x, a.y, a.z).normalize(), max: d.max != null ? d.max : -1.75 };
    }
    state[n] = { highlighted: false, dimmed: false, visible: true, opacity: 1 };
    m.material = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.85, metalness: 0,
      side: capped ? THREE.FrontSide : THREE.DoubleSide,
      polygonOffset: !capped, polygonOffsetFactor: -1, polygonOffsetUnits: -1
    });
    m.castShadow = m.receiveShadow = false;
    if (role === 'danger') {
      const o = new THREE.Mesh(m.geometry, outlineMaterial()); o.name = n + '__outline'; o.raycast = () => {};
      m.add(o); outlines[n] = o;
    }
  }

  /* Nhãn cho cấu trúc nguy hiểm */
  const addLabel = (mesh, text, pos) => {
    const s = labelSprite(text, font); s.position.copy(pos); s.userData.mesh = mesh; s.name = 'label_' + mesh;
    group.add(s); labels.push(s);
  };
  const centre = (n) => new THREE.Box3().setFromObject(meshes[n]).getCenter(new THREE.Vector3());
  const topOf = (n, up = 0.9) => { const b = new THREE.Box3().setFromObject(meshes[n]); return new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y + up, (b.min.z + b.max.z) / 2); };
  if (meshes.av_node) addLabel('av_node', LABEL_TEXT('av_node'), centre('av_node').add(new THREE.Vector3(-0.9, 1.5, 1.4)));
  if (meshes.his_bundle) addLabel('his_bundle', LABEL_TEXT('his_bundle'), centre('his_bundle').add(new THREE.Vector3(1.6, -1.5, 1.5)));
  if (meshes.esophagus) addLabel('esophagus', LABEL_TEXT('esophagus'), centre('esophagus').add(new THREE.Vector3(0, 1.2, -1.4)));
  if (meshes.phrenic_nerve) {
    const b = new THREE.Box3().setFromObject(meshes.phrenic_nerve), cz = (b.min.z + b.max.z) / 2, yy = b.min.y + (b.max.y - b.min.y) * 0.8;
    addLabel('phrenic_nerve', LABEL_TEXT('phrenic_nerve') + ' (P)', new THREE.Vector3(b.min.x - 1.0, yy, cz));
    addLabel('phrenic_nerve', LABEL_TEXT('phrenic_nerve') + ' (T)', new THREE.Vector3(b.max.x + 1.0, yy - 1.2, cz));
  }
  for (const n of ['rca', 'lad', 'lcx']) if (meshes[n]) {
    const mid = meshes[n].geometry.attributes.position; const i = Math.floor(mid.count / 2);
    const p = new THREE.Vector3().fromBufferAttribute(mid, i).add(new THREE.Vector3(0, 0.7, 0.9));
    addLabel(n, LABEL_TEXT(n), p);
  }

  /* Marker vị trí triệt đốt */
  const sitesList = Object.keys(sites);
  const markerGeo = new THREE.SphereGeometry(1, 20, 14);
  const markers = {}, wscale = new THREE.Vector3();
  let selectedSite = null, activeSites = new Set();
  for (const n of sitesList) {
    const root = sites[n];
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0 });
    const ball = new THREE.Mesh(markerGeo, mat); ball.name = n + '__ball';
    const ghostMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthTest: false, depthWrite: false });
    const ghost = new THREE.Mesh(markerGeo, ghostMat); ghost.renderOrder = 950;
    const hit = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ visible: false })); hit.scale.setScalar(1);
    hit.userData.siteName = n; hit.name = n + '__hit';
    root.add(ball, ghost, hit);
    markers[n] = { root, ball, ghost, hit, mat, ghostMat };
    root.visible = false;
  }
  function paintMarkers() {
    for (const n of sitesList) {
      const k = markers[n], sel = n === selectedSite, spec = siteSpec(sel);
      k.root.updateWorldMatrix(true, false);
      const r = spec.radius * MARKER_SCALE / (k.root.getWorldScale(wscale).x || 1);   /* bù co giãn của GLB */
      k.root.visible = activeSites.has(n) && !(sites[n].userData.hidden);
      k.ball.scale.setScalar(r); k.ghost.scale.setScalar(r * (sel ? 1.0 : 0.85)); k.hit.scale.setScalar(Math.max(r * 1.8, 0.85 / (k.root.getWorldScale(wscale).x || 1)));
      k.mat.color.setHex(spec.color); k.mat.emissive.setHex(spec.emissive); k.mat.emissiveIntensity = spec.emissiveIntensity;
      k.ghostMat.color.setHex(spec.color); k.ghostMat.opacity = sel ? 0.4 : 0.16;
    }
    stage.requestRender();
  }

  /* Khi có mặt cắt, cấu trúc bị làm mờ vẫn phải đủ rõ để đọc mặt cắt: sàn độ mờ DIM_CUT (yêu cầu F đưa vào theme, xem STATUS.md) */
  const DIM_CUT = 0.55;
  const opacityOf = (name) => {
    const s = state[name], spec = specOf(name, { highlighted: s.highlighted, dimmed: s.dimmed });
    return (clipActive && s.dimmed ? Math.max(spec.opacity, DIM_CUT) : spec.opacity) * s.opacity;
  };
  function paint(name) {
    const m = meshes[name], s = state[name];
    const spec = specOf(name, { highlighted: s.highlighted, dimmed: s.dimmed });
    const mat = m.material, op = opacityOf(name);
    mat.color.setHex(spec.color); mat.roughness = spec.roughness;
    mat.opacity = op; mat.transparent = op < 1 || clipActive; mat.depthWrite = op >= 0.5;
    m.visible = s.visible;
    if (outlines[name]) outlines[name].visible = s.visible;
  }
  function paintAll() {
    names.forEach(paint);
    const vis = (n) => state[n] && state[n].visible;
    labels.forEach((l) => { l.visible = vis(l.userData.mesh); });
    stage.requestRender();
  }
  paintAll();

  const api = {
    root: group, meshes, sites, names, center: built.center, source: built.source, state, markers, labels,
    /** Làm nổi (navy) danh sách cấu trúc; phần còn lại làm mờ. null: bỏ nhấn mạnh. */
    setHighlight(list) {
      const set = new Set(list || []);
      hasFocus = set.size > 0;
      for (const n of names) {
        state[n].highlighted = set.has(n);
        state[n].dimmed = hasFocus && !set.has(n);
      }
      paintAll();
    },
    setVisible(n, v) { if (state[n]) { state[n].visible = !!v; paintAll(); } },
    setOpacity(n, v) { if (state[n]) { state[n].opacity = v; paintAll(); } },
    setClipActive(on) { clipActive = on; paintAll(); },
    /** Hiện các marker của một thủ thuật (danh sách tên marker); selected: marker đang chọn (đỏ) */
    setSites(list, selected = null) {
      activeSites = new Set((list || []).filter((n) => sites[n]));
      selectedSite = selected && sites[selected] ? selected : null;
      paintMarkers();
    },
    selectSite(n) { selectedSite = n && sites[n] ? n : null; paintMarkers(); },
    sitePosition(n) { const o = sites[n]; if (!o) return null; o.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); },
    hasSite: (n) => !!sites[n],
    opacityOf,
    /** Raycast marker đang hiện; trả về tên marker hoặc null */
    pickSite(ndc) {
      const rc = new THREE.Raycaster(); rc.setFromCamera(ndc, stage.camera);
      const hits = rc.intersectObjects([...activeSites].map((n) => markers[n].hit), false);
      return hits.length ? hits[0].object.userData.siteName : null;
    },
    /** Cánh cửa nhĩ phải: góc 0..1 */
    setDoor(open) {
      const d = meshes.ra_free_wall; if (!d || !d.userData.door) return;
      api._doorTarget = open ? 1 : 0; stage.requestRender();
    },
    _door: 0, _doorTarget: 0,
    layers() {
      return names.map((n) => ({ id: n, name: labelOf(n), visible: state[n].visible, opacity: state[n].opacity, danger: roleFor(n) === 'danger' }));
    }
  };

  /* Hoạt họa mở cửa (mượt, nhẹ) */
  stage.onFrame((now) => {
    const d = meshes.ra_free_wall;
    if (!d || !d.userData.door || Math.abs(api._door - api._doorTarget) < 1e-3) return false;
    api._door += (api._doorTarget - api._door) * 0.16;
    if (Math.abs(api._door - api._doorTarget) < 2e-3) api._door = api._doorTarget;
    d.quaternion.setFromAxisAngle(d.userData.door.axis, d.userData.door.max * api._door);
    return true;
  });

  return api;
}

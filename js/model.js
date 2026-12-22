/* ==========================================================================
   EP HEART ATLAS 3D – mô hình, vật liệu theo theme, marker, nhãn nguy hiểm (luồng D)
   Nguồn mô hình: models/heart.glb (luồng E) nếu có; nếu không dùng tim tạm js/heart-proc.js.
   Vật liệu trong GLB trung tính; màu hiển thị do js/theme.js gán theo TÊN MESH.
   ========================================================================== */
import * as THREE from 'three';
import { THEME, specFor, roleOf, siteSpec, DANGER_LABELS, hex } from './theme.js';
import { buildHeart, HEART_CENTER } from './heart-proc.js';
import { MODEL_URL, MARKER_SCALE, MODEL_SIZE, NEIGHBOURS, DANGER_BY_PROC, LOOK, CUTS, FOCUS_DIM_CUT } from './config.js';
import { viewCentre, deriveCuts } from './anchors.js';
import { labelOf, dangerLabel } from './labels-vi.js';

const roleFor = roleOf;

/* Mesh đặc, kín: tham gia tô đặc mặt cắt. Mảnh hở (mốc, vòng van, lá van, vách) thì không. */
const OPEN_ROLES = new Set(['landmark', 'valve', 'septum']);

/* Nhãn 3D cho cấu trúc nguy hiểm: [mesh, vị trí neo (hoặc hàm), nhãn] */
const LABEL_TEXT = (n) => dangerLabel(n, DANGER_LABELS);
const T = (vi) => (window.EPI18N ? window.EPI18N.t(vi) : vi);

const specOf = (name, state) => specFor(name, state);

/* ---------- Viền đứt nét cho cấu trúc nguy hiểm: vỏ lật mặt, bỏ từng sọc theo tọa độ màn hình ---------- */
function outlineMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, clipping: true, transparent: true, depthWrite: false,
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

/* Vẽ chữ nhãn ra canvas → texture. Tách riêng để đổi ngôn ngữ chỉ cần vẽ lại texture (model.relabel) */
function labelTexture(text, fontFamily) {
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
  return { tex, aspect: w / h };
}
/* textFn: hàm trả chữ nhãn theo ngôn ngữ hiện tại (gọi lại khi đổi ngôn ngữ) */
function labelSprite(textFn, fontFamily) {
  const { tex, aspect } = labelTexture(textFn(), fontFamily);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, transparent: true }));
  s.userData.aspect = aspect; s.userData.textFn = textFn; s.scale.set(0.45 * aspect, 0.45, 1); s.renderOrder = 990;   /* nhãn luôn nổi trên cùng: chỉ hiện cho cấu trúc của thủ thuật đang chọn */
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
  /* GLB của luồng E khai báo extras.units = "cm" và dùng đúng hệ trục bệnh nhân của tim tạm: giữ nguyên toạ độ
     để CUTS/SITE_HINTS dùng thẳng. GLB khác: chuẩn hóa tâm về HEART_CENTER, cạnh lớn nhất của phần tim = MODEL_SIZE. */
  if ((gltf.scene.userData || {}).units === 'cm') { group.updateMatrixWorld(true); return { group, meshes, sites, center: HEART_CENTER.clone(), source: 'glb' }; }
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
  group.updateMatrixWorld(true);
  /* GLB: tâm khung nhìn và mặt cắt tính từ mốc của chính mô hình; tim tạm: giá trị chỉnh tay */
  const glb = built.source === 'glb';
  const centre0 = glb ? viewCentre(meshes, built.center) : built.center.clone();
  const derived = glb ? deriveCuts(meshes) : { cuts: CUTS, anchors: {} };
  const look = { ...LOOK, ...(THEME.scene.look || {}) };
  /* Cấu trúc có thể được viền/gắn nhãn: vai trò nguy hiểm hoặc có trong bảng DANGER_BY_PROC */
  const dangerable = new Set(Object.values(DANGER_BY_PROC).flat());
  const font = getComputedStyle(document.documentElement).getPropertyValue('--font').trim() || 'Arial, Helvetica, sans-serif';
  const names = Object.keys(meshes);
  const state = {};               /* name -> {highlighted, dimmed, visible, opacity} */
  let hasFocus = false, clipActive = false, dangerFocus = new Set();
  let focusDim = false, focusDimAll = false, labelMode = 'danger', targetSet = new Set();   /* focusDim: cấu trúc không liên quan mờ hẳn; labelMode: 'target' (khung nhìn thủ thuật) | 'danger' (đã chọn vị trí) */
  const outlines = {}, labels = [], depthPass = {}, changeHooks = [];

  for (const n of names) {
    const m = meshes[n];
    const role = roleFor(n);
    const capped = m.userData.capped != null ? !!m.userData.capped : !OPEN_ROLES.has(role);
    m.userData.capped = capped; m.userData.role = role;
    if (n === 'ra_free_wall') {                /* GLB: extras là JSON thuần, dựng lại trục xoay; gốc xoay của mesh phải ở bản lề */
      const d = m.userData.door || {}, a = d.axis || { x: 0, y: 1, z: 0 };
      m.userData.door = { axis: new THREE.Vector3(a.x, a.y, a.z).normalize(), max: d.max != null ? d.max : -1.75 };
    }
    state[n] = { highlighted: false, dimmed: false, occluding: false, visible: !NEIGHBOURS.includes(n), opacity: 1 };
    m.material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, roughness: look.roughness, metalness: 0,
      clearcoat: look.clearcoat, clearcoatRoughness: look.clearcoatRoughness,
      side: capped ? THREE.FrontSide : THREE.DoubleSide,
      polygonOffset: !capped, polygonOffsetFactor: -1, polygonOffsetUnits: -1
    });
    m.castShadow = m.receiveShadow = false;
    /* Lượt vẽ chỉ ghi chiều sâu cho mesh đang trong suốt: vẽ trước mọi vật trong suốt, nên mỗi điểm ảnh chỉ còn
       một lớp mờ (lớp gần nhất), không lộ chồng chéo các lớp phía sau */
    const dp = new THREE.Mesh(m.geometry, new THREE.MeshBasicMaterial({
      colorWrite: false, depthWrite: true, transparent: true, side: m.material.side,
      polygonOffset: m.material.polygonOffset, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    dp.name = n + '__depth'; dp.renderOrder = -1000; dp.visible = false; dp.raycast = () => {};
    m.add(dp); depthPass[n] = dp;
    if (role === 'danger' || dangerable.has(n)) {
      const o = new THREE.Mesh(m.geometry, outlineMaterial()); o.name = n + '__outline'; o.raycast = () => {};
      /* Vẽ sau lượt chiều sâu (-1000), trước màu của vật trong suốt: phần vỏ nằm sau mặt trước của mesh bị loại, chỉ còn viền ngoài */
      o.renderOrder = -999;
      m.add(o); outlines[n] = o;
    }
  }

  /* Nhãn cho cấu trúc nguy hiểm */
  const addLabel = (mesh, textFn, pos) => {
    const s = labelSprite(textFn, font); s.position.copy(pos); s.userData.mesh = mesh; s.name = 'label_' + mesh;
    group.add(s); labels.push(s);
  };
  const centre = (n) => new THREE.Box3().setFromObject(meshes[n]).getCenter(new THREE.Vector3());
  const topOf = (n, up = 0.9) => { const b = new THREE.Box3().setFromObject(meshes[n]); return new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y + up, (b.min.z + b.max.z) / 2); };
  if (meshes.av_node) addLabel('av_node', () => LABEL_TEXT('av_node'), centre('av_node').add(new THREE.Vector3(-0.9, 1.5, 1.4)));
  if (meshes.his_bundle) addLabel('his_bundle', () => LABEL_TEXT('his_bundle'), centre('his_bundle').add(new THREE.Vector3(1.6, -1.5, 1.5)));
  /* Nhãn thực quản đặt ngang trên nhĩ trái (không đè lên nhĩ trái khi nhìn từ phía sau) */
  if (meshes.esophagus) {
    const e = centre('esophagus'), laTop = meshes.left_atrium ? new THREE.Box3().setFromObject(meshes.left_atrium).max.y : e.y;
    addLabel('esophagus', () => LABEL_TEXT('esophagus'), new THREE.Vector3(e.x, laTop + 1.6, e.z - 0.6));
  }
  if (meshes.phrenic_nerve) {
    const b = new THREE.Box3().setFromObject(meshes.phrenic_nerve), cz = (b.min.z + b.max.z) / 2, yy = b.min.y + (b.max.y - b.min.y) * 0.8;
    addLabel('phrenic_nerve', () => LABEL_TEXT('phrenic_nerve') + ' ' + T('(P)'), new THREE.Vector3(b.min.x - 1.0, yy, cz));
    addLabel('phrenic_nerve', () => LABEL_TEXT('phrenic_nerve') + ' ' + T('(T)'), new THREE.Vector3(b.max.x + 1.0, yy - 1.2, cz));
  }
  for (const n of ['rca', 'lad', 'lcx', 'left_main']) if (meshes[n]) {
    const mid = meshes[n].geometry.attributes.position; const i = Math.floor(mid.count / 2);
    const p = new THREE.Vector3().fromBufferAttribute(mid, i).add(new THREE.Vector3(0, 0.7, 0.9));
    addLabel(n, () => LABEL_TEXT(n), p);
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
    const haloMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide });
    const halo = new THREE.Mesh(markerGeo, haloMat); halo.name = n + '__halo'; halo.visible = false; halo.raycast = () => {};
    const hit = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ visible: false })); hit.scale.setScalar(1);
    hit.userData.siteName = n; hit.name = n + '__hit';
    root.add(ball, halo, ghost, hit);
    markers[n] = { root, ball, halo, ghost, hit, mat, ghostMat, haloMat };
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
      k.ghostMat.color.setHex(spec.ghost != null ? spec.ghost : spec.color); k.ghostMat.opacity = sel ? 0.4 : 0.3;
      /* Viền trắng quanh vị trí đang chọn (THEME.site.selected.halo) */
      k.halo.visible = spec.halo != null;
      if (k.halo.visible) { k.haloMat.color.setHex(spec.halo); k.halo.scale.setScalar(r * (spec.haloScale || 1.45)); }
    }
    stage.requestRender();
  }

  /* Khi có mặt cắt, cấu trúc bị làm mờ vẫn phải đủ rõ để đọc mặt cắt: sàn độ mờ THEME.dim.opacityCut */
  /* Có thủ thuật đang chọn: cấu trúc không liên quan vẫn ĐẶC, trừ cấu trúc nằm giữa camera và cấu trúc được làm nổi /
     vị trí triệt đốt (occluding, tính lại khi camera dừng): mờ ở mức ≥ THEME.dim.opacityCut. */
  const opacityOf = (name) => {
    const s = state[name];
    /* Chế độ làm nổi: cấu trúc không liên quan mờ hẳn (không phụ thuộc camera); có mặt cắt thì không mờ quá FOCUS_DIM_CUT */
    if (focusDim && hasFocus && s.dimmed && !NEIGHBOURS.includes(name) && (focusDimAll || roleFor(name) !== 'danger')) {
      const o = roleFor(name) === 'danger' ? THEME.dim.opacity : specOf(name, { dimmed: true }).opacity;
      return (clipActive ? Math.max(o, FOCUS_DIM_CUT) : o) * s.opacity;
    }
    const plain = specOf(name, {}).opacity;
    /* Thực quản, thần kinh hoành nằm ngoài tim, một lớp mỏng: khi chắn thì mờ hẳn (THEME.dim.opacity) để thấy nhĩ trái phía sau */
    const base = !s.occluding ? plain : NEIGHBOURS.includes(name) ? THEME.dim.opacity : Math.max(THEME.dim.opacity, THEME.dim.opacityCut);
    return base * s.opacity;
  };
  function paint(name) {
    const m = meshes[name], s = state[name];
    const spec = specOf(name, { highlighted: s.highlighted, dimmed: s.dimmed });
    const mat = m.material, op = opacityOf(name);
    mat.color.setHex(spec.color); mat.roughness = s.highlighted ? spec.roughness : look.roughness;
    const tr = op < 1 || clipActive;
    if (mat.transparent !== tr) { mat.transparent = tr; mat.needsUpdate = true; }
    mat.opacity = op; mat.depthWrite = op >= 0.5;
    m.visible = s.visible;
    depthPass[name].visible = s.visible && op < 1 && !clipActive;
    if (outlines[name]) outlines[name].visible = s.visible && dangerFocus.has(name);
  }
  function paintAll() {
    names.forEach(paint);
    const vis = (n) => state[n] && state[n].visible;
    labels.forEach((l) => {
      const n = l.userData.mesh;
      l.userData.want = vis(n) && (labelMode === 'target' ? targetSet.has(n) : dangerFocus.has(n)) && (labelMode === 'target' || !l.userData.targetOnly);
      l.visible = l.userData.want;
    });
    stage.requestRender();
  }
  paintAll();

  const api = {
    root: group, meshes, sites, names, center: centre0, source: built.source, state, markers, labels,
    cuts: derived.cuts, anchors: derived.anchors,
    /** Viền đứt nét + nhãn chỉ cho các cấu trúc nguy hiểm này; cấu trúc lân cận (thực quản, thần kinh hoành) hiện theo.
        null/[]: không viền, không nhãn, ẩn lại cấu trúc lân cận. */
    setDangerFocus(list) {
      const next = new Set((list || []).filter((n) => meshes[n]));
      for (const n of NEIGHBOURS) if (state[n]) {
        if (next.has(n)) state[n].visible = true;
        else if (dangerFocus.has(n)) state[n].visible = false;
      }
      dangerFocus = next;
      paintAll();
    },
    get dangerFocus() { return [...dangerFocus]; },
    /** Tính lại cấu trúc che khuất từ vị trí camera hiện tại (gọi khi camera dừng, cửa nhĩ phải mở/đóng xong) */
    updateOcclusion,
    onChange(f) { changeHooks.push(f); },
    /** Cấu trúc không làm nổi mờ hẳn (khung nhìn thủ thuật). Tắt: chỉ làm mờ cấu trúc che khuất.
        dimDanger: mờ cả cấu trúc nguy hiểm (mạch vành, nút, bó His) không được chọn (chế độ Tổng quan). */
    setFocusDim(on, dimDanger = false) { focusDim = !!on; focusDimAll = !!on && !!dimDanger; paintAll(); changeHooks.forEach((f) => f()); },
    /** Nhãn khung nhìn thủ thuật: list tên mesh theo thứ tự ưu tiên; mode 'target' hiện các nhãn này, 'danger' hiện nhãn cấu trúc nguy hiểm. */
    setLabels(mode, list) {
      labelMode = mode === 'target' ? 'target' : 'danger';
      if (list) {
        targetSet = new Set(list.filter((n) => meshes[n]));
        for (const n of targetSet) if (!labels.some((l) => l.userData.mesh === n)) {
          const sp = labelSprite(() => LABEL_TEXT(n), font); sp.position.copy(centre(n)); sp.userData.mesh = n; sp.userData.targetOnly = true; sp.name = 'label_' + n;
          group.add(sp); labels.push(sp); lastK = 0;
        }
        labels.forEach((l) => { l.userData.rank = [...targetSet].indexOf(l.userData.mesh); });
      }
      paintAll();
    },
    /** Vẽ lại chữ mọi nhãn 3D theo ngôn ngữ hiện tại (gọi khi đổi ngôn ngữ) */
    relabel() {
      for (const l of labels) {
        const { tex, aspect } = labelTexture(l.userData.textFn(), font);
        l.material.map.dispose(); l.material.map = tex; l.material.needsUpdate = true; l.userData.aspect = aspect;
      }
      lastK = 0; stage.requestRender();
    },
    /** Làm nổi (navy) danh sách cấu trúc; phần còn lại làm mờ. null: bỏ nhấn mạnh. */
    setHighlight(list) {
      const set = new Set(list || []);
      hasFocus = set.size > 0;
      for (const n of names) {
        state[n].highlighted = set.has(n);
        state[n].dimmed = hasFocus && !set.has(n);
      }
      sampleCache = null; updateOcclusion(); paintAll();
    },
    setVisible(n, v) { if (state[n]) { state[n].visible = !!v; paintAll(); } },
    setOpacity(n, v) { if (state[n]) { state[n].opacity = v; paintAll(); } },
    setClipActive(on) { clipActive = on; paintAll(); },
    /** Hiện các marker của một thủ thuật (danh sách tên marker); selected: marker đang chọn (đỏ) */
    setSites(list, selected = null) {
      activeSites = new Set((list || []).filter((n) => sites[n]));
      selectedSite = selected && sites[selected] ? selected : null;
      paintMarkers(); updateOcclusion();
    },
    selectSite(n) { selectedSite = n && sites[n] ? n : null; paintMarkers(); updateOcclusion(); },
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

  /* ---------- Cấu trúc che khuất: tia từ camera tới các điểm mẫu của cấu trúc được làm nổi và vị trí triệt đốt ---------- */
  const rc = new THREE.Raycaster(), tmp = new THREE.Vector3();
  const samplesOf = (n) => {
    const m = meshes[n], pos = m.geometry.attributes.position, out = [centre(n)];
    m.updateWorldMatrix(true, false);
    for (let k = 1; k <= 4; k++) out.push(new THREE.Vector3().fromBufferAttribute(pos, Math.floor(pos.count * k / 5)).applyMatrix4(m.matrixWorld));
    return out;
  };
  let sampleCache = null;
  function updateOcclusion() {
    const before = names.map((n) => state[n].occluding).join();
    names.forEach((n) => { state[n].occluding = false; });
    if (hasFocus) {
      if (!sampleCache) sampleCache = names.filter((n) => state[n].highlighted && state[n].visible && !NEIGHBOURS.includes(n)).flatMap(samplesOf);
      const pts = sampleCache.slice();
      const siteList = selectedSite ? [selectedSite] : [...activeSites];
      for (const n of siteList) pts.push(api.sitePosition(n));
      /* Thực quản, thần kinh hoành: kể cả khi được làm nổi vẫn mờ đi nếu chắn tim */
      const cand = names.filter((n) => (state[n].dimmed || NEIGHBOURS.includes(n)) && state[n].visible).map((n) => meshes[n]);
      const eye = stage.camera.position;
      for (const p of pts) {
        const d = tmp.copy(p).sub(eye).length();
        rc.set(eye, tmp.normalize()); rc.far = d - 0.15;
        for (const h of rc.intersectObjects(cand.filter((m) => !state[m.name].occluding), false)) state[h.object.name].occluding = true;
      }
      /* Vị trí đang chọn phải luôn thấy được: cấu trúc được làm nổi che nó (vd. thành nhĩ trái khi marker nằm mặt trong) cũng mờ đi */
      if (selectedSite) {
        const p = api.sitePosition(selectedSite), d = tmp.copy(p).sub(eye).length();
        rc.set(eye, tmp.normalize()); rc.far = d - 0.15;
        const all = names.filter((n) => state[n].visible && !state[n].occluding).map((n) => meshes[n]);
        for (const h of rc.intersectObjects(all, false)) state[h.object.name].occluding = true;
      }
    }
    if (names.map((n) => state[n].occluding).join() !== before) { paintAll(); changeHooks.forEach((f) => f()); }
  }
  stage.onSettle(updateOcclusion);

  /* Nhãn giữ cỡ chữ ổn định trên màn hình (~LABEL_PX px chiều cao khung nhãn) ở mọi mức zoom.
     Điện thoại (khung 3D hẹp): nhãn nhỏ hơn một chút, hơi trong, tối đa LABELS_MAX_PHONE nhãn (ưu tiên nhãn gần vị trí đang chọn)
     và nhãn dạt ra ngoài khối tim (mép nhãn chạm điểm neo) để không phủ lên giải phẫu. */
  const LABEL_PX_DESKTOP = 24, LABEL_PX_PHONE = 21, PHONE_W = 600, LABELS_MAX_PHONE = 3, PHONE_OPACITY = 0.86;
  const cam = stage.camera, ctl = stage.controls, heartC = new THREE.Vector3();
  let lastK = 0;
  stage.onFrame(() => {
    if (!labels.length) return false;
    const hpx = stage.renderer.domElement.clientHeight || 1, wpx = stage.renderer.domElement.clientWidth || 1;
    const phone = wpx < PHONE_W, LABEL_PX = phone ? LABEL_PX_PHONE : LABEL_PX_DESKTOP;
    const k = cam.position.distanceTo(ctl.target) * 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) / hpx * LABEL_PX;
    let changed = false;
    if (Math.abs(k - lastK) >= 1e-3) { lastK = k; changed = true; for (const l of labels) l.scale.set(k * l.userData.aspect, k, 1); }
    /* Nhãn không được che vị trí đang chọn và không chồng lên nhau: xét lần lượt (thứ tự tạo = ưu tiên; trên điện thoại ưu tiên
       nhãn gần vị trí đang chọn), nhãn nào có khung chồng lên marker đỏ hoặc lên nhãn đã đặt (trên màn hình) thì tạm ẩn. */
    const sp = selectedSite ? api.sitePosition(selectedSite).project(cam) : null;
    const hc = heartC.copy(centre0).applyMatrix4(group.matrixWorld).project(cam);
    const placed = [], PAD = 4;
    if (sp) placed.push({ x: sp.x * wpx / 2, y: sp.y * hpx / 2, w: 36, h: 36 });
    const anchor = (l) => l.position.clone().applyMatrix4(group.matrixWorld).project(cam);
    const order = phone && sp
      ? labels.map((l) => { const q = anchor(l); return [l, Math.hypot((q.x - sp.x) * wpx, (q.y - sp.y) * hpx)]; }).sort((u, v) => u[1] - v[1]).map((u) => u[0])
      : labelMode === 'target' ? labels.slice().sort((u, v) => (u.userData.rank ?? 99) - (v.userData.rank ?? 99)) : labels;
    let shown = 0;
    for (const l of order) {
      let show = !!l.userData.want;
      const op = phone ? PHONE_OPACITY : 1;
      if (l.material.opacity !== op) { l.material.opacity = op; changed = true; }
      if (show) {
        const q = anchor(l), w = LABEL_PX * l.userData.aspect;
        /* phone: dạt ra phía ngoài tim so với tâm tim trên màn hình */
        let side = phone ? (q.x >= hc.x ? 1 : -1) : 0;
        /* nếu nhãn tràn ra ngoài mép khung thì đổi sang phía còn lại */
        const fits = (sd) => Math.abs(q.x * wpx / 2 + sd * 1.1 * w) <= wpx / 2 - 2;
        if (side && !fits(side) && fits(-side)) side = -side;
        const clipped = side && !fits(side);
        const cx = side ? 0.5 - side * 0.58 : 0.5;
        if (l.center.x !== cx) { l.center.set(cx, 0.5); changed = true; }
        const r = { x: q.x * wpx / 2 + side * w / 2, y: q.y * hpx / 2, w, h: LABEL_PX };
        show = q.z < 1 && !clipped && !(phone && shown >= LABELS_MAX_PHONE)
          && !placed.some((o) => Math.abs(o.x - r.x) * 2 < o.w + r.w + PAD && Math.abs(o.y - r.y) * 2 < o.h + r.h + PAD);
        if (show) { placed.push(r); shown++; }
      }
      if (l.visible !== show) { l.visible = show; changed = true; }
    }
    return changed;
  });

  /* Hoạt họa mở cửa (mượt, nhẹ) */
  stage.onFrame((now) => {
    const d = meshes.ra_free_wall;
    if (!d || !d.userData.door || Math.abs(api._door - api._doorTarget) < 1e-3) return false;
    api._door += (api._doorTarget - api._door) * 0.16;
    if (Math.abs(api._door - api._doorTarget) < 2e-3) { api._door = api._doorTarget; setTimeout(updateOcclusion, 0); }
    d.quaternion.setFromAxisAngle(d.userData.door.axis, d.userData.door.max * api._door);
    return true;
  });

  return api;
}

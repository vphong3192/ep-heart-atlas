/* ==========================================================================
   EP HEART ATLAS 3D – gắn scene vào khung giao diện của luồng F (luồng D)
   Lắng nghe sự kiện "ep:*" (docs/ui-spec.md mục 7) và đẩy dữ liệu qua window.EPUI.
   Không đặt màu/font/bố cục: giao diện do css/ và khung index.html của F.
   ========================================================================== */
import * as THREE from 'three';
import { createStage } from './scene.js';
import { loadModel } from './model.js';
import { createClipper } from './clipping.js';
import { PROCEDURES, VIEWS, CUTS, SITE_HINTS, CONTENT_DIR, USE_GLB, DANGER_BY_PROC, TARGET_LABELS, RA_OPEN } from './config.js';
import { loadProcedures, loadStructureTexts, figuresFor, extraFiguresFor, asText, tipLine, cameraSpec, cutSpec } from './content.js';
import { createOverview } from './overview.js';
import { labelOf } from './labels-vi.js';

const $ = (s, r) => (r || document).querySelector(s);
const T = (vi, vars) => window.EPI18N.t(vi, vars);       /* js/i18n.js: tiếng Việt là khóa, bản tiếng Anh ở js/i18n-en.js */
const params = new URLSearchParams(location.search);
const PREVIEW = params.get('preview') === '1';
const DIR = params.get('content') || CONTENT_DIR;
const DEG = Math.PI / 180;

const state = { procId: null, siteId: null, view: null, content: new Map(), door: false, texts: new Map() };
let stage, model, clipper, overview, lastFly = null, booted = false, langToken = 0;

/* Mọi lệnh bay camera đi qua đây để có thể bay lại khi bảng nội dung đổi nấc (khung nhìn khả dụng thay đổi) */
function flyCam(optsFn, instant = false) { lastFly = optsFn; stage.flyTo(optsFn(), instant); if (overview && !instant) overview.markMoving(1100); }

function fail(msg) {
  const p = $('#viewport-placeholder');
  if (p) { p.hidden = false; p.textContent = T(msg); }
  console.error('[EP]', msg);
}

async function boot() {
  const mount = $('#canvas-mount'), bootLang = window.EPI18N.lang;
  try { stage = createStage(mount); }
  catch (e) { fail('Trình duyệt này không bật được WebGL nên chưa hiện được mô hình 3D.'); return; }

  EPUI.renderProcedureList(PROCEDURES.map((p) => ({ id: p.id, name: T(p.name), sub: T(p.sub), number: p.number })), null);
  model = await loadModel(stage, { tryGlb: params.get('model') === 'glb' || (USE_GLB && params.get('model') !== 'proc') });
  clipper = createClipper(stage, model);
  model.onChange(() => { if (clipper.active) clipper.refresh(); });
  overview = createOverview({
    stage, model, clipper, flyCam, placeDefault,
    getContent: () => state.content, getTexts: () => state.texts, setDanger,
    setView: (v) => { state.view = v; EPUI.setActiveView(v); }
  });
  window.EP = { stage, model, clipper, state, THREE, overview };   /* tay nắm gỡ lỗi/kiểm thử */

  EPUI.renderLayers(model.layers());
  EPUI.setReady(true);
  overview.renderList();
  placeDefault(true);
  wire();
  updateInset();
  stage.controls.addEventListener('start', () => { state.view = null; EPUI.setActiveView(null); });

  state.content = await loadProcedures(DIR, PREVIEW);
  /* Danh sách thủ thuật: chỉ gắn nhãn "Bản nháp" ở chế độ xem trước */
  renderProcedureList();
  state.texts = await loadStructureTexts(DIR, PREVIEW, params.get('structures'));
  const first = params.get('procedure');
  if (first) selectProcedure(first, params.get('site'));
  else if (params.get('structure')) {      /* mở thẳng một cấu trúc ở chế độ Tổng quan (kiểm thử, liên kết) */
    if (params.get('peel')) overview.setPeel(Number(params.get('peel')), { fly: false });
    overview.select(params.get('structure'), { fly: false });
  } else if (params.get('peel')) overview.setPeel(Number(params.get('peel')));
  document.documentElement.dataset.sceneReady = 'true';
  booted = true;
  if (window.EPI18N.lang !== bootLang) applyLanguage();       /* đổi ngôn ngữ trong lúc đang nạp */
}

/* Danh sách thủ thuật (thanh trái / menu): tên theo ngôn ngữ; chỉ gắn nhãn "Bản nháp" ở chế độ xem trước */
function renderProcedureList() {
  EPUI.renderProcedureList(PROCEDURES.map((p) => {
    const c = state.content.get(p.id);
    return { id: p.id, name: T(p.name), sub: T(p.sub), number: p.number, draft: !!(PREVIEW && c && c.data && c.draft) };
  }), state.procId);
}

/* Đổi ngôn ngữ (nút VI | EN ở màn hình chính): nạp lại nội dung theo ngôn ngữ mới, vẽ lại mọi chữ do JS dựng, rồi về Tổng quan
   (nút chỉ có ở màn hình chính nên không mất chỗ đang xem). Chuỗi chưa có bản tiếng Anh thì hiện tiếng Việt. */
async function applyLanguage() {
  const mine = ++langToken;
  const [content, texts] = await Promise.all([loadProcedures(DIR, PREVIEW), loadStructureTexts(DIR, PREVIEW, params.get('structures'))]);
  if (mine !== langToken) return;                       /* đã đổi tiếp trong lúc nạp */
  state.content = content; state.texts = texts;
  model.relabel();
  EPUI.renderLayers(model.layers());
  overview.renderList();
  state.procId = null; state.siteId = null;
  EPUI.showOverview();
  enterOverview();
  renderProcedureList();
}

/* ---------- Camera ---------- */
function viewDir(view, az, el) {
  let d = VIEWS[view] ? VIEWS[view].dir.clone() : VIEWS.ap.dir.clone();
  if (az != null || el != null) {
    const a = (az || 0) * DEG, e = (el || 0) * DEG;
    d = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  }
  return d;
}
function goView(view, { instant = false, target, dist, zoom = 1, az, el } = {}) {
  flyCam(() => ({ target: target || model.center, dir: viewDir(view, az, el), dist: (dist || stage.fitDistance()) * zoom }), instant);
}
function placeDefault(instant) {
  state.view = 'ap'; EPUI.setActiveView('ap');
  goView('ap', { instant });
}
function applyCamera(spec, { instant = false } = {}) {
  const c = cameraSpec(spec);
  if (!c) { placeDefault(instant); return; }
  /* azimuth/elevation riêng → hướng nhìn không phải góc chuẩn: không sáng nút nào, nhãn góc chiếu ghi "—" */
  const custom = c.azimuth != null || c.elevation != null;
  const v = custom ? null : (c.view && VIEWS[c.view] ? c.view : 'ap');
  state.view = v; EPUI.setActiveView(v);
  goView(v || 'ap', {
    instant, az: c.azimuth, el: c.elevation,
    target: c.target ? new THREE.Vector3(...c.target) : null, dist: c.dist
  });
}

/* ---------- Mặt cắt ---------- */
function syncCutUI(preset, offset = 0.5) {
  const r = document.querySelector(`input[name="cut"][value="${preset || 'none'}"]`);
  if (r) r.checked = true;
  const s = $('#cut-slider');
  s.value = String(Math.round(offset * 100));
  s.disabled = !preset || preset === 'none';
  const f = $('#cut-free'); f.checked = false;
  EPUI.setCut(preset || 'none', offset);
}
function applyCut(preset, offset = 0.5, { fly = true } = {}) {
  if (!preset || preset === 'none' || !(model.cuts || CUTS)[preset]) { clipper.clear(); syncCutUI('none'); syncMarkerClip(); return; }
  clipper.setPreset(preset); clipper.setOffset(offset); syncCutUI(preset, offset); syncMarkerClip();
  if (fly) flyToCut();
}
/* Camera nhìn vào mặt cắt từ phía bị cắt bỏ */
function flyToCut() {
  const p = clipper.pose(); if (!p) return;
  state.view = null; EPUI.setActiveView(null);
  flyCam(() => ({ target: p.p.clone().lerp(model.center, 0.5), dir: p.n.clone().negate(), dist: stage.fitDistance() * 0.82 }));
}
/* Marker không bị cắt nên nếu nằm phía bị cắt bỏ sẽ lơ lửng ngoài tim, còn nếu chìm sâu sau mặt cắt tô đặc thì không thấy.
   Mặt cắt có cờ snap (ngang gốc ĐM chủ): luôn dịch mặt phẳng qua vị trí đang chọn. Mặt cắt khác: chỉ dịch khi marker bị cắt bỏ. */
function snapCutToSite(pos) {
  const d = clipper.distanceTo(pos);
  if (d == null || !(clipper.snaps || d < 0.05)) return;
  const v = clipper.snapTo(pos);
  const s = $('#cut-slider'); if (s && v != null) s.value = String(Math.round(v * 100));
}
/* Mặt cắt có cờ snap: marker bị cắt bỏ cùng mô (không lơ lửng ngoài tim); vị trí đang chọn luôn nằm trên mặt cắt nên không bị cắt */
function syncMarkerClip() {
  const on = clipper.active && clipper.snaps;
  for (const [n, k] of Object.entries(model.markers)) {
    const planes = on && n !== state.siteId ? [clipper.plane] : null;
    for (const m of [k.mat, k.ghostMat, k.haloMat]) { if ((m.clippingPlanes || null) !== planes) { m.clippingPlanes = planes; m.needsUpdate = true; } }
  }
  stage.requestRender();
}
function setDoor(open) {
  state.door = !!open; model.setDoor(open); $('#ra-door').checked = !!open; EPUI.setDoor(!!open);
}

/* ---------- Thủ thuật / vị trí ---------- */
function resetScene() {
  overview.reset();
  model.setHighlight(null); model.setFocusDim(false); model.setLabels('danger', []); model.setSites([], null); setDanger(null); setDoor(false); applyCut('none', 0.5, { fly: false });
}
/* Viền + nhãn cấu trúc nguy hiểm theo thủ thuật; thực quản/thần kinh hoành hiện theo, đồng bộ lại bảng Lớp */
function setDanger(list) {
  model.setDangerFocus(list);
  EPUI.renderLayers(model.layers());
}
function selectProcedure(id, siteId) {
  const meta = PROCEDURES.find((p) => p.id === id); if (!meta) return;
  state.procId = id; state.siteId = null;
  EPUI.selectProcedureItem(id);
  resetScene();
  setTimeout(() => updateInset(true), 60);     /* thanh công cụ Tổng quan ẩn đi: trả lại đáy khung 3D */
  const c = state.content.get(id);
  const dz = c && c.visible && c.data && Array.isArray(c.data.danger) ? c.data.danger : DANGER_BY_PROC[id];
  setDanger(dz || null);
  if (!c || !c.visible || !c.data) {
    EPUI.showProcedure({
      kicker: T('Thủ thuật {n}', { n: meta.number }), title: T(meta.name),
      overview: c && c.data ? T('Nội dung thủ thuật này đang chờ chủ dự án duyệt nên chưa hiển thị.') : T('Nội dung thủ thuật này đang được soạn.'),
      sites: []
    });
    placeDefault(false);
    return;
  }
  const d = c.data;
  const hl = (d.highlight || []).filter((n) => { if (!model.meshes[n]) { console.warn('[EP] highlight: không có mesh', n); return false; } return true; });
  model.setHighlight(hl.length ? hl : null);
  model.setFocusDim(hl.length > 0);
  model.setLabels('target', TARGET_LABELS[id] || hl.filter((n) => !(DANGER_BY_PROC[id] || []).includes(n)).slice(0, 4));
  const sites = (d.sites || []).filter((s) => { if (!model.hasSite(s.marker)) { console.warn('[EP] marker không có trong mô hình:', s.marker); return false; } return true; });
  model.setSites(sites.map((s) => s.marker), null);
  EPUI.showProcedure({
    kicker: T('Thủ thuật {n}', { n: meta.number }) + (c.draft ? ' · ' + T('bản nháp') : ''),
    title: d.title || d.name || T(meta.name), overview: asText(d.overview),
    sites: sites.map((s, i) => ({ id: s.marker, number: i + 1, name: s.name || s.label || asText(s.title), sub: s.sub || '' }))
  });
  applyCamera(d.camera);
  const cs = cutSpec(d.cut); if (cs) applyCut(cs.preset, cs.offset);
  if (siteId) selectSite(siteId);
}
async function selectSite(markerId) {
  const c = state.content.get(state.procId);
  const d = c && c.data; if (!d) return;
  const s = (d.sites || []).find((x) => x.marker === markerId); if (!s) return;
  state.siteId = markerId;
  overview.clearTip();
  model.selectSite(markerId);
  model.setLabels('danger');
  const proc = PROCEDURES.find((p) => p.id === state.procId);
  const figures = [...await figuresFor(s.atlas, { preview: PREVIEW }), ...extraFiguresFor(s.extra_figures)];
  if (state.siteId !== markerId) return;                 /* người dùng đã chọn vị trí khác */
  EPUI.showSite({
    kicker: `${T(proc.name)} · ${s.name || labelOf(markerId.replace(/^site_/, ''))}`,
    title: asText(s.title), figures,
    anatomy: asText(s.anatomy), approach: asText(s.approach),
    tips: (s.tips || []).map(tipLine), pitfalls: (s.pitfalls || []).map(tipLine),
    refs: (s.refs || []).map(asText)
  });
  /* camera: JSON > gợi ý mặc định > giữ hướng nhìn, tiến gần */
  const pos = model.sitePosition(markerId), hint = SITE_HINTS[markerId] || {};
  const hasCam = !!s.camera, cs = cutSpec(s.cut);
  if (cs) applyCut(cs.preset, cs.offset, { fly: !hasCam });
  else if (clipper.active) snapCutToSite(pos);
  syncMarkerClip();
  if (s.door != null) setDoor(!!s.door); else if (!cs && hint.door) setDoor(true);
  if (hasCam) { applyCamera(s.camera); return; }
  if (cs) return;
  const cur = stage.current();
  const v = hint.view && VIEWS[hint.view];
  const dir = hint.dir ? new THREE.Vector3(...hint.dir).normalize() : (v ? v.dir : cur.dir);
  const target = hint.target ? new THREE.Vector3(...hint.target) : pos.clone().lerp(model.center, 0.35);
  flyCam(() => ({ target, dir, dist: stage.fitDistance() * (hint.zoom || 0.73) }));
  if (v || hint.dir) { state.view = v ? hint.view : null; EPUI.setActiveView(state.view); }
}
/* Khung nhìn của thủ thuật: camera JSON, rồi (nếu có mặt cắt mặc định) camera bay tới nhìn mặt cắt, giống lúc mới chọn thủ thuật */
function showProcedureView() {
  const c = state.content.get(state.procId);
  if (!c || !c.data) { placeDefault(false); return; }
  applyCamera(c.data.camera);
  const cs = cutSpec(c.data.cut);
  if (cs) applyCut(cs.preset, cs.offset); else applyCut('none', 0.5, { fly: false });
}
function backToProcedure() {
  state.siteId = null; model.selectSite(null); model.setLabels('target');
  setDoor(false); showProcedureView();
}

/* ---------- Chế độ Tổng quan (mặc định): cảnh tim nguyên vẹn ---------- */
function enterOverview() {
  state.procId = null; state.siteId = null;
  resetScene();
  placeDefault(false);
  setTimeout(() => updateInset(true), 60);
}

/* ---------- Bảng nội dung che đáy khung 3D ---------- */
function updateInset(refly = false) {
  const panel = $('#panel'), vp = $('#viewport'), tb = $('#toolbar'), tov = $('#toolbar-overview');
  let bottom = 0, top = 0;
  const desktop = window.matchMedia('(min-width: 900px)').matches;
  if (panel && vp) {
    const vr = vp.getBoundingClientRect();
    if (!desktop) {
      const pr = panel.getBoundingClientRect(), tr = tb.getBoundingClientRect();
      bottom = panel.dataset.sheet === 'full' ? 0 : Math.max(0, vr.bottom - Math.max(pr.top, vr.top));
      top = Math.max(0, tr.bottom - vr.top);
    }
    /* Chế độ Tổng quan: thanh công cụ cắt/mở/bóc lớp nằm cuối khung 3D (điện thoại: ngay trên bảng trượt), chừa chỗ để không che mỏm tim */
    if (tov && $('#app').dataset.mode === 'overview') {
      const r = tov.getBoundingClientRect();
      if (r.height > 0 && tov.offsetParent) bottom = Math.max(bottom, Math.max(0, vr.bottom - r.top));
    }
  }
  const changed = stage.setInsets(bottom, top);
  if (refly && changed && lastFly) stage.flyTo(lastFly(), false);
}

/* ---------- Gắn sự kiện ---------- */
function wire() {
  const inOverview = () => $('#app').dataset.mode === 'overview';
  const on = (n, f) => document.addEventListener('ep:' + n, (e) => f(e.detail));
  on('select-procedure', ({ id }) => selectProcedure(id));
  on('lang', () => { if (booted) applyLanguage(); });
  on('overview', enterOverview);
  on('select-structure', ({ id }) => overview.select(id));
  on('back-to-overview', () => overview.deselect({ ui: false }));
  on('close-tip', () => overview.clearTip());
  on('peel', ({ step }) => overview.setPeel(step));
  on('select-site', ({ id }) => selectSite(id));
  on('back-to-procedure', backToProcedure);
  on('view', ({ view }) => { state.view = view; goView(view); });
  on('autorotate', ({ on: v }) => { stage.controls.autoRotate = v; stage.requestRender(); overview.markMoving(v ? 0 : 1100); });
  on('reset-view', () => {
    const c = state.content.get(state.procId);
    if (!c || !c.data) { placeDefault(false); if (clipper.active) flyToCut(); return; }
    applyCamera(c.data.camera);
    if (clipper.active) flyToCut();       /* đang có mặt cắt: "Đặt lại" đưa camera về nhìn vào mặt cắt như lúc mới chọn thủ thuật */
  });
  on('cut', ({ preset }) => applyCut(preset));
  on('cut-offset', ({ value }) => clipper.setOffset(value));
  on('cut-free', ({ on: v }) => clipper.setFree(v));
  on('layer', ({ id, visible, opacity }) => {
    if (visible != null) model.setVisible(id, visible);
    if (opacity != null) model.setOpacity(id, opacity);
    clipper.refresh();
  });
  on('door', ({ open }) => {
    state.door = open; model.setDoor(open);
    /* Tổng quan: mở cửa thì nhìn từ bên phải bệnh nhân để thấy trong nhĩ phải; đóng cửa thì về AP (trừ khi đang có mặt cắt, hoặc đã bóc lớp) */
    if (!inOverview() || clipper.active || overview.peelStep) return;
    if (open) { flyCam(() => ({ target: new THREE.Vector3(...RA_OPEN.target), dir: new THREE.Vector3(...RA_OPEN.dir).normalize(), dist: stage.fitDistance() * RA_OPEN.zoom })); state.view = null; EPUI.setActiveView(null); }
    else placeDefault(false);
  });
  on('sheet', () => { updateInset(); setTimeout(() => updateInset(true), 380); });
  on('start', () => setTimeout(() => updateInset(true), 60));
  window.addEventListener('resize', () => setTimeout(() => updateInset(true), 80));
  window.matchMedia('(min-width: 900px)').addEventListener('change', () => updateInset(true));
  stage.onPick((ndc) => {
    if (inOverview()) { overview.pick(ndc); return; }
    const n = model.pickSite(ndc);
    if (n && state.procId) {
      const li = document.querySelector(`#site-list [data-site="${n}"]`);
      if (li) li.click(); else selectSite(n);
    } else if (state.procId) overview.pickTip(ndc);        /* chạm cấu trúc khác: chú giải nhanh ở đầu bảng nội dung */
  }, (ndc) => { stage.domElement.style.cursor = (inOverview() ? overview.hover(ndc) : (model.pickSite(ndc) || overview.hover(ndc))) ? 'pointer' : ''; });
}

/* Đếm lượt truy cập (GoatCounter, js/analytics.js). Nạp tách rời: lỗi hay bị chặn thì app vẫn chạy bình thường. */
import('./analytics.js').then((m) => m.initAnalytics()).catch(() => {});

if (!window.EPUI) console.error('[EP] Thiếu window.EPUI: khối SHELL của index.html chưa chạy.');
boot().catch((e) => { fail(T('Không khởi tạo được cảnh 3D:') + ' ' + e.message); });

/* ==========================================================================
   EP HEART ATLAS 3D – chế độ Tổng quan: chọn cấu trúc, bóc lớp, nhãn nối vào cấu trúc (luồng D)
   Giao diện (panel, thanh công cụ, nhãn) do luồng F (EPUI, docs/ui-spec.md mục 11); ở đây chỉ nối với cảnh 3D.
   Dữ liệu nhóm cấu trúc và các bước bóc lớp: js/structures.js. Nội dung chú giải: content/structures.json (luồng B).
   Mặt cắt và cửa nhĩ phải dùng lại logic của app.js (ep:cut, ep:door).
   ========================================================================== */
import * as THREE from 'three';
import { STRUCTURE_GROUPS, PEEL_STEPS } from './structures.js';
import { PROCEDURES, DANGER_BY_PROC } from './config.js';
import { labelOf } from './labels-vi.js';

const T = (vi, vars) => window.EPI18N.t(vi, vars);

const DESKTOP = '(min-width: 900px)';
const isOverview = () => document.getElementById('app').dataset.mode === 'overview';

/**
 * @param {object} ctx  stage, model, clipper, getContent() -> Map thủ thuật, getTexts() -> Map chú giải,
 *                      flyCam(optsFn), placeDefault(), setDanger(list)
 */
export function createOverview(ctx) {
  const { stage, model, clipper } = ctx;

  /* Chỉ giữ cấu trúc có mesh trong mô hình đang nạp (tim tạm thiếu vài mesh) */
  /* name (tiếng Việt) là khóa dịch: dùng T(name) khi hiển thị (js/i18n-en.js) */
  const groups = STRUCTURE_GROUPS.map((g) => ({
    name: g.name,
    items: g.items.map((it) => ({ ...it, group: g.name, meshes: it.meshes.filter((n) => model.meshes[n]) })).filter((it) => it.meshes.length)
  })).filter((g) => g.items.length);
  const byId = new Map(), ofMesh = new Map();
  for (const g of groups) for (const it of g.items) { byId.set(it.id, it); for (const n of it.meshes) ofMesh.set(n, it.id); }

  let sel = null, tip = null, peelStep = 0, peelHidden = new Set(), moving = false, moveTimer = 0, hoverAt = 0, hoverHit = false;

  /* ---------- Tia (bấm chọn, nhãn): bỏ qua phần bị cắt, coi mọi mesh là hai mặt để chọn được mặt cắt tô đặc ---------- */
  const rc = new THREE.Raycaster();
  function withRaycast(fn) {
    const list = model.names.filter((n) => model.state[n].visible).map((n) => model.meshes[n]);
    const saved = list.map((m) => m.material.side);
    list.forEach((m) => { m.material.side = THREE.DoubleSide; });
    try { return fn(list); } finally { list.forEach((m, i) => { m.material.side = saved[i]; }); }
  }
  function cast(list) {
    let hits = rc.intersectObjects(list, false);
    if (clipper.active) hits = hits.filter((h) => clipper.plane.distanceToPoint(h.point) >= 0);
    return hits;
  }
  /* Cấu trúc nhìn thấy dưới con trỏ: lớp đặc đầu tiên; nếu chỉ có lớp mờ thì lớp mờ đầu tiên */
  function structureAt(ndc) {
    rc.setFromCamera(ndc, stage.camera); rc.near = 0; rc.far = Infinity;     /* anchorFor đã thu hẹp far */
    return withRaycast((list) => {
      const hits = cast(list).filter((h) => ofMesh.has(h.object.name));
      const h = hits.find((x) => model.opacityOf(x.object.name) >= 0.5) || hits[0];
      return h ? ofMesh.get(h.object.name) : null;
    });
  }

  /* ---------- Nhãn nối vào cấu trúc ---------- */
  /* Điểm neo: đỉnh của mesh gần tâm cấu trúc nhất trên màn hình; với nhãn kèm (context) chỉ nhận điểm không bị lớp đặc che */
  function anchorFor(s, mustSee, list) {
    const eye = stage.camera.position, pts = [], v = new THREE.Vector3();
    for (const n of s.meshes) {
      const m = model.meshes[n]; if (!model.state[n].visible) continue;
      const pos = m.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 150));
      m.updateWorldMatrix(true, false);
      for (let i = 0; i < pos.count; i += step) {
        v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
        if (clipper.active && clipper.plane.distanceToPoint(v) < 0) continue;
        pts.push(v.clone());
      }
    }
    if (!pts.length) return null;
    const c = new THREE.Box3().setFromPoints(pts).getCenter(new THREE.Vector3()).project(stage.camera);
    const q = new THREE.Vector3();
    const order = pts.map((p) => { q.copy(p).project(stage.camera); return [p, Math.hypot(q.x - c.x, q.y - c.y)]; }).sort((a, b) => a[1] - b[1]).slice(0, 14);
    if (!mustSee) return order[0][0];
    const own = new Set(s.meshes);
    for (const [p] of order) {
      const d = p.distanceTo(eye);
      rc.set(eye, p.clone().sub(eye).normalize()); rc.far = d - 0.05;
      const blocked = cast(list).some((h) => !own.has(h.object.name) && model.opacityOf(h.object.name) >= 0.5);
      if (!blocked) return p;
    }
    return null;
  }
  function projectToViewport(p) {
    const v = p.clone().project(stage.camera);
    const cr = stage.domElement.getBoundingClientRect(), vp = document.getElementById('viewport').getBoundingClientRect();
    return { px: (v.x + 1) / 2 * cr.width + cr.left - vp.left, py: (1 - v.y) / 2 * cr.height + cr.top - vp.top, w: vp.width, h: vp.height, behind: v.z >= 1 };
  }
  function labelList() {
    const focus = sel || tip;
    if (!focus) return [];
    const desktop = window.matchMedia(DESKTOP).matches;
    return withRaycast((list) => {
      const out = [];
      const add = (s, selected) => {
        const a = anchorFor(s, !selected, list); if (!a) return;
        const q = projectToViewport(a);
        if (q.behind || q.px < 0 || q.py < 0 || q.px > q.w || q.py > q.h) return;
        out.push({ id: s.id, text: T(s.name), px: Math.round(q.px), py: Math.round(q.py), selected });
      };
      add(focus, true);
      if (sel && desktop) for (const id of sel.near || []) { const s = byId.get(id); if (s && s !== sel) add(s, false); }
      return out;
    });
  }
  function refreshLabels() {
    EPUI.setStageLabels(((isOverview() && sel) || tip) && !moving ? labelList() : []);
  }
  /* Camera đang đổi (kéo, bay, tự xoay): ẩn nhãn, hiện lại khi camera dừng (onSettle) hoặc sau ms (phòng khi camera không đổi) */
  function markMoving(ms) {
    clearTimeout(moveTimer); moving = true; EPUI.setStageLabels([]);
    if (ms) moveTimer = setTimeout(() => { moving = false; refreshLabels(); }, ms);
  }
  stage.onSettle(() => { clearTimeout(moveTimer); moving = false; refreshLabels(); });
  stage.controls.addEventListener('start', () => markMoving(0));
  stage.controls.addEventListener('end', () => markMoving(1100));

  /* ---------- Chọn cấu trúc ---------- */
  function relatedOf(s) {
    const mine = new Set(s.meshes), out = [], content = ctx.getContent();
    for (const p of PROCEDURES) {
      const c = content.get(p.id); if (!c || !c.visible || !c.data) continue;
      const hl = (c.data.highlight || []).some((n) => mine.has(n));
      const dz = (Array.isArray(c.data.danger) ? c.data.danger : DANGER_BY_PROC[p.id] || []).some((n) => mine.has(n));
      if (hl || dz) out.push({ id: p.id, name: T(p.name), sub: hl ? T('cấu trúc liên quan') : T('cấu trúc nguy hiểm lân cận') });
    }
    return out;
  }
  function select(id, { fly = true } = {}) {
    const s = byId.get(id); if (!s) return;
    /* Cấu trúc đang bị bóc đi: trả lại các lớp cho tới khi thấy được */
    while (peelStep > 0 && s.meshes.every((n) => peelHiddenAt(peelStep).has(n))) setPeel(peelStep - 1, { fly: false });
    sel = s;
    model.setHighlight(s.meshes);
    model.setFocusDim(true, true);
    model.setLabels('target', []);                 /* nhãn 3D của luồng thủ thuật tắt: nhãn do EPUI vẽ */
    const dz = s.meshes.filter((n) => model.meshes[n].userData.role === 'danger');
    ctx.setDanger(dz.length ? dz : null);
    const t = ctx.getTexts().get(id);
    EPUI.showStructure({
      id, kicker: (t && t.kicker) || `${T('Tổng quan')} · ${T(s.group)}${t && t.draft ? ' · ' + T('bản nháp') : ''}`,
      title: (t && t.title) || T(s.name),
      text: (t && t.text) || T('Gồm: {list}. Chú giải chi tiết đang được soạn.', { list: s.meshes.map(labelOf).join('; ') }),
      related: relatedOf(s), danger: (t && t.danger) || ''
    });
    if (fly && !clipper.active) {
      const box = new THREE.Box3();
      for (const n of s.meshes) if (model.state[n].visible) box.expandByObject(model.meshes[n]);
      if (!box.isEmpty()) {
        const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
        const target = c.lerp(model.center, 0.4), zoom = Math.min(1, Math.max(0.78, 0.6 + Math.max(size.x, size.y, size.z) / 20));
        ctx.flyCam(() => ({ target, dir: s.dir ? new THREE.Vector3(...s.dir).normalize() : stage.current().dir, dist: stage.fitDistance() * zoom }));
        ctx.setView(null);
        markMoving(1100);
        return;
      }
    }
    markMoving(60);
  }
  function deselect({ ui = true } = {}) {
    if (!sel) { if (ui) EPUI.showOverview(); return; }
    sel = null;
    model.setHighlight(null); model.setFocusDim(false); model.setLabels('target', []);
    ctx.setDanger(null);
    EPUI.setStageLabels([]);
    if (ui) EPUI.showOverview();
  }

  /* ---------- Chạm cấu trúc khi đang xem thủ thuật: chú giải nhanh, không đổi thủ thuật, vị trí, camera hay mặt cắt ---------- */
  function showTip(id) {
    const s = byId.get(id); if (!s) return;
    tip = s;
    const t = ctx.getTexts().get(id);
    EPUI.showStructureTip({
      kicker: `${T(s.group)}${t && t.draft ? ' · ' + T('bản nháp') : ''}`, name: T(s.name),
      title: (t && t.title) || T(s.name),
      text: (t && t.text) || T('Gồm: {list}. Chú giải chi tiết đang được soạn.', { list: s.meshes.map(labelOf).join('; ') }),
      danger: (t && t.danger) || ''
    });
    markMoving(60);
  }
  function clearTip() {
    if (!tip) return;
    tip = null; EPUI.hideStructureTip();
    if (!sel) EPUI.setStageLabels([]);
  }

  /* ---------- Bóc lớp ---------- */
  function peelHiddenAt(step) {
    const set = new Set();
    for (let i = 0; i < step; i++) PEEL_STEPS[i].hide.forEach((n) => set.add(n));
    return set;
  }
  function applyPeel(step) {
    const next = Math.max(0, Math.min(PEEL_STEPS.length, step | 0)), want = new Set([...peelHiddenAt(next)].filter((n) => model.meshes[n]));
    for (const n of peelHidden) if (!want.has(n)) model.setVisible(n, true);
    for (const n of want) if (!peelHidden.has(n)) model.setVisible(n, false);
    peelHidden = want;
    const prev = peelStep; peelStep = next; return prev;
  }
  function setPeel(step, { fly = true } = {}) {
    const prev = applyPeel(step);
    EPUI.setPeel({ step: peelStep, steps: PEEL_STEPS.length, label: peelStep ? T(PEEL_STEPS[peelStep - 1].label) : '' });
    EPUI.renderLayers(model.layers());
    clipper.refresh();
    if (sel) { if (sel.meshes.every((n) => !model.state[n].visible)) deselect(); else model.setHighlight(sel.meshes); }
    const view = peelStep ? PEEL_STEPS[peelStep - 1].view : null, was = prev ? PEEL_STEPS[prev - 1].view : null;
    if (fly && !clipper.active && !!view !== !!was) {
      if (view) { ctx.flyCam(() => ({ target: model.center, dir: new THREE.Vector3(...view).normalize(), dist: stage.fitDistance() * 0.9 })); ctx.setView(null); }
      else ctx.placeDefault(false);
      markMoving(1100);
    } else markMoving(60);
  }

  return {
    groups, get selected() { return sel && sel.id; }, get peelStep() { return peelStep; }, peelSteps: PEEL_STEPS.length,
    structureIds: () => [...byId.keys()],
    renderList() { EPUI.renderStructures(groups.map((g) => ({ name: T(g.name), items: g.items.map((it) => ({ id: it.id, name: T(it.name) })) })), sel && sel.id); },
    select, deselect, setPeel, refreshLabels, markMoving, clearTip,
    get tipped() { return tip && tip.id; },
    /** Bấm trên khung 3D khi đang xem thủ thuật (không trúng vị trí triệt đốt): hiện chú giải cấu trúc dưới con trỏ; bấm ra ngoài thì đóng */
    pickTip(ndc) { const id = structureAt(ndc); if (!id) clearTip(); else if (!tip || tip.id !== id) showTip(id); },
    /** Trả cảnh về nguyên vẹn (không đụng cửa, mặt cắt, camera: app.js lo) */
    reset() {
      sel = null; clearTip(); applyPeel(0);
      EPUI.setPeel({ step: 0, steps: PEEL_STEPS.length }); EPUI.setStageLabels([]);
    },
    /** Bấm trên khung 3D ở chế độ Tổng quan: chọn cấu trúc dưới con trỏ, bấm ra ngoài thì bỏ chọn */
    pick(ndc) { const id = structureAt(ndc); if (id) select(id, { fly: !(sel && sel.id === id) }); else if (sel) deselect(); },
    hover(ndc) {
      const now = performance.now();
      if (now - hoverAt > 60) { hoverAt = now; hoverHit = !!structureAt(ndc); }
      return hoverHit;
    }
  };
}

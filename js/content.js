/* ==========================================================================
   EP HEART ATLAS 3D – đọc nội dung (luồng D)
   content/procedures/<id>.json (luồng B, schema mục 8) và atlas/atlas-index.json (luồng A).
   Nội dung "draft" bị ẩn trừ khi bật ?preview=1. Mọi chuỗi chỉ được ghi vào DOM bằng textContent (qua EPUI).
   ========================================================================== */
import { PROCEDURES, CONTENT_DIR, ATLAS_INDEX } from './config.js';

async function getJSON(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status + ' ' + url);
  return r.json();
}

/** Nạp toàn bộ thủ thuật có file JSON. Trả về Map id -> {data, visible, error?} */
export async function loadProcedures(dir = CONTENT_DIR, preview = false) {
  const out = new Map();
  /* manifest.json (luồng B, tùy chọn): {"procedures": ["avnrt", ...]} chỉ nạp các mã đã có file, tránh 404 trong console */
  let listed = null;
  try { const m = await getJSON(`${dir}/manifest.json`); if (Array.isArray(m.procedures)) listed = new Set(m.procedures); } catch (e) { /* không có manifest: thử từng mã */ }
  await Promise.all(PROCEDURES.map(async (p) => {
    if (listed && !listed.has(p.id)) { out.set(p.id, { data: null, draft: false, visible: false, error: 'chưa có file' }); return; }
    try {
      const data = await getJSON(`${dir}/${p.id}.json`);
      const draft = data.status !== 'approved';
      out.set(p.id, { data, draft, visible: !draft || preview });
    } catch (e) {
      out.set(p.id, { data: null, draft: false, visible: false, error: String(e.message || e) });
    }
  }));
  return out;
}

let atlasPromise = null;
export function loadAtlas() {
  if (!atlasPromise) atlasPromise = getJSON(ATLAS_INDEX).then((j) => {
    const byId = new Map(); (j.figures || []).forEach((f) => byId.set(f.id, f));
    return { meta: j.meta, byId };
  }).catch(() => ({ meta: null, byId: new Map() }));
  return atlasPromise;
}

/** Hình Atlas nguyên vẹn: ảnh + chú thích gốc nguyên văn; chỉ ghi số hình và trang (nguồn đầy đủ ở hộp Giới thiệu). */
export async function figuresFor(ids) {
  if (!ids || !ids.length) return [];
  const atlas = await loadAtlas();
  const figs = [];
  for (const id of ids) {
    const f = atlas.byId.get(id);
    if (!f) { console.warn('[EP] Không có hình Atlas', id); continue; }
    const page = f.pages && f.pages.printed != null ? `, tr. ${f.pages.printed}` : '';
    figs.push({
      src: f.image && f.image.file, alt: f.caption_title || ('Hình ' + f.figure),
      caption: f.caption_full || f.caption_title || '', source: `Hình ${f.figure}${page}`
    });
  }
  return figs;
}

/* ---------- Chuẩn hóa các dạng có thể gặp trong JSON của luồng B ---------- */
export const asText = (x) => {
  if (x == null) return '';
  if (typeof x === 'string') return x;
  const t = x.text || x.title || x.citation || x.ref || '';
  return String(t);
};
export function tipLine(t) {
  if (typeof t === 'string') return t;
  const base = asText(t);
  const src = t && t.source ? String(t.source) : '';
  if (/kinh nghi/i.test(src)) return `${base} (kinh nghiệm)`;
  const cite = t && (t.cite || t.citation || t.ref);
  return cite ? `${base} (${cite})` : base;
}

/** camera: "lao45" | {view, dist, target:[x,y,z], azimuth, elevation} */
export function cameraSpec(c) {
  if (!c) return null;
  if (typeof c === 'string') return { view: c.toLowerCase() };
  return { view: c.view && String(c.view).toLowerCase(), dist: c.dist, target: c.target, azimuth: c.azimuth, elevation: c.elevation };
}
/** cut: "cti" | {preset, offset} */
export function cutSpec(c) {
  if (!c) return null;
  if (typeof c === 'string') return { preset: c, offset: 0.5 };
  return { preset: c.preset || c.type, offset: c.offset == null ? 0.5 : c.offset };
}

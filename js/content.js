/* ==========================================================================
   EP HEART ATLAS 3D – đọc nội dung (luồng D)
   content/procedures/<id>.json (luồng B, schema mục 8) và atlas/atlas-index.json (luồng A).
   Nội dung "draft" bị ẩn trừ khi bật ?preview=1. Mọi chuỗi chỉ được ghi vào DOM bằng textContent (qua EPUI).
   ========================================================================== */
import { PROCEDURES, CONTENT_DIR, ATLAS_INDEX, STRUCTURES_URL } from './config.js';

/* Ngôn ngữ đang chọn (js/i18n.js): 'vi' (mặc định, nội dung gốc) hoặc 'en' (bản phủ content/.../en/, xem docs/i18n.md) */
const curLang = () => (window.EPI18N && window.EPI18N.lang) || 'vi';
const T = (vi, vars) => (window.EPI18N ? window.EPI18N.t(vi, vars) : vi);
const isStr = (x) => typeof x === 'string' && x.trim() !== '';

async function getJSON(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status + ' ' + url);
  return r.json();
}

/** Nạp toàn bộ thủ thuật có file JSON. Trả về Map id -> {data, visible, error?} */
export async function loadProcedures(dir = CONTENT_DIR, preview = false, lang = curLang()) {
  const out = new Map();
  /* manifest.json (luồng B, tùy chọn): {"procedures": ["avnrt", ...]} chỉ nạp các mã đã có file, tránh 404 trong console.
     "en": {"procedures": [...], "structures": true}: các mã đã có bản tiếng Anh ở <thư mục>/en/<mã>.json (chỉ đọc khi lang = 'en') */
  let listed = null, listedEn = new Set();
  try {
    const m = await getJSON(`${dir}/manifest.json`);
    if (Array.isArray(m.procedures)) listed = new Set(m.procedures);
    if (m.en && Array.isArray(m.en.procedures)) listedEn = new Set(m.en.procedures);
  } catch (e) { /* không có manifest: thử từng mã */ }
  await Promise.all(PROCEDURES.map(async (p) => {
    if (listed && !listed.has(p.id)) { out.set(p.id, { data: null, draft: false, visible: false, error: 'chưa có file' }); return; }
    try {
      let data = await getJSON(`${dir}/${p.id}.json`);
      const draft = data.status !== 'approved';
      if (lang === 'en' && listedEn.has(p.id)) {
        /* Bản tiếng Anh chưa duyệt (status khác "approved") chỉ dùng khi ?preview=1; không nạp được thì giữ tiếng Việt */
        try {
          const ov = await getJSON(`${dir}/en/${p.id}.json`);
          if (ov.status === 'approved' || preview) data = mergeProcedure(data, ov);
        } catch (e) { console.warn('[EP] Không đọc được bản tiếng Anh của', p.id, e.message); }
      }
      out.set(p.id, { data, draft, visible: !draft || preview });
    } catch (e) {
      out.set(p.id, { data: null, draft: false, visible: false, error: String(e.message || e) });
    }
  }));
  return out;
}

/* ---------- Bản tiếng Anh: phủ lên nội dung gốc (docs/i18n.md) ----------
   Bản phủ chỉ chứa các trường đã dịch; thiếu trường/phần tử nào thì giữ tiếng Việt của bản gốc.
   Vị trí ghép theo `marker`; tips/pitfalls ghép theo thứ tự và phải cùng số phần tử (lệch thì giữ tiếng Việt cả mảng, ghi cảnh báo);
   refs ghép theo `id` (chỉ trường citation); extra_figures ghép theo `id` (trường `note`, `credit`, `alt`). */
function mergeTip(base, ov) {
  const text = typeof ov === 'string' ? ov : (ov && ov.text);
  if (!isStr(text)) return base;
  return typeof base === 'string' ? text : { ...base, text };
}
function mergeArr(base, ov, what) {
  if (!Array.isArray(ov)) return base;
  if (!Array.isArray(base) || ov.length !== base.length) { console.warn(`[EP] Bản tiếng Anh: ${what} lệch số phần tử (${(ov || []).length} so với ${(base || []).length}), giữ tiếng Việt`); return base; }
  return base.map((x, i) => mergeTip(x, ov[i]));
}
function mergeSite(s, o, procId) {
  const r = { ...s };
  for (const k of ['name', 'sub', 'label', 'title', 'anatomy', 'approach']) if (isStr(o[k])) r[k] = o[k];
  if (o.tips) r.tips = mergeArr(s.tips, o.tips, `${procId}/${s.marker}/tips`);
  if (o.pitfalls) r.pitfalls = mergeArr(s.pitfalls, o.pitfalls, `${procId}/${s.marker}/pitfalls`);
  if (Array.isArray(o.refs) && Array.isArray(s.refs)) {
    r.refs = s.refs.map((x) => { const e = x && typeof x === 'object' && x.id != null ? o.refs.find((y) => y && y.id === x.id) : null; return e && isStr(e.citation) ? { ...x, citation: e.citation } : x; });
  }
  if (Array.isArray(o.extra_figures) && Array.isArray(s.extra_figures)) {
    r.extra_figures = s.extra_figures.map((x) => {
      const e = x && x.id != null ? o.extra_figures.find((y) => y && y.id === x.id) : null; if (!e) return x;
      return { ...x, ...(isStr(e.note) ? { note_display: e.note } : {}), ...(isStr(e.credit) ? { credit_display: e.credit } : {}), ...(isStr(e.alt) ? { alt: e.alt } : {}) };
    });
  }
  return r;
}
export function mergeProcedure(base, ov) {
  const d = { ...base };
  for (const k of ['name', 'title', 'overview']) if (ov[k] != null && isStr(asText(ov[k]))) d[k] = ov[k];
  if (Array.isArray(base.sites) && Array.isArray(ov.sites)) {
    d.sites = base.sites.map((s) => { const o = ov.sites.find((x) => x && x.marker === s.marker); return o ? mergeSite(s, o, base.id) : s; });
  }
  return d;
}

let atlasPromise = null;
export function loadAtlas() {
  if (!atlasPromise) atlasPromise = getJSON(ATLAS_INDEX).then((j) => {
    const byId = new Map(); (j.figures || []).forEach((f) => byId.set(f.id, f));
    return { meta: j.meta, byId };
  }).catch(() => ({ meta: null, byId: new Map() }));
  return atlasPromise;
}

/** Hình Atlas nguyên vẹn: ảnh + chú thích; chỉ ghi số hình và trang (nguồn đầy đủ ở hộp Giới thiệu).
 *  Chú thích là bản dịch rút gọn của dự án (`caption_vi`, luồng B) khi atlas-index.json có meta.caption_vi_status = "approved"
 *  (hoặc ở chế độ xem trước ?preview=1): lúc đó CHỈ hiện bản tiếng Việt, không kèm chú thích gốc tiếng Anh và không gắn nhãn
 *  (chủ dự án 2026-12-21; việc chú thích là bản dịch rút gọn được ghi trong hộp Giới thiệu). Chưa duyệt: hiện chú thích gốc nguyên văn. */
export async function figuresFor(ids, { preview = false, lang = curLang() } = {}) {
  if (!ids || !ids.length) return [];
  const atlas = await loadAtlas();
  /* Tiếng Anh: chú thích gốc nguyên văn của sách (caption_full), không cần chờ duyệt bản dịch */
  const useVi = lang !== 'en' && ((!!atlas.meta && atlas.meta.caption_vi_status === 'approved') || preview);
  const figs = [];
  for (const id of ids) {
    const f = atlas.byId.get(id);
    if (!f) { console.warn('[EP] Không có hình Atlas', id); continue; }
    const page = f.pages && f.pages.printed != null ? `, ${T('tr.')} ${f.pages.printed}` : '';
    const vi = asText(f.caption_vi).trim();
    figs.push({
      src: f.image && f.image.file, alt: f.caption_title || (T('Hình') + ' ' + f.figure),
      caption: (useVi && vi) || f.caption_full || f.caption_title || '', source: `${T('Hình')} ${f.figure}${page}`
    });
  }
  return figs;
}

/**
 * Hình ngoài Atlas (trường `sites[].extra_figures` của luồng B): [{id, file, title_original, caption_original, note_vi, credit}].
 * Hiển thị nguyên vẹn như hình Atlas; dòng `credit` ngay dưới hình (bắt buộc ghi nguồn). Chỉ nhận đường dẫn tương đối
 * trong repo (vd. content/figures/x.jpg); đường link https trong credit được tách ra thành liên kết.
 */
export function extraFiguresFor(list) {
  const out = [];
  for (const f of Array.isArray(list) ? list : []) {
    const file = typeof f.file === 'string' ? f.file.trim() : '';
    if (!/^[\w][\w./-]*\.(jpe?g|png|webp|gif|svg)$/i.test(file) || file.includes('..')) { console.warn('[EP] extra_figures: đường dẫn không hợp lệ', f.file); continue; }
    if (!f.credit) { console.warn('[EP] extra_figures: thiếu credit (nguồn), bỏ qua hình', file); continue; }
    let credit = asText(f.credit_display || f.credit), link = null;
    const m = credit.match(/https:\/\/\S+?(?=[\s)]|[.,;](?:\s|$)|$)/);
    if (m) { link = m[0]; credit = (credit.slice(0, m.index) + credit.slice(m.index + m[0].length)).replace(/\s+([.,;])/g, '$1').replace(/\s{2,}/g, ' ').replace(/[.,;]\s*[.,;]/g, '.').trim(); }
    /* Chú thích gốc (nguyên văn của nguồn) hiển thị như chú thích Atlas; note_vi là giải thích của dự án, tách riêng */
    const orig = [asText(f.title_original || ''), asText(f.caption_original || f.caption || '')].filter(Boolean).join(' ');
    out.push({ src: file, alt: asText(f.alt || f.title_original || String(f.caption || f.id || '').split(':')[0]), caption: orig,
      note: asText(f.note_display || f.note_vi || ''), source: credit, link, linkText: link });
  }
  return out;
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
  if (/kinh nghi/i.test(src)) return `${base} (${T('kinh nghiệm')})`;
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

/**
 * Chú giải cấu trúc (chế độ Tổng quan): content/structures.json do luồng B soạn, dạng
 * {"structures": {"<mã cấu trúc>": {"title": "câu khẳng định", "text": "...", "danger": "...", "status": "approved"|"draft"}}}.
 * Chỉ nạp khi manifest.json có "structures": true (hoặc có ?structures=<đường dẫn>) để không sinh 404 khi chưa có file.
 * Trả về Map mã -> {title, text, danger, draft}; mục draft chỉ hiện với ?preview=1.
 */
export async function loadStructureTexts(dir = CONTENT_DIR, preview = false, override = null, lang = curLang()) {
  const out = new Map();
  let url = override, enUrl = null;
  try {
    const m = await getJSON(`${dir}/manifest.json`);
    if (!url && m.structures) url = STRUCTURES_URL;
    /* Bản tiếng Anh: <thư mục của file gốc>/en/<tên file>, chỉ đọc khi manifest có "en": {"structures": true} */
    if (m.en && m.en.structures && url) enUrl = url.replace(/([^/]+)$/, 'en/$1');
  } catch (e) { /* không có manifest */ }
  if (!url) return out;
  try {
    const j = await getJSON(url);
    for (const [id, v] of Object.entries(j.structures || {})) {
      const draft = (v.status || j.status) !== 'approved';
      if (draft && !preview) continue;
      out.set(id, { title: asText(v.title), text: asText(v.text), danger: asText(v.danger), kicker: asText(v.kicker), draft });
    }
  } catch (e) { console.warn('[EP] Không đọc được chú giải cấu trúc:', e.message); }
  /* Phủ bản tiếng Anh theo từng mã và từng trường; thiếu thì giữ tiếng Việt. Bản chưa duyệt chỉ dùng khi ?preview=1 */
  if (lang === 'en' && enUrl) {
    try {
      const j = await getJSON(enUrl);
      for (const [id, v] of Object.entries(j.structures || {})) {
        const cur = out.get(id); if (!cur) continue;
        if ((v.status || j.status) !== 'approved' && !preview) continue;
        for (const k of ['title', 'text', 'danger', 'kicker']) if (isStr(asText(v[k]))) cur[k] = asText(v[k]);
      }
    } catch (e) { console.warn('[EP] Không đọc được bản tiếng Anh của chú giải cấu trúc:', e.message); }
  }
  return out;
}

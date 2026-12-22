#!/usr/bin/env python3
"""Kiểm tra bản phủ tiếng Anh của nội dung (docs/i18n.md).

  python3 -I content/tools/validate_en.py [thư-mục-thủ-thuật] [file-chú-giải-cấu-trúc]

Mặc định: content/procedures và content/structures.json. Bản phủ ở <thư mục>/en/<mã>.json và <thư mục chú giải>/en/structures.json.
Kiểm: JSON hợp lệ; mã khớp tên file; status là "approved" hoặc "draft"; marker của từng vị trí có trong bản gốc; tips/pitfalls cùng số phần tử
với bản gốc; refs/extra_figures ghép được theo id; trường lạ; mã cấu trúc có trong chú giải gốc; cảnh báo trường chưa dịch (không phải lỗi);
manifest.json có liệt kê bản phủ ("en": {"procedures": [...], "structures": true}); và không có ký tự tiếng Việt có dấu lọt vào bản tiếng Anh.
Thoát mã 1 nếu có lỗi."""
import json, os, re, sys

proc_dir = sys.argv[1] if len(sys.argv) > 1 else 'content/procedures'
struct_file = sys.argv[2] if len(sys.argv) > 2 else 'content/structures.json'
VI = re.compile(r'[ạảãàáâấầẩẫậăắằẳẵặẹẻẽèéêếềểễệỉĩịọỏõòóôốồổỗộơớờởỡợụủũùúưứừửữựỳỵỷỹđĐ]')
errors, warns = [], []
err = lambda m: errors.append(m)
warn = lambda m: warns.append(m)

def load(p):
    try:
        with open(p, encoding='utf-8') as f: return json.load(f)
    except Exception as e:
        err(f'{p}: không đọc được JSON ({e})'); return None

def text_of(x):
    return x if isinstance(x, str) else (x.get('text') or x.get('title') or x.get('citation') or '') if isinstance(x, dict) else ''

def vi_leak(where, x):
    s = text_of(x) if not isinstance(x, str) else x
    if VI.search(s): warn(f'{where}: còn ký tự tiếng Việt có dấu: "{s[:60]}…"')

manifest = load(os.path.join(proc_dir, 'manifest.json')) or {}
listed_en = set((manifest.get('en') or {}).get('procedures') or [])
en_dir = os.path.join(proc_dir, 'en')
files = sorted(f[:-5] for f in os.listdir(en_dir) if f.endswith('.json')) if os.path.isdir(en_dir) else []
for pid in files:
    p = os.path.join(en_dir, pid + '.json'); ov = load(p)
    if ov is None: continue
    if pid not in listed_en: err(f'{p}: chưa có "{pid}" trong manifest.json → "en" → "procedures" (app sẽ không đọc)')
    base = load(os.path.join(proc_dir, pid + '.json'))
    if base is None: continue
    if ov.get('id') not in (None, pid): err(f'{p}: id "{ov.get("id")}" không khớp tên file')
    if ov.get('status') not in ('approved', 'draft'): err(f'{p}: status phải là "approved" hoặc "draft"')
    for k in ov:
        if k not in ('id', 'status', 'name', 'title', 'overview', 'sites') and not k.startswith('_'): warn(f'{p}: trường "{k}" không được app đọc')
    for k in ('name', 'title', 'overview'):
        if k in ov: vi_leak(f'{p} {k}', ov[k])
    markers = {s['marker']: s for s in base.get('sites', [])}
    seen = set()
    for o in ov.get('sites', []):
        m = o.get('marker'); where = f'{p} [{m}]'
        if m not in markers: err(f'{where}: marker không có trong bản gốc'); continue
        seen.add(m); s = markers[m]
        for k in o:
            if k not in ('marker', 'name', 'sub', 'label', 'title', 'anatomy', 'approach', 'tips', 'pitfalls', 'refs', 'extra_figures') and not k.startswith('_'): warn(f'{where}: trường "{k}" không được app đọc')
        for k in ('name', 'sub', 'label', 'title', 'anatomy', 'approach'):
            if k in o: vi_leak(f'{where} {k}', o[k])
        if len(text_of(o.get('title', ''))) > 120: warn(f'{where}: title dài hơn 120 ký tự')
        for k in ('tips', 'pitfalls'):
            if k in o:
                if len(o[k]) != len(s.get(k, [])): err(f'{where}: {k} có {len(o[k])} phần tử, bản gốc có {len(s.get(k, []))} (phải bằng nhau, ghép theo thứ tự)')
                for i, x in enumerate(o[k]): vi_leak(f'{where} {k}[{i}]', x)
        ids = {r.get('id') for r in s.get('refs', []) if isinstance(r, dict)}
        for r in o.get('refs', []):
            if r.get('id') not in ids: err(f'{where}: refs id "{r.get("id")}" không có trong bản gốc')
        fids = {r.get('id') for r in s.get('extra_figures', []) if isinstance(r, dict)}
        for r in o.get('extra_figures', []):
            if r.get('id') not in fids: err(f'{where}: extra_figures id "{r.get("id")}" không có trong bản gốc')
            for k in r:
                if k not in ('id', 'note', 'credit', 'alt') and not k.startswith('_'): warn(f'{where} extra_figures[{r.get("id")}]: trường "{k}" không được app đọc')
            for k in ('note', 'credit', 'alt'):
                if k in r: vi_leak(f'{where} extra_figures[{r.get("id")}] {k}', r[k])
        for r in s.get('extra_figures', []):
            if isinstance(r, dict) and r.get('id') not in {x.get('id') for x in o.get('extra_figures', [])}: warn(f'{where}: extra_figures "{r.get("id")}" chưa có bản tiếng Anh (note/credit hiện tiếng Việt)')
        for k in ('title', 'anatomy', 'approach'):
            if k in s and k not in o: warn(f'{where}: chưa dịch {k} (app hiện tiếng Việt)')
        for k in ('tips', 'pitfalls'):
            if s.get(k) and k not in o: warn(f'{where}: chưa dịch {k} (app hiện tiếng Việt)')
    for m in markers:
        if m not in seen: warn(f'{p}: vị trí {m} chưa có bản tiếng Anh (app hiện tiếng Việt)')
for pid in listed_en:
    if pid not in files: err(f'manifest.json liệt kê "{pid}" ở "en" nhưng thiếu {os.path.join(en_dir, pid + ".json")}')

en_struct = os.path.join(os.path.dirname(struct_file), 'en', os.path.basename(struct_file))
if os.path.exists(en_struct):
    ov = load(en_struct); base = load(struct_file)
    if ov and base:
        if not (manifest.get('en') or {}).get('structures'): err(f'{en_struct}: manifest.json chưa có "en": {{"structures": true}}')
        if ov.get('status') not in ('approved', 'draft'): err(f'{en_struct}: status phải là "approved" hoặc "draft"')
        for sid, v in (ov.get('structures') or {}).items():
            if sid not in base.get('structures', {}): err(f'{en_struct}: mã cấu trúc "{sid}" không có trong bản gốc')
            for k in v:
                if k not in ('title', 'text', 'danger', 'kicker', 'status'): warn(f'{en_struct} [{sid}]: trường "{k}" không được app đọc')
            for k in ('title', 'text', 'danger', 'kicker'):
                if k in v: vi_leak(f'{en_struct} [{sid}] {k}', v[k])
        missing = [s for s in base.get('structures', {}) if s not in (ov.get('structures') or {})]
        if missing: warn(f'{en_struct}: {len(missing)} cấu trúc chưa có bản tiếng Anh (app hiện tiếng Việt): ' + ', '.join(missing[:8]) + ('…' if len(missing) > 8 else ''))
elif (manifest.get('en') or {}).get('structures'):
    err(f'manifest.json có "en": {{"structures": true}} nhưng thiếu {en_struct}')

print(f'Bản phủ tiếng Anh: {len(files)} thủ thuật' + (' + chú giải cấu trúc' if os.path.exists(en_struct) else ''))
for w in warns: print('  Cảnh báo:', w)
for e in errors: print('  LỖI:', e)
if errors: sys.exit(1)
print('Hợp lệ.' if not warns else f'Hợp lệ ({len(warns)} cảnh báo).')

#!/usr/bin/env python3
"""Kiểm tra content/procedures/*.json theo schema mục 8 (luồng B).
Dùng:  python3 -I content/tools/validate_content.py [atlas-index.json] [mesh-names.txt]
- atlas-index.json (tuỳ chọn): kiểm mọi mã hình trong atlas[] có trong index.
- mesh-names.txt (tuỳ chọn, mỗi dòng một tên mesh/marker): kiểm highlight/marker.
Thoát mã 1 nếu có lỗi."""
import json, sys, glob, os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'procedures')
atlas_ids = None
if len(sys.argv) > 1:
    atlas_ids = {f['id'] for f in json.load(open(sys.argv[1]))['figures']}
meshes = None
if len(sys.argv) > 2:
    meshes = {l.strip() for l in open(sys.argv[2]) if l.strip()}
err = []
for p in sorted(glob.glob(os.path.join(root, '*.json'))):
    if os.path.basename(p) == 'manifest.json': continue
    n = os.path.basename(p)
    d = json.load(open(p, encoding='utf-8'))
    for k in ('id','name','status','camera','highlight','overview','sites'):
        if k not in d: err.append(f'{n}: thiếu {k}')
    if d.get('status') not in ('draft','approved'): err.append(f'{n}: status sai')
    if d.get('id') != n[:-5]: err.append(f'{n}: id không khớp tên file')
    if d.get('camera',{}).get('view') not in ('rao30','lao45','ap'): err.append(f'{n}: camera.view sai')
    for h in d.get('highlight',[]):
        if meshes is not None and h not in meshes: err.append(f'{n}: highlight {h} không có trong danh sách mesh')
    for s in d.get('sites',[]):
        m = s.get('marker','?')
        if not m.startswith('site_'): err.append(f'{n}: marker {m} sai tiền tố')
        if meshes is not None and m not in meshes: err.append(f'{n}: marker {m} không có trong danh sách mesh')
        if len(s.get('title','')) > 120 or not s.get('title'): err.append(f'{n}/{m}: title rỗng hoặc >120 ký tự')
        for k in ('anatomy','approach','tips','pitfalls','atlas','refs'):
            if k not in s: err.append(f'{n}/{m}: thiếu {k}')
        ref_ids = {r['id'] for r in s.get('refs',[])}
        for t in s.get('tips',[]):
            if t.get('source') not in ('tài liệu','kinh nghiệm'): err.append(f'{n}/{m}: tip source sai')
            if t.get('source') == 'tài liệu' and not t.get('cite'): err.append(f'{n}/{m}: tip tài liệu thiếu cite')
            for c in t.get('cite',[]):
                if c not in ref_ids: err.append(f'{n}/{m}: cite {c} không có trong refs')
            if len(t.get('text','').split('. ')) > 2 and t['text'].count('.') > 2: err.append(f'{n}/{m}: tip dài hơn 2 câu')
        if atlas_ids is not None:
            for a in s.get('atlas',[]):
                if a not in atlas_ids: err.append(f'{n}/{m}: hình {a} không có trong atlas-index')
        for r in s.get('refs',[]):
            if 'atlas' in r and atlas_ids is not None and r['atlas'] not in atlas_ids: err.append(f'{n}/{m}: ref atlas {r["atlas"]} lạ')
    print(f'{n}: {len(d.get("sites",[]))} vị trí, {sum(len(s.get("tips",[])) for s in d.get("sites",[]))} tip')
for e in err: print('LỖI', e)
sys.exit(1 if err else 0)

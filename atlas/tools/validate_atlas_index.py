#!/usr/bin/env python3
"""Self-check for atlas/atlas-index.json. Usage: validate_atlas_index.py <atlas-index.json> [atlas/images dir]"""
import json, sys, os, re
d = json.load(open(sys.argv[1], encoding='utf8'))
imgdir = sys.argv[2] if len(sys.argv) > 2 else None
fig = d['figures']; meta = d['meta']
errs = []
EXPECT = {1: 26, 2: 37, 3: 29, 4: 21, 5: 42}  # from the book's own numbering: last figure number per chapter
ids = [f['id'] for f in fig]
if len(ids) != len(set(ids)): errs.append('duplicate ids')
for ch, n in EXPECT.items():
    got = sorted(int(f['figure'].split('-')[1]) for f in fig if f['chapter'] == ch)
    if got != list(range(1, n + 1)): errs.append(f'chapter {ch}: figure numbers not 1..{n}: {got}')
procs = set(meta['procedures'])
for f in fig:
    if not f.get('credit') or f"Figure {f['figure']}," not in f['credit']: errs.append(f"{f['id']}: bad credit")
    if f['credit'] and f"p. {f['pages']['printed']}." not in f['credit']: errs.append(f"{f['id']}: credit page mismatch")
    if f['pages']['pdf'] - f['pages']['printed'] != meta['source']['printed_page_offset']: errs.append(f"{f['id']}: page offset")
    if not f['caption_title'].endswith('.'): errs.append(f"{f['id']}: title not closed")
    for p in f['procedures']:
        if p['id'] not in procs or p['relevance'] not in meta['relevance_levels']: errs.append(f"{f['id']}: bad procedure tag {p}")
    if f['scope'] == 'v1' and not f['procedures']: errs.append(f"{f['id']}: v1 without procedures")
    if f['scope'] == 'outside_v1' and f['procedures']: errs.append(f"{f['id']}: outside_v1 with procedures")
    if not f['structures']: errs.append(f"{f['id']}: no structures")
    for s in f['structures']:
        if not re.fullmatch(r'[a-z0-9_]+', s): errs.append(f"{f['id']}: bad structure name {s}")
    if f['image']['source_px'] is None: errs.append(f"{f['id']}: no source image found on page")
    if f['image']['extracted'] and imgdir and not os.path.exists(os.path.join(imgdir, f['id'] + '.jpg')): errs.append(f"{f['id']}: file missing")
    for q in f['pair_with']:
        if q not in ids: errs.append(f"{f['id']}: pair_with unknown {q}")
if sum(1 for f in fig if f['spotlight']) != 14: errs.append('spotlight count != 14 (TOC lists 14)')
# index must not carry long legends
if any(not f['image']['extracted'] for f in fig): errs.append('image not extracted')
if any(not f.get('caption_full') for f in fig): errs.append('missing caption_full')
print('figures:', len(fig), '| errors:', len(errs))
for e in errs: print(' -', e)
sys.exit(1 if errs else 0)

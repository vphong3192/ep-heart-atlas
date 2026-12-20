#!/usr/bin/env python3
"""Parse the Atlas PDF text layer into a raw figure list (work file, not for commit).
Usage: parse_atlas.py <atlas.pdf> <out.json>
"""
import re, subprocess, sys, json

pdf, out = sys.argv[1], sys.argv[2]
txt = subprocess.run(['pdftotext', '-layout', pdf, '-'], capture_output=True, text=True).stdout
pages = txt.split('\f')
imglist = subprocess.run(['pdfimages', '-list', pdf], capture_output=True, text=True).stdout.splitlines()[2:]
imgs = {}
for l in imglist:
    f = l.split()
    if f[2] == 'image' and int(f[3]) > 300:
        imgs.setdefault(int(f[0]), []).append((int(f[3]), int(f[4])))

HEAD = re.compile(r'^Figures?\s+(\d+-\d+)(?:\s+and\s+(?:Figure\s+)?(\d+-\d+))?\s+(.*)$')
FOOT = re.compile(r'^(?:\d+ • Atlas of Interventional Electrophysiology|Chapter \d+: .* • (\d+))$')

def clean(p):
    lines = [re.sub(r'\s+', ' ', l).strip() for l in p.splitlines()]
    return [l for l in lines if l]

def printed_page(lines):
    for l in lines[::-1]:
        m = re.match(r'^(\d+) • Atlas', l)
        if m: return int(m.group(1))
        m = re.match(r'^Chapter \d+: .* • (\d+)$', l)
        if m: return int(m.group(1))
    return None

recs = []
pdfpage = {}
for i, p in enumerate(pages, 1):
    if i < 22 or i > 196: continue
    lines = clean(p)
    if not lines: continue
    pp = printed_page(lines)
    body = [l for l in lines if not FOOT.match(l)]
    pdfpage[i] = dict(pdf_page=i, printed=pp, n_img=len(imgs.get(i, [])), body=body)

figs = {}
order = []
for i in sorted(pdfpage):
    pg = pdfpage[i]
    pg_body = pg['body']
    # find caption heading (strip video-icon artifacts)
    head = None
    if pg_body:
        h = re.sub(r'[^\x20-\x7e\u2019\u2018\u201c\u201d]', '', pg_body[0])
        h = re.sub(r'\s+', ' ', h)
        m = HEAD.match(h)
        if m: head = m
    if head:
        a, b, title = head.group(1), head.group(2), head.group(3)
        rest = pg_body[1:]
        while not title.rstrip().endswith('.') and rest:  # title wrapped onto next line(s)
            title += ' ' + rest.pop(0)
        legend = ' '.join(rest)
        ids = [a] + ([b] if b else [])
        for k, fid in enumerate(ids):
            figs[fid] = dict(src_px=(lambda L: '%dx%d' % max(L, key=lambda t: t[0]*t[1]) if L else None)(imgs.get(i + k, [])), fig=fid, title=title, pdf_page=i + k, printed_page=(pg['printed'] + k) if pg['printed'] else None,
                             caption_page=i, pair_with=[x for x in ids if x != fid], legend=[legend], spotlight=title.startswith('Spotlight'))
            order.append(fid)
        last = ids
        last_page = i
    else:
        # continuation page
        txtp = ' '.join(pg_body)
        if i == last_page + 1 and len(last) == 2:
            figs[last[1]]['legend'].append(txtp)  # text under 2nd image of the pair
        elif i == last_page + 1:
            figs[last[0]].setdefault('extra_pages', []).append(dict(pdf_page=i, printed_page=pg['printed'], text=txtp))
            last_page = i
        else:
            last_page = i
        if len(last) == 1 or True:
            last_page = i
for fid in order:
    pass
json.dump([figs[f] for f in order], open(out, 'w'), ensure_ascii=False, indent=1)
print(len(order), 'figures')

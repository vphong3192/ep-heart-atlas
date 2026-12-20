#!/usr/bin/env python3
"""Build atlas/atlas-index.json from the raw parse (parse_atlas.py) and the tag table (atlas_tags.txt).

Usage: build_atlas_index.py <raw.json> <atlas_tags.txt> <atlas-index.json> <legends-full.json> [images_dir]

- <atlas-index.json>  : committed; caption_title + caption_full (original English, verbatim).
- <legends-full.json> : per-figure legend pieces (work file).
"""
import json, os, re, sys

raw_p, tags_p, out_p, leg_p = sys.argv[1:5]
IMGDIR = sys.argv[5] if len(sys.argv) > 5 else 'atlas/images'
raw = json.load(open(raw_p, encoding='utf8'))

PROC = {
    'A': 'avnrt', 'C': 'cti_flutter', 'F': 'af', 'P': 'ap', 'O': 'outflow_pvc',
}
REL = {'1': 'primary', '2': 'related', '3': 'background'}
CHAPTERS = {1: 'Cardiac Orientation', 2: 'The Right Atrium', 3: 'The Right Ventricle',
            4: 'The Left Atrium', 5: 'The Left Ventricle'}
URL = 'https://cardiotextpublishing.com/electrophysiology-heart-rhythm-mgmt/atlas-of-interventional-electrophysiology'

tags = {}
for line in open(tags_p, encoding='utf8'):
    if line.startswith('#') or not line.strip():
        continue
    parts = line.rstrip('\n').split('|')
    key, procs, structs, note = parts[:4]
    general = len(parts) > 4 and parts[4].strip() == 'G'
    pl = []
    if procs.strip() != '-':
        for tok in procs.split(','):
            pl.append({'id': PROC[tok[0]], 'relevance': REL[tok[1]]})
    tags[key] = dict(procedures=pl, structures=[s for s in structs.split(',') if s], note=note, general=general)

def view_of(title):
    t = title.lower()
    if 'right anterior oblique' in t: return 'RAO'
    if 'left anterior oblique' in t: return 'LAO'
    if 'frontal view' in t: return 'AP'
    if 'posterior view' in t: return 'posterior'
    if 'right lateral' in t: return 'right_lateral'
    if 'left lateral' in t or 'lateral view' in t: return 'left_lateral'
    if 'cranial view' in t: return 'cranial'
    return None

# key of each figure's tag group = first figure of its caption page
group_key = {}
for f in raw:
    group_key.setdefault(f['caption_page'], f['fig'])

figs, legends = [], {}
for f in raw:
    g = tags[group_key[f['caption_page']]]
    ch = int(f['fig'].split('-')[0])
    fid = 'fig_' + f['fig']
    rec = {
        'id': fid,
        'figure': f['fig'],
        'chapter': ch,
        'chapter_title': CHAPTERS[ch],
        'caption_title': f['title'],
        'spotlight': f['spotlight'],
        'pair_with': ['fig_' + x for x in f['pair_with']],
        'pages': {'pdf': f['pdf_page'], 'printed': f['printed_page']},
        'view': view_of(f['title']),
        'caption_full': ' '.join(f['legend']),
        'image': {'file': f'atlas/images/{fid}.jpg', 'extracted': os.path.exists(f'{IMGDIR}/{fid}.jpg'),
                  'source_pdf_page': f['pdf_page'], 'source_px': f.get('src_px')},
        'scope': 'v1' if g['procedures'] else 'outside_v1',
        'procedures': g['procedures'],
        'structures': g['structures'],
        'general': g['general'],
        'tag_note': g['note'],
        'credit': (f"Tung R, Mori S, Shivkumar K. Atlas of Interventional Electrophysiology "
                   f"(Anatomical Basis of Cardiac Interventions, Vol 2). Hopkins (MN): Cardiotext Publishing; 2024. "
                   f"Figure {f['fig']}, p. {f['printed_page']}. {URL}"),
    }
    if f.get('extra_pages'):
        rec['extra_pages'] = [{'pdf_page': e['pdf_page'], 'printed_page': e['printed_page'],
                               'file': f"atlas/images/{fid}_p{e['printed_page']}.jpg",
                               'extracted': os.path.exists(f"{IMGDIR}/{fid}_p{e['printed_page']}.jpg")} for e in f['extra_pages']]
    figs.append(rec)
    legends[fid] = f['legend']

meta = {
    'schema_version': 1,
    'status': 'draft',
    'source': {
        'authors': 'Tung R, Mori S, Shivkumar K',
        'title': 'Atlas of Interventional Electrophysiology',
        'series': 'Anatomical Basis of Cardiac Interventions, Volume 2',
        'publisher': 'Cardiotext Publishing, Hopkins, Minnesota',
        'year': 2024,
        'isbn': '978-1-942909-60-6',
        'url': URL,
        'pdf_pages': 200,
        'printed_page_offset': 20,
    },
    'license': {
        'status': 'OWNER_STATEMENT',
        'statement': ('Chủ dự án (BS V.Phong) xác nhận ngày 2026-12-20 đã xin được phép dùng Atlas cho mục đích giáo dục, '
                      'được trích ảnh và chú thích. Chưa có văn bản cấp phép trong repo: nên lưu bản thư/email cấp phép ngoài repo. '
                      'PDF ghi "All rights reserved"; KHÔNG dùng chuỗi CC BY-NC-ND 4.0 trừ khi văn bản cấp phép nêu như vậy.'),
        'attribution_policy': ('Ghi nguồn một lần trong phần thông tin/Giới thiệu của app (theo chủ dự án), không cần trên từng hình. '
                               'Hình vẫn giữ nguyên vẹn, không cắt/chú thích đè/ghép. Trường credit từng hình là dữ liệu dự phòng.'),
        'app_credit': ('Hình và chú thích giải phẫu: Tung R, Mori S, Shivkumar K. Atlas of Interventional Electrophysiology '
                       '(Anatomical Basis of Cardiac Interventions, Vol 2). Cardiotext Publishing; 2024. Dùng với sự cho phép của tác giả/nhà xuất bản cho mục đích giáo dục. '
                       + URL),
    },
    'caption_policy': ('caption_title: tiêu đề hình; caption_full: toàn bộ chú giải tiếng Anh nguyên văn từ text layer PDF '
                       '(giữ nguyên dấu gạch nối cuối dòng như "cor- onary" và số chú thích dính sau câu). Không dịch lại và trình bày như chú thích gốc.'),
    'procedures': {
        'avnrt': 'AVNRT – nhịp nhanh vòng vào nút nhĩ thất: triệt đốt đường chậm',
        'cti_flutter': 'Cuồng nhĩ phụ thuộc eo tĩnh mạch chủ dưới–van ba lá (CTI)',
        'af': 'Rung nhĩ (AF): cô lập tĩnh mạch phổi ± đường mái, eo van hai lá, thành sau',
        'ap': 'Đường phụ (AP): thành tự do trái, sau vách, thành tự do phải',
        'outflow_pvc': 'Ngoại tâm thu thất đường ra: RVOT, xoang vành ĐMC, LV summit',
    },
    'relevance_levels': {
        'primary': 'hình trực tiếp nói về vị trí/cấu trúc đích của thủ thuật',
        'related': 'giải phẫu liên quan, cấu trúc nguy hiểm kề cận, hoặc đường tiếp cận',
        'background': 'định hướng chung (góc chiếu, vị trí catheter); dùng được cho nhiều thủ thuật',
    },
    'structure_names_note': ('Tên cấu trúc: snake_case tiếng Anh theo quy ước mục 7; TẠM THỜI cho tới khi luồng E chốt danh sách mesh. '
                              'Luồng D/B cần đối chiếu với tên mesh thật.'),
    'view_values': ['AP', 'RAO', 'LAO', 'posterior', 'left_lateral', 'right_lateral', 'cranial'],
    'image_note': ('Ảnh trích nguyên bản (JPEG nhúng trong PDF, không xử lý lại; 1 ảnh đổi định dạng sang JPEG q95), thường rộng ~725 px (~100 ppi). '
                   'Nhãn trên ảnh là một phần ảnh gốc. Các trang tiếp nối 3-6 (p80–83) là hai cặp nửa-trái/nửa-phải của ảnh trải rộng hai trang.'),
    'counts': {},
}
meta['counts'] = {
    'figures': len(figs),
    'by_chapter': {str(c): sum(1 for f in figs if f['chapter'] == c) for c in CHAPTERS},
    'spotlights': sum(1 for f in figs if f['spotlight']),
    'v1': sum(1 for f in figs if f['scope'] == 'v1'),
    'outside_v1': sum(1 for f in figs if f['scope'] == 'outside_v1'),
    'by_procedure_primary': {p: sum(1 for f in figs for x in f['procedures'] if x['id'] == p and x['relevance'] == 'primary') for p in PROC.values()},
    'by_procedure_any': {p: sum(1 for f in figs for x in f['procedures'] if x['id'] == p) for p in PROC.values()},
}
json.dump({'meta': meta, 'figures': figs}, open(out_p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump(legends, open(leg_p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(json.dumps(meta['counts'], ensure_ascii=False))

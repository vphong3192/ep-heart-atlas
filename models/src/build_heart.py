"""EP Heart Atlas 3D – dựng mô hình tim minh họa (luồng E) -> models/heart.glb

Cách dựng: bề mặt liền khối bằng SDF trên lưới voxel.
  - Mỗi buồng/mạch có "khoang" (lòng) và "vỏ ngoài" = khoang nới rộng một bề dày thành.
  - Khối tim S = smooth-min mọi vỏ ngoài (nối mềm như mô hình nhựa); lòng L = hợp mọi khoang + lỗ van.
  - Thành của cấu trúc X = S ∩ vùng Voronoi của khoang X − L  -> mỗi cấu trúc là một mesh kín riêng, khít nhau.
  - Mốc trong buồng (tam giác Koch, CTI…) là mảnh hở bám mặt trong; van, dây chằng, mạch vành, bó dẫn truyền dựng tham số.
Hệ trục (cm): x+ trái bệnh nhân, y+ trên, z+ trước (trùng glTF: y lên, z ra trước).
Chạy:  python3 models/src/build_heart.py   (cần numpy scipy scikit-image trimesh fast-simplification)
Mô hình minh họa giản lược: đúng quan hệ không gian, không chính xác từng milimét.
"""
import json, sys, time
from pathlib import Path
import numpy as np
from sdf import Grid, smin, smax, rot, ellipsoid, catmull, resample, polyline_dist, plane, value_noise, sample, project, grad
from meshkit import M, extract, tube, torus, param_surface, decal, write_glb

T0 = time.time()
def log(*a):
    print(f'[{time.time() - T0:6.1f}s]', *a, flush=True)

H = float(sys.argv[1]) if len(sys.argv) > 1 else 0.1
G = Grid((-6.6, -7.4, -7.0), (7.0, 10.4, 6.2), H)
log('lưới', G.shape, 'voxel', np.prod(G.shape))
nrm = lambda v: np.asarray(v, float) / max(np.linalg.norm(v), 1e-9)

# ============================================================ khung giải phẫu
# Thất trái: elip vát về mỏm. Trục dài hướng mỏm A (xuống – trái – trước).
LV_C, LV_R, LV_ROT = np.array([2.3, -1.9, 0.1]), (1.75, 3.9, 1.75), rot(rz=34, rx=-24)
A = LV_ROT @ np.array([0, -1.0, 0])                     # hướng mỏm (world)
RV_C, RV_R, RV_ROT = np.array([-1.0, -2.4, 2.75]), (2.55, 3.2, 1.65), rot(rz=28, rx=-20)
RA_C, RA_R = np.array([-3.45, 0.75, -0.75]), (2.0, 2.75, 2.0)
LA_C, LA_R = np.array([0.55, 1.95, -3.45]), (2.95, 1.7, 1.85)
WALL = dict(left_ventricle=1.05, right_ventricle=0.45, rvot=0.45, right_atrium=0.32, raa=0.3, left_atrium=0.32, laa=0.28)

# Mạch máu: đường tâm, bán kính ngoài, bán kính lòng, đầu cắt
VESSELS = {
    'svc':  dict(pts=[(-3.45, 1.6, -0.85), (-3.4, 4.6, -0.7), (-3.25, 7.4, -0.45)], ro=1.0, ri=0.78),
    'ivc':  dict(pts=[(-3.55, -0.6, -1.75), (-3.6, -3.4, -2.0), (-3.6, -5.9, -2.15)], ro=1.08, ri=0.84),
    'aortic_root': dict(pts=[(0.1, 0.15, 0.15), (-0.05, 1.4, 0.5), (-0.25, 2.6, 0.8)], ro=1.42, ri=1.12, start_open=False),
    'aorta': dict(pts=[(-0.25, 2.5, 0.8), (-0.6, 4.6, 1.0), (-0.75, 6.4, 1.0), (-0.2, 8.1, 0.2), (1.4, 8.95, -1.2),
                       (3.0, 8.3, -2.9), (3.35, 6.8, -4.9), (3.2, 5.0, -5.75)], ro=1.15, ri=0.92, start_open=False),
    'pulmonary_artery': dict(pts=[(1.25, 2.3, 2.65), (1.85, 3.9, 1.55), (2.1, 5.0, 0.0)], ro=1.3, ri=1.02, start_open=False),
    'lpa': dict(pts=[(2.1, 5.0, 0.0), (3.7, 5.25, -1.2), (5.0, 4.7, -2.6)], ro=0.9, ri=0.68, start_open=False, mesh='pulmonary_artery'),
    'rpa': dict(pts=[(2.1, 5.0, 0.0), (0.4, 5.45, -1.55), (-1.4, 5.55, -2.25), (-2.2, 5.55, -2.4)], ro=0.88, ri=0.66, start_open=False, mesh='pulmonary_artery'),
    'lspv': dict(pts=[(1.9, 2.65, -3.4), (3.4, 3.25, -3.5), (4.6, 3.65, -3.85)], ro=0.64, ri=0.4),
    'lipv': dict(pts=[(1.9, 1.2, -4.15), (3.5, 0.75, -5.1), (4.4, 0.5, -5.6)], ro=0.62, ri=0.38),
    'rspv': dict(pts=[(-0.9, 2.65, -3.4), (-2.5, 3.3, -2.85), (-4.3, 3.7, -2.55)], ro=0.64, ri=0.4),
    'ripv': dict(pts=[(-0.9, 1.2, -4.15), (-2.4, 0.75, -4.95), (-3.4, 0.45, -5.3)], ro=0.62, ri=0.38),
}
RVOT_PTS = [(-0.5, -1.0, 3.15), (0.45, 0.9, 3.3), (1.25, 2.3, 2.65)]

# ============================================================ khoang (lòng) từng buồng
log('khoang buồng tim')
def lv_cav(P):
    return ellipsoid(P, LV_C, LV_R, LV_ROT, taper=0.32)
def lv_out(P):
    return ellipsoid(P, LV_C, (LV_R[0] + 1.05, LV_R[1] + 0.85, LV_R[2] + 1.05), LV_ROT, taper=0.3)

BB = lambda c, r, pad=1.5: (np.asarray(c) - np.max(r) - pad, np.asarray(c) + np.max(r) + pad)
cav, out = {}, {}
cav['left_ventricle'] = G.field(*BB(LV_C, LV_R, 2.5), lv_cav)
out['left_ventricle'] = G.field(*BB(LV_C, LV_R, 2.5), lv_out)

def rv_raw(P):
    return ellipsoid(P, RV_C, RV_R, RV_ROT, taper=0.25)
rv_e = G.field(*BB(RV_C, RV_R, 1.5), rv_raw)
cav['right_ventricle'] = np.maximum(rv_e, -(out['left_ventricle'] - 0.02))          # hình liềm ôm thất trái
out['right_ventricle'] = np.maximum(rv_e - WALL['right_ventricle'], -(out['left_ventricle'] + 0.6))

rC = resample(catmull(RVOT_PTS, 60), 40)
def rvot_lumen(P):
    d, t = polyline_dist(P, rC, radii=[1.4, 1.22, 1.06])
    return np.maximum(d, plane(P, rC[-1], rC[-1] - rC[-4]))
cav['rvot'] = G.field(rC.min(0) - 2.5, rC.max(0) + 2.5, rvot_lumen)
cav['rvot'] = np.maximum(cav['rvot'], -(out['left_ventricle'] - 0.02))
out['rvot'] = np.maximum(G.field(rC.min(0) - 2.5, rC.max(0) + 2.5,
                                 lambda P: np.maximum(polyline_dist(P, rC, radii=[1.95, 1.72, 1.5])[0], plane(P, rC[-1], rC[-1] - rC[-4]))),
                         -(out['left_ventricle'] + 0.5))

cav['right_atrium'] = G.field(*BB(RA_C, RA_R), lambda P: ellipsoid(P, RA_C, RA_R))
RAA_PTS = resample(catmull([(-3.05, 2.3, 0.15), (-2.55, 2.95, 1.2), (-1.75, 3.05, 1.85), (-1.05, 2.75, 2.1)], 40), 30)
RAA_C = RAA_PTS[10]
def flat_tube(P, C, radii, squash):
    # ống dẹt: nén theo trục squash (tai nhĩ dẹt như vạt)
    sq = nrm(squash); Q = P + (((P - C.mean(0)) @ sq)[..., None] * sq * 0.6).astype(np.float32)
    return polyline_dist(Q, C, radii=radii)[0]
cav['raa'] = G.field(RAA_PTS.min(0) - 2, RAA_PTS.max(0) + 2, lambda P: flat_tube(P, RAA_PTS, [0.95, 0.85, 0.55, 0.3], (0.45, 0.2, -0.85)))
cav['left_atrium'] = G.field(*BB(LA_C, LA_R), lambda P: ellipsoid(P, LA_C, LA_R))
LAA_PTS = resample(catmull([(2.6, 2.45, -2.25), (3.55, 2.85, -1.65), (4.05, 2.7, -0.45), (3.75, 2.2, 0.45), (3.2, 1.85, 0.9)], 50), 36)
cav['laa'] = G.field(LAA_PTS.min(0) - 2, LAA_PTS.max(0) + 2, lambda P: flat_tube(P, LAA_PTS, [0.78, 0.72, 0.62, 0.45, 0.28], (0.75, 0.0, 0.65)))
for k in ('right_atrium', 'raa', 'left_atrium', 'laa'):
    out[k] = cav[k] - WALL[k]

# ---------- mạch máu
log('mạch máu')
vlum, vout, vcore = {}, {}, {}
VC = {}
for name, d in VESSELS.items():
    C = resample(catmull(d['pts'], 80), 60); VC[name] = C
    tend = C[-1] - C[-3]
    pad = d['ro'] + 1.0
    def lum(P, C=C, d=d, tend=tend):
        x, _ = polyline_dist(P, C)
        f = x - d['ri']
        f = np.maximum(f, plane(P, C[-1] + nrm(tend) * 0.4, tend))
        return f
    def ou(P, C=C, d=d, tend=tend):
        x, _ = polyline_dist(P, C)
        return np.maximum(x - d['ro'], plane(P, C[-1], tend))
    vlum[name] = G.field(C.min(0) - pad, C.max(0) + pad, lum)
    vout[name] = G.field(C.min(0) - pad, C.max(0) + pad, ou)

# Xoang Valsalva: ba túi phình ở gốc ĐM chủ
root = VC['aortic_root']
AV = root[2].copy()                                  # tâm van ĐM chủ (ngay trên đường ra thất trái)
Tao = nrm(root[12] - root[0])
Xp = nrm(np.array([1.0, 0, 0]) - Tao * Tao[0]); Zp = np.cross(Xp, Tao)
cusp_dir = lambda a: np.cos(a) * Xp + np.sin(a) * Zp
CUSP_ANG = {'right': 1.75, 'left': 1.75 - 2.094, 'non': 1.75 + 2.094}   # RCC trước, LCC trái–sau, NCC phải–sau
SIN_C = AV + Tao * 0.75
for k, a in CUSP_ANG.items():
    c = SIN_C + cusp_dir(a) * 0.62
    bul = G.field(c - 2.2, c + 2.2, lambda P, c=c: ellipsoid(P, c, (0.95, 0.95, 0.95)))
    vlum['aortic_root'] = smin(vlum['aortic_root'], bul, 0.35)
    vout['aortic_root'] = smin(vout['aortic_root'], bul - 0.28, 0.35)

# ---------- xoang vành: đi trong rãnh nhĩ thất sau, đổ vào nhĩ phải
# đoạn gần: từ lòng nhĩ phải, qua lỗ xoang vành (thấp, sau–dưới tam giác Koch), qua khoang tháp dưới
CS_RAW = [(-2.75, -1.05, -1.1), (-2.15, -1.55, -1.55), (-1.25, -1.2, -2.45), (-0.3, -0.5, -3.1)]

# ---------- lỗ van (nối khoang)
def mid_boundary(a_field, b_field, p0, p1, n=200):
    """Điểm trên đoạn p0→p1 nơi hai trường bằng nhau (ranh giới Voronoi)."""
    ts = np.linspace(0, 1, n); pts = p0[None] + ts[:, None] * (p1 - p0)[None]
    diff = sample(a_field, G, pts) - sample(b_field, G, pts)
    i = np.argmin(np.abs(diff))
    return pts[i]

TV_P0, TV_P1 = RA_C + np.array([0.6, -0.95, 0.75]), RV_C + np.array([-0.35, 0.95, -0.85])
MV_P0, MV_P1 = LA_C + np.array([0.75, -0.95, 1.35]), LV_C + np.array([-0.45, 1.75, -0.95])
LVOT_P0, LVOT_P1 = LV_C + np.array([-1.3, 1.65, -0.05]), AV + Tao * 0.15

def capsule(P, a, b, r):
    return polyline_dist(P, np.array([a, b]))[0] - r
orif = {
    'tv': G.field(np.minimum(TV_P0, TV_P1) - 2, np.maximum(TV_P0, TV_P1) + 2, lambda P: capsule(P, TV_P0, TV_P1, 1.3)),
    'mv': G.field(np.minimum(MV_P0, MV_P1) - 2, np.maximum(MV_P0, MV_P1) + 2, lambda P: capsule(P, MV_P0, MV_P1, 1.3)),
    'lvot': G.field(np.minimum(LVOT_P0, LVOT_P1) - 2, np.maximum(LVOT_P0, LVOT_P1) + 2, lambda P: capsule(P, LVOT_P0, LVOT_P1, 1.0)),
}

orif['tv'] = np.maximum(orif['tv'], -vout['aortic_root'])      # giữ nguyên thành gốc ĐM chủ cạnh lỗ van ba lá

# ---------- cơ nhú (cột cơ trong thất trái, phải): trừ khỏi khoang
def local_lv(p):
    return LV_C + LV_ROT @ np.asarray(p, float)
PM = {
    'al': (local_lv((1.35, -1.6, 0.55)), local_lv((0.75, 0.55, 0.25))),      # trước–bên
    'pm': (local_lv((0.35, -1.6, -1.35)), local_lv((0.2, 0.55, -0.75))),     # sau–giữa
}
def local_rv(p):
    return RV_C + RV_ROT @ np.asarray(p, float)
PM_RV = (local_rv((-1.1, -1.3, 0.9)), local_rv((-0.4, 0.6, 0.2)))
pm_field = np.full(G.shape, 20, np.float32)
for a, b in list(PM.values()):
    pm_field = np.minimum(pm_field, G.field(np.minimum(a, b) - 1.5, np.maximum(a, b) + 1.5,
                                            lambda P, a=a, b=b: polyline_dist(P, np.array([a, b]), radii=[0.48, 0.2])[0]))
pm_field = np.minimum(pm_field, G.field(np.minimum(*PM_RV) - 1.5, np.maximum(*PM_RV) + 1.5,
                                        lambda P: polyline_dist(P, np.array(PM_RV), radii=[0.38, 0.16])[0]))

# bè cơ: nhiễu mịn trên mặt trong hai thất
log('bè cơ')
noise = value_noise(G.shape, 6, seed=7) * 0.55 + value_noise(G.shape, 3, seed=11) * 0.45
for k in ('left_ventricle', 'right_ventricle'):
    depth = np.clip(-cav[k] / 0.6, 0, 1) * np.clip((cav[k] + 2.0) / 0.6, 0, 1)
    cav[k] = cav[k] + 0.16 * noise * (1 - 0.6 * depth)
    cav[k] = np.maximum(cav[k], -pm_field)

# mào tận và gờ Eustachian: gờ cơ nhô vào lòng nhĩ phải
def ra_pt(phi, th, inner=True, off=0.0):
    d = np.array([np.sin(th) * np.cos(phi), np.cos(th), np.sin(th) * np.sin(phi)])
    r = np.array(RA_R) - (0 if not inner else 0)
    p = RA_C + d * r
    n = nrm(d / np.array(RA_R))
    return p + n * off
CRISTA = np.array([ra_pt(4.25, t) for t in np.linspace(0.55, 2.5, 14)])
_ivc = VC['ivc'][0]                                       # bờ trước lỗ TM chủ dưới, từ phía vách (gần lỗ xoang vành) ra thành bên
EUST = np.array([_ivc + np.array([np.cos(a) * 0.94, -1.0, np.sin(a) * 0.94]) for a in np.linspace(0.1, 2.9, 14)])
EUST = project(cav['right_atrium'], G, EUST, off=0.0)
ridge = np.minimum(
    G.field(CRISTA.min(0) - 1, CRISTA.max(0) + 1, lambda P: polyline_dist(P, CRISTA, radii=[0.18, 0.32, 0.32, 0.22])[0]),
    G.field(EUST.min(0) - 1, EUST.max(0) + 1, lambda P: polyline_dist(P, EUST, radii=[0.12, 0.22, 0.22, 0.16])[0]))
cav['right_atrium'] = np.maximum(cav['right_atrium'], -ridge)

# hố bầu dục: chỗ mỏng trên vách liên nhĩ (lõm từ phía nhĩ phải)
# vị trí: điểm vách gần nhất giữa hai nhĩ, lệch sau–dưới
FO_C = project(cav['right_atrium'], G, (RA_C + nrm(LA_C - RA_C) * 2.2 + np.array([0.0, -0.35, 0.1]))[None], off=0.0)[0]

# ============================================================ hợp khối
log('hợp khối')
K = 0.55
CHAMBERS = ['left_ventricle', 'right_ventricle', 'rvot', 'right_atrium', 'raa', 'left_atrium', 'laa']
VK = {'svc': 0.6, 'ivc': 0.6, 'aortic_root': 0.45, 'aorta': 0.3, 'pulmonary_artery': 0.45, 'lpa': 0.2, 'rpa': 0.25,
      'lspv': 0.45, 'lipv': 0.45, 'rspv': 0.45, 'ripv': 0.45}
def fuse(skip=()):
    s = smin(smin(out['left_ventricle'], out['right_ventricle'], 1.1), out['rvot'], 1.0)
    for k in CHAMBERS[3:]:
        if k not in skip:
            s = smin(s, out[k], K)
    s = smin(s, orif['tv'] - 0.42, 0.35)           # thành quanh lỗ van ba lá: vòng van và lá van không lộ ra mặt dưới tim
    for k, kk in VK.items():
        s = smin(s, vout[k], kk)
    return s
# Khối chưa có tiểu nhĩ trái: ĐM mũ và TM tim lớn đi DƯỚI tiểu nhĩ, nên phải tìm rãnh trên khối này.
# Chiếu lên khối đã hợp tiểu nhĩ sẽ đẩy mạch vắt lên mặt tiểu nhĩ.
S0 = fuse(skip=('laa',))
S = fuse()

# ---------- tâm và trục các lỗ van nhĩ–thất (ranh giới Voronoi giữa khoang nhĩ và thất)
TV_C = mid_boundary(cav['right_atrium'], cav['right_ventricle'], TV_P0, TV_P1); TV_N = nrm(TV_P1 - TV_P0)
MV_C = mid_boundary(cav['left_atrium'], cav['left_ventricle'] - 0.5, MV_P0, MV_P1); MV_N = nrm(MV_P1 - MV_P0)
TV_R = 1.42; MV_R = 1.45

def basis(n):
    n = nrm(n); a = np.array([1.0, 0, 0]) if abs(n[0]) < 0.9 else np.array([0, 1.0, 0])
    e1 = nrm(np.cross(n, a)); e2 = np.cross(n, e1); return e1, e2

def ring_arc(c, n, R, t0, t1, via, m=40, lift=0.0):
    """Cung tròn quanh trục n (tâm c, bán kính R) từ hướng t0 tới t1, đi qua phía via."""
    e1, e2 = basis(n)
    ang = lambda t: np.arctan2((np.asarray(t) - c) @ e2, (np.asarray(t) - c) @ e1)
    a0, a1, av = ang(t0), ang(t1), ang(via)
    d = (a1 - a0) % (2 * np.pi)
    if (av - a0) % (2 * np.pi) > d:
        d = d - 2 * np.pi
    aa = a0 + np.linspace(0, d, m)
    return c + n * lift + R * (np.cos(aa)[:, None] * e1 + np.sin(aa)[:, None] * e2)

def groove(pts, field, off, n=60, it=4):
    """Đường trên mặt ngoài: chiếu lên mặt đẳng trị, làm trơn, chiếu lại."""
    C = resample(np.asarray(pts, float), n)
    for _ in range(it):
        C = project(field, G, C, off=off)
        k = np.array([1, 2, 3, 2, 1], float); k /= k.sum()
        Cs = C.copy()
        for i in range(3):
            Cs[2:-2, i] = np.convolve(C[:, i], k, 'valid')
        C = Cs
    return project(field, G, C, off=off)

# ---------- rãnh nhĩ thất trái: khe giữa mặt ngoài thất trái và mặt ngoài nhĩ trái
OUT_V = smin(out['left_ventricle'], out['right_ventricle'], 1.1)
_e1, _e2 = basis(MV_N)
def mv_ang(p):
    q = np.asarray(p, float) - MV_C
    return np.degrees(np.arctan2(q @ _e2, q @ _e1)) % 360

def av_groove(degs, dv, da):
    """Điểm trong rãnh ở từng góc quanh trục van hai lá, cách mặt thất dv và mặt nhĩ da (cm).
    Góc: ~210 sau–dưới, ~270 bên trái, ~300 dưới tiểu nhĩ trái, ~340 trước."""
    degs = np.asarray(degs, float); dv = np.broadcast_to(dv, degs.shape); da = np.broadcast_to(da, degs.shape)
    rr, hh = np.meshgrid(np.linspace(0.8, 4.2, 171), np.linspace(-2.5, 2.5, 251))
    C = []
    for a, v, w in zip(np.radians(degs), dv, da):
        P = (MV_C + rr[..., None] * (np.cos(a) * _e1 + np.sin(a) * _e2) + hh[..., None] * MV_N).reshape(-1, 3)
        C.append(P[((sample(OUT_V, G, P) - v) ** 2 + (sample(out['left_atrium'], G, P) - w) ** 2).argmin()])
    return np.array(C)

def smooth_path(C, n, it=6):
    C = resample(np.asarray(C, float), n)
    for _ in range(it):
        C[1:-1] = (C[:-2] + 2 * C[1:-1] + C[2:]) / 4
    return C

# ---------- xoang vành: rãnh nhĩ thất sau (theo vòng van hai lá phía sau), đổ vào nhĩ phải
CS_END = 262.0
_raw = resample(catmull(CS_RAW, 40), 16)
_raw[5:] = project(S0, G, _raw[5:], off=0.15)
_deg = np.linspace(mv_ang(_raw[-1]) + 6, CS_END, 40)
csC = smooth_path(np.vstack([_raw, av_groove(_deg, np.linspace(0.45, 0.75, 40), 0.2)]), 60, it=12)
cs_out = G.field(csC.min(0) - 1.5, csC.max(0) + 1.5,
                 lambda P: np.maximum(polyline_dist(P, csC, radii=[0.58, 0.52, 0.38])[0], plane(P, csC[-1], csC[-1] - csC[-3])))
cs_lum = G.field(csC.min(0) - 1.5, csC.max(0) + 1.5,
                 lambda P: np.maximum(polyline_dist(P, csC, radii=[0.42, 0.34, 0.21])[0], plane(P, csC[-1] + nrm(csC[-1] - csC[-3]) * 0.4, csC[-1] - csC[-3])))
S0 = smin(S0, cs_out, 0.25)
S = smin(S, cs_out, 0.25)
vout['cs'] = cs_out; vlum['cs'] = cs_lum; VC['cs'] = csC

# ---------- mạch vành theo rãnh nhĩ thất và rãnh liên thất (khắc rãnh nhẹ)
LCC_P = SIN_C + cusp_dir(CUSP_ANG['left']) * 1.5 + Tao * 0.1
RCC_P = SIN_C + cusp_dir(CUSP_ANG['right']) * 1.5 + Tao * 0.1
LM_BIF = project(S, G, np.array([[2.0, 1.15, 0.65]]), off=0.1)[0]
CRUX = project(S, G, (TV_C * 0.45 + MV_C * 0.55 + np.array([0.0, -1.3, -2.0]))[None], off=0.0)[0]
# RCA: rãnh nhĩ thất phải, sát vòng van ba lá, dưới tiểu nhĩ phải (tìm trên khối chưa có hai tiểu nhĩ)
S_RCA = smin(fuse(skip=('laa', 'raa')), cs_out, 0.25)
_t1, _t2 = basis(TV_N)
_a = np.radians(np.linspace(-12, 200, 60))
_h = np.interp(np.degrees(_a), [-12, 60, 100, 150, 200], [-0.3, -0.45, -0.35, -0.1, -0.1])
rca_ring = TV_C + TV_N * _h[:, None] + 1.9 * (np.cos(_a)[:, None] * _t1 + np.sin(_a)[:, None] * _t2)
pda = [CRUX, CRUX + np.array([0.6, -1.4, 0.6]), CRUX + np.array([1.3, -2.8, 1.3])]
lad_pts = [LM_BIF, (2.25, 0.2, 3.05), (2.15, -1.7, 4.15), (3.05, -3.8, 4.05), (4.15, -5.6, 2.9), (4.8, -6.35, 1.7)]
COR = {}
_rc = resample(catmull(np.vstack([RCC_P[None], rca_ring[::6], rca_ring[-1:], pda]), 200), 90)
_rc[2:] = project(S_RCA, G, _rc[2:], off=0.05)
COR['rca'] = smooth_path(_rc, 90, it=25)
COR['lad'] = np.vstack([LM_BIF[None], groove(resample(catmull(lad_pts, 120), 80)[2:], S, 0.0, 70)])
# ĐM mũ: từ chỗ chia đi trên mặt thất trái, dưới tiểu nhĩ trái, vào rãnh nhĩ thất rồi vòng ra sau, phía thất so với xoang vành
_a = np.linspace(308, 222, 30)
_ring = av_groove(_a, np.r_[np.full(24, 0.12), np.linspace(0.08, -0.3, 6)], 0.4)       # đoạn tận chìm dần vào cơ thất
_lead = project(OUT_V, G, resample(np.vstack([LM_BIF, _ring[0]]), 14)[1:-1], off=0.12)
COR['lcx'] = smooth_path(np.vstack([LM_BIF[None], _lead, _ring]), 60, it=12)
# TM tim lớn: nối đầu xa xoang vành, phía nhĩ so với ĐM mũ; bắt chéo nông hơn ĐM mũ rồi xuống rãnh liên thất trước, bên trái LAD
_a = np.linspace(CS_END + 4, 296, 12)
_ring = av_groove(_a, 0.65, 0.22)
_lead = project(S0, G, resample(catmull([_ring[-1], (3.05, 1.35, -0.5), (3.0, 0.95, 1.0), (2.75, 0.1, 3.3), (2.6, -1.4, 4.1), (2.85, -2.9, 4.3)], 80), 50)[1:],
                off=np.r_[np.linspace(0.62, 0.62, 8), np.linspace(0.62, 0.12, 12), np.full(29, 0.12)])
GCV = smooth_path(np.vstack([csC[44:], _ring[1:], _lead[3:]]), 90, it=40)   # gối lên đoạn cuối xoang vành cho liền mạch
# tiểu nhĩ trái phủ lên hai mạch: mặt dưới tiểu nhĩ lõm vừa đủ, mạch không chui vào thành hay lòng tiểu nhĩ
for _C, _r in ((COR['lcx'], 0.2), (GCV, 0.3)):
    _d = G.field(_C.min(0) - 2, _C.max(0) + 2, lambda P, C=_C: polyline_dist(P, C)[0])
    cav['laa'] = smax(cav['laa'], _r + 0.04 + WALL['laa'] - _d, 0.15)
out['laa'] = cav['laa'] - WALL['laa']
_d = G.field(COR['rca'].min(0) - 2, COR['rca'].max(0) + 2, lambda P: polyline_dist(P, COR['rca'])[0])
cav['raa'] = smax(cav['raa'], 0.19 + 0.04 + WALL['raa'] - _d, 0.15)
out['raa'] = cav['raa'] - WALL['raa']
S = smin(fuse(), cs_out, 0.25)
carve = np.full(G.shape, 20, np.float32)
for name, C in COR.items():
    carve = np.minimum(carve, G.field(C.min(0) - 1, C.max(0) + 1, lambda P, C=C: polyline_dist(P, C)[0] - 0.3))
CARVE = carve

# ---------- lòng tổng
log('lòng tổng')
# khoang buồng không được lấn vào thành động mạch kề bên (tránh thủng giữa nhĩ phải và gốc ĐM chủ...)
ART = ['aortic_root', 'aorta', 'pulmonary_artery', 'lpa', 'rpa']
for k in ('right_atrium', 'raa', 'left_atrium', 'laa', 'rvot', 'right_ventricle'):
    for a_ in ART:
        if k in ('rvot', 'right_ventricle') and a_ != 'aortic_root':
            continue
        cav[k] = np.maximum(cav[k], -(vout[a_] - 0.22))
L = np.minimum(cav['left_ventricle'], cav['right_ventricle'])
L = smin(L, cav['rvot'], 0.4)
L = smin(L, smin(cav['right_atrium'], cav['raa'], 0.5), 0.0)
L = np.minimum(L, smin(cav['left_atrium'], cav['laa'], 0.45))
for k in orif:
    L = np.minimum(L, orif[k])
L = np.maximum(L, S + 0.22)                      # khoang buồng/lỗ van luôn cách mặt ngoài ≥ 0,22 cm
for k in vlum:
    L = np.minimum(L, vlum[k])
# rãnh mạch vành: chỉ khắc nơi thành đủ dày (không thủng thành nhĩ mỏng)
S = smax(S, -np.maximum(CARVE, 0.5 - L), 0.3)
# hố bầu dục: lõm phía nhĩ phải
_fo = FO_C - nrm(grad(cav['right_atrium'], G, FO_C[None])[0]) * 0.3      # tâm lõm lùi vào lòng nhĩ: lõm nông ~0,15 cm
L = smin(L, G.field(FO_C - 1.5, FO_C + 1.5, lambda P: ellipsoid(P, _fo, (0.45, 0.52, 0.45))), 0.15)

# khoang không được xuyên ra ngoài khối
S = np.maximum(S, -(L + 0.18)) if False else S

# ============================================================ vùng Voronoi -> mesh
log('vùng')
core = {
    'left_ventricle': cav['left_ventricle'] - 0.5, 'right_ventricle': cav['right_ventricle'], 'rvot': cav['rvot'] + 0.15,
    'right_atrium': cav['right_atrium'], 'raa': cav['raa'] + 0.1, 'left_atrium': cav['left_atrium'], 'laa': cav['laa'] + 0.1,
}
# viền lỗ van ba lá thuộc nhĩ phải (phía nhĩ) và thất phải (phía thất), không thuộc gốc ĐM chủ kề bên
_side = 0.5 * np.clip(G.field(G.lo, G.hi, lambda P: plane(P, TV_C, TV_N)), -0.4, 0.4)
_rim = np.maximum(orif['tv'], 5 * orif['tv'])          # dốc đứng ở ngoài lỗ van: chỉ giành phần viền, không lấn gốc ĐM chủ
core['right_atrium'] = np.minimum(core['right_atrium'], _rim + _side)
core['right_ventricle'] = np.minimum(core['right_ventricle'], _rim - _side)
del _side, _rim
VMESH = {'lpa': 'pulmonary_artery', 'rpa': 'pulmonary_artery'}
for k in vlum:
    core.setdefault(VMESH.get(k, k), None)
    c = vlum[k] + 0.3 + (0.15 if k in ('lspv', 'lipv', 'rspv', 'ripv') else 0) + (0.35 if k == 'cs' else 0)
    m = VMESH.get(k, k)
    core[m] = c if core[m] is None else np.minimum(core[m], c)
names = list(core.keys())
stack = np.stack([core[n] for n in names])
order = np.argsort(stack, axis=0)
min1 = np.take_along_axis(stack, order[:1], 0)[0]; min2 = np.take_along_axis(stack, order[1:2], 0)[0]
del order

# Cửa sổ thành tự do nhĩ phải (mở như cánh cửa, bản lề đứng ở mép sau)
WIN = dict(phi=(1.7, 4.05), th=(0.8, 2.4))
def win_field(P):
    q = (P - RA_C) / np.array(RA_R, np.float32)
    rr = np.linalg.norm(q, axis=-1) + 1e-6
    th = np.arccos(np.clip(q[..., 1] / rr, -1, 1))
    phi = np.mod(np.arctan2(q[..., 2], q[..., 0]), 2 * np.pi)
    pc, pw = np.mean(WIN['phi']), (WIN['phi'][1] - WIN['phi'][0]) / 2
    tc, tw = np.mean(WIN['th']), (WIN['th'][1] - WIN['th'][0]) / 2
    return (smax(np.abs(phi - pc) - pw, np.abs(th - tc) - tw, 0.25) * 2.0).astype(np.float32)
win = G.field(RA_C - 3.5, RA_C + 3.5, win_field)

BUDGET = {'left_ventricle': 30000, 'right_ventricle': 22000, 'rvot': 8000, 'right_atrium': 20000, 'ra_free_wall': 8000,
          'raa': 6000, 'left_atrium': 18000, 'laa': 6000, 'svc': 5000, 'ivc': 5000, 'aortic_root': 9000, 'aorta': 12000,
          'pulmonary_artery': 12000, 'lspv': 3000, 'lipv': 3000, 'rspv': 3000, 'ripv': 3000, 'cs': 4000}
MESH, FIELD = {}, {}
for i, n in enumerate(names):
    other = np.where(stack[i] <= min1, min2, min1)
    reg = (stack[i] - other) * 0.5 - 0.05          # chồng 0,05 cm để không hở khe giữa các mesh
    f = np.maximum(np.maximum(S, reg), -L)
    if n == 'right_atrium':
        for nm, ff in (('right_atrium', smax(f, -win - 0.06, 0.12)), ('ra_free_wall', smax(f, win - 0.06, 0.12))):
            MESH[nm] = extract(ff, G, BUDGET[nm], parts=[S, -L]); FIELD[nm] = ff
            log(nm, len(MESH[nm].f))
        continue
    MESH[n] = extract(f, G, BUDGET.get(n, 8000), parts=[S, -L]); FIELD[n] = f
    log(n, len(MESH[n].f))
del stack

# ============================================================ mốc giải phẫu
log('mốc')
def inner_faces(name, tol=0.07):
    return lambda c: np.abs(sample(L, G, c)) < tol
RA_all = M.merge([MESH['right_atrium']])

def ring_center(a_field, b_field, p0, p1):
    return mid_boundary(a_field, b_field, p0, p1)
PV_C = rC[-1].copy(); PV_N = nrm(rC[-1] - rC[-4])
AO_N = Tao.copy()

def ring_pt(c, n, R, toward):
    d = np.asarray(toward, float) - c; d = d - n * (d @ n); d = nrm(d)
    return c + d * R

# lỗ xoang vành trên mặt trong nhĩ phải
RAcav = cav['right_atrium']
_out = sample(RAcav, G, csC) > 0.05
_i = int(np.argmax(_out))                                  # chỗ xoang vành rời khoang nhĩ phải = lỗ xoang vành
CS_OS = csC[_i].copy(); CS_OS_N = nrm(csC[max(_i - 1, 0)] - csC[min(_i + 2, len(csC) - 1)])
TV_POSTSEPT = ring_pt(TV_C, TV_N, TV_R, CS_OS)             # vòng ba lá: góc sau vách (gần lỗ xoang vành)
TV_ANTSEPT = ring_pt(TV_C, TV_N, TV_R, AV)                 # vòng ba lá: góc trước vách (gần gốc ĐM chủ)
TV_SEPT = ring_pt(TV_C, TV_N, TV_R, (TV_POSTSEPT + TV_ANTSEPT) / 2)
TV_INF = ring_pt(TV_C, TV_N, TV_R, TV_C + np.array([-0.6, -2.0, -0.8]))
AVN = project(L, G, (TV_ANTSEPT * 0.72 + TV_POSTSEPT * 0.28 - TV_N * 0.65)[None], off=0.0)[0]
IVC_RIM = project(RAcav, G, (VC['ivc'][0] + nrm(TV_INF - VC['ivc'][0]) * 1.0)[None], off=0.0)[0]
log('khoảng cách lỗ xoang vành – nút nhĩ thất', round(float(np.linalg.norm(CS_OS - AVN)), 2), 'cm; CTI', round(float(np.linalg.norm(TV_INF - IVC_RIM)), 2), 'cm')

def tri_mask(A_, B_, C_, thick=0.9):
    n = nrm(np.cross(B_ - A_, C_ - A_))
    def f(c):
        d = (c - A_) @ n
        p = c - d[:, None] * n
        v0, v1, v2 = C_ - A_, B_ - A_, p - A_
        d00, d01, d11 = v0 @ v0, v0 @ v1, v1 @ v1
        d20, d21 = v2 @ v0, v2 @ v1
        den = d00 * d11 - d01 * d01
        v = (d11 * d20 - d01 * d21) / den; w = (d00 * d21 - d01 * d20) / den
        return (v >= 0) & (w >= 0) & (v + w <= 1) & (np.abs(d) < thick)
    return f

def band_mask(C, r):
    C = np.asarray(C, float)
    return lambda c: polyline_dist(c.astype(np.float32), C)[0] < r

inner = lambda c: np.abs(sample(L, G, c)) < 0.08
outer = lambda c: np.abs(sample(S, G, c)) < 0.08
RAw = MESH['right_atrium']
both = lambda m: (lambda c: m(c) & inner(c))
LMK = {}
LMK['koch_triangle'] = decal(RAw, both(tri_mask(CS_OS + nrm(AVN - CS_OS) * 0.35, TV_POSTSEPT - TV_N * 0.15, AVN)), -0.035)
CTI_C = resample(np.array([TV_INF, IVC_RIM]), 10)
LMK['cti'] = decal(RAw, both(band_mask(CTI_C, 0.62)), -0.035)
LMK['eustachian_ridge'] = decal(RAw, both(band_mask(EUST, 0.34)), -0.04)          # EUST là trục của gờ, nằm sâu ~0,15 cm dưới mặt
LMK['crista_terminalis'] = decal(RAw, both(band_mask(resample(catmull(project(L, G, CRISTA, 0.0), 40), 30), 0.38)), -0.04)
septal = lambda c: (sample(core['left_atrium'], G, c) < 1.15) & inner(c)
LMK['interatrial_septum'] = decal(RAw, septal, -0.02)
_sv = LMK['interatrial_septum'].v
FO_P = _sv.mean(0) + np.array([0.0, -0.35, -0.25])
FO_P = _sv[np.argmin(np.linalg.norm(_sv - FO_P, axis=1))]
LMK['fossa_ovalis'] = decal(RAw, lambda c: (np.linalg.norm(c - FO_P, axis=1) < 0.8) & septal(c), -0.045)
LMK['cs_ostium'] = torus(CS_OS, CS_OS_N, 0.42, 0.07, 36, 8)

# AMC: dải xơ giữa van ĐM chủ (lá vành trái/không vành) và lá trước van hai lá – mặt trong buồng
AO_MV = ring_pt(AV, AO_N, 1.1, MV_C)
MV_AO = ring_pt(MV_C, MV_N, MV_R, AV)
LMK['aortomitral_continuity'] = decal(M.merge([MESH['left_ventricle'], MESH['aortic_root']]),
                                      lambda c: (polyline_dist(c.astype(np.float32), resample(np.array([AO_MV, MV_AO]), 8))[0] < 0.55) & inner(c), -0.035)
# LV summit: mặt thượng tâm mạc đỉnh thất trái, giữa LAD và LCx gần chỗ chia
SUMMIT_C = project(S, G, (LM_BIF + np.array([0.15, -0.75, -0.2]))[None], 0.0)[0]
LMK['lv_summit'] = decal(MESH['left_ventricle'], lambda c: (np.linalg.norm(c - SUMMIT_C, axis=1) < 0.95) & outer(c), 0.03)

# ============================================================ van
log('van')
VALVE = {}
VALVE['tricuspid_annulus'] = torus(TV_C, TV_N, TV_R, 0.12, 64, 10)
VALVE['mitral_annulus'] = torus(MV_C, MV_N, MV_R, 0.12, 64, 10)
VALVE['pulmonic_annulus'] = torus(PV_C, PV_N, 1.02, 0.1, 56, 10)
VALVE['aortic_annulus'] = torus(AV, AO_N, 1.12, 0.11, 56, 10)

def leaflets(c, n, R, lobes, u0, depth, pm_tips, nchord=6):
    e1, e2 = basis(n)
    def edge_depth(u):
        return depth * (0.45 + 0.55 * np.abs(np.cos(lobes * 0.5 * (u - u0))) ** 0.7)
    def fn(u, v):
        a = u * 2 * np.pi
        dd = edge_depth(a) * v
        rad = R * (1 - 0.38 * v ** 1.2)
        return c + n * (dd + 0.04) + (np.cos(a) * e1 + np.sin(a) * e2) * rad
    surf = param_surface(fn, 72, 10, wrap_u=True)
    parts = [surf]
    # dây chằng: từ mép tự do tới đỉnh cơ nhú gần nhất
    for k in range(lobes * nchord):
        u = (k + 0.5) / (lobes * nchord)
        p = fn(u, 1.0)
        tip = min(pm_tips, key=lambda t: np.linalg.norm(t - p))
        parts.append(tube(resample(np.array([p, tip]), 6), 0.035, nR=6, caps=False))
    return M.merge(parts)

pm_tips_lv = [b for a, b in PM.values()]
e1, e2 = basis(MV_N)
ang_ao = np.arctan2((nrm(AV - MV_C) @ e2), (nrm(AV - MV_C) @ e1)) / (2 * np.pi)
def inside_tip(p, cavf, centre, margin=-0.35):
    p = np.asarray(p, float)
    for _ in range(40):
        if sample(cavf, G, p[None])[0] < margin:
            return p
        p = p + (centre - p) * 0.1
    return p
e1t, e2t = basis(TV_N)
tv_tips = [inside_tip(TV_C + TV_N * 2.7 + (np.cos(a) * e1t + np.sin(a) * e2t) * 1.0, cav['right_ventricle'], RV_C) for a in (0.4, 2.5, 4.6)]
pm_tips_lv = [inside_tip(t, cav['left_ventricle'], LV_C) for t in pm_tips_lv]
VALVE['mitral_leaflet'] = leaflets(MV_C, MV_N, MV_R - 0.05, 2, ang_ao * 2 * np.pi, 1.55, pm_tips_lv)
VALVE['tricuspid_leaflet'] = leaflets(TV_C, TV_N, TV_R - 0.05, 3, 0.4, 1.35, tv_tips, nchord=4)

# lá van ĐM chủ: ba túi bán nguyệt mở lên trên
for key, a in CUSP_ANG.items():
    d = cusp_dir(a)
    def fn(u, v, d=d):
        # u: ngang qua lá (−1..1), v: từ chỗ bám (0) tới bờ tự do (1)
        uu = (u * 2 - 1) * 1.0
        e = np.cross(Tao, d)
        rim = AV + Tao * (0.85 - 0.75 * (1 - uu * uu)) + d * 1.05 * np.cos(uu * 0.95) + e * 1.05 * np.sin(uu * 0.95)
        free = AV + Tao * 0.85 + d * 0.06 + e * uu * 0.05
        bulge = (1 - v) * v * 0.35
        return rim * (1 - v) + free * v - Tao * bulge
    VALVE['aortic_cusp_' + key] = param_surface(fn, 16, 8)

# ============================================================ dẫn truyền, mạch vành, cấu trúc lân cận
log('dẫn truyền, mạch vành')
TUBE = {}
TUBE['av_node'] = None
avn_c = AVN + nrm(grad(L, G, AVN[None])[0]) * 0.1
def blob(c, r, ax):
    e1, e2 = basis(ax)
    def fn(u, v):
        a, b = u * 2 * np.pi, v * np.pi
        return c + (np.cos(a) * np.sin(b) * e1 * r[0] + np.sin(a) * np.sin(b) * e2 * r[1] + np.cos(b) * nrm(ax) * r[2])
    return param_surface(fn, 18, 10)
AVN_AX = nrm(AVN - CS_OS)
TUBE['av_node'] = blob(avn_c, (0.2, 0.14, 0.3), AVN_AX)
# bó His: xuyên thể xơ trung tâm, chạy dưới vách màng tới mào vách liên thất
# chỗ His ló ra phía thất trái: ngay dưới vách màng, giữa lá vành phải và lá không vành
_rn = (CUSP_ANG['right'] + CUSP_ANG['non']) / 2
LV_SEPT_TOP = project(L, G, (AV + cusp_dir(_rn) * 1.0 - Tao * 0.6)[None], off=-0.1)[0]
_into = nrm(grad(L, G, AVN[None])[0])
his = resample(catmull([avn_c, avn_c + _into * 0.3 + AVN_AX * 0.08, LV_SEPT_TOP], 30), 24)
TUBE['his_bundle'] = tube(his, 0.11, nR=8)
# bó nhánh trái: các sợi tỏa trên mặt vách thất trái
fans = []
for loc in [(-1.75, -0.6, 0.9), (-1.4, -2.2, 0.5), (-1.7, -1.3, -0.4), (-1.1, -2.6, -0.6)]:
    C = resample(np.array([LV_SEPT_TOP, local_lv((-1.35, 1.3, 0.55)), local_lv((np.array(loc) + np.array([-1.35, 1.3, 0.55])) / 2), local_lv(loc)]), 26)
    C = project(L, G, C, off=-0.07)
    fans.append(tube(resample(catmull(C, 30), 24), 0.06, nR=6))
TUBE['left_bundle_branch'] = M.merge(fans)

# mạch vành: trên mặt ngoài (trong rãnh)
for name, C in COR.items():
    C2 = C.copy()
    if name == 'lad':                        # ĐM mũ, RCA đã nằm đúng trong rãnh, không chiếu lại lên khối có tiểu nhĩ
        C2[1:] = groove(C[1:], S, 0.1, len(C) - 1, it=2)
    r = 0.2 if name != 'rca' else 0.19
    TUBE[name] = tube(resample(catmull(C2[::2], 140), 110), [r, r, r * 0.85, r * 0.6], nR=10)
lm = resample(np.array([LCC_P, (LCC_P + LM_BIF) / 2 + np.array([0, 0.15, 0.1]), LM_BIF]), 12)
lm[1:-1] = project(S, G, lm[1:-1], off=0.1)
TUBE['left_main'] = tube(resample(catmull(lm, 30), 20), 0.24, nR=10)
TUBE['great_cardiac_vein'] = tube(resample(catmull(GCV[::2], 120), 90), [0.26, 0.41, 0.37, 0.32, 0.28, 0.25, 0.22, 0.2, 0.17, 0.14], nR=12)
# thực quản: sau nhĩ trái
TUBE['esophagus'] = tube(resample(catmull([(0.55, 8.0, -6.9), (0.35, 2.4, -6.55), (0.8, -3.6, -5.9)], 60), 40), 0.78, nR=20)
# thần kinh hoành: phải dọc TM chủ trên + nhĩ phải; trái trên thành bên thất trái (cách màng ngoài tim)
# phải: mặt bên TM chủ trên -> ngay trước TM phổi trên phải -> mặt sau–bên nhĩ phải -> mặt bên TM chủ dưới
rphr = groove(catmull([(-4.4, 7.6, -0.5), (-4.55, 5.4, -1.0), (-4.5, 4.2, -1.6), (-4.6, 3.1, -1.95), (-5.3, 1.2, -1.9), (-5.1, -1.2, -2.2), (-4.75, -3.4, -2.3), (-4.75, -5.6, -2.5)], 100), S, 0.2, 80)
lphr = groove(catmull([(3.6, 7.6, 0.6), (5.3, 3.4, 0.2), (5.7, 0.3, -0.2), (5.9, -2.8, 0.7), (5.2, -5.8, 2.2)], 80), S, 0.55, 70)
TUBE['phrenic_nerve'] = M.merge([tube(resample(catmull(rphr, 100), 70), 0.1, nR=8), tube(resample(catmull(lphr, 100), 70), 0.1, nR=8)])

# ============================================================ vị trí triệt đốt
log('marker')
SITES = {}
def on_inner(p, off=-0.05, field=None):
    field = L if field is None else field
    q = project(field, G, np.asarray(p, float)[None], off=0.0)[0]
    g = nrm(grad(field, G, q[None])[0])
    return q + g * off            # off<0: vào lòng buồng
SITES['site_avnrt_slow'] = on_inner(CS_OS * 0.4 + TV_POSTSEPT * 0.6 - TV_N * 0.2, field=RAcav)
# đường chậm trái (phần mở rộng sau–trái của nút nhĩ thất): phía nhĩ trái của vòng van hai lá, vùng sau vách, gần lỗ xoang vành
SITES['site_avnrt_left_slow'] = on_inner(ring_pt(MV_C, MV_N, MV_R, CS_OS) - MV_N * 0.35, field=cav['left_atrium'])
SITES['site_flutter_cti'] = on_inner(TV_INF * 0.5 + IVC_RIM * 0.5, field=RAcav)
SITES['site_flutter_cti_tv_end'] = on_inner(TV_INF * 0.85 + IVC_RIM * 0.15, field=RAcav)
SITES['site_flutter_cti_ivc_end'] = on_inner(TV_INF * 0.15 + IVC_RIM * 0.85, field=RAcav)
for pv in ('lspv', 'lipv', 'rspv', 'ripv'):
    C = VC[pv]; inside = sample(cav['left_atrium'], G, C) < 0
    i = int(np.argmin(inside)) if not inside.all() else len(C) - 1
    SITES[f'site_af_{pv}_antrum'] = C[max(i - 2, 0)].copy()
la_pt = lambda d: on_inner(LA_C + np.array(d) * np.array(LA_R) * 1.0, field=cav['left_atrium'])
SITES['site_af_roof'] = la_pt(nrm((0.0, 0.92, -0.35)))
SITES['site_af_posterior_wall'] = la_pt(nrm((0.0, 0.1, -1.0)))
SITES['site_af_floor'] = la_pt(nrm((0.0, -0.85, -0.5)))
SITES['site_af_mitral_isthmus'] = on_inner(ring_pt(MV_C, MV_N, MV_R + 0.25, MV_C + np.array([3, -0.5, -2])))
SITES['site_ap_left_free_wall'] = ring_pt(MV_C, MV_N, MV_R, MV_C + np.array([5, -0.5, 0]))
SITES['site_ap_left_posteroseptal'] = ring_pt(MV_C, MV_N, MV_R, CS_OS)
SITES['site_ap_right_free_wall'] = ring_pt(TV_C, TV_N, TV_R, TV_C + np.array([-5, 0, -1]))
SITES['site_ap_right_posteroseptal'] = ring_pt(TV_C, TV_N, TV_R, CS_OS)
SITES['site_ap_midseptal'] = TV_SEPT.copy()
SITES['site_ap_anteroseptal'] = ring_pt(TV_C, TV_N, TV_R, TV_ANTSEPT + (TV_ANTSEPT - TV_POSTSEPT) * 0.3)
# thành tự do giữa (hay gọi nhầm 'vách trước'), kề LAD
_lad = COR['lad'][np.argmin(np.linalg.norm(COR['lad'] - rC[30], axis=1))]
SITES['site_ovt_rvot'] = on_inner(rC[30] + nrm(_lad - rC[30]) * 1.2, -0.08)
SITES['site_ovt_lcc'] = SIN_C + cusp_dir(CUSP_ANG['left']) * 0.95
SITES['site_ovt_rcc'] = SIN_C + cusp_dir(CUSP_ANG['right']) * 0.95
SITES['site_ovt_lcc_rcc_commissure'] = SIN_C + cusp_dir((CUSP_ANG['left'] + CUSP_ANG['right']) / 2) * 1.0 + Tao * 0.35
SITES['site_ovt_amc'] = on_inner((AO_MV + MV_AO) / 2, -0.08)
SITES['site_ovt_lv_summit'] = SUMMIT_C + nrm(grad(S, G, SUMMIT_C[None])[0]) * 0.1
SITES['site_ovt_left_bundle'] = LV_SEPT_TOP.copy()
# NCC: cùng cách đặt như LCC/RCC
SITES['site_ovt_ncc'] = SIN_C + cusp_dir(CUSP_ANG['non']) * 0.95
# Xoang phổi trái kề (left adjacent pulmonary sinus): ngay trên vòng van ĐM phổi, phía sau–trái (hướng về gốc ĐM chủ, lệch trái)
def _perp(v, n): v = np.asarray(v, float) - n * (np.asarray(v, float) @ n); return nrm(v)
_to_ao = _perp(AV - PV_C, PV_N); _left = _perp(np.array([1.0, 0, 0]), PV_N)
SITES['site_ovt_pulmonary_sinus'] = PV_C + PV_N * 0.45 + nrm(_to_ao + _left * 0.8) * 0.72
log('site_ovt_pulmonary_sinus L =', float(sample(L, G, SITES['site_ovt_pulmonary_sinus'][None])[0]),
    '; NCC L =', float(sample(L, G, SITES['site_ovt_ncc'][None])[0]))

# ============================================================ xuất GLB
log('xuất GLB')
OPEN = set(LMK) | set(VALVE) | {'av_node', 'his_bundle', 'left_bundle_branch', 'left_main', 'lad', 'lcx', 'rca', 'phrenic_nerve'}
ORDER = ['right_atrium', 'ra_free_wall', 'left_atrium', 'right_ventricle', 'left_ventricle', 'laa', 'raa', 'svc', 'ivc',
         'aortic_root', 'aorta', 'rvot', 'pulmonary_artery', 'lspv', 'lipv', 'rspv', 'ripv',
         'interatrial_septum', 'fossa_ovalis', 'koch_triangle', 'cti', 'eustachian_ridge', 'crista_terminalis', 'cs_ostium',
         'tricuspid_annulus', 'mitral_annulus', 'pulmonic_annulus', 'aortic_annulus',
         'aortic_cusp_right', 'aortic_cusp_left', 'aortic_cusp_non', 'aortomitral_continuity', 'lv_summit',
         'av_node', 'his_bundle', 'left_bundle_branch', 'left_main', 'lad', 'lcx', 'rca', 'cs', 'great_cardiac_vein',
         'esophagus', 'phrenic_nerve',
         'mitral_leaflet', 'tricuspid_leaflet']
ALL = {**MESH, **LMK, **VALVE, **TUBE}
missing = [n for n in ORDER if ALL.get(n) is None]
if missing:
    log('THIẾU', missing)
nodes = [{'name': 'heart', 'children': []}]
# bản lề cửa nhĩ phải: đường đứng qua điểm mép sau của cửa sổ, trên mặt ngoài
hinge = ra_pt(WIN['phi'][1], np.pi / 2) + nrm(ra_pt(WIN['phi'][1], np.pi / 2) - RA_C) * WALL['right_atrium']
tri_total = 0
for n in ORDER:
    m = ALL.get(n)
    if m is None:
        continue
    ex = {'capped': n not in OPEN}
    tr = None
    if n == 'ra_free_wall':
        m = M(m.v - hinge, m.f, m.nrm); tr = hinge
        ex['door'] = {'axis': {'x': 0, 'y': 1, 'z': 0}, 'max': -1.75}
    nodes[0]['children'].append(len(nodes))
    nodes.append({'name': n, 'mesh': m, 'translation': tr, 'extras': ex})
    tri_total += len(m.f)
for s, p in SITES.items():
    nodes[0]['children'].append(len(nodes))
    nodes.append({'name': s, 'translation': np.asarray(p, float)})
out_path = Path(__file__).resolve().parents[1] / 'heart.glb'
write_glb(out_path, nodes, extras_root={'units': 'cm', 'frame': 'patient: x+ left, y+ superior, z+ anterior'})
meta = {'triangles': tri_total, 'meshes': {n: int(len(ALL[n].f)) for n in ORDER if ALL.get(n) is not None},
        'sites': {k: [round(float(x), 3) for x in v] for k, v in SITES.items()},
        'anchors': {'TV_C': TV_C.tolist(), 'TV_N': TV_N.tolist(), 'MV_C': MV_C.tolist(), 'MV_N': MV_N.tolist(),
                    'AV': AV.tolist(), 'AO_N': AO_N.tolist(), 'PV_C': PV_C.tolist(), 'CS_OS': CS_OS.tolist(),
                    'AVN': AVN.tolist(), 'hinge': hinge.tolist(), 'apex_dir': A.tolist()}}
(Path(__file__).resolve().parent / 'build-meta.json').write_text(json.dumps(meta, indent=1, ensure_ascii=False))
log('xong', out_path, 'tam giác', tri_total, 'kích thước', out_path.stat().st_size // 1024, 'KB')

# kiểm tra độ dày vách liên nhĩ (dọc đường nối tâm hai nhĩ)
_ts = np.linspace(0, 1, 400)[:, None]; _pts = RA_C + _ts * (LA_C - RA_C)
_w = (sample(L, G, _pts) > 0).sum() * np.linalg.norm(LA_C - RA_C) / 400
log('vách liên nhĩ dày ~', round(float(_w), 2), 'cm; qua hố bầu dục:',
    round(float((sample(L, G, FO_C + _ts * (LA_C - FO_C)) > 0).sum() * np.linalg.norm(LA_C - FO_C) / 400), 2))

"""Lưới tam giác: trích mặt từ trường SDF, làm mịn, giảm tam giác, dựng ống/vòng/mảnh tham số, ghi GLB."""
import json, struct
import numpy as np
from skimage.measure import marching_cubes
import trimesh
import fast_simplification
from sdf import sample


class M:
    """Lưới đơn giản: v (n,3) float32, f (m,3) uint32, nrm (n,3)."""
    def __init__(self, v, f, nrm=None):
        self.v = np.asarray(v, np.float32); self.f = np.asarray(f, np.uint32)
        self.nrm = None if nrm is None else np.asarray(nrm, np.float32)

    def compute_normals(self):
        tm = trimesh.Trimesh(self.v, self.f, process=False)
        self.nrm = np.asarray(tm.vertex_normals, np.float32)
        return self

    @staticmethod
    def merge(ms):
        v, f, n, o = [], [], [], 0
        for m in ms:
            if m.nrm is None: m.compute_normals()
            v.append(m.v); n.append(m.nrm); f.append(m.f + o); o += len(m.v)
        return M(np.vstack(v), np.vstack(f), np.vstack(n))


def extract(field, grid, target_faces, smooth_iter=8, parts=None):
    neg = field < 0
    if not neg.any():
        return None
    idx = np.argwhere(neg)
    i0 = np.maximum(idx.min(0) - 2, 0); i1 = np.minimum(idx.max(0) + 3, np.array(field.shape))
    sub = field[i0[0]:i1[0], i0[1]:i1[1], i0[2]:i1[2]]
    v, f, _, _ = marching_cubes(sub, 0.0, spacing=(grid.h,) * 3, allow_degenerate=False)
    v = v + grid.lo + i0 * grid.h
    f = f[:, ::-1]                               # pháp tuyến hướng ra ngoài (trường âm bên trong)
    tm = trimesh.Trimesh(v, f, process=True)
    tm.remove_unreferenced_vertices()
    if smooth_iter:
        trimesh.smoothing.filter_taubin(tm, lamb=0.5, nu=-0.53, iterations=smooth_iter)
    vv, ff = np.asarray(tm.vertices), np.asarray(tm.faces)
    if len(ff) > target_faces:
        vv, ff = fast_simplification.simplify(vv.astype(np.float32), ff.astype(np.int32), 1 - target_faces / len(ff))
    # pháp tuyến mịn theo gradient của trường
    e = grid.h
    g = np.zeros_like(vv, dtype=float)
    for i in range(3):
        d = np.zeros(3); d[i] = e
        g[:, i] = sample(field, grid, vv + d) - sample(field, grid, vv - d)
    if parts:                                    # pháp tuyến theo thành phần đang "hoạt động" (S hoặc −L) để mặt liền mạch giữa các mesh
        fv = sample(field, grid, vv)
        for comp in parts:
            cv = sample(comp, grid, vv)
            on = np.abs(cv - fv) < 0.5 * grid.h
            for i in range(3):
                d = np.zeros(3); d[i] = e
                gi = sample(comp, grid, vv[on] + d) - sample(comp, grid, vv[on] - d)
                g[on, i] = gi
    nl = np.linalg.norm(g, axis=1, keepdims=True)
    tmn = trimesh.Trimesh(vv, ff, process=False).vertex_normals
    nrm = np.where(nl > 1e-6, g / np.maximum(nl, 1e-9), tmn)
    if (nrm * tmn).sum(1).mean() < 0:            # thứ tự đỉnh ngược với gradient: lật mặt
        ff = ff[:, ::-1].copy(); tmn = -tmn
    # ở mép sắc (vành ống cắt) gradient nội suy có thể lệch xa pháp tuyến mặt: dùng pháp tuyến lưới
    bad = (nrm * tmn).sum(1) < 0.5
    nrm[bad] = tmn[bad]
    return M(vv, ff, nrm)


def frames(C):
    T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    a = np.array([0, 0, 1.0]) if abs(T[0, 2]) < 0.9 else np.array([1.0, 0, 0])
    N = [np.cross(T[0], a)]; N[0] /= np.linalg.norm(N[0])
    for i in range(1, len(C)):                    # khung vận chuyển song song
        n = N[-1] - T[i] * (N[-1] @ T[i]); n /= np.linalg.norm(n); N.append(n)
    N = np.array(N); B = np.cross(T, N)
    return T, N, B


def tube(C, r, nR=12, caps=True):
    C = np.asarray(C, float); n = len(C)
    T, N, B = frames(C)
    rr = np.broadcast_to(np.asarray(r, float), (n,)) if np.ndim(r) == 0 else np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)
    ang = np.linspace(0, 2 * np.pi, nR, endpoint=False)
    dirs = np.cos(ang)[None, :, None] * N[:, None] + np.sin(ang)[None, :, None] * B[:, None]
    V = C[:, None] + rr[:, None, None] * dirs
    v = V.reshape(-1, 3); nrm = dirs.reshape(-1, 3)
    f = []
    for i in range(n - 1):
        for a in range(nR):
            a1 = (a + 1) % nR
            p, q, s, t = i * nR + a, (i + 1) * nR + a, (i + 1) * nR + a1, i * nR + a1
            f += [[p, t, s], [p, s, q]]
    v, nrm, f = list(v), list(nrm), f
    if caps:
        for end, tan, rows in ((0, -T[0], 0), (n - 1, T[-1], (n - 1) * nR)):
            ci = len(v); v.append(C[end]); nrm.append(tan)
            base = len(v)
            for a in range(nR):
                v.append(V[end, a]); nrm.append(tan)
            for a in range(nR):
                a1 = (a + 1) % nR
                f.append([ci, base + a1, base + a] if end == 0 else [ci, base + a, base + a1])
    m = M(np.array(v), np.array(f), np.array(nrm))
    return m


def torus(center, axis, R, r, nU=48, nV=10):
    axis = np.asarray(axis, float); axis /= np.linalg.norm(axis)
    a = np.array([1.0, 0, 0]) if abs(axis[0]) < 0.9 else np.array([0, 1.0, 0])
    e1 = np.cross(axis, a); e1 /= np.linalg.norm(e1); e2 = np.cross(axis, e1)
    u = np.linspace(0, 2 * np.pi, nU, endpoint=False); w = np.linspace(0, 2 * np.pi, nV, endpoint=False)
    U, W = np.meshgrid(u, w, indexing='ij')
    radial = np.cos(U)[..., None] * e1 + np.sin(U)[..., None] * e2
    nrm = np.cos(W)[..., None] * radial + np.sin(W)[..., None] * axis
    V = np.asarray(center) + R * radial + r * nrm
    f = []
    for i in range(nU):
        for j in range(nV):
            i1, j1 = (i + 1) % nU, (j + 1) % nV
            p, q, s, t = i * nV + j, i1 * nV + j, i1 * nV + j1, i * nV + j1
            f += [[p, q, s], [p, s, t]]
    return M(V.reshape(-1, 3), np.array(f), nrm.reshape(-1, 3))


def param_surface(fn, nu, nv, wrap_u=False):
    """fn(u,v) -> điểm, u,v ∈ [0,1]. Một mặt (app vẽ hai mặt cho mảnh hở)."""
    us = np.linspace(0, 1, nu + (0 if wrap_u else 1), endpoint=not wrap_u)
    vs = np.linspace(0, 1, nv + 1)
    P = np.array([[fn(u, v) for v in vs] for u in us])
    cu = len(us); cv = len(vs)
    f = []
    for i in range(cu if wrap_u else cu - 1):
        i1 = (i + 1) % cu
        for j in range(cv - 1):
            p, q, s, t = i * cv + j, i1 * cv + j, i1 * cv + j + 1, i * cv + j + 1
            f += [[p, q, s], [p, s, t]]
    m = M(P.reshape(-1, 3), np.array(f)); m.compute_normals()
    return m


def decal(src, mask_fn, off, keep_fn=None):
    """Mảnh bám bề mặt: lấy các tam giác của src có tâm thỏa mask_fn, đẩy theo pháp tuyến một khoảng off."""
    v, f = src.v, src.f
    cen = v[f].mean(1)
    sel = mask_fn(cen)
    if keep_fn is not None:
        sel &= keep_fn(cen, f)
    ff = f[sel]
    if len(ff) == 0:
        return None
    used, inv = np.unique(ff, return_inverse=True)
    vv = v[used] + off * src.nrm[used]
    return M(vv, inv.reshape(-1, 3), src.nrm[used])


# ---------------------------------------------------------------- GLB
def write_glb(path, nodes, extras_root=None):
    """nodes: list dict(name, mesh: M|None, translation, extras, children: [idx]) ; node 0 là gốc."""
    bin_chunks, views, accessors, meshes = [], [], [], []
    off = 0

    def add_view(data, target):
        nonlocal off
        pad = (-len(data)) % 4
        bin_chunks.append(data + b'\x00' * pad)
        views.append({'buffer': 0, 'byteOffset': off, 'byteLength': len(data), 'target': target})
        off += len(data) + pad
        return len(views) - 1

    gl_nodes = []
    for nd in nodes:
        g = {'name': nd['name']}
        if nd.get('translation') is not None:
            g['translation'] = [float(x) for x in nd['translation']]
        if nd.get('children'):
            g['children'] = nd['children']
        if nd.get('extras'):
            g['extras'] = nd['extras']
        m = nd.get('mesh')
        if m is not None:
            v = m.v.astype(np.float32); n = m.nrm.astype(np.float32)
            n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
            big = len(v) > 65535
            idx = m.f.astype(np.uint32 if big else np.uint16).ravel()
            bv = add_view(v.tobytes(), 34962); bn = add_view(n.astype(np.float32).tobytes(), 34962)
            bi = add_view(idx.tobytes(), 34963)
            accessors.append({'bufferView': bv, 'componentType': 5126, 'count': len(v), 'type': 'VEC3',
                              'min': v.min(0).tolist(), 'max': v.max(0).tolist()})
            accessors.append({'bufferView': bn, 'componentType': 5126, 'count': len(n), 'type': 'VEC3'})
            accessors.append({'bufferView': bi, 'componentType': 5125 if big else 5123, 'count': len(idx), 'type': 'SCALAR'})
            a = len(accessors)
            mesh = {'name': nd['name'], 'primitives': [{'attributes': {'POSITION': a - 3, 'NORMAL': a - 2}, 'indices': a - 1, 'material': 0}]}
            if nd.get('extras'):
                mesh['extras'] = nd['extras']
            meshes.append(mesh)
            g['mesh'] = len(meshes) - 1
        gl_nodes.append(g)

    binary = b''.join(bin_chunks)
    gltf = {
        'asset': {'version': '2.0', 'generator': 'ep-heart-atlas models/src/build_heart.py'},
        'scene': 0, 'scenes': [{'name': 'heart', 'nodes': [0]}],
        'nodes': gl_nodes, 'meshes': meshes, 'accessors': accessors, 'bufferViews': views,
        'buffers': [{'byteLength': len(binary)}],
        'materials': [{'name': 'neutral', 'pbrMetallicRoughness': {'baseColorFactor': [0.85, 0.85, 0.85, 1], 'metallicFactor': 0, 'roughnessFactor': 0.8}, 'doubleSided': False}]
    }
    if extras_root:
        gltf['scenes'][0]['extras'] = extras_root
    js = json.dumps(gltf, ensure_ascii=False, separators=(',', ':')).encode('utf8')
    js += b' ' * ((-len(js)) % 4)
    total = 12 + 8 + len(js) + 8 + len(binary)
    with open(path, 'wb') as fh:
        fh.write(struct.pack('<III', 0x46546C67, 2, total))
        fh.write(struct.pack('<II', len(js), 0x4E4F534A)); fh.write(js)
        fh.write(struct.pack('<II', len(binary), 0x004E4942)); fh.write(binary)

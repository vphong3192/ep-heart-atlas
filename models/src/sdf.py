"""Tiện ích SDF trên lưới voxel (luồng E). Hệ trục cm: x+ trái bệnh nhân, y+ trên, z+ trước."""
import numpy as np

BIG = 20.0


class Grid:
    def __init__(self, lo, hi, h):
        self.lo = np.array(lo, float); self.hi = np.array(hi, float); self.h = h
        self.n = np.ceil((self.hi - self.lo) / h).astype(int) + 1
        xs = [self.lo[i] + np.arange(self.n[i]) * h for i in range(3)]
        self.axes = xs
        self.shape = tuple(self.n)

    def sub(self, bmin, bmax):
        """Chỉ số lát cắt và toạ độ của hộp con."""
        i0 = np.clip(np.floor((np.array(bmin) - self.lo) / self.h).astype(int), 0, self.n - 1)
        i1 = np.clip(np.ceil((np.array(bmax) - self.lo) / self.h).astype(int) + 1, 1, self.n)
        sl = tuple(slice(a, b) for a, b in zip(i0, i1))
        X, Y, Z = np.meshgrid(self.axes[0][sl[0]], self.axes[1][sl[1]], self.axes[2][sl[2]], indexing='ij')
        return sl, np.stack([X, Y, Z], -1).astype(np.float32)

    def field(self, bmin, bmax, fn, fill=BIG):
        out = np.full(self.shape, fill, np.float32)
        sl, P = self.sub(bmin, bmax)
        out[sl] = fn(P)
        return out


def smin(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * 0.25


def smax(a, b, k):
    return -smin(-a, -b, k)


def rot(rz=0, rx=0, ry=0):
    """Ma trận quay: áp X rồi Y rồi Z (độ)."""
    rz, rx, ry = np.radians([rz, rx, ry])
    Rz = np.array([[np.cos(rz), -np.sin(rz), 0], [np.sin(rz), np.cos(rz), 0], [0, 0, 1]])
    Rx = np.array([[1, 0, 0], [0, np.cos(rx), -np.sin(rx)], [0, np.sin(rx), np.cos(rx)]])
    Ry = np.array([[np.cos(ry), 0, np.sin(ry)], [0, 1, 0], [-np.sin(ry), 0, np.cos(ry)]])
    return Rz @ Ry @ Rx


def ellipsoid(P, c, r, R=None, taper=0.0):
    """SDF xấp xỉ của elip (iq). R: ma trận quay local->world. taper: co hẹp về cực -y local (đỉnh)."""
    q = P - np.asarray(c, np.float32)
    if R is not None:
        q = q @ np.asarray(R, np.float32)          # world -> local (R trực giao)
    r = np.asarray(r, np.float32)
    if taper:
        t = np.clip(-q[..., 1] / r[1], -1, 1)        # 1 ở đỉnh (−y local)
        s = 1.0 - taper * np.clip(t, 0, 1) ** 1.3
        q = q.copy(); q[..., 0] /= s; q[..., 2] /= s
    k0 = np.linalg.norm(q / r, axis=-1)
    k1 = np.linalg.norm(q / (r * r), axis=-1)
    return (k0 * (k0 - 1.0) / np.maximum(k1, 1e-6)).astype(np.float32)


def catmull(pts, n=48):
    """Đường cong Catmull-Rom (centripetal) qua các điểm -> mảng (n+1,3)."""
    P = np.asarray(pts, float)
    P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    out = []
    segs = len(P) - 3
    for i in range(segs):
        p0, p1, p2, p3 = P[i:i + 4]
        def tj(ti, a, b):
            return ti + max(np.linalg.norm(b - a), 1e-6) ** 0.5
        t0 = 0; t1 = tj(t0, p0, p1); t2 = tj(t1, p1, p2); t3 = tj(t2, p2, p3)
        m = max(2, int(np.ceil(n / segs)))
        for t in np.linspace(t1, t2, m, endpoint=(i == segs - 1)):
            A1 = (t1 - t) / (t1 - t0) * p0 + (t - t0) / (t1 - t0) * p1
            A2 = (t2 - t) / (t2 - t1) * p1 + (t - t1) / (t2 - t1) * p2
            A3 = (t3 - t) / (t3 - t2) * p2 + (t - t2) / (t3 - t2) * p3
            B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2
            B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3
            out.append((t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2)
    return np.array(out)


def resample(C, n):
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]
    s = np.linspace(0, d[-1], n)
    return np.stack([np.interp(s, d, C[:, i]) for i in range(3)], 1)


def polyline_dist(P, C, radii=None):
    """Khoảng cách tới đường gấp khúc C (m,3) trừ bán kính nội suy; trả (dist - r, t∈[0,1])."""
    best = np.full(P.shape[:-1], 1e9, np.float32); tb = np.zeros(P.shape[:-1], np.float32)
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; L /= L[-1]
    for i in range(len(C) - 1):
        a = C[i].astype(np.float32); b = C[i + 1].astype(np.float32); ab = b - a
        t = np.clip(((P - a) @ ab) / max(float(ab @ ab), 1e-9), 0, 1)
        d = np.linalg.norm(P - (a + t[..., None] * ab), axis=-1)
        tt = L[i] + t * (L[i + 1] - L[i])
        if radii is not None:
            d = d - np.interp(tt, np.linspace(0, 1, len(radii)), radii)
        m = d < best
        best = np.where(m, d, best); tb = np.where(m, tt, tb)
    return best.astype(np.float32), tb


def plane(P, p, n):
    """SDF nửa không gian: âm ở phía ngược pháp tuyến n."""
    n = np.asarray(n, np.float32); n = n / np.linalg.norm(n)
    return ((P - np.asarray(p, np.float32)) @ n).astype(np.float32)


def value_noise(shape, cell, seed=1):
    """Nhiễu mịn [-1,1] trên lưới (nội suy bậc ba từ lưới thô)."""
    from scipy.ndimage import zoom
    rng = np.random.default_rng(seed)
    coarse = rng.uniform(-1, 1, tuple(int(np.ceil(s / cell)) + 3 for s in shape)).astype(np.float32)
    z = zoom(coarse, cell, order=3)
    return z[:shape[0], :shape[1], :shape[2]]


def sample(field, grid, pts):
    """Nội suy ba tuyến tính giá trị trường tại các điểm."""
    from scipy.ndimage import map_coordinates
    idx = ((np.asarray(pts) - grid.lo) / grid.h).T
    return map_coordinates(field, idx, order=1, mode='nearest')


def grad(field, grid, pts, e=None):
    e = e or grid.h
    pts = np.asarray(pts, float)
    g = np.zeros_like(pts)
    for i in range(3):
        d = np.zeros(3); d[i] = e
        g[:, i] = (sample(field, grid, pts + d) - sample(field, grid, pts - d)) / (2 * e)
    return g


def project(field, grid, pts, off=0.0, iters=12):
    """Kéo điểm về mặt đẳng trị field = off (dọc gradient)."""
    p = np.asarray(pts, float).copy()
    for _ in range(iters):
        v = sample(field, grid, p) - off
        g = grad(field, grid, p)
        n2 = np.maximum((g * g).sum(1), 1e-6)
        p -= (v / n2)[:, None] * g
    return p

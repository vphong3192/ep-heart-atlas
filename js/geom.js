/* ==========================================================================
   EP HEART ATLAS 3D – hình học thủ tục (luồng D)
   Tiện ích dựng tim tạm bằng code: vỏ elip dày có thể khoét cửa sổ, ống rỗng/đặc,
   mảnh bám bề mặt, vòng van. Không chứa màu (màu do js/theme.js gán theo tên mesh).
   Hệ trục (cm): x+ = bên trái bệnh nhân, y+ = phía trên, z+ = phía trước.
   ========================================================================== */
import * as THREE from 'three';

const { Vector3, Quaternion, BufferGeometry, Float32BufferAttribute } = THREE;
const TAU = Math.PI * 2;

/* ---------- Bộ đệm tam giác không chỉ số (vị trí + pháp tuyến) ---------- */
class Soup {
  constructor() { this.p = []; this.n = []; }
  tri(a, na, b, nb, c, nc) {
    this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    this.n.push(na.x, na.y, na.z, nb.x, nb.y, nb.z, nc.x, nc.y, nc.z);
  }
  /* Tứ giác; hướng mặt chọn theo pháp tuyến gợi ý (trung bình của n[]) */
  quad(P, N) {
    const d1 = new Vector3().subVectors(P[2], P[0]), d2 = new Vector3().subVectors(P[3], P[1]);
    const area = d1.cross(d2);
    const hint = new Vector3().add(N[0]).add(N[1]).add(N[2]).add(N[3]);
    if (area.lengthSq() < 1e-14) return;
    if (area.dot(hint) >= 0) { this.tri(P[0], N[0], P[1], N[1], P[2], N[2]); this.tri(P[0], N[0], P[2], N[2], P[3], N[3]); }
    else { this.tri(P[0], N[0], P[2], N[2], P[1], N[1]); this.tri(P[0], N[0], P[3], N[3], P[2], N[2]); }
  }
  geometry() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new Float32BufferAttribute(this.n, 3));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

/* ---------- Elip có bề mặt tham số (phi quanh trục y, theta từ cực trên) ----------
   phi = 0: bên trái (+x); phi = π/2: phía trước (+z); phi = π: bên phải (−x); phi = 3π/2: phía sau.
   theta = 0: cực trên; theta = π: cực dưới. */
export class Ellipsoid {
  constructor({ center, radii, rotZ = 0, rotX = 0, wall = 0.3 }) {
    this.c = new Vector3(...center);
    this.r = new Vector3(...radii);
    this.wall = wall;
    const D = Math.PI / 180;
    this.q = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), rotZ * D)
      .multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), rotX * D));
  }
  dir(phi, th) { return new Vector3(Math.sin(th) * Math.cos(phi), Math.cos(th), Math.sin(th) * Math.sin(phi)); }
  /* inner: bề mặt trong khoang; off > 0: lệch ra xa tâm, off < 0: lệch vào tâm (vào khoang với mặt trong) */
  point(phi, th, { inner = false, off = 0 } = {}) {
    const w = inner ? this.wall : 0, d = this.dir(phi, th);
    const p = new Vector3(d.x * (this.r.x - w), d.y * (this.r.y - w), d.z * (this.r.z - w));
    if (off) p.addScaledVector(this.normalLocal(phi, th, inner), off);
    return p.applyQuaternion(this.q).add(this.c);
  }
  normalLocal(phi, th, inner = false) {
    const d = this.dir(phi, th), w = inner ? this.wall : 0;
    return new Vector3(d.x / (this.r.x - w), d.y / (this.r.y - w), d.z / (this.r.z - w)).normalize();
  }
  normal(phi, th, inner = false) { return this.normalLocal(phi, th, inner).applyQuaternion(this.q); }
  surf(phi, th, o) { return { p: this.point(phi, th, o), n: this.normal(phi, th, o && o.inner) }; }
}

/* ---------- Vỏ elip dày (thành + khoang), khoét theo include(phiMid, thetaMid) ----------
   Lưới ô cố định: vỏ khoét và mảnh "cửa" dựng từ cùng lưới nên khít nhau tuyệt đối. */
export function shellGeometry(e, { nU = 56, nV = 36, include = () => true, hollow = true } = {}) {
  const s = new Soup();
  const O = [], I = [], ON = [], IN = [];
  for (let i = 0; i <= nU; i++) for (let j = 0; j <= nV; j++) {
    const phi = (i % nU) / nU * TAU, th = j / nV * Math.PI, k = i * (nV + 1) + j;
    O[k] = e.point(phi, th); ON[k] = e.normal(phi, th);
    if (hollow) { I[k] = e.point(phi, th, { inner: true }); IN[k] = e.normal(phi, th, true).negate(); }
  }
  const K = (i, j) => i * (nV + 1) + j;
  const inc = (i, j) => {
    if (j < 0 || j >= nV) return true;                     /* cực: đóng kín, không viền */
    i = ((i % nU) + nU) % nU;
    return include((i + 0.5) / nU * TAU, (j + 0.5) / nV * Math.PI);
  };
  for (let i = 0; i < nU; i++) for (let j = 0; j < nV; j++) {
    if (!inc(i, j)) continue;
    const k = [K(i, j), K(i + 1, j), K(i + 1, j + 1), K(i, j + 1)];
    s.quad(k.map(x => O[x]), k.map(x => ON[x]));
    if (!hollow) continue;
    s.quad(k.map(x => I[x]), k.map(x => IN[x]));
    const centre = new Vector3(); k.forEach(x => centre.add(O[x])); centre.multiplyScalar(0.25);
    const edges = [[i, j - 1, K(i, j), K(i + 1, j)], [i, j + 1, K(i, j + 1), K(i + 1, j + 1)],
      [i - 1, j, K(i, j), K(i, j + 1)], [i + 1, j, K(i + 1, j), K(i + 1, j + 1)]];
    for (const [ni, nj, a, b] of edges) {
      if (inc(ni, nj)) continue;
      const mid = new Vector3().addVectors(O[a], O[b]).multiplyScalar(0.5);
      const away = mid.sub(centre).normalize();
      s.quad([O[a], O[b], I[b], I[a]], [away, away, away, away].map(v => v.clone()));
    }
  }
  return s.geometry();
}

/* ---------- Ống: đặc (rInner = null) hoặc rỗng (có thành), hai đầu đóng ---------- */
export function tubeGeometry(curve, { r, rInner = null, nT = 48, nR = 18 } = {}) {
  const s = new Soup();
  const rf = typeof r === 'function' ? r : () => r;
  const rif = rInner == null ? null : (typeof rInner === 'function' ? rInner : () => rInner);
  const fr = curve.computeFrenetFrames(nT, false);
  const C = [], dirs = [];
  for (let k = 0; k <= nT; k++) {
    const t = k / nT, c = curve.getPointAt(t); C.push(c);
    const ring = [];
    for (let a = 0; a < nR; a++) {
      const ang = a / nR * TAU;
      ring.push(new Vector3().addScaledVector(fr.normals[k], Math.cos(ang)).addScaledVector(fr.binormals[k], Math.sin(ang)));
    }
    dirs.push(ring);
  }
  const at = (k, a, rad) => C[k].clone().addScaledVector(dirs[k][a % nR], rad);
  for (let k = 0; k < nT; k++) for (let a = 0; a < nR; a++) {
    const t0 = k / nT, t1 = (k + 1) / nT, a1 = (a + 1) % nR;
    const P = [at(k, a, rf(t0)), at(k + 1, a, rf(t1)), at(k + 1, a1, rf(t1)), at(k, a1, rf(t0))];
    const N = [dirs[k][a], dirs[k + 1][a], dirs[k + 1][a1], dirs[k][a1]];
    s.quad(P, N);
    if (rif) {
      const Q = [at(k, a, rif(t0)), at(k + 1, a, rif(t1)), at(k + 1, a1, rif(t1)), at(k, a1, rif(t0))];
      s.quad(Q, N.map(v => v.clone().negate()));
    }
  }
  const tan0 = curve.getTangentAt(0).negate(), tan1 = curve.getTangentAt(1);
  for (const [k, tan] of [[0, tan0], [nT, tan1]]) {
    const t = k / nT;
    for (let a = 0; a < nR; a++) {
      const a1 = (a + 1) % nR, nn = tan.clone();
      if (rif) s.quad([at(k, a, rif(t)), at(k, a1, rif(t)), at(k, a1, rf(t)), at(k, a, rf(t))], [nn, nn, nn, nn].map(v => v.clone()));
      else s.quad([C[k], at(k, a, rf(t)), at(k, a1, rf(t)), C[k]], [nn, nn, nn, nn].map(v => v.clone()));
    }
  }
  return s.geometry();
}

/* ---------- Mảnh bám bề mặt (lưới phi–theta), 2 mặt, dùng cho mốc/vách ---------- */
export function patchGeometry(surfFn, [p0, p1], [t0, t1], nu = 8, nv = 8) {
  const s = new Soup();
  const G = [];
  for (let i = 0; i <= nu; i++) { G[i] = []; for (let j = 0; j <= nv; j++) G[i][j] = surfFn(p0 + (p1 - p0) * i / nu, t0 + (t1 - t0) * j / nv); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const q = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]];
    s.quad(q.map(x => x.p), q.map(x => x.n));
  }
  return s.geometry();
}

/* Tam giác tham số (đỉnh là các cặp [phi, theta]), chia lưới trọng tâm */
export function trianglePatchGeometry(surfFn, uv, n = 7) {
  const s = new Soup();
  const pt = (a, b) => {
    const c = n - a - b;
    const u = (uv[0][0] * c + uv[1][0] * a + uv[2][0] * b) / n, v = (uv[0][1] * c + uv[1][1] * a + uv[2][1] * b) / n;
    return surfFn(u, v);
  };
  for (let a = 0; a < n; a++) for (let b = 0; a + b < n; b++) {
    const A = pt(a, b), B = pt(a + 1, b), C = pt(a, b + 1);
    s.quad([A.p, B.p, C.p, C.p.clone().add(new Vector3(1e-5, 0, 0))], [A.n, B.n, C.n, C.n]);
    if (a + b + 1 < n) { const D = pt(a + 1, b + 1); s.quad([B.p, D.p, C.p, C.p.clone().add(new Vector3(1e-5, 0, 0))], [B.n, D.n, C.n, C.n]); }
  }
  return s.geometry();
}

/* ---------- Khối đặc đơn giản: elip, vòng (torus) ---------- */
function stripUV(g) {
  const ng = g.index ? g.toNonIndexed() : g;
  ng.deleteAttribute('uv');
  return ng;
}
export function ellipsoidSolid(center, radii, { rotZ = 0, rotX = 0 } = {}) {
  const g = stripUV(new THREE.SphereGeometry(1, 20, 14));
  const D = Math.PI / 180, m = new THREE.Matrix4().compose(new Vector3(...center),
    new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), rotZ * D).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), rotX * D)),
    new Vector3(...radii));
  g.applyMatrix4(m); g.computeVertexNormals();
  const n = g.attributes.normal; /* tính lại pháp tuyến sau khi co giãn không đều */
  return g.computeBoundingSphere(), g;
}
/* Vòng (annulus): tâm, pháp tuyến trục vòng, bán kính vòng R, bán kính tiết diện t */
export function ringGeometry(center, axis, R, t) {
  const g = stripUV(new THREE.TorusGeometry(R, t, 10, 40));
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), axis.clone().normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(center, q, new Vector3(1, 1, 1)));
  return g;
}

export function mergeGeometries(list) {
  const P = [], N = [];
  for (const g0 of list) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new Float32BufferAttribute(N, 3));
  g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

export const countTriangles = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3;

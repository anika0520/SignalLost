// Procedural geometry builder. Runs in the browser at load time and in Node for the light baker,
// so it must stay free of DOM and WebGL. All units are metres, y up, -z is north.
import { MATERIALS } from './matdefs.ts';

export type V3 = [number, number, number];
export type RGB = [number, number, number];
export class Rng {
  s: number;
  constructor(seed: number) {
    this.s = seed >>> 0 || 1;
  }
  next() {
    let t = (this.s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  r(a: number, b: number) {
    return a + (b - a) * this.next();
  }
  i(a: number, b: number) {
    return Math.floor(this.r(a, b + 1));
  }
  pick<T>(a: readonly T[]): T {
    return a[Math.floor(this.next() * a.length)];
  }
  chance(p: number) {
    return this.next() < p;
  }
}
export interface Lamp {
  p: V3;
  c: RGB;
  i: number;
  r?: number;
  halo?: number;
  bake?: boolean;
  flicker?: number;
}
export class Mesh {
  p: number[] = [];
  n: number[] = [];
  uv: number[] = [];
  c: number[] = [];
  x: number[] = [];
  e: number[] = [];
  bake = true;
}
export interface Collider {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
}
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const norm = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export interface Opt {
  col?: RGB;
  a?: number;
  tess?: number;
  uv?: [number, number, number, number];
  emit?: RGB;
  uvo?: [number, number];
  uvs?: number;
}

export class Builder {
  m = new Map<string, Mesh>();
  lamps: Lamp[] = [];
  col: Collider[] = [];
  // current transform: rotation about y, then translation
  cy = 1;
  sy = 0;
  ox = 0;
  oy = 0;
  oz = 0;
  mesh(mat: string) {
    let g = this.m.get(mat);
    if (!g) {
      if (!MATERIALS[mat]) throw new Error('no material ' + mat);
      g = new Mesh();
      g.bake = !MATERIALS[mat].unbaked;
      this.m.set(mat, g);
    }
    return g;
  }
  at(x: number, y: number, z: number, ry: number, fn: () => void) {
    const s = [this.cy, this.sy, this.ox, this.oy, this.oz];
    const [tx, ty, tz] = this.tp([x, y, z]);
    const c = Math.cos(ry),
      q = Math.sin(ry);
    const ncy = this.cy * c - this.sy * q,
      nsy = this.sy * c + this.cy * q;
    this.cy = ncy;
    this.sy = nsy;
    this.ox = tx;
    this.oy = ty;
    this.oz = tz;
    fn();
    [this.cy, this.sy, this.ox, this.oy, this.oz] = s;
  }
  tp(p: V3): V3 {
    return [this.cy * p[0] + this.sy * p[2] + this.ox, p[1] + this.oy, -this.sy * p[0] + this.cy * p[2] + this.oz];
  }
  tn(n: V3): V3 {
    return [this.cy * n[0] + this.sy * n[2], n[1], -this.sy * n[0] + this.cy * n[2]];
  }
  /** quad patch: o + s*u + t*v, normal = u x v. Subdivided so baked light has somewhere to live. */
  quad(mat: string, o: V3, u: V3, v: V3, q: Opt = {}) {
    const g = this.mesh(mat),
      M = MATERIALS[mat];
    const lu = len(u),
      lv = len(v);
    if (lu < 1e-5 || lv < 1e-5) return;
    const tess = q.tess ?? 0.7;
    const nu = Math.max(1, Math.min(200, Math.ceil(lu / tess))),
      nv = Math.max(1, Math.min(200, Math.ceil(lv / tess)));
    const n = this.tn(norm(cross(u, v)));
    const base = g.p.length / 3;
    const c = q.col ?? [1, 1, 1],
      a = q.a ?? 1,
      S = M.scale * (q.uvs ?? 1);
    // uv offset from world position keeps neighbouring pieces continuous and different buildings distinct
    const w = this.tp(o);
    const uo = q.uvo ? q.uvo[0] : (Math.abs(n[0]) > 0.7 ? w[2] : w[0]) * S,
      vo = q.uvo ? q.uvo[1] : (Math.abs(n[1]) > 0.7 ? w[2] : w[1]) * S;
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        const s = i / nu,
          t = j / nv;
        const p = this.tp([o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t, o[2] + u[2] * s + v[2] * t]);
        g.p.push(p[0], p[1], p[2]);
        g.n.push(n[0], n[1], n[2]);
        g.c.push(c[0], c[1], c[2], a);
        if (q.uv) g.uv.push(q.uv[0] + (q.uv[2] - q.uv[0]) * s, q.uv[1] + (q.uv[3] - q.uv[1]) * t);
        else g.uv.push(uo + s * lu * S, vo + t * lv * S);
        if (q.emit) {
          while (g.e.length < g.p.length - 3) g.e.push(0);
          g.e.push(q.emit[0], q.emit[1], q.emit[2]);
        }
      }
    for (let j = 0; j < nv; j++)
      for (let i = 0; i < nu; i++) {
        const k = base + j * (nu + 1) + i;
        g.x.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1);
      }
  }
  /** box by centre and size; faces: string subset of 'xXyYzZ' (lower = negative side) */
  box(mat: string, cx: number, cy: number, cz: number, sx: number, sy: number, sz: number, q: Opt & { faces?: string } = {}) {
    const f = q.faces ?? 'xXyYzZ',
      x = cx - sx / 2,
      y = cy - sy / 2,
      z = cz - sz / 2,
      X = x + sx,
      Y = y + sy,
      Z = z + sz;
    const o = { tess: 0.9, ...q };
    if (f.includes('Z')) this.quad(mat, [x, y, Z], [sx, 0, 0], [0, sy, 0], o);
    if (f.includes('z')) this.quad(mat, [X, y, z], [-sx, 0, 0], [0, sy, 0], o);
    if (f.includes('X')) this.quad(mat, [X, y, Z], [0, 0, -sz], [0, sy, 0], o);
    if (f.includes('x')) this.quad(mat, [x, y, z], [0, 0, sz], [0, sy, 0], o);
    if (f.includes('Y')) this.quad(mat, [x, Y, Z], [sx, 0, 0], [0, 0, -sz], o);
    if (f.includes('y')) this.quad(mat, [x, y, z], [sx, 0, 0], [0, 0, sz], o);
  }
  /** surface of revolution about y. prof: [radius, y][] bottom to top */
  lathe(mat: string, cx: number, cy: number, cz: number, prof: [number, number][], seg = 12, q: Opt = {}) {
    const g = this.mesh(mat),
      S = MATERIALS[mat].scale;
    const c = q.col ?? [1, 1, 1],
      a = q.a ?? 1;
    let run = 0;
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, y0] = prof[k],
        [r1, y1] = prof[k + 1];
      const dl = Math.hypot(r1 - r0, y1 - y0);
      if (dl < 1e-6) continue;
      const ny = (r0 - r1) / dl,
        nr = (y1 - y0) / dl;
      const base = g.p.length / 3;
      for (let j = 0; j < 2; j++)
        for (let i = 0; i <= seg; i++) {
          const t = (i / seg) * Math.PI * 2,
            r = j ? r1 : r0,
            y = j ? y1 : y0;
          const s = Math.sin(t),
            co = Math.cos(t);
          const p = this.tp([cx + s * r, cy + y, cz + co * r]),
            n = this.tn([s * nr, ny, co * nr]);
          g.p.push(...p);
          g.n.push(...n);
          g.c.push(c[0], c[1], c[2], a);
          g.uv.push((i / seg) * Math.max(1, Math.round(6.28 * Math.max(r0, r1) * S)), (run + (j ? dl : 0)) * S);
          if (q.emit) {
            while (g.e.length < g.p.length - 3) g.e.push(0);
            g.e.push(...q.emit);
          }
        }
      for (let i = 0; i < seg; i++) {
        const b = base + i,
          d = base + seg + 1 + i;
        g.x.push(b, b + 1, d + 1, b, d + 1, d);
      }
      run += dl;
    }
  }
  /** round tube through points */
  tube(mat: string, pts: V3[], r: number, seg = 6, q: Opt = {}) {
    const g = this.mesh(mat),
      S = MATERIALS[mat].scale;
    const c = q.col ?? [1, 1, 1],
      a = q.a ?? 1;
    const base = g.p.length / 3;
    let run = 0;
    for (let k = 0; k < pts.length; k++) {
      const d = norm(add(pts[Math.min(k + 1, pts.length - 1)], pts[Math.max(k - 1, 0)], -1));
      let u: V3 = Math.abs(d[1]) < 0.9 ? norm(cross(d, [0, 1, 0])) : norm(cross(d, [1, 0, 0]));
      const v = cross(u, d);
      if (k) run += len(add(pts[k], pts[k - 1], -1));
      for (let i = 0; i <= seg; i++) {
        const t = (i / seg) * Math.PI * 2,
          s = Math.sin(t),
          co = Math.cos(t);
        const n: V3 = [u[0] * co + v[0] * s, u[1] * co + v[1] * s, u[2] * co + v[2] * s];
        const p = this.tp(add(pts[k], n, r));
        g.p.push(...p);
        g.n.push(...this.tn(n));
        g.c.push(c[0], c[1], c[2], a);
        g.uv.push(i / seg, run * S);
        if (q.emit) {
          while (g.e.length < g.p.length - 3) g.e.push(0);
          g.e.push(...q.emit);
        }
      }
    }
    for (let k = 0; k < pts.length - 1; k++)
      for (let i = 0; i < seg; i++) {
        const b = base + k * (seg + 1) + i,
          e = b + seg + 1;
        g.x.push(b, e, e + 1, b, e + 1, b + 1);
      }
  }
  cable(mat: string, a: V3, b: V3, sag: number, r = 0.012, n = 10, q: Opt = {}) {
    const pts: V3[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]);
    }
    this.tube(mat, pts, r, 4, q);
  }
  /** arbitrary triangle list with flat normals, for low-poly forms */
  tris(mat: string, v: V3[], q: Opt = {}) {
    const g = this.mesh(mat),
      S = MATERIALS[mat].scale,
      c = q.col ?? [1, 1, 1],
      a = q.a ?? 1;
    for (let i = 0; i < v.length; i += 3) {
      const n = this.tn(norm(cross(add(v[i + 1], v[i], -1), add(v[i + 2], v[i], -1))));
      for (let k = 0; k < 3; k++) {
        const p = this.tp(v[i + k]);
        const b = g.p.length / 3;
        g.p.push(...p);
        g.n.push(...n);
        g.c.push(c[0], c[1], c[2], a);
        const ax = Math.abs(n[0]),
          ay = Math.abs(n[1]);
        if (ay > 0.7) g.uv.push(p[0] * S, p[2] * S);
        else if (ax > 0.7) g.uv.push(p[2] * S, p[1] * S);
        else g.uv.push(p[0] * S, p[1] * S);
        g.x.push(b);
      }
    }
  }
  /** heightfield over [x0,x1]x[z0,z1] with smooth normals */
  field(
    mat: string,
    x0: number,
    z0: number,
    x1: number,
    z1: number,
    nx: number,
    nz: number,
    h: (x: number, z: number) => number,
    q: Opt & {
      colf?: (x: number, y: number, z: number, ny: number) => [number, number, number, number];
      skip?: (x: number, z: number) => boolean;
      uvf?: (x: number, y: number, z: number) => [number, number];
    } = {},
  ) {
    const g = this.mesh(mat),
      S = MATERIALS[mat].scale,
      base = g.p.length / 3;
    const dx = (x1 - x0) / nx,
      dz = (z1 - z0) / nz;
    for (let j = 0; j <= nz; j++)
      for (let i = 0; i <= nx; i++) {
        const x = x0 + i * dx,
          z = z0 + j * dz,
          y = h(x, z);
        const n = norm([(h(x - dx * 0.5, z) - h(x + dx * 0.5, z)) / dx, 1, (h(x, z - dz * 0.5) - h(x, z + dz * 0.5)) / dz]);
        const p = this.tp([x, y, z]);
        g.p.push(...p);
        g.n.push(...this.tn(n));
        const c = q.colf ? q.colf(x, y, z, n[1]) : [...(q.col ?? [1, 1, 1]), q.a ?? 1];
        g.c.push(c[0], c[1], c[2], c[3]);
        const t = q.uvf ? q.uvf(x, y, z) : [x, z];
        g.uv.push(t[0] * S, t[1] * S);
      }
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        if (q.skip && q.skip(x0 + (i + 0.5) * dx, z0 + (j + 0.5) * dz)) continue;
        const k = base + j * (nx + 1) + i;
        g.x.push(k, k + nx + 1, k + nx + 2, k, k + nx + 2, k + 1);
      }
  }
  /** glowing disc facing +/- z */
  lathe2disc(x: number, y: number, z: number, r: number, s: number, c: RGB) {
    const t: V3[] = [],
      n = 14;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.2832,
        d = ((i + 1) / n) * 6.2832;
      const p: V3 = [x + Math.cos(a) * r, y + Math.sin(a) * r, z],
        q: V3 = [x + Math.cos(d) * r, y + Math.sin(d) * r, z];
      if (s > 0) t.push([x, y, z], p, q);
      else t.push([x, y, z], q, p);
    }
    this.tris('bulb', t, { col: c });
  }
  /** half-round eave tile, open end toward +z */
  lathe2(x: number, y: number, z: number) {
    const n = 6,
      R = 0.095,
      a: V3[] = [],
      c: V3[] = [];
    for (let i = 0; i <= n; i++) {
      const t = (Math.PI * i) / n;
      a.push([x + Math.cos(t) * R, y + Math.sin(t) * R * 0.9, z]);
      c.push([x + Math.cos(t) * R * 0.92, y + 0.1 + Math.sin(t) * R * 0.9, z - 0.34]);
    }
    const k = 0.8 + 0.35 * ((((x * 97.3) % 1) + 1) % 1);
    this.loft('roof', [c, a], { open: true, col: [k, k, k] });
    const t: V3[] = [];
    for (let i = 0; i < n; i++) t.push([x, y, z], a[i], a[i + 1]);
    this.tris('roof', t, { col: [0.18, 0.15, 0.13] });
  }
  /** smooth skin through rings of points (each ring counter-clockwise seen from its +dir end) */
  loft(mat: string, rings: V3[][], q: Opt & { open?: boolean; caps?: boolean; flip?: boolean } = {}) {
    const g = this.mesh(mat),
      c = q.col ?? [1, 1, 1],
      a = q.a ?? 1,
      R = rings.length,
      K = rings[0].length,
      S = MATERIALS[mat].scale;
    const base = g.p.length / 3,
      w = q.open ? 0 : 1;
    const f = q.flip ? -1 : 1;
    const at = (r: number, k: number) => rings[Math.max(0, Math.min(R - 1, r))][q.open ? Math.max(0, Math.min(K - 1, k)) : (k + K) % K];
    for (let r = 0; r < R; r++)
      for (let k = 0; k < K + w; k++) {
        const p = at(r, k);
        const n = norm(cross(add(at(r, k + 1), at(r, k - 1), -1), add(at(r + 1, k), at(r - 1, k), -1)));
        g.p.push(...this.tp(p));
        g.n.push(...this.tn([n[0] * f, n[1] * f, n[2] * f]));
        g.c.push(c[0], c[1], c[2], a);
        g.uv.push((p[0] + p[2]) * S, (p[1] + p[2] * 0.3) * S);
      }
    const M = K + w;
    for (let r = 0; r < R - 1; r++)
      for (let k = 0; k < M - 1; k++) {
        const i = base + r * M + k;
        if (f > 0) g.x.push(i, i + 1, i + M + 1, i, i + M + 1, i + M);
        else g.x.push(i, i + M + 1, i + 1, i, i + M, i + M + 1);
      }
    if (q.caps)
      for (const [r, s] of [
        [0, -1],
        [R - 1, 1],
      ] as const) {
        const ring = rings[r];
        const m: V3 = [0, 0, 0];
        ring.forEach(p => {
          m[0] += p[0] / K;
          m[1] += p[1] / K;
          m[2] += p[2] / K;
        });
        const t: V3[] = [];
        for (let k = 0; k < K; k++) {
          const p = ring[k],
            p2 = ring[(k + 1) % K];
          if (s * f > 0) t.push(m, p, p2);
          else t.push(m, p2, p);
        }
        this.tris(mat, t, q);
      }
  }
  lamp(l: Lamp) {
    this.lamps.push({ ...l, p: this.tp(l.p) });
  }
  /** axis-aligned collider from a local footprint */
  solid(cx: number, cz: number, sx: number, sz: number) {
    const c = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([a, b]) => this.tp([cx + (a * sx) / 2, 0, cz + (b * sz) / 2]));
    const xs = c.map(p => p[0]),
      zs = c.map(p => p[2]);
    this.col.push({ x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) });
  }
  /** wall in the local z = 0 plane facing +z with rectangular openings and reveals */
  wall(
    mat: string,
    w: number,
    h: number,
    ops: { x: number; y: number; w: number; h: number; d?: number; rev?: string; revCol?: RGB }[],
    q: Opt = {},
  ) {
    const xs = [0, w],
      ys = [0, h];
    for (const o of ops) {
      xs.push(o.x, o.x + o.w);
      ys.push(o.y, o.y + o.h);
    }
    const u = (a: number[], m: number) => [...new Set(a.map(v => +Math.max(0, Math.min(m, v)).toFixed(4)))].sort((p, r) => p - r);
    const X = u(xs, w),
      Y = u(ys, h);
    for (let j = 0; j < Y.length - 1; j++) {
      let i = 0;
      while (i < X.length - 1) {
        const inside = (k: number) =>
          ops.some(o => X[k] >= o.x - 1e-3 && X[k + 1] <= o.x + o.w + 1e-3 && Y[j] >= o.y - 1e-3 && Y[j + 1] <= o.y + o.h + 1e-3);
        if (inside(i)) {
          i++;
          continue;
        }
        let e = i;
        while (e + 1 < X.length - 1 && !inside(e + 1)) e++;
        this.quad(mat, [X[i], Y[j], 0], [X[e + 1] - X[i], 0, 0], [0, Y[j + 1] - Y[j], 0], { tess: 0.6, ...q });
        i = e + 1;
      }
    }
    for (const o of ops) {
      const d = o.d ?? 0.22,
        r = o.rev ?? mat,
        c = { tess: 0.8, col: o.revCol ?? q.col };
      this.quad(r, [o.x, o.y, 0], [o.w, 0, 0], [0, 0, -d], c);
      this.quad(r, [o.x, o.y + o.h, -d], [o.w, 0, 0], [0, 0, d], c);
      this.quad(r, [o.x, o.y, 0], [0, 0, -d], [0, o.h, 0], c);
      this.quad(r, [o.x + o.w, o.y, -d], [0, 0, d], [0, o.h, 0], c);
    }
  }
  count() {
    let v = 0,
      t = 0;
    for (const g of this.m.values()) {
      v += g.p.length / 3;
      t += g.x.length / 3;
    }
    return { v, t };
  }
}

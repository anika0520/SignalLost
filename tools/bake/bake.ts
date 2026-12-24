// Builds a world headlessly, traces light into every vertex, and packs it as 8 bytes per vertex.
// usage: npx tsx tools/bake/bake.ts <world|all> [samples]
import fs from 'fs';
import { execFileSync } from 'child_process';
import path from 'path';
import { MATERIALS } from '../../web/src/engine/matdefs.ts';
import { WORLDS } from '../../web/src/world/index.ts';
const here = import.meta.dirname,
  out = path.resolve(here, '../../web/public/assets/light');
fs.mkdirSync(out, { recursive: true });
execFileSync('gcc', ['-O3', '-march=native', '-ffast-math', '-fopenmp', here + '/bake.c', '-o', '/tmp/slbake', '-lm', '-w']);
const S = process.argv[3] ?? '160';
const ids = process.argv[2] === 'all' ? Object.keys(WORLDS) : [process.argv[2]];
for (const id of ids) {
  const w = WORLDS[id]();
  const M = [...w.b.m.entries()].filter(([, m]) => m.bake && m.x.length);
  const nv = M.reduce((s, [, m]) => s + m.p.length / 3, 0),
    nt = M.reduce((s, [, m]) => s + m.x.length / 3, 0);
  const P = new Float32Array(nv * 3),
    N = new Float32Array(nv * 3),
    A = new Float32Array(nv * 3),
    E = new Float32Array(nv * 3),
    T = new Int32Array(nt * 3);
  let o = 0,
    t = 0;
  for (const [k, m] of M) {
    const D = MATERIALS[k],
      tn = D.tint ?? [1, 1, 1],
      n = m.p.length / 3;
    P.set(m.p, o * 3);
    N.set(m.n, o * 3);
    E.set(m.e.slice(0, n * 3), o * 3);
    const two = D.double ? 2 : 0;
    for (let i = 0; i < n; i++)
      for (let c = 0; c < 3; c++)
        A[(o + i) * 3 + c] =
          two +
          (D.kind === 'glass' || D.kind === 'glow' || k === 'neon'
            ? 0.05
            : Math.min(0.92, D.avg[c] * tn[c] * (D.kind === 'sign' ? 0.5 : m.c[i * 4 + c])));
    for (let i = 0; i < m.x.length; i++) T[t++] = m.x[i] + o;
    o += n;
  }
  const lamps = w.b.lamps.filter(l => l.bake !== false),
    L = new Float32Array(lamps.length * 8);
  lamps.forEach((l, i) => L.set([...l.p, l.c[0] * l.i, l.c[1] * l.i, l.c[2] * l.i, l.r ?? 0.1, 0], i * 8));
  const SW = 256,
    SH = 128,
    K = new Float32Array(SW * SH * 3);
  let img: Buffer | null = null;
  if (w.sky === 'dusk')
    img = execFileSync(
      'ffmpeg',
      [
        '-v',
        'error',
        '-i',
        path.resolve(here, '../../web/public/assets/sky/dusk.jpg'),
        '-vf',
        'scale=256:64:flags=area',
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgb24',
        '-',
      ],
      { maxBuffer: 1e8 },
    );
  for (let y = 0; y < SH; y++)
    for (let x = 0; x < SW; x++) {
      const el = ((y + 0.5) / SH - 0.5) * Math.PI,
        s = Math.sin(el);
      let c: number[];
      if (img) {
        const r = Math.round(((90 - el * 57.2958) / 94) * 64);
        c = s < 0 ? w.amb.down : [0, 1, 2].map(k => 12 * Math.pow(img![(Math.min(63, Math.max(0, r)) * 256 + x) * 3 + k] / 255, 3));
      } else {
        const h = Math.pow(1 - Math.max(0, s), 5);
        c = s < 0 ? w.amb.down : [0, 1, 2].map(k => w.amb.up[k] * (1 - h) + w.amb.hor[k] * h);
      }
      K.set(c, (y * SW + x) * 3);
    }
  const sun = w.sun,
    a = sun ? (sun.az * Math.PI) / 180 : 0,
    e = sun ? (sun.el * Math.PI) / 180 : 0;
  const sn = new Float32Array(
    sun
      ? [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e), sun.c[0] * sun.i, sun.c[1] * sun.i, sun.c[2] * sun.i]
      : [0, 1, 0, 0, 0, 0],
  );
  const B = (x: ArrayBufferView) => Buffer.from(x.buffer, x.byteOffset, x.byteLength);
  fs.writeFileSync(
    '/tmp/scene.bin',
    Buffer.concat([B(new Int32Array([nv, nt, lamps.length, SW, SH, 0])), B(P), B(N), B(A), B(E), B(T), B(L), B(K), B(sn)]),
  );
  execFileSync('/tmp/slbake', ['/tmp/scene.bin', '/tmp/lit.bin', S], { stdio: 'inherit' });
  const r = new Float32Array(new Uint8Array(fs.readFileSync('/tmp/lit.bin')).buffer),
    pk = new Uint8Array(4 + nv * 8);
  new DataView(pk.buffer).setUint32(0, nv, true);
  for (let i = 0; i < nv; i++) {
    const c = [r[i * 6], r[i * 6 + 1], r[i * 6 + 2]].map(z => Math.max(0, z)),
      mx = Math.max(...c, 1e-6),
      x = Math.max(-16, Math.min(15, Math.ceil(Math.log2(mx)))),
      k = 255 / Math.pow(2, x);
    for (let q = 0; q < 3; q++) pk[4 + i * 8 + q] = Math.round(Math.min(255, c[q] * k));
    pk[4 + i * 8 + 3] = x + 128;
    for (let q = 0; q < 3; q++) pk[4 + i * 8 + 4 + q] = Math.round(Math.max(-1, Math.min(1, r[i * 6 + 3 + q])) * 127 + 128);
    pk[4 + i * 8 + 7] = 255;
  }
  fs.writeFileSync(`${out}/${id}.bin`, pk);
  console.log(id, nv, 'verts', (pk.length / 1e6).toFixed(2), 'MB');
}

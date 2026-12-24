import { Builder, Rng, type RGB, type V3 } from '../engine/builder.ts';
import { sign, mul, ring, glass, trim, type World } from './kit.ts';

const COL: RGB[] = [
  [0.62, 0.1, 0.06],
  [0.8, 0.5, 0.1],
  [0.12, 0.3, 0.2],
  [0.13, 0.25, 0.42],
  [0.7, 0.3, 0.1],
  [0.46, 0.16, 0.14],
  [0.72, 0.62, 0.4],
  [0.24, 0.34, 0.36],
];
const h2 = (x: number, z: number) =>
  0.5 + 0.5 * Math.sin(x * 0.31 + 1.3 * Math.sin(z * 0.17 + 0.6)) * Math.cos(z * 0.23 + Math.sin(x * 0.19));
/** snow surface near town: ploughed road down the middle, banks at its edges, drifts between houses */
export function snowY(x: number, z: number) {
  const a = Math.abs(x),
    bank = Math.exp(-Math.pow((a - 4.7) / 0.75, 2)) * (0.42 + 0.25 * h2(x * 2, z * 2));
  const road = -0.1 * Math.exp(-Math.pow(x / 3.4, 6));
  const rut = -0.035 * Math.exp(-Math.pow((a - 1.05) / 0.22, 2));
  const dr = a > 5.2 ? Math.min(1, (a - 5.2) / 3) * (0.18 + 0.32 * h2(x, z)) : 0;
  return bank + road + rut + dr + 0.025 * Math.sin(x * 2.3 + z * 1.7) * Math.sin(z * 2.9);
}
const hs = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const vn = (x: number, y: number) => {
  const i = Math.floor(x),
    j = Math.floor(y),
    f = x - i,
    g = y - j,
    u = f * f * (3 - 2 * f),
    v = g * g * (3 - 2 * g);
  return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v;
};
const mountain = (x: number, z: number) => {
  const side = x < 0 ? -1 : 1;
  const edge = 74 + 16 * Math.sin(z * 0.011 + side) + 9 * Math.sin(z * 0.037 + 2 * side);
  const t = Math.max(0, (Math.abs(x) - edge) / 210);
  const pl = 330 + 30 * Math.sin(z * 0.008 + side * 2);
  let y = pl * (1 - Math.exp(-Math.pow(t * 1.75, 1.35)));
  const g = Math.pow(1 - Math.abs(Math.sin(z * 0.021 + 2.4 * vn(z * 0.013, side * 5) + side)), 2.2);
  y -= g * 70 * Math.exp(-Math.pow((t - 0.42) / 0.34, 2));
  const head = Math.max(0, (-z - 420) / 420);
  y = Math.max(y, 300 * (1 - Math.exp(-Math.pow(head * 1.6, 1.8))) * (1 - 0.35 * Math.exp(-Math.pow(x / 60, 2))));
  const am = Math.min(1, t * 6 + head * 6);
  y += ((vn(x * 0.012 + 9, z * 0.012) - 0.5) * 46 + (vn(x * 0.035, z * 0.035 + 4) - 0.5) * 20 + (vn(x * 0.09, z * 0.09) - 0.5) * 8) * am;
  return y;
};

function cabin(
  b: Builder,
  o: { w: number; d: number; col: RGB; seed: number; lit: number; porch?: boolean; clock?: boolean; shoes?: boolean },
) {
  // gable end on z=0 facing +z
  const rng = new Rng(o.seed),
    w = o.w,
    H = 5.1,
    up = 0.85,
    pk = H + w * 0.56;
  const q = { col: o.col };
  const ops = [{ x: w * 0.5 - 0.5, y: 3.35, w: 1.0, h: 1.25, d: 0.1 }];
  if (o.porch) ops.push({ x: w - 1.75, y: 0.08, w: 1.0, h: 2.1, d: 0.1 }, { x: 0.8, y: 0.95, w: 1.45, h: 1.2, d: 0.1 });
  else ops.push({ x: w - 2.35, y: 0.95, w: 1.45, h: 1.2, d: 0.1 }, { x: 0.8, y: 0.95, w: 1.45, h: 1.2, d: 0.1 });
  b.at(0, up, 0, 0, () => {
    b.wall('clad', w, H, ops, q);
    const W: RGB = [0.86, 0.86, 0.82]; // gable triangle
    const n = 8;
    for (let i = 0; i < n; i++) {
      const x0 = (w * i) / n,
        x1 = (w * (i + 1)) / n,
        y0 = H + (pk - H) * (1 - Math.abs((x0 / w) * 2 - 1)),
        y1 = H + (pk - H) * (1 - Math.abs((x1 / w) * 2 - 1));
      for (const [z, f] of [
        [0, 1],
        [-o.d, -1],
      ]) {
        const a: V3 = [x0, H, z],
          c: V3 = [x1, H, z],
          d: V3 = [x1, y1, z],
          e: V3 = [x0, y0, z];
        b.tris('clad', f > 0 ? [a, c, d, a, d, e] : [a, d, c, a, e, d], q);
      }
    }
    b.quad('clad', [0, 0, -o.d], [0, 0, o.d], [0, H, 0], { ...q, tess: 0.8 });
    b.quad('clad', [w, 0, 0], [0, 0, -o.d], [0, H, 0], { ...q, tess: 0.8 });
    b.quad('clad', [w, 0, -o.d], [-w, 0, 0], [0, H, 0], { ...q, tess: 2 });
    for (const k of ops) {
      const door = k.y < 0.5;
      trim(b, k.x, k.y, k.w, k.h, 0.12, 0.05, !door, 'hull');
      if (door) {
        b.quad('hull', [k.x, k.y, -0.08], [k.w, 0, 0], [0, k.h, 0], { col: [0.8, 0.78, 0.7] });
        glass(b, k.x + 0.22, k.y + 1.15, -0.07, 0.56, 0.65, 1, [1, 0.66, 0.34]);
      } else {
        glass(
          b,
          k.x,
          k.y,
          -0.09,
          k.w,
          k.h,
          rng.chance(o.lit) ? rng.r(0.7, 1.35) : 0.06,
          rng.pick([
            [1, 0.6, 0.27],
            [1, 0.68, 0.38],
            [1, 0.54, 0.22],
          ] as RGB[]),
        );
        for (const t of [0, 0.5, 1]) b.box('hull', k.x + k.w * t, k.y + k.h / 2, -0.06, 0.05, k.h, 0.04, { col: W, tess: 9 });
        b.box('hull', k.x + k.w / 2, k.y + k.h * 0.5, -0.06, k.w, 0.04, 0.04, { col: W, tess: 9 });
        b.box('snowcap', k.x + k.w / 2, k.y + 0.035, 0.07, k.w + 0.2, 0.07, 0.15, { tess: 0.5 });
      }
    }
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const z = -1.4 - (i * (o.d - 2.4)) / 2.2;
        b.at(s < 0 ? 0 : w, 0, z, (s * Math.PI) / 2, () => {
          glass(b, -0.6, 1.0, 0.012, 1.2, 1.15, rng.chance(o.lit) ? rng.r(0.7, 1.3) : 0.06, [1, 0.6, 0.28]);
          trim(b, -0.6, 1.0, 1.2, 1.15, 0.11, 0.05, true, 'hull');
          b.box('hull', 0, 1.57, 0.03, 0.05, 1.15, 0.04, { col: W, tess: 9 });
        });
      }
    for (const x of [0.06, w - 0.06]) b.box('hull', x, H / 2, 0.02, 0.14, H, 0.06, { col: W, tess: 1.5 });
    b.box('hull', w / 2, 0.06, 0.02, w, 0.14, 0.06, { col: W, tess: 1.5 });
    // roof: bargeboards, slab, thick rounded snow
    const L = Math.hypot(w / 2 + 0.5, ((pk - H) * (w / 2 + 0.5)) / (w / 2)),
      sl = Math.atan2(pk - H, w / 2);
    for (const s of [-1, 1]) {
      const ex = w / 2 + s * (w / 2 + 0.5),
        ey = H - ((pk - H) * 0.5) / (w / 2);
      const P = (t: number, off: number, z: number): V3 => {
        const x = ex + (w / 2 - ex) * t,
          y = ey + (pk - ey) * t;
        return [x + s * Math.sin(sl) * off * 1, y + Math.cos(sl) * off, z];
      };
      for (const z of [0.38])
        b.tris(
          'hull',
          s < 0
            ? [P(0, -0.02, z), P(1, -0.02, z), P(1, 0.22, z), P(0, -0.02, z), P(1, 0.22, z), P(0, 0.22, z)]
            : [P(0, -0.02, z), P(1, 0.22, z), P(1, -0.02, z), P(0, -0.02, z), P(0, 0.22, z), P(1, 0.22, z)],
          { col: W },
        );
      {
        const rows: V3[][] = [];
        const nz = 12,
          prof = [
            [-0.02, 0.02],
            [-0.055, 0.14],
            [-0.05, 0.3],
            [0.0, 0.42],
            [0.06, 0.46],
            [0.2, 0.47],
            [0.4, 0.46],
            [0.6, 0.47],
            [0.8, 0.46],
            [1, 0.45],
          ];
        for (let j = 0; j <= nz; j++) {
          const z = 0.46 - ((o.d + 0.9) * j) / nz,
            e = Math.min(1, Math.min(j, nz - j) * 0.8 + 0.45);
          rows.push(prof.map(([t, off]) => P(t, off * e * (1 + 0.12 * Math.sin(j * 1.3 + t * 5 + o.seed)), z)));
        }
        b.loft('snowcap', rows, { open: true, flip: s > 0 });
        const f = rows[0];
        const T: V3[] = [];
        for (let k = 0; k < f.length - 1; k++) {
          const g0 = P(prof[k][0], 0, 0.46),
            g1 = P(prof[k + 1][0], 0, 0.46);
          if (s > 0) T.push(g0, f[k + 1], g1, g0, f[k], f[k + 1]);
          else T.push(g0, g1, f[k + 1], g0, f[k + 1], f[k]);
          if (k === f.length - 2) {
            /* reversed copy so the snow lip reads from either side */ const n = T.length;
            for (let i = 0; i < n; i += 3) T.push(T[i], T[i + 2], T[i + 1]);
          }
        }
        b.tris('snowcap', T, {});
      }
      b.quad(
        'timber',
        s < 0 ? P(0, -0.03, 0.4) : P(0, -0.03, -o.d - 0.4),
        [0, 0, s < 0 ? -o.d - 0.8 : o.d + 0.8],
        [w / 2 - ex, pk - ey, 0],
        { tess: 1.5 },
      );
      void L;
    }
    b.box('panel', w * 0.3, pk - 0.5, -o.d * 0.5, 0.5, 1.8, 0.5, { col: [2, 2, 2] });
    b.box('snowcap', w * 0.3, pk + 0.5, -o.d * 0.5, 0.62, 0.22, 0.62);
    if (o.clock) {
      b.lathe(
        'brushed',
        w * 0.5,
        2.62,
        0.05,
        [
          [0.001, 0],
          [0.001, 0.001],
        ],
        3,
      );
      b.box('hull', w / 2, 2.66, 0.06, 0.86, 0.86, 0.1, { col: [0.12, 0.12, 0.13] });
      sign(b, 'clockN', w / 2, 2.66, 0.125, 0.78, { lit: 2.2 });
      b.lamp({ p: [w / 2, 2.7, 0.8], c: [1, 0.9, 0.75], i: 1.6, r: 0.2, halo: 0.5 });
    }
  });
  // piles, skirt shadow, steps
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      b.lathe(
        'timber',
        0.35 + ((w - 0.7) * i) / 3,
        -0.5,
        -0.35 - ((o.d - 0.7) * j) / 3,
        [
          [0.13, 0],
          [0.12, up + 0.5],
        ],
        7,
      );
  for (const z of [-0.35, -o.d / 2, -o.d + 0.35]) b.box('timber', w / 2, up - 0.12, z, w - 0.2, 0.2, 0.16, { tess: 2 });
  if (o.porch) {
    const x = w - 1.25;
    b.box('timber', x, up - 0.02, 0.75, 1.7, 0.1, 1.5, { col: [1.4, 1.3, 1.2] });
    b.box('snowcap', x + 0.55, up + 0.07, 0.8, 0.5, 0.1, 1.3, { tess: 0.4 });
    for (let i = 0; i < 4; i++) b.box('timber', x, up - 0.22 - i * 0.2, 1.62 + i * 0.26, 1.3, 0.06, 0.28, { col: [1.4, 1.3, 1.2] });
    for (const [px, pz] of [
      [x - 0.8, 1.45],
      [x + 0.8, 1.45],
      [x + 0.8, 0.05],
    ])
      b.box('timber', px, up + 0.5, pz, 0.07, 1.05, 0.07);
    b.box('timber', x + 0.8, up + 1.0, 0.75, 0.07, 0.07, 1.5);
    b.lathe(
      'bulb',
      x - 0.85,
      up + 2.25,
      0.16,
      [
        [0.05, -0.09],
        [0.075, 0],
        [0.05, 0.09],
      ],
      8,
      { col: [8, 4.6, 2] },
    );
    b.lamp({ p: [x - 0.85, up + 2.2, 0.45], c: [1, 0.62, 0.28], i: 4.2, r: 0.1, halo: 0.9 });
    if (o.shoes) {
      b.at(x + 1.08, up + 1.45, 0.03, 0, () => sign(b, 'sko', 0, 0, 0.01, 0.52));
      for (let i = 0; i < 3; i++)
        for (const s of [0, 0.13]) {
          const bx = x - 0.5 + i * 0.36 + s;
          b.loft(
            'leather',
            [
              ring(bx, up + 0.1, 0.3, 0.045, 0.05),
              ring(bx, up + 0.1, 0.4, 0.05, 0.055),
              ring(bx, up + 0.085, 0.52, 0.05, 0.04),
              ring(bx, up + 0.075, 0.58, 0.03, 0.025),
            ],
            { caps: true, col: [3, 2.2, 1.6] },
          );
          b.lathe(
            'leather',
            bx,
            up + 0.1,
            0.34,
            [
              [0.05, 0],
              [0.052, 0.22],
              [0.058, 0.26],
            ],
            9,
            { col: [2.4, 1.9, 1.5] },
          );
        }
    }
    b.solid(x, 0.8, 1.8, 1.7);
  }
  b.solid(w / 2, -o.d / 2, w + 0.1, o.d + 0.1);
}
function trestle(b: Builder, h: number, sgn: boolean) {
  // A-frame cableway support
  const o = { tess: 1.5 };
  for (const z of [-1.5, 1.5])
    for (const s of [-1, 1])
      b.tube(
        'timber',
        [
          [s * 2.5, -0.5, z * 1.25],
          [s * 0.75, h, z * 0.6],
        ],
        0.15,
        7,
      );
  for (const s of [-1, 1]) {
    b.tube(
      'timber',
      [
        [s * 1.9, h * 0.3, -1.7],
        [s * 1.9, h * 0.3, 1.7],
      ],
      0.1,
      6,
    );
    b.tube(
      'timber',
      [
        [s * 2.4, 0.1, -1.85],
        [s * 1.5, h * 0.55, 1.3],
      ],
      0.08,
      6,
    );
    b.tube(
      'timber',
      [
        [s * 2.4, 0.1, 1.85],
        [s * 1.5, h * 0.55, -1.3],
      ],
      0.08,
      6,
    );
    b.tube(
      'timber',
      [
        [s * 1.25, h * 0.66, -1.2],
        [s * 1.25, h * 0.66, 1.2],
      ],
      0.1,
      6,
    );
  }
  for (const z of [-1, 1]) {
    b.tube(
      'timber',
      [
        [-2.1, h * 0.22, z * 1.7],
        [2.1, h * 0.22, z * 1.7],
      ],
      0.11,
      6,
    );
    b.tube(
      'timber',
      [
        [-1.5, h * 0.58, z * 1.25],
        [1.5, h * 0.58, z * 1.25],
      ],
      0.1,
      6,
    );
    b.tube(
      'timber',
      [
        [-2.1, h * 0.22, z * 1.7],
        [1.5, h * 0.58, z * 1.25],
      ],
      0.07,
      5,
    );
  }
  b.box('timber', 0, h + 0.1, 0, 4.4, 0.3, 0.4, o);
  b.box('timber', 0, h + 0.1, 0.8, 3.4, 0.22, 0.24, o);
  b.box('timber', 0, h + 0.1, -0.8, 3.4, 0.22, 0.24, o);
  b.box('snowcap', 0, h + 0.34, 0, 4.3, 0.2, 0.42, { tess: 0.5 });
  for (const s of [-1.9, 1.9]) {
    b.lathe(
      'steel',
      s,
      h + 0.5,
      0,
      [
        [0.001, -0.05],
        [0.28, -0.05],
        [0.28, 0.05],
        [0.001, 0.05],
      ],
      12,
      { col: [0.4, 0.3, 0.25] },
    );
  }
  for (const z of [-1.6, 1.6])
    for (const s of [-1, 1])
      b.lathe(
        'snowcap',
        s * 2.45,
        -0.15,
        z * 1.2,
        [
          [0.75, 0],
          [0.55, 0.22],
          [0.25, 0.36],
          [0.001, 0.4],
        ],
        10,
      );
  if (sgn)
    b.at(2.24, 0, 0, Math.PI / 2, () => {
      b.box('timber', 0, 2.15, 0, 3.6, 0.14, 0.1);
      b.box('timber', 0, 1.75, 0.03, 1.7, 0.62, 0.05);
      sign(b, 'taubane', 0, 1.75, 0.07, 1.55);
    });
  b.solid(0, 0, 5, 3.6);
}
function snowmobile(b: Builder, c: RGB) {
  // nose toward +z
  const q = { col: c };
  b.loft(
    'carpaint',
    [
      ring(0, 0.62, -0.35, 0.24, 0.16),
      ring(0, 0.66, 0.05, 0.31, 0.22),
      ring(0, 0.66, 0.45, 0.36, 0.25),
      ring(0, 0.56, 0.85, 0.33, 0.2),
      ring(0, 0.46, 1.18, 0.2, 0.11),
      ring(0, 0.43, 1.28, 0.08, 0.05),
    ],
    { ...q, caps: true },
  );
  b.loft(
    'leather',
    [ring(0, 0.7, -1.25, 0.13, 0.1), ring(0, 0.74, -1.0, 0.19, 0.14), ring(0, 0.76, -0.5, 0.19, 0.13), ring(0, 0.8, -0.2, 0.15, 0.1)],
    { caps: true, col: [1.6, 1.6, 1.7] },
  );
  b.loft(
    'rubber',
    [ring(0, 0.27, -1.5, 0.19, 0.15), ring(0, 0.24, -1.3, 0.21, 0.24), ring(0, 0.24, 0, 0.21, 0.24), ring(0, 0.3, 0.35, 0.19, 0.15)],
    { caps: true },
  );
  b.box('dark', 0, 0.5, -0.95, 0.46, 0.14, 1.0);
  for (const s of [-1, 1]) {
    b.tube(
      'steel',
      [
        [s * 0.3, 0.45, 0.7],
        [s * 0.46, 0.16, 0.85],
      ],
      0.03,
      6,
    );
    b.loft(
      'hull',
      [
        ring(s * 0.47, 0.1, 0.3, 0.07, 0.02),
        ring(s * 0.47, 0.07, 0.6, 0.075, 0.025),
        ring(s * 0.47, 0.07, 1.15, 0.07, 0.025),
        ring(s * 0.47, 0.16, 1.42, 0.05, 0.02),
        ring(s * 0.47, 0.3, 1.52, 0.035, 0.015),
      ],
      { caps: true, col: [0.05, 0.05, 0.05] },
    );
    b.box('bulb', s * 0.15, 0.62, 1.045, 0.15, 0.08, 0.03, { col: [0.6, 0.6, 0.6], tess: 9 });
  }
  b.quad('window', [-0.24, 0.86, 0.52], [0.48, 0, 0], [0, 0.3, -0.2], { a: 0 });
  b.tube(
    'steel',
    [
      [-0.32, 1.0, 0.02],
      [0, 0.94, 0.16],
      [0.32, 1.0, 0.02],
    ],
    0.015,
    6,
  );
  b.box('bulb', 0, 0.62, -1.46, 0.34, 0.05, 0.02, { col: [0.6, 0.02, 0.01], tess: 9 });
  b.box('dark', 0, 0.52, -1.485, 0.44, 0.16, 0.02);
  for (const [x, z, s] of [
    [0, 0.3, 0.5],
    [0, -0.7, 0.3],
    [0.1, 0.75, 0.32],
  ])
    b.lathe(
      'snowcap',
      x,
      z > 0 ? 0.8 : 0.86,
      z,
      [
        [s * 0.55, 0],
        [s * 0.4, 0.05],
        [0.001, 0.08],
      ],
      9,
    );
  b.solid(0, -0.1, 0.9, 2.8);
}
export function buildLongyearbyen(): World {
  const b = new Builder(),
    rng = new Rng(1103);
  b.field('snow', -42, -78, 42, 40, 190, 200, snowY); // town
  b.field(
    'snow',
    -110,
    -430,
    110,
    80,
    60,
    110,
    (x, z) => {
      const inn = x > -42 && x < 42 && z > -78 && z < 40;
      return (inn ? -0.9 : 0.15 + 0.6 * h2(x * 0.4, z * 0.4)) + Math.max(0, mountain(x, z) - 4);
    },
    { skip: (x, z) => x > -40 && x < 40 && z > -76 && z < 38 },
  );
  const M = (x0: number, x1: number, z0: number, z1: number, nx: number, nz: number) =>
    b.field('rock', x0, z0, x1, z1, nx, nz, (x, z) => mountain(x, z) - 3, {
      uvf: (x, y, z) => (x1 < 100 && x0 > -100 ? [x, y - z * 0.5] : [z, y + Math.abs(x) * 0.6]),
      colf: (_x, y) => [1, 1, 1, Math.max(0, Math.min(1, (y - 5) / 26))],
    });
  M(-560, -62, -900, 260, 92, 190);
  M(62, 560, -900, 260, 92, 190);
  M(-62, 62, -900, -420, 30, 80);
  // the pointed houses, gable ends to the road
  const L: [number, number, number, number, object][] = [
    [25, 6.8, 9, 0, {}],
    [15.6, 6.4, 9, 3, { porch: true, shoes: true }],
    [6.4, 6.8, 9.5, 1, { clock: true, porch: true }],
    [-3.2, 6.6, 9, 5, {}],
    [-12.8, 6.8, 9, 2, { porch: true }],
    [-31, 6.6, 9, 4, {}],
    [-41, 6.8, 9, 6, {}],
    [-51, 6.4, 9, 0, {}],
  ];
  L.forEach(([z, w, d, c, o], i) =>
    b.at(-9.6 - (i % 2) * 0.5, snowY(-10, z - 3) - 0.1, z, Math.PI / 2, () =>
      cabin(b, { w, d, col: COL[c], seed: 40 + i * 3, lit: 0.72, ...o }),
    ),
  );
  const R: [number, number, number, number, object][] = [
    [23, 6.6, 9, 1, { porch: true }],
    [13.4, 6.8, 9, 4, {}],
    [3.8, 6.4, 9, 2, { porch: true }],
    [-15.5, 6.8, 9, 0, {}],
    [-25.2, 6.6, 9, 3, { porch: true }],
    [-35, 6.6, 9, 6, {}],
    [-45, 6.8, 9, 5, {}],
    [-55, 6.6, 9, 1, {}],
  ];
  R.forEach(([z, w, d, c, o], i) =>
    b.at(9.6 + (i % 2) * 0.4, snowY(10, z - 3) - 0.1, z - w, -Math.PI / 2, () =>
      cabin(b, { w, d, col: COL[c], seed: 140 + i * 5, lit: 0.72, ...o }),
    ),
  );
  for (let k = 0; k < 26; k++) {
    const x = (k % 2 ? 1 : -1) * rng.r(26, 50),
      z = rng.r(-150, 30);
    const c = rng.pick(COL);
    b.at(x, 0.2, z, rng.r(-0.2, 0.2), () => {
      b.box('clad', 0, 2.6, 0, 7, 4.4, 9, { col: c, tess: 3 });
      for (const s of [-1, 1])
        b.quad('snowcap', s > 0 ? [3.9, 4.5, 4.9] : [-3.9, 4.5, -4.9], [0, 0, -9.8 * s], [-3.9 * s, 3.6, 0], { tess: 2.5 });
      b.tris(
        'clad',
        [
          [-3.5, 4.8, 4.5],
          [3.5, 4.8, 4.5],
          [0, 8, 4.5],
        ],
        { col: c },
      );
      for (let i = 0; i < 3; i++)
        if (rng.chance(0.7)) {
          glass(b, -2.9 + i * 2.2, 1.6, 4.52, 1.2, 1.1, 1.2, [1, 0.6, 0.27]);
          b.at(x > 0 ? -3.52 : 3.52, 0, -2.6 + i * 2.6, x > 0 ? -Math.PI / 2 : Math.PI / 2, () =>
            glass(b, -0.6, 1.6, 0, 1.2, 1.1, 1.2, [1, 0.6, 0.27]),
          );
        }
    });
  }
  // street lamps
  for (const [x, z] of [
    [-5.3, 19],
    [5.4, 7.5],
    [-5.3, -7.8],
    [5.4, -21],
    [-5.3, -36],
    [5.4, -52],
    [-5.3, -68],
  ]) {
    const y = snowY(x, z),
      s = -Math.sign(x);
    b.tube(
      'steel',
      [
        [x, y - 0.2, z],
        [x, y + 5.4, z],
        [x + s * 0.5, y + 5.95, z],
        [x + s * 1.3, y + 6.05, z],
      ],
      0.055,
      7,
      { col: [0.35, 0.38, 0.4] },
    );
    b.box('steel', x + s * 1.5, y + 6.05, z, 0.62, 0.09, 0.22, { col: [0.3, 0.3, 0.32] });
    b.box('bulb', x + s * 1.5, y + 6.0, z, 0.5, 0.02, 0.17, { col: [9, 5.6, 2.6], tess: 9 });
    b.box('snowcap', x + s * 1.5, y + 6.14, z, 0.6, 0.1, 0.22, { tess: 0.4 });
    b.lamp({ p: [x + s * 1.5, y + 5.85, z], c: [1, 0.6, 0.26], i: 15, r: 0.16, halo: 1.5 });
    b.lathe(
      'snowcap',
      x,
      y - 0.1,
      z,
      [
        [0.42, 0],
        [0.3, 0.2],
        [0.08, 0.34],
      ],
      9,
    );
    b.solid(x, z, 0.3, 0.3);
  }
  // cableway marching up the valley
  const TZ = [-24, -58, -96, -138, -184, -236, -296];
  let prev: V3 | null = null;
  for (const [i, z] of TZ.entries()) {
    const x = -22 - i * 5.2,
      h = 9.5 + (i % 3),
      y = i < 2 ? snowY(x, z) : 0.3 + Math.max(0, mountain(x, z) - 3.4);
    b.at(x, y, z, 0.15, () => trestle(b, h, i === 0));
    const top: V3 = [x, y + h + 0.8, z];
    if (prev)
      for (const s of [-1.9, 1.9])
        b.cable('steel', [prev[0] + s, prev[1], prev[2]], [top[0] + s, top[1], top[2]], 1.6, 0.035, 14, { col: [0.2, 0.2, 0.2] });
    else
      for (const s of [-1.9, 1.9])
        b.cable('steel', top.map((v, k) => (k === 0 ? v + s : v)) as V3, [x + s + 9, y + 8.5, z + 60], 1.8, 0.035, 14, {
          col: [0.2, 0.2, 0.2],
        });
    prev = top;
  }
  b.at(-24.6, 0, -41, 0.15, () => {
    b.tube(
      'steel',
      [
        [-1.9, 9.6, 0],
        [-1.9, 8.2, 0],
      ],
      0.05,
      6,
    );
    b.box('steel', -1.9, 7.6, 0, 0.9, 1.0, 1.3, { col: [0.35, 0.2, 0.13] });
    b.box('snowcap', -1.9, 8.16, 0, 0.86, 0.2, 1.26, { tess: 0.4 });
  });
  // polar bear warning sign at the edge of town
  b.at(5.0, snowY(5, -9.2) - 0.1, -9.2, -0.42, () => {
    for (const s of [-0.0])
      b.tube(
        'steel',
        [
          [s, -0.4, 0],
          [s, 2.9, 0],
        ],
        0.045,
        8,
        { col: [0.6, 0.6, 0.6] },
      );
    sign(b, 'bear', 0, 2.34, 0.055, 1.14);
    b.quad('steel', [0.57, 1.84, 0.045], [-1.14, 0, 0], [0, 1.0, 0], { col: [0.5, 0.5, 0.5] });
    sign(b, 'gjelder', 0, 1.5, 0.06, 1.02);
    b.box('steel', 0, 1.5, 0.035, 1.02, 0.255, 0.03, { col: [0.5, 0.5, 0.5] }); // drifted snow hides the second line
    const rows: V3[][] = [];
    for (let j = 0; j <= 5; j++) {
      const t = j / 5;
      rows.push(
        Array.from({ length: 15 }, (_, i) => {
          const x = -0.55 + (1.1 * i) / 14;
          const top = 1.475 + 0.028 * Math.sin(i * 1.9) + 0.018 * Math.sin(i * 4.1);
          return [x, 1.345 + (top - 1.345) * t, 0.066 + 0.06 * Math.sin(t * 2.6 + 0.3) * (0.7 + 0.3 * Math.sin(i * 1.3))] as V3;
        }),
      );
    }
    b.loft('snowcap', rows, { open: true });
    b.lathe(
      'snowcap',
      0,
      -0.1,
      0,
      [
        [0.6, 0],
        [0.42, 0.25],
        [0.1, 0.42],
      ],
      10,
    );
    b.box('snowcap', 0, 2.92, 0, 0.12, 0.1, 0.12);
    b.solid(0, 0, 0.5, 0.3);
  });
  b.lamp({ p: [4.2, 3.4, -7.4], c: [1, 0.7, 0.4], i: 1.6, r: 0.15, halo: 0 });
  // snowmobiles, sled, barrels, woodpile
  b.at(5.9, snowY(5.9, 11.2) + 0.02, 11.2, 2.75, () => {
    snowmobile(b, [0.68, 0.3, 0.04]);
    b.at(0, 0.52, -1.505, Math.PI, () => sign(b, 'plateZN', 0, 0, 0, 0.4, { lit: 0.25 }));
  });
  b.at(6.6, snowY(6.6, 13.6) + 0.02, 13.6, 2.4, () => snowmobile(b, [0.1, 0.16, 0.22]));
  b.at(-6.6, snowY(-6.6, -2.2), -2.2, 0.5, () => snowmobile(b, [0.42, 0.05, 0.04]));
  b.at(6.4, snowY(6.4, 4.4) + 0.05, 4.4, 0.35, () => {
    for (const s of [-0.28, 0.28]) {
      b.tube(
        'timber',
        [
          [s, 0.06, -1.1],
          [s, 0.06, 0.9],
          [s, 0.22, 1.2],
          [s, 0.46, 1.3],
        ],
        0.028,
        5,
        { col: [2, 1.7, 1.3] },
      );
      for (const z of [-0.9, -0.2, 0.5]) b.box('timber', s, 0.2, z, 0.04, 0.3, 0.05, { col: [2, 1.7, 1.3] });
    }
    for (let i = 0; i < 6; i++) b.box('timber', -0.25 + i * 0.1, 0.36, -0.2, 0.07, 0.025, 1.8, { col: [2, 1.7, 1.3] });
    b.box('tarp', 0, 0.52, -0.2, 0.5, 0.3, 1.1, { col: [0.12, 0.24, 0.2] });
    b.solid(0, 0, 0.8, 2.4);
  });
  for (const [x, z] of [
    [7.6, -6.2],
    [8.3, -6.6],
    [7.9, -7.1],
  ]) {
    const y = snowY(x, z) - 0.05;
    b.lathe(
      'paint',
      x,
      y,
      z,
      [
        [0.29, 0],
        [0.29, 0.3],
        [0.305, 0.32],
        [0.29, 0.34],
        [0.29, 0.6],
        [0.305, 0.62],
        [0.29, 0.64],
        [0.29, 0.88],
        [0.001, 0.88],
      ],
      14,
      { col: x > 8.1 ? [0.55, 0.18, 0.05] : [0.1, 0.22, 0.36] },
    );
    b.lathe(
      'snowcap',
      x,
      y + 0.88,
      z,
      [
        [0.27, 0],
        [0.2, 0.1],
        [0.001, 0.14],
      ],
      10,
    );
    b.solid(x, z, 0.6, 0.6);
  }
  for (let i = 0; i < 40; i++)
    b.at(-7.2 + (i % 8) * 0.02, snowY(-7.2, 8) + 0.12 + Math.floor(i / 8) * 0.2, 8.6 - (i % 8) * 0.21, Math.PI / 2, () =>
      b.loft('timber', [ring(0, 0, 0, 0.093, 0.093, 8, 2), ring(0, 0, 0.9, 0.093, 0.093, 8, 2)], { caps: true, col: [1.9, 1.6, 1.3] }),
    );
  return {
    id: 'longyearbyen',
    b,
    spawn: { p: [0.6, 0, 26], yaw: 0.03, pitch: 0.1 },
    bounds: [-20, -60, 14, 34],
    floor: snowY,
    sky: 'arctic',
    sun: { az: 152, el: 23, c: [0.62, 0.76, 1], i: 0.62 },
    amb: { up: [0.03, 0.026, 0.05], hor: [0.034, 0.04, 0.07], down: [0.02, 0.02, 0.03] },
    fog: { c: [0.03, 0.038, 0.066], d: 0.0022, h: 0.012, sun: 0 },
    exposure: 1.0,
    key: 0.105,
    rain: 0,
    snow: 0.55,
    reflect: null,
    grade: { lift: [0.001, 0.004, 0.016], gain: [1.0, 1.0, 1.05], sat: 1.12, con: 1.07, bloom: 0.2 },
    step: 'snow',
    probe: [0, 2.6, 0],
    evidence: [
      { id: 'bear', p: [5.05, 2.0, -9.15], r: 0.8, cam: [4.0, 1.9, -6.7], needs: 'language' },
      { id: 'plate', p: [5.33, 0.66, 12.6], r: 0.5, cam: [4.85, 1.15, 13.75], needs: 'language' },
      { id: 'stilts', p: [-9.6, 0.6, 13], r: 1.6, cam: [-5.6, 1.4, 14.8], needs: 'form' },
      { id: 'clock', p: [-10.0, 3.7, 3.0], r: 1.0, cam: [-6.2, 2.2, 3.4], needs: 'colour' },
      { id: 'trestle', p: [-22, 5, -24], r: 4.5, cam: [-9.2, 1.9, -25.8], needs: 'distance' },
      { id: 'aurora', p: [-30, 120, -200], r: 60, cam: [1, 2, 6], needs: 'distance' },
      { id: 'huskies', p: [16, 1, -34], r: 0, cam: [0, 0, 0], needs: 'sound' },
    ],
    anchors: [
      { band: 'form', p: [-2.4, 1.5, 17.5] },
      { band: 'colour', p: [4.4, 1.6, 9.6] },
      { band: 'language', p: [-5.4, 1.7, -4.4] },
      { band: 'distance', p: [2.2, 1.6, -15.5] },
      { band: 'sound', p: [-1.4, 1.6, -28] },
    ],
    sounds: [
      { id: 'arcticwind', p: [0, 10, 0], gain: 0.8, ref: 90, loop: true },
      { id: 'lamphum', p: [-3.8, 5.8, 19], gain: 0.35, ref: 2.4, loop: true },
      { id: 'lamphum', p: [3.9, 5.8, 7.5], gain: 0.35, ref: 2.4, loop: true },
      { id: 'huskies', p: [16, 1, -34], gain: 1.0, ref: 26, band: 'sound', every: [16, 28] },
      { id: 'cablecreak', p: [-22, 8, -24], gain: 0.7, ref: 12, every: [11, 24] },
      { id: 'generator', p: [24, 1, 6], gain: 0.5, ref: 9, loop: true },
    ],
    reveal: { from: [1, 2, 20], to: [-5, 32, 42], look: [-5, 40, -80] },
  };
}

import { Builder, Rng, type RGB, type V3 } from '../engine/builder.ts';
import { sign, mul, ring, wheel, glass, type World } from './kit.ts';
import { signUV } from './signs.ts';

const WALL: RGB[] = [
  [0.78, 0.8, 0.7],
  [0.86, 0.72, 0.66],
  [0.66, 0.76, 0.76],
  [0.9, 0.86, 0.74],
  [0.7, 0.7, 0.72],
  [0.62, 0.72, 0.6],
  [0.84, 0.8, 0.84],
];
const LIT: RGB[] = [
  [1, 0.66, 0.32],
  [1, 0.74, 0.44],
  [0.72, 0.92, 1],
  [0.62, 0.95, 0.84],
  [1, 0.52, 0.3],
  [0.9, 0.95, 1],
];

function tower(b: Builder, w: number, fl: number, seed: number, shop: { sign?: string; open: boolean; lit?: RGB }) {
  const rng = new Rng(seed),
    gh = 4.1,
    fh = 3.05,
    H = gh + fl * fh,
    tile = rng.chance(0.5),
    m = tile ? 'ftile' : 'render',
    col = rng.pick(WALL),
    q = { col };
  const bays = Math.max(2, Math.round(w / 2.9));
  const style = rng.i(0, 2);
  // ground floor shop
  b.box('render', 0.22, gh / 2, -0.1, 0.44, gh, 0.5, { col: mul(col, 0.7), faces: 'ZxX' });
  b.box('render', w - 0.22, gh / 2, -0.1, 0.44, gh, 0.5, { col: mul(col, 0.7), faces: 'ZxX' });
  b.box('render', w / 2, gh - 0.15, -0.05, w, 0.5, 0.5, { col: mul(col, 0.7), faces: 'ZyY' });
  if (shop.open) {
    const c = shop.lit ?? rng.pick(LIT);
    const D = 3.2,
      x0 = 0.44,
      x1 = w - 0.44,
      W = x1 - x0;
    b.quad('render', [x0, 0.13, -D], [W, 0, 0], [0, 3.6, 0], { col: [0.8, 0.8, 0.78] });
    b.quad('render', [x0, 0.13, -0.2], [0, 0, -D + 0.2], [0, 3.6, 0], { col: [0.8, 0.8, 0.78] });
    b.quad('render', [x1, 0.13, -D], [0, 0, D - 0.2], [0, 3.6, 0], { col: [0.8, 0.8, 0.78] });
    b.quad('render', [x0, 3.6, -D], [W, 0, 0], [0, 0, D], { col: [0.8, 0.8, 0.8] });
    b.quad('ftile', [x0, 0.135, 0], [W, 0, 0], [0, 0, -D], { col: [0.7, 0.72, 0.7] });
    for (const t of [0.3, 0.7]) {
      b.box('bulb', x0 + W * t, 3.5, -1.4, 0.1, 0.06, 2.0, { col: mul(c, 5) });
      b.lamp({ p: [x0 + W * t, 3.3, -1.2], c, i: 4.2, r: 0.3, halo: 0 });
    }
    const gc: RGB[] = [
      [0.42, 0.1, 0.07],
      [0.55, 0.38, 0.12],
      [0.12, 0.26, 0.18],
      [0.12, 0.18, 0.32],
      [0.55, 0.52, 0.46],
      [0.34, 0.13, 0.18],
      [0.3, 0.22, 0.14],
    ];
    for (let s = 0; s < 5; s++)
      for (let i = 0; i < W / 0.34; i++) {
        const h = rng.r(0.12, 0.36);
        b.box('plastic', x0 + 0.2 + i * 0.34, 0.55 + s * 0.52 + h / 2, -D + 0.22, 0.26, h, 0.28, {
          col: mul(rng.pick(gc), rng.r(0.6, 1.1)),
          tess: 9,
          faces: 'ZYxX',
        });
      }
    for (let s = 0; s < 5; s++) b.box('steel', x0 + W / 2, 0.52 + s * 0.52, -D + 0.22, W, 0.04, 0.34, { tess: 1.5 });
    b.box('ftile', x0 + W * 0.32, 0.55, -1.0, W * 0.5, 0.9, 0.6, { col: [0.5, 0.55, 0.55] });
    for (let i = 0; i < 7; i++)
      b.box('plastic', x0 + W * 0.1 + i * W * 0.07, 1.08, -1, 0.16, 0.14 + rng.r(0, 0.12), 0.3, { col: rng.pick(gc), tess: 9 });
  } else {
    const n = 34,
      sh = 3.45,
      c: RGB = rng.pick([
        [0.45, 0.5, 0.52],
        [0.3, 0.42, 0.4],
        [0.55, 0.45, 0.38],
      ] as RGB[]);
    for (let i = 0; i < n; i++) {
      const y = 0.13 + (sh * i) / n,
        s = sh / n;
      b.quad('steel', [0.44, y, -0.22], [w - 0.88, 0, 0], [0, s * 0.5, 0.035], { col: c, tess: 1.6 });
      b.quad('steel', [0.44, y + s * 0.5, -0.185], [w - 0.88, 0, 0], [0, s * 0.5, -0.035], { col: c, tess: 1.6 });
    }
    if (rng.chance(0.7)) sign(b, 'bill', rng.r(1, w - 1), 1.7, -0.16, 0.42);
    if (rng.chance(0.6)) sign(b, 'bill', rng.r(1, w - 1), 1.45, -0.155, 0.36);
    b.box('steel', w / 2, 3.66, -0.05, w - 0.8, 0.28, 0.36, { col: mul(c, 0.8) });
  }
  if (shop.sign) {
    b.box('steel', w / 2, 3.98, 0.34, w - 0.5, 0.98, 0.22, { col: [0.35, 0.35, 0.36] });
    sign(b, shop.sign, w / 2, 3.98, 0.46, Math.min(w - 0.6, 3.7), { lit: shop.open ? 0.9 : 0.12 });
    b.lamp({ p: [w / 2, 3.9, 1.1], c: rng.pick(LIT), i: shop.open ? 2.6 : 0.7, r: 0.3, halo: 0 });
  }
  if (rng.chance(0.8)) {
    const c: RGB = rng.pick([
      [0.16, 0.32, 0.24],
      [0.52, 0.12, 0.1],
      [0.14, 0.22, 0.4],
      [0.6, 0.56, 0.44],
    ] as RGB[]);
    b.quad('tarp', [0.2, 3.35, 1.55], [w - 0.4, 0, 0], [0, 0.5, -1.4], { col: c, tess: 0.5 });
    b.quad('tarp', [0.2, 3.13, 1.55], [w - 0.4, 0, 0], [0, 0.22, 0], { col: mul(c, 0.8), tess: 1 });
    for (const x of [0.3, w / 2, w - 0.3])
      b.tube(
        'steel',
        [
          [x, 3.35, 1.52],
          [x, 3.4, 0.1],
        ],
        0.015,
        4,
      );
  }
  // upper facade
  const bw = w / bays;
  for (let f = 0; f < fl; f++) {
    const y = gh + f * fh,
      lo = f > 5,
      ops: { x: number; y: number; w: number; h: number; d: number; rev: string }[] = [];
    const pr = style === 1 && f < fl - 1;
    const ww = bw * (style === 2 ? 0.82 : 0.62),
      wh = style === 2 ? 1.55 : 1.35;
    for (let i = 0; i < bays; i++) ops.push({ x: bw * (i + 0.5) - ww / 2, y: 0.95, w: ww, h: wh, d: 0.12, rev: 'render' });
    b.at(0, y, pr ? 0.55 : 0, 0, () => {
      b.wall(m, w, fh, ops, { col, tess: lo ? 1.6 : 0.8 });
      if (pr) {
        b.quad(m, [0, 0, 0], [0, 0, -0.55].map(v => v) as V3, [0, fh, 0], q);
        b.quad(m, [w, 0, -0.55], [0, 0, 0.55], [0, fh, 0], q);
        if (f === 0) b.quad(m, [0, 0, -0.55], [w, 0, 0], [0, 0, 0.55], { col: mul(col, 0.6) });
      }
      for (const o of ops) {
        const lit = rng.chance(0.42) ? rng.r(0.35, 1.15) : 0;
        glass(b, o.x, o.y, -0.11, o.w, o.h, lit, rng.pick(LIT));
        if (!lo) {
          const n = style === 2 ? 4 : 2;
          for (let k = 0; k <= n; k++)
            b.box('steel', o.x + (o.w * k) / n, o.y + o.h / 2, -0.07, 0.045, o.h, 0.05, { faces: 'ZxX', tess: 3, col: [0.55, 0.6, 0.58] });
          b.box('steel', o.x + o.w / 2, o.y + o.h * 0.66, -0.07, o.w, 0.045, 0.05, { faces: 'ZyY', tess: 3, col: [0.55, 0.6, 0.58] });
          b.box('render', o.x + o.w / 2, o.y - 0.06, 0.06, o.w + 0.2, 0.1, 0.2, { col: mul(col, 0.8), faces: 'ZYyxX', tess: 2 });
          if (rng.chance(0.34) && style !== 2) {
            for (let k = 0; k <= 7; k++)
              b.tube(
                'steel',
                [
                  [o.x - 0.05 + ((o.w + 0.1) * k) / 7, o.y - 0.1, 0.26],
                  [o.x - 0.05 + ((o.w + 0.1) * k) / 7, o.y + o.h + 0.1, 0.26],
                ],
                0.009,
                3,
                { col: [0.4, 0.4, 0.4] },
              );
            for (const yy of [0, 0.5, 1])
              b.tube(
                'steel',
                [
                  [o.x - 0.05, o.y - 0.1 + (o.h + 0.2) * yy, 0.02],
                  [o.x - 0.05, o.y - 0.1 + (o.h + 0.2) * yy, 0.26],
                  [o.x + o.w + 0.05, o.y - 0.1 + (o.h + 0.2) * yy, 0.26],
                  [o.x + o.w + 0.05, o.y - 0.1 + (o.h + 0.2) * yy, 0.02],
                ],
                0.012,
                3,
                { col: [0.4, 0.4, 0.4] },
              );
          }
          if (rng.chance(0.6)) ac(b, o.x + (rng.chance(0.5) ? -0.02 : o.w - 0.62), o.y - 0.62, 0.02, rng);
        } else if (rng.chance(0.4)) b.box('steel', o.x + 0.3, o.y - 0.35, 0.22, 0.7, 0.5, 0.42, { col: [0.75, 0.75, 0.72], tess: 9 });
      }
    });
    b.box('render', w / 2, y, pr ? 0.6 : 0.05, w, 0.16, 0.14, { col: mul(col, 0.72), faces: 'ZyY', tess: 1.6 });
  }
  for (const x of [0.16, w - 0.2, w * rng.r(0.4, 0.6)])
    b.tube(
      'steel',
      [
        [x, gh, 0.1],
        [x, gh + 2, 0.1],
        [x, H * 0.6, 0.1],
        [x, H, 0.1],
      ],
      rng.r(0.035, 0.07),
      5,
      { col: [0.5, 0.5, 0.46] },
    );
  if (rng.chance(0.7)) {
    const x = rng.r(1, w - 1),
      y = gh + fh * rng.i(1, 3);
    for (const t of [0, 0.5])
      b.tube(
        'timber',
        [
          [x, y + 0.8 + t * 0.1, 0.1],
          [x + 0.3 + t, y + 1.0, 1.7],
        ],
        0.014,
        4,
        { col: [2, 1.8, 1.3] },
      );
    for (let i = 0; i < 4; i++)
      b.quad('cloth', [x + 0.15 + i * 0.06, y + 0.2, 0.5 + i * 0.3], [0.05, 0, 0.26], [0, 0.66, 0], {
        col: rng.pick([
          [0.8, 0.8, 0.8],
          [0.3, 0.45, 0.6],
          [0.7, 0.3, 0.3],
        ] as RGB[]),
        tess: 0.4,
      });
  }
  // body and roof clutter
  b.quad(m, [0, 0, -9], [0, 0, 9], [0, H, 0], { col, tess: 3 });
  b.quad(m, [w, 0, 0], [0, 0, -9], [0, H, 0], { col, tess: 3 });
  b.quad('render', [0, H, 0], [w, 0, 0], [0, 0, -9], { tess: 4 });
  b.box('render', w / 2, H + 0.45, -0.1, w, 0.9, 0.2, { col: mul(col, 0.8), tess: 2 });
  b.box('render', w * 0.3, H + 1.4, -3, 3, 2.8, 3, { col: mul(col, 0.8), tess: 3 });
  b.lathe(
    'steel',
    w * 0.75,
    H,
    -2.4,
    [
      [0.9, 0],
      [0.9, 1.8],
      [0.001, 2],
    ],
    10,
  );
  b.solid(w / 2, -4.5, w, 9.1 + (shop.open ? -5.4 : 0));
  if (shop.open) b.solid(w / 2, -0.9, w - 1, 0.9);
}
function ac(b: Builder, x: number, y: number, z: number, rng: Rng) {
  const k = rng.r(0.75, 1.05);
  b.box('steel', x + 0.32, y + 0.22, z + 0.24, 0.64, 0.46, 0.46, { col: [k, k, k * 0.96], tess: 9, faces: 'ZxXYy' });
  b.lathe(
    'steel',
    x + 0.24,
    y + 0.22,
    z + 0.475,
    [
      [0.001, 0],
      [0.17, 0.001],
    ],
    12,
    { col: [0.12, 0.12, 0.12] },
  );
  for (let i = 0; i < 4; i++)
    b.box('steel', x + 0.24, y + 0.08 + i * 0.09, z + 0.48, 0.36, 0.012, 0.012, { col: [k, k, k], tess: 9, faces: 'ZY' });
  for (const s of [0.08, 0.56]) b.box('steel', x + s, y - 0.04, z + 0.24, 0.04, 0.05, 0.5, { tess: 9, col: [0.3, 0.2, 0.15] });
}
/** neon sign hung over the street from the facade: panel faces along the street */
function hang(b: Builder, side: 1 | -1, id: string, z: number, y: number, h: number, out: number, k = 1) {
  const { s, ar } = signUV(id),
    w = h * ar,
    fx = 6.1 * side,
    cx = fx - side * (out + w / 2);
  b.box('dark', cx, y, z, w + 0.08, h + 0.08, 0.15, { col: [0.4, 0.4, 0.42], tess: 3 });
  for (const t of [0, 1]) {
    b.at(cx, 0, z + (t ? -0.085 : 0.085), t ? Math.PI : 0, () => sign(b, id, 0, y, 0, w, { bake: 0, k }));
  }
  for (const yy of [h * 0.32, -h * 0.32])
    b.tube(
      'steel',
      [
        [fx, y + yy, z],
        [cx + (side * w) / 2, y + yy, z],
      ],
      0.035,
      5,
      { col: [0.4, 0.35, 0.3] },
    );
  b.cable('steel', [fx, y + h * 0.5 + 1.4, z], [cx, y + h / 2, z], 0, 0.01, 2);
  b.cable('steel', [fx, y + h * 0.5 + 1, z - 0.9], [cx - side * w * 0.3, y + h / 2, z], 0, 0.01, 2);
  const c = s.glow!;
  const n = h > 3.4 ? 2 : 1;
  for (let i = 0; i < n; i++)
    for (const e of [1, -1])
      b.lamp({
        p: [cx, y + (n > 1 ? (i - 0.5) * h * 0.5 : 0), z + e * 0.75],
        c,
        i: (6.4 * k * Math.min(2.2, w * h * 0.3)) / n,
        r: 0.45,
        halo: i || e < 0 ? 0 : h * 0.62,
      });
}
export function taxi(b: Builder, body: RGB, roof: RGB, head: boolean, sig = true) {
  // front toward +z, right-hand drive
  const R = (z: number, w: number, y0: number, y1: number, pw = 6) => ring(0, (y0 + y1) / 2, z, w, (y1 - y0) / 2, 20, pw);
  const c = { col: body };
  b.loft(
    'carpaint',
    [
      R(-2.34, 0.7, 0.42, 0.74, 4),
      R(-2.3, 0.8, 0.34, 0.9),
      R(-2.1, 0.84, 0.28, 0.97),
      R(-1.2, 0.85, 0.26, 0.99),
      R(0, 0.855, 0.25, 0.97),
      R(1.0, 0.85, 0.26, 0.95),
      R(1.9, 0.83, 0.28, 0.9),
      R(2.22, 0.79, 0.32, 0.82),
      R(2.3, 0.7, 0.38, 0.72, 4),
    ],
    { ...c, caps: true },
  );
  b.loft(
    'window',
    [
      R(-1.62, 0.64, 0.92, 0.96, 5),
      R(-1.18, 0.67, 0.92, 1.38, 5),
      R(-0.9, 0.69, 0.92, 1.41, 5),
      R(0.45, 0.69, 0.92, 1.41, 5),
      R(0.72, 0.67, 0.92, 1.36, 5),
      R(1.22, 0.64, 0.92, 0.95, 5),
    ],
    { col: [0.5, 0.7, 0.8], a: 0 },
  );
  b.loft(
    'carpaint',
    [R(-1.22, 0.6, 1.34, 1.38, 4), R(-1.0, 0.68, 1.33, 1.45, 4), R(0.3, 0.69, 1.33, 1.46, 4), R(0.62, 0.66, 1.33, 1.4, 4)],
    { col: roof, caps: true },
  );
  for (const s of [-1, 1]) {
    b.tube(
      'carpaint',
      [
        [s * 0.67, 0.95, -1.6],
        [s * 0.66, 1.36, -1.12],
      ],
      0.035,
      6,
      c,
    );
    b.tube(
      'carpaint',
      [
        [s * 0.7, 0.95, -0.28],
        [s * 0.685, 1.38, -0.25],
      ],
      0.035,
      6,
      c,
    );
    b.tube(
      'carpaint',
      [
        [s * 0.67, 0.95, 1.2],
        [s * 0.66, 1.36, 0.66],
      ],
      0.032,
      6,
      c,
    );
    b.box('steel', s * 0.862, 0.62, 0, 0.012, 0.05, 3.9, { tess: 2, col: [0.8, 0.8, 0.8] });
    b.box('carpaint', s * 0.82, 0.99, 0.92, 0.16, 0.12, 0.1, c);
    for (const z of [-0.75, 0.35]) b.box('steel', s * 0.86, 0.86, z - 0.3, 0.015, 0.03, 0.16, { col: [0.8, 0.8, 0.8], tess: 9 });
    wheel(b, s * 0.74, 0.31, 1.42, 0.31, 0.19);
    wheel(b, s * 0.74, 0.31, -1.42, 0.31, 0.19);
  }
  b.box('steel', 0, 0.4, 2.28, 1.62, 0.16, 0.12, { col: [0.7, 0.7, 0.7] });
  b.box('steel', 0, 0.42, -2.33, 1.62, 0.16, 0.12, { col: [0.7, 0.7, 0.7] });
  b.box('dark', 0, 0.64, 2.285, 0.84, 0.15, 0.05);
  for (const s of [-1, 1]) {
    b.box('bulb', s * 0.6, 0.66, 2.285, 0.3, 0.15, 0.05, { col: head ? [7, 6.4, 5] : [0.4, 0.4, 0.4], tess: 9 });
    b.box('bulb', s * 0.62, 0.72, -2.325, 0.3, 0.15, 0.04, { col: head ? [5, 0.14, 0.08] : [3, 0.1, 0.06], tess: 9 });
    b.box('bulb', s * 0.62, 0.6, -2.33, 0.3, 0.06, 0.03, { col: [2.2, 1.0, 0.1], tess: 9 });
    if (head) {
      b.lamp({ p: [s * 0.6, 0.66, 2.55], c: [1, 0.92, 0.74], i: 7, r: 0.1, halo: 1.2, bake: false });
      b.lamp({ p: [s * 0.6, 0.6, 5], c: [1, 0.92, 0.74], i: 4, r: 0.3, halo: 0 });
    }
    b.lamp({ p: [s * 0.62, 0.7, -2.5], c: [1, 0.07, 0.04], i: 5, r: 0.1, halo: 0.55, bake: false });
    b.lamp({ p: [s * 0.4, 0.45, -3.5], c: [1, 0.07, 0.04], i: 1.4, r: 0.2, halo: 0 });
  }
  if (sig) {
    b.box('plastic', 0, 1.56, -0.2, 0.56, 0.17, 0.14, { col: [0.95, 0.9, 0.7] });
    sign(b, 'taxi', 0, 1.56, -0.125, 0.54, { lit: 2.6, h: 0.165 });
    b.at(0, 0, -0.275, Math.PI, () => sign(b, 'taxi', 0, 1.56, 0, 0.54, { lit: 2.6, h: 0.165 }));
    b.lamp({ p: [0, 1.75, -0.2], c: [1, 0.85, 0.5], i: 0.5, r: 0.1, halo: 0.6 });
  }
  b.solid(0, 0, 1.75, 4.7);
}
function minibus(b: Builder) {
  // public light bus silhouette, front toward +z
  const c: RGB = [0.88, 0.84, 0.66];
  const R = (z: number, w: number, y0: number, y1: number) => ring(0, (y0 + y1) / 2, z, w, (y1 - y0) / 2, 24, 8);
  b.loft(
    'carpaint',
    [
      R(-3.4, 0.92, 0.5, 2.3),
      R(-3.3, 1.0, 0.35, 2.5),
      R(0, 1.02, 0.32, 2.55),
      R(2.6, 1.02, 0.32, 2.55),
      R(3.2, 0.99, 0.34, 2.42),
      R(3.38, 0.92, 0.4, 1.6),
    ],
    { col: c, caps: true },
  );
  b.loft('carpaint', [R(-3.36, 0.96, 2.3, 2.52), R(-3.2, 1.025, 2.28, 2.62), R(2.7, 1.025, 2.28, 2.62), R(3.22, 0.95, 2.28, 2.5)], {
    col: [0.72, 0.05, 0.04],
    caps: true,
  });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++)
      b.at(s * 1.035, 0, 0, (s * Math.PI) / 2, () => glass(b, -2.9 + i * 1.12, 1.3, 0, 1.0, 0.85, 0.5, [0.8, 1, 0.92]));
    wheel(b, s * 0.86, 0.4, 2.0, 0.4, 0.22);
    wheel(b, s * 0.86, 0.4, -2.0, 0.4, 0.22);
    b.box('bulb', s * 0.72, 0.78, 3.42, 0.26, 0.2, 0.06, { col: [7, 6.4, 5], tess: 9 });
    b.lamp({ p: [s * 0.72, 0.8, 3.7], c: [1, 0.92, 0.74], i: 8, r: 0.1, halo: 1.5, bake: false });
    b.lamp({ p: [s * 0.72, 0.7, 6.2], c: [1, 0.92, 0.74], i: 4.5, r: 0.3, halo: 0 });
  }
  b.quad('window', [-0.86, 1.4, 3.445], [1.72, 0, 0], [0, 0.88, -0.19], { a: 0.3, col: [0.8, 1, 0.9], uv: [0, 0, 1.7, 0.9] });
  b.box('bulb', 0, 2.42, 3.24, 1.0, 0.2, 0.06, { col: [5, 0.5, 0.2], tess: 9 });
  b.box('steel', 0, 0.48, 3.42, 1.9, 0.2, 0.1, { col: [0.3, 0.3, 0.3] });
  b.solid(0, 0, 2.1, 7);
}
function stall(b: Builder, w: number, seed: number) {
  // front toward +z
  const rng = new Rng(seed),
    d = 1.7;
  const T: RGB[] = rng.pick([
    [
      [0.62, 0.06, 0.05],
      [0.84, 0.82, 0.76],
    ],
    [
      [0.08, 0.2, 0.5],
      [0.84, 0.82, 0.76],
    ],
    [
      [0.05, 0.34, 0.2],
      [0.84, 0.8, 0.6],
    ],
  ] as RGB[][]);
  for (const [x, z] of [
    [0, 0],
    [w, 0],
    [0, -d],
    [w, -d],
  ])
    b.tube(
      'steel',
      [
        [x, 0.1, z],
        [x, 2.45, z],
      ],
      0.022,
      5,
    );
  const n = Math.round(w / 0.3);
  for (let i = 0; i < n; i++) {
    const x = -0.15 + ((w + 0.3) * i) / n,
      k = (w + 0.3) / n;
    b.quad('tarp', [x, 2.36, 0.45], [k, 0, 0], [0, 0.34, -1.3], { col: T[i % 2], tess: 0.5 });
    b.quad('tarp', [x, 2.7, -0.85], [k, 0, 0], [0, -0.26, -1.1], { col: T[i % 2], tess: 0.5 });
    b.quad('tarp', [x, 2.16, 0.45], [k, 0, 0], [0, 0.2, 0], { col: mul(T[i % 2], 0.9), tess: 1 });
  }
  b.box('timber', w / 2, 0.86, -d / 2 + 0.1, w, 0.06, d * 0.8, { col: [1.8, 1.4, 1] });
  b.quad('tarp', [0, 0.12, 0.05 - 0.0], [w, 0, 0], [0, 0.72, 0], { col: mul(T[0], 0.7), tess: 0.4 });
  const gc: RGB[] = [
    [0.52, 0.12, 0.07],
    [0.62, 0.4, 0.08],
    [0.14, 0.3, 0.15],
    [0.09, 0.18, 0.36],
    [0.62, 0.58, 0.5],
    [0.42, 0.13, 0.26],
    [0.08, 0.28, 0.3],
    [0.26, 0.18, 0.1],
  ];
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < w / 0.21; i++) {
      const h = rng.r(0.05, 0.2);
      b.box('plastic', 0.12 + i * 0.21, 0.9 + h / 2 + j * 0.05, -0.12 - j * 0.3, 0.17, h, 0.22, {
        col: mul(rng.pick(gc), rng.r(0.5, 1.1)),
        tess: 9,
        faces: 'ZYxX',
      });
    }
  for (let i = 0; i < w / 0.28; i++)
    if (rng.chance(0.8))
      b.quad('cloth', [0.1 + i * 0.28, 1.55 - rng.r(0, 0.3), -d + 0.06], [0.24, 0, 0], [0, 0.72, 0], { col: rng.pick(gc), tess: 0.4 });
  b.cable('steel', [0, 2.3, 0], [w, 2.3, 0], 0.1, 0.008, 8);
  for (let i = 0; i < Math.round(w / 0.75); i++) {
    const x = 0.35 + i * 0.75;
    b.lathe(
      'bulb',
      x,
      2.07,
      -0.02,
      [
        [0.001, -0.06],
        [0.05, -0.02],
        [0.045, 0.04],
        [0.02, 0.08],
      ],
      8,
      { col: [9, 5.4, 2.2] },
    );
    b.lamp({ p: [x, 2.05, -0.02], c: [1, 0.6, 0.24], i: 1.5, r: 0.06, halo: 0.7 });
  }
  b.solid(w / 2, -d / 2, w, d);
}
export function buildHongKong(): World {
  const b = new Builder(),
    rng = new Rng(917);
  b.quad('asphalt', [-3.6, 0, 34], [7.2, 0, 0], [0, 0, -112], { tess: 0.5 });
  for (const s of [-1, 1] as const) {
    b.quad('pave', s < 0 ? [-6.3, 0.13, 34] : [3.6, 0.13, 34], [2.7, 0, 0], [0, 0, -112], { tess: 0.5 });
    b.box('kerb', s * 3.66, 0.065, -22, 0.16, 0.13, 112, { faces: 'xXY', tess: 1 });
  }
  b.quad('asphalt', [-40, 0, -78], [80, 0, 0], [0, 0, -14], { tess: 1.6 });
  // double yellow lines, crossing, stop line, studs
  for (const s of [-1, 1])
    for (const o of [3.42, 3.26])
      b.quad('roadpaint', [s * o - 0.045, 0.004, 33], [0.09, 0, 0], [0, 0, -30.5], { col: [0.8, 0.58, 0.06], tess: 2 });
  for (const s of [-1, 1])
    for (const o of [3.42, 3.26])
      b.quad('roadpaint', [s * o - 0.045, 0.004, -1.6], [0.09, 0, 0], [0, 0, -76], { col: [0.8, 0.58, 0.06], tess: 2 });
  for (let x = -3.1; x < 3.3; x += 1.0) {
    b.quad('roadpaint', [x - 0.24, 0.005, 2.3], [0.5, 0, 0], [0, 0, -3.4], { col: [0.78, 0.78, 0.74], tess: 0.8 });
  }
  b.quad('roadpaint', [-3.2, 0.005, 4.6], [3.1, 0, 0], [0, 0, -0.3], { col: [0.78, 0.78, 0.74] });
  for (let z = -4; z > -76; z -= 4.2) b.quad('roadpaint', [-0.06, 0.004, z], [0.12, 0, 0], [0, 0, -2], { col: [0.78, 0.78, 0.74] });
  {
    const { uv } = signUV('look');
    b.quad('decal', [-3.3, 0.007, 0.35 - 0.95], [0, 0, 1.9], [1.16, 0, 0], { uv, tess: 9 });
  }
  for (const [x, z] of [
    [-2.2, 9],
    [1.9, -9.6],
  ])
    b.lathe(
      'steel',
      x,
      0.003,
      z,
      [
        [0.36, 0],
        [0.001, 0.004],
      ],
      24,
      { col: [0.35, 0.35, 0.35] },
    );
  // buildings. west row faces +x, east row faces -x
  const SG = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'];
  const W: [number, number, boolean, number][] = [
    [8.2, 8, true, 0],
    [6.6, 10, false, 6],
    [9.0, 9, true, 5],
    [7.2, 11, true, 2],
    [8.4, 8, false, 3],
    [7.4, 10, true, 7],
    [9.2, 9, false, 4],
    [8, 11, true, 1],
    [9, 9, true, 0],
    [8.6, 10, false, 6],
    [9, 9, true, 5],
    [8.6, 10, true, 2],
  ];
  const E: [number, number, boolean, number][] = [
    [7.6, 9, false, 4],
    [8.8, 8, true, 7],
    [7.0, 11, true, 1],
    [8.6, 9, false, 6],
    [7.8, 10, true, 0],
    [9.2, 8, true, 5],
    [7, 11, false, 3],
    [8.8, 9, true, 4],
    [8.6, 10, true, 7],
    [9, 8, false, 1],
    [8.6, 11, true, 0],
    [8.8, 9, true, 6],
  ];
  let z = 32;
  W.forEach(([w, f, o, s], i) => {
    if (z < -74) return;
    b.at(-6.2, 0, z, Math.PI / 2, () => tower(b, w, f, 300 + i * 7, { sign: SG[s], open: o }));
    z -= w;
  });
  z = 32;
  E.forEach(([w, f, o, s], i) => {
    if (z < -74) return;
    b.at(6.2, 0, z - w, -Math.PI / 2, () => tower(b, w, f, 500 + i * 11, { sign: SG[s], open: o }));
    z -= w;
  });
  // closing block across the junction and behind the start
  {
    let x = -30;
    let i = 0;
    while (x < 30) {
      const w = 8 + (i % 3),
        xx = x;
      b.at(xx, 0, -92, 0, () => tower(b, w, 8 + ((i * 5) % 4), 700 + i, { sign: SG[(i * 3) % 8], open: i % 2 === 0 }));
      x += w;
      i++;
    }
  }
  b.at(8.5, 0, 38, Math.PI, () => {
    tower(b, 8.4, 9, 811, { sign: 'f6', open: true });
  });
  b.at(0.2, 0, 38, Math.PI, () => tower(b, 8.4, 8, 813, { sign: 'f3', open: false }));
  // neon
  hang(b, -1, 'n_mj', 14.2, 8.4, 5.4, 0.7, 1.15);
  hang(b, 1, 'n_cha', 11.4, 7.6, 5.6, 0.6, 1.1);
  hang(b, -1, 'n_ice', 6.4, 5.9, 1.7, 0.4);
  hang(b, 1, 'n_pawn', -5.4, 7.6, 3.9, 0.5, 1.25);
  hang(b, -1, 'n_sea', -4.6, 9.4, 6.2, 0.8, 1.1);
  hang(b, 1, 'n_med', 2.6, 5.7, 1.8, 0.4);
  hang(b, -1, 'n_tea', -11.6, 6.5, 3.4, 0.5);
  hang(b, 1, 'n_hotel', -14.2, 9.6, 5.2, 0.6, 1.1);
  hang(b, -1, 'n_gold', -18.4, 7.0, 2.7, 0.5);
  hang(b, 1, 'n_bbq', -20.6, 5.9, 1.9, 0.5);
  hang(b, -1, 'n_club', -27.5, 9.0, 5.6, 0.7, 1.1);
  hang(b, 1, 'n_watch', -30.2, 8.4, 4.6, 0.5);
  hang(b, -1, 'n_24', -35.4, 5.8, 1.1, 0.4);
  hang(b, 1, 'n_cha', -41, 10, 5.4, 0.6);
  hang(b, -1, 'n_mj', -46.5, 8.4, 5.2, 0.7);
  hang(b, 1, 'n_pawn', -53.5, 8.6, 4, 0.5);
  hang(b, -1, 'n_med', -57, 6.4, 2, 0.5);
  hang(b, 1, 'n_club', -64, 9, 5.4, 0.6);
  hang(b, -1, 'n_gold', -67, 8, 3, 0.5);
  hang(b, 1, 'n_tea', 21.8, 7, 3.4, 0.5);
  hang(b, -1, 'n_hotel', 23.6, 8.8, 4.8, 0.6);
  b.at(-6, 0, -91.7, 0, () => sign(b, 'n_sea', 3.2, 13, 0, 2.6, { bake: 1 }));
  b.at(1.2, 0, -91.7, 0, () => sign(b, 'n_gold', 2, 9.4, 0, 5, { bake: 1 }));
  for (const x of [-3, 3]) b.lamp({ p: [x, 11, -90], c: [1, 0.6, 0.4], i: 20, r: 0.6, halo: 5 });
  // vehicles. traffic keeps left: northbound (away from us) on the west side
  b.at(-1.85, 0, 7.6, Math.PI, () => {
    taxi(b, [0.7, 0.025, 0.02], [0.62, 0.64, 0.66], true);
    b.at(0, 0.56, -2.37, Math.PI, () => sign(b, 'plateHK', 0, 0, 0.03, 0.52, { lit: 0.8 }));
  });
  b.at(1.9, 0, -8.6, 0, () => minibus(b));
  b.at(-1.85, 0, -24, Math.PI, () => taxi(b, [0.7, 0.025, 0.02], [0.62, 0.64, 0.66], true));
  b.at(1.95, 0, -33, 0, () => taxi(b, [0.7, 0.025, 0.02], [0.62, 0.64, 0.66], true));
  // market stalls on the east side beyond the crossing, and by the start
  for (const [zz, w, s] of [
    [-13.2, 3.2, 1],
    [-17.0, 2.8, 2],
    [-20.8, 3.2, 3],
    [-24.6, 2.8, 4],
    [-42, 3.2, 6],
    [-46, 3, 7],
  ] as const)
    b.at(4.1, 0.03, zz - w, -Math.PI / 2, () => stall(b, w, s));
  for (const [zz, w, s] of [
    [24.6, 3, 11],
    [20.6, 3, 12],
  ] as const)
    b.at(4.2, 0.03, zz - w, -Math.PI / 2, () => stall(b, w, s));
  b.at(-4.3, 0.03, 19.5, Math.PI / 2, () => stall(b, 3, 14));
  b.at(-4.3, 0.03, -30, Math.PI / 2, () => stall(b, 3.2, 15));
  // crossing signals with the audible units, street name plate
  for (const [x, zz, s] of [
    [-3.95, 2.9, 1],
    [3.95, -1.7, -1],
  ] as const) {
    b.tube(
      'steel',
      [
        [x, 0.13, zz],
        [x, 3.4, zz],
      ],
      0.055,
      8,
      { col: [0.55, 0.55, 0.55] },
    );
    b.box('dark', x, 3.0, zz + 0.14 * s, 0.28, 0.86, 0.24, { col: [0.5, 0.5, 0.5] });
    for (const [k, c] of [
      [0, [9, 0.4, 0.3]],
      [1, [0.25, 0.18, 0.02]],
      [2, [0.03, 0.2, 0.1]],
    ] as [number, RGB][])
      b.lathe2disc(x, 3.27 - k * 0.27, zz + 0.27 * s, 0.095, s, c);
    b.box('dark', x - s * 0.02, 2.2, zz, 0.24, 0.5, 0.26, { col: [0.5, 0.5, 0.5] });
    b.box('bulb', x + (x < 0 ? 0.13 : -0.13), 2.32, zz, 0.02, 0.16, 0.14, { col: [8, 0.3, 0.2], tess: 9 });
    b.box('paint', x + (x < 0 ? 0.1 : -0.1), 1.12, zz, 0.14, 0.3, 0.2, { col: [0.85, 0.55, 0.03] });
    b.at(x + (x < 0 ? 0.175 : -0.175), 1.12, zz, x < 0 ? Math.PI / 2 : -Math.PI / 2, () => sign(b, 'yellowbox', 0, 0, 0, 0.19));
    b.lamp({ p: [x, 3.25, zz + 0.5 * s], c: [1, 0.06, 0.03], i: 2.2, r: 0.1, halo: 0.8 });
    b.solid(x, zz, 0.25, 0.25);
  }
  b.at(-4.35, 0, 5.4, 0.32, () => {
    for (const s of [-0.36, 0.36])
      b.tube(
        'steel',
        [
          [s, 0.13, -0.02],
          [s, 2.75, -0.02],
        ],
        0.03,
        6,
        { col: [0.5, 0.5, 0.5] },
      );
    b.box('steel', 0, 2.44, -0.005, 0.8, 0.62, 0.03, { col: [0.7, 0.7, 0.7] });
    sign(b, 'temple', 0, 2.44, 0.014, 0.76, { lit: 0.35 });
    b.solid(0, 0, 0.8, 0.2);
  });
  // street lamps, wires, awkward cabling, bins, crates
  for (const [x, zz] of [
    [-3.95, 17],
    [3.95, 8],
    [-3.95, -14.5],
    [3.95, -29],
    [-3.95, -40],
    [3.95, -58],
  ]) {
    const s = Math.sign(-x);
    b.tube(
      'steel',
      [
        [x, 0.13, zz],
        [x, 6.6, zz],
        [x + s * 0.5, 7.3, zz],
        [x + s * 1.7, 7.45, zz],
      ],
      0.06,
      7,
      { col: [0.45, 0.45, 0.45] },
    );
    b.box('steel', x + s * 1.9, 7.42, zz, 0.7, 0.1, 0.26, { col: [0.4, 0.4, 0.4] });
    b.box('bulb', x + s * 1.9, 7.36, zz, 0.56, 0.03, 0.2, { col: [8, 5.8, 3.4], tess: 9 });
    b.lamp({ p: [x + s * 1.9, 7.2, zz], c: [1, 0.78, 0.5], i: 13, r: 0.2, halo: 1.3 });
    b.solid(x, zz, 0.25, 0.25);
  }
  for (let i = 0; i < 22; i++) {
    const zz = 28 - i * 4.4 + rng.r(-1, 1),
      y = rng.r(6.5, 14);
    b.cable('steel', [-6.2, y, zz], [6.2, y + rng.r(-1.5, 1.5), zz + rng.r(-3, 3)], rng.r(0.3, 0.9), 0.013, 12, {
      col: [0.15, 0.15, 0.15],
    });
  }
  for (const [x, zz, r] of [
    [-5.4, 11.4, 0.2],
    [5.3, 15.5, 0.8],
    [-5.5, -7.5, 0.1],
    [5.5, -8.4, 1.1],
    [-5.2, -21, 0.5],
  ])
    b.at(x, 0.13, zz, r, () => {
      b.box('plastic', 0, 0.2, 0, 0.5, 0.38, 0.36, { col: [0.1, 0.3, 0.52] });
      b.box('plastic', 0.05, 0.58, 0.02, 0.5, 0.36, 0.36, { col: [0.6, 0.16, 0.1] });
      b.box('timber', 0.6, 0.16, 0.1, 0.5, 0.3, 0.4, { col: [2, 1.6, 1.2] });
      b.solid(0.2, 0, 1.1, 0.6);
    });
  for (const [x, zz] of [
    [-5.5, 1.2],
    [5.6, 5.2],
  ]) {
    b.lathe(
      'paint',
      x,
      0.13,
      zz,
      [
        [0.24, 0],
        [0.26, 0.8],
        [0.28, 0.82],
        [0.2, 0.98],
        [0.001, 1.0],
      ],
      12,
      { col: [0.75, 0.3, 0.06] },
    );
    b.solid(x, zz, 0.5, 0.5);
  }
  return {
    id: 'hongkong',
    b,
    spawn: { p: [-0.2, 0, 27], yaw: 0.02, pitch: 0.05 },
    bounds: [-6.0, -74, 6.0, 33],
    sky: 'city',
    amb: { up: [0.014, 0.016, 0.03], hor: [0.05, 0.032, 0.036], down: [0.02, 0.015, 0.015] },
    fog: { c: [0.105, 0.058, 0.075], d: 0.0105, h: 0.012, sun: 0 },
    exposure: 1.0,
    key: 0.115,
    rain: 1,
    snow: 0,
    reflect: 0,
    grade: { lift: [0.0, 0.006, 0.014], gain: [1.02, 0.99, 1.05], sat: 1.14, con: 1.1, bloom: 0.24 },
    step: 'wet',
    probe: [0, 3.2, -2],
    steam: [
      [3.6, 0.2, -14.2],
      [-2.2, 0.05, 9],
      [1.9, 0.05, -9.6],
      [-4.4, 0.8, 18],
    ],
    evidence: [
      { id: 'temple', p: [-4.35, 2.44, 5.4], r: 0.5, cam: [-3.7, 1.85, 7.3], needs: 'language' },
      { id: 'taxi', p: [-1.85, 0.56, 10.0], r: 0.8, cam: [-1.5, 1.05, 12.3], needs: 'colour' },
      { id: 'look', p: [-2.6, 0.02, 0.35], r: 0.95, cam: [-4.6, 1.8, 0.4], needs: 'language' },
      { id: 'pawn', p: [3.6, 7.6, -5.4], r: 1.9, cam: [0.6, 2.2, 2.2], needs: 'distance' },
      { id: 'mahjong', p: [-4.5, 8.4, 14.2], r: 2.2, cam: [-1.2, 2, 21.5], needs: 'language' },
      { id: 'ticks', p: [-3.95, 1.12, 2.9], r: 0.4, cam: [-3.0, 1.45, 4.0], needs: 'sound' },
      { id: 'tea', p: [-5.1, 6.5, -11.6], r: 1.6, cam: [-2, 2, -5], needs: 'language' },
    ],
    anchors: [
      { band: 'form', p: [1.4, 1.5, 18.2] },
      { band: 'colour', p: [-4.7, 1.5, 9.2] },
      { band: 'language', p: [4.6, 1.6, 1.2] },
      { band: 'distance', p: [-1.2, 1.4, -5.8] },
      { band: 'sound', p: [3.2, 1.6, -11.2] },
    ],
    sounds: [
      { id: 'rain', p: [0, 6, 0], gain: 0.85, ref: 60, loop: true },
      { id: 'ticks', p: [-3.95, 1.2, 2.9], gain: 1.0, ref: 2.6, loop: true, band: 'sound' },
      { id: 'neonhum', p: [-4.5, 7, 14], gain: 0.5, ref: 3, loop: true },
      { id: 'neonhum', p: [3.6, 7, -5.4], gain: 0.5, ref: 3, loop: true },
      { id: 'sizzle', p: [4.6, 1.2, -14], gain: 0.6, ref: 2.4, loop: true },
      { id: 'engine', p: [-1.85, 0.5, 7], gain: 0.45, ref: 2.4, loop: true },
      { id: 'engine', p: [1.9, 0.5, -8], gain: 0.5, ref: 2.8, loop: true },
      { id: 'drip', p: [-5, 2.5, 12], gain: 0.6, ref: 2, loop: true },
      { id: 'thunder', p: [0, 40, -80], gain: 0.8, ref: 90, every: [28, 60] },
      { id: 'cityhum', p: [0, 10, -60], gain: 0.6, ref: 60, loop: true },
    ],
    reveal: { from: [0, 1.9, 22], to: [0, 30, 20], look: [0, 8, -40] },
  };
}

import { Builder, Rng, type RGB, type V3 } from '../engine/builder.ts';
import { ring, mul, type World } from './kit.ts';
const CY: RGB = [0.12, 0.72, 1],
  WARM: RGB = [1, 0.6, 0.28];
const monitor = (b: Builder, x: number, y: number, z: number, w: number, h: number, ty: number, sd: number, k = 1.5, tilt = 0) => {
  b.at(x, y, z, 0, () => {
    b.box('dark', 0, h / 2, -0.03, w + 0.05, h + 0.05, 0.05, { col: [1.2, 1.2, 1.3] });
    b.quad('screen', [-w / 2, 0, 0.002], [w, 0, 0], [0, h, tilt], { col: [ty, sd, k], uv: [0, 0, 1, 1], tess: 9 });
  });
};
function workstation(b: Builder, rng: Rng, n: number) {
  // desk facing the operator at +z
  const w = 2.3;
  b.box('desk', 0, 0.74, 0, w, 0.05, 0.85, { tess: 0.5 });
  b.box('dark', 0, 0.7, 0.4, w, 0.03, 0.05);
  for (const s of [-1, 1]) {
    b.box('dark', s * (w / 2 - 0.04), 0.36, 0, 0.05, 0.72, 0.75);
  }
  b.box('dark', 0, 0.45, -0.36, w - 0.1, 0.5, 0.03);
  b.box('bulb', 0, 0.705, -0.4, w - 0.2, 0.012, 0.012, { col: mul(CY, 2.2), tess: 9 });
  b.lamp({ p: [0, 0.6, -0.55], c: CY, i: 0.28, r: 0.3, halo: 0 });
  for (const [i, x] of (n === 3 ? [-0.76, 0, 0.76] : [-0.42, 0.42]).entries()) {
    b.at(x, 0.92, -0.2 + Math.abs(x) * 0.16, -x * 0.42, () => {
      monitor(b, 0, 0, 0, 0.72, 0.42, rng.i(0, 4), rng.next(), 1.35);
      b.box('dark', 0, -0.08, -0.05, 0.05, 0.2, 0.04);
      b.lathe(
        'dark',
        0,
        -0.155,
        -0.03,
        [
          [0.12, 0],
          [0.12, 0.012],
          [0.001, 0.013],
        ],
        14,
      );
    });
    if (i === 0) b.lamp({ p: [x, 1.15, 0.25], c: [0.25, 0.72, 1], i: 0.55, r: 0.25, halo: 0 });
  }
  b.box('plastic', -0.1, 0.775, 0.22, 0.46, 0.018, 0.15, { col: [0.06, 0.06, 0.07] });
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 13; i++)
      b.box('plastic', -0.31 + i * 0.034, 0.788, 0.165 + r * 0.034, 0.028, 0.009, 0.028, {
        col: [0.12, 0.12, 0.13],
        tess: 9,
        faces: 'ZYxX',
      });
  b.loft('plastic', [ring(0.24, 0.785, 0.17, 0.025, 0.012), ring(0.24, 0.788, 0.22, 0.032, 0.016), ring(0.24, 0.784, 0.275, 0.024, 0.01)], {
    caps: true,
    col: [0.08, 0.08, 0.09],
  });
  b.lathe(
    'plastic',
    rng.r(0.6, 0.9),
    0.766,
    0.15,
    [
      [0.036, 0],
      [0.04, 0.09],
      [0.036, 0.092],
      [0.034, 0.01],
      [0.001, 0.012],
    ],
    12,
    {
      col: rng.pick([
        [0.7, 0.68, 0.62],
        [0.12, 0.22, 0.3],
        [0.45, 0.1, 0.08],
      ] as RGB[]),
    },
  );
  for (let i = 0; i < 3; i++)
    b.at(-0.85 + rng.r(-0.1, 0.15), 0.767 + i * 0.003, 0.12 + rng.r(-0.06, 0.06), rng.r(-0.5, 0.5), () =>
      b.quad('paper', [-0.105, 0, 0.148], [0.21, 0, 0], [0, 0, -0.297], { tess: 9 }),
    );
  b.at(rng.r(-0.3, 0.3), 0, 0.95, Math.PI + rng.r(-0.5, 0.5), () => chair(b));
  b.solid(0, 0.05, w, 1.0);
}
function chair(b: Builder) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.283;
    b.tube(
      'dark',
      [
        [0, 0.1, 0],
        [Math.sin(a) * 0.28, 0.07, Math.cos(a) * 0.28],
      ],
      0.022,
      5,
    );
    b.lathe(
      'rubber',
      Math.sin(a) * 0.28,
      0.0,
      Math.cos(a) * 0.28,
      [
        [0.02, 0],
        [0.032, 0.03],
        [0.02, 0.06],
      ],
      7,
    );
  }
  b.lathe(
    'brushed',
    0,
    0.1,
    0,
    [
      [0.03, 0],
      [0.025, 0.33],
    ],
    8,
  );
  b.loft(
    'leather',
    [
      ring(0, 0.47, -0.24, 0.18, 0.04),
      ring(0, 0.48, -0.12, 0.24, 0.055),
      ring(0, 0.48, 0.12, 0.245, 0.055),
      ring(0, 0.465, 0.25, 0.2, 0.045),
    ],
    { caps: true },
  );
  const bk = (y: number, w: number, z: number): V3[] =>
    ring(0, 0, 0, w, 0.045)
      .map(p => [p[0], y, z + p[1] - Math.pow(p[0], 2) * -0.5] as V3)
      .reverse();
  b.loft('leather', [bk(0.58, 0.17, -0.25), bk(0.7, 0.22, -0.27), bk(0.95, 0.22, -0.31), bk(1.12, 0.17, -0.35)], { caps: true });
  for (const s of [-1, 1]) {
    b.tube(
      'dark',
      [
        [s * 0.22, 0.46, -0.1],
        [s * 0.3, 0.52, -0.08],
        [s * 0.3, 0.66, -0.05],
      ],
      0.016,
      5,
    );
    b.box('leather', s * 0.3, 0.67, 0.02, 0.06, 0.03, 0.25);
  }
}
export function buildHQ(): World {
  const b = new Builder(),
    rng = new Rng(7),
    R = 11.5,
    N = 16,
    Ra = R * Math.cos(Math.PI / N),
    W = 2 * R * Math.sin(Math.PI / N),
    H = 5.4;
  b.quad('hqfloor', [-13, 0, 13], [26, 0, 0], [0, 0, -26], { tess: 0.55 });
  for (let i = 0; i < N; i++) {
    const th = (i / N) * Math.PI * 2,
      a = th > Math.PI ? th - 2 * Math.PI : th;
    const win = Math.abs(a) < 1.3;
    b.at(Math.sin(th) * Ra, 0, -Math.cos(th) * Ra, -th, () => {
      const X = -W / 2;
      if (win) {
        b.box('panel', 0, 0.22, 0.05, W, 0.44, 0.5, {});
        b.box('brushed', 0, 0.455, 0.12, W, 0.03, 0.62, {});
        b.box('bulb', 0, 0.03, 0.315, W * 0.96, 0.02, 0.02, { col: mul(CY, 1.6), tess: 9 });
        b.box('panel', 0, H - 0.45, 0.05, W, 0.9, 0.5, {});
        for (const x of [X, X + W / 3, X + (W * 2) / 3, X + W])
          b.box('dark', x, H / 2, 0.02, x === X || x === X + W ? 0.3 : 0.07, H, x === X || x === X + W ? 0.42 : 0.12, {
            tess: 1,
            col: [1.3, 1.3, 1.4],
          });
        b.box('dark', 0, 3.3, 0.02, W, 0.06, 0.1, { col: [1.3, 1.3, 1.4] });
        if (i % 2 === 0) b.lamp({ p: [0, 0.25, 0.9], c: CY, i: 0.5, r: 0.4, halo: 0 });
      } else {
        b.quad('panel', [X, 0, 0], [W, 0, 0], [0, H, 0], { tess: 0.7 });
        for (let k = 0; k < 3; k++) {
          b.box('panel', X + (W * (k + 0.5)) / 3, 1.05, 0.04, W / 3 - 0.06, 1.9, 0.08, { tess: 0.8, col: [1.15, 1.15, 1.15] });
          b.box('panel', X + (W * (k + 0.5)) / 3, 3.7, 0.04, W / 3 - 0.06, 2.9, 0.08, { tess: 0.8, col: [0.9, 0.9, 0.9] });
        }
        b.box('dark', 0, 2.1, 0.05, W, 0.12, 0.12);
        for (const x of [X + 0.07, X + W - 0.07]) {
          b.box('bulb', x, 2.7, 0.12, 0.025, 4.6, 0.025, { col: mul(CY, 1.8), tess: 9 });
        }
        b.lamp({ p: [X + 0.1, 2.6, 0.5], c: CY, i: 0.55, r: 0.5, halo: 0 });
      }
    });
  }
  // ceiling: concentric rings
  b.quad('dark', [-13, H, -13], [26, 0, 0], [0, 0, 26], { tess: 1.2, col: [0.9, 0.9, 1] });
  for (const [r, c, k, w] of [
    [4.4, [0.75, 0.88, 1], 3.0, 0.16],
    [8.2, [1, 0.8, 0.58], 1.6, 0.1],
  ] as [number, RGB, number, number][]) {
    const n = 56;
    const P = (rr: number, y: number) =>
      Array.from({ length: n }, (_, i) => {
        const t = (-i / n) * 6.2832;
        return [Math.sin(t) * rr, y, Math.cos(t) * rr] as V3;
      });
    b.loft('bulb', [P(r - w, H - 0.22), P(r + w, H - 0.22)], { col: mul(c, k) });
    b.loft('dark', [P(r - w - 0.12, H - 0.02), P(r - w - 0.1, H - 0.24), P(r - w, H - 0.24)], { col: [1.4, 1.4, 1.5] });
    b.loft('dark', [P(r + w, H - 0.24), P(r + w + 0.1, H - 0.24), P(r + w + 0.12, H - 0.02)], { col: [1.4, 1.4, 1.5] });
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * 6.2832;
      b.lamp({ p: [Math.sin(t) * r, H - 0.4, Math.cos(t) * r], c, i: r < 6 ? 0.95 : 0.55, r: 0.25, halo: 0 });
    }
  }
  for (let i = 0; i < 8; i++) {
    const t = ((i + 0.5) / 8) * 6.2832;
    b.at(0, 0, 0, t, () => b.box('dark', 0, H - 0.16, -7.6, 0.3, 0.34, 6.2, { tess: 1, col: [1.3, 1.3, 1.4] }));
  }
  // central plinth
  const ringP = (r: number, y: number, n = 64) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i / n) * 6.2832;
      return [Math.sin(t) * r, y, Math.cos(t) * r] as V3;
    });
  const lat = (p: [number, number][], m: string, c?: RGB) => b.lathe(m, 0, 0, 0, p, 64, c ? { col: c } : {});
  lat(
    [
      [3.1, 0],
      [3.1, 0.16],
      [2.98, 0.19],
      [2.45, 0.19],
    ],
    'panel',
    [1.5, 1.5, 1.6],
  );
  lat(
    [
      [2.45, 0.19],
      [2.45, 0.36],
      [2.34, 0.39],
      [1.72, 0.39],
    ],
    'panel',
    [1.2, 1.2, 1.3],
  );
  lat(
    [
      [1.62, 0.39],
      [1.45, 0.78],
      [1.4, 0.92],
      [1.32, 0.95],
      [0.001, 0.95],
    ],
    'dark',
    [1.6, 1.6, 1.7],
  );
  for (const [r, y, k] of [
    [3.115, 0.08, 3.2],
    [2.465, 0.275, 3.2],
    [1.43, 0.87, 4.5],
  ] as const)
    b.loft('bulb', [ringP(r + 0.006, y - 0.012), ringP(r + 0.006, y + 0.012)], { col: mul(CY, k) });
  b.loft('bulb', [ringP(1.12, 0.962), ringP(1.02, 0.962)], { col: mul(CY, 6) });
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * 6.2832;
    b.lamp({ p: [Math.sin(t) * 3.4, 0.16, Math.cos(t) * 3.4], c: CY, i: 0.22, r: 0.2, halo: 0 });
  }
  b.lamp({ p: [0, 2.35, 0], c: [0.16, 0.62, 1], i: 8.5, r: 1.1, halo: 4.6 });
  for (let i = 0; i < 24; i++) b.at(0, 0, 0, (i / 24) * 6.2832, () => b.box('brushed', 0, 0.6, 1.56, 0.05, 0.36, 0.03, { tess: 9 }));
  // operator desks in two arcs
  for (const [a, n] of [
    [-1.12, 3],
    [-1.62, 2],
    [1.12, 3],
    [0.66, 2],
    [-0.66, 2],
  ] as const)
    b.at(Math.sin(a) * 6.9, 0, -Math.cos(a) * 6.9, -a + Math.PI + 0, () => b.at(0, 0, 0, Math.PI, () => workstation(b, rng, n)));
  // ---- radio console, west
  b.at(-9.3, 0, 2.2, Math.PI / 2 - 0.12, () => {
    b.box('desk', 0, 0.42, 0, 2.7, 0.84, 0.8, { tess: 0.6 });
    b.box('dark', 0, 1.42, -0.22, 2.6, 1.12, 0.42, { col: [1.8, 1.7, 1.6] });
    b.box('brushed', 0, 0.86, 0.05, 2.7, 0.04, 0.86);
    for (let i = 0; i < 3; i++) {
      const x = -0.86 + i * 0.86;
      b.box('panel', x, 1.42, 0.0, 0.8, 1.02, 0.03, { col: [1.6, 1.55, 1.5] });
      if (i < 2) {
        for (const s of [-0.19, 0.19]) {
          b.at(x + s, 1.68, 0.03, 0, () => {
            const w: V3[][] = [
              ring(0, 0, 0, 0.16, 0.16, 28, 2),
              ring(0, 0, 0.035, 0.16, 0.16, 28, 2),
              ring(0, 0, 0.035, 0.05, 0.05, 28, 2),
              ring(0, 0, 0.05, 0.045, 0.045, 28, 2),
              ring(0, 0, 0.055, 0.001, 0.001, 28, 2),
            ];
            b.loft('brushed', w, { col: [0.9, 0.8, 0.7] });
          });
        }
        b.tube(
          'leather',
          [
            [x - 0.19, 1.52, 0.05],
            [x, 1.42, 0.06],
            [x + 0.19, 1.52, 0.05],
          ],
          0.006,
          4,
          { col: [3, 2, 1.4] },
        );
        for (let k = 0; k < 4; k++) b.lathe2disc(x - 0.27 + k * 0.18, 1.28, 0.025, 0.035, 1, [0.6, 0.5, 0.4]);
        b.box('bulb', x, 1.12, 0.02, 0.5, 0.06, 0.02, { col: [2.2, 1.1, 0.3], tess: 9 });
      } else {
        b.quad('screen', [x - 0.34, 1.42, 0.02], [0.68, 0, 0], [0, 0.42, 0], { col: [0, 0.4, 1.6], uv: [0, 0, 1, 1], tess: 9 });
        b.quad('screen', [x - 0.34, 1.0, 0.02], [0.68, 0, 0], [0, 0.34, 0], { col: [4, 0.7, 1.3], uv: [0, 0, 1, 1], tess: 9 });
      }
    }
    b.lathe(
      'brushed',
      0.9,
      0.88,
      0.28,
      [
        [0.1, 0],
        [0.1, 0.05],
        [0.09, 0.06],
        [0.001, 0.06],
      ],
      24,
    );
    for (let i = 0; i < 8; i++)
      b.lathe(
        'plastic',
        -1.1 + i * 0.2,
        0.88,
        0.3,
        [
          [0.022, 0],
          [0.02, 0.035],
          [0.001, 0.036],
        ],
        10,
        { col: i % 3 ? [0.1, 0.1, 0.1] : [0.55, 0.12, 0.05] },
      );
    b.tube(
      'dark',
      [
        [-0.2, 0.88, 0.2],
        [-0.25, 1.1, 0.3],
        [-0.15, 1.22, 0.42],
      ],
      0.012,
      6,
    );
    b.lathe(
      'brushed',
      -0.15,
      1.18,
      0.42,
      [
        [0.03, 0],
        [0.035, 0.09],
        [0.001, 0.11],
      ],
      10,
    );
    b.lamp({ p: [-0.4, 1.4, 0.7], c: WARM, i: 1.5, r: 0.2, halo: 0 });
    b.lamp({ p: [0.8, 1.4, 0.7], c: CY, i: 0.7, r: 0.2, halo: 0 });
    b.solid(0, 0, 2.8, 1.1);
  });
  // ---- evidence wall, south-west
  b.at(-5.6, 0, 9.35, Math.PI - 0.54, () => {
    b.box('desk', 0, 2.0, 0.05, 3.7, 2.2, 0.08, { col: [1.4, 1.3, 1.2] });
    b.quad('cork', [-1.78, 0.98, 0.095], [3.56, 0, 0], [0, 2.04, 0], { tess: 0.3 });
    const P: [number, number][] = [];
    for (let i = 0; i < 15; i++) {
      const x = -1.5 + (i % 5) * 0.74 + rng.r(-0.1, 0.1),
        y = 1.32 + Math.floor(i / 5) * 0.62 + rng.r(-0.08, 0.08),
        r = rng.r(-0.14, 0.14),
        w = rng.r(0.24, 0.36),
        h = w * rng.pick([0.75, 1.2, 0.8]);
      P.push([x, y + h * 0.42]);
      const c = Math.cos(r),
        s = Math.sin(r);
      b.quad('paper', [x - (w / 2) * c, y - h / 2, 0.11 + i * 0.0006], [w * c, w * s, 0], [-h * s, h * c, 0], {
        tess: 9,
        col: rng.pick([
          [1, 1, 1],
          [0.9, 0.86, 0.74],
          [0.62, 0.66, 0.7],
        ] as RGB[]),
      });
      if (i % 2 === 0) {
        const c2 = rng.pick([
          [0.36, 0.22, 0.12],
          [0.12, 0.22, 0.32],
          [0.3, 0.32, 0.28],
          [0.44, 0.3, 0.16],
        ] as RGB[]);
        b.quad(
          'hull',
          [x - w * 0.43 * c, y - h * 0.34, 0.112 + i * 0.0006],
          [w * 0.86 * c, w * 0.86 * s, 0],
          [-h * 0.74 * s, h * 0.74 * c, 0],
          { tess: 9, col: c2 },
        );
      }
      b.lathe(
        'plastic',
        x,
        y + h * 0.42,
        0.118,
        [
          [0.012, 0],
          [0.012, 0.001],
        ],
        6,
        { col: [0.7, 0.05, 0.04] },
      );
      b.box('plastic', x, y + h * 0.42, 0.125, 0.02, 0.02, 0.02, { col: [0.75, 0.05, 0.04], tess: 9 });
    }
    for (const [i, j] of [
      [0, 6],
      [6, 12],
      [6, 8],
      [8, 14],
      [1, 8],
      [3, 8],
      [12, 13],
      [5, 6],
    ])
      b.tube('plastic', [[...P[i], 0.13] as V3, [...P[j], 0.13] as V3], 0.0035, 3, { col: [0.62, 0.03, 0.02] });
    for (const x of [-1.1, 0, 1.1]) {
      b.tube(
        'dark',
        [
          [x, 3.15, 0.1],
          [x, 3.35, 0.45],
        ],
        0.015,
        5,
      );
      b.lathe(
        'dark',
        x,
        3.24,
        0.5,
        [
          [0.09, 0],
          [0.05, 0.12],
          [0.02, 0.16],
        ],
        10,
        { col: [2, 2, 2] },
      );
      b.lathe(
        'bulb',
        x,
        3.235,
        0.5,
        [
          [0.06, 0],
          [0.001, 0.001],
        ].reverse() as [number, number][],
        10,
        { col: [7, 4.6, 2.4] },
      );
      b.lamp({ p: [x, 3.1, 0.62], c: WARM, i: 1.9, r: 0.08, halo: 0.35 });
    }
    b.solid(0, 0.1, 3.7, 0.5);
  });
  // ---- archive shelves, south-east
  b.at(5.4, 0, 9.5, Math.PI + 0.52, () => {
    for (const u of [-1.05, 1.05]) {
      for (const x of [-1, 1]) b.box('dark', u + x, 1.35, 0.25, 0.04, 2.7, 0.55, { col: [1.6, 1.6, 1.7] });
      for (let s = 0; s < 6; s++) {
        b.box('dark', u, 0.1 + s * 0.5, 0.25, 2, 0.03, 0.55, { col: [1.6, 1.6, 1.7] });
        if (s < 5) {
          let x = u - 0.95;
          while (x < u + 0.85) {
            const w = rng.r(0.05, 0.13),
              h = rng.r(0.28, 0.42),
              c = rng.pick([
                [0.34, 0.26, 0.17],
                [0.16, 0.22, 0.26],
                [0.42, 0.12, 0.08],
                [0.48, 0.44, 0.36],
                [0.12, 0.12, 0.13],
                [0.2, 0.28, 0.2],
              ] as RGB[]);
            if (rng.chance(0.93)) {
              b.box('paper', x + w / 2, 0.12 + s * 0.5 + h / 2, 0.28 + rng.r(-0.03, 0.03), w - 0.006, h, 0.38, {
                col: c,
                tess: 9,
                faces: 'ZYxX',
              });
              b.box('paper', x + w / 2, 0.12 + s * 0.5 + h * 0.7, 0.475, w * 0.7, h * 0.2, 0.012, {
                col: [1, 0.97, 0.88],
                tess: 9,
                faces: 'Z',
              });
            }
            x += w;
          }
        }
      }
      b.box('bulb', u, 2.62, 0.5, 1.8, 0.015, 0.02, { col: [3.2, 2.2, 1.2], tess: 9 });
      b.lamp({ p: [u, 2.5, 0.8], c: WARM, i: 1.4, r: 0.3, halo: 0 });
    }
    b.solid(0, 0.3, 4.3, 0.8);
  });
  // ---- operations table, east
  b.at(8.0, 0, 3.4, 0, () => {
    b.lathe(
      'dark',
      0,
      0,
      0,
      [
        [0.5, 0],
        [0.45, 0.08],
        [0.2, 0.14],
        [0.18, 0.78],
      ],
      20,
      { col: [1.8, 1.8, 1.9] },
    );
    b.lathe(
      'brushed',
      0,
      0.78,
      0,
      [
        [1.02, 0],
        [1.12, 0.02],
        [1.12, 0.07],
        [1.02, 0.08],
      ],
      48,
    );
    b.lathe(
      'screen',
      0,
      0.862,
      0,
      [
        [1.02, 0],
        [0.001, 0.002],
      ],
      48,
      { col: [3, 0.3, 1.1] },
    );
    b.quad('screen', [-0.72, 0.868, 0.72], [1.44, 0, 0], [0, 0, -1.44], { col: [2, 0.61, 1.7], uv: [0, 0, 1, 1], tess: 9 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * 6.2832 + 0.6;
      b.at(Math.sin(a) * 1.62, 0, Math.cos(a) * 1.62, a + Math.PI, () => chair(b));
    }
    b.lamp({ p: [0, 1.25, 0], c: CY, i: 1.5, r: 0.4, halo: 0 });
    b.lathe(
      'dark',
      0,
      3.4,
      0,
      [
        [0.36, 0],
        [0.3, 0.14],
        [0.05, 0.22],
        [0.02, 2],
      ],
      20,
      { col: [2, 2, 2] },
    );
    b.lathe(
      'bulb',
      0,
      3.41,
      0,
      [
        [0.001, 0],
        [0.3, 0.001],
      ].reverse() as [number, number][],
      20,
      { col: [3, 3.6, 4.2] },
    );
    b.lamp({ p: [0, 3.2, 0], c: [0.75, 0.9, 1], i: 2.6, r: 0.2, halo: 0.5 });
    b.solid(0, 0, 2.2, 2.2);
  });
  // ---- personal desk, near the door
  b.at(-9.0, 0, 6.2, Math.PI / 2 + 0.42, () => {
    b.box('desk', 0, 0.76, 0, 1.9, 0.06, 0.9, { col: [2.0, 1.7, 1.4], tess: 0.4 });
    for (const x of [-0.82, 0.82]) b.box('desk', x, 0.38, 0, 0.22, 0.74, 0.8, { col: [1.8, 1.5, 1.2] });
    b.lathe(
      'brushed',
      -0.7,
      0.79,
      -0.2,
      [
        [0.1, 0],
        [0.09, 0.02],
        [0.015, 0.03],
        [0.012, 0.42],
      ],
      12,
      { col: [1.5, 1.1, 0.5] },
    );
    b.lathe(
      'cloth',
      -0.7,
      1.16,
      -0.2,
      [
        [0.17, 0],
        [0.1, 0.18],
      ],
      16,
      { col: [0.1, 0.34, 0.2] },
    );
    b.lathe(
      'bulb',
      -0.7,
      1.18,
      -0.2,
      [
        [0.05, 0],
        [0.05, 0.1],
      ],
      8,
      { col: [6, 3.6, 1.5] },
    );
    b.lamp({ p: [-0.66, 1.08, -0.16], c: WARM, i: 2.8, r: 0.06, halo: 0.6 });
    b.box('leather', 0.05, 0.81, 0.05, 0.44, 0.03, 0.32, { col: [5, 2.6, 1.4] });
    b.box('paper', 0.05, 0.828, 0.05, 0.41, 0.012, 0.3);
    b.at(0.62, 0.795, 0.1, 0.3, () => {
      b.quad('paper', [-0.09, 0, 0.12], [0.18, 0, 0], [0, 0, -0.24], { tess: 9 });
      b.quad('hull', [-0.075, 0.002, 0.06], [0.15, 0, 0], [0, 0, -0.16], { tess: 9, col: [0.4, 0.22, 0.12] });
    });
    b.lathe(
      'plastic',
      0.5,
      0.79,
      -0.22,
      [
        [0.04, 0],
        [0.045, 0.1],
        [0.04, 0.102],
        [0.036, 0.02],
        [0.001, 0.02],
      ],
      14,
      { col: [0.1, 0.18, 0.24] },
    );
    b.at(0, 0, 0.95, Math.PI + 0.3, () => chair(b));
    b.solid(0, 0, 2, 1);
  });
  // ---- daily terminal, front right, and the case computer front left
  for (const [x, z, r, ty] of [
    [4.2, 5.4, -0.62 + Math.PI, 5],
    [-3.7, 5.6, 0.58 + Math.PI, 1],
  ] as const)
    b.at(x, 0, z, r + Math.PI, () => {
      b.loft(
        'panel',
        [ring(0, 0, 0, 0.34, 0.24, 20, 7), ring(0, 0, 0, 0.3, 0.2, 20, 7)].map((q, i) => q.map(p => [p[0], i * 0.95, -p[1]] as V3)),
        { col: [1.8, 1.8, 1.9] },
      );
      b.box('dark', 0, 1.32, -0.06, 1.06, 0.72, 0.08, { col: [1.8, 1.8, 1.9] });
      b.quad('screen', [-0.49, 1.0, -0.015], [0.98, 0, 0], [0, 0.64, 0], { col: [ty, 0.2, 1.8], uv: [0, 0, 1, 1], tess: 9 });
      b.box('bulb', 0, 0.05, 0.25, 0.56, 0.015, 0.015, { col: mul(ty === 5 ? [1, 0.55, 0.15] : CY, 3), tess: 9 });
      b.lamp({ p: [0, 1.4, 0.55], c: ty === 5 ? [1, 0.72, 0.42] : CY, i: 1.1, r: 0.3, halo: 0 });
      b.box('brushed', 0, 0.95, 0.06, 0.72, 0.03, 0.3);
      b.solid(0, 0, 0.9, 0.6);
    });
  // door behind the player, plants
  b.at(0, 0, 11.2, Math.PI, () => {
    b.box('dark', 0, 1.35, 0.1, 2.2, 2.7, 0.12, { col: [1.6, 1.6, 1.7] });
    b.box('brushed', 0, 1.35, 0.17, 0.02, 2.6, 0.01);
    b.box('bulb', 0, 2.82, 0.14, 1.4, 0.03, 0.03, { col: [4, 0.5, 0.2], tess: 9 });
    b.lamp({ p: [0, 2.7, 0.6], c: [1, 0.2, 0.08], i: 0.7, r: 0.2, halo: 0.4 });
  });
  for (const [x, z] of [
    [-9.6, -2.6],
    [9.6, -2.2],
    [2.6, 10.1],
    [-2.7, 10.2],
  ]) {
    b.lathe(
      'dark',
      x,
      0,
      z,
      [
        [0.22, 0],
        [0.28, 0.5],
        [0.25, 0.5],
        [0.24, 0.42],
        [0.001, 0.42],
      ],
      16,
      { col: [2.4, 2.4, 2.5] },
    );
    for (let i = 0; i < 16; i++) {
      const a = rng.r(0, 6.28),
        l = rng.r(0.7, 1.5),
        o = rng.r(0.25, 0.8);
      const pts: V3[] = [0, 0.35, 0.7, 1].map(
        t => [x + Math.sin(a) * o * t * t, 0.42 + l * t * (1.25 - 0.45 * t), z + Math.cos(a) * o * t * t] as V3,
      );
      const s: V3 = [Math.cos(a), 0, -Math.sin(a)];
      const L = pts.map((p, k) => {
        const w = [0.02, 0.075, 0.065, 0.004][k];
        return [
          [p[0] - s[0] * w, p[1], p[2] - s[2] * w],
          [p[0], p[1] - 0.02, p[2]],
          [p[0] + s[0] * w, p[1], p[2] + s[2] * w],
        ] as V3[];
      });
      b.loft('leaf', L, { open: true, col: [0.05, 0.15 + rng.r(0, 0.06), 0.06] });
    }
    b.solid(x, z, 0.6, 0.6);
  }
  // ---- the city beyond the glass
  const cr = new Rng(33);
  for (let i = 0; i < 230; i++) {
    const a = cr.r(-1.55, 1.55),
      d = 150 + 520 * Math.pow(cr.next(), 0.7),
      w = cr.r(18, 44),
      h = cr.r(30, 150) * (1 + 0.7 * Math.pow(cr.next(), 3)) - 60;
    const x = Math.sin(a) * d,
      z = -Math.cos(a) * d;
    const y0 = -90;
    const k = cr.r(0.5, 1.2),
      id = cr.next();
    for (const [o, u] of [
      [
        [x - w / 2, y0, z + w / 2],
        [w, 0, 0],
      ],
      [
        [x + w / 2, y0, z + w / 2],
        [0, 0, -w],
      ],
      [
        [x - w / 2, y0, z - w / 2],
        [0, 0, w],
      ],
    ] as [V3, V3][])
      b.quad('city', o, u, [0, h - y0, 0], { col: [k, k, k], a: id, tess: 999, uv: [0, 0, w, h - y0] });
    if (h > 70) b.box('bulb', x, h + 1, z, 1.4, 1.4, 1.4, { col: [6, 0.3, 0.2], tess: 9 });
  }
  return {
    id: 'hq',
    b,
    spawn: { p: [0, 0, 8.6], yaw: 0, pitch: 0.02 },
    bounds: [-11, -11, 11, 11],
    circle: [3.45, 10.55],
    sky: 'hq',
    amb: { up: [0.012, 0.018, 0.032], hor: [0.03, 0.042, 0.066], down: [0.01, 0.012, 0.02] },
    fog: { c: [0.02, 0.036, 0.055], d: 0.006, h: 0.0, sun: 0 },
    exposure: 1.0,
    key: 0.15,
    rain: 0,
    snow: 0,
    reflect: 0,
    grade: { lift: [0.0, 0.004, 0.012], gain: [1, 1, 1.02], sat: 1.06, con: 1.09, bloom: 0.2 },
    step: 'hard',
    probe: [0, 2.4, 6],
    evidence: [],
    anchors: [],
    sounds: [
      { id: 'hqroom', p: [0, 3, 0], gain: 0.8, ref: 40, loop: true },
      { id: 'rainglass', p: [0, 3, -11], gain: 0.7, ref: 8, loop: true },
      { id: 'holo', p: [0, 2, 0], gain: 0.55, ref: 2.6, loop: true },
      { id: 'radiochatter', p: [-9.2, 1.4, 2.2], gain: 0.5, ref: 1.8, loop: true },
      { id: 'thunder', p: [0, 20, -60], gain: 0.45, ref: 80, every: [30, 70] },
    ],
    stations: [
      { id: 'cases', p: [0, 2.3, 0], r: 1.5, label: 'Signal globe', hint: 'Choose a case' },
      { id: 'radio', p: [-9.2, 1.4, 2.2], r: 1.4, label: 'Radio console', hint: 'Replay recovered transmissions' },
      { id: 'board', p: [-5.6, 2, 9.35], r: 1.7, label: 'Evidence wall', hint: 'Open the deduction board' },
      { id: 'archive', p: [5.4, 1.4, 9.5], r: 1.8, label: 'Case archive', hint: 'Solved cases and replays' },
      { id: 'ops', p: [8, 1.1, 3.4], r: 1.3, label: 'Operations table', hint: 'Play with someone' },
      { id: 'desk', p: [-9, 0.95, 6.2], r: 1.1, label: 'Your desk', hint: 'Profile and achievements' },
      { id: 'daily', p: [4.2, 1.3, 5.4], r: 0.8, label: 'Daily terminal', hint: "Today's lost signal" },
      { id: 'files', p: [-3.7, 1.3, 5.6], r: 0.8, label: 'Case computer', hint: 'Case files and leaderboard' },
    ],
    reveal: { from: [0, 2, 8], to: [0, 2, 8], look: [0, 2, 0] },
  };
}

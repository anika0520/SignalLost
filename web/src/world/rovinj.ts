import { Builder, Rng, type RGB, type V3 } from '../engine/builder.ts';
import {
  house,
  postLamp,
  wallLamp,
  laundry,
  table,
  scooter,
  boat,
  pot,
  sign,
  plant,
  mul,
  glass,
  lantern,
  type World,
  type HouseOpt,
} from './kit.ts';

const PASTEL: RGB[] = [
  [0.92, 0.62, 0.34],
  [0.86, 0.44, 0.3],
  [0.95, 0.8, 0.56],
  [0.8, 0.55, 0.44],
  [0.9, 0.72, 0.6],
  [0.74, 0.72, 0.56],
  [0.96, 0.86, 0.7],
  [0.84, 0.52, 0.24],
  [0.7, 0.4, 0.3],
];
const SHUT: RGB[] = [
  [0.09, 0.26, 0.2],
  [0.1, 0.24, 0.38],
  [0.22, 0.34, 0.22],
  [0.34, 0.17, 0.09],
  [0.13, 0.33, 0.37],
  [0.42, 0.44, 0.4],
];
const FLOWERS: RGB[] = [
  [0.8, 0.04, 0.06],
  [0.85, 0.1, 0.24],
  [0.86, 0.5, 0.6],
  [0.92, 0.86, 0.84],
];

export function buildRovinj(): World {
  const b = new Builder(),
    rng = new Rng(842);
  // ---- ground: street, square, quay
  const paveTess = 0.42;
  b.quad('paving', [-5, 0, 30], [10, 0, 0], [0, 0, -66], { tess: paveTess });
  b.quad('paving', [-22, 0, 4.6], [17, 0, 0], [0, 0, -19.2], { tess: paveTess });
  b.quad('paving2', [-22, 0, 40], [9.6, 0, 0], [0, 0, -35.4], { tess: 1.4 });
  b.box('stone', -22.25, -1.35, 22, 0.7, 2.9, 35, { faces: 'YxzZ', tess: 2 });
  b.quad('paving2', [-22, 0, -14.6], [12, 0, 0], [0, 0, -30], { tess: 1.6 });
  b.box('stone', -22.25, -1.35, -29.6, 0.7, 2.9, 30, { faces: 'YxzZ', tess: 2 });
  // drainage channel down the middle
  for (let z = 29; z > -35; z -= 0.62) b.box('trim', 0.1, 0.004, z, 0.34, 0.012, 0.58, { faces: 'Y', tess: 2, col: [0.72, 0.72, 0.7] });
  // quay wall and steps, mooring posts
  b.box('stone', -22.25, -1.35, -5, 0.7, 2.9, 19.2, { faces: 'YxzZ' });
  b.quad('stone', [-22.6, -3.2, -14.6], [0, 0, 19.2], [0, 3.1, 0], {});
  for (const z of [2.6, -2.5, -7.2, -12])
    b.lathe(
      'trim',
      -21.5,
      0,
      z,
      [
        [0.17, 0],
        [0.15, 0.42],
        [0.23, 0.5],
        [0.21, 0.62],
        [0.001, 0.68],
      ],
      10,
      { col: [0.6, 0.58, 0.54] },
    );
  b.solid(-22.5, -5, 1.2, 20);
  for (let i = 0; i < 6; i++) b.box('trim', -23.1, -0.25 - i * 0.28, 3.4 - i * 0.42, 0.9, 0.28, 0.46, { faces: 'YzZx' });
  // ---- houses. Right row faces west (-x), left row faces east (+x)
  const H = (o: Partial<HouseOpt> & { w: number; seed: number }): HouseOpt => ({
    d: 8,
    fl: 3,
    col: PASTEL[o.seed % PASTEL.length],
    shut: SHUT[(o.seed * 3) % SHUT.length],
    ground: 'door',
    cols: FLOWERS,
    ...o,
  });
  const right: [number, HouseOpt][] = [
    [29, H({ w: 6.6, seed: 4, fl: 3, ground: 'arch', lamp: 5.6 })],
    [22.4, H({ w: 5.6, seed: 11, fl: 4, col: PASTEL[2], shut: SHUT[0] })],
    [16.8, H({ w: 7.2, seed: 13, fl: 3, ground: 'shop', col: PASTEL[1], shut: SHUT[1], balcony: 1, lamp: 6.6 })],
    [9.6, H({ w: 5.2, seed: 21, fl: 3, stone: true, col: [1, 0.98, 0.93], shut: SHUT[3] })],
    [4.4, H({ w: 7.0, seed: 25, fl: 4, ground: 'shop', col: PASTEL[0], shut: SHUT[0], lamp: 0.5, lit: 0.7 })],
    [-2.6, H({ w: 6.2, seed: 31, fl: 3, col: PASTEL[6], shut: SHUT[4], balcony: 1, lit: 0.6 })],
    [-8.8, H({ w: 5.4, seed: 38, fl: 4, col: PASTEL[3], shut: SHUT[2], ground: 'arch', lamp: 4.9 })],
    [-14.2, H({ w: 6.8, seed: 41, fl: 3, col: PASTEL[4], shut: SHUT[1] })],
    [-21, H({ w: 5.8, seed: 47, fl: 3, stone: true, col: [1, 0.97, 0.9], shut: SHUT[0], lamp: 1 })],
    [-26.8, H({ w: 7.4, seed: 53, fl: 3, col: PASTEL[7], shut: SHUT[5], ground: 'arch' })],
  ];
  for (const [z, o] of right) b.at(4.7, 0, z - o.w, -Math.PI / 2, () => house(b, o)); // local x runs toward +z
  const left: [number, HouseOpt][] = [
    [29, H({ w: 7.2, seed: 61, fl: 3, col: PASTEL[5], shut: SHUT[2], ground: 'door', lamp: 0.8 })],
    [21.8, H({ w: 6.0, seed: 67, fl: 4, col: PASTEL[7], shut: SHUT[0], ground: 'arch', balcony: 1 })],
    [15.8, H({ w: 5.4, seed: 71, fl: 3, stone: true, col: [1, 0.96, 0.9], shut: SHUT[1] })],
    [10.4, H({ w: 5.8, seed: 75, fl: 3, col: PASTEL[8], shut: SHUT[4], ground: 'shop', lit: 0.6, lamp: 0.6, side: 'xX' })],
    [-14.6, H({ w: 6.4, seed: 83, fl: 3, col: PASTEL[2], shut: SHUT[0], ground: 'arch', d: 9, lamp: 5.8 })],
    [-21, H({ w: 5.6, seed: 89, fl: 4, col: PASTEL[0], shut: SHUT[2], d: 10 })],
    [-26.6, H({ w: 7.4, seed: 97, fl: 3, col: PASTEL[4], shut: SHUT[3], d: 10 })],
  ];
  for (const [z, o] of left) b.at(-4.7, 0, z, Math.PI / 2, () => house(b, o));
  // seaward fronts of the north block, seen from the quay
  b.at(-14.78, 0, -34.2, -Math.PI / 2, () =>
    house(b, H({ w: 9.6, d: 3, seed: 104, fl: 3, col: PASTEL[6], shut: SHUT[4], ground: 'arch', side: 'xX', lit: 0.5, balcony: 1 })),
  );
  b.at(-14.78, 0, -24.5, -Math.PI / 2, () =>
    house(b, H({ w: 9.9, d: 3, seed: 109, fl: 3, col: PASTEL[1], shut: SHUT[2], ground: 'door', side: 'xX', lit: 0.5 })),
  );
  // end wall: steps and an arch rising to the hill
  b.at(-4.7, 0, -34.2, 0, () => {
    b.wall('stone', 9.4, 4.4, [{ x: 3.2, y: 0, w: 2.8, h: 3.1, d: 1.2 }], {});
  });
  b.box('trim', 0, 4.45, -34.7, 9.8, 0.16, 1.3);
  b.quad('stone', [-1.5, 0, -35.4], [2.8, 0, 0], [0, 3.1, 0], { col: [0.5, 0.5, 0.5] });
  b.solid(0, -35, 10, 1.4);
  for (let i = 0; i < 9; i++) plant(b, rng.r(-4, 4), 4.5, -34.5, 0.4, 0.4, rng, FLOWERS, 40, 1.6);
  // ---- hill town, simplified, climbing toward the church
  const hillY = (x: number, z: number) => {
    const t = Math.max(0, Math.min(1, (-z - 40) / 105));
    return 25 * t * t * (3 - 2 * t) * Math.exp(-Math.pow((x - 6) / 60, 2)) - (x < -26 ? Math.min(3, (-26 - x) * 0.25) : 0);
  };
  const rough = (x: number, z: number) =>
      0.5 * Math.sin(x * 0.71 + 2 * Math.sin(z * 0.23)) * Math.sin(z * 0.63) + 0.3 * Math.sin(x * 1.7 + z * 0.9),
    land = (x: number, z: number) =>
      hillY(x, z) - 1.4 + rough(x, z) * Math.min(1, Math.max(0, (-z - 40) / 8)) * (x < -22 || x > 46 ? 1 : 0.3);
  b.field('shore', -75, -190, 95, -36, 84, 76, land, {
    colf: (x, y, z, ny) => {
      const n = 0.5 + 0.5 * Math.sin(x * 0.9 + z * 0.37) * Math.sin(z * 0.81 - x * 0.21),
        g = Math.max(0, Math.min(1, (y + 0.55 + n * 0.9) / 0.9)) * Math.min(1, ny * 1.3),
        w = y < -1.15 ? 0.5 : 1;
      return [(1.9 * (1 - g) + (0.42 + 0.3 * n) * g) * w, (1.75 * (1 - g) + (0.58 + 0.2 * n) * g) * w, (1.5 * (1 - g) + 0.22 * g) * w, 1];
    },
  });
  {
    const tr = new Rng(77);
    for (let i = 0; i < 74; i++) {
      const left = i < 22,
        x = left ? -tr.r(36, 52) : i < 60 ? tr.r(47, 88) : tr.r(-6, 40),
        z = left ? -tr.r(52, 150) : i < 60 ? -tr.r(44, 175) : -tr.r(136, 172),
        y = land(x, z);
      if (y > -0.7) pine(b, x, y - 0.2, z, tr.r(0.8, 1.35), tr, tr.chance(0.22));
    }
  }
  const hr = new Rng(9);
  for (let k = 0; k < 74; k++) {
    const z = -hr.r(44, 132),
      x = hr.r(-30, 42),
      y = hillY(x, z) - 1.6;
    const w = hr.r(5.5, 9),
      d = hr.r(6, 9),
      h = hr.r(6.5, 11),
      c = mul(hr.pick(PASTEL), hr.r(0.85, 1.05));
    b.at(x, y, z, hr.r(-0.35, 0.35), () => farHouse(b, hr, w, d, h, c));
  }
  {
    // the town rises straight out of the water on its seaward side
    const sr = new Rng(31);
    let z = -60;
    for (let i = 0; i < 10; i++) {
      const w = sr.r(6, 9),
        h = sr.r(7.5, 11.5),
        c = mul(sr.pick(PASTEL), sr.r(0.9, 1.08)),
        x = -25.5 - 5 * Math.sin(i * 0.42) - sr.r(0, 1.6);
      z -= w * 0.5;
      b.at(x, -2.2, z, Math.PI / 2 + sr.r(-0.05, 0.05), () => farHouse(b, sr, w, 8, h + 2.2, c, true));
      z -= w * 0.5 - 0.1;
    }
  }
  church(b, 10, hillY(10, -150) - 0.5, -150);
  // ---- sea, islands, boats
  b.quad('sea', [-900, -1.45, 420], [877, 0, 0], [0, 0, -1300], { tess: 7 });
  const isl = (cx: number, cz: number, r: number, h: number, s: number) => {
    const q = new Rng(s),
      ph = q.r(0, 6);
    b.field(
      'hill',
      cx - r,
      cz - r,
      cx + r,
      cz + r,
      26,
      26,
      (x, z) => {
        const u = (x - cx) / r,
          v = ((z - cz) / r) * 1.9,
          d = 1 - u * u - v * v;
        return (
          -2.6 +
          h * Math.max(0, d) * (0.8 + 0.25 * Math.sin(u * 7 + ph) + 0.15 * Math.sin(v * 9)) +
          (d > 0.15 ? 0.9 * Math.sin(x * 0.9) * Math.cos(z * 0.8) : 0)
        );
      },
      { col: [0.12, 0.15, 0.075] },
    );
  };
  isl(-255, -30, 80, 17, 3);
  isl(-430, -330, 120, 20, 8);
  isl(-560, 90, 90, 13, 5);
  isl(-170, 170, 60, 10, 6);
  b.at(-24.6, -1.42, -3.2, 0.06, () => {
    boat(b, 5.4, 1.9, [0.1, 0.3, 0.46], [0.9, 0.82, 0.62]);
    b.tube(
      'timber',
      [
        [0, 0.2, 0.55],
        [0.02, 4.3, 0.4],
      ],
      0.045,
      6,
      { col: [2.4, 2, 1.6] },
    );
    b.tube(
      'timber',
      [
        [0.04, 3.9, 1.3],
        [0.06, 1.05, -1.9],
      ],
      0.028,
      5,
      { col: [2.4, 2, 1.6] },
    );
    const f = (s: number, t: number): V3 => {
      const x = 0.1 * Math.sin(s * 3.1) * Math.sin(t * 3.1);
      return [x + 0.05, 0.95 + (1 - s) * (3.0 - 0) * (1 - t * 0.52) + s * 0.05 * (1 - t), 1.25 - t * 3.15 + s * 0.15];
    };
    const ny = 10,
      nz = 10;
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nz; i++) {
        const p = [f(j / ny, i / nz), f(j / ny, (i + 1) / nz), f((j + 1) / ny, (i + 1) / nz), f((j + 1) / ny, i / nz)];
        const c: RGB = j < 4 ? [0.86, 0.32, 0.08] : j < 6 ? [0.92, 0.78, 0.3] : [0.8, 0.24, 0.07];
        b.tris('cloth', [p[0], p[2], p[1], p[0], p[3], p[2]], { col: c });
      }
    b.at(0.905, 0.0, 0.4, Math.PI / 2 - 0.05, () => sign(b, 'boat', 0, 0.27, 0.035, 1.0));
    b.cable('cloth', [0.9, 0.5, 1.6], [3.0, 1.9, 1.9], 0.25, 0.012, 8, { col: [0.6, 0.5, 0.36] });
  });
  b.at(-24.4, -1.42, -9.6, -0.05, () => boat(b, 4.6, 1.7, [0.86, 0.85, 0.8], [0.55, 0.12, 0.1]));
  b.at(-26.9, -1.42, -7.2, 0.22, () => boat(b, 4.8, 1.75, [0.16, 0.42, 0.3], [0.92, 0.88, 0.76]));
  b.at(-24.5, -1.42, 1.4, 0.03, () => boat(b, 4.2, 1.6, [0.62, 0.14, 0.1], [0.92, 0.88, 0.76]));
  // ---- street furniture
  postLamp(b, -3.2, 1.6, 3.6, 20);
  postLamp(b, -3.5, -13.4, 3.6, 16);
  postLamp(b, -12.5, -12.6, 3.4, 14, true);
  postLamp(b, 3.6, 13.6, 3.4, 15);
  postLamp(b, 3.3, -22.6, 3.4, 12);
  b.at(3.65, 0, 6.1, 2.62, () => scooter(b, [0.62, 0.025, 0.018])); // plate faces the square
  {
    const c = Math.cos(2.62),
      s = Math.sin(2.62);
    b.at(3.65, 0, 6.1, 2.62, () => b.at(0, 0.445, -0.965, Math.PI, () => sign(b, 'platePU', 0, 0, 0.012, 0.34)));
    void c;
    void s;
  }
  for (const [x, z, r] of [
    [-9.6, -1.2, 0.3],
    [-12.4, 0.6, 1.1],
    [-13.2, -3.2, 0.7],
    [-9.8, -4.8, 2.2],
    [-16.4, -1.4, 1.7],
  ] as const)
    table(b, x, z, r, rng);
  // cafe parasols, closed for the evening
  for (const [x, z] of [
    [-11.1, -0.7],
    [-14.8, -2.6],
  ]) {
    b.lathe(
      'iron',
      x,
      0,
      z,
      [
        [0.3, 0],
        [0.3, 0.07],
        [0.03, 0.1],
        [0.028, 2.9],
      ],
      10,
    );
    b.lathe(
      'cloth',
      x,
      1.25,
      z,
      [
        [0.05, 0],
        [0.13, 0.1],
        [0.15, 0.6],
        [0.1, 1.3],
        [0.02, 1.62],
      ],
      9,
      { col: [0.82, 0.74, 0.58] },
    );
    b.solid(x, z, 0.5, 0.5);
  }
  // konoba front (north-facing side of the last left house sits on the square)
  b.at(-4.71, 0, 4.585, Math.PI, () =>
    house(b, H({ w: 8.1, d: 4.2, seed: 78, fl: 3, col: PASTEL[8], shut: SHUT[4], ground: 'plain', side: '', lit: 0.6 })),
  );
  b.at(-13.75, 0, -14.56, 0, () =>
    house(
      b,
      H({ w: 9.06, d: 5, seed: 86, fl: 3, col: PASTEL[2], shut: SHUT[0], ground: 'arch', side: '', lit: 0.5, balcony: 1, lamp: 7.6 }),
    ),
  );
  b.at(-12.8, 0, 4.5, Math.PI, () => {
    b.at(-8.05, 0, 0.0, 0, () => {
      for (const [x, l] of [
        [1.0, 1],
        [4.9, 1],
        [2.95, 0],
      ] as const) {
        if (l) {
          b.box('trim', x + 0.6, 1.55, 0.03, 1.5, 1.5, 0.08, { faces: 'ZxXYy' });
          glass(b, x, 0.95, 0.08, 1.2, 1.2, 1.2, [1, 0.58, 0.24]);
          for (const t of [0, 0.5, 1]) b.box('door', x + 1.2 * t, 1.55, 0.1, 0.05, 1.2, 0.04, { col: [0.2, 0.1, 0.05] });
          b.box('door', x + 0.6, 1.55, 0.1, 1.2, 0.05, 0.04, { col: [0.2, 0.1, 0.05] });
        } else {
          b.box('trim', x + 0.6, 1.35, 0.03, 1.6, 2.7, 0.1, { faces: 'ZxXY' });
          b.quad('door', [x, 0.02, 0.09], [1.2, 0, 0], [0, 2.35, 0], { col: [0.24, 0.12, 0.06] });
          glass(b, x + 0.18, 1.15, 0.1, 0.84, 1.0, 1.1, [1, 0.58, 0.24]);
        }
      }
      b.box('door', 3.55, 3.05, 0.1, 3.5, 0.84, 0.07, { col: [0.12, 0.06, 0.03] });
      sign(b, 'konoba', 3.55, 3.05, 0.145, 3.2);
      for (const x of [2.1, 5.0]) {
        b.tube(
          'iron',
          [
            [x, 3.6, 0.1],
            [x, 3.72, 0.5],
          ],
          0.012,
          4,
        );
        b.lamp({ p: [x, 3.55, 0.55], c: [1, 0.6, 0.28], i: 2.4, r: 0.06, halo: 0.4 });
        b.lathe(
          'iron',
          x,
          3.52,
          0.52,
          [
            [0.09, 0],
            [0.03, 0.12],
            [0.01, 0.18],
          ],
          8,
        );
      }
      // awning
      b.quad('cloth', [0.5, 2.55, 1.9], [6.2, 0, 0], [0, 0.55, -1.86], { col: [0.86, 0.8, 0.66], tess: 0.3 });
      for (let i = 0; i < 12; i++)
        b.quad('cloth', [0.5 + i * 0.5167 + 0.02, 2.33, 1.9], [0.47, 0, 0], [0, 0.22, 0], {
          col: i % 2 ? [0.52, 0.12, 0.08] : [0.86, 0.8, 0.66],
          tess: 1,
        });
      for (const x of [0.6, 6.6])
        b.tube(
          'iron',
          [
            [x, 2.55, 1.88],
            [x, 2.6, 0.05],
          ],
          0.014,
          4,
        );
    });
  });
  // menu easel
  b.at(-7.1, 0, 1.9, Math.PI + 0.35, () => {
    b.at(0, 0, 0, 0, () => {
      sign(b, 'menu', 0, 0.78, 0.02, 0.72);
      for (const s of [-1, 1]) {
        b.tube(
          'timber',
          [
            [s * 0.36, 0, 0.03],
            [s * 0.33, 1.38, 0],
          ],
          0.022,
          4,
        );
        b.tube(
          'timber',
          [
            [s * 0.34, 0, -0.45],
            [s * 0.33, 1.34, 0],
          ],
          0.018,
          4,
        );
      }
      b.quad('timber', [0.36, 0.27, 0.012], [-0.72, 0, 0], [0, 1.02, 0], {});
    });
  });
  b.solid(-7.1, 1.7, 0.8, 0.6);
  // street plaque, pharmacy, poster, notice
  b.at(4.66, 0, -2.0, -Math.PI / 2, () => {
    b.box('trim', 0.62, 2.72, 0.02, 0.8, 0.44, 0.05, { col: [0.7, 0.7, 0.7] });
    sign(b, 'plaque', 0.62, 2.72, 0.05, 0.74);
  });
  b.at(4.62, 0, 9.65, -Math.PI / 2, () => {
    b.box('paint', 3.6, 3.02, 0.1, 2.5, 0.64, 0.12, { col: [0.7, 0.75, 0.7] });
    sign(b, 'ljekarna', 3.6, 3.02, 0.165, 2.42, { k: 1.15 });
    b.box('iron', 0.15, 3.7, 0.55, 0.05, 0.05, 1.0);
    for (const s of [-1, 1])
      b.at(0.15 + s * 0.03, 3.35, 0.75, (s * Math.PI) / 2, () => {
        b.quad('bulb', [-0.24, -0.08, 0.02], [0.48, 0, 0], [0, 0.16, 0], { col: [0.15, 3.2, 0.9], emit: [0.1, 2.2, 0.6] });
        b.quad('bulb', [-0.08, -0.24, 0.021], [0.16, 0, 0], [0, 0.48, 0], { col: [0.15, 3.2, 0.9], emit: [0.1, 2.2, 0.6] });
      });
    b.lamp({ p: [0.15, 3.35, 0.8], c: [0.1, 1, 0.35], i: 3.2, r: 0.2, halo: 0.9 });
  });
  b.at(-4.66, 0, 14.6, Math.PI / 2, () => {
    b.box('timber', 0.9, 1.62, 0.03, 0.98, 1.32, 0.05);
    sign(b, 'poster', 0.9, 1.62, 0.062, 0.84);
  });
  // laundry and cables across the street
  laundry(b, [-4.6, 6.9, 13.4], [4.6, 7.2, 12.6], rng);
  laundry(b, [-4.6, 7.4, 23.6], [4.6, 6.7, 24.2], rng);
  laundry(b, [-4.6, 6.5, -19.6], [4.6, 7.1, -18.8], rng);
  for (const z of [20, 9, -16.4, -24]) b.cable('iron', [-4.7, 8.2 + (z % 3) * 0.3, z], [4.7, 8.6, z - 1.2], 0.35, 0.012, 10);
  // string lights over the square, konoba to the corner lamp
  {
    const A: V3 = [-5.6, 5.0, 4.4],
      ends: V3[] = [
        [-14.6, 4.4, -12.6],
        [-5.0, 4.8, -14.7],
        [-20.5, 4.0, -6],
      ];
    for (const E of ends) {
      b.cable('iron', A, E, 1.1, 0.008, 26);
      for (let i = 1; i < 14; i++) {
        const t = i / 14;
        const p: V3 = [A[0] + (E[0] - A[0]) * t, A[1] + (E[1] - A[1]) * t - 4.4 * t * (1 - t) - 0.07, A[2] + (E[2] - A[2]) * t];
        b.lathe(
          'bulb',
          p[0],
          p[1],
          p[2],
          [
            [0.001, -0.045],
            [0.034, -0.01],
            [0.03, 0.03],
            [0.01, 0.05],
          ],
          6,
          { col: [7, 3.6, 1.3] },
        );
        b.lamp({ p, c: [1, 0.56, 0.22], i: 0.55, r: 0.04, halo: 0.34 });
      }
    }
    b.tube(
      'iron',
      [
        [-20.5, 0, -6],
        [-20.5, 4.1, -6],
      ],
      0.04,
      6,
    );
  }
  // greenery
  for (const [x, z, s, t] of [
    [4.15, 20.2, 1.2, 1],
    [4.2, 15.0, 1, 0],
    [-4.2, 19.6, 1.1, 1],
    [-4.25, 12.4, 1, 0],
    [4.2, 0.4, 1.3, 1],
    [4.2, -5.2, 1, 0],
    [4.15, -11.8, 1.2, 1],
    [-4.2, -16.6, 1.2, 1],
    [-6.4, 3.9, 1.3, 1],
    [-12.2, 3.95, 1.3, 1],
    [-4.2, -23.4, 1, 0],
    [4.2, -19.2, 1, 0],
  ] as const) {
    pot(b, x, z, s, rng, FLOWERS, !!t);
    b.solid(x, z, 0.4, 0.4);
  }
  // vine over the arch house, bougainvillea on the stone house
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    plant(
      b,
      4.55,
      2.9 + Math.sin(t * 5) * 0.5 + t * 3.8,
      5.4 + t * 3.2,
      0.1,
      0.42,
      rng,
      [
        [0.72, 0.06, 0.42],
        [0.8, 0.12, 0.52],
      ],
      46,
      0.8,
    );
  }
  for (const [x, z] of [
    [-6, -14.0],
    [-9.4, -14.1],
  ]) {
    b.box('timber', x, 0.35, z, 1.3, 0.06, 0.4, { col: [2, 1.7, 1.4] });
    for (const s of [-0.5, 0.5]) b.box('trim', x + s, 0.17, z, 0.12, 0.34, 0.36);
    b.solid(x, z, 1.3, 0.5);
  }
  // crates and nets by the water
  for (const [x, z, r] of [
    [-20.4, -10.2, 0.3],
    [-20.2, -11.0, 1.2],
    [-20.5, 0.4, 0.1],
  ])
    b.at(x, 0, z, r, () => {
      for (let i = 0; i < 4; i++)
        for (const s of [-1, 1]) {
          b.box('timber', 0, 0.08 + i * 0.1, s * 0.28, 0.7, 0.075, 0.02, { col: [2, 1.7, 1.4], tess: 3 });
          b.box('timber', s * 0.34, 0.08 + i * 0.1, 0, 0.02, 0.075, 0.56, { col: [2, 1.7, 1.4], tess: 3 });
        }
      b.box('timber', 0, 0.03, 0, 0.68, 0.02, 0.54, { col: [1.4, 1.2, 1] });
    });
  void wallLamp;
  void lantern;
  return {
    id: 'rovinj',
    b,
    spawn: { p: [0.9, 0, 21.5], yaw: 0.1, pitch: 0.02 },
    bounds: [-21.6, -33.6, 4.45, 27.5],
    sky: 'dusk',
    sun: { az: 296, el: 7.7, c: [1, 0.47, 0.17], i: 10 },
    amb: { up: [0.42, 0.52, 0.82], hor: [1.05, 0.72, 0.5], down: [0.1, 0.08, 0.07] },
    fog: { c: [0.8, 0.47, 0.28], d: 0.0042, h: 0.045, sun: 1.5 },
    exposure: 0.86,
    rain: 0,
    snow: 0,
    reflect: 0,
    grade: { lift: [0.004, 0.002, 0.012], gain: [1.06, 1.0, 0.93], sat: 1.1, con: 1.08, bloom: 0.16 },
    step: 'wet',
    probe: [-3, 2.4, -2],
    birds: 14,
    dust: 1,
    evidence: [
      { id: 'plaque', p: [4.6, 2.72, -1.38], r: 0.5, cam: [2.7, 2.1, -1.5], needs: 'language' },
      { id: 'menu', p: [-7.1, 0.8, 1.88], r: 0.6, cam: [-6.7, 1.15, 0.75], needs: 'language' },
      { id: 'plate', p: [3.17, 0.45, 6.94], r: 0.5, cam: [2.5, 0.75, 8.1], needs: 'language' },
      { id: 'tower', p: [10, 62, -150], r: 14, cam: [1.2, 2.2, -4], needs: 'distance' },
      { id: 'sunset', p: [-260, 8, -128], r: 34, cam: [-15, 1.9, -5], needs: 'distance' },
      { id: 'boat', p: [-24.6, 0.2, -3.0], r: 1.6, cam: [-20.6, 1.7, -0.6], needs: 'colour' },
      { id: 'bells', p: [10, 58, -150], r: 0, cam: [0, 0, 0], needs: 'sound' },
    ],
    anchors: [
      { band: 'form', p: [-3.0, 1.35, 13.2] },
      { band: 'colour', p: [2.6, 1.5, 3.2] },
      { band: 'language', p: [3.9, 1.6, -5.6] },
      { band: 'distance', p: [-18.6, 1.4, -5.2] },
      { band: 'sound', p: [-1.0, 1.6, -26.5] },
    ],
    sounds: [
      { id: 'sea', p: [-24, -1, -5], gain: 0.9, ref: 7, loop: true },
      { id: 'gulls', p: [-40, 14, -20], gain: 0.55, ref: 20, every: [9, 22] },
      { id: 'murmur', p: [-8, 1.6, 6], gain: 0.42, ref: 4, loop: true },
      { id: 'drip', p: [4.2, 2, 14], gain: 0.4, ref: 2, loop: true },
      { id: 'drip', p: [-4.3, 2, 20], gain: 0.3, ref: 2, loop: true },
      { id: 'bells', p: [10, 50, -90], gain: 1.1, ref: 60, band: 'sound', every: [26, 40] },
      { id: 'swifts', p: [0, 18, 0], gain: 0.35, ref: 14, every: [7, 15] },
    ],
    reveal: { from: [-2.4, 1.9, 9], to: [-9, 26, 22], look: [2, 9, -50] },
  };
}
/** a town house as seen from across the water: body, tiled roof, windows and shutters */
function farHouse(b: Builder, r: Rng, w: number, d: number, h: number, c: RGB, sea = false) {
  b.box('vista', 0, h / 2, 0, w, h, d, { col: c, tess: 2.4, faces: 'xXZz' });
  const rs = 1.35;
  b.quad('roof', [-w / 2 - 0.3, h, d / 2 + 0.3], [w + 0.6, 0, 0], [0, rs, -d / 2 - 0.3], { tess: 2.5, uvs: 0.7 });
  b.quad('roof', [w / 2 + 0.3, h, -d / 2 - 0.3], [-w - 0.6, 0, 0], [0, rs, d / 2 + 0.3], { tess: 2.5, uvs: 0.7 });
  b.tris(
    'vista',
    [
      [-w / 2, h, d / 2],
      [0, h, 0],
      [-w / 2, h + rs, 0],
    ],
    { col: c },
  );
  b.tris(
    'vista',
    [
      [-w / 2, h + rs * 0.98, 0],
      [-w / 2, h, -d / 2],
      [-w / 2, h, d / 2],
    ],
    { col: c },
  );
  b.tris(
    'vista',
    [
      [w / 2, h + rs * 0.98, 0],
      [w / 2, h, d / 2],
      [w / 2, h, -d / 2],
    ],
    { col: c },
  );
  const n = Math.floor(w / 2.1),
    fl = Math.floor(h / 2.9);
  for (let f = 0; f < fl; f++)
    for (let i = 0; i < n; i++) {
      const X = -w / 2 + ((i + 0.5) * w) / n - 0.45,
        Y = f * 2.9 + 1;
      const lit = r.chance(0.3) ? r.r(0.5, 1.3) : 0;
      b.quad('window', [X, Y, d / 2 + 0.02], [0.9, 0, 0], [0, 1.3, 0], {
        col: [1, 0.6, 0.26],
        a: lit,
        tess: 9,
        uv: [0, 0, 0.9, 1.3],
        emit: lit ? [1.2, 0.7, 0.3] : undefined,
      });
      const sc = mul(r.pick(SHUT), 0.9);
      for (const s of [-0.62, 1.0]) b.quad('shutter', [X + s, Y, d / 2 + 0.03], [0.5, 0, 0], [0, 1.3, 0], { col: sc, tess: 9 });
    }
  b.box('vista', w * 0.2, h + 1.3, -0.5, 0.6, 1.5, 0.5, { col: c, tess: 9 });
  if (sea) {
    b.box('stone', 0, 1.6, d / 2 + 0.12, w, 3.2, 0.3, { faces: 'Zy', tess: 2 });
    for (const s of [-1, 1]) {
      const n = Math.floor(d / 2.4);
      for (let f = 1; f < Math.floor(h / 2.9); f++)
        for (let i = 0; i < n; i++)
          if (r.chance(0.88)) {
            const lit = r.chance(0.4) ? r.r(0.5, 1.2) : 0,
              Z = d / 2 - ((i + 0.5) * d) / n + 0.45,
              sc = mul(r.pick(SHUT), 0.9);
            b.quad('window', [s * (w / 2 + 0.02), f * 2.9 + 1, s * Z], [0, 0, -s * 0.9], [0, 1.3, 0], {
              col: [1, 0.6, 0.26],
              a: lit,
              tess: 9,
              uv: [0, 0, 0.9, 1.3],
            });
            for (const k of [0.62, -1.0])
              b.quad('shutter', [s * (w / 2 + 0.04), f * 2.9 + 1, s * (Z + k)], [0, 0, -s * 0.5], [0, 1.3, 0], { col: sc, tess: 9 });
          }
    }
  }
}
/** stone pine or cypress, for the slopes */
function pine(b: Builder, x: number, y: number, z: number, s: number, r: Rng, cyp = false) {
  const G = (): RGB => mul([0.085, 0.125, 0.038], r.r(0.7, 1.3));
  const tuft = (cx: number, cy: number, cz: number, rx: number, ry: number, n: number) => {
    b.lathe(
      'leaf',
      cx,
      cy,
      cz,
      [
        [0.001, -ry * 0.55],
        [rx * 0.75, -ry * 0.42],
        [rx * 0.96, 0],
        [rx * 0.7, ry * 0.6],
        [0.001, ry * 0.9],
      ],
      8,
      { col: G() },
    );
    for (let i = 0; i < n; i++) {
      const a = r.r(0, 6.283),
        e = r.r(-0.5, 1.4),
        q = r.r(0.35, 0.75) * s;
      const u: V3 = [r.r(-1, 1), r.r(-0.5, 0.5), r.r(-1, 1)],
        l = Math.hypot(...u);
      b.quad(
        'leaf',
        [cx + Math.cos(a) * Math.cos(e) * rx * 0.95, cy + Math.sin(e) * ry * 0.85, cz + Math.sin(a) * Math.cos(e) * rx * 0.95],
        [(u[0] / l) * q, (u[1] / l) * q, (u[2] / l) * q],
        [r.r(-0.3, 0.3) * q, q, r.r(-0.3, 0.3) * q],
        { col: G(), tess: 9 },
      );
    }
  };
  if (cyp) {
    b.lathe(
      'leaf',
      x,
      y,
      z,
      [
        [0.2, 0],
        [0.75 * s, 0.8 * s],
        [0.85 * s, 2.6 * s],
        [0.55 * s, 5.6 * s],
        [0.001, 8.4 * s],
      ],
      8,
      { col: G() },
    );
    for (let i = 0; i < 34; i++) {
      const t = r.next(),
        a = r.r(0, 6.283),
        q = r.r(0.3, 0.55) * s,
        R = 0.85 * s * (1 - t * t);
      b.quad(
        'leaf',
        [x + Math.cos(a) * R, y + (0.8 + t * 6.6) * s, z + Math.sin(a) * R],
        [Math.sin(a) * q, 0, -Math.cos(a) * q],
        [0, q * 1.7, 0],
        { col: G(), tess: 9 },
      );
    }
    return;
  }
  const H = 4.6 * s,
    lx = r.r(-0.6, 0.6),
    lz = r.r(-0.6, 0.6);
  b.tube(
    'timber',
    [
      [x, y, z],
      [x + lx * 0.3, y + H * 0.5, z + lz * 0.3],
      [x + lx, y + H, z + lz],
    ],
    0.19 * s,
    5,
  );
  const n = 4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + r.r(-0.4, 0.4),
      R = i ? 1.5 * s : 0;
    tuft(
      x + lx + Math.cos(a) * R,
      y + H + r.r(-0.3, 0.5) * s + (i ? 0 : 0.6 * s),
      z + lz + Math.sin(a) * R,
      r.r(1.7, 2.3) * s,
      r.r(0.9, 1.25) * s,
      16,
    );
  }
}
/** Church of St Euphemia, massed from published dimensions: nave c. 51 x 30 m, tower c. 60 m, statue on top */
function church(b: Builder, x: number, y: number, z: number) {
  b.at(x, y, z, 0.12, () => {
    const c: RGB = [1.02, 0.96, 0.86];
    const w = 7.4;
    b.box('stone', 0, 17, 0, w, 34, w, { tess: 1.6, faces: 'xXzZ', uvs: 0.5, col: [1.05, 0.98, 0.88] });
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        b.box('trim', ((s * w) / 2) * 0.93, 17, ((t * w) / 2) * 0.93, 0.9, 34, 0.9, { tess: 2.4, col: c, faces: 'xXzZ' });
    for (const s of [-1.9, 0, 1.9])
      for (const [dx, dz] of [
        [s, w / 2 + 0.05],
        [s, -w / 2 - 0.05],
      ])
        b.box('trim', dx, 17, dz, 0.5, 34, 0.2, { tess: 3, col: c, faces: 'xXzZ' });
    for (const s of [-1.9, 0, 1.9])
      for (const e of [-1, 1]) b.box('trim', e * (w / 2 + 0.05), 17, s, 0.2, 34, 0.5, { tess: 3, col: c, faces: 'xXzZ' });
    const cor = (yy: number, k: number, h = 0.7) => b.box('trim', 0, yy, 0, w + k, h, w + k, { col: c, tess: 2 });
    cor(34.2, 0.9);
    cor(35, 1.5, 0.5);
    // belfry: open arcade
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      b.box('trim', sx * 3.0, 38.6, sz * 3.0, 1.2, 6.8, 1.2, { col: c, tess: 1.5 });
    for (const s of [-1.05, 1.05])
      for (const e of [-1, 1]) {
        b.lathe(
          'trim',
          s,
          35.2,
          e * 3.1,
          [
            [0.36, 0],
            [0.27, 0.3],
            [0.25, 4.7],
            [0.4, 5.0],
          ],
          8,
          { col: c },
        );
        b.lathe(
          'trim',
          e * 3.1,
          35.2,
          s,
          [
            [0.36, 0],
            [0.27, 0.3],
            [0.25, 4.7],
            [0.4, 5.0],
          ],
          8,
          { col: c },
        );
      }
    for (const e of [-1, 1]) {
      b.box('trim', 0, 41.2, e * 3.1, 6, 1.7, 0.9, { col: c });
      b.box('trim', e * 3.1, 41.2, 0, 0.9, 1.7, 6, { col: c });
    }
    b.box('dark', 0, 38.5, 0, 3.0, 6, 3.0, { col: [0.6, 0.5, 0.4] });
    for (const [bx, bz] of [
      [-1.2, 1.9],
      [1.2, 1.9],
      [0, -1.9],
    ])
      b.lathe(
        'brushed',
        bx,
        37.6,
        bz,
        [
          [0.78, 0],
          [0.6, 0.4],
          [0.5, 1],
          [0.3, 1.35],
          [0.001, 1.4],
        ],
        12,
        { col: [0.75, 0.5, 0.25] },
      );
    cor(42.4, 1.0);
    cor(43.0, 1.7, 0.5);
    b.box('stone', 0, 45.4, 0, 6.0, 4.4, 6.0, { col: [1.05, 0.98, 0.88], tess: 1.6 });
    for (const e of [0, 1, 2, 3]) b.at(0, 45.4, 0, (e * Math.PI) / 2, () => sign(b, 'clockR', 0, 0, 3.05, 2.9));
    b.box('trim', 0, 47.8, 0, 6.8, 0.5, 6.8, { col: c });
    // pyramid spire, copper statue
    const s = 3.1,
      T: V3 = [0, 58.6, 0],
      P: V3[] = [
        [-s, 48, s],
        [s, 48, s],
        [s, 48, -s],
        [-s, 48, -s],
      ];
    for (let i = 0; i < 4; i++) b.tris('roof', [P[i], P[(i + 1) % 4], T], { col: [1.0, 1.05, 1.0] });
    b.lathe(
      'brushed',
      0,
      58.4,
      0,
      [
        [0.42, 0],
        [0.5, 0.4],
        [0.2, 0.8],
      ],
      10,
      { col: [0.9, 0.62, 0.3] },
    );
    b.lathe(
      'brushed',
      0,
      59.1,
      0,
      [
        [0.55, 0],
        [0.48, 0.9],
        [0.34, 1.9],
        [0.42, 2.6],
        [0.36, 3.0],
        [0.14, 3.25],
        [0.2, 3.5],
        [0.19, 3.75],
        [0.001, 3.95],
      ],
      10,
      { col: [0.45, 0.75, 0.62] },
    );
    b.tube(
      'brushed',
      [
        [0.3, 61.8, 0],
        [1.0, 62.2, 0.1],
        [1.3, 63.1, 0.1],
      ],
      0.09,
      6,
      { col: [0.45, 0.75, 0.62] },
    );
    // nave
    b.at(14, 0, 4, 0, () => {
      const W = 20,
        D = 40,
        H = 14;
      b.box('vista', 0, H / 2, 0, W, H, D, { col: [0.98, 0.9, 0.76], tess: 3, faces: 'xXzZ' });
      b.box('stone', 0, -5, 0, W + 0.8, 10.2, D + 0.8, { tess: 3, faces: 'xXzZY' });
      b.quad('roof', [-W / 2 - 0.6, H, D / 2 + 0.5], [W / 2 + 0.6, 5, 0], [0, 0, -D - 1], { tess: 3 });
      b.quad('roof', [0, H + 5, D / 2 + 0.5], [W / 2 + 0.6, -5, 0], [0, 0, -D - 1], { tess: 3 });
      b.tris(
        'vista',
        [
          [-W / 2, H, D / 2],
          [W / 2, H, D / 2],
          [0, H + 4.9, D / 2],
        ],
        { col: [0.98, 0.9, 0.76] },
      );
      b.box('trim', 0, H, D / 2, W + 1, 0.6, 0.8);
      for (const q of [-7.5, -2.6, 2.6, 7.5]) b.box('trim', q, H / 2, D / 2 + 0.15, 1, H, 0.4, { tess: 3 });
      b.quad('window', [-1.4, 8, D / 2 + 0.3], [2.8, 0, 0], [0, 3, 0], { a: 0.5, col: [1, 0.6, 0.3], tess: 4 });
      for (let i = 0; i < 5; i++)
        b.quad('window', [-W / 2 - 0.05, 8.4, D / 2 - 5 - i * 7.4], [0, 0, 2.2], [0, 3.2, 0], { a: 0.35, col: [1, 0.6, 0.3], tess: 4 });
    });
  });
}

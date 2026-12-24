// Reusable architecture and props. Everything is built from the Builder primitives at load time.
import { Builder, Rng, add, type RGB, type V3 } from '../engine/builder.ts';
import { signUV } from './signs.ts';

export interface Evidence {
  id: string;
  p: V3;
  r: number;
  cam: V3;
  needs?: 'form' | 'colour' | 'language' | 'distance' | 'sound';
  hidden?: boolean;
}
export interface Anchor {
  band: 'form' | 'colour' | 'language' | 'distance' | 'sound';
  p: V3;
}
export interface Sound {
  id: string;
  p: V3;
  gain: number;
  ref: number;
  loop?: boolean;
  band?: string;
  every?: [number, number];
}
export interface World {
  id: string;
  b: Builder;
  spawn: { p: V3; yaw: number; pitch?: number };
  bounds: [number, number, number, number];
  circle?: [number, number];
  stations?: { id: string; p: V3; r: number; label: string; hint: string }[];
  floor?: (x: number, z: number) => number;
  sun?: { az: number; el: number; c: RGB; i: number };
  amb: { up: RGB; hor: RGB; down: RGB };
  sky: 'dusk' | 'city' | 'arctic' | 'hq';
  fog: { c: RGB; d: number; h: number; sun: number };
  exposure: number;
  key?: number;
  rain: number;
  snow: number;
  reflect: number | null;
  grade: { lift: RGB; gain: RGB; sat: number; con: number; bloom: number };
  evidence: Evidence[];
  anchors: Anchor[];
  sounds: Sound[];
  steam?: V3[];
  birds?: number;
  dust?: number;
  step: 'stone' | 'wet' | 'snow' | 'hard';
  probe: V3;
  reveal: { from: V3; to: V3; look: V3 };
}
export const mul = (c: RGB, k: number): RGB => [c[0] * k, c[1] * k, c[2] * k];

/** put a sign from the atlas on the local z plane, centred at x,y, given width */
export function sign(
  b: Builder,
  id: string,
  x: number,
  y: number,
  z: number,
  w: number,
  o: { mat?: string; k?: number; bake?: number; back?: boolean; h?: number; lit?: number } = {},
) {
  const { uv, s, ar } = signUV(id);
  const h = o.h ?? w / ar;
  const k = o.k ?? 1;
  const e = s.glow ? mul(s.glow, (o.bake ?? 1) * k * 1.5) : undefined;
  b.quad(o.mat ?? (s.sheet === 'neon' ? 'neon' : 'sign'), [x - w / 2, y - h / 2, z], [w, 0, 0], [0, h, 0], {
    uv,
    col: [k, k, k],
    a: 1 + (o.lit ?? 0),
    emit: e,
    tess: 1.2,
  });
  if (o.back)
    b.quad(o.mat ?? (s.sheet === 'neon' ? 'neon' : 'sign'), [x + w / 2, y - h / 2, z - 0.16], [-w, 0, 0], [0, h, 0], {
      uv,
      col: [k, k, k],
      emit: e,
      tess: 1.2,
    });
}
/** window glass with a light level behind it (alpha channel) */
export const glass = (b: Builder, x: number, y: number, z: number, w: number, h: number, lit: number, col: RGB = [1, 0.62, 0.28]) =>
  b.quad('window', [x, y, z], [w, 0, 0], [0, h, 0], {
    col,
    a: lit,
    tess: 2,
    uv: [0, 0, w, h],
    emit: lit > 0.05 ? mul(col, lit * 1.4) : undefined,
  });

export function shutters(b: Builder, x: number, y: number, w: number, h: number, col: RGB, open: number, rng: Rng) {
  const sw = w / 2;
  for (const s of [-1, 1]) {
    const px = s < 0 ? x : x + w;
    const ang = s * (open > 0.5 ? rng.r(-0.02, 0.1) : rng.r(1.45, 1.57));
    if (open < 0.5) {
      // closed: sit in the opening
      b.at(x + w / 2 + (s * sw) / 2, y, -0.05, 0, () => leaf(b, sw - 0.02, h, col));
      continue;
    }
    b.at(px, y, 0.05, -ang, () => b.at((s * sw) / 2, 0, 0, 0, () => leaf(b, sw - 0.02, h, col)));
  }
}
function leaf(b: Builder, w: number, h: number, col: RGB) {
  const t = 0.055,
    o = { col, tess: 2 };
  b.box('shutter', -w / 2 + t / 2, h / 2, 0, t, h, 0.04, o);
  b.box('shutter', w / 2 - t / 2, h / 2, 0, t, h, 0.04, o);
  for (const y of [t / 2, h * 0.5, h - t / 2]) b.box('shutter', 0, y, 0, w - t * 2, t, 0.04, { ...o, faces: 'ZYyz' });
  const n = Math.round(h / 0.075);
  for (let i = 0; i < n; i++) {
    const y = t + ((h - 2 * t) * i) / n;
    b.quad('shutter', [-w / 2 + t, y, 0.016], [w - 2 * t, 0, 0], [0, ((h - 2 * t) / n) * 1.05, -0.03], {
      col: mul(col, 0.86 + 0.1 * (i % 2)),
      tess: 3,
    });
  }
  b.quad('shutter', [w / 2, 0, -0.022], [-w, 0, 0], [0, h, 0], { col: mul(col, 0.6), tess: 2 });
}
export function trim(b: Builder, x: number, y: number, w: number, h: number, t = 0.16, d = 0.07, sill = true, mat = 'trim') {
  b.box(mat, x - t / 2, y + h / 2, d / 2 - 0.01, t, h, d, { faces: 'ZxX' });
  b.box(mat, x + w + t / 2, y + h / 2, d / 2 - 0.01, t, h, d, { faces: 'ZxX' });
  b.box(mat, x + w / 2, y + h + t / 2, d / 2, w + t * 2.2, t, d * 1.2, { faces: 'ZxXYy' });
  if (sill) b.box(mat, x + w / 2, y - 0.05, d * 0.9, w + t * 2.3, 0.1, d * 2.6, { faces: 'ZxXYy' });
}
export function lantern(b: Builder, x: number, y: number, z: number, s = 1, i = 9, c: RGB = [1, 0.52, 0.18]) {
  b.lathe(
    'bulb',
    x,
    y,
    z,
    [
      [0.085 * s, 0],
      [0.13 * s, 0.3 * s],
    ],
    6,
    { col: mul(c, 5.5), emit: mul(c, 0) },
  );
  b.lathe(
    'iron',
    x,
    y + 0.3 * s,
    z,
    [
      [0.17 * s, 0],
      [0.09 * s, 0.12 * s],
      [0.03 * s, 0.17 * s],
      [0.02 * s, 0.26 * s],
    ],
    6,
  );
  b.lathe(
    'iron',
    x,
    y - 0.05 * s,
    z,
    [
      [0.02 * s, -0.06 * s],
      [0.1 * s, 0.02 * s],
      [0.095 * s, 0.055 * s],
    ],
    6,
  );
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * 6.283;
    b.tube(
      'iron',
      [
        [x + Math.sin(a) * 0.09 * s, y, z + Math.cos(a) * 0.09 * s],
        [x + Math.sin(a) * 0.138 * s, y + 0.3 * s, z + Math.cos(a) * 0.138 * s],
      ],
      0.008 * s,
      4,
    );
  }
  b.lamp({ p: [x, y + 0.15 * s, z], c, i, r: 0.12 * s, halo: 1.1 * s });
}
export function wallLamp(b: Builder, x: number, y: number, i = 7) {
  b.tube(
    'iron',
    [
      [x, y + 0.5, 0.02],
      [x, y + 0.62, 0.3],
      [x, y + 0.62, 0.62],
    ],
    0.018,
    5,
  );
  b.tube(
    'iron',
    [
      [x, y + 0.15, 0.02],
      [x, y + 0.36, 0.22],
      [x, y + 0.6, 0.42],
    ],
    0.012,
    5,
  );
  b.box('iron', x, y + 0.35, 0.012, 0.09, 0.6, 0.02);
  lantern(b, x, y, 0.62, 0.9, i);
}
export function postLamp(b: Builder, x: number, z: number, h = 3.5, i = 14, two = false) {
  b.lathe(
    'iron',
    x,
    0,
    z,
    [
      [0.22, 0],
      [0.22, 0.12],
      [0.15, 0.18],
      [0.14, 0.5],
      [0.09, 0.62],
      [0.075, 0.7],
      [0.055, 1.1],
      [0.05, h - 0.35],
      [0.08, h - 0.3],
      [0.05, h - 0.22],
      [0.035, h],
    ],
    10,
  );
  b.solid(x, z, 0.4, 0.4);
  if (two) {
    b.tube(
      'iron',
      [
        [x - 0.42, h - 0.12, z],
        [x - 0.3, h + 0.06, z],
        [x, h - 0.08, z],
        [x + 0.3, h + 0.06, z],
        [x + 0.42, h - 0.12, z],
      ],
      0.02,
      5,
    );
    lantern(b, x - 0.45, h - 0.1, z, 1, i / 2);
    lantern(b, x + 0.45, h - 0.1, z, 1, i / 2);
  }
  lantern(b, x, h, z, 1.15, i);
}
export function flowerBox(b: Builder, x: number, y: number, z: number, w: number, rng: Rng, cols: RGB[]) {
  b.box('roof', x, y, z, w, 0.15, 0.17, { tess: 2, uvs: 0.3 });
  plant(b, x, y + 0.05, z, w * 0.5, 0.2, rng, cols, Math.round(w * 70));
}
export function plant(b: Builder, x: number, y: number, z: number, rx: number, rr: number, rng: Rng, cols: RGB[], n: number, droop = 0.6) {
  for (let i = 0; i < n; i++) {
    const a = rng.r(0, 6.283),
      e = rng.r(-0.3, 1.4),
      r = rr * rng.r(0.5, 1.25);
    const p: V3 = [
      x + rng.r(-rx, rx),
      y + Math.sin(e) * r - (rng.chance(0.35) ? rng.r(0, rr) * droop : 0),
      z + Math.cos(a) * Math.cos(e) * r + (Math.cos(a) > 0 ? 0.02 : 0),
    ];
    const fl = rng.chance(0.33),
      s = fl ? rng.r(0.022, 0.04) : rng.r(0.035, 0.07);
    const c: RGB = fl ? rng.pick(cols) : [rng.r(0.05, 0.11), rng.r(0.15, 0.27), rng.r(0.03, 0.06)];
    const u: V3 = [rng.r(-1, 1), rng.r(-0.5, 0.5), rng.r(-1, 1)],
      v: V3 = [rng.r(-0.6, 0.6), 1, rng.r(-0.6, 0.6)];
    const lu = Math.hypot(...u),
      lv = Math.hypot(...v);
    b.quad('leaf', p, [(u[0] / lu) * s, (u[1] / lu) * s, (u[2] / lu) * s], [(v[0] / lv) * s, (v[1] / lv) * s, (v[2] / lv) * s], {
      col: c,
      tess: 9,
    });
  }
}
export function pot(b: Builder, x: number, z: number, s: number, rng: Rng, cols: RGB[], tall = false) {
  b.lathe(
    'roof',
    x,
    0,
    z,
    [
      [0.14 * s, 0],
      [0.2 * s, 0.28 * s],
      [0.235 * s, 0.29 * s],
      [0.235 * s, 0.35 * s],
      [0.19 * s, 0.35 * s],
      [0.17 * s, 0.3 * s],
      [0.001, 0.3 * s],
    ],
    12,
    { uvs: 0.3 } as never,
  );
  plant(b, x, (tall ? 0.75 : 0.45) * s, z, 0.14 * s, (tall ? 0.42 : 0.27) * s, rng, cols, Math.round((tall ? 170 : 90) * s), 0.4);
}

export interface HouseOpt {
  w: number;
  d: number;
  fl: number;
  col: RGB;
  shut: RGB;
  ground: 'door' | 'arch' | 'shop' | 'plain';
  seed: number;
  fh?: number;
  stone?: boolean;
  balcony?: number;
  lamp?: number;
  cols?: RGB[];
  side?: string;
  lit?: number;
  roof?: 'eave' | 'gable';
}
/** Istrian town house. Local frame: front on z=0 facing +z, spans x 0..w, extends to z=-d */
export function house(b: Builder, o: HouseOpt) {
  const rng = new Rng(o.seed),
    fh = o.fh ?? 2.95,
    gh = 3.25,
    H = gh + fh * (o.fl - 1) + 0.35;
  const m = o.stone ? 'stone' : 'plaster';
  const cols: RGB[] = o.cols ?? [
    [0.75, 0.05, 0.07],
    [0.8, 0.12, 0.25],
    [0.85, 0.55, 0.6],
  ];
  const q = { col: o.col };
  const ops: { x: number; y: number; w: number; h: number; d?: number; rev?: string }[] = [];
  const nw = o.w > 7.9 ? 4 : o.w > 6.4 ? 3 : o.w > 4 ? 2 : 1;
  const ww = 0.92,
    wh = 1.45;
  const wins: { x: number; y: number; f: number }[] = [];
  for (let f = 1; f < o.fl; f++)
    for (let i = 0; i < nw; i++) {
      const x = (o.w * (i + 0.5)) / nw - ww / 2 + (rng.next() - 0.5) * 0.12,
        y = gh + fh * (f - 1) + 0.85;
      if (o.balcony === f && i === Math.floor(nw / 2)) {
        ops.push({ x, y: y - 0.8, w: ww, h: wh + 0.75, rev: 'trim' });
        wins.push({ x, y: -f, f });
      } else {
        ops.push({ x, y, w: ww, h: f === o.fl - 1 ? wh * 0.86 : wh, rev: 'trim' });
        wins.push({ x, y, f });
      }
    }
  let dx = o.w * rng.r(0.22, 0.4);
  if (o.ground === 'shop' || o.ground === 'arch') dx = o.w / 2 - 1.1;
  const dw = o.ground === 'door' ? 1.1 : 2.2,
    dh = o.ground === 'door' ? 2.35 : 2.55;
  if (o.ground !== 'plain') ops.push({ x: dx, y: 0.02, w: dw, h: dh, d: 0.34, rev: 'trim' });
  if (o.ground !== 'shop' && o.ground !== 'plain' && o.w > 4) {
    const x = o.ground === 'door' ? o.w - 1.7 : 0.45;
    if (o.ground !== 'arch' || o.w > 5.6) {
      ops.push({ x, y: 1.05, w: 0.85, h: 1.2, rev: 'trim' });
      wins.push({ x, y: 1.05, f: 0 });
    }
  }
  b.wall(m, o.w, H, ops, q);
  // sides, back, plinth
  const sd = o.side ?? 'xX';
  if (sd.includes('x')) b.quad(m, [0, 0, -o.d], [0, 0, o.d], [0, H, 0], { ...q, tess: 1 });
  if (sd.includes('X')) b.quad(m, [o.w, 0, 0], [0, 0, -o.d], [0, H, 0], { ...q, tess: 1 });
  b.quad(m, [o.w, 0, -o.d], [-o.w, 0, 0], [0, H, 0], { ...q, tess: 3 });
  let px = 0;
  const doorSpan = ops.filter(k => k.y < 0.5);
  for (const k of [...doorSpan, { x: o.w, w: 0 } as never]) {
    const e = (k as { x: number }).x - 0.17;
    if (e - px > 0.1) b.box('trim', (px + e) / 2, 0.33, 0.03, e - px, 0.66, 0.06, { faces: 'ZYxX' });
    px = (k as { x: number; w: number }).x + (k as { w: number }).w + 0.17;
  }
  for (const s of [0, 1])
    for (let y = 0.7; y < H - 0.5; y += 0.42) {
      const l = Math.round(y / 0.42) % 2 ? 0.42 : 0.27;
      b.box('trim', s ? o.w - l / 2 : l / 2, y + 0.2, 0.015, l, 0.395, 0.05, { faces: 'ZxXYy', tess: 2 });
    }
  for (const w of wins) {
    const lit = rng.chance(o.lit ?? 0.4) ? rng.r(0.25, 1) : 0;
    if (w.y < 0) {
      const y = gh + fh * (w.f - 1) + 0.05;
      trim(b, w.x, y, ww, wh + 0.75, 0.15, 0.06, false);
      glass(b, w.x, y, -0.2, ww, wh + 0.75, lit);
      mull(b, w.x, y, ww, wh + 0.75, 3);
      balcony(b, w.x + ww / 2, y - 0.1, 2.3, 0.8, rng, cols);
      shutters(b, w.x, y, ww, wh + 0.72, o.shut, 1, rng);
      continue;
    }
    const h = w.f === 0 ? 1.2 : w.f === o.fl - 1 ? wh * 0.86 : wh,
      wd = w.f === 0 ? 0.85 : ww;
    trim(b, w.x, w.y, wd, h, 0.14);
    const closed = w.f > 0 && rng.chance(0.24);
    if (!closed) {
      glass(b, w.x, w.y, -0.2, wd, h, lit);
      mull(b, w.x, w.y, wd, h, 2);
    }
    if (w.f === 0) {
      for (let i = 0; i < 5; i++)
        b.tube(
          'iron',
          [
            [w.x + (wd * (i + 0.5)) / 5, w.y, -0.05],
            [w.x + (wd * (i + 0.5)) / 5, w.y + h, -0.05],
          ],
          0.011,
          4,
        );
      b.tube(
        'iron',
        [
          [w.x, w.y + h * 0.5, -0.05],
          [w.x + wd, w.y + h * 0.5, -0.05],
        ],
        0.011,
        4,
      );
    } else {
      shutters(b, w.x, w.y, wd, h, o.shut, closed ? 0 : 1, rng);
      if (rng.chance(0.38)) flowerBox(b, w.x + wd / 2, w.y + 0.08, 0.18, wd * 0.95, rng, cols);
    }
  }
  if (o.ground === 'door') {
    trim(b, dx, 0, dw, dh, 0.19, 0.09, false);
    door(b, dx, 0, dw, dh, -0.3, mul(o.shut, 0.9));
    b.box('trim', dx + dw / 2, 0.06, 0.16, dw + 0.5, 0.12, 0.46, { faces: 'ZYxX' });
  }
  if (o.ground === 'arch' || o.ground === 'shop') {
    trim(b, dx, 0, dw, dh, 0.22, 0.1, false);
    if (o.ground === 'arch') {
      door(b, dx, 0, dw / 2, dh, -0.3, mul(o.shut, 0.9));
      door(b, dx + dw / 2, 0, dw / 2, dh, -0.3, mul(o.shut, 0.9));
    } else {
      glass(b, dx, 0.5, -0.3, dw, dh - 0.5, 1.15, [1, 0.6, 0.26]);
      b.box('door', dx + dw / 2, 0.26, -0.28, dw, 0.5, 0.06, { col: mul(o.shut, 0.8) });
      for (const t of [0, 0.333, 0.667, 1]) b.box('door', dx + dw * t, dh / 2, -0.28, 0.07, dh, 0.07, { col: mul(o.shut, 0.8) });
      b.box('door', dx + dw / 2, dh * 0.8, -0.28, dw, 0.06, 0.07, { col: mul(o.shut, 0.8) });
      b.lamp({ p: [dx + dw / 2, 1.9, -0.1], c: [1, 0.55, 0.22], i: 5, r: 0.3, halo: 0 });
    }
  }
  // cornice, gutter, roof
  b.box('trim', o.w / 2, H - 0.1, 0.09, o.w, 0.2, 0.22, { faces: 'ZyY' });
  b.box('trim', o.w / 2, H - 0.27, 0.05, o.w, 0.1, 0.14, { faces: 'Zy' });
  const rise = 0.3,
    ev = 0.46;
  const dd = o.d + ev * 2;
  const pk = H + (rise * dd) / 2;
  b.quad('roof', [-0.05, H, ev], [o.w + 0.1, 0, 0], [0, pk - H, -dd / 2], { tess: 1.2 });
  b.quad('roof', [o.w + 0.05, H, -o.d - ev], [-o.w - 0.1, 0, 0], [0, pk - H, dd / 2], { tess: 1.6 });
  b.quad('trim', [-0.05, H - 0.02, 0], [o.w + 0.1, 0, 0], [0, 0, ev].map((v, i) => (i === 2 ? v : v)) as V3, {
    tess: 1.5,
    col: [0.5, 0.42, 0.36],
  });
  for (let x = 0.02; x < o.w; x += 0.21) {
    b.lathe2(x + 0.09, H - 0.015, ev + 0.015);
  }
  b.tris(
    m,
    [
      [0, H, ev],
      [0, H, -o.d - ev],
      [0, pk, -o.d / 2],
    ]
      .map(v => v as V3)
      .reverse(),
    q,
  );
  b.tris(
    m,
    [
      [o.w, H, ev],
      [o.w, H, -o.d - ev],
      [o.w, pk, -o.d / 2],
    ].map(v => v as V3),
    q,
  );
  b.tube(
    'iron',
    [
      [0.02, H - 0.03, ev + 0.06],
      [o.w, H - 0.05, ev + 0.06],
    ],
    0.055,
    6,
    { col: [2.6, 1.9, 1.5] },
  );
  const gx = rng.chance(0.5) ? 0.3 : o.w - 0.3;
  b.tube(
    'iron',
    [
      [gx, H - 0.06, ev + 0.05],
      [gx, H - 0.5, 0.12],
      [gx, 0.1, 0.12],
    ],
    0.042,
    6,
    { col: [2.6, 1.9, 1.5] },
  );
  for (let k = 0; k < rng.i(1, 2); k++) {
    const cx = rng.r(0.8, o.w - 0.8),
      cz = -rng.r(1, o.d * 0.45),
      cy = H + rise * (ev - cz);
    b.box(m, cx, cy + 0.5, cz, 0.55, 1.6, 0.42, q);
    b.box('trim', cx, cy + 1.32, cz, 0.72, 0.09, 0.58);
    for (const s of [-0.17, 0.17]) b.box('roof', cx + s, cy + 1.48, cz, 0.1, 0.24, 0.4);
    b.quad('roof', [cx - 0.38, cy + 1.6, cz + 0.3], [0.76, 0, 0], [0, 0.16, -0.3], { tess: 2 });
    b.quad('roof', [cx + 0.38, cy + 1.6, cz - 0.3], [-0.76, 0, 0], [0, 0.16, 0.3], { tess: 2 });
  }
  if (o.lamp !== undefined) wallLamp(b, o.lamp, 3.35);
  b.solid(o.w / 2, -o.d / 2, o.w, o.d + 0.1);
}
const mull = (b: Builder, x: number, y: number, w: number, h: number, n: number) => {
  const c: RGB = [0.62, 0.6, 0.55];
  for (const t of [0.02, 0.5, 0.98]) b.box('door', x + w * t, y + h / 2, -0.18, 0.055, h, 0.04, { col: c, faces: 'ZxX', tess: 3 });
  for (let i = 0; i <= n; i++) b.box('door', x + w / 2, y + (h * i) / n, -0.18, w, 0.05, 0.04, { col: c, faces: 'ZYy', tess: 3 });
};
export function door(b: Builder, x: number, y: number, w: number, h: number, z: number, col: RGB) {
  b.quad('door', [x, y, z], [w, 0, 0], [0, h, 0], { col });
  for (const [a, c] of [
    [0.12, 0.3],
    [0.4, 0.33],
    [0.76, 0.18],
  ]) {
    b.box('door', x + w / 2, y + h * (a + c / 2), z + 0.012, w * 0.72, h * c, 0.03, { col: mul(col, 0.9), faces: 'ZxXYy' });
    b.box('door', x + w / 2, y + h * (a + c / 2), z + 0.03, w * 0.54, h * c - 0.16, 0.03, { col, faces: 'ZxXYy' });
  }
  b.lathe(
    'brushed',
    x + w * 0.88,
    y + h * 0.44,
    z + 0.07,
    [
      [0.03, -0.03],
      [0.035, 0],
      [0.03, 0.03],
    ],
    8,
    { col: [1.6, 1.1, 0.5] },
  );
}
export function balcony(b: Builder, cx: number, y: number, w: number, d: number, rng: Rng, cols: RGB[]) {
  b.box('trim', cx, y, d / 2, w, 0.13, d, {});
  for (const s of [-0.7, 0.7]) b.box('trim', cx + s, y - 0.2, 0.22, 0.15, 0.28, 0.44, { faces: 'ZxXy' });
  const T: V3[] = [
    [cx - w / 2 + 0.04, y + 1, 0.02],
    [cx - w / 2 + 0.04, y + 1, d - 0.04],
    [cx + w / 2 - 0.04, y + 1, d - 0.04],
    [cx + w / 2 - 0.04, y + 1, 0.02],
  ];
  b.tube('iron', T, 0.02, 5);
  b.tube(
    'iron',
    T.map(p => add(p, [0, -0.86, 0])),
    0.013,
    4,
  );
  const nb = Math.round(w / 0.115);
  for (let i = 0; i <= nb; i++) {
    const x = cx - w / 2 + 0.04 + ((w - 0.08) * i) / nb;
    b.tube(
      'iron',
      [
        [x, y + 0.06, d - 0.04],
        [x, y + 0.4, d + 0.02],
        [x, y + 1, d - 0.04],
      ],
      0.008,
      4,
    );
  }
  for (let i = 1; i < 6; i++)
    for (const s of [-1, 1])
      b.tube(
        'iron',
        [
          [cx + s * (w / 2 - 0.04), y + 0.06, (d * i) / 6],
          [cx + s * (w / 2 - 0.04), y + 1, (d * i) / 6],
        ],
        0.008,
        4,
      );
  flowerBox(b, cx, y + 0.82, d + 0.06, w * 0.8, rng, cols);
}
export function laundry(b: Builder, p: V3, q: V3, rng: Rng) {
  b.cable('iron', p, q, 0.28, 0.006, 14);
  const n = 7;
  for (let i = 1; i < n; i++) {
    if (rng.chance(0.15)) continue;
    const t = i / n,
      w = rng.r(0.38, 0.75),
      h = rng.r(0.5, 1.15);
    const x = p[0] + (q[0] - p[0]) * t,
      z = p[2] + (q[2] - p[2]) * t,
      y = p[1] + (q[1] - p[1]) * t - 0.28 * 4 * t * (1 - t);
    const c: RGB = rng.pick([
      [0.85, 0.84, 0.8],
      [0.82, 0.8, 0.74],
      [0.25, 0.38, 0.55],
      [0.7, 0.24, 0.2],
      [0.8, 0.68, 0.42],
      [0.9, 0.9, 0.9],
    ] as RGB[]);
    const L = Math.hypot(q[0] - p[0], q[2] - p[2]);
    const ux = (q[0] - p[0]) / L,
      uz = (q[2] - p[2]) / L;
    const NN = 7,
      MM = 6,
      ph = rng.r(0, 6),
      am = rng.r(0.03, 0.07);
    const f = (i: number, j: number): V3 => {
      const s = i / NN - 0.5,
        t = j / MM;
      const wv = Math.sin(s * 9 + ph + t * 1.5) * am * (1.1 - t) + Math.sin(s * 4.2 - ph) * am * 0.7 * (1 - t);
      return [
        x + ux * w * s * (1 - 0.06 * (1 - t)) - uz * wv,
        y - h * (1 - t) - Math.abs(s) * -0.03 * (1 - t) - (1 - t) * Math.sin(s * 7 + ph) * 0.012,
        z + uz * w * s + ux * wv + (1 - t) * 0.05,
      ];
    };
    const rows: V3[][] = [];
    for (let j = 0; j <= MM; j++) rows.push(Array.from({ length: NN + 1 }, (_, i) => f(i, j)));
    b.loft('cloth', rows, { open: true, col: c });
    for (const e of [-0.4, 0.4])
      b.box('timber', x + ux * w * e, y + 0.01, z + uz * w * e, 0.012, 0.06, 0.02, { col: [2.4, 2, 1.5], tess: 9 });
  }
}
export function table(b: Builder, x: number, z: number, ry: number, rng: Rng) {
  b.at(x, 0, z, ry, () => {
    b.lathe(
      'iron',
      0,
      0,
      0,
      [
        [0.24, 0],
        [0.22, 0.03],
        [0.03, 0.06],
        [0.025, 0.7],
      ],
      10,
    );
    b.lathe(
      'trim',
      0,
      0.7,
      0,
      [
        [0.36, 0],
        [0.36, 0.03],
        [0.001, 0.031],
      ],
      20,
      { col: [0.9, 0.9, 0.88] },
    );
    b.lathe(
      'bulb',
      0.1,
      0.73,
      0.05,
      [
        [0.03, 0],
        [0.035, 0.07],
        [0.02, 0.075],
      ],
      8,
      { col: [2.6, 1.05, 0.28] },
    );
    b.lamp({ p: [0.1, 0.86, 0.05], c: [1, 0.5, 0.15], i: 0.5, r: 0.05, halo: 0.25 });
    for (const a of [0, 2.2, 4.3]) b.at(Math.sin(a) * 0.72, 0, Math.cos(a) * 0.72, a + Math.PI + rng.r(-0.3, 0.3), () => chair(b));
    b.solid(0, 0, 0.9, 0.9);
  });
}
function chair(b: Builder) {
  const c: RGB = [2.2, 2.6, 2.4];
  for (const [x, z] of [
    [-0.19, -0.18],
    [0.19, -0.18],
    [-0.19, 0.18],
    [0.19, 0.18],
  ])
    b.tube(
      'iron',
      [
        [x * 1.1, 0, z * 1.15],
        [x, 0.45, z],
      ],
      0.012,
      4,
      { col: c },
    );
  b.box('shutter', 0, 0.46, 0, 0.42, 0.025, 0.4, { col: [0.42, 0.29, 0.17], tess: 3 });
  b.tube(
    'iron',
    [
      [-0.19, 0.45, -0.19],
      [-0.2, 0.85, -0.25],
      [0, 0.92, -0.27],
      [0.2, 0.85, -0.25],
      [0.19, 0.45, -0.19],
    ],
    0.013,
    5,
    { col: c },
  );
  for (let i = 0; i < 3; i++)
    b.box('shutter', 0, 0.58 + i * 0.1, -0.225 - i * 0.013, 0.37, 0.05, 0.015, { col: [0.42, 0.29, 0.17], tess: 3 });
}
/** superellipse ring in the xy plane at depth z */
export const ring = (cx: number, cy: number, z: number, rx: number, ry: number, n = 14, pw = 2.6): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 6.2832,
      c = Math.cos(a),
      s = Math.sin(a);
    return [cx + Math.sign(c) * Math.pow(Math.abs(c), 2 / pw) * rx, cy + Math.sign(s) * Math.pow(Math.abs(s), 2 / pw) * ry, z] as V3;
  });
export const wheel = (b: Builder, x: number, y: number, z: number, r: number, w: number, hub: RGB = [0.6, 0.6, 0.62]) => {
  // axle along x
  const n = 22;
  const P = (rr: number, xx: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (-i / n) * 6.2832;
      return [x + xx, y + Math.sin(a) * rr, z + Math.cos(a) * rr] as V3;
    });
  b.loft('rubber', [P(r * 0.66, -w / 2), P(r * 0.92, -w / 2), P(r, -w * 0.3), P(r, w * 0.3), P(r * 0.92, w / 2), P(r * 0.66, w / 2)], {
    flip: false,
  });
  b.loft('brushed', [P(0.001, -w * 0.3), P(r * 0.5, -w * 0.42), P(r * 0.66, -w * 0.5)], { col: hub, flip: false });
  b.loft('brushed', [P(r * 0.66, w * 0.5), P(r * 0.5, w * 0.42), P(0.001, w * 0.3)], { col: hub });
};
export function scooter(b: Builder, col: RGB) {
  // nose toward +z
  const c = { col };
  wheel(b, 0, 0.235, 0.62, 0.235, 0.1);
  wheel(b, 0, 0.235, -0.55, 0.235, 0.11);
  b.loft(
    'carpaint',
    [
      ring(0, 0.46, -0.94, 0.05, 0.07),
      ring(0, 0.5, -0.86, 0.16, 0.16),
      ring(0, 0.52, -0.62, 0.225, 0.21),
      ring(0, 0.53, -0.32, 0.21, 0.2),
      ring(0, 0.5, -0.1, 0.15, 0.17),
      ring(0, 0.44, -0.02, 0.11, 0.12),
    ],
    { ...c, caps: true },
  ); // tail
  b.loft(
    'carpaint',
    [
      ring(0, 0.26, -0.12, 0.17, 0.035, 12, 4),
      ring(0, 0.245, 0.12, 0.18, 0.03, 12, 4),
      ring(0, 0.25, 0.34, 0.18, 0.03, 12, 4),
      ring(0, 0.3, 0.44, 0.19, 0.05, 12, 4),
    ],
    { ...c, caps: true },
  ); // floor
  const sh = (y: number, z: number, w: number, d: number): V3[] =>
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * 6.2832;
      return [Math.cos(a) * w, y, z - Math.sin(a) * d + Math.cos(a) ** 2 * -0.05] as V3;
    });
  b.loft(
    'carpaint',
    [
      sh(0.28, 0.45, 0.19, 0.03),
      sh(0.45, 0.47, 0.215, 0.035),
      sh(0.68, 0.43, 0.215, 0.035),
      sh(0.84, 0.37, 0.15, 0.04),
      sh(0.92, 0.34, 0.07, 0.04),
    ],
    { ...c, caps: true },
  ); // leg shield
  b.loft(
    'carpaint',
    [ring(0, 0.42, 0.84, 0.02, 0.04), ring(0, 0.47, 0.76, 0.065, 0.1), ring(0, 0.49, 0.62, 0.085, 0.115), ring(0, 0.47, 0.48, 0.07, 0.1)],
    { ...c, caps: true },
  ); // front guard
  b.loft(
    'carpaint',
    [ring(0, 0.98, 0.22, 0.06, 0.05), ring(0, 1.0, 0.3, 0.11, 0.08), ring(0, 0.99, 0.4, 0.095, 0.075), ring(0, 0.985, 0.44, 0.07, 0.06)],
    { ...c, caps: true },
  );
  b.lathe(
    'brushed',
    0,
    0,
    0,
    [
      [0.001, 0],
      [0.001, 0],
    ],
    3,
  );
  b.loft(
    'window',
    [ring(0, 0.985, 0.435, 0.066, 0.066, 14, 2), ring(0, 0.985, 0.46, 0.05, 0.05, 14, 2), ring(0, 0.985, 0.466, 0.001, 0.001, 14, 2)],
    { col: [1, 0.9, 0.75], a: 0 },
  );
  b.tube(
    'brushed',
    [
      [-0.31, 1.01, 0.22],
      [-0.12, 1.03, 0.3],
      [0.12, 1.03, 0.3],
      [0.31, 1.01, 0.22],
    ],
    0.016,
    6,
  );
  for (const s of [-1, 1]) {
    b.tube(
      'rubber',
      [
        [s * 0.32, 1.01, 0.215],
        [s * 0.2, 1.02, 0.265],
      ],
      0.024,
      6,
    );
    b.tube(
      'brushed',
      [
        [s * 0.2, 1.03, 0.28],
        [s * 0.3, 1.22, 0.26],
      ],
      0.007,
      4,
    );
    b.loft('brushed', [ring(s * 0.31, 1.26, 0.25, 0.06, 0.045, 10, 2), ring(s * 0.31, 1.26, 0.27, 0.05, 0.035, 10, 2)], { caps: true });
  }
  b.loft(
    'leather',
    [
      ring(0, 0.77, -0.8, 0.06, 0.03),
      ring(0, 0.79, -0.7, 0.13, 0.055),
      ring(0, 0.8, -0.45, 0.135, 0.06),
      ring(0, 0.78, -0.18, 0.115, 0.055),
      ring(0, 0.74, -0.06, 0.07, 0.04),
    ],
    { caps: true, col: [3.6, 2.4, 1.5] },
  );
  b.tube(
    'brushed',
    [
      [-0.13, 0.74, -0.62],
      [-0.15, 0.8, -0.92],
      [0.15, 0.8, -0.92],
      [0.13, 0.74, -0.62],
    ],
    0.012,
    5,
  );
  b.tube(
    'brushed',
    [
      [0.13, 0.24, -0.35],
      [0.17, 0.22, -0.62],
      [0.17, 0.25, -0.88],
    ],
    0.032,
    8,
  );
  b.box('plastic', 0, 0.6, -0.935, 0.1, 0.06, 0.03, { col: [0.7, 0.02, 0.02] });
  b.tube(
    'iron',
    [
      [-0.12, 0.28, 0.05],
      [-0.26, 0.01, 0.1],
    ],
    0.012,
    4,
  );
  b.solid(0, -0.15, 0.5, 1.7);
}
export function boat(b: Builder, L: number, B: number, hull: RGB, trimc: RGB) {
  // flat-bottomed, bow toward +z, waterline y=0
  const N = 9,
    rows: V3[][] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      z = -L / 2 + L * t;
    const w =
      (B / 2) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, t * 1.18 - 0.3), 2.2)), 0.8) * (t < 0.1 ? 0.88 : 1) * (1 - Math.pow(t, 9));
    const sh = 0.46 + 0.34 * Math.pow(t, 3) + 0.05 * (1 - t);
    const bw = w * 0.72,
      by = -0.14 + 0.22 * Math.pow(t, 5);
    rows.push([
      [-w, sh, z],
      [-(w + bw) / 2 - 0.02, (sh + by) / 2, z],
      [-bw, by, z],
      [0, by - 0.01, z],
      [bw, by, z],
      [(w + bw) / 2 + 0.02, (sh + by) / 2, z],
      [w, sh, z],
    ]);
  }
  b.loft('paint', rows, { open: true, col: hull });
  const inner = rows.map(r => r.map(p => [p[0] * 0.93, p[1] + (p[1] < 0.2 ? 0.07 : -0.01), p[2]] as V3));
  b.loft('timber', inner, { open: true, flip: true, col: [2.2, 1.9, 1.6] });
  for (const s of [0, 6])
    b.tube(
      'timber',
      rows.map(r => add(r[s], [0, 0.015, 0])),
      0.032,
      5,
      { col: trimc },
    );
  b.quad('paint', [(B / 2) * 0.88, -0.14, -L / 2], [-B * 0.88, 0, 0], [0, 0.66, 0], { col: hull });
  for (const t of [0.22, 0.5, 0.74]) {
    const w = B * 0.8 * (t > 0.7 ? 0.62 : 1);
    b.box('timber', 0, 0.3, -L / 2 + L * t, w, 0.035, 0.24, { col: [2.6, 2.1, 1.6] });
  }
}
export function gull(b: Builder) {
  b.lathe(
    'plastic',
    0,
    0,
    0,
    [
      [0.001, 0],
      [0.001, 0.001],
    ],
    3,
  );
}
export function ridgeHill(seed: number) {
  const r = new Rng(seed);
  const o = Array.from({ length: 5 }, () => [r.r(0, 6.28), r.r(0.6, 1.4)]);
  return (t: number) => o.reduce((s, [p, f], i) => s + Math.sin(t * f * (i + 1) * 2.1 + p) / (i + 1.6), 0);
}

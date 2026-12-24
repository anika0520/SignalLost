// Walks every place on paper: can each carrier and clue be reached on foot from the start? usage (from web/): npx tsx ../tools/reach.mts
import { WORLDS } from '../web/src/world/index.ts';
for (const id of Object.keys(WORLDS)) {
  const w = (WORLDS as any)[id]();
  const [x0, z0, x1, z1] = w.bounds,
    R = 0.32,
    S = 0.15;
  const nx = Math.ceil((x1 - x0) / S),
    nz = Math.ceil((z1 - z0) / S);
  const blocked = (x: number, z: number) =>
    x < x0 || x > x1 || z < z0 || z > z1 || w.b.col.some((c: any) => x > c.x0 - R && x < c.x1 + R && z > c.z0 - R && z < c.z1 + R);
  const seen = new Uint8Array(nx * nz);
  const q: number[] = [],
    at = (x: number, z: number) => Math.floor((x - x0) / S) + Math.floor((z - z0) / S) * nx;
  q.push(at(w.spawn.p[0], w.spawn.p[2]));
  seen[q[0]] = 1;
  while (q.length) {
    const k = q.pop()!,
      i = k % nx,
      j = (k / nx) | 0;
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const I = i + a,
        J = j + b;
      if (I < 0 || J < 0 || I >= nx || J >= nz) continue;
      const n = I + J * nx;
      if (seen[n]) continue;
      if (blocked(x0 + (I + 0.5) * S, z0 + (J + 0.5) * S)) continue;
      seen[n] = 1;
      q.push(n);
    }
  }
  const near = (x: number, z: number) => {
    let b = 99;
    for (let n = 0; n < seen.length; n++)
      if (seen[n]) {
        const X = x0 + ((n % nx) + 0.5) * S,
          Z = z0 + (((n / nx) | 0) + 0.5) * S;
        b = Math.min(b, Math.hypot(X - x, Z - z));
      }
    return b.toFixed(2);
  };
  console.log(id, 'walkable m2', (seen.reduce((a, b) => a + b, 0) * S * S).toFixed(0));
  for (const a of w.anchors ?? []) console.log('  carrier', a.band, near(a.p[0], a.p[2]));
  for (const e of w.evidence ?? []) if (e.r) console.log('  cam', e.id, near(e.cam[0], e.cam[2]), 'to item', near(e.p[0], e.p[2]));
  for (const s of w.stations ?? []) console.log('  station', s.id, near(s.p[0], s.p[2]));
}

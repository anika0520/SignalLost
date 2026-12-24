// Hands the server its copy of the rules: case data, and a fixture of scored games that server/tests check against.
// usage (from web/): npx tsx ../tools/export.mts
import fs from 'fs';
import path from 'path';
const g = globalThis as Record<string, unknown>;
g.window = globalThis;
g.location = { protocol: 'file:', host: '' };
g.matchMedia = () => ({ matches: false });
g.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { CASES } = await import('../web/src/game/cases.ts'),
  { VAULT } = await import('../web/src/game/vault.ts'),
  { score } = await import('../web/src/game/score.ts'),
  { geodesic } = await import('../web/src/game/geo.ts'),
  { Session } = await import('../web/src/game/session.ts');
const root = path.resolve(import.meta.dirname, '../server');
const cases = Object.fromEntries(
  CASES.map(c => [
    c.id,
    {
      ...VAULT[c.id],
      evidence: Object.fromEntries(c.evidence.map(e => [e.id, e.key])),
      deductions: c.deductions.map(d => ({ id: d.id, needs: d.needs, trap: !!d.trap })),
      hints: c.hints.map(x => x.cost),
    },
  ]),
);
fs.mkdirSync(root + '/app/data', { recursive: true });
fs.writeFileSync(root + '/app/data/cases.json', JSON.stringify(cases, null, 1));
let seed = 7;
const R = () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
};
const pick = <T,>(a: readonly T[]) => a[Math.floor(R() * a.length)];
const games = [];
for (let i = 0; i < 90; i++) {
  const c = CASES[i % CASES.length],
    s = new Session(c, i % 4 === 0),
    ev = c.evidence.map(e => e.id);
  const log: { type: string; data: Record<string, unknown>; t: number }[] = [];
  const add = (type: string, data: Record<string, unknown>) => {
    s.elapsed += R() * 60;
    s.add(type, data, false);
    log.push({ type, data, t: s.elapsed });
  };
  for (const e of ev)
    if (R() < 0.8) {
      add('evidence', { id: e });
      if (R() < 0.2) add('evidence', { id: e });
    }
  const have = [...s.found.keys()];
  if (have.length > 1)
    for (let k = 0; k < 9; k++) {
      const a = pick(have),
        b = pick(have);
      if (a !== b) add('link', { a, b });
    }
  for (let k = 0; k < 3; k++) if (R() < 0.4) add('hint', { i: Math.floor(R() * c.hints.length) });
  const near = R() < 0.4,
    lat = near ? VAULT[c.id].lat + (R() - 0.5) * 0.4 : R() * 170 - 85,
    lon = near ? VAULT[c.id].lon + (R() - 0.5) * 0.4 : R() * 360 - 180;
  const dist = geodesic(lat, lon, VAULT[c.id].lat, VAULT[c.id].lon),
    argument = have.slice(0, Math.floor(R() * 4)),
    seconds = Math.round(R() * 2600);
  games.push({
    case: c.id,
    log,
    lat,
    lon,
    dist,
    argument,
    seconds,
    blackbox: s.blackbox,
    deductions: s.deds,
    bad: s.bad,
    cost: s.cost,
    parts: score(c.id, {
      dist,
      deductions: s.deds,
      badLinks: s.bad,
      hints: s.hints.length,
      cost: s.cost,
      argument,
      seconds,
      blackbox: s.blackbox,
    }),
  });
}
fs.mkdirSync(root + '/tests', { recursive: true });
fs.writeFileSync(root + '/tests/score_fixture.json', JSON.stringify(games));
console.log(games.length, 'games written');
process.exit(0);

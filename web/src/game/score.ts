import { caseById } from './cases.ts';
export interface Tally {
  dist: number;
  deductions: string[];
  badLinks: number;
  hints: number;
  cost: number;
  argument: string[];
  seconds: number;
  blackbox: boolean;
}
/** Mirrors server/app/scoring.py. Both are covered by the same fixture in server/tests/score_fixture.json. */
export function score(caseId: string, t: Tally) {
  const c = caseById(caseId);
  const km = t.dist / 1000;
  const accuracy = km <= 25 ? 5000 : Math.round(5000 * Math.exp(-(km - 25) / 900));
  const real = new Set(t.deductions.filter(d => c.deductions.some(x => x.id === d && !x.trap)));
  const reasoning = Math.min(2000, real.size * 400);
  const w = [...new Set(t.argument)].slice(0, 3).reduce((s, e) => s + (c.evidence.find(x => x.id === e)?.key ?? 0), 0);
  const argument = Math.round(Math.min(1, w / 9) * 1000);
  const efficiency = Math.max(0, 1000 - t.cost * 200 - t.badLinks * 40);
  const time = Math.round(1000 * Math.max(0, Math.min(1, 1 - (t.seconds - 420) / 1500)));
  const sum = accuracy + reasoning + argument + efficiency + time;
  return { accuracy, reasoning, argument, efficiency, time, total: t.blackbox ? Math.round(sum * 1.25) : sum };
}

// NOVA answers only from the case file and what you have already found. It never states the location, and says so when asked.
import type { Session } from './session.ts';
import { BANDS } from './cases.ts';
const name = (s: Session, id: string) => s.c.evidence.find(e => e.id === id)?.name.toLowerCase() ?? id;
const list = (a: string[]) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
export function summary(s: Session) {
  const f = [...s.found.keys()];
  if (!f.length) return 'Nothing logged yet. Recover form first, then walk up to anything that looks like it was put there on purpose.';
  const left = s.c.evidence.length - f.length;
  return `You have ${f.length} of ${s.c.evidence.length}: ${list(f.map(i => name(s, i)))}.${left ? ` ${left} still out there.` : ' That is everything this place holds.'} ${s.deds.filter(d => !s.deduction(d).trap).length} connections hold.`;
}
export function contradicts(s: Session) {
  const p = s.pin,
    traps = s.deds.map(d => s.deduction(d)).filter(d => d.trap);
  const F = s.field();
  if (traps.length) {
    const t = traps[0];
    return `“${t.title}” is the weak one. ${t.text}`;
  }
  if (!p && !s.cand.length) return 'You haven’t committed to anywhere. Put a pin down or shortlist a country and I can test it.';
  const top = [...s.cand].sort((a, b) => b.k - a.k)[0];
  if (top && F.inS && !F.inS.has(top.iso)) {
    const d = s.deds.map(x => s.deduction(x)).find(d => !d.trap && d.in && !d.in.includes(top.iso));
    return `${top.name} doesn’t survive “${d?.title ?? 'your own board'}”. ${d?.text ?? ''}`;
  }
  if (top && F.out.has(top.iso)) return `${top.name} is ruled out by your own board.`;
  return top ? `Nothing you have contradicts ${top.name}. That isn’t the same as proof.` : 'Nothing on the board contradicts that pin yet.';
}
export function next(s: Session) {
  const b = s.next;
  if (b && !s.locks.has('form')) return 'Recover form first. Walk toward the noise, raise the receiver with R, and follow the needle.';
  const miss = s.c.evidence.filter(e => !s.found.has(e.id));
  if (s.c.evidence.some(e => e.kind === 'message') && !s.found.has('message') && s.locks.has('sound'))
    return 'Listen to the last line again. Treat it as a fact you can measure.';
  if (b) {
    const w = BANDS.find(x => x.id === b)!;
    return `${w.name} is still missing. ${w.what} when you recover it.`;
  }
  const open = s.c.deductions.filter(d => !d.trap && !s.deds.includes(d.id) && d.needs.some(n => n.every(x => s.found.has(x))));
  if (open.length) {
    const n = open[0].needs.find(n => n.every(x => s.found.has(x)))!;
    return s.blackbox
      ? 'You already hold two cards that belong together. I’m not saying which.'
      : `Put the ${name(s, n[0])} next to something else you’ve found. It constrains more than you’ve used it for.`;
  }
  if (miss.length) {
    const m = miss.sort((a, b) => b.key - a.key)[0];
    return m.kind === 'audio'
      ? 'Stop and listen. One of these sounds is worth recording.'
      : m.kind === 'landscape'
        ? 'Look further away. The horizon is evidence too.'
        : 'There is still something at eye level you haven’t read.';
  }
  return s.pin ? 'You have what you need. Submit when you’re ready to be wrong.' : 'You have what you need. Open the map and commit.';
}
export function explain(s: Session, id: string) {
  const e = s.c.evidence.find(x => x.id === id);
  return e && s.found.has(id) ? `${e.name}. ${e.matters}` : 'I can only explain what you’ve logged.';
}
export function answer(s: Session, q: string): string {
  const t = q.toLowerCase();
  if (/\b(answer|where (is|are|am)|what (city|country|place)|location|tell me)\b/.test(t) && !/why|what next/.test(t))
    return 'I won’t name it. I can tell you which of your ideas fails, though. Ask me what contradicts your hypothesis.';
  if (/(have|got|so far|evidence|summar|collected)/.test(t) && !/matter|why|explain/.test(t)) return summary(s);
  if (/(contradict|wrong|rule|against|test|weak)/.test(t)) return contradicts(s);
  if (/(next|stuck|help|should i|what now|missing)/.test(t)) return next(s);
  const hit = [...s.found.keys()].find(id => {
    const e = s.c.evidence.find(x => x.id === id)!;
    return e.name
      .toLowerCase()
      .split(/\s+/)
      .some(w => w.length > 3 && t.includes(w));
  });
  if (hit) return explain(s, hit);
  const cmp = s.cand.filter(c => t.includes(c.name.toLowerCase()));
  if (/(compare|between| or )/.test(t) && s.cand.length > 1) {
    const F = s.field();
    const [a, b] = cmp.length > 1 ? cmp : s.cand;
    const st = (x: { iso: string; name: string }) =>
      F.out.has(x.iso) || (F.inS && !F.inS.has(x.iso))
        ? `${x.name} fails at least one of your connections`
        : `${x.name} survives everything on the board`;
    return `${st(a)}. ${st(b)}.`;
  }
  return 'Ask me what you have, what to do next, what contradicts your hypothesis, or why one piece of evidence matters.';
}

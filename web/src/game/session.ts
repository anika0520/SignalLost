// One run at one case. State is derived from an append-only event log, which is also what the server scores and the replay plays back.
import { BANDS, deduce, type Band, type Case, type Deduction } from './cases.ts';
import type { Evt } from './store.ts';
import { api, type Link } from '../net/net.ts';
import { score } from './score.ts';
import { geodesic } from './geo.ts';
export interface Cand {
  iso: string;
  name: string;
  k: number;
}
export class Session {
  events: Evt[] = [];
  elapsed = 0;
  locks = new Set<Band>();
  found = new Map<string, { photo?: string; t: number }>();
  links: [string, string][] = [];
  deds: string[] = [];
  bad = 0;
  hints: number[] = [];
  cost = 0;
  credits = 5;
  cand: Cand[] = [];
  pin: { lat: number; lon: number } | null = null;
  pos: Record<string, [number, number]> = {};
  link: Link | null = null;
  remote: { session: string; token: string } | null = null;
  done = false;
  orbit = new Set<string>();
  chat: { who: string; text: string }[] = [];
  silent = false;
  heard: Band[] = [];
  private subs = new Set<(e: Evt, mine: boolean) => void>();
  private queue: (Evt & { key: string })[] = [];
  private timer = 0;
  private n = 0;
  constructor(
    public c: Case,
    public blackbox: boolean,
  ) {}
  on(f: (e: Evt, mine: boolean) => void) {
    this.subs.add(f);
    return () => {
      this.subs.delete(f);
    };
  }
  get integrity() {
    return Math.round(18 + (82 * this.locks.size) / BANDS.length);
  }
  get next(): Band | null {
    return BANDS.find(b => !this.locks.has(b.id))?.id ?? null;
  }
  async open(room?: string) {
    this.remote = await api.start(this.c.id, { blackbox: this.blackbox, room });
    this.add('start', { case: this.c.id, blackbox: this.blackbox });
  }
  add(type: string, data: Record<string, unknown> = {}, mine = true) {
    const e: Evt = { t: Math.round(this.elapsed * 10) / 10, type, ...data };
    if (!this.apply(e)) return null;
    this.events.push(e);
    if (mine) {
      this.queue.push({ ...e, key: `${this.n++}-${type}` });
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.flush(), 700);
      if (this.link && ['lock', 'evidence', 'link', 'orbit', 'pin', 'hint'].includes(type)) this.link.send(type, data);
    }
    this.subs.forEach(f => f(e, mine));
    return e;
  }
  /** idempotent: replaying an event that already happened changes nothing and returns false */
  private apply(e: Evt): boolean {
    switch (e.type) {
      case 'lock': {
        const b = e.band as Band;
        if (this.locks.has(b)) return false;
        this.locks.add(b);
        return true;
      }
      case 'evidence': {
        const id = e.id as string;
        if (this.found.has(id) || !this.c.evidence.some(x => x.id === id)) return false;
        this.found.set(id, { t: e.t });
        return true;
      }
      case 'orbit': {
        const id = e.id as string;
        if (this.orbit.has(id)) return false;
        this.orbit.add(id);
        return true;
      }
      case 'link': {
        const [a, b] = [e.a as string, e.b as string].sort();
        if (a === b || this.links.some(l => l[0] === a && l[1] === b)) return false;
        const d = deduce(this.c, a, b);
        if (!d) {
          this.bad++;
          e.ok = false;
          return true;
        }
        this.links.push([a, b]);
        e.ok = true;
        e.deduction = d.id;
        if (!this.deds.includes(d.id)) {
          this.deds.push(d.id);
          e.fresh = true;
        }
        return true;
      }
      case 'hint': {
        const i = e.i as number;
        if (this.hints.includes(i)) return false;
        const h = this.c.hints[i];
        if (!h || h.cost > this.credits) return false;
        this.hints.push(i);
        this.credits -= h.cost;
        this.cost += h.cost;
        return true;
      }
      case 'pin':
        this.pin = { lat: e.lat as number, lon: e.lon as number };
        return true;
      default:
        return true;
    }
  }
  photo(id: string, url: string) {
    const f = this.found.get(id);
    if (f) f.photo = url;
  }
  deduction(id: string): Deduction {
    return this.c.deductions.find(d => d.id === id)!;
  }
  /** what the deductions leave on the map. false leads tint nothing */
  field() {
    let inS = null as Set<string> | null;
    const out = new Set<string>();
    let lat: [number, number] | undefined;
    for (const id of this.deds) {
      const d = this.deduction(id);
      if (d.trap) continue;
      if (d.in) {
        const s = new Set<string>(d.in),
          was = inS;
        inS = was ? new Set<string>([...was].filter(x => s.has(x))) : s;
      }
      d.out?.forEach(x => out.add(x));
      if (d.lat) lat = lat ? [Math.max(lat[0], d.lat[0]), Math.min(lat[1], d.lat[1])] : d.lat;
    }
    return { inS, out, lat };
  }
  async flush() {
    if (!this.remote || !this.queue.length) return;
    const q = this.queue.splice(0);
    try {
      await api.events(this.remote, q);
    } catch {
      this.queue.unshift(...q);
    }
  }
  /** the server is authoritative when there is one; the same arithmetic runs here when there isn't */
  async submit(argument: string[]) {
    const p = this.pin!;
    this.add('submit', { lat: p.lat, lon: p.lon, argument });
    this.done = true;
    const seconds = Math.round(this.elapsed);
    if (this.remote) {
      try {
        await this.flush();
        const r = await api.submit(this.remote, { ...p, argument, seconds });
        clearTimeout(this.timer);
        this.remote = null; // the case is closed; nothing after this counts
        return { dist: r.dist, actual: r.actual, parts: r.parts };
      } catch {
        /* finish locally rather than lose the case */
      }
    }
    const { VAULT } = await import('./vault.ts');
    const actual = VAULT[this.c.id],
      dist = geodesic(p.lat, p.lon, actual.lat, actual.lon);
    return {
      dist,
      actual,
      parts: score(this.c.id, {
        dist,
        deductions: this.deds,
        badLinks: this.bad,
        hints: this.hints.length,
        cost: this.cost,
        argument,
        seconds,
        blackbox: this.blackbox,
      }) as Record<string, number>,
    };
  }
}

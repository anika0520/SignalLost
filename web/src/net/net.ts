// Everything that leaves this browser. Three interchangeable carriers for co-op, and a thin client for the game server.
import { save } from '../game/store.ts';
import type { Evt } from '../game/store.ts';
export type Role = 'field' | 'orbital';
export interface Msg {
  type: string;
  data: Record<string, unknown>;
  from: string;
  mine: boolean;
  seq?: number;
  /** ours, but sent before this page was reloaded */ replayed?: boolean;
}
export interface PeerInfo {
  id: string;
  name: string;
  role: Role;
  me: boolean;
}
export interface Link {
  kind: 'server' | 'room' | 'tabs';
  code: string;
  me: string;
  role: Role;
  peers: PeerInfo[];
  up: boolean;
  send(type: string, data?: Record<string, unknown>): void;
  on: (m: Msg) => void;
  onPeers: (p: PeerInfo[]) => void;
  onUp: (u: boolean) => void;
  close(): void;
}
type Use = (n: string) => Promise<unknown>;
/** true where the game is hosted as a Claude artifact, which brings its own rooms, storage and share button */
export const hosted = 'claude' in window;
const use: Use | null = (window as unknown as { claude?: { use: Use } }).claude?.use ?? null;
const cap = async <T>(n: string, ms = 9000): Promise<T | null> => {
  if (!use) return null;
  return Promise.race([use(n).catch(() => null), new Promise<null>(r => setTimeout(() => r(null), ms))]) as Promise<T | null>;
};
const uid = () => crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
/** survives a reload, differs between tabs: lets a refreshed page take its own seat back */
const tab = () => {
  try {
    return sessionStorage.getItem('sl-tab') ?? (sessionStorage.setItem('sl-tab', uid().slice(0, 6)), sessionStorage.getItem('sl-tab'));
  } catch {
    return uid().slice(0, 6);
  }
};
export const newCode = () => Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');

export let server: string | null = null; // api origin when the FastAPI server is behind this page
export async function detect() {
  if (use || location.protocol === 'file:') return;
  try {
    const c = new AbortController();
    setTimeout(() => c.abort(), 1500);
    const r = await fetch('/api/health', { signal: c.signal });
    const j = await r.json();
    if (j?.game === 'signal-lost') server = '';
  } catch {
    server = null;
  }
}
const post = async (p: string, b: unknown) => {
  const r = await fetch(server + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail ?? r.statusText);
  return r.json();
};
export const api = {
  async start(caseId: string, o: { blackbox: boolean; room?: string }) {
    if (server === null) return null;
    try {
      return (await post('/api/sessions', {
        player: save.id,
        name: save.name,
        case_id: caseId,
        blackbox: o.blackbox,
        room: o.room ?? null,
      })) as { session: string; token: string };
    } catch {
      return null;
    }
  },
  async events(s: { session: string; token: string }, ev: (Evt & { key: string })[]) {
    if (server === null) return;
    await post(`/api/sessions/${s.session}/events`, {
      token: s.token,
      events: ev.map(e => ({
        key: e.key,
        t: e.t,
        type: e.type,
        data: Object.fromEntries(Object.entries(e).filter(([k]) => !['t', 'type', 'key'].includes(k))),
      })),
    });
  },
  async submit(s: { session: string; token: string }, b: { lat: number; lon: number; argument: string[]; seconds: number }) {
    return (await post(`/api/sessions/${s.session}/submit`, { token: s.token, ...b, key: 'submit' })) as {
      dist: number;
      actual: { lat: number; lon: number };
      parts: Record<string, number>;
      rank: number;
    };
  },
  async board(caseId: string): Promise<{ name: string; score: number; dist: number; me: boolean }[] | null> {
    if (server !== null) {
      try {
        return (await fetch(`${server}/api/leaderboard?case_id=${caseId}&player=${save.id}`).then(r => r.json())).rows;
      } catch {
        return null;
      }
    }
    const c = await shared();
    if (!c) return null;
    try {
      const s = await c.db.collection('scores').get();
      return s.docs
        .map(d => ({ id: d.id, ...(d.data() as { name?: string; best?: Record<string, number>; dist?: Record<string, number> }) }))
        .filter(d => typeof d.best?.[caseId] === 'number')
        .map(d => ({
          name: String(d.name ?? 'Investigator').slice(0, 24),
          score: Number(d.best![caseId]),
          dist: Number(d.dist?.[caseId] ?? 0),
          me: d.id === c.id,
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 25);
    } catch {
      return null;
    }
  },
  async publish() {
    const c = await shared();
    if (!c) return;
    try {
      await c.db.doc('scores/' + c.id).set({
        name: save.name,
        best: { ...save.best },
        dist: Object.fromEntries(Object.values(save.results).map(r => [r.caseId, Math.round(r.dist)])),
        xp: save.xp,
      });
    } catch {
      /* viewers may not write; local results stand */
    }
  },
};
interface Db {
  collection(p: string): { get(): Promise<{ docs: { id: string; data(): unknown }[] }> };
  doc(p: string): { set(d: Record<string, unknown>): Promise<void> };
}
let sh: Promise<{ db: Db; id: string } | null> | null = null;
const shared = () =>
  (sh ??= (async () => {
    const [db, user] = await Promise.all([cap<Db>('db'), cap<{ id(): Promise<string | null> }>('user')]);
    const id = await user?.id().catch(() => null);
    return db && id ? { db, id } : null;
  })());
export const canShare = async () => server !== null || !!(await cap('room'));

export async function join(code: string, role: Role): Promise<Link> {
  code = code
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8);
  if (server !== null) return ws(code, role);
  const r = await cap<Room>('room');
  if (r)
    try {
      return await room(r, code, role);
    } catch {
      /* fall through to same-browser play */
    }
  return tabs(code, role);
}
const base = (kind: Link['kind'], code: string, role: Role, me: string): Link => ({
  kind,
  code,
  me,
  role,
  peers: [],
  up: false,
  send() {},
  on() {},
  onPeers() {},
  onUp() {},
  close() {},
});
function ws(code: string, role: Role): Promise<Link> {
  const L = base('server', code, role, `${save.id}-${role}-${tab()}`);
  let s: WebSocket,
    dead = false,
    back = 400,
    last = 0;
  const pend = new Map<string, string>(),
    sent = new Set<string>();
  const seen = new Set<string>();
  return new Promise((ok, no) => {
    let first = true;
    const open = () => {
      s = new WebSocket(
        `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws/${code}?pid=${encodeURIComponent(L.me)}&name=${encodeURIComponent(save.name)}&role=${role}&since=${last}`,
      );
      s.onopen = () => {
        back = 400;
        L.up = true;
        L.onUp(true);
        for (const m of pend.values()) s.send(m);
        if (first) {
          first = false;
          ok(L);
        }
      };
      s.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.type === '_peers') {
          L.peers = m.data.peers.map((p: PeerInfo) => ({ ...p, me: p.id === L.me }));
          L.onPeers(L.peers);
          return;
        }
        if (m.type === '_error') {
          if (first) {
            dead = true;
            no(new Error(m.data.message));
          }
          return;
        }
        if (m.seq) last = Math.max(last, m.seq);
        if (m.id) pend.delete(m.id);
        if (m.type === '_ack' || (m.id && seen.has(m.id))) return;
        if (m.id) seen.add(m.id);
        L.on({
          type: m.type,
          data: m.data ?? {},
          from: m.from,
          mine: m.from === L.me,
          seq: m.seq,
          replayed: m.from === L.me && !sent.has(m.id),
        });
      };
      s.onclose = e => {
        if (L.up) {
          L.up = false;
          L.onUp(false);
        }
        if (e.code === 4001) dead = true;
        /* this seat was taken over by a newer socket */ if (dead) return;
        if (first) {
          first = false;
          no(new Error('Could not reach the server.'));
          return;
        }
        setTimeout(open, back);
        back = Math.min(6000, back * 1.8);
      };
    };
    L.send = (type, data = {}) => {
      const id = uid(),
        m = JSON.stringify({ id, type, data });
      pend.set(id, m);
      sent.add(id);
      /* kept until the server echoes it, so a dropped socket loses nothing */ if (s.readyState === 1) s.send(m);
    };
    L.close = () => {
      dead = true;
      s?.close();
    };
    open();
  });
}
function tabs(code: string, role: Role): Promise<Link> {
  const me = uid().slice(0, 8),
    L = base('tabs', code, role, me),
    c = new BroadcastChannel('signal-lost-' + code);
  const seen = new Map<string, PeerInfo & { t: number }>();
  const refresh = () => {
    const now = Date.now();
    for (const [k, p] of seen) if (now - p.t > 5000) seen.delete(k);
    const l = [
      { id: me, name: save.name, role, me: true },
      ...[...seen.values()].map(({ id, name, role }) => ({ id, name, role, me: false })),
    ];
    if (JSON.stringify(l) !== JSON.stringify(L.peers)) {
      L.peers = l;
      L.onPeers(l);
    }
  };
  const hi = () => c.postMessage({ k: 'hi', p: { id: me, name: save.name, role } });
  c.onmessage = e => {
    const m = e.data;
    if (m.k === 'hi') {
      const n = !seen.has(m.p.id);
      seen.set(m.p.id, { ...m.p, me: false, t: Date.now() });
      refresh();
      if (n) hi();
    } else if (m.k === 'bye') {
      seen.delete(m.id);
      refresh();
    } else L.on({ type: m.type, data: m.data, from: m.from, mine: false });
  };
  const iv = setInterval(() => {
    hi();
    refresh();
  }, 1800);
  L.send = (type, data = {}) => {
    c.postMessage({ type, data, from: me });
    queueMicrotask(() => L.on({ type, data, from: me, mine: true }));
  };
  L.close = () => {
    clearInterval(iv);
    c.postMessage({ k: 'bye', id: me });
    c.close();
  };
  hi();
  refresh();
  L.up = true;
  return Promise.resolve(L);
}
interface RPeer {
  peer: string;
  sameTab: boolean;
  presence: Record<string, unknown>;
}
interface NRoom {
  emit(t: string, d?: unknown): Promise<void>;
  on(t: string, f: (m: { peer: string; sameTab: boolean; data?: unknown }) => void): () => void;
  presence(p: Record<string, unknown>): Promise<void>;
  onPeers(f: (c: { peers: readonly RPeer[] }) => void): () => void;
  onConnection(f: (c: boolean) => void): () => void;
  leave(): Promise<void>;
}
interface Room {
  join(n: string): Promise<NRoom>;
}
async function room(r: Room, code: string, role: Role): Promise<Link> {
  const n = await r.join('sl-' + code.toLowerCase());
  const L = base('room', code, role, '');
  await n.presence({ name: save.name.slice(0, 24), role });
  n.onPeers(c => {
    L.peers = c.peers.map(p => {
      if (p.sameTab) L.me = p.peer;
      return {
        id: p.peer,
        name: String(p.presence.name ?? 'Investigator').slice(0, 24),
        role: p.presence.role === 'orbital' ? ('orbital' as const) : ('field' as const),
        me: p.sameTab,
      };
    });
    L.onPeers(L.peers);
  });
  n.on('g', m => {
    if (m.sameTab) return;
    const d = m.data as { type?: string; data?: Record<string, unknown> } | undefined;
    if (typeof d?.type === 'string') L.on({ type: d.type, data: d.data ?? {}, from: m.peer, mine: false });
  });
  n.onConnection(u => {
    L.up = u;
    L.onUp(u);
  });
  L.send = (type, data = {}) => {
    n.emit('g', { type, data }).catch(() => {});
    queueMicrotask(() => L.on({ type, data, from: L.me, mine: true }));
  };
  L.close = () => {
    void n.leave().catch(() => {});
  };
  return L;
}

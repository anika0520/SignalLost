import type { Quality } from '../engine/view.ts';
import { RANKS } from './cases.ts';
export interface Settings {
  quality: Quality | 'auto';
  master: number;
  music: number;
  sfx: number;
  voice: number;
  sens: number;
  invert: boolean;
  subtitles: boolean;
  motion: boolean;
  safe: boolean;
  fov: number;
}
export interface Result {
  caseId: string;
  score: number;
  parts: Record<string, number>;
  dist: number;
  actual: { lat: number; lon: number };
  lat: number;
  lon: number;
  seconds: number;
  hints: number;
  deductions: string[];
  traps: string[];
  argument: string[];
  events: Evt[];
  at: number;
  coop?: string;
  blackbox?: boolean;
}
export interface Evt {
  t: number;
  type: string;
  [k: string]: unknown;
}
export interface Save {
  v: 1;
  id: string;
  name: string;
  xp: number;
  results: Record<string, Result>;
  best: Record<string, number>;
  ach: Record<string, number>;
  daily: Record<string, { score: number; dist: number; name: string; used: number }>;
  seenIntro: boolean;
  seenHowto: boolean;
  finale: boolean;
  settings: Settings;
  cases: number;
  accSum: number;
  skill: Record<string, number>;
}
const KEY = 'signal-lost.v1';
const fresh = (): Save => ({
  v: 1,
  id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4),
  name: 'Investigator',
  xp: 0,
  results: {},
  best: {},
  ach: {},
  daily: {},
  seenIntro: false,
  seenHowto: false,
  finale: false,
  cases: 0,
  accSum: 0,
  skill: {},
  settings: {
    quality: 'auto',
    master: 0.9,
    music: 0.62,
    sfx: 0.9,
    voice: 1,
    sens: 1,
    invert: false,
    subtitles: true,
    motion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    safe: false,
    fov: 64,
  },
});
function read(): Save {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (s?.v === 1) {
      const f = fresh();
      return { ...f, ...s, settings: { ...f.settings, ...s.settings } };
    }
  } catch {
    /* storage can be missing in some frames */
  }
  return fresh();
}
export const save = read();
let tm = 0;
export const persist = () => {
  clearTimeout(tm);
  tm = window.setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(save));
    } catch {
      /* play on without saving */
    }
  }, 120);
};
export const rank = (xp = save.xp) => {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
  const next = RANKS[i + 1]?.[0] ?? RANKS[i][0];
  return {
    name: RANKS[i][1],
    level: 1 + Math.floor(xp / 1500),
    from: RANKS[i][0],
    next,
    k: next > RANKS[i][0] ? (xp - RANKS[i][0]) / (next - RANKS[i][0]) : 1,
  };
};
export const wipe = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* */
  }
  location.reload();
};

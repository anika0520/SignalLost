type Kid = Node | string | number | null | undefined | false | Kid[];
type P = Record<string, unknown>;
/** tiny element builder. text children are always text nodes, never markup */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, p: P | null = null, ...kids: Kid[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(p ?? {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v as string;
    else if (k === 'style') e.style.cssText = v as string;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener);
    else if (k in e && !['list', 'form', 'type', 'role'].includes(k)) (e as unknown as P)[k] = v;
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  put(e, kids);
  return e;
}
export const put = (e: Element, kids: Kid[]) => {
  for (const k of kids) {
    if (k == null || k === false) continue;
    if (Array.isArray(k)) put(e, k);
    else e.append(k instanceof Node ? k : String(k));
  }
};
export const clear = (e: Element, ...kids: Kid[]) => {
  e.replaceChildren();
  put(e, kids);
  return e;
};
const PATH: Record<string, string> = {
  wave: 'M2 12h3l2-7 4 14 4-11 2 4h5',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  eye: 'M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  web: 'M5 5h4v4H5zM15 5h4v4h-4zM10 15h4v4h-4zM7 9l5 6M17 9l-5 6M9 7h6',
  turn: 'M4 12a8 8 0 1 0 3-6.200M4 4v4h4',
  ear: 'M7 9a5 5 0 0 1 10 0c0 4-4 4.500-4 8a3 3 0 0 1-5 2M10 9a2 2 0 0 1 4 0',
  pair: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2.500 19c.5-3.500 2.700-5 5.500-5s5 1.500 5.500 5M15 14c3 0 5.500 1.200 6.500 5',
  day: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  chain:
    'M10 14a4 4 0 0 1 0-5.600l2.800-2.800a4 4 0 0 1 5.600 5.600L17 12.600M14 10a4 4 0 0 1 0 5.600l-2.800 2.800a4 4 0 0 1-5.600-5.600L7 11.400',
  box: 'M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  book: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 17a2 2 0 0 1 2-1h12M9 8h6',
  gear: 'M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100',
  trophy: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.200 4.500 3.300 4.800M17 6h3c0 3-1.200 4.500-3.300 4.800M12 14v3M8.500 20h7M10 17h4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  close: 'M6 6l12 12M18 6L6 18',
  play: 'M8 5l11 7-11 7z',
  pause: 'M8 5v14M16 5v14',
  lens: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.200 16.200L21 21',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  spark: 'M12 3v6M12 15v6M3 12h6M15 12h6',
};
export function icon(n: string, s = 20) {
  const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  v.setAttribute('viewBox', '0 0 24 24');
  v.setAttribute('width', String(s));
  v.setAttribute('height', String(s));
  v.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', PATH[n] ?? PATH.wave);
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke', 'currentColor');
  p.setAttribute('stroke-width', '1.6');
  p.setAttribute('stroke-linecap', 'round');
  p.setAttribute('stroke-linejoin', 'round');
  v.append(p);
  return v;
}
export function trapFocus(e: HTMLElement) {
  const f = () =>
    [...e.querySelectorAll<HTMLElement>('button:not(:disabled),input,select,textarea,a[href],[tabindex="0"]')].filter(
      x => x.offsetParent !== null,
    );
  e.addEventListener('keydown', ev => {
    if (ev.key !== 'Tab') return;
    const l = f();
    if (!l.length) return;
    const a = document.activeElement;
    if (ev.shiftKey && (a === l[0] || !e.contains(a))) {
      ev.preventDefault();
      l[l.length - 1].focus();
    } else if (!ev.shiftKey && a === l[l.length - 1]) {
      ev.preventDefault();
      l[0].focus();
    }
  });
  return () => (f().find(x => x.dataset.first !== undefined) ?? f()[0])?.focus({ preventScroll: true });
}
export const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
export const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** canvas that stays crisp and calls back with css-pixel size */
export function cv(cls: string, draw: (c: CanvasRenderingContext2D, w: number, h: number, t: number) => void) {
  const e = h('canvas', { class: cls });
  const c = e.getContext('2d')!;
  let W = 0,
    H = 0;
  const f = (t = 0) => {
    const r = Math.min(2, devicePixelRatio || 1),
      w = e.clientWidth,
      hh = e.clientHeight;
    if (!w || !hh) return;
    if (w !== W || hh !== H || e.width !== Math.round(w * r)) {
      W = w;
      H = hh;
      e.width = Math.round(w * r);
      e.height = Math.round(hh * r);
    }
    c.setTransform(r, 0, 0, r, 0, 0);
    c.clearRect(0, 0, w, hh);
    draw(c, w, hh, t);
  };
  return { e, draw: f };
}

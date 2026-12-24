// The casebook: notebook, analyzer, deduction board and map, sharing one session.
import { h, clear, icon, cv, trapFocus, put } from './dom.ts';
import type { Session } from '../game/session.ts';
import { deduce } from '../game/cases.ts';
import * as nova from '../game/nova.ts';
import { audio } from '../audio/audio.ts';
import { fmtLL, fmtTime, sun, dayLength } from '../game/geo.ts';
import type { Globe } from '../globe/globe.ts';
import { save } from '../game/store.ts';
export type Tab = 'notes' | 'analyzer' | 'board' | 'map';
const kindIcon = (k: string) => (k === 'audio' ? 'ear' : k === 'message' ? 'wave' : 'lens');
export class Casebook {
  root = h('div', { class: 'full on', role: 'dialog', 'aria-label': 'Casebook' });
  tab: Tab = 'notes';
  private body = h('div', { style: 'flex:1;display:flex;flex-direction:column;min-height:0;position:relative' });
  private tabs = h('nav', { class: 'tabs', 'aria-label': 'Casebook sections' });
  private off: (() => void)[] = [];
  private raf = 0;
  sel: string | null = null;
  open_ = false;
  mapOn = false;
  constructor(
    public s: Session,
    private globe: Globe,
    private o: { onClose: () => void; onSubmit: (arg: string[]) => void; setGlobe: (on: boolean) => void; drawGlobe?: () => void },
  ) {}
  open(tab: Tab) {
    this.open_ = true;
    this.tab = tab;
    clear(
      this.root,
      h(
        'header',
        null,
        h('h1', { style: 'flex:0 1 auto' }, this.s.c.title),
        this.tabs,
        h('span', { style: 'flex:1' }),
        h('span', { class: 'mute mono', id: 'cbt' }),
        h('button', { class: 'ib', 'aria-label': 'Close casebook', onclick: () => this.close() }, icon('close')),
      ),
      this.body,
    );
    this.off.push(
      this.s.on(() => {
        if (this.tab !== 'board' && this.tab !== 'map') this.render();
        else this.sync?.();
      }),
    );
    this.render();
    audio.ui('page', 0.5);
    trapFocus(this.root)();
  }
  close() {
    this.stop();
    this.off.forEach(f => f());
    this.off = [];
    this.open_ = false;
    this.root.remove();
    this.o.onClose();
    audio.ui('close', 0.4);
  }
  private sync: (() => void) | null = null;
  private stop() {
    cancelAnimationFrame(this.raf);
    this.sync = null;
    this.mapOn = false;
    this.o.setGlobe(false);
    this.cleanup.forEach(f => f());
    this.cleanup = [];
  }
  private cleanup: (() => void)[] = [];
  render() {
    this.stop();
    const T: [Tab, string][] = [
      ['notes', 'Notebook'],
      ['analyzer', 'Analyzer'],
      ['board', 'Board'],
      ['map', 'Map'],
    ];
    clear(
      this.tabs,
      T.map(([id, n]) =>
        h(
          'button',
          {
            class: this.tab === id ? 'cur' : '',
            'aria-current': this.tab === id ? 'page' : null,
            'data-first': this.tab === id ? '' : null,
            onclick: () => {
              this.tab = id;
              audio.ui(id === 'notes' ? 'page' : 'click', 0.4);
              this.render();
            },
          },
          n,
        ),
      ),
    );
    const t = this.root.querySelector('#cbt');
    if (t) t.textContent = fmtTime(this.s.elapsed);
    this.root.classList.toggle('clear', this.tab === 'map');
    clear(this.body);
    ({ notes: () => this.notes(), analyzer: () => this.analyzer(), board: () => this.board(), map: () => this.map() })[this.tab]();
  }
  private pic(id: string, cls = 'ph') {
    const f = this.s.found.get(id),
      e = this.s.c.evidence.find(x => x.id === id)!;
    return f?.photo ? h('img', { src: f.photo, alt: '', draggable: false }) : h('div', { class: cls }, icon(kindIcon(e.kind), 26));
  }
  // ------------------------------------------------------------------ notebook
  private notes() {
    const s = this.s,
      c = s.c,
      E = [...s.found.keys()];
    const id = this.sel && s.found.has(this.sel) ? this.sel : E[E.length - 1];
    const e = c.evidence.find(x => x.id === id);
    const good = s.deds.filter(d => !s.deduction(d).trap);
    put(this.body, [
      h(
        'div',
        { class: 'note' },
        h(
          'div',
          { class: 'pages' },
          h(
            'section',
            { class: 'pg' },
            h('h2', null, `Evidence, ${E.length} of ${c.evidence.length}`),
            h('p', { class: 'small' }, `“${c.line}”`),
            E.length
              ? h(
                  'div',
                  { class: 'pols' },
                  E.map(i =>
                    h(
                      'button',
                      {
                        class: 'pol' + (i === id ? ' cur' : ''),
                        onclick: () => {
                          this.sel = i;
                          this.render();
                        },
                      },
                      this.pic(i),
                      c.evidence.find(x => x.id === i)!.name,
                    ),
                  ),
                )
              : h('p', { style: 'margin-top:34px' }, 'Nothing here yet. Recover the signal, then inspect whatever you can read.'),
          ),
          h(
            'section',
            { class: 'pg' },
            e
              ? [h('h2', null, e.name), h('p', null, e.obs), h('p', { style: 'margin-top:34px' }, e.matters)]
              : [h('h2', null, 'Case ' + c.no), h('p', null, c.place)],
            h('h2', { style: 'margin-top:34px' }, 'What holds so far'),
            good.length
              ? good.map(d => h('p', null, '– ' + s.deduction(d).title))
              : h('p', { class: 'small' }, 'No connections yet. Two cards that limit each other are worth more than ten that don’t.'),
            s.cand.length
              ? [h('h2', { style: 'margin-top:34px' }, 'Shortlist'), s.cand.map(x => h('p', null, `${x.name}, ${x.k}%`))]
              : null,
            s.pin ? h('p', { class: 'small' }, 'Pin at ' + fmtLL(s.pin.lat, s.pin.lon, 2)) : null,
          ),
        ),
      ),
    ]);
  }
  // ------------------------------------------------------------------ analyzer
  private analyzer() {
    const s = this.s,
      E = [...s.found.keys()];
    if (!E.length) {
      put(this.body, [
        h(
          'div',
          { class: 'body', style: 'padding-top:40px' },
          h('p', { class: 'mute' }, 'Log something first. Photographs, recordings and readings open here.'),
        ),
      ]);
      return;
    }
    const id = this.sel && s.found.has(this.sel) ? this.sel : E[0];
    const e = s.c.evidence.find(x => x.id === id)!;
    const main = h('div', { class: 'main' });
    put(this.body, [
      h(
        'div',
        { class: 'ana' },
        h(
          'div',
          { class: 'lst' },
          E.map(i =>
            h(
              'button',
              {
                class: i === id ? 'cur' : '',
                onclick: () => {
                  this.sel = i;
                  this.render();
                },
              },
              this.pic(i),
              s.c.evidence.find(x => x.id === i)!.name,
            ),
          ),
        ),
        main,
      ),
    ]);
    if (e.kind === 'audio') this.spectro(main, e.audio!);
    else if (e.kind === 'message')
      put(main, [
        h('blockquote', { class: 'disp', style: 'font-size:34px;margin:8px 0 6px;line-height:1.15' }, `“${s.c.line}”`),
        h(
          'p',
          null,
          h(
            'button',
            { class: 'btn sm', onclick: () => audio.say(s.c.voice.sound.id, s.c.voice.sound.text) },
            icon('play', 16),
            'Play it again',
          ),
        ),
      ]);
    else this.zoomer(main, s.found.get(id)?.photo);
    put(main, [
      h(
        'div',
        { class: 'cols' },
        h('div', null, h('h3', null, 'What you saw'), h('p', null, e.obs)),
        h('div', null, h('h3', null, 'Why it matters'), h('p', null, e.matters)),
        s.blackbox ? null : h('div', null, h('h3', null, 'From the archive'), h('p', null, e.archive)),
      ),
    ]);
    this.sunTool(main, e.kind === 'landscape' || e.kind === 'message' || id === 'clock');
  }
  private zoomer(m: HTMLElement, src?: string) {
    if (!src) {
      m.append(h('p', { class: 'mute' }, 'No photograph of this one. Your partner logged it.'));
      return;
    }
    const im = h('img', { src, alt: 'Evidence photograph' });
    let z = 1,
      x = 50,
      y = 50,
      en = false;
    const up = () => {
      im.style.transform = `scale(${z})`;
      im.style.transformOrigin = `${x}% ${y}%`;
      im.style.filter = en ? 'contrast(1.5) brightness(1.25) saturate(.35)' : '';
    };
    const b = h(
      'div',
      {
        class: 'zoomer',
        onpointermove: (ev: PointerEvent) => {
          const r = b.getBoundingClientRect();
          x = ((ev.clientX - r.left) / r.width) * 100;
          y = ((ev.clientY - r.top) / r.height) * 100;
          up();
        },
        onwheel: (ev: WheelEvent) => {
          ev.preventDefault();
          z = Math.max(1, Math.min(6, z * (ev.deltaY < 0 ? 1.15 : 0.87)));
          r.value = String(z);
          up();
        },
      },
      im,
    );
    const r = h('input', {
      type: 'range',
      min: '1',
      max: '6',
      step: '.1',
      value: '1',
      'aria-label': 'Magnification',
      oninput: () => {
        z = +r.value;
        up();
      },
    });
    m.append(
      b,
      h(
        'div',
        { style: 'display:flex;gap:18px;align-items:center;margin-top:10px' },
        h('span', { class: 'mute', style: 'flex:none' }, 'Magnify'),
        r,
        h(
          'button',
          {
            class: 'btn sm',
            onclick: () => {
              en = !en;
              up();
              audio.ui('click', 0.3);
            },
          },
          icon('lens', 16),
          'Enhance',
        ),
      ),
    );
  }
  private spectro(m: HTMLElement, name: string) {
    let fail = false,
      S: Float32Array[] | null = null,
      lo = 120,
      hi = 7000,
      play: { s: AudioBufferSourceNode; g: GainNode } | null = null,
      t0 = 0,
      dur = 1;
    const N = 1024,
      FMIN = 80,
      FMAX = 9000;
    const yf = (f: number, H: number) => H - (Math.log(f / FMIN) / Math.log(FMAX / FMIN)) * H,
      fy = (y: number, H: number) => FMIN * Math.pow(FMAX / FMIN, 1 - y / H);
    let img: HTMLCanvasElement | null = null;
    void audio.load(name).then(b => {
      if (!b) {
        fail = true;
        return;
      }
      dur = b.duration;
      const d = b.getChannelData(0),
        C = 520,
        st = Math.floor((d.length - N) / C);
      S = [];
      const w = Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
      for (let c = 0; c < C; c++) {
        const re = new Float32Array(N),
          im = new Float32Array(N);
        for (let i = 0; i < N; i++) re[i] = d[c * st + i] * w[i];
        fft(re, im);
        const o = new Float32Array(N / 2);
        for (let i = 0; i < N / 2; i++) o[i] = Math.log10(1e-7 + re[i] * re[i] + im[i] * im[i]);
        S.push(o);
      }
      let mx = -9;
      for (const o of S) for (const v of o) if (v > mx) mx = v;
      img = document.createElement('canvas');
      img.width = C;
      img.height = 200;
      const cx = img.getContext('2d')!,
        id = cx.createImageData(C, 200);
      for (let y = 0; y < 200; y++) {
        const k = Math.min(N / 2 - 1, Math.max(1, Math.round((fy(y, 200) / b.sampleRate) * N)));
        for (let c = 0; c < C; c++) {
          const v = Math.max(0, Math.min(1, (S[c][k] - mx + 5.2) / 5.2));
          const q = (y * C + c) * 4;
          id.data[q] = 255 * Math.pow(v, 2.6);
          id.data[q + 1] = 235 * Math.pow(v, 1.25);
          id.data[q + 2] = 60 + 195 * Math.pow(v, 0.8) * (v > 0.02 ? 1 : 0);
          id.data[q + 3] = 255 * Math.min(1, v * 2.2);
        }
      }
      cx.putImageData(id, 0, 0);
    });
    const C = cv('spec', (c, w, H) => {
      if (img) c.drawImage(img, 0, 0, w, H);
      else {
        c.fillStyle = '#8d9aa1';
        c.font = '14px Manrope Variable';
        c.fillText(fail ? 'This recording didn’t load. Check your sound settings and open it again.' : 'Reading the recording…', 14, 24);
      }
      c.fillStyle = '#04080acc';
      c.fillRect(0, 0, w, yf(hi, H));
      c.fillRect(0, yf(lo, H), w, H);
      c.strokeStyle = '#e5a651';
      c.lineWidth = 1;
      for (const f of [lo, hi]) {
        c.beginPath();
        c.moveTo(0, yf(f, H));
        c.lineTo(w, yf(f, H));
        c.stroke();
      }
      c.font = '12px JetBrains Mono Variable';
      c.fillStyle = '#c3ccd0';
      for (const f of [100, 300, 1000, 3000, 8000]) c.fillText(f >= 1000 ? f / 1000 + ' kHz' : f + ' Hz', 6, yf(f, H) - 3);
      if (play) {
        const x = (((audio.c.currentTime - t0) % dur) / dur) * w;
        c.fillStyle = '#fff';
        c.fillRect(x, 0, 1.5, H);
      }
    });
    const lp = audio.ready ? audio.c.createBiquadFilter() : null,
      hp = audio.ready ? audio.c.createBiquadFilter() : null;
    if (lp && hp) {
      lp.type = 'lowpass';
      hp.type = 'highpass';
      lp.connect(hp).connect(audio.voice);
    }
    const band = () => {
      if (lp && hp) {
        lp.frequency.value = hi;
        hp.frequency.value = lo;
      }
      lab.textContent = `Hearing ${Math.round(lo)} to ${Math.round(hi)} Hz`;
    };
    const lab = h('span', { class: 'mono' });
    let dr: 'lo' | 'hi' | null = null;
    const mv = (e: PointerEvent) => {
      const r = C.e.getBoundingClientRect(),
        f = Math.max(FMIN, Math.min(FMAX, fy(e.clientY - r.top, r.height)));
      if (dr === 'lo') lo = Math.min(f, hi * 0.8);
      else if (dr === 'hi') hi = Math.max(f, lo * 1.25);
      band();
    };
    C.e.addEventListener('pointerdown', e => {
      const r = C.e.getBoundingClientRect(),
        y = e.clientY - r.top;
      dr = Math.abs(y - yf(lo, r.height)) < Math.abs(y - yf(hi, r.height)) ? 'lo' : 'hi';
      C.e.setPointerCapture(e.pointerId);
      mv(e);
    });
    C.e.addEventListener('pointermove', e => dr && mv(e));
    C.e.addEventListener('pointerup', () => (dr = null));
    const stop = () => {
      try {
        play?.s.stop();
      } catch {
        /* */
      }
      play = null;
      bt.lastChild!.textContent = 'Play on loop';
    };
    const bt = h(
      'button',
      {
        class: 'btn sm',
        onclick: async () => {
          if (play) {
            stop();
            return;
          }
          if (!lp) return;
          const p = await audio.play(name, { bus: lp, g: 1.2 });
          if (p) {
            p.s.loop = true;
            play = p;
            t0 = audio.c.currentTime;
            bt.lastChild!.textContent = 'Stop';
          }
        },
      },
      icon('play', 16),
      h('span', null, 'Play on loop'),
    );
    m.append(
      C.e,
      h(
        'div',
        { style: 'display:flex;gap:18px;align-items:center;margin-top:10px;flex-wrap:wrap' },
        bt,
        lab,
        h(
          'span',
          { class: 'mute' },
          'Drag the two amber lines to isolate a band. A spectrogram helps you listen; it can’t locate anything by itself.',
        ),
      ),
    );
    band();
    const loop = () => {
      C.draw();
      this.raf = requestAnimationFrame(loop);
    };
    loop();
    this.cleanup.push(stop);
  }
  private sunTool(m: HTMLElement, openIt: boolean) {
    let day = 304,
      lat = 60,
      hour = 12;
    const D = () => new Date(Date.UTC(2026, 0, 1 + day, hour));
    const out = h('p', { style: 'margin-top:8px' });
    const C = cv('spec', (c, w, H) => {
      const px = (d: number) => (d / 365) * w,
        py = (l: number) => ((90 - l) / 180) * H;
      for (let x = 0; x < w; x += 3)
        for (let y = 0; y < H; y += 3) {
          const L = dayLength(90 - (y / H) * 180, new Date(Date.UTC(2026, 0, 1 + (x / w) * 365, 12)));
          const k = L / 24;
          c.fillStyle = L === 0 ? '#0a1024' : L === 24 ? '#f3c871' : `rgb(${30 + 190 * k},${50 + 130 * k},${78 + 40 * k})`;
          c.fillRect(x, y, 3, 3);
        }
      c.strokeStyle = '#fff';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(px(day), 0);
      c.lineTo(px(day), H);
      c.moveTo(0, py(lat));
      c.lineTo(w, py(lat));
      c.stroke();
      c.fillStyle = '#fff';
      c.font = '12px Manrope Variable';
      for (const l of [60, 30, 0, -30, -60]) c.fillText(l === 0 ? 'Equator' : Math.abs(l) + (l > 0 ? '° N' : '° S'), 6, py(l) - 3);
      'JFMAMJJASOND'.split('').forEach((q, i) => c.fillText(q, ((i + 0.4) / 12) * w, H - 6));
    });
    C.e.style.height = '180px';
    C.e.style.cursor = 'crosshair';
    const up = () => {
      const L = dayLength(lat, D()),
        S = sun(lat, 0, new Date(Date.UTC(2026, 0, 1 + day, 12)));
      let n = 0;
      for (let l = 90; l > 40; l -= 0.1)
        if (dayLength(l, D()) > 0) {
          n = l;
          break;
        }
      out.textContent = `${D().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })} at ${Math.abs(lat).toFixed(0)}° ${lat >= 0 ? 'north' : 'south'}: ${L === 0 ? 'the sun does not rise' : L === 24 ? 'the sun does not set' : `${Math.floor(L)} h ${Math.round((L % 1) * 60)} min of daylight, noon sun ${S.el.toFixed(0)}° high`}.${n && n < 89.9 ? ` North of ${n.toFixed(1)}° it stays down all day.` : ''}`;
      C.draw();
    };
    let dn = false;
    const mv = (e: PointerEvent) => {
      const r = C.e.getBoundingClientRect();
      day = Math.max(0, Math.min(364, ((e.clientX - r.left) / r.width) * 365));
      lat = Math.max(-89, Math.min(89, 90 - ((e.clientY - r.top) / r.height) * 180));
      up();
    };
    C.e.addEventListener('pointerdown', e => {
      dn = true;
      C.e.setPointerCapture(e.pointerId);
      mv(e);
    });
    C.e.addEventListener('pointermove', e => dn && mv(e));
    C.e.addEventListener('pointerup', () => (dn = false));
    void hour;
    const d = h(
      'details',
      { style: 'margin-top:26px', ontoggle: () => up() },
      h('summary', { style: 'cursor:pointer;font-weight:660;padding:6px 0' }, 'Daylight table: what the sun does at any latitude'),
      h(
        'p',
        { class: 'mute', style: 'margin:4px 0 10px' },
        'Drag across the year and up the globe. Dark is no sun at all, gold is midnight sun.',
      ),
      C.e,
      out,
    );
    if (openIt) d.open = true;
    m.append(d);
    requestAnimationFrame(up);
  }
  // ------------------------------------------------------------------ board
  private board() {
    const s = this.s,
      c = s.c;
    this.body.classList.add('bodyb');
    this.cleanup.push(() => this.body.classList.remove('bodyb'));
    const area = h('div', { class: 'cork' }),
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    area.append(svg);
    this.body.append(area);
    const cards = new Map<string, HTMLElement>(),
      notes = new Map<string, HTMLElement>();
    let sel: string | null = null,
      drag: { a: string; x: number; y: number } | null = null;
    const W = () => area.clientWidth,
      H = () => area.clientHeight;
    const all = c.evidence.map(e => e.id);
    const small = () => W() <= 820;
    const place = (id: string): [number, number] => {
      if (s.pos[id]) return s.pos[id];
      const i = all.indexOf(id),
        n = all.length;
      if (small()) {
        const q = Math.max(3, Math.floor(W() / 124)),
          g = (W() - 108 * q) / (q + 1);
        return (s.pos[id] = [(g + (i % q) * (108 + g)) / W(), (26 + Math.floor(i / q) * 142 + ((i * 37) % 9)) / H()]);
      }
      const col = Math.ceil(n / 2);
      const top = i < col,
        k = top ? i : i - col,
        m = top ? col : n - col,
        w = W(),
        l = top ? 0.05 : w > 900 ? Math.min(0.48, 440 / w) : 0.05,
        r = 0.985 - 152 / w;
      return (s.pos[id] = [l + (r - l) * (m > 1 ? k / (m - 1) : 0.5), (top ? 0.07 : 0.66) + (((i * 37) % 5) - 2) * 0.01]);
    };
    const pinAt = (id: string) => {
      const e = cards.get(id)!;
      return [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + 2];
    };
    const strings = () => {
      svg.replaceChildren();
      const L = (x1: number, y1: number, x2: number, y2: number, cl: string, w = 2.6) => {
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'),
          sg = Math.min(46, Math.hypot(x2 - x1, y2 - y1) * 0.1);
        const d = `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sg} ${x2} ${y2}`;
        for (const [k, o, dy] of [
          ['#0006', w + 0.6, 4],
          [cl, w, 0],
        ] as const) {
          const q = p.cloneNode() as SVGPathElement;
          q.setAttribute('d', d);
          q.setAttribute('fill', 'none');
          q.setAttribute('stroke', k);
          q.setAttribute('stroke-width', String(o));
          q.setAttribute('transform', `translate(0 ${dy})`);
          q.setAttribute('stroke-linecap', 'round');
          svg.append(q);
        }
      };
      for (const [a, b] of s.links)
        if (cards.has(a) && cards.has(b)) {
          const d = deduce(c, a, b);
          const [x1, y1] = pinAt(a),
            [x2, y2] = pinAt(b);
          L(x1, y1, x2, y2, d?.trap ? '#c98a3a' : '#c3271a');
        }
      if (drag) {
        const [x, y] = pinAt(drag.a);
        L(x, y, drag.x, drag.y, '#ff6a5a', 2);
      }
    };
    const mark = (id: string | null) => {
      sel = id;
      cards.forEach((e, k) => e.classList.toggle('sel', k === id));
    };
    const connect = (a: string, b: string) => {
      if (a === b) return;
      const r = s.add('link', { a, b });
      if (!r) {
        say('You’ve already tied those two.');
        return;
      }
      if (r.ok) {
        audio.ui('link', 0.8);
        const d = s.deduction(r.deduction as string);
        say(r.fresh ? (d.trap ? 'Careful. That one feels better than it is.' : 'That holds.') : 'Same conclusion by another route.');
        if (r.fresh && !d.trap) void audio.play('n_link', { bus: audio.voice });
      } else {
        audio.ui('nolink', 0.8);
        say('Those two don’t limit each other. Look for a pair where one rules something out.');
      }
      sync();
    };
    const mk = (id: string) => {
      const e = c.evidence.find(x => x.id === id)!;
      const el = h(
        'div',
        {
          class: 'card',
          tabindex: '0',
          role: 'button',
          'aria-label': `${e.name}. Press Enter to pick it, then Enter on another card to connect them.`,
        },
        h('div', { class: 'tack', title: 'Drag to another card to connect' }),
        this.pic(id),
        e.name,
      );
      let st: { x: number; y: number; l: number; t: number; mv: boolean } | null = null;
      const tack = el.firstChild as HTMLElement;
      tack.addEventListener('pointerdown', ev => {
        ev.stopPropagation();
        ev.preventDefault();
        drag = { a: id, x: ev.clientX - area.getBoundingClientRect().left, y: ev.clientY - area.getBoundingClientRect().top };
        tack.setPointerCapture(ev.pointerId);
        audio.ui('cork', 0.5);
      });
      tack.addEventListener('pointermove', ev => {
        if (!drag) return;
        const r = area.getBoundingClientRect();
        drag.x = ev.clientX - r.left;
        drag.y = ev.clientY - r.top;
        strings();
      });
      tack.addEventListener('pointerup', ev => {
        if (!drag) return;
        drag = null;
        const t = document
          .elementsFromPoint(ev.clientX, ev.clientY)
          .map(x => (x as HTMLElement).closest?.('.card'))
          .find(x => x && x !== el);
        if (t) for (const [k, v] of cards) if (v === t) connect(id, k);
        strings();
      });
      el.addEventListener('pointerdown', ev => {
        st = { x: ev.clientX, y: ev.clientY, l: el.offsetLeft, t: el.offsetTop, mv: false };
        el.setPointerCapture(ev.pointerId);
        el.style.zIndex = String((10 + (performance.now() % 1e6)) | 0);
      });
      el.addEventListener('pointermove', ev => {
        if (!st) return;
        const dx = ev.clientX - st.x,
          dy = ev.clientY - st.y;
        if (Math.abs(dx) + Math.abs(dy) > 5) st.mv = true;
        if (st.mv) {
          const l = Math.max(0, Math.min(W() - el.offsetWidth, st.l + dx)),
            t = Math.max(8, Math.min(H() - el.offsetHeight, st.t + dy));
          el.style.left = l + 'px';
          el.style.top = t + 'px';
          s.pos[id] = [l / W(), t / H()];
          strings();
        }
      });
      el.addEventListener('pointerup', () => {
        if (st && !st.mv) pick(id);
        else if (st) {
          audio.ui('cork', 0.3);
          s.link?.send('card', { id, p: s.pos[id] });
        }
        st = null;
      });
      el.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          pick(id);
        }
      });
      return el;
    };
    const pick = (id: string) => {
      if (sel && sel !== id) {
        const a = sel;
        mark(null);
        connect(a, id);
      } else mark(sel === id ? null : id);
    };
    const layout = () => {
      const w = W(),
        hh = H();
      cards.forEach((e, id) => {
        const [x, y] = place(id);
        e.style.left = Math.min(w - (small() ? 110 : 152), x * w) + 'px';
        e.style.top = Math.min(hh - 150, y * hh) + 'px';
      });
      s.deds.forEach((d, i) => {
        const n = notes.get(d);
        if (!n) return;
        const k = 'ded:' + d;
        const top = 40 + Math.ceil(all.length / Math.max(3, Math.floor(w / 124))) * 142;
        const p = (s.pos[k] ??= small()
          ? [(8 + (i % 2) * (w / 2 - 4)) / w, (top + Math.floor(i / 2) * 178 + (i % 2) * 14) / hh]
          : w > 1100
            ? [0.03 + (i % 5) * 0.195, (i < 5 ? 0.335 : 0.47) + (i % 2) * 0.045]
            : [0.05 + (i % 4) * 0.235, i < 4 ? 0.335 + (i % 2) * 0.035 : 0.6]);
        n.style.left = Math.max(4, Math.min(w - n.offsetWidth - 4, p[0] * w)) + 'px';
        n.style.top = Math.min(hh - 160, p[1] * hh) + 'px';
      });
      strings();
    };
    const sync = () => {
      for (const id of s.found.keys())
        if (!cards.has(id)) {
          const e = mk(id);
          cards.set(id, e);
          area.append(e);
        }
      for (const d of s.deds)
        if (!notes.has(d)) {
          const D = s.deduction(d);
          const n = h('div', { class: 'ded' + (D.trap ? ' trap' : '') }, h('b', null, D.title), D.text);
          let o: { x: number; y: number; l: number; t: number } | null = null;
          n.style.pointerEvents = 'auto';
          n.style.cursor = 'grab';
          n.addEventListener('pointerdown', e => {
            o = { x: e.clientX, y: e.clientY, l: n.offsetLeft, t: n.offsetTop };
            n.setPointerCapture(e.pointerId);
          });
          n.addEventListener('pointermove', e => {
            if (!o) return;
            const l = o.l + e.clientX - o.x,
              t = o.t + e.clientY - o.y;
            n.style.left = l + 'px';
            n.style.top = t + 'px';
            s.pos['ded:' + d] = [l / W(), t / H()];
          });
          n.addEventListener('pointerup', () => (o = null));
          notes.set(d, n);
          area.append(n);
        }
      layout();
    };
    let say = (_: string) => {};
    const nv = this.nova(t => {
      say = t;
    });
    area.append(nv);
    this.sync = sync;
    sync();
    const ro = new ResizeObserver(layout);
    ro.observe(area);
    this.cleanup.push(() => ro.disconnect());
    if (!s.found.size) say('The board is empty. Come back when you’ve logged two things.');
    else if (!s.links.length) say('Drag from one red pin to another, or click two cards. Look for pairs where one rules something out.');
    else say(nova.next(s));
  }
  private nova(give: (f: (t: string) => void) => void) {
    const s = this.s,
      t = h('p', { 'aria-live': 'polite' });
    const sayIt = (x: string) => {
      t.textContent = x;
    };
    give(sayIt);
    const Q: [string, () => string][] = [
      ['What do we have?', () => nova.summary(s)],
      ['What next?', () => nova.next(s)],
      ['What contradicts me?', () => nova.contradicts(s)],
    ];
    const inp = h('input', { placeholder: 'Ask NOVA about this case', 'aria-label': 'Ask NOVA', maxLength: 120 });
    const hintB = h('button', {
      onclick: () => {
        const i = s.c.hints.findIndex((_, k) => !s.hints.includes(k));
        if (i < 0) {
          sayIt('That was my last one.');
          return;
        }
        const hh = s.c.hints[i];
        if (hh.cost > s.credits) {
          sayIt(`That costs ${hh.cost} and you have ${s.credits}.`);
          return;
        }
        if (s.add('hint', { i })) {
          sayIt(hh.text);
          audio.ui('type', 0.6);
          hl();
        }
      },
    });
    const hl = () => {
      const i = s.c.hints.findIndex((_, k) => !s.hints.includes(k));
      hintB.textContent = i < 0 ? 'No hints left' : `Buy a hint (${s.c.hints[i].cost} of ${s.credits} credits)`;
    };
    hl();
    return h(
      'div',
      { class: 'novas' },
      h('div', { class: 'hd' }, h('i'), 'NOVA'),
      t,
      s.blackbox
        ? null
        : h(
            'div',
            { class: 'qs' },
            Q.map(([l, f]) =>
              h(
                'button',
                {
                  onclick: () => {
                    sayIt(f());
                    audio.ui('click', 0.3);
                  },
                },
                l,
              ),
            ),
            hintB,
          ),
      h(
        'form',
        {
          onsubmit: (e: Event) => {
            e.preventDefault();
            if (!inp.value.trim()) return;
            sayIt(s.blackbox ? 'Black box. I’m only allowed to listen.' : nova.answer(s, inp.value));
            inp.value = '';
          },
        },
        inp,
        h('button', { class: 'btn sm', type: 'submit' }, 'Ask'),
      ),
    );
  }
  // ------------------------------------------------------------------ map
  private map() {
    const s = this.s,
      g = this.globe;
    this.mapOn = true;
    this.o.setGlobe(true);
    g.u.uMap.value = 1;
    g.u.uCloud.value = 0;
    g.clear();
    const hit = h('div', { class: 'on', style: 'position:absolute;inset:0;touch-action:none;cursor:crosshair' }),
      lb = h('div', { class: 'lbls' }),
      side = h('div', { class: 'side' }),
      wrap = h('div', { class: 'mapui' }, hit, lb, side);
    this.body.append(wrap);
    let mine: ReturnType<Globe['pin']> | null = null,
      hov = -1;
    const partner = new Map<string, unknown>();
    void partner;
    const tint = () => {
      const F = s.field();
      g.tint(s.blackbox ? null : F.inS, s.blackbox ? new Set() : F.out, s.blackbox ? undefined : F.lat);
    };
    const setPin = () => {
      if (mine) g.pins.remove(mine);
      mine = s.pin ? g.pin(s.pin.lat, s.pin.lon, [1.6, 0.42, 0.22]) : null;
    };
    const panel = () => {
      const F = s.field();
      const p = s.pin,
        near = p ? g.near(p.lat, p.lon) : null,
        ct = p ? g.country(p.lat, p.lon) : null;
      clear(
        side,
        h(
          'div',
          { class: 'bx' },
          h('h3', null, p ? 'Your pin' : 'Place your pin'),
          p
            ? [
                h(
                  'p',
                  null,
                  ct?.name ?? 'Open water',
                  near ? h('span', { class: 'mute' }, `, ${near.km < 12 ? 'at' : Math.round(near.km) + ' km from'} ${near.name}`) : null,
                ),
                h('p', { class: 'mono mute' }, fmtLL(p.lat, p.lon, 3)),
                h(
                  'div',
                  { style: 'display:flex;gap:8px;margin-top:12px;flex-wrap:wrap' },
                  h('button', { class: 'btn go sm', 'data-first': '', onclick: () => this.argue() }, 'Submit final answer'),
                  ct && !s.cand.some(c => c.iso === ct.iso)
                    ? h(
                        'button',
                        {
                          class: 'btn sm',
                          onclick: () => {
                            s.cand.push({ iso: ct.iso, name: ct.name, k: 50 });
                            s.add('candidate', { iso: ct.iso, name: ct.name });
                            norm();
                            panel();
                          },
                        },
                        'Shortlist',
                      )
                    : null,
                ),
              ]
            : h('p', { class: 'mute' }, 'Drag to turn the globe, scroll to zoom, click to place the pin. You get one final answer.'),
        ),
        h(
          'div',
          { class: 'bx' },
          h('h3', null, 'Shortlist'),
          s.cand.length
            ? s.cand.map(x => {
                const dead = !s.blackbox && (F.out.has(x.iso) || (F.inS && !F.inS.has(x.iso)));
                const v = h('span', { class: 'mono' }, x.k + '%');
                return h(
                  'div',
                  { class: 'cand' },
                  h(
                    'div',
                    { class: 't' },
                    h('span', { style: dead ? 'text-decoration:line-through;color:#8d9aa1' : '' }, x.name),
                    h(
                      'span',
                      { style: 'display:flex;gap:6px;align-items:center' },
                      v,
                      h(
                        'button',
                        {
                          class: 'ib',
                          style: 'width:30px;height:30px',
                          'aria-label': 'Remove ' + x.name,
                          onclick: () => {
                            s.cand = s.cand.filter(c => c !== x);
                            panel();
                          },
                        },
                        icon('close', 14),
                      ),
                    ),
                  ),
                  h('input', {
                    type: 'range',
                    min: '0',
                    max: '100',
                    value: String(x.k),
                    'aria-label': `Confidence in ${x.name}`,
                    oninput: (e: Event) => {
                      x.k = +(e.target as HTMLInputElement).value;
                      v.textContent = x.k + '%';
                    },
                    onchange: () => s.add('confidence', { iso: x.iso, k: x.k }),
                  }),
                  dead ? h('small', { class: 'amb' }, 'Fails something on your board') : null,
                );
              })
            : h(
                'p',
                { class: 'mute' },
                'Pin a country and shortlist it to keep score of your own certainty. These numbers are yours, not the game’s.',
              ),
        ),
        h(
          'div',
          { class: 'bx' },
          h('h3', null, 'What your board allows'),
          s.blackbox
            ? h('p', { class: 'mute' }, 'Black box: the map won’t help you.')
            : F.inS || F.lat
              ? [
                  F.inS
                    ? h(
                        'p',
                        null,
                        F.inS.size
                          ? [...F.inS]
                              .map(i => g.geo.countries.find(c => c[1] === i)?.[0])
                              .filter(Boolean)
                              .slice(0, 9)
                              .join(', ') + (F.inS.size > 9 ? ` and ${F.inS.size - 9} more` : '')
                          : 'Nothing. Two of your connections disagree.',
                      )
                    : null,
                  F.lat ? h('p', { class: 'mute' }, `Between ${F.lat[0]}° and ${F.lat[1]}° north`) : null,
                ]
              : h('p', { class: 'mute' }, 'Connect evidence on the board and the globe narrows with it.'),
        ),
      );
    };
    const norm = () => {
      const t = s.cand.reduce((a, c) => a + c.k, 0);
      if (t > 100) s.cand.forEach(c => (c.k = Math.round((c.k / t) * 100)));
    };
    let dn: { x: number; y: number; mv: number } | null = null;
    const pts = new Map<number, { x: number; y: number }>();
    let pd = 0;
    hit.addEventListener('pointerdown', e => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      hit.setPointerCapture(e.pointerId);
      dn = { x: e.clientX, y: e.clientY, mv: 0 };
      pd = 0;
    });
    hit.addEventListener('pointermove', e => {
      const nx = (e.clientX / innerWidth) * 2 - 1,
        ny = 1 - (e.clientY / innerHeight) * 2;
      if (pts.has(e.pointerId)) {
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2) {
          const [a, b] = [...pts.values()],
            d = Math.hypot(a.x - b.x, a.y - b.y);
          if (pd) g.zoom(pd / d);
          pd = d;
          if (dn) dn.mv = 99;
          return;
        }
      }
      if (dn) {
        const dx = e.clientX - dn.x,
          dy = e.clientY - dn.y;
        dn.mv += Math.abs(dx) + Math.abs(dy);
        g.orbit(dx, dy);
        dn.x = e.clientX;
        dn.y = e.clientY;
      } else {
        const q = g.ray(nx, ny),
          c = q ? g.country(q.lat, q.lon) : null;
        hov = c?.id ?? -1;
        g.u.uHover.value = hov;
      }
    });
    const end = (e: PointerEvent) => {
      pts.delete(e.pointerId);
      if (dn && dn.mv < 7 && e.type === 'pointerup') {
        const q = g.ray((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
        if (q) {
          s.add('pin', q);
          setPin();
          audio.ui('pin', 0.8);
          panel();
        }
      }
      dn = null;
    };
    hit.addEventListener('pointerup', end);
    hit.addEventListener('pointercancel', end);
    hit.addEventListener(
      'wheel',
      e => {
        e.preventDefault();
        g.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0032));
      },
      { passive: false },
    );
    const keys = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input')) return;
      const k = 24;
      if (e.key === 'ArrowLeft') g.orbit(k, 0);
      else if (e.key === 'ArrowRight') g.orbit(-k, 0);
      else if (e.key === 'ArrowUp') g.orbit(0, k);
      else if (e.key === 'ArrowDown') g.orbit(0, -k);
      else if (e.key === '+' || e.key === '=') g.zoom(0.8);
      else if (e.key === '-') g.zoom(1.25);
      else if (e.key.toLowerCase() === 'p') {
        s.add('pin', { lat: g.lat, lon: ((((g.lon + 180) % 360) + 360) % 360) - 180 });
        setPin();
        audio.ui('pin', 0.8);
        panel();
      } else return;
      e.preventDefault();
    };
    addEventListener('keydown', keys);
    this.cleanup.push(() => removeEventListener('keydown', keys));
    void g.loaded.then(() => {
      tint();
      setPin();
      panel();
    });
    panel0();
    function panel0() {
      if (g.geo) return;
      side.append(h('div', { class: 'bx' }, 'Loading the globe…'));
    }
    this.sync = () => {
      tint();
      setPin();
      panel();
    };
    const pool: HTMLElement[] = [];
    let fr = 0;
    const lab = () => {
      this.raf = requestAnimationFrame(lab);
      if (!g.geo || fr++ % 2) return;
      const w = innerWidth,
        H = innerHeight,
        d = g.dist - 1;
      const used: [number, number, number][] = [];
      const sb = side.getBoundingClientRect();
      let n = 0;
      const top = this.root.querySelector('header')!.getBoundingClientRect().bottom;
      const by = this.body.getBoundingClientRect().top;
      const add = (t: string, la: number, lo: number, cls: string, wd: number) => {
        const p = g.screen(la, lo, w, H);
        if (
          !p.front ||
          p.x < 20 ||
          p.x > w - 20 ||
          p.y < top + 8 ||
          p.y > H - 14 ||
          (p.x + wd / 2 > sb.left - 6 && p.x - wd / 2 < sb.right + 6 && p.y < sb.bottom + 8 && p.y > sb.top - 8)
        )
          return;
        for (const u of used) if (Math.abs(u[1] - p.y) < 17 && Math.abs(u[0] - p.x) < (u[2] + wd) / 2 + 8) return;
        used.push([p.x, p.y, wd]);
        const e = (pool[n] ??= lb.appendChild(h('div')));
        e.className = 'lbl ' + cls;
        e.textContent = t;
        e.style.left = p.x + 'px';
        e.style.top = p.y - by + 'px';
        e.style.display = '';
        n++;
      };
      const lim = d > 1.5 ? 2 : d > 0.8 ? 3 : d > 0.4 ? 4 : d > 0.2 ? 5 : 7;
      if (d > 0.1) for (const c of g.geo.countries) if (c[5] <= lim && n < 60) add(c[0], c[3], c[4], 'c', c[0].length * 8);
      const cl = d > 0.9 ? -1 : d > 0.45 ? 0 : d > 0.25 ? 2 : d > 0.13 ? 4 : d > 0.07 ? 6 : 8;
      if (cl >= 0)
        for (const c of g.geo.cities) {
          if (c[3] > cl || n > 95) break;
          if (Math.abs(c[1] - g.lat) > 62 * d + 3) continue;
          add(c[0], c[1], c[2], 'city', c[0].length * 7 + 10);
        }
      for (let i = n; i < pool.length; i++) pool[i].style.display = 'none';
    };
    lab();
  }
  /** a final answer needs three pieces of evidence behind it */
  private argue() {
    const s = this.s,
      E = [...s.found.keys()],
      pick = new Set<string>();
    const need = Math.min(3, E.length);
    const go = h(
      'button',
      {
        class: 'btn go',
        disabled: need > 0,
        onclick: () => {
          v.remove();
          this.stop();
          this.off.forEach(f => f());
          this.open_ = false;
          this.root.remove();
          this.o.onSubmit([...pick]);
        },
      },
      'Send final answer',
    );
    const ct = this.globe.country(s.pin!.lat, s.pin!.lon);
    const v = h(
      'div',
      { class: 'veil on', style: 'display:grid;place-items:center;padding:16px', role: 'dialog', 'aria-label': 'Final answer' },
      h(
        'div',
        { style: 'background:#101417;border-radius:6px;padding:26px 28px;width:min(720px,100%);max-height:92vh;overflow:auto' },
        h('h2', { style: 'font-size:28px;margin-bottom:8px' }, need ? 'What makes you sure?' : 'Submit without evidence?'),
        h(
          'p',
          { class: 'mute', style: 'margin-bottom:6px' },
          need
            ? `Choose the ${need === 1 ? 'one piece' : need + ' pieces'} of evidence that best support ${ct?.name ?? 'this pin'}. The strongest argument scores highest.`
            : 'You can, but there’s nothing behind it.',
        ),
        h(
          'div',
          { class: 'pols', style: 'font-family:var(--hand)' },
          E.map(id => {
            const b = h(
              'button',
              {
                class: 'pol',
                'aria-pressed': 'false',
                onclick: () => {
                  if (pick.has(id)) pick.delete(id);
                  else if (pick.size < 3) pick.add(id);
                  b.classList.toggle('cur', pick.has(id));
                  b.style.outline = pick.has(id) ? '3px solid #62d4e6' : '';
                  b.setAttribute('aria-pressed', String(pick.has(id)));
                  go.disabled = pick.size < need;
                  audio.ui('cork', 0.4);
                },
              },
              this.pic(id),
              s.c.evidence.find(e => e.id === id)!.name,
            );
            return b;
          }),
        ),
        h(
          'div',
          { style: 'display:flex;gap:10px;justify-content:flex-end;margin-top:22px;flex-wrap:wrap' },
          h('button', { class: 'btn quiet', onclick: () => v.remove() }, 'Keep investigating'),
          go,
        ),
      ),
    );
    this.root.append(v);
    trapFocus(v)();
    void save;
  }
}
function fft(re: Float32Array, im: Float32Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let l = 2; l <= n; l <<= 1) {
    const a = (-2 * Math.PI) / l,
      wr = Math.cos(a),
      wi = Math.sin(a);
    for (let i = 0; i < n; i += l) {
      let r = 1,
        m = 0;
      for (let k = 0; k < l / 2; k++) {
        const u = i + k,
          v = u + l / 2,
          x = re[v] * r - im[v] * m,
          y = re[v] * m + im[v] * r;
        re[v] = re[u] - x;
        im[v] = im[u] - y;
        re[u] += x;
        im[u] += y;
        const t = r * wr - m * wi;
        m = r * wi + m * wr;
        r = t;
      }
    }
  }
}

// The conductor: owns the frame loop, moves between title, headquarters, field and reveal, and wires input to all of them.
import * as THREE from 'three';
import { View, type Quality } from '../engine/view.ts';
import { addParticles } from '../engine/particles.ts';
import { makeHolo } from '../engine/holo.ts';
import { Player } from '../engine/player.ts';
import { Globe } from '../globe/globe.ts';
import { WORLDS } from '../world/index.ts';
import type { World } from '../world/kit.ts';
import { audio } from '../audio/audio.ts';
import { h, clear, icon, cv, wait, trapFocus } from '../ui/dom.ts';
import { save, persist, rank, type Result } from './store.ts';
import { CASES, caseById, ACH, BANDS } from './cases.ts';
import { Session } from './session.ts';
import { Field } from './field.ts';
import * as screens from '../ui/screens.ts';
import { intro, finale } from './cinema.ts';
import { type Link } from '../net/net.ts';

export class Game {
  ui = document.getElementById('ui')!;
  canvas = document.getElementById('gl') as HTMLCanvasElement;
  view: View;
  player: Player;
  globe!: Globe;
  tick: ((dt: number, t: number) => void) | null = null;
  state: 'title' | 'hq' | 'field' | 'cinema' | 'busy' = 'busy';
  field: Field | null = null;
  private last = 0;
  private cap = h('div', { class: 'cap', 'aria-live': 'polite', style: 'opacity:0' });
  toasts = h('div', { class: 'toasts', 'aria-live': 'polite' });
  private capT = 0;
  private fade_ = h('div', { class: 'fade', style: 'opacity:0' });
  panel: HTMLElement | null = null;
  private onPanelClose: (() => void) | null = null;
  grab: ((u: string) => void) | null = null;
  paused = false;
  link: Link | null = null;
  private ft: number[] = [];
  private cool = 0;
  holo: Awaited<ReturnType<typeof makeHolo>> | null = null;
  nav: HTMLElement | null = null;
  hoverStation: string | null = null;
  skip: (() => void) | null = null;
  auto = true;
  audio = audio;
  constructor() {
    this.view = new View(this.canvas);
    this.view.r.debug.onShaderError = (gl, p, vs, fs) =>
      console.error('shader', gl.getShaderInfoLog(fs) || gl.getShaderInfoLog(vs) || gl.getProgramInfoLog(p));
    this.player = new Player(this.canvas);
    this.quality();
    this.view.resize(innerWidth, innerHeight, true);
    addEventListener('resize', () => this.view.resize(innerWidth, innerHeight));
    this.ui.append(this.cap, this.toasts, this.fade_);
    document.body.classList.toggle('calm', save.settings.motion);
    if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
    addEventListener(
      'pointerdown',
      e => {
        if (e.pointerType === 'touch') document.body.classList.add('touch');
      },
      { once: true },
    );
    audio.onCaption = (t, who, d) => {
      clearTimeout(this.capT);
      if (!t || !save.settings.subtitles) {
        this.cap.style.opacity = '0';
        return;
      }
      clear(this.cap, h('small', null, who), t);
      this.cap.className = 'cap' + (who === 'NOVA' ? ' nova' : '');
      this.cap.style.opacity = '1';
      this.capT = window.setTimeout(() => (this.cap.style.opacity = '0'), d * 1000 + 500);
    };
    addEventListener('keydown', e => this.key(e));
    document.addEventListener('visibilitychange', () => {
      if (audio.ready) document.hidden ? void audio.c.suspend() : void audio.c.resume();
    });
    this.view.onRefused = () =>
      this.toast('Part of the picture is missing', 'Your graphics driver refused a shader. Try another browser, or update this one.', true);
    this.canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      this.toast('Graphics were reset', 'Reload the page to carry on. Your solved cases are saved.', true);
    });
    requestAnimationFrame(t => this.loop(t));
  }
  quality() {
    const q = save.settings.quality;
    this.auto = q === 'auto';
    if (q !== 'auto') {
      this.view.scaleK = 1;
      if (this.view.q !== q) this.view.setQuality(q);
      return;
    }
    const gl = this.view.r.getContext(),
      x = gl.getExtension('WEBGL_debug_renderer_info');
    const n = String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    let g: Quality = 'balanced';
    if (/swiftshader|llvmpipe|software|basic render/i.test(n)) g = 'low';
    else if (/apple (m\d|gpu)|rtx|radeon (rx|pro)|geforce gtx 1[6-9]|arc/i.test(n)) g = 'high';
    else if (/intel|mali|adreno [1-6]\d\d|uhd|iris/i.test(n)) g = 'performance';
    if (matchMedia('(pointer: coarse)').matches) g = g === 'high' ? 'balanced' : 'performance';
    this.view.q = g;
  }
  /** hold frame time by shaving resolution first, then features */
  private govern(ms: number) {
    if (!this.auto || document.hidden) return;
    this.ft.push(ms);
    if (this.ft.length < 75) return;
    const a = this.ft.sort((x, y) => x - y)[Math.floor(this.ft.length * 0.6)];
    this.ft = [];
    if (this.cool-- > 0) return;
    const v = this.view;
    if (a > 23 && v.scaleK > 0.56) {
      v.scaleK *= 0.86;
      v.resize(innerWidth, innerHeight, true);
      this.cool = 1;
    } else if (a > 26 && v.q !== 'low') {
      const o: Quality[] = ['cinematic', 'high', 'balanced', 'performance', 'low'];
      v.q = o[o.indexOf(v.q) + 1];
      v.scaleK = 0.8;
      v.resize(innerWidth, innerHeight, true);
      this.cool = 2;
    } else if (a < 12.5 && v.scaleK < 1) {
      v.scaleK = Math.min(1, v.scaleK * 1.12);
      v.resize(innerWidth, innerHeight, true);
      this.cool = 3;
    }
  }
  private loop(t: number) {
    requestAnimationFrame(q => this.loop(q));
    const raw = this.last ? t - this.last : 16;
    this.last = t;
    const dt = Math.min(0.05, raw / 1000);
    this.view.time = this.view.time % 3600;
    try {
      this.tick?.(dt, t / 1000);
      if (!this.paused && (this.view.world || this.view.override)) {
        this.view.render(dt);
        if (this.grab) {
          const g = this.grab;
          this.grab = null;
          const c = document.createElement('canvas');
          c.width = 640;
          c.height = 360;
          const x = c.getContext('2d')!;
          const W = this.canvas.width,
            H = this.canvas.height,
            k = Math.max(640 / W, 360 / H);
          x.drawImage(this.canvas, (640 - W * k) / 2, (360 - H * k) / 2, W * k, H * k);
          g(c.toDataURL('image/jpeg', 0.84));
        }
        this.govern(raw);
      }
    } catch (e) {
      console.error(e);
    }
  }
  photo() {
    return new Promise<string>(r => {
      this.grab = r;
      setTimeout(() => {
        if (this.grab === r) {
          this.grab = null;
          r('');
        }
      }, 4000);
    });
  }
  // ------------------------------------------------------------ ui helpers
  toast(a: string, b = '', warn = false) {
    const e = h('div', { class: 'toast' + (warn ? ' a' : '') }, h('b', null, a), b ? h('span', null, b) : null);
    this.toasts.append(e);
    while (this.toasts.children.length > 4) this.toasts.firstChild!.remove();
    setTimeout(() => e.remove(), 5200 + b.length * 22);
  }
  async fade(on: boolean, ms = 600) {
    this.fade_.style.transitionDuration = (save.settings.motion ? 0 : ms) + 'ms';
    this.ui.append(this.fade_);
    void this.fade_.offsetWidth;
    this.fade_.style.opacity = on ? '1' : '0';
    await wait(save.settings.motion ? 10 : ms);
  }
  sheet(title: string, body: (HTMLElement | null)[], o: { wide?: boolean; onClose?: () => void } = {}) {
    this.closePanel(true);
    audio.ui('open', 0.4);
    this.player.free();
    this.player.on = false;
    const e = h(
      'div',
      {
        class: 'veil on',
        onpointerdown: (ev: Event) => {
          if (ev.target === e) this.closePanel();
        },
      },
      h(
        'section',
        { class: 'sheet' + (o.wide ? ' wide' : ''), role: 'dialog', 'aria-label': title, 'aria-modal': 'true' },
        h(
          'header',
          null,
          h('h1', null, title),
          h('button', { class: 'ib', 'aria-label': 'Close', onclick: () => this.closePanel() }, icon('close')),
        ),
        h('div', { class: 'body' }, body),
      ),
    );
    this.panel = e;
    this.onPanelClose = o.onClose ?? null;
    this.ui.append(e);
    trapFocus(e)();
    return e;
  }
  closePanel(quiet = false) {
    if (!this.panel) return;
    this.panel.remove();
    this.panel = null;
    const f = this.onPanelClose;
    this.onPanelClose = null;
    if (!quiet) {
      audio.ui('close', 0.35);
      this.player.on = this.state === 'hq' || (this.state === 'field' && !!this.field?.active);
    }
    f?.();
  }
  achieve(id: string) {
    if (save.ach[id]) return;
    save.ach[id] = Date.now();
    persist();
    const a = ACH.find(x => x.id === id)!;
    this.toast(a.name, a.what);
    audio.ui('achieve', 0.5);
  }
  private key(e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest?.('input,textarea,select') && e.key !== 'Escape') return;
    if (e.key === 'Escape') {
      if (this.panel) {
        this.closePanel();
        e.preventDefault();
        return;
      }
      if (this.field?.escape()) {
        e.preventDefault();
        return;
      }
      if (this.skip) {
        this.skip();
        return;
      }
    }
    if ((e.key === ' ' || e.key === 'Enter') && this.skip && !(e.target as HTMLElement).closest?.('button')) {
      this.skip();
      e.preventDefault();
      return;
    }
    if (this.panel) return;
    if (this.state === 'hq' && e.code === 'KeyE' && this.hoverStation) {
      this.station(this.hoverStation);
      return;
    }
    if (this.state === 'field') this.field?.key(e);
  }
  // ------------------------------------------------------------ loading
  async load(id: string, line: string): Promise<World> {
    this.state = 'busy';
    let k = 0,
      show = 0;
    const D = cv('', (c, w, H) => {
      show += (k - show) * 0.12;
      for (let i = 0; i <= 60; i++) {
        const x = (i / 60) * (w - 2) + 1,
          on = i / 60 <= show;
        c.fillStyle = on ? '#62d4e6' : '#47545a';
        c.fillRect(x, H - (i % 10 ? 9 : 17), 1, i % 10 ? 9 : 17);
      }
      c.fillStyle = '#eef1f0';
      c.fillRect(1 + show * (w - 4), 4, 2, H - 4);
    });
    const e = h('div', { class: 'load' }, h('p', { style: 'font-size:19px;margin-bottom:10px;color:#eef1f0' }, line), D.e);
    this.ui.append(e);
    const iv = setInterval(() => D.draw(), 40);
    this.paused = true;
    await wait(30);
    const w = WORLDS[id]();
    k = 0.08;
    await wait(20);
    this.holo = null;
    await this.view.load(w, x => {
      k = Math.max(k, x * 0.92);
    });
    addParticles(this.view, w);
    if (id === 'hq')
      this.holo = await makeHolo(
        this.view,
        CASES.map(c => save.results[c.id]?.actual ?? null),
      );
    this.player.place(w);
    this.view.cam.fov = save.settings.fov;
    this.view.cam.updateProjectionMatrix();
    this.view.override = null;
    k = 1;
    await wait(120);
    this.view.r.compile(this.view.scene, this.view.cam);
    clearInterval(iv);
    e.remove();
    this.view.resetExposure();
    this.paused = false;
    return w;
  }
  ensureGlobe() {
    return (this.globe ??= new Globe());
  }
  // ------------------------------------------------------------ boot
  async boot() {
    document.getElementById('boot')?.remove();
    await intro(this);
  }
  async hq(first = false) {
    await this.fade(true, 500);
    this.field?.dispose();
    this.field = null;
    this.link?.close();
    this.link = null;
    this.cleanUi();
    this.view.override = null;
    audio.leave();
    void audio.score(null);
    const w = await this.load('hq', 'Opening the operations room');
    this.state = 'hq';
    Object.assign(this.view.post, { sig: 1, glitch: 0, letter: 0, dof: 0, lens: 0, flash: 0, fade: 0, sat: w.grade.sat });
    void audio.enter(w, false);
    audio.hush(1);
    audio.broken(1);
    void audio.score('m_hq');
    this.buildNav('hq');
    const pr = h('div', { class: 'prompt', style: 'opacity:0' }),
      dot = h('div', { class: 'dotc' }),
      help = h('p', { class: 'cap hqhelp', style: 'bottom:34px;font-size:15px;font-weight:560;opacity:.9' });
    help.textContent = document.body.classList.contains('touch')
      ? 'Drag to look, tap a console to use it'
      : 'Click to look around. Walk with W A S D, use a console with E.';
    const pl = h('div', { class: 'play' }, this.stick());
    this.ui.prepend(pl, pr, dot, help);
    this.player.on = true;
    let moved = 0;
    const f = new THREE.Vector3(),
      d = new THREE.Vector3();
    const dolly = first && !save.settings.motion ? { t: 0 } : null;
    if (dolly) this.player.on = false;
    this.tick = (dt, t) => {
      this.player.update(dt, this.view.cam, !!this.panel);
      if (dolly && dolly.t < 5.5) {
        dolly.t += dt;
        const k = Math.min(1, dolly.t / 5.5),
          e = 1 - Math.pow(1 - k, 3);
        this.view.cam.position.set(Math.sin((1 - e) * 1.2) * 2.4, 3.1 - 1.42 * e, 10.2 - 1.6 * e);
        this.view.cam.lookAt(0, 2.5 - 0.5 * e, -2);
        if (dolly.t >= 5.5) this.player.on = !this.panel;
      }
      this.holo?.tick(dt);
      if (this.holo) this.holo.u.uForm.value = Math.min(1, this.holo.u.uForm.value + dt * 0.5);
      const cam = this.view.cam;
      cam.getWorldDirection(f);
      audio.listener(cam.position, f);
      let best: string | null = null,
        bs = 0;
      for (const s of w.stations!) {
        d.set(...s.p).sub(cam.position);
        const l = d.length(),
          a = d.normalize().dot(f);
        const lim = Math.cos(Math.atan(s.r / l));
        if (l < (s.id === 'cases' ? 9 : 5.2) && a > lim && a > bs) {
          bs = a;
          best = s.id;
        }
      }
      if (best !== this.hoverStation) {
        this.hoverStation = best;
        const s = w.stations!.find(x => x.id === best);
        if (s) {
          clear(pr, h('kbd', null, 'E'), h('span', null, s.label + ': ' + s.hint.toLowerCase()));
          audio.ui('hover', 0.25);
        }
        pr.style.opacity = s ? '1' : '0';
        dot.classList.toggle('hot', !!s);
      }
      moved = this.player.moved;
      if (moved > 4) help.style.opacity = '0';
      void t;
    };
    this.canvas.onclick = () => {
      if (this.state === 'hq' && this.hoverStation && (this.player.locked || document.body.classList.contains('touch')))
        this.station(this.hoverStation);
    };
    await this.fade(false, 1100);
    const solved = CASES.every(c => save.results[c.id]);
    if (solved && !save.finale) {
      setTimeout(() => void finale(this), 1600);
      return;
    }
    if (first)
      setTimeout(
        () =>
          void audio.say(
            'n_' + (save.cases ? 'hello' : 'first'),
            save.cases ? 'Welcome back, Investigator. Another signal is waiting.' : 'I’m Nova. I read signals. You read places.',
            'NOVA',
          ),
        3200,
      );
  }
  cleanUi() {
    this.canvas.onclick = null;
    this.closePanel(true);
    this.hoverStation = null;
    this.tick = null;
    this.skip = null;
    this.player.on = false;
    this.player.free();
    this.nav?.remove();
    this.nav = null;
    for (const e of [...this.ui.children]) if (e !== this.cap && e !== this.toasts && e !== this.fade_) e.remove();
  }
  buildNav(cur: string) {
    const I: [string, string, string][] = [
      ['cases', 'Investigate', 'globe'],
      ['ops', 'Co-op', 'pair'],
      ['daily', 'Daily', 'day'],
      ['files', 'Leaderboard', 'trophy'],
      ['archive', 'Archive', 'book'],
      ['desk', 'Profile', 'user'],
      ['settings', 'Settings', 'gear'],
    ];
    this.nav = h(
      'nav',
      { class: 'nav on', 'aria-label': 'Main' },
      I.map(([id, n, ic]) =>
        h(
          'button',
          { 'aria-label': n, onclick: () => this.station(id), onpointerenter: () => audio.ui('hover', 0.15) },
          icon(ic, 18),
          h('span', null, n),
        ),
      ),
    );
    void cur;
    this.ui.append(this.nav);
  }
  stick() {
    const i = h('i'),
      s = h('div', { class: 'stick' }, i);
    let id = -1;
    const mv = (e: PointerEvent) => {
      const r = s.getBoundingClientRect();
      let x = (e.clientX - r.left - 66) / 50,
        y = (e.clientY - r.top - 66) / 50;
      const l = Math.hypot(x, y);
      if (l > 1) {
        x /= l;
        y /= l;
      }
      i.style.transform = `translate(${x * 38}px,${y * 38}px)`;
      this.player.move = { x, y: -y };
    };
    s.addEventListener('pointerdown', e => {
      id = e.pointerId;
      s.setPointerCapture(id);
      mv(e);
    });
    s.addEventListener('pointermove', e => {
      if (e.pointerId === id) mv(e);
    });
    const up = () => {
      id = -1;
      i.style.transform = '';
      this.player.move = { x: 0, y: 0 };
    };
    s.addEventListener('pointerup', up);
    s.addEventListener('pointercancel', up);
    return s;
  }
  station(id: string) {
    const S: Record<string, () => void> = {
      cases: () => screens.cases(this),
      radio: () => screens.radio(this),
      board: () => screens.boards(this),
      archive: () => screens.archive(this),
      ops: () => void screens.coop(this),
      desk: () => screens.profile(this),
      daily: () => void screens.daily(this),
      files: () => void screens.leaderboard(this),
      settings: () => screens.settings(this),
    };
    S[id]?.();
  }
  // ------------------------------------------------------------ field
  async begin(caseId: string, o: { blackbox?: boolean; link?: Link | null; duel?: boolean } = {}) {
    this.closePanel(true);
    const s = new Session(caseById(caseId), !!o.blackbox);
    s.link = o.link ?? null;
    void s.open(o.link?.code);
    await this.fade(true, 500);
    this.holo = null;
    this.cleanUi();
    audio.leave();
    void audio.score(null);
    const w = await this.load(caseId, 'Receiving case ' + s.c.no);
    if (o.link) this.link = o.link;
    Object.assign(this.view.post, { fade: 0, flash: 0, letter: 0, dof: 0, ping: -1 });
    this.field = new Field(this, s, w, { duel: !!o.duel });
    this.state = 'field';
    await this.fade(false, 900);
  }
  /** book a finished run: experience, bests, achievements */
  record(r: Result, s: Session) {
    const prev = save.best[r.caseId] ?? 0,
      before = rank().name;
    save.results[r.caseId] = r;
    save.best[r.caseId] = Math.max(prev, r.score);
    const gain = Math.round(r.score * (prev ? 0.35 : 1));
    save.xp += gain;
    save.cases++;
    save.accSum += Math.max(0, 1 - r.dist / 2e6);
    for (const [k, on] of Object.entries({
      language: ['plaque', 'menu', 'temple', 'mahjong', 'tea', 'bear', 'look'].some(x => s.found.has(x)),
      terrain: ['sunset', 'aurora', 'tower', 'trestle'].some(x => s.found.has(x)),
      sound: ['bells', 'ticks', 'huskies'].some(x => s.found.has(x)),
      objects: ['plate', 'taxi', 'boat', 'pawn', 'stilts', 'clock'].some(x => s.found.has(x)),
    }))
      save.skill[k] = (save.skill[k] ?? 0) + (on ? 1 : 0);
    persist();
    const good = r.dist < 25000;
    if (good) {
      this.achieve('case');
      if (!s.hints.length) this.achieve('nohint');
      if (r.traps.length) this.achieve('trap');
      if (r.blackbox) this.achieve('blackbox');
    }
    if (r.deductions.length >= 5) this.achieve('full');
    if (r.coop) this.achieve('pair');
    if (CASES.every(c => save.results[c.id])) this.achieve('chain');
    const now = rank().name;
    if (now !== before) this.toast('New rank', now);
    return gain;
  }
}
void BANDS;

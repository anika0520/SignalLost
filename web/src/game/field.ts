// Inside a case: the broken world, the receiver, inspection, and the hand-off to the reveal.
import * as THREE from 'three';
import type { Game } from './game.ts';
import type { Session } from './session.ts';
import type { World, Evidence } from '../world/kit.ts';
import { BANDS, type Band } from './cases.ts';
import { audio } from '../audio/audio.ts';
import { h, clear, icon, cv, trapFocus, wait } from '../ui/dom.ts';
import { Casebook, type Tab } from '../ui/casebook.ts';
import { save, persist } from './store.ts';
import { reveal } from './cinema.ts';
const HZ = (f: number) => (88 + f * 20).toFixed(1),
  PH = (p: number) => Math.round(p * 360);
export const carrier = (c: [number, number]) => `${HZ(c[0])} MHz, ${PH(c[1])}°`;
const LOCKED: Record<Band, string> = {
  form: 'Form recovered.',
  colour: 'Colour recovered.',
  language: 'Language recovered.',
  distance: 'Distance recovered.',
  sound: 'Sound recovered.',
};
export class Field {
  active = false;
  book: Casebook;
  private wave = new Map<number, number>();
  private hud: HTMLElement;
  private goal = h('p', { class: 'goal' });
  private prompt = h('div', { class: 'prompt', style: 'opacity:0' });
  private dot = h('div', { class: 'dotc' });
  private rxE: HTMLElement;
  private rx = { up: false, i: -1, f: 0.5, p: 0.5, hold: 0, m: 0, near: 0, turn: 0 };
  private scope;
  private dial;
  private comp;
  private hot: Evidence | null = null;
  private insp: {
    ev: Evidence;
    k: number;
    from: THREE.Vector3;
    q: THREE.Quaternion;
    fov: number;
    to: THREE.Vector3;
    tq: THREE.Quaternion;
    tf: number;
    dir: number;
    e: HTMLElement | null;
  } | null = null;
  private ping = -1;
  private glitch = 1;
  private off: () => void;
  private f = new THREE.Vector3();
  private why = '';
  ended = false;
  private rxI = h('span', null);
  private rxS = h('span', { class: 'mono' });
  private sf = h('input', { type: 'range', min: '0', max: '1', step: '.001', 'aria-label': 'Frequency' });
  private sp = h('input', { type: 'range', min: '0', max: '1', step: '.001', 'aria-label': 'Phase' });
  comms: HTMLElement | null = null;
  rival = '';
  private commsList = h('div', { class: 'chat' });
  private keysE: HTMLElement;
  private brief: HTMLElement | null = null;
  private mm: (e: PointerEvent) => void;
  private wh: (e: WheelEvent) => void;
  constructor(
    public g: Game,
    public s: Session,
    public w: World,
    public o: { duel: boolean },
  ) {
    const v = g.view;
    w.anchors.forEach((a, i) => {
      v.bands[i].set(a.p[0], a.p[1] + (w.floor?.(a.p[0], a.p[2]) ?? 0), a.p[2], 0);
      v.hot[i].set(v.bands[i].x, v.bands[i].y, v.bands[i].z, 0);
    });
    v.post.sig = 0;
    v.post.lens = w.rain ? 0.55 : 0;
    v.post.glitch = 1;
    void audio.enter(w, true);
    audio.hush(0.55);
    audio.broken(0);
    this.book = new Casebook(s, g.ensureGlobe(), {
      onClose: () => {
        this.resume();
      },
      onSubmit: a => void this.finish(a),
      setGlobe: on => {
        g.view.override = on ? { scene: g.globe.scene, cam: g.globe.cam } : null;
        if (on) {
          g.globe.u.uGlow.value = 1;
          g.view.resetExposure();
          g.view.post.exposure = 1.0;
          g.view.post.bloom = 0.12;
        } else g.view.grade();
      },
    });
    this.scope = cv('', (c, W, H) => this.drawScope(c, W, H));
    this.dial = cv('', (c, W) => this.drawDial(c, W));
    this.comp = cv('', (c, W) => this.drawCompass(c, W));
    this.comp.e.className = 'cmp';
    this.rxE = h(
      'div',
      { class: 'rx', role: 'group', 'aria-label': 'Receiver' },
      this.scope.e,
      h('div', { class: 'ln' }, this.rxI, this.rxS, h('button', { class: 'rxc', onclick: () => this.toggleRx() }, 'Lower')),
      h('div', { class: 'sl on' }, this.sf, this.sp),
    );
    this.sf.oninput = () => {
      this.rx.f = +this.sf.value;
    };
    this.sp.oninput = () => {
      this.rx.p = +this.sp.value;
    };
    const K: [string, string, () => void][] = [
      ['R', 'Receiver', () => this.toggleRx()],
      ['E', 'Inspect', () => this.use()],
      ['Q', 'Ping', () => this.doPing()],
      ['J', 'Casebook', () => this.open('notes')],
      ['B', 'Board', () => this.open('board')],
      ['M', 'Map', () => this.open('map')],
    ];
    if (s.link) K.push(['C', 'Talk', () => this.toggleComms()]);
    K.push(['Esc', 'Menu', () => this.menu()]);
    this.keysE = h(
      'div',
      { class: 'keys on' },
      K.map(([k, n, f]) => h('button', { onclick: f, tabindex: '-1' }, n, h('kbd', null, k))),
    );
    this.hud = h(
      'div',
      { class: 'hud off' },
      h('div', { class: 'tl' }, h('h2', null, s.c.title), this.dial.e, this.goal),
      this.comp.e,
      this.keysE,
      this.dot,
      this.prompt,
      this.rxE,
    );
    g.ui.prepend(h('div', { class: 'play' }, this.hud, g.stick()));
    this.off = s.on((e, mine) => this.event(e, mine));
    g.tick = (dt, t) => this.update(dt, t);
    g.canvas.onclick = () => {
      if (!this.active || !this.hot) return;
      if (g.player.locked || document.body.classList.contains('touch')) this.use();
    };
    this.mm = e => {
      if (this.rx.i >= 0 && this.rx.up && this.active && g.player.locked) {
        this.rx.f = cl(this.rx.f + e.movementX * 0.00055);
        this.rx.p = wrap(this.rx.p - e.movementY * 0.0011);
      }
    };
    this.wh = e => {
      if (this.rx.i >= 0 && this.rx.up && this.active) this.rx.f = cl(this.rx.f + Math.sign(e.deltaY) * 0.0022);
    };
    addEventListener('pointermove', this.mm);
    addEventListener('wheel', this.wh, { passive: true });
    this.showBrief();
    if (s.link) this.buildComms();
  }
  dispose() {
    this.off();
    removeEventListener('pointermove', this.mm);
    removeEventListener('wheel', this.wh);
    audio.receiver(false);
    if (this.book.open_) this.book.root.remove();
  }
  // ------------------------------------------------------------------ briefing
  private showBrief() {
    const c = this.s.c,
      r = (a: string, b: string) => h('li', null, h('span', null, a), h('span', null, b));
    this.brief = h(
      'div',
      { class: 'brief on' },
      h('p', { class: 'no' }, `Incoming transmission ${c.no}. Signal at 18%.`),
      h('h1', null, c.title),
      h(
        'ul',
        null,
        r('Architecture', c.origin.arch),
        r('Vegetation', c.origin.veg),
        r('Language', c.origin.lang),
        r('Climate', c.origin.climate),
        r('Coordinates', 'unavailable'),
      ),
      h(
        'div',
        { class: 'row' },
        h('button', { class: 'btn go', onclick: () => this.start() }, 'Step inside'),
        h('button', { class: 'btn quiet', onclick: () => void this.g.hq() }, 'Back to headquarters'),
      ),
      h(
        'p',
        { class: 'mute', style: 'margin-top:14px;font-size:14px;max-width:56ch' },
        'The place is real. This is an artistic reconstruction of it, and the story around it is fiction.',
      ),
    );
    this.g.ui.append(this.brief);
    trapFocus(this.brief)();
    audio.ui('static', 0.5);
  }
  private start() {
    this.brief?.remove();
    this.brief = null;
    this.active = true;
    this.g.player.on = true;
    this.hud.classList.remove('off');
    this.g.player.lock();
    void audio.score('m_' + this.w.id, { fade: 9, g: 0.55 });
    if (!save.seenHowto) {
      save.seenHowto = true;
      persist();
      this.later(
        () =>
          void audio.say(
            'n_howto',
            'This place is broken. Walk toward the noise, raise the receiver, and tune until the beating stops.',
            'NOVA',
          ),
        900,
      );
    }
    this.objective();
  }
  private resume() {
    this.active = !this.ended;
    this.g.player.on = this.active;
    this.hud.classList.toggle('off', !this.active);
    this.g.paused = false;
    if (this.active && !document.body.classList.contains('touch')) this.g.player.lock();
    audio.hush(this.s.locks.has('sound') ? 1 : 0.75);
  }
  // ------------------------------------------------------------------ events from the session, mine or my partner's
  /** true while a reloaded page is being brought up to date, when announcing each step would only be noise */
  quiet = false;
  /** delayed lines belong to the investigation: once it is over, or the player has left, they stay unsaid */
  private later(f: () => void, ms: number) {
    setTimeout(() => {
      if (!this.ended && this.g.field === this) f();
    }, ms);
  }
  private event(e: { type: string; [k: string]: unknown }, mine: boolean) {
    if (e.type === 'lock') this.recovered(e.band as Band, mine);
    if (e.type === 'evidence' && !mine && !this.quiet)
      this.g.toast('Your partner logged something', this.s.c.evidence.find(x => x.id === e.id)?.name);
    if (e.type === 'orbit') {
      const o = this.s.c.orbital.find(x => x.id === e.id);
      if (o && !mine) {
        this.g.toast('From orbit: ' + o.name, o.obs);
        audio.ui('ping', 0.4);
      }
    }
    if (e.type === 'link' && !mine && e.ok && !this.quiet)
      this.g.toast('Your partner connected two cards', this.s.deduction(e.deduction as string).title);
    if (this.s.found.size >= 2 && !this.s.links.length && e.type === 'evidence' && this.s.found.size === 3)
      this.later(() => void audio.say('n_board', 'You have enough to start connecting. Open the board.', 'NOVA'), 1600);
    if (this.o.duel) this.s.link?.send('rival', { locks: this.s.locks.size, found: this.s.found.size, deds: this.s.deds.length });
    this.objective();
  }
  private recovered(b: Band, mine: boolean) {
    const i = this.w.anchors.findIndex(a => a.band === b);
    this.wave.set(i, 0.1);
    this.glitch = 1;
    audio.ui('lock', 0.9);
    audio.ui('wave', 0.8);
    audio.recover(b);
    const n = this.s.locks.size;
    audio.broken(n / 5);
    if (!this.quiet) {
      this.later(() => void audio.say('n_' + b, LOCKED[b], 'NOVA'), 500);
      const v = this.s.c.voice[b];
      this.later(() => void audio.say(v.id, v.text), 2500);
    }
    if (b === 'sound') {
      audio.hush(1, 3);
      const m = this.s.c.evidence.find(x => x.kind === 'message');
      if (m)
        this.later(() => {
          if (this.s.add('evidence', { id: m.id })) this.g.toast('Logged: ' + m.name, m.obs);
        }, 6800);
    }
    if (n === 5)
      this.later(() => {
        void audio.say('n_restored', 'Signal restored. Now read it. What happened here, and where are we?', 'NOVA');
      }, 8200);
    void audio.score('m_' + this.w.id, { g: 0.55 + n * 0.09 });
    this.g.achieve('first');
  }
  objective() {
    const s = this.s,
      n = s.next;
    const miss = s.c.evidence.length - s.found.size;
    this.goal.textContent =
      (this.rival ? this.rival + ' ' : '') +
      (n && !s.locks.size
        ? document.body.classList.contains('touch')
          ? 'Open the receiver and follow the needle to the first carrier.'
          : 'Raise the receiver with R and follow the needle to the first carrier.'
        : n && s.found.size < s.locks.size
          ? `Next carrier: ${BANDS.find(b => b.id === n)!.name.toLowerCase()}. Inspect anything you can read on the way.`
          : n
            ? `Next carrier: ${BANDS.find(b => b.id === n)!.name.toLowerCase()}.`
            : s.found.size < 2
              ? 'The place is whole. Inspect what doesn’t fit.'
              : !s.links.length
                ? 'Open the board and connect what you have.'
                : s.deds.filter(d => !s.deduction(d).trap).length < 3
                  ? `${miss ? miss + ' more to find. ' : ''}Connect cards that rule something out.`
                  : 'When you’re sure, open the map and place your pin.');
  }
  // ------------------------------------------------------------------ input
  key(e: KeyboardEvent) {
    if (this.brief) return;
    if (this.book.open_) {
      if (e.code === 'KeyJ' || (e.code === 'KeyB' && this.book.tab === 'board') || (e.code === 'KeyM' && this.book.tab === 'map'))
        this.book.close();
      return;
    }
    if (this.insp) {
      if (e.code === 'KeyE' && this.insp.k >= 1) this.endInspect();
      return;
    }
    if (!this.active || e.repeat) return;
    const M: Record<string, () => void> = {
      KeyR: () => this.toggleRx(),
      KeyE: () => this.use(),
      KeyQ: () => this.doPing(),
      KeyJ: () => this.open('notes'),
      KeyT: () => this.open('analyzer'),
      KeyB: () => this.open('board'),
      KeyM: () => this.open('map'),
      KeyC: () => this.toggleComms(),
    };
    if (M[e.code]) {
      e.preventDefault();
      M[e.code]();
    }
  }
  escape(): boolean {
    if (this.brief) return false;
    if (this.book.open_) {
      this.book.close();
      return true;
    }
    if (this.insp) {
      this.endInspect();
      return true;
    }
    if (this.rx.up) {
      this.toggleRx();
      return true;
    }
    if (this.active && !this.ended) {
      this.menu();
      return true;
    }
    return false;
  }
  private menu() {
    this.g.sheet('Paused', [
      h(
        'p',
        { class: 'mute', style: 'margin-bottom:18px' },
        `${this.s.integrity}% recovered, ${this.s.found.size} of ${this.s.c.evidence.length} pieces logged.`,
      ),
      h(
        'div',
        { style: 'display:grid;gap:10px;max-width:320px' },
        h(
          'button',
          {
            class: 'btn go',
            onclick: () => {
              this.g.closePanel();
              this.resume();
            },
          },
          'Keep investigating',
        ),
        h(
          'button',
          {
            class: 'btn',
            onclick: () => this.g.station('settings'),
          },
          'Settings',
        ),
        h('button', { class: 'btn', onclick: () => void this.g.hq() }, 'Abandon case and leave'),
      ),
      h('h2', { style: 'font-size:21px;margin:30px 0 8px' }, 'How it works'),
      ...HOW(),
    ]);
  }
  open(t: Tab) {
    if (this.brief || this.insp || this.ended || !this.active) return;
    if (this.rx.up) this.toggleRx();
    this.active = false;
    this.g.player.on = false;
    this.g.player.free();
    this.hud.classList.add('off');
    this.g.ui.append(this.book.root);
    this.book.open(t);
    audio.hush(0.35);
  }
  private doPing() {
    if (this.ping >= 0 && this.ping < 0.9) return;
    this.ping = 0;
    this.g.view.pingP.copy(this.g.view.cam.position);
    audio.ui('ping', 0.5);
  }
  private toggleRx() {
    if (!this.active) return;
    if (!this.s.next && !this.rx.up) {
      this.g.toast('Nothing left to tune', 'All five carriers are locked.');
      return;
    }
    this.rx.up = !this.rx.up;
    this.rxE.classList.toggle('up', this.rx.up);
    this.keysE.style.visibility = this.rx.up && innerWidth < 1100 ? 'hidden' : '';
    audio.receiver(this.rx.up);
    audio.ui('click', 0.5);
    if (!this.rx.up) this.rx.i = -1;
  }
  // ------------------------------------------------------------------ inspection
  private canRead(e: Evidence) {
    return !e.needs || this.s.locks.has(e.needs);
  }
  private use() {
    const e = this.hot;
    if (!e || !this.active || this.insp) return;
    const c = this.s.c.evidence.find(x => x.id === e.id)!;
    if (!this.canRead(e)) {
      audio.ui('error', 0.35);
      return;
    }
    if (this.rx.up) this.toggleRx();
    this.active = false;
    this.g.player.on = false;
    this.g.player.free();
    this.hud.classList.add('off');
    const cam = this.g.view.cam;
    if (c.kind === 'audio') {
      audio.ui('shutter', 0.4);
      void audio.play(c.audio!, { bus: audio.voice, g: 0.9, dur: 9 });
      this.insp = {
        ev: e,
        k: 1,
        from: cam.position.clone(),
        q: cam.quaternion.clone(),
        fov: cam.fov,
        to: cam.position.clone(),
        tq: cam.quaternion.clone(),
        tf: cam.fov,
        dir: 1,
        e: null,
      };
      this.log(e.id, null);
      this.card(e.id);
      return;
    }
    const fy = this.w.floor?.(e.cam[0], e.cam[2]) ?? 0;
    const far = new THREE.Vector3(...e.p).distanceTo(cam.position) > 14;
    const to = far ? cam.position.clone() : new THREE.Vector3(e.cam[0], e.cam[1] + (this.w.floor ? fy * 0.5 : 0), e.cam[2]);
    const P = new THREE.Vector3(...e.p),
      d = P.distanceTo(to);
    const o = new THREE.Object3D();
    o.position.copy(to);
    const side = innerWidth > 820 ? 0.26 : 0;
    const tf = Math.max(9, Math.min(58, 2 * Math.atan((e.r * 1.75) / d) * 57.3));
    const r = new THREE.Vector3()
      .subVectors(P, to)
      .cross(new THREE.Vector3(0, 1, 0))
      .normalize();
    const aim = P.clone().addScaledVector(r, side * d * Math.tan(tf / 114.6) * (innerWidth / innerHeight));
    const mm = new THREE.Matrix4().lookAt(to, aim, new THREE.Vector3(0, 1, 0));
    this.insp = {
      ev: e,
      k: 0,
      from: cam.position.clone(),
      q: cam.quaternion.clone(),
      fov: cam.fov,
      to,
      tq: new THREE.Quaternion().setFromRotationMatrix(mm),
      tf,
      dir: 1,
      e: null,
    };
    audio.ui('open', 0.3);
  }
  private log(id: string, url: string | null) {
    const fresh = !this.s.found.has(id);
    if (fresh) {
      this.s.add('evidence', { id });
      audio.ui('found', 0.6);
    }
    if (url) this.s.photo(id, url);
    return fresh;
  }
  private card(id: string) {
    const c = this.s.c.evidence.find(x => x.id === id)!;
    const e = h(
      'div',
      { class: 'insp on', role: 'dialog', 'aria-label': c.name },
      h('h2', null, c.name),
      h('p', null, c.obs),
      this.s.blackbox ? null : h('p', { class: 'q' }, c.matters),
      h(
        'div',
        { class: 'row' },
        h('button', { class: 'btn go sm', 'data-first': '', onclick: () => this.endInspect() }, 'Keep looking'),
        h(
          'button',
          {
            class: 'btn sm',
            onclick: () => {
              this.endInspect(true);
              this.book.sel = id;
              this.active = true;
              this.open('analyzer');
            },
          },
          icon('lens', 16),
          'Analyze',
        ),
      ),
    );
    this.insp!.e = e;
    this.g.ui.append(e);
    trapFocus(e)();
  }
  private endInspect(jump = false) {
    const i = this.insp;
    if (!i || i.dir < 0) return;
    i.e?.remove();
    i.dir = -1;
    audio.hushVoice();
    if (jump) {
      this.insp = null;
      this.restoreCam(i.fov);
      return;
    }
    audio.ui('close', 0.3);
  }
  private restoreCam(fov: number) {
    const c = this.g.view.cam;
    c.fov = fov;
    c.updateProjectionMatrix();
    this.g.view.post.dof = 0;
  }
  // ------------------------------------------------------------------ frame
  private update(dt: number, t: number) {
    const v = this.g.view,
      cam = v.cam,
      s = this.s,
      g = this.g;
    const busy = !!this.brief || this.book.open_ || !!g.panel;
    if (!busy && !this.ended) s.elapsed += dt;
    if (this.book.open_) {
      if (this.book.mapOn) g.globe.tick(dt, t);
      else g.paused = true;
      if (this.book.mapOn) g.paused = false;
      return;
    }
    g.paused = false;
    const tuning = this.rx.up && this.rx.i >= 0;
    if (this.brief) {
      const a = t * 0.05;
      cam.position.set(
        this.w.spawn.p[0] + Math.sin(a) * 0.5,
        1.75 + (this.w.floor?.(this.w.spawn.p[0], this.w.spawn.p[2]) ?? 0),
        this.w.spawn.p[2],
      );
      cam.rotation.set((this.w.spawn.pitch ?? 0) + 0.03, this.w.spawn.yaw - 0.26 + Math.sin(a * 1.3) * 0.05, 0, 'YXZ');
    } else if (this.insp) this.inspect(dt);
    else {
      const p = g.player;
      if (tuning) {
        p.keys.has('KeyW');
      }
      p.update(dt, cam, !this.active || tuning);
    }
    cam.getWorldDirection(this.f);
    audio.listener(cam.position, this.f);
    // waves of recovery
    for (const [i, r] of this.wave) {
      const n = r + dt * (3.2 + r * 0.62);
      this.wave.set(i, n);
      v.bands[i].w = n;
      if (n > 420) {
        v.bands[i].w = 9999;
        this.wave.delete(i);
      }
    }
    if (s.locks.size === 5 && !this.wave.size) v.post.sig = 1;
    if (this.ping >= 0) {
      this.ping += dt;
      v.post.ping = this.ping;
      if (this.ping > 4) {
        this.ping = -1;
        v.post.ping = -1;
      }
    }
    const calm = save.settings.motion || save.settings.safe;
    this.glitch = Math.max(0, this.glitch - dt * 0.75);
    const idle = s.locks.size < 5 && !calm && Math.sin(t * 0.9) * Math.sin(t * 2.3 + 1) > 0.93 ? 0.22 * (1 - s.locks.size / 5) : 0;
    v.post.glitch = calm ? 0 : Math.max(this.glitch * 0.55, idle);
    // carriers
    let bi = -1,
      bd = 1e9;
    const nx = s.next;
    const P = g.player.p;
    this.w.anchors.forEach((a, i) => {
      const open = !s.locks.has(a.band),
        d = Math.hypot(a.p[0] - P.x, a.p[2] - P.z);
      const lead = a.band === nx;
      v.hot[i].w += ((open ? (lead ? (this.rx.up ? 1 : 0.62) : this.rx.up ? 0.4 : 0.14) : 0) - v.hot[i].w) * Math.min(1, dt * 4);
      if (open && (lead ? d - 6 : d) < bd && (lead || d < 2.6)) {
        bd = lead ? d - 6 : d;
        bi = i;
      }
    });
    if (bi >= 0) {
      const a = this.w.anchors[bi],
        dx = a.p[0] - P.x,
        dz = a.p[2] - P.z,
        d = Math.hypot(dx, dz);
      this.rx.near = Math.max(0, 1 - d / 26);
      let turn = Math.atan2(-dx, -dz) - g.player.yaw;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      this.rx.turn = turn;
      if (this.rx.up && d < 2.7 && this.rx.i !== bi) {
        this.rx.i = bi;
        const c = s.c.carriers[a.band];
        this.rx.f = cl(c[0] + (c[0] > 0.5 ? -1 : 1) * (0.2 + (0.12 * ((bi * 37) % 10)) / 10));
        this.rx.p = wrap(c[1] + 0.33);
        this.rx.hold = 0;
        audio.ui('hover', 0.5);
      }
    }
    if (tuning) this.tune(dt);
    else if (this.rx.up) {
      audio.tune(0.5, 0.5 + 0.4 * (1 - this.rx.near), this.rx.near * this.rx.near, this.rx.near * 0.5);
      this.rxI.textContent =
        this.rx.near > 0.9
          ? 'Close. Keep walking.'
          : Math.abs(this.rx.turn) < 0.35
            ? 'Carrier ahead'
            : this.rx.turn > 0
              ? 'Turn left'
              : 'Turn right';
      this.rxS.textContent = `signal ${Math.round(this.rx.near * 100)}%`;
    }
    if (this.active && !tuning) this.look(cam);
    else if (this.active) {
      this.prompt.style.opacity = '0';
      this.dot.classList.remove('hot');
    }
    if (!this.hud.classList.contains('off')) {
      this.dial.draw(t);
      this.comp.draw(t);
      if (this.rx.up) this.scope.draw(t);
    }
  }
  private look(cam: THREE.PerspectiveCamera) {
    let best: Evidence | null = null,
      bs = 0;
    const d = new THREE.Vector3();
    for (const e of this.w.evidence) {
      d.set(...e.p).sub(cam.position);
      const l = d.length(),
        a = d.normalize().dot(this.f);
      const au = e.r === 0 || this.s.c.evidence.find(x => x.id === e.id)?.kind === 'audio';
      const lim = au ? Math.cos(l < 6 ? 0.3 : 0.22) : Math.cos(Math.max(0.035, Math.atan(e.r / l) * 0.95));
      const ok = au ? l < 7 || l > 15 : l < 6.5 || e.r / l > 0.055;
      if (ok && a > lim && a - lim > -1 && a > bs) {
        if (au && !this.canRead(e)) continue;
        bs = a;
        best = e;
      }
    }
    const can = best ? this.canRead(best) : false;
    const id = best ? best.id + can + this.s.found.has(best.id) : '';
    if (id !== this.why) {
      this.why = id;
      this.hot = best;
      if (best) {
        const c = this.s.c.evidence.find(x => x.id === best!.id)!;
        const b = BANDS.find(b => b.id === best!.needs);
        clear(
          this.prompt,
          can
            ? [
                h('kbd', null, 'E'),
                h('span', null, c.kind === 'audio' ? 'Record what you’re hearing' : this.s.found.has(c.id) ? 'Look again' : 'Inspect'),
              ]
            : h('span', { class: 'why' }, `Too corrupted. Recover ${b?.name.toLowerCase()} first.`),
        );
        if (can) audio.ui('hover', 0.2);
      }
      this.prompt.style.opacity = best ? '1' : '0';
      this.dot.classList.toggle('hot', !!best && can);
    }
  }
  private inspect(dt: number) {
    const i = this.insp!,
      cam = this.g.view.cam,
      sp = save.settings.motion ? 20 : 1.05;
    const was = i.k;
    i.k = Math.max(0, Math.min(1, i.k + dt * sp * i.dir));
    const e = i.k * i.k * (3 - 2 * i.k);
    cam.position.lerpVectors(i.from, i.to, e);
    cam.quaternion.slerpQuaternions(i.q, i.tq, e);
    cam.fov = i.fov + (i.tf - i.fov) * e;
    cam.updateProjectionMatrix();
    const dist = new THREE.Vector3(...i.ev.p).distanceTo(cam.position);
    this.g.view.post.focus = Math.min(60, dist);
    this.g.view.post.dof = dist > 30 ? 0 : e * 0.8;
    if (i.dir > 0 && was < 1 && i.k >= 1 && !i.e) {
      audio.ui('shutter', 0.6);
      this.g.view.post.flash = save.settings.safe ? 0 : 0.35;
      void this.g.photo().then(u => {
        this.log(i.ev.id, u || null);
      });
      this.card(i.ev.id);
    }
    this.g.view.post.flash = Math.max(0, this.g.view.post.flash - dt * 1.6);
    if (i.dir < 0 && i.k <= 0) {
      this.insp = null;
      this.restoreCam(i.fov);
      this.why = '-';
      this.resume();
    }
  }
  private tune(dt: number) {
    const r = this.rx,
      b = this.w.anchors[r.i].band,
      c = this.s.c.carriers[b],
      k = this.g.player.keys,
      fine = k.has('ShiftLeft') ? 0.25 : 1;
    if (this.s.locks.has(b)) {
      r.i = -1;
      return;
    }
    const m = this.g.player.move;
    const mx = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0) + m.x,
      my = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) + m.y;
    r.f = cl(r.f + mx * dt * 0.085 * fine);
    r.p = wrap(r.p + my * dt * 0.15 * fine);
    this.sf.value = String(r.f);
    this.sp.value = String(r.p);
    const df = Math.abs(r.f - c[0]),
      dp = Math.min(Math.abs(r.p - c[1]), 1 - Math.abs(r.p - c[1]));
    const q = Math.max(0, 1 - df / 0.13) * 0.62 + Math.max(0, 1 - dp / 0.3) * 0.38;
    r.m = q;
    const hit = df < 0.0085 && dp < 0.028;
    r.hold = hit ? r.hold + dt : Math.max(0, r.hold - dt * 2);
    audio.tune(c[0], r.f, 1, q);
    const blind = this.blind();
    this.rxI.textContent = hit
      ? 'Hold it there'
      : blind
        ? 'No reference signal. Ask orbit for the carrier.'
        : df > 0.02
          ? 'A and D shift the pitch until the wobble stops'
          : 'W and S slide the wave until the two lines meet';
    this.rxS.textContent = `${HZ(r.f)} MHz  ${PH(r.p)}°`;
    if (r.hold > 0.85) {
      if (df < 0.0025 && dp < 0.008) this.g.achieve('ear');
      this.s.add('lock', { band: b });
      r.i = -1;
      this.toggleRx();
    }
  }
  private blind() {
    return !!this.s.link && !this.o.duel && this.s.link.peers.some(p => p.role === 'orbital');
  }
  // ------------------------------------------------------------------ instruments
  private drawScope(c: CanvasRenderingContext2D, W: number, H: number) {
    const r = this.rx,
      T = performance.now() / 1000;
    c.strokeStyle = '#17262b';
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 1; i < 12; i++) {
      c.moveTo((W * i) / 12, 0);
      c.lineTo((W * i) / 12, H - 26);
    }
    c.moveTo(0, (H - 26) / 2);
    c.lineTo(W, (H - 26) / 2);
    c.stroke();
    const h2 = (H - 26) / 2;
    const wv = (f: number, p: number, col: string, lw: number, n: number, dash: number[] = []) => {
      c.strokeStyle = col;
      c.lineWidth = lw;
      c.setLineDash(dash);
      c.beginPath();
      for (let x = 0; x <= W; x += 2) {
        const u = x / W;
        const a = Math.sin((u - 0.5) * (18 + f * 46) + p * 6.2832) * h2 * 0.62 * Math.sin(Math.PI * u) ** 0.6;
        const y = h2 + a + (n ? (Math.random() - 0.5) * n : 0);
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
      c.setLineDash([]);
    };
    if (r.i >= 0) {
      const q = this.s.c.carriers[this.w.anchors[r.i].band];
      if (!this.blind()) wv(q[0], q[1], '#e5a651', 1.6, 0, [3, 4]);
      wv(r.f, r.p, '#62d4e6', 2.4, (1 - r.m) * 26);
      if (r.hold > 0) {
        c.fillStyle = '#62d4e6';
        c.fillRect(0, H - 29, W * Math.min(1, r.hold / 0.85), 3);
      }
    } else {
      c.strokeStyle = '#62d4e6';
      c.lineWidth = 1.6;
      c.beginPath();
      for (let x = 0; x <= W; x += 2) {
        const u = x / W,
          tx = 0.5 - (r.turn / Math.PI) * 0.5;
        const pk = Math.exp(-Math.pow((u - tx) * 9, 2)) * r.near;
        const y = h2 + (Math.random() - 0.5) * (34 - 24 * pk) - pk * h2 * 0.85 * (0.75 + 0.25 * Math.sin(u * 160 + T * 22));
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
    const y0 = H - 24;
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * W;
      c.fillStyle = i % 10 ? '#4b585e' : '#aab6bb';
      c.fillRect(x, y0, 1, i % 10 ? 7 : 12);
      if (i % 20 === 0 && i && i < 100) {
        c.font = '10px JetBrains Mono Variable';
        c.fillText(String(88 + i / 5), x + 3, H - 3);
      }
    }
    const nx = r.i >= 0 ? r.f : 0.5 - (r.turn / Math.PI) * 0.5;
    c.fillStyle = '#ff6a4d';
    c.fillRect(Math.max(0, Math.min(1, nx)) * W - 1, y0 - 3, 2.5, 24);
  }
  private drawDial(c: CanvasRenderingContext2D, W: number) {
    const s = this.s,
      k = s.integrity / 100;
    for (let i = 0; i <= 50; i++) {
      const x = (i / 50) * (W - 2),
        on = i / 50 <= k;
      c.fillStyle = on ? '#62d4e6' : '#ffffff55';
      c.fillRect(x, 4, 1.4, i % 10 ? 7 : 13);
    }
    c.fillStyle = '#fff';
    c.fillRect(k * (W - 3), 0, 2.4, 20);
    c.font = '600 14px Manrope Variable';
    c.shadowColor = '#000';
    c.shadowBlur = 5;
    c.fillStyle = '#fff';
    c.fillText(`${s.integrity}% recovered`, 0, 38);
    let x = 0;
    c.font = '600 12.5px Manrope Variable';
    for (const b of BANDS) {
      const on = s.locks.has(b.id),
        n = s.next === b.id;
      c.fillStyle = on ? '#62d4e6' : n ? '#fff' : '#ffffffa6';
      c.fillText(b.name, x, 55);
      x += c.measureText(b.name).width + 13;
    }
    c.shadowBlur = 0;
  }
  private drawCompass(c: CanvasRenderingContext2D, W: number) {
    const hd = ((((-this.g.player.yaw * 180) / Math.PI) % 360) + 360) % 360;
    const g = c.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, '#fff0');
    g.addColorStop(0.25, '#fff');
    g.addColorStop(0.75, '#fff');
    g.addColorStop(1, '#fff0');
    c.fillStyle = g;
    c.shadowColor = '#000';
    c.shadowBlur = 4;
    c.font = '650 13px Manrope Variable';
    c.textAlign = 'center';
    for (let a = -70; a <= 70; a++) {
      const d = Math.round(hd + a),
        x = W / 2 + (((d - hd) / 70) * W) / 2;
      if (d % 5) continue;
      c.fillRect(x, 0, 1, d % 15 ? 6 : 10);
      if (d % 45 === 0) c.fillText(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][(((d / 45) % 8) + 8) % 8], x, 26);
    }
    c.shadowBlur = 0;
    c.fillStyle = '#ff6a4d';
    c.fillRect(W / 2 - 1, 0, 2, 13);
    c.textAlign = 'left';
  }
  // ------------------------------------------------------------------ talking
  buildComms() {
    const L = this.s.link!;
    this.comms = h(
      'div',
      { class: 'novas', style: 'display:none' },
      h('div', { class: 'hd' }, h('i'), 'Partner line'),
      this.commsList,
      h(
        'div',
        { class: 'qs' },
        ['Yes', 'No', 'Say again', 'Higher', 'Lower', 'I need the carrier', 'Look at the board', 'I’m sure'].map(q =>
          h('button', { onclick: () => L.send('quick', { text: q }) }, q),
        ),
      ),
      this.s.silent
        ? h('p', { class: 'mute', style: 'margin-top:9px' }, 'Silent investigator: signals, cards and pins only.')
        : (() => {
            const i = h('input', { placeholder: 'Message', maxLength: 160, 'aria-label': 'Message your partner' });
            return h(
              'form',
              {
                onsubmit: (e: Event) => {
                  e.preventDefault();
                  if (i.value.trim()) L.send('chat', { text: i.value.trim() });
                  i.value = '';
                },
              },
              i,
              h('button', { class: 'btn sm', type: 'submit' }, 'Send'),
            );
          })(),
    );
    this.g.ui.append(this.comms);
  }
  heard(who: string, text: string, mine: boolean) {
    this.commsList.append(h('div', null, h('b', null, mine ? 'You' : who), text));
    this.commsList.scrollTop = 1e6;
    if (!mine) {
      audio.ui('ping', 0.3);
      if (this.comms?.style.display === 'none') this.g.toast(who, text);
    }
  }
  private toggleComms() {
    if (!this.comms) return;
    const on = this.comms.style.display === 'none';
    this.comms.style.display = on ? '' : 'none';
    if (on) {
      this.g.player.free();
      (this.comms.querySelector('input') ?? this.comms.querySelector('button'))?.focus();
    } else this.g.player.lock();
  }
  // ------------------------------------------------------------------ ending
  private async finish(arg: string[]) {
    this.ended = true;
    this.active = false;
    this.g.player.on = false;
    this.hud.classList.add('off');
    this.comms?.remove();
    this.g.view.override = null;
    this.g.view.grade();
    this.g.paused = false;
    const p = this.s.submit(arg);
    void audio.say('n_submit', 'Final answer received. Stand by.', 'NOVA');
    await wait(200);
    const r = await p;
    await reveal(this.g, this, r, arg);
  }
}
const cl = (x: number) => Math.max(0, Math.min(1, x)),
  wrap = (x: number) => ((x % 1) + 1) % 1;
export const HOW = () =>
  [
    [
      'Tune',
      'Each place is missing five things. Raise the receiver, follow the needle to a carrier, then match its pitch and phase. When the wobble between the two tones disappears, that part of the world comes back.',
    ],
    [
      'Look',
      'Nothing glows. If something is worth reading, the dot in the centre of your view opens. Some things need a particular carrier first.',
    ],
    [
      'Connect',
      'On the board, tie two cards together. A pair that rules something out becomes a finding and narrows the globe. Some pairs feel right and prove nothing.',
    ],
    ['Commit', 'Place one pin, choose the three pieces of evidence behind it, and send it. You get one final answer.'],
  ].map(([a, b]) => h('div', { class: 'rowk', style: 'display:block' }, h('b', null, a), h('p', { class: 'mute' }, b)));

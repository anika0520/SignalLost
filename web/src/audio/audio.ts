// Mixer, positional ambience, adaptive score, voice with radio ducking, and the receiver's live oscillators.
import type { World } from '../world/kit.ts';
import { save } from '../game/store.ts';
const BASE = './assets/audio/';
type Loop = { src: AudioBufferSourceNode; g: GainNode; stop: (t?: number) => void };
class Audio_ {
  c!: AudioContext;
  master!: GainNode;
  music!: GainNode;
  sfx!: GainNode;
  amb!: GainNode;
  voice!: GainNode;
  duck!: GainNode;
  room!: ConvolverNode;
  roomG!: GainNode;
  muf!: BiquadFilterNode;
  private buf = new Map<string, Promise<AudioBuffer | null>>();
  private loops: Record<string, number> = {};
  private world: { stop: () => void }[] = [];
  private cur: { name: string; l: Loop } | null = null;
  ready = false;
  private vq: AudioBufferSourceNode | null = null;
  analyser!: AnalyserNode;
  onCaption: (t: string, who: string, dur: number) => void = () => {};
  private rx: { o1: OscillatorNode; o2: OscillatorNode; g: GainNode; n: GainNode; f: BiquadFilterNode } | null = null;
  async init() {
    if (this.ready) {
      await this.c.resume().catch(() => {});
      return;
    }
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.c = new C({ latencyHint: 'interactive' });
    const c = this.c,
      G = (v = 1) => {
        const g = c.createGain();
        g.gain.value = v;
        return g;
      };
    this.master = G(0);
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3.2;
    comp.attack.value = 0.006;
    comp.release.value = 0.22;
    this.master.connect(comp).connect(c.destination);
    this.analyser = c.createAnalyser();
    this.analyser.fftSize = 1024;
    comp.connect(this.analyser);
    this.music = G();
    this.duck = G();
    this.sfx = G();
    this.amb = G();
    this.voice = G();
    this.music.connect(this.duck).connect(this.master);
    this.voice.connect(this.master);
    this.muf = c.createBiquadFilter();
    this.muf.type = 'lowpass';
    this.muf.frequency.value = 20000;
    this.amb.connect(this.muf).connect(this.master);
    this.sfx.connect(this.master);
    this.room = c.createConvolver();
    this.roomG = G(0.22);
    this.sfx.connect(this.room);
    this.amb.connect(this.room);
    this.room.connect(this.roomG).connect(this.muf);
    this.setRoom('hard');
    this.ready = true;
    this.volumes();
    this.master.gain.setTargetAtTime(save.settings.master, c.currentTime, 0.3);
    this.loops = await fetch(BASE + 'loops.json')
      .then(r => r.json())
      .catch(() => ({}));
    await c.resume().catch(() => {});
  }
  volumes() {
    if (!this.ready) return;
    const s = save.settings,
      t = this.c.currentTime;
    this.master.gain.setTargetAtTime(s.master, t, 0.08);
    this.music.gain.setTargetAtTime(s.music * 0.55, t, 0.1);
    this.sfx.gain.setTargetAtTime(s.sfx, t, 0.1);
    this.voice.gain.setTargetAtTime(s.voice * 1.15, t, 0.1);
    this.ambT = s.sfx * 0.85;
    this.amb.gain.setTargetAtTime(this.ambT, t, 0.1);
  }
  private ambT = 0.8;
  load(n: string) {
    let b = this.buf.get(n);
    if (!b) {
      b = fetch(BASE + n + '.mp3')
        .then(r => {
          if (!r.ok) throw 0;
          return r.arrayBuffer();
        })
        .then(a => this.c.decodeAudioData(a))
        .catch(() => null);
      this.buf.set(n, b);
    }
    return b;
  }
  setRoom(kind: 'hard' | 'street' | 'canyon' | 'snow') {
    const [d, br, g] = ({ hard: [1.3, 0.8, 0.2], street: [1.9, 0.6, 0.2], canyon: [2.6, 0.5, 0.24], snow: [0.5, 0.3, 0.07] } as const)[
      kind
    ];
    const c = this.c,
      n = Math.floor(c.sampleRate * d),
      b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const x = b.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        const e = Math.pow(1 - i / n, 2.6) * Math.exp((-i / n) * 3.2);
        lp += (Math.random() * 2 - 1 - lp) * (br * (1 - (i / n) * 0.7));
        x[i] = lp * e * (i < c.sampleRate * 0.008 ? 0 : 1);
      }
    }
    this.room.buffer = b;
    this.roomG.gain.value = g;
  }
  async play(n: string, o: { g?: number; rate?: number; bus?: AudioNode; at?: number; dur?: number; pan?: number } = {}) {
    if (!this.ready) return null;
    const b = await this.load(n);
    if (!b) return null;
    const s = this.c.createBufferSource();
    s.buffer = b;
    s.playbackRate.value = o.rate ?? 1;
    const g = this.c.createGain();
    g.gain.value = o.g ?? 1;
    let t: AudioNode = s.connect(g);
    if (o.pan) {
      const p = this.c.createStereoPanner();
      p.pan.value = o.pan;
      t = t.connect(p);
    }
    t.connect(o.bus ?? this.sfx);
    s.start(0, o.at ?? 0, o.dur);
    return { s, g };
  }
  ui(n: string, g = 0.5) {
    void this.play(n, { g });
  }
  step(kind: string) {
    if (!this.ready) return;
    const i = Math.floor(Math.random() * 6);
    void this.play('step_' + kind, {
      g: 0.34 + Math.random() * 0.12,
      rate: 0.94 + Math.random() * 0.12,
      at: i * 0.6,
      dur: 0.5,
      pan: (Math.random() - 0.5) * 0.3,
    });
  }
  private async loop(n: string, out: AudioNode, gain: number, fade = 1.5): Promise<Loop | null> {
    const b = await this.load(n);
    if (!b) return null;
    const s = this.c.createBufferSource();
    s.buffer = b;
    s.loop = true;
    const L = this.loops[n] ?? b.duration;
    s.loopStart = 0.2;
    s.loopEnd = Math.min(b.duration, 0.2 + L);
    const g = this.c.createGain();
    g.gain.value = 0;
    g.gain.setTargetAtTime(gain, this.c.currentTime, fade / 3);
    s.connect(g).connect(out);
    s.start(0, 0.2 + Math.random() * L * (n.startsWith('m_') ? 0 : 1));
    return {
      src: s,
      g,
      stop: (t = 1.2) => {
        g.gain.cancelScheduledValues(this.c.currentTime);
        g.gain.setTargetAtTime(0, this.c.currentTime, t / 4);
        s.stop(this.c.currentTime + t * 1.6);
      },
    };
  }
  async score(n: string | null, o: { once?: boolean; fade?: number; g?: number } = {}) {
    if (!this.ready) return;
    if (this.cur?.name === n) return;
    const old = this.cur;
    this.cur = null;
    old?.l?.stop(o.fade ?? 2.5);
    if (!n) return;
    const tok = { name: n, l: null as unknown as Loop };
    this.cur = tok;
    if (o.once) {
      const p = await this.play(n, { bus: this.music, g: o.g ?? 1.5 });
      if (p)
        tok.l = {
          src: p.s,
          g: p.g,
          stop: (t = 1) => {
            p.g.gain.setTargetAtTime(0, this.c.currentTime, t / 4);
            p.s.stop(this.c.currentTime + t * 1.5);
          },
        };
    } else {
      const l = await this.loop(n, this.music, o.g ?? 1, o.fade ?? 4);
      if (l) tok.l = l;
    }
    if (this.cur !== tok) tok.l?.stop(0.5);
  }
  musicLevel(k: number, t = 1.5) {
    if (this.ready) this.duck.gain.setTargetAtTime(k, this.c.currentTime, t / 3);
  }
  /** place every sound of a world. band-gated sounds stay silent until that band is recovered */
  async enter(w: World, gated = true) {
    this.leave();
    if (!this.ready) return;
    this.setRoom(w.step === 'hard' ? 'hard' : w.step === 'snow' ? 'snow' : w.sky === 'city' ? 'canyon' : 'street');
    for (const s of w.sounds) {
      const p = this.c.createPanner();
      p.panningModel = 'HRTF';
      p.distanceModel = 'inverse';
      p.refDistance = s.ref;
      p.maxDistance = 600;
      p.rolloffFactor = 1.25;
      p.positionX.value = s.p[0];
      p.positionY.value = s.p[1];
      p.positionZ.value = s.p[2];
      const g = this.c.createGain();
      g.gain.value = gated && s.band ? 0 : 1;
      p.connect(g).connect(this.amb);
      const e = { id: s.id, band: s.band, g, stop: () => {}, dead: false };
      if (s.loop)
        void this.loop(s.id, p, s.gain).then(l => {
          if (l) {
            if (e.dead) l.stop(0.2);
            else
              e.stop = () => {
                e.dead = true;
                l.stop(1);
              };
          }
        });
      else {
        let id = 0;
        const go = () => {
          if (e.dead) return;
          void this.play(s.id, { bus: p, g: s.gain });
          id = window.setTimeout(go, (s.every![0] + Math.random() * (s.every![1] - s.every![0])) * 1000);
        };
        id = window.setTimeout(go, 1500 + Math.random() * 5000);
        e.stop = () => {
          e.dead = true;
          clearTimeout(id);
        };
      }
      e.stop ||= () => {};
      this.world.push(e);
    }
  }
  recover(band: string) {
    for (const e of this.world as unknown as { id: string; band?: string; g: GainNode }[])
      if (e.band === band) e.g.gain.setTargetAtTime(1, this.c.currentTime, 1.2);
  }
  leave() {
    this.world.forEach(w => {
      (w as unknown as { dead: boolean }).dead = true;
      w.stop();
    });
    this.world = [];
  }
  broken(k: number) {
    if (this.ready) this.muf.frequency.setTargetAtTime(420 + 19600 * Math.pow(k, 2.2), this.c.currentTime, 0.8);
  }
  hush(k: number, t = 1.5) {
    if (this.ready) this.amb.gain.setTargetAtTime(this.ambT * k, this.c.currentTime, t / 3);
  }
  listener(p: { x: number; y: number; z: number }, f: { x: number; y: number; z: number }) {
    if (!this.ready) return;
    const l = this.c.listener;
    if (l.positionX) {
      l.positionX.value = p.x;
      l.positionY.value = p.y;
      l.positionZ.value = p.z;
      l.forwardX.value = f.x;
      l.forwardY.value = f.y;
      l.forwardZ.value = f.z;
      l.upX.value = 0;
      l.upY.value = 1;
      l.upZ.value = 0;
    } else {
      l.setPosition(p.x, p.y, p.z);
      l.setOrientation(f.x, f.y, f.z, 0, 1, 0);
    }
  }
  async say(id: string, text: string, who = 'Transmission'): Promise<number> {
    const b = this.ready ? await this.load(id) : null;
    const d = b?.duration ?? Math.max(2.2, text.length * 0.062);
    this.onCaption(text, who, d);
    if (b) {
      try {
        this.vq?.stop();
      } catch {
        /* already ended */
      }
      const s = this.c.createBufferSource();
      s.buffer = b;
      s.connect(this.voice);
      s.start();
      this.vq = s;
      this.musicLevel(0.45, 0.5);
      s.onended = () => {
        if (this.vq === s) {
          this.vq = null;
          this.musicLevel(1, 2);
        }
      };
    }
    return d;
  }
  hushVoice() {
    try {
      this.vq?.stop();
    } catch {
      /* */
    }
    this.vq = null;
    this.onCaption('', '', 0);
    this.musicLevel(1);
  }
  /** the receiver: two real tones. As they approach the same pitch the beating between them slows and stops. */
  receiver(on: boolean) {
    if (!this.ready) return;
    const c = this.c;
    if (on && !this.rx) {
      const o1 = c.createOscillator(),
        o2 = c.createOscillator(),
        g = c.createGain(),
        n = c.createGain(),
        f = c.createBiquadFilter();
      o1.type = 'sine';
      o2.type = 'triangle';
      g.gain.value = 0;
      n.gain.value = 0;
      f.type = 'bandpass';
      f.Q.value = 2.5;
      f.frequency.value = 1600;
      const nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate),
        d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const ns = c.createBufferSource();
      ns.buffer = nb;
      ns.loop = true;
      ns.connect(f).connect(n).connect(this.sfx);
      const m = c.createGain();
      m.gain.value = 0.5;
      o1.connect(m);
      o2.connect(m);
      m.connect(g).connect(this.sfx);
      o1.start();
      o2.start();
      ns.start();
      this.rx = { o1, o2, g, n, f };
      (this.rx as unknown as { ns: AudioBufferSourceNode }).ns = ns;
    } else if (!on && this.rx) {
      const r = this.rx;
      this.rx = null;
      const t = c.currentTime;
      r.g.gain.setTargetAtTime(0, t, 0.06);
      r.n.gain.setTargetAtTime(0, t, 0.06);
      setTimeout(() => {
        r.o1.stop();
        r.o2.stop();
        (r as unknown as { ns: AudioBufferSourceNode }).ns.stop();
      }, 500);
    }
  }
  tune(target: number, mine: number, strength: number, match: number) {
    const r = this.rx;
    if (!r) return;
    const t = this.c.currentTime,
      f0 = 330;
    r.o1.frequency.setTargetAtTime(f0 + target * 120, t, 0.03);
    r.o2.frequency.setTargetAtTime(f0 + mine * 120, t, 0.03);
    r.g.gain.setTargetAtTime(0.05 + 0.11 * strength, t, 0.08);
    r.n.gain.setTargetAtTime((1 - match) * 0.2 * (0.35 + 0.65 * strength), t, 0.06);
    r.f.frequency.setTargetAtTime(900 + 2600 * mine, t, 0.05);
  }
}
export const audio = new Audio_();

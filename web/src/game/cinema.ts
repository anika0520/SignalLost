// Set pieces: the first transmission, the reveal, and the last case.
import * as THREE from 'three';
import type { Game } from './game.ts';
import type { Field } from './field.ts';
import { audio } from '../audio/audio.ts';
import { h, clear, wait, icon, trapFocus } from '../ui/dom.ts';
import { save, persist, type Result } from './store.ts';
import { CASES, FINALE, BANDS } from './cases.ts';
import { ll } from '../globe/globe.ts';
import { fmtLL, fmtKm, fmtTime } from './geo.ts';
import { api } from '../net/net.ts';
const E = (x: number) => {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
};
/** where the sun was overhead at the moment of each transmission: the globe is lit by the same evidence you were */
const NOON: Record<string, [number, number]> = { rovinj: [23.4, -90], hongkong: [-8, -15], longyearbyen: [-22.8, 13] };
const calm = () => save.settings.motion || save.settings.safe;

export async function intro(g: Game) {
  g.state = 'title';
  const gl = g.ensureGlobe();
  await gl.loaded;
  g.view.override = { scene: gl.scene, cam: gl.cam };
  gl.u.uMap.value = 0;
  gl.u.uCloud.value = 0.95;
  const S = gl.u.uSun.value as THREE.Vector3;
  const P = g.view.post;
  Object.assign(P, { sig: 1, exposure: 1.05, bloom: 0.22, fade: 1, sat: 1.05, con: 1.06, vig: 0.5 });
  const sat = satellite();
  gl.scene.add(sat.g);
  let t0 = -1,
    alive = true,
    fly = 0,
    glow = 0;
  const orbit = (t: number) => {
    const a = t * 0.012;
    const la = 34 + Math.sin(a) * 4,
      lo = 8 + t * 0.55;
    const up = ll(la, lo, 1);
    const p = up.clone().multiplyScalar(1.3 - fly * 0.25);
    const nx = ll(la + 17, lo + 24, 1);
    gl.cam.position.copy(p);
    gl.cam.up.copy(up);
    gl.cam.lookAt(nx.multiplyScalar(1.02 + fly * 0.05));
    gl.cam.fov = 44 - fly * 18;
    gl.cam.near = 0.001;
    const east = ll(la - 12, lo + 101, 1);
    S.copy(east).normalize();
    gl.sync(t);
    const f = new THREE.Vector3();
    gl.cam.getWorldDirection(f);
    const r = f.clone().cross(up).normalize();
    sat.g.position
      .copy(p)
      .addScaledVector(f, 0.3)
      .addScaledVector(r, 0.098 + Math.sin(t * 0.05) * 0.008)
      .addScaledVector(up, 0.052);
    sat.g.quaternion.setFromRotationMatrix(
      new THREE.Matrix4().lookAt(new THREE.Vector3(), f.clone().add(r.clone().multiplyScalar(-0.8)), up),
    );
    sat.g.rotateX(0.4);
    sat.sun.value.copy(S);
  };
  g.tick = (dt, t) => {
    if (t0 < 0) t0 = t;
    glow += (1 - glow) * dt * 0.6;
    if (alive) orbit(t - t0 + 20);
    P.glitch = calm() ? 0 : Math.max(0, P.glitch - dt * 0.8);
  };
  const first = !save.seenIntro;
  const mark = h('h1', { class: 'mark', 'data-t': 'SIGNAL\n  LOST' }, h('span', null, 'SIGNAL'), h('span', { class: 'l2' }, 'LOST'));
  const title = h(
    'div',
    { class: 'title' },
    mark,
    h('p', { class: 'sub' }, 'The world is hiding in plain sight.'),
    h(
      'div',
      { class: 'row' },
      h('button', { class: 'btn go', 'data-first': '', onclick: () => void go() }, 'Establish connection'),
      h('button', { class: 'btn', onclick: () => g.station('settings') }, icon('gear', 18), 'Settings'),
      first
        ? null
        : h(
            'button',
            {
              class: 'btn quiet',
              onclick: () => {
                title.remove();
                void run(true);
              },
            },
            'Replay the first transmission',
          ),
    ),
  );
  const go = async () => {
    await audio.init();
    audio.ui('click', 0.7);
    title.classList.remove('in');
    title.style.pointerEvents = 'none';
    const t1 = performance.now();
    if (!calm()) {
      audio.ui('boom', 0.5);
      const st = () => {
        const k = E((performance.now() - t1) / 1500);
        fly = k;
        if (k < 1 && alive) requestAnimationFrame(st);
      };
      st();
      await wait(1050);
      P.glitch = 1;
      audio.ui('static', 0.5);
      await wait(420);
    }
    alive = false;
    void audio.score(null, { fade: 1.5 });
    await g.fade(true, 300);
    title.remove();
    gl.scene.remove(sat.g);
    g.tick = null;
    P.fade = 0;
    gl.cam.fov = 38;
    gl.u.uMap.value = 1;
    await g.hq(true);
  };
  const land = () => {
    save.seenIntro = true;
    persist();
    title.classList.add('on');
    g.ui.append(title);
    void title.offsetWidth;
    title.classList.add('in');
    if (!calm()) {
      mark.classList.add('gx');
      setTimeout(() => mark.classList.remove('gx'), 900);
    }
    trapFocus(title)();
  };
  const run = async (force = false) => {
    if (!first && !force) {
      P.fade = 0;
      land();
      return;
    }
    await audio.init();
    let sk = false;
    const stop = () => {
      sk = true;
      g.skip = null;
      audio.hushVoice();
    };
    g.skip = stop;
    const w = async (ms: number) => {
      const e = performance.now() + ms;
      while (!sk && performance.now() < e) await wait(40);
    };
    P.fade = 1;
    void audio.score('m_intro', { once: true, g: 1.7 });
    const lay = h(
      'div',
      { style: 'position:absolute;inset:0' },
      h('button', { class: 'btn quiet on', style: 'position:absolute;right:22px;bottom:20px', onclick: stop }, 'Skip'),
    );
    const dot = h('i', {
      style:
        'position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2px;border-radius:50%;background:#4de0a0;box-shadow:0 0 16px 3px #4de0a0aa',
    });
    lay.append(dot);
    g.ui.append(lay);
    audio.ui('static', 0.22);
    await w(2600);
    const co = async (n: number) => {
      for (let i = 0; i < n && !sk; i++) {
        const e = h(
          'span',
          { class: 'coords', style: `left:${8 + Math.random() * 74}%;top:${10 + Math.random() * 74}%` },
          fmtLL(Math.random() * 150 - 70, Math.random() * 360 - 180),
        );
        lay.append(e);
        await w(130 + Math.random() * 180);
        e.remove();
      }
    };
    const flash = async (ms: number) => {
      if (calm()) return;
      P.glitch = 1;
      P.fade = 0.25;
      audio.ui('static', 0.3);
      await w(ms);
      P.fade = 1;
    };
    const L: [string, string][] = [
      ['v_intro1', 'If you’re receiving this transmission, something has gone wrong.'],
      ['v_intro2', 'We don’t know where it originated. We don’t know who sent it.'],
      ['v_intro3', 'And we don’t know how long it will remain accessible.'],
    ];
    for (const [i, l] of L.entries()) {
      if (sk) break;
      const d = await audio.say(l[0], l[1], 'Unknown sender');
      void co(3 + i * 2);
      await w(d * 1000 * 0.7);
      if (i) await flash(150 + i * 60);
      await w(d * 1000 * 0.3 + 120);
    }
    dot.remove();
    if (!sk) {
      const late = 17000 - 2600 - 13400;
      if (late > 0) await w(Math.min(900, late));
    }
    lay.remove();
    g.skip = null;
    if (sk) audio.ui('boom', 0.6);
    if (!calm()) {
      P.glitch = 1;
      P.flash = 0.5;
    }
    const s = performance.now();
    const up = () => {
      const k = (performance.now() - s) / 1600;
      P.fade = Math.max(0, 1 - k);
      P.flash = Math.max(0, 0.5 - k);
      if (k < 1) requestAnimationFrame(up);
    };
    up();
    await wait(calm() ? 50 : 500);
    land();
  };
  if (first) {
    P.fade = 1;
    const pre = h(
      'div',
      { class: 'pre on' },
      h('div', { class: 'dot' }),
      h('p', { style: 'font-size:20px;max-width:30ch' }, 'A signal is waiting.'),
      h(
        'button',
        {
          class: 'btn go',
          'data-first': '',
          onclick: () => {
            pre.remove();
            void run();
          },
        },
        'Receive it',
      ),
      h('p', { class: 'mute', style: 'max-width:40ch' }, 'Best with headphones. The opening flickers; you can turn that off.'),
      h(
        'label',
        { style: 'display:flex;gap:12px;align-items:center' },
        h('input', {
          type: 'checkbox',
          class: 'sw on',
          checked: save.settings.safe,
          onchange: (e: Event) => {
            save.settings.safe = (e.target as HTMLInputElement).checked;
            persist();
          },
        }),
        'No flicker or glitching',
      ),
    );
    g.ui.append(pre);
    trapFocus(pre)();
  } else void run();
}
function satellite() {
  const g = new THREE.Group();
  const sun = { value: new THREE.Vector3(1, 0, 0) };
  const m = (c: string, k = 1) =>
    new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: THREE.DoubleSide,
      uniforms: { s: sun },
      vertexShader:
        'precision highp float;in vec3 position,normal;uniform mat4 projectionMatrix,viewMatrix,modelMatrix;out vec3 n,p;void main(){n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',
      fragmentShader: `precision highp float;in vec3 n,p;uniform vec3 s;layout(location=0) out vec4 o;void main(){float d=max(dot(n,s),0.);vec3 c=${c};o=vec4(c*(d*${(2.6 * k).toFixed(1)}+.035)+vec3(.02,.05,.10)*(.5-.5*n.y),1.);}`,
    });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.012, 0.018), m('vec3(.72,.60,.36)*(.7+.3*step(.5,fract(p.x*420.+p.y*300.)))'));
  g.add(b);
  const P = m('mix(vec3(.05,.09,.24),vec3(.5,.55,.62),max(step(.93,fract(p.x*230.)),step(.90,fract(p.y*170.))))');
  for (const s of [-1, 1]) {
    const q = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.014, 0.0004), P);
    q.position.x = s * 0.029;
    g.add(q);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.008), m('vec3(.6)'));
    r.rotation.z = Math.PI / 2;
    r.position.x = s * 0.008;
    g.add(r);
  }
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 24, 10, 0, 6.3, 0, 1.0), m('vec3(.85)', 0.8));
  d.rotation.x = Math.PI / 2;
  d.position.z = -0.017;
  g.add(d);
  return { g, sun };
}

type Outcome = { dist: number; actual: { lat: number; lon: number }; parts: Record<string, number> };
export async function reveal(g: Game, f: Field, r: Outcome, arg: string[]) {
  const s = f.s,
    w = f.w,
    v = g.view,
    P = v.post,
    gl = g.globe,
    pin = s.pin!,
    near = r.dist < 25000;
  g.state = 'cinema';
  let sk = false;
  const lay = h('div', { class: 'rev' });
  const skb = h(
    'button',
    { class: 'btn quiet on', style: 'position:absolute;right:22px;bottom:20px;z-index:3', onclick: () => stop() },
    'Skip',
  );
  const stop = () => {
    sk = true;
    g.skip = null;
  };
  g.skip = stop;
  g.ui.append(lay, skb);
  const cam = v.cam;
  const A = new THREE.Vector3(...w.reveal.from),
    B = new THREE.Vector3(...w.reveal.to),
    L = new THREE.Vector3(...w.reveal.look),
    F0 = cam.position.clone();
  void audio.score(null, { fade: 1.6 });
  audio.hush(0, 1.6);
  P.dof = 0;
  const co = h('div', { class: 'co' });
  lay.append(co);
  const txt = fmtLL(r.actual.lat, r.actual.lon);
  let phase = 0,
    t0 = 0,
    hit = false,
    typed = 0,
    waves = false,
    globeOn = false,
    k2: { value: number } | null = null;
  const dur = calm() ? 0.6 : 1;
  const wet = P.lens;
  const show = () => {
    P.lens = wet;
    gl.u.uLine.value = 0;
    if (globeOn) {
      globeOn = false;
      v.override = null;
      v.grade();
    }
    v.bands.forEach(b => (b.w = 9999));
    P.sig = 1;
    P.glitch = 0;
    P.fade = 0;
    P.ping = -1;
    v.resetExposure();
  };
  const name = () => {
    const t = h(
      'div',
      { class: 'nm' },
      h('h1', { class: 'disp' }, s.c.report.place.split(',')[0]),
      h('p', null, s.c.report.country + (near ? '' : `. You were ${fmtKm(r.dist)} away.`)),
    );
    lay.append(t);
  };
  await new Promise<void>(done => {
    g.tick = (dt, now) => {
      if (!t0) t0 = now;
      const t = sk ? 99 : ((now - t0) / dur) * (calm() ? 1.6 : 1);
      if (phase === 0) {
        P.fade = E(t / 1.1);
        if (t > 1.5) {
          const n = Math.min(txt.length, Math.floor((t - 1.5) * 13));
          if (n > typed) {
            typed = n;
            co.textContent = txt.slice(0, n);
            if (!sk && n % 2) audio.ui('type', 0.5);
          }
        }
        cam.position.copy(F0);
        if (t > 4) {
          phase = 1;
          co.remove();
          if (!sk) void audio.score('m_reveal', { once: true, g: 1.75 });
        }
      }
      if (phase === 0 && t < 4 && t > 0.1 && !waves) {
        waves = true;
      }
      if (phase === 1) {
        const q = t - 4;
        P.fade = Math.max(0, 1 - q / 0.5);
        if (waves) {
          waves = false;
          P.sig = 0;
          v.bands.forEach(b => {
            b.set(A.x, A.y, A.z, 0);
          });
          if (!calm()) P.glitch = 1;
        }
        v.bands.forEach((b, i) => {
          const u = q - 0.6 - i * 0.85;
          b.w = u > 0 ? 1 + u * 5 + u * u * u * 1.6 : 0;
        });
        P.glitch = Math.max(0, P.glitch - dt);
        const k = E(q / 8.2);
        cam.position.lerpVectors(A, B, k);
        cam.position.y = A.y + (B.y - A.y) * k * k;
        look(cam, L.clone().lerp(new THREE.Vector3(L.x, L.y + 6, L.z), k));
        cam.fov = 58;
        cam.updateProjectionMatrix();
        if (t > 11.2) {
          phase = 2;
          if (!calm()) P.glitch = 1;
          if (!sk) audio.ui('static', 0.35);
          globeOn = true;
          v.override = { scene: gl.scene, cam: gl.cam };
          gl.clear();
          gl.u.uMap.value = 0;
          gl.u.uCloud.value = 0.55;
          gl.u.uGlow.value = 1;
          P.exposure = 1.1;
          P.bloom = 0.2;
          (gl.u.uSun.value as THREE.Vector3).copy(ll(...NOON[s.c.id])).normalize();
          gl.u.uCity.value = 2;
          gl.u.uLine.value = 0.42;
          P.lens = 0; // the rain stays in the street
          gl.jump(r.actual.lat, r.actual.lon, 1.1);
          const mid = r.dist > 9e6 ? 3.1 : r.dist > 2e6 ? 2.7 : r.dist > 4e5 ? 1.9 : 1.55;
          gl.fly(r.actual.lat, r.actual.lon, mid);
          gl.pin(pin.lat, pin.lon, [1.7, 0.5, 0.25], 0.8);
          k2 = gl.arc(pin, r.actual, near ? [0.3, 1.6, 1.1] : [1.7, 0.8, 0.3]);
          gl.pin(r.actual.lat, r.actual.lon, [0.3, 1.8, 1.9], 1);
        }
      }
      if (phase === 2) {
        P.glitch = Math.max(0, P.glitch - dt * 1.6);
        if (k2) k2.value = E((t - 12.3) / 2.6);
        gl.tick(dt * 0.5, now);
        if (t > 15.6) {
          gl.zoom(1 - dt * (t - 15.6) * 3.4);
          P.flash = calm() ? 0 : E((t - 16.3) / 0.7);
          if (calm()) P.fade = E((t - 16.3) / 0.7);
        }
        if (t > 17) {
          phase = 3;
          hit = true;
        }
      }
      if (hit) {
        hit = false;
        show();
        P.flash = calm() || sk ? 0 : 1;
        audio.hush(0.9, 5);
        audio.broken(1);
        name();
        if (sk) void audio.score('m_reveal', { once: true, g: 1.75 });
        setTimeout(() => void audio.say('n_' + s.c.id, s.c.report.place + '.', 'NOVA'), 1500);
        setTimeout(
          () =>
            void audio.say(
              near ? 'n_close' : 'n_far',
              near ? 'You found it.' : 'Not there. But you were listening to the right things.',
              'NOVA',
            ),
          4300,
        );
      }
      if (phase === 3) {
        P.flash = Math.max(0, P.flash - dt * 0.8);
        P.fade = Math.max(0, P.fade - dt * 1.5);
        const q = (now - t0) * 0.02;
        cam.position.set(B.x + Math.sin(q * 3) * 3.2, B.y * 0.55 + 3 + Math.sin(q * 2) * 1.2, B.z + Math.cos(q * 2) * 1.5);
        look(cam, L);
        cam.fov = 54;
        cam.updateProjectionMatrix();
        const d = new THREE.Vector3();
        cam.getWorldDirection(d);
        audio.listener(cam.position, d);
        if (sk ? now - t0 > 0 && ++typed > 170 : t > 24.5) {
          phase = 4;
          done();
        }
      }
      if (phase === 4) {
        const q = (now - t0) * 0.02;
        cam.position.set(B.x + Math.sin(q * 3) * 3.2, B.y * 0.55 + 3 + Math.sin(q * 2) * 1.2, B.z + Math.cos(q * 2) * 1.5);
        look(cam, L);
      }
      if (sk && phase < 3) {
        phase = 3;
        hit = true;
        co.remove();
        typed = 0;
      }
    };
  });
  g.skip = null;
  skb.remove();
  lay.remove();
  const res: Result = {
    caseId: s.c.id,
    score: r.parts.total,
    parts: r.parts,
    dist: r.dist,
    actual: r.actual,
    lat: pin.lat,
    lon: pin.lon,
    seconds: Math.round(s.elapsed),
    hints: s.cost,
    deductions: s.deds.filter(d => !s.deduction(d).trap),
    traps: s.deds.filter(d => s.deduction(d).trap),
    argument: arg,
    events: s.events,
    at: Date.now(),
    coop: s.link && !f.o.duel ? s.link.peers.find(p => !p.me)?.name : undefined,
    blackbox: s.blackbox,
  };
  const gain = g.record(res, s);
  void api.publish();
  s.link?.send(f.o.duel ? 'result' : 'revealed', { score: res.score, dist: res.dist, lat: pin.lat, lon: pin.lon });
  report(g, res, { gain, shot: await g.photo(), rival: f.rival });
}
const look = (c: THREE.Camera, p: THREE.Vector3) => {
  c.up.set(0, 1, 0);
  c.lookAt(p);
};

export function report(g: Game, r: Result, o: { gain?: number; shot?: string; rival?: string; back?: () => void } = {}) {
  const c = CASES.find(x => x.id === r.caseId)!,
    a = r.actual,
    near = r.dist < 25000;
  const bar = (n: string, x: number, m: number) =>
    h(
      'div',
      { class: 'bar' },
      h('span', null, n),
      h('i', { style: `--w:${Math.max(0, Math.min(100, (x / m) * 100))}%` }),
      h('span', null, x.toLocaleString('en-US')),
    );
  const missed = c.evidence.filter(e => !r.events.some(v => v.type === 'evidence' && v.id === e.id));
  const name = (i: string) => c.evidence.find(e => e.id === i)?.name ?? i;
  const li = (x: string[]) =>
    h(
      'ul',
      null,
      x.map(t => h('li', null, t)),
    );
  const text = `SIGNAL LOST, case ${c.no}\n${near ? 'Located' : 'Missed by ' + fmtKm(r.dist)}. ${r.score.toLocaleString('en-US')} points in ${fmtTime(r.seconds)}.\n${c.evidence.map(e => (r.argument.includes(e.id) ? '◆' : missed.includes(e) ? '◇' : '◈')).join('')}  ${r.deductions.length}/5 connections`;
  const card = h('img', { alt: 'Result card', style: 'width:100%;border-radius:4px;display:none;margin-top:14px' });
  const e = h(
    'div',
    { class: 'report', role: 'dialog', 'aria-label': 'Investigation report' },
    h(
      'div',
      { class: 'in' },
      h('h1', null, near ? `It was ${c.report.place}` : `It was ${c.report.place}, not there`),
      h('p', { class: 'mute mono' }, fmtLL(a.lat, a.lon)),
      h(
        'div',
        { class: 'big' },
        h('b', null, r.score.toLocaleString('en-US')),
        h('span', { class: 'mute' }, `points${o.gain ? `, ${o.gain.toLocaleString('en-US')} experience` : ''}`),
      ),
      h(
        'p',
        null,
        near ? `Your pin was ${fmtKm(r.dist)} from the camera.` : `Your pin was ${fmtKm(r.dist)} away.`,
        r.coop ? ` Solved with ${r.coop}.` : '',
        o.rival ? ' ' + o.rival : '',
      ),
      h(
        'section',
        null,
        bar('Accuracy', r.parts.accuracy, 5000),
        bar('Connections', r.parts.reasoning, 2000),
        bar('Argument', r.parts.argument, 1000),
        bar('Efficiency', r.parts.efficiency, 1000),
        bar('Time', r.parts.time, 1000),
      ),
      h('section', null, h('h2', null, 'Why here'), h('p', null, c.report.why)),
      h('section', null, h('h2', null, 'Why it was hard'), h('p', null, c.report.hard)),
      h(
        'section',
        null,
        h('h2', null, 'Your argument'),
        r.argument.length
          ? li(r.argument.map(i => `${name(i)}${c.report.key.includes(i) ? ', one of the strongest pieces here' : ''}`))
          : h('p', { class: 'mute' }, 'None given.'),
        missed.length
          ? h('p', { class: 'mute', style: 'margin-top:8px' }, `You walked past: ${missed.map(m => m.name.toLowerCase()).join(', ')}.`)
          : null,
      ),
      h(
        'section',
        null,
        h('h2', null, `About ${c.report.place.split(',')[0]}`),
        li(c.report.context),
        h(
          'p',
          { class: 'mute', style: 'margin-top:8px;font-size:14px' },
          'The place and these facts are real. The street you walked is an artistic reconstruction, and the transmission is fiction.',
        ),
      ),
      h('section', null, h('h2', null, 'Replay'), replay(r)),
      h(
        'section',
        { style: 'display:flex;gap:10px;flex-wrap:wrap' },
        h(
          'button',
          {
            class: 'btn go',
            'data-first': '',
            onclick: () => {
              e.remove();
              o.back ? o.back() : void g.hq();
            },
          },
          o.back ? 'Back' : 'Return to headquarters',
        ),
        h(
          'button',
          {
            class: 'btn',
            onclick: async () => {
              try {
                await navigator.clipboard.writeText(text);
                g.toast('Result copied', 'It doesn’t give the place away.');
              } catch {
                g.toast('Copy was blocked', 'Select the text by hand instead.', true);
              }
            },
          },
          icon('copy', 16),
          'Copy result',
        ),
        o.shot
          ? h(
              'button',
              {
                class: 'btn',
                onclick: () => {
                  void shareCard(r, o.shot!, near).then(u => {
                    card.src = u;
                    card.style.display = 'block';
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  });
                },
              },
              'Make a picture card',
            )
          : null,
      ),
      card,
    ),
  );
  g.ui.append(e);
  trapFocus(e)();
  audio.ui('stamp', 0.7);
}
async function shareCard(r: Result, shot: string, near: boolean) {
  const c = CASES.find(x => x.id === r.caseId)!,
    k = document.createElement('canvas');
  k.width = 1200;
  k.height = 630;
  const x = k.getContext('2d')!;
  const im = new Image();
  im.src = shot;
  await im.decode();
  const s = Math.max(1200 / im.width, 630 / im.height);
  x.filter = 'saturate(.9)';
  x.drawImage(im, (1200 - im.width * s) / 2, (630 - im.height * s) / 2, im.width * s, im.height * s);
  x.filter = 'none';
  const g = x.createLinearGradient(0, 0, 0, 630);
  g.addColorStop(0, '#05070933');
  g.addColorStop(1, '#050709ee');
  x.fillStyle = g;
  x.fillRect(0, 0, 1200, 630);
  x.fillStyle = '#fff';
  x.font = '780 84px "Archivo Variable"';
  x.letterSpacing = '-3px';
  x.fillText(c.title, 56, 440, 1088);
  x.letterSpacing = '0px';
  x.font = '600 34px "Manrope Variable"';
  x.fillText(
    `${r.score.toLocaleString('en-US')} points. ${near ? 'Located in ' + fmtTime(r.seconds) : 'Missed by ' + fmtKm(r.dist)}.`,
    58,
    506,
  );
  x.fillStyle = '#62d4e6';
  for (let i = 0; i <= 100; i++) x.fillRect(58 + i * 10.8, 560, 2, i % 10 ? 10 : 20);
  x.fillStyle = '#fff';
  x.font = '780 26px "Archivo Variable"';
  x.fillText('SIGNAL LOST', 58, 70);
  return k.toDataURL('image/jpeg', 0.9);
}
/** the investigation as a scrubbable line */
export function replay(r: Result) {
  const c = CASES.find(x => x.id === r.caseId)!;
  const T = Math.max(30, r.seconds);
  const nm = (i: unknown) => c.evidence.find(e => e.id === i)?.name ?? String(i);
  const say = (e: Result['events'][0]) =>
    (
      ({
        start: 'Stepped inside',
        lock: `Recovered ${BANDS.find(b => b.id === e.band)?.name.toLowerCase()}`,
        evidence: `Logged: ${nm(e.id)}`,
        link: e.ok
          ? `Connected ${nm(e.a).toLowerCase()} and ${nm(e.b).toLowerCase()}: ${c.deductions.find(d => d.id === e.deduction)?.title}`
          : `Tried ${nm(e.a).toLowerCase()} with ${nm(e.b).toLowerCase()}. Nothing.`,
        hint: 'Bought a hint',
        pin: `Moved the pin to ${fmtLL(Number(e.lat), Number(e.lon), 1)}`,
        candidate: `Shortlisted ${e.name}`,
        confidence: 'Changed their mind about a country',
        submit: 'Sent the final answer',
        orbit: 'Heard from orbit',
      }) as Record<string, string>
    )[e.type] ?? e.type;
  const E = r.events.filter(e => e.type !== 'confidence');
  const cur = h('u'),
    out = h('p', { style: 'min-height:48px' });
  const cls = (t: string, ok: unknown) =>
    t === 'lock' ? 'd' : t === 'link' ? (ok ? 'd' : 'w') : t === 'hint' ? 'w' : t === 'pin' ? 'x' : '';
  const at = (t: number) => {
    cur.style.left = (t / T) * 100 + '%';
    const p = E.filter(e => e.t <= t + 0.01).pop();
    out.textContent = p ? `${fmtTime(p.t)}. ${say(p)}.` : 'Drag along the line.';
  };
  const bar = h(
    'div',
    { class: 'tl2 on' },
    E.map(e => h('b', { class: cls(e.type, e.ok), style: `left:${Math.min(99.6, (e.t / T) * 100)}%`, title: say(e) })),
    cur,
  );
  const rg = h('input', {
    type: 'range',
    min: '0',
    max: String(T),
    step: '.5',
    value: '0',
    'aria-label': 'Replay position',
    oninput: () => at(+rg.value),
  });
  let tm = 0;
  const pb = h(
    'button',
    {
      class: 'btn sm',
      onclick: () => {
        if (tm) {
          clearInterval(tm);
          tm = 0;
          pb.lastChild!.textContent = 'Play';
          return;
        }
        if (+rg.value >= T) rg.value = '0';
        pb.lastChild!.textContent = 'Stop';
        tm = window.setInterval(() => {
          const n = +rg.value + T / 260;
          rg.value = String(n);
          at(n);
          if (n >= T || !pb.isConnected) {
            clearInterval(tm);
            tm = 0;
            pb.lastChild!.textContent = 'Play';
          }
        }, 50);
      },
    },
    icon('play', 15),
    h('span', null, 'Play'),
  );
  at(0);
  return h('div', null, bar, rg, h('div', { style: 'display:flex;gap:16px;align-items:flex-start;margin-top:6px' }, pb, out));
}

/** three solved places, three bearings, one room */
export async function finale(g: Game) {
  g.state = 'cinema';
  g.player.on = false;
  g.player.free();
  g.nav?.remove();
  const gl = g.ensureGlobe();
  await gl.loaded;
  void audio.score('m_finale', { once: true, g: 1.6 });
  audio.hush(0.35, 3);
  const P = g.view.post;
  await g.fade(true, 900);
  g.cleanUi();
  g.state = 'cinema';
  g.view.override = { scene: gl.scene, cam: gl.cam };
  gl.clear();
  gl.u.uMap.value = 0;
  gl.u.uCloud.value = 0.5;
  gl.u.uCity.value = 2.4;
  gl.u.uLine.value = 0.3;
  P.exposure = 1.15;
  P.bloom = 0.22;
  const H = { lat: 52.2, lon: 62.0 };
  (gl.u.uSun.value as THREE.Vector3).copy(ll(-10, -70)).normalize();
  gl.jump(48, 40, 3.0);
  gl.fly(50, 60, 2.35);
  const arcs: { value: number }[] = [];
  let sk = false,
    n = 0,
    t0 = 0;
  g.skip = () => {
    sk = true;
    g.skip = null;
  };
  g.tick = (dt, t) => {
    t0 ||= t;
    gl.tick(dt * 0.25, t);
    gl.orbit(-dt * 5, 0);
    arcs.forEach(a => (a.value = Math.min(1, a.value + dt * 0.22)));
    P.glitch = calm() ? 0 : Math.max(0, P.glitch - dt);
  };
  const w = async (ms: number) => {
    const e = performance.now() + ms;
    while (!sk && performance.now() < e) await wait(40);
  };
  await g.fade(false, 1500);
  await w(1500);
  const at = CASES.map(c => save.results[c.id].actual);
  for (const p of at) {
    gl.pin(p.lat, p.lon, [0.3, 1.7, 1.8]);
    audio.ui('ping', 0.5);
    await w(700);
  }
  let d = await audio.say(FINALE[0].id, FINALE[0].text);
  await w(d * 1000 + 500);
  for (const p of at) {
    arcs.push(gl.arc(p, H, [1.8, 0.85, 0.3]));
    audio.ui('lock', 0.35);
    await w(900);
  }
  await w(2600);
  d = await audio.say(FINALE[1].id, FINALE[1].text);
  await w(d * 1000 + 700);
  gl.pin(H.lat, H.lon, [2, 0.5, 0.3], 1.5);
  if (!calm()) P.glitch = 1;
  audio.ui('static', 0.4);
  await w(1500);
  await g.fade(true, 900);
  gl.u.uCity.value = 1;
  gl.u.uLine.value = 0;
  g.view.override = null;
  const v = h('div', { class: 'pre on' }, h('p', { class: 'mono sig', style: 'font-size:17px' }, 'Station Six. You are here.'));
  g.ui.append(v);
  await g.fade(false, 900);
  await w(1800);
  d = await audio.say(FINALE[2].id, FINALE[2].text, 'You');
  await w(d * 1000 + 1200);
  clear(
    v,
    h('h1', { style: 'font-size:clamp(34px,5vw,68px);max-width:16ch' }, 'The world is hiding in plain sight.'),
    h(
      'p',
      { class: 'mute', style: 'max-width:46ch' },
      'You’ve closed the first chain, The Missing Frequency. The three places are real; go and see them. Station Six, the voice and the signal are fiction.',
    ),
    h(
      'button',
      {
        class: 'btn go',
        'data-first': '',
        onclick: () => {
          save.finale = true;
          persist();
          void g.hq();
        },
      },
      'Return to headquarters',
    ),
  );
  trapFocus(v)();
  n++;
  void n;
  save.finale = true;
  persist();
  g.skip = null;
}

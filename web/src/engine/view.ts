// Turns a World description into GPU objects, and owns the frame: shadow, reflection, scene, signal, bloom, grade.
import * as THREE from 'three';
import { bytes } from './bytes.ts';
import { MATERIALS } from './matdefs.ts';
import { VERT, FRAG } from './glsl.ts';
import * as P from './post.ts';
import type { World } from '../world/kit.ts';

export type Quality = 'cinematic' | 'high' | 'balanced' | 'performance' | 'low';
export const QUALITY: Record<
  Quality,
  { scale: number; msaa: number; refl: number; shadow: number; ao: boolean; rays: boolean; aniso: number; dof: boolean; parts: number }
> = {
  cinematic: { scale: 2, msaa: 4, refl: 0.75, shadow: 4096, ao: true, rays: true, aniso: 16, dof: true, parts: 1 },
  high: { scale: 1.5, msaa: 4, refl: 0.5, shadow: 4096, ao: true, rays: true, aniso: 8, dof: true, parts: 1 },
  balanced: { scale: 1.15, msaa: 2, refl: 0.5, shadow: 2048, ao: true, rays: true, aniso: 4, dof: true, parts: 0.7 },
  performance: { scale: 0.85, msaa: 0, refl: 0.33, shadow: 2048, ao: false, rays: true, aniso: 2, dof: false, parts: 0.45 },
  low: { scale: 0.62, msaa: 0, refl: 0, shadow: 1024, ao: false, rays: false, aniso: 1, dof: false, parts: 0.25 },
};
const SKYN = { dusk: 0, city: 1, arctic: 2, hq: 3 } as const;
const base = './assets/';
const texCache = new Map<string, Promise<THREE.Texture>>();
const loader = new THREE.TextureLoader();
export function tex(url: string, srgb = false, repeat = true, aniso = 8): Promise<THREE.Texture> {
  const k = url + srgb;
  let t = texCache.get(k);
  if (!t) {
    t = loader.loadAsync(base + url).then(t => {
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
      t.anisotropy = aniso;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.generateMipmaps = true;
      return t;
    });
    texCache.set(k, t);
  }
  return t;
}
export const raw = (vs: string, fs: string, uniforms: Record<string, THREE.IUniform>, o: THREE.ShaderMaterialParameters = {}) =>
  new THREE.RawShaderMaterial({
    glslVersion: null,
    vertexShader: vs,
    fragmentShader: fs,
    uniforms,
    ...o,
  } as THREE.ShaderMaterialParameters);
const fix = (m: THREE.RawShaderMaterial) => {
  m.vertexShader = m.vertexShader.replace('#version 300 es\n', '');
  m.fragmentShader = m.fragmentShader.replace('#version 300 es\n', '');
  m.glslVersion = THREE.GLSL3;
  return m;
};
export const mat = (vs: string, fs: string, u: Record<string, THREE.IUniform>, o: THREE.ShaderMaterialParameters = {}) =>
  fix(raw(vs, fs, u, o));

export class View {
  r: THREE.WebGLRenderer;
  q: Quality = 'high';
  w = 1;
  h = 1;
  cam = new THREE.PerspectiveCamera(62, 1, 0.06, 2500);
  scene = new THREE.Scene();
  fx = new THREE.Scene();
  world: World | null = null;
  u: Record<string, THREE.IUniform> = {}; // shared uniforms
  private fsScene = new THREE.Scene();
  private fsCam = new THREE.Camera();
  private quad: THREE.Mesh;
  private rt!: THREE.WebGLRenderTarget;
  private refl!: THREE.WebGLRenderTarget;
  private ao!: THREE.WebGLRenderTarget;
  private rays!: THREE.WebGLRenderTarget;
  private sig!: THREE.WebGLRenderTarget;
  private down: THREE.WebGLRenderTarget[] = [];
  private up: THREE.WebGLRenderTarget[] = [];
  private sh: THREE.WebGLRenderTarget | null = null;
  private env: THREE.WebGLCubeRenderTarget;
  private mAO;
  private mRays;
  private mSig;
  private mDown;
  private mUp;
  private mFin;
  private mLum;
  private lum: THREE.WebGLRenderTarget[] = [];
  private lumReset = true;
  private refCam = new THREE.PerspectiveCamera();
  private ground: THREE.Object3D[] = [];
  post = {
    glitch: 0,
    sig: 1,
    exposure: 1,
    bloom: 0.16,
    sat: 1,
    con: 1,
    vig: 0.42,
    grain: 0.035,
    dof: 0,
    focus: 4,
    fade: 0,
    fadeC: new THREE.Color(0, 0, 0),
    lens: 0,
    ca: 0.006,
    flash: 0,
    letter: 0,
    ping: -1,
    raysK: 1,
    auto: 1,
  };
  bands = Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, 0, 0));
  hot = Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, 0, 0));
  pingP = new THREE.Vector3();
  time = 0;
  scaleK = 1;
  onOverlay: ((r: THREE.WebGLRenderer) => void) | null = null;
  override: { scene: THREE.Scene; cam: THREE.PerspectiveCamera } | null = null;
  constructor(canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      depth: false,
      stencil: false,
      alpha: false,
    });
    // a driver that rejects a shader would otherwise just show black: say so, once
    let told = false;
    this.r.debug.onShaderError = (gl, prog, vs, fs) => {
      console.error('shader refused:', gl.getProgramInfoLog(prog), gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs));
      if (!told) this.onRefused?.();
      told = true;
    };
    this.r.autoClear = false;
    this.r.toneMapping = THREE.NoToneMapping;
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.r.info.autoReset = false;
    this.r.setPixelRatio(1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.quad = new THREE.Mesh(g);
    this.quad.frustumCulled = false;
    this.fsScene.add(this.quad);
    const o = { depthTest: false, depthWrite: false };
    const V = (x = 0, y = 0) => ({ value: new THREE.Vector2(x, y) }),
      F = (x = 0) => ({ value: x }),
      C = () => ({ value: new THREE.Vector3() }),
      N = () => ({ value: null }),
      M = () => ({ value: new THREE.Matrix4() });
    this.mAO = mat(P.FSV, P.AO_F, { tD: N(), uIVP: M(), uCam: C(), uRes: V() }, o);
    this.mRays = mat(P.FSV, P.RAYS_F, { tC: N(), tD: N(), uSunS: V(), uK: F() }, o);
    this.mSig = mat(
      P.FSV,
      P.SIGNAL_F,
      {
        tC: N(),
        tD: N(),
        tAO: N(),
        tR: N(),
        uIVP: M(),
        uCam: C(),
        uRes: V(),
        uT: F(),
        uGlitch: F(),
        uSig: F(1),
        uAO: F(1),
        uFogD: F(),
        uFogH: F(),
        uFogS: F(),
        uFogC: C(),
        uSunD: C(),
        uSunC: C(),
        uB: { value: this.bands },
        uHot: { value: this.hot },
        uPing: F(-1),
        uPingP: { value: this.pingP },
        uMotion: F(1),
      },
      o,
    );
    this.mDown = mat(P.FSV, P.DOWN_F, { tC: N(), uPx: V(), uFirst: F() }, o);
    this.mUp = mat(P.FSV, P.UP_F, { tC: N(), tB: N(), uPx: V(), uW: F(1) }, o);
    this.mFin = mat(
      P.FSV,
      P.FINAL_F,
      {
        tC: N(),
        tB: N(),
        tL: N(),
        uAuto: F(1),
        uKey: F(0.3),
        uRes: V(),
        uT: F(),
        uExp: F(1),
        uBloom: F(),
        uSat: F(1),
        uCon: F(1),
        uVig: F(),
        uGrain: F(),
        uDof: F(),
        uFoc: F(4),
        uFade: F(),
        uFadeC: C(),
        uLens: F(),
        uCA: F(),
        uFlash: F(),
        uLetter: F(),
        uLift: C(),
        uGain: C(),
      },
      o,
    );
    this.mLum = mat(P.FSV, P.LUM_F, { tC: N(), tB: N(), uK: F(1), uT: F() }, o);
    for (let i = 0; i < 2; i++)
      this.lum.push(
        new THREE.WebGLRenderTarget(1, 1, {
          type: THREE.HalfFloatType,
          depthBuffer: false,
          minFilter: THREE.NearestFilter,
          magFilter: THREE.NearestFilter,
        }),
      );
    this.env = new THREE.WebGLCubeRenderTarget(256, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const vec = () => ({ value: new THREE.Vector3() });
    this.u = {
      uT: F(),
      uCam: vec(),
      uSunD: vec(),
      uSunC: vec(),
      uShM: M(),
      tSh: N(),
      tRef: N(),
      tSky: N(),
      tEnv: { value: this.env.texture },
      uRefM: M(),
      uClip: F(-999),
      uRefOn: F(1),
      uRain: F(),
      uEnvK: F(1),
      uProbe: vec(),
      uLang: { value: this.bands[2] },
      uAmb: F(2.4),
      uFlick: F(0),
      uLightK: { value: new THREE.Vector3(1, 1, 1) },
      uDisc: F(1),
    };
  }
  setQuality(q: Quality) {
    this.q = q;
    this.resize(this.w, this.h, true);
    if (this.world?.sun) this.shadow();
  }
  onRefused: (() => void) | null = null;
  resize(w: number, h: number, force = false) {
    if (!force && w === this.w && h === this.h && this.rt) return;
    this.w = w;
    this.h = h;
    const Q = QUALITY[this.q];
    const s = Math.min(Q.scale, (window.devicePixelRatio || 1) * (this.q === 'cinematic' ? 1.25 : 1)) * this.scaleK;
    const W = Math.max(2, Math.round(w * s)),
      H = Math.max(2, Math.round(h * s));
    this.r.setSize(W, H, false);
    for (const t of [this.rt, this.refl, this.ao, this.rays, this.sig, ...this.down, ...this.up]) t?.dispose();
    const hf = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } as const;
    const dt = new THREE.DepthTexture(W, H, THREE.FloatType);
    this.rt = new THREE.WebGLRenderTarget(W, H, { ...hf, depthBuffer: true, samples: Q.msaa, depthTexture: dt });
    const rk = Q.refl || 0.1;
    this.refl = new THREE.WebGLRenderTarget(Math.max(2, Math.round(W * rk)), Math.max(2, Math.round(H * rk)), {
      ...hf,
      depthBuffer: true,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const h2 = (k: number): [number, number] => [Math.max(2, W >> k), Math.max(2, H >> k)];
    this.ao = new THREE.WebGLRenderTarget(...h2(1), { ...hf, type: THREE.UnsignedByteType });
    this.rays = new THREE.WebGLRenderTarget(...h2(2), hf);
    this.sig = new THREE.WebGLRenderTarget(W, H, hf);
    this.down = [];
    this.up = [];
    for (let i = 1; i <= 6; i++) {
      this.down.push(new THREE.WebGLRenderTarget(...h2(i), hf));
      if (i < 6) this.up.push(new THREE.WebGLRenderTarget(...h2(i), hf));
    }
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }
  private pass(m: THREE.Material, t: THREE.WebGLRenderTarget | null) {
    this.quad.material = m;
    this.r.setRenderTarget(t);
    this.r.render(this.fsScene, this.fsCam);
  }
  dispose() {
    this.scene.traverse(o => {
      const m = o as THREE.Mesh;
      if (m.isMesh || (o as THREE.Points).isPoints) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose?.();
      }
    });
    this.scene.clear();
    this.fx.clear();
    this.ground = [];
    this.world = null;
  }
  resetExposure() {
    this.lumReset = true;
  }
  async load(w: World, onP: (k: number, what: string) => void = () => {}) {
    this.dispose();
    this.world = w;
    const Q = QUALITY[this.q],
      sky = SKYN[w.sky];
    onP(0.1, 'textures');
    const mats = [...w.b.m.keys()];
    const need = new Set(mats.map(k => MATERIALS[k].tex).filter(t => t !== 'none'));
    const T: Record<string, [THREE.Texture, THREE.Texture]> = {};
    let n = 0;
    const [signs, neon, dusk, light] = await Promise.all([
      tex('signs/signs.png', false, false, Q.aniso),
      w.b.m.has('neon') ? tex('signs/neon.jpg', false, false, Q.aniso) : null,
      sky === 0 ? tex('sky/dusk.jpg', false, true, 1) : null,
      bytes(base + `light/${w.id}.bin`).catch(() => null),
      ...[...need].map(async t => {
        T[t] = await Promise.all([tex(`tex/${t}_a.jpg`, true, true, Q.aniso), tex(`tex/${t}_n.jpg`, false, true, Q.aniso)]);
        onP(0.1 + (0.5 * ++n) / need.size, 'surfaces');
      }),
    ]);
    if (dusk) {
      dusk.wrapT = THREE.ClampToEdgeWrapping;
      dusk.generateMipmaps = false;
      dusk.minFilter = THREE.LinearFilter;
      this.u.tSky.value = dusk;
    }
    onP(0.65, 'light');
    const L = light ? new Uint8Array(light, 4) : null;
    const total = [...w.b.m.entries()].filter(([, m]) => m.bake && m.x.length).reduce((s, [, m]) => s + m.p.length / 3, 0);
    const okL = L && new DataView(light!).getUint32(0, true) === total;
    if (!okL) console.warn('light bake mismatch', w.id, total);
    let off = 0;
    const sun = w.sun;
    const a = sun ? (sun.az * Math.PI) / 180 : 0,
      e = sun ? (sun.el * Math.PI) / 180 : 0.5;
    this.u.uSunD.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
    if (sun) this.u.uSunC.value.set(...sun.c).multiplyScalar(sun.i);
    else this.u.uSunC.value.set(0, 0, 0);
    this.u.uRain.value = w.rain;
    this.u.uProbe.value.set(...w.probe);
    for (const [k, m] of w.b.m) {
      if (!m.x.length) continue;
      const D = MATERIALS[k],
        nv = m.p.length / 3,
        g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(m.p), 3));
      const nn = new Int8Array(nv * 4);
      for (let i = 0; i < nv; i++) for (let c = 0; c < 3; c++) nn[i * 4 + c] = Math.round(m.n[i * 3 + c] * 127);
      g.setAttribute('normal', new THREE.BufferAttribute(nn, 4, true));
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(m.uv), 2));
      g.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(m.c), 4));
      const li = new Uint8Array(nv * 4),
        di = new Uint8Array(nv * 4);
      if (m.bake && okL)
        for (let i = 0; i < nv; i++)
          for (let c = 0; c < 4; c++) {
            li[i * 4 + c] = L![(off + i) * 8 + c];
            di[i * 4 + c] = L![(off + i) * 8 + 4 + c];
          }
      else
        for (let i = 0; i < nv; i++) {
          li.set([110, 110, 120, 127], i * 4);
          di.set([128, 200, 128, 255], i * 4);
        }
      if (m.bake) off += nv;
      g.setAttribute('aLight', new THREE.BufferAttribute(li, 4, true));
      g.setAttribute('aDir', new THREE.BufferAttribute(di, 4, true));
      g.setIndex(nv > 65535 ? new THREE.BufferAttribute(new Uint32Array(m.x), 1) : new THREE.BufferAttribute(new Uint16Array(m.x), 1));
      g.computeBoundingSphere();
      let ma: THREE.RawShaderMaterial;
      if (D.kind === 'water') ma = mat(VERT, P.WATER_F(sky), this.u);
      else {
        const defs = [
          sun ? '#define SUN' : '',
          D.double ? '#define DOUBLE\n#define TRANS' : '',
          D.weather ? '#define WEATHER' : '',
          D.tex === 'none' ? '#define NOTEX' : '',
          D.sheet === 'neon' ? '#define NEON' : '',
          k === 'decal' ? '#define DECALWET' : '',
          k === 'rock' ? '#define MOUNTAIN' : '',
        ].join('\n');
        const t = T[D.tex];
        ma = mat(
          VERT,
          FRAG(sky, D.kind ?? 'std', defs),
          {
            ...this.u,
            tA: { value: t?.[0] ?? null },
            tN: { value: t?.[1] ?? null },
            tSign: { value: D.sheet === 'neon' ? neon : signs },
            uTint: { value: new THREE.Vector3(...(D.tint ?? [1, 1, 1])) },
            uRough: { value: D.rough ?? 1 },
            uMetal: { value: D.metal ?? 0 },
            uBump: { value: D.bump ?? 1 },
            uWet: { value: D.wet ?? 0 },
            uWeather: { value: D.weather ?? 0 },
            uEmis: { value: 0 },
          },
          { side: D.double ? THREE.DoubleSide : THREE.FrontSide },
        );
      }
      const me = new THREE.Mesh(g, ma);
      me.name = k;
      me.matrixAutoUpdate = false;
      me.frustumCulled = false;
      me.userData.noShadow = !!D.noShadow || D.kind === 'glow';
      if (D.kind === 'ground' || k === 'decal') this.ground.push(me);
      this.scene.add(me);
    }
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      mat(P.DOME_V, P.DOME_F(sky), this.u, { side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth }),
    );
    dome.name = 'dome';
    dome.frustumCulled = false;
    dome.renderOrder = 100;
    this.scene.add(dome);
    onP(0.8, 'shadows');
    if (sun) this.shadow();
    onP(0.9, 'reflections');
    this.capture();
    this.grade();
    onP(1, 'ready');
  }
  grade() {
    const w = this.world!;
    this.post.exposure = w.exposure;
    this.mFin.uniforms.uKey.value = w.key ?? 0.3;
    this.post.bloom = w.grade.bloom;
    this.post.sat = w.grade.sat;
    this.post.con = w.grade.con;
    const s = this.mSig.uniforms;
    s.uFogC.value.set(...w.fog.c);
    s.uFogD.value = w.fog.d;
    s.uFogH.value = w.fog.h;
    s.uFogS.value = w.fog.sun;
    s.uSunD.value.copy(this.u.uSunD.value);
    s.uSunC.value.copy(this.u.uSunC.value);
  }
  private shadow() {
    const n = QUALITY[this.q].shadow;
    this.sh?.dispose();
    const dt = new THREE.DepthTexture(n, n, THREE.FloatType);
    dt.minFilter = dt.magFilter = THREE.NearestFilter;
    this.sh = new THREE.WebGLRenderTarget(n, n, { depthTexture: dt, depthBuffer: true });
    const c = new THREE.OrthographicCamera(-46, 46, 34, -34, 1, 420);
    const ctr = new THREE.Vector3(-4, 4, -3);
    c.position.copy(ctr).addScaledVector(this.u.uSunD.value, 200);
    c.lookAt(ctr);
    c.updateMatrixWorld();
    c.updateProjectionMatrix();
    const m = mat(P.SHADOW_V, P.SHADOW_F, {}, { side: THREE.DoubleSide });
    const hid: THREE.Object3D[] = [];
    for (const o of this.scene.children)
      if (o.name === 'dome' || o.userData.noShadow) {
        if (o.visible) hid.push(o);
        o.visible = false;
      }
    this.scene.overrideMaterial = m;
    this.r.setRenderTarget(this.sh);
    this.r.clear();
    this.r.render(this.scene, c);
    this.scene.overrideMaterial = null;
    hid.forEach(o => (o.visible = true));
    m.dispose();
    this.u.uShM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    this.u.tSh.value = dt;
  }
  private capture() {
    const w = this.world!;
    const cc = new THREE.CubeCamera(0.1, 1500, this.env);
    cc.position.set(...w.probe);
    this.u.uCam.value.set(...w.probe);
    const t = this.u.tEnv.value;
    this.u.tEnv.value = null;
    this.u.uRefOn.value = 0;
    this.u.uEnvK.value = 0;
    const p = this.fx.visible;
    this.fx.visible = false;
    this.r.autoClear = true;
    cc.update(this.r, this.scene);
    this.r.autoClear = false;
    this.fx.visible = p;
    this.u.tEnv.value = t;
    this.u.uEnvK.value = 1;
  }
  shaderErrors() {
    return (this.r.info.programs ?? []).filter(p => (p as unknown as { diagnostics?: unknown }).diagnostics).length;
  }
  render(dt: number) {
    this.time += dt;
    const r = this.r,
      u = this.u,
      Q = QUALITY[this.q],
      w = this.world,
      po = this.post;
    r.info.reset();
    const cam = this.override ? this.override.cam : this.cam;
    const sc = this.override ? this.override.scene : this.scene;
    if (this.override) {
      cam.aspect = this.w / this.h;
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld();
    u.uT.value = this.time;
    u.uCam.value.setFromMatrixPosition(cam.matrixWorld);
    if (!this.override && w && w.reflect !== null && Q.refl > 0) {
      // mirror about the ground plane
      const c = this.refCam,
        y = w.reflect;
      const e = cam.matrixWorld.elements;
      const pos = new THREE.Vector3(e[12], 2 * y - e[13], e[14]);
      const f = new THREE.Vector3(-e[8], e[9], -e[10]),
        up = new THREE.Vector3(-e[4], e[5], -e[6]);
      c.position.copy(pos);
      c.up.copy(up);
      c.lookAt(pos.clone().add(f));
      c.projectionMatrix.copy(cam.projectionMatrix);
      c.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
      c.updateMatrixWorld();
      u.uRefM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
      u.uClip.value = y + 0.012;
      const t = u.tRef.value;
      u.tRef.value = null;
      this.ground.forEach(g => (g.visible = false));
      r.setRenderTarget(this.refl);
      r.clear();
      r.render(this.scene, c);
      if (this.fx.children.length) r.render(this.fx, c);
      this.ground.forEach(g => (g.visible = true));
      u.uClip.value = -999;
      u.tRef.value = this.refl.texture;
      void t;
      u.uRefOn.value = 1;
    } else u.uRefOn.value = 0;
    r.setRenderTarget(this.rt);
    r.setClearColor(0x000000, 1);
    r.clear();
    r.render(sc, cam);
    if (!this.override && this.fx.children.length) r.render(this.fx, cam);
    const ivp = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(),
      D = this.rt.depthTexture,
      S = this.mSig.uniforms;
    const plain = !!this.override;
    if (Q.ao && !plain) {
      const a = this.mAO.uniforms;
      a.tD.value = D;
      a.uIVP.value.copy(ivp);
      a.uCam.value.copy(u.uCam.value);
      a.uRes.value.set(this.ao.width, this.ao.height);
      this.pass(this.mAO, this.ao);
    }
    S.uAO.value = Q.ao && !plain ? 1 : 0;
    {
      const a = this.mRays.uniforms;
      const s = new THREE.Vector3().copy(u.uSunD.value).multiplyScalar(500).add(u.uCam.value).project(cam);
      const fr = new THREE.Vector3();
      cam.getWorldDirection(fr);
      a.uK.value = Q.rays && !plain && w?.sky === 'dusk' && fr.dot(u.uSunD.value) > 0 ? 0.15 * po.raysK : 0;
      a.uSunS.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5);
      a.tC.value = this.rt.texture;
      a.tD.value = D;
      this.pass(this.mRays, this.rays);
    }
    S.tC.value = this.rt.texture;
    S.tD.value = D;
    S.tAO.value = this.ao.texture;
    S.tR.value = this.rays.texture;
    S.uIVP.value.copy(ivp);
    S.uCam.value.copy(u.uCam.value);
    S.uRes.value.set(this.sig.width, this.sig.height);
    S.uT.value = this.time;
    S.uGlitch.value = po.glitch;
    S.uSig.value = plain ? 1 : po.sig;
    S.uPing.value = po.ping;
    S.uFogD.value = plain ? 0 : (w?.fog.d ?? 0);
    this.pass(this.mSig, this.sig);
    let src: THREE.Texture = this.sig.texture;
    for (let i = 0; i < 6; i++) {
      const m = this.mDown.uniforms;
      m.tC.value = src;
      m.uPx.value.set(1 / (src.image as { width: number }).width, 1 / (src.image as { height: number }).height);
      m.uFirst.value = i ? 0 : 1;
      this.pass(this.mDown, this.down[i]);
      src = this.down[i].texture;
    }
    let up: THREE.WebGLRenderTarget = this.down[5];
    for (let i = 4; i >= 0; i--) {
      const m = this.mUp.uniforms;
      m.tC.value = up.texture;
      m.tB.value = this.down[i].texture;
      m.uPx.value.set(1 / up.width, 1 / up.height);
      m.uW.value = 1;
      this.pass(this.mUp, this.up[i]);
      up = this.up[i];
    }
    {
      const m = this.mLum.uniforms;
      m.tC.value = this.sig.texture;
      m.tB.value = this.lum[1].texture;
      m.uK.value = this.lumReset || dt <= 0 ? 1 : 1 - Math.exp(-dt * 1.6);
      this.lumReset = false;
      this.pass(this.mLum, this.lum[0]);
      this.lum.reverse();
    }
    const f = this.mFin.uniforms;
    if (plain || !w) {
      f.uLift.value.set(0, 0.001, 0.004);
      f.uGain.value.set(1, 1, 1.02);
    } else {
      f.uLift.value.set(...w.grade.lift);
      f.uGain.value.set(...w.grade.gain);
    }
    f.tL.value = this.lum[1].texture;
    f.uAuto.value = plain ? 0 : po.auto;
    f.tC.value = this.sig.texture;
    f.tB.value = this.up[0].texture;
    f.uRes.value.set(this.sig.width, this.sig.height);
    f.uT.value = this.time;
    f.uExp.value = po.exposure;
    f.uBloom.value = po.bloom;
    f.uSat.value = po.sat;
    f.uCon.value = po.con;
    f.uVig.value = po.vig;
    f.uGrain.value = po.grain;
    f.uDof.value = Q.dof ? po.dof : 0;
    f.uFoc.value = po.focus;
    f.uFade.value = po.fade;
    f.uFadeC.value.set(po.fadeC.r, po.fadeC.g, po.fadeC.b);
    f.uLens.value = po.lens;
    f.uCA.value = po.ca;
    f.uFlash.value = po.flash;
    f.uLetter.value = po.letter;
    this.pass(this.mFin, null);
  }
}

// One Earth for the title, the investigation map, the daily signal and the reveal. Textures: NASA Blue/Black Marble; vectors: Natural Earth.
import * as THREE from 'three';
import { mat, tex } from '../engine/view.ts';
import { bytes } from '../engine/bytes.ts';
import { HEAD } from '../engine/glsl.ts';
export type Geo = { countries: [string, string, string, number, number, number][]; cities: [string, number, number, number, string][] };
export const ll = (lat: number, lon: number, r = 1) => {
  const a = (lat * Math.PI) / 180,
    o = (lon * Math.PI) / 180;
  return new THREE.Vector3(Math.cos(a) * Math.sin(o) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(o) * r);
};
export const toLL = (v: THREE.Vector3) => {
  const n = v.clone().normalize();
  return { lat: (Math.asin(n.y) * 180) / Math.PI, lon: (Math.atan2(n.x, n.z) * 180) / Math.PI };
};
const GV = `#version 300 es
precision highp float; in vec3 position; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; out vec3 n; out vec3 w; void main(){n=normalize(position);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const GF = `#version 300 es
${HEAD}
in vec3 n; in vec3 w; layout(location=0) out vec4 o; uniform sampler2D tDay,tNight,tTopo,tClouds,tIds,tLand,tSet; uniform vec3 uCam,uSun; uniform float uMap,uT,uCloud,uHover,uLat0,uLat1,uCity,uGlow;
vec2 suv(vec3 d){return vec2(atan(d.x,d.z)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5);}
vec4 tx(sampler2D t,vec2 uv,vec3 d){vec2 a=dFdx(uv),b=dFdy(uv);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);return textureGrad(t,uv,a,b);}
void main(){vec3 N=normalize(n);vec2 uv=suv(N);vec3 V=normalize(uCam-w);vec3 day=pow(tx(tDay,uv,N).rgb,vec3(2.2));float ld=tx(tLand,uv,N).r;float e=.00055;float h=tx(tTopo,uv,N).r;float hx=tx(tTopo,uv+vec2(e,0.),N).r-h,hy=tx(tTopo,uv+vec2(0.,e),N).r-h;vec3 E=normalize(cross(vec3(0,1,0),N)+1e-5),U=cross(N,E);vec3 B=normalize(N-(E*hx+U*hy)*7.*mix(1.,1.5,uMap));
 float nl=dot(N,uSun),bl=max(dot(B,uSun),0.);float dayk=smoothstep(-.10,.16,nl);float wat=1.-smoothstep(.3,.7,ld);vec3 c;
 {vec3 H=normalize(uSun+V);float sp=pow(max(dot(N,H),0.),90.)*wat*.9;float cl=tx(tClouds,uv+vec2(uT*.00018,0.),N).r;float cs=tx(tClouds,uv+vec2(uT*.00018,0.)+uSun.xy*.0022,N).r;cl=smoothstep(.10,.85,cl)*uCloud;cs=smoothstep(.10,.85,cs)*uCloud;vec3 term=mix(vec3(1.,.42,.18),vec3(1.),smoothstep(.0,.30,nl));vec3 lit=day*1.25*bl*term*2.0*(1.-cs*.55)+sp*term*2.2;lit=mix(lit,vec3(.92)*max(nl*1.05+.04,0.)*term*1.7,cl);float nn=max(tx(tNight,uv,N).r-.13,0.)/.87*(1.-smoothstep(.90,.94,abs(N.y)));vec3 nt=vec3(1.,.70,.36)*pow(nn,1.35)*3.4*uCity*(1.-cl*.8)+day*vec3(.020,.034,.066)*max(uCity-1.,.25)+vec3(.0008,.0015,.004);c=mix(nt,lit,dayk);}
 if(uMap>0.){vec2 ts=vec2(textureSize(tIds,0)),tp=uv*ts-.5,tf=fract(tp),tb=floor(tp);tf=tf*tf*(3.-2.*tf);float inS=0.,outS=0.,hv=0.,tw=1e-4;for(int k=0;k<4;k++){vec2 q=vec2(k&1,k>>1);float i4=floor(textureLod(tIds,(tb+q+.5)/ts,0.).r*255.+.5);float wt=(k%2==0?1.-tf.x:tf.x)*(k<2?1.-tf.y:tf.y)*(i4>.5?1.:.0);float s4=texelFetch(tSet,ivec2(int(i4),0),0).r;tw+=wt;inS+=wt*step(.7,s4);outS+=wt*step(.2,s4)*step(s4,.4);hv+=wt*step(abs(i4-uHover),.5);}inS=smoothstep(.3,.7,inS/tw)*ld;outS=smoothstep(.3,.7,outS/tw)*ld;hv=smoothstep(.3,.7,hv/tw);float g=lum(day);float rel=clamp(dot(B,normalize(E*-.6+U*.6+N)),0.,1.);vec3 m=mix(vec3(.010,.021,.030)*(1.+.6*h),mix(day,vec3(g),.45)*(.30+1.05*rel)+vec3(.010,.013,.014),ld);m=mix(m,m*vec3(.70,.92,1.08),.6);
  m=mix(m,m*1.25+vec3(.008,.085,.105),inS);m=mix(m,m*vec3(.34,.26,.26),outS);m+=vec3(.030,.042,.045)*hv*ld;float la=uv.y*180.-90.;if(uLat1>uLat0){float b=smoothstep(uLat0-.4,uLat0+.4,la)*smoothstep(uLat1+.4,uLat1-.4,la);m+=vec3(.012,.055,.070)*b*(.6+.4*step(.5,fract((uv.x*360.+la)*.5)));m*=mix(.55,1.,b);}
  vec2 gd=vec2(uv.x*36.,uv.y*18.);vec2 fw=fwidth(gd);fw.x=min(fw.x,.5);vec2 gl=smoothstep(fw*1.2,fw*.2,abs(fract(gd+.5)-.5));m+=vec3(.012,.026,.032)*max(gl.x,gl.y)*.8;c=mix(c,m,uMap);}
 float f=pow(1.-max(dot(N,V),0.),3.);c+=mix(vec3(.10,.26,.62)*f*smoothstep(-.25,.35,nl)*1.3,vec3(.03,.12,.16)*f,uMap)*uGlow;o=vec4(c,1.);}`;
const AF = `#version 300 es
${HEAD}
in vec3 n; in vec3 w; layout(location=0) out vec4 o; uniform vec3 uCam,uSun; uniform float uMap,uGlow; void main(){vec3 V=normalize(w-uCam);float b=dot(uCam,V);float d=sqrt(max(dot(uCam,uCam)-b*b,0.));float x=(d-1.)/.035;if(x<-.35)discard;float a=exp(-max(x,0.)*2.7)*smoothstep(-.35,.05,x);vec3 p=normalize(uCam-V*b);float s=dot(p,uSun);float m=max(dot(V,uSun),0.);vec3 c=mix(vec3(.12,.34,1.),vec3(1.,.36,.12),smoothstep(.22,-.16,s))*smoothstep(-.32,.25,s)*1.25+vec3(1.,.55,.25)*pow(m,26.)*2.2*smoothstep(-.3,.1,s);c=mix(c,vec3(.05,.22,.28),uMap);o=vec4(c*a*uGlow,1.);}`;
export class Globe {
  scene = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(38, 1, 0.001, 60);
  g = new THREE.Group();
  u: Record<string, THREE.IUniform>;
  geo!: Geo;
  setTex: THREE.DataTexture;
  private lines!: THREE.LineSegments;
  private ids!: Uint8ClampedArray;
  pins = new THREE.Group();
  lat = 25;
  lon = 12;
  dist = 3.1;
  private tl = 25;
  private to = 12;
  private td = 3.1;
  loaded: Promise<void>;
  private ex = new THREE.Group();
  private W = 2048;
  private lm!: THREE.RawShaderMaterial;
  stars: THREE.Points;
  constructor() {
    this.setTex = new THREE.DataTexture(new Uint8Array(256 * 4).fill(128), 256, 1, THREE.RGBAFormat);
    this.setTex.needsUpdate = true;
    const N = () => ({ value: null });
    this.u = {
      tDay: N(),
      tNight: N(),
      tTopo: N(),
      tClouds: N(),
      tIds: N(),
      tLand: N(),
      tSet: { value: this.setTex },
      uCam: { value: new THREE.Vector3() },
      uSun: { value: new THREE.Vector3(1, 0.2, 0.3).normalize() },
      uMap: { value: 1 },
      uT: { value: 0 },
      uCloud: { value: 0 },
      uHover: { value: -1 },
      uLat0: { value: 0 },
      uLat1: { value: 0 },
      uCity: { value: 1 },
      uLine: { value: 0 },
      uGlow: { value: 1 },
    };
    const e = new THREE.Mesh(new THREE.SphereGeometry(1, 192, 96), mat(GV, GF, this.u));
    this.g.add(e);
    const a = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 96, 48),
      mat(GV, AF, this.u, { side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    this.g.add(a);
    this.g.add(this.pins, this.ex);
    this.scene.add(this.g);
    const sp = new Float32Array(2600 * 3),
      sc = new Float32Array(2600);
    for (let i = 0; i < 2600; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(40);
      sp.set([v.x, v.y, v.z], i * 3);
      sc[i] = Math.pow(Math.random(), 5);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sg.setAttribute('s', new THREE.BufferAttribute(sc, 1));
    this.stars = new THREE.Points(
      sg,
      mat(
        `#version 300 es
precision highp float; in vec3 position; in float s; uniform mat4 projectionMatrix,viewMatrix; out float k; void main(){k=.12+s*1.6;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=1.3+s*2.4;}`,
        `#version 300 es
precision highp float; in float k; layout(location=0) out vec4 o; void main(){float r=length(gl_PointCoord-.5);o=vec4(vec3(.85,.92,1.)*k*smoothstep(.5,.1,r),1.);}`,
        {},
        { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending },
      ),
    );
    this.scene.add(this.stars);
    this.loaded = this.load();
  }
  private async load() {
    const [d, n, t, c, l, ids, geo, bin] = await Promise.all([
      tex('earth/day.jpg', false, true, 8),
      tex('earth/night.jpg', false, true, 8),
      tex('earth/topo.jpg', false, true, 4),
      tex('earth/clouds.jpg', false, true, 4),
      tex('earth/land.png', false, true, 4),
      new THREE.TextureLoader().loadAsync('./assets/earth/ids.png'),
      fetch('./assets/earth/geo.json').then(r => r.json()),
      bytes('./assets/earth/borders.bin'),
    ]);
    ids.minFilter = ids.magFilter = THREE.NearestFilter;
    ids.generateMipmaps = false;
    ids.colorSpace = THREE.NoColorSpace;
    this.u.tDay.value = d;
    this.u.tNight.value = n;
    this.u.tTopo.value = t;
    this.u.tClouds.value = c;
    this.u.tLand.value = l;
    this.u.tIds.value = ids;
    this.geo = geo;
    const im = ids.image as HTMLImageElement,
      cv = document.createElement('canvas');
    cv.width = this.W;
    cv.height = this.W / 2;
    const cx = cv.getContext('2d', { willReadFrequently: true })!;
    cx.imageSmoothingEnabled = false;
    cx.drawImage(im, 0, 0, cv.width, cv.height);
    const px = cx.getImageData(0, 0, cv.width, cv.height).data;
    this.ids = new Uint8ClampedArray(cv.width * cv.height);
    for (let i = 0; i < this.ids.length; i++) this.ids[i] = px[i * 4];
    const k = new Int32Array(bin, 0, 1)[0],
      len = new Int32Array(bin, 4, k),
      q = new Int16Array(bin, 4 + k * 4);
    let tot = 0;
    for (const x of len) tot += x - 1;
    const p = new Float32Array(tot * 6);
    let o = 0,
      s = 0;
    const v = (i: number, w: number) => {
      const lo = (q[i * 2] / 32767) * Math.PI,
        la = ((q[i * 2 + 1] / 32767) * Math.PI) / 2,
        r = 1.0006,
        c = Math.cos(la);
      p[w] = c * Math.sin(lo) * r;
      p[w + 1] = Math.sin(la) * r;
      p[w + 2] = c * Math.cos(lo) * r;
    };
    for (const x of len) {
      for (let i = 0; i < x - 1; i++) {
        v(s + i, o);
        v(s + i + 1, o + 3);
        o += 6;
      }
      s += x;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.lm = mat(
      GV,
      `#version 300 es
precision highp float; in vec3 n; in vec3 w; uniform vec3 uCam; uniform float uMap,uLine; layout(location=0) out vec4 o; void main(){float f=smoothstep(.02,.3,dot(normalize(n),normalize(uCam-w)));o=vec4(vec3(.20,.42,.46)*f*max(uMap,uLine)*.9,1.);}`,
      this.u,
      { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending },
    );
    this.lines = new THREE.LineSegments(g, this.lm);
    this.g.add(this.lines);
  }
  country(lat: number, lon: number) {
    if (!this.ids) return null;
    const x = Math.min(this.W - 1, Math.floor(((lon + 180) / 360) * this.W)),
      y = Math.min(this.W / 2 - 1, Math.floor((((90 - lat) / 180) * this.W) / 2));
    const look = (a: number, b: number) => this.ids[((b + this.W / 2) % (this.W / 2)) * this.W + ((a + this.W) % this.W)];
    let id = look(x, y);
    for (let r = 1; !id && r < 4; r++) for (let j = -r; j <= r && !id; j++) for (let i = -r; i <= r && !id; i++) id = look(x + i, y + j);
    return id ? { id, name: this.geo.countries[id - 1][0], iso: this.geo.countries[id - 1][1] } : null;
  }
  near(lat: number, lon: number) {
    let b: Geo['cities'][0] | null = null,
      d = 1e9;
    const v = ll(lat, lon);
    for (const c of this.geo?.cities ?? []) {
      const q = v.distanceToSquared(ll(c[1], c[2]));
      if (q < d) {
        d = q;
        b = c;
      }
    }
    return b && Math.sqrt(d) * 6371 < 400 ? { name: b[0], km: Math.sqrt(d) * 6371 } : null;
  }
  /** tint: countries that survive the deductions, and those ruled out */
  tint(inS: Set<string> | null, out: Set<string>, lat?: [number, number]) {
    const a = this.setTex.image.data as Uint8Array;
    this.geo?.countries.forEach((c, i) => {
      const v = out.has(c[1]) || (inS && !inS.has(c[1])) ? 70 : inS ? 230 : 128;
      a[(i + 1) * 4] = v;
    });
    a[0] = 128;
    this.setTex.needsUpdate = true;
    this.u.uLat0.value = lat?.[0] ?? 0;
    this.u.uLat1.value = lat?.[1] ?? 0;
  }
  fly(lat: number, lon: number, dist?: number) {
    this.tl = lat;
    let d = lon - this.to;
    d -= Math.round(d / 360) * 360;
    this.to += d;
    if (dist) this.td = dist;
  }
  jump(lat: number, lon: number, dist: number) {
    this.lat = this.tl = lat;
    this.lon = this.to = lon;
    this.dist = this.td = dist;
  }
  orbit(dx: number, dy: number) {
    const k = Math.max(0.02, this.td - 1) * 0.16;
    this.to -= dx * k;
    this.tl = Math.max(-86, Math.min(86, this.tl + dy * k));
  }
  zoom(f: number) {
    this.td = Math.max(1.035, Math.min(4.4, 1 + (this.td - 1) * f));
  }
  ray(x: number, y: number) {
    const r = new THREE.Raycaster();
    r.setFromCamera(new THREE.Vector2(x, y), this.cam);
    const p = new THREE.Vector3();
    return r.ray.intersectSphere(new THREE.Sphere(new THREE.Vector3(), 1), p) ? toLL(p) : null;
  }
  screen(lat: number, lon: number, w: number, h: number) {
    const p = ll(lat, lon, 1.001),
      f = this.cam.position.clone().sub(p).normalize().dot(p.clone().normalize());
    const q = p.project(this.cam);
    return { x: (q.x * 0.5 + 0.5) * w, y: (-q.y * 0.5 + 0.5) * h, front: f > 0.06 };
  }
  pin(lat: number, lon: number, c: [number, number, number], s = 1) {
    const m = new THREE.Group();
    const p = ll(lat, lon);
    const f = `#version 300 es
precision highp float; in vec3 n; in vec3 w; layout(location=0) out vec4 o; void main(){o=vec4(${c.map(x => x.toFixed(3)).join(',')},1.);}`;
    const mk = (g: THREE.BufferGeometry) => {
      const q = new THREE.Mesh(g, mat(GV, f, {}, { side: THREE.DoubleSide }));
      m.add(q);
      return q;
    };
    mk(new THREE.SphereGeometry(0.17, 16, 12).translate(0, 1, 0));
    mk(new THREE.CylinderGeometry(0.02, 0.02, 1, 6).translate(0, 0.5, 0));
    const r = mk(new THREE.RingGeometry(0.22, 0.28, 32).rotateX(-Math.PI / 2).translate(0, 0.015, 0));
    r.name = 'ring';
    m.position.copy(p);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
    m.userData.s = s;
    this.pins.add(m);
    return m;
  }
  arc(a: { lat: number; lon: number }, b: { lat: number; lon: number }, c: [number, number, number]) {
    const A = ll(a.lat, a.lon),
      B = ll(b.lat, b.lon),
      an = A.angleTo(B),
      n = 128,
      pts: THREE.Vector3[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        s = Math.sin(an) || 1e-6;
      const p = A.clone()
        .multiplyScalar(Math.sin((1 - t) * an) / s)
        .add(B.clone().multiplyScalar(Math.sin(t * an) / s));
      pts.push(p.normalize().multiplyScalar(1.002 + Math.sin(Math.PI * t) * an * 0.16));
    }
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.0022, 6);
    const u = { uK: { value: 0 } };
    const m = new THREE.Mesh(
      g,
      mat(
        `#version 300 es
precision highp float; in vec3 position; in vec2 uv; uniform mat4 projectionMatrix,viewMatrix; out vec2 q; void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
        `#version 300 es
precision highp float; in vec2 q; uniform float uK; layout(location=0) out vec4 o; void main(){if(q.x>uK)discard;o=vec4(vec3(${c.join(',')})*(1.+4.*smoothstep(.04,.0,uK-q.x)),1.);}`,
        u,
        {},
      ),
    );
    this.ex.add(m);
    return u.uK;
  }
  clear() {
    this.pins.clear();
    this.ex.clear();
  }
  tick(dt: number, t: number) {
    const k = 1 - Math.exp(-dt * 6);
    this.lat += (this.tl - this.lat) * k;
    this.lon += (this.to - this.lon) * k;
    this.dist += (this.td - this.dist) * k;
    const p = ll(this.lat, this.lon, this.dist);
    this.cam.position.copy(p);
    this.cam.up.set(0, 1, 0);
    this.cam.lookAt(0, 0, 0);
    this.sync(t);
  }
  sync(t: number) {
    this.cam.updateMatrixWorld();
    this.u.uCam.value.copy(this.cam.position);
    this.u.uT.value = t;
    const d = this.cam.position.length() - 1;
    this.cam.near = Math.max(0.0004, d * 0.08);
    for (const p of this.pins.children) {
      const s = d * 0.062 * (p.userData.s ?? 1);
      p.scale.setScalar(s);
      const r = p.getObjectByName('ring');
      if (r) {
        const q = (t * 0.7) % 1;
        r.scale.setScalar(1 + q * 2.4);
      }
    }
  }
}

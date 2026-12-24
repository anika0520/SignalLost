// The signal globe in headquarters: land as a drifting point shell, transmission arcs, scan ring.
import * as THREE from 'three';
import { mat, tex, type View } from './view.ts';
const ADD = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
  side: THREE.DoubleSide,
} as THREE.ShaderMaterialParameters;
export const ll = (lat: number, lon: number, r = 1) => {
  const a = (lat * Math.PI) / 180,
    o = (lon * Math.PI) / 180;
  return new THREE.Vector3(Math.cos(a) * Math.sin(o) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(o) * r);
};
export async function makeHolo(v: View, sites: ({ lat: number; lon: number } | null)[], R = 1.28, y = 2.36) {
  const land = await tex('earth/land.png', false, true, 1);
  const g = new THREE.Group();
  g.position.set(0, y, 0);
  const N = 26000,
    d = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    const k = i + 0.5,
      ph = Math.acos(1 - (2 * k) / N),
      th = Math.PI * (1 + Math.sqrt(5)) * k;
    d.set([Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th), Math.random()], i * 4);
  }
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), 3),
  );
  geo.setAttribute('aI', new THREE.InstancedBufferAttribute(d, 4));
  geo.instanceCount = N;
  const u = { ...v.u, tLand: { value: land }, uR: { value: R }, uSpin: { value: 0 }, uForm: { value: 1 } };
  const pts = new THREE.Mesh(
    geo,
    mat(
      `#version 300 es
precision highp float; in vec3 position; in vec4 aI; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; uniform sampler2D tLand; uniform float uR,uSpin,uT,uForm,uClip; uniform vec3 uCam; out vec2 q; out vec4 c;
void main(){vec3 n=aI.xyz;float la=asin(n.y),lo=atan(n.x,n.z);vec2 uv=vec2(lo/6.2831853+.5,la/3.14159265+.5);float L=textureLod(tLand,uv,0.).r;float s=sin(uSpin),k=cos(uSpin);vec3 r=vec3(k*n.x+s*n.z,n.y,-s*n.x+k*n.z);float j=aI.w;float dis=(1.-uForm);vec3 p=r*uR*(1.+dis*(j*2.+.4)+.006*sin(uT*2.+j*40.));vec3 w=(modelMatrix*vec4(p,1.)).xyz;vec3 V=normalize(uCam-w);vec3 a=normalize(cross(vec3(0,1,0),V)),b=cross(V,a);float f=dot(r,V);float scan=exp(-81.*(r.y-sin(uT*.6)*1.1)*(r.y-sin(uT*.6)*1.1));float S=(L>.5?.0085:.0036)*(1.+scan*.6)*smoothstep(0.,.2,uForm+.2);q=position.xy;vec3 col=L>.5?vec3(.16,.72,1.):vec3(.04,.22,.42);c=vec4(col*(L>.5?1.5:.55)*(.22+.78*smoothstep(-.35,.5,f))*(.75+scan*2.2)*(.8+.2*sin(uT*9.+j*50.)),1.);if(w.y<uClip)c*=0.;gl_Position=projectionMatrix*viewMatrix*vec4(w+(a*position.x+b*position.y)*S,1.);}`,
      `#version 300 es
precision highp float; in vec2 q; in vec4 c; layout(location=0) out vec4 o; void main(){o=vec4(c.rgb*smoothstep(1.,.35,length(q)),1.);}`,
      u,
      ADD,
    ),
  );
  pts.frustumCulled = false;
  g.add(pts);
  const LV = `#version 300 es
precision highp float; in vec3 position; in vec2 uv; uniform mat4 projectionMatrix,viewMatrix,modelMatrix; uniform vec3 uCam; out vec2 q; out vec3 n; out vec3 w; void main(){q=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normalize(position);gl_Position=projectionMatrix*viewMatrix*p;}`;
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.02, 48, 32),
    mat(
      LV,
      `#version 300 es
precision highp float; in vec2 q; in vec3 n; in vec3 w; uniform vec3 uCam; uniform float uT,uClip,uForm; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;vec3 V=normalize(uCam-w);float f=1.-abs(dot(normalize(n),V));float g=step(.985,fract(q.x*24.))+step(.985,fract(q.y*12.));o=vec4(vec3(.06,.42,.75)*(pow(max(f,0.),3.2)*.62+g*.055)*uForm,1.);}`,
      u,
      ADD,
    ),
  );
  g.add(shell);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(R * 0.86, 1.05, 1.5, 48, 1, true).translate(0, -0.72, 0),
    mat(
      LV,
      `#version 300 es
precision highp float; in vec2 q; in vec3 w; uniform float uT,uClip,uForm; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;float a=pow(max(1.-q.y,0.),1.6);o=vec4(vec3(.05,.45,.8)*a*.20*(.85+.15*sin(q.x*300.+uT*3.))*uForm,1.);}`,
      u,
      ADD,
    ),
  );
  g.add(beam);
  for (const [r, k, s] of [
    [R * 1.22, 0.5, 0.3],
    [R * 1.34, 0.28, -0.18],
  ] as const) {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(r, r + 0.012, 128, 1),
      mat(
        LV,
        `#version 300 es
precision highp float; in vec2 q; in vec3 w; uniform float uT,uClip,uForm; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;o=vec4(vec3(.12,.7,1.)*${k.toFixed(2)}*uForm,1.);}`,
        u,
        ADD,
      ),
    );
    m.rotation.x = Math.PI / 2 + s;
    m.userData.s = s;
    g.add(m);
  }
  /* solved cases sit where they belong. A lost signal has no position: it keeps jumping */ const lost: {
    m: THREE.Object3D;
    c: THREE.Object3D;
    t: number;
  }[] = [];
  const down = new THREE.Vector3(0, -1, 0);
  const spin = new THREE.Group();
  g.add(spin);
  for (const s of sites) {
    const p = s ? ll(s.lat, s.lon, R) : new THREE.Vector3().randomDirection().multiplyScalar(R);
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 12, 8),
      mat(
        LV,
        `#version 300 es
precision highp float; uniform float uT,uClip; in vec3 w; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;o=vec4(${!s ? 'vec3(1.,.55,.14)*(3.2+1.6*sin(uT*4.))' : 'vec3(.3,1.,.75)*2.2'},1.);}`,
        u,
        ADD,
      ),
    );
    m.position.copy(p);
    spin.add(m);
    const c = new THREE.Mesh(
      new THREE.ConeGeometry(0.05, 0.55, 16, 1, true).translate(0, -0.275, 0),
      mat(
        LV,
        `#version 300 es
precision highp float; in vec2 q; in vec3 w; uniform float uT,uClip; layout(location=0) out vec4 o; void main(){if(w.y<uClip)discard;o=vec4(${!s ? 'vec3(1.,.5,.12)' : 'vec3(.2,1.,.7)'}*pow(max(q.y,0.),1.5)*.55*(.7+.3*sin(uT*4.)),1.);}`,
        u,
        ADD,
      ),
    );
    c.position.copy(p);
    c.quaternion.setFromUnitVectors(down, p.clone().normalize());
    spin.add(c);
    if (!s) lost.push({ m, c, t: Math.random() * 2 });
  }
  v.fx.add(g);
  return {
    g,
    u,
    tick(dt: number) {
      u.uSpin.value += dt * 0.1;
      spin.rotation.y = u.uSpin.value;
      for (const l of lost)
        if ((l.t -= dt) < 0) {
          l.t = 0.9 + Math.random() * 2.2;
          l.m.position.randomDirection().multiplyScalar(R);
          l.m.position.y *= 0.75;
          l.m.position.setLength(R);
          l.c.position.copy(l.m.position);
          l.c.quaternion.setFromUnitVectors(down, l.m.position.clone().normalize());
        }
    },
  };
}

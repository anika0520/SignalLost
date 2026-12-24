// GPU-driven atmosphere: rain, snow, dust, lamp halos, steam, birds. Positions are hashed in the vertex shader and wrap around the camera.
import * as THREE from 'three';
import { mat, QUALITY, type View } from './view.ts';
import type { World } from '../world/kit.ts';
const VH = `#version 300 es
precision highp float; precision highp samplerCube; in vec3 position; in vec4 aI; uniform mat4 projectionMatrix,viewMatrix; uniform float uT,uClip; uniform vec3 uCam; uniform samplerCube tEnv; out vec2 q; out vec4 c;
float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
`;
const FH = `#version 300 es
precision highp float; in vec2 q; in vec4 c; layout(location=0) out vec4 o; uniform float uT;
float h21(vec2 p){vec3 r=fract(vec3(p.xyx)*.1031);r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
`;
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
const OVER = { ...ADD, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor } as THREE.ShaderMaterialParameters;
function inst(n: number, data: Float32Array | null, m: THREE.Material) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  if (!data) {
    data = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) data[i] = Math.random();
  }
  g.setAttribute('aI', new THREE.InstancedBufferAttribute(data, 4));
  g.instanceCount = n;
  const me = new THREE.Mesh(g, m);
  me.frustumCulled = false;
  return me;
}
export function addParticles(v: View, w: World): (dt: number, cam: THREE.Vector3) => void {
  const Q = QUALITY[v.q].parts,
    U = v.u;
  if (w.rain > 0) {
    v.fx.add(
      inst(
        Math.round(15000 * Q * w.rain),
        null,
        mat(
          VH +
            `uniform vec4 uW;void main(){vec3 B=vec3(22.,13.,22.);float sp=9.+3.*aI.w;vec3 p=aI.xyz*B;p.y-=uT*sp;p.x+=uT*1.3;p=mod(p-uCam,B)-B*.5;p+=uCam;p.y+=1.5;vec3 V=normalize(uCam-p);vec3 dir=normalize(vec3(.13,-1.,.02));vec3 s=normalize(cross(dir,V));float L=.16+.20*aI.w,W=.0032+.0022*aI.x;float d=length(uCam-p);W*=1.+d*.09;vec3 wp=p+s*position.x*W+dir*position.y*L;q=position.xy;vec3 e=textureLod(tEnv,normalize(p-uCam+vec3(0.,.5,0.)),4.5).rgb;c=vec4(e*.55+.012,smoothstep(.5,2.,d)*smoothstep(11.,7.,d));if(p.y<uClip+.05)c.a=0.;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
          FH + `void main(){float a=(1.-abs(q.x))*smoothstep(1.,.2,abs(q.y));o=vec4(c.rgb*a*c.a*.60,1.);}`,
          U,
          ADD,
        ),
      ),
    );
    v.fx.add(
      inst(
        Math.round(2600 * Q * w.rain),
        null,
        mat(
          VH +
            `void main(){float t=uT*3.2*(.7+.6*aI.w)+aI.z*9.;float k=floor(t),f=fract(t);vec2 r=vec2(h(aI.x*913.+k*7.1),h(aI.y*517.+k*3.7));vec3 B=vec3(18.,1.,18.);vec2 p=mod(r*18.-uCam.xz,18.)-9.+uCam.xz;float S=.018+.05*f;vec3 P=vec3(p.x,.01+f*(1.-f)*.16+position.y*S*.8+S*.5,p.y);vec3 V=normalize(uCam-P);vec3 s=normalize(cross(vec3(0,1,0),V));P+=s*position.x*S;q=position.xy;vec3 e=textureLod(tEnv,vec3(-V.x,.4,-V.z),4.).rgb;c=vec4(e*.8+.02,(1.-f));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
          FH +
            `void main(){float r=length(q);float a=smoothstep(1.,.75,r)*smoothstep(.45,.75,r)*step(-.2,q.y)+smoothstep(.35,.0,length(q-vec2(0.,.1)))*.5;o=vec4(c.rgb*a*c.a*.45,1.);}`,
          U,
          ADD,
        ),
      ),
    );
  }
  if (w.snow > 0)
    v.fx.add(
      inst(
        Math.round(6500 * Q * w.snow),
        null,
        mat(
          VH +
            `void main(){vec3 B=vec3(26.,14.,26.);vec3 p=aI.xyz*B;p.y-=uT*(.45+.4*aI.w);p.x+=uT*.55+sin(uT*.7+aI.w*40.)*.5;p.z+=cos(uT*.5+aI.x*50.)*.5;p=mod(p-uCam,B)-B*.5+uCam;p.y+=3.;vec3 V=normalize(uCam-p);vec3 s=normalize(cross(vec3(0,1,0),V)),u=cross(V,s);float S=.007+.012*aI.w*aI.w;vec3 P=p+(s*position.x+u*position.y)*S;float d=length(uCam-p);q=position.xy;vec3 e=textureLod(tEnv,vec3(-V.x,.3,-V.z),4.).rgb;c=vec4(e*.9+vec3(.02,.03,.05),smoothstep(.4,1.4,d)*smoothstep(13.,8.,d));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
          FH + `void main(){float a=smoothstep(1.,.1,length(q));o=vec4(c.rgb*a*c.a*1.2,1.);}`,
          U,
          ADD,
        ),
      ),
    );
  if (w.dust)
    v.fx.add(
      inst(
        Math.round(900 * Q * w.dust),
        null,
        mat(
          VH +
            `uniform vec3 uSunC,uSunD;void main(){vec3 B=vec3(12.,5.,12.);vec3 p=aI.xyz*B+vec3(uT*.07+sin(uT*.3+aI.w*30.)*.3,sin(uT*.21+aI.x*40.)*.3,cos(uT*.17+aI.y*50.)*.3);p=mod(p-uCam,B)-B*.5+uCam;p.y=clamp(p.y+1.,.1,99.);vec3 V=normalize(uCam-p);vec3 s=normalize(cross(vec3(0,1,0),V)),u=cross(V,s);float S=.0022+.003*aI.w;gl_Position=projectionMatrix*viewMatrix*vec4(p+(s*position.x+u*position.y)*S,1.);q=position.xy;float m=pow(max(dot(-V,uSunD),0.),3.);float d=length(uCam-p);c=vec4(uSunC*(.012+.10*m)*(.5+.5*sin(uT*1.3+aI.z*60.)),smoothstep(.3,1.,d)*smoothstep(6.,4.,d));}`,
          FH + `void main(){o=vec4(c.rgb*smoothstep(1.,.0,length(q))*c.a,1.);}`,
          U,
          ADD,
        ),
      ),
    );
  const L = w.b.lamps.filter(l => l.halo !== 0);
  if (L.length) {
    const d = new Float32Array(L.length * 8);
    const g = new Float32Array(L.length * 4),
      col = new Float32Array(L.length * 4);
    L.forEach((l, i) => {
      g.set([...l.p, l.halo ?? 0.8], i * 4);
      const k = 0.13 * Math.min(1.5, 0.4 + l.i * 0.06);
      col.set([l.c[0] * k, l.c[1] * k, l.c[2] * k, l.flicker ?? 0], i * 4);
    });
    void d;
    const m = inst(
      L.length,
      g,
      mat(
        VH.replace('in vec4 aI;', 'in vec4 aI;in vec4 aC;') +
          `void main(){vec3 V=normalize(uCam-aI.xyz);vec3 s=normalize(cross(vec3(0,1,0),V)),u=cross(V,s);vec3 P=aI.xyz+V*.22+(s*position.x+u*position.y)*aI.w;q=position.xy;float f=aC.a>0.?1.-aC.a*step(.9,h(floor(uT*15.)+aI.x*9.)):1.;c=vec4(aC.rgb*f,1.);if(aI.y<uClip)c*=0.;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
        FH + `void main(){float r=length(q);float a=exp(-r*r*7.)*.55+exp(-r*3.4)*.75;a*=smoothstep(1.,.55,r);o=vec4(c.rgb*a,1.);}`,
        U,
        ADD,
      ),
    );
    m.geometry.setAttribute('aC', new THREE.InstancedBufferAttribute(col, 4));
    v.fx.add(m);
  }
  if (w.steam?.length) {
    const n = w.steam.length * 9,
      g = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) g.set([...w.steam[Math.floor(i / 9)], i * 0.377], i * 4);
    v.fx.add(
      inst(
        n,
        g,
        mat(
          VH +
            `void main(){float t=fract(uT*.11+aI.w);vec3 p=aI.xyz+vec3(sin(uT*.5+aI.w*9.)*.25*t+t*.5,t*2.8,cos(uT*.4+aI.w*7.)*.2*t);vec3 V=normalize(uCam-p);vec3 s=normalize(cross(vec3(0,1,0),V));float S=.25+t*1.1;vec3 P=p+(s*position.x+vec3(0,1,0)*position.y)*S;q=position.xy+vec2(aI.w*5.,0.);vec3 e=textureLod(tEnv,vec3(-V.x,.5,-V.z),4.6).rgb;c=vec4(e*.75+.015,sin(t*3.1416)*.30*smoothstep(.4,2.,length(uCam-p)));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
          FH +
            `void main(){vec2 z=vec2(fract(q.x/5.*0.+0.),q.y);float r=length(vec2(q.x-floor((q.x+1.)/5.*1.)*0.,q.y));float n=vn(q*2.2+vec2(0.,-uT*.9))*.6+vn(q*5.-vec2(0.,uT*1.4))*.4;vec2 l=vec2(mod(q.x+1.,5.)-1.,q.y);float a=smoothstep(1.,.1,length(l))*smoothstep(.25,.75,n);o=vec4(c.rgb,a*c.a);}`,
          U,
          OVER,
        ),
      ),
    );
  }
  if (w.birds) {
    const n = w.birds,
      g = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) g[i] = Math.random();
    v.fx.add(
      inst(
        n,
        g,
        mat(
          VH +
            `void main(){float a=uT*(.10+.08*aI.x)+aI.y*6.283;float R=18.+46.*aI.z;vec3 p=vec3(-30.+cos(a)*R,15.+14.*aI.w+sin(uT*.4+aI.x*20.)*2.,-46.+sin(a)*R*1.2);vec3 f=normalize(vec3(-sin(a),0.,cos(a)*1.2));vec3 s=normalize(cross(f,vec3(0,1,0)));float fl=sin(uT*(5.+3.*aI.w)+aI.y*30.)*smoothstep(-.2,.6,sin(uT*.5+aI.z*20.));float S=.52;vec3 P=p+s*position.x*S+f*position.y*S*.20*(1.-.5*abs(position.x))+vec3(0,1,0)*abs(position.x)*(.16+.42*fl)*S-f*abs(position.x)*.16*S;q=position.xy;c=vec4(.03,.025,.03,1.);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
          FH + `void main(){o=vec4(c.rgb,.92);}`,
          U,
          OVER,
        ),
      ),
    );
  }
  return () => {};
}

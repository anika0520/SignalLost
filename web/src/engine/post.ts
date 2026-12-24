import { HEAD, SKY } from './glsl.ts';
export const FSV = `#version 300 es
precision highp float; in vec3 position; out vec2 v; void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
export const DOME_V = `#version 300 es
precision highp float; in vec3 position; uniform mat4 projectionMatrix,viewMatrix; out vec3 d; void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`;
export const DOME_F = (sky: number) => `#version 300 es
#define SKY ${sky}
${HEAD}
${SKY}
in vec3 d; layout(location=0) out vec4 o; uniform float uDisc; void main(){vec3 n=normalize(d);vec3 c=sky(n);
#if SKY==0
 float m=dot(n,uSunD);c+=uSunC*(smoothstep(.99990,.99997,m)*14.+exp((m-1.)*1800.)*.7+exp((m-1.)*90.)*.05)*uDisc;
#endif
 o=vec4(c,1.);}`;
export const WATER_F = (sky: number) => `#version 300 es
#define SKY ${sky}
${HEAD}
${SKY}
in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vCol; in vec3 vL; in vec3 vD; in vec4 vR; layout(location=0) out vec4 o; uniform vec3 uCam; uniform float uClip;
float wv(vec2 p){float t=uT;float s=0.;s+=vn(p*.16+t*vec2(.12,.05))*1.4;s+=vn(p*.43-t*vec2(.10,.17))*.62;s+=vn(p*1.1+t*vec2(.26,-.12))*.25;s+=vn(p*2.9-t*vec2(.4,.33))*.085;s+=vn(p*7.+t*vec2(.7,.5))*.026;return s;}
void main(){vec3 V=normalize(uCam-vP);float dd=length(uCam-vP);float e=.05+dd*.0016;vec2 p=vP.xz;float h=wv(p);float at=1./(1.+dd*.012);vec3 N=normalize(vec3((h-wv(p+vec2(e,0)))/e*.42*at,1.,(h-wv(p+vec2(0,e)))/e*.42*at));
 float nv=max(dot(N,V),0.);float F=.02+.98*pow(clamp(1.-nv,0.,1.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 c=sky(R)*F;vec3 deep=vec3(.006,.030,.040)*1.4;float sss=pow(max(dot(V,-uSunD),0.),3.);c+=(deep+vec3(.01,.05,.04)*h*.35)*(1.-F);
 vec3 H=normalize(V+uSunD);float nh=max(dot(N,H),0.);float a=.010+.018*smoothstep(0.,300.,dd);float D=nh*nh*(a*a-1.)+1.;c+=uSunC*min(a*a/(PI*D*D),900.)*F*.35*max(uSunD.y,.06);
 float foam=smoothstep(.0,1.,1.-abs(vP.x+23.1)*1.1)*smoothstep(.45,.75,vn(p*2.6+uT*.35));c=mix(c,vec3(.55,.42,.34),foam*.32);o=vec4(c,1.);}`;
export const SHADOW_V = `#version 300 es
precision highp float; in vec3 position; uniform mat4 projectionMatrix,viewMatrix; void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
export const SHADOW_F = `#version 300 es
precision highp float; layout(location=0) out vec4 o; void main(){o=vec4(1.);}`;

// Rebuild world position from depth
const POS = `uniform sampler2D tD; uniform mat4 uIVP; uniform vec3 uCam; uniform vec2 uRes; vec3 wpos(vec2 u,float d){vec4 p=uIVP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}`;
export const AO_F = `#version 300 es
${HEAD}
in vec2 v; out vec4 o; ${POS}
void main(){float d=texture(tD,v).r;if(d>=1.){o=vec4(1.);return;}vec3 P=wpos(v,d);vec2 px=1./uRes;vec3 a=wpos(v+vec2(px.x,0.),texture(tD,v+vec2(px.x,0.)).r)-P,b=P-wpos(v-vec2(px.x,0.),texture(tD,v-vec2(px.x,0.)).r),c=wpos(v+vec2(0.,px.y),texture(tD,v+vec2(0.,px.y)).r)-P,e=P-wpos(v-vec2(0.,px.y),texture(tD,v-vec2(0.,px.y)).r);vec3 N=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(c,c)<dot(e,e)?c:e));
 float dist=length(P-uCam);if(dist>60.){o=vec4(1.);return;}float R=.55,r=min(R/dist*.9,.16);float A=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;for(int i=0;i<12;i++){float t=A+float(i)*2.39996,q=(float(i)+.5)/12.;vec2 u=v+vec2(cos(t)*uRes.y/uRes.x,sin(t))*r*q;vec3 D=wpos(u,texture(tD,u).r)-P;float l=length(D);s+=max(0.,dot(N,D)/(l+1e-3)-.12)*smoothstep(R*1.6,R*.2,l);}o=vec4(pow(clamp(1.-s/12.*2.3,0.,1.),1.4));}`;
export const RAYS_F = `#version 300 es
${HEAD}
in vec2 v; out vec4 o; uniform sampler2D tC,tD; uniform vec2 uSunS; uniform float uK;
void main(){if(uK<=0.){o=vec4(0.);return;}vec3 c=vec3(0);vec2 dv=(uSunS-v)/36.;float w=1.;vec2 u=v+dv*h21(gl_FragCoord.xy);float n=0.;for(int i=0;i<36;i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float d=texture(tD,u).r;c+=step(1.,d)*min(texture(tC,u).rgb,vec3(5.))*w;}w*=.965;n+=w;u+=dv;}float f=1.-smoothstep(.1,1.15,length((uSunS-v)*vec2(1.6,1.)));o=vec4(c/n*uK*f,1.);}`;
/** The signature pass. Each recovered band is a sphere of truth growing from where it was tuned. */
export const SIGNAL_F = `#version 300 es
${HEAD}
in vec2 v; out vec4 o; ${POS}
uniform sampler2D tC,tAO,tR; uniform float uT,uGlitch,uSig,uAO,uFogD,uFogH,uFogS,uPing,uMotion; uniform vec3 uFogC,uSunD,uSunC,uPingP; uniform vec4 uB[5]; uniform vec4 uHot[5];
float band(int i,vec3 P,out float edge){float d=distance(P,uB[i].xyz)+(vn3(P*.9)*2.-1.)*1.6;float r=uB[i].w;edge=r>.01&&r<240.?exp(-sq((d-r)*(d<r?.55:2.2))):0.;return 1.-smoothstep(r-1.4,r+.05,d);}
vec3 cloud(vec3 P,vec3 V,float L,float dist,float dens){float s=.0215*exp2(floor(log2(max(dist,1.2)/1.9)));vec3 col=vec3(0);for(int k=0;k<2;k++){float q=k==0?s:s*2.;vec3 g=P/q+float(k)*7.;vec3 c=floor(g);vec3 r=h33(c+.5);vec3 e=g-(c+.5+(r-.5)*.45);e-=V*dot(e,V);float a=smoothstep(.36,.12,length(e))*step(r.x,dens*(k==0?1.:.6));col+=a*(k==0?1.:.55);}return col*L;}
void main(){vec2 u=v;float gl=uGlitch;
 if(gl>.001){float t=floor(uT*14.);float row=floor(v.y*mix(24.,90.,h11(t)));float k=step(1.-gl*.55,h21(vec2(row,t)));u.x+=k*(h21(vec2(row,t+3.))-.5)*.22*gl;vec2 b=floor(v*vec2(14.,9.));float kb=step(1.-gl*.22,h21(b+t*1.7));u+=kb*(h22(b+t)-.5)*.16*gl;u=clamp(u,0.001,.999);}
 float d=texture(tD,u).r;vec3 c=texture(tC,u).rgb;
 if(gl>.05){float a=.004*gl;c.r=texture(tC,u+vec2(a,0.)).r;c.b=texture(tC,u-vec2(a,0.)).b;}
 vec3 P=wpos(u,min(d,.9999999));vec3 D=P-uCam;float dist=length(D);vec3 V=D/dist;bool sk=d>=1.;if(sk){P=uCam+V*260.;dist=260.;}
 if(!sk){vec2 ap=1.6/uRes;float ao=0.;for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2)ao+=texture(tAO,u+vec2(i,j)*ap).r+texture(tAO,u+vec2(i,j)*ap*2.6).r;c*=mix(1.,ao*.125,uAO*.85);}
 // air
 {float hf=exp(-max(0.,(P.y+uCam.y)*.5)*uFogH);float f=sk?(1.-exp(-uFogD*70.*exp(-max(V.y,0.)*9.))):1.-exp(-dist*uFogD*hf);float m=pow(max(dot(V,uSunD),0.),7.);vec3 fc=uFogC*(.55+.45*vn3(P*.05+vec3(uT*.05,0.,0.)))+uSunC*m*uFogS*.055;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture(tR,u).rgb;
 if(uSig<1.){float e0,e1,e2,e3,e4;float f0=band(0,P,e0),f1=band(1,P,e1),f2=band(2,P,e2),f3=band(3,P,e3),f4=band(4,P,e4);
  float L=lum(c);
  // colour: silver until recovered
  {vec3 m=pow(vec3(L*1.15),vec3(.92))*vec3(.80,.90,1.04);c=mix(m,c,f1);}
  // distance: beyond ~26 m there is only carrier noise
  {float far=smoothstep(17.,30.,dist)*(1.-f3);float n=h21(floor(v*uRes/2.)+floor(uT*18.)*3.7);float bar=smoothstep(.55,1.,vn(vec2(v.y*46.+uT*3.,floor(uT*9.))));vec3 vd=vec3(.010,.016,.022)+vec3(.05,.07,.085)*n*n*(.25+.9*bar)*.45;c=mix(c,vd,far);}
  // form: a point cloud, with whole blocks missing
  if(f0<.999){float t=floor(uT*3.);vec3 blk=floor(P/2.3+.01);float hole=step(.80,h31(blk+floor(h31(blk)*7.+uT*.22)));float scan=.30+.70*pow(.5+.5*sin(P.y*7.-uT*2.2),6.);float hot=0.;for(int i=0;i<5;i++)if(uHot[i].w>.01){float q=distance(P,uHot[i].xyz);hot=max(hot,uHot[i].w*(smoothstep(2.6,.3,q)+.65*exp(-sq((q-fract(uT*.42+float(i)*.31)*3.6)*3.2))*smoothstep(3.6,1.,q)));}
   float pr=uPing<0.?0.:exp(-sq((distance(P,uPingP)-uPing*24.)*.42))*exp(-uPing*1.3)*2.6;float tr=uPing<0.?0.:exp(-max(0.,uPing*24.-distance(P,uPingP))*.16)*step(distance(P,uPingP),uPing*24.)*exp(-uPing*.7);
   float vis=clamp(L*1.6+.10,0.,1.1);vec3 pc=sk?vec3(0):cloud(P,V,1.,dist,.62+.25*tr+.3*hot)*(.18+vis)*(1.-hole*.92)*(.55+.75*scan)*exp(-dist*.050);pc*=mix(vec3(.62,.78,.92),vec3(.86,.93,1.),clamp(L*2.,0.,1.));pc+=pc*(pr*3.+tr*1.2)*vec3(.35,.95,1.)+(sk?0.:1.)*vec3(.02,.16,.20)*pr*(1.-hole);pc+=vec3(.12,.85,1.)*hot*cloud(P+.013,V,1.,dist,.9)*1.5;pc+=vec3(.03,.05,.06)*h21(v*uRes+uT)*.35;c=mix(pc,c,f0);}
  float blkN=step(.45,h31(floor(P*5.)+floor(uT*20.)));float ed=max(max(e0,e1),max(max(e2,e3),e4));c+=ed*(vec3(.10,.75,.95)*(.35+1.6*blkN)+vec3(.6,.9,1.)*pow(ed,14.)*1.2)*(sk?.25:1.);
 }
 o=vec4(max(c,0.),sk?1e4:dist);}`;
export const LUM_F = `#version 300 es
${HEAD}
in vec2 v; out vec4 o; uniform sampler2D tC,tB; uniform float uK,uT; void main(){float s=0.,w=0.;for(int j=0;j<10;j++)for(int i=0;i<14;i++){vec2 u=(vec2(i,j)+.5)/vec2(14.,10.);vec2 q=u-.5;float k=exp(-dot(q,q)*5.);s+=log2(clamp(lum(textureLod(tC,u,0.).rgb),.004,14.))*k;w+=k;}float t=exp2(s/w);float p=texture(tB,vec2(.5)).r;if(!(p>0.)||uK>=1.)p=t;o=vec4(mix(p,t,uK),0.,0.,1.);}`;
export const DOWN_F = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D tC; uniform vec2 uPx; uniform float uFirst;
vec3 s(vec2 q){vec3 c=min(texture(tC,v+q*uPx).rgb,vec3(60.));if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=max(l-.85,0.)/(l+1e-4);c/=1.+l*.04;}return c;}
void main(){vec3 a=s(vec2(-2,-2)),b=s(vec2(0,-2)),c=s(vec2(2,-2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,2)),h=s(vec2(0,2)),i=s(vec2(2,2)),j=s(vec2(-1,-1)),k=s(vec2(1,-1)),l=s(vec2(-1,1)),m=s(vec2(1,1));o=vec4((j+k+l+m)*.125+e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625,1.);}`;
export const UP_F = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; vec3 s(float x,float y){return texture(tC,v+vec2(x,y)*uPx).rgb;}
void main(){vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);o=vec4(texture(tB,v).rgb+c/16.*uW,1.);}`;
export const FINAL_F = `#version 300 es
${HEAD}
in vec2 v; out vec4 o; uniform sampler2D tC,tB,tL; uniform vec2 uRes; uniform float uAuto,uKey,uT,uExp,uBloom,uSat,uCon,uVig,uGrain,uDof,uFoc,uFade,uLens,uCA,uFlash,uLetter; uniform vec3 uLift,uGain,uFadeC;
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
vec2 drops(vec2 p,float t){vec2 n=vec2(0);for(int L=0;L<2;L++){vec2 q=p*(L==0?7.:13.);vec2 g=floor(q);vec2 r=h22(g+float(L)*31.);float life=fract(t*.07*(.6+r.x)+r.y);vec2 c=g+.25+.5*r;vec2 d=(q-c)*vec2(1.,.85);float l=length(d);float rad=(.10+.16*r.x)*smoothstep(0.,.05,life)*(1.-smoothstep(.5,1.,life));n+=d*smoothstep(rad,rad*.4,l)*step(.52,h21(g+7.));}return n;}
void main(){vec2 u=v;vec2 q=v-.5;if(uLens>0.){vec2 n=drops(vec2(v.x*uRes.x/uRes.y,v.y),uT);u-=n*.55*uLens;}
 float ca=uCA*dot(q,q);vec4 c0=texture(tC,u);vec3 c=vec3(texture(tC,u+q*ca).r,c0.g,texture(tC,u-q*ca).b);
 if(uDof>.001){float A=h21(gl_FragCoord.xy)*6.28;vec3 s=c;float w=1.;float cc=clamp(abs(1./uFoc-1./max(c0.a,.1))*uDof*2.2,0.,1.);for(int i=0;i<40;i++){float r=sqrt((float(i)+.5)/40.),t=A*.0+float(i)*2.39996;vec2 of=vec2(cos(t)*uRes.y/uRes.x,sin(t))*r*.022*uDof;vec4 k=texture(tC,u+of*max(cc,.0));float k2=clamp(abs(1./uFoc-1./max(k.a,.1))*uDof*2.2,0.,1.);float ww=k.a<c0.a-.2?k2:1.;s+=min(k.rgb,vec3(12.))*ww;w+=ww;}c=s/w;}
 vec3 bl=texture(tB,u).rgb;c=c+bl*uBloom;float al=max(texture(tL,vec2(.5)).r,1e-3);c*=uExp*mix(1.,clamp(pow(uKey/al,.62),.30,2.4),uAuto);c=c*uGain+uLift*.5;c=aces(c*1.35);c=pow(c,vec3(1./2.2));float l=lum(c);c=mix(vec3(l),c,uSat);c=clamp((c-.5)*uCon+.5,0.,1.);
 float vg=1.-uVig*smoothstep(.25,.95,length(q*vec2(1.05,1.15))*1.25);c*=vg;float g=h21(gl_FragCoord.xy+fract(uT*7.)*311.)-.5;c+=g*uGrain*(1.-.6*l);c=mix(c,vec3(1.),uFlash);c=mix(c,uFadeC,uFade);
 if(uLetter>0.){float lb=step(uLetter*.115,v.y)*step(uLetter*.115,1.-v.y);c*=lb;}o=vec4(c,1.);}`;

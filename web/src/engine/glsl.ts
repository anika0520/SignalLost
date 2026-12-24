// Shared GLSL. Everything here is GLSL ES 3.00 for RawShaderMaterial.
export const HEAD = /* glsl */ `precision highp float; precision highp int; precision highp sampler2D; precision highp samplerCube;
#define PI 3.14159265
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);} vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn3(p);p=p*2.03+17.1;a*=.5;}return s;}
float sq(float x){return x*x;}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`;
// sky(d): radiance toward direction d. SKY 0 painted dusk, 1 city night, 2 arctic noon-dark, 3 headquarters
export const SKY = /* glsl */ `uniform sampler2D tSky; uniform vec3 uSunD,uSunC; uniform float uT;
#if SKY==0
vec3 sky(vec3 d){float el=asin(clamp(d.y,-1.,1.))/PI*180.;vec2 uv=vec2(atan(d.x,-d.z)/(2.*PI),(max(el,-3.5)+4.)/94.);uv.x=fract(uv.x);vec3 c=textureLod(tSky,uv,0.).rgb;c=c*c*c*12.;c*=vec3(1.08,1.,.98);return c;}
#elif SKY==1
vec3 sky(vec3 d){float h=max(d.y,0.);float n=fbm3(vec3(d.xz/(h+.22)*1.3+uT*.012,uT*.01));vec3 c=mix(vec3(.105,.060,.052),vec3(.022,.026,.045),smoothstep(0.,.75,h));c*=.55+1.0*n;return c;}
#elif SKY==2
float aur(vec2 p,float t){float w=fbm2(p*vec2(.7,.7)+vec2(t*.03,0.));float s=p.x*1.1+w*2.6+sin(p.y*.55+t*.05)*.7;float b=pow(max(0.,1.-abs(fract(s*.42)-.5)*2.6),6.);float ray=.35+.65*vn(vec2(s*26.+t*.5,p.y*.8))*vn(vec2(s*61.-t*.8,2.));return b*ray;}
vec3 aurora(vec3 d,float t){if(d.y<.02)return vec3(0);vec3 c=vec3(0);float acc=0.;for(int i=0;i<34;i++){float k=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/34.;float H=1.+k*k*2.9;vec2 p=d.xz/d.y*H*.52;float fade=exp(-dot(p,p)*.012);float a=aur(p,t)*fade;acc=mix(acc,a,.5);vec3 q=mix(vec3(.10,1.,.42),vec3(1.,.09,.16),smoothstep(.10,.42,k));q=mix(q,vec3(.75,.12,.62),smoothstep(.72,1.,k)*.7);c+=q*acc*mix(.95,.50,k)*exp(-k*1.15)*(.35+.65*smoothstep(0.,.06,k));}return c*.105*smoothstep(.02,.30,d.y);}
vec3 stars(vec3 d){vec3 c=vec3(0);for(int i=0;i<2;i++){float s=i==0?150.:310.;vec3 p=d*s;vec3 g=floor(p);vec3 r=h33(g);float k=step(i==0?.985:.978,r.x);vec3 q=fract(p)-.5-(r-.5)*.5;float tw=.7+.3*sin(uT*(2.+r.y*5.)+r.z*40.);c+=k*smoothstep(.16,.0,length(q))*tw*mix(vec3(.7,.82,1.),vec3(1.,.86,.7),r.y)*(i==0?.9:.35);}return c;}
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.030,.042,.082),vec3(.0045,.0085,.024),smoothstep(0.,.5,h));c+=vec3(.045,.028,.035)*exp(-h*7.)*max(0.,dot(normalize(d.xz+1e-5),normalize(vec2(.1,1.))));vec3 a=aurora(d,uT);c+=stars(d)*(1.-clamp(lum(a)*3.,0.,.8))*smoothstep(.0,.2,h);c+=a;float m=dot(d,uSunD);c+=vec3(.75,.85,1.)*(smoothstep(.99972,.99984,m)*2.6+exp((m-1.)*900.)*.10+exp((m-1.)*60.)*.022);return c;}
#else
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.055,.075,.115),vec3(.010,.016,.030),smoothstep(0.,.35,h));c*=.6+.8*fbm3(vec3(d.xz/(h+.3)*1.2+uT*.01,1.));return c;}
#endif
`;
export const VERT = /* glsl */ `#version 300 es
precision highp float; in vec3 position; in vec3 normal; in vec2 uv; in vec4 aCol; in vec4 aLight; in vec4 aDir;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix; uniform mat4 uRefM; out vec3 vP; out vec3 vN; out vec2 vUv; out vec4 vCol; out vec3 vL; out vec3 vD; out vec4 vR;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vUv=uv;vCol=aCol;vL=aLight.rgb*255.*exp2(aLight.a*255.-128.-8.);vD=(aDir.rgb*255.-128.)/127.;vR=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const FRAG = (sky: number, kind: string, defs: string) => /* glsl */ `#version 300 es
#define SKY ${sky}
#define K_${kind.toUpperCase()}
${defs}
${HEAD}
${SKY}
in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vCol; in vec3 vL; in vec3 vD; in vec4 vR; layout(location=0) out vec4 o;
uniform sampler2D tA,tN,tSh,tRef,tSign; uniform samplerCube tEnv; uniform vec3 uTint,uCam,uProbe; uniform float uRough,uMetal,uBump,uWet,uWeather,uEmis,uEnvK,uRain,uClip,uRefOn,uAmb,uFlick; uniform mat4 uShM; uniform vec4 uLang; uniform vec3 uLightK;
float shadow(vec3 P,vec3 N){
#ifdef SUN
 vec4 s=uShM*vec4(P+N*.05,1.);vec3 c=s.xyz*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;float r=0.;float a=h21(gl_FragCoord.xy)*6.2832;float bl=0.,nb=0.;for(int i=0;i<6;i++){float t=a+float(i)*2.4,q=sqrt((float(i)+.5)/6.)*.0032;float d=textureLod(tSh,c.xy+vec2(cos(t),sin(t))*q,0.).r;if(d<c.z-.0006){bl+=c.z-d;nb++;}}if(nb<.5)return 1.;float w=clamp(bl/nb*.030,.00022,.0030);
 for(int i=0;i<14;i++){float t=a+float(i)*2.39996,q=sqrt((float(i)+.5)/14.)*w;r+=step(c.z-.0006,textureLod(tSh,c.xy+vec2(cos(t),sin(t))*q,0.).r);}return r/14.;
#else
 return 1.;
#endif
}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(PI*d*d);} float vis(float nl,float nv,float a){float k=(a+1.)*(a+1.)/8.;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
vec3 envF(vec3 f0,float r,float nv){vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 q=r*c0+c1;float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 ab=vec2(-1.04,1.04)*a+q.zw;return f0*ab.x+ab.y;}
vec2 ripple(vec2 p,float t){vec2 n=vec2(0);for(int L=0;L<3;L++){vec2 q=p*(L==0?2.3:L==1?3.7:5.1)+float(L)*7.3;vec2 c=floor(q);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j);vec2 r=h22(g);float ph=fract(t*(.9+.5*r.x)+r.y);vec2 d=q-(g+.2+.6*h22(g+floor(t*(.9+.5*r.x)+r.y)));float l=length(d);float w=ph*1.15;float e=(l-w)*17.;n+=d/(l+1e-3)*sin(e)*exp(-e*e*.12)*(1.-ph)*(1.-ph);}}return n;}
vec3 perturb(vec3 N,vec2 uv,vec2 nm){vec3 dp1=dFdx(vP),dp2=dFdy(vP);vec2 d1=dFdx(uv),d2=dFdy(uv);vec3 a=cross(dp2,N),b=cross(N,dp1);vec3 T=a*d1.x+b*d2.x,B=a*d1.y+b*d2.y;float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));return normalize(N*sqrt(max(.05,1.-dot(nm,nm)))+(T*nm.x+B*nm.y)*m);}
vec4 planar(vec2 off,float rough){vec2 p=vR.xy/vR.w*.5+.5;vec4 c=vec4(0);float w=0.;float lod=rough*6.5;float j=h21(gl_FragCoord.xy+fract(uT)*61.)-.5;for(int i=-2;i<=2;i++){float f=(float(i)+j)*.5;float k=exp(-f*f*1.2);c+=textureLod(tRef,p+off+vec2(0.,f*rough*.11),lod)*k;w+=k;}return c/w;}
vec3 lens(vec3 c){return c;}
void main(){
 if(vP.y<uClip)discard;
 vec3 V=normalize(uCam-vP);vec3 N=normalize(vN);
#ifdef DOUBLE
 if(dot(N,V)<0.)N=-N;
#endif
 vec3 Ng=N;float nd=length(uCam-vP);
#if defined(K_GLOW)
 float fl=1.-uFlick*step(.965,h21(vec2(floor(uT*13.),floor(vP.x*3.+vP.z*7.))))*.5;o=vec4(vCol.rgb*fl,1.);return;vec3 alb=vec3(0);vec2 uv=vUv,nm=vec2(0);float rough=1.,metal=0.;
#elif defined(K_CITY)
 {vec2 g=vUv*vec2(.50,.36);vec2 c=floor(g),f=fract(g);float b=vCol.a*91.;float r=h21(c+b);float lit=step(.62,r)*step(.18,f.x)*step(f.x,.82)*step(.2,f.y)*step(f.y,.72);float fl=step(.90,h21(vec2(c.y,b)));vec3 k=mix(vec3(1.,.62,.30),vec3(.55,.80,1.),step(.62,h21(c*1.7+b)));vec3 e=k*lit*(.35+.9*h21(c*3.1+b))*(.55+fl*1.2);float hz=smoothstep(40.,330.,nd);e=mix(e,vec3(.05,.065,.10)*(1.2-.004*vP.y),hz*.75);o=vec4(e*vCol.rgb+vec3(.004,.006,.010),1.);return;}
 vec3 alb=vec3(0);vec2 uv=vUv,nm=vec2(0);float rough=1.,metal=0.;
#elif defined(K_SCREEN)
 {vec2 p=vUv;float ty=floor(vCol.r+.5),sd=vCol.g*57.;float t=uT;vec3 A=vec3(.16,.80,.95),B=vec3(1.,.62,.22),e=vec3(.006,.014,.020);vec2 px=vec2(p.x*1.6,p.y);
 if(ty<.5){float y=.5+(vn(vec2(p.x*9.+t*2.2,sd))-.5)*.5*(.4+.6*vn(vec2(p.x*2.2,sd+t*.6)))+.10*sin(p.x*60.+t*9.)*vn(vec2(p.x*4.-t,sd));e+=A*smoothstep(.020,.0,abs(p.y-y))*1.5+A*.25*smoothstep(.12,.0,abs(p.y-y));e+=A*.06*(step(.97,fract(p.x*12.))+step(.96,fract(p.y*8.)));}
 else if(ty<1.5){float r=floor(p.y*22.+floor(t*1.5+sd));float w=h11(r+sd)*.75+.1;float in_=step(.05+.06*floor(h11(r*3.1)*3.),p.x)*step(p.x,w);float ch=step(.32,h21(vec2(floor(p.x*70.),r)));e+=mix(A,vec3(.75,.85,.9),step(.8,h11(r*7.)))*in_*ch*step(.3,fract(p.y*22.+t*1.5-floor(t*1.5)))*.55;}
 else if(ty<2.5){vec2 q=(p-.5)*vec2(1.6,1.);float r=length(q),a=atan(q.y,q.x);float sw=fract((a+t*.8)/6.2832);e+=A*step(r,.46)*(pow(sw,7.)*.7+.10*step(.965,fract(r*9.))+.05*step(.985,fract(a/6.2832*8.)));for(int i=0;i<4;i++){vec2 z=(h22(vec2(float(i),sd))-.5)*.7;e+=B*smoothstep(.022,.0,length(q-z))*pow(fract((atan(z.y,z.x)+t*.8)/6.2832),3.)*2.;}}
 else if(ty<3.5){float n=fbm2(px*4.+sd);float c=abs(fract(n*11.)-.5);e+=mix(A,B,smoothstep(.55,.72,n))*smoothstep(.13,.02,c)*.55;vec2 z=vec2(.5+.3*sin(t*.2+sd),.5+.25*cos(t*.27));e+=B*(step(abs(p.x-z.x),.003)+step(abs(p.y-z.y),.004))*.6;}
 else if(ty<4.5){float b=floor(p.x*34.);float hh=.12+.75*vn(vec2(b*.6,t*2.+sd))*vn(vec2(b*.21,sd));e+=mix(A,vec3(.45,.35,1.),p.x)*step(p.y,hh)*step(.2,fract(p.x*34.))*(.5+.5*step(hh-.03,p.y));}
 else {float n=h21(floor(p*vec2(190.,110.))+floor(t*24.));e+=vec3(.55,.65,.7)*n*n*(.3+.7*vn(vec2(p.y*30.+t*4.,floor(t*12.))));}
 e*=.88+.12*sin(p.y*700.);e*=smoothstep(0.,.02,p.x)*smoothstep(1.,.98,p.x)*smoothstep(0.,.03,p.y)*smoothstep(1.,.97,p.y);o=vec4(e*vCol.b,1.);return;}
 vec3 alb=vec3(0);vec2 uv=vUv,nm=vec2(0);float rough=1.,metal=0.;
#elif defined(K_SIGN)
 // corrupted language: letters resolve only after the wave has passed
 vec2 uv=vUv;float ld=distance(vP,uLang.xyz);float ok=1.-smoothstep(uLang.w-1.5,uLang.w,ld+vn3(vP*3.)*1.2);vec4 t=texture(tSign,uv);
 if(ok<.99){float tm=floor(uT*5.+h21(floor(uv*40.))*3.);vec2 g=fract(uv*vec2(5.2,5.2)+h22(vec2(floor(uv.y*60.),tm)).x*vec2(.4,0.));
 #ifdef NEON
  vec4 low=textureLod(tSign,uv,5.);vec2 b=floor(uv*70.);vec2 jt=(h22(b+tm)-.5)*.10;vec4 q=texture(tSign,uv+jt*step(.35,h21(b+tm*.7)));vec4 bad=mix(q,low*1.6,.4);
 #else
  vec4 low=textureLod(tSign,uv,6.);float gl=texture(tSign,vec2(g.x*.5,g.y*.5)).r;vec4 bad=vec4(mix(low.rgb,vec3(lum(low.rgb)>.4?.06:.92),gl*.85),t.a);
 #endif
  t=mix(bad,t,ok);}
 #ifdef NEON
  float fk=1.;float id=floor(vUv.x*3.)+floor(vUv.y*2.)*3.;if(h11(id+3.)>.72)fk=.55+.45*step(.12,h21(vec2(floor(uT*17.),id)))*(.8+.2*sin(uT*90.));vec3 e=pow(t.rgb,vec3(3.1));o=vec4(e*vCol.rgb*fk*(1.5+2.6*lum(e))+vec3(.006,.006,.007)*(1.+vL*2.),1.);return;
 #endif
 if(t.a<.45)discard;vec3 alb=pow(t.rgb,vec3(2.2))*vCol.rgb;float rough=.42,metal=0.;
#elif defined(K_GLASS)
 vec3 alb=vec3(.012);float rough=.045,metal=0.;
#else
 vec2 uv=vUv;vec4 nt=texture(tN,uv);vec3 alb=texture(tA,uv).rgb*uTint*vCol.rgb;vec2 nm=(nt.xy*2.-1.)*uBump;float rough=clamp(nt.z*uRough,.05,1.),metal=uMetal;
 #ifdef NOTEX
 alb=uTint*vCol.rgb;nm=vec2(0);rough=uRough;
 #endif
 #if defined(K_GROUND)||defined(K_SNOW)
 {vec2 u2=uv*.37+vec2(.31,.77);vec4 n2=texture(tN,u2);float k=.5*smoothstep(.35,.65,vn(vP.xz*.33));alb=mix(alb,texture(tA,u2).rgb*uTint*vCol.rgb,k*.6);nm=mix(nm,(n2.xy*2.-1.)*uBump,k*.5);}
 #endif
 #ifdef K_SNOW
  float sl=1.;
  #ifdef MOUNTAIN
  float ns=fbm2(vP.xz*.045)*.5+fbm2(vP.xz*.35)*.25;sl=smoothstep(.60,.80,N.y+ns*.42-.16+.05*sin(vP.y*.5+ns*9.));float ups=smoothstep(105.,190.,vP.y+ns*110.-20.),b1=.5+.32*sin(vP.y*.27+ns*11.)+.24*sin(vP.y*.74+ns*7.+1.);float lg=smoothstep(.42,.86,b1)*ups*smoothstep(.12,.42,N.y+ns*.40);float gz=vP.z+vP.x*.55;float gu=vn(vec2(gz*.075+ns*1.6,vP.y*.010))*.62+vn(vec2(gz*.26+ns*2.,vP.y*.022))*.38;float tl=smoothstep(.40,.66,gu+ns*.16-.03)*(1.-ups)*smoothstep(.15,.40,N.y+ns*.3);sl=max(sl,max(lg*.9,tl*.8));sl=max(sl,1.-smoothstep(.0,1.,vCol.a+ns*.5-.25));alb*=.7+.6*vn(vec2(vP.y*.42+ns*8.,gz*.02));alb=mix(alb*.9,vec3(.80,.85,.93),sl);nm*=mix(1.2,.25,sl);rough=mix(.9,.6,sl);
  #endif
 #endif
 #ifdef WEATHER
 {float g=fbm2(vec2(vP.x+vP.z,vP.y)*.55+3.);float st=vn(vec2((vP.x+vP.z)*4.5,vP.y*.25))*vn(vec2((vP.x+vP.z)*11.,vP.y*.6));float base=smoothstep(1.3,.0,vP.y+g*.9);alb*=mix(1.,.62+.55*g,uWeather*.75);alb*=1.-uWeather*(.42*base+.40*st*st*2.2*(1.-abs(N.y)));alb=mix(alb,alb*vec3(.72,.80,.62),uWeather*base*.5);}
 #endif
#endif
 float bump=1.;float pud=0.;vec2 roff=vec2(0);
#if defined(K_GROUND)||defined(DECALWET)
 float pn=fbm2(vP.xz*.42+4.)*.65+fbm2(vP.xz*1.7)*.35;pud=smoothstep(.50,.57,pn+uWet*.075)*uWet;float film=uWet*(.55+.45*smoothstep(.2,.6,pn));
 #ifdef K_GROUND
 alb*=mix(1.,.50,film);alb*=mix(1.,.62,pud);nm*=mix(1.,.46,film)*mix(1.,.04,pud);rough=mix(rough,mix(rough*.42,.16,film),uWet);rough=mix(rough,.035,pud);
 #else
 vec2 nm=vec2(0);rough=mix(.35,.05,pud);alb*=.75;
 #endif
 if(uRain>0.){vec2 rp=ripple(vP.xz,uT*1.25)*uRain*smoothstep(26.,4.,nd);nm+=rp*mix(.05,.17,pud);roff=rp*.004;}
#endif
#ifndef K_SIGN
 #ifndef K_GLASS
 N=perturb(N,uv,nm);
 #endif
#endif
#if !defined(K_GROUND)&&!defined(DECALWET)
 {float up=clamp(Ng.y,0.,1.);float w=uWet*(.35+.65*up);alb*=1.-.42*w;rough=mix(rough,min(rough,.20+.10*vn3(vP*7.)),w);
 if(uRain>0.&&Ng.y<.5&&uWet>.2){float rv=smoothstep(.72,.8,vn(vec2((vP.x+vP.z)*16.,vP.y*2.+uT*1.7)));rough=mix(rough,.07,rv*uWet);}}
#endif
 float nv=max(dot(N,V),.02);vec3 R=reflect(-V,N);vec3 f0=mix(vec3(.04),alb,metal);
 // baked irradiance, re-aimed by the dominant light direction so normal maps stay alive in shade
 vec3 L0=vL*uLightK;float dl=clamp(length(vD),0.,1.);vec3 dn=vD/max(dl,1e-3);float gk=max(dot(Ng,dn),.12);float mk=clamp((max(dot(N,dn),0.)+.10)/(gk+.10),0.,2.2);vec3 E=L0*mix(1.,mk,dl*.92);
 vec3 dif=alb*(1.-metal)*E;vec3 sp=vec3(0);
 {vec3 H=normalize(dn+V);float nl=max(dot(N,dn),0.),nh=max(dot(N,H),0.),a=max(rough*rough,.012);vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(H,V),0.,1.),5.);sp+=F*min(ggx(nh,max(a,.05)),60.)*vis(nl,nv,rough)*nl*L0*dl*PI*.9;}
#ifdef SUN
 {float nl=dot(N,uSunD);float sh=(nl>0.&&dot(Ng,uSunD)>-.05)?shadow(vP,Ng):0.;vec3 H=normalize(uSunD+V);nl=max(nl,0.);float nh=max(dot(N,H),0.),a=max(rough*rough,.02);vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(H,V),0.,1.),5.);dif+=alb*(1.-metal)*uSunC*nl*sh/PI;sp+=F*min(ggx(nh,a),120.)*vis(nl,nv,rough)*nl*sh*uSunC;
 #ifdef TRANS
 dif+=alb*uSunC*max(-dot(Ng,uSunD),0.)*.30*shadow(vP,-Ng);
 #endif
 }
#endif
 // reflections: planar for the ground plane, captured cube elsewhere
 vec3 Fr=envF(f0,rough,nv);float so=clamp(lum(L0)*uAmb,.10,1.);
#if defined(K_GROUND)||defined(DECALWET)
 vec4 pr=planar(N.xz*vec2(.055,.075)*(1.-.35*rough)+roff,rough);vec3 er=textureLod(tEnv,R,rough*7.).rgb*uEnvK*so;vec3 refl=mix(er,pr.rgb,uRefOn*(1.-smoothstep(.55,.95,rough)));
#else
 vec3 rr=R;rr=normalize(rr+(vP-uProbe)*.028);vec3 refl=textureLod(tEnv,rr,rough*7.).rgb*uEnvK*so;
#endif
 vec3 col=dif+sp+refl*Fr;
#ifdef K_SNOW
 {vec3 g=floor(vP*vec3(150.,150.,150.));vec3 r=h33(g);vec3 mN=normalize(N+(r-.5)*1.5);float s=pow(max(dot(mN,normalize(V+dn)),0.),240.)*step(.86,r.x);col+=s*L0*9.*smoothstep(16.,1.5,nd)*sl;
 #ifdef SUN
 s=pow(max(dot(mN,normalize(V+uSunD)),0.),260.)*step(.8,r.y);col+=s*uSunC*4.*smoothstep(18.,1.5,nd)*sl;
 #endif
 }
#endif
#ifdef K_GLASS
 float lit=vCol.a;vec3 c0=vec3(0);if(lit>.02){vec3 vd=-V;vec3 T=normalize(cross(vec3(0,1,0),Ng));vec3 q=vec3(vUv,0.);vec3 dv=vec3(dot(vd,T),vd.y,dot(vd,-Ng));float D=1.6;vec3 rs=vec3(1.6,2.6,D);vec3 p0=vec3(q.x-.4,q.y+.6,0.);vec3 iv=1./dv;vec3 k=(max(sign(dv),0.)*rs-p0)*iv;float t=min(min(k.x,k.y),k.z);vec3 hp=p0+dv*t;float sd=h11(floor(vCol.a*977.+.37)+floor(vCol.r*31.+.5));float wl=t==k.z?1.:t==k.y?(dv.y>0.?1.15:.35):.72;vec3 wc=vCol.rgb*mix(vec3(1.),vec3(.75,.9,1.1),step(.8,sd));c0=wc*wl*(.55+.6*smoothstep(0.,2.4,hp.y));c0*=1.-.55*smoothstep(.45,.4,length(hp.xy-vec2(.5+.7*sd,.6))*step(k.z,min(k.x,k.y)+.001));float cur=smoothstep(.16,.13,min(vUv.x,.92-vUv.x)+.02*sin(vUv.y*5.))*step(.3,sd);c0=mix(c0,wc*(.30+.18*sin(vUv.x*150.)),cur*.8);c0*=lit*1.35;}
 col=refl*mix(.05,1.,pow(max(1.-nv,0.),4.)+.05)*1.6+sp*.6+c0;
#endif
 o=vec4(max(col,0.)+alb*uEmis
#ifdef K_SIGN
 +alb*max(0.,vCol.a-1.)
#endif
 ,1.);
}`;

// Offline sky renderer: single-scattering atmosphere + ray-marched cloud deck + cirrus. Output: float RGB equirect, elevation -4..90 deg.
// gcc -O3 -march=native -ffast-math -fopenmp sky.c -o sky -lm ; ./sky out.f32 sunAz sunEl coverage seed
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define W 4096
#define HH 1024
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V r={x,y,z};return r;}
static inline V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V ml(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static inline V mm(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline float cl(float x){return x<0?0:x>1?1:x;} static inline float ss(float a,float b,float x){float t=cl((x-a)/(b-a));return t*t*(3-2*t);}
static inline V mx(V a,V b,float t){return ad(ml(a,1-t),ml(b,t));}
static inline unsigned hs(unsigned x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
static int SEED=1;
static inline float gr(int x,int y,int z,float a,float b,float c){unsigned h=hs((unsigned)x*73856093u^(unsigned)y*19349663u^(unsigned)z*83492791u^(unsigned)SEED*2654435761u)&15;float u=h<8?a:b,w=h<4?b:(h==12||h==14?a:c);return((h&1)?-u:u)+((h&2)?-w:w);}
static float n3(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z,u=a*a*a*(a*(a*6-15)+10),w=b*b*b*(b*(b*6-15)+10),q=c*c*c*(c*(c*6-15)+10);
#define L(a,b,t) ((a)+((b)-(a))*(t))
 return L(L(L(gr(x,y,z,a,b,c),gr(x+1,y,z,a-1,b,c),u),L(gr(x,y+1,z,a,b-1,c),gr(x+1,y+1,z,a-1,b-1,c),u),w),L(L(gr(x,y,z+1,a,b,c-1),gr(x+1,y,z+1,a-1,b,c-1),u),L(gr(x,y+1,z+1,a,b-1,c-1),gr(x+1,y+1,z+1,a-1,b-1,c-1),u),w),q);}
static float fb(V p,int o){float a=.5f,s=0;for(int i=0;i<o;i++){s+=a*n3(p);p=v(p.x*2.03f+17,p.y*2.03f+5,p.z*2.03f+11);a*=.5f;}return s;}
static const float RE=6371e3f,RA=6451e3f; static const V BR={5.8e-6f,13.5e-6f,33.1e-6f}; static const float BM=6e-6f; static const V BO={.65e-6f,1.88e-6f,.085e-6f};
static float hitS(V o,V d,float r){float b=dt(o,d),c=dt(o,o)-r*r,q=b*b-c;if(q<0)return -1;return -b+sqrtf(q);}
static V trans(V o,V d){float t=hitS(o,d,RA);int n=24;float ds=t/n;float r=0,m=0,z=0;for(int i=0;i<n;i++){V p=ad(o,ml(d,(i+.5f)*ds));float h=sqrtf(dt(p,p))-RE;if(h<-50)return v(0,0,0);r+=expf(-h/8000)*ds;m+=expf(-h/1200)*ds;z+=fmaxf(0,1-fabsf(h-25000)/15000)*ds;}
 return v(expf(-(BR.x*r+BM*1.1f*m+BO.x*z)),expf(-(BR.y*r+BM*1.1f*m+BO.y*z)),expf(-(BR.z*r+BM*1.1f*m+BO.z*z)));}
static V atm(V o,V d,V s,float tmax,V*T){float t=hitS(o,d,RA);float g=hitS(o,d,RE);(void)g;if(t>tmax)t=tmax;int n=40;V L=v(0,0,0);float r=0,m=0,z=0;float mu=dt(d,s);float pr=.0597f*(1+mu*mu),gg=.80f,pm=.1194f*(1-gg*gg)*(1+mu*mu)/((2+gg*gg)*powf(1+gg*gg-2*gg*mu,1.5f));float prev=0;
 for(int i=0;i<n;i++){float f=(i+1.f)/n;f=f*f;float x=f*t,ds=x-prev;V p=ad(o,ml(d,prev+ds*.5f));prev=x;float h=fmaxf(0,sqrtf(dt(p,p))-RE);float a=expf(-h/8000)*ds,b=expf(-h/1200)*ds;r+=a;m+=b;z+=fmaxf(0,1-fabsf(h-25000)/15000)*ds;V sT=trans(p,s);V vt=v(expf(-(BR.x*r+BM*1.1f*m+BO.x*z)),expf(-(BR.y*r+BM*1.1f*m+BO.y*z)),expf(-(BR.z*r+BM*1.1f*m+BO.z*z)));
  V sc=v(BR.x*a*pr+BM*b*pm,BR.y*a*pr+BM*b*pm,BR.z*a*pr+BM*b*pm);L=ad(L,mm(mm(sc,sT),vt));
  // cheap multiple scattering fill
  L=ad(L,mm(v(BR.x*a*.018f,BR.y*a*.021f,BR.z*a*.026f),mm(vt,v(1,1,1))));}
 *T=v(expf(-(BR.x*r+BM*1.1f*m)),expf(-(BR.y*r+BM*1.1f*m)),expf(-(BR.z*r+BM*1.1f*m)));return L;}
static float COV=.42f; static const float B0=1500,B1=3400;
static float dens(V p,int hi){float h=(sqrtf(dt(p,p))-RE-B0)/(B1-B0);if(h<0||h>1)return 0;V q=ml(p,1/2600.f);q.y=(sqrtf(dt(p,p))-RE)/2600.f;float base=fb(v(q.x*.55f,q.y*.8f,q.z*.55f),4)*1.25f+.30f*n3(v(q.x*.16f+9,3,q.z*.16f));float prof=ss(0,.10f,h)*ss(1,.30f,h);float d=base+COV-.38f-(1-prof)*.55f;if(d<=0)return 0;if(hi){float e=fb(v(q.x*4.3f,q.y*4.3f,q.z*4.3f),5);d-=.62f*(.5f-e)*cl(1-d*1.3f)*.75f;}return d<=0?0:fminf(d*1.6f,1);}
int main(int c,char**a){float az=atof(a[2])*.0174533f,el=atof(a[3])*.0174533f;COV=atof(a[4]);SEED=atoi(a[5]);V s=v(sinf(az)*cosf(el),sinf(el),-cosf(az)*cosf(el));V o=v(0,RE+60,0);float*O=malloc(sizeof(float)*W*HH*3);const float SUN=22;
 #pragma omp parallel for schedule(dynamic,4)
 for(int j=0;j<HH;j++)for(int i=0;i<W;i++){float e=(-4+94*(j+.5f)/HH)*.0174533f,t=(i+.5f)/W*6.2831853f;V d=v(sinf(t)*cosf(e),sinf(e),-cosf(t)*cosf(e));V dd=d;if(dd.y<.002f){dd.y=.002f;}
  V T;V L=ml(atm(o,dd,s,1e9f,&T),SUN);float mu=dt(d,s);
  if(d.y>.0f){
   // cirrus sheet
   {float tc=hitS(o,d,RE+9000);V p=ad(o,ml(d,tc));V q=ml(p,1/14000.f);float w1=fb(v(q.x*.8f,1,q.z*.8f),4);float ci=fb(v(q.x*1.2f+w1*1.6f,2,q.z*4.6f+w1*1.1f),6);float cd=ss(.02f,.42f,ci+.22f*w1)*.50f;V sT=trans(p,s);float g=.6f,ph=.08f+.25f*(1-g*g)/powf(1+g*g-2*g*mu,1.5f)*.28f;V cc=ad(ml(mm(sT,v(1,1,1)),SUN*ph*1.4f),v(.05f,.07f,.12f));V tt;V ap=ml(atm(o,d,s,tc,&tt),SUN);cc=ad(mm(cc,tt),ap);float fade=ss(0,.12f,d.y);L=mx(L,cc,cd*fade);}
   float t0=hitS(o,d,RE+B0),t1=hitS(o,d,RE+B1);if(t0<90000){int n=110;float ds=(t1-t0)/n;if(ds>420)ds=420;float jit=(hs(i*7919u+j*104729u)&1023)/1023.f;float Tr=1;V C=v(0,0,0);float wd=0,ws=0;float g1=.82f,g2=-.18f;float ph=.72f*(1-g1*g1)/powf(1+g1*g1-2*g1*mu,1.5f)*.0796f+.28f*(1-g2*g2)/powf(1+g2*g2-2*g2*mu,1.5f)*.0796f;
    for(int k=0;k<n&&Tr>.01f;k++){float x=t0+(k+jit)*ds;V p=ad(o,ml(d,x));float D=dens(p,1);if(D<=0)continue;float od=0;float ls=90;V lp=p;for(int q=0;q<7;q++){lp=ad(lp,ml(s,ls));od+=dens(lp,q<3)*ls;ls*=1.7f;}
     float sg=.018f;float tau=od*sg;float hh=(sqrtf(dt(p,p))-RE-B0)/(B1-B0);V sT=trans(p,s);float ms=expf(-tau)*ph+.36f*expf(-tau*.24f)*.06f+.18f*expf(-tau*.07f)*.055f;float pow_=1-expf(-D*sg*260);V Ls=ml(sT,SUN*3.4f*ms*(.35f+.65f*pow_));V amb=ml(v(.105f,.125f,.20f),(.35f+.75f*hh)*1.25f);amb=ad(amb,ml(v(.16f,.075f,.045f),(1-hh)*.35f));Ls=ad(Ls,amb);float st=expf(-D*sg*ds);C=ad(C,ml(Ls,Tr*(1-st)));wd+=x*Tr*(1-st);ws+=Tr*(1-st);Tr*=st;}
    if(ws>.001f){float xd=wd/ws;V tt;V ap=ml(atm(o,d,s,xd,&tt),SUN);float al=1-Tr;C=ad(mm(C,tt),ml(ap,al));float far=ss(85000,30000,t0);L=mx(L,ad(ml(L,Tr),C),far);}}}
  O[(j*W+i)*3]=L.x;O[(j*W+i)*3+1]=L.y;O[(j*W+i)*3+2]=L.z;}
 V sT=trans(o,s);fprintf(stderr,"sun transmittance %.3f %.3f %.3f\n",sT.x,sT.y,sT.z);
 FILE*f=fopen(a[1],"wb");fwrite(O,4,W*HH*3,f);fclose(f);return 0;}

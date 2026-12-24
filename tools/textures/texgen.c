// Signal Lost: procedural PBR texture synthesis. Every material is generated, tileable, and original.
// build: gcc -O3 -march=native -ffast-math -fopenmp texgen.c -o texgen -lm ; run: ./texgen <outdir>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 1024
typedef struct {float x,y,z;} V3;
static float H[N*N], R_[N*N]; static V3 A[N*N];
static inline unsigned hs(unsigned x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return x;}
static inline float h2(int x,int y,int s){return (hs((unsigned)x*73856093u^(unsigned)y*19349663u^(unsigned)s*83492791u)&0xffffff)/16777215.f;}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static inline float cl(float x){return x<0?0:x>1?1:x;}
static inline float ss(float a,float b,float x){float t=cl((x-a)/(b-a));return t*t*(3-2*t);}
static inline int md(int a,int b){int r=a%b;return r<0?r+b:r;}
static inline V3 mix3(V3 a,V3 b,float t){V3 r={mixf(a.x,b.x,t),mixf(a.y,b.y,t),mixf(a.z,b.z,t)};return r;}
static inline V3 mul3(V3 a,float k){V3 r={a.x*k,a.y*k,a.z*k};return r;}
static inline V3 c3(float r,float g,float b){V3 v={r,g,b};return v;}
// periodic gradient noise, u in [0,1), p = cells across the tile
static float gn(float u,float v,int px,int py,int s){
  float x=u*px,y=v*py;int xi=floorf(x),yi=floorf(y);float fx=x-xi,fy=y-yi;
  float r[4];for(int k=0;k<4;k++){int ix=xi+(k&1),iy=yi+(k>>1);float a=6.2831853f*h2(md(ix,px),md(iy,py),s);r[k]=cosf(a)*(fx-(k&1))+sinf(a)*(fy-(k>>1));}
  float sx=fx*fx*fx*(fx*(fx*6-15)+10),sy=fy*fy*fy*(fy*(fy*6-15)+10);
  return mixf(mixf(r[0],r[1],sx),mixf(r[2],r[3],sx),sy)*1.5f;}
static float fbm(float u,float v,int px,int py,int o,int s){float a=.5f,t=0;for(int i=0;i<o;i++){t+=a*gn(u,v,px,py,s+i*17);px*=2;py*=2;a*=.5f;}return t;}
static float ridg(float u,float v,int px,int py,int o,int s){float a=.5f,t=0;for(int i=0;i<o;i++){t+=a*(1-fabsf(gn(u,v,px,py,s+i*17))*1.6f);px*=2;py*=2;a*=.5f;}return t;}
static void wor(float u,float v,int px,int py,int s,float*F1,float*F2,int*id){
  float x=u*px,y=v*py;int xi=floorf(x),yi=floorf(y);float a=9,b=9;*id=0;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){int cx=xi+i,cy=yi+j;int wx=md(cx,px),wy=md(cy,py);
    float dx=cx+.15f+.7f*h2(wx,wy,s)-x,dy=cy+.15f+.7f*h2(wx,wy,s+1)-y;float d=sqrtf(dx*dx+dy*dy);
    if(d<a){b=a;a=d;*id=wx*131+wy*7;}else if(d<b)b=d;}
  *F1=a;*F2=b;}
// irregular coursed masonry: returns signed inner distance (metres-ish in tile units), block id
static float course(float u,float v,int rows,float rj,int bmin,int bmax,float en,int s,int*id,float*lx,float*ly){
  u+=en*fbm(u,v,6,6,4,s+90);v+=en*fbm(u,v,6,6,4,s+91);u-=floorf(u);v-=floorf(v);
  float y=v*rows;int r=floorf(y);float ed0,ed1;
  for(;;){ed0=r+(rj?rj*(h2(md(r,rows),3,s)-.5f):0);ed1=r+1+(rj?rj*(h2(md(r+1,rows),3,s)-.5f):0);if(y<ed0){r--;continue;}if(y>=ed1){r++;continue;}break;}
  int rr=md(r,rows);int nb=bmin+(int)(h2(rr,5,s)*(bmax-bmin+.99f));float off=h2(rr,6,s);
  float x=(u+off)*nb;int b=floorf(x);float e0,e1;
  for(;;){e0=b+.55f*(h2(md(b,nb)+rr*50,7,s)-.5f);e1=b+1+.55f*(h2(md(b+1,nb)+rr*50,7,s)-.5f);if(x<e0){b--;continue;}if(x>=e1){b++;continue;}break;}
  *id=rr*50+md(b,nb)+1;
  float hx=(e1-e0)/nb*.5f,hy=(ed1-ed0)/rows*.5f;float px=(x-(e0+e1)*.5f)/nb,py=(y-(ed0+ed1)*.5f)/rows;*lx=px/hx;*ly=py/hy;
  float rad=.012f;float qx=fabsf(px)-hx+rad,qy=fabsf(py)-hy+rad;float mx=qx>0?qx:0,my=qy>0?qy:0;
  return -(sqrtf(mx*mx+my*my)+fminf(fmaxf(qx,qy),0)-rad);}
#define EACH(...) _Pragma("omp parallel for schedule(dynamic,16)") for(int j=0;j<N;j++)for(int i=0;i<N;i++){float u=(i+.5f)/N,v=(j+.5f)/N;int k=j*N+i;__VA_ARGS__}
static void out(const char*dir,const char*name,float ns){
  static unsigned char b[N*N*6];
  #pragma omp parallel for
  for(int j=0;j<N;j++)for(int i=0;i<N;i++){int k=j*N+i;float c[3]={A[k].x,A[k].y,A[k].z};
    // cavity AO from blurred height
    float av=0;for(int q=0;q<12;q++){float a=q*.5236f;int r=(q&1)?14:5;av+=H[md(j+(int)(sinf(a)*r),N)*N+md(i+(int)(cosf(a)*r),N)];}av/=12;
    float ao=1-cl((av-H[k])*ns*.05f)*.6f;
    for(int q=0;q<3;q++){float x=cl(c[q]*ao);b[k*6+q]=(unsigned char)(powf(x,1/2.2f)*255+.5f);}
    float dx=(H[j*N+md(i+1,N)]-H[j*N+md(i-1,N)])*ns*.5f,dy=(H[md(j+1,N)*N+i]-H[md(j-1,N)*N+i])*ns*.5f;
    float l=1/sqrtf(dx*dx+dy*dy+1);b[k*6+3]=(unsigned char)((-dx*l*.5f+.5f)*255+.5f);b[k*6+4]=(unsigned char)((dy*l*.5f+.5f)*255+.5f);b[k*6+5]=(unsigned char)(cl(R_[k])*255+.5f);}
  char p[512];snprintf(p,512,"%s/%s.raw",dir,name);FILE*f=fopen(p,"wb");fwrite(b,1,sizeof b,f);fclose(f);
  double s[3]={0};for(int k=0;k<N*N;k++){s[0]+=A[k].x;s[1]+=A[k].y;s[2]+=A[k].z;}printf("\"%s\":[%.3f,%.3f,%.3f],\n",name,s[0]/N/N,s[1]/N/N,s[2]/N/N);}
int main(int c,char**v_){const char*d=v_[1];
 // ---- polished limestone paving (3 m tile)
 EACH({int id;float lx,ly;float e=course(u,v,7,.25f,4,7,.010f,11,&id,&lx,&ly);float t1=h2(id,1,1),t2=h2(id,2,1),t3=h2(id,3,1);
  float n=fbm(u,v,8,8,6,3),f=fbm(u,v,64,64,4,9),pit=ss(.36f,.6f,fbm(u,v,90,90,3,21));float dome=ss(0,.017f,e);
  float crack=ss(.035f,.0f,fabsf(fbm(u,v,5,5,5,71)))*ss(.72f,.8f,t3);
  H[k]=dome*.55f+dome*(lx*(t1-.5f)+ly*(t2-.5f))*.10f+n*.09f*dome+f*.03f-pit*.05f*dome-crack*.08f+(1-dome)*fbm(u,v,80,80,3,5)*.12f;
  V3 a=mix3(c3(.50f,.455f,.385f),c3(.66f,.625f,.555f),t1);a=mix3(a,c3(.47f,.40f,.33f),ss(.65f,1,t2)*.7f);a=mul3(a,1+.35f*n+.22f*f);a=mul3(a,1-.35f*pit-.5f*crack);
  a=mix3(c3(.13f,.115f,.095f),a,ss(.001f,.009f,e));A[k]=mix3(a,c3(.23f,.235f,.17f),ss(.2f,.5f,fbm(u,v,5,5,4,44))*.25f*(1-ss(0,.05f,e)));
  R_[k]=mixf(.92f,.42f+.22f*t3+.35f*cl(n+.2f)+.2f*pit,dome);}) out(d,"limestone",26);
 // ---- Mediterranean lime plaster (4 m tile), tintable
 EACH({float n=fbm(u,v,3,3,7,1),f=fbm(u,v,40,40,5,2),tr=fbm(u,v,9,26,5,8);float w=ss(.12f,.34f,fbm(u,v,4,5,6,31)+.25f*f);
  float cr=ss(.012f,0,fabsf(fbm(u,v,4,4,6,55)))*ss(.0f,.2f,fbm(u,v,3,3,3,56));float pe=ss(.33f,.36f,fbm(u,v,4,4,7,77)+.12f*f);
  H[k]=n*.25f+f*.11f+tr*.10f-cr*.12f-pe*.28f+pe*fbm(u,v,60,60,4,12)*.22f;
  V3 a=c3(.80f,.79f,.77f);a=mul3(a,1+.20f*n+.10f*f+.10f*tr);a=mix3(a,c3(.62f,.60f,.56f),w*.55f);a=mul3(a,1-.5f*cr);a=mix3(a,mul3(c3(.60f,.52f,.43f),1+.6f*fbm(u,v,50,50,4,5)),pe*.85f);A[k]=a;
  R_[k]=.82f+.12f*n+.08f*f;}) out(d,"plaster",22);
 // ---- rubble / ashlar limestone wall (3 m)
 EACH({int id;float lx,ly;float e=course(u,v,9,.55f,4,8,.022f,23,&id,&lx,&ly);float t1=h2(id,1,2),t2=h2(id,2,2),t3=h2(id,3,2);
  float n=fbm(u,v,14,14,6,3),f=fbm(u,v,70,70,4,9),r=ridg(u,v,10,14,5,14);float dome=ss(0,.026f,e);
  H[k]=dome*(.55f+.3f*t3)+n*.34f*dome+f*.07f+r*.14f*dome+(1-dome)*fbm(u,v,60,60,4,5)*.12f;
  V3 a=mix3(c3(.42f,.375f,.31f),c3(.63f,.585f,.50f),t1);a=mix3(a,c3(.48f,.36f,.25f),ss(.7f,1,t2)*.6f);a=mul3(a,1+.55f*n+.28f*f);
  a=mix3(c3(.40f,.37f,.315f),a,ss(.0f,.014f,e));a=mix3(a,c3(.22f,.21f,.17f),ss(.15f,.45f,fbm(u,v,6,6,5,48))*.45f);A[k]=a;R_[k]=.86f+.1f*n;}) out(d,"stonewall",30);
 // ---- terracotta barrel tiles (2 m: 8 across, 5 rows)
 EACH({float x=u*16;int xi=floorf(x);float fx=x-xi-.5f;int cover=(xi&1);float rowv=v*6+(cover?.5f:0);int ry=floorf(rowv);float fy=rowv-ry;int id=md(xi,16)*20+md(ry,6);
  float jx=(h2(id,4,4)-.5f)*.12f;float q=1-4*(fx+jx)*(fx+jx);q=q<0?0:sqrtf(q);float hh=cover?.55f+.5f*q:.42f-.38f*q;hh+=(1-fy)*.17f+(h2(id,5,4)-.5f)*.06f;
  float n=fbm(u,v,20,20,5,3),f=fbm(u,v,90,90,3,9);float lip=ss(.05f,.0f,fy);H[k]=hh+n*.06f+f*.03f-lip*.12f;float t=h2(id,1,4),t2=h2(id,2,4);
  V3 a=mix3(c3(.42f,.17f,.085f),c3(.60f,.31f,.18f),t);a=mix3(a,c3(.50f,.40f,.29f),ss(.7f,1,t2)*.8f);a=mul3(a,1+.5f*n+.25f*f);a=mul3(a,cover?1:.62f);a=mul3(a,1-.6f*lip);
  a=mix3(a,c3(.30f,.29f,.20f),ss(.1f,.4f,fbm(u,v,7,7,5,40))*.5f);A[k]=a;R_[k]=.88f;}) out(d,"rooftile",38);
 // ---- painted wood planks (1.6 m, 8 planks vertical), tintable
 EACH({float x=u*8;int p=floorf(x);float fx=x-p;float g=fbm(u*1.0f,v,60,3,5,10+p),kn=fbm(u,v,8,4,4,5+p*3);float gr=sinf((fx*7+kn*5)*6.28f)*.5f+.5f;float gap=ss(.0f,.035f,fx)*ss(1,.965f,fx);
  float chip=ss(.22f,.27f,fbm(u,v,14,7,6,33)+.25f*g);H[k]=gap*.5f+gr*.05f+g*.10f-chip*.07f;
  V3 a=mul3(c3(.78f,.78f,.78f),.92f+.16f*g+.06f*(h2(p,1,8)-.5f)*4);V3 w=mix3(c3(.23f,.17f,.115f),c3(.38f,.30f,.21f),gr);a=mix3(a,w,chip*.9f);a=mul3(a,.25f+.75f*gap);A[k]=a;R_[k]=mixf(.55f,.9f,chip)+.15f*g;}) out(d,"wood",24);
 // ---- asphalt (3 m)
 EACH({float a1,a2,b1,b2;int i1,i2;wor(u,v,110,110,3,&a1,&a2,&i1);wor(u,v,50,50,5,&b1,&b2,&i2);float ag=1-ss(.0f,.62f,a1),ab=(1-ss(0,.45f,b1))*(h2(i2,1,1)>.55f);
  float n=fbm(u,v,4,4,6,3),cr=ss(.018f,.0f,fabsf(fbm(u,v,3,3,6,60)))*ss(.05f,.2f,fbm(u,v,2,2,3,61));float patch=ss(.23f,.24f,fbm(u,v,2,3,3,81));
  H[k]=ag*.22f+ab*.25f+n*.3f-cr*.35f+patch*.10f;float t=h2(i1,2,1);V3 a=mul3(c3(.105f,.105f,.11f),.75f+.8f*t*ag+.5f*ab);a=mul3(a,1+.5f*n);a=mul3(a,1-.35f*patch);a=mul3(a,1-.7f*cr);A[k]=a;R_[k]=.80f-.16f*ag+.15f*n-.1f*patch;}) out(d,"asphalt",20);
 // ---- stained concrete / render (4 m), tintable
 EACH({float n=fbm(u,v,3,3,7,1),f=fbm(u,v,60,60,4,2),st=fbm(u,v,22,2,5,8);float p1,p2;int id;wor(u,v,46,46,7,&p1,&p2,&id);float hole=(1-ss(.05f,.14f,p1))*(h2(id,3,3)>.72f);
  float form=ss(.004f,.0f,fabsf(v-.5f))+ss(.004f,0,fmin(v,1-v));H[k]=n*.2f+f*.10f-hole*.35f-form*.12f;V3 a=c3(.60f,.59f,.57f);a=mul3(a,1+.28f*n+.14f*f);a=mix3(a,c3(.25f,.24f,.22f),ss(.02f,.45f,st+.4f*n)*.60f);a=mix3(a,c3(.35f,.22f,.13f),ss(.25f,.5f,fbm(u,v,16,2,4,70))*.4f);a=mul3(a,1-.5f*hole-.25f*form);A[k]=a;R_[k]=.80f+.12f*n;}) out(d,"concrete",20);
 // ---- small ceramic facade tile (2.4 m: 48x48), tintable
 EACH({float x=u*40,y=v*80;int xi=floorf(x),yi=floorf(y);float fx=x-xi,fy=y-yi;int id=md(xi,40)*100+md(yi,80);float g=ss(0,.06f,fx)*ss(1,.94f,fx)*ss(0,.11f,fy)*ss(1,.89f,fy);float t=h2(id,1,6),miss=h2(id,2,6)>.992f;
  float n=fbm(u,v,4,4,6,1),st=fbm(u,v,26,2,5,8);H[k]=g*.4f*(1-miss)+(t-.5f)*.08f*g+n*.05f;V3 a=mul3(c3(.74f,.73f,.70f),.86f+.26f*t);a=mix3(c3(.24f,.23f,.21f),a,g);if(miss)a=c3(.30f,.27f,.24f);a=mix3(a,c3(.20f,.18f,.15f),ss(.0f,.5f,st+.5f*n)*.62f);A[k]=a;R_[k]=mixf(.9f,.26f+.2f*t,g*(1-miss))+.25f*cl(st);}) out(d,"facadetile",14);
 // ---- painted / worn metal (2 m), tintable
 EACH({float n=fbm(u,v,4,4,6,1),f=fbm(u,v,80,80,3,2),sc=ss(.02f,0,fabsf(gn(u,v,3,60,5)))*ss(.2f,.5f,fbm(u,v,6,6,3,9));float ru=ss(.24f,.36f,fbm(u,v,6,6,7,33));H[k]=n*.05f+f*.03f-ru*.10f+ru*f*.2f-sc*.03f;
  V3 a=mul3(c3(.72f,.72f,.72f),1+.10f*n+.05f*f);a=mix3(a,mix3(c3(.16f,.07f,.035f),c3(.38f,.17f,.07f),cl(.5f+f*1.5f)),ru*.9f);a=mix3(a,c3(.55f,.55f,.55f),sc*.5f);A[k]=a;R_[k]=mixf(.38f+.15f*n,.9f,ru);}) out(d,"metal",18);
 // ---- wind-packed snow (6 m)
 EACH({float w=fbm(u+.03f*fbm(u,v,4,4,3,5),v,7,16,5,1),n=fbm(u,v,5,5,6,3),f=fbm(u,v,120,120,3,2);float dr=ridg(u+.05f*n,v,4,9,4,12);H[k]=w*.42f+n*.35f+f*.05f+dr*.22f;
  V3 a=mix3(c3(.74f,.79f,.86f),c3(.90f,.92f,.95f),cl(.55f+w+.5f*n));a=mul3(a,1+.05f*f);A[k]=a;R_[k]=.62f+.2f*f+.12f*n;}) out(d,"snow",30);
 // ---- layered rock (12 m)
 EACH({float wv=v+.05f*fbm(u,v,3,3,5,9);float l=fbm(u*1.f,wv,2,26,5,1),n=fbm(u,v,6,6,7,3),r=ridg(u,v,8,5,6,14);H[k]=l*.55f+n*.35f+r*.55f;V3 a=mix3(c3(.10f,.095f,.10f),c3(.27f,.245f,.225f),cl(.5f+l*1.4f+.4f*n));a=mul3(a,.55f+.6f*r);A[k]=a;R_[k]=.9f;}) out(d,"rock",44);
 // ---- HQ floor: dark honed composite with inlaid seams (3 m)
 EACH({float n=fbm(u,v,5,5,6,3),f=fbm(u,v,90,90,3,2);float a1,a2;int id;wor(u,v,75,75,4,&a1,&a2,&id);float chip=(1-ss(.12f,.34f,a1))*(h2(id,2,2)>.6f);float x=u*2,y=v*2;float fx=fabsf(x-floorf(x)-.5f),fy=fabsf(y-floorf(y)-.5f);float seam=ss(.496f,.4995f,fmaxf(fx,fy));
  H[k]=-seam*.25f+f*.01f;V3 a=mul3(c3(.055f,.06f,.07f),1+.5f*n);a=mix3(a,mul3(c3(.22f,.23f,.26f),.4f+.8f*h2(id,3,3)),chip*.55f);a=mul3(a,1-.7f*seam);A[k]=a;R_[k]=.16f+.13f*cl(n+.35f)+.05f*chip+.5f*seam;}) out(d,"hqfloor",16);
 // ---- woven fabric / canvas (0.8 m), tintable
 EACH({float x=u*128,y=v*128;float a=sinf(x*3.14159f)*.5f+.5f,b=sinf(y*3.14159f)*.5f+.5f;int c1=((int)floorf(x)+(int)floorf(y))&1;float n=fbm(u,v,4,4,5,3);H[k]=(c1?a:b)*.2f+n*.3f;A[k]=mul3(c3(.75f,.75f,.75f),.8f+.25f*(c1?a:b)+.25f*n);R_[k]=.92f;}) out(d,"fabric",12);
 // ---- painted siding, sound paint with slight wear (2 m, 12 boards vertical), tintable
 EACH({float x=u*12;int p=floorf(x);float fx=x-p;float g=fbm(u,v,72,3,5,10+p);float gap=ss(.0f,.05f,fx)*ss(1,.95f,fx);float chip=ss(.36f,.42f,fbm(u,v,24,5,6,33)+.25f*g);float st=fbm(u,v,30,2,4,71);H[k]=gap*.6f+g*.12f-chip*.06f;V3 a=mul3(c3(.80f,.80f,.80f),.90f+.18f*g+.05f*(h2(p,1,8)-.5f)*4+.12f*st);a=mix3(a,mul3(c3(.34f,.28f,.21f),.8f+.6f*g),chip*.8f);a=mul3(a,.22f+.78f*gap);A[k]=a;R_[k]=.62f+.15f*g+.2f*chip;}) out(d,"siding",20);
 // ---- powder-coated alloy, clean, faint wipe marks (2 m), tintable
 EACH({float n=fbm(u,v,3,3,6,1),f=fbm(u,v,120,120,3,2),w=fbm(u+.1f*n,v,5,30,4,7);H[k]=f*.05f+n*.03f;A[k]=mul3(c3(.72f,.72f,.73f),1+.08f*n+.05f*f);R_[k]=.46f+.10f*w+.08f*n+.05f*f;}) out(d,"alloy",10);
 return 0;}

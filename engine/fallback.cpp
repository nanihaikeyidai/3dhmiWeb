// Portable software backend for browsers that do not expose WebGL2.
typedef unsigned int u32;
typedef unsigned char byte;
struct vec3 {
 float x,y,z;
 vec3()=default;
 vec3(float X,float Y,float Z):x(X),y(Y),z(Z){}
 vec3 operator+(vec3 o)const{return vec3(x+o.x,y+o.y,z+o.z);}
 vec3 operator-(vec3 o)const{return vec3(x-o.x,y-o.y,z-o.z);}
 vec3 operator*(float s)const{return vec3(x*s,y*s,z*s);}
};
float dot(vec3 a,vec3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
float min(float a,float b){return __builtin_fminf(a,b);}
float max(float a,float b){return __builtin_fmaxf(a,b);}
float abs(float x){return __builtin_fabsf(x);}
vec3 norm(vec3 a){return a*(1.f/__builtin_sqrtf(dot(a,a)+1e-14f));}
float floor(float x){return __builtin_floorf(x);}
#include "light.glsl"
extern "C" void *memset(void* dest,int c,unsigned n){volatile byte *p=(byte*)dest;for(unsigned i=0;i<n;i++)p[i]=c;return dest;}
extern "C" void *memcpy(void* dest,const void* src,unsigned n){volatile byte *p=(byte*)dest;const byte *q=(const byte*)src;for(unsigned i=0;i<n;i++)p[i]=q[i];return dest;}
struct Vertex {vec3 p,n; float x,y,z;};
struct Material {vec3 base;int kind;float gloss,sun,room,lightOn,mirror,bend;};
vec3 transform(float *m,vec3 p){return vec3(m[0],m[1],m[2])*p.x+vec3(m[4],m[5],m[6])*p.y+vec3(m[8],m[9],m[10])*p.z;}
extern "C" {
extern char __heap_base;
u32 start(){return (u32)&__heap_base;}
u32 stride(){return sizeof(Vertex);}
void clear(float *buf,int count){for(int i=0;i<count;i++)buf[i]=0;}
void draw(int W,int H,float *depth,u32 *rgba,Vertex *out,float *m,float *proj,vec3 *pos,vec3 *normal,u32 *idx,int count,int icount,Material *mat,vec3 *camera,int fast,u32 *atlas){
 for(int i=0;i<count;i++){
 Vertex &o=out[i];vec3 p=pos[i];o.p=transform(m,p)+vec3(m[12],m[13],m[14]);
 o.n=transform(m,normal[i]);
 float arc=min(o.p.x+3.f,0.f);o.p.z+=mat->bend*arc*arc;o.n.x-=o.n.z*2.f*mat->bend*arc;
 vec3 clip=transform(proj,o.p)+vec3(proj[12],proj[13],proj[14]);
 float w=proj[3]*o.p.x+proj[7]*o.p.y+proj[11]*o.p.z+proj[15];
 o.z=w>0.014f?1/w:-1.f;
 o.x=(1+clip.x*o.z)*W*.5f-.5f;o.y=(1-clip.y*o.z)*H*.5f-.5f;
 if(fast)o.n=shade(o.p,norm(o.n),norm(*camera-o.p),mat->base,mat->kind,mat->gloss,mat->sun,mat->room,mat->lightOn,mat->mirror,0.f);
 }
 for(int i=0;i<icount;i+=3){
 Vertex &a=out[idx[i]],&b=out[idx[i+1]],&c=out[idx[i+2]];
 if(min(a.z,min(b.z,c.z))<0)continue;
 int x0=max(0,__builtin_ceilf(min(a.x,min(b.x,c.x)))),x1=min(W-1,__builtin_floorf(max(a.x,max(b.x,c.x)))),y0=max(0,__builtin_ceilf(min(a.y,min(b.y,c.y)))),y1=min(H-1,__builtin_floorf(max(a.y,max(b.y,c.y))));
 if(x1<x0||y1<y0)continue;
 float bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y,D=bx*cy-by*cx;
 if(abs(D)<.000001f)continue;
 float ux=cy/D,uy=-cx/D,vx=-by/D,vy=bx/D;
 for(int y=y0;y<=y1;y++){
 float u=(x0-a.x)*ux+(y-a.y)*uy,v=(x0-a.x)*vx+(y-a.y)*vy;
 for(int x=x0,j=y*W+x;x<=x1;x++,j++,u+=ux,v+=vx){
 float q=1-u-v;if(u<-.00002f||v<-.00002f||q<-.00002f)continue;
 float z=a.z*q+b.z*u+c.z*v;if(z<=depth[j])continue;
 depth[j]=z;
 float A=q*a.z/z,B=u*b.z/z,C=v*c.z/z;vec3 color=a.n*A+b.n*B+c.n*C;
 if(mat->kind==8){
 vec3 screen=a.p*A+b.p*B+c.p*C;
 bool gauge=screen.z>.228f;
 float u=gauge?.5f-(screen.z-.432f)/.346f:.5f-screen.z/.434f;
 float v=gauge?904.f-(screen.y-.966f)*368.f/.106f:360.f-(screen.y-.895f)*720.f/.248f;
 rgba[j]=atlas[(int)max(0,min(v,1087))*1280+(int)(unit(u)*1279)];continue;
 }
 if(!fast){
 vec3 p=a.p*A+b.p*B+c.p*C;
 u32 seed=(j*747796405u+2891336453u);seed=(seed^(seed>>16))*2246822519u;
 color=shade(p,norm(color),norm(*camera-p),mat->base,mat->kind,mat->gloss,mat->sun,mat->room,mat->lightOn,mat->mirror,(seed>>24)/255.f-.5f);
 }
 if(mat->kind==2&&mat->mirror==0.f&&rgba[j]){
 u32 u=rgba[j];vec3 under(float(u&255),float((u>>8)&255),float((u>>16)&255));
 color=color*.82f+under*.18f;
 }
 rgba[j]=0xff000000u|(u32)max(0,color.x)|((u32)max(0,color.y)<<8)|((u32)max(0,color.z)<<16);
 }
 }
 }
 }
}
// A coverage resolve for software rendering. Preserve material texture on low
// contrast spans; use premultiplied colour at the silhouette. Reuse Z storage.
extern "C" void resolve(int w,int h,u32* src,u32* dst){
 for(int i=0;i<w*h;i++){
 u32 p=src[i];
 if(i<w||i>=w*h-w||i%w==0||i%w==w-1){dst[i]=p;continue;}
 u32 a=src[i-1],b=src[i+1],c=src[i-w],d=src[i+w];
 if((a&b&c&d&p)>>24){
 int l=(p>>8)&255;
 int dx=(int)((a>>8)&255)+(int)((b>>8)&255)-2*l;
 int dy=(int)((c>>8)&255)+(int)((d>>8)&255)-2*l;
 if(dx*dx+dy*dy<32*32){dst[i]=p;continue;}
 u32 x=((p&0xff00ff)*8+(a&0xff00ff)+(b&0xff00ff)+(c&0xff00ff)+(d&0xff00ff));
 u32 y=((p&0xff00)*8+(a&0xff00)+(b&0xff00)+(c&0xff00)+(d&0xff00));
 dst[i]=0xff000000u|((x&0xfff)/12)|(((x>>16)/12)<<16)|((y/12)&0xff00);
 }else{
 int mask=((a>>24)+(b>>24)+(c>>24)+(d>>24)+6*(p>>24))/255;
 if(!mask){dst[i]=0;continue;}
 int red=((p&255)*6+(a&255)+(b&255)+(c&255)+(d&255))/mask;
 int green=(((p>>8)&255)*6+((a>>8)&255)+((b>>8)&255)+((c>>8)&255)+((d>>8)&255))/mask;
 int blue=(((p>>16)&255)*6+((a>>16)&255)+((b>>16)&255)+((c>>16)&255)+((d>>16)&255))/mask;
 dst[i]=red|(green<<8)|(blue<<16)|((u32)(mask*255/10)<<24);
 }
 }
}

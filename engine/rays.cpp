#include "fallback.cpp"
// Object-space median BVH. Runs in a dedicated worker with an independent WASM heap.
struct Point{vec3 p,n;int mat;};
struct Tri{u32 a,b,c;};
struct Node{vec3 lo,hi;int left,count;};
struct Hit{int id;float t,u,v;};
struct Settings{vec3 eye,forward,right,up;float shine,sun,studio,on,inside;};
static Point *P;
static Tri *I;
static Node *tree;
static Material *M;
static int nodes;
static Settings *params;
static vec3 vmin(vec3 a,vec3 b){return vec3(min(a.x,b.x),min(a.y,b.y),min(a.z,b.z));}
static vec3 vmax(vec3 a,vec3 b){return vec3(max(a.x,b.x),max(a.y,b.y),max(a.z,b.z));}
static vec3 cross(vec3 a,vec3 b){return vec3(a.y*b.z-b.y*a.z,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static float center(Tri t,int axis){return (((float*)&P[t.a].p)[axis]+((float*)&P[t.b].p)[axis]+((float*)&P[t.c].p)[axis])*(1.f/3.f);}
static void split(int index,int a,int b,int depth){
 Node &n=tree[index];n.lo=vec3(100,100,100);n.hi=vec3(-100,-100,-100);
 for(int j=a;j<b;j++){
 Tri t=I[j];
 n.lo=vmin(n.lo,vmin(P[t.a].p,vmin(P[t.b].p,P[t.c].p)));
 n.hi=vmax(n.hi,vmax(P[t.a].p,vmax(P[t.b].p,P[t.c].p)));
 }
 n.left=a;n.count=b-a;if(b-a<9||depth>=34)return;
 vec3 e=n.hi-n.lo;
 int axis=e.x>=max(e.y,e.z)?0:e.y>e.z?1:2;
 float mid=(((float*)&n.lo)[axis]+((float*)&n.hi)[axis])*.5f;
 int m=a;
 for(int j=a;j<b;j++)if(center(I[j],axis)<mid){Tri t=I[j];I[j]=I[m];I[m++]=t;}
 if(m<=a||m>=b)m=(a+b)>>1;
 int child=nodes;nodes+=2;n.left=child;n.count=0;
 split(child,a,m,depth+1);split(child+1,m,b,depth+1);
}
static float nearT(const Node& n,vec3 o,vec3 inv){
 vec3 a=n.lo-o,b=n.hi-o;
 a=vec3(a.x*inv.x,a.y*inv.y,a.z*inv.z);b=vec3(b.x*inv.x,b.y*inv.y,b.z*inv.z);
 vec3 l=vmin(a,b),h=vmax(a,b);
 float t=max(0,max(l.x,max(l.y,l.z)));return t>min(h.x,min(h.y,h.z))?1e12f:t;
}
static Hit ray(vec3 o,vec3 d,float limit,bool any=false){
 vec3 inv=vec3(1.f/(d.x+1e-10f),1.f/(d.y+1e-10f),1.f/(d.z+1e-10f));
 Hit hit={-1,limit,0,0};int todo[52],size=0;
 if(nearT(tree[0],o,inv)>=limit)return hit;
 todo[size++]=0;
 while(size){
 Node &node=tree[todo[--size]];
 if(node.count==0){
 int c=node.left;
 float u=nearT(tree[c],o,inv),v=nearT(tree[c+1],o,inv);
 if(u>v){if(u<hit.t)todo[size++]=c;if(v<hit.t)todo[size++]=c+1;}
 else {if(v<hit.t)todo[size++]=c+1;if(u<hit.t)todo[size++]=c;}
 continue;
 }
 for(int j=node.left;j<node.left+node.count;j++){
 Tri t=I[j];vec3 A=P[t.a].p,e1=P[t.b].p-A,e2=P[t.c].p-A;
 vec3 q=cross(d,e2);float det=dot(e1,q);if(abs(det)<1e-10f)continue;
 vec3 v=o-A;float u=dot(v,q)/det;if(u<0||u>1)continue;
 vec3 r=cross(v,e1);float w=dot(r,d)/det;if(w<0||u+w>1)continue;
 float T=dot(r,e2)/det;if(T>0.0014f&&T<hit.t){hit={j,T,u,w};if(any)return hit;}
 }
 }
 return hit;
}
static vec3 normal(Hit h,vec3 d){
 Tri t=I[h.id];vec3 a=P[t.a].n*(1-h.u-h.v)+P[t.b].n*h.u+P[t.c].n*h.v;
 return norm(a)*(dot(a,d)>0?-1.f:1.f);
}
static Material material(Hit h){return M[P[I[h.id].a].mat];}
static u32 seed;
static float rnd(){seed=seed*1664525u+1013904223u;return (seed>>8)*(1.f/16777216.f);}
static vec3 sphere(){vec3 v;do{v=vec3(rnd()*2-1,rnd()*2-1,rnd()*2-1);}while(dot(v,v)>1);return norm(v);}
extern "C" {
void build(Point *p,Tri *tri,int count,Node *buf,Material *m,Settings *s){
 P=p;I=tri;tree=buf;nodes=1;M=m;params=s;split(0,0,count,0);
}
void trace(int w,int h,byte *out,int y0,int y1){
 Settings s=*params;
 for(int j=y0;j<y1;j++)for(int i=0;i<w;i++){
 int k=j*w+i;seed=17239u*k+812u;
 vec3 d=norm(s.forward+s.right*(2*(i+.5f)/w-1)+s.up*(1-2*(j+.5f)/h));
 Hit hit=ray(s.eye,d,90);
 vec3 ink(0,0,0);float alpha=0;
 out[4*w*h+k]=0;
 if(hit.id>=0){
 Material m=material(hit);out[4*w*h+k]=m.kind+1;
 vec3 n=normal(hit,d),p=s.eye+d*hit.t+n*.0025f;
 if(m.kind<=5){
 float ao=0;
 for(int q=0;q<3;q++){
 vec3 r=norm(n+sphere());
 Hit occ=ray(p,r,.37f);
 if(occ.id>=0)ao+=sq(1.f-occ.t/.37f);
 else if(r.y<0&&p.y<.19f)ao+=unit(1+p.y/(r.y*.32f))*.74f;
 }
 alpha=ao*.183f;
 vec3 key=norm(vec3(-.53f,.83f,.33f)+sphere()*.25f);
 if(dot(n,key)>0&&ray(p,key,3,true).id>=0)alpha+=s.inside>.5?.046f:.135f;
 if(m.kind>=1&&m.kind<=4){
 vec3 r=d-n*(2*dot(n,d));
 Hit ref=ray(p,r,6);
 if(ref.id>=0){
 Material b=material(ref);
 vec3 surface=p+r*ref.t;
 vec3 bounce=shade(surface,normal(ref,r),r*(-1),b.base,b.kind,s.shine,s.sun,s.studio,s.on,0,0);
 float reflect=(m.kind==1?.22f*s.shine:m.kind==4?.52f:.38f)+.38f*sq(1+dot(n,d));
 reflect=min(.88f,reflect);
 ink=bounce*(reflect*(1-alpha));alpha+=reflect*(1-alpha);
 }
 }
 }
 }else if(d.y<-.001f&&s.inside<.5f){
 vec3 ground=s.eye+d*(-s.eye.y/d.y);
 if(abs(ground.x)<3.64f&&abs(ground.z)<2.9f){
 int shadow=0;
 for(int n=0;n<3;n++)if(ray(ground,norm(vec3(-.37f,1,.22f)+sphere()*.49f),3,true).id>=0)shadow++;
 alpha=.132f*shadow;
 }
 }
 int addr=4*k;
 if(alpha>.001f){
 out[addr]=min(255,max(0,ink.x/alpha));out[addr+1]=min(255,max(0,ink.y/alpha));out[addr+2]=min(255,max(0,ink.z/alpha));out[addr+3]=unit(alpha)*255.f;
 }else out[addr+3]=0;
 }
}

// Filter premultiplied radiance within each material. Keep the silhouettes and
// sharp specular hits intact, but pool neighbouring noisy visibility estimates.
void denoise(int W,int H,byte *image){
 int N=W*H;
 byte *tags=image+4*N,*tmp=tags+N;
 for(int pass=0;pass<2;pass++){
 byte *src=pass?tmp:image,*dst=pass?image:tmp;
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
 int i=x+y*W,t=tags[i],sum=0,a=0,r=0,g=0,b=0;
 int radius=t==0?6:t==1?3:2;
 for(int d=-radius;d<=radius;d++){
 if(pass?(y+d<0||y+d>=H):(x+d<0||x+d>=W))continue;
 int j=i+d*(pass?W:1);if(tags[j]!=t)continue;
 int w=radius+1-(d<0?-d:d);
 if(t>1&&abs(float(src[4*j+3])-src[4*i+3])>100.f)w=1;
 int v=src[4*j+3]*w;sum+=w;a+=v;
 r+=v*src[4*j];g+=v*src[4*j+1];b+=v*src[4*j+2];
 }
 byte *q=dst+4*i;
 q[3]=a/sum;if(a){q[0]=r/a;q[1]=g/a;q[2]=b/a;}
 }
 }
}
}

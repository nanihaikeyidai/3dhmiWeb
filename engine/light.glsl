// Shared between the WebGL fragment shader and the software renderer.
float unit(float x){return min(1.0,max(0.0,x));}
float phase(float x){return x-floor(x);}
float sq(float x){return x*x;}
float band(float x,float w,float feather){float k=unit((w-abs(x))/feather+0.5);return k*k*(3.0-2.0*k);}
float edge(float x,float a,float b){float k=unit((x-a)/(b-a));return k*k*(3.0-2.0*k);}
float tone(float x){return x<203.0?x:255.0-2704.0/(x-151.0);}
vec3 shade(vec3 p,vec3 N,vec3 v,vec3 base,int kind,float gloss,float sun,float room,float lightOn,float mirror,float grain){
 float d=dot(v,N);if(d<0.0){N=N*(-1.0);d=-d;}
 vec3 R=N*(2.0*d)-v;
 float x=R.x,y=R.y,z=R.z,h=p.y;
 float k=0.41+0.32*N.y+0.26*unit(-N.x*0.73+N.z*0.42)+0.16*unit(N.x);
 float f=sq(sq(1.0-d))*(1.0-d);
 float E=0.62+0.43*sun;
 vec3 col=base*k;
 if(kind==1||kind==2||kind==3||kind==4){
 // Indoor contour lights in world space. The finite height offset produces parallax on the body.
 float outer=abs(x)*0.55+0.45;
 float lift=y+0.073*(h-0.95)+0.031*x-0.036*z;
 float ceiling=edge(lift,0.16,0.72);
 float topSoft=band(y-0.79+0.14*x-0.06*p.x,0.17,0.24);
 float softbox=band(lift-0.27-0.084*z,0.113,0.19);
 float bar=band(lift-0.265-0.084*z,0.018,0.019);
 float strip=band(y-0.63+0.282*x-0.074*p.x,0.032,0.027);
 float low=band(lift+0.136-0.04*z,0.053,0.098);
 float doorlight=band(x-0.61*z+0.105*p.x,0.124,0.21)*edge(lift,-0.17,0.51);
 float key=unit((0.72*x+0.495*y-0.486*z-0.918)*12.8);
 float kick=unit((-0.83*x+0.36*y+0.42*z-0.927)*13.7);
 float cool=topSoft*58.0+ceiling*22.0+softbox*74.0+low*36.0+doorlight*81.0;
 float spec=(bar*67.0+strip*88.0+sq(sq(kick))*370.0+sq(sq(key))*530.0)*outer;
 float warm=band(lift-0.039+0.074*x,0.011,0.014)*(0.5+0.5*room)+sq(key)*0.75;
 vec3 env=vec3(0.82,0.91,1.0)*(cool+spec+5.0)+vec3(1.0,0.83,0.64)*(warm*81.0);
 if(room<0.5){
 float ridge=edge(y,0.013+0.09*x,0.075+0.094*x);
 env=env*0.62+vec3(46.0,69.0,97.0)*(ridge*(1.0-0.78*y))+vec3(1.0,0.76,0.55)*(sq(key)*165.0);
 }
 if(kind==1){
 float sky=edge(lift,0.017,0.29),ground=edge(-y,0.06,0.5);
 float facing=unit(-0.63*N.x+0.74*N.y+0.41*N.z);
 float metal=0.185+0.53*sky+0.16*ground+0.27*facing+0.07*topSoft;
 metal*=0.58+0.42*edge(h,0.087,0.59);
 float coat=(0.43+f*0.97+0.16*sq(1.0-d))*gloss;
 float scatter=0.42+0.29*facing+0.17*N.y;
 col=base*((metal*gloss+scatter*(1.0-gloss))*(1.0-0.44*f))+env*coat+vec3(2.0,5.0,9.0);
 col=col+vec3(1.0,1.0,1.0)*(grain*(1.6+3.6*sky));
 }else if(kind==2){
 col=vec3(6.0,11.0,17.0)+env*(0.34+f*0.77)+vec3(22.0,32.0,44.0)*sq(1.0-d);
 }else if(kind==3){
 col=base*(0.27+0.18*k)+env*(0.23+0.57*f);
 }else{
 col=base*(0.15+0.27*k+0.45*ceiling+0.12*unit(-y*6.0))+env*0.82;
 }
 }else if(kind==5){
 col=base*(0.36+0.43*k+0.21*N.y)+vec3(1.0,1.0,1.0)*(2.0*grain+f*11.0);
 }else if(kind==6||kind==7||kind==8){
 E=1.0;col=base*(kind==6&&lightOn<0.5?0.18:1.0);
 }else if(kind==11||kind==12){
 float fog=edge(abs(p.x),17.0,96.0);
 float strip=band(y-0.43+0.31*z,0.08,0.14);
 float sky=edge(y,-0.05,0.31);
 col=kind==11?base*(0.43+0.32*k+0.29*sky+0.125*strip)+vec3(25.0,31.0,38.0)*f:base*0.39+vec3(24.0,44.0,67.0)*(0.28+sky*0.54+0.29*strip+f);
 col=col*(1.0-fog)+vec3(114.0,146.0,174.0)*(fog*sun);
 }else if(kind==13){
 float mist=edge(abs(p.x),8.0,102.0);
 float track=band(phase((p.z+1.8)/3.6)-0.5,0.21,0.25);
 float sheen=band(p.z-1.7+0.23*p.x,1.32,3.7);
 col=base*(0.59+0.12*track+0.075*sheen+0.072*grain)+vec3(17.0,24.0,32.0)*sq(1.0-d);
 col=col*(1.0-mist)+vec3(155.0,162.0,191.0)*(mist*sun);
 }else if(kind==10){
 float fog=edge(abs(p.x),5.0,96.0);
 float axis=p.x+p.z;
 float glass=band(phase(p.y*0.53)-0.48,0.287,0.035)*band(phase(axis*0.82)-0.5,0.409,0.038);
 float windowLight=edge(phase(floor(axis*0.82)*0.738+floor(p.y*0.53)*0.461),0.81,0.86);
 col=base*(0.44+0.39*edge(p.y,0.0,11.0)+0.07*unit(N.x)+glass*0.17)+vec3(145.0,132.0,104.0)*(glass*windowLight*(1.0-sun));
 col=col*(1.0-fog)+vec3(140.0,158.0,189.0)*(fog*sun);
 }else if(kind==9){
 float fog=edge(abs(p.x),2.0,96.0);
 col=base*(0.73+0.25*N.y+0.08*N.x)*(1.0-fog)+vec3(114.0,146.0,174.0)*(fog*sun);
 }else{
 float rim=sq(1.0-d);
 col=base*(0.48+0.34*N.y+0.13*N.z+0.18*N.x+0.35*rim);
 col=col+vec3(0.8,0.9,1.0)*(grain*5.0+rim*10.0+sq(unit(y))*9.0);
 }
 col=col*E;
 return vec3(tone(col.x),tone(col.y),tone(col.z))*(1.0-mirror*0.26);
}

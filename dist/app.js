(()=>{var vf=(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,r=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),s=0,a=0;s<n;){var o=i[t.charCodeAt(s++)],f=i[t.charCodeAt(s++)],l=i[t.charCodeAt(s++)],c=i[t.charCodeAt(s++)];r[a++]=o<<2|f>>4,r[a++]=f<<4|l>>2,r[a++]=l<<6|c}return r}})();var Xt,Os,Pi,ul,cl,fl=0,fi=0,kd=30/98;function Bs(i,e,t,n,r="sine",s=!1){let a=Xt.createOscillator(),o=Xt.createGain();a.type=r,a.frequency.setValueAtTime(s?127:440*2**((i-69)/12),e),s&&a.frequency.exponentialRampToValueAtTime(47,e+.09),o.gain.setValueAtTime(1e-5,e),o.gain.exponentialRampToValueAtTime(n,e+(s?.003:.032)),o.gain.exponentialRampToValueAtTime(1e-5,e+t),a.connect(o).connect(Os),a.start(e),a.stop(e+t+.02)}function yf(){for(fi<Xt.currentTime&&(fi=Xt.currentTime+.025);fi<Xt.currentTime+.38;){let i=[50,45,47,43][Math.floor(fl/8)%4],e=fl%8;if(Bs(i+[12,19,26,19,24,19,26,31][e],fi,.86,.112,"triangle"),e%2===0&&Bs(0,fi,.27,.27,"sine",!0),e%4===0&&Bs(i-12,fi,1.31,.245),e===0)for(let t of[0,7,14,19])Bs(i+t,fi,3.1,.094);fi+=kd,fl++}}async function zs(i){if(!i){clearInterval(cl),Xt&&await Xt.suspend();return}Xt||(Xt=new AudioContext,Os=Xt.createGain(),Os.gain.value=.29,Pi=Xt.createAnalyser(),Pi.fftSize=256,Pi.smoothingTimeConstant=.54,ul=new Uint8Array(Pi.frequencyBinCount),Os.connect(Pi).connect(Xt.destination)),clearInterval(cl),await Xt.resume(),Xt.state==="running"&&(yf(),cl=setInterval(yf,85))}function Mf(){return!Pi||Xt.state!=="running"?null:(Pi.getByteFrequencyData(ul),ul)}var Hf=0,Xl=1,Gf=2;var ql=1,Wf=2,Bn=3,ei=0,Jt=1,gn=2,ii=0,Ni=1,Yl=2,Jl=3,Zl=4,Xf=5,vi=100,qf=101,Yf=102,Jf=103,Zf=104,$f=200,jf=201,Kf=202,Qf=203,aa=204,oa=205,eu=206,tu=207,nu=208,iu=209,ru=210,su=211,au=212,ou=213,lu=214,Ba=0,Oa=1,za=2,Bi=3,ka=4,Va=5,Ha=6,Ga=7,$l=0,cu=1,fu=2,ri=0,uu=1,du=2,hu=3,pu=4,mu=5,gu=6,xu=7;var jl=300,Wi=301,Xi=302,Wa=303,Xa=304,hs=306,la=1e3,_i=1001,ca=1002,hn=1003,_u=1004;var ps=1005;var En=1006,qa=1007;var Ai=1008;var On=1009,Kl=1010,Ql=1011,br=1012,Ya=1013,wi=1014,zn=1015,Ar=1016,Ja=1017,Za=1018,wr=1020,ec=35902,tc=35899,nc=1021,ic=1022,xn=1023,xr=1026,Tr=1027,rc=1028,$a=1029,sc=1030,ja=1031;var Ka=1033,ms=33776,gs=33777,xs=33778,_s=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,ro=37492,so=37496,ao=37808,oo=37809,lo=37810,co=37811,fo=37812,uo=37813,ho=37814,po=37815,mo=37816,go=37817,xo=37818,_o=37819,vo=37820,yo=37821,Mo=36492,So=36494,bo=36495,Ao=36283,wo=36284,To=36285,Eo=36286;var Yr=2300,fa=2301,sa=2302,Ol=2400,zl=2401,kl=2402;var vu=3200,yu=3201;var Mu=0,Su=1,si="",an="srgb",Oi="srgb-linear",Jr="linear",ft="srgb";var Fi=7680;var Vl=519,bu=512,Au=513,wu=514,ac=515,Tu=516,Eu=517,Cu=518,Ru=519,Hl=35044;var oc="300 es",wn=2e3,Zr=2001;var ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,ua=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function hl(i,e,t){return(1-t)*i+t*e}function kr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let f=n[r+0],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a+0],h=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(u!==x||f!==d||l!==h||c!==g){let m=1-o,p=f*d+l*h+c*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),b=Math.atan2(w,p*_);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w}let v=o*_;if(f=f*m+d*v,l=l*m+h*v,c=c*m+g*v,u=u*m+x*v,m===1-o){let w=1/Math.sqrt(f*f+l*l+c*c+u*u);f*=w,l*=w,c*=w,u*=w}}e[t]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],f=n[r+1],l=n[r+2],c=n[r+3],u=s[a],d=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+c*u+f*h-l*d,e[t+1]=f*g+c*d+l*u-o*h,e[t+2]=l*g+c*h+o*d-f*u,e[t+3]=c*g-o*u-f*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,f=Math.sin,l=o(n/2),c=o(r/2),u=o(s/2),d=f(n/2),h=f(r/2),g=f(s/2);switch(a){case"XYZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"YXZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"ZXY":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"ZYX":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"YZX":this._x=d*c*u+l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u-d*h*g;break;case"XZY":this._x=d*c*u-l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],f=t[9],l=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-f)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(c-f)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(f+c)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(f+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,f=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+r*l-s*f,this._y=r*c+a*f+s*o-n*l,this._z=s*c+a*l+n*f-r*o,this._w=a*c-n*o-r*f-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let f=1-o*o;if(f<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(f),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,f=e.w,l=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+f*l+a*u-o*c,this.y=n+f*c+o*l-s*u,this.z=r+f*u+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-s*o,this.y=s*a-n*f,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new F,Sf=new ni,We=class i{constructor(e,t,n,r,s,a,o,f,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l)}set(e,t,n,r,s,a,o,f,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=f,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],f=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],g=n[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],w=r[2],b=r[5],E=r[8];return s[0]=a*x+o*_+f*w,s[3]=a*m+o*y+f*b,s[6]=a*p+o*v+f*E,s[1]=l*x+c*_+u*w,s[4]=l*m+c*y+u*b,s[7]=l*p+c*v+u*E,s[2]=d*x+h*_+g*w,s[5]=d*m+h*y+g*b,s[8]=d*p+h*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*s*c+n*o*f+r*s*l-r*a*f}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=c*a-o*l,d=o*f-c*s,h=l*s-a*f,g=t*u+n*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-c*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(c*t-r*f)*x,e[5]=(r*s-o*t)*x,e[6]=h*x,e[7]=(n*f-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let f=Math.cos(s),l=Math.sin(s);return this.set(n*f,n*l,-n*(f*a+l*o)+a+e,-r*l,r*f,-r*(-l*a+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ml=new We;function lc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=$r("canvas");return i.style.display="block",i}var bf={};function _r(i){i in bf||(bf[i]=!0,console.warn(i))}function Iu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Af=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let i={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?Jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oi]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Af,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Af,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var tt=Hd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=$r("canvas")),rr.width=e.width,rr.height=e.height;let r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gd=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gl(r[a].image)):s.push(gl(r[a]))}else s=gl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wd=0,xl=new F,Qt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,r=_i,s=En,a=Ai,o=xn,f=On,l=i.DEFAULT_ANISOTROPY,c=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=vs(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=jl;Qt.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,f=e.elements,l=f[0],c=f[4],u=f[8],d=f[1],h=f[5],g=f[9],x=f[2],m=f[6],p=f[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(h+1)/2,w=(p+1)/2,b=(c+d)/4,E=(u+x)/4,C=(g+m)/4;return y>v&&y>w?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=b/n,s=E/n):v>w?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=C/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=E/s,r=C/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-c)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Qt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Vs.subVectors(this.max,Vr),sr.subVectors(e.a,Vr),ar.subVectors(e.b,Vr),or.subVectors(e.c,Vr),ui.subVectors(ar,sr),di.subVectors(or,ar),Ii.subVectors(sr,or);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ii.z,Ii.y,ui.z,0,-ui.x,di.z,0,-di.x,Ii.z,0,-Ii.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ii.y,Ii.x,0];return!_l(t,sr,ar,or,Vs)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,sr,ar,or,Vs))?!1:(Hs.crossVectors(ui,di),t=[Hs.x,Hs.y,Hs.z],_l(t,sr,ar,or,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,ks=new yi,sr=new F,ar=new F,or=new F,ui=new F,di=new F,Ii=new F,Vr=new F,Vs=new F,Hs=new F,Di=new F;function _l(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Di.fromArray(i,s);let o=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),f=e.dot(Di),l=t.dot(Di),c=n.dot(Di);if(Math.max(-Math.max(f,l,c),Math.min(f,l,c))>o)return!1}return!0}var Xd=new yi,Hr=new F,vl=new F,yr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Hr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(vl)),this.expandByPoint(Hr.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zn=new F,yl=new F,Gs=new F,hi=new F,Ml=new F,Ws=new F,Sl=new F,Kr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yl.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(yl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Gs),o=hi.dot(this.direction),f=-hi.dot(Gs),l=hi.lengthSq(),c=Math.abs(1-a*a),u,d,h,g;if(c>0)if(u=a*f-o,d=a*o-f,g=s*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,h=u*(u+a*d+2*o)+d*(a*u+d+2*f)+l}else d=s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*f)+l;else d=-s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*f)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-f),s),h=-u*u+d*(d+2*f)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-f),s),h=d*(d+2*f)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-f),s),h=-u*u+d*(d+2*f)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yl).addScaledVector(Gs,d),h}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),r=Zn.dot(Zn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,f,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,f=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,f=(e.min.z-d.z)*u),n>f||o>r)||((o>n||n!==n)&&(n=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,r,s){Ml.subVectors(t,e),Ws.subVectors(n,e),Sl.crossVectors(Ml,Ws);let a=this.direction.dot(Sl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);let f=o*this.direction.dot(Ws.crossVectors(hi,Ws));if(f<0)return null;let l=o*this.direction.dot(Ml.cross(hi));if(l<0||f+l>a)return null;let c=-o*hi.dot(Sl);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,s,a,o,f,l,c,u,d,h,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l,c,u,d,h,g,x,m)}set(e,t,n,r,s,a,o,f,l,c,u,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=f,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(r),l=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*c,h=a*u,g=o*c,x=o*u;t[0]=f*c,t[4]=-f*u,t[8]=l,t[1]=h+g*l,t[5]=d-x*l,t[9]=-o*f,t[2]=x-d*l,t[6]=g+h*l,t[10]=a*f}else if(e.order==="YXZ"){let d=f*c,h=f*u,g=l*c,x=l*u;t[0]=d+x*o,t[4]=g*o-h,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=h*o-g,t[6]=x+d*o,t[10]=a*f}else if(e.order==="ZXY"){let d=f*c,h=f*u,g=l*c,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*c,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){let d=a*c,h=a*u,g=o*c,x=o*u;t[0]=f*c,t[4]=g*l-h,t[8]=d*l+x,t[1]=f*u,t[5]=x*l+d,t[9]=h*l-g,t[2]=-l,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){let d=a*f,h=a*l,g=o*f,x=o*l;t[0]=f*c,t[4]=x-d*u,t[8]=g*u+h,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=h*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*f,h=a*l,g=o*f,x=o*l;t[0]=f*c,t[4]=-u,t[8]=l*c,t[1]=d*u+x,t[5]=a*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*c,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Yd)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(n,rn),pi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(n,rn)),pi.normalize(),Xs.crossVectors(rn,pi),r[0]=pi.x,r[4]=Xs.x,r[8]=rn.x,r[1]=pi.y,r[5]=Xs.y,r[9]=rn.y,r[2]=pi.z,r[6]=Xs.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],f=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],w=n[15],b=r[0],E=r[4],C=r[8],S=r[12],A=r[1],I=r[5],D=r[9],z=r[13],L=r[2],V=r[6],G=r[10],j=r[14],N=r[3],Q=r[7],le=r[11],re=r[15];return s[0]=a*b+o*A+f*L+l*N,s[4]=a*E+o*I+f*V+l*Q,s[8]=a*C+o*D+f*G+l*le,s[12]=a*S+o*z+f*j+l*re,s[1]=c*b+u*A+d*L+h*N,s[5]=c*E+u*I+d*V+h*Q,s[9]=c*C+u*D+d*G+h*le,s[13]=c*S+u*z+d*j+h*re,s[2]=g*b+x*A+m*L+p*N,s[6]=g*E+x*I+m*V+p*Q,s[10]=g*C+x*D+m*G+p*le,s[14]=g*S+x*z+m*j+p*re,s[3]=_*b+y*A+v*L+w*N,s[7]=_*E+y*I+v*V+w*Q,s[11]=_*C+y*D+v*G+w*le,s[15]=_*S+y*z+v*j+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],f=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*f*u-r*l*u-s*o*d+n*l*d+r*o*h-n*f*h)+x*(+t*f*h-t*l*d+s*a*d-r*a*h+r*l*c-s*f*c)+m*(+t*l*u-t*o*h-s*a*u+n*a*h+s*o*c-n*l*c)+p*(-r*o*c-t*f*u+t*o*d+r*a*u-n*a*d+n*f*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*d*l+x*f*h-o*m*h-u*f*p+o*d*p,y=g*d*l-c*m*l-g*f*h+a*m*h+c*f*p-a*d*p,v=c*x*l-g*u*l+g*o*h-a*x*h-c*o*p+a*u*p,w=g*u*f-c*x*f-g*o*d+a*x*d+c*o*m-a*u*m,b=t*_+n*y+r*v+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=_*E,e[1]=(x*d*s-u*m*s-x*r*h+n*m*h+u*r*p-n*d*p)*E,e[2]=(o*m*s-x*f*s+x*r*l-n*m*l-o*r*p+n*f*p)*E,e[3]=(u*f*s-o*d*s-u*r*l+n*d*l+o*r*h-n*f*h)*E,e[4]=y*E,e[5]=(c*m*s-g*d*s+g*r*h-t*m*h-c*r*p+t*d*p)*E,e[6]=(g*f*s-a*m*s-g*r*l+t*m*l+a*r*p-t*f*p)*E,e[7]=(a*d*s-c*f*s+c*r*l-t*d*l-a*r*h+t*f*h)*E,e[8]=v*E,e[9]=(g*u*s-c*x*s-g*n*h+t*x*h+c*n*p-t*u*p)*E,e[10]=(a*x*s-g*o*s+g*n*l-t*x*l-a*n*p+t*o*p)*E,e[11]=(c*o*s-a*u*s-c*n*l+t*u*l+a*n*h-t*o*h)*E,e[12]=w*E,e[13]=(c*x*r-g*u*r+g*n*d-t*x*d-c*n*m+t*u*m)*E,e[14]=(g*o*r-a*x*r-g*n*f+t*x*f+a*n*m-t*o*m)*E,e[15]=(a*u*r-c*o*r+c*n*f-t*u*f-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,f=e.z,l=s*a,c=s*o;return this.set(l*a+n,l*o-r*f,l*f+r*o,0,l*o+r*f,c*o+n,c*f-r*a,0,l*f-r*o,c*f+r*a,s*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,f=t._w,l=s+s,c=a+a,u=o+o,d=s*l,h=s*c,g=s*u,x=a*c,m=a*u,p=o*u,_=f*l,y=f*c,v=f*u,w=n.x,b=n.y,E=n.z;return r[0]=(1-(x+p))*w,r[1]=(h+v)*w,r[2]=(g-y)*w,r[3]=0,r[4]=(h-v)*b,r[5]=(1-(d+p))*b,r[6]=(m+_)*b,r[7]=0,r[8]=(g+y)*E,r[9]=(m-_)*E,r[10]=(1-(d+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),o=lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let l=1/s,c=1/a,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=c,bn.elements[5]*=c,bn.elements[6]*=c,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=wn,f=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),g,x;if(f)g=s/(a-s),x=a*s/(a-s);else if(o===wn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Zr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=wn,f=!1){let l=this.elements,c=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r),g,x;if(f)g=1/(a-s),x=a/(a-s);else if(o===wn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Zr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new F,bn=new yt,qd=new F(0,0,0),Yd=new F(1,1,1),pi=new F,Xs=new F,rn=new F,Tf=new yt,Ef=new ni,Un=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],f=r[1],l=r[5],c=r[9],u=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,Cf=new F,cr=new ni,$n=new yt,qs=new F,Gr=new F,Zd=new F,$d=new ni,Rf=new F(1,0,0),Pf=new F(0,1,0),If=new F(0,0,1),Df={type:"added"},jd={type:"removed"},fr={type:"childadded",child:null},bl={type:"childremoved",child:null},pn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Un,n=new ni,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new We}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qs.copy(e):qs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Gr,qs,this.up):$n.lookAt(qs,Gr,this.up),this.quaternion.setFromRotationMatrix($n),r&&($n.extractRotation(r.matrixWorld),cr.setFromRotationMatrix($n),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let l=0,c=f.length;l<c;l++){let u=f[l];s(e.shapes,u)}else s(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(s(e.materials,this.material[f]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];r.animations.push(s(e.animations,f))}}if(t){let o=a(e.geometries),f=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let f=[];for(let l in o){let c=o[l];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new F(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new F,jn=new F,Al=new F,Kn=new F,ur=new F,dr=new F,Lf=new F,wl=new F,Tl=new F,El=new F,Cl=new Ct,Rl=new Ct,Pl=new Ct,xi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),An.subVectors(e,t),r.cross(An);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){An.subVectors(r,t),jn.subVectors(n,t),Al.subVectors(e,t);let a=An.dot(An),o=An.dot(jn),f=An.dot(Al),l=jn.dot(jn),c=jn.dot(Al),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*f-o*c)*d,g=(a*c-o*f)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,s,a,o,f){return this.getBarycoord(e,t,n,r,Kn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,Kn.x),f.addScaledVector(a,Kn.y),f.addScaledVector(o,Kn.z),f)}static getInterpolatedAttribute(e,t,n,r,s,a){return Cl.setScalar(0),Rl.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cl,s.x),a.addScaledVector(Rl,s.y),a.addScaledVector(Pl,s.z),a}static isFrontFacing(e,t,n,r){return An.subVectors(n,t),jn.subVectors(e,t),An.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ur.subVectors(r,n),dr.subVectors(s,n),wl.subVectors(e,n);let f=ur.dot(wl),l=dr.dot(wl);if(f<=0&&l<=0)return t.copy(n);Tl.subVectors(e,r);let c=ur.dot(Tl),u=dr.dot(Tl);if(c>=0&&u<=c)return t.copy(r);let d=f*u-c*l;if(d<=0&&f>=0&&c<=0)return a=f/(f-c),t.copy(n).addScaledVector(ur,a);El.subVectors(e,s);let h=ur.dot(El),g=dr.dot(El);if(g>=0&&h<=g)return t.copy(s);let x=h*l-f*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(dr,o);let m=c*g-h*u;if(m<=0&&u-c>=0&&h-g>=0)return Lf.subVectors(s,r),o=(u-c)/(u-c+(h-g)),t.copy(r).addScaledVector(Lf,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Vd(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Il(a,s,e+1/3),this.g=Il(a,s,e),this.b=Il(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return tt.workingToColorSpace(zt.copy(this),e),Math.round($e(zt.r*255,0,255))*65536+Math.round($e(zt.g*255,0,255))*256+Math.round($e(zt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(zt.copy(this),t);let n=zt.r,r=zt.g,s=zt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),f,l,c=(o+a)/2;if(o===a)f=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:f=(r-s)/u+(r<s?6:0);break;case r:f=(s-n)/u+2;break;case s:f=(n-r)/u+4;break}f/=6}return e.h=f,e.s=l,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=an){tt.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,r=zt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Ys);let n=hl(mi.h,Ys.h,t),r=hl(mi.s,Ys.s,t),s=hl(mi.l,Ys.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new st;st.NAMES=Du;var Kd=0,zi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Ni,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=oa,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let f=s[o];delete f.metadata,a.push(f)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new F,Js=new Be,Qd=0,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Qr=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var es=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},eh=0,dn=new yt,Dl=new pn,hr=new F,sn=new yi,Wr=new yi,Nt=new F,Yt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lc(e)?es:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(sn.min,Wr.min),sn.expandByPoint(Nt),Nt.addVectors(sn.max,Wr.max),sn.expandByPoint(Nt)):(sn.expandByPoint(Wr.min),sn.expandByPoint(Wr.max))}sn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],f=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Nt.fromBufferAttribute(o,l),f&&(hr.fromBufferAttribute(e,l),Nt.add(hr)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let C=0;C<n.count;C++)o[C]=new F,f[C]=new F;let l=new F,c=new F,u=new F,d=new Be,h=new Be,g=new Be,x=new F,m=new F;function p(C,S,A){l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),d.fromBufferAttribute(s,C),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,A),c.sub(l),u.sub(l),h.sub(d),g.sub(d);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(I),m.copy(u).multiplyScalar(h.x).addScaledVector(c,-g.x).multiplyScalar(I),o[C].add(x),o[S].add(x),o[A].add(x),f[C].add(m),f[S].add(m),f[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,S=_.length;C<S;++C){let A=_[C],I=A.start,D=A.count;for(let z=I,L=I+D;z<L;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new F,v=new F,w=new F,b=new F;function E(C){w.fromBufferAttribute(r,C),b.copy(w);let S=o[C];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(b,S);let I=v.dot(f[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,S=_.length;C<S;++C){let A=_[C],I=A.start,D=A.count;for(let z=I,L=I+D;z<L;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,f=new F,l=new F,c=new F,u=new F;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,g),f.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(c),f.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,f.x,f.y,f.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,f){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(f.length*c),h=0,g=0;for(let x=0,m=f.length;x<m;x++){o.isInterleavedBufferAttribute?h=f[x]*o.data.stride+o.offset:h=f[x]*c;for(let p=0;p<c;p++)d[g++]=l[h++]}return new qt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let f=r[o],l=e(f,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let f=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,n);f.push(h)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let l=n[f];e.data.attributes[f]=l.toJSON(e.data)}let r={},s=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}c.length>0&&(r[f]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uf=new yt,Li=new Kr,Zs=new yr,Ff=new F,$s=new F,js=new F,Ks=new F,Ll=new F,Qs=new F,Nf=new F,ea=new F,en=class extends pn{constructor(e=new Yt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Qs.set(0,0,0);for(let f=0,l=s.length;f<l;f++){let c=o[f],u=s[f];c!==0&&(Ll.fromBufferAttribute(u,e),a?Qs.addScaledVector(Ll,c):Qs.addScaledVector(Ll.sub(t),c))}t.add(Qs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(Zs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Zs,Ff)===null||Li.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Uf.copy(s).invert(),Li.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,f=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,w=y;v<w;v+=3){let b=o.getX(v),E=o.getX(v+1),C=o.getX(v+2);r=ta(this,p,e,n,l,c,u,b,E,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);r=ta(this,a,e,n,l,c,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(f.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,w=y;v<w;v+=3){let b=v,E=v+1,C=v+2;r=ta(this,p,e,n,l,c,u,b,E,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(f.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=ta(this,a,e,n,l,c,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function th(i,e,t,n,r,s,a,o){let f;if(e.side===Jt?f=n.intersectTriangle(a,s,r,!0,o):f=n.intersectTriangle(r,s,a,e.side===ei,o),f===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,a,o,f,l){i.getVertexPosition(o,$s),i.getVertexPosition(f,js),i.getVertexPosition(l,Ks);let c=th(i,e,t,n,$s,js,Ks,Nf);if(c){let u=new F;xi.getBarycoord(Nf,$s,js,Ks,u),r&&(c.uv=xi.getInterpolatedAttribute(r,o,f,l,u,new Be)),s&&(c.uv1=xi.getInterpolatedAttribute(s,o,f,l,u,new Be)),a&&(c.normal=xi.getInterpolatedAttribute(a,o,f,l,u,new F),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:f,c:l,normal:new F,materialIndex:0};xi.getNormal($s,js,Ks,d.normal),c.face=d,c.barycoord=u}return c}var Fn=class i extends Yt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let f=[],l=[],c=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(f),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2));function g(x,m,p,_,y,v,w,b,E,C,S){let A=v/E,I=w/C,D=v/2,z=w/2,L=b/2,V=E+1,G=C+1,j=0,N=0,Q=new F;for(let le=0;le<G;le++){let re=le*I-z;for(let we=0;we<V;we++){let qe=we*A-D;Q[x]=qe*_,Q[m]=re*y,Q[p]=L,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=b>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(we/E),u.push(1-le/C),j+=1}}for(let le=0;le<C;le++)for(let re=0;re<E;re++){let we=d+re+V*le,qe=d+re+V*(le+1),ot=d+(re+1)+V*(le+1),je=d+(re+1)+V*le;f.push(we,qe,je),f.push(qe,ot,je),N+=6}o.addGroup(h,N,S),h+=N,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let r in n)e[r]=n[r]}return e}function nh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Lu={clone:qi,merge:Vt},ih=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ih,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=nh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ts=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new F,Bf=new Be,Of=new Be,kt=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,Of),t.subVectors(Of,Bf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/f,t-=a.offsetY*n/l,r*=a.width/f,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pr=-90,mr=1,ma=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(pr,mr,e,t);r.layers=this.layers,this.add(r);let s=new kt(pr,mr,e,t);s.layers=this.layers,this.add(s);let a=new kt(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new kt(pr,mr,e,t);o.layers=this.layers,this.add(o);let f=new kt(pr,mr,e,t);f.layers=this.layers,this.add(f);let l=new kt(pr,mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,f]=t;for(let l of t)this.remove(l);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,f,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,f),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ns=class extends Qt{constructor(e=[],t=Wi,n,r,s,a,o,f,l,c){super(e,t,n,r,s,a,o,f,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ns(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Fn(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ii});s.uniforms.tEquirect.value=t;let a=new en(r,s),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=En),new ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Tn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sh={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sh)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var is=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ul=new F,ah=new F,oh=new We,Dn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ul.subVectors(n,t).cross(ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||oh.getNormalMatrix(e),r=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new yr,lh=new Be(.5,.5),na=new F,Vi=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],f=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],w=s[15];if(r[0].setComponents(l-a,h-c,p-g,w-_).normalize(),r[1].setComponents(l+a,h+c,p+g,w+_).normalize(),r[2].setComponents(l+o,h+u,p+x,w+y).normalize(),r[3].setComponents(l-o,h-u,p-x,w-y).normalize(),n)r[4].setComponents(f,d,m,v).normalize(),r[5].setComponents(l-f,h-d,p-m,w-v).normalize();else if(r[4].setComponents(l-f,h-d,p-m,w-v).normalize(),t===wn)r[5].setComponents(l+f,h+d,p+m,w+v).normalize();else if(t===Zr)r[5].setComponents(f,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=lh.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends Qt{constructor(e,t,n,r,s,a,o,f,l){super(e,t,n,r,s,a,o,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends Qt{constructor(e,t,n=wi,r,s,a,o=hn,f=hn,l,c=xr,u=1){if(c!==xr&&c!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,f,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},as=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nn=class i extends Yt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:f};let l=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],d=[],h=[],g=0,x=[],m=n/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(h,2));function _(){let v=new F,w=new F,b=0,E=(t-e)/n;for(let C=0;C<=s;C++){let S=[],A=C/s,I=A*(t-e)+e;for(let D=0;D<=r;D++){let z=D/r,L=z*f+o,V=Math.sin(L),G=Math.cos(L);w.x=I*V,w.y=-A*n+m,w.z=I*G,u.push(w.x,w.y,w.z),v.set(V,E,G).normalize(),d.push(v.x,v.y,v.z),h.push(z,1-A),S.push(g++)}x.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){let A=x[S][C],I=x[S+1][C],D=x[S+1][C+1],z=x[S][C+1];(e>0||S!==0)&&(c.push(A,I,z),b+=3),(t>0||S!==s-1)&&(c.push(I,D,z),b+=3)}l.addGroup(p,b,0),p+=b}function y(v){let w=g,b=new Be,E=new F,C=0,S=v===!0?e:t,A=v===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,m*A,0),d.push(0,A,0),h.push(.5,.5),g++;let I=g;for(let D=0;D<=r;D++){let L=D/r*f+o,V=Math.cos(L),G=Math.sin(L);E.x=S*G,E.y=m*A,E.z=S*V,u.push(E.x,E.y,E.z),d.push(0,A,0),b.x=V*.5+.5,b.y=G*.5*A+.5,h.push(b.x,b.y),g++}for(let D=0;D<r;D++){let z=w+D,L=I+D;v===!0?c.push(L,L+1,z):c.push(L+1,L,z),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,f=s-1,l;for(;o<=f;)if(r=Math.floor(o+(f-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)f=r-1;else{f=r;break}if(r=f,n[r]===a)return r/(s-1);let c=n[r],d=n[r+1]-c,h=(a-c)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),f=t||(a.isVector2?new Be:new F);return f.copy(o).sub(a).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],a=[],o=new F,f=new yt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(f.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos($e(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(f.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends mn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=f}getPoint(e,t=new Be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,f=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=f-this.aX,h=l-this.aY;f=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(f,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends os{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fc(){let i=0,e=0,t=0,n=0;function r(s,a,o,f){i=s,e=o,t=-3*s+3*a-2*o-f,n=2*s-2*a+o+f}return{initCatmullRom:function(s,a,o,f,l){r(a,o,l*(o-s),l*(f-a))},initNonuniformCatmullRom:function(s,a,o,f,l,c,u){let d=(a-s)/l-(o-s)/(l+c)+(o-a)/c,h=(o-a)/c-(f-a)/(c+u)+(f-o)/u;d*=c,h*=c,r(a,o,d,h)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var ia=new F,Fl=new fc,Nl=new fc,Bl=new fc,Mi=class extends mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),f=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:f===0&&o===s-1&&(o=s-2,f=1);let l,c;this.closed||o>0?l=r[(o-1)%s]:(ia.subVectors(r[0],r[1]).add(r[0]),l=ia);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(ia.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(c),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fl.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,x,m),Nl.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,x,m),Bl.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Nl.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Bl.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(Fl.calc(f),Nl.calc(f),Bl.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zf(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,f=i*o;return(2*t-2*n+s+a)*f+(-3*t+3*n-2*s-a)*o+s*i+t}function ch(i,e){let t=1-i;return t*t*e}function fh(i,e){return 2*(1-i)*i*e}function uh(i,e){return i*i*e}function Xr(i,e,t,n){return ch(i,e)+fh(i,t)+uh(i,n)}function dh(i,e){let t=1-i;return t*t*t*e}function hh(i,e){let t=1-i;return 3*t*t*i*e}function ph(i,e){return 3*(1-i)*i*i*e}function mh(i,e){return i*i*i*e}function qr(i,e,t,n,r){return dh(i,e)+hh(i,t)+ph(i,n)+mh(i,r)}var _a=class extends mn{constructor(e=new Be,t=new Be,n=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Be){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends mn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y),qr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends mn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends mn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends mn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xr(e,r.x,s.x,a.x),Xr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ls=class extends mn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xr(e,r.x,s.x,a.x),Xr(e,r.y,s.y,a.y),Xr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,f=r[a===0?a:a-1],l=r[a],c=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(zf(o,f.x,l.x,c.x,u.x),zf(o,f.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Be().fromArray(r))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:Mi,CubicBezierCurve:_a,CubicBezierCurve3:va,EllipseCurve:os,LineCurve:ya,LineCurve3:Ma,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:ls,SplineCurve:ba});var cs=class i extends Yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),f=Math.floor(r),l=o+1,c=f+1,u=e/o,d=t/f,h=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let _=p*d-a;for(let y=0;y<l;y++){let v=y*u-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-p/f)}}for(let p=0;p<f;p++)for(let _=0;_<o;_++){let y=_+l*p,v=_+l*(p+1),w=_+1+l*(p+1),b=_+1+l*p;h.push(y,v,b),h.push(v,w,b)}this.setIndex(h),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hi=class i extends Yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),l=0,c=[],u=new F,d=new F,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&f===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let b=w/t;u.x=-e*Math.cos(r+b*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+b*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+v,1-y),_.push(l++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=c[p][_+1],v=c[p][_],w=c[p+1][_],b=c[p+1][_+1];(p!==0||a>0)&&h.push(y,v,b),(p!==n-1||f<Math.PI)&&h.push(v,w,b)}this.setIndex(h),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class i extends Yt{constructor(e=new ls(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,f=new F,l=new Be,c=new F,u=[],d=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(h,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){c=e.getPointAt(y/t,c);let v=a.normals[y],w=a.binormals[y];for(let b=0;b<=r;b++){let E=b/r*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);f.x=S*v.x+C*w.x,f.y=S*v.y+C*w.y,f.z=S*v.z+C*w.z,f.normalize(),d.push(f.x,f.y,f.z),o.x=c.x+n*f.x,o.y=c.y+n*f.y,o.z=c.z+n*f.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let w=(r+1)*(y-1)+(v-1),b=(r+1)*y+(v-1),E=(r+1)*y+v,C=(r+1)*(y-1)+v;g.push(w,b,C),g.push(b,E,C)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)l.x=y/t,l.y=v/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Aa=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let f=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends Gi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],f=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:s=e,o=2*t-n;break;case kl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case zl:a=e,f=2*n-t;break;case kl:a=1,f=n+r[1]-r[0];break;default:a=e-1,f=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(f-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*x+.5*g,v=h*m-h*x;for(let w=0;w!==o;++w)s[w]=p*a[c+w]+_*a[l+w]+y*a[f+w]+v*a[u+w];return s}},Ea=class extends Gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[f+d]*c;return s}},Ca=class extends Gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),e=!1;break}a=f}if(r!==void 0&&xh(r))for(let o=0,f=r.length;o!==f;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sa,s=e.length-1,a=1;for(let o=1;o<s;++o){let f=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)f=!0;else{let u=o*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[h+g]){f=!0;break}}}if(f){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,f=a*n,l=0;l!==n;++l)t[f+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=fa;var Si=class extends ln{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Yr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Ra.prototype.ValueTypeName="color";var Pa=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="number";var Ia=class extends Gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)ni.slerpFlat(s,0,a,l-o,a,l,f);return s}},us=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends ln{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Yr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,f,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uu=new La,Ua=class{constructor(e){this.manager=e!==void 0?e:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends ts{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Na=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var uc="\\[\\]\\.:\\/",_h=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",vh="[^"+uc.replace("\\.","")+"]",yh=/((?:WC+[\/:])*)/.source.replace("WC",dc),Mh=/(WCOD+)?/.source.replace("WCOD",vh),Sh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),bh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Ah=new RegExp("^"+yh+Mh+Sh+bh+"$"),wh=["material","materials","bones","map"],Gl=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_h,"")}static parseTrackName(e){let t=Ah.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);wh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let f=n(o.children);if(f)return f}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Gl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var kf=new yt,ds=class{constructor(e,t,n=0,r=1/0){this.ray=new Kr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(e,t=!0,n=[]){return Wl(e,this,n,t),n.sort(Vf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Wl(e[r],this,n,t);return n.sort(Vf),n}};function Vf(i,e){return i.distance-e.distance}function Wl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Wl(s[a],e,t,!0)}}function hc(i,e,t,n){let r=Th(n);switch(t){case nc:return i*e;case rc:return i*e/r.components*r.byteLength;case $a:return i*e/r.components*r.byteLength;case sc:return i*e*2/r.components*r.byteLength;case ja:return i*e*2/r.components*r.byteLength;case ic:return i*e*3/r.components*r.byteLength;case xn:return i*e*4/r.components*r.byteLength;case Ka:return i*e*4/r.components*r.byteLength;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xs:case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case So:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ao:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Th(i){switch(i){case On:case Kl:return{byteLength:1,components:1};case br:case Ql:case Ar:return{byteLength:2,components:1};case Ja:case Za:return{byteLength:2,components:4};case wi:case Ya:case zn:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Uh(i){let e=new WeakMap;function t(o,f){let l=o.array,c=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,l,c),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,f,l){let c=f.array,u=f.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],x=u[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let x=u[h];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,f),l.version=o.version}}return{get:r,remove:s,update:a}}var Fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ap=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Up=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,s0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,d0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Fh,alphahash_pars_fragment:Nh,alphamap_fragment:Bh,alphamap_pars_fragment:Oh,alphatest_fragment:zh,alphatest_pars_fragment:kh,aomap_fragment:Vh,aomap_pars_fragment:Hh,batching_pars_vertex:Gh,batching_vertex:Wh,begin_vertex:Xh,beginnormal_vertex:qh,bsdfs:Yh,iridescence_fragment:Jh,bumpmap_pars_fragment:Zh,clipping_planes_fragment:$h,clipping_planes_pars_fragment:jh,clipping_planes_pars_vertex:Kh,clipping_planes_vertex:Qh,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:rp,cube_uv_reflection_fragment:sp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:fp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:hp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ep,envmap_vertex:xp,fog_vertex:_p,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Dp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Np,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Vp,map_pars_fragment:Hp,map_particle_fragment:Gp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Jp,morphnormal_vertex:Zp,morphtarget_pars_vertex:$p,morphtarget_vertex:jp,normal_fragment_begin:Kp,normal_fragment_maps:Qp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:fm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:hm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:Am,specularmap_pars_fragment:wm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Em,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Dm,worldpos_vertex:Lm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Nm,backgroundCube_frag:Bm,cube_vert:Om,cube_frag:zm,depth_vert:km,depth_frag:Vm,distanceRGBA_vert:Hm,distanceRGBA_frag:Gm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Jm,meshbasic_frag:Zm,meshlambert_vert:$m,meshlambert_frag:jm,meshmatcap_vert:Km,meshmatcap_frag:Qm,meshnormal_vert:e0,meshnormal_frag:t0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:r0,meshphysical_frag:s0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:f0,shadow_frag:u0,sprite_vert:d0,sprite_frag:h0},me={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},kn={basic:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new st(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Vt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Vt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new st(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Vt([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Vt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Vt([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Vt([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Vt([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Vt([me.lights,me.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};kn.physical={uniforms:Vt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Co={r:0,b:0,g:0},Yi=new Un,p0=new yt;function m0(i,e,t,n,r,s,a){let o=new st(0),f=s===!0?0:1,l,c,u=null,d=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,w=g(y);w===null?p(o,f):w&&w.isColor&&(p(w,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===hs)?(c===void 0&&(c=new en(new Fn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:qi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Yi.copy(v.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Yi)),c.material.toneMapped=tt.getTransfer(w.colorSpace)!==ft,(u!==w||d!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new en(new cs(2,2),new on({name:"BackgroundMaterial",uniforms:qi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(w.colorSpace)!==ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Co,cc(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,v,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),f=v,p(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,p(o,f)},render:x,addToRenderList:m,dispose:_}}function g0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(A,I,D,z,L){let V=!1,G=u(z,D,I);s!==G&&(s=G,l(s.object)),V=h(A,z,D,L),V&&g(A,z,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(A,I,D,z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function f(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function c(A){return i.deleteVertexArray(A)}function u(A,I,D){let z=D.wireframe===!0,L=n[A.id];L===void 0&&(L={},n[A.id]=L);let V=L[I.id];V===void 0&&(V={},L[I.id]=V);let G=V[z];return G===void 0&&(G=d(f()),V[z]=G),G}function d(A){let I=[],D=[],z=[];for(let L=0;L<t;L++)I[L]=0,D[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:z,object:A,attributes:{},index:null}}function h(A,I,D,z){let L=s.attributes,V=I.attributes,G=0,j=D.getAttributes();for(let N in j)if(j[N].location>=0){let le=L[N],re=V[N];if(re===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(re=A.instanceColor)),le===void 0||le.attribute!==re||re&&le.data!==re.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function g(A,I,D,z){let L={},V=I.attributes,G=0,j=D.getAttributes();for(let N in j)if(j[N].location>=0){let le=V[N];le===void 0&&(N==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),N==="instanceColor"&&A.instanceColor&&(le=A.instanceColor));let re={};re.attribute=le,le&&le.data&&(re.data=le.data),L[N]=re,G++}s.attributes=L,s.attributesNum=G,s.index=z}function x(){let A=s.newAttributes;for(let I=0,D=A.length;I<D;I++)A[I]=0}function m(A){p(A,0)}function p(A,I){let D=s.newAttributes,z=s.enabledAttributes,L=s.attributeDivisors;D[A]=1,z[A]===0&&(i.enableVertexAttribArray(A),z[A]=1),L[A]!==I&&(i.vertexAttribDivisor(A,I),L[A]=I)}function _(){let A=s.newAttributes,I=s.enabledAttributes;for(let D=0,z=I.length;D<z;D++)I[D]!==A[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function y(A,I,D,z,L,V,G){G===!0?i.vertexAttribIPointer(A,I,D,L,V):i.vertexAttribPointer(A,I,D,z,L,V)}function v(A,I,D,z){x();let L=z.attributes,V=D.getAttributes(),G=I.defaultAttributeValues;for(let j in V){let N=V[j];if(N.location>=0){let Q=L[j];if(Q===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let le=Q.normalized,re=Q.itemSize,we=e.get(Q);if(we===void 0)continue;let qe=we.buffer,ot=we.type,je=we.bytesPerElement,$=ot===i.INT||ot===i.UNSIGNED_INT||Q.gpuType===Ya;if(Q.isInterleavedBufferAttribute){let ee=Q.data,k=ee.stride,te=Q.offset;if(ee.isInstancedInterleavedBuffer){for(let ie=0;ie<N.locationSize;ie++)p(N.location+ie,ee.meshPerAttribute);A.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<N.locationSize;ie++)m(N.location+ie);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ie=0;ie<N.locationSize;ie++)y(N.location+ie,re/N.locationSize,ot,le,k*je,(te+re/N.locationSize*ie)*je,$)}else{if(Q.isInstancedBufferAttribute){for(let ee=0;ee<N.locationSize;ee++)p(N.location+ee,Q.meshPerAttribute);A.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ee=0;ee<N.locationSize;ee++)m(N.location+ee);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ee=0;ee<N.locationSize;ee++)y(N.location+ee,re/N.locationSize,ot,le,re*je,re/N.locationSize*ee*je,$)}}else if(G!==void 0){let le=G[j];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(N.location,le);break;case 3:i.vertexAttrib3fv(N.location,le);break;case 4:i.vertexAttrib4fv(N.location,le);break;default:i.vertexAttrib1fv(N.location,le)}}}}_()}function w(){C();for(let A in n){let I=n[A];for(let D in I){let z=I[D];for(let L in z)c(z[L].object),delete z[L];delete I[D]}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let D in I){let z=I[D];for(let L in z)c(z[L].object),delete z[L];delete I[D]}delete n[A.id]}function E(A){for(let I in n){let D=n[I];if(D[A.id]===void 0)continue;let z=D[A.id];for(let L in z)c(z[L].object),delete z[L];delete D[A.id]}}function C(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function x0(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];t.update(h,n,1)}function f(l,c,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)a(l[g],c[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function _0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==On&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==zn&&!C)}function f(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=f(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function v0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Dn,o=new We,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||n!==0||r;return r=d,n=u.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?c(null):l();else{let _=s?0:n,y=_*4,v=p.clippingState||null;f.value=v,v=c(g,d,y,h);for(let w=0;w!==y;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,h,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=f.value,g!==!0||m===null){let p=h+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=h;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function y0(i){let e=new WeakMap;function t(a,o){return o===Wa?a.mapping=Wi:o===Xa&&(a.mapping=Xi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wa||o===Xa)if(e.has(a)){let f=e.get(a).texture;return t(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let l=new ga(f.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Cr=4,Fu=[.125,.215,.35,.446,.526,.582],$i=20,pc=new Fa,Nu=new st,mc=null,gc=0,xc=0,_c=!1,Zi=(1+Math.sqrt(5))/2,Er=1/Zi,Bu=[new F(-Zi,Er,0),new F(Zi,Er,0),new F(-Er,0,Zi),new F(Er,0,Zi),new F(0,Zi,-Er),new F(0,Zi,Er),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],M0=new F,Io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=M0}=s;mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mc,gc,xc),this._renderer.xr.enabled=_c,e.scissorTest=!1,Ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ar,format:xn,colorSpace:Oi,depthBuffer:!1},r=Ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S0(s)),this._blurMaterial=b0(s,e,t)}return r}_compileMaterial(e){let t=new en(this._lodPlanes[0],e);this._renderer.compile(t,pc)}_sceneToCubeUV(e,t,n,r,s){let f=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Nu),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new ki({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new en(new Fn,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Nu),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(f.up.set(0,l[y],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x+c[y],s.y,s.z)):v===1?(f.up.set(0,0,l[y]),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y+c[y],s.z)):(f.up.set(0,l[y],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y,s.z+c[y]));let w=this._cubeSize;Ro(r,v*w,y>2?w:0,w,w),u.setRenderTarget(r),p&&u.render(m,f),u.render(e,f)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Wi||e.mapping===Xi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new en(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let f=this._cubeSize;Ro(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(a,pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bu[(r-s-1)%Bu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let f=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new en(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*$i-1),x=s/g,m=isFinite(s)?1+Math.floor(c*x):$i;m>$i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let p=[],_=0;for(let E=0;E<$i;++E){let C=E/x,S=Math.exp(-C*C/2);p.push(S),E===0?_+=S:E<m&&(_+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[r],w=3*v*(r>y-Cr?r-y+Cr:0),b=4*(this._cubeSize-v);Ro(t,w,b,3*v,2*v),f.setRenderTarget(t),f.render(u,pc)}};function S0(i){let e=[],t=[],n=[],r=i,s=i-Cr+1+Fu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let f=1/o;a>i-Cr?f=Fu[a-i+Cr-1]:a===0&&(f=0),n.push(f);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],h=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*h),y=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let b=0;b<h;b++){let E=b%3*2/3-1,C=b>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(S,x*g*b),y.set(d,m*g*b);let A=[b,b,b,b,b,b];v.set(A,p*g*b)}let w=new Yt;w.setAttribute("position",new qt(_,x)),w.setAttribute("uv",new qt(y,m)),w.setAttribute("faceIndex",new qt(v,p)),e.push(w),r>Cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ou(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function b0(i,e,t){let n=new Float32Array($i),r=new F(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function zu(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ku(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Cc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function A0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let f=o.mapping,l=f===Wa||f===Xa,c=f===Wi||f===Xi;if(l||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Io(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let h=o.image;return l&&h&&h.height>0||c&&h&&r(h)?(t===null&&(t=new Io(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let f=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&f++;return f===l}function s(o){let f=o.target;f.removeEventListener("dispose",s);let l=e.get(f);l!==void 0&&(e.delete(f),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function w0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function T0(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function f(u){let d=u.attributes;for(let h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(u){let d=[],h=u.index,g=u.attributes.position,x=0;if(h!==null){let _=h.array;x=h.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],b=_[y+1],E=_[y+2];d.push(w,b,b,E,E,w)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,b=y+1,E=y+2;d.push(w,b,b,E,E,w)}}else return;let m=new(lc(d)?es:Qr)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function c(u){let d=s.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:f,getWireframeAttribute:c}}function E0(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function f(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function l(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,d*a,g),t.update(h,n,g))}function c(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function u(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*x[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function C0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function R0(i,e,t){let n=new WeakMap,r=new Ct;function s(a,o,f){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*w*4*u),E=new jr(b,v,w,u);E.type=zn,E.needsUpdate=!0;let C=y*4;for(let A=0;A<u;A++){let I=m[A],D=p[A],z=_[A],L=v*w*4*A;for(let V=0;V<I.count;V++){let G=V*C;h===!0&&(r.fromBufferAttribute(I,V),b[L+G+0]=r.x,b[L+G+1]=r.y,b[L+G+2]=r.z,b[L+G+3]=0),g===!0&&(r.fromBufferAttribute(D,V),b[L+G+4]=r.x,b[L+G+5]=r.y,b[L+G+6]=r.z,b[L+G+7]=0),x===!0&&(r.fromBufferAttribute(z,V),b[L+G+8]=r.x,b[L+G+9]=r.y,b[L+G+10]=r.z,b[L+G+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:E,size:new Be(v,w)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=o.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",l)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function P0(i,e,t,n){let r=new WeakMap;function s(f){let l=n.render.frame,c=f.geometry,u=e.get(f,c);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==l&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,l))),f.isSkinnedMesh){let d=f.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(f){let l=f.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var sd=new Qt,Vu=new ss(1,1),ad=new jr,od=new pa,ld=new ns,Hu=[],Gu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Hu[r];if(s===void 0&&(s=new Float32Array(r),Hu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lo(i,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function F0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),Ft(t,n)}}function N0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Ft(t,n)}}function B0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Ft(t,n)}}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function H0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function q0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Vu.compareFunction=ac,s=Vu):s=sd,t.setTexture2D(e||s,r)}function Y0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||od,r)}function J0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ld,r)}function Z0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ad,r)}function $0(i){switch(i){case 5126:return I0;case 35664:return D0;case 35665:return L0;case 35666:return U0;case 35674:return F0;case 35675:return N0;case 35676:return B0;case 5124:case 35670:return O0;case 35667:case 35671:return z0;case 35668:case 35672:return k0;case 35669:case 35673:return V0;case 5125:return H0;case 36294:return G0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return Z0}}function j0(i,e){i.uniform1fv(this.addr,e)}function K0(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Q0(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function eg(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function tg(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ng(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ig(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rg(i,e){i.uniform1iv(this.addr,e)}function sg(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function og(i,e){i.uniform4iv(this.addr,e)}function lg(i,e){i.uniform1uiv(this.addr,e)}function cg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function ug(i,e){i.uniform4uiv(this.addr,e)}function dg(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||sd,s[a])}function hg(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||od,s[a])}function pg(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ld,s[a])}function mg(i,e,t){let n=this.cache,r=e.length,s=Lo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ad,s[a])}function gg(i){switch(i){case 5126:return j0;case 35664:return K0;case 35665:return Q0;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return fg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$0(t.type)}},Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}},Sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Yu(i,e){i.seq.push(e),i.map[e.id]=e}function xg(i,e,t){let n=i.name,r=n.length;for(vc.lastIndex=0;;){let s=vc.exec(n),a=vc.lastIndex,o=s[1],f=s[2]==="]",l=s[3];if(f&&(o=o|0),l===void 0||l==="["&&a+2===r){Yu(t,l===void 0?new yc(o,i,e):new Mc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Sc(o),Yu(t,u)),t=u}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);xg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _g=37297,vg=0;function yg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zu=new We;function Mg(i){tt._getMatrix(Zu,tt.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+yg(i.getShaderSource(e),o)}else return s}function Sg(i,e){let t=Mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bg(i,e){let t;switch(e){case uu:t="Linear";break;case du:t="Reinhard";break;case hu:t="Cineon";break;case pu:t="ACESFilmic";break;case gu:t="AgX";break;case xu:t="Neutral";break;case mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Po=new F;function Ag(){tt.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ys(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(Cg,Pg)}var Rg=new Map;function Pg(i,e){let t=Ze[e];if(t===void 0){let n=Rg.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bc(t)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(Ig,Dg)}function Dg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ed(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ug(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function Ng(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case cu:e="ENVMAP_BLENDING_MIX";break;case fu:e="ENVMAP_BLENDING_ADD";break}return e}function Bg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Og(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,f=Lg(t),l=Ug(t),c=Fg(t),u=Ng(t),d=Bg(t),h=wg(t),g=Tg(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ri?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Sg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=bc(a),a=ju(a,t),a=Ku(a,t),o=bc(o),o=ju(o,t),o=Ku(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+a,v=_+p+o,w=Ju(r,r.VERTEX_SHADER,y),b=Ju(r,r.FRAGMENT_SHADER,v);r.attachShader(x,w),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(w)||"",L=r.getShaderInfoLog(b)||"",V=D.trim(),G=z.trim(),j=L.trim(),N=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,b);else{let le=$u(r,w,"vertex"),re=$u(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+le+`
`+re)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||j==="")&&(Q=!1);Q&&(I.diagnostics={runnable:N,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(w),r.deleteShader(b),C=new Rr(r,x),S=Eg(r,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(x,_g)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var zg=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=zg++,this.code=e,this.usedTimes=0}};function kg(i,e,t,n,r,s,a){let o=new Mr,f=new Ac,l=new Set,c=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,A,I,D,z){let L=D.fog,V=z.geometry,G=S.isMeshStandardMaterial?D.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),N=j&&j.mapping===hs?j.image.height:null,Q=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=le!==void 0?le.length:0,we=0;V.morphAttributes.position!==void 0&&(we=1),V.morphAttributes.normal!==void 0&&(we=2),V.morphAttributes.color!==void 0&&(we=3);let qe,ot,je,$;if(Q){let lt=kn[Q];qe=lt.vertexShader,ot=lt.fragmentShader}else qe=S.vertexShader,ot=S.fragmentShader,f.update(S),je=f.getVertexShaderID(S),$=f.getFragmentShaderID(S);let ee=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),te=z.isInstancedMesh===!0,ie=z.isBatchedMesh===!0,he=!!S.map,He=!!S.matcap,P=!!j,Ge=!!S.aoMap,De=!!S.lightMap,ae=!!S.bumpMap,ue=!!S.normalMap,Qe=!!S.displacementMap,ge=!!S.emissiveMap,ze=!!S.metalnessMap,wt=!!S.roughnessMap,mt=S.anisotropy>0,R=S.clearcoat>0,M=S.dispersion>0,H=S.iridescence>0,J=S.sheen>0,ne=S.transmission>0,q=mt&&!!S.anisotropyMap,Le=R&&!!S.clearcoatMap,de=R&&!!S.clearcoatNormalMap,Re=R&&!!S.clearcoatRoughnessMap,Pe=H&&!!S.iridescenceMap,ce=H&&!!S.iridescenceThicknessMap,ve=J&&!!S.sheenColorMap,ke=J&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,xe=!!S.specularColorMap,Ye=!!S.specularIntensityMap,U=ne&&!!S.transmissionMap,fe=ne&&!!S.thicknessMap,pe=!!S.gradientMap,Se=!!S.alphaMap,se=S.alphaTest>0,K=!!S.alphaHash,Te=!!S.extensions,Xe=ri;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let gt={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:qe,fragmentShader:ot,defines:S.defines,customVertexShaderID:je,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ie,batchingColor:ie&&z._colorsTexture!==null,instancing:te,instancingColor:te&&z.instanceColor!==null,instancingMorph:te&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Oi,alphaToCoverage:!!S.alphaToCoverage,map:he,matcap:He,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:N,aoMap:Ge,lightMap:De,bumpMap:ae,normalMap:ue,displacementMap:d&&Qe,emissiveMap:ge,normalMapObjectSpace:ue&&S.normalMapType===Su,normalMapTangentSpace:ue&&S.normalMapType===Mu,metalnessMap:ze,roughnessMap:wt,anisotropy:mt,anisotropyMap:q,clearcoat:R,clearcoatMap:Le,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:M,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:ve,sheenRoughnessMap:ke,specularMap:Ie,specularColorMap:xe,specularIntensityMap:Ye,transmission:ne,transmissionMap:U,thicknessMap:fe,gradientMap:pe,opaque:S.transparent===!1&&S.blending===Ni&&S.alphaToCoverage===!1,alphaMap:Se,alphaTest:se,alphaHash:K,combine:S.combine,mapUv:he&&x(S.map.channel),aoMapUv:Ge&&x(S.aoMap.channel),lightMapUv:De&&x(S.lightMap.channel),bumpMapUv:ae&&x(S.bumpMap.channel),normalMapUv:ue&&x(S.normalMap.channel),displacementMapUv:Qe&&x(S.displacementMap.channel),emissiveMapUv:ge&&x(S.emissiveMap.channel),metalnessMapUv:ze&&x(S.metalnessMap.channel),roughnessMapUv:wt&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:Le&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(S.sheenRoughnessMap.channel),specularMapUv:Ie&&x(S.specularMap.channel),specularColorMapUv:xe&&x(S.specularColorMap.channel),specularIntensityMapUv:Ye&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:fe&&x(S.thicknessMap.channel),alphaMapUv:Se&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||mt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(he||Se),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:k,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:we,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:he&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)A.push(I),A.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(A,S),y(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function _(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function y(S,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),A.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let A=g[S.type],I;if(A){let D=kn[A];I=Lu.clone(D.uniforms)}else I=S.uniforms;return I}function w(S,A){let I;for(let D=0,z=c.length;D<z;D++){let L=c[D];if(L.cacheKey===A){I=L,++I.usedTimes;break}}return I===void 0&&(I=new Og(i,A,S,s),c.push(I)),I}function b(S){if(--S.usedTimes===0){let A=c.indexOf(S);c[A]=c[c.length-1],c.pop(),S.destroy()}}function E(S){f.remove(S)}function C(){f.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:C}}function Vg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,f){i.get(a)[o]=f}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,h,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:h,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,h,g,x,m){let p=a(u,d,h,g,x,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function f(u,d,h,g,x,m){let p=a(u,d,h,g,x,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Hg),n.length>1&&n.sort(d||td),r.length>1&&r.sort(d||td)}function c(){for(let u=e,d=i.length;u<d;u++){let h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:f,finish:c,sort:l}}function Gg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new nd,i.set(n,[a])):r>=s.length?(a=new nd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new st};break;case"SpotLight":t={position:new F,direction:new F,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jg(i){let e=new Wg,t=Xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new yt,a=new yt;function o(l){let c=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,w=0,b=0,E=0;l.sort(Yg);for(let S=0,A=l.length;S<A;S++){let I=l[S],D=I.color,z=I.intensity,L=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=D.r*z,u+=D.g*z,d+=D.b*z;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],z);E++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,N=t.get(I);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=V,n.directionalShadowMatrix[h]=I.shadow.matrix,_++}n.directional[h]=G,h++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(D).multiplyScalar(z),G.distance=L,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=V,v++}x++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(D).multiplyScalar(z),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let j=I.shadow,N=t.get(I);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,N.shadowCameraNear=j.camera.near,N.shadowCameraFar=j.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(z),G.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=h,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=E,n.version=qg++)}function f(l,c){let u=0,d=0,h=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:f,state:n}}function id(i){let e=new Jg(i),t=[],n=[];function r(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function f(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:f,pushLight:s,pushShadow:a}}function Zg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new id(i),e.set(r,[o])):s>=a.length?(o=new id(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Kg(i,e,t){let n=new Vi,r=new Be,s=new Be,a=new Ct,o=new Aa({depthPacking:yu}),f=new wa,l={},c=t.maxTextureSize,u={[ei]:Jt,[Jt]:ei,[gn]:gn},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:$g,fragmentShader:jg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new en(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(b,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==Bn&&this.type===Bn,L=p===Bn&&this.type!==Bn;for(let V=0,G=b.length;V<G;V++){let j=b[V],N=j.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Q=N.getFrameExtents();if(r.multiply(Q),s.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/Q.x),r.x=s.x*Q.x,N.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/Q.y),r.y=s.y*Q.y,N.mapSize.y=s.y)),N.map===null||z===!0||L===!0){let re=this.type!==Bn?{minFilter:hn,magFilter:hn}:{};N.map!==null&&N.map.dispose(),N.map=new Ln(r.x,r.y,re),N.map.texture.name=j.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let le=N.getViewportCount();for(let re=0;re<le;re++){let we=N.getViewport(re);a.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),D.viewport(a),N.updateMatrices(j,re),n=N.getFrustum(),v(E,C,N.camera,j,this.type)}N.isPointLightShadow!==!0&&this.type===Bn&&_(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,A,I)};function _(b,E){let C=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ln(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,d,x,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,h,x,null)}function y(b,E,C,S){let A=null,I=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=C.isPointLight===!0?f:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=A.uuid,z=E.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let V=L[z];V===void 0&&(V=A.clone(),L[z]=V,E.addEventListener("dispose",w)),A=V}if(A.visible=E.visible,A.wireframe=E.wireframe,S===Bn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:u[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=C}return A}function v(b,E,C,S,A){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Bn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let z=e.update(b),L=b.material;if(Array.isArray(L)){let V=z.groups;for(let G=0,j=V.length;G<j;G++){let N=V[G],Q=L[N.materialIndex];if(Q&&Q.visible){let le=y(b,Q,S,A);b.onBeforeShadow(i,b,E,C,z,le,N),i.renderBufferDirect(C,null,z,le,b,N),b.onAfterShadow(i,b,E,C,z,le,N)}}}else if(L.visible){let V=y(b,L,S,A);b.onBeforeShadow(i,b,E,C,z,V,null),i.renderBufferDirect(C,null,z,V,b,null),b.onAfterShadow(i,b,E,C,z,V,null)}}let D=b.children;for(let z=0,L=D.length;z<L;z++)v(D[z],E,C,S,A)}function w(b){b.target.removeEventListener("dispose",w);for(let C in l){let S=l[C],A=b.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}var Qg={[Ba]:Oa,[za]:Ha,[ka]:Ga,[Bi]:Va,[Oa]:Ba,[Ha]:za,[Ga]:ka,[Va]:Bi};function ex(i,e){function t(){let U=!1,fe=new Ct,pe=null,Se=new Ct(0,0,0,0);return{setMask:function(se){pe!==se&&!U&&(i.colorMask(se,se,se,se),pe=se)},setLocked:function(se){U=se},setClear:function(se,K,Te,Xe,gt){gt===!0&&(se*=Xe,K*=Xe,Te*=Xe),fe.set(se,K,Te,Xe),Se.equals(fe)===!1&&(i.clearColor(se,K,Te,Xe),Se.copy(fe))},reset:function(){U=!1,pe=null,Se.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,pe=null,Se=null,se=null;return{setReversed:function(K){if(fe!==K){let Te=e.get("EXT_clip_control");K?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),fe=K;let Xe=se;se=null,this.setClear(Xe)}},getReversed:function(){return fe},setTest:function(K){K?ee(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(K){pe!==K&&!U&&(i.depthMask(K),pe=K)},setFunc:function(K){if(fe&&(K=Qg[K]),Se!==K){switch(K){case Ba:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=K}},setLocked:function(K){U=K},setClear:function(K){se!==K&&(fe&&(K=1-K),i.clearDepth(K),se=K)},reset:function(){U=!1,pe=null,Se=null,se=null,fe=!1}}}function r(){let U=!1,fe=null,pe=null,Se=null,se=null,K=null,Te=null,Xe=null,gt=null;return{setTest:function(lt){U||(lt?ee(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(lt){fe!==lt&&!U&&(i.stencilMask(lt),fe=lt)},setFunc:function(lt,Yn,In){(pe!==lt||Se!==Yn||se!==In)&&(i.stencilFunc(lt,Yn,In),pe=lt,Se=Yn,se=In)},setOp:function(lt,Yn,In){(K!==lt||Te!==Yn||Xe!==In)&&(i.stencilOp(lt,Yn,In),K=lt,Te=Yn,Xe=In)},setLocked:function(lt){U=lt},setClear:function(lt){gt!==lt&&(i.clearStencil(lt),gt=lt)},reset:function(){U=!1,fe=null,pe=null,Se=null,se=null,K=null,Te=null,Xe=null,gt=null}}}let s=new t,a=new n,o=new r,f=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,w=null,b=null,E=new st(0,0,0),C=0,S=!1,A=null,I=null,D=null,z=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=j>=1):N.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=j>=2);let Q=null,le={},re=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),qe=new Ct().fromArray(re),ot=new Ct().fromArray(we);function je(U,fe,pe,Se){let se=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<pe;Te++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(fe+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return K}let $={};$[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Bi),ae(!1),ue(Xl),ee(i.CULL_FACE),Ge(ii);function ee(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function k(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function te(U,fe){return u[U]!==fe?(i.bindFramebuffer(U,fe),u[U]=fe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function ie(U,fe){let pe=h,Se=!1;if(U){pe=d.get(fe),pe===void 0&&(pe=[],d.set(fe,pe));let se=U.textures;if(pe.length!==se.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Te=se.length;K<Te;K++)pe[K]=i.COLOR_ATTACHMENT0+K;pe.length=se.length,Se=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(pe)}function he(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let He={[vi]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};He[Jf]=i.MIN,He[Zf]=i.MAX;let P={[$f]:i.ZERO,[jf]:i.ONE,[Kf]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[nu]:i.DST_COLOR,[eu]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[iu]:i.ONE_MINUS_DST_COLOR,[tu]:i.ONE_MINUS_DST_ALPHA,[su]:i.CONSTANT_COLOR,[au]:i.ONE_MINUS_CONSTANT_COLOR,[ou]:i.CONSTANT_ALPHA,[lu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(U,fe,pe,Se,se,K,Te,Xe,gt,lt){if(U===ii){x===!0&&(k(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),U!==Xf){if(U!==m||lt!==S){if((p!==vi||v!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,v=vi),lt)switch(U){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,w=null,b=null,E.set(0,0,0),C=0,m=U,S=lt}return}se=se||fe,K=K||pe,Te=Te||Se,(fe!==p||se!==v)&&(i.blendEquationSeparate(He[fe],He[se]),p=fe,v=se),(pe!==_||Se!==y||K!==w||Te!==b)&&(i.blendFuncSeparate(P[pe],P[Se],P[K],P[Te]),_=pe,y=Se,w=K,b=Te),(Xe.equals(E)===!1||gt!==C)&&(i.blendColor(Xe.r,Xe.g,Xe.b,gt),E.copy(Xe),C=gt),m=U,S=!1}function De(U,fe){U.side===gn?k(i.CULL_FACE):ee(i.CULL_FACE);let pe=U.side===Jt;fe&&(pe=!pe),ae(pe),U.blending===Ni&&U.transparent===!1?Ge(ii):Ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let Se=U.stencilWrite;o.setTest(Se),Se&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){A!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),A=U)}function ue(U){U!==Hf?(ee(i.CULL_FACE),U!==I&&(U===Xl?i.cullFace(i.BACK):U===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),I=U}function Qe(U){U!==D&&(G&&i.lineWidth(U),D=U)}function ge(U,fe,pe){U?(ee(i.POLYGON_OFFSET_FILL),(z!==fe||L!==pe)&&(i.polygonOffset(fe,pe),z=fe,L=pe)):k(i.POLYGON_OFFSET_FILL)}function ze(U){U?ee(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function wt(U){U===void 0&&(U=i.TEXTURE0+V-1),Q!==U&&(i.activeTexture(U),Q=U)}function mt(U,fe,pe){pe===void 0&&(Q===null?pe=i.TEXTURE0+V-1:pe=Q);let Se=le[pe];Se===void 0&&(Se={type:void 0,texture:void 0},le[pe]=Se),(Se.type!==U||Se.texture!==fe)&&(Q!==pe&&(i.activeTexture(pe),Q=pe),i.bindTexture(U,fe||$[U]),Se.type=U,Se.texture=fe)}function R(){let U=le[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(U){qe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),qe.copy(U))}function ke(U){ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function Ie(U,fe){let pe=l.get(fe);pe===void 0&&(pe=new WeakMap,l.set(fe,pe));let Se=pe.get(U);Se===void 0&&(Se=i.getUniformBlockIndex(fe,U.name),pe.set(U,Se))}function xe(U,fe){let Se=l.get(fe).get(U);f.get(fe)!==Se&&(i.uniformBlockBinding(fe,Se,U.__bindingPointIndex),f.set(fe,Se))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Q=null,le={},u={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,w=null,b=null,E=new st(0,0,0),C=0,S=!1,A=null,I=null,D=null,z=null,L=null,qe.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:k,bindFramebuffer:te,drawBuffers:ie,useProgram:he,setBlending:Ge,setMaterial:De,setFlipSided:ae,setCullFace:ue,setLineWidth:Qe,setPolygonOffset:ge,setScissorTest:ze,activeTexture:wt,bindTexture:mt,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Re,texSubImage2D:J,texSubImage3D:ne,compressedTexSubImage2D:q,compressedTexSubImage3D:Le,scissor:ve,viewport:ke,reset:Ye}}function tx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,c=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return h?new OffscreenCanvas(R,M):$r("canvas")}function x(R,M,H){let J=1,ne=mt(R);if((ne.width>H||ne.height>H)&&(J=H/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(J*ne.width),Le=Math.floor(J*ne.height);u===void 0&&(u=g(q,Le));let de=M?g(q,Le):u;return de.width=q,de.height=Le,de.getContext("2d").drawImage(R,0,0,q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+q+"x"+Le+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,M,H,J,ne=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),M===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let Le=ne?Jr:tt.getTransfer(J);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=Le===ft?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(R,M){let H;return R?M===null||M===wi||M===wr?H=i.DEPTH24_STENCIL8:M===zn?H=i.DEPTH32F_STENCIL8:M===br&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wi||M===wr?H=i.DEPTH_COMPONENT24:M===zn?H=i.DEPTH_COMPONENT32F:M===br&&(H=i.DEPTH_COMPONENT16),H}function w(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==En?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function b(R){let M=R.target;M.removeEventListener("dispose",b),C(M),M.isVideoTexture&&c.delete(M)}function E(R){let M=R.target;M.removeEventListener("dispose",E),A(M)}function C(R){let M=n.get(R);if(M.__webglInit===void 0)return;let H=R.source,J=d.get(H);if(J){let ne=J[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(R),Object.keys(J).length===0&&d.delete(H)}n.remove(R)}function S(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let H=R.source,J=d.get(H);delete J[M.__cacheKey],a.memory.textures--}function A(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ne=0;ne<M.__webglFramebuffer[J].length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[J][ne]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=R.textures;for(let J=0,ne=H.length;J<ne;J++){let q=n.get(H[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(R)}let I=0;function D(){I=0}function z(){let R=I;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function L(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function V(R,M){let H=n.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function G(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function j(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function N(R,M){let H=n.get(R);if(R.version>0&&H.__version!==R.version){ee(H,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let Q={[la]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},le={[hn]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},re={[bu]:i.NEVER,[Ru]:i.ALWAYS,[Au]:i.LESS,[ac]:i.LEQUAL,[wu]:i.EQUAL,[Cu]:i.GEQUAL,[Tu]:i.GREATER,[Eu]:i.NOTEQUAL};function we(R,M){if(M.type===zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===En||M.magFilter===qa||M.magFilter===ps||M.magFilter===Ai||M.minFilter===En||M.minFilter===qa||M.minFilter===ps||M.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,le[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==ps&&M.minFilter!==Ai||M.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function qe(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",b));let J=M.source,ne=d.get(J);ne===void 0&&(ne={},d.set(J,ne));let q=L(M);if(q!==R.__cacheKey){ne[q]===void 0&&(ne[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[q].usedTimes++;let Le=ne[R.__cacheKey];Le!==void 0&&(ne[R.__cacheKey].usedTimes--,Le.usedTimes===0&&S(M)),R.__cacheKey=q,R.__webglTexture=ne[q].texture}return H}function ot(R,M,H){return Math.floor(Math.floor(R/H)/M)}function je(R,M,H,J){let q=R.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,J,M.data);else{q.sort((ce,ve)=>ce.start-ve.start);let Le=0;for(let ce=1;ce<q.length;ce++){let ve=q[Le],ke=q[ce],Ie=ve.start+ve.count,xe=ot(ke.start,M.width,4),Ye=ot(ve.start,M.width,4);ke.start<=Ie+1&&xe===Ye&&ot(ke.start+ke.count-1,M.width,4)===xe?ve.count=Math.max(ve.count,ke.start+ke.count-ve.start):(++Le,q[Le]=ke)}q.length=Le+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ce=0,ve=q.length;ce<ve;ce++){let ke=q[ce],Ie=Math.floor(ke.start/4),xe=Math.ceil(ke.count/4),Ye=Ie%M.width,U=Math.floor(Ie/M.width),fe=xe,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ye,U,fe,pe,H,J,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function $(R,M,H){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let ne=qe(R,M),q=M.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+H);let Le=n.get(q);if(q.version!==Le.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let de=tt.getPrimaries(tt.workingColorSpace),Re=M.colorSpace===si?null:tt.getPrimaries(M.colorSpace),Pe=M.colorSpace===si||de===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=x(M.image,!1,r.maxTextureSize);ce=wt(M,ce);let ve=s.convert(M.format,M.colorSpace),ke=s.convert(M.type),Ie=y(M.internalFormat,ve,ke,M.colorSpace,M.isVideoTexture);we(J,M);let xe,Ye=M.mipmaps,U=M.isVideoTexture!==!0,fe=Le.__version===void 0||ne===!0,pe=q.dataReady,Se=w(M,ce);if(M.isDepthTexture)Ie=v(M.format===Tr,M.type),fe&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,ve,ke,null));else if(M.isDataTexture)if(Ye.length>0){U&&fe&&t.texStorage2D(i.TEXTURE_2D,Se,Ie,Ye[0].width,Ye[0].height);for(let se=0,K=Ye.length;se<K;se++)xe=Ye[se],U?pe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,xe.width,xe.height,ve,ke,xe.data):t.texImage2D(i.TEXTURE_2D,se,Ie,xe.width,xe.height,0,ve,ke,xe.data);M.generateMipmaps=!1}else U?(fe&&t.texStorage2D(i.TEXTURE_2D,Se,Ie,ce.width,ce.height),pe&&je(M,ce,ve,ke)):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,ve,ke,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ie,Ye[0].width,Ye[0].height,ce.depth);for(let se=0,K=Ye.length;se<K;se++)if(xe=Ye[se],M.format!==xn)if(ve!==null)if(U){if(pe)if(M.layerUpdates.size>0){let Te=hc(xe.width,xe.height,M.format,M.type);for(let Xe of M.layerUpdates){let gt=xe.data.subarray(Xe*Te/xe.data.BYTES_PER_ELEMENT,(Xe+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Xe,xe.width,xe.height,1,ve,gt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,xe.width,xe.height,ce.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ie,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,xe.width,xe.height,ce.depth,ve,ke,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ie,xe.width,xe.height,ce.depth,0,ve,ke,xe.data)}else{U&&fe&&t.texStorage2D(i.TEXTURE_2D,Se,Ie,Ye[0].width,Ye[0].height);for(let se=0,K=Ye.length;se<K;se++)xe=Ye[se],M.format!==xn?ve!==null?U?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ie,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,xe.width,xe.height,ve,ke,xe.data):t.texImage2D(i.TEXTURE_2D,se,Ie,xe.width,xe.height,0,ve,ke,xe.data)}else if(M.isDataArrayTexture)if(U){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ie,ce.width,ce.height,ce.depth),pe)if(M.layerUpdates.size>0){let se=hc(ce.width,ce.height,M.format,M.type);for(let K of M.layerUpdates){let Te=ce.data.subarray(K*se/ce.data.BYTES_PER_ELEMENT,(K+1)*se/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ce.width,ce.height,1,ve,ke,Te)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,ke,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,ve,ke,ce.data);else if(M.isData3DTexture)U?(fe&&t.texStorage3D(i.TEXTURE_3D,Se,Ie,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,ke,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,ve,ke,ce.data);else if(M.isFramebufferTexture){if(fe)if(U)t.texStorage2D(i.TEXTURE_2D,Se,Ie,ce.width,ce.height);else{let se=ce.width,K=ce.height;for(let Te=0;Te<Se;Te++)t.texImage2D(i.TEXTURE_2D,Te,Ie,se,K,0,ve,ke,null),se>>=1,K>>=1}}else if(Ye.length>0){if(U&&fe){let se=mt(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Se,Ie,se.width,se.height)}for(let se=0,K=Ye.length;se<K;se++)xe=Ye[se],U?pe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ve,ke,xe):t.texImage2D(i.TEXTURE_2D,se,Ie,ve,ke,xe);M.generateMipmaps=!1}else if(U){if(fe){let se=mt(ce);t.texStorage2D(i.TEXTURE_2D,Se,Ie,se.width,se.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,ke,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ie,ve,ke,ce);m(M)&&p(J),Le.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ee(R,M,H){if(M.image.length!==6)return;let J=qe(R,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let q=n.get(ne);if(ne.version!==q.__version||J===!0){t.activeTexture(i.TEXTURE0+H);let Le=tt.getPrimaries(tt.workingColorSpace),de=M.colorSpace===si?null:tt.getPrimaries(M.colorSpace),Re=M.colorSpace===si||Le===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let K=0;K<6;K++)!Pe&&!ce?ve[K]=x(M.image[K],!0,r.maxCubemapSize):ve[K]=ce?M.image[K].image:M.image[K],ve[K]=wt(M,ve[K]);let ke=ve[0],Ie=s.convert(M.format,M.colorSpace),xe=s.convert(M.type),Ye=y(M.internalFormat,Ie,xe,M.colorSpace),U=M.isVideoTexture!==!0,fe=q.__version===void 0||J===!0,pe=ne.dataReady,Se=w(M,ke);we(i.TEXTURE_CUBE_MAP,M);let se;if(Pe){U&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,ke.width,ke.height);for(let K=0;K<6;K++){se=ve[K].mipmaps;for(let Te=0;Te<se.length;Te++){let Xe=se[Te];M.format!==xn?Ie!==null?U?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,Xe.width,Xe.height,Ie,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,Ye,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,Xe.width,Xe.height,Ie,xe,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,Ye,Xe.width,Xe.height,0,Ie,xe,Xe.data)}}}else{if(se=M.mipmaps,U&&fe){se.length>0&&Se++;let K=mt(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(ce){U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve[K].width,ve[K].height,Ie,xe,ve[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,ve[K].width,ve[K].height,0,Ie,xe,ve[K].data);for(let Te=0;Te<se.length;Te++){let gt=se[Te].image[K].image;U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,gt.width,gt.height,Ie,xe,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,Ye,gt.width,gt.height,0,Ie,xe,gt.data)}}else{U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ie,xe,ve[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,Ie,xe,ve[K]);for(let Te=0;Te<se.length;Te++){let Xe=se[Te];U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,Ie,xe,Xe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,Ye,Ie,xe,Xe.image[K])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),q.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function k(R,M,H,J,ne,q){let Le=s.convert(H.format,H.colorSpace),de=s.convert(H.type),Re=y(H.internalFormat,Le,de,H.colorSpace),Pe=n.get(M),ce=n.get(H);if(ce.__renderTarget=M,!Pe.__hasExternalTextures){let ve=Math.max(1,M.width>>q),ke=Math.max(1,M.height>>q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,q,Re,ve,ke,M.depth,0,Le,de,null):t.texImage2D(ne,q,Re,ve,ke,0,Le,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ne,ce.__webglTexture,0,Qe(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ne,ce.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let J=M.depthTexture,ne=J&&J.isDepthTexture?J.type:null,q=v(M.stencilBuffer,ne),Le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Qe(M);ge(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,q,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,R)}else{let J=M.textures;for(let ne=0;ne<J.length;ne++){let q=J[ne],Le=s.convert(q.format,q.colorSpace),de=s.convert(q.type),Re=y(q.internalFormat,Le,de,q.colorSpace),Pe=Qe(M);H&&ge(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Re,M.width,M.height):ge(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Re,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);let ne=J.__webglTexture,q=Qe(M);if(M.depthTexture.format===xr)ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(M.depthTexture.format===Tr)ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function he(R){let M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=J}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?ie(M.__webglFramebuffer[0],R):ie(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),te(M.__webglDepthbuffer[J],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),te(M.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(R,M,H){let J=n.get(R);M!==void 0&&k(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&he(R)}function P(R){let M=R.texture,H=n.get(R),J=n.get(M);R.addEventListener("dispose",E);let ne=R.textures,q=R.isWebGLCubeRenderTarget===!0,Le=ne.length>1;if(Le||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let Re=0;Re<M.mipmaps.length;Re++)H.__webglFramebuffer[de][Re]=i.createFramebuffer()}else H.__webglFramebuffer[de]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)H.__webglFramebuffer[de]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Le)for(let de=0,Re=ne.length;de<Re;de++){let Pe=n.get(ne[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let Re=ne[de];H.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let Pe=s.convert(Re.format,Re.colorSpace),ce=s.convert(Re.type),ve=y(Re.internalFormat,Pe,ce,Re.colorSpace,R.isXRRenderTarget===!0),ke=Qe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ve,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,H.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),te(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),we(i.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)k(H.__webglFramebuffer[de][Re],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else k(H.__webglFramebuffer[de],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let de=0,Re=ne.length;de<Re;de++){let Pe=ne[de],ce=n.get(Pe),ve=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ce.__webglTexture),we(ve,Pe),k(H.__webglFramebuffer,R,Pe,i.COLOR_ATTACHMENT0+de,ve,0),m(Pe)&&p(ve)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),we(de,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)k(H.__webglFramebuffer[Re],R,M,i.COLOR_ATTACHMENT0,de,Re);else k(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,de,0);m(M)&&p(de),t.unbindTexture()}R.depthBuffer&&he(R)}function Ge(R){let M=R.textures;for(let H=0,J=M.length;H<J;H++){let ne=M[H];if(m(ne)){let q=_(R),Le=n.get(ne).__webglTexture;t.bindTexture(q,Le),p(q),t.unbindTexture()}}}let De=[],ae=[];function ue(R){if(R.samples>0){if(ge(R)===!1){let M=R.textures,H=R.width,J=R.height,ne=i.COLOR_BUFFER_BIT,q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(R),de=M.length>1;if(de)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Re=R.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ce=n.get(M[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,ne,i.NEAREST),f===!0&&(De.length=0,ae.length=0,De.push(i.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(De.push(q),ae.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ce=n.get(M[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&f){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Qe(R){return Math.min(r.maxSamples,R.samples)}function ge(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(R){let M=a.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function wt(R,M){let H=R.colorSpace,J=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Oi&&H!==si&&(tt.getTransfer(H)===ft?(J!==xn||ne!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=N,this.rebindTextures=He,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ge}function nx(i,e){function t(n,r=si){let s,a=tt.getTransfer(r);if(n===On)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===xn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===sc)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===ms||n===gs||n===xs||n===_s)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_s)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===ro||n===so)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===io||n===ro)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===so)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===fo||n===uo||n===ho||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ao)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===So||n===bo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Mo)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===wo||n===To||n===Eo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ao)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new as(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:ix,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends ti{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",f=1,l=null,c=null,u=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Tc,p={},_=t.getContextAttributes(),y=null,v=null,w=[],b=[],E=new Be,C=null,S=new kt;S.viewport=new Ct;let A=new kt;A.viewport=new Ct;let I=[S,A],D=new Na,z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=w[$];return ee===void 0&&(ee=new Sr,w[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=w[$];return ee===void 0&&(ee=new Sr,w[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=w[$];return ee===void 0&&(ee=new Sr,w[$]=ee),ee.getHandSpace()};function V($){let ee=b.indexOf($.inputSource);if(ee===-1)return;let k=w[ee];k!==void 0&&(k.update($.inputSource,$.frame,l||a),k.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",j);for(let $=0;$<w.length;$++){let ee=b[$];ee!==null&&(b[$]=null,w[$].disconnect(ee))}z=null,L=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),h=null,d=null,u=null,r=null,v=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,te=null,ie=null;_.depth&&(ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=_.stencil?Tr:xr,te=_.stencil?wr:wi);let he={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ln(d.textureWidth,d.textureHeight,{format:xn,type:On,depthTexture:new ss(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ln(h.framebufferWidth,h.framebufferHeight,{format:xn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(f),l=null,a=await r.requestReferenceSpace(o),je.setContext(r),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let ee=0;ee<$.removed.length;ee++){let k=$.removed[ee],te=b.indexOf(k);te>=0&&(b[te]=null,w[te].disconnect(k))}for(let ee=0;ee<$.added.length;ee++){let k=$.added[ee],te=b.indexOf(k);if(te===-1){for(let he=0;he<w.length;he++)if(he>=b.length){b.push(k),te=he;break}else if(b[he]===null){b[he]=k,te=he;break}if(te===-1)break}let ie=w[te];ie&&ie.connect(k)}}let N=new F,Q=new F;function le($,ee,k){N.setFromMatrixPosition(ee.matrixWorld),Q.setFromMatrixPosition(k.matrixWorld);let te=N.distanceTo(Q),ie=ee.projectionMatrix.elements,he=k.projectionMatrix.elements,He=ie[14]/(ie[10]-1),P=ie[14]/(ie[10]+1),Ge=(ie[9]+1)/ie[5],De=(ie[9]-1)/ie[5],ae=(ie[8]-1)/ie[0],ue=(he[8]+1)/he[0],Qe=He*ae,ge=He*ue,ze=te/(-ae+ue),wt=ze*-ae;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(wt),$.translateZ(ze),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ie[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let mt=He+ze,R=P+ze,M=Qe-wt,H=ge+(te-wt),J=Ge*P/R*mt,ne=De*P/R*mt;$.projectionMatrix.makePerspective(M,H,J,ne,mt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function re($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ee=$.near,k=$.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(k=m.depthFar)),D.near=A.near=S.near=ee,D.far=A.far=S.far=k,(z!==D.near||L!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,L=D.far),D.layers.mask=$.layers.mask|6,S.layers.mask=D.layers.mask&3,A.layers.mask=D.layers.mask&5;let te=$.parent,ie=D.cameras;re(D,te);for(let he=0;he<ie.length;he++)re(ie[he],te);ie.length===2?le(D,S,A):D.projectionMatrix.copy(S.projectionMatrix),we($,D,te)};function we($,ee,k){k===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(k.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ua*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return f},this.setFoveation=function($){f=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return p[$]};let qe=null;function ot($,ee){if(c=ee.getViewerPose(l||a),g=ee,c!==null){let k=c.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let te=!1;k.length!==D.cameras.length&&(D.cameras.length=0,te=!0);for(let P=0;P<k.length;P++){let Ge=k[P],De=null;if(h!==null)De=h.getViewport(Ge);else{let ue=u.getViewSubImage(d,Ge);De=ue.viewport,P===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let ae=I[P];ae===void 0&&(ae=new kt,ae.layers.enable(P),ae.viewport=new Ct,I[P]=ae),ae.matrix.fromArray(Ge.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ge.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(De.x,De.y,De.width,De.height),P===0&&(D.matrix.copy(ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),te===!0&&D.cameras.push(ae)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(k[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<k.length;P++){let Ge=k[P].camera;if(Ge){let De=p[Ge];De||(De=new as,p[Ge]=De);let ae=u.getCameraImage(Ge);De.sourceTexture=ae}}}}for(let k=0;k<w.length;k++){let te=b[k],ie=w[k];te!==null&&ie!==void 0&&ie.update(te,ee,l||a)}qe&&qe($,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let je=new rd;je.setAnimationLoop(ot),this.setAnimationLoop=function($){qe=$},this.dispose=function(){}}},Ji=new Un,sx=new yt;function ax(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?f(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function f(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ox(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=c(_),r[_.id]=v,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let b=e.render.frame;s[_.id]!==b&&(d(_),s[_.id]=b)}function c(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),w=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,E=v.length;b<E;b++){let C=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,A=C.length;S<A;S++){let I=C[S];if(h(I,b,S,w)===!0){let D=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],L=0;for(let V=0;V<z.length;V++){let G=z[V],j=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+L,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,v,w){let b=_.value,E=y+"_"+v;if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:w[E]=b.clone(),!0;{let C=w[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(_){let y=_.uniforms,v=0,w=16;for(let E=0,C=y.length;E<C;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,I=S.length;A<I;A++){let D=S[A],z=Array.isArray(D.value)?D.value:[D.value];for(let L=0,V=z.length;L<V;L++){let G=z[L],j=x(G),N=v%w,Q=N%j.boundary,le=N+Q;v+=Q,le!==0&&w-le<j.storage&&(v+=w-le),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}let b=v%w;return b>0&&(v+=w-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:f,update:l,dispose:p}}var Do=class{constructor(e={}){let{canvas:t=Pu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=an;let b=0,E=0,C=null,S=-1,A=null,I=new Ct,D=new Ct,z=null,L=new st(0),V=0,G=t.width,j=t.height,N=1,Q=null,le=null,re=new Ct(0,0,G,j),we=new Ct(0,0,G,j),qe=!1,ot=new Vi,je=!1,$=!1,ee=new yt,k=new F,te=new Ct,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function He(){return C===null?N:1}let P=n;function Ge(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",se,!1),P===null){let B="webgl2";if(P=Ge(B,T),P===null)throw Ge(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let De,ae,ue,Qe,ge,ze,wt,mt,R,M,H,J,ne,q,Le,de,Re,Pe,ce,ve,ke,Ie,xe,Ye;function U(){De=new w0(P),De.init(),Ie=new nx(P,De),ae=new _0(P,De,e,Ie),ue=new ex(P,De),ae.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Qe=new C0(P),ge=new Vg,ze=new tx(P,De,ue,ge,ae,Ie,Qe),wt=new y0(v),mt=new A0(v),R=new Uh(P),xe=new g0(P,R),M=new T0(P,R,Qe,xe),H=new P0(P,M,R,Qe),ce=new R0(P,ae,ze),de=new v0(ge),J=new kg(v,wt,mt,De,ae,xe,de),ne=new ax(v,ge),q=new Gg,Le=new Zg(De),Pe=new m0(v,wt,mt,ue,H,h,f),Re=new Kg(v,H,ae),Ye=new ox(P,Qe,ae,ue),ve=new x0(P,De,Qe),ke=new E0(P,De,Qe),Qe.programs=J.programs,v.capabilities=ae,v.extensions=De,v.properties=ge,v.renderLists=q,v.shadowMap=Re,v.state=ue,v.info=Qe}U();let fe=new Ec(v,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=De.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=De.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(T){T!==void 0&&(N=T,this.setSize(G,j,!1))},this.getSize=function(T){return T.set(G,j)},this.setSize=function(T,B,W=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,j=B,t.width=Math.floor(T*N),t.height=Math.floor(B*N),W===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(G*N,j*N).floor()},this.setDrawingBufferSize=function(T,B,W){G=T,j=B,N=W,t.width=Math.floor(T*W),t.height=Math.floor(B*W),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,B,W,X){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,B,W,X),ue.viewport(I.copy(re).multiplyScalar(N).round())},this.getScissor=function(T){return T.copy(we)},this.setScissor=function(T,B,W,X){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,B,W,X),ue.scissor(D.copy(we).multiplyScalar(N).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(T){ue.setScissorTest(qe=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,W=!0){let X=0;if(T){let O=!1;if(C!==null){let oe=C.texture.format;O=oe===Ka||oe===ja||oe===$a}if(O){let oe=C.texture.type,_e=oe===On||oe===wi||oe===br||oe===wr||oe===Ja||oe===Za,Ae=Pe.getClearColor(),Me=Pe.getClearAlpha(),Oe=Ae.r,Ve=Ae.g,Ue=Ae.b;_e?(g[0]=Oe,g[1]=Ve,g[2]=Ue,g[3]=Me,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Oe,x[1]=Ve,x[2]=Ue,x[3]=Me,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Pe.dispose(),q.dispose(),Le.dispose(),ge.dispose(),wt.dispose(),mt.dispose(),H.dispose(),xe.dispose(),Ye.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",In),fe.removeEventListener("sessionend",hf),Ci.stop()};function pe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Qe.autoReset,B=Re.enabled,W=Re.autoUpdate,X=Re.needsUpdate,O=Re.type;U(),Qe.autoReset=T,Re.enabled=B,Re.autoUpdate=W,Re.needsUpdate=X,Re.type=O}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let B=T.target;B.removeEventListener("dispose",K),Te(B)}function Te(T){Xe(T),ge.remove(T)}function Xe(T){let B=ge.get(T).programs;B!==void 0&&(B.forEach(function(W){J.releaseProgram(W)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,W,X,O,oe){B===null&&(B=ie);let _e=O.isMesh&&O.matrixWorld.determinant()<0,Ae=Ud(T,B,W,X,O);ue.setMaterial(X,_e);let Me=W.index,Oe=1;if(X.wireframe===!0){if(Me=M.getWireframeAttribute(W),Me===void 0)return;Oe=2}let Ve=W.drawRange,Ue=W.attributes.position,Ke=Ve.start*Oe,ut=(Ve.start+Ve.count)*Oe;oe!==null&&(Ke=Math.max(Ke,oe.start*Oe),ut=Math.min(ut,(oe.start+oe.count)*Oe)),Me!==null?(Ke=Math.max(Ke,0),ut=Math.min(ut,Me.count)):Ue!=null&&(Ke=Math.max(Ke,0),ut=Math.min(ut,Ue.count));let Tt=ut-Ke;if(Tt<0||Tt===1/0)return;xe.setup(O,X,Ae,W,Me);let _t,ht=ve;if(Me!==null&&(_t=R.get(Me),ht=ke,ht.setIndex(_t)),O.isMesh)X.wireframe===!0?(ue.setLineWidth(X.wireframeLinewidth*He()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(O.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),ue.setLineWidth(Ne*He()),O.isLineSegments?ht.setMode(P.LINES):O.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else O.isPoints?ht.setMode(P.POINTS):O.isSprite&&ht.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ne=O._multiDrawStarts,Mt=O._multiDrawCounts,rt=O._multiDrawCount,tn=Me?R.get(Me).bytesPerElement:1,ir=ge.get(X).currentProgram.getUniforms();for(let nn=0;nn<rt;nn++)ir.setValue(P,"_gl_DrawID",nn),ht.render(Ne[nn]/tn,Mt[nn])}else if(O.isInstancedMesh)ht.renderInstances(Ke,Tt,O.count);else if(W.isInstancedBufferGeometry){let Ne=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Mt=Math.min(W.instanceCount,Ne);ht.renderInstances(Ke,Tt,Mt)}else ht.render(Ke,Tt)};function gt(T,B,W){T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,Ns(T,B,W),T.side=ei,T.needsUpdate=!0,Ns(T,B,W),T.side=gn):Ns(T,B,W)}this.compile=function(T,B,W=null){W===null&&(W=T),p=Le.get(W),p.init(B),y.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==W&&T.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let oe=O.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let Ae=oe[_e];gt(Ae,W,O),X.add(Ae)}else gt(oe,W,O),X.add(oe)}),p=y.pop(),X},this.compileAsync=function(T,B,W=null){let X=this.compile(T,B,W);return new Promise(O=>{function oe(){if(X.forEach(function(_e){ge.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){O(T);return}setTimeout(oe,10)}De.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let lt=null;function Yn(T){lt&&lt(T)}function In(){Ci.stop()}function hf(){Ci.start()}let Ci=new rd;Ci.setAnimationLoop(Yn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){lt=T,fe.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},fe.addEventListener("sessionstart",In),fe.addEventListener("sessionend",hf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,C),p=Le.get(T,y.length),p.init(B),y.push(p),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ot.setFromProjectionMatrix(ee,wn,B.reversedDepth),$=this.localClippingEnabled,je=de.init(this.clippingPlanes,$),m=q.get(T,_.length),m.init(),_.push(m),fe.enabled===!0&&fe.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&ol(oe,B,-1/0,v.sortObjects)}ol(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,le),he=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,he&&Pe.addToRenderList(m,T),this.info.render.frame++,je===!0&&de.beginShadows();let W=p.state.shadowsArray;Re.render(W,T,B),je===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){let oe=B.cameras;if(O.length>0)for(let _e=0,Ae=oe.length;_e<Ae;_e++){let Me=oe[_e];mf(X,O,T,Me)}he&&Pe.render(T);for(let _e=0,Ae=oe.length;_e<Ae;_e++){let Me=oe[_e];pf(m,T,Me,Me.viewport)}}else O.length>0&&mf(X,O,T,B),he&&Pe.render(T),pf(m,T,B);C!==null&&E===0&&(ze.updateMultisampleRenderTarget(C),ze.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,B),xe.resetDefaultState(),S=-1,A=null,y.pop(),y.length>0?(p=y[y.length-1],je===!0&&de.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ol(T,B,W,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ot.intersectsSprite(T)){X&&te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let _e=H.update(T),Ae=T.material;Ae.visible&&m.push(T,_e,Ae,W,te.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ot.intersectsObject(T))){let _e=H.update(T),Ae=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),te.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),te.copy(_e.boundingSphere.center)),te.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(Ae)){let Me=_e.groups;for(let Oe=0,Ve=Me.length;Oe<Ve;Oe++){let Ue=Me[Oe],Ke=Ae[Ue.materialIndex];Ke&&Ke.visible&&m.push(T,_e,Ke,W,te.z,Ue)}}else Ae.visible&&m.push(T,_e,Ae,W,te.z,null)}}let oe=T.children;for(let _e=0,Ae=oe.length;_e<Ae;_e++)ol(oe[_e],B,W,X)}function pf(T,B,W,X){let O=T.opaque,oe=T.transmissive,_e=T.transparent;p.setupLightsView(W),je===!0&&de.setGlobalState(v.clippingPlanes,W),X&&ue.viewport(I.copy(X)),O.length>0&&Fs(O,B,W),oe.length>0&&Fs(oe,B,W),_e.length>0&&Fs(_e,B,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function mf(T,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?Ar:On,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let oe=p.state.transmissionRenderTarget[X.id],_e=X.viewport||I;oe.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);let Ae=v.getRenderTarget(),Me=v.getActiveCubeFace(),Oe=v.getActiveMipmapLevel();v.setRenderTarget(oe),v.getClearColor(L),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),he&&Pe.render(W);let Ve=v.toneMapping;v.toneMapping=ri;let Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),je===!0&&de.setGlobalState(v.clippingPlanes,X),Fs(T,W,X),ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ut=0,Tt=B.length;ut<Tt;ut++){let _t=B[ut],ht=_t.object,Ne=_t.geometry,Mt=_t.material,rt=_t.group;if(Mt.side===gn&&ht.layers.test(X.layers)){let tn=Mt.side;Mt.side=Jt,Mt.needsUpdate=!0,gf(ht,W,X,Ne,Mt,rt),Mt.side=tn,Mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(ze.updateMultisampleRenderTarget(oe),ze.updateRenderTargetMipmap(oe))}v.setRenderTarget(Ae,Me,Oe),v.setClearColor(L,V),Ue!==void 0&&(X.viewport=Ue),v.toneMapping=Ve}function Fs(T,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let O=0,oe=T.length;O<oe;O++){let _e=T[O],Ae=_e.object,Me=_e.geometry,Oe=_e.group,Ve=_e.material;Ve.allowOverride===!0&&X!==null&&(Ve=X),Ae.layers.test(W.layers)&&gf(Ae,B,W,Me,Ve,Oe)}}function gf(T,B,W,X,O,oe){T.onBeforeRender(v,B,W,X,O,oe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(v,B,W,X,T,oe),O.transparent===!0&&O.side===gn&&O.forceSinglePass===!1?(O.side=Jt,O.needsUpdate=!0,v.renderBufferDirect(W,B,X,O,T,oe),O.side=ei,O.needsUpdate=!0,v.renderBufferDirect(W,B,X,O,T,oe),O.side=gn):v.renderBufferDirect(W,B,X,O,T,oe),T.onAfterRender(v,B,W,X,O,oe)}function Ns(T,B,W){B.isScene!==!0&&(B=ie);let X=ge.get(T),O=p.state.lights,oe=p.state.shadowsArray,_e=O.state.version,Ae=J.getParameters(T,O.state,oe,B,W),Me=J.getProgramCacheKey(Ae),Oe=X.programs;X.environment=T.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(T.isMeshStandardMaterial?mt:wt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",K),Oe=new Map,X.programs=Oe);let Ve=Oe.get(Me);if(Ve!==void 0){if(X.currentProgram===Ve&&X.lightsStateVersion===_e)return _f(T,Ae),Ve}else Ae.uniforms=J.getUniforms(T),T.onBeforeCompile(Ae,v),Ve=J.acquireProgram(Ae,Me),Oe.set(Me,Ve),X.uniforms=Ae.uniforms;let Ue=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=de.uniform),_f(T,Ae),X.needsLights=Nd(T),X.lightsStateVersion=_e,X.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Ve,X.uniformsList=null,Ve}function xf(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function _f(T,B){let W=ge.get(T);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Ud(T,B,W,X,O){B.isScene!==!0&&(B=ie),ze.resetTextureUnits();let oe=B.fog,_e=X.isMeshStandardMaterial?B.environment:null,Ae=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Oi,Me=(X.isMeshStandardMaterial?mt:wt).get(X.envMap||_e),Oe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,ut=!!W.morphAttributes.color,Tt=ri;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=_t!==void 0?_t.length:0,Ne=ge.get(X),Mt=p.state.lights;if(je===!0&&($===!0||T!==A)){let Wt=T===A&&X.id===S;de.setState(X,T,Wt)}let rt=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Mt.state.version||Ne.outputColorSpace!==Ae||O.isBatchedMesh&&Ne.batching===!1||!O.isBatchedMesh&&Ne.batching===!0||O.isBatchedMesh&&Ne.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ne.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ne.instancing===!1||!O.isInstancedMesh&&Ne.instancing===!0||O.isSkinnedMesh&&Ne.skinning===!1||!O.isSkinnedMesh&&Ne.skinning===!0||O.isInstancedMesh&&Ne.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ne.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ne.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ne.instancingMorph===!1&&O.morphTexture!==null||Ne.envMap!==Me||X.fog===!0&&Ne.fog!==oe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==de.numPlanes||Ne.numIntersection!==de.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==Ve||Ne.morphTargets!==Ue||Ne.morphNormals!==Ke||Ne.morphColors!==ut||Ne.toneMapping!==Tt||Ne.morphTargetsCount!==ht)&&(rt=!0):(rt=!0,Ne.__version=X.version);let tn=Ne.currentProgram;rt===!0&&(tn=Ns(X,B,O));let ir=!1,nn=!1,zr=!1,St=tn.getUniforms(),fn=Ne.uniforms;if(ue.useProgram(tn.program)&&(ir=!0,nn=!0,zr=!0),X.id!==S&&(S=X.id,nn=!0),ir||A!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(P,"projectionMatrix",T.projectionMatrix),St.setValue(P,"viewMatrix",T.matrixWorldInverse);let jt=St.map.cameraPosition;jt!==void 0&&jt.setValue(P,k.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&St.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&St.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),A!==T&&(A=T,nn=!0,zr=!0)}if(O.isSkinnedMesh){St.setOptional(P,O,"bindMatrix"),St.setOptional(P,O,"bindMatrixInverse");let Wt=O.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),St.setValue(P,"boneTexture",Wt.boneTexture,ze))}O.isBatchedMesh&&(St.setOptional(P,O,"batchingTexture"),St.setValue(P,"batchingTexture",O._matricesTexture,ze),St.setOptional(P,O,"batchingIdTexture"),St.setValue(P,"batchingIdTexture",O._indirectTexture,ze),St.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&St.setValue(P,"batchingColorTexture",O._colorsTexture,ze));let un=W.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&ce.update(O,W,tn),(nn||Ne.receiveShadow!==O.receiveShadow)&&(Ne.receiveShadow=O.receiveShadow,St.setValue(P,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fn.envMap.value=Me,fn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(fn.envMapIntensity.value=B.environmentIntensity),nn&&(St.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&Fd(fn,zr),oe&&X.fog===!0&&ne.refreshFogUniforms(fn,oe),ne.refreshMaterialUniforms(fn,X,N,j,p.state.transmissionRenderTarget[T.id]),Rr.upload(P,xf(Ne),fn,ze)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Rr.upload(P,xf(Ne),fn,ze),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&St.setValue(P,"center",O.center),St.setValue(P,"modelViewMatrix",O.modelViewMatrix),St.setValue(P,"normalMatrix",O.normalMatrix),St.setValue(P,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Wt=X.uniformsGroups;for(let jt=0,ll=Wt.length;jt<ll;jt++){let Ri=Wt[jt];Ye.update(Ri,tn),Ye.bind(Ri,tn)}}return tn}function Fd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Nd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,W){let X=ge.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ge.get(T.texture).__webglTexture=B,ge.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let W=ge.get(T);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let Bd=P.createFramebuffer();this.setRenderTarget=function(T,B=0,W=0){C=T,b=B,E=W;let X=!0,O=null,oe=!1,_e=!1;if(T){let Me=ge.get(T);if(Me.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(Me.__hasExternalTextures)ze.rebindTextures(T,ge.get(T.texture).__webglTexture,ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(Me.__boundDepthTexture!==Ue){if(Ue!==null&&ge.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(_e=!0);let Ve=ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?O=Ve[B][W]:O=Ve[B],oe=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?O=ge.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[W]:O=Ve,I.copy(T.viewport),D.copy(T.scissor),z=T.scissorTest}else I.copy(re).multiplyScalar(N).floor(),D.copy(we).multiplyScalar(N).floor(),z=qe;if(W!==0&&(O=Bd),ue.bindFramebuffer(P.FRAMEBUFFER,O)&&X&&ue.drawBuffers(T,O),ue.viewport(I),ue.scissor(D),ue.setScissorTest(z),oe){let Me=ge.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,W)}else if(_e){let Me=B;for(let Oe=0;Oe<T.textures.length;Oe++){let Ve=ge.get(T.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,W,Me)}}else if(T!==null&&W!==0){let Me=ge.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(T,B,W,X,O,oe,_e,Ae=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){ue.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Oe=T.textures[Ae],Ve=Oe.format,Ue=Oe.type;if(!ae.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&W>=0&&W<=T.height-O&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae),P.readPixels(B,W,X,O,Ie.convert(Ve),Ie.convert(Ue),oe))}finally{let Oe=C!==null?ge.get(C).__webglFramebuffer:null;ue.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,B,W,X,O,oe,_e,Ae=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(B>=0&&B<=T.width-X&&W>=0&&W<=T.height-O){ue.bindFramebuffer(P.FRAMEBUFFER,Me);let Oe=T.textures[Ae],Ve=Oe.format,Ue=Oe.type;if(!ae.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,oe.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae),P.readPixels(B,W,X,O,Ie.convert(Ve),Ie.convert(Ue),0);let ut=C!==null?ge.get(C).__webglFramebuffer:null;ue.bindFramebuffer(P.FRAMEBUFFER,ut);let Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Iu(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,oe),P.deleteBuffer(Ke),P.deleteSync(Tt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,W=0){let X=Math.pow(2,-W),O=Math.floor(T.image.width*X),oe=Math.floor(T.image.height*X),_e=B!==null?B.x:0,Ae=B!==null?B.y:0;ze.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,_e,Ae,O,oe),ue.unbindTexture()};let Od=P.createFramebuffer(),zd=P.createFramebuffer();this.copyTextureToTexture=function(T,B,W=null,X=null,O=0,oe=null){oe===null&&(O!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=O,O=0):oe=0);let _e,Ae,Me,Oe,Ve,Ue,Ke,ut,Tt,_t=T.isCompressedTexture?T.mipmaps[oe]:T.image;if(W!==null)_e=W.max.x-W.min.x,Ae=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,Ve=W.min.y,Ue=W.isBox3?W.min.z:0;else{let un=Math.pow(2,-O);_e=Math.floor(_t.width*un),Ae=Math.floor(_t.height*un),T.isDataArrayTexture?Me=_t.depth:T.isData3DTexture?Me=Math.floor(_t.depth*un):Me=1,Oe=0,Ve=0,Ue=0}X!==null?(Ke=X.x,ut=X.y,Tt=X.z):(Ke=0,ut=0,Tt=0);let ht=Ie.convert(B.format),Ne=Ie.convert(B.type),Mt;B.isData3DTexture?(ze.setTexture3D(B,0),Mt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Mt=P.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Mt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let rt=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ir=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),zr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue);let St=T.isDataArrayTexture||T.isData3DTexture,fn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let un=ge.get(T),Wt=ge.get(B),jt=ge.get(un.__renderTarget),ll=ge.get(Wt.__renderTarget);ue.bindFramebuffer(P.READ_FRAMEBUFFER,jt.__webglFramebuffer),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let Ri=0;Ri<Me;Ri++)St&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(T).__webglTexture,O,Ue+Ri),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(B).__webglTexture,oe,Tt+Ri)),P.blitFramebuffer(Oe,Ve,_e,Ae,Ke,ut,_e,Ae,P.DEPTH_BUFFER_BIT,P.NEAREST);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||ge.has(T)){let un=ge.get(T),Wt=ge.get(B);ue.bindFramebuffer(P.READ_FRAMEBUFFER,Od),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,zd);for(let jt=0;jt<Me;jt++)St?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,O,Ue+jt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,O),fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.__webglTexture,oe,Tt+jt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wt.__webglTexture,oe),O!==0?P.blitFramebuffer(Oe,Ve,_e,Ae,Ke,ut,_e,Ae,P.COLOR_BUFFER_BIT,P.NEAREST):fn?P.copyTexSubImage3D(Mt,oe,Ke,ut,Tt+jt,Oe,Ve,_e,Ae):P.copyTexSubImage2D(Mt,oe,Ke,ut,Oe,Ve,_e,Ae);ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Mt,oe,Ke,ut,Tt,_e,Ae,Me,ht,Ne,_t.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,oe,Ke,ut,Tt,_e,Ae,Me,ht,_t.data):P.texSubImage3D(Mt,oe,Ke,ut,Tt,_e,Ae,Me,ht,Ne,_t):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,oe,Ke,ut,_e,Ae,ht,Ne,_t.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,oe,Ke,ut,_t.width,_t.height,ht,_t.data):P.texSubImage2D(P.TEXTURE_2D,oe,Ke,ut,_e,Ae,ht,Ne,_t);P.pixelStorei(P.UNPACK_ROW_LENGTH,rt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ir),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zr),oe===0&&B.generateMipmaps&&P.generateMipmap(Mt),ue.unbindTexture()},this.initRenderTarget=function(T){ge.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,ue.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Ms=new F;function _n(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),f=Math.PI/4;Ms.copy(e),Ms[n]=0,Ms.normalize();let l=.5*a/(a+o),c=1-Ms.angleTo(i)/f;return Math.sign(Ms[t])===1?c*l:o/(a+o)+l+l*(1-c)}var Uo=class i extends Fn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let f=new F,l=new F,c=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,x=new F,m=.5/a;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(f.fromArray(u,p),l.copy(f),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=c.x*Math.sign(f.x)+l.x*s,u[p+1]=c.y*Math.sign(f.y)+l.y*s,u[p+2]=c.z*Math.sign(f.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[_+0]=_n(x,l,"z","y",s,n),h[_+1]=1-_n(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[_+0]=1-_n(x,l,"z","y",s,n),h[_+1]=1-_n(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[_+0]=1-_n(x,l,"x","z",s,e),h[_+1]=_n(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),h[_+0]=1-_n(x,l,"x","z",s,e),h[_+1]=1-_n(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),h[_+0]=1-_n(x,l,"x","y",s,e),h[_+1]=1-_n(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[_+0]=_n(x,l,"x","y",s,e),h[_+1]=1-_n(x,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function fd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,f=new Yt,l=0;for(let c=0;c<i.length;++c){let u=i[c],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;f.addGroup(l,h,c),l+=h}}if(t){let c=0,u=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+c);c+=i[d].attributes.position.count}f.setIndex(u)}for(let c in s){let u=cd(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;f.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[c]=[];for(let d=0;d<u;++d){let h=[];for(let x=0;x<a[c].length;++x)h.push(a[c][x][d]);let g=cd(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;f.morphAttributes[c].push(g)}}return f}function cd(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let a=new e(s),o=new qt(a,t,n),f=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=f/t;for(let d=0,h=c.count;d<h;d++)for(let g=0;g<t;g++){let x=c.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(c.array,f);f+=c.count*t}return r!==void 0&&(o.gpuType=r),o}var bt=(...i)=>new F(...i),be=Math.PI,Ce=(i,e,t)=>i+(e-i)*t,nt=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),vn=!1,Rc={};function ye(i,e="trim"){let t=i+e;if(!Rc[t]){let n=new ki({vertexColors:!0,side:2});n.userData={hex:i,finish:e},Rc[t]=n}return Rc[t]}var Cn=ye("#8998ac","paint"),Fo=ye("#10203a","glass"),et=ye("#12171e","lacquer"),lx=ye("#16181e","rubber"),Ht=ye("#ced8e1","metal"),pt=ye("#475163","metal"),at=ye("#151821"),Ss=ye("#e6ffff","lamp"),Pc=ye("#ff2643","lamp"),$t=ye("#060916"),Ki=ye("#bd6839"),As=ye("#69e2ff","lit");function ct(i,e=0,t=0,n=0){let r=new Tn;return i.add(r),r.position.set(e,t,n),r}function yn(i,e,t,n=0,r=0,s=0){let a=new en(e,t);return a.position.set(n,r,s),i.add(a),a}function Z(i,e,t,n,r,s,a,o,f=0){return yn(i,f&&!vn?new Uo(s,a,o,2,f):new Fn(s,a,o),e,t,n,r)}function Fe(i,e,t,n,r){vn&&(t>10&&(t=Math.ceil(t*.48)),n>5&&n!==9&&(n=Math.ceil(n*.47)));let s=new Yt,a=[],o=[];for(let f=0;f<=n;f++)for(let l=0;l<=t;l++){a.push(...r(l/t,f/n));let c=f*(t+1)+l,u=c+t+1;f<n&&l<t&&o.push(c,c+1,u,u,c+1,u+1)}return s.setAttribute("position",new Et(a,3)),s.setIndex(o),s.computeVertexNormals(),yn(i,s,e)}function Je(i,e,t,n,r,s=6){vn&&(s=3,n=Math.max(4,Math.ceil(n*.5)));let a=[];for(let o=0;o<=n;o++)a.push(bt(...r(o/n)));return yn(i,new fs(new Mi(a),n,t,s,!1),e)}function No(i,e,t,n,r,s,a,o){let f=yn(i,new Hi(1,vn?10:24,vn?5:12),e,t,n,r);return f.scale.set(s,a,o),f}function It(i){let e=new Map;for(let t of i.children.slice()){if(!t.isMesh)continue;t.updateMatrix();let n=t.geometry.clone().applyMatrix4(t.matrix);n.deleteAttribute("uv"),n.index||n.setIndex(Array.from({length:n.attributes.position.count},(r,s)=>s)),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),i.remove(t)}for(let[t,n]of e)yn(i,fd(n),t)}function zo(i){return e=>{let t=0;for(;t<i.length-2&&i[t+1][0]<e;)t++;let[n,r]=i[t],[s,a]=i[t+1],[o,f]=i[t-1]||i[t],[l,c]=i[t+2]||i[t+1],u=nt((e-n)/(s-n));return Ce(r,a,u*u*(3-2*u))+(s-n)*u*(1-u)*((1-u)*(a-f)/(s-o)-u*(c-r)/(l-n))}}var Dr=zo([[-2.45,.652],[-2.27,.743],[-1.65,.844],[-1.06,.907],[-.55,.946],[.42,.976],[1.4,1.027],[2.18,1.02],[2.43,.947]]),dd=zo([[-2.45,.78],[-2.24,.91],[-1.59,.985],[-.95,.952],[.1,.945],[.89,.965],[1.54,.997],[2.1,.978],[2.43,.85]]),hd=zo([[-1.125,0],[-.91,.116],[-.49,.342],[-.16,.437],[.34,.469],[.78,.429],[1.2,.307],[1.7,.094],[1.99,0]]),cx=zo([[0,-.075],[.07,-.02],[.15,-.014],[.31,-.038],[.56,-.021],[.72,.003],[.8,.006],[.9,-.008],[.98,-.061],[1,-.106]]),Ic=[-1.515,1.495];function Oo(i){return Math.exp(-(((Math.abs(i)-1.51)/.51)**2))}var Ti=(i,e)=>dd(i)+cx(e)*(1-.45*Oo(i))+.013*Oo(i),ji=(i,e)=>Ce(.158,Dr(i),e)+.043*Oo(i)*Math.pow(e,4);function fx(i){let e=Math.min(...Ic.map(t=>Math.abs(i-t)));return e<.412?.372+Math.sqrt(.412**2-e*e):Math.max(.158,.372-2.8*(e-.412))}function ux(i){return nt((fx(i)-.158)/(Dr(i)-.158))}var Bo=(i,e)=>[i,Dr(i)+.043*Oo(i)*e*e+.026*(1-e*e)+.017*Math.exp(-(((Math.abs(e)-.76)/.12)**2)),e*Ti(i,1)];function Dc(i,e,t){let n=hd(i),r=Ti(i,1),s=e*1.5708;return[i,ji(i,1)+n*(.77*Math.sin(s)+.23*e)+.011*e*e,t*(r-n*(.273*e+.166*(1-Math.cos(s)))-.003*e)]}function bs(i,e){let[t,n,r]=Dc(i,1,1);return[i,n+(.015+.018*nt(hd(i)*9))*(1-e*e),e*r]}function dx(i,e){let t=(l,c,u)=>[l*Math.cos(c),l*Math.sin(c),e*u],n=(l,c,u,d,h,g=vn?72:128)=>Fe(i,l,g,1,(x,m)=>t(Ce(c,u,m),2*be*x,Ce(d,h,m))),r=[[.278,-.121],[.344,-.12],[.36,-.106],[.371,-.08],[.373,.082],[.368,.103],[.356,.119],[.331,.13],[.298,.133],[.282,.129]];Fe(i,lx,144,r.length-1,(l,c)=>{let[u,d]=r[Math.round(c*(r.length-1))];return t(u,2*be*l,d)});for(let[l,c]of[[.292,.133],[.298,.133],[.303,.133],[.333,.13],[.338,.128],[.347,.124]])n(at,l,l+.0017,c+.001,c+.001);for(let l of[-.068,-.022,.022,.068])n($t,.3735,.3735,l,l+.007);if(!vn)for(let l=0;l<96;l++){let c=l*be/48;Fe(i,$t,3,1,(u,d)=>t(.3733-.018*u**3,c+.052*u+.009*d,.071+.049*u)),Fe(i,ye("#24252a","rubber"),1,1,(u,d)=>t(.338+.009*u,c+.024*u+.008*d,.129-.004*u))}let s=ye("#56575b","metal"),a=ye("#79869a","metal"),o=ye("#1b202c","metal");if(n(et,.277,.277,-.12,.128),n(pt,.267,.286,.124,.132),n(Ht,.276,.282,.132,.134),n(at,0,.277,-.017,-.017),n(o,.264,.271,.072,.129),n(a,.267,.271,.127,.13),n(s,.055,.216,.067,.067),n(pt,.216,.216,.034,.067),n(a,.211,.214,.068,.068),n(et,0,.102,.074,.074),n(o,.085,.104,.075,.068),!vn){for(let l=0;l<12;l++)n(l%2?pt:o,.113+l*.0076,.1136+l*.0076,.0674,.0674);for(let l=0;l<28;l++)for(let c=0;c<3;c++){let u=(l+c*.24)*be/14,[d,h,g]=t(.139+.026*c,u,.0684);Fe(i,$t,9,1,(x,m)=>[d+m*.0048*Math.cos(2*be*x),h+m*.0048*Math.sin(2*be*x),g])}}let f=ct(i.parent,...i.position.toArray());for(let[l,c,u,d,h]of[[.179,0,.072,.205,ye("#ba3917")],[.195,0,.046,.155,ye("#ff6223")],[.172,.003,.059,.062,ye("#eb4c15")]])Z(f,h,l,c,.083*e,u,d,.047,.018);for(let l of[-1,1])Z(f,Ht,.193,.067*l,.107*e,.011,.011,.004);It(f);for(let l=0;l<5;l++){let c=l*2*be/5+.275;for(let u of[-1,1]){let d=(h,g,x=0)=>{let m=.057+.218*h,p=c+.165*h+u*(.084+.218*Math.pow(h,1.35))+(g-.5)*(.043-.019*h+.009*h**6)/m,_=.112+.024*Math.sin(1.91*h)+.006*(1-Math.abs(2*g-1))+.003*u*g;return t(m,p,_-x)};Fe(i,o,16,4,(h,g)=>d(h,g));for(let h of[0,1])Fe(i,et,16,2,(g,x)=>d(g,h,x*(.017+.013*g)));Fe(i,a,16,2,(h,g)=>d(h,.08+.84*g,-.001)),Fe(i,Ht,16,2,(h,g)=>d(h,.12+.37*g,-.0016)),Fe(i,pt,16,2,(h,g)=>d(h,.56+.24*g,-.0014))}if(Fe(i,o,9,6,(u,d)=>t(.042+.086*u,c+.056*u+(d-.5)*(.83-.81*u),.116+.013*u)),!vn){let[u,d]=t(.049,c+.61,0);for(let[h,g,x,m]of[[.012,.127,$t,20],[.008,.129,a,6],[.004,.13,et,6]])Fe(i,x,m,1,(p,_)=>[u+h*_*Math.cos(p*2*be),d+h*_*Math.sin(p*2*be),e*g])}}n(o,0,.072,.128,.117),n(pt,.063,.075,.127,.115),n(Ht,.032,.035,.131,.129),n(et,0,.032,.131,.131);for(let l of[-1,1])Z(i,Ht,l*.009,0,e*.134,.006,.034,.002).rotation.z=l*.53;It(i)}function ko(i,e=!1){vn=e;let t=ct(i),n=ct(t),r=[],s=[],a=ct(t,1.17,1.35,0),o=ct(a,-1.17,-1.35),f=ct(t);Z(n,$t,0,.188,0,4.61,.135,1.52,.035);for(let l of[1,-1]){Je(n,at,.023,28,c=>{let u=Dc(.156,c,l);return u[2]-=l*.066,u}),Je(n,at,.018,42,c=>{let u=bs(Ce(-1.122,1.98,c),l*.982);return u[1]-=.013,u});for(let c of Ic){let u=ct(t,c,.373,.841*l);dx(u,l),s.push(u),Je(n,$t,.011,86,d=>{let h=be*d;return[c+.412*Math.cos(h),.37+.412*Math.sin(h),l*(dd(c+.412*Math.cos(h))-.014)]}),Fe(n,at,88,1,(d,h)=>[c+.407*Math.cos(be*d),.371+.407*Math.sin(be*d),l*Ce(.586,.985,h)]),Fe(n,at,66,1,(d,h)=>[c+.429*Math.cos(be*d)*h,.34+.451*Math.sin(be*d)*h,l*.674]),Fe(n,Cn,116,6,(d,h)=>{let g=d*be,x=.407+.026*h,m=c+x*Math.cos(g),p=.37+x*Math.sin(g);return[m,p,l*(Ti(m,(p-.158)/(Dr(m)-.158))+.005+.006*Math.sin(be*h))]})}for(let[c,u,d]of[[-2.45,-1,0],[-.997,.161,1],[.165,1.031,2],[1.035,2.43,0]]){let h=d?ct(t,c,0,.904*l):n,g=d?ct(h,-c,0,-.904*l):n;d&&r.push({door:h,s:l,t:0,index:r.length});let x=(w,b)=>[w,ji(w,b),l*Ti(w,b)],m=Fe(g,Cn,d?78:182,54,(w,b)=>{let E=Ce(c,u,w);return x(E,Ce(ux(E),1,b))}),p=m.geometry.attributes.normal,_=m.geometry.attributes.position;for(let w=0;w<p.count;w++){let b=_.getX(w),E=_.getY(w),C=nt((E-.158)/(Dr(b)-.158));for(let D=0;D<4;D++)C=nt(C-(ji(b,C)-E)/(Dr(b)-.158));let S=bt(...x(b+.001,C)).sub(bt(...x(b-.001,C))),A=bt(...x(b,C+.001)).sub(bt(...x(b,C-.001))),I=S.cross(A).normalize();p.setXYZ(w,I.x,I.y,I.z)}if(d){for(let b of[c,u])Je(g,$t,.0021,26,E=>x(b,E)),Fe(g,at,1,25,(E,C)=>[b,ji(b,C),l*(Ti(b,C)-E*.104)]);let w=u-.161;Z(g,$t,w,ji(w,.735),l*(Ti(w,.735)+.003),.178,.032,.015,.007),Z(g,pt,w,ji(w,.735),l*(Ti(w,.735)+.01),.16,.02,.012,.006),Z(g,at,(c+u)/2,.565,l*.824,u-c-.016,.728,.11,.048),Z(g,at,(c+u)/2,.84,l*.816,u-c-.008,.123,.129,.044),Z(g,Ki,(c+u)/2,.602,l*.789,u-c-.051,.304,.079,.036),Z(g,at,(c+u)/2,.545,l*.727,.64,.055,.132,.027),Je(g,Ht,.004,30,b=>[Ce(c+.17,u-.18,b),.525,l*.668]);for(let b=0;b<4;b++)Z(g,pt,c+.368+b*.034,.572,l*.704,.023,.011,.041,.004);for(let b=0;b<53;b++){let E=Ce(c+.09,u-.09,b/52);Z(g,ye("#f0af74"),E,.626,l*.748,.009,.0018,.001)}for(let b=0;b<12;b++)Je(g,pt,.0017,12,E=>[c+.12+b*.008,.39+E*.113,l*.762]);Z(g,et,c+.31,.718,l*.748,.21,.031,.036,.01),Z(g,Ht,c+.29,.722,l*.728,.15,.014,.012,.005).material=Ht,Je(g,As,.004,24,b=>[Ce(c,u,b),.773+.022*b,l*.756]),d===1&&(Je(g,et,.031,8,b=>[-.74+.06*b,.941+.083*b,l*(.85+.214*b)]),No(g,et,-.66,1.032,l*1.056,.112,.063,.139),No(g,Cn,-.669,1.056,l*1.056,.105,.046,.139),No(g,pt,-.585,1.034,l*1.066,.027,.045,.111),Je(g,Ss,.003,14,b=>[-.768+.06*b*b,1.037,l*(1.035+.137*b)]))}let y=Math.max(c,-1.125),v=Math.min(u,1.99);if(v>y){let w=(E,C)=>Dc(E,C,l),b=[[0,.115,et],[.115,.815,Fo],[.815,.9,et],[.9,1,Cn]];for(let[E,C,S]of b)Fe(g,S,56,16,(A,I)=>w(Ce(y,v,A),Ce(E,C,I)));for(let E of[.09,.883])Je(g,Ht,.005,35,C=>w(Ce(y,v,C),E));for(let[E,C]of[[-1.125,-.932],[.096,.217],[1.247,1.326],[1.58,1.99]]){let S=Math.max(E,y),A=Math.min(C,v);S>=A||Fe(g,E>1.5||E<0?Cn:et,8,18,(I,D)=>{let z=w(Ce(S,A,I),D);return z[2]+=.006*l,z})}}d&&It(g)}for(let c of Ic)for(let u of[1,-1])Fe(n,at,9,3,(d,h)=>[c+u*(.392+d*.096),.155+.22*h,l*(.858+.022*h)]);for(let c of[et,Ht])Je(n,c,c==et?.037:.007,32,u=>[Ce(-1.105,1.084,u),c==et?.166:.19,l*(.907+.032*Math.cos(be*u*2)+(c===Ht?.023:0))])}Z(n,at,-1.109,.875,0,.09,.105,1.68,.045),Fe(n,et,4,45,(l,c)=>[Ce(-1.151,-1.045,l),.938+.028*l-.013*(2*c-1)**2,(2*c-1)*.842]);for(let[l,c,u]of[[-2.45,-1.125,n],[1.99,2.43,o]])Fe(u,Cn,90,108,(d,h)=>Bo(Ce(l,c,d),2*h-1));for(let l of[-1,1])Je(n,$t,.0023,76,c=>Bo(Ce(-2.45,-1.125,c),l*(.62+.355*c)));for(let[l,c,u,d]of[[-1.125,-.22,Fo,n],[-.22,-.162,et,n],[-.162,1.167,Fo,n],[1.17,1.99,Fo,o]])Fe(d,u,65,53,(h,g)=>bs(Ce(l,c,h),2*g-1));for(let l of[-1,1])Je(n,et,.014,56,c=>bs(Ce(-1.125,1.99,c),l));for(let l of[-1,1]){let d=function(p,_,y=0){let v=Ti(c,_),w=c+l*((1-p**6)*(.11+.037*Math.sin(_*be*1.5))+.065*(1-p**6)*Math.sin(be*_)+y*.47),b=(l<0?.023:.009)*(1-p**6)*_**6;return[w,ji(c,_)+.026*_*(1-p*p)-b,p*v]},c=l<0?-2.45:2.43,u=l<0?n:o,h=(p,_,y,v,w,b,E=.01,C=36,S=3)=>Fe(p,_,C,S,(A,I)=>{let D=Ce(y,v,A);return d(D,Ce(w(A,D),b(A,D),I),E)});for(let[p,_,y]of l<0?[[0,1,n]]:[[0,.46,n],[.462,1,o]])Fe(y,Cn,108,38,(v,w)=>d(2*v-1,Ce(p,_,w)));if(Fe(u,Cn,108,13,(p,_)=>{let y=2*p-1,v=d(y,1),w=Bo(c,y),b=d(y,.998),E=Bo(c-l*.001,y),C=(1-y**6)*.033,S=v.map((I,D)=>I+C*(I-b[D])/.00115),A=w.map((I,D)=>I+C*(I-E[D])/.001);return v.map((I,D)=>I*(1-_)**3+3*S[D]*_*(1-_)**2+3*A[D]*_*_*(1-_)+w[D]*_**3)}),h(n,et,-1,1,()=>-.065,(p,_)=>.055+.06*_*_,.022),h(n,$t,-.82,.82,(p,_)=>.031+.05*_*_,(p,_)=>.315-.16*_*_,.018),l<0)for(let p=-26;p<=26;p++){let _=p/35;h(n,et,_-.005,_+.006,(y,v)=>.038+.05*v*v,(y,v)=>.312-.16*v*v,.024,2)}for(let p=0;p<5;p++)h(n,pt,-.735,.735,(_,y)=>.058+p*.041-.06*y*y,(_,y)=>.067+p*.041-.06*y*y,.021);for(let p of[1,-1])if(l<0){h(u,et,.23*p,.998*p,_=>.567+.214*_**3,_=>.785+.096*_,.021),h(u,pt,.23*p,.998*p,_=>.758+.096*_,_=>.783+.096*_,.026),h(u,et,.237*p,.988*p,_=>.579+.216*_**3,_=>.768+.096*_,.032);for(let _=0;_<3;_++){let y=.404+.153*_,v=(w,b,E,C)=>{Fe(u,w,32,4,(S,A)=>{let I=be*S*2,D=z=>Math.sign(z)*Math.pow(Math.abs(z),.54);return d(p*(y+.06+b*A*D(Math.cos(I))),.665+.031*_+E*A*D(Math.sin(I)),C+.007*(1-A*A))})};v(pt,.07,.061,.041),v(et,.063,.052,.051),v(ye("#40678b","metal"),.048,.042,.062),v(ye("#15243c","lacquer"),.042,.036,.071),v(Ss,.025,.011,.081)}for(let _=0;_<15;_++){let y=.864+_*.0079;h(u,pt,p*y,p*(y+.004),v=>.723+.0022*_,v=>.808+.002*_,.044,2)}h(u,Ss,.235*p,.994*p,_=>.742+.115*_,_=>.771+.108*_,.049),h(u,Ss,.246*p,.935*p,_=>.584+.15*_**3,_=>.596+.15*_**3,.046),h(u,$t,.695*p,.981*p,_=>.102+.044*_,_=>.112+.505*_**.6,.018),h(u,pt,.83*p,.963*p,_=>.18+.27*_,_=>.192+.27*_,.022)}else h(u,et,0,p,_=>.643+.059*_,_=>.773+.046*_,.023),h(u,Pc,0,p,_=>.724+.038*_,_=>.752+.045*_,.029),h(u,Pc,p*.56,p*.97,_=>.695+.021*_,_=>.715+.021*_,.03),h(n,Pc,.69*p,.934*p,()=>.276,()=>.296,.022);let g=c+l*.212;Z(n,et,g,l<0?.362:.412,0,.025,.137,.484,.012);let x=[[[0,0,.5,1],[.5,1,1,0],[.2,.4,.8,.4]],[[0,0,0,1],[0,1,1,1],[0,.5,.83,.5],[0,0,1,0]],[[0,0,0,1],[0,1,.85,1],[.85,1,1,.84],[1,.84,1,.61],[1,.61,.85,.5],[0,.5,.85,.5],[.5,.5,1,0]],[[.5,0,.5,1]],[[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],[[0,1,1,1],[1,1,.27,0]]],m=l<0?.362:.412;for(let p=0;p<7;p++){let _=p<5?p:p-1,y=.185-.054*p-(p>4?.023:0);for(let[v,w,b,E]of x[_]){let C=(E-w)*.054,S=(b-v)*.03,A=Z(n,ye("#dae2ed"),g+l*.014,m+(w+E-1)*.027,l*(y-(v+b)*.015),.003,.0052,Math.hypot(C,S)+.003);A.rotation.x=Math.atan2(-C,-l*S)}}for(let p of[-1,1])if(Z(n,pt,g+l*.013,m+.061*p,0,.002,.0025,.459),!vn)for(let _ of[-1,1])No(n,Ht,g+l*.014,m+.048*_,p*.218,.003,.004,.004);for(let p of[-1,1])Je(u,Ht,.006,10,_=>d(p*(.006+.04*_),l<0?.856-.121*_:.617-.083*_,.019))}for(let l=0;l<9;l++)Z(n,et,1.869,.535,(l-4)*.15,.88,.015,.126,.007);for(let l of[-1,1])Z(n,at,1.94,.656,.767*l,.91,.315,.152,.065),Z(n,pt,2.362,.548,.31*l,.041,.025,.578,.009),Z(n,Ss,2.14,.792,.739*l,.102,.021,.034,.006),Je(o,at,.024,18,c=>bs(1.174+.821*c,l*.956));return Z(n,at,1.852,.416,0,1.09,.225,1.6,.061),Z(n,at,1.42,.737,0,.113,.524,1.618,.04),It(n),It(o),gx(f),vn=!1,{root:t,shell:n,doors:r,wheels:s,hatch:a,cabin:f}}var hx=ye("#0b1521","display"),Uc=ye("#daae7d"),Zt=ye("#25272b"),Vn=ye("#a8afb5","metal"),ud=ye("#0a0d12"),px=ye("#884227");function Lc(i,e,t=60){for(let n=0;n<t;n++)Je(i,Uc,65e-5,2,r=>e((n+r*.56)/t),3)}function mx(i,e,t){let n=ct(i,e,0,t);Z(n,at,-.146,.343,0,.557,.2,.51,.082),Z(n,Ki,-.153,.441,0,.514,.16,.44,.077),Z(n,at,.108,.739,0,.156,.63,.52,.075).rotation.z=-.18,Z(n,Zt,.058,.751,0,.148,.649,.487,.072).rotation.z=-.18;let r=(s,a)=>[-.058+.109*a-.015*Math.sin(a*be)-.016*Math.cos(be*s)-.004*Math.cos(a*14*be),.493+a*.536,.177*s*(.87+.13*Math.sin(a*be))];Fe(n,Ki,22,58,(s,a)=>r(s*2-1,a));for(let s of[-1,1])Fe(n,Ki,18,28,(a,o)=>{let f=.461+.591*o,l=.064*Math.sin(be*o)**.56,c=a*be;return[-.07+.11*o-(.056+l)*Math.sin(c),f,s*(.19+.067*Math.cos(c))]}),Lc(n,a=>{let o=r(s*.81,a);return o[0]-=.003,o},43),Z(n,Ki,-.167,.481,.205*s,.536,.163,.111,.052),Je(n,Zt,.003,18,a=>[-.382+a*.394,.546,.174*s]),Je(n,Vn,.009,4,a=>[.113,1.001+a*.118,s*.068]);for(let s=1;s<7;s++)Je(n,px,.0018,16,a=>r(a*1.64-.82,(s-.5)/7));Z(n,Zt,.137,1.172,0,.153,.247,.318,.072),Z(n,Ki,.078,1.16,0,.118,.223,.293,.056),Je(n,Uc,.0015,32,s=>[.019,1.191+.013*Math.cos(s*be*2),s*.232-.116]),Z(n,$t,-.061,.495,Math.sign(t)*-.255,.057,.104,.044,.01),Z(n,ye("#be2a22"),-.061,.548,Math.sign(t)*-.255,.045,.008,.027,.002),It(n)}function gx(i){Z(i,ud,.12,.223,0,2.94,.14,1.693,.05),Z(i,at,-.966,.544,0,.243,.626,1.679,.058);for(let r of[-1,1]){for(let s of[.092,1.016])mx(i,s,.423*r);Je(i,Zt,.034,26,s=>{let a=bs(Ce(-1.109,-.18,s),r*.98);return a[1]-=.038,a}),Je(i,at,.048,21,s=>[.152,.202+s*1.154,r*(.785-s*.092)]),Je(i,at,.035,22,s=>[1.242,.247+s*.854,r*(.78-.047*s)]),Z(i,at,0,.285,.741*r,2.34,.095,.127,.037)}Z(i,Zt,1.15,.69,0,.077,.567,.42,.03),Z(i,Zt,.981,.441,0,.57,.183,.392,.051),Z(i,ud,-.258,.461,0,.994,.397,.326,.059),Z(i,Vn,-.321,.629,0,.688,.064,.333,.031),Z(i,et,-.318,.652,0,.67,.049,.317,.023),Z(i,at,-.418,.679,0,.229,.017,.289,.007);for(let r=0;r<19;r++)Z(i,pt,-.511+r*.011,.687,0,.003,.003,.259);for(let[r,s,a,o]of[[.064,.008,.683,Ht],[.058,.033,.697,et],[.055,.003,.714,Vn],[.048,.004,.719,et]])yn(i,new Nn(r,r,s,64),o,-.246,a,.031);for(let r of[-1,1])for(let s=0;s<4;s++)Z(i,s===0?As:pt,-.27+.027*s,.681,r*.112,.02,.004,.026,.002);Z(i,Zt,.093,.661,0,.428,.114,.312,.05);for(let r of[-1,1])Lc(i,s=>[-.062+s*.288,.718,r*.095],28);let e=(r,s,a=0)=>[-.602+.182*r*r+a,s+.021*r*r,r];Z(i,at,-.817,.759,0,.393,.315,1.65,.09),Fe(i,Zt,104,22,(r,s)=>e((r-.5)*1.68,.853+.063*Math.sin(s*be*.64),-.43*(1-s)**2-.018*s)),Fe(i,Zt,98,10,(r,s)=>e((r-.5)*1.68,.91-.052*s,-.018+.021*Math.sin(s*be)));for(let[r,s,a,o]of[[.858,.827,-.016,$t],[.827,.817,.001,Vn],[.817,.808,.004,et],[.808,.804,.005,As],[.804,.78,0,at],[.78,.642,-.006,Ki],[.642,.637,-.015,Vn],[.637,.322,-.072,at]])Fe(i,o,94,8,(f,l)=>e((f-.5)*1.67,Ce(r,s,l),a+Math.sin(l*be)*.004));for(let r=0;r<16;r++)Je(i,pt,85e-5,52,s=>e((s-.5)*1.62,.784+.0014*r,.005));for(let r=0;r<166;r++){let s=(r/165-.5)*1.65;Je(i,at,.0014,2,a=>e(s,.829+.023*a,-.006))}for(let r of[0,1])Lc(i,s=>e((s-.5)*1.632,.68+.006*r,-.001),142);Je(i,Zt,.007,65,r=>e((r-.5)*1.66,.855,-.002));for(let r of[-.59,.619]){Fe(i,Zt,64,3,(s,a)=>[Ce(-.586,-.497,a),.851+.076*Math.cos(2*be*s),r+.076*Math.sin(2*be*s)]);for(let[s,a,o,f]of[[.066,.076,-.499,Zt],[.058,.065,-.494,Ht],[.053,.058,-.491,pt],[0,.053,-.492,$t],[.011,.017,-.466,Vn]])Fe(i,f,56,2,(l,c)=>[o,.851+Math.cos(2*be*l)*Ce(s,a,c),r+Math.sin(2*be*l)*Ce(s,a,c)]);for(let s=0;s<14;s++)Fe(i,pt,4,3,(a,o)=>{let f=s*be/7+a*.42+o*.16,l=Ce(.016,.054,a);return[-.469-a*.023+o*.005,.851+Math.cos(f)*l,r+Math.sin(f)*l]})}for(let[r,s,a,o,f]of[[0,.895,.434,.248,-.494],[.432,.966,.346,.106,-.637]])for(let[l,c,u,d]of[[pt,-.017,.029,.026],[$t,-.004,.014,.022],[hx,.004,.004,0]])Z(i,l,f+c,s,r,u,o+d,a+d,u*.42).rotation.z=.146;let t=ct(i,-.376,.818,.426);t.rotation.z=-.214;let n=(r,s=0)=>[s,Math.max(-.134,Math.cos(r)*.161),.178*Math.sin(r)];Je(t,Zt,.019,120,r=>n(2*be*r),14);for(let r of[-1,1]){Je(t,at,.024,38,s=>n(r*(.975+s*1.17)),12),Je(t,pt,.0026,32,s=>n(r*(.94+s*.047),.018)),Je(t,pt,.0026,32,s=>n(r*(2.11+s*.046),.018));for(let s=0;s<38;s++){let a=.17+s*.054;Je(t,Uc,52e-5,2,o=>{let f=n(r*(a+.027*o),.016);return f[1]*=.946,f[2]*=.946,f},3)}Z(t,et,-.032,.022,.128*r,.028,.111,.04,.011).rotation.x=.11*r,Z(t,Vn,-.02,.057,.131*r,.006,.049,.028,.002),Je(t,at,.012,9,s=>[-.093,.03+.012*s,r*(.056+.126*s)]),Z(t,et,-.093,.043,.181*r,.03,.028,.07,.012);for(let s=0;s<4;s++)Z(t,pt,-.093,.043,(.17+s*.006)*r,.032,.03,.0015);Z(t,Vn,-.003,-.011,.114*r,.03,.055,.143,.014).rotation.x=.107*r,Z(t,et,.015,-.006,.118*r,.017,.046,.094,.007).rotation.x=.107*r;for(let s=0;s<3;s++)for(let a=0;a<2;a++)Z(t,Vn,.025,.003-a*.016,(.088+.029*s)*r,.002,.002,.011);Z(t,Zt,.026,-.005,.117*r,.016,.038,.019,.006);for(let s=0;s<9;s++)Z(t,pt,.034,-.018+s*.0032,.117*r,.002,.001,.015);Je(t,Vn,.005,15,s=>[.005,-.04-.092*s,r*(.052-.035*s)]),Z(t,Ht,.041,.002,.009*r,.005,.03,.005,.001).rotation.x=-r*.575}Z(t,at,-.013,-.092,0,.031,.086,.04,.014),Z(t,et,-.046,0,0,.093,.129,.164,.044),Z(t,Zt,.009,0,0,.057,.117,.166,.026),Z(i,at,-.427,1.293,0,.053,.078,.064,.011),Z(i,et,-.408,1.266,0,.037,.072,.265,.017),Z(i,pt,-.386,1.266,0,.007,.06,.248,.003),It(t),It(i)}var pd="",Ee;function Vo(i){let e=[i.power,i.cool,i.auto,i.fan,i.temp,i.page,i.ambient].join();if(pd===e)return Ee.canvas;if(pd=e,!Ee){let l=document.createElement("canvas");l.width=1280,l.height=1088,Ee=l.getContext("2d",{willReadFrequently:!0})}function t(l,c,u,d,h="#e7f4ff",g=500,x="left"){Ee.font=g+" "+d+"px Arial,sans-serif",Ee.fillStyle=h,Ee.textAlign=x,Ee.fillText(l,c,u)}function n(l,c,u,d,h,g){Ee.beginPath(),Ee.lineWidth=h,Ee.strokeStyle=g,Ee.moveTo(l,c),Ee.lineTo(u,d),Ee.stroke()}function r(l,c,u,d,h=0,g=0,x=Math.PI*2){Ee.beginPath(),Ee.arc(l,c,u,g,x),h?(Ee.lineWidth=h,Ee.strokeStyle=d,Ee.stroke()):(Ee.fillStyle=d,Ee.fill())}function s(l,c,u,d,h,g){Ee.fillStyle=g,Ee.beginPath(),Ee.roundRect(l,c,u,d,h),Ee.fill()}let a=Ee.createLinearGradient(0,0,1220,622);a.addColorStop(0,"#28323e"),a.addColorStop(.45,"#0f1925"),a.addColorStop(1,"#040b10"),Ee.fillStyle=a,Ee.fillRect(0,0,1280,1088),t("A E R I S    /    S 7",54,66,31,"#f3f7ff",600),t("P     \u2022     \u5DF2\u9A7B\u8F66",785,65,29),t("86%",1168,65,31,"#90f4d4",500,"right"),s(1186,39,54,25,5,"#91efc5"),Ee.save(),s(42,102,734,474,29,"#19273a"),Ee.clip();for(let l=0;l<40;l++){let c=85+Math.sin(l*73)*400;n(-110,c,866,c+354,6,l%4?"#28394d":"#374b5e");let u=30+l*39;n(u,652,u+260,0,l%4?5:12,"#34485b")}Ee.beginPath(),Ee.moveTo(30,512),Ee.bezierCurveTo(130,206,542,398,789,65),Ee.lineWidth=46,Ee.strokeStyle="#164268",Ee.stroke();for(let l=0;l<2;l++)Ee.beginPath(),Ee.moveTo(428,444),Ee.lineTo(499,300),Ee.lineTo(307,246),Ee.lineTo(381,98),Ee.lineWidth=l?10:19,Ee.strokeStyle=l?"#7ae3ff":"#2575f1",Ee.lineJoin="round",Ee.stroke();r(428,444,63,"#3c9cf654"),r(428,444,38,"#1784de"),r(428,444,39,"#f3ffff",3),Ee.save(),Ee.translate(428,444),Ee.rotate(.38),Ee.beginPath(),Ee.moveTo(0,-26),Ee.lineTo(19,16),Ee.lineTo(0,8),Ee.lineTo(-19,16),Ee.fillStyle="white",Ee.fill(),Ee.restore(),s(72,132,220,80,16,"#0b1829ed"),t("\u6E56\u6EE8\u5927\u9053",94,185,36),t("\u4E91\u6E7E\u516C\u56ED",550,397,26,"#9ed3cd"),t("5G",690,541,26),Ee.restore(),s(801,102,438,475,28,"#192431"),t("\u5EA7\u8231\u8212\u9002",845,168,36);let o=i.cool?"#73dcff":"#ffc096";r(1023,362,139,"#344152",14,2.35,7.07),r(1023,362,139,o,14,2.35,2.35+(i.power?(i.temp-15)/15*4.72:0)),t(i.power?i.temp+"\xB0":"OFF",1023,397,109,"white",400,"center"),t(i.power?(i.auto?"\u81EA\u52A8":"\u98CE\u91CF")+"   "+i.fan+" \u6863":"\u7A7A\u8C03\u5DF2\u5173\u95ED",1023,535,33,"#e0efff",500,"center");for(let l=0;l<5;l++){let c=150+l*242;r(c-51,649,10,l===0?"#7be2ff":"#5e7898"),t(["\u5BFC\u822A","\u5A92\u4F53","\u7535\u8BDD","\u8F66\u8F86","\u8BBE\u7F6E"][l],c-23,664,32,l===0?"#baf4ff":"#9faec0")}s(0,720,1280,368,0,"#060b10");let f=Ee.createLinearGradient(0,726,0,1075);f.addColorStop(0,"#1c2636"),f.addColorStop(1,"#06080a"),Ee.fillStyle=f,Ee.fillRect(30,742,1220,322);for(let l=0;l<2;l++){let c=228+l*826,u=l?"#61e0c1":"#83cdff";r(c,916,132,"#23354b",18,2.44,7.01),r(c,916,131,u,6,2.44,l?6.44:3.21);for(let d=0;d<37;d++){let h=2.44+d*.126;n(c+Math.cos(h)*105,916+Math.sin(h)*105,c+Math.cos(h)*118,916+Math.sin(h)*118,3,"#89abcc")}t(l?"86%":"0",c,934,l?61:88,"#f0f7ff",500,"center"),t(l?"526 km":"km/h",c,986,29,"#b3bdd1",500,"center")}for(let l of[-1,1])n(640+l*42,863,640+l*158,1042,6,"#7892a9");return s(593,911,94,115,25,"#708496"),s(603,919,74,76,16,"#202f38"),s(604,1004,71,6,3,"#ff6663"),t("P",640,845,77,"#e9f4ff",600,"center"),Ee.canvas}var md=`// Shared between the WebGL fragment shader and the software renderer.\r
float unit(float x){return min(1.0,max(0.0,x));}\r
float phase(float x){return x-floor(x);}\r
float sq(float x){return x*x;}\r
float band(float x,float w,float feather){float k=unit((w-abs(x))/feather+0.5);return k*k*(3.0-2.0*k);}\r
float edge(float x,float a,float b){float k=unit((x-a)/(b-a));return k*k*(3.0-2.0*k);}\r
float tone(float x){return x<203.0?x:255.0-2704.0/(x-151.0);}\r
vec3 shade(vec3 p,vec3 N,vec3 v,vec3 base,int kind,float gloss,float sun,float room,float lightOn,float mirror,float grain){\r
 float d=dot(v,N);if(d<0.0){N=N*(-1.0);d=-d;}\r
 vec3 R=N*(2.0*d)-v;\r
 float x=R.x,y=R.y,z=R.z,h=p.y;\r
 float k=0.41+0.32*N.y+0.26*unit(-N.x*0.73+N.z*0.42)+0.16*unit(N.x);\r
 float f=sq(sq(1.0-d))*(1.0-d);\r
 float E=0.62+0.43*sun;\r
 vec3 col=base*k;\r
 if(kind==1||kind==2||kind==3||kind==4){\r
 // Indoor contour lights in world space. The finite height offset produces parallax on the body.\r
 float outer=abs(x)*0.55+0.45;\r
 float lift=y+0.073*(h-0.95)+0.031*x-0.036*z;\r
 float ceiling=edge(lift,0.16,0.72);\r
 float topSoft=band(y-0.79+0.14*x-0.06*p.x,0.17,0.24);\r
 float softbox=band(lift-0.27-0.084*z,0.113,0.19);\r
 float bar=band(lift-0.265-0.084*z,0.018,0.019);\r
 float strip=band(y-0.63+0.282*x-0.074*p.x,0.032,0.027);\r
 float low=band(lift+0.136-0.04*z,0.053,0.098);\r
 float doorlight=band(x-0.61*z+0.105*p.x,0.124,0.21)*edge(lift,-0.17,0.51);\r
 float key=unit((0.72*x+0.495*y-0.486*z-0.918)*12.8);\r
 float kick=unit((-0.83*x+0.36*y+0.42*z-0.927)*13.7);\r
 float cool=topSoft*58.0+ceiling*22.0+softbox*74.0+low*36.0+doorlight*81.0;\r
 float spec=(bar*67.0+strip*88.0+sq(sq(kick))*370.0+sq(sq(key))*530.0)*outer;\r
 float warm=band(lift-0.039+0.074*x,0.011,0.014)*(0.5+0.5*room)+sq(key)*0.75;\r
 vec3 env=vec3(0.82,0.91,1.0)*(cool+spec+5.0)+vec3(1.0,0.83,0.64)*(warm*81.0);\r
 if(room<0.5){\r
 float ridge=edge(y,0.013+0.09*x,0.075+0.094*x);\r
 env=env*0.62+vec3(46.0,69.0,97.0)*(ridge*(1.0-0.78*y))+vec3(1.0,0.76,0.55)*(sq(key)*165.0);\r
 }\r
 if(kind==1){\r
 float sky=edge(lift,0.017,0.29),ground=edge(-y,0.06,0.5);\r
 float facing=unit(-0.63*N.x+0.74*N.y+0.41*N.z);\r
 float metal=0.185+0.53*sky+0.16*ground+0.27*facing+0.07*topSoft;\r
 metal*=0.58+0.42*edge(h,0.087,0.59);\r
 float coat=(0.43+f*0.97+0.16*sq(1.0-d))*gloss;\r
 float scatter=0.42+0.29*facing+0.17*N.y;\r
 col=base*((metal*gloss+scatter*(1.0-gloss))*(1.0-0.44*f))+env*coat+vec3(2.0,5.0,9.0);\r
 col=col+vec3(1.0,1.0,1.0)*(grain*(1.6+3.6*sky));\r
 }else if(kind==2){\r
 col=vec3(6.0,11.0,17.0)+env*(0.34+f*0.77)+vec3(22.0,32.0,44.0)*sq(1.0-d);\r
 }else if(kind==3){\r
 col=base*(0.27+0.18*k)+env*(0.23+0.57*f);\r
 }else{\r
 col=base*(0.15+0.27*k+0.45*ceiling+0.12*unit(-y*6.0))+env*0.82;\r
 }\r
 }else if(kind==5){\r
 col=base*(0.36+0.43*k+0.21*N.y)+vec3(1.0,1.0,1.0)*(2.0*grain+f*11.0);\r
 }else if(kind==6||kind==7||kind==8){\r
 E=1.0;col=base*(kind==6&&lightOn<0.5?0.18:1.0);\r
 }else if(kind==11||kind==12){\r
 float fog=edge(abs(p.x),17.0,96.0);\r
 float strip=band(y-0.43+0.31*z,0.08,0.14);\r
 float sky=edge(y,-0.05,0.31);\r
 col=kind==11?base*(0.43+0.32*k+0.29*sky+0.125*strip)+vec3(25.0,31.0,38.0)*f:base*0.39+vec3(24.0,44.0,67.0)*(0.28+sky*0.54+0.29*strip+f);\r
 col=col*(1.0-fog)+vec3(114.0,146.0,174.0)*(fog*sun);\r
 }else if(kind==13){\r
 float mist=edge(abs(p.x),8.0,102.0);\r
 float track=band(phase((p.z+1.8)/3.6)-0.5,0.21,0.25);\r
 float sheen=band(p.z-1.7+0.23*p.x,1.32,3.7);\r
 col=base*(0.59+0.12*track+0.075*sheen+0.072*grain)+vec3(17.0,24.0,32.0)*sq(1.0-d);\r
 col=col*(1.0-mist)+vec3(155.0,162.0,191.0)*(mist*sun);\r
 }else if(kind==10){\r
 float fog=edge(abs(p.x),5.0,96.0);\r
 float axis=p.x+p.z;\r
 float glass=band(phase(p.y*0.53)-0.48,0.287,0.035)*band(phase(axis*0.82)-0.5,0.409,0.038);\r
 float windowLight=edge(phase(floor(axis*0.82)*0.738+floor(p.y*0.53)*0.461),0.81,0.86);\r
 col=base*(0.44+0.39*edge(p.y,0.0,11.0)+0.07*unit(N.x)+glass*0.17)+vec3(145.0,132.0,104.0)*(glass*windowLight*(1.0-sun));\r
 col=col*(1.0-fog)+vec3(140.0,158.0,189.0)*(fog*sun);\r
 }else if(kind==9){\r
 float fog=edge(abs(p.x),2.0,96.0);\r
 col=base*(0.73+0.25*N.y+0.08*N.x)*(1.0-fog)+vec3(114.0,146.0,174.0)*(fog*sun);\r
 }else{\r
 float rim=sq(1.0-d);\r
 col=base*(0.48+0.34*N.y+0.13*N.z+0.18*N.x+0.35*rim);\r
 col=col+vec3(0.8,0.9,1.0)*(grain*5.0+rim*10.0+sq(unit(y))*9.0);\r
 }\r
 col=col*E;\r
 return vec3(tone(col.x),tone(col.y),tone(col.z))*(1.0-mirror*0.26);\r
}\r
`;var gd=vf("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nwAAAAAAAAAA/////wMAAADCBAAAyAQAAAQA7QIDnwAAAAAAAAAA/////wMAAADIBAAAygQAAAQA7QIDn8oEAADQBQAABADtAAefAAAAAAAAAAD/////AwAAAG0CAABvAgAABADtAgOfbwIAAOAJAAAEAO0AG58AAAAAAAAAAP////8DAAAA8AQAAPYEAAAEAO0CBJ8AAAAAAAAAAP////8DAAAA9gQAAPwEAAAEAO0CBJ8AAAAAAAAAAP////8DAAAA/AQAAP4EAAAEAO0CBJ/+BAAA0AUAAAQA7QAHnwAAAAAAAAAA/////wMAAAAOBQAADwUAAAQA7QICnwAAAAAAAAAA/////wMAAACdAwAAowMAAAQA7QIDnwAAAAAAAAAA/////wMAAACjAwAAqQMAAAQA7QIDnwAAAAAAAAAA/////wMAAACpAwAAqwMAAAQA7QIDn6sDAADQBQAABADtAAefAAAAAAAAAAD/////AwAAALoDAAC7AwAABADtAgKfAAAAAAAAAAD/////AwAAAFEDAABSAwAABADtAgKfAAAAAAAAAAD/////AwAAAF4DAABkAwAABADtAgKfAAAAAAAAAAD/////AwAAAGQDAABqAwAABADtAgKfAAAAAAAAAAD/////AwAAAGoDAABsAwAABADtAgKfbAMAANAFAAAEAO0AB58AAAAAAAAAAP////8DAAAAewMAAHwDAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA6wMAAOwDAAAEAO0CA58AAAAAAAAAAP////8DAAAA+AMAAP4DAAAEAO0CA58AAAAAAAAAAP////8DAAAA/gMAAAQEAAAEAO0CA58AAAAAAAAAAP////8DAAAABAQAAAYEAAAEAO0CA58GBAAA0AUAAAQA7QAHnwAAAAAAAAAA/////wMAAAAVBAAAFgQAAAQA7QICnwAAAAAAAAAA/////wMAAABRBAAAUgQAAAQA7QIDnwAAAAAAAAAA/////wMAAABeBAAAZAQAAAQA7QIDnwAAAAAAAAAA/////wMAAABkBAAAagQAAAQA7QIDnwAAAAAAAAAA/////wMAAABqBAAAbAQAAAQA7QIDn2wEAADQBQAABADtAAefAAAAAAAAAAD/////AwAAAHsEAAB8BAAABADtAgKfAAAAAAAAAAD/////AwAAABsFAAAcBQAABADtAgGfAAAAAAAAAAD/////AwAAAPUBAAD7AQAABADtAgGfAAAAAAAAAAD/////AwAAAPsBAAABAgAABADtAgGfAAAAAAAAAAD/////AwAAAAECAAADAgAABADtAgGfAwIAANAFAAAEAO0AG58AAAAAAAAAAP////8DAAAAAQIAAAMCAAAEAO0CAZ8DAgAA0AUAAAQA7QAbnwAAAAAAAAAA/////wMAAAAGAgAACAIAAAQA7QIBnwgCAADQBQAABADtABufAAAAAAAAAAD/////AwAAAJkBAACfAQAABADtAgCfAAAAAAAAAAD/////AwAAAJ8BAAClAQAABADtAgCfAAAAAAAAAAD/////AwAAAKUBAACnAQAABADtAgCfpwEAANAFAAAEAO0ADp8AAAAAAAAAAP////8DAAAApQEAAKcBAAAEAO0CAJ+nAQAA0AUAAAQA7QAOnwAAAAAAAAAA/////wMAAACqAQAArAEAAAQA7QIAn6wBAADQBQAABADtAA6fAAAAAAAAAAD/////AwAAAHQCAAB1AgAABADtAgKfAAAAAAAAAAD/////AwAAAIECAACHAgAABADtAgKfAAAAAAAAAAD/////AwAAAIcCAACNAgAABADtAgKfAAAAAAAAAAD/////AwAAAI0CAACPAgAABADtAgKfjwIAANAFAAAEAO0AB58AAAAAAAAAAP////8DAAAAngIAAJ8CAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA4AIAAOECAAAEAO0CAp8AAAAAAAAAAP////8DAAAA7QIAAPMCAAAEAO0CAp8AAAAAAAAAAP////8DAAAA8wIAAPkCAAAEAO0CAp8AAAAAAAAAAP////8DAAAA+QIAAPsCAAAEAO0CAp/7AgAA0AUAAAQA7QAHnwAAAAAAAAAA/////wMAAAAKAwAACwMAAAQA7QIBnwAAAAAAAAAA/////wMAAAAvAwAAMAMAAAQA7QIBnwAAAAAAAAAA/////wMAAAAyAwAAOAMAAAQA7QIAnwAAAAAAAAAA/////wMAAABYBQAAWQUAAAQA7QIDnwAAAAAAAAAA/////wMAAABlBQAAawUAAAQA7QIDnwAAAAAAAAAA/////wMAAABrBQAAcQUAAAQA7QIDnwAAAAAAAAAA/////wMAAABxBQAAcwUAAAQA7QIDn3MFAADQBQAABADtAByfAAAAAAAAAAD/////AwAAAJMFAACVBQAABADtAgGflQUAAOAJAAAEAO0AHJ8AAAAAAAAAAP////8DAAAAmwUAAJwFAAAIAJMI7QIBn5MEwQUAAMIFAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAACeBQAAxAUAAAgAkwjtAA+fkwTEBQAAmwYAABIA7QAHn5ME7QAJn5ME7QAPn5MEAAAAAAAAAAD/////AwAAACIGAAAlBgAABADtAgOfAAAAAAAAAAD/////AwAAAAgGAAAKBgAABADtAgOfCgYAAJoGAAAEAO0ACJ8AAAAAAAAAAP////8DAAAAJgYAACwGAAAEAO0CAp8AAAAAAAAAAP////8DAAAALAYAADIGAAAEAO0CAp8AAAAAAAAAAP////8DAAAAMgYAADQGAAAEAO0CAp80BgAAmgYAAAQA7QAInwAAAAAAAAAA/////wMAAABDBgAARAYAAAQA7QIBnwAAAAAAAAAA/////wMAAABOBgAAVwYAAAgAkwjtAgCfkwRqBgAAcwYAAAgAkwTtAgCfkwSGBgAAjwYAAAYA7QIAn5MEAAAAAAAAAAD/////AwAAAI4GAACPBgAABgDtAgGfkwQAAAAAAAAAAP////8DAAAAfgYAAJoGAAAGAJ4EUrgePwAAAAAAAAAA/////wMAAABVBwAAWwcAAAQA7QIEnwAAAAAAAAAA/////wMAAABbBwAAYQcAAAQA7QIEnwAAAAAAAAAA/////wMAAABhBwAAYgcAAAQA7QIEnwAAAAAAAAAA/////wMAAADoBwAA7gcAAAQA7QIGnwAAAAAAAAAA/////wMAAADuBwAA9AcAAAQA7QIGnwAAAAAAAAAA/////wMAAAD0BwAA9gcAAAQA7QIGn/YHAACxCAAABADtAA6fAAAAAAAAAAD/////AwAAAAUIAAAGCAAABADtAgWfAAAAAAAAAAD/////AwAAAMYGAADMBgAABADtAgGfAAAAAAAAAAD/////AwAAAMwGAADSBgAABADtAgGfAAAAAAAAAAD/////AwAAANIGAADUBgAABADtAgGf1AYAALEIAAAEAO0ADp8AAAAAAAAAAP////8DAAAA4wYAAOQGAAAEAO0CAJ8AAAAAAAAAAP////8DAAAALwgAADIIAAAEAO0CA58AAAAAAAAAAP////8DAAAAiQcAAI8HAAAEAO0CBJ8AAAAAAAAAAP////8DAAAAjwcAAJUHAAAEAO0CBJ8AAAAAAAAAAP////8DAAAAlQcAAJcHAAAEAO0CBJ+XBwAAsQgAAAQA7QAOnwAAAAAAAAAA/////wMAAABwBwAAcQcAAAQA7QIDnwAAAAAAAAAA/////wMAAABPCAAAUQgAAAQA7QICn1EIAACxCAAABADtAAyfAAAAAAAAAAD/////AwAAAK8GAACxCAAAGwAQgICAgASfkwQQgICAhQSfkwQQgIDAiASfkwQAAAAAAAAAAP////8DAAAAAQcAALEIAAASAO0AG5+TBO0AG5+TBO0AG5+TBAAAAAAAAAAA/////wMAAAB9CAAAfwgAAAQA7QICn38IAACxCAAABADtABmfAAAAAAAAAAD/////AwAAAH8IAACZCAAABADtABmfAAAAAAAAAAD/////AwAAAP4IAAAECQAABgDtAgCfkwQAAAAAAAAAAP////8DAAAA2ggAANwIAAAEAO0CAp/cCAAADgkAAAQA7QAMnwAAAAAAAAAA/////wMAAABGCQAASAkAAAQA7QICn0gJAABoCQAABADtABmfAAAAAAAAAAD/////AwAAACkJAAArCQAABADtAgGfKwkAAGgJAAAEAO0ADJ8AAAAAAAAAAP////8DAAAALAkAAEoJAAAIAJMI7QIAn5MEXgkAAGQJAAAGAO0CAJ+TBAAAAAAAAAAA/////wMAAAB7CQAAgQkAAAQA7QICnwAAAAAAAAAA/////wMAAACBCQAAhwkAAAQA7QICnwAAAAAAAAAA/////wMAAAC4CQAAugkAAAQA7QICn7oJAADgCQAABADtAAyfAAAAAAAAAAD/////AwAAAHEJAAC8CQAACACTCO0CAJ+TBNYJAADcCQAABgDtAgCfkwQAAAAAAAAAAP////8DAAAAzgkAAOAJAAAGAJ4EhetRPwAAAAAAAAAA/////wMAAAAbCgAAHQoAAAQA7QIBnx0KAABQCgAABADtAAyfAAAAAAAAAAD/////AwAAADUKAAA3CgAAEgDtAgGfkwTtAgGfkwTtAgGfkwQ3CgAAUAoAABIA7QAZn5ME7QAZn5ME7QAZn5MEAAAAAAAAAAD/////AwAAAHgKAAB6CgAABADtAgGfegoAAI0KAAAEAO0ADJ8AAAAAAAAAAP////8DAAAAvwoAAMAKAAAEAO0CAZ8AAAAAAAAAAP////8DAAAAzAoAANIKAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA0goAANgKAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA2AoAANoKAAAEAO0CAZ/aCgAAZgsAAAQA7QAOnwAAAAAAAAAA/////wMAAADrCgAAcAwAAAQA7QAZnwAAAAAAAAAA/////wMAAAACCwAACAsAAAQA7QIBnwAAAAAAAAAA/////wMAAAAICwAADgsAAAQA7QIBnwAAAAAAAAAA/////wMAAAAOCwAAEAsAAAQA7QIBnxALAABmCwAABADtAA6fAAAAAAAAAAD/////AwAAACELAAAwDAAABADtAAyfAAAAAAAAAAD/////AwAAAC8LAAAwCwAABADtAgGfAAAAAAAAAAD/////AwAAADALAAA2CwAABADtAgGfAAAAAAAAAAD/////AwAAADwLAABCCwAABADtAgGfAAAAAAAAAAD/////AwAAAEILAABICwAABADtAgGfAAAAAAAAAAD/////AwAAAEgLAABKCwAABADtAgGfSgsAAGYLAAAEAO0ADp8AAAAAAAAAAP////8DAAAAWwsAAHAMAAAEAO0ADp8AAAAAAAAAAP////8DAAAAnAsAAJ4LAAAEAO0CAZ+eCwAAzAsAAAQA7QAMnwAAAAAAAAAA/////wMAAACnCwAAqAsAAAgAkwjtAgGfkwTHCwAAyAsAAAYA7QIBn5MEAAAAAAAAAAD/////AwAAAP8LAAAIDAAACACTCO0CAJ+TBCUMAAAuDAAABgDtAgCfkwQAAAAAAAAAAP////8DAAAASwwAAEwMAAAIAJMI7QIBn5MEWwwAAFwMAAAIAJME7QIBn5MEawwAAGwMAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAAA7DAAAPQwAAAQA7QIBnz0MAABwDAAABADtAAyfAAAAAAAAAAD/////AwAAAM8MAADQDAAABADtAgOfAAAAAAAAAAD/////AwAAANwMAADiDAAABADtAgOfAAAAAAAAAAD/////AwAAAOIMAADoDAAABADtAgOfAAAAAAAAAAD/////AwAAAOgMAADqDAAABADtAgOf6gwAAP4NAAAEAO0ADp8AAAAAAAAAAP////8DAAAA+QwAAPoMAAAEAO0CAp8AAAAAAAAAAP////8DAAAAMQ0AADINAAAEAO0CA58AAAAAAAAAAP////8DAAAAPg0AAEQNAAAEAO0CA58AAAAAAAAAAP////8DAAAARA0AAEoNAAAEAO0CA58AAAAAAAAAAP////8DAAAASg0AAEwNAAAEAO0CA59MDQAA/g0AAAQA7QAOnwAAAAAAAAAA/////wMAAABbDQAAXA0AAAQA7QICnwAAAAAAAAAA/////wMAAABoDQAAag0AAAQA7QIBn2oNAAD+DQAABADtAAyfAAAAAAAAAAD/////AwAAAHMNAAB0DQAACACTCO0CAZ+TBO0NAADuDQAABgDtAgGfkwQAAAAAAAAAAP////8DAAAAhQ0AAIsNAAAEAO0CA58AAAAAAAAAAP////8DAAAAkQ0AAJcNAAAEAO0CA58AAAAAAAAAAP////8DAAAAlw0AAJ0NAAAEAO0CA58AAAAAAAAAAP////8DAAAAnQ0AAJ8NAAAEAO0CA5+fDQAA/g0AAAQA7QAOnwAAAAAAAAAA/////wMAAACuDQAAsA0AAAQA7QICn7ANAAD+DQAABADtAA6fAAAAAAAAAAD/////AwAAALENAACzDQAABADtAgGfsw0AAP4NAAAEAO0AG58AAAAAAAAAAP////8DAAAAwQ0AAMINAAAIAJMI7QIBn5ME+Q0AAPoNAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAAAhDgAAIg4AAAQA7QICnwAAAAAAAAAA/////wMAAAA7DgAAPA4AAAQA7QICnwAAAAAAAAAA/////wMAAABIDgAATg4AAAQA7QICnwAAAAAAAAAA/////wMAAABODgAAVA4AAAQA7QICnwAAAAAAAAAA/////wMAAABUDgAAVg4AAAQA7QICn1YOAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAHwOAAB+DgAABADtAgOffg4AAAwQAAAEAO0ADp8AAAAAAAAAAP////8DAAAAfA4AAH4OAAAEAO0CA59+DgAADBAAAAQA7QAOnwAAAAAAAAAA/////wMAAACQDgAAkQ4AAAQA7QIDnwAAAAAAAAAA/////wMAAACdDgAAow4AAAQA7QIDnwAAAAAAAAAA/////wMAAACjDgAAqQ4AAAQA7QIDnwAAAAAAAAAA/////wMAAACpDgAAqw4AAAQA7QIDn6sOAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAALsOAAC9DgAABADtAgGfvQ4AAAwQAAAEAO0ACJ8AAAAAAAAAAP////8DAAAA4g4AAOQOAAAEAO0CA5/kDgAADBAAAAQA7QAOnwAAAAAAAAAA/////wMAAADiDgAA5A4AAAQA7QIDn+QOAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAOgOAADuDgAABADtAgOfAAAAAAAAAAD/////AwAAAPQOAAD6DgAABADtAgOfAAAAAAAAAAD/////AwAAAPoOAAAADwAABADtAgOfAAAAAAAAAAD/////AwAAAAAPAAACDwAABADtAgOfAg8AAAwQAAAEAO0ADp8AAAAAAAAAAP////8DAAAAEQ8AABIPAAAEAO0CAp8AAAAAAAAAAP////8DAAAAHQ8AAIIPAAAIAJMI7QIAn5ME9g8AAPwPAAAGAO0CAJ+TBAAAAAAAAAAA/////wMAAABGDwAATA8AAAQA7QIEnwAAAAAAAAAA/////wMAAABMDwAAUg8AAAQA7QIEnwAAAAAAAAAA/////wMAAABSDwAAVA8AAAQA7QIEn1QPAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAH4PAACADwAABADtAgKfgA8AAAwQAAAEAO0AGZ8AAAAAAAAAAP////8DAAAAkw8AAJkPAAAEAO0CA58AAAAAAAAAAP////8DAAAAnw8AAKUPAAAEAO0CA58AAAAAAAAAAP////8DAAAApQ8AAKsPAAAEAO0CA58AAAAAAAAAAP////8DAAAAqw8AAK0PAAAEAO0CA5+tDwAADBAAAAQA7QAOnwAAAAAAAAAA/////wMAAAC8DwAAvg8AAAQA7QICn74PAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAL8PAADBDwAABADtAgGfwQ8AAAwQAAAEAO0AG58AAAAAAAAAAP////8DAAAAzw8AANAPAAAIAJMI7QIBn5MEBxAAAAgQAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAAB4EAAAehAAAAQA7QICn3oQAACwEAAABADtABmfAAAAAAAAAAD/////AwAAABsQAAAcEAAABADtAgGfAAAAAAAAAAD/////AwAAABwQAAAiEAAABADtAgGfAAAAAAAAAAD/////AwAAACgQAAAuEAAABADtAgGfAAAAAAAAAAD/////AwAAAC4QAAA0EAAABADtAgGfAAAAAAAAAAD/////AwAAADQQAAA2EAAABADtAgGfNhAAALAQAAAEAO0ADp8AAAAAAAAAAP////8DAAAARRAAAEcQAAAEAO0CAJ9HEAAAsBAAAAQA7QAOnwAAAAAAAAAA/////wMAAACDEAAAhRAAAAQA7QICn4UQAACwEAAABADtAA6fAAAAAAAAAAD/////AwAAAFIQAACHEAAACACTCO0CAJ+TBKYQAACsEAAABgDtAgCfkwQAAAAAAAAAAP////8DAAAA9BAAAPYQAAAEAO0CAZ/2EAAAVhEAAAQA7QAZnwAAAAAAAAAA/////wMAAAAZEQAAHxEAAAQA7QICnwAAAAAAAAAA/////wMAAAAfEQAAIREAAAQA7QICnyERAABWEQAABADtAA6fAAAAAAAAAAD/////AwAAADMRAAA+EQAACACTCO0ADJ+TBD4RAABEEQAADgCTBO0CAJ+TBO0ADJ+TBEQRAABGEQAACACTCO0ADJ+TBE4RAABUEQAABgDtAgCfkwQAAAAAAAAAAP////8DAAAAGRIAABsSAAAEAO0CAp8bEgAANBIAAAQA7QAQnwAAAAAAAAAA/////wMAAAAcEgAAHxIAAAQA7QIBnwAAAAAAAAAA/////wMAAAAwEgAAMxIAAAQA7QIBnwAAAAAAAAAA//////7///8AAAAAKQAAAAQA7QACnwAAAAAAAAAA//////7///8AAAAAKQAAAAIAMJ+EAAAAhgAAAAQA7QIBn4YAAACJAAAABADtAASfAAAAAAAAAAD//////v///wAAAAApAAAABADtAAKfAAAAAAAAAAD//////v///wAAAAApAAAAAgAwn3YAAAB4AAAABADtAgGfeAAAAHsAAAAEAO0ABJ8AAAAAAAAAAP////9HEgAAAAAAADMAAAAEAO0AAZ8AAAAAAAAAAP////9HEgAAAAAAADMAAAADABEAn2gAAABqAAAABADtAgGfagAAAG0AAAAEAO0AA58AAAAAAAAAAP/////jEgAAAAAAAFQAAAAEAO0ACp8AAAAAAAAAAP/////jEgAAMQAAAFQAAAADABEAnwAAAAAAAAAA/////+MSAAAAAAAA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AK4FAAAEAO0CAZ8AAAAAAAAAAP/////jEgAArwUAALUFAAAEAO0CAJ8AAAAAAAAAAP/////jEgAA+AUAAPoFAAAEAO0CAp/6BQAAygYAAAQA7QAfnwAAAAAAAAAA/////+MSAADxBQAA8wUAAAQA7QIBn/MFAADKBgAABADtAB6fAAAAAAAAAAD/////4xIAAOkFAADrBQAABADtAgGf6wUAAMoGAAAEAO0AGJ8AAAAAAAAAAP/////jEgAA4gUAAOQFAAAEAO0CAJ/kBQAAygYAAAQA7QAVnwAAAAAAAAAA/////+MSAAD8BQAA/gUAAAQA7QIAn/4FAADKBgAABADtAB2fAAAAAAAAAAD/////4xIAAPwFAAD+BQAABADtAgCf/gUAAAcGAAAEAO0AHZ8AAAAAAAAAAP/////jEgAAMQYAAGUMAAAEAO0AFJ8AAAAAAAAAAP/////jEgAAWQYAAGUMAAAEAO0AFZ8AAAAAAAAAAP/////jEgAAXgwAAGAMAAAEAO0CAJ8AAAAAAAAAAP/////jEgAA6gYAAAkHAAAEAO0AHZ8zDAAAZQwAAAQA7QAdnwAAAAAAAAAA/////+MSAAD3BgAACQcAAAQA7QAenywMAABlDAAABADtAB6fAAAAAAAAAAD/////4xIAACoHAAAsBwAABADtAgCfLAcAAJMHAAAEAO0AGJ8AAAAAAAAAAP/////jEgAARQcAAEcHAAAEAO0CAJ9HBwAAkwcAAAQA7QAfnwAAAAAAAAAA/////+MSAABlBwAAYwgAAAQA7QAYn4cIAADuCgAABADtABifAAAAAAAAAAD/////4xIAAHQHAADuCgAABADtABafAAAAAAAAAAD/////4xIAAIMHAADuCgAABADtAB+fAAAAAAAAAAD/////4xIAAKQIAADACAAACACTCO0AG5+TBMAIAADcCAAADgCTBO0AIJ+TBO0AG5+TBNwIAADvCgAAEgDtACGfkwTtACCfkwTtABufkwRCCwAAXQsAAAgAkwjtABufkwQAAAAAAAAAAP/////jEgAAnwcAAKgHAAAIAJMI7QIAn5MEGggAACMIAAAIAJME7QIAn5MEAAAAAAAAAAD/////4xIAALAHAACxBwAACACTCO0CAZ+TBCsIAAAsCAAACACTBO0CAZ+TBAAAAAAAAAAA/////+MSAACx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c3QAc3RhcnQAZG90AGljb3VudAB1bnNpZ25lZCBpbnQAdW5pdABkb29ybGlnaHQAd2luZG93TGlnaHQAdG9wU29mdABsaWZ0AG1lbXNldABmbG9hdABjb2F0AG1hdABnbG9zcwBnbGFzcwBwb3MAYXhpcwB0aGlzAGFicwBhdGxhcwBtaXJyb3IAZmxvb3IAY29sb3IAb3V0ZXIAc2NhdHRlcgBmZWF0aGVyAHVuZGVyAHVuc2lnbmVkIGNoYXIAY2xlYXIAYmFyAHNxAGVuZ2luZS9mYWxsYmFjay5jcHAAc3RyaXAAY2xpcABvAHN1bgBtaW4AZ3JhaW4AZ3JlZW4Ac2NyZWVuAHNoZWVuAGxpZ2h0T24Abm9ybQB0cmFuc2Zvcm0Ad2FybQByb29tAHJpbQBjb29sAGJvb2wAY29sAG1ldGFsAG5vcm1hbABNYXRlcmlhbABtYXNrAGtpY2sAdHJhY2sAcHJvagAvd29ya3NwYWNlL3NpdGVzL3ZlbGFyLWhtaQBkZXB0aABmb2cAY2VpbGluZwBmYWNpbmcAYnVmAF9aNHVuaXRmAF9aM2Fic2YAX1o1Zmxvb3JmAF9aMnNxZgBfWjNtYXhmZgBfWjNtaW5mZgBfWjVzaGFkZTR2ZWMzU19TX1NfaWZmZmZmZgBfWjRlZGdlZmZmAF9aNGJhbmRmZmYAX1pONHZlYzNDMkVmZmYAX1o1cGhhc2VmAF9aNHRvbmVmAF9aTks0dmVjM21sRWYAcmVzb2x2ZQBibHVlAGJ5dGUAcGhhc2UAYmFzZQB0b25lAGdhdWdlAHJpZGdlAGVkZ2UAc3RyaWRlAHNoYWRlAGdyb3VuZABraW5kAGJlbmQAYmFuZAByZWQAc2VlZABzcmMAYXJjAHNwZWMAYgBjYW1lcmEAcmdiYQBfWk5LNHZlYzNwbEVTXwBfWk5LNHZlYzNtaUVTXwBfWjNkb3Q0dmVjM1NfAFoAWQBYAFcAUgBOAEgARQBEAEMAQgBBAF9aNG5vcm00dmVjMwBfWjl0cmFuc2Zvcm1QZjR2ZWMzAHUzMgB5MQB4MQB5MAB4MABvcGVyYXRvci0Ab3BlcmF0b3IrAG9wZXJhdG9yKgBjbGFuZyB2ZXJzaW9uIDE4LjEuNiAoaHR0cHM6Ly9naXRodWIuY29tL3ppZ2xhbmcvemlnLWJvb3RzdHJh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");var vx=["trim","paint","glass","lacquer","metal","rubber","lamp","lit","display","road","city","srpaint","srglass","asphalt"],Ho=i=>Math.max(0,vx.indexOf(i)),Fc=new Map;function Go(i){return Fc.has(i)||Fc.set(i,i.slice(1).match(/../g).map(e=>parseInt(e,16))),Fc.get(i)}var yx=`
varying vec3 wpos;
varying vec3 wnormal;
uniform float mirrorPass,bend;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 vec3 axis=vec3(1.,1.-2.*mirrorPass,1.);
 float arc=min(p.x+3.,0.);p.z+=arc*arc*bend;
 wpos=p.xyz*axis;
 wnormal=mat3(modelMatrix)*normal*axis;
 wnormal.x-=wnormal.z*arc*2.*bend;
 gl_Position=projectionMatrix*viewMatrix*p;
}`,Mx=`
varying vec3 wpos;
varying vec3 wnormal;
uniform vec3 pigment;uniform sampler2D atlas;
uniform int category;
uniform float polish,daylight,studio,lamps,mirrorPass;
`+md+`
void main(){
 vec3 viewer=cameraPosition*vec3(1.,1.-2.*mirrorPass,1.);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 vec3 radiance=shade(wpos,normalize(wnormal),normalize(viewer-wpos),pigment,category,polish,daylight,studio,lamps,mirrorPass,grain);
 if(category==8){
 bool gauge=wpos.z>.228;
 float u=gauge?.5-(wpos.z-.432)/.346:.5-wpos.z/.434;
 float v=gauge?(904.-(wpos.y-.966)*368./.106)/1088.:(360.-(wpos.y-.895)*720./.248)/1088.;
 radiance=texture2D(atlas,vec2(u,v)).rgb*255.;
 }
 float transparency=category==2&&mirrorPass<.5?.82+.15*pow(1.-abs(dot(normalize(wnormal),normalize(viewer-wpos))),3.):1.;
 gl_FragColor=vec4(radiance/255.,transparency);
}`;function Sx(i,e,t){let n=new Do({canvas:i,context:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),r=new Map,s,a;function o(f,l,c,u,d,h){(i.width!==u||i.height!==d)&&n.setSize(u,d,!1),s||(s=new rs(Vo(c)),s.flipY=!1);let g=JSON.stringify([c.temp,c.cool,c.auto,c.fan,c.power,c.page]);g!==a&&(Vo(c),s.needsUpdate=!0,a=g);let x=[c.gloss*.01,c.sun,Number(c.studio),Number(c.lamps),h,c.bend||0];f.traverseVisible(m=>{if(!m.isMesh)return;let p=m.material;if(!p.isShaderMaterial){let y=r.get(p);y||(y=new on({transparent:p.userData.finish==="glass",side:gn,vertexShader:yx,fragmentShader:Mx,uniforms:{atlas:{value:s},pigment:{value:new F},category:{value:Ho(p.userData.finish)},polish:{value:1},daylight:{value:1},studio:{value:1},lamps:{value:1},mirrorPass:{value:0},bend:{value:0}}}),y.forceSinglePass=!0,y.userData=p.userData,r.set(p,y)),m.material=y}let _=m.material.uniforms;_.pigment.value.fromArray(Go(m.material.userData.hex)),["polish","daylight","studio","lamps","mirrorPass","bend"].forEach((y,v)=>_[y].value=x[v])}),f.scale.y=h?-1:1,n.render(f,l),h&&(t.clearRect(0,0,t.canvas.width,t.canvas.height),t.drawImage(i,0,0,t.canvas.width,t.canvas.height))}return o}function bx(i,e){let t=new WebAssembly.Instance(new WebAssembly.Module(gd)).exports,n=i.getContext("2d"),r=new yt,s=new yt().makeScale(1,-1,1),a=t.start(),o=a,f=o+64,l=f+64,c=l+48,u=c+16,d=u+1280*1088*4,h,g,x,m,p;function _(y){let v=t.memory;y>v.buffer.byteLength&&v.grow(Math.ceil((y-v.buffer.byteLength)/65536)),g!==v.buffer&&(g=v.buffer,x=new Uint8ClampedArray(g),m=new Uint32Array(g),p=new Float32Array(g))}return function(v,w,b,E,C,S,A){let I=S?e:n;(I.canvas.width!==E||I.canvas.height!==C)&&(I.canvas.width=E,I.canvas.height=C);let D=E*C,z=d,L=z+D*4,V=L+D*4;_(V+100);let G=JSON.stringify([b.temp,b.cool,b.auto,b.fan,b.power,b.page]);if(G!==h){let re=Vo(b);x.set(re.getContext("2d").getImageData(0,0,1280,1088).data,u),h=G}t.clear(z,D*2),r.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),S&&r.multiply(s),p.set(r.elements,f/4),p.set([w.position.x,(S?-1:1)*w.position.y,w.position.z],c/4),p.set([b.gloss*.01,b.sun,Number(b.studio),Number(b.lamps),S,b.bend||0],l/4+4);let j=[],N=new Vi().setFromProjectionMatrix(r);v.traverseVisible(re=>{re.isMesh&&(!b.bend&&!N.intersectsObject(re)||(re.material.userData.finish==="glass"?j.push(re):Q(re)))});for(let re of j)Q(re);function Q(re){let we=re.geometry,qe=we.attributes.position,ot=we.attributes.normal,je=we.index,$=qe.count*12,ee=V+$,k=ee+$,te=k+4*je.count;_(te+t.stride()*qe.count);let{hex:ie,finish:he}=re.material.userData;p.set(Go(ie),l/4),m[l/4+3]=Ho(he),p.set(re.matrixWorld.elements,o/4),p.set(qe.array,V/4),p.set(ot.array,ee/4),m.set(je.array,k/4),t.draw(E,C,z,L,te,o,f,V,ee,k,qe.count,je.count,l,c,A||S?1:0,u)}S||t.resolve(E,C,L,z);let le=S?L:z;I.putImageData(new ImageData(x.subarray(le,le+4*D),E,C),0,0)}}function xd(i){let e=i.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}),t=document.getElementById("trace").getContext("2d"),n=e?Sx(i,e,t):bx(i,t);return{gl:!!e,draw(r,s,a,o,f,l){let c=innerWidth,u=innerHeight,d=Math.sqrt(4096e3/(c*u)),h=e?Math.min(3,Math.max(1,devicePixelRatio,Math.min(d,2)),d*1.3):Math.min(3,(o?1.34:1)*d,o?2.4:1.48);!o&&!e&&(l?h=Math.min(h,1.28,d*.78):a.fly&&(h=Math.min(h,d*.615)));let g=Math.round(c*h),x=Math.round(u*h);if(s.updateMatrixWorld(),r.updateMatrixWorld(),f>.001){let m=Math.min(!o&&!e?896:1280,g),p=Math.round(m*u/c);e&&(t.canvas.width!==m||t.canvas.height!==p)&&(t.canvas.width=m,t.canvas.height=p),n(r,s,a,e?g:m,e?x:p,1,!0)}t.canvas.style.opacity=f*(a.studio?.66:a.weather==="rain"?.76:.49),n(r,s,a,g,x,0,!o)}}}var Nc=(i,e,t,n,r,s)=>{let a=i.createLinearGradient(e,t,n,r);return s.forEach(([o,f])=>a.addColorStop(o,f)),a};function _d(i,e,t,n,r,s,a,o,f){let l=r.time===0,c=r.time===2,u=nt(.483-(a-.145)*.74,.015,.58)*t,d=e,h=t,g=s+.85;i.save(),i.fillStyle=Nc(i,0,0,0,t,[[0,l?"#293648":"#04060b"],[.43,l?"#647686":c?"#111628":"#17212d"],[1,"#020408"]]),i.fillRect(0,0,e,t);let x=c?"#447fc5":l?"#eff9ff":"#c9ddf5",m=w=>u-t*.081*(w-.5)**2*4,p=.55+.33*Math.cos(g*2);Dt(i,d*p,u,d*.84,h*.48,l?"#e7f3ff94":c?"#274174a8":"#546c91a1","#060b1000");let _=Math.max(12,d*.018),y=g*e*.44%(_*7);for(let w=-8;w<Math.ceil(d/_)+9;w++){let b=w*_+y,E=b/e,C=m(E),S=.66+.3*Math.cos(w*.14-.78*o*.02);i.fillStyle="rgba(0,3,6,"+S*.36+")",i.beginPath(),i.moveTo(b,C),i.lineTo(b+_*.38,C),i.lineTo(b+_*.38+(E-.5)*h*.15,0),i.lineTo(b+(E-.5)*h*.15,0),i.fill(),i.strokeStyle="rgba(203,221,240,"+S*.095+")",i.lineWidth=1,i.beginPath(),i.moveTo(b,C),i.lineTo(b+(E-.5)*h*.15,0),i.stroke()}i.fillStyle=Nc(i,0,0,0,u,[[0,"#050812ca"],[.52,"#060c150e"],[1,"#07101c7d"]]),i.fillRect(0,0,e,u),i.beginPath(),i.moveTo(-1,h);for(let w=-1;w<=101;w++)i.lineTo(w/100*d,m(w/100));i.lineTo(d,h),i.closePath(),i.fillStyle=Nc(i,0,Math.max(0,u-h*.09),0,h,[[0,l?"#adb8c5":"#222f41"],[.21,l?"#99a9b9":c?"#152238":"#3b4b60"],[.57,l?"#344353":"#131c28"],[1,"#04060a"]]),i.fill(),i.save(),i.clip(),Dt(i,d*p,u,d*.55,h*.4,l?"#f8ffffb3":"#c5e3ff75","#97c7ff00");for(let w=0;w<2;w++){let b=v(.07+w*.66+g*.4);Dt(i,d*b,u,e*.095,t*.55,"#c5ebff37","#b1d8ff00")}i.restore();function v(w){return w-Math.floor(w)}for(let w of[0,1]){i.beginPath();for(let b=-1;b<=101;b++)i.lineTo(b/100*d,m(b/100)-h*(.009+w*.009));i.strokeStyle=w?"#000a":x,i.shadowBlur=w?0:16,i.shadowColor=x,i.lineWidth=w?.9:h*.0021,i.stroke(),i.shadowBlur=0}for(let w=0;w<3;w++){let b=e*v(.15+w*.365+g*.34+.069*Math.sin(o*.24+w)),E=m(b/e);Dt(i,b,E-h*.005,e*.16,t*.087,l?"#ebfaff9a":c?"#41afffa3":"#acc9e982","#bad4e900")}if(f<.45){let w=nt(1-f*3);for(let b of[3.65,3.68,3.74]){i.beginPath();for(let E=0;E<=220;E++){let C=be*E/110,S=Bt(n,Math.cos(C)*b,0,Math.sin(C)*b);i.lineTo(S[0],S[1])}i.strokeStyle=b===3.68?"#b8ced367":b===3.65?"#00000088":"#1619225e",i.globalAlpha=w,i.lineWidth=b===3.65?2:1,i.stroke()}i.globalAlpha=w;for(let[b,E,C,S,A]of[[0,0,3.55,1.7,.85],[0,0,3.06,1.49,.94],[0,0,2.69,1.23,.99],...[-1.515,1.495].flatMap(I=>[-.855,.855].map(D=>[I,D,.48,.244,1]))]){let[I,D]=Bt(n,b,0,E),[z,L]=Bt(n,b+C,0,E),[V,G]=Bt(n,b,0,E+S);i.save(),i.transform(z-I,L-D,V-I,G-D,I,D),Dt(i,0,0,1,1,"rgba(0,2,6,"+A+")","#02040700"),i.restore()}}i.restore()}var Lr=i=>i-Math.floor(i),dt=i=>Lr(Math.sin(i*143.233+43)*43758.545);function Ax(i){let e=Math.floor(i),t=i-e;return Ce(dt(e),dt(e+1),t*t*(3-2*t))}function Bc(i){let e=0;for(let t=0;t<8;t++)e+=(Ax(i*2**t)-.5)*.535**t;return e}function ai(i,e,t,...n){let r=i.createLinearGradient(0,e,0,t);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),r}function Dt(i,e,t,n,r,s,a="#fff0"){i.save(),i.translate(e,t),i.scale(n,r);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,s),o.addColorStop(1,a),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function Bt(i,e,t,n){let r=bt(e,t,n).project(i);return[(r.x+1)*innerWidth*.5,(1-r.y)*innerHeight*.5,r.z]}function Oc(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function vd(i){let e=i.getContext("2d"),t="",n,r,s="",a=Oc(768,256);return function(f,l,c,u,d,h,g){let x=innerWidth,m=innerHeight,p=Math.min(devicePixelRatio,1.5);if((i.width!==Math.round(x*p)||i.height!==Math.round(m*p))&&(i.width=Math.round(x*p),i.height=Math.round(m*p),e.scale(p,p)),(!l.paused||!l.frozen)&&(l.frozen=c),h>.84){if(l.angle===0)wx(e,x,m,l,l.paused?l.frozen:c,f);else{e.fillStyle=ai(e,0,m,"#1b3146","#152739","#132131"),e.fillRect(0,0,x,m);for(let L=0;L<12;L++)for(let V=-1;V<=7;V++){let G=x*L/12,j=m*(V+Lr(l.frozen*.295))/7;e.fillStyle=(L+V)%2?"#23384b":"#293749",e.fillRect(G+4,j+3,x*.073,m*.118),e.strokeStyle="#b9dafa21",e.strokeRect(G+5,j+4,x*.073,m*.118)}}return}if(l.studio&&h===0){_d(e,x,m,f,l,u,d,c,g);return}let _=l.time,y=_===2,v=_===0,w=l.weather!=="clear",b=l.weather==="snow",E=(u+.69)*.2,C=m*nt(.456-(d-.16)*.5-h*.14+g*.023,.14,.54),S=x*(.766+.29*Math.sin(E*2.6)),A=C-m*(y?.197:v?.119:.062),I=[x,m,_,l.weather,u.toFixed(3),d.toFixed(3),h.toFixed(1),g.toFixed(1)].join();if(t!==I){t=I,n=Oc(x*p,m*p);let L=n;L.scale(p,p);let V=y?["#040c1e","#122543","#33527b"]:v?["#427ab3","#8cc0e2","#effbff"]:["#101f39","#284b75","#6689ae","#f5c6b3"];if(w&&(V=y?["#030917","#12273b","#3e5068"]:["#18273e","#6f879f","#cbdeee"]),L.fillStyle=ai(L,0,C,...V),L.fillRect(0,0,x,C+1),y||!v&&!w)for(let N=0;N<(y?340:75);N++)L.fillStyle="rgba(220,237,255,"+dt(N*3)*.72+")",L.fillRect(Lr(dt(N+9)+E*.12)*x,dt(N+12)*C*.73,dt(N)*1.7,1);w||(!y&&!v&&(Dt(L,S,A,x*.5,m*.27,"#ffb583c7","#ff934500"),Dt(L,S,A,x*.19,m*.134,"#ffe6bded","#ffb79800")),Dt(L,S,A,m*.112,m*.112,y?"#9acbff85":"#fffadb","#ffffff00"),L.fillStyle=y?"#d7ebff":"#fffbea",L.beginPath(),L.arc(S,A,m*(y?.018:.012),0,be*2),L.fill());let G=y?["#2f4667","#243956","#1c2c46","#12223c","#091728"]:v?["#bed4df","#99bbd1","#759dbb","#537c99","#325675"]:["#9a92a0","#747d97","#4d6381","#2f4b69","#172e4c"];for(let N=0;N<5;N++){let Q=[],le=12.7*N+E*(.25+N*.085);L.beginPath(),L.moveTo(0,C+1);for(let re=0;re<=x+1;re++){let we=re/x,qe=C-m*nt(.11-.022*N+.068*Bc(we*7+le)+.054*Math.cos(6.28*(we+E*.3)+N*.48)+.026*Bc(we*27+le),.003,.245);qe=Ce(qe,C-m*.009,nt(1-Math.abs(re-S)/(.245*x))*.76),Q.push(qe),L.lineTo(re,qe)}L.lineTo(x,C+1),L.closePath(),L.fillStyle=ai(L,C-m*.17,C,G[N],G[N],G[Math.max(0,N-1)]),L.fill(),L.save(),L.clip();for(let re=0;re<x;re+=2){let we=(Q[re]-Q[Math.min(x,re+6)])/6,qe=nt(we*.095)*(.46+dt(re)*.44);L.fillStyle="rgba(235,241,255,"+qe+")",L.beginPath(),L.moveTo(re,Q[re]),L.lineTo(re+2,Q[re]),L.lineTo(re-36,Q[re]+32+dt(re)*30),L.fill()}!y&&!w&&Dt(L,S,C,x*.44,m*.205,v?"#e5f5ff9e":"#ffbc9666","#ffffff00"),L.restore()}let j=C+m*.052;L.fillStyle=ai(L,C,j,y?"#314361":v?"#bad8ed":"#9eaabd",y?"#13243b":v?"#7294a8":"#445d79"),L.fillRect(0,C,x,j-C+1),L.fillStyle=ai(L,j,m,...y?["#1b2d48","#0d192c","#050c17"]:v?["#acc1d0","#7a96aa","#354a60"]:["#5b728b","#293f5a","#101f35","#091426"]),L.fillRect(0,j,x,m),Dt(L,S,C,x*.258,m*.53,y?"#6595dc48":w?"#bfd8ff40":v?"#fff9e0aa":"#ffc7a875","#bfd7f000");for(let N=0;N<5e3;N++){let Q=dt(N+99),le=x*dt(N*5),re=C+Q*(m-C);L.fillStyle="rgba("+(N%2?"224,238,255,":"5,15,25,")+(.017+dt(N)*.065)+")",L.fillRect(le,re,1+dt(N*13)*(Q*7+2),.4+Q*.5)}if(s!==_+l.weather||!l.probe){s=_+l.weather;for(let N=0;N<4;N++)a.save(),a.translate(192*N+(N%2?192:0),0),a.scale(N%2?-1:1,1),a.drawImage(n.canvas,0,0,192,256),a.restore();l.probe=a.getImageData(0,0,768,256).data}if(!r||r.canvas.width!==x*2||r.canvas.height!==m){r=Oc(x*2,m);for(let N=0;N<450;N++){let Q=dt(N*3)*x*2,le=(.12+.25*dt(Math.floor(N/18))+.021*Bc(Q*.012)+.021*dt(N))*m;Dt(r,Q,le,(.015+.13*dt(N+4))*x,(.002+.014*dt(N*8))*m,"#f9d7ca1c","#ffd6c000")}}}let D=e;D.drawImage(n.canvas,0,0,x,m);let z=Lr(c*.004+E*.12)*x;D.globalAlpha=y?.22:w?.96:.59,D.drawImage(r.canvas,-z,0),D.globalAlpha=1;for(let L=0;L<870;L++){let V=dt(L*4),G=dt(L),j=Lr(G+c*(.002+.003*V))*x,N=C+m*V*.052,Q=Math.cos(c*(.73+dt(L+6))+L*23)*.5+.5;D.fillStyle="rgba(220,240,255,"+Q*.22+")",D.fillRect(j,N,2+G*23,.62)}if(!w)for(let L=0;L<225;L++){let V=dt(L),G=S+Math.sin(L*231.7+c*.33)*x*(.007+.071*V)*dt(L*3),j=C+V*m*.16;D.fillStyle="rgba(255,244,221,"+(1-V)*(.45+.35*Math.sin(L+c*1.2))+")",D.fillRect(G,j,1+V*21,1)}if(h<1&&g<.55){D.globalAlpha=(1-h)*nt((.55-g)*5);for(let[L,V,G,j,N]of[[0,0,3.44,1.62,.81],[0,0,2.9,1.29,.93],[0,0,2.45,1.05,.97],...[-1.51,1.495].flatMap(Q=>[-.85,.85].map(le=>[Q,le,.58,.32,1]))]){let[Q,le]=Bt(f,L,0,V),[re,we]=Bt(f,L+G,0,V),[qe,ot]=Bt(f,L,0,V+j);D.save(),D.transform(re-Q,we-le,qe-Q,ot-le,Q,le),Dt(D,0,0,1,1,"rgba(0,5,12,"+N+")","#01061100"),D.restore()}D.globalAlpha=1}}}function wx(i,e,t,n,r,s){let a=n.time===0,o=n.time===2,f=n.weather!=="clear",c=nt(Bt(s,-140,0,-0)[1],t*.08,t*.55)+t*.056;if(i.save(),i.fillStyle=ai(i,0,c,...f?["#263047","#788fa1","#d5e4f5"]:o?["#040917","#0a2441","#1d4b64"]:a?["#3170ae","#86b9de","#ebf7ff"]:["#362e59","#836980","#f8b084","#ffdfb6"]),i.fillRect(0,0,e,c),o&&!f){for(let u=0;u<330;u++){let d=u/330,h=c*(.51+.115*Math.sin(8*d+r*.15)+.139*Math.cos(13*d-r*.1)),g=e*d;i.fillStyle=ai(i,.02,h+c*.14,"#25d2ff00","#35eed817","#31fbd450","#31fbd400"),i.fillRect(g,0,e/325,h+c*.14)}for(let u=0;u<200;u++)i.fillStyle="#eaf5ffc0",i.fillRect(dt(u)*e,dt(5*u+3)*c,1,1)}!o&&!f&&(Dt(i,e*.737,c*.61,e*.26,t*.28,a?"#fffffdbf":"#ffdcbfce","#ffeecc00"),i.fillStyle="#fff7e0",i.beginPath(),i.arc(e*.737,c*.63,t*.019,0,be*2),i.fill()),i.fillStyle=ai(i,c,t,o?"#1a374b":a?"#a3bdd5":"#6a6a85","#192d48","#0c1524"),i.fillRect(0,c-1,e,t);for(let u=0;u<3;u++)for(let d=0;d<90;d++){let h=Lr((d+dt(d*53+u*173)*.62)/90+r*29e-5*(u+1)),g=h*e,x=c*(.83+.062*u),m=(.011+.019*dt(d+7))*e,p=t*(.025+.137*dt(29*d+u))*(.34+.66*Math.abs(h-.5)*2);if(i.globalAlpha=.46+u*.21,i.fillStyle=[a?"#92aabc":"#586484",a?"#708eac":"#38475e",a?"#557794":"#24334b"][u],i.fillRect(g,x-p,m,p+t*.42),i.fillStyle=a?"#c6def68c":"#93cbf366",i.fillRect(g,x-p,m*.084,p),!a)for(let _=1;_<(p+.069*t)/(t*.007);_++)dt(_*d+u)<.51&&(i.fillStyle=_%3?"#c1eaff85":"#ffce9c97",i.fillRect(g+m*.15,x-p+_*t*.007,m*.72,t*.0018))}i.globalAlpha=1,i.fillStyle=ai(i,c*.88,c+.26*t,"#182b4300","#192d48e8","#192d48"),i.fillRect(0,c*.88,e,t),i.restore()}function yd(i,e){let t=new Worker("./trace.js"),n=i.getContext("2d"),r=0,s="",a,o=!1;return t.onmessage=({data:f})=>{f.id===r&&(o=!1,i.width=f.w,i.height=f.h,n.putImageData(new ImageData(f.pixels,f.w,f.h),0,0),i.style.transition="opacity .32s",i.style.opacity=1)},(f,l,c,u)=>{clearTimeout(a),r++,o&&(t.postMessage({cancel:!0,id:r}),o=!1),i.style.transition="none",i.style.opacity=0,!(!c||!l.rt)&&(a=setTimeout(()=>{let d=[u,...e.doors.map(V=>V.t),e.hatch.rotation.z].join("/"),h=d!==s,g=0,x=0,m=[];e.root.traverseVisible(V=>{V.isMesh&&(m.push(V),g+=V.geometry.attributes.position.count,x+=V.geometry.index.count)});let p=h?new Float32Array(g*7):null,_=h?new Uint32Array(x):null,y=new Float32Array(m.length*9),v=0,w=0,b=bt(),E=new We,C=new Int32Array(y.buffer),S=h?new Int32Array(p.buffer):null;m.forEach((V,G)=>{let j=V.geometry,N=j.attributes.position,Q=j.attributes.normal,{hex:le,finish:re}=V.material.userData;if(y.set(Go(le),G*9),C[G*9+3]=Ho(re),!!h){for(let we of j.index.array)_[w++]=v+we;E.getNormalMatrix(V.matrixWorld);for(let we=0;we<N.count;we++,v++)b.fromBufferAttribute(N,we).applyMatrix4(V.matrixWorld).toArray(p,v*7),b.fromBufferAttribute(Q,we).applyMatrix3(E).normalize().toArray(p,v*7+3),S[v*7+6]=G}}),s=d;let A=Math.min(u?730:980,Math.ceil(innerWidth*devicePixelRatio),Math.ceil(910*Math.sqrt(f.aspect))),I=Math.round(A/f.aspect),D=Math.tan(f.fov*Math.PI/360),z=(V,G,j)=>bt(V,G,j).applyQuaternion(f.quaternion).toArray(),L=[...f.position.toArray(),...z(0,0,-1),...z(f.aspect*D,0,0),...z(0,D,0),l.gloss/100,l.sun,+l.studio,+l.lamps,+u];o=!0,t.postMessage({vertices:p,indices:_,table:y,w:A,h:I,id:r,camera:L},h?[p.buffer,_.buffer,y.buffer]:[y.buffer])},85))}}var zc=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}]];var Wo=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var kc=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Vc=[["path",{d:"M20 6 9 17l-5-5"}]];var Hc=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var Xo=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];var qo=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];var Yo=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Qi=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Gc=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];var Jo=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1"}]];var Wc=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];var Xc=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var qc=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var Zo=[["path",{d:"M5 12h14"}]];var Yc=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Jc=[["circle",{cx:"8",cy:"18",r:"4"}],["path",{d:"M12 18V2l7 4"}]];var Zc=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]];var $c=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];var jc=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Kc=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Ur=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Qc=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];var $o=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];var ef=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];var jo=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];var Ko=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var tf=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];var nf=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];var rf=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];var Qo=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Hn=(i,e=24)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">'+(typeof i=="string"?i:i.map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join(""))+"</svg>",Tx='<path d="M2 16v-4l3-1 4-4h6l3 5h3l1 4h-2M6 16h10M4 16H2M17 8l3-4h3"/><circle cx="5" cy="16" r="2"/><circle cx="18" cy="16" r="2"/>',Ex='<path d="M13 5q-3 7 0 14c6 0 9-3 9-7s-3-7-9-7ZM2 8l6-1M2 13l5-1M2 18l6-1"/>',Cx='<path d="m3 21 5-18m8 0 5 18M12 3v3m0 4v4m0 4v3"/>',Rx='<path d="M3 19V9l6-5h12v15zM3 11h18m-6 3h3"/>',Px='<svg viewBox="0 0 49 31" width="43" height="30" fill="currentColor"><path d="M0 29 21 2h6L12 29zM28 4l21 25H37L26 9zM17 29l7-13 7 13-7-4z"/></svg>';var Ix='<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2.2"/><path d="M3 10c6-1 12-1 18 0m-18 2q7 0 7 9m11-9q-7 0-7 9"/>',it=(i,e,t,n="",r)=>'<button type="button" data-do="'+i+'" aria-label="'+t+'" title="'+t+'" class="'+n+'">'+(e?Hn(e,r):"")+"<span>"+t+"</span></button>",sf=[["#8998ac","\u6DB2\u6001\u949B"],["#4789dd","\u6781\u5149\u84DD"],["#dae2ec","\u4E91\u6BCD\u767D"],["#78889f","\u661F\u949B\u94F6"],["#242938","\u66DC\u77F3\u9ED1"],["#bb263f","\u8D64\u971E\u7EA2"],["#9479c5","\u66AE\u5149\u7D2B"],["#378b85","\u677E\u77F3\u9752"]],Md=[Ko,Hc,jo],Sd=[Ko,tf,Yc];function bd(i,e){let t=o=>document.querySelector(o);t("main").innerHTML='<header><div class="brand">'+Px+' AERIS <b>S7</b></div><div class="status"></div></header><section id="stats"></section><aside></aside><section id="info"></section><div id="markers"></div><div id="hint"></div><div id="bottom"><section id="panel"></section><nav></nav></div><div id="pop"></div><div id="toast" role="status"></div>';let n=()=>{t("#clock")&&(t("#clock").textContent=new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1}))};setInterval(n,5e3);let r;function s(o){let f=t("#toast");f.textContent=o,f.className="show",clearTimeout(r),r=setTimeout(()=>f.className="",1800)}function a(){let o=i.page==="sr",f=["inside","ac"].includes(i.page),l=i.page==="doors",c=i.page;t(".status").innerHTML=(o?"":it("swap",i.studio?Qi:Xo,i.studio?"\u5149\u5F71\u5C55\u5385":"\u5C71\u95F4\u6E56\u7554","placebtn",18))+it("weather",i.weather==="clear"?Sd[i.time]:Md[["clear","rain","snow"].indexOf(i.weather)],(i.weather==="snow"?-3:i.weather==="rain"?16:[26,23,18][i.time])+"\xB0C","weather",21)+Hn(zc,18)+Hn(nf,19)+Hn(ef,19)+'<time id="clock"></time>'+it("full",document.fullscreenElement?qc:Xc,"\u5168\u5C4F","icon",20),n(),t("#stats").innerHTML=f||i.detail?"":o?'<div class="distance"><strong id="speed">0</strong> km/h</div><div class="energy"><b>D</b> <em>SR \u6A21\u62DF\u884C\u9A76</em></div>':'<div class="distance"><strong>526</strong> km</div><div class="energy"><i></i>86% <u></u><b>P</b> \u5DF2\u9A7B\u8F66</div>',t("#info").innerHTML=o?'<div class="navinfo">'+Hn(Zc,27)+'<div><strong id="journey">\u6CBF\u5F53\u524D\u8F66\u9053\u76F4\u884C</strong><small id="lane"></small></div></div>':"",t("aside").innerHTML=o?it("angle",Qi,"\u5207\u6362\u89C6\u89D2","round icon")+it("pause",i.paused?Kc:jc,i.paused?"\u7EE7\u7EED":"\u6682\u505C","round icon"):f?it("center",Yo,"\u89C6\u89D2\u590D\u4F4D","round icon"):it("lock",i.lock?Wc:Jo,i.lock?"\u89E3\u9501":"\u9501\u8F66","round icon "+(i.lock?"on":""))+it("lamps",Ex,"\u8F66\u706F","round icon "+(i.lamps?"on":""))+it("trunk",Tx,"\u540E\u5907\u7BB1","round icon "+(i.trunk?"on":""))+(c==="home"?it("detail",Wo,["\u7EC6\u8282\u7279\u5199","\u67E5\u770B\u524D\u706F","\u8FD4\u56DE\u5168\u8F66"][i.detail],"round icon "+(i.detail?"on":"")):"")+it("center",Yo,"\u89C6\u89D2\u590D\u4F4D","round icon"),t("#hint").innerHTML=i.detail?Hn(Wo,19)+(i.detail===1?" \u8F6E\u6BC2 \xB7 \u518D\u6B21\u70B9\u51FB\u76F8\u673A\u67E5\u770B\u524D\u706F":" \u524D\u706F \xB7 \u518D\u6B21\u70B9\u51FB\u76F8\u673A\u8FD4\u56DE\u5168\u8F66"):c==="home"?Hn($o,19)+" \u62D6\u52A8\u65CB\u8F6C \xB7 \u70B9\u51FB\u8F66\u95E8\u5F00\u5408":"",t("nav").innerHTML=[["home",kc,"\u603B\u89C8"],["doors",Rx,"\u8F66\u63A7"],["inside",Ix,"\u5EA7\u8231"],["paint",$c,"\u8F66\u6F06"],["sr",Cx,"\u884C\u8F66 SR"]].map(([d,h,g])=>it(d,h,g,c===d?"selected":"",26)).join("")+'<u></u><div class="temp">'+it("minus",Zo,"\u964D\u4F4E\u6E29\u5EA6","icon",19)+it("ac",qo,i.temp+"\xB0","air "+(c==="ac"?"selected":""),25)+it("plus",Ur,"\u5347\u9AD8\u6E29\u5EA6","icon",19)+"</div>";let u="";l&&(u='<div class="line doors">'+["\u5DE6\u524D\u95E8","\u5DE6\u540E\u95E8","\u53F3\u524D\u95E8","\u53F3\u540E\u95E8","\u540E\u5907\u7BB1","\u5168\u90E8\u5173\u95ED"].map((d,h)=>it(h===5?"shut":h===4?"trunk":"d"+h,null,d,(h===4?i.trunk:i.doors[h])?"active":"")).join("")+"</div>"),c==="paint"&&(u='<div class="line paints"><span>'+(sf.find(d=>d[0]===i.color)?.[1]||"\u81EA\u5B9A\u4E49")+"</span>"+sf.map(([d,h],g)=>'<button aria-label="'+h+'" title="'+h+'" style="--color:'+d+'" data-do="c'+g+'" class="swatch '+(d===i.color?"chosen":"")+'">'+(d===i.color?Hn(Vc,17):"")+"</button>").join("")+'<label class="swatch custom">'+Hn(Ur,17)+'<input type="color" aria-label="\u81EA\u5B9A\u4E49\u8F66\u6F06" value="'+i.color+'"></label><label class="gloss">\u5149\u6CFD<input aria-label="\u8F66\u6F06\u5149\u6CFD\u5EA6" type="range" min="0" max="100" value="'+i.gloss+'"></label></div>'),f&&c==="inside"&&(u='<div class="line">'+["\u4E3B\u9A7E","\u4E2D\u63A7","\u526F\u9A7E"].map((d,h)=>it("seat"+h,null,d,i.seat===h?"active":"")).join("")+it("ambient",Gc,"\u6C1B\u56F4\u706F",i.ambient!==4?"on":"",18)+it("ac",qo,"\u7A7A\u8C03",i.power?"on":"",19)+"</div>"),c==="ac"&&(u='<div class="line climate">'+it("power",Qc,"\u7A7A\u8C03\u5F00\u5173","icon "+(i.power?"on":""),23)+it("cool",jo,"\u5236\u51B7",i.cool&&i.power?"on":"",18)+"<u></u>"+it("down",Zo,"\u51CF\u5C0F\u98CE\u91CF","icon",17)+"<span>"+Hn(rf,21)+" "+(i.power?i.fan:0)+" \u6863</span>"+it("up",Ur,"\u589E\u5927\u98CE\u91CF","icon",17)+it("auto",null,"\u81EA\u52A8",i.auto&&i.power?"active":"")+"</div>"),o&&(u='<div class="line drivebar">'+["\u57CE\u5E02\u8DEF\u53E3","\u9AD8\u901F\u5DE1\u822A"].map((d,h)=>it("road"+h,null,d,i.road===h?"active":"")).join("")+"<u></u>"+it("angle",Qi,["\u8DDF\u968F","\u4FEF\u89C6","\u81EA\u7531"][i.angle],"",18)+"<u></u>"+it("music",Jc,i.music?"\u5173\u95ED\u97F3\u4E50":"\u97F3\u4E50",i.music?"on":"",18)+"</div>"),t("#panel").innerHTML=u,t("#pop").innerHTML=i.pop?'<div class="row"><strong>\u573A\u666F\u8BBE\u7F6E</strong>'+it("weather",Qo,"\u5173\u95ED","icon",18)+"</div>"+(o?"":'<div class="row place">'+it("studio",Qi,"\u5149\u5F71\u5C55\u5385",i.studio?"active":"",18)+it("lake",Xo,"\u5C71\u95F4\u6E56\u7554",i.studio?"":"active",18)+"</div>")+'<h4>\u65F6\u6BB5</h4><div class="row">'+["\u767D\u663C","\u9EC4\u660F","\u591C\u665A"].map((d,h)=>it("t"+h,Sd[h],d,h===i.time?"active":"",18)).join("")+'</div><h4>\u5929\u6C14</h4><div class="row">'+["\u6674\u6717","\u4E0B\u96E8","\u4E0B\u96EA"].map((d,h)=>it("w"+h,Md[h],d,i.weather===["clear","rain","snow"][h]?"active":"",18)).join("")+"</div>"+(o?"":'<div class="row rt"><span>\u5149\u8FFD\u53CD\u5C04\u4E0E\u73AF\u5883\u906E\u853D</span><button aria-label="\u5149\u8FFD\u53CD\u5C04" role="switch" aria-checked="'+i.rt+'" data-do="rt"></button></div>'):"",t("#markers").innerHTML=l?[0,1,2,3].map(d=>it("d"+d,i.doors[d]?Qo:Ur,["\u5DE6\u524D\u95E8","\u5DE6\u540E\u95E8","\u53F3\u524D\u95E8","\u53F3\u540E\u95E8"][d],"pin icon",15)).join(""):""}return document.addEventListener("click",o=>{let f=o.target.closest("[data-do]")?.dataset.do;if(f){if(f==="full"){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen({navigationUI:"hide"}).then(async()=>{try{await screen.orientation.lock("landscape")}catch{innerWidth<innerHeight&&s("\u8BF7\u5C06\u8BBE\u5907\u6A2A\u653E")}}).catch(()=>s("\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u5168\u5C4F\u6A21\u5F0F")):s("\u8BF7\u5C06\u8BBE\u5907\u6A2A\u653E\u5E76\u4F7F\u7528\u6D4F\u89C8\u5668\u5168\u5C4F\u6A21\u5F0F");return}/^c\d/.test(f)&&(i.color=sf[Number(f[1])][0]),e(f)}}),document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)try{screen.orientation.unlock()}catch{}a()}),document.addEventListener("input",o=>{o.target.type==="range"?(i.gloss=Number(o.target.value),e("gloss")):o.target.type==="color"&&(i.color=o.target.value,e("custom"))}),document.addEventListener("change",o=>{o.target.type==="color"&&a()}),a(),{toast:s,update:a}}var Rt=ye("#162434","road"),Ts=ye("#101b2a","road"),li=ye("#a5bed2","road"),el=ye("#23334a","srglass"),Nr=ye("#658199","road"),oi=ye("#fd4854","lit"),ws=ye("#e6fbff","lit"),Ad=ye("#ffa53a","lit"),Dx=ye("#17202c","rubber"),Lx=["#b3cde5","#8aaccc","#c6d5dd","#89a3ba"],Fr=(i,e,t,n,r,s,a,o=24)=>{let f=yn(i,new Nn(s,s,a,o),e,t,n,r);return f.rotation.x=be/2,f},Ux=i=>new Mi(i.map(e=>bt(...e)),!1,"catmullrom",.44);function Es(i,e,t){for(let[n,r]of[[1,ye("#253951","road")],[.91,ye("#1d3046","road")],[.83,ye("#142337","road")]])Fe(i,r,24,1,(s,a)=>{let o=s*2*be,f=l=>Math.sign(l)*Math.pow(Math.abs(l),.54);return[f(Math.cos(o))*e*.536*a*n,.0015+(1-n)*.031,f(Math.sin(o))*t*.618*a*n]})}function wd(i,e,t,n,r){let s=Math.sign(t),a=ct(i,e,n,t);if(Fr(a,Dx,0,0,0,n,.208,r?36:16),Fr(a,Rt,0,0,s*.108,n*.771,.013),Fr(a,r?Nr:li,0,0,s*.116,n*.683,.008),r){Fr(a,Ts,0,0,s*.123,n*.595,.009);for(let o=0;o<7;o++)Fe(a,li,4,1,(f,l)=>{let c=o*2*be/7+f*.31+l*(.426-.255*f);return[Math.cos(c)*n*(.14+f*.53),Math.sin(c)*n*(.14+f*.53),s*(.132+.013*Math.sin(be*f))]});Fr(a,Rt,0,0,s*.136,n*.177,.027,10),Fr(a,li,0,0,s*.153,n*.097,.005,10),a.name="axle",It(a)}else a.children.slice().forEach(o=>i.attach(o)),i.remove(a)}function Fx(i,e,t,n){let r=t?2.37:2.29,s=t?.975:.926,a=t?1.03:.927,o=t?.377:.345,f=t?1.475:1.419,l=_=>s-.119*Math.pow(Math.abs(_)/r,6)+.023*Math.exp(-(((Math.abs(_)-f)/.5)**2)),c=_=>a+.056*_/r-.116*Math.max(0,-_/r)**4,u=_=>{let y=Math.abs(Math.abs(_)-f),v=o+.033;return y<v?o+Math.sqrt(v*v-y*y):Math.max(.177,o-3*(y-v))},d=n?88:32;for(let _ of[-1,1]){let y=(v,w)=>[v,Ce(u(v),c(v),w),_*(l(v)+.024*Math.sin(be*w)-.02*(1-w)**7)];if(Fe(i,e,d,n?9:3,(v,w)=>y((2*v-1)*r,w)),n){for(let v of[-f,f])Je(i,t?Rt:e,.014,28,w=>{let b=be*w,E=v+(o+.037)*Math.cos(b);return[E,o+(o+.037)*Math.sin(b),_*(l(E)+.006)]}),Fe(i,Ts,22,1,(w,b)=>[v+(o+.031)*Math.cos(be*w),o+(o+.031)*Math.sin(be*w),_*(s-.255*b)]);Je(i,Rt,.028,10,v=>y(Ce(-.984,.984,v),.024));for(let v of[-.992,.135,1.031])Je(i,Rt,.0042,9,w=>y(v,w));for(let v of[-.021,.859])Z(i,li,v,c(v)-.133,_*(l(v)+.024),.145,.021,.017);Z(i,Rt,-.887,a+.066,_*(s+.039),.136,.049,.185,.023),Z(i,e,-.903,a+.087,_*(s+.044),.135,.044,.183,.021),Z(i,ws,-.975,a+.08,_*(s+.07),.008,.012,.096)}}Z(i,Rt,0,.242,0,r*1.96,.164,s*1.61);let h=-1.34,g=t?2.169:1.963;for(let[_,y]of[[-r,h],[g,r]])Fe(i,e,n?14:5,n?18:6,(v,w)=>{let b=Ce(_,y,v),E=2*w-1;return[b,c(b)+.041*(1-E**4),l(b)*E]});let x=Ux([[h,0,0],[-.94,.279,.085],[-.5,t?.571:.43,.144],[-.23,t?.659:.493,.155],[.374,t?.683:.509,.159],[.929,t?.669:.466,.154],[t?1.59:1.28,t?.633:.367,.136],[t?1.941:1.589,t?.517:.195,.084],[g,0,0]]),m=(_,y,v)=>{let{x:w,y:b,z:E}=x.getPoint(_);return[w,c(w)+y*b,v*(l(w)-y*E)]},p=(_,y)=>{let[v,w,b]=m(_,1,1);return[v,w+.041*(1-y**4),b*y]};for(let[_,y,v]of[[0,.309,el],[.309,t?.834:.657,e],[t?.834:.657,1,el]])Fe(i,v,n?20:7,n?14:6,(w,b)=>p(Ce(_,y,w),2*b-1));for(let _ of[-1,1]){Fe(i,el,n?44:17,n?7:2,(y,v)=>m(y,v,_));for(let[y,v,w]of[[0,.088,e],[.424,.456,Rt],[t?.822:.781,1,e]])Fe(i,w,n?10:4,5,(b,E)=>{let C=m(Ce(y,v,b),E,_);return C[2]+=_*.007,C});Je(i,e,.025,n?34:15,y=>m(y,1,_)),n&&(Je(i,li,.006,34,y=>m(y,0,_)),t&&Je(i,Nr,.019,22,y=>{let v=p(.305+.526*y,.872*_);return v[1]+=.022,v}))}for(let _ of[-1,1]){let y=_*r,v=_===-1,w=(C,S,A=0)=>[y+_*(.103*(1-C**4)+A),S,C*l(y)];Fe(i,e,n?26:10,5,(C,S)=>w(2*C-1,Ce(.181,c(y)+.041*(1-(2*C-1)**4),S)));let b=(C,S,A,I,D,z)=>Fe(i,D,n?16:6,1,(L,V)=>w(Ce(C,S,L),A+I*V+.036*Ce(C,S,L)**2,z)),E=c(y)-.188;b(-.969,.969,.202,.092,Rt,.009),b(-.993,.993,E,.126,Rt,.012),b(-.942,.942,E+.077,.02,v?ws:oi,.02);for(let C of[-1,1])if(b(.51*C,.968*C,E+.02,.043,v?ws:oi,.023),n&&(b(.755*C,.95*C,.339,.018,v?ws:oi,.015),!v))for(let S=0;S<6;S++)b(C*(.577+S*.061),C*(.605+S*.061),E+.025,.062,oi,.026);Z(i,Ts,y+_*.113,.454,0,.019,.137,.476),Z(i,Nr,y+_*.126,.463,0,.007,.086,.389),!v&&n&&(Z(i,li,y+_*.13,E+.054,0,.019,.055,.079),t&&Z(i,e,1.925,1.665,0,.191,.05,1.527,.021))}for(let _ of[-f,f])for(let y of[-1,1])wd(i,_,y*(s-.078),o,n);Es(i,r*2,2*s)}function Nx(i,e,t){Z(i,Rt,0,.496,0,6.49,.33,1.948),Z(i,e,-2.439,1.332,0,1.625,1.945,2.01,t?.115:0),Z(i,el,-2.473,1.798,0,1.613,.701,2.029,t?.08:0),Z(i,e,-2.26,2.374,0,1.31,.372,1.941,t?.16:0),Z(i,e,.962,1.891,0,4.984,2.206,2.129,t?.053:0),Z(i,Rt,3.459,1.884,0,.043,2.076,2.035),Z(i,Nr,3.406,.396,0,.156,.146,2.095);for(let n of[-1,1]){if(Z(i,e,3.488,1.884,n*.495,.021,2.012,.963),Z(i,Rt,-2.893,1.579,n*1.14,.154,.292,.109),Z(i,oi,3.495,.61,.77*n,.051,.11,.414),Z(i,ws,-3.262,.89,n*.73,.033,.111,.426),Z(i,oi,3.506,2.816,n*.872,.033,.063,.13),t){for(let r=0;r<21;r++)Z(i,li,-1.421+r*.235,1.895,n*1.067,.024,2.118,.023);for(let r=0;r<6;r++)Z(i,Ad,-1.31+r*.895,.835,n*1.079,.149,.044,.025);for(let r of[1.143,1.903,2.615])Z(i,Nr,3.516,r,n*.904,.041,.091,.197);for(let r of[.192,.689])Z(i,Nr,3.509,1.882,r*n,.04,1.96,.033);Z(i,Rt,3.535,1.396,n*.414,.022,.068,.539),Z(i,oi,3.503,.943,n*.508,.014,.053,.896),Z(i,li,.027,.583,n*1.013,2.75,.127,.078)}for(let r of[-2.437,1.886,2.786])wd(i,r,n*.917,.417,t)}Es(i,6.97,2.123)}function Td(i){let e=new Map;return function(n,r){let s=n+"-"+r%4;if(!e.has(s)){let c=[!0,!1].map(u=>{let d=new Tn,h=ye(Lx[r%4],"srpaint");return n==="truck"?Nx(d,h,u):Fx(d,h,n==="suv",u),It(d),d});e.set(s,c)}let a=ct(i),[o,f]=e.get(s).map(c=>c.clone());a.add(o,f),a.userData.type=n;let l=o.children.filter(c=>c.name==="axle");return a.userData.refresh=(c,u)=>{let d=Math.abs(a.position.x)<(o.visible?33:29);if(o.visible=d,f.visible=!d,d)for(let h of l)h.rotation.z=c/h.position.y;for(let h of(d?o:f).children)(h.name==="stop"||h.material===oi)&&(h.name="stop",h.material=u?ye("#ff2541","lit"):oi)},a}}function Ed(i){let e=ye("#ff6221","road"),t=ye("#f4f4f1","lit"),n=ye("#ffb638","road"),r=[];function s(a,o,f,l,c,u,d,h){return yn(a,new Nn(u,d,h,18),o,f,l,c)}for(let a of[-1,1]){let o=ct(i,0,0,a*5.89);for(let f=0;f<6;f++){let l=ct(o,f*2.09,0,-a*.119);Z(l,Ts,0,.024,0,.459,.044,.459),Z(l,e,0,.058,0,.393,.035,.393);for(let[c,u,d]of[[0,.29,e],[.29,.452,t],[.452,.619,e],[.619,.761,t],[.761,1,e]])s(l,d,0,.071+.343*(c+u),0,.172-.127*u,.172-.127*c,.686*(u-c));s(l,e,0,.757,0,.052,.052,.018),s(l,Rt,0,.768,0,.031,.031,.003),Es(l,.55,.49),It(l)}for(let f=0;f<4;f++){let l=ct(o,-1.716-f*2.02,0,0);Z(l,Rt,0,.061,0,1.94,.116,.546),Z(l,e,0,.183,0,1.963,.211,.531),Z(l,e,0,.474,0,1.946,.524,.294),Z(l,t,0,.74,0,1.95,.073,.337);for(let c=0;c<6;c++)Fe(l,t,1,1,(u,d)=>[-.921+c*.303+.153*u+.118*d,.304+d*.373,-a*.151]);for(let c of[-.756,.756])Z(l,Ts,c,.581,0,.179,.079,.32);if(f===0){s(l,Rt,0,.952,0,.032,.032,.393),Z(l,Rt,0,1.209,0,.104,.523,.59);for(let c of[-1,1])Z(l,n,.069,1.21+c*.076,0,.027,.074,.379).rotation.x=-a*c*.497;s(l,Ad,0,1.534,0,.082,.091,.134)}Es(l,1.97,.531),It(l)}r.push({g:o,e:a})}return(a,o,f)=>{for(let{g:l,e:c}of r){let u=c>0?16:54,d=((a-u+28)%85+85)%85-28;l.position.x=d,l.visible=d<17&&(o||Math.abs(f+d)>21)}}}function Cd(i,e){let t=ct(i,7+e*.46,0,e*6.3),n=ye(e>0?"#68dcde":"#f5ad52","road"),r=ye("#deb493","road"),s=ye("#364b68","road");t.rotation.y=e>0?be:0;function a(f,l,c,u,d,h,g,x){yn(f,new Hi(1,12,9),l,c,u,d).scale.set(h,g,x)}a(t,r,0,1.592,.019,.112,.146,.116),a(t,Rt,0,1.661,-.009,.117,.098,.118),a(t,r,0,1.464,0,.067,.09,.065),a(t,n,0,1.197,0,.211,.338,.132),a(t,s,0,.929,-.007,.176,.128,.124),Z(t,Rt,0,1.19,-.137,.282,.368,.125,.05);for(let f of[-1,1])Je(t,Rt,.018,9,l=>[f*.137,1.365+.053*Math.sin(l*be)-.254*l*l,-.158+.255*l]);Es(t,.55,.63);let o=[];for(let f of[-1,1]){let l=ct(t,f*.093,.929,0),c=ct(l,0,-.436,0),u=ct(t,f*.209,1.382,0);a(l,s,0,-.209,0,.085,.265,.094),a(c,s,0,-.192,-.012,.064,.246,.069),Z(c,li,0,-.438,.04,.131,.087,.247,.041),a(u,n,0,-.144,0,.066,.193,.071),a(u,n,0,-.405,.057,.053,.167,.06),a(u,r,0,-.563,.094,.044,.069,.047),It(l),It(u),It(c),o.push({leg:l,knee:c,arm:u,e:f})}return It(t),{g:t,side:e,limbs:o}}var af=(i,e)=>(i%e+e)%e;function Rd(i,e){let t=[],n=ct(i),r=ct(n),s=ct(n),a=ct(n),o=ct(n),f=ct(n),l=ye("#34425a","asphalt"),c=ye("#c2dcfa","road"),u=ye("#819bb8","road"),d=ye("#7186a5","road"),h=ye("#6cddff","road"),g=ye("#162537","road"),x=ye("#1485dc","lit"),m=ye("#deefff","lit"),p=ye("#ff4b50","lit"),_=ye("#41ffca","lit"),y=ye("#55718d","city"),v=ye("#3f5876","city"),w=ye("#8fb3d5","city"),b=0,E=0,C=0,S=0,A=0,I=0,D=0;function z(k,te,ie,he,He,P,Ge){Fe(k,te,Math.max(1,Math.floor(P/4)),1,(De,ae)=>[ie+(De-.5)*P,he,He+(ae-.5)*Ge])}for(let k=-1;k<=1;k++)z(r,l,-52,-.037,k*4.36,176,4.369);for(let k of[-1,1]){z(r,u,-52,-.021,k*6.44,176,.173),z(r,g,-52,-.023,k*6.29,176,.092);for(let te=-7;te<30;te++){let ie=-te*5;Z(o,u,ie,.301,k*6.32,5.009,.218,.119),Z(o,d,ie,.596,k*6.32,5.009,.078,.09),Z(o,m,ie,.568,k*6.251,.23,.05,.034)}}for(let k of[-1,1])for(let te=0;te<6;te++)z(s,l,-52,-.04,k*(9+5*te),176,5.01);for(let k=0;k<3;k++)Fe(r,k===0?ye("#1c3045","road"):g,36,1,(te,ie)=>{let he=2*be*te,He=P=>Math.sign(P)*Math.pow(Math.abs(P),.62);return[He(Math.cos(he))*ie*(2.97-k*.24),.001+k*.003,He(Math.sin(he))*ie*(1.338-.135*k)]});for(let k of[-1,1])z(r,c,-53,-.016,k*5.4,172,.11),z(r,u,-53,-.028,k*6.7,172,.043);for(let k=-5;k<=36;k++)for(let te of[-1,1])z(f,c,-k*5,-.014,te*1.8,2.83,.097),Z(f,u,-k*5,.286,te*6.32,.12,.64,.13);for(let k=-2;k<=12;k++)for(let te of[-1,1]){let ie=3+Math.abs(Math.sin(k*73+te*35))*10,he=(17+Math.sin(k*7+te))*te,He=-k*11,P=ct(n);Z(P,k%2?v:y,He,ie*.5,he,8,ie,7);for(let Ge=1;Ge<ie;Ge+=2)Z(P,w,He,Ge,he-te*3.51,7.95,.04,.05);for(let Ge of[-3.9,0,3.9])Z(P,w,He+Ge,ie/2,he-te*3.51,.037,ie,.038);Z(P,u,He,1.9,te*7.25,.065,3.8,.065),Z(P,u,He,3.8,te*6.845,.09,.06,.885),Z(P,m,He,3.76,te*6.55,.14,.04,.46),It(P),t.push({row:P,x:He})}let L=Fe(n,ye("#35c9ee","lit"),1,287,(k,te)=>[k,.02,te]),V=L.geometry,G=[];for(let k=0;k<144;k++){let te=k*4;G.push(te,te+1,te+2,te+2,te+1,te+3)}V.setIndex(G),L.frustumCulled=!1;function j(){let k=e.music?Mf():null;if(L.visible=!!k||e.music&&e.paused,!k)return;let te=V.attributes.position;for(let ie=0;ie<144;ie++){let he=k[1+Math.floor(15*(1-Math.abs(ie%36/18-1)))]/255;for(let He=0;He<4;He++){let P=ie*be/72+(He>1?.017:0),Ge=He%2?1.031+.173*he:1;te.setXYZ(4*ie+He,Math.cos(P)*2.935*Ge,.026,Math.sin(P)*1.956*Ge)}}te.needsUpdate=!0,V.computeVertexNormals()}let N=ct(n);z(N,x,-28,-.012,0,56,2.36);for(let k of[-1,1])z(N,ye("#46b7ff","lit"),-28,-.011,k*1.118,56,.077),z(N,ye("#2068b6","lit"),-28,-.008,k*1.223,56,.077);for(let k of[-1,1])z(N,h,-28,-.009,k*1.17,56,.046);for(let k=0;k<6;k++)for(let te of[-1,1])Fe(N,h,1,1,(ie,he)=>[-6-k*8+.48*ie+.21*he,-.005,te*ie*.62]);let Q=[];z(a,l,0,-.011,0,17,128);for(let k=-8;k<=8;k++)for(let te of[-1,1])z(a,c,te*7,-.003,k*.64,2.6,.35);z(a,m,9,-.001,0,.21,10.8),Z(a,u,-7.8,2.92,-6.5,.122,5.85,.12),Z(a,u,-7.8,5.8,0,.16,.12,13);for(let k of[-3.6,0,3.6]){Z(a,g,-7.68,5.33,k,.26,.615,1.68);for(let te=0;te<3;te++){let ie=yn(a,new Nn(.181,.181,.072,16),g,-7.512,5.32,k+(te-1)*.52);ie.rotation.z=be/2,Q.push({lamp:ie,i:te})}}let le=Td(n),re=Ed(n),we=["sedan","truck","suv","suv","sedan","sedan","suv","truck","sedan","suv","truck","sedan"].map(le),qe=[le("sedan",0),le("suv",1)],ot=[-1,1].map(k=>Cd(a,k));for(let k of[r,s,o,f,N])It(k);function je(){S=0,C=0,E=0}function $(k,te,ie){if(n.visible=te>.68,!n.visible)return;j();let he=e.road===1;C+=k,D=C%26;let He=D<8?11*D-.6875*D*D:D<13?44:D<18?44+1.1*(D-13)**2:71.5+(D-18)*11;S=he?C*24:Math.floor(C/26)*159.5+He,E=he?86:Math.round((D<8?11-1.375*D:D<13?0:D<18?2.2*(D-13):11)*3.6),A=56-He,I=D<12.5?0:D<21?2:1,b=he?Math.sin(C*.172+.143)*.00286:0,s.visible=!he,f.position.x=af(S,5);for(let{row:ae,x:ue}of t)ae.position.x=af(S-ue+27,165)-27+ue,ae.visible=!he&&Math.abs(ue+ae.position.x+A)>12.6,ae.scale.y=he?.42:1;a.visible=!he,o.visible=he,a.position.x=-A;for(let{lamp:ae,i:ue}of Q)ae.material=ue===I?[p,ye("#ffd051","lit"),_][ue]:v;for(let ae=0;ae<we.length;ae++){let ue=we[ae],Qe=ae%2===0?-3.6:3.6,ge=-22-Math.floor((ae-3)/2)*14+Math.sin(ae+C*.35)*2;if(ae===0&&(ge=-24-5*Math.sin(C*.31),Qe=0),ae===1&&(ge=-6.5-3.8*Math.cos(C*.47),Qe=3.6),ae===2&&(ge=-5-5*Math.sin(C*.37),Qe=-3.6),he)ae===2&&(ge=-3.7+6.4*Math.sin(C*.31));else if(ae===0)ge=He-81-6.2*D;else{let ze=Math.floor((ae-1)/2),wt=-19.9+11.1*ze+(ae%2?0:4.7),mt=-41.82+ze*9.2+(ae%2?0:.46),R=Math.max(0,D-13-.42*ze),M=R<4?1.35*R*R:21.6+10.8*(R-4);ze<2?ge=He+Math.max(wt-D*9.6,mt)-M:ge=-78-(ze-2)*15+He-7*D}ue.visible=ge<14&&ge>-112,ue.position.set(ge,0,Qe),ue.visible&&ue.userData.refresh(S-ge,!he&&D>3&&D<13&&ge>-37)}re(S,he,A),qe.forEach((ae,ue)=>{ae.visible=!he&&D<12.3,ae.rotation.y=ue?be/2:-be/2,ae.position.set(-A+(ue?2:-2),0,(ue?1:-1)*(af(D*6+ue*5,36)-18)),ae.userData.refresh(D*6,!1)});for(let{g:ae,side:ue,limbs:Qe}of ot){ae.visible=D<14,ae.position.z=ue*Ce(6.4,-6.4,nt((D-3)/8.7)),ae.position.x=7+ue*.46;for(let{leg:ge,knee:ze,arm:wt,e:mt}of Qe){let R=D>3&&D<11.7?Math.sin(D*7)*.35*mt:0;ge.rotation.x=R,ze.rotation.x=Math.max(0,mt*Math.cos(D*7))*(R?.39:0),wt.rotation.x=-R}}N.scale.x=he||A<0||I===2?1:nt((A-8.8)/56,.045,1),n.position.y=0,n.scale.y=nt((te-.68)/.32,.002,1);let P=document.querySelector("#journey"),Ge=document.querySelector("#lane");if(P&&Ge){let ae=A-9,ue=he?"\u6CBF\u9AD8\u67B6\u4E3B\u8DEF\u884C\u9A76":ae>0?E?Math.ceil(ae)+" m \xB7 \u524D\u65B9\u8DEF\u53E3":I===0?"\u7B49\u5F85\u7EFF\u706F":"\u7EFF\u706F\u901A\u884C":ae>-21?"\u76F4\u884C\u901A\u8FC7\u8DEF\u53E3":"\u6CBF\u5F53\u524D\u8F66\u9053\u76F4\u884C",Qe=he?"\u4E91\u6D77\u9AD8\u67B6  \xB7  \u4E2D\u95F4\u8F66\u9053":ae>0&&I===0?"\u6E56\u6EE8\u5927\u9053  \xB7  \u7EA2\u706F "+Math.ceil(12.5-D)+" s":"\u6E56\u6EE8\u5927\u9053  \xB7  \u76F4\u884C\u8F66\u9053";P.textContent!==ue&&(P.textContent=ue),Ge.textContent!==Qe&&(Ge.textContent=Qe)}let De=document.querySelector("#speed");De&&(De.textContent=E)}function ee(k,te){let ie=innerWidth,he=innerHeight,He=nt(Math.min(ie/1380,he/850),.87,2);if(e.angle===0){let P=k.createLinearGradient(0,0,0,he*.35);P.addColorStop(0,"#04142783"),P.addColorStop(1,"#324a6300"),k.fillStyle=P,k.fillRect(0,0,ie,he*.35);let[Ge,De]=Bt(te,-135,0,b*132*132);if(e.road&&De>0&&De<he*.45){let ae=e.time===0?"#dbeeff":e.time===1?"#ffd2ac":"#598eba";Dt(k,Ge,De,ie*.197,he*.1,ae+"8a",ae+"00")}}if(!e.road&&A>9&&A<65&&ie<=950){k.save(),k.translate(ie*.5,he*.13),k.scale(He,He),k.translate(-ie*.5,-he*.13),ie<680&&k.translate(0,-he*.055);let P=["#ff777e","#ffd36b","#6dffdc"][I];k.fillStyle="#061932be",k.beginPath(),k.roundRect(ie*.5-82,he*.13,164,42,21),k.fill(),k.fillStyle=P,k.beginPath(),k.arc(ie*.5-55,he*.13+21,6,0,be*2),k.fill(),k.textAlign="center",k.font="15px sans-serif",k.fillText("\u8DEF\u53E3  "+Math.ceil(A-9)+" m",ie*.5+9,he*.13+26),k.restore()}for(let P of we.slice(0,3)){if(!P.visible||P.position.x>-.5)continue;let[Ge,De,ae]=Bt(te,P.position.x,P.userData.type==="truck"?3.3:P.userData.type==="suv"?2.22:2,P.position.z+b*Math.min(0,P.position.x+3)**2);ae>1||De<he*.21||Ge<ie*.217&&De<he*.43||De>he*.73||e.angle===1||(k.save(),k.translate(Ge,De),k.scale(He,He),k.font="500 14px sans-serif",k.fillStyle="#0b1e33c4",k.beginPath(),k.roundRect(-28,-22,56,24,12),k.fill(),k.fillStyle="#e8f4ff",k.textAlign="center",k.fillText(Math.round(Math.hypot(P.position.x,P.position.z))+" m",0,-5),k.restore())}}return{update:$,reset:je,hud:ee,bend:()=>n.visible?b:0,travel:()=>n.visible?S:0}}var sl=i=>document.querySelector(i),Is=new is,cn=ko(Is),Gt=new kt(23,innerWidth/innerHeight,.015,400),Pd=xd(sl("#car")),Bx=vd(sl("#world")),Ox=yd(sl("#rays"),cn),At=sl("#effects").getContext("2d"),Y={sun:.63,lamps:!0,time:1,weather:"clear",page:"home",rt:!0,doors:[!1,!1,!1,!1],lock:!1,trunk:!1,seat:0,power:!0,temp:22,cool:!0,fan:3,auto:!1,angle:0,paused:!1,road:0,color:Cn.userData.hex,pop:!1,ambient:0,gloss:94,studio:!0,detail:0,music:!1},al=-.82,Gn=i=>(i=nt(i),i*i*(3-2*i)),il=()=>["ac","inside"].includes(Y.page),tl=()=>Y.page==="sr",Cs=0,Rs=0,Rn,ff=0,uf=0,Wn=al,Br=.131,tr=1,Pn=Wn,Ei=Br,Xn=tr,rl=0,Ps=0,Ds=0,Ls=0,xt=0,Lt=0,of=0,nr=!0,lf=!1,nl=0,zx=0,Mn=bd(Y,Us),Or=Rd(Is,Y);function er(){Y.detail=0,Pn=al,Ei=.131,Xn=1,Ds=Ls=0}function cf(){Y.doors.fill(!1),Y.trunk=!1}function Us(i){(["studio","swap","lake"].includes(i)||/^[tw]\d$/.test(i)||/^c\d$/.test(i))&&document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?document.startViewTransition(()=>{Id(i),df(performance.now(),!0)}):Id(i)}function Id(i){if(nr=!0,!["studio","lake"].includes(i)&&i!=="weather"&&!/^[tw]\d$|^rt$/.test(i)&&(Y.pop=!1),["home","inside","ac","paint","doors","sr"].includes(i)){Y.detail&&er(),Y.music&&i!=="sr"&&(zs(!1),Y.music=!1);let e=Y.page;Y.page=i,document.body.dataset.page=i,(i==="home"||e==="sr"||i==="inside"||i==="ac")&&er(),i==="doors"&&(Pn=-.25,Ei=.275,Xn=1),i==="sr"&&(er(),cf(),Y.paused=!1,Y.angle=0,Or.reset()),i==="ac"&&e!=="ac"&&(Y.power=!0),il()&&Y.lock&&(Y.lock=!1,Mn.toast("\u5DF2\u89E3\u9501\u4E3B\u9A7E\u8F66\u95E8"))}else if(i==="center")er(),Y.seat=0;else if(["studio","lake","swap"].includes(i))Y.studio=i==="swap"?!Y.studio:i==="studio",Y.studio&&(Y.weather="clear");else if(i==="detail")Y.detail=(Y.detail+1)%3,Y.detail?(Pn=Y.detail===1?-.31:-1.091,Ei=Y.detail===1?.095:.158,Xn=1):er();else if(i==="weather")Y.pop=!Y.pop;else if(i==="lock")Y.lock=!Y.lock,Y.lock&&cf(),Mn.toast(Y.lock?"\u8F66\u95E8\u5DF2\u4E0A\u9501":"\u8F66\u95E8\u5DF2\u89E3\u9501");else if(i==="trunk"||/^d\d/.test(i)){if(Y.lock){Mn.toast("\u8BF7\u5148\u89E3\u9501\u8F66\u8F86");return}if(Y.detail&&er(),i==="trunk")Y.trunk=!Y.trunk,Pn=Y.trunk?1.04:al,Ei=Y.trunk?.264:.163,Xn=1;else{let e=+i[1];Y.doors[e]=!Y.doors[e],Pn=e>=2?-be+.34:-.34,Ei=.265,Xn=1}}else i==="shut"?(cf(),Pn=-.25,Mn.toast("\u8F66\u95E8\u53CA\u540E\u5907\u7BB1\u5DF2\u5173\u95ED")):i==="lamps"?(Y.lamps=!Y.lamps,Mn.toast(Y.lamps?"\u8F66\u706F\u5DF2\u5F00\u542F":"\u8F66\u706F\u5DF2\u5173\u95ED")):/^t\d/.test(i)?Y.time=+i[1]:/^w\d/.test(i)?(Y.weather=["clear","rain","snow"][+i[1]],Y.weather!=="clear"&&(Y.studio=!1)):i==="rt"?Y.rt=!Y.rt:i==="ambient"?(Y.ambient=(Y.ambient+1)%5,As.userData.hex=["#69e2ff","#bb87ff","#ff936b","#57f7af","#131823"][Y.ambient],Mn.toast("\u6C1B\u56F4\u706F \xB7 "+["\u51B0\u84DD","\u66AE\u7D2B","\u6696\u6A59","\u8584\u8377","\u5173\u95ED"][Y.ambient])):i.startsWith("seat")?(Y.seat=+i[4],Ds=Ls=0):i==="minus"||i==="plus"?(Y.temp=nt(Y.temp+(i==="plus"?1:-1),16,30),Y.power=!0,Y.auto&&(Y.fan=nt(Math.abs(24-Y.temp),1,7)),Mn.toast("\u7A7A\u8C03  "+Y.temp+"\xB0C")):i==="down"||i==="up"?(Y.power=!0,Y.auto=!1,Y.fan=nt(Y.fan+(i==="up"?1:-1),1,7)):i==="cool"||i==="auto"||i==="power"?(Y[i]=!Y[i],i!=="power"&&(Y.power=!0),i==="auto"&&Y.auto&&(Y.fan=nt(Math.abs(24-Y.temp),1,7))):i==="angle"?(Y.angle=(Y.angle+1)%3,er()):i==="music"?(Y.paused&&(Y.paused=!1),Y.music=!Y.music,zs(Y.music).catch(()=>{Y.music=!1,Mn.toast("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u97F3\u9891"),Mn.update()})):i==="pause"?(Y.paused=!Y.paused,Y.music&&zs(!Y.paused)):i.startsWith("road")&&(Y.road=+i[4],Or.reset());Y.sun=[1,.65,.224][Y.time]*(Y.weather==="clear"?1:.71),Cn.userData.hex=Y.color,i!=="custom"&&i!=="gloss"&&Mn.update()}var Dd=new ds,ci=null;function kx(i,e){if(Lt>0||xt>0||Y.detail||!cn.root.visible||!["home","doors"].includes(Y.page))return;Dd.setFromCamera(new Be(i/innerWidth*2-1,1-e/innerHeight*2),Gt);let t=Dd.intersectObject(cn.root,!0).find(r=>r.object.visible&&r.object.parent.visible);if(!t)return;let n=t.object;for(;n&&n!==cn.root;){let r=cn.doors.find(s=>s.door===n);if(r){Us("d"+r.index);return}if(n===cn.hatch){Us("trunk");return}n=n.parent}}var qn=new Map,Ld=()=>{let[i,e]=qn.values();return Math.hypot(i[0]-e[0],i[1]-e[1])};window.onpointerdown=i=>{if(!i.target.closest("button,nav,#pop,#panel,label,input")){if(Y.pop){Us("weather");return}ci=qn.size?null:[i.clientX,i.clientY],qn.set(i.pointerId,[i.clientX,i.clientY])}};window.onpointermove=i=>{if(!qn.has(i.pointerId))return;ci&&Math.hypot(i.clientX-ci[0],i.clientY-ci[1])>6&&(ci=null);let[e,t]=qn.get(i.pointerId),n=qn.size===2?Ld():0;if(qn.set(i.pointerId,[i.clientX,i.clientY]),n){Xn=nt(Xn*n/Ld(),.6,1.7);return}let r=(i.clientX-e)/innerWidth,s=(i.clientY-t)/innerHeight;Y.detail&&Math.abs(r)+Math.abs(s)>1e-4&&(Y.detail=0,Mn.update()),il()?(Ds=nt(Ds+r*2.7,-1.18,1.18),Ls=nt(Ls+s*1.5,-.65,.45)):(tl()&&Y.angle!==2&&(Y.angle=2,Mn.update()),Pn-=r*4.8,Ei=nt(Ei+s*1.4,.025,1.18)),nr=!0};window.onpointerup=i=>{qn.has(i.pointerId)&&ci&&kx(...ci),ci=null,qn.delete(i.pointerId)};window.onpointercancel=i=>{ci=null,qn.delete(i.pointerId)};window.onwheel=i=>{Xn=nt(Xn*Math.exp(i.deltaY*8e-4),.62,1.7),nr=!0};window.onkeydown=i=>{i.target.tagName!=="INPUT"&&(i.key==="Escape"&&Us(Y.pop?"weather":"home"),i.key==="ArrowLeft"&&(Pn-=.26),i.key==="ArrowRight"&&(Pn+=.26))};window.onresize=()=>{nr=!0};function Vx(){let i=innerWidth,e=innerHeight,t=i/e,n=t<.96,r=10.76*tr*(e<620&&i>e?1.01:1)*Math.max(1,(n?1.165:1.35)/t)*(1+rl*.082),s=Ce(Wn,-.065,Gn(xt/.37)),a=Ce(Br,.086,Gn(xt/.36)),o=bt(-.099,.666-rl*.225-(e<620&&i>e?.24:0),0),f=bt(Math.sin(s)*r,.68+a*r,Math.cos(s)*r),l=22.8;if(Cs+Rs>0){let c=Cs+Rs,u=bt(-1.515,.398,.94).multiplyScalar(Cs).addScaledVector(bt(-2.48,.515,.426),Rs).multiplyScalar(1/c),d=Ce(r,Math.max(1,1.36/t)*Math.max(2.41,3.31*tr),c),h=u.clone().multiplyScalar(c);f.set(Math.sin(s)*d,.68+a*d,Math.cos(s)*d).add(h),f.y-=c*.68,o.lerp(u,c)}if(xt>0){let c=Gn((xt-.21)/.44),u=Gn((xt-.55)/.45),d=Ps<1?Ce(.386,0,Ps):Ce(0,-.396,Ps-1);f.lerp(bt(-.19,1.126,1.63),c).lerp(bt(.057,1.204,d),u),o.lerp(bt(-.36,.864,0),c).lerp(bt(-1.21,.532,d*.37+Ds),u),o.y+=Ls*u,l=Ce(l,n?106:78,Gn((xt-.32)/.64))}if(Lt>0){let c=ff,u=uf,d=Gn(Lt),h=Ce(s,be*.5-u,d),g=Ce(r,Ce(12.8,5,c)*tr,d);f.set(Math.sin(h)*g,Ce(.68+a*r,Ce(4.48,18,c)+(Br-.163)*8,d),Math.cos(h)*g),o.lerp(bt(-Ce(4.1,.36,c),e<620?-.64:.43,0),d),l=Ce(l,n?62:38,d)}Gt.position.copy(f),Gt.lookAt(o),Gt.fov=l,Gt.aspect=t,Gt.updateProjectionMatrix(),Gt.updateMatrixWorld()}function Hx(i){let e=i.doors.some(t=>t.t>.001);i.cabin.visible=i!==Rn||xt>.02||e||nl>.005,i.root.traverse(t=>{t.material?.userData?.finish==="glass"&&(t.visible=xt<.63)})}function Gx(i){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,1.6);if((At.canvas.width!==Math.round(e*n)||At.canvas.height!==Math.round(t*n))&&(At.canvas.width=Math.round(e*n),At.canvas.height=Math.round(t*n),At.scale(n,n)),At.clearRect(0,0,e,t),Lt>.95&&Or.hud(At,Gt),xt<.15&&Lt<.1&&Y.lamps&&Math.sin(Wn)<-.18){At.globalCompositeOperation="lighter";for(let r of[-.54,.54]){if(r<0&&Math.cos(Wn)>.45||r>0&&Math.cos(Wn)<-.45)continue;let[s,a]=Bt(Gt,-2.583,.565,r),o=e*.064/tr;Dt(At,s,a,o,o*.55,"#96cfff47","#498aff00"),Dt(At,s,a,o*1.34,o*.044,"#beefff86","#499cff00")}At.globalCompositeOperation="source-over"}if(xt>.94&&Wx(At,i),Y.lamps&&Lt<.12&&xt===0&&Y.time===2&&Math.sin(Wn)<-.25)for(let r of[-.58,.58]){let[s,a]=Bt(Gt,-3.39,.008,r);Dt(At,s,a,innerWidth*.082,innerHeight*.026,"#92d2ff52","#65aaff00")}if(Y.weather!=="clear"){let r=Y.weather==="rain";At.strokeStyle="#c2e3ff66",At.lineWidth=1;for(let s=1;s<=(r?560:290);s++){let a=s*.8732%1,o=((s*.38591+10-i*(r?.157:.009)+Math.sin(i+s)*.018)%1+1)%1*e,f=(s*.198+i*(r?.86:.071)*(a+.7))%1*t;xt>.8&&(f>t*.32||o<e*.18||o>e*.82)||(r?(At.beginPath(),At.moveTo(o,f),At.lineTo(o-3,f+9*a+5),At.stroke()):(At.fillStyle="rgba(255,255,255,"+(.3+a*.6)+")",At.beginPath(),At.arc(o,f,a*2+.45,0,7),At.fill()))}}}function Wx(i,e){if(Y.page==="ac"&&Y.power)for(let t of[-1,1])for(let n=0;n<34;n++){i.beginPath();for(let r=0;r<21;r++){let s=(n*.132+e*(.105+.042*Y.fan))%1*.74+r*.011,[a,o]=Bt(Gt,-.592+s*.62,.833+.164*Math.sin(s*be*.76)+.006*Math.sin(s*5+n),t*(.23+n%17*.024+.018*Math.cos(s*4+n)));i.lineTo(a,o)}i.strokeStyle=Y.cool?"#65dcff75":"#ffb57585",i.lineWidth=1.7,i.stroke()}}function df(i,e=!1){e||requestAnimationFrame(df);let t=nt((i-of)/1e3,.001,.22);if(!nr&&i-of<30&&!tl()&&lf)return;of=i,zx+=t;let n=!1;function r(f,l,c=8){return Math.abs(f-l)<6e-4?l:(n=!0,Ce(f,l,1-Math.exp(-t*c)))}function s(f,l,c){return f===l?f:(n=!0,f+nt(l-f,-t/c,t/c))}(!tl()||xt>0)&&(Lt=s(Lt,0,1.4)),(!il()||Lt>0)&&(xt=s(xt,0,2.7)),il()&&Lt===0&&(xt=s(xt,1,2.85)),tl()&&xt===0&&(Lt=s(Lt,1,1.65)),Cs=r(Cs,Y.detail===1?1:0,5.4),Rs=r(Rs,Y.detail===2?1:0,5.4),rl=r(rl,["doors","paint"].includes(Y.page)?1:0),ff=r(ff,Y.angle===1?1:0,5),uf=r(uf,Y.angle===2?Pn-al:0),Wn=r(Wn,Pn),Br=r(Br,Ei),tr=r(tr,Xn),Ps=r(Ps,Y.seat,5);for(let f of cn.doors)f.t=s(f.t,Y.doors[f.index]||f.index===0&&xt>.08&&xt<.91?1:0,.74),f.door.rotation.y=-f.s*1.026*Gn(f.t);nl=s(nl,+Y.trunk,1.06),cn.hatch.rotation.z=1.01*Gn(nl);let a=Lt>0&&!Y.paused,o=!n&&!a;if(Vx(),Bx(Gt,Y,i/1e3,Wn,Br,Lt,xt),nr||n||a||lf!==o){Y.fly=xt>0&&xt<1||Lt>0&&Lt<1;let f=Lt>0||!Pd.gl&&Y.fly;f&&!Rn&&(Rn=ko(Is,!0)),Rn&&(Rn.root.visible=f),cn.root.visible=!f;let l=f?Rn:cn;if(f){for(let c of Rn.doors){let u=cn.doors[c.index];c.door.rotation.y=u.door.rotation.y,c.t=u.t}Rn.hatch.rotation.z=cn.hatch.rotation.z}Hx(l),Or.update(a?t:0,Lt,Gt),Y.bend=Or.bend();for(let c of l.wheels)c.rotation.z=Or.travel()/.373;Pd.draw(Is,Gt,Y,o,(1-Gn(xt/.46))*(1-Gn(Lt/.68)),a),Ox(Gt,Y,o&&Lt===0,xt===1),lf=o,Y.page==="doors"&&document.querySelectorAll(".pin").forEach((c,u)=>{let d=cn.doors[u],h=d.door.localToWorld(bt(.78,.78,.062*d.s)),[g,x]=Bt(Gt,...h.toArray());c.style.cssText="left:"+g+"px;top:"+x+"px;display:"+(d.s*Math.cos(Wn)>.05?"flex":"none")}),nr=!1}Gx(i/1e3)}requestAnimationFrame(df);"requestIdleCallback"in window&&requestIdleCallback(()=>{Rn||(Rn=ko(Is,!0),Rn.root.visible=!1)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/bluetooth.js:
lucide/dist/esm/icons/camera.js:
lucide/dist/esm/icons/car-front.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/cloud-rain.js:
lucide/dist/esm/icons/cloud-sun.js:
lucide/dist/esm/icons/fan.js:
lucide/dist/esm/icons/focus.js:
lucide/dist/esm/icons/layers.js:
lucide/dist/esm/icons/lightbulb.js:
lucide/dist/esm/icons/lock-open.js:
lucide/dist/esm/icons/lock.js:
lucide/dist/esm/icons/maximize.js:
lucide/dist/esm/icons/minimize.js:
lucide/dist/esm/icons/minus.js:
lucide/dist/esm/icons/moon.js:
lucide/dist/esm/icons/music-2.js:
lucide/dist/esm/icons/navigation.js:
lucide/dist/esm/icons/palette.js:
lucide/dist/esm/icons/pause.js:
lucide/dist/esm/icons/play.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/power.js:
lucide/dist/esm/icons/rotate-3d.js:
lucide/dist/esm/icons/signal.js:
lucide/dist/esm/icons/snowflake.js:
lucide/dist/esm/icons/sun.js:
lucide/dist/esm/icons/sunset.js:
lucide/dist/esm/icons/wifi.js:
lucide/dist/esm/icons/wind.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.544.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

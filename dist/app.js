(()=>{var Cf=(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,r=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),s=0,a=0;s<n;){var o=i[t.charCodeAt(s++)],f=i[t.charCodeAt(s++)],l=i[t.charCodeAt(s++)],c=i[t.charCodeAt(s++)];r[a++]=o<<2|f>>4,r[a++]=f<<4|l>>2,r[a++]=l<<6|c}return r}})();var Yt,ks,Pi,_l,gl,xl=0,fi=0,Jd=30/98;function zs(i,e,t,n,r="sine",s=!1){let a=Yt.createOscillator(),o=Yt.createGain();a.type=r,a.frequency.setValueAtTime(s?127:440*2**((i-69)/12),e),s&&a.frequency.exponentialRampToValueAtTime(47,e+.09),o.gain.setValueAtTime(1e-5,e),o.gain.exponentialRampToValueAtTime(n,e+(s?.003:.032)),o.gain.exponentialRampToValueAtTime(1e-5,e+t),a.connect(o).connect(ks),a.start(e),a.stop(e+t+.02)}function Rf(){for(fi<Yt.currentTime&&(fi=Yt.currentTime+.025);fi<Yt.currentTime+.38;){let i=[50,45,47,43][Math.floor(xl/8)%4],e=xl%8;if(zs(i+[12,19,26,19,24,19,26,31][e],fi,.86,.112,"triangle"),e%2===0&&zs(0,fi,.27,.27,"sine",!0),e%4===0&&zs(i-12,fi,1.31,.245),e===0)for(let t of[0,7,14,19])zs(i+t,fi,3.1,.094);fi+=Jd,xl++}}async function Vs(i){if(!i){clearInterval(gl),Yt&&await Yt.suspend();return}Yt||(Yt=new AudioContext,ks=Yt.createGain(),ks.gain.value=.29,Pi=Yt.createAnalyser(),Pi.fftSize=256,Pi.smoothingTimeConstant=.54,_l=new Uint8Array(Pi.frequencyBinCount),ks.connect(Pi).connect(Yt.destination)),clearInterval(gl),await Yt.resume(),Yt.state==="running"&&(Rf(),gl=setInterval(Rf,85))}function Pf(){return!Pi||Yt.state!=="running"?null:(Pi.getByteFrequencyData(_l),_l)}var jf=0,Kl=1,Kf=2;var Ql=1,Qf=2,On=3,ei=0,Zt=1,xn=2,ii=0,Ni=1,ec=2,tc=3,nc=4,eu=5,vi=100,tu=101,nu=102,iu=103,ru=104,su=200,au=201,ou=202,lu=203,la=204,ca=205,cu=206,fu=207,uu=208,du=209,hu=210,pu=211,mu=212,gu=213,xu=214,za=0,ka=1,Va=2,Bi=3,Ha=4,Ga=5,Wa=6,Xa=7,ic=0,_u=1,vu=2,ri=0,yu=1,Mu=2,Su=3,bu=4,Au=5,wu=6,Tu=7;var rc=300,Wi=301,Xi=302,qa=303,Ya=304,hs=306,fa=1e3,_i=1001,ua=1002,pn=1003,Eu=1004;var ps=1005;var Cn=1006,$a=1007;var Ai=1008;var zn=1009,sc=1010,ac=1011,br=1012,Ja=1013,wi=1014,kn=1015,Ar=1016,Za=1017,ja=1018,wr=1020,oc=35902,lc=35899,cc=1021,fc=1022,_n=1023,xr=1026,Tr=1027,uc=1028,Ka=1029,dc=1030,Qa=1031;var eo=1033,ms=33776,gs=33777,xs=33778,_s=33779,to=35840,no=35841,io=35842,ro=35843,so=36196,ao=37492,oo=37496,lo=37808,co=37809,fo=37810,uo=37811,ho=37812,po=37813,mo=37814,go=37815,xo=37816,_o=37817,vo=37818,yo=37819,Mo=37820,So=37821,bo=36492,Ao=36494,wo=36495,To=36283,Eo=36284,Co=36285,Ro=36286;var Yr=2300,da=2301,oa=2302,Xl=2400,ql=2401,Yl=2402;var Cu=3200,Ru=3201;var Pu=0,Iu=1,si="",on="srgb",Oi="srgb-linear",$r="linear",ft="srgb";var Fi=7680;var $l=519,Du=512,Lu=513,Uu=514,hc=515,Fu=516,Nu=517,Bu=518,Ou=519,Jl=35044;var pc="300 es",Tn=2e3,Jr=2001;var ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,ha=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Zd(i,e){return(i%e+e)%e}function yl(i,e,t){return(1-t)*i+t*e}function kr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let f=n[r+0],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a+0],h=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(u!==_||f!==d||l!==h||c!==g){let m=1-o,p=f*d+l*h+c*g+u*_,x=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let w=Math.sqrt(A),y=Math.atan2(w,p*x);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w}let v=o*x;if(f=f*m+d*v,l=l*m+h*v,c=c*m+g*v,u=u*m+_*v,m===1-o){let w=1/Math.sqrt(f*f+l*l+c*c+u*u);f*=w,l*=w,c*=w,u*=w}}e[t]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],f=n[r+1],l=n[r+2],c=n[r+3],u=s[a],d=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+c*u+f*h-l*d,e[t+1]=f*g+c*d+l*u-o*h,e[t+2]=l*g+c*h+o*d-f*u,e[t+3]=c*g-o*u-f*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,f=Math.sin,l=o(n/2),c=o(r/2),u=o(s/2),d=f(n/2),h=f(r/2),g=f(s/2);switch(a){case"XYZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"YXZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"ZXY":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"ZYX":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"YZX":this._x=d*c*u+l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u-d*h*g;break;case"XZY":this._x=d*c*u-l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],f=t[9],l=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-f)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(c-f)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(f+c)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(f+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,f=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+r*l-s*f,this._y=r*c+a*f+s*o-n*l,this._z=s*c+a*l+n*f-r*o,this._w=a*c-n*o-r*f-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let f=1-o*o;if(f<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(f),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,f=e.w,l=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+f*l+a*u-o*c,this.y=n+f*c+o*l-s*u,this.z=r+f*u+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-s*o,this.y=s*a-n*f,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new F,If=new ni,qe=class i{constructor(e,t,n,r,s,a,o,f,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l)}set(e,t,n,r,s,a,o,f,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=f,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],f=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],g=n[8],_=r[0],m=r[3],p=r[6],x=r[1],A=r[4],v=r[7],w=r[2],y=r[5],E=r[8];return s[0]=a*_+o*x+f*w,s[3]=a*m+o*A+f*y,s[6]=a*p+o*v+f*E,s[1]=l*_+c*x+u*w,s[4]=l*m+c*A+u*y,s[7]=l*p+c*v+u*E,s[2]=d*_+h*x+g*w,s[5]=d*m+h*A+g*y,s[8]=d*p+h*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*s*c+n*o*f+r*s*l-r*a*f}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=c*a-o*l,d=o*f-c*s,h=l*s-a*f,g=t*u+n*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(r*l-c*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(c*t-r*f)*_,e[5]=(r*s-o*t)*_,e[6]=h*_,e[7]=(n*f-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let f=Math.cos(s),l=Math.sin(s);return this.set(n*f,n*l,-n*(f*a+l*o)+a+e,-r*l,r*f,-r*(-l*a+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new qe;function mc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Zr("canvas");return i.style.display="block",i}var Df={};function _r(i){i in Df||(Df[i]=!0,console.warn(i))}function ku(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Lf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?$r:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oi]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:Lf,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Lf,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var nt=jd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Zr("canvas")),rr.width=e.width,rr.height=e.height;let r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(bl(r[a].image)):s.push(bl(r[a]))}else s=bl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,Al=new F,en=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,r=_i,s=Cn,a=Ai,o=_n,f=zn,l=i.DEFAULT_ANISOTROPY,c=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=vs(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=rc;en.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,f=e.elements,l=f[0],c=f[4],u=f[8],d=f[1],h=f[5],g=f[9],_=f[2],m=f[6],p=f[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,v=(h+1)/2,w=(p+1)/2,y=(c+d)/4,E=(u+_)/4,P=(g+m)/4;return A>v&&A>w?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=y/n,s=E/n):v>w?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=y/r,s=P/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=E/s,r=P/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-c)/x,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new en(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Gs.subVectors(this.max,Vr),sr.subVectors(e.a,Vr),ar.subVectors(e.b,Vr),or.subVectors(e.c,Vr),ui.subVectors(ar,sr),di.subVectors(or,ar),Ii.subVectors(sr,or);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ii.z,Ii.y,ui.z,0,-ui.x,di.z,0,-di.x,Ii.z,0,-Ii.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ii.y,Ii.x,0];return!wl(t,sr,ar,or,Gs)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,sr,ar,or,Gs))?!1:(Ws.crossVectors(ui,di),t=[Ws.x,Ws.y,Ws.z],wl(t,sr,ar,or,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new F,new F,new F,new F,new F,new F,new F,new F],bn=new F,Hs=new yi,sr=new F,ar=new F,or=new F,ui=new F,di=new F,Ii=new F,Vr=new F,Gs=new F,Ws=new F,Di=new F;function wl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Di.fromArray(i,s);let o=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),f=e.dot(Di),l=t.dot(Di),c=n.dot(Di);if(Math.max(-Math.max(f,l,c),Math.min(f,l,c))>o)return!1}return!0}var eh=new yi,Hr=new F,Tl=new F,yr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Hr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Tl)),this.expandByPoint(Hr.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jn=new F,El=new F,Xs=new F,hi=new F,Cl=new F,qs=new F,Rl=new F,Kr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){El.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(El);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=hi.dot(this.direction),f=-hi.dot(Xs),l=hi.lengthSq(),c=Math.abs(1-a*a),u,d,h,g;if(c>0)if(u=a*f-o,d=a*o-f,g=s*c,u>=0)if(d>=-g)if(d<=g){let _=1/c;u*=_,d*=_,h=u*(u+a*d+2*o)+d*(a*u+d+2*f)+l}else d=s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*f)+l;else d=-s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*f)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-f),s),h=-u*u+d*(d+2*f)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-f),s),h=d*(d+2*f)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-f),s),h=-u*u+d*(d+2*f)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(El).addScaledVector(Xs,d),h}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,f,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,f=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,f=(e.min.z-d.z)*u),n>f||o>r)||((o>n||n!==n)&&(n=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,r,s){Cl.subVectors(t,e),qs.subVectors(n,e),Rl.crossVectors(Cl,qs);let a=this.direction.dot(Rl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);let f=o*this.direction.dot(qs.crossVectors(hi,qs));if(f<0)return null;let l=o*this.direction.dot(Cl.cross(hi));if(l<0||f+l>a)return null;let c=-o*hi.dot(Rl);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,s,a,o,f,l,c,u,d,h,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l,c,u,d,h,g,_,m)}set(e,t,n,r,s,a,o,f,l,c,u,d,h,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=f,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(r),l=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*c,h=a*u,g=o*c,_=o*u;t[0]=f*c,t[4]=-f*u,t[8]=l,t[1]=h+g*l,t[5]=d-_*l,t[9]=-o*f,t[2]=_-d*l,t[6]=g+h*l,t[10]=a*f}else if(e.order==="YXZ"){let d=f*c,h=f*u,g=l*c,_=l*u;t[0]=d+_*o,t[4]=g*o-h,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=h*o-g,t[6]=_+d*o,t[10]=a*f}else if(e.order==="ZXY"){let d=f*c,h=f*u,g=l*c,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*c,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){let d=a*c,h=a*u,g=o*c,_=o*u;t[0]=f*c,t[4]=g*l-h,t[8]=d*l+_,t[1]=f*u,t[5]=_*l+d,t[9]=h*l-g,t[2]=-l,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){let d=a*f,h=a*l,g=o*f,_=o*l;t[0]=f*c,t[4]=_-d*u,t[8]=g*u+h,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=h*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*f,h=a*l,g=o*f,_=o*l;t[0]=f*c,t[4]=-u,t[8]=l*c,t[1]=d*u+_,t[5]=a*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(th,e,nh)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),pi.crossVectors(n,sn),pi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),pi.crossVectors(n,sn)),pi.normalize(),Ys.crossVectors(sn,pi),r[0]=pi.x,r[4]=Ys.x,r[8]=sn.x,r[1]=pi.y,r[5]=Ys.y,r[9]=sn.y,r[2]=pi.z,r[6]=Ys.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],f=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],A=n[7],v=n[11],w=n[15],y=r[0],E=r[4],P=r[8],b=r[12],M=r[1],I=r[5],D=r[9],O=r[13],H=r[2],G=r[6],L=r[10],K=r[14],k=r[3],re=r[7],$=r[11],se=r[15];return s[0]=a*y+o*M+f*H+l*k,s[4]=a*E+o*I+f*G+l*re,s[8]=a*P+o*D+f*L+l*$,s[12]=a*b+o*O+f*K+l*se,s[1]=c*y+u*M+d*H+h*k,s[5]=c*E+u*I+d*G+h*re,s[9]=c*P+u*D+d*L+h*$,s[13]=c*b+u*O+d*K+h*se,s[2]=g*y+_*M+m*H+p*k,s[6]=g*E+_*I+m*G+p*re,s[10]=g*P+_*D+m*L+p*$,s[14]=g*b+_*O+m*K+p*se,s[3]=x*y+A*M+v*H+w*k,s[7]=x*E+A*I+v*G+w*re,s[11]=x*P+A*D+v*L+w*$,s[15]=x*b+A*O+v*K+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],f=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*f*u-r*l*u-s*o*d+n*l*d+r*o*h-n*f*h)+_*(+t*f*h-t*l*d+s*a*d-r*a*h+r*l*c-s*f*c)+m*(+t*l*u-t*o*h-s*a*u+n*a*h+s*o*c-n*l*c)+p*(-r*o*c-t*f*u+t*o*d+r*a*u-n*a*d+n*f*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=u*m*l-_*d*l+_*f*h-o*m*h-u*f*p+o*d*p,A=g*d*l-c*m*l-g*f*h+a*m*h+c*f*p-a*d*p,v=c*_*l-g*u*l+g*o*h-a*_*h-c*o*p+a*u*p,w=g*u*f-c*_*f-g*o*d+a*_*d+c*o*m-a*u*m,y=t*x+n*A+r*v+s*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/y;return e[0]=x*E,e[1]=(_*d*s-u*m*s-_*r*h+n*m*h+u*r*p-n*d*p)*E,e[2]=(o*m*s-_*f*s+_*r*l-n*m*l-o*r*p+n*f*p)*E,e[3]=(u*f*s-o*d*s-u*r*l+n*d*l+o*r*h-n*f*h)*E,e[4]=A*E,e[5]=(c*m*s-g*d*s+g*r*h-t*m*h-c*r*p+t*d*p)*E,e[6]=(g*f*s-a*m*s-g*r*l+t*m*l+a*r*p-t*f*p)*E,e[7]=(a*d*s-c*f*s+c*r*l-t*d*l-a*r*h+t*f*h)*E,e[8]=v*E,e[9]=(g*u*s-c*_*s-g*n*h+t*_*h+c*n*p-t*u*p)*E,e[10]=(a*_*s-g*o*s+g*n*l-t*_*l-a*n*p+t*o*p)*E,e[11]=(c*o*s-a*u*s-c*n*l+t*u*l+a*n*h-t*o*h)*E,e[12]=w*E,e[13]=(c*_*r-g*u*r+g*n*d-t*_*d-c*n*m+t*u*m)*E,e[14]=(g*o*r-a*_*r-g*n*f+t*_*f+a*n*m-t*o*m)*E,e[15]=(a*u*r-c*o*r+c*n*f-t*u*f-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,f=e.z,l=s*a,c=s*o;return this.set(l*a+n,l*o-r*f,l*f+r*o,0,l*o+r*f,c*o+n,c*f-r*a,0,l*f-r*o,c*f+r*a,s*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,f=t._w,l=s+s,c=a+a,u=o+o,d=s*l,h=s*c,g=s*u,_=a*c,m=a*u,p=o*u,x=f*l,A=f*c,v=f*u,w=n.x,y=n.y,E=n.z;return r[0]=(1-(_+p))*w,r[1]=(h+v)*w,r[2]=(g-A)*w,r[3]=0,r[4]=(h-v)*y,r[5]=(1-(d+p))*y,r[6]=(m+x)*y,r[7]=0,r[8]=(g+A)*E,r[9]=(m-x)*E,r[10]=(1-(d+_))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),o=lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],An.copy(this);let l=1/s,c=1/a,u=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=c,An.elements[5]*=c,An.elements[6]*=c,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Tn,f=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),g,_;if(f)g=s/(a-s),_=a*s/(a-s);else if(o===Tn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Jr)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Tn,f=!1){let l=this.elements,c=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r),g,_;if(f)g=1/(a-s),_=a/(a-s);else if(o===Tn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Jr)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new F,An=new yt,th=new F(0,0,0),nh=new F(1,1,1),pi=new F,Ys=new F,sn=new F,Ff=new yt,Nf=new ni,Fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],f=r[1],l=r[5],c=r[9],u=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ih=0,Bf=new F,cr=new ni,Zn=new yt,$s=new F,Gr=new F,rh=new F,sh=new ni,Of=new F(1,0,0),zf=new F(0,1,0),kf=new F(0,0,1),Vf={type:"added"},ah={type:"removed"},fr={type:"childadded",child:null},Pl={type:"childremoved",child:null},mn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Fn,n=new ni,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new qe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(zf,e)}rotateZ(e){return this.rotateOnAxis(kf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(zf,e)}translateZ(e){return this.translateOnAxis(kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$s.copy(e):$s.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Gr,$s,this.up):Zn.lookAt($s,Gr,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),cr.setFromRotationMatrix(Zn),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ah),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,rh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let l=0,c=f.length;l<c;l++){let u=f[l];s(e.shapes,u)}else s(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(s(e.materials,this.material[f]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];r.animations.push(s(e.animations,f))}}if(t){let o=a(e.geometries),f=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let f=[];for(let l in o){let c=o[l];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};mn.DEFAULT_UP=new F(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new F,jn=new F,Il=new F,Kn=new F,ur=new F,dr=new F,Hf=new F,Dl=new F,Ll=new F,Ul=new F,Fl=new Ct,Nl=new Ct,Bl=new Ct,xi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),jn.subVectors(n,t),Il.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(jn),f=wn.dot(Il),l=jn.dot(jn),c=jn.dot(Il),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*f-o*c)*d,g=(a*c-o*f)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,s,a,o,f){return this.getBarycoord(e,t,n,r,Kn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,Kn.x),f.addScaledVector(a,Kn.y),f.addScaledVector(o,Kn.z),f)}static getInterpolatedAttribute(e,t,n,r,s,a){return Fl.setScalar(0),Nl.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fl,s.x),a.addScaledVector(Nl,s.y),a.addScaledVector(Bl,s.z),a}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),jn.subVectors(e,t),wn.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),wn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ur.subVectors(r,n),dr.subVectors(s,n),Dl.subVectors(e,n);let f=ur.dot(Dl),l=dr.dot(Dl);if(f<=0&&l<=0)return t.copy(n);Ll.subVectors(e,r);let c=ur.dot(Ll),u=dr.dot(Ll);if(c>=0&&u<=c)return t.copy(r);let d=f*u-c*l;if(d<=0&&f>=0&&c<=0)return a=f/(f-c),t.copy(n).addScaledVector(ur,a);Ul.subVectors(e,s);let h=ur.dot(Ul),g=dr.dot(Ul);if(g>=0&&h<=g)return t.copy(s);let _=h*l-f*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(dr,o);let m=c*g-h*u;if(m<=0&&u-c>=0&&h-g>=0)return Hf.subVectors(s,r),o=(u-c)/(u-c+(h-g)),t.copy(r).addScaledVector(Hf,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Zd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ol(a,s,e+1/3),this.g=Ol(a,s,e),this.b=Ol(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Vu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return nt.workingToColorSpace(Vt.copy(this),e),Math.round(je(Vt.r*255,0,255))*65536+Math.round(je(Vt.g*255,0,255))*256+Math.round(je(Vt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),f,l,c=(o+a)/2;if(o===a)f=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:f=(r-s)/u+(r<s?6:0);break;case r:f=(s-n)/u+2;break;case s:f=(n-r)/u+4;break}f/=6}return e.h=f,e.s=l,e.l=c,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=on){nt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,r=Vt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Js);let n=yl(mi.h,Js.h,t),r=yl(mi.s,Js.s,t),s=yl(mi.l,Js.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new at;at.NAMES=Vu;var oh=0,zi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Ni,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let f=s[o];delete f.metadata,a.push(f)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new F,Zs=new Oe,lh=0,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jl&&(e.usage=this.usage),e}};var Qr=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var es=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},ch=0,hn=new yt,zl=new mn,hr=new F,an=new yi,Wr=new yi,Nt=new F,Jt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mc(e)?es:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(an.min,Wr.min),an.expandByPoint(Nt),Nt.addVectors(an.max,Wr.max),an.expandByPoint(Nt)):(an.expandByPoint(Wr.min),an.expandByPoint(Wr.max))}an.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],f=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Nt.fromBufferAttribute(o,l),f&&(hr.fromBufferAttribute(e,l),Nt.add(hr)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let P=0;P<n.count;P++)o[P]=new F,f[P]=new F;let l=new F,c=new F,u=new F,d=new Oe,h=new Oe,g=new Oe,_=new F,m=new F;function p(P,b,M){l.fromBufferAttribute(n,P),c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,P),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),c.sub(l),u.sub(l),h.sub(d),g.sub(d);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(I),m.copy(u).multiplyScalar(h.x).addScaledVector(c,-g.x).multiplyScalar(I),o[P].add(_),o[b].add(_),o[M].add(_),f[P].add(m),f[b].add(m),f[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){let M=x[P],I=M.start,D=M.count;for(let O=I,H=I+D;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let A=new F,v=new F,w=new F,y=new F;function E(P){w.fromBufferAttribute(r,P),y.copy(w);let b=o[P];A.copy(b),A.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(y,b);let I=v.dot(f[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,I)}for(let P=0,b=x.length;P<b;++P){let M=x[P],I=M.start,D=M.count;for(let O=I,H=I+D;O<H;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,f=new F,l=new F,c=new F,u=new F;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,g),f.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(c),f.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,f.x,f.y,f.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,f){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(f.length*c),h=0,g=0;for(let _=0,m=f.length;_<m;_++){o.isInterleavedBufferAttribute?h=f[_]*o.data.stride+o.offset:h=f[_]*c;for(let p=0;p<c;p++)d[g++]=l[h++]}return new $t(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let f=r[o],l=e(f,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let f=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,n);f.push(h)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let l=n[f];e.data.attributes[f]=l.toJSON(e.data)}let r={},s=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}c.length>0&&(r[f]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new yt,Li=new Kr,js=new yr,Wf=new F,Ks=new F,Qs=new F,ea=new F,kl=new F,ta=new F,Xf=new F,na=new F,tn=class extends mn{constructor(e=new Jt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ta.set(0,0,0);for(let f=0,l=s.length;f<l;f++){let c=o[f],u=s[f];c!==0&&(kl.fromBufferAttribute(u,e),a?ta.addScaledVector(kl,c):ta.addScaledVector(kl.sub(t),c))}t.add(ta)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(js.containsPoint(Li.origin)===!1&&(Li.intersectSphere(js,Wf)===null||Li.origin.distanceToSquared(Wf)>(e.far-e.near)**2))&&(Gf.copy(s).invert(),Li.copy(e.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,f=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,h.start),A=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,w=A;v<w;v+=3){let y=o.getX(v),E=o.getX(v+1),P=o.getX(v+2);r=ia(this,p,e,n,l,c,u,y,E,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),A=o.getX(m+1),v=o.getX(m+2);r=ia(this,a,e,n,l,c,u,x,A,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,h.start),A=Math.min(f.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,w=A;v<w;v+=3){let y=v,E=v+1,P=v+2;r=ia(this,p,e,n,l,c,u,y,E,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),_=Math.min(f.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let x=m,A=m+1,v=m+2;r=ia(this,a,e,n,l,c,u,x,A,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function fh(i,e,t,n,r,s,a,o){let f;if(e.side===Zt?f=n.intersectTriangle(a,s,r,!0,o):f=n.intersectTriangle(r,s,a,e.side===ei,o),f===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,r,s,a,o,f,l){i.getVertexPosition(o,Ks),i.getVertexPosition(f,Qs),i.getVertexPosition(l,ea);let c=fh(i,e,t,n,Ks,Qs,ea,Xf);if(c){let u=new F;xi.getBarycoord(Xf,Ks,Qs,ea,u),r&&(c.uv=xi.getInterpolatedAttribute(r,o,f,l,u,new Oe)),s&&(c.uv1=xi.getInterpolatedAttribute(s,o,f,l,u,new Oe)),a&&(c.normal=xi.getInterpolatedAttribute(a,o,f,l,u,new F),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:f,c:l,normal:new F,materialIndex:0};xi.getNormal(Ks,Qs,ea,d.normal),c.face=d,c.barycoord=u}return c}var Nn=class i extends Jt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let f=[],l=[],c=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(f),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2));function g(_,m,p,x,A,v,w,y,E,P,b){let M=v/E,I=w/P,D=v/2,O=w/2,H=y/2,G=E+1,L=P+1,K=0,k=0,re=new F;for(let $=0;$<L;$++){let se=$*I-O;for(let Me=0;Me<G;Me++){let Le=Me*M-D;re[_]=Le*x,re[m]=se*A,re[p]=H,l.push(re.x,re.y,re.z),re[_]=0,re[m]=0,re[p]=y>0?1:-1,c.push(re.x,re.y,re.z),u.push(Me/E),u.push(1-$/P),K+=1}}for(let $=0;$<P;$++)for(let se=0;se<E;se++){let Me=d+se+G*$,Le=d+se+G*($+1),Ke=d+(se+1)+G*($+1),We=d+(se+1)+G*$;f.push(Me,Le,We),f.push(Le,Ke,We),k+=6}o.addGroup(h,k,b),h+=k,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let r in n)e[r]=n[r]}return e}function uh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Hu={clone:qi,merge:Gt},dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=uh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ts=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new F,qf=new Oe,Yf=new Oe,Ht=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,qf,Yf),t.subVectors(Yf,qf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/f,t-=a.offsetY*n/l,r*=a.width/f,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pr=-90,mr=1,xa=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(pr,mr,e,t);r.layers=this.layers,this.add(r);let s=new Ht(pr,mr,e,t);s.layers=this.layers,this.add(s);let a=new Ht(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Ht(pr,mr,e,t);o.layers=this.layers,this.add(o);let f=new Ht(pr,mr,e,t);f.layers=this.layers,this.add(f);let l=new Ht(pr,mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,f]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,f,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,f),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ns=class extends en{constructor(e=[],t=Wi,n,r,s,a,o,f,l,c){super(e,t,n,r,s,a,o,f,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ns(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nn(5,5,5),s=new ln({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ii});s.uniforms.tEquirect.value=t;let a=new tn(r,s),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Cn),new xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},En=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ph={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var is=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vl=new F,mh=new F,gh=new qe,Ln=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vl.subVectors(n,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gh.getNormalMatrix(e),r=this.coplanarPoint(Vl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new yr,xh=new Oe(.5,.5),ra=new F,Vi=class{constructor(e=new Ln,t=new Ln,n=new Ln,r=new Ln,s=new Ln,a=new Ln){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],f=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],g=s[8],_=s[9],m=s[10],p=s[11],x=s[12],A=s[13],v=s[14],w=s[15];if(r[0].setComponents(l-a,h-c,p-g,w-x).normalize(),r[1].setComponents(l+a,h+c,p+g,w+x).normalize(),r[2].setComponents(l+o,h+u,p+_,w+A).normalize(),r[3].setComponents(l-o,h-u,p-_,w-A).normalize(),n)r[4].setComponents(f,d,m,v).normalize(),r[5].setComponents(l-f,h-d,p-m,w-v).normalize();else if(r[4].setComponents(l-f,h-d,p-m,w-v).normalize(),t===Tn)r[5].setComponents(l+f,h+d,p+m,w+v).normalize();else if(t===Jr)r[5].setComponents(f,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=xh.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends en{constructor(e,t,n,r,s,a,o,f,l){super(e,t,n,r,s,a,o,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends en{constructor(e,t,n=wi,r,s,a,o=pn,f=pn,l,c=xr,u=1){if(c!==xr&&c!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,f,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},as=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bn=class i extends Jt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:f};let l=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],d=[],h=[],g=0,_=[],m=n/2,p=0;x(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(h,2));function x(){let v=new F,w=new F,y=0,E=(t-e)/n;for(let P=0;P<=s;P++){let b=[],M=P/s,I=M*(t-e)+e;for(let D=0;D<=r;D++){let O=D/r,H=O*f+o,G=Math.sin(H),L=Math.cos(H);w.x=I*G,w.y=-M*n+m,w.z=I*L,u.push(w.x,w.y,w.z),v.set(G,E,L).normalize(),d.push(v.x,v.y,v.z),h.push(O,1-M),b.push(g++)}_.push(b)}for(let P=0;P<r;P++)for(let b=0;b<s;b++){let M=_[b][P],I=_[b+1][P],D=_[b+1][P+1],O=_[b][P+1];(e>0||b!==0)&&(c.push(M,I,O),y+=3),(t>0||b!==s-1)&&(c.push(I,D,O),y+=3)}l.addGroup(p,y,0),p+=y}function A(v){let w=g,y=new Oe,E=new F,P=0,b=v===!0?e:t,M=v===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),g++;let I=g;for(let D=0;D<=r;D++){let H=D/r*f+o,G=Math.cos(H),L=Math.sin(H);E.x=b*L,E.y=m*M,E.z=b*G,u.push(E.x,E.y,E.z),d.push(0,M,0),y.x=G*.5+.5,y.y=L*.5*M+.5,h.push(y.x,y.y),g++}for(let D=0;D<r;D++){let O=w+D,H=I+D;v===!0?c.push(H,H+1,O):c.push(H+1,H,O),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,f=s-1,l;for(;o<=f;)if(r=Math.floor(o+(f-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)f=r-1;else{f=r;break}if(r=f,n[r]===a)return r/(s-1);let c=n[r],d=n[r+1]-c,h=(a-c)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),f=t||(a.isVector2?new Oe:new F);return f.copy(o).sub(a).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],a=[],o=new F,f=new yt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(je(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(f.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(je(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(f.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends gn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=f}getPoint(e,t=new Oe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,f=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=f-this.aX,h=l-this.aY;f=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(f,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends os{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xc(){let i=0,e=0,t=0,n=0;function r(s,a,o,f){i=s,e=o,t=-3*s+3*a-2*o-f,n=2*s-2*a+o+f}return{initCatmullRom:function(s,a,o,f,l){r(a,o,l*(o-s),l*(f-a))},initNonuniformCatmullRom:function(s,a,o,f,l,c,u){let d=(a-s)/l-(o-s)/(l+c)+(o-a)/c,h=(o-a)/c-(f-a)/(c+u)+(f-o)/u;d*=c,h*=c,r(a,o,d,h)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var sa=new F,Hl=new xc,Gl=new xc,Wl=new xc,Mi=class extends gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),f=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:f===0&&o===s-1&&(o=s-2,f=1);let l,c;this.closed||o>0?l=r[(o-1)%s]:(sa.subVectors(r[0],r[1]).add(r[0]),l=sa);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(sa.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(c),h);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Hl.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,_,m),Gl.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,_,m),Wl.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Gl.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Wl.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(Hl.calc(f),Gl.calc(f),Wl.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $f(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,f=i*o;return(2*t-2*n+s+a)*f+(-3*t+3*n-2*s-a)*o+s*i+t}function _h(i,e){let t=1-i;return t*t*e}function vh(i,e){return 2*(1-i)*i*e}function yh(i,e){return i*i*e}function Xr(i,e,t,n){return _h(i,e)+vh(i,t)+yh(i,n)}function Mh(i,e){let t=1-i;return t*t*t*e}function Sh(i,e){let t=1-i;return 3*t*t*i*e}function bh(i,e){return 3*(1-i)*i*i*e}function Ah(i,e){return i*i*i*e}function qr(i,e,t,n,r){return Mh(i,e)+Sh(i,t)+bh(i,n)+Ah(i,r)}var ya=class extends gn{constructor(e=new Oe,t=new Oe,n=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Oe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends gn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,r.x,s.x,a.x,o.x),qr(e,r.y,s.y,a.y,o.y),qr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends gn{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends gn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends gn{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xr(e,r.x,s.x,a.x),Xr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ls=class extends gn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Xr(e,r.x,s.x,a.x),Xr(e,r.y,s.y,a.y),Xr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,f=r[a===0?a:a-1],l=r[a],c=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set($f(o,f.x,l.x,c.x,u.x),$f(o,f.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Oe().fromArray(r))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Mi,CubicBezierCurve:ya,CubicBezierCurve3:Ma,EllipseCurve:os,LineCurve:Sa,LineCurve3:ba,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:ls,SplineCurve:wa});var cs=class i extends Jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),f=Math.floor(r),l=o+1,c=f+1,u=e/o,d=t/f,h=[],g=[],_=[],m=[];for(let p=0;p<c;p++){let x=p*d-a;for(let A=0;A<l;A++){let v=A*u-s;g.push(v,-x,0),_.push(0,0,1),m.push(A/o),m.push(1-p/f)}}for(let p=0;p<f;p++)for(let x=0;x<o;x++){let A=x+l*p,v=x+l*(p+1),w=x+1+l*(p+1),y=x+1+l*p;h.push(A,v,y),h.push(v,w,y)}this.setIndex(h),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hi=class i extends Jt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),l=0,c=[],u=new F,d=new F,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],A=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&f===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let y=w/t;u.x=-e*Math.cos(r+y*s)*Math.sin(a+A*o),u.y=e*Math.cos(a+A*o),u.z=e*Math.sin(r+y*s)*Math.sin(a+A*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(y+v,1-A),x.push(l++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let A=c[p][x+1],v=c[p][x],w=c[p+1][x],y=c[p+1][x+1];(p!==0||a>0)&&h.push(A,v,y),(p!==n-1||f<Math.PI)&&h.push(v,w,y)}this.setIndex(h),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class i extends Jt{constructor(e=new ls(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,f=new F,l=new Oe,c=new F,u=[],d=[],h=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(h,2));function _(){for(let A=0;A<t;A++)m(A);m(s===!1?t:0),x(),p()}function m(A){c=e.getPointAt(A/t,c);let v=a.normals[A],w=a.binormals[A];for(let y=0;y<=r;y++){let E=y/r*Math.PI*2,P=Math.sin(E),b=-Math.cos(E);f.x=b*v.x+P*w.x,f.y=b*v.y+P*w.y,f.z=b*v.z+P*w.z,f.normalize(),d.push(f.x,f.y,f.z),o.x=c.x+n*f.x,o.y=c.y+n*f.y,o.z=c.z+n*f.z,u.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=t;A++)for(let v=1;v<=r;v++){let w=(r+1)*(A-1)+(v-1),y=(r+1)*A+(v-1),E=(r+1)*A+v,P=(r+1)*(A-1)+v;g.push(w,y,P),g.push(y,E,P)}}function x(){for(let A=0;A<=t;A++)for(let v=0;v<=r;v++)l.x=A/t,l.y=v/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ta=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Th(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let f=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Gi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],f=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:s=e,o=2*t-n;break;case Yl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case ql:a=e,f=2*n-t;break;case Yl:a=1,f=n+r[1]-r[0];break;default:a=e-1,f=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(f-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,A=(-1-h)*m+(1.5+h)*_+.5*g,v=h*m-h*_;for(let w=0;w!==o;++w)s[w]=p*a[c+w]+x*a[l+w]+A*a[f+w]+v*a[u+w];return s}},Ra=class extends Gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[f+d]*c;return s}},Pa=class extends Gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),e=!1;break}a=f}if(r!==void 0&&Th(r))for(let o=0,f=r.length;o!==f;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1,a=1;for(let o=1;o<s;++o){let f=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)f=!0;else{let u=o*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[h+g]){f=!0;break}}}if(f){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,f=a*n,l=0;l!==n;++l)t[f+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=da;var Si=class extends cn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Yr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="color";var Da=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="number";var La=class extends Gi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)ni.slerpFlat(s,0,a,l-o,a,l,f);return s}},us=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends cn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Yr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,f,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gu=new Fa,Na=class{constructor(e){this.manager=e!==void 0?e:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends ts{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oa=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _c="\\[\\]\\.:\\/",Eh=new RegExp("["+_c+"]","g"),vc="[^"+_c+"]",Ch="[^"+_c.replace("\\.","")+"]",Rh=/((?:WC+[\/:])*)/.source.replace("WC",vc),Ph=/(WCOD+)?/.source.replace("WCOD",Ch),Ih=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),Dh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Lh=new RegExp("^"+Rh+Ph+Ih+Dh+"$"),Uh=["material","materials","bones","map"],Zl=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eh,"")}static parseTrackName(e){let t=Lh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Uh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let f=n(o.children);if(f)return f}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Zl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Jf=new yt,ds=class{constructor(e,t,n=0,r=1/0){this.ray=new Kr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(e,t=!0,n=[]){return jl(e,this,n,t),n.sort(Zf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)jl(e[r],this,n,t);return n.sort(Zf),n}};function Zf(i,e){return i.distance-e.distance}function jl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)jl(s[a],e,t,!0)}}function yc(i,e,t,n){let r=Fh(n);switch(t){case cc:return i*e;case uc:return i*e/r.components*r.byteLength;case Ka:return i*e/r.components*r.byteLength;case dc:return i*e*2/r.components*r.byteLength;case Qa:return i*e*2/r.components*r.byteLength;case fc:return i*e*3/r.components*r.byteLength;case _n:return i*e*4/r.components*r.byteLength;case eo:return i*e*4/r.components*r.byteLength;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xs:case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:case ro:return Math.max(i,16)*Math.max(e,8)/4;case to:case io:return Math.max(i,8)*Math.max(e,8)/2;case so:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bo:case Ao:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fh(i){switch(i){case zn:case sc:return{byteLength:1,components:1};case br:case ac:case Ar:return{byteLength:2,components:1};case Za:case ja:return{byteLength:2,components:4};case wi:case Ja:case kn:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Gh(i){let e=new WeakMap;function t(o,f){let l=o.array,c=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,l,c),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,f,l){let c=f.array,u=f.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],_=u[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let _=u[h];i.bufferSubData(l,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,f),l.version=o.version}}return{get:r,remove:s,update:a}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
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
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zh=`#ifdef USE_AOMAP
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
#endif`,jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kh=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:$h,alphatest_pars_fragment:Jh,aomap_fragment:Zh,aomap_pars_fragment:jh,batching_pars_vertex:Kh,batching_vertex:Qh,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:rp,clipping_planes_fragment:sp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:fp,color_pars_vertex:up,color_vertex:dp,common:hp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:vp,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Ap,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Np,envmap_vertex:Tp,fog_vertex:Ep,fog_pars_vertex:Cp,fog_fragment:Rp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Dp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Up,lights_pars_begin:Fp,lights_toon_fragment:Bp,lights_toon_pars_fragment:Op,lights_phong_fragment:zp,lights_phong_pars_fragment:kp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Jp,map_fragment:Zp,map_pars_fragment:jp,map_particle_fragment:Kp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:rm,morphtarget_pars_vertex:sm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:fm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:vm,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Dm,specularmap_fragment:Lm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Nm,transmission_fragment:Bm,transmission_pars_fragment:Om,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Vm,worldpos_vertex:Hm,background_vert:Gm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:$m,depth_vert:Jm,depth_frag:Zm,distanceRGBA_vert:jm,distanceRGBA_frag:Km,equirect_vert:Qm,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:r0,meshlambert_vert:s0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:f0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:h0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:_0,shadow_vert:v0,shadow_frag:y0,sprite_vert:M0,sprite_frag:S0},me={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Vn={basic:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new at(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Gt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Gt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new at(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Gt([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Gt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Gt([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Gt([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Gt([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Gt([me.lights,me.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Vn.physical={uniforms:Gt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Po={r:0,b:0,g:0},Yi=new Fn,b0=new yt;function A0(i,e,t,n,r,s,a){let o=new at(0),f=s===!0?0:1,l,c,u=null,d=0,h=null;function g(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function _(A){let v=!1,w=g(A);w===null?p(o,f):w&&w.isColor&&(p(w,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===hs)?(c===void 0&&(c=new tn(new Nn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:qi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Yi.copy(v.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Yi)),c.material.toneMapped=nt.getTransfer(w.colorSpace)!==ft,(u!==w||d!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new tn(new cs(2,2),new ln({name:"BackgroundMaterial",uniforms:qi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=nt.getTransfer(w.colorSpace)!==ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,v){A.getRGB(Po,gc(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,v,a)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,v=1){o.set(A),f=v,p(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(A){f=A,p(o,f)},render:_,addToRenderList:m,dispose:x}}function w0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(M,I,D,O,H){let G=!1,L=u(O,D,I);s!==L&&(s=L,l(s.object)),G=h(M,O,D,H),G&&g(M,O,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(M,I,D,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function f(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,I,D){let O=D.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let G=H[I.id];G===void 0&&(G={},H[I.id]=G);let L=G[O];return L===void 0&&(L=d(f()),G[O]=L),L}function d(M){let I=[],D=[],O=[];for(let H=0;H<t;H++)I[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:M,attributes:{},index:null}}function h(M,I,D,O){let H=s.attributes,G=I.attributes,L=0,K=D.getAttributes();for(let k in K)if(K[k].location>=0){let $=H[k],se=G[k];if(se===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),$===void 0||$.attribute!==se||se&&$.data!==se.data)return!0;L++}return s.attributesNum!==L||s.index!==O}function g(M,I,D,O){let H={},G=I.attributes,L=0,K=D.getAttributes();for(let k in K)if(K[k].location>=0){let $=G[k];$===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let se={};se.attribute=$,$&&$.data&&(se.data=$.data),H[k]=se,L++}s.attributes=H,s.attributesNum=L,s.index=O}function _(){let M=s.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let D=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;D[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),H[M]!==I&&(i.vertexAttribDivisor(M,I),H[M]=I)}function x(){let M=s.newAttributes,I=s.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==M[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function A(M,I,D,O,H,G,L){L===!0?i.vertexAttribIPointer(M,I,D,H,G):i.vertexAttribPointer(M,I,D,O,H,G)}function v(M,I,D,O){_();let H=O.attributes,G=D.getAttributes(),L=I.defaultAttributeValues;for(let K in G){let k=G[K];if(k.location>=0){let re=H[K];if(re===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){let $=re.normalized,se=re.itemSize,Me=e.get(re);if(Me===void 0)continue;let Le=Me.buffer,Ke=Me.type,We=Me.bytesPerElement,J=Ke===i.INT||Ke===i.UNSIGNED_INT||re.gpuType===Ja;if(re.isInterleavedBufferAttribute){let ee=re.data,z=ee.stride,te=re.offset;if(ee.isInstancedInterleavedBuffer){for(let ie=0;ie<k.locationSize;ie++)p(k.location+ie,ee.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<k.locationSize;ie++)m(k.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let ie=0;ie<k.locationSize;ie++)A(k.location+ie,se/k.locationSize,Ke,$,z*We,(te+se/k.locationSize*ie)*We,J)}else{if(re.isInstancedBufferAttribute){for(let ee=0;ee<k.locationSize;ee++)p(k.location+ee,re.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let ee=0;ee<k.locationSize;ee++)A(k.location+ee,se/k.locationSize,Ke,$,se*We,se/k.locationSize*ee*We,J)}}else if(L!==void 0){let $=L[K];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}x()}function w(){P();for(let M in n){let I=n[M];for(let D in I){let O=I[D];for(let H in O)c(O[H].object),delete O[H];delete I[D]}delete n[M]}}function y(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let D in I){let O=I[D];for(let H in O)c(O[H].object),delete O[H];delete I[D]}delete n[M.id]}function E(M){for(let I in n){let D=n[I];if(D[M.id]===void 0)continue;let O=D[M.id];for(let H in O)c(O[H].object),delete O[H];delete D[M.id]}}function P(){b(),a=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function T0(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];t.update(h,n,1)}function f(l,c,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)a(l[g],c[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function E0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==_n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==kn&&!P)}function f(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=f(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:w,maxSamples:y}}function C0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ln,o=new qe,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||n!==0||r;return r=d,n=u.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?c(null):l();else{let x=s?0:n,A=x*4,v=p.clippingState||null;f.value=v,v=c(g,d,A,h);for(let w=0;w!==A;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,h,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=f.value,g!==!0||m===null){let p=h+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,v=h;A!==_;++A,v+=4)a.copy(u[A]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function R0(i){let e=new WeakMap;function t(a,o){return o===qa?a.mapping=Wi:o===Ya&&(a.mapping=Xi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===qa||o===Ya)if(e.has(a)){let f=e.get(a).texture;return t(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let l=new _a(f.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Cr=4,Wu=[.125,.215,.35,.446,.526,.582],Zi=20,Mc=new Ba,Xu=new at,Sc=null,bc=0,Ac=0,wc=!1,Ji=(1+Math.sqrt(5))/2,Er=1/Ji,qu=[new F(-Ji,Er,0),new F(Ji,Er,0),new F(-Er,0,Ji),new F(Er,0,Ji),new F(0,Ji,-Er),new F(0,Ji,Er),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],P0=new F,Lo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=P0}=s;Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,bc,Ac),this._renderer.xr.enabled=wc,e.scissorTest=!1,Io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ar,format:_n,colorSpace:Oi,depthBuffer:!1},r=Yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I0(s)),this._blurMaterial=D0(s,e,t)}return r}_compileMaterial(e){let t=new tn(this._lodPlanes[0],e);this._renderer.compile(t,Mc)}_sceneToCubeUV(e,t,n,r,s){let f=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Xu),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new ki({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new tn(new Nn,_),p=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(Xu),p=!0);for(let A=0;A<6;A++){let v=A%3;v===0?(f.up.set(0,l[A],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x+c[A],s.y,s.z)):v===1?(f.up.set(0,0,l[A]),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y+c[A],s.z)):(f.up.set(0,l[A],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y,s.z+c[A]));let w=this._cubeSize;Io(r,v*w,A>2?w:0,w,w),u.setRenderTarget(r),p&&u.render(m,f),u.render(e,f)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Wi||e.mapping===Xi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new tn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let f=this._cubeSize;Io(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(a,Mc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=qu[(r-s-1)%qu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let f=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new tn(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Zi-1),_=s/g,m=isFinite(s)?1+Math.floor(c*_):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],x=0;for(let E=0;E<Zi;++E){let P=E/_,b=Math.exp(-P*P/2);p.push(b),E===0?x+=b:E<m&&(x+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=g,d.mipInt.value=A-n;let v=this._sizeLods[r],w=3*v*(r>A-Cr?r-A+Cr:0),y=4*(this._cubeSize-v);Io(t,w,y,3*v,2*v),f.setRenderTarget(t),f.render(u,Mc)}};function I0(i){let e=[],t=[],n=[],r=i,s=i-Cr+1+Wu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let f=1/o;a>i-Cr?f=Wu[a-i+Cr-1]:a===0&&(f=0),n.push(f);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],h=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*h),A=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let y=0;y<h;y++){let E=y%3*2/3-1,P=y>2?0:-1,b=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];x.set(b,_*g*y),A.set(d,m*g*y);let M=[y,y,y,y,y,y];v.set(M,p*g*y)}let w=new Jt;w.setAttribute("position",new $t(x,_)),w.setAttribute("uv",new $t(A,m)),w.setAttribute("faceIndex",new $t(v,p)),e.push(w),r>Cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yu(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function D0(i,e,t){let n=new Float32Array(Zi),r=new F(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function $u(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Ju(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function L0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let f=o.mapping,l=f===qa||f===Ya,c=f===Wi||f===Xi;if(l||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Lo(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let h=o.image;return l&&h&&h.height>0||c&&h&&r(h)?(t===null&&(t=new Lo(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let f=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&f++;return f===l}function s(o){let f=o.target;f.removeEventListener("dispose",s);let l=e.get(f);l!==void 0&&(e.delete(f),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function U0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function F0(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function f(u){let d=u.attributes;for(let h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(u){let d=[],h=u.index,g=u.attributes.position,_=0;if(h!==null){let x=h.array;_=h.version;for(let A=0,v=x.length;A<v;A+=3){let w=x[A+0],y=x[A+1],E=x[A+2];d.push(w,y,y,E,E,w)}}else if(g!==void 0){let x=g.array;_=g.version;for(let A=0,v=x.length/3-1;A<v;A+=3){let w=A+0,y=A+1,E=A+2;d.push(w,y,y,E,E,w)}}else return;let m=new(mc(d)?es:Qr)(d,1);m.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function c(u){let d=s.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:f,getWireframeAttribute:c}}function N0(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function f(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function l(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,d*a,g),t.update(h,n,g))}function c(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function u(d,h,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x]*_[x];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function B0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function O0(i,e,t){let n=new WeakMap,r=new Ct;function s(a,o,f){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;h===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let v=o.attributes.position.count*A,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*w*4*u),E=new jr(y,v,w,u);E.type=kn,E.needsUpdate=!0;let P=A*4;for(let M=0;M<u;M++){let I=m[M],D=p[M],O=x[M],H=v*w*4*M;for(let G=0;G<I.count;G++){let L=G*P;h===!0&&(r.fromBufferAttribute(I,G),y[H+L+0]=r.x,y[H+L+1]=r.y,y[H+L+2]=r.z,y[H+L+3]=0),g===!0&&(r.fromBufferAttribute(D,G),y[H+L+4]=r.x,y[H+L+5]=r.y,y[H+L+6]=r.z,y[H+L+7]=0),_===!0&&(r.fromBufferAttribute(O,G),y[H+L+8]=r.x,y[H+L+9]=r.y,y[H+L+10]=r.z,y[H+L+11]=O.itemSize===4?r.w:1)}}d={count:u,texture:E,size:new Oe(v,w)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let g=o.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",l)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function z0(i,e,t,n){let r=new WeakMap;function s(f){let l=n.render.frame,c=f.geometry,u=e.get(f,c);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==l&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,l))),f.isSkinnedMesh){let d=f.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(f){let l=f.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var pd=new en,Zu=new ss(1,1),md=new jr,gd=new ga,xd=new ns,ju=[],Ku=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ju[r];if(s===void 0&&(s=new Float32Array(r),ju[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fo(i,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),Ft(t,n)}}function X0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),Ft(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),Ft(t,n)}}function Y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function tg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Zu.compareFunction=hc,s=Zu):s=pd,t.setTexture2D(e||s,r)}function ng(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||gd,r)}function ig(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||xd,r)}function rg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||md,r)}function sg(i){switch(i){case 5126:return k0;case 35664:return V0;case 35665:return H0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return $0;case 35668:case 35672:return J0;case 35669:case 35673:return Z0;case 5125:return j0;case 36294:return K0;case 36295:return Q0;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}function ag(i,e){i.uniform1fv(this.addr,e)}function og(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function lg(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function cg(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function fg(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ug(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dg(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hg(i,e){i.uniform1iv(this.addr,e)}function pg(i,e){i.uniform2iv(this.addr,e)}function mg(i,e){i.uniform3iv(this.addr,e)}function gg(i,e){i.uniform4iv(this.addr,e)}function xg(i,e){i.uniform1uiv(this.addr,e)}function _g(i,e){i.uniform2uiv(this.addr,e)}function vg(i,e){i.uniform3uiv(this.addr,e)}function yg(i,e){i.uniform4uiv(this.addr,e)}function Mg(i,e,t){let n=this.cache,r=e.length,s=Fo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||pd,s[a])}function Sg(i,e,t){let n=this.cache,r=e.length,s=Fo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||gd,s[a])}function bg(i,e,t){let n=this.cache,r=e.length,s=Fo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||xd,s[a])}function Ag(i,e,t){let n=this.cache,r=e.length,s=Fo(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||md,s[a])}function wg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return fg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return hg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return _g;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sg(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}},Rc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function Tg(i,e,t){let n=i.name,r=n.length;for(Tc.lastIndex=0;;){let s=Tc.exec(n),a=Tc.lastIndex,o=s[1],f=s[2]==="]",l=s[3];if(f&&(o=o|0),l===void 0||l==="["&&a+2===r){nd(t,l===void 0?new Ec(o,i,e):new Cc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Rc(o),nd(t,u)),t=u}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Tg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Eg=37297,Cg=0;function Rg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rd=new qe;function Pg(i){nt._getMatrix(rd,nt.workingColorSpace,i);let e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Rg(i.getShaderSource(e),o)}else return s}function Ig(i,e){let t=Pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dg(i,e){let t;switch(e){case yu:t="Linear";break;case Mu:t="Reinhard";break;case Su:t="Cineon";break;case bu:t="ACESFilmic";break;case wu:t="AgX";break;case Tu:t="Neutral";break;case Au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new F;function Lg(){nt.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ng(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ys(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(Bg,zg)}var Og=new Map;function zg(i,e){let t=Ze[e];if(t===void 0){let n=Og.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pc(t)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(kg,Vg)}function Vg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Hg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function Gg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function Xg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ic:e="ENVMAP_BLENDING_MULTIPLY";break;case _u:e="ENVMAP_BLENDING_MIX";break;case vu:e="ENVMAP_BLENDING_ADD";break}return e}function qg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,f=Hg(t),l=Gg(t),c=Wg(t),u=Xg(t),d=qg(t),h=Ug(t),g=Fg(s),_=r.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ri?Dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ig("linearToOutputTexel",t.outputColorSpace),Lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=Pc(a),a=ad(a,t),a=od(a,t),o=Pc(o),o=ad(o,t),o=od(o,t),a=ld(a),o=ld(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=x+m+a,v=x+p+o,w=id(r,r.VERTEX_SHADER,A),y=id(r,r.FRAGMENT_SHADER,v);r.attachShader(_,w),r.attachShader(_,y),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(I){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(w)||"",H=r.getShaderInfoLog(y)||"",G=D.trim(),L=O.trim(),K=H.trim(),k=!0,re=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,y);else{let $=sd(r,w,"vertex"),se=sd(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+$+`
`+se)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(L===""||K==="")&&(re=!1);re&&(I.diagnostics={runnable:k,programLog:G,vertexShader:{log:L,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(w),r.deleteShader(y),P=new Rr(r,_),b=Ng(r,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Eg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=y,this}var $g=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function Jg(i,e,t,n,r,s,a){let o=new Mr,f=new Ic,l=new Set,c=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,D,O){let H=D.fog,G=O.geometry,L=b.isMeshStandardMaterial?D.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),k=K&&K.mapping===hs?K.image.height:null,re=g[b.type];b.precision!==null&&(h=r.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,se=$!==void 0?$.length:0,Me=0;G.morphAttributes.position!==void 0&&(Me=1),G.morphAttributes.normal!==void 0&&(Me=2),G.morphAttributes.color!==void 0&&(Me=3);let Le,Ke,We,J;if(re){let lt=Vn[re];Le=lt.vertexShader,Ke=lt.fragmentShader}else Le=b.vertexShader,Ke=b.fragmentShader,f.update(b),We=f.getVertexShaderID(b),J=f.getFragmentShaderID(b);let ee=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),te=O.isInstancedMesh===!0,ie=O.isBatchedMesh===!0,he=!!b.map,Ge=!!b.matcap,R=!!K,Xe=!!b.aoMap,Pe=!!b.lightMap,oe=!!b.bumpMap,ue=!!b.normalMap,et=!!b.displacementMap,ge=!!b.emissiveMap,ke=!!b.metalnessMap,wt=!!b.roughnessMap,mt=b.anisotropy>0,C=b.clearcoat>0,S=b.dispersion>0,V=b.iridescence>0,Z=b.sheen>0,ne=b.transmission>0,Y=mt&&!!b.anisotropyMap,Ue=C&&!!b.clearcoatMap,de=C&&!!b.clearcoatNormalMap,Re=C&&!!b.clearcoatRoughnessMap,Ie=V&&!!b.iridescenceMap,ce=V&&!!b.iridescenceThicknessMap,ve=Z&&!!b.sheenColorMap,Ve=Z&&!!b.sheenRoughnessMap,De=!!b.specularMap,xe=!!b.specularColorMap,$e=!!b.specularIntensityMap,U=ne&&!!b.transmissionMap,fe=ne&&!!b.thicknessMap,pe=!!b.gradientMap,be=!!b.alphaMap,ae=b.alphaTest>0,Q=!!b.alphaHash,Te=!!b.extensions,Ye=ri;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let gt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:Ke,defines:b.defines,customVertexShaderID:We,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ie,batchingColor:ie&&O._colorsTexture!==null,instancing:te,instancingColor:te&&O.instanceColor!==null,instancingMorph:te&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Oi,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:Ge,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:k,aoMap:Xe,lightMap:Pe,bumpMap:oe,normalMap:ue,displacementMap:d&&et,emissiveMap:ge,normalMapObjectSpace:ue&&b.normalMapType===Iu,normalMapTangentSpace:ue&&b.normalMapType===Pu,metalnessMap:ke,roughnessMap:wt,anisotropy:mt,anisotropyMap:Y,clearcoat:C,clearcoatMap:Ue,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:S,iridescence:V,iridescenceMap:Ie,iridescenceThicknessMap:ce,sheen:Z,sheenColorMap:ve,sheenRoughnessMap:Ve,specularMap:De,specularColorMap:xe,specularIntensityMap:$e,transmission:ne,transmissionMap:U,thicknessMap:fe,gradientMap:pe,opaque:b.transparent===!1&&b.blending===Ni&&b.alphaToCoverage===!1,alphaMap:be,alphaTest:ae,alphaHash:Q,combine:b.combine,mapUv:he&&_(b.map.channel),aoMapUv:Xe&&_(b.aoMap.channel),lightMapUv:Pe&&_(b.lightMap.channel),bumpMapUv:oe&&_(b.bumpMap.channel),normalMapUv:ue&&_(b.normalMap.channel),displacementMapUv:et&&_(b.displacementMap.channel),emissiveMapUv:ge&&_(b.emissiveMap.channel),metalnessMapUv:ke&&_(b.metalnessMap.channel),roughnessMapUv:wt&&_(b.roughnessMap.channel),anisotropyMapUv:Y&&_(b.anisotropyMap.channel),clearcoatMapUv:Ue&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(b.sheenRoughnessMap.channel),specularMapUv:De&&_(b.specularMap.channel),specularColorMapUv:xe&&_(b.specularColorMap.channel),specularIntensityMapUv:$e&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:fe&&_(b.thicknessMap.channel),alphaMapUv:be&&_(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ue||mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(he||be),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:ge&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===Zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(M,b),A(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function A(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let M=g[b.type],I;if(M){let D=Vn[M];I=Hu.clone(D.uniforms)}else I=b.uniforms;return I}function w(b,M){let I;for(let D=0,O=c.length;D<O;D++){let H=c[D];if(H.cacheKey===M){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Yg(i,M,b,s),c.push(I)),I}function y(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function E(b){f.remove(b)}function P(){f.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:P}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,f){i.get(a)[o]=f}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,h,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:h,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,h,g,_,m){let p=a(u,d,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function f(u,d,h,g,_,m){let p=a(u,d,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||jg),n.length>1&&n.sort(d||fd),r.length>1&&r.sort(d||fd)}function c(){for(let u=e,d=i.length;u<d;u++){let h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:f,finish:c,sort:l}}function Kg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ud,i.set(n,[a])):r>=s.length?(a=new ud,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new at};break;case"SpotLight":t={position:new F,direction:new F,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tx=0;function nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ix(i){let e=new Qg,t=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new yt,a=new yt;function o(l){let c=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,x=0,A=0,v=0,w=0,y=0,E=0;l.sort(nx);for(let b=0,M=l.length;b<M;b++){let I=l[b],D=I.color,O=I.intensity,H=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=D.r*O,u+=D.g*O,d+=D.b*O;else if(I.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(I.sh.coefficients[L],O);E++}else if(I.isDirectionalLight){let L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,k=t.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[h]=k,n.directionalShadowMap[h]=G,n.directionalShadowMatrix[h]=I.shadow.matrix,x++}n.directional[h]=L,h++}else if(I.isSpotLight){let L=e.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(D).multiplyScalar(O),L.distance=H,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,n.spot[_]=L;let K=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,K.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[_]=K.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=G,v++}_++}else if(I.isRectAreaLight){let L=e.get(I);L.color.copy(D).multiplyScalar(O),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=L,m++}else if(I.isPointLight){let L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){let K=I.shadow,k=t.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,A++}n.point[g]=L,g++}else if(I.isHemisphereLight){let L=e.get(I);L.skyColor.copy(I.color).multiplyScalar(O),L.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==h||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==A||P.numSpotShadows!==v||P.numSpotMaps!==w||P.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=v+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,P.directionalLength=h,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=A,P.numSpotShadows=v,P.numSpotMaps=w,P.numLightProbes=E,n.version=tx++)}function f(l,c){let u=0,d=0,h=0,g=0,_=0,m=c.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let A=l[p];if(A.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(A.isSpotLight){let v=n.spot[h];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(A.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(A.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(A.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:f,state:n}}function dd(i){let e=new ix(i),t=[],n=[];function r(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function f(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:f,pushLight:s,pushShadow:a}}function rx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new dd(i),e.set(r,[o])):s>=a.length?(o=new dd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`;function ox(i,e,t){let n=new Vi,r=new Oe,s=new Oe,a=new Ct,o=new Ta({depthPacking:Ru}),f=new Ea,l={},c=t.maxTextureSize,u={[ei]:Zt,[Zt]:ei,[xn]:xn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:sx,fragmentShader:ax}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let p=this.type;this.render=function(y,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==On&&this.type===On,H=p===On&&this.type!==On;for(let G=0,L=y.length;G<L;G++){let K=y[G],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let re=k.getFrameExtents();if(r.multiply(re),s.copy(k.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/re.x),r.x=s.x*re.x,k.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/re.y),r.y=s.y*re.y,k.mapSize.y=s.y)),k.map===null||O===!0||H===!0){let se=this.type!==On?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new Un(r.x,r.y,se),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let $=k.getViewportCount();for(let se=0;se<$;se++){let Me=k.getViewport(se);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),D.viewport(a),k.updateMatrices(K,se),n=k.getFrustum(),v(E,P,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===On&&x(k,P),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,I)};function x(y,E){let P=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Un(r.x,r.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,P,d,_,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,P,h,_,null)}function A(y,E,P,b){let M=null,I=P.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?f:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,O=E.uuid,H=l[D];H===void 0&&(H={},l[D]=H);let G=H[O];G===void 0&&(G=M.clone(),H[O]=G,E.addEventListener("dispose",w)),M=G}if(M.visible=E.visible,M.wireframe=E.wireframe,b===On?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=P}return M}function v(y,E,P,b,M){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===On)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);let O=e.update(y),H=y.material;if(Array.isArray(H)){let G=O.groups;for(let L=0,K=G.length;L<K;L++){let k=G[L],re=H[k.materialIndex];if(re&&re.visible){let $=A(y,re,b,M);y.onBeforeShadow(i,y,E,P,O,$,k),i.renderBufferDirect(P,null,O,$,y,k),y.onAfterShadow(i,y,E,P,O,$,k)}}}else if(H.visible){let G=A(y,H,b,M);y.onBeforeShadow(i,y,E,P,O,G,null),i.renderBufferDirect(P,null,O,G,y,null),y.onAfterShadow(i,y,E,P,O,G,null)}}let D=y.children;for(let O=0,H=D.length;O<H;O++)v(D[O],E,P,b,M)}function w(y){y.target.removeEventListener("dispose",w);for(let P in l){let b=l[P],M=y.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var lx={[za]:ka,[Va]:Wa,[Ha]:Xa,[Bi]:Ga,[ka]:za,[Wa]:Va,[Xa]:Ha,[Ga]:Bi};function cx(i,e){function t(){let U=!1,fe=new Ct,pe=null,be=new Ct(0,0,0,0);return{setMask:function(ae){pe!==ae&&!U&&(i.colorMask(ae,ae,ae,ae),pe=ae)},setLocked:function(ae){U=ae},setClear:function(ae,Q,Te,Ye,gt){gt===!0&&(ae*=Ye,Q*=Ye,Te*=Ye),fe.set(ae,Q,Te,Ye),be.equals(fe)===!1&&(i.clearColor(ae,Q,Te,Ye),be.copy(fe))},reset:function(){U=!1,pe=null,be.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,pe=null,be=null,ae=null;return{setReversed:function(Q){if(fe!==Q){let Te=e.get("EXT_clip_control");Q?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),fe=Q;let Ye=ae;ae=null,this.setClear(Ye)}},getReversed:function(){return fe},setTest:function(Q){Q?ee(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(Q){pe!==Q&&!U&&(i.depthMask(Q),pe=Q)},setFunc:function(Q){if(fe&&(Q=lx[Q]),be!==Q){switch(Q){case za:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ae!==Q&&(fe&&(Q=1-Q),i.clearDepth(Q),ae=Q)},reset:function(){U=!1,pe=null,be=null,ae=null,fe=!1}}}function r(){let U=!1,fe=null,pe=null,be=null,ae=null,Q=null,Te=null,Ye=null,gt=null;return{setTest:function(lt){U||(lt?ee(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(lt){fe!==lt&&!U&&(i.stencilMask(lt),fe=lt)},setFunc:function(lt,Yn,Dn){(pe!==lt||be!==Yn||ae!==Dn)&&(i.stencilFunc(lt,Yn,Dn),pe=lt,be=Yn,ae=Dn)},setOp:function(lt,Yn,Dn){(Q!==lt||Te!==Yn||Ye!==Dn)&&(i.stencilOp(lt,Yn,Dn),Q=lt,Te=Yn,Ye=Dn)},setLocked:function(lt){U=lt},setClear:function(lt){gt!==lt&&(i.clearStencil(lt),gt=lt)},reset:function(){U=!1,fe=null,pe=null,be=null,ae=null,Q=null,Te=null,Ye=null,gt=null}}}let s=new t,a=new n,o=new r,f=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,x=null,A=null,v=null,w=null,y=null,E=new at(0,0,0),P=0,b=!1,M=null,I=null,D=null,O=null,H=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,K=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=K>=2);let re=null,$={},se=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Le=new Ct().fromArray(se),Ke=new Ct().fromArray(Me);function We(U,fe,pe,be){let ae=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<pe;Te++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(fe+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Q}let J={};J[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Bi),oe(!1),ue(Kl),ee(i.CULL_FACE),Xe(ii);function ee(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function z(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function te(U,fe){return u[U]!==fe?(i.bindFramebuffer(U,fe),u[U]=fe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function ie(U,fe){let pe=h,be=!1;if(U){pe=d.get(fe),pe===void 0&&(pe=[],d.set(fe,pe));let ae=U.textures;if(pe.length!==ae.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Te=ae.length;Q<Te;Q++)pe[Q]=i.COLOR_ATTACHMENT0+Q;pe.length=ae.length,be=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,be=!0);be&&i.drawBuffers(pe)}function he(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Ge={[vi]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};Ge[iu]=i.MIN,Ge[ru]=i.MAX;let R={[su]:i.ZERO,[au]:i.ONE,[ou]:i.SRC_COLOR,[la]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(U,fe,pe,be,ae,Q,Te,Ye,gt,lt){if(U===ii){_===!0&&(z(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),U!==eu){if(U!==m||lt!==b){if((p!==vi||v!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,v=vi),lt)switch(U){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,A=null,w=null,y=null,E.set(0,0,0),P=0,m=U,b=lt}return}ae=ae||fe,Q=Q||pe,Te=Te||be,(fe!==p||ae!==v)&&(i.blendEquationSeparate(Ge[fe],Ge[ae]),p=fe,v=ae),(pe!==x||be!==A||Q!==w||Te!==y)&&(i.blendFuncSeparate(R[pe],R[be],R[Q],R[Te]),x=pe,A=be,w=Q,y=Te),(Ye.equals(E)===!1||gt!==P)&&(i.blendColor(Ye.r,Ye.g,Ye.b,gt),E.copy(Ye),P=gt),m=U,b=!1}function Pe(U,fe){U.side===xn?z(i.CULL_FACE):ee(i.CULL_FACE);let pe=U.side===Zt;fe&&(pe=!pe),oe(pe),U.blending===Ni&&U.transparent===!1?Xe(ii):Xe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function ue(U){U!==jf?(ee(i.CULL_FACE),U!==I&&(U===Kl?i.cullFace(i.BACK):U===Kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),I=U}function et(U){U!==D&&(L&&i.lineWidth(U),D=U)}function ge(U,fe,pe){U?(ee(i.POLYGON_OFFSET_FILL),(O!==fe||H!==pe)&&(i.polygonOffset(fe,pe),O=fe,H=pe)):z(i.POLYGON_OFFSET_FILL)}function ke(U){U?ee(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function wt(U){U===void 0&&(U=i.TEXTURE0+G-1),re!==U&&(i.activeTexture(U),re=U)}function mt(U,fe,pe){pe===void 0&&(re===null?pe=i.TEXTURE0+G-1:pe=re);let be=$[pe];be===void 0&&(be={type:void 0,texture:void 0},$[pe]=be),(be.type!==U||be.texture!==fe)&&(re!==pe&&(i.activeTexture(pe),re=pe),i.bindTexture(U,fe||J[U]),be.type=U,be.texture=fe)}function C(){let U=$[re];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(U){Le.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Le.copy(U))}function Ve(U){Ke.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ke.copy(U))}function De(U,fe){let pe=l.get(fe);pe===void 0&&(pe=new WeakMap,l.set(fe,pe));let be=pe.get(U);be===void 0&&(be=i.getUniformBlockIndex(fe,U.name),pe.set(U,be))}function xe(U,fe){let be=l.get(fe).get(U);f.get(fe)!==be&&(i.uniformBlockBinding(fe,be,U.__bindingPointIndex),f.set(fe,be))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},re=null,$={},u={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,x=null,A=null,v=null,w=null,y=null,E=new at(0,0,0),P=0,b=!1,M=null,I=null,D=null,O=null,H=null,Le.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:z,bindFramebuffer:te,drawBuffers:ie,useProgram:he,setBlending:Xe,setMaterial:Pe,setFlipSided:oe,setCullFace:ue,setLineWidth:et,setPolygonOffset:ge,setScissorTest:ke,activeTexture:wt,bindTexture:mt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:Ie,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Re,texSubImage2D:Z,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ue,scissor:ve,viewport:Ve,reset:$e}}function fx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,c=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return h?new OffscreenCanvas(C,S):Zr("canvas")}function _(C,S,V){let Z=1,ne=mt(C);if((ne.width>V||ne.height>V)&&(Z=V/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(Z*ne.width),Ue=Math.floor(Z*ne.height);u===void 0&&(u=g(Y,Ue));let de=S?g(Y,Ue):u;return de.width=Y,de.height=Ue,de.getContext("2d").drawImage(C,0,0,Y,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Ue+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,S,V,Z,ne=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=S;if(S===i.RED&&(V===i.FLOAT&&(Y=i.R32F),V===i.HALF_FLOAT&&(Y=i.R16F),V===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.R8UI),V===i.UNSIGNED_SHORT&&(Y=i.R16UI),V===i.UNSIGNED_INT&&(Y=i.R32UI),V===i.BYTE&&(Y=i.R8I),V===i.SHORT&&(Y=i.R16I),V===i.INT&&(Y=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Y=i.RG32F),V===i.HALF_FLOAT&&(Y=i.RG16F),V===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RG8UI),V===i.UNSIGNED_SHORT&&(Y=i.RG16UI),V===i.UNSIGNED_INT&&(Y=i.RG32UI),V===i.BYTE&&(Y=i.RG8I),V===i.SHORT&&(Y=i.RG16I),V===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),V===i.UNSIGNED_INT&&(Y=i.RGB32UI),V===i.BYTE&&(Y=i.RGB8I),V===i.SHORT&&(Y=i.RGB16I),V===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),V===i.UNSIGNED_INT&&(Y=i.RGBA32UI),V===i.BYTE&&(Y=i.RGBA8I),V===i.SHORT&&(Y=i.RGBA16I),V===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){let Ue=ne?$r:nt.getTransfer(Z);V===i.FLOAT&&(Y=i.RGBA32F),V===i.HALF_FLOAT&&(Y=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Y=Ue===ft?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(C,S){let V;return C?S===null||S===wi||S===wr?V=i.DEPTH24_STENCIL8:S===kn?V=i.DEPTH32F_STENCIL8:S===br&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===wr?V=i.DEPTH_COMPONENT24:S===kn?V=i.DEPTH_COMPONENT32F:S===br&&(V=i.DEPTH_COMPONENT16),V}function w(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==Cn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function y(C){let S=C.target;S.removeEventListener("dispose",y),P(S),S.isVideoTexture&&c.delete(S)}function E(C){let S=C.target;S.removeEventListener("dispose",E),M(S)}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let V=C.source,Z=d.get(V);if(Z){let ne=Z[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(C),Object.keys(Z).length===0&&d.delete(V)}n.remove(C)}function b(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let V=C.source,Z=d.get(V);delete Z[S.__cacheKey],a.memory.textures--}function M(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let ne=0;ne<S.__webglFramebuffer[Z].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[Z][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=C.textures;for(let Z=0,ne=V.length;Z<ne;Z++){let Y=n.get(V[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(C)}let I=0;function D(){I=0}function O(){let C=I;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),I+=1,C}function H(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function G(C,S){let V=n.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function L(C,S){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function K(C,S){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function k(C,S){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ee(V,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let re={[fa]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},$={[pn]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},se={[Du]:i.NEVER,[Ou]:i.ALWAYS,[Lu]:i.LESS,[hc]:i.LEQUAL,[Uu]:i.EQUAL,[Bu]:i.GEQUAL,[Fu]:i.GREATER,[Nu]:i.NOTEQUAL};function Me(C,S){if(S.type===kn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Cn||S.magFilter===$a||S.magFilter===ps||S.magFilter===Ai||S.minFilter===Cn||S.minFilter===$a||S.minFilter===ps||S.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,re[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==ps&&S.minFilter!==Ai||S.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Le(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",y));let Z=S.source,ne=d.get(Z);ne===void 0&&(ne={},d.set(Z,ne));let Y=H(S);if(Y!==C.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[Y].usedTimes++;let Ue=ne[C.__cacheKey];Ue!==void 0&&(ne[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(S)),C.__cacheKey=Y,C.__webglTexture=ne[Y].texture}return V}function Ke(C,S,V){return Math.floor(Math.floor(C/V)/S)}function We(C,S,V,Z){let Y=C.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,Z,S.data);else{Y.sort((ce,ve)=>ce.start-ve.start);let Ue=0;for(let ce=1;ce<Y.length;ce++){let ve=Y[Ue],Ve=Y[ce],De=ve.start+ve.count,xe=Ke(Ve.start,S.width,4),$e=Ke(ve.start,S.width,4);Ve.start<=De+1&&xe===$e&&Ke(Ve.start+Ve.count-1,S.width,4)===xe?ve.count=Math.max(ve.count,Ve.start+Ve.count-ve.start):(++Ue,Y[Ue]=Ve)}Y.length=Ue+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ce=0,ve=Y.length;ce<ve;ce++){let Ve=Y[ce],De=Math.floor(Ve.start/4),xe=Math.ceil(Ve.count/4),$e=De%S.width,U=Math.floor(De/S.width),fe=xe,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,$e,U,fe,pe,V,Z,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function J(C,S,V){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let ne=Le(C,S),Y=S.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+V);let Ue=n.get(Y);if(Y.version!==Ue.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let de=nt.getPrimaries(nt.workingColorSpace),Re=S.colorSpace===si?null:nt.getPrimaries(S.colorSpace),Ie=S.colorSpace===si||de===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ce=_(S.image,!1,r.maxTextureSize);ce=wt(S,ce);let ve=s.convert(S.format,S.colorSpace),Ve=s.convert(S.type),De=A(S.internalFormat,ve,Ve,S.colorSpace,S.isVideoTexture);Me(Z,S);let xe,$e=S.mipmaps,U=S.isVideoTexture!==!0,fe=Ue.__version===void 0||ne===!0,pe=Y.dataReady,be=w(S,ce);if(S.isDepthTexture)De=v(S.format===Tr,S.type),fe&&(U?t.texStorage2D(i.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,De,ce.width,ce.height,0,ve,Ve,null));else if(S.isDataTexture)if($e.length>0){U&&fe&&t.texStorage2D(i.TEXTURE_2D,be,De,$e[0].width,$e[0].height);for(let ae=0,Q=$e.length;ae<Q;ae++)xe=$e[ae],U?pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,ve,Ve,xe.data):t.texImage2D(i.TEXTURE_2D,ae,De,xe.width,xe.height,0,ve,Ve,xe.data);S.generateMipmaps=!1}else U?(fe&&t.texStorage2D(i.TEXTURE_2D,be,De,ce.width,ce.height),pe&&We(S,ce,ve,Ve)):t.texImage2D(i.TEXTURE_2D,0,De,ce.width,ce.height,0,ve,Ve,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,De,$e[0].width,$e[0].height,ce.depth);for(let ae=0,Q=$e.length;ae<Q;ae++)if(xe=$e[ae],S.format!==_n)if(ve!==null)if(U){if(pe)if(S.layerUpdates.size>0){let Te=yc(xe.width,xe.height,S.format,S.type);for(let Ye of S.layerUpdates){let gt=xe.data.subarray(Ye*Te/xe.data.BYTES_PER_ELEMENT,(Ye+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ye,xe.width,xe.height,1,ve,gt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,ce.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,De,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,ce.depth,ve,Ve,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,De,xe.width,xe.height,ce.depth,0,ve,Ve,xe.data)}else{U&&fe&&t.texStorage2D(i.TEXTURE_2D,be,De,$e[0].width,$e[0].height);for(let ae=0,Q=$e.length;ae<Q;ae++)xe=$e[ae],S.format!==_n?ve!==null?U?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,ve,Ve,xe.data):t.texImage2D(i.TEXTURE_2D,ae,De,xe.width,xe.height,0,ve,Ve,xe.data)}else if(S.isDataArrayTexture)if(U){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,De,ce.width,ce.height,ce.depth),pe)if(S.layerUpdates.size>0){let ae=yc(ce.width,ce.height,S.format,S.type);for(let Q of S.layerUpdates){let Te=ce.data.subarray(Q*ae/ce.data.BYTES_PER_ELEMENT,(Q+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ce.width,ce.height,1,ve,Ve,Te)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,Ve,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,ve,Ve,ce.data);else if(S.isData3DTexture)U?(fe&&t.texStorage3D(i.TEXTURE_3D,be,De,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,Ve,ce.data)):t.texImage3D(i.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,ve,Ve,ce.data);else if(S.isFramebufferTexture){if(fe)if(U)t.texStorage2D(i.TEXTURE_2D,be,De,ce.width,ce.height);else{let ae=ce.width,Q=ce.height;for(let Te=0;Te<be;Te++)t.texImage2D(i.TEXTURE_2D,Te,De,ae,Q,0,ve,Ve,null),ae>>=1,Q>>=1}}else if($e.length>0){if(U&&fe){let ae=mt($e[0]);t.texStorage2D(i.TEXTURE_2D,be,De,ae.width,ae.height)}for(let ae=0,Q=$e.length;ae<Q;ae++)xe=$e[ae],U?pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ve,Ve,xe):t.texImage2D(i.TEXTURE_2D,ae,De,ve,Ve,xe);S.generateMipmaps=!1}else if(U){if(fe){let ae=mt(ce);t.texStorage2D(i.TEXTURE_2D,be,De,ae.width,ae.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ve,ce)}else t.texImage2D(i.TEXTURE_2D,0,De,ve,Ve,ce);m(S)&&p(Z),Ue.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ee(C,S,V){if(S.image.length!==6)return;let Z=Le(C,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let Y=n.get(ne);if(ne.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);let Ue=nt.getPrimaries(nt.workingColorSpace),de=S.colorSpace===si?null:nt.getPrimaries(S.colorSpace),Re=S.colorSpace===si||Ue===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!Ie&&!ce?ve[Q]=_(S.image[Q],!0,r.maxCubemapSize):ve[Q]=ce?S.image[Q].image:S.image[Q],ve[Q]=wt(S,ve[Q]);let Ve=ve[0],De=s.convert(S.format,S.colorSpace),xe=s.convert(S.type),$e=A(S.internalFormat,De,xe,S.colorSpace),U=S.isVideoTexture!==!0,fe=Y.__version===void 0||Z===!0,pe=ne.dataReady,be=w(S,Ve);Me(i.TEXTURE_CUBE_MAP,S);let ae;if(Ie){U&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,$e,Ve.width,Ve.height);for(let Q=0;Q<6;Q++){ae=ve[Q].mipmaps;for(let Te=0;Te<ae.length;Te++){let Ye=ae[Te];S.format!==_n?De!==null?U?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,Ye.width,Ye.height,De,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,$e,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,Ye.width,Ye.height,De,xe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,$e,Ye.width,Ye.height,0,De,xe,Ye.data)}}}else{if(ae=S.mipmaps,U&&fe){ae.length>0&&be++;let Q=mt(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ce){U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,De,xe,ve[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,ve[Q].width,ve[Q].height,0,De,xe,ve[Q].data);for(let Te=0;Te<ae.length;Te++){let gt=ae[Te].image[Q].image;U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,gt.width,gt.height,De,xe,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,$e,gt.width,gt.height,0,De,xe,gt.data)}}else{U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,xe,ve[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,De,xe,ve[Q]);for(let Te=0;Te<ae.length;Te++){let Ye=ae[Te];U?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,De,xe,Ye.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,$e,De,xe,Ye.image[Q])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=ne.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function z(C,S,V,Z,ne,Y){let Ue=s.convert(V.format,V.colorSpace),de=s.convert(V.type),Re=A(V.internalFormat,Ue,de,V.colorSpace),Ie=n.get(S),ce=n.get(V);if(ce.__renderTarget=S,!Ie.__hasExternalTextures){let ve=Math.max(1,S.width>>Y),Ve=Math.max(1,S.height>>Y);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,Re,ve,Ve,S.depth,0,Ue,de,null):t.texImage2D(ne,Y,Re,ve,Ve,0,Ue,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ge(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ne,ce.__webglTexture,0,et(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ne,ce.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(C,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Z=S.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,Y=v(S.stencilBuffer,ne),Ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=et(S);ge(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Y,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,C)}else{let Z=S.textures;for(let ne=0;ne<Z.length;ne++){let Y=Z[ne],Ue=s.convert(Y.format,Y.colorSpace),de=s.convert(Y.type),Re=A(Y.internalFormat,Ue,de,Y.colorSpace),Ie=et(S);V&&ge(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Re,S.width,S.height):ge(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Re,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let ne=Z.__webglTexture,Y=et(S);if(S.depthTexture.format===xr)ge(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Tr)ge(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function he(C){let S=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=Z}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?ie(S.__webglFramebuffer[0],C):ie(S.__webglFramebuffer,C)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),te(S.__webglDepthbuffer[Z],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Y)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),te(S.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(C,S,V){let Z=n.get(C);S!==void 0&&z(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&he(C)}function R(C){let S=C.texture,V=n.get(C),Z=n.get(S);C.addEventListener("dispose",E);let ne=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Ue=ne.length>1;if(Ue||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,a.memory.textures++),Y){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let Re=0;Re<S.mipmaps.length;Re++)V.__webglFramebuffer[de][Re]=i.createFramebuffer()}else V.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)V.__webglFramebuffer[de]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let de=0,Re=ne.length;de<Re;de++){let Ie=n.get(ne[de]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let Re=ne[de];V.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let Ie=s.convert(Re.format,Re.colorSpace),ce=s.convert(Re.type),ve=A(Re.internalFormat,Ie,ce,Re.colorSpace,C.isXRRenderTarget===!0),Ve=et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,V.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),te(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Me(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)z(V.__webglFramebuffer[de][Re],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else z(V.__webglFramebuffer[de],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let de=0,Re=ne.length;de<Re;de++){let Ie=ne[de],ce=n.get(Ie),ve=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ce.__webglTexture),Me(ve,Ie),z(V.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+de,ve,0),m(Ie)&&p(ve)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),Me(de,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)z(V.__webglFramebuffer[Re],C,S,i.COLOR_ATTACHMENT0,de,Re);else z(V.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,de,0);m(S)&&p(de),t.unbindTexture()}C.depthBuffer&&he(C)}function Xe(C){let S=C.textures;for(let V=0,Z=S.length;V<Z;V++){let ne=S[V];if(m(ne)){let Y=x(C),Ue=n.get(ne).__webglTexture;t.bindTexture(Y,Ue),p(Y),t.unbindTexture()}}}let Pe=[],oe=[];function ue(C){if(C.samples>0){if(ge(C)===!1){let S=C.textures,V=C.width,Z=C.height,ne=i.COLOR_BUFFER_BIT,Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(C),de=S.length>1;if(de)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let ce=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,ne,i.NEAREST),f===!0&&(Pe.length=0,oe.length=0,Pe.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pe.push(Y),oe.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let ce=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&f){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(C){return Math.min(r.maxSamples,C.samples)}function ge(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ke(C){let S=a.render.frame;c.get(C)!==S&&(c.set(C,S),C.update())}function wt(C,S){let V=C.colorSpace,Z=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Oi&&V!==si&&(nt.getTransfer(V)===ft?(Z!==_n||ne!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=Ge,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ge}function ux(i,e){function t(n,r=si){let s,a=nt.getTransfer(r);if(n===zn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sc)return i.BYTE;if(n===ac)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===cc)return i.ALPHA;if(n===fc)return i.RGB;if(n===_n)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===dc)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===ms||n===gs||n===xs||n===_s)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_s)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===no||n===io||n===ro)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===to)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ao||n===oo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===so||n===ao)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===oo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lo||n===co||n===fo||n===uo||n===ho||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===Ao||n===wo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===bo)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===Eo||n===Co||n===Ro)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===To)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new as(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:dx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends ti{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",f=1,l=null,c=null,u=null,d=null,h=null,g=null,_=typeof XRWebGLBinding<"u",m=new Lc,p={},x=t.getContextAttributes(),A=null,v=null,w=[],y=[],E=new Oe,P=null,b=new Ht;b.viewport=new Ct;let M=new Ht;M.viewport=new Ct;let I=[b,M],D=new Oa,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=w[J];return ee===void 0&&(ee=new Sr,w[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=w[J];return ee===void 0&&(ee=new Sr,w[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=w[J];return ee===void 0&&(ee=new Sr,w[J]=ee),ee.getHandSpace()};function G(J){let ee=y.indexOf(J.inputSource);if(ee===-1)return;let z=w[ee];z!==void 0&&(z.update(J.inputSource,J.frame,l||a),z.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",K);for(let J=0;J<w.length;J++){let ee=y[J];ee!==null&&(y[J]=null,w[J].disconnect(ee))}O=null,H=null,m.reset();for(let J in p)delete p[J];e.setRenderTarget(A),h=null,d=null,u=null,r=null,v=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",L),r.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,te=null,ie=null;x.depth&&(ie=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=x.stencil?Tr:xr,te=x.stencil?wr:wi);let he={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Un(d.textureWidth,d.textureHeight,{format:_n,type:zn,depthTexture:new ss(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Un(h.framebufferWidth,h.framebufferHeight,{format:_n,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(f),l=null,a=await r.requestReferenceSpace(o),We.setContext(r),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(J){for(let ee=0;ee<J.removed.length;ee++){let z=J.removed[ee],te=y.indexOf(z);te>=0&&(y[te]=null,w[te].disconnect(z))}for(let ee=0;ee<J.added.length;ee++){let z=J.added[ee],te=y.indexOf(z);if(te===-1){for(let he=0;he<w.length;he++)if(he>=y.length){y.push(z),te=he;break}else if(y[he]===null){y[he]=z,te=he;break}if(te===-1)break}let ie=w[te];ie&&ie.connect(z)}}let k=new F,re=new F;function $(J,ee,z){k.setFromMatrixPosition(ee.matrixWorld),re.setFromMatrixPosition(z.matrixWorld);let te=k.distanceTo(re),ie=ee.projectionMatrix.elements,he=z.projectionMatrix.elements,Ge=ie[14]/(ie[10]-1),R=ie[14]/(ie[10]+1),Xe=(ie[9]+1)/ie[5],Pe=(ie[9]-1)/ie[5],oe=(ie[8]-1)/ie[0],ue=(he[8]+1)/he[0],et=Ge*oe,ge=Ge*ue,ke=te/(-oe+ue),wt=ke*-oe;if(ee.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(wt),J.translateZ(ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ie[10]===-1)J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let mt=Ge+ke,C=R+ke,S=et-wt,V=ge+(te-wt),Z=Xe*R/C*mt,ne=Pe*R/C*mt;J.projectionMatrix.makePerspective(S,V,Z,ne,mt,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function se(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ee=J.near,z=J.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(z=m.depthFar)),D.near=M.near=b.near=ee,D.far=M.far=b.far=z,(O!==D.near||H!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=J.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let te=J.parent,ie=D.cameras;se(D,te);for(let he=0;he<ie.length;he++)se(ie[he],te);ie.length===2?$(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),Me(J,D,te)};function Me(J,ee,z){z===null?J.matrix.copy(ee.matrixWorld):(J.matrix.copy(z.matrixWorld),J.matrix.invert(),J.matrix.multiply(ee.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ha*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return f},this.setFoveation=function(J){f=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let Le=null;function Ke(J,ee){if(c=ee.getViewerPose(l||a),g=ee,c!==null){let z=c.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let te=!1;z.length!==D.cameras.length&&(D.cameras.length=0,te=!0);for(let R=0;R<z.length;R++){let Xe=z[R],Pe=null;if(h!==null)Pe=h.getViewport(Xe);else{let ue=u.getViewSubImage(d,Xe);Pe=ue.viewport,R===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let oe=I[R];oe===void 0&&(oe=new Ht,oe.layers.enable(R),oe.viewport=new Ct,I[R]=oe),oe.matrix.fromArray(Xe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Xe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),R===0&&(D.matrix.copy(oe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),te===!0&&D.cameras.push(oe)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let R=u.getDepthInformation(z[0]);R&&R.isValid&&R.texture&&m.init(R,r.renderState)}if(ie&&ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<z.length;R++){let Xe=z[R].camera;if(Xe){let Pe=p[Xe];Pe||(Pe=new as,p[Xe]=Pe);let oe=u.getCameraImage(Xe);Pe.sourceTexture=oe}}}}for(let z=0;z<w.length;z++){let te=y[z],ie=w[z];te!==null&&ie!==void 0&&ie.update(te,ee,l||a)}Le&&Le(J,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let We=new hd;We.setAnimationLoop(Ke),this.setAnimationLoop=function(J){Le=J},this.dispose=function(){}}},$i=new Fn,px=new yt;function mx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,A,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?f(m,p,x,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),A=x.envMap,v=x.envMapRotation;A&&(m.envMap.value=A,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler($i)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function f(m,p,x,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function gx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(x,A){let v=A.program;n.uniformBlockBinding(x,v)}function l(x,A){let v=r[x.id];v===void 0&&(g(x),v=c(x),r[x.id]=v,x.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(x,w);let y=e.render.frame;s[x.id]!==y&&(d(x),s[x.id]=y)}function c(x){let A=u();x.__bindingPointIndex=A;let v=i.createBuffer(),w=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let A=r[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let y=0,E=v.length;y<E;y++){let P=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,M=P.length;b<M;b++){let I=P[b];if(h(I,y,b,w)===!0){let D=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],H=0;for(let G=0;G<O.length;G++){let L=O[G],K=_(L);typeof L=="number"||typeof L=="boolean"?(I.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,D+H,I.__data)):L.isMatrix3?(I.__data[0]=L.elements[0],I.__data[1]=L.elements[1],I.__data[2]=L.elements[2],I.__data[3]=0,I.__data[4]=L.elements[3],I.__data[5]=L.elements[4],I.__data[6]=L.elements[5],I.__data[7]=0,I.__data[8]=L.elements[6],I.__data[9]=L.elements[7],I.__data[10]=L.elements[8],I.__data[11]=0):(L.toArray(I.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,A,v,w){let y=x.value,E=A+"_"+v;if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:w[E]=y.clone(),!0;{let P=w[E];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return w[E]=y,!0}else if(P.equals(y)===!1)return P.copy(y),!0}return!1}function g(x){let A=x.uniforms,v=0,w=16;for(let E=0,P=A.length;E<P;E++){let b=Array.isArray(A[E])?A[E]:[A[E]];for(let M=0,I=b.length;M<I;M++){let D=b[M],O=Array.isArray(D.value)?D.value:[D.value];for(let H=0,G=O.length;H<G;H++){let L=O[H],K=_(L),k=v%w,re=k%K.boundary,$=k+re;v+=re,$!==0&&w-$<K.storage&&(v+=w-$),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=K.storage}}}let y=v%w;return y>0&&(v+=w-y),x.__size=v,x.__cache={},this}function _(x){let A={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(A.boundary=4,A.storage=4):x.isVector2?(A.boundary=8,A.storage=8):x.isVector3||x.isColor?(A.boundary=16,A.storage=12):x.isVector4?(A.boundary=16,A.storage=16):x.isMatrix3?(A.boundary=48,A.storage=48):x.isMatrix4?(A.boundary=64,A.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),A}function m(x){let A=x.target;A.removeEventListener("dispose",m);let v=a.indexOf(A.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function p(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:f,update:l,dispose:p}}var Uo=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,x=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=on;let y=0,E=0,P=null,b=-1,M=null,I=new Ct,D=new Ct,O=null,H=new at(0),G=0,L=t.width,K=t.height,k=1,re=null,$=null,se=new Ct(0,0,L,K),Me=new Ct(0,0,L,K),Le=!1,Ke=new Vi,We=!1,J=!1,ee=new yt,z=new F,te=new Ct,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ge(){return P===null?k:1}let R=n;function Xe(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ae,!1),R===null){let N="webgl2";if(R=Xe(N,T),R===null)throw Xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Pe,oe,ue,et,ge,ke,wt,mt,C,S,V,Z,ne,Y,Ue,de,Re,Ie,ce,ve,Ve,De,xe,$e;function U(){Pe=new U0(R),Pe.init(),De=new ux(R,Pe),oe=new E0(R,Pe,e,De),ue=new cx(R,Pe),oe.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),et=new B0(R),ge=new Zg,ke=new fx(R,Pe,ue,ge,oe,De,et),wt=new R0(v),mt=new L0(v),C=new Gh(R),xe=new w0(R,C),S=new F0(R,C,et,xe),V=new z0(R,S,C,et),ce=new O0(R,oe,ke),de=new C0(ge),Z=new Jg(v,wt,mt,Pe,oe,xe,de),ne=new mx(v,ge),Y=new Kg,Ue=new rx(Pe),Ie=new A0(v,wt,mt,ue,V,h,f),Re=new ox(v,V,oe),$e=new gx(R,et,oe,ue),ve=new T0(R,Pe,et),Ve=new N0(R,Pe,et),et.programs=Z.programs,v.capabilities=oe,v.extensions=Pe,v.properties=ge,v.renderLists=Y,v.shadowMap=Re,v.state=ue,v.info=et}U();let fe=new Uc(v,R);this.xr=fe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(L,K,!1))},this.getSize=function(T){return T.set(L,K)},this.setSize=function(T,N,W=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=T,K=N,t.width=Math.floor(T*k),t.height=Math.floor(N*k),W===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(L*k,K*k).floor()},this.setDrawingBufferSize=function(T,N,W){L=T,K=N,k=W,t.width=Math.floor(T*W),t.height=Math.floor(N*W),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(se)},this.setViewport=function(T,N,W,X){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,N,W,X),ue.viewport(I.copy(se).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(Me)},this.setScissor=function(T,N,W,X){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,N,W,X),ue.scissor(D.copy(Me).multiplyScalar(k).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){ue.setScissorTest(Le=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let X=0;if(T){let B=!1;if(P!==null){let le=P.texture.format;B=le===eo||le===Qa||le===Ka}if(B){let le=P.texture.type,_e=le===zn||le===wi||le===br||le===wr||le===Za||le===ja,we=Ie.getClearColor(),Se=Ie.getClearAlpha(),ze=we.r,He=we.g,Ne=we.b;_e?(g[0]=ze,g[1]=He,g[2]=Ne,g[3]=Se,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=ze,_[1]=He,_[2]=Ne,_[3]=Se,R.clearBufferiv(R.COLOR,0,_))}else X|=R.COLOR_BUFFER_BIT}N&&(X|=R.DEPTH_BUFFER_BIT),W&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ie.dispose(),Y.dispose(),Ue.dispose(),ge.dispose(),wt.dispose(),mt.dispose(),V.dispose(),xe.dispose(),$e.dispose(),Z.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Dn),fe.removeEventListener("sessionend",Sf),Ci.stop()};function pe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=et.autoReset,N=Re.enabled,W=Re.autoUpdate,X=Re.needsUpdate,B=Re.type;U(),et.autoReset=T,Re.enabled=N,Re.autoUpdate=W,Re.needsUpdate=X,Re.type=B}function ae(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let N=T.target;N.removeEventListener("dispose",Q),Te(N)}function Te(T){Ye(T),ge.remove(T)}function Ye(T){let N=ge.get(T).programs;N!==void 0&&(N.forEach(function(W){Z.releaseProgram(W)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,X,B,le){N===null&&(N=ie);let _e=B.isMesh&&B.matrixWorld.determinant()<0,we=Gd(T,N,W,X,B);ue.setMaterial(X,_e);let Se=W.index,ze=1;if(X.wireframe===!0){if(Se=S.getWireframeAttribute(W),Se===void 0)return;ze=2}let He=W.drawRange,Ne=W.attributes.position,Qe=He.start*ze,ut=(He.start+He.count)*ze;le!==null&&(Qe=Math.max(Qe,le.start*ze),ut=Math.min(ut,(le.start+le.count)*ze)),Se!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,Se.count)):Ne!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Ne.count));let Tt=ut-Qe;if(Tt<0||Tt===1/0)return;xe.setup(B,X,we,W,Se);let _t,ht=ve;if(Se!==null&&(_t=C.get(Se),ht=Ve,ht.setIndex(_t)),B.isMesh)X.wireframe===!0?(ue.setLineWidth(X.wireframeLinewidth*Ge()),ht.setMode(R.LINES)):ht.setMode(R.TRIANGLES);else if(B.isLine){let Be=X.linewidth;Be===void 0&&(Be=1),ue.setLineWidth(Be*Ge()),B.isLineSegments?ht.setMode(R.LINES):B.isLineLoop?ht.setMode(R.LINE_LOOP):ht.setMode(R.LINE_STRIP)}else B.isPoints?ht.setMode(R.POINTS):B.isSprite&&ht.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Be=B._multiDrawStarts,Mt=B._multiDrawCounts,st=B._multiDrawCount,nn=Se?C.get(Se).bytesPerElement:1,ir=ge.get(X).currentProgram.getUniforms();for(let rn=0;rn<st;rn++)ir.setValue(R,"_gl_DrawID",rn),ht.render(Be[rn]/nn,Mt[rn])}else if(B.isInstancedMesh)ht.renderInstances(Qe,Tt,B.count);else if(W.isInstancedBufferGeometry){let Be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Mt=Math.min(W.instanceCount,Be);ht.renderInstances(Qe,Tt,Mt)}else ht.render(Qe,Tt)};function gt(T,N,W){T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,Os(T,N,W),T.side=ei,T.needsUpdate=!0,Os(T,N,W),T.side=xn):Os(T,N,W)}this.compile=function(T,N,W=null){W===null&&(W=T),p=Ue.get(W),p.init(N),A.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==W&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let le=B.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let we=le[_e];gt(we,W,B),X.add(we)}else gt(le,W,B),X.add(le)}),p=A.pop(),X},this.compileAsync=function(T,N,W=null){let X=this.compile(T,N,W);return new Promise(B=>{function le(){if(X.forEach(function(_e){ge.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){B(T);return}setTimeout(le,10)}Pe.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let lt=null;function Yn(T){lt&&lt(T)}function Dn(){Ci.stop()}function Sf(){Ci.start()}let Ci=new hd;Ci.setAnimationLoop(Yn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){lt=T,fe.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},fe.addEventListener("sessionstart",Dn),fe.addEventListener("sessionend",Sf),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(N),N=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,P),p=Ue.get(T,A.length),p.init(N),A.push(p),ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ke.setFromProjectionMatrix(ee,Tn,N.reversedDepth),J=this.localClippingEnabled,We=de.init(this.clippingPlanes,J),m=Y.get(T,x.length),m.init(),x.push(m),fe.enabled===!0&&fe.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&pl(le,N,-1/0,v.sortObjects)}pl(T,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(re,$),he=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,he&&Ie.addToRenderList(m,T),this.info.render.frame++,We===!0&&de.beginShadows();let W=p.state.shadowsArray;Re.render(W,T,N),We===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){let le=N.cameras;if(B.length>0)for(let _e=0,we=le.length;_e<we;_e++){let Se=le[_e];Af(X,B,T,Se)}he&&Ie.render(T);for(let _e=0,we=le.length;_e<we;_e++){let Se=le[_e];bf(m,T,Se,Se.viewport)}}else B.length>0&&Af(X,B,T,N),he&&Ie.render(T),bf(m,T,N);P!==null&&E===0&&(ke.updateMultisampleRenderTarget(P),ke.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,N),xe.resetDefaultState(),b=-1,M=null,A.pop(),A.length>0?(p=A[A.length-1],We===!0&&de.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function pl(T,N,W,X){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ke.intersectsSprite(T)){X&&te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let _e=V.update(T),we=T.material;we.visible&&m.push(T,_e,we,W,te.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ke.intersectsObject(T))){let _e=V.update(T),we=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),te.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),te.copy(_e.boundingSphere.center)),te.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(we)){let Se=_e.groups;for(let ze=0,He=Se.length;ze<He;ze++){let Ne=Se[ze],Qe=we[Ne.materialIndex];Qe&&Qe.visible&&m.push(T,_e,Qe,W,te.z,Ne)}}else we.visible&&m.push(T,_e,we,W,te.z,null)}}let le=T.children;for(let _e=0,we=le.length;_e<we;_e++)pl(le[_e],N,W,X)}function bf(T,N,W,X){let B=T.opaque,le=T.transmissive,_e=T.transparent;p.setupLightsView(W),We===!0&&de.setGlobalState(v.clippingPlanes,W),X&&ue.viewport(I.copy(X)),B.length>0&&Bs(B,N,W),le.length>0&&Bs(le,N,W),_e.length>0&&Bs(_e,N,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Af(T,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Un(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Ar:zn,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let le=p.state.transmissionRenderTarget[X.id],_e=X.viewport||I;le.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);let we=v.getRenderTarget(),Se=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(H),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),he&&Ie.render(W);let He=v.toneMapping;v.toneMapping=ri;let Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),We===!0&&de.setGlobalState(v.clippingPlanes,X),Bs(T,W,X),ke.updateMultisampleRenderTarget(le),ke.updateRenderTargetMipmap(le),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,Tt=N.length;ut<Tt;ut++){let _t=N[ut],ht=_t.object,Be=_t.geometry,Mt=_t.material,st=_t.group;if(Mt.side===xn&&ht.layers.test(X.layers)){let nn=Mt.side;Mt.side=Zt,Mt.needsUpdate=!0,wf(ht,W,X,Be,Mt,st),Mt.side=nn,Mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(ke.updateMultisampleRenderTarget(le),ke.updateRenderTargetMipmap(le))}v.setRenderTarget(we,Se,ze),v.setClearColor(H,G),Ne!==void 0&&(X.viewport=Ne),v.toneMapping=He}function Bs(T,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let B=0,le=T.length;B<le;B++){let _e=T[B],we=_e.object,Se=_e.geometry,ze=_e.group,He=_e.material;He.allowOverride===!0&&X!==null&&(He=X),we.layers.test(W.layers)&&wf(we,N,W,Se,He,ze)}}function wf(T,N,W,X,B,le){T.onBeforeRender(v,N,W,X,B,le),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,N,W,X,T,le),B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=Zt,B.needsUpdate=!0,v.renderBufferDirect(W,N,X,B,T,le),B.side=ei,B.needsUpdate=!0,v.renderBufferDirect(W,N,X,B,T,le),B.side=xn):v.renderBufferDirect(W,N,X,B,T,le),T.onAfterRender(v,N,W,X,B,le)}function Os(T,N,W){N.isScene!==!0&&(N=ie);let X=ge.get(T),B=p.state.lights,le=p.state.shadowsArray,_e=B.state.version,we=Z.getParameters(T,B.state,le,N,W),Se=Z.getProgramCacheKey(we),ze=X.programs;X.environment=T.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(T.isMeshStandardMaterial?mt:wt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",Q),ze=new Map,X.programs=ze);let He=ze.get(Se);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===_e)return Ef(T,we),He}else we.uniforms=Z.getUniforms(T),T.onBeforeCompile(we,v),He=Z.acquireProgram(we,Se),ze.set(Se,He),X.uniforms=we.uniforms;let Ne=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=de.uniform),Ef(T,we),X.needsLights=Xd(T),X.lightsStateVersion=_e,X.needsLights&&(Ne.ambientLightColor.value=B.state.ambient,Ne.lightProbe.value=B.state.probe,Ne.directionalLights.value=B.state.directional,Ne.directionalLightShadows.value=B.state.directionalShadow,Ne.spotLights.value=B.state.spot,Ne.spotLightShadows.value=B.state.spotShadow,Ne.rectAreaLights.value=B.state.rectArea,Ne.ltc_1.value=B.state.rectAreaLTC1,Ne.ltc_2.value=B.state.rectAreaLTC2,Ne.pointLights.value=B.state.point,Ne.pointLightShadows.value=B.state.pointShadow,Ne.hemisphereLights.value=B.state.hemi,Ne.directionalShadowMap.value=B.state.directionalShadowMap,Ne.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ne.spotShadowMap.value=B.state.spotShadowMap,Ne.spotLightMatrix.value=B.state.spotLightMatrix,Ne.spotLightMap.value=B.state.spotLightMap,Ne.pointShadowMap.value=B.state.pointShadowMap,Ne.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function Tf(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Ef(T,N){let W=ge.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Gd(T,N,W,X,B){N.isScene!==!0&&(N=ie),ke.resetTextureUnits();let le=N.fog,_e=X.isMeshStandardMaterial?N.environment:null,we=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Oi,Se=(X.isMeshStandardMaterial?mt:wt).get(X.envMap||_e),ze=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ne=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ut=!!W.morphAttributes.color,Tt=ri;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=_t!==void 0?_t.length:0,Be=ge.get(X),Mt=p.state.lights;if(We===!0&&(J===!0||T!==M)){let qt=T===M&&X.id===b;de.setState(X,T,qt)}let st=!1;X.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Mt.state.version||Be.outputColorSpace!==we||B.isBatchedMesh&&Be.batching===!1||!B.isBatchedMesh&&Be.batching===!0||B.isBatchedMesh&&Be.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Be.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Be.instancing===!1||!B.isInstancedMesh&&Be.instancing===!0||B.isSkinnedMesh&&Be.skinning===!1||!B.isSkinnedMesh&&Be.skinning===!0||B.isInstancedMesh&&Be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Be.instancingMorph===!1&&B.morphTexture!==null||Be.envMap!==Se||X.fog===!0&&Be.fog!==le||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==He||Be.morphTargets!==Ne||Be.morphNormals!==Qe||Be.morphColors!==ut||Be.toneMapping!==Tt||Be.morphTargetsCount!==ht)&&(st=!0):(st=!0,Be.__version=X.version);let nn=Be.currentProgram;st===!0&&(nn=Os(X,N,B));let ir=!1,rn=!1,zr=!1,St=nn.getUniforms(),un=Be.uniforms;if(ue.useProgram(nn.program)&&(ir=!0,rn=!0,zr=!0),X.id!==b&&(b=X.id,rn=!0),ir||M!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(R,"projectionMatrix",T.projectionMatrix),St.setValue(R,"viewMatrix",T.matrixWorldInverse);let Kt=St.map.cameraPosition;Kt!==void 0&&Kt.setValue(R,z.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&St.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&St.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,rn=!0,zr=!0)}if(B.isSkinnedMesh){St.setOptional(R,B,"bindMatrix"),St.setOptional(R,B,"bindMatrixInverse");let qt=B.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),St.setValue(R,"boneTexture",qt.boneTexture,ke))}B.isBatchedMesh&&(St.setOptional(R,B,"batchingTexture"),St.setValue(R,"batchingTexture",B._matricesTexture,ke),St.setOptional(R,B,"batchingIdTexture"),St.setValue(R,"batchingIdTexture",B._indirectTexture,ke),St.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&St.setValue(R,"batchingColorTexture",B._colorsTexture,ke));let dn=W.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ce.update(B,W,nn),(rn||Be.receiveShadow!==B.receiveShadow)&&(Be.receiveShadow=B.receiveShadow,St.setValue(R,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=Se,un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),rn&&(St.setValue(R,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&Wd(un,zr),le&&X.fog===!0&&ne.refreshFogUniforms(un,le),ne.refreshMaterialUniforms(un,X,k,K,p.state.transmissionRenderTarget[T.id]),Rr.upload(R,Tf(Be),un,ke)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Rr.upload(R,Tf(Be),un,ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&St.setValue(R,"center",B.center),St.setValue(R,"modelViewMatrix",B.modelViewMatrix),St.setValue(R,"normalMatrix",B.normalMatrix),St.setValue(R,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let qt=X.uniformsGroups;for(let Kt=0,ml=qt.length;Kt<ml;Kt++){let Ri=qt[Kt];$e.update(Ri,nn),$e.bind(Ri,nn)}}return nn}function Wd(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,N,W){let X=ge.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ge.get(T.texture).__webglTexture=N,ge.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=ge.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let qd=R.createFramebuffer();this.setRenderTarget=function(T,N=0,W=0){P=T,y=N,E=W;let X=!0,B=null,le=!1,_e=!1;if(T){let Se=ge.get(T);if(Se.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(Se.__hasExternalTextures)ke.rebindTextures(T,ge.get(T.texture).__webglTexture,ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ne=T.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&ge.has(Ne)&&(T.width!==Ne.image.width||T.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(_e=!0);let He=ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[N])?B=He[N][W]:B=He[N],le=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?B=ge.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[W]:B=He,I.copy(T.viewport),D.copy(T.scissor),O=T.scissorTest}else I.copy(se).multiplyScalar(k).floor(),D.copy(Me).multiplyScalar(k).floor(),O=Le;if(W!==0&&(B=qd),ue.bindFramebuffer(R.FRAMEBUFFER,B)&&X&&ue.drawBuffers(T,B),ue.viewport(I),ue.scissor(D),ue.setScissorTest(O),le){let Se=ge.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,W)}else if(_e){let Se=N;for(let ze=0;ze<T.textures.length;ze++){let He=ge.get(T.textures[ze]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ze,He.__webglTexture,W,Se)}}else if(T!==null&&W!==0){let Se=ge.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Se.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(T,N,W,X,B,le,_e,we=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){ue.bindFramebuffer(R.FRAMEBUFFER,Se);try{let ze=T.textures[we],He=ze.format,Ne=ze.type;if(!oe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-X&&W>=0&&W<=T.height-B&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we),R.readPixels(N,W,X,B,De.convert(He),De.convert(Ne),le))}finally{let ze=P!==null?ge.get(P).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,X,B,le,_e,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se)if(N>=0&&N<=T.width-X&&W>=0&&W<=T.height-B){ue.bindFramebuffer(R.FRAMEBUFFER,Se);let ze=T.textures[we],He=ze.format,Ne=ze.type;if(!oe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.bufferData(R.PIXEL_PACK_BUFFER,le.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+we),R.readPixels(N,W,X,B,De.convert(He),De.convert(Ne),0);let ut=P!==null?ge.get(P).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,ut);let Tt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ku(R,Tt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,le),R.deleteBuffer(Qe),R.deleteSync(Tt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let X=Math.pow(2,-W),B=Math.floor(T.image.width*X),le=Math.floor(T.image.height*X),_e=N!==null?N.x:0,we=N!==null?N.y:0;ke.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,_e,we,B,le),ue.unbindTexture()};let Yd=R.createFramebuffer(),$d=R.createFramebuffer();this.copyTextureToTexture=function(T,N,W=null,X=null,B=0,le=null){le===null&&(B!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=B,B=0):le=0);let _e,we,Se,ze,He,Ne,Qe,ut,Tt,_t=T.isCompressedTexture?T.mipmaps[le]:T.image;if(W!==null)_e=W.max.x-W.min.x,we=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,He=W.min.y,Ne=W.isBox3?W.min.z:0;else{let dn=Math.pow(2,-B);_e=Math.floor(_t.width*dn),we=Math.floor(_t.height*dn),T.isDataArrayTexture?Se=_t.depth:T.isData3DTexture?Se=Math.floor(_t.depth*dn):Se=1,ze=0,He=0,Ne=0}X!==null?(Qe=X.x,ut=X.y,Tt=X.z):(Qe=0,ut=0,Tt=0);let ht=De.convert(N.format),Be=De.convert(N.type),Mt;N.isData3DTexture?(ke.setTexture3D(N,0),Mt=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ke.setTexture2DArray(N,0),Mt=R.TEXTURE_2D_ARRAY):(ke.setTexture2D(N,0),Mt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let st=R.getParameter(R.UNPACK_ROW_LENGTH),nn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ir=R.getParameter(R.UNPACK_SKIP_PIXELS),rn=R.getParameter(R.UNPACK_SKIP_ROWS),zr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,_t.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_t.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ze),R.pixelStorei(R.UNPACK_SKIP_ROWS,He),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ne);let St=T.isDataArrayTexture||T.isData3DTexture,un=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let dn=ge.get(T),qt=ge.get(N),Kt=ge.get(dn.__renderTarget),ml=ge.get(qt.__renderTarget);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Kt.__webglFramebuffer),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let Ri=0;Ri<Se;Ri++)St&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(T).__webglTexture,B,Ne+Ri),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(N).__webglTexture,le,Tt+Ri)),R.blitFramebuffer(ze,He,_e,we,Qe,ut,_e,we,R.DEPTH_BUFFER_BIT,R.NEAREST);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||ge.has(T)){let dn=ge.get(T),qt=ge.get(N);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Yd),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,$d);for(let Kt=0;Kt<Se;Kt++)St?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dn.__webglTexture,B,Ne+Kt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dn.__webglTexture,B),un?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,qt.__webglTexture,le,Tt+Kt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,qt.__webglTexture,le),B!==0?R.blitFramebuffer(ze,He,_e,we,Qe,ut,_e,we,R.COLOR_BUFFER_BIT,R.NEAREST):un?R.copyTexSubImage3D(Mt,le,Qe,ut,Tt+Kt,ze,He,_e,we):R.copyTexSubImage2D(Mt,le,Qe,ut,ze,He,_e,we);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else un?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Mt,le,Qe,ut,Tt,_e,we,Se,ht,Be,_t.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Mt,le,Qe,ut,Tt,_e,we,Se,ht,_t.data):R.texSubImage3D(Mt,le,Qe,ut,Tt,_e,we,Se,ht,Be,_t):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,le,Qe,ut,_e,we,ht,Be,_t.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,le,Qe,ut,_t.width,_t.height,ht,_t.data):R.texSubImage2D(R.TEXTURE_2D,le,Qe,ut,_e,we,ht,Be,_t);R.pixelStorei(R.UNPACK_ROW_LENGTH,st),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ir),R.pixelStorei(R.UNPACK_SKIP_ROWS,rn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,zr),le===0&&N.generateMipmaps&&R.generateMipmap(Mt),ue.unbindTexture()},this.initRenderTarget=function(T){ge.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){y=0,E=0,P=null,ue.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Ms=new F;function vn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),f=Math.PI/4;Ms.copy(e),Ms[n]=0,Ms.normalize();let l=.5*a/(a+o),c=1-Ms.angleTo(i)/f;return Math.sign(Ms[t])===1?c*l:o/(a+o)+l+l*(1-c)}var No=class i extends Nn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let f=new F,l=new F,c=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,_=new F,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(f.fromArray(u,p),l.copy(f),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=c.x*Math.sign(f.x)+l.x*s,u[p+1]=c.y*Math.sign(f.y)+l.y*s,u[p+2]=c.z*Math.sign(f.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),h[x+0]=vn(_,l,"z","y",s,n),h[x+1]=1-vn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),h[x+0]=1-vn(_,l,"z","y",s,n),h[x+1]=1-vn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),h[x+0]=1-vn(_,l,"x","z",s,e),h[x+1]=vn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),h[x+0]=1-vn(_,l,"x","z",s,e),h[x+1]=1-vn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),h[x+0]=1-vn(_,l,"x","y",s,e),h[x+1]=1-vn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),h[x+0]=vn(_,l,"x","y",s,e),h[x+1]=1-vn(_,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function vd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,f=new Jt,l=0;for(let c=0;c<i.length;++c){let u=i[c],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;f.addGroup(l,h,c),l+=h}}if(t){let c=0,u=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+c);c+=i[d].attributes.position.count}f.setIndex(u)}for(let c in s){let u=_d(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;f.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[c]=[];for(let d=0;d<u;++d){let h=[];for(let _=0;_<a[c].length;++_)h.push(a[c][_][d]);let g=_d(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;f.morphAttributes[c].push(g)}}return f}function _d(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let a=new e(s),o=new $t(a,t,n),f=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=f/t;for(let d=0,h=c.count;d<h;d++)for(let g=0;g<t;g++){let _=c.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(c.array,f);f+=c.count*t}return r!==void 0&&(o.gpuType=r),o}var bt=(...i)=>new F(...i),Ae=Math.PI,Ce=(i,e,t)=>i+(e-i)*t,it=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Ot=!1,Nc={};function ye(i,e="trim"){let t=i+e;if(!Nc[t]){let n=new ki({vertexColors:!0,side:2});n.userData={hex:i,finish:e},Nc[t]=n}return Nc[t]}var Rn=ye("#8998ac","paint"),Bo=ye("#10203a","glass"),tt=ye("#12171e","lacquer"),xx=ye("#16181e","rubber"),Xt=ye("#ced8e1","metal"),pt=ye("#475163","metal"),ot=ye("#151821"),Ss=ye("#e6ffff","lamp"),Bc=ye("#ff2643","lamp"),jt=ye("#060916"),Ki=ye("#bd6839"),As=ye("#69e2ff","lit");function ct(i,e=0,t=0,n=0){let r=new En;return i.add(r),r.position.set(e,t,n),r}function Mn(i,e,t,n=0,r=0,s=0){let a=new tn(e,t);return a.position.set(n,r,s),i.add(a),a}function j(i,e,t,n,r,s,a,o,f=0){return Mn(i,f&&!Ot?new No(s,a,o,2,f):new Nn(s,a,o),e,t,n,r)}function Fe(i,e,t,n,r){Ot&&(t>10&&(t=Math.ceil(t*.48)),n>5&&n!==9&&(n=Math.ceil(n*.47)));let s=new Jt,a=[],o=[];for(let f=0;f<=n;f++)for(let l=0;l<=t;l++){a.push(...r(l/t,f/n));let c=f*(t+1)+l,u=c+t+1;f<n&&l<t&&o.push(c,c+1,u,u,c+1,u+1)}return s.setAttribute("position",new Et(a,3)),s.setIndex(o),s.computeVertexNormals(),Mn(i,s,e)}function Je(i,e,t,n,r,s=6){Ot&&(s=3,n=Math.max(4,Math.ceil(n*.5)));let a=[];for(let o=0;o<=n;o++)a.push(bt(...r(o/n)));return Mn(i,new fs(new Mi(a),n,t,s,!1),e)}function Oo(i,e,t,n,r,s,a,o){let f=Mn(i,new Hi(1,Ot?10:24,Ot?5:12),e,t,n,r);return f.scale.set(s,a,o),f}function Dt(i){let e=new Map;for(let t of i.children.slice()){if(!t.isMesh)continue;t.updateMatrix();let n=t.geometry.clone().applyMatrix4(t.matrix);n.deleteAttribute("uv"),n.index||n.setIndex(Array.from({length:n.attributes.position.count},(r,s)=>s)),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),i.remove(t)}for(let[t,n]of e)Mn(i,vd(n),t)}function Vo(i){return e=>{let t=0;for(;t<i.length-2&&i[t+1][0]<e;)t++;let[n,r]=i[t],[s,a]=i[t+1],[o,f]=i[t-1]||i[t],[l,c]=i[t+2]||i[t+1],u=it((e-n)/(s-n));return Ce(r,a,u*u*(3-2*u))+(s-n)*u*(1-u)*((1-u)*(a-f)/(s-o)-u*(c-r)/(l-n))}}var Dr=Vo([[-2.45,.652],[-2.27,.743],[-1.65,.844],[-1.06,.907],[-.55,.946],[.42,.976],[1.4,1.027],[2.18,1.02],[2.43,.947]]),Md=Vo([[-2.45,.78],[-2.24,.91],[-1.59,.985],[-.95,.952],[.1,.945],[.89,.965],[1.54,.997],[2.1,.978],[2.43,.85]]),Sd=Vo([[-1.125,0],[-.91,.116],[-.49,.342],[-.16,.437],[.34,.469],[.78,.429],[1.2,.307],[1.7,.094],[1.99,0]]),_x=Vo([[0,-.075],[.07,-.02],[.15,-.014],[.31,-.038],[.56,-.021],[.72,.003],[.8,.006],[.9,-.008],[.98,-.061],[1,-.106]]),Oc=[-1.515,1.495];function ko(i){return Math.exp(-(((Math.abs(i)-1.51)/.51)**2))}var Ti=(i,e)=>Md(i)+_x(e)*(1-.45*ko(i))+.013*ko(i),ji=(i,e)=>Ce(.158,Dr(i),e)+.043*ko(i)*Math.pow(e,4);function vx(i){let e=Math.min(...Oc.map(t=>Math.abs(i-t)));return e<.412?.372+Math.sqrt(.412**2-e*e):Math.max(.158,.372-2.8*(e-.412))}function yx(i){return it((vx(i)-.158)/(Dr(i)-.158))}var zo=(i,e)=>[i,Dr(i)+.043*ko(i)*e*e+.026*(1-e*e)+.017*Math.exp(-(((Math.abs(e)-.76)/.12)**2)),e*Ti(i,1)];function zc(i,e,t){let n=Sd(i),r=Ti(i,1),s=e*1.5708;return[i,ji(i,1)+n*(.77*Math.sin(s)+.23*e)+.011*e*e,t*(r-n*(.273*e+.166*(1-Math.cos(s)))-.003*e)]}function bs(i,e){let[t,n,r]=zc(i,1,1);return[i,n+(.015+.018*it(Sd(i)*9))*(1-e*e),e*r]}function Mx(i,e){let t=(l,c,u)=>[l*Math.cos(c),l*Math.sin(c),e*u],n=(l,c,u,d,h,g=Ot?72:128)=>Fe(i,l,g,1,(_,m)=>t(Ce(c,u,m),2*Ae*_,Ce(d,h,m))),r=[[.278,-.121],[.344,-.12],[.36,-.106],[.371,-.08],[.373,.082],[.368,.103],[.356,.119],[.331,.13],[.298,.133],[.282,.129]];Fe(i,xx,144,r.length-1,(l,c)=>{let[u,d]=r[Math.round(c*(r.length-1))];return t(u,2*Ae*l,d)});for(let[l,c]of[[.292,.133],[.298,.133],[.303,.133],[.333,.13],[.338,.128],[.347,.124]])n(ot,l,l+.0017,c+.001,c+.001);for(let l of[-.068,-.022,.022,.068])n(jt,.3735,.3735,l,l+.007);if(!Ot)for(let l=0;l<96;l++){let c=l*Ae/48;Fe(i,jt,3,1,(u,d)=>t(.3733-.018*u**3,c+.052*u+.009*d,.071+.049*u)),Fe(i,ye("#24252a","rubber"),1,1,(u,d)=>t(.338+.009*u,c+.024*u+.008*d,.129-.004*u))}let s=ye("#56575b","metal"),a=ye("#79869a","metal"),o=ye("#1b202c","metal");if(n(tt,.277,.277,-.12,.128),n(pt,.267,.286,.124,.132),n(Xt,.276,.282,.132,.134),n(ot,0,.277,-.017,-.017),n(o,.264,.271,.072,.129),n(a,.267,.271,.127,.13),n(s,.055,.216,.067,.067),n(pt,.216,.216,.034,.067),n(a,.211,.214,.068,.068),n(tt,0,.102,.074,.074),n(o,.085,.104,.075,.068),!Ot){for(let l=0;l<12;l++)n(l%2?pt:o,.113+l*.0076,.1136+l*.0076,.0674,.0674);for(let l=0;l<28;l++)for(let c=0;c<3;c++){let u=(l+c*.24)*Ae/14,[d,h,g]=t(.139+.026*c,u,.0684);Fe(i,jt,9,1,(_,m)=>[d+m*.0048*Math.cos(2*Ae*_),h+m*.0048*Math.sin(2*Ae*_),g])}}let f=ct(i.parent,...i.position.toArray());for(let[l,c,u,d,h]of[[.179,0,.072,.205,ye("#ba3917")],[.195,0,.046,.155,ye("#ff6223")],[.172,.003,.059,.062,ye("#eb4c15")]])j(f,h,l,c,.083*e,u,d,.047,.018);for(let l of[-1,1])j(f,Xt,.193,.067*l,.107*e,.011,.011,.004);Dt(f);for(let l=0;l<5;l++){let c=l*2*Ae/5+.275;for(let u of[-1,1]){let d=(h,g,_=0)=>{let m=.057+.218*h,p=c+.165*h+u*(.084+.218*Math.pow(h,1.35))+(g-.5)*(.043-.019*h+.009*h**6)/m,x=.112+.024*Math.sin(1.91*h)+.006*(1-Math.abs(2*g-1))+.003*u*g;return t(m,p,x-_)};Fe(i,o,16,4,(h,g)=>d(h,g));for(let h of[0,1])Fe(i,tt,16,2,(g,_)=>d(g,h,_*(.017+.013*g)));Fe(i,a,16,2,(h,g)=>d(h,.08+.84*g,-.001)),Fe(i,Xt,16,2,(h,g)=>d(h,.12+.37*g,-.0016)),Fe(i,pt,16,2,(h,g)=>d(h,.56+.24*g,-.0014))}if(Fe(i,o,9,6,(u,d)=>t(.042+.086*u,c+.056*u+(d-.5)*(.83-.81*u),.116+.013*u)),!Ot){let[u,d]=t(.049,c+.61,0);for(let[h,g,_,m]of[[.012,.127,jt,20],[.008,.129,a,6],[.004,.13,tt,6]])Fe(i,_,m,1,(p,x)=>[u+h*x*Math.cos(p*2*Ae),d+h*x*Math.sin(p*2*Ae),e*g])}}n(o,0,.072,.128,.117),n(pt,.063,.075,.127,.115),n(Xt,.032,.035,.131,.129),n(tt,0,.032,.131,.131);for(let l of[-1,1])j(i,Xt,l*.009,0,e*.134,.006,.034,.002).rotation.z=l*.53;Dt(i)}function Ho(i,e=!1){Ot=e;let t=ct(i),n=ct(t),r=[],s=[],a=ct(t,1.17,1.35,0),o=ct(a,-1.17,-1.35),f=ct(t);j(n,jt,0,.188,0,4.61,.135,1.52,.035);for(let l of[1,-1]){Je(n,ot,.023,28,c=>{let u=zc(.156,c,l);return u[2]-=l*.066,u}),Je(n,ot,.018,42,c=>{let u=bs(Ce(-1.122,1.98,c),l*.982);return u[1]-=.013,u});for(let c of Oc){let u=ct(t,c,.373,.841*l);Mx(u,l),s.push(u),Je(n,jt,.011,86,d=>{let h=Ae*d;return[c+.412*Math.cos(h),.37+.412*Math.sin(h),l*(Md(c+.412*Math.cos(h))-.014)]}),Fe(n,ot,88,1,(d,h)=>[c+.407*Math.cos(Ae*d),.371+.407*Math.sin(Ae*d),l*Ce(.586,.985,h)]),Fe(n,ot,66,1,(d,h)=>[c+.429*Math.cos(Ae*d)*h,.34+.451*Math.sin(Ae*d)*h,l*.674]),Fe(n,Rn,116,6,(d,h)=>{let g=d*Ae,_=.407+.026*h,m=c+_*Math.cos(g),p=.37+_*Math.sin(g);return[m,p,l*(Ti(m,(p-.158)/(Dr(m)-.158))+.005+.006*Math.sin(Ae*h))]})}for(let[c,u,d]of[[-2.45,-1,0],[-.997,.161,1],[.165,1.031,2],[1.035,2.43,0]]){let h=d?ct(t,c,0,.904*l):n,g=d?ct(h,-c,0,-.904*l):n;d&&r.push({door:h,s:l,t:0,index:r.length});let _=(w,y)=>[w,ji(w,y),l*Ti(w,y)],m=Fe(g,Rn,d?78:182,54,(w,y)=>{let E=Ce(c,u,w);return _(E,Ce(yx(E),1,y))}),p=m.geometry.attributes.normal,x=m.geometry.attributes.position;for(let w=0;w<p.count;w++){let y=x.getX(w),E=x.getY(w),P=it((E-.158)/(Dr(y)-.158));for(let D=0;D<4;D++)P=it(P-(ji(y,P)-E)/(Dr(y)-.158));let b=bt(..._(y+.001,P)).sub(bt(..._(y-.001,P))),M=bt(..._(y,P+.001)).sub(bt(..._(y,P-.001))),I=b.cross(M).normalize();p.setXYZ(w,I.x,I.y,I.z)}if(d){for(let y of[c,u])Je(g,jt,.0021,26,E=>_(y,E)),Fe(g,ot,1,25,(E,P)=>[y,ji(y,P),l*(Ti(y,P)-E*.104)]);let w=u-.161;j(g,jt,w,ji(w,.735),l*(Ti(w,.735)+.003),.178,.032,.015,.007),j(g,pt,w,ji(w,.735),l*(Ti(w,.735)+.01),.16,.02,.012,.006),j(g,ot,(c+u)/2,.565,l*.824,u-c-.016,.728,.11,.048),j(g,ot,(c+u)/2,.84,l*.816,u-c-.008,.123,.129,.044),j(g,Ki,(c+u)/2,.602,l*.789,u-c-.051,.304,.079,.036),j(g,ot,(c+u)/2,.545,l*.727,.64,.055,.132,.027),Je(g,Xt,.004,30,y=>[Ce(c+.17,u-.18,y),.525,l*.668]);for(let y=0;y<4;y++)j(g,pt,c+.368+y*.034,.572,l*.704,.023,.011,.041,.004);for(let y=0;y<53;y++){let E=Ce(c+.09,u-.09,y/52);j(g,ye("#f0af74"),E,.626,l*.748,.009,.0018,.001)}for(let y=0;y<12;y++)Je(g,pt,.0017,12,E=>[c+.12+y*.008,.39+E*.113,l*.762]);j(g,tt,c+.31,.718,l*.748,.21,.031,.036,.01),j(g,Xt,c+.29,.722,l*.728,.15,.014,.012,.005).material=Xt,Je(g,As,.004,24,y=>[Ce(c,u,y),.773+.022*y,l*.756]),d===1&&(Je(g,tt,.031,8,y=>[-.74+.06*y,.941+.083*y,l*(.85+.214*y)]),Oo(g,tt,-.66,1.032,l*1.056,.112,.063,.139),Oo(g,Rn,-.669,1.056,l*1.056,.105,.046,.139),Oo(g,pt,-.585,1.034,l*1.066,.027,.045,.111),Je(g,Ss,.003,14,y=>[-.768+.06*y*y,1.037,l*(1.035+.137*y)]))}let A=Math.max(c,-1.125),v=Math.min(u,1.99);if(v>A){let w=(E,P)=>zc(E,P,l),y=[[0,.115,tt],[.115,.815,Bo],[.815,.9,tt],[.9,1,Rn]];for(let[E,P,b]of y)Fe(g,b,56,16,(M,I)=>w(Ce(A,v,M),Ce(E,P,I)));for(let E of[.09,.883])Je(g,Xt,.0055,56,P=>{let b=w(Ce(A,v,P),E);return b[2]+=.004*l,b},Ot?6:12);for(let[E,P]of[[-1.125,-.932],[.096,.217],[1.247,1.326],[1.58,1.99]]){let b=Math.max(E,A),M=Math.min(P,v);b>=M||Fe(g,E>1.5||E<0?Rn:tt,8,18,(I,D)=>{let O=w(Ce(b,M,I),D);return O[2]+=.006*l,O})}}d&&Dt(g)}for(let c of Oc)for(let u of[1,-1])Fe(n,ot,9,3,(d,h)=>[c+u*(.392+d*.096),.155+.22*h,l*(.858+.022*h)]);for(let c of[tt,Xt])Je(n,c,c==tt?.037:.007,48,u=>[Ce(-1.105,1.084,u),c==tt?.166:.19,l*(.907+.032*Math.cos(Ae*u*2)+(c===Xt?.033:0))],Ot?6:12)}j(n,ot,-1.109,.875,0,.09,.105,1.68,.045),Fe(n,tt,4,45,(l,c)=>[Ce(-1.151,-1.045,l),.938+.028*l-.013*(2*c-1)**2,(2*c-1)*.842]);for(let[l,c,u]of[[-2.45,-1.125,n],[1.99,2.43,o]])Fe(u,Rn,90,108,(d,h)=>zo(Ce(l,c,d),2*h-1));for(let l of[-1,1])Je(n,jt,.0023,76,c=>zo(Ce(-2.45,-1.125,c),l*(.62+.355*c)));for(let[l,c,u,d]of[[-1.125,-.22,Bo,n],[-.22,-.162,tt,n],[-.162,1.167,Bo,n],[1.167,1.99,Bo,o]])Fe(d,u,65,53,(h,g)=>bs(Ce(l,c,h),2*g-1));for(let l of[-1,1])Je(n,tt,.014,96,c=>{let u=bs(Ce(-1.125,1.99,c),l);return u[1]+=.004,u},Ot?6:12);for(let l of[-1,1]){let d=function(p,x,A=0){let v=Ti(c,x),w=c+l*((1-p**6)*(.11+.037*Math.sin(x*Ae*1.5))+.065*(1-p**6)*Math.sin(Ae*x)+A*.47),y=(l<0?.023:.009)*(1-p**6)*x**6;return[w,ji(c,x)+.026*x*(1-p*p)-y,p*v]},c=l<0?-2.45:2.43,u=l<0?n:o,h=(p,x,A,v,w,y,E=.01,P=36,b=3)=>Fe(p,x,P,b,(M,I)=>{let D=Ce(A,v,M);return d(D,Ce(w(M,D),y(M,D),I),E)});for(let[p,x,A]of l<0?[[0,1,n]]:[[0,.46,n],[.462,1,o]])Fe(A,Rn,108,38,(v,w)=>d(2*v-1,Ce(p,x,w)));if(Fe(u,Rn,108,13,(p,x)=>{let A=2*p-1,v=d(A,1),w=zo(c,A),y=d(A,.998),E=zo(c-l*.001,A),P=(1-A**6)*.033,b=v.map((I,D)=>I+P*(I-y[D])/.00115),M=w.map((I,D)=>I+P*(I-E[D])/.001);return v.map((I,D)=>I*(1-x)**3+3*b[D]*x*(1-x)**2+3*M[D]*x*x*(1-x)+w[D]*x**3)}),h(n,tt,-1,1,()=>-.065,(p,x)=>.055+.06*x*x,.022),h(n,jt,-.82,.82,(p,x)=>.031+.05*x*x,(p,x)=>.315-.16*x*x,.018),l<0)for(let p=-26;p<=26;p++){let x=p/35;h(n,tt,x-.005,x+.006,(A,v)=>.038+.05*v*v,(A,v)=>.312-.16*v*v,.024,2)}for(let p=0;p<5;p++)h(n,pt,-.735,.735,(x,A)=>.058+p*.041-.06*A*A,(x,A)=>.067+p*.041-.06*A*A,.021);for(let p of[1,-1])if(l<0){h(u,tt,.23*p,.998*p,x=>.567+.214*x**3,x=>.785+.096*x,.021),h(u,pt,.23*p,.998*p,x=>.758+.096*x,x=>.783+.096*x,.026),h(u,tt,.237*p,.988*p,x=>.579+.216*x**3,x=>.768+.096*x,.032);for(let x=0;x<3;x++){let A=.404+.153*x,v=(w,y,E,P)=>{Fe(u,w,32,4,(b,M)=>{let I=Ae*b*2,D=O=>Math.sign(O)*Math.pow(Math.abs(O),.54);return d(p*(A+.06+y*M*D(Math.cos(I))),.665+.031*x+E*M*D(Math.sin(I)),P+.007*(1-M*M))})};v(pt,.07,.061,.041),v(tt,.063,.052,.051),v(ye("#40678b","metal"),.048,.042,.062),v(ye("#15243c","lacquer"),.042,.036,.071),v(Ss,.025,.011,.081)}for(let x=0;x<15;x++){let A=.864+x*.0079;h(u,pt,p*A,p*(A+.004),v=>.723+.0022*x,v=>.808+.002*x,.044,2)}h(u,Ss,.235*p,.994*p,x=>.742+.115*x,x=>.771+.108*x,.049),h(u,Ss,.246*p,.935*p,x=>.584+.15*x**3,x=>.596+.15*x**3,.046),h(u,jt,.695*p,.981*p,x=>.102+.044*x,x=>.112+.505*x**.6,.018),h(u,pt,.83*p,.963*p,x=>.18+.27*x,x=>.192+.27*x,.022)}else h(u,tt,0,p,x=>.643+.059*x,x=>.773+.046*x,.023),h(u,Bc,0,p,x=>.724+.038*x,x=>.752+.045*x,.029),h(u,Bc,p*.56,p*.97,x=>.695+.021*x,x=>.715+.021*x,.03),h(n,Bc,.69*p,.934*p,()=>.276,()=>.296,.022);let g=c+l*.212;j(n,tt,g,l<0?.362:.412,0,.025,.137,.484,.012);let _=[[[0,0,.5,1],[.5,1,1,0],[.2,.4,.8,.4]],[[0,0,0,1],[0,1,1,1],[0,.5,.83,.5],[0,0,1,0]],[[0,0,0,1],[0,1,.85,1],[.85,1,1,.84],[1,.84,1,.61],[1,.61,.85,.5],[0,.5,.85,.5],[.5,.5,1,0]],[[.5,0,.5,1]],[[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],[[0,1,1,1],[1,1,.27,0]]],m=l<0?.362:.412;for(let p=0;p<7;p++){let x=p<5?p:p-1,A=.185-.054*p-(p>4?.023:0);for(let[v,w,y,E]of _[x]){let P=(E-w)*.054,b=(y-v)*.03,M=j(n,ye("#dae2ed"),g+l*.014,m+(w+E-1)*.027,l*(A-(v+y)*.015),.003,.0052,Math.hypot(P,b)+.003);M.rotation.x=Math.atan2(-P,-l*b)}}for(let p of[-1,1])if(j(n,pt,g+l*.013,m+.061*p,0,.002,.0025,.459),!Ot)for(let x of[-1,1])Oo(n,Xt,g+l*.014,m+.048*x,p*.218,.003,.004,.004);for(let p of[-1,1])Je(u,Xt,.006,10,x=>d(p*(.006+.04*x),l<0?.856-.121*x:.617-.083*x,.019))}for(let l=0;l<9;l++)j(n,tt,1.869,.535,(l-4)*.15,.88,.015,.126,.007);for(let l of[-1,1])j(n,ot,1.94,.656,.767*l,.91,.315,.152,.065),j(n,pt,2.362,.548,.31*l,.041,.025,.578,.009),j(n,Ss,2.14,.792,.739*l,.102,.021,.034,.006),Je(o,ot,.024,18,c=>bs(1.174+.821*c,l*.956));return j(n,ot,1.852,.416,0,1.09,.225,1.6,.061),j(n,ot,1.42,.737,0,.113,.524,1.618,.04),Dt(n),Dt(o),wx(f),Ot=!1,{root:t,shell:n,doors:r,wheels:s,hatch:a,cabin:f}}var Sx=ye("#0b1521","display"),Hc=ye("#daae7d"),Wt=ye("#25272b"),yn=ye("#a8afb5","metal"),yd=ye("#0a0d12"),bx=ye("#884227");Wt.userData.surface="hide";Ki.userData.surface="hide";yn.userData.surface="satin";var kc=ye("#ab6039");kc.userData.surface="vented";function Vc(i,e,t=60){for(let n=0;n<t;n++)Je(i,Hc,65e-5,2,r=>e((n+r*.56)/t),3)}function Ax(i,e,t){let n=ct(i,e,0,t);j(n,ot,-.146,.343,0,.557,.2,.51,.082),j(n,Ki,-.153,.441,0,.514,.16,.44,.077),j(n,ot,.108,.739,0,.156,.63,.52,.075).rotation.z=-.18,j(n,Wt,.058,.751,0,.148,.649,.487,.072).rotation.z=-.18;let r=(s,a)=>[-.058+.109*a-.015*Math.sin(a*Ae)-.016*Math.cos(Ae*s)-.004*Math.cos(a*14*Ae),.493+a*.536,.177*s*(.87+.13*Math.sin(a*Ae))];Fe(n,kc,22,58,(s,a)=>r(s*2-1,a)),Ot||Fe(n,kc,30,32,(s,a)=>{let o=2*a-1,f=Math.sin(Math.PI*s)*(1-o*o);return[-.386+.458*s,.515+.018*f+.007*o*o-.002*Math.cos(10*Math.PI*s)*f,.157*o]});for(let s of[-1,1])Fe(n,Ki,18,28,(a,o)=>{let f=.461+.591*o,l=.064*Math.sin(Ae*o)**.56,c=a*Ae;return[-.07+.11*o-(.056+l)*Math.sin(c),f,s*(.19+.067*Math.cos(c))]}),Vc(n,a=>{let o=r(s*.81,a);return o[0]-=.003,o},43),j(n,Ki,-.167,.481,.205*s,.536,.163,.111,.052),Je(n,Wt,.003,18,a=>[-.382+a*.394,.546,.174*s]),Je(n,yn,.009,4,a=>[.113,1.001+a*.118,s*.068]);for(let s=1;s<7;s++)Je(n,bx,.0018,16,a=>r(a*1.64-.82,(s-.5)/7));j(n,Wt,.137,1.172,0,.153,.247,.318,.072),j(n,Ki,.078,1.16,0,.118,.223,.293,.056),Je(n,Hc,.0015,32,s=>[.019,1.191+.013*Math.cos(s*Ae*2),s*.232-.116]),j(n,jt,-.061,.495,Math.sign(t)*-.255,.057,.104,.044,.01),j(n,ye("#be2a22"),-.061,.548,Math.sign(t)*-.255,.045,.008,.027,.002),Dt(n)}function wx(i){j(i,yd,.12,.223,0,2.94,.14,1.693,.05),j(i,ot,-.966,.544,0,.243,.626,1.679,.058);for(let r of[-1,1]){for(let s of[.092,1.016])Ax(i,s,.423*r);Je(i,Wt,.034,26,s=>{let a=bs(Ce(-1.109,-.18,s),r*.98);return a[1]-=.038,a}),Je(i,ot,.048,21,s=>[.152,.202+s*1.154,r*(.785-s*.092)]),Je(i,ot,.035,22,s=>[1.242,.247+s*.854,r*(.78-.047*s)]),j(i,ot,0,.285,.741*r,2.34,.095,.127,.037)}j(i,Wt,1.15,.69,0,.077,.567,.42,.03),j(i,Wt,.981,.441,0,.57,.183,.392,.051),j(i,yd,-.258,.461,0,.994,.397,.326,.059),j(i,yn,-.321,.629,0,.688,.064,.333,.031),j(i,tt,-.318,.652,0,.67,.049,.317,.023),j(i,ot,-.418,.679,0,.229,.017,.289,.007);for(let r=0;r<19;r++)j(i,pt,-.511+r*.011,.687,0,.003,.003,.259);for(let[r,s,a,o]of[[.064,.008,.683,Xt],[.058,.033,.697,tt],[.055,.003,.714,yn],[.048,.004,.719,tt]])Mn(i,new Bn(r,r,s,64),o,-.246,a,.031);Ot||Fe(i,yn,240,3,(r,s)=>{let a=2*Ae*r,o=.058+.0014*Math.cos(80*a+s*2);return[-.246+o*Math.cos(a),.685+s*.023,.031+o*Math.sin(a)]});for(let r of[-1,1])for(let s=0;s<4;s++)j(i,s===0?As:pt,-.27+.027*s,.681,r*.112,.02,.004,.026,.002);j(i,Wt,.093,.661,0,.428,.114,.312,.05);for(let r of[-1,1])Vc(i,s=>[-.062+s*.288,.718,r*.095],28);let e=(r,s,a=0)=>[-.602+.182*r*r+a,s+.021*r*r,r];j(i,ot,-.817,.759,0,.393,.315,1.65,.09),Fe(i,Wt,104,22,(r,s)=>e((r-.5)*1.68,.853+.063*Math.sin(s*Ae*.64),-.43*(1-s)**2-.018*s)),Fe(i,Wt,98,10,(r,s)=>e((r-.5)*1.68,.91-.052*s,-.018+.021*Math.sin(s*Ae)));for(let[r,s,a,o]of[[.858,.827,-.016,jt],[.827,.817,.001,yn],[.817,.808,.004,tt],[.808,.804,.005,As],[.804,.78,0,ot],[.78,.642,-.006,Ki],[.642,.637,-.015,yn],[.637,.322,-.072,ot]])Fe(i,o,94,8,(f,l)=>e((f-.5)*1.67,Ce(r,s,l),a+Math.sin(l*Ae)*.004));for(let r=0;r<16;r++)Je(i,pt,85e-5,52,s=>e((s-.5)*1.62,.784+.0014*r,.005));for(let r=0;r<166;r++){let s=(r/165-.5)*1.65;Je(i,ot,.0014,2,a=>e(s,.829+.023*a,-.006))}for(let r of[0,1])Vc(i,s=>e((s-.5)*1.632,.68+.006*r,-.001),142);Je(i,Wt,.007,65,r=>e((r-.5)*1.66,.855,-.002));for(let r of[-.59,.619]){Fe(i,Wt,64,3,(s,a)=>[Ce(-.586,-.497,a),.851+.076*Math.cos(2*Ae*s),r+.076*Math.sin(2*Ae*s)]);for(let[s,a,o,f]of[[.066,.076,-.499,Wt],[.058,.065,-.494,Xt],[.053,.058,-.491,pt],[0,.053,-.492,jt],[.011,.017,-.466,yn]])Fe(i,f,56,2,(l,c)=>[o,.851+Math.cos(2*Ae*l)*Ce(s,a,c),r+Math.sin(2*Ae*l)*Ce(s,a,c)]);for(let s=0;s<14;s++)Fe(i,pt,4,3,(a,o)=>{let f=s*Ae/7+a*.42+o*.16,l=Ce(.016,.054,a);return[-.469-a*.023+o*.005,.851+Math.cos(f)*l,r+Math.sin(f)*l]})}for(let[r,s,a,o,f]of[[0,.895,.434,.248,-.494],[.432,.966,.346,.106,-.637]])for(let[l,c,u,d]of[[pt,-.017,.029,.026],[jt,-.004,.014,.022],[Sx,.004,.004,0]])j(i,l,f+c,s,r,u,o+d,a+d,u*.42).rotation.z=.146;let t=ct(i,-.376,.818,.426);t.rotation.z=-.214;let n=(r,s=0)=>[s,Math.max(-.134,Math.cos(r)*.161),.178*Math.sin(r)];Je(t,Wt,.019,120,r=>n(2*Ae*r),14);for(let r of[-1,1]){Je(t,ot,.024,38,s=>n(r*(.975+s*1.17)),12),Je(t,pt,.0026,32,s=>n(r*(.94+s*.047),.018)),Je(t,pt,.0026,32,s=>n(r*(2.11+s*.046),.018));for(let s=0;s<38;s++){let a=.17+s*.054;Je(t,Hc,52e-5,2,o=>{let f=n(r*(a+.027*o),.016);return f[1]*=.946,f[2]*=.946,f},3)}j(t,tt,-.032,.022,.128*r,.028,.111,.04,.011).rotation.x=.11*r,j(t,yn,-.02,.057,.131*r,.006,.049,.028,.002),Je(t,ot,.012,9,s=>[-.093,.03+.012*s,r*(.056+.126*s)]),j(t,tt,-.093,.043,.181*r,.03,.028,.07,.012);for(let s=0;s<4;s++)j(t,pt,-.093,.043,(.17+s*.006)*r,.032,.03,.0015);j(t,yn,-.003,-.011,.114*r,.03,.055,.143,.014).rotation.x=.107*r,j(t,tt,.015,-.006,.118*r,.017,.046,.094,.007).rotation.x=.107*r;for(let s=0;s<3;s++)for(let a=0;a<2;a++)j(t,yn,.025,.003-a*.016,(.088+.029*s)*r,.002,.002,.011);j(t,Wt,.026,-.005,.117*r,.016,.038,.019,.006);for(let s=0;s<9;s++)j(t,pt,.034,-.018+s*.0032,.117*r,.002,.001,.015);Je(t,yn,.005,15,s=>[.005,-.04-.092*s,r*(.052-.035*s)]),j(t,Xt,.041,.002,.009*r,.005,.03,.005,.001).rotation.x=-r*.575}j(t,ot,-.013,-.092,0,.031,.086,.04,.014),j(t,tt,-.046,0,0,.093,.129,.164,.044),j(t,Wt,.009,0,0,.057,.117,.166,.026),j(i,ot,-.427,1.293,0,.053,.078,.064,.011),j(i,tt,-.408,1.266,0,.037,.072,.265,.017),j(i,pt,-.386,1.266,0,.007,.06,.248,.003),Dt(t),Dt(i)}var bd="",Ee;function Go(i){let e=[i.power,i.cool,i.auto,i.fan,i.temp,i.page,i.ambient].join();if(bd===e)return Ee.canvas;if(bd=e,!Ee){let l=document.createElement("canvas");l.width=1280,l.height=1088,Ee=l.getContext("2d",{willReadFrequently:!0})}function t(l,c,u,d,h="#e7f4ff",g=500,_="left"){Ee.font=g+" "+d+"px Arial,sans-serif",Ee.fillStyle=h,Ee.textAlign=_,Ee.fillText(l,c,u)}function n(l,c,u,d,h,g){Ee.beginPath(),Ee.lineWidth=h,Ee.strokeStyle=g,Ee.moveTo(l,c),Ee.lineTo(u,d),Ee.stroke()}function r(l,c,u,d,h=0,g=0,_=Math.PI*2){Ee.beginPath(),Ee.arc(l,c,u,g,_),h?(Ee.lineWidth=h,Ee.strokeStyle=d,Ee.stroke()):(Ee.fillStyle=d,Ee.fill())}function s(l,c,u,d,h,g){Ee.fillStyle=g,Ee.beginPath(),Ee.roundRect(l,c,u,d,h),Ee.fill()}let a=Ee.createLinearGradient(0,0,1220,622);a.addColorStop(0,"#28323e"),a.addColorStop(.45,"#0f1925"),a.addColorStop(1,"#040b10"),Ee.fillStyle=a,Ee.fillRect(0,0,1280,1088),t("A E R I S    /    S 7",54,66,31,"#f3f7ff",600),t("P     \u2022     \u5DF2\u9A7B\u8F66",785,65,29),t("86%",1168,65,31,"#90f4d4",500,"right"),s(1186,39,54,25,5,"#91efc5"),Ee.save(),s(42,102,734,474,29,"#19273a"),Ee.clip();for(let l=0;l<40;l++){let c=85+Math.sin(l*73)*400;n(-110,c,866,c+354,6,l%4?"#28394d":"#374b5e");let u=30+l*39;n(u,652,u+260,0,l%4?5:12,"#34485b")}Ee.beginPath(),Ee.moveTo(30,512),Ee.bezierCurveTo(130,206,542,398,789,65),Ee.lineWidth=46,Ee.strokeStyle="#164268",Ee.stroke();for(let l=0;l<2;l++)Ee.beginPath(),Ee.moveTo(428,444),Ee.lineTo(499,300),Ee.lineTo(307,246),Ee.lineTo(381,98),Ee.lineWidth=l?10:19,Ee.strokeStyle=l?"#7ae3ff":"#2575f1",Ee.lineJoin="round",Ee.stroke();r(428,444,63,"#3c9cf654"),r(428,444,38,"#1784de"),r(428,444,39,"#f3ffff",3),Ee.save(),Ee.translate(428,444),Ee.rotate(.38),Ee.beginPath(),Ee.moveTo(0,-26),Ee.lineTo(19,16),Ee.lineTo(0,8),Ee.lineTo(-19,16),Ee.fillStyle="white",Ee.fill(),Ee.restore(),s(72,132,220,80,16,"#0b1829ed"),t("\u6E56\u6EE8\u5927\u9053",94,185,36),t("\u4E91\u6E7E\u516C\u56ED",550,397,26,"#9ed3cd"),t("5G",690,541,26),Ee.restore(),s(801,102,438,475,28,"#192431"),t("\u5EA7\u8231\u8212\u9002",845,168,36);let o=i.cool?"#73dcff":"#ffc096";r(1023,362,139,"#344152",14,2.35,7.07),r(1023,362,139,o,14,2.35,2.35+(i.power?(i.temp-15)/15*4.72:0)),t(i.power?i.temp+"\xB0":"OFF",1023,397,109,"white",400,"center"),t(i.power?(i.auto?"\u81EA\u52A8":"\u98CE\u91CF")+"   "+i.fan+" \u6863":"\u7A7A\u8C03\u5DF2\u5173\u95ED",1023,535,33,"#e0efff",500,"center");for(let l=0;l<5;l++){let c=150+l*242;r(c-51,649,10,l===0?"#7be2ff":"#5e7898"),t(["\u5BFC\u822A","\u5A92\u4F53","\u7535\u8BDD","\u8F66\u8F86","\u8BBE\u7F6E"][l],c-23,664,32,l===0?"#baf4ff":"#9faec0")}s(0,720,1280,368,0,"#060b10");let f=Ee.createLinearGradient(0,726,0,1075);f.addColorStop(0,"#1c2636"),f.addColorStop(1,"#06080a"),Ee.fillStyle=f,Ee.fillRect(30,742,1220,322);for(let l=0;l<2;l++){let c=228+l*826,u=l?"#61e0c1":"#83cdff";r(c,916,132,"#23354b",18,2.44,7.01),r(c,916,131,u,6,2.44,l?6.44:3.21);for(let d=0;d<37;d++){let h=2.44+d*.126;n(c+Math.cos(h)*105,916+Math.sin(h)*105,c+Math.cos(h)*118,916+Math.sin(h)*118,3,"#89abcc")}t(l?"86%":"0",c,934,l?61:88,"#f0f7ff",500,"center"),t(l?"526 km":"km/h",c,986,29,"#b3bdd1",500,"center")}for(let l of[-1,1])n(640+l*42,863,640+l*158,1042,6,"#7892a9");return s(593,911,94,115,25,"#708496"),s(603,919,74,76,16,"#202f38"),s(604,1004,71,6,3,"#ff6663"),t("P",640,845,77,"#e9f4ff",600,"center"),Ee.canvas}var Ad=`// Shared between the WebGL fragment shader and the software renderer.\r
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
`;var wd=Cf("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nwAAAAAAAAAA/////wMAAADCBAAAyAQAAAQA7QIDnwAAAAAAAAAA/////wMAAADIBAAAygQAAAQA7QIDn8oEAADQBQAABADtAAefAAAAAAAAAAD/////AwAAAG0CAABvAgAABADtAgOfbwIAAOAJAAAEAO0AG58AAAAAAAAAAP////8DAAAA8AQAAPYEAAAEAO0CBJ8AAAAAAAAAAP////8DAAAA9gQAAPwEAAAEAO0CBJ8AAAAAAAAAAP////8DAAAA/AQAAP4EAAAEAO0CBJ/+BAAA0AUAAAQA7QAHnwAAAAAAAAAA/////wMAAAAOBQAADwUAAAQA7QICnwAAAAAAAAAA/////wMAAACdAwAAowMAAAQA7QIDnwAAAAAAAAAA/////wMAAACjAwAAqQMAAAQA7QIDnwAAAAAAAAAA/////wMAAACpAwAAqwMAAAQA7QIDn6sDAADQBQAABADtAAefAAAAAAAAAAD/////AwAAALoDAAC7AwAABADtAgKfAAAAAAAAAAD/////AwAAAFEDAABSAwAABADtAgKfAAAAAAAAAAD/////AwAAAF4DAABkAwAABADtAgKfAAAAAAAAAAD/////AwAAAGQDAABqAwAABADtAgKfAAAAAAAAAAD/////AwAAAGoDAABsAwAABADtAgKfbAMAANAFAAAEAO0AB58AAAAAAAAAAP////8DAAAAewMAAHwDAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA6wMAAOwDAAAEAO0CA58AAAAAAAAAAP////8DAAAA+AMAAP4DAAAEAO0CA58AAAAAAAAAAP////8DAAAA/gMAAAQEAAAEAO0CA58AAAAAAAAAAP////8DAAAABAQAAAYEAAAEAO0CA58GBAAA0AUAAAQA7QAHnwAAAAAAAAAA/////wMAAAAVBAAAFgQAAAQA7QICnwAAAAAAAAAA/////wMAAABRBAAAUgQAAAQA7QIDnwAAAAAAAAAA/////wMAAABeBAAAZAQAAAQA7QIDnwAAAAAAAAAA/////wMAAABkBAAAagQAAAQA7QIDnwAAAAAAAAAA/////wMAAABqBAAAbAQAAAQA7QIDn2wEAADQBQAABADtAAefAAAAAAAAAAD/////AwAAAHsEAAB8BAAABADtAgKfAAAAAAAAAAD/////AwAAABsFAAAcBQAABADtAgGfAAAAAAAAAAD/////AwAAAPUBAAD7AQAABADtAgGfAAAAAAAAAAD/////AwAAAPsBAAABAgAABADtAgGfAAAAAAAAAAD/////AwAAAAECAAADAgAABADtAgGfAwIAANAFAAAEAO0AG58AAAAAAAAAAP////8DAAAAAQIAAAMCAAAEAO0CAZ8DAgAA0AUAAAQA7QAbnwAAAAAAAAAA/////wMAAAAGAgAACAIAAAQA7QIBnwgCAADQBQAABADtABufAAAAAAAAAAD/////AwAAAJkBAACfAQAABADtAgCfAAAAAAAAAAD/////AwAAAJ8BAAClAQAABADtAgCfAAAAAAAAAAD/////AwAAAKUBAACnAQAABADtAgCfpwEAANAFAAAEAO0ADp8AAAAAAAAAAP////8DAAAApQEAAKcBAAAEAO0CAJ+nAQAA0AUAAAQA7QAOnwAAAAAAAAAA/////wMAAACqAQAArAEAAAQA7QIAn6wBAADQBQAABADtAA6fAAAAAAAAAAD/////AwAAAHQCAAB1AgAABADtAgKfAAAAAAAAAAD/////AwAAAIECAACHAgAABADtAgKfAAAAAAAAAAD/////AwAAAIcCAACNAgAABADtAgKfAAAAAAAAAAD/////AwAAAI0CAACPAgAABADtAgKfjwIAANAFAAAEAO0AB58AAAAAAAAAAP////8DAAAAngIAAJ8CAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA4AIAAOECAAAEAO0CAp8AAAAAAAAAAP////8DAAAA7QIAAPMCAAAEAO0CAp8AAAAAAAAAAP////8DAAAA8wIAAPkCAAAEAO0CAp8AAAAAAAAAAP////8DAAAA+QIAAPsCAAAEAO0CAp/7AgAA0AUAAAQA7QAHnwAAAAAAAAAA/////wMAAAAKAwAACwMAAAQA7QIBnwAAAAAAAAAA/////wMAAAAvAwAAMAMAAAQA7QIBnwAAAAAAAAAA/////wMAAAAyAwAAOAMAAAQA7QIAnwAAAAAAAAAA/////wMAAABYBQAAWQUAAAQA7QIDnwAAAAAAAAAA/////wMAAABlBQAAawUAAAQA7QIDnwAAAAAAAAAA/////wMAAABrBQAAcQUAAAQA7QIDnwAAAAAAAAAA/////wMAAABxBQAAcwUAAAQA7QIDn3MFAADQBQAABADtAByfAAAAAAAAAAD/////AwAAAJMFAACVBQAABADtAgGflQUAAOAJAAAEAO0AHJ8AAAAAAAAAAP////8DAAAAmwUAAJwFAAAIAJMI7QIBn5MEwQUAAMIFAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAACeBQAAxAUAAAgAkwjtAA+fkwTEBQAAmwYAABIA7QAHn5ME7QAJn5ME7QAPn5MEAAAAAAAAAAD/////AwAAACIGAAAlBgAABADtAgOfAAAAAAAAAAD/////AwAAAAgGAAAKBgAABADtAgOfCgYAAJoGAAAEAO0ACJ8AAAAAAAAAAP////8DAAAAJgYAACwGAAAEAO0CAp8AAAAAAAAAAP////8DAAAALAYAADIGAAAEAO0CAp8AAAAAAAAAAP////8DAAAAMgYAADQGAAAEAO0CAp80BgAAmgYAAAQA7QAInwAAAAAAAAAA/////wMAAABDBgAARAYAAAQA7QIBnwAAAAAAAAAA/////wMAAABOBgAAVwYAAAgAkwjtAgCfkwRqBgAAcwYAAAgAkwTtAgCfkwSGBgAAjwYAAAYA7QIAn5MEAAAAAAAAAAD/////AwAAAI4GAACPBgAABgDtAgGfkwQAAAAAAAAAAP////8DAAAAfgYAAJoGAAAGAJ4EUrgePwAAAAAAAAAA/////wMAAABVBwAAWwcAAAQA7QIEnwAAAAAAAAAA/////wMAAABbBwAAYQcAAAQA7QIEnwAAAAAAAAAA/////wMAAABhBwAAYgcAAAQA7QIEnwAAAAAAAAAA/////wMAAADoBwAA7gcAAAQA7QIGnwAAAAAAAAAA/////wMAAADuBwAA9AcAAAQA7QIGnwAAAAAAAAAA/////wMAAAD0BwAA9gcAAAQA7QIGn/YHAACxCAAABADtAA6fAAAAAAAAAAD/////AwAAAAUIAAAGCAAABADtAgWfAAAAAAAAAAD/////AwAAAMYGAADMBgAABADtAgGfAAAAAAAAAAD/////AwAAAMwGAADSBgAABADtAgGfAAAAAAAAAAD/////AwAAANIGAADUBgAABADtAgGf1AYAALEIAAAEAO0ADp8AAAAAAAAAAP////8DAAAA4wYAAOQGAAAEAO0CAJ8AAAAAAAAAAP////8DAAAALwgAADIIAAAEAO0CA58AAAAAAAAAAP////8DAAAAiQcAAI8HAAAEAO0CBJ8AAAAAAAAAAP////8DAAAAjwcAAJUHAAAEAO0CBJ8AAAAAAAAAAP////8DAAAAlQcAAJcHAAAEAO0CBJ+XBwAAsQgAAAQA7QAOnwAAAAAAAAAA/////wMAAABwBwAAcQcAAAQA7QIDnwAAAAAAAAAA/////wMAAABPCAAAUQgAAAQA7QICn1EIAACxCAAABADtAAyfAAAAAAAAAAD/////AwAAAK8GAACxCAAAGwAQgICAgASfkwQQgICAhQSfkwQQgIDAiASfkwQAAAAAAAAAAP////8DAAAAAQcAALEIAAASAO0AG5+TBO0AG5+TBO0AG5+TBAAAAAAAAAAA/////wMAAAB9CAAAfwgAAAQA7QICn38IAACxCAAABADtABmfAAAAAAAAAAD/////AwAAAH8IAACZCAAABADtABmfAAAAAAAAAAD/////AwAAAP4IAAAECQAABgDtAgCfkwQAAAAAAAAAAP////8DAAAA2ggAANwIAAAEAO0CAp/cCAAADgkAAAQA7QAMnwAAAAAAAAAA/////wMAAABGCQAASAkAAAQA7QICn0gJAABoCQAABADtABmfAAAAAAAAAAD/////AwAAACkJAAArCQAABADtAgGfKwkAAGgJAAAEAO0ADJ8AAAAAAAAAAP////8DAAAALAkAAEoJAAAIAJMI7QIAn5MEXgkAAGQJAAAGAO0CAJ+TBAAAAAAAAAAA/////wMAAAB7CQAAgQkAAAQA7QICnwAAAAAAAAAA/////wMAAACBCQAAhwkAAAQA7QICnwAAAAAAAAAA/////wMAAAC4CQAAugkAAAQA7QICn7oJAADgCQAABADtAAyfAAAAAAAAAAD/////AwAAAHEJAAC8CQAACACTCO0CAJ+TBNYJAADcCQAABgDtAgCfkwQAAAAAAAAAAP////8DAAAAzgkAAOAJAAAGAJ4EhetRPwAAAAAAAAAA/////wMAAAAbCgAAHQoAAAQA7QIBnx0KAABQCgAABADtAAyfAAAAAAAAAAD/////AwAAADUKAAA3CgAAEgDtAgGfkwTtAgGfkwTtAgGfkwQ3CgAAUAoAABIA7QAZn5ME7QAZn5ME7QAZn5MEAAAAAAAAAAD/////AwAAAHgKAAB6CgAABADtAgGfegoAAI0KAAAEAO0ADJ8AAAAAAAAAAP////8DAAAAvwoAAMAKAAAEAO0CAZ8AAAAAAAAAAP////8DAAAAzAoAANIKAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA0goAANgKAAAEAO0CAZ8AAAAAAAAAAP////8DAAAA2AoAANoKAAAEAO0CAZ/aCgAAZgsAAAQA7QAOnwAAAAAAAAAA/////wMAAADrCgAAcAwAAAQA7QAZnwAAAAAAAAAA/////wMAAAACCwAACAsAAAQA7QIBnwAAAAAAAAAA/////wMAAAAICwAADgsAAAQA7QIBnwAAAAAAAAAA/////wMAAAAOCwAAEAsAAAQA7QIBnxALAABmCwAABADtAA6fAAAAAAAAAAD/////AwAAACELAAAwDAAABADtAAyfAAAAAAAAAAD/////AwAAAC8LAAAwCwAABADtAgGfAAAAAAAAAAD/////AwAAADALAAA2CwAABADtAgGfAAAAAAAAAAD/////AwAAADwLAABCCwAABADtAgGfAAAAAAAAAAD/////AwAAAEILAABICwAABADtAgGfAAAAAAAAAAD/////AwAAAEgLAABKCwAABADtAgGfSgsAAGYLAAAEAO0ADp8AAAAAAAAAAP////8DAAAAWwsAAHAMAAAEAO0ADp8AAAAAAAAAAP////8DAAAAnAsAAJ4LAAAEAO0CAZ+eCwAAzAsAAAQA7QAMnwAAAAAAAAAA/////wMAAACnCwAAqAsAAAgAkwjtAgGfkwTHCwAAyAsAAAYA7QIBn5MEAAAAAAAAAAD/////AwAAAP8LAAAIDAAACACTCO0CAJ+TBCUMAAAuDAAABgDtAgCfkwQAAAAAAAAAAP////8DAAAASwwAAEwMAAAIAJMI7QIBn5MEWwwAAFwMAAAIAJME7QIBn5MEawwAAGwMAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAAA7DAAAPQwAAAQA7QIBnz0MAABwDAAABADtAAyfAAAAAAAAAAD/////AwAAAM8MAADQDAAABADtAgOfAAAAAAAAAAD/////AwAAANwMAADiDAAABADtAgOfAAAAAAAAAAD/////AwAAAOIMAADoDAAABADtAgOfAAAAAAAAAAD/////AwAAAOgMAADqDAAABADtAgOf6gwAAP4NAAAEAO0ADp8AAAAAAAAAAP////8DAAAA+QwAAPoMAAAEAO0CAp8AAAAAAAAAAP////8DAAAAMQ0AADINAAAEAO0CA58AAAAAAAAAAP////8DAAAAPg0AAEQNAAAEAO0CA58AAAAAAAAAAP////8DAAAARA0AAEoNAAAEAO0CA58AAAAAAAAAAP////8DAAAASg0AAEwNAAAEAO0CA59MDQAA/g0AAAQA7QAOnwAAAAAAAAAA/////wMAAABbDQAAXA0AAAQA7QICnwAAAAAAAAAA/////wMAAABoDQAAag0AAAQA7QIBn2oNAAD+DQAABADtAAyfAAAAAAAAAAD/////AwAAAHMNAAB0DQAACACTCO0CAZ+TBO0NAADuDQAABgDtAgGfkwQAAAAAAAAAAP////8DAAAAhQ0AAIsNAAAEAO0CA58AAAAAAAAAAP////8DAAAAkQ0AAJcNAAAEAO0CA58AAAAAAAAAAP////8DAAAAlw0AAJ0NAAAEAO0CA58AAAAAAAAAAP////8DAAAAnQ0AAJ8NAAAEAO0CA5+fDQAA/g0AAAQA7QAOnwAAAAAAAAAA/////wMAAACuDQAAsA0AAAQA7QICn7ANAAD+DQAABADtAA6fAAAAAAAAAAD/////AwAAALENAACzDQAABADtAgGfsw0AAP4NAAAEAO0AG58AAAAAAAAAAP////8DAAAAwQ0AAMINAAAIAJMI7QIBn5ME+Q0AAPoNAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAAAhDgAAIg4AAAQA7QICnwAAAAAAAAAA/////wMAAAA7DgAAPA4AAAQA7QICnwAAAAAAAAAA/////wMAAABIDgAATg4AAAQA7QICnwAAAAAAAAAA/////wMAAABODgAAVA4AAAQA7QICnwAAAAAAAAAA/////wMAAABUDgAAVg4AAAQA7QICn1YOAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAHwOAAB+DgAABADtAgOffg4AAAwQAAAEAO0ADp8AAAAAAAAAAP////8DAAAAfA4AAH4OAAAEAO0CA59+DgAADBAAAAQA7QAOnwAAAAAAAAAA/////wMAAACQDgAAkQ4AAAQA7QIDnwAAAAAAAAAA/////wMAAACdDgAAow4AAAQA7QIDnwAAAAAAAAAA/////wMAAACjDgAAqQ4AAAQA7QIDnwAAAAAAAAAA/////wMAAACpDgAAqw4AAAQA7QIDn6sOAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAALsOAAC9DgAABADtAgGfvQ4AAAwQAAAEAO0ACJ8AAAAAAAAAAP////8DAAAA4g4AAOQOAAAEAO0CA5/kDgAADBAAAAQA7QAOnwAAAAAAAAAA/////wMAAADiDgAA5A4AAAQA7QIDn+QOAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAOgOAADuDgAABADtAgOfAAAAAAAAAAD/////AwAAAPQOAAD6DgAABADtAgOfAAAAAAAAAAD/////AwAAAPoOAAAADwAABADtAgOfAAAAAAAAAAD/////AwAAAAAPAAACDwAABADtAgOfAg8AAAwQAAAEAO0ADp8AAAAAAAAAAP////8DAAAAEQ8AABIPAAAEAO0CAp8AAAAAAAAAAP////8DAAAAHQ8AAIIPAAAIAJMI7QIAn5ME9g8AAPwPAAAGAO0CAJ+TBAAAAAAAAAAA/////wMAAABGDwAATA8AAAQA7QIEnwAAAAAAAAAA/////wMAAABMDwAAUg8AAAQA7QIEnwAAAAAAAAAA/////wMAAABSDwAAVA8AAAQA7QIEn1QPAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAH4PAACADwAABADtAgKfgA8AAAwQAAAEAO0AGZ8AAAAAAAAAAP////8DAAAAkw8AAJkPAAAEAO0CA58AAAAAAAAAAP////8DAAAAnw8AAKUPAAAEAO0CA58AAAAAAAAAAP////8DAAAApQ8AAKsPAAAEAO0CA58AAAAAAAAAAP////8DAAAAqw8AAK0PAAAEAO0CA5+tDwAADBAAAAQA7QAOnwAAAAAAAAAA/////wMAAAC8DwAAvg8AAAQA7QICn74PAAAMEAAABADtAA6fAAAAAAAAAAD/////AwAAAL8PAADBDwAABADtAgGfwQ8AAAwQAAAEAO0AG58AAAAAAAAAAP////8DAAAAzw8AANAPAAAIAJMI7QIBn5MEBxAAAAgQAAAGAO0CAZ+TBAAAAAAAAAAA/////wMAAAB4EAAAehAAAAQA7QICn3oQAACwEAAABADtABmfAAAAAAAAAAD/////AwAAABsQAAAcEAAABADtAgGfAAAAAAAAAAD/////AwAAABwQAAAiEAAABADtAgGfAAAAAAAAAAD/////AwAAACgQAAAuEAAABADtAgGfAAAAAAAAAAD/////AwAAAC4QAAA0EAAABADtAgGfAAAAAAAAAAD/////AwAAADQQAAA2EAAABADtAgGfNhAAALAQAAAEAO0ADp8AAAAAAAAAAP////8DAAAARRAAAEcQAAAEAO0CAJ9HEAAAsBAAAAQA7QAOnwAAAAAAAAAA/////wMAAACDEAAAhRAAAAQA7QICn4UQAACwEAAABADtAA6fAAAAAAAAAAD/////AwAAAFIQAACHEAAACACTCO0CAJ+TBKYQAACsEAAABgDtAgCfkwQAAAAAAAAAAP////8DAAAA9BAAAPYQAAAEAO0CAZ/2EAAAVhEAAAQA7QAZnwAAAAAAAAAA/////wMAAAAZEQAAHxEAAAQA7QICnwAAAAAAAAAA/////wMAAAAfEQAAIREAAAQA7QICnyERAABWEQAABADtAA6fAAAAAAAAAAD/////AwAAADMRAAA+EQAACACTCO0ADJ+TBD4RAABEEQAADgCTBO0CAJ+TBO0ADJ+TBEQRAABGEQAACACTCO0ADJ+TBE4RAABUEQAABgDtAgCfkwQAAAAAAAAAAP////8DAAAAGRIAABsSAAAEAO0CAp8bEgAANBIAAAQA7QAQnwAAAAAAAAAA/////wMAAAAcEgAAHxIAAAQA7QIBnwAAAAAAAAAA/////wMAAAAwEgAAMxIAAAQA7QIBnwAAAAAAAAAA//////7///8AAAAAKQAAAAQA7QACnwAAAAAAAAAA//////7///8AAAAAKQAAAAIAMJ+EAAAAhgAAAAQA7QIBn4YAAACJAAAABADtAASfAAAAAAAAAAD//////v///wAAAAApAAAABADtAAKfAAAAAAAAAAD//////v///wAAAAApAAAAAgAwn3YAAAB4AAAABADtAgGfeAAAAHsAAAAEAO0ABJ8AAAAAAAAAAP////9HEgAAAAAAADMAAAAEAO0AAZ8AAAAAAAAAAP////9HEgAAAAAAADMAAAADABEAn2gAAABqAAAABADtAgGfagAAAG0AAAAEAO0AA58AAAAAAAAAAP/////jEgAAAAAAAFQAAAAEAO0ACp8AAAAAAAAAAP/////jEgAAMQAAAFQAAAADABEAnwAAAAAAAAAA/////+MSAAAAAAAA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AK4FAAAEAO0CAZ8AAAAAAAAAAP/////jEgAArwUAALUFAAAEAO0CAJ8AAAAAAAAAAP/////jEgAA+AUAAPoFAAAEAO0CAp/6BQAAygYAAAQA7QAfnwAAAAAAAAAA/////+MSAADxBQAA8wUAAAQA7QIBn/MFAADKBgAABADtAB6fAAAAAAAAAAD/////4xIAAOkFAADrBQAABADtAgGf6wUAAMoGAAAEAO0AGJ8AAAAAAAAAAP/////jEgAA4gUAAOQFAAAEAO0CAJ/kBQAAygYAAAQA7QAVnwAAAAAAAAAA/////+MSAAD8BQAA/gUAAAQA7QIAn/4FAADKBgAABADtAB2fAAAAAAAAAAD/////4xIAAPwFAAD+BQAABADtAgCf/gUAAAcGAAAEAO0AHZ8AAAAAAAAAAP/////jEgAAMQYAAGUMAAAEAO0AFJ8AAAAAAAAAAP/////jEgAAWQYAAGUMAAAEAO0AFZ8AAAAAAAAAAP/////jEgAAXgwAAGAMAAAEAO0CAJ8AAAAAAAAAAP/////jEgAA6gYAAAkHAAAEAO0AHZ8zDAAAZQwAAAQA7QAdnwAAAAAAAAAA/////+MSAAD3BgAACQcAAAQA7QAenywMAABlDAAABADtAB6fAAAAAAAAAAD/////4xIAACoHAAAsBwAABADtAgCfLAcAAJMHAAAEAO0AGJ8AAAAAAAAAAP/////jEgAARQcAAEcHAAAEAO0CAJ9HBwAAkwcAAAQA7QAfnwAAAAAAAAAA/////+MSAABlBwAAYwgAAAQA7QAYn4cIAADuCgAABADtABifAAAAAAAAAAD/////4xIAAHQHAADuCgAABADtABafAAAAAAAAAAD/////4xIAAIMHAADuCgAABADtAB+fAAAAAAAAAAD/////4xIAAKQIAADACAAACACTCO0AG5+TBMAIAADcCAAADgCTBO0AIJ+TBO0AG5+TBNwIAADvCgAAEgDtACGfkwTtACCfkwTtABufkwRCCwAAXQsAAAgAkwjtABufkwQAAAAAAAAAAP/////jEgAAnwcAAKgHAAAIAJMI7QIAn5MEGggAACMIAAAIAJME7QIAn5MEAAAAAAAAAAD/////4xIAALAHAACxBwAACACTCO0CAZ+TBCsIAAAsCAAACACTBO0CAZ+TBAAAAAAAAAAA/////+MSAACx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c3QAc3RhcnQAZG90AGljb3VudAB1bnNpZ25lZCBpbnQAdW5pdABkb29ybGlnaHQAd2luZG93TGlnaHQAdG9wU29mdABsaWZ0AG1lbXNldABmbG9hdABjb2F0AG1hdABnbG9zcwBnbGFzcwBwb3MAYXhpcwB0aGlzAGFicwBhdGxhcwBtaXJyb3IAZmxvb3IAY29sb3IAb3V0ZXIAc2NhdHRlcgBmZWF0aGVyAHVuZGVyAHVuc2lnbmVkIGNoYXIAY2xlYXIAYmFyAHNxAGVuZ2luZS9mYWxsYmFjay5jcHAAc3RyaXAAY2xpcABvAHN1bgBtaW4AZ3JhaW4AZ3JlZW4Ac2NyZWVuAHNoZWVuAGxpZ2h0T24Abm9ybQB0cmFuc2Zvcm0Ad2FybQByb29tAHJpbQBjb29sAGJvb2wAY29sAG1ldGFsAG5vcm1hbABNYXRlcmlhbABtYXNrAGtpY2sAdHJhY2sAcHJvagAvd29ya3NwYWNlL3NpdGVzL3ZlbGFyLWhtaQBkZXB0aABmb2cAY2VpbGluZwBmYWNpbmcAYnVmAF9aNHVuaXRmAF9aM2Fic2YAX1o1Zmxvb3JmAF9aMnNxZgBfWjNtYXhmZgBfWjNtaW5mZgBfWjVzaGFkZTR2ZWMzU19TX1NfaWZmZmZmZgBfWjRlZGdlZmZmAF9aNGJhbmRmZmYAX1pONHZlYzNDMkVmZmYAX1o1cGhhc2VmAF9aNHRvbmVmAF9aTks0dmVjM21sRWYAcmVzb2x2ZQBibHVlAGJ5dGUAcGhhc2UAYmFzZQB0b25lAGdhdWdlAHJpZGdlAGVkZ2UAc3RyaWRlAHNoYWRlAGdyb3VuZABraW5kAGJlbmQAYmFuZAByZWQAc2VlZABzcmMAYXJjAHNwZWMAYgBjYW1lcmEAcmdiYQBfWk5LNHZlYzNwbEVTXwBfWk5LNHZlYzNtaUVTXwBfWjNkb3Q0dmVjM1NfAFoAWQBYAFcAUgBOAEgARQBEAEMAQgBBAF9aNG5vcm00dmVjMwBfWjl0cmFuc2Zvcm1QZjR2ZWMzAHUzMgB5MQB4MQB5MAB4MABvcGVyYXRvci0Ab3BlcmF0b3IrAG9wZXJhdG9yKgBjbGFuZyB2ZXJzaW9uIDE4LjEuNiAoaHR0cHM6Ly9naXRodWIuY29tL3ppZ2xhbmcvemlnLWJvb3RzdHJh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");var Cx=["trim","paint","glass","lacquer","metal","rubber","lamp","lit","display","road","city","srpaint","srglass","asphalt"],Wo=i=>Math.max(0,Cx.indexOf(i)),Gc=new Map;function Xo(i){return Gc.has(i)||Gc.set(i,i.slice(1).match(/../g).map(e=>parseInt(e,16))),Gc.get(i)}var Rx=`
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
}`,Px=`
varying vec3 wpos;
varying vec3 wnormal;
uniform vec3 pigment;uniform sampler2D atlas;
uniform int category;
uniform float polish,daylight,studio,lamps,mirrorPass;
`+Ad+`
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
 #if SURFACE > 0
 vec3 n=normalize(wnormal);
 vec2 uv=abs(n.y)>0.65?wpos.xz:abs(n.x)>0.65?wpos.zy:wpos.xy;
 vec2 cell=uv*350.;
 float fade=1.-smoothstep(.20,1.,max(fwidth(cell.x),fwidth(cell.y)));
 vec3 viewDir=normalize(viewer-wpos);
 float rimLight=pow(1.-clamp(abs(dot(viewDir,n)),0.,1.),3.);
 #if SURFACE == 3
 float brushing=sin(cell.y*4.+1.2*sin(cell.x*.12));
 radiance=radiance*.89+vec3(11.,12.,13.)*(.45+rimLight)+brushing*3.*fade;
 #else
 float relief=sin(cell.x*4.+1.6*sin(cell.y*2.))*sin(cell.y*3.+.9*sin(cell.x));
 radiance=radiance*(1.+.12*relief*fade)+vec3(11.,10.,9.)*rimLight;
 #if SURFACE == 2
 vec2 hole=fract(cell*.88+vec2(.5*mod(floor(cell.y*.88),2.),0.))-.5;
 radiance*=1.-.50*fade*(1.-smoothstep(.08,.20,length(hole)));
 #endif
 #endif
 #endif
 gl_FragColor=vec4(radiance/255.,transparency);
}`;function Ix(i,e,t){let n=new Uo({canvas:i,context:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),r=e.getExtension("WEBGL_debug_renderer_info"),s=r?e.getParameter(r.UNMASKED_RENDERER_WEBGL):"\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B",a=new Map,o,f;function l(c,u,d,h,g,_){(i.width!==h||i.height!==g)&&n.setSize(h,g,!1),o||(o=new rs(Go(d)),o.flipY=!1);let m=JSON.stringify([d.temp,d.cool,d.auto,d.fan,d.power,d.page]);m!==f&&(Go(d),o.needsUpdate=!0,f=m);let p=[d.gloss*.01,d.sun,Number(d.studio),Number(d.lamps),_,d.bend||0];c.traverseVisible(x=>{if(!x.isMesh)return;let A=x.material;if(!A.isShaderMaterial){let w=a.get(A);w||(w=new ln({defines:{SURFACE:{hide:1,vented:2,satin:3}[A.userData.surface]||0},transparent:A.userData.finish==="glass",side:xn,vertexShader:Rx,fragmentShader:Px,uniforms:{atlas:{value:o},pigment:{value:new F},category:{value:Wo(A.userData.finish)},polish:{value:1},daylight:{value:1},studio:{value:1},lamps:{value:1},mirrorPass:{value:0},bend:{value:0}}}),w.forceSinglePass=!0,w.userData=A.userData,a.set(A,w)),x.material=w}let v=x.material.uniforms;v.pigment.value.fromArray(Xo(x.material.userData.hex)),["polish","daylight","studio","lamps","mirrorPass","bend"].forEach((w,y)=>v[w].value=p[y])}),c.scale.y=_?-1:1,n.render(c,u),_&&(t.clearRect(0,0,t.canvas.width,t.canvas.height),t.drawImage(i,0,0,t.canvas.width,t.canvas.height))}return l.stats=()=>({calls:n.info.render.calls,triangles:n.info.render.triangles,geometries:n.info.memory.geometries,textures:n.info.memory.textures,gpu:s}),l}function Dx(i,e){let t=new WebAssembly.Instance(new WebAssembly.Module(wd)).exports,n=i.getContext("2d"),r=new yt,s=new yt().makeScale(1,-1,1),a=t.start(),o=a,f=o+64,l=f+64,c=l+48,u=c+16,d=u+1280*1088*4,h,g,_,m,p;function x(A){let v=t.memory;A>v.buffer.byteLength&&v.grow(Math.ceil((A-v.buffer.byteLength)/65536)),g!==v.buffer&&(g=v.buffer,_=new Uint8ClampedArray(g),m=new Uint32Array(g),p=new Float32Array(g))}return function(v,w,y,E,P,b,M){let I=b?e:n;(I.canvas.width!==E||I.canvas.height!==P)&&(I.canvas.width=E,I.canvas.height=P);let D=E*P,O=d,H=O+D*4,G=H+D*4;x(G+100);let L=JSON.stringify([y.temp,y.cool,y.auto,y.fan,y.power,y.page]);if(L!==h){let se=Go(y);_.set(se.getContext("2d").getImageData(0,0,1280,1088).data,u),h=L}t.clear(O,D*2),r.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),b&&r.multiply(s),p.set(r.elements,f/4),p.set([w.position.x,(b?-1:1)*w.position.y,w.position.z],c/4),p.set([y.gloss*.01,y.sun,Number(y.studio),Number(y.lamps),b,y.bend||0],l/4+4);let K=[],k=new Vi().setFromProjectionMatrix(r);v.traverseVisible(se=>{se.isMesh&&(!y.bend&&!k.intersectsObject(se)||(se.material.userData.finish==="glass"?K.push(se):re(se)))});for(let se of K)re(se);function re(se){let Me=se.geometry,Le=Me.attributes.position,Ke=Me.attributes.normal,We=Me.index,J=Le.count*12,ee=G+J,z=ee+J,te=z+4*We.count;x(te+t.stride()*Le.count);let{hex:ie,finish:he}=se.material.userData;p.set(Xo(ie),l/4),m[l/4+3]=Wo(he),p.set(se.matrixWorld.elements,o/4),p.set(Le.array,G/4),p.set(Ke.array,ee/4),m.set(We.array,z/4),t.draw(E,P,O,H,te,o,f,G,ee,z,Le.count,We.count,l,c,M||b?1:0,u)}b||t.resolve(E,P,H,O);let $=b?H:O;I.putImageData(new ImageData(_.subarray($,$+4*D),E,P),0,0)}}function Td(i){let e=i.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"}),t=document.getElementById("trace").getContext("2d"),n=e?Ix(i,e,t):Dx(i,t);return{gl:!!e,stats:()=>n.stats?.()??null,draw(r,s,a,o,f,l){let c=innerWidth,u=innerHeight,d=Math.sqrt(4096e3/(c*u)),h=e?Math.min(3,Math.max(1,devicePixelRatio,Math.min(d,2)),d*1.3):Math.min(3,(o?1.34:1)*d,o?2.4:1.48);a.page==="sr"&&(h=Math.min(h,e?1.1:.8,Math.sqrt((a.srPixels||18e5)/(c*u)))),!o&&!e&&(l?h=Math.min(h,1.28,d*.78):a.fly&&(h=Math.min(h,d*.615)));let g=Math.round(c*h),_=Math.round(u*h);if(e||(s.updateMatrixWorld(),r.updateMatrixWorld()),f>.001){let m=Math.min(!o&&!e?896:1280,g),p=Math.round(m*u/c);e&&(t.canvas.width!==m||t.canvas.height!==p)&&(t.canvas.width=m,t.canvas.height=p),n(r,s,a,e?g:m,e?_:p,1,!0)}t.canvas.style.opacity=f*(a.studio?.66:a.weather==="rain"?.76:.49),n(r,s,a,g,_,0,!o)}}}var Wc=(i,e,t,n,r,s)=>{let a=i.createLinearGradient(e,t,n,r);return s.forEach(([o,f])=>a.addColorStop(o,f)),a};function Ed(i,e,t,n,r,s,a,o,f){let l=r.time===0,c=r.time===2,u=it(.483-(a-.145)*.74,.015,.58)*t,d=e,h=t,g=s+.85;i.save(),i.fillStyle=Wc(i,0,0,0,t,[[0,l?"#293648":"#04060b"],[.43,l?"#647686":c?"#111628":"#17212d"],[1,"#020408"]]),i.fillRect(0,0,e,t);let _=c?"#447fc5":l?"#eff9ff":"#c9ddf5",m=w=>u-t*.081*(w-.5)**2*4,p=.55+.33*Math.cos(g*2);Lt(i,d*p,u,d*.84,h*.48,l?"#e7f3ff94":c?"#274174a8":"#546c91a1","#060b1000");let x=Math.max(12,d*.018),A=g*e*.44%(x*7);for(let w=-8;w<Math.ceil(d/x)+9;w++){let y=w*x+A,E=y/e,P=m(E),b=.66+.3*Math.cos(w*.14-.78*o*.02);i.fillStyle="rgba(0,3,6,"+b*.36+")",i.beginPath(),i.moveTo(y,P),i.lineTo(y+x*.38,P),i.lineTo(y+x*.38+(E-.5)*h*.15,0),i.lineTo(y+(E-.5)*h*.15,0),i.fill(),i.strokeStyle="rgba(203,221,240,"+b*.095+")",i.lineWidth=1,i.beginPath(),i.moveTo(y,P),i.lineTo(y+(E-.5)*h*.15,0),i.stroke()}i.fillStyle=Wc(i,0,0,0,u,[[0,"#050812ca"],[.52,"#060c150e"],[1,"#07101c7d"]]),i.fillRect(0,0,e,u),i.beginPath(),i.moveTo(-1,h);for(let w=-1;w<=101;w++)i.lineTo(w/100*d,m(w/100));i.lineTo(d,h),i.closePath(),i.fillStyle=Wc(i,0,Math.max(0,u-h*.09),0,h,[[0,l?"#adb8c5":"#222f41"],[.21,l?"#99a9b9":c?"#152238":"#3b4b60"],[.57,l?"#344353":"#131c28"],[1,"#04060a"]]),i.fill(),i.save(),i.clip(),Lt(i,d*p,u,d*.55,h*.4,l?"#f8ffffb3":"#c5e3ff75","#97c7ff00");for(let w=0;w<2;w++){let y=v(.07+w*.66+g*.4);Lt(i,d*y,u,e*.095,t*.55,"#c5ebff37","#b1d8ff00")}i.restore();function v(w){return w-Math.floor(w)}for(let w of[0,1]){i.beginPath();for(let y=-1;y<=101;y++)i.lineTo(y/100*d,m(y/100)-h*(.009+w*.009));i.strokeStyle=w?"#000a":_,i.shadowBlur=w?0:16,i.shadowColor=_,i.lineWidth=w?.9:h*.0021,i.stroke(),i.shadowBlur=0}for(let w=0;w<3;w++){let y=e*v(.15+w*.365+g*.34+.069*Math.sin(o*.24+w)),E=m(y/e);Lt(i,y,E-h*.005,e*.16,t*.087,l?"#ebfaff9a":c?"#41afffa3":"#acc9e982","#bad4e900")}if(f<.45){let w=it(1-f*3);for(let y of[3.65,3.68,3.74]){i.beginPath();for(let E=0;E<=220;E++){let P=Ae*E/110,b=zt(n,Math.cos(P)*y,0,Math.sin(P)*y);i.lineTo(b[0],b[1])}i.strokeStyle=y===3.68?"#b8ced367":y===3.65?"#00000088":"#1619225e",i.globalAlpha=w,i.lineWidth=y===3.65?2:1,i.stroke()}i.globalAlpha=w;for(let[y,E,P,b,M]of[[0,0,3.55,1.7,.85],[0,0,3.06,1.49,.94],[0,0,2.69,1.23,.99],...[-1.515,1.495].flatMap(I=>[-.855,.855].map(D=>[I,D,.48,.244,1]))]){let[I,D]=zt(n,y,0,E),[O,H]=zt(n,y+P,0,E),[G,L]=zt(n,y,0,E+b);i.save(),i.transform(O-I,H-D,G-I,L-D,I,D),Lt(i,0,0,1,1,"rgba(0,2,6,"+M+")","#02040700"),i.restore()}}i.restore()}var Lr=i=>i-Math.floor(i),dt=i=>Lr(Math.sin(i*143.233+43)*43758.545);function Lx(i){let e=Math.floor(i),t=i-e;return Ce(dt(e),dt(e+1),t*t*(3-2*t))}function Xc(i){let e=0;for(let t=0;t<8;t++)e+=(Lx(i*2**t)-.5)*.535**t;return e}function ai(i,e,t,...n){let r=i.createLinearGradient(0,e,0,t);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),r}function Lt(i,e,t,n,r,s,a="#fff0"){i.save(),i.translate(e,t),i.scale(n,r);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,s),o.addColorStop(1,a),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function zt(i,e,t,n){let r=bt(e,t,n).project(i);return[(r.x+1)*innerWidth*.5,(1-r.y)*innerHeight*.5,r.z]}function qc(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function Cd(i){let e=i.getContext("2d"),t="",n,r,s="",a=qc(768,256),o=-1/0,f="";return function(c,u,d,h,g,_,m){let p=innerWidth,x=innerHeight,A=_>0?Math.min(devicePixelRatio,1,Math.sqrt(1e6/(p*x))):Math.min(devicePixelRatio,1.5);if((i.width!==Math.round(p*A)||i.height!==Math.round(x*A))&&(i.width=Math.round(p*A),i.height=Math.round(x*A),e.scale(A,A)),(!u.paused||!u.frozen)&&(u.frozen=d),_>.84){let L=[p,x,A,u.angle,u.time,u.weather,u.paused].join("/");if(L===f&&d>=o&&d-o<.1)return;if(f=L,o=d,u.angle===0)Ux(e,p,x,u,u.paused?u.frozen:d,c);else{e.fillStyle=ai(e,0,x,"#1b3146","#152739","#132131"),e.fillRect(0,0,p,x);for(let K=0;K<12;K++)for(let k=-1;k<=7;k++){let re=p*K/12,$=x*(k+Lr(u.frozen*.295))/7;e.fillStyle=(K+k)%2?"#23384b":"#293749",e.fillRect(re+4,$+3,p*.073,x*.118),e.strokeStyle="#b9dafa21",e.strokeRect(re+5,$+4,p*.073,x*.118)}}return}if(f="",u.studio&&_===0){Ed(e,p,x,c,u,h,g,d,m);return}let v=u.time,w=v===2,y=v===0,E=u.weather!=="clear",P=u.weather==="snow",b=(h+.69)*.2,M=x*it(.456-(g-.16)*.5-_*.14+m*.023,.14,.54),I=p*(.766+.29*Math.sin(b*2.6)),D=M-x*(w?.197:y?.119:.062),O=[p,x,v,u.weather,h.toFixed(3),g.toFixed(3),_.toFixed(1),m.toFixed(1)].join();if(t!==O){t=O,n=qc(p*A,x*A);let L=n;L.scale(A,A);let K=w?["#040c1e","#122543","#33527b"]:y?["#427ab3","#8cc0e2","#effbff"]:["#101f39","#284b75","#6689ae","#f5c6b3"];if(E&&(K=w?["#030917","#12273b","#3e5068"]:["#18273e","#6f879f","#cbdeee"]),L.fillStyle=ai(L,0,M,...K),L.fillRect(0,0,p,M+1),w||!y&&!E)for(let $=0;$<(w?340:75);$++)L.fillStyle="rgba(220,237,255,"+dt($*3)*.72+")",L.fillRect(Lr(dt($+9)+b*.12)*p,dt($+12)*M*.73,dt($)*1.7,1);E||(!w&&!y&&(Lt(L,I,D,p*.5,x*.27,"#ffb583c7","#ff934500"),Lt(L,I,D,p*.19,x*.134,"#ffe6bded","#ffb79800")),Lt(L,I,D,x*.112,x*.112,w?"#9acbff85":"#fffadb","#ffffff00"),L.fillStyle=w?"#d7ebff":"#fffbea",L.beginPath(),L.arc(I,D,x*(w?.018:.012),0,Ae*2),L.fill());let k=w?["#2f4667","#243956","#1c2c46","#12223c","#091728"]:y?["#bed4df","#99bbd1","#759dbb","#537c99","#325675"]:["#9a92a0","#747d97","#4d6381","#2f4b69","#172e4c"];for(let $=0;$<5;$++){let se=[],Me=12.7*$+b*(.25+$*.085);L.beginPath(),L.moveTo(0,M+1);for(let Le=0;Le<=p+1;Le++){let Ke=Le/p,We=M-x*it(.11-.022*$+.068*Xc(Ke*7+Me)+.054*Math.cos(6.28*(Ke+b*.3)+$*.48)+.026*Xc(Ke*27+Me),.003,.245);We=Ce(We,M-x*.009,it(1-Math.abs(Le-I)/(.245*p))*.76),se.push(We),L.lineTo(Le,We)}L.lineTo(p,M+1),L.closePath(),L.fillStyle=ai(L,M-x*.17,M,k[$],k[$],k[Math.max(0,$-1)]),L.fill(),L.save(),L.clip();for(let Le=0;Le<p;Le+=2){let Ke=(se[Le]-se[Math.min(p,Le+6)])/6,We=it(Ke*.095)*(.46+dt(Le)*.44);L.fillStyle="rgba(235,241,255,"+We+")",L.beginPath(),L.moveTo(Le,se[Le]),L.lineTo(Le+2,se[Le]),L.lineTo(Le-36,se[Le]+32+dt(Le)*30),L.fill()}!w&&!E&&Lt(L,I,M,p*.44,x*.205,y?"#e5f5ff9e":"#ffbc9666","#ffffff00"),L.restore()}let re=M+x*.052;L.fillStyle=ai(L,M,re,w?"#314361":y?"#bad8ed":"#9eaabd",w?"#13243b":y?"#7294a8":"#445d79"),L.fillRect(0,M,p,re-M+1),L.fillStyle=ai(L,re,x,...w?["#1b2d48","#0d192c","#050c17"]:y?["#acc1d0","#7a96aa","#354a60"]:["#5b728b","#293f5a","#101f35","#091426"]),L.fillRect(0,re,p,x),Lt(L,I,M,p*.258,x*.53,w?"#6595dc48":E?"#bfd8ff40":y?"#fff9e0aa":"#ffc7a875","#bfd7f000");for(let $=0;$<5e3;$++){let se=dt($+99),Me=p*dt($*5),Le=M+se*(x-M);L.fillStyle="rgba("+($%2?"224,238,255,":"5,15,25,")+(.017+dt($)*.065)+")",L.fillRect(Me,Le,1+dt($*13)*(se*7+2),.4+se*.5)}if(s!==v+u.weather||!u.probe){s=v+u.weather;for(let $=0;$<4;$++)a.save(),a.translate(192*$+($%2?192:0),0),a.scale($%2?-1:1,1),a.drawImage(n.canvas,0,0,192,256),a.restore();u.probe=a.getImageData(0,0,768,256).data}if(!r||r.canvas.width!==p*2||r.canvas.height!==x){r=qc(p*2,x);for(let $=0;$<450;$++){let se=dt($*3)*p*2,Me=(.12+.25*dt(Math.floor($/18))+.021*Xc(se*.012)+.021*dt($))*x;Lt(r,se,Me,(.015+.13*dt($+4))*p,(.002+.014*dt($*8))*x,"#f9d7ca1c","#ffd6c000")}}}let H=e;H.drawImage(n.canvas,0,0,p,x);let G=Lr(d*.004+b*.12)*p;H.globalAlpha=w?.22:E?.96:.59,H.drawImage(r.canvas,-G,0),H.globalAlpha=1;for(let L=0;L<870;L++){let K=dt(L*4),k=dt(L),re=Lr(k+d*(.002+.003*K))*p,$=M+x*K*.052,se=Math.cos(d*(.73+dt(L+6))+L*23)*.5+.5;H.fillStyle="rgba(220,240,255,"+se*.22+")",H.fillRect(re,$,2+k*23,.62)}if(!E)for(let L=0;L<225;L++){let K=dt(L),k=I+Math.sin(L*231.7+d*.33)*p*(.007+.071*K)*dt(L*3),re=M+K*x*.16;H.fillStyle="rgba(255,244,221,"+(1-K)*(.45+.35*Math.sin(L+d*1.2))+")",H.fillRect(k,re,1+K*21,1)}if(_<1&&m<.55){H.globalAlpha=(1-_)*it((.55-m)*5);for(let[L,K,k,re,$]of[[0,0,3.44,1.62,.81],[0,0,2.9,1.29,.93],[0,0,2.45,1.05,.97],...[-1.51,1.495].flatMap(se=>[-.85,.85].map(Me=>[se,Me,.58,.32,1]))]){let[se,Me]=zt(c,L,0,K),[Le,Ke]=zt(c,L+k,0,K),[We,J]=zt(c,L,0,K+re);H.save(),H.transform(Le-se,Ke-Me,We-se,J-Me,se,Me),Lt(H,0,0,1,1,"rgba(0,5,12,"+$+")","#01061100"),H.restore()}H.globalAlpha=1}}}function Ux(i,e,t,n,r,s){let a=n.time===0,o=n.time===2,f=n.weather!=="clear",c=it(zt(s,-140,0,-0)[1],t*.08,t*.55)+t*.056;if(i.save(),i.fillStyle=ai(i,0,c,...f?["#263047","#788fa1","#d5e4f5"]:o?["#040917","#0a2441","#1d4b64"]:a?["#3170ae","#86b9de","#ebf7ff"]:["#362e59","#836980","#f8b084","#ffdfb6"]),i.fillRect(0,0,e,c),o&&!f){for(let u=0;u<330;u++){let d=u/330,h=c*(.51+.115*Math.sin(8*d+r*.15)+.139*Math.cos(13*d-r*.1)),g=e*d;i.fillStyle=ai(i,.02,h+c*.14,"#25d2ff00","#35eed817","#31fbd450","#31fbd400"),i.fillRect(g,0,e/325,h+c*.14)}for(let u=0;u<200;u++)i.fillStyle="#eaf5ffc0",i.fillRect(dt(u)*e,dt(5*u+3)*c,1,1)}!o&&!f&&(Lt(i,e*.737,c*.61,e*.26,t*.28,a?"#fffffdbf":"#ffdcbfce","#ffeecc00"),i.fillStyle="#fff7e0",i.beginPath(),i.arc(e*.737,c*.63,t*.019,0,Ae*2),i.fill()),i.fillStyle=ai(i,c,t,o?"#1a374b":a?"#a3bdd5":"#6a6a85","#192d48","#0c1524"),i.fillRect(0,c-1,e,t);for(let u=0;u<3;u++)for(let d=0;d<90;d++){let h=Lr((d+dt(d*53+u*173)*.62)/90+r*29e-5*(u+1)),g=h*e,_=c*(.83+.062*u),m=(.011+.019*dt(d+7))*e,p=t*(.025+.137*dt(29*d+u))*(.34+.66*Math.abs(h-.5)*2);if(i.globalAlpha=.46+u*.21,i.fillStyle=[a?"#92aabc":"#586484",a?"#708eac":"#38475e",a?"#557794":"#24334b"][u],i.fillRect(g,_-p,m,p+t*.42),i.fillStyle=a?"#c6def68c":"#93cbf366",i.fillRect(g,_-p,m*.084,p),!a)for(let x=1;x<(p+.069*t)/(t*.007);x++)dt(x*d+u)<.51&&(i.fillStyle=x%3?"#c1eaff85":"#ffce9c97",i.fillRect(g+m*.15,_-p+x*t*.007,m*.72,t*.0018))}i.globalAlpha=1,i.fillStyle=ai(i,c*.88,c+.26*t,"#182b4300","#192d48e8","#192d48"),i.fillRect(0,c*.88,e,t),i.restore()}function Rd(i,e){let t=new Worker("./trace.js"),n=i.getContext("2d"),r=0,s="",a,o=!1;return t.onmessage=({data:f})=>{f.id===r&&(o=!1,i.width=f.w,i.height=f.h,n.putImageData(new ImageData(f.pixels,f.w,f.h),0,0),i.style.transition="opacity .32s",i.style.opacity=1)},(f,l,c,u)=>{clearTimeout(a),r++,o&&(t.postMessage({cancel:!0,id:r}),o=!1),i.style.transition="none",i.style.opacity=0,!(!c||!l.rt)&&(a=setTimeout(()=>{let d=[u,...e.doors.map(G=>G.t),e.hatch.rotation.z].join("/"),h=d!==s,g=0,_=0,m=[];e.root.traverseVisible(G=>{G.isMesh&&(m.push(G),g+=G.geometry.attributes.position.count,_+=G.geometry.index.count)});let p=h?new Float32Array(g*7):null,x=h?new Uint32Array(_):null,A=new Float32Array(m.length*9),v=0,w=0,y=bt(),E=new qe,P=new Int32Array(A.buffer),b=h?new Int32Array(p.buffer):null;m.forEach((G,L)=>{let K=G.geometry,k=K.attributes.position,re=K.attributes.normal,{hex:$,finish:se}=G.material.userData;if(A.set(Xo($),L*9),P[L*9+3]=Wo(se),!!h){for(let Me of K.index.array)x[w++]=v+Me;E.getNormalMatrix(G.matrixWorld);for(let Me=0;Me<k.count;Me++,v++)y.fromBufferAttribute(k,Me).applyMatrix4(G.matrixWorld).toArray(p,v*7),y.fromBufferAttribute(re,Me).applyMatrix3(E).normalize().toArray(p,v*7+3),b[v*7+6]=L}}),s=d;let M=Math.min(u?730:980,Math.ceil(innerWidth*devicePixelRatio),Math.ceil(910*Math.sqrt(f.aspect))),I=Math.round(M/f.aspect),D=Math.tan(f.fov*Math.PI/360),O=(G,L,K)=>bt(G,L,K).applyQuaternion(f.quaternion).toArray(),H=[...f.position.toArray(),...O(0,0,-1),...O(f.aspect*D,0,0),...O(0,D,0),l.gloss/100,l.sun,+l.studio,+l.lamps,+u];o=!0,t.postMessage({vertices:p,indices:x,table:A,w:M,h:I,id:r,camera:H},h?[p.buffer,x.buffer,A.buffer]:[A.buffer])},85))}}var Yc=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}]];var qo=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var $c=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Jc=[["path",{d:"M20 6 9 17l-5-5"}]];var Zc=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var Yo=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];var $o=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];var Jo=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Qi=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var jc=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];var Zo=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1"}]];var Kc=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];var Qc=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var ef=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var jo=[["path",{d:"M5 12h14"}]];var tf=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var nf=[["circle",{cx:"8",cy:"18",r:"4"}],["path",{d:"M12 18V2l7 4"}]];var rf=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]];var sf=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];var af=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var of=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Ur=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var lf=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];var Ko=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];var cf=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];var Qo=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];var el=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var ff=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];var uf=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];var df=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];var tl=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Hn=(i,e=24)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">'+(typeof i=="string"?i:i.map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join(""))+"</svg>",Fx='<path d="M2 16v-4l3-1 4-4h6l3 5h3l1 4h-2M6 16h10M4 16H2M17 8l3-4h3"/><circle cx="5" cy="16" r="2"/><circle cx="18" cy="16" r="2"/>',Nx='<path d="M13 5q-3 7 0 14c6 0 9-3 9-7s-3-7-9-7ZM2 8l6-1M2 13l5-1M2 18l6-1"/>',Bx='<path d="m3 21 5-18m8 0 5 18M12 3v3m0 4v4m0 4v3"/>',Ox='<path d="M3 19V9l6-5h12v15zM3 11h18m-6 3h3"/>',zx='<svg viewBox="0 0 49 31" width="43" height="30" fill="currentColor"><path d="M0 29 21 2h6L12 29zM28 4l21 25H37L26 9zM17 29l7-13 7 13-7-4z"/></svg>';var kx='<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2.2"/><path d="M3 10c6-1 12-1 18 0m-18 2q7 0 7 9m11-9q-7 0-7 9"/>',rt=(i,e,t,n="",r)=>'<button type="button" data-do="'+i+'" aria-label="'+t+'" title="'+t+'" class="'+n+'">'+(e?Hn(e,r):"")+"<span>"+t+"</span></button>",hf=[["#8998ac","\u6DB2\u6001\u949B"],["#4789dd","\u6781\u5149\u84DD"],["#dae2ec","\u4E91\u6BCD\u767D"],["#78889f","\u661F\u949B\u94F6"],["#242938","\u66DC\u77F3\u9ED1"],["#bb263f","\u8D64\u971E\u7EA2"],["#9479c5","\u66AE\u5149\u7D2B"],["#378b85","\u677E\u77F3\u9752"]],Pd=[el,Zc,Qo],Id=[el,ff,tf];function Dd(i,e){let t=o=>document.querySelector(o);t("main").innerHTML='<header><div class="brand">'+zx+' AERIS <b>S7</b></div><div class="status"></div></header><section id="stats"></section><aside></aside><section id="info"></section><div id="markers"></div><div id="hint"></div><div id="bottom"><section id="panel"></section><nav></nav></div><div id="pop"></div><div id="toast" role="status"></div>';let n=()=>{t("#clock")&&(t("#clock").textContent=new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1}))};setInterval(n,5e3);let r;function s(o){let f=t("#toast");f.textContent=o,f.className="show",clearTimeout(r),r=setTimeout(()=>f.className="",1800)}function a(){let o=i.page==="sr",f=["inside","ac"].includes(i.page),l=i.page==="doors",c=i.page;t(".status").innerHTML=(o?"":rt("swap",i.studio?Qi:Yo,i.studio?"\u5149\u5F71\u5C55\u5385":"\u5C71\u95F4\u6E56\u7554","placebtn",18))+rt("weather",i.weather==="clear"?Id[i.time]:Pd[["clear","rain","snow"].indexOf(i.weather)],(i.weather==="snow"?-3:i.weather==="rain"?16:[26,23,18][i.time])+"\xB0C","weather",21)+Hn(Yc,18)+Hn(uf,19)+Hn(cf,19)+'<time id="clock"></time>'+rt("full",document.fullscreenElement?ef:Qc,"\u5168\u5C4F","icon",20),n(),t("#stats").innerHTML=f||i.detail?"":o?'<div class="distance"><strong id="speed">0</strong> km/h</div><div class="energy"><b>D</b> <em>SR \u6A21\u62DF\u884C\u9A76</em></div>':'<div class="distance"><strong>526</strong> km</div><div class="energy"><i></i>86% <u></u><b>P</b> \u5DF2\u9A7B\u8F66</div>',t("#info").innerHTML=o?'<div class="navinfo">'+Hn(rf,27)+'<div><strong id="journey">\u6CBF\u5F53\u524D\u8F66\u9053\u76F4\u884C</strong><small id="lane"></small></div></div>':"",t("aside").innerHTML=o?rt("angle",Qi,"\u5207\u6362\u89C6\u89D2","round icon")+rt("pause",i.paused?of:af,i.paused?"\u7EE7\u7EED":"\u6682\u505C","round icon"):f?rt("center",Jo,"\u89C6\u89D2\u590D\u4F4D","round icon"):rt("lock",i.lock?Kc:Zo,i.lock?"\u89E3\u9501":"\u9501\u8F66","round icon "+(i.lock?"on":""))+rt("lamps",Nx,"\u8F66\u706F","round icon "+(i.lamps?"on":""))+rt("trunk",Fx,"\u540E\u5907\u7BB1","round icon "+(i.trunk?"on":""))+(c==="home"?rt("detail",qo,["\u7EC6\u8282\u7279\u5199","\u67E5\u770B\u524D\u706F","\u8FD4\u56DE\u5168\u8F66"][i.detail],"round icon "+(i.detail?"on":"")):"")+rt("center",Jo,"\u89C6\u89D2\u590D\u4F4D","round icon"),t("#hint").innerHTML=i.detail?Hn(qo,19)+(i.detail===1?" \u8F6E\u6BC2 \xB7 \u518D\u6B21\u70B9\u51FB\u76F8\u673A\u67E5\u770B\u524D\u706F":" \u524D\u706F \xB7 \u518D\u6B21\u70B9\u51FB\u76F8\u673A\u8FD4\u56DE\u5168\u8F66"):c==="home"?Hn(Ko,19)+" \u62D6\u52A8\u65CB\u8F6C \xB7 \u70B9\u51FB\u8F66\u95E8\u5F00\u5408":"",t("nav").innerHTML=[["home",$c,"\u603B\u89C8"],["doors",Ox,"\u8F66\u63A7"],["inside",kx,"\u5EA7\u8231"],["paint",sf,"\u8F66\u6F06"],["sr",Bx,"\u884C\u8F66 SR"]].map(([d,h,g])=>rt(d,h,g,c===d?"selected":"",26)).join("")+'<u></u><div class="temp">'+rt("minus",jo,"\u964D\u4F4E\u6E29\u5EA6","icon",19)+rt("ac",$o,i.temp+"\xB0","air "+(c==="ac"?"selected":""),25)+rt("plus",Ur,"\u5347\u9AD8\u6E29\u5EA6","icon",19)+"</div>";let u="";l&&(u='<div class="line doors">'+["\u5DE6\u524D\u95E8","\u5DE6\u540E\u95E8","\u53F3\u524D\u95E8","\u53F3\u540E\u95E8","\u540E\u5907\u7BB1","\u5168\u90E8\u5173\u95ED"].map((d,h)=>rt(h===5?"shut":h===4?"trunk":"d"+h,null,d,(h===4?i.trunk:i.doors[h])?"active":"")).join("")+"</div>"),c==="paint"&&(u='<div class="line paints"><span>'+(hf.find(d=>d[0]===i.color)?.[1]||"\u81EA\u5B9A\u4E49")+"</span>"+hf.map(([d,h],g)=>'<button aria-label="'+h+'" title="'+h+'" style="--color:'+d+'" data-do="c'+g+'" class="swatch '+(d===i.color?"chosen":"")+'">'+(d===i.color?Hn(Jc,17):"")+"</button>").join("")+'<label class="swatch custom">'+Hn(Ur,17)+'<input type="color" aria-label="\u81EA\u5B9A\u4E49\u8F66\u6F06" value="'+i.color+'"></label><label class="gloss">\u5149\u6CFD<input aria-label="\u8F66\u6F06\u5149\u6CFD\u5EA6" type="range" min="0" max="100" value="'+i.gloss+'"></label></div>'),f&&c==="inside"&&(u='<div class="line">'+["\u4E3B\u9A7E","\u4E2D\u63A7","\u526F\u9A7E"].map((d,h)=>rt("seat"+h,null,d,i.seat===h?"active":"")).join("")+rt("ambient",jc,"\u6C1B\u56F4\u706F",i.ambient!==4?"on":"",18)+rt("ac",$o,"\u7A7A\u8C03",i.power?"on":"",19)+"</div>"),c==="ac"&&(u='<div class="climate-sheet"><div class="climate-readout"><strong>'+i.temp+"\xB0</strong><span>\u5EA7\u8231\u7A7A\u8C03<br><small>"+(i.power?(i.cool?"\u51B7\u98CE":"\u6696\u98CE")+" \xB7 "+i.fan+" \u6863":"\u5DF2\u5173\u95ED")+'</small></span></div><div class="line climate">'+rt("power",lf,"\u7A7A\u8C03\u5F00\u5173","icon "+(i.power?"on":""),23)+rt("cool",Qo,"\u5236\u51B7",i.cool&&i.power?"on":"",18)+"<u></u>"+rt("down",jo,"\u51CF\u5C0F\u98CE\u91CF","icon",17)+"<span>"+Hn(df,21)+" "+(i.power?i.fan:0)+" \u6863</span>"+rt("up",Ur,"\u589E\u5927\u98CE\u91CF","icon",17)+rt("auto",null,"\u81EA\u52A8",i.auto&&i.power?"active":"")+"</div></div>"),o&&(u='<div class="line drivebar">'+["\u57CE\u5E02\u8DEF\u53E3","\u9AD8\u901F\u5DE1\u822A"].map((d,h)=>rt("road"+h,null,d,i.road===h?"active":"")).join("")+"<u></u>"+rt("angle",Qi,["\u8DDF\u968F","\u4FEF\u89C6","\u81EA\u7531"][i.angle],"",18)+"<u></u>"+rt("music",nf,i.music?"\u5173\u95ED\u97F3\u4E50":"\u97F3\u4E50",i.music?"on":"",18)+"</div>"),t("#panel").innerHTML=u,t("#pop").innerHTML=i.pop?'<div class="row"><strong>\u573A\u666F\u8BBE\u7F6E</strong>'+rt("weather",tl,"\u5173\u95ED","icon",18)+"</div>"+(o?"":'<div class="row place">'+rt("studio",Qi,"\u5149\u5F71\u5C55\u5385",i.studio?"active":"",18)+rt("lake",Yo,"\u5C71\u95F4\u6E56\u7554",i.studio?"":"active",18)+"</div>")+'<h4>\u65F6\u6BB5</h4><div class="row">'+["\u767D\u663C","\u9EC4\u660F","\u591C\u665A"].map((d,h)=>rt("t"+h,Id[h],d,h===i.time?"active":"",18)).join("")+'</div><h4>\u5929\u6C14</h4><div class="row">'+["\u6674\u6717","\u4E0B\u96E8","\u4E0B\u96EA"].map((d,h)=>rt("w"+h,Pd[h],d,i.weather===["clear","rain","snow"][h]?"active":"",18)).join("")+"</div>"+(o?"":'<div class="row rt"><span>\u5149\u8FFD\u53CD\u5C04\u4E0E\u73AF\u5883\u906E\u853D</span><button aria-label="\u5149\u8FFD\u53CD\u5C04" role="switch" aria-checked="'+i.rt+'" data-do="rt"></button></div>'):"",t("#markers").innerHTML=l?[0,1,2,3].map(d=>rt("d"+d,i.doors[d]?tl:Ur,["\u5DE6\u524D\u95E8","\u5DE6\u540E\u95E8","\u53F3\u524D\u95E8","\u53F3\u540E\u95E8"][d],"pin icon",15)).join(""):""}return document.addEventListener("click",o=>{let f=o.target.closest("[data-do]")?.dataset.do;if(f){if(f==="full"){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen({navigationUI:"hide"}).then(async()=>{try{await screen.orientation.lock("landscape")}catch{innerWidth<innerHeight&&s("\u8BF7\u5C06\u8BBE\u5907\u6A2A\u653E")}}).catch(()=>s("\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u5168\u5C4F\u6A21\u5F0F")):s("\u8BF7\u5C06\u8BBE\u5907\u6A2A\u653E\u5E76\u4F7F\u7528\u6D4F\u89C8\u5668\u5168\u5C4F\u6A21\u5F0F");return}/^c\d/.test(f)&&(i.color=hf[Number(f[1])][0]),e(f)}}),document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)try{screen.orientation.unlock()}catch{}a()}),document.addEventListener("input",o=>{o.target.type==="range"?(i.gloss=Number(o.target.value),e("gloss")):o.target.type==="color"&&(i.color=o.target.value,e("custom"))}),document.addEventListener("change",o=>{o.target.type==="color"&&a()}),a(),{toast:s,update:a}}var Pt=ye("#162434","road"),Ts=ye("#101b2a","road"),li=ye("#a5bed2","road"),nl=ye("#23334a","srglass"),Nr=ye("#658199","road"),oi=ye("#fd4854","lit"),ws=ye("#e6fbff","lit"),Ld=ye("#ffa53a","lit"),Vx=ye("#17202c","rubber"),Hx=["#b3cde5","#8aaccc","#c6d5dd","#89a3ba"],Fr=(i,e,t,n,r,s,a,o=24)=>{let f=Mn(i,new Bn(s,s,a,o),e,t,n,r);return f.rotation.x=Ae/2,f},Gx=i=>new Mi(i.map(e=>bt(...e)),!1,"catmullrom",.44);function Es(i,e,t){for(let[n,r]of[[1,ye("#253951","road")],[.91,ye("#1d3046","road")],[.83,ye("#142337","road")]])Fe(i,r,24,1,(s,a)=>{let o=s*2*Ae,f=l=>Math.sign(l)*Math.pow(Math.abs(l),.54);return[f(Math.cos(o))*e*.536*a*n,.0015+(1-n)*.031,f(Math.sin(o))*t*.618*a*n]})}function Ud(i,e,t,n,r){let s=Math.sign(t),a=ct(i,e,n,t);if(Fr(a,Vx,0,0,0,n,.208,r?36:16),Fr(a,Pt,0,0,s*.108,n*.771,.013),Fr(a,r?Nr:li,0,0,s*.116,n*.683,.008),r){Fr(a,Ts,0,0,s*.123,n*.595,.009);for(let o=0;o<7;o++)Fe(a,li,4,1,(f,l)=>{let c=o*2*Ae/7+f*.31+l*(.426-.255*f);return[Math.cos(c)*n*(.14+f*.53),Math.sin(c)*n*(.14+f*.53),s*(.132+.013*Math.sin(Ae*f))]});Fr(a,Pt,0,0,s*.136,n*.177,.027,10),Fr(a,li,0,0,s*.153,n*.097,.005,10),a.name="axle",Dt(a)}else a.children.slice().forEach(o=>i.attach(o)),i.remove(a)}function Wx(i,e,t,n){let r=t?2.37:2.29,s=t?.975:.926,a=t?1.03:.927,o=t?.377:.345,f=t?1.475:1.419,l=x=>s-.119*Math.pow(Math.abs(x)/r,6)+.023*Math.exp(-(((Math.abs(x)-f)/.5)**2)),c=x=>a+.056*x/r-.116*Math.max(0,-x/r)**4,u=x=>{let A=Math.abs(Math.abs(x)-f),v=o+.033;return A<v?o+Math.sqrt(v*v-A*A):Math.max(.177,o-3*(A-v))},d=n?88:32;for(let x of[-1,1]){let A=(v,w)=>[v,Ce(u(v),c(v),w),x*(l(v)+.024*Math.sin(Ae*w)-.02*(1-w)**7)];if(Fe(i,e,d,n?9:3,(v,w)=>A((2*v-1)*r,w)),n){for(let v of[-f,f])Je(i,t?Pt:e,.014,28,w=>{let y=Ae*w,E=v+(o+.037)*Math.cos(y);return[E,o+(o+.037)*Math.sin(y),x*(l(E)+.006)]}),Fe(i,Ts,22,1,(w,y)=>[v+(o+.031)*Math.cos(Ae*w),o+(o+.031)*Math.sin(Ae*w),x*(s-.255*y)]);Je(i,Pt,.028,10,v=>A(Ce(-.984,.984,v),.024));for(let v of[-.992,.135,1.031])Je(i,Pt,.0042,9,w=>A(v,w));for(let v of[-.021,.859])j(i,li,v,c(v)-.133,x*(l(v)+.024),.145,.021,.017);j(i,Pt,-.887,a+.066,x*(s+.039),.136,.049,.185,.023),j(i,e,-.903,a+.087,x*(s+.044),.135,.044,.183,.021),j(i,ws,-.975,a+.08,x*(s+.07),.008,.012,.096)}}j(i,Pt,0,.242,0,r*1.96,.164,s*1.61);let h=-1.34,g=t?2.169:1.963;for(let[x,A]of[[-r,h],[g,r]])Fe(i,e,n?14:5,n?18:6,(v,w)=>{let y=Ce(x,A,v),E=2*w-1;return[y,c(y)+.041*(1-E**4),l(y)*E]});let _=Gx([[h,0,0],[-.94,.279,.085],[-.5,t?.571:.43,.144],[-.23,t?.659:.493,.155],[.374,t?.683:.509,.159],[.929,t?.669:.466,.154],[t?1.59:1.28,t?.633:.367,.136],[t?1.941:1.589,t?.517:.195,.084],[g,0,0]]),m=(x,A,v)=>{let{x:w,y,z:E}=_.getPoint(x);return[w,c(w)+A*y,v*(l(w)-A*E)]},p=(x,A)=>{let[v,w,y]=m(x,1,1);return[v,w+.041*(1-A**4),y*A]};for(let[x,A,v]of[[0,.309,nl],[.309,t?.834:.657,e],[t?.834:.657,1,nl]])Fe(i,v,n?20:7,n?14:6,(w,y)=>p(Ce(x,A,w),2*y-1));for(let x of[-1,1]){Fe(i,nl,n?44:17,n?7:2,(A,v)=>m(A,v,x));for(let[A,v,w]of[[0,.088,e],[.424,.456,Pt],[t?.822:.781,1,e]])Fe(i,w,n?10:4,5,(y,E)=>{let P=m(Ce(A,v,y),E,x);return P[2]+=x*.007,P});Je(i,e,.025,n?34:15,A=>m(A,1,x)),n&&(Je(i,li,.006,34,A=>m(A,0,x)),t&&Je(i,Nr,.019,22,A=>{let v=p(.305+.526*A,.872*x);return v[1]+=.022,v}))}for(let x of[-1,1]){let A=x*r,v=x===-1,w=(P,b,M=0)=>[A+x*(.103*(1-P**4)+M),b,P*l(A)];Fe(i,e,n?26:10,5,(P,b)=>w(2*P-1,Ce(.181,c(A)+.041*(1-(2*P-1)**4),b)));let y=(P,b,M,I,D,O)=>Fe(i,D,n?16:6,1,(H,G)=>w(Ce(P,b,H),M+I*G+.036*Ce(P,b,H)**2,O)),E=c(A)-.188;y(-.969,.969,.202,.092,Pt,.009),y(-.993,.993,E,.126,Pt,.012),y(-.942,.942,E+.077,.02,v?ws:oi,.02);for(let P of[-1,1])if(y(.51*P,.968*P,E+.02,.043,v?ws:oi,.023),n&&(y(.755*P,.95*P,.339,.018,v?ws:oi,.015),!v))for(let b=0;b<6;b++)y(P*(.577+b*.061),P*(.605+b*.061),E+.025,.062,oi,.026);j(i,Ts,A+x*.113,.454,0,.019,.137,.476),j(i,Nr,A+x*.126,.463,0,.007,.086,.389),!v&&n&&(j(i,li,A+x*.13,E+.054,0,.019,.055,.079),t&&j(i,e,1.925,1.665,0,.191,.05,1.527,.021))}for(let x of[-f,f])for(let A of[-1,1])Ud(i,x,A*(s-.078),o,n);Es(i,r*2,2*s)}function Xx(i,e,t){j(i,Pt,0,.496,0,6.49,.33,1.948),j(i,e,-2.439,1.332,0,1.625,1.945,2.01,t?.115:0),j(i,nl,-2.473,1.798,0,1.613,.701,2.029,t?.08:0),j(i,e,-2.26,2.374,0,1.31,.372,1.941,t?.16:0),j(i,e,.962,1.891,0,4.984,2.206,2.129,t?.053:0),j(i,Pt,3.459,1.884,0,.043,2.076,2.035),j(i,Nr,3.406,.396,0,.156,.146,2.095);for(let n of[-1,1]){if(j(i,e,3.488,1.884,n*.495,.021,2.012,.963),j(i,Pt,-2.893,1.579,n*1.14,.154,.292,.109),j(i,oi,3.495,.61,.77*n,.051,.11,.414),j(i,ws,-3.262,.89,n*.73,.033,.111,.426),j(i,oi,3.506,2.816,n*.872,.033,.063,.13),t){for(let r=0;r<21;r++)j(i,li,-1.421+r*.235,1.895,n*1.067,.024,2.118,.023);for(let r=0;r<6;r++)j(i,Ld,-1.31+r*.895,.835,n*1.079,.149,.044,.025);for(let r of[1.143,1.903,2.615])j(i,Nr,3.516,r,n*.904,.041,.091,.197);for(let r of[.192,.689])j(i,Nr,3.509,1.882,r*n,.04,1.96,.033);j(i,Pt,3.535,1.396,n*.414,.022,.068,.539),j(i,oi,3.503,.943,n*.508,.014,.053,.896),j(i,li,.027,.583,n*1.013,2.75,.127,.078)}for(let r of[-2.437,1.886,2.786])Ud(i,r,n*.917,.417,t)}Es(i,6.97,2.123)}function Fd(i){let e=new Map;return function(n,r){let s=n+"-"+r%4;if(!e.has(s)){let c=[!0,!1].map(u=>{let d=new En,h=ye(Hx[r%4],"srpaint");return n==="truck"?Xx(d,h,u):Wx(d,h,n==="suv",u),Dt(d),d});e.set(s,c)}let a=ct(i),[o,f]=e.get(s).map(c=>c.clone());a.add(o,f),a.userData.type=n;let l=o.children.filter(c=>c.name==="axle");return a.userData.refresh=(c,u)=>{let d=Math.abs(a.position.x)<(o.visible?33:29);if(o.visible=d,f.visible=!d,d)for(let h of l)h.rotation.z=c/h.position.y;for(let h of(d?o:f).children)(h.name==="stop"||h.material===oi)&&(h.name="stop",h.material=u?ye("#ff2541","lit"):oi)},a}}function Nd(i){let e=ye("#ff6221","road"),t=ye("#f4f4f1","lit"),n=ye("#ffb638","road"),r=[];function s(a,o,f,l,c,u,d,h){return Mn(a,new Bn(u,d,h,18),o,f,l,c)}for(let a of[-1,1]){let o=ct(i,0,0,a*5.89);for(let f=0;f<6;f++){let l=ct(o,f*2.09,0,-a*.119);j(l,Ts,0,.024,0,.459,.044,.459),j(l,e,0,.058,0,.393,.035,.393);for(let[c,u,d]of[[0,.29,e],[.29,.452,t],[.452,.619,e],[.619,.761,t],[.761,1,e]])s(l,d,0,.071+.343*(c+u),0,.172-.127*u,.172-.127*c,.686*(u-c));s(l,e,0,.757,0,.052,.052,.018),s(l,Pt,0,.768,0,.031,.031,.003),Es(l,.55,.49),Dt(l)}for(let f=0;f<4;f++){let l=ct(o,-1.716-f*2.02,0,0);j(l,Pt,0,.061,0,1.94,.116,.546),j(l,e,0,.183,0,1.963,.211,.531),j(l,e,0,.474,0,1.946,.524,.294),j(l,t,0,.74,0,1.95,.073,.337);for(let c=0;c<6;c++)Fe(l,t,1,1,(u,d)=>[-.921+c*.303+.153*u+.118*d,.304+d*.373,-a*.151]);for(let c of[-.756,.756])j(l,Ts,c,.581,0,.179,.079,.32);if(f===0){s(l,Pt,0,.952,0,.032,.032,.393),j(l,Pt,0,1.209,0,.104,.523,.59);for(let c of[-1,1])j(l,n,.069,1.21+c*.076,0,.027,.074,.379).rotation.x=-a*c*.497;s(l,Ld,0,1.534,0,.082,.091,.134)}Es(l,1.97,.531),Dt(l)}r.push({g:o,e:a})}return(a,o,f)=>{for(let{g:l,e:c}of r){let u=c>0?16:54,d=((a-u+28)%85+85)%85-28;l.position.x=d,l.visible=d<17&&(o||Math.abs(f+d)>21)}}}function Bd(i,e){let t=ct(i,7+e*.46,0,e*6.3),n=ye(e>0?"#68dcde":"#f5ad52","road"),r=ye("#deb493","road"),s=ye("#364b68","road");t.rotation.y=e>0?Ae:0;function a(f,l,c,u,d,h,g,_){Mn(f,new Hi(1,12,9),l,c,u,d).scale.set(h,g,_)}a(t,r,0,1.592,.019,.112,.146,.116),a(t,Pt,0,1.661,-.009,.117,.098,.118),a(t,r,0,1.464,0,.067,.09,.065),a(t,n,0,1.197,0,.211,.338,.132),a(t,s,0,.929,-.007,.176,.128,.124),j(t,Pt,0,1.19,-.137,.282,.368,.125,.05);for(let f of[-1,1])Je(t,Pt,.018,9,l=>[f*.137,1.365+.053*Math.sin(l*Ae)-.254*l*l,-.158+.255*l]);Es(t,.55,.63);let o=[];for(let f of[-1,1]){let l=ct(t,f*.093,.929,0),c=ct(l,0,-.436,0),u=ct(t,f*.209,1.382,0);a(l,s,0,-.209,0,.085,.265,.094),a(c,s,0,-.192,-.012,.064,.246,.069),j(c,li,0,-.438,.04,.131,.087,.247,.041),a(u,n,0,-.144,0,.066,.193,.071),a(u,n,0,-.405,.057,.053,.167,.06),a(u,r,0,-.563,.094,.044,.069,.047),Dt(l),Dt(u),Dt(c),o.push({leg:l,knee:c,arm:u,e:f})}return Dt(t),{g:t,side:e,limbs:o}}var pf=(i,e)=>(i%e+e)%e;function Od(i,e){let t=[],n=ct(i),r=ct(n),s=ct(n),a=ct(n),o=ct(n),f=ct(n),l=ye("#34425a","asphalt"),c=ye("#c2dcfa","road"),u=ye("#819bb8","road"),d=ye("#7186a5","road"),h=ye("#6cddff","road"),g=ye("#162537","road"),_=ye("#1485dc","lit"),m=ye("#deefff","lit"),p=ye("#ff4b50","lit"),x=ye("#41ffca","lit"),A=ye("#55718d","city"),v=ye("#3f5876","city"),w=ye("#8fb3d5","city"),y=0,E=0,P=0,b=0,M=0,I=0,D=0;function O(z,te,ie,he,Ge,R,Xe){Fe(z,te,Math.max(1,Math.floor(R/4)),1,(Pe,oe)=>[ie+(Pe-.5)*R,he,Ge+(oe-.5)*Xe])}for(let z=-1;z<=1;z++)O(r,l,-52,-.037,z*4.36,176,4.369);for(let z of[-1,1]){O(r,u,-52,-.021,z*6.44,176,.173),O(r,g,-52,-.023,z*6.29,176,.092);for(let te=-7;te<30;te++){let ie=-te*5;j(o,u,ie,.301,z*6.32,5.009,.218,.119),j(o,d,ie,.596,z*6.32,5.009,.078,.09),j(o,m,ie,.568,z*6.251,.23,.05,.034)}}for(let z of[-1,1])for(let te=0;te<6;te++)O(s,l,-52,-.04,z*(9+5*te),176,5.01);for(let z=0;z<3;z++)Fe(r,z===0?ye("#1c3045","road"):g,36,1,(te,ie)=>{let he=2*Ae*te,Ge=R=>Math.sign(R)*Math.pow(Math.abs(R),.62);return[Ge(Math.cos(he))*ie*(2.97-z*.24),.001+z*.003,Ge(Math.sin(he))*ie*(1.338-.135*z)]});for(let z of[-1,1])O(r,c,-53,-.016,z*5.4,172,.11),O(r,u,-53,-.028,z*6.7,172,.043);for(let z=-5;z<=36;z++)for(let te of[-1,1])O(f,c,-z*5,-.014,te*1.8,2.83,.097),j(f,u,-z*5,.286,te*6.32,.12,.64,.13);for(let z=-2;z<=12;z++)for(let te of[-1,1]){let ie=3+Math.abs(Math.sin(z*73+te*35))*10,he=(17+Math.sin(z*7+te))*te,Ge=-z*11,R=ct(n);j(R,z%2?v:A,Ge,ie*.5,he,8,ie,7);for(let Xe=1;Xe<ie;Xe+=2)j(R,w,Ge,Xe,he-te*3.51,7.95,.04,.05);for(let Xe of[-3.9,0,3.9])j(R,w,Ge+Xe,ie/2,he-te*3.51,.037,ie,.038);j(R,u,Ge,1.9,te*7.25,.065,3.8,.065),j(R,u,Ge,3.8,te*6.845,.09,.06,.885),j(R,m,Ge,3.76,te*6.55,.14,.04,.46),Dt(R),t.push({row:R,x:Ge})}let H=Fe(n,ye("#35c9ee","lit"),1,287,(z,te)=>[z,.02,te]),G=H.geometry,L=[];for(let z=0;z<144;z++){let te=z*4;L.push(te,te+1,te+2,te+2,te+1,te+3)}G.setIndex(L),H.frustumCulled=!1;function K(){let z=e.music?Pf():null;if(H.visible=!!z||e.music&&e.paused,!z)return;let te=G.attributes.position;for(let ie=0;ie<144;ie++){let he=z[1+Math.floor(15*(1-Math.abs(ie%36/18-1)))]/255;for(let Ge=0;Ge<4;Ge++){let R=ie*Ae/72+(Ge>1?.017:0),Xe=Ge%2?1.031+.173*he:1;te.setXYZ(4*ie+Ge,Math.cos(R)*2.935*Xe,.026,Math.sin(R)*1.956*Xe)}}te.needsUpdate=!0,G.computeVertexNormals()}let k=ct(n);O(k,_,-28,-.012,0,56,2.36);for(let z of[-1,1])O(k,ye("#46b7ff","lit"),-28,-.011,z*1.118,56,.077),O(k,ye("#2068b6","lit"),-28,-.008,z*1.223,56,.077);for(let z of[-1,1])O(k,h,-28,-.009,z*1.17,56,.046);for(let z=0;z<6;z++)for(let te of[-1,1])Fe(k,h,1,1,(ie,he)=>[-6-z*8+.48*ie+.21*he,-.005,te*ie*.62]);let re=[];O(a,l,0,-.011,0,17,128);for(let z=-8;z<=8;z++)for(let te of[-1,1])O(a,c,te*7,-.003,z*.64,2.6,.35);O(a,m,9,-.001,0,.21,10.8),j(a,u,-7.8,2.92,-6.5,.122,5.85,.12),j(a,u,-7.8,5.8,0,.16,.12,13);for(let z of[-3.6,0,3.6]){j(a,g,-7.68,5.33,z,.26,.615,1.68);for(let te=0;te<3;te++){let ie=Mn(a,new Bn(.181,.181,.072,16),g,-7.512,5.32,z+(te-1)*.52);ie.rotation.z=Ae/2,re.push({lamp:ie,i:te})}}let $=Fd(n),se=Nd(n),Me=["sedan","truck","suv","suv","sedan","sedan","suv","truck","sedan","suv","truck","sedan"].map($),Le=[$("sedan",0),$("suv",1)],Ke=[-1,1].map(z=>Bd(a,z));for(let z of[r,s,o,f,k])Dt(z);function We(){b=0,P=0,E=0}function J(z,te,ie){if(n.visible=te>.68,!n.visible)return;K();let he=e.road===1;P+=z,D=P%26;let Ge=D<8?11*D-.6875*D*D:D<13?44:D<18?44+1.1*(D-13)**2:71.5+(D-18)*11;b=he?P*24:Math.floor(P/26)*159.5+Ge,E=he?86:Math.round((D<8?11-1.375*D:D<13?0:D<18?2.2*(D-13):11)*3.6),M=56-Ge,I=D<12.5?0:D<21?2:1,y=he?Math.sin(P*.172+.143)*.00286:0,s.visible=!he,f.position.x=pf(b,5);for(let{row:oe,x:ue}of t)oe.position.x=pf(b-ue+27,165)-27+ue,oe.visible=!he&&Math.abs(ue+oe.position.x+M)>12.6,oe.scale.y=he?.42:1;a.visible=!he,o.visible=he,a.position.x=-M;for(let{lamp:oe,i:ue}of re)oe.material=ue===I?[p,ye("#ffd051","lit"),x][ue]:v;for(let oe=0;oe<Me.length;oe++){let ue=Me[oe],et=oe%2===0?-3.6:3.6,ge=-22-Math.floor((oe-3)/2)*14+Math.sin(oe+P*.35)*2;if(oe===0&&(ge=-24-5*Math.sin(P*.31),et=0),oe===1&&(ge=-6.5-3.8*Math.cos(P*.47),et=3.6),oe===2&&(ge=-5-5*Math.sin(P*.37),et=-3.6),he)oe===2&&(ge=-3.7+6.4*Math.sin(P*.31));else if(oe===0)ge=Ge-81-6.2*D;else{let ke=Math.floor((oe-1)/2),wt=-19.9+11.1*ke+(oe%2?0:4.7),mt=-41.82+ke*9.2+(oe%2?0:.46),C=Math.max(0,D-13-.42*ke),S=C<4?1.35*C*C:21.6+10.8*(C-4);ke<2?ge=Ge+Math.max(wt-D*9.6,mt)-S:ge=-78-(ke-2)*15+Ge-7*D}ue.visible=ge<14&&ge>-112,ue.position.set(ge,0,et),ue.visible&&ue.userData.refresh(b-ge,!he&&D>3&&D<13&&ge>-37)}se(b,he,M),Le.forEach((oe,ue)=>{oe.visible=!he&&D<12.3,oe.rotation.y=ue?Ae/2:-Ae/2,oe.position.set(-M+(ue?2:-2),0,(ue?1:-1)*(pf(D*6+ue*5,36)-18)),oe.userData.refresh(D*6,!1)});for(let{g:oe,side:ue,limbs:et}of Ke){oe.visible=D<14,oe.position.z=ue*Ce(6.4,-6.4,it((D-3)/8.7)),oe.position.x=7+ue*.46;for(let{leg:ge,knee:ke,arm:wt,e:mt}of et){let C=D>3&&D<11.7?Math.sin(D*7)*.35*mt:0;ge.rotation.x=C,ke.rotation.x=Math.max(0,mt*Math.cos(D*7))*(C?.39:0),wt.rotation.x=-C}}k.scale.x=he||M<0||I===2?1:it((M-8.8)/56,.045,1),n.position.y=0,n.scale.y=it((te-.68)/.32,.002,1);let R=document.querySelector("#journey"),Xe=document.querySelector("#lane");if(R&&Xe){let oe=M-9,ue=he?"\u6CBF\u9AD8\u67B6\u4E3B\u8DEF\u884C\u9A76":oe>0?E?Math.ceil(oe)+" m \xB7 \u524D\u65B9\u8DEF\u53E3":I===0?"\u7B49\u5F85\u7EFF\u706F":"\u7EFF\u706F\u901A\u884C":oe>-21?"\u76F4\u884C\u901A\u8FC7\u8DEF\u53E3":"\u6CBF\u5F53\u524D\u8F66\u9053\u76F4\u884C",et=he?"\u4E91\u6D77\u9AD8\u67B6  \xB7  \u4E2D\u95F4\u8F66\u9053":oe>0&&I===0?"\u6E56\u6EE8\u5927\u9053  \xB7  \u7EA2\u706F "+Math.ceil(12.5-D)+" s":"\u6E56\u6EE8\u5927\u9053  \xB7  \u76F4\u884C\u8F66\u9053";R.textContent!==ue&&(R.textContent=ue),Xe.textContent!==et&&(Xe.textContent=et)}let Pe=document.querySelector("#speed");Pe&&Pe.textContent!==String(E)&&(Pe.textContent=E)}function ee(z,te){let ie=innerWidth,he=innerHeight,Ge=it(Math.min(ie/1380,he/850),.87,2);if(e.angle===0){let R=z.createLinearGradient(0,0,0,he*.35);R.addColorStop(0,"#04142783"),R.addColorStop(1,"#324a6300"),z.fillStyle=R,z.fillRect(0,0,ie,he*.35);let[Xe,Pe]=zt(te,-135,0,y*132*132);if(e.road&&Pe>0&&Pe<he*.45){let oe=e.time===0?"#dbeeff":e.time===1?"#ffd2ac":"#598eba";Lt(z,Xe,Pe,ie*.197,he*.1,oe+"8a",oe+"00")}}if(!e.road&&M>9&&M<65&&ie<=950){z.save(),z.translate(ie*.5,he*.13),z.scale(Ge,Ge),z.translate(-ie*.5,-he*.13),ie<680&&z.translate(0,-he*.055);let R=["#ff777e","#ffd36b","#6dffdc"][I];z.fillStyle="#061932be",z.beginPath(),z.roundRect(ie*.5-82,he*.13,164,42,21),z.fill(),z.fillStyle=R,z.beginPath(),z.arc(ie*.5-55,he*.13+21,6,0,Ae*2),z.fill(),z.textAlign="center",z.font="15px sans-serif",z.fillText("\u8DEF\u53E3  "+Math.ceil(M-9)+" m",ie*.5+9,he*.13+26),z.restore()}for(let R of Me.slice(0,3)){if(!R.visible||R.position.x>-.5)continue;let[Xe,Pe,oe]=zt(te,R.position.x,R.userData.type==="truck"?3.3:R.userData.type==="suv"?2.22:2,R.position.z+y*Math.min(0,R.position.x+3)**2);oe>1||Pe<he*.21||Xe<ie*.217&&Pe<he*.43||Pe>he*.73||e.angle===1||(z.save(),z.translate(Xe,Pe),z.scale(Ge,Ge),z.font="500 14px sans-serif",z.fillStyle="#0b1e33c4",z.beginPath(),z.roundRect(-28,-22,56,24,12),z.fill(),z.fillStyle="#e8f4ff",z.textAlign="center",z.fillText(Math.round(Math.hypot(R.position.x,R.position.z))+" m",0,-5),z.restore())}}return{update:J,reset:We,hud:ee,bend:()=>n.visible?y:0,travel:()=>n.visible?b:0}}var Ns=i=>document.querySelector(i),Ds=new is,fn=Ho(Ds),Bt=new Ht(23,innerWidth/innerHeight,.015,400),il=Td(Ns("#car")),qx=Cd(Ns("#world")),Yx=Rd(Ns("#rays"),fn),At=Ns("#effects").getContext("2d"),q={sun:.63,lamps:!0,time:1,weather:"clear",page:"home",rt:!0,doors:[!1,!1,!1,!1],lock:!1,trunk:!1,seat:0,power:!0,temp:22,cool:!0,fan:3,auto:!1,angle:0,paused:!1,road:0,color:Rn.userData.hex,pop:!1,ambient:0,gloss:94,studio:!0,detail:0,music:!1},dl=-.82,Gn=i=>(i=it(i),i*i*(3-2*i)),fl=()=>["ac","inside"].includes(q.page),Cs=()=>q.page==="sr",Rs=0,Ps=0,Pn,vf=0,yf=0,Wn=dl,Br=.131,tr=1,In=Wn,Ei=Br,Xn=tr,ul=0,Is=0,Ls=0,Us=0,xt=0,Rt=0,rl=0,nr=!0,mf=!1,cl=0,$x=0,Sn=Dd(q,Fs),Or=Od(Ds,q),hl=document.createElement("div");hl.setAttribute("aria-label","\u6027\u80FD\u76D1\u6D4B");hl.style.cssText="position:fixed;left:8px;top:8px;z-index:9999;padding:7px 9px;border-radius:6px;background:rgba(0,0,0,.75);color:#b8f7d4;font:12px/1.4 monospace;white-space:pre;pointer-events:none;min-width:150px";document.body.appendChild(hl);var sl=0,al=0,ol=0,ll=0,gf=0;function er(){q.detail=0,In=dl,Ei=.131,Xn=1,Ls=Us=0}function xf(){q.doors.fill(!1),q.trunk=!1}function Fs(i){(["studio","swap","lake"].includes(i)||/^[tw]\d$/.test(i)||/^c\d$/.test(i))&&document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches?document.startViewTransition(()=>{zd(i),Mf(performance.now(),!0)}):zd(i)}function zd(i){if(nr=!0,!["studio","lake"].includes(i)&&i!=="weather"&&!/^[tw]\d$|^rt$/.test(i)&&(q.pop=!1),["home","inside","ac","paint","doors","sr"].includes(i)){q.detail&&er(),q.music&&i!=="sr"&&(Vs(!1),q.music=!1);let e=q.page;q.page=i,document.body.dataset.page=i,(i==="home"||e==="sr"||i==="inside"||i==="ac")&&er(),i==="doors"&&(In=-.25,Ei=.275,Xn=1),i==="sr"&&(er(),xf(),q.paused=!1,q.angle=0,Or.reset()),i==="ac"&&e!=="ac"&&(q.power=!0),fl()&&q.lock&&(q.lock=!1,Sn.toast("\u5DF2\u89E3\u9501\u4E3B\u9A7E\u8F66\u95E8"))}else if(i==="center")er(),q.seat=0;else if(["studio","lake","swap"].includes(i))q.studio=i==="swap"?!q.studio:i==="studio",q.studio&&(q.weather="clear");else if(i==="detail")q.detail=(q.detail+1)%3,q.detail?(In=q.detail===1?-.31:-1.091,Ei=q.detail===1?.095:.158,Xn=1):er();else if(i==="weather")q.pop=!q.pop;else if(i==="lock")q.lock=!q.lock,q.lock&&xf(),Sn.toast(q.lock?"\u8F66\u95E8\u5DF2\u4E0A\u9501":"\u8F66\u95E8\u5DF2\u89E3\u9501");else if(i==="trunk"||/^d\d/.test(i)){if(q.lock){Sn.toast("\u8BF7\u5148\u89E3\u9501\u8F66\u8F86");return}if(q.detail&&er(),i==="trunk")q.trunk=!q.trunk,In=q.trunk?1.04:dl,Ei=q.trunk?.264:.163,Xn=1;else{let e=+i[1];q.doors[e]=!q.doors[e],In=e>=2?-Ae+.34:-.34,Ei=.265,Xn=1}}else i==="shut"?(xf(),In=-.25,Sn.toast("\u8F66\u95E8\u53CA\u540E\u5907\u7BB1\u5DF2\u5173\u95ED")):i==="lamps"?(q.lamps=!q.lamps,Sn.toast(q.lamps?"\u8F66\u706F\u5DF2\u5F00\u542F":"\u8F66\u706F\u5DF2\u5173\u95ED")):/^t\d/.test(i)?q.time=+i[1]:/^w\d/.test(i)?(q.weather=["clear","rain","snow"][+i[1]],q.weather!=="clear"&&(q.studio=!1)):i==="rt"?q.rt=!q.rt:i==="ambient"?(q.ambient=(q.ambient+1)%5,As.userData.hex=["#69e2ff","#bb87ff","#ff936b","#57f7af","#131823"][q.ambient],Sn.toast("\u6C1B\u56F4\u706F \xB7 "+["\u51B0\u84DD","\u66AE\u7D2B","\u6696\u6A59","\u8584\u8377","\u5173\u95ED"][q.ambient])):i.startsWith("seat")?(q.seat=+i[4],Ls=Us=0):i==="minus"||i==="plus"?(q.temp=it(q.temp+(i==="plus"?1:-1),16,30),q.power=!0,q.auto&&(q.fan=it(Math.abs(24-q.temp),1,7)),Sn.toast("\u7A7A\u8C03  "+q.temp+"\xB0C")):i==="down"||i==="up"?(q.power=!0,q.auto=!1,q.fan=it(q.fan+(i==="up"?1:-1),1,7)):i==="cool"||i==="auto"||i==="power"?(q[i]=!q[i],i!=="power"&&(q.power=!0),i==="auto"&&q.auto&&(q.fan=it(Math.abs(24-q.temp),1,7))):i==="angle"?(q.angle=(q.angle+1)%3,er()):i==="music"?(q.paused&&(q.paused=!1),q.music=!q.music,Vs(q.music).catch(()=>{q.music=!1,Sn.toast("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u97F3\u9891"),Sn.update()})):i==="pause"?(q.paused=!q.paused,q.music&&Vs(!q.paused)):i.startsWith("road")&&(q.road=+i[4],Or.reset());q.sun=[1,.65,.224][q.time]*(q.weather==="clear"?1:.71),Rn.userData.hex=q.color,i!=="custom"&&i!=="gloss"&&Sn.update()}var kd=new ds,ci=null;function Jx(i,e){if(Rt>0||xt>0||q.detail||!fn.root.visible||!["home","doors"].includes(q.page))return;kd.setFromCamera(new Oe(i/innerWidth*2-1,1-e/innerHeight*2),Bt);let t=kd.intersectObject(fn.root,!0).find(r=>r.object.visible&&r.object.parent.visible);if(!t)return;let n=t.object;for(;n&&n!==fn.root;){let r=fn.doors.find(s=>s.door===n);if(r){Fs("d"+r.index);return}if(n===fn.hatch){Fs("trunk");return}n=n.parent}}var qn=new Map,Vd=()=>{let[i,e]=qn.values();return Math.hypot(i[0]-e[0],i[1]-e[1])};window.onpointerdown=i=>{if(!i.target.closest("button,nav,#pop,#panel,label,input")){if(q.pop){Fs("weather");return}ci=qn.size?null:[i.clientX,i.clientY],qn.set(i.pointerId,[i.clientX,i.clientY])}};window.onpointermove=i=>{if(!qn.has(i.pointerId))return;ci&&Math.hypot(i.clientX-ci[0],i.clientY-ci[1])>6&&(ci=null);let[e,t]=qn.get(i.pointerId),n=qn.size===2?Vd():0;if(qn.set(i.pointerId,[i.clientX,i.clientY]),n){Xn=it(Xn*n/Vd(),.6,1.7);return}let r=(i.clientX-e)/innerWidth,s=(i.clientY-t)/innerHeight;q.detail&&Math.abs(r)+Math.abs(s)>1e-4&&(q.detail=0,Sn.update()),fl()?(Ls=it(Ls+r*2.7,-1.18,1.18),Us=it(Us+s*1.5,-.65,.45)):(Cs()&&q.angle!==2&&(q.angle=2,Sn.update()),In-=r*4.8,Ei=it(Ei+s*1.4,.025,1.18)),nr=!0};window.onpointerup=i=>{qn.has(i.pointerId)&&ci&&Jx(...ci),ci=null,qn.delete(i.pointerId)};window.onpointercancel=i=>{ci=null,qn.delete(i.pointerId)};window.onwheel=i=>{Xn=it(Xn*Math.exp(i.deltaY*8e-4),.62,1.7),nr=!0};window.onkeydown=i=>{i.target.tagName!=="INPUT"&&(i.key==="Escape"&&Fs(q.pop?"weather":"home"),i.key==="ArrowLeft"&&(In-=.26),i.key==="ArrowRight"&&(In+=.26))};window.onresize=()=>{nr=!0};function Zx(){let i=innerWidth,e=innerHeight,t=i/e,n=t<.96,r=10.76*tr*(e<620&&i>e?1.01:1)*Math.max(1,(n?1.165:1.35)/t)*(1+ul*.082),s=Ce(Wn,-.065,Gn(xt/.37)),a=Ce(Br,.086,Gn(xt/.36)),o=bt(-.099,.666-ul*.225-(e<620&&i>e?.24:0),0),f=bt(Math.sin(s)*r,.68+a*r,Math.cos(s)*r),l=22.8;if(Rs+Ps>0){let c=Rs+Ps,u=bt(-1.515,.398,.94).multiplyScalar(Rs).addScaledVector(bt(-2.48,.515,.426),Ps).multiplyScalar(1/c),d=Ce(r,Math.max(1,1.36/t)*Math.max(2.41,3.31*tr),c),h=u.clone().multiplyScalar(c);f.set(Math.sin(s)*d,.68+a*d,Math.cos(s)*d).add(h),f.y-=c*.68,o.lerp(u,c)}if(xt>0){let c=Gn((xt-.21)/.44),u=Gn((xt-.55)/.45),d=Is<1?Ce(.386,0,Is):Ce(0,-.396,Is-1);f.lerp(bt(-.19,1.126,1.63),c).lerp(bt(.057,1.204,d),u),o.lerp(bt(-.36,.864,0),c).lerp(bt(-1.21,.532,d*.37+Ls),u),o.y+=Us*u,l=Ce(l,n?106:78,Gn((xt-.32)/.64))}if(Rt>0){let c=vf,u=yf,d=Gn(Rt),h=Ce(s,Ae*.5-u,d),g=Ce(r,Ce(12.8,5,c)*tr,d);f.set(Math.sin(h)*g,Ce(.68+a*r,Ce(4.48,18,c)+(Br-.163)*8,d),Math.cos(h)*g),o.lerp(bt(-Ce(4.1,.36,c),e<620?-.64:.43,0),d),l=Ce(l,n?62:38,d)}Bt.position.copy(f),Bt.lookAt(o),Bt.fov=l,Bt.aspect=t,Bt.updateProjectionMatrix(),Bt.updateMatrixWorld()}function jx(i){let e=i.doors.some(t=>t.t>.001);i.cabin.visible=i!==Pn||xt>.02||e||cl>.005,i.root.traverse(t=>{t.material?.userData?.finish==="glass"&&(t.visible=xt<.63)})}function Kx(i){let e=innerWidth,t=innerHeight,n=Rt>0?Math.min(devicePixelRatio,1,Math.sqrt(12e5/(e*t))):Math.min(devicePixelRatio,1.6);if((At.canvas.width!==Math.round(e*n)||At.canvas.height!==Math.round(t*n))&&(At.canvas.width=Math.round(e*n),At.canvas.height=Math.round(t*n),At.scale(n,n)),At.clearRect(0,0,e,t),Rt>.95&&Or.hud(At,Bt),xt<.15&&Rt<.1&&q.lamps&&Math.sin(Wn)<-.18){At.globalCompositeOperation="lighter";for(let r of[-.54,.54]){if(r<0&&Math.cos(Wn)>.45||r>0&&Math.cos(Wn)<-.45)continue;let[s,a]=zt(Bt,-2.583,.565,r),o=e*.064/tr;Lt(At,s,a,o,o*.55,"#96cfff47","#498aff00"),Lt(At,s,a,o*1.34,o*.044,"#beefff86","#499cff00")}At.globalCompositeOperation="source-over"}if(xt>.94&&Qx(At,i),q.lamps&&Rt<.12&&xt===0&&q.time===2&&Math.sin(Wn)<-.25)for(let r of[-.58,.58]){let[s,a]=zt(Bt,-3.39,.008,r);Lt(At,s,a,innerWidth*.082,innerHeight*.026,"#92d2ff52","#65aaff00")}if(q.weather!=="clear"){let r=q.weather==="rain";At.strokeStyle="#c2e3ff66",At.lineWidth=1;for(let s=1;s<=(r?560:290);s++){let a=s*.8732%1,o=((s*.38591+10-i*(r?.157:.009)+Math.sin(i+s)*.018)%1+1)%1*e,f=(s*.198+i*(r?.86:.071)*(a+.7))%1*t;xt>.8&&(f>t*.32||o<e*.18||o>e*.82)||(r?(At.beginPath(),At.moveTo(o,f),At.lineTo(o-3,f+9*a+5),At.stroke()):(At.fillStyle="rgba(255,255,255,"+(.3+a*.6)+")",At.beginPath(),At.arc(o,f,a*2+.45,0,7),At.fill()))}}}var _f=[],Hd="";function Qx(i,e){if(q.page!=="ac"||!q.power)return;let t=[innerWidth,innerHeight,Bt.fov,...Bt.matrixWorld.elements,q.fan,q.cool].join("/");if(t!==Hd){Hd=t,_f=[];let n=q.cool?"113,221,255":"255,180,109";for(let r of[-.59,.619]){let s=function(u,d){return zt(Bt,-.465+u*(.25+.022*q.fan),.851+.045*Math.sin(Math.PI*u)-.035*u*u+.012*(1-d*d),r*(1-.12*u)+d*(.034+.074*u))},a=s(0,0),o=s(1,0),f=i.createLinearGradient(a[0],a[1],o[0],o[1]);for(let[u,d]of[[0,.1],[.08,.53],[.35,.38],[.72,.18],[1,0]])f.addColorStop(u,"rgba("+n+","+d+")");let l=new Path2D,c=[];for(let u=0;u<=24;u++){let[d,h]=s(u/24,-1);u===0?l.moveTo(d,h):l.lineTo(d,h)}for(let u=24;u>=0;u--){let[d,h]=s(u/24,1);l.lineTo(d,h)}l.closePath();for(let u=0;u<7;u++){let d=new Path2D;for(let h=0;h<=24;h++){let g=h/24,_=(u-3)/3+.045*Math.sin(4*g+u)*g,[m,p]=s(g,_);h===0?d.moveTo(m,p):d.lineTo(m,p)}c.push(d)}_f.push({veil:l,threads:c,fade:f})}}i.save(),i.lineCap="round";for(let{veil:n,threads:r,fade:s}of _f)i.fillStyle=s,i.globalAlpha=.44,i.fill(n),i.strokeStyle=s,i.globalAlpha=.95,i.lineWidth=1.7,i.setLineDash([23,48]),r.forEach((a,o)=>{i.lineDashOffset=-e*(28+12*q.fan)+o*7,i.stroke(a)});i.restore()}function Mf(i,e=!1){if(e||requestAnimationFrame(Mf),!e){if(gf){let l=i-gf;al++,ol+=l,ll=Math.max(ll,l)}if(gf=i,sl||(sl=i),i-sl>=1e3){let l=performance.memory,c=il.stats(),u=Ns("#car"),d=l?`${(l.usedJSHeapSize/1048576).toFixed(0)} / ${(l.jsHeapSizeLimit/1048576).toFixed(0)} MB`:"\u4E0D\u53EF\u7528";hl.textContent=`FPS ${(al*1e3/(ol||1)).toFixed(1)}  \u5E27 ${(ol/(al||1)).toFixed(1)} ms
\u6700\u6162\u5E27 ${ll.toFixed(1)} ms
\u6E32\u67D3 ${u.width}\xD7${u.height}  ${il.gl?"WebGL2":"CPU"}
\u663E\u5361 ${c?c.gpu:"\u8F6F\u4EF6\u6E32\u67D3"}
\u7ED8\u5236 ${c?c.calls:"\u2014"}  \u4E09\u89D2\u9762 ${c?c.triangles.toLocaleString():"\u2014"}
JS \u5185\u5B58 ${d}`,sl=i,al=0,ol=0,ll=0}}let t=i-rl;if(!e&&Cs()&&Rt===1&&!q.paused&&t>0&&t<300&&(q.srFrameMs=(q.srFrameMs||20)*.94+t*.06,i>(q.srResizeAt||0))){let l=q.srPixels||18e5;q.srPixels=q.srFrameMs>24?Math.max(72e4,Math.round(l*.78)):l,q.srResizeAt=i+1500}let n=it((i-rl)/1e3,.001,.22);if(!nr&&i-rl<30&&!Cs()&&mf)return;rl=i,$x+=n;let r=!1;function s(l,c,u=8){return Math.abs(l-c)<6e-4?c:(r=!0,Ce(l,c,1-Math.exp(-n*u)))}function a(l,c,u){return l===c?l:(r=!0,l+it(c-l,-n/u,n/u))}(!Cs()||xt>0)&&(Rt=a(Rt,0,1.4)),(!fl()||Rt>0)&&(xt=a(xt,0,2.7)),fl()&&Rt===0&&(xt=a(xt,1,2.85)),Cs()&&xt===0&&(Rt=a(Rt,1,1.65)),Rs=s(Rs,q.detail===1?1:0,5.4),Ps=s(Ps,q.detail===2?1:0,5.4),ul=s(ul,["doors","paint"].includes(q.page)?1:0),vf=s(vf,q.angle===1?1:0,5),yf=s(yf,q.angle===2?In-dl:0),Wn=s(Wn,In),Br=s(Br,Ei),tr=s(tr,Xn),Is=s(Is,q.seat,5);for(let l of fn.doors)l.t=a(l.t,q.doors[l.index]||l.index===0&&xt>.08&&xt<.91?1:0,.74),l.door.rotation.y=-l.s*1.026*Gn(l.t);cl=a(cl,+q.trunk,1.06),fn.hatch.rotation.z=1.01*Gn(cl);let o=Rt>0&&!q.paused,f=!r&&!o;if(Zx(),qx(Bt,q,i/1e3,Wn,Br,Rt,xt),nr||r||o||mf!==f){q.fly=xt>0&&xt<1||Rt>0&&Rt<1;let l=Rt>0||!il.gl&&q.fly;l&&!Pn&&(Pn=Ho(Ds,!0)),Pn&&(Pn.root.visible=l),fn.root.visible=!l;let c=l?Pn:fn;if(l){for(let u of Pn.doors){let d=fn.doors[u.index];u.door.rotation.y=d.door.rotation.y,u.t=d.t}Pn.hatch.rotation.z=fn.hatch.rotation.z}jx(c),Or.update(o?n:0,Rt,Bt),q.bend=Or.bend();for(let u of c.wheels)u.rotation.z=Or.travel()/.373;il.draw(Ds,Bt,q,f,(1-Gn(xt/.46))*(1-Gn(Rt/.68)),o),Yx(Bt,q,f&&Rt===0,xt===1),mf=f,q.page==="doors"&&document.querySelectorAll(".pin").forEach((u,d)=>{let h=fn.doors[d],g=h.door.localToWorld(bt(.78,.78,.062*h.s)),[_,m]=zt(Bt,...g.toArray());u.style.cssText="left:"+_+"px;top:"+m+"px;display:"+(h.s*Math.cos(Wn)>.05?"flex":"none")}),nr=!1}Kx(i/1e3)}requestAnimationFrame(Mf);"requestIdleCallback"in window&&requestIdleCallback(()=>{Pn||(Pn=Ho(Ds,!0),Pn.root.visible=!1)});})();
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

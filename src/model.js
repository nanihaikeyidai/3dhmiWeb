import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const V=(...a)=>new T.Vector3(...a), pi=Math.PI, mix=(a,b,t)=>a+(b-a)*t,clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v))
let low=false
const mats={}
export function mat(hex,finish='trim'){
 let key=hex+finish
 if(!mats[key]){let m=new T.MeshBasicMaterial({vertexColors:true,side:2});m.userData={hex,finish};mats[key]=m}
 return mats[key]
}
export const paint=mat('#8998ac','paint'),glass=mat('#10203a','glass'),black=mat('#12171e','lacquer'),tire=mat('#16181e','rubber'),chrome=mat('#ced8e1','metal'),rim=mat('#475163','metal'),trim=mat('#151821'),light=mat('#e6ffff','lamp'),red=mat('#ff2643','lamp'),seam=mat('#060916'),tan=mat('#bd6839'),aqua=mat('#69e2ff','lit')
export function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
export function mesh(g,geo,m,x=0,y=0,z=0){let a=new T.Mesh(geo,m);a.position.set(x,y,z);g.add(a);return a}
export function box(g,m,x,y,z,w,h,d,r=0){return mesh(g,r&&!low?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)}
export function panel(g,m,U,W,f){
 if(low){if(U>10)U=Math.ceil(U*.48);if(W>5&&W!==9)W=Math.ceil(W*.47)}
 let geo=new T.BufferGeometry(),pos=[],idx=[]
 for(let j=0;j<=W;j++)for(let i=0;i<=U;i++){pos.push(...f(i/U,j/W));let a=j*(U+1)+i,b=a+U+1;if(j<W&&i<U)idx.push(a,a+1,b,b,a+1,b+1)}
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return mesh(g,geo,m)
}
export function line(g,m,r,n,fn,k=6){if(low){k=3;n=Math.max(4,Math.ceil(n*.5))}let pts=[];for(let i=0;i<=n;i++)pts.push(V(...fn(i/n)));return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,r,k,false),m)}
function ellipse(g,m,x,y,z,w,h,d){let a=mesh(g,new T.SphereGeometry(1,low?10:24,low?5:12),m,x,y,z);a.scale.set(w,h,d);return a}
export function merge(g){
 let batches=new Map()
 for(let o of g.children.slice()){
 if(!o.isMesh)continue
 o.updateMatrix();let geo=o.geometry.clone().applyMatrix4(o.matrix);geo.deleteAttribute('uv');if(!geo.index)geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i))
 if(!batches.has(o.material))batches.set(o.material,[]);batches.get(o.material).push(geo);g.remove(o)
 }
 for(let [m,list] of batches){mesh(g,mergeGeometries(list),m)}
}
function spline(keys){return x=>{
 let i=0;while(i<keys.length-2&&keys[i+1][0]<x)i++
 let [a,b]=keys[i],[c,d]=keys[i+1],[p,q]=keys[i-1]||keys[i],[r,s]=keys[i+2]||keys[i+1],t=clamp((x-a)/(c-a))
 return mix(b,d,t*t*(3-2*t))+(c-a)*t*(1-t)*((1-t)*(d-q)/(c-p)-t*(s-b)/(r-a))
}}
const top=spline([[-2.45,.652],[-2.27,.743],[-1.65,.844],[-1.06,.907],[-.55,.946],[.42,.976],[1.4,1.027],[2.18,1.02],[2.43,.947]])
const wide=spline([[-2.45,.78],[-2.24,.91],[-1.59,.985],[-.95,.952],[.1,.945],[.89,.965],[1.54,.997],[2.1,.978],[2.43,.85]])
const roof=spline([[-1.125,0],[-.91,.116],[-.49,.342],[-.16,.437],[.34,.469],[.78,.429],[1.2,.307],[1.7,.094],[1.99,0]])
const shape=spline([[0,-.075],[.07,-.02],[.15,-.014],[.31,-.038],[.56,-.021],[.72,.003],[.8,.006],[.9,-.008],[.98,-.061],[1,-.106]])
const wheelX=[-1.515,1.495]
function flare(x){return Math.exp(-(((Math.abs(x)-1.51)/.51)**2))}
const belt=(x,t)=>wide(x)+shape(t)*(1-.45*flare(x))+.013*flare(x)
const sy=(x,t)=>mix(.158,top(x),t)+.043*flare(x)*Math.pow(t,4)
function floor(x){let d=Math.min(...wheelX.map(a=>Math.abs(x-a)));return d<.412?.372+Math.sqrt(.412**2-d*d):Math.max(.158,.372-2.8*(d-.412))}
function edge(x){return clamp((floor(x)-.158)/(top(x)-.158))}
const cap=(x,s)=>[x,top(x)+.043*flare(x)*s*s+.026*(1-s*s)+.017*Math.exp(-(((Math.abs(s)-.76)/.12)**2)),s*belt(x,1)]
function canopy(x,t,s){
 let h=roof(x),w=belt(x,1),a=t*1.5708
 return [x,sy(x,1)+h*(.77*Math.sin(a)+.23*t)+.011*t*t,s*(w-h*(.273*t+.166*(1-Math.cos(a)))-.003*t)]
}
function crown(x,z){let [_,y,w]=canopy(x,1,1);return [x,y+(.015+.018*clamp(roof(x)*9))*(1-z*z),z*w]}
function wheel(g,s){
 const radial=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),s*z]
 const ring=(m,r,R,z,Z,n=low?72:128)=>panel(g,m,n,1,(u,v)=>radial(mix(r,R,v),2*pi*u,mix(z,Z,v)))
 const profile=[[.278,-.121],[.344,-.12],[.36,-.106],[.371,-.08],[.373,.082],[.368,.103],[.356,.119],[.331,.13],[.298,.133],[.282,.129]]
 panel(g,tire,144,profile.length-1,(u,v)=>{let [r,z]=profile[Math.round(v*(profile.length-1))];return radial(r,2*pi*u,z)})
 for(let [r,z] of [[.292,.133],[.298,.133],[.303,.133],[.333,.13],[.338,.128],[.347,.124]])ring(trim,r,r+.0017,z+.001,z+.001)
 for(let z of [-.068,-.022,.022,.068])ring(seam,.3735,.3735,z,z+.007)
 if(!low)for(let i=0;i<96;i++){
 let a=i*pi/48
 panel(g,seam,3,1,(u,v)=>radial(.3733-.018*u**3,a+.052*u+.009*v,.071+.049*u))
 panel(g,mat('#24252a','rubber'),1,1,(u,v)=>radial(.338+.009*u,a+.024*u+.008*v,.129-.004*u))
 }
 const disc=mat('#56575b','metal'),alloy=mat('#79869a','metal'),inset=mat('#1b202c','metal')
 ring(black,.277,.277,-.12,.128);ring(rim,.267,.286,.124,.132);ring(chrome,.276,.282,.132,.134);ring(trim,0,.277,-.017,-.017)
 ring(inset,.264,.271,.072,.129);ring(alloy,.267,.271,.127,.13)
 ring(disc,.055,.216,.067,.067);ring(rim,.216,.216,.034,.067);ring(alloy,.211,.214,.068,.068)
 ring(black,0,.102,.074,.074);ring(inset,.085,.104,.075,.068)
 if(!low){
 for(let j=0;j<12;j++)ring(j%2?rim:inset,.113+j*.0076,.1136+j*.0076,.0674,.0674)
 for(let j=0;j<28;j++)for(let k=0;k<3;k++){
 let a=(j+k*.24)*pi/14
 let [X,Y,Z]=radial(.139+.026*k,a,.0684)
 panel(g,seam,9,1,(u,v)=>[X+v*.0048*Math.cos(2*pi*u),Y+v*.0048*Math.sin(2*pi*u),Z])
 }
 }
 // The fixed caliper is attached to the wheel carrier, never to the rotor.
 const cal=group(g.parent,...g.position.toArray())
 for(let [x,y,w,h,m] of [[.179,0,.072,.205,mat('#ba3917')],[.195,0,.046,.155,mat('#ff6223')],[.172,.003,.059,.062,mat('#eb4c15')]]){
 box(cal,m,x,y,.083*s,w,h,.047,.018)
 }
 for(let i of [-1,1])box(cal,chrome,.193,.067*i,.107*s,.011,.011,.004)
 merge(cal)
 // Forged spokes with a recessed Y junction, turned bevels and a diamond-cut face.
 for(let i=0;i<5;i++){
 let a=i*2*pi/5+.275
 for(let e of [-1,1]){
 const blade=(u,v,d=0)=>{
 let r=.057+.218*u,theta=a+.165*u+e*(.084+.218*Math.pow(u,1.35))+(v-.5)*(.043-.019*u+.009*u**6)/r
 let z=.112+.024*Math.sin(1.91*u)+.006*(1-Math.abs(2*v-1))+.003*e*v
 return radial(r,theta,z-d)
 }
 panel(g,inset,16,4,(u,v)=>blade(u,v))
 for(let edge of [0,1])panel(g,black,16,2,(u,v)=>blade(u,edge,v*(.017+.013*u)))
 panel(g,alloy,16,2,(u,v)=>blade(u,.08+.84*v,-.001))
 panel(g,chrome,16,2,(u,v)=>blade(u,.12+.37*v,-.0016))
 panel(g,rim,16,2,(u,v)=>blade(u,.56+.24*v,-.0014))
 }
 panel(g,inset,9,6,(u,v)=>radial(.042+.086*u,a+.056*u+(v-.5)*(.83-.81*u),.116+.013*u))
 if(!low){
 let [x,y]=radial(.049,a+.61,0)
 for(let [r,z,m,n] of [[.012,.127,seam,20],[.008,.129,alloy,6],[.004,.13,black,6]])panel(g,m,n,1,(u,v)=>[x+r*v*Math.cos(u*2*pi),y+r*v*Math.sin(u*2*pi),s*z])
 }
 }
 ring(inset,0,.072,.128,.117);ring(rim,.063,.075,.127,.115);ring(chrome,.032,.035,.131,.129);ring(black,0,.032,.131,.131)
 for(let i of [-1,1])box(g,chrome,i*.009,0,s*.134,.006,.034,.002).rotation.z=i*.53
 merge(g)
}
export function makeCar(parent,compact=false){
 low=compact
 let root=group(parent),shell=group(root),doors=[],wheels=[],hatch=group(root,1.17,1.35,0),lid=group(hatch,-1.17,-1.35),cabin=group(root)
 box(shell,seam,0,.188,0,4.61,.135,1.52,.035)
 for(let s of [1,-1]){
 line(shell,trim,.023,28,u=>{let p=canopy(.156,u,s);p[2]-=s*.066;return p})
 line(shell,trim,.018,42,u=>{let p=crown(mix(-1.122,1.98,u),s*.982);p[1]-=.013;return p})
 for(let x of wheelX){
 let w=group(root,x,.373,.841*s);wheel(w,s);wheels.push(w)
 line(shell,seam,.011,86,u=>{let a=pi*u;return [x+.412*Math.cos(a),.37+.412*Math.sin(a),s*(wide(x+.412*Math.cos(a))-.014)]})
 panel(shell,trim,88,1,(u,v)=>[x+.407*Math.cos(pi*u),.371+.407*Math.sin(pi*u),s*mix(.586,.985,v)])
 panel(shell,trim,66,1,(u,v)=>[x+.429*Math.cos(pi*u)*v,.34+.451*Math.sin(pi*u)*v,s*.674])
 panel(shell,paint,116,6,(u,v)=>{let a=u*pi,r=.407+.026*v,X=x+r*Math.cos(a),Y=.37+r*Math.sin(a);return [X,Y,s*(belt(X,(Y-.158)/(top(X)-.158))+.005+.006*Math.sin(pi*v))]})
 }
 for(let [a,b,d] of [[-2.45,-1.00,0],[-.997,.161,1],[.165,1.031,2],[1.035,2.43,0]]){
 let door=d?group(root,a,0,.904*s):shell,G=d?group(door,-a,0,-.904*s):shell
 if(d)doors.push({door,s,t:0,index:doors.length})
 const side=(x,t)=>[x,sy(x,t),s*belt(x,t)]
 let skin=panel(G,paint,d?78:182,54,(u,v)=>{let x=mix(a,b,u);return side(x,mix(edge(x),1,v))})
 let normals=skin.geometry.attributes.normal,positions=skin.geometry.attributes.position
 for(let i=0;i<normals.count;i++){
 let x=positions.getX(i),y=positions.getY(i),t=clamp((y-.158)/(top(x)-.158))
 for(let j=0;j<4;j++)t=clamp(t-(sy(x,t)-y)/(top(x)-.158))
 let dx=V(...side(x+.001,t)).sub(V(...side(x-.001,t)))
 let dt=V(...side(x,t+.001)).sub(V(...side(x,t-.001)))
 let N=dx.cross(dt).normalize();normals.setXYZ(i,N.x,N.y,N.z)
 }
 if(d){
 for(let xx of [a,b]){line(G,seam,.0021,26,u=>side(xx,u));panel(G,trim,1,25,(u,v)=>[xx,sy(xx,v),s*(belt(xx,v)-u*.104)])}
 let x=b-.161
 box(G,seam,x,sy(x,.735),s*(belt(x,.735)+.003),.178,.032,.015,.007)
 box(G,rim,x,sy(x,.735),s*(belt(x,.735)+.01),.16,.02,.012,.006)
 box(G,trim,(a+b)/2,.565,s*.824,b-a-.016,.728,.11,.048)
 box(G,trim,(a+b)/2,.84,s*.816,b-a-.008,.123,.129,.044)
 box(G,tan,(a+b)/2,.602,s*.789,b-a-.051,.304,.079,.036)
 box(G,trim,(a+b)/2,.545,s*.727,.64,.055,.132,.027)
 line(G,chrome,.004,30,u=>[mix(a+.17,b-.18,u),.525,s*.668])
 for(let i=0;i<4;i++)box(G,rim,a+.368+i*.034,.572,s*.704,.023,.011,.041,.004)
 for(let i=0;i<53;i++){let x=mix(a+.09,b-.09,i/52);box(G,mat('#f0af74'),x,.626,s*.748,.009,.0018,.001)}
 for(let i=0;i<12;i++)line(G,rim,.0017,12,u=>[a+.12+i*.008,.39+u*.113,s*.762])
 box(G,black,a+.31,.718,s*.748,.21,.031,.036,.01);box(G,chrome,a+.29,.722,s*.728,.15,.014,.012,.005).material=chrome
 line(G,aqua,.004,24,u=>[mix(a,b,u),.773+.022*u,s*.756])
 if(d===1){
 line(G,black,.031,8,u=>[-.74+.06*u,.941+.083*u,s*(.85+.214*u)])
 ellipse(G,black,-.66,1.032,s*1.056,.112,.063,.139);ellipse(G,paint,-.669,1.056,s*1.056,.105,.046,.139);ellipse(G,rim,-.585,1.034,s*1.066,.027,.045,.111)
 line(G,light,.003,14,u=>[-.768+.06*u*u,1.037,s*(1.035+.137*u)])
 }
 }
 let start=Math.max(a,-1.125),end=Math.min(b,1.99)
 if(end>start){
 let c=(x,v)=>canopy(x,v,s)
 let strips=[[0,.115,black],[.115,.815,glass],[.815,.9,black],[.9,1,paint]]
 for(let [l,h,m] of strips)panel(G,m,56,16,(u,v)=>c(mix(start,end,u),mix(l,h,v)))
 for(let t of [.09,.883])line(G,chrome,.0055,56,u=>{const p=c(mix(start,end,u),t);p[2]+=.004*s;return p},low?6:12)
 for(let [l,h] of [[-1.125,-.932],[.096,.217],[1.247,1.326],[1.58,1.99]]){
 let A=Math.max(l,start),B=Math.min(h,end);if(A>=B)continue
 panel(G,l>1.5||l<0?paint:black,8,18,(u,v)=>{let p=c(mix(A,B,u),v);p[2]+=.006*s;return p})
 }
 }
 if(d)merge(G)
 }
 for(let x of wheelX)for(let dir of [1,-1]){
 panel(shell,trim,9,3,(u,v)=>[x+dir*(.392+u*.096),.155+.22*v,s*(.858+.022*v)])
 }
 for(let m of [black,chrome])line(shell,m,m==black?.037:.007,48,u=>[mix(-1.105,1.084,u),m==black?.166:.19,s*(.907+.032*Math.cos(pi*u*2)+(m===chrome?.033:0))],low?6:12)
 }
 box(shell,trim,-1.109,.875,0,.09,.105,1.68,.045)
 panel(shell,black,4,45,(u,v)=>{let x=mix(-1.151,-1.045,u);return [x,.938+.028*u-.013*(2*v-1)**2,(2*v-1)*.842]})
 for(let [a,b,g] of [[-2.45,-1.125,shell],[1.99,2.43,lid]])panel(g,paint,90,108,(u,v)=>cap(mix(a,b,u),2*v-1))
 for(let s of [-1,1])line(shell,seam,.0023,76,u=>cap(mix(-2.45,-1.125,u),s*(.62+.355*u)))
 for(let [a,b,m,g] of [[-1.125,-.22,glass,shell],[-.22,-.162,black,shell],[-.162,1.167,glass,shell],[1.167,1.99,glass,lid]])panel(g,m,65,53,(u,v)=>crown(mix(a,b,u),2*v-1))
 for(let s of [-1,1])line(shell,black,.014,96,u=>{const p=crown(mix(-1.125,1.99,u),s);p[1]+=.004;return p},low?6:12)
 for(let e of [-1,1]){
 let X=e<0?-2.45:2.43, g=e<0?shell:lid
 function face(z,t,offset=0){
 let Z=belt(X,t),x=X+e*((1-z**6)*(.11+.037*Math.sin(t*pi*1.5))+.065*(1-z**6)*Math.sin(pi*t)+offset*.47)
 let rolled=(e<0?.023:.009)*(1-z**6)*t**6
 return [x,sy(X,t)+.026*t*(1-z*z)-rolled,z*Z]
 }
 const strip=(par,m,l,h,low,hi,o=.01,n=36,k=3)=>panel(par,m,n,k,(u,v)=>{let z=mix(l,h,u);return face(z,mix(low(u,z),hi(u,z),v),o)})
 for(let [a,b,gp] of e<0?[[0,1,shell]]:[[0,.46,shell],[.462,1,lid]])panel(gp,paint,108,38,(u,v)=>face(2*u-1,mix(a,b,v)))
 panel(g,paint,108,13,(u,v)=>{
 let t=2*u-1,p=face(t,1),q=cap(X,t),a=face(t,.998),b=cap(X-e*.001,t)
 let f=(1-t**6)*.033
 let c=p.map((k,i)=>k+f*(k-a[i])/.00115),d=q.map((k,i)=>k+f*(k-b[i])/.001)
 return p.map((k,i)=>k*(1-v)**3+3*c[i]*v*(1-v)**2+3*d[i]*v*v*(1-v)+q[i]*v**3)
 })
 strip(shell,black,-1,1,()=>-.065,(u,z)=>.055+.06*z*z,.022)
 strip(shell,seam,-.82,.82,(u,z)=>.031+.05*z*z,(u,z)=>.315-.16*z*z,.018)
 if(e<0){
 for(let i=-26;i<=26;i++){
 let a=i/35
 strip(shell,black,a-.005,a+.006,(u,z)=>.038+.05*z*z,(u,z)=>.312-.16*z*z,.024,2)
 }
 }
 for(let i=0;i<5;i++)strip(shell,rim,-.735,.735,(u,z)=>.058+i*.041-.06*z*z,(u,z)=>.067+i*.041-.06*z*z,.021)
 for(let s of [1,-1]){
 if(e<0){
 strip(g,black,.23*s,.998*s,u=>.567+.214*u**3,u=>.785+.096*u,.021)
 strip(g,rim,.23*s,.998*s,u=>.758+.096*u,u=>.783+.096*u,.026)
 strip(g,black,.237*s,.988*s,u=>.579+.216*u**3,u=>.768+.096*u,.032)
 for(let i=0;i<3;i++){
 let start=.404+.153*i
 const projector=(m,rx,ry,off)=>{
 panel(g,m,32,4,(u,v)=>{
 let a=pi*u*2,p=t=>Math.sign(t)*Math.pow(Math.abs(t),.54)
 return face(s*(start+.06+rx*v*p(Math.cos(a))),.665+.031*i+ry*v*p(Math.sin(a)),off+.007*(1-v*v))
 })
 }
 projector(rim,.07,.061,.041);projector(black,.063,.052,.051)
 projector(mat('#40678b','metal'),.048,.042,.062);projector(mat('#15243c','lacquer'),.042,.036,.071)
 projector(light,.025,.011,.081)
 }
 for(let k=0;k<15;k++){
 let l=.864+k*.0079
 strip(g,rim,s*l,s*(l+.004),u=>.723+.0022*k,u=>.808+.002*k,.044,2)
 }
 strip(g,light,.235*s,.994*s,u=>.742+.115*u,u=>.771+.108*u,.049)
 strip(g,light,.246*s,.935*s,u=>.584+.15*u**3,u=>.596+.15*u**3,.046)

 strip(g,seam,.695*s,.981*s,u=>.102+.044*u,u=>.112+.505*u**.6,.018)
 strip(g,rim,.83*s,.963*s,u=>.18+.27*u,u=>.192+.27*u,.022)
 }else{
 strip(g,black,0,s,u=>.643+.059*u,u=>.773+.046*u,.023)
 strip(g,red,0,s,u=>.724+.038*u,u=>.752+.045*u,.029)
 strip(g,red,s*.56,s*.97,u=>.695+.021*u,u=>.715+.021*u,.03)
 strip(shell,red,.69*s,.934*s,()=>.276,()=>.296,.022)
 }
 }
 let xx=X+e*.212
 box(shell,black,xx,e<0?.362:.412,0,.025,.137,.484,.012)
 // Geometric lettering on the plate, with a separate surround and fasteners.
 const letters=[
 [[0,0,.5,1],[.5,1,1,0],[.2,.4,.8,.4]],
 [[0,0,0,1],[0,1,1,1],[0,.5,.83,.5],[0,0,1,0]],
 [[0,0,0,1],[0,1,.85,1],[.85,1,1,.84],[1,.84,1,.61],[1,.61,.85,.5],[0,.5,.85,.5],[.5,.5,1,0]],
 [[.5,0,.5,1]],[[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
 [[0,1,1,1],[1,1,.27,0]]]
 let py=e<0?.362:.412
 for(let k=0;k<7;k++){
 let i=k<5?k:k-1,z0=.185-.054*k-(k>4?.023:0)
 for(let [a,b,c,d] of letters[i]){
 let height=(d-b)*.054,width=(c-a)*.03
 let mark=box(shell,mat('#dae2ed'),xx+e*.014,py+(b+d-1)*.027,e*(z0-(a+c)*.015),.003,.0052,Math.hypot(height,width)+.003)
 mark.rotation.x=Math.atan2(-height,-e*width)
 }
 }
 for(let k of [-1,1]){
 box(shell,rim,xx+e*.013,py+.061*k,0,.002,.0025,.459)
 if(!low)for(let j of [-1,1])ellipse(shell,chrome,xx+e*.014,py+.048*j,k*.218,.003,.004,.004)
 }
 for(let s of [-1,1])line(g,chrome,.006,10,u=>face(s*(.006+.04*u),e<0?.856-.121*u:.617-.083*u,.019))
 }
 for(let i=0;i<9;i++)box(shell,black,1.869,.535,(i-4)*.15,.88,.015,.126,.007)
 for(let s of [-1,1]){
 box(shell,trim,1.94,.656,.767*s,.91,.315,.152,.065)
 box(shell,rim,2.362,.548,.31*s,.041,.025,.578,.009)
 box(shell,light,2.14,.792,.739*s,.102,.021,.034,.006)
 line(lid,trim,.024,18,u=>crown(1.174+.821*u,s*.956))
 }
 box(shell,trim,1.852,.416,0,1.09,.225,1.6,.061);box(shell,trim,1.42,.737,0,.113,.524,1.618,.04)
 merge(shell);merge(lid);makeInside(cabin);low=false;return {root,shell,doors,wheels,hatch,cabin}
}
export const monitor=mat('#0b1521','display')
const stitch=mat('#daae7d'),leather=mat('#25272b'),brushed=mat('#a8afb5','metal'),dark=mat('#0a0d12'),perforated=mat('#884227')
leather.userData.surface='hide'
tan.userData.surface='hide'
brushed.userData.surface='satin'
const seatInsert=mat('#ab6039')
seatInsert.userData.surface='vented'
function seamLine(g,fn,n=60){
 for(let i=0;i<n;i++)line(g,stitch,.00065,2,t=>fn((i+t*.56)/n),3)
}
function seat(g,x,z){
 let frame=group(g,x,0,z)
 box(frame,trim,-.146,.343,0,.557,.2,.51,.082)
 box(frame,tan,-.153,.441,0,.514,.16,.44,.077)
 box(frame,trim,.108,.739,0,.156,.63,.52,.075).rotation.z=-.18
 box(frame,leather,.058,.751,0,.148,.649,.487,.072).rotation.z=-.18
 // Continuously contoured centre cushion and side bolsters.
 const back=(u,v)=>[-.058+.109*v-.015*Math.sin(v*pi)-.016*Math.cos(pi*u)-.004*Math.cos(v*14*pi),.493+v*.536,.177*u*(.87+.13*Math.sin(v*pi))]
 panel(frame,seatInsert,22,58,(u,v)=>back(u*2-1,v))
 if(!low){
  panel(frame,seatInsert,30,32,(u,v)=>{
   const across=2*v-1
   const dome=Math.sin(Math.PI*u)*(1-across*across)
   return [-.386+.458*u,.515+.018*dome+.007*across*across-.002*Math.cos(10*Math.PI*u)*dome,.157*across]
  })
 }
 for(let e of [-1,1]){
 panel(frame,tan,18,28,(u,v)=>{
 let h=.461+.591*v,b=.064*Math.sin(pi*v)**.56,angle=u*pi
 return [-.07+.11*v-(.056+b)*Math.sin(angle),h,e*(.19+.067*Math.cos(angle))]})
 seamLine(frame,u=>{let p=back(e*.81,u);p[0]-=.003;return p},43)
 box(frame,tan,-.167,.481,.205*e,.536,.163,.111,.052)
 line(frame,leather,.003,18,u=>[-.382+u*.394,.546,.174*e])
 line(frame,brushed,.009,4,u=>[.113,1.001+u*.118,e*.068])
 }
 for(let j=1;j<7;j++)line(frame,perforated,.0018,16,u=>back(u*1.64-.82,(j-.5)/7))
 box(frame,leather,.137,1.172,0,.153,.247,.318,.072)
 box(frame,tan,.078,1.16,0,.118,.223,.293,.056)
 line(frame,stitch,.0015,32,u=>[.019,1.191+.013*Math.cos(u*pi*2),u*.232-.116])
 box(frame,seam,-.061,.495,Math.sign(z)*-.255,.057,.104,.044,.01)
 box(frame,mat('#be2a22'),-.061,.548,Math.sign(z)*-.255,.045,.008,.027,.002)
 merge(frame)
}
function makeInside(g){
 box(g,dark,.12,.223,0,2.94,.14,1.693,.05)
 box(g,trim,-.966,.544,0,.243,.626,1.679,.058)
 for(let s of [-1,1]){
 for(let x of [.092,1.016])seat(g,x,.423*s)
 line(g,leather,.034,26,u=>{let p=crown(mix(-1.109,-.18,u),s*.98);p[1]-=.038;return p})
 line(g,trim,.048,21,u=>[.152,.202+u*1.154,s*(.785-u*.092)])
 line(g,trim,.035,22,u=>[1.242,.247+u*.854,s*(.78-.047*u)])
 box(g,trim,0,.285,.741*s,2.34,.095,.127,.037)
 }
 box(g,leather,1.15,.69,0,.077,.567,.42,.03)
 box(g,leather,.981,.441,0,.57,.183,.392,.051)
 // Bridge console, metal recess, rotary controller, ribbed sliding cover.
 box(g,dark,-.258,.461,0,.994,.397,.326,.059)
 box(g,brushed,-.321,.629,0,.688,.064,.333,.031)
 box(g,black,-.318,.652,0,.67,.049,.317,.023)
 box(g,trim,-.418,.679,0,.229,.017,.289,.007)
 for(let j=0;j<19;j++)box(g,rim,-.511+j*.011,.687,0,.003,.003,.259)
 for(let [r,H,y,m] of [[.064,.008,.683,chrome],[.058,.033,.697,black],[.055,.003,.714,brushed],[.048,.004,.719,black]]){
 mesh(g,new T.CylinderGeometry(r,r,H,64),m,-.246,y,.031)}
 if(!low){
  panel(g,brushed,240,3,(u,v)=>{
   const angle=2*pi*u, radius=.058+.0014*Math.cos(80*angle+v*2)
   return [-.246+radius*Math.cos(angle),.685+v*.023,.031+radius*Math.sin(angle)]
  })
 }
 for(let s of [-1,1])for(let i=0;i<4;i++)box(g,i===0?aqua:rim,-.27+.027*i,.681,s*.112,.02,.004,.026,.002)
 box(g,leather,.093,.661,0,.428,.114,.312,.05)
 for(let e of [-1,1])seamLine(g,u=>[-.062+u*.288,.718,e*.095],28)
 // Curved dashboard. Panels, vents and light guides share the same section.
 const dash=(z,y,dx=0)=>[-.602+.182*z*z+dx,y+.021*z*z,z]
 box(g,trim,-.817,.759,0,.393,.315,1.65,.09)
 panel(g,leather,104,22,(u,v)=>dash((u-.5)*1.68,.853+.063*Math.sin(v*pi*.64),-.43*(1-v)**2-.018*v))
 panel(g,leather,98,10,(u,v)=>dash((u-.5)*1.68,.91-.052*v,-.018+.021*Math.sin(v*pi)))
 for(let [top,bottom,dx,m] of [[.858,.827,-.016,seam],[.827,.817,.001,brushed],[.817,.808,.004,black],[.808,.804,.005,aqua],[.804,.78,0,trim],[.78,.642,-.006,tan],[.642,.637,-.015,brushed],[.637,.322,-.072,trim]]){
 panel(g,m,94,8,(u,v)=>dash((u-.5)*1.67,mix(top,bottom,v),dx+Math.sin(v*pi)*.004))
 }
 for(let i=0;i<16;i++)line(g,rim,.00085,52,u=>dash((u-.5)*1.62,.784+.0014*i,.005))
 for(let i=0;i<166;i++){let z=(i/165-.5)*1.65;line(g,trim,.0014,2,u=>dash(z,.829+.023*u,-.006))}
 for(let i of [0,1])seamLine(g,u=>dash((u-.5)*1.632,.68+.006*i,-.001),142)
 line(g,leather,.007,65,u=>dash((u-.5)*1.66,.855,-.002))
 for(let z of [-.59,.619]){
 panel(g,leather,64,3,(u,v)=>[mix(-.586,-.497,v),.851+.076*Math.cos(2*pi*u),z+.076*Math.sin(2*pi*u)])
 for(let [r,R,x,m] of [[.066,.076,-.499,leather],[.058,.065,-.494,chrome],[.053,.058,-.491,rim],[0,.053,-.492,seam],[.011,.017,-.466,brushed]]){
 panel(g,m,56,2,(u,v)=>[x,.851+Math.cos(2*pi*u)*mix(r,R,v),z+Math.sin(2*pi*u)*mix(r,R,v)])
 }
 for(let n=0;n<14;n++)panel(g,rim,4,3,(u,v)=>{let a=n*pi/7+u*.42+v*.16,r=mix(.016,.054,u);return[-.469-u*.023+v*.005,.851+Math.cos(a)*r,z+Math.sin(a)*r]})
 }
 for(let [z,y,w,h,x] of [[0,.895,.434,.248,-.494],[.432,.966,.346,.106,-.637]]){
 for(let [m,t,b,pad] of [[rim,-.017,.029,.026],[seam,-.004,.014,.022],[monitor,.004,.004,0]]){
 box(g,m,x+t,y,z,b,h+pad,w+pad,b*.42).rotation.z=.146
 }
 }
 const handle=group(g,-.376,.818,.426);handle.rotation.z=-.214
 let hoop=(a,off=0)=>[off,Math.max(-.134,Math.cos(a)*.161),.178*Math.sin(a)]
 line(handle,leather,.019,120,u=>hoop(2*pi*u),14)
 for(let e of [-1,1]){
 line(handle,trim,.024,38,u=>hoop(e*(.975+u*1.17)),12)
 line(handle,rim,.0026,32,u=>hoop(e*(.94+u*.047),.018))
 line(handle,rim,.0026,32,u=>hoop(e*(2.11+u*.046),.018))
 for(let i=0;i<38;i++){
 let a=.17+i*.054;line(handle,stitch,.00052,2,u=>{let p=hoop(e*(a+.027*u),.016);p[1]*=.946;p[2]*=.946;return p},3)
 }
 box(handle,black,-.032,.022,.128*e,.028,.111,.04,.011).rotation.x=.11*e
 box(handle,brushed,-.02,.057,.131*e,.006,.049,.028,.002)
 line(handle,trim,.012,9,u=>[-.093,.03+.012*u,e*(.056+.126*u)])
 box(handle,black,-.093,.043,.181*e,.03,.028,.07,.012)
 for(let j=0;j<4;j++)box(handle,rim,-.093,.043,(.17+j*.006)*e,.032,.03,.0015)
 box(handle,brushed,-.003,-.011,.114*e,.03,.055,.143,.014).rotation.x=.107*e
 box(handle,black,.015,-.006,.118*e,.017,.046,.094,.007).rotation.x=.107*e
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(handle,brushed,.025,.003-j*.016,(.088+.029*i)*e,.002,.002,.011)
 box(handle,leather,.026,-.005,.117*e,.016,.038,.019,.006)
 for(let i=0;i<9;i++)box(handle,rim,.034,-.018+i*.0032,.117*e,.002,.001,.015)
 line(handle,brushed,.005,15,u=>[.005,-.04-.092*u,e*(.052-.035*u)])
 box(handle,chrome,.041,.002,.009*e,.005,.03,.005,.001).rotation.x=-e*.575
 }
 box(handle,trim,-.013,-.092,0,.031,.086,.04,.014)
 box(handle,black,-.046,0,0,.093,.129,.164,.044)
 box(handle,leather,.009,0,0,.057,.117,.166,.026)
 box(g,trim,-.427,1.293,0,.053,.078,.064,.011)
 box(g,black,-.408,1.266,0,.037,.072,.265,.017)
 box(g,rim,-.386,1.266,0,.007,.06,.248,.003)
 merge(handle);merge(g)
}

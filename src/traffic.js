import * as T from 'three'
import {group,mesh,mat,merge,box,line,panel,pi,mix,clamp,V} from './model.js'
const trim=mat('#162434','road'),dark=mat('#101b2a','road'),alloy=mat('#a5bed2','road'),glass=mat('#23334a','srglass'),metal=mat('#658199','road'),red=mat('#fd4854','lit'),white=mat('#e6fbff','lit'),amber=mat('#ffa53a','lit'),black=mat('#17202c','rubber')
const tone=['#b3cde5','#8aaccc','#c6d5dd','#89a3ba']
const disc=(g,m,x,y,z,r,h,n=24)=>{const o=mesh(g,new T.CylinderGeometry(r,r,h,n),m,x,y,z);o.rotation.x=pi/2;return o}
const curve=points=>new T.CatmullRomCurve3(points.map(p=>V(...p)),false,'catmullrom',.44)
function shadow(g,len,width){
 for(let [k,m] of [[1,mat('#253951','road')],[.91,mat('#1d3046','road')],[.83,mat('#142337','road')]]){
 panel(g,m,24,1,(u,v)=>{let a=u*2*pi,q=t=>Math.sign(t)*Math.pow(Math.abs(t),.54)
 return [q(Math.cos(a))*len*.536*v*k,.0015+(1-k)*.031,q(Math.sin(a))*width*.618*v*k]})
 }
}
function wheel(g,x,z,r,near){
 const e=Math.sign(z),h=group(g,x,r,z)
 disc(h,black,0,0,0,r,.208,near?36:16)
 disc(h,trim,0,0,e*.108,r*.771,.013)
 disc(h,near?metal:alloy,0,0,e*.116,r*.683,.008)
 if(near){
 disc(h,dark,0,0,e*.123,r*.595,.009)
 for(let i=0;i<7;i++)panel(h,alloy,4,1,(u,v)=>{
 let a=i*2*pi/7+u*.31+v*(.426-.255*u)
 return [Math.cos(a)*r*(.14+u*.53),Math.sin(a)*r*(.14+u*.53),e*(.132+.013*Math.sin(pi*u))]
 })
 disc(h,trim,0,0,e*.136,r*.177,.027,10);disc(h,alloy,0,0,e*.153,r*.097,.005,10)
 h.name='axle';merge(h)
 }else{h.children.slice().forEach(o=>g.attach(o));g.remove(h)}
}
function passenger(g,m,suv,near){
 const L=suv?2.37:2.29,W=suv?.975:.926,H=suv?1.03:.927,R=suv?.377:.345,A=suv?1.475:1.419
 const width=x=>W-.119*Math.pow(Math.abs(x)/L,6)+.023*Math.exp(-(((Math.abs(x)-A)/.5)**2))
 const belt=x=>H+.056*x/L-.116*(Math.max(0,-x/L)**4)
 const bottom=x=>{
 let d=Math.abs(Math.abs(x)-A),r=R+.033
 return d<r?R+Math.sqrt(r*r-d*d):Math.max(.177,R-3*(d-r))
 }
 let sections=near?88:32
 for(let e of [-1,1]){
 const side=(x,v)=>[x,mix(bottom(x),belt(x),v),e*(width(x)+.024*Math.sin(pi*v)-.02*(1-v)**7)]
 panel(g,m,sections,near?9:3,(u,v)=>side((2*u-1)*L,v))
 if(near){
 for(let x of [-A,A]){
 line(g,suv?trim:m,.014,28,u=>{let a=pi*u,X=x+(R+.037)*Math.cos(a);return [X,R+(R+.037)*Math.sin(a),e*(width(X)+.006)]})
 panel(g,dark,22,1,(u,v)=>[x+(R+.031)*Math.cos(pi*u),R+(R+.031)*Math.sin(pi*u),e*(W-.255*v)])
 }
 line(g,trim,.028,10,u=>side(mix(-.984,.984,u),.024))
 for(let x of [-.992,.135,1.031])line(g,trim,.0042,9,u=>side(x,u))
 for(let x of [-.021,.859])box(g,alloy,x,belt(x)-.133,e*(width(x)+.024),.145,.021,.017)
 box(g,trim,-.887,H+.066,e*(W+.039),.136,.049,.185,.023)
 box(g,m,-.903,H+.087,e*(W+.044),.135,.044,.183,.021)
 box(g,white,-.975,H+.08,e*(W+.07),.008,.012,.096)
 }
 }
 box(g,trim,0,.242,0,L*1.96,.164,W*1.61)
 const x0=-1.34,x1=suv?2.169:1.963
 for(let [x,y] of [[-L,x0],[x1,L]])panel(g,m,near?14:5,near?18:6,(u,v)=>{
 let X=mix(x,y,u),z=2*v-1;return [X,belt(X)+.041*(1-z**4),width(X)*z]})
 const roof=curve([[x0,0,0],[-.94,.279,.085],[-.50,suv?.571:.43,.144],[-.23,suv?.659:.493,.155],[.374,suv?.683:.509,.159],[.929,suv?.669:.466,.154],[suv?1.59:1.28,suv?.633:.367,.136],[suv?1.941:1.589,suv?.517:.195,.084],[x1,0,0]])
 const body=(u,v,e)=>{let {x,y,z}=roof.getPoint(u);return [x,belt(x)+v*y,e*(width(x)-v*z)]}
 const glassTop=(u,t)=>{let [x,y,z]=body(u,1,1);return [x,y+.041*(1-t**4),z*t]}
 for(let [a,b,c] of [[0,.309,glass],[.309,suv?.834:.657,m],[suv?.834:.657,1,glass]]){
 panel(g,c,near?20:7,near?14:6,(u,v)=>glassTop(mix(a,b,u),2*v-1))
 }
 for(let e of [-1,1]){
 panel(g,glass,near?44:17,near?7:2,(u,v)=>body(u,v,e))
 for(let [a,b,c] of [[0,.088,m],[.424,.456,trim],[suv?.822:.781,1,m]]){
 panel(g,c,near?10:4,5,(u,v)=>{let p=body(mix(a,b,u),v,e);p[2]+=e*.007;return p})
 }
 line(g,m,.025,near?34:15,u=>body(u,1,e))
 if(near){
 line(g,alloy,.006,34,u=>body(u,0,e))
 if(suv)line(g,metal,.019,22,u=>{let p=glassTop(.305+.526*u,.872*e);p[1]+=.022;return p})
 }
 }
 for(let e of [-1,1]){
 let X=e*L,front=e===-1
 const face=(v,y,o=0)=>[X+e*(.103*(1-v**4)+o),y,v*width(X)]
 panel(g,m,near?26:10,5,(u,v)=>face(2*u-1,mix(.181,belt(X)+.041*(1-(2*u-1)**4),v)))
 const strip=(a,b,y,h,c,o)=>panel(g,c,near?16:6,1,(u,v)=>face(mix(a,b,u),y+h*v+.036*mix(a,b,u)**2,o))
 let Y=belt(X)-.188
 strip(-.969,.969,.202,.092,trim,.009)
 strip(-.993,.993,Y,.126,trim,.012)
 strip(-.942,.942,Y+.077,.02,front?white:red,.02)
 for(let side of [-1,1]){
 strip(.51*side,.968*side,Y+.02,.043,front?white:red,.023)
 if(near){
 strip(.755*side,.95*side,.339,.018,front?white:red,.015)
 if(!front)for(let i=0;i<6;i++)strip(side*(.577+i*.061),side*(.605+i*.061),Y+.025,.062,red,.026)
 }
 }
 box(g,dark,X+e*.113,.454,0,.019,.137,.476)
 box(g,metal,X+e*.126,.463,0,.007,.086,.389)
 if(!front&&near){
 box(g,alloy,X+e*.13,Y+.054,0,.019,.055,.079)
 if(suv)box(g,m,1.925,1.665,0,.191,.05,1.527,.021)
 }
 }
 for(let x of [-A,A])for(let e of [-1,1])wheel(g,x,e*(W-.078),R,near)
 shadow(g,L*2,2*W)
}
function hauler(g,m,near){
 box(g,trim,0,.496,0,6.49,.33,1.948)
 box(g,m,-2.439,1.332,0,1.625,1.945,2.01,near?.115:0)
 box(g,glass,-2.473,1.798,0,1.613,.701,2.029,near?.08:0)
 box(g,m,-2.26,2.374,0,1.31,.372,1.941,near?.16:0)
 box(g,m,.962,1.891,0,4.984,2.206,2.129,near?.053:0)
 box(g,trim,3.459,1.884,0,.043,2.076,2.035)
 box(g,metal,3.406,.396,0,.156,.146,2.095)
 for(let e of [-1,1]){
 box(g,m,3.488,1.884,e*.495,.021,2.012,.963)
 box(g,trim,-2.893,1.579,e*1.14,.154,.292,.109)
 box(g,red,3.495,.61,.77*e,.051,.11,.414)
 box(g,white,-3.262,.89,e*.73,.033,.111,.426)
 box(g,red,3.506,2.816,e*.872,.033,.063,.13)
 if(near){
 for(let j=0;j<21;j++)box(g,alloy,-1.421+j*.235,1.895,e*1.067,.024,2.118,.023)
 for(let j=0;j<6;j++)box(g,amber,-1.31+j*.895,.835,e*1.079,.149,.044,.025)
 for(let y of [1.143,1.903,2.615])box(g,metal,3.516,y,e*.904,.041,.091,.197)
 for(let z of [.192,.689])box(g,metal,3.509,1.882,z*e,.04,1.96,.033)
 box(g,trim,3.535,1.396,e*.414,.022,.068,.539)
 box(g,red,3.503,.943,e*.508,.014,.053,.896)
 box(g,alloy,.027,.583,e*1.013,2.75,.127,.078)
 }
 for(let x of [-2.437,1.886,2.786])wheel(g,x,e*.917,.417,near)
 }
 shadow(g,6.97,2.123)
}
export function makeTraffic(parent){
 const templates=new Map()
 return function vehicle(type,index){
 const key=type+'-'+index%4
 if(!templates.has(key)){
 let models=[true,false].map(near=>{
 let g=new T.Group(),m=mat(tone[index%4],'srpaint')
 if(type==='truck')hauler(g,m,near);else passenger(g,m,type==='suv',near)
 merge(g);return g
 })
 templates.set(key,models)
 }
 let obj=group(parent),[detail,simple]=templates.get(key).map(g=>g.clone())
 obj.add(detail,simple)
 obj.userData.type=type
 const wheels=detail.children.filter(o=>o.name==='axle')
 obj.userData.refresh=(travel,brake)=>{
 let near=Math.abs(obj.position.x)<(detail.visible?33:29)
 detail.visible=near;simple.visible=!near
 if(near)for(let w of wheels)w.rotation.z=travel/w.position.y
 for(let o of (near?detail:simple).children)if(o.name==='stop'||o.material===red){
 o.name='stop';o.material=brake?mat('#ff2541','lit'):red
 }
 }
 return obj
 }
}

// Roadside objects use a shared local origin so markers and mesh never drift apart.
export function works(world){
 const cone=mat('#ff6221','road'),reflect=mat('#f4f4f1','lit'),yellow=mat('#ffb638','road')
 let sets=[]
 function cylinder(g,m,x,y,z,a,b,h){
 return mesh(g,new T.CylinderGeometry(a,b,h,18),m,x,y,z)
 }
 for(let e of [-1,1]){
 let g=group(world,0,0,e*5.89)
 for(let i=0;i<6;i++){
 let c=group(g,i*2.09,0,-e*.119)
 box(c,dark,0,.024,0,.459,.044,.459)
 box(c,cone,0,.058,0,.393,.035,.393)
 for(let [a,b,m] of [[0,.29,cone],[.29,.452,reflect],[.452,.619,cone],[.619,.761,reflect],[.761,1,cone]]){
 cylinder(c,m,0,.071+.343*(a+b),0,.172-.127*b,.172-.127*a,.686*(b-a))
 }
 cylinder(c,cone,0,.757,0,.052,.052,.018)
 cylinder(c,trim,0,.768,0,.031,.031,.003)
 shadow(c,.55,.49);merge(c)
 }
 for(let n=0;n<4;n++){
 let c=group(g,-1.716-n*2.02,0,0)
 box(c,trim,0,.061,0,1.94,.116,.546)
 box(c,cone,0,.183,0,1.963,.211,.531)
 box(c,cone,0,.474,0,1.946,.524,.294)
 box(c,reflect,0,.74,0,1.95,.073,.337)
 for(let j=0;j<6;j++){
 panel(c,reflect,1,1,(u,v)=>[-.921+j*.303+.153*u+.118*v,.304+v*.373,-e*.151])
 }
 for(let x of [-.756,.756])box(c,dark,x,.581,0,.179,.079,.32)
 if(n===0){
 cylinder(c,trim,0,.952,0,.032,.032,.393)
 box(c,trim,0,1.209,0,.104,.523,.59)
 for(let j of [-1,1])box(c,yellow,.069,1.21+j*.076,0,.027,.074,.379).rotation.x=-e*j*.497
 cylinder(c,amber,0,1.534,0,.082,.091,.134)
 }
 shadow(c,1.97,.531);merge(c)
 }
 sets.push({g,e})
 }
 return (distance,highway,remaining)=>{
 for(let {g,e} of sets){
 let offset=e>0?16:54
 let x=(((distance-offset+28)%85+85)%85)-28
 g.position.x=x
 g.visible=x<17&&(highway||Math.abs(remaining+x)>21)
 }
 }
}
export function walker(city,side){
 const g=group(city,7+side*.46,0,side*6.3),jacket=mat(side>0?'#68dcde':'#f5ad52','road'),skin=mat('#deb493','road'),jeans=mat('#364b68','road')
 g.rotation.y=side>0?pi:0
 function oval(parent,m,x,y,z,a,b,c){
 const o=mesh(parent,new T.SphereGeometry(1,12,9),m,x,y,z);o.scale.set(a,b,c)
 }
 oval(g,skin,0,1.592,.019,.112,.146,.116)
 oval(g,trim,0,1.661,-.009,.117,.098,.118)
 oval(g,skin,0,1.464,0,.067,.09,.065)
 oval(g,jacket,0,1.197,0,.211,.338,.132)
 oval(g,jeans,0,.929,-.007,.176,.128,.124)
 box(g,trim,0,1.19,-.137,.282,.368,.125,.05)
 for(let e of [-1,1])line(g,trim,.018,9,u=>[e*.137,1.365+.053*Math.sin(u*pi)-.254*u*u,-.158+.255*u])
 shadow(g,.55,.63)
 let limbs=[]
 for(let e of [-1,1]){
 let leg=group(g,e*.093,.929,0),knee=group(leg,0,-.436,0),arm=group(g,e*.209,1.382,0)
 oval(leg,jeans,0,-.209,0,.085,.265,.094)
 oval(knee,jeans,0,-.192,-.012,.064,.246,.069)
 box(knee,alloy,0,-.438,.04,.131,.087,.247,.041)
 oval(arm,jacket,0,-.144,0,.066,.193,.071)
 oval(arm,jacket,0,-.405,.057,.053,.167,.06)
 oval(arm,skin,0,-.563,.094,.044,.069,.047)
 merge(leg);merge(arm);merge(knee);limbs.push({leg,knee,arm,e})
 }
 merge(g)
 return {g,side,limbs}
}

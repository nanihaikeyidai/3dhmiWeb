import {project,glow} from './sky.js'
import {clamp,pi,V} from './model.js'
const mix=(a,b,t)=>a+(b-a)*t
const gradient=(c,x0,y0,x1,y1,stops)=>{
 const g=c.createLinearGradient(x0,y0,x1,y1)
 stops.forEach(([s,k])=>g.addColorStop(s,k));return g
}
export function showroom(c,w,h,cam,s,yaw,elev,t,inside){
 let day=s.time===0,night=s.time===2
 const y0=clamp(.483-(elev-.145)*.74,.015,.58)*h
 const W=w,H=h,A=yaw+.85
 c.save()
 c.fillStyle=gradient(c,0,0,0,h,[[0,day?'#293648':'#04060b'],[.43,day?'#647686':night?'#111628':'#17212d'],[1,'#020408']]);c.fillRect(0,0,w,h)
 const high=night?'#447fc5':day?'#eff9ff':'#c9ddf5'
 const arc=u=>y0-h*.081*((u-.5)**2)*4
 const bounce=.55+.33*Math.cos(A*2)
 glow(c,W*bounce,y0,W*.84,H*.48,day?'#e7f3ff94':night?'#274174a8':'#546c91a1','#060b1000')
 let pitch=Math.max(12,W*.018),off=(A*w*.44)%(pitch*7)
 for(let i=-8;i<Math.ceil(W/pitch)+9;i++){
 let x=i*pitch+off,u=x/w,y=arc(u)
 let shade=.66+.3*Math.cos(i*.14-.78*t*.02)
 c.fillStyle='rgba(0,3,6,'+shade*.36+')'
 c.beginPath();c.moveTo(x,y);c.lineTo(x+pitch*.38,y);c.lineTo(x+pitch*.38+(u-.5)*H*.15,0);c.lineTo(x+(u-.5)*H*.15,0);c.fill()
 c.strokeStyle='rgba(203,221,240,'+shade*.095+')';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+(u-.5)*H*.15,0);c.stroke()
 }
 c.fillStyle=gradient(c,0,0,0,y0,[[0,'#050812ca'],[.52,'#060c150e'],[1,'#07101c7d']]);c.fillRect(0,0,w,y0)
 c.beginPath();c.moveTo(-1,H);for(let i=-1;i<=101;i++)c.lineTo(i/100*W,arc(i/100));c.lineTo(W,H);c.closePath()
 c.fillStyle=gradient(c,0,Math.max(0,y0-H*.09),0,H,[[0,day?'#adb8c5':'#222f41'],[.21,day?'#99a9b9':night?'#152238':'#3b4b60'],[.57,day?'#344353':'#131c28'],[1,'#04060a']]);c.fill()
 c.save();c.clip()
 glow(c,W*bounce,y0,W*.55,H*.4,day?'#f8ffffb3':'#c5e3ff75','#97c7ff00')
 for(let i=0;i<2;i++){
 let x=frac(.07+i*.66+A*.4)
 glow(c,W*x,y0,w*.095,h*.55,'#c5ebff37','#b1d8ff00')
 }
 c.restore()
 function frac(x){return x-Math.floor(x)}
 for(let m of [0,1]){
 c.beginPath();for(let i=-1;i<=101;i++)c.lineTo(i/100*W,arc(i/100)-H*(.009+m*.009))
 c.strokeStyle=m?'#000a':high;c.shadowBlur=m?0:16;c.shadowColor=high;c.lineWidth=m?.9:H*.0021;c.stroke();c.shadowBlur=0
 }
 for(let i=0;i<3;i++){
 let x=w*frac(.15+i*.365+A*.34+.069*Math.sin(t*.24+i))
 let y=arc(x/w)
 glow(c,x,y-H*.005,w*.16,h*.087,day?'#ebfaff9a':night?'#41afffa3':'#acc9e982','#bad4e900')
 }
 if(inside<.45){
 // Project the circumference of the turntable into the same camera as the vehicle.
 let alpha=clamp(1-inside*3)
 for(let r of [3.65,3.68,3.74]){
 c.beginPath()
 for(let i=0;i<=220;i++){let a=pi*i/110;let p=project(cam,Math.cos(a)*r,0,Math.sin(a)*r);c.lineTo(p[0],p[1])}
 c.strokeStyle=r===3.68?'#b8ced367':r===3.65?'#00000088':'#1619225e';c.globalAlpha=alpha;c.lineWidth=r===3.65?2:1;c.stroke()
 }
 c.globalAlpha=alpha
 for(let [x,z,r,b,a] of [[0,0,3.55,1.7,.85],[0,0,3.06,1.49,.94],[0,0,2.69,1.23,.99],...[-1.515,1.495].flatMap(x=>[-.855,.855].map(z=>[x,z,.48,.244,1]))]){
 let [X,Y]=project(cam,x,0,z),[U,B]=project(cam,x+r,0,z),[F,G]=project(cam,x,0,z+b)
 c.save();c.transform(U-X,B-Y,F-X,G-Y,X,Y);glow(c,0,0,1,1,'rgba(0,2,6,'+a+')','#02040700');c.restore()
 }
 }
 c.restore()
}

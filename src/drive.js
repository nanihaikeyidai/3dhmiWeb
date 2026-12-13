import {spectrum} from './sound.js'
import {makeTraffic,works,walker} from './traffic.js'
import {V,group,box,panel,mesh,mat,clamp,merge,pi,mix} from './model.js'
import * as T from 'three'
import {project,glow} from './sky.js'
const mod=(x,n)=>((x%n)+n)%n
export function drive(scene,s){
 const buildings=[],world=group(scene),street=group(world),cityBase=group(world),city=group(world),freeway=group(world),tile=group(world)
 const asphalt=mat('#34425a','asphalt'),lines=mat('#c2dcfa','road'),rail=mat('#819bb8','road'),cross=mat('#7186a5','road'),edge=mat('#6cddff','road'),shade=mat('#162537','road'),path=mat('#1485dc','lit'),white=mat('#deefff','lit'),red=mat('#ff4b50','lit'),green=mat('#41ffca','lit'),skyline=mat('#55718d','city'),tower=mat('#3f5876','city'),glowLine=mat('#8fb3d5','city')
 let curve=0,speed=0,time=0,travel=0,remaining=0,light=0,phase=0
 function quad(g,m,x,y,z,l,w){panel(g,m,Math.max(1,Math.floor(l/4)),1,(u,v)=>[x+(u-.5)*l,y,z+(v-.5)*w])}
 for(let j=-1;j<=1;j++)quad(street,asphalt,-52,-.037,j*4.36,176,4.369)
 for(let e of [-1,1]){
 quad(street,rail,-52,-.021,e*6.44,176,.173)
 quad(street,shade,-52,-.023,e*6.29,176,.092)
 for(let i=-7;i<30;i++){
 let x=-i*5
 box(freeway,rail,x,.301,e*6.32,5.009,.218,.119)
 box(freeway,cross,x,.596,e*6.32,5.009,.078,.09)
 box(freeway,white,x,.568,e*6.251,.23,.05,.034)
 }
 }
 for(let e of [-1,1])for(let j=0;j<6;j++)quad(cityBase,asphalt,-52,-.04,e*(9+5*j),176,5.01)
 for(let k=0;k<3;k++)panel(street,k===0?mat('#1c3045','road'):shade,36,1,(u,v)=>{
 let a=2*pi*u,q=t=>Math.sign(t)*Math.pow(Math.abs(t),.62)
 return [q(Math.cos(a))*v*(2.97-k*.24),.001+k*.003,q(Math.sin(a))*v*(1.338-.135*k)]
 })
 for(let e of [-1,1]){
 quad(street,lines,-53,-.016,e*5.4,172,.11)
 quad(street,rail,-53,-.028,e*6.7,172,.043)


 }
 for(let i=-5;i<=36;i++)for(let e of [-1,1]){
 quad(tile,lines,-i*5,-.014,e*1.8,2.83,.097)
 box(tile,rail,-i*5,.286,e*6.32,.12,.64,.13)
 }
 for(let i=-2;i<=12;i++)for(let e of [-1,1]){
 let h=3+Math.abs(Math.sin(i*73+e*35))*10,z=(17+Math.sin(i*7+e))*e,x=-i*11
 let row=group(world)
 box(row,i%2?tower:skyline,x,h*.5,z,8,h,7)
 for(let k=1;k<h;k+=2)box(row,glowLine,x,k,z-e*3.51,7.95,.04,.05)
 for(let k of [-3.9,0,3.9])box(row,glowLine,x+k,h/2,z-e*3.51,.037,h,.038)
 box(row,rail,x,1.9,e*7.25,.065,3.8,.065)
 box(row,rail,x,3.8,e*6.845,.09,.06,.885)
 box(row,white,x,3.76,e*6.55,.14,.04,.46)
 merge(row);buildings.push({row,x})
 }
 const spectrumMesh=panel(world,mat('#35c9ee','lit'),1,287,(u,v)=>[u,.02,v])
 const bandGeo=spectrumMesh.geometry,indices=[]
 for(let i=0;i<144;i++){
 let k=i*4;indices.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 bandGeo.setIndex(indices);spectrumMesh.frustumCulled=false
 function rhythm(){
 const bins=s.music?spectrum():null
 spectrumMesh.visible=!!bins||s.music&&s.paused
 if(!bins)return
 let pos=bandGeo.attributes.position
 for(let i=0;i<144;i++){
 let level=bins[1+Math.floor(15*(1-Math.abs((i%36)/18-1)))]/255
 for(let n=0;n<4;n++){
 let a=i*pi/72+(n>1?.017:0),f=n%2?1.031+.173*level:1
 pos.setXYZ(4*i+n,Math.cos(a)*2.935*f,.026,Math.sin(a)*1.956*f)
 }
 }
 pos.needsUpdate=true;bandGeo.computeVertexNormals()
 }
 const guide=group(world)
 quad(guide,path,-28,-.012,0,56,2.36)
 for(let e of [-1,1]){
 quad(guide,mat('#46b7ff','lit'),-28,-.011,e*1.118,56,.077)
 quad(guide,mat('#2068b6','lit'),-28,-.008,e*1.223,56,.077)
 }
 for(let e of [-1,1])quad(guide,edge,-28,-.009,e*1.17,56,.046)
 for(let i=0;i<6;i++)for(let e of [-1,1])panel(guide,edge,1,1,(u,v)=>[-6-i*8+.48*u+.21*v,-.005,e*u*.62])
 let lights=[]
 quad(city,asphalt,0,-.011,0,17,128)
 for(let i=-8;i<=8;i++)for(let e of [-1,1])quad(city,lines,e*7,-.003,i*.64,2.6,.35)
 quad(city,white,9,-.001,0,.21,10.8)
 box(city,rail,-7.8,2.92,-6.5,.122,5.85,.12)
 box(city,rail,-7.8,5.8,0,.16,.12,13)
 for(let z of [-3.6,0,3.6]){
 box(city,shade,-7.68,5.33,z,.26,.615,1.68)
 for(let i=0;i<3;i++){
 let lamp=mesh(city,new T.CylinderGeometry(.181,.181,.072,16),shade,-7.512,5.32,z+(i-1)*.52);lamp.rotation.z=pi/2;lights.push({lamp,i})
 }
 }
 const traffic=makeTraffic(world),construction=works(world)
 const fleet=['sedan','truck','suv','suv','sedan','sedan','suv','truck','sedan','suv','truck','sedan'].map(traffic)
 let crossing=[traffic('sedan',0),traffic('suv',1)]
 const people=[-1,1].map(side=>walker(city,side))
 for(let g of [street,cityBase,freeway,tile,guide])merge(g)
 function reset(){travel=0;time=0;speed=0}
 function update(dt,r,cam){
 world.visible=r>.68
 if(!world.visible)return
 rhythm()
 let highway=s.road===1
 time+=dt
 phase=time%26
 // The intersection is approached, held at red, and passed in a fixed simulation cycle.
 let distance=phase<8?11*phase-.6875*phase*phase:phase<13?44:phase<18?44+1.1*(phase-13)**2:71.5+(phase-18)*11
 travel=highway?time*24:Math.floor(time/26)*159.5+distance
 speed=highway?86:Math.round((phase<8?11-1.375*phase:phase<13?0:phase<18?2.2*(phase-13):11)*3.6)
 remaining=56-distance
 light=phase<12.5?0:phase<21?2:1
 curve=highway?Math.sin(time*.172+.143)*.00286:0
 cityBase.visible=!highway;tile.position.x=mod(travel,5)
 for(let {row,x} of buildings){
 row.position.x=mod(travel-x+27,165)-27+x
 row.visible=!highway&&Math.abs(x+row.position.x+remaining)>12.6
 row.scale.y=highway?.42:1
 }
 city.visible=!highway;freeway.visible=highway;city.position.x=-remaining
 for(let {lamp,i} of lights)lamp.material=i===light?[red,mat('#ffd051','lit'),green][i]:tower
 for(let i=0;i<fleet.length;i++){
 let g=fleet[i],z=i%2===0?-3.6:3.6
 let x=-22-Math.floor((i-3)/2)*14+Math.sin(i+time*.35)*2
 if(i===0){x=-24-5*Math.sin(time*.31);z=0}
 if(i===1){x=-6.5-3.8*Math.cos(time*.47);z=3.6}
 if(i===2){x=-5-5*Math.sin(time*.37);z=-3.6}
 if(!highway){
 // Queue positions are relative to the stop line. Release with a stagger at green.
 if(i===0){
 x=distance-81-6.2*phase
 }else{
 let row=Math.floor((i-1)/2),start=-19.9+11.1*row+(i%2?0:4.7)
 let stop=-41.82+row*9.2+(i%2?0:.46)
 let go=Math.max(0,phase-13-.42*row)
 let exit=go<4?1.35*go*go:21.6+10.8*(go-4)
 if(row<2)x=distance+Math.max(start-phase*9.6,stop)-exit
 else x=-78-(row-2)*15+distance-7*phase
 }
 }else if(i===2)x=-3.7+6.4*Math.sin(time*.31)
 g.visible=x<14&&x>-112
 g.position.set(x,0,z)
 if(g.visible)g.userData.refresh(travel-x,!highway&&phase>3&&phase<13&&x>-37)

 }
 construction(travel,highway,remaining)
 crossing.forEach((g,i)=>{g.visible=!highway&&phase<12.3;g.rotation.y=i?pi/2:-pi/2;g.position.set(-remaining+(i?2:-2),0,(i?1:-1)*(mod(phase*6+i*5,36)-18));g.userData.refresh(phase*6,false)})
 for(let {g,side,limbs} of people){
 g.visible=phase<14;g.position.z=side*mix(6.4,-6.4,clamp((phase-3)/8.7));g.position.x=7+side*.46
 for(let {leg,knee,arm,e} of limbs){let a=phase>3&&phase<11.7?Math.sin(phase*7)*.35*e:0;leg.rotation.x=a;knee.rotation.x=Math.max(0,e*Math.cos(phase*7))*(a?.39:0);arm.rotation.x=-a}
 }
 guide.scale.x=highway||remaining<0||light===2?1:clamp((remaining-8.8)/56,.045,1)
 world.position.y=0;world.scale.y=clamp((r-.68)/.32,.002,1)
 let route=document.querySelector('#journey'),lane=document.querySelector('#lane')
 if(route&&lane){
 let to=remaining-9
 const label=highway?'沿高架主路行驶':to>0?(speed?Math.ceil(to)+' m · 前方路口':light===0?'等待绿灯':'绿灯通行'):to>-21?'直行通过路口':'沿当前车道直行'
 const sub=highway?'云海高架  ·  中间车道':to>0&&light===0?'湖滨大道  ·  红灯 '+Math.ceil(12.5-phase)+' s':'湖滨大道  ·  直行车道'
 if(route.textContent!==label)route.textContent=label
 if(lane.textContent!==sub)lane.textContent=sub
 }
 let speedEl=document.querySelector('#speed');if(speedEl&&speedEl.textContent!==String(speed))speedEl.textContent=speed
 }
 function hud(c,cam){
 let W=innerWidth,H=innerHeight,ui=clamp(Math.min(W/1380,H/850),.87,2)
 if(s.angle===0){
 let haze=c.createLinearGradient(0,0,0,H*.35)
 haze.addColorStop(0,'#04142783');haze.addColorStop(1,'#324a6300')
 c.fillStyle=haze;c.fillRect(0,0,W,H*.35)
 let [ux,uy]=project(cam,-135,0,curve*132*132)
 if(s.road&&uy>0&&uy<H*.45){
 let tint=s.time===0?'#dbeeff':s.time===1?'#ffd2ac':'#598eba'
 glow(c,ux,uy,W*.197,H*.1,tint+'8a',tint+'00')
 }
 }
 
 if(!s.road&&remaining>9&&remaining<65&&W<=950){
 c.save();c.translate(W*.5,H*.13);c.scale(ui,ui);c.translate(-W*.5,-H*.13);if(W<680)c.translate(0,-H*.055)
 let col=['#ff777e','#ffd36b','#6dffdc'][light]
 c.fillStyle='#061932be';c.beginPath();c.roundRect(W*.5-82,H*.13,164,42,21);c.fill()
 c.fillStyle=col;c.beginPath();c.arc(W*.5-55,H*.13+21,6,0,pi*2);c.fill();c.textAlign='center';c.font='15px sans-serif';c.fillText('路口  '+Math.ceil(remaining-9)+' m',W*.5+9,H*.13+26);c.restore()
 }
 for(let g of fleet.slice(0,3)){
 if(!g.visible||g.position.x>-.5)continue
 let [x,y,z]=project(cam,g.position.x,g.userData.type==="truck"?3.3:g.userData.type==="suv"?2.22:2,g.position.z+curve*Math.min(0,g.position.x+3)**2)
 if(z>1||y<H*.21||x<W*.217&&y<H*.43||y>H*.73||s.angle===1)continue
 c.save();c.translate(x,y);c.scale(ui,ui)
 c.font='500 14px sans-serif';c.fillStyle='#0b1e33c4';c.beginPath();c.roundRect(-28,-22,56,24,12);c.fill()
 c.fillStyle='#e8f4ff';c.textAlign='center';c.fillText(Math.round(Math.hypot(g.position.x,g.position.z))+' m',0,-5)
 c.restore()
 }
 }
 return {update,reset,hud,bend:()=>world.visible?curve:0,travel:()=>world.visible?travel:0}
}

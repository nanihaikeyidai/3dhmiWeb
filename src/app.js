import {play} from './sound.js'
import * as T from 'three'
import {makeCar,paint,glass,V,clamp,pi,mix,aqua} from './model.js'
import {renderer} from './render.js'
import {landscape,project,glow} from './sky.js'
import {reflections} from './reflections.js'
import {ui} from './ui.js'
import {drive} from './drive.js'
const $=s=>document.querySelector(s)
const scene=new T.Scene(),vehicle=makeCar(scene),cam=new T.PerspectiveCamera(23,innerWidth/innerHeight,.015,400),render=renderer($('#car')),sky=landscape($('#world')),trace=reflections($('#rays'),vehicle),fx=$('#effects').getContext('2d')
const s={sun:.63,lamps:true,time:1,weather:'clear',page:'home',rt:true,doors:[false,false,false,false],lock:false,trunk:false,seat:0,power:true,temp:22,cool:true,fan:3,auto:false,angle:0,paused:false,road:0,color:paint.userData.hex,pop:false,ambient:0,gloss:94,studio:true,detail:0,music:false}
const home=-.82,smooth=t=>(t=clamp(t),t*t*(3-2*t)),inside=()=>['ac','inside'].includes(s.page),sr=()=>s.page==='sr'
let closeWheel=0,closeLamp=0,compact,topView=0,orbit=0
let yaw=home,elev= .131,zoom=1,Y=yaw,E=elev,Z=zoom,focus=0,seat=0,pan=0,tilt=0,cab=0,road=0,last=0,dirty=true,quality=false,trunk=0,clock=0
const dash=ui(s,act),sim=drive(scene,s)
const performancePanel=document.createElement('div')
performancePanel.setAttribute('aria-label','性能监测')
performancePanel.style.cssText='position:fixed;left:8px;top:8px;z-index:9999;padding:7px 9px;border-radius:6px;background:rgba(0,0,0,.75);color:#b8f7d4;font:12px/1.4 monospace;white-space:pre;pointer-events:none;min-width:150px'
document.body.appendChild(performancePanel)
let perfStart=0,perfFrames=0,perfElapsed=0,perfMax=0,perfPrevious=0
function center(){s.detail=0;Y=home;E= .131;Z=1;pan=tilt=0}
function doorsClose(){s.doors.fill(false);s.trunk=false}
function act(k){
 if((['studio','swap','lake'].includes(k)||/^[tw]\d$/.test(k)||/^c\d$/.test(k))&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.startViewTransition(()=>{apply(k);tick(performance.now(),true)})
 }else apply(k)
}
function apply(k){
 dirty=true
 if(!['studio','lake'].includes(k)&&k!=='weather'&&!/^[tw]\d$|^rt$/.test(k))s.pop=false
 if(['home','inside','ac','paint','doors','sr'].includes(k)){
 if(s.detail)center()
 if(s.music&&k!=="sr"){play(false);s.music=false}
 let old=s.page
 s.page=k;document.body.dataset.page=k
 if(k==='home'||old==='sr'||k==='inside'||k==='ac')center()
 if(k==='doors'){Y=-.25;E=.275;Z=1}
 if(k==='sr'){center();doorsClose();s.paused=false;s.angle=0;sim.reset()}
 if(k==='ac'&&old!=='ac')s.power=true
 if(inside()&&s.lock){s.lock=false;dash.toast('已解锁主驾车门')}
 }else if(k==='center'){center();s.seat=0}
 else if(['studio','lake','swap'].includes(k)){
 s.studio=k==='swap'?!s.studio:k==='studio';if(s.studio)s.weather='clear'
 }
 else if(k==='detail'){
 s.detail=(s.detail+1)%3
 if(!s.detail)center()
 else {Y=s.detail===1?-.31:-1.091;E=s.detail===1?.095:.158;Z=1}
 }
 else if(k==='weather')s.pop=!s.pop
 else if(k==='lock'){s.lock=!s.lock;if(s.lock)doorsClose();dash.toast(s.lock?'车门已上锁':'车门已解锁')}
 else if(k==='trunk'||/^d\d/.test(k)){
 if(s.lock){dash.toast('请先解锁车辆');return}
 if(s.detail)center()
 if(k==='trunk'){s.trunk=!s.trunk;Y=s.trunk?1.04:home;E=s.trunk?.264:.163;Z=1}
 else {let i=+k[1];s.doors[i]=!s.doors[i];Y=i>=2?-pi+.34:-.34;E=.265;Z=1}
 }else if(k==='shut'){doorsClose();Y=-.25;dash.toast('车门及后备箱已关闭')}
 else if(k==='lamps'){s.lamps=!s.lamps;dash.toast(s.lamps?'车灯已开启':'车灯已关闭')}
 else if(/^t\d/.test(k))s.time=+k[1]
 else if(/^w\d/.test(k)){s.weather=['clear','rain','snow'][+k[1]];if(s.weather!=='clear')s.studio=false}
 else if(k==='rt')s.rt=!s.rt
 else if(k==='ambient'){
 s.ambient=(s.ambient+1)%5
 aqua.userData.hex=['#69e2ff','#bb87ff','#ff936b','#57f7af','#131823'][s.ambient]
 dash.toast('氛围灯 · '+['冰蓝','暮紫','暖橙','薄荷','关闭'][s.ambient])
 }
 else if(k.startsWith('seat')){s.seat=+k[4];pan=tilt=0}
 else if(k==='minus'||k==='plus'){s.temp=clamp(s.temp+(k==='plus'?1:-1),16,30);s.power=true;if(s.auto)s.fan=clamp(Math.abs(24-s.temp),1,7);dash.toast('空调  '+s.temp+'°C')}
 else if(k==='down'||k==='up'){s.power=true;s.auto=false;s.fan=clamp(s.fan+(k==='up'?1:-1),1,7)}
 else if(k==='cool'||k==='auto'||k==='power'){s[k]=!s[k];if(k!=='power')s.power=true;if(k==='auto'&&s.auto)s.fan=clamp(Math.abs(24-s.temp),1,7)}
 else if(k==='angle'){s.angle=(s.angle+1)%3;center()}
 else if(k==='music'){
 if(s.paused)s.paused=false
 s.music=!s.music
 play(s.music).catch(()=>{s.music=false;dash.toast('当前浏览器无法播放音频');dash.update()})
 }
 else if(k==='pause'){s.paused=!s.paused;if(s.music)play(!s.paused)}
 else if(k.startsWith('road')){s.road=+k[4];sim.reset()}
 s.sun=([1,.65,.224][s.time])*(s.weather==='clear'?1:.71)
 paint.userData.hex=s.color
 if(k!=='custom'&&k!=='gloss')dash.update()
}
const picker=new T.Raycaster()
let tap=null
function pick(x,y){
 if(road>0||cab>0||s.detail||!vehicle.root.visible||!['home','doors'].includes(s.page))return
 picker.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam)
 let hit=picker.intersectObject(vehicle.root,true).find(h=>h.object.visible&&h.object.parent.visible)
 if(!hit)return
 let obj=hit.object
 while(obj&&obj!==vehicle.root){
 let d=vehicle.doors.find(d=>d.door===obj)
 if(d){act('d'+d.index);return}
 if(obj===vehicle.hatch){act('trunk');return}
 obj=obj.parent
 }
}
let pointers=new Map(),dist=()=>{let [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
window.onpointerdown=e=>{
 if(e.target.closest('button,nav,#pop,#panel,label,input'))return
 if(s.pop){act('weather');return}
 tap=pointers.size?null:[e.clientX,e.clientY]
 pointers.set(e.pointerId,[e.clientX,e.clientY])
}
window.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>6)tap=null
 let [x,y]=pointers.get(e.pointerId),d=pointers.size===2?dist():0
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 if(d){Z=clamp(Z*d/dist(),.6,1.7);return}
 let dx=(e.clientX-x)/innerWidth,dy=(e.clientY-y)/innerHeight
 if(s.detail&&Math.abs(dx)+Math.abs(dy)>.0001){s.detail=0;dash.update()}
 if(inside()){pan=clamp(pan+dx*2.7,-1.18,1.18);tilt=clamp(tilt+dy*1.5,-.65,.45)}
 else {if(sr()&&s.angle!==2){s.angle=2;dash.update()}Y-=dx*4.8;E=clamp(E+dy*1.4,.025,1.18)}
 dirty=true
}
window.onpointerup=e=>{if(pointers.has(e.pointerId)&&tap)pick(...tap);tap=null;pointers.delete(e.pointerId)}
window.onpointercancel=e=>{tap=null;pointers.delete(e.pointerId)}
window.onwheel=e=>{Z=clamp(Z*Math.exp(e.deltaY*.0008),.62,1.7);dirty=true}
window.onkeydown=e=>{if(e.target.tagName==='INPUT')return;if(e.key==='Escape')act(s.pop?'weather':'home');if(e.key==='ArrowLeft')Y-=.26;if(e.key==='ArrowRight')Y+=.26}
window.onresize=()=>{dirty=true}
function setupCamera(){
 let w=innerWidth,h=innerHeight,ratio=w/h,narrow=ratio<.96
 let distance=10.76*zoom*(h<620&&w>h?1.01:1)* Math.max(1,(narrow?1.165:1.35)/ratio)*(1+focus*.082)
 let angle=mix(yaw,-.065,smooth(cab/.37)),el=mix(elev,.086,smooth(cab/.36))
 let dest=V(-.099,.666-focus*.225-(h<620&&w>h?.24:0),0)
 let pos=V(Math.sin(angle)*distance,.68+el*distance,Math.cos(angle)*distance)
 let fov=22.8
 if(closeWheel+closeLamp>0){
 let f=closeWheel+closeLamp
 let target=V(-1.515,.398,.94).multiplyScalar(closeWheel).addScaledVector(V(-2.48,.515,.426),closeLamp).multiplyScalar(1/f)
 let r=mix(distance,Math.max(1,1.36/ratio)*Math.max(2.41,3.31*zoom),f)
 let delta=target.clone().multiplyScalar(f)
 pos.set(Math.sin(angle)*r,.68+el*r,Math.cos(angle)*r).add(delta);pos.y-=f*.68
 dest.lerp(target,f)
 }
 if(cab>0){
 let a=smooth((cab-.21)/.44),b=smooth((cab-.55)/.45)
 let z=seat<1?mix(.386,0,seat):mix(0,-.396,seat-1)
 pos.lerp(V(-.19,1.126,1.63),a).lerp(V(.057,1.204,z),b)
 dest.lerp(V(-.36,.864,0),a).lerp(V(-1.21,.532,z*.37+pan),b);dest.y+=tilt*b
 fov=mix(fov,narrow?106:78,smooth((cab-.32)/.64))
 }
 if(road>0){
 let top=topView,az=orbit
 let r=smooth(road),azimuth=mix(angle,pi*.5-az,r),length=mix(distance,mix(12.8,5,top)*zoom,r)
 pos.set(Math.sin(azimuth)*length,mix(.68+el*distance,mix(4.48,18,top)+(elev-.163)*8,r),Math.cos(azimuth)*length)
 dest.lerp(V(-mix(4.1,.36,top),h<620?-.64:.43,0),r);fov=mix(fov,narrow?62:38,r)
 }
 cam.position.copy(pos);cam.lookAt(dest);cam.fov=fov;cam.aspect=ratio;cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
function opaque(vehicle){
 let open=vehicle.doors.some(d=>d.t>.001)
 vehicle.cabin.visible=vehicle!==compact||cab>.02||open||trunk>.005
 vehicle.root.traverse(o=>{if(o.material?.userData?.finish==="glass")o.visible=cab<.63})
}
function extras(t){
 let w=innerWidth,h=innerHeight,d=(road>0?Math.min(devicePixelRatio,1,Math.sqrt(1200000/(w*h))):Math.min(devicePixelRatio,1.6))
 if(fx.canvas.width!==Math.round(w*d)||fx.canvas.height!==Math.round(h*d)){fx.canvas.width=Math.round(w*d);fx.canvas.height=Math.round(h*d);fx.scale(d,d)}
 fx.clearRect(0,0,w,h)
 if(road>.95)sim.hud(fx,cam)
 if(cab<.15&&road<.1&&s.lamps&&Math.sin(yaw)<-.18){
 fx.globalCompositeOperation='lighter'
 for(let z of [-.54,.54]){
 if(z<0&&Math.cos(yaw)>.45||z>0&&Math.cos(yaw)<-.45)continue
 let [x,y]=project(cam,-2.583,.565,z),r=w*.064/zoom
 glow(fx,x,y,r,r*.55,'#96cfff47','#498aff00');glow(fx,x,y,r*1.34,r*.044,'#beefff86','#499cff00')
 }
 fx.globalCompositeOperation='source-over'
 }
 if(cab>.94)interiorFX(fx,t)
 if(s.lamps&&road<.12&&cab===0&&s.time===2&&Math.sin(yaw)<-.25){
 for(let z of [-.58,.58]){
 let [x,y]=project(cam,-3.39,.008,z)
 glow(fx,x,y,innerWidth*.082,innerHeight*.026,'#92d2ff52','#65aaff00')
 }
 }
 if(s.weather!=='clear'){
 let rain=s.weather==='rain'
 fx.strokeStyle='#c2e3ff66';fx.lineWidth=1
 for(let i=1;i<=(rain?560:290);i++){
 let f=(i*.8732)%1,x=((i*.38591+10-t*(rain?.157:.009)+Math.sin(t+i)*.018)%1+1)%1*w,y=((i*.198+t*(rain?.86:.071)*(f+.7))%1)*h
 if(cab>.8&&(y>h*.32||x<w*.18||x>w*.82))continue
 if(rain){fx.beginPath();fx.moveTo(x,y);fx.lineTo(x-3,y+9*f+5);fx.stroke()}
 else{fx.fillStyle='rgba(255,255,255,'+(.3+f*.6)+')';fx.beginPath();fx.arc(x,y,f*2+.45,0,7);fx.fill()}
 }
 }
}
let airJets=[], airView=''
function interiorFX(c,t){
 if(s.page!=='ac'||!s.power)return
 const key=[innerWidth,innerHeight,cam.fov,...cam.matrixWorld.elements,s.fan,s.cool].join('/')
 if(key!==airView){
  airView=key
  airJets=[]
  const color=s.cool?'113,221,255':'255,180,109'
  for(const z of [-.59,.619]){
   function point(u,lane){
    return project(cam,-.465+u*(.25+.022*s.fan),
     .851+.045*Math.sin(Math.PI*u)-.035*u*u+.012*(1-lane*lane),
     z*(1-.12*u)+lane*(.034+.074*u))
   }
   const head=point(0,0),tail=point(1,0)
   const fade=c.createLinearGradient(head[0],head[1],tail[0],tail[1])
   for(const [u,alpha] of [[0,.10],[.08,.53],[.35,.38],[.72,.18],[1,0]])
    fade.addColorStop(u,'rgba('+color+','+alpha+')')
   const veil=new Path2D(),threads=[]
   for(let j=0;j<=24;j++){
    const [x,y]=point(j/24,-1)
    if(j===0)veil.moveTo(x,y);else veil.lineTo(x,y)
   }
   for(let j=24;j>=0;j--){const [x,y]=point(j/24,1);veil.lineTo(x,y)}
   veil.closePath()
   for(let k=0;k<7;k++){
    const path=new Path2D()
    for(let j=0;j<=24;j++){
     const u=j/24,lane=(k-3)/3+.045*Math.sin(4*u+k)*u
     const [x,y]=point(u,lane)
     if(j===0)path.moveTo(x,y);else path.lineTo(x,y)
    }
    threads.push(path)
   }
   airJets.push({veil,threads,fade})
  }
 }
 c.save()
 c.lineCap='round'
 for(const {veil,threads,fade} of airJets){
  c.fillStyle=fade;c.globalAlpha=.44;c.fill(veil)
  c.strokeStyle=fade;c.globalAlpha=.95;c.lineWidth=1.7;c.setLineDash([23,48])
  threads.forEach((path,i)=>{
   c.lineDashOffset=-t*(28+12*s.fan)+i*7
   c.stroke(path)
  })
 }
 c.restore()
}
function tick(now,single=false){
 if(!single)requestAnimationFrame(tick)
 if(!single){
  if(perfPrevious){let frame=now-perfPrevious;perfFrames++;perfElapsed+=frame;perfMax=Math.max(perfMax,frame)}
  perfPrevious=now
  if(!perfStart)perfStart=now
  if(now-perfStart>=1000){
   let mem=performance.memory,stats=render.stats(),c=$('#car')
   let heap=mem?`${(mem.usedJSHeapSize/1048576).toFixed(0)} / ${(mem.jsHeapSizeLimit/1048576).toFixed(0)} MB`:'不可用'
   performancePanel.textContent=`FPS ${(perfFrames*1000/(perfElapsed||1)).toFixed(1)}  帧 ${(perfElapsed/(perfFrames||1)).toFixed(1)} ms\n最慢帧 ${perfMax.toFixed(1)} ms\n渲染 ${c.width}×${c.height}  ${render.gl?'WebGL2':'CPU'}\n显卡 ${stats?stats.gpu:'软件渲染'}\n绘制 ${stats?stats.calls:'—'}  三角面 ${stats?stats.triangles.toLocaleString():'—'}\nJS 内存 ${heap}`
   perfStart=now;perfFrames=0;perfElapsed=0;perfMax=0
  }
 }
 const interval=now-last
 if(!single && sr() && road===1 && !s.paused && interval>0 && interval<300){
  s.srFrameMs=(s.srFrameMs||20)*.94+interval*.06
  if(now>(s.srResizeAt||0)){
   const budget=s.srPixels||1800000
   s.srPixels=s.srFrameMs>24?Math.max(720000,Math.round(budget*.78)):budget
   s.srResizeAt=now+1500
  }
 }
 let dt=clamp((now-last)/1000,.001,.22)
 if(!dirty&&now-last<30&&!sr()&&quality)return
 last=now;clock+=dt
 let moving=false
 function approach(v,t,k=8){if(Math.abs(v-t)<.0006)return t;moving=true;return mix(v,t,1-Math.exp(-dt*k))}
 function advance(v,t,d){if(v===t)return v;moving=true;return v+clamp(t-v,-dt/d,dt/d)}
 if(!sr()||cab>0)road=advance(road,0,1.4)
 if(!inside()||road>0)cab=advance(cab,0,2.7)
 if(inside()&&road===0)cab=advance(cab,1,2.85)
 if(sr()&&cab===0)road=advance(road,1,1.65)
 closeWheel=approach(closeWheel,s.detail===1?1:0,5.4);closeLamp=approach(closeLamp,s.detail===2?1:0,5.4)
 focus=approach(focus,['doors','paint'].includes(s.page)?1:0)
 topView=approach(topView,s.angle===1?1:0,5);orbit=approach(orbit,s.angle===2?Y-home:0)
 yaw=approach(yaw,Y);elev=approach(elev,E);zoom=approach(zoom,Z);seat=approach(seat,s.seat,5)
 for(let d of vehicle.doors){
 d.t=advance(d.t,(s.doors[d.index]||d.index===0&&cab>.08&&cab<.91)?1:0,.74)
 d.door.rotation.y=-d.s*1.026*smooth(d.t)
 }
 trunk=advance(trunk,+s.trunk,1.06);vehicle.hatch.rotation.z=1.01*smooth(trunk)
 let live=road>0&&!s.paused,high=!moving&&!live
 setupCamera()
 sky(cam,s,now/1000,yaw,elev,road,cab)
 if(dirty||moving||live||quality!==high){
 s.fly=(cab>0&&cab<1)||(road>0&&road<1)
 let cheap=road>0||!render.gl&&s.fly
 if(cheap&&!compact)compact=makeCar(scene,true)
 if(compact)compact.root.visible=cheap
 vehicle.root.visible=!cheap
 const current=cheap?compact:vehicle
 if(cheap){
 for(let d of compact.doors){let original=vehicle.doors[d.index];d.door.rotation.y=original.door.rotation.y;d.t=original.t}
 compact.hatch.rotation.z=vehicle.hatch.rotation.z
 }
 opaque(current)
 sim.update(live?dt:0,road,cam)
 s.bend=sim.bend()
 for(let wheel of current.wheels)wheel.rotation.z=sim.travel()/ .373
 render.draw(scene,cam,s,high,(1-smooth(cab/.46))*(1-smooth(road/.68)),live)
 trace(cam,s,high&&road===0,cab===1);quality=high
 if(s.page==='doors')document.querySelectorAll('.pin').forEach((p,i)=>{
 let door=vehicle.doors[i],v=door.door.localToWorld(V(.78,.78,.062*door.s)),[x,y]=project(cam,...v.toArray());p.style.cssText='left:'+x+'px;top:'+y+'px;display:'+(door.s*Math.cos(yaw)>.05?'flex':'none')
 })
 dirty=false
 }
 extras(now/1000)
}
requestAnimationFrame(tick)
if('requestIdleCallback' in window)requestIdleCallback(()=>{if(!compact){compact=makeCar(scene,true);compact.root.visible=false}})

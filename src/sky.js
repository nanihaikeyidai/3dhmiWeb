import {showroom} from './studio.js'
import {V,clamp,mix,pi} from './model.js'
const frac=v=>v-Math.floor(v),rnd=n=>frac(Math.sin(n*143.233+43)*43758.545)
function noise(x){let a=Math.floor(x),t=x-a;return mix(rnd(a),rnd(a+1),t*t*(3-2*t))}
function fbm(x){let y=0;for(let j=0;j<8;j++)y+=(noise(x*2**j)-.5)*.535**j;return y}
function grad(c,y,h,...colors){
 let g=c.createLinearGradient(0,y,0,h);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
}
export function glow(c,x,y,w,h,color,edge='#fff0'){
 c.save();c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,edge);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
export function project(cam,x,y,z){let p=V(x,y,z).project(cam);return [(p.x+1)*innerWidth*.5,(1-p.y)*innerHeight*.5,p.z]}
function layer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
export function landscape(canvas){
 let ctx=canvas.getContext('2d'),cache='',base,clouds,probeKey='',probe=layer(768,256),srDrawTime=-Infinity,srKey=''
 return function draw(cam,state,clock,yaw,elev,sr,inside){
 let w=innerWidth,h=innerHeight,d=(sr>0?Math.min(devicePixelRatio,1,Math.sqrt(1000000/(w*h))):Math.min(devicePixelRatio,1.5))
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.scale(d,d)}
 if(!state.paused||!state.frozen)state.frozen=clock
 if(sr>.84){
 // The background changes slowly; retain its last frame between updates.
 let key=[w,h,d,state.angle,state.time,state.weather,state.paused].join('/')
 if(key===srKey&&clock>=srDrawTime&&clock-srDrawTime<.1)return
 srKey=key;srDrawTime=clock
 if(state.angle===0)skyline(ctx,w,h,state,state.paused?state.frozen:clock,cam)
 else{
 ctx.fillStyle=grad(ctx,0,h,'#1b3146','#152739','#132131');ctx.fillRect(0,0,w,h)
 for(let i=0;i<12;i++)for(let j=-1;j<=7;j++){
 let x=w*i/12,y=h*(j+frac(state.frozen*.295))/7
 ctx.fillStyle=(i+j)%2?'#23384b':'#293749';ctx.fillRect(x+4,y+3,w*.073,h*.118)
 ctx.strokeStyle='#b9dafa21';ctx.strokeRect(x+5,y+4,w*.073,h*.118)
 }
 }
 return}
 srKey=''
 if(state.studio&&sr===0){showroom(ctx,w,h,cam,state,yaw,elev,clock,inside);return}
 let time=state.time,night=time===2,day=time===0,wet=state.weather!=='clear',snow=state.weather==='snow'
 let pan=(yaw+.69)*.2,H=h*clamp(.456-(elev-.16)*.5-sr*.14+inside*.023,.14,.54),sun=w*(.766+.29*Math.sin(pan*2.6)),sy=H-h*(night?.197:day?.119:.062)
 let key=[w,h,time,state.weather,yaw.toFixed(3),elev.toFixed(3),sr.toFixed(1),inside.toFixed(1)].join()
 if(cache!==key){
 cache=key;base=layer(w*d,h*d);let c=base;c.scale(d,d)
 let sky=night?['#040c1e','#122543','#33527b']:day?['#427ab3','#8cc0e2','#effbff']:['#101f39','#284b75','#6689ae','#f5c6b3']
 if(wet)sky=night?['#030917','#12273b','#3e5068']:['#18273e','#6f879f','#cbdeee']
 c.fillStyle=grad(c,0,H,...sky);c.fillRect(0,0,w,H+1)
 if(night||(!day&&!wet))for(let i=0;i<(night?340:75);i++){c.fillStyle='rgba(220,237,255,'+rnd(i*3)*.72+')';c.fillRect(frac(rnd(i+9)+pan*.12)*w,rnd(i+12)*H*.73,rnd(i)*1.7,1)}
 if(!wet){
 if(!night&&!day){glow(c,sun,sy,w*.5,h*.27,'#ffb583c7','#ff934500');glow(c,sun,sy,w*.19,h*.134,'#ffe6bded','#ffb79800')}
 glow(c,sun,sy,h*.112,h*.112,night?'#9acbff85':'#fffadb','#ffffff00')
 c.fillStyle=night?'#d7ebff':'#fffbea';c.beginPath();c.arc(sun,sy,h*(night?.018:.012),0,pi*2);c.fill()
 }
 let mountain=night?['#2f4667','#243956','#1c2c46','#12223c','#091728']:day?['#bed4df','#99bbd1','#759dbb','#537c99','#325675']:['#9a92a0','#747d97','#4d6381','#2f4b69','#172e4c']
 for(let l=0;l<5;l++){
 let pts=[],off=12.7*l+pan*(.25+l*.085)
 c.beginPath();c.moveTo(0,H+1)
 for(let x=0;x<=w+1;x++){
 let u=x/w,y=H-h*clamp(.11-.022*l+.068*fbm(u*7+off)+.054*Math.cos(6.28*(u+pan*.3)+l*.48)+.026*fbm(u*27+off),.003,.245)
 y=mix(y,H-h*.009,clamp(1-Math.abs(x-sun)/(.245*w))*.76)
 pts.push(y);c.lineTo(x,y)
 }
 c.lineTo(w,H+1);c.closePath();c.fillStyle=grad(c,H-h*.17,H,mountain[l],mountain[l],mountain[Math.max(0,l-1)]);c.fill()
 c.save();c.clip()
 for(let x=0;x<w;x+=2){let z=(pts[x]-pts[Math.min(w,x+6)])/6,f=clamp(z*.095)*(.46+rnd(x)*.44)
 c.fillStyle='rgba(235,241,255,'+f+')';c.beginPath();c.moveTo(x,pts[x]);c.lineTo(x+2,pts[x]);c.lineTo(x-36,pts[x]+32+rnd(x)*30);c.fill()}
 if(!night&&!wet)glow(c,sun,H,w*.44,h*.205,day?'#e5f5ff9e':'#ffbc9666','#ffffff00')
 c.restore()
 }
 let horizon=H+h*.052
 c.fillStyle=grad(c,H,horizon,night?'#314361':day?'#bad8ed':'#9eaabd',night?'#13243b':day?'#7294a8':'#445d79')
 c.fillRect(0,H,w,horizon-H+1)
 c.fillStyle=grad(c,horizon,h,...(night?['#1b2d48','#0d192c','#050c17']:day?['#acc1d0','#7a96aa','#354a60']:['#5b728b','#293f5a','#101f35','#091426']))
 c.fillRect(0,horizon,w,h)
 glow(c,sun,H,w*.258,h*.53,night?'#6595dc48':wet?'#bfd8ff40':day?'#fff9e0aa':'#ffc7a875','#bfd7f000')
 for(let i=0;i<5000;i++){
 let t=rnd(i+99),x=w*rnd(i*5),y=H+t*(h-H)
 c.fillStyle='rgba('+(i%2?'224,238,255,':'5,15,25,')+(.017+rnd(i)*.065)+')';c.fillRect(x,y,1+rnd(i*13)*(t*7+2),.4+t*.5)
 }
 if(probeKey!==time+state.weather||!state.probe){
 probeKey=time+state.weather
 for(let n=0;n<4;n++){
 probe.save();probe.translate(192*n+(n%2?192:0),0);probe.scale(n%2?-1:1,1)
 probe.drawImage(base.canvas,0,0,192,256);probe.restore()
 }
 state.probe=probe.getImageData(0,0,768,256).data
 }
 if(!clouds||clouds.canvas.width!==w*2||clouds.canvas.height!==h){
 clouds=layer(w*2,h)
 for(let i=0;i<450;i++){let x=rnd(i*3)*w*2,y=(.12+.25*rnd(Math.floor(i/18))+.021*fbm(x*.012)+.021*rnd(i))*h
 glow(clouds,x,y,(.015+.13*rnd(i+4))*w,(.002+.014*rnd(i*8))*h,'#f9d7ca1c','#ffd6c000')}
 }
 }
 let c=ctx;c.drawImage(base.canvas,0,0,w,h)
 let shift=frac(clock*.004+pan*.12)*w;c.globalAlpha=night?.22:wet?.96:.59;c.drawImage(clouds.canvas,-shift,0);c.globalAlpha=1
 for(let i=0;i<870;i++){
 let t=rnd(i*4),u=rnd(i),x=frac(u+clock*(.002+.003*t))*w,y=H+h*t*.052
 let strength=Math.cos(clock*(.73+rnd(i+6))+i*23)*.5+.5
 c.fillStyle='rgba(220,240,255,'+strength*.22+')';c.fillRect(x,y,2+u*23,.62)
 }
 if(!wet)for(let i=0;i<225;i++){
 let v=rnd(i),x=sun+Math.sin(i*231.7+clock*.33)*w*(.007+.071*v)*rnd(i*3),y=H+v*h*.16
 c.fillStyle='rgba(255,244,221,'+((1-v)*(.45+.35*Math.sin(i+clock*1.2)))+')';c.fillRect(x,y,1+v*21,1)
 }
 if(sr<1&&inside<.55){
 c.globalAlpha=(1-sr)*clamp((.55-inside)*5)
 for(let [x,z,r,b,a] of [[0,0,3.44,1.62,.81],[0,0,2.9,1.29,.93],[0,0,2.45,1.05,.97],...[-1.51,1.495].flatMap(x=>[-.85,.85].map(z=>[x,z,.58,.32,1]))]){
 let [X,Y]=project(cam,x,0,z),[A,B]=project(cam,x+r,0,z),[F,G]=project(cam,x,0,z+b)
 c.save();c.transform(A-X,B-Y,F-X,G-Y,X,Y);glow(c,0,0,1,1,'rgba(0,5,12,'+a+')','#01061100');c.restore()
 }
 c.globalAlpha=1
 }
 }
}

function skyline(ctx,w,h,s,clock,cam){
 const day=s.time===0,night=s.time===2,wet=s.weather!=='clear'
 let h0=clamp(project(cam,-140,0,-140*0)[1],h*.08,h*.55)
 let horizon=h0+h*.056
 ctx.save()
 ctx.fillStyle=grad(ctx,0,horizon,...(wet?['#263047','#788fa1','#d5e4f5']:night?['#040917','#0a2441','#1d4b64']:day?['#3170ae','#86b9de','#ebf7ff']:['#362e59','#836980','#f8b084','#ffdfb6']))
 ctx.fillRect(0,0,w,horizon)
 if(night&&!wet){
 for(let j=0;j<330;j++) {
 let u=j/330,y=horizon*(.51+.115*Math.sin(8*u+clock*.15)+.139*Math.cos(13*u-clock*.1))
 let x=w*u
 ctx.fillStyle=grad(ctx,.02,y+horizon*.14,'#25d2ff00','#35eed817','#31fbd450','#31fbd400')
 ctx.fillRect(x,0,w/325,y+horizon*.14)
 }
 for(let j=0;j<200;j++){ctx.fillStyle='#eaf5ffc0';ctx.fillRect(rnd(j)*w,rnd(5*j+3)*horizon,1,1)}
 }
 if(!night&&!wet){
 glow(ctx,w*.737,horizon*.61,w*.26,h*.28,day?'#fffffdbf':'#ffdcbfce','#ffeecc00')
 ctx.fillStyle='#fff7e0';ctx.beginPath();ctx.arc(w*.737,horizon*.63,h*.019,0,pi*2);ctx.fill()
 }
 ctx.fillStyle=grad(ctx,horizon,h,night?'#1a374b':day?'#a3bdd5':'#6a6a85','#192d48','#0c1524');ctx.fillRect(0,horizon-1,w,h)
 for(let layer=0;layer<3;layer++)for(let i=0;i<90;i++){
 let u=frac((i+rnd(i*53+layer*173)*.62)/90+clock*.00029*(layer+1))
 let x=u*w,Y=horizon*(.83+.062*layer),B=(.011+.019*rnd(i+7))*w
 let H=h*(.025+.137*rnd(29*i+layer))*(.34+.66*Math.abs(u-.5)*2)
 ctx.globalAlpha=.46+layer*.21
 ctx.fillStyle=[day?'#92aabc':'#586484',day?'#708eac':'#38475e',day?'#557794':'#24334b'][layer]
 ctx.fillRect(x,Y-H,B,H+h*.42)
 ctx.fillStyle=day?'#c6def68c':'#93cbf366';ctx.fillRect(x,Y-H,B*.084,H)
 if(!day)for(let row=1;row<(H+.069*h)/(h*.007);row++)if(rnd(row*i+layer)<.51){
 ctx.fillStyle=row%3?'#c1eaff85':'#ffce9c97';ctx.fillRect(x+B*.15,Y-H+row*h*.007,B*.72,h*.0018)
 }
 }
 ctx.globalAlpha=1
 ctx.fillStyle=grad(ctx,horizon*.88,horizon+.26*h,'#182b4300','#192d48e8','#192d48');ctx.fillRect(0,horizon*.88,w,h)
 ctx.restore()
}

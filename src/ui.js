import {Music2,CarFront,Armchair,Fan,Palette,Route,CloudSun,Sun,Moon,Sunset,CloudRain,Snowflake,Maximize,Minimize, Bluetooth,Wifi,Signal,Lock,LockOpen,Minus,Plus,X,Rotate3d,Focus,Power,Wind,Pause,Play,ChevronDown,Settings2,View,Check,Orbit,Lightbulb,Camera,Compass,DoorOpen,Navigation,Layers,Move3d,Volume2,Scan, Gauge, CircleDot} from 'lucide'
const svg=(s,w=24)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">'+(typeof s==='string'?s:s.map(([n,a])=>'<'+n+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join(''))+'</svg>'
const trunk='<path d="M2 16v-4l3-1 4-4h6l3 5h3l1 4h-2M6 16h10M4 16H2M17 8l3-4h3"/><circle cx="5" cy="16" r="2"/><circle cx="18" cy="16" r="2"/>'
const beam='<path d="M13 5q-3 7 0 14c6 0 9-3 9-7s-3-7-9-7ZM2 8l6-1M2 13l5-1M2 18l6-1"/>'
const road='<path d="m3 21 5-18m8 0 5 18M12 3v3m0 4v4m0 4v3"/>'
const door='<path d="M3 19V9l6-5h12v15zM3 11h18m-6 3h3"/>'
const emblem='<svg viewBox="0 0 49 31" width="43" height="30" fill="currentColor"><path d="M0 29 21 2h6L12 29zM28 4l21 25H37L26 9zM17 29l7-13 7 13-7-4z"/></svg>'
const paintIcon='<path d="M14 3H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM17 7h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H10v3"/><rect x="8" y="17" width="4" height="5" rx="1"/>'
const wheel='<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2.2"/><path d="M3 10c6-1 12-1 18 0m-18 2q7 0 7 9m11-9q-7 0-7 9"/>'
const btn=(id,i,label,cl='',size)=>'<button type="button" data-do="'+id+'" aria-label="'+label+'" title="'+label+'" class="'+cl+'">'+(i?svg(i,size):'')+'<span>'+label+'</span></button>'
const colors=[['#8998ac','液态钛'],['#4789dd','极光蓝'],['#dae2ec','云母白'],['#78889f','星钛银'],['#242938','曜石黑'],['#bb263f','赤霞红'],['#9479c5','暮光紫'],['#378b85','松石青']]
const weather=[Sun,CloudRain,Snowflake],times=[Sun,Sunset,Moon]
export function ui(s,act){
 const $=q=>document.querySelector(q)
 $('main').innerHTML='<header><div class="brand">'+emblem+' AERIS <b>S7</b></div><div class="status"></div></header><section id="stats"></section><aside></aside><section id="info"></section><div id="markers"></div><div id="hint"></div><div id="bottom"><section id="panel"></section><nav></nav></div><div id="pop"></div><div id="toast" role="status"></div>'
 let clock=()=>{if($('#clock'))$('#clock').textContent=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false})}
 setInterval(clock,5000)
 let timer
 function toast(msg){let a=$('#toast');a.textContent=msg;a.className='show';clearTimeout(timer);timer=setTimeout(()=>a.className='',1800)}
 function update(){
 let sr=s.page==='sr',cab=['inside','ac'].includes(s.page),ctrl=s.page==='doors',p=s.page
 $('.status').innerHTML=(!sr?btn('swap',s.studio?Layers:CloudSun,s.studio?'光影展厅':'山间湖畔','placebtn',18):'')+btn('weather',s.weather==='clear'?times[s.time]:weather[['clear','rain','snow'].indexOf(s.weather)],(s.weather==='snow'?-3:s.weather==='rain'?16:[26,23,18][s.time])+'°C','weather',21)+svg(Bluetooth,18)+svg(Wifi,19)+svg(Signal,19)+'<time id="clock"></time>'+btn('full',document.fullscreenElement?Minimize:Maximize,'全屏','icon',20)
 clock()
 $('#stats').innerHTML=cab||s.detail?'':sr?'<div class="distance"><strong id="speed">0</strong> km/h</div><div class="energy"><b>D</b> <em>SR 模拟行驶</em></div>':'<div class="distance"><strong>526</strong> km</div><div class="energy"><i></i>86% <u></u><b>P</b> 已驻车</div>'
 $('#info').innerHTML=sr?'<div class="navinfo">'+svg(Navigation,27)+'<div><strong id="journey">沿当前车道直行</strong><small id="lane"></small></div></div>':''
 $('aside').innerHTML=sr?btn('angle',Layers,'切换视角','round icon')+btn('pause',s.paused?Play:Pause,s.paused?'继续':'暂停','round icon'):cab?btn('center',Focus,'视角复位','round icon'):btn('lock',s.lock?Lock:LockOpen,s.lock?'解锁':'锁车','round icon '+(s.lock?'on':''))+btn('lamps',beam,'车灯','round icon '+(s.lamps?'on':''))+btn('trunk',trunk,'后备箱','round icon '+(s.trunk?'on':''))+(p==='home'?btn('detail',Camera,['细节特写','查看前灯','返回全车'][s.detail],'round icon '+(s.detail?'on':'')):'')+btn('center',Focus,'视角复位','round icon')
 $('#hint').innerHTML=s.detail?svg(Camera,19)+(s.detail===1?' 轮毂 · 再次点击相机查看前灯':' 前灯 · 再次点击相机返回全车'):p==='home'?svg(Rotate3d,19)+' 拖动旋转 · 点击车门开合':''
 $('nav').innerHTML=[['home',CarFront,'总览'],['doors',door,'车控'],['inside',wheel,'座舱'],['paint',Palette,'车漆'],['sr',road,'行车 SR']].map(([id,i,label])=>btn(id,i,label,p===id?'selected':'',26)).join('')+'<u></u><div class="temp">'+btn('minus',Minus,'降低温度','icon',19)+btn('ac',Fan,s.temp+'°','air '+(p==='ac'?'selected':''),25)+btn('plus',Plus,'升高温度','icon',19)+'</div>'
 let content=''
 if(ctrl)content='<div class="line doors">'+['左前门','左后门','右前门','右后门','后备箱','全部关闭'].map((label,i)=>btn(i===5?'shut':i===4?'trunk':'d'+i,null,label,(i===4?s.trunk:s.doors[i])?'active':'')).join('')+'</div>'
 if(p==='paint')content='<div class="line paints"><span>'+(colors.find(c=>c[0]===s.color)?.[1]||'自定义')+'</span>'+colors.map(([c,n],i)=>'<button aria-label="'+n+'" title="'+n+'" style="--color:'+c+'" data-do="c'+i+'" class="swatch '+(c===s.color?'chosen':'')+'">'+(c===s.color?svg(Check,17):'')+'</button>').join('')+'<label class="swatch custom">'+svg(Plus,17)+'<input type="color" aria-label="自定义车漆" value="'+s.color+'"></label><label class="gloss">光泽<input aria-label="车漆光泽度" type="range" min="0" max="100" value="'+s.gloss+'"></label></div>'
 if(cab&&p==='inside')content='<div class="line">'+['主驾','中控','副驾'].map((l,i)=>btn('seat'+i,null,l,s.seat===i?'active':'')).join('')+btn('ambient',Lightbulb,'氛围灯',s.ambient!==4?'on':'',18)+btn('ac',Fan,'空调',s.power?'on':'',19)+'</div>'
 if(p==='ac')content='<div class="climate-sheet"><div class="climate-readout"><strong>'+s.temp+'°</strong><span>座舱空调<br><small>'+(s.power?(s.cool?'冷风':'暖风')+' · '+s.fan+' 档':'已关闭')+'</small></span></div><div class="line climate">'+btn('power',Power,'空调开关','icon '+(s.power?'on':''),23)+btn('cool',Snowflake,'制冷',s.cool&&s.power?'on':'',18)+'<u></u>'+btn('down',Minus,'减小风量','icon',17)+'<span>'+svg(Wind,21)+' '+(s.power?s.fan:0)+' 档</span>'+btn('up',Plus,'增大风量','icon',17)+btn('auto',null,'自动',s.auto&&s.power?'active':'')+'</div></div>'
 if(sr)content='<div class="line drivebar">'+['城市路口','高速巡航'].map((l,i)=>btn('road'+i,null,l,s.road===i?'active':'')).join('')+'<u></u>'+btn('angle',Layers,['跟随','俯视','自由'][s.angle],'',18)+'<u></u>'+btn('music',Music2,s.music?'关闭音乐':'音乐',s.music?'on':'',18)+'</div>'
 $('#panel').innerHTML=content
 $('#pop').innerHTML=s.pop?'<div class="row"><strong>场景设置</strong>'+btn('weather',X,'关闭','icon',18)+'</div>'+(sr?'':'<div class="row place">'+btn('studio',Layers,'光影展厅',s.studio?'active':'',18)+btn('lake',CloudSun,'山间湖畔',!s.studio?'active':'',18)+'</div>')+'<h4>时段</h4><div class="row">'+['白昼','黄昏','夜晚'].map((l,i)=>btn('t'+i,times[i],l,i===s.time?'active':'',18)).join('')+'</div><h4>天气</h4><div class="row">'+['晴朗','下雨','下雪'].map((l,i)=>btn('w'+i,weather[i],l,s.weather===['clear','rain','snow'][i]?'active':'',18)).join('')+'</div>'+(sr?'':'<div class="row rt"><span>光追反射与环境遮蔽</span><button aria-label="光追反射" role="switch" aria-checked="'+s.rt+'" data-do="rt"></button></div>'):''
 $('#markers').innerHTML=ctrl?[0,1,2,3].map(i=>btn('d'+i,s.doors[i]?X:Plus,['左前门','左后门','右前门','右后门'][i],'pin icon',15)).join(''):''
 }
 document.addEventListener('click',e=>{
 let key=e.target.closest('[data-do]')?.dataset.do
 if(!key)return
 if(key==='full'){if(document.fullscreenElement)document.exitFullscreen()
 else if(document.documentElement.requestFullscreen){
 document.documentElement.requestFullscreen({navigationUI:'hide'}).then(async()=>{
 try{await screen.orientation.lock('landscape')}catch{if(innerWidth<innerHeight)toast('请将设备横放')}
 }).catch(()=>toast('请使用浏览器全屏模式'))
 }else toast('请将设备横放并使用浏览器全屏模式')
 return}
 if(/^c\d/.test(key))s.color=colors[Number(key[1])][0]
 act(key)
 })
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)try{screen.orientation.unlock()}catch{}update()})
 document.addEventListener('input',e=>{if(e.target.type==='range'){s.gloss=Number(e.target.value);act('gloss')}else if(e.target.type==='color'){s.color=e.target.value;act('custom')}})
 document.addEventListener('change',e=>{if(e.target.type==='color')update()})
 update();return {toast,update}
}

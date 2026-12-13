from playwright.sync_api import sync_playwright
from pathlib import Path
import base64,time,sys
root=Path('work/frames')
root.mkdir(parents=True,exist_ok=True)
events="""0.5 full
1 drag
4 center
5 detail
7.5 detail
9.5 lamps
10.5 lamps
11.5 detail
13 lock
14 lock
15 doors
16 d0
17 d1
18.5 d2
19 d3
21 trunk
23.5 shut
25 paint
26 c5
27.5 c1
29 c7
30.5 custom
31 gloss
32 c0
32.5 shine
33 home
33.5 weather
34 rt
35 rt
36 lake
36.5 t0
37 weather
39 weather
39.5 t1
40 w1
40.5 weather
42 weather
42.5 t2
43 w2
43.5 weather
45 weather
45.5 t1
46 studio
46.5 weather
47 inside
51 seat1
52 ambient
53 seat2
54 ambient
55 seat0
56 ac
57 minus
57.5 plus
58 up
58.5 up
59.5 down
60 cool
61 auto
62 power
63 power
63.5 cool
64 sr
69 music
70 angle
72 angle
72.5 orbit
74.5 pause
75.5 pause
76 angle
77 road1
81 music
82 home
84 spin"""
captions="""0 AERIS S7    /    3D 智能座舱
1.5 拖动环视，滚轮放大车身细节
4 一键回到初始视角
5 从整车推近，查看轮毂
7.5 切到前灯特写，对比点亮效果
11.5 返回总览，切换车辆锁定状态
15 四扇车门可以分别控制
21 打开后备箱，再一键全部关闭
25 切换车漆，观察曲面反光
30 自定义颜色与漆面光泽
33 展厅里可开关光追反射
36 从展厅切到湖畔日景
39 黄昏下雨，路面映出车身
42 切到夜晚，看雪落在灯光里
45 回到展厅，准备进入座舱
47 打开主驾车门，镜头移入车内
51 切换中控与副驾视角，调整氛围灯
56 调节温度和风量，观察风束变化
60 切换冷暖风、自动模式和空调电源
64 行车 SR 模拟    /    城市路口
68 打开车载音乐，切换俯视视角
72 自由旋转视角，暂停查看周边车辆
76 回到跟随视角，切换高速巡航
82 从模拟道路回到驻车总览
85 AERIS S7    /    3D 智能座舱"""
fps=24
actions={round(float(t)*fps):a for t,a in (line.split() for line in events.splitlines())}
titles=[(float(t),a) for t,a in (line.split(' ',1) for line in captions.splitlines())]
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--autoplay-policy=no-user-gesture-required'])
 p=b.new_page(viewport={'width':1920,'height':1080},reduced_motion='reduce')
 p.on('pageerror',lambda e:print('ERROR',e,flush=True))
 p.add_init_script('window.framesQ=[]; window.requestAnimationFrame=f=>framesQ.push(f);')
 p.goto(Path('index.html').resolve().as_uri())
 p.evaluate("""()=>{
 document.body.insertAdjacentHTML('beforeend','<div id="sub"></div><div id="tapmark"></div>')
 window.step=([t,a,title,start])=>{
 const sub=document.querySelector('#sub'),mark=document.querySelector('#tapmark')
 sub.textContent=title
 sub.style.opacity=Math.min(1,.4+(t-start)*5)
 sub.style.transform='translate(-50%,'+Math.max(0,10-(t-start)*60)+'px)'
 if(a){
 if(['drag','orbit','spin'].includes(a)){
 window.motion=[t,a==='drag'?2.7:1.6,a==='drag'?-600:a==='spin'?-260:330]
 document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:900,clientY:530}))
 }else if(['custom','gloss','shine'].includes(a)){
 let el=document.querySelector(a==='custom'?'input[type=color]':'input[type=range]')
 el.value=a==='custom'?'#c99761':a==='gloss'?10:96
 for(const type of ['input','change'])el.dispatchEvent(new Event(type,{bubbles:true}))
 }else{
 let el=document.querySelector('[data-do="'+a+'"]')
 if(!el)throw Error(a)
 let r=el.getBoundingClientRect()
 mark.style.left=r.x+r.width/2+'px';mark.style.top=r.y+r.height/2+'px';window.hit=t
 el.click()
 }}
 if(window.motion){
 let [s,d,x]=motion,u=Math.min(1,(t-s)/d)
 document.body.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,clientX:900+x*(1-Math.cos(u*Math.PI))/2,clientY:530+65*Math.sin(u*Math.PI)}))
 if(t===1.5)window.onwheel({deltaY:-170})
 if(u===1){window.onpointerup({pointerId:0});window.motion=null}
 }
 let v=(t-(window.hit??-2))/.46
 mark.style.opacity=Math.max(0,1-v);mark.style.transform='translate(-50%,-50%) scale('+(.45+v)+')'
 framesQ.splice(0).forEach(fn=>fn(1000+t*1000))
 }
 }""")
 p.add_style_tag(content="""body>div[aria-label],#toast{display:none!important}*{transition:none!important;animation:none!important} #sub{position:fixed;left:50%;top:32px;padding:13px 28px;background:#071525dc;color:white;font:600 32px 'Microsoft YaHei',sans-serif;border-left:5px solid #77ebff;white-space:nowrap;z-index:100}#tapmark{position:fixed;border:3px solid #9ff7ff;background:#4cdfff40;width:70px;height:70px;border-radius:50%;pointer-events:none;z-index:101}""")
 c=p.context.new_cdp_session(p)
 t0=time.time()
 for i in range(88*fps):
  t=i/fps
  start,title=max(x for x in titles if x[0]<=t)
  p.evaluate('args=>step(args)',[t,actions.get(i),title,start])
  if i==0:p.wait_for_timeout(400)
  data=c.send('Page.captureScreenshot',{'format':'jpeg','quality':94,'optimizeForSpeed':True})
  (root/f'{i:04}.jpg').write_bytes(base64.b64decode(data['data']))
  if i%120==0:print(i,round(time.time()-t0,1),flush=True)
 b.close()

// Both panels share a dynamically painted atlas. The same world-space coordinates
// address these texels in software and in the GPU fragment shader.
let key='',c
export function screens(s){
 let signature=[s.power,s.cool,s.auto,s.fan,s.temp,s.page,s.ambient].join()
 if(key===signature)return c.canvas
 key=signature
 if(!c){let a=document.createElement('canvas');a.width=1280;a.height=1088;c=a.getContext('2d',{willReadFrequently:true})}
 function font(str,x,y,size,color='#e7f4ff',weight=500,align='left'){
 c.font=weight+' '+size+'px Arial,sans-serif';c.fillStyle=color;c.textAlign=align;c.fillText(str,x,y)
 }
 function line(x,y,X,Y,w,col){
 c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function circle(x,y,r,color,width=0,start=0,end=Math.PI*2){
 c.beginPath();c.arc(x,y,r,start,end);if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
 }
 function rect(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 let grad=c.createLinearGradient(0,0,1220,622);grad.addColorStop(0,'#28323e');grad.addColorStop(.45,'#0f1925');grad.addColorStop(1,'#040b10')
 c.fillStyle=grad;c.fillRect(0,0,1280,1088)
 font('A E R I S    /    S 7',54,66,31,'#f3f7ff',600)
 font('P     •     已驻车',785,65,29)
 font('86%',1168,65,31,'#90f4d4',500,'right');rect(1186,39,54,25,5,'#91efc5')
 c.save();rect(42,102,734,474,29,'#19273a');c.clip()
 for(let i=0;i<40;i++){
 let y=85+Math.sin(i*73)*400
 line(-110,y,866,y+354,6,i%4?'#28394d':'#374b5e')
 let x=30+i*39
 line(x,652,x+260,0,i%4?5:12,'#34485b')
 }
 c.beginPath();c.moveTo(30,512);c.bezierCurveTo(130,206,542,398,789,65);c.lineWidth=46;c.strokeStyle='#164268';c.stroke()
 for(let i=0;i<2;i++){
 c.beginPath();c.moveTo(428,444);c.lineTo(499,300);c.lineTo(307,246);c.lineTo(381,98);c.lineWidth=i?10:19;c.strokeStyle=i?'#7ae3ff':'#2575f1';c.lineJoin='round';c.stroke()
 }
 circle(428,444,63,'#3c9cf654');circle(428,444,38,'#1784de');circle(428,444,39,'#f3ffff',3)
 c.save();c.translate(428,444);c.rotate(.38);c.beginPath();c.moveTo(0,-26);c.lineTo(19,16);c.lineTo(0,8);c.lineTo(-19,16);c.fillStyle='white';c.fill();c.restore()
 rect(72,132,220,80,16,'#0b1829ed');font('湖滨大道',94,185,36);font('云湾公园',550,397,26,'#9ed3cd');font('5G',690,541,26)
 c.restore()
 rect(801,102,438,475,28,'#192431')
 font('座舱舒适',845,168,36)
 let a=s.cool?'#73dcff':'#ffc096'
 circle(1023,362,139,'#344152',14,2.35,7.07)
 circle(1023,362,139,a,14,2.35,2.35+(s.power?(s.temp-15)/15*4.72:0))
 font(s.power?s.temp+'°':'OFF',1023,397,109,'white',400,'center')
 font(s.power?(s.auto?'自动':'风量')+'   '+s.fan+' 档':'空调已关闭',1023,535,33,'#e0efff',500,'center')
 for(let j=0;j<5;j++){
 let x=150+j*242;circle(x-51,649,10,j===0?'#7be2ff':'#5e7898')
 font(['导航','媒体','电话','车辆','设置'][j],x-23,664,32,j===0?'#baf4ff':'#9faec0')
 }
 rect(0,720,1280,368,0,'#060b10')
 let g=c.createLinearGradient(0,726,0,1075);g.addColorStop(0,'#1c2636');g.addColorStop(1,'#06080a');c.fillStyle=g;c.fillRect(30,742,1220,322)
 for(let j=0;j<2;j++){
 let x=228+j*826,col=j?'#61e0c1':'#83cdff'
 circle(x,916,132,'#23354b',18,2.44,7.01)
 circle(x,916,131,col,6,2.44,j?6.44:3.21)
 for(let i=0;i<37;i++){let a=2.44+i*.126;line(x+Math.cos(a)*105,916+Math.sin(a)*105,x+Math.cos(a)*118,916+Math.sin(a)*118,3,'#89abcc')}
 font(j?'86%':'0',x,934,j?61:88,'#f0f7ff',500,'center')
 font(j?'526 km':'km/h',x,986,29,'#b3bdd1',500,'center')
 }
 for(let j of [-1,1])line(640+j*42,863,640+j*158,1042,6,'#7892a9')
 rect(593,911,94,115,25,'#708496');rect(603,919,74,76,16,'#202f38');rect(604,1004,71,6,3,'#ff6663')
 font('P',640,845,77,'#e9f4ff',600,'center')
 return c.canvas
}

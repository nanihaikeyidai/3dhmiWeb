import {V} from './model.js'
import {kind,rgb} from './render.js'
import * as T from 'three'
export function reflections(canvas,vehicle){
 const worker=new Worker('./trace.js'),ctx=canvas.getContext('2d')
 let id=0,geometryKey='',timer,busy=false
 worker.onmessage=({data:d})=>{
 if(d.id!==id)return
 busy=false
 canvas.width=d.w;canvas.height=d.h
 ctx.putImageData(new ImageData(d.pixels,d.w,d.h),0,0)
 canvas.style.transition="opacity .32s";canvas.style.opacity=1
 }
 return (cam,state,enabled,inside)=>{
 clearTimeout(timer);id++
 if(busy){worker.postMessage({cancel:true,id});busy=false}
 canvas.style.transition="none";canvas.style.opacity=0
 if(!enabled||!state.rt)return
 timer=setTimeout(()=>{
 let key=[inside,...vehicle.doors.map(d=>d.t),vehicle.hatch.rotation.z].join('/'),changed=key!==geometryKey
 let total=0,count=0,arr=[]
 vehicle.root.traverseVisible(o=>{if(o.isMesh){arr.push(o);total+=o.geometry.attributes.position.count;count+=o.geometry.index.count}})
 let vertices=changed?new Float32Array(total*7):null,indices=changed?new Uint32Array(count):null,table=new Float32Array(arr.length*9)
 let a=0,b=0,temp=V(),N=new T.Matrix3(),kinds=new Int32Array(table.buffer),ids=changed?new Int32Array(vertices.buffer):null
 arr.forEach((o,index)=>{
 let g=o.geometry,p=g.attributes.position,n=g.attributes.normal,{hex,finish}=o.material.userData
 table.set(rgb(hex),index*9);kinds[index*9+3]=kind(finish)
 if(!changed)return
 for(let j of g.index.array)indices[b++]=a+j
 N.getNormalMatrix(o.matrixWorld)
 for(let i=0;i<p.count;i++,a++){
 temp.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).toArray(vertices,a*7)
 temp.fromBufferAttribute(n,i).applyMatrix3(N).normalize().toArray(vertices,a*7+3)
 ids[a*7+6]=index
 }
 })
 geometryKey=key
 let w=Math.min(inside?730:980,Math.ceil(innerWidth*devicePixelRatio),Math.ceil(910*Math.sqrt(cam.aspect))),h=Math.round(w/cam.aspect),t=Math.tan(cam.fov*Math.PI/360)
 let vec=(x,y,z)=>V(x,y,z).applyQuaternion(cam.quaternion).toArray()
 const camera=[...cam.position.toArray(),...vec(0,0,-1),...vec(cam.aspect*t,0,0),...vec(0,t,0),state.gloss/100,state.sun,+state.studio,+state.lamps,+inside]
 busy=true
 worker.postMessage({vertices,indices,table,w,h,id,camera},changed?[vertices.buffer,indices.buffer,table.buffer]:[table.buffer])
 },85)
 }
}

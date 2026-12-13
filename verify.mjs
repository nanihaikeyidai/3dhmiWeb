import * as T from 'three'
import assert from 'node:assert/strict'
import {makeCar} from './src/model.js'
import {drive} from './src/drive.js'
for (let low of [false,true]){
 const scene=new T.Scene(),vehicle=makeCar(scene,low)
 assert.equal(vehicle.doors.length,4)
 assert.equal(vehicle.wheels.length,4)
 let triangles=0
 scene.traverse(o=>{
  if(!o.isMesh)return
  let g=o.geometry
  for(let key of ['normal','position'])assert.ok(g.attributes[key].array.every(Number.isFinite))
  assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
  assert.ok(o.material.userData.hex)
  triangles+=g.index.count/3
 })
 console.log(low?'Motion mesh':'Showroom mesh',triangles,'triangles')
}
global.document={querySelector:()=>null}
for(let road of [0,1]){
 let scene=new T.Scene(),sim=drive(scene,{road})
 let time=0,distance=0
 let fleet=scene.children[0].children.filter(o=>o.userData.type)
 let gap=Infinity
 for(let i=0;i<1800;i++){
  sim.update(1/30,1)
  assert.ok(Number.isFinite(sim.travel())&&sim.travel()>=distance)
  scene.traverseVisible(o=>assert.ok(o.position.toArray().every(Number.isFinite)))
  for(let side of [-3.6,3.6]){
   const lane=fleet.filter(o=>o.visible&&o.rotation.y===0&&o.position.z===side).sort((a,b)=>a.position.x-b.position.x)
   const half=o=>o.userData.type==='truck'?3.5:2.5
   for(let j=1;j<lane.length;j++)gap=Math.min(gap,lane[j].position.x-lane[j-1].position.x-half(lane[j])-half(lane[j-1]))
  }
  distance=sim.travel()
 }
 sim.update(0,1)
 assert.equal(sim.travel(),distance)
 sim.reset()
 sim.update(0,1)
 assert.equal(sim.travel(),0)
 console.log(road?'Highway':'City','60s simulation. Min bumper clearance:',gap.toFixed(2))
 assert.ok(gap>0&&Number.isFinite(gap))
}
// Validate the traffic templates independently of the animated presentation.
const {makeTraffic,works}=await import('./src/traffic.js')
const roadScene=new T.Scene(),build=makeTraffic(roadScene)
for(let [i,kind] of ['sedan','suv','truck'].entries()){
 const car=build(kind,i)
 const measure=()=>{
 let tris=0
 car.traverseVisible(o=>{
 if(o.isMesh){
 const g=o.geometry
 assert.ok(g.attributes.position.array.every(Number.isFinite))
 assert.ok(g.attributes.normal.array.every(Number.isFinite))
 assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
 tris+=g.index.count/3
 }
 })
 return tris
 }
 car.position.x=-4;car.userData.refresh(1,true);let near=measure()
 car.position.x=-49;car.userData.refresh(2,false);let far=measure()
 assert.ok(near>far&&far>0)
 car.position.x=-31;car.userData.refresh(4,false);assert.equal(measure(),far)
 car.position.x=-26;car.userData.refresh(4,true);assert.equal(measure(),near)
 console.log(kind,near,'near',far,'far')
}
let updateWorks=works(roadScene)
for(let road of [0,1])for(let t=0;t<500;t++){
 updateWorks(t,road,24)
 roadScene.traverseVisible(o=>assert.ok(o.position.toArray().every(Number.isFinite)))
}
const wasm=await import('node:fs/promises')
for(let name of ['rays','renderer']){
 let io=(await WebAssembly.instantiate(await wasm.readFile('engine/'+name+'.wasm'))).instance.exports
 assert.ok(io.start()>0)
 assert.equal(typeof io[name==='rays'?'denoise':'resolve'],'function')
}
console.log('Obstacle and WASM checks OK')

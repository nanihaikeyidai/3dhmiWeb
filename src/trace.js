import binary from '../engine/rays.wasm'
const wasm=new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
let seq=0,obj,tri,nodes,materials,out
const setup=wasm.start()
self.onmessage=({data:d})=>{
 seq=d.id
 if(d.cancel)return
 const {w,h,vertices,indices,table,camera,id}=d
 if(vertices){
 obj=setup+128;tri=obj+vertices.byteLength;nodes=tri+indices.byteLength
 materials=nodes+indices.length/3*64+128;out=materials+table.byteLength
 }
 let need=out+9*w*h,m=wasm.memory
 if(m.buffer.byteLength<need)m.grow(Math.ceil((need-m.buffer.byteLength)/65536))
 const a=new Float32Array(m.buffer)
 if(vertices){
 a.set(vertices,obj/4);new Uint32Array(m.buffer).set(indices,tri/4)
 wasm.build(obj,tri,indices.length/3,nodes,materials,setup)
 }
 a.set(table,materials/4);a.set(camera,setup/4)
 let row=0
 function next(){
 if(seq!==id)return
 const end=Math.min(h,row+32)
 wasm.trace(w,h,out,row,end);row=end
 if(row<h){setTimeout(next,0);return}
 wasm.denoise(w,h,out)
 const pixels=new Uint8ClampedArray(m.buffer,out,4*w*h).slice()
 self.postMessage({pixels,w,h,id},[pixels.buffer])
 }
 next()
}

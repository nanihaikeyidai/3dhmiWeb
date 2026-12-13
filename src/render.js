import {screens} from './displays.js'
import * as T from 'three'
import lighting from '../engine/light.glsl'
import program from '../engine/renderer.wasm'
const kinds=['trim','paint','glass','lacquer','metal','rubber','lamp','lit','display','road','city','srpaint','srglass','asphalt']
export const kind=f=>Math.max(0,kinds.indexOf(f))
const colors=new Map()
export function rgb(hex){if(!colors.has(hex))colors.set(hex,hex.slice(1).match(/../g).map(s=>parseInt(s,16)));return colors.get(hex)}
const vs=`
varying vec3 wpos;
varying vec3 wnormal;
uniform float mirrorPass,bend;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 vec3 axis=vec3(1.,1.-2.*mirrorPass,1.);
 float arc=min(p.x+3.,0.);p.z+=arc*arc*bend;
 wpos=p.xyz*axis;
 wnormal=mat3(modelMatrix)*normal*axis;
 wnormal.x-=wnormal.z*arc*2.*bend;
 gl_Position=projectionMatrix*viewMatrix*p;
}`
const fs=`
varying vec3 wpos;
varying vec3 wnormal;
uniform vec3 pigment;uniform sampler2D atlas;
uniform int category;
uniform float polish,daylight,studio,lamps,mirrorPass;
`+lighting+`
void main(){
 vec3 viewer=cameraPosition*vec3(1.,1.-2.*mirrorPass,1.);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 vec3 radiance=shade(wpos,normalize(wnormal),normalize(viewer-wpos),pigment,category,polish,daylight,studio,lamps,mirrorPass,grain);
 if(category==8){
 bool gauge=wpos.z>.228;
 float u=gauge?.5-(wpos.z-.432)/.346:.5-wpos.z/.434;
 float v=gauge?(904.-(wpos.y-.966)*368./.106)/1088.:(360.-(wpos.y-.895)*720./.248)/1088.;
 radiance=texture2D(atlas,vec2(u,v)).rgb*255.;
 }
 float transparency=category==2&&mirrorPass<.5?.82+.15*pow(1.-abs(dot(normalize(wnormal),normalize(viewer-wpos))),3.):1.;
 #if SURFACE > 0
 vec3 n=normalize(wnormal);
 vec2 uv=abs(n.y)>0.65?wpos.xz:abs(n.x)>0.65?wpos.zy:wpos.xy;
 vec2 cell=uv*350.;
 float fade=1.-smoothstep(.20,1.,max(fwidth(cell.x),fwidth(cell.y)));
 vec3 viewDir=normalize(viewer-wpos);
 float rimLight=pow(1.-clamp(abs(dot(viewDir,n)),0.,1.),3.);
 #if SURFACE == 3
 float brushing=sin(cell.y*4.+1.2*sin(cell.x*.12));
 radiance=radiance*.89+vec3(11.,12.,13.)*(.45+rimLight)+brushing*3.*fade;
 #else
 float relief=sin(cell.x*4.+1.6*sin(cell.y*2.))*sin(cell.y*3.+.9*sin(cell.x));
 radiance=radiance*(1.+.12*relief*fade)+vec3(11.,10.,9.)*rimLight;
 #if SURFACE == 2
 vec2 hole=fract(cell*.88+vec2(.5*mod(floor(cell.y*.88),2.),0.))-.5;
 radiance*=1.-.50*fade*(1.-smoothstep(.08,.20,length(hole)));
 #endif
 #endif
 #endif
 gl_FragColor=vec4(radiance/255.,transparency);
}`
function hardware(canvas,context,reflection){
 const gl=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'high-performance'})
 const debug=context.getExtension('WEBGL_debug_renderer_info')
 const gpu=debug?context.getParameter(debug.UNMASKED_RENDERER_WEBGL):'浏览器未提供'
 const materials=new Map()
 let atlas,signature
 function render(scene,cam,s,w,h,mirror){
 if(canvas.width!==w||canvas.height!==h)gl.setSize(w,h,false)
 if(!atlas){atlas=new T.CanvasTexture(screens(s));atlas.flipY=false}
 let sig=JSON.stringify([s.temp,s.cool,s.auto,s.fan,s.power,s.page])
 if(sig!==signature){screens(s);atlas.needsUpdate=true;signature=sig}
 const params=[s.gloss*.01,s.sun,Number(s.studio),Number(s.lamps),mirror,s.bend||0]
 scene.traverseVisible(o=>{
 if(!o.isMesh)return
 let base=o.material
 if(!base.isShaderMaterial){
 let shader=materials.get(base)
 if(!shader){
 shader=new T.ShaderMaterial({defines:{SURFACE:({hide:1,vented:2,satin:3})[base.userData.surface]||0},transparent:base.userData.finish==="glass",side:T.DoubleSide,vertexShader:vs,fragmentShader:fs,uniforms:{atlas:{value:atlas},pigment:{value:new T.Vector3()},category:{value:kind(base.userData.finish)},polish:{value:1},daylight:{value:1},studio:{value:1},lamps:{value:1},mirrorPass:{value:0},bend:{value:0}}})
 shader.forceSinglePass=true;shader.userData=base.userData;materials.set(base,shader)
 }
 o.material=shader
 }
 let u=o.material.uniforms
 u.pigment.value.fromArray(rgb(o.material.userData.hex))
 ;['polish','daylight','studio','lamps','mirrorPass','bend'].forEach((name,i)=>u[name].value=params[i])
 })
 scene.scale.y=mirror?-1:1;gl.render(scene,cam)
 if(mirror){reflection.clearRect(0,0,reflection.canvas.width,reflection.canvas.height);reflection.drawImage(canvas,0,0,reflection.canvas.width,reflection.canvas.height)}
 }
 render.stats=()=>({calls:gl.info.render.calls,triangles:gl.info.render.triangles,geometries:gl.info.memory.geometries,textures:gl.info.memory.textures,gpu})
 return render
}
function fallback(canvas,reflection){
 const wasm=new WebAssembly.Instance(new WebAssembly.Module(program)).exports,ctx=canvas.getContext('2d')
 const projection=new T.Matrix4(),flip=new T.Matrix4().makeScale(1,-1,1)
 const base=wasm.start(),m=base,proj=m+64,mat=proj+64,eye=mat+48,atlas=eye+16,start=atlas+1280*1088*4
 let signature,buffer,bytes,u32,f32
 function reserve(size){
 let mem=wasm.memory;if(size>mem.buffer.byteLength)mem.grow(Math.ceil((size-mem.buffer.byteLength)/65536))
 if(buffer!==mem.buffer){buffer=mem.buffer;bytes=new Uint8ClampedArray(buffer);u32=new Uint32Array(buffer);f32=new Float32Array(buffer)}
 }
 return function draw(scene,cam,s,w,h,mirror,fast){
 let dest=mirror?reflection:ctx
 if(dest.canvas.width!==w||dest.canvas.height!==h){dest.canvas.width=w;dest.canvas.height=h}
 let size=w*h,depth=start,rgba=depth+size*4,pos=rgba+size*4
 reserve(pos+100)
 let sig=JSON.stringify([s.temp,s.cool,s.auto,s.fan,s.power,s.page])
 if(sig!==signature){
 let surface=screens(s)
 bytes.set(surface.getContext('2d').getImageData(0,0,1280,1088).data,atlas)
 signature=sig
 }
 wasm.clear(depth,size*2)
 projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 if(mirror)projection.multiply(flip)
 f32.set(projection.elements,proj/4);f32.set([cam.position.x,(mirror?-1:1)*cam.position.y,cam.position.z],eye/4)
 f32.set([s.gloss*.01,s.sun,Number(s.studio),Number(s.lamps),mirror,s.bend||0],mat/4+4)
 const glazing=[]
 const frustum=new T.Frustum().setFromProjectionMatrix(projection)
 scene.traverseVisible(o=>{
 if(!o.isMesh)return
 if(!s.bend&&!frustum.intersectsObject(o))return
 if(o.material.userData.finish==='glass')glazing.push(o)
 else raster(o)
 })
 for(let part of glazing)raster(part)
 function raster(o){
 const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,i=g.index,len=p.count*12,nor=pos+len,idx=nor+len,temp=idx+4*i.count
 reserve(temp+wasm.stride()*p.count)
 let {hex,finish}=o.material.userData
 f32.set(rgb(hex),mat/4);u32[mat/4+3]=kind(finish)
 f32.set(o.matrixWorld.elements,m/4)
 f32.set(p.array,pos/4);f32.set(n.array,nor/4);u32.set(i.array,idx/4)
 wasm.draw(w,h,depth,rgba,temp,m,proj,pos,nor,idx,p.count,i.count,mat,eye,fast||mirror?1:0,atlas)
 }
 if(!mirror)wasm.resolve(w,h,rgba,depth)
 let begin=mirror?rgba:depth
 dest.putImageData(new ImageData(bytes.subarray(begin,begin+4*size),w,h),0,0)
 }
}
export function renderer(canvas){
 const context=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'})
 const reflection=document.getElementById('trace').getContext('2d')
 const draw=context?hardware(canvas,context,reflection):fallback(canvas,reflection)
 return {gl:!!context,stats:()=>draw.stats?.()??null,draw(scene,cam,s,high,visible,drive){
 let W=innerWidth,H=innerHeight
 let size=Math.sqrt(4096000/(W*H))
 let scale=context?Math.min(3,Math.max(1,devicePixelRatio,Math.min(size,2)),size*1.3):Math.min(3,(high?1.34:1)*size,high?2.4:1.48)
 // SR animates every frame: bound its pixel workload, especially on 2K/4K displays.
 if(s.page==='sr')scale=Math.min(scale,context?1.1:.8,Math.sqrt((s.srPixels||1800000)/(W*H)))
 if(!high&&!context){
 if(drive)scale=Math.min(scale,1.28,size*.78)
 else if(s.fly)scale=Math.min(scale,size*.615)
 }
 let w=Math.round(W*scale),h=Math.round(H*scale)
 if(!context){cam.updateMatrixWorld();scene.updateMatrixWorld()}
 if(visible>.001){
 let rw=Math.min(!high&&!context?896:1280,w),rh=Math.round(rw*H/W)
 if(context){if(reflection.canvas.width!==rw||reflection.canvas.height!==rh){reflection.canvas.width=rw;reflection.canvas.height=rh}}
 draw(scene,cam,s,context?w:rw,context?h:rh,1,true)
 }
 reflection.canvas.style.opacity=visible*(s.studio?.66:s.weather==='rain'?.76:.49)
 draw(scene,cam,s,w,h,0,!high)
 }}
}

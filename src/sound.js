// A small, original 98 BPM arrangement. Scheduling uses the audio clock, so
// graphics frame rate does not influence the tempo.
let ac,bus,analyser,meter,loop,step=0,next=0
const dt=30/98
function voice(midi,t,len,amp,shape='sine',kick=false){
 let osc=ac.createOscillator(),a=ac.createGain()
 osc.type=shape
 osc.frequency.setValueAtTime(kick?127:440*2**((midi-69)/12),t)
 if(kick)osc.frequency.exponentialRampToValueAtTime(47,t+.09)
 a.gain.setValueAtTime(.00001,t)
 a.gain.exponentialRampToValueAtTime(amp,t+(kick?.003:.032))
 a.gain.exponentialRampToValueAtTime(.00001,t+len)
 osc.connect(a).connect(bus);osc.start(t);osc.stop(t+len+.02)
}
function schedule(){
 if(next<ac.currentTime)next=ac.currentTime+.025
 while(next<ac.currentTime+.38){
 const root=[50,45,47,43][Math.floor(step/8)%4],i=step%8
 voice(root+[12,19,26,19,24,19,26,31][i],next,.86,.112,'triangle')
 if(i%2===0)voice(0,next,.27,.27,'sine',true)
 if(i%4===0)voice(root-12,next,1.31,.245)
 if(i===0)for(let n of [0,7,14,19])voice(root+n,next,3.1,.094)
 next+=dt;step++
 }
}
export async function play(on){
 if(!on){clearInterval(loop);if(ac)await ac.suspend();return}
 if(!ac){
 ac=new AudioContext()
 bus=ac.createGain();bus.gain.value=.29
 analyser=ac.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.54
 meter=new Uint8Array(analyser.frequencyBinCount)
 bus.connect(analyser).connect(ac.destination)
 }
 clearInterval(loop);await ac.resume()
 if(ac.state==='running'){schedule();loop=setInterval(schedule,85)}
}
export function spectrum(){
 if(!analyser||ac.state!=='running')return null
 analyser.getByteFrequencyData(meter);return meter
}

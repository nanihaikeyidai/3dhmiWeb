import numpy as np
from scipy.signal import lfilter
from scipy.io.wavfile import write
sr=48000
mix=np.zeros((88*sr,2))
rng=np.random.default_rng(27)
def sound(start,duration,level,note=0,kind='pluck',pan=0):
 i=round(start*sr)
 t=np.arange(min(int(duration*sr),len(mix)-i))/sr
 phase=2*np.pi*440*2**((note-69)/12)*t
 if kind=='kick':
  y=np.sin(2*np.pi*(48*t+2.4*(1-np.exp(-42*t))))*np.exp(-12*t)
 elif kind in ['hat','clap','rise']:
  n=rng.normal(size=len(t))
  y=np.diff(n,prepend=0)*np.exp(-t*(48 if kind=='hat' else 20))
  if kind=='clap':y+=.6*np.sin(1180*t)*np.exp(-18*t)
  if kind=='rise':y=lfilter([.1],[1,-.9],n)*(t/duration)**2
 elif kind=='pad':
  y=(np.sin(phase)+np.sin(phase*1.003)+.28*np.sin(phase*2))*np.sin(np.pi*t/duration)**.75
 elif kind=='bass':
  y=(np.sin(phase)+.32*np.sin(phase*2)+.15*np.sin(phase*3))*np.exp(-3*t)*(1-np.exp(-65*t))
 else:
  y=(np.sin(phase+.7*np.exp(-9*t)*np.sin(phase*2))+.19*np.sin(phase*2.003))*np.exp(-5*t)*(1-np.exp(-150*t))
 y*=np.minimum(1,(duration-t)*80)*level
 mix[i:i+len(t)]+=y[:,None]*np.sqrt([1-pan,1+pan])
for bar in range(44):
 t=bar*2
 bass,chord=[(38,[57,60,64,65]),(34,[53,57,60,62]),(41,[57,60,64,67]),(36,[55,59,62,64])][bar%4]
 for j,n in enumerate(chord):sound(t,2.55,.038,n,'pad',j*.46-.69)
 for j in range(8):
  u=t+j*.25
  if bar<42 and (bar>=2 or j==0) and j%2==0:sound(u,.4,.34,kind='kick')
  if 4<=bar<42 and j%4==2:sound(u,.23,.065,kind='clap')
  if 2<=bar<42 and j%2:sound(u,.14,.024,kind='hat',pan=.25*(-1)**(j//2))
  if j in [0,3,5] and bar<43:sound(u+.04,.53,.16,bass+(12 if j==5 else 0),'bass')
  if j in ([0,2,3,5,6] if 8<=bar<41 else [0,3,6]):
   note=chord[[0,2,1,3,0,2,1,3][j]]+(12 if bar%4 in [0,3] else 0)
   sound(u,.95,.102,note,pan=.42*np.sin(j))
   sound(u+.375,.58,.036,note,pan=-.5)
for t in [5,15,25,36,47,56,64,77,82]:sound(t-1,1,.14,kind='rise')
mix[:24000]*=np.linspace(0,1,24000)[:,None]
mix[-144000:]*=np.linspace(1,0,144000)[:,None]
mix=np.tanh(mix*1.8)*.86
write('work/score.wav',sr,(mix*32767).astype('int16'))

import av,cv2,time,numpy as np
from pathlib import Path
with av.open('work/silent.mp4','w',options={'movflags':'+faststart'}) as movie:
 video=movie.add_stream('libx264',rate=24)
 video.width,video.height=1920,1080
 video.pix_fmt='yuv420p'
 video.options={'crf':'17','preset':'veryfast','threads':'6'}
 for i in range(2112):
  f=Path('work/frames/%04d.jpg'%i)
  for attempt in range(150):
   if f.exists() and (i==2111 or f.with_name('%04d.jpg'%(i+1)).exists()):break
   time.sleep(.2)
  frame=cv2.imread(str(f))
  if i<10 or i>2087:frame=cv2.convertScaleAbs(frame,alpha=min((i+1)/10,(2111-i)/24))
  pic=av.VideoFrame.from_ndarray(frame,format='bgr24')
  for packet in video.encode(pic):movie.mux(packet)
  if i%240==0:print(i,flush=True)
 for packet in video.encode():movie.mux(packet)

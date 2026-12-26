# cuts only, native 60 fps, 10-bit HLG; camera moves happen in gradeall.py (sub-pixel)
import os,subprocess
from segs import *
import cv2,numpy as np,sys; sys.path.insert(0,'../../engine'); import grade
v=grade.vignette(1920,1080)[:,:,0]; a=np.zeros((1920,1080,4),np.uint16); a[:,:,3]=((1-v)*65535).astype(np.uint16); cv2.imwrite('vig.png',a)
parts=[];tot=0
for i,(a,b) in enumerate(ALL):
    n0=round(tot*FPS); tot+=b-a; n=round(tot*FPS)-n0; D=n/FPS; f=f'p{i:02d}.mov'; fz=a in FREEZE
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{a}','-t',f'{D+.2}','-i','src60i.mov','-ss',f'{a}','-t',f'{D+.2}','-i','../../input/laptop27.mp4','-map','0:v:0','-map','1:a:0','-vf',('trim=end_frame=1,loop=loop=-1:size=1:start=0,setpts=N/60/TB,' if fz else '')+'fps=60,format=yuv420p10le,setsar=1','-frames:v',str(n),
      '-af',('volume=0,' if fz else '')+'aresample=48000,apad,atrim=0:%.6f,asetpts=N/SR/TB,afade=t=in:d=0.008,afade=t=out:st=%.3f:d=0.008'%(D,D-.008),'-ac','2','-c:v','libx264','-preset','ultrafast','-crf','8','-c:a','pcm_s16le',f],check=True); parts.append(f)
open('list.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','list.txt','-c','copy','cut.mov'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i','cut.mov','-vn','body.wav'],check=True)
for p in parts: os.remove(p)
print('dur',tot,'frames',round(tot*FPS),flush=True)

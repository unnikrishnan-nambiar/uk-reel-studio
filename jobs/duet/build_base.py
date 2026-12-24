# source (10-bit HLG) -> cuts, zooms, split crop, REEL_LOOK=cool grade (as a 3D LUT) + vignette -> base.mp4 (10-bit) + body.wav
import os,sys,subprocess,numpy as np
os.environ['REEL_LOOK']='cool'; sys.path.insert(0,'../../engine')
import grade,cv2
from segs import *
SRC='../../input/duet.mov'; N=33
g=np.linspace(0,255,N); 
r,gg,b=np.meshgrid(g,g,g,indexing='ij'); order=np.stack([r.transpose(2,1,0).ravel(),gg.transpose(2,1,0).ravel(),b.transpose(2,1,0).ravel()],1)
src=open('../../engine/grade.py').read().replace('return np.clip(x*255+0.5,0,255).astype(np.uint8)','return np.clip(x,0,1)')
ns={}; exec(src,ns)
o=ns['grade'](order[None,:,::-1].astype(np.float32),0.6,vig=False)[0][:,::-1]
open('look.cube','w').write(f'LUT_3D_SIZE {N}\n'+'\n'.join('%.6f %.6f %.6f'%tuple(x) for x in o))
v=grade.vignette(1920,1080)[:,:,0]; a=np.zeros((1920,1080,4),np.uint16); a[:,:,3]=((1-v)*65535).astype(np.uint16); cv2.imwrite('vig.png',a)
def z_at(t):
    z=1.0
    for s,v in ZOOM:
        if t>=s-1e-6: z=v
    return z
parts=[];tot=0
for i,(a,b) in enumerate(ALL):
    cuts=[a]+([] if SPLIT[i] else [s for s,_ in ZOOM if a<s<b])+[b]
    for j,(x,y) in enumerate(zip(cuts[:-1],cuts[1:])):
        n0=round(tot*30); tot+=y-x; n=round(tot*30)-n0; z=z_at(x)
        if SPLIT[i]: vf=f'crop=1080:{1920-TOP}:0:{FACE_Y},pad=1080:1920:0:{TOP}:black'
        elif a in PUSH and j==0: vf=f"scale=2160:3840:flags=lanczos,zoompan=z='1+0.06*on/{n}':x='iw/2-(iw/zoom/2)':y='(ih-ih/zoom)*0.30':d=1:s=1080x1920:fps=30"
        elif z!=1: vf=f'crop=iw/{z}:ih/{z}:(iw-iw/{z})/2:(ih-ih/{z})*0.30,scale=1080:1920:flags=lanczos'
        else: vf='null'
        f=f'p{i:02d}_{j}.mov'; D=n/30
        subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{x}','-t',f'{D+.2}','-i',SRC,'-map','0:v:0','-map','0:a:0',
          '-vf',f'fps=30,scale=in_color_matrix=bt2020:out_color_matrix=bt2020,format=yuv444p10le,{vf},scale=in_color_matrix=bt2020,format=gbrp10le,lut3d=look.cube,scale=out_color_matrix=bt2020:out_range=tv,format=yuv420p10le,setsar=1',
          '-frames:v',str(n),'-af','aresample=48000,apad,atrim=0:%.6f,asetpts=N/SR/TB,afade=t=in:d=0.008,afade=t=out:st=%.3f:d=0.008'%(D,D-.008),'-ac','2',
          '-c:v','libx264','-preset','veryfast','-crf','10','-c:a','pcm_s16le',f],check=True)
        parts.append(f)
open('list.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','list.txt','-c','copy','base.mov'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i','base.mov','-vn','body.wav'],check=True)
for p in parts: os.remove(p)
print('dur',tot)

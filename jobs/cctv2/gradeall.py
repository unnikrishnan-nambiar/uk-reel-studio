# cut.mov -> graded chunk k of m (10-bit HLG). python3 gradeall.py k m
import sys,subprocess,json,numpy as np,cv2
from look import *
from segs import *
cv2.setNumThreads(1)
k,m=int(sys.argv[1]),int(sys.argv[2])
N=int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0','cut.mov']).decode().strip().strip(','))
lo,hi=N*k//m,N*(k+1)//m
sp=[];b=0
for (a,z),q in zip(ALL,SPLIT):
    sp.append((round(b*30),round((b+z-a)*30),q)); b+=z-a
isp=lambda n:any(x<=n<y and q for x,y,q in sp)
W,H=1080,1920
r=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{lo/30:.5f}','-i','cut.mov','-frames:v',str(hi-lo),'-vf','scale=in_color_matrix=bt2020:in_range=tv,format=rgb48le','-f','rawvideo','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb48le','-s',f'{W}x{H}','-r','30','-i','-','-vf','scale=out_color_matrix=bt2020:out_range=tv,format=yuv420p10le','-c:v','libx264','-preset','veryfast','-crf','10','-colorspace','bt2020nc','-color_primaries','bt2020','-color_trc','arib-std-b67','-color_range','tv',f'g{k}.mov'],stdin=subprocess.PIPE)
S=seg(); pp=ps=None; vig=1-cv2.imread('vig.png',-1)[:,:,3:].astype(np.float32)/65535
for n in range(lo,hi):
    f=np.frombuffer(r.stdout.read(W*H*6),np.uint16).reshape(H,W,3).astype(np.float32)/65535
    y0=TOP if isp(n) else 0; F=f[y0:]; h=F.shape[0]; sh=(W//4,h//4)
    sm=(cv2.resize(F,(W//2,h//2),interpolation=cv2.INTER_AREA)*255).astype(np.uint8)
    p,sk=matte(S,cv2.resize(sm,sh,interpolation=cv2.INTER_AREA)); p=cv2.resize(p,sm.shape[1::-1]);sk=cv2.resize(sk,sm.shape[1::-1])
    g=cv2.cvtColor(sm,cv2.COLOR_RGB2GRAY)/255.; p=refine(g,p);sk=refine(g,sk)
    if pp is not None and pp.shape==p.shape and abs(pp-p).mean()<.02: p=.35*pp+.65*p; sk=.35*ps+.65*sk   # calm the edge, reset on cuts
    pp,ps=p,sk
    P2=np.clip((cv2.resize(p,(W,h))-.12)/.76,0,1); K2=cv2.resize(sk,(W,h))
    o=np.zeros_like(f); o[y0:]=globals()['grade'](F,P2,K2,'D')
    if not y0: o*=vig**.6
    w.stdin.write((o*65535+.5).clip(0,65535).astype(np.uint16).tobytes())
w.stdin.close(); w.wait(); print('CHUNK',k,flush=True); import os; os._exit(0)

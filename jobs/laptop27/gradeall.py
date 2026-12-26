# cut.mov -> camera move + person-aware grade (look D, real wall colour), chunk k of m
import sys,subprocess,ctypes,os,numpy as np,cv2
from look import seg,matte,refine
from segs import *
cv2.setNumThreads(1); L=ctypes.CDLL('./gr.so'); ptr=lambda a:a.ctypes.data_as(ctypes.c_void_p)
k,m=int(sys.argv[1]),int(sys.argv[2]); N=round(sum(b-a for a,b in ALL)*FPS); lo,hi=N*k//m,N*(k+1)//m; W,H=1080,1920
r=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{lo/FPS:.5f}','-i','cut.mov','-frames:v',str(hi-lo),'-vf','scale=in_color_matrix=bt2020:in_range=tv,format=rgb48le','-f','rawvideo','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb48le','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt2020:out_range=tv,format=yuv420p10le','-c:v','libx264','-preset','ultrafast','-crf','10','-colorspace','bt2020nc','-color_primaries','bt2020','-color_trc','arib-std-b67','-color_range','tv',f'g{k}.mov'],stdin=subprocess.PIPE)
S=seg(); pp=ps=None; vig=(1-cv2.imread('vig.png',-1)[:,:,3].astype(np.float32)/65535)**.6; vig=np.ascontiguousarray(vig); o=np.zeros((H,W,3),np.uint16)
for n in range(lo,hi):
    f=np.frombuffer(r.stdout.read(W*H*6),np.uint16).reshape(H,W,3); z,xa,ya=cam(src((n+.5)/FPS))
    f=cv2.warpAffine(f,np.float32([[1/z,0,(W-W/z)*xa],[0,1/z,(H-H/z)*ya]]),(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    sm=cv2.convertScaleAbs(cv2.resize(f,(W//2,H//2),interpolation=cv2.INTER_AREA),alpha=255/65535)
    p,sk=matte(S,cv2.resize(sm,(W//4,H//4),interpolation=cv2.INTER_AREA)); p=cv2.resize(p,(W//2,H//2)); sk=cv2.resize(sk,(W//2,H//2)); g=cv2.cvtColor(sm,cv2.COLOR_RGB2GRAY)/255.
    p=refine(g,p).astype(np.float32); sk=refine(g,sk).astype(np.float32)
    if pp is not None and abs(pp-p).mean()<.02: p=.55*pp+.45*p; sk=.55*ps+.45*sk
    pp,ps=p,sk
    P2=np.clip((cv2.resize(p,(W,H))-.12)/.76,0,1).astype(np.float32); K2=cv2.resize(sk,(W,H)).astype(np.float32); f=np.ascontiguousarray(f)
    L.grade(ptr(f),ptr(P2),ptr(K2),ptr(vig),ptr(o),W*H); w.stdin.write(o.tobytes())
    if n%300==0: print(n,flush=True)
w.stdin.close(); w.wait(); print('CHUNK',k,flush=True); os._exit(0)

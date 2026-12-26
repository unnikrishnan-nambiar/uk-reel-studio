# the export is 30 fps doubled to 60: rebuild every doubled frame with optical flow -> src60i.mov. python3 interp.py k m
import sys,subprocess,numpy as np,cv2
cv2.setNumThreads(1); k,m=int(sys.argv[1]),int(sys.argv[2]); SRC='../../input/laptop27.mp4'; N=5083; W,H=1080,1920
lo,hi=N*k//m,N*(k+1)//m; a=max(0,lo-4); b=min(N,hi+4)
if len(sys.argv)>3: lo,hi=int(sys.argv[3]),int(sys.argv[4]); a,b=lo-4,hi+4
r=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{max(0,a-.5)/60:.5f}','-i',SRC,'-frames:v',str(b-a),'-an','-f','rawvideo','-pix_fmt','yuv420p10le','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p10le','-s',f'{W}x{H}','-r','60','-i','-','-c:v','libx264','-preset','ultrafast','-crf','8','-colorspace','bt2020nc','-color_primaries','bt2020','-color_trc','arib-std-b67','-color_range','tv',f'i{k}.mov' if len(sys.argv)<4 else 't/i.mov'],stdin=subprocess.PIPE)
sz=W*H*3; D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); gx,gy=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32)); cx,cy=np.meshgrid(np.arange(W//2,dtype=np.float32),np.arange(H//2,dtype=np.float32))
def split(x):
    y=x[:W*H].reshape(H,W); u=x[W*H:W*H*5//4].reshape(H//2,W//2); v=x[W*H*5//4:].reshape(H//2,W//2); return y,u,v
small=lambda x:cv2.convertScaleAbs(cv2.resize(x[:W*H].reshape(H,W),(W//2,H//2),interpolation=cv2.INTER_AREA),alpha=.25)
def mid(A,B,ga,gb):
    f=(D.calc(ga,gb,None)-D.calc(gb,ga,None))*.5; f=cv2.GaussianBlur(f,(0,0),2.5); o=[]
    F=cv2.resize(f,(W,H))           # half-res flow: x2 for full res, x.5 for the half step -> x1
    for i,(pa,pb) in enumerate(zip(split(A),split(B))):
        X,Y,d=(gx,gy,F) if i==0 else (cx,cy,f*.5); q=cv2.INTER_CUBIC if i==0 else cv2.INTER_LINEAR
        s=cv2.remap(pa,X-d[...,0],Y-d[...,1],q,borderMode=cv2.BORDER_REPLICATE); t=cv2.remap(pb,X+d[...,0],Y+d[...,1],q,borderMode=cv2.BORDER_REPLICATE); o.append(cv2.addWeighted(s,.5,t,.5,0).ravel())
    return np.concatenate(o)
buf={};g={}
def get(i):
    while i not in buf:
        j=get.n; x=r.stdout.read(sz*1)
        if len(x)<sz: buf[i]=buf[j-1];g[i]=g[j-1];break
        buf[j]=np.frombuffer(x,np.uint16);g[j]=small(buf[j]);get.n+=1
        for o in [q for q in buf if q<j-6]:del buf[o],g[o]
    return buf[i],g[i]
get.n=a; dif=lambda i,j:float(cv2.absdiff(get(i)[1],get(j)[1]).mean()); mk=0
for n in range(lo,hi):
    x,_=get(n); 
    if 0<n<N-2:
        nx=get(n+1)[1]; pv=get(n-1)[1]; d0=cv2.absdiff(pv,g[n]).mean(); d1=cv2.absdiff(nx,g[n]).mean()
        if d0<.35 and d1>d0*2.5 and d1<9: x=mid(buf[n],buf[n+1],g[n],nx); mk+=1
    w.stdin.write(x.tobytes())
    if n%400==0: print(n,mk,flush=True)
w.stdin.close();w.wait();print('IDONE',k,mk,flush=True)

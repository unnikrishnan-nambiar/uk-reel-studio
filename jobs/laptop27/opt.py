import subprocess,cv2,numpy as np
from look import *
S=seg(); rows=[]
for t in (1.6,39.2,57):
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i','../../input/laptop27.mp4','-frames:v','1','-vf','scale=in_color_matrix=bt2020,format=rgb48le','-c:v','png','t/o.png'],check=True)
    f=cv2.imread('t/o.png',-1)[:,:,::-1].astype(np.float32)/65535
    sm=(cv2.resize(f,(540,960),interpolation=cv2.INTER_AREA)*255).astype(np.uint8); p,sk=matte(S,sm); g=cv2.cvtColor(sm,cv2.COLOR_RGB2GRAY)/255.
    p=refine(g,p);sk=refine(g,sk); p=cv2.resize(p,(1080,1920));sk=cv2.resize(sk,(1080,1920)); p=np.clip((p-.12)/.76,0,1)
    if t==1.6: cv2.imwrite('t/m.png',p*255)
    rows.append(np.hstack([cv2.resize((x*255).astype(np.uint8),(432,768),interpolation=cv2.INTER_AREA) for x in [f]+[grade(f,p,sk,l) for l in 'DAB']]))
cv2.imwrite('t/opt.jpg',np.vstack(rows)[:,:,::-1])

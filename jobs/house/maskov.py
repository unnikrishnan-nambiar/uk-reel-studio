# put the person in front of the hook plan card: cut person mask out of overlay alpha (rows 440-1150)
import cv2, numpy as np, os
D=os.path.dirname(os.path.abspath(__file__))
for f in sorted(os.listdir(f'{D}/pm')):
    n=int(f[:5]); p=f'{D}/ovT/{n:05d}.png'
    if not os.path.exists(p): continue
    o=cv2.imread(p,cv2.IMREAD_UNCHANGED); m=cv2.imread(f'{D}/pm/{f}',0).astype(np.float32)/255
    a=np.clip((m-0.35)/0.3,0,1); keep=np.ones_like(a); keep[440:1150]=1-a[440:1150]
    o[...,3]=(o[...,3].astype(np.float32)*keep).astype(np.uint8); cv2.imwrite(p,o)
print('masked overlay frames')

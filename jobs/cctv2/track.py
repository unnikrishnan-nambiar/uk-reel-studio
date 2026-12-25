# face + mouth position for every output frame (from cut.mov) -> tr.js, smoothed inside each shot
import subprocess,json,numpy as np,cv2,os
import mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
D=V.FaceDetector.create_from_options(V.FaceDetectorOptions(base_options=P.BaseOptions(model_asset_path='/home/claude/septagon/public/vendor/mediapipe/models/blaze_face_short_range.tflite'),min_detection_confidence=.4))
W,H=540,960
r=subprocess.Popen(['ffmpeg','-v','error','-i','cut.mov','-vf',f'scale={W}:{H}:in_color_matrix=bt2020,format=rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
T=[];last=None;miss=0
while True:
    b=r.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3); d=D.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=f)).detections
    if d:
        d=max(d,key=lambda x:x.bounding_box.width); x=d.bounding_box; m=d.keypoints[3]; last=[(x.origin_x+x.width/2)*2,(x.origin_y+x.height/2)*2,x.width*2,m.x*1080,m.y*1920]
    else: miss+=1
    T.append(last)
T=[t or next(q for q in T if q) for t in T]; A=np.array(T); o=A.copy(); s=0
for i in range(1,len(A)+1):
    if i==len(A) or abs(A[i,:2]-A[i-1,:2]).max()>45:
        for c in range(5):
            x=A[s:i,c]; k=min(9,len(x)//2*2-1)
            if k>=3: o[s:i,c]=np.convolve(np.pad(x,k//2,'edge'),np.ones(k)/k,'valid')
        s=i
open('tr.js','w').write('const TR='+json.dumps([[round(v) for v in r] for r in o.tolist()],separators=(',',':'))+';\n'); print('frames',len(T),'missed',miss,flush=True); os._exit(0)

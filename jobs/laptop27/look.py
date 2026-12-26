# per-frame look for the CCTV reel: person matte (MediaPipe multiclass) so the wall and the person get their own grade
import numpy as np,cv2,mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
M='/home/claude/septagon/public/vendor/mediapipe/models/selfie_multiclass_256x256.tflite'
def seg():
    return V.ImageSegmenter.create_from_options(V.ImageSegmenterOptions(base_options=P.BaseOptions(model_asset_path=M),running_mode=V.RunningMode.IMAGE,output_confidence_masks=True,output_category_mask=False))
def matte(S,rgb8):          # rgb8 at 270x480 .. returns person matte + skin matte, float 0-1, same size
    r=S.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(rgb8))).confidence_masks
    n=[m.numpy_view().squeeze() for m in r]; return 1-n[0],np.clip(n[2]+n[3],0,1)
def refine(guide,m,r=8,e=2e-3):
    I=guide.astype(np.float32);b=lambda x:cv2.boxFilter(x,-1,(2*r+1,2*r+1))
    mi,mm=b(I),b(m);c=b(I*m)-mi*mm;v=b(I*I)-mi*mi;a=c/(v+e);k=mm-a*mi;return np.clip(b(a)*I+b(k),0,1)
Wt=np.array([.2126,.7152,.0722],np.float32)
def sat(x,s): l=(x@Wt)[...,None]; return l+(x-l)*s
def cur(x,k): return x+(x*x*(3-2*x)-x)*k
def grade(f,p,sk,look):     # f float rgb 0-1 (signal), p person, sk skin
    # wall light leaking through hair and round the shoulders belongs to the wall
    l=f@Wt; e=np.clip((l-.30)/.22,0,1)*np.clip((.995-p)/.12,0,1)*(1-np.clip(sk*1.5,0,1)); p=p*(1-e)
    p=p[...,None];sk=sk[...,None]
    d=np.clip((.42-(f@Wt)[...,None])/.2,0,1)*(1-np.clip(sk*1.6,0,1)); f=f*(1-d*p)+sat(f,.62 if look=='D' else .30)*np.array([.97,1.0,1.04],np.float32)*d*p   # hair and dark cloth: no red from the wall
    if look=='A':           # night watch: teal-slate wall, lit subject
        bg=sat(f,.12)*np.array([.36,.56,.66],np.float32); bg=cur(bg,.25)
        s=sat(f,.94)*np.array([1.03,1.0,1.03],np.float32); s=cur(np.clip(s*1.10,0,1),.38)
        s=s*(1-sk)+(sat(s,.92))*sk
    elif look=='D':         # his real wall colour, untouched hue: only a touch of contrast; the person gets the grade
        bg=cur(f*.97,.12)
        s=sat(f,.92)*np.array([1.0,1.0,1.05],np.float32); s=cur(np.clip(s*1.13,0,1),.40)
    elif look=='B':         # clean studio: soft grey wall, natural skin
        bg=sat(f,.10)*np.array([.93,.98,1.03],np.float32); bg=cur(np.clip(bg*1.02,0,1),.15)
        s=sat(f,.88)*np.array([.99,1.0,1.05],np.float32); s=cur(np.clip(s*1.10,0,1),.32)
    else:                   # C film: wall falls to deep wine, teal clothes
        bg=sat(f,.70)*np.array([.52,.40,.46],np.float32); bg=cur(bg,.35)
        s=sat(f,.96)*np.array([1.0,1.0,1.05],np.float32); s=cur(np.clip(s*1.08,0,1),.42)
        s=s*sk+(s*np.array([.86,1.0,1.10],np.float32))*(1-sk)
    return np.clip(bg*(1-p)+s*p,0,1)

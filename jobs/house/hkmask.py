# ISNet person masks for hook card phase (output frames at 60fps, 1.4s..4.25s), saved as pm/NNNNN.png
import onnxruntime as ort, cv2, numpy as np, subprocess, os, sys
D=os.path.dirname(os.path.abspath(__file__)); os.makedirs(f'{D}/pm',exist_ok=True)
S=ort.InferenceSession('/root/.u2net/isnet-general-use.onnx',providers=['CPUExecutionProvider'])
W,H=1080,1920; a,b=int(1.4*60),int(4.25*60)
dec=subprocess.Popen(['ffmpeg','-v','error','-i',f'{D}/cut60.mp4','-frames:v',str(b+1),'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
i=0;last=None
while True:
    buf=dec.stdout.read(W*H*3)
    if len(buf)<W*H*3: break
    if a<=i<=b:
        if i%2==0 or last is None:
            img=np.frombuffer(buf,np.uint8).reshape(H,W,3)[0:1400]
            x=cv2.resize(cv2.cvtColor(img,cv2.COLOR_BGR2RGB),(1024,1024)).astype(np.float32)/255-0.5
            m=S.run(None,{S.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0]
            m=(m-m.min())/(m.max()-m.min()+1e-6); full=np.zeros((H,W),np.float32); full[0:1400]=cv2.resize(m,(W,1400)); last=(full*255).astype(np.uint8)
        cv2.imwrite(f'{D}/pm/{i:05d}.png',last)
    i+=1
print('masks',len(os.listdir(f'{D}/pm')))

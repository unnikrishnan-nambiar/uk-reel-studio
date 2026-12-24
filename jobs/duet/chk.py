import subprocess,numpy as np
from PIL import Image
# is the base frame split (black top) exactly when the overlay frame is the split panel?
r=subprocess.run(['ffmpeg','-v','error','-i','base.mov','-vf','crop=200:200:20:20,scale=4:4,format=gray','-f','rawvideo','-'],capture_output=True).stdout
b=np.frombuffer(r,np.uint8).reshape(-1,16).mean(1)<30
sp=np.where(b)[0]; print('base split',sp[0],[int(x) for i,x in enumerate(sp) if i and x-sp[i-1]>1],[int(sp[i-1]) for i,x in enumerate(sp) if i and x-sp[i-1]>1],sp[-1])
bad=[n for n in range(280,680) if (np.array(Image.open(f'ovT/{n:05d}.png').convert('RGBA'))[100,30,3]>200)!=b[n]]; print('mismatch',bad)

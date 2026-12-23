import sys,subprocess,os
from segs import ALL
from playwright.sync_api import sync_playwright
from PIL import Image
def e(s):
    b=0
    for a,z in ALL:
        if a<=s<=z: return b+s-a
        b+=z-a
D=os.getcwd(); vig=Image.open('vig.png'); ims=[]
import cv2,numpy as np
v=cv2.imread('vig.png',-1)[:,:,3:]/65535.
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920}); pg.on('pageerror',lambda x:print('ERR',x))
    pg.goto(f'file://{D}/overlay.html?pass=T&hv=A'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(500)
    for s in map(float,sys.argv[1].split(',')):
        t=e(s)
        for _ in range(2): pg.evaluate(f'frame({t})'); pg.wait_for_timeout(120)
        pg.screenshot(path='/tmp/w/ov.png',omit_background=True)
        subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i','base.mov','-frames:v','1','-vf','scale=in_color_matrix=bt2020,format=rgb24','/tmp/w/fr.png'])
        f=(cv2.imread('/tmp/w/fr.png')*(1-v)*1).astype(np.uint8); bg=Image.fromarray(f[:,:,::-1]).convert('RGBA')
        ims.append(Image.alpha_composite(bg,Image.open('/tmp/w/ov.png').convert('RGBA')).convert('RGB').resize((432,768)))
    br.close()
n=len(ims);c=6;o=Image.new('RGB',(c*436,((n+c-1)//c)*772),'white')
for i,im in enumerate(ims):o.paste(im,((i%c)*436,(i//c)*772))
o.save(sys.argv[2],quality=88)

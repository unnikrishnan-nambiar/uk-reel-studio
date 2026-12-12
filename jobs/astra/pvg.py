import sys,subprocess,os
sys.path.insert(0,'.')
from segs import ALL
from playwright.sync_api import sync_playwright
from PIL import Image
def e(s):
    b=0
    for a,z in ALL:
        if a<=s<=z: return b+s-a
        b+=z-a
srcs=[float(x) for x in sys.argv[1].split(',')]
D=os.getcwd(); ims=[]
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920})
    pg.goto(f'file://{D}/overlay.html?pass=T'); pg.wait_for_timeout(600)
    for s in srcs:
        t=e(s); pg.evaluate(f'frame({t})'); pg.wait_for_timeout(150); pg.evaluate(f'frame({t})'); pg.wait_for_timeout(100)
        pg.screenshot(path='/tmp/claude-0/ov.png',omit_background=True)
        subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i','cut60.mp4','-frames:v','1','/tmp/claude-0/fr.png'])
        import cv2,numpy as np; sys.path.insert(0,'/home/claude/uk-reel-studio/engine'); import grade; g=grade.grade(cv2.imread('/tmp/claude-0/fr.png'),0.3); bg=Image.fromarray(cv2.cvtColor(g,cv2.COLOR_BGR2RGB)).convert('RGBA'); ov=Image.open('/tmp/claude-0/ov.png').convert('RGBA')
        ims.append(Image.alpha_composite(bg,ov).convert('RGB').resize((360,640)))
    br.close()
n=len(ims); o=Image.new('RGB',(min(n,6)*362,((n+5)//6)*642),'white')
for i,im in enumerate(ims): o.paste(im,((i%6)*362,(i//6)*642))
o.save(sys.argv[2] if len(sys.argv)>2 else '/tmp/claude-0/pv.jpg',quality=85)

import sys,subprocess,os,io
from segs import ALL,src
from playwright.sync_api import sync_playwright
from PIL import Image
def e(s):
    b=0
    for a,z in ALL:
        if a<=s<=z: return b+s-a
        b+=z-a
    raise SystemExit(f'not in cut {s}')
D=os.getcwd(); ims=[]; base='base.mov' if os.path.exists('base.mov') else None
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920}); pg.on('pageerror',lambda x:print('ERR',x))
    pg.goto(f'file://{D}/overlay.html?pass=T'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(400)
    for s in map(float,sys.argv[1].split(',')):
        t=e(s)
        for _ in range(2): pg.evaluate(f'frame({t})'); pg.wait_for_timeout(100)
        ov=Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
        inp=['-ss',str(t),'-i',base] if base else ['-ss',str(s),'-i','../../input/laptop27.mp4']
        subprocess.run(['ffmpeg','-v','error','-y',*inp,'-frames:v','1','-vf','scale=in_color_matrix=bt2020,format=rgb24','/tmp/w/fr.png'])
        ims.append(Image.alpha_composite(Image.open('/tmp/w/fr.png').convert('RGBA'),ov).convert('RGB').resize((432,768)))
    br.close()
n=len(ims);c=6;o=Image.new('RGB',(c*436,((n+c-1)//c)*772),'white')
for i,im in enumerate(ims):o.paste(im,((i%c)*436,(i//c)*772))
o.save(sys.argv[2],quality=88)

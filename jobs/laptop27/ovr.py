# overlay frames (30 fps, transparent PNG): python3 ovr.py <k> <m>
import sys,os
from playwright.sync_api import sync_playwright
k,m=int(sys.argv[1]),int(sys.argv[2]); N=4583; D=os.getcwd(); os.makedirs('ovT',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920}); pg.on('pageerror',lambda x:print('ERR',x,flush=True))
    pg.goto(f'file://{D}/overlay.html?pass=T'); pg.evaluate('document.fonts.ready')
    for n in (10,1500,2600,3600): pg.evaluate(f'frame({n/60})'); pg.wait_for_timeout(300)
    A,Z=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (0,N)
    lo,hi=A+(Z-A)*k//m,A+(Z-A)*(k+1)//m
    for n in range(lo,hi):
        pg.evaluate(f'frame({(n+.5)/60})'); pg.screenshot(path=f'ovT/{n:05d}.png',omit_background=True)
        if n%200==0: print(n,flush=True)
    b.close()

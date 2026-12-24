# real Septagon tool pages for the "agent builds my app" fast cut (needs the septagon repo next to this project)
from playwright.sync_api import sync_playwright
import subprocess,time,json
s=subprocess.Popen(['python3','-m','http.server','8133','--bind','127.0.0.1'],cwd='/home/claude/septagon/public',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1); out={}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':760,'height':540},device_scale_factor=1.6)
    for t in ['compress-pdf','remove-background','video-trim','qr-code','meme-maker']:
        pg.goto(f'http://127.0.0.1:8133/{t}/'); pg.wait_for_timeout(1800)
        # start at the tool title so the site header is out of view
        pg.evaluate("(()=>{const h=[...document.querySelectorAll('h1,h2')].find(e=>e.offsetParent&&e.getBoundingClientRect().top>150); if(h)scrollBy(0,h.getBoundingClientRect().top-46)})()"); pg.wait_for_timeout(400)
        pg.screenshot(path=f'ui/{t}.jpg',type='jpeg',quality=90)
        out[t]=pg.evaluate("(()=>{const b=[...document.querySelectorAll('button,.btn,label,a')].filter(e=>e.offsetParent&&/choose|make|download|save/i.test(e.innerText||'')).map(e=>e.getBoundingClientRect()).find(r=>r.top>60&&r.bottom<530);return b?[b.left+b.width/2,b.top+b.height/2]:null})()"); print(t,out[t],'246' in pg.evaluate("document.elementFromPoint(300,200).innerText||''"))
    b.close()
s.kill()

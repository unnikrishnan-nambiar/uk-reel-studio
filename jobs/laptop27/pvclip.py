# rough 540p motion preview of a source-time range: python3 pvclip.py a b out.mp4 (not the final render)
import sys,os,subprocess,shutil
from segs import ALL
from playwright.sync_api import sync_playwright
def e(s):
    b=0
    for a,z in ALL:
        if a<=s<=z: return b+s-a
        b+=z-a
a,b=e(float(sys.argv[1])),e(float(sys.argv[2])); n=int((b-a)*30); d='/tmp/w/pvc'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920}); pg.on('pageerror',lambda x:print('ERR',x))
    pg.goto(f'file://{os.getcwd()}/overlay.html?pass=T'); pg.evaluate('document.fonts.ready')
    for t in(a,a+1,a+5,b-1): pg.evaluate(f'frame({t})'); pg.wait_for_timeout(250)
    for i in range(n): pg.evaluate(f'frame({a+i/30+.001})'); pg.screenshot(path=f'{d}/{i:05d}.png',omit_background=True)
    br.close()
# NOTE: mux sound separately, a combined pass can drop audio packets
subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i','base.mov','-framerate','30','-i',d+'/%05d.png','-ss',str(a),'-t',str(b-a),'-i','body.wav','-ss',str(a),'-t',str(b-a),'-i','sfx.wav','-filter_complex','[0:v]fps=30,scale=540:960:in_color_matrix=bt2020:out_color_matrix=bt709,format=yuv420p[b];[1:v]scale=540:960[o];[b][o]overlay=shortest=1,format=yuv420p[v];[2:a]loudnorm=I=-14:TP=-1.5[x];[3:a]volume=.32[y];[x][y]amix=inputs=2:duration=first:normalize=0[a]','-map','[v]','-map','[a]','-c:v','libx264','-crf','21','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-ar','48000','-movflags','+faststart',sys.argv[3]],check=True)

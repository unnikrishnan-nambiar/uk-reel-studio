import re, json, segs
src=open('../speak/overlay.html',encoding='utf-8').read()
src=src.replace('#hook{left:50%;top:190px;transform:translateX(-50%);width:max-content;max-width:1010px;text-align:center;background:#0d0d0d;color:#FFF06A;font:800 54px/1.16 IN;letter-spacing:-.02em;padding:24px 36px 30px;border-radius:24px;box-shadow:0 14px 40px rgba(0,0,0,.45)}','#hook{left:0;right:0;top:280px;text-align:center;color:#FFD84D;font:400 118px/1.02 AN;letter-spacing:0;-webkit-text-stroke:16px #0d0d0d;paint-order:stroke fill;filter:drop-shadow(0 8px 16px rgba(0,0,0,.55))}@font-face{font-family:AN;src:url(../../templates/fonts/anton-latin-400-normal.woff2)}#bot{font-family:AN!important;font-weight:400!important;letter-spacing:.005em!important}').replace('.word{position:absolute;left:0;right:0;','.word{position:absolute;left:40px;right:40px;').replace('#sub{left:80px;right:140px;top:1370px','#sub{left:100px;right:100px;top:1370px')
head=src[:src.index('<script>')]; js=src[src.index('<script>'):]
js=re.sub(r'const SEGS=\[.*?\];',f'const SEGS={json.dumps(segs.ALL)};',js,flags=re.S)
js=re.sub(r'const CUES=\[.*?\]\];',lambda m:open('cues.js',encoding='utf-8').read(),js,flags=re.S)
js=re.sub(r'const HOOK=\{.*?\};',lambda m:"const HOOK={h1:'DON’T TYPE YOUR PIN<br>NEAR CCTV.<br><span style=\"display:inline-block;margin-top:16px;font:800 46px IN;letter-spacing:.14em;color:#fff;-webkit-text-stroke:10px #0d0d0d\">YOU’LL LOSE IT TO 6.3</span>'};",js,flags=re.S)
js=re.sub(r'const SUB=\[.*?\]\];',lambda m:open('sub.js',encoding='utf-8').read(),js,flags=re.S)
u0=js.index('function win('); u1=js.index('window.setCaps')
js=js[:u0]+open('icons.js',encoding='utf-8').read()+'\n'+open('logos.js',encoding='utf-8').read()+'\n'+open('helpers.js',encoding='utf-8').read()+open('ui.js',encoding='utf-8').read()+js[u1:]
js=js.replace("if(c[4]&&!hk)return ui(s,c);else{$('ui').innerHTML='';$('ui').dataset.k=''}","if(c[4])return ui(s,c);$('ui').innerHTML='';$('ui').dataset.k=''")
assert 'if(c[4])return ui(s,c)' in js
js=js.replace("setWord(bt,c[3],c[3].length>9?120:160,960)","setWord(bt,c[3],c[3].length>9?110:150,900)")
src_dummy=0
head=head.replace('<div id="ui" class="a" style="inset:0">','<div id="ui" class="a" style="inset:0;transform:translateY(70px)">')
head=head.replace('rgba(0,0,0,.45) 55%,rgba(0,0,0,.6)','rgba(0,0,0,.22) 55%,rgba(0,0,0,.32)')
open('overlay.html','w',encoding='utf-8').write(head+js); print('ok')

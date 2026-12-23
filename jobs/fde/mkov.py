import re, json, segs
src=open('../speak/overlay.html',encoding='utf-8').read()
a=src.index('#hook{'); b=src.index('}',a)+1
src=src[:a]+'#hook{left:0;right:0;top:238px;text-align:center;color:#FFD84D;font:400 126px/1 AN;-webkit-text-stroke:18px #0d0d0d;paint-order:stroke fill;filter:drop-shadow(0 8px 16px rgba(0,0,0,.55))}@font-face{font-family:AN;src:url(../../templates/fonts/anton-latin-400-normal.woff2)}#bot{font-family:AN!important;font-weight:400!important;letter-spacing:.005em!important}'+src[b:]
src=src.replace('.word{position:absolute;left:0;right:0;','.word{position:absolute;left:40px;right:40px;')
src=src.replace('rgba(0,0,0,.45) 55%,rgba(0,0,0,.6)','rgba(0,0,0,.22) 55%,rgba(0,0,0,.32)')
head=src[:src.index('<script>')]; js=src[src.index('<script>'):]
rd=lambda f:open(f,encoding='utf-8').read()
js=re.sub(r'const SEGS=\[.*?\];',lambda m:f'const SEGS={json.dumps(segs.ALL)};',js,flags=re.S)
js=re.sub(r'const CUES=\[.*?\]\];',lambda m:rd('cues.js'),js,flags=re.S)
js=re.sub(r'const HOOK=\{.*?\};',lambda m:'const HOOK={h1:\'CODING DEAD?<span style="font-size:88px;color:#fff;line-height:1;display:block;margin-top:14px">YOU STILL GET <span style="color:#FFD84D">19X</span> MORE JOBS</span><span style="display:block;margin-top:16px;font:800 40px/1 IN;letter-spacing:.14em;color:#fff;-webkit-text-stroke:10px #0d0d0d">BUT NOT FROM HOME</span>\'};',js,flags=re.S)
js=re.sub(r'const SUB=\[.*?\]\];',lambda m:rd('sub.js'),js,flags=re.S)
u0=js.index('function win('); u1=js.index('window.setCaps')
js=js[:u0]+rd('icons.js')+'\n'+rd('logos.js')+'\n'+rd('helpers.js')+rd('ui.js')+js[u1:]
js=js.replace("if(c[4]&&!hk)return ui(s,c);else{$('ui').innerHTML='';$('ui').dataset.k=''}","if(c[4])return ui(s,c)")
assert "if(c[4])return ui(s,c)" in js
open('overlay.html','w',encoding='utf-8').write(head+js); print('ok')

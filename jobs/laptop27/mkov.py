import re, json, segs
src=open('../speak/overlay.html',encoding='utf-8').read()
src=src.replace('.word{position:absolute;left:0;right:0;','.word{position:absolute;left:40px;right:40px;')
src=src.replace('rgba(0,0,0,.45) 55%,rgba(0,0,0,.6)','rgba(0,0,0,.45) 55%,rgba(0,0,0,.6)')
head=src[:src.index('<script>')]; js=src[src.index('<script>'):]
rd=lambda f:open(f,encoding='utf-8').read()
js=re.sub(r'const SEGS=\[.*?\];',lambda m:f'const SEGS={json.dumps(segs.ALL)};',js,flags=re.S)
js=re.sub(r'const CUES=\[.*?\]\];',lambda m:rd('cues.js'),js,flags=re.S)
js=re.sub(r'const HOOK=\{.*?\};',lambda m:"const HOOK={};",js,flags=re.S)
js=re.sub(r'const SUB=\[.*?\]\];',lambda m:rd('sub.js'),js,flags=re.S)
u0=js.index('function win('); u1=js.index('window.setCaps')
js=js[:u0]+rd('icons.js')+'\n'+rd('logos.js')+'\n'+rd('helpers.js')+rd('ui.js')+js[u1:]
js=js.replace("if(c[4]&&!hk)return ui(s,c);else{$('ui').innerHTML='';$('ui').dataset.k=''}","if(c[4])return ui(s,c)")
assert "if(c[4])return ui(s,c)" in js
head=head.replace('#sub{','#bot{font-family:AN;font-weight:400;letter-spacing:.01em}\n#sub{',1).replace('<style>','<style>@font-face{font-family:AN;src:url(../../templates/fonts/anton-latin-400-normal.woff2)}@font-face{font-family:IN;src:url(../../templates/fonts/inter-latin-ext-800-normal.woff2);font-weight:800;unicode-range:U+20B9}',1)
open('overlay.html','w',encoding='utf-8').write(head+js); print('ok')

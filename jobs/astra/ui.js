// GPT 6.3 Astra v3 - split layout: top half = Astra-design animation panel (dark space, blue glow, glass cards), bottom half = face.
// Animations only where they explain something; full face elsewhere with chest words.
const BIG=[[2.6,3.6,'GPT 6.3'],[5.4,6.7,'6 OR 7?'],[20.2,22.3,'SEES + HEARS'],[58.2,59.9,'3X WORK'],[61.6,63.85,'CODING'],[89.6,92.0,'ASTRA'],[94.4,96.5,'SHARE']];
const SPLR=[[4.05,6.77],[7.04,16.58],[16.95,22.38],[22.66,32.44],[34.18,43.21],[47.14,51.45],[64.11,79.90]];
const isSplit=s=>SPLR.some(([a,b])=>s>=a-1e-3&&s<=b+1e-3);
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g||isSplit(s)){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.04em;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0">${t}</div>`;
const G=(t0,inner,id='')=>`<g data-t="${t0}" ${id?`id="${id}"`:''} opacity="0">${inner}</g>`;
// real-colour logos
const GG=`<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>`;
const RL=(n,x,y,sz)=>`<g transform="translate(${x},${y})"><rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="${sz*.24}" fill="${n==='chatgpt'?'#000':'#fff'}" stroke="#0d0d0d" stroke-width="6"/>${n==='chatgpt'?`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/24})"><path d="${LG.openai.d}" fill="#fff"/></g>`:`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/48})">${GG}</g>`}</g>`;


// ---- Astra design ----
const ABG='background:radial-gradient(ellipse 85% 38% at 50% 106%,rgba(84,140,255,.75),rgba(30,60,140,.25) 45%,rgba(0,0,0,0) 70%),radial-gradient(circle at 50% 35%,#0f1836 0%,#060912 70%);';
const STARS=(n,h)=>Array.from({length:n},(_,i)=>`<div style="position:absolute;left:${(i*137+29)%1080}px;top:${(i*263+11)%h}px;width:${i%7?3:4}px;height:${i%7?3:4}px;border-radius:50%;background:#fff;opacity:${.18+(i%5)*.1}"></div>`).join('');
const GRIDL=`<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(140,170,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(140,170,255,.07) 1px,transparent 1px);background-size:60px 60px"></div>`;
const PAN=inner=>`<div id="pan" class="a" style="left:0;top:-70px;width:1080px;height:960px;overflow:hidden;${ABG}">${GRIDL}${STARS(46,900)}<div style="position:absolute;left:-200px;right:-200px;top:905px;height:600px;border-radius:50%;border-top:3px solid rgba(160,200,255,.9);box-shadow:0 -10px 50px rgba(100,160,255,.8)"></div>${inner}</div>`;
// visible between data-a and data-b (panel-local absolute)
const V=(a,b,st,inner,id='',cls='')=>`<div ${id?`id="${id}"`:''} class="v ${cls}" data-a="${a}" data-b="${b}" style="position:absolute;opacity:0;${st}">${inner}</div>`;
const GL='background:rgba(255,255,255,.07);border:2px solid rgba(160,190,255,.35);border-radius:28px;box-shadow:0 0 40px rgba(80,130,255,.18) inset;';
const CHIP=(t,st='')=>`<span style="display:inline-block;${GL}border-radius:999px;padding:12px 30px;font:800 34px IN;letter-spacing:.12em;color:#cfe0ff;${st}">${t}</span>`;
const T=(t,sz,col='#fff',st='')=>`<div style="font:800 ${sz}px/1.05 IN;color:${col};letter-spacing:-.01em;text-align:center;${st}">${t}</div>`;
// wireframe globe
const GLOBE=(cx,cy,r)=>`<svg width="1080" height="960" style="position:absolute;left:0;top:0">${[-.66,-.33,0,.33,.66].map(f=>`<ellipse cx="${cx}" cy="${cy+f*r}" rx="${r*Math.sqrt(1-f*f)}" ry="${r*.14*Math.sqrt(1-f*f)}" fill="none" stroke="rgba(170,200,255,.45)" stroke-width="2"/>`).join('')}${Array.from({length:7},(_,i)=>`<ellipse class="mer" data-i="${i}" data-r="${r}" cx="${cx}" cy="${cy}" rx="${r}" ry="${r}" fill="none" stroke="rgba(170,200,255,.45)" stroke-width="2"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(190,215,255,.8)" stroke-width="3"/></svg>`;
const NUMS=(n,chip,a,b)=>V(a,b,'left:0;top:0;width:1080px;height:960px',GLOBE(540,470,330)+`<div style="position:absolute;left:0;right:0;top:170px;text-align:center">${CHIP(chip,'color:#fff')}</div>`+T('#'+n,300,'#FFD84D','position:absolute;left:0;right:0;top:300px;-webkit-text-stroke:0;text-shadow:0 0 60px rgba(255,216,77,.35)')+T('GPT-6.3 Astra',40,'#cfe0ff','position:absolute;left:0;right:0;top:650px;font-weight:700'));
// particle sphere (hero)
const SPH=(cx,cy,r,n)=>`<svg width="1080" height="1100" style="position:absolute;left:0;top:${cy-550}px">${Array.from({length:n},(_,i)=>{const y=1-2*(i+.5)/n,rr=Math.sqrt(1-y*y),th=i*2.39996;return `<circle class="pt" data-th="${th}" data-rr="${rr}" data-y="${y}" cx="540" cy="${550+y*r}" r="3" fill="#bcd4ff"/>`}).join('')}</svg>`;
const SPH2=()=>`<svg width="300" height="300">${Array.from({length:160},(_,i)=>{const y=1-2*(i+.5)/160;return `<circle class="pt2" data-th="${i*2.39996}" data-rr="${Math.sqrt(1-y*y)}" cx="150" cy="${150+y*130}" r="2.5" fill="#bcd4ff"/>`}).join('')}</svg>`;
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='h1')h=PAN(V(4.05,6.8,'left:0;right:0;top:70px;text-align:center',CHIP('USERS ARE ASKING'))+
   V(4.15,6.8,`left:90px;top:200px;width:400px;height:420px;${GL}display:flex;flex-direction:column;align-items:center;justify-content:center`,T('OPENAI SAYS',30,'#8fa3d6')+T('GPT 6.3',120,'#FFD84D','margin-top:16px'))+
   V(4.4,6.8,'left:0;right:0;top:370px',T('VS',56,'#cfe0ff'))+
   V(4.6,6.8,`left:590px;top:200px;width:400px;height:420px;${GL}display:flex;flex-direction:column;align-items:center;justify-content:center`,T('USERS SAY',30,'#8fa3d6')+T('GPT 7?',120,'#fff','margin-top:16px'),'g7')+
   V(5.3,6.8,'left:0;right:0;top:700px',T('"IT IS NOT 6, <span style="color:#FFD84D">IT IS 7"</span>',62)));
 const sp=isSplit(s);{const sb=$('sub');if(sb){sb.style.top=sp?'1690px':'';sb.style.fontSize=sp?'38px':''}}
 if(k==='old')h=PAN(
   V(7.04,16.6,'left:0;right:0;top:56px;text-align:center',CHIP('OLD CHATGPT'))+
   V(7.1,8.1,`left:250px;top:180px;width:580px;height:340px;${GL}`,`<svg width="580" height="340"><polygon points="250,120 250,220 335,170" fill="#fff"/><rect x="40" y="290" width="500" height="10" rx="5" fill="rgba(255,255,255,.25)"/><rect id="pb" x="40" y="290" width="40" height="10" rx="5" fill="#FFD84D"/></svg>`)+
   V(8.0,14.0,'left:60px;top:170px;width:960px;height:360px',Array.from({length:5},(_,i)=>`<div class="fr" data-i="${i}" style="position:absolute;left:${i*196}px;top:0;width:176px;height:250px;${GL}border-radius:18px;opacity:0;display:flex;align-items:center;justify-content:center"><svg width="90" height="90" viewBox="-45 -45 90 90">${I('photo',0,0,80,'#cfe0ff')}</svg><svg class="xx" width="176" height="250" style="position:absolute;left:0;top:0;opacity:0"><path d="M30 40 L146 210 M146 40 L30 210" stroke="#ff4b4b" stroke-width="12" stroke-linecap="round"/></svg></div>`).join(''))+
   V(8.3,11.3,'left:0;right:0;top:600px',T('VIDEO = <span style="color:#FFD84D">STILL PHOTOS</span>',80))+
   V(11.5,14.0,'left:0;right:0;top:600px',T('<span style="color:#ff5b5b">NO MOVEMENT</span>',96))+
   V(14.15,16.6,'left:140px;top:190px;width:800px;height:300px',`<svg width="800" height="300">${Array.from({length:22},(_,i)=>`<rect class="wv" data-i="${i}" x="${i*36}" y="100" width="22" height="100" rx="11" fill="#7fb2ff"/>`).join('')}</svg>${[0,1,2].map(i=>`<div class="tl" data-i="${i}" style="position:absolute;left:${80}px;top:${70+i*70}px;height:34px;width:${[640,560,600][i]}px;border-radius:17px;background:#cfe0ff;opacity:0"></div>`).join('')}`)+
   V(14.6,16.6,'left:0;right:0;top:600px',T('AUDIO → <span style="color:#FFD84D">JUST TEXT</span>',88)));
 if(k==='name')h=`<div class="a" id="hero" style="z-index:5;left:0;top:-80px;width:1080px;height:2000px;opacity:0;overflow:hidden;${ABG}">${GRIDL}${STARS(70,2000)}${SPH(540,820,330,420)}<div id="htx" style="position:absolute;left:0;right:0;top:1110px;text-align:center;font:800 124px IN;color:#fff;letter-spacing:-.02em;text-shadow:0 0 50px rgba(120,170,255,.6)">GPT-6.3 Astra</div></div>`+
   PAN(V(18.5,22.4,'left:0;right:0;top:50px;text-align:center',CHIP('GPT-6.3 ASTRA'))+
   V(18.6,22.4,`left:70px;top:150px;width:300px;height:220px;${GL}`,`<svg width="300" height="220"><circle id="ball" cx="60" cy="150" r="26" fill="#FFD84D"/><path id="trail" d="" fill="none" stroke="#FFD84D" stroke-width="5" stroke-dasharray="6 10" opacity=".7"/></svg>`)+
   V(18.6,22.4,'left:70px;top:390px;width:300px',T('SEES MOVEMENT',34,'#fff'))+
   V(19.2,22.4,`left:710px;top:150px;width:300px;height:220px;${GL}`,`<svg width="300" height="220">${Array.from({length:12},(_,i)=>`<rect class="sw" data-i="${i}" x="${30+i*21}" y="90" width="12" height="40" rx="6" fill="#7fb2ff"/>`).join('')}</svg>`)+
   V(19.2,22.4,'left:710px;top:390px;width:300px',T('HEARS SOUND',34,'#fff'))+
   V(18.8,22.4,'left:390px;top:140px;width:300px;height:300px',SPH2())+
   V(20.6,22.4,'left:0;right:0;top:560px',T('<span style="color:#FFD84D">3 WAYS</span> TO USE IT',64))+
   V(20.8,22.4,'left:0;right:0;top:680px;display:flex;justify-content:center;gap:30px',[1,2,3].map(i=>`<div class="cc" data-i="${i}" style="width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.1);border:3px solid #cfe0ff;display:flex;align-items:center;justify-content:center;font:800 60px IN;color:#fff">${i}</div>`).join('')));
 if(k==='uc1')h=PAN(NUMS('01','SPEAKING PRACTICE',22.66,25.9)+
   V(25.95,32.5,'left:320px;top:40px;width:440px;height:850px;border-radius:64px;background:#0d0d0d;padding:16px;box-sizing:border-box;box-shadow:0 0 0 3px #3a4260,0 0 60px rgba(90,140,255,.35)',`<div style="width:100%;height:100%;border-radius:50px;overflow:hidden;position:relative;background:linear-gradient(#fff,#eaf0f8)"><div style="position:absolute;left:0;right:0;top:46px;text-align:center;font:700 30px IN;color:#555">Voice</div><div id="orb" style="position:absolute;left:50%;top:40%;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff 0%,#bcd7ff 35%,#5b8def 75%,#2f5fd0 100%);box-shadow:0 10px 50px rgba(47,95,208,.4)"></div><div id="ptx" style="position:absolute;left:26px;right:26px;top:560px;text-align:center;font:800 36px/1.25 IN;color:#0d0d0d"></div></div>`)+
   V(30.4,32.5,'left:0;right:0;top:770px;text-align:center',`<span style="display:inline-block;background:#fff;color:#0d0d0d;font:800 42px IN;padding:12px 28px;border-radius:14px;border:5px solid #0d0d0d">Wait for #03 &gt;&gt;&gt;</span>`));
 if(k==='uc2')h=PAN(NUMS('02','BUSINESS ANALYSIS',34.18,36.7)+
   V(38.36,43.3,'left:0;right:0;top:50px;display:flex;justify-content:center;gap:24px',[['file-type-xls','Sales · 3 months'],['file-type-pdf','Supplier bills']].map(([ic,t])=>`<div style="${GL}border-radius:18px;padding:14px 24px;display:flex;align-items:center;gap:14px"><svg width="54" height="54" viewBox="-27 -27 54 54">${I(ic,0,0,46,'#cfe0ff')}</svg><span style="font:800 36px IN;color:#fff">${t}</span></div>`).join(''))+
   V(38.7,43.3,`left:110px;top:170px;width:860px;height:560px;${GL}`,`<svg width="860" height="560">${[['MONTH 1',.55],['MONTH 2',.85],['MONTH 3',.62]].map(([l,v],i)=>`<rect class="mbar" data-v="${v}" data-i="${i}" x="${110+i*240}" y="460" width="160" height="0" rx="14" fill="${i===1?'#FFD84D':'#7fb2ff'}"/><text x="${190+i*240}" y="520" text-anchor="middle" font-family="IN" font-weight="800" font-size="34" fill="#cfe0ff">${l}</text>`).join('')}<g id="leak" opacity="0"><circle cx="430" cy="70" r="44" fill="#ff4b4b"/><text x="430" y="86" text-anchor="middle" font-family="IN" font-weight="800" font-size="48" fill="#fff">₹</text><path d="M430 120 L430 150" stroke="#ff4b4b" stroke-width="8" stroke-dasharray="8 10"/></g></svg>`)+
   V(41.3,43.3,'left:0;right:0;top:770px',T('WHERE THE <span style="color:#FFD84D">MONEY GOES</span>',78)));
 if(k==='uc3')h=PAN(NUMS('03','3X USAGE',47.14,49.4)+
   V(49.5,51.5,'left:110px;right:110px;top:200px;background:#2b2b2b;border-radius:26px;padding:34px 36px;display:flex;align-items:center;gap:26px;box-shadow:0 20px 60px rgba(0,0,0,.6);border:2px solid #444',`<svg width="80" height="80" viewBox="-40 -40 80 80">${I('alert-triangle',0,0,66,'#FFD84D')}</svg><div style="font:700 46px/1.2 IN;color:#fff">You've reached your limit</div>`,'toast')+
   V(50.0,51.5,'left:110px;right:110px;top:470px',[['GPT-6.2 Astra',1,'#7fb2ff'],['GPT-6.3 Astra',3,'#FFD84D']].map(([n,m,col],i)=>`<div style="display:flex;align-items:center;gap:22px;margin-bottom:34px"><div style="width:270px;font:800 38px IN;color:#fff;text-align:right">${n}</div><div style="flex:1;height:84px;position:relative"><div class="ub" data-m="${m}" style="position:absolute;left:0;top:0;height:84px;width:0;border-radius:16px;background:${col}"></div></div><div style="width:90px;font:800 60px IN;color:${col}">${m}×</div></div>`).join('')+T('USAGE · Plus · Pro · Business (OpenAI)',30,'#8fa3d6','font-weight:700')));
 if(k==='code'){const C=[['GPT-6.3<br>Astra','67.3%','$4.40',1],['Claude<br>Opus 5.5','65.8%','$14.30',0],['Claude<br>Fable 5.2','—','$49.98',0]];
   h=PAN(V(64.11,80,'left:0;right:0;top:44px;text-align:center',CHIP('CODING TEST · TERMINAL-BENCH'))+
   V(64.2,80,'left:60px;right:60px;top:140px;height:740px;display:flex;gap:20px',C.map(([n,sc,co,hi],i)=>`<div class="col" data-i="${i}" style="flex:1;${GL}${hi?'background:rgba(255,216,77,.12);border:4px solid #FFD84D;':''}border-radius:26px;text-align:center;padding:30px 8px;box-sizing:border-box">
     <div style="font:800 40px/1.1 IN;color:#fff;height:110px">${n}</div><div style="font:700 26px IN;letter-spacing:.12em;color:#8fa3d6;margin-top:30px">SCORE</div>
     <div class="sc" style="font:800 74px IN;color:${hi?'#FFD84D':'#fff'};margin-top:6px;opacity:0">${sc}</div><div style="font:700 26px IN;letter-spacing:.12em;color:#8fa3d6;margin-top:60px">COST / TASK</div>
     <div class="co" style="display:inline-block;margin-top:10px;font:800 70px IN;color:${hi?'#0d0d0d':'#fff'};background:${hi?'#FFD84D':'transparent'};border-radius:16px;padding:6px 16px;opacity:0">${co}</div></div>`).join(''))+
   V(64.3,80,'left:0;right:0;top:896px',T('Source: OpenAI launch table',26,'#8fa3d6','font-weight:700')))}
 if(k==='cta')h=W('COMMENT','#fff',250,64,'',88.95)+`<div class="a" id="cb" data-t="89.5" style="left:0;right:0;top:340px;text-align:center;opacity:0"><span style="display:inline-block;background:#FFD84D;color:#0d0d0d;font:800 140px/1 IN;padding:18px 44px;border-radius:26px;border:6px solid #0d0d0d">ASTRA</span></div>`+W('GET THE FULL DETAILS','#fff',560,46,'',90.0)+W('FOLLOW · SHARE','#FFD84D',650,50,'',94.2);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25);
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.45));const o=q*out;e.style.opacity=o;e.style.transform=`translateY(${(1-q)*24}px)`});
 el.querySelectorAll('.v').forEach(e=>{const A=+e.dataset.a,B=+e.dataset.b;const q=eo(p(s,A,.35))*(1-eo(p(s,B-.3,.3)));e.style.opacity=q;e.style.transform=`translateY(${(1-eo(p(s,A,.45)))*36}px)`});
 const pn=$('pan');if(pn)pn.style.display=sp?'':'none';
 {const hk=$('hook');if(hk)hk.style.opacity=k==='h1'?1-eo(p(s,3.7,.3)):'';}
 el.querySelectorAll('.mer').forEach(m=>{const i=+m.dataset.i;m.setAttribute('rx',Math.abs(Math.cos(s*.9+i*Math.PI/7))*(+m.dataset.r))});
 if(k==='old'){const pb=$('pb');if(pb)pb.setAttribute('width',40+460*cl((s-7.1)/1));
   el.querySelectorAll('.fr').forEach(f=>{const i=+f.dataset.i;f.style.opacity=cl((s-8.1-i*.14)/.2);f.style.transform=`translateY(${(1-eo(p(s,8.1+i*.14,.3)))*40}px)`;f.querySelector('.xx').style.opacity=cl((s-11.6-i*.1)/.15)});
   el.querySelectorAll('.wv').forEach(r=>{const i=+r.dataset.i;const q=eo(p(s,14.9,.5));const hh=(30+150*Math.abs(Math.sin(s*7+i*.7))*Math.abs(Math.sin(s*3+i*.3)))*(1-q);r.setAttribute('height',Math.max(0,hh));r.setAttribute('y',150-hh/2);r.setAttribute('opacity',1-q)});
   el.querySelectorAll('.tl').forEach(t=>{const i=+t.dataset.i;t.style.opacity=cl((s-15.0-i*.12)/.25);t.style.transform=`scaleX(${eo(p(s,15.0+i*.12,.4))})`;t.style.transformOrigin='left'})}
 if(k==='name'){const hr=$('hero');if(hr)hr.style.opacity=Math.min(eo(p(s,16.95,.25)),1-eo(p(s,18.4,.3)));
   el.querySelectorAll('.pt').forEach(pt=>{const th=+pt.dataset.th+s*.7,rr=+pt.dataset.rr;const x=Math.cos(th)*rr,z=Math.sin(th)*rr;pt.setAttribute('cx',540+x*330);pt.setAttribute('opacity',.25+.75*(z+1)/2);pt.setAttribute('r',2+2*(z+1)/2)});
   const ht=$('htx');if(ht)ht.style.letterSpacing=(-.02+.04*eo(p(s,16.95,1.4)))+'em';
   el.querySelectorAll('.cc').forEach(cc=>{const i=+cc.dataset.i;const on=s>21.1+i*.3;cc.style.background=on?'#FFD84D':'rgba(255,255,255,.1)';cc.style.color=on?'#0d0d0d':'#fff';cc.style.transform=`scale(${on?1.08:1})`});
   el.querySelectorAll('.pt2').forEach(pt=>{const th=+pt.dataset.th+s*.8,rr=+pt.dataset.rr;pt.setAttribute('cx',150+Math.cos(th)*rr*130);pt.setAttribute('opacity',.25+.75*(Math.sin(th)*rr+1)/2)});
   {const bl=$('ball'),tr=$('trail');if(bl){const u2=((s-18.6)*.7)%1;const x=40+u2*220,y=170-Math.abs(Math.sin(u2*Math.PI*2))*120;bl.setAttribute('cx',x);bl.setAttribute('cy',y);let d='';for(let q=0;q<=u2;q+=.02){const xx=40+q*220,yy=170-Math.abs(Math.sin(q*Math.PI*2))*120;d+=(q?'L':'M')+xx+','+yy}tr.setAttribute('d',d)}}
   el.querySelectorAll('.sw').forEach(r=>{const i=+r.dataset.i;const hh=20+120*Math.abs(Math.sin(s*7+i*.8))*Math.abs(Math.sin(s*3+i*.4));r.setAttribute('height',hh);r.setAttribute('y',110-hh/2)})}
 if(k==='uc1'){const o=$('orb');if(o)o.style.transform=`scale(${1+.08*Math.sin(s*6)+.05*Math.sin(s*11)})`;const pt=$('ptx');if(pt)pt.textContent=s<28.4?'Listening to your tone…':'Sounds nervous here. Slow down and try again.'}
 if(k==='uc2'){el.querySelectorAll('.mbar').forEach(r=>{const i=+r.dataset.i;const hh=380*(+r.dataset.v)*eo(p(s,39.0+i*.25,.6));r.setAttribute('height',hh);r.setAttribute('y',460-hh)});const lk=$('leak');if(lk)lk.setAttribute('opacity',cl((s-41.4)/.3))}
 if(k==='uc3'){el.querySelectorAll('.ub').forEach(e=>{e.style.width=(33.3*(+e.dataset.m)*eo(p(s,50.2,.7)))+'%'})}
 if(k==='code'){el.querySelectorAll('.sc').forEach((e,i)=>{e.style.opacity=cl((s-(i===0?65.6:i===1?64.6:66.2))/.3)});
   el.querySelectorAll('.co').forEach((e,i)=>{e.style.opacity=cl((s-(i===0?77.6:72.4+i*.8))/.3)});
   el.querySelectorAll('.col').forEach((e,i)=>{if(i>0)e.style.opacity=s>77.6?.5:1})}
 if(k==='cta'){const e=$('cb');if(e){const q=eo(p(s,89.5,.5));e.style.transform=`scale(${.85+.15*q})`}}
}

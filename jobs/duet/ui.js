// Duet credit reel + Septagon: WiFi template. Septagon mark is his own logo from the septagon repo (public/favicon.svg).
const Y='#FFD84D',R='#ff4b72',G='#45dd6c',W='#fff';
const BIG=[[1.0,3.1,'EVERY WEEK',Y],[3.2,4.7,'FREE CREDIT',Y],[4.8,6.12,'MANY SKIP IT',R],[6.7,8.56,'BEACH DAY',Y],[9.0,10.43,'LOOK AT THIS',Y],[11.0,12.45,'HIS AI AGENT',Y],[12.55,13.92,'TESTS ALONE',Y],[14.2,16.35,'JUST ASKS',Y],[16.5,18.42,'IT REPLIES',Y],
 [18.95,20.34,'I NEED ONE',Y],[20.5,21.15,'I WORK',Y],[21.25,23.15,'IT BUILDS',Y],[23.25,24.15,'NO CODE',G],[24.8,26.6,'I JUST TELL',Y],[26.7,27.55,'MY TOOL',Y],[27.6,28.85,'YOUR PDF',Y],[28.95,30.6,'UPLOADED?',R],[31.0,33.5,'DATA LEAVES',R],[33.7,36.69,'YOU GIVE IT',R],
 [36.9,38.97,'MY BROWSER',G],[39.6,40.8,'USE CASE',Y],[42.0,43.0,'FREE CREDIT',Y],[43.1,44.21,'BUILT IT',Y],[46.5,47.9,'IT WORKS',G],[48.0,49.9,'ONLY UPDATES',Y],[52.0,53.25,'CREDIT LEFT',Y],[53.4,54.85,'ANY TOOL',Y],[55.1,57.09,'PRACTICE',Y],
 [59.3,60.5,'TILL JAN 8',Y],[60.6,62.75,'EVERY WEEK',Y],[63.5,64.7,'PROBLEM',R],[64.9,66.5,'EATS TOKENS',R],[67.6,68.7,'FREE NOW',G],[68.9,70.68,'THEN TROUBLE',R],[71.9,73.25,'ON JAN 7',Y],[73.4,74.43,'ONE PROMPT',Y],[75.3,77.0,'NEXT DAY',Y],[77.1,79.19,'NO DUET NEEDED',G],
 [84.8,85.35,'THE PROMPT',Y],[85.45,86.95,'USE CASES',Y],[87.1,88.79,'COMMENT DUET',Y],[89.2,91.86,'TRY MY TOOL',Y],[91.95,92.66,'TEST IT',Y],[93.02,94.15,'TELL ME',Y]];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}
 setWord(bt,g[2],g[2].length>9?112:136,900);bt.style.top='1254px';[...bt.children].forEach(sp=>sp.style.backgroundImage=`linear-gradient(${g[3]},${g[3]})`);animWord(bt,s,g[0],g[1])}
const LN=(d,col,w,id='',ex='')=>`<g ${id?`id="${id}"`:''} style="transform-box:fill-box;transform-origin:center"><path d="${d}" fill="none" stroke="#0d0d0d" stroke-width="${w+12}" stroke-linecap="round" stroke-linejoin="round" ${ex}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/></g>`;
const V=inner=>`<svg class="a" style="left:60px;top:175px;overflow:visible;filter:drop-shadow(0 8px 16px rgba(0,0,0,.4))" width="960" height="440" viewBox="0 0 960 440">${inner}</svg>`;
const P=(t0,inner,t1='')=>`<g class="pop" data-t0="${t0}" data-t1="${t1}" opacity="0">${inner}</g>`;
// big bare outline icon (no disc), thick black outline like the WiFi router/houses
const IK=(n,x,y,sz,col)=>n==='robot'?DL(x,y,sz*.86):`<g transform="translate(${x-sz/2},${y-sz/2}) scale(${sz/24})" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0d0d0d" stroke-width="${1.7+300/sz}">${TI[n]}</g><g stroke="${col}" stroke-width="1.7">${TI[n]}</g></g>`;
const IT=(n,x,y,sz,t0,lab,col=W,lc=Y,t1='')=>P(t0,IK(n,x,y,sz,col)+(lab?TX(x,y+sz/2+48,lab,38,lc):''),t1);
const LT=(n,x,y,sz,t0,lab)=>P(t0,LO(n,x,y,sz)+TX(x,y+sz/2+50,lab,38,W));
const AR=(x0,x1,y,t0,col=W)=>`<g class="arw" data-t0="${t0}" data-x0="${x0}" opacity="0">${LN(`M${x0} ${y} H${x1} M${x1-34} ${y-34} L${x1} ${y} L${x1-34} ${y+34}`,col,13)}</g>`;
const CNT=(x,y,sz,col,t0,d,to,pre='',suf='')=>P(t0,`<text class="cnt" data-t0="${t0}" data-d="${d}" data-to="${to}" data-pre="${pre}" data-suf="${suf}" x="${x}" y="${y}" text-anchor="middle" font-family="IN" font-weight="800" letter-spacing="-.03em" font-size="${sz}" fill="${col}" paint-order="stroke" stroke="#0d0d0d" stroke-width="${sz/6}" stroke-linejoin="round">0</text>`);

const SB=[["32,6 53.11,16.17 42.47,32.16 37.87,24.3","#f8d84a"],["53.11,16.17 58.32,39.01 39.18,40.66 42.47,32.16","#5aa8e8"],["58.32,39.01 43.71,57.33 30.49,43.39 39.18,40.66","#f2705f"],["43.71,57.33 20.29,57.33 22.93,38.3 30.49,43.39","#ffffff"],["20.29,57.33 5.68,39.01 22.21,29.21 22.93,38.3","#f8d84a"],["5.68,39.01 10.89,16.17 28.86,22.98 22.21,29.21","#5aa8e8"],["10.89,16.17 32,6 37.87,24.3 28.86,22.98","#f2705f"]];
// blades close one by one like a shutter, then the mark turns slowly
const SEP=(x,y,sz,t0)=>`<g transform="translate(${x-sz/2},${y-sz*33/64}) scale(${sz/64})"><g class="sepr" data-t0="${t0}"><polygon points="32,6 53.11,16.17 58.32,39.01 43.71,57.33 20.29,57.33 5.68,39.01 10.89,16.17" fill="#fbf6ea" stroke="#14161b" stroke-width="5" stroke-linejoin="round"/>${SB.map(([p,c],i)=>`<polygon class="sb" data-t0="${t0+i*.06}" points="${p}" fill="${c}" stroke="#14161b" stroke-width="2.8" stroke-linejoin="round" opacity="0"/>`).join('')}<circle cx="32" cy="33" r="4.6" fill="#f2705f" stroke="#14161b" stroke-width="2.6"/></g></g>`;
const SEPL=(x,y,sz,t0,fs)=>P(t0,SEP(x,y,sz,t0))+P(t0+.3,`<text x="${x+sz/2+28}" y="${y+fs*.36}" font-family="AN" font-size="${fs}" fill="#fff" paint-order="stroke" stroke="#0d0d0d" stroke-width="${fs/6}" stroke-linejoin="round">SEPTAGON</text>`);
const OK=(x,y,t0,k=1,col=G)=>P(t0,LN(`M${x-34*k} ${y} l${24*k} ${26*k} l${50*k} ${-58*k}`,col,16*k));
const NO=(x,y,t0,k=1)=>P(t0,LN(`M${x-45*k} ${y-45*k} L${x+45*k} ${y+45*k} M${x+45*k} ${y-45*k} L${x-45*k} ${y+45*k}`,R,20*k));
const FLY=(n,t0,d,x0,y0,x1,y1,arc,col,sz)=>`<g class="fly" data-a="${[t0,d,x0,y0,x1,y1,arc]}" opacity="0">${IK(n,0,0,sz,col)}</g>`;
const CAL=(x,y,m,d,t0,col)=>P(t0,`<rect x="${x-105}" y="${y-110}" width="210" height="225" rx="30" fill="#fff" stroke="#0d0d0d" stroke-width="12"/><path d="M${x-99} ${y-50} v-24 a30 30 0 0 1 30 -30 h138 a30 30 0 0 1 30 30 v24 z" fill="${col}"/><text x="${x}" y="${y-62}" text-anchor="middle" font-family="IN" font-weight="800" font-size="38" fill="#0d0d0d">${m}</text><text x="${x}" y="${y+82}" text-anchor="middle" font-family="IN" font-weight="800" font-size="140" letter-spacing="-.04em" fill="#0d0d0d">${d}</text>`);
// Claude Duet app icon (App Store), used wherever the agent appears
const DL=(x,y,z)=>{const id='dl'+Math.round(x)+'_'+Math.round(y)+'_'+Math.round(z);return `<clipPath id="${id}"><rect x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" rx="${z*.25}"/></clipPath><image href="ui/duet.png" x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" clip-path="url(#${id})"/><rect x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" rx="${z*.25}" fill="none" stroke="#0d0d0d" stroke-width="8"/>`};
// ---- fast cut: the agent clicks through screens, takes a screenshot of each, stacks it with a tick ----
const B=(t,x,y,w,h,bg,fg='#fff',fs=34)=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:18px;background:${bg};color:${fg};font:700 ${fs}px IN;display:flex;align-items:center;justify-content:center">${t}</div>`;
const L=(t,x,y,fs=34,col='#1d2433')=>`<div class="a" style="left:${x}px;top:${y}px;font:800 ${fs}px IN;color:${col};white-space:nowrap">${t}</div>`;
const F=(t,y)=>`<div class="a" style="left:190px;top:${y}px;width:520px;height:76px;border-radius:16px;border:3px solid #cfd6e4;box-sizing:border-box;font:600 30px IN;color:#5b6478;display:flex;align-items:center;padding-left:26px">${t}</div>`;
const IC=(n,x,y,z,c)=>`<svg class="a" style="left:${x}px;top:${y}px" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${TI[n]}</svg>`;
const BL='#2f6bff',SCR=[
 {n:'Login',x:450,y:470,h:L('Welcome back',300,70,48)+F('name@email.com',170)+F('••••••••',270)+B('Log in',190,430,520,84,BL)},
 {n:'Home',x:240,y:560,h:L('Popular',50,36,44)+[0,1,2].map(i=>`<div class="a" style="left:${50+i*275}px;top:120px;width:250px;height:480px;border-radius:22px;background:${['#ffe9c7','#d9ecff','#e2f7dc'][i]}"></div>`+IC(['gift','device-mobile','photo'][i],50+i*275+55,170,140,'#1d2433')+B('Add',70+i*275,520,210,60,BL,'#fff',28)).join('')},
 {n:'Cart',x:450,y:550,h:L('Your cart',50,36,44)+[0,1].map(i=>`<div class="a" style="left:50px;top:${130+i*130}px;width:800px;height:110px;border-radius:18px;background:#f1f4fa"></div>`+IC(['gift','photo'][i],80,150+i*130,70,'#1d2433')+L(['Item one','Item two'][i],180,165+i*130,32)+L('x1',770,165+i*130,32,'#5b6478')).join('')+B('Checkout',190,505,520,88,BL)},
 {n:'Payment',x:450,y:480,h:L('Payment',330,50,48)+F('Card (test)',150)+F('MM / YY',250)+B('Pay now',190,436,520,88,'#16a34a')},
 {n:'Done',x:450,y:520,h:`<div class="a" style="left:360px;top:90px;width:180px;height:180px;border-radius:50%;background:#16a34a"></div>`+IC('check',385,115,130,'#fff')+L('Order placed',290,310,52)+B('Back to home',190,470,520,88,BL)}];
const SPT=[['compress-pdf',664,267],['remove-background',664,306],['video-trim',664,267],['qr-code',230,250],['meme-maker',664,241]].map(([n,x,y])=>({n,x:x*1.184,y:y*1.184,h:`<img src="ui/${n}.jpg" style="position:absolute;left:0;top:0;width:900px;height:640px">`}));
const FCH=(A,title,addr)=>`<div id="fc" class="a" style="inset:0;${FSBG}">
 <svg class="a" style="left:0;top:0" width="1080" height="330" viewBox="0 0 1080 330">${DL(152,238,118)}${TX(236,226,title,50,W,'start')}<text id="fcn" x="236" y="282" font-family="IN" font-weight="800" font-size="42" fill="${G}"></text></svg>
 <div class="a" style="left:90px;top:330px;width:900px;height:696px;border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 0 0 6px #0d0d0d,0 24px 60px rgba(0,0,0,.6)"><div class="a" style="left:0;top:0;width:900px;height:56px;background:#e8ebf2"></div>${['#ff5f57','#febc2e','#28c840'].map((c,i)=>`<div class="a" style="left:${24+i*34}px;top:17px;width:22px;height:22px;border-radius:50%;background:${c}"></div>`).join('')}<div id="fca" class="a" style="left:150px;top:9px;width:600px;height:38px;border-radius:19px;background:#fff;font:600 24px IN;color:#5b6478;text-align:center;line-height:38px"></div>
 ${A.map((q,i)=>`<div class="a fcs" style="left:0;top:56px;width:900px;height:640px;background:#fff;overflow:hidden;opacity:0">${q.h}</div>`).join('')}
 <div id="rp" class="a" style="width:120px;height:120px;border-radius:50%;border:12px solid ${Y};box-sizing:border-box;opacity:0"></div>
 <svg id="cr" class="a" style="left:0;top:0;overflow:visible" width="80" height="80" viewBox="0 0 24 24"><path d="M4 2 L4 19 L8.5 15 L11.5 21.5 L14.5 20 L11.6 13.8 L18 13.5 Z" fill="#0d0d0d" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></div>
 ${A.map((q,i)=>`<div class="a fct" style="left:90px;top:330px;width:900px;height:640px;border-radius:26px;overflow:hidden;background:#fff;transform-origin:0 0;opacity:0;box-shadow:0 0 0 20px #fff">${q.h}</div><svg class="a fck" style="left:${100+i*180+88}px;top:1112px;opacity:0" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="${G}" stroke="#0d0d0d" stroke-width="7"/><path d="M26 41 l10 10 l19 -21" fill="none" stroke="#0d0d0d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join('')}
 <div id="fl_" class="a" style="left:90px;top:330px;width:900px;height:696px;border-radius:26px;background:#fff;opacity:0"></div></div>`;
// t0 start, st seconds per screen: cursor glides, clicks at 45%, flash at 62%, screenshot drops into the strip
function FCU(s,t0,st,A,addr,suf){const i=Math.max(0,Math.min(A.length-1,Math.floor((s-t0)/st))),u=(s-t0)/st-i,q=eo(cl(u/.42)),pv=A[Math.max(0,i-1)],c=A[i];
 document.querySelectorAll('.fcs').forEach((e,j)=>e.style.opacity=j===i?1:0);
 const x=(i?pv.x:820)+(c.x-(i?pv.x:820))*q,y=(i?pv.y:600)+(c.y-(i?pv.y:600))*q,dn=u>.42&&u<.58?.86:1;$('cr').style.transform=`translate(${x-12}px,${y+50}px) scale(${dn})`;
 const rq=cl((u-.44)/.3);$('rp').style.opacity=rq>0&&rq<1?1-rq:0;$('rp').style.transform=`translate(${x-60}px,${y-4}px) scale(${.4+rq})`;
 const fq=(u-.62)/.2;$('fl_').style.opacity=fq>=0&&fq<1?.9*(1-fq):0;
 $('fca').textContent=addr+c.n.toLowerCase();let n=0;
 document.querySelectorAll('.fct').forEach((e,j)=>{const v=eo(cl(((s-t0)/st-j-.64)/.5));e.style.opacity=v>0?1:0;const k=1-(1-160/900)*v;e.style.transform=`translate(${(100+j*180-90)*v}px,${(1062-330)*v}px) scale(${k})`;e.style.zIndex=j});
 document.querySelectorAll('.fck').forEach((e,j)=>{const v=cl(((s-t0)/st-j-1.0)/.2);if(v>0)n++;e.style.zIndex=20;e.style.opacity=v;e.style.transform=`scale(${.5+.5*back(v)})`});
 $('fcn').textContent=`${n}/${A.length} ${suf}`}
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 {const sb=$('sub');sb.style.fontSize='43px';sb.style.top='1392px';sb.style.left='50px';sb.style.right='50px'}
 if(k==='h1')h=V(P(0,TX(480,68,'Claude gives you',88,W))+CNT(480,226,164,Y,.15,1.7,46000,'₹','')+P(0,TX(480,338,'free every week.',84,W),4.75)+P(4.75,TX(480,340,"Don't waste it.",92,R)));
 if(k==='beach')h=V(IT('beach',480,150,250,6.4,'KOZHIKODE'));
 if(k==='show')h=V(IT('user',250,160,200,8.95,'MY FRIEND',W,W)+AR(390,550,160,9.3)+IT('device-mobile',710,160,210,9.6,'WATCH THIS',Y));
 if(k==='test')h=V(IT('robot',480,150,240,10.98,'NO HUMAN',Y,W));
 if(k==='fc1')h=FCH(SCR,'TESTING THE APP');
 if(k==='fc2')h=FCH(SPT,'BUILDING MY APP');
 if(k==='upd')h=V(IT('user',200,160,200,13.95,'"ANY UPDATE?"',W,W)+FLY('message',15.1,.7,290,110,650,110,40,W,100)+IT('robot',760,160,220,14.2,'AI AGENT',Y)+[0,1,2].map(i=>FLY('message',16.6+i*.45,.6,660,200,300,200,-30,G,90)).join(''));
 if(k==='idea')h=V(IT('bulb',480,150,250,18.6,'MY OWN APP',Y,W));
 if(k==='work')h=V(IT('device-laptop',480,155,250,20.4,'ME: DOING MY JOB',W,W));
 if(k==='zero')h=V(P(23.24,TX(480,235,'0',290,G))+P(23.45,TX(480,325,'LINES OF CODE',60,W)));
 if(k==='tell')h=V(IT('message',250,160,210,24.7,'WHAT I WANT',W,W)+AR(395,560,160,25.3)+IT('robot',730,160,220,25.75,'DONE',Y,G));
 if(k==='pdf')h=V(`<g id="s0">${SEPL(200,170,240,26.6,150)}</g>`+IT('file-type-pdf',210,160,210,27.6,'YOUR PDF',W,W)+IT('world-upload',740,155,230,28.9,'SOME WEBSITE',R,R)+FLY('file-type-pdf',29.5,.85,300,150,730,150,60,W,120));
 if(k==='leak')h=V(IT('device-laptop',190,165,210,30.9,'YOU',W,W)+IT('server-2',780,160,210,30.95,'THEIR SERVER',R,R)+[['file-type-pdf',31.1],['photo',31.7],['movie',32.4],['file-text2',33.7],['photo',34.3],['file-type-pdf',35.45],['movie',35.95]].map(([n,t],i)=>FLY(n==='file-text2'?'file-zip':n,t,.8,280,140,700,140,i%2?20:80,Y,104)).join('')+P(32.9,TX(480,390,'YOUR FILES, THEIR COMPUTER',46,R)));
 if(k==='brow')h=V(SEPL(200,120,230,36.72,150)+P(37.75,LN('M150 262 H810 a28 28 0 0 1 28 28 V360 a28 28 0 0 1 -28 28 H150 a28 28 0 0 1 -28 -28 V290 a28 28 0 0 1 28 -28 Z',G,9,'','stroke-dasharray="none"')+IK('lock',185,325,84,G)+TX(520,344,'STAYS IN BROWSER',54,G)));
 if(k==='made')h=V(P(39.52,LO('claude',180,155,200)+TX(180,308,'CLAUDE',38,W))+P(39.9,TX(480,75,'USE CASE',44,W),42.0)+P(42.0,TX(480,75,'₹46,000',62,Y))+AR(320,625,155,40.9)+P(43.05,SEP(770,150,250,43.05)+TX(770,322,'SEPTAGON',50,Y))+IT('hammer',770,155,190,41.0,'BUILDING...',W,W,43.0));
 if(k==='works')h=V(P(46.4,SEP(175,150,250,46.4)+TX(175,322,'SEPTAGON',48,W))+P(46.6,`<text class="cnt" data-t0="46.6" data-d="1.1" data-to="800" data-pre="" data-suf="+" x="620" y="150" text-anchor="middle" font-family="IN" font-weight="800" letter-spacing="-.03em" font-size="190" fill="${Y}" paint-order="stroke" stroke="#0d0d0d" stroke-width="30" stroke-linejoin="round">0</text>`+TX(620,215,'FREE TOOLS',54,W))+P(48.0,IK('shield-lock',430,300,110,G)+TX(500,322,'0 UPLOADS',68,G,'start')));
 if(k==='more')h=V(['file-type-pdf','photo','movie','calendar-event','device-mobile','browser'].map((n,i)=>IT(n,150+(i%3)*330,85+Math.floor(i/3)*170,140,52.0+i*.3,'',i%2?Y:W)).join('').replace(/data-t1=""/g,'data-t1="54.9"')+P(54.95,LO('claude',290,160,210)+TX(290,316,'CLAUDE',38,W))+P(55.7,LN('M430 160 H490 M460 130 V190',W,13))+IT('school',660,160,230,55.9,'SKILL',Y));
 if(k==='offer')h=V(CAL(200,150,'JAN','8',58.9,Y)+P(59.6,TX(200,330,'LAST DAY',40,Y))+CNT(655,165,136,Y,60.6,1.0,46000,'₹','')+P(60.8,TX(655,245,'EVERY WEEK',62,W))+P(61.4,TX(655,308,'For paid Claude plans',30,'#e2e2e2')));
 if(k==='tok')h=V(P(63.4,IK('robot',230,150,220,Y)+TX(230,310,'CLAUDE DUET',40,W))+P(64.8,`<rect x="420" y="110" width="480" height="90" rx="45" fill="#2b2b33" stroke="#0d0d0d" stroke-width="12"/><rect id="tk" x="430" y="120" width="460" height="70" rx="35" fill="${G}"/>`+TX(660,275,'TOKENS',56,W))+[0,1,2,3].map(i=>FLY('coins',64.95+i*.33,.45,480,60,300,120,30,Y,84)).join(''));
 if(k==='aft')h=V(IT('gift',240,155,220,67.35,'NOW: FREE',G,G)+AR(390,560,155,68.75,W)+CAL(740,150,'JAN','8',69.0,R)+P(69.6,TX(740,325,'AFTER: YOUR LIMIT',40,R)));
 if(k==='last')h=V(CAL(220,150,'JAN','7',71.8,Y)+AR(360,530,155,72.9)+IT('terminal-2',720,150,230,73.35,'THE LAST PROMPT',Y,W));
 if(k==='indep')h=V(P(75.2,IK('robot',190,155,200,Y)+TX(190,308,'DUET',42,W))+P(75.5,`<g id="ln1">${LN('M320 155 H610',W,13)}</g><g id="ln2" opacity="0">${LN('M320 155 H400 M530 155 H610',R,13)}</g>`)+NO(465,155,77.45,.8)+P(75.4,SEP(765,145,240,75.4)+TX(765,312,'STILL WORKS',42,G)));
 if(k==='cta')h=V(`<g id="ct1">${IT('terminal-2',270,155,210,84.6,'LAST PROMPT',W)}${IT('sparkles',690,155,210,85.5,'USE CASES',Y)}</g><g id="ct2" opacity="0">${TX(480,75,'COMMENT',62,W)}${TX(480,300,'',230,Y,'middle','cmt')}</g>`);
 if(k==='link')h=V(SEPL(200,130,240,89.12,150)+P(90.0,IK('shield-lock',215,320,100,G)+TX(285,342,'YOUR FILES STAY YOURS',48,G,'start')));
 if(k==='fs')h=V(`<g id="f2"><circle cx="270" cy="170" r="110" fill="none" stroke="#0d0d0d" stroke-width="34"/><circle cx="270" cy="170" r="110" fill="none" stroke="${Y}" stroke-width="22"/>${LN('M270 115 V225 M215 170 H325',Y,22)}${TX(270,350,'FOLLOW',46,Y)}<g id="pl"><g transform="translate(600,70) scale(9)"><path d="M3 11 L21 3 L14 21 L11 13 Z" fill="${Y}" stroke="#0d0d0d" stroke-width="1.6" stroke-linejoin="round"/></g></g>${TX(705,350,'SEND',46,Y)}</g>`);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const last=k==='fs',out=last?1:cl((b-s)/.12);
 el.querySelectorAll('.pop').forEach(g=>{const q=p(s,+g.dataset.t0,.32),t1=g.dataset.t1?1-p(s,+g.dataset.t1-.2,.2):1;g.setAttribute('opacity',eo(q)*out*t1);let bb=g._c;if(!bb){const r=g.getBBox();bb=g._c=[r.x+r.width/2,r.y+r.height/2]}const sc=.75+.25*back(q),dy=(1-eo(q))*40;g.setAttribute('transform',`translate(${bb[0]*(1-sc)},${bb[1]*(1-sc)+dy}) scale(${sc})`)});
 el.querySelectorAll('.arw').forEach(g=>{const q=eo(p(s,+g.dataset.t0,.4)),x0=+g.dataset.x0;g.setAttribute('opacity',out*(q>0?1:0));g.setAttribute('transform',`translate(${x0*(1-q)},0) scale(${Math.max(q,.001)},1)`)});
 el.querySelectorAll('.cnt').forEach(e=>{e.textContent=e.dataset.pre+Math.round(+e.dataset.to*eo(p(s,+e.dataset.t0,+e.dataset.d))).toLocaleString('en-IN')+e.dataset.suf});
 const ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 el.querySelectorAll('.fly').forEach(g=>{const [t0,d,x0,y0,x1,y1,ar]=g.dataset.a.split(',').map(Number),u=(s-t0)/d,q=ez(u);g.setAttribute('opacity',u<=0||u>=1.12?0:Math.min(1,u*8)*(u>.85?cl((1.12-u)/.27):1)*out);g.setAttribute('transform',`translate(${x0+(x1-x0)*q},${y0+(y1-y0)*q-ar*Math.sin(Math.PI*q)}) scale(${1-.35*cl((u-.7)/.3)})`)});
 el.querySelectorAll('.sb').forEach(g=>{const q=eo(p(s,+g.dataset.t0,.3));g.setAttribute('opacity',q);g.setAttribute('transform',`rotate(${(1-q)*-70} 32 33)`)});
 el.querySelectorAll('.sepr').forEach(g=>{const u=Math.max(0,s-(+g.dataset.t0));g.setAttribute('transform',`rotate(${-120*(1-eo(cl(u/.9)))+u*9} 32 33)`)});
 if(k==='fc1')FCU(s,11.62,.415,SCR,'sample-app / ','SCREENS PASSED');
 if(k==='fc2')FCU(s,21.2,.365,SPT,'septagon / ','TOOLS READY');
 if(k==='pdf')$('s0').setAttribute('opacity',1-p(s,27.4,.15));
 if(k==='tok'){const q=eo(cl((s-65.0)/1.4));const e=$('tk');e.setAttribute('width',Math.max(70,460-400*q));e.setAttribute('fill',q>.6?R:q>.3?Y:G)}
 if(k==='indep'){const q=eo(p(s,77.35,.15));$('ln1').setAttribute('opacity',1-q);$('ln2').setAttribute('opacity',q)}
 if(k==='cta'){const q=eo(p(s,86.95,.2));$('ct1').setAttribute('opacity',1-q);$('ct2').setAttribute('opacity',q*out);$('cmt').textContent='DUET'.slice(0,Math.floor(cl((s-87.35)/.55)*4))+((Math.floor(s*3)%2)?'|':'')}
 if(k==='fs'){$('f2').setAttribute('opacity',eo(p(s,91.88,.25)));const f=Math.max(0,s-93.45);$('pl').setAttribute('transform',`translate(${f*420},${-f*120})`)}
}

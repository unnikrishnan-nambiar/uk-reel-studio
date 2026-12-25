// CCTV / PIN reel v4: the whole reel is being watched. HUD + live tracking + finger-path trace.
const Y='#FFD84D',R='#ff4b72',G='#45dd6c',W='#fff';
const BIG=[[1.5,3.7,'YOUR PIN',Y],[3.8,6.2,'GONE',R],[6.7,8.15,'A JOKE?',Y],[8.3,9.85,'WATCH THIS',Y],[10.0,12.22,'THAT\'S YOUR PIN',R],[12.6,14.51,'LAST WEEK',Y],[38.3,39.6,'CARD PIN',Y],[39.7,41.1,'UPI PIN',Y],[41.4,42.75,'CCTV ABOVE',Y],[42.9,45.27,'SEES IT ALL',R],[45.7,46.83,'EASY',R],
 [47.2,50.01,'BIGGER RISK',R],[61.5,63.7,'BEHIND IT',Y],[63.85,65.88,'WRONG HANDS',R],[66.2,68.2,'+ CHATGPT',Y],[68.28,69.05,'GAME OVER',R],[69.6,71.2,'DO THIS',G],[71.3,73.2,'TALKING?',Y],[73.35,74.45,'COVER LIPS',G],[74.6,76.31,'HIDE HAND',G],
 [76.7,78.4,'GOOD NEWS',G],[78.5,79.85,'SLOW TODAY',Y],[80.0,81.55,'NOT FOR LONG',R],[81.65,83.95,'IN SECONDS',R],[84.5,86.96,'STAY SAFE',G],[87.5,88.89,'BIGGER ISSUE?',R],[89.8,91.25,'BETTER FIX?',G],[91.35,92.5,'COMMENT',Y],[92.6,95.18,'SEND IT',Y]];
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

const OK=(x,y,t0,k=1,col=G)=>P(t0,LN(`M${x-34*k} ${y} l${24*k} ${26*k} l${50*k} ${-58*k}`,col,16*k));
const NO=(x,y,t0,k=1)=>P(t0,LN(`M${x-45*k} ${y-45*k} L${x+45*k} ${y+45*k} M${x+45*k} ${y-45*k} L${x-45*k} ${y+45*k}`,R,20*k));
const FLY=(n,t0,d,x0,y0,x1,y1,arc,col,sz)=>`<g class="fly" data-a="${[t0,d,x0,y0,x1,y1,arc]}" opacity="0">${IK(n,0,0,sz,col)}</g>`;

const sp4=s=>/^c\d/.test(s);
// full-screen layer (1080x1920) for tracking boxes on his real face
const FULL=inner=>`<svg class="a" style="left:0;top:0;overflow:visible" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;
const HUD=(cam='CAM 01')=>FULL(`<g id="hud" opacity=".9">${[['M52 118 V70 H100'],['M980 70 H1028 V118'],['M52 1452 V1500 H100'],['M980 1500 H1028 V1452']].map(([d])=>LN(d,W,5)).join('')}<circle id="hrec" cx="82" cy="152" r="0" fill="${R}"/></g><g><circle id="rd" cx="86" cy="107" r="11" fill="${R}" stroke="#0d0d0d" stroke-width="4"/><text id="tc" x="108" y="117" font-family="IN" font-weight="700" font-size="28" letter-spacing=".06em" fill="#fff" paint-order="stroke" stroke="#0d0d0d" stroke-width="6"></text><text x="1000" y="117" text-anchor="end" font-family="IN" font-weight="700" font-size="28" letter-spacing=".06em" fill="#fff" paint-order="stroke" stroke="#0d0d0d" stroke-width="6">${cam}</text></g>`);
// live tracking bracket: follows TR (face detector run on the cut). kind face | mouth
const TRK=(id,col,lab)=>FULL(`<g id="${id}" opacity="0"><g id="${id}b"></g><text id="${id}l" text-anchor="middle" font-family="IN" font-weight="800" font-size="34" letter-spacing=".04em" fill="#fff" paint-order="stroke" stroke="#0d0d0d" stroke-width="8">${lab}</text></g>`);
function trk(s,id,kind,t0,t1,col){const e=$(id);if(!e)return;const n=Math.max(0,Math.min(TR.length-1,Math.round(BT(s)*30)));const [fx,fy,fw,mx,my]=TR[n];const q=eo(p(s,t0,.4)),o=q*(1-p(s,t1-.2,.2));const k=1+(1-q)*.7;
 const w=(kind==='face'?fw*1.45:fw*.72)*k,h=(kind==='face'?fw*1.5:fw*.44)*k,x=kind==='face'?fx:mx,y=kind==='face'?fy-fw*.16:my;const L=x-w/2,T=y-h/2,r=L+w,b=T+h,c=Math.min(w,h)*.22;
 $(id+'b').innerHTML=LN(`M${L} ${T+c} V${T} H${L+c} M${r-c} ${T} H${r} V${T+c} M${r} ${b-c} V${b} H${r-c} M${L+c} ${b} H${L} V${b-c}`,col,7);
 const l=$(id+'l');l.setAttribute('x',x);l.setAttribute('y',T-20);e.setAttribute('opacity',o)}
const BT=s=>{let b=0;for(const [a,z] of SEGS){if(s<=z+1e-6)return b+Math.max(0,s-a);b+=z-a}return b};
// keypad whose finger path draws itself: 4 -> 7 -> 2 -> 9
const KEYS=['1','2','3','4','5','6','7','8','9','*','0','#'],PINP=['4','7','2','9'];
const KPD=(x,y,c,g,t0)=>P(t0,KEYS.map((k,i)=>{const a=x+(i%3)*(c+g),b=y+Math.floor(i/3)*(c+g);return `<rect class="kk" data-k="${k}" x="${a}" y="${b}" width="${c}" height="${c}" rx="${c*.26}" fill="rgba(10,16,22,.5)" stroke="#0d0d0d" stroke-width="12"/><rect x="${a}" y="${b}" width="${c}" height="${c}" rx="${c*.26}" fill="none" stroke="#fff" stroke-width="5"/>`}).join('')+`<g id="path"></g><g id="fing" opacity="0"><circle r="24" fill="${Y}" stroke="#0d0d0d" stroke-width="8"/></g>`+KEYS.map((k,i)=>TX(x+(i%3)*(c+g)+c/2,y+Math.floor(i/3)*(c+g)+c*.68,k,c*.5,W)).join(''));
const kpos=(x,y,c,g)=>PINP.map(k=>{const i=KEYS.indexOf(k);return [x+(i%3)*(c+g)+c/2,y+Math.floor(i/3)*(c+g)+c/2]});
function pathAt(pts,T,s){let d='M'+pts[0].join(' '),pos=pts[0];for(let i=1;i<pts.length;i++){const q=eo(cl((s-T[i-1]-.12)/(T[i]-T[i-1]-.12)));if(s<T[i-1]+.12)break;pos=[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*q,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*q];d+=` L${pos[0]} ${pos[1]}`;if(q<1)break}return [d,pos]}
// four PIN slots: scramble, then lock red one by one
const SLT=(x,y,w,h,g,t0)=>P(t0,PINP.map((k,i)=>`<rect x="${x+i*(w+g)}" y="${y}" width="${w}" height="${h}" rx="20" fill="rgba(10,16,22,.62)" stroke="#0d0d0d" stroke-width="12"/><rect class="sr" x="${x+i*(w+g)}" y="${y}" width="${w}" height="${h}" rx="20" fill="none" stroke="#fff" stroke-width="5"/><text class="sl" x="${x+i*(w+g)+w/2}" y="${y+h*.73}" text-anchor="middle" font-family="IN" font-weight="800" font-size="${h*.66}" fill="#fff"></text>`).join(''));
function slots(s,scr,lock,step){document.querySelectorAll('.sl').forEach((e,i)=>{const L=lock+i*step,on=s>=L;e.textContent=on?PINP[i]:s>=scr?String((Math.floor(s*22)*7+i*3)%10):'\u2022';e.setAttribute('fill',on?R:'#fff');document.querySelectorAll('.sr')[i].setAttribute('stroke',on?R:'#fff')})}
const GPT=(x,y,z,t0,lab='',t1='')=>P(t0,`<rect x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" rx="${z*.25}" fill="#0b0b0b" stroke="#0d0d0d" stroke-width="14"/><rect x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" rx="${z*.25}" fill="#0b0b0b" stroke="#fff" stroke-width="6"/><g transform="translate(${x-z*.32},${y-z*.32}) scale(${z*.64/24})"><path d="${LG.openai.d}" fill="#fff"/></g>${lab?TX(x,y+z/2+48,lab,38,W):''}`,t1);
const BEAM=(d,t0,id,hz=0)=>P(t0,`<path id="${id}" d="${d}" fill="url(#g${id})"/><defs><linearGradient id="g${id}" x1="${hz?1:0}" y1="0" x2="0" y2="${hz?0:1}"><stop offset="0" stop-color="#FFD84D" stop-opacity=".6"/><stop offset="1" stop-color="#FFD84D" stop-opacity="${hz?.12:0}"/></linearGradient></defs>`);
const CR=t=>`<div class="a" style="right:36px;top:172px;font:700 25px IN;color:#fff;background:rgba(10,10,12,.72);border-radius:99px;padding:8px 20px">Clip: ${t}</div>`;
// split screen: one clear label at a time on the clip
const LB=(t0,t1,t,col=W,sz=74,y=862)=>FULL(P(t0,TX(540,y,t,sz,col),t1));
const SEAM=`<div class="a" style="left:0;top:896px;width:1080px;height:8px;background:#0d0d0d"></div>`;
const LIP=(x,y,k,t0,lab,col,t1='')=>P(t0,`<g transform="translate(${x},${y}) scale(${k})">${LN('M-100 0 C-62 -44 -26 -54 0 -32 C26 -54 62 -44 100 0 C52 58 -52 58 -100 0 Z M-100 0 C-40 12 40 12 100 0',W,13)}</g>`+(lab?TX(x,y+118*k+22,lab,38,col):''),t1);
function ui(s,c){big(s);const k=c[4],sp=sp4(k);if(sp){$('bot').innerHTML='';$('bot').dataset.k=''}$('fade').style.opacity=sp?.25:1;const el=$('ui'),a=c[0],b=c[1];let h='';
 {const sb=$('sub');sb.style.fontSize='42px';sb.style.top=sp?'940px':'1392px';sb.style.left='50px';sb.style.right='50px'}
 if(k==='h1')h=HUD()+V(P(0,TX(480,62,"Don't type your PIN",88,W))+P(0,TX(480,172,'near CCTV.',118,Y))+P(0,TX(480,252,"You'll lose it to 6.3",56,W))+GPT(215,350,104,3.75)+SLT(320,300,104,104,16,0));
 if(k==='trace')h=HUD()+V(KPD(60,8,94,12,6.65)+IT('device-cctv',690,95,170,8.25,'',W)+BEAM('M610 130 L388 20 L388 410 Z',8.35,'bm',1)+P(9.0,TX(690,232,'YOUR FINGER PATH',36,Y),10.3)+P(10.35,TX(690,232,'= YOUR PIN',50,W))+SLT(480,268,94,112,14,8.25));
 if(k==='model')h=HUD()+V(GPT(230,190,210,12.5)+CNT(630,235,230,Y,12.55,.8,63,'','')+P(12.9,TX(630,330,'NEW MODEL',54,W)));
 if(k==='c1')h=SEAM+CR('@digitalsamaritan')+LB(15.1,17.5,'HE WRITES ON PAPER')+LB(17.65,'','SENDS ONLY A VIDEO',Y);
 if(k==='c2')h=SEAM+CR('@practicalyai')+LB(19.1,20.3,'PAPER? HIDDEN',R,74,572)+LB(20.45,21.9,'PEN TIP? HIDDEN',R,74,572)+LB(22.05,'','ONLY THE HAND',Y,74,572);
 if(k==='c3')h=SEAM+CR('@practicalyai')+LB(24.0,25.7,'WHAT DID I WRITE?',W,74,572)+LB(25.85,'','IT READ IT EXACTLY',G,74,572);
 if(k==='c4')h=SEAM+CR('@matt.socials')+LB(28.3,30.2,'NOW HE TYPES')+LB(30.35,31.25,'SCREEN? HIDDEN',R)+LB(31.35,'','ONLY THE HAND',Y);
 if(k==='c5')h=SEAM+CR('@matt.socials')+FULL(CNT(540,372,150,Y,33.0,1.3,409,'','ms')+P(33.2,TX(540,440,'THAT IS ALL IT TOOK',40,W)))+LB(33.3,'','WORD FOR WORD',G);
 if(k==='c6')h=SEAM+CR('@practicalyai')+LB(35.8,'','EVEN A PASSWORD',R);
 if(k==='c7')h=SEAM+CR('@chatgpttricks')+FULL(P(52.9,IK('volume-off',150,240,120,R)+TX(230,262,'NO VOICE. ONLY LIPS.',54,W,'start')))+LB(57.1,60.3,'IT READ HIS LIPS',G,62,874)+LB(60.4,'','SHOCKED',R,66,876);
 if(k==='shop')h=HUD('CAM 02 · SHOP')+V(IT('credit-card',250,165,280,38.2,'CARD',W)+IT('device-mobile',700,165,270,39.6,'UPI',Y,W)+P(38.7,TX(250,172,'',1,W))+P(40.2,TX(700,178,'\u2022\u2022\u2022\u2022',56,Y)));
 if(k==='cam')h=HUD('CAM 02 · SHOP')+V(BEAM('M480 150 L250 900 L710 900 Z',41.5,'bm')+P(41.2,`<g id="cm" style="transform-box:fill-box;transform-origin:50% 0%">${IK('device-cctv',480,130,270,W)}</g>`)+P(41.3,TX(770,140,'ABOVE',44,Y,'middle')+TX(770,190,'YOU',44,Y,'middle')))+TRK('tk',Y,'WATCHING');
 if(k==='easy')h=HUD('CAM 02 · SHOP')+V(IT('video',130,150,170,45.62,'1 VIDEO',W)+AR(245,345,150,45.75)+GPT(455,150,160,45.85,'')+AR(560,660,150,46.0)+P(46.1,IK('password-user',800,150,180,R)+TX(800,290,'YOUR PIN',38,W)));
 if(k==='risk')h=HUD()+V(IT('microphone',250,160,220,48.4,'WHAT YOU SAY',W,W)+AR(400,560,160,48.9)+GPT(720,160,190,49.1,'KNOWS IT')+P(47.1,IK('alert-triangle',480,170,270,R),48.35));
 if(k==='lip')h=HUD()+V(P(50.3,TX(480,235,'0',290,R))+P(50.45,TX(480,325,'SOUND NEEDED',58,W)))+TRK('tk',R,'READING LIPS');
 if(k==='spy')h=HUD()+V(IT('device-cctv',220,155,220,61.45,'THE CCTV',W)+AR(360,560,155,63.2)+IT('spy',730,155,230,63.8,'SOMEONE BAD',R,W));
 if(k==='over')h=HUD()+V(P(66.1,IK('spy',240,160,210,R)+TX(480,195,'+',110,W),68.25)+GPT(720,160,200,66.3,'',68.25)+P(68.28,IK('skull',480,190,320,R)));
 if(k==='fix1')h=HUD()+V(P(69.45,TX(230,270,'2',300,G))+P(69.6,TX(600,170,'SMALL',96,W)+TX(600,275,'HABITS',96,W)));
 if(k==='fix2')h=HUD()+V(LIP(240,130,1.15,73.32,'',W)+P(73.75,`<g id="hs">${IK('hand-stop',240,150,250,G)}</g>`+TX(240,330,'1. LIPS',50,G))+P(74.55,IK('dialpad',720,130,190,W))+P(74.95,IK('hand-stop',720,150,250,G)+TX(720,330,'2. PIN',50,G)));
 if(k==='slow')h=HUD()+V(P(77.0,`<circle cx="190" cy="180" r="120" fill="none" stroke="#0d0d0d" stroke-width="38"/><circle cx="190" cy="180" r="120" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="24"/><circle id="rg" cx="190" cy="180" r="120" fill="none" stroke="${Y}" stroke-width="24" stroke-dasharray="754" transform="rotate(-90 190 180)" stroke-linecap="round"/>`+IK('clock',190,180,120,W))+CNT(640,200,136,Y,77.0,1.7,409,'','ms')+P(77.3,TX(640,275,'TO READ ONE SENTENCE',36,W)));
 if(k==='fast')h=HUD()+V(P(79.95,TX(250,190,'6m 49s',104,W)+`<g id="stk"></g>`)+AR(480,600,155,81.3,R)+P(81.6,IK('bolt',770,130,220,R)+TX(770,300,'SECONDS',64,W)));
 if(k==='safe')h=HUD()+V(P(84.35,IK('shield-check',480,165,300,G))+P(85.2,TX(480,375,'START TODAY',58,W)));
 if(k==='ask')h=HUD()+V(IT('alert-triangle',240,150,210,87.45,'BIGGER ISSUE?',R,W)+IT('bulb',720,150,210,89.75,'BETTER FIX?',G,G)+P(91.3,TX(480,390,'TELL ME BELOW',60,Y)));
 if(k==='fs')h=HUD()+V(P(92.55,`<g id="pl"><g transform="translate(355,30) scale(10.5)"><path d="M3 11 L21 3 L14 21 L11 13 Z" fill="${Y}" stroke="#0d0d0d" stroke-width="1.6" stroke-linejoin="round"/></g></g>`)+P(93.9,TX(480,345,'TO THAT ONE FRIEND',56,W)));
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const last=k==='fs',out=last?1:cl((b-s)/.12);
 el.querySelectorAll('.pop').forEach(g=>{const q=p(s,+g.dataset.t0,.32),t1=g.dataset.t1?1-p(s,+g.dataset.t1-.2,.2):1;g.setAttribute('opacity',eo(q)*out*t1);let bb=g._c;if(!bb){const r=g.getBBox();bb=g._c=[r.x+r.width/2,r.y+r.height/2]}const sc=.75+.25*back(q),dy=(1-eo(q))*40;g.setAttribute('transform',`translate(${bb[0]*(1-sc)},${bb[1]*(1-sc)+dy}) scale(${sc})`)});
 el.querySelectorAll('.arw').forEach(g=>{const q=eo(p(s,+g.dataset.t0,.4)),x0=+g.dataset.x0;g.setAttribute('opacity',out*(q>0?1:0));g.setAttribute('transform',`translate(${x0*(1-q)},0) scale(${Math.max(q,.001)},1)`)});
 el.querySelectorAll('.cnt').forEach(e=>{e.textContent=e.dataset.pre+Math.round(+e.dataset.to*eo(p(s,+e.dataset.t0,+e.dataset.d))).toLocaleString('en-IN')+e.dataset.suf});
 const ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 el.querySelectorAll('.fly').forEach(g=>{const [t0,d,x0,y0,x1,y1,ar]=g.dataset.a.split(',').map(Number),u=(s-t0)/d,q=ez(u);g.setAttribute('opacity',u<=0||u>=1.12?0:Math.min(1,u*8)*(u>.85?cl((1.12-u)/.27):1)*out);g.setAttribute('transform',`translate(${x0+(x1-x0)*q},${y0+(y1-y0)*q-ar*Math.sin(Math.PI*q)}) scale(${1-.35*cl((u-.7)/.3)})`)});

 {const t=$('tc');if(t){const v=BT(s),f=Math.floor(v*30)%30;t.textContent='REC  00:'+String(Math.floor(v/60)).padStart(2,'0')+':'+String(Math.floor(v)%60).padStart(2,'0')+':'+String(f).padStart(2,'0');$('rd').setAttribute('opacity',Math.floor(v*2)%2?.2:1)}}
 el.querySelectorAll('.cnt').forEach(e=>{const v=+e.dataset.to*eo(p(s,+e.dataset.t0,+e.dataset.d));if(e.dataset.suf==='ms'){const t=Math.round(v);e.textContent=Math.floor(t/60)+'m '+String(t%60).padStart(2,'0')+'s'}else if(+e.dataset.to===63)e.textContent=(v/10).toFixed(1)});
 if(k==='h1')slots(s,3.75,4.4,.32);
 if(k==='trace'){slots(s,8.3,9.2,.3);const pts=kpos(60,8,94,12),T=[6.85,7.25,7.7,8.15];const [d,pos]=pathAt(pts,T,s);$('path').innerHTML=s>7?LN(d,s>10.3?R:Y,14):'';const f=$('fing');f.setAttribute('opacity',cl((s-6.8)/.1));f.setAttribute('transform',`translate(${pos[0]},${pos[1]}) scale(${T.some(t=>s>=t-.02&&s<t+.14)?.75:1})`);
  document.querySelectorAll('.kk').forEach(e=>{const i=PINP.indexOf(e.dataset.k);e.setAttribute('fill',i>=0&&s>=T[i]-.03?(s>10.3?'rgba(255,75,114,.75)':'rgba(255,216,77,.6)'):'rgba(10,16,22,.5)')})}
 if(k==='cam'){const g=$('cm');g.style.transform=`rotate(${Math.sin((s-41.2)*1.5)*7}deg)`;trk(s,'tk','face',42.6,45.27,Y)}
 if(k==='lip')trk(s,'tk','mouth',50.6,52.7,R);
 if(k==='slow')$('rg').setAttribute('stroke-dashoffset',754*(1-eo(p(s,77,1.7))));
 if(k==='fast')$('stk').innerHTML=s>81.3?LN(`M70 155 H${70+360*eo(p(s,81.3,.3))}`,R,12):'';
 if(k==='fs'){const f=Math.max(0,s-94.4);$('pl').setAttribute('transform',`translate(${f*700},${-f*220})`)}
}

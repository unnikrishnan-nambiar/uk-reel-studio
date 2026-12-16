// CCTV privacy reel - WiFi template: full face, outline icons above the head, yellow chest words, English subs, proof-clip cards.
const BIG=[[6.8,8.2,'JOKE?'],[8.3,9.9,'BY THE END…'],[10.0,12.22,'YOUR PIN'],[22.1,23.53,'ONLY THE HAND'],[26.4,27.72,'EXACTLY'],[36.0,37.8,'EVEN PASSWORDS'],
 [39.2,41.1,'UPI PIN'],[41.6,43.0,'CCTV'],[54.1,55.6,'ONLY LIPS'],[60.4,61.19,'SHOCKED'],
 [63.8,65.88,'WRONG HANDS'],[68.28,69.05,'GAME OVER'],[73.3,74.5,'COVER LIPS'],[75.3,76.31,'HIDE IT'],[80.5,83.2,'FASTER'],
 [85.4,86.96,'STAY SAFE'],[91.6,92.55,'COMMENT'],[93.0,95.18,'SEND IT']];
const REDW=['GAME OVER','WRONG HANDS','BIGGER RISK'];
function big(s){const bt=$('bot');const g=inSplit(s)?null:BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?92:118,900);bt.style.top='1180px';
 if(REDW.includes(g[2]))[...bt.children].forEach(sp=>sp.style.backgroundImage='linear-gradient(#ff5a4e,#ff5a4e)');animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0)=>{const an=sz>=60;return `<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;line-height:1.02;font:${an?`400 ${Math.round(sz*1.25)}px AN`:`800 ${sz}px IN`};color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:${an?'.01em':'.13em'};filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0">${t}</div>`};
const RL=(x,y,sz)=>`<g transform="translate(${x},${y})"><circle r="${sz*.62}" fill="rgba(13,13,13,.55)" stroke="#0d0d0d" stroke-width="6"/><rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="${sz*.24}" fill="#000" stroke="#fff" stroke-width="5"/><g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/24})"><path d="${LG.openai.d}" fill="#fff"/></g></g>`;
const IL=(name,x,y,sz,t0,label,col='#fff',id='',lcol='#FFD84D')=>`<g class="pop" data-t0="${t0}" opacity="0">${I(name,x,y,sz,col,id,'rgba(13,13,13,.55)')}${label?TX(x,y+sz*0.8,label,38,lcol,'middle'):''}</g>`;
const XM=(x,y,t0,sz=110)=>`<g class="pop" data-t0="${t0}" opacity="0">${I('x',x,y,sz,'#ff5a4e','','rgba(13,13,13,.7)')}</g>`;
const OK=(x,y,t0,sz=110)=>`<g class="pop" data-t0="${t0}" opacity="0">${I('check',x,y,sz,'#7ee08a','','rgba(13,13,13,.7)')}</g>`;
const POP=(t0,inner)=>`<g class="pop" data-t0="${t0}" opacity="0">${inner}</g>`;
const SVI=(inner,sty,id)=>SV(inner,sty).replace('<svg ',`<svg id="${id}" `);
// lips (custom outline, mouth opens/closes silently)
const LIPS=(x,y,t0)=>POP(t0,`<g transform="translate(${x},${y})"><circle r="150" fill="rgba(13,13,13,.55)" stroke="#0d0d0d" stroke-width="6"/>
 <path id="lu" d="M-95 0 C-60 -38 -25 -48 0 -30 C25 -48 60 -38 95 0" fill="none" stroke="#0d0d0d" stroke-width="22" stroke-linecap="round"/>
 <path id="lu2" d="M-95 0 C-60 -38 -25 -48 0 -30 C25 -48 60 -38 95 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
 <path id="ll" d="M-95 0 C-50 40 50 40 95 0" fill="none" stroke="#0d0d0d" stroke-width="22" stroke-linecap="round"/>
 <path id="ll2" d="M-95 0 C-50 40 50 40 95 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`);
// proof clips: persistent preloaded frame stacks (credit kept on the card)
// split screen: reference footage in the top half (process while he tells the story, then the result), his face in the bottom half
const CLIPS={dsw:[126,'@digitalsamaritan',860,860,50],saw:[45,'@practicalyai',860,860,50],write:[71,'@practicalyai',486,864,48],type2:[80,'@matt.socials',466,864,48],
 guess2:[90,'@matt.socials',968,864,48],pw:[72,'@practicalyai',1000,861,50],lips:[258,'@chatgpttricks',1000,555,240]};
// [src start, src end, clip, clip t0, speed, mode]
const SEQ=[[14.92,23.53,'dsw',14.92,1,'lin',19.0],[19.0,23.53,'saw',19.0,1,'pp'],[23.81,27.72,'write',22.31,1,'lin'],[28.09,32.95,'type2',28.09,.55,'lin'],
 [32.95,35.31,'guess2',32.95,1,'lin'],[35.68,37.8,'pw',35.68,1,'lin'],[52.7,61.19,'lips',52.7,1,'lin']];
const SPL=[[14.92,23.53],[23.81,27.72],[28.09,32.95],[32.95,35.31],[35.68,37.8],[52.7,61.19]];const inSplit=s=>SPL.some(([a,b])=>s>=a-1e-3&&s<b);
(function(){const mk=()=>{if(document.getElementById('clipbox'))return;const d=document.createElement('div');d.id='clipbox';
 d.style.cssText='position:absolute;inset:0;opacity:0;pointer-events:none;z-index:5';
 let h=`<div style="position:absolute;left:0;top:0;width:1080px;height:960px;${FSBG};border-bottom:6px solid #0d0d0d"></div>`;
 h+='<div id="ccard" style="position:absolute;border-radius:36px;overflow:hidden;background:#000;box-shadow:0 0 0 6px #0d0d0d,0 0 0 9px rgba(255,255,255,.85),0 24px 60px rgba(0,0,0,.6)">';
 for(const k in CLIPS){for(let i=1;i<=CLIPS[k][0];i++)h+=`<img class="cf" data-c="${k}" data-i="${i}" src="clips/${k}/${String(i).padStart(4,'0')}.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;visibility:hidden">`}
 h+='</div><div id="ccred" style="position:absolute;right:34px;top:906px;text-align:right"><span id="ccredt" style="display:inline-block;font:700 24px IN;letter-spacing:.06em;color:#fff;background:rgba(13,13,13,.8);border-radius:999px;padding:8px 22px"></span></div>';
 d.innerHTML=h;document.body.appendChild(d)};if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk)})();
let _cf=null,_cn=null;
function splitClip(s){const box=$('clipbox');if(!box)return;if(!inSplit(s)){box.style.opacity=0;return}
 const q=SEQ.find(x=>s>=x[0]-1e-3&&s<(x[6]||x[1]));if(!q){box.style.opacity=0;return}
 const [a,b,name,t0,sp,mode]=q;const n=CLIPS[name][0];let f=Math.floor((s-t0)*30*sp);
 if(mode==='pp'){const m=2*(n-1);f=f%m;if(f>=n)f=m-f}const i=Math.max(1,Math.min(n,1+f));
 const key=name+i;if(_cf!==key){box.querySelectorAll('.cf').forEach(e=>{e.style.visibility=(e.dataset.c===name&&+e.dataset.i===i)?'visible':'hidden'});_cf=key}
 if(_cn!==name){_cn=name;const [,cr,w,h,tp]=CLIPS[name];const cc=$('ccard');cc.style.left=(1080-w)/2+'px';cc.style.width=w+'px';cc.style.height=h+'px';cc.style.top=tp+'px';$('ccredt').textContent='Clip: '+cr}
 box.style.opacity=1;$('ccard').style.transform=`scale(${.95+.05*eo(p(s,a,.3))})`}
// power numbers: big counting figure (real numbers only)
const NUM=(t0,dur,top,sz,to,fmt,col,id,suf='')=>`<div class="a num" id="${id}" data-t="${t0}" data-t0="${t0}" data-d="${dur}" data-to="${to}" data-f="${fmt}" data-suf="${suf}" style="left:0;right:0;top:${top}px;text-align:center;font:400 ${Math.round(sz*1.2)}px/1 AN;color:${col};-webkit-text-stroke:${Math.round(sz/7)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.01em;filter:drop-shadow(0 10px 20px rgba(0,0,0,.55));opacity:0">0</div>`;
function fmtN(v,f){if(f==='d1')return v.toFixed(1);if(f==='ms'){const t=Math.round(v);return Math.floor(t/60)+'m '+String(t%60).padStart(2,'0')+'s'}return String(Math.round(v))}
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 {const sb=$('sub');if(sb){sb.style.top='1318px';sb.style.fontSize='40px';}}
 splitClip(s);
 {const sb=$('sub');if(sb&&inSplit(s))sb.style.top='990px'}
 if(k==='joke'){const KX=20,KY=12,KS=62,KG=10,keys=['1','2','3','4','5','6','7','8','9','*','0','#'];let g='';
  const kw=3*KS+2*KG,kh=4*KS+3*KG;
  g+=`<polygon id="beam" points="300,110 ${KX+kw+4},${KY} ${KX+kw+4},${KY+kh}" fill="rgba(255,216,77,.14)" stroke="rgba(255,216,77,.55)" stroke-width="3"/>`;
  keys.forEach((t,i)=>{const x=KX+(i%3)*(KS+KG),y=KY+Math.floor(i/3)*(KS+KG);g+=`<g><rect id="k${t==='*'?'s':t==='#'?'h':t}" x="${x}" y="${y}" width="${KS}" height="${KS}" rx="16" fill="rgba(13,13,13,.62)" stroke="#0d0d0d" stroke-width="5"/><rect x="${x+3}" y="${y+3}" width="${KS-6}" height="${KS-6}" rx="13" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>${TX(x+KS/2,y+KS/2+12,t,34,'#fff')}</g>`});
  g+=`<rect id="scan" x="${KX-10}" y="${KY}" width="${kw+20}" height="8" rx="4" fill="#ff4b4b" opacity="0"/>`;
  g+=TX(KX+kw/2,KY+kh+46,'YOU TYPE',30,'#FFD84D');
  // CCTV -> wire -> GPT
  g+=I('device-cctv',360,110,124,'#fff','cam','rgba(13,13,13,.55)')+`<circle id="rec" cx="428" cy="44" r="11" fill="#ff4b4b" stroke="#0d0d0d" stroke-width="4"/>`+TX(360,222,'CCTV SEES',30,'#FFD84D');
  g+=`<line x1="440" y1="110" x2="562" y2="110" stroke="#0d0d0d" stroke-width="14" stroke-linecap="round"/><line id="wire" x1="440" y1="110" x2="562" y2="110" stroke="#FFD84D" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 12"/>`;
  g+=`<g id="gpt" style="transform-box:fill-box;transform-origin:center">${RL(640,110,104)}</g>`+TX(640,222,'GPT DECODES',30,'#FFD84D');
  // decoded PIN readout, centred under CCTV + GPT
  for(let i=0;i<4;i++){const x=362+i*72;g+=`<g><rect x="${x}" y="262" width="62" height="78" rx="14" fill="rgba(13,13,13,.72)" stroke="#0d0d0d" stroke-width="5"/><rect x="${x+3}" y="265" width="56" height="72" rx="11" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/>${TX(x+31,317,'',46,'#fff','middle','sl'+i)}</g>`}
  g+=TX(500,392,'',32,'#ff5a4e','middle','dec');
  h=SVI(POP(6.65,`<g transform="translate(480,-6) scale(1.1) translate(-362,0)">${g}</g>`),'top:90px','tz');}
 if(k==='model')h=NUM(12.55,0.9,150,190,6.3,'d1','#FFD84D','n63')+W('NEW MODEL · LAST WEEK','#fff',370,44,'',12.9);
 if(k==='wrote')h=SV(IL('writing',300,210,210,15.1,'WRITES ON PAPER')+POP(17.0,I('arrow-right',480,210,100,'#fff'))+IL('video',660,210,210,17.7,'SENDS A VIDEO'),'top:90px');
 if(k==='hidden')h=SV(IL('file',230,210,190,19.05,'PAPER')+XM(320,120,19.9,96)+IL('pencil',480,210,190,20.45,'PEN TIP')+XM(570,120,21.5,96)+IL('hand-stop',730,210,190,22.05,'ONLY HAND','#FFD84D')+OK(820,120,22.4,96),'top:90px');
 if(k==='keys')h=SV(IL('keyboard',330,210,230,28.15,'SAME TEST')+IL('device-mobile',630,210,200,30.3,'SCREEN HIDDEN')+XM(730,110,30.85,96),'top:90px')+W('ONLY THE HAND MOVES','#fff',520,44,'',31.4);
 if(k==='shop')h=SV(IL('credit-card',330,210,220,38.3,'CARD PIN')+IL('dialpad',630,210,220,39.7,'UPI PIN','#FFD84D'),'top:90px');
 if(k==='cam')h=SV(`<g class="pop" data-t0="41.2" opacity="0"><path id="beam" d="M480 230 L300 470 L660 470 Z" fill="rgba(255,216,77,.18)" stroke="rgba(255,216,77,.55)" stroke-width="3"/>${I('device-cctv',480,170,240,'#fff','cam','rgba(13,13,13,.55)')}</g>`+
   `<g class="pop" data-t0="41.4" opacity="0"><circle id="rec" cx="640" cy="80" r="16" fill="#ff4b4b" stroke="#0d0d0d" stroke-width="5"/>${TX(668,94,'REC',36,'#fff','start')}</g>`,'top:90px')+W('IT SEES THE SAME THING','#fff',560,44,'',43.0);
 if(k==='risk')h=W('BIGGER RISK','#ff5a4e',230,96,'br',47.2)+NUM(50.25,0.01,170,200,0,'i','#ff5a4e','n0')+W('SOUND NEEDED','#fff',400,50,'',50.4);
 if(k==='lips')h=SVI(LIPS(480,210,52.8)+POP(53.3,`${I('volume-off',680,90,100,'#ff5a4e','','rgba(13,13,13,.7)')}`),'top:90px','lp');
 if(k==='imagine')h=SV(IL('device-cctv',300,210,210,61.5,'CCTV')+IL('spy',580,210,210,63.85,'WRONG HANDS','#ff5a4e','','#ff5a4e')+POP(66.3,`${TX(730,240,'+',90,'#fff')}`)+POP(66.6,RL(840,210,150)),'top:90px');
 if(k==='fix')h=NUM(69.45,0.5,130,120,2,'i','#FFD84D','n2',' HABITS')+SV(IL('hand-stop',250,250,200,71.3,'COVER YOUR LIPS')+IL('keyboard',710,250,200,74.6,'HIDE YOUR HAND','#FFD84D'),'top:190px');
 if(k==='good')h=W('GOOD NEWS','#7ee08a',150,64,'gn',76.6)+`<div id='g1' class='a' style='inset:0'>`+NUM(77.75,1.8,250,150,409,'ms','#fff','n649')+W('TO DECODE 1 TYPED SENTENCE','#FFD84D',420,40,'',78.0)+`</div>`+SVI(IL('bolt',480,270,230,80.0,'FASTER SOON','#FFD84D'),'top:190px','g2');
 if(k==='safe')h=SV(IL('shield-check',480,210,250,84.4,'BUILD THE HABIT NOW','#7ee08a'),'top:90px');
 if(k==='cta')h=SVI(IL('alert-triangle' in TI?'alert-triangle':'message-2',250,210,200,87.5,'BIGGER PROBLEMS?','#ff5a4e')+IL('bulb' in TI?'bulb':'shield-check',710,210,200,89.8,'BETTER FIXES?','#FFD84D'),'top:90px','c1')+
   W('COMMENT BELOW','#fff',520,46,'cm',91.3)+SVI(IL('send',480,210,240,92.6,'SEND TO THAT FRIEND','#FFD84D'),'top:90px','c2');
 if(inSplit(s))h='';
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25);
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.45));e.style.opacity=q*out;e.style.transform=`translateY(${(1-q)*24}px)`});
 el.querySelectorAll('.pop').forEach(g=>{const t0=+g.dataset.t0;const q=eo(p(s,t0,.35));g.setAttribute('opacity',q*out);g.setAttribute('transform',`translate(0,${(1-q)*20})`)});
 {const hk=$('hook');if(hk)hk.style.opacity=k==='h1'?1-eo(p(s,5.9,.3)):'';}


 el.querySelectorAll('.num').forEach(e=>{const q=eo(p(s,+e.dataset.t0,+e.dataset.d||.01));e.textContent=fmtN(+e.dataset.to*q,e.dataset.f)+e.dataset.suf;const sc=eo(p(s,+e.dataset.t0,.35));e.style.transform=`scale(${.7+.3*back(sc)})`});
 if(k==='good'){const g1=$('g1'),g2=$('g2');if(g1)g1.style.opacity=1-eo(p(s,79.75,.3));if(g2)g2.style.opacity=eo(p(s,79.9,.3))}
 if(k==='risk'){const e=$('n0');if(e)e.style.opacity=Math.min(+e.style.opacity,1)}
 if(k==='joke'){const PIN=['4','7','2','9'],PT=[6.95,7.3,7.65,8.0];
  PIN.forEach((d,i)=>{const kk=$('k'+d);if(kk){const q=s>=PT[i]&&s<PT[i]+.28;kk.setAttribute('fill',q?'#FFD84D':'rgba(13,13,13,.62)')}
   const sl=$('sl'+i);if(sl){const lock=8.85+i*.3;let t='–',c='rgba(255,255,255,.6)';
    if(s>=lock){t=d;c='#ff5a4e'}else if(s>=8.3){t=String((Math.floor(s*24)*7+i*3)%10);c='#fff'}
    sl.textContent=t;sl.setAttribute('fill',c)}});
  const sc=$('scan');if(sc){const on=s>=8.3&&s<9.95;sc.setAttribute('opacity',on?.85:0);if(on)sc.setAttribute('y',12+((s-8.3)*1.6%1)*286)}
  const bm=$('beam');if(bm)bm.setAttribute('fill',s>=8.3?'rgba(255,75,75,.16)':'rgba(255,216,77,.14)');
  const cm=$('cam');if(cm)cm.style.transform=`scaleX(-1) rotate(${Math.sin(s*1.4)*5}deg)`;const r=$('rec');if(r)r.setAttribute('opacity',(Math.floor(s*2)%2)?.25:1);
  const w=$('wire');if(w){w.setAttribute('stroke-dashoffset',String(-s*60));w.setAttribute('stroke',s>=8.3?'#ff5a4e':'#FFD84D')}
  const gp=$('gpt');if(gp)gp.style.transform=`scale(${s>=8.3&&s<10?1+.07*Math.abs(Math.sin(s*6)):1})`;
  const dc=$('dec');if(dc)dc.textContent=s>=10.05?'PIN DECODED':s>=8.3?'DECODING'+'.'.repeat(1+Math.floor(s*3)%3):'';}
 if(k==='risk'){const e=$('br');if(e)e.style.opacity=Math.min(+e.style.opacity,1-eo(p(s,50.0,.3)))}
 if(k==='cam'){const cm=$('cam');if(cm)cm.style.transform=`rotate(${Math.sin(s*1.3)*9}deg)`;const r=$('rec');if(r)r.setAttribute('opacity',(Math.floor(s*2)%2)?.25:1)}
 if(k==='lips'){const o=Math.abs(Math.sin(s*6.5))*Math.abs(Math.sin(s*2.1+1));const lo=`M-95 0 C-50 ${40+70*o} 50 ${40+70*o} 95 0`,up=`M-95 0 C-60 ${-38-18*o} -25 ${-48-18*o} 0 ${-30-18*o} C25 ${-48-18*o} 60 ${-38-18*o} 95 0`;
   ['ll','ll2'].forEach(i=>{const e=$(i);if(e)e.setAttribute('d',lo)});['lu','lu2'].forEach(i=>{const e=$(i);if(e)e.setAttribute('d',up)});
   const l=$('lp');if(l)l.style.opacity=1-eo(p(s,55.4,.3));}
 if(k==='cta'){const c1=$('c1'),c2=$('c2'),cm=$('cm');const f=1-eo(p(s,92.3,.3));if(c1)c1.style.opacity=f;if(cm)cm.style.opacity=Math.min(+cm.style.opacity,f);if(c2)c2.style.opacity=eo(p(s,92.5,.3))}
}

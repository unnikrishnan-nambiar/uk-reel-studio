// Nora reel v6: WiFi labels + big chest words + cartoon presenter + voice orb + Nora cards + italic prompt.
const BIG=[[1.7,3.6,'ENGLISH ✓'],[5.3,6.27,'ONE PROBLEM'],[9.6,10.6,'PERFECT ENGLISH'],[11.1,12.25,'NO ACTIONS'],[12.7,13.98,'NO EYE CONTACT'],[15.9,17.05,'VOICE ONLY'],[28.5,29.3,'AI SOLUTION'],[33.4,34.12,'NORA'],[39.4,40.85,'LIKE A REAL PERSON'],[45.6,46.9,'SIMPLE UI'],[47.8,49.2,'START A CALL'],[63.9,65.5,'NORA SEES YOU'],[74.1,75.45,'SHE CORRECTS YOU'],[75.6,77.0,'BEST PART']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0,st='')=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.04em;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0;${st}">${t}</div>`;
const G=(t0,inner,id='')=>`<g data-t="${t0}" opacity="0" ${id?`id="${id}"`:''}>${inner}</g>`;
const VID=(nm,st,r=36,id='')=>`<div class="a" ${id?`id="${id}"`:''} data-n="${nm}" data-t="${'T0'}" style="${st};border-radius:${r}px;overflow:hidden;box-shadow:0 0 0 6px #0d0d0d,0 22px 50px rgba(0,0,0,.55);background:#333;opacity:0"><img style="display:block;width:100%" src="snip/${nm}/001.jpg"></div>`;
// full-screen Nora clip: blurred fill + sharp frame full width
const NFS=(nm,top,bg='')=>`<div class="a" style="left:0;top:-130px;width:1080px;height:1920px;overflow:hidden;background:${bg||'linear-gradient(#706d78 0,#6b6874 '+(top+300)+'px,#22252f '+(top+980)+'px,#15171e 100%)'}"><img data-fs="${nm}" style="position:absolute;left:${bg?90:0}px;top:${top}px;width:${bg?900:1080}px;${bg?'':'-webkit-mask-image:linear-gradient(#000 80%,transparent 100%)'}" src="snip/${nm}/001.jpg"></div>`;
const NF={b2:226,b1:136,app:121};
// cartoon presenter: board + person + 3 audience heads. mode bad (stiff, eyes down) / good (gesturing, eye contact)
function PRES(mode){const ink='#0d0d0d',skin='#f2c9a0',shirt=mode==='bad'?'#7a8ca8':'#2f6fe0';
 return `<svg class="a" id="pres" data-t="T0" style="left:150px;top:110px;opacity:0" width="780" height="460" viewBox="0 0 780 460">
 <rect x="20" y="20" width="330" height="220" rx="18" fill="#fff" stroke="${ink}" stroke-width="8"/>
 <rect x="70" y="150" width="50" height="60" fill="#5ac8ff" stroke="${ink}" stroke-width="5"/><rect x="140" y="110" width="50" height="100" fill="#FFD84D" stroke="${ink}" stroke-width="5"/><rect x="210" y="70" width="50" height="140" fill="#4be08a" stroke="${ink}" stroke-width="5"/>
 <line x1="185" y1="240" x2="185" y2="300" stroke="${ink}" stroke-width="8"/>
 <g id="body" transform="translate(470,0)">
  <path d="M-60 330 Q-60 210 0 210 Q60 210 60 330 Z" fill="${shirt}" stroke="${ink}" stroke-width="8"/>
  <g id="armL"><path d="M-48 230 L-${mode==='bad'?58:110} ${mode==='bad'?320:150}" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M-48 230 L-${mode==='bad'?58:110} ${mode==='bad'?320:150}" stroke="${shirt}" stroke-width="12" stroke-linecap="round"/></g>
  <g id="armR"><path d="M48 230 L${mode==='bad'?58:120} ${mode==='bad'?320:170}" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M48 230 L${mode==='bad'?58:120} ${mode==='bad'?320:170}" stroke="${shirt}" stroke-width="12" stroke-linecap="round"/></g>
  <circle cx="0" cy="150" r="58" fill="${skin}" stroke="${ink}" stroke-width="8"/>
  <path d="M-58 140 Q-50 80 0 86 Q50 80 58 140 Q40 110 0 112 Q-40 110 -58 140Z" fill="${ink}"/>
  ${mode==='bad'?`<circle cx="-20" cy="168" r="7" fill="${ink}"/><circle cx="20" cy="168" r="7" fill="${ink}"/><path d="M-18 192 Q0 184 18 192" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/><path id="sweat" d="M62 120 Q72 140 62 150 Q52 140 62 120Z" fill="#5ac8ff" stroke="${ink}" stroke-width="4"/>`
  :`<circle cx="-20" cy="150" r="8" fill="${ink}"/><circle cx="20" cy="150" r="8" fill="${ink}"/><path d="M-22 180 Q0 200 22 180" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
 </g>
 ${[560,650,740].map((x,i)=>`<g><circle cx="${x}" cy="400" r="34" fill="#ddd" stroke="${ink}" stroke-width="6"/><path d="M${x-48} 460 Q${x} 420 ${x+48} 460Z" fill="#ddd" stroke="${ink}" stroke-width="6"/></g>`).join('')}
 ${mode==='bad'?`<g id="xA" opacity="0"><circle cx="420" cy="335" r="34" fill="#ff4b4b" stroke="${ink}" stroke-width="6"/><path d="M406 321 L434 349 M434 321 L406 349" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g><g id="xE" opacity="0"><circle cx="560" cy="150" r="34" fill="#ff4b4b" stroke="${ink}" stroke-width="6"/><path d="M546 136 L574 164 M574 136 L546 164" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`
 :`<g id="eyes" opacity="0">${[560,650,740].map(x=>`<path d="M490 150 L${x} 360" stroke="#4be08a" stroke-width="5" stroke-dasharray="10 10"/>`).join('')}</g>`}
 </svg>`}
const ORB=()=>`<div class="a" id="orbw" data-t="T0" style="left:390px;top:150px;width:300px;height:300px;opacity:0">
 <div id="glow" style="position:absolute;inset:-80px;border-radius:50%;background:radial-gradient(circle,rgba(84,120,235,.6),rgba(84,120,235,0) 65%)"></div>
 <div id="orb" style="position:absolute;inset:0;border-radius:50%;overflow:hidden;background:linear-gradient(170deg,#4f72e3 0%,#5a7fe8 45%,#c9d4f7 75%,#b5c5f4 100%);box-shadow:0 0 0 5px #0d0d0d">
  <div id="cl1" style="position:absolute;left:-30%;top:48%;width:160%;height:26%;border-radius:50%;background:rgba(240,244,255,.85);filter:blur(14px)"></div>
  <div id="cl2" style="position:absolute;left:-20%;top:62%;width:140%;height:30%;border-radius:50%;background:rgba(200,212,250,.7);filter:blur(18px)"></div></div></div>`;
const PW=[[49.8,'Be'],[50.04,'my'],[50.32,'English'],[50.84,'speaking'],[51.38,'coach.'],[51.88,'Talk'],[52.08,'to'],[52.2,'me'],[52.34,'like'],[52.56,'a'],[52.64,'real'],[52.88,'person,'],[53.3,'correct'],[53.66,'my'],[53.84,'mistakes'],[54.36,'as'],[54.54,'I'],[54.64,'speak,'],[54.98,'get'],[55.22,'me'],[55.36,'ready'],[55.62,'for'],[55.92,'office'],[56.26,'presentations'],[56.9,'and'],[57.1,'interviews,'],[57.8,'and'],[58.0,'if'],[58.14,"I'm"],[58.38,'not'],[58.6,'doing'],[58.84,'something'],[59.18,'right,'],[59.48,'show'],[59.7,'me'],[59.84,'how'],[60.02,'it'],[60.14,'should'],[60.34,'be'],[60.48,'done.']];
const PAGES=[[0,12],[12,26],[26,40]];
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='prob')h=PRES('bad');
 if(k==='why')h=ORB()+W('VOICE MODEL','#9db4ff',470,46,'',14.6);
 if(k==='sol')h=SV(G(28.1,`${I('sparkles',480,200,190,'#FFD84D','','rgba(13,13,13,.6)')}`),'top:120px');
 if(k==='nora')h=NFS('b2',300)+W('NORA · AI AVATAR','#FFD84D',60,54,'',32.6)+W('TALKS','#fff',940,56,'',37.0,'left:60px;right:auto;width:300px')+W('REACTS','#fff',940,56,'',37.6,'left:390px;right:auto;width:300px')+W('INTERRUPTS','#fff',940,56,'',38.3,'left:700px;right:auto;width:340px');
 if(k==='how')h=NFS('app',90,'#f5f5f5')+`<svg class="a" id="tap" data-t="47.8" style="left:560px;top:770px;opacity:0;overflow:visible" width="130" height="130" viewBox="0 0 24 24"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0d0d0d" stroke-width="4">${TI['hand-click']}</g><g stroke="#fff" stroke-width="2">${TI['hand-click']}</g></g></svg>`;
 if(k==='prompt')h=W('TELL NORA:','#FFD84D',150,40,'',49.8)+`<div class="a" id="pp" data-t="49.8" style="left:80px;right:80px;top:225px;text-align:center;font:italic 600 44px/1.4 IN;color:#fff;background:rgba(13,13,13,.72);border-radius:26px;padding:22px 30px;opacity:0"></div>`;
 if(k==='fb')h=NFS('b1',300)+W('NORA&#39;S FEEDBACK','#FFD84D',60,54,'',62.2)+[['ADJUST YOUR HANDS',67.0],['MORE ACTIONS',68.1],['KEEP EYE CONTACT',69.7]].map(([t,t0],i)=>`<div class="a" data-t="${t0}" style="left:0;right:0;text-align:center;top:${790+i*80}px;font:800 50px IN;color:#fff;-webkit-text-stroke:8px #0d0d0d;paint-order:stroke fill;filter:drop-shadow(0 4px 10px rgba(0,0,0,.6));opacity:0"><span style="color:#4be08a">✓</span> ${t}</div>`).join('');
 if(k==='best')h=PRES('good');
 if(k==='cta')h=W('COMMENT','#fff',190,60,'',90.4)+W('TALK','#FFD84D',270,150,'',90.8)+SV(G(93.2,`${I('brand-whatsapp',360,140,120,'#4be08a','','rgba(13,13,13,.6)')}${TX(560,160,'SEND TO A FRIEND',44,'#fff','middle')}`),'top:470px;height:300px');
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25),lt=s-a;
 el.querySelectorAll('[data-t]').forEach(e=>{const t0=e.dataset.t==='T0'?a+.1:+e.dataset.t;const q=eo(p(s,t0,.45));const o=q*out;
   if(e.tagName==='g'){e.setAttribute('opacity',o);e.style.transform=`translateY(${(1-q)*18}px)`;e.style.transformBox='fill-box'}
   else{e.style.opacity=o;e.style.transform=`translateY(${(1-q)*24}px)`}});
 if(k==='prob'){const xa=$('xA'),xe=$('xE'),sw=$('sweat');if(xa)xa.setAttribute('opacity',eo(p(s,11.1,.3)));if(xe)xe.setAttribute('opacity',eo(p(s,12.7,.3)));if(sw)sw.setAttribute('transform',`translate(0,${(lt*30)%40})`)}
 if(k==='best'){const L=$('armL'),R=$('armR'),e=$('eyes');if(L){L.setAttribute('transform',`rotate(${Math.sin(lt*4)*14} -48 230)`);R.setAttribute('transform',`rotate(${Math.sin(lt*4+1.6)*14} 48 230)`)}if(e)e.setAttribute('opacity',.4+.6*Math.abs(Math.sin(lt*2)))}
 if(k==='why'){const i=Math.min(ENV.length-1,Math.max(0,Math.floor((s-ENV0)*60)));const v=ENV[i]||0;const o=$('orb');if(o){o.style.transform=`scale(${1+.1*v})`;$('glow').style.opacity=.4+.6*v;$('cl1').style.transform=`translate(${Math.sin(lt*.9)*30}px,0) rotate(${-8+Math.sin(lt*.5)*6}deg)`;$('cl2').style.transform=`translate(${Math.cos(lt*.8)*36}px,0) rotate(${-10+Math.cos(lt*.4)*5}deg)`}}
 if(k==='prompt'){const pp=$('pp');if(pp){let cur=-1;PW.forEach((w,i)=>{if(s>=w[0])cur=i});const pg=PAGES.findIndex(([x,y])=>cur<y);const [x0,y0]=PAGES[Math.max(0,pg)];
   pp.innerHTML=PW.slice(x0,y0).map((w,i)=>`<span style="color:${x0+i===cur?'#FFD84D':(x0+i<cur?'#fff':'rgba(255,255,255,.55)')}">${w[1]}</span>`).join(' ')}}
 el.querySelectorAll('[data-fs]').forEach(im=>{const nm=im.dataset.fs;const n=NF[nm];im.src=`snip/${nm}/${String(1+(nm==='b1'?(f=>f<n?f:2*n-2-f)(Math.floor(lt*24)%(2*n-2)):nm==='app'?0:Math.min(n-1,Math.floor(lt*24)))).padStart(3,'0')}.jpg`});

 {const sb=$('sub');if(sb)sb.style.visibility=(k==='prompt'?'hidden':'visible')}
}

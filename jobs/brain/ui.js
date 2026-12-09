// AI Atrophy - cinematic: soft fades, no bounce, white labels, real screenshots as proof cards above the head.
const BIG=[[5.8,6.5,'MIT'],[6.8,8.55,'54 PEOPLE'],[9.0,10.0,'4 MONTHS'],[19.7,21.8,'BRAIN SCAN'],[23.0,26.3,'OWN BRAIN WON'],[26.9,28.6,'LEAST'],[29.1,31.7,'NOT ONE LINE'],[32.9,34.25,'AI ATROPHY'],[35.5,37.9,'20 NUMBERS'],[38.4,40.85,'NOW? 1 OR 2'],[42.0,43.15,'YOUR THINKING'],[43.6,45.3,"DON'T QUIT AI"],[49.8,51.5,'2 MIN'],[54.5,56.6,'YOU DECIDE'],[57.2,58.9,'25 LINES'],[59.7,61.0,'4 LINES'],[63.7,64.85,'HUMAN'],[67.3,70.0,'TALK'],[71.2,72.3,'ARGUE'],[76.9,77.95,'BRAIN'],[78.1,81.45,'YOU THINK']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.04em;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0">${t}</div>`;
const G=(t0,inner)=>`<g data-t="${t0}" opacity="0">${inner}</g>`;
// screenshot proof card (file in shots/); placeholder until he sends it
const SHOT=(nm,t0,top,w=820,id='')=>`<div class="a shot" ${id?`id="${id}"`:''} data-t="${t0}" data-z="1" style="left:${(1080-w)/2}px;top:${top}px;width:${w}px;border-radius:22px;overflow:hidden;box-shadow:0 0 0 4px rgba(255,255,255,.9),0 24px 60px rgba(0,0,0,.65);background:#fff;opacity:0"><img src="shots/${nm}.png" style="display:block;width:100%" onerror="this.outerHTML='<div style=&quot;padding:60px 30px;font:800 40px IN;color:#0d0d0d;text-align:center&quot;>SCREENSHOT: ${nm.toUpperCase()}</div>'"></div>`;
const BAR=(x,h,col,lab,id,t0)=>`<g data-t="${t0}" opacity="0"><rect id="${id}" x="${x-60}" y="330" width="120" height="0" rx="14" fill="${col}" stroke="#0d0d0d" stroke-width="6" data-h="${h}"/>${TX(x,385,lab,34,'#fff')}</g>`;
const MAIL=()=>{let l='';for(let i=0;i<12;i++){const k=[1,4,7,10].includes(i);l+=`<rect class="ml${k?' keep':''}" x="${360}" y="${95+i*20}" width="${k?240:200+((i*53)%60)}" height="9" rx="4" fill="${k?'#FFD84D':'#9a9a9a'}"/>`}
 return `<rect x="330" y="40" width="300" height="320" rx="24" fill="#fff" stroke="#0d0d0d" stroke-width="7"/><rect x="330" y="40" width="300" height="42" rx="20" fill="#0d0d0d"/>${TX(480,70,'25 LINES',26,'#fff','middle','mlab')}${l}`};
// news clipping card (real headline text, outlet named in text, no logos)
const NEWS=(t0,top,outlet,date,head,mark,extra='',id='',rot=-1.5)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="box-sizing:border-box;left:70px;width:940px;top:${top}px;background:#fbfaf6;border-radius:6px;padding:26px 34px 30px;box-shadow:0 0 0 2px #0d0d0d,0 22px 50px rgba(0,0,0,.55);transform-origin:center;rotate:${rot}deg;opacity:0">
<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #111;padding-bottom:10px;margin-bottom:16px"><span style="font:900 34px Georgia,'DejaVu Serif',serif;letter-spacing:.06em;color:#111;text-transform:uppercase">${outlet}</span><span style="font:600 24px IN;color:#666">${date}</span></div>
<div style="font:800 46px/1.18 Georgia,'DejaVu Serif',serif;color:#111">${head.replace(mark,`<span style="background:linear-gradient(transparent 52%,#FFD84D 52%)">${mark}</span>`)}</div>${extra}</div>`;
// real-colour logos
const GG=`<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>`;
const RL=(n,x,y,sz)=>`<g transform="translate(${x},${y})"><rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="${sz*.24}" fill="${n==='chatgpt'?'#000':'#fff'}" stroke="#0d0d0d" stroke-width="6"/>${n==='chatgpt'?`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/24})"><path d="${LG.openai.d}" fill="#fff"/></g>`:`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/48})">${GG}</g>`}</g>`;
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='h1')h=NEWS(5.8,300,'MIT Media Lab','June 2025','Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task','Your Brain on ChatGPT');
 if(k==='study')h=NEWS(5.8,300,'MIT Media Lab','June 2025','Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task','Your Brain on ChatGPT')+NEWS(9.0,360,'TIME','June 2025','ChatGPT May Be Eroding Critical Thinking Skills, According to a New MIT Study','Eroding Critical Thinking','','ns',1.8);
 if(k==='groups')h=SV(G(12.9,`${RL('chatgpt',180,150,150)}${TX(180,300,'CHATGPT',40,'#fff')}`)+G(15.0,`${RL('google',480,150,150)}${TX(480,300,'GOOGLE',40,'#fff')}`)+G(16.5,`${I('brain',780,150,150,'#FFD84D','','rgba(13,13,13,.6)')}${TX(780,300,'OWN BRAIN',40,'#FFD84D')}`));
 if(k==='scan')h=SV(G(19.7,`${I('brain',480,170,190,'#FFD84D','br','rgba(13,13,13,.6)')}${I('wave-sine',250,170,120,'#5ac8ff')}${I('wave-sine',710,170,120,'#5ac8ff')}${TX(480,360,'EEG BRAIN SCAN',46,'#fff')}`));
 if(k==='result')h=NEWS(22.3,300,'Boston.com','June 2025','New MIT study brings potential downsides of ChatGPT use to light','downsides of ChatGPT','','hl')+SV(BAR(180,90,'#ff4b4b','CHATGPT','b1',24.0)+BAR(480,170,'#bbbbbb','GOOGLE','b2',24.0)+BAR(780,260,'#FFD84D','OWN BRAIN','b3',24.0),'top:120px')+W('LEAST BRAIN ACTIVITY','#ff4b4b',560,50,'',27.0);
 if(k==='recall')h=NEWS(29.1,260,'Dawn','2025','&#39;Writing is thinking&#39;: Do students who use ChatGPT learn less?','learn less?',`<div data-t="29.9" class="ln" style="margin-top:18px;font:800 40px/1.2 IN;color:#d61f1f;opacity:0">80%+ of the ChatGPT group couldn&#39;t quote their own essay</div>`,'',1.0);
 if(k==='name')h=W('AI ATROPHY','#FFD84D',300,110,'atw',32.0);
 if(k==='numbers')h=SV(G(35.5,`${I('phone',300,170,170,'#fff','','rgba(13,13,13,.6)')}${TX(300,345,'THEN: 20 NUMBERS',36,'#fff')}`)+G(38.4,`${I('phone-off',660,170,170,'#ff4b4b','','rgba(13,13,13,.6)')}${TX(660,345,'NOW: 1 OR 2',36,'#ff4b4b')}`));
 if(k==='next')h=SV(G(41.1,`${I('brain',480,160,190,'#FFD84D','br','rgba(13,13,13,.6)')}`))+W('NEXT: YOUR THINKING','#fff',560,58,'',42.0);
 if(k==='fix')h=W('DON&#39;T QUIT AI','#fff',300,74,'',43.6)+W('DO 3 THINGS','#FFD84D',400,96,'',46.7);
 if(k==='one')h=SV(G(49.8,`${I('clock',480,170,170,'#FFD84D','ck','rgba(13,13,13,.6)')}`),'top:300px')+W('1 · THINK 2 MIN FIRST','#FFD84D',260,54,'w1',48.4);
 if(k==='two')h=W('2 · YOU DECIDE','#FFD84D',220,56,'',53.9)+SV(G(56.9,MAIL()),'top:280px')+W('HUMAN INTELLIGENCE','#fff',660,52,'',63.7);
 if(k==='three')h=W('3 · TALK, DON&#39;T TYPE','#FFD84D',220,56,'',65.4)+SV(G(66.2,`${I('keyboard',280,190,160,'#888','kb','rgba(13,13,13,.6)')}`)+G(67.3,`${I('microphone',680,190,170,'#FFD84D','','rgba(13,13,13,.6)')}`)+G(70.7,`${I('message-chatbot',480,190,170,'#fff','','rgba(13,13,13,.6)')}${TX(480,365,'ARGUE WITH ME',46,'#fff')}`),'top:270px');
 if(k==='cta')h=W('COMMENT','#fff',260,64,'',75.3)+W('BRAIN','#FFD84D',350,150,'cb',76.9)+W('FOR THE FULL GUIDE','#fff',530,44,'',77.3);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25);
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.5));const o=q*out;
   if(e.tagName==='g'){e.setAttribute('opacity',o);e.style.transform=`translateY(${(1-q)*18}px)`;e.style.transformBox='fill-box'}
   else{e.style.opacity=o;const z=e.dataset.z?` scale(${1+.04*cl((s-e.dataset.t)/4)})`:'';e.style.transform=`translateY(${(1-q)*24}px)${z}`;e.style.filter=e.classList.contains('shot')?`blur(${(1-q)*8}px)`:`drop-shadow(0 6px 14px rgba(0,0,0,.6)) blur(${(1-q)*6}px)`}});
 const lt=s-a;
 {const hk=$('hook');if(hk)hk.style.opacity=k==='h1'?1-eo(p(s,5.55,.3)):'';}
 if(k==='result'){const hl=$('hl');if(hl){const f=1-eo(p(s,23.8,.35));hl.style.opacity=Math.min(+hl.style.opacity,f)}
   ['b1','b2','b3'].forEach(id=>{const r=$(id);if(r){const v=eo(p(s,24.1,.9))*r.dataset.h;r.setAttribute('height',v);r.setAttribute('y',330-v)}})}
 if(k==='name'){const e=$('atw');if(e)e.style.letterSpacing=(.04+.12*eo(p(s,32.0,1.2)))+'em'}
 if(k==='next'||k==='scan'){const e=$('br');if(e)e.style.opacity=.55+.45*Math.abs(Math.sin(lt*2.2))}
 if(k==='one'){const e=$('ck');if(e)e.style.transform=`rotate(${lt*40}deg)`}
 if(k==='two'){const q=eo(p(s,59.4,.8));document.querySelectorAll('#ui .ml').forEach(r=>{if(!r.classList.contains('keep'))r.setAttribute('opacity',1-.85*q)});const m=$('mlab');if(m)m.textContent=s>59.7?'4 LINES':'25 LINES';
   const f=1-eo(p(s,63.4,.4));document.querySelectorAll('#ui svg').forEach(e=>e.style.opacity=Math.min(+(e.style.opacity||1),f))}
 if(k==='three'){const e=$('kb');if(e)e.style.opacity=1-.6*eo(p(s,67.3,.5));const f=1-eo(p(s,70.4,.4));document.querySelectorAll('#ui g[data-t="66.2"],#ui g[data-t="67.3"]').forEach(g=>g.setAttribute('opacity',Math.min(+g.getAttribute('opacity'),f)))}
 if(k==='recall'){const e=document.querySelector('#ui .ln');if(e){e.style.opacity=eo(p(s,29.9,.4));e.style.transform='none'}}
 if(k==='cta'){const e=$('cb');if(e)e.style.letterSpacing=(.04+.1*eo(p(s,76.9,1)))+'em'}
}

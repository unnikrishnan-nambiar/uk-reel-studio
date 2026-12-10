// AI Atrophy v3 - fresh look (different from the BRAIN reel): dark proof strips, dot-grid study, EEG waves, step list, counters.
const BIG=[[1.7,2.65,'NOT ME'],[4.8,5.6,'MIT SAID IT'],[29.6,31.2,'10 NUMBERS'],[31.4,33.45,'NOW?'],[39.4,41.45,'THINKING NEXT'],[22.1,23.16,'ATROPHY'],[7.6,8.5,'3 GROUPS'],[17.6,20.2,'CHATGPT LOWEST'],[43.9,44.7,"DON'T QUIT"],[53.3,56.2,'THINK FIRST'],[62.0,63.5,'YOU DECIDE'],[69.9,70.73,'KEEP 4'],[73.0,74.13,'HUMAN'],[78.6,79.3,'SPEAK'],[82.7,84.25,'DEBATE'],[98.73,99.78,'BRAIN'],[99.93,103.28,'YOUR CALL']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.04em;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0">${t}</div>`;
const G=(t0,inner,id='')=>`<g data-t="${t0}" ${id?`id="${id}"`:''} opacity="0">${inner}</g>`;
// real-colour logos
const GG=`<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>`;
const RL=(n,x,y,sz)=>`<g transform="translate(${x},${y})"><rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="${sz*.24}" fill="${n==='chatgpt'?'#000':'#fff'}" stroke="#0d0d0d" stroke-width="6"/>${n==='chatgpt'?`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/24})"><path d="${LG.openai.d}" fill="#fff"/></g>`:`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/48})">${GG}</g>`}</g>`;

// proof strip: dark bar, yellow source tag, headline types on
const PROOF=(t0,top,src,head,id='')=>`<div class="a pf" ${id?`id="${id}"`:''} data-t="${t0}" style="box-sizing:border-box;left:80px;width:920px;top:${top}px;background:rgba(10,10,10,.88);border-left:12px solid #FFD84D;border-radius:14px;padding:22px 30px 26px;opacity:0">
<div style="font:800 26px IN;letter-spacing:.18em;color:#FFD84D;margin-bottom:10px">${src}</div><div class="ty" data-full="${head}" style="font:700 42px/1.22 IN;color:#fff">&nbsp;</div></div>`;
// 54 dots -> 3 groups
const DOTS=()=>{let d='';for(let i=0;i<54;i++){const r=Math.floor(i/18),c=i%18;d+=`<circle class="dt" data-i="${i}" data-g="${Math.floor(i/18)}" cx="${75+c*48}" cy="${110+r*60}" r="15" fill="#fff" stroke="#0d0d0d" stroke-width="5" opacity="0"/>`}return d};
// EEG rows
const EEG=(rows)=>rows.map(([lab,col,amp],i)=>`<g transform="translate(0,${70+i*120})"><path class="eeg" data-a="${amp}" d="" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path class="eeg" data-a="${amp}" d="" fill="none" stroke="#0d0d0d" stroke-width="0"/>${TX(30,10,lab,34,col,'start')}</g>`).join('');
// step list (explainer cards)
const STEP=(n,txt,t0,top,on=true)=>`<div class="a" data-t="${t0}" style="box-sizing:border-box;left:110px;right:110px;top:${top}px;height:86px;border-radius:22px;background:rgba(13,13,13,${on?.86:.55});border:3px solid ${on?'#FFD84D':'#555'};display:flex;align-items:center;gap:22px;padding:0 26px;opacity:0"><div style="font:800 44px IN;color:${on?'#FFD84D':'#888'}">${n}</div><div style="font:800 38px IN;color:${on?'#fff':'#999'};letter-spacing:.02em">${txt}</div></div>`;
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='h1')h=PROOF(4.8,330,'MIT MEDIA LAB · 2025','Your Brain on ChatGPT');
 if(k==='numbers')h=SV(G(29.6,`${TX(480,200,'0','170','#fff','middle','cnt')}${TX(480,290,'NUMBERS YOU KNEW BY HEART',38,'#FFD84D')}`),'top:110px');
 if(k==='next')h=SV(G(38.4,`<circle cx="480" cy="190" r="120" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="18"/><circle id="ring" cx="480" cy="190" r="120" fill="none" stroke="#FFD84D" stroke-width="18" stroke-linecap="round" transform="rotate(-90 480 190)" stroke-dasharray="754" stroke-dashoffset="0"/>${I('brain',480,190,130,'#fff')}`),'top:110px');
 if(k==='name')h=`<div class="a" id="atw" data-t="21.6" style="left:0;right:0;top:300px;text-align:center;font:800 120px IN;color:#FFD84D;-webkit-text-stroke:18px #0d0d0d;paint-order:stroke fill;opacity:0">${'AI ATROPHY'.split('').map((ch,i)=>`<span class="lt" data-i="${i}">${ch}</span>`).join('')}</div>`+W('USE IT OR LOSE IT','#fff',440,48,'',22.4);
 if(k==='study')h=SV(G(6.0,DOTS()),'top:90px')+W('54 PEOPLE','#fff',350,52,'w54',6.4)+PROOF(8.6,330,'TIME · 2025','ChatGPT may be eroding critical thinking skills, says new MIT study','pt');
 if(k==='groups')h=[['chatgpt','GROUP 1 · CHATGPT','#fff',10.7],['google','GROUP 2 · GOOGLE','#fff',12.1],['brain','GROUP 3 · OWN BRAIN','#FFD84D',13.3]].map(([l,t,col,t0],i)=>`<div class="a" data-t="${t0}" style="left:150px;top:${170+i*120}px;display:flex;align-items:center;gap:28px;opacity:0"><svg width="96" height="96" viewBox="-50 -50 100 100">${l==='brain'?I('brain',0,0,70,'#FFD84D','','rgba(13,13,13,.75)'):RL(l,0,0,88)}</svg><div style="font:800 46px IN;color:${col};-webkit-text-stroke:8px #0d0d0d;paint-order:stroke fill">${t}</div></div>`).join('');
 if(k==='result')h=PROOF(16.2,330,'BOSTON.COM · 2025','New MIT study brings potential downsides of ChatGPT use to light','pr')+SV(G(17.5,EEG([['OWN BRAIN','#FFD84D',1],['GOOGLE','#bbbbbb',.55],['CHATGPT','#ff4b4b',.15]])),'top:110px')+W('BRAIN ACTIVITY (EEG)','#fff',520,40,'',17.9);
 if(k==='fix')h=`<div class="a" data-t="41.7" style="left:0;right:0;top:300px;text-align:center;font:800 100px IN;color:#fff;-webkit-text-stroke:16px #0d0d0d;paint-order:stroke fill;opacity:0"><span style="position:relative;display:inline-block">QUIT AI<span id="strike" style="position:absolute;left:-10px;top:52%;height:16px;width:0;background:#ff4b4b;border:4px solid #0d0d0d;border-radius:8px"></span></span></div>`+W('USE IT THE RIGHT WAY','#FFD84D',440,56,'',43.6);
 if(k==='one')h=W('3 THINGS TO DO','#fff',200,58,'w3',48.4)+STEP('01','THINK 2 MIN FIRST',53.3,160)+SV(G(53.6,`${TX(480,300,'2:00',110,'#FFD84D','middle','tmr')}`),'top:120px');
 if(k==='two')h=STEP('01','THINK 2 MIN FIRST',61.38,140,false)+STEP('02','YOU MAKE THE DECISION',61.5,240)+SV(G(65.6,`${TX(480,330,'25','150','#fff','middle','ln')}${TX(480,395,'LINES FROM AI',38,'#fff','middle','lnl')}`),'top:130px')+W('HUMAN INTELLIGENCE','#FFD84D',400,56,'',72.9);
 if(k==='three')h=STEP('01','THINK 2 MIN FIRST',74.5,140,false)+STEP('02','YOU MAKE THE DECISION',74.5,240,false)+STEP('03','TALK, DON&#39;T TYPE',74.6,340)+SV(G(76.7,Array.from({length:15},(_,i)=>`<rect class="wv" data-i="${i}" x="${480-15*22+i*44}" y="0" width="26" height="40" rx="13" fill="#FFD84D" stroke="#0d0d0d" stroke-width="5"/>`).join(''),'wvg')+G(82.6,TX(480,60,'MAKE AI ARGUE WITH YOU',52,'#fff'),'arg'),'top:440px');
 if(k==='cta')h=W('COMMENT','#fff',250,64,'',97.13)+`<div class="a" id="cb" data-t="98.73" style="left:0;right:0;top:340px;text-align:center;opacity:0"><span style="display:inline-block;background:#FFD84D;color:#0d0d0d;font:800 140px/1 IN;padding:18px 44px;border-radius:26px;border:6px solid #0d0d0d">BRAIN</span></div>`+W('GET THE FULL GUIDE','#fff',560,46,'',99.13);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25);
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.45));const o=q*out;
   if(e.tagName==='g'){e.setAttribute('opacity',o);e.style.transform=`translateY(${(1-q)*18}px)`;e.style.transformBox='fill-box'}
   else{e.style.opacity=o;e.style.transform=`translateY(${(1-q)*24}px)`}});
 const lt=s-a;
 {const hk=$('hook');if(hk)hk.style.opacity=k==='h1'?1-eo(p(s,4.55,.3)):'';}
 // typewriter
 el.querySelectorAll('.pf').forEach(pf=>{const ty=pf.querySelector('.ty');const f=ty.dataset.full;const n=Math.round(f.length*cl((s-pf.dataset.t-.05)/.6));ty.textContent=f.slice(0,Math.max(1,n))+(n<f.length?'▍':'')});
 if(k==='numbers'){const e=$('cnt');if(e){if(s<31.3){e.textContent=Math.round(10*eo(p(s,29.7,.8)))+'+';e.setAttribute('fill','#fff')}else{e.textContent='?';e.setAttribute('fill','#ff4b4b');e.setAttribute('transform',`translate(${Math.sin(s*40)*6*Math.max(0,1-(s-31.3)/.5)},0)`)}}}
 if(k==='next'){const r=$('ring');if(r)r.setAttribute('stroke-dashoffset',754*eo(p(s,39.3,1.8))*.85)}
 if(k==='name'){el.querySelectorAll('.lt').forEach(sp=>{const i=+sp.dataset.i;const f=eo(p(s,22.3+i*.05,.5));sp.style.opacity=1-.75*f*((i*7)%3===0?1:.5)})}
 if(k==='study'){const q=p(s,6.0,1.0);el.querySelectorAll('.dt').forEach(d=>{const i=+d.dataset.i;d.setAttribute('opacity',q*54>i?1:0);if(s>7.6){const g=+d.dataset.g;d.setAttribute('fill',['#ff4b4b','#bbbbbb','#FFD84D'][g])}});
   const w=$('w54');if(w)w.style.opacity=Math.min(+w.style.opacity,1-eo(p(s,8.4,.3)));const svg=el.querySelector('svg');if(svg)svg.style.opacity=1-eo(p(s,8.4,.3))}
 if(k==='result'){const pr=$('pr');if(pr)pr.style.opacity=Math.min(+pr.style.opacity,1-eo(p(s,17.3,.3)));
   el.querySelectorAll('.eeg').forEach(pth=>{const A=+pth.dataset.a;let d='';for(let x=0;x<=700;x+=12){const y=Math.sin(x*.05+s*9)*38*A+Math.sin(x*.13+s*5)*16*A;d+=(x?'L':'M')+(230+x)+','+y.toFixed(1)}pth.setAttribute('d',d)})}
 if(k==='fix'){const e=$('strike');if(e)e.style.width=(cl((s-42.9)/.35)*110)+'%'}
 if(k==='one'){const w=$('w3');if(w)w.style.opacity=Math.min(+w.style.opacity,1-eo(p(s,53.1,.3)));const t=$('tmr');if(t){const r=Math.max(0,120-Math.floor((s-53.6)*12));t.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0')}}
 if(k==='two'){const n=$('ln'),l=$('lnl');if(n){const q=eo(p(s,69.6,.8));n.textContent=Math.round(25-21*q);if(s>69.6){n.setAttribute('fill','#FFD84D');l.textContent='LINES YOU KEEP'}}
   const g=el.querySelector('svg g[data-t="65.6"]');if(g)g.setAttribute('opacity',Math.min(+g.getAttribute('opacity'),1-eo(p(s,72.6,.3))))}
 if(k==='three'){el.querySelectorAll('.wv').forEach(r=>{const i=+r.dataset.i;const hh=30+70*Math.abs(Math.sin(s*7+i*.8))*Math.abs(Math.sin(s*3.1+i*.3));r.setAttribute('height',hh);r.setAttribute('y',(80-hh)/2)});
   const wg=$('wvg');if(wg)wg.setAttribute('opacity',Math.min(+wg.getAttribute('opacity'),1-eo(p(s,82.4,.3))))}
 if(k==='cta'){const e=$('cb');if(e){const q=eo(p(s,98.73,.5));e.style.transform=`scale(${.85+.15*q})`}}
}

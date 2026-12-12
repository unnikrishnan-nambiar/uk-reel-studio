// GPT 6.3 Astra v2 - our method + reference-style animations (rebuilt as original mock-ups):
// 3-ways title, numbered circles, #0N over a wireframe globe, "Wait for #03 >>>", voice phone mock, Introducing horizon card, benchmark cost table.
const BIG=[[2.6,3.6,'GPT 6.3'],[5.4,6.7,'6 OR 7?'],[9.9,11.1,'FRAMES'],[11.9,12.95,'NO MOVEMENT'],[15.0,16.5,'AUDIO = TEXT'],[20.2,22.3,'SEES + HEARS'],[27.0,28.3,'NERVOUS?'],[30.4,32.4,'IMPROVE'],[42.3,43.2,'MONEY'],[58.2,59.9,'3X WORK'],[62.4,63.85,'CODING'],[78.4,79.9,'JUST $4'],[89.6,92.0,'ASTRA'],[94.4,96.5,'SHARE']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.04em;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0">${t}</div>`;
const G=(t0,inner,id='')=>`<g data-t="${t0}" ${id?`id="${id}"`:''} opacity="0">${inner}</g>`;
// real-colour logos
const GG=`<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>`;
const RL=(n,x,y,sz)=>`<g transform="translate(${x},${y})"><rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="${sz*.24}" fill="${n==='chatgpt'?'#000':'#fff'}" stroke="#0d0d0d" stroke-width="6"/>${n==='chatgpt'?`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/24})"><path d="${LG.openai.d}" fill="#fff"/></g>`:`<g transform="translate(${-sz*.31},${-sz*.31}) scale(${sz*.62/48})">${GG}</g>`}</g>`;

// proof strip: dark bar, yellow source tag, headline types on
const PROOF=(t0,top,src,head,id='')=>`<div class="a pf" ${id?`id="${id}"`:''} data-t="${t0}" style="box-sizing:border-box;left:80px;width:920px;top:${top}px;background:rgba(10,10,10,.88);border-left:12px solid #FFD84D;border-radius:14px;padding:22px 30px 26px;opacity:0">
<div style="font:800 26px IN;letter-spacing:.18em;color:#FFD84D;margin-bottom:10px">${src}</div><div class="ty" data-full="${head}" style="font:700 42px/1.22 IN;color:#fff">&nbsp;</div></div>`;
// step list (explainer cards)
const STEP=(n,txt,t0,top,on=true)=>`<div class="a" data-t="${t0}" style="box-sizing:border-box;left:110px;right:110px;top:${top}px;height:86px;border-radius:22px;background:rgba(13,13,13,${on?.86:.55});border:3px solid ${on?'#FFD84D':'#555'};display:flex;align-items:center;gap:22px;padding:0 26px;opacity:0"><div style="font:800 44px IN;color:${on?'#FFD84D':'#888'}">${n}</div><div style="font:800 38px IN;color:${on?'#fff':'#999'};letter-spacing:.02em">${txt}</div></div>`;

// wireframe globe (ref: #01 over a globe)
const GLOBE=(cx,cy,r)=>`<g id="globe" opacity=".55"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="3"/>${[-.6,-.3,0,.3,.6].map(f=>`<ellipse cx="${cx}" cy="${cy+f*r}" rx="${r*Math.sqrt(1-f*f)}" ry="${r*.12*Math.sqrt(1-f*f)}" fill="none" stroke="#fff" stroke-width="2"/>`).join('')}${Array.from({length:6},(_,i)=>`<ellipse class="mer" data-i="${i}" cx="${cx}" cy="${cy}" rx="${r}" ry="${r}" fill="none" stroke="#fff" stroke-width="2"/>`).join('')}</g>`;
// "#0N" + chip (ref style), centred
const NUM=(n,chip,t0)=>`<div class="a" data-t="${t0}" style="left:0;right:0;top:150px;text-align:center;opacity:0"><span style="display:inline-block;background:#fff;color:#0d0d0d;font:800 38px IN;letter-spacing:.04em;padding:10px 24px;border-radius:12px;border:5px solid #0d0d0d">${chip}</span></div>`+
 `<div class="a" data-t="${t0+.1}" style="left:0;right:0;top:210px;text-align:center;font:800 230px/1 IN;color:#FFD84D;-webkit-text-stroke:22px #0d0d0d;paint-order:stroke fill;opacity:0">#${n}</div>`;
// numbered circles row (ref: 1 2 3 4 5 6 with one lit)
const CIRC=(t0,lit,top=560)=>`<div class="a" data-t="${t0}" style="left:0;right:0;top:${top}px;display:flex;justify-content:center;gap:26px;opacity:0">${[1,2,3].map(i=>`<div class="cc" data-i="${i}" style="width:104px;height:104px;border-radius:50%;background:${i===lit?'#FFD84D':'#fff'};border:6px solid #0d0d0d;display:flex;align-items:center;justify-content:center;font:800 56px IN;color:#0d0d0d">${i}</div>`).join('')}</div>`;
// phone with a voice orb (ref: voice mode screen) - illustrative mock
const ORB=`<div style="position:absolute;inset:0;background:linear-gradient(#fff,#eef2f7)"><div style="position:absolute;left:0;right:0;top:34px;text-align:center;font:700 26px IN;color:#555">Voice</div><div id="orb" style="position:absolute;left:50%;top:44%;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff 0%,#bcd7ff 35%,#5b8def 75%,#2f5fd0 100%);box-shadow:0 10px 40px rgba(47,95,208,.35)"></div><div id="ptx" style="position:absolute;left:24px;right:24px;bottom:40px;text-align:center;font:700 28px/1.3 IN;color:#0d0d0d">Listening to your tone…</div></div>`;
// benchmark table (ref: cost-per-task table, Astra column lit) - numbers from OpenAI's launch table
const TBL=(t0)=>{const C=[['GPT-6.3 Astra','67.3%','$4.40',1],['Claude Opus 5.5','65.8%','$14.30',0],['Claude Fable 5.2','','$49.98',0]];
 return `<div class="a" data-t="${t0}" style="left:70px;right:70px;top:140px;opacity:0;background:rgba(10,12,20,.88);border-radius:22px;border:3px solid #2c3350;padding:24px 22px 18px;box-sizing:border-box">
 <div style="font:800 26px IN;letter-spacing:.14em;color:#9aa3c7;margin:0 0 16px 6px">CODING TEST · COST PER TASK</div>
 <div style="display:flex;gap:12px">${C.map(([n,sc,co,hi],i)=>`<div class="col" data-i="${i}" style="flex:1;border-radius:16px;padding:16px 10px 18px;text-align:center;background:${hi?'rgba(255,216,77,.16)':'rgba(255,255,255,.05)'};border:${hi?'4px solid #FFD84D':'2px solid #3a4160'}">
  <div style="font:800 28px/1.15 IN;color:#fff;height:68px">${n}</div>
  <div class="sc" style="font:800 58px IN;color:${hi?'#FFD84D':'#fff'};margin-top:10px;opacity:0">${sc||'&nbsp;'}</div>
  <div class="co" style="display:inline-block;margin-top:14px;font:800 50px IN;color:${hi?'#0d0d0d':'#fff'};background:${hi?'#FFD84D':'transparent'};border-radius:12px;padding:4px 14px;opacity:0">${co}</div></div>`).join('')}</div>
 <div style="font:700 24px IN;color:#9aa3c7;margin:14px 0 0 6px">Source: OpenAI launch table</div></div>`};
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='h1')h=SV(G(4.0,`${RL('chatgpt',480,60,96)}${TX(300,260,'6.3',190,'#FFD84D','middle','v63')}${TX(480,235,'or',60,'#fff')}${TX(660,260,'7?',190,'#fff','middle','v7')}`),'top:300px')+W('USERS SAY IT FEELS LIKE 7','#fff',640,44,'',4.4);
 if(k==='old')h=W('OLD CHATGPT','#fff',200,54,'',7.1)+SV(G(7.6,`<g id="strip">${Array.from({length:9},(_,i)=>`<g class="fr" data-i="${i}" opacity="0"><rect x="${i*150-60}" y="70" width="120" height="160" rx="10" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="6"/>${I('photo',i*150,150,60,'#fff')}</g>`).join('')}</g>`),'top:250px')+W('VIDEO = STILL PHOTOS','#FFD84D',540,50,'wf',8.3)+SV(G(11.5,`${I('movie',300,200,120,'#fff')}${I('x',300,200,170,'#ff4b4b','x1')}${I('ear',660,200,120,'#fff')}${TX(660,340,'AUDIO → TEXT',46,'#fff','middle','atx')}`),'top:250px');
 if(k==='name')h=`<div class="a" id="intro" data-t="16.95" style="left:0;top:-80px;width:1080px;height:2000px;opacity:0;background:radial-gradient(ellipse 120% 40% at 50% 112%,#3a6ed8 0%,#0b1a3d 32%,#000 60%);overflow:hidden">
   <div style="position:absolute;left:-160px;right:-160px;top:1260px;height:1400px;border-radius:50%;background:radial-gradient(circle at 50% 0%,#1b2f5c,#000 60%);box-shadow:0 -8px 60px rgba(120,170,255,.7)"></div>
   ${Array.from({length:40},(_,i)=>`<div style="position:absolute;left:${(i*137)%1080}px;top:${(i*263)%1100+60}px;width:3px;height:3px;border-radius:50%;background:#fff;opacity:${.3+(i%5)*.12}"></div>`).join('')}
   <div id="itx" style="position:absolute;left:0;right:0;top:820px;text-align:center;font:600 54px IN;color:#fff;letter-spacing:.01em">Introducing GPT-6.3 Astra</div></div>`+
   `<div class="a" data-t="18.6" style="left:0;right:0;top:170px;text-align:center;font:800 64px IN;color:#fff;-webkit-text-stroke:12px #0d0d0d;paint-order:stroke fill;opacity:0"><span style="color:#FFD84D;font-size:150px;vertical-align:-18px">3</span> ways to use<br>GPT-6.3 Astra</div>`+CIRC(18.7,0,420);
 if(k==='uc1')h=SV(GLOBE(480,250,230),'top:120px')+NUM('01','SPEAKING PRACTICE',22.7)+`<div class="a" id="ph" data-t="25.95" style="left:300px;top:140px;width:480px;height:600px;opacity:0">${PH(ORB,'left:0;top:0;width:100%;height:100%')}</div>`+`<div class="a" data-t="30.4" style="left:0;right:0;top:770px;text-align:center;opacity:0"><span style="display:inline-block;background:#fff;color:#0d0d0d;font:800 40px IN;padding:12px 26px;border-radius:12px;border:5px solid #0d0d0d">Wait for #03 &gt;&gt;&gt;</span></div>`;
 if(k==='uc2')h=SV(GLOBE(480,250,230),'top:120px')+NUM('02','BUSINESS ANALYSIS',34.2)+SV(G(38.4,[['MONTH 1',.55],['MONTH 2',.8],['MONTH 3',.65]].map(([l,v],i)=>`<rect class="mbar" data-v="${v}" x="${210+i*200}" y="300" width="140" height="10" rx="10" fill="#FFD84D" stroke="#0d0d0d" stroke-width="6"/>${TX(280+i*200,350,l,32,'#fff')}`).join('')+`<g id="leak" opacity="0">${I('cash',480,70,90,'#ff4b4b','','rgba(13,13,13,.6)')}</g>`),'top:250px')+W('SALES + SUPPLIER BILLS','#fff',640,44,'',38.6)+W('WHERE THE MONEY GOES','#FFD84D',710,48,'',41.4);
 if(k==='uc3')h=SV(GLOBE(480,250,230),'top:120px')+NUM('03','3X USAGE',47.15)+`<div class="a" id="toast" data-t="49.6" style="left:170px;right:170px;top:560px;opacity:0;background:#2b2b2b;border-radius:20px;padding:22px 26px;display:flex;align-items:center;gap:20px;border:3px solid #0d0d0d;box-shadow:0 12px 30px rgba(0,0,0,.5)"><svg width="60" height="60" viewBox="-30 -30 60 60">${I('alert-triangle',0,0,48,'#FFD84D')}</svg><div style="font:700 34px/1.2 IN;color:#fff">You've reached your limit</div></div>`+SV(G(58.1,`${TX(480,230,'1×',210,'#fff','middle','cx')}${TX(480,320,'SAME PRICE (OPENAI)',38,'#FFD84D')}`),'top:430px');
 if(k==='code')h=W('CODING','#fff',190,60,'wc',60.3)+TBL(63.0);
 if(k==='cta')h=W('COMMENT','#fff',250,64,'',88.95)+`<div class="a" id="cb" data-t="89.5" style="left:0;right:0;top:340px;text-align:center;opacity:0"><span style="display:inline-block;background:#FFD84D;color:#0d0d0d;font:800 140px/1 IN;padding:18px 44px;border-radius:26px;border:6px solid #0d0d0d">ASTRA</span></div>`+W('GET THE FULL DETAILS','#fff',560,46,'',90.0)+W('FOLLOW · SHARE','#FFD84D',650,50,'',94.2);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25);
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.45));const o=q*out;
   if(e.tagName==='g'){e.setAttribute('opacity',o);e.style.transform=`translateY(${(1-q)*18}px)`;e.style.transformBox='fill-box'}
   else{e.style.opacity=o;e.style.transform=`translateY(${(1-q)*24}px)`}});

 {const hk=$('hook');if(hk)hk.style.opacity=k==='h1'?1-eo(p(s,3.7,.3)):'';}
 // globe spin (shared by #01 #02 #03); number + globe fade before the content
 {const gl=$('globe');if(gl){el.querySelectorAll('.mer').forEach(m=>{const i=+m.dataset.i;m.setAttribute('rx',Math.abs(Math.cos(s*.9+i*Math.PI/6))*230)});
   const nf={uc1:25.7,uc2:38.1,uc3:49.3}[k];const q=eo(p(s,a,.4))*(1-eo(p(s,nf,.3)));gl.parentNode.style.opacity=q;
   el.querySelectorAll('[data-t]').forEach(e=>{if(e.tagName!=='g'&&+e.dataset.t<a+.2)e.style.opacity=Math.min(+e.style.opacity,1-eo(p(s,nf,.3)))})}}
 if(k==='old'){el.querySelectorAll('.fr').forEach(f=>{const i=+f.dataset.i;f.setAttribute('opacity',cl((s-7.7-i*.12)/.2)*(1-eo(p(s,11.2,.3))))});const st=$('strip');if(st)st.setAttribute('transform',`translate(${-(s-7.6)*40},0)`);
   const wf=$('wf');if(wf)wf.style.opacity=Math.min(+wf.style.opacity,1-eo(p(s,11.2,.3)));
   const x1=$('x1');if(x1)x1.style.opacity=cl((s-12.1)/.2);const at=$('atx');if(at)at.setAttribute('opacity',cl((s-14.3)/.3))}
 if(k==='name'){const it=$('intro');if(it)it.style.opacity=Math.min(eo(p(s,16.95,.3)),1-eo(p(s,18.45,.3)));const tx=$('itx');if(tx)tx.style.letterSpacing=(0.01+0.05*eo(p(s,16.95,1.4)))+'em';
   el.querySelectorAll('.cc').forEach(cc=>{const i=+cc.dataset.i;const on=s>19.2+i*.35;cc.style.background=on?'#FFD84D':'#fff';cc.style.transform=`scale(${on?1.08:1})`})}
 if(k==='uc1'){const ph=$('ph');if(ph){ph.style.opacity=Math.min(eo(p(s,25.95,.4)),1-eo(p(s,30.2,.3)));ph.style.transform=`translateY(${(1-eo(p(s,25.95,.5)))*60}px)`}
   const o=$('orb');if(o)o.style.transform=`scale(${1+.08*Math.sin(s*6)+.05*Math.sin(s*11)})`;const pt=$('ptx');if(pt)pt.textContent=s<28.6?'Listening to your tone…':'Try slowing down here';}
 if(k==='uc2'){el.querySelectorAll(".mbar").forEach((r,i)=>{const hh=10+190*(+r.dataset.v)*eo(p(s,38.6+i*.25,.6));r.setAttribute('height',hh);r.setAttribute('y',300-hh)});const lk=$('leak');if(lk)lk.setAttribute('opacity',cl((s-41.5)/.3))}
 if(k==='uc3'){const t=$('toast');if(t){t.style.opacity=Math.min(eo(p(s,49.6,.3)),1-eo(p(s,57.9,.25)));t.style.transform=`translateY(${(1-eo(p(s,49.6,.4)))*-40}px)`}
   const e=$('cx');if(e){const q=eo(p(s,58.3,.8));e.textContent=(1+Math.round(2*q))+'×';e.setAttribute('fill',q>.99?'#FFD84D':'#fff')}}
 if(k==='code'){const wc=$('wc');if(wc)wc.style.opacity=Math.min(+wc.style.opacity,1-eo(p(s,62.8,.3)));
   el.querySelectorAll('.sc').forEach((e,i)=>{e.style.opacity=cl((s-(i===0?65.6:64.4))/.3)});
   el.querySelectorAll('.co').forEach((e,i)=>{e.style.opacity=cl((s-(i===0?77.6:72.6+i*.6))/.3)});
   el.querySelectorAll('.col').forEach((e,i)=>{if(i>0)e.style.opacity=s>77.6?.55:1})}
 if(k==='cta'){const e=$('cb');if(e){const q=eo(p(s,89.5,.5));e.style.transform=`scale(${.85+.15*q})`}}
}

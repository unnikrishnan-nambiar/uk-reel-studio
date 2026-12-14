// Instinct reel - WiFi template: full face, outline icons above the head, chest words, English subs, screenshot cards.
const BIG=[[0.9,2.25,'BANNED'],[2.6,4.1,'1 TRICK'],[10.6,12.7,'FREE ASSISTANT'],[17.0,19.5,'STUCK'],[23.6,26.7,'META RULE'],[30.4,32.15,'SCARED?'],[36.2,37.65,'1 MESSAGE'],[48.4,51.0,'BRAIN SAFE'],[55.2,57.4,'WHATSAPP'],[60.8,62.55,'FOLLOW'],[62.7,65.1,'SEND IT']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1330px';animWord(bt,s,g[0],g[1])}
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

// icon with a small label under it, popping in at t0 (WiFi style: outline icon, yellow accent disc)
const IL=(name,x,y,sz,t0,label,col='#fff',id='')=>`<g class="pop" data-t0="${t0}" opacity="0">${I(name,x,y,sz,col,id,'rgba(13,13,13,.55)')}${label?TX(x,y+sz*0.8,label,40,'#FFD84D','middle'):''}</g>`;
const CARD=(src,t0,t1,top,w)=>`<div class="a card" data-a="${t0}" data-b="${t1}" style="left:${(1080-w)/2}px;top:${top}px;width:${w}px;opacity:0;border-radius:22px;overflow:hidden;border:5px solid #0d0d0d;box-shadow:0 14px 40px rgba(0,0,0,.45)"><img src="${src}" style="display:block;width:100%"></div>`;
const NEWS=(t0,top,outlet,date,head,mark,extra='',id='',rot=-1.5)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="box-sizing:border-box;left:70px;width:940px;top:${top}px;background:#fbfaf6;border-radius:6px;padding:26px 34px 30px;box-shadow:0 0 0 2px #0d0d0d,0 22px 50px rgba(0,0,0,.55);transform-origin:center;rotate:${rot}deg;opacity:0">
<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #111;padding-bottom:10px;margin-bottom:16px"><span style="font:900 34px Georgia,'DejaVu Serif',serif;letter-spacing:.06em;color:#111;text-transform:uppercase">${outlet}</span><span style="font:600 24px IN;color:#666">${date}</span></div>
<div style="font:800 46px/1.18 Georgia,'DejaVu Serif',serif;color:#111">${head.replace(mark,`<span style="background:linear-gradient(transparent 52%,#FFD84D 52%)">${mark}</span>`)}</div>${extra}</div>`;
const ILOGO=(x,y,sz,t0,label,id='')=>`<g class="pop" data-t0="${t0}" opacity="0"><g ${id?`id="${id}"`:''} style="transform-box:fill-box;transform-origin:center"><image href="instinct_logo.png" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}"/></g>${label?TX(x,y+sz*0.8,label,40,'#FFD84D','middle'):''}</g>`;
const SVI=(inner,sty,id)=>SV(inner,sty).replace('<svg ',`<svg id="${id}" `);
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 {const sb=$('sub');if(sb)sb.style.top='1510px';}
 if(k==='uses')h=SV(IL('plane',230,210,192,4.9,'FLIGHTS')+IL('bell-ringing',480,210,192,5.9,'REMINDERS')+IL('checklist',730,210,192,6.7,'TASKS'),'top:90px');
 if(k==='free')h=SV(IL('brand-whatsapp',330,210,240,8.3,'WHATSAPP','#fff')+`<g class="pop" data-t0="9.0" opacity="0">${TX(480,240,'+',110,'#fff')}</g>`+ILOGO(630,210,220,9.4,'INSTINCT'),'top:90px')+W('PERSONAL ASSISTANT','#fff',520,44,'',11.0);
 if(k==='stuck')h=SV(`<g class="pop" data-t0="16.4" opacity="0">${I('message-circle',480,210,270,'#fff','','rgba(13,13,13,.55)')}${TX(480,240,'…',130,'#fff','middle','dots')}</g><g class="pop" data-t0="17.3" opacity="0">${I('x',640,90,130,'#ff4b4b','','rgba(13,13,13,.6)')}</g>`,'top:90px')+W('NO REPLY','#ff4b4b',520,48,'',17.4);
 if(k==='posts')h=NEWS(19.8,40,'Beebom','Dec 2026','Meta Will Block Instinct AI Assistant on WhatsApp in India from December 14','Block Instinct','','',-1.5)+NEWS(20.6,340,'TechCrunch','10 Dec 2026','AI agent Instinct rolls out its own app ahead of WhatsApp removal','WhatsApp removal','','',1.5);
 if(k==='rule')h=SV(IL('brand-whatsapp',330,210,224,22.4,'','#fff')+ILOGO(630,210,206,22.9,'')+`<g class="pop" data-t0="24.0" opacity="0">${I('ban',630,210,320,'#ff4b4b','ban1')}</g>`,'top:90px')+W('NO FULL AI ASSISTANTS','#fff',500,44,'',24.2);
 if(k==='why')h=W('THEIR OWN PRODUCT?','#fff',260,54,'',27.6)+W('OR SCARED OF INSTINCT?','#FFD84D',380,54,'',30.1);
 if(k==='trick')h=SV(ILOGO(480,210,250,32.9,'','rb')+`<g class="pop" data-t0="34.0" opacity="0">${I('check',650,90,120,'#7ee08a','','rgba(13,13,13,.6)')}</g>`,'top:90px')+W('THE TRICK IS INSIDE','#fff',520,46,'',34.0);
 if(k==='move')h=`<div class="a card" data-a="36.15" data-b="37.7" style="left:240px;top:250px;width:600px;opacity:0;background:#fff;border:5px solid #0d0d0d;border-radius:30px;padding:26px 30px;font:800 54px IN;color:#0d0d0d;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.4)">1 message <span style="display:inline-block;background:#0d0d0d;color:#0d0d0d;border-radius:10px;padding:0 14px;filter:blur(1px)">██████</span></div>`+
   SVI(IL('brand-apple',300,210,208,37.8,'IPHONE')+`<g class="pop" data-t0="38.4" opacity="0">${I('arrow-right',480,210,110,'#fff')}</g>`+IL('message-circle',660,210,208,38.8,'MESSAGES','#FFD84D'),'top:90px','m1')+
   SVI(IL('brand-android',225,210,192,40.2,'ANDROID')+`<g class="pop" data-t0="40.8" opacity="0">${I('arrow-right',395,210,90,'#fff')}</g>`+IL('brand-telegram',575,210,192,41.2,'TELEGRAM','#FFD84D')+IL('lock',790,210,192,41.8,'SIGNAL','#FFD84D'),'top:90px','m2')+
   SVI(IL('brand-android',380,210,208,43.5,'')+`<g class="pop" data-t0="44.0" opacity="0">${I('arrow-right',505,210,100,'#fff')}</g>`+IL('message',630,210,208,44.3,''),'top:90px','m3')+W('COMING SOON','#FFD84D',520,46,'cs',44.6);
 if(k==='safe')h=SV(IL('checklist',330,210,240,46.6,'TASKS','#fff')+IL('brain',630,210,240,48.4,'BRAIN','#FFD84D')+`<g class="pop" data-t0="49.0" opacity="0">${I('shield-check',780,90,130,'#7ee08a','','rgba(13,13,13,.6)')}</g>`,'top:90px');
 if(k==='cta')h=W('COMMENT','#fff',230,60,'',51.8)+`<div class="a" id="kw" data-t="52.4" style="left:0;right:0;top:320px;text-align:center;opacity:0"><span style="display:inline-block;background:#FFD84D;color:#0d0d0d;font:800 118px/1 IN;padding:16px 40px;border-radius:24px;border:6px solid #0d0d0d">WHATSAPP</span></div>`+W('GET THE MESSAGE + FULL GUIDE IN DM','#fff',500,38,'',55.3);
 if(k==='end')h=CARD('heads_up.jpg',57.85,60.75,60,470)+SVI(IL('user-plus',360,210,240,60.85,'FOLLOW','#fff')+IL('send',620,210,240,62.65,'SEND','#FFD84D'),'top:90px','fs');
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25);
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.45));e.style.opacity=q*out;e.style.transform=`translateY(${(1-q)*24}px)`});
 el.querySelectorAll('.card').forEach(e=>{const A=+e.dataset.a,B=+e.dataset.b;const q=eo(p(s,A,.35))*(1-eo(p(s,B-.3,.3)));e.style.opacity=q;e.style.transform=`translateY(${(1-eo(p(s,A,.45)))*40}px) scale(${.94+.06*eo(p(s,A,.45))})`});
 el.querySelectorAll('.pop').forEach(g=>{const t0=+g.dataset.t0;const q=eo(p(s,t0,.35));g.setAttribute('opacity',q*out);g.setAttribute('transform',`translate(0,${(1-q)*20})`)});
 {const hk=$('hook');if(hk)hk.style.opacity=k==='h1'?1-eo(p(s,3.85,.3)):'';}
 if(k==='stuck'){const d=$('dots');if(d)d.setAttribute('opacity',.4+.6*Math.abs(Math.sin(s*4)))}
 if(k==='trick'){const r=$('rb');if(r)r.style.transform=`translateX(${Math.sin(s*3)*8}px)`}
 if(k==='move'){const set=(id,a0,a1)=>{const e=$(id);if(e)e.style.opacity=eo(p(s,a0,.3))*(1-eo(p(s,a1,.3)))};set('m1',37.7,39.9);set('m2',40.1,43.2);set('m3',43.4,46.3);
   const cs=$('cs');if(cs)cs.style.opacity=Math.min(+cs.style.opacity,eo(p(s,44.6,.3)))}
 if(k==='end'){const f=$('fs');if(f)f.style.opacity=eo(p(s,60.8,.3))}
 if(k==='cta'){const e=$('kw');if(e){const q=eo(p(s,52.4,.5));e.style.transform=`scale(${.85+.15*q})`}}
}

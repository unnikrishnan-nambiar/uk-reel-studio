// LAPTOP27: one picture carries the idea. A real-size fridge stands beside him, then the same fridge becomes the laptop's memory.
const Y='#FFD84D',R='#ff4b72',G='#45dd6c',W='#fff',B='#6cc7ff',O='#ff9a3d';
const BIG=[[3.4,4.8,'AI IS HERE',Y],[6.2,8.46,'NEEDS 1 THING',Y],[9.6,11.3,'AT THE SHOP',Y],[12.95,14.3,'GOOD RAM',Y],[14.85,15.97,'GOOD STORAGE',Y],[17.2,18.48,'RUNS GREAT',G],[18.5,19.34,'BUY IT',G],[20.4,22.18,'THEN YOU RUN AI',Y],[24.12,25.96,'STUCK',R],
 [26.75,27.95,'BAD LAPTOP?',R],[28.4,30.76,'GOOD LAPTOP',G],[31.35,32.84,'1 THING MISSING',R],
 [35.9,37.74,'THINK OF A FRIDGE',Y],[39.55,40.8,'FREEZER ON TOP',Y],[40.95,42.6,'FRIDGE BELOW',Y],[43.0,44.4,'EXTRA FOOD',Y],[44.5,45.85,'USE THE FREEZER?',Y],[45.92,46.4,'NO',R],
 [47.0,48.35,'SAME IN A LAPTOP',Y],[48.45,50.5,'RAM: DAILY APPS',Y],[50.75,53.76,'VRAM: GAMES + AI',Y],[55.4,56.95,'AI NEEDS MORE',Y],[57.5,59.45,'USE EMPTY RAM?',Y],[59.5,59.86,'NO',R],[67.2,68.4,'AI TAKES THE REST',G],[68.45,69.38,"THAT'S THE IDEA",Y],[70.1,71.2,'WINDOWS TOO',Y],[74.2,77.0,'MY LAPTOP LIST',Y],[80.3,83.43,'SEND IT',Y]];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}
 setWord(bt,g[2],g[2].length>14?122:g[2].length>8?142:156,940);bt.style.top='1212px';[...bt.children].forEach(x=>x.style.backgroundImage=`linear-gradient(${g[3]},${g[3]})`);animWord(bt,s,g[0],g[1])}
const LN=(d,col,w,ex='')=>`<g><path d="${d}" fill="none" stroke="#0d0d0d" stroke-width="${w+12}" stroke-linecap="round" stroke-linejoin="round" ${ex}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/></g>`;
const FULL=inner=>`<svg class="a" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35))" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;
const T=(x,y,t,sz,col=W,an='middle',f='IN')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-family="${f}" font-weight="${f==='AN'?400:800}" font-size="${sz}" ${f==='AN'?'letter-spacing=".01em"':'letter-spacing="-.02em"'} fill="${col}" paint-order="stroke" stroke="#0d0d0d" stroke-width="${Math.max(9,sz/6)}" stroke-linejoin="round">${t}</text>`;
const IK=(n,x,y,sz,col,fill='none')=>`<g transform="translate(${x-sz/2},${y-sz/2}) scale(${sz/24})" stroke-linecap="round" stroke-linejoin="round"><g fill="none" stroke="#0d0d0d" stroke-width="${1.7+300/sz>5?5:1.7+300/sz}">${TI[n]}</g><g fill="${fill}" stroke="${col}" stroke-width="1.8">${TI[n]}</g></g>`;
const P=(t0,inner,t1='')=>`<g class="pop" data-t0="${t0}" data-t1="${t1}" opacity="0">${inner}</g>`;
const AR=(x0,x1,y,t0,col=W)=>`<g class="arw" data-t0="${t0}" data-x0="${x0}" opacity="0">${LN(`M${x0} ${y} H${x1} M${x1-34} ${y-34} L${x1} ${y} L${x1-34} ${y+34}`,col,13)}</g>`;
const NO=(x,y,k=1)=>LN(`M${x-45*k} ${y-45*k} L${x+45*k} ${y+45*k} M${x+45*k} ${y-45*k} L${x-45*k} ${y+45*k}`,R,20*k);
const OK=(x,y,k=1)=>LN(`M${x-40*k} ${y} l${28*k} ${30*k} l${58*k} ${-68*k}`,G,18*k);
const lg=(n,x,y,z,bg='#fff')=>`<rect x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" rx="${z*.25}" fill="${bg}" stroke="#0d0d0d" stroke-width="8"/><g transform="translate(${x-z*.32},${y-z*.32}) scale(${z*.64/24})"><path d="${LG[n].d}" fill="${bg==='#0b0b0b'?'#fff':'#'+LG[n].hex.replace('#','')}"/></g>`;
// a big outlined laptop; inner = what is on its screen (screen centre x,y)
const LAP=(x,y,k,inner='',col=W)=>`<g transform="translate(${x},${y}) scale(${k})"><rect x="-190" y="-130" width="380" height="240" rx="22" fill="rgba(13,13,15,.72)" stroke="#0d0d0d" stroke-width="24"/><rect x="-190" y="-130" width="380" height="240" rx="22" fill="none" stroke="${col}" stroke-width="12"/>${LN('M-245 146 H245',col,14)}${inner}</g>`;
const AIT=(x,y,w,h,q=1)=>`<g><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="24" fill="${Y}" stroke="#0d0d0d" stroke-width="9"/><text x="${x}" y="${y+Math.min(w,h)*.19}" text-anchor="middle" font-family="IN" font-weight="800" letter-spacing="-.03em" font-size="${Math.min(w,h)*.55}" fill="#0d0d0d">AI</text></g>`;
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};           // smooth in-out
const spr=x=>{x=Math.max(0,x);return x>=1.6?1:1-Math.exp(-6*x)*Math.cos(9*x)};  // soft spring settle
const mix=(a,b,q)=>a+(b-a)*q;
// ---------- the cabinet: fridge -> laptop memory, redrawn every frame from the time ----------
const CX=26,CW=296,CT=196,MID=448,CB=900,cc=CX+CW/2;
const it=(n,x,y,z,col,s,t0,t1=1e9)=>{const q=(s-t0)/.45;if(q<=0||s>=t1)return '';const k=spr(q)*(1-io(p(s,t1-.22,.22)));return `<g transform="translate(${x},${y}) scale(${Math.max(.001,k)}) translate(${-x},${-y})">${typeof n==='string'?IK(n,x,y,z,col):n(x,y,z)}</g>`};
function CAB(s){const lap=s>46.6,uni=s>65.5;let o='',xx='';
 const inQ=uni?1:io(p(s,35.62,.7)),wob=(!lap&&s>45.35&&s<46.1)?Math.sin((s-45.35)*40)*5*(1-p(s,45.35,.7)):0;const dx=mix(-420,0,inQ)+wob;
 const sw=io(p(s,46.95,.55));                                   // fridge flips into memory
 const br=uni?io(p(s,66.55,.55)):0;                             // the wall goes
 const topc=lap?Y:B,botc=lap?B:G;
 o+=`<rect x="${CX}" y="${CT}" width="${CW}" height="${CB-CT}" rx="40" fill="rgba(14,18,26,.80)" stroke="#0d0d0d" stroke-width="26"/>`;
 // soft inner light
 o+=`<rect x="${CX+10}" y="${CT+10}" width="${CW-20}" height="${MID-CT-14}" rx="30" fill="${topc}" opacity="${(lap?.10:.20)*(1-br)}"/><rect x="${CX+10}" y="${MID+6}" width="${CW-20}" height="${CB-MID-16}" rx="30" fill="${botc}" opacity="${.10*(1-br)}"/><rect x="${CX+10}" y="${CT+10}" width="${CW-20}" height="${CB-CT-20}" rx="30" fill="${G}" opacity="${.16*br}"/>`;
 if(!lap)o+=LN(`M${CX+22} 676 H${CX+CW-22}`,'rgba(255,255,255,.55)',4);
 // names of the two rooms
 const nm=(t,y,c,t0)=>s>=t0?`<g opacity="${eo(p(s,t0,.3))}">${T(cc,y,t,44,c)}</g>`:'';
 if(!lap){o+=nm('FREEZER',262,B,39.75)+nm('FRIDGE',530,W,40.95)}
 else if(!uni){o+=nm('VRAM',262,Y,52.95)+(s<52.95&&s>=51.6?nm('GRAPHICS',262,Y,51.6):'')+nm('RAM',530,B,49.75)}
 else o+=(br<.5?nm('VRAM',262,Y,60)+nm('RAM',530,B,60):'')+(br>=.5?`<g opacity="${cl((br-.5)*2)}">${T(cc,262,'ONE SPACE',44,G)}</g>`:'');
 // food
 if(!lap){o+=it('meat',cc-66,352,104,'#ff8aa0',s,40.2)+it('fish',cc+68,352,100,B,s,40.4);
  o+=it('milk',cc-84,602,92,W,s,41.35)+it('carrot',cc+6,602,92,O,s,41.6)+it('apple',cc+92,602,84,R,s,41.85);
  o+=it('soup',cc-84,770,100,O,s,42.95)+it('salad',cc+8,770,100,G,s,43.25)+it('cheese',cc+94,770,88,Y,s,43.55);
  // one more pot: tries the freezer, hits the wall, falls back
  if(s>43.95){const t=s;const x=cc+18;let y=mix(980,850,spr((t-43.95)/.5)),k=1;
   if(t>44.6){const u=(t-44.6)/.75;y=u<1?mix(850,520,io(u)):mix(520,846,Math.min(1,Math.pow((t-45.35)/.42,1.6)))}
   o+=IK('soup',x,y,118,Y)}
  if(s>45.9)xx+=`<g transform="translate(${cc},${MID}) scale(${spr((s-45.9)/.4)}) translate(${-cc},${-MID})">${NO(cc,MID,.8)}</g>`}
 else if(!uni){
  const g=s<55.6;                         // apps
  const go=s>57.0?io(p(s,57.0,.5)):0;       // RAM is mostly empty
  o+=it((x,y,z)=>lg('googlechrome',x,y,z),cc-88,622,84,'',s,48.35)+it((x,y,z)=>lg('whatsapp',x,y,z),cc+4,622,84,'',s,48.8)+it((x,y,z)=>`<rect x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" rx="${z*.25}" fill="#2b579a" stroke="#0d0d0d" stroke-width="8"/><text x="${x}" y="${y+z*.2}" text-anchor="middle" font-family="IN" font-weight="800" font-size="${z*.58}" fill="#fff">W</text>`,cc+94,622,84,'',s,49.25);
  o+=it('device-gamepad-2',cc-68,362,112,W,s,50.7,55.7);
  if(s>=51.15){const gr=io(p(s,55.75,.75)),q=spr((s-51.15)/.45);let w=mix(104,CW-44,gr),h=mix(104,150,gr),x=mix(cc+70,cc,gr),y=mix(362,356,gr);
   const sh=(s>56.4&&s<57)||(s>58.75&&s<59.4)?Math.sin(s*55)*5:0;const push=s>58.3?(s<58.85?io(p(s,58.3,.5))*26:26*(1-io(p(s,59.2,.3)))):0;
   o+=`<g transform="translate(${x+sh},${y+push}) scale(${q}) translate(${-x},${-y})">${AIT(x,y,w,h)}</g>`}
  if(go>0){o+=`<g opacity="${go}"><rect x="${CX+30}" y="706" width="${CW-60}" height="156" rx="24" fill="none" stroke="#0d0d0d" stroke-width="14"/><rect x="${CX+30}" y="706" width="${CW-60}" height="156" rx="24" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="20 16" stroke-dashoffset="${-s*30}"/>${T(cc,802,'EMPTY',50,W)}</g>`}
  if(s>59.45)xx+=`<g transform="translate(${cc},${MID}) scale(${spr((s-59.45)/.35)}) translate(${-cc},${-MID})">${NO(cc,MID,.8)}</g>`}
 else{const gq=io(p(s,67.0,.8)),e=spr((s-67.0)/.9);const h=mix(150,404,s<67?0:e),y=mix(356,CT+96+h/2,s<67?0:cl(e*1.2));
  o+=AIT(cc,mix(356,CT+92+h/2,s<67?0:e),CW-44,h);
  const ay=mix(622,800,gq);o+=lg('googlechrome',cc-88,ay,84)+lg('whatsapp',cc+4,ay,84)+`<g><rect x="${cc+52}" y="${ay-42}" width="84" height="84" rx="21" fill="#2b579a" stroke="#0d0d0d" stroke-width="8"/><text x="${cc+94}" y="${ay+17}" text-anchor="middle" font-family="IN" font-weight="800" font-size="49" fill="#fff">W</text></g>`}
 // outer frame + wall
 o+=`<rect x="${CX}" y="${CT}" width="${CW}" height="${CB-CT}" rx="40" fill="none" stroke="${br>.5?G:'#fff'}" stroke-width="12"/>`;
 const wc=(s>45.35&&s<46.4)||(s>58.8&&s<59.9)||(uni)?R:W;
 if(br<=0)o+=LN(`M${CX+8} ${MID} H${CX+CW-8}`,wc,12);
 else if(br<1||s<68){const u=Math.max(0,s-66.6);for(let i=0;i<6;i++){const x=CX+26+i*49,v=(i-2.5)*70;o+=`<g transform="translate(${x+v*u},${MID-160*u+900*u*u}) rotate(${(i%2?1:-1)*320*u})" opacity="${cl(1-(u-.5)/.4)}">${LN('M-14 0 H14',R,14)}</g>`}}
 o+=xx;if(!lap){const h=o;o+=LN(`M${CX+CW+2} 300 V372`,W,10)+LN(`M${CX+CW+2} 520 V640`,W,10)}
 return `<g transform="translate(${dx},0)">${o}</g>`}
const LAPLAB=s=>s>46.95?`<g opacity="${eo(p(s,46.95,.35))}">${LAP(700,320,.78,`${LN('M-60 -70 H60 V60 H-60 Z M-60 -18 H60',s>65.5&&s>66.9?G:Y,9)}`)}${T(700,505,s>59.4&&s<60?'TOO SLOW':'INSIDE YOUR LAPTOP',s>59.4&&s<60?64:44,s>59.4&&s<60?R:W)}</g>`:'';
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 {const x=$('sub');x.style.fontSize='41px';x.style.top='1390px';x.style.left='46px';x.style.right='46px'}
 if(k.startsWith('cab')){$('fade').style.opacity=1;el.dataset.k='cab';const uq=k==='cab5'?1:1;const out=(k==='cab4'||k==='cab5')?1-io(p(s,b-.14,.14)):1;const inn=k==='cab5'?io(p(s,a,.25)):1;
  el.innerHTML=`<div style="opacity:${out*inn}">${FULL(CAB(s)+LAPLAB(s))}</div>`;return}
 if(k==='h1')h=FULL(T(540,232,"Don't buy a laptop",84,W)+T(540,468,'IN 2027',214,Y,'middle','AN')+T(540,566,'until you know this 1 thing.',62,W));
 if(k==='ai')h=FULL(P(3.35,lg('openai',250,300,170,'#0b0b0b')+T(250,440,'ChatGPT',42,W))+P(4.05,lg('claude',470,300,170)+T(470,440,'Claude',42,W))+AR(590,690,300,4.9)+P(5.3,LAP(860,310,.62)+T(860,470,'YOUR LAPTOP',38,W))+P(6.2,`<text x="860" y="352" text-anchor="middle" font-family="AN" font-size="150" fill="${Y}" stroke="#0d0d0d" stroke-width="16" paint-order="stroke">?</text>`));
 if(k==='shop')h=FULL(P(9.45,IK('building-store',540,330,300,W),11.35)+P(11.4,LAP(540,330,.86))+P(12.95,OK(205,300,1.1)+T(205,430,'RAM',62,W))+P(14.85,OK(880,300,1.1)+T(885,430,'STORAGE',50,W)));
 if(k==='sell')h=FULL(P(16.25,IK('user',250,330,220,W)+T(250,490,'SHOPKEEPER',38,W))+P(17.2,`<path d="M400 210 h560 a34 34 0 0 1 34 34 v150 a34 34 0 0 1 -34 34 h-500 l-70 46 l14 -80 v-150 a34 34 0 0 1 34 -34z" fill="#fff" stroke="#0d0d0d" stroke-width="10" stroke-linejoin="round"/><text x="692" y="338" text-anchor="middle" font-family="IN" font-weight="800" letter-spacing="-.03em" font-size="54" fill="#0d0d0d">“Runs everything!”</text>`));
 if(k==='home')h=FULL(P(19.4,IK('home',230,330,230,W))+AR(385,500,330,20.0)+P(20.2,LAP(760,320,1.0,''))+P(21.25,AIT(760,310,150,130)));
 if(k==='stuck')h=FULL(LAP(540,340,1.12,'',s>24.1?R:W)+`<g id="stuckai"></g><g id="spin"></g>`);
 if(k==='fault')h=FULL(P(26.45,LAP(540,340,1.12,`<text x="0" y="62" text-anchor="middle" font-family="AN" font-size="190" fill="${R}">?</text>`)));
 if(k==='good')h=FULL(P(28.3,LAP(540,340,1.12))+P(28.75,OK(540,330,1.7)));
 if(k==='miss')h=FULL(P(31.2,LAP(540,340,1.12))+P(31.85,`<rect x="450" y="250" width="180" height="150" rx="24" fill="none" stroke="#0d0d0d" stroke-width="18"/><rect id="dash" x="450" y="250" width="180" height="150" rx="24" fill="none" stroke="${R}" stroke-width="9" stroke-dasharray="26 18"/>`+`<text x="540" y="372" text-anchor="middle" font-family="AN" font-size="120" fill="${R}">?</text>`));
 if(k==='um')h=FULL(`<g id="um"></g>`);
 if(k==='mac')h=FULL(P(61.35,`<text id="yr" x="540" y="380" text-anchor="middle" font-family="AN" font-size="270" letter-spacing=".01em" fill="${Y}" stroke="#0d0d0d" stroke-width="34" paint-order="stroke" stroke-linejoin="round">2020</text>`,62.95)+P(62.35,lg('apple',540,490,130),62.95)+P(63.2,LAP(540,320,1.1,`<g transform="translate(-62,-78) scale(5.2)"><path d="${LG.apple.d}" fill="#fff"/></g>`))+P(64.0,T(540,560,'UNIFIED MEMORY',74,Y)));
 if(k==='win')h=FULL(P(69.8,LAP(290,320,.92,`<g transform="translate(-58,-72) scale(4.8)"><path d="${LG.apple.d}" fill="#fff"/></g>`)+OK(290,545,1))+P(70.15,LAP(790,320,.92,[[-54,-60],[4,-60],[-54,-2],[4,-2]].map(([x,y])=>`<rect x="${x}" y="${y}" width="50" height="50" fill="#38b6ff"/>`).join('')))+P(71.3,OK(660,540,.8)+T(850,560,'some models',46,W)));
 if(k==='list')h=FULL([0,1,2].map(i=>P(74.2+i*.32,`<g>${LAP(250+i*290,320,.52)}</g>`+`<text x="${250+i*290}" y="352" text-anchor="middle" font-family="AN" font-size="110" fill="${Y}">${i+1}</text>`)).join('')+P(75.6,T(540,520,'READY FOR AI',66,W)));
 if(k==='cta')h=FULL(P(77.15,T(540,236,'COMMENT',74,W))+P(78.2,T(540,474,'LAPTOP27',206,Y,'middle','AN'))+P(79.1,T(540,572,'I will send you the list',48,W)));
 if(k==='fs')h=FULL(P(80.2,`<g id="pl"><g transform="translate(415,205) scale(10.5)"><path d="M3 11 L21 3 L14 21 L11 13 Z" fill="${Y}" stroke="#0d0d0d" stroke-width="1.6" stroke-linejoin="round"/></g></g>`)+P(80.9,T(540,540,'to a friend buying a laptop',58,W)));
 if(el.dataset.k!==k+a+(k==='stuck'?s>24.1:'')){el.dataset.k=k+a+(k==='stuck'?s>24.1:'');el.innerHTML=h}
 const out=k==='fs'?1:1-io((s-(b-.16))/.16);
 el.querySelectorAll('.pop').forEach(g=>{const t0=+g.dataset.t0,u=(s-t0)/.5,t1=g.dataset.t1?1-io(p(s,+g.dataset.t1-.2,.2)):1;g.setAttribute('opacity',eo(cl(u*3))*out*t1);let bb=g._c;if(!bb){const r=g.getBBox();bb=g._c=[r.x+r.width/2,r.y+r.height/2]}const sc=.72+.28*spr(u),dy=(1-eo(cl(u*1.4)))*46;g.setAttribute('transform',`translate(${bb[0]*(1-sc)},${bb[1]*(1-sc)+dy}) scale(${sc})`)});
 el.querySelectorAll('.arw').forEach(g=>{const q=io(p(s,+g.dataset.t0,.45)),x0=+g.dataset.x0;g.setAttribute('opacity',out*(q>0?1:0));g.setAttribute('transform',`translate(${x0*(1-q)},0) scale(${Math.max(q,.001)},1)`)});
 if(k==='h1'){el.firstElementChild.style.opacity=out}
 if(k==='ai'){}
 if(k==='stuck'){const st=s>24.1,q=io(p(s,22.6,1.3)),w=mix(150,330,st?1:q),hh=mix(130,190,st?1:q),j=s>23.6&&s<25.34?Math.sin(s*60)*4:0;$('stuckai').innerHTML=AIT(540+j,326,w,hh);
  const sq=eo(p(s,24.12,.25));$('spin').innerHTML=s>24.12?`<g opacity="${sq}"><circle cx="540" cy="326" r="74" fill="rgba(13,13,15,.86)" stroke="#0d0d0d" stroke-width="8"/><g transform="rotate(${s*300} 540 326)"><circle cx="540" cy="326" r="46" fill="none" stroke="${R}" stroke-width="16" stroke-linecap="round" stroke-dasharray="190 100"/></g></g>`:'';
  el.firstElementChild.style.opacity=out}
 if(k==='miss'&&$('dash'))$('dash').setAttribute('stroke-dashoffset',-s*40);
 if(k==='um'){const q=(s-34.42)/.55,e=spr(q),o1=eo(cl(q*3));$('um').innerHTML=s<34.42?`<g opacity="${eo(p(s,33.25,.3))}">${LAP(540,340,1.12,`<rect x="-90" y="-85" width="180" height="150" rx="24" fill="none" stroke="${Y}" stroke-width="9" stroke-dasharray="26 18" stroke-dashoffset="${-s*60}"/>`)}</g>`:`<g opacity="${o1*out}" transform="translate(540,390) scale(${1.5-.5*e}) translate(-540,-390)">${T(540,360,'UNIFIED',214,Y,'middle','AN')}${T(540,570,'MEMORY',214,Y,'middle','AN')}</g>`}
 if(k==='mac'&&$('yr'))$('yr').textContent=Math.round(mix(2010,2020,io(p(s,61.35,.8))));
 if(k==='fs'){const f=Math.max(0,s-82.7);$('pl').setAttribute('transform',`translate(${f*f*1500},${-f*f*520})`)}
}

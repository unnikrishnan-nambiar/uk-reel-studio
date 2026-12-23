// FDE reel v2 - true WiFi template: full face throughout, large outline animations floating over the top (no cards),
// big Inter chest word on every beat, hook in ONE black box.
const Y='#FFD84D',R='#ff4b72',G='#45dd6c',W='#fff';
// chest words: [from, to, text, colour]
const BIG=[[1.0,3.57,'WHAT NOW?',Y],[3.7,5.74,'MY SESSION',Y],[5.95,7.53,'IN SECONDS',Y],[8.0,10.54,'NEXT?',Y],[11.0,12.2,'YEARS',Y],[12.3,14.69,'LEARNED',Y],[15.1,17.41,'AI DOES IT',Y],
 [17.95,19.3,'OVER?',R],[19.38,20.02,'NO.',G],[20.2,21.9,'ONLY TYPING',Y],[21.95,23.05,'AI CODES',Y],[23.5,24.55,'WHAT TO BUILD',Y],[24.7,26.11,'MAKE IT WORK',Y],[26.4,28.1,'IN DEMAND',Y],
 [28.7,30.35,'NEW PLACE',Y],[30.45,31.99,'NEW ROLES',Y],[34.2,35.3,'FDE',Y],[35.5,38.04,'NOT TRENDING',Y],[38.8,39.95,'LAST YEAR',Y],[40.05,42.01,'19X JOBS',Y],
 [42.5,44.75,'EXPERTS',Y],[44.9,47.68,'STUCK WITH AI',R],[48.1,50.4,'THE GAP',R],[50.5,52.8,'FDE FIXES IT',Y],[54.0,55.8,'GOES THERE',Y],[55.9,58.21,'BUILDS IT',Y],
 [59.2,62.1,'PROGRAMMERS',Y],[62.25,64.71,'CAN CODE',Y],[65.1,66.5,'YOU CODE?',Y],[66.6,69.05,'EASY SWITCH',Y],[69.15,70.91,'ADD DOMAIN',Y],[71.9,74.95,'SOLUTIONS',Y],[75.05,76.78,'CUSTOM BUILT',Y],
 [77.1,79.25,'CLAUDE COURSE',Y],[79.35,80.55,'THIS WEEK',Y],[80.75,82.48,'FREE',Y],[83.2,84.75,'WANT LINKS?',Y],[84.85,86.8,'COMMENT FDE',Y],[86.95,88.2,'CODER FRIEND',Y],[88.35,90.2,'TENSION?',R],[90.3,91.85,'SEND IT',Y]];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}
 setWord(bt,g[2],g[2].length>9?112:136,900);bt.style.top='1254px';[...bt.children].forEach(sp=>sp.style.backgroundImage=`linear-gradient(${g[3]},${g[3]})`);animWord(bt,s,g[0],g[1])}
const LN=(d,col,w,id='',ex='')=>`<g ${id?`id="${id}"`:''} style="transform-box:fill-box;transform-origin:center"><path d="${d}" fill="none" stroke="#0d0d0d" stroke-width="${w+12}" stroke-linecap="round" stroke-linejoin="round" ${ex}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/></g>`;
const V=inner=>`<svg class="a" style="left:60px;top:175px;overflow:visible;filter:drop-shadow(0 8px 16px rgba(0,0,0,.4))" width="960" height="440" viewBox="0 0 960 440">${inner}</svg>`;
const P=(t0,inner,t1='')=>`<g class="pop" data-t0="${t0}" data-t1="${t1}" opacity="0">${inner}</g>`;
// big bare outline icon (no disc), thick black outline like the WiFi router/houses
const IK=(n,x,y,sz,col)=>`<g transform="translate(${x-sz/2},${y-sz/2}) scale(${sz/24})" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0d0d0d" stroke-width="${1.7+300/sz}">${TI[n]}</g><g stroke="${col}" stroke-width="1.7">${TI[n]}</g></g>`;
const IT=(n,x,y,sz,t0,lab,col=W,lc=Y,t1='')=>P(t0,IK(n,x,y,sz,col)+(lab?TX(x,y+sz/2+48,lab,38,lc):''),t1);
const LT=(n,x,y,sz,t0,lab)=>P(t0,LO(n,x,y,sz)+TX(x,y+sz/2+50,lab,38,W));
const AR=(x0,x1,y,t0,col=W)=>`<g class="arw" data-t0="${t0}" data-x0="${x0}" opacity="0">${LN(`M${x0} ${y} H${x1} M${x1-34} ${y-34} L${x1} ${y} L${x1-34} ${y+34}`,col,13)}</g>`;
const CNT=(x,y,sz,col,t0,d,to,pre='',suf='')=>P(t0,`<text class="cnt" data-t0="${t0}" data-d="${d}" data-to="${to}" data-pre="${pre}" data-suf="${suf}" x="${x}" y="${y}" text-anchor="middle" font-family="IN" font-weight="800" letter-spacing="-.03em" font-size="${sz}" fill="${col}" paint-order="stroke" stroke="#0d0d0d" stroke-width="${sz/6}" stroke-linejoin="round">0</text>`);
const CODE=[['def ','build','(idea):'],['  app = ','AI','.write(idea)'],['  return ','app','']];
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 {const sb=$('sub');sb.style.fontSize='43px';sb.style.top='1392px';sb.style.left='50px';sb.style.right='50px'}
 if(k==='h1'){const HV=window.HV||new URLSearchParams(location.search).get('hv')||'A';
  if(HV==='A')h=V(P(0,TX(480,95,'Coding is dead,',108,W))+P(1.3,TX(480,212,'but not for you.',108,Y))+`<g id="stk" opacity="0">${LN('M604 62 H862',R,18)}</g>`+P(2.05,TX(270,325,'This is next:',72,W)+`<text class="cnt" data-t0="2.1" data-d=".7" data-to="19" data-pre="" data-suf="x jobs" x="515" y="330" text-anchor="start" font-family="IN" font-weight="800" font-size="96" letter-spacing="-.03em" fill="${G}" paint-order="stroke" stroke="#0d0d0d" stroke-width="17" stroke-linejoin="round">0</text>`));
  if(HV==='B')h=V(P(0,IK('code',220,120,190,W)+TX(610,150,'is dead,',130,W))+`<g id="stk" opacity="0">${LN('M130 210 L310 30',R,22)}</g>`+P(0,TX(480,300,'but not for you.',90,Y),1.75)+CNT(480,225,250,Y,1.8,.8,19,'','x').replace('data-t1=""','data-t1=""')+P(2.0,TX(480,325,'JOBS. THIS IS NEXT',60,W))).replace('<g class="pop" data-t0="0"','<g class="pop" data-t0="0" data-hb="1"');
  if(HV==='C')h=V(`<g id="ty"></g>`+P(1.3,TX(480,235,'but not for you.',92,Y),2.0)+P(2.1,TX(480,235,'This is next',92,Y)));}
 if(k==='sess')h=V(IT('presentation',250,170,200,3.65,'MY SESSION')+AR(395,560,170,4.4)+IT('question-mark',710,170,200,4.95,'HE ASKED',R));
 if(k==='secs')h=V(P(5.8,`<g id="cd"></g>`));
 if(k==='next')h=V(IT('code',270,170,210,8.0,'CODING')+AR(410,560,170,8.4)+P(8.75,TX(720,270,'?',300,R)));
 if(k==='langs')h=V(LT('python',190,160,190,12.2,'PYTHON')+LT('openjdk',480,160,190,12.98,'JAVA')+LT('cplusplus',770,160,190,13.68,'C++')+IT('school',480,170,220,10.95,'',W,Y,12.1));
 if(k==='five')h=V(CNT(480,240,250,Y,15.5,.7,5,'',' MIN')+P(15.9,TX(480,330,'AI, SAME WORK',46,W)));
 if(k==='over')h=V(`<g id="ov1">${P(17.8,IK('code',480,170,260,W))}${`<g class="pop" data-t0="18.3" data-t1="" opacity="0">${LN('M340 300 L620 40',R,24)}</g>`}</g>`+`<g id="ov2" opacity="0">${LN('M350 180 l90 95 l185 -205',G,34)}</g>`);
 if(k==='proc')h=V(IT('user',170,180,210,20.1,'YOU',W,W)+AR(300,630,180,20.8)+IT('robot',780,180,220,21.3,'AI',Y)+P(20.4,`<g id="chip">${IK('file-code',0,0,120,Y)}</g>`));
 if(k==='demand')h=V(IT('hammer',250,160,210,23.45,'WHAT TO BUILD',W)+IT('briefcase',710,160,210,24.65,'MAKE IT WORK',W)+P(26.5,LN('M330 60 l22 24 l46 -52',G,16)+LN('M790 60 l22 24 l46 -52',G,16)));
 if(k==='moved')h=V(P(28.55,LN('M230 230 Q480 -20 730 230','#fff',7,'','stroke-dasharray="2 24"')+IK('device-laptop',170,230,170,W)+TX(170,365,'DESK',38,W)+IK('building-skyscraper',800,230,170,W)+TX(800,365,'COMPANY',38,Y),30.3)+P(28.8,`<g id="pin">${IK('map-pin',0,0,130,R)}</g>`,30.3)+IT('code',230,170,200,30.4,'PROGRAMMER',W,W)+AR(375,560,170,30.8)+IT('user-code',730,170,210,31.15,'FDE',Y));
 if(k==='fde')h=V(IT('sparkles',480,170,220,32.65,'BEST EXAMPLE',Y,W,34.0)+P(34.12,TX(480,95,'Forward',104,W))+P(34.5,TX(480,205,'Deployed',104,W))+P(34.86,TX(480,315,'Engineer',104,Y)));
 if(k==='trend')h=V(LN('M150 60 V340 H830',W,12)+`<path id="fl0" d="M170 300 L330 290 L490 302 L650 292 L810 298" fill="none" stroke="#0d0d0d" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="0 100"/><path id="fl" d="M170 300 L330 290 L490 302 L650 292 L810 298" fill="none" stroke="#9aa3d6" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="0 100"/>`+P(35.45,TX(490,190,'2 years ago',88,W)));
 if(k==='x19')h=V(P(38.7,LN('M600 370 H950',W,10)+`<rect x="640" y="346" width="110" height="24" fill="#9aa3d6" stroke="#0d0d0d" stroke-width="8"/><rect id="b19" x="800" y="346" width="110" height="24" fill="${Y}" stroke="#0d0d0d" stroke-width="8"/>`+TX(695,418,'2025',34,W)+TX(855,418,'2026',34,Y))+CNT(280,240,250,Y,39.95,1.1,19,'','x')+P(40.4,TX(280,315,'FDE JOBS, INDIA',40,W))+P(41.0,TX(280,365,'Source: Indeed',26,'#d5d5d5')));
 if(k==='experts')h=V(IT('building-hospital',170,165,200,42.45,'HOSPITAL')+IT('building-bank',480,165,200,42.8,'BANK')+IT('building-factory-2',790,165,200,43.15,'FACTORY'));
 if(k==='cant')h=V(IT('user-check',220,180,210,44.85,'EXPERT',W,W)+AR(350,590,180,45.2,R)+IT('robot',740,180,220,45.05,'AI',Y)+P(46.1,LN('M425 130 L515 230 M515 130 L425 230',R,20)));
 if(k==='gap')h=V(IT('user-check',150,180,190,48.05,'EXPERT',W,W)+IT('robot',810,180,200,48.4,'AI',Y)+P(48.8,`<g id="gl">${LN('M270 180 H690',R,9,'','stroke-dasharray="2 30"')}</g>`)+`<g id="gl2" opacity="0">${LN('M270 180 H690',G,12)}</g>`+P(50.45,`<circle cx="480" cy="180" r="98" fill="#0d0d0d"/>`+IK('user-code',480,180,150,Y)+TX(480,335,'FDE',46,Y)));
 if(k==='go')h=V(P(53.9,LN('M230 250 Q480 10 730 250','#fff',7,'','stroke-dasharray="2 24"')+IK('device-laptop',160,260,160,W)+IK('building-skyscraper',810,240,220,W)+TX(810,398,'THE COMPANY',38,Y))+P(54.0,`<g id="fd">${IK('user-code',0,0,150,Y)}</g>`)+P(56.6,`<g id="gear">${IK('settings',480,270,150,G)}</g>`));
 if(k==='prog')h=V(IT('user-code',230,170,210,59.1,'PROGRAMMERS')+AR(375,560,170,60.0)+P(60.45,TX(740,215,'FDE',150,Y))+P(62.6,LN('M310 60 l22 24 l46 -52',G,16)));
 if(k==='eq')h=V(IT('code',150,165,190,65.0,'CODING',W,W)+P(65.6,LN('M225 60 l20 22 l42 -48',G,14))+P(66.3,LN('M310 165 H370 M340 135 V195',W,13))+IT('building-bank',490,165,190,66.7,'DOMAIN',W)+P(69.9,LN('M625 150 H685 M625 185 H685',W,13))+P(70.1,TX(840,208,'FDE',116,Y))+P(69.05,`<rect x="380" y="318" width="220" height="34" rx="17" fill="#3a3f66" stroke="#0d0d0d" stroke-width="8"/><rect id="kb" x="384" y="322" width="0" height="26" rx="13" fill="${G}"/>`));
 if(k==='ind')h=V([['building-hospital',170,'HOSPITAL',71.8],['building-bank',480,'BANK',72.15],['building-factory-2',790,'FACTORY',72.5]].map(([n,x,l,t],i)=>IT(n,x,165,200,t,l)+P(75.05+i*.18,LN(`M${x+80} 50 l20 22 l42 -48`,G,15))).join(''));
 if(k==='course')h=V(LT('claude',250,165,210,77.0,'CLAUDE')+AR(405,520,165,77.9)+IT('school',680,165,230,78.2,'FDE COURSE',Y));
 if(k==='two')h=V(CNT(480,230,250,Y,80.95,.4,2,'+','')+P(81.3,TX(480,325,'FREE COURSES',56,W)));
 if(k==='cta')h=V(`<g id="ct1">${CNT(480,230,250,Y,83.2,.5,3,'','')}${P(83.5,TX(480,325,'COURSE LINKS',56,W))}</g><g id="ct2" opacity="0">${TX(480,75,'COMMENT',62,W)}${TX(480,315,'',250,Y,'middle','cmt')}</g>`);
 if(k==='fs')h=V(`<g id="f1">${IT('user-code',300,170,210,86.9,'CODER FRIEND',W)}${IT('mood-nervous',680,170,210,88.35,'WHAT NEXT?',R)}</g><g id="f2" opacity="0"><circle cx="270" cy="170" r="110" fill="none" stroke="#0d0d0d" stroke-width="34"/><circle cx="270" cy="170" r="110" fill="none" stroke="${Y}" stroke-width="22"/>${LN('M270 115 V225 M215 170 H325',Y,22)}${TX(270,350,'FOLLOW',46,Y)}<g id="pl"><g transform="translate(600,70) scale(9)"><path d="M3 11 L21 3 L14 21 L11 13 Z" fill="${Y}" stroke="#0d0d0d" stroke-width="1.6" stroke-linejoin="round"/></g></g>${TX(705,350,'SEND',46,Y)}</g>`);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const last=k==='fs',out=last?1:cl((b-s)/.12);
 el.querySelectorAll('.pop').forEach(g=>{const q=p(s,+g.dataset.t0,.32),t1=g.dataset.t1?1-p(s,+g.dataset.t1-.2,.2):1;g.setAttribute('opacity',eo(q)*out*t1);let bb=g._c;if(!bb){const r=g.getBBox();bb=g._c=[r.x+r.width/2,r.y+r.height/2]}const sc=.75+.25*back(q),dy=(1-eo(q))*40;g.setAttribute('transform',`translate(${bb[0]*(1-sc)},${bb[1]*(1-sc)+dy}) scale(${sc})`)});
 el.querySelectorAll('.arw').forEach(g=>{const q=eo(p(s,+g.dataset.t0,.4)),x0=+g.dataset.x0;g.setAttribute('opacity',out*(q>0?1:0));g.setAttribute('transform',`translate(${x0*(1-q)},0) scale(${Math.max(q,.001)},1)`)});
 el.querySelectorAll('.cnt').forEach(e=>{e.textContent=e.dataset.pre+Math.round(+e.dataset.to*eo(p(s,+e.dataset.t0,+e.dataset.d)))+e.dataset.suf});
 const ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 if(k==='h1'){const st=$('stk');if(st){const q=eo(p(s,.95,.3)),b=window.HV==='B'||/hv=B/.test(location.search);st.setAttribute('opacity',(q>0?1:0)*(b?1-p(s,1.55,.2):1)*out);st.style.clipPath=b?'none':'';const x0=b?130:604;st.setAttribute('transform',`translate(${x0*(1-q)},${b?210*(1-q):0}) scale(${Math.max(q,.001)},${b?Math.max(q,.001):1})`);
   if(b){const e=el.querySelector('[data-hb]');e.setAttribute('opacity',(1-p(s,1.55,.2))*out)}}
  const ty=$('ty');if(ty){const A='"dead"',B='"19x jobs"';let v,c1=R;if(s<1.75)v=A;else if(s<2.05)v=A.slice(0,Math.max(1,6-Math.floor((s-1.75)/.05)));else{v=B.slice(0,Math.floor((s-2.05)/.055)+1);c1=G}
   const T=(x,t,col)=>`<text x="${x}" y="110" font-family="monospace" font-weight="700" font-size="88" paint-order="stroke" stroke="#0d0d0d" stroke-width="20" stroke-linejoin="round" fill="${col}">${t}</text>`;ty.innerHTML=T(5,'coding=',W)+T(5+53*7,v,c1)+((Math.floor(s*3)%2)||s>1.7?T(5+53*(7+v.length),'|',Y):'')}}
 if(k==='secs'){let n=Math.floor((s-5.85)*70),o='';CODE.forEach((L,i)=>{let x='';L.forEach((t,j)=>{const u=t.slice(0,Math.max(0,n)).replace(/ /g,'\u00a0');n-=t.length;x+=`<tspan fill="${j===1?Y:W}">${u}</tspan>`});o+=`<text x="110" y="${90+i*92}" font-family="monospace" font-weight="700" font-size="62" paint-order="stroke" stroke="#0d0d0d" stroke-width="15" stroke-linejoin="round">${x}</text>`});$('cd').innerHTML=o}
 if(k==='over'){const q=eo(p(s,19.3,.12));$('ov1').setAttribute('opacity',1-q);$('ov2').setAttribute('opacity',eo(p(s,19.36,.2))*out)}
 if(k==='proc'){const q=ez((s-20.95)/.8);$('chip').setAttribute('transform',`translate(${300+330*q},${90-40*Math.sin(Math.PI*q)})`)}
 if(k==='moved'){const q=ez((s-29.3)/.75);$('pin').setAttribute('transform',`translate(${230+500*q},${175-125*Math.sin(Math.PI*q)})`)}
 if(k==='trend'){const q=eo(p(s,36.0,1.4))*100;['fl0','fl'].forEach(i=>$(i).setAttribute('stroke-dasharray',`${q} 100`))}
 if(k==='x19'){const q=eo(p(s,39.95,1.1)),H=18+(18*19-18)*q;const e=$('b19');e.setAttribute('height',H);e.setAttribute('y',370-H)}
 if(k==='gap'){const q=eo(p(s,50.45,.25));$('gl').setAttribute('opacity',1-q);$('gl2').setAttribute('opacity',q*out)}
 if(k==='go'){const q=ez((s-54.6)/1.1);const x=160+(690-160)*q,y=(1-q)*(1-q)*140+2*q*(1-q)*(-30)+q*q*150;$('fd').setAttribute('transform',`translate(${x},${y})`);const g=$('gear');g.style.transformBox='fill-box';g.style.transformOrigin='center';g.style.transform=`rotate(${(s-56.6)*120}deg)`}
 if(k==='eq')$('kb').setAttribute('width',212*eo(p(s,69.2,.9)));
 if(k==='cta'){const q=eo(p(s,84.75,.2));$('ct1').setAttribute('opacity',1-q);$('ct2').setAttribute('opacity',q*out);$('cmt').textContent='FDE'.slice(0,Math.floor(cl((s-84.95)/.5)*3))+((Math.floor(s*3)%2)?'|':'')}
 if(k==='fs'){const q=eo(p(s,90.2,.25));$('f1').setAttribute('opacity',1-q);$('f2').setAttribute('opacity',q);const f=Math.max(0,s-91.1);$('pl').setAttribute('transform',`translate(${f*420},${-f*120})`)}
}

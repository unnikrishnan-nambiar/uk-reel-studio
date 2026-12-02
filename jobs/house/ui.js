const BN={plan:70,napkin:58,model:60,walk:73,claude:156,b3d:45,real:24,vid2:28};
const BIG=[[7.4,8.6,'ONE FEAR'],[8.8,11.3,'WILL IT FIT?'],[14.2,16.0,'TIME + MONEY'],[16.75,18.6,'EASY FIX'],[25.4,26.6,'3D VIEW'],[27.3,28.2,'BEST PART'],[30.3,33.9,'NAPKIN SKETCH'],[37.5,39.0,'VIDEO'],[43.4,44.5,'COMMENT HOUSE']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='')=>`<div class="a" ${id?`id="${id}"`:''} style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/5)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.02em;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));opacity:0">${t}</div>`;
const VID=(nm,st,r=34,id='')=>`<div class="a vidc" data-n="${nm}" ${id?`id="${id}"`:''} style="${st};border-radius:${r}px;overflow:hidden;box-shadow:0 0 0 7px #0d0d0d,0 22px 50px rgba(0,0,0,.55);background:#222"><img src="snip/${nm}/001.jpg" style="display:block;width:100%"></div>`;
const LOGO=(n,x,y,sz,col)=>`<g transform="translate(${x-sz/2},${y-sz/2}) scale(${sz/24})"><path d="${LG[n].d}" fill="${col}" stroke="#0d0d0d" stroke-width="1.2" paint-order="stroke"/></g>`;
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='h1')h=`<div class="a" id="band" style="left:0;top:470px;width:1080px;opacity:0;box-shadow:0 -6px 0 #fff,0 6px 0 #fff,0 20px 40px rgba(0,0,0,.45)"><img src="snip/band/001.jpg" style="display:block;width:100%"></div><div class="a" id="pcard" style="left:88px;top:455px;width:904px;border-radius:40px;overflow:hidden;box-shadow:0 18px 44px rgba(0,0,0,.45);opacity:0"><img src="snip/planstill.jpg" style="display:block;width:100%"></div><div class="a vidc" data-n="model" id="m3d" style="left:700px;top:470px;width:360px;border-radius:28px;overflow:hidden;box-shadow:0 0 0 6px #fff,0 18px 44px rgba(0,0,0,.5);opacity:0;transform-origin:30% 50%"><img src="snip/model/001.jpg" style="display:block;width:100%"></div>`;
 if(k==='plot')h=SV(`<g id="p1" opacity="0">${I('map-pin',250,150,150,'#FFD84D','','rgba(13,13,13,.6)')}${TX(250,320,'BUYING A PLOT',40,'#FFD84D')}</g><g id="p2" opacity="0">${I('home',710,150,150,'#fff','','rgba(13,13,13,.6)')}${TX(710,320,'ALREADY HAVE ONE',40,'#fff')}</g>`);
 if(k==='fear')h=SV(`${I('home-question',480,150,190,'#FFD84D','hq','rgba(13,13,13,.6)')}${TX(480,350,'HOW WILL IT LOOK?',52,'#fff')}`);
 if(k==='arch')h=SV(`<g id="a1" opacity="0">${I('user',160,150,140,'#fff','','rgba(13,13,13,.6)')}${TX(160,300,'ARCHITECT',36,'#fff')}${TX(160,345,'3D',36,'#fff')}</g><g id="a2" opacity="0">${I('clock',480,150,140,'#ff4b72','ck','rgba(13,13,13,.6)')}${TX(480,300,'EXTRA TIME',36,'#ff4b72')}</g><g id="a3" opacity="0">${I('currency-rupee',800,150,140,'#ff4b72','','rgba(13,13,13,.6)')}${TX(800,300,'EXTRA MONEY',36,'#ff4b72')}</g>`);
 if(k==='solve')h=SV(`<g id="cl">${LOGO('claude',480,140,200,'#D97757')}</g>${TX(480,330,'CLAUDE SOLVES IT',54,'#FFD84D')}`);
 if(k==='upload')h=`${VID('claude','left:330px;top:175px;width:420px',30)}${W('UPLOAD PLAN + PROMPT','#FFD84D',640,46,'ul')}`;
 if(k==='view')h=`${VID('model','left:310px;top:180px;width:460px',30)}${W('YOUR HOUSE IN 3D','#45dd6c',620,48,'vl')}`;
 if(k==='best')h=`${VID('napkin','left:310px;top:180px;width:460px',30,'nk')}${W('BEFORE YOU BUY THE PLOT','#FFD84D',590,44,'bl')}`;
 if(k==='check')h=`${VID('model','left:310px;top:180px;width:460px',30)}${W('SEE IT BEFORE YOU BUILD','#45dd6c',590,44,'cl2')}`;
 if(k==='video')h=`${VID('vid2','left:330px;top:170px;width:420px',30,'wv')}${W('WALKTHROUGH VIDEO','#FFD84D',700,46,'vw')}`;
 if(k==='cta')h=`<div class="a" id="cbx" style="left:110px;top:300px;width:860px;height:120px;border-radius:999px;background:#fff;box-shadow:0 0 0 6px #0d0d0d,0 14px 34px rgba(0,0,0,.5);display:flex;align-items:center;gap:24px;padding:0 34px;box-sizing:border-box">${LH('instagram',66)}<span id="cmt" style="font:800 56px IN;color:#0d0d0d;letter-spacing:.04em"></span><span id="cur" style="width:5px;height:58px;background:#FF0069"></span><span style="margin-left:auto;font:800 38px IN;color:#FF0069">Post</span></div>${W('PROMPT + STEPS IN DM','#FFD84D',460,46,'dm')}`;
 if(k==='share')h=SV(`${LO('whatsapp',300,190,150)}${I('send',480,190,90,'#FFD84D','sd')}<g id="fr" opacity="0">${I('users',680,190,130,'#2fd0f2','','rgba(13,13,13,.6)')}</g>${TX(480,370,'SEND TO A FRIEND',48,'#fff')}`);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.12);
 [...el.children].forEach((e,i)=>{const q=p(s,a+.03+i*.08,.32);e.style.opacity=eo(q)*out;e.style.transform=`translateY(${(1-eo(q))*50}px) scale(${.88+.12*back(q)})`});
 const lt=s-a;
 const show=(id,t,d=.3,dy=30)=>{const e=$(id);if(!e)return;const q=eo(p(s,t,d));e.style.opacity=q*out;e.style.transform=`translateY(${(1-q)*dy}px)`};
 const fade=(id,t,d=.3)=>{const e=$(id);if(e)e.setAttribute('opacity',eo(p(s,t,d)))};
 const type=(id,txt,t0,dur)=>{const e=$(id);if(e)e.textContent=txt.slice(0,Math.round(cl((s-t0)/dur)*txt.length))};
 let pr=[];
 el.querySelectorAll('.vidc').forEach(v=>{let nm=v.dataset.n,t0=a,sp=1;
   
   if(k==='upload'){sp=1.0}
   if(k==='h1'&&nm==='model'){t0=2.85}
   if(k==='best'){t0=29.8}
   if(k==='video'){nm='vid2';t0=37.1;sp=0.25}
   const n=BN[nm];const fi=1+Math.min(n-1,Math.max(0,Math.floor((s-t0)*30*sp)));
   const src='snip/'+nm+'/'+String(fi).padStart(3,'0')+'.jpg',im=v.firstElementChild;if(!im.src.endsWith(src)){im.src=src;pr.push(im.decode().catch(()=>{}))}});
 if(k==='plot'){fade('p1',5.0);fade('p2',6.3)}
 if(k==='fear'){const e=$('hq');if(e)e.style.transform=`rotate(${Math.sin(lt*5)*6}deg)`}
 if(k==='arch'){fade('a1',12.1);fade('a2',14.5);fade('a3',15.0);const e=$('ck');if(e)e.style.transform=`rotate(${lt*120}deg)`}
 if(k==='solve'){const e=$('cl');if(e){e.style.transformBox='fill-box';e.style.transformOrigin='center';e.style.transform=`rotate(${lt*40}deg)`}}
 if(k==='h1'){const bd=$('band'),pc=$('pcard'),md=$('m3d');if(bd&&pc&&md){const b0=back(p(s,1.35,.3)),q=eo(p(s,2.15,.25)),r=eo(p(s,2.85,.3));bd.style.opacity=cl(b0*2)*(1-q);bd.style.transform=`scaleY(${.3+.7*b0})`;pc.style.opacity=q;pc.style.transform=`scale(${.92+.08*q})`;md.style.opacity=r;md.style.transform=`translateX(${(1-r)*-120}px) scale(${.6+.4*back(r)}) rotate(${(1-r)*-8}deg)`}}
 if(k==='upload')show('ul',22.3,.3);
 if(k==='view')show('vl',25.5,.3);
 if(k==='best')show('bl',28.3,.3);
 if(k==='check')show('cl2',34.6,.3);
 if(k==='video'){show('vw',37.5,.3)}
 if(k==='cta'){type('cmt','HOUSE',43.5,.45);$('cur').style.opacity=(Math.floor(s*3)%2)?1:0;show('dm',44.0,.3)}
 if(k==='share'){const e=$('sd');if(e)e.style.transform=`translateX(${Math.sin(lt*6)*14}px)`;fade('fr',45.4,.25)}
 if(pr.length)return Promise.all(pr);
}

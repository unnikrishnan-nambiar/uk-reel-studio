const PW=[["Be", 49.8], ["my", 50.04], ["English", 50.32], ["speaking", 50.84], ["coach.", 51.38], ["Talk", 51.88], ["to", 52.08], ["me", 52.2], ["like", 52.34], ["a", 52.56], ["real", 52.64], ["person,", 52.88], ["correct", 53.3], ["my", 53.66], ["mistakes", 53.84], ["as", 54.36], ["I", 54.54], ["speak,", 54.64], ["and", 54.81], ["get", 54.98], ["me", 55.22], ["ready", 55.36], ["for", 55.62], ["office", 55.92], ["presentations", 56.26], ["and", 56.9], ["interviews.", 57.1], ["And", 57.8], ["if", 58.0], ["I'm", 58.14], ["not", 58.38], ["doing", 58.6], ["something", 58.84], ["right,", 59.18], ["show", 59.48], ["me", 59.7], ["how", 59.84], ["it", 60.02], ["should", 60.14], ["be", 60.34], ["done.", 60.48]];
const PR="Be my English speaking coach. Talk to me like a real person, correct my mistakes as I speak, and get me ready for office presentations and interviews. And if I'm not doing something right, show me how it should be done.";
const BN={b0:120,b1:136,b2:226,app:121,k:90};
const GP=(inner,st)=>`<div class="a" style="${st};border-radius:34px;background:#fff;color:#0d0d0d;box-shadow:0 0 0 6px #0d0d0d,0 18px 44px rgba(0,0,0,.5);overflow:hidden">${inner}</div>`;
const OAI=(sz)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="${LG.openai.d}" fill="#0d0d0d"/></svg>`;
const OLOGO=(x,y,sz,id='')=>`<g transform="translate(${x},${y})"><g ${id?`id="${id}"`:''} style="transform-box:fill-box;transform-origin:center"><circle r="${sz*.62}" fill="#fff" stroke="#0d0d0d" stroke-width="7"/><g transform="translate(${-sz*.4},${-sz*.4}) scale(${sz*.8/24})"><path d="${LG.openai.d}" fill="#0d0d0d"/></g></g></g>`;
const VID=(nm,st,r=40,id='')=>`<div class="a vidc" data-n="${nm}" ${id?`id="${id}"`:''} style="${st};border-radius:${r}px;overflow:hidden;box-shadow:0 0 0 7px #0d0d0d,0 22px 50px rgba(0,0,0,.55);background:#555"><img src="snip/${nm}/001.jpg" style="display:block;width:100%"></div>`;
const CHI=(ic,t,bg,id,st='')=>CH(`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-9px;margin-right:10px">${TI[ic]}</svg>${t}`,bg,'#0d0d0d',id,'opacity:0;font-size:38px;'+st);
const XM=(x,y,r,id='')=>`<g ${id?`id="${id}"`:''} opacity="0"><path d="M${x-r} ${y-r} L${x+r} ${y+r} M${x+r} ${y-r} L${x-r} ${y+r}" stroke="#0d0d0d" stroke-width="30" stroke-linecap="round"/><path d="M${x-r} ${y-r} L${x+r} ${y+r} M${x+r} ${y-r} L${x-r} ${y+r}" stroke="#ff4b72" stroke-width="16" stroke-linecap="round"/></g>`;
const BIG=[[3.1,4.9,'FREE'],[18.3,19.35,'ANYONE'],[33.64,35.4,'NORA'],[45.12,46.5,'SIMPLE'],[63.96,65.4,'NORA CAN'],[75.51,78.0,'BEST PART'],[91.97,94.6,'COMMENT TALK']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,820);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='')=>`<div class="a" ${id?`id="${id}"`:''} style="left:60px;right:140px;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/5)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.02em;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));opacity:0">${t}</div>`;
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 if(k==='h1')h=`${VID('k','left:60px;top:440px;width:310px',30,'kc')}<div class="a" id="kv" style="left:20px;width:390px;top:1000px;text-align:center;white-space:nowrap;font:800 54px IN;color:#FFD84D;-webkit-text-stroke:11px #0d0d0d;paint-order:stroke fill;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5));opacity:0">300K+ VIEWS</div>`;
 if(k==='k1'||k==='k2')h=`${VID('k',k==='k1'?'left:170px;top:190px;width:720px':'left:270px;top:440px;width:470px',40,'kc')}${W('300K+ VIEWS','#FFD84D',k==='k1'?1420:1225,70,'kv')}`;
 if(k==='pres')h=SV(`<g id="pb">${I('presentation',480,150,200,'#FFD84D','','#1b1b22')}</g>${[0,1,2,3].map(i=>`<g id="au${i}" opacity="0">${I('user',210+i*180,360,90,'#fff','','#1b1b22')}</g>`).join('')}`);
 if(k==='stiff')h=SV(`<g id="s0" opacity="0">${I('circle-check',160,130,110,'#45dd6c','','#1b1b22')}${TX(160,270,'ENGLISH',38,'#45dd6c')}</g><g id="s1" opacity="0">${I('hand-stop',480,130,110,'#ff4b72','','#1b1b22')}${TX(480,270,'NO ACTIONS',38,'#ff4b72')}</g><g id="s2" opacity="0">${I('eye-off',800,130,110,'#ff4b72','','#1b1b22')}${TX(800,270,'NO EYE CONTACT',38,'#ff4b72')}</g>`);
 if(k==='voice')h=SV(`${OLOGO(300,200,170,'vl')}${[0,1,2,3,4].map(i=>`<rect class="vb" x="${430+i*26}" y="170" width="14" height="60" rx="7" fill="#FFD84D" stroke="#0d0d0d" stroke-width="3"/>`).join('')}${TX(300,400,'VOICE ONLY',40,'#fff')}<g id="nf" opacity="0">${I('user-off',720,200,170,'#ff4b72','','#1b1b22')}${TX(720,400,'NO FACE',44,'#ff4b72')}</g>`);
 if(k==='any')h=SV(`${[['briefcase','MANAGER',19.4],['user','INTERVIEW',20.5],['user-plus','NEW PERSON',21.2]].map(([n,t,tt],i)=>`<g class="an" data-t="${tt}" opacity="0">${I(n,180+i*300,140,120,'#fff','','#1b1b22')}${TX(180+i*300,265,t,36,'#FFD84D')}</g>`).join('')}<g id="hd" opacity="0">${TX(250,400,'ENGLISH ✓',48,'#45dd6c')}</g><g id="ms" opacity="0">${TX(690,400,'ACTIONS ✗  EYES ✗',48,'#ff4b72')}</g>`);
 if(k==='notgpt')h=SV(`${TX(480,90,'AI SOLUTION',56,'#FFD84D','middle','as')}<g id="og" opacity="0">${OLOGO(480,270,170)}</g>${XM(480,270,90,'ox')}${TX(480,450,'NOT CHATGPT',44,'#ff4b72','middle','nc')}`);
 if(k==='nora')h=`${VID('b0','left:300px;top:180px;width:480px',40,'nv')}${W('NORA · AI AVATAR','#FFD84D',630,50,'nt')}${SV(`${['TALKS','REACTS','INTERRUPTS'].map((t,i)=>`<g id="nr${i}" opacity="0">${TX(150,110+i*110,t,42,'#fff')}</g>`).join('')}`,'left:20px;top:170px')}`;
 if(k==='app')h=`${VID('app','left:290px;top:170px;width:440px',36,'av')}<svg class="a" id="tap" style="left:560px;top:540px;opacity:0;overflow:visible" width="120" height="120" viewBox="0 0 24 24"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0d0d0d" stroke-width="4">${TI['hand-click']}</g><g stroke="#fff" stroke-width="2">${TI['hand-click']}</g></g></svg>`;
 if(k==='prompt'){const pg=s<53.2?0:s<57.7?1:2,R=[[0,12],[12,27],[27,41]][pg];h=`<div class="a" id="pwr" style="left:50px;right:130px;top:170px;text-align:center;font:800 66px/1.28 IN;letter-spacing:.005em;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55))">${PW.slice(R[0],R[1]).map(([t],i)=>`<span class="pw" data-i="${R[0]+i}" style="color:#fff;-webkit-text-stroke:12px #0d0d0d;paint-order:stroke fill">${t}</span>`).join(' ')}</div>`;if($('ui').dataset.pg!==''+pg){$('ui').dataset.pg=''+pg;$('ui').dataset.k=''}}
 if(k==='sees')h=SV(`<g id="oa">${I('user',250,190,170,'#9a9aa8','','#1b1b22')}${XM(250,190,70,'ox2')}${TX(250,400,'OTHER AVATARS',36,'#fff')}</g><g id="nb" opacity="0">${I('eye',720,190,170,'#45dd6c','','#1b1b22')}${TX(720,400,'NORA SEES YOU',40,'#45dd6c')}</g>`);
 if(k==='fb')h=`${VID('b2','left:60px;top:190px;width:250px',125)}${SV(`${[['hand-move','ADJUST YOUR HANDS',66.95],['hand-finger','MORE ACTIONS',68.07],['eye','KEEP EYE CONTACT',69.73]].map(([n,t,tt],i)=>`<g class="cb" data-t="${tt}" opacity="0">${I(n,330,70+i*120,70,'#FFD84D')}${TX(390,92+i*120,t,44,'#fff','start')}</g>`).join('')}`,'left:0px;top:180px')}`;
 if(k==='show')h=`${VID('b1','left:300px;top:180px;width:480px',40)}${W('SHOWS YOU HOW','#fff',630,50,'sh')}`;
 if(k==='prog')h=SV(`${TX(480,60,'PROGRESS REPORT',48,'#FFD84D')}<line x1="120" y1="380" x2="860" y2="380" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<rect class="pg" data-h="${60+i*62}" x="${160+i*145}" y="380" width="100" height="0" rx="14" fill="${i==4?'#45dd6c':'#fff'}" stroke="#0d0d0d" stroke-width="6"/>`).join('')}${TX(210,430,'DAY 1',34,'#fff')}${TX(790,430,'DAY 10',34,'#45dd6c')}`);
 if(k==='combo')h=SV(`${OLOGO(260,200,150)}${TX(480,230,'+',140,'#FFD84D')}<image href="snip/b0/001.jpg" x="610" y="105" width="190" height="190" clip-path="circle(95px at 95px 95px)" preserveAspectRatio="xMidYMid slice"/><circle cx="705" cy="200" r="95" fill="none" stroke="#0d0d0d" stroke-width="8"/><g id="cf" opacity="0">${TX(480,410,'CONFIDENCE ↑  ACTIONS ↑',44,'#45dd6c')}</g>`);
 if(k==='cta')h=`<div class="a" id="cbx" style="left:80px;top:300px;width:860px;height:120px;border-radius:999px;background:#fff;box-shadow:0 0 0 6px #0d0d0d,0 14px 34px rgba(0,0,0,.5);display:flex;align-items:center;gap:24px;padding:0 34px;box-sizing:border-box">${LH('instagram',66)}<span id="cmt" style="font:800 56px IN;color:#0d0d0d;letter-spacing:.04em"></span><span id="cur" style="width:5px;height:58px;background:#FF0069"></span><span style="margin-left:auto;font:800 38px IN;color:#FF0069">Post</span></div>${W('LINK + GUIDE IN DM','#FFD84D',460,50,'dm')}`;
 if(k==='share')h=SV(`${LO('whatsapp',300,220,150)}${I('send',480,220,90,'#FFD84D','sd')}<g id="fr" opacity="0">${I('users',680,220,130,'#2fd0f2','','#1b1b22')}</g>${TX(480,410,'SEND TO A FRIEND',44,'#fff')}`);
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.12);
 [...el.children].forEach((e,i)=>{const q=p(s,a+.03+i*.08,.32);e.style.opacity=e.id&&e.style.opacity==='0'&&e.dataset.keep?0:eo(q)*out;e.style.transform=`translateY(${(1-eo(q))*50}px) scale(${.88+.12*back(q)})`});
 const lt=s-a;
 const show=(id,t,d=.3,dy=30)=>{const e=$(id);if(!e)return;const q=eo(p(s,t,d));e.style.opacity=q*out;e.style.transform=`translateY(${(1-q)*dy}px)`};
 const fade=(id,t,d=.3)=>{const e=$(id);if(e)e.setAttribute('opacity',eo(p(s,t,d)))};
 const type=(id,txt,t0,dur)=>{const e=$(id);if(e)e.textContent=txt.slice(0,Math.round(cl((s-t0)/dur)*txt.length))};
 const wv=()=>{document.querySelectorAll('.vb').forEach((e,i)=>{const hh=20+Math.abs(Math.sin(lt*7+i))*60;e.setAttribute('height',hh);e.setAttribute('y',200-hh/2)})};
 let pr=[];
 el.querySelectorAll('.vidc').forEach(v=>{const nm=v.dataset.n,n=BN[nm];let fi;
   if(nm==='app'){fi=1+Math.min(20,Math.floor(Math.max(0,s-45.12)*30))}
   else if(nm==='k'){fi=1+Math.min(n-1,Math.floor(lt*30))}
   else fi=1+Math.floor(lt*30)%n;
   const src='snip/'+nm+'/'+String(fi).padStart(3,'0')+'.jpg',im=v.firstElementChild;if(!im.src.endsWith(src)){im.src=src;pr.push(im.decode().catch(()=>{}))}});
 if(k==='k1'||k==='k2'||k==='h1'){show('kv',a+.5,.3)}
 if(k==='pres'){[7.9,8.4,8.9,9.3].forEach((t,i)=>fade('au'+i,t,.25))}
 if(k==='stiff'){fade('s0',10.0,.25);fade('s1',10.9,.25);fade('s2',12.66,.25)}
 if(k==='voice'){wv();fade('nf',17.2,.25)}
 if(k==='any'){document.querySelectorAll('.an').forEach(e=>e.setAttribute('opacity',eo(p(s,+e.dataset.t,.25))));fade('hd',22.45,.25);fade('ms',25.44,.25)}
 if(k==='notgpt'){fade('og',29.28,.25);fade('ox',29.98,.2);fade('nc',29.98,.2)}
 if(k==='nora'){show('nt',33.64,.3);['nr0','nr1','nr2'].forEach((id,i)=>fade(id,[37.02,37.62,38.32][i],.25))}
 if(k==='app'){show('em',42.6,.3);show('tap',47.78,.25,0);const t=$('tap');if(t&&s>47.78){const q=Math.max(0,Math.sin((s-47.78)*8));t.style.transform=`scale(${1-.12*q})`}}
 if(k==='prompt'){document.querySelectorAll('.pw').forEach(e=>{e.style.color=s>=PW[+e.dataset.i][1]-.05?'#FFD84D':'#fff'})}
 if(k==='sees'){fade('ox2',63.6,.2);fade('nb',64.25,.25)}
 if(k==='fb'){document.querySelectorAll('.cb').forEach(e=>e.setAttribute('opacity',eo(p(s,+e.dataset.t,.3))))}
 if(k==='show'){show('sh',74.11,.3);show('bp',75.55,.3)}
 if(k==='prog'){document.querySelectorAll('.pg').forEach((e,i)=>{const q=eo(p(s,80.0+i*.35,.4));const hh=+e.dataset.h*q;e.setAttribute('height',hh);e.setAttribute('y',380-hh)})}
 if(k==='combo'){fade('cf',88.0,.3)}
 if(k==='cta'){type('cmt','TALK',91.97,.4);$('cur').style.opacity=(Math.floor(s*3)%2)?1:0;show('dm',92.99,.3)}
 if(k==='share'){const e=$('sd');if(e)e.style.transform=`translateX(${Math.sin(lt*6)*14}px)`;fade('fr',95.3,.25)}
 if(pr.length)return Promise.all(pr);
}

// JARVIS reel: WiFi labels + big chest words + JARVIS HUD rings + step cards + counters + orb + full-screen Handy clip.
const BIG=[[3.9,5.3,'JARVIS'],[5.6,7.55,'3 MIN · FREE'],[8.6,10.1,'CONNECT EVERYTHING'],[10.4,11.5,'DATA GOES OUT'],[11.6,12.37,'NOT SAFE'],[14.3,15.34,'JARVIS'],[18.0,19.7,'STANFORD'],[22.4,24.11,'19,800 STARS'],[36.0,37.2,'JARVIS SPEAKS'],[40.5,42.59,'UPGRADE'],[43.4,44.89,'GETS BETTER'],[45.4,46.6,'BEST PART']];
function big(s){const bt=$('bot');const g=BIG.find(x=>s>=x[0]&&s<x[1]);if(!g){bt.innerHTML='';bt.dataset.k='';return}setWord(bt,g[2],g[2].length>9?110:150,900);bt.style.top='1150px';animWord(bt,s,g[0],g[1])}
const W=(t,col,top,sz=46,id='',t0=0)=>`<div class="a" ${id?`id="${id}"`:''} data-t="${t0}" style="left:0;right:0;top:${top}px;text-align:center;font:800 ${sz}px IN;color:${col};-webkit-text-stroke:${Math.round(sz/6)}px #0d0d0d;paint-order:stroke fill;letter-spacing:.04em;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6));opacity:0">${t}</div>`;
const G=(t0,inner)=>`<g data-t="${t0}" opacity="0">${inner}</g>`;
// JARVIS HUD rings around the face (face centre ~ x540,y810 in #ui coords)
const RINGS=()=>`<svg class="a" id="rg" style="left:0;top:0;opacity:0" width="1080" height="1920" viewBox="0 0 1080 1920"><g transform="translate(548,800)"><g id="r1"><circle r="370" fill="none" stroke="#5ac8ff" stroke-width="5" stroke-dasharray="70 26 12 26" opacity=".75"/></g><g id="r2"><circle r="420" fill="none" stroke="#5ac8ff" stroke-width="3" stroke-dasharray="4 14" opacity=".55"/></g><g id="r3"><circle r="470" fill="none" stroke="#5ac8ff" stroke-width="7" stroke-dasharray="160 60 30 60" opacity=".35"/></g></g></svg>`;
const STEP=(n,txt,t0,top,extra='')=>`<div class="a" data-t="${t0}" style="left:90px;right:90px;top:${top}px;height:92px;border-radius:24px;background:rgba(13,13,13,.82);border:3px solid #5ac8ff;display:flex;align-items:center;gap:22px;padding:0 26px;box-shadow:0 10px 30px rgba(0,0,0,.45);opacity:0"><div style="font:800 46px IN;color:#FFD84D">${n}</div><div style="font:800 40px IN;color:#fff;letter-spacing:.02em;flex:1">${txt}</div>${extra}</div>`;
const ORB=()=>`<div class="a" style="left:0;top:-130px;width:1080px;height:1920px;background:#000"></div>
<div class="a" id="orbw" style="left:290px;top:560px;width:500px;height:500px">
 <div id="glow" style="position:absolute;inset:-120px;border-radius:50%;background:radial-gradient(circle,rgba(84,120,235,.55),rgba(84,120,235,0) 65%)"></div>
 <div id="orb" style="position:absolute;inset:0;border-radius:50%;overflow:hidden;background:linear-gradient(170deg,#4f72e3 0%,#5a7fe8 45%,#c9d4f7 75%,#b5c5f4 100%)">
  <div id="cl1" style="position:absolute;left:-30%;top:48%;width:160%;height:26%;border-radius:50%;background:rgba(240,244,255,.85);filter:blur(22px)"></div>
  <div id="cl2" style="position:absolute;left:-20%;top:62%;width:140%;height:30%;border-radius:50%;background:rgba(200,212,250,.7);filter:blur(28px)"></div>
 </div></div>
<div class="a" style="left:0;right:0;top:330px;text-align:center;font:700 38px IN;letter-spacing:.5em;color:#9db4ff">J.A.R.V.I.S.</div>
<div class="a" style="left:0;right:0;top:1180px;text-align:center;font:600 26px IN;letter-spacing:.3em;color:#666">SAMPLE MORNING BRIEFING</div>`;
function ui(s,c){big(s);const k=c[4],el=$('ui'),a=c[0],b=c[1];let h='';
 const rings=['h1','wish','found','steps','run','skills','best','cta'].includes(k);
 if(k==='h1')h='';
 if(k==='prob')h=`<div class="a" style="left:0;top:-130px;width:1080px;height:1920px;background:#000;overflow:hidden"><img id="gbg" style="position:absolute;left:-400px;top:0;width:1880px;height:1920px;object-fit:cover;filter:blur(30px) brightness(.55)" src="snip/graph/001.jpg"><img id="gimg" style="position:absolute;left:0;top:300px;width:1080px" src="snip/graph/001.jpg"></div>`;
 if(k==='wish')h=W('J.A.R.V.I.S.','#5ac8ff',300,84,'jw',13.0)+W('A DREAM SINCE FOREVER','#fff',420,44,'',13.4);
 if(k==='found')h=SV(G(17.2,TX(480,90,'FROM STANFORD UNIVERSITY',44,'#fff'))+G(19.8,`${LO('github',300,250,150)}${TX(560,275,'OpenJarvis',72,'#FFD84D')}`),'top:120px')+`<div class="a" data-t="22.4" style="left:0;right:0;top:500px;text-align:center;font:800 70px IN;color:#FFD84D;-webkit-text-stroke:12px #0d0d0d;paint-order:stroke fill;opacity:0">★ <span id="stars">0</span> STARS</div>`;
 if(k==='steps')h=STEP('01','ONE-CLICK INSTALL · 3 MIN',26.6,150)+STEP('02','CONNECT',28.8,262,`<svg width="150" height="64" viewBox="0 0 150 64">${LO('gmail',32,32,58)}${LO('googlecalendar',108,32,58)}</svg>`)+STEP('03','DONE. JARVIS TAKES OVER',30.7,374,`<div style="font:800 46px IN;color:#4be08a">✓</div>`);
 if(k==='run')h=SV(G(33.0,`${I('run',150,200,150,'#fff','','rgba(13,13,13,.6)')}${TX(150,350,'AFTER A RUN',36,'#fff')}`)+G(34.4,`${I('mail',420,200,130,'#FFD84D','','rgba(13,13,13,.6)')}${TX(420,350,'MAIL',36,'#FFD84D')}`)+G(34.9,`${I('calendar',620,200,130,'#FFD84D','','rgba(13,13,13,.6)')}${TX(620,350,'MEETINGS',36,'#FFD84D')}`)+G(35.2,`${I('news',820,200,130,'#FFD84D','','rgba(13,13,13,.6)')}${TX(820,350,'NEWS',36,'#FFD84D')}`),'top:120px');
 if(k==='orb')h=ORB();
 if(k==='skills')h=`<div class="a" data-t="37.3" style="left:0;right:0;top:160px;text-align:center;font:800 150px/1 IN;color:#FFD84D;-webkit-text-stroke:20px #0d0d0d;paint-order:stroke fill;opacity:0"><span id="sk">0</span>+</div>`+W('READY-MADE SKILLS','#fff',330,50,'',37.6)+SV(G(40.1,`${I('bolt',200,330,90,'#5ac8ff','','rgba(13,13,13,.6)')}${I('code',350,330,90,'#5ac8ff','','rgba(13,13,13,.6)')}${I('mail',500,330,90,'#5ac8ff','','rgba(13,13,13,.6)')}${I('photo',650,330,90,'#5ac8ff','','rgba(13,13,13,.6)')}${I('world',800,330,90,'#5ac8ff','','rgba(13,13,13,.6)')}`),'top:120px;height:440px');
 if(k==='best')h=SV(G(45.6,`${I('device-laptop',380,190,190,'#fff','','rgba(13,13,13,.6)')}${I('lock',600,190,150,'#4be08a','','rgba(13,13,13,.6)')}`),'top:110px')+W('RUNS ON YOUR COMPUTER','#fff',420,52,'',46.6)+W('DATA STAYS WITH YOU','#4be08a',500,52,'',48.4);
 if(k==='handy')h=`<div class="a" style="left:0;top:-130px;width:1080px;height:1920px;background:#000"><img id="himg" style="display:block;width:1080px;height:1920px" src="snip/handy/001.jpg"></div>`;
 if(k==='cta')h=W('COMMENT','#fff',260,64,'',55.6)+W('IRON MAN','#FFD84D',350,140,'im',56.1)+W('FOR THE FULL SETUP','#fff',520,44,'',56.6);
 if(rings)h=RINGS()+h;
 if(el.dataset.k!==k+a){el.dataset.k=k+a;el.innerHTML=h}
 const out=cl((b-s)/.25),lt=s-a;
 el.querySelectorAll('[data-t]').forEach(e=>{const q=eo(p(s,+e.dataset.t,.45));const o=q*out;
   if(e.tagName==='g'){e.setAttribute('opacity',o);e.style.transform=`translateY(${(1-q)*18}px)`;e.style.transformBox='fill-box'}
   else{e.style.opacity=o;const z=e.dataset.z?` scale(${1+.04*cl((s-e.dataset.t)/4)})`:'';e.style.transform=`translateY(${(1-q)*24}px)${z}`}});
 const rg=$('rg');if(rg){rg.style.opacity=.9*eo(p(s,a,.6))*out;[['r1',14],['r2',-9],['r3',5]].forEach(([id,v])=>{const r=$(id);if(r)r.setAttribute('transform',`rotate(${s*v})`)})}
 if(k==='prob'){const n=String(1+Math.min(93,Math.floor(lt*20))).padStart(3,'0');const g=$('gimg'),gb=$('gbg');if(g){g.src=`snip/graph/${n}.jpg`;gb.src=g.src}}
 if(k==='found'){const e=$('stars');if(e)e.textContent=Math.round(19800*eo(p(s,22.4,1.2))).toLocaleString('en-IN')}
 if(k==='skills'){const e=$('sk');if(e)e.textContent=Math.round(13000*eo(p(s,37.3,1.4))).toLocaleString('en-IN')}
 if(k==='wish'){const e=$('jw');if(e)e.style.letterSpacing=(.04+.25*eo(p(s,13.0,1.4)))+'em'}
 if(k==='orb'){const i=Math.min(ENV.length-1,Math.max(0,Math.floor(lt*60)));const v=ENV[i]||0;const o=$('orb'),g=$('glow');
   if(o){o.style.transform=`scale(${1+.08*v+.015*Math.sin(lt*2.4)})`;g.style.opacity=.45+.55*v;$('cl1').style.transform=`translate(${Math.sin(lt*.8)*40}px,${Math.cos(lt*.6)*18}px) rotate(${-8+Math.sin(lt*.5)*6}deg)`;$('cl2').style.transform=`translate(${Math.cos(lt*.7)*50}px,${Math.sin(lt*.9)*14}px) rotate(${-10+Math.cos(lt*.4)*5}deg)`;
   $('orbw').style.opacity=eo(p(s,a,.5))}}
 {const sb=$('sub');if(sb){sb.style.top='1370px';sb.style.visibility=(k==='handy'?'hidden':'visible')}}
 if(k==='handy'){const hi=$('himg');if(hi)hi.src=`snip/handy/${String(1+Math.min(155,Math.floor(lt/(b-a)*156))).padStart(3,'0')}.jpg`}
}

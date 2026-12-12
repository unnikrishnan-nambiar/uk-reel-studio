// Astra (WiFi template): explainer cards on the video. Keys: prob, solve, plans, uc1, uc2, uc3, fast, cta.
function ui(s,c){const k=c[4],el=$('ui');let h='';
 const box=(x,y,w,hh,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="28" fill="${fill}" stroke="#0d0d0d" stroke-width="8"/>`;
 if(k==='prob'){h=SV(`${box(120,60,720,220,'#fff')}${TX(480,150,'Everyone says',60,'#0d0d0d')}${TX(480,235,'GPT 7',120,'#0d0d0d')}`)}
 if(k==='solve'){h=SV(`${box(90,40,780,300,'#0d0d0d')}${TX(480,160,'GPT-6.3 Astra',110,'#FFD84D')}${TX(480,260,'Rolling out 11 Dec',56,'#fff')}`)}
 if(k==='plans'){const L=['Plus','Pro','Business','Edu','Enterprise'];h=SV(`${L.map((t,i)=>box(120+(i%2)*400,40+Math.floor(i/2)*100,360,80,i%2?'#fff':'#FFD84D')+TX(300+(i%2)*400,100+Math.floor(i/2)*100,t,46,'#0d0d0d')).join('')}${TX(480,400,'ChatGPT + Codex',50,'#fff')}`)}
 if(k==='uc1'){h=SV(`${box(120,40,720,90,'#0d0d0d')}${TX(480,102,'1 · Speaking practice',52,'#fff')}${box(260,170,440,90,'#fff')}${TX(480,228,'Say it in English',44,'#0d0d0d')}${box(260,290,440,90,'#FFD84D')}${TX(480,348,'Native audio + video',44,'#0d0d0d')}`)}
 if(k==='uc2'){const v=[70,45,88,60];h=SV(`${box(120,40,720,90,'#0d0d0d')}${TX(480,102,'2 · Business analysis',52,'#fff')}${v.map((y,i)=>`<rect x="${200+i*150}" y="${400-y*2.2}" width="100" height="${y*2.2}" fill="#FFD84D" stroke="#0d0d0d" stroke-width="6"/>`).join('')}`)}
 if(k==='uc3'){h=SV(`${box(120,40,720,90,'#0d0d0d')}${TX(480,102,'3 · More usage',52,'#fff')}${TX(480,290,'3×',200,'#FFD84D')}${TX(480,380,'Astra usage vs GPT-6.2',44,'#fff')}`)}
 if(k==='fast'){h=SV(`${box(160,120,640,200,'#fff')}${TX(480,250,'25% faster',96,'#0d0d0d')}`)}
 if(k==='cta'){h=SV(`${box(120,80,720,260,'#0d0d0d')}${TX(480,190,'Comment ASTRA',96,'#FFD84D')}${TX(480,280,'for the free guide',48,'#fff')}`)}
 el.innerHTML=h;el.dataset.k=k+a;
}

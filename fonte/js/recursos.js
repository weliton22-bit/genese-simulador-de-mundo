// Gênese — recursos.js (parte 3 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== RECURSOS NATURAIS ==================
const ORE={1:{n:'Pedras',key:'stone',amt:8,col:'#9a948a'},2:{n:'Ferro',key:'iron',amt:6,col:'#b8683a'},3:{n:'Prata',key:'silver',amt:5,col:'#dfe6ee'},4:{n:'Ouro',key:'gold',amt:5,col:'#ffd24a'},5:{n:'Mithril',key:'mithril',amt:4,col:'#8fe6ff'}};
const ore=new Uint8Array(W*H), oreAmt=new Uint8Array(W*H); let oreCells=new Set();
function oreSprite(k){
  return mk4(14,10,7,8.6,g=>{
    const rock=k===1?['#b4aea4','#7a746c']:['#7d766e','#4e4842'];
    g.fillStyle=lg(g,2,2,12,9,rock[0],rock[1]); ell(g,5,6.4,4.2,3); ell(g,9.6,7,3.4,2.4); ell(g,7.4,4.2,3,2.6);
    g.fillStyle='rgba(255,255,255,.18)'; ell(g,6.2,3.2,1.6,0.8);
    if (k===1){ g.fillStyle='#8c867c'; ell(g,2.4,8.2,1.6,1.1); ell(g,12,8.6,1.4,0.9); return; }
    const c={2:['#c0703a','#7a3c18'],3:['#f4f8fc','#a8b4c0'],4:['#ffe27a','#c8901c'],5:['#c8f6ff','#3ab4e0']}[k];
    if (k===5||k===3){ for (const [x,y,h] of [[5,6,5],[8,5.4,6.4],[10.4,6.6,4]]){ g.fillStyle=lg(g,x-1,y-h,x+1,y,c[0],c[1]); poly(g,[x-1.2,y,x,y-h,x+1.2,y]); } }
    else { g.fillStyle=c[1]; for (const [x,y] of [[4.4,5.6],[7.6,4.2],[9.6,6.8],[6.2,7.6]]) ell(g,x,y,1.1,0.8); g.fillStyle=c[0]; for (const [x,y] of [[4.2,5.3],[7.4,3.9],[9.4,6.5],[6,7.3]]) ell(g,x,y,0.6,0.45); }
  });
}
const ORE_SPR={}; for (let k=1;k<=5;k++) ORE_SPR[k]=oreSprite(k);
FX.mithGlow=glowTex('120,220,255'); FX.goldGlow=glowTex('255,210,80');
function placeOre(i,k){
  const t=type[i]; if (t<=1||t===LAVA||bAt[i]) return;
  ore[i]=k; oreAmt[i]=ORE[k].amt; oreCells.add(i);
  if (t===FOREST) setType(i,GRASS);
}
function oreHeld(c,r,dt,k){
  spawnTimer-=dt; if (spawnTimer>0) return; spawnTimer=0.12;
  forBrush(c.x,c.y,Math.max(0,r-1),(x,y,i,d)=>{ if (!ore[i] && rnd()<(d===0?1:0.45)) placeOre(i,k); });
  for (let q=0;q<4;q++) spawn('dust',(c.x+0.5+(rnd()-.5)*2)*S,(c.y+0.5+(rnd()-.5)*2)*S);
}
function drawOres(x0,y0,x1,y1){
  for (const i of oreCells){
    if (!ore[i] || type[i]<=1 || type[i]===LAVA){ ore[i]=0; oreCells.delete(i); continue; }
    const x=i%W, y=(i/W)|0; if (x<x0||x>x1||y<y0||y>y1) continue;
    const k=ore[i], sp=ORE_SPR[k], px=(x+0.5)*S+(hash(x,y,31)-.5)*5, py=(y+0.75)*S+(hash(x,y,32)-.5)*3;
    ctx.drawImage(sp.c,px-sp.fx,py-sp.fy,sp.w,sp.h);
    if (k===5||k===4||k===3){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=(k===5?0.5:0.22)+0.25*Math.sin(time*3+i);
      ctx.drawImage(k===5?FX.mithGlow:k===4?FX.goldGlow:FX.mithGlow,px-9,py-12,18,18); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
      if (k===5 && rnd()<0.02) mfx.push({x:px+(rnd()-.5)*6,y:py-6,vx:0,vy:-8,life:0.8,col:'#bff4ff',r:0.6}); }
  }
}
let oreGone=[];
function regrowOre(){ for (let q=oreGone.length-1;q>=0;q--){ const [i,k,y]=oreGone[q]; if (year<y) continue; oreGone.splice(q,1); const t=type[i]; if (t>1 && t!==LAVA && !bAt[i] && !ore[i]) placeOre(i,k); } }
function nearestOre(c,R){
  // sorteia entre as minas próximas; as mais raras têm mais chance de ser escolhidas
  const cx=c.x/S, cy=c.y/S, L=[]; let tot=0;
  for (const i of oreCells){ if (!ore[i]) continue; const dx=i%W+0.5-cx, dy=((i/W)|0)+0.5-cy, d=Math.hypot(dx,dy); if (d>R) continue; const w=(1+ore[i]*0.8)/(1+d*0.15); L.push([i,w]); tot+=w; }
  if (!L.length) return -1; let r=rnd()*tot; for (const [i,w] of L){ r-=w; if (r<=0) return i; } return L[L.length-1][0];
}
function oreArrived(v,key){
  const KG=v.kingdom;
  if (key==='silver'){ v.silver--; v.food+=6; v.wood+=3; v.stone+=3; v.riches=(v.riches||0)+1; }
  if (key==='gold'){ v.gold--; v.food+=12; v.wood+=6; v.stone+=6; v.riches=(v.riches||0)+3; }
  if (key==='mithril'){ KG.mithril=(KG.mithril||0)+1; if (!KG.mithLog){ KG.mithLog=true; logEvent('💎 '+v.name+' encontrou mithril! Com uma forja, o '+KG.name+' poderá fazer armas lendárias', '#8fe6ff'); } }
  if ((key==='gold'||key==='silver') && !v.richLog){ v.richLog=true; logEvent('💰 '+v.name+' começou a enriquecer com '+(key==='gold'?'ouro':'prata'), '#ffd24a'); }
}
function oreNearVillage(v){ for (const i of oreCells) if (ore[i] && Math.hypot(i%W-v.cx,((i/W)|0)-v.cy)<22) return true; return false; }
// fila de efeitos do Cataclismo (chuva de meteoros, raios em cadeia, tremores)
let cataQ=[];
function cataTick(dt){ updateDisasters(dt); for (let k=cataQ.length-1;k>=0;k--){ const q=cataQ[k]; q.t-=dt; if (q.t<=0){ cataQ.splice(k,1); try{ q.fn(); }catch(e){} } } }
function meteorShower(cx,cy,r){
  const n=10+Math.round(r*2), rad=6+r*1.5;
  for (let k=0;k<n;k++){ const a=Math.random()*Math.PI*2, d=Math.sqrt(Math.random())*rad, x=Math.round(cx+Math.cos(a)*d), y=Math.round(cy+Math.sin(a)*d*0.8);
    cataQ.push({t:k*0.22+Math.random()*0.15, fn:()=>launchMeteor(Math.max(0,Math.min(W-1,x)),Math.max(0,Math.min(H-1,y)),1.6+Math.random()*1.6)}); }
  logEvent('🌠 Uma chuva de meteoros caiu do céu!','#ffb46b');
}
function chainLightning(cx,cy){
  lightningAt(cx,cy);
  let px=(cx+.5)*S, py=(cy+.5)*S; const hit=new Set(), steps=[];
  for (let j=0;j<6;j++){ let best=null, bd=(j?8:12)*S;
    for (const o of creatures){ if (!o.alive||hit.has(o)) continue; const d=Math.hypot(o.x-px,o.y-py); if (d<bd){ bd=d; best=o; } }
    if (!best) break; hit.add(best); px=best.x; py=best.y; steps.push([Math.floor(px/S),Math.floor(py/S)]); }
  steps.forEach((p,j)=>cataQ.push({t:0.14*(j+1), fn:()=>lightningAt(Math.max(0,Math.min(W-1,p[0])),Math.max(0,Math.min(H-1,p[1])))}));
}
function megaQuake(cx,cy,r){
  quakeAt(cx,cy,r+9); shake=Math.max(shake,14);
  for (const [t,dx,dy,rr] of [[0.8,4,-3,5],[1.6,-5,3,5],[2.4,2,4,4]]) cataQ.push({t, fn:()=>{ quakeAt(Math.max(0,Math.min(W-1,cx+dx)),Math.max(0,Math.min(H-1,cy+dy)),r+rr); shake=Math.max(shake,8); }});
  logEvent('💥 Um Grande Terremoto sacudiu o mundo!','#ffb46b');
}
function launchMeteor(cx,cy,R){ meteors.push({tx:cx*S+S/2, ty:cy*S+S/2, cx, cy, R, t:0, dur:0.85, x:0, y:0}); }
function updateMeteors(dt){
  for (let k=meteors.length-1;k>=0;k--){
    const m=meteors[k]; m.t+=dt;
    const e=Math.min(1,m.t/m.dur), q=e*e;
    m.x=m.tx+220*U*(1-q); m.y=m.ty-320*U*(1-q);
    for(let j=0;j<3;j++){ spawn('trail',m.x,m.y); spawn('spark',m.x,m.y); }
    if (e>=1){ if (onScreen(m.tx,m.ty)) SND.play('boom'); impact(m.cx,m.cy,m.R); if (m.treasure) meteorTreasure(m); meteors.splice(k,1); }
  }
  for (let k=flashes.length-1;k>=0;k--){ flashes[k].life+=dt; if(flashes[k].life>0.6) flashes.splice(k,1); }
  shake=Math.max(0,shake-dt*30);
  updateStrikes(dt);
}
let lastMetYear=-1, lastRareYear=0;
// ===== RUÍNAS de vilas destruídas =====
let ruins=[], ruinSites=[], ruinAt=new Map(), nextSite=1;
// ===== ARMAS LENDÁRIAS =====
let weapons=[], nextW=1;
// ===== DESAFIOS =====
let chal={done:{},st:{},f:{}};
function chalFlag(k){ chal.f[k]=year||1; }
function chalPower(){ chal.st.pow=year; }
const LW_KIND={Espada:['Lâmina','Espada'],Machado:['Machado','Fenda'],Lança:['Lança','Ponta'],Martelo:['Martelo','Malho'],Arco:['Arco','Corda']};
const LW_OF=['do Crepúsculo','da Aurora','das Marés','do Trovão','da Última Chama','do Inverno Eterno','dos Reis Antigos','da Lua Pálida','do Céu Partido','das Cinzas','da Montanha Funda','do Vento Norte'];
function weaponById(id){ return id?weapons.find(w=>w.id===id):null; }
function lwHolder(w){ return w&&w.hid?creatures.find(c=>c.id===w.hid&&c.alive):null; }
function newWeapon(c,kind,name,origin){
  const w={id:nextW++,kind,name,origin,year,owners:[],kills:0,hid:0,g:null,hue:(nextW*67)%360};
  weapons.push(w); giveWeapon(w,c,null); return w;
}
function giveWeapon(w,c,how){
  if (c.lw) return false;
  c.lw=w.id; w.hid=c.id; w.g=null; w.owners.push(c.name);
  const n=w.owners.length;
  if (how==='saque') logEvent('🗡️ '+c.name+' tomou a lendária '+w.name+' de quem derrotou ('+n+'º portador)','#c9a3ff');
  else if (how==='heranca') logEvent('📿 '+c.name+' herdou a lendária '+w.name+' ('+n+'º portador)','#c9a3ff');
  else if (how==='achou') logEvent('✨ '+c.name+' encontrou a lendária '+w.name+' caída no chão ('+n+'º portador)','#c9a3ff');
  return true;
}
function canForgeLW(KG){ return (KG.mithril||0)>=2 && weapons.length<5 && (KG.lwNext||0)<=year; }
function forgeLW(smith,KG){
  KG.mithril-=2; KG.lwNext=year+18;
  const v=smith.village; let best=null;
  for (const c of creatures) if (c.alive && c.kind==='human' && !c.lw && kOf(c)===KG && c.age>=KINDS.human.adult && c.role!=='bandido'){ const sc=(c.heroT?100:0)+(v&&v.leader===c?60:0)+(c.role==='soldado'?20:0)+(c.wins||0)*2; if (!best || sc>best.sc) best={c,sc}; }
  const who=best?best.c:smith, ks=Object.keys(LW_KIND).filter(k=>KG.race==='orc'?(k==='Machado'||k==='Martelo'):true), kind=ks[(rnd()*ks.length)|0];
  const L=LW_KIND[kind], name=L[(rnd()*L.length)|0]+' '+LW_OF[(rnd()*LW_OF.length)|0];
  const w=newWeapon(who,kind,name,'forjada em mithril por '+smith.name);
  logEvent('⚔️ O ferreiro '+smith.name+' forjou a lendária '+w.name+' ('+kind.toLowerCase()+' de mithril) e entregou a '+who.name+'!','#c9a3ff');
  for (let k=0;k<14;k++) spawn('spark',smith.x+(rnd()-.5)*10,smith.y-8);
}
function dropWeapon(c,cause){
  const w=weaponById(c.lw); c.lw=0; if (!w) return; w.hid=0;
  if (/velhice/.test(cause||'')){   // morreu de velhice: passa para alguém da família/vila
    let heir=null;
    if (c.village && c.village.alive && c.village.leader && c.village.leader.alive && !c.village.leader.lw) heir=c.village.leader;
    if (!heir) for (const o of creatures) if (o.alive && o!==c && o.kind==='human' && !o.lw && o.age>=KINDS.human.adult && ((c.village&&o.village===c.village)||(c.role==='bandido'&&o.role==='bandido'&&o.hide===c.hide))){ if (!heir || (o.wins||0)>(heir.wins||0)) heir=o; }
    if (heir){ giveWeapon(w,heir,'heranca'); return; }
  }
  w.g={x:c.x,y:c.y,t:150,k:c._hitBy||0};
}
function weaponsTick(){
  for (const w of [...weapons]){
    if (!w.g){ if (w.hid && !lwHolder(w)){ w.hid=0; w.g={x:0,y:0,t:0,k:0}; } else continue; }
    const g=w.g; g.t--;
    if (g.t>0){
      const near=(o,r)=>Math.hypot(o.x-g.x,o.y-g.y)<r*S;
      if (g.k && g.t<135){ const k=creatures.find(o=>o.id===g.k); if (k && k.alive && k.kind==='human' && !k.lw && near(k,6)){ giveWeapon(w,k,'saque'); continue; } }
      if (g.t<70) for (const o of creatures) if (o.alive && o.kind==='human' && !o.lw && o.state!=='preso' && o.age>=KINDS.human.adult && near(o,3)){ giveWeapon(w,o,'achou'); break; }
      continue;
    }
    weapons.splice(weapons.indexOf(w),1);
    logEvent('🌫️ A lendária '+w.name+' se perdeu no mundo depois de '+w.owners.length+' portador(es)','#9a8fb0');
  }
}
function lwText(c){ const w=weaponById(c.lw); if (!w) return ''; return w.name+' ('+w.kind.toLowerCase()+') · '+w.owners.length+'º portador · '+w.kills+' vitória(s) · '+w.origin+' no ano '+w.year; }
const CHAL=[
  {id:'heroi',t:'Nasce uma lenda',d:'Uma pessoa vira Herói (6 vitórias em luta ou derrotar um dragão).',p:()=>[chal.f.heroi?1:0,1]},
  {id:'ruinas',t:'Arqueólogos',d:'Um reino cresce sobre ruínas antigas e aprende com elas.',p:()=>[chal.f.ruinas?1:0,1]},
  {id:'dinastia',t:'Dinastia',d:'Um mesmo reino tem 5 governantes seguidos (o primeiro e mais quatro sucessores).',p:()=>[Math.max(0,...kingdoms.map(k=>k.reigns||0)),5]},
  {id:'heranca',t:'Herança de sangue',d:'Uma arma lendária passa pelas mãos de 3 portadores.',p:()=>[Math.max(chal.st.maxOwn||0,...weapons.map(w=>w.owners.length)),3]},
  {id:'orcs',t:'Resistir à invasão orc',d:'Um reino humano aguenta 15 anos seguidos em guerra contra os orcs sem cair.',p:()=>[chal.st.orcBest||0,15]},
  {id:'equilibrio',t:'Equilíbrio da natureza',d:'Predadores (lobos, raposas, ursos) e presas (ovelhas, vacas, coelhos) vivem juntos por 50 anos sem sumir.',p:()=>[chal.st.balStart?year-chal.st.balStart:0,50]},
  {id:'dragao',t:'Caçadores de dragão',d:'O povo derrota um dragão sem você usar poderes de ataque (raio, meteoro, fogo, lava, tempestade, terremoto) nos 3 anos antes.',p:()=>[chal.f.dragao?1:0,1]},
  {id:'paz',t:'Paz duradoura',d:'Com 3 ou mais reinos no mundo, 50 anos seguidos sem nenhuma guerra.',p:()=>[chal.st.peaceStart?year-chal.st.peaceStart:0,50]},
  {id:'imperio',t:'Grande império',d:'Um único reino com 15 vilas.',p:()=>[Math.max(0,...kingdoms.map(k=>villages.filter(v=>v.kingdom===k).length)),15]},
  {id:'populoso',t:'Mundo cheio',d:'300 pessoas vivendo ao mesmo tempo.',p:()=>[pop.human||0,300]},
  {id:'criador',t:'Mãos do criador',d:'Use as três sementes de bioma: Relva, Savana e Pântano.',p:()=>[['meadow','savanna','swamp'].filter(k=>chal.f['seed_'+k]).length,3]},
  {id:'guardiao',t:'Guardião de uma lenda',d:'Um herói que você marcou como ⭐ favorito vive até morrer de velhice.',p:()=>[chal.f.guardiao?1:0,1]},
  {id:'dominio',t:'Império do Mundo',d:'O reino que você protege 👑 domina todas as vilas do mundo (pelo menos 4).',p:()=>[chal.f.dominio?1:0,1]},
  {id:'futuro',t:'Rumo ao futuro',d:'Um reino chega à Era Futurista.',p:()=>[Math.max(0,...kingdoms.map(k=>k.tech||0)),4]},
  {id:'antigo',t:'Mundo antigo',d:'Chegue ao ano 200.',p:()=>[year,200]},
];
function chalTick(){
  if (!gameStarted || menuOpen) return;
  const st=chal.st;
  // guerra contra orcs
  let best=0; st.ow=st.ow||{};
  for (const K of kingdoms){ if (K.race==='orc') continue; const atOrc=[...K.wars].some(id=>{ const o=kingdoms.find(q=>q.id===id); return o&&o.race==='orc'; });
    if (atOrc){ if (st.ow[K.id]===undefined) st.ow[K.id]=year; best=Math.max(best,year-st.ow[K.id]); } else delete st.ow[K.id]; }
  st.orcBest=Math.max(st.orcBest||0,best);
  // equilíbrio
  const pred=(pop.wolf||0)+(pop.fox||0)+(pop.bear||0), prey=(pop.sheep||0)+(pop.cow||0)+(pop.rabbit||0);
  if (pred>=4 && prey>=10){ if (!st.balStart) st.balStart=year; } else st.balStart=0;
  // paz
  if (kingdoms.length>=3 && kingdoms.every(k=>!k.wars.size)){ if (!st.peaceStart) st.peaceStart=year; } else st.peaceStart=0;
  st.maxOwn=Math.max(st.maxOwn||0,...weapons.map(w=>w.owners.length));
  for (const C of CHAL){ if (chal.done[C.id]) continue; const [a,b]=C.p(); if (a>=b){ chal.done[C.id]=year; celebrate(C); } }
  if (!dpanelEl.classList.contains('hidden')) renderChal();
}
function celebrate(C){
  logEvent('🏆 Desafio concluído: '+C.t+'!','#ffd98a'); SND.play('win');
  const el=document.getElementById('celebr'); el.innerHTML='<div class="cbox">🏆 Desafio concluído!<br>'+C.t+'<small>'+C.d+'</small></div>';
  const cols=['#ffd24a','#ff7a7a','#7fd0ff','#a6f08a','#d9a6ff','#fff'];
  for (let k=0;k<46;k++){ const i=document.createElement('i'); i.style.left=(Math.random()*100)+'vw'; i.style.background=cols[k%cols.length]; i.style.animationDuration=(1.6+Math.random()*1.8)+'s'; i.style.animationDelay=(Math.random()*0.6)+'s'; el.appendChild(i); }
  el.classList.remove('hidden'); clearTimeout(celebrate.t); celebrate.t=setTimeout(()=>{ el.classList.add('hidden'); el.innerHTML=''; },3800);
}
function renderChal(){
  const box=document.getElementById('dBody'); let h='', n=0;
  for (const C of CHAL){ const [a,b]=C.p(), ok=!!chal.done[C.id]; if (ok) n++; const pc=ok?100:Math.max(0,Math.min(100,Math.round(a/b*100)));
    h+='<div class="chal'+(ok?' ok':'')+'"><b>'+(ok?'✅ ':'')+C.t+'</b><span>'+C.d+'</span><div class="cm"><i style="width:'+pc+'%"></i></div><em>'+(ok?'Concluído no ano '+chal.done[C.id]:Math.min(a,b)+' / '+b)+'</em></div>'; }
  box.innerHTML='<div style="margin:6px 0 2px;color:#ffd98a;font-weight:700">'+n+' de '+CHAL.length+' concluídos</div>'+h;
}
function drawBlade(x,y,ang,len,hue,a){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang);
  ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=a*0.55; ctx.drawImage(FX.fireGlow,-len*0.6,-len*0.6-len*0.4,len*1.2,len*1.2); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
  ctx.fillStyle='#5a3a22'; ctx.fillRect(-0.6,0,1.2,len*0.28);
  ctx.fillStyle='#d8c070'; ctx.fillRect(-1.6,-0.3,3.2,0.8);
  const gr=ctx.createLinearGradient(0,0,0,-len); gr.addColorStop(0,'hsl('+hue+',70%,85%)'); gr.addColorStop(1,'hsl('+hue+',90%,70%)');
  ctx.fillStyle=gr; ctx.beginPath(); ctx.moveTo(-0.8,0); ctx.lineTo(-0.7,-len*0.8); ctx.lineTo(0,-len); ctx.lineTo(0.7,-len*0.8); ctx.lineTo(0.8,0); ctx.fill();
  ctx.restore();
}
function drawWeapons(){
  for (const c of creatures){ if (!c.alive || !c.lw || !onScreen(c.x,c.y)) continue; const w=weaponById(c.lw); if (!w) continue; const sz=c.tr?c.tr.sz:1;
    drawBlade(c.x+(c.facing||1)*4.2*sz,c.y-5.5*sz,(c.facing||1)*0.5+Math.sin(time*3+c.id)*0.08,7.5*sz,w.hue,0.7+0.3*Math.sin(time*4+c.id));
    if (rnd()<0.04) spawn('spark',c.x+(c.facing||1)*5*sz,c.y-11*sz); }
  for (const w of weapons){ const g=w.g; if (!g || g.t<=0 || !onScreen(g.x,g.y)) continue; const a=0.6+0.4*Math.sin(time*6);
    drawBlade(g.x,g.y-1,1.45,9,w.hue,a); if (rnd()<0.08) spawn('spark',g.x+(rnd()-.5)*6,g.y-3); }
}
// evento raro: meteoro natural com tesouro
function rareMeteorYear(){
  if (!LAWS.meteoros || !gameStarted || year<12 || year-lastRareYear<20 || rnd()>1/45) return;
  for (let k=0;k<400;k++){
    const x=6+((rnd()*(W-12))|0), y=6+((rnd()*(H-12))|0), i=y*W+x, t=type[i];
    if (t<=1||t===LAVA||t===SNOW||owner[i]) continue;
    if (villages.some(v=>Math.hypot(v.cx-x,v.cy-y)<12)) continue;
    let land=0; for (let dy=-3;dy<=3;dy++) for (let dx=-3;dx<=3;dx++){ const tt=T_(x+dx,y+dy); if (tt>1&&tt!==LAVA) land++; } if (land<40) continue;
    lastRareYear=year; lastMetYear=year;
    const k2=rnd()<0.3?5:4;
    meteors.push({tx:x*S+S/2, ty:y*S+S/2, cx:x, cy:y, R:2, t:0, dur:1.1, x:0, y:0, treasure:k2});
    return;
  }
}
function meteorTreasure(m){
  const k=m.treasure; let n=0;
  for (let dy=-4;dy<=4;dy++) for (let dx=-4;dx<=4;dx++){ const d=Math.hypot(dx,dy); if (d<1.2||d>3.6) continue; const x=m.cx+dx, y=m.cy+dy; if (x<0||y<0||x>=W||y>=H) continue;
    const i=y*W+x, t=type[i]; if (t<=1||t===LAVA||bAt[i]||rnd()<0.45) continue; placeOre(i,k); n++; }
  if (!n){ const i=m.cy*W+m.cx; if (type[i]===LAVA){ type[i]=ROCK; markDirty(m.cx,m.cy); } placeOre(i,k); }
  const near=[]; for (const v of villages){ const d=Math.hypot(v.cx-m.cx,v.cy-m.cy); if (d<38 && !near.includes(v.kingdom)) near.push(v.kingdom); }
  let close=null, cd=1e9; for (const v of villages){ const d=Math.hypot(v.cx-m.cx,v.cy-m.cy); if (d<cd){ cd=d; close=v; } }
  logEvent('☄️ Um meteoro caiu'+(close&&cd<40?' perto de '+close.name:' numa terra distante')+' e deixou um depósito de '+(k===5?'MITHRIL':'OURO')+' no chão!', k===5?'#8fe6ff':'#ffd24a');
  if (near.length>=2){
    for (let a=0;a<near.length;a++) for (let b=a+1;b<near.length;b++){ const A=near[a], B=near[b]; A.rel[B.id]=(A.rel[B.id]??30)-30; B.rel[A.id]=A.rel[B.id]; }
    logEvent('⚔️ O '+near[0].name+' e o '+near[1].name+' começaram a disputar o tesouro do meteoro', '#ff8a5a');
  }
}
function impact(cx,cy,R){
  if (year!==lastMetYear && gameStarted){ lastMetYear=year; let near=null, nd=1e9; for (const v of villages){ const d=Math.hypot(v.cx-cx,v.cy-cy); if (d<nd){ nd=d; near=v; } } addHistory('☄️ Um meteoro caiu do céu'+(near&&nd<25?' perto de '+near.name:''), '#ffb36b'); }
  const r2=Math.ceil(R*1.7);
  for (let dy=-r2;dy<=r2;dy++) for (let dx=-r2;dx<=r2;dx++){
    const x=cx+dx, y=cy+dy; if(x<0||y<0||x>=W||y>=H) continue;
    const i=y*W+x, d=Math.sqrt(dx*dx+dy*dy);
    if (d<=R*0.55){
      const wasWater=type[i]<=1;
      height[i]=Math.max(0.45, height[i]-0.12);
      fire[i]=0; wet[i]=0;
      if (wasWater){ type[i]=ROCK; for(let q=0;q<2;q++) spawn('steam',x*S+rnd()*S,y*S+rnd()*S); }
      else type[i]=LAVA;
      markDirty(x,y);
    } else if (d<=R){
      height[i]=clamp(height[i]+0.04*(1-Math.abs(d-R*0.8)/R),0,1);
      if (type[i]===SHALLOW && rnd()<0.6){ height[i]=0.41; type[i]=SAND; spawn('steam',x*S+S/2,y*S+S/2); }
      else if (type[i]>1) type[i]= hash(x,y,77)<0.6?ROCK:BURNT;
      fire[i]=0; markDirty(x,y);
    } else if (d<=R*1.7){
      wet[i]=0;
      if (rnd()<0.55) ignite(i);
    }
  }
  const px=cx*S+S/2, py=cy*S+S/2;
  for (const c of creatures) if (Math.hypot(c.x-px,c.y-py)<R*S*1.05) die(c,'meteoro');
  for (const b of [...buildings]) if (Math.hypot((b.x+0.5)*S-px,(b.y+0.5)*S-py)<R*S*1.05) destroyBuilding(b,null);
  for (let k=0;k<70;k++) spawn('debris',px,py);
  for (let k=0;k<90;k++) spawn('spark',px+(rnd()-.5)*R*S,py+(rnd()-.5)*R*S,{vy:(-30-rnd()*60)*U,vx:(rnd()-.5)*80*U});
  for (let k=0;k<40;k++) spawn('smoke',px+(rnd()-.5)*R*S*1.4,py+(rnd()-.5)*R*S*1.4,{s:(5+rnd()*6)*U,max:2.5+rnd()*2});
  flashes.push({x:px,y:py,r:R*S*2.4,life:0});
  shake=14;
}


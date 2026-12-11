// Gênese — lendarios.js (parte 6 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== LENDÁRIOS: DRAGÃO ==================
let dragons=[], nextDragon=1, lastDragonYear=-99;
const LEGENDS=[{id:'bearking',name:'Urso-Rei das Montanhas',need:()=>villages.some(v=>v.level>=2),needTxt:'🔒 Desbloqueia quando um acampamento crescer e virar vila (nível 2)'},
  {id:'serpent',name:'Serpente Gigante',need:()=>villages.some(v=>v.level>=3),needTxt:'🔒 Desbloqueia quando uma vila virar cidade (nível 3)'}];
const unlocked=new Set();
function checkUnlocks(){
  for (const L of LEGENDS) if (!unlocked.has(L.id) && L.need()){ unlocked.add(L.id); logEvent('🔓 Novo lendário desbloqueado: '+L.name+'! Veja a aba Lendários','#ffd36b'); if (tab==='lendarios') buildTools(); }
}
const DRAGON_NAMES=['Vharzul','Ignareth','Skorvath','Morgrath','Calderyx','Pyrrhax','Zarvenna','Ourokhal','Thessrax','Nyrmor'];
const DRAGON_LOOKS=[{b:'#9a2e20',d:'#5a1712',belly:'#e8b062',w:'#6a1c15',wm:'#c0503a'},{b:'#2f6a40',d:'#173522',belly:'#d8c47a',w:'#1f4a2c',wm:'#5a9a62'},{b:'#4a4068',d:'#221d36',belly:'#c9a7d8',w:'#2c2548',wm:'#7a68a8'},{b:'#2e2a24',d:'#100e0c',belly:'#e8c45a',w:'#3a2e1e',wm:'#d8a640'}];
const ANCIENT_NAMES=['Aurelion, o Ancestral','Kragmor, o Ancestral','Vélthara, a Ancestral','Ozzarim, o Ancestral'];
const DRAGON_TXT={dormindo:'Dormindo no covil 💤',voltando:'Voando de volta para o covil',caçando:'Caçando 🔥',comendo:'Devorando a presa 🍖'};
function findLair(cx,cy){
  let best=-1, bd=1e9;
  for (let y=Math.max(1,cy-40);y<Math.min(H-1,cy+40);y++) for (let x=Math.max(1,cx-40);x<Math.min(W-1,cx+40);x++){
    const i=y*W+x, t=type[i]; if (t!==MOUNTAIN&&t!==SNOW) continue;
    if (dragons.some(d=>Math.hypot(d.lair%W-x,((d.lair/W)|0)-y)<14)) continue;
    let n=0; for (const [dx,dy] of DIRS){ const tt=T_(x+dx,y+dy); if (tt===MOUNTAIN||tt===SNOW) n++; }
    let m=0; for (let yy=-3;yy<=3;yy++) for (let xx=-3;xx<=3;xx++){ const tt=T_(x+xx,y+yy); if (tt===MOUNTAIN||tt===SNOW) m++; }
    const dd=Math.hypot(x-cx,y-cy)*0.5-m; if (dd<bd){ bd=dd; best=i; }
  }
  return best;
}
function summonDragon(cx,cy,natural,ancient,quiet){
  if (dragons.filter(d=>d.alive).length>=2){ if (!natural) flashHint('🐉 Já existem 2 dragões neste mundo (é o máximo)'); return false; }
  const lair=findLair(cx,cy);
  if (lair<0){ if (!natural) flashHint('🐉 O dragão precisa de uma montanha por perto para fazer o covil'); return false; }
  const used=dragons.map(d=>d.name), free=DRAGON_NAMES.filter(n=>!used.includes(n));
  const name=ancient?ANCIENT_NAMES[(rnd()*ANCIENT_NAMES.length)|0]:(free[(rnd()*free.length)|0]||'Vharzul');
  const lx=(lair%W+0.5)*S, ly=(((lair/W)|0)+0.7)*S;
  const d={kind:'dragon',id:nextDragon++,name,look:ancient?3:(rnd()*3)|0,anc:!!ancient,x:natural?lx:(cx+.5)*S,y:natural?ly:(cy+.5)*S,alt:natural?0:70,lair,lx,ly,
    hp:1500,maxHp:1500,alive:true,raid:0,hunger:natural?50:40,state:natural?'dormindo':'voltando',target:null,facing:1,anim:rnd()*10,breath:0,bcd:0,kills:0,age:0,think:0,idle:0,rally:0,angry:0,lastLog:-99,clock:0,fade:1.5};
  if (ancient){ d.hp=d.maxHp=3200; }
  dragons.push(d);
  if (quiet) return true;
  logEvent(ancient?`🐲 ${name} despertou! Um Dragão Ancestral voa sobre o mundo`:natural?`🐉 Um dragão chamado ${name} despertou nas montanhas!`:`🐉 O dragão ${name} chegou e fez seu covil nas montanhas`, '#ff9a5a');
  if (ancient){ shake=Math.max(shake,9); showBanner('🐲 '+name,'O Dragão Ancestral despertou',true,3400); }
  shake=Math.max(shake,5);
  return true;
}
function dragonYear(){
  for (const d of dragons) if (d.alive) dragonHunt(d);
  if (!LAWS.dragoes || dragons.some(d=>d.alive) || year-lastDragonYear<30 || !villages.some(v=>v.level>=3) || rnd()>0.03) return;
  for (let k=0;k<400;k++){ const x=(rnd()*W)|0, y=(rnd()*H)|0, t=type[y*W+x]; if (t===MOUNTAIN||t===SNOW){ summonDragon(x,y,true); return; } }
}
function dragonPrey(d){
  let best=null, bs=1e9;
  for (const c of creatures){
    if (!c.alive) continue;
    const w=(c.kind==='sheep'||c.kind==='cow')?1:(c.kind==='wolf'||c.kind==='bear')?1.2:c.kind==='human'?((d.hunger>85||d.angry>0)?1.3:4):0;
    if (!w || Math.hypot(c.x-d.lx,c.y-d.ly)>55*S) continue;
    const sc=Math.hypot(c.x-d.x,c.y-d.y)*w; if (sc<bs){ bs=sc; best=c; }
  }
  return best;
}
function flyTo(d,tx,ty,sp,alt,dt){
  const dx=tx-d.x, dy=ty-d.y, dd=Math.hypot(dx,dy);
  if (Math.abs(dx)>3) d.facing=dx>0?1:-1;
  const st=Math.min(dd,sp*dt); if (dd>0){ d.x+=dx/dd*st; d.y+=dy/dd*st; }
  d.alt+=(alt-d.alt)*Math.min(1,dt*1.5);
  return dd;
}
function updateDragons(dt){
  for (let k=dragons.length-1;k>=0;k--){
    const d=dragons[k];
    if (!d.alive){ d.fade-=dt*0.35; d.alt=Math.max(0,d.alt-dt*80); if (d.fade<=0){ dragons.splice(k,1); if (selected===d) select(null); } continue; }
    updateDragon(d,dt);
  }
}
function updateDragon(d,dt){
  d.anim+=dt; d.clock+=dt; d.age+=dt/SEC_PER_YEAR; d.bcd-=dt; d.idle-=dt; d.angry=Math.max(0,d.angry-dt);
  if (d.state!=='dormindo') d.hunger=Math.min(100,d.hunger+dt*0.9);
  if (d.breath>0){ d.breath-=dt; if (d.breath<=0) dragonBurn(d); }
  if (d.hp<d.maxHp*0.3 && d.state!=='voltando' && d.state!=='dormindo' && Math.hypot(d.x-d.lx,d.y-d.ly)>5*S){ d.state='voltando'; d.target=null; logEvent(`🐉 Ferido, o dragão ${d.name} fugiu de volta para o covil`, '#ffb36b'); }
  switch (d.state){
    case 'dormindo':
      d.alt=Math.max(0,d.alt-dt*20);
      d.hunger=Math.min(100,d.hunger+dt*0.3);
      d.hp=Math.min(d.maxHp,d.hp+d.maxHp*0.007*dt);
      if (d.hunger>45 && d.hp>d.maxHp*0.9 && d.idle<=0){ d.state='caçando'; d.target=null; d.think=0; d.rallyLogged=false; d.raid=0; }
      if (rnd()<dt*0.5) spawn('smoke',d.x+d.facing*18,d.y-8,{s:1.4*U});
      break;
    case 'voltando': {
      const dd=Math.hypot(d.lx-d.x,d.ly-d.y);
      flyTo(d,d.lx,d.ly,80,dd>3*S?55:0,dt);
      if (dd<3 && d.alt<4){ d.state='dormindo'; d.idle=30; d.target=null; }
      break; }
    case 'comendo':
      d.alt=Math.max(0,d.alt-dt*30); d.eatT-=dt;
      if (d.eatT<=0){ d.state=d.hunger<25?'voltando':'caçando'; d.target=null; d.think=0; }
      break;
    case 'caçando': {
      d.think-=dt;
      if (d.raid>=3 && d.angry<=0){ d.state='voltando'; d.target=null; break; }
      if (!d.target||!d.target.alive||d.think<=0){ d.think=1.5; d.target=dragonPrey(d); if (!d.target){ d.state='voltando'; break; } }
      const t=d.target, dd=Math.hypot(t.x-d.x,t.y-d.y);
      if (dd>2.2*S) flyTo(d,t.x,t.y,dd<6*S?55:90,dd<8*S?16:55,dt); else { d.alt+=(14-d.alt)*Math.min(1,dt*1.5); d.facing=t.x>d.x?1:-1; }
      if (dd<4.5*S && d.bcd<=0 && d.alt<30){ d.breath=0.7; d.bx=t.x; d.by=t.y; d.bcd=2.4; d.facing=t.x>d.x?1:-1;
        if (t.kind==='human' && t.village && d.clock-d.lastLog>15){ d.lastLog=d.clock; logEvent(`🐉 O dragão ${d.name} está atacando ${t.village.name}!`, '#ff7a4a'); } }
      break; }
  }
  rallyAgainst(d,dt);
}
function dragonBurn(d){
  const bx=d.bx, by=d.by, R=1.8*S, cx=Math.floor(bx/S), cy=Math.floor(by/S);
  for (let y=cy-2;y<=cy+2;y++) for (let x=cx-2;x<=cx+2;x++){ if (x<0||y<0||x>=W||y>=H) continue; if (Math.hypot(x-cx,y-cy)<=2.2 && rnd()<0.6) ignite(y*W+x); }
  for (const c of creatures){
    if (!c.alive || c.kind==='fish' || Math.hypot(c.x-bx,c.y-by)>R) continue;
    hurt(c,c.kind==='human'?40:75,'queimado pelo dragão '+d.name);
    if (!c.alive){ d.kills++; d.raid++; if (c===d.target){ d.hunger=Math.max(0,d.hunger-(c.kind==='human'?22:50)); d.state='comendo'; d.eatT=2.5; d.target=null; } }
  }
  for (const b of [...buildings]) if (!b.dead && Math.hypot((b.x+.5)*S-bx,(b.y+.9)*S-by)<R*1.3){ b.hp-=15; if (b.hp<=0) destroyBuilding(b,null); }
  flashes.push({x:bx,y:by,r:R*1.5,life:0});
  for (let k=0;k<8;k++){ spawn('spark',bx+(rnd()-.5)*R,by+(rnd()-.5)*R*0.6); if (k<4) spawn('smoke',bx+(rnd()-.5)*R,by-4); }
}
function dragonHurt(d,amt,by){
  if (!d.alive) return;
  d.hp-=amt; d.angry=20;
  if (d.state==='dormindo' && by){ d.state='caçando'; d.target=by; d.think=1.5; d.idle=0; if (!d.wokeLog || d.clock-d.wokeLog>30){ d.wokeLog=d.clock; logEvent(`🐉 O dragão ${d.name} acordou furioso no covil!`, '#ff7a4a'); } }
  if (by && d.state==='caçando' && rnd()<0.25) d.target=by;
  if (d.hp<=0) killDragon(d,by);
}
// ===== LÍDERES, REIS E HERÓIS =====
let leadCnt=0;
function winFight(a){ a.wins=(a.wins||0)+1; if (a.lw){ const w=weaponById(a.lw); if (w) w.kills++; } if (a.kind==='human' && a.wins>=6) makeHero(a,'venceu 6 batalhas'); }
function makeHero(c,why){
  if (!c.alive || c.heroT) return; c.heroT=true; addTrait(c,'heroi'); chalFlag('heroi');
  c.maxHp=Math.round(c.maxHp*1.4); c.hp=c.maxHp;
  const KG=kOf(c); logEvent('🦸 '+c.name+(KG?' ('+KG.name+')':c.role==='bandido'?' (bandido)':'')+' '+why+' e virou HERÓI!','#ffd36b');
  for (let k=0;k<10;k++) spawn('trail',c.x+(rnd()-.5)*10,c.y-6,{k:'dust',max:.6});
}
function leadScore(c){ return (c.heroT?100:0)+(c.wins||0)*3+Math.min(c.age,60)*0.4+(hasT(c,'sabio')?8:0)+(hasT(c,'veterano')?10:0)+(c.role==='soldado'?5:0); }
function leadTitle(c){
  const v=c.lead; if (!v || !v.alive) return '';
  const KG=v.kingdom, cap=KG && KG.cap===v, orc=c.race==='orc', F=c.sex==='F';
  return cap?(orc?'Chefe Supremo do '+KG.name:(F?'Rainha':'Rei')+' do '+KG.name):(orc?'Chefe do acampamento '+v.name:'Líder de '+v.name);
}
function titleOf(c){ const t=[]; if (c.lead&&c.lead.alive&&c.lead.leader===c) t.push('👑 '+leadTitle(c)); else if (c.chief) t.push('🏴 Chefe do bando'); if (c.heroT) t.push('🦸 Herói'); return t.join(' · '); }
function leadersTick(){
  if ((leadCnt++)%4) return;
  for (const KG of kingdoms){ if (KG.cap && KG.cap.alive && KG.cap.kingdom===KG) continue; let best=null; for (const v of villages) if (v.kingdom===KG && (!best || v.level>best.level || (v.level===best.level && v.id<best.id))) best=v; KG.cap=best; }
  const cand=new Map();
  for (const c of creatures) if (c.alive && c.kind==='human' && c.village && c.role!=='bandido' && c.state!=='preso' && c.age>=KINDS.human.adult){ let L=cand.get(c.village); if (!L) cand.set(c.village,L=[]); L.push(c); }
  for (const v of villages){
    const L=v.leader;
    if (L && (!L.alive || L.village!==v || L.role==='bandido' || L.state==='preso')){
      const cap=v.kingdom && v.kingdom.cap===v, t=cap?(L.race==='orc'?'O Chefe Supremo':L.sex==='F'?'A rainha':'O rei'):'';
      if (L.lead===v) L.lead=null; v.leader=null; v.leadWait=year+1;
      if (cap && !L.alive) logEvent('⚱️ '+t+' '+L.name+' morreu ('+(L.cause||'')+'). O '+v.kingdom.name+' espera um sucessor','#c9b07a');
    }
    if (v.leader || (v.leadWait||0)>year) continue;
    const C=cand.get(v); if (!C || !C.length) continue;
    let best=C[0]; for (const c of C) if (leadScore(c)>leadScore(best)) best=c;
    if (best.lead && best.lead!==v && best.lead.leader===best) best.lead.leader=null;
    v.leader=best; best.lead=v; if (v.kingdom && v.kingdom.cap===v) v.kingdom.reigns=(v.kingdom.reigns||0)+1;
    if (v.kingdom && v.kingdom.cap===v && year>1) logEvent('👑 '+best.name+(best.race==='orc'?' é o novo Chefe Supremo do ':best.sex==='F'?' é a nova rainha do ':' é o novo rei do ')+v.kingdom.name+'!',v.kingdom.color);
  }
  const gangs=new Map();
  for (const c of creatures){ if (!c.alive || c.role!=='bandido' || c.state==='preso'){ if (c.chief) c.chief=false; continue; } if (c.hide>=0){ let g=gangs.get(c.hide); if (!g) gangs.set(c.hide,g=[]); g.push(c); } else if (c.chief) c.chief=false; }
  for (const g of gangs.values()){ const ch=g.filter(c=>c.chief); if (g.length<3){ for (const c of ch) c.chief=false; continue; } if (ch.length===1) continue; for (const c of ch) c.chief=false;
    let best=g[0]; for (const c of g) if (((c.loots||0)*2+leadScore(c))>((best.loots||0)*2+leadScore(best))) best=c; best.chief=true; }
}
function drawCrown(x,y,k){   // k: 0 rei · 1 líder · 2 orc · 3 bandido
  const w=k===0?4.2:3.2, h=k===0?3.2:2.4;
  const col=k===2?'#e8dcc0':k===3?'#3a3438':'#ffd24a', dark=k===2?'#7a6a50':k===3?'#111':'#8a6410', gem=k===3?'#d63a3a':k===2?'#7fbf4a':'#e04a6a';
  ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=k===3?0.15:0.4; ctx.drawImage(FX.fireGlow,x-6,y-6,12,12); ctx.restore();
  ctx.fillStyle=col; ctx.strokeStyle=dark; ctx.lineWidth=0.45; ctx.beginPath();
  ctx.moveTo(x-w,y+h*0.5); ctx.lineTo(x-w,y-h*0.5); ctx.lineTo(x-w*0.5,y); ctx.lineTo(x,y-h*0.75); ctx.lineTo(x+w*0.5,y); ctx.lineTo(x+w,y-h*0.5); ctx.lineTo(x+w,y+h*0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle=gem; ell(ctx,x,y+h*0.15,0.65,0.55); if (k===0){ ell(ctx,x-w*0.6,y+h*0.2,0.45,0.4); ell(ctx,x+w*0.6,y+h*0.2,0.45,0.4); }
}
function drawLeaders(){
  for (const c of creatures){
    if (!c.alive || !(c.lead||c.chief||c.heroT) || !onScreen(c.x,c.y)) continue;
    const sz=c.tr?c.tr.sz:1;
    if (c.heroT){ const p=0.5+0.25*Math.sin(time*4+(c.id||0)); ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=p*0.5; ctx.strokeStyle='#ffd36b'; ctx.lineWidth=0.9; ctx.beginPath(); ctx.ellipse(c.x,c.y,6.5*sz,2.4*sz,0,0,7); ctx.stroke(); ctx.globalAlpha=p*0.35; ctx.drawImage(FX.fireGlow,c.x-6*sz,c.y-14*sz,12*sz,14*sz); ctx.restore(); }
    const lead=c.lead&&c.lead.alive&&c.lead.leader===c;
    if (lead||c.chief){ const y=c.y-16.5*sz+Math.sin(time*2+(c.id||0))*0.5; drawCrown(c.x,y,lead?(c.race==='orc'?2:(c.lead.kingdom&&c.lead.kingdom.cap===c.lead?0:1)):3); }
  }
}
function killDragon(d,by){
  d.alive=false; d.hp=0; d.state='morto'; d.fade=1.5; lastDragonYear=year; if (d.fav) favDied(d,'derrotado');
  if (by && by.kind==='human' && !by.hero){ by.hero=true; by.name+=' Matadragões'; }
  if (by && by.kind==='human') makeHero(by,'derrotou o dragão '+d.name);
  if (by && by.kind==='human' && (chal.st.pow===undefined || year-chal.st.pow>=3)) chalFlag('dragao');
  if (by && by.kind==='human' && !by.lw && weapons.length<6){ const kind=by.race==='orc'?'Machado':'Espada'; const w=newWeapon(by,kind,(kind==='Espada'?'Presa de ':'Garra de ')+d.name,'feita do dente do dragão '+d.name); logEvent('⚔️ '+by.name+' arrancou um dente do dragão e fez a lendária '+w.name+'!','#c9a3ff'); }
  const v=by&&by.village&&by.village.alive?by.village:null;
  logEvent(`⚔️ O dragão ${d.name} foi derrotado${by?' por '+by.name+(v?' de '+v.name:''):''}! Uma lenda chegou ao fim`, '#ffd36b');
  if (v){ v.food+=150; v.wood+=80; v.stone+=80; }
  shake=Math.max(shake,8); flashes.push({x:d.x,y:d.y,r:5*S,life:0});
  for (let k=0;k<12;k++) spawn('smoke',d.x+(rnd()-.5)*30,d.y-4);
  for (const c of creatures) if (c.dragon===d){ c.state='vagando'; c.wanderSet=false; c.dragon=null; c.hunt=false; }
}
function dragonHunt(d){
  if (d.huntOn && creatures.some(c=>c.alive&&c.hunt&&c.dragon===d)) return;
  d.huntOn=false;
  for (const K of kingdoms){
    if (!villages.some(v=>v.kingdom===K && v.level>=3)) continue;
    if (creatures.filter(c=>c.alive&&c.kind==='human'&&c.village&&c.village.kingdom===K).length<25) continue;
    const near=villages.some(v=>v.kingdom===K && Math.hypot(v.cx-d.lx/S,v.cy-d.ly/S)<70);
    if (!near) continue;
    const fs=creatures.filter(c=>c.alive&&c.kind==='human'&&c.village&&c.village.kingdom===K&&c.state!=='preso'&&c.age>=16&&c.age<55&&c.role!=='bandido'&&c.hp>c.maxHp*0.7);
    if (fs.length<8 || rnd()>(fs.some(c=>c.prof==='mago')?0.6:0.35)) continue;
    const rank=c=>c.prof==='mago'?3:c.role==='soldado'?2:c.prof==='cacador'?1.5:c.role==='policial'?1:0;
    const party=fs.sort((a,b)=>rank(b)-rank(a)).slice(0,16);
    for (const c of party){ c.state='dragao'; c.dragon=d; c.hunt=true; c.carry=null; c.target=null; }
    d.huntOn=true;
    logEvent('⚔️ '+K.name+' reuniu '+party.length+' guerreiros e partiu para caçar o dragão '+d.name+' no covil!','#9fd0ff');
    return;
  }
}
function rallyAgainst(d,dt){
  d.rally-=dt; if (d.rally>0) return; d.rally=0.6;
  if (d.state==='dormindo'||d.state==='voltando') return;
  const near=villages.filter(v=>Math.hypot((v.cx+.5)*S-d.x,(v.cy+.5)*S-d.y)<24*S);
  if (!near.length) return;
  const ks=new Set();
  for (const c of creatures){
    if (!c.alive||c.kind!=='human'||!c.village||!near.includes(c.village)||c.age<16||c.state==='preso'||c.role==='bandido') continue;
    if (c.state==='dragao'){ ks.add(c.village.kingdom); continue; }
    const fighter=c.role==='soldado'||c.role==='policial'||c.prof==='mago'||c.prof==='cacador'||(c.hp>c.maxHp*0.7&&(c.defend??(c.defend=rnd()<0.5)));
    if (!fighter){ if (d.alt<35 && Math.hypot(c.x-d.x,c.y-d.y)<6*S){ c.state='fugindo'; c.target=d; } continue; }
    c.state='dragao'; c.dragon=d; c.carry=null; c.target=null; ks.add(c.village.kingdom);
  }
  if (!ks.size || d.rallyLogged) return;
  d.rallyLogged=true;
  const K=[...ks];
  if (K.length>=2){
    logEvent(`🛡️ ${K.map(k=>k.name).join(' e ')} se uniram contra o dragão ${d.name}!`, '#9fd0ff');
    for (let a=0;a<K.length;a++) for (let b=a+1;b<K.length;b++) if (K[a].wars.has(K[b].id) && (K[a].race||'h')===(K[b].race||'h')) makePeace(K[a],K[b]);
  } else logEvent(`🛡️ ${K[0].name} pegou em armas contra o dragão ${d.name}`, '#9fd0ff');
}
function pickDragon(wx,wy){
  for (const d of dragons) if (d.alive && Math.hypot(d.x-wx,(d.y-d.alt-12)-wy)<28) return d;
  return null;
}
// ---- desenho ----
function drawDragonShape(g,L,f,sleeping){
  const wing=(front)=>{
    const tipY=sleeping?2:-6-26*f, o=front?3:-2;
    g.fillStyle=front?L.wm:L.w; g.globalAlpha*=front?0.95:0.85;
    g.beginPath(); g.moveTo(4+o,-5); g.lineTo(-2+o,tipY*0.55-5); g.lineTo(-16+o,tipY); g.lineTo(-14+o,tipY*0.5+1); g.lineTo(-22+o,tipY*0.35+2); g.lineTo(-8+o,-2); g.closePath(); g.fill();
    g.globalAlpha/=front?0.95:0.85;
    g.strokeStyle=L.d; g.lineWidth=1.3; g.lineCap='round';
    g.beginPath(); g.moveTo(4+o,-5); g.lineTo(-2+o,tipY*0.55-5); g.lineTo(-16+o,tipY); g.moveTo(-2+o,tipY*0.55-5); g.lineTo(-14+o,tipY*0.5+1); g.moveTo(-2+o,tipY*0.55-5); g.lineTo(-22+o,tipY*0.35+2); g.stroke();
  };
  wing(false);
  // cauda
  g.strokeStyle=L.b; g.lineCap='round';
  g.lineWidth=5; g.beginPath(); g.moveTo(-10,1); g.quadraticCurveTo(-24,10,-32,4); g.stroke();
  g.lineWidth=2.6; g.beginPath(); g.moveTo(-31,4.5); g.quadraticCurveTo(-38,1,-41,-4); g.stroke();
  g.fillStyle=L.d; poly(g,[-41,-4,-45,-9,-39,-7,-40,-1]);
  // patas
  g.fillStyle=L.d; g.fillRect(-7,4,3,sleeping?2:6); g.fillRect(5,4,3,sleeping?2:6);
  // corpo
  g.fillStyle=lg(g,0,-7,0,7,L.b,L.d); ell(g,0,0,14,7);
  g.fillStyle=L.belly; ell(g,2,3.2,10,3.2);
  g.fillStyle=L.d; for (let k=-9;k<=7;k+=4) poly(g,[k,-6,k+2,-9.5,k+4,-6]);
  // pescoço e cabeça
  const hy=sleeping?4:0, hx=sleeping?4:0;
  g.strokeStyle=L.b; g.lineWidth=5.5; g.beginPath(); g.moveTo(9,-3); g.quadraticCurveTo(15,-6+hy*0.4,18-hx,-11+hy); g.stroke();
  g.fillStyle=L.b; ell(g,21-hx,-13+hy,6,3.8); ell(g,26-hx,-12+hy,4.6,2.5);
  g.fillStyle=L.belly; ell(g,25-hx,-10.6+hy,3.6,1.1);
  g.strokeStyle='#efe6cc'; g.lineWidth=1.3; g.beginPath(); g.moveTo(19-hx,-16+hy); g.lineTo(13-hx,-21+hy); g.moveTo(21-hx,-16.4+hy); g.lineTo(17-hx,-22+hy); g.stroke();
  if (!sleeping){ g.fillStyle='#ffd23a'; ell(g,22.5,-14,1.2,0.9); g.fillStyle='#200'; ell(g,22.8,-14,0.4,0.8); }
  else { g.strokeStyle=L.d; g.lineWidth=0.7; g.beginPath(); g.moveTo(17,-10); g.lineTo(19.5,-9.6); g.stroke(); }
  g.fillStyle=L.d; ell(g,29.5-hx,-12.4+hy,0.5,0.4);
  wing(true);
}
function dragonIcon(look){
  const c=document.createElement('canvas'); c.width=c.height=68; const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,68); gr.addColorStop(0,'#c98a5a'); gr.addColorStop(1,'#5a3a2a'); g.fillStyle=gr; g.fillRect(0,0,68,68);
  g.translate(38,42); g.scale(1.05,1.05); drawDragonShape(g,DRAGON_LOOKS[look||0],0.55,false);
  return c;
}
function drawLair(d){
  const x=d.lx-24, y=d.ly-8;
  ctx.globalAlpha=0.4; ctx.fillStyle='#000'; ell(ctx,x,y+2,18,5); ctx.globalAlpha=1;
  ctx.fillStyle='#5a524c'; ctx.beginPath(); ctx.moveTo(-18+x,y+2); ctx.quadraticCurveTo(x-15,y-22,x,y-24); ctx.quadraticCurveTo(x+15,y-22,x+18,y+2); ctx.fill();
  ctx.fillStyle='#3a3430'; ctx.beginPath(); ctx.moveTo(x-18,y+2); ctx.quadraticCurveTo(x-15,y-22,x,y-24); ctx.lineTo(x-4,y+2); ctx.fill();
  ctx.fillStyle='#0c0908'; ctx.beginPath(); ctx.moveTo(x-10,y+2); ctx.quadraticCurveTo(x-9,y-14,x,y-15); ctx.quadraticCurveTo(x+9,y-14,x+10,y+2); ctx.fill();
  ctx.fillStyle='#e8b830'; for (let k=0;k<8;k++) ell(ctx,x-7+k*2,y+1.2-(k%3)*0.9,1.3,0.8);
  ctx.fillStyle='#fff2b0'; ell(ctx,x-3,y,0.5,0.4); ell(ctx,x+4,y-0.5,0.5,0.4);
  bone(ctx,x+10,y+4,x+15,y+1.5,0.7); skull(ctx,x-13,y+1.5,1.6);
}
function drawDragons(){
  for (const d of dragons) drawLair(d);
  for (const d of dragons){
    const L=DRAGON_LOOKS[d.look], a=d.alive?1:Math.max(0,d.fade/1.5);
    const sleeping=d.alive&&d.state==='dormindo'&&d.alt<2;
    const f=sleeping?0:Math.sin(d.anim*(d.alt>6?6.5:2));
    // sombra grande no chão
    const sw=(70+d.alt*0.5)*(0.75+0.25*Math.abs(f)), sa=Math.max(0.16,0.5-d.alt/220)*a;
    ctx.globalAlpha=sa; ctx.drawImage(FX.shadow,d.x-sw/2,d.y-sw*0.16,sw,sw*0.32); ctx.drawImage(FX.shadow,d.x-sw*0.25,d.y-sw*0.1,sw*0.5,sw*0.2);
    ctx.globalAlpha=a;
    const by=d.y-d.alt-10+(d.alt>6?Math.sin(d.anim*6.5+1)*2:0);
    ctx.save(); ctx.translate(d.x,by); { const ds=d.anc?1.95:1.5; ctx.scale(d.facing*ds,ds); }
    if (!d.alive) ctx.rotate(0.35);
    drawDragonShape(ctx,L,f,sleeping||!d.alive);
    ctx.restore();
    if (sleeping){ ctx.fillStyle='rgba(255,255,255,.8)'; ctx.font='bold 7px sans-serif'; const z=(d.anim*0.6)%1; ctx.globalAlpha=1-z; ctx.fillText('z',d.x+d.facing*24,by-24-z*12); }
    ctx.globalAlpha=1;
    if (d.breath>0){
      const mx=d.x+d.facing*44, my=by-18, n=9;
      ctx.globalCompositeOperation='lighter';
      for (let k=0;k<=n;k++){ const t=k/n, px=mx+(d.bx-mx)*t+(rnd()-.5)*4, py=my+(d.by-my)*t+(rnd()-.5)*4, sz=6+t*18;
        ctx.globalAlpha=0.85; ctx.drawImage(FX.fireGlow,px-sz,py-sz,sz*2,sz*2); ctx.drawImage(FX.flame,px-sz*0.3,py-sz*0.6,sz*0.6,sz*0.9); }
      ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
    }
    if (d.alive && d.state!=='dormindo' && d.hp<d.maxHp){ const w=40; ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(d.x-w/2,by-40,w,3); ctx.fillStyle='#e05a3a'; ctx.fillRect(d.x-w/2,by-40,w*d.hp/d.maxHp,3); }
    if (selected===d){
      const fs=Math.max(5,11/zoom); ctx.font=`600 ${fs}px "Segoe UI",sans-serif`; ctx.textAlign='center';
      const tw=ctx.measureText(d.name).width;
      ctx.fillStyle='rgba(20,22,30,.75)'; ctx.fillRect(d.x-tw/2-fs*0.4,by-46-fs,tw+fs*0.8,fs*1.35);
      ctx.fillStyle='#ffb36b'; ctx.fillText(d.name,d.x,by-46); ctx.textAlign='left';
    }
  }
}


// ================== PODERES DO URSO-REI E DA SERPENTE GIGANTE ==================
// Urso-Rei: guardião da floresta (ataca lenhadores perto dele), hiberna na toca e acorda faminto, deixa pegadas de gelo.
// Serpente: nada escondida e dá o bote, afunda barcos, picada venenosa, engole a presa e fica lenta digerindo.
// O reino que derrotar um deles ganha troféu, conhecimento e um herói.
const serpBoat=new WeakMap();   // barco que a serpente está perseguindo (barcos não vão para o save)
const LEG_BUSY=['hibernando','indo à toca','furioso','emboscando','afundando','digerindo'];
function legEnd(c){ c.state='vagando'; c.wanderSet=false; c.think=0.05; c.target=null; }
function findDen(c){
  const x0=Math.floor(c.x/S), y0=Math.floor(c.y/S); let best=-1, bd=1e9;
  for (let dy=-22;dy<=22;dy++) for (let dx=-22;dx<=22;dx++){ const x=x0+dx, y=y0+dy; if (x<1||y<1||x>=W-1||y>=H-1) continue;
    const i=y*W+x, t=type[i]; if (t<=1||t===LAVA||t===MOUNTAIN||bAt[i]) continue;
    const d=dx*dx+dy*dy; if (d>=bd) continue;
    if (type[i-1]===MOUNTAIN||type[i+1]===MOUNTAIN||type[i-W]===MOUNTAIN||type[i+W]===MOUNTAIN||type[i-1]===ROCK||type[i+1]===ROCK){ bd=d; best=i; } }
  return best>=0?best:cellOf(c.x,c.y);
}
const inWater=c=>{ const i=cellOf(c.x,c.y); return i>=0 && type[i]<=1; };
function legendThink(c,K){
  if (LEG_BUSY.includes(c.state)) return true;
  if (c.kind==='bearking'){
    if (c.den==null || c.den<0) c.den=findDen(c);
    // guardião da floresta: quem corta árvores perto dele vira alvo
    const lj=nearest(c,'human',9*S,o=>(o.state==='cortando madeira'||(o.state==='indo'&&o.task==='madeira'))&&!o.onBoat);
    if (lj && c.hp>c.maxHp*0.35){ c.state='furioso'; c.target=lj; c.timer=14;
      if (!c.guardLog || time-c.guardLog>40){ c.guardLog=time; const KG=kOf(lj); logEvent('🌲 '+c.name+' ficou furioso com os lenhadores'+(KG?' do '+KG.name:'')+' e defende a floresta!','#cfe8ff'); }
      return true; }
    // hibernação: de tempos em tempos vai para a toca dormir
    if ((c.hibCd??(c.hibCd=50+rnd()*40))<=0 && c.hunger<50 && c.state!=='caçando' && c.state!=='lutando'){ const d=c.den;
      c.state='indo à toca'; c.tx=(d%W+0.5)*S; c.ty=(((d/W)|0)+0.7)*S; c.timer=25; return true; }
    return false;
  }
  if (c.kind==='serpent'){
    // ataque a barcos que passam perto
    if ((c.boatCd||0)<=0 && boats.length){ let bt=null, bd=10*S; for (const o of boats){ if (o.state==='cais'||o.state==='embarque') continue; const d=Math.hypot(o.x-c.x,o.y-c.y); if (d<bd){ bd=d; bt=o; } }
      if (bt){ serpBoat.set(c,bt); c.state='afundando'; c.timer=10; c.boatCd=45+rnd()*30; return true; } }
    // emboscada: escondida na água, nada até a presa na margem e dá o bote
    if (c.hunger>40 && inWater(c)){
      let p=c.hunger>60?nearest(c,'human',7*S,o=>!o.onBoat&&o.state!=='preso'):null;
      if (!p) p=nearestOf(c,K.hunts,7*S);
      if (p){ c.state='emboscando'; c.target=p; c.timer=10; return true; } }
    // prefere ficar na água: volta para o rio ou mangue
    if ((c.state==='vagando'||c.state==='parado') && !inWater(c) && c.hunger<60 && rnd()<0.15){ const i=findCell(c,t=>t===SHALLOW,8); if (i>=0){ goCell(c,i,'nadando'); return true; } }
    return false;
  }
  return false;
}
// chamado antes do "switch" de estados; devolve true quando cuidou do movimento
function legendUpdate(c,dt,K){
  if (c.kind==='bearking'){
    if (c.hibCd>0 && c.state!=='hibernando') c.hibCd-=dt;
    // pegadas de gelo na grama
    if (c._px!=null){ c.iceAcc=(c.iceAcc||0)+Math.hypot(c.x-c._px,c.y-c._py); if (c.iceAcc>S*0.9){ c.iceAcc=0; const i=cellOf(c.x,c.y); if (i>=0 && (isGrassy(type[i])||type[i]===BURNT) && !bAt[i]){ frozen.push({i,o:type[i],left:14+rnd()*8}); setType(i,SNOW); } } }
    c._px=c.x; c._py=c.y;
  }
  if (c.kind==='serpent'){
    if (c.boatCd>0) c.boatCd-=dt;
    const wasSub=c.sub; c.sub=inWater(c) && ['vagando','parado','emboscando','nadando','afundando'].includes(c.state);
    if (wasSub && !c.sub && inWater(c)) for (let q=0;q<5;q++) spawn('splash',c.x+(rnd()-.5)*10,c.y,{ty:c.y+3});
  }
  const t=c.target;
  switch (c.state){
    case 'hibernando':
      c.timer-=dt; c.hp=Math.min(c.maxHp,c.hp+3*dt); c.hunger=Math.min(c.hunger,40);
      if (c.timer<=0){ c.hunger=92; c.hibCd=90+rnd()*60; legEnd(c); logEvent('🐻 '+c.name+' acordou da hibernação morrendo de fome!','#cfe8ff'); }
      return true;
    case 'indo à toca':
      c.timer-=dt;
      if (moveToward(c,c.tx,c.ty,K.speed,dt) || c.timer<=0){ c.state='hibernando'; c.timer=30+rnd()*15; if (onScreen(c.x,c.y)) logEvent('💤 '+c.name+' entrou na toca para hibernar','#cfe8ff'); }
      return true;
    case 'furioso':
      c.timer-=dt;
      if (!t||!t.alive||c.timer<=0||dist(c,t)>14*S){ legEnd(c); return true; }
      moveToward(c,t.x,t.y,K.run,dt); if (dist(c,t)<7*U*(K.size||1)) attack(c,t);
      return true;
    case 'emboscando':
      c.timer-=dt;
      if (!t||!t.alive||c.timer<=0||dist(c,t)>12*S){ legEnd(c); return true; }
      moveToward(c,t.x,t.y,K.run*1.3,dt);
      if (dist(c,t)<2.5*S){ c.sub=false; c.state='caçando'; for (let q=0;q<8;q++) spawn('splash',c.x+(rnd()-.5)*12,c.y,{ty:c.y+3}); }
      return true;
    case 'afundando': {
      c.timer-=dt; const bt=serpBoat.get(c);
      if (!bt||!boats.includes(bt)||c.timer<=0){ serpBoat.delete(c); legEnd(c); return true; }
      if (Math.abs(bt.x-c.x)>1) c.facing=bt.x>c.x?1:-1;
      moveToward(c,bt.x,bt.y,K.run,dt);
      if (Math.hypot(bt.x-c.x,bt.y-c.y)<3*S){ serpSinkBoat(c,bt); serpBoat.delete(c); legEnd(c); }
      return true; }
    case 'digerindo':
      c.timer-=dt; c.moving=false;
      if ((c.recruit=(c.recruit||0)-dt)<=0){ c.recruit=1; legendCallFighters(c); }
      if (c.timer<=0) legEnd(c);
      return true;
  }
  return false;
}
function serpSinkBoat(c,bt){
  const k=boats.indexOf(bt); if (k<0) return;
  for (const o of creatures) if (o.boardBoat===bt) o.boardBoat=null;
  for (const o of bt.pass){ o.onBoat=null; hurt(o,30,'barco afundado pela '+c.name); }
  boats.splice(k,1);
  for (let q=0;q<12;q++) spawn('splash',bt.x+(rnd()-.5)*12,bt.y,{ty:bt.y+4});
  for (let q=0;q<6;q++) spawn('debris',bt.x,bt.y);
  logEvent('🐍 '+c.name+' afundou um barco'+(bt.v&&bt.v.kingdom?' do '+bt.v.kingdom.name:'')+'!','#8fd18a');
}
// depois de matar: a serpente engole a presa inteira e fica parada digerindo
function legendAte(a,b){
  if (a.kind!=='serpent') return;
  a.state='digerindo'; a.timer=14+rnd()*5; a.target=null; a.hunger=Math.max(0,a.hunger-80);
  if (b.kind==='human') logEvent('🐍 '+a.name+' engoliu '+b.name+(b.sex==='F'?' inteira!':' inteiro!')+' Ela está lenta, digerindo: é a hora de atacar','#8fd18a');
}
// enquanto a serpente digere, os guerreiros das vilas por perto vão atacá-la
function legendCallFighters(c){
  for (const o of creatures){ if (o.kind!=='human'||!o.alive||!o.village||o.onBoat||o.state==='preso'||o.role==='bandido') continue;
    if (Math.hypot(o.x-c.x,o.y-c.y)>11*S) continue;
    if (o.prof==='cacador'){ if (o.state!=='flechando'){ o.state='flechando'; o.target=c; } }
    else if (o.prof==='mago'){ if (o.state!=='magia'){ o.state='magia'; o.target=c; } }
    else if ((o.role==='soldado'||o.heroT) && o.state!=='combatendo' && o.hp>o.maxHp*0.5){ o.state='caçando'; o.target=c; } }
}
// recompensa para o reino que derrotar um lendário
function legendSlain(c){
  const K=KINDS[c.kind], killer=c._hitBy?creatures.find(o=>o.id===c._hitBy):null;
  const KG=killer&&killer.kind==='human'?kOf(killer):null;
  if (!KG) return;
  KG.troph=(KG.troph||[]).concat(c.kind);
  KG.know=(KG.know||0)+250;
  if (killer.alive) makeHero(killer,'derrotou '+(K.fem?'a ':'o ')+K.label);
  logEvent('🏆 '+(K.fem?'A lendária ':'O lendário ')+c.name+' foi '+(K.fem?'derrotada':'derrotado')+' por '+killer.name+' do '+KG.name+'! O reino ganhou um troféu e muito conhecimento', KG.color);
  if (gameStarted) showBanner('🏆 '+K.label+' '+(K.fem?'derrotada':'derrotado'), 'pelo '+KG.name, KG.fav);
}
const TROPHY_ICO={bearking:'🐻',serpent:'🐍'};
// serpente escondida debaixo d'água: só a sombra, as ondinhas e os olhos
function drawSubmerged(c,alpha){
  const sz=KINDS[c.kind].size||1, r=(time*0.7+c.id*0.17)%1;
  ctx.globalAlpha=0.28*alpha; ctx.fillStyle='#0d2a1c'; ell(ctx,c.x,c.y-1,9*sz,2.6*sz);
  ctx.globalAlpha=(1-r)*0.5*alpha; ctx.strokeStyle='#d8f2ff'; ctx.lineWidth=0.6; ctx.beginPath(); ctx.ellipse(c.x,c.y-1,(4+r*8)*sz,(1.2+r*2.4)*sz,0,0,7); ctx.stroke();
  ctx.globalAlpha=0.9*alpha; ctx.fillStyle='#ffd23a'; ctx.fillRect(c.x+c.facing*7*sz-0.6,c.y-2.2,1.2,0.9); ctx.fillRect(c.x+c.facing*7*sz+(c.facing>0?-2.2:1),c.y-2.2,1.2,0.9);
  ctx.globalAlpha=1;
}
Object.assign(STATE_TXT,{'indo à toca':'Indo para a toca hibernar 💤',furioso:'Furioso: defendendo a floresta 🌲',emboscando:'Nadando escondida, pronta para dar o bote 🌊',afundando:'Indo afundar um barco ⛵',digerindo:'Digerindo a presa: está lenta, hora de atacar! 🐍'});

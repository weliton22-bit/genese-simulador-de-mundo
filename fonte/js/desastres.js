// Gênese — desastres.js: desastres especiais do Pacote Cataclismo (Tornado, Vulcão e Praga de Gafanhotos).
// Tudo anda no tempo do jogo (pausa junto) e tem limite de quantidade para não pesar no celular.
let tornados=[], volcanos=[], bombs=[], swarms=[];
const clampCX=x=>Math.max(0,Math.min(W-1,x|0)), clampCY=y=>Math.max(0,Math.min(H-1,y|0));

// ================== TORNADO ==================
function spawnTornado(cx,cy){
  if (tornados.length>=3){ flashHint('🌪️ Já existem 3 tornados no mundo (é o máximo)'); return false; }
  tornados.push({x:(cx+.5)*S, y:(cy+.5)*S, ang:rnd()*Math.PI*2, t:0, life:10, acc:0, hit:new Set()});
  logEvent('🌪️ Um tornado se formou e começou a varrer a terra!','#cfd8e0'); shake=Math.max(shake,4);
  return true;
}
function throwCreature(c,T){
  const a=Math.atan2(c.y-T.y,c.x-T.x)+(rnd()-.5)*1.2, d=(5+rnd()*5)*S;
  let x1=c.x+Math.cos(a)*d, y1=c.y+Math.sin(a)*d; x1=Math.max(S,Math.min(PW-S,x1)); y1=Math.max(S,Math.min(PH-S,y1));
  c.thrown={x0:c.x,y0:c.y,x1,y1,t:0,dur:1+rnd()*0.4,h:(40+rnd()*40)}; c.state='voando'; c.target=null;
}
function tornadoStep(T){
  const cx=Math.floor(T.x/S), cy=Math.floor(T.y/S);
  forBrush(cx,cy,1.6,(x,y,i)=>{
    const t=type[i];
    if (t===FOREST && rnd()<0.55){ setType(i,GRASS); fire[i]=0; for (let k=0;k<3;k++) spawn('debris',x*S+rnd()*S,y*S+rnd()*S); }
    else if (t===MANGROVE && rnd()<0.4){ setType(i,SWAMP); spawn('debris',x*S+rnd()*S,y*S+rnd()*S); }
    if (fire[i] && rnd()<0.5) fire[i]=Math.max(1,fire[i]-6);
    const b=bAt[i]; if (b && !b.dead){ b.hp-=WOODEN.has(b.type)?28:14; if (rnd()<0.5) spawn('debris',x*S+rnd()*S,y*S+rnd()*S); if (b.hp<=0) destroyBuilding(b,null); }
  });
  for (const c of creatures){
    if (!c.alive || c.onBoat || c.thrown || T.hit.has(c.id)) continue;
    if (Math.hypot(c.x-T.x,c.y-T.y)<2*S){ T.hit.add(c.id); throwCreature(c,T); }
  }
}
function updateTornados(dt){
  for (let k=tornados.length-1;k>=0;k--){
    const T=tornados[k]; T.t+=dt;
    T.ang+=(rnd()-.5)*dt*2.6;
    const sp=2.1*S; T.x+=Math.cos(T.ang)*sp*dt; T.y+=Math.sin(T.ang)*sp*dt*0.8;
    if (T.x<S||T.x>PW-S){ T.ang=Math.PI-T.ang; T.x=Math.max(S,Math.min(PW-S,T.x)); }
    if (T.y<S||T.y>PH-S){ T.ang=-T.ang; T.y=Math.max(S,Math.min(PH-S,T.y)); }
    T.acc+=dt; while (T.acc>0.12){ T.acc-=0.12; tornadoStep(T); }
    if (rnd()<dt*30) spawn('dust',T.x+(rnd()-.5)*20,T.y+(rnd()-.5)*8);
    if (onScreen(T.x,T.y)) SND.play('wind');
    if (T.t>=T.life) tornados.splice(k,1);
  }
}
function drawTornado(T){
  const a=Math.max(0,Math.min(1,T.t/0.8,(T.life-T.t)/1.2)), x=T.x, y=T.y, N=20, L=[], Rr=[];
  ctx.globalAlpha=0.4*a; ctx.fillStyle='#1a1a14'; ctx.beginPath(); ctx.ellipse(x,y,24,8,0,0,7); ctx.fill();
  for (let k=0;k<=N;k++){ const h=k/N, yy=y-h*105, w=2.5+Math.pow(h,1.6)*34, off=Math.sin(time*5+h*5)*(2+h*10); L.push([x+off-w,yy]); Rr.push([x+off+w,yy]); }
  const gr=ctx.createLinearGradient(0,y,0,y-105); gr.addColorStop(0,'rgba(92,80,62,.92)'); gr.addColorStop(0.5,'rgba(128,122,112,.8)'); gr.addColorStop(1,'rgba(176,176,172,.45)');
  ctx.globalAlpha=a; ctx.fillStyle=gr; ctx.beginPath(); ctx.moveTo(L[0][0],L[0][1]);
  for (const p of L) ctx.lineTo(p[0],p[1]); for (let k=Rr.length-1;k>=0;k--) ctx.lineTo(Rr[k][0],Rr[k][1]); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(58,52,42,.55)'; ctx.lineWidth=1.4;
  for (let j=0;j<7;j++){ const h=((time*0.55+j/7)%1), k=Math.round(h*N), cx=(L[k][0]+Rr[k][0])/2, w=(Rr[k][0]-L[k][0])/2; ctx.beginPath(); ctx.ellipse(cx,L[k][1],w*0.95,w*0.26,0,0.15,Math.PI-0.15); ctx.stroke(); }
  ctx.globalAlpha=0.5*a; ctx.fillStyle='#8a7458'; ctx.beginPath(); ctx.ellipse(x,y-2,16+Math.sin(time*7)*2,6,0,0,7); ctx.fill();
  ctx.fillStyle='#3a2e1e';
  for (let k=0;k<12;k++){ const an=time*8+k*2.1, hh=((k*13+time*55)%95), r=4+Math.pow(hh/105,1.6)*34; ctx.globalAlpha=0.85*a; ctx.fillRect(x+Math.cos(an)*r,y-hh+Math.sin(an)*r*0.25,2.2,2.2); }
  ctx.globalAlpha=1;
}

// ================== VULCÃO ==================
function volcanoAt(cx,cy,r){
  if (volcanos.length>=2){ flashHint('🌋 Já existem 2 vulcões em erupção (espere um acabar)'); return false; }
  const R=4+Math.round(r*0.8);
  forBrush(cx,cy,R,(x,y,i,d)=>{
    const f=1-d/R;
    if (d<1.3){ height[i]=0.86; type[i]=LAVA; }
    else if (d<R*0.45){ height[i]=Math.max(height[i],0.76+0.12*f); type[i]=MOUNTAIN; }
    else if (d<R*0.75){ height[i]=Math.max(height[i],0.6+0.26*f); type[i]=ROCK; }
    else { height[i]=Math.max(height[i],0.46+0.1*f); type[i]=classify(height[i],type[i]); if (type[i]===FOREST||isGrassy(type[i])) type[i]=rnd()<0.6?BURNT:type[i]; }
    fire[i]=0; wet[i]=0; markDirty(x,y);
    const b=bAt[i]; if (b && !b.dead){ if (d<R*0.75) destroyBuilding(b,null); else { b.hp-=60; if (b.hp<=0) destroyBuilding(b,null); } }
    if (rnd()<0.3) spawn('dust',x*S+rnd()*S,y*S+rnd()*S);
  });
  for (const c of creatures) if (c.alive && !c.onBoat && Math.hypot(c.x-(cx+.5)*S,c.y-(cy+.5)*S)<R*0.6*S) hurt(c,70,'erupção do vulcão');
  const flows=[]; for (let k=0;k<3;k++) flows.push({x:cx,y:cy,n:0,seen:new Set([cy*W+cx])});
  volcanos.push({cx,cy,R,t:0,life:7,acc:0,facc:0,flows});
  shake=Math.max(shake,16); skyFlash=Math.max(skyFlash,0.25); SND.play('quake'); SND.play('boom');
  logEvent('🌋 A terra se abriu: um vulcão nasceu e entrou em erupção!','#ff8a4a');
  return true;
}
function lavaFlowStep(V,F){
  if (F.n>V.R+5) return;
  let best=-1, bh=1e9;
  for (const [dx,dy] of DIRS){ const x=F.x+dx, y=F.y+dy; if (x<0||y<0||x>=W||y>=H) continue; const j=y*W+x; if (F.seen.has(j)) continue; const h=height[j]+rnd()*0.06; if (h<bh){ bh=h; best=j; } }
  if (best<0){ F.n=999; return; }
  F.seen.add(best); F.x=best%W; F.y=(best/W)|0; F.n++;
  if (type[best]<=1){ F.n=999; for (let q=0;q<5;q++) spawn('steam',F.x*S+rnd()*S,F.y*S+rnd()*S); if (type[best]===SHALLOW){ height[best]=0.45; setType(best,ROCK); } return; }
  const b=bAt[best]; if (b && !b.dead) destroyBuilding(b,null);
  fire[best]=0; setType(best,LAVA);
}
function volcanoBomb(V){
  const a=rnd()*Math.PI*2, d=V.R*0.6+rnd()*(V.R+6);
  const x1=clampCX(V.cx+Math.cos(a)*d), y1=clampCY(V.cy+Math.sin(a)*d*0.85);
  bombs.push({x0:(V.cx+.5)*S,y0:(V.cy+.3)*S,x1:(x1+.5)*S,y1:(y1+.5)*S,cx:x1,cy:y1,t:0,dur:0.8+rnd()*0.5,h:50+rnd()*60});
}
function bombLand(B){
  const i=B.cy*W+B.cx, t=type[i];
  if (t<=1){ for (let q=0;q<4;q++) spawn('steam',B.x1+(rnd()-.5)*S,B.y1); return; }
  for (let q=0;q<8;q++) spawn('spark',B.x1+(rnd()-.5)*6,B.y1-rnd()*4);
  forBrush(B.cx,B.cy,1,(x,y,j,d)=>{ if (d===0){ if (!bAt[j] && t!==LAVA){ if (rnd()<0.3) setType(j,LAVA); else if (t!==MOUNTAIN&&t!==SNOW) setType(j,ROCK); } } else ignite(j);
    const b=bAt[j]; if (b && !b.dead){ b.hp-=40; if (WOODEN.has(b.type)) ignite(j); if (b.hp<=0) destroyBuilding(b,null); } });
  for (const c of creatures) if (c.alive && !c.onBoat && Math.hypot(c.x-B.x1,c.y-B.y1)<1.3*S) hurt(c,45,'pedra incandescente do vulcão');
  if (onScreen(B.x1,B.y1) && rnd()<0.35) SND.play('boom');
}
function updateVolcanos(dt){
  for (let k=volcanos.length-1;k>=0;k--){
    const V=volcanos[k]; V.t+=dt;
    const px=(V.cx+.5)*S, py=(V.cy+.3)*S;
    if (rnd()<dt*22) spawn('smoke',px+(rnd()-.5)*8,py-4,{s:(4+rnd()*4)*U});
    if (rnd()<dt*30) spawn('spark',px+(rnd()-.5)*6,py-2);
    if (V.t<V.life-1){
      V.acc+=dt; while (V.acc>0.2){ V.acc-=0.2; volcanoBomb(V); }
      V.facc+=dt; while (V.facc>0.4){ V.facc-=0.4; for (const F of V.flows) lavaFlowStep(V,F); }
      if (rnd()<dt*1.5) shake=Math.max(shake,3);
    }
    if (V.t>=V.life) volcanos.splice(k,1);
  }
  for (let k=bombs.length-1;k>=0;k--){ const B=bombs[k]; B.t+=dt; if (B.t>=B.dur){ bombs.splice(k,1); bombLand(B); } }
}
function drawVolcanoFx(){
  for (const V of volcanos){ const a=Math.min(1,(V.life-V.t)/1.5), px=(V.cx+.5)*S, py=(V.cy+.3)*S;
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=(0.6+0.3*Math.sin(time*9))*a; ctx.drawImage(FX.fireGlow,px-30,py-34,60,50); }
  for (const B of bombs){ const e=Math.min(1,B.t/B.dur), x=B.x0+(B.x1-B.x0)*e, y=B.y0+(B.y1-B.y0)*e-Math.sin(Math.PI*e)*B.h;
    ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=0.25*e; ctx.fillStyle='#000'; ctx.beginPath(); ctx.ellipse(B.x1,B.y1,3+e*3,1.5+e*1.5,0,0,7); ctx.fill();
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=1; ctx.drawImage(FX.fireGlow,x-8,y-8,16,16); ctx.drawImage(FX.spark,x-3,y-3,6,6);
    if (rnd()<0.4) spawn('trail',x,y,{k:'smoke',max:0.5}); }
  ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
}
function volcanoIcon(){
  const c=document.createElement('canvas'); c.width=c.height=68; const g=c.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,68); sky.addColorStop(0,'#4a3a4a'); sky.addColorStop(1,'#a8603a'); g.fillStyle=sky; g.fillRect(0,0,68,68);
  g.fillStyle='rgba(60,56,60,.85)'; for (const [x,y,r] of [[30,16,9],[40,11,8],[34,6,7]]){ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
  const m=g.createLinearGradient(0,24,0,68); m.addColorStop(0,'#5a4636'); m.addColorStop(1,'#2a2018'); g.fillStyle=m;
  g.beginPath(); g.moveTo(2,68); g.lineTo(26,26); g.lineTo(42,26); g.lineTo(66,68); g.fill();
  g.fillStyle='#ff6a1a'; g.beginPath(); g.ellipse(34,26,8,3,0,0,7); g.fill();
  g.strokeStyle='#ff8a2a'; g.lineWidth=3; g.lineCap='round'; g.beginPath(); g.moveTo(30,28); g.quadraticCurveTo(26,40,20,52); g.moveTo(38,28); g.quadraticCurveTo(44,44,46,60); g.stroke();
  g.fillStyle='#ffd24a'; for (const [x,y] of [[30,18],[38,15],[25,21],[44,20]]){ g.beginPath(); g.arc(x,y,1.8,0,7); g.fill(); }
  return c;
}

// ================== PRAGA DE GAFANHOTOS ==================
function plagueAt(cx,cy){
  let v=null, bd=16;
  for (const tv of villages){ if (!tv.alive) continue; const d=Math.hypot(tv.cx-cx,tv.cy-cy); if (d<bd){ bd=d; v=tv; } }
  if (!v){ flashHint('🦗 Toque perto de uma vila para soltar a praga nas lavouras'); return false; }
  if (swarms.some(s=>s.v===v)){ flashHint('🦗 Esta vila já está sendo atacada pela praga'); return false; }
  const farms=v.buildings.filter(b=>b.type==='farm' && !b.dead);
  const stops=farms.length?farms.slice().sort(()=>rnd()-.5).slice(0,5):[v.center||{x:v.cx,y:v.cy}];
  swarms.push({v,x:(cx+.5)*S,y:(cy+.5)*S,t:0,life:12,stops,si:0,stay:0,acc:0,lost:0});
  logEvent('🦗 Uma nuvem de gafanhotos desceu sobre as lavouras de '+v.name+'!','#d8c060');
  return true;
}
function updateSwarms(dt){
  for (let k=swarms.length-1;k>=0;k--){
    const P=swarms[k]; P.t+=dt; const v=P.v;
    const tgt=P.stops[P.si%P.stops.length], tx=(tgt.x+.5)*S, ty=(tgt.y+.5)*S, d=Math.hypot(tx-P.x,ty-P.y);
    if (d>S*0.6){ const sp=3.2*S*dt; P.x+=(tx-P.x)/d*Math.min(d,sp); P.y+=(ty-P.y)/d*Math.min(d,sp); }
    else { P.stay+=dt; if (P.stay>1.6){ P.stay=0; P.si++; } }
    P.acc+=dt;
    while (P.acc>0.5){ P.acc-=0.5;
      if (v.alive){ const eat=Math.min(v.food||0,Math.max(2,(v.food||0)*0.09)); v.food=(v.food||0)-eat; P.lost+=eat; }
      const cx=Math.floor(P.x/S), cy=Math.floor(P.y/S);
      forBrush(cx,cy,1.6,(x,y,i)=>{ const b=bAt[i]; if (b && b.type==='farm' && !b.dead) b.blight=year+3; });
    }
    if (onScreen(P.x,P.y)) SND.play('buzz');
    if (P.t>=P.life){ swarms.splice(k,1); plagueEnd(P); }
  }
}
function plagueEnd(P){
  const v=P.v; if (!v.alive) return;
  logEvent('🍂 Os gafanhotos foram embora: '+v.name+' perdeu as colheitas e passa fome','#e0b060');
  // disputa por comida: um reino faminto pode atacar o vizinho mais rico
  const A=v.kingdom; if (!A || !LAWS.guerras || rnd()>0.45) return;
  let best=null, bd=45;
  for (const o of villages){ if (!o.alive || o.kingdom===A || A.wars.has(o.kingdom.id)) continue; if (A.truce && A.truce[o.kingdom.id]>year) continue;
    const dd=Math.hypot(o.cx-v.cx,o.cy-v.cy); if (dd<bd && (o.food||0)>(v.food||0)+15){ bd=dd; best=o; } }
  if (best){ logEvent('😠 Com fome, '+A.name+' quer as colheitas de '+best.name+'!','#ffb46b'); declareWar(A,best.kingdom); }
}
function drawSwarmFx(){
  ctx.fillStyle='#2e2a14';
  for (const P of swarms){ const a=Math.max(0,Math.min(1,P.t/0.6,(P.life-P.t)/1.2)), n=lodMid?30:70;
    for (let k=0;k<n;k++){ const r=(0.3+((k*37)%100)/100)*1.7*S, an=time*(2+(k%7)*0.4)+k*2.4;
      const x=P.x+Math.cos(an)*r+Math.sin(time*13+k)*2, y=P.y-6+Math.sin(an*1.3)*r*0.55+Math.cos(time*11+k)*2;
      ctx.globalAlpha=0.85*a; ctx.fillRect(x,y,1.6,1.1); } }
  // lavouras comidas ficam marrons até a terra se recuperar
  for (const b of buildings){ if (b.type!=='farm' || !(b.blight>year)) continue; ctx.globalAlpha=0.55; ctx.fillStyle='#7a5a2a'; ctx.fillRect(b.x*S,b.y*S,S,S); }
  ctx.globalAlpha=1;
}

// ================== ligações ==================
function updateDisasters(dt){ if (chains.length||arcs.length) updateChains(dt); if (ufos.length||ufoShots.length) updateUfos(dt); if (holes.length) updateHoles(dt); if (waves.length) updateWaves(dt); if (blizzards.length||frozen.length) updateBlizzards(dt); if (tornados.length) updateTornados(dt); if (volcanos.length||bombs.length) updateVolcanos(dt); if (swarms.length) updateSwarms(dt); }
function drawDisasters(){
  drawBlizzards();
  if (waves.length) drawWaves();
  if (bombs.length||volcanos.length) drawVolcanoFx();
  drawSwarmFx();
  for (const T of tornados) drawTornado(T);
  if (holes.length) drawHoles();
  if (arcs.length) drawArcs();
  if (ufos.length||ufoShots.length) drawUfos();
}

// ================== TSUNAMI (lote 2) ==================
let waves=[];
function tsunamiAt(cx,cy,r){
  if (type[cy*W+cx]>1){ flashHint('🌊 O tsunami nasce no mar: toque na água perto da costa'); return false; }
  if (waves.length>=2){ flashHint('🌊 Já existem 2 tsunamis no mar (espere um acabar)'); return false; }
  let sx=0, sy=0, n=0;
  for (let dy=-18;dy<=18;dy++) for (let dx=-18;dx<=18;dx++){ const x=cx+dx, y=cy+dy; if (x<0||y<0||x>=W||y>=H||(!dx&&!dy)) continue; if (type[y*W+x]>1){ const d2=dx*dx+dy*dy; sx+=dx/d2; sy+=dy/d2; n++; } }
  if (!n){ flashHint('🌊 Toque no mar mais perto de uma praia para o tsunami chegar à terra'); return false; }
  const L=Math.hypot(sx,sy)||1, dx=sx/L, dy=sy/L;
  waves.push({ox:cx+.5,oy:cy+.5,dx,dy,px:-dy,py:dx,dist:0,half:8+r,inland:0,maxIn:8+r,t:0,fade:0,acc:0,cells:new Set(),bHit:new Set()});
  SND.play('wave'); shake=Math.max(shake,5);
  logEvent('🌊 Um tsunami gigante se ergueu no mar e avança para a costa!','#7ac8ff');
  return true;
}
function waveFront(Wv,s){ const lag=Math.pow(s/Wv.half,2)*2.5; return [Wv.ox+Wv.dx*(Wv.dist-lag)+Wv.px*s, Wv.oy+Wv.dy*(Wv.dist-lag)+Wv.py*s]; }
function waveStep(Wv){
  Wv.dist+=0.35; let land=0;
  for (let s=-Wv.half;s<=Wv.half;s+=0.6){
    const [fx,fy]=waveFront(Wv,s), x=Math.floor(fx), y=Math.floor(fy); if (x<0||y<0||x>=W||y>=H) continue;
    const i=y*W+x, t=type[i]; if (t<=1) continue; land++;
    if (Wv.cells.has(i)) continue; Wv.cells.add(i);
    fire[i]=0; wet[i]=1; if (t===LAVA){ coolLava(i); continue; }
    if (t===FOREST && rnd()<0.25){ setType(i,GRASS); spawn('debris',x*S+rnd()*S,y*S+rnd()*S); }
    else if (t===SAND && height[i]<0.43 && rnd()<0.12){ height[i]=0.38; setType(i,SHALLOW); }
    const b=bAt[i]; if (b && !b.dead && !Wv.bHit.has(b)){ Wv.bHit.add(b); if (WOODEN.has(b.type)) destroyBuilding(b,null); else { b.hp-=110; if (b.hp<=0) destroyBuilding(b,null); } }
    if (rnd()<0.5) spawn('splash',x*S+rnd()*S,y*S+rnd()*S,{ty:y*S+S});
  }
  if (land) Wv.inland+=0.35;
  // empurra quem estiver na frente da onda
  const [cxp,cyp]=[Wv.ox+Wv.dx*Wv.dist, Wv.oy+Wv.dy*Wv.dist];
  for (const c of creatures){
    if (!c.alive || c.onBoat || c.thrown || KINDS[c.kind].fly || KINDS[c.kind].habitat==='water') continue;
    const rx=c.x/S-cxp, ry=c.y/S-cyp, along=rx*Wv.dx+ry*Wv.dy, side=rx*Wv.px+ry*Wv.py;
    if (along>-1.8 && along<0.6 && Math.abs(side)<Wv.half){ c.x=Math.max(2,Math.min(PW-2,c.x+Wv.dx*S*0.45)); c.y=Math.max(2,Math.min(PH-2,c.y+Wv.dy*S*0.45)); hurt(c,3,'arrastado pelo tsunami'); c.state='nadando'; c.wanderSet=false; }
  }
  if (Wv.inland>=Wv.maxIn || Wv.dist>45) Wv.fade=Wv.fade||0.001;
}
function updateWaves(dt){
  for (let k=waves.length-1;k>=0;k--){ const Wv=waves[k]; Wv.t+=dt;
    if (Wv.fade){ Wv.fade+=dt; if (Wv.fade>1){ waves.splice(k,1); logEvent('🌊 O tsunami recuou, deixando destruição na costa','#7ac8ff'); } continue; }
    Wv.acc+=dt; while (Wv.acc>0.05 && !Wv.fade){ Wv.acc-=0.05; waveStep(Wv); }
  }
}
function drawWaves(){
  for (const Wv of waves){
    const a=Math.min(1,Wv.t/0.4)*(Wv.fade?Math.max(0,1-Wv.fade):1), F=[], B=[];
    for (let s=-Wv.half;s<=Wv.half+0.01;s+=Wv.half/10){ const [fx,fy]=waveFront(Wv,s); F.push([fx*S,fy*S]); B.push([(fx-Wv.dx*2.6)*S,(fy-Wv.dy*2.6)*S]); }
    ctx.globalAlpha=0.6*a; ctx.fillStyle='#1e6aa8'; ctx.beginPath(); ctx.moveTo(F[0][0],F[0][1]); for (const p of F) ctx.lineTo(p[0],p[1]); for (let k=B.length-1;k>=0;k--) ctx.lineTo(B[k][0],B[k][1]); ctx.closePath(); ctx.fill();
    ctx.globalAlpha=0.5*a; ctx.strokeStyle='#bfe6ff'; ctx.lineWidth=5; ctx.lineJoin='round'; ctx.beginPath(); F.forEach((p,j)=>j?ctx.lineTo(p[0]-Wv.dx*5,p[1]-Wv.dy*5):ctx.moveTo(p[0]-Wv.dx*5,p[1]-Wv.dy*5)); ctx.stroke();
    ctx.globalAlpha=0.95*a; ctx.strokeStyle='#ffffff'; ctx.lineWidth=2.6; ctx.beginPath(); F.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]+Math.sin(time*9+j)*1.2):ctx.moveTo(p[0],p[1])); ctx.stroke();
    ctx.fillStyle='#fff'; for (let j=0;j<F.length;j++) if ((j+((time*8)|0))%3===0){ ctx.globalAlpha=0.8*a; ctx.fillRect(F[j][0]+Math.sin(time*7+j)*3,F[j][1]-3,2,2); }
  }
  ctx.globalAlpha=1;
}

// ================== NEVASCA GLACIAL (lote 2) ==================
let blizzards=[], frozen=[];
function blizzardAt(cx,cy,r){
  if (blizzards.length>=2){ flashHint('❄️ Já existem 2 nevascas (espere uma acabar)'); return false; }
  blizzards.push({cx,cy,R:6+Math.round(r*1.2),t:0,life:8,acc:0,ring:0});
  SND.play('wind'); logEvent('❄️ Uma nevasca glacial cobriu a região de gelo e neve!','#cfe8ff');
  return true;
}
function freezeCell(i){
  const t=type[i]; if (t===SNOW||t===MOUNTAIN) return;
  if (t===LAVA){ coolLava(i); return; }
  if (t===DEEP && rnd()<0.5) return; // água funda congela aos pedaços
  fire[i]=0; frozen.push({i,o:t,left:40+rnd()*8}); setType(i,SNOW);
}
function sheltered(c){ if (c.kind!=='human') return false; if (c.state==='descansando') return true; const x=Math.floor(c.x/S), y=Math.floor(c.y/S);
  for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++){ const xx=x+dx, yy=y+dy; if (xx<0||yy<0||xx>=W||yy>=H) continue; const b=bAt[yy*W+xx]; if (b && !b.dead && b.type!=='farm') return true; } return false; }
function updateBlizzards(dt){
  for (let k=blizzards.length-1;k>=0;k--){ const Z=blizzards[k]; Z.t+=dt;
    Z.ring=Math.min(Z.R,Z.ring+dt*Z.R/2.5);
    Z.acc+=dt; while (Z.acc>0.15){ Z.acc-=0.15;
      forBrush(Z.cx,Z.cy,Z.ring,(x,y,i,d)=>{ if (rnd()<0.35) freezeCell(i); });
      const px=(Z.cx+.5)*S, py=(Z.cy+.5)*S;
      for (const c of creatures){ if (!c.alive || c.onBoat || c.kind==='bearking' || c.kind==='phoenix') continue; if (Math.hypot(c.x-px,c.y-py)<Z.ring*S && !sheltered(c)) hurt(c,0.7,'frio da nevasca'); }
    }
    if (onScreen((Z.cx+.5)*S,(Z.cy+.5)*S)) SND.play('wind');
    if (Z.t>=Z.life) blizzards.splice(k,1);
  }
  // degelo: depois de uns 2 anos o gelo derrete e tudo volta ao que era
  for (let k=frozen.length-1;k>=0;k--){ const f=frozen[k]; f.left-=dt; if (f.left>0) continue; frozen.splice(k,1);
    if (type[f.i]!==SNOW) continue; setType(f.i,f.o);
    if (f.o<=1){ const b=bAt[f.i]; if (b && !b.dead) destroyBuilding(b,null); if (rnd()<0.3) spawn('splash',(f.i%W+.5)*S,(((f.i/W)|0)+.5)*S,{ty:(((f.i/W)|0)+1)*S}); } }
}
function drawBlizzards(){
  // gelo sobre a água: azul claro com brilho
  if (frozen.length){ ctx.fillStyle='rgba(150,205,240,.38)'; for (const f of frozen) if (f.o<=1){ const x=f.i%W, y=(f.i/W)|0; ctx.fillRect(x*S,y*S,S,S); } }
  for (const Z of blizzards){ const a=Math.max(0,Math.min(1,Z.t/0.6,(Z.life-Z.t)/1.2)), px=(Z.cx+.5)*S, py=(Z.cy+.5)*S, R=Z.ring*S;
    ctx.globalAlpha=0.18*a; ctx.fillStyle='#eef6ff'; ctx.beginPath(); ctx.ellipse(px,py,R+8,(R+8)*0.85,0,0,7); ctx.fill();
    ctx.fillStyle='#fff'; const n=lodMid?50:110;
    for (let k=0;k<n;k++){ const fx=((k*97.3)%1)*2-1, fy=((k*57.1)%1)*2-1, sp=40+(k%5)*12;
      const x=px+fx*R-((time*sp*0.5+k*13)%(R*2+1))+R, y=py+fy*R*0.85+((time*sp+k*29)%(R*1.7+1))-R*0.85;
      ctx.globalAlpha=0.85*a; ctx.fillRect(x,y,1.8,1.8); } }
  ctx.globalAlpha=1;
}

// ================== INVASÃO DE OVNIs (lote 3) ==================
// As naves atacam construções e guerreiros; reinos mais avançados revidam com mais força e podem derrubá-las.
let ufos=[], ufoShots=[], ufoCalm=0;
function ufoInvasion(cx,cy){
  if (ufos.length){ flashHint('🛸 Já existe uma invasão acontecendo'); return false; }
  const n=2+(rnd()<0.5?1:0);
  for (let k=0;k<n;k++){ const a=rnd()*Math.PI*2;
    ufos.push({x:(cx+.5)*S+Math.cos(a)*30*S, y:(cy+.5)*S+Math.sin(a)*22*S, hx:cx, hy:cy, alt:44, hp:260, maxHp:260, t:0, life:28+rnd()*6, cd:1+rnd(), tgt:null, wob:rnd()*7, leaving:0, dead:0, hitCd:0}); }
  SND.play('ufo'); logEvent('🛸 Naves alienígenas surgiram no céu e começaram a atacar!','#8affc8');
  return true;
}
function ufoPickTarget(U){
  let best=null, bs=-1e9;
  for (const b of buildings){ if (b.dead || b.type==='farm' || (b.v && b.v.center===b)) continue; const d=Math.hypot(b.x-U.hx,b.y-U.hy); if (d>26) continue;
    const tech=(b.v&&b.v.kingdom&&b.v.kingdom.tech)||0, s=-d+tech*6+rnd()*6; if (s>bs){ bs=s; best={b}; } }
  for (const c of creatures){ if (!c.alive || c.kind!=='human' || c.role!=='soldado') continue; const d=Math.hypot(c.x/S-U.hx,c.y/S-U.hy); if (d>26) continue; const s=-d+8+rnd()*6; if (s>bs){ bs=s; best={c}; } }
  return best;
}
function ufoTargetPos(T){ return T.b?[(T.b.x+.5)*S,(T.b.y+.6)*S]:[T.c.x,T.c.y-6]; }
function ufoTargetOk(T){ return T && (T.b?!T.b.dead:T.c.alive); }
function ufoHurt(U,amt,by){
  U.hp-=amt; if (rnd()<0.5) spawn('spark',U.x+(rnd()-.5)*14,U.y-U.alt+(rnd()-.5)*6);
  if (U.hp<=0 && !U.dead){ U.dead=1; const cx=clampCX(U.x/S), cy=clampCY(U.y/S);
    for (let k=0;k<30;k++) spawn('spark',U.x+(rnd()-.5)*20,U.y-U.alt+(rnd()-.5)*10);
    launchMeteor(cx,cy,1.4); SND.play('boom'); shake=Math.max(shake,6);
    const v=by&&by.village; logEvent('💥 '+(v?'Os guerreiros de '+v.name+' derrubaram':'Uma nave foi derrubada:')+' uma nave alienígena!','#8affc8'); if (by && by.kills!==undefined) by.kills++; }
}
function updateUfos(dt){
  for (let k=ufoShots.length-1;k>=0;k--){ ufoShots[k].life-=dt; if (ufoShots[k].life<=0) ufoShots.splice(k,1); }
  for (let k=ufos.length-1;k>=0;k--){
    const U=ufos[k]; U.t+=dt; U.wob+=dt;
    if (U.dead){ ufos.splice(k,1); continue; }
    if (U.t>U.life && !U.leaving){ U.leaving=0.001; }
    if (U.leaving){ U.leaving+=dt; U.alt+=60*dt; if (U.leaving>2.2) ufos.splice(k,1); continue; }
    if (!ufoTargetOk(U.tgt)) U.tgt=ufoPickTarget(U);
    let tx=(U.hx+.5)*S+Math.cos(U.t*0.6+U.wob)*8*S, ty=(U.hy+.5)*S+Math.sin(U.t*0.6+U.wob)*6*S;
    if (U.tgt){ const p=ufoTargetPos(U.tgt); tx=p[0]+Math.cos(U.t*1.3+U.wob)*3*S; ty=p[1]+Math.sin(U.t*1.3+U.wob)*2*S; }
    const d=Math.hypot(tx-U.x,ty-U.y), sp=5*S*dt; if (d>1){ U.x+=(tx-U.x)/d*Math.min(d,sp); U.y+=(ty-U.y)/d*Math.min(d,sp); }
    U.cd-=dt;
    if (U.tgt && U.cd<=0 && !U.leaving){ const p=ufoTargetPos(U.tgt);
      if (Math.hypot(p[0]-U.x,p[1]-U.y)<7*S){ U.cd=1.7+rnd()*0.6;
        ufoShots.push({x0:U.x,y0:U.y-U.alt+4,x1:p[0],y1:p[1],life:0.35,alien:1});
        if (onScreen(U.x,U.y)) SND.play('zap');
        if (U.tgt.b){ const b=U.tgt.b, i=b.y*W+b.x; b.hp-=WOODEN.has(b.type)?40:24; if (WOODEN.has(b.type) && rnd()<0.2) ignite(i); for (let q=0;q<5;q++) spawn('spark',p[0]+(rnd()-.5)*8,p[1]); if (b.hp<=0){ destroyBuilding(b,null); U.razed=(U.razed||0)+1; if (U.razed>=3){ U.leaving=0.001; U.tgt=null; } } }
        else hurt(U.tgt.c,30,'raio de uma nave alienígena');
      } }
    // os guerreiros revidam (reinos com mais tecnologia acertam mais forte)
    U.hitCd-=dt;
    if (U.hitCd<=0){ U.hitCd=0.6;
      for (const c of creatures){ if (!c.alive || c.kind!=='human' || c.state==='preso') continue;
        const armed=c.role==='soldado'||c.role==='policial'||c.prof==='cacador'||c.prof==='mago'; if (!armed) continue;
        if (Math.hypot(c.x-U.x,c.y-U.y)>(c.prof==='mago'||c.prof==='cacador'?9:5)*S) continue;
        const KG=kOf(c), tech=KG?(KG.tech||0):0, dmg=(4+tech*4+(KG?(KG.arms||0)*2:0))*(KG&&KG.fav?1.25:1)*(c.prof==='mago'?1.6:1);
        c.facing=U.x>c.x?1:-1; ufoShots.push({x0:c.x,y0:c.y-10,x1:U.x+(rnd()-.5)*10,y1:U.y-U.alt,life:0.15,alien:0,mage:c.prof==='mago'});
        ufoHurt(U,dmg,c); if (U.dead) break; } }
  }
  if (!ufos.length && ufoCalm===0 && ufoShots.length===0){ ufoCalm=1; }
}
function drawUfos(){
  for (const s of ufoShots){ const a=Math.min(1,s.life/0.15);
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=a;
    ctx.strokeStyle=s.alien?'rgba(90,255,170,.55)':s.mage?'rgba(190,140,255,.8)':'rgba(255,230,150,.8)'; ctx.lineWidth=s.alien?5:1.4;
    ctx.beginPath(); ctx.moveTo(s.x0,s.y0); ctx.lineTo(s.x1,s.y1); ctx.stroke();
    if (s.alien){ ctx.strokeStyle='rgba(230,255,240,.95)'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(s.x0,s.y0); ctx.lineTo(s.x1,s.y1); ctx.stroke(); ctx.drawImage(FX.spark,s.x1-6,s.y1-6,12,12); }
  }
  ctx.globalCompositeOperation='source-over';
  for (const U of ufos){
    const a=U.leaving?Math.max(0,1-U.leaving/2.2):Math.min(1,U.t/0.8), y=U.y-U.alt+Math.sin(U.wob*2.2)*2.5;
    ctx.globalAlpha=0.3*a; ctx.fillStyle='#000'; ctx.beginPath(); ctx.ellipse(U.x,U.y,14,4.5,0,0,7); ctx.fill();
    ctx.globalAlpha=0.12*a; ctx.fillStyle='#8affc8'; ctx.beginPath(); ctx.moveTo(U.x-5,y+3); ctx.lineTo(U.x+5,y+3); ctx.lineTo(U.x+12,U.y); ctx.lineTo(U.x-12,U.y); ctx.closePath(); ctx.fill();
    ctx.globalAlpha=a;
    const g=ctx.createLinearGradient(0,y-4,0,y+5); g.addColorStop(0,'#e4e8ee'); g.addColorStop(0.6,'#8a929e'); g.addColorStop(1,'#4a505a');
    ctx.fillStyle='#9ef0ff'; ctx.beginPath(); ctx.ellipse(U.x,y-3,6,5,0,Math.PI,0); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(U.x-2,y-5,1.8,1.2,0,0,7); ctx.fill();
    ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(U.x,y,15,4.2,0,0,7); ctx.fill();
    for (let j=0;j<6;j++){ const lx=U.x-11+j*4.4, on=((time*6+j)|0)%3===0; ctx.fillStyle=on?'#ffe86a':'#6affb0'; ctx.fillRect(lx-0.8,y-0.6,1.6,1.4); }
    if (U.hp<U.maxHp){ ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(U.x-12,y-13,24,2.4); ctx.fillStyle='#6affb0'; ctx.fillRect(U.x-12,y-13,24*Math.max(0,U.hp/U.maxHp),2.4); }
  }
  ctx.globalAlpha=1;
}

// ================== BURACO NEGRO (lote 3) ==================
let holes=[];
function blackHoleAt(cx,cy,r){
  if (holes.length){ flashHint('🕳️ Já existe um buraco negro aberto'); return false; }
  holes.push({cx,cy,x:(cx+.5)*S,y:(cy+.5)*S,R:Math.min(9,5+Math.round(r*0.6)),t:0,life:6,acc:0,eaten:0});
  SND.play('hole'); logEvent('🕳️ Um buraco negro se abriu e está sugando tudo ao redor!','#c8a0ff');
  return true;
}
function updateHoles(dt){
  for (let k=holes.length-1;k>=0;k--){ const H0=holes[k]; H0.t+=dt;
    const grow=Math.min(1,H0.t/1.5), pull=H0.R*1.7*S*grow;
    for (const c of creatures){ if (!c.alive || c.onBoat) continue; const dx=H0.x-c.x, dy=H0.y-c.y, d=Math.hypot(dx,dy); if (d>pull) continue;
      if (d<0.8*S){ die(c,'sugado por um buraco negro'); H0.eaten++; continue; }
      const sp=(1-d/pull)*7*S*dt+0.6*S*dt; c.x+=dx/d*sp-dy/d*sp*0.4; c.y+=dy/d*sp+dx/d*sp*0.4; c.state='fugindo'; c.target=null; c.wanderSet=false; }
    for (const D of dragons) if (D.alive && Math.hypot(D.x-H0.x,D.y-H0.y)<pull) dragonHurt(D,90*dt,null);
    H0.acc+=dt; while (H0.acc>0.12){ H0.acc-=0.12;
      const inner=H0.R*grow*Math.min(1,H0.t/H0.life*1.4);
      forBrush(H0.cx,H0.cy,inner,(x,y,i,d)=>{
        const b=bAt[i]; if (b && !b.dead && rnd()<0.35){ destroyBuilding(b,null); H0.eaten++; }
        if (ore[i] && rnd()<0.3){ ore[i]=0; oreAmt[i]=0; oreCells.delete(i); markDirty(x,y); }
        if ((type[i]===FOREST||type[i]===MANGROVE) && rnd()<0.25){ setType(i,type[i]===FOREST?GRASS:SWAMP); }
        if (fire[i]) fire[i]=0;
        if (rnd()<0.08){ const a=rnd()*7, rr=d*S; spawn('debris',H0.x+Math.cos(a)*rr,H0.y+Math.sin(a)*rr,{vx:-Math.cos(a)*rr*1.6,vy:-Math.sin(a)*rr*1.6,vz:10,max:0.6}); }
      });
    }
    if (onScreen(H0.x,H0.y)) SND.play('hole');
    if (H0.t>=H0.life){ holes.splice(k,1);
      flashes.push({x:H0.x,y:H0.y,r:H0.R*S*2.6,life:0}); skyFlash=Math.max(skyFlash,0.7); shake=Math.max(shake,14); SND.play('boom');
      forBrush(H0.cx,H0.cy,1.5,(x,y,i)=>{ if (type[i]>1 && type[i]!==LAVA){ setType(i,ROCK); } });
      for (let q=0;q<40;q++) spawn('spark',H0.x+(rnd()-.5)*30,H0.y+(rnd()-.5)*20);
      logEvent('✨ O buraco negro sumiu num clarão'+(H0.eaten?', levando '+H0.eaten+' coisas consigo':''),'#c8a0ff'); }
  }
}
function drawHoles(){
  for (const H0 of holes){ const grow=Math.min(1,H0.t/1.5), end=Math.min(1,(H0.life-H0.t)/0.5), s=grow*Math.max(0.2,end), R=H0.R*S*0.3*s, x=H0.x, y=H0.y;
    const g=ctx.createRadialGradient(x,y,0,x,y,R*2.4); g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(0.38,'rgba(4,0,12,1)'); g.addColorStop(0.45,'rgba(160,90,255,.55)'); g.addColorStop(0.6,'rgba(70,20,120,.25)'); g.addColorStop(1,'rgba(20,0,40,0)');
    ctx.globalAlpha=1; ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,R*2.4,0,7); ctx.fill();
    ctx.globalCompositeOperation='lighter';
    for (let j=0;j<3;j++){ ctx.strokeStyle=['rgba(255,170,80,.75)','rgba(200,120,255,.6)','rgba(255,230,180,.5)'][j]; ctx.lineWidth=2.4-j*0.5;
      ctx.beginPath(); ctx.ellipse(x,y,R*(1.25+j*0.28),R*(0.42+j*0.1),0,time*(2+j)+j,time*(2+j)+j+Math.PI*1.3); ctx.stroke(); }
    ctx.fillStyle='#ffd9a0'; for (let k=0;k<36;k++){ const ph=((time*0.6+k/36)%1), rr=R*2.3*(1-ph), an=k*2.4+time*(3+4*ph); ctx.globalAlpha=0.9*ph; ctx.fillRect(x+Math.cos(an)*rr,y+Math.sin(an)*rr*0.45,1.6,1.6); }
    ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
    ctx.fillStyle='#000'; ctx.beginPath(); ctx.arc(x,y,R*0.75,0,7); ctx.fill();
  }
}
function holeIcon(){
  const c=document.createElement('canvas'); c.width=c.height=68; const g=c.getContext('2d');
  g.fillStyle='#120a22'; g.fillRect(0,0,68,68);
  g.fillStyle='#fff'; for (const [x,y] of [[8,10],[56,14],[14,52],[60,56],[40,6],[30,62]]) g.fillRect(x,y,1.5,1.5);
  const r=g.createRadialGradient(34,34,0,34,34,30); r.addColorStop(0,'#000'); r.addColorStop(0.4,'#000'); r.addColorStop(0.5,'rgba(190,120,255,.8)'); r.addColorStop(1,'rgba(40,10,80,0)'); g.fillStyle=r; g.beginPath(); g.arc(34,34,30,0,7); g.fill();
  g.strokeStyle='#ffb050'; g.lineWidth=3; g.beginPath(); g.ellipse(34,34,25,8,-0.3,0,Math.PI*2); g.stroke();
  g.fillStyle='#000'; g.beginPath(); g.arc(34,34,10,0,7); g.fill();
  return c;
}

// ================== RAIOS EM CADEIA (versão nova) ==================
// Depois do raio do céu, uma corrente elétrica salta pelo chão de alvo em alvo (até 10 saltos).
let chains=[], arcs=[];
function chainLightning(cx,cy){
  lightningAt(cx,cy);
  const i0=cy*W+cx, x=(cx+.5)*S, y=(cy+.6)*S;
  if (type[i0]<=1){ waterSurge(x,y); return; }
  chains.push({x,y,hit:new Set(),hops:0,max:10,acc:-0.18});
}
function addArc(x0,y0,x1,y1,big){ arcs.push({x0,y0,x1,y1,life:0,dur:big?0.5:0.38,big}); }
function stunCreature(c,secs){ if (c.alive) c.stun=Math.max(c.stun||0,secs); }
function sinkBoat(bt){
  const k=boats.indexOf(bt); if (k<0) return;
  for (const c of creatures) if (c.boardBoat===bt) c.boardBoat=null;
  for (const c of bt.pass){ c.onBoat=null; hurt(c,40,'eletrocutado num barco'); stunCreature(c,2); }
  boats.splice(k,1);
  for (let q=0;q<10;q++) spawn('splash',bt.x+(rnd()-.5)*10,bt.y,{ty:bt.y+4});
  for (let q=0;q<6;q++) spawn('debris',bt.x,bt.y);
}
// na água a energia se espalha de uma vez: todos os peixes e barcos por perto são atingidos
function waterSurge(x,y){
  const R=10*S; let n=0;
  for (const c of creatures){ if (!c.alive || c.onBoat) continue; const i=cellOf(c.x,c.y); if (i<0||type[i]>1) continue;
    if (Math.hypot(c.x-x,c.y-y)<R){ addArc(x,y,c.x,c.y-4,false); hurt(c,80,'eletrocutado na água'); stunCreature(c,3); n++; } }
  for (const bt of [...boats]) if (Math.hypot(bt.x-x,bt.y-y)<R){ addArc(x,y,bt.x,bt.y-4,true); sinkBoat(bt); n++; }
  for (let k=0;k<14;k++){ const a=rnd()*7, r=(0.3+rnd()*0.7)*R; addArc(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r*0.8,false); }
  flashes.push({x,y,r:R*0.8,life:0}); SND.play('zap');
  logEvent('🌩️ Um raio caiu na água e a corrente atingiu '+n+' alvo'+(n===1?'':'s')+'!','#9fe3ff');
}
function chainNext(C){
  let best=null, bd=8*S;
  for (const o of creatures){ if (!o.alive || o.onBoat || C.hit.has(o)) continue; const d=Math.hypot(o.x-C.x,o.y-C.y); if (d<bd){ bd=d; best={c:o,x:o.x,y:o.y-5}; } }
  for (const D of dragons){ if (!D.alive || C.hit.has(D) || D.alt>60) continue; const d=Math.hypot(D.x-C.x,D.y-C.y); if (d<bd){ bd=d; best={d:D,x:D.x,y:D.y-D.alt}; } }
  for (const b of buildings){ if (b.dead || C.hit.has(b)) continue; const bx=(b.x+.5)*S, by=(b.y+.5)*S, d=Math.hypot(bx-C.x,by-C.y); if (d<bd*0.8){ bd=d/0.8; best={b,x:bx,y:by-4}; } }
  for (const bt of boats){ if (C.hit.has(bt)) continue; const d=Math.hypot(bt.x-C.x,bt.y-C.y); if (d<bd){ bd=d; best={bt,x:bt.x,y:bt.y-4}; } }
  return best;
}
function chainStep(C){
  const T=chainNext(C);
  if (!T){ // ninguém por perto: a corrente corre pelo chão e acende focos de incêndio
    for (let k=0;k<8;k++){ const a=rnd()*7, r=(2.5+rnd()*3.5)*S, nx=C.x+Math.cos(a)*r, ny=C.y+Math.sin(a)*r, i=cellOf(nx,ny); if (i<0 || type[i]<=1) continue;
      addArc(C.x,C.y,nx,ny,false); const t=type[i]; if (t===FOREST||isGrassy(t)||t===BURNT) ignite(i);
      for (let q=0;q<6;q++) spawn('spark',nx+(rnd()-.5)*6,ny-rnd()*4); C.x=nx; C.y=ny; break; }
    if (onScreen(C.x,C.y)) SND.play('zap'); return;
  }
  addArc(C.x,C.y,T.x,T.y,true); if (onScreen(T.x,T.y)) SND.play('zap');
  for (let q=0;q<8;q++) spawn('spark',T.x+(rnd()-.5)*8,T.y-rnd()*6);
  if (T.c){ C.hit.add(T.c); hurt(T.c,45,'raios em cadeia'); stunCreature(T.c,2.5); }
  else if (T.d){ C.hit.add(T.d); dragonHurt(T.d,90,null); }
  else if (T.b){ C.hit.add(T.b); const b=T.b; b.hp-=WOODEN.has(b.type)?45:25; if (WOODEN.has(b.type)) ignite(b.y*W+b.x); if (b.hp<=0) destroyBuilding(b,null); }
  else if (T.bt){ C.hit.add(T.bt); sinkBoat(T.bt); }
  C.x=T.x; C.y=T.y+5;
}
function updateChains(dt){
  for (let k=chains.length-1;k>=0;k--){ const C=chains[k]; C.acc+=dt;
    while (C.acc>0.13 && C.hops<C.max){ C.acc-=0.13; C.hops++; chainStep(C); }
    if (C.hops>=C.max) chains.splice(k,1); }
  for (let k=arcs.length-1;k>=0;k--){ arcs[k].life+=dt; if (arcs[k].life>arcs[k].dur) arcs.splice(k,1); }
}
function drawArcs(){
  ctx.globalCompositeOperation='lighter'; ctx.lineJoin='round';
  for (const A of arcs){ const a=1-A.life/A.dur, dx=A.x1-A.x0, dy=A.y1-A.y0, L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L, seg=Math.max(3,Math.round(L/7));
    const pts=[[A.x0,A.y0]]; for (let j=1;j<seg;j++){ const f=j/seg, off=(rnd()-.5)*Math.min(14,L*0.18); pts.push([A.x0+dx*f+nx*off, A.y0+dy*f+ny*off]); } pts.push([A.x1,A.y1]);
    for (const [w,col] of [[A.big?7:4,'rgba(90,170,255,'+(0.35*a)+')'],[A.big?3:2,'rgba(160,230,255,'+(0.8*a)+')'],[1.2,'rgba(255,255,255,'+a+')']]){
      ctx.strokeStyle=col; ctx.lineWidth=w; ctx.beginPath(); pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); }
    ctx.globalAlpha=a; ctx.drawImage(FX.spark,A.x1-7,A.y1-7,14,14); ctx.globalAlpha=1; }
  ctx.globalCompositeOperation='source-over';
}

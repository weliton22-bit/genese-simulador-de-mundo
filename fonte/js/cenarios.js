// Gênese — cenarios.js: mundos prontos. Cada cenário é uma regra de altura (h), um retoque de terreno (tile)
// e um povoamento (gente, bichos, minério). Usa o mesmo gerador do jogo: não pesa nada no app.
// REGRA: o povoamento só coloca bicho pago se o aparelho COMPROU (MM.owned). Quem não comprou recebe um bicho grátis no lugar.
let cenario=null, cenWarSet=false;
const cenBase=(gx,gy)=>(fbm(gx/36,gy/36,1)-0.5)*2.3+0.5;
const CEN={
  acude:{name:'Grande Açude', ico:'🏞️', free:true, desc:'Um lago enorme no meio do continente, cheio de peixes e bichos na margem',
    h(u,v,gx,gy){ const dx=(u-.5)*2, dy=(v-.5)*2, d2=dx*dx+dy*dy;
      let h=cenBase(gx,gy)*0.7+0.3-d2*0.42;
      const L=Math.hypot((u-.5)*1.7,(v-.5)*1.7)+(fbm(gx/14,gy/14,33)-0.5)*0.12;
      if (L<0.26) h=Math.min(h,0.22+L*0.66);              // o lago: fundo no meio, raso na beira
      else if (L<0.5) h=clamp(h,0.47,0.68);                // margem verde, sem montanha
      return clamp(h,0,1); },
    tile(t,h,u,v,gx,gy,x,y){ const L=Math.hypot((u-.5)*1.7,(v-.5)*1.7);
      if (t===GRASS && L>0.3 && L<0.42 && hash(x,y,21)<0.5) return FOREST;
      return t; }},
  guerra:{name:'Dois Reinos em Guerra', ico:'⚔️', free:true, desc:'Montanhas nevadas dividem o mundo; só uma passagem liga os dois povos',
    h(u,v,gx,gy){ const dx=Math.abs(u-.5)*2, dy=Math.abs(v-.5)*2, e=Math.max(dx*0.95,dy);
      let h=clamp(cenBase(gx,gy)*0.35+0.42,0.46,0.7)-Math.max(0,e-0.82)*2.2;
      const dv=Math.abs(v-0.5+0.03*Math.sin(u*13));
      if (dv<0.07 && e<0.9){ h=Math.max(h,0.97-dv*2.4);
        if (Math.abs(u-0.5)<0.035) h=0.58; }              // a única passagem, no centro
      return clamp(h,0,1); }},
  ilhas:{name:'Ilhas dos Povos', ico:'🏝️', pack:'cen_ilhas', desc:'Várias ilhas, cada uma com seu povo. Barcos e guerras no mar',
    h(u,v,gx,gy){ return heightFor('arquipelago',u,v,gx,gy); }},
  pantano:{name:'Pântano Mítico', ico:'🐊', pack:'cen_pantano', desc:'Rios tortos, lama e mata fechada. Um dragão dorme numa ilha do canto',
    h(u,v,gx,gy){ const dx=(u-.5)*2, dy=(v-.5)*2, d2=dx*dx+dy*dy;
      let h=cenBase(gx,gy)*0.28+0.46-Math.max(0,d2-0.55)*0.5;
      const r=Math.abs(fbm(gx/26,gy/26,55)-0.5); if (r<0.022) h=0.36;   // rios sinuosos
      const di=Math.hypot(u-0.85,(v-0.83)*0.8);
      if (di<0.075) h=0.62+(0.075-di)/0.075*0.33;          // ilha do dragão (montanha)
      else if (di<0.12) h=Math.min(h,0.27);                 // canal de água em volta
      return clamp(h,0,1); },
    tile(t,h,u,v,gx,gy,x,y){ if (Math.hypot(u-0.85,(v-0.83)*0.8)<0.075) return t;
      if (t===GRASS||t===FOREST){ const m=fbm(gx/18,gy/18,77); if (m>0.52) return SWAMP; if (hash(x,y,23)<0.62) return FOREST; return GRASS; }
      return t; }},
  vulcao:{name:'Vale Vulcânico', ico:'🌋', pack:'cen_vulcao', desc:'Um anel de montanhas guarda um vale rico em ferro, ouro e mithril',
    h(u,v,gx,gy){ const dx=(u-.5)*2, dy=(v-.5)*2, d2=dx*dx+dy*dy;
      let h=clamp(cenBase(gx,gy)*0.5+0.4-d2*0.4,0,0.72);
      const R=Math.hypot((u-.5)*1.5,(v-.5)*1.5)+(fbm(gx/12,gy/12,61)-0.5)*0.08;
      if (R<0.2) h=0.56;                                     // o vale
      else if (R<0.3) h=Math.max(h,0.8+(0.05-Math.abs(R-0.25))*1.4);   // o anel de montanhas (sem neve)
      else if (R<0.36) h=Math.max(h,0.5);
      if (R>=0.2 && R<0.3 && Math.abs(u-0.5)<0.03 && v>0.5) h=0.58;    // uma trilha para sair do vale
      return clamp(h,0,1); },
    tile(t,h,u,v,gx,gy,x,y){ const R=Math.hypot((u-.5)*1.5,(v-.5)*1.5);
      if (R<0.3 || t<=SAND || t===MOUNTAIN || t===SNOW) return t;
      const f=fbm(gx/11,gy/11,88);
      if (R>0.38 && f>0.7) return LAVA;                      // poças de lava, longe do vale
      if (f>0.6) return ROCK;                                // rocha em volta da lava (nada pega fogo)
      return hash(x,y,25)<0.45?BURNT:(t===FOREST?GRASS:t); }},
};
const CEN_IDS=Object.keys(CEN);
const cenOk=k=>!MM.isPremium(k)||MM.owned(k);            // bicho pago só para quem comprou
const cenPick=(paid,free)=>cenOk(paid)?paid:free;
// pode começar este cenário? (grátis, comprado ou com o vídeo valendo)
const cenCanStart=id=>!!CEN[id] && (CEN[id].free || MM.has(CEN[id].pack));
// coloca n criaturas perto da célula (cx,cy), só em lugar bom para elas
function cenPut(kind,cx,cy,n,r,race){
  let made=0;
  for (let k=0;k<n*30 && made<n;k++){
    const x=Math.round(cx+(rnd()-.5)*2*r), y=Math.round(cy+(rnd()-.5)*2*r);
    if (x<2||y<2||x>W-3||y>H-3) continue;
    const i=y*W+x; if (!okCell(kind,type[i])) continue;
    const c=makeCreature(kind,(x+0.3+rnd()*0.4)*S,(y+0.3+rnd()*0.4)*S);
    if (race) setRace(c,race);
    if (kind==='human') c.age=Math.max(c.age,16+rnd()*14);
    made++;
  }
  return made;
}
// acha uma célula que satisfaz f perto de (u,v) (frações do mapa)
function cenFind(u,v,f,maxR){
  const cx=(u*W)|0, cy=(v*H)|0;
  for (let r=0;r<(maxR||Math.max(W,H));r++) for (let k=0;k<Math.max(8,r*6);k++){
    const a=k/Math.max(8,r*6)*Math.PI*2, x=Math.round(cx+Math.cos(a)*r), y=Math.round(cy+Math.sin(a)*r);
    if (x>=2&&y>=2&&x<W-2&&y<H-2&&f(y*W+x,x,y)) return [x,y];
  }
  return null;
}
const cenLand=i=>isGrassy(type[i])||type[i]===FOREST;
function cenOres(u,v,R,counts){
  for (const [k,n] of counts){ let put=0;
    for (let t=0;t<n*40 && put<n;t++){ const p=cenFind(u+(rnd()-.5)*R*2,v+(rnd()-.5)*R*2,i=>type[i]>1&&type[i]!==LAVA&&!ore[i],4); if (p){ placeOre(p[1]*W+p[0],k); put++; } } }
}
function cenPopulate(id){
  cenario=id; cenWarSet=false;
  const C=CEN[id]; if (!C) return;
  if (id==='acude'){
    const lake=i=>type[i]<=1;
    for (let k=0;k<12;k++){ const p=cenFind(0.5+(rnd()-.5)*0.25,0.5+(rnd()-.5)*0.25,lake,12); if (p) cenPut('fish',p[0],p[1],1,1); }
    const shore=(a)=>cenFind(0.5+Math.cos(a)*0.2,0.5+Math.sin(a)*0.2,i=>cenLand(i),20);
    const groups=[['sheep',8],['cow',6],['rabbit',8],[cenPick('deer','rabbit'),6],[cenPick('croc','frog'),5],['frog',4],['chicken',5]];
    groups.forEach(([k,n],g)=>{ const p=shore(g*0.9+rnd()*0.4); if (p) cenPut(k,p[0],p[1],n,3); });
    const h=cenFind(0.5,0.22,cenLand,30); if (h) cenPut('human',h[0],h[1],12,2);
  } else if (id==='guerra'){
    const n=cenFind(0.5,0.26,cenLand,30), s=cenFind(0.5,0.74,cenLand,30);
    if (n) cenPut('human',n[0],n[1],14,2); if (s) cenPut('human',s[0],s[1],14,2);
    for (const v of [0.18,0.82]) for (const k of ['sheep','cow','rabbit']){ const p=cenFind(0.2+rnd()*0.6,v,cenLand,20); if (p) cenPut(k,p[0],p[1],4,3); }
  } else if (id==='ilhas'){
    // acha as ilhas (pedaços de terra separados) e põe um povo nas maiores
    const seen=new Uint8Array(W*H), isl=[];
    for (let i=0;i<W*H;i++){ if (seen[i]||!cenLand(i)) continue;
      const q=[i]; seen[i]=1; let n=0, sx=0, sy=0;
      while (q.length){ const j=q.pop(); n++; sx+=j%W; sy+=(j/W)|0;
        for (const o of [j-1,j+1,j-W,j+W]) if (o>=0&&o<W*H&&!seen[o]&&cenLand(o)){ seen[o]=1; q.push(o); } }
      if (n>=60) isl.push({n,x:sx/n,y:sy/n}); }
    isl.sort((a,b)=>b.n-a.n);
    isl.slice(0,6).forEach((s,k)=>{ const p=cenFind(s.x/W,s.y/H,cenLand,12); if (p){ cenPut('human',p[0],p[1],8,2,k%3===1?'orc':null); cenPut(k%2?'sheep':'cow',p[0],p[1],3,4); } });
    for (let k=0;k<10;k++){ const p=cenFind(rnd(),rnd(),i=>type[i]===SHALLOW,15); if (p) cenPut('fish',p[0],p[1],1,1); }
  } else if (id==='pantano'){
    const any=()=>cenFind(0.15+rnd()*0.6,0.15+rnd()*0.6,i=>cenLand(i)||type[i]===SWAMP,25);
    for (const [k,n] of [[cenPick('boar','wolf'),6],['bear',4],[cenPick('croc','frog'),6],['snake',4],['frog',6],['treefrog',4],['monkey',4]]){ const p=any(); if (p) cenPut(k,p[0],p[1],n,4); }
    for (let k=0;k<6;k++){ const p=cenFind(rnd(),rnd(),i=>type[i]===SHALLOW,15); if (p) cenPut(cenPick('croc','frog'),p[0],p[1],1,2); }
    const h=cenFind(0.3,0.3,i=>isGrassy(type[i]),30); if (h) cenPut('human',h[0],h[1],12,2);
    // o dragão dorme no covil da ilha do canto
    const cx=(0.85*W)|0, cy=(0.83*H)|0;
    if (summonDragon(cx,cy,true,false,true)){ const d=dragons[dragons.length-1]; d.hunger=0; d.idle=SEC_PER_YEAR*15; d.state='dormindo';
      logEvent('🐉 O dragão '+d.name+' dorme na ilha do canto. Melhor não acordá-lo…','#ff9a5a'); }
  } else if (id==='vulcao'){
    const h=cenFind(0.5,0.5,cenLand,20); if (h) cenPut('human',h[0],h[1],12,2);
    const o=cenFind(0.5,0.85,cenLand,40); if (o) cenPut('human',o[0],o[1],10,2,'orc');
    for (const [k,n] of [['sheep',6],['bear',3],['rabbit',6]]){ const p=cenFind(0.5+(rnd()-.5)*0.2,0.5+(rnd()-.5)*0.2,cenLand,10); if (p) cenPut(k,p[0],p[1],n,3); }
    cenOres(0.5,0.5,0.14,[[2,26],[4,8],[5,6],[3,6]]);
  }
  logEvent(C.ico+' Cenário: '+C.name,'#ffd98a');
  setTimeout(()=>{ if (cenario===id) showBanner(C.ico+' '+C.name, C.desc, true, 3600); },900);   // depois que a tela de carregar some
}
// uma vez por ano: no Dois Reinos, os dois primeiros reinos humanos nascem inimigos
function cenYear(){
  if (cenario!=='guerra' || cenWarSet) return;
  const popK=K=>villages.filter(v=>v.kingdom===K).reduce((n,v)=>n+v.pop,0);
  const hs=kingdoms.filter(K=>K.alive&&!K.race&&popK(K)>=8&&year-K.founded>=6); if (hs.length<2) return;   // espera os dois crescerem
  const [A,B]=hs; A.rel[B.id]=B.rel[A.id]=-30; cenWarSet=true;
  logEvent('⚔️ O '+A.name+' e o '+B.name+' são inimigos desde sempre','#ff8a6a');
}

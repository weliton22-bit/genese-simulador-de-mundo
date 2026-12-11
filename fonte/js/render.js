// Gênese — render.js (parte 8 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== RENDERIZAÇÃO ==================
const cloudShadows=[...Array(7)].map(()=>({x:rnd()*PW,y:rnd()*PH,r:(70+rnd()*110)*U,v:(5+rnd()*6)*U}));
let time=0;

const worldSmall=document.createElement('canvas'); worldSmall.width=PW/2; worldSmall.height=PH/2; const wsctx=worldSmall.getContext('2d'); wsctx.imageSmoothingEnabled=true; wsctx.imageSmoothingQuality='high';
const worldQ=document.createElement('canvas'); worldQ.width=PW/4; worldQ.height=PH/4; const wqctx=worldQ.getContext('2d'); wqctx.imageSmoothingEnabled=true; wqctx.imageSmoothingQuality='high';
var worldSmallT=0;
const menuClouds=[...Array(9)].map(()=>({x:rnd()*PW,y:rnd()*PH,s:(160+rnd()*220)*U,v:(10+rnd()*10)*U,k:rnd()}));
let FXcloudW=null;
function drawMenuClouds(dt){
  if (!FXcloudW) FXcloudW=glowTex('255,255,255');
  for (const c of menuClouds){
    c.x+=c.v*dt; if (c.x-c.s*2>PW){ c.x=-c.s*2; c.y=rnd()*PH; }
    ctx.globalAlpha=0.16; ctx.drawImage(FX.cloud,c.x-c.s*1.2+60*U,c.y-c.s*0.5+90*U,c.s*2.4,c.s*1.1);
    ctx.globalAlpha=0.55;
    for (let q=0;q<4;q++){ const ox=(q-1.5)*c.s*0.42, oy=Math.sin(q*2.1+c.k*6)*c.s*0.12, r=c.s*(0.55+0.18*Math.sin(q*1.7+c.k*4));
      ctx.drawImage(FXcloudW,c.x+ox-r,c.y+oy-r*0.62,r*2,r*1.24); }
  }
  ctx.globalAlpha=1;
}
// ===== mar sem fim: o fundo continua o oceano do mapa, e a borda do mapa se mistura com ele =====
let seaRGB='20,50,90', seaT=-1e9;
const seaSmp=document.createElement('canvas'); seaSmp.width=32; seaSmp.height=20;
const seaSctx=seaSmp.getContext('2d',{willReadFrequently:true});
function seaColor(){ // mede a cor real do mar na beirada do mapa (a cada 3 s, bem leve)
  const now=performance.now(); if (now-seaT<3000) return; seaT=now;
  seaSctx.clearRect(0,0,32,20); seaSctx.drawImage(world,0,0,32,20);
  const d=seaSctx.getImageData(0,0,32,20).data, R=[], G=[], B=[];
  for (let y=0;y<20;y++) for (let x=0;x<32;x++){ if (x>0&&x<31&&y>0&&y<19) continue; const i=(y*32+x)*4; if (d[i+3]<250) continue; R.push(d[i]); G.push(d[i+1]); B.push(d[i+2]); }
  // mediana: ignora gelo, ilhas ou areia encostados na borda
  const med=A=>A.sort((p,q)=>p-q)[A.length>>1];
  if (R.length>20) seaRGB=med(R)+','+med(G)+','+med(B);
}
function drawSeaEdges(){
  const B=12*S, c=a=>'rgba('+seaRGB+','+a+')';
  const band=(x,y,w,h,gx0,gy0,gx1,gy1)=>{ const g=ctx.createLinearGradient(gx0,gy0,gx1,gy1); g.addColorStop(0,c(1)); g.addColorStop(0.15,c(0.92)); g.addColorStop(0.45,c(0.5)); g.addColorStop(0.75,c(0.16)); g.addColorStop(1,c(0)); ctx.fillStyle=g; ctx.fillRect(x,y,w,h); };
  band(0,0,B,PH, 0,0,B,0); band(PW-B,0,B,PH, PW,0,PW-B,0);
  band(0,0,PW,B, 0,0,0,B); band(0,PH-B,PW,B, 0,PH,0,PH-B);
}
function render(dt){
  lodMid=zoom<0.6;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  seaColor();
  ctx.fillStyle='rgb('+seaRGB+')'; ctx.fillRect(0,0,vw,vh);
  const sx=shake?(rnd()-.5)*shake:0, sy=shake?(rnd()-.5)*shake:0;
  ctx.setTransform(dpr*zoom,0,0,dpr*zoom,(-camX*zoom+sx)*dpr,(-camY*zoom+sy)*dpr);
  ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
  if (zoom<0.55){ const now=performance.now(); if (now-worldSmallT>1500){ worldSmallT=now; wsctx.drawImage(world,0,0,PW/2,PH/2); wqctx.drawImage(worldSmall,0,0,PW/4,PH/4); } ctx.drawImage(zoom<0.3?worldQ:worldSmall,0,0,PW,PH); }
  else ctx.drawImage(world,0,0);

  const x0=Math.max(0,Math.floor(camX/S)-1), y0=Math.max(0,Math.floor(camY/S)-1);
  const x1=Math.min(W-1,Math.ceil((camX+vw/zoom)/S)+1), y1=Math.min(H-1,Math.ceil((camY+vh/zoom)/S)+1);

  // brilhos animados na água (só quando dá para ver; afastado demais eles somem de qualquer jeito)
  if (zoom>=0.5) for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++){
    const i=y*W+x, t=type[i];
    if (t>1) continue;
    const hs=hash(x,y,50);
    if (hs<0.45){
      const ph=time*1.4+x*0.5+y*0.3+hs*20, s=Math.sin(ph);
      if (s>0.55){
        ctx.globalAlpha=(s-0.55)*(t===SHALLOW?1.3:0.8);
        const gx=x*S+hash(x,y,51)*S+Math.sin(ph*0.5)*2*U, gy=y*S+hash(x,y,52)*S;
        ctx.drawImage(FX.foam,gx-3*U,gy-0.8*U,6*U,1.6*U);
      }
    }
  }
  // espuma da costa: usa a lista guardada
  if (coastDirty) buildCoast();
  for (let k=0;k<coastI.length;k++){
    const i=coastI[k], x=i%W, y=(i/W)|0; if (x<x0||x>x1||y<y0||y>y1) continue;
    const lx=coastX[k], ly=coastY[k];
    {
      const p=0.5+0.5*Math.sin(time*1.8+x*0.8+y*0.6);
      ctx.globalAlpha=0.12+0.22*p;
      const cx=x*S+S/2+lx*S*(0.15+0.12*p), cy=y*S+S/2+ly*S*(0.15+0.12*p);
      ctx.drawImage(FX.foam,cx-S*0.7,cy-S*0.7,S*1.4,S*1.4);
    }
  }
  ctx.globalAlpha=1;
  drawSeaEdges();

  if (terrDirty) drawTerritory();
  if (villages.length) ctx.drawImage(terr,0,0,PW,PH);

  // sombras de nuvens
  for (const c of cloudShadows){
    c.x+=c.v*dt; if (c.x-c.r*1.4>PW) { c.x=-c.r*1.4; c.y=rnd()*PH; }
    const g=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,c.r);
    g.addColorStop(0,'rgba(10,20,40,0.14)'); g.addColorStop(1,'rgba(10,20,40,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(c.x,c.y,c.r*1.4,c.r*0.8,0,0,7); ctx.fill();
  }

  // brilho da lava e do fogo
  ctx.globalCompositeOperation='lighter';
  for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++){
    const i=y*W+x;
    if (type[i]===LAVA){ ctx.globalAlpha=0.55+0.3*Math.sin(time*2.5+hash(x,y,60)*6.28); ctx.drawImage(FX.lavaGlow,x*S-S*0.6,y*S-S*0.6,S*2.2,S*2.2); }
    if (fire[i]){ ctx.globalAlpha=0.7+0.3*Math.sin(time*11+i); ctx.drawImage(FX.fireGlow,x*S-S*0.9,y*S-S*1.1,S*2.8,S*2.8); }
  }
  ctx.globalCompositeOperation='source-over';
  for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++){
    const i=y*W+x; if (!fire[i]) continue;
    for (let j=0;j<3;j++){
      const fl=0.7+0.35*Math.sin(time*13+i*1.7+j*2.1)+0.1*Math.sin(time*29+j);
      const h=S*(j===1?1.15:0.85)*fl, w=S*0.5;
      const fx=x*S+S*(0.22+0.28*j)+Math.sin(time*7+j+i)*U;
      ctx.globalAlpha=0.95; ctx.drawImage(FX.flame,fx-w/2,y*S+S*0.85-h,w,h);
    }
  }
  ctx.globalAlpha=1;

  drawOres(x0,y0,x1,y1);
  drawCreatures(dt,x0,y0,x1,y1);
  drawParts();
  drawBoats();
  drawTechFx();
  drawCaravans();
  drawDragons();
  drawWeapons(); drawLeaders(); drawFavs();
  drawBolts();
  drawKingdomNames();
  if (menuOpen) drawMenuClouds(dt);
  if (skyFlash>0.01){ ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle='rgba(225,235,255,'+(skyFlash*0.45)+')'; ctx.fillRect(0,0,vw,vh); ctx.restore(); }
  if (!menuOpen && (eraMix.seca>0.01 || eraMix.sombria>0.01)){
    ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0);
    const a=eraMix.seca, b=eraMix.sombria;
    const r=Math.round(255-(255-255)*a-(255-120)*b), g=Math.round(255-(255-212)*a-(255-134)*b), bl=Math.round(255-(255-150)*a-(255-200)*b);
    ctx.globalCompositeOperation='multiply'; ctx.fillStyle='rgb('+r+','+g+','+bl+')'; ctx.fillRect(0,0,vw,vh);
    if (a>0.01){ ctx.globalCompositeOperation='screen'; ctx.fillStyle='rgba(255,190,110,'+(0.07*a)+')'; ctx.fillRect(0,0,vw,vh); }
    if (b>0.01){ ctx.globalCompositeOperation='source-over'; const gr=ctx.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*0.3,vw/2,vh/2,Math.max(vw,vh)*0.75); gr.addColorStop(0,'rgba(5,8,30,0)'); gr.addColorStop(1,'rgba(5,8,30,'+(0.45*b)+')'); ctx.fillStyle=gr; ctx.fillRect(0,0,vw,vh); }
    ctx.restore();
  }

  for (const m of meteors){
    ctx.globalCompositeOperation='lighter';
    ctx.drawImage(FX.fireGlow,m.x-12*U,m.y-12*U,24*U,24*U);
    ctx.drawImage(FX.spark,m.x-4*U,m.y-4*U,8*U,8*U);
    ctx.globalCompositeOperation='source-over';
    const e=Math.min(1,m.t/m.dur);
    ctx.fillStyle=`rgba(0,0,0,${0.15+0.3*e})`; ctx.beginPath(); ctx.ellipse(m.tx,m.ty,(3+e*m.R*3)*U,(1.5+e*m.R*1.5)*U,0,0,7); ctx.fill();
  }
  drawDisasters();
  drawStrikes();
  ctx.globalCompositeOperation='lighter';
  for (const f of flashes){
    const a=1-f.life/0.6;
    const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);
    g.addColorStop(0,`rgba(255,240,200,${a*0.9})`); g.addColorStop(0.4,`rgba(255,140,40,${a*0.5})`); g.addColorStop(1,'rgba(255,80,0,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,7); ctx.fill();
  }
  ctx.globalCompositeOperation='source-over';

  // contorno do pincel
  const c=mouse.cell;
  if (mouse.inside && c && !pan){
    let r=brushR(); if (tool.id==='rain') r+=2; if (tool.id==='meteor') r=2.5+brushR()*0.8;
    const cx=c.x*S+S/2, cy=c.y*S+S/2, rad=(r+0.5)*S;
    ctx.lineWidth=1.5/zoom;
    ctx.strokeStyle='rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(cx,cy,rad+1/zoom,0,7); ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(cx,cy,rad,0,7); ctx.stroke();
  }
}

// ================== LAÇO PRINCIPAL ==================
let lastT=performance.now();
function frame(now){
  if (building){ lastT=now; requestAnimationFrame(frame); return; }
  const dt=Math.min(0.05,(now-lastT)/1000); lastT=now; time+=dt;
  const pv=500*dt/zoom;
  if (menuOpen){
    const z=Math.max(vw/PW,vh/PH)*1.35; zoom=z;
    const t=time*0.035; camX=(PW-vw/z)*(0.5+0.42*Math.sin(t)); camY=(PH-vh/z)*(0.5+0.4*Math.sin(t*0.73+1));
  }
  if (keys['a']||keys['arrowleft']) camX-=pv;
  if (keys['d']||keys['arrowright']) camX+=pv;
  if (keys['w']||keys['arrowup']) camY-=pv;
  if (keys['s']||keys['arrowdown']) camY+=pv;
  clampCam();

  if (speed>0){
    acc+=dt*TICKS_PER_SEC*speed;
    let n=0; while(acc>=1 && n<60){ tick(); acc--; n++; }
    if (acc>5) acc=0;
  }
  if (speed>0) updateCreatures(Math.min(dt*speed,0.25));
  if (follow && selected && selected.alive){ camX+=(selected.x-vw/zoom/2-camX)*Math.min(1,dt*4); camY+=(selected.y-vh/zoom/2-camY)*Math.min(1,dt*4); clampCam(); }
  if (mouse.down && !pan && tool.held) applyHeld(dt);
  updateParts(dt);
  updateMeteors(dt);
  processTiles(3);
  render(dt);
  if ((infoTimer+=dt)>0.15){ infoTimer=0; updateInfo(); updatePanel(); updateKPanel(); }
  if ((uiTimer+=dt)>0.5){ uiTimer=0; updateCard(); updateCounters(); }
  requestAnimationFrame(frame);
}

resize(); fit(); clampCam(); buildTools();
setTimeout(async()=>{
  const novo=HASHP.get('novo');
  if (novo && CEN[novo]) for (let k=0;k<30 && !MM.pronto;k++) await new Promise(r=>setTimeout(r,100));   // espera a loja conferir as compras
  if (novo && (WORLD_KINDS.some(k=>k.id===novo) || (CEN[novo] && cenCanStart(novo)))){
    await generateAsync(novo, +HASHP.get('seed')||undefined, HASHP.get('plano')==='1', LD.set);
    if (CEN[novo]) cenPopulate(novo);
    gameStarted=true; fit(); clampCam();
    try{ history.replaceState(null,'',location.pathname+location.search+(MAP_TAM!=='m'?'#tam='+MAP_TAM:'')); }catch(e){}
  } else {
    await generateAsync('continente',undefined,false,LD.set);
    openMenu('mMain');
  }
  LD.hide();
  lastT=performance.now();
  requestAnimationFrame(frame);
  // no app Android (Capacitor) os arquivos já vêm dentro do app: o service worker só atrapalharia as atualizações
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())) navigator.serviceWorker.register('sw.js').catch(()=>{});
  try{ if (sessionStorage.getItem('genese_pending')){ sessionStorage.removeItem('genese_pending'); setTimeout(async()=>{ const d=await DB.get('pending'); await DB.del('pending'); if (d) loadWorld(d); },400); } }catch(e){}
},30);

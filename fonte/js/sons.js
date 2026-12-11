// Gênese — sons.js (parte 2 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== SONS (gerados pelo código, sem arquivos) ==================
const SND=(()=>{
  let ac=null, master=null, noiseBuf=null, on=false, voices=0, rainNode=null, rainGain=null, rainUntil=0;
  const last={};
  let mus=true; // música ligada por padrão (começa no primeiro toque, regra dos navegadores)
  try{ on=localStorage.getItem('genese_som')==='1'; const m=localStorage.getItem('genese_musica'); if (m!==null) mus=m==='1'; }catch(e){}
  function init(){
    if (ac) return true;
    const AC=window.AudioContext||window.webkitAudioContext; if (!AC) return false;
    ac=new AC(); master=ac.createGain(); master.gain.value=0.32; master.connect(ac.destination);
    noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate); const d=noiseBuf.getChannelData(0); for (let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    return true;
  }
  function ok(name,gap){ if (!on||!ac||ac.state!=='running') return false; const t=ac.currentTime; if (last[name]&&t-last[name]<gap) return false; if (voices>=8) return false; last[name]=t; return true; }
  function voice(dur){ voices++; setTimeout(()=>voices--, dur*1000+50); }
  function env(g,t,a,peak,dec){ g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+a); g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec); }
  function noise(t,dur,type,freq,peak,a,q){ const n=ac.createBufferSource(); n.buffer=noiseBuf; const f=ac.createBiquadFilter(); f.type=type; f.frequency.value=freq; if (q) f.Q.value=q; const g=ac.createGain(); env(g,t,a||0.005,peak,dur); n.connect(f); f.connect(g); g.connect(master); n.start(t,Math.random()); n.stop(t+(a||0.005)+dur+0.25); return f; }
  // ruído com filtro passa-baixa que vai fechando (som de algo grande se afastando)
  function sweep(t,dur,f0,f1,peak,a){ const n=ac.createBufferSource(); n.buffer=noiseBuf; n.loop=true; const f=ac.createBiquadFilter(); f.type='lowpass'; f.Q.value=0.7; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+a+dur); const g=ac.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+a); g.gain.setTargetAtTime(0.0001,t+a,dur/3.2); n.connect(f); f.connect(g); g.connect(master); n.start(t,Math.random()); n.stop(t+a+dur*1.6); }
  function tone(t,type,f0,f1,dur,peak,a,filt){ const o=ac.createOscillator(); o.type=type; o.frequency.setValueAtTime(f0,t); if (f1) o.frequency.exponentialRampToValueAtTime(f1,t+dur); const g=ac.createGain(); env(g,t,a||0.01,peak,dur); let node=o; if (filt){ const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=filt; o.connect(f); node=f; } node.connect(g); g.connect(master); o.start(t); o.stop(t+(a||0.01)+dur+0.25); return o; }
  function vib(o,t,rate,depth,dur){ const l=ac.createOscillator(), lg=ac.createGain(); l.frequency.value=rate; lg.gain.value=depth; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t+dur+0.5); }
  // ===== MÚSICA: acordes lentos e filtrados, arpejo suave e melodia pentatônica (estilo clássico calmo) =====
  const MUS_VOL=0.5, mf=m=>440*Math.pow(2,(m-69)/12);
  // progressão em dó maior: C · Am · F · G · C · Em · F · G (cada acorde ~8 s)
  const CHORDS=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59],[48,55,60,64],[40,47,52,55],[41,48,53,57],[43,50,55,62]];
  const PENTA=[67,69,72,74,76,79,81,84]; // sol, lá, dó, ré, mi... (pentatônica de dó)
  const STEP=0.5, PER_CHORD=16;
  let mIn=null, mOut=null, mTimer=null, mNext=0, mStep=0, mNote=3;
  function musInit(){
    if (mIn) return;
    mIn=ac.createGain(); mOut=ac.createGain(); mOut.gain.value=0.0001; mOut.connect(ac.destination);
    const soft=ac.createBiquadFilter(); soft.type='lowpass'; soft.frequency.value=3200; mIn.connect(soft); soft.connect(mOut);
    // eco suave, como numa sala de concerto
    const dl=ac.createDelay(1.5), fb=ac.createGain(), lp=ac.createBiquadFilter(), wet=ac.createGain();
    dl.delayTime.value=0.47; fb.gain.value=0.38; lp.type='lowpass'; lp.frequency.value=1800; wet.gain.value=0.45;
    mIn.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(mOut);
  }
  function mNoteAt(t,midi,type,peak,a,hold,rel,cut){
    const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=mf(midi);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(peak,t+a); g.gain.setValueAtTime(peak,t+a+hold); g.gain.linearRampToValueAtTime(0,t+a+hold+rel);
    let node=o; if (cut){ const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=cut; o.connect(f); node=f; }
    node.connect(g); g.connect(mIn); o.start(t); o.stop(t+a+hold+rel+0.1);
  }
  function mPluck(t,midi,peak,dec){ // nota tipo harpa/piano: ataque rápido e som que vai sumindo
    const o=ac.createOscillator(), o2=ac.createOscillator(), g=ac.createGain(); o.type='triangle'; o2.type='sine'; o.frequency.value=mf(midi); o2.frequency.value=mf(midi+12);
    const g2=ac.createGain(); g2.gain.value=0.25; o2.connect(g2); g2.connect(g); o.connect(g);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(peak,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+dec);
    g.connect(mIn); o.start(t); o2.start(t); o.stop(t+dec+0.05); o2.stop(t+dec+0.05);
  }
  function mSchedule(t){
    const ci=Math.floor(mStep/PER_CHORD)%CHORDS.length, ch=CHORDS[ci], s=mStep%PER_CHORD, dur=STEP*PER_CHORD;
    if (s===0){ // acorde longo (cordas suaves) e baixo
      mNoteAt(t,ch[0]-12,'sine',0.10,1.2,dur-1.2,2.5);
      for (let k=1;k<ch.length;k++) mNoteAt(t+k*0.06,ch[k],'triangle',0.032,2.6,dur-2.4,3,900);
    }
    // arpejo quebrado (padrão clássico), às vezes descansa
    const pat=[0,2,1,3,2,1,3,2], n=ch[pat[s%8]]+12;
    if (s%2===0 || Math.random()<0.55) mPluck(t,n,s%8===0?0.05:0.034,1.8);
    // melodia calma na pentatônica: poucas notas, passo a passo
    if (s%2===0 && Math.random()<(s===0?0.7:0.32)){
      mNote=Math.max(0,Math.min(PENTA.length-1,mNote+[-2,-1,-1,1,1,2][(Math.random()*6)|0]));
      mPluck(t+0.02,PENTA[mNote],0.06,2.8);
    }
    mStep++;
  }
  function musStart(){
    if (!mus || !ac) return; musInit();
    if (mTimer) return;
    mOut.gain.cancelScheduledValues(ac.currentTime); mOut.gain.setValueAtTime(Math.max(0.0001,mOut.gain.value),ac.currentTime); mOut.gain.linearRampToValueAtTime(MUS_VOL,ac.currentTime+4);
    mNext=Math.max(mNext,ac.currentTime+0.15);
    mTimer=setInterval(()=>{ if (!ac||ac.state!=='running') return; if (mNext<ac.currentTime) mNext=ac.currentTime+0.05; while (mNext<ac.currentTime+1.2){ mSchedule(mNext); mNext+=STEP; } },250);
  }
  function musStop(){
    if (!mOut) return; clearInterval(mTimer); mTimer=null;
    mOut.gain.cancelScheduledValues(ac.currentTime); mOut.gain.setValueAtTime(mOut.gain.value,ac.currentTime); mOut.gain.linearRampToValueAtTime(0.0001,ac.currentTime+1.5);
  }
  // app em segundo plano: silencia tudo; ao voltar, retoma
  document.addEventListener('visibilitychange',()=>{ if (!ac) return; if (document.hidden) ac.suspend(); else if (on||mus) ac.resume(); });

  const A={
    // trovão em camadas: estalo do raio, estrondo (médios, que o alto-falante do celular toca) e ronco que rola e some
    thunder(){ if (!ok('thunder',0.35)) return; const t=ac.currentTime, R=Math.random; voice(4);
      for (let k=0;k<5;k++) noise(t+k*0.035+R()*0.02,0.05+R()*0.05,'bandpass',2600+R()*2200,0.55-k*0.07,0.001,1.2);   // estalos
      sweep(t+0.04,2.2,1600,320,1.1,0.01);                                                                     // estrondo
      let tt=t+0.35; for (let k=0;k<5;k++){ const p=0.75*Math.pow(0.72,k)*(0.8+R()*0.4); sweep(tt,0.9+R()*0.8,1000+R()*400,300,p,0.08+R()*0.1); tt+=0.35+R()*0.45; }  // ronco
      tone(t+0.05,'sine',70,32,1.8,0.7,0.02);                                                                   // grave (fone de ouvido)
    },
    boom(){ if (!ok('boom',0.3)) return; const t=ac.currentTime; voice(1.6); tone(t,'sine',90,30,1.0,0.9,0.005); noise(t,1.4,'lowpass',400,1,0.005); },
    quake(){ if (!ok('quake',0.8)) return; const t=ac.currentTime; voice(2.2); const o=tone(t,'sawtooth',42,30,2,0.5,0.2,120); vib(o,t,7,6,2); noise(t,2,'lowpass',140,1,0.2); },
    build(){ if (!ok('build',0.3)) return; const t=ac.currentTime; voice(0.5); for (let k=0;k<2;k++){ tone(t+k*0.16,'triangle',230,120,0.12,0.5,0.002); noise(t+k*0.16,0.05,'bandpass',2200,0.35,0.001,2); } },
    wind(){ if (!ok('wind',2)) return; const t=ac.currentTime; voice(2.6); sweep(t,2.3,420,900,0.55,0.35); noise(t,2.3,'bandpass',1500,0.1,0.6,4); },
    wave(){ if (!ok('wave',1.5)) return; const t=ac.currentTime; voice(3); sweep(t,3,300,1400,1.1,0.6); noise(t+0.4,2.4,'bandpass',600,0.25,0.5,1.2); tone(t,'sine',60,40,2.2,0.45,0.3); },
    ufo(){ if (!ok('ufo',2)) return; const t=ac.currentTime; voice(2.5); const o=tone(t,'sine',520,260,2.2,0.18,0.2); tone(t+0.1,'triangle',780,1400,1.6,0.07,0.3); },
    zap(){ if (!ok('zap',0.15)) return; const t=ac.currentTime; voice(0.4); tone(t,'sawtooth',1800,220,0.28,0.12,0.005); noise(t,0.12,'highpass',3000,0.08,0.005); },
    hole(){ if (!ok('hole',2.4)) return; const t=ac.currentTime; voice(2.6); tone(t,'sine',90,38,2.5,0.5,0.4); sweep(t,2.5,1200,180,0.5,0.4); },
    buzz(){ if (!ok('buzz',1.3)) return; const t=ac.currentTime; voice(1.6); noise(t,1.5,'bandpass',950,0.16,0.25,7); noise(t,1.5,'bandpass',1900,0.07,0.25,9); },
    pop(){ if (!ok('pop',0.09)) return; const t=ac.currentTime; voice(0.2); tone(t,'sine',520,980,0.12,0.25,0.005); },
    rain(){ if (!on||!ac||ac.state!=='running') return; rainUntil=ac.currentTime+0.35;
      if (!rainNode){ rainNode=ac.createBufferSource(); rainNode.buffer=noiseBuf; rainNode.loop=true; const f=ac.createBiquadFilter(); f.type='bandpass'; f.frequency.value=2600; f.Q.value=0.6; rainGain=ac.createGain(); rainGain.gain.value=0.0001; rainGain.gain.exponentialRampToValueAtTime(0.35,ac.currentTime+0.3); rainNode.connect(f); f.connect(rainGain); rainGain.connect(master); rainNode.start();
        const chk=setInterval(()=>{ if (!ac||ac.currentTime>rainUntil){ clearInterval(chk); if (rainGain){ rainGain.gain.setTargetAtTime(0.0001,ac.currentTime,0.25); const n=rainNode; setTimeout(()=>{ try{ n.stop(); }catch(e){} },1200); } rainNode=null; rainGain=null; } },200); } },
  };
  A.win=()=>{ if (!ok('win',1)) return; const t=ac.currentTime; voice(1.4); [523,659,784,1047].forEach((f,k)=>tone(t+k*0.11,'triangle',f,f,0.5,0.28,0.01)); };
  return {
    get on(){ return on; },
    toggle(){ if (!init()) return false; on=!on; if (on) ac.resume(); try{ localStorage.setItem('genese_som',on?'1':'0'); }catch(e){} if (on){ last.pop=0; setTimeout(()=>A.pop(),60); } return on; },
    wake(){ if ((on||mus) && init()){ if (ac.state!=='running') ac.resume(); if (mus) musStart(); } },
    get music(){ return mus; },
    toggleMusic(){ if (!init()) return false; mus=!mus; try{ localStorage.setItem('genese_musica',mus?'1':'0'); }catch(e){} if (mus){ ac.resume(); musStart(); } else musStop(); return mus; },
    play(name){ if (!A[name]) return; A[name](); },
    has(name){ return !!A[name]; },
  };
})();
function onScreen(px,py){ return px>camX-20 && px<camX+vw/zoom+20 && py>camY-20 && py<camY+vh/zoom+20; }
function updateSndBtn(){
  const b=document.getElementById('sndBtn'); b.textContent=SND.on?'🔊':'🔇'; b.classList.toggle('on',SND.on); b.title=SND.on?'Efeitos sonoros ligados (tocar para desligar)':'Efeitos sonoros desligados (tocar para ligar)';
  const m=document.getElementById('musBtn'); if (m){ m.classList.toggle('on',SND.music); m.classList.toggle('off',!SND.music); m.title=SND.music?'Música ligada (tocar para desligar)':'Música desligada (tocar para ligar)'; }
}
function lightningAt(cx,cy){
  if (onScreen((cx+0.5)*S,(cy+0.5)*S)) SND.play('thunder');
  if (cx<0||cy<0||cx>=W||cy>=H) return;
  const x=(cx+0.5)*S, y=(cy+0.6)*S, pts=[[x,y]];
  let px=x, py=y; while (py>y-460){ py-=14+rnd()*22; px+=(rnd()-.5)*26; pts.push([px,py]); }
  const br=[]; for (let k=2;k<pts.length-2;k+=2+((rnd()*3)|0)){ let bx=pts[k][0], by=pts[k][1]; const b=[[bx,by]]; for (let q=0;q<3;q++){ bx+=(rnd()-.5)*30; by+=10+rnd()*14; b.push([bx,by]); } br.push(b); }
  strikes.push({pts:pts.reverse(),br,life:0,x,y}); skyFlash=Math.max(skyFlash,0.55); shake=Math.max(shake,5);
  flashes.push({x,y,r:2.4*S,life:0}); for (let q=0;q<14;q++) spawn('spark',x+(rnd()-.5)*8,y-rnd()*6);
  forBrush(cx,cy,1,(xx,yy,i,d)=>{
    const t=type[i], dry=wet[i]<0.35;
    if (t===FOREST || (d===0 && (isGrassy(t)||t===BURNT)) || (dry && isGrassy(t) && rnd()<0.7)) ignite(i);
    const b=bAt[i]; if (b && !b.dead){ b.hp-=WOODEN.has(b.type)?60:25; if (WOODEN.has(b.type)) ignite(i); if (b.hp<=0) destroyBuilding(b,null); }
  });
  for (const c of creatures) if (c.alive && !c.onBoat && Math.hypot(c.x-x,c.y-y)<1.3*S) hurt(c,70,'raio');
  for (const D of dragons) if (D.alive && Math.hypot(D.x-x,D.y-y)<1.5*S && D.alt<30) dragonHurt(D,40,null);
}
function quakeAt(cx,cy,R){
  SND.play('quake');
  shake=Math.max(shake,20); skyFlash=Math.max(skyFlash,0.1);
  // tremor e rebaixamento da área
  forBrush(cx,cy,R,(x,y,i,d)=>{
    const f=1-d/(R+1);
    if (type[i]>1 && type[i]!==LAVA){ height[i]=clamp(height[i]-0.06*f,0,1); const nt=classify(height[i],type[i]); if (nt!==type[i]){ type[i]=nt; fire[i]=0; } markDirty(x,y); }
    if (rnd()<0.25*f) spawn('dust',x*S+rnd()*S,y*S+rnd()*S);
    const b=bAt[i]; if (b && !b.dead){ b.hp-=70*f+20; if (b.hp<=0) destroyBuilding(b,null); }
  });
  // fendas: rachaduras que a água invade
  const n=2+((rnd()*2)|0);
  for (let k=0;k<n;k++){
    let a=rnd()*Math.PI*2, x=cx, y=cy; const len=R*1.4+3;
    for (let q=0;q<len;q++){
      a+=(rnd()-.5)*0.7; x+=Math.cos(a); y+=Math.sin(a);
      const ix=Math.round(x), iy=Math.round(y); if (ix<1||iy<1||ix>=W-1||iy>=H-1) break;
      const i=iy*W+ix; if (type[i]===LAVA) continue;
      if (type[i]>1){ type[i]=SHALLOW; height[i]=Math.min(height[i],0.37); fire[i]=0; wet[i]=1; markDirty(ix,iy);
        const b=bAt[i]; if (b && !b.dead) destroyBuilding(b,null);
        for (let w=0;w<2;w++) spawn('dust',ix*S+rnd()*S,iy*S+rnd()*S); }
      if (q>2 && q<len-2 && rnd()<0.5){ const j=i+(rnd()<.5?1:W); if (type[j]>1 && type[j]!==LAVA && !bAt[j]){ type[j]=SHALLOW; height[j]=0.37; markDirty(j%W,(j/W)|0); } }
    }
  }
  for (const c of creatures) if (c.alive && !c.onBoat && Math.hypot(c.x/S-cx,c.y/S-cy)<R+1){ hurt(c,8+rnd()*10,'terremoto'); if (c.alive && c.state!=='preso'){ c.state='fugindo'; c.target=null; } }
  logEvent('🌋 Um terremoto sacudiu a terra e abriu fendas no chão!', '#d9a066');
}
function stormHeld(c,r,dt){
  const R=r+3;
  forBrush(c.x,c.y,R,(x,y,i)=>{
    wet[i]=Math.min(1,wet[i]+dt*6);
    if (type[i]===LAVA && rnd()<dt*3) coolLava(i);
    if (fire[i]) fire[i]=0;
    const t=type[i];
    if (wet[i]>0.95 && rnd()<dt*0.35){
      if ((isGrassy(t)||t===SAND||t===BURNT||t===FOREST) && height[i]<0.455 && !bAt[i]){ type[i]=SHALLOW; height[i]=0.38; markDirty(x,y); }
      else if ((isGrassy(t)||t===BURNT||t===FOREST) && height[i]<0.6 && (nearWater(i,1)||rnd()<0.08) && !bAt[i]) { setSoggy(i); markDirty(x,y); }
    }
  });
  const area=(R*2+1)*S;
  for (let k=0;k<Math.ceil(dt*150*(R+1));k++) spawn('rain',c.x*S+S/2+(rnd()-.5)*area,c.y*S+S/2+(rnd()-.5)*area);
  if (rnd()<dt*20) spawn('cloud',c.x*S+S/2+(rnd()-.5)*area*0.9,c.y*S+S/2+(rnd()-.5)*area*0.7);
  if (rnd()<dt*0.5) lightningAt(c.x+Math.round((rnd()-.5)*R*2),c.y+Math.round((rnd()-.5)*R*2));
}
function setSoggy(i){ type[i]=(typeof SWAMP!=='undefined')?SWAMP:MANGROVE; fire[i]=0; }
function updateStrikes(dt){ for (let k=strikes.length-1;k>=0;k--){ strikes[k].life+=dt; if (strikes[k].life>0.45) strikes.splice(k,1); } skyFlash=Math.max(0,skyFlash-dt*2.2); }
function drawStrikes(){
  if (!strikes.length) return;
  ctx.globalCompositeOperation='lighter';
  for (const st of strikes){
    const a=(1-st.life/0.45)*(0.75+0.25*Math.sin(st.life*70));
    for (const [w,col] of [[7,'rgba(140,170,255,'+(0.35*a)+')'],[3.2,'rgba(200,220,255,'+(0.8*a)+')'],[1.2,'rgba(255,255,255,'+a+')']]){
      ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineJoin='round'; ctx.beginPath();
      st.pts.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.stroke();
      if (w<4) for (const b of st.br){ ctx.beginPath(); b.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.stroke(); }
    }
    ctx.globalAlpha=a; ctx.drawImage(FX.magicGlow||FX.fireGlow,st.x-22,st.y-22,44,44); ctx.globalAlpha=1;
  }
  ctx.globalCompositeOperation='source-over';
}

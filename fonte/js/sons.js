// Gênese — sons.js (parte 2 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== SONS (gerados pelo código, sem arquivos) ==================
const SND=(()=>{
  let ac=null, master=null, noiseBuf=null, on=false, voices=0, rainNode=null, rainGain=null, rainUntil=0;
  const last={};
  try{ on=localStorage.getItem('genese_som')==='1'; }catch(e){}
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
  function tone(t,type,f0,f1,dur,peak,a,filt){ const o=ac.createOscillator(); o.type=type; o.frequency.setValueAtTime(f0,t); if (f1) o.frequency.exponentialRampToValueAtTime(f1,t+dur); const g=ac.createGain(); env(g,t,a||0.01,peak,dur); let node=o; if (filt){ const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=filt; o.connect(f); node=f; } node.connect(g); g.connect(master); o.start(t); o.stop(t+(a||0.01)+dur+0.25); return o; }
  function vib(o,t,rate,depth,dur){ const l=ac.createOscillator(), lg=ac.createGain(); l.frequency.value=rate; lg.gain.value=depth; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t+dur+0.5); }
  const A={
    thunder(){ if (!ok('thunder',0.35)) return; const t=ac.currentTime; voice(2.2); noise(t,0.12,'highpass',1800,0.9,0.002); noise(t+0.03,1.9,'lowpass',260,1.1,0.05); noise(t+0.25,1.2,'lowpass',120,0.9,0.1); },
    boom(){ if (!ok('boom',0.3)) return; const t=ac.currentTime; voice(1.6); tone(t,'sine',90,30,1.0,0.9,0.005); noise(t,1.4,'lowpass',400,1,0.005); },
    quake(){ if (!ok('quake',0.8)) return; const t=ac.currentTime; voice(2.2); const o=tone(t,'sawtooth',42,30,2,0.5,0.2,120); vib(o,t,7,6,2); noise(t,2,'lowpass',140,1,0.2); },
    build(){ if (!ok('build',0.3)) return; const t=ac.currentTime; voice(0.5); for (let k=0;k<2;k++){ tone(t+k*0.16,'triangle',230,120,0.12,0.5,0.002); noise(t+k*0.16,0.05,'bandpass',2200,0.35,0.001,2); } },
    pop(){ if (!ok('pop',0.09)) return; const t=ac.currentTime; voice(0.2); tone(t,'sine',520,980,0.12,0.25,0.005); },
    rain(){ if (!on||!ac||ac.state!=='running') return; rainUntil=ac.currentTime+0.35;
      if (!rainNode){ rainNode=ac.createBufferSource(); rainNode.buffer=noiseBuf; rainNode.loop=true; const f=ac.createBiquadFilter(); f.type='bandpass'; f.frequency.value=2600; f.Q.value=0.6; rainGain=ac.createGain(); rainGain.gain.value=0.0001; rainGain.gain.exponentialRampToValueAtTime(0.35,ac.currentTime+0.3); rainNode.connect(f); f.connect(rainGain); rainGain.connect(master); rainNode.start();
        const chk=setInterval(()=>{ if (!ac||ac.currentTime>rainUntil){ clearInterval(chk); if (rainGain){ rainGain.gain.setTargetAtTime(0.0001,ac.currentTime,0.25); const n=rainNode; setTimeout(()=>{ try{ n.stop(); }catch(e){} },1200); } rainNode=null; rainGain=null; } },200); } },
    // ----- animais (tocam quando você toca no bicho) -----
    cow(){ const t=ac.currentTime; voice(1.3); const o=tone(t,'sawtooth',140,105,1.2,0.45,0.15,700); vib(o,t,5,4,1.2); tone(t,'sawtooth',280,210,1.2,0.08,0.15,900); },
    sheep(){ const t=ac.currentTime; voice(0.9); const o=tone(t,'sawtooth',330,290,0.8,0.3,0.05,1400); vib(o,t,11,18,0.8); },
    frog(){ const t=ac.currentTime; voice(0.7); for (let k=0;k<3;k++){ const o=tone(t+k*0.15,'square',150,110,0.1,0.25,0.005,800); vib(o,t+k*0.15,40,30,0.1); } },
    treefrog(){ const t=ac.currentTime; voice(0.5); for (let k=0;k<4;k++) tone(t+k*0.09,'square',900,700,0.05,0.15,0.003,2600); },
    crab(){ const t=ac.currentTime; voice(0.5); for (let k=0;k<5;k++) noise(t+k*0.07+Math.random()*0.02,0.025,'highpass',3500,0.5,0.001); },
    chicken(){ const t=ac.currentTime; voice(0.8); for (let k=0;k<3;k++) tone(t+k*0.13,'square',620+k*40,880,0.08,0.18,0.004,2000); tone(t+0.42,'square',700,1100,0.22,0.18,0.01,2200); },
    dog(){ const t=ac.currentTime; voice(0.6); for (let k=0;k<2;k++){ tone(t+k*0.22,'sawtooth',380,170,0.13,0.4,0.004,1300); noise(t+k*0.22,0.08,'bandpass',900,0.3,0.002,1.5); } },
    cat(){ const t=ac.currentTime; voice(0.8); const o=ac.createOscillator(); o.type='triangle'; o.frequency.setValueAtTime(480,t); o.frequency.linearRampToValueAtTime(820,t+0.25); o.frequency.linearRampToValueAtTime(540,t+0.65); const g=ac.createGain(); env(g,t,0.06,0.3,0.6); o.connect(g); g.connect(master); o.start(t); o.stop(t+0.8); },
    cricket(){ const t=ac.currentTime; voice(0.6); for (let k=0;k<6;k++) tone(t+k*0.07,'sine',4600,4500,0.035,0.12,0.002); },
    wolf(){ const t=ac.currentTime; voice(1.8); const o=ac.createOscillator(); o.type='sine'; o.frequency.setValueAtTime(330,t); o.frequency.linearRampToValueAtTime(620,t+0.5); o.frequency.linearRampToValueAtTime(420,t+1.6); const g=ac.createGain(); env(g,t,0.25,0.3,1.4); vib(o,t,5,6,1.7); o.connect(g); g.connect(master); o.start(t); o.stop(t+1.8); },
    rabbit(){ const t=ac.currentTime; voice(0.3); tone(t,'sine',900,1300,0.06,0.12,0.003); tone(t+0.1,'sine',950,1350,0.06,0.1,0.003); },
  };
  A.win=()=>{ if (!ok('win',1)) return; const t=ac.currentTime; voice(1.4); [523,659,784,1047].forEach((f,k)=>tone(t+k*0.11,'triangle',f,f,0.5,0.28,0.01)); };
  A.guaiamu=A.crab; A.fox=A.dog;
  return {
    get on(){ return on; },
    toggle(){ if (!init()) return false; on=!on; if (on) ac.resume(); try{ localStorage.setItem('genese_som',on?'1':'0'); }catch(e){} if (on){ last.pop=0; setTimeout(()=>A.pop(),60); } return on; },
    wake(){ if (on && init() && ac.state!=='running') ac.resume(); },
    play(name){ if (!A[name]) return; if (['cow','sheep','frog','treefrog','crab','chicken','dog','cat','cricket','wolf','rabbit','guaiamu','fox'].includes(name)){ if (!ok('animal',0.4)) return; } A[name](); },
    has(name){ return !!A[name]; },
  };
})();
function onScreen(px,py){ return px>camX-20 && px<camX+vw/zoom+20 && py>camY-20 && py<camY+vh/zoom+20; }
function updateSndBtn(){ document.getElementById('sndBtn').textContent=SND.on?'🔊':'🔇'; document.getElementById('sndBtn').classList.toggle('on',SND.on); }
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

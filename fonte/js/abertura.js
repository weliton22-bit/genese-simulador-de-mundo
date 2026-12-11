// ================== TELA DE ABERTURA (planeta se formando, frases e barra de progresso) ==================
let building=false; // enquanto o mundo é criado, o laço do jogo não simula nem desenha
const LD=(()=>{
  const el=document.getElementById('loading');
  el.innerHTML='<canvas id="ldCv"></canvas><div class="ldBox"><div class="ldTitle">GÊNESE</div><div class="ldSub">simulador de mundo</div></div>'+
    '<div class="ldFoot"><div class="ldMsg" id="ldMsg">Separando as águas dos céus…</div><div class="ldBar"><i id="ldFill"></i></div><div class="ldPct" id="ldPct">0%</div></div>';
  const cv=document.getElementById('ldCv'), g=cv.getContext('2d'), msgEl=document.getElementById('ldMsg'), fill=document.getElementById('ldFill'), pctEl=document.getElementById('ldPct');
  // cada etapa da criação tem duas frases; uma é sorteada
  const FR=[
    ['Separando as águas dos céus…','Enchendo os oceanos (sem derramar)…'],
    ['Erguendo montanhas com cuidado para não derrubar…','Empilhando pedras até virar montanha…'],
    ['Espalhando areia nas praias…','Desenhando o contorno das ilhas à mão…'],
    ['Plantando as primeiras árvores…','Regando as florestas pela primeira vez…'],
    ['Escondendo ouro nas montanhas para alguém achar…','Enterrando tesouros para os curiosos…'],
    ['Ensinando as ovelhas a andar em bando…','Explicando aos lobos que ovelha não é brinquedo…'],
    ['Colocando os dragões para dormir…','Convencendo os orcs a esperar a vez deles…'],
    ['Dando os últimos retoques no mundo…','Soprando vida no mundo…']];
  let pick=FR.map(f=>f[(Math.random()*2)|0]);
  // estrelas e continentes do planeta (sorteados uma vez)
  const stars=[]; for (let i=0;i<160;i++) stars.push({x:Math.random(),y:Math.random(),r:Math.random()*1.3+0.3,p:Math.random()*6.28,s:0.6+Math.random()*1.6});
  const lands=[]; for (let i=0;i<12;i++){ const c={lon:i/12*6.28+Math.random()*0.4,lat:(Math.random()-0.5)*1.7,r:0.2+Math.random()*0.16,th:0.06+i/12*0.5,sub:[]};
    for (let k=0;k<9;k++) c.sub.push({dl:(Math.random()-0.5)*c.r*2.2,dt:(Math.random()-0.5)*c.r*1.7,r:c.r*(0.32+Math.random()*0.4)}); lands.push(c); }
  const clouds=[]; for (let i=0;i<18;i++) clouds.push({lon:Math.random()*6.28,lat:(Math.random()-0.5)*2,r:0.06+Math.random()*0.08});
  const sparks=[];
  let on=false, target=0, shown=0, t0=0, raf=0, last=0, hiding=null, msgI=-1, cw=0, ch=0;
  const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
  function size(){ const d=Math.min(2,devicePixelRatio||1); cw=innerWidth; ch=innerHeight; cv.width=cw*d; cv.height=ch*d; g.setTransform(d,0,0,d,0,0); }
  function blob(px,py,R,lon,lat,r,rot,col,wide){ // um pedaço de terra na esfera, achatado perto da borda
    const a=lon-rot, cz=Math.cos(lat)*Math.cos(a); if (cz<-0.15) return;
    const x=px+R*Math.cos(lat)*Math.sin(a), y=py-R*Math.sin(lat)*0.98;
    const sx=Math.max(0.15,cz); g.fillStyle=col; g.beginPath(); g.ellipse(x,y,R*r*sx*(wide||1),R*r*Math.max(0.3,Math.cos(lat)),0,0,6.283); g.fill();
  }
  // desenha uma camada de todos os continentes de uma vez, para os pedaços se emendarem
  function layer(px,py,R,rot,col,grow,min,f){ for (const c of lands){ const k=ease((shown-c.th-min)/0.2); if (k<=0) continue;
    for (const s of c.sub) blob(px,py,R,c.lon+s.dl,c.lat+s.dt,s.r*k*grow*f(s),rot,col); } }
  function draw(now){
    if (!on) return; raf=requestAnimationFrame(draw);
    const dt=Math.min(0.05,(now-last)/1000||0); last=now; const t=(now-t0)/1000;
    shown+=(target-shown)*Math.min(1,dt*5); if (target-shown<0.002) shown=target;
    // fundo: céu de noite com estrelas piscando
    const bg=g.createRadialGradient(cw/2,ch*0.42,0,cw/2,ch*0.42,Math.max(cw,ch)*0.8);
    bg.addColorStop(0,'#1b2f5c'); bg.addColorStop(0.55,'#0e1836'); bg.addColorStop(1,'#060a18'); g.fillStyle=bg; g.fillRect(0,0,cw,ch);
    for (const s of stars){ g.globalAlpha=0.35+0.65*Math.abs(Math.sin(t*s.s+s.p)); g.fillStyle='#fff'; g.fillRect(s.x*cw,s.y*ch,s.r,s.r); }
    g.globalAlpha=1;
    const R=Math.min(cw*0.36,ch*0.22), px=cw/2, py=ch*0.46, rot=t*0.35;
    // brilho da atmosfera
    const gl=g.createRadialGradient(px,py,R*0.9,px,py,R*1.45); gl.addColorStop(0,'rgba(110,190,255,0.45)'); gl.addColorStop(1,'rgba(110,190,255,0)');
    g.fillStyle=gl; g.beginPath(); g.arc(px,py,R*1.45,0,6.283); g.fill();
    g.save(); g.beginPath(); g.arc(px,py,R,0,6.283); g.clip();
    const oc=g.createRadialGradient(px-R*0.35,py-R*0.4,R*0.1,px,py,R); oc.addColorStop(0,'#3d8fd0'); oc.addColorStop(1,'#123e78'); g.fillStyle=oc; g.fillRect(px-R,py-R,R*2,R*2);
    // continentes nascem conforme a barra anda: areia, depois grama, depois montanhas e neve
    g.globalAlpha=0.35; layer(px,py,R,rot,'#7cc6e0',1.35,0,()=>1); g.globalAlpha=1;   // água rasa
    layer(px,py,R,rot,'#d9c48a',1.1,0,()=>1);                                       // praia
    layer(px,py,R,rot,'#6aa84f',1,0.04,()=>1);                                      // grama
    layer(px,py,R,rot,'#3f7f3a',0.55,0.18,s=>s.r>0.08?1:0);                          // florestas
    layer(px,py,R,rot,'#958a7c',0.3,0.3,(s)=>s.dl>0?1:0);                            // montanhas
    layer(px,py,R,rot,'#f2f5fa',0.13,0.42,(s)=>s.dl>0?1:0);                          // neve no alto
    if (shown>0.55){ g.globalAlpha=0.8*ease((shown-0.55)/0.3); g.fillStyle='#eef4fb';  // gelo nos polos
      g.beginPath(); g.ellipse(px,py-R*0.98,R*0.55,R*0.14,0,0,6.283); g.fill(); g.beginPath(); g.ellipse(px,py+R*0.98,R*0.6,R*0.16,0,0,6.283); g.fill(); g.globalAlpha=1; }
    // nuvens giram um pouco mais rápido
    if (shown>0.3){ g.globalAlpha=0.32*ease((shown-0.3)/0.3);
      for (const c of clouds){ blob(px,py,R,c.lon,c.lat,c.r,rot*1.3,'#ffffff',3); blob(px,py,R,c.lon+c.r*1.2,c.lat+0.03,c.r*0.7,rot*1.3,'#ffffff',2.4); }
      g.globalAlpha=1; }
    // lado da sombra
    const sh=g.createRadialGradient(px-R*0.45,py-R*0.45,R*0.2,px-R*0.1,py-R*0.1,R*1.35); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(0.6,'rgba(0,0,20,0.15)'); sh.addColorStop(1,'rgba(0,0,25,0.75)');
    g.fillStyle=sh; g.fillRect(px-R,py-R,R*2,R*2); g.restore();
    // faíscas de criação subindo em volta do planeta
    if (Math.random()<dt*14){ const a=Math.random()*6.283, d=R*(1.02+Math.random()*0.3); sparks.push({x:px+Math.cos(a)*d,y:py+Math.sin(a)*d,vy:-12-Math.random()*22,l:1}); }
    for (let i=sparks.length-1;i>=0;i--){ const s=sparks[i]; s.y+=s.vy*dt; s.l-=dt*0.7; if (s.l<=0){ sparks.splice(i,1); continue; }
      g.globalAlpha=s.l; g.fillStyle='#ffe9a8'; g.beginPath(); g.arc(s.x,s.y,1.6,0,6.283); g.fill(); }
    g.globalAlpha=1;
    // barra, porcentagem e frase da etapa
    fill.style.width=(shown*100).toFixed(1)+'%'; pctEl.textContent=Math.round(shown*100)+'%';
    const mi=Math.min(FR.length-1,Math.floor(shown*FR.length));
    if (mi!==msgI){ msgI=mi; msgEl.classList.remove('in'); void msgEl.offsetWidth; msgEl.textContent=pick[mi]; msgEl.classList.add('in'); }
    if (hiding && shown>=0.999 && now-t0>=hiding.min){ const cb=hiding.cb; hiding=null; el.classList.add('out');
      setTimeout(()=>{ on=false; cancelAnimationFrame(raf); el.style.display='none'; el.classList.remove('out'); if (cb) cb(); },420); }
  }
  function show(){ if (on && !hiding) return; hiding=null; el.classList.remove('out'); el.style.display='flex';
    if (!on){ on=true; size(); target=0; shown=0; msgI=-1; sparks.length=0; pick=FR.map(f=>f[(Math.random()*2)|0]); t0=last=performance.now(); raf=requestAnimationFrame(draw); } }
  function set(p){ target=Math.max(target,Math.min(1,p)); }
  // termina: completa a barra e some com suavidade (fica no mínimo ~1,4 s para dar tempo de ver)
  function hide(now,cb){ if (!on){ el.style.display='none'; if (cb) cb(); return; }
    if (now){ on=false; hiding=null; cancelAnimationFrame(raf); el.style.display='none'; return; }
    set(1); hiding={min:1400,cb}; }
  addEventListener('resize',()=>{ if (on) size(); });
  // primeira abertura do jogo: a tela já aparece antes de tudo carregar
  show();
  return {show,set,hide,get on(){return on;}};
})();
// espera um instante para a tela poder ser desenhada entre as etapas
const ldYield=()=>new Promise(r=>setTimeout(r,0));

// Gênese — interface.js (parte 7 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== CIVILIZAÇÕES: DESENHO NA TELA ==================
function flag(x,y,h,color,ph){
  ctx.strokeStyle='#3b2a1c'; ctx.lineWidth=0.7; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y-h); ctx.stroke();
  const w=Math.sin(time*4+ph)*0.8;
  ctx.fillStyle=color; ctx.beginPath(); ctx.moveTo(x,y-h); ctx.quadraticCurveTo(x+3.5,y-h-1+w,x+7,y-h+0.6+w); ctx.lineTo(x+7,y-h+4.4+w); ctx.quadraticCurveTo(x+3.5,y-h+3+w,x,y-h+4.2); ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.2)'; ctx.fillRect(x,y-h+3.4,0.6,0.8);
}
function drawBuilding(b){
  const x=(b.x+0.5)*S, y=(b.y+0.92)*S, col=b.v.kingdom.color;
  if (b.type==='fire'){
    if (!lodMid){ ctx.globalAlpha=0.5; ctx.drawImage(FX.shadow,x-8,y-3,16,5); ctx.globalAlpha=1; }
    ctx.fillStyle='#5a3a22'; ctx.save(); ctx.translate(x,y-1.5); ctx.rotate(0.4); ctx.fillRect(-5,-1,10,2); ctx.rotate(-0.8); ctx.fillRect(-5,-1,10,2); ctx.restore();
    ctx.fillStyle='#8d8378'; for (let k=0;k<7;k++){ const a=k/7*Math.PI*2; ell(ctx,x+Math.cos(a)*5.5,y-1.5+Math.sin(a)*2.2,1.2,0.9); }
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.6+0.2*Math.sin(time*9+b.x); ctx.drawImage(FX.fireGlow,x-14,y-18,28,28); ctx.globalCompositeOperation='source-over';
    for (let j=0;j<3;j++){ const fl=0.8+0.3*Math.sin(time*12+j*2.3); ctx.globalAlpha=0.95; ctx.drawImage(FLAME,x-4+j*2.6-2,y-2-9*fl,5,9*fl); }
    ctx.globalAlpha=1;
    if (rnd()<0.03) spawn('smoke',x,y-10,{s:2*U});
    if (b.v.kingdom.race==='orc'){ ctx.fillStyle='#5a3c22'; ctx.fillRect(x+6.4,y-16,1.6,16); skull(ctx,x+7.2,y-17,1.6); bone(ctx,x+5,y-13,x+9.4,y-11,0.5); }
    flag(x+7,y,13,col,b.x);
  } else {
    const orc=b.v.kingdom.race==='orc', tl=b.v.kingdom.tech||0; let sp=(orc&&BSPR_ORC[b.type])||BSPR[b.type];
    if (!orc && (b.type==='house'||b.type==='stonehouse')){ if (tl>=4 && (b.type==='stonehouse'||b.i%3===0)) sp=BSPR.sky; else if (tl>=3) sp=BSPR.apart; else if (tl>=2) sp=BSPR.brick; }
    if ((sp===BSPR.brick && rnd()<0.025) ) spawn('smoke',x+4.6,y-sp.fy+1,{s:1.6*U});
    if (b.type==='factory' && rnd()<0.12) spawn('smoke',x+(rnd()<0.5?6.5:10.7),y-sp.fy+1,{s:2.6*U});
    if (!lodMid){ ctx.globalAlpha=0.55; ctx.drawImage(FX.shadow,x-sp.w*0.5+2,y-3,sp.w,6); ctx.globalAlpha=1; }
    ctx.drawImage(sp.c,x-sp.fx,y-sp.fy,sp.w,sp.h);
    if (b.type==='tower'){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.45+0.25*Math.sin(time*3+b.x); ctx.drawImage(orc?FX.greenGlow:FX.magicGlow,x-11,y-sp.fy-11,22,22); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; if (rnd()<0.04) mfx.push({x:x+(rnd()-.5)*8,y:y-sp.fy,vx:0,vy:-12,life:0.9,col:orc?'#9aff6a':'#c9a7ff',r:0.8}); }
    if (b.type==='forge'){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.35+0.2*Math.sin(time*11+b.y); ctx.drawImage(FX.fireGlow,x-11,y-10,12,12); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; if (rnd()<0.05) spawn('smoke',x+5,y-17,{s:1.4*U}); }
    if (orc){ if (b.type==='hall') flag(x+11,y-8,9,col,b.x); if (b.type==='keep') flag(x,y-29,6,col,b.x); if (b.type==='tent') flag(x+5,y-2,9,col,b.y); }
    else {
    if (b.type==='tent') flag(x,y-11.5,4,col,b.y);
    if (b.type==='hall') flag(x,y-16.5,7,col,b.x);
    if (b.type==='keep') flag(x,y-26,8,col,b.x);
    if (b.type==='castle'){ flag(x-14,y-36,5,col,b.x); flag(x+14,y-36,5,col,b.y); flag(x,y-38.5,6,col,b.x+2); }
    }
    if (b.type==='barracks' && !orc){ ctx.fillStyle=col; ell(ctx,x,y-4.5,2.1,2.1); ctx.strokeStyle='rgba(0,0,0,.5)'; ctx.lineWidth=0.4; ctx.stroke(); flag(x+9,y-9,6,col,b.y); }
  }
  if (b===b.v.center && b.v.kingdom.fav) drawCrown(x,y-(b.type==='fire'?20:(BSPR[b.type]?BSPR[b.type].fy:14))-5+Math.sin(time*2.5+b.x)*0.8);
  if (b.hp<b.maxHp*0.98 && b.type!=='farm'){
    const w=12, hpw=Math.max(0,b.hp/b.maxHp)*w, top=y-(BSPR[b.type]?BSPR[b.type].fy:12)-3;
    ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(x-w/2-0.4,top-0.4,w+0.8,2.1); ctx.fillStyle=b.hp<b.maxHp*0.4?'#e0483a':'#7fd36a'; ctx.fillRect(x-w/2,top,hpw,1.3);
    if (b.hp<b.maxHp*0.5 && rnd()<0.08) spawn('smoke',x+(rnd()-.5)*8,top+4,{s:2.5*U});
  }
}
function drawSite(v){
  const p=v.plan, x=(p.i%W+0.5)*S, y=(((p.i/W)|0)+0.92)*S;
  if (p.up) return drawSiteBar(x,y-18,p.prog);
  if (p.type==='farm'){ ctx.globalAlpha=0.35+0.5*p.prog; ctx.drawImage(BSPR.farm.c,x-8,y-15,16,16); ctx.globalAlpha=1; return drawSiteBar(x,y-17,p.prog); }
  ctx.fillStyle=`rgba(120,90,55,${0.3+0.5*p.prog})`; ctx.fillRect(x-7,y-9*p.prog-1,14,9*p.prog+1);
  ctx.strokeStyle='#6b4a2a'; ctx.lineWidth=0.8; ctx.beginPath();
  ctx.moveTo(x-7,y); ctx.lineTo(x-7,y-12); ctx.moveTo(x+7,y); ctx.lineTo(x+7,y-12); ctx.moveTo(x-7,y-12); ctx.lineTo(x+7,y-12); ctx.moveTo(x-7,y-6); ctx.lineTo(x+7,y-6); ctx.moveTo(x-7,y-12); ctx.lineTo(x+7,y-6); ctx.stroke();
  drawSiteBar(x,y-16,p.prog);
}
function drawSiteBar(x,y,p){ ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(x-6.4,y-0.4,12.8,2.1); ctx.fillStyle='#f2c230'; ctx.fillRect(x-6,y,12*Math.min(1,p),1.3); }
function drawGear(c,sc){
  const f=c.facing, hx=c.x, hy=c.y;
  { const KG=kOf(c); roleGearOn(ctx,c.role,c.state,hx,hy,f,sc,c.race,KG?KG.color:null); }
  if (c.state==='preso' && c.jailed){
    ctx.strokeStyle='#5a3d22'; ctx.lineWidth=0.9; ctx.beginPath();
    for (let k=-2;k<=2;k++){ ctx.moveTo(hx+k*3.2,hy+1.5); ctx.lineTo(hx+k*3.2,hy-21); }
    ctx.moveTo(hx-7,hy-21); ctx.lineTo(hx+7,hy-21); ctx.moveTo(hx-7,hy+1.5); ctx.lineTo(hx+7,hy+1.5); ctx.stroke();
  } else if (c.state==='preso'){ ctx.strokeStyle='#9aa0a8'; ctx.lineWidth=0.6; ctx.beginPath(); ctx.arc(hx,hy-8.5*sc,1.2,0,7); ctx.stroke(); }
  if (c.role==='soldado' && c.race!=='orc'){
    const KG=kOf(c), col=KG?KG.color:'#888';
    ctx.strokeStyle='#5a3d22'; ctx.lineWidth=0.7*sc; ctx.beginPath(); ctx.moveTo(hx+f*3.2*sc,hy-3*sc); ctx.lineTo(hx+f*3.2*sc,hy-20*sc); ctx.stroke();
    ctx.fillStyle='#cfd4da'; poly(ctx,[hx+f*3.2*sc,hy-22.5*sc,hx+f*2.4*sc,hy-19.5*sc,hx+f*4*sc,hy-19.5*sc]);
    ctx.fillStyle='#9aa0a8'; ctx.beginPath(); ctx.arc(hx+f*0.1*sc,hy-13.8*sc,3*sc,Math.PI,0); ctx.fill();
    ctx.fillStyle=col; ell(ctx,hx-f*2.4*sc,hy-8.6*sc,2.5*sc,2.9*sc); ctx.strokeStyle='rgba(0,0,0,.55)'; ctx.lineWidth=0.4*sc; ctx.stroke();
  }
  if (c.prof && !c.role && c.age>=12) profGear(ctx,c.prof,c.state,hx,hy,f,sc,c.race);
  if (c.state==='pescando'){
    const tx=hx+f*12*sc, ty=hy-17*sc;
    ctx.strokeStyle='#6b4a2a'; ctx.lineWidth=0.6*sc; ctx.beginPath(); ctx.moveTo(hx+f*2*sc,hy-9*sc); ctx.lineTo(tx,ty); ctx.stroke();
    ctx.strokeStyle='rgba(240,240,240,.7)'; ctx.lineWidth=0.25; ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(tx+f*2*sc,hy+2+Math.sin(time*3+c.id)*0.6); ctx.stroke();
    ctx.fillStyle='#e0483a'; ell(ctx,tx+f*2*sc,hy+2+Math.sin(time*3+c.id)*0.6,0.7,0.7);
  }
  if (c.carry){
    if (c.carry==='wood'){ ctx.fillStyle='#7a5232'; ctx.save(); ctx.translate(hx,hy-21*sc); ctx.rotate(0.15); ctx.fillRect(-3.5*sc,-1*sc,7*sc,2*sc); ctx.fillStyle='#c79a63'; ctx.fillRect(2.8*sc,-1*sc,0.8*sc,2*sc); ctx.restore(); }
    else if (c.carry==='loot'){ ctx.fillStyle='#8b6b3e'; ell(ctx,hx-f*1.5*sc,hy-20*sc,2.8*sc,2.6*sc); ctx.fillStyle='#5e4424'; ctx.fillRect(hx-f*1.5*sc-1*sc,hy-23*sc,2*sc,0.9*sc); ctx.fillStyle='#f2c230'; ctx.font=`bold ${2.6*sc}px sans-serif`; ctx.textAlign='center'; ctx.fillText('$',hx-f*1.5*sc,hy-18.8*sc); ctx.textAlign='left'; }
    else if (c.carry==='food'){ ctx.fillStyle='#8a5a2e'; ell(ctx,hx,hy-20.5*sc,2.8*sc,1.6*sc); ctx.fillStyle='#d8344a'; ell(ctx,hx-1*sc,hy-21.6*sc,0.9*sc,0.9*sc); ell(ctx,hx+0.9*sc,hy-21.8*sc,0.9*sc,0.9*sc); }
    else { ctx.fillStyle='#8d877f'; ell(ctx,hx,hy-21*sc,2.6*sc,1.9*sc); ctx.fillStyle='rgba(255,255,255,.3)'; ell(ctx,hx-0.8*sc,hy-21.6*sc,1*sc,0.6*sc); }
  }
  if (c.state==='cortando madeira'||c.state==='minerando'||c.state==='construindo'||c.state==='cultivando'||c.state==='colhendo frutas'){
    const sw=Math.sin(time*10+c.id)*0.9;
    ctx.save(); ctx.translate(hx+f*2.8*sc,hy-10*sc); ctx.rotate(f*(sw-0.6));
    ctx.strokeStyle='#5a3d22'; ctx.lineWidth=0.6*sc; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-6*sc); ctx.stroke();
    ctx.fillStyle=c.state==='cultivando'?'#c8a040':'#aeb4bb'; ctx.fillRect(-1.2*sc,-7*sc,2.4*sc,1.6*sc); ctx.restore();
  }
}
function drawRoadsFarms(x0,y0,x1,y1){
  ctx.lineCap='round'; ctx.lineJoin='round';
  for (const v of villages){ if (!v.roads.length) continue;
    const tl=v.kingdom.tech||0;
    for (const [w,col] of tl>=2?[[5.5,'rgba(52,54,60,.9)'],[3.8,tl>=4?'rgba(70,80,100,.95)':'rgba(112,114,122,.95)']]:[[5.5,'rgba(110,84,52,.8)'],[3.6,'rgba(178,146,100,.9)']]){
      ctx.strokeStyle=col; ctx.lineWidth=w; ctx.beginPath();
      for (const r of v.roads){ ctx.moveTo(r[0],r[1]); ctx.lineTo(r[2],r[3]); ctx.lineTo(r[4],r[5]); }
      ctx.stroke();
    }
  }
  for (const b of buildings) if (b.type==='farm' && b.x>=x0-1&&b.x<=x1+1&&b.y>=y0-1&&b.y<=y1+1){
    ctx.drawImage(BSPR.farm.c,b.x*S,b.y*S,S,S);
  }
}
const eventsEl=document.getElementById('events');
let events=[];
let chron=[];
const HIST_RE=/Desafio concluído|se rendeu|lendária|encontrou as ruínas|é o novo rei|é a nova rainha|novo Chefe Supremo|virou HERÓI|espera um sucessor|fundou o|fundaram a nova|declarou guerra|fizeram as pazes|conquistou|destruiu|destruída|saquearam|chegou ao fim|entrou na Era|Começou a Era|dragão chamado|dragão .* chegou|dragão .* acordou|foi derrotado|meteoro|MITHRIL|encontrou mithril|apareceu no mundo|lendário desbloqueado|virou cidade|virou uma fortaleza|terremoto|desembarcaram numa nova ilha|se uniram contra o dragão|primeir[oa] mag|primeiro xamã/;
function addHistory(txt,color){ chron.push({y:year,txt,color:color||'#fff'}); if (chron.length>600) chron.splice(0,chron.length-600); if (!hpanelEl.classList.contains('hidden')) renderHistory(); }
function logEvent(txt,color){ if (HIST_RE.test(txt)) addHistory(txt,color); events.unshift({txt,color:color||'#fff',t:performance.now()}); while (events.length>(isTouchUI()?3:5)) events.pop(); renderEvents(); }
function isTouchUI(){ return document.body.classList.contains('touchui'); }
// no celular as notícias ficam menos tempo na tela (todas as importantes seguem no livro de história)
function evLife(){ return isTouchUI()?10000:16000; }
function renderEvents(){
  const now=performance.now();
  const life=evLife(); events=events.filter(e=>now-e.t<life);
  eventsEl.innerHTML=events.map(e=>`<div class="ev" style="border-left-color:${e.color};opacity:${Math.max(0.3,1-(now-e.t)/life)}">${e.txt}</div>`).join('');
}
setInterval(renderEvents,2000);

// ================== FERRAMENTAS ==================
const TOOLS = [
  {id:'deep',    tab:'terreno', name:'Água funda', paint:DEEP},
  {id:'shallow', tab:'terreno', name:'Água rasa',  paint:SHALLOW},
  {id:'sand',    tab:'terreno', name:'Areia',      paint:SAND},
  {id:'grass',   tab:'terreno', name:'Grama',      paint:GRASS},
  {id:'meadow',  tab:'terreno', name:'Semente de Relva', paint:MEADOW},
  {id:'savanna', tab:'terreno', name:'Semente de Savana', paint:SAVANNA},
  {id:'swamp',   tab:'terreno', name:'Semente de Pântano', paint:SWAMP},
  {id:'forest',  tab:'terreno', name:'Árvores',    paint:FOREST},
  {id:'mangrove',tab:'terreno', name:'Mangue',     paint:MANGROVE},
  {id:'mountain',tab:'terreno', name:'Montanha',   paint:MOUNTAIN},
  {id:'snow',    tab:'terreno', name:'Neve',       paint:SNOW},
  {id:'raise',   tab:'terreno', name:'Elevar',     ico:'⛰️', held:true},
  {id:'lower',   tab:'terreno', name:'Rebaixar',   ico:'🕳️', held:true},
  {id:'rain',    tab:'clima',   name:'Chuva',      ico:'🌧️', held:true},
  {id:'fire',    tab:'clima',   name:'Fogo',       ico:'🔥', held:true},
  {id:'meteor',  tab:'clima',   name:'Meteoro',    ico:'☄️'},
  {id:'storm',   tab:'clima',   name:'Tempestade', ico:'⛈️', held:true},
  {id:'lightning',tab:'clima',  name:'Raio',       ico:'⚡'},
  {id:'quake',   tab:'clima',   name:'Terremoto',  ico:'🌋'},
  {id:'lava',    tab:'clima',   name:'Lava',       paint:LAVA},
  {id:'meteorshower',tab:'clima',name:'Chuva de Meteoros', ico:'🌠', prem:1},
  {id:'chainbolt',tab:'clima',  name:'Raios em Cadeia', ico:'🌩️', prem:1},
  {id:'megaquake',tab:'clima',  name:'Grande Terremoto', ico:'💥', prem:1},
  {id:'tornado', tab:'clima',   name:'Tornado', ico:'🌪️', prem:1},
  {id:'volcano', tab:'clima',   name:'Vulcão', prem:1},
  {id:'plague',  tab:'clima',   name:'Praga de Gafanhotos', ico:'🦗', prem:1},
  {id:'tsunami', tab:'clima',   name:'Tsunami', ico:'🌊', prem:1},
  {id:'blizzard',tab:'clima',   name:'Nevasca Glacial', ico:'❄️', prem:1},
  {id:'ufo',     tab:'clima',   name:'Invasão de OVNIs', ico:'🛸', prem:1},
  {id:'blackhole',tab:'clima',  name:'Buraco Negro', prem:1},
  {id:'inspect', tab:'animais', name:'Inspecionar',ico:'🔍'},
  {id:'sheep',   tab:'animais', name:'Ovelha',     spawn:'sheep',   held:true},
  {id:'cow',     tab:'animais', name:'Vaca',       spawn:'cow',     held:true},
  {id:'chicken', tab:'animais', name:'Galinha',    spawn:'chicken', held:true},
  {id:'rabbit',  tab:'animais', name:'Coelho',     spawn:'rabbit',  held:true},
  {id:'cat',     tab:'animais', name:'Gato',       spawn:'cat',     held:true},
  {id:'cricket', tab:'animais', name:'Grilo',      spawn:'cricket', held:true},
  {id:'spider',  tab:'animais', name:'Aranha',     spawn:'spider',  held:true},
  {id:'dog',     tab:'animais', name:'Cão',        spawn:'dog',     held:true},
  {id:'wolf',    tab:'animais', name:'Lobo',       spawn:'wolf',    held:true},
  {id:'fox',     tab:'animais', name:'Raposa',     spawn:'fox',     held:true},
  {id:'bear',    tab:'animais', name:'Urso',       spawn:'bear',    held:true},
  {id:'monkey',  tab:'animais', name:'Macaco',     spawn:'monkey',  held:true},
  {id:'snake',   tab:'animais', name:'Cobra',      spawn:'snake',   held:true},
  {id:'frog',    tab:'animais', name:'Sapo',       spawn:'frog',    held:true},
  {id:'treefrog',tab:'animais', name:'Perereca',   spawn:'treefrog',held:true},
  {id:'fish',    tab:'animais', name:'Peixes',     spawn:'fish',    held:true},
  {id:'piranha', tab:'animais', name:'Piranhas',   spawn:'piranha', held:true},
  {id:'seal',    tab:'animais', name:'Foca',       spawn:'seal',    held:true},
  {id:'crab',    tab:'animais', name:'Caranguejo', spawn:'crab',    held:true},
  {id:'guaiamu', tab:'animais', name:'Guaiamu',    spawn:'guaiamu', held:true},
  {id:'grizzly', tab:'animais', name:'Urso Pardo', spawn:'grizzly', held:true, prem:1},
  {id:'deer',    tab:'animais', name:'Cervo',      spawn:'deer',    held:true, prem:1},
  {id:'boar',    tab:'animais', name:'Javali',     spawn:'boar',    held:true, prem:1},
  {id:'croc',    tab:'animais', name:'Crocodilo',  spawn:'croc',    held:true, prem:1},
  {id:'eagle',   tab:'animais', name:'Águia',      spawn:'eagle',   held:true, prem:1},
  {id:'ore1', tab:'recursos', name:'Pedras', ore:1, held:true},
  {id:'ore2', tab:'recursos', name:'Ferro', ore:2, held:true},
  {id:'ore3', tab:'recursos', name:'Prata', ore:3, held:true},
  {id:'ore4', tab:'recursos', name:'Ouro', ore:4, held:true},
  {id:'ore5', tab:'recursos', name:'Mithril', ore:5, held:true},
  {id:'inspect', tab:'pessoas', name:'Inspecionar',ico:'🔍'},
  {id:'human',   tab:'pessoas', name:'Humano',     spawn:'human',   held:true},
  {id:'bandit',  tab:'pessoas', name:'Bandido',    spawn:'human', role:'bandido',  held:true},
  {id:'police',  tab:'pessoas', name:'Policial',   spawn:'human', role:'policial', held:true},
  {id:'orc',     tab:'pessoas', name:'Orc',        spawn:'human', race:'orc', held:true},
  {id:'mage',    tab:'pessoas', name:'Mago',       spawn:'human', prof:'mago', held:true},
  {id:'inspect', tab:'lendarios',name:'Inspecionar',ico:'🔍'},
  {id:'dragon',  tab:'lendarios',name:'Dragão'},
  {id:'bearking',tab:'lendarios',name:'Urso-Rei',  spawn:'bearking', legend:'bearking'},
  {id:'serpent', tab:'lendarios',name:'Serpente Gigante', spawn:'serpent', legend:'serpent'},
  {id:'dragon2', tab:'lendarios',name:'Dragão Ancestral', prem:1},
  {id:'phoenix', tab:'lendarios',name:'Fênix', spawn:'phoenix', prem:1},
];
let tool=TOOLS[3], tab='terreno';
const SIZES=[1,3,5,9,15]; let brushSize=3;
const brushR = () => (brushSize-1)/2;
let spawnTimer=0;

function forBrush(cx,cy,r,fn){
  const R=Math.ceil(r), rr=(r+0.5)*(r+0.5);
  for (let dy=-R;dy<=R;dy++) for (let dx=-R;dx<=R;dx++){
    const d2=dx*dx+dy*dy; if (d2>rr) continue;
    const x=cx+dx, y=cy+dy; if(x<0||y<0||x>=W||y>=H) continue;
    fn(x,y,y*W+x,Math.sqrt(d2));
  }
}
function paintCell(i,t){
  const x=i%W, y=(i/W)|0;
  if (t===MEADOW||t===SAVANNA||t===SWAMP){
    const c=type[i]; if (c<=1||c===LAVA||c===MOUNTAIN||c===SNOW) return;
    type[i]=t; if (height[i]<0.44) height[i]=t===SWAMP?0.45:0.46; if (height[i]>0.73) height[i]=0.7;
    if (t===SWAMP) wet[i]=1;
    fire[i]=0; markDirty(x,y); if (rnd()<0.05) spawn(t===SWAMP?'steam':'dust',(x+.5)*S,(y+.5)*S); return;
  }
  if (t===FOREST){
    const c=type[i];
    if (c===GRASS||c===SAND||c===BURNT||c===ROCK){ type[i]=FOREST; if(height[i]<0.44) height[i]=0.46; }
    else return;
  } else if (t===LAVA){
    if (type[i]<=1) height[i]=0.46;
    type[i]=LAVA; wet[i]=0;
  } else {
    type[i]=t; height[i]=TYPICAL_H[t]+(hash(x,y,21)-.5)*0.03;
  }
  fire[i]=0; markDirty(x,y);
}
function paintAt(cx,cy){ if (tool.paint===undefined) return; forBrush(cx,cy,brushR(),(x,y,i)=>paintCell(i,tool.paint)); }
function paintLine(a,b){
  const steps=Math.max(Math.abs(b.x-a.x),Math.abs(b.y-a.y),1);
  for (let s=1;s<=steps;s++) paintAt(Math.round(a.x+(b.x-a.x)*s/steps), Math.round(a.y+(b.y-a.y)*s/steps));
}
function applyHeld(dt){
  const c=mouse.cell; if(!c) return;
  if (tool.prem && !MM.has(tool.id)){ mouse.down=false; return; }
  if (tool.id==='rain'||tool.id==='storm') SND.play('rain');
  if (['fire','lava','lightning','storm','quake','meteor'].includes(tool.id)) chalPower();
  const r=brushR();
  if (tool.id==='raise'||tool.id==='lower'){
    const sgn=tool.id==='raise'?1:-1;
    forBrush(c.x,c.y,r+1,(x,y,i,d)=>{
      const f=1-d/(r+2);
      height[i]=clamp(height[i]+sgn*dt*0.28*f,0,1);
      const nt=classify(height[i],type[i]);
      if (nt!==type[i]){ type[i]=nt; fire[i]=0; }
      markDirty(x,y);
    });
  } else if (tool.id==='rain'){
    const R=r+2;
    forBrush(c.x,c.y,R,(x,y,i)=>{
      wet[i]=Math.min(1,wet[i]+dt*2.5);
      if (type[i]===LAVA && rnd()<dt*1.5) coolLava(i);
    });
    const area=(R*2+1)*S;
    for (let k=0;k<Math.ceil(dt*60*(R+1));k++) spawn('rain',c.x*S+S/2+(rnd()-.5)*area,c.y*S+S/2+(rnd()-.5)*area);
    if (rnd()<dt*14) spawn('cloud',c.x*S+S/2+(rnd()-.5)*area*0.9,c.y*S+S/2+(rnd()-.5)*area*0.7);
  } else if (tool.ore){ oreHeld(c,r,dt,tool.ore);
  } else if (tool.id==='storm'){ stormHeld(c,r,dt);
  } else if (tool.spawn){
    spawnTimer-=dt; if (spawnTimer<=0){ spawnTimer=0.18; if (spawnCreatureAt(tool.spawn,c.x,c.y,tool.role,tool.race,tool.prof)!==false) SND.play('pop'); }
  } else if (tool.id==='fire'){
    forBrush(c.x,c.y,r,(x,y,i)=>{ if (rnd()<dt*10){ if(!ignite(i)) spawn('spark',x*S+rnd()*S,y*S+rnd()*S); } });
  }
}

// ================== CÂMERA E ENTRADA ==================
const cv=document.getElementById('c'), ctx=cv.getContext('2d');
let dpr=1, vw=0, vh=0, zoom=1, camX=0, camY=0, minZoom=0.3;
function resize(){
  // nitidez equilibrada: no máximo 2x (celulares com tela 3x ficam leves sem perder qualidade)
  dpr=Math.min(2,window.devicePixelRatio||1); vw=innerWidth; vh=innerHeight;
  cv.width=Math.round(vw*dpr); cv.height=Math.round(vh*dpr);
  minZoom=Math.min(vw/PW,vh/PH)*0.92;
}
function fit(){
  zoom=Math.min(vw/PW,(vh-60)/PH)*1.05;
  camX=(PW-vw/zoom)/2; camY=(PH-vh/zoom)/2+20/zoom;
}
function clampCam(){
  const ww=vw/zoom, wh=vh/zoom;
  camX=clamp(camX,-ww*0.5,PW-ww*0.5); camY=clamp(camY,-wh*0.5,PH-wh*0.5);
}
const mouse={x:0,y:0,down:false,cell:null,last:null,inside:false};
let pan=null;
function cellAt(sx,sy){ return {x:Math.floor((sx/zoom+camX)/S), y:Math.floor((sy/zoom+camY)/S)}; }

cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{
  try{ cv.setPointerCapture(e.pointerId); }catch(er){}
  mouse.x=e.clientX; mouse.y=e.clientY; mouse.cell=cellAt(e.clientX,e.clientY); mouse.inside=true;
  if (e.button===1||e.button===2){ e.preventDefault(); pan={x:e.clientX,y:e.clientY,cx:camX,cy:camY}; cv.style.cursor='grabbing'; return; }
  if (e.button!==0) return;
  const hit=pickDragon(e.clientX/zoom+camX,e.clientY/zoom+camY)||pickCreature(e.clientX/zoom+camX,e.clientY/zoom+camY);
  if (tool.id==='inspect' || (hit && !['meteor','fire','rain','lava','raise','lower','dragon','storm','lightning','quake','dragon2','meteorshower','chainbolt','megaquake','tornado','volcano','plague','tsunami','blizzard','ufo','blackhole'].includes(tool.id) && !tool.ore && !tool.spawn)){ if (hit) select(hit); else { const b=pickBuilding(e.clientX/zoom+camX,e.clientY/zoom+camY); if (b) selectVillage(b.v); else { select(null); selectVillage(null); const ri=mouse.cell&&ruinInfo(mouse.cell.y*W+mouse.cell.x); if (ri) flashHint(ri); } } return; }
  mouse.down=true; mouse.last=mouse.cell;
  if (tool.prem && !MM.has(tool.id)){ mouse.down=false; offerTool(tool); return; }
  if (['fire','lava','lightning','storm','quake','meteor','meteorshower','chainbolt','megaquake','tornado','volcano','plague','tsunami','blizzard','ufo','blackhole'].includes(tool.id)) chalPower();
  if (['meadow','savanna','swamp'].includes(tool.id)) chalFlag('seed_'+tool.id);
  if (tool.legend && !unlocked.has(tool.legend)){ flashHint(LEGENDS.find(L=>L.id===tool.legend).needTxt); mouse.down=false; }
  else if (tool.spawn){ if (spawnCreatureAt(tool.spawn,mouse.cell.x,mouse.cell.y,tool.role,tool.race,tool.prof)!==false) SND.play('pop'); spawnTimer=0.3; }
  else if (tool.id==='dragon') summonDragon(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),false);
  else if (tool.id==='dragon2') summonDragon(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),false,true);
  else if (tool.id==='meteorshower') meteorShower(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR());
  else if (tool.id==='chainbolt') chainLightning(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1));
  else if (tool.id==='tornado') spawnTornado(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1));
  else if (tool.id==='volcano') volcanoAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR());
  else if (tool.id==='tsunami') tsunamiAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR());
  else if (tool.id==='blizzard') blizzardAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR());
  else if (tool.id==='ufo') ufoInvasion(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1));
  else if (tool.id==='blackhole') blackHoleAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR());
  else if (tool.id==='plague') plagueAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1));
  else if (tool.id==='megaquake') megaQuake(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR());
  else if (tool.ore){ spawnTimer=0; oreHeld(mouse.cell,brushR(),0,tool.ore); }
  else if (tool.id==='lightning') lightningAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1));
  else if (tool.id==='quake') quakeAt(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),brushR()+3);
  else if (tool.id==='meteor') launchMeteor(clamp(mouse.cell.x,0,W-1),clamp(mouse.cell.y,0,H-1),2.5+brushR()*0.8);
  else paintAt(mouse.cell.x,mouse.cell.y);
});
cv.addEventListener('pointermove',e=>{
  mouse.x=e.clientX; mouse.y=e.clientY; mouse.inside=true;
  mouse.cell=cellAt(e.clientX,e.clientY);
  if (pan){ follow=false; camX=pan.cx-(e.clientX-pan.x)/zoom; camY=pan.cy-(e.clientY-pan.y)/zoom; clampCam(); return; }
  if (mouse.down && tool.paint!==undefined && mouse.last) paintLine(mouse.last,mouse.cell);
  mouse.last=mouse.cell;
});
const endPointer=()=>{ mouse.down=false; pan=null; cv.style.cursor='crosshair'; };
cv.addEventListener('pointerup',endPointer);
cv.addEventListener('pointercancel',endPointer);
cv.addEventListener('pointerleave',()=>{ mouse.inside=false; });
cv.addEventListener('wheel',e=>{
  e.preventDefault();
  const wx=e.clientX/zoom+camX, wy=e.clientY/zoom+camY;
  zoom=clamp(zoom*Math.pow(1.0018,-e.deltaY),minZoom,4);
  camX=wx-e.clientX/zoom; camY=wy-e.clientY/zoom; clampCam();
},{passive:false});

// ================== TOQUE (CELULAR) ==================
// 1 dedo = usa a ferramenta (pintar, soltar, inspecionar) · 2 dedos = mover e dar zoom (pinça)
const touches=new Map(); let gesture=null, pendingTouch=null, pendingTimer=0;
function updateTouchUI(){ const on=matchMedia('(pointer:coarse)').matches || innerWidth<820; document.body.classList.toggle('touchui',on); if (!on) document.body.classList.remove('toolsOpen','topOpen'); }
updateTouchUI(); addEventListener('resize',updateTouchUI);
document.getElementById('topMore').onclick=()=>{ document.body.classList.toggle('topOpen'); };
// ferramentas fechadas no celular ou "Inspecionar": um dedo move o mapa
function toolsOpen(){ return !document.body.classList.contains('touchui') || document.body.classList.contains('toolsOpen'); }
function moveMode(){ return !toolsOpen() || tool.id==='inspect'; }
function replayDown(ev){
  pendingTouch=null; clearTimeout(pendingTimer);
  cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:ev.clientX,clientY:ev.clientY,button:0,buttons:1,pointerId:ev.pointerId,pointerType:'mouse',bubbles:true}));
  cv.__replayed=true;
}
function startGesture(){
  const [a,b]=[...touches.values()];
  const mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
  gesture={d:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)), z:zoom, wx:mx/zoom+camX, wy:my/zoom+camY};
  mouse.down=false; pan=null; follow=false;
}
cv.addEventListener('pointerdown',e=>{
  if (e.pointerType!=='touch') return;
  e.stopImmediatePropagation(); e.preventDefault();
  try{ cv.setPointerCapture(e.pointerId); }catch(er){}
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});
  if (touches.size===1){
    cv.__replayed=false;
    pendingTouch=e; clearTimeout(pendingTimer);
    if (!moveMode()) pendingTimer=setTimeout(()=>{ if (pendingTouch && touches.size===1) replayDown(pendingTouch); },110);
  } else if (touches.size===2){
    pendingTouch=null; clearTimeout(pendingTimer);
    startGesture();
  }
},{capture:true});
cv.addEventListener('pointermove',e=>{
  if (e.pointerType!=='touch') return;
  const t=touches.get(e.pointerId); if (t){ t.x=e.clientX; t.y=e.clientY; }
  if (gesture && touches.size>=2){
    e.stopImmediatePropagation();
    const [a,b]=[...touches.values()];
    const mx=(a.x+b.x)/2, my=(a.y+b.y)/2, d=Math.max(20,Math.hypot(a.x-b.x,a.y-b.y));
    zoom=clamp(gesture.z*d/gesture.d,minZoom,4);
    camX=gesture.wx-mx/zoom; camY=gesture.wy-my/zoom; clampCam();
    return;
  }
  if (t && touches.size===1 && !gesture && moveMode() && !cv.__replayed){
    if (!t.pan && Math.hypot(t.x-t.x0,t.y-t.y0)>8){ t.pan={cx:camX,cy:camY}; pendingTouch=null; clearTimeout(pendingTimer); follow=false; }
    if (t.pan){ camX=t.pan.cx-(t.x-t.x0)/zoom; camY=t.pan.cy-(t.y-t.y0)/zoom; clampCam(); }
    e.stopImmediatePropagation(); return;
  }
  if (pendingTouch){
    // o dedo começou a arrastar antes do tempo: começa a pintar já
    if (t && Math.hypot(t.x-t.x0,t.y-t.y0)>8) replayDown(pendingTouch); else { e.stopImmediatePropagation(); return; }
  }
  if (!cv.__replayed){ e.stopImmediatePropagation(); return; }
  e.stopImmediatePropagation();
  cv.dispatchEvent(new PointerEvent('pointermove',{clientX:e.clientX,clientY:e.clientY,button:0,buttons:1,pointerId:e.pointerId,pointerType:'mouse',bubbles:true}));
},{capture:true});
const touchEnd=e=>{
  if (e.pointerType!=='touch') return;
  e.stopImmediatePropagation();
  touches.delete(e.pointerId);
  if (pendingTouch && pendingTouch.pointerId===e.pointerId && !gesture){ if (!moveMode() || tool.id==='inspect') replayDown(pendingTouch); else { tapSelect(pendingTouch); pendingTouch=null; clearTimeout(pendingTimer); } }
  if (touches.size<2 && gesture){ gesture=null; }
  if (touches.size===0){ cv.__replayed=false; mouse.down=false; pan=null; mouse.inside=false; }
  else if (touches.size===1 && !gesture){ /* sobrou um dedo depois da pinça: não pinta */ cv.__replayed=false; }
};
cv.addEventListener('pointerup',touchEnd,{capture:true});
cv.addEventListener('pointercancel',touchEnd,{capture:true});

const keys={};
addEventListener('keydown',e=>{
  keys[e.key.toLowerCase()]=true;
  if (menuOpen) return;
  if (e.code==='Space'){ e.preventDefault(); setSpeed(speed===0?lastSpeed:0); }
  if (e.key==='['){ const k=SIZES.indexOf(brushSize); setBrush(SIZES[Math.max(0,k-1)]); }
  if (e.key===']'){ const k=SIZES.indexOf(brushSize); setBrush(SIZES[Math.min(SIZES.length-1,k+1)]); }
});
addEventListener('keyup',e=>{ keys[e.key.toLowerCase()]=false; });
addEventListener('resize',()=>{ resize(); clampCam(); });

// ================== INTERFACE ==================
const yearEl=document.getElementById('year'), infoEl=document.getElementById('info');
let lastSpeed=1;
function setSpeed(s){
  if (s>0){ lastSpeed=s; if (pausedByHide){ pausedByHide=false; document.getElementById('resumeBtn').classList.add('hidden'); } } speed=s;
  document.querySelectorAll('#speed button').forEach(b=>b.classList.toggle('on',+b.dataset.s===s));
}
document.querySelectorAll('#speed button').forEach(b=>b.onclick=()=>setSpeed(+b.dataset.s));
// ===== dicas de primeiros passos (só na primeira vez) =====
function tutSteps(){ const T=document.body.classList.contains('touchui');
  return [
    '🖌️ Você é o criador. Abra a aba ⛰️ <b>Terreno</b> e '+(T?'arraste o dedo':'clique e arraste')+' para pintar terra, floresta ou mar.',
    '🧑 Na aba <b>Pessoas</b>, solte umas 10 pessoas num lugar verde. Elas fundam uma vila, que vira reino com o tempo.',
    '👆 '+(T?'Feche as ferramentas (toque de novo na aba) e <b>toque</b>':'Use 🔍 Inspecionar e <b>clique</b>')+' num bicho ou numa pessoa para ver quem é. Use 🎵 para ligar a música e 🔊 para os efeitos.',
    '📖 O <b>livro</b> lá em cima guarda a história do mundo. Lá dentro ficam os <b>🏆 Desafios</b>, se você quiser metas. Bom jogo!'
  ]; }
let tutI=0;
function showTut(force){
  try{ if (!force && (localStorage.getItem('genese_tut')==='1' || /teste/.test(location.search))) return; }catch(e){ if (!force) return; }
  tutI=0; renderTut(); document.getElementById('tut').classList.remove('hidden');
}
function renderTut(){ const L=tutSteps(); document.getElementById('tStep').textContent='DICA '+(tutI+1)+' DE '+L.length; document.getElementById('tTxt').innerHTML=L[tutI]; document.getElementById('tNext').textContent=tutI<L.length-1?'Próxima ▶':'Começar ✔'; }
function endTut(){ document.getElementById('tut').classList.add('hidden'); try{ localStorage.setItem('genese_tut','1'); }catch(e){} }
document.getElementById('tNext').onclick=()=>{ if (tutI<tutSteps().length-1){ tutI++; renderTut(); } else endTut(); };
document.getElementById('tSkip').onclick=endTut;
function startWorld(kind,sd,plain){
  LD.show(); building=true;
  setTimeout(async()=>{ parts=[]; meteors=[]; cataQ=[]; rebirthQ=[]; tornados=[]; volcanos=[]; bombs=[]; swarms=[]; waves=[]; blizzards=[]; frozen=[]; ufos=[]; ufoShots=[]; holes=[]; chains=[]; arcs=[]; creatures=[]; corpses=[]; dragons=[]; lastDragonYear=-99; bolts=[]; mfx=[]; caravans=[]; boats=[]; ore.fill(0); oreAmt.fill(0); oreCells.clear(); oreGone=[]; shots=[]; ruins=[]; ruinSites=[]; ruinAt=new Map(); weapons=[]; chal={done:{},st:{},f:{}}; chron=[{y:1,txt:'🌍 O mundo foi criado',color:'#9fe0a0'}]; lastMetYear=-1; lastRareYear=0; era='normal'; eraLeft=(28+rnd()*22)|0; eraMix={seca:0,sombria:0}; updateEraBtn(); unlocked.clear(); buildTools(); for (const k in pop) pop[k]=0; select(null); resetCiv(); cenario=null; cenWarSet=false; await generateAsync(kind,sd,plain,LD.set); if (CEN[kind]) cenPopulate(kind); yearEl.textContent='Ano 1';
    closeMenu(); fit(); clampCam(); gameStarted=true; setSpeed(1); building=false; LD.hide(false,()=>showTut(false)); },30);
}
// ================== MENU INICIAL ==================
const menuEl=document.getElementById('menu');
let menuOpen=false, gameStarted=false, menuSpeed=1, menuCam=null;
let wChoice={kind:'continente', tam:MAP_TAM, plain:false, seed:(rnd()*1e9)|0};
function mShow(id){ for (const e of menuEl.querySelectorAll('.mscreen')) e.classList.toggle('hidden',e.id!==id); }
function openMenu(screen){
  if (!menuOpen){ menuOpen=true; menuSpeed=speed; menuCam={x:camX,y:camY,z:zoom}; setSpeed(0); select(null); selectVillage(null); }
  document.body.classList.add('inmenu'); menuEl.classList.remove('hidden');
  document.getElementById('mContinue').style.display=gameStarted?'':'none';
  mShow(screen||'mMain');
  if (screen==='mWorld') buildWorldScreen();
}
function closeMenu(){ menuOpen=false; document.body.classList.remove('inmenu'); menuEl.classList.add('hidden'); }
// ================== SALVAR E CARREGAR ==================
const SAVE_KEY='genese_save';
function b64(arr){ const u=new Uint8Array(arr.buffer,arr.byteOffset,arr.byteLength); let r=''; for (let i=0;i<u.length;i+=8192) r+=String.fromCharCode.apply(null,u.subarray(i,i+8192)); return btoa(r); }
function unb64(str,Ctor){ const bin=atob(str), u=new Uint8Array(bin.length); for (let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return new Ctor(u.buffer); }
function serializeWorld(){
  const cI=new Map(creatures.map((c,i)=>[c,i])), bI=new Map(buildings.map((b,i)=>[b,i])), kS=new Set(kingdoms), vS=new Set(villages), dI=new Map(dragons.map((d,i)=>[d,i]));
  const ghost=o=>('alive' in o && 'kind' in o && 'x' in o) || ('buildings' in o && 'cx' in o) || ('wars' in o && 'rel' in o) || ('maxHp' in o && 'i' in o && 'v' in o);
  const enc=(val,depth)=>{
    if (typeof val==='function') return undefined;
    if (val===null||typeof val!=='object') return (typeof val==='number'&&!isFinite(val))?0:val;
    if (val instanceof Set) return {__set:[...val].map(x=>enc(x,depth+1))};
    if (vS.has(val)) return {__v:val.id};
    if (kS.has(val)) return {__k:val.id};
    if (cI.has(val)) return {__c:cI.get(val)};
    if (bI.has(val)) return {__b:bI.get(val)};
    if (dI.has(val)) return {__d:dI.get(val)};
    if (depth>5) return null;
    if (!Array.isArray(val) && depth>1 && ghost(val)) return null;   // criatura/vila/reino que já sumiu: não vira cópia fantasma
    if (Array.isArray(val)) return val.map(x=>{ const e=enc(x,depth+1); return e===undefined?null:e; });
    if (Object.getPrototypeOf(val)!==Object.prototype) return null;   // barcos, desenhos etc. não são salvos
    const o={}; for (const k in val){ const e=enc(val[k],depth+1); if (e!==undefined) o[k]=e; } return o;
  };
  const flat=obj=>{ const o={}; for (const k in obj){ const e=enc(obj[k],1); if (e!==undefined) o[k]=e; } return o; };
  return {frz:frozen.map(f=>[f.i,f.o,Math.round(f.left)]), app:'genese', v:SAVE_VER, tam:MAP_TAM, seed, year, ticks, era, eraLeft, eraMix, laws:{...LAWS},
    type:b64(type), height:b64(height), wet:b64(wet), ore:b64(ore), oreAmt:b64(oreAmt), oreGone,
    kingdoms:kingdoms.map(flat), villages:villages.map(flat), buildings:buildings.map(flat), creatures:creatures.map(flat), dragons:dragons.map(flat),
    nextId, nextKid, nextVid, nextDragon, lastDragonYear, chron, ruins, ruinSites, nextSite, weapons, nextW, chal, cen:cenario, cenW:cenWarSet, unlocked:[...unlocked], cam:{x:camX,y:camY,z:zoom}, saved:Date.now()};
}
// guarda os jogos no IndexedDB do aparelho (sem o limite de 5 MB); se não houver, usa o localStorage
const DB={ db:null,
  open(){ if (this.db) return Promise.resolve(this.db); return new Promise((res,rej)=>{ try{ const r=indexedDB.open('genese',1); r.onupgradeneeded=()=>r.result.createObjectStore('saves'); r.onsuccess=()=>{ this.db=r.result; res(this.db); }; r.onerror=()=>rej(r.error); }catch(e){ rej(e); } }); },
  async op(mode,fn){ const db=await this.open(); return new Promise((res,rej)=>{ const tx=db.transaction('saves',mode), st=tx.objectStore('saves'); let out; const rq=fn(st); if (rq) rq.onsuccess=()=>{ out=rq.result; }; tx.oncomplete=()=>res(out); tx.onerror=()=>rej(tx.error); tx.onabort=()=>rej(tx.error); }); },
  async put(k,v){ try{ return await this.op('readwrite',st=>st.put(v,k)); }catch(e){ localStorage.setItem('genese_'+k,JSON.stringify(v)); } },
  async get(k){ try{ return await this.op('readonly',st=>st.get(k)); }catch(e){ const t=localStorage.getItem('genese_'+k); return t?JSON.parse(t):undefined; } },
  async del(k){ try{ return await this.op('readwrite',st=>st.delete(k)); }catch(e){ localStorage.removeItem('genese_'+k); } },
};
const SLOTS=['auto','auto_prev','slot1','slot2','slot3'], SLOT_NAME={auto:'🔄 Salvamento automático',auto_prev:'🔄 Automático anterior',slot1:'Espaço 1',slot2:'Espaço 2',slot3:'Espaço 3'};
function saveMeta(){ const K=kingdoms.filter(k=>k.alive).sort((a,b)=>villages.filter(v=>v.kingdom===b).length-villages.filter(v=>v.kingdom===a).length)[0];
  return {year, vil:villages.length, cr:creatures.length, hum:pop.human||0, tam:MAP_TAM, at:Date.now(), king:K?K.name:''}; }
async function saveTo(slot,quiet){
  if (!gameStarted) return false;
  try{ const data=serializeWorld(); await DB.put(slot,data); await DB.put('meta:'+slot,saveMeta());
    if (!quiet) logEvent('💾 Jogo salvo no '+SLOT_NAME[slot]+' (ano '+year+')','#9fe0a0'); return true; }
  catch(e){ if (!quiet) logEvent('⚠️ Não deu para salvar neste aparelho. Use ⬇️ Baixar uma cópia em arquivo.','#ff8a6a'); return false; }
}
function metaTxt(m){ if (!m) return 'Vazio'; const d=new Date(m.at), TM={p:'Pequeno',m:'Médio',g:'Grande'};
  return 'Ano '+m.year+' · '+m.vil+(m.vil===1?' vila':' vilas')+' · '+m.hum+' pessoas · mapa '+(TM[m.tam]||m.tam)+(m.king?' · '+m.king:'')+' · salvo em '+d.toLocaleDateString('pt-BR')+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}); }
async function renderSaveSlots(){
  const box=document.getElementById('sBody'); box.innerHTML='';
  for (const k of ['slot1','slot2','slot3']){ const m=await DB.get('meta:'+k), row=document.createElement('div'); row.className='slot';
    row.innerHTML='<div class="si"><b>'+SLOT_NAME[k]+'</b><span>'+metaTxt(m)+'</span></div>'; const b=document.createElement('button'); b.textContent=m?'Salvar por cima':'Salvar aqui';
    b.onclick=async()=>{ if (m && !confirm('Salvar por cima do '+SLOT_NAME[k]+'? O jogo que está lá (ano '+m.year+') será substituído.')) return; b.disabled=true; await saveTo(k); renderSaveSlots(); };
    row.appendChild(b); box.appendChild(row); }
}
async function renderLoadSlots(){
  const box=document.getElementById('slotList'); box.innerHTML=''; let any=false;
  for (const k of SLOTS){ const m=await DB.get('meta:'+k); if (!m) continue; any=true; const row=document.createElement('div'); row.className='slot';
    row.innerHTML='<div class="si"><b>'+SLOT_NAME[k]+'</b><span>'+metaTxt(m)+'</span></div>';
    const b=document.createElement('button'); b.textContent='▶ Abrir'; b.className='mprimary'; b.onclick=()=>loadSlot(k); row.appendChild(b);
    const del=document.createElement('button'); del.textContent='🗑'; del.title='Apagar este jogo salvo'; del.onclick=async()=>{ if (!confirm('Apagar o '+SLOT_NAME[k]+' (ano '+m.year+')? Isso não pode ser desfeito.')) return; await DB.del(k); await DB.del('meta:'+k); renderLoadSlots(); }; row.appendChild(del);
    box.appendChild(row); }
  if (!any) box.innerHTML='<div class="muted" style="text-align:center;padding:12px">Nenhum jogo salvo ainda. Durante o jogo, use 💾 Salvar (o jogo também se salva sozinho).</div>';
}
async function loadSlot(k){ LD.show(); LD.set(0.15); try{ const d=await DB.get(k); if (!d){ LD.hide(true); return; } LD.set(0.35); setTimeout(()=>{ try{ loadWorld(d); }catch(e){ LD.hide(true); alert('Este jogo salvo está com problema e não pôde ser aberto.'); } },120); }catch(e){ LD.hide(true); } }
function downloadSave(){
  if (!gameStarted) return;
  const blob=new Blob([JSON.stringify(serializeWorld())],{type:'application/json'}), a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download='genese-ano-'+year+'.json'; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1000);
  logEvent('⬇️ Cópia do jogo baixada (ano '+year+')','#9fe0a0');
}
// jogos salvos na versão antiga (localStorage) passam para o Espaço 1
(async()=>{ try{ const t=localStorage.getItem('genese_save'); if (!t) return; if (!(await DB.get('slot1'))){ const d=JSON.parse(t); await DB.put('slot1',d); await DB.put('meta:slot1',{year:d.year,vil:d.villages.length,cr:d.creatures.length,hum:d.creatures.filter(c=>c.kind==='human').length,tam:d.tam,at:d.saved||Date.now(),king:''}); } localStorage.removeItem('genese_save'); }catch(e){} })();
const SAVE_VER=2;
function migrateSave(d){   // deixa saves antigos no formato atual
  d.v=d.v||1;
  if (d.v<2){ d.weapons=d.weapons||[]; d.ruins=d.ruins||[]; d.ruinSites=d.ruinSites||[]; d.chal=d.chal||{done:{},st:{},f:{}}; d.chron=d.chron||[]; d.dragons=d.dragons||[]; }
  d.v=SAVE_VER; return d;
}
function checkSave(d){   // confere tudo ANTES de mexer no mundo atual
  const arr=k=>Array.isArray(d[k]);
  if (!arr('kingdoms')||!arr('villages')||!arr('buildings')||!arr('creatures')) return 'faltam partes do mundo';
  if (typeof d.year!=='number'||typeof d.ticks!=='number') return 'ano inválido';
  const n=W*H;
  try{ if (unb64(d.type,Uint8Array).length!==n || unb64(d.height,Float32Array).length!==n || unb64(d.ore,Uint8Array).length!==n) return 'mapa com tamanho errado'; }catch(e){ return 'mapa danificado'; }
  if ((d.v||1)>SAVE_VER) return 'foi salvo numa versão mais nova do jogo; atualize a página';
  return '';
}
function loadWorld(d){
  if (!d || d.app!=='genese'){ alert('Este arquivo não é um jogo salvo do Gênese.'); return; }
  if (d.tam!==MAP_TAM){   // o mapa tem outro tamanho: recarrega a página no tamanho certo
    DB.put('pending',d).then(()=>{ try{ sessionStorage.setItem('genese_pending','1'); }catch(e){} location.hash='tam='+d.tam; location.reload(); }).catch(()=>alert('Não deu para abrir este jogo neste aparelho.'));
    return;
  }
  migrateSave(d);
  const bad=checkSave(d); if (bad){ LD.hide(true); alert('Não deu para abrir este jogo: '+bad+'. O mundo atual não foi alterado.'); return; }
  const K=d.kingdoms.map(o=>({...o})), V=d.villages.map(o=>({...o})), B=d.buildings.map(o=>({...o})), C=d.creatures.map(o=>({...o})), D=(d.dragons||[]).map(o=>({...o}));
  const kMap=new Map(K.map(k=>[k.id,k])), vMap=new Map(V.map(v=>[v.id,v]));
  const dec=val=>{ if (val===null||typeof val!=='object') return val;
    if (Array.isArray(val)) return val.map(dec);
    if ('__set' in val) return new Set(val.__set.map(dec));
    if ('__v' in val) return vMap.get(val.__v)||null;
    if ('__k' in val) return kMap.get(val.__k)||null;
    if ('__c' in val) return C[val.__c]||null;
    if ('__b' in val) return B[val.__b]||null;
    if ('__d' in val) return D[val.__d]||null;
    const o={}; for (const k in val) o[k]=dec(val[k]); return o; };
  for (const arr of [K,V,B,C,D]) for (const o of arr) for (const k in o) o[k]=dec(o[k]);
  parts=[]; meteors=[]; corpses=[]; bolts=[]; mfx=[]; caravans=[]; boats=[]; shots=[]; select(null); resetCiv();
  seed=d.seed; buildTables();
  type.set(unb64(d.type,Uint8Array)); height.set(unb64(d.height,Float32Array)); wet.set(unb64(d.wet,Float32Array)); fire.fill(0); burning=[];
  ore.set(unb64(d.ore,Uint8Array)); oreAmt.set(unb64(d.oreAmt,Uint8Array)); oreCells.clear(); for (let i=0;i<W*H;i++) if (ore[i]) oreCells.add(i); oreGone=d.oreGone||[];
  kingdoms=K; villages=V; buildings=B; creatures=C; dragons=D;
  for (const v of V) vById.set(v.id,v);
  for (const b of B) bAt[b.i]=b;
  for (const c of C){ c.onBoat=null; c.boardBoat=null; if (c.state==='morto') c.state='vagando'; }
  for (const k in pop) pop[k]=0; for (const c of C) if (c.alive) pop[c.kind]=(pop[c.kind]||0)+1;
  nextId=d.nextId; nextKid=d.nextKid; nextVid=d.nextVid; nextDragon=d.nextDragon||1; lastDragonYear=d.lastDragonYear;
  unlocked.clear(); for (const u of d.unlocked||[]) unlocked.add(u);
  chron=d.chron||[]; renderHistory();
  weapons=d.weapons||[]; nextW=d.nextW||1; cenario=CEN[d.cen]?d.cen:null; cenWarSet=!!d.cenW; chal=d.chal||{done:{},st:{},f:{}}; chal.done=chal.done||{}; chal.st=chal.st||{}; chal.f=chal.f||{};
  frozen=(Array.isArray(d.frz)?d.frz:[]).map(a=>({i:a[0],o:a[1],left:a[2]}));
  ruins=d.ruins||[]; ruinSites=d.ruinSites||[]; nextSite=d.nextSite||1; ruinAt=new Map(ruins.map(r=>[r.i,r])); setTimeout(()=>updateFavBar(true),0);
  Object.assign(LAWS,d.laws||{});
  year=d.year; ticks=d.ticks; era=d.era||'normal'; eraLeft=d.eraLeft||30; eraMix=d.eraMix||{seca:0,sombria:0};
  recomputeTerritory(); buildTools(); updateEraBtn(); redrawAll();
  yearEl.textContent='Ano '+year;
  closeMenu(); fit(); if (d.cam){ camX=d.cam.x; camY=d.cam.y; zoom=d.cam.z; } clampCam();
  gameStarted=true; setSpeed(1); LD.hide();
  logEvent('📂 Jogo carregado: ano '+year+' · '+V.length+(V.length===1?' vila':' vilas')+' · '+C.length+' criaturas','#9fe0a0');
}
const spanelEl=document.getElementById('spanel');
document.getElementById('saveBtn').onclick=()=>{ const open=spanelEl.classList.toggle('hidden')===false; document.getElementById('saveBtn').classList.toggle('on',open); if (open){ document.body.classList.remove('topOpen'); renderSaveSlots(); } };
document.getElementById('sClose').onclick=()=>{ spanelEl.classList.add('hidden'); document.getElementById('saveBtn').classList.remove('on'); };
document.getElementById('saveFileBtn').onclick=()=>downloadSave();
document.getElementById('mLoad').onclick=()=>{ mShow('mLoadS'); renderLoadSlots(); };
document.getElementById('ldBack').onclick=()=>mShow('mMain');
// ===== salvamento automático e pausa ao sair do app =====
var pausedByHide=false, lastAuto=0;
async function autoSave(){ if (!gameStarted || menuOpen) return; lastAuto=performance.now();
  try{ const old=await DB.get('auto'), om=await DB.get('meta:auto'); if (old && om && om.year!==year){ await DB.put('auto_prev',old); await DB.put('meta:auto_prev',om); } }catch(e){}
  saveTo('auto',true); }
function onHide(){ if (!gameStarted || menuOpen) return; if (speed>0){ setSpeed(0); pausedByHide=true; document.getElementById('resumeBtn').classList.remove('hidden'); } autoSave(); }
document.addEventListener('visibilitychange',()=>{ if (document.visibilityState==='hidden') onHide(); });
addEventListener('pagehide',onHide);
document.getElementById('resumeBtn').onclick=()=>{ pausedByHide=false; document.getElementById('resumeBtn').classList.add('hidden'); setSpeed(lastSpeed||1); };
setInterval(()=>{ if (gameStarted && !menuOpen && speed>0 && performance.now()-lastAuto>180000) autoSave(); },10000);
document.getElementById('mFile').onclick=()=>document.getElementById('mFileIn').click();
document.getElementById('mFileIn').onchange=e=>{ const f=e.target.files[0]; if (!f) return; const r=new FileReader(); r.onload=()=>{ try{ loadWorld(JSON.parse(r.result)); }catch(er){ alert('Não deu para ler este arquivo.'); } }; r.readAsText(f); e.target.value=''; };
document.getElementById('mContinue').onclick=()=>{ closeMenu(); if (menuCam){ camX=menuCam.x; camY=menuCam.y; zoom=menuCam.z; clampCam(); } setSpeed(menuSpeed||1); };
document.getElementById('mNew').onclick=()=>openMenu('mWorld');
document.getElementById('mLaws').onclick=()=>{ buildLaws(); mShow('mLawsS'); };
document.getElementById('mAbout').onclick=()=>mShow('mAboutS');
document.getElementById('aTut').onclick=()=>{ if (gameStarted){ closeMenu(); showTut(true); } else { try{ localStorage.removeItem('genese_tut'); }catch(e){} mShow('mMain'); flashHint('💡 As dicas vão aparecer quando você começar um mundo'); } };
for (const id of ['wBack','lBack','aBack']) document.getElementById(id).onclick=()=>mShow('mMain');
document.getElementById('newWorld').onclick=()=>openMenu('mWorld');
document.getElementById('eraBtn').onclick=()=>{ const nx={normal:'seca',seca:'sombria',sombria:'normal'}[era]; setEra(nx); };
document.getElementById('toMenu').onclick=()=>openMenu('mMain');
function buildWorldScreen(){
  const grid=document.getElementById('wGrid'); grid.innerHTML='';
  for (const K of WORLD_KINDS){
    const b=document.createElement('button'); b.className='wopt'+(K.id===wChoice.kind?' on':'');
    const c=document.createElement('canvas'); c.width=160; c.height=100; b.appendChild(c);
    const t=document.createElement('b'); t.textContent=K.name; b.appendChild(t);
    const d=document.createElement('span'); d.textContent=K.desc; b.appendChild(d);
    b.onclick=()=>{ wChoice.kind=K.id; buildWorldScreen(); };
    grid.appendChild(b);
    drawPreview(c,K.id,wChoice.seed,wChoice.plain);
  }
  // cenários prontos: os pagos mostram o cadeado; tocar num trancado abre a oferta da loja
  const cg=document.getElementById('wCen'); cg.innerHTML='';
  for (const id of CEN_IDS){ const C=CEN[id], can=cenCanStart(id), own=C.free||MM.owned(C.pack);
    const b=document.createElement('button'); b.className='wopt'+(id===wChoice.kind?' on':'')+(can?'':' locked');
    const c=document.createElement('canvas'); c.width=160; c.height=100; b.appendChild(c);
    const t=document.createElement('b'); t.textContent=C.ico+' '+C.name; b.appendChild(t);
    const d=document.createElement('span'); d.textContent=C.desc; b.appendChild(d);
    if (!C.free){ const l=document.createElement('i'); l.className='wlock'+(own?'':can?' trial':''); l.textContent=own?'✔ Seu':can?'⏱ Liberado':'🔒 Pago'; b.appendChild(l); }
    b.onclick=()=>{ if (!cenCanStart(id)){ MM.offer(C.pack,C.name,C.ico); return; } wChoice.kind=id; buildWorldScreen(); };
    cg.appendChild(b); drawPreview(c,id,wChoice.seed,false);
  }
  document.getElementById('wNote').textContent=CEN[wChoice.kind]?'Este cenário já começa com povos, bichos e uma história para acompanhar.':'O mundo começa sem animais, pessoas ou construções — você povoa do seu jeito.';
  const sz=document.getElementById('wSize'); sz.innerHTML='';
  for (const k in MAP_SIZES){ const b=document.createElement('button'); b.textContent=MAP_SIZES[k][2]; b.className=k===wChoice.tam?'on':''; b.title=MAP_SIZES[k][0]+' × '+MAP_SIZES[k][1]+' quadrados'; b.onclick=()=>{ wChoice.tam=k; buildWorldScreen(); }; if (k==='gg' && !MM.owned('mapa_gigante')){ b.textContent='🔒 '+MAP_SIZES[k][2]; b.classList.add('premSize'); b.onclick=()=>MM.openShop(); } sz.appendChild(b); }
  const pb=document.getElementById('wPlainBox'); pb.style.display=wChoice.kind==='branco'?'':'none';
  for (const b of pb.querySelectorAll('button')){ b.classList.toggle('on',(b.dataset.p==='1')===wChoice.plain); b.onclick=()=>{ wChoice.plain=b.dataset.p==='1'; buildWorldScreen(); }; }
}
document.getElementById('wReroll').onclick=()=>{ wChoice.seed=(rnd()*1e9)|0; buildWorldScreen(); };
document.getElementById('wGo').onclick=()=>{
  if (CEN[wChoice.kind] && !cenCanStart(wChoice.kind)){ const C=CEN[wChoice.kind]; MM.offer(C.pack,C.name,C.ico); return; }
  if (wChoice.tam!==MAP_TAM){
    // outro tamanho: o jogo recarrega já no tamanho novo e cria o mundo escolhido
    LD.show();
    location.hash='tam='+wChoice.tam+'&novo='+wChoice.kind+'&seed='+wChoice.seed+(wChoice.plain?'&plano=1':'');
    location.reload(); return;
  }
  startWorld(wChoice.kind,wChoice.seed,wChoice.plain);
};
function buildLaws(){
  const L=document.getElementById('lawList'); L.innerHTML='';
  for (const law of LAW_LIST){
    const r=document.createElement('div'); r.className='law'+(LAWS[law.id]?' on':'');
    r.innerHTML='<div class="li"></div><div class="lt"><b></b><span></span></div><div class="sw"></div>';
    r.querySelector('.li').textContent=law.ico; r.querySelector('b').textContent=law.n; r.querySelector('.lt span').textContent=law.d;
    r.onclick=()=>{ LAWS[law.id]=!LAWS[law.id]; saveLaws();
      if (law.id==='guerras' && !LAWS.guerras) for (const A of kingdoms) for (const id of [...A.wars]){ const B=kingdoms.find(k=>k.id===id); if (B) makePeace(A,B); else A.wars.delete(id); }
      if (law.id==='eras') updateEraBtn();
      buildLaws(); };
    L.appendChild(r);
  }
}

function swatch(t){
  const c=document.createElement('canvas'); c.width=68; c.height=68;
  const g=c.getContext('2d');
  const cols={[DEEP]:['#2d6a9c','#163a66'],[SHALLOW]:['#6cc0cf','#3a8fb4'],[SAND]:['#f0dcaa','#cdb27a'],[GRASS]:['#a8d070','#5e9a44'],
    [FOREST]:['#8cc060','#3e7430'],[MEADOW]:['#86c866','#3a8a3a'],[SAVANNA]:['#ecd07a','#b4903c'],[SWAMP]:['#727444','#2e3626'],[MANGROVE]:['#857550','#3d3424'],[MOUNTAIN]:['#b8ab98','#6f665c'],[SNOW]:['#ffffff','#c6d2e2'],[LAVA]:['#ffc060','#b83a14']}[t];
  const gr=g.createLinearGradient(0,0,68,68); gr.addColorStop(0,cols[0]); gr.addColorStop(1,cols[1]);
  g.fillStyle=gr; g.fillRect(0,0,68,68);
  if (t===DEEP||t===SHALLOW){ g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=3; g.lineCap='round';
    g.beginPath(); g.moveTo(12,24); g.quadraticCurveTo(20,18,28,24); g.moveTo(36,44); g.quadraticCurveTo(44,38,52,44); g.stroke(); }
  if (t===FOREST){ g.drawImage(SPR.trees[0].c,4,4,60,68); }
  if (t===MANGROVE){ g.fillStyle='rgba(80,130,128,.85)'; ell(g,20,54,14,6); ell(g,50,60,12,5); g.drawImage(SPR.mangrove[0].c,6,0,56,64); }
  if (t===GRASS){ g.drawImage(SPR.bush[0].c,16,26,36,25); }
  if (t===MEADOW){ g.drawImage(SPR.trees[0].c,22,4,36,48); for (const [x,y,c] of [[10,52,'#fbe878'],[20,58,'#fff'],[46,56,'#f08cc0'],[56,48,'#fbe878'],[14,40,'#f08cc0']]){ g.fillStyle=c; ell(g,x,y,2.4,2.4); } }
  if (t===SAVANNA){ g.drawImage(SPR.acacia[0].c,2,8,64,54); }
  if (t===SWAMP){ g.fillStyle='rgba(60,96,92,.85)'; ell(g,22,52,16,6); ell(g,52,60,12,4); g.drawImage(SPR.reeds.c,24,8,40,52); }
  if (t===MOUNTAIN||t===SNOW){
    g.fillStyle=t===SNOW?'#eef3fa':'#a39684'; g.beginPath(); g.moveTo(6,60); g.lineTo(34,12); g.lineTo(62,60); g.fill();
    g.fillStyle=t===SNOW?'#b4c3d8':'#6d6358'; g.beginPath(); g.moveTo(34,12); g.lineTo(62,60); g.lineTo(38,60); g.fill();
    if (t===MOUNTAIN){ g.fillStyle='#f4f7fb'; g.beginPath(); g.moveTo(34,12); g.lineTo(42,26); g.lineTo(34,24); g.lineTo(27,26); g.fill(); }
  }
  if (t===LAVA){ g.strokeStyle='rgba(90,20,10,.7)'; g.lineWidth=5; g.beginPath(); g.moveTo(0,20); g.lineTo(30,30); g.lineTo(68,22); g.moveTo(10,68); g.lineTo(36,46); g.lineTo(60,60); g.stroke(); }
  if (t===SAND){ g.strokeStyle='rgba(150,120,70,.35)'; g.lineWidth=2; for(let k=0;k<4;k++){ g.beginPath(); g.moveTo(6,14+k*14); g.quadraticCurveTo(34,8+k*14,62,14+k*14); g.stroke(); } }
  return c;
}
const toolsEl=document.getElementById('tools');
function buildTools(){
  toolsEl.innerHTML='';
  for (const t of TOOLS){
    if (t.tab!==tab) continue;
    const b=document.createElement('button'); b.className='tool'+(t===tool?' on':''); b.title=t.name;
    if (t.paint!==undefined) b.appendChild(swatch(t.paint));
    else if (t.ore){ const cc=document.createElement('canvas'); cc.width=68; cc.height=68; const g=cc.getContext('2d'); const gr=g.createRadialGradient(34,40,4,34,40,34); gr.addColorStop(0,'#6a8a4a'); gr.addColorStop(1,'#34482a'); g.fillStyle=gr; g.fillRect(0,0,68,68); if (t.ore>=3){ g.globalCompositeOperation='lighter'; g.globalAlpha=0.5; g.drawImage(t.ore===4?FX.goldGlow:FX.mithGlow,8,6,52,52); g.globalAlpha=1; g.globalCompositeOperation='source-over'; } const sp=ORE_SPR[t.ore]; g.drawImage(sp.c,6,12,56,40); b.appendChild(cc); }
    else if (t.id==='dragon') b.appendChild(dragonIcon(0));
    else if (t.id==='dragon2') b.appendChild(dragonIcon(3));
    else if (t.id==='volcano') b.appendChild(volcanoIcon());
    else if (t.id==='blackhole') b.appendChild(holeIcon());
    else if (t.spawn) b.appendChild(creatureIcon(t.spawn,0,t.role,t.race,t.prof));
    else { const s=document.createElement('div'); s.className='ico'; s.textContent=t.ico; b.appendChild(s); }
    const l=document.createElement('div'); l.textContent=t.name; b.appendChild(l);
    const locked=t.legend&&!unlocked.has(t.legend);
    if (locked){ b.classList.add('locked'); const lk=document.createElement('span'); lk.className='lock'; lk.textContent='🔒'; b.appendChild(lk); }
    if (t.prem && !MM.owned(t.id)){ const on=MM.has(t.id); b.classList.add(on?'trial':'premLock'); const lk=document.createElement('span'); lk.className='prem'; lk.textContent=on?'⏱':'🔒▶'; b.appendChild(lk); }
    b.onclick=()=>{ if (t.prem && !MM.has(t.id)){ offerTool(t); return; } tool=t; buildTools(); };
    toolsEl.appendChild(b);
  }
  if (window.__uiReady){ cardTool=null; updateCard(); }
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{
  if (document.body.classList.contains('touchui')){
    if (tab===b.dataset.tab && document.body.classList.contains('toolsOpen')){ document.body.classList.remove('toolsOpen'); return; }
    document.body.classList.add('toolsOpen'); document.body.classList.remove('topOpen');
  }
  tab=b.dataset.tab; document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));
  if (tool.tab!==tab) tool=TOOLS.find(t=>t.tab===tab); buildTools();
});
const brushEl=document.getElementById('brush');
for (const s of SIZES){ const b=document.createElement('button'); b.textContent=s+'×'+s; b.dataset.s=s; b.onclick=()=>setBrush(s); brushEl.appendChild(b); }
function setBrush(s){ brushSize=s; brushEl.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.s===s)); }
setBrush(3);

function creatureIcon(kind,look,role,race,prof){
  const c=document.createElement('canvas'); c.width=c.height=68; const g=c.getContext('2d');
  const hb=KINDS[kind].habitat, bg=(KINDS[kind].legend||KINDS[kind].mythic)?['#f2d27a','#a8741e']:hb==='air'?['#9ad0f0','#3f7cb4']:hb==='croc'?['#7a8a52','#3d4a2a']:hb==='water'?['#6cc0cf','#2d6a9c']:(hb==='beach'||hb==='coast')?['#f0dcaa','#b8995e']:hb==='forest'?['#5f9a4a','#2a5a2c']:(hb==='mangrove'||hb==='amphib')?['#8a7a52','#3d3424']:['#9fcf72','#4f8a3a'];
  const gr=g.createLinearGradient(0,0,0,68); gr.addColorStop(0,bg[0]); gr.addColorStop(1,bg[1]); g.fillStyle=gr; g.fillRect(0,0,68,68);
  if (kind==='fish'||kind==='piranha'){ const FS=kind==='piranha'?PIRANHA:FISH; for (let k=0;k<3;k++){ const f=FS[k%FS.length]; g.drawImage(f.c,8+k*14,14+k*14,f.w*4.4,f.h*4.4); } return c; }
  const fr=kind==='human'&&(role||race)?humanSet({kind,look:look||0,role,race}):framesFor(kind,look), f=fr[3]||fr[2]||fr[0];
  const sc=Math.min(56/f.w,56/f.h);
  g.drawImage(FX.shadow,34-f.w*sc*0.38,58-f.w*sc*0.12,f.w*sc*0.76,f.w*sc*0.24);
  g.drawImage(f.c,34-f.fx*sc,60-f.fy*sc,f.w*sc,f.h*sc);
  if (role||race) roleGearOn(g,role,'',34,60,1,sc,race);
  if (prof) profGear(g,prof,'',34,60,1,sc,race);
  return c;
}
const panelEl=document.getElementById('panel'), popEl=document.getElementById('pop');
function select(c){
  selected=c||null; follow=false; if (c) selectVillage(null);
  document.getElementById('pFollow').textContent='🎥 Seguir com a câmera';
  panelEl.classList.toggle('hidden',!selected); setFavBtn();
  if (selected){ const ic=selected.kind==='dragon'?dragonIcon(selected.look):creatureIcon(selected.kind,selected.look,selected.role,selected.race,selected.prof), pc=document.getElementById('pIcon').getContext('2d'); pc.clearRect(0,0,92,92); pc.drawImage(ic,0,0,92,92); updatePanel(); }
}
document.getElementById('pClose').onclick=()=>select(null);
// ===== favoritos =====
function favList(){ return [...creatures.filter(c=>c.fav&&c.alive), ...dragons.filter(d=>d.fav&&d.alive)]; }
let favKey='';
function updateFavBar(force){
  const L=favList(), key=L.map(c=>c.id+(c.name||'')+(selected===c?'*':'')).join('|');
  if (key===favKey && !force) return; favKey=key;
  const bar=document.getElementById('favBar'); bar.innerHTML='';
  for (const c of L){ const b=document.createElement('button'), em=c.kind==='dragon'?'🐉':(c.role==='bandido'?'🦹':c.role==='policial'?'👮':c.role==='soldado'?'⚔️':KINDS[c.kind].emoji);
    b.innerHTML='<b>★</b>'+em+' '+c.name; b.title='Ir até '+c.name+' e seguir com a câmera'; b.classList.toggle('on',selected===c);
    b.onclick=()=>{ select(c); follow=true; document.getElementById('pFollow').textContent='⏹ Parar de seguir'; updateFavBar(true); };
    bar.appendChild(b); }
}
function setFavBtn(){ const c=selected, b=document.getElementById('pFav'); if (!c) return; b.textContent=c.fav?'★ Favorito':'☆ Favoritar'; b.classList.toggle('on',!!c.fav); }
document.getElementById('pFav').onclick=()=>{ const c=selected; if (!c) return; c.fav=!c.fav; setFavBtn(); updateFavBar(true); };
function favDied(c,cause){ if (!c.fav) return; c.fav=false; logEvent('⭐ Seu favorito '+c.name+' morreu'+(cause?' ('+cause+')':''),'#ffd24a'); setTimeout(()=>updateFavBar(true),0); }
function drawFavs(){
  for (const c of favList()){ const fly=c.kind==='dragon'?(c.alt||0):0, x=c.x, y=c.y-(c.kind==='dragon'?44:22)-fly+Math.sin(time*3+(c.id||0))*1.5;
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.55; ctx.drawImage(FX.fireGlow,x-7,y-7,14,14); ctx.restore();
    ctx.fillStyle='#ffd24a'; ctx.strokeStyle='#7a5a10'; ctx.lineWidth=0.5; ctx.beginPath();
    for (let k=0;k<10;k++){ const r=k%2?1.5:3.6, a=-Math.PI/2+k*Math.PI/5; ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
}
setInterval(()=>updateFavBar(false),1000);
document.getElementById('pFollow').onclick=()=>{ follow=!follow; document.getElementById('pFollow').textContent=follow?'⏹ Parar de seguir':'🎥 Seguir com a câmera'; };
function updatePanel(){
  const c=selected; if (!c) return;
  { const t=c.kind==='human'?lwText(c):''; document.getElementById('pLWRow').style.display=t?'':'none'; document.getElementById('pLW').textContent=t; }
  if (c.kind==='dragon'){
    const $=id=>document.getElementById(id);
    $('pName').textContent=c.name; $('pKind').textContent='🐉 Dragão lendário';
    const yrs=Math.floor(c.age); $('pAge').textContent=yrs<1?'chegou este ano':yrs+(yrs===1?' ano neste mundo':' anos neste mundo');
    $('pState').textContent=c.alive?DRAGON_TXT[c.state]||c.state:'💀 Foi derrotado';
    $('pKRow').style.display='none'; $('pJobRow').style.display='none';
    $('pHunger').style.width=Math.round(c.hunger)+'%'; $('pHp').style.width=Math.max(0,Math.round(c.hp/c.maxHp*100))+'%';
    $('pKids').textContent='—'; $('pKills').textContent=c.kills;
    renderTraits(null);
    return;
  }
  const K=KINDS[c.kind];
  document.getElementById('pName').textContent=c.name;
  document.getElementById('pKind').textContent=K.emoji+' '+K.label+(c.kind==='fish'?'':(c.sex==='F'?' · fêmea':' · macho'))+(c.age<K.adult?' · filhote':'');
  if (c.kind==='human') document.getElementById('pKind').textContent=c.race==='orc'?'👹 Orc · '+(c.sex==='F'?'fêmea':'macho')+(c.age<K.adult?' · filhote':''):K.emoji+' '+(c.sex==='F'?'Mulher':'Homem')+(c.age<K.adult?' · criança':'');
  if (c.kind==='human'){ const tt=titleOf(c); if (tt) document.getElementById('pKind').textContent+=' · '+tt; }
  const yrs=Math.floor(c.age);
  document.getElementById('pAge').textContent=yrs<1?'menos de 1 ano':yrs+(yrs===1?' ano':' anos');
  document.getElementById('pState').textContent=stateText(c);
  const isH=c.kind==='human';
  document.getElementById('pKRow').style.display=isH?'':'none'; document.getElementById('pJobRow').style.display=isH?'':'none';
  if (isH){ const KG=kOf(c); document.getElementById('pKing').textContent=KG?KG.name:'—';
    document.getElementById('pJob').textContent=c.state==='preso'?'⛓️ Preso':c.role==='bandido'?'🦹 Bandido · '+(c.loots||0)+' assalto(s)':c.role==='policial'?'👮 Policial · '+(c.arrests||0)+' prisão(ões)':c.role==='soldado'?'⚔️ Soldado'+((kOf(c)||{}).arms?' · armas nível '+kOf(c).arms:''):c.age<12?'🧒 Criança':c.prof?profName(c)+(c.prof==='mago'?' · '+(c.kills||0)+' vitória(s)':''):!c.village?'🚶 Nômade (sem vila)':({madeira:'🪓 Lenhador',pedra:'⛏️ Minerador',fazenda:'🌾 Fazendeiro',frutas:'🍒 Coletor',pesca:'🎣 Pescador'}[c.job]||'🏠 Aldeão'); }
  document.getElementById('pHunger').style.width=Math.round(c.hunger)+'%';
  document.getElementById('pHp').style.width=Math.max(0,Math.round(c.hp/c.maxHp*100))+'%';
  document.getElementById('pKids').textContent=c.children;
  document.getElementById('pKills').textContent=c.kills;
  renderTraits(c);
}
let traitKey='';
function renderTraits(c){
  const box=document.getElementById('pTraitBox');
  if (!c || c.kind==='dragon'){ box.style.display='none'; traitKey=''; return; }
  box.style.display='';
  const key=c.id+':'+c.traits.join(',');
  if (key===traitKey) return; traitKey=key;
  const el=document.getElementById('pTraits'); el.innerHTML='';
  if (!c.traits.length){ const n=document.createElement('span'); n.className='tnone'; n.textContent='Nenhum traço especial'; el.appendChild(n); }
  for (const t of c.traits){
    const T=TRAITS[t], ch=document.createElement('span'); ch.className='tchip'; ch.title=T.d; ch.textContent=T.ico+' '+T.n;
    const x=document.createElement('button'); x.textContent='✕'; x.title='Tirar este traço'; x.onclick=()=>{ removeTrait(c,t); renderTraits(c); };
    ch.appendChild(x); el.appendChild(ch);
  }
  const sel=document.getElementById('pAddTrait'); sel.innerHTML='<option value="">＋ Adicionar traço…</option>';
  for (const t in TRAITS) if (traitOk(c,t)){ const o=document.createElement('option'); o.value=t; o.textContent=TRAITS[t].ico+' '+TRAITS[t].n+' — '+TRAITS[t].d; sel.appendChild(o); }
}
document.getElementById('pAddTrait').onchange=e=>{ const t=e.target.value; if (t && selected && selected.kind!=='dragon'){ addTrait(selected,t); renderTraits(selected); } e.target.value=''; };
function stateText(c){ if (c.stun>0) return "Atordoado por um raio ⚡";
  if (!c.alive) return '💀 Morreu: '+c.cause;
  if (c.state==='nadando' && KINDS[c.kind].habitat) return 'Voltando para o seu lugar';
  if (c.state==='indo' && c.task==='passeio') return ({visita:'Viajando para visitar outra vila 🧳',ruina:'Indo explorar ruínas distantes 🧭',passeio:'Passeando pelos arredores 🚶'})[c.tripKind]||'Passeando 🚶';
  if (c.state==='indo' && c.task==='casa') return 'Ferido, voltando para casa 🩹';
  if (c.state==='descansando') return 'Descansando em casa para sarar 🏠';
  if (c.state==='hibernando') return 'Hibernando na toca 💤';
  if (c.state==='migrando') return c.kind==='wolf'?'Percorrendo o território com a matilha 🐺':'Mudando de pasto com o bando';
  if (c.state==='indo') return {esconder:'Fugindo para o esconderijo',pesca:'Indo pescar',frutas:'Indo colher frutas',madeira:'Indo cortar madeira',pedra:'Indo buscar pedra',minerio:'Indo minerar',fazenda:'Indo para a plantação',construir:'Indo construir',comer:'Indo comer na vila',forja:'Indo para a forja',curar:'Indo cuidar de um ferido',estudar:'Indo estudar na torre',deposit:'Levando recursos para a vila'}[c.task]||'Andando';
  return STATE_TXT[c.state]||c.state;
}
Object.assign(STATE_TXT,{voando:'Voando pelos ares! 🌪️',forjando:'Forjando armas na forja 🔨',curando:'Cuidando de um ferido 🌿',flechando:'Caçando com arco e flecha 🏹',magia:'Lançando magia 🔮',dragao:'Lutando contra o dragão 🐉',patrulhando:'Patrulhando a vila 👮',perseguindo:'Perseguindo um bandido 🚨',assaltando:'Indo assaltar alguém 💰',preso:'Preso na cadeia ⛓️',pescando:'Pescando 🎣','colhendo frutas':'Colhendo frutas 🍒','cortando madeira':'Cortando madeira 🪓',minerando:'Quebrando pedra ⛏️',cultivando:'Cuidando da plantação 🌾',construindo:'Construindo 🔨',
  marchando:'Marchando para a guerra ⚔️',guardando:'Guardando a vila 🛡️',combatendo:'Lutando na batalha ⚔️',atacando:'Atacando construções 🔥'});
const kpanelEl=document.getElementById('kpanel');
document.getElementById('kClose').onclick=()=>selectVillage(null);
function selectVillage(v){
  selectedVillage=v||null;
  kpanelEl.classList.toggle('hidden',!selectedVillage); document.body.classList.toggle('kOpen',!!selectedVillage);
  if (selectedVillage){ selected=null; follow=false; panelEl.classList.add('hidden'); updateKPanel(); }
}
function showBanner(t,sub,gold,ms){
  const el=document.getElementById('banner'); el.innerHTML='<b>'+t+'</b>'+(sub?'<span>'+sub+'</span>':'');
  el.className=''; void el.offsetWidth; el.style.animationDuration=(ms||3800)+'ms'; el.className='show'+(gold?' gold':''); clearTimeout(el._t); el._t=setTimeout(()=>{ el.className=''; },ms||3800);
}
function updateKgFavBtn(){ const F=kingdoms.find(k=>k.fav&&k.alive); document.getElementById('kgFavBtn').classList.toggle('hidden',!F||!gameStarted); document.body.classList.toggle('hasFav',!!F&&gameStarted); }
setInterval(updateKgFavBtn,1000);
document.getElementById('kFav').onclick=()=>{
  const v=selectedVillage; if (!v||!v.alive) return; const KG=v.kingdom, was=!!KG.fav;
  for (const k of kingdoms) k.fav=false;
  if (!was){ KG.fav=true; logEvent('👑 Você agora protege o '+KG.name,'#ffd36b'); showBanner('👑 '+KG.name,'agora tem a sua proteção',true); flashHint('👑 Coloque humanos no território dele para fortalecê-lo'); for (const o of villages) if (o.kingdom===KG) celebrate(o); }
  else logEvent('O '+KG.name+' não tem mais a sua proteção','#ccc');
  updateKgFavBtn(); updateKPanel();
};
document.getElementById('kgFavBtn').onclick=()=>{
  const F=kingdoms.find(k=>k.fav&&k.alive); if (!F) return;
  const vs=villages.filter(v=>v.kingdom===F); if (!vs.length) return;
  const v=vs.find(o=>o.capital)||vs.reduce((a,b)=>b.pop>a.pop?b:a);
  zoom=Math.max(zoom,1.1); camX=(v.cx+0.5)*S-vw/zoom/2; camY=(v.cy+0.5)*S-vh/zoom/2; clampCam(); selectVillage(v);
};
function pickBuilding(wx,wy){
  for (const b of buildings){ const bx=(b.x+0.5)*S, by=(b.y+0.92)*S, h=b.type==='farm'?S:(BSPR[b.type]?BSPR[b.type].fy:14);
    if (Math.abs(wx-bx)<S*0.7 && wy<by+3 && wy>by-h) return b; }
  return null;
}
function resetCiv(){
  kingdoms=[]; villages=[]; buildings=[]; vById.clear(); owner.fill(0); bAt.fill(null); events=[]; renderEvents(); terrDirty=true; nextKid=nextVid=1; selectVillage(null);
}
function updateKPanel(){
  const v=selectedVillage; if (!v) return;
  if (!v.alive){ selectVillage(null); return; }
  const KG=v.kingdom, mine=villages.filter(o=>o.kingdom===KG);
  const wars=[...KG.wars].map(id=>kingdoms.find(k=>k.id===id)).filter(Boolean);
  const sol=creatures.filter(c=>c.village===v&&c.role==='soldado').length;
  const counts={}; for (const b of v.buildings) counts[b.type]=(counts[b.type]||0)+1;
  document.getElementById('kFlag').style.background=KG.color;
  document.getElementById('kName').textContent=KG.name;
  document.getElementById('kSub').textContent=(KG.race==='orc'?'Acampamento orc '+v.name+' · nível '+v.level:(v.capital?'👑 Capital ':'Vila ')+v.name+' · '+LEVEL_TXT[v.level]);
  const fb=document.getElementById('kFav'); fb.textContent=KG.fav?'👑 Você protege este reino · tocar para deixar':'👑 Proteger este reino'; fb.classList.toggle('on',!!KG.fav);
  const allV=villages.length||1;
  const row=(a,b)=>'<div class="stat"><span>'+a+'</span><b>'+b+'</b></div>';
  document.getElementById('kBody').innerHTML=
    (KG.fav?'<div class="kfavnote">👑 Sob sua proteção: cresce mais rápido, aprende mais e luta melhor. Humanos que você colocar no território dele entram para o reino.</div>':'')+
    row('Domínio do mundo',mine.length+' de '+villages.length+' vilas ('+Math.round(mine.length/allV*100)+'%)')+
    row('Fundado por',KG.founder+' (ano '+KG.founded+')')+
    row('Era da tecnologia',TECH[KG.tech||0].ico+' '+TECH[KG.tech||0].n+((KG.tech||0)<4?' · '+Math.floor(KG.know||0)+'/'+TECH[(KG.tech||0)+1].need+' conhecimento':''))+
    row('População da vila',v.pop+' · moradia p/ '+v.cap)+
    row('Reino inteiro',mine.length+' vila(s) · '+mine.reduce((s,o)=>s+o.pop,0)+' pessoas')+
    row('🪵 Madeira',Math.floor(v.wood))+row('🪨 Pedra',Math.floor(v.stone))+row('🌾 Comida',Math.floor(v.food))+((v.iron||v.riches||KG.mithril||KG.arms)?row('⛏️ Ferro guardado',v.iron||0)+row('💰 Riquezas (ouro e prata)',v.riches||0)+row('💎 Mithril do reino',KG.mithril||0)+row('⚒️ Armas',['comuns','nível 1','nível 2','nível 3','de MITHRIL'][KG.arms||0]):'')+
    row('⚔️ Soldados',sol)+row('👮 Policiais',creatures.filter(c=>c.village===v&&c.role==='policial').length)+
    row('Situação',wars.length?'<span style="color:#ff8a7a">Em guerra com '+wars.map(k=>k.name.replace('Reino de ','')).join(', ')+'</span>':'<span style="color:#9fe0a0">Em paz</span>')+
    '<div class="muted">'+(v.plan?'🔨 Construindo: '+blabel(v.plan.type,KG)+' ('+Math.round(v.plan.prog*100)+'%)':'Nada em construção agora')+'</div>'+
    '<div class="muted">'+Object.entries(counts).map(([t,n])=>n+'× '+blabel(t,KG)).join(' · ')+'</div>';
}
let infoTimer=0, hintUntil=0;
function flashHint(m){ infoEl.textContent=m; infoEl.classList.add('show'); hintUntil=performance.now()+2600; }
function updateInfo(){ if (performance.now()>=hintUntil) infoEl.classList.remove('show'); }

// ================== CARTÃO DO ANIMAL, CONTADORES E MINIMAPA ==================
var cardTool=null;
function countGroups(list,r){
  const n=list.length, seen=new Uint8Array(n); let g=0;
  for (let i=0;i<n;i++){ if (seen[i]) continue; g++; seen[i]=1; const st=[i];
    while (st.length){ const a=list[st.pop()]; for (let j=0;j<n;j++) if (!seen[j]){ const b=list[j]; if ((a.x-b.x)**2+(a.y-b.y)**2<r*r){ seen[j]=1; st.push(j); } } } }
  return g;
}
const plural=(n,a,b)=>n+' '+(n===1?a:b);
function updateCard(){
  const el=document.getElementById('acard'), t=tool, show=!!(t.spawn||t.id==='dragon');
  el.classList.toggle('hidden',!show); if (!show){ cardTool=null; return; }
  const locked=t.legend&&!unlocked.has(t.legend), K=t.spawn?KINDS[t.spawn]:null;
  if (cardTool!==t){ cardTool=t;
    const ic=t.id==='dragon'?dragonIcon(0):creatureIcon(t.spawn,0,t.role,t.race,t.prof), g=document.getElementById('aIcon').getContext('2d'); g.clearRect(0,0,68,68); g.drawImage(ic,0,0,68,68);
    document.getElementById('aName').textContent=t.id==='dragon'?'Dragão':t.role==='bandido'?'Bandido':t.role==='policial'?'Policial':t.race==='orc'?'Orc':t.prof==='mago'?'Mago':t.spawn==='human'?'Humano':K.label;
  }
  document.getElementById('aDesc').textContent=t.id==='dragon'?'Lendário · faz covil nas montanhas · caça animais grandes e cospe fogo':t.role==='bandido'?'Rouba cidadãos e se esconde nas florestas':t.role==='policial'?'Patrulha a vila e prende bandidos':t.prof==='mago'?'Lança bolas de fogo, apaga incêndios e enfrenta dragões no ar · surge nas cidades com Torre do Mago':t.race==='orc'?'Forte e sempre inimigo dos humanos':t.spawn==='human'?'Funda vilas e reinos':(locked?LEGENDS.find(L=>L.id===t.legend).needTxt:K.desc||'');
  let txt;
  if (t.id==='dragon'){ const n=dragons.filter(d=>d.alive).length; txt='No mundo agora: <b>'+n+'</b> de 2 · '+(n?plural(n,'covil','covis')+' nas montanhas':'nenhum covil'); }
  else if (t.role==='bandido'){ const bs=creatures.filter(c=>c.role==='bandido'); const hs=new Set(bs.map(b=>b.hide).filter(h=>h>=0)); txt='No mundo agora: <b>'+bs.length+'</b> · '+plural(hs.size,'esconderijo','esconderijos'); }
  else if (t.role==='policial'){ const ps=creatures.filter(c=>c.role==='policial'); const vs=new Set(ps.map(c=>c.village).filter(Boolean)); txt='No mundo agora: <b>'+ps.length+'</b> · em '+plural(vs.size,'vila','vilas'); }
  else if (t.prof==='mago'){ const ms=creatures.filter(c=>c.prof==='mago'&&c.alive), tw=buildings.filter(b=>b.type==='tower'&&!b.dead).length; txt='No mundo agora: <b>'+ms.length+'</b> · '+plural(tw,'torre de magia','torres de magia'); }
  else if (t.race==='orc'){ const n=creatures.filter(c=>c.race==='orc').length, k=kingdoms.filter(k=>k.race==='orc').length; txt='No mundo agora: <b>'+n+'</b> · '+plural(k,'clã','clãs'); }
  else if (t.spawn==='human'){ const n=creatures.filter(c=>c.kind==='human'&&!c.race).length, k=kingdoms.filter(k=>!k.race).length, v=villages.filter(v=>!v.kingdom.race).length; txt='No mundo agora: <b>'+n+'</b> · '+plural(k,'reino','reinos')+' e '+plural(v,'vila','vilas'); }
  else if (locked){ txt='<span style="color:#ff9a7a">Ainda bloqueado</span>'; }
  else { const list=creatures.filter(c=>c.kind===t.spawn&&c.alive), n=list.length;
    if (K.legend) txt=n?'Já está no mundo: <b>'+list[0].name+'</b>':'Ainda não está no mundo · só pode existir 1';
    else if (!n) txt='Nenhum no mundo agora';
    else if (K.solo) txt='No mundo agora: <b>'+n+'</b> · vivem sozinhos';
    else { const g=countGroups(list,6*S), G=GROUP[t.spawn]||['grupo','grupos']; txt='No mundo agora: <b>'+n+'</b> · em <b>'+g+'</b> '+(g===1?G[0]:G[1]); } }
  document.getElementById('aCount').innerHTML=txt;
}
const hpanelEl=document.getElementById('hpanel');
document.getElementById('sndBtn').onclick=()=>{ SND.toggle(); updateSndBtn(); };
document.getElementById('musBtn').onclick=()=>{ SND.toggleMusic(); updateSndBtn(); };
addEventListener('pointerdown',()=>SND.wake(),{capture:true});
updateSndBtn();
function renderHistory(){
  const b=document.getElementById('hBody');
  if (!chron.length){ b.innerHTML='<div class="hempty">Ainda não aconteceu nada de importante. A história do seu mundo vai aparecer aqui.</div>'; return; }
  let h='', last=null;
  for (let k=chron.length-1;k>=0;k--){ const e=chron[k]; if (e.y!==last){ h+='<div class="hyear">Ano '+e.y+'</div>'; last=e.y; } h+='<div class="hrow" style="border-left-color:'+e.color+'">'+e.txt+'</div>'; }
  b.innerHTML=h;
}
document.getElementById('bookBtn').onclick=()=>{ if (!dpanelEl.classList.contains('hidden')){ dpanelEl.classList.add('hidden'); document.getElementById('bookBtn').classList.remove('on'); return; } const open=hpanelEl.classList.toggle('hidden')===false; document.getElementById('bookBtn').classList.toggle('on',open); if (open){ cpanelEl.classList.add('hidden'); document.getElementById('countBtn').classList.remove('on'); document.body.classList.remove('topOpen'); renderHistory(); } };
const dpanelEl=document.getElementById('dpanel');
document.getElementById('hChal').onclick=()=>{ hpanelEl.classList.add('hidden'); dpanelEl.classList.remove('hidden'); renderChal(); };
document.getElementById('dBook').onclick=()=>{ dpanelEl.classList.add('hidden'); hpanelEl.classList.remove('hidden'); renderHistory(); };
document.getElementById('dClose').onclick=()=>{ dpanelEl.classList.add('hidden'); document.getElementById('bookBtn').classList.remove('on'); };
setInterval(chalTick,1000);
document.getElementById('hClose').onclick=()=>{ hpanelEl.classList.add('hidden'); document.getElementById('bookBtn').classList.remove('on'); };
const cpanelEl=document.getElementById('cpanel');
document.getElementById('countBtn').onclick=()=>{ cpanelEl.classList.toggle('hidden'); document.getElementById('countBtn').classList.toggle('on',!cpanelEl.classList.contains('hidden')); updateCounters(); };
document.getElementById('cClose').onclick=()=>{ cpanelEl.classList.add('hidden'); document.getElementById('countBtn').classList.remove('on'); updateCounters(); };
function updateCounters(){
  const open=!cpanelEl.classList.contains('hidden');
  if (open){ const top=document.querySelector('.bar').getBoundingClientRect().top; cpanelEl.style.maxHeight=Math.max(160,top-132)+'px'; }
  document.getElementById('events').style.display=open?'none':'';
  if (!open) return;
  const row=(e,l,n)=>'<div><span>'+e+' '+l+'</span><b>'+n+'</b></div>';
  let a=''; for (const k of ['sheep','cow','chicken','rabbit','cat','dog','wolf','fox','bear','monkey','snake','frog','treefrog','cricket','spider','fish','piranha','seal','crab','guaiamu']) a+=row(KINDS[k].emoji,TOOLS.find(t=>t.spawn===k).name,pop[k]);
  const Hs=creatures.filter(c=>c.kind==='human');
  const p=row('🧑','Humanos',Hs.filter(c=>!c.race).length)+row('👹','Orcs',Hs.filter(c=>c.race==='orc').length)+row('⚔️','Soldados',Hs.filter(c=>c.role==='soldado').length)+row('👮','Policiais',Hs.filter(c=>c.role==='policial').length)+row('🦹','Bandidos',Hs.filter(c=>c.role==='bandido').length)+row('⛓️','Presos',Hs.filter(c=>c.state==='preso').length)+row('🔮','Magos',Hs.filter(c=>c.prof==='mago').length)+row('🔨','Ferreiros',Hs.filter(c=>c.prof==='ferreiro').length)+row('🌿','Curandeiros',Hs.filter(c=>c.prof==='curandeiro').length)+row('🏹','Caçadores',Hs.filter(c=>c.prof==='cacador').length);
  let wars=0; for (const k of kingdoms) wars+=k.wars.size; wars/=2;
  const cv2=row('👑','Reinos',kingdoms.filter(k=>!k.race).length)+row('💀','Clãs orcs',kingdoms.filter(k=>k.race==='orc').length)+row('🏕️','Acampamentos',villages.filter(v=>v.level===1).length)+row('🏘️','Vilas',villages.filter(v=>v.level===2).length)+row('🏰','Cidades',villages.filter(v=>v.level===3).length)+row('🔥','Guerras',wars)+row('🛒','Caravanas',caravans.length)+row('⚓','Portos',buildings.filter(b=>b.type==='port').length)+row('⛵','Barcos',boats.length);
  const lg2=row('🐲','Dragões',dragons.filter(d=>d.alive).length+' de 2')+LEGENDS.map(L=>row(unlocked.has(L.id)?'✨':'🔒',L.name.split(' ')[0],unlocked.has(L.id)?(pop[L.id]?'vivo':'livre'):'bloqueado')).join('');
  document.getElementById('cBody').innerHTML='<div class="muted">Ano '+year+'</div><div class="csec">Animais</div><div class="cgrid">'+a+'</div><div class="csec">Pessoas</div><div class="cgrid">'+p+'</div><div class="csec">Civilizações</div><div class="cgrid">'+cv2+'</div><div class="csec">Lendários</div><div class="cgrid">'+lg2+'</div>';
}
let uiTimer=0;
// ---------- conteúdo especial: aviso, cronômetro de 4 minutos e Loja Divina ----------
function toolEmoji(t){ return t.spawn?(KINDS[t.spawn].emoji||'✨'):t.id==='dragon2'?'🐲':t.id==='volcano'?'🌋':t.id==='blackhole'?'🕳️':(t.ico||'✨'); }
function offerTool(t){ MM.offer(t.id,t.name,toolEmoji(t)); }
MM.onChange=()=>{ if (window.__uiReady) buildTools(); updateTrialChip(); if (menuOpen && !document.getElementById('mWorld').classList.contains('hidden')) buildWorldScreen(); };
MM.onUnlocked=(id,name,trial)=>{
  SND.play('pop');
  if (trial && /^cen_/.test(id)){ const k=CEN_IDS.find(c=>CEN[c].pack===id); if (k){ wChoice.kind=k; if (menuOpen) buildWorldScreen(); } showBanner('▶ '+name+' liberado!','Toque em Criar mundo nos próximos 4 minutos',true,3200); }
  else if (trial){ const t=TOOLS.find(x=>x.id===id); if (t){ tool=t; buildTools(); } showBanner('▶ '+name+' liberado!','Use à vontade por 4 minutos',true,3200); }
  else { showBanner('🛒 Obrigado!',name+' é seu para sempre',true,3400); celebrateFx(); }
  updateTrialChip();
};
function celebrateFx(){ try{ for (let k=0;k<30;k++) spawn('spark',camX+vw/zoom*(0.2+rnd()*0.6),camY+vh/zoom*(0.25+rnd()*0.4)); }catch(e){} }
const trialChip=document.getElementById('trialChip'); let trialPrev=new Set();
function updateTrialChip(){
  const L=MM.activeTrials().sort((a,b)=>a.left-b.left), now=new Set(L.map(x=>x.id));
  for (const id of trialPrev) if (!now.has(id) && !MM.has(id)){ const t=TOOLS.find(x=>x.id===id); flashHint('⏱ O tempo de '+(t?t.name:'')+' acabou. O que você criou continua no mundo.'); if (window.__uiReady) buildTools(); if (mouse.down && tool.id===id) mouse.down=false; }
  trialPrev=now;
  if (!L.length){ trialChip.classList.add('hidden'); return; }
  const s=Math.ceil(L[0].left/1000), t=TOOLS.find(x=>x.id===L[0].id);
  trialChip.textContent='⏱ '+String((s/60)|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+' · '+(t?t.name:'')+(L.length>1?' +'+(L.length-1):'');
  trialChip.classList.remove('hidden');
}
setInterval(updateTrialChip,500);
trialChip.onclick=()=>MM.openShop();
document.getElementById('shopBtn').onclick=()=>MM.openShop();
document.getElementById('mShop').onclick=()=>MM.openShop();
window.__uiReady=true;


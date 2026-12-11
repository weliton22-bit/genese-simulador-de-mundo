// Gênese — civilizacao.js (parte 5 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== CIVILIZAÇÕES: DESENHOS DAS CONSTRUÇÕES ==================
function lg(g,x0,y0,x1,y1,a,b){ const gr=g.createLinearGradient(x0,y0,x1,y1); gr.addColorStop(0,a); gr.addColorStop(1,b); return gr; }
function poly(g,pts){ g.beginPath(); g.moveTo(pts[0],pts[1]); for(let k=2;k<pts.length;k+=2) g.lineTo(pts[k],pts[k+1]); g.closePath(); g.fill(); }
function lines(g,col,w,segs){ g.strokeStyle=col; g.lineWidth=w; g.beginPath(); for(const s of segs){ g.moveTo(s[0],s[1]); g.lineTo(s[2],s[3]); } g.stroke(); }
const BSPR={
  tent: mk4(16,14,8,13,g=>{
    g.fillStyle=lg(g,2,3,14,13,'#f4e9cd','#a8926a'); poly(g,[1,13,8,2.5,15,13]);
    g.fillStyle='rgba(0,0,0,.2)'; poly(g,[8,2.5,15,13,10.5,13]);
    lines(g,'rgba(120,90,50,.5)',0.35,[[4,13,8,2.5],[12,13,8,2.5]]);
    g.fillStyle='#3b2a1c'; poly(g,[6.4,13,8,7.2,9.6,13]);
    lines(g,'#6b4a2a',0.6,[[8,2.5,8,0.6]]);
  }),
  house: mk4(20,19,10,18,g=>{
    g.fillStyle=lg(g,3,9,17,18,'#b07a44','#6a4222'); g.fillRect(3,9,14,9);
    lines(g,'rgba(55,32,14,.45)',0.35,[[3,11,17,11],[3,13,17,13],[3,15,17,15],[3,17,17,17]]);
    g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(12,9,5,9);
    g.fillStyle=lg(g,4,2,16,10,'#dcae58','#8a5f26'); poly(g,[0.8,10.4,10,1.6,19.2,10.4]);
    lines(g,'rgba(110,70,25,.55)',0.35,[[4,9.5,9,3],[8,10,11,3.5],[12,10,13.5,5],[15.5,10,15,7.4]]);
    g.fillStyle='rgba(0,0,0,.2)'; poly(g,[10,1.6,19.2,10.4,14,10.4]);
    g.fillStyle='#4a2c16'; g.fillRect(8.3,12.6,3.2,5.4); g.fillStyle='#d9a441'; g.fillRect(10.7,15.2,0.5,0.5);
    g.fillStyle='#ffdf8f'; g.fillRect(13.2,11.8,2.4,2.2); lines(g,'#4a2c16',0.4,[[14.4,11.8,14.4,14],[13.2,12.9,15.6,12.9]]);
  }),
  stonehouse: mk4(20,20,10,19,g=>{
    g.fillStyle=lg(g,3,9,17,19,'#d4cdc1','#857e74'); g.fillRect(3,9.5,14,9.5);
    for (let r=0;r<4;r++){ const y=10.8+r*2.3; lines(g,'rgba(70,64,58,.45)',0.3,[[3,y,17,y]]); for(let x=4+(r%2)*1.6;x<17;x+=3.2) lines(g,'rgba(70,64,58,.4)',0.3,[[x,y-2.3,x,y]]); }
    g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(12.5,9.5,4.5,9.5);
    g.fillStyle='#9a9288'; g.fillRect(13.6,2.6,2.6,5);
    g.fillStyle=lg(g,4,2,16,10,'#7f90a4','#3a4552'); poly(g,[0.8,10.6,10,1.8,19.2,10.6]);
    lines(g,'rgba(30,36,44,.5)',0.3,[[3.5,8.5,16.5,8.5],[5.6,6.5,14.4,6.5],[7.7,4.5,12.3,4.5]]);
    g.fillStyle='#3a2a1e'; g.fillRect(8.4,13.4,3.2,5.6); g.beginPath(); g.arc(10,13.4,1.6,Math.PI,0); g.fill();
    g.fillStyle='#ffdf8f'; g.fillRect(4.6,12.2,2.4,2.4); g.fillRect(13.2,12.2,2.4,2.4);
  }),
  hall: mk4(26,20,13,19,g=>{
    g.fillStyle=lg(g,2,9,24,19,'#b07a44','#6a4222'); g.fillRect(2,9.5,22,9.5);
    lines(g,'rgba(55,32,14,.45)',0.35,[[2,11.5,24,11.5],[2,13.5,24,13.5],[2,15.5,24,15.5],[2,17.5,24,17.5]]);
    g.fillStyle='#4f3018'; g.fillRect(2,9.5,1.2,9.5); g.fillRect(22.8,9.5,1.2,9.5); g.fillRect(12.4,9.5,1.2,3);
    g.fillStyle=lg(g,5,2,21,11,'#c9934a','#6e4720'); poly(g,[0,10.6,5,2.4,21,2.4,26,10.6]);
    lines(g,'rgba(90,55,20,.6)',0.35,[[3,9.8,6.5,3.4],[7,10.3,9,3],[11,10.3,12,3],[15,10.3,15,3],[19,10.3,18,3],[23,9.8,20,3.2]]);
    g.fillStyle='rgba(0,0,0,.18)'; poly(g,[21,2.4,26,10.6,19,10.6]);
    g.fillStyle='#43281a'; g.fillRect(11,13,4,6); g.fillStyle='#ffdf8f'; g.fillRect(5,12.6,2.6,2.4); g.fillRect(18.4,12.6,2.6,2.4);
  }),
  keep: mk4(26,32,13,31,g=>{
    const sg=lg(g,1,0,25,0,'#d8d1c5','#7c756b');
    g.fillStyle=sg; g.fillRect(1,19,24,12); for(let x=1;x<24;x+=3) g.fillRect(x,17.4,1.8,1.8);
    g.fillRect(7,7,12,24); for(let x=7;x<18.5;x+=2.7) g.fillRect(x,5,1.7,2.2);
    for (let y=9;y<31;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[7,y,19,y]]);
    for (let y=21;y<31;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[1,y,7,y],[19,y,25,y]]);
    g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(15,7,4,24); g.fillRect(21,19,4,12);
    g.fillStyle='#2b2320'; g.fillRect(10.5,25,5,6); g.beginPath(); g.arc(13,25,2.5,Math.PI,0); g.fill();
    g.fillStyle='#3a3330'; g.fillRect(12.2,10.5,1.6,3); g.fillRect(12.2,16.5,1.6,2.8); g.fillRect(3.5,22,1.4,2.4); g.fillRect(21,22,1.4,2.4);
  }),
  barracks: mk4(24,18,12,17,g=>{
    g.fillStyle=lg(g,2,8,22,17,'#c9c2b6','#7e776d'); g.fillRect(2,8,20,9);
    for (let y=10;y<17;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[2,y,22,y]]);
    g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(17,8,5,9);
    g.fillStyle=lg(g,4,2,20,9,'#b4503a','#6a2618'); poly(g,[0.4,8.8,4,2.4,20,2.4,23.6,8.8]);
    lines(g,'rgba(60,20,10,.45)',0.35,[[3,7,21,7],[4.4,5,19.6,5],[5.4,3.4,18.6,3.4]]);
    lines(g,'#5b4a3a',0.7,[[8.5,9.8,15.5,16.2],[15.5,9.8,8.5,16.2]]);
    g.fillStyle='#c8ccd2'; poly(g,[8.5,9.8,8.2,8.9,9.3,9.4]); poly(g,[15.5,9.8,15.8,8.9,14.7,9.4]);
    g.fillStyle='#3a2a1e'; g.fillRect(3.5,12.3,3,4.7);
  }),
  farm: mk4(16,16,0,0,g=>{
    g.fillStyle='#8a6a3e'; g.beginPath(); g.roundRect(0.6,0.6,14.8,14.8,2); g.fill();
    for (let r=0;r<5;r++){
      const y=2.6+r*2.8;
      g.fillStyle='rgba(60,40,20,.35)'; g.fillRect(1.2,y+0.8,13.6,0.7);
      for (let x=1.8;x<14.5;x+=1.15){ const hh=1.6+((x*7+r*3)%1.1);
        g.strokeStyle='#9aa23c'; g.lineWidth=0.35; g.beginPath(); g.moveTo(x,y+1); g.lineTo(x+0.2,y+1-hh); g.stroke();
        g.fillStyle=(r+Math.floor(x))%3?'#e8c45a':'#d4a93e'; ell(g,x+0.25,y+0.9-hh,0.42,0.75,0.2); }
    }
  }),
};
const ORC_LABEL={fire:'Fogueira do clã',hall:'Salão do clã',keep:'Fortaleza de estacas',tent:'Tenda de couro',house:'Cabana de madeira e ossos',stonehouse:'Casa longa orc',farm:'Plantação',barracks:'Arena de guerra',forge:'Forja de guerra',tower:'Totem do xamã'};
const blabel=(t,KG)=>KG&&KG.race==='orc'?ORC_LABEL[t]:BDEF[t].label;
function bone(g,x0,y0,x1,y1,w){ g.strokeStyle='#efe6cc'; g.lineWidth=w; g.lineCap='round'; g.beginPath(); g.moveTo(x0,y0); g.lineTo(x1,y1); g.stroke(); g.fillStyle='#efe6cc'; ell(g,x0,y0,w*0.9,w*0.9); ell(g,x1,y1,w*0.9,w*0.9); }
function skull(g,x,y,r){ g.fillStyle='#efe6cc'; ell(g,x,y,r,r*0.9); g.fillRect(x-r*0.55,y+r*0.5,r*1.1,r*0.6); g.fillStyle='#2a2018'; ell(g,x-r*0.4,y,r*0.28,r*0.3); ell(g,x+r*0.4,y,r*0.28,r*0.3); }
function logWall(g,x0,y0,x1,y1,c1,c2){ for (let x=x0;x<x1;x+=1.6){ g.fillStyle=((x-x0)/1.6|0)%2?c1:c2; g.fillRect(x,y0,1.6,y1-y0); } g.fillStyle='rgba(0,0,0,.2)'; g.fillRect(x0,y1-1,x1-x0,1); }
const BSPR_ORC={
  tent: mk4(16,15,8,14,g=>{
    bone(g,8,3,3.5,0.6,0.55); bone(g,8,3,12.5,0.6,0.55);
    g.fillStyle=lg(g,2,3,14,14,'#9a7048','#4e3420'); poly(g,[1,14,8,3,15,14]);
    g.fillStyle='rgba(0,0,0,.25)'; poly(g,[8,3,15,14,10.5,14]);
    lines(g,'rgba(40,24,12,.6)',0.4,[[4,12,6,9],[10,9,12,12],[5.5,13.5,8,11]]);
    g.fillStyle='#21160e'; poly(g,[6.3,14,8,8.6,9.7,14]); skull(g,8,6.4,1.2);
  }),
  house: mk4(20,19,10,18,g=>{
    logWall(g,3,9.5,17,18,'#6b4a2a','#5a3c22');
    g.fillStyle=lg(g,3,2,17,11,'#6e5a34','#3a2c18'); g.beginPath(); g.moveTo(0.8,10.6); g.quadraticCurveTo(10,-1,19.2,10.6); g.fill();
    lines(g,'rgba(30,20,8,.5)',0.35,[[4,9.6,8,3.6],[8,10,10,2.6],[12,10,12,3],[16,9.6,13.5,4]]);
    g.fillStyle='#1e140c'; g.fillRect(8.4,12.8,3.2,5.2);
    bone(g,7.4,18,9.6,11.6,0.55); bone(g,12.6,18,10.4,11.6,0.55); skull(g,10,10.6,1.3);
  }),
  stonehouse: mk4(24,19,12,18,g=>{
    g.fillStyle='#8d877f'; g.fillRect(2,15,20,3.5); for(let x=2.5;x<22;x+=2.4){ g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(x,15,0.3,3.5); }
    logWall(g,2,9,22,15,'#6b4a2a','#583a20');
    g.fillStyle=lg(g,2,2,22,10,'#5e4a2c','#30230f'); poly(g,[0.5,10,5,3,19,3,23.5,10]);
    g.fillStyle='#1e140c'; g.fillRect(10.4,12,3.2,6.5);
    for (const x of [3.2,20.8]){ g.strokeStyle='#efe6cc'; g.lineWidth=0.8; g.beginPath(); g.moveTo(x,3.4); g.quadraticCurveTo(x+(x<12?-2:2),0.8,x+(x<12?-0.6:0.6),-0.4); g.stroke(); }
    skull(g,12,7,1.4);
  }),
  hall: mk4(28,22,14,21,g=>{
    logWall(g,2,10,26,21,'#704c2a','#5a3c20');
    g.fillStyle=lg(g,2,1,26,12,'#6a5430','#33250f'); poly(g,[0,11,6,2.5,22,2.5,28,11]);
    for (let x=4;x<26;x+=3.4) bone(g,x,2.8,x-0.8,0.8,0.45);
    g.fillStyle='#1c120a'; g.fillRect(11.6,14.4,4.8,6.6);
    g.strokeStyle='#efe6cc'; g.lineWidth=1.1; g.beginPath(); g.moveTo(10.6,21); g.quadraticCurveTo(10.2,12.6,14,12.4); g.moveTo(17.4,21); g.quadraticCurveTo(17.8,12.6,14,12.4); g.stroke();
    skull(g,6,14.5,1.3); skull(g,22,14.5,1.3);
  }),
  keep: mk4(30,30,15,29,g=>{
    for (let x=1;x<29;x+=2.2){ const h=14+((x*7)%3); g.fillStyle=((x/2.2)|0)%2?'#6b4a2a':'#5a3c22'; g.fillRect(x,29-h,2.2,h); g.beginPath(); g.moveTo(x,29-h); g.lineTo(x+1.1,27-h); g.lineTo(x+2.2,29-h); g.fill(); }
    g.fillStyle='#4e3420'; g.fillRect(10,5,10,18); g.fillStyle=lg(g,9,0,21,6,'#6a5430','#33250f'); poly(g,[8.4,6,15,0.4,21.6,6]);
    g.fillStyle='#1c120a'; g.fillRect(12.6,23,4.8,6); g.fillRect(14,9,2,3);
    for (const x of [3.5,26.5]){ g.strokeStyle='#5a3c22'; g.lineWidth=0.7; g.beginPath(); g.moveTo(x,29); g.lineTo(x,9); g.stroke(); skull(g,x,8.4,1.2); }
  }),
  barracks: mk4(24,16,12,15,g=>{
    g.fillStyle='#7a6040'; ell(g,12,11,10.5,4.2); g.fillStyle='#5e4a30'; ell(g,12,11,8,3);
    for (let a=0;a<Math.PI*2;a+=0.5){ const x=12+Math.cos(a)*10.5, y=11+Math.sin(a)*4.2; g.fillStyle='#5a3c22'; g.fillRect(x-0.5,y-4,1,4); g.beginPath(); g.moveTo(x-0.5,y-4); g.lineTo(x,y-5.2); g.lineTo(x+0.5,y-4); g.fill(); }
    lines(g,'#4a3220',0.8,[[6,13,10,4],[18,13,14,4]]);
    g.fillStyle='#b9bec4'; poly(g,[10,4,11.8,3.2,11,5.6]); poly(g,[14,4,12.2,3.2,13,5.6]);
    skull(g,12,8.4,1.4);
  }),
};
function glowTex(rgb){ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); const gr=g.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba('+rgb+',1)'); gr.addColorStop(0.35,'rgba('+rgb+',.45)'); gr.addColorStop(1,'rgba('+rgb+',0)'); g.fillStyle=gr; g.fillRect(0,0,64,64); return c; }
FX.magicGlow=glowTex('170,120,255'); FX.greenGlow=glowTex('120,255,80'); FX.healGlow=glowTex('120,255,140');
BSPR.castle=mk4(36,40,18,39,g=>{
  const st=lg(g,0,0,36,0,'#e2dbcf','#7a7369'), sh='rgba(0,0,0,.2)';
  // muralha da frente
  g.fillStyle=st; g.fillRect(4,25,28,14); for (let x=4;x<31;x+=3) g.fillRect(x,23.2,1.9,1.9);
  for (let y=27;y<39;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[4,y,32,y]]);
  // torre central
  g.fillStyle=st; g.fillRect(11,9,14,30); for (let x=11;x<24.5;x+=2.8) g.fillRect(x,6.8,1.8,2.3);
  for (let y=11;y<39;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[11,y,25,y]]);
  g.fillStyle=sh; g.fillRect(21,9,4,30);
  // torres dos lados com telhado em ponta
  for (const tx of [0,28]){ g.fillStyle=st; g.fillRect(tx,14,8,25); for (let y=16;y<39;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[tx,y,tx+8,y]]);
    g.fillStyle=sh; g.fillRect(tx+5.5,14,2.5,25);
    g.fillStyle=lg(g,tx,4,tx+8,14,'#6f86a8','#2f3d55'); poly(g,[tx-1,14.6,tx+4,3,tx+9,14.6]);
    g.fillStyle='rgba(0,0,0,.25)'; poly(g,[tx+4,3,tx+9,14.6,tx+5.5,14.6]);
    g.fillStyle='#2b2320'; g.fillRect(tx+3.2,19,1.6,3); g.fillRect(tx+3.2,27,1.6,3); }
  // telhado da torre central
  g.fillStyle=lg(g,14,0,22,8,'#7d95b8','#34445e'); poly(g,[13.5,7.2,18,0.4,22.5,7.2]);
  // portão e janelas
  g.fillStyle='#2b2320'; g.fillRect(15,31,6,8); g.beginPath(); g.arc(18,31,3,Math.PI,0); g.fill();
  lines(g,'#6b5a3a',0.35,[[16.2,29,16.2,39],[18,28.2,18,39],[19.8,29,19.8,39]]);
  g.fillStyle='#ffdf8f'; g.fillRect(14,14,2,3); g.fillRect(20,14,2,3); g.fillRect(17.2,20,1.6,3);
});
BSPR.forge=mk4(22,18,11,17,g=>{
  g.fillStyle=lg(g,2,8,20,17,'#b9b1a4','#6e675d'); g.fillRect(2,8,18,9);
  for (let y=10;y<17;y+=2.3) lines(g,'rgba(60,55,50,.35)',0.3,[[2,y,20,y]]);
  g.fillStyle='#6a6058'; g.fillRect(15,1,3.4,8); g.fillStyle='#4a423c'; g.fillRect(14.6,0.6,4.2,1.2);
  g.fillStyle=lg(g,2,3,20,9,'#7a5232','#4a2f1c'); poly(g,[0.6,8.8,3.6,4,16,4,21.4,8.8]);
  lines(g,'rgba(40,25,15,.45)',0.35,[[2.4,7,20,7],[3.4,5.4,18.6,5.4]]);
  g.fillStyle='#2a1a12'; g.fillRect(4,11,6,6); g.fillStyle='#ff8a2a'; g.fillRect(4.6,13.4,4.8,3.6); g.fillStyle='#ffd35a'; g.fillRect(5.6,14.6,2.8,2.4);
  g.fillStyle='#3a3a40'; g.fillRect(12,13.2,5,1.4); g.fillRect(13.4,14.6,2.2,2.4); g.fillRect(12.6,16.6,3.8,0.6);
});
BSPR.port=mk4(20,15,10,14,g=>{
  g.fillStyle=lg(g,3,5,17,14,'#a87a4c','#6a4a2c'); g.fillRect(3,6,13,8);
  for (let x=4.5;x<16;x+=2.2) lines(g,'rgba(50,30,15,.45)',0.3,[[x,6,x,14]]);
  g.fillStyle=lg(g,2,1,17,7,'#5a7a8a','#3a5260'); poly(g,[1.6,6.6,5,1.6,14.4,1.6,17.6,6.6]);
  lines(g,'rgba(20,35,45,.5)',0.35,[[3,5,16.4,5],[4,3.3,15.2,3.3]]);
  g.fillStyle='#3a2414'; g.fillRect(8.2,9.4,3,4.6);
  g.fillStyle='#7a5230'; ell(g,17.6,12.4,1.9,2.2); g.fillStyle='#5a3a20'; g.fillRect(15.8,11.2,3.6,0.5); g.fillRect(15.8,13.2,3.6,0.5);
  g.strokeStyle='rgba(230,220,190,.75)'; g.lineWidth=0.25; for (let k=0;k<4;k++){ g.beginPath(); g.moveTo(3.4+k*1.2,6.8); g.lineTo(3.4+k*1.2,11.4); g.stroke(); } for (let k=0;k<4;k++){ g.beginPath(); g.moveTo(3.2,7.6+k*1.2); g.lineTo(7.4,7.6+k*1.2); g.stroke(); }
});
// ruínas (pedra quebrada com musgo)
const RUIN_SPR=(()=>{
  const st=(g,x,y,w,h,c1,c2)=>{ g.fillStyle=lg(g,x,y,x,y+h,c1,c2); g.fillRect(x,y,w,h); g.fillStyle='rgba(255,255,255,.12)'; g.fillRect(x,y,w,0.5); };
  const moss=(g,pts)=>{ g.fillStyle='rgba(92,140,60,.85)'; for (const [x,y,r] of pts) ell(g,x,y,r,r*0.55); g.fillStyle='rgba(130,180,80,.7)'; for (const [x,y,r] of pts) ell(g,x-0.3,y-0.3,r*0.5,r*0.3); };
  const rubble=(g,cx,cy,n)=>{ for (let k=0;k<n;k++){ const a=k*2.4, d=1.5+(k%3)*1.4; g.fillStyle=k%2?'#8d867c':'#a39b8f'; ell(g,cx+Math.cos(a)*d*1.6,cy+Math.sin(a)*d*0.5,0.9+(k%3)*0.35,0.6+(k%2)*0.25); } };
  const A=mk4(20,18,10,17,g=>{ // parede quebrada
    g.fillStyle='rgba(0,0,0,.22)'; ell(g,10,16.4,8,1.6);
    st(g,4,8,3.2,8.4,'#b3aa9c','#7d766c'); st(g,7.2,10.5,3,5.9,'#aaa194','#78716a'); st(g,10.2,12.6,3.2,3.8,'#a59c8f','#746d65');
    g.fillStyle='#4a453f'; g.fillRect(5,10.5,1.4,2.2);
    rubble(g,13.5,15.6,6); moss(g,[[5.6,8.3,1.3],[8.4,10.8,1],[4.6,15.6,1.4],[12,13,0.9]]);
  });
  const B=mk4(20,18,10,17,g=>{ // colunas caídas
    g.fillStyle='rgba(0,0,0,.22)'; ell(g,10,16.4,8.5,1.6);
    st(g,5,5,2.6,11.4,'#d0c8b8','#8f887c'); g.fillStyle='#e2dacb'; g.fillRect(4.3,4.4,4,1.2);
    g.save(); g.translate(12,15); g.rotate(-0.12); st(g,-1,-2.2,8,2.4,'#c6bead','#8a8377'); g.restore();
    st(g,9.5,10.5,2.4,5.6,'#c8c0b0','#8c857a');
    rubble(g,8,16,5); moss(g,[[6.2,6,1],[10.6,10.8,0.9],[15,13.4,1.1],[4,16,1.2]]);
  });
  const C=mk4(20,18,10,17,g=>{ // monte de pedras e viga queimada
    g.fillStyle='rgba(0,0,0,.22)'; ell(g,10,16.2,8,1.5);
    g.save(); g.translate(10,13); g.rotate(-0.5); g.fillStyle='#3a2a1e'; g.fillRect(-5,-0.8,10,1.6); g.restore();
    rubble(g,10,14.6,11); st(g,6,11.5,2.6,3.6,'#aaa194','#78716a');
    moss(g,[[7,11.8,1],[12.5,15,1.3],[4.6,15.4,1]]);
  });
  const T=mk4(26,28,13,27,g=>{ // torre central em ruínas
    g.fillStyle='rgba(0,0,0,.25)'; ell(g,13,26.2,11,2.2);
    st(g,6,9,14,17.4,'#b8af9f','#7a7368');
    g.fillStyle='#000'; g.globalCompositeOperation='destination-out'; g.beginPath(); g.moveTo(12,9); g.lineTo(15,13.5); g.lineTo(17,10.5); g.lineTo(20,15); g.lineTo(20,8); g.lineTo(12,8); g.fill(); g.globalCompositeOperation='source-over';
    g.fillStyle='#d6cebf'; g.fillRect(5.4,8.4,6.8,1.3);
    for (const [x,y] of [[8,12],[14,17],[9,20]]){ g.fillStyle='#3e3a35'; g.beginPath(); g.moveTo(x,y+3); g.lineTo(x,y+1); g.arc(x+1,y+1,1,Math.PI,0); g.lineTo(x+2,y+3); g.fill(); }
    g.strokeStyle='rgba(50,45,40,.6)'; g.lineWidth=0.35; g.beginPath(); g.moveTo(15,13.5); g.lineTo(13.2,18); g.lineTo(14.6,22); g.stroke();
    rubble(g,19,25.4,8); rubble(g,6,25.6,5);
    moss(g,[[7,9.4,1.4],[11,25,1.8],[18,22,1.2],[20.5,15.6,1]]);
  });
  return [A,B,C,T];
})();
// casa de tijolos (Era Industrial)
BSPR.brick=mk4(20,22,10,21,g=>{
  g.fillStyle=lg(g,3,10,17,21,'#c0583a','#7a2e1e'); g.fillRect(3,11,14,10);
  for (let r=0;r<4;r++){ const y=12.6+r*2.2; lines(g,'rgba(240,210,190,.35)',0.25,[[3,y,17,y]]); for(let x=4+(r%2)*1.5;x<17;x+=3) lines(g,'rgba(240,210,190,.28)',0.25,[[x,y-2.2,x,y]]); }
  g.fillStyle='rgba(0,0,0,.2)'; g.fillRect(12.5,11,4.5,10);
  g.fillStyle=lg(g,3,4,17,12,'#5a5e68','#33363e'); poly(g,[1.6,11.6,10,4.4,18.4,11.6]);
  g.fillStyle='#6a3a2a'; g.fillRect(13.6,2,2.4,6); g.fillStyle='#3a2a22'; g.fillRect(13.3,1.4,3,1);
  g.fillStyle='#3a2418'; g.fillRect(8.4,15.4,3.2,5.6);
  g.fillStyle='#ffe2a0'; g.fillRect(4.6,13.4,2.6,2.4); g.fillRect(13,13.4,2.6,2.4);
});
// prédio urbano (Era Moderna)
BSPR.apart=mk4(18,30,9,29,g=>{
  g.fillStyle=lg(g,3,0,15,0,'#e2e4e8','#9aa0aa'); g.fillRect(3,4,12,25);
  g.fillStyle='rgba(0,0,0,.16)'; g.fillRect(11,4,4,25);
  g.fillStyle='#6a707a'; g.fillRect(2.4,3,13.2,1.6);
  for (let r=0;r<6;r++) for (let k=0;k<3;k++){ const lit=((r*7+k*3)%5)<2; g.fillStyle=lit?'#ffe9a8':'#5a7a9a'; g.fillRect(4.2+k*3.6,6+r*3.6,2.2,2.2); }
  g.fillStyle='#2a3038'; g.fillRect(7.4,25,3.2,4);
  g.strokeStyle='#8a9098'; g.lineWidth=0.4; g.beginPath(); g.moveTo(12,3); g.lineTo(12,0.4); g.stroke();
});
// arranha-céu tecnológico (Era Futurista)
BSPR.sky=mk4(20,46,10,45,g=>{
  g.fillStyle=lg(g,3,0,17,0,'#2a3a5a','#101828'); poly(g,[4,45,5,6,10,0.6,15,6,16,45]);
  g.fillStyle='rgba(120,200,255,.18)'; poly(g,[5,45,6,7,10,2,10,45]);
  for (let y=9;y<44;y+=3.2){ g.fillStyle=(y|0)%2?'rgba(80,240,255,.75)':'rgba(255,80,220,.55)'; g.fillRect(5.6,y,8.8,0.6); }
  g.fillStyle='#4ff0ff'; g.fillRect(9.6,0,0.8,3); ell(g,10,0.4,0.9,0.9);
  g.fillStyle='#1a2030'; g.fillRect(8,40.5,4,4.5); g.fillStyle='rgba(80,240,255,.8)'; g.fillRect(8,40.5,4,0.6);
});
// fábrica com chaminés (Era Industrial)
BSPR.factory=mk4(28,26,14,25,g=>{
  g.fillStyle='#7a3a28'; g.fillRect(19,1,3,14); g.fillRect(23.4,4,2.6,11); g.fillStyle='#4a2a20'; g.fillRect(18.6,0.6,3.8,1.2); g.fillRect(23,3.6,3.4,1.1);
  g.fillStyle=lg(g,2,12,26,25,'#b8543a','#6a2a1c'); g.fillRect(2,13,24,12);
  g.fillStyle='#4a4e58'; for (let k=0;k<4;k++) poly(g,[2+k*6,13,2+k*6,8.4,8+k*6,13]);
  g.fillStyle='rgba(180,220,255,.5)'; for (let k=0;k<4;k++) poly(g,[2.6+k*6,12.4,2.6+k*6,9.6,6.2+k*6,12.4]);
  g.fillStyle='rgba(0,0,0,.2)'; g.fillRect(20,13,6,12);
  g.fillStyle='#ffd27a'; for (let k=0;k<5;k++) g.fillRect(3.6+k*4.4,16,2.4,2.4);
  g.fillStyle='#2e2420'; g.fillRect(11,19.6,5,5.4);
});
BSPR.tower=mk4(18,36,9,35,g=>{
  g.fillStyle=lg(g,3,0,15,0,'#d6cfe0','#7a7088'); g.fillRect(3.5,12,11,23);
  for (let y=14;y<35;y+=2.3) lines(g,'rgba(60,50,70,.35)',0.3,[[3.5,y,14.5,y]]);
  g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(11.5,12,3,23);
  g.fillStyle='#8a7aa0'; g.fillRect(2.6,11,12.8,2);
  g.fillStyle=lg(g,2,1,16,12,'#7a4ac8','#3a1a6a'); poly(g,[1.6,11.4,9,0.4,16.4,11.4]);
  g.fillStyle='rgba(255,255,255,.18)'; poly(g,[9,0.4,5,11.4,7,11.4]);
  g.fillStyle='#2a2030'; g.fillRect(7,28,4,7); g.beginPath(); g.arc(9,28,2,Math.PI,0); g.fill();
  g.fillStyle='#b8f0ff'; g.fillRect(8.2,16,1.6,2.6); g.fillRect(5.2,21.5,1.4,2.2); g.fillRect(11.4,21.5,1.4,2.2);
  g.fillStyle='#f2d23a'; ell(g,9,0.6,0.7,0.7);
});
BSPR_ORC.tower=mk4(18,30,9,29,g=>{
  g.fillStyle='#6a4a2a'; g.fillRect(7.6,2,2.8,27);
  for (let k=0;k<3;k++){ g.fillStyle=['#5e8a3a','#a8402a','#e0c060'][k]; g.fillRect(6.4,4+k*6,5.2,4.4); g.fillStyle='#1a1a1a'; g.fillRect(7.4,5.4+k*6,1,1); g.fillRect(9.6,5.4+k*6,1,1); }
  skull(g,9,2,2);
  g.fillStyle='#7a6040'; poly(g,[1,29,4.5,18,13.5,18,17,29]); g.fillStyle='#5a4028'; g.fillRect(7,23,4,6);
  bone(g,2,18,6,15,0.5); bone(g,16,18,12,15,0.5);
});
const FLAME=FX.flame;

// ================== CIVILIZAÇÕES: REINOS E VILAS ==================
const KCOLORS=['#e0483a','#3a7bd5','#f2c230','#9b4fd1','#2fb39a','#f07a2a','#e85d9e','#7da83a','#f4f4f0','#30343c'];
const BDEF={
  fire:{hp:80,cap:0,label:'Fogueira'}, hall:{hp:220,cap:4,label:'Casa grande'}, keep:{hp:420,cap:6,label:'Fortaleza'}, castle:{hp:750,cap:10,label:'Castelo da capital'},
  tent:{hp:30,cap:2,label:'Tenda'}, house:{hp:70,cap:4,label:'Casa de madeira'}, stonehouse:{hp:140,cap:6,label:'Casa de pedra'},
  farm:{hp:25,cap:0,label:'Plantação de trigo'}, barracks:{hp:180,cap:2,label:'Quartel'},
  forge:{hp:150,cap:0,label:'Forja'}, factory:{hp:260,cap:0,label:'Fábrica'}, tower:{hp:260,cap:1,label:'Torre do Mago'}, port:{hp:130,cap:0,label:'Porto'},
};
const CENTER_BY_LEVEL=[null,'fire','hall','keep'];
// eras de tecnologia de cada reino (pontos de conhecimento)
const TECH=[{n:'Tribal',ico:'🔥',need:0},{n:'Medieval',ico:'🏰',need:150},{n:'Industrial',ico:'🏭',need:1200},{n:'Moderna',ico:'💡',need:3500},{n:'Futurista',ico:'🛸',need:7000}];
const TECH_MSG=['','entrou na Era Medieval: casas de pedra, muralhas e forjas','entrou na Era Industrial: tijolos, fábricas, estradas de pedra, barcos a motor e armas de fogo','entrou na Era Moderna: prédios, postes de luz e armas modernas','entrou na Era Futurista: arranha-céus de neon, escudos de energia, lasers e drones'];
function techTick(){
  for (const KG of kingdoms){ if (!KG.alive) continue;
    const vs=villages.filter(v=>v.kingdom===KG&&v.alive); if (!vs.length) continue;
    let g=0, city=false; for (const v of vs){ g+=v.pop*0.02+v.level*0.04; if (v.level>=3) city=true; for (const b of v.buildings){ if (b.type==='forge') g+=0.08; else if (b.type==='tower') g+=0.12; else if (b.type==='factory') g+=0.15; } }
    g+=0.1*Math.max(0,vs.length-3);   // reino grande troca ideias entre as vilas e aprende mais rápido
    KG.know=(KG.know||0)+g*1.3*(KG.fav?1.5:1)*(KG.race==='orc'?0.7:1)*(LAWS.tecnologia===false?0:1);
    let t=KG.tech||0;
    while (t<4 && KG.know>=TECH[t+1].need && (t+1<2 || city)) t++;
    if (t===0 && city) t=1;
    if (t>(KG.tech||0)){ KG.tech=t; logEvent(TECH[t].ico+' O '+KG.name+' '+TECH_MSG[t]+'!', KG.color); for (const v of vs){ rebuildRoads(v); celebrate(v); }
      if (gameStarted) showBanner(TECH[t].ico+' Era '+TECH[t].n, 'O '+KG.name+' entrou em uma nova era', KG.fav); }
  }
}
const RADIUS_BY_LEVEL=[0,5,7,9];
const MAX_VILLAGES=Math.max(18,Math.round(W*H/1250));
// raio do território: nível + população + idade da vila
function vRad(v){ return RADIUS_BY_LEVEL[Math.min(3,v.level)]+(v.capital?2:0)+Math.min(6,Math.floor(v.pop/10))+Math.min(3,Math.floor((year-(v.born||year))/25)); }
const LEVEL_TXT=['','Nível 1 · acampamento','Nível 2 · vila','Nível 3 · cidade'];
let kingdoms=[], villages=[], buildings=[], nextKid=1, nextVid=1, selectedVillage=null;
const vById=new Map();
const owner=new Int16Array(W*H);
const bAt=new Array(W*H).fill(null);
const terr=document.createElement('canvas'); terr.width=W*4; terr.height=H*4; const tctx=terr.getContext('2d');
const terrTmp=document.createElement('canvas'); terrTmp.width=W*4; terrTmp.height=H*4; const ttctx=terrTmp.getContext('2d');
let terrDirty=true, civTimer=0, terrTimer=0;
function hexRgb(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; }
const kOf=c=>(c.village&&c.village.alive)?c.village.kingdom:null;
function villageName(){ return syl(2)+['ia','or','ano','el','um','ara','ina','ur'][(rnd()*8)|0]; }

function canFound(c){
  if (villages.length>=MAX_VILLAGES) return false;
  const i=cellOf(c.x,c.y); if (i<0||owner[i]) return false;
  const t=type[i]; if (!(isGrassy(t)||t===SAND||t===FOREST)) return false;
  const cx=i%W, cy=(i/W)|0;
  if (cx<4||cy<4||cx>W-5||cy>H-5) return false;
  for (const v of villages) if (Math.hypot(v.cx-cx,v.cy-cy)<15) return false;
  let land=0; for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const tt=T_(cx+dx,cy+dy); if(isGrassy(tt)||tt===SAND||tt===FOREST||tt===BURNT) land++; }
  if (land<40) return false;
  return findCell(c,t=>t===FOREST,7)>=0;
}
function roomOrFood(v){ return v.pop<v.cap || (v.food>=v.pop*1.5 && v.pop<v.cap+(v.kingdom.fav?20:12)); }
function newKingdom(race,vname,founder){
  const color=KCOLORS.find(col=>!kingdoms.some(k=>k.color===col)) || KCOLORS[(rnd()*KCOLORS.length)|0];
  const KG={id:nextKid++, race, name:(race==='orc'?'Clã ':'Reino de ')+vname, color, rgb:hexRgb(color), rel:{}, wars:new Set(), warYears:{}, aggr:0.5+rnd(), alive:true, founded:year, founder};
  for (const o of kingdoms){ KG.rel[o.id]=o.race!==KG.race?-60:25+rnd()*20; o.rel[KG.id]=KG.rel[o.id]; }
  kingdoms.push(KG); return KG;
}
function foundVillage(c){
  const i=cellOf(c.x,c.y), cx=i%W, cy=(i/W)|0;
  const home=c.homeK && c.homeK.alive ? c.homeK : null; c.homeK=null;
  if (home){
    let vn; for (let k=0;k<20;k++){ vn=c.race==='orc'?orcName().split(' ')[0]:villageName(); if (!villages.some(o=>o.name===vn)) break; }
    const v={id:nextVid++, born:year, name:vn, kingdom:home, cx, cy, level:1, wood:6, stone:0, food:10, buildings:[], plan:null, pop:0, cap:0, alive:true, army:null, roads:[], colony:true};
    villages.push(v); vById.set(v.id,v); recomputeTerritory();
    v.center=addBuilding(v,'fire',i); const s2=findBuildSpot(v,'tent'); if (s2>=0) addBuilding(v,'tent',s2);
    c.village=v; c.job=null;
    for (const o of creatures) if (o.kind==='human'&&o.alive&&!o.village&&o.homeK===home&&dist(o,c)<12*S){ o.village=v; o.homeK=null; o.settler=0; }
    for (const o of creatures) if (o.policeAgain && o.village===v){ o.policeAgain=false; setRole(o,'policial'); }
    logEvent('🏘️ Colonos do '+home.name+' fundaram a nova vila de '+vn, home.color);
    return;
  }
  let vname; for (let k=0;k<20;k++){ vname=c.race==='orc'?orcName().split(' ')[0]:villageName(); if (!villages.some(o=>o.name===vname)&&!kingdoms.some(o=>o.name.endsWith(' '+vname))) break; }
  const KG=newKingdom(c.race,vname,c.name), color=KG.color;
  const v={id:nextVid++, born:year, name:vname, kingdom:KG, cx, cy, level:1, wood:4, stone:0, food:8, buildings:[], plan:null, pop:0, cap:0, alive:true, army:null, roads:[]};
  villages.push(v); vById.set(v.id,v);
  recomputeTerritory();
  v.center=addBuilding(v,'fire',i);
  const s=findBuildSpot(v,'tent'); if (s>=0) addBuilding(v,'tent',s);
  c.village=v; c.job=null;
  for (const o of creatures) if (o.kind==='human'&&o.alive&&!o.village&&o.race===c.race&&o.role!=='bandido'&&o.state!=='preso'&&dist(o,c)<12*S) o.village=v;
  for (const o of creatures) if (o.policeAgain && o.village===v){ o.policeAgain=false; setRole(o,'policial'); }
  logEvent(`🏕️ ${c.name} fundou o ${KG.name}`, color);
}
function addBuilding(v,t,i){
  const b={type:t,i,x:i%W,y:(i/W)|0,v,hp:BDEF[t].hp,maxHp:BDEF[t].hp,dead:false};
  const ru=ruinAt.get(i); if (ru){ removeRuin(ru); v.stone+=3; }
  if (type[i]===FOREST) setType(i,GRASS);
  buildings.push(b); v.buildings.push(b); bAt[i]=b;
  if (v.level>=3) rebuildRoads(v);
  return b;
}
function destroyBuilding(b,byK){
  if (b.dead) return; b.dead=true;
  const v=b.v;
  if (bAt[b.i]===b) bAt[b.i]=null;
  let k=buildings.indexOf(b); if (k>=0) buildings.splice(k,1);
  k=v.buildings.indexOf(b); if (k>=0) v.buildings.splice(k,1);
  const px=(b.x+0.5)*S, py=(b.y+0.6)*S;
  for (let q=0;q<14;q++) spawn('smoke',px+(rnd()-.5)*S,py-rnd()*S,{s:(3+rnd()*3)*U});
  for (let q=0;q<8;q++) spawn('debris',px,py);
  if (v.plan && v.plan.up===b) v.plan=null;
  if (b===v.center){
    if (byK && byK!==v.kingdom && byK.race!==v.kingdom.race){
      const lootV=villages.find(o=>o.kingdom===byK); if (lootV){ lootV.food+=Math.floor(v.food); lootV.wood+=Math.floor(v.wood); lootV.stone+=Math.floor(v.stone); }
      logEvent(byK.race==='orc'?`🔥 Os orcs do ${byK.name} saquearam e destruíram ${v.name}!`:`🔥 O ${byK.name} destruiu o acampamento orc ${v.name}`, byK.color);
      for (const o of [...v.buildings]) if (o!==b && rnd()<0.7){ if (o.type!=='farm' && o.type!=='fire'){ v._site=v._site||makeSite(v); toRuin(o.i,v._site,false); } o.dead=true; if (bAt[o.i]===o) bAt[o.i]=null; const k2=buildings.indexOf(o); if (k2>=0) buildings.splice(k2,1); if (fire && rnd()<0.6) ignite(o.i); }
      fallVillage(v);
    }
    else if (byK && byK!==v.kingdom) conquer(v,byK); else fallVillage(v);
  }
  else if (v.level>=3) rebuildRoads(v);
}
function conquer(v,KG){
  const old=v.kingdom;
  v.kingdom=KG; v.level=Math.max(1,v.level-1); v.army=null; v.plan=null; v.capital=false;
  v.center=addBuilding(v,CENTER_BY_LEVEL[v.level],v.cy*W+v.cx); v.center.hp*=0.6;
  for (const c of creatures) if (c.village===v){ c.role=null; c.maxHp=baseHp(c); c.hp=Math.min(c.hp,c.maxHp); c.state='vagando'; }
  logEvent(`🏰 O ${KG.name} conquistou ${v.name}!`, KG.color);
  recomputeTerritory(); checkKingdom(old);
}
function makeSite(v){
  const st={id:nextSite++, name:v.name, year, kname:v.kingdom.name, n:0, tech:v.kingdom.tech||0, lvl:v.level||1, found:false};
  ruinSites.push(st); return st;
}
function toRuin(i,site,big){
  if (i<0||i>=W*H||ruinAt.has(i)||type[i]<=1||type[i]===LAVA) return;
  const r={i,x:i%W,y:(i/W)|0,k:big?3:((i*7+site.id)%3),site:site.id,age:0,life:90+((i*13)%70)};
  ruins.push(r); ruinAt.set(i,r); site.n++;
}
function removeRuin(r){ ruinAt.delete(r.i); const k=ruins.indexOf(r); if (k>=0) ruins.splice(k,1); }
function ruinsYear(){
  for (const r of [...ruins]){ r.age++; const t=type[r.i]; if (r.age>=r.life || t<=1 || t===LAVA) removeRuin(r); }
  // um reino que cresce sobre ruínas antigas aprende com elas
  for (const st of ruinSites){
    if (st.found || year-st.year<4) continue;
    let who=null; for (const r of ruins) if (r.site===st.id && owner[r.i]){ who=vById.get(owner[r.i]); if (who && (who.kingdom.name!==st.kname || year-st.year>=20)) break; who=null; }
    if (!who) continue;
    st.found=true; chalFlag('ruinas'); const KG=who.kingdom, bonus=Math.round(40+15*st.n*(1+st.tech));
    KG.know=(KG.know||0)+bonus;
    logEvent('📜 O '+KG.name+' encontrou as ruínas da antiga vila '+st.name+' (caiu no ano '+st.year+') e aprendeu com elas: +'+bonus+' de conhecimento','#e8d49a');
    spawn('trail',(who.cx+0.5)*S,(who.cy+0.5)*S,{k:'dust',max:.7});
  }
  ruinSites=ruinSites.filter(st=>ruins.some(r=>r.site===st.id));
}
function drawRuin(r){
  const sp=RUIN_SPR[r.k], x=(r.x+0.5)*S, y=(r.y+0.92)*S, left=r.life-r.age;
  ctx.globalAlpha=left<10?Math.max(0.15,left/10):1;
  ctx.drawImage(sp.c,x-sp.fx,y-sp.fy,sp.w,sp.h); ctx.globalAlpha=1;
}
function ruinInfo(i){ const r=ruinAt.get(i); if (!r) return null; const st=ruinSites.find(q=>q.id===r.site); return st?'🏚️ Ruínas da antiga vila '+st.name+' ('+st.kname+') · caiu no ano '+st.year+(st.found?' · já estudadas':' · um reino que crescer até aqui vai aprender com elas'):'🏚️ Ruínas antigas'; }
function fallVillage(v){
  if (!v.alive) return;
  v.alive=false;
  const site=v._site||makeSite(v); delete v._site; toRuin(v.cy*W+v.cx,site,true);
  for (const b of v.buildings) if (b.type!=='farm' && b.type!=='fire') toRuin(b.i,site,false);
  for (const b of [...v.buildings]){ b.dead=true; if (bAt[b.i]===b) bAt[b.i]=null; const k=buildings.indexOf(b); if(k>=0) buildings.splice(k,1); }
  v.buildings=[];
  villages.splice(villages.indexOf(v),1); vById.delete(v.id);
  for (const c of creatures) if (c.village===v){ c.village=null; c.role=null; c.nomad=0; }
  for (const o of villages) if (o.army===v) o.army=null;
  if (selectedVillage===v) selectVillage(null);
  logEvent(`🔥 A vila ${v.name} foi destruída`, '#ff8a5a');
  recomputeTerritory(); checkKingdom(v.kingdom);
}
function checkKingdom(KG){
  if (villages.some(v=>v.kingdom===KG)) return;
  KG.alive=false; kingdoms.splice(kingdoms.indexOf(KG),1);
  for (const o of kingdoms){ o.wars.delete(KG.id); delete o.rel[KG.id]; }
  logEvent(`💀 O ${KG.name} chegou ao fim`, '#aaa');
  if (KG.fav && gameStarted) showBanner('💔 O '+KG.name+' caiu', 'Escolha outro reino para proteger', false, 5000);
}
function recomputeTerritory(){
  owner.fill(0);
  for (const v of villages){
    const R=vRad(v);
    for (let dy=-R;dy<=R;dy++) for (let dx=-R;dx<=R;dx++){
      if (dx*dx+dy*dy>R*R+R*0.6) continue;
      const x=v.cx+dx, y=v.cy+dy; if (x<0||y<0||x>=W||y>=H) continue;
      const i=y*W+x; if (owner[i]===0 && type[i]>1) owner[i]=v.id;
    }
  }
  terrDirty=true;
}
function drawTerritory(){
  terrDirty=false;
  ttctx.clearRect(0,0,W*4,H*4);
  for (let y=0;y<H;y++) for (let x=0;x<W;x++){
    const o=owner[y*W+x]; if (!o) continue;
    const v=vById.get(o); if (!v) continue;
    const [r,g,b]=v.kingdom.rgb, KG=v.kingdom;
    ttctx.fillStyle=`rgba(${r},${g},${b},0.09)`; ttctx.fillRect(x*4,y*4,4,4);
    ttctx.fillStyle=`rgba(${r},${g},${b},0.95)`;
    const diff=(a,bb)=>{ if(a<0||bb<0||a>=W||bb>=H) return true; const oo=owner[bb*W+a]; if(!oo) return true; const ov=vById.get(oo); return !ov||ov.kingdom!==KG; };
    if (diff(x-1,y)) ttctx.fillRect(x*4,y*4,1,4);
    if (diff(x+1,y)) ttctx.fillRect(x*4+3,y*4,1,4);
    if (diff(x,y-1)) ttctx.fillRect(x*4,y*4,4,1);
    if (diff(x,y+1)) ttctx.fillRect(x*4,y*4+3,4,1);
  }
  tctx.clearRect(0,0,W*4,H*4);
  tctx.filter='blur(0.45px)'; tctx.drawImage(terrTmp,0,0); tctx.filter='none';
}
function findBuildSpot(v,t){
  if (t==='port') return v._ps!==undefined&&v._ps>=0&&!bAt[v._ps]?v._ps:findPortSpot(v);
  const R=vRad(v);
  for (let k=0;k<70;k++){
    const a=rnd()*Math.PI*2, d=1.6+rnd()*(R-2.2), x=Math.round(v.cx+Math.cos(a)*d), y=Math.round(v.cy+Math.sin(a)*d);
    if (x<1||y<1||x>=W-1||y>=H-1) continue;
    const i=y*W+x;
    if (owner[i]!==v.id) continue;
    const tt=type[i]; if (!(isGrassy(tt)||tt===SAND||tt===FOREST||tt===BURNT||tt===ROCK)) continue;
    if (bAt[i]) continue;
    let ok=true;
    for (let dy=-1;dy<=1&&ok;dy++) for (let dx=-1;dx<=1;dx++){ const bb=bAt[(y+dy)*W+x+dx]; if (bb && !(t==='farm'&&bb.type==='farm')){ ok=false; break; } }
    if (ok) return i;
  }
  return -1;
}
function rebuildRoads(v){
  v.roads=[];
  if (v.level<3) return;
  const cx=(v.cx+0.5)*S, cy=(v.cy+0.95)*S;
  for (const b of v.buildings){ if (b===v.center) continue; const bx=(b.x+0.5)*S, by=(b.y+(b.type==='farm'?0.5:0.95))*S; v.roads.push([cx,cy,bx,cy,bx,by]); }
}
function levelUp(v){
  v.level++;
  const old=v.center; old.type=CENTER_BY_LEVEL[v.level]; old.hp=old.maxHp=BDEF[old.type].hp;
  recomputeTerritory(); rebuildRoads(v);
  for (let q=0;q<20;q++) spawn('spark',(v.cx+0.5)*S+(rnd()-.5)*S*2,(v.cy+0.5)*S+(rnd()-.5)*S*2,{vy:-40*U});
  logEvent(`⬆️ ${v.name} (${v.kingdom.name}) ${v.kingdom.race==='orc'?(v.level===2?'virou um acampamento de guerra':'virou uma fortaleza orc'):'virou '+['','acampamento','vila','cidade'][v.level]}!`, v.kingdom.color);
}
function celebrate(v){ for (let q=0;q<18;q++) spawn('spark',(v.cx+0.5)*S+(rnd()-.5)*S*3,(v.cy+0.5)*S+(rnd()-.5)*S*2,{vy:-45*U}); }
function makeCapital(v){
  v.capital=true; const c=v.center; if (c && !c.dead){ c.type='castle'; c.hp=c.maxHp=BDEF.castle.hp; }
  recomputeTerritory(); rebuildRoads(v); celebrate(v); celebrate(v);
  logEvent('👑 '+v.name+' virou a capital do '+v.kingdom.name+': um castelo com muralhas foi erguido!', v.kingdom.color);
  if (gameStarted) showBanner('🏰 '+v.name+' virou capital', 'do '+v.kingdom.name, v.kingdom.fav);
}
// muralha baixa em volta do castelo da capital (desenhada no chão, antes das construções)
function drawWalls(){
  for (const v of villages){ if (!v.capital || !v.alive) continue;
    const cx=(v.cx+0.5)*S, cy=(v.cy+0.75)*S, rx=2.6*S, ry=1.9*S, a0=Math.PI*0.62, a1=Math.PI*2.38;
    ctx.lineCap='butt';
    ctx.strokeStyle='rgba(0,0,0,.28)'; ctx.lineWidth=4; ctx.beginPath(); ctx.ellipse(cx,cy+1.6,rx,ry,0,a0,a1); ctx.stroke();
    ctx.strokeStyle='#857d71'; ctx.lineWidth=3.4; ctx.beginPath(); ctx.ellipse(cx,cy,rx,ry,0,a0,a1); ctx.stroke();
    ctx.strokeStyle='#c4bcae'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.ellipse(cx,cy-1.4,rx,ry,0,a0,a1); ctx.stroke();
    ctx.fillStyle='#c4bcae'; for (let a=a0;a<a1;a+=0.21){ ctx.fillRect(cx+Math.cos(a)*rx-0.6,cy-1.4+Math.sin(a)*ry-1.9,1.2,1.2); }
    for (let k=0;k<7;k++){ const a=a0+(a1-a0)*k/6, tx=cx+Math.cos(a)*rx, ty=cy+Math.sin(a)*ry;
      ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(tx-2.2,ty-0.4,5,2);
      ctx.fillStyle='#9a9286'; ctx.fillRect(tx-2.2,ty-6,4.4,6.5); ctx.fillStyle='#c9c1b3'; ctx.fillRect(tx-2.2,ty-6,4.4,1.2);
      ctx.fillStyle='#c9c1b3'; ctx.fillRect(tx-2.6,ty-7.2,1.3,1.3); ctx.fillRect(tx-0.65,ty-7.2,1.3,1.3); ctx.fillRect(tx+1.3,ty-7.2,1.3,1.3);
      ctx.fillStyle='#3a3330'; ctx.fillRect(tx-0.4,ty-4,0.8,1.6); }
  }
}
// coroa dourada sobre o centro das vilas do reino que você protege
function drawCrown(x,y){
  ctx.fillStyle='rgba(0,0,0,.3)'; ctx.fillRect(x-3.6,y+0.6,7.6,1.2);
  ctx.fillStyle='#f6c94a'; ctx.beginPath(); ctx.moveTo(x-3.8,y); ctx.lineTo(x-3.8,y-3.4); ctx.lineTo(x-1.9,y-1.6); ctx.lineTo(x,y-4.4); ctx.lineTo(x+1.9,y-1.6); ctx.lineTo(x+3.8,y-3.4); ctx.lineTo(x+3.8,y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#8a5a12'; ctx.lineWidth=0.45; ctx.stroke();
  ctx.fillStyle='#e0483a'; ctx.fillRect(x-0.6,y-1.6,1.2,1.2); ctx.fillStyle='#fff3c4'; ctx.fillRect(x-3.2,y-1,6.4,0.5);
}
// nome do reino em cima da casa principal (capital, ou a vila com mais gente)
// o tamanho fica igual na tela com qualquer zoom: pequeno, mas legível
function drawKingdomNames(){
  if (menuOpen) return;
  const fs=11/zoom, pad=fs*0.45;
  ctx.font=`600 ${fs}px "Segoe UI",sans-serif`; ctx.textAlign='center'; ctx.textBaseline='alphabetic';
  for (const KG of kingdoms){ if (!KG.alive) continue;
    let main=null; for (const v of villages){ if (v.kingdom!==KG || !v.alive) continue;
      if (!main || (v.capital && !main.capital) || (v.capital===main.capital && v.pop>main.pop)) main=v; }
    if (!main) continue;
    const b=main.center, x=(main.cx+0.5)*S;
    const top=(main.cy+0.92)*S-(!b||b.dead||b.type==='fire'?20:(BSPR[b.type]?BSPR[b.type].fy:14));
    const y=top-(KG.fav?11:3)-4/zoom;
    const label=KG.name+((KG.troph&&KG.troph.length)?' '+KG.troph.map(k=>TROPHY_ICO[k]||'🏆').join(''):'');
    const tw=ctx.measureText(label).width, bw=tw+pad*2, bh=fs*1.4;
    ctx.fillStyle='rgba(16,18,26,.72)'; ctx.beginPath(); ctx.roundRect(x-bw/2,y-bh+fs*0.32,bw,bh,bh/2); ctx.fill();
    ctx.strokeStyle=KG.color; ctx.lineWidth=1.3/zoom; ctx.stroke();
    ctx.fillStyle='#fff6df'; ctx.fillText(label,x,y);
  }
  ctx.textAlign='left';
}
// ---- revoltas: reinos enormes podem perder vilas distantes ----
function revoltsYear(){
  for (const KG of [...kingdoms]){
    const vs=villages.filter(v=>v.kingdom===KG&&v.alive); if (vs.length<8) continue;
    if (rnd()>0.0175*(vs.length-7)*(KG.fav?0.3:1)) continue;   // só reinos bem grandes, e com metade da chance de antes
    const cap=vs.find(v=>v.capital)||vs.reduce((a,b)=>b.pop>a.pop?b:a);
    let far=null, fd=30; for (const v of vs){ if (v===cap) continue; const d=Math.hypot(v.cx-cap.cx,v.cy-cap.cy); if (d>fd && v.pop>=6 && v.food<v.pop*2){ fd=d; far=v; } }   // só se revolta a vila distante que está passando fome
    if (!far) continue;
    const chief=creatures.find(c=>c.village===far&&c.alive&&c.age>=16&&c.role!=='bandido');
    const NK=newKingdom(KG.race,far.name,chief?chief.name:far.name); NK.tech=KG.tech||0; NK.know=(KG.know||0)*0.8;
    far.kingdom=NK; far.army=null; far.capital=false; for (const o of villages) if (o.army===far) o.army=null;
    NK.rel[KG.id]=KG.rel[NK.id]=-40;
    logEvent('🔥 '+far.name+' se revoltou contra o '+KG.name+' e virou o '+NK.name+'!', NK.color);
    if (KG.fav && gameStarted) showBanner('🔥 Revolta em '+far.name, 'uma vila se separou do seu reino', false);
    if (LAWS.guerras) declareWar(NK,KG);
    recomputeTerritory();
  }
}
// ---- rendição: vila pequena perto de um reino muito maior do mesmo povo passa inteira para ele ----
function surrender(v,KG){
  const old=v.kingdom, wasCap=v.capital;
  v.kingdom=KG; v.army=null; v.capital=false; v.plan=null;
  for (const o of villages) if (o.army===v) o.army=null;
  for (const c of creatures) if (c.village===v && c.role==='soldado'){ c.role=null; c.maxHp=baseHp(c); c.hp=Math.min(c.hp,c.maxHp); c.state='vagando'; }
  if (wasCap && v.center && !v.center.dead){ const t=CENTER_BY_LEVEL[v.level]; v.center.type=t; v.center.hp=Math.min(v.center.hp,BDEF[t].hp); v.center.maxHp=BDEF[t].hp; }
  logEvent('🏳️ A vila '+v.name+' se rendeu ao '+KG.name+'!', KG.color);
  if (old.fav && gameStarted) showBanner('🏳️ '+v.name+' se rendeu', 'agora pertence ao '+KG.name, false);
  recomputeTerritory(); checkKingdom(old);
}
function surrenderYear(){
  const popK=new Map(), vsK=new Map();
  for (const v of villages){ popK.set(v.kingdom,(popK.get(v.kingdom)||0)+v.pop); if (!vsK.has(v.kingdom)) vsK.set(v.kingdom,[]); vsK.get(v.kingdom).push(v); }
  for (const A of [...kingdoms]) for (const B of [...kingdoms]){
    if (A===B || !A.alive || !B.alive || (A.race||'h')!==(B.race||'h') || year-B.founded<20) continue;
    const pA=popK.get(A)||0, pB=popK.get(B)||0, va=vsK.get(A)||[], vb=(vsK.get(B)||[]).filter(v=>v.kingdom===B);
    if (!va.length || !vb.length || pA<2.5*Math.max(1,pB)) continue;
    let d=1e9; for (const x of va) for (const y of vb) d=Math.min(d,Math.hypot(x.cx-y.cx,x.cy-y.cy)); if (d>=40) continue;
    for (const v of vb){
      if (v.kingdom!==B || v.pop>12) continue;
      if (v.capital && !(vb.filter(o=>o.kingdom===B).length===1 && pA>=4*Math.max(1,pB))) continue;
      if (!va.some(x=>Math.hypot(x.cx-v.cx,x.cy-v.cy)<25)) continue;
      if (rnd()<0.05*(A.fav?2.5:1)*(B.fav?0.4:1)){ surrender(v,A); va.push(v); }
      if (!B.alive) break;
    }
  }
}
// ---- vitória: o reino protegido domina o mundo ----
function empireYear(){
  const F=kingdoms.find(k=>k.fav&&k.alive); if (!F || F.won) return;
  const mine=villages.filter(v=>v.kingdom===F).length;
  if (mine>=4 && mine===villages.length){ F.won=year; chalFlag('dominio');
    logEvent('👑 O '+F.name+' dominou o mundo inteiro! Império do Mundo no ano '+year,'#ffd36b');
    for (const v of villages) celebrate(v);
    if (gameStarted) showBanner('👑 IMPÉRIO DO MUNDO', 'O '+F.name+' dominou todas as vilas no ano '+year, true, 7000); }
}
function builders(v){ let n=0; for (const c of creatures) if (c.village===v && c.alive && ((c.state==='indo'&&c.task==='construir')||c.state==='construindo')) n++; return n; }
function pickJob(v){
  const r=rnd(), farms=v.buildings.some(b=>b.type==='farm');
  if (v.food<v.pop*2 && r<(farms?0.3:0.55)) return 'frutas';
  if (v.coast===undefined) v.coast=nearWater(v.cy*W+v.cx,10);
  if (v.coast && pop.fish>0 && rnd()<0.22) return 'pesca';
  if (farms && v.food>v.pop*6) return v.wood<20||r<0.6?'madeira':'pedra';
  if (v.level>=2 && v.wood<8 && r<0.5) return 'madeira';
  if (v.level===1) return r<0.8?'madeira':'pedra';
  if (!farms) return r<0.6?'madeira':'pedra';
  return r<0.4?'madeira':r<0.7?'pedra':'fazenda';
}
// ---- passeios e viagens: quem está à toa sai para conhecer o mundo ----
function planTrip(c,v){
  if ((c.tripCd||0)>0 || c.hunger>45 || c.age<8 || c.role || c.hp<c.maxHp*0.7) return false;
  if (v.food<v.pop*2 || rnd()<0.5){ c.tripCd=6+rnd()*6; return false; }
  const KG=v.kingdom, opts=[], adult=c.age>=14;
  if (adult) for (const tv of villages){
    if (tv===v || !tv.alive) continue;
    if (tv.kingdom!==KG && (KG.wars.has(tv.kingdom.id) || (tv.kingdom.race||'')!==(KG.race||''))) continue;
    const x=(tv.cx+0.5)*S+(rnd()-.5)*2*S, y=(tv.cy+1)*S, d=Math.hypot(x-c.x,y-c.y);
    if (d>10*S && d<48*S && canWalk(c,x,y) && lineOK(c,x,y)) opts.push(['visita',x,y,3]);
  }
  if (adult && c.hp>c.maxHp*0.85) for (const r of ruins){
    const x=(r.x+0.5)*S+(rnd()-.5)*2*S, y=(r.y+1.4)*S, d=Math.hypot(x-c.x,y-c.y);
    if (d>8*S && d<40*S && canWalk(c,x,y) && lineOK(c,x,y)) opts.push(['ruina',x,y,2]);
  }
  for (let k=0;k<6;k++){ const a=rnd()*Math.PI*2, R=RADIUS_BY_LEVEL[v.level]*(0.9+rnd()*(adult?0.9:0.4))*S, x=(v.cx+.5)*S+Math.cos(a)*R, y=(v.cy+.5)*S+Math.sin(a)*R; if (canWalk(c,x,y) && lineOK(c,x,y)){ opts.push(['passeio',x,y,3]); break; } }
  if (!opts.length){ c.tripCd=12; return false; }
  let tot=0; for (const o of opts) tot+=o[3];
  let r=rnd()*tot, pick=opts[0]; for (const o of opts){ r-=o[3]; if (r<=0){ pick=o; break; } }
  c.tripKind=pick[0]; c.job=null; goTo(c,pick[1],pick[2],'passeio'); return true;
}
function goTo(c,x,y,task){ c.state='indo'; c.task=task; c.tx=x; c.ty=y; }
function validTask(c){
  if (c.task==='esconder') return c.role==='bandido';
  if (c.task==='explorar') return (c.settler||0)>0;
  if (c.task==='migrar') return !c.village;
  const v=c.village; if (!v) return false;
  switch(c.task){
    case 'madeira': case 'frutas': return type[c.cellT]===FOREST;
    case 'pesca': return type[c.cellT]>1 && nearWater(c.cellT,1);
    case 'pedra': return type[c.cellT]===MOUNTAIN||type[c.cellT]===ROCK;
    case 'minerio': return ore[c.cellT]>0;
    case 'fazenda': return !!(bAt[c.cellT]&&bAt[c.cellT].type==='farm');
    case 'construir': return !!v.plan;
    case 'comer': return v.food>=1;
    case 'deposit': return !!c.carry;
    case 'forja': return c.prof==='ferreiro';
    case 'curar': return c.prof==='curandeiro' && !!(c.target&&c.target.alive);
    case 'estudar': return c.prof==='mago';
    case 'passeio': return c.hunger<75 && c.hp>c.maxHp*0.4;
    case 'casa': return c.hp<c.maxHp*0.9;
  }
  if (c.task==='explorar') return (c.settler||0)>0;
  return false;
}
function arrive(c){
  const v=c.village; c.state='vagando'; c.wanderSet=false; c.think=0.1;
  if (c.task==='esconder'){ if (c.carry==='loot'){ c.carry=null; c.hunger=Math.max(0,c.hunger-60); } c.pause=2+rnd()*3; return; }
  if (!v) return;
  switch(c.task){
    case 'madeira': if (type[c.cellT]===FOREST){ c.state='cortando madeira'; c.timer=3; } break;
    case 'frutas': if (type[c.cellT]===FOREST){ c.state='colhendo frutas'; c.timer=3; } break;
    case 'pesca': { const x=c.cellT%W, y=(c.cellT/W)|0; if (type[c.cellT]>1 && nearWater(c.cellT,1)){ c.state='pescando'; c.timer=4; c.facing=T_(x+1,y)<=1||T_(x+1,y+1)<=1||T_(x+1,y-1)<=1?1:-1; } break; }
    case 'pedra': if (type[c.cellT]===MOUNTAIN||type[c.cellT]===ROCK){ c.state='minerando'; c.timer=4; c.mineOre=0; } break;
    case 'minerio': if (ore[c.cellT]){ c.state='minerando'; c.timer=ore[c.cellT]>=4?5:4; c.mineOre=ore[c.cellT]; } break;
    case 'fazenda': if (bAt[c.cellT]&&bAt[c.cellT].type==='farm'){ c.state='cultivando'; c.timer=3; } break;
    case 'construir': if (v.plan) c.state='construindo'; break;
    case 'comer': if (v.food>=1){ v.food-=1; c.hunger=Math.max(0,c.hunger-60); } break;
    case 'estudar': c.state='parado'; c.pause=3+rnd()*3; break;
    case 'passeio': c.state='parado'; c.pause=3+rnd()*4; c.tripCd=60+rnd()*80; break;
    case 'casa': c.state='descansando'; c.timer=25; break;
    case 'deposit': if (c.carry){ v[c.carry]=(v[c.carry]||0)+(c.carryN||1); oreArrived(v,c.carry); c.carry=null; } break;
  }
}
function finishPlan(v){
  const p=v.plan; v.plan=null;
  if (onScreen((p.i%W+0.5)*S,((p.i/W)|0)*S)) SND.play('build');
  if (p.up && !p.up.dead){ p.up.type=p.type; p.up.hp=p.up.maxHp=BDEF[p.type].hp; if (v.level>=3) rebuildRoads(v); }
  else if (!bAt[p.i] && type[p.i]>1 && type[p.i]!==LAVA) addBuilding(v,p.type,p.i);
  for (let q=0;q<8;q++) spawn('trail',(p.i%W+0.5)*S+(rnd()-.5)*S,(((p.i/W)|0)+0.8)*S,{k:'dust',max:.7});
}
function nearestEnemyBuilding(c,KG,r){
  let best=null, bd=r*S;
  for (const b of buildings){ if (!KG.wars.has(b.v.kingdom.id)) continue; const d=Math.hypot(c.x-(b.x+0.5)*S,c.y-(b.y+0.8)*S); const w=b===b.v.center?d-3*S:d; if (w<bd){ bd=w; best=b; } }
  return best;
}
const PROFS={ferreiro:{label:'Ferreiro',fem:'Ferreira',ico:'🔨',orc:'Ferreiro de guerra'},curandeiro:{label:'Curandeiro',fem:'Curandeira',ico:'🌿',orc:'Curandeiro do clã'},cacador:{label:'Caçador',fem:'Caçadora',ico:'🏹',orc:'Caçador'},mago:{label:'Mago',fem:'Maga',ico:'🔮',orc:'Xamã'}};
function profName(c){ const P=PROFS[c.prof]; return P.ico+' '+(c.race==='orc'?P.orc:(c.sex==='F'?P.fem:P.label)); }
function assignProfs(v,adults){
  const has=t=>v.buildings.some(b=>b.type===t);
  const want={cacador:Math.min(3,Math.floor(v.pop/6)), curandeiro:v.level>=2?(v.level>=3?2:1):0, ferreiro:has('forge')?(v.level>=3?2:1):0, mago:has('tower')?2:0};
  for (const pr of ['mago','ferreiro','curandeiro','cacador']){
    const cur=adults.filter(c=>c.prof===pr);
    const loose=cur.filter(c=>!c.profFixed);
    while (cur.length>want[pr] && loose.length){ const c=loose.pop(); cur.splice(cur.indexOf(c),1); c.prof=null; if (['forjando','curando','flechando','magia'].includes(c.state)){ c.state='vagando'; c.wanderSet=false; } }
    while (cur.length<want[pr]){
      let c=(pr==='mago'&&adults.find(o=>!o.role&&!o.prof&&o.state!=='preso'&&o.age>=18&&hasT(o,'sabio')))||adults.find(o=>!o.role&&!o.prof&&o.state!=='preso'&&o.age>=18);
      if (!c && (pr==='mago'||pr==='ferreiro')) c=adults.find(o=>!o.role&&(o.prof==='cacador'||o.prof==='curandeiro')&&!o.profFixed&&o.age>=18);
      if (!c) break;
      c.prof=pr; c.state='vagando'; c.wanderSet=false; c.job=null; cur.push(c);
      if (pr==='mago'){ c.maxHp=baseHp(c)+20; c.hp=Math.min(c.maxHp,c.hp+20); c.mana=0;
        if (!v.kingdom.hadMage){ v.kingdom.hadMage=true; logEvent('🔮 '+c.name+' se tornou '+(v.kingdom.race==='orc'?'o primeiro xamã':(c.sex==='F'?'a primeira maga':'o primeiro mago'))+' do '+v.kingdom.name+'!','#c9a7ff'); } }
      if (pr==='ferreiro' && !v.kingdom.hadSmith){ v.kingdom.hadSmith=true; logEvent('🔨 '+v.name+' acendeu sua primeira forja', v.kingdom.color); }
    }
  }
}
function mageFoe(c,v){
  const KG=v.kingdom;
  const e=nearest(c,'human',10*S,o=>(o.role==='bandido'&&o.state!=='preso')||(o.role==='soldado'&&kOf(o)&&KG.wars.has(kOf(o).id)));
  if (e) return e;
  const cx=(v.cx+.5)*S, cy=(v.cy+.5)*S, R=(RADIUS_BY_LEVEL[v.level]+4)*S;
  for (const k of ['bearking','serpent','bear','wolf']){ const a=nearest(c,k,10*S,o=>Math.hypot(o.x-cx,o.y-cy)<R); if (a) return a; }
  return null;
}
function castRain(c,x,y){
  c.mana=6; c.state='parado'; c.pause=1.2; c.facing=(x+.5)*S>c.x?1:-1;
  for (let yy=y-3;yy<=y+3;yy++) for (let xx=x-3;xx<=x+3;xx++){ if (xx<0||yy<0||xx>=W||yy>=H) continue; const i=yy*W+xx; if (Math.hypot(xx-x,yy-y)<=3.2){ wet[i]=Math.max(wet[i],0.8); fire[i]=0; } }
  for (let k=0;k<14;k++){ spawn('steam',(x+.5+(rnd()-.5)*6)*S,(y+.5+(rnd()-.5)*6)*S); mfx.push({x:(x+0.5+(rnd()-.5)*5)*S,y:(y+(rnd()-.5)*5)*S-30,vx:0,vy:120,life:0.3,col:'#9fdcff',r:0.8}); }
  if (!c.rainLog || time-c.rainLog>40){ c.rainLog=time; logEvent('🌧️ '+c.name+' usou magia de chuva para apagar um incêndio','#9fdcff'); }
}
function profWork(c,v){
  const KG=v.kingdom;
  if (c.prof==='ferreiro'){
    const b=v.buildings.find(b=>b.type==='forge'); if (!b || ((KG.arms||0)>=4 && !canForgeLW(KG)) || ((KG.arms||0)>=3 && (KG.mithril||0)<3) || v.stone<1 || v.wood<1) return false;
    const bx=(b.x+0.5)*S+5, by=(b.y+1.1)*S;
    if (Math.hypot(c.x-bx,c.y-by)>1.2*S){ goTo(c,bx,by,'forja'); return true; }
    v.stone-=1; v.wood-=1; c.state='forjando'; c.timer=5; c.facing=-1; return true;
  }
  if (c.prof==='curandeiro'){
    const w=nearest(c,'human',14*S,o=>o!==c&&o.village===v&&o.hp<o.maxHp*0.75&&o.state!=='preso');
    if (w){ c.target=w; if (dist(c,w)>1.5*S) goTo(c,w.x,w.y,'curar'); else { c.state='curando'; c.timer=2.5; } return true; }
    return false;
  }
  if (c.prof==='cacador'){
    if (c.carry) return false;
    const pr=nearestOf(c,['sheep','cow','rabbit','chicken','wolf','deer','boar'].filter(k=>pop[k]>=8),16*S);
    if (pr){ c.state='flechando'; c.target=pr; return true; }
    return false;
  }
  if (c.prof==='mago'){
    if (!(c.mana>0)){ const R=RADIUS_BY_LEVEL[v.level]+3; for (let k=0;k<30;k++){ const x=v.cx+Math.round((rnd()*2-1)*R), y=v.cy+Math.round((rnd()*2-1)*R); if (x<0||y<0||x>=W||y>=H) continue; if (fire[y*W+x]){ castRain(c,x,y); return true; } } }
    const foe=mageFoe(c,v); if (foe){ c.state='magia'; c.target=foe; return true; }
    const b=v.buildings.find(b=>b.type==='tower');
    if (b && rnd()<0.5){ goTo(c,(b.x+0.5)*S+(rnd()-.5)*S,(b.y+1.2)*S,'estudar'); return true; }
    return false;
  }
  return false;
}
// ---- projéteis e brilhos de magia ----
let bolts=[], mfx=[];
function shoot(c,t,dmg,kind){
  dmg*=(c.tr?c.tr.dmg:1)*(kind==='fogo'&&hasT(c,'sabio')?1.3:1);
  bolts.push({x:c.x+c.facing*4,y:c.y-(kind==='fogo'?19:10),t,dmg,kind,by:c,sp:kind==='flecha'?230:150,life:3,a:0});
  if (kind==='fogo') for (let k=0;k<5;k++) mfx.push({x:c.x+c.facing*3.4,y:c.y-20,vx:(rnd()-.5)*24,vy:-15-rnd()*20,life:0.5,col:c.race==='orc'?'#9aff6a':'#c9a7ff',r:1.2});
}
function updateBolts(dt){
  for (let k=bolts.length-1;k>=0;k--){
    const b=bolts[k], t=b.t; b.life-=dt;
    if (!t.alive||b.life<=0){ bolts.splice(k,1); continue; }
    const tx=t.x, ty=t.kind==='dragon'?t.y-t.alt-10:t.y-6, dx=tx-b.x, dy=ty-b.y, d=Math.hypot(dx,dy), st=b.sp*dt;
    if (d<=st+2){ bolts.splice(k,1); boltHit(b); continue; }
    b.x+=dx/d*st; b.y+=dy/d*st; b.a=Math.atan2(dy,dx);
    if (b.kind==='fogo' && rnd()<0.6) mfx.push({x:b.x,y:b.y,vx:(rnd()-.5)*10,vy:(rnd()-.5)*10,life:0.35,col:b.by.race==='orc'?'#9aff6a':'#ffb05a',r:1.1});
  }
  for (let k=mfx.length-1;k>=0;k--){ const q=mfx[k]; q.life-=dt; q.x+=q.vx*dt; q.y+=q.vy*dt; if (q.life<=0) mfx.splice(k,1); }
}
function boltHit(b){
  const t=b.t, by=b.by;
  if (b.kind==='fogo'){ const yy=t.kind==='dragon'?t.y-t.alt-8:t.y-6; flashes.push({x:t.x,y:yy,r:1.2*S,life:0}); for (let k=0;k<5;k++) spawn('spark',t.x+(rnd()-.5)*8,yy); }
  if (t.kind==='dragon'){ dragonHurt(t,b.dmg,by); return; }
  const isH=t.kind==='human'; t._hitBy=by.id;
  hurt(t,b.dmg,b.kind==='fogo'?(by.race==='orc'?'atingido pela magia do xamã ':'atingido pela magia de ')+by.name:'flechado por '+by.name);
  if (!t.alive && isH && by.alive) winFight(by);
  if (!t.alive){ by.kills++; if (by.prof==='cacador' && !isH && by.alive){ by.carry='food'; by.carryN=(t.kind==='sheep'||t.kind==='cow')?6:3; by.state='vagando'; by.wanderSet=false; by.think=0.05; } return; }
  if (!isH){ const KB=KINDS[t.kind]; if (t.state==='digerindo') {} else if ((KB.dmg||t.kind==='wolf') && t.hp>t.maxHp*0.3){ t.state='lutando'; t.target=by; } else { t.state='fugindo'; t.target=by; } }
  else if (t.role==='soldado'){ t.state='combatendo'; t.target=by; }
  else if (t.role==='bandido'){ t.state='fugindo'; t.target=by; }
}
function drawBolts(){
  for (const b of bolts){
    if (b.kind==='flecha'){ ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.a); ctx.strokeStyle='#5a3d22'; ctx.lineWidth=0.7; ctx.beginPath(); ctx.moveTo(-5,0); ctx.lineTo(3,0); ctx.stroke(); ctx.fillStyle='#cfd4da'; poly(ctx,[4.5,0,2.6,-1.1,2.6,1.1]); ctx.fillStyle='#e8e2d0'; poly(ctx,[-5,0,-6.4,-1.2,-4,0]); ctx.restore(); }
    else { const orc=b.by.race==='orc'; ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.9; ctx.drawImage(orc?FX.greenGlow:FX.fireGlow,b.x-9,b.y-9,18,18); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.fillStyle=orc?'#e8ffd8':'#fff1c8'; ell(ctx,b.x,b.y,2,2); }
  }
  for (const q of mfx){ ctx.globalAlpha=Math.max(0,Math.min(1,q.life*2)); ctx.fillStyle=q.col; ell(ctx,q.x,q.y,q.r,q.r); }
  ctx.globalAlpha=1;
}
function profGear(g,prof,state,hx,hy,f,sc,race){
  if (prof==='mago'){
    const orc=race==='orc';
    g.fillStyle=orc?'#3a5a2a':'#4a2a8a'; g.beginPath(); g.moveTo(hx-3*sc,hy-11*sc); g.lineTo(hx+3*sc,hy-11*sc); g.lineTo(hx+3.8*sc,hy-0.6*sc); g.lineTo(hx-3.8*sc,hy-0.6*sc); g.closePath(); g.fill();
    g.fillStyle=orc?'#c8a040':'#f2d23a'; g.fillRect(hx-3.6*sc,hy-1.8*sc,7.2*sc,0.8*sc); g.fillRect(hx-0.4*sc,hy-11*sc,0.8*sc,10*sc);
    if (!orc){ g.fillStyle='#4a2a8a'; g.beginPath(); g.moveTo(hx-4.2*sc,hy-14.6*sc); g.lineTo(hx+4.4*sc,hy-14.6*sc); g.lineTo(hx-f*2.4*sc,hy-23*sc); g.closePath(); g.fill(); g.fillStyle='#f2d23a'; ell(g,hx-f*0.5*sc,hy-17.4*sc,0.55*sc,0.55*sc); }
    else skull(g,hx+f*0.1*sc,hy-17*sc,1.5*sc);
    g.strokeStyle='#6a4a2a'; g.lineWidth=0.7*sc; g.beginPath(); g.moveTo(hx+f*3.6*sc,hy-0.5*sc); g.lineTo(hx+f*3.6*sc,hy-19*sc); g.stroke();
    g.globalAlpha=state==='magia'?1:0.6; g.fillStyle=orc?'#8aff5a':'#9fe8ff'; ell(g,hx+f*3.6*sc,hy-20*sc,1.3*sc,1.3*sc); g.globalAlpha=1;
  } else if (prof==='ferreiro'){
    g.fillStyle='#4a3424'; g.fillRect(hx-2.6*sc,hy-9.5*sc,5.2*sc,7*sc);
    const sw=state==='forjando'?Math.sin(time*9)*0.9:0;
    g.save(); g.translate(hx+f*2.8*sc,hy-9*sc); g.rotate(f*(sw-0.4)); g.strokeStyle='#5a3d22'; g.lineWidth=0.6*sc; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-5*sc); g.stroke(); g.fillStyle='#55585e'; g.fillRect(-1.4*sc,-6.4*sc,2.8*sc,1.6*sc); g.restore();
  } else if (prof==='curandeiro'){
    g.fillStyle='#3e7a3a'; g.beginPath(); g.arc(hx+f*0.1*sc,hy-13.6*sc,3.2*sc,Math.PI*0.95,Math.PI*2.05); g.fill();
    g.fillStyle='#8a6a3a'; ell(g,hx-f*2.6*sc,hy-6*sc,1.6*sc,1.8*sc); g.fillStyle='#7aff8a'; g.fillRect(hx-f*2.6*sc-0.25*sc,hy-7*sc,0.5*sc,1.8*sc); g.fillRect(hx-f*2.6*sc-0.9*sc,hy-6.35*sc,1.8*sc,0.5*sc);
  } else if (prof==='cacador'){
    g.fillStyle='#5a7a3a'; g.beginPath(); g.moveTo(hx-3*sc,hy-14.2*sc); g.lineTo(hx+3.2*sc,hy-14.2*sc); g.lineTo(hx+f*0.4*sc,hy-17.4*sc); g.closePath(); g.fill(); g.fillStyle='#d84a3a'; g.fillRect(hx-f*1.4*sc,hy-17.8*sc,0.5*sc,2.6*sc);
    g.fillStyle='#6a4a2a'; g.fillRect(hx-f*2.8*sc-0.8*sc,hy-13*sc,1.6*sc,5*sc);
    g.strokeStyle='#6a4a2a'; g.lineWidth=0.6*sc; g.beginPath(); g.arc(hx+f*2.2*sc,hy-9*sc,4.2*sc,f>0?-Math.PI/2:Math.PI/2,f>0?Math.PI/2:Math.PI*1.5); g.stroke();
    g.strokeStyle='rgba(240,240,240,.8)'; g.lineWidth=0.2*sc; g.beginPath(); g.moveTo(hx+f*2.2*sc,hy-13.2*sc); g.lineTo(hx+f*2.2*sc,hy-4.8*sc); g.stroke();
  }
}
function planVillage(v){
  if (!v.alive) return;
  v.cap=v.buildings.reduce((s,b)=>s+BDEF[b.type].cap,0);
  for (const b of [...v.buildings]){
    const t=type[b.i];
    if (t<=1||t===LAVA){ destroyBuilding(b,null); if (!v.alive) return; continue; }
    if (fire[b.i]){ b.hp-=30; if (b.hp<=0){ destroyBuilding(b,null); if (!v.alive) return; } }
    else if (b.hp<b.maxHp) b.hp=Math.min(b.maxHp,b.hp+3);
  }
  { const nf=v.buildings.reduce((n,b)=>n+(b.type==='farm'&&!(b.blight>year)),0); if (nf && v.food<v.pop*20+20) v.food+=nf*0.12*(1+(v.kingdom.tech||0)*0.15)*(v.kingdom.fav?1.3:1); }
  if (v.buildings.some(b=>b.type==='factory')){ v.wood+=0.12; v.stone+=0.12; }
  if (v.level===1 && v.pop>=5 && v.wood>=12){ v.wood-=12; levelUp(v); }
  else if (v.level===2 && v.pop>=8 && v.wood>=15 && v.stone>=15){ v.wood-=15; v.stone-=15; levelUp(v); }
  else if (v.level===3 && !v.capital && v.kingdom.race!=='orc' && (v.kingdom.tech||0)>=1 && v.pop>=14 && v.stone>=25 && v.wood>=15 && !villages.some(o=>o.capital&&o.kingdom===v.kingdom)){ v.stone-=25; v.wood-=15; makeCapital(v); }
  const KG=v.kingdom, atWar=KG.wars.size>0;
  const adults=creatures.filter(c=>c.village===v&&c.alive&&c.age>=14);
  const hasBarracks=v.buildings.some(b=>b.type==='barracks');
  const want=atWar?Math.max(0,Math.min(adults.length-2,Math.max(2,Math.ceil(adults.length*(KG.race==='orc'?0.6:(hasBarracks||[...KG.wars].some(id=>kingdoms.find(k=>k.id===id)?.race==='orc'))?0.55:0.4))))):0;
  const sol=adults.filter(c=>c.role==='soldado');
  while (sol.length<want){ const c=adults.find(c=>!c.role&&!c.prof&&c.state!=='preso'); if(!c) break; c.role='soldado'; c.carry=null; c.state='vagando'; if (hasBarracks){ c.maxHp=baseHp(c)+50; c.hp=Math.min(c.maxHp,c.hp+30); } if (KG.fav){ c.maxHp+=25; c.hp+=25; } sol.push(c); }
  while (sol.length>want && sol.length){ const c=sol.pop(); c.role=null; c.maxHp=baseHp(c); c.hp=Math.min(c.hp,c.maxHp); c.state='vagando'; }
  {
    const pols=adults.filter(c=>c.role==='policial');
    const R=(RADIUS_BY_LEVEL[v.level]+10)*S, cx=(v.cx+.5)*S, cy=(v.cy+.5)*S;
    const threat=creatures.some(o=>o.role==='bandido'&&o.alive&&Math.hypot(o.x-cx,o.y-cy)<R);
    const wantP=KG.race==='orc'?0:Math.min(4,(v.level>=2?Math.floor(v.pop/8):0)+(threat&&v.pop>=5?1:0));
    while (pols.length<wantP){ const c=adults.find(o=>!o.role&&!o.prof&&o.state!=='preso'&&o.age>=18); if(!c) break; setRole(c,'policial'); pols.push(c);
      if (!v.hadPolice){ v.hadPolice=true; logEvent(`👮 ${v.name} formou sua primeira guarda de policiais`, v.kingdom.color); } }
    while (pols.length>wantP+1){ const c=pols.pop(); c.role=null; c.maxHp=100; c.hp=Math.min(c.hp,100); c.state='vagando'; }
  }
  if (atWar){
    if (v.army && (!v.army.alive || !KG.wars.has(v.army.kingdom.id))) v.army=null;
    if (!v.army && sol.length>=3){
      let tv=null, td=1e9;
      for (const o of villages){ if (!KG.wars.has(o.kingdom.id)) continue; const d=Math.hypot(o.cx-v.cx,o.cy-v.cy); if (d<td){ td=d; tv=o; } }
      if (tv){ v.army=tv; logEvent(`⚔️ Soldados de ${v.name} marcham contra ${tv.name}`, KG.color); }
    }
    if (v.army && sol.length<2) v.army=null;
    if (v.army && sol.length>=3 && rnd()<0.25){ const tb=freeTransport(v);
      if (tb){ computeComps(); const hc=compId[tb.port.i], tc=compId[v.army.cy*W+v.army.cx];
        if (tc>=0 && tc!==hc && !sol.some(c=>c.onBoat||c.boardBoat)){ const ct=findCoastNear(tb,v.army); if (ct){ ct.tv=v.army; boardBoat(tb,sol.filter(c=>c.state!=='preso').slice(0,6),'tropas',ct); } } } }
  } else v.army=null;
  if (v.pop===0){ v.empty=(v.empty||0)+1; if (v.empty>=8){ fallVillage(v); return; } } else v.empty=0;
  if (v.pop>=(v.level>=3?18:16) && villages.length<MAX_VILLAGES && rnd()<0.2){
    const go=creatures.filter(c=>c.village===v&&c.alive&&c.age>=16&&c.role!=='soldado').slice(0,5);
    const tb=go.length>=4 && freeTransport(v); let isl=null;
    if (tb && rnd()<0.7) isl=findIsland(tb);
    if (isl){ const esc=creatures.find(c=>c.village===v&&c.alive&&c.role==='policial'); const crew=go.slice(); if (esc && creatures.filter(c=>c.village===v&&c.role==='policial').length>=2) crew.push(esc);
      boardBoat(tb,crew,'colonos',isl); logEvent('⛵ Colonos de '+v.name+' vão até o porto para navegar até outra ilha', v.kingdom.color); }
    else if (go.length>=4){ const lead=go[0]; for (const c of go){ c.homeK=v.kingdom; c.village=null; c.job=null; c.carry=null; c.hunger=Math.min(c.hunger,25); c.settler=40; c.nomad=0; c.leader=lead; c.state='vagando'; c.think=0.05; } lead.leader=null;
      logEvent(`🧭 Um grupo saiu de ${v.name} para fundar uma nova vila`, v.kingdom.color); }
  }
  // famílias: com casa e comida sobrando, um casal da vila pode ter um filho em casa
  if (v.pop>=2 && roomOrFood(v) && v.food>=v.pop && rnd()<(KG.fav?0.2:0.12)*(KG.race==='orc'?0.8:1)){ const f=adults.find(c=>c.sex==='F'&&canBreed(c)&&c.role!=='soldado'); const m=f&&adults.find(c=>c.sex!=='F'&&canBreed(c)); if (f&&m) breed(f,m); }
  assignProfs(v,adults);
  const saving=(v.level===1&&v.pop>=5&&v.wood<12)||(v.level===2&&v.pop>=8&&(v.wood<15||v.stone<15));
  if (!v.plan){
    const tents=v.buildings.filter(b=>b.type==='tent'), houses=v.buildings.filter(b=>b.type==='house'), farms=v.buildings.filter(b=>b.type==='farm');
    const need=v.pop+2>v.cap;
    let p=null;
    const hasF=v.buildings.some(b=>b.type==='forge'), hasT=v.buildings.some(b=>b.type==='tower');
    const hasP=v.buildings.some(b=>b.type==='port');
    if (v.level>=2 && !need && !hasP && v.wood>=10 && year-(v.noPortY||-99)>=8){ v._ps=findPortSpot(v); if (v._ps>=0) p=['port',10,0]; else v.noPortY=year; }
    if (p) {}
    else if (v.level>=2 && !need && !hasF && v.wood>=8 && v.stone>=8) p=['forge',8,8];
    else if (v.level===3 && !need && !hasT && v.wood>=8 && v.stone>=18) p=['tower',8,18];
    else if (v.level===1){ if (need && v.wood>=3) p=['tent',3,0]; }
    else if (tents.length && v.wood>=5) p=['house',5,0,tents[0]];
    else if (v.level===3 && houses.length && v.stone>=5 && v.wood>=2) p=['stonehouse',2,5,houses[0]];
    else if (v.level===3 && !need && (KG.tech||0)>=2 && !v.buildings.some(b=>b.type==='factory') && v.wood>=10 && v.stone>=20) p=['factory',10,20];
    else if (v.level===3 && !hasBarracks && v.stone>=10 && v.wood>=6) p=['barracks',6,10];
    else if (need && v.level===2 && v.wood>=6) p=['house',6,0];
    else if (need && v.level===3 && v.stone>=6 && v.wood>=2) p=['stonehouse',2,6];
    else if (farms.length<Math.min(12,Math.ceil(v.pop/3)) && v.food<v.pop*8 && v.wood>=2) p=['farm',2,0];
    if (p && saving && !need && p[0]!=='house') p=null;
    if (!p && v.pop>v.cap && v.level>=2 && v.wood>=6) p=v.level===3&&v.stone>=6?['stonehouse',2,6]:['house',6,0];
    if (p && saving && v.level===2 && v.wood-p[1]<15 && v.cap>=v.pop) p=null;
    if (p){ const i=p[3]?p[3].i:findBuildSpot(v,p[0]); if (i>=0){ v.wood-=p[1]; v.stone-=p[2]; v.plan={type:p[0],i,prog:0,up:p[3]||null}; } }
  }
}
function declareWar(A,B){ if (!LAWS.guerras) return; A.wars.add(B.id); B.wars.add(A.id); A.warYears[B.id]=B.warYears[A.id]=0; logEvent(`⚔️ O ${A.name} declarou guerra ao ${B.name}!`, '#ff6a5a'); }
function makePeace(A,B){ A.wars.delete(B.id); B.wars.delete(A.id); A.truce=A.truce||{}; B.truce=B.truce||{}; A.truce[B.id]=B.truce[A.id]=year+10+((rnd()*10)|0); logEvent(`🕊️ ${A.name} e ${B.name} fizeram as pazes`, '#9fe0a0'); }
function diplomacy(){
  for (let a=0;a<kingdoms.length;a++) for (let b=a+1;b<kingdoms.length;b++){
    const A=kingdoms[a], B=kingdoms[b];
    let d=1e9; for (const va of villages) if (va.kingdom===A) for (const vb of villages) if (vb.kingdom===B) d=Math.min(d,Math.hypot(va.cx-vb.cx,va.cy-vb.cy));
    let r=A.rel[B.id]??30;
    const mixed=(A.race||'h')!==(B.race||'h');
    const popA=villages.filter(v=>v.kingdom===A).reduce((s,v)=>s+v.pop,0), popB=villages.filter(v=>v.kingdom===B).reduce((s,v)=>s+v.pop,0);
    if (A.wars.has(B.id)){
      A.warYears[B.id]=(A.warYears[B.id]||0)+1;
      const weak=Math.min(popA,popB)<5;
      const wy=A.warYears[B.id];
      const lop=Math.max(popA,popB)>=2*Math.max(1,Math.min(popA,popB));   // um lado tem o dobro do povo: quase não aceita paz
      if (!mixed && ((wy>=4 && rnd()<0.2+0.08*(wy-4)) || (weak && wy>=2 && rnd()<0.5)) && (!lop || rnd()<0.05)){ makePeace(A,B); r=35; }
    } else {
      if (mixed){ const pO=A.race==='orc'?popA:popB, pH=A.race==='orc'?popB:popA; if (LAWS.guerras && d<70 && pO>=8 && pH>=6 && year-A.founded>=5 && year-B.founded>=5){ A.wars.add(B.id); B.wars.add(A.id); A.warYears[B.id]=B.warYears[A.id]=0;
          const O=A.race==='orc'?A:B, Hm=O===A?B:A; logEvent(`👹 O ${O.name} partiu para atacar o ${Hm.name}!`, '#7aa04e'); }
        A.rel[B.id]=B.rel[A.id]=-60; continue; }
      const grown=popA>=8 && popB>=8 && year-A.founded>=6 && year-B.founded>=6;
      r += (d<55 ? -(2+rnd()*8)*(A.aggr+B.aggr)/2 : -rnd()*2) + rnd()*3 - eraMix.sombria*rnd()*4;
      if (!grown || (A.truce&&A.truce[B.id]>year)) r=Math.max(r,5);   // trégua: alguns anos sem guerra depois da paz
      if (r<0) declareWar(A,B);
    }
    A.rel[B.id]=B.rel[A.id]=r;
  }
}
// ================== COMÉRCIO ENTRE VILAS ==================
let caravans=[], lastTradeLog=-99;
const RES_TXT={wood:'madeira',stone:'pedra',food:'comida'};
function needOf(v,res){
  if (res==='food') return v.food<v.pop*2?v.pop*3-v.food:0;
  if (v.level===1) return res==='wood'?Math.max(0,14-v.wood):0;
  if (v.level===2) return Math.max(0,18-v[res]);
  return Math.max(0,10-v[res]);
}
function spareOf(v,res){
  if (res==='food') return Math.max(0,v.food-v.pop*5-10);
  const keep=v.level===1?(res==='wood'?16:4):v.level===2?20:14;
  return Math.max(0,v[res]-keep);
}
function landPath(a,b){
  let wet=0; for (let k=1;k<20;k++){ const x=Math.round(a.cx+(b.cx-a.cx)*k/20), y=Math.round(a.cy+(b.cy-a.cy)*k/20), t=type[y*W+x]; if (t<=1||t===LAVA) wet++; }
  return wet<=2;
}
function tradeTick(v){
  if (!LAWS.comercio) return;
  v.tradeCd=(v.tradeCd||0)-1.2; if (v.tradeCd>0) return;
  v.tradeCd=8+rnd()*6;
  if (v.pop<3 || caravans.some(c=>c.to===v)) return;
  for (const res of ['wood','stone','food']){
    const need=needOf(v,res); if (need<3) continue;
    let best=null, bd=1e9;
    for (const o of villages){
      if (o===v||!o.alive) continue;
      const KA=v.kingdom, KB=o.kingdom;
      if ((KA.race||'h')!==(KB.race||'h') || KA.wars.has(KB.id)) continue;
      if (KA!==KB && (KA.rel[KB.id]??30)<10) continue;
      const d=Math.hypot(o.cx-v.cx,o.cy-v.cy); if (d>60 || spareOf(o,res)<4 || !landPath(o,v)) continue;
      if (d<bd){ bd=d; best=o; }
    }
    if (!best) continue;
    const amt=Math.min(25,Math.ceil(need)+5,spareOf(best,res));
    let pay=null, payAmt=0;
    if (best.kingdom!==v.kingdom){
      for (const r2 of ['food','stone','wood']){ if (r2===res) continue; const s2=r2==='food'?Math.max(0,v.food-v.pop*4):spareOf(v,r2); if (s2>=Math.ceil(amt*0.8)){ pay=r2; payAmt=Math.ceil(amt*0.8); break; } }
      if (!pay) continue;
      v[pay]-=payAmt;
    }
    best[res]-=amt;
    caravans.push({from:best,to:v,res,amt,pay,payAmt,x:(best.cx+0.5)*S,y:(best.cy+1.2)*S,phase:'ida',facing:1,anim:0,robbed:false});
    if (time-lastTradeLog>8){ lastTradeLog=time; logEvent('🛒 Uma caravana de '+best.name+' partiu levando '+amt+' de '+RES_TXT[res]+' para '+v.name+(pay?' (em troca de '+payAmt+' de '+RES_TXT[pay]+')':''), best.kingdom.color); }
    return;
  }
}
function updateCaravans(dt){
  for (let k=caravans.length-1;k>=0;k--){
    const cv=caravans[k]; cv.anim+=dt;
    const dest=cv.phase==='ida'?cv.to:cv.from;
    if (!dest.alive){ if (cv.phase==='ida' && cv.from.alive){ cv.phase='volta'; continue; } caravans.splice(k,1); continue; }
    const tx=(dest.cx+0.5)*S, ty=(dest.cy+1.2)*S, dx=tx-cv.x, dy=ty-cv.y, d=Math.hypot(dx,dy), st=26*dt;
    if (Math.abs(dx)>2) cv.facing=dx>0?1:-1;
    if (d<=st){
      if (cv.phase==='ida'){ if (cv.amt>0) cv.to[cv.res]+=cv.amt; cv.amt=0; cv.phase='volta'; }
      else { if (cv.pay && !cv.robbed) cv.from[cv.pay]+=cv.payAmt; caravans.splice(k,1); }
      continue;
    }
    cv.x+=dx/d*st; cv.y+=dy/d*st;
    if (!cv.robbed){
      const b=creatures.find(o=>o.alive&&o.role==='bandido'&&o.state!=='preso'&&Math.hypot(o.x-cv.x,o.y-cv.y)<1.6*S);
      if (b && (cv.amt>0||cv.pay)){ cv.robbed=true; cv.amt=0; b.carry='loot'; b.loots=(b.loots||0)+1; logEvent('🦹 O bandido '+b.name+' roubou uma caravana perto de '+(cv.phase==='ida'?cv.to.name:cv.from.name)+'!','#ff9a7a'); }
    }
  }
}
function drawCaravans(){
  for (const cv of caravans){
    const x=cv.x, y=cv.y, f=cv.facing, col=cv.from.kingdom.color, bob=Math.abs(Math.sin(cv.anim*8))*0.6;
    if (!lodMid){ ctx.globalAlpha=0.55; ctx.drawImage(FX.shadow,x-13,y-2.5,26,5); ctx.globalAlpha=1; }
    // boi
    const ox=x+f*11;
    ctx.fillStyle='#7a5432'; ell(ctx,ox,y-5-bob,4.6,2.6); ell(ctx,ox+f*4.6,y-6.4-bob,1.9,1.6);
    ctx.fillStyle='#efe6cc'; ell(ctx,ox+f*4.2,y-8.4-bob,0.4,0.9,f*0.6);
    ctx.fillStyle='#5a3c22'; const lg2=Math.sin(cv.anim*10)*1; ctx.fillRect(ox-3+lg2,y-3.4,1,3.4); ctx.fillRect(ox+2-lg2,y-3.4,1,3.4);
    ctx.strokeStyle='#4a3220'; ctx.lineWidth=0.6; ctx.beginPath(); ctx.moveTo(x+f*5,y-5); ctx.lineTo(ox-f*3,y-5-bob); ctx.stroke();
    // carroça
    ctx.fillStyle='#8a5e34'; ctx.fillRect(x-7,y-9-bob,14,5);
    ctx.fillStyle='#6a4626'; ctx.fillRect(x-7,y-5-bob,14,1);
    const load=cv.phase==='ida'?(cv.amt>0?cv.res:null):(cv.pay&&!cv.robbed?cv.pay:null);
    if (load==='wood'){ ctx.fillStyle='#7a5232'; for (let q=0;q<3;q++) ctx.fillRect(x-6,y-11.5-q*1.6-bob,12,1.5); ctx.fillStyle='#c79a63'; for (let q=0;q<3;q++) ctx.fillRect(x+5,y-11.5-q*1.6-bob,1,1.5); }
    else if (load==='stone'){ ctx.fillStyle='#8d877f'; ell(ctx,x-3,y-10.5-bob,2.6,1.8); ell(ctx,x+2.4,y-10.8-bob,2.4,1.9); ell(ctx,x,y-12.6-bob,2.2,1.6); }
    else if (load==='food'){ ctx.fillStyle='#c8a050'; ctx.fillRect(x-6,y-12.4-bob,5,3.4); ctx.fillRect(x+0.8,y-12.4-bob,5,3.4); ctx.fillStyle='#d8344a'; ell(ctx,x-3.4,y-13-bob,1,1); ell(ctx,x+3.4,y-13-bob,1,1); }
    // rodas
    for (const wx of [x-4.5,x+4.5]){ ctx.fillStyle='#3a2a1c'; ell(ctx,wx,y-2.4,2.4,2.4); ctx.fillStyle='#8a6a42'; ell(ctx,wx,y-2.4,1.2,1.2); ctx.strokeStyle='#3a2a1c'; ctx.lineWidth=0.4; const a=cv.anim*6*f; ctx.beginPath(); ctx.moveTo(wx+Math.cos(a)*2,y-2.4+Math.sin(a)*2); ctx.lineTo(wx-Math.cos(a)*2,y-2.4-Math.sin(a)*2); ctx.stroke(); }
    // bandeirinha do reino
    ctx.fillStyle='#5a3d22'; ctx.fillRect(x-f*7,y-17-bob,0.6,8); ctx.fillStyle=col; ctx.fillRect(f>0?x-7-3.4:x+7.6,y-17-bob,3.4,2.2);
  }
}
// ================== PORTOS E BARCOS ==================
let boats=[];
const bfsPar=new Int32Array(W*H), bfsDist=new Int16Array(W*H), compId=new Int32Array(W*H);
let compSize=[];
const isWaterC=i=>type[i]<=1;
const isLandC=i=>type[i]>1&&type[i]!==LAVA;
function computeComps(){
  compId.fill(-1); compSize=[]; const q=new Int32Array(W*H);
  for (let s0=0;s0<W*H;s0++){ if (compId[s0]>=0||!isLandC(s0)) continue;
    const id=compSize.length; let h=0,t=0; q[t++]=s0; compId[s0]=id;
    while (h<t){ const i=q[h++], x=i%W, y=(i/W)|0; for (const [dx,dy] of DIRS){ const a=x+dx,b=y+dy; if(a<0||b<0||a>=W||b>=H) continue; const j=b*W+a; if (compId[j]<0&&isLandC(j)){ compId[j]=id; q[t++]=j; } } }
    compSize.push(t); }
}
// busca pela água a partir de um ponto; stop(i) devolve true no destino
function waterBFS(start,maxD,stop){
  bfsDist.fill(-1); const q=new Int32Array(W*H); let h=0,t=0; q[t++]=start; bfsDist[start]=0; bfsPar[start]=-1;
  while (h<t){ const i=q[h++]; if (stop && stop(i)) return i; if (bfsDist[i]>=maxD) continue;
    const x=i%W, y=(i/W)|0;
    for (const [dx,dy] of DIRS){ const a=x+dx,b=y+dy; if(a<0||b<0||a>=W||b>=H) continue; const j=b*W+a; if (bfsDist[j]<0&&isWaterC(j)){ bfsDist[j]=bfsDist[i]+1; bfsPar[j]=i; q[t++]=j; } } }
  return -1;
}
function pathTo(i){ const p=[]; while (i>=0){ p.push(i); i=bfsPar[i]; } return p.reverse(); }
function waterAround(i,r){ const x=i%W,y=(i/W)|0; let n=0; for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++){ const a=x+dx,b=y+dy; if(a>=0&&b>=0&&a<W&&b<H&&type[b*W+a]<=1) n++; } return n; }
function findPortSpot(v){
  const R=RADIUS_BY_LEVEL[v.level]+4; let best=-1, bd=1e9;
  for (let y=Math.max(1,v.cy-R);y<=Math.min(H-2,v.cy+R);y++) for (let x=Math.max(1,v.cx-R);x<=Math.min(W-2,v.cx+R);x++){
    const i=y*W+x, tt=type[i], d=Math.hypot(x-v.cx,y-v.cy);
    if (d>R||d>=bd||!(isGrassy(tt)||tt===SAND||tt===FOREST||tt===BURNT)||bAt[i]||(owner[i]&&owner[i]!==v.id)) continue;
    let wn=-1; for (const [dx,dy] of DIRS){ const j=(y+dy)*W+x+dx; if (type[j]<=1){ wn=j; break; } }
    if (wn<0 || waterAround(wn,4)<30) continue;
    let near=false; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) if (bAt[(y+dy)*W+x+dx]) near=true; if (near) continue;
    best=i; bd=d;
  }
  return best;
}
function dockOf(b){
  if (b.dock!==undefined && type[b.dock]<=1) return b.dock;
  let best=-1, bn=-1; for (const [dx,dy] of DIRS){ const j=(b.y+dy)*W+b.x+dx; if (j>=0&&j<W*H&&type[j]<=1){ const n=waterAround(j,3); if (n>bn){ bn=n; best=j; } } }
  b.dock=best; return best;
}
function newBoat(kind,b){ const d=dockOf(b); if (d<0) return null; const bt={kind,port:b,v:b.v,x:(d%W+0.5)*S,y:(((d/W)|0)+0.5)*S,path:null,pi:0,state:'cais',timer:2+rnd()*4,pass:[],facing:1,anim:rnd()*9}; boats.push(bt); return bt; }
function boatsTick(v){
  const ports=v.buildings.filter(b=>b.type==='port'); if (!ports.length) return;
  for (const b of ports){
    const mine=boats.filter(o=>o.port===b);
    const wantF=v.level>=3?2:1;
    if (mine.filter(o=>o.kind==='pesca').length<wantF) newBoat('pesca',b);
    if (!mine.some(o=>o.kind==='transporte')) newBoat('transporte',b);
  }
}
function freeTransport(v){ return boats.find(o=>o.v===v&&o.kind==='transporte'&&o.state==='cais'&&!o.port.dead); }
function goodColonySpot(L){
  if (owner[L]) return false;
  const x=L%W, y=(L/W)|0; if (x<4||y<4||x>W-5||y>H-5) return false;
  for (const o of villages) if (Math.hypot(o.cx-x,o.cy-y)<16) return false;
  let land=0; for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const tt=T_(x+dx,y+dy); if(isGrassy(tt)||tt===SAND||tt===FOREST||tt===BURNT) land++; }
  return land>=40;
}
function findIsland(bt){
  computeComps();
  const home=compId[bt.port.i];
  let landing=-1;
  const end=waterBFS(dockOf(bt.port),400,i=>{ const x=i%W,y=(i/W)|0;
    for (const [dx,dy] of DIRS){ const a=x+dx,b=y+dy; if(a<0||b<0||a>=W||b>=H) continue; const L=b*W+a;
      if (isLandC(L) && compId[L]!==home && compSize[compId[L]]>=60 && goodColonySpot(L)){ landing=L; return true; } }
    return false; });
  return end>=0 ? {path:pathTo(end), land:landing} : null;
}
function findCoastNear(bt,tv){
  computeComps();
  const tc=compId[tv.cy*W+tv.cx]; if (tc<0 || tc===compId[bt.port.i]) return null;
  waterBFS(dockOf(bt.port),400,null);
  let best=-1, bl=-1, bs=1e9;
  for (let i=0;i<W*H;i++){ if (bfsDist[i]<0) continue; const x=i%W,y=(i/W)|0;
    for (const [dx,dy] of DIRS){ const a=x+dx,b=y+dy; if(a<0||b<0||a>=W||b>=H) continue; const L=b*W+a;
      if (compId[L]===tc){ const sc=Math.hypot(a-tv.cx,b-tv.cy)*3+bfsDist[i]*0.3; if (sc<bs){ bs=sc; best=i; bl=L; } } } }
  return best>=0 ? {path:pathTo(best), land:bl} : null;
}
function boardBoat(bt,people,mission,dest){
  bt.state='embarque'; bt.timer=18; bt.mission=mission; bt.dest=dest; bt.pass=[];
  for (const c of people){ c.boardBoat=bt; c.state='embarcando'; c.job=null; c.carry=null; }
  bt.waiting=people.slice();
}
function landPassengers(bt){
  const L=bt.dest.land, lx=(L%W+0.5)*S, ly=(((L/W)|0)+0.5)*S;
  const lead=bt.pass.find(c=>c.alive&&bt.mission==='colonos');
  for (const c of bt.pass){ if (!c.alive) continue;
    c.onBoat=null; c.x=lx+(rnd()-.5)*S*0.8; c.y=ly+(rnd()-.5)*S*0.8; c.tx=c.x; c.ty=c.y; c.state='vagando'; c.wanderSet=false; c.think=0.05;
    if (bt.mission==='colonos'){ if (c.role==='policial'){ setRole(c,null); c.policeAgain=true; } c.homeK=bt.v.kingdom; c.village=null; c.hunger=Math.min(c.hunger,25); c.settler=40; c.nomad=2; c.leader=c===lead?null:lead; }
    for (let q=0;q<2;q++) spawn('steam',c.x,c.y-4);
  }
  if (bt.mission==='colonos') logEvent('⛵ Os colonos de '+bt.v.name+' desembarcaram numa nova ilha!', bt.v.kingdom.color);
  else logEvent('⛵ Soldados de '+bt.v.name+' desembarcaram perto de '+bt.dest.tv.name+'!', bt.v.kingdom.color);
  bt.pass=[];
}
function boatStep(bt,dt,sp){
  if ((bt.v.kingdom.tech||0)>=2){ sp*=1.6; if (rnd()<0.08) spawn('smoke',bt.x-bt.facing*6,bt.y-5,{s:1.5*U}); }
  if (!bt.path || bt.pi>=bt.path.length) return true;
  const c=bt.path[bt.pi], tx=(c%W+0.5)*S, ty=(((c/W)|0)+0.5)*S, dx=tx-bt.x, dy=ty-bt.y, d=Math.hypot(dx,dy);
  if (Math.abs(dx)>0.5) bt.facing=dx>0?1:-1;
  if (d<=sp*dt){ bt.x=tx; bt.y=ty; bt.pi++; return bt.pi>=bt.path.length; }
  bt.x+=dx/d*sp*dt; bt.y+=dy/d*sp*dt;
  if (rnd()<dt*6) spawn('steam',bt.x-bt.facing*7,bt.y+1,{s:1.2*U});
  return false;
}
function updateBoats(dt){
  for (let k=boats.length-1;k>=0;k--){
    const bt=boats[k]; bt.anim+=dt;
    const lost=bt.port.dead || !bt.v.alive;
    if (lost && (bt.state==='cais'||bt.state==='embarque'||bt.state==='pescando'||bt.state==='volta')){
      for (const c of creatures) if (c.boardBoat===bt) c.boardBoat=null;
      for (const c of bt.pass){ c.onBoat=null; } boats.splice(k,1); continue; }
    switch (bt.state){
      case 'cais':
        if (bt.kind==='pesca' && (bt.timer-=dt)<=0){
          const st=dockOf(bt.port); if (st<0) break;
          let cand=[]; waterBFS(st,13,i=>{ if (bfsDist[i]>=5 && rnd()<0.08) cand.push(i); return cand.length>=8; });
          if (!cand.length){ bt.timer=8; break; }
          const tgt=cand[(rnd()*cand.length)|0]; waterBFS(st,13,i=>i===tgt); bt.path=pathTo(tgt); bt.pi=0; bt.state='ida';
        }
        break;
      case 'ida': if (boatStep(bt,dt,20)){ bt.state='pescando'; bt.timer=5+rnd()*3; } break;
      case 'pescando':
        if ((bt.timer-=dt)<=0){ bt.path=bt.path.slice().reverse(); bt.pi=0; bt.state='volta'; bt.catch=7+(pop.fish>15?4:0);
          const f=creatures.find(o=>o.alive&&o.kind==='fish'&&Math.hypot(o.x-bt.x,o.y-bt.y)<3*S); if (f&&rnd()<0.35){ die(f,'pesca'); bt.catch+=4; } }
        break;
      case 'volta': if (boatStep(bt,dt,20)){ bt.state='cais'; bt.timer=3+rnd()*4; bt.v.food+=bt.catch||0; bt.catch=0; } break;
      case 'embarque': {
        bt.timer-=dt;
        const still=bt.waiting.filter(c=>c.alive&&c.boardBoat===bt);
        if (!still.length || bt.timer<=0){
          for (const c of still){ c.boardBoat=null; c.state='vagando'; }
          if (!bt.pass.length){ bt.state='cais'; break; }
          bt.path=bt.dest.path; bt.pi=0; bt.state='viagem';
          logEvent(bt.mission==='colonos'?'⛵ Um barco de '+bt.v.name+' partiu com '+bt.pass.length+(bt.pass.length===1?' colono':' colonos')+' para uma ilha distante':'⛵ Um barco de '+bt.v.name+' levou '+bt.pass.length+(bt.pass.length===1?' soldado':' soldados')+' pelo mar contra '+bt.dest.tv.name, bt.v.kingdom.color);
        }
        break; }
      case 'viagem':
        for (const c of bt.pass){ c.x=bt.x; c.y=bt.y; }
        if (boatStep(bt,dt,26)){ landPassengers(bt); bt.path=bt.path.slice().reverse(); bt.pi=0; bt.state='retorno'; }
        break;
      case 'retorno':
        if (boatStep(bt,dt,30)){ if (bt.port.dead){ boats.splice(k,1); continue; } bt.state='cais'; }
        break;
    }
  }
}
let shots=[];
function drawTechFx(){
  const sombra=eraMix?eraMix.sombria:0;
  for (const v of villages){ const tl=v.kingdom.tech||0; if (tl<3 || !v.alive) continue;
    // postes de luz nas estradas
    for (const r of v.roads){ const x=r[2]+3, y=r[3]-1;
      ctx.fillStyle='#3a3e46'; ctx.fillRect(x-0.4,y-9,0.8,9); ctx.fillRect(x-0.4,y-9,2.4,0.7);
      ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.35+0.45*sombra; ctx.drawImage(tl>=4?FX.magicGlow:FX.fireGlow,x-5,y-14,14,12); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
      ctx.fillStyle=tl>=4?'#bff8ff':'#fff0b0'; ell(ctx,x+1.8,y-8.4,0.8,0.6); }
    if (tl<4 || v.level<2) continue;
    // escudo de energia
    const cx=(v.cx+0.5)*S, cy=(v.cy+0.5)*S, R=vRad(v)*S*0.85, a=0.10+0.05*Math.sin(time*2+v.id);
    ctx.save(); ctx.globalCompositeOperation='lighter';
    const gr=ctx.createRadialGradient(cx,cy-R*0.25,R*0.2,cx,cy,R); gr.addColorStop(0,'rgba(80,220,255,0)'); gr.addColorStop(0.85,'rgba(80,220,255,'+a+')'); gr.addColorStop(1,'rgba(160,240,255,'+(a*2.4)+')');
    ctx.fillStyle=gr; ctx.beginPath(); ctx.ellipse(cx,cy,R,R*0.78,0,0,Math.PI*2); ctx.fill(); ctx.restore();
    // drones
    for (let k=0;k<3;k++){ const ang=time*(0.7+k*0.2)+k*2.1+v.id, dx=cx+Math.cos(ang)*R*0.6, dy=cy-18+Math.sin(ang)*R*0.35;
      ctx.globalAlpha=0.3; ctx.fillStyle='#000'; ell(ctx,dx,dy+20,2.4,0.8); ctx.globalAlpha=1;
      ctx.fillStyle='#2a3242'; ctx.fillRect(dx-2.4,dy-0.8,4.8,1.6); ctx.fillStyle='#8a98b0'; ctx.fillRect(dx-3.4,dy-1.6,1.6,0.4); ctx.fillRect(dx+1.8,dy-1.6,1.6,0.4);
      ctx.fillStyle=(time*3+k)%1<0.5?'#ff4a6a':'#4ff0ff'; ell(ctx,dx,dy+0.9,0.5,0.5); }
  }
  // tiros e lasers
  for (let k=shots.length-1;k>=0;k--){ const s2=shots[k], age=time-s2.t; if (age>0.18){ shots.splice(k,1); continue; }
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=1-age/0.18;
    ctx.strokeStyle=s2.k>=4?(s2.x1%2<1?'#ff5ae0':'#4ff0ff'):s2.k>=3?'#fff4c8':'#ffd27a'; ctx.lineWidth=s2.k>=4?1.6:0.7;
    ctx.beginPath(); ctx.moveTo(s2.x1,s2.y1); ctx.lineTo(s2.x2,s2.y2); ctx.stroke();
    ctx.fillStyle='#fff6d0'; ell(ctx,s2.x1,s2.y1,1.2,1.2); ctx.restore(); }
}
function drawBoats(){
  for (const b of buildings){ if (b.type!=='port') continue; const d=dockOf(b); if (d<0) continue;
    const x0=(b.x+0.5)*S, y0=(b.y+0.7)*S, x1=(d%W+0.5)*S, y1=(((d/W)|0)+0.6)*S;
    ctx.strokeStyle='#5a3c22'; ctx.lineWidth=4.4; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
    ctx.strokeStyle='#9a7046'; ctx.lineWidth=3.4; ctx.stroke();
    const n=6; ctx.fillStyle='#4a3020'; for (let k=1;k<=n;k++){ const t=k/n; ell(ctx,x0+(x1-x0)*t,y0+(y1-y0)*t+1.6,0.7,1.4); } }
  for (const bt of boats){
    if (bt.state==='cais' && bt.kind==='transporte' && boats.some(o=>o!==bt&&o.port===bt.port&&o.state==='cais'&&o.kind==='pesca')) { /* os dois dividem o cais */ }
    const x=bt.x+(bt.kind==='transporte'&&bt.state==='cais'?bt.facing*0:0), bob=Math.sin(bt.anim*2.2)*0.6, y=bt.y+bob, f=bt.facing, col=bt.v.kingdom.color;
    ctx.globalAlpha=0.35; ctx.fillStyle='#0a2a40'; ell(ctx,x,y+2.4,bt.kind==='transporte'?11:7,2.2); ctx.globalAlpha=1;
    if (bt.kind==='pesca'){
      ctx.fillStyle='#7a4e2a'; ctx.beginPath(); ctx.moveTo(x-7*f,y-3); ctx.lineTo(x+7*f,y-3.4); ctx.lineTo(x+4.6*f,y+1.2); ctx.lineTo(x-5.4*f,y+1.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#a8784a'; ctx.fillRect(Math.min(x-7*f,x+7*f),y-3.6,14,0.9);
      ctx.fillStyle='#5a3a22'; ctx.fillRect(x-0.3,y-14,0.7,11);
      ctx.fillStyle='#efe6d0'; ctx.beginPath(); ctx.moveTo(x+0.6*f,y-13.6); ctx.lineTo(x+6*f,y-4.6); ctx.lineTo(x+0.6*f,y-4.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#e8c39a'; ell(ctx,x-3.4*f,y-6.4,1.2,1.2); ctx.fillStyle='#c84a30'; ctx.fillRect(x-4.6*f-0.8,y-5.4,1.8,2.2);
      if (bt.state==='pescando'){ ctx.strokeStyle='rgba(240,235,220,.8)'; ctx.lineWidth=0.35; ctx.beginPath(); ctx.moveTo(x-3.4*f,y-6.8); ctx.quadraticCurveTo(x-9*f,y-10,x-12*f,y+0.6); ctx.stroke();
        ctx.globalAlpha=0.5+0.3*Math.sin(bt.anim*4); ctx.drawImage(FX.foam,x-12*f-2.5,y-0.2,5,1.6); ctx.globalAlpha=1; }
    } else {
      ctx.fillStyle='#6a4024'; ctx.beginPath(); ctx.moveTo(x-12*f,y-4.4); ctx.lineTo(x+12*f,y-5); ctx.lineTo(x+8*f,y+1.6); ctx.lineTo(x-9*f,y+1.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#9a6a3e'; ctx.fillRect(Math.min(x-12*f,x+12*f),y-5,24,1.1);
      ctx.fillStyle='#4a2c18'; for (let q=-2;q<=2;q++) ell(ctx,x+q*4,y-1.6,0.7,0.7);
      ctx.fillStyle='#4a3020'; ctx.fillRect(x-0.5,y-24,1,20);
      ctx.fillStyle='#f2ead6'; ctx.beginPath(); ctx.moveTo(x-8,y-22); ctx.quadraticCurveTo(x+1*f,y-17,x-8,y-6.4); ctx.lineTo(x+8,y-6.4); ctx.quadraticCurveTo(x+11*f*0+9,y-14,x+8,y-22); ctx.closePath(); ctx.fill();
      ctx.fillStyle=col; ctx.fillRect(x-8,y-15.6,16,2.6);
      ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(x,y-24); ctx.lineTo(x+5*f,y-22.8); ctx.lineTo(x,y-21.6); ctx.closePath(); ctx.fill();
      if (bt.pass.length){ for (let q=0;q<Math.min(4,bt.pass.length);q++){ const px=x+(q-1.5)*3.6; ctx.fillStyle=bt.pass[q].race==='orc'?'#6a9a4a':'#e0b48a'; ell(ctx,px,y-6.6,1.1,1.1); } }
    }
  }
}
function updateCiv(dt){
  for (const v of villages) v.pop=0;
  for (const c of creatures) if (c.village){ if (c.village.alive) c.village.pop++; else c.village=null; }
  civTimer+=dt; terrTimer+=dt;
  if (civTimer>=1.2){ civTimer=0; techTick(); leadersTick(); for (const v of [...villages]) planVillage(v); for (const v of villages) if (v.alive){ tradeTick(v); boatsTick(v); v.hasOre=oreCells.size>0 && oreNearVillage(v); } }
  if (terrTimer>=4 && villages.length){ terrTimer=0; recomputeTerritory(); }
}

// ================== BANDIDOS E POLÍCIA ==================
let lastRobLog=0;
function setRole(c,role){
  c.prof=null;
  c.role=role;
  if (role==='bandido'){ c.village=null; c.job=null; c.hide=-1; c.state='vagando'; c.loots=0; }
  if (role==='policial'){ c.maxHp=120; c.hp=120; c.arrests=0; c.carry=null; c.job=null; c.state='vagando'; }
}
function becomeBandit(c,why){
  const from=c.village; setRole(c,'bandido'); c.carry=null;
  const em=from?' em '+from.name:'';
  logEvent(why==='sombria'?`🦹 ${c.name} se perdeu na Era Sombria${em} e virou bandido`:why==='ganancia'?`🦹 ${c.name} ficou ${c.sex==='F'?'gananciosa':'ganancioso'}${em} e virou bandido`:`🦹 ${c.name} passou fome${em} e virou bandido`, '#b9a6ff');
}
function banditHide(c){
  if (c.hide>=0 && (type[c.hide]===FOREST||type[c.hide]===MANGROVE) && !owner[c.hide]) return c.hide;
  const cx=Math.floor(c.x/S), cy=Math.floor(c.y/S);
  let best=-1, bd=1e9;
  for (let k=0;k<80;k++){
    const x=cx+((rnd()-.5)*34|0), y=cy+((rnd()-.5)*34|0); if (x<1||y<1||x>=W-1||y>=H-1) continue;
    const i=y*W+x, t=type[i]; if (!(t===FOREST||t===MANGROVE) || owner[i]) continue;
    let far=1e9; for (const v of villages) far=Math.min(far,Math.hypot(v.cx-x,v.cy-y));
    if (far<9) continue;
    const d=Math.hypot(x-cx,y-cy); if (d<bd){ bd=d; best=i; }
  }
  c.hide=best; return best;
}
function rob(c,t){
  if (c.atk>0) return; c.atk=1.2;
  let got=false;
  if (t.carry){ t.carry=null; got=true; }
  else if (t.village && t.village.food>=1){ t.village.food=Math.max(0,t.village.food-4); got=true; }
  hurt(t,9,'morto pelo bandido '+c.name);
  spawn('trail',t.x,t.y-6,{k:'dust',max:.5});
  if (!t.alive){ c.kills++; winFight(c); }
  else { t.state='fugindo'; t.target=c; }
  c.carry='loot'; c.loots=(c.loots||0)+1;
  if (performance.now()-lastRobLog>9000){ lastRobLog=performance.now(); logEvent(`💰 O bandido ${c.name} assaltou ${t.name}${t.village?' em '+t.village.name:''}`, '#e0b84a'); }
  const h=banditHide(c); if (h>=0) goTo(c,(h%W+0.5)*S,(((h/W)|0)+0.6)*S,'esconder'); else { c.state='vagando'; }
}
function policeHit(c,t){
  if (c.atk>0) return; c.atk=0.8;
  spawn('spark',t.x,t.y-8);
  if (t.hp-14<=t.maxHp*0.35){ arrest(t,c); return; }
  hurt(t,14,'morto pelo policial '+c.name);
  if (rnd()<0.35) hurt(c,8,'ferido pelo bandido '+t.name);
}
function arrest(t,c){
  t.role=null; t.state='preso'; t.carry=null; t.jailed=false; t.timer=SEC_PER_YEAR*2; t.target=null;
  const v=c.village&&c.village.alive?c.village:null; t.village=v;
  if (v){ t.tx=(v.cx+0.5)*S+(rnd()-.5)*S*2; t.ty=(v.cy+1.6)*S; } else { t.tx=t.x; t.ty=t.y; t.jailed=true; }
  c.arrests=(c.arrests||0)+1; c.kills++; c.state='vagando'; c.think=0.3;
  logEvent(`🚓 O policial ${c.name} prendeu o bandido ${t.name}`, '#6fa8ff');
}
function releasePrisoner(c){
  c.state='vagando'; c.jailed=false; c.wanderSet=false; c.hunger=Math.min(c.hunger,40); c.freedY=year;   // recomeço: 10 anos sem virar bandido só por fome
  logEvent(`🔓 ${c.name} cumpriu a pena${c.village?' e voltou a viver em '+c.village.name:''}`, '#9fe0a0');
}


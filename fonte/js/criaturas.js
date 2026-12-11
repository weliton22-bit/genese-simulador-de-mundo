// Gênese — criaturas.js (parte 4 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// ================== CRIATURAS: DESENHOS ==================
function ell(g,x,y,rx,ry,rot){ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2); g.fill(); }

function sheepFrame(f){ // 0 e 1: andando, 2: comendo
  return mk4(17,14,8.5,12.6,g=>{
    const a=f===1?0.9:f===0?-0.9:0;
    g.fillStyle='#2c2624'; g.fillRect(5.2-a,8.8,1.3,3.8); g.fillRect(11.6+a,8.8,1.3,3.8);
    g.fillStyle='#3d3532'; g.fillRect(4+a,9,1.3,3.7); g.fillRect(10.3-a,9,1.3,3.7);
    const gr=g.createRadialGradient(6,4,0.5,8,7,7.8); gr.addColorStop(0,'#ffffff'); gr.addColorStop(0.55,'#efe9de'); gr.addColorStop(1,'#b9b0a2');
    g.fillStyle=gr;
    for (const b of [[4.6,7.4,2.9],[7.6,6.1,3.3],[10.6,7.1,2.9],[6.2,8.7,2.8],[9.6,8.7,2.8],[8.2,4.8,2.4],[5.6,5.4,2]]) { g.beginPath(); g.arc(b[0],b[1],b[2],0,7); g.fill(); }
    const hx=f===2?13.6:13.7, hy=f===2?9.6:6.2;
    g.fillStyle='#3d3633'; ell(g,hx,hy,1.9,2.3,0.35);
    g.fillStyle='#5f5550'; ell(g,hx-1.3,hy-1.6,1.15,0.6,-0.5);
    g.fillStyle='#fff'; ell(g,hx+0.6,hy-0.45,0.5,0.5); g.fillStyle='#111'; ell(g,hx+0.75,hy-0.45,0.27,0.27);
  });
}
function wolfFrame(f){
  return mk4(22,15,11,13.6,g=>{
    const a=f===1?1:f===0?-1:0;
    g.fillStyle='#3d3d45'; g.fillRect(6-a,8.6,1.4,4.8); g.fillRect(15+a,8.6,1.4,4.8);
    g.fillStyle='#4d4d56'; g.fillRect(4.6+a,8.8,1.4,4.6); g.fillRect(13.4-a,8.8,1.4,4.6);
    g.fillStyle='#6a6a74'; g.beginPath(); g.moveTo(4.5,6.6); g.quadraticCurveTo(0.6,7.2,0.8,10.6); g.quadraticCurveTo(2.6,8.6,5,8.4); g.fill();
    const gr=g.createLinearGradient(0,4,0,11); gr.addColorStop(0,'#b3b3bb'); gr.addColorStop(1,'#55555f');
    g.fillStyle=gr; ell(g,10,7.9,6.6,3.2);
    g.fillStyle='#d4d0c8'; ell(g,10.6,9.9,4.4,1.1);
    g.fillStyle=gr; ell(g,16.8,5.9,2.7,2.6);
    g.fillStyle='#93939c'; ell(g,19.4,6.9,1.9,1.15,0.1);
    g.fillStyle='#111'; ell(g,21,6.7,0.55,0.5);
    g.fillStyle='#56565f'; g.beginPath(); g.moveTo(15.2,4.3); g.lineTo(15.6,1.2); g.lineTo(17,3.7); g.fill();
    g.beginPath(); g.moveTo(16.9,3.9); g.lineTo(18,1.4); g.lineTo(18.6,4.4); g.fill();
    g.fillStyle='#ffd24a'; ell(g,17.9,5.4,0.5,0.45);
  });
}
const HUMAN_LOOKS=[
  ['#c0503c','#7e2b20','#f1c7a0','#4a2c18'],['#3d72b8','#1f3f70','#e0b088','#1d140e'],['#4f9a52','#2a5a2c','#c58b5e','#2b1a10'],
  ['#d9a63a','#8f6518','#f3d2b0','#b8862e'],['#8a5bb0','#4c2c6a','#8d5a3a','#120c08'],['#e0e0d6','#8f8f86','#f1c7a0','#7a4a24'],
  ['#2f8f8a','#185450','#b37a4e','#d9d2c4'],['#a8743e','#5e3d1c','#e0b088','#3a2414'],
];
function humanFrame(f,look){
  const [tun,tunD,skin,hair]=look;
  return mk4(12,19,6,18.2,g=>{
    const a=f===1?1:f===0?-1:0;
    g.fillStyle='#3a2b20'; g.fillRect(4.2+a*0.5,12.6,1.6,5.4-(a>0?0.5:0)); g.fillRect(6.4-a*0.5,12.6,1.6,5.4-(a<0?0.5:0));
    g.fillStyle='#24180f'; g.fillRect(4+a*0.5,17.3,2,0.9); g.fillRect(6.3-a*0.5,17.3,2,0.9);
    g.fillStyle=skin; g.fillRect(2.3,8.4-a*0.4,1.3,4.3); g.fillRect(8.5,8.4+a*0.4,1.3,4.3);
    const gr=g.createLinearGradient(3,7,9,14); gr.addColorStop(0,tun); gr.addColorStop(1,tunD);
    g.fillStyle=gr; g.beginPath(); g.roundRect(3.1,7.5,5.9,6.4,1.7); g.fill();
    g.fillStyle='rgba(60,36,18,.9)'; g.fillRect(3.1,11.1,5.9,0.8);
    const sg=g.createRadialGradient(5.3,4.2,0.3,6.1,5,3); sg.addColorStop(0,'#fff3e2'); sg.addColorStop(0.35,skin); sg.addColorStop(1,'rgba(0,0,0,0.25)');
    g.fillStyle=skin; g.beginPath(); g.arc(6.1,5,2.75,0,7); g.fill();
    g.fillStyle=sg; g.beginPath(); g.arc(6.1,5,2.75,0,7); g.fill();
    g.fillStyle=hair; g.beginPath(); g.arc(6.0,4.6,2.9,Math.PI*0.95,Math.PI*2.05); g.fill(); g.fillRect(3.1,4.4,1.4,2.4);
    g.fillStyle='#1b1410'; ell(g,7.4,5.3,0.38,0.42);
  });
}
function chickenFrame(f,body,bodyD,wing){
  return mk4(11,11,5.5,10.4,g=>{
    const a=f===1?0.7:f===0?-0.7:0;
    g.fillStyle='#d99a2a'; g.fillRect(4.1+a,7.4,0.7,2.8); g.fillRect(6+-a,7.4,0.7,2.8);
    g.fillRect(3.7+a,10,1.4,0.5); g.fillRect(5.6-a,10,1.4,0.5);
    g.fillStyle=bodyD; g.beginPath(); g.moveTo(2.4,5.6); g.quadraticCurveTo(0.4,2.6,1.6,2); g.quadraticCurveTo(2.6,3.2,3.6,4.6); g.fill();
    const gr=g.createRadialGradient(4.4,4.6,0.4,5.2,6,4.2); gr.addColorStop(0,'#ffffff'); gr.addColorStop(0.3,body); gr.addColorStop(1,bodyD);
    g.fillStyle=gr; ell(g,5,6.2,3.5,2.7);
    g.fillStyle=wing; ell(g,4.5,6.4,2,1.3,-0.25);
    const hx=f===2?8.6:7.9, hy=f===2?7.4:3.4;
    g.fillStyle=gr; ell(g,hx,hy,1.55,1.6);
    if (f!==2){ g.fillStyle=body; g.fillRect(6.6,3.8,1.6,2.4); }
    g.fillStyle='#d8322a'; ell(g,hx-0.3,hy-1.5,0.55,0.55); ell(g,hx+0.4,hy-1.6,0.5,0.5); ell(g,hx+0.7,hy+1,0.35,0.55);
    g.fillStyle='#f2b630'; g.beginPath(); g.moveTo(hx+1.3,hy-0.3); g.lineTo(hx+2.5,hy+0.1); g.lineTo(hx+1.3,hy+0.5); g.fill();
    g.fillStyle='#111'; ell(g,hx+0.5,hy-0.3,0.27,0.27);
  });
}
function crabFrame(f,shell,shellD,claw,leg,big){
  return mk4(13,8,6.5,7.5,g=>{
    const a=f===1?0.45:f===0?-0.45:0;
    g.strokeStyle=leg; g.lineWidth=0.55; g.lineCap='round';
    for (let k=0;k<3;k++){ const o=(k%2?a:-a);
      g.beginPath(); g.moveTo(4.4,4.8+k*0.5); g.quadraticCurveTo(2.4,4.4+k*0.7,1.4,6.4+k*0.45+o); g.stroke();
      g.beginPath(); g.moveTo(8.6,4.8+k*0.5); g.quadraticCurveTo(10.6,4.4+k*0.7,11.6,6.4+k*0.45-o); g.stroke(); }
    const up=f===2?-0.8:0;
    g.lineWidth=0.7; g.beginPath(); g.moveTo(4.2,4); g.lineTo(2.6,3+up); g.moveTo(8.8,4); g.lineTo(big?10:10.4,3+up); g.stroke();
    g.fillStyle=claw; ell(g,2.2,2.6+up,1.2,0.95,-0.4); ell(g,big?10.6:10.8,big?2.4+up:2.6+up,big?2:1.2,big?1.45:0.95,0.4);
    g.fillStyle='rgba(0,0,0,.25)'; ell(g,big?11.3:11.2,big?2.8+up:2.9+up,big?0.9:0.5,0.35,0.4);
    const gr=g.createRadialGradient(5.6,3.6,0.3,6.5,4.8,3.8); gr.addColorStop(0,'#ffffff'); gr.addColorStop(0.25,shell); gr.addColorStop(1,shellD);
    g.fillStyle=gr; ell(g,6.5,4.8,3.4,2.3);
    g.strokeStyle=shellD; g.lineWidth=0.5; g.beginPath(); g.moveTo(5.4,2.9); g.lineTo(5.2,1.7); g.moveTo(7.6,2.9); g.lineTo(7.8,1.7); g.stroke();
    g.fillStyle='#111'; ell(g,5.2,1.5,0.45,0.45); ell(g,7.8,1.5,0.45,0.45);
  });
}
function fishSprite(top,belly,fin){
  return mk4(10,5,5,2.5,g=>{
    g.fillStyle=fin; g.beginPath(); g.moveTo(1.8,2.5); g.lineTo(0.1,0.7); g.lineTo(0.5,2.5); g.lineTo(0.1,4.3); g.fill();
    const gr=g.createLinearGradient(0,0.6,0,4.4); gr.addColorStop(0,top); gr.addColorStop(1,belly);
    g.fillStyle=gr; ell(g,5.4,2.5,3.9,1.6);
    g.fillStyle=fin; g.beginPath(); g.moveTo(4.2,1.1); g.lineTo(5.8,0.1); g.lineTo(6.6,1.1); g.fill();
    g.fillStyle='rgba(255,255,255,.45)'; ell(g,5.6,1.8,2.2,0.45);
    g.fillStyle='#111'; ell(g,7.9,2.2,0.38,0.38);
  });
}
const FISH=[fishSprite('#4f86a8','#dfe9ee','#3b6886'), fishSprite('#e98a3a','#ffe2b8','#c45e1e'), fishSprite('#8aa0a8','#f2f4f2','#5d7480')];
const CSPR={
  sheep:[sheepFrame(0),sheepFrame(1),sheepFrame(2),sheepFrame(3)],
  wolf:[wolfFrame(0),wolfFrame(1),wolfFrame(2)],
  human:HUMAN_LOOKS.map(l=>[humanFrame(0,l),humanFrame(1,l),humanFrame(2,l)]),
  chicken:[['#f6f1e6','#c9bda6','#e0d6c2'],['#c47a3a','#7e4520','#a45e2c']].map(([b,d,w])=>[0,1,2,3].map(f=>chickenFrame(f,b,d,w))),
  crab:[0,1,2].map(f=>crabFrame(f,'#e8603a','#a3341a','#f28050','#b8452a',false)),
  guaiamu:[0,1,2].map(f=>crabFrame(f,'#4a7cc4','#23416e','#e4e0ee','#5d4a8a',true)),
  fish:[FISH[0]],
};
CSPR.bandit=[['#34343c','#16161c','#f1c7a0','#1d140e'],['#3a3028','#1a140f','#a8744a','#120c08']].map(l=>[humanFrame(0,l),humanFrame(1,l),humanFrame(2,l)]);
CSPR.police=[['#2f5fb5','#1b3570','#f1c7a0','#4a2c18'],['#2f5fb5','#1b3570','#8d5a3a','#120c08']].map(l=>[humanFrame(0,l),humanFrame(1,l),humanFrame(2,l)]);
function quadFrame(f,o){
  return mk4(o.w,o.h,o.fx,o.fy,g=>{
    const a=f===1?0.9:f===0?-0.9:0, ly=o.by+o.bry*0.4;
    g.fillStyle=o.legD||o.leg; g.fillRect(o.lx[1]-a,ly,o.legW,o.legL); g.fillRect(o.lx[3]+a,ly,o.legW,o.legL);
    if (o.tail) o.tail(g,a);
    g.fillStyle=o.leg; g.fillRect(o.lx[0]+a,ly+0.2,o.legW,o.legL-0.2); g.fillRect(o.lx[2]-a,ly+0.2,o.legW,o.legL-0.2);
    if (o.hoof){ g.fillStyle=o.hoof; g.fillRect(o.lx[0]+a,ly+o.legL-0.8,o.legW,0.8); g.fillRect(o.lx[2]-a,ly+o.legL-0.8,o.legW,0.8); }
    const gr=g.createLinearGradient(0,o.by-o.bry,0,o.by+o.bry); gr.addColorStop(0,o.c1); gr.addColorStop(1,o.c2);
    g.fillStyle=gr; ell(g,o.bx,o.by,o.brx,o.bry);
    if (o.belly){ g.fillStyle=o.belly; ell(g,o.bx+0.5,o.by+o.bry*0.62,o.brx*0.62,o.bry*0.28); }
    if (o.extra) o.extra(g,a);
    const eat=f===2, hx=o.hx+(eat?0.6:0), hy=eat?o.by+o.bry*0.85:o.hy;
    g.fillStyle=gr; g.beginPath(); g.moveTo(o.bx+o.brx*0.45,o.by-o.bry*0.7); g.lineTo(hx-o.hr*0.5,hy-o.hr*0.5); g.lineTo(hx,hy+o.hr*0.7); g.lineTo(o.bx+o.brx*0.75,o.by+o.bry*0.3); g.fill();
    if (o.ear) o.ear(g,hx,hy);
    g.fillStyle=o.head||gr; ell(g,hx,hy,o.hr,o.hr*0.9);
    if (o.snout){ const q=o.snout; g.fillStyle=q[4]; ell(g,hx+q[0],hy+q[1],q[2],q[3]); g.fillStyle='#1a1410'; ell(g,hx+q[0]+q[2]*0.8,hy+q[1]-q[3]*0.25,0.38,0.3); }
    g.fillStyle='#111'; ell(g,hx+o.hr*0.3,hy-o.hr*0.28,0.38,0.42);
    if (o.face) o.face(g,hx,hy);
  });
}
const quad4=o=>[0,1,2,3].map(f=>quadFrame(f,o));
function tri(g,a,b,c,d,e,f2){ g.beginPath(); g.moveTo(a,b); g.lineTo(c,d); g.lineTo(e,f2); g.fill(); }
function rabbitSet(c1,c2){ return quad4({w:12,h:10,fx:6,fy:9.4,bx:5.2,by:6.3,brx:3.4,bry:2.4,c1,c2,belly:'#f3e8d8',leg:c2,legL:1.7,legW:1.1,lx:[3,3.9,6.2,7.1],hx:8.6,hy:4.3,hr:1.75,
  snout:[1.3,0.5,0.75,0.55,'#f6ece0'], ear:(g,hx,hy)=>{ g.fillStyle=c2; ell(g,hx-0.6,hy-2.7,0.6,1.9,-0.3); g.fillStyle=c1; ell(g,hx+0.3,hy-2.9,0.6,1.9,0.1); g.fillStyle='#e6a6a6'; ell(g,hx+0.3,hy-2.9,0.26,1.2,0.1); },
  tail:g=>{ g.fillStyle='#ffffff'; ell(g,1.9,5.5,1.05,1.05); } }); }
function dogSet(c1,c2,ear){ return quad4({w:18,h:14,fx:9,fy:13,bx:8,by:8,brx:5,bry:2.6,c1,c2,belly:null,leg:c2,legL:4,legW:1.3,lx:[4.4,5.6,10,11.2],hx:13.8,hy:5.6,hr:2.2,head:c1,
  snout:[1.9,0.9,1.5,1,c1], ear:(g,hx,hy)=>{ g.fillStyle=ear; ell(g,hx-1.1,hy+0.3,0.85,1.7,0.35); },
  tail:(g,a)=>{ g.strokeStyle=c2; g.lineWidth=1.1; g.lineCap='round'; g.beginPath(); g.moveTo(3.4,7.2); g.quadraticCurveTo(1.2,5.6,1.9,3.4+a*0.4); g.stroke(); },
  face:(g,hx,hy)=>{ g.fillStyle='#d84a4a'; ell(g,hx+1.8,hy+1.9,0.5,0.4); } }); }
function cowSet(c1,c2,head,spots){ return quad4({w:24,h:18,fx:12,fy:16.6,bx:11,by:9.4,brx:7.6,bry:4,c1,c2,belly:'#f0c4bc',leg:spots?'#ece6dc':c2,legL:5,legW:1.8,hoof:'#3a2e28',lx:[5,6.6,14,15.6],hx:19.6,hy:7.2,hr:2.8,head,
  snout:[1.9,1.4,1.7,1.25,'#f0b4a8'], ear:(g,hx,hy)=>{ g.fillStyle='#efe6cc'; ell(g,hx-0.8,hy-2.6,0.5,1.1,-0.5); ell(g,hx+1,hy-2.7,0.5,1.1,0.5); g.fillStyle=head; ell(g,hx-2.4,hy-0.8,1.3,0.6,-0.3); },
  extra:g=>{ if (!spots) return; g.fillStyle='#2a2624'; ell(g,8,8,2.2,1.6,0.3); ell(g,13.6,10,1.8,1.4); ell(g,5.2,10.2,1.3,1); ell(g,16.4,7.4,1.1,0.9); },
  tail:(g,a)=>{ g.strokeStyle=c2; g.lineWidth=0.6; g.beginPath(); g.moveTo(3.6,8); g.quadraticCurveTo(2.4,10,2.8+a*0.3,13); g.stroke(); g.fillStyle='#3a2e28'; ell(g,2.8+a*0.3,13.2,0.6,0.9); } }); }
function bearSet(c1,c2,head,snout,ice){ return quad4({w:24,h:17,fx:12,fy:15.4,bx:11,by:9,brx:7.6,bry:4.4,c1,c2,belly:null,leg:c2,legL:4.4,legW:2.4,lx:[5,7,13.4,15.4],hx:19,hy:7,hr:3.2,head,
  snout:[2.4,1,1.6,1.2,snout], ear:(g,hx,hy)=>{ g.fillStyle=c2; ell(g,hx-1.8,hy-2.6,1,1); ell(g,hx+0.8,hy-2.9,1,1); },
  extra:g=>{ g.fillStyle=c1; ell(g,8.6,5.6,3.2,2); if (ice){ g.fillStyle='#a8dcf4'; for (let k=0;k<5;k++) tri(g,5+k*2.2,6,6+k*2.2,2.2-(k%2)*1.2,7+k*2.2,6); } } }); }
function foxSet(){ return quad4({w:20,h:13,fx:10,fy:12.6,bx:9,by:7.6,brx:5.6,bry:2.5,c1:'#ee8c3e',c2:'#b0501c',belly:'#f6e8d8',leg:'#3a2418',legL:4,legW:1.2,lx:[5,6.2,11.6,12.8],hx:15.4,hy:5.4,hr:2.2,head:'#e47e34',
  snout:[2.1,0.8,1.8,0.85,'#f6e8d8'], ear:(g,hx,hy)=>{ g.fillStyle='#8a3a14'; tri(g,hx-1.5,hy-1.1,hx-1,hy-4.1,hx+0.2,hy-1.5); tri(g,hx,hy-1.5,hx+0.9,hy-4.2,hx+1.5,hy-1.1); },
  tail:(g,a)=>{ g.fillStyle='#e07a30'; ell(g,2.6,7.6+a*0.2,3.4,1.5,-0.35); g.fillStyle='#fbf3e6'; ell(g,0.3,8.8,1.1,0.8,-0.3); } }); }
function cricketFrame(f){ return mk4(10,7,5,6.4,g=>{
  const j=f===1?1.2:0;
  g.strokeStyle='#4a5a22'; g.lineWidth=0.35; g.beginPath(); g.moveTo(8,3.2-j); g.quadraticCurveTo(9.6,0.6-j,9.9,0.2); g.moveTo(7.6,3.2-j); g.quadraticCurveTo(8.6,0.4-j,8.4,0); g.stroke();
  g.strokeStyle='#5a6a28'; g.lineWidth=0.6; g.beginPath(); g.moveTo(4,4.6-j); g.lineTo(2.2,2.4-j*1.4); g.lineTo(1.4,6.4); g.stroke();
  g.lineWidth=0.35; g.beginPath(); g.moveTo(6,5-j); g.lineTo(6.4,6.4); g.moveTo(7,5-j); g.lineTo(7.8,6.4); g.stroke();
  g.fillStyle='#6e8a2e'; ell(g,5,4.4-j,3.2,1.3,-0.08); g.fillStyle='#8aa83a'; ell(g,5.2,3.9-j,2.6,0.7,-0.08);
  g.fillStyle='#4e6420'; ell(g,7.8,3.9-j,1.05,1); g.fillStyle='#111'; ell(g,8.2,3.6-j,0.3,0.3);
  if (f===2){ g.fillStyle='rgba(255,255,255,.7)'; ell(g,5,2.2,0.4,0.25); }
}); }
function spiderFrame(f){ return mk4(11,8,5.5,7.4,g=>{
  const a=f===1?0.6:f===0?-0.6:0;
  g.strokeStyle='#1e1612'; g.lineWidth=0.45; g.lineCap='round';
  for (let k=0;k<4;k++){ const s=(k%2?1:-1)*a, ox=3.6+k*1.3;
    g.beginPath(); g.moveTo(ox,4.6); g.quadraticCurveTo(ox-1.6,2.4+s,ox-2.4+s*0.6,7.4); g.stroke();
    g.beginPath(); g.moveTo(ox,4.6); g.quadraticCurveTo(ox+1.6,2.4-s,ox+2.4-s*0.6,7.4); g.stroke(); }
  g.fillStyle='#2a201a'; ell(g,3.8,4.4,2.6,2); g.fillStyle='#3a2c22'; ell(g,7.4,4.8,1.6,1.3);
  g.fillStyle='#c8342a'; ell(g,3.4,3.9,0.9,0.6); g.fillStyle='#fff'; ell(g,8.2,4.4,0.32,0.32); ell(g,8.5,4.9,0.28,0.28);
  g.fillStyle='rgba(255,255,255,.15)'; ell(g,3.2,3.2,1.2,0.5);
}); }
function catSet(c1,c2,stripes){ return quad4({w:15,h:12,fx:7.5,fy:11.4,bx:6.6,by:7,brx:4.2,bry:2.1,c1,c2,belly:'#f4ece0',leg:c1,legL:3.2,legW:1,lx:[3.4,4.4,8.6,9.6],hx:11.6,hy:4.8,hr:2,head:c1,
  snout:[1.2,0.7,0.8,0.65,'#f4ece0'], ear:(g,hx,hy)=>{ g.fillStyle=c2; tri(g,hx-1.6,hy-0.8,hx-1.1,hy-3.3,hx-0.1,hy-1.4); tri(g,hx+0.1,hy-1.4,hx+1,hy-3.4,hx+1.5,hy-0.8); g.fillStyle='#e8a0a0'; tri(g,hx-1.3,hy-1,hx-1,hy-2.5,hx-0.5,hy-1.3); },
  extra:g=>{ if (!stripes) return; g.strokeStyle=c2; g.lineWidth=0.5; for (let k=0;k<3;k++){ g.beginPath(); g.moveTo(4.4+k*1.6,5.2); g.lineTo(4.8+k*1.6,7); g.stroke(); } },
  tail:(g,a)=>{ g.strokeStyle=c1; g.lineWidth=0.9; g.lineCap='round'; g.beginPath(); g.moveTo(2.6,6.6); g.quadraticCurveTo(0.6,5.4,1.2+a*0.3,2.2); g.stroke(); },
  face:(g,hx,hy)=>{ g.fillStyle='#4a8a3a'; ell(g,hx+0.7,hy-0.3,0.35,0.42); } }); }
function frogFrame(f,c1,c2,eye,belly){
  return mk4(9,7,4.5,6.6,g=>{
    const j=f===1?1:0;
    g.fillStyle=c2; ell(g,2.3-j*0.8,5.6,1.8,0.9,-0.3);
    g.fillStyle=c1; ell(g,4.4,4.6-j*0.6,2.9,1.9);
    g.fillStyle=belly; ell(g,4.9,5.6-j*0.6,2,0.8);
    g.fillStyle=c2; g.fillRect(6,5.4-j*0.4,0.7,1.3);
    g.fillStyle=c1; ell(g,5.4,2.9-j*0.6,1.05,1.05); ell(g,3.7,3.1-j*0.6,0.95,0.95);
    g.fillStyle=eye; ell(g,5.6,2.8-j*0.6,0.62,0.62); g.fillStyle='#111'; ell(g,5.8,2.8-j*0.6,0.28,0.42);
    g.fillStyle='rgba(0,0,0,.2)'; ell(g,3.8,4.1,0.5,0.4); ell(g,4.9,4.7,0.4,0.3);
    if (f===2){ g.strokeStyle='#e0506a'; g.lineWidth=0.4; g.beginPath(); g.moveTo(7,4.4); g.lineTo(8.8,4.9); g.stroke(); }
  });
}
function snakeFrame(f,c1,c2,band){
  return mk4(18,7,9,6.2,g=>{
    const ph=(f===3?0:f)*1.6, pts=[];
    for (let k=0;k<=12;k++) pts.push([1+k*1.15, 4.8+Math.sin(k*0.9+ph)*1.1*(k<11?1:0.3)-(k>10?(k-10)*0.6:0)]);
    g.lineCap='round'; g.lineJoin='round';
    for (const [col,w] of [[c2,2.2],[c1,1.6]]){ g.strokeStyle=col; g.lineWidth=w; g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for (const q of pts) g.lineTo(q[0],q[1]); g.stroke(); }
    g.fillStyle=band; for (let k=2;k<11;k+=2) ell(g,pts[k][0],pts[k][1],0.36,0.75);
    const h=pts[12]; g.fillStyle=c1; ell(g,h[0]+1.1,h[1]-0.3,1.7,1.15); g.fillStyle='#111'; ell(g,h[0]+1.8,h[1]-0.75,0.3,0.3);
    if (f===2){ g.strokeStyle='#e0304a'; g.lineWidth=0.3; g.beginPath(); g.moveTo(h[0]+2.7,h[1]-0.2); g.lineTo(h[0]+4,h[1]-0.2); g.lineTo(h[0]+4.5,h[1]-0.7); g.moveTo(h[0]+4,h[1]-0.2); g.lineTo(h[0]+4.5,h[1]+0.3); g.stroke(); }
  });
}
function monkeyFrame(f,fur,face){
  return mk4(12,15,6,14.4,g=>{
    const a=f===1?0.8:f===0?-0.8:0;
    g.strokeStyle=fur; g.lineWidth=0.9; g.lineCap='round'; g.beginPath(); g.moveTo(3.6,10); g.quadraticCurveTo(0.2,10,0.8,6.5); g.quadraticCurveTo(1.4,5,2.6,6); g.stroke();
    g.fillStyle=fur; g.fillRect(4.2+a*0.5,10.6,1.3,3.6); g.fillRect(6.6-a*0.5,10.6,1.3,3.6);
    ell(g,6,9,2.8,3.2); g.fillStyle=face; ell(g,6.4,9.7,1.6,2);
    g.fillStyle=fur; g.fillRect(3.1,7.2+a*0.4,1.1,4.6); g.fillRect(8.2,f===2?5.2:7.2-a*0.4,1.1,4.6);
    ell(g,6.4,4.4,2.5,2.4); ell(g,3.9,4.2,0.85,0.95); ell(g,8.9,4.2,0.85,0.95);
    g.fillStyle=face; ell(g,6.8,4.9,1.75,1.5); ell(g,3.9,4.2,0.45,0.55); ell(g,8.9,4.2,0.45,0.55);
    g.fillStyle='#111'; ell(g,6.2,4.4,0.3,0.36); ell(g,7.6,4.4,0.3,0.36);
    if (f===2){ g.fillStyle='#f2d23a'; ell(g,9.2,4.6,0.6,1.4,0.5); }
  });
}
function sealFrame(f,c1,c2){
  return mk4(18,9,9,8.4,g=>{
    const a=f===1?0.5:f===0?-0.5:0, up=f===2?1:0;
    g.fillStyle=c2; g.beginPath(); g.moveTo(3,6.4); g.lineTo(0.4,5+a); g.lineTo(0.8,7.8-a); g.closePath(); g.fill();
    const gr=g.createLinearGradient(0,2,0,8); gr.addColorStop(0,c1); gr.addColorStop(1,c2);
    g.fillStyle=gr; g.beginPath(); g.moveTo(2.6,6.6); g.quadraticCurveTo(6,8.4,12,7.6); g.quadraticCurveTo(15.6,6.6+up,15.2,3.6+up); g.quadraticCurveTo(14.4,1.2+up,12,1.8+up); g.quadraticCurveTo(9,3,6,4.4); g.quadraticCurveTo(3.4,5.2,2.6,6.6); g.fill();
    g.fillStyle='rgba(0,0,0,.18)'; ell(g,7,5.4,0.5,0.4); ell(g,9.4,4.6,0.6,0.45); ell(g,5,5.9,0.4,0.3);
    g.fillStyle=c2; ell(g,10.6,7.6+a*0.3,1.6,0.6,0.5);
    g.fillStyle='#111'; ell(g,14.2,2.9+up,0.42,0.46); ell(g,15.6,3.7+up,0.36,0.3);
    g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=0.18; g.beginPath(); g.moveTo(15.4,4+up); g.lineTo(17.4,3.6+up); g.moveTo(15.4,4.2+up); g.lineTo(17.4,4.5+up); g.stroke();
  });
}
const PIRANHA=[fishSprite('#5d6d7a','#d8453a','#a83228'),fishSprite('#6a7480','#e8603a','#b84030')];
CSPR.rabbit=[rabbitSet('#c9a27a','#8a6a48'),rabbitSet('#b8b4ac','#7a766e'),rabbitSet('#f4f1ea','#c8c2b6')];
CSPR.dog=[dogSet('#b07a42','#6e4824','#5a3818'),dogSet('#f0ece4','#9a948c','#2a2622'),dogSet('#e0b860','#a07a30','#8a6420')];
CSPR.cow=[cowSet('#fbf8f2','#cfc8bc','#f6f2ea',true),cowSet('#a8703e','#6e4422','#9e6838',false)];
CSPR.bear=[bearSet('#7a5434','#3e2a18','#6e4a2c','#b08a66',false)];
CSPR.bearking=[bearSet('#f6f4ee','#b4b6c4','#eeede8','#d8d4cc',true)];
CSPR.fox=[foxSet()];
// ---- animais especiais (Pacote Fauna) ----
function deerSet(c1,c2){ return quad4({w:24,h:22,fx:12,fy:21,bx:11,by:13,brx:6.6,bry:3,c1,c2,belly:'#f2e6d4',leg:c2,legL:7,legW:1.2,hoof:'#2a1e16',lx:[6,7.4,13.6,15],hx:18.6,hy:8.6,hr:2.2,head:c1,
  snout:[1.7,0.9,1.4,0.9,'#d8c0a0'],
  ear:(g,hx,hy)=>{ g.fillStyle=c1; ell(g,hx-1.8,hy-1.4,0.6,1.3,-0.7); g.strokeStyle='#efe2c4'; g.lineWidth=0.55; g.lineCap='round'; g.beginPath();
    g.moveTo(hx-0.4,hy-1.6); g.lineTo(hx-1.2,hy-6); g.moveTo(hx-0.9,hy-4); g.lineTo(hx-2.8,hy-5.2); g.moveTo(hx-1.1,hy-5.2); g.lineTo(hx+0.2,hy-7.2);
    g.moveTo(hx+0.4,hy-1.6); g.lineTo(hx+1.4,hy-5.6); g.moveTo(hx+1,hy-4); g.lineTo(hx+2.8,hy-4.8); g.stroke(); },
  extra:g=>{ g.fillStyle='rgba(255,248,230,.75)'; for (const [x,y] of [[8,11.6],[10.4,11],[12.6,11.8],[9.4,13],[14,12.6]]) ell(g,x,y,0.55,0.45); },
  tail:(g,a)=>{ g.fillStyle='#f6f0e4'; ell(g,4.6,11.6+a*0.2,1,1.3,0.4); } }); }
function boarSet(){ return quad4({w:20,h:13,fx:10,fy:12.6,bx:9,by:7.4,brx:6,bry:3.4,c1:'#6a5240',c2:'#3a2a1e',belly:null,leg:'#2e2218',legL:3.2,legW:1.5,hoof:'#1a120c',lx:[4.6,6,12,13.4],hx:15.6,hy:7.4,hr:2.6,head:'#5a4434',
  snout:[2.2,1,1.3,1.1,'#9a7866'],
  ear:(g,hx,hy)=>{ g.fillStyle='#3a2a1e'; tri(g,hx-1.6,hy-1.6,hx-1.2,hy-4,hx+0.2,hy-2); },
  extra:g=>{ g.fillStyle='#2a1e14'; for (let k=0;k<7;k++) tri(g,5.4+k*1.3,4.6,6+k*1.3,2.6-(k%2)*0.6,6.8+k*1.3,4.6); },
  face:(g,hx,hy)=>{ g.fillStyle='#f2ecd8'; g.beginPath(); g.moveTo(hx+2,hy+1.3); g.quadraticCurveTo(hx+3.2,hy+0.8,hx+3.4,hy-0.4); g.lineTo(hx+2.6,hy+1.6); g.fill(); },
  tail:(g,a)=>{ g.strokeStyle='#2e2218'; g.lineWidth=0.6; g.beginPath(); g.moveTo(3,6.6); g.quadraticCurveTo(1.6,7+a*0.3,2,8.6); g.stroke(); } }); }
function crocFrame(f){ return mk4(32,10,16,8.6,g=>{
  const a=f===1?1:f===0?-1:0;
  g.fillStyle='#2e4220'; g.fillRect(10+a,6,1.6,2.6); g.fillRect(19-a,6,1.6,2.6);
  g.fillStyle='#3e5a2a'; g.beginPath(); g.moveTo(10,4); g.quadraticCurveTo(4,4.6+a*0.4,0.4,6.4); g.quadraticCurveTo(5,7.2,10,7.2); g.fill();
  const gr=g.createLinearGradient(0,3,0,8); gr.addColorStop(0,'#5a7a3a'); gr.addColorStop(1,'#33491f'); g.fillStyle=gr; ell(g,15.5,5.6,7,2.4);
  g.fillStyle='#b0b47a'; ell(g,16,7,5.4,0.8);
  g.fillStyle='#4e6c32'; ell(g,23,5,2.6,1.8); g.beginPath(); g.moveTo(23,3.8); g.lineTo(31.4,5.1); g.lineTo(31,6.4); g.lineTo(23,6.8); g.fill();
  if (f===2){ g.fillStyle='#8a2a22'; g.beginPath(); g.moveTo(24,5.4); g.lineTo(31,4.2); g.lineTo(31,5.8); g.fill(); g.fillStyle='#f4f0dc'; for (let k=0;k<4;k++) tri(g,25+k*1.5,5.3,25.6+k*1.5,6,26.2+k*1.5,5.2); }
  g.fillStyle='#e8d040'; ell(g,23.4,3.9,0.7,0.6); g.fillStyle='#111'; ell(g,23.6,3.9,0.25,0.5);
  g.fillStyle='#2a3c18'; for (let k=0;k<7;k++) ell(g,9.5+k*2,3.4+Math.abs(k-3)*0.12,0.7,0.45);
}); }
// aves: 0 e 1 batendo as asas, 2 pousada, 3 planando
function birdFrame(f,o){ return mk4(24,18,12,16,g=>{
  const perch=f===2, up=f===0, mid=f===3, by=perch?11:9;
  g.fillStyle=o.tail; g.beginPath(); g.moveTo(8,by-0.6); g.lineTo(1.6,by-1.4+(perch?3:0)); g.lineTo(2,by+1.8+(perch?3:0)); g.lineTo(8,by+1.2); g.fill();
  if (o.plume){ g.strokeStyle=o.plume; g.lineWidth=0.8; g.lineCap='round'; for (let k=0;k<3;k++){ g.beginPath(); g.moveTo(5,by+0.4); g.quadraticCurveTo(1,by+2+k,-0.4+k*0.6,by+5+k*1.6); g.stroke(); } }
  const wy=up?-6.5:mid?-0.8:5.5;
  if (!perch){ g.fillStyle=o.wingD; g.beginPath(); g.moveTo(10,by-0.6); g.quadraticCurveTo(12.5,by+wy*0.6-1,15.5,by+wy*0.9); g.lineTo(13.4,by+0.4); g.fill(); }
  const gr=g.createLinearGradient(0,by-3,0,by+3); gr.addColorStop(0,o.c1); gr.addColorStop(1,o.c2); g.fillStyle=gr; ell(g,11,by,4.6,2.7,perch?-0.35:-0.08);
  const hx=perch?15:16, hy=perch?by-4:by-1.8; g.fillStyle=o.head; ell(g,hx,hy,2.1,1.9);
  g.fillStyle=o.beak; g.beginPath(); g.moveTo(hx+1.6,hy-0.6); g.quadraticCurveTo(hx+4,hy-0.2,hx+3.2,hy+1.4); g.lineTo(hx+1.6,hy+0.8); g.fill();
  g.fillStyle='#111'; ell(g,hx+0.7,hy-0.5,0.42,0.42);
  if (o.crest){ g.fillStyle=o.crest; tri(g,hx-1,hy-1.4,hx-2.6,hy-4.2,hx+0.4,hy-1.8); tri(g,hx,hy-1.6,hx+0.2,hy-4.6,hx+1.2,hy-1.6); }
  if (perch){ g.fillStyle=o.wing; ell(g,10.4,by-0.2,4,1.8,-0.35); g.strokeStyle=o.beak; g.lineWidth=0.6; g.beginPath(); g.moveTo(11,by+2.4); g.lineTo(11,by+5); g.moveTo(12.4,by+2.2); g.lineTo(12.6,by+5); g.stroke(); }
  else { g.fillStyle=o.wing; g.beginPath(); g.moveTo(9,by-0.4); g.quadraticCurveTo(10,by+wy-1.4,5.6+(mid?-2:0),by+wy*1.25); g.quadraticCurveTo(10.5,by+wy*0.55,13.2,by+0.6); g.fill(); }
}); }
const EAGLE={c1:'#6a4426',c2:'#3e2614',head:'#f4f0e6',beak:'#e8b830',wing:'#5a381e',wingD:'#3a2412',tail:'#f0ece0'};
const PHOENIX={c1:'#ffb43a',c2:'#e0461e',head:'#ffd860',beak:'#ffe9a0',wing:'#ff7a2a',wingD:'#c8321a',tail:'#ff9a30',plume:'#ffd24a',crest:'#ff5a2a'};
CSPR.grizzly=[bearSet('#9a6a3c','#4e331c','#8a5e36','#c8a07a',false)];
CSPR.deer=[deerSet('#b07a46','#7a5030'),deerSet('#a0683a','#6a4226')];
CSPR.boar=[boarSet()];
CSPR.croc=[[0,1,2,3].map(crocFrame)];
CSPR.eagle=[[0,1,2,3].map(f=>birdFrame(f,EAGLE))];
CSPR.phoenix=[[0,1,2,3].map(f=>birdFrame(f,PHOENIX))];
CSPR.frog=[[0,1,2,3].map(f=>frogFrame(f,'#6a8a3a','#4a6626','#e8c84a','#d8d0a0')),[0,1,2,3].map(f=>frogFrame(f,'#8a7a4a','#5e5230','#e0b040','#e0d4b0'))];
CSPR.cricket=[[0,1,2,3].map(cricketFrame)];
CSPR.spider=[[0,1,2,3].map(spiderFrame)];
CSPR.cat=[catSet('#e8a050','#a8602a',true),catSet('#5e5854','#2e2a28',false),catSet('#f2eee6','#bdb6aa',false),catSet('#8a8580','#4a4642',true)];
CSPR.treefrog=[[0,1,2,3].map(f=>frogFrame(f,'#5cd04a','#2f8a2a','#e8402a','#e8f0c0'))];
CSPR.snake=[[0,1,2,3].map(f=>snakeFrame(f,'#6a8a2a','#3a5016','#2a3a10')),[0,1,2,3].map(f=>snakeFrame(f,'#b86a2a','#6a3410','#f0d070'))];
CSPR.serpent=[[0,1,2,3].map(f=>snakeFrame(f,'#2f7a4a','#123a22','#e0b83a'))];
CSPR.monkey=[[0,1,2,3].map(f=>monkeyFrame(f,'#7a4e2c','#e8c09a')),[0,1,2,3].map(f=>monkeyFrame(f,'#4a3a30','#d8b898'))];
CSPR.seal=[[0,1,2,3].map(f=>sealFrame(f,'#9aa4ac','#5a646c')),[0,1,2,3].map(f=>sealFrame(f,'#7a6a5a','#4a3e34'))];
const ORC_SYL=['gr','ug','ok','rak','zug','mor','gash','dur','bol','krag','nar','thok','ur','grim','skar','ruk'];
function orcName(){ const a=()=>ORC_SYL[(rnd()*ORC_SYL.length)|0]; const n=a()+a()+(rnd()<0.4?a():''); return n[0].toUpperCase()+n.slice(1)+' '+(['Quebra-Osso','Presa-Negra','Punho-Duro','Cinzento','Rasga-Couro','Olho-Rubro','Mão-Pesada'][(rnd()*7)|0]); }
const baseHp=c=>(c.race==='orc'?140:100)*(c.heroT?1.4:1);
function setRace(c,race){ if (race!=='orc') return; c.race='orc'; c.maxHp=c.hp=140; c.name=orcName(); }
CSPR.orc=[['#6a4a2e','#3a2716','#7aa04e','#1a1a14'],['#5a3a30','#2e1c16','#8aa656','#2a2018']].map(l=>[humanFrame(0,l),humanFrame(1,l),humanFrame(2,l)]);
function humanSet(c){ if (c.race==='orc') return CSPR.orc[c.look&1]; return c.role==='bandido'?CSPR.bandit[c.look&1]:c.role==='policial'?CSPR.police[c.look&1]:framesFor(c.kind,c.look); }
function orcFace(g,hx,hy,f,sc){
  g.fillStyle='#5e8a3a'; g.beginPath(); g.moveTo(hx-f*2.4*sc,hy-14.2*sc); g.lineTo(hx-f*4.4*sc,hy-15.6*sc); g.lineTo(hx-f*2.6*sc,hy-12.6*sc); g.fill();
  g.fillStyle='#2a2a1c'; g.fillRect(hx+f*0.4*sc-(f<0?2.6*sc:0),hy-14.2*sc,2.6*sc,0.55*sc);
  g.fillStyle='#f4eed8'; g.beginPath(); g.moveTo(hx+f*1.2*sc,hy-11.6*sc); g.lineTo(hx+f*1.5*sc,hy-13*sc); g.lineTo(hx+f*1.9*sc,hy-11.6*sc); g.fill();
  g.beginPath(); g.moveTo(hx+f*2.3*sc,hy-11.7*sc); g.lineTo(hx+f*2.6*sc,hy-12.9*sc); g.lineTo(hx+f*2.9*sc,hy-11.7*sc); g.fill();
  g.fillStyle='#e0402a'; ell(g,hx+f*1.5*sc,hy-13.3*sc,0.35*sc,0.3*sc);
}
function roleGearOn(g,role,state,hx,hy,f,sc,race,col){
  if (race==='orc'){
    orcFace(g,hx,hy,f,sc);
    if (role==='soldado'){
      g.strokeStyle='#4a3220'; g.lineWidth=0.9*sc; g.beginPath(); g.moveTo(hx+f*3.4*sc,hy-4*sc); g.lineTo(hx+f*3.4*sc,hy-18*sc); g.stroke();
      g.fillStyle='#b9bec4'; g.beginPath(); g.moveTo(hx+f*3.4*sc,hy-18.4*sc); g.quadraticCurveTo(hx+f*7.6*sc,hy-17*sc,hx+f*6.6*sc,hy-13.4*sc); g.lineTo(hx+f*3.4*sc,hy-14.6*sc); g.fill();
      g.fillStyle='#e6dcc0'; ell(g,hx-f*2.6*sc,hy-8.6*sc,2.7*sc,3.1*sc); g.fillStyle=col||'#888'; g.fillRect(hx-f*2.6*sc-0.7*sc,hy-11.4*sc,1.4*sc,5.6*sc);
      g.fillStyle='#e6dcc0'; g.beginPath(); g.moveTo(hx-2.2*sc,hy-15.6*sc); g.lineTo(hx-3.4*sc,hy-18.4*sc); g.lineTo(hx-1.2*sc,hy-16.2*sc); g.fill(); g.beginPath(); g.moveTo(hx+2.4*sc,hy-15.6*sc); g.lineTo(hx+3.6*sc,hy-18.4*sc); g.lineTo(hx+1.4*sc,hy-16.2*sc); g.fill();
    }
    return;
  }
  if (role==='bandido'){
    g.fillStyle='#202026'; g.beginPath(); g.arc(hx+f*0.1*sc,hy-13.5*sc,3.15*sc,Math.PI*0.95,Math.PI*2.05); g.fill(); g.fillRect(f>0?hx-3.05*sc:hx+1.75*sc,hy-13.6*sc,1.3*sc,3.4*sc);
    g.fillStyle='#0e0e12'; g.fillRect(hx-2.7*sc,hy-13.6*sc,5.6*sc,1.25*sc);
    g.fillStyle='#e8e8e8'; g.fillRect(hx+f*1.0*sc-0.35*sc,hy-13.3*sc,0.7*sc,0.55*sc);
  } else if (role==='policial'){
    g.fillStyle='#16234a'; g.beginPath(); g.arc(hx+f*0.1*sc,hy-14.3*sc,2.95*sc,Math.PI,0); g.fill(); g.fillRect(hx-2.85*sc,hy-14.6*sc,5.9*sc,0.9*sc);
    g.fillStyle='#0d1530'; ell(g,hx+f*2.4*sc,hy-13.85*sc,1.7*sc,0.5*sc);
    g.fillStyle='#f2c230'; ell(g,hx+f*0.1*sc,hy-15.6*sc,0.6*sc,0.5*sc); ell(g,hx+f*1.5*sc,hy-9.8*sc,0.6*sc,0.6*sc);
    if (state==='perseguindo'){ g.strokeStyle='#1a1a1a'; g.lineWidth=0.8*sc; g.beginPath(); g.moveTo(hx+f*3.3*sc,hy-7*sc); g.lineTo(hx+f*6.8*sc,hy-11*sc); g.stroke(); }
  }
}
function framesFor(kind,look){ const s=CSPR[kind]; return s[0].c ? s : s[(look||0)%s.length]; }
FX.shadow=glowSprite(16,[[0,'rgba(10,18,6,.55)'],[0.6,'rgba(10,18,6,.3)'],[1,'rgba(10,18,6,0)']]);
FX.blood=glowSprite(8,[[0,'rgba(170,20,20,.95)'],[1,'rgba(170,20,20,0)']]);

// ================== CRIATURAS: COMPORTAMENTO ==================
const SEC_PER_YEAR = TICKS_PER_YEAR / TICKS_PER_SEC;    // 20 segundos = 1 ano (em 1x)
const KINDS = {
  sheep:{label:'Ovelha', emoji:'🐑', speed:11, run:27, hunger:2.4, adult:1,   age:[10,14], breedCd:30, cap:160, hp:40,  wander:3},
  wolf: {label:'Lobo',   emoji:'🐺', speed:13, run:31, hunger:1.6, adult:1.5, age:[12,16], breedCd:40, cap:110, hp:70,  wander:6},
  human:{label:'Humano', emoji:'🧑', speed:12, run:25, hunger:1.5, adult:14,  age:[50,75], breedCd:30, cap:400, hp:100, wander:4},
  chicken:{label:'Galinha', emoji:'🐔', speed:9,  run:23, hunger:2.6, adult:0.6, age:[6,9],  breedCd:16, cap:220, hp:18, wander:2.5, prey:true, litter:[1,3], size:0.8, crowd:9},
  fish:   {label:'Cardume de peixes', emoji:'🐟', speed:10, run:22, hunger:1.6, adult:0.7, age:[5,8], breedCd:18, cap:200, hp:16, wander:4, prey:true, litter:[1,2], habitat:'water', crowd:6},
  crab:   {label:'Caranguejo', emoji:'🦀', speed:6, run:14, hunger:1.4, adult:0.8, age:[6,9],  breedCd:22, cap:160, hp:16, wander:2, prey:true, litter:[1,2], habitat:'beach', size:0.62, crowd:6},
  rabbit: {label:'Coelho', emoji:'🐇', speed:12, run:30, hunger:2.4, adult:0.5, age:[6,9], breedCd:14, cap:200, hp:16, wander:3, prey:true, litter:[1,3], size:0.8, crowd:8, ai:1, food:'grass', fears:['fox','wolf','snake','dog','bear'], desc:'Vive na grama · tem muitos filhotes · foge de quase todos'},
  cow:    {label:'Vaca', fem:true, emoji:'🐄', speed:8, run:20, hunger:2, adult:1.5, age:[16,22], breedCd:36, cap:120, hp:90, wander:3, prey:true, litter:[1,1], crowd:8, ai:1, food:'grass', fears:['wolf','bear'], desc:'Vive na grama · grande e calma · as vilas caçam para comer'},
  dog:    {label:'Cão', emoji:'🐕', speed:13, run:30, hunger:1.6, adult:1, age:[12,16], breedCd:34, cap:80, hp:60, wander:5, litter:[1,2], crowd:5, ai:'dog', hunts:['rabbit','chicken'], dmg:12, desc:'Vive junto das vilas · come a comida da vila · defende de lobos, raposas e cobras'},
  fox:    {label:'Raposa', fem:true, emoji:'🦊', speed:13, run:32, hunger:1.1, adult:1, age:[10,14], breedCd:32, cap:90, hp:45, wander:6, litter:[1,2], crowd:4, ai:1, hunts:['rabbit','chicken','frog','cricket'], fears:['wolf','bear','dog'], dmg:10, desc:'Vive em campos e florestas · caça coelhos, galinhas e sapos'},
  bear:   {label:'Urso', emoji:'🐻', speed:10, run:26, hunger:1.1, adult:2, age:[20,28], breedCd:80, cap:18, hp:180, wander:7, litter:[1,1], crowd:1, huntAt:75, ai:1, hunts:['sheep','cow','rabbit','fox'], huntsHuman:true, food:'forest', dmg:26, solo:true, desc:'Vive nas florestas · forte e perigoso · come frutas e caça'},
  monkey: {label:'Macaco', emoji:'🐒', speed:12, run:28, hunger:1.8, adult:1, age:[14,20], breedCd:28, cap:140, hp:35, wander:4, litter:[1,1], crowd:9, ai:1, habitat:'forest', food:'forest', fears:['snake','bear'], desc:'Vive só nas árvores (floresta ou mangue) · come frutas'},
  snake:  {label:'Cobra', fem:true, emoji:'🐍', speed:8, run:20, hunger:0.7, adult:1, age:[10,15], breedCd:34, cap:90, hp:30, wander:3, litter:[1,3], crowd:4, ai:1, hunts:['frog','treefrog','rabbit','chicken'], fears:['bear'], dmg:14, desc:'Vive na grama e na floresta · caça sapos, pererecas e coelhos'},
  cricket:{label:'Grilo', emoji:'🦗', speed:6, run:16, hunger:1.4, adult:0.3, age:[3,5], breedCd:12, cap:110, hp:6, wander:2, prey:true, litter:[2,3], size:0.6, crowd:10, ai:1, food:'grass', fears:['spider','cat','frog','chicken'], desc:'Pula na relva e canta à noite · comida de aranhas, sapos e gatos · adora a Relva'},
  spider: {label:'Aranha', fem:true, emoji:'🕷️', speed:9, run:20, hunger:0.8, adult:0.6, age:[6,9], breedCd:20, cap:80, hp:18, wander:3, litter:[1,3], size:0.75, crowd:5, ai:1, hunts:['cricket'], fears:['chicken','cat','fox'], dmg:7, desc:'Vive na relva e nas florestas · caça grilos · adora a Relva'},
  cat:    {label:'Gato', emoji:'🐈', speed:12, run:28, hunger:0.8, adult:0.8, age:[12,18], breedCd:30, cap:70, hp:40, wander:4, litter:[1,3], size:0.9, crowd:5, ai:1, hunts:['cricket','spider','rabbit'], fears:['wolf','dog','bear'], dmg:9, desc:'Gosta da Savana e das vilas (os moradores dão comida) · caça grilos, aranhas e coelhos'},
  frog:   {label:'Sapo', emoji:'🐸', speed:7, run:16, hunger:1.6, adult:0.5, age:[5,8], breedCd:16, cap:180, hp:10, wander:2, prey:true, litter:[1,3], size:0.75, crowd:8, ai:1, habitat:'amphib', food:'wet', fears:['snake','fox'], desc:'Vive na beira da água e no mangue · come insetos'},
  treefrog:{label:'Perereca', fem:true, emoji:'🐸', speed:7, run:16, hunger:1.6, adult:0.5, age:[5,8], breedCd:16, cap:160, hp:8, wander:2, prey:true, litter:[1,3], size:0.62, crowd:8, ai:1, habitat:'forest', food:'forest', fears:['snake'], desc:'Vive nas árvores e no mangue · bem pequena e colorida'},
  piranha:{label:'Piranhas', fem:true, emoji:'🐟', school:true, speed:12, run:26, hunger:0.9, adult:0.7, age:[5,8], breedCd:22, cap:120, hp:20, wander:4, litter:[1,2], crowd:5, ai:1, habitat:'water', hunts:['fish'], dmg:12, desc:'Vivem na água em cardumes · comem os outros peixes'},
  seal:   {label:'Foca', fem:true, emoji:'🦭', speed:8, run:22, hunger:0.9, adult:1, age:[14,20], breedCd:34, cap:80, hp:60, wander:4, litter:[1,1], crowd:6, ai:1, habitat:'coast', hunts:['fish'], fears:['bear'], dmg:10, desc:'Vive na praia (areia) e no mar · pesca peixes'},
  bearking:{label:'Urso-Rei das Montanhas', emoji:'🐻', legend:true, speed:11, run:28, hunger:0.9, adult:3, age:[200,250], breedCd:9999, cap:1, hp:700, wander:8, size:1.9, ai:1, hunts:['sheep','cow','wolf','bear','fox'], huntsHuman:true, dmg:60, solo:true, desc:'Lendário · guardião da floresta: ataca quem corta árvores perto dele · hiberna na toca e acorda faminto · deixa pegadas de gelo'},
  serpent:{label:'Serpente Gigante', fem:true, emoji:'🐍', legend:true, speed:10, run:26, hunger:0.9, adult:3, age:[200,250], breedCd:9999, cap:1, hp:500, wander:6, size:2.3, ai:1, habitat:'amphib', hunts:['cow','sheep','seal','rabbit','fox','dog','wolf'], huntsHuman:true, dmg:45, solo:true, desc:'Lendária · nada escondida e dá o bote · afunda barcos · picada venenosa · engole a presa e fica lenta digerindo'},
  grizzly:{label:'Urso Pardo', emoji:'🐻', speed:10, run:27, hunger:1, adult:2, age:[24,32], breedCd:90, cap:14, hp:260, wander:7, litter:[1,2], crowd:1, huntAt:70, ai:1, hunts:['deer','boar','sheep','cow','rabbit','fox'], huntsHuman:true, food:'forest', dmg:32, solo:true, size:1.3, hiber:true, desc:'Especial · enorme e forte · vive em florestas e montanhas · defende seu canto e hiberna'},
  deer:   {label:'Cervo', emoji:'🦌', speed:13, run:36, hunger:2, adult:1.2, age:[14,20], breedCd:30, cap:140, hp:60, wander:4, prey:true, litter:[1,1], crowd:7, ai:1, food:'grass', fears:['wolf','bear','grizzly','croc','human'], fearR:7, desc:'Especial · rápido e elegante · anda em manada e foge de lobos, ursos e caçadores'},
  boar:   {label:'Javali', emoji:'🐗', speed:11, run:29, hunger:1.6, adult:1, age:[12,18], breedCd:34, cap:110, hp:110, wander:4, litter:[1,3], crowd:6, ai:1, food:'forest', fears:['grizzly','bear','wolf','croc'], dmg:18, desc:'Especial · resistente · anda em grupo e contra-ataca quem o ameaça'},
  croc:   {label:'Crocodilo', emoji:'🐊', speed:5, run:30, hunger:0.7, adult:2, age:[40,60], breedCd:70, cap:30, hp:200, wander:1.5, litter:[1,3], crowd:3, huntAt:55, huntR:5, ai:1, habitat:'croc', hunts:['deer','boar','sheep','cow','rabbit','fish','frog','chicken','dog'], huntsHuman:true, food:'wet', dmg:30, desc:'Especial · vive em pântanos, mangues e beiras de rio · fica parado e dá o bote'},
  eagle:  {label:'Águia', fem:true, emoji:'🦅', speed:16, run:34, hunger:1.2, adult:1, age:[20,28], breedCd:50, cap:30, hp:55, wander:9, litter:[1,1], crowd:3, huntAt:45, ai:1, habitat:'air', fly:true, hunts:['rabbit','chicken','snake','frog','crab','cricket'], food:'wet', dmg:16, desc:'Especial · voa por cima de tudo · mergulha para caçar bichos pequenos e pescar'},
  phoenix:{label:'Fênix', fem:true, emoji:'🔥', speed:15, run:30, hunger:0, adult:0.5, age:[300,400], breedCd:9999, cap:3, hp:300, wander:10, ai:1, habitat:'air', fly:true, mythic:true, nobreed:true, dmg:34, size:1.25, desc:'Mítica · ave de fogo que solta faíscas · quando morre, renasce das cinzas'},
  guaiamu:{label:'Guaiamu (caranguejo do mangue)', emoji:'🦀', speed:6, run:14, hunger:1.3, adult:0.9, age:[7,10], breedCd:24, cap:160, hp:20, wander:2, prey:true, litter:[1,2], habitat:'mangrove', size:0.66, crowd:6},
};
Object.assign(KINDS.sheep,{desc:'Vive na grama · come grama · foge de lobos e ursos'}); Object.assign(KINDS.chicken,{desc:'Vive na grama · presa de lobos, raposas, cobras e cães'}); Object.assign(KINDS.wolf,{desc:'Caça em matilha · come ovelhas, galinhas, coelhos e vacas'});
Object.assign(KINDS.fish,{desc:'Vivem na água · os humanos pescam'}); Object.assign(KINDS.crab,{desc:'Vive na areia da praia e na água rasa'}); Object.assign(KINDS.guaiamu,{desc:'Vive só no mangue'});
const NAMES_BY={grizzly:['Bruto','Castanho','Toró','Mel','Garra','Tronco'],deer:['Galhudo','Pintado','Veloz','Corça','Saltador','Orvalho','Brisa'],boar:['Presa','Bolota','Tufão','Cerdo','Trovão','Lama'],croc:['Mandíbula','Lodo','Escama','Velho Tonho','Bocão','Lamaçal'],eagle:['Rajada','Garra-de-Ouro','Céu','Vento','Altiva','Penacho'],phoenix:['Ignis, a Fênix','Aurora, a Fênix','Brasa, a Fênix','Solara, a Fênix'],cat:['Mingau','Frajola','Nina','Tom','Mimi','Bichano','Pantufa','Garfield','Salem','Amora'],cricket:['Cri-cri','Saltinho','Verdinho','Zumbi','Tic'],spider:['Teia','Viúva','Fiandeira','Oito','Sombra'],dog:['Totó','Rex','Pipoca','Bob','Mel','Thor','Luna','Bidu','Pingo','Faísca','Caramelo'],rabbit:['Pompom','Orelhudo','Saltitante','Algodão','Fofura','Tico'],cow:['Mimosa','Malhada','Estrela','Bonina','Flor','Leiteira','Pintada'],
  bearking:['Ursakan, o Urso-Rei','Gelobrum, o Urso-Rei','Tundrak, o Urso-Rei'],serpent:['Mboiaçu, a Serpente','Coralina, a Serpente','Nhanduba, a Serpente']};
const GROUP={sheep:['rebanho','rebanhos'],chicken:['bando','bandos'],wolf:['matilha','matilhas'],fish:['cardume','cardumes'],crab:['grupo','grupos'],guaiamu:['grupo','grupos'],rabbit:['grupo','grupos'],frog:['grupo','grupos'],treefrog:['grupo','grupos'],dog:['matilha','matilhas'],fox:['família','famílias'],cow:['manada','manadas'],monkey:['bando','bandos'],snake:['ninho','ninhos'],piranha:['cardume','cardumes'],seal:['colônia','colônias']};
const FOODS={grass:t=>isGrassy(t), forest:t=>t===FOREST||t===MANGROVE, wet:t=>t===SHALLOW||t===MANGROVE||t===SWAMP};
const SYL=['ba','be','bi','da','de','do','fa','fe','gu','la','le','li','lo','lu','ma','me','mi','mo','na','ne','ni','no','pa','ra','re','ri','ro','sa','se','si','ta','te','ti','to','va','vi','ca','co','ju','ze','an','el','ar','is','or','ka','ki','ny'];
const SHEEP_N=['Algodão','Nuvem','Fofinha','Lã','Pipoca','Neve','Bolinha','Floco','Mel','Pérola','Lua','Paçoca','Branquinha','Cacau','Tufo'];
const CHICK_N=['Pintada','Cocó','Penosa','Ruiva','Pipoca','Galega','Canela','Xuxu','Garnizé','Zazá','Pituca'];
const CRAB_N=['Pinça','Tenaz','Casco','Coral','Maré','Areião','Lodo','Raiz','Azulão','Brejo','Concha'];
const WOLF_N=['Sombra','Presa','Uivo','Garra','Cinza','Trovão','Faro','Brasa','Fumaça','Lâmina','Vulto','Granito'];
function syl(n){ let s=''; for(let i=0;i<n;i++) s+=SYL[(rnd()*SYL.length)|0]; return s[0].toUpperCase()+s.slice(1); }
function genName(kind){
  if (kind==='sheep') return SHEEP_N[(rnd()*SHEEP_N.length)|0]+' '+(['I','II','III','IV','V'][(rnd()*5)|0]);
  if (kind==='wolf') return WOLF_N[(rnd()*WOLF_N.length)|0];
  if (kind==='chicken') return CHICK_N[(rnd()*CHICK_N.length)|0];
  if (kind==='fish') return 'Cardume '+syl(2);
  if (NAMES_BY[kind]) return NAMES_BY[kind][(rnd()*NAMES_BY[kind].length)|0];
  if (kind!=='human' && KINDS[kind] && !['sheep','wolf','chicken','fish','crab','guaiamu'].includes(kind)) return syl(2);
  if (kind==='crab'||kind==='guaiamu') return CRAB_N[(rnd()*CRAB_N.length)|0]+' '+(['I','II','III','IV'][(rnd()*4)|0]);
  return syl(2+(rnd()<0.35?1:0))+' '+syl(2)+(['ira','ano','eli','oso','ar'][(rnd()*5)|0]);
}
const STATE_TXT={vagando:'Vagando',parado:'Descansando','procurando comida':'Procurando comida',comendo:'Comendo',colhendo:'Colhendo frutas',
  fugindo:'Fugindo!','caçando':'Caçando',lutando:'Lutando',reproduzindo:'Procurando parceiro',nadando:'Nadando para a margem',morto:'Morto'};

let creatures=[], corpses=[], nextId=1, selected=null, follow=false;
const pop={sheep:0,wolf:0,human:0,chicken:0,fish:0,crab:0,guaiamu:0};
for (const k in KINDS) if (!(k in pop)) pop[k]=0;

const TRAITS={
  gigante:{n:'Gigante',ico:'🦣',d:'Corpo bem maior, aguenta muito mais dano, mas anda um pouco mais devagar',sz:1.35,def:0.67,spd:0.9,dmg:1.15,op:'pequeno'},
  pequeno:{n:'Pequeno',ico:'🐜',d:'Corpo menor e mais ágil, porém mais frágil',sz:0.75,def:1.3,spd:1.1,op:'gigante'},
  veloz:{n:'Veloz',ico:'⚡',d:'Anda e corre bem mais rápido',spd:1.35,op:'lento'},
  lento:{n:'Lento',ico:'🐢',d:'Anda e corre mais devagar',spd:0.75,op:'veloz'},
  forte:{n:'Forte',ico:'💪',d:'Bate 40% mais forte',dmg:1.4,op:'fraco'},
  fraco:{n:'Fraco',ico:'🥀',d:'Bate mais fraco e se machuca mais',dmg:0.7,def:1.15,op:'forte'},
  resistente:{n:'Resistente',ico:'🛡️',d:'Recebe 30% menos dano',def:0.7},
  sortudo:{n:'Sortudo',ico:'🍀',d:'Tem 25% de chance de escapar de cada golpe',luck:0.25},
  regeneracao:{n:'Regeneração',ico:'💚',d:'Recupera a vida 3 vezes mais rápido',reg:3},
  fertil:{n:'Fértil',ico:'🍼',d:'Tem filhos com mais frequência',fert:0.6},
  glutao:{n:'Glutão',ico:'🍖',d:'Sente fome bem mais rápido',hun:1.4},
  longevo:{n:'Longevo',ico:'⏳',d:'Vive 50% a mais',life:1.5},
  imortal:{n:'Imortal',ico:'♾️',d:'Nunca morre de velhice (só por ferimentos)',rare:true},
  corajoso:{n:'Corajoso',ico:'🦁',d:'Nunca foge de uma briga',op:'covarde'},
  covarde:{n:'Covarde',ico:'🐔',d:'Foge de qualquer perigo',op:'corajoso'},
  ganancioso:{n:'Ganancioso',ico:'💰',d:'Vira bandido com facilidade quando passa um pouco de fome',human:true},
  sabio:{n:'Sábio',ico:'📜',d:'Magia 30% mais forte e cura melhor; vira mago com mais facilidade',human:true},
  veterano:{n:'Veterano',ico:'🎖️',d:'Ganho depois de vencer 5 lutas: bate mais forte e aguenta mais',dmg:1.2,def:0.85,earned:true},
  heroi:{n:'Herói',ico:'🦸',d:'Venceu 6 batalhas ou derrotou um dragão: 40% mais vida, bate bem mais forte e recebe menos dano',dmg:1.5,def:0.7,earned:true},
};
const hasT=(c,t)=>!!(c.traits&&c.traits.includes(t));
function calcTraits(c){
  const r={sz:1,def:1,spd:1,dmg:1,reg:1,fert:1,hun:1,luck:0};
  for (const t of c.traits||[]){ const T=TRAITS[t]; for (const k of ['sz','def','spd','dmg','reg','fert','hun']) if (T[k]) r[k]*=T[k]; if (T.luck) r.luck=T.luck; }
  c.tr=r;
}
function traitOk(c,t){ const T=TRAITS[t]; return !!T && !(T.human && c.kind!=='human') && !hasT(c,t); }
function addTrait(c,t){
  if (!traitOk(c,t)) return false;
  const T=TRAITS[t]; if (T.op && hasT(c,T.op)) c.traits.splice(c.traits.indexOf(T.op),1);
  c.traits.push(t);
  if (t==='longevo') c.maxAge*=1.5;
  if (t==='corajoso') c.defend=true; if (t==='covarde') c.defend=false;
  calcTraits(c); return true;
}
function removeTrait(c,t){ const i=(c.traits||[]).indexOf(t); if (i<0) return; c.traits.splice(i,1); if (t==='longevo') c.maxAge/=1.5; if (t==='corajoso'||t==='covarde') delete c.defend; calcTraits(c); }
function randomTrait(c){
  if (rnd()<0.004) return 'imortal';
  const L=Object.keys(TRAITS).filter(t=>!TRAITS[t].rare&&!TRAITS[t].earned&&traitOk(c,t));
  return L[(rnd()*L.length)|0];
}
function inheritTraits(kid,a,b){
  if (!LAWS.heranca) return;
  for (const par of [a,b]) for (const t of par.traits||[]){
    if (TRAITS[t].earned) continue;
    if (rnd()<(t==='imortal'?0.15:0.4)) addTrait(kid,t);
  }
  if (rnd()<0.1) addTrait(kid,randomTrait(kid));
}
function makeCreature(kind,x,y,age){
  const K=KINDS[kind];
  const c={id:nextId++,kind,x,y,age:age!==undefined?age:K.adult*(1+rnd()*1.5),maxAge:K.age[0]+rnd()*(K.age[1]-K.age[0]),
    hp:K.hp,maxHp:K.hp,hunger:15+rnd()*25,sex:rnd()<0.5?'M':'F',name:genName(kind),state:'vagando',
    think:rnd()*0.4,tx:x,ty:y,target:null,timer:0,cd:8+rnd()*10,facing:rnd()<.5?1:-1,anim:rnd()*10,moving:false,
    children:0,kills:0,alive:true,cause:'',look:(rnd()*HUMAN_LOOKS.length)|0,atk:0,wanderSet:false,pause:0,meal:0};
  if (kind==='human' && age===undefined) c.age=16+rnd()*14;
  c.traits=[]; calcTraits(c);
  if (age===undefined){ if (rnd()<0.35) addTrait(c,randomTrait(c)); if (rnd()<0.1) addTrait(c,randomTrait(c)); }
  creatures.push(c); pop[kind]++;
  return c;
}
function cellOf(x,y){ const cx=Math.floor(x/S), cy=Math.floor(y/S); return (cx<0||cy<0||cx>=W||cy>=H)?-1:cy*W+cx; }
function walkable(x,y){ const i=cellOf(x,y); if(i<0) return false; const t=type[i]; return t>1 && t!==LAVA; }
function okCell(kind,t){
  const h=KINDS[kind].habitat;
  if (h==='water') return t<=1;
  if (h==='beach') return t===SAND||t===SHALLOW||t===SWAMP;
  if (h==='mangrove') return t===MANGROVE||t===SWAMP;
  if (h==='forest') return t===FOREST||t===MANGROVE;
  if (h==='amphib') return t>=1 && t!==LAVA;
  if (h==='air') return true;
  if (h==='croc') return t===SHALLOW||t===SWAMP||t===MANGROVE||t===SAND;
  if (h==='coast') return t<=2;
  return t>1 && t!==LAVA;
}
function canWalk(c,x,y){ const i=cellOf(x,y); return i>=0 && okCell(c.kind,type[i]); }
function nearestOf(c,kinds,rad){ let best=null, bd=1e9; for (const k of kinds){ const o=nearest(c,k,rad); if (o){ const d=dist(c,o); if (d<bd){ bd=d; best=o; } } } return best; }
function findShore(c,r){
  const cx=Math.floor(c.x/S), cy=Math.floor(c.y/S);
  for (let rr=0;rr<=r;rr++){ const f=[];
    for (let dy=-rr;dy<=rr;dy++) for (let dx=-rr;dx<=rr;dx++){
      if (Math.max(Math.abs(dx),Math.abs(dy))!==rr) continue;
      const x=cx+dx, y=cy+dy; if(x<0||y<0||x>=W||y>=H) continue;
      const j=y*W+x, t=type[j]; if (t>1 && t!==LAVA && !bAt[j] && nearWater(j,1)) f.push(j); }
    if (f.length) return f[(rnd()*f.length)|0]; }
  return -1;
}

// grade espacial para buscas rápidas de vizinhos
const BK=8*S, BW=Math.ceil(PW/BK), BH=Math.ceil(PH/BK);
let buckets=[];
function rebuildGrid(){
  buckets=new Array(BW*BH); for(let k=0;k<buckets.length;k++) buckets[k]=[];
  for (const c of creatures) if (c.alive){ const bx=clamp((c.x/BK)|0,0,BW-1), by=clamp((c.y/BK)|0,0,BH-1); buckets[by*BW+bx].push(c); }
}
function nearest(c,kind,rad,filter){
  let best=null, bd=rad*rad;
  const bx0=clamp(((c.x-rad)/BK)|0,0,BW-1), bx1=clamp(((c.x+rad)/BK)|0,0,BW-1), by0=clamp(((c.y-rad)/BK)|0,0,BH-1), by1=clamp(((c.y+rad)/BK)|0,0,BH-1);
  for (let by=by0;by<=by1;by++) for (let bx=bx0;bx<=bx1;bx++) for (const o of buckets[by*BW+bx]){
    if (o===c||!o.alive||o.kind!==kind) continue;
    const dx=o.x-c.x, dy=o.y-c.y, d2=dx*dx+dy*dy;
    if (d2<bd && (!filter||filter(o))){ bd=d2; best=o; }
  }
  return best;
}
function findCell(c,t,r){
  const cx=Math.floor(c.x/S), cy=Math.floor(c.y/S);
  for (let rr=0;rr<=r;rr++){
    const found=[];
    for (let dy=-rr;dy<=rr;dy++) for (let dx=-rr;dx<=rr;dx++){
      if (Math.max(Math.abs(dx),Math.abs(dy))!==rr) continue;
      const x=cx+dx, y=cy+dy; if(x<0||y<0||x>=W||y>=H) continue;
      const tt=type[y*W+x]; if (typeof t==='function' ? t(tt) : t===-1 ? (tt>1&&tt!==LAVA) : tt===t) found.push(y*W+x);
    }
    if (found.length) return found[(rnd()*found.length)|0];
  }
  return -1;
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function crowded(c,r,max){
  let n=0; const bx0=clamp(((c.x-r)/BK)|0,0,BW-1), bx1=clamp(((c.x+r)/BK)|0,0,BW-1), by0=clamp(((c.y-r)/BK)|0,0,BH-1), by1=clamp(((c.y+r)/BK)|0,0,BH-1);
  for (let by=by0;by<=by1;by++) for (let bx=bx0;bx<=bx1;bx++) for (const o of buckets[by*BW+bx]){ if (o.kind===c.kind && o.alive){ const dx=o.x-c.x, dy=o.y-c.y; if (dx*dx+dy*dy<r*r && ++n>max) return true; } }
  return false;
}
const WOLF_PREY=['sheep','chicken','rabbit','cow'];
// caminho em linha reta livre (para viagens longas não ficarem presas na água)
function lineOK(c,x,y){ const d=Math.hypot(x-c.x,y-c.y), n=Math.ceil(d/(S*0.5)); for (let k=1;k<=n;k++) if (!canWalk(c,c.x+(x-c.x)*k/n,c.y+(y-c.y)*k/n)) return false; return true; }
// ---- bandos: ovelhas, galinhas e vacas andam juntas; lobos andam em matilha ----
const HERD={sheep:1,chicken:1,cow:1,wolf:1,deer:1,boar:1};
for (const k in KINDS){ const F=KINDS[k].fears; if (F && F.includes('bear') && !F.includes('grizzly')) F.push('grizzly'); }
if (KINDS.rabbit.fears) KINDS.rabbit.fears.push('eagle');
function herdMates(c,rad,fn){
  const bx0=clamp(((c.x-rad)/BK)|0,0,BW-1), bx1=clamp(((c.x+rad)/BK)|0,0,BW-1), by0=clamp(((c.y-rad)/BK)|0,0,BH-1), by1=clamp(((c.y+rad)/BK)|0,0,BH-1);
  for (let by=by0;by<=by1;by++) for (let bx=bx0;bx<=bx1;bx++) for (const o of buckets[by*BW+bx]){ if (o===c||!o.alive||o.kind!==c.kind||o.onBoat) continue; const dx=o.x-c.x, dy=o.y-c.y; if (dx*dx+dy*dy<rad*rad) fn(o); }
}
function herdCenter(c,rad){ let n=0,sx=0,sy=0; herdMates(c,rad,o=>{ n++; sx+=o.x; sy+=o.y; }); return n?{x:(sx+c.x)/(n+1),y:(sy+c.y)/(n+1),n}:null; }
// um avista o perigo e o bando todo foge junto
function alarm(c,pred){ if (!HERD[c.kind]) return; herdMates(c,5*S,o=>{ if (o.state!=='fugindo'&&o.state!=='lutando'&&o.state!=='caçando'){ o.state='fugindo'; o.target=pred; } }); }
// o bando (ou a matilha) muda de lugar junto
function migrate(c){
  const wolf=c.kind==='wolf';
  for (let k=0;k<10;k++){
    const a=rnd()*Math.PI*2, r=((wolf?18:12)+rnd()*(wolf?16:10))*S, x=c.x+Math.cos(a)*r, y=c.y+Math.sin(a)*r, i=cellOf(x,y);
    if (i<0 || !canWalk(c,x,y) || (!wolf && !isGrassy(type[i])) || !lineOK(c,x,y)) continue;
    const cd=150+rnd()*150; c.migCd=cd; c.state='migrando'; c.tx=x; c.ty=y; c.timer=60;
    herdMates(c,7*S,o=>{ o.migCd=cd; if (o.state==='vagando'||o.state==='parado'){ let ox=x+(o.x-c.x)*0.6, oy=y+(o.y-c.y)*0.6; if (!canWalk(o,ox,oy)){ ox=x; oy=y; } o.state='migrando'; o.tx=ox; o.ty=oy; o.timer=60; o.pause=0; } });
    return true;
  }
  c.migCd=60; return false;
}
function preyOk(c,K){ const L=c.kind==='wolf'?WOLF_PREY:K.hunts; if (!L||K.food||K.legend) return true; return L.reduce((n,k)=>n+pop[k],0) >= pop[c.kind]*4; }
function canBreed(c){ const K=KINDS[c.kind]; return c.alive && (c.kind==='human'||preyOk(c,K)) && c.role!=='bandido' && c.state!=='preso' && c.age>=K.adult && c.cd<=0 && c.hunger<45 && pop[c.kind]<K.cap && c.hp>c.maxHp*0.5 && !K.nobreed && (c.kind==='human' || !crowded(c,4*S,K.crowd||8)); }
function goCell(c,i,state){ c.state=state; c.tx=(i%W+0.2+0.6*rnd())*S; c.ty=(((i/W)|0)+0.2+0.6*rnd())*S; c.cellT=i; }

const ARRIVE=4; // margem de chegada (pixels)
function moveToward(c,tx,ty,sp,dt){
  if (c.tr) sp*=c.tr.spd;
  const dx=tx-c.x, dy=ty-c.y, d=Math.hypot(dx,dy);
  if (d<ARRIVE) return true;
  const step=Math.min(d,sp*dt), ang=Math.atan2(dy,dx), here=canWalk(c,c.x,c.y);
  for (const off of [0,0.6,-0.6,1.3,-1.3,2.1,-2.1]){
    const a=ang+off, nx=c.x+Math.cos(a)*step, ny=c.y+Math.sin(a)*step;
    if (nx<0||ny<0||nx>=PW||ny>=PH) continue;
    if (!here || canWalk(c,nx,ny)){
      c.x=nx; c.y=ny; c.moving=true;
      // vira para o outro lado só se andar bem para lá e com um intervalo (sem tremer)
      const f=Math.cos(a)>0?1:-1; if (f!==c.facing && Math.abs(Math.cos(a))>0.35 && !(c.faceCd>0)){ c.facing=f; c.faceCd=0.3; }
      return off===0 && d-step<ARRIVE;
    }
  }
  return true; // preso: desiste do alvo
}

function hurt(c,amt,cause){ if(!c.alive) return; if (c.state==='digerindo') amt*=1.5; if (c.role==='soldado' && c.village && c.village.alive && c.village.kingdom.arms>=4) amt*=0.7; if (c.tr){ if (c.tr.luck && amt>5 && rnd()<c.tr.luck) return; amt*=c.tr.def; } c.hp-=amt; if (c.hp<=0) die(c,cause); }
let rebirthQ=[];
function die(c,cause){
  if (!c.alive) return;
  if (c.kind==='phoenix') rebirthQ.push({x:c.x,y:c.y,t:4,name:c.name});
  c.alive=false; c.cause=cause; c.state='morto'; c.fade=1; pop[c.kind]--; if (c.fav) favDied(c,cause); if (c.fav && c.heroT && /velhice/.test(cause||'')) chalFlag('guardiao'); if (c.lw) dropWeapon(c,cause); if (KINDS[c.kind].legend) legendSlain(c);
  for (let k=0;k<6;k++) spawn('trail',c.x+(rnd()-.5)*8,c.y-4,{k:'dust',max:.6});
}

function thinkAnimal(c,K){
  if (K.legend && legendThink(c,K)) return;
  if (K.fears && !hasT(c,'corajoso')){ const p=nearestOf(c,K.fears,(K.fearR||5)*S); if (p && (hasT(c,'covarde') || !(K.dmg && c.hp>c.maxHp*0.6 && p.kind!=='bear'&&p.kind!=='grizzly'))){ c.state='fugindo'; c.target=p; alarm(c,p); return; } }
  if (K.hiber){ if (c.state==='hibernando') return; if (c.hunger<35 && c.hp>c.maxHp*0.5 && c.state!=='lutando' && rnd()<0.02){ c.state='hibernando'; c.timer=12+rnd()*14; return; } }
  if (c.state==='comendo') return;
  if (c.state==='migrando' && c.hunger<50) return;
  if ((c.state==='caçando'||c.state==='lutando') && c.target && c.target.alive && dist(c,c.target)<(K.huntR?K.huntR*1.6:16)*S) return;
  if (K.ai==='dog' && dogThink(c,K)) return;
  if (c.hunger>45){
    const R=(K.huntR||(c.hunger>85?30:c.hunger>65?22:12))*S;
    if (K.hunts && c.hunger>(K.huntAt||0)){ let p=nearestOf(c,K.hunts.filter(k=>pop[k]>=8),R); if (!p && K.huntsHuman && c.hunger>75) p=nearest(c,'human',8*S,o=>o.state!=='preso'); if (p){ c.state='caçando'; c.target=p; return; } }
    if (K.food){ const ok=FOODS[K.food], here=cellOf(c.x,c.y);
      if (here>=0 && ok(type[here])){ c.state='comendo'; c.timer=1.5; c.meal=50; return; }
      if (c.state==='procurando comida' && c.cellT>=0 && ok(type[c.cellT])) return;
      const i=findCell(c,t=>ok(t)&&okCell(c.kind,t),10); if (i>=0){ goCell(c,i,'procurando comida'); return; } }
  }
  if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
  if (canBreed(c)){ const m=nearest(c,c.kind,8*S,o=>o.sex!==c.sex&&canBreed(o)); if (m){ c.state='reproduzindo'; c.target=m; return; } }
}
function dogThink(c,K){
  let v=c.home&&c.home.alive?c.home:null;
  if (!v){ let nd=30*S; for (const tv of villages){ if (tv.kingdom.race==='orc') continue; const d=Math.hypot(c.x-(tv.cx+.5)*S,c.y-(tv.cy+.5)*S); if (d<nd){ nd=d; v=tv; } } c.home=v; }
  if (!v) return false;
  const cx=(v.cx+.5)*S, cy=(v.cy+.5)*S, R=(RADIUS_BY_LEVEL[v.level]+2)*S;
  const foe=nearestOf(c,['wolf','fox','snake','bear','grizzly','croc'],6*S);
  if (foe && Math.hypot(foe.x-cx,foe.y-cy)<R+4*S && ((foe.kind!=='bear'&&foe.kind!=='grizzly')||c.hp>c.maxHp*0.8)){ c.state='lutando'; c.target=foe; return true; }
  if (c.hunger>45 && v.food>=1){ v.food-=1; c.state='comendo'; c.timer=1.2; c.meal=50; return true; }
  if (Math.hypot(c.x-cx,c.y-cy)>R){ const a=rnd()*7, r=rnd()*R*0.6, x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r; if (canWalk(c,x,y)){ c.state='vagando'; c.tx=x; c.ty=y; c.wanderSet=true; } return true; }
  return false;
}
function think(c){
  const K=KINDS[c.kind];
  if (!canWalk(c,c.x,c.y)){ const i=findCell(c,t=>okCell(c.kind,t),5); if(i>=0) goCell(c,i,'nadando'); return; }
  if (K.ai){ thinkAnimal(c,K); return; }
  if (c.kind==='sheep'){
    const w=nearestOf(c,['wolf','bear','grizzly'],5*S); if (w){ c.state='fugindo'; c.target=w; alarm(c,w); return; }
    if (c.state==='comendo') return;
    if (c.state==='migrando' && c.hunger<50) return;
    if (c.hunger>45){
      const here=cellOf(c.x,c.y);
      if (isGrassy(type[here])){ c.state='comendo'; c.timer=1.6; c.meal=55; return; }
      if (c.state==='procurando comida' && isGrassy(type[c.cellT])) return;
      const i=findCell(c,isGrassy,8); if (i>=0){ goCell(c,i,'procurando comida'); return; }
    }
    if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
    if (canBreed(c)){ const m=nearest(c,'sheep',6*S,o=>o.sex!==c.sex&&canBreed(o)); if (m){ c.state='reproduzindo'; c.target=m; return; } }
  } else if (K.prey){
    const pred = c.kind==='chicken' ? nearestOf(c,['wolf','fox','snake','dog'],4*S) : null;
    if (pred){ c.state='fugindo'; c.target=pred; alarm(c,pred); return; }
    if (c.state==='comendo') return;
    if (c.state==='migrando' && c.hunger<50) return;
    if (c.hunger>45){
      const foodOk = c.kind==='chicken' ? (t=>isGrassy(t)) : (t=>okCell(c.kind,t));
      const here=cellOf(c.x,c.y);
      if (foodOk(type[here])){ c.state='comendo'; c.timer=1.4; c.meal=55; return; }
      if (c.state==='procurando comida' && foodOk(type[c.cellT])) return;
      const i=findCell(c,foodOk,8); if (i>=0){ goCell(c,i,'procurando comida'); return; }
    }
    if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
    if (canBreed(c)){ const m=nearest(c,c.kind,6*S,o=>o.sex!==c.sex&&canBreed(o)); if (m){ c.state='reproduzindo'; c.target=m; return; } }
  } else if (c.kind==='wolf'){
    if (c.state==='comendo') return;
    if (c.state==='migrando' && c.hunger<55) return;
    if (c.state==='caçando' && c.target && c.target.alive && dist(c,c.target)<16*S) return;
    if (c.hunger>40){
      let p=nearestOf(c,WOLF_PREY.filter(k=>pop[k]>=8),(c.hunger>60?30:12)*S);
      if (!p && c.hunger>70) p=nearest(c,'human',10*S);
      if (p){ c.state='caçando'; c.target=p;
        // a matilha caça junto
        if (p.kind!=='human') herdMates(c,6*S,o=>{ if (o.hunger>30 && (o.state==='vagando'||o.state==='parado'||o.state==='migrando')){ o.state='caçando'; o.target=p; } });
        return; }
    } else {
      if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
      if (canBreed(c)){ const m=nearest(c,'wolf',10*S,o=>o.sex!==c.sex&&canBreed(o)); if (m){ c.state='reproduzindo'; c.target=m; return; } }
    }
  } else {
    const v=(c.village&&c.village.alive)?c.village:(c.village=null);
    const KG=v?v.kingdom:null;
    if (v && c.hunger>70 && v.food>=1){ const ci=cellOf(c.x,c.y); if (c.role==='soldado' || (ci>=0 && owner[ci]===v.id)){ v.food-=1; c.hunger=Math.max(0,c.hunger-60); if (c.state==='indo'&&c.task==='comer'){ c.state='vagando'; c.wanderSet=false; } } }
    if (c.state==='lutando' && c.target && c.target.alive && dist(c,c.target)<6*S) return;
    if (c.state==='caçando' && c.target && c.target.alive && c.target.state==='digerindo') return; // atacando a serpente enquanto ela digere
    if (c.state==='dragao' && c.dragon && c.dragon.alive) return;
    if (c.state==='preso') return;
    const w=nearest(c,'wolf',4*S,o=>o.state==='caçando'&&o.target===c);
    if (w){ c.state = ((c.hp<45&&!hasT(c,'corajoso'))||hasT(c,'covarde')) ? 'fugindo' : 'lutando'; c.target=w; return; }
    if (c.state==='fugindo' && c.target && c.target.alive && dist(c,c.target)<7*S) return;
    // ---- ferido: volta para casa e descansa até sarar ----
    if (v && c.state==='descansando'){ if (c.hp<c.maxHp*0.9 && c.hunger<80) return; c.state='vagando'; c.wanderSet=false; }
    if (v && c.role!=='bandido' && c.hp<c.maxHp*0.4 && c.hunger<80 && c.state!=='combatendo' && !(c.state==='indo'&&c.task==='casa')){
      const bs=v.buildings.filter(b=>b.type!=='farm'), b=bs.length?bs[(rnd()*bs.length)|0]:null;
      goTo(c, b?(b.x+0.5)*S:(v.cx+0.5)*S, b?(b.y+1.15)*S:(v.cy+1)*S, 'casa'); return; }
    if (v && c.state==='indo' && c.task==='casa' && c.hp<c.maxHp*0.9 && c.hunger<80) return;
    // ---- polícia ----
    if (c.role==='policial'){
      if (c.state==='combatendo' && c.target && c.target.alive && dist(c,c.target)<10*S) return;
      if (KG && KG.wars.size){ const e=nearest(c,'human',9*S,o=>{ const k=kOf(o); return k && KG.wars.has(k.id) && o.role==='soldado'; }); if (e){ c.state='combatendo'; c.target=e; return; } }
      if (c.state==='perseguindo' && c.target && c.target.alive && c.target.role==='bandido' && c.target.state!=='preso' && dist(c,c.target)<16*S) return;
      const b=nearest(c,'human',10*S,o=>o.role==='bandido'&&o.state!=='preso');
      if (b){ c.state='perseguindo'; c.target=b; if (b.state!=='fugindo'&&dist(c,b)<7*S){ b.state='fugindo'; b.target=c; } return; }
      if (!v){ let nv=null, nd=25*S; for (const tv of villages){ if (tv.kingdom.race) continue; const d=Math.hypot(c.x-(tv.cx+.5)*S,c.y-(tv.cy+.5)*S); if (d<nd){ nd=d; nv=tv; } } if (nv){ c.village=nv; return; } }
      if (!(c.hunger>80 && !v)){
        if (c.state==='patrulhando' && rnd()<0.9) return;
        let tx,ty;
        if (v){ const bs=v.buildings; if (bs.length && rnd()<0.45){ const b2=bs[(rnd()*bs.length)|0]; tx=(b2.x+0.5)*S+(rnd()-.5)*S*1.6; ty=(b2.y+1.2)*S+(rnd()-.5)*S; } else { const a=rnd()*7, r=(rnd()<0.65?0.85+rnd()*0.3:rnd())*RADIUS_BY_LEVEL[v.level]*S; tx=(v.cx+.5)*S+Math.cos(a)*r; ty=(v.cy+.5)*S+Math.sin(a)*r; } }
        else { const a=rnd()*7, r=(2+rnd()*4)*S; tx=c.x+Math.cos(a)*r; ty=c.y+Math.sin(a)*r; }
        if (canWalk(c,tx,ty)){ c.state='patrulhando'; c.tx=tx; c.ty=ty; }
        return;
      }
    }
    if (c.prof==='mago' && v && !c.role){ if (c.state==='magia' && c.target && c.target.alive && c.target.state!=='preso' && dist(c,c.target)<14*S) return; const foe=mageFoe(c,v); if (foe){ c.state='magia'; c.target=foe; return; } }
    if (c.prof==='cacador' && c.state==='flechando' && c.target && c.target.alive && dist(c,c.target)<18*S && c.hunger<85) return;
    // ---- bandidos ----
    if (c.role==='bandido'){
      const cop=nearest(c,'human',4*S,o=>o.role==='policial');
      if (cop){ c.state='fugindo'; c.target=cop; c.carry=c.carry; return; }
      if (c.carry==='loot' && c.hunger>55){ c.carry=null; c.hunger=Math.max(0,c.hunger-60); }
      if (c.state==='assaltando' && c.target && c.target.alive && dist(c,c.target)<20*S) return;
      if (c.state==='indo' && c.task==='esconder') return;
      if (c.carry==='loot'){ const h=banditHide(c); if (h>=0){ goTo(c,(h%W+0.5)*S,(((h/W)|0)+0.6)*S,'esconder'); return; } }
      if (c.hunger>30 || rnd()<0.2){
        const vt=nearest(c,'human',18*S,o=>o.village&&!o.role&&o.state!=='preso'&&o.age>=12&&!nearest(o,'human',3*S,q=>q.role==='policial'));
        if (vt){ c.state='assaltando'; c.target=vt; return; }
      }
    }
    // ---- guerra ----
    if (KG && KG.wars.size){
      const soldier=c.role==='soldado';
      if (c.state==='combatendo' && c.target && c.target.alive && dist(c,c.target)<8*S) return;
      const e=nearest(c,'human',(soldier?7:4)*S,o=>{ const ok=kOf(o); return ok && KG.wars.has(ok.id) && (soldier||o.role==='soldado'); });
      if (e){
        const ci=cellOf(c.x,c.y), defend=!soldier && v && c.age>=16 && c.hp>c.maxHp*0.6 && ci>=0 && owner[ci]===v.id && (c.defend??(c.defend=rnd()<0.5));
        c.state=(soldier||defend)?'combatendo':'fugindo'; c.target=e; c.carry=null; return; }
      if (soldier){
        if (c.state==='atacando' && c.tb && !c.tb.dead) return;
        if (v.army && v.army.alive && KG.wars.has(v.army.kingdom.id)){
          const tv=v.army, dd=Math.hypot(c.x-(tv.cx+0.5)*S, c.y-(tv.cy+0.5)*S);
          if (dd<7*S){ const b=nearestEnemyBuilding(c,KG,7); if (b){ c.state='atacando'; c.tb=b; return; } }
          if (c.state!=='marchando'){ c.state='marchando'; c.tx=(tv.cx+0.5)*S+(rnd()-.5)*3*S; c.ty=(tv.cy+0.9)*S+(rnd()-.5)*3*S; }
          return;
        }
        if (c.hunger<70){
          if (c.state!=='guardando' || rnd()<0.08){ c.state='guardando'; c.tx=(v.cx+0.5)*S+(rnd()-.5)*6*S; c.ty=(v.cy+0.5)*S+(rnd()-.5)*6*S; }
          return;
        }
      }
    }
    const starving=c.hunger>75 && c.state!=='colhendo' && c.state!=='comendo' && c.state!=='procurando comida' && c.state!=='caçando' && !(c.state==='indo'&&c.task==='comer');
    if (!starving){
      if (c.state==='colhendo'||c.state==='comendo'||c.state==='cortando madeira'||c.state==='minerando'||c.state==='cultivando'||c.state==='colhendo frutas'||c.state==='pescando'||c.state==='forjando'||c.state==='curando') return;
      if (c.state==='construindo' && v && v.plan) return;
      if (c.state==='indo' && validTask(c)) return;
    }
    if (c.state==='caçando' && c.target && c.target.alive && dist(c,c.target)<12*S) return;
    // ---- fome ----
    if (LAWS.bandidos && !c.role && !c.race && c.age>=16){ const why=(eraMix.sombria>0.5 && c.hunger>65 && rnd()<0.03*eraMix.sombria)?'sombria':(c.hunger>90 && (v ? v.food<1 : (c.nomad||0)>12) && !(c.freedY && year-c.freedY<10) && rnd()<0.015)?'fome':(hasT(c,'ganancioso') && c.hunger>55 && rnd()<0.04)?'ganancia':null; if (why){ becomeBandit(c,why); return; } }
    if (c.hunger>50){
      if (v && v.food>=1){ goTo(c,(v.cx+0.5)*S+(rnd()-.5)*S,(v.cy+1)*S,'comer'); return; }
      if (c.hunger>65){ const p=nearestOf(c,['sheep','chicken','crab','guaiamu','rabbit','cow'],8*S); if (p){ c.state='caçando'; c.target=p; return; } }
      const here=cellOf(c.x,c.y);
      if (type[here]===FOREST){ c.state='colhendo'; c.timer=2.2; c.meal=50; return; }
      if (c.state==='procurando comida' && type[c.cellT]===FOREST) return;
      const i=findCell(c,FOREST,10); if (i>=0){ goCell(c,i,'procurando comida'); return; }
    }
    if (v){
      // ---- trabalho na vila ----
      if (c.carry){ goTo(c,(v.cx+0.5)*S+(rnd()-.5)*S,(v.cy+1.1)*S,'deposit'); return; }
      if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
      if (canBreed(c) && roomOrFood(v) && c.role!=='soldado' && rnd()<(v.kingdom.fav?0.9:0.6)){ const m=nearest(c,'human',14*S,o=>o.sex!==c.sex&&canBreed(o)&&o.village===v&&o.role!=='soldado'); if (m){ c.state='reproduzindo'; c.target=m; m.state='reproduzindo'; m.target=c; return; } }
      if (c.age>=12){
        if (v.plan && builders(v)<2 && c.role!=='soldado'){ const p=v.plan; goTo(c,(p.i%W+0.5)*S,(((p.i/W)|0)+1)*S,'construir'); return; }
        if (c.prof && !c.role && profWork(c,v)) return;
        if (c.role!=='soldado'){
          if (!c.job || rnd()<0.04) c.job=(v.hasOre && rnd()<0.45)?'minerio':pickJob(v);
          let i=-1;
          if (c.job==='madeira'||c.job==='frutas') i=findCell(c,t=>t===FOREST,10);
          else if (c.job==='pedra') i=findCell(c,t=>t===MOUNTAIN||t===ROCK,12);
          else if (c.job==='minerio'){ i=nearestOre(c,24); if (i<0) c.job=null; }
          else if (c.job==='pesca') i=findShore(c,12);
          else if (c.job==='fazenda'){ const fs=v.buildings.filter(b=>b.type==='farm'); if (fs.length) i=fs[(rnd()*fs.length)|0].i; }
          if (i>=0 && rnd()<0.8){ goTo(c,(i%W+0.5)*S,(((i/W)|0)+0.7)*S,c.job); c.cellT=i; return; }
        }
      }
      if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
      if (canBreed(c) && roomOrFood(v)){ const m=nearest(c,'human',10*S,o=>o.sex!==c.sex&&canBreed(o)&&o.village===v); if (m){ c.state='reproduzindo'; c.target=m; return; } }
      if (planTrip(c,v)) return;
    } else {
      // ---- bandido sem nada para fazer: fica perto do esconderijo ----
      if (c.role==='bandido'){
        const h=banditHide(c);
        if (h>=0 && Math.hypot(c.x-(h%W+.5)*S,c.y-(((h/W)|0)+.5)*S)>5*S){ goTo(c,(h%W+0.5)*S,(((h/W)|0)+0.6)*S,'esconder'); }
        return;
      }
      // ---- nômade: entra numa vila ou funda um reino ----
      if ((c.settler||0)>0){
        c.settler-=0.4; c.nomad=(c.nomad||0)+0.6;
        if (c.nomad>3 && c.age>=16 && canFound(c)){ c.settler=0; foundVillage(c); return; }
        if (c.hunger>75){ c.settler=0; c.leader=null; }   // colono com muita fome desiste e procura uma vila para morar
        else {
        if (c.state==='indo' && c.task==='explorar') return;
        if (c.leader && c.leader.alive && (c.leader.settler||0)>0){ goTo(c,c.leader.x+(rnd()-.5)*2*S,c.leader.y+(rnd()-.5)*2*S,'explorar'); return; }
        const a=rnd()*Math.PI*2; const x=Math.max(S*4,Math.min(PW-S*4,c.x+Math.cos(a)*8*S)), y=Math.max(S*4,Math.min(PH-S*4,c.y+Math.sin(a)*8*S));
        const ci=cellOf(x,y); if (ci>=0 && type[ci]>1 && type[ci]!==LAVA) goTo(c,x,y,'explorar');
        return;
        }
      }
      { const ov=vById.get(owner[cellOf(c.x,c.y)]); if (ov && ov.alive && ov.kingdom.fav && (ov.kingdom.race||undefined)===c.race){ c.village=ov; c.job=null; c.nomad=0; return; } }
      let nv=null, nd=(c.hunger>60?30:12)*S;   // com fome procura vila mais longe
      const hk=c.homeK&&c.homeK.alive?c.homeK:null;   // prefere voltar para uma vila do reino de onde saiu
      for (const pass of hk?[hk,null]:[null]){ for (const tv of villages){ if (pass && tv.kingdom!==pass) continue; const d=Math.hypot(c.x-(tv.cx+.5)*S,c.y-(tv.cy+.5)*S); if (d<nd && tv.pop<tv.cap+6 && (tv.kingdom.race||undefined)===c.race){ nd=d; nv=tv; } } if (nv) break; }
      if (nv){ c.village=nv; c.job=null; c.nomad=0; return; }
      // com fome e longe de tudo: caminha até a vila do seu povo mais próxima, mesmo que longe
      if (c.state==='indo' && c.task==='migrar') return;
      if (c.hunger>60){ let fv=null, fd=1e9; for (const tv of villages){ if (tv.pop>=tv.cap+6 || (tv.kingdom.race||undefined)!==c.race) continue; const d=Math.hypot(c.x-(tv.cx+.5)*S,c.y-(tv.cy+.5)*S); if (d<fd){ fd=d; fv=tv; } } if (fv){ goTo(c,(fv.cx+.5)*S,(fv.cy+.5)*S,'migrar'); return; } }
      c.nomad=(c.nomad||0)+0.4;
      if (c.nomad>5 && c.age>=16 && c.hunger<60 && canFound(c)){ foundVillage(c); return; }
      if (c.state==='reproduzindo' && c.target && canBreed(c.target) && canBreed(c)) return;
      if (canBreed(c)){ const m=nearest(c,'human',8*S,o=>o.sex!==c.sex&&canBreed(o)&&o.race===c.race); if (m){ c.state='reproduzindo'; c.target=m; return; } }
    }
  }
  if (c.state!=='vagando' && c.state!=='parado'){ c.state='vagando'; c.wanderSet=false; }
}

function attack(a,b){
  if (a.atk>0) return; a.atk=0.8;
  spawn('trail',b.x,b.y-5,{k:'blood',max:.5,s:3*U});
  if (b.kind==='sheep' || KINDS[b.kind].prey){
    const fem=b.kind==='sheep'||b.kind==='chicken'||KINDS[b.kind].fem, KA=KINDS[a.kind];
    die(b, a.kind!=='human'?(fem?'devorada ':'devorado ')+(KA.fem?'pela ':'pelo ')+KA.label.toLowerCase()+' '+a.name:(fem?'caçada por ':'caçado por ')+a.name);
    a.kills++; a.state='comendo'; a.timer=1.4; a.meal=a.kind==='human'?((b.kind==='sheep'||b.kind==='cow')?65:40):(b.kind==='sheep'||b.kind==='cow')?100:85;
    legendAte(a,b);
    return;
  }
  const KA=KINDS[a.kind];
  const dmg = KA.dmg ? KA.dmg : a.kind==='wolf'?16 : a.race==='orc'?(a.role==='soldado'?22:15) : a.role==='soldado'?(a.maxHp>100?24:17) : a.role==='policial'?14 : 10;
  const KGa=a.kind==='human'?kOf(a):null, tla=KGa?(KGa.tech||0):0, dmg2=(dmg+(KGa?(KGa.arms||0)*3:0))*(a.tr?a.tr.dmg:1)*[1,1,1.3,1.6,2][tla]*(KGa&&KGa.fav?1.25:1)*(a.lw?1.35:1)*(a.poison>0?0.6:1); b._hitBy=a.id;
  if (tla>=2 && (a.role==='soldado'||a.role==='policial') && dist(a,b)>8*U) shots.push({x1:a.x+a.facing*4,y1:a.y-8,x2:b.x,y2:b.y-6,t:time,k:tla});
  hurt(b, dmg2, a.kind!=='human'?'atacado '+(KA.fem?'pela ':'pelo ')+KA.label.toLowerCase()+' '+a.name:(a.role==='soldado'?'morto em batalha por ':'morto por ')+a.name);
  if (a.kind==='serpent' && b.alive) b.poison=Math.max(b.poison||0,16);
  if (!b.alive){ a.kills++; winFight(a); if (a.kills>=5 && !hasT(a,'veterano')){ addTrait(a,'veterano'); if (a.kind==='human') logEvent('🎖️ '+a.name+' venceu 5 lutas e virou veterano!', '#e8c66a'); }
    if (a.kind!=='human'){ a.state='comendo'; a.timer=1.6; a.meal=65; legendAte(a,b); } else { a.state='vagando'; a.think=0.05; } }
  else if (b.kind==='human' && a.kind==='human'){ if (b.role==='soldado'){ b.state='combatendo'; b.target=a; } else if (b.state!=='fugindo'){ b.state='fugindo'; b.target=a; } }
  else if (b.kind==='human' && b.state!=='fugindo'){ b.state='lutando'; b.target=a; }
  else if (b.kind!=='human' && b.state!=='digerindo'){ if (b.state==='hibernando'){ b.hibCd=60; b.hunger=Math.max(b.hunger,85); } const KB=KINDS[b.kind]; if ((KB.dmg||b.kind==='wolf') && b.hp>b.maxHp*0.3){ if (!(b.state==='caçando'&&b.target===a)){ b.state='lutando'; b.target=a; } } else { b.state='fugindo'; b.target=a; } }
}
const FAVOR={[MEADOW]:['wolf','fox','spider','cricket','rabbit'],[SAVANNA]:['cat','dog','sheep','cow','chicken','human'],[SWAMP]:['frog','treefrog','crab','guaiamu','snake']};
function favored(c){ const i=cellOf(c.x,c.y); if (i<0) return false; const L=FAVOR[type[i]]; return !!(L && L.includes(c.kind)); }
let biomeCount={};
function biomeLife(){
  biomeCount={}; const cells={[MEADOW]:[],[SAVANNA]:[],[SWAMP]:[]};
  for (let k=0;k<1500;k++){ const i=(rnd()*W*H)|0, t=type[i]; if (cells[t]) cells[t].push(i); }
  for (const t of [MEADOW,SAVANNA,SWAMP]) biomeCount[t]=cells[t].length*W*H/1500;
  const tryS=(t,kind,need,max)=>{ if (biomeCount[t]<need || pop[kind]>=max || !cells[t].length || rnd()>0.5) return; const i=cells[t][(rnd()*cells[t].length)|0]; for (let q=0;q<(kind==='cricket'?4:2);q++) spawnCreatureAt(kind,i%W,(i/W)|0); };
  tryS(MEADOW,'cricket',40,12); if (pop.cricket>=15) tryS(MEADOW,'spider',60,4);
  tryS(SAVANNA,'cricket',40,12); tryS(SAVANNA,'cat',60,3);
  // gatos que vivem nas terras de uma vila ganham comida dos moradores
  for (const c of creatures){ if (c.kind!=='cat'||!c.alive) continue; const i=cellOf(c.x,c.y); if (i>=0 && owner[i]) c.hunger=Math.max(0,c.hunger-60); }
  tryS(SWAMP,'frog',40,6);
}
function breed(c,m){
  const K=KINDS[c.kind], mom=c.sex==='F'?c:m;
  const n = K.litter ? K.litter[0]+((rnd()*(K.litter[1]-K.litter[0]+1))|0) : c.kind==='sheep' ? 1+(rnd()<0.3?1:0) : c.kind==='wolf' ? 1+(rnd()<0.5?1:0) : 1;
  for (let k=0;k<n;k++){ const kid=makeCreature(c.kind,mom.x+(rnd()-.5)*6,mom.y+(rnd()-.5)*4,0); kid.hunger=10; inheritTraits(kid,c,m); if (c.kind==='human'){ kid.village=mom.village||c.village||null; if (mom.race==='orc') setRace(kid,'orc'); } }
  for (const p of [c,m]){ p.cd=K.breedCd*(0.8+0.4*rnd())*(p.race==='orc'?1.3:1)*(p.tr?p.tr.fert:1)*(favored(p)?0.6:1); p.hunger=Math.min(100,p.hunger+15); p.children+=n; p.state='vagando'; p.wanderSet=false; }
  for (let k=0;k<3;k++) spawn('heart',mom.x+(rnd()-.5)*8,mom.y-10);
}

function updateCreature(c,dt){
  if (c.stun>0){ c.stun-=dt; c.moving=false; if (c.stun<=0){ c.stun=0; c.state='vagando'; c.wanderSet=false; } else if (speed>0 && rnd()<dt*5) spawn('spark',c.x+(rnd()-.5)*6,c.y-6-rnd()*6); return; }
  if (c.thrown){ const q=c.thrown; q.t+=dt; const e=Math.min(1,q.t/q.dur); c.x=q.x0+(q.x1-q.x0)*e; c.y=q.y0+(q.y1-q.y0)*e; c.anim+=dt*3; c.moving=true;
    if (e>=1){ c.thrown=null; c.state='vagando'; c.wanderSet=false; const i=cellOf(c.x,c.y); hurt(c,(i>=0&&type[i]<=1)?6:18+rnd()*24,'arremessado por um tornado'); for (let k=0;k<4;k++) spawn('dust',c.x+(rnd()-.5)*6,c.y); } return; }
  if (c.onBoat){ c.x=c.onBoat.x; c.y=c.onBoat.y; return; }
  if (c.boardBoat){ const bt=c.boardBoat, b=bt.port;
    if (bt.state!=='embarque'||b.dead){ c.boardBoat=null; c.state='vagando'; }
    else { c.anim+=dt; c.moving=true; const tx=(b.x+0.5)*S, ty=(b.y+0.8)*S; if (Math.abs(tx-c.x)>1) c.facing=tx>c.x?1:-1;
      if (moveToward(c,tx,ty,14,dt) || Math.hypot(tx-c.x,ty-c.y)<S*1.2){ c.boardBoat=null; c.onBoat=bt; bt.pass.push(c); c.x=bt.x; c.y=bt.y; }
      return; } }
  const K=KINDS[c.kind];
  if (c.carry && c.carry!=='loot' && c.village && c.village.alive && c.role!=='bandido'){ const v0=c.village; v0[c.carry]=(v0[c.carry]||0)+(c.carryN||1); oreArrived(v0,c.carry); c.carry=null; if (c.state==='indo'&&c.task==='deposit'){ c.state='vagando'; c.wanderSet=false; } }
  c.age+=dt/SEC_PER_YEAR; c.hunger=Math.min(100,c.hunger+K.hunger*dt*(c.tr?c.tr.hun:1)); c.cd-=dt; c.atk-=dt; c.anim+=dt; if (c.faceCd>0) c.faceCd-=dt; if (c.mana>0) c.mana-=dt;
  if (c.hunger>=100) hurt(c,6*dt,'fome');
  if (c.poison>0){ c.poison-=dt; hurt(c,1.6*dt,'veneno da Serpente Gigante'); if (speed>0 && rnd()<dt*3) mfx.push({x:c.x+(rnd()-.5)*6,y:c.y-8-rnd()*4,vx:0,vy:-10,life:0.6,col:'#8cff5a',r:0.9}); }
  const i=cellOf(c.x,c.y);
  if (i>=0){ const t=type[i], hb=K.habitat;
    if (hb==='water'){ if (t>1) hurt(c,25*dt,'ficou fora da água'); }
    else if (hb){ if (!okCell(c.kind,t)) hurt(c,4*dt,'perdeu o lugar onde vivia'); if (t===DEEP && hb!=='coast' && hb!=='air') hurt(c,20*dt,'afogamento'); }
    else if (t<=1) hurt(c,20*dt,'afogamento');
    if (!K.fly){ if (t===LAVA) hurt(c,90*dt,'lava'); if (fire[i]) hurt(c,45*dt,'fogo'); } }
  if (c.alive && c.age>=c.maxAge && !hasT(c,'imortal')) die(c,'velhice');
  if (!c.alive) return;
  if (c.hp<c.maxHp && c.hunger<60 && !(c.poison>0)) c.hp=Math.min(c.maxHp,c.hp+2*dt*(c.tr?c.tr.reg:1));
  if (c.migCd>0) c.migCd-=dt; if (c.tripCd>0) c.tripCd-=dt;
  c.think-=dt; if (c.think<=0){ c.think=0.3+rnd()*0.25; think(c); }
  c.moving=false;
  if (K.legend && legendUpdate(c,dt,K)) return;
  const t=c.target;
  switch(c.state){
    case 'vagando': case 'parado':
      if (c.pause>0){ c.pause-=dt; c.state='parado'; break; }
      c.state='vagando';
      if (!c.wanderSet){
        if (HERD[c.kind] && !c.village && c.hunger<60 && (c.migCd||0)<=0 && rnd()<0.06 && migrate(c)) break;
        let hc=HERD[c.kind] && !c.village ? herdCenter(c,(c.kind==='wolf'?10:8)*S) : null;
        if (hc && Math.hypot(hc.x-c.x,hc.y-c.y)<(c.kind==='wolf'?4:3)*S) hc=null; // perto do bando: anda livre; longe: volta para o grupo
        if (hc && hc.n>=(K.crowd||8)-2) hc=null; // bando cheio: os de fora se espalham e formam um bando novo (senão não nascem filhotes)
        for (let k=0;k<8;k++){
          const hv=c.village&&c.village.alive?c.village:null;
          const a=rnd()*Math.PI*2, r=hv?(rnd()*RADIUS_BY_LEVEL[hv.level]*0.6+0.5)*S:hc?(1+rnd()*1.5)*S:(0.5+rnd())*K.wander*S, ox=hv?(hv.cx+0.5)*S:hc?hc.x:c.x, oy=hv?(hv.cy+0.5)*S:hc?hc.y:c.y, x=ox+Math.cos(a)*r, y=oy+Math.sin(a)*r;
          if (canWalk(c,x,y)){ c.tx=x; c.ty=y; c.wanderSet=true; break; }
        }
        if (!c.wanderSet){ c.pause=1; break; }
      }
      if (moveToward(c,c.tx,c.ty,K.speed*0.6,dt)){ c.wanderSet=false; c.pause=1+rnd()*1.5; } // espera 1-2,5 s antes de sortear outro destino
      break;
    case 'migrando':
      c.timer-=dt;
      if (moveToward(c,c.tx,c.ty,K.speed*0.75,dt) || c.timer<=0){ c.state='parado'; c.pause=1+rnd()*2; c.wanderSet=false; }
      break;
    case 'hibernando':
      c.timer-=dt; c.hunger=Math.max(0,c.hunger-K.hunger*dt*0.6); c.hp=Math.min(c.maxHp,c.hp+4*dt);
      if (c.timer<=0){ c.state='vagando'; c.wanderSet=false; c.think=0.05; }
      break;
    case 'descansando':
      c.timer-=dt; c.hp=Math.min(c.maxHp,c.hp+6*dt*(c.tr?c.tr.reg:1));
      if (c.hp>=c.maxHp*0.9 || c.timer<=0){ c.state='vagando'; c.wanderSet=false; c.think=0.05; }
      break;
    case 'procurando comida': case 'nadando':
      if (moveToward(c,c.tx,c.ty,c.state==='nadando'?K.speed*0.7:K.speed,dt)){ c.think=0; if(c.state==='nadando') c.state='vagando'; }
      break;
    case 'comendo': case 'colhendo':
      c.timer-=dt;
      if (c.timer<=0){ c.hunger=Math.max(0,c.hunger-c.meal); c.state='vagando'; c.wanderSet=false; c.think=0.2;
        if (c.kind==='sheep'||c.kind==='cow'){ const gi=cellOf(c.x,c.y); if (gi>=0 && type[gi]===GRASS && !bAt[gi] && rnd()<0.15) setType(gi,BURNT); } }
      break;
    case 'dragao': {
      const D=c.dragon;
      if (!D||!D.alive||(!c.hunt&&(D.state==='dormindo'||D.state==='voltando'))){ c.state='vagando'; c.wanderSet=false; c.dragon=null; c.hunt=false; break; }
      if (c.prof==='mago'||c.prof==='cacador'){ const rr=(c.prof==='mago'?10:8)*S, d2=Math.hypot(D.x-c.x,D.y-c.y); if (d2>rr*0.8) moveToward(c,D.x,D.y,K.run,dt); else c.facing=D.x>c.x?1:-1; if (c.atk<=0 && d2<rr){ c.atk=c.prof==='mago'?2:1.4; shoot(c,D,c.prof==='mago'?(c.race==='orc'?34:40):10,c.prof==='mago'?'fogo':'flecha'); } break; }
      const dd=Math.hypot(D.x-c.x,D.y-c.y), reach=(c.role==='soldado'?7:4)*S;
      if (dd>reach*0.7) moveToward(c,D.x,D.y,K.run,dt); else c.facing=D.x>c.x?1:-1;
      if (c.atk<=0 && dd<reach && D.alt<40){ c.atk=1.1; dragonHurt(D,((c.role==='soldado'?14:c.role==='policial'?10:6)+(c.race==='orc'?5:0)+((kOf(c)||{}).arms||0)*3)*(c.tr?c.tr.dmg:1),c); spawn('spark',D.x+(rnd()-.5)*24,D.y-D.alt-10); }
      break; }
    case 'fugindo':
      if (!t||!t.alive||dist(c,t)>9*S){ c.state='vagando'; c.wanderSet=false; break; }
      { const dx=c.x-t.x, dy=c.y-t.y, d=Math.hypot(dx,dy)||1; moveToward(c,c.x+dx/d*3*S,c.y+dy/d*3*S,K.run,dt); }
      break;
    case 'caçando': case 'lutando':
      if (!t||!t.alive){ c.state='vagando'; c.wanderSet=false; break; }
      moveToward(c,t.x,t.y,c.state==='caçando'?K.run:K.speed,dt);
      if (dist(c,t)<7*U) attack(c,t);
      break;
    case 'indo':
      if (moveToward(c,c.tx,c.ty,(c.task==='deposit'||c.task==='comer')?K.speed:K.speed*0.9,dt)) arrive(c);
      break;
    case 'cortando madeira': case 'minerando': case 'cultivando': case 'colhendo frutas':
      c.timer-=dt;
      if (c.timer<=0){
        if (c.state==='cortando madeira'){ c.carry='wood'; c.carryN=1; if (type[c.cellT]===FOREST && rnd()<0.3) setType(c.cellT,GRASS); }
        else if (c.state==='minerando'){ const k=c.mineOre; c.mineOre=0;
          if (k && ore[c.cellT]===k){ c.carry=ORE[k].key; c.carryN=k===1?3:1; if (--oreAmt[c.cellT]<=0){ oreGone.push([c.cellT,k,year+15+((rnd()*20)|0)]); ore[c.cellT]=0; oreCells.delete(c.cellT); for (let q=0;q<4;q++) spawn('dust',(c.cellT%W+.5)*S,(((c.cellT/W)|0)+.6)*S); } }
          else { c.carry='stone'; c.carryN=1; } }
        else if (c.state==='colhendo frutas'){ c.carry='food'; c.carryN=3; }
        else if (c.village) c.village.food+=4;
        c.state='vagando'; c.wanderSet=false; c.think=0.05;
      }
      break;
    case 'forjando':
      c.timer-=dt; if (rnd()<dt*3) spawn('spark',c.x+c.facing*6,c.y-7);
      if (c.timer<=0){ const KG=kOf(c); if (KG && (KG.arms||0)>=4 && canForgeLW(KG)) forgeLW(c,KG); else if (KG){ const vv=c.village; let gain=1; if (vv && vv.iron>0){ vv.iron--; gain=3; } KG.armsProg=(KG.armsProg||0)+gain; let lv=Math.min(3,Math.floor(KG.armsProg/14)); if (lv>=3 && (KG.mithril||0)>=3 && KG.armsProg>=56){ lv=4; if ((KG.arms||0)<4){ KG.mithril-=3; logEvent('💎 Os ferreiros do '+KG.name+' forjaram armas e armaduras de MITHRIL!', '#8fe6ff'); } } if (lv>(KG.arms||0)){ KG.arms=lv; if (lv<4) logEvent('⚒️ Os ferreiros do '+KG.name+' forjaram armas melhores (nível '+lv+' de 3)', KG.color); } } c.state='vagando'; c.wanderSet=false; c.think=0.05; }
      break;
    case 'curando':
      c.timer-=dt;
      if (!t||!t.alive){ c.state='vagando'; c.wanderSet=false; break; }
      if (dist(c,t)>2*S) moveToward(c,t.x,t.y,K.speed,dt);
      else { t.poison=0; t.hp=Math.min(t.maxHp,t.hp+22*dt*(hasT(c,'sabio')?1.5:1)); c.facing=t.x>c.x?1:-1; if (rnd()<dt*6) mfx.push({x:t.x+(rnd()-.5)*7,y:t.y-3-rnd()*8,vx:0,vy:-16,life:0.7,col:'#7aff8a',r:0.8}); }
      if (c.timer<=0){ c.state='vagando'; c.wanderSet=false; c.think=0.05; }
      break;
    case 'flechando':
      if (!t||!t.alive){ c.state='vagando'; c.wanderSet=false; c.think=0.05; break; }
      { const dd=dist(c,t); if (dd>6*S) moveToward(c,t.x,t.y,K.speed,dt); else { c.facing=t.x>c.x?1:-1; if (c.atk<=0){ c.atk=1.3; shoot(c,t,t.kind==='human'?14:22,'flecha'); } } }
      break;
    case 'magia':
      if (!t||!t.alive||t.state==='preso'){ c.state='vagando'; c.wanderSet=false; c.think=0.05; break; }
      { const dd=dist(c,t); if (dd>8*S) moveToward(c,t.x,t.y,K.run*0.8,dt); else { c.facing=t.x>c.x?1:-1; if (c.atk<=0){ c.atk=2; shoot(c,t,t.role==='bandido'?22:(c.race==='orc'?30:34),'fogo'); } } }
      break;
    case 'patrulhando':
      if (moveToward(c,c.tx,c.ty,K.speed*0.55,dt)){ c.state='parado'; c.pause=1+rnd()*2; }
      break;
    case 'perseguindo':
      if (!t||!t.alive||t.role!=='bandido'||t.state==='preso'){ c.state='vagando'; c.wanderSet=false; c.think=0.05; break; }
      moveToward(c,t.x,t.y,K.run*1.08,dt);
      if (dist(c,t)<7*U) policeHit(c,t);
      break;
    case 'assaltando':
      if (!t||!t.alive||t.role){ c.state='vagando'; c.wanderSet=false; c.think=0.05; break; }
      moveToward(c,t.x,t.y,K.run*0.9,dt);
      if (dist(c,t)<7*U) rob(c,t);
      break;
    case 'preso':
      if (!c.jailed){ if (moveToward(c,c.tx,c.ty,K.speed*0.8,dt)) c.jailed=true; }
      c.timer-=dt;
      if (c.timer<=0) releasePrisoner(c);
      break;
    case 'pescando':
      c.timer-=dt;
      if (c.timer<=0){
        const f=nearest(c,'fish',4*S);
        if (f){ die(f,'pescado por '+c.name); c.kills++; c.carry='food'; c.carryN=5; spawn('splash',f.x,f.y,{ty:f.y}); }
        else if (rnd()<0.35){ c.carry='food'; c.carryN=1; }
        c.state='vagando'; c.wanderSet=false; c.think=0.05;
      }
      break;
    case 'construindo': {
      const v=c.village; if (!v||!v.plan){ c.state='vagando'; break; }
      v.plan.prog+=dt/6;
      if (rnd()<dt*2) spawn('trail',(v.plan.i%W+0.5)*S+(rnd()-.5)*S,(((v.plan.i/W)|0)+0.8)*S,{k:'dust',max:.5});
      if (v.plan.prog>=1) finishPlan(v);
      break; }
    case 'marchando': case 'guardando':
      if (moveToward(c,c.tx,c.ty,c.state==='marchando'?K.run*0.6:K.speed*0.6,dt)) c.think=Math.min(c.think,0.15);
      break;
    case 'combatendo': {
      if (!t||!t.alive){ c.state='vagando'; c.wanderSet=false; c.think=0.05; break; }
      const KGc=c.kind==='human'?kOf(c):null, rng=KGc&&(KGc.tech||0)>=2?36*U:7*U, dd=dist(c,t);
      if (dd>rng*0.75) moveToward(c,t.x,t.y,K.run*0.8,dt); else if (Math.abs(t.x-c.x)>1) c.facing=t.x>c.x?1:-1;
      if (dd<rng) attack(c,t);
      break; }
    case 'atacando': {
      const b=c.tb; if (!b||b.dead){ c.state='vagando'; c.think=0.05; break; }
      const bx=(b.x+0.5)*S, by=(b.y+1.05)*S;
      if (Math.hypot(c.x-bx,c.y-by)>8*U) moveToward(c,bx,by,K.speed,dt);
      else if (c.atk<=0){ c.atk=0.9; b.hp-=(c.race==='orc'?26:c.maxHp>100?22:15)*((b.v.kingdom.tech||0)>=4&&b.v.level>=2?0.4:1)*(b.v.capital?0.6:1)*(b.v.kingdom.fav?0.75:1); if (c.race==='orc' && c.village && b.v.food>=1 && b.v.kingdom.race!=='orc'){ b.v.food-=1; c.village.food+=1; } spawn('spark',bx+(rnd()-.5)*8,by-6); spawn('trail',bx,by-4,{k:'dust',max:.5}); if (b.hp<=0) destroyBuilding(b,kOf(c)); }
      break; }
    case 'reproduzindo':
      if (!t||!canBreed(t)||!canBreed(c)){ c.state='vagando'; c.wanderSet=false; break; }
      moveToward(c,t.x,t.y,K.speed,dt);
      if (dist(c,t)<8*U) breed(c,t);
      break;
  }
}
function updateCreatures(dt){
  updateBolts(dt); updateCaravans(dt); updateBoats(dt);
  rebuildGrid();
  const n=creatures.length;
  for (let k=0;k<n;k++){ const c=creatures[k]; if (c.alive) updateCreature(c,dt); }
  for (let k=creatures.length-1;k>=0;k--){ const c=creatures[k]; if (!c.alive){ corpses.push(c); creatures[k]=creatures[creatures.length-1]; creatures.pop(); } }
  updateCiv(dt);
  updateDragons(dt);
  cataTick(dt);
  for (let k=rebirthQ.length-1;k>=0;k--){ const q=rebirthQ[k]; q.t-=dt; if (rnd()<dt*14) spawn('spark',q.x+(rnd()-.5)*10,q.y-rnd()*10);
    if (q.t>0) continue; rebirthQ.splice(k,1);
    const nc=makeCreature('phoenix',q.x,q.y,KINDS.phoenix.adult+1); nc.name=q.name;
    for (let j=0;j<34;j++) spawn('spark',q.x+(rnd()-.5)*30,q.y-rnd()*26);
    shake=Math.max(shake,3); SND.play('pop');
    const cx=Math.floor(q.x/S), cy=Math.floor(q.y/S); forBrush(cx,cy,1.6,(x,y,i)=>{ if (rnd()<0.4) ignite(i); });
    for (const o of creatures) if (o.alive && o!==nc && o.kind!=='phoenix' && Math.hypot(o.x-q.x,o.y-q.y)<2.5*S) hurt(o,25,'calor da Fênix');
    logEvent('🔥 '+q.name+' renasceu das próprias cinzas!','#ffb43a'); }
}

// toque rápido com as ferramentas fechadas: abre o que estiver embaixo do dedo
function tapSelect(e){
  const wx=e.clientX/zoom+camX, wy=e.clientY/zoom+camY;
  const hit=pickDragon(wx,wy)||pickCreature(wx,wy,true);
  if (hit){ select(hit); return; }
  const b=pickBuilding(wx,wy); if (b){ select(null); selectVillage(b.v); return; }
  select(null); selectVillage(null);
  const cx=Math.floor(wx/S), cy=Math.floor(wy/S); if (cx>=0&&cy>=0&&cx<W&&cy<H){ const ri=ruinInfo(cy*W+cx); if (ri) flashHint(ri); }
}
function pickCreature(wx,wy,finger){
  let best=null, bd=Math.max(10,(finger?26:12)/zoom)**2;
  for (const c of creatures){ const dx=c.x-wx, dy=(c.y-6-(KINDS[c.kind].fly?14:0))-wy, d2=dx*dx+dy*dy; if (d2<bd){ bd=d2; best=c; } }
  return best;
}
function spawnCreatureAt(kind,cx,cy,role,race,prof){
  const K0=KINDS[kind];
  if (K0.mythic && pop[kind]>=K0.cap){ flashHint('🔥 Já existem '+K0.cap+' '+K0.label+' neste mundo (é o máximo)'); return false; }
  if (K0.legend && pop[kind]>=1){ flashHint('✨ Já existe '+(K0.fem?'uma ':'um ')+K0.label+' neste mundo (só pode existir 1)'); return false; }
  const r=K0.legend?0:brushR();
  for (let k=0;k<14;k++){
    const a=rnd()*Math.PI*2, d=rnd()*(r+0.5)*S, x=(cx+0.5)*S+Math.cos(a)*d, y=(cy+0.5)*S+Math.sin(a)*d;
    const ci=cellOf(x,y);
    if (ci>=0 && okCell(kind,type[ci])){ const nc=makeCreature(kind,x,y); if (K0.legend){ nc.age=K0.adult+1; logEvent('✨ '+nc.name+' apareceu no mundo!','#ffd36b'); } if (race) setRace(nc,race); if (role) setRole(nc,role); if (prof){ nc.prof=prof; nc.profFixed=true; nc.age=Math.max(nc.age,20); nc.mana=0; nc.maxHp=baseHp(nc)+20; nc.hp=nc.maxHp; } for(let q=0;q<4;q++) spawn(KINDS[kind].habitat==='water'?'splash':'trail',x+(rnd()-.5)*6,y-2,{k:KINDS[kind].habitat==='water'?'splash':'dust',max:.5,ty:y}); return true; }
  }
  const hb=KINDS[kind].habitat;
  flashHint(hb==='croc'?'🐊 Crocodilos vivem em pântano, mangue, areia ou água rasa':hb==='forest'?'🌳 '+KINDS[kind].label+' vive nas árvores (floresta ou mangue)':hb==='coast'?'🦭 Focas vivem na areia da praia ou no mar':hb==='amphib'?'Precisa de terra ou água rasa':hb==='water'?'🐟 Peixes só vivem na água':hb==='beach'?'🦀 Caranguejos vivem na areia da praia e na água rasa':hb==='mangrove'?'🦀 Guaiamus só vivem no mangue (faça chover muito perto da água para criar mangue)':'Esse animal precisa de terra firme');
  return false;
}

function drawCreature(c,alpha){
  const K=KINDS[c.kind];
  if (c.kind==='fish'||K.school) return drawFish(c,alpha);
  if (c.sub && c.alive) return drawSubmerged(c,alpha);
  const set=c.kind==='human'?humanSet(c):framesFor(c.kind,c.look);
  const eating=((c.state==='comendo'||c.state==='hibernando'||c.state==='digerindo')&&c.kind!=='human');
  const f=eating?set[2]:K.fly?set[c.moving?((c.anim*9)|0)&1:3]:c.moving?set[((c.anim*7)|0)&1]:(set[3]||set[2]);
  const sc=(0.55+0.45*Math.min(1,c.age/K.adult))*(K.size||1)*(c.race==='orc'?1.15:1)*(c.tr?c.tr.sz:1);
  const bob=c.moving?Math.abs(Math.sin(c.anim*14))*0.8*U*0.5:0;
  if (!lodMid){ ctx.globalAlpha=0.6*alpha;
    const sw=f.w*0.75*sc;
    ctx.drawImage(FX.shadow,c.x-sw/2,c.y-sw*0.18,sw,sw*0.36); }
  ctx.globalAlpha=alpha;
  const alt=(K.fly&&!eating?(13+Math.sin(c.anim*2+c.id)*2.5)*(K.size||1):0)+(c.thrown?Math.sin(Math.PI*Math.min(1,c.thrown.t/c.thrown.dur))*c.thrown.h:0);
  if (K.mythic && alpha>0.5 && !lodMid){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.45+0.2*Math.sin(time*6+c.id); ctx.drawImage(FX.fireGlow,c.x-16*sc,c.y-alt-24*sc,32*sc,28*sc); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=alpha; if (speed>0 && rnd()<0.3) spawn('spark',c.x+(rnd()-.5)*8,c.y-alt-6); }
  ctx.save(); ctx.translate(c.x+(c.stun>0?Math.sin(time*60+c.id)*0.9:0),c.y-bob-alt); ctx.scale(c.facing*sc,sc);
  ctx.drawImage(f.c,-f.fx,-f.fy,f.w,f.h);
  if (c.stun>0 && !lodMid){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.35+0.3*Math.sin(time*30); ctx.drawImage(FX.spark,-f.fx,-f.fy,f.w,f.h); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=alpha; }
  ctx.restore();
  if (lodMid) return;
  if (c.state==='hibernando' && alpha>0.5){ const z=(time*0.5+c.id*0.13)%1; ctx.globalAlpha=1-z; ctx.fillStyle='rgba(255,255,255,.85)'; ctx.font='bold 6px sans-serif'; ctx.fillText('z',c.x+c.facing*8,c.y-14*sc-z*9); ctx.globalAlpha=alpha; }
  if (c.kind==='human' && alpha>0.5) drawGear(c,sc);
  if (c.role==='soldado' && alpha>0.5){ const KG=kOf(c); if (KG && KG.arms>=4){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.45+0.2*Math.sin(time*5+c.id); ctx.drawImage(FX.mithGlow,c.x+c.facing*4*sc-6,c.y-16*sc-6,12,12); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; } }
  if (hasT(c,'imortal') && alpha>0.5){ ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.25+0.15*Math.sin(time*3+c.id); ctx.drawImage(FX.magicGlow||FX.fireGlow,c.x-10*sc,c.y-22*sc,20*sc,20*sc); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; }
}
function drawFish(c,alpha){
  const n=3+(c.id%3), sc=0.6+0.4*Math.min(1,c.age/KINDS[c.kind].adult), FS=c.kind==='piranha'?PIRANHA:FISH;
  for (let k=0;k<n;k++){
    const ox=Math.cos(c.id*1.7+k*2.1)*5.5, oy=Math.sin(c.id*2.3+k*1.3)*3.2+Math.sin(c.anim*5+k)*0.7;
    const f=FS[(c.look+k)%FS.length];
    ctx.globalAlpha=alpha*0.35; ctx.fillStyle='#0d3b55'; ell(ctx,c.x+ox+1,c.y+oy+1.4,3*sc,1.1*sc);
    ctx.globalAlpha=alpha*0.85;
    ctx.save(); ctx.translate(c.x+ox,c.y+oy); ctx.scale(c.facing*sc,sc); ctx.rotate(Math.sin(c.anim*8+k)*0.12);
    ctx.drawImage(f.c,-f.fx,-f.fy,f.w,f.h); ctx.restore();
  }
  ctx.globalAlpha=1;
  if (c.moving && rnd()<0.02) spawn('splash',c.x,c.y,{ty:c.y});
}
function drawCreatures(dt,x0,y0,x1,y1){
  const vx0=x0*S-20, vy0=y0*S-20, vx1=(x1+1)*S+20, vy1=(y1+1)*S+30;
  for (let k=corpses.length-1;k>=0;k--){ const c=corpses[k]; c.fade-=dt*1.2; if (c.fade<=0){ corpses.splice(k,1); continue; } }
  drawRoadsFarms(x0,y0,x1,y1);
  const far=zoom<0.3;
  const list=far?[]:creatures.filter(c=>!c.onBoat&&c.x>vx0&&c.x<vx1&&c.y>vy0&&c.y<vy1).map(c=>[c.y,c]);
  for (const b of buildings) if (b.type!=='farm' && (b.x+0.5)*S>vx0 && (b.x+0.5)*S<vx1 && (b.y+1)*S>vy0 && b.y*S<vy1) list.push([(b.y+0.92)*S,b]);
  for (const v of villages) if (v.plan) list.push([(((v.plan.i/W)|0)+0.92)*S,{site:v}]);
  for (const r of ruins) if ((r.x+0.5)*S>vx0-S && (r.x+0.5)*S<vx1+S && (r.y+1)*S>vy0 && r.y*S<vy1+S) list.push([(r.y+0.92)*S-0.01,{ruin:r}]);
  list.sort((a,b)=>a[0]-b[0]);
  if (selectedVillage && selectedVillage.alive){ const v=selectedVillage; ctx.strokeStyle='rgba(255,215,110,0.9)'; ctx.lineWidth=1.5/zoom+0.6; ctx.beginPath(); ctx.ellipse((v.cx+0.5)*S,(v.cy+0.92)*S,13,5,0,0,7); ctx.stroke(); }
  drawWalls();
  for (const c of corpses){ ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(Math.PI/2*(c.facing||1)*(1-c.fade)*0.9); ctx.translate(-c.x,-c.y); drawCreature(c,c.fade*0.9); ctx.restore(); }
  if (selected && selected.alive && selected.kind!=='dragon'){
    ctx.strokeStyle='rgba(255,215,110,0.95)'; ctx.lineWidth=1.4/zoom+0.6;
    ctx.beginPath(); ctx.ellipse(selected.x,selected.y,9*U*0.6+2,3.5*U*0.6+1,0,0,7); ctx.stroke();
  }
  if (far){ const R=2.2/zoom;
    for (const c of creatures){ if (!c.alive||c.onBoat||c.x<vx0||c.x>vx1||c.y<vy0||c.y>vy1) continue; const KG=c.kind==='human'?kOf(c):null;
      ctx.fillStyle=c.kind==='human'?(c.role==='bandido'?'#2a2228':KG?KG.color:'#f2e6c8'):'rgba(240,232,210,.85)'; const r=c.kind==='human'?R:R*0.7; ctx.fillRect(c.x-r/2,c.y-r,r,r); } }
  for (const [,o] of list){ if (o.site) drawSite(o.site); else if (o.ruin) drawRuin(o.ruin); else if (o.kind) drawCreature(o,1); else drawBuilding(o); }
  ctx.globalAlpha=1;
  if (selected && selected.alive && selected.kind!=='dragon'){
    const fs=Math.max(5,11/zoom);
    ctx.font=`600 ${fs}px "Segoe UI",sans-serif`; ctx.textAlign='center';
    const tw=ctx.measureText(selected.name).width;
    ctx.fillStyle='rgba(20,22,30,.75)'; ctx.fillRect(selected.x-tw/2-fs*0.4,selected.y-26*U*0.7-fs,tw+fs*0.8,fs*1.35);
    ctx.fillStyle='#ffe2a6'; ctx.fillText(selected.name,selected.x,selected.y-26*U*0.7);
    ctx.textAlign='left';
  }
}


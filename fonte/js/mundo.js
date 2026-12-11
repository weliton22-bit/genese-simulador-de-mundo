// Gênese — mundo.js (parte 1 de 8; os arquivos rodam nesta ordem e dividem as mesmas variáveis)
// detalhe pelo zoom: no meio do caminho (mapa meio afastado) pula sombras, enfeites e partículas miúdas
let lodMid=false;
// cria um desenho em alta resolução (usado por todos os arquivos)
function mk4(w,h,fx,fy,draw){ const c=document.createElement('canvas'); c.width=w*4; c.height=h*4; const g=c.getContext('2d'); g.scale(4,4); draw(g); return {c,w,h,fx,fy}; }
"use strict";
// ================== CONFIGURAÇÃO ==================
const HASHP = new URLSearchParams(location.hash.slice(1));
const MAP_SIZES = {p:[144,90,'Pequeno'], m:[192,120,'Médio'], g:[240,150,'Grande'], gg:[288,180,'Gigante']};
const MAP_TAM = MAP_SIZES[HASHP.get('tam')] ? HASHP.get('tam') : 'm';
const W = MAP_SIZES[MAP_TAM][0], H = MAP_SIZES[MAP_TAM][1];   // tamanho da grade do mundo (células)
const NS = 192 / W;              // o mapa tem o mesmo formato em qualquer tamanho
const S = 16;                    // pixels por célula na imagem pintada
const U = S / 8;                 // escala para efeitos
const PW = W * S, PH = H * S;
const DEEP=0, SHALLOW=1, SAND=2, GRASS=3, FOREST=4, MOUNTAIN=5, SNOW=6, LAVA=7, BURNT=8, ROCK=9, MANGROVE=10, MEADOW=11, SAVANNA=12, SWAMP=13;
const isGrassy=t=>t===GRASS||t===MEADOW||t===SAVANNA;
const NAMES = ['Água funda','Água rasa','Areia','Grama','Floresta','Montanha','Neve','Lava','Terra queimada','Rocha','Mangue','Relva','Savana','Pântano'];
const TYPICAL_H = [0.20,0.36,0.42,0.56,0.58,0.79,0.91,0.50,0.55,0.50,0.45,0.56,0.56,0.47];
const DIRS = [[-1,0],[1,0],[0,-1],[0,1]];
const TICKS_PER_SEC = 12, TICKS_PER_YEAR = 240;

let seed = 1;
const type = new Uint8Array(W*H), height = new Float32Array(W*H), wet = new Float32Array(W*H), fire = new Uint8Array(W*H);
const shadeA = new Float32Array(W*H), shadowA = new Float32Array(W*H);
let burning = [];
const rnd = Math.random;
const clamp = (v,a,b) => v<a?a:v>b?b:v;
function ss(a,b,x){ let t=(x-a)/(b-a); t=t<0?0:t>1?1:t; return t*t*(3-2*t); }

// ================== RUÍDO ==================
function hash(x,y,s){
  let h = (Math.imul(x|0,374761393) + Math.imul(y|0,668265263) + Math.imul(s|0,1274126177) + seed) | 0;
  h = Math.imul(h ^ (h>>>13), 1274126177); h ^= h>>>16;
  return (h>>>0) / 4294967296;
}
function vnoise(x,y,s){
  const xi=Math.floor(x), yi=Math.floor(y), xf=x-xi, yf=y-yi;
  const u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
  const a=hash(xi,yi,s), b=hash(xi+1,yi,s), c=hash(xi,yi+1,s), d=hash(xi+1,yi+1,s);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
function fbm(x,y,s){ let t=0,a=.5,f=1,n=0; for(let i=0;i<5;i++){t+=vnoise(x*f,y*f,s+i*17)*a;n+=a;a*=.5;f*=2;} return t/n; }
// ruído que se repete sem emenda (para texturas pré-calculadas)
function vnT(x,y,s,px,py){
  const xi=Math.floor(x), yi=Math.floor(y), xf=x-xi, yf=y-yi;
  const u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
  const x0=((xi%px)+px)%px, x1=(x0+1)%px, y0=((yi%py)+py)%py, y1=(y0+1)%py;
  const a=hash(x0,y0,s), b=hash(x1,y0,s), c=hash(x0,y1,s), d=hash(x1,y1,s);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}

// Texturas de ruído (384x384, repetem sem emenda)
const P = 384;
const TWX=new Float32Array(P*P), TWY=new Float32Array(P*P), TLOW=new Float32Array(P*P), TSTR=new Float32Array(P*P),
      TREL=new Float32Array(P*P), TGR=new Float32Array(P*P), TLAVA=new Float32Array(P*P);
function buildTables(){
  const D=new Float32Array(P*P);
  for (let y=0;y<P;y++) for (let x=0;x<P;x++){
    const k=y*P+x;
    TWX[k]=vnT(x/24,y/24,101,16,16)*0.7+vnT(x/12,y/12,111,32,32)*0.3-0.5;
    TWY[k]=vnT(x/24,y/24,202,16,16)*0.7+vnT(x/12,y/12,212,32,32)*0.3-0.5;
    TLOW[k]=vnT(x/96,y/96,303,4,4)*0.6+vnT(x/48,y/48,313,8,8)*0.4;
    TSTR[k]=vnT(x/12,y/4,404,32,96)*0.7+vnT(x/6,y/3,414,64,128)*0.3;     // pinceladas
    TLAVA[k]=vnT(x/16,y/16,505,24,24)*0.65+vnT(x/6,y/6,515,64,64)*0.35;
    TGR[k]=hash(x,y,606);
    D[k]=vnT(x/32,y/32,707,12,12)*0.6+vnT(x/16,y/16,717,24,24)*0.3+vnT(x/8,y/8,727,48,48)*0.1;
  }
  for (let y=0;y<P;y++) for (let x=0;x<P;x++){
    const l=D[y*P+(x+P-1)%P], r=D[y*P+(x+1)%P], u=D[((y+P-1)%P)*P+x], d=D[((y+1)%P)*P+x];
    TREL[y*P+x]=clamp(((l-r)+(u-d))*9,-0.35,0.35);   // relevo detalhado (iluminado do canto sup. esquerdo)
  }
}

// ================== MUNDO ==================
function classify(h, old){
  if (old===LAVA) return LAVA;
  if (old===MANGROVE && h>=0.40 && h<0.62) return MANGROVE;
  if (old===SWAMP && h>=0.40 && h<0.74) return SWAMP;
  if ((old===MEADOW||old===SAVANNA) && h>=0.44 && h<0.74) return old;
  if (h<0.30) return DEEP;
  if (h<0.40) return SHALLOW;
  if (h<0.44) return SAND;
  if (h<0.74){
    if (old===GRASS||old===FOREST||old===BURNT||old===ROCK) return old;
    if (old===MOUNTAIN||old===SNOW) return ROCK;
    return h<0.47 ? SAND : GRASS;
  }
  if (h<0.9) return MOUNTAIN;
  return SNOW;
}

// tipos de mundo: u,v vão de 0 a 1; gx,gy são as coordenadas do ruído (iguais em qualquer tamanho)
const WORLD_KINDS = [
  {id:'continente', name:'Terra Mãe', desc:'Um grande continente cercado pelo oceano'},
  {id:'arquipelago', name:'Mil Ilhas', desc:'Dezenas de ilhas espalhadas pelo mar'},
  {id:'gemeas', name:'Terras Gêmeas', desc:'Dois continentes separados por um estreito'},
  {id:'picos', name:'Coroa de Gelo', desc:'Terras altas, cheias de montanhas e neve'},
  {id:'branco', name:'Tela em Branco', desc:'Mundo vazio para você esculpir do zero'},
];
function heightFor(kind,u,v,gx,gy){
  if (kind==='branco') return 0;
  if (CEN[kind]) return CEN[kind].h(u,v,gx,gy);   // cenários prontos (cenarios.js)
  const dx=(u-.5)*2, dy=(v-.5)*2;
  if (kind==='arquipelago'){
    const n=(fbm(gx/19,gy/19,1)-0.5)*2.6+0.5, d2=dx*dx+dy*dy;
    let h=n*0.86+0.06-d2*0.22;
    const ridge=1-Math.abs(fbm(gx/14,gy/14,40)*2-1); if (h>0.5) h+=Math.max(0,ridge-0.8)*0.4;
    return clamp(h,0,1);
  }
  const n=(fbm(gx/36,gy/36,1)-0.5)*2.3+0.5, ridge=1-Math.abs(fbm(gx/22,gy/22,40)*2-1);
  let h;
  if (kind==='gemeas'){
    const a=Math.hypot((u-0.27)*2.5,dy*1.05), b=Math.hypot((u-0.73)*2.5,dy*1.05), d=Math.min(a,b);
    h=n*0.86+0.33-d*d*0.62;
    const su=Math.abs(u-0.5+0.04*Math.sin(v*9)); if (su<0.085) h=Math.min(h,0.34)-0.12*(1-su/0.085);
  } else if (kind==='picos'){
    const d2=dx*dx+dy*dy; h=n*0.82+0.3-d2*0.46;
    if (h>0.48) h+=Math.max(0,ridge-0.62)*1.05;
  } else { const d2=dx*dx+dy*dy; h=n*0.88+0.22-d2*0.42; }
  if (kind!=='picos' && h>0.5 && !(kind==='gemeas' && Math.abs(u-0.5)<0.1)) h+=Math.max(0,ridge-0.78)*0.5;
  return clamp(h,0,1);
}
function generate(kind,sd,plain){
  kind=kind||'continente';
  seed = sd!==undefined ? sd : (rnd()*1e9)|0;
  buildTables();
  burning = []; fire.fill(0); wet.fill(0);
  for (let y=0;y<H;y++) genRow(kind,plain,y);
  year=1; ticks=0;
  redrawAll();
}
function genRow(kind,plain,y){
  for (let x=0;x<W;x++){
    const i=y*W+x, gx=x*NS, gy=y*NS;
    if (kind==='branco'){ height[i]=plain?0.56:0.22; type[i]=plain?GRASS:DEEP; continue; }
    const h=heightFor(kind,x/W,y/H,gx,gy);
    height[i]=h;
    let t = classify(h, -1);
    if (t===GRASS){
      const mo = fbm(gx/24,gy/24,70);
      if ((mo>0.55 && hash(x,y,8)<0.78) || hash(x,y,9)<0.05) t=FOREST;
    }
    if ((t===GRASS||t===SAND||t===FOREST) && h>=0.42 && h<0.475 && fbm(gx/16,gy/16,90)>0.6) t=MANGROVE;
    if (CEN[kind] && CEN[kind].tile) t=CEN[kind].tile(t,h,x/W,y/H,gx,gy,x,y);
    type[i]=t;
  }
}
// mesma criação, em pedaços pequenos: entre um e outro a tela de abertura anda (prog recebe de 0 a 1)
async function generateAsync(kind,sd,plain,prog){
  kind=kind||'continente';
  seed = sd!==undefined ? sd : (rnd()*1e9)|0;
  prog(0.03); await ldYield();
  buildTables(); prog(0.1); await ldYield();
  burning = []; fire.fill(0); wet.fill(0);
  let t0=performance.now();
  for (let y=0;y<H;y++){ genRow(kind,plain,y);
    if (performance.now()-t0>24){ prog(0.1+0.3*y/H); await ldYield(); t0=performance.now(); } }
  year=1; ticks=0;
  prog(0.4); await ldYield();
  worldSmallT=0; coastDirty=true; tileList=[]; tileDirty.fill(0);
  const N=TWN*THN; t0=performance.now();
  for (let k=0;k<N;k++){ renderTile(k);
    if (performance.now()-t0>24){ prog(0.4+0.6*k/N); await ldYield(); t0=performance.now(); } }
  prog(1);
}
const PREV_COL={[DEEP]:[38,92,140],[SHALLOW]:[86,168,190],[SAND]:[226,206,150],[GRASS]:[128,178,86],[FOREST]:[60,112,52],[MOUNTAIN]:[146,134,120],[SNOW]:[240,244,250],[MANGROVE]:[96,96,60],[SWAMP]:[84,104,62],[LAVA]:[230,90,30],[ROCK]:[110,104,98],[BURNT]:[70,62,56]};
function drawPreview(cnv,kind,sd,plain){
  const g=cnv.getContext('2d'), w=cnv.width, h=cnv.height, im=g.createImageData(w,h), old=seed; seed=sd;
  for (let py=0;py<h;py++) for (let px=0;px<w;px++){
    const u=(px+.5)/w, v=(py+.5)/h, gx=u*192, gy=v*120;
    let t, hh;
    if (kind==='branco'){ t=plain?GRASS:DEEP; hh=plain?0.56:0.22; }
    else { hh=heightFor(kind,u,v,gx,gy); t=classify(hh,-1); if (t===GRASS && fbm(gx/24,gy/24,70)>0.55) t=FOREST; if (CEN[kind] && CEN[kind].tile) t=CEN[kind].tile(t,hh,u,v,gx,gy,px,py); }
    const c=PREV_COL[t]||[0,0,0], m=t<=1?0.75+hh*0.9:0.82+hh*0.3, k=(py*w+px)*4;
    im.data[k]=Math.min(255,c[0]*m); im.data[k+1]=Math.min(255,c[1]*m); im.data[k+2]=Math.min(255,c[2]*m); im.data[k+3]=255;
  }
  seed=old; g.putImageData(im,0,0);
}

const LAW_LIST=[
  {id:'dragoes', ico:'🐉', n:'Dragões selvagens', d:'Dragões aparecem sozinhos quando surgem cidades grandes'},
  {id:'guerras', ico:'⚔️', n:'Guerras', d:'Reinos e orcs podem declarar guerra uns aos outros'},
  {id:'bandidos', ico:'🦹', n:'Bandidos', d:'Pessoas com fome ou gananciosas podem virar bandidos'},
  {id:'comercio', ico:'🛒', n:'Comércio', d:'Vilas mandam caravanas com madeira, pedra e comida'},
  {id:'eras', ico:'🌗', n:'Eras climáticas', d:'O mundo alterna entre Era Normal, Era Seca e Era Sombria'},
  {id:'heranca', ico:'🧬', n:'Herança de traços', d:'Filhotes herdam traços dos pais e às vezes nascem com traços novos'},
  {id:'meteoros', ico:'☄️', n:'Eventos raros', d:'De vez em quando cai um meteoro sozinho e deixa ouro ou mithril no chão (os reinos vizinhos vão disputar)'},
];
const LAWS={eras:true,dragoes:true,guerras:true,bandidos:true,comercio:true,heranca:true,meteoros:true};
try{ Object.assign(LAWS, JSON.parse(localStorage.getItem('genese_leis')||'{}')); }catch(e){}
function saveLaws(){ try{ localStorage.setItem('genese_leis',JSON.stringify(LAWS)); }catch(e){} }
const T_ = (x,y) => type[clamp(y,0,H-1)*W+clamp(x,0,W-1)];
const H_ = (x,y) => height[clamp(y,0,H-1)*W+clamp(x,0,W-1)];

// ================== PINTURA DO TERRENO ==================
const world = document.createElement('canvas'); world.width=PW; world.height=PH;
const wctx = world.getContext('2d');
const img = wctx.createImageData(PW,PH), buf = img.data;

// luz por célula: inclinação do relevo e sombra projetada pelas montanhas
function hb(x,y){ let s=0; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) s+=Math.max(0.4,H_(x+dx,y+dy)); return s/9; }
function computeLight(x,y){
  const i=y*W+x, h=Math.max(0.4,height[i]);
  shadeA[i]=clamp(((hb(x-1,y)-hb(x+1,y))+(hb(x,y-1)-hb(x,y+1)))*2.4,-0.4,0.4);
  let s=1;
  for (let k=1;k<=5;k++){ const v=1-clamp((H_(x-k,y-k)-h-0.03*k)*4,0,0.42); if(v<s) s=v; }
  shadowA[i]=s;
}

let CR=0,CG=0,CB=0;
function landColor(t,k,gx,gy,hs){
  const low=TLOW[k], st=TSTR[k];
  let m=1;
  switch(t){
    case SAND: CR=232;CG=212;CB=160; m=0.94+0.07*st+0.03*Math.sin(gx*0.32+gy*0.12+low*14); break;
    case GRASS:{ const a=clamp(low*1.7-0.35,0,1);
      CR=140+(82-140)*a; CG=184+(150-184)*a; CB=88+(64-88)*a;
      m=(0.92+0.12*st)*(1-clamp((hs-0.52)*0.7,0,0.16)); break; }
    case FOREST: CR=58;CG=104;CB=48; m=0.88+0.16*st; break;
    case MOUNTAIN: CR=150;CG=138;CB=124; m=0.86+0.2*low+0.06*st; break;
    case SNOW: CR=242;CG=246;CB=252; m=0.97+0.04*st; break;
    case LAVA:{ const v=Math.abs(TLAVA[k]-0.5)*2, hot=1-ss(0.0,0.3,v);
      CR=120+(255-120)*hot; CG=36+(196-36)*hot; CB=20+(90-20)*hot; m=1; break; }
    case BURNT:{ const ash=ss(0.55,0.75,low);
      CR=64+(118-64)*ash; CG=54+(112-54)*ash; CB=48+(106-48)*ash; m=0.9+0.12*st;
      if (TGR[k]>0.996){CR=230;CG=90;CB=30;m=1;} break; }
    case ROCK: CR=124;CG=117;CB=110; m=0.88+0.14*st; break;
    case MEADOW:{ const a=clamp(low*1.6-0.3,0,1);
      CR=102+(64-102)*a; CG=172+(132-172)*a; CB=74+(58-74)*a; m=0.9+0.14*st;
      const fl=TGR[k]; if (fl>0.985){ const q=(fl-0.985)/0.015; if (q<0.4){CR=250;CG=236;CB=120;} else if (q<0.7){CR=252;CG=252;CB=246;} else {CR=236;CG=140;CB=190;} m=1; } break; }
    case SAVANNA:{ const a=clamp(low*1.5-0.25,0,1);
      CR=226+(198-226)*a; CG=196+(160-196)*a; CB=112+(82-112)*a; m=0.9+0.12*st+0.04*Math.sin(gx*0.25+gy*0.5+low*10);
      if (TGR[k]>0.993){ CR=150;CG=120;CB=70; m=1; } break; }
    case SWAMP:{ const pud=1-ss(0.36,0.46,low), moss=ss(0.5,0.72,st);
      CR=78+(60-78)*moss; CG=82+(96-82)*moss; CB=50+(48-50)*moss; m=0.84+0.12*st;
      if (pud>0){ CR+=(44-CR)*pud; CG+=(70-CG)*pud; CB+=(64-CB)*pud; m=m*(1-pud)+(0.9+0.2*TGR[k])*pud; }
      break; }
    case MANGROVE:{ const pud=1-ss(0.30,0.40,low), moss=ss(0.55,0.75,st);
      CR=86+(70-86)*moss; CG=74+(92-74)*moss; CB=48+(50-48)*moss; m=0.86+0.12*st;
      if (pud>0){ CR+=(58-CR)*pud; CG+=(96-CG)*pud; CB+=(98-CB)*pud; m=m*(1-pud)+(0.92+0.16*TGR[k])*pud; }
      break; }
  }
  CR*=m; CG*=m; CB*=m;
}

function shadePixel(gx,gy){
  const k=(gy%P)*P+(gx%P);
  const ux=(gx+0.5)/S-0.5, uy=(gy+0.5)/S-0.5;
  // deformação das coordenadas: bordas orgânicas em vez de quadradas
  const fx=ux+TWX[k]*1.15, fy=uy+TWY[k]*1.15;
  const x0=Math.floor(fx), y0=Math.floor(fy), tx=fx-x0, ty=fy-y0;
  const xa=x0<0?0:x0>=W?W-1:x0, xb=x0+1<0?0:x0+1>=W?W-1:x0+1;
  const ya=y0<0?0:y0>=H?H-1:y0, yb=y0+1<0?0:y0+1>=H?H-1:y0+1;
  const i00=ya*W+xa, i10=ya*W+xb, i01=yb*W+xa, i11=yb*W+xb;
  const w00=(1-tx)*(1-ty), w10=tx*(1-ty), w01=(1-tx)*ty, w11=tx*ty;
  const t00=type[i00], t10=type[i10], t01=type[i01], t11=type[i11];
  const hs=height[i00]*w00+height[i10]*w10+height[i01]*w01+height[i11]*w11;
  const waterW=(t00<=1?w00:0)+(t10<=1?w10:0)+(t01<=1?w01:0)+(t11<=1?w11:0);

  // luz interpolada (sem deformação, para ficar suave)
  const lx=Math.floor(ux), ly=Math.floor(uy), ltx=ux-lx, lty=uy-ly;
  const la=lx<0?0:lx>=W?W-1:lx, lb=lx+1>=W?W-1:lx+1<0?0:lx+1, lc=ly<0?0:ly>=H?H-1:ly, ld=ly+1>=H?H-1:ly+1<0?0:ly+1;
  const j00=lc*W+la, j10=lc*W+lb, j01=ld*W+la, j11=ld*W+lb;
  const q00=(1-ltx)*(1-lty), q10=ltx*(1-lty), q01=(1-ltx)*lty, q11=ltx*lty;
  const sh=shadeA[j00]*q00+shadeA[j10]*q10+shadeA[j01]*q01+shadeA[j11]*q11;
  const sd=shadowA[j00]*q00+shadowA[j10]*q10+shadowA[j01]*q01+shadowA[j11]*q11;

  // terreno: escolhe os dois tipos de terra mais fortes e mistura
  let b1=-1,s1=0,b2=-1,s2=0;
  const ts=[t00,t10,t01,t11], ws=[w00,w10,w01,w11];
  for (let a=0;a<4;a++){
    const t=ts[a]; if (t<=1 || t===b1 || t===b2) continue;
    let v=0; for(let b=0;b<4;b++) if(ts[b]===t) v+=ws[b];
    if (v>s1){ b2=b1; s2=s1; b1=t; s1=v; } else if (v>s2){ b2=t; s2=v; }
  }
  let LR=0,LG=0,LB=0;
  if (b1>=0){
    landColor(b1,k,gx,gy,hs); LR=CR; LG=CG; LB=CB;
    if (b2>=0){
      landColor(b2,k,gx,gy,hs);
      const f=0.5+0.5*ss(0,0.16,(s1-s2)/(s1+s2));
      LR=CR+(LR-CR)*f; LG=CG+(LG-CG)*f; LB=CB+(LB-CB)*f;
    }
    let mw=0;
    for (let a=0;a<4;a++){ const t=ts[a]; if(t===MOUNTAIN) mw+=ws[a]; else if(t===SNOW) mw+=ws[a]*0.55; else if(t===ROCK) mw+=ws[a]*0.4; }
    let L=(1+sh)*sd*(1+TREL[k]*mw*1.2)*(0.985+0.03*TGR[k]);
    if (b1===LAVA) L=1;
    if (waterW>0.25) L*=1-0.22*ss(0.25,0.5,waterW);          // terra molhada perto da água
    LR*=L; LG*=L; LB*=L;
  }
  let R=LR,G=LG,B=LB;
  if (waterW>0.4 || b1<0){
    const d=clamp((0.42-hs)/0.34,0,1), dd=Math.pow(d,0.8);
    let WR=72+(18-72)*dd, WG=170+(52-170)*dd, WB=192+(102-192)*dd;
    const coastT=1-ss(0.55,0.95,waterW);
    WR+=(112-WR)*coastT*0.45; WG+=(204-WG)*coastT*0.45; WB+=(202-WB)*coastT*0.45;
    const m=(0.94+0.07*TSTR[k]+0.08*(TLOW[k]-0.5))*(0.7+0.3*sd);
    WR*=m; WG*=m; WB*=m;
    const f=(1-ss(0.5,0.62,waterW))*(0.5+0.5*TSTR[k]);       // espuma na beira
    if (f>0){ WR+=(246-WR)*f*0.85; WG+=(250-WG)*f*0.85; WB+=(250-WB)*f*0.85; }
    const bl=b1<0?1:ss(0.46,0.54,waterW);
    R=LR+(WR-LR)*bl; G=LG+(WG-LG)*bl; B=LB+(WB-LB)*bl;
  }
  const o=(gy*PW+gx)*4; buf[o]=R; buf[o+1]=G; buf[o+2]=B; buf[o+3]=255;
}

// ================== SPRITES PINTADOS ==================
function mk(w,h,fx,fy,draw){
  const c=document.createElement('canvas'); c.width=w*3; c.height=h*3;
  const g=c.getContext('2d'); g.scale(3,3); draw(g);
  return {c,w,h,fx,fy};
}
function circ(g,x,y,r){ g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill(); }
function shadowBlob(g,x,y,rx,ry,a){
  const gr=g.createRadialGradient(x,y,0,x,y,rx); gr.addColorStop(0,`rgba(12,24,8,${a})`); gr.addColorStop(1,'rgba(12,24,8,0)');
  g.fillStyle=gr; g.save(); g.translate(x,y); g.scale(1,ry/rx); g.translate(-x,-y); circ(g,x,y,rx); g.restore();
}
function treeSprite(light,mid,dark){
  return mk(28,32,14,28,g=>{
    shadowBlob(g,18,28,11,4.5,0.45);
    g.fillStyle='#5a3a22'; g.fillRect(12.6,18,2.8,10); g.fillStyle='#7d5634'; g.fillRect(12.6,18,1,10);
    const blobs=[[14,13.5,7.5],[8.5,16.5,5.2],[19.5,16.5,5.2],[14,8,5.4],[9.5,10.5,4.4],[18.5,11,4.4]];
    g.fillStyle=dark; for(const b of blobs) circ(g,b[0]+0.9,b[1]+1.1,b[2]);
    const gr=g.createRadialGradient(9.5,6.5,1,14,13,13); gr.addColorStop(0,light); gr.addColorStop(0.5,mid); gr.addColorStop(1,dark);
    g.fillStyle=gr; for(const b of blobs) circ(g,b[0],b[1],b[2]*0.93);
    g.fillStyle='rgba(255,255,215,0.22)'; circ(g,10,8,2); circ(g,13.5,5.6,1.4); circ(g,7.5,12.5,1.4); circ(g,16,9,1.2);
    g.fillStyle='rgba(0,0,0,0.12)'; circ(g,17,18,2); circ(g,21,15.5,1.6);
  });
}
function pineSprite(light,mid,dark){
  return mk(22,34,11,31,g=>{
    shadowBlob(g,15,31,9,3.8,0.45);
    g.fillStyle='#4e3320'; g.fillRect(10,25,2.4,6);
    for (let k=0;k<4;k++){
      const top=2+k*5.6, base=12+k*5.6, hw=4+k*2.1;
      const gr=g.createLinearGradient(11-hw,0,11+hw,0); gr.addColorStop(0,light); gr.addColorStop(0.45,mid); gr.addColorStop(1,dark);
      g.fillStyle=gr; g.beginPath(); g.moveTo(11,top); g.quadraticCurveTo(11+hw*0.6,base-3,11+hw,base); g.lineTo(11-hw,base); g.quadraticCurveTo(11-hw*0.6,base-3,11,top); g.fill();
      g.fillStyle='rgba(0,0,0,0.18)'; g.fillRect(11-hw,base-0.8,hw*2,0.8);
    }
  });
}
function deadSprite(){
  return mk(20,26,10,24,g=>{
    shadowBlob(g,13,24,7,2.6,0.35);
    g.strokeStyle='#2e2622'; g.lineCap='round';
    g.lineWidth=2.2; g.beginPath(); g.moveTo(10,24); g.lineTo(10,9); g.stroke();
    g.lineWidth=1.2; g.beginPath(); g.moveTo(10,15); g.lineTo(5,10); g.moveTo(10,12); g.lineTo(15,7); g.moveTo(10,18); g.lineTo(14,15); g.moveTo(6.5,11.5); g.lineTo(5,7); g.stroke();
    g.strokeStyle='rgba(120,100,90,.6)'; g.lineWidth=0.6; g.beginPath(); g.moveTo(9.4,23); g.lineTo(9.4,10); g.stroke();
  });
}
function bushSprite(light,dark){
  return mk(16,11,8,9,g=>{
    shadowBlob(g,9.5,9,6.5,2.4,0.35);
    const gr=g.createRadialGradient(5,3,0.5,8,6,8); gr.addColorStop(0,light); gr.addColorStop(1,dark);
    g.fillStyle=gr; circ(g,5.5,6,3.4); circ(g,10.5,6,3.4); circ(g,8,4,3.6);
  });
}
function rockSprite(){
  return mk(16,11,8,9,g=>{
    shadowBlob(g,10,9,6.5,2.4,0.4);
    const gr=g.createLinearGradient(3,2,12,9); gr.addColorStop(0,'#c9c1b5'); gr.addColorStop(0.5,'#8d857b'); gr.addColorStop(1,'#544d47');
    g.fillStyle=gr; g.beginPath(); g.moveTo(2.5,8.5); g.lineTo(4,4); g.lineTo(8,2); g.lineTo(12,3.6); g.lineTo(13.5,8.5); g.closePath(); g.fill();
  });
}
function glowSprite(r,stops){
  const c=document.createElement('canvas'); c.width=c.height=r*2; const g=c.getContext('2d');
  const gr=g.createRadialGradient(r,r,0,r,r,r); for(const [p,col] of stops) gr.addColorStop(p,col);
  g.fillStyle=gr; g.fillRect(0,0,r*2,r*2); return c;
}
function flameSprite(){
  const c=document.createElement('canvas'); c.width=32; c.height=48; const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,48,0,0); gr.addColorStop(0,'rgba(255,245,170,1)'); gr.addColorStop(0.35,'rgba(255,170,50,.95)'); gr.addColorStop(0.75,'rgba(230,60,20,.75)'); gr.addColorStop(1,'rgba(180,30,10,0)');
  g.fillStyle=gr; g.beginPath(); g.moveTo(16,0); g.bezierCurveTo(22,16,30,26,26,38); g.quadraticCurveTo(22,48,16,48); g.quadraticCurveTo(10,48,6,38); g.bezierCurveTo(2,26,10,16,16,0); g.fill();
  return c;
}

function mangroveSprite(light,mid,dark){
  return mk(26,30,13,27,g=>{
    shadowBlob(g,16,27,10,3.6,0.4);
    g.strokeStyle='#4a3424'; g.lineCap='round'; g.lineWidth=1.1;
    for (const x1 of [4.5,8.5,13,17.5,21.5]){ g.beginPath(); g.moveTo(13+(x1-13)*0.12,17); g.quadraticCurveTo(13+(x1-13)*0.75,17.2,x1,27); g.stroke(); }
    g.strokeStyle='rgba(150,120,90,.5)'; g.lineWidth=0.4; for (const x1 of [8.5,17.5]){ g.beginPath(); g.moveTo(13+(x1-13)*0.12,17.4); g.quadraticCurveTo(13+(x1-13)*0.75,17.6,x1-0.3,26.5); g.stroke(); }
    g.strokeStyle='#4a3424'; g.lineWidth=1.9; g.beginPath(); g.moveTo(13,18); g.lineTo(13,9); g.stroke();
    const blobs=[[13,9.5,6.4],[7.2,11.5,4.6],[18.8,11.5,4.6],[10,6,4.2],[16.2,6.2,4.2]];
    g.fillStyle=dark; for(const b of blobs) circ(g,b[0]+0.8,b[1]+1,b[2]);
    const gr=g.createRadialGradient(9,5,1,13,10,12); gr.addColorStop(0,light); gr.addColorStop(0.5,mid); gr.addColorStop(1,dark);
    g.fillStyle=gr; for(const b of blobs) circ(g,b[0],b[1],b[2]*0.93);
    g.fillStyle='rgba(255,255,215,0.2)'; circ(g,9.5,5.5,1.7); circ(g,14,4,1.2); circ(g,6.5,10,1.2);
  });
}
function rootsSprite(){
  return mk(16,10,8,9,g=>{
    shadowBlob(g,9,8.6,6,2,0.3);
    g.strokeStyle='#4f3a28'; g.lineCap='round'; g.lineWidth=0.9;
    for (const [x0,x1,h] of [[6,2.5,5],[8,5.5,6.5],[8.5,11,6],[10,13.5,4.6]]){ g.beginPath(); g.moveTo(x0,9); g.quadraticCurveTo((x0+x1)/2,9-h,x1,9); g.stroke(); }
    g.lineWidth=0.6; for (const x of [4,7,9.5,12]){ g.beginPath(); g.moveTo(x,9); g.lineTo(x+0.3,6.6); g.stroke(); }
  });
}
function acaciaSprite(leaf,dark){ return mk4(24,20,12,19.4,g=>{
  g.strokeStyle='#5a3e26'; g.lineWidth=1.3; g.lineCap='round';
  g.beginPath(); g.moveTo(12,19.4); g.lineTo(12,12); g.moveTo(12,13.5); g.quadraticCurveTo(9,10,6.5,7.4); g.moveTo(12,12.6); g.quadraticCurveTo(15,9.6,17.6,7); g.stroke();
  g.lineWidth=0.7; g.beginPath(); g.moveTo(12,12); g.lineTo(12.4,6.4); g.stroke();
  g.fillStyle='rgba(0,0,0,.16)'; ell(g,12,8.2,11,2.4);
  g.fillStyle=dark; ell(g,12,6.6,11,2.8); g.fillStyle=leaf; ell(g,7.6,5.4,5.4,2.1); ell(g,15.6,5.2,6,2.2); ell(g,11.8,4.4,5.4,1.8);
  g.fillStyle='rgba(255,255,220,.25)'; ell(g,10,3.8,4,0.8); }); }
function reedsSprite(){ return mk4(10,13,5,12.6,g=>{
  for (const [x,h,lean] of [[2.4,9,-0.8],[4,11.6,0.2],[5.6,10,0.6],[7.2,8.6,1.1],[3.2,7,-0.2]]){
    g.strokeStyle='#5e7a3a'; g.lineWidth=0.5; g.beginPath(); g.moveTo(x,12.6); g.quadraticCurveTo(x+lean*0.4,12.6-h*0.5,x+lean,12.6-h); g.stroke();
    if (h>8.5){ g.fillStyle='#5a3a22'; ell(g,x+lean*0.9,12.6-h+1.6,0.55,1.5); } }
  g.strokeStyle='#7d9a4a'; g.lineWidth=0.4; g.beginPath(); g.moveTo(1,12.6); g.quadraticCurveTo(0.6,9,1.8,6.8); g.moveTo(8.8,12.6); g.quadraticCurveTo(9.4,10,8.4,8); g.stroke(); }); }
const SPR = {
  trees:[treeSprite('#b4dc74','#62a23e','#2a5620'), treeSprite('#c2df78','#71ab44','#335f22'),
         treeSprite('#9ccb62','#4f8b36','#223f18'), treeSprite('#d8cf68','#93a03c','#4c5620')],
  pines:[pineSprite('#79b474','#2f6c3d','#163a22'), pineSprite('#88bd80','#3c7a4a','#1c472b')],
  dead:deadSprite(), bush:[bushSprite('#9fd06a','#3f7a2e'), bushSprite('#c9d86e','#6b8a30')], rock:rockSprite(),
  mangrove:[mangroveSprite('#a6c86c','#4f8a3c','#22421c'), mangroveSprite('#94bb64','#447d38','#1d3b1a')], roots:rootsSprite(),
  acacia:[acaciaSprite('#9aa848','#5e6a2a'), acaciaSprite('#a8b25a','#6a6e2e')], reeds:reedsSprite(), dryBush:bushSprite('#d6c26a','#8a7a34'),
};
const FX = {
  smoke:glowSprite(16,[[0,'rgba(70,68,72,.9)'],[1,'rgba(70,68,72,0)']]),
  steam:glowSprite(16,[[0,'rgba(240,245,250,.95)'],[1,'rgba(240,245,250,0)']]),
  spark:glowSprite(8,[[0,'rgba(255,240,170,1)'],[0.4,'rgba(255,150,40,.8)'],[1,'rgba(255,80,0,0)']]),
  fireGlow:glowSprite(32,[[0,'rgba(255,170,60,.55)'],[1,'rgba(255,80,20,0)']]),
  lavaGlow:glowSprite(32,[[0,'rgba(255,120,30,.38)'],[1,'rgba(255,60,0,0)']]),
  cloud:glowSprite(32,[[0,'rgba(60,66,84,.85)'],[0.6,'rgba(60,66,84,.5)'],[1,'rgba(60,66,84,0)']]),
  foam:glowSprite(16,[[0,'rgba(255,255,255,.9)'],[1,'rgba(255,255,255,0)']]),
  dust:glowSprite(16,[[0,'rgba(120,96,72,.9)'],[1,'rgba(120,96,72,0)']]),
  flame:flameSprite(),
};

function drawSprite(sp,x,y,sc){ wctx.drawImage(sp.c, x-sp.fx*sc, y-sp.fy*sc, sp.w*sc, sp.h*sc); }

// decoração (árvores, arbustos, pedras) desenhada por cima da pintura
function drawDecor(cx0,cy0,cx1,cy1){
  const items=[];
  for (let y=Math.max(0,cy0-1); y<Math.min(H,cy1+3); y++) for (let x=Math.max(0,cx0-2); x<Math.min(W,cx1+2); x++){
    const i=y*W+x, t=type[i];
    if (t===FOREST){
      const n=hash(x,y,40)<0.65?2:1;
      for (let j=0;j<n;j++){
        const px=(x+0.12+0.76*hash(x,y,41+j))*S, py=(y+0.25+0.7*hash(x,y,43+j))*S;
        const pine=height[i]>0.64||hash(x,y,45)<0.22;
        const v=(hash(x,y,46+j)*4)|0, sc=(0.8+0.35*hash(x,y,48+j))*S/16;
        items.push([py, pine?SPR.pines[v&1]:SPR.trees[v], px, sc]);
      }
    } else if (t===GRASS && hash(x,y,50)<0.08){
      items.push([(y+0.6)*S, SPR.bush[hash(x,y,53)<0.7?0:1], (x+0.2+0.6*hash(x,y,54))*S, (0.8+0.4*hash(x,y,55))*S/16]);
    } else if (t===MEADOW){
      const r=hash(x,y,50);
      if (r<0.05) items.push([(y+0.5+0.4*hash(x,y,66))*S, SPR.trees[(hash(x,y,67)*3)|0], (x+0.2+0.6*hash(x,y,54))*S, (0.75+0.3*hash(x,y,55))*S/16]);
      else if (r<0.2) items.push([(y+0.6)*S, SPR.bush[0], (x+0.2+0.6*hash(x,y,54))*S, (0.7+0.4*hash(x,y,55))*S/16]);
    } else if (t===SAVANNA){
      const r=hash(x,y,50);
      if (r<0.07) items.push([(y+0.7)*S, SPR.acacia[hash(x,y,68)<0.5?0:1], (x+0.2+0.6*hash(x,y,54))*S, (0.85+0.35*hash(x,y,55))*S/16]);
      else if (r<0.15) items.push([(y+0.6)*S, SPR.dryBush, (x+0.2+0.6*hash(x,y,54))*S, (0.6+0.3*hash(x,y,55))*S/16]);
    } else if (t===SWAMP){
      const r=hash(x,y,60);
      if (r<0.4) items.push([(y+0.75)*S, SPR.reeds, (x+0.15+0.7*hash(x,y,62))*S, (0.8+0.4*hash(x,y,63))*S/16]);
      else if (r<0.47) items.push([(y+0.7)*S, SPR.dead, (x+0.3+0.4*hash(x,y,56))*S, (0.7+0.3*hash(x,y,57))*S/16]);
    } else if (t===BURNT && hash(x,y,51)<0.35){
      items.push([(y+0.7)*S, SPR.dead, (x+0.3+0.4*hash(x,y,56))*S, (0.8+0.3*hash(x,y,57))*S/16]);
    } else if (t===MANGROVE){
      const r=hash(x,y,60);
      if (r<0.5) items.push([(y+0.75)*S, SPR.mangrove[hash(x,y,61)<0.5?0:1], (x+0.15+0.7*hash(x,y,62))*S, (0.72+0.35*hash(x,y,63))*S/16]);
      else if (r<0.8) items.push([(y+0.6)*S, SPR.roots, (x+0.2+0.6*hash(x,y,64))*S, (0.8+0.3*hash(x,y,65))*S/16]);
    } else if ((t===MOUNTAIN||t===ROCK) && hash(x,y,52)<0.09){
      items.push([(y+0.6)*S, SPR.rock, (x+0.2+0.6*hash(x,y,58))*S, (0.7+0.5*hash(x,y,59))*S/16]);
    }
  }
  items.sort((a,b)=>a[0]-b[0]);
  for (const it of items) drawSprite(it[1], it[2], it[0], it[3]);
}

// ================== ATUALIZAÇÃO POR BLOCOS ==================
const TILE=8, TWN=Math.ceil(W/TILE), THN=Math.ceil(H/TILE);
const tileDirty=new Uint8Array(TWN*THN); let tileList=[];
let coastDirty=true, coastI=new Int32Array(0), coastX=new Int8Array(0), coastY=new Int8Array(0);
function buildCoast(){
  coastDirty=false; const I=[], LX=[], LY=[];
  for (let y=0;y<H;y++) for (let x=0;x<W;x++){ const i=y*W+x; if (type[i]>1) continue; let lx=0,ly=0,n=0;
    for (const [dx,dy] of DIRS){ const a=x+dx,b=y+dy; if(a>=0&&b>=0&&a<W&&b<H&&type[b*W+a]>1&&type[b*W+a]!==LAVA){lx+=dx;ly+=dy;n++;} }
    if (n){ I.push(i); LX.push(lx); LY.push(ly); } }
  coastI=Int32Array.from(I); coastX=Int8Array.from(LX); coastY=Int8Array.from(LY);
}
function markDirty(x,y){
  coastDirty=true;
  const tx0=Math.max(0,Math.floor((x-2)/TILE)), tx1=Math.min(TWN-1,Math.floor((x+5)/TILE));
  const ty0=Math.max(0,Math.floor((y-2)/TILE)), ty1=Math.min(THN-1,Math.floor((y+5)/TILE));
  for (let ty=ty0;ty<=ty1;ty++) for (let tx=tx0;tx<=tx1;tx++){ const k=ty*TWN+tx; if(!tileDirty[k]){tileDirty[k]=1; tileList.push(k);} }
}
function renderTile(k){
  tileDirty[k]=0;
  const tx=k%TWN, ty=(k/TWN)|0;
  const cx0=tx*TILE, cy0=ty*TILE, cx1=Math.min(W,cx0+TILE), cy1=Math.min(H,cy0+TILE);
  for (let y=Math.max(0,cy0-2); y<Math.min(H,cy1+2); y++) for (let x=Math.max(0,cx0-2); x<Math.min(W,cx1+2); x++) computeLight(x,y);
  const px0=cx0*S, py0=cy0*S, px1=cx1*S, py1=cy1*S;
  for (let gy=py0; gy<py1; gy++) for (let gx=px0; gx<px1; gx++) shadePixel(gx,gy);
  wctx.putImageData(img,0,0,px0,py0,px1-px0,py1-py0);
  wctx.save(); wctx.beginPath(); wctx.rect(px0,py0,px1-px0,py1-py0); wctx.clip();
  drawDecor(cx0,cy0,cx1,cy1);
  wctx.restore();
}
function processTiles(budget){
  const t0=performance.now();
  while (tileList.length && performance.now()-t0<budget) renderTile(tileList.shift());
}
function redrawAll(){ worldSmallT=0; coastDirty=true;
  tileList=[]; tileDirty.fill(0);
  for (let k=0;k<TWN*THN;k++) renderTile(k);
}
function setType(i,t){ if(type[i]===t) return; type[i]=t; markDirty(i%W,(i/W)|0); }

// ================== SIMULAÇÃO (autômato celular) ==================
let ticks=0, year=1, speed=1, acc=0;

function ignite(i){
  if (fire[i]) return false;
  const t=type[i];
  if (t===FOREST) fire[i]=35+rnd()*25|0;
  else if (t===GRASS||t===MEADOW) fire[i]=8+rnd()*8|0;
  else if (t===SAVANNA) fire[i]=7+rnd()*7|0;
  else return false;
  wet[i]=0; burning.push(i); return true;
}
// ================== ERAS CLIMÁTICAS ==================
const ERAS={
  normal:{n:'Era Normal', ico:'🌤️', col:'#9fe0a0', msg:'O clima voltou ao normal: a natureza e as vilas crescem em paz'},
  seca:{n:'Era Seca', ico:'☀️', col:'#ffb35a', msg:'Começou a Era Seca: o sol castiga, a terra resseca e incêndios surgem'},
  sombria:{n:'Era Sombria', ico:'🌑', col:'#9fb0ff', msg:'Começou a Era Sombria: os dias escurecem, o crime e as guerras aumentam'},
};
let era='normal', eraLeft=35, eraMix={seca:0,sombria:0};
function setEra(e,len){
  era=e; eraLeft=len!==undefined?len:(e==='normal'?28+rnd()*22:12+rnd()*9)|0;
  logEvent(ERAS[e].ico+' '+ERAS[e].msg, ERAS[e].col); updateEraBtn();
}
function eraYear(){
  if (!LAWS.eras){ if (era!=='normal') setEra('normal'); return; }
  if (--eraLeft>0) return;
  setEra(era==='normal' ? (rnd()<0.5?'seca':'sombria') : 'normal');
}
function eraTick(){
  // troca suave: leva cerca de 1 ano e meio para a cor e os efeitos mudarem
  const st=1/(TICKS_PER_YEAR*1.5);
  for (const k of ['seca','sombria']){ const tg=era===k?1:0; eraMix[k]+=clamp(tg-eraMix[k],-st,st); }
  const sec=eraMix.seca;
  if (sec>0.3 && burning.length<12 && rnd()<sec*0.0035*(W*H/23040)){
    const i=(rnd()*W*H)|0, t=type[i];
    if ((t===FOREST||isGrassy(t)) && !owner[i] && !nearWater(i,2) && wet[i]<0.2 && ignite(i)){
      if (time-(eraTick.lg||-99)>25){ eraTick.lg=time; logEvent('🔥 Um incêndio começou sozinho por causa da seca','#ffb35a'); }
    }
  }
}
function updateEraBtn(){ const b=document.getElementById('eraBtn'); if (!b) return; const E=ERAS[era]; b.textContent=E.ico+' '+E.n; b.title=E.msg+(LAWS.eras?' · faltam cerca de '+Math.max(1,eraLeft)+' anos · clique para trocar a era':' · eras desligadas nas Leis do Mundo'); b.style.color=E.col; }
function nearWater(i,r){ const x=i%W, y=(i/W)|0; for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++) if (T_(x+dx,y+dy)<=1) return true; return false; }
function countN(i,t){ const x=i%W, y=(i/W)|0; let c=0; for(const [dx,dy] of DIRS) if(T_(x+dx,y+dy)===t) c++; return c; }
function coolLava(i){ setType(i,ROCK); const x=i%W, y=(i/W)|0; for(let k=0;k<3;k++) spawn('steam',x*S+rnd()*S,y*S+rnd()*S); }

function tick(){
  ticks++;
  if (weapons.length) weaponsTick();
  if (ticks%TICKS_PER_YEAR===0){ year++; yearEl.textContent='Ano '+year; diplomacy(); revoltsYear(); surrenderYear(); cenYear(); empireYear(); dragonYear(); checkUnlocks(); eraYear(); biomeLife(); regrowOre(); rareMeteorYear(); ruinsYear(); updateEraBtn(); }
  eraTick();
  for (let k=burning.length-1;k>=0;k--){
    const i=burning[k];
    if (fire[i]===0){ burning[k]=burning[burning.length-1]; burning.pop(); continue; }
    const x=i%W, y=(i/W)|0;
    if (wet[i]>0.5){ fire[i]=0; for(let q=0;q<3;q++) spawn('steam',x*S+rnd()*S,y*S+rnd()*S); continue; }
    fire[i]--;
    if (rnd()<0.22) spawn('smoke',x*S+rnd()*S,y*S+S*0.2);
    if (rnd()<0.12) spawn('spark',x*S+rnd()*S,y*S+S*0.4);
    for (const [dx,dy] of DIRS){
      const a=x+dx, b=y+dy; if(a<0||b<0||a>=W||b>=H) continue;
      const j=b*W+a; if (fire[j]||wet[j]>0.3) continue;
      const tt=type[j];
      if (tt===FOREST && rnd()<0.07) ignite(j);
      else if ((tt===GRASS||tt===MEADOW) && rnd()<0.02) ignite(j);
      else if (tt===SAVANNA && rnd()<0.045) ignite(j);
    }
    if (fire[i]===0 && (type[i]===FOREST||isGrassy(type[i]))) setType(i,BURNT);
  }
  const N=(W*H/24)|0;
  for (let s=0;s<N;s++){
    const i=(rnd()*W*H)|0, t=type[i], w=wet[i];
    wet[i]=w*0.85;
    switch(t){
      case SAND: if ((w>0.35 && height[i]>=0.4 && rnd()<0.5) || (eraMix.seca<0.2 && height[i]>=0.47 && rnd()<0.02 && countN(i,GRASS)+countN(i,FOREST)>=2)) setType(i,GRASS); break;
      case GRASS:
        if (fire[i]) break;
        if (w>0.85 && rnd()<0.35 && nearWater(i,2)) setType(i,MANGROVE);
        else if (w>0.3 && rnd()<0.25) setType(i,FOREST);
        else if (eraMix.seca>0.5 && height[i]>=0.47 && w<0.1 && rnd()<0.004*eraMix.seca && !nearWater(i,3)) setType(i,SAND);
        else if (eraMix.seca<0.3 && rnd()<0.003 && countN(i,FOREST)>=2) setType(i,FOREST);
        break;
      case FOREST: if (!fire[i] && w>0.85 && rnd()<0.35 && nearWater(i,2)) setType(i,MANGROVE); break;
      case BURNT: if (w>0.85 && rnd()<0.35 && nearWater(i,2)) setType(i,MANGROVE); else if ((w>0.3 && rnd()<0.4) || rnd()<0.004) setType(i,countN(i,SAVANNA)>=2?SAVANNA:countN(i,MEADOW)>=2?MEADOW:GRASS); break;
      case MANGROVE:
        if (w>0.6 && rnd()<0.3){ const d=DIRS[(rnd()*4)|0], j=i+d[1]*W+d[0], x=i%W+d[0];
          if (x>=0&&x<W&&j>=0&&j<W*H){ const tj=type[j]; if ((tj===GRASS||tj===FOREST||tj===SAND||tj===BURNT) && !fire[j] && nearWater(j,2)) setType(j,MANGROVE); } }
        else if (w<0.05 && rnd()<0.01 && !nearWater(i,3)) setType(i,GRASS);
        break;
      case ROCK: if (w>0.5 && rnd()<0.05) setType(i,GRASS); break;
      case LAVA: lavaStep(i,w); break;
    }
  }
}
function lavaStep(i,w){
  if (w>0.3){ coolLava(i); return; }
  const x=i%W, y=(i/W)|0;
  for (const [dx,dy] of DIRS){
    const a=x+dx, b=y+dy; if(a<0||b<0||a>=W||b>=H) continue;
    const j=b*W+a, tt=type[j];
    if (tt<=1){
      coolLava(i);
      for(let q=0;q<4;q++) spawn('steam',a*S+rnd()*S,b*S+rnd()*S);
      if (tt===SHALLOW && rnd()<0.4){ height[j]=0.41; setType(j,SAND); }
      return;
    }
    if (tt===FOREST||isGrassy(tt)) ignite(j);
  }
  if (rnd()<0.12) spawn('spark',x*S+rnd()*S,y*S+rnd()*S);
  if (rnd()<0.006) coolLava(i);
}

// ================== PARTÍCULAS ==================
let parts=[];
const MAXP=3000;
function spawn(k,x,y,o){
  if (parts.length>=MAXP) return;
  const p={k,x,y,life:0,vx:0,vy:0,max:1,s:1,z:0,vz:0,ty:0};
  switch(k){
    case 'smoke': p.vx=((rnd()-.5)*5+3)*U; p.vy=(-7-rnd()*6)*U; p.max=1.8+rnd()*1.6; p.s=(3+rnd()*2)*U; break;
    case 'steam': p.vx=(rnd()-.5)*6*U; p.vy=(-10-rnd()*8)*U; p.max=1+rnd()*0.8; p.s=(2.5+rnd()*1.5)*U; break;
    case 'spark': p.vx=(rnd()-.5)*24*U; p.vy=(-14-rnd()*26)*U; p.max=0.4+rnd()*0.6; p.s=(1.4+rnd())*U; break;
    case 'rain':  p.ty=y; p.y=y-(40+rnd()*30)*U; p.vy=(240+rnd()*60)*U; p.vx=-18*U; p.max=2; break;
    case 'splash': p.max=0.3; break;
    case 'cloud': p.vx=5*U; p.max=1.2+rnd()*0.6; p.s=(10+rnd()*10)*U; break;
    case 'debris': { const a=rnd()*Math.PI*2, sp=(20+rnd()*70)*U; p.vx=Math.cos(a)*sp; p.vy=Math.sin(a)*sp; p.vz=(50+rnd()*90)*U; p.max=4; p.s=(rnd()<.5?1:1.8)*U; break; }
    case 'heart': p.max=1.2; break;
    case 'trail': p.vx=(rnd()-.5)*8*U; p.vy=(rnd()-.5)*8*U; p.max=0.5+rnd()*0.6; p.s=(3+rnd()*3)*U; break;
  }
  if (o) Object.assign(p,o);
  parts.push(p);
}
function updateParts(dt){
  for (let k=parts.length-1;k>=0;k--){
    const p=parts[k]; p.life+=dt;
    let dead=p.life>=p.max;
    switch(p.k){
      case 'smoke': p.x+=p.vx*dt; p.y+=p.vy*dt; p.s+=dt*3*U; break;
      case 'steam': p.x+=p.vx*dt; p.y+=p.vy*dt; p.s+=dt*4*U; break;
      case 'spark': p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=30*U*dt; break;
      case 'trail': p.x+=p.vx*dt; p.y+=p.vy*dt; p.s+=dt*4*U; break;
      case 'cloud': p.x+=p.vx*dt; break;
      case 'rain': p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.y>=p.ty){ dead=true; spawn('splash',p.x,p.ty); } break;
      case 'debris': p.x+=p.vx*dt; p.y+=p.vy*dt; p.z+=p.vz*dt; p.vz-=220*U*dt; if(p.z<0){dead=true; spawn('trail',p.x,p.y,{k:'dust',max:.7});} break;
      case 'dust': p.s+=dt*4*U; break;
      case 'heart': p.y-=10*U*dt; p.x+=Math.sin(p.life*6)*4*dt; break;
    }
    if (dead){ parts[k]=parts[parts.length-1]; parts.pop(); }
  }
}
const LOD_SKIP={dust:1,blood:1,heart:1,spark:1,splash:1};
function drawParts(){
  for (const p of parts){
    if (lodMid && LOD_SKIP[p.k]) continue;
    const a=1-p.life/p.max;
    switch(p.k){
      case 'smoke': ctx.globalAlpha=a*0.55; ctx.drawImage(FX.smoke,p.x-p.s,p.y-p.s,p.s*2,p.s*2); break;
      case 'steam': ctx.globalAlpha=a*0.6; ctx.drawImage(FX.steam,p.x-p.s,p.y-p.s,p.s*2,p.s*2); break;
      case 'trail': ctx.globalAlpha=a*0.5; ctx.drawImage(FX.smoke,p.x-p.s,p.y-p.s,p.s*2,p.s*2); break;
      case 'dust':  ctx.globalAlpha=a*0.5; ctx.drawImage(FX.dust,p.x-p.s,p.y-p.s,p.s*2,p.s*2); break;
      case 'blood': ctx.globalAlpha=a*0.8; ctx.drawImage(FX.blood,p.x-p.s,p.y-p.s,p.s*2,p.s*2); break;
      case 'heart': ctx.globalAlpha=a; ctx.fillStyle='#ff6f9a'; ctx.font=`${5*U}px sans-serif`; ctx.fillText('♥',p.x,p.y); break;
      case 'spark': ctx.globalAlpha=Math.min(1,a*1.5); ctx.drawImage(FX.spark,p.x-p.s,p.y-p.s,p.s*2,p.s*2); break;
      case 'rain': ctx.globalAlpha=0.55; ctx.fillStyle='#cfe2ff'; ctx.fillRect(p.x,p.y,0.7*U,6*U); break;
      case 'splash': ctx.globalAlpha=a*0.7; ctx.strokeStyle='#e2efff'; ctx.lineWidth=0.5*U; ctx.beginPath(); ctx.ellipse(p.x,p.ty,(1+3*(1-a))*U,(0.5+1.4*(1-a))*U,0,0,7); ctx.stroke(); break;
      case 'cloud': { const f=Math.min(1,p.life*4)*a; ctx.globalAlpha=f*0.5; ctx.drawImage(FX.cloud,p.x-p.s,p.y-26*U-p.s*0.6,p.s*2,p.s*1.2); break; }
      case 'debris': ctx.globalAlpha=0.3; ctx.fillStyle='#000'; ctx.fillRect(p.x,p.y,p.s,p.s*0.6); ctx.globalAlpha=1; ctx.fillStyle='#5a4636'; ctx.fillRect(p.x,p.y-p.z,p.s,p.s); break;
    }
  }
  ctx.globalAlpha=1;
}

// ================== METEOROS ==================
let meteors=[], flashes=[], shake=0;
// ================== RAIO, TERREMOTO E TEMPESTADE ==================
let strikes=[], skyFlash=0;
const WOODEN=new Set(['tent','house','farm','hall','port','barracks','fire']);

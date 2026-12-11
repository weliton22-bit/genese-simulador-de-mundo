// Gênese — loja.js: Loja Divina, vídeos premiados (4 minutos) e compras permanentes.
// Tudo o que já existia no jogo continua grátis. Aqui só entra o conteúdo especial novo.
//
// COMO LIGAR NO ANDROID (Capacitor):
//  1) Anúncios: FEITO (dez/2026) com @capacitor-community/admob; ver ligarAnuncios() no fim deste arquivo.
//  2) Compras: instale um plugin do Google Play Billing (ex.: cordova-plugin-purchase) e crie na
//     Play Console os produtos com os mesmos IDs de PRODUCTS (pacote_fauna, pacote_cataclismo, pacote_cenarios, genesis_supremo).
//  3) Registre o plugin com MM.setNativeAdapter({showRewarded, purchase, queryPurchases, verify}). Enquanto não houver plugin, o jogo roda em MODO DE TESTE:
//     o vídeo é uma espera de 3 segundos e a compra é simulada (nenhuma cobrança).
const MM = (()=>{
  const KEY='genese_loja', DEV_KEY='genese_dev', TRIAL_MS=240000;
  // Chave interna da assinatura. Ela deixa claro quando alguém editou o arquivo salvo à mão;
  // a garantia de verdade no Android vem dos recibos do Google Play (ver syncStore abaixo).
  const SEGREDO='Gn$3s3·Div1na·7f2c9a41·céu&abismo';
  // bloco de vídeo premiado do Gênese no AdMob (o ID do aplicativo fica no Android: strings.xml)
  const AD_REWARDED='ca-app-pub-4088582325433997/8125802258';
  const PACKS={
    fauna:['grizzly','deer','croc','boar','eagle','phoenix'],
    cen:['cen_ilhas','cen_pantano','cen_vulcao'],
    cata:['dragon2','meteorshower','chainbolt','megaquake','tornado','volcano','plague','tsunami','blizzard','ufo','blackhole'],
  };
  const PRODUCTS=[
    {id:'pacote_fauna', pack:'fauna', ico:'🦌', name:'Fauna Selvagem e Mítica', price:'R$ 4,90',
      desc:'Urso Pardo, Cervo, Crocodilo, Javali, Águia e Fênix para sempre.'},
    {id:'pacote_cataclismo', pack:'cata', ico:'☄️', name:'Cataclismo Supremo', price:'R$ 4,90',
      desc:'Dragão Ancestral, Tornado, Vulcão, Tsunami, Nevasca, Praga de Gafanhotos, Invasão de OVNIs, Buraco Negro, Chuva de Meteoros, Raios em Cadeia e Grande Terremoto para sempre.'},
    {id:'pacote_cenarios', pack:'cen', ico:'🗺️', name:'Cenários Lendários', price:'R$ 3,90',
      desc:'Ilhas dos Povos, Pântano Mítico e Vale Vulcânico: mundos prontos para começar, para sempre.'},
    {id:'genesis_supremo', pack:'all', ico:'👑', name:'Edição Gênesis Supremo', price:'R$ 9,90', best:true,
      desc:'Tudo liberado: animais de agora e os que vierem, todos os poderes, todos os cenários, mapa Gigante e nada de vídeos.'},
  ];
  Object.values(PACKS).forEach(Object.freeze); Object.freeze(PACKS); PRODUCTS.forEach(Object.freeze); Object.freeze(PRODUCTS);

  // ---------- estado privado: só existe aqui dentro, o console não alcança ----------
  const own=new Set();          // pacotes confirmados (assinatura válida ou recibo do Google)
  const trials=new Map();       // item -> instante (performance.now) em que o vídeo deixa de valer
  let ready=false;              // a conferência inicial do arquivo salvo já terminou?

  // identificador único desta instalação
  let devId=''; try{ devId=localStorage.getItem(DEV_KEY)||''; }catch(e){}
  if (!/^[0-9a-f-]{20,}$/.test(devId)){
    devId=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():Array.from({length:32},()=>((Math.random()*16)|0).toString(16)).join('');
    try{ localStorage.setItem(DEV_KEY,devId); }catch(e){}
  }

  // assinatura SHA-256 (Web Crypto); se o navegador não tiver, usa um resumo simples só para não travar
  async function sign(txt){
    const data=SEGREDO+'|'+devId+'|'+txt+'|'+SEGREDO;
    try{ if (window.crypto&&crypto.subtle){ const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data)); return Array.from(new Uint8Array(h),b=>b.toString(16).padStart(2,'0')).join(''); } }catch(e){}
    let a=0x811c9dc5, b=0x1b873593; for (let i=0;i<data.length;i++){ const c=data.charCodeAt(i); a=Math.imul(a^c,16777619); b=Math.imul(b^c,0x5bd1e995)^(b>>>13); }
    return 'f'+(a>>>0).toString(16)+(b>>>0).toString(16);
  }
  const trialLeft=id=>Math.max(0,(trials.get(id)||0)-performance.now());

  let saving=Promise.resolve();
  function save(){
    saving=saving.then(async()=>{
      const now=Date.now(), o=[], t=[];
      for (const p of own) o.push({p,s:await sign('own:'+p)});
      for (const [id] of trials){ const left=Math.round(trialLeft(id)); if (left>0) t.push({id,left,at:now,s:await sign('trial:'+id+':'+left+':'+now)}); }
      try{ localStorage.setItem(KEY,JSON.stringify({v:2,own:o,trials:t})); }catch(e){}
    });
    return saving;
  }
  // confere tudo o que estava salvo: o que não tiver assinatura válida é rebloqueado
  async function load(){
    let d=null; try{ d=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){}
    let bad=0;
    if (d && d.v===2){
      for (const r of (Array.isArray(d.own)?d.own:[])){ if (r && typeof r.p==='string' && (Object.prototype.hasOwnProperty.call(PACKS,r.p) || r.p==='all')){ if (r.s===await sign('own:'+r.p)) own.add(r.p); else bad++; } else bad++; }
      const now=Date.now();
      for (const r of (Array.isArray(d.trials)?d.trials:[])){
        if (!r || typeof r.left!=='number' || typeof r.at!=='number' || r.s!==await sign('trial:'+r.id+':'+r.left+':'+r.at)){ bad++; continue; }
        // tempo com o jogo fechado também conta; se o relógio do aparelho foi atrasado, não devolve tempo nenhum
        const passed=Math.max(0,now-r.at), left=Math.min(TRIAL_MS,r.left)-passed;
        if (left>0) trials.set(r.id,performance.now()+left);
      }
    } else if (d) bad++; // formato antigo (sem assinatura): não é aceito
    ready=true;
    if (bad) await save();
    api.onChange();
  }

  const owns=p=>own.has(p);
  const packOf=id=>{ for (const p in PACKS) if (PACKS[p].includes(id)) return p; return id==='mapa_gigante'?'all':null; };
  const native=()=>!!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const addPack=P=>{ if (P && !own.has(P.pack)){ own.add(P.pack); return true; } return false; };

  // ---------- ponte com o Android ----------
  // O plugin nativo é registrado uma vez com MM.setNativeAdapter({...}) e fica guardado aqui dentro.
  //  showRewarded(adUnit) -> Promise<boolean>   (true só quando o Google confirma a recompensa)
  //  purchase(productId)  -> Promise<{productId,purchaseToken}|null>
  //  queryPurchases()     -> Promise<[{productId,purchaseToken,purchaseState}]>   (histórico oficial da conta Google)
  //  verify(compra)       -> Promise<boolean>   (opcional: confere o purchaseToken no seu servidor / Google Play Developer API)
  let nativo=null;
  const teste={
    showRewarded:()=>adOverlay(),
    purchase:async id=>(await confirmBox('🧪 Compra de teste','Isto é uma simulação: nenhum dinheiro é cobrado. Liberar "'+PRODUCTS.find(p=>p.id===id).name+'"?','Simular compra'))?{productId:id,purchaseToken:'teste'}:null,
    queryPurchases:async()=>[...own].map(p=>({productId:(PRODUCTS.find(P=>P.pack===p)||{}).id,purchaseToken:'teste',purchaseState:'PURCHASED'})),
  };
  const ad=()=>nativo||teste;
  async function validReceipt(r){
    if (!r || !r.productId || !r.purchaseToken) return false;
    if (r.purchaseState!==undefined && r.purchaseState!=='PURCHASED' && r.purchaseState!==1 && r.purchaseState!=='purchased') return false;
    if (nativo && nativo.verify){ try{ return !!(await nativo.verify(r)); }catch(e){ return false; } }
    return true;
  }
  // a cada abertura no Android: o histórico do Google manda. Sem internet, vale o que estava salvo e assinado.
  async function syncStore(){
    let list; try{ list=await ad().queryPurchases(); }catch(e){ return false; }
    if (!Array.isArray(list)) return false;
    const conf=new Set();
    for (const r of list) if (await validReceipt(r)){ const P=PRODUCTS.find(p=>p.id===r.productId); if (P) conf.add(P.pack); }
    if (nativo){ own.clear(); for (const p of conf) own.add(p); } // reembolsos e compras canceladas perdem o acesso
    else for (const p of conf) own.add(p);
    await save(); api.onChange(); return true;
  }

  const api={
    TRIAL_MS, PACKS, PRODUCTS,
    get modoTeste(){ return !nativo; },
    get pronto(){ return ready; },
    // o item pode ser usado agora? (comprado ou com vídeo valendo)
    has(id){
      const p=packOf(id); if (!p) return true;
      if (owns('all') || (p!=='all' && owns(p))) return true;
      return trialLeft(id)>0;
    },
    owned(id){ const p=packOf(id); return !p || owns('all') || (p!=='all' && owns(p)); },
    isPremium(id){ return !!packOf(id); },
    left(id){ return trialLeft(id); },
    activeTrials(){ const out=[]; for (const [k] of trials){ const l=trialLeft(k); if (l>0 && !api.owned(k)) out.push({id:k,left:l}); } return out; },
    ownsProduct(pid){ const P=PRODUCTS.find(p=>p.id===pid); return !!P && (owns('all') || owns(P.pack)); },
    async showRewardedAd(itemId){
      if (!packOf(itemId)) return false;
      let ok=false; try{ ok=await ad().showRewarded(AD_REWARDED); }catch(e){ ok=false; }
      if (ok!==true) return false;
      trials.set(itemId,performance.now()+TRIAL_MS); await save(); api.onChange(); return true;
    },
    async purchaseProduct(productId){
      const P=PRODUCTS.find(p=>p.id===productId); if (!P) return false;
      let r=null; try{ r=await ad().purchase(productId); }catch(e){ r=null; }
      if (!r || r.productId!==productId || !(await validReceipt(r))) return false;
      addPack(P); await save(); api.onChange(); return true;
    },
    restorePurchases(){ return syncStore(); },
    // registra o plugin do Android (só aceita uma vez e só dentro do app nativo)
    setNativeAdapter(a){
      if (nativo || !native() || !a || typeof a.purchase!=='function' || typeof a.queryPurchases!=='function' || typeof a.showRewarded!=='function') return false;
      nativo=Object.freeze({...a}); syncStore(); return true;
    },
    onChange(){}, onUnlocked(){}, onFail(){}, // a interface troca estas três para redesenhar a tela
    _reset(){ own.clear(); trials.clear(); save(); api.onChange(); }, // só tira coisas (usado nos testes)
  };

  // ---------- janelas (servem no menu e dentro da partida) ----------
  function layer(){ let L=document.getElementById('shopLayer'); if (!L){ L=document.createElement('div'); L.id='shopLayer'; document.body.appendChild(L); } return L; }
  function close(){ const L=document.getElementById('shopLayer'); if (L){ L.className=''; L.innerHTML=''; } }
  // aparência de cada pacote: cor, frase curta e os ícones do que vem dentro
  const LOOK={
    fauna:{cor:'#6fd39a', curto:'6 animais novos, para sempre', itens:['🐻','🦌','🐊','🐗','🦅','🔥']},
    cata:{cor:'#ff8a5b', curto:'11 poderes e desastres, para sempre', itens:['🐉','🌪️','🌋','🌊','❄️','🦗','🛸','🕳️','🌠','🌩️','💥']},
    cen:{cor:'#7fb6ff', curto:'3 mundos prontos, para sempre', itens:['🏝️','🐊','🌋']},
    all:{cor:'#f2c45a', curto:'Tudo de agora e o que vier, sem vídeos', itens:['🦌','☄️','🗺️','♾️']},
  };
  function open(html,kind){ const L=layer(); L.innerHTML='<div class="mcard shopCard '+(kind||'')+'"><i class="shopGrip"></i>'+html+'</div>'; L.className='show'; L.onclick=e=>{ if (e.target===L && !L.dataset.busy) close(); }; return L; }
  function confirmBox(title,msg,yes){
    return new Promise(res=>{ const L=open('<h2>'+title+'</h2><p>'+msg+'</p><div class="shopCol"><button class="shopMain" data-a="y">'+yes+'</button><button class="shopGhost" data-a="n">Cancelar</button></div>');
      L.querySelector('[data-a=y]').onclick=()=>{ close(); res(true); }; L.querySelector('[data-a=n]').onclick=()=>{ close(); res(false); }; });
  }
  function adOverlay(){
    return new Promise(res=>{
      const L=open('<div class="adRing"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28"/><circle class="adArc" cx="32" cy="32" r="28"/></svg><b class="adCount">3</b></div><h2>Vídeo premiado</h2><p class="adTxt">Modo de teste: aqui passaria um vídeo curto.</p>','sheetSmall');
      L.dataset.busy='1'; const arc=L.querySelector('.adArc'), cnt=L.querySelector('.adCount'), t0=performance.now(), C=2*Math.PI*28;
      arc.style.strokeDasharray=C;
      const tick=()=>{ const p=Math.min(1,(performance.now()-t0)/3000); arc.style.strokeDashoffset=C*(1-p); cnt.textContent=p<1?Math.ceil(3-p*3):'✓';
        if (p<1) requestAnimationFrame(tick); else setTimeout(()=>{ delete L.dataset.busy; close(); res(true); },350); };
      tick();
    });
  }
  api.closeShop=close;
  // aviso ao tocar num item com cadeado
  api.offer=(id,name,ico)=>{
    const P=PRODUCTS.find(p=>p.pack===packOf(id)), lk=LOOK[P?P.pack:'all'];
    const L=open('<button class="shopX" data-a="no" aria-label="Fechar">✕</button>'+
      '<div class="shopMedal big" style="--c:'+lk.cor+'">'+(ico||'🔒')+'</div><h2>'+name+'</h2>'+
      (/^cen_/.test(id)?'<p>Assista a um vídeo curto e comece um mundo '+name+'. O mundo criado fica salvo com você.</p>':'<p>Assista a um vídeo curto e use '+name+' por 4 minutos. O que você criar continua no mundo depois.</p>')+
      '<div class="shopCol"><button class="shopMain" data-a="ad">'+(/^cen_/.test(id)?'▶ Ver vídeo e jogar':'▶ Ver vídeo e liberar por 4 min')+'</button>'+
      (P?'<button class="shopGhost" data-a="shop">Ter para sempre por '+P.price+'</button>':'')+'</div>','sheetSmall');
    L.querySelector('[data-a=ad]').onclick=async()=>{ close(); if (await api.showRewardedAd(id)){ api.onUnlocked(id,name,true); } else api.onFail('Não foi possível carregar o vídeo agora. Tente de novo.'); };
    const s=L.querySelector('[data-a=shop]'); if (s) s.onclick=()=>api.openShop();
    L.querySelector('[data-a=no]').onclick=close;
  };
  api.openShop=()=>{
    const card=P=>{ const have=api.ownsProduct(P.id), lk=LOOK[P.pack];
      return '<div class="shopItem'+(P.best?' best':'')+(have?' have':'')+'" style="--c:'+lk.cor+'">'+
        '<div class="shopMedal" style="--c:'+lk.cor+'">'+P.ico+'</div>'+
        '<div class="shopInfo"><b>'+P.name+'</b><span>'+lk.curto+'</span></div>'+
        (have?'<button class="shopBuy" disabled>✔ Seu</button>':'<button class="shopBuy" data-p="'+P.id+'">'+P.price+'</button>')+
        '<div class="shopChips">'+lk.itens.map(e=>'<i>'+e+'</i>').join('')+'</div>'+(P.best?'<em class="shopTag">Melhor escolha</em>':'')+'</div>'; };
    const L=open('<button class="shopX" data-a="close" aria-label="Fechar">✕</button><h2>Loja Divina</h2>'+
      '<p class="shopSub">Todo o Gênese continua grátis. Os pacotes liberam o conteúdo especial para sempre.</p>'+
      '<div class="shopGrid">'+PRODUCTS.map(card).join('')+'</div>'+
      '<div class="shopFoot"><button class="shopLink" data-a="restore">Restaurar compras</button>'+
      (api.modoTeste?'<span>Modo de teste: nada é cobrado</span>':'')+'</div>','sheetShop');
    for (const b of L.querySelectorAll('[data-p]')) b.onclick=async()=>{ const pid=b.dataset.p; if (await api.purchaseProduct(pid)){ api.onUnlocked(pid,PRODUCTS.find(p=>p.id===pid).name,false); api.openShop(); } else api.openShop(); };
    L.querySelector('[data-a=restore]').onclick=async()=>{ const ok=await api.restorePurchases(); api.onFail(ok?'Compras conferidas ✔':'Não foi possível conferir as compras agora.'); api.openShop(); };
    L.querySelector('[data-a=close]').onclick=close;
  };
  api.onFail=m=>{ try{ flashHint(m); }catch(e){} };
  // trava as funções que decidem o desbloqueio: ninguém consegue trocá-las pelo console
  for (const k of ['has','owned','isPremium','left','activeTrials','ownsProduct','showRewardedAd','purchaseProduct','restorePurchases','setNativeAdapter','offer','openShop','closeShop','_reset','TRIAL_MS','PACKS','PRODUCTS'])
    Object.defineProperty(api,k,{value:api[k],writable:false,configurable:false,enumerable:true});
  Object.preventExtensions(api);
  // guarda o tempo que falta dos vídeos mesmo se o app for fechado de repente
  setInterval(()=>{ if (ready && trials.size) save(); },5000);
  addEventListener('pagehide',()=>{ if (ready) save(); });
  document.addEventListener('visibilitychange',()=>{ if (ready && document.hidden) save(); });
  load();
  return api;
})();
// ---------- AdMob de verdade: só dentro do app Android ----------
// No APK de teste (depuração) o Google manda sempre anúncio de TESTE: clicar nele não gera problema na conta.
// Na versão enviada à Play Store os anúncios são reais.
(function ligarAnuncios(){
  const C=window.Capacitor; if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const A=C.Plugins && C.Plugins.AdMob; if (!A) return;
  let teste=true;
  const pronto=(async()=>{
    try{ const r=await C.Plugins.Versao.info(); teste=r.teste!==false; }catch(e){ teste=true; }
    try{ await A.initialize({initializeForTesting:teste}); }catch(e){}
    // pedido de consentimento do Google (aparece só onde a lei exige, por exemplo na Europa)
    try{ const ci=await A.requestConsentInfo(); if (ci && ci.isConsentFormAvailable && ci.status==='REQUIRED') await A.showConsentForm(); }catch(e){}
  })();
  MM.setNativeAdapter({
    async showRewarded(adUnit){
      await pronto;
      try{ await A.prepareRewardVideoAd({adId:adUnit, isTesting:teste}); }catch(e){ return false; }
      return await new Promise(res=>{
        let ganhou=false, fim=false; const hs=[];
        const acabar=v=>{ if (fim) return; fim=true; for (const h of hs) try{ h.remove(); }catch(e){} res(v); };
        Promise.all([
          A.addListener('onRewardedVideoAdReward',()=>{ ganhou=true; }),
          A.addListener('onRewardedVideoAdDismissed',()=>acabar(ganhou)),
          A.addListener('onRewardedVideoAdFailedToShow',()=>acabar(false)),
        ]).then(l=>{ hs.push(...l); if (fim) for (const h of l) try{ h.remove(); }catch(e){}
          A.showRewardVideoAd().catch(()=>acabar(ganhou)); });
      });
    },
    // as compras pelo Google Play entram na próxima etapa (os produtos precisam existir na Play Console)
    async purchase(){ try{ flashHint('🛒 As compras chegam numa próxima versão. Por enquanto, use os vídeos.'); }catch(e){} return null; },
    async queryPurchases(){ return []; },
  });
})();

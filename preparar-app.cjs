// Copia para a pasta www/ só o que vai dentro do app Android (o Capacitor lê dessa pasta).
// Rode com: npm run android
const fs=require('fs'), path=require('path');
const OUT=path.join(__dirname,'www');
const ARQUIVOS=['index.html','manifest.webmanifest','privacidade.html','icon-192.png','icon-512.png','icon-maskable-512.png'];
fs.rmSync(OUT,{recursive:true,force:true}); fs.mkdirSync(OUT);
for (const f of ARQUIVOS) fs.copyFileSync(path.join(__dirname,f),path.join(OUT,f));
console.log('www/ pronta com '+ARQUIVOS.length+' arquivos');

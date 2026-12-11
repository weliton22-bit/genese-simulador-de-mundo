// Gênese — junta as partes da pasta fonte/ num único index.html.
// Como usar:  node montar.cjs
// Edite sempre os arquivos em fonte/ (nunca o index.html direto) e rode este comando depois.
const fs=require('fs'), path=require('path');
const F=p=>path.join(__dirname,'fonte',p);
// a ordem importa: é a mesma ordem em que o código estava no arquivo original
const PARTES=['abertura','loja','mundo','sons','recursos','criaturas','civilizacao','lendarios','desastres','cenarios','interface','render'];
let html=fs.readFileSync(F('pagina.html'),'utf8');
const css=fs.readFileSync(F('estilo.css'),'utf8').replace(/\n$/,'');
const js=PARTES.map(p=>fs.readFileSync(F('js/'+p+'.js'),'utf8').replace(/\n$/,'')).join('\n');
const trocar=(marca,texto)=>{ const re=new RegExp('<!-- @'+marca+':[^>]*-->'); if(!re.test(html)) throw new Error('marca @'+marca+' não encontrada em pagina.html'); html=html.replace(re,()=>texto); };
trocar('estilo','<style>\n'+css+'\n</style>');
trocar('codigo','<script>\n'+js+'\n</script>');
fs.writeFileSync(path.join(__dirname,'index.html'),html);
console.log('index.html montado: '+PARTES.length+' partes, '+html.split('\n').length+' linhas, '+Math.round(html.length/1024)+' KB');

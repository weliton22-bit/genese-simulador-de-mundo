# Gênese — Simulador de Mundo

Um simulador de mundo em que você é o criador: pinte terras e mares, solte animais e pessoas, e veja vilas virarem reinos, guerras começarem, magos surgirem e dragões aparecerem.

**Jogar:** https://weliton22-bit.github.io/genese-simulador-de-mundo/

Tudo fica em um único arquivo (`index.html`), sem precisar instalar nada.

## Como o código está organizado

O jogo que roda é o `index.html` (um arquivo só, funciona até sem servidor). Ele é **montado** a partir das partes em `fonte/`:

| Arquivo | O que tem |
|---|---|
| `fonte/pagina.html` | a estrutura da página (botões, painéis, menus) |
| `fonte/estilo.css` | cores, tamanhos e o visual da interface |
| `fonte/js/abertura.js` | tela de abertura: planeta se formando, frases e barra de progresso |
| `fonte/js/desastres.js` | desastres especiais: Tornado, Vulcão, Praga de Gafanhotos, Tsunami, Nevasca Glacial, Invasão de OVNIs e Buraco Negro |
| `fonte/js/loja.js` | Loja Divina, vídeos premiados de 4 minutos e ponte para AdMob e Google Play Billing (modo de teste no navegador) |
| `fonte/js/mundo.js` | geração do mapa, terreno, clima, partículas |
| `fonte/js/sons.js` | efeitos sonoros e música de fundo, gerados pelo código |
| `fonte/js/recursos.js` | minérios, ruínas, armas lendárias, desafios |
| `fonte/js/criaturas.js` | desenhos e comportamento dos animais e pessoas |
| `fonte/js/civilizacao.js` | vilas, reinos, comércio, barcos, bandidos |
| `fonte/js/lendarios.js` | dragões, líderes, heróis |
| `fonte/js/interface.js` | ferramentas, toque, menus, salvar/carregar |
| `fonte/js/render.js` | desenho na tela e laço principal |

Para mudar algo: edite os arquivos em `fonte/` e rode `node montar.cjs`. Nunca edite o `index.html` direto (ele é sobrescrito).

Teste automático: com um servidor local ligado na pasta, abra `testes/fumaca.html`.

Política de privacidade: `privacidade.html`.

## App Android (Capacitor)
- `npm run android`: monta o jogo, copia para `www/` e atualiza o projeto `android/`.
- `npm run abrir`: abre o projeto no Android Studio, para gerar o APK/AAB.
- Precisa de Java 17 ou mais novo (o Android Studio já traz um) e do Android SDK.
- ID do app na Play Store: `io.github.weliton22bit.genese` (não muda depois de publicado).

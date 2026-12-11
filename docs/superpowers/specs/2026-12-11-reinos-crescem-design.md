# Reinos que crescem, se desenvolvem e se rendem — design

Data: 2026-12-11 · Jogo: Gênese (simulador-de-mundo) · Parte 1 de 3 do pedido
(as outras duas, depois desta: abas com ícones; pacotes novos da loja).

## Por que

O usuário rodou mundos até o ano 200 e viu sempre o mesmo ciclo: um reino chega a
um tamanho médio, morre, surge outro, morre. Nenhum vira grande, e as eras
avançadas (Industrial, Moderna, Futurista) quase não aparecem. Ele quer:

- que **vários reinos** possam crescer e, quando grandes, se desenvolver (subir de era);
- que **um reino se desenvolva mais**: o que ele escolhe proteger e onde coloca mais pessoas;
- que um reino forte consiga **tomar os outros** e virar um reino grande.

## O que o teste mostrou (mundo "continente", semente 77, 200 anos)

- Fome constante: do ano ~50 em diante, 5 a 15 avisos por ano de "passou fome e virou
  bandido". A maioria é de gente **sem vila** (nômades que não acham vila com vaga).
- Limite de 14 vilas no mundo para fundar vila nova (`canFound`), menor que o
  `MAX_VILLAGES` do mapa. Nenhum reino passou de 7 vilas.
- Revoltas: o reino maior perdeu 3 vilas para revoltas; os reinos novos morreram em poucos anos.
- Guerras viram paz depois de ~4 anos (`diplomacy`) e quase nunca tomam vilas.
- Um reino chegou à Era Futurista no ano 184, mas com só 4 vilas.

## Objetivos

1. Qualquer reino pode crescer para 8 ou mais vilas e chegar à Era Industrial ou além.
2. O reino protegido cresce e se desenvolve mais rápido que os outros, mas não vence sozinho
   nem de imediato.
3. Reinos fortes absorvem vilas de reinos fracos por **rendição** (a vila muda de dono inteira,
   sem ser destruída), além da conquista por guerra que já existe.
4. A fome deixa de ser constante.

## Fora do escopo

- Itens da loja, abas com ícones, sons (nenhum som novo e nenhum som mexido).
- Interface nova. Só avisos no registro de eventos (e no livro de história quando fizer sentido).

## O que seria um fracasso mesmo funcionando

- Um reino domina o mapa inteiro antes do ano ~80: o mundo fica sem graça cedo.
- O reino protegido vence sem o jogador fazer nada.
- O jogo fica pesado no celular por excesso de vilas ou de pessoas.
- Saves antigos deixam de abrir.

## Caminhos considerados

1. **Arrumar o mundo todo + vantagem ao protegido.** Reinos crescem, mas tomar o mapa
   só por guerra, que destrói vilas.
2. **Só fortalecer o protegido.** Rápido, mas o resto do mundo continua morrendo cedo e
   o jogo fica sem rivais.
3. **Caminho 1 + rendição.** (Escolhido pelo usuário.) Reinos crescem, e os fortes absorvem
   vilas inteiras dos fracos; o protegido recebe rendições com mais facilidade.

## Como fica (decidido)

Os números abaixo são o ponto de partida; o construtor ajusta com as simulações (ver Teste).

### 1. Comida
- Plantações rendem mais (`planVillage`: produção por fazenda de 0,08 para ~0,12) e a vila
  começa a plantar mais cedo (passa a construir fazenda quando a comida está abaixo de
  ~8× a população, em vez de 5×).
- Virar bandido por fome fica bem mais raro: precisa de fome acima de 90 e vila sem comida,
  e a chance por vez cai de 5% para ~1,5%. Outras causas de bandido (Era Sombria, ganancioso)
  não mudam.
- Gente sem vila entra com mais facilidade numa vila da mesma raça (aceita até `cap+6`
  em vez de `cap+3`), dando preferência às vilas do reino de onde saiu.

### 2. Espaço para crescer
- O limite de vilas para fundar (`canFound`, hoje 14 fixo) passa a ser o `MAX_VILLAGES` do
  mapa, o mesmo já usado para colonos.

### 3. Revoltas
- Só começam com 8 ou mais vilas (hoje 6), com chance menor (~metade).
- Vila com comida sobrando não se revolta; revolta prefere vila distante e com fome.
- Reino protegido: chance de revolta ×0,3 (hoje ×0,6).

### 4. Guerras
- Se um lado tem 2× ou mais a população do outro, o forte não aceita a paz automática
  dos 4 anos; a paz só vem com chance baixa (o fraco "pede"), ou quando o fraco se rende
  ou acaba.

### 5. Rendição (novo)
- Uma vez por ano, para cada par de reinos vizinhos (vilas a menos de ~40 células)
  em que A tem pelo menos 2,5× a população de B:
  - cada vila de B que não é capital, com população ≤ ~12 e a menos de ~25 células de uma
    vila de A, tem ~8% de chance de se render a A;
  - a capital de B só se rende se for a última vila de B e A tiver 4× ou mais a população;
  - orcs e humanos não se rendem uns aos outros (raças diferentes continuam só em guerra).
- A vila muda de reino **inteira**: mantém nível, casas e moradores (não usa a perda de nível
  da conquista). Soldados da vila voltam a ser moradores. O território é recalculado e, se B
  ficar sem vilas, o reino acaba como hoje (`checkKingdom`).
- Aviso: "🏳️ A vila X se rendeu ao Reino Y!" (entra no livro de história).
  Se o reino que perdeu é o protegido, aparece também o aviso grande na tela.
- Reino protegido como A: chance ×2,5. Protegido como B: chance ×0,4.

### 6. Desenvolvimento
- O conhecimento continua vindo da população e dos prédios. Reinos com mais vilas ganham um
  bônus pequeno por vila acima de 3, para que reino grande suba de era mais rápido.
- O protegido mantém o ×1,5 de conhecimento que já tem.

### 7. Vantagem do protegido (resumo)
Comida ×1,3 · revolta ×0,3 · rendição recebida ×2,5 · rendição dada ×0,4 · conhecimento ×1,5
(já existia) · soldados mais fortes (já existia). "Botar mais pessoas lá" já ajuda por si,
porque população é o que dá comida, soldados e conhecimento.

## Restrições

- Editar só em `fonte/` e montar com `node montar.cjs` (nunca `index.html` direto).
- Saves antigos precisam abrir: campos novos devem ser opcionais.
- Desempenho no celular: mais vilas significa mais pessoas; conferir o tempo por quadro com
  ~20 vilas.
- O teste de fumaça (`testes/fumaca.html`) precisa continuar passando.

## Teste (como saber que deu certo)

Simular 200 anos, sem render, em 3 mundos (continente, arquipélago, gêmeas), com 2 reinos
humanos e 1 de orcs, e repetir com um deles como protegido:

- pelo menos um reino com 8+ vilas em algum momento;
- pelo menos dois reinos chegam à Era Industrial;
- avisos de "passou fome e virou bandido" caem pelo menos 70% comparado com hoje;
- com protegido: ele termina entre os maiores em pelo menos 2 dos 3 mundos;
- nenhum reino domina o mapa inteiro antes do ano 80;
- teste de fumaça passa; sem erros no console.

## Deixado para o construtor

- Os números exatos (os de cima são ponto de partida), ajustados pelas simulações.
- Onde no código entra a rotina anual de rendição (junto de `revoltsYear` / `empireYear`).

# Reinos que crescem — Plano de execução

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reinos crescem, se desenvolvem e absorvem vizinhos fracos por rendição; o reino protegido cresce mais.

**Architecture:** Mudanças de equilíbrio em `fonte/js/civilizacao.js` e `fonte/js/criaturas.js`, mais uma rotina anual nova `surrenderYear()` chamada em `fonte/js/mundo.js` junto de `revoltsYear()`. Uma página de teste nova roda 200 anos sem desenho e confere as metas.

**Tech Stack:** JavaScript puro num `<script>` único montado por `node montar.cjs`; testes em páginas HTML abertas pelo servidor local "genese" (porta 5180).

**Spec:** `docs/superpowers/specs/2026-12-11-reinos-crescem-design.md`

## Global Constraints

- Editar só em `fonte/` e rodar `node montar.cjs` depois de cada mudança (nunca editar `index.html`).
- Saves antigos precisam abrir: campos novos opcionais.
- `testes/fumaca.html` continua passando ("Todos os 8 testes passaram").
- Nenhum som novo nem mudança em `fonte/js/sons.js`.
- Commits só quando o usuário pedir.

## Review Focus

1. Vila que se rende com um exército (`v.army`) a caminho, ou alvo de exército de outro reino: `army` de todas as vilas que apontavam para ela precisa ser limpo, sem soldados atacando a própria vila.
2. Reino que fica sem vilas depois da rendição: tem que acabar (`checkKingdom`) sem deixar criaturas com `village` apontando para reino morto (o teste LINKS do fumaca pega).
3. Reino protegido perdendo a última vila por rendição: aviso grande e o fluxo "escolha outro reino" que já existe.
4. Mapa pequeno: `MAX_VILLAGES` no tamanho P não pode ficar abaixo do antigo 14 (já é `max(18, …)`, conferir).
5. Orcs × humanos: nunca rendição entre raças diferentes.

---

### Task 1: Página de teste de reinos (medição)

**Files:**
- Create: `testes/reinos.html`

**Interfaces:**
- Produces: página que, aberta em `http://localhost:5180/testes/reinos.html`, roda 3 mundos (`continente` 77, `arquipelago` 22, `gemeas` 33) por 200 anos e uma 4ª rodada do `continente` com o primeiro reino humano marcado `fav=true`; mostra uma tabela com: maior número de vilas de um reino, quantos reinos chegaram à Era Industrial (`tech>=2`), total de avisos "virou bandido" por fome, ano em que algum reino teve todas as vilas (deve ser ≥80 ou nunca), posição do protegido por população no ano 200; e uma linha final "✔ metas atingidas" ou "✘ …" com o que falhou.

- [ ] **Step 1:** Copiar de `testes/fumaca.html` o `openGame`, o `SETUP` (2 povos humanos + orcs) e o laço `RUN` (240 ticks/ano + `chalTick`). Contar avisos interceptando `logEvent` no iframe (`/passou fome.*virou bandido/`). Metas: maxVilas ≥ 8; reinos Industrial ≥ 2 (somando os 3 mundos); fome ≤ 30% da medição de referência guardada na própria página (preencher no Step 2); domínio total antes do ano 80 = nunca; protegido entre os 2 maiores.
- [ ] **Step 2:** Abrir a página com o código atual e anotar os números de referência (esperado: falha em maxVilas, Industrial e fome). Gravar o total de fome medido como constante `FOME_REF` na página.

### Task 2: Comida e gente sem vila

**Files:**
- Modify: `fonte/js/civilizacao.js:787` (produção das fazendas) e `:851` (quando plantar)
- Modify: `fonte/js/criaturas.js:728` (bandido por fome) e `:778` (nômade entra em vila)

- [ ] **Step 1:** Produção por fazenda `0.08` → `0.12`, vezes `1.3` se `v.kingdom.fav`.
- [ ] **Step 2:** Construir fazenda quando `v.food<v.pop*8` (era `*5`).
- [ ] **Step 3:** No ramo de fome da linha 728 trocar `c.hunger>85 && (!v || v.food<1) && rnd()<0.05` por `c.hunger>90 && (!v || v.food<1) && rnd()<0.015`. Os ramos de Era Sombria e `ganancioso` ficam iguais.
- [ ] **Step 4:** Nômade aceita vila com `tv.pop<tv.cap+6` (era `+3`); se `c.homeK` vivo, procurar primeiro vila desse reino com a mesma regra.
- [ ] **Step 5:** `node montar.cjs`; abrir `testes/reinos.html`. Esperado: fome bem menor que `FOME_REF`; nenhum erro no console.

### Task 3: Espaço para vilas e revoltas

**Files:**
- Modify: `fonte/js/civilizacao.js:300` (`canFound`) e `:542-558` (`revoltsYear`)

- [ ] **Step 1:** `canFound`: `villages.length>=14` → `villages.length>=MAX_VILLAGES`.
- [ ] **Step 2:** `revoltsYear`: começar com `vs.length>=8` (era 6); chance `0.0175*(vs.length-7)*(KG.fav?0.3:1)`; candidata a revolta só se `far.food < far.pop*2` (vila com fome), mantendo "a mais distante da capital".
- [ ] **Step 3:** `node montar.cjs`; `testes/reinos.html`: maxVilas sobe (meta ≥ 8 pode ainda não bater antes da Task 4).

### Task 4: Guerra do forte e rendição

**Files:**
- Modify: `fonte/js/civilizacao.js:871` (`diplomacy`, paz automática)
- Modify: `fonte/js/civilizacao.js` (nova função logo depois de `revoltsYear`)
- Modify: `fonte/js/mundo.js:560` (chamar `surrenderYear()` depois de `revoltsYear()`)
- Modify: `testes/reinos.html` (testes de rendição)

**Interfaces:**
- Produces: `surrenderYear(): void` (roda uma vez por ano) e `surrender(v, KG): void` (passa a vila `v` inteira para o reino `KG`).

- [ ] **Step 1: testes de rendição em `testes/reinos.html`** (rodam antes da simulação longa, num mundo novo `continente` 11 após 30 anos):
  - `rendicao_passa_inteira`: escolher vila `v` de B, guardar `level`, nº de prédios e moradores; chamar `surrender(v,A)`; esperar `v.kingdom===A`, mesmo `level`, mesmos prédios, moradores com `village===v`, nenhum com `role==='soldado'`.
  - `rendicao_limpa_exercitos`: antes, pôr `o.army=v` numa vila de A e numa de B; depois, nenhuma vila com `army===v` cujo reino seja `v.kingdom`.
  - `ultima_vila_acaba_reino`: B com uma vila só; `surrender` → `B.alive===false`, B fora de `kingdoms`; LINKS do fumaca sem falhas.
  - `racas_diferentes_nao_rendem`: forçar A humano 10× maior que clã orc vizinho e rodar `surrenderYear()` 50 vezes: nenhuma vila orc muda de reino.
- [ ] **Step 2:** Abrir a página: os 4 falham com "surrender is not defined".
- [ ] **Step 3: `surrender(v,KG)`**: guarda `old=v.kingdom`; `v.kingdom=KG; v.army=null; v.capital=false; v.plan=null`; limpar `o.army===v` em todas as vilas; moradores com `role==='soldado'` voltam a `role=null`, `maxHp=baseHp(c)`; se a vila era capital, o centro volta ao tipo do nível (`CENTER_BY_LEVEL[v.level]`) sem perder nível; `logEvent('🏳️ A vila '+v.name+' se rendeu ao '+KG.name+'!', KG.color)`; se `old.fav && gameStarted` → `showBanner('🏳️ '+v.name+' se rendeu', 'ao '+KG.name, false)`; `recomputeTerritory(); checkKingdom(old)`. Acrescentar `se rendeu` ao `HIST_RE` de `fonte/js/interface.js:108` para entrar no livro.
- [ ] **Step 4: `surrenderYear()`**: para cada par (A,B) de reinos vivos, mesma raça (`(A.race||'h')===(B.race||'h')`), menor distância entre vilas < 40, `popA >= 2.5*popB`: para cada vila de B que não é capital, `pop<=12`, a < 25 células de alguma vila de A: `rnd() < 0.08*(A.fav?2.5:1)*(B.fav?0.4:1)` → `surrender(v,A)`. Capital de B só se for a última vila de B e `popA>=4*popB`. Não render antes do ano 20 de B (`year-B.founded>=20`).
- [ ] **Step 5:** `diplomacy` linha 871: se `popA>=2*popB` ou `popB>=2*popA`, a paz automática só acontece com `rnd()<0.05` por ano (o fraco "pede"); senão a regra antiga continua.
- [ ] **Step 6:** `node montar.cjs`; os 4 testes de rendição passam; simulação longa: maxVilas ≥ 8 e nenhum domínio total antes do ano 80. Se houver domínio antes do 80, baixar a chance de 0.08.

### Task 5: Desenvolvimento, ajuste final e conferência

**Files:**
- Modify: `fonte/js/civilizacao.js:275` (`techTick`)

- [ ] **Step 1:** Em `techTick`, somar a `g` um bônus `0.1*Math.max(0,vs.length-3)` antes da multiplicação.
- [ ] **Step 2:** `node montar.cjs`; `testes/reinos.html` inteira: "✔ metas atingidas". Se faltar Industrial ≥ 2, subir o bônus para 0.15; se o protegido não ficar entre os 2 maiores, subir a rendição recebida de ×2,5 para ×3. Ajustar só esses números.
- [ ] **Step 3:** `testes/fumaca.html`: "Todos os 8 testes passaram".
- [ ] **Step 4:** Desempenho: mundo `continente` tamanho médio com ~20 vilas, jogo rodando em 1x no navegador; medir o tempo médio de quadro por `performance.now()` em 300 quadros e comparar com um mundo de 8 vilas. Esperado: menos de 1,5× mais lento; se pior, baixar `MAX_VILLAGES` do tamanho médio.

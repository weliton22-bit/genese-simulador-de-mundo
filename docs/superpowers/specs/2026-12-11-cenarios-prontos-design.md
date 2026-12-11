# Cenários prontos — desenho curto (aprovado em 2026-12-11)

## Por quê
Quem abre o Gênese no celular pode começar com uma história já montada, sem ter que esculpir o mundo do zero. Além disso, vende um pacote novo.

## O que o usuário decidiu
- 5 cenários na tela de novo mundo. O Mundo Aleatório continua sendo o padrão.
- Grátis: **Grande Açude** e **Dois Reinos em Guerra**.
- Pagos, no pacote novo **Cenários Lendários** (R$ 3,90, também incluído na Edição Gênesis Supremo): **Ilhas dos Povos**, **Pântano Mítico** e **Vale Vulcânico**.
- Regra de ouro: um cenário nunca coloca no mapa animal, desastre ou item pago que o aparelho não comprou. Quem comprou recebe tudo.
- Sem lava fria e sem atalho de era. Dois Reinos começa com povos tribais.
- O Arquipélago do texto original vira Ilhas dos Povos (um povo em cada ilha).

## Abordagens consideradas
1. **Escolhida:** cada cenário é uma regra de altura de terreno mais um "povoamento" depois de gerar. Usa o mesmo gerador. Não pesa no app.
2. Mapas desenhados à mão e salvos em arquivo: pesam, ficam sempre iguais e quebram com tamanhos de mapa diferentes.
3. Só mudar números do gerador atual: não daria lago central, passagem única nem anel vulcânico.

## Decisões minhas (o construtor)
- Para animais pagos no povoamento vale **compra** (`MM.owned`), não o teste de vídeo de 4 minutos. Senão o mundo ficaria com bichos pagos depois que o tempo acaba. Para **começar** um cenário pago vale `MM.has`: o vídeo libera 4 minutos para iniciar a partida, e o mundo criado fica com o jogador, como já acontece com os outros itens.
- Substitutos grátis: crocodilo vira sapo, javali vira lobo, urso pardo vira urso comum e cervo vira coelho.
- O dragão do Pântano é o dragão comum (grátis), dormindo com a fome zerada.
- "Mudar mapa" continua sorteando: cada cenário usa a semente para variar.
- Código num arquivo novo, `fonte/js/cenarios.js`, entre `desastres` e `interface`.

## Fora do escopo
Sons, ícones, poderes da Parte 3.

## Testes
`testes/cenarios.html`:
- Para cada cenário, sem compras: o mundo nasce sem nenhuma criatura paga e com a marca do cenário (lago no centro, montanha com passagem, ilhas povoadas, dragão dormindo, minério no vale).
- Com o Pacote Fauna comprado (simulado): crocodilos aparecem no Açude.
- Cenário pago sem compra não começa.
- Teste de fumaça 8/8.

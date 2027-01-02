# VIDA 77 · O jogo lembra, e as contas fecham

Data: 02/01/2027. Ramo `claude/vida77`, a partir da 76 publicada (`69d09d35`).

## 1. O pedido

Uma versão só com tudo: os defeitos das cinco vidas jogadas na 76 (Ramatou, Elizabeth, Agatha, Simran e Kevin), as sugestões
delas, os prêmios que faltaram na 76 e 12 países. E mais: produtos da empresa para jogar, visuais melhores (o parque e a casa por
fora são os exemplos), animações que não começavam, telas da empresa e da herança menores e um jogo que lembre o que você já fez.

Ficaram de fora por decisão sua: preços pela fortuna, promoções de época e reputação no bairro.

## 2. O que mudou

- **Memória do que você já fez** (`motor/v77/memoria77`). Uma situação que pede algo olha antes o que você já deu àquela pessoa.
  Quem ganhou uma casa não pede mais a entrada de uma.
- **Produtos da empresa** (`ui/v77/Produtos77`). Lançar, melhorar, mudar o preço, ver vendas e sobra de cada um, continuar ou parar.
- **Doze países:** Dinamarca, Irlanda, Áustria, Tchéquia, Sérvia, Moçambique, Cabo Verde, Argélia, Etiópia, Vietnã, Malásia e
  Panamá, com leis, trabalho, moeda, nomes, clubes e comida. O jogo tem 71. Fontes em `docs/notas/FONTES-PAISES-77.md`.
- **O ano em Dinheiro** (`ui/v77/OAno77`). De onde veio, para onde foi, quanto saiu em impostos e taxas.
- **Testamento** com parte própria, em Pessoas.
- **Visuais:** a empresa por fora (`ui/v77/EmpresaPorFora77`), que muda com ramo, tamanho, movimento, cuidado e crise; e
  silhuetas diferentes para os carros pequenos e os SUVs sem modelo próprio.
- **Prêmios novos das conquistas:** cortes, bichos e opções na criação.
- **Chance em número** em todo botão que já mostrava a chance: "provável, 7 em 10".
- **Menos repetição:** a prova da carteira foi de 9 para 27 perguntas e mostra primeiro as menos vistas; a entrevista de emprego
  muda de lugar; 17 notícias que se repetiam ganharam outras formas.
- **Sem espaço no aparelho:** a vida guardada encolhe em vez de a gravação falhar.
- **Animações:** em aparelho que pede menos movimento, a tela avisa e oferece o botão para ligar.

## 3. Defeitos com a causa encontrada

| Relato | Causa | Agora |
|---|---|---|
| Mortos agindo, pessoas duplicadas | o círculo não conferia morte nem nome ao trazer gente | conferido na entrada e no ano |
| Universidade recusou nota acima do corte | um sorteio depois da nota | nota no corte ou acima entra |
| Pastel, ENEM e "a federal" fora do Brasil | o filtro usava o país da época, que numa vida de hoje é sempre o Brasil; história, resultados e mensagens nem passavam por ele | vale em toda vida, pelo país onde ela está |
| "Você já disse não a isso" na prova da carteira | resposta errada contava como recusa | prova e entrevista não contam |
| Final com 16 anos de casamento sem casar | bodas de namoro contadas como casamento | conta desde o dia do casamento |
| Moradia a 295600% da renda | divisão por uma renda quase zero | dito em palavras |
| Setas do estresse invertidas | a seta mostrava se era bom, não a direção | a seta mostra a direção; a cor, se é bom |
| Reencontro "49 anos depois" falso | usava o começo do vínculo | usa o último contato |
| Mala do intercâmbio voltava ao começo | a escolha não era guardada | guardada |
| Português não registrado | só a fluência contava | o que ficou aparece como "entende" |
| Dependência ignorada no modo rápido | não estava entre o que espera resposta | o modo para nela |
| "3481 anos" (origem provável) | a fortuna dividida pelas despesas, mostrada crua: "já paga uns 650 anos" na vida de teste | acima de 60 anos: "as despesas de uma vida inteira" |
| Testamento escondido, aviso preso | sem endereço próprio; o aviso não tinha prazo | resolvidos |

## 4. O que não consegui repetir

Sem os saves, procurei em vidas simuladas nos mesmos países e em cerca de 500 telas abertas no jogo construído. Não apareceram:

- **Save com a cidade errada (São Paulo/Jos)**: com três vidas guardadas (Brasil, Nigéria, Vietnã), cada cartão mostrou a sua cidade.
- **Taxa "Acajou"**: não achei uma cobrança escondida com esse nome. Agora todo imposto e taxa do ano aparece somado em "O ano".
- **Painel com decisões já respondidas** e **pronome trocado** na vida de Kevin.

Se algum voltar, o save exportado pelo Menu resolve: com ele dá para achar a causa.

## 5. Já existia

- Reduzir as horas de uma atividade: na Semana, tocar na atividade e escolher "Mais leve".
- Pedir adoção: em Pessoas, para quem está só ou em casal; quando não dá, o botão diz por quê.

## 6. Repetição medida

Mesma vida simulada (Brasil, semente 3), antes e depois das mudanças desta etapa. É uma amostra, não uma média; com outros textos
a vida toma outro rumo.

| | Antes | Depois |
|---|---|---|
| Vezes que a mesma pergunta da carteira apareceu (a mais repetida) | 15 | 2 |
| Mesma notícia na história (a mais repetida) | 5 | 3 |

## 7. Alturas de tela

| Tela | Celular, antes | Celular, agora | Computador, antes | Computador, agora |
|---|---|---|---|---|
| Empresas | 3,9 | 2,1 a 3,2 | 2,8 | 1,7 a 2,3 |
| Decidir | 5,2 | 2,2 a 3,3 | não medido | 1,6 a 2,5 |
| Testamento | não medido | 1,4 a 1,6 | não medido | 1,0 |
| Produtos | tela nova | 2,5 a 3,2 | tela nova | 1,8 a 2,4 |
| O ano | tela nova | 1,2 | tela nova | 1,0 |

Sem rolagem lateral em nenhuma.

## 8. Testes

**Rodada completa:** 589 arquivos. 5.990 testes passaram, 16 falharam e 14 são pulados de propósito. Os 16 foram explicados um a um, e os
arquivos deles rodaram de novo até passar. Os mesmos testes que falharam foram conferidos na 76 em dez desses arquivos: lá passavam.

- **Defeito de verdade (1):** Dinamarca, Áustria, Sérvia e Panamá estavam sem perigos naturais. Corrigido.
- **Mudança pedida (5):** os países novos na lista do serviço militar, a lista de empresas no lugar da tabela, "O ano" entre as partes do
  Dinheiro, a vida guardada encolhida e a frase que já fora lida.
- **A vida sorteada mudou (8):** o teste supunha algo daquela vida (não ter filho, estar viva em 1937, ter emprego). Agora a condição está
  escrita no teste.
- **Limites (2):** a Copa passou de 200 para 1.500 carreiras com os mesmos limites de proporção; a taxa de campeões é de 3,2% na 76 e 3,0% na 77.
  A técnica mínima de quem vira profissional depois dos 24 estava em 80, número que só descrevia a amostra antiga; passou a 77, a régua do jogo.

Depois da rodada mudaram os perigos dos quatro países e a frase dos anos de despesas; rodaram de novo só os testes que isso toca.

**No jogo construído:** uma vida no Vietnã (celular, escuro, 105 telas) e uma no Brasil (computador, claro, 111 telas), todas as áreas e
partes abertas. Antes, mais cinco vidas da Indonésia, da Nigéria e da Irlanda. Três vidas guardadas de países diferentes, trocando entre elas.

Capturas em `docs/vida77-capturas`.

## 9. Publicação

- **Site:** https://vida-game.pages.dev/
- **APK:** código 7700, mesma chave. No emulador (Android 14), sem internet: instalou por cima da 76, manteve a vida, fechou à força,
  reabriu e entrou nela. Não testado em aparelho real.
- A autorização de publicar valia só para a 77.

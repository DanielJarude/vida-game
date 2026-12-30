# VIDA 76 · Conquistas e menos repetição

Data: 29/12/2026. Ramo `claude/vida76`, a partir da 75 publicada (`856e4666`).

## 1. O pedido

"Acho que dá para aumentar [a renda do ator], mas eu sinto que as coisas têm se repetido muito durante as vidas: as situações,
falas, mensagens no celular."

## 2. O que causava a repetição

1. **O jogo esquecia tudo a cada vida.** Cada lista de frases recomeçava do início, então a segunda vida lia o que a primeira
   já tinha lido.
2. **Cada sorteio só olhava a própria lista curta.** Baixar o peso do que já saiu não bastava: a lista acabava e a cena voltava.
3. **Muitas frases tinham uma versão só**, inclusive nas situações que quase toda vida tem.

## 3. O que mudou

- **Memória do que já foi lido** (`motor/v76/lido76`), guardada na vida e, ao morrer ou recomeçar, passada à seguinte. O inédito
  vem primeiro; depois, o que só saiu em outra vida; por último, o que já saiu nesta. Tem teto, e save antigo abre sem ela.
- **Situação inédita no lugar da repetida:** se a sorteada já veio, o jogo procura outra do mesmo tipo que caiba na vida.
- **Textos novos:** celular (`recados76`, `falas76`), Linha da Vida (`linha76`), Natal, Páscoa e crises, e outra chegada para as
  situações que quase toda vida tem (`cenas76`). As opções e os efeitos dessas situações são os mesmos.
- **Copa e Jogos** eram um registro a cada dois anos. A Linha da Vida guarda uma edição de cada a cada doze anos; todas
  continuam em Mundo, com o efeito no comércio.

## 4. Medição

Três vidas seguidas, contando na terceira o que já tinha sido lido nela ou nas anteriores. Com outras regras de sorteio as vidas
saem diferentes, então os números oscilam alguns pontos.

| Na terceira vida | 75 | 76 |
|---|---|---|
| Mensagens do celular | 50 de 78 | 9 de 83 |
| Linha da Vida | 205 de 304 | 103 de 280 |
| Situações com o mesmo assunto de outra vida | 42 de 64 | 31 de 60 |
| Situações com o mesmo texto | não medido | 5 de 60 |

É uma amostra de três vidas, não uma média. O assunto ainda volta em metade das situações, quase sempre com outro texto: são
as que dependem do momento (um luto, o fim da escola).

## 5. Renda do ator

A causa não era o cachê. Em dez carreiras simuladas, quem continuou ator ganhou de R$ 28 mil a R$ 502 mil no décimo ano. Quem
aceitou o convite para dirigir caiu para uns R$ 23 mil: voltava ao piso da tabela, sem contar a carreira feita. Agora, entre um
filme e outro, quem dirige é pago pelo currículo, e o convite avisa isso antes da escolha. O cachê do ator não mudou.

O teste `rework11Artes`, que falhava desde a 73, passa sem ter sido alterado.

## 6. As conquistas

Pedido: "no menu inicial ter conquistas que liberam coisas no jogo, fazer umas 50 conquistas iniciais". Feitas sem prévia, como
combinado.

- **Onde:** botão "Conquistas" no menu inicial (com a conta de quantas já saíram) e também no Menu, dentro da vida.
- **São 50, em 8 grupos:** vidas (8), idade (5), família e afeto (8), estudo e trabalho (8), dinheiro (6), glória (7), mundo (4)
  e escondidas (4). As escondidas só mostram o nome depois de acontecer.
- **Cada uma põe à venda uma peça nova**, com desenho próprio: 31 de vestir e de usar, 8 tatuagens, 7 móveis, 3 carros e 1 moto.
  Liberar não é ganhar: em cada vida a peça ainda se compra. Nada do que já era livre foi trancado, e nenhuma dá dinheiro.
- **Valem para todas as vidas do aparelho**, guardadas junto das estatísticas. O que as vidas passadas já provam (quantas vidas,
  idade, patrimônio, desafios cumpridos) vem marcado sem aviso; a vida aberta é conferida ao continuar.
- **O aviso é curto** e espera a vida ficar livre. Várias de uma vez viram um aviso só.
- **Vida Desafio:** o que ela já traz pronto (a mansão, os filhos, a idade) não conta. Só o que acontece jogando.
- **Dinheiro em reais:** um milhão em outra moeda não vale como o milhão.
- **Cópia de tudo:** leva e junta as conquistas dos dois aparelhos.

Arquivos: `dados76/conquistas76` (a lista), `dados76/premios76` (as peças), `v76/conquistas76` (a conferência, que só lê a vida),
`ui/v76/` (a tela e o aviso).

**Ficou de fora:** cortes de cabelo, bichos e opções na criação como prêmio.

**O que as vidas passadas não provam:** casamento, filhos, viagens e o resto não ficavam guardados de vidas já encerradas; essas
conquistas só saem daqui para a frente.

## 7. O que a rodada de testes achou

- **Carro em obra roubado.** Um carro desmontado, em restauro, podia ser "roubado na porta de casa", e a obra ficava travada até
  o ano seguinte. Defeito antigo; corrigido na causa, com teste.
- **Textos novos da 76.** Uma carta do Japão falava em "erro de português", e quatro frases usavam "decidiu" ou "escolheu" fora
  de uma decisão. Trocadas.
- **Cenários de teste.** Três testes usavam uma vida simulada que, com os sorteios novos, tomou outro rumo (entrou na política, se
  aposentou, tem uma amiga que sempre diz não). Os cenários agora dizem de onde partem; o que eles cobram não mudou.

## 8. Testes e telas

- **Rodada completa:** 581 arquivos, em duas metades. A primeira (255) rodou antes de as conquistas entrarem; desses, os 58 que
  leem lojas, catálogos, menu ou save rodaram de novo depois. Cada falha foi explicada, corrigida e o teste dela rodado de novo:
  nenhuma ficou pendente.
- **Achados nas peças novas:** o buggy estava abaixo do preço da categoria (foi a R$ 58 mil), e três peças tinham o mesmo corte de
  outras (o macacão, o sobretudo e a jaqueta Órbita). Corrigidos.
- **Telas das conquistas:** celular e computador, claro e escuro, sem erro e sem rolagem lateral; no máximo 2,1 alturas de
  celular; letra de 14 px ou mais; botões de 44 px ou mais.
- **Pacotes:** os três ciclos que já existiam na 75, nenhum novo.

## 9. Publicação

Autorizada em 29/12/2026, só para esta versão: site e app do Android (VIDA 76, código 7600). No emulador, sem internet, o app
instalou por cima do da 75 com a vida mantida, entrou nela, fechou à força, reabriu e mostrou as conquistas.

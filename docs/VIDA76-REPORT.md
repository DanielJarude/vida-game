# VIDA 76 · Menos repetição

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

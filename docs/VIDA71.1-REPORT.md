# VIDA 71.1 · presentes grandes

**O que mudou.** Dá para dar casa, carro, moto, bicicleta, joia, relógio e dinheiro a outra pessoa, comprados na hora ou
tirados do que já é seu. Quem gosta de você e pode pagar também oferece. A casa pode passar para o nome dos dois.

**Regras.** `src/motor/v71/presentes711.ts` (textos em `dados/presentes711.ts`). O bem vai para `Pessoa.posses`: entra na
herança e na vida de quem continuar a história. Um presente grande por pessoa e por ano. Quem ganha pode recusar, e o motivo
aparece antes. A conta soma preço, escritura ou imposto do país, e o que falta do financiamento.

**Morte de quem ganhou.** `src/motor/sistemas/presentesDeVolta711.ts`: fica com o cônjuge ou os herdeiros; sem ninguém, volta
para você. A herança da casa da família não muda (`Posses.so711`).

**Fora desta versão.** Propriedade rural não se dá. Veículo não se dá a quem vive em outro país.

**Conferido.** Tipos; testes novos (`vida711_presentes`, `vida711_presentesTela`) e os das partes tocadas; o jogo empacotado
no navegador, dando e recebendo uma casa. A suíte inteira não foi repetida.

**Revisão antes de publicar.** Medição em vidas comuns: 55 de 58 recebiam sempre os mesmos brincos, e nenhuma ganhava carro.
Agora há dez peças de família com história, o carro usado de um parente e o primeiro carro (nunca van). Carro, moto e
bicicleta ou patinete têm textos próprios. Carro, joia, dinheiro e imóvel próprio foram dados na tela e conferidos no save.

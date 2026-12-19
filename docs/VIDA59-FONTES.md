# VIDA 59 · Fontes e abstrações

Este documento foi escrito por mim (o agente). Nenhuma fonte foi consultada nesta sessão: o que cito de lei, cito de memória e marco como **não conferido**. O resto é abstração do jogo, dita como tal.

## Citado de memória, não conferido em fonte nesta sessão

| O que o jogo usa | Onde | Referência citada | Estado |
|---|---|---|---|
| Adicional noturno de 20% sobre a hora diurna (escala da noite do motorista de ônibus) | `motor/v59/onibus59.ts` | CLT, art. 73 | Não conferido. O jogo aplica 20% sobre o salário do ano inteiro na escala da noite, o que simplifica (o adicional real vale só para as horas entre 22h e 5h). |
| Hora extra com acréscimo mínimo de 50% (as dobras) | `motor/v59/onibus59.ts` | CLT, art. 59, §1º | Não conferido. O jogo não calcula hora a hora: paga 18% a mais no ano para quem dobra, como aproximação de algumas dobras por mês. |
| Aposentadoria por idade e tempo de contribuição | `motor/sistemas/trabalho.ts` (já existia) | Regra de cada país no perfil do país | Não mexi nos números; só fiz a carta chegar a quem está sem emprego. |

## Abstrações do jogo (sem fonte; régua interna)

- **Ônibus:** lotação e pontualidade por linha e escala; três anos de casa para pegar o corredor; os efeitos em estresse, saúde e desempenho.
- **Crise do negócio:** o gatilho é o que já existia (a conta mais as aplicações abaixo de menos o maior entre 8 mil e 80% do capital). Novos: o equipamento vendido rende 60% de 30% do capital; o sócio entra com 70% do valor de 40% do capital e fica com 40%; uma segunda crise em menos de cinco anos fecha direto; um ano sem resposta fecha.
- **Família:** escola particular 1.400 por mês e bilíngue 4.500 (valores de base, multiplicados pelo custo da cidade); babá 2.400 por mês até os 5 anos; o ganho de "jeito para o estudo" (0,08 e 0,14 numa escala de −1 a 1); intercâmbio de 30 mil (semestre) e 70 mil (ano); capital do consultório de 70 mil vezes a escala da casa; oito em cada dez consultórios de filho formado se firmam; sete em cada dez parceiros aceitam a faculdade; mesada de 3.000 ou 9.000 por mês por dez anos; salário do gerente da família 1,6 vez o da função; atrito de 15% ao ano (30% com gerente de jeito ruim).
- **Agência de atletas:** aporte de 250 mil vezes o degrau da sede; nome +10; até dois atletas de força 58 a 74.
- **Preços de luxo:** o anel "caro" multiplica pela escala da casa (1; 1,5; 6; 25); o acabamento custa 1,8 vez no alto padrão, 2,5 na cobertura e 4 na mansão. Não consultei tabela de preço de obra nem de joalheria.
- **Tela final:** a carreira do crime acaba no último ano com marca na ficha ou ganho, quando há três anos ou mais sem nada.

## O que continua sem fonte e deveria ter

Os preços de luxo e as mensalidades de escola pediam uma referência de mercado por país. Não foi feita.

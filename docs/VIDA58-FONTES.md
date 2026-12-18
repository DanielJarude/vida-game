# VIDA 58 — Fontes

Regras e números que a versão 58 passou a usar (Manual, seção 12). Grau de certeza: **documentado** (fonte primária ou várias fontes concordantes), **provável** (conhecido, sem o texto conferido nesta versão), **abstração** (número ou regra do jogo, sem fonte).

Esta versão é quase toda de correção e de leitura do que o jogo já tinha. Nenhuma busca em fonte externa foi feita nesta versão: o que aparece abaixo como abstração é escolha do jogo, e está dito assim.

## A posse da casa (fase 10)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Faixas da casa por patrimônio líquido: 400, 2.500 e 20.000 salários mínimos | `sistemas/posse58.ts`: confortável, rica, muito rica | abstração | — |
| Faixas da casa por renda por pessoa: 1,5, 6 e 40 salários mínimos | idem: remediada, confortável, rica | abstração | — |
| O patrimônio "sustenta" 0,3% ao mês (perto de 4% ao ano) sem ser gasto | `pcDaCasa58`: o número que a vida dos filhos lê | abstração (a "regra dos 4%" de retirada é conhecida da literatura de finanças pessoais; não foi conferida nesta versão) | — |
| O salário mínimo do país e da época | A régua das faixas (`mundo/economia.salarioMinimoDoPais`) | o que as versões anteriores já documentaram | `docs` das versões de eras |

## O futuro do filho e o trabalho do cônjuge (fases 11 e 12)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Capital do primeiro negócio do filho: 40 mil na casa comum, vezes a escala da casa (1; 1,5; 6; 25) | `conteudo/acontecimentos58.ts` | abstração | — |
| De cada 10 começos, 6 se firmam (o filho) e 7 (o cônjuge) | idem; a chance é dita na tela antes da escolha | abstração | — |
| O filho aceita a oferta de faculdade em 5 de cada 10 (mais a proximidade e o jeito para o estudo) | idem; dito na tela | abstração | — |

## A morte jovem (fase 9)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Risco externo (trânsito e violência) dos 15 aos 34: 0,18% ao ano para homens e 0,04% para mulheres | Já era o número do jogo (`sistemas/corpo.ts`); a 58 não mudou o número de base | o que as versões anteriores usavam; **não conferido** contra tábua de mortalidade nesta versão | — |
| Pesos do comportamento: 0,85 de base; +0,8 a moto; +0,7 beber muito ou dependência; +1,2 o crime ativo; +0,3 meses seguidos na estrada | `sistemas/risco58.ts`: multiplicam o risco externo só do protagonista | abstração | — |
| A média dos pesos numa população de vidas | Medida em `__tests__/vida58_risco.test.ts`: em 24 vidas que o jogo viveu sozinho até os 24 anos, nenhuma carregava comportamento de risco (média 0,85). Com a base 0,6 da primeira versão, a taxa total cairia 40% nessas vidas; por isso a base subiu para 0,85. A taxa de antes volta quando cerca de uma em seis vidas carrega um risco. Quanto os jogadores de verdade carregam não foi medido | medido no jogo | — |

**O que ficou sem fonte e por quê.** O plano pedia conferir a mortalidade por idade contra uma tábua oficial antes de mexer. Isso não foi feito: a versão manteve o número de base que o jogo já usava e só redistribuiu o risco externo pelo comportamento. A conferência contra a fonte continua pendente.

## O que o plano listava e esta versão não trouxe

- **Preço de luxo por fonte**: os valores continuam a escalar pela faixa da casa (abstração acima).
- **Metrô por cidade**: não foi feito; o item 50 da lista segue aberto.
- **Renda do frete contra a fonte**: não foi medida nesta versão.

# VIDA 54 — Fontes

Datas e regras reais que o jogo passa a usar, registradas antes de implementar (Manual, seção 12). Grau de certeza: **documentado** (fonte primária ou várias fontes concordantes), **provável** (fontes divergem no detalhe; o jogo usa a data mais segura) ou **abstração** (regra de jogo assumida, sem afirmar nada sobre o mundo real).

## Saúde mental

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Lei 10.216, de 6/4/2001 (reforma psiquiátrica) | O atendimento público em saúde mental fala da rede, não do hospício, a partir de 2001 | documentado | Citada na Portaria 336/2002 (Ministério da Saúde, BVS: bvsms.saude.gov.br/bvs/saudelegis/gm/2002/prt0336_19_02_2002.html) |
| Portaria GM/MS 336, de 19/2/2002, que estabelece os CAPS (I, II, III) | O CAPS como porta do atendimento público no Brasil a partir de 2002 | documentado | Idem |
| O primeiro CAPS (Prof. Luiz da Rocha Cerqueira, São Paulo) | Antes de 2002, só na cidade de São Paulo e a partir de 1987 | provável (as fontes dizem 1986 ou 1987; o jogo usa 1987) | Laps/Ensp/Fiocruz; Prefeitura de São Paulo |
| Os primeiros 15 dias de afastamento são pagos pelo empregador; depois, o auxílio do INSS (auxílio-doença, "auxílio por incapacidade temporária" desde a EC 103/2019) | O afastamento pelo médico, com renda reduzida, para o CLT no Brasil | documentado (Lei 8.213/1991, art. 59–60) | Lei 8.213/1991 |
| Burnout na CID-11 (QD85, fenômeno ocupacional), em vigor desde 1/1/2022 | O nome "burnout" no consultório a partir de 2022; antes, "esgotamento" | documentado | OMS, CID-11 |
| CVV com o número 188 | Já usado pela VIDA 27 (a partir de 2015) | documentado | VIDA 27 |

## Justiça (Brasil)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Ingresso na magistratura e no Ministério Público por concurso de provas e títulos, exigindo bacharel em direito e, desde a EC 45/2004, três anos de atividade jurídica | O concurso pede direito e, depois de 2004, três anos de prática | documentado | CF, art. 93, I, e art. 129, § 3º (EC 45, de 30/12/2004) |
| A promoção de entrância em entrância, alternadamente por antiguidade e merecimento | A escada do juiz e do promotor | documentado | CF, art. 93, II |
| A Defensoria Pública prevista em 1988; a da União organizada pela LC 80/1994 | A Defensoria existe como carreira a partir de 1988, onde o estado a criou | documentado | CF, art. 134; LC 80/1994 |
| Defensoria de São Paulo criada em 2006 (LC estadual 988, de 9/1/2006) | Em São Paulo, a carreira só existe a partir de 2006 | documentado | Assembleia Legislativa de SP |
| Defensoria de Santa Catarina criada em 2012 (LC estadual 575, agosto de 2012) | Em Santa Catarina, a partir de 2012 | documentado | Conjur, 2012; STF, 2012 |
| Paraná e Goiás: as fontes divergem (Paraná: lei de 1991 ou de 2011; Goiás: 2005 ou depois) | O jogo usa as datas mais tardias: Paraná 2011, Goiás 2005 | provável | IPEA, Mapa da Defensoria Pública no Brasil (2013) |
| Os demais estados: a Defensoria já existia em 1988 ou logo depois | O jogo trata como existente desde 1990 | abstração (simplificação deliberada) | — |
| Audiência de custódia: projeto do CNJ em 2015 (Resolução 213/2015), no CPP pela Lei 13.964/2019 | O caso "a audiência de custódia" só a partir de 2015 | documentado | CNJ; Lei 13.964/2019 |
| Acordo de não persecução penal (CPP, art. 28-A), Lei 13.964/2019, em vigor em 2020 | O caso do promotor "o acordo de não persecução" a partir de 2020 | documentado | Lei 13.964/2019 |
| Júri para crimes dolosos contra a vida | O júri na mesa do juiz, do promotor e do defensor | documentado | CF, art. 5º, XXXVIII |
| Fora do Brasil | A carreira só aparece nos países onde o jogo já tem a família de justiça; a regra de entrada é abstração (concurso ou nomeação conforme a família: civil, por concurso; common law, por nomeação depois de anos de advocacia) | abstração | `mundo/justicaPorPais.ts` |

## Empresário de atletas

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Lei Pelé (9.615/1998): o fim do passe, valendo a partir de março de 2001 | Antes de 2001, o jogador é do clube e o empresário ganha pouco nas transferências | documentado | Lei 9.615/1998 |
| Licença de agente da FIFA por prova desde 1991 (regulamentos de 2001 e 2008) | De 1991 a 2015, a licença com prova | documentado | Regulamentos da FIFA (citados nas regras de 2023) |
| Regulamento de intermediários, de 1/4/2015: sem prova da FIFA, o registro em cada federação | De 2015 a 2023, o "intermediário", sem prova | documentado | FIFA (as regras de 2023 citam "registered as an intermediary since 1 April 2015") |
| FIFA Football Agent Regulations: publicadas em 6/1/2023; licença com prova e teto de comissão a partir de 1/10/2023 | A partir de outubro de 2023, a licença com prova volta; a comissão pelo lado do atleta tem teto (3% do salário anual acima de 200 mil dólares; 5% abaixo) | documentado | inside.fifa.com ("FIFA Football Agent Regulations to fully enter into force as of 1 October"); ESPN, 2023 |
| O teto foi contestado na Justiça em vários países depois de 2023 | O jogo aplica o teto e diz na tela que ele é contestado | provável | Imprensa especializada |
| A comissão antes de 2023 (sem teto da FIFA; o mercado praticava cerca de 10%) | Antes de 2023, a comissão combinada vai até 10% | abstração | — |

## Torcida, samba e política do clube

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Torcidas organizadas que fundaram escolas de samba ou desfilam como agremiação em São Paulo (a Gaviões da Fiel e a Mancha Verde desfilam no carnaval paulistano) | A torcida pode fundar a própria agremiação em São Paulo e, no Rio, montar uma ala numa escola | documentado (o fenômeno); as torcidas e as escolas do jogo são inventadas | Carnaval de São Paulo (Liga SP) |
| A política dos clubes (sócios que elegem o conselho; o conselho que elege ou referenda o presidente) | O caminho sócio → conselheiro → chapa → presidente | abstração: cada clube real tem estatuto próprio; o jogo não afirma nada sobre nenhum | — |

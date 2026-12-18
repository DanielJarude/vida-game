# VIDA 57 — Fontes

Datas e regras reais que o jogo passa a usar (Manual, seção 12). Grau de certeza: **documentado** (fonte primária ou várias fontes concordantes), **provável** (lei conhecida, sem o texto integral conferido nesta versão, ou fontes que divergem em detalhe), **abstração** (número ou regra do jogo, sem pretensão de ser o dado real).

Documento em construção: cada fase acrescenta a sua seção. Os pontos que estavam marcados para conferência foram revistos em 18/12/2026, antes da publicação final: "conferido por busca" quer dizer que a regra foi procurada em fonte pública naquele dia; "revisto" quer dizer que foi relida contra o que se sabe da lei ou do fato, sem busca própria.

## Caminhão e ônibus (fase 6)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Código de Trânsito Brasileiro (Lei 9.503/1997), art. 143: a categoria C pede pelo menos um ano na categoria B | Categoria C: 12 meses de carteira (19 anos, na prática) | provável (o texto do art. 143 não foi aberto nesta versão; fontes secundárias falam também em 21 anos para a C, o que o art. 145 não diz) | autopapo.com.br/noticia/requisitos-idade-minima-cnh-c-d-e; ctbdigital.com.br/artigo/art145 |
| CTB, art. 145: para as categorias D e E, mais de 21 anos; D pede dois anos na B ou um ano na C; E pede um ano na C | Categoria D: 21 anos e 24 meses de carteira, ou 12 meses na C (`ouMesesNaC`). Categoria E: 21 anos e 12 meses na C, sem outra exigência de tempo | documentado | legjur.com/legislacao/art/lei_00095031997-145; ctbdigital.com.br/artigo/art145 |
| CTB, art. 145: não ter mais de uma infração gravíssima nos doze meses anteriores; curso especializado para D e E | Fora do jogo (não há pontuação da carteira); o curso está no custo | abstração | idem |
| Lei 13.103/2015: exame toxicológico de larga janela para as categorias C, D e E | O exame entra no custo da habilitação no Brasil de 2016 em diante (R$ 180) | provável (a lei é de 2015; a exigência na habilitação a partir de 2016 vem de resolução do Contran, não aberta nesta versão; o valor é abstração) | planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/L13103.htm |
| Lei 12.619/2012 e, depois, Lei 13.103/2015: jornada e descanso do motorista profissional | De 2012 em diante, o caso "a hora de parar" substitui "o prazo e o sono" (o rebite) | provável (o detalhe das onze horas de descanso por dia não foi conferido no texto) | planalto.gov.br (Lei 13.103/2015); legis.senado.leg.br/norma/584915 |
| CTB, art. 105, II: registrador instantâneo inalterável de velocidade e tempo (tacógrafo) nos veículos de carga com peso bruto acima de 4.536 kg, nos de passageiros com mais de dez lugares e nos escolares | O caso do tacógrafo vencido existe no Brasil de 1998 em diante (o ano em que o Código entrou em vigor) | documentado (a regra); provável (o ano: a regulamentação fala em veículos fabricados a partir de 1999) | gov.br/inmetro (cronotacógrafo: quais veículos devem possuir); legjur.com/legislacao/art/lei_00095031997-105 |
| Lei 10.209/2001: o vale-pedágio obrigatório, pago por quem embarca a carga | No Brasil, de 2001 em diante, o pedágio do frete de carga é zero para o caminhoneiro e a conta diz "pago por quem embarca a carga" | documentado | em.com.br (tabela do frete mínimo e vale-pedágio, julho de 2026) |
| Paralisação dos caminhoneiros de maio de 2018; Lei 13.703/2018: a política de pisos mínimos do frete (alterada pela Lei 15.485/2026) | O caso "a paralisação" só em 2018, no Brasil; de 2018 em diante o frete de carga não cai abaixo da tabela | documentado | planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm; www12.senado.leg.br (MP do piso mínimo do frete vira lei, agosto de 2026) |
| Preço do diesel, do frete por quilômetro, do pedágio, dos pneus, da revisão e dos veículos | Os números de `dados57/pesados57.ts` | abstração (ordem de grandeza, em termos reais; não são tabelas reais) | — |
| Fora do Brasil | O jogo usa as mesmas três categorias e as mesmas idades; as regras de época (vale-pedágio, piso, paralisação, tacógrafo) valem só no Brasil | abstração | — |

## Os ramos novos (fase 5)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| O ano a partir do qual cada ramo com data pode ser aberto (`desde` em `dados57/ramos57.ts`) | A loja diz "só existe a partir de…" | revisto em 18/12/2026: anos aproximados, escolha do jogo (transportadora e posto 1920; ônibus, agência de viagens e revenda 1925; autoescola 1930; pet shop 1975). Não há data oficial para o primeiro negócio de cada tipo | — |
| Capital de abertura e ganho do dono de cada ramo | Os números de `dados57/ramos57.ts` | abstração (calibrados para o primeiro ano fechar no azul, como os ramos de antes) | — |

## Viagens (fase 7)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Guerra civil espanhola (1936-1939); Segunda Guerra Mundial (1939-1945) | Espanha fechada de 1936 a 1939; Europa, norte da África e leste da Ásia fechados de 1939 a 1945 (`FECHADOS57`) | documentado (as datas); a lista de países é uma simplificação: o jogo fecha o país inteiro pelos seis anos | conhecimento geral |
| União Soviética e China fechadas ao turismo estrangeiro comum | Rússia e Ucrânia fechadas de 1946 a 1955; China de 1949 a 1977 | provável (a reabertura foi gradual; o ano exato é uma escolha do jogo) | revisto em 18/12/2026: a União Soviética voltou a receber turistas estrangeiros em meados dos anos 1950 e a China em 1978; os anos do jogo ficam como aproximação |
| Guerras do Vietnã, do Camboja, do Líbano, da Iugoslávia, de Ruanda, de Angola e de Moçambique | Cada país fechado nos anos da guerra (Vietnã 1955-1990, Camboja 1970-1992, Líbano 1975-1990, Croácia 1991-1995, Ruanda 1990-1995, Angola 1975-2002, Moçambique 1977-1992) | provável (os anos de início e de fim das guerras são documentados; o ano em que o turismo voltou é aproximado) | revisto em 18/12/2026: os anos de guerra conferem (a guerra do Vietnã acabou em 1975 e a de Ruanda em 1994; o jogo mantém o país fechado até o turismo voltar, o que é escolha do jogo) |
| Guerra da Síria (desde 2011) e guerra na Ucrânia (desde 2022) | Fechados "sem data para reabrir" | documentado | conhecimento geral |
| Pandemia de covid-19: fronteiras fechadas em 2020 | Em 2020, todo destino fora do país de residência fecha; reabre em 2021 | abstração (na vida real a reabertura variou de país para país, de 2020 a 2022) | — |
| Países que pedem visto de turista a brasileiros | Estados Unidos, Canadá, Austrália, China, Índia e Cuba pedem visto (`VISTO57`); o jogo usa a mesma lista para toda nacionalidade | provável; a China dispensou o visto de brasileiros em caráter temporário a partir de 2025 | conferido por busca em 18/12/2026: a China dispensa o visto de brasileiros para até 30 dias desde junho de 2025, prorrogado até 31/12/2028. O jogo passou a dispensar o visto da China de 2025 em diante |
| Custo e validade dos vistos | Os números de `VISTO57` | abstração | — |
| A travessia do Atlântico: de navio até os anos 1950, de avião a jato daí em diante | Para outro continente: só navio até 1945; navio ou avião (caro) de 1946 a 1975; avião depois. O preço da passagem aérea cai com as décadas | abstração calibrada (a ordem é a real; os fatores de preço não são tabela) | — |
| Trem de passageiros de longo curso no Brasil até os anos 1970; ônibus rodoviário de 1950 em diante | Trem até 1975; ônibus, carro e moto de 1950 em diante | provável | revisto em 18/12/2026: aproximação mantida (o declínio foi gradual; alguns trens de longo curso rodaram depois de 1975) |
| Brasília inaugurada em 1960 | O destino só existe de 1960 em diante (`desde`) | documentado | conhecimento geral |
| Preço da passagem, da diária e a distância de cada destino | Os números de `dados57/destinos57.ts` | abstração (ordem de grandeza) | — |

## A Copa do Mundo e os Jogos Olímpicos (fase 8)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Copas do Mundo masculinas de 1930 a 2022, com os países-sede; não houve Copa em 1942 nem em 1946 | `COPAS57`, `COPAS_SEM57` | documentado | FIFA (lista de edições) |
| Copas de 2026 (Estados Unidos, México e Canadá), 2030 (Espanha, Portugal e Marrocos) e 2034 (Arábia Saudita) | Sedes do jogo para esses anos | documentado (as sedes); a cidade da final de 2030 e de 2034 é suposição do jogo | FIFA |
| Copas do Mundo femininas de 1991 a 2023 e a de 2027 no Brasil | `COPAS_FEMININAS57`: antes de 1991, a jogadora não tem Copa para disputar | documentado | FIFA |
| Jogos Olímpicos de verão de 1896 a 2024, com as cidades; 1916, 1940 e 1944 cancelados pelas guerras; os de 2020 disputados em 2021; 2028 em Los Angeles e 2032 em Brisbane | `JOGOS57`, `JOGOS_SEM57` | documentado | Comitê Olímpico Internacional |
| Boicote de 1980 (Moscou) e de 1984 (Los Angeles) | `BOICOTES57`: os atletas desses países ficam fora, e a história diz por quê | provável (a lista do jogo traz só países do catálogo, e não todos os que boicotaram) | revisto em 18/12/2026: os 14 países da lista de 1980 e os 8 da de 1984 boicotaram de fato; as listas do jogo não trazem todos os que boicotaram |
| Entrada das modalidades nos Jogos: natação feminina em 1912, atletismo feminino em 1928, basquete em 1936 (feminino em 1976), vôlei em 1964, luta feminina em 2004, futebol feminino em 1996; tênis fora de 1928 a 1984 | `OLIMPICO57` e `podeNosJogos57` | documentado | Comitê Olímpico Internacional |
| Futebol olímpico masculino: amador até 1980; em 1984 e 1988, profissionais que não tivessem jogado Copa do Mundo (regra que valia para as seleções da Europa e da América do Sul); até 23 anos desde 1992; três jogadores acima da idade desde 1996 | `podeNosJogos57`; o jogo aplica a regra de 1984-1988 a todo país, e de 1996 em diante só o titular da seleção vai como um dos mais velhos | provável; a aplicação a todo país é abstração | conferido por busca em 18/12/2026 (RSSSF e o histórico do torneio): 1984 e 1988 com profissionais, menos os europeus e sul-americanos que tinham jogado Copa; sub-23 em 1992; três acima da idade desde 1996 |
| Copas e Jogos depois de 2034 | Sede sorteada de uma lista de sedes plausíveis | invenção do jogo | — |
| Placar, adversários e resultado de cada torneio | São os da vida jogada: nenhuma edição real é reproduzida | invenção do jogo | — |

## A fama e os patrocínios (fase 10)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Ano de fundação das marcas do catálogo (Adidas 1949, Puma 1948, Nike 1972, Umbro 1924, Penalty 1970, Topper 1975, Olympikus 1975, Coca-Cola 1886, Guaraná Antarctica 1921, Brahma 1888, Skol 1967, Bradesco 1943, Itaú 1945, Nubank 2013, Volkswagen 1937, Fiat 1899, Hering 1880, Havaianas 1962, Bet365 2000 e as demais de `dados57/marcas57.ts`) | A marca só oferece contrato do ano de fundação em diante (`desde`) | provável (datas conhecidas; não conferidas uma a uma nesta versão) | revisto em 18/12/2026: os anos listados conferem com a história das empresas (a Nike usa o nome desde 1971; antes era Blue Ribbon Sports, de 1964; a Skol chegou ao Brasil em 1967) |
| Ano de chegada de cada marca a cada país (`chega`: Nike no Brasil em 1988, Coca-Cola no Brasil em 1942, Volkswagen no Brasil em 1953, Fiat no Brasil em 1976, Betano no Brasil em 2019 e os demais) | A marca só aparece no país a partir desse ano | provável; vários anos são aproximados | revisto em 18/12/2026: Nike no Brasil 1988, Coca-Cola 1942, Volkswagen 1953 e Fiat 1976 conferem; os demais ficam como aproximação |
| Lei 10.167/2000 (altera a Lei 9.294/1996): proíbe a propaganda de cigarro fora do ponto de venda e o patrocínio de eventos esportivos e culturais por marcas de cigarro | No Brasil, a categoria "cigarro" fecha de 2001 em diante | provável (a lei é de dezembro de 2000; houve prazo de transição para eventos internacionais até 2005, que o jogo não reproduz) | conferido por busca em 18/12/2026: a Lei 10.167, de 27/12/2000, pôs a proibição; a Lei 10.702/2003 deu prazo até 30/09/2005 só para eventos esportivos internacionais sem sede fixa, que o jogo não reproduz |
| Proibição do patrocínio de tabaco em eventos esportivos na União Europeia (diretiva de 2003, em vigor em 2005) | Fora do Brasil, a categoria "cigarro" fecha de 2005 em diante, em todo país | provável para a Europa; para os outros países é abstração | conferido por busca em 18/12/2026: Diretiva 2003/33/CE, com prazo de 31/07/2005; ela vale para eventos com efeito em mais de um país, e para fora da Europa a data do jogo é abstração |
| Lei 13.756/2018: cria no Brasil a aposta esportiva de quota fixa | No Brasil, casa de apostas só patrocina de 2019 em diante | documentado (a lei é de dezembro de 2018; a regulamentação veio depois, com a Lei 14.790/2023) | revisto em 18/12/2026: lei de 12/12/2018; regulamentação pela Lei 14.790/2023 |
| Lei Évin (França, 1991): restringe a publicidade de bebida alcoólica e proíbe o patrocínio esportivo por essas marcas | Na França, a categoria "cerveja" fecha de 1991 em diante | provável | conferido por busca em 18/12/2026: Lei 91-32, de 10/01/1991, proíbe o patrocínio de eventos esportivos por fabricantes de bebida alcoólica |
| Menor de idade em publicidade de cigarro, bebida alcoólica e aposta | Menor de 18 anos não assina com essas categorias | abstração (regra geral de autorregulamentação e de lei em vários países) | — |
| Redes sociais com publicação paga | O contrato só pede publicações de 2010 em diante; antes, só aparições | abstração (o Instagram é de 2010) | — |
| Quem assina com quem, o valor, o prazo, as exigências, as multas e as rescisões | São da vida jogada: nenhum contrato real é reproduzido | invenção do jogo | — |
| Percentuais das cláusulas (multa de 10%, 20%, 25% e 30%; bônus de 15%; renovação com 10% a mais) | Os números de `v57/fama/contratos57.ts` | abstração | — |

## A saúde com histórico (fase 11)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Lei 9.656/1998 (planos de saúde), em vigor a partir de 1999: doença ou lesão preexistente pode ter cobertura parcial temporária de até 24 meses | No Brasil, de 1999 em diante, a doença que já tinha nome no dia do contrato só é coberta pelo plano depois de 24 meses | documentado | revisto em 18/12/2026: art. 11 (não se pode excluir doença preexistente depois de 24 meses de contrato); a busca desta linha não trouxe o texto do artigo, fica pelo texto conhecido da lei |
| Antes da Lei 9.656/1998 os contratos de plano podiam excluir doença preexistente | No Brasil, antes de 1999, o plano exclui para sempre a doença que já tinha nome | provável | revisto em 18/12/2026: mantido como provável (os contratos antigos variavam; a exclusão era comum, não universal) |
| Carência para doença preexistente em outros países | Fora do Brasil, 12 meses | abstração (cada país e cada seguradora têm regra própria) | — |
| Reajuste do plano por faixa etária; a última faixa começa aos 59 anos (Resolução Normativa 63/2003 da ANS, depois do Estatuto do Idoso) | A tela diz o preço de hoje e o da próxima faixa. As faixas do jogo (19, 34, 49 e 59 anos) já eram as de `sistemas/dinheiro.planoDeSaudeMensal` e são menos numerosas do que as dez da norma | a última faixa aos 59: provável; as demais: abstração | conferido por busca em 18/12/2026: a RN 63/2003 da ANS fixa dez faixas, a última de 59 anos ou mais, para contratos de 2004 em diante; as faixas do jogo são uma versão resumida |
| ANS (Agência Nacional de Saúde Suplementar), criada pela Lei 9.961/2000 | O texto da negativa fala em "agência reguladora" de 1999 em diante no Brasil (simplificação de um ano) | provável | revisto em 18/12/2026: Lei 9.961, de 28/01/2000 |
| Antes do SUS (Constituição de 1988, Lei 8.080/1990), a assistência médica pública no Brasil era do instituto da previdência (INPS, depois INAMPS, de 1977) e valia para quem contribuía; os demais dependiam de santas casas e de caridade | No Brasil antes de 1990, quem não tem carteira assinada, cargo público, farda, mandato ou aposentadoria espera o dobro na rede pública, e a tela diz o motivo | documentado (a mesma regra que a versão 56 usa no hospital) | já listada nas fontes da 56 |
| Sete em dez reclamações contra negativa terminam com cobertura; quatro em dez antes da lei | A chance de "reclamar" no caso da negativa | invenção do jogo (não é estatística real) | — |
| Meses de espera na rede pública (4 para câncer, 10 para as demais; metade onde a rede é universal) | A fila dita em meses | abstração (os números já existiam em `conteudo/sistemicos`; a 57 só passou a dizer) | — |
| Etapas do tratamento (câncer: cirurgia e primeiros ciclos, quimioterapia, acompanhamento, controle anual; pressão e diabetes: ajuste, a caminho do controle, controlada) e os prazos de cada uma | O tratamento longo dito em etapas | abstração | — |
| Calo nas cordas vocais em cantor; uma em cada sete cirurgias sem volta da voz; metade de chance de perder a voz seguindo cantando | O caso da voz | invenção do jogo (as proporções não são dado médico) | — |
| Quais ofícios o corpo fecha (a coluna e o serviço pesado; a articulação e o teste físico; a voz e o palco) | A sequela que fecha o portão | abstração | — |

## A relação longa (fase 12)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Regimes de bens (comunhão parcial, separação total, comunhão universal), Código Civil, arts. 1.658 a 1.688 | A partilha na saída da crise usa o regime combinado no casamento (a regra é da versão 27; a 57 só passa por ela) | documentado | já listada nas fontes da 27 |
| Guarda compartilhada como regra no Brasil (Lei 13.058/2014) | O jogo simplifica: o filho mora numa casa só, e a pensão segue a casa onde ele mora. Não há guarda alternada | abstração (o jogo não reproduz a regra) | revisto em 18/12/2026: Lei 13.058, de 22/12/2014; as notas da versão não dizem que o jogo tem guarda compartilhada |
| Pensão por filho (30% do salário mínimo ou 15% da renda, o que for maior) | O valor dito na guarda é a conta que já existia em `sistemas/dinheiro` | abstração (na vida real o juiz fixa caso a caso) | — |
| Chance de ganhar a guarda (20% mais meio ponto por ponto de proximidade com os filhos, entre 10% e 70%); honorário de R$ 9.000 | O pedido de guarda | invenção do jogo | — |
| Terapia de casal por R$ 4.800 ao ano; efeitos de cada saída da crise e de cada caso (envolvimento, tensão, confiança) | A crise e os 16 casos do casal | invenção do jogo | — |
| Um ano de aviso antes de a outra pessoa ir embora de uma vida em comum de dois anos ou mais | A crise | invenção do jogo (regra de jogabilidade: o fim não vem sem aviso) | — |
| O que conta como combinado que pesa (pagar tudo tendo o outro renda de metade ou mais; meio a meio com renda 40% menor; a casa com quem também trabalha fora) | A cobrança do combinado | invenção do jogo | — |

## O filho adulto e o testamento (fases 13 e 14)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Herdeiros necessários e legítima de metade da herança no Brasil (Código Civil, arts. 1.845 a 1.847) | O testamento só mexe na parte de que a lei deixa dispor; a regra de cada país já vinha de `mundo/paises` (versão 27), e a 57 só a lê | documentado | conferido por busca em 18/12/2026: art. 1.845 (descendentes, ascendentes e cônjuge) e art. 1.846 (metade da herança é a legítima) |
| Testamento público feito em cartório (Código Civil, arts. 1.864 a 1.867), que pode ser mudado ou revogado a qualquer tempo (art. 1.969) | Escrever, mudar e rasgar o testamento em vida | documentado | revisto em 18/12/2026: arts. 1.864 a 1.867 e 1.969 pelo texto conhecido do Código; a busca não trouxe o texto desses artigos |
| Custo de R$ 1.200 por versão do testamento | A taxa do cartório | abstração (o valor real varia por estado e pela tabela de emolumentos) | — |
| Dever de amparo dos filhos aos pais na velhice (Constituição de 1988, art. 229; Estatuto do Idoso, Lei 10.741/2003) | O jogo não obriga: cada filho decide vir ou não, pela relação | abstração (o jogo trata como escolha do filho, não como obrigação cobrada) | revisto em 18/12/2026: art. 229 da Constituição e Lei 10.741/2003 (hoje Estatuto da Pessoa Idosa) |
| Chance de o filho vir cuidar (35% mais um ponto por ponto de proximidade acima de 50; +12 pontos por ajuda dada; −20 por pedido negado; −15 por morar em outra cidade; −15 com mágoa) | O filho também cuida | invenção do jogo | — |
| Um pedido a cada três anos; valores do pedido de dinheiro (4% do patrimônio mais três rendas do filho, entre R$ 2.000 e R$ 60.000); creche de R$ 7.200 ao ano; três meses de aluguel por R$ 4.500 | Os pedidos do filho adulto | invenção do jogo | — |
| A conversa da herança a partir dos 62 anos com R$ 100.000 de patrimônio e dois herdeiros; a contestação de quem ficou de fora um ano depois | A disputa da herança | invenção do jogo (no jogo a contestação acontece em vida e não anula o testamento; na vida real ela corre depois da morte) | — |

## A velhice jogável (fase 14)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| As oito ocupações do aposentado e o que cada uma mexe (custos de R$ 1.800 a R$ 6.000 ao ano; bico de R$ 9.600 ao ano); duas por vez, uma com a saúde abaixo de 25; revisão a cada quatro anos | A rotina do aposentado | invenção do jogo | — |
| Os marcos do neto aos 6, 11, 15, 18 e 23 anos | O neto com nome | invenção do jogo | — |
| A ajuda do filho (até 8% da renda dele, quando o mês não fecha e a reserva é de menos de três meses) | O dinheiro da velhice | invenção do jogo | — |
| Os dois sinais antes do fim (saúde abaixo de 35 e abaixo de 20, a partir dos 70 anos) | Os sinais | invenção do jogo | — |

## A cidade muda com você (fase 15)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Metrô, asfalto, shopping e praça valorizam o imóvel vizinho; violência, enchente e fechamento de fábrica desvalorizam | Os oito fatos do bairro | abstração (o sentido é conhecido; os percentuais de 3% a 12% são do jogo) | — |
| Metrô no Brasil a partir de 1974 (São Paulo); shopping centers a partir de 1966 (Iguatemi, São Paulo), comuns a partir dos anos 1980 | O metrô só aparece em capital e metrópole a partir de 1975; o shopping, a partir de 1980 e fora de cidade pequena | documentado | conferido por busca em 18/12/2026: o metrô de São Paulo começou a operar em 14/09/1974; o Iguatemi abriu em novembro de 1966 (há quem aponte o Shopping do Méier, no Rio, de 1965, como o primeiro) |
| Um fato de bairro a cada dez anos por imóvel, em média | A chance anual de 10% | invenção do jogo | — |
| As doze mudanças da cidade na volta | A volta depois de cinco anos ou mais | invenção do jogo (nenhuma leva nome de lugar real) | — |

## Religião e fé (fase 16)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Como cada tradição chama quem conduz e quem frequenta (padre, pastor, imã, rabino, monge, granthi; os filhos da casa no terreiro) | As palavras de cada tradição | documentado | revisto em 18/12/2026: os termos são os de uso corrente em cada tradição |
| Zakat (islã), tzedaká (judaísmo), dízimo e oferta (igrejas cristãs), langar (sikhismo) | A contribuição e o serviço de cada tradição | documentado | revisto em 18/12/2026: os termos conferem |
| Centros espíritas não cobram pelo atendimento | O texto fala em "contribuição ao centro", nunca em pagamento | documentado | revisto em 18/12/2026: é a regra das federações espíritas (a gratuidade do atendimento) |
| Perseguição policial aos terreiros no Brasil: o Código Penal de 1890 (arts. 156 a 158) e a exigência de registro na Delegacia de Jogos e Costumes na Bahia, revogada em 1976 (Decreto estadual 25.095) | A batida no terreiro, risco de 8% ao ano para quem frequenta até 1975 | documentado (a data); a chance é do jogo | conferido por busca em 18/12/2026: o jornal A Tarde de 16/01/1976 noticia o Decreto 25.095, de 15/01/1976, do governador Roberto Santos, que liberou os terreiros do registro, da taxa e da licença policial. Um artigo dá outro número (1.202) para o decreto da mesma data; o jogo não cita o número |
| O lugar na comunidade (três anos para ser da casa; quinze de casa e oito de serviço para ser referência); prazo de três anos da promessa; a ajuda de R$ 600 ou R$ 1.800; a cobrança a cada quatro anos; a contribuição de 3% da renda | A comunidade | invenção do jogo | — |

## Crime com consequência longa (fase 17)

| Fato | Uso no jogo | Certeza | Fonte |
|---|---|---|---|
| Reabilitação criminal no Brasil, dois anos depois de extinta a pena (Código Penal, arts. 93 a 95) | O prazo já vinha do perfil penal de cada país (`reabilitacaoAnos`); a 57 passa a reabrir com ela o cargo que pede ficha limpa | documentado | conferido por busca em 18/12/2026 para o Brasil (art. 94: dois anos); o prazo dos outros países vem do perfil penal das versões anteriores e não foi refeito |
| Monitoração eletrônica (tornozeleira) no Brasil a partir da Lei 12.258/2010 | A condicional tem tornozeleira de 2010 em diante no Brasil; antes, livramento condicional com apresentação no fórum | documentado | conferido por busca em 18/12/2026: Lei 12.258, de 15/06/2010. Ressalva: em 2010 a lei valia para saída temporária e prisão domiciliar; o uso na condicional é abstração do jogo |
| Tornozeleira em outros países a partir de 2000 | O mesmo, fora do Brasil | abstração (o uso começa em datas diferentes em cada país, dos anos 1980 em diante) | revisto em 18/12/2026: mantido como abstração |
| Livramento condicional depois de cumprido um terço da pena (Código Penal, art. 83) | O jogo simplifica: a condicional vem depois da saída e dura um terço da pena, entre dois e quatro anos | abstração (o jogo não reproduz a progressão de regime) | conferido por busca em 18/12/2026: art. 83 (mais de um terço da pena, para pena de dois anos ou mais, quem não é reincidente em crime doloso); o jogo simplifica |
| Condições do livramento: recolhimento noturno, comparecimento periódico, não sair da comarca (Lei de Execução Penal, art. 132) | As quatro regras da condicional | documentado | conferido em parte por busca em 18/12/2026: o art. 132 da Lei de Execução Penal traz condições obrigatórias e outras a critério do juiz; a lista do jogo segue o texto conhecido do artigo |
| Chance de ser pego ao descumprir (60% com tornozeleira, 30% sem); seis meses de volta à cela | A regra descumprida | invenção do jogo | — |
| Chance de emprego com quem dá uma chance (comunidade 80%, parente 90%, cooperativa 60%); 25 pontos a menos no visto; 15 pontos a menos na guarda | A vida em volta da ficha | invenção do jogo | — |

## Fase 18 — Compartilhar a vida

| Regra no jogo | Fonte | Estado |
|---|---|---|
| A semana do desafio é a semana do calendário ISO 8601 (começa na segunda; a semana 1 é a que tem a primeira quinta-feira do ano), contada em tempo universal para dois aparelhos em fusos diferentes chegarem à mesma. | ISO 8601 (numeração de semanas). O teste confere 1º de janeiro de 2027 (sexta) como semana 53 de 2026 e 4 de janeiro como semana 1 de 2027. | conferido no teste |
| O resumo vai dentro do endereço, compactado (LZW de 12 bits, feito no próprio jogo) e escrito em base64 para endereço. Limite de 3.600 letras. | Decisão de projeto (sem servidor e sem conta, combinado com o dono do jogo). Uma vida de 74 anos medida deu 2.484 letras. | decisão de projeto |
| Sem servidor não há placar do desafio: compara quem troca o link. | Decisão de projeto. | decisão de projeto |

## Fase 19 — O modo rápido

| Regra no jogo | Fonte | Estado |
|---|---|---|
| Para nas decisões de amor, filhos, trabalho, estudo, morte, perda, casa e saúde; não para no dia a dia (a situação comum do trabalho, a conta do mês, o par distante, o bicho de casa); para aos 6, 12, 15, 18 e 60 anos; e nunca anda mais de 8 anos sem parar. | Medida em 10 vidas do berço à morte (`vida57_rapido_medida.test.ts`): média de 24,4 paradas por vida (de 15 a 36); antes da calibragem, de 12 a 51. | medido |

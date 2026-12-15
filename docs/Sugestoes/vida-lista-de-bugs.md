# VIDA — lista detalhada de bugs e inconsistências

## Vidas testadas

1. **Alexandre Andrade — escritório** (Curitiba, 1994–2064, morto aos 70 de infarto) · **7/10** · itens 1–20
2. **Samuel Andrade — traficante** (Guarulhos, 2000–2034, morto aos 34 de insuficiência renal) · **7,5/10** · itens 21–34
3. **Luiz Araújo — guerra** (Registro, 1920–2000, morto aos 80 de AVC) · **6/10** · itens 35–49 (com Lourdes)
4. **Lourdes Moreira — ditadura** (Campina Grande, 1944–1999, morta aos 55 de AVC) · **7,5/10** · itens 35–49 (com Luiz)
5. **Antônio Moreira — bicheiro** (Rio, 1954–2001, morto aos 47 de AVC, v54) · **5,5/10** · itens 50–59
6. **Alaíde Ferreira — escola de samba** (Rio, 1930–1999, morta aos 69 de infarto, v54) · **6,5/10** · itens 60–67
7. **Murilo Freitas — futebol nascendo em 2026** (SP, 2026–2105, morto aos 79 de insuficiência renal, v54) · **8/10** · itens 68–74
8. **Alan Carter — astronauta** (Miami, 1954–2028, morto aos 74 de AVC, v54) · **oportunidade nunca abriu** · itens 75–82
9. **Santiago Collins — astronauta nascendo em 2026** (Nova York, 2026–2110, morto aos 84 de pneumonia, v54) · **2/10** · itens 83–88
10. **Roberto Cinema — diretor de cinema + empresa** (Niterói, 1954–2027, morto aos 73 de câncer, v54) · **diretor ~2/10, empresa ~5/10** · itens 89–97
11. **Theo Ribeiro — diretor 2026 + empresa pelo Patrimônio** (SP, 2026–2084, morto aos 58 de AVC, v54) · **diretor 3/10, empresa 6/10** · itens 98–103
12. **Jorge Barreto — torcida organizada + família/criação** (Rio, 1972–2050, morto aos 78 de AVC, v54) · **torcida 5,5/10, família 6,5/10** · itens 104–110
13. **Manuela Gonçalves — política/partido por dentro nascendo em 2026** (SP/Brasília, 2026–2101, morta aos 75 de infarto, v54) · **7/10** · itens 111–117
14. **Rafael Costa — estelionatário** (Porto Alegre, 1994–2048, morto aos 54 de AVC, v54) · **8/10** · itens 118–124
15. **Marina Costa — música/artística** (Rio, 1994–2067, morta aos 73 de câncer, v54) · **6/10** · itens 125–130
16. **Aurora Almeida — teste no celular simulado** (Santos, 1954–2028, morta aos 74 de AVC, v54) · **mobile parcial** · itens 131–138

Observação do autor incorporada: telas vazias na infância são intencionais (bebê), looping de romance é intencional, existe aposentadoria (exige tempo de contribuição), morte abrupta é natural dependendo da causa. Abaixo, por vida, só o que pareceu bug/inconsistência de verdade, separado de repetição, sugestões e o que funcionou bem.

---

## Padrões repetidos (bugs-mãe em várias vidas)

- **Tela final apaga a carreira / contradiz valores** — itens 35, 36, 50, 60, 68, 80, 89, 100, 102, 105, 117, 123, 130.
- **Off-by-one / idades trocadas** — itens 7, 37, 61, 69, 92, 103, 107, 114, 133, 136.
- **Entrada invisível / busca não acha** — itens 29, 54, 62, 75, 93, 98, 104, 118.
- **Portão/progressão que nunca abre** — itens 64, 76, 83, 93, 98, 104.
- **Cotidiano fora de época / anacronismo** — itens 48, 49, 59, 67, 88, 97.
- **Duplicação de morte/evento** — itens 1, 2, 3, 26, 86, 110, 115, 138.
- **Dinheiro que não fecha** — itens 30, 57, 73, 87, 96, 120, 129, 135.
- **Mobile (só Aurora)** — itens 131, 132, 133, 134.

---


## Bugs, sugestões e o que funcionou — por vida

### Alexandre Andrade — escritório (1994–2064) · 7/10 · itens 1–20

Teste: vida completa de Alexandre Andrade (Curitiba, nascido em 1994, morto aos 70 em 2064), jogada em 2026-12-14/15 em vida-game.pages.dev, no desktop. Personagem: classe média, técnico em Produção Audiovisual, Administração na PUCPR, carreira administrativa até gerente, casou aos 58 com Antonella, sem filhos.

Observação do autor incorporada: telas vazias na infância são intencionais (bebê), looping de romance é intencional, existe aposentadoria (exige tempo de contribuição), morte abrupta é natural. Itens abaixo são só o que pareceu bug/inconsistência de verdade, separados de sugestões.

## Bugs de continuidade / duplicidade

1. **Morte do cachorro Faísca repetida na biografia** — a notícia da morte apareceu repetida para cada familiar e em anos diferentes (2 e 3 anos do personagem), com frase truncada: "A notícia de que você o cachorro Faísca da família morreu...". O luto dos familiares faz sentido; o problema é a repetição longa e a frase quebrada.
2. **Morte da avó Cleusa duplicada e com ano errado** — aparece aos 13 anos rotulada "(2008)" e de novo aos 14 (2008, câncer, aos 82).
3. **Morte da Andreia duplicada** — registrada na fita aos 23 e de novo no "Enquanto Isso" aos 24 (acidente).
4. **Rótulo "Criança" aos 17** — personagem já formado no técnico + ensino médio, ainda rotulado como criança.
5. **Requisito de faculdade desatualizado** — mesmo após concluir o ensino médio aos 17, a tela da faculdade mostrava "ainda não concluiu o ensino médio". Ainda assim aprovou via ENEM (642) em Administração na PUCPR.
6. **Renata casa no mesmo ano do reencontro romântico** — aos 33, reencontro + convite pra café e, no mesmo ano, ela casa com Jorge. Pode ser intencional (azar), mas lê como inconsistência.
7. **Off-by-one nos marcos de idade** — "59 anos com história" exibido aos 58; "61 anos com história" aos 60.
8. **Casa herdada muda de valor** — avaliada em R$ 338.000 na herança (37 anos) e ~R$ 119 mil na venda do inventário (70 anos). Se for depreciação intencional, vale sinalizar; se não, é inconsistência.
9. **Lacunas na fita da vida** — vários anos sem nenhuma entrada (ex.: 45, 51, 54–55, 59, 63–64), o que passa sensação de ano vazio.

## Bugs de sistema / fluxo

10. **Slider de década/ano dessincronizado na criação** — cliquei na década de 1990, a prévia mostrou 1995, mas o personagem nasceu em junho de 1994.
11. **Mesada negativa sem consequência** — aos 7–8 anos o saldo ficou em −R$ 2.272, com custos mensais listados (escola, videogame R$ 30/mês, transporte, alimentação) e nenhum alerta ou bloqueio.
12. **Estágio aprovado sem saída** — aos 16, aprovado na entrevista do estágio administrativo (R$ 600), mas o único botão seguinte era "Recusar" por conflito de horário, sem alternativa de turno. O conflito escola × aprendiz aos 15 também ficou só como fato no feed, sem decisão.
13. **CNH reprovada apesar de respostas seguras** — aos 19, reprovado na prática mesmo com respostas seguras; tirou aos 20. Se for RNG, ok; se for lógica de resposta, revisar.
14. **Saúde divergente na mesma tela** — aos 67, Saúde 12 no topo e 15 na lista.
15. **Felicidade salta dentro do mesmo ano** — no ano do casamento (58), de 71 para 94.
16. **Check-up contradiz o atributo** — aos 60, check-up diz "tudo certo… exercício e sono" com Saúde 32 (frágil, metade da média da idade, 64).
17. **Selo "Dinheiro: Seguro" sem renda** — desempregado dos 61 aos 70, conta caindo de ~R$ 930 mil para R$ 356 mil, e o selo seguiu "Seguro" (breve "Folgado" aos 60–61).
18. **Inteligência congelada** — 80 em todas as leituras da vida adulta/velhice, nunca mudou.
19. **Tela de morte sem atributos finais nem conquistas** — o encerramento mostra retrospectiva/partilha/cartão (ótimos), mas não os atributos finais nem lista de conquistas (objetivos = 0 aos 60).
20. **Empregos da Antonella sem transição narrada** — gerente → vendedora ambulante → feirante → auxiliar de limpeza. Natural para trabalho subvalorizado, mas falta uma linha contando a troca.

## Repetição de templates (observada nesta vida de escritório)

- "Alguém especial — chamar para sair": Letícia, Carolina, Patrícia, Juliana, Vanessa, Renata — desfechos parecidos (sumiço / "não educado" / casa com outro). Looping intencional, mas o texto repete quase igual.
- "Contas de casa": mesmo diálogo aos 22 e aos 28.
- Festival com a Carla: mesmo convite aos 15 e aos 30.
- Entrevistas de emprego: mesmas 2–3 perguntas (pontualidade/ponto fraco) em aprendiz, auxiliar, analista e gerente.
- Feed de trabalho: "milhares de processos" / "mudança virou padrão" repetidos.
- Negócio de amigo como sócio: 42 (lucro R$ 244 mil), 53 (investiu R$ 164 mil, perdeu R$ 139 mil aos 56), 67 (recusou R$ 72 mil).
- Vizinho e a obra: aos 50 e aos 61. Café de reencontro: André (44), Renata (64). Encontro de turma/viagem: 60, 62, 68. Colegas da Antonella no apartamento: 65 e 69.
- Marcos de escritório: "25 anos" (43) e "30 anos" (47, repetido em 47–48).

## Sugestões (não são bugs)

- **Telas vazias de bebê**: um "ainda é cedo pra isso" evita leitura de bug.
- **Aposentadoria visível**: mostrar progresso ("faltam X anos de contribuição") — nesta vida o personagem nunca soube que existia, e os 61–70 viraram limbo de "Sem trabalho".
- **Saúde como relógio**: a queda é quase linear (~2–5/ano, acelera após 65) e a morte veio logo após Saúde 2, sem evento terminal. Se a intenção é morte abrupta natural, ok; um ou dois sinais narrativos antes dariam peso sem tirar a surpresa.
- **Dependência química** apareceu no histórico aos 38 (e uso de maconha aos 27) sem arco/tratamento acompanhado em tela.

## O que funcionou muito bem (pra não mexer)

- Contexto histórico brasileiro datado: Real em 1994, desvalorização em 1999, Orkut/flip/banda larga/smartphone, crise de 2008, pandemia de gripe, IA no escritório em 2030.
- Família reativa: mãe perde emprego → escola pública; lutos derrubam felicidade de forma crível.
- Progressão de carreira com salários e demissões/recolocações.
- Encerramento: inventário com ITCMD, metade aos herdeiros necessários, destino da parte disponível (Antonella + bolsas de estudo), retrospectiva, "Quem ficou" e Cartão da Vida.
- Zero fricção: sem login, sem anúncio, save local confiável (sobreviveu a F5/atualização), temas visuais instantâneos, performance excelente no desktop.

---

---

### vida de traficante (Samuel Andrade)

Teste: Samuel Andrade (Guarulhos, nascido em junho de 2000, família pobre, morto aos 34 em 2034 de insuficiência renal), jogado em 2026-12-15. Entrou no submundo aos 18 como vapor, gerente de boca aos 19, expulso dos Nunes da Fronteira aos 28 e da Rede Baixada aos 31, terminou "por fora", sem filhos, patrimônio final R$ 77.818. Nota dessa vida: 7,5/10.

### Bugs de continuidade / duplicidade

21. **Escolaridade não linear** — repetiu o 8º ano aos 13 e 14; aos 19 aparece "repetiu pela segunda vez na 3ª série", EJA na 3ª série aos 20 e conclusão do ensino médio aos 20. A série anda pra trás sem explicação.
22. **Paçoca: idade × tempo juntos** — "morreu aos 8 anos... Foram 9 anos juntos" (Samuel nasceu em 2000, ela morreu em 2008).
23. **Blocos de ano atrasados** — o bloco "21 anos (2021)" contém eventos de 2020 (covid, renda de 2020); a morte do avô Waldemar aparece como "21 anos (2022)".
24. **Hobby com dois tempos** — instrumento começado aos 9; aos 19 o jogo diz ao mesmo tempo "há 10 anos" e "Pratica há 5 anos".
25. **Mesma lesão reciclada** — nariz quebrado aos 30, 31 e 32 mesmo após "sarou"/cirurgia; costela trincada aos 23, 24 e 25. A lesão não parece ter estado persistente, só o template volta.
26. **Notícia entregue repetida** — morte da avó e perda de emprego do pai entregues a várias pessoas no mesmo ano (mesmo padrão do Faísca na vida do Alexandre).
27. **Troca de facção sem entrada** — Nunes da Fronteira → Rede Baixada sem evento claro de entrada na segunda; a expulsão da Rede Baixada aos 31 pressupõe um vínculo que nunca foi narrado.
28. **Status de relacionamento some** — match com Simone aos 19 ("saindo com"), status voltou a "solteiro" sem término mostrado; namoro pedido aos 25, término aos 29; o resumo final conta "10 anos com Simone, até a separação em 2029", ou seja, conta desde o match, incluindo os anos "solteiro".

### Bugs de sistema / fluxo

29. **Entrada no submundo escondida** — nada na tela de nascimento explica o caminho: é preciso nascer, avançar até os 18, achar "O submundo" pela busca do menu (em Caminhos, aos 0 anos, buscar "traficante"/"crime" retorna nada), aceitar um esquema por fora em "Procurar um contato" e só então liberar "Começar" a carreira. Quem quer testar esse caminho não descobre sozinho.
30. **Valores de trabalho não reconciliam** — preço anunciado ("na sua parte") difere do pago (ex.: carga anunciada R$ 2.803 pagou R$ 15.500); totais do ano ("solto uns R$ 23 mil") não somam as parcelas.
31. **Promoção rápida demais / estágio pulado** — vapor aos 18, gerente de boca aos 19; o estágio "aviãozinho" nunca apareceu como estágio visível, e sócio minoritário/dono do atacado nunca foram alcançados mesmo jogando "ir mais fundo" por anos. O teto da carreira parece inalcançável nesta corrida — a queda vem por expulsão, não por prisão.
32. **Causa da morte desconectada** — saúde destruída por brigas (86 → 18, lesões todo ano, depressão), morte por insuficiência renal sem nenhuma ligação narrada. Morte abrupta é direção artística, mas aqui a causa não conversa com a vida vivida.
33. **Sem evento de X9/informante** — o card da carreira promete "X9 dentro da estrutura", mas em 16 anos de crime o mais próximo foi a investigação. Ou é raro demais, ou não dispara.
34. **Jovem aprendiz reprovado após aceitar** — aos 15, entrevista reprovada apesar de ter aceitado a vaga; o caminho legal nem entrou (mesmo padrão do estágio do Alexandre aos 16: aprovação/recusa confusa).

### Repetição de templates (vida de traficante)

- Cobrança/dívida com fornecedor: todo ano dos 22 aos 34, às vezes 2× no mesmo ano.
- Lesão de briga anual com as mesmas opções (Procurar atendimento / Operar / Aguentar).
- "Um susto com gente do esquema" recorrente.
- Notícias repetidas: pai perde o emprego de diarista; Vanessa aparece com comida/ajuda.
- Trabalhos do ano: "Com cuidado + equipe" sempre deu certo pagando menos; "Rápido + confronto + sem equipe" falhou feio duas vezes (carga perdida, dívida de R$ 7.855 e R$ 5.347). A escolha vira óbvia rápido.

### O que funcionou muito bem nesta vida (pra não mexer)

- Sistema de rumo (ficar na moita / ir mais fundo / sair aos poucos / largar / pedir ajuda) com medidores Exposição, Nome, Calor e Cabeça — ir fundo sobe exposição rápido e a investigação responde a isso; ficar na moita arquiva.
- Eventos grandes específicos: duas guerras de facção (Nunes × Rede Baixada; Rede Baixada × Serra, com mediação e paz), duas disputas de liderança com expulsão, investigação → processo → detenção → advogado → absolvição.
- Economia do crime crível no arco: dinheiro rápido (R$ 11–27 mil/ano fundo × R$ 3 mil na moita), vazando em dívida, advogado (R$ 16.500) e carro roubado (HB20, seguro pagou após meses).
- O corpo cobra: saúde caindo ano a ano, depressão, namoro terminando quando o processo estourou. Sem sermão, só consequência.

---

---

### vida na guerra (Luiz Araújo, 1920–2000) e vida na ditadura (Lourdes Moreira, 1944–1999)

Testes pedidos por Daniel em 2026-12-15: (1) viver um momento histórico como a guerra por dentro; (2) tentar mudar um momento histórico, a ditadura. Ambas jogadas do nascimento à morte, sem conta e sem pagamento.

- **Luiz Araújo**: nascido em julho de 1920 em Registro/SP, morreu em 2000 aos 80 de AVC, patrimônio R$ 4.474, nunca teve emprego fixo, casou aos 49 com Rosa, sem filhos. Nota dessa vida: 6/10.
- **Lourdes Moreira**: nascida em março de 1944 em Campina Grande/PB, morreu em 1999 aos 55 de AVC, patrimônio R$ 4.838, eleita 9 vezes (13 anos como deputada estadual, prefeita em 1980), fundadora do partido clandestino RES, presa política aos 24, filha Elza morta aos 3 anos. Nota dessa vida: 7,5/10.

### Bugs de continuidade / duplicidade

35. **Tela final do Luiz contradiz os anos de casamento** — a tela final dizia "33 anos com Rosa", mas a página de números dizia "casado há 31 anos".
36. **Tela final da Lourdes contraditória sobre filhos e herança** — "Um filho." / "Não deixou filhos" / "Teve um filho: ." (nome em branco) / "Enterrou uma filha, Elza, em 1970", tudo na mesma tela final; e "Deixou R$ 4.838, para Sônia, Maria e Luiz" contra a partilha, que dá tudo (R$ 4.645 após ITCMD de R$ 194) à mãe Sônia.
37. **Idade errada na maternidade da Lourdes** — Elza nasceu em julho de 1967, quando Lourdes tinha 23, mas o texto diz "mãe pela primeira vez, aos 24" (erro repetido na fita).
38. **Evento fora do bloco de ano** — o cruzeiro novo (13/02/1967) apareceu dentro do bloco de 1966 na vida da Lourdes.
39. **Pré-candidatura some sem desfecho** — a pré-candidatura a deputada estadual de 1966 da Lourdes desapareceu sem vitória nem derrota; o painel continuou mostrando filiação ao PTB depois do AI-2 até zerar sem aviso.
40. **Histórico de mandatos contraditório + loop eleitoral** — painel da Lourdes mostra 1975 vereadora cumprida, 1976 não eleita e 1979 deputada cumprida; o prompt de candidatura reaparecia a cada 2 anos mesmo após ela anunciar duas vezes que não disputaria mais eleições (aos 52 e de novo aos 54).

### Bugs de sistema / fluxo

41. **Guerra não é jogável (Luiz)** — sem alistamento, convocação, voluntariado para a FEB ou racionamento com escolha; as Forças Armadas aparecem só como concursos (Academia, Escola de Sargentos, oficial técnico, aluno-soldado da PM), todos bloqueados por "preparo físico insuficiente" mesmo depois de um ano de atletismo. A Segunda Guerra ficou só como manchete no feed, sem efeito em atributo, dinheiro ou família.
42. **Painel eleitoral desligado do regime (Luiz)** — aos 18 (1938), em pleno Estado Novo, o painel oferecia "fundar partido na clandestinidade" e ao mesmo tempo indicava "próxima eleição em 1940" / "já dava para votar", eleição que o regime não tinha.
43. **Eleição municipal geral em 1980 (Lourdes)** — eleição que historicamente não existiu, com decisões de convenção em julho nunca feitas convivendo com as 3 decisões genéricas de campanha.
44. **Retrospectiva trunca e omite eventos históricos** — entradas cortadas em ~60 caracteres; o desembarque da FEB (1944) e a deposição de Vargas (1945) apareceram só no feed ao vivo e não entraram na retrospectiva; texto de 1943 truncado na tela ("Em novembro de 1943 entrou em vigor…"). Também não apareceram início da guerra (1939), fim da guerra (1945), retorno da FEB e racionamento.
45. **RES sem desfecho narrativo (Lourdes)** — aos 41 (1985) o jogo registrou que a Resistência Democrática podia sair da clandestinidade e pedir registro, mas nenhuma ação posterior do partido apareceu; antes disso, o partido ficou dormente por ~10 anos (exposição decaindo a 0, risco a 4%/ano). Os mandatos são descritos quase sempre como "gestão sem grandes marcas" — ela sobe, mas não "faz" nada com o poder.
46. **Dinheiro não recompensa trajetória política** — Luiz, sem emprego fixo nem mandato, deixou R$ 4.474; Lourdes, com 9 mandatos e uma prefeitura, deixou R$ 4.838. Valores quase idênticos apesar de carreiras opostas.
47. **Texto-placeholder visível (Lourdes, 1968)** — "Um conflito de horário ficou sem resolver: o que perdeu as horas não aconteceu inteiro."

### Anacronismos (diálogos genéricos modernos em décadas erradas)

48. **Vida do Luiz** — TV ligada o dia inteiro na Copa de 1930 (TV no Brasil só em 1950); ENEM, cursinho, CNH/autoescola e "áudio de 4 minutos" em 1939; cartão em 1941; "shopping" em 1937; mãe mecânica já nos anos 1920; personagem que "mudou para Brasília" em 1945 (cidade inexistente); colheita de soja em Registro em 1938.
49. **Vida da Lourdes** — ENEM em 1962, "grupo de mensagens" em 1962, opção "Redes e vídeos" na campanha de 1964, "fusão do PTB" anunciada em 1963.

### Repetição de templates (observada nestas duas vidas)

- Luiz: mãe perdendo o emprego de mecânica várias vezes; "Rosa apareceu…" repetida; despejo com texto quase idêntico em 1976 e 1981; tombo/fratura aos 70 e 76.
- Lourdes: texto da consequência da prisão repetido aos 25, 26 e 38 anos.
- Nas duas: eventos históricos nacionais como calendário fixo, sem ramificação — nem a guerra nem a ditadura mudam de rumo, indiferentes às escolhas do personagem.

### Sugestões (não são bugs)

- **Guerra como sistema, não manchete**: um caminho jogável (alistamento/FEB/rationamento/serviço) faria a década de 1940 valer a vida inteira que o Luiz viveu.
- **Consequência maior para a clandestinidade**: a RES muda a biografia da Lourdes (células, prisão, exílio possível), mas não o regime; um desfecho narrativo para o partido fundado fecharia o arco.
- **Filtro de anacronismo por década** nos diálogos genéricos (ENEM, CNH, redes sociais, cartão) — é o mesmo vazamento já visto nas vidas do Alexandre e do Samuel.

### O que funcionou muito bem nestas duas vidas (pra não mexer)

- Datas e conversões monetárias históricas majoritariamente corretas nas duas vidas (quebra de 1929, Revoluções de 1930/1932, Estado Novo, salário mínimo, mil-réis→cruzeiro, Maracanazo, golpe de 1964, AI-5, Diretas, Plano Real).
- Partidos e marcos do regime situados com precisão na vida da Lourdes (PTB/UDN/PSD em 1962, MDB/ARENA no bipartidarismo, "comunista ilegal de 1947 a 1985").
- O subsistema clandestino da Lourdes — célula, jornal no mimeógrafo, recolhimento com nomes de guerra, prisão política com meses de interrogatório, opção de exílio — é o momento mais "jogável" das quatro vidas testadas.

---

---

### vida de bicheiro (Antônio Moreira, v54)

Teste: Antônio Moreira (Rio de Janeiro, nascido em setembro de 1954, família trabalhadora, morto aos 47 em 2001 de AVC em São Paulo), jogado em 2026-12-15 já na versão 54, carreira nova da v53 (jogo do bicho pelo lado da banca). Entrou aos 16 como apontador, gerente de banca aos 17, nunca chegou a banqueiro nem à cúpula, terminou com R$ 0 e dívidas de R$ 53.583 extintas com o espólio. Nota dessa carreira: 5,5/10.

### Bugs de continuidade / duplicidade

50. **Tela final apaga a carreira** — retrospectiva diz "nunca teve emprego fixo" sem mencionar bicheiro/gerente de banca; categoria Carreira só como "O trabalho" genérico; álbum com "Relacionamentos 0" apesar do namoro com Tereza (15–17 anos).
51. **Fatos depois da morte na retrospectiva** — inclui primeiro computador, primeiro celular e rachadura do Corredor Oeste após a morte aos 47; e amontoa eventos contraditórios no mesmo ano (aos 16: largou a escola, terminou o fundamental, começou o ensino médio e foi exemplo na prova).
52. **Rótulos e escolaridade desencontrados** — "AGORA: Criança" aos 17; EJA aos 15 mas "9º ano" no painel; "último ano do fundamental" cursando o 7º ano; "1ª série" com concordância errada.
53. **Medidores com rótulo atrasado** — nome 15 rotulado "ninguém"; atividade "por fora" muda sozinha (furtos e roubos → contrabando → comércio clandestino) sem evento que explique.

### Bugs de sistema / fluxo

54. **Descoberta da carreira escondida** — buscar "bicho", "banca", "apontador" ou "jogo" em Caminhos (aos 0, 11 e 12 anos) não mostra nada; a aba Submundo só aparece aos 16 e o cartão "Bicheiro" fica no fim da lista, com requisito só de idade ("a partir dos 16"), sem custo, atributo ou pré-requisito — contra a promessa da v54 de requisitos de entrada claros.
55. **Sem banca de verdade** — 4 degraus-rótulo (apontador, gerente de banca, banqueiro, cúpula), nenhum limiar de promoção mostrado; aba "Organização" diz "Nenhuma organização conhecida" mesmo como gerente. Ponto, proteção e patrocínio de escola de samba só existem na frase do cartão, sem mecânica. Nunca chegou a banqueiro mesmo com nome 45 e exposição 58–80+.
56. **Trabalhos genéricos com nome autêntico** — levar resultado, recolher dinheiro, anotar apostas na esquina, vender pule no salão, cobrir aposta grande; mas sempre as mesmas opções "com cuidado/rápido" + "levar a equipe" do sistema genérico de crime.
57. **Dinheiro opaco** — renda automática anual alta (Cr$ 95 mil em 1980, Cr$ 133 mil em 1982) e patrimônio de Cr$ 757 mil aos 29, mas conta alternando "no vermelho/no limite" por custos anuais não explicados; confisco de R$ 61.931 em 1999 e insolvência sem arco narrado.
58. **Rivais de outro crime** — a guerra é contra "Alves/Corredor Oeste da Fronteira" (contrabando genérico), não guerra por pontos do bicho; reentrada após largar o esquema funciona, mas apaga a continuidade.

### Anacronismos

59. **Compras e cotidiano fora de época** — tela de criação diz "a moeda é o real brasileiro" para 1954; compras em 1983 sem filtro de época (Samsung, Nike, IKEA, Zara, celulares, computadores, consoles); shopping em 1969; assalto a celular em 1987; CVV 188 em 1988; mensagem "com emoji" em 1992; anúncio de carro "rodou em aplicativo" em 1983; e-sports/Counter-Strike listados aos 11 (portão por idade, não por era); apagão de jun/2001–fev/2002 lançado aos 46, antes da morte em 2001.

### Repetição de templates

- "Despejo" idêntico aos 22, 27, 32, 37 e 45 anos — a promessa anti-repetição da v53/v54 não se sustenta aqui.
- Mãe perdendo o emprego de técnica de enfermagem aos 5 e 11; óculos/percepção aos 10 e 11; "repetiu o 7º ano" aos 13 e 14; mesmo diálogo do Gilberto aos 37 e 40; "A crise passou. Você preferiu não olhar para trás" repetido.
- Investigação/processo/susto com o esquema em loop, igual à vida do traficante.

### Sugestões (não são bugs)

- **Banca como sistema**: ponto com território, apontadores nomeados, proteção com custo, escola de samba cobrando patrocínio e guerra por pontos dariam ao bicho o que a clandestinidade deu à Lourdes.
- **Limiares visíveis de ascensão** (nome/exposição/dinheiro para banqueiro e cúpula), como o risco visível prometido no astronauta da v53.
- **Retrospectiva reconhecer a carreira** — 31 anos de bicho não podem virar "nunca teve emprego fixo".

### O que funcionou bem nesta vida (pra não mexer)

- Camada histórica nacional forte e datada (golpe de 1964, AI-5, cruzeiro novo, Plano Cruzado, Collor, impeachment, Senna, Plano Real, câmbio e genéricos em 1999, Sydney 2000) e moedas/conversões corretas (1967/1986/1989/1993/1994).
- Marco de 1993 (juíza condenando a cúpula do bicho) no ano certo do caso Castor de Andrade.
- Nomes dos trabalhos com sabor autêntico; largar e voltar ao esquema pelo contato funciona.

---

---

### vida na escola de samba (Alaíde Ferreira, v54)

Teste: Alaíde Ferreira (Rio de Janeiro, nascida em agosto de 1930, família trabalhadora, morta aos 69 em 1999 de infarto), jogada em 2026-12-15 na versão 54, carreira nova da v53 (escola de samba). Unidos do Morro da Fé, Série Prata: componente de ala (1951) → ritmista da bateria (23) → compositora (27) → puxadora de samba (31); perdeu a eleição para presidenta aos 40 por quarenta votos. Costureira a vida toda, 3 filhos, 3 netos, patrimônio final R$ 2.191. Nota dessa carreira: 6,5/10.

### Bugs de continuidade / duplicidade

60. **Tela final apaga a escola** — "O que marcou esta vida" e "Em números" citam só costura (1951–1992), maridos, filhos e patrimônio; Unidos do Morro da Fé, puxadora de samba e 69 carnavais somem dos destaques (só o álbum lista as colocações ano a ano). A torcida organizada também some.
61. **Idades/anos trocados** — irmão Roberto "morreu aos 2 anos (1933)" sob cabeçalho de 1932; pai morto com "6 anos com ele" sob cabeçalho dos 5; Jefferson nascido em dezembro de 1957 (ela fez 27 em agosto) mas a linha diz "mãe pela primeira vez, aos 28"; mãe morta aos 55 dela com "56 anos com ela na sua vida".

### Bugs de sistema / fluxo

62. **Entrada invisível** — buscar "samba", "escola", "carnaval" e "escola de samba" em Caminhos, Menu, Trabalho e Hobbies retorna zero aos 0, 17 e 18 anos. A escola só aparece aos 21 (1951), num diálogo na virada do ano ("A ESCOLA DO BAIRRO — Entrar na escola e sair na ala"), depois de entrar na torcida organizada (Charanga Rubro-Negra) — nada na interface explica esse gatilho.
63. **Ciclo manual só no primeiro ano** — 1951 tem a sequência completa (enredo entre 4 temas → disputa de samba → barracão → ensaios técnicos → desfile → apuração: 11º, 85,9 pontos). Nos 68 anos seguintes os botões somem, as etapas viram "feito" e a apuração é automática na virada do ano, com a mesma frase-modelo (quase sempre 14º, 84–85 pontos, melhor/pior quesito rotativo). Nunca há tabela com as nove notas.
64. **Sem promoção nem rebaixamento** — dezenas de 14ºs lugares na Série Prata em 69 carnavais, sem subir nem cair de grupo. Ou a Série Prata não rebaixa, ou é bug.
65. **Escola paga zero e custa zero** — nenhum cachê, prêmio ou custo; a opção "pagar a própria fantasia" não debita nada. A renda é toda do emprego genérico de costureira, cuja vaga anunciava Cr$ 1.849/mês e pagou Cr$ 585/mês.
66. **Cargos substituem sem acumular** — cada clique troca o cargo anterior, sem títulos acumulados nem renda; porta-bandeira vem fundida ao mestre-sala, sem opção separada para personagem feminina; passista/carnavalesca exigem habilidades que sobem devagar demais para alcançar na vida útil (dança começou aos 23, aos 31 ainda insuficiente).

### Anacronismos

67. **Cotidiano fora de época** — ENEM com nota 614 em 1948 (criado em 1998); fatura de cartão e cadastro de devedores em 1951–52; "uso compulsivo de telas e redes" aos 45 (1975). A escola não muda com a história: mesmo texto e Série Prata de 1951 a 1999, sem Sambódromo (1984), TV ou profissionalização.

### Repetição de templates

- Apuração automática com a mesma estrutura de frase por 68 anos (lugar/pontos/melhor/pior quesito rotativos).
- Escola quase não cruza com a família: único cruzamento explícito foi a bateria da torcida convidada para ensaio técnico da escola, aos 26.

### Sugestões (não são bugs)

- **Ciclo manual todo ano, ou pelo menos nos anos de cargo alto** — enredo/disputa/barracão/ensaios/desfile/apuração com tabela dos nove quesitos é o coração prometido na v53; hoje acontece uma vez.
- **Sobe e desce de verdade** entre grupos, com consequência (orçamento, prestígio, risco de a escola acabar).
- **Dinheiro da escola**: cachê de puxadora/compositora, custo de fantasia, prêmio por colocação — hoje a carreira é financeiramente invisível.
- **Eras do carnaval**: Sambódromo, TV, profissionalização mudando o texto e as opções ao longo das décadas.

### O que funcionou bem nesta vida (pra não mexer)

- Primeiro carnaval completo e jogável, com escolhas reais em cada etapa.
- Limiares com sabor próprio: música para a bateria (teste reprovado aos 18 e 20, aprovado após treino), "a velha guarda não vota em quem tem menos de 35" para a presidência, eleição perdida por quarenta votos.
- Os nove quesitos citados são os corretos (Enredo, Harmonia, Samba-enredo, Bateria, Fantasias, Alegorias e adereços, Comissão de frente, Evolução, Mestre-sala e porta-bandeira); conversões de moeda tratadas (Cruzado 1986, Real 1994).

---

---

### carreira esportiva nascendo em 2026 (Murilo Freitas, futebol, v54)

Teste: Murilo Freitas (SP, nascido em agosto de 2026, morto aos 79 em 2105 de insuficiência renal em Buenos Aires), jogado em 2026-12-15 na versão 54, a pedido de Daniel (carreira esportiva nascendo em 2026). Meia: base do Palmeiras (peneira reprovada aos 11, aprovado aos 14), profissional aos 17 (2043), campeão Paulista 2045 e da Série A 2047, Rosario Central e San Lorenzo, seleção com Copa de 2050 (quartas), aposentadoria por escolha aos 33. 16 temporadas, 3 clubes, 441 jogos, 89 gols. Nota dessa carreira: 8/10 — sistema completo, a melhor testada até aqui.

### Bugs de continuidade / duplicidade

68. **Tela final com valores divergentes** — "Deixou ARS 88,6 mi" vs partilha de ARS 78,2 mi; patrimônio ARS 77,6 mi vs herança ARS 73,0 mi; "Quem ficou" chama Felipe de "amigo no time do bairro" (foi namorado); casa da família vendida no inventário embora já vendida em vida. (A carreira esportiva em si é reconhecida direito: "Futebol profissional (2044–2059): 16 temporadas, 3 clubes, 441 jogos, 89 gols".)
69. **Off-by-one e contagens erradas** — "36 anos com história" aos 35, "24 anos" aos 23; mãe morta aos 64 em 2060 com "34 anos com ela" tendo o personagem 33; tempo de prática simultâneo como "há 5 anos" / "4 anos" / "2 anos" aos 11; cachorro morto aos 13 com "14 anos juntos" (nasceu em 2026, cão morreu em 2036 — 10 anos; mesmo erro nas 2 vidas 2026 testadas).
70. **Felipe nunca termina** — namoro dos 50 aos 59, mas o mesmo evento "Felipe" repete literal aos 64, 65, 67, 77 e 78 anos, e despejo "no sofá do Felipe" aos 66/71/76, como se nunca tivessem terminado.

### Bugs de sistema / fluxo

71. **Entrada duplicada** — em Caminhos > Futebol o explorador é excelente (base ~6, profissional ~17, técnico de seleção em ciclo de 4 anos), mas o botão "Começar a praticar" não matricula: joga para "Minha Semana" vazia. A entrada real é Minha Semana > Corpo e mente > Jogar bola > "Levar o futebol a sério". Nascimento também exige trocar país e estado em duas decisões separadas.
72. **Técnico é emprego genérico** — "Do campo para o banco" vira auxiliar no San Lorenzo por 3 anos, demitido num "corte de pessoal", sem camada tática, escalação ou caminho até técnico de seleção (a promessa do explorador). Depois vira vida comum, com pensão assistencial aos 65 por falta de tempo de contribuição.
73. **Escala de dinheiro explode** — explorador promete R$ 4,8–6 mil, cartão profissional mostra bruto R$ 28,4 mil/mês; na Argentina o salário salta de ARS 80 mil/mês para ARS 71–105 milhões/mês sem conversão coerente, e a taxa de transferência é debitada da conta do jogador. Pós-aposentadoria, o patrimônio vira montanha-russa ("o que sobrou" repetido aos 39/49/59/69/79).

### Anacronismos / futuro

74. **Futuro é colagem de manchetes** — pool de eventos plausíveis sem data própria nem acúmulo (base na Lua 2040, Marte 2047, fusão 2078), reaparecendo em anos errados ("zebra no Mundial" em 2058, que não é ano de Copa). O cotidiano não muda: em 2050 a concessionária vende Citroën C3, Fiat Mobi, Hyundai HB20 e Renault Kwid a gasolina "zero quilômetro", apesar de "elétricos majoritários" em 2039; dinheiro segue em R$/ARS atuais, sem inflação futura; sem eleições/guerras nomeadas nem mudanças de regra do futebol em 2030–2100.

### Repetição de templates

- Desfechos literais repetidos: "eliminado ... para o um time das divisões de baixo" (erro de concordância repetido); campanhas de copa sempre "chegou à final e perdeu" (2046/2059).
- Fora do futebol: mesmo diálogo do Felipe, despejos, "Ámbar percebeu que você não andava bem" e crises financeiras idênticas por décadas; "a capitão" no feminino para o Murilo; casa comprada tratada como "de aluguel" nos anos seguintes; mãe perde o emprego de porteira duas vezes (aos 7 e 18 dele); os três avós morrem aos 85 em anos seguidos (2054/2055/2056).

### Sugestões (não são bugs)

- **Técnico com sistema próprio**: escalação, tática, ciclo de seleção como o do jogador — hoje é o elo fraco de uma carreira forte.
- **Futuro com cotidiano**: carros, tecnologia e dinheiro mudando de verdade conforme as manchetes disparam, não só o feed.
- **Unificar a entrada** do esporte num lugar só (Caminhos matricula de verdade, ou aponta para a Minha Semana).

### O que funcionou bem nesta vida (pra não mexer)

- Peneira reprovável com dica de treino; posição escolhida com peso de atributos; clube nomeado com tabela, elenco, moral, minutos, gols/assistências e cartões.
- 5 jogos decisivos por ano com decisões e desfecho narrado, convivendo com o resumo automático da temporada — o automático não apaga o sistema (diferente da escola de samba).
- Seleção com disputa de vaga nomeada (fora em 2047 por João Miguel Marques, estreia marcando em 2049, Copa 2050) e ciclo de 4 anos coerente até 2102.
- Transferências com consequência ("testar o mercado" custou renovação menor), lesões com escolha de reabilitação, aposentadoria por escolha com resumo da carreira.

---

### carreira de astronauta (Alan Carter, v54)

Teste: Alan Carter (Miami, EUA, nascido em dezembro de 1954, família/era "desde 1900", década de 1950; atributos maximizados para a seleção: Físico 100, Inteligência 100, Saúde 89), jogado em 2026-12-15 na versão 54, a pedido de Daniel (testar a carreira de astronauta, última carreira nova da v53 ainda não testada). Formou-se em Engenharia Mecânica aos 23 (1977), foi gerente de fábrica, demitido aos 47 e aos 68; morreu aos 74 em 2028 de AVC, patrimônio US$ 507.299, herança integral para o estado (sem herdeiros). A oportunidade de astronauta nunca abriu: seleção, treinamento e missões não puderam ser testados nesta vida. Nota de acesso: abaixo do bicheiro (5,5/10) — pior que um reskin jogável, é uma ficha escondida atrás de uma porta que nunca abre.

### Bugs de continuidade / duplicidade

80. **Tela final apaga a ambição** — retrospectiva consistente com a vida jogada como engenheiro ("Engenharia industrial (1977–2022): 34 anos, na Ponte Alimentos; de engenheiro de produção júnior a gerente de fábrica", "Não teve filhos"), mas zero menção a astronauta, espaço ou à tentativa frustrada de entrar na carreira em 15 anos de elegibilidade declarada.
81. **Eventos datados deslocados em um ano** — Apollo 11 (20/jul/1969) sob o título de 14 anos/1968; Martin Luther King Jr. (abr/1968) sob 13 anos/1967; Challenger (jan/1986) sob 31 anos/1985. Padrão sistemático entre título do ano, fita do tempo e data real.
82. **Moedas e divergências na vida nos EUA** — vida em Miami exibindo moedas brasileiras na linha do tempo (Cr$, NCr$, Cz$) enquanto cabeçalho/fichas usavam US$; morte da mãe registrada de forma divergente entre diálogo (27 anos dele) e fita do tempo (26 anos/1981); aos 37 anos, texto ainda dizia que Alan morava com o pai, apesar da trajetória adulta.

### Bugs de sistema / fluxo

75. **Entrada invisível** — "Astronauta" não aparece em nenhuma busca principal: Caminhos (busca), Menu central, aba "Caminhos de carreira" do Menu, lista "Profissões (23)" do explorador de carreiras e filtro "Por oportunidade" em Trabalho retornaram zero aos 14, 18, 23 e 39 anos; "espaço" e "NASA" também sem resultado. Único caminho encontrado, aos 23 anos: Caminhos → Trabalho → Procurar trabalho → Explorar tudo → buscar "astronauta" → "Ver também as que estão fora de alcance agora" → Ciência e universidade → Astronauta.
76. **Requisitos atendidos, porta nunca abre** — a ficha dizia apenas "por oportunidade · serviço público · fora de alcance agora", com requisitos "a partir de 26 anos" e "saber matemática o bastante". Aos 26 anos ambos apareciam como "Atende", mas a ficha continuou "fora de alcance agora" para sempre. Dos 26 aos 41 anos, chequei repetidamente: Caminhos → Vida pública sempre "Nenhum edital para você este ano"; nenhuma peneira de astronauta; "portas abertas" em Hoje sem porta de astronauta. Resultado: seleção nunca acessada, treinamento de dois anos nunca acessado, missões voadas: 0.
77. **Restrição de país/era não explicada** — a nota da v53 anuncia astronauta "restrito a países/épocas com programa espacial", mas nada na interface explica programa espacial, país elegível, era válida, diploma específico, exigência de piloto/militar, gates de Físico/Saúde/Inteligência ou idade máxima. O jogador não tem como saber se está inelegível ou só esperando. Hipóteses não confirmadas para a oportunidade nunca disparar: (1) a tag de era "desde 1900" pode tornar os EUA inelegíveis silenciosamente; (2) evento aleatório raro que não ocorreu em 15 anos elegíveis; (3) exigência oculta de emprego prévio em Ciência/pesquisa ou Forças Armadas; (4) vínculo a anos/marcos específicos de seleção não explicados.
78. **Templates de outra categoria** — os textos "Como se entra" e "Como se cresce" da ficha são genéricos de Ciência/universidade (iniciação científica, mestrado, docência, bolsas/editais): nada de seleção de astronauta, treinamento ou missões. O salário "a partir de" subia com a idade/experiência (US$ 1.188 aos 23, US$ 1.568 aos 26, US$ 2.582 aos 39) mesmo com a carreira permanentemente fora de alcance.

79. **Forças Armadas também inalcançável sem explicação** — aos 18 anos, "Forças Armadas" aparecia "fora do alcance" sem dizer o porquê, fechando em silêncio uma rota plausível de entrada para astronauta.

### Repetição de templates

- Nenhum edital/peneira/porta em 15 anos de elegibilidade declarada (26–41) — a ausência é o template aqui: a mesma ficha "fora de alcance agora" sem nunca mudar de estado nem explicar o porquê.

### Sugestões (não são bugs)

- **Explicar a restrição na ficha**: país/era elegíveis e o que falta para entrar (diploma, carreira prévia, atributos), como os requisitos claros prometidos na v54.
- **Mostrar onde/quando a oportunidade aparece** (edital anual? evento raro? marco histórico?) e garantir o disparo dentro da janela elegível para quem atende aos requisitos exibidos.
- **Textos próprios de entrada/crescimento**: seleção → treinamento de dois anos → missões em cinco etapas com risco visível, como prometido na v53 — hoje a ficha usa template de Ciência/universidade.
- **Reconhecer a ambição não realizada** na retrospectiva quando o jogador tentou entrar e a porta nunca abriu.

### O que funcionou bem nesta vida (pra não mexer)

- Tela final consistente com a vida efetivamente jogada como engenheiro (carreira, patrimônio, ausência de filhos), sem contradições grosseiras nela — o problema é o que ela omite (a tentativa de astronauta), não o que afirma.
- Várias idades conferem na tela final (ex.: morte da mãe aos 62 dela/26 dele em abril de 1981; pai aos 80, infarto, quando Alan tinha 41).

### Lacuna de cobertura (não é veredito sobre o sistema)

Seleção, treinamento, missões, patentes, renda de astronauta e consequências de falha/morte em missão **não foram observados** nesta vida porque a oportunidade nunca disparou. Nada se afirma sobre esses sistemas — só sobre acesso e clareza, que falharam. O Brasil também não foi testado nesta vida: não há evidência direta de que force outro país, mas também não se confirmou que funcione.

---

---

### astronauta nascendo em 2026 (Santiago Collins, v54)

Teste: Santiago Collins (Nova York, EUA, nascido em junho de 2026 no modo "Hoje", atributos maximizados: Saúde/Físico/Inteligência 100/100/100), jogado em 2026-12-15 na versão 54, a pedido de Daniel para testar a hipótese de que o bloqueio do Alan (1954) era a parte histórica pouco trabalhada. Engenharia Mecânica aos 23, gerente de fábrica, empório com a irmã, morto aos 84 em 2110 de pneumonia, herança US$ 0 com dívidas extintas. Hipótese não confirmada: o defeito reproduziu idêntico. Nota da carreira: 2/10.

### Bugs de sistema / fluxo

83. **Portão "por oportunidade" nunca abre, também em 2026** — cartão de astronauta só aparece em "fora de alcance" (Ciência e universidade); aos 26 anos, com diploma e os dois requisitos "Atende" ("a partir de 26 anos", "saber matemática"), continua "fora de alcance agora", sem botão de candidatura, seleção ou treinamento. Checagens aos 18, 21, 26, 30 e 35: nenhum edital em Vida pública, nenhuma mudança de estado em 17 anos. Reproduz exatamente o item 76 (Alan, 1954) — o bloqueio não é histórico nem falta de requisito.
84. **Texto manda para onde não existe** — a ficha diz "Não há vaga aberta: chega por teste, convite ou contrato" e "Em Outros caminhos, como cada uma começa", mas em Outros caminhos > Caminhos de carreira a busca "astronauta" retorna "Nenhum caminho". Busca em Caminhos também retorna "Nenhum caminho com 'astronauta'".
85. **Sem curso aeroespacial** — na busca de cursos só há Civil, Mecânica, Produção, Matemática/Estatística, Computação etc.; nada de engenharia aeroespacial/física aeroespacial para preparar a entrada. Texto de entrada do cartão segue genérico de docência/mestrado (item 78).

### Bugs de continuidade / duplicidade

86. **Duplicações na retrospectiva** — notícia da morte da cachorra Maya duplicada (aos 6 e 9 anos); aniversário de 18 duplicado; formatura aos 23 e 24. Pai morre "em abril" de 2081 sob cabeçalho de 54 anos/2080.
87. **Dinheiro oscila sem explicação** — pico US$ 781.276, queda para US$ 222.866 aos 58, US$ 12 mil, venda da casa por US$ 212.271; negócio com a irmã: texto diz US$ 21.177 do bolso, modal da escolha dizia −US$ 15 mil. Salário de engenheiro júnior de US$ 10.532/mês, alto para júnior.

### Anacronismos / localização

88. **Cotidiano brasileiro em Nova York** — kombi fretada (3 anos), "passo o ponto" (4), farofa (6), churrasco/padaria repetidos. Localização fraca fora da camada de notícias (SAT e carteira escalonada 16/17/18 estão corretos para os EUA). Nas notícias do futuro há base na Lua (2035) e pouso em Marte (2055), mas o jogador nunca acessa a carreira.

### Sugestões (não são bugs)

- **Garantir o disparo da oportunidade** dentro da janela elegível para quem atende aos requisitos exibidos — ou explicar na ficha o que falta de verdade (carreira prévia, edital anual, marco histórico).
- **Caminho de carreira próprio** em Caminhos (como o futebol tem), em vez de cartão escondido em "fora de alcance" com template de docência.

### O que funcionou bem nesta vida (pra não mexer)

- Entrada no modo "Hoje — 2026" clara, com texto explicando que anos/países futuros nascem do ano atual; seletor de país funcionou (América do Norte > Estados Unidos).
- Camada de notícias futuras coerente em espírito (óculos com mapa 2032, base na Lua 2035, carne cultivada 2041, vacinas para tumores 2051, Marte 2055, fusão 2072); SAT e carteira de motorista corretos para os EUA.

---

### diretor de cinema e empresa própria (Roberto Cinema, v54)

Teste: Roberto Cinema (Niterói, nascido em março de 1954, morto aos 73 em 2027 de câncer), jogado em 2026-12-15 na versão 54, a pedido de Daniel (fazer a carreira de diretor de cinema e tentar a de empresa junto). Caminho construído: teatro amador desde os 18, grupo Pano de Boca aos 28, agente aos 29, convite para viver de atuar só aos 42, protagonista em "A Memória Calada" (2003), escritor com 2 livros lançados ("A casa do fim da rua" e "As cartas que não mandei"). Empresa: Estúdio Roberto (estúdio de foto e vídeo) fundado em casa aos 31, fechado no ano 2. Patrimônio final R$ 438.895. Notas desta vida: diretor de cinema ~2/10 (não destravou pelo caminho ator+escritor), empresa própria ~5/10 (estrutura real, economia punitiva).

### Bugs de continuidade / duplicidade

89. **Tela final apaga o escritor** — reconhece Atuação (22 trabalhos, 1 protagonista) e Escritório (1973–1996) e o Estúdio Roberto (1985–1986, fechado), mas não reconhece escritor apesar de 2 livros lançados, nem diretor de cinema (que nunca foi exercitado).
90. **Atuação "desde 1982"** — a tela final data a atuação do início do grupo (1982), embora a carreira profissional tenha começado só aos 42 (1996), com teste mensal de 5 frentes.
91. **Grupo resetado e recriado com o mesmo nome** — o Pano de Boca acabou aos 40 e público/currículo resetaram; o grupo seguinte reutilizou o mesmo nome. Relato de "acabou depois de 12 anos" aparece aos 51 (sobre 1994) e de novo aos 53.
92. **Duplicações de idade/estado** — Sônia morre aos 85 duas vezes (24 e 25); demissão repetida no mesmo ano aos 31; fita com "17 anos (1972)" antes de "18 anos (1972)"; Rafael pai aos 18/19 conforme o trecho; "você namora Nair/Cristiane" com casados há 14+ anos (35, 59); bodas de prata aos 63 contadas de 1992 (namoro), não do casamento de 1999.

### Bugs de sistema / fluxo

93. **Diretor de cinema inalcançável/descobrível zero** — buscar "diretor de cinema", "direção" e "cinema" em Caminhos e no Menu aos 0, 12, 18, 49 e 60 anos retornou vazio; não há profissão/caminho de diretor na lista de carreiras (só "Música, cena e dança" genérico), nem curso de cinema/teatro/fotografia em Estudos. Mesmo completando ator protagonista (público lotado aos 48–49) E escritor (2 livros com boas resenhas aos 59–60), nenhum convite de direção, ação "dirigir" ou porta em "Portas Abertas" apareceu até a morte aos 73. As seis etapas do filme e os financiamentos por era (Embrafilme/lei/edital/streaming) não puderam ser exercitados. Hipóteses não confirmadas: exige prêmio (nunca veio apesar de protagonista lotado), tier Estrela (nunca alcançado), outra via (fotógrafo/produtor profissional, não levados a carreira principal) ou gatilho aleatório raro. Mesmo padrão do astronauta (itens 75–88).
94. **Prêmios nunca vêm** — ficha seguiu "nenhum" prêmio mesmo após protagonista com público lotado; sem prêmio, o possível gatilho para direção (se existir) fica inalcançável.
95. **Empresa própria: estrutura real, economia que mata** — entrada descobrível em Caminhos > Trabalho > Negócio próprio, mas não há produtora de cinema (o mais próximo é "estúdio de foto e vídeo"). Gestão do ano 1 com agenda de 5 decisões (divulgar, contratar Hilda, regularizar na Receita, negociar contrato grande, seguir normal). Balanço inviável: faturamento Cr$ 2,5 mi × custos Cr$ 9,8 mi = prejuízo Cr$ 7,3 mi, retirada zero; fechou no ano 2 (equipamentos vendidos por Cz$ 2.520, Cz$ 28.679 saíram do bolso). Custos do 1º ano foram 3,3× o custo de fundação (Cr$ 2.925.560 em casa) e 4× o faturamento — empresa pequena não sobrevive ao ano 1. Não deu para testar lucro sustentado, crescimento ou venda.
96. **Salário de escritor incompatível** — R$ 1.922/mês em 2013 como escritor, incompatível com o patrimônio acumulado via atuação paralela; a carreira literária não se sustenta sozinha nos números exibidos.

### Anacronismos

97. **Cotidiano fora de época** — ENEM aos 18 (1972, décadas antes de existir); jovem aprendiz moderno aos 15 (1969); teste de gravidez de farmácia em 1972; diálogo de licença-maternidade masculino aos 20; emoji em mensagem de 1984; e-mail em 1989; comercial de "banco digital" em 1994; custos de estrear obra dobrando em 1 ano (Cr$ 51.871 aos 28 → Cr$ 110.812 aos 29); Tancredo/Plano Cruzado agrupados confusamente em 1985/86.

### Sugestões (não são bugs)

- **Mostrar "o que falta para dirigir"** na ficha de ator/escritor, como o jogo já faz com público/currículo — hoje o jogador não sabe se falta prêmio, tier, outra via ou só sorte.
- **Premiar o protagonista lotado** ou explicitar o limiar de prêmio/tier para o convite de direção; garantir disparo dentro de uma vida que completou ator + escritor.
- **Suavizar os custos do 1º ano de empresa** (ou escalar faturamento inicial) para a gestão ser jogável além do fechamento no ano 2; incluir produtora como tipo de negócio para a via cinema→empresa funcionar.

### O que funcionou bem nesta vida (pra não mexer)

- Estrada de ator com textura: teatro amador, grupo, agente, público fiel, teste mensal de 5 frentes (série, comercial, longa, curta, novela) e cachês nomeados a partir dos 42 (R$ 21 mil pelo curta "Avenida Central").
- Via escritor funcional: conto premiado aos 56 abre "Um livro", 2 livros com 1ª tiragem vendida e resenhas boas.
- Empresa com agenda de gestão de verdade (divulgar/contratar/regularizar/negociar) e conversão do Plano Cruzado correta no fechamento (1986).
- Tela final reconhece atuação e o estúdio fundado/fechado, com partilha detalhada (Cristiane R$ 316.224 com meação, Rafael R$ 113.235, ITCMD/custas R$ 9.436).

---

### vida do Theo (diretor 2026 + empresa pelo Patrimônio, v54)

98. **Diretor de cinema não existe no Menu/Outros Caminhos** — categorias de Caminhos de carreira (Esportes 14, E-sports 6, Automobilismo 1, Profissões 23, Clubes/comando 11) sem Diretor de cinema; "diretor" no Menu = técnico de futebol, diretor de clube e Empresário; Outros Caminhos > Arte só oferece música/teatro/dança. Buscas por diretor de cinema/cinema/filme/roteirista/produtor vazias.
99. **Direção é peça em 4 etapas, não filme em seis** — "Casa de Vidro" (2071–2074) por R$ 6.100, crítica consagrou, público/dinheiro nenhum; sem financiamento/streaming, orçamento de filme ou bilheteria. Aba "O que ficou" dizia "Nada terminado ainda" após a estreia.
100. **Empresa grande do Patrimônio invisível na timeline e na tela final** — Vila Nova Loja fundada aos 54 (metade R$ 209 mil, sócia Beatriz Arantes) nunca mostrou receita/lucro/crise e sumiu da tela final, que só lista o Estúdio Theo pequeno.
101. **Sistemas de empresa separados sem ponte** — Estúdio Theo (Caminhos > Negócio próprio, 9 anos de lucro) não aparece em Patrimônio > Minhas empresas ("Nenhuma empresa ainda").
102. **Tela final contradiz partilha e apaga carreira** — "Deixou R$ 201 mil, para Lívia, Miguel e Clara" vs partilha de R$ 313.838 só para Lívia e Miguel; "trabalhou sobretudo como auxiliar de creche" apaga fotógrafo/produtor; credita "1 trabalho no cinema" a temporada de peça.
103. **Duplicações/idades** — cachorra Paçoca "morreu aos 16 anos… Foram 17 anos juntos" com Theo aos 14; Habilidades "pratica há 4 anos" aos 21 para atividade desde os 15; histórico de Teatro "Começou: ler, aos 8"; aprovação no Técnico duplicada aos 34; festa de 15 anos repetida aos 51/53/56; Público/Currículo do Coletivo zeraram 41→42; salário variou sem explicação (R$ 4.670 vs R$ 3.880/3.190).

---


### Jorge Barreto — torcida organizada + família/criação (1972–2050) · torcida 5,5/10, família 6,5/10 · itens 104–110

104. **Progressão da torcida travada** — organizador de caravana dos 16 aos 78; diretor/vice/presidente/velha guarda nunca apareceram. Banimento de 3 anos aos 46 não impediu cantar clássico contra o Fluminense aos 49. Contador de vida (17 jogos/2 caravanas/3 confusões) não bate com as ações clicadas. Busca em Caminhos não encontra "torcida", só o Menu.
105. **Tela final apaga a torcida** — "O que marcou", "Em números" e cartão só citam indústria (1992–2030); Charanga Rubro-Negra some como carreira.
106. **Crash em A criação** — tela preta ao clicar "Ir junto" no evento da Yasmin aos 6 (cachorro do vizinho); recarregar restaurou save aos 34. Criação sem nota/feedback legível; traços finais idênticos nos dois filhos.
107. **Idades dos filhos oscilam** — Luciano anunciado sob "23 anos/pai aos 24"; Yasmin sob "27" com Jorge aos 28; diálogos 40/36 vs lista 42/38 no mesmo ano; tela final 54/50 (seriam 55/51). Ficha de recém-nascido já dizia escolaridade futura. Fita omitiu nascimento de Luciano.
108. **Casamento combinado aos 21 só clicável aos 34** — divórcio 1 ano depois, após 13 anos de coabitação e dois filhos. Diálogo de aposentadoria aos 54 sumiu ao navegar para Pessoas.
109. **Pessoas somem do círculo** — José/Valdir/Regina com ficha via feed ausentes de Pessoas; Luciano ora no círculo, ora só via "Pedem atenção", mesmo com força 83. Relação decai para "sem contato" por falta de clique anual.
110. **Duplicações/economia** — Rubens †2024 vs morte anunciada em 2025; Luciano "vive com Roberta" vs solteiro na tela final; remissão do câncer e morte por AVC no mesmo ano (78); jovem aprendiz em 1988; carteirinha Cr$ 66.360 com saldo Cr$ 19.908; busca "camisa Flamengo" retorna zero.
### 13. Manuela Gonçalves — política/partido por dentro 2026 (7/10)

111. **Pesquisas internas opacas** — 7% venceu vereadora (2048), 29% perdeu deputada (2058), 17–20% virou 4,3% na presidência (2062), 85% em 2070; sem relação transparente com resultado, impossível planejar campanha.
112. **Fama pouco conversível** — vídeos desde os 18, >100 mil seguidores, objetivo “tornar-se famosa” só aos 41; aos 36, presidente nacional do partido, perdeu presidência com 4,3%. Quem converteu foi partido+mandatos+nome.
113. **Governo executivo raso** — poucas alavancas/ano, legado genérico (“deixou coisas de pé” na prefeitura); subir é denso, governar não.
114. **Gênero/idades erradas** — “secretário/Eleito/Derrotado para prefeita” para Manuela; eleita vereadora 2048 listada aos 23; posse duplicada; cabeçalho “ano 3 de 4” no ano errado; “derrotada em o Senado”.
115. **Repetições** — fotografar festa de 15 anos aos 31/34/44/51/56/67; despejo idêntico aos 67 e 72; diálogos partidários após encerrar vida pública aos 65; câncer da mãe diagnosticado duas vezes.
116. **Fluxo eleitoral furável** — “Não concorrer” não consome eleição (dá pra registrar depois no mesmo ano); datas de campanha puláveis ainda elegem (2064).
117. **Tela final apaga a Presidência** — profissão final “deputada estadual”, apesar de presidenta 2075–2079; “primeira viagem de avião” aos 65.

**O que funcionou bem:** escada interna completa até presidente nacional, alas, convenções com derrotas, aliança de décadas, promessa cobrada, deepfake, Congresso/Senado, calendário eleitoral coerente.
### 14. Rafael Costa — estelionatário (8/10)

118. **Entrada invisível** — buscas por estelionato/agiota/assaltante zeram aos 11; só via Submundo > Procurar um contato aos 16.
119. **Pena confusa** — pena “—”, saída prevista no mesmo ano, soltura após 1 ano.
120. **Dinheiro não fecha** — rotina por fora não bate com pagamentos dos golpes.
121. **Levantar informação genérico** — textos descolados do golpe.
122. **Repetição pós-topo** — 2 trabalhos/ano, trabalho grande não se repete.
123. **Tela final apaga o crime** — “dono de comércio”, estelionatário some.
124. **Luto sem explicação** — Nair “de luto” aos 20 sem evento.

**O que funcionou bem:** escada completa, equipe temática, trabalho grande em 5 etapas, prisão com consequência.
### 15. Marina Costa — música/artística (6/10)

125. **Escada opaca** — técnica/público/currículo/obra sem limiar claro para “viver de arte”; aos 50 vira criadora de conteúdo.
126. **Fama passiva/genérica** — seguidores sobem sozinhos com banda; prestígio “na atuação” para musicista.
127. **Edital inflado/repetível** — R$ 12 mil, R$ 15 mil, R$ 33 mil repetindo.
128. **Reset ao remontar banda** — público e currículo zeram.
129. **Dinheiro/renda não fecha** — saldo pula, casa lê renda R$ 0 apesar de cachês.
130. **Tela final apaga a música** — “trabalhou sobretudo como jovem aprendiz”, apesar de 5 discos/114 shows.

**O que funcionou bem:** instrumento desde criança, bandas com nome/duração, discos nomeados, shows/edital/turnê, trava de época nas redes.

### 16. Aurora Almeida — teste no celular simulado (Santos, 1954–2028) · itens 131–138

131. **CTA fixo cobre conteúdo** — “Viver mais um ano” sobrepõe fita/cards em tela estreita.
132. **Nascimento longo** — botão “Nascer” fora da tela.
133. **Modal fechar pequeno + gênero** — X pequeno; “Tereza ficou quieto”.
134. **Viagens vazia** — aba sem conteúdo aos 34.
135. **Salário anunciado ≠ contratado** — Cr$ 799 vs Cr$ 516.
136. **João inconsistente** — “2 anos juntos”, viúva desde 2002 vs morte 2005.
137. **“Seu carro” sem CNH** — abrigo reconhece carro inexistente.
138. **Repetição** — bicos, demissões, golpes.

**O que funcionou bem:** navegação inferior tocável, modal largura total, grade de anos.

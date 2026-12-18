# VIDA — lista de bugs v57

## Vidas testadas

1. **Guilherme Machado — jogador milionário com família v57** (São Paulo/Dortmund, 2026–2111, morto aos 85 de AVC) · **7/10** · itens 1–22
2. **Teste de navegação/UX (sem vida jogada)** — todas as abas e subabas, criação, tela final/legado · itens 23–33
3. **Rita Camargo — novidades da v57** (Goiânia, 2026–2087, morta aos 61 de infarto; 1ª tentativa Henry Andrade, morto aos 19) · **7,5/10** · itens 34–50

## Padrões repetidos (bugs-mãe em várias vidas)

- **Família ignora o patrimônio** — itens 1–6, 8
- **Datas/idades divergentes entre telas** — itens 10, 14, 18, 21, 36, 45, 49
- **Texto genérico/fora de contexto** — itens 11, 12, 16, 20, 43, 44, 46, 50
- **Modo rápido decide pelo jogador** — itens 7, 22
- **Tela final/retrospectiva contradiz a vida** — itens 22, 36, 49
- **Dinheiro que não fecha / renda invisível** — itens 39, 47
- **Sistema novo parcial: existe, mas não fecha o ciclo** — itens 35–38, 40–42
- **Navegação/UX: sem volta, sem mapa e com três taxonomias** — itens 23–33
  - Sem histórico/volta e estado de tela imprevisível — itens 23, 24, 33
  - Botões fixos cobrindo conteúdo e ação destrutiva sem confirmação — item 25
  - Cartões/listas que parecem clicáveis e não são — item 26
  - Taxonomias e nomes que não dizem onde as coisas moram — itens 27, 28
  - Repetição de números/telas e cabeçalho gigante repetido — item 29
  - Contradições entre telas e selos inconsistentes — item 30
  - Texto cortado, rolagem sem fim e desktop desperdiçado — item 31
  - Criação sem aviso de substituição e defaults estranhos — itens 32, 33

## Bugs, sugestões e o que funcionou — por vida

### 1. Guilherme Machado — jogador milionário com família v57 · 7/10 · itens 1–22
1. Esposa sem agência: não dá pra pedir pra Anna parar de trabalhar, dar dinheiro pra ela fundar empresa, nem colocá-la como sócia/gerente — a clínica aberta teve sócia (Cláudia) e gerente (Sérgio) sorteados, sem escolha da família.
2. Anna trabalhava perto dos 80 anos rendendo ~€ 908/mês ("Da parceria") com dezenas de milhões em casa; reduzir a jornada fez "o dinheiro encolher do outro lado" e aos 80 de Guilherme o jogo ainda dizia que o "trabalho de Anna apertou".
3. Filha sem futuro negociável: não existe sugerir/pagar faculdade, indicar carreira, dar capital inicial ou montar clínica/escritório/negócio pra Lia; "Conversar sobre o futuro" rende só texto genérico.
4. Lia "não quis fazer faculdade: foi trabalhar" e virou frentista, garçonete e padeira, com desemprego, aluguel atrasado e € 1.762/mês aos 59 — filha única de quem chegou a ter € 58 milhões e deixou € 13,9 milhões.
5. Lia bebê com pneumonia passou "duas noites no corredor do hospital público" com o pai multimilionário; sem escolha de escola particular/bilíngue, babá ou pediatra particular apesar da fortuna.
6. Emprego e dificuldade da família ignoram o patrimônio: esposa em emprego simples até a velhice, filha em empregos simples com desemprego, genro auxiliar de manutenção, parentes perdendo emprego e cortando gastos.
7. Modo rápido atravessou a adolescência da Lia sem decisão pesada de faculdade/carreira e negou pedidos de dinheiro dela pelo jogador ("pesou o que você negou (2076, 2079…)" na tela final).
8. Preços e padrão de vida ignoram a escala da fortuna: mansão em Dortmund por € 1,1 milhão, reforma de cozinha da mansão por € 3.386, agência pós-carreira pagando € 985/mês sem opção de injetar capital próprio, padrão de vida "Modesto" com € 45 milhões até ser mudado à mão, anel "caro" de € 7.000 com € 26,9 milhões em conta.
9. Recusa da base do Corinthians (clique acidental em "Ficar" aos 11) registrada como "Recusou o convite da base do Palmeiras", sem desfazer; duas aprovações de peneira registradas (11 e 13 anos).
10. Anos de prática divergentes: "3 anos de futebol" x cabeçalho "há 4 anos".
11. Corinthians caiu para a Série B e outro texto disse que "subiu para a terceira divisão".
12. Atacante com apelido "Muralha".
13. Homônimo no elenco: outro "Guilherme Machado", goleiro de 30 anos, no mesmo time.
14. Copa do Mundo de 2046 disputada em 2048; Olimpíadas de 2048 em 2049/2050.
15. Marco de € 100 milhões divergindo do patrimônio exibido (~€ 28 milhões na época).
16. CNH impossível: prova com 3 perguntas apresentadas e resultado "3 acertos de 5… Precisava de 4"; morando na Alemanha, o texto falava em Detran.
17. Imobiliária: "Nada que caiba no orçamento" listando imóveis baratos com renda altíssima; aba de aluguel intitulada "À venda"; "Casa" descrita como "andar alto"; financiamento da casa de São Paulo continuou aparecendo após a mansão de Dortmund comprada à vista.
18. Melissa com 23 anos no perfil e 20 no match, contando como "Amor" com status geral "solteiro" e sem caminho claro pra formalizar namoro.
19. Anna grávida com ficha "Não tem filhos".
20. "Você namora Anna" após 53 anos de casamento (aos 78).
21. Lia aos 4 já "na escola" e aos 7 "começou a escola"; aos 17, simultaneamente "no colégio", "terminou o ensino médio", "foi trabalhar" e status "Estuda".
22. Tela final se contradiz: "Deixou uma filha e 2 netas" x "Uma filha, um neto" x "Um neto e um bisneto"; "59 anos com Anna" x linha do tempo "60 anos juntos"; "Na velhice, nenhum filho veio cuidar" apesar de Lia voltar a morar com ele aos 82; negas do modo rápido contadas como decisão do jogador.
**Funcionou:** rota do futebol escolinha→peneira→base→profissional Corinthians→Palmeiras→Borussia Dortmund→seleção, Bola de Ouro e The Best em 2051, 407 jogos/162 gols, combinado da casa e finanças juntas, evento de reduzir jornada da esposa, ajudas pontuais à filha (festa, casa na separação, aluguel), agência e clínica pós-carreira, herança detalhada com imposto (€ 13,7 milhões pra Lia), link compartilhável da vida na tela final, vida completa 2026–2111.

### 2. Teste de navegação/UX (sem vida jogada) · itens 23–33
23. Sem volta e sem histórico: a URL nunca muda em nenhuma tela e o voltar do navegador sai do jogo inteiro; a tela final/legado não tem botão de voltar/início — só Compartilhar, Continuar com Lia, Encerrar esta vida e Álbum, então quem entra pra olhar só sai fechando o jogo ou por ação destrutiva/continuar a história.
24. Rolagem não reseta ao trocar de tela: Vidas passadas abriu no meio da lista com o título fora da tela, ao voltar a inicial voltou rolada com os espaços cortados e Eu›Resumo abriu com o cabeçalho cortado — várias telas "começam" no meio.
25. Botões fixos cobrem conteúdo: "Viver mais um ano" + "Modo rápido" flutuam sobre filtros e gráficos (Retrospectiva, Aparência, Resumo); o Modo rápido fica colado no botão de avançar ano, sem confirmação visível — um toque errado avança anos.
26. Cartões que parecem clicáveis e não são: no Hoje, "O que pede você" e "O que falta" não levam a lugar nenhum (e o texto "Onde: Você › Fama" usa "Você" mas a aba se chama "Eu"); nas Vidas passadas, os 12 nomes não abrem detalhe — lista morta, sem link da vida nem álbum.
27. Três taxonomias brigando: as 6 abas do topo, os 11 grupos do Menu e os apps do Celular nomeiam as mesmas coisas de jeitos diferentes; o Menu é o melhor mapa do jogo e é justamente o que está escondido atrás do logo, sem rótulo "Menu" visível (só no leitor de tela).
28. Nomes que não dizem o que tem dentro: aba "Vida" é o nome mais vago possível num jogo chamado VIDA (Casa, Dinheiro, Compras, Patrimônio, Cidade, Viagens, Campo, Apostas) e o botão de volta dela diz "← Minha vida", um terceiro nome; "Outros caminhos" é gaveta (esporte, arte, universidade, vida religiosa) e aponta duas vezes pra Caminhos de carreira; "No mundo" (Eu) é Fama repetida + mundo + carreira; "Resumo" (Eu) não resume, é Atributos + Crença + Cabeça + Rotina + Dinheiro; "Agenda" (Minha Semana) esconde o calendário do ano inteiro; "A vida deles/Nossa história" (Pessoas) só se entende abrindo.
29. Informação repetida em todo lugar: Fama repete os mesmos números 4 vezes numa tela e de novo em No mundo e no Celular; Patrimônio›Resumo mostra os mesmos valores 3 vezes na mesma tela; Biografia e Retrospectiva são quase a mesma lista, com o mesmo evento duplicado e duas linhas do tempo; cada hub repete os mesmos destinos em "Agora", "Próximos passos" e "Explorar" (Saúde alcançável por 4 caminhos na mesma tela do Eu); o cabeçalho de perfil gigante se repete em toda subaba do Eu e empurra o conteúdo pra baixo da dobra (em Saúde, ~70% da primeira tela é cabeçalho repetido).
30. Contradições entre telas: Saúde diz "dengue, sem tratamento" no título e "Nada pedindo atenção agora" no fim da mesma tela, enquanto o Resumo diz "Você está bem"; convites pendentes na Fama não têm selo na aba, mas Saúde tem selo "2"; em Pessoas, os filtros somam 26 (5+1+4+16) pra um círculo de 15/21 pessoas, o centro do círculo é a mãe (não você) e os nomes se sobrepõem e cortam; "Conhecer alguém" oferece app de namoro habilitado pra quem está "saindo com" alguém.
31. Texto cortado e rolagem sem fim: fita da vida no Hoje com rótulos ilegíveis ("B…", "A lescênci…"); avisos em Corpo e mente cortados no meio da frase; fileiras horizontais sem indicação de rolagem (plataformas em Redes com Twitch/OnlyFans fora da tela, segmentos de Compras); Tatuagens abre em "Nova tatuagem" com 533 desenhos em rolagem longa em vez de "As suas (3)"; Caminhos de carreira abre filtrado em "Clubes e times" sem explicação, com 74 caminhos; desktop desperdiça metade da tela (inicial com metade esquerda só degradê rosa que ignora o tema escuro e conteúdo numa coluna estreita à direita).
32. Criação sem contexto de risco: o aviso "substitui Heloísa" existe só em letra pequena na inicial; dentro da criação não há lembrete de qual espaço será substituído nem passo de confirmação visível antes do "Nascer"; "Voltar" só existe no topo de uma página de ~3 telas; ao abrir, os espaços piscam "Espaço vazio — nascer aqui" antes de carregar — clique rápido pode nascer por cima de um save.
33. Defaults estranhos: Aparência abre em "Cabelo e rosto" (4ª categoria), não em Corpo; Redes sociais abre em Publicar, não em Perfil/Feed, com um celular desenhado dentro da página além do botão Celular do topo — dois celulares; Hoje lembra a última subaba (voltar ao Hoje caiu em Retrospectiva, não em Agora); subabas desbalanceadas (Trabalho›Desempenho e Estudos›Boletim quase vazias ao lado de telas gigantes).
**Funcionou:** busca do Menu com deep-link correto ("tatuagem" caiu direto em Eu›Aparência›Tatuagens, 2 cliques + digitar até qualquer destino) — o único atalho que nunca errou; Menu como mapa (11 grupos) é a melhor taxonomia do jogo, só está escondido.

### 3. Rita Camargo — novidades da v57 · 7,5/10 · itens 34–50
34. Morte abrupta sem agência: a 1ª tentativa, Henry Andrade, morreu aos 19 — "A estrada cobrou o que a estrada cobra. Henry morreu num acidente de trânsito." — sem escolha, aviso ou chance de evitar; a vida acabou antes de testar quase tudo e foi preciso nascer de novo no mesmo espaço.
35. Ônibus parcial: curso D existe e vaga de ônibus aparece, mas Rita nunca dirigiu ônibus e o requisito da vaga nem cita a categoria D — o portão não diz o que a vaga pede.
36. Viagens parcial: 146 lugares e Kiev fechada com motivo ("a guerra que começou em 2022 ainda não acabou"), mas ônibus a R$ 0, motivo da viagem não é escolhido (é a aba), viagem de negócios não escolhe transporte, 2 dias viram "4 dias fora" e 3 viram 5, "primeira viagem de avião" aos 41 após várias viagens e a retrospectiva contou só "Fez 2 viagens".
37. Filho adulto lembra, mas não dá pra responder: "você já adiou uma vez" e "Lívia lembra" funcionam, porém pedidos da Lívia adulta (largar a faculdade, voltar pra casa, dinheiro do casamento) aparecem em "Pedem atenção" sem botão de resposta e somem.
38. Velhice não chegou: Rita morreu aos 61 de infarto, um ano antes de aposentar — Minha Semana aos 60 já mostrava rotina leve e igreja de 46 anos e o INSS simulava R$ 3.987/mês aos 62, mas aposentadoria e rotina de aposentada nunca apareceram.
39. Dinheiro com conta única parcial: uma conta só com entra/sai/sobra claros, mas a renda da dona/caminhoneira aparece R$ 0 ("seu trabalho +R$0", tudo vai pra "da parceria"), a imobiliária diz renda R$ 0 e parcela de "94.000% da renda", e frete repetível no mesmo ano infla a conta (R$ 176 mil aos 23).
40. Busca por sinônimo parcial: "carreta" acha caminhão e "rezar/igreja" acha Fé com portão de idade, mas "caminhão" traz dezenas de carreiras irrelevantes e a busca de ocupações com filtro "ao alcance" diz "0 caminhos" sem avisar do filtro.
41. Crime com consequência longa parcial: ficha, exposição/calor, detenção, processo, dependência, tratamento e absolvição apareceram, mas condicional e tornozeleira não (assumir levou direto à absolvição), a ficha não bloqueou emprego de caminhoneira e "Histórico: ainda não há nada aqui" contradiz a própria ficha.
42. Empresa não reconhece experiência e fecha abrupto: aviso "sem conhecer o ramo" ao abrir transportadora sendo caminhoneira; prejuízo de R$ 112.600 no 1º ano fechou a empresa rápido demais; mesa do dono com "máquina quebrou" genérico pra transportadora.
43. Gênero/nome trocado: "Contratado—Contratada", "jogador" para Rita, "Lorena" numa crise com Benjamin e "Rita foi quem mais te amou" na retrospectiva.
44. Família inventada sem apresentação: Luna/Raul/Adriano/Thiago aparecem sem quem são; mãe vira "pescadora artesanal" em Goiânia; "um filho" no trajeto quando Lívia já era filha nomeada.
45. Duplicações: vaga de jovem aprendiz reaparece no berço depois de contratada; "Dinheiro seu, ainda não há" com R$ 8.839/R$ 9.497 na conta; casada há 8 e 9 anos na mesma tela; "namora Benjamin" casada há 12.
46. Estrada com texto genérico e números inflados: entrevista genérica de escritório para vaga de caminhão/ônibus; marco de "100 fretes/100.000 km" com ~7 fretes feitos e depois "1.000.000 km".
47. Conta salta sem explicação (R$ 302→R$ 9.643; R$ 19 mil→R$ 15 mil), dívidas de R$ 135.470 sem origem clara e motor de carro de R$ 22.000 parcelado — carro nunca comprado.
48. Prontuário de saúde lista "bicos" como registro de saúde, no meio de dengue, dependência e ansiedade.
49. Retrospectiva com anos errados: "contrabandista 2062–2087, 25 anos" (saiu em 2064), divórcio de "19 anos" (foram 17), "Viveu sobretudo transportador".
50. Localização errada repetida por décadas: "trajeto de ônibus e metrô" em Goiânia, que não tem metrô.
**Funcionou:** frete com conta antes que bate no acerto quando entrega, quebra materializando com gasto + conserto e revisão vencida subindo a quebra de 2 para 6 em dez; casos da estrada específicos (prazo impossível, rebite recusado, carga sem nota, tacógrafo); 12 ramos de empresa na lista e mesa do dono com máquina/combustível/contratação com conta; fé com memória longa (tradição, comunidade, pastoral, dízimo, presença em luto, referência na paróquia); cidade com crises e recuperações com histórico por ano e era dos veículos autônomos; relação longa com combinado proporcional, crise do celular, noite por semana, término com comunhão parcial e valor exato (Benjamin ficou com R$ 112.048) e separação explicada à filha; saúde com prontuário por idade, sequelas, plano e fila do SUS; portão fechado dizendo o que falta, exemplar (idade/CNH do caminhão, R$ 12.000 da viagem, aposentadoria "faltam 35 anos de idade e 4 de contribuição").

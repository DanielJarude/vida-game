# VIDA 58 — Plano: a família que enxerga a casa, a 57 fechada e o jogo que se deixa navegar

- **Base:** a versão 57 publicada (`claude/vida57`, `8af7bfa9`). Ramo de trabalho: `claude/vida58`.
- **Pedido do dono do jogo (18/12/2026):** os 50 itens de `docs/Sugestoes/vida-lista-de-bugs-v57.md` e as sugestões de `docs/Sugestoes/vida-sugestoes-v57.md`, incluído o rework de UX/UI e navegação.
- **Situação deste documento:** plano aprovado pelo dono do jogo em 18/12/2026, com as decisões no fim. O que está escrito sobre o código foi lido no código, com o arquivo e a linha; o que não foi conferido está marcado como **a conferir**.
- **Execução:** um agente só, sem subagentes (Manual, seção 4).
- **Ordem:** a da seção 16 do Manual: corrigir o que contradiz, completar o que a 57 deixou parcial, integrar a família ao patrimônio, e só então refazer a navegação.

## O tamanho do pedido

São 50 bugs em 8 padrões, mais 5 frentes de sugestão. Viram 16 fases em quatro lotes.

| Lote | Nome | Fases | Itens da lista |
|---|---|---|---|
| A | O que se contradiz | 1 a 4 | 9–22, 36, 39, 43–50 |
| B | A 57 fechada | 5 a 9 | 7, 34–38, 40–42 |
| C | A família enxerga a casa | 10 a 13 | 1–8 |
| D | O jogo que se deixa navegar | 14 a 16 | 23–33 |

**Decidido:** uma publicação só, ao fim do lote D.

---

# Lote A — O que se contradiz

## Fase 1 — Idades, datas e estado da relação com uma leitura só

Itens 10, 14, 18, 19, 20, 21, 45.

**O que achei:**
- **"Você namora Anna" depois de 53 anos de casamento** (20, 45): `conteudo/sistemicos.ts:129` escreve "Você namora" fixo, sem ler o estado da relação.
- **Lia "na escola" aos 4 e "começou a escola" aos 7** (21): `sistemas/filhos.ts:250` marca a ocupação "estudante" a partir dos 4, e `filhos.ts:268` escreve "Começou na escola" aos 6. São duas regras para o mesmo fato.
- **Aos 17, "terminou o médio", "foi trabalhar" e "Estuda" juntos** (21): `filhos.ts:286–336` conclui o médio e decide o caminho no mesmo ano; o status "Estuda" vem de outra leitura. **A conferir** qual.
- **Copa de 2046 em 2048** (14): o calendário está certo (`sistemas/selecao.ts:305`, Copa em ano de resto 2). `v57/selecao/jogos57.ts:402` resolve na virada seguinte o torneio que ficou sem jogar; a hipótese é que o texto sai com a data da resolução. **A conferir** com a vida do item.
- **Idade 23 no perfil e 20 no match; "3 anos de futebol" e "há 4 anos"; "casada há 8 e 9 anos"** (10, 18, 45): **a conferir** cada par de telas.

**O que muda:**
- Uma função para "como chamar esta relação" (namora, mora junto, é casado há N anos), usada por todo texto.
- Uma função para "há quantos anos", com a mesma regra de arredondamento em toda tela.
- A escola do filho com um marco só de entrada, na idade do país.
- O torneio resolvido depois leva o ano em que foi disputado.

**Medida:** teste que varre os textos de 30 vidas e falha com "namora" em vida casada; teste das idades de uma mesma pessoa em todas as telas que a mostram; os itens 10, 14, 18, 20, 21 e 45 refeitos em vida de teste.

## Fase 2 — O texto que lê o lugar, o ofício e a pessoa

Itens 9, 11, 12, 13, 16, 43, 44, 46, 48, 50.

**O que achei:**
- **"Caiu para a Série B" e "subiu para a terceira divisão"** (11): `v57/cidade/cidade57.ts:131` numera as divisões de 1 (primeira) a 4, e `v20/clubes/clubes20.ts:737` numera de 1 (estadual) a 4 (elite). A cidade lê o número do outro sistema ao contrário. **A conferir** qual número chega em `cidade57.ts:199`.
- **Atacante "Muralha"** (12): `v42/esporte/torcida42.ts:125` sorteia o apelido de uma lista só, sem a posição. `sistemas/arquetipos.ts:91` já sabe que Muralha é de goleiro, zagueiro e fixo.
- **CNH "3 acertos de 5… precisava de 4" com 3 perguntas** (16): `sistemas/autoescola.ts:131` soma as perguntas respondidas pelo jogador com outras sorteadas, e o texto mistura os dois totais.
- **Detran na Alemanha** (16): só o Brasil define o nome do órgão (`mundo/paises/br.ts:106`). **A conferir** por que a vida em Dortmund ainda lê o perfil brasileiro.
- **Metrô em Goiânia** (50), **gênero e nome trocados** (43), **parentes sem apresentação** (44), **entrevista de escritório para caminhão e marco de "100 fretes" com 7** (46), **"bicos" no prontuário** (48), **convite do Corinthians registrado como Palmeiras** (9), **homônimo no elenco** (13): **a conferir** cada um; não achei o texto do marco de fretes na busca que fiz.

**O que muda:**
- O apelido sai do arquétipo e da posição.
- A cidade usa o nome da divisão que o sistema de clubes já tem.
- A prova da CNH diz um total só.
- O trajeto só fala em metrô onde há metrô (dado por cidade, com fonte).
- Parente novo entra com uma linha dizendo quem é.
- O elenco não repete o nome do jogador.
- Recusa de convite com confirmação quando é marco de carreira.

**Medida:** teste por item; teste de gênero que gera 40 vidas femininas e procura os masculinos conhecidos ("jogador", "contratado") em texto sobre a jogadora.

## Fase 3 — O dinheiro que fecha e tem nome

Itens 15, 17, 36 (ônibus a R$ 0), 39, 47.

**O que achei:**
- **Ônibus a R$ 0** (36): `v57/viagem/viagem57.ts:116` arredonda o transporte para a centena. Uma viagem curta dá R$ 32 e vira zero.
- **Renda R$ 0 da caminhoneira e "94.000% da renda"** (39): o frete entra direto na conta (`v57/estrada/estrada57.ts:184`) e não passa pela renda do mês, que a imobiliária lê. **A conferir** onde a tela monta "seu trabalho" e "da parceria".
- **Conta que salta e dívida sem origem** (47): `estrada57.ts:184` e `:276` somam na conta sem lançar no extrato. Outros sistemas da 57 podem fazer o mesmo. **A conferir** um a um.
- **Marco de € 100 milhões com € 28 milhões** (15) e **imobiliária** (17): **a conferir**.

**O que muda:**
- Toda entrada e saída da 57 passa pelo extrato, com nome ("Frete: soja, Goiânia–Santos").
- A renda de quem trabalha por conta entra na renda do mês com nome próprio, e a imobiliária lê essa renda.
- O transporte da viagem arredonda para a dezena e nunca é zero.
- O financiamento quitado ou trocado some da imobiliária.

**Medida:** o teste da 57 que fecha o extrato do ano passa a rodar em vidas de caminhoneiro, dono de empresa e viajante; teste de que nenhum meio de viagem custa zero.

## Fase 4 — A tela final que conta a vida que houve

Itens 22, 36 (retrospectiva), 49.

**O que achei:**
- **"Uma filha e 2 netas", "um neto", "um neto e um bisneto"** (22): `ui/telas/Fim.tsx:49–50` conta netos pelos vínculos; a mesma tela usa `filhosDaVida55` e `oQueFicou` para as outras frases. São três contagens.
- **"Nenhum filho veio cuidar" com a filha morando junto** (22): `v57/familia/familia57.ts:330–342` só considera o filho que "vem"; quem voltou para casa por um pedido (`:251`) não conta como cuidador.
- **"Pesou o que você negou" quando quem negou foi o modo rápido** (22): ver a fase 5.
- **"Fez 2 viagens"** (36) e **"contrabandista 2062–2087"** (49): **a conferir**; a hipótese do segundo é a trajetória sem data de saída.

**O que muda:**
- Uma contagem só de descendentes para a tela final inteira.
- Filho que mora com você na velhice conta como quem cuida.
- Trajetória fecha na saída, não na morte.
- A retrospectiva conta as viagens da 57.

**Medida:** teste que lê todas as frases da tela final de 30 vidas e compara os números entre si.

---

# Lote B — A 57 fechada

## Fase 5 — O pedido que se pode responder, e o modo rápido que não responde por você

Itens 7, 22, 37. **Modelo:** Laço.

**O que achei:**
- O pedido do filho adulto mora em `v.familia57.caso` e não é um momento do jogo. O modo rápido só para em momento (`v57/rapido/rapido57.ts:47`). Ele atravessa o pedido sem ver.
- Depois de dois anos sem resposta, o pedido vira "negado" na memória do filho (`familia57.ts:324–327`), e a tela final cobra isso do jogador (`:309`).
- O pedido só tem botão em Pessoas (`ui/jogo/Pessoas.tsx:151`). O Hoje não avisa.
- "Largar a faculdade" vem de outro sistema (`v53/laco/vontades53.ts:395`). **A conferir** por que apareceu sem botão para Rita.

**O que muda:**
- O pedido do filho, a crise do casal e o caso da estrada à espera passam a parar o modo rápido e aparecem no Hoje com o botão de responder.
- Pedido sem resposta fica guardado como "ficou sem resposta", e não como "você negou".
- O que o modo rápido resolveu sozinho fica marcado e não entra em "pesou o que você negou".
- Toda linha de "Pedem atenção" que espera resposta tem o botão na própria linha.

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Pedido à espera | O envelope com o rosto do filho no Hoje | Até a resposta |
| Responder | A ficha do filho com a linha do que ele lembra | Para sempre |

**Medida:** teste de que o modo rápido para em cada tipo de caso aberto; teste de que vida inteira no modo rápido não tem "negado" que o jogador não escolheu.

## Fase 6 — A estrada e o ônibus de verdade

Itens 35, 46. **Modelo:** Temporada, com Campo.

**O que achei:** o frete já tem teto de doze meses por ano (`estrada57.ts:228`). O ônibus existe na garagem e como emprego, mas o motorista empregado só recebe um caso por ano (`:354`); não há linha, escala nem passageiro como ação.

**O que muda:**
- A vaga de motorista de ônibus diz a categoria D no portão.
- O ônibus ganha o seu ano: a linha, a escala, a lotação, o atraso, com escolha e conta.
- O dono de van ou ônibus escolhe o serviço (escolar, fretamento, turismo) como o caminhoneiro escolhe o frete.
- Medir quanto um caminhoneiro tira por ano aos 23 (o item 39 fala em R$ 176 mil) e acertar o valor do frete se estiver fora da fonte.
- O marco conta fretes e quilômetros feitos.

**Medida:** teste do caminho curso D → vaga → dirigir; simulação de 15 anos de autônomo com a renda comparada à fonte.

## Fase 7 — Viagens que dizem o que são

Item 36. **Modelo:** Projeto em etapas.

**O que achei:** a viagem a trabalho zera o transporte e ignora o meio escolhido (`viagem57.ts:136`). "Dias fora" soma o caminho aos dias no destino (`:137`) sem a tela dizer.

**O que muda:**
- O motivo é a primeira escolha, antes do destino.
- A conta mostra "3 dias lá + 2 de estrada".
- A trabalho, o meio é o que a firma paga, dito na tela.
- "Primeira viagem de avião" lê as viagens da 57.

**Medida:** teste da conta mostrada contra a cobrada, por motivo e por meio.

## Fase 8 — A pena que se cumpre e a ficha que pesa

Item 41. **Modelo:** Travessia.

**O que achei:** a condicional e a tornozeleira existem (`v57/crime/ficha57.ts`), mas assumir o crime levou Rita direto à absolvição. **A conferir** o caminho da confissão e por que a ficha não barrou o emprego (a 57 corrigiu a reabertura; pode ter aberto demais).

**O que muda:** a confissão leva à pena com regime; a ficha fecha os cargos de idoneidade até a reabilitação, com a data; o histórico da ficha lista o que consta.

**Medida:** teste de cada desfecho do processo chegando ao regime certo; teste do portão com ficha ativa.

## Fase 9 — A empresa que reconhece o ofício, e a morte que avisa

Itens 34, 38, 42. **Modelos:** Campo (empresa) e Travessia (o fim).

**O que achei:**
- A marca "abriu sem conhecer o ramo" existe (`tipos.ts:3091`). **A conferir** a regra; a caminhoneira não contou como quem conhece transporte.
- Dos 15 aos 34 anos, 60% das mortes saem como violência ou trânsito, por sorteio (`sistemas/corpo.ts:283`), sem ligação com o que a pessoa fazia.

**O que muda:**
- A experiência no ofício conta como conhecer o ramo, com texto e vantagem próprios.
- Prejuízo grande no primeiro ano abre uma crise com saídas (cortar, vender parte, crédito) antes de fechar.
- Os casos da mesa do dono usam o ramo (o caminhão, não "a máquina").
- A morte por trânsito ou violência antes dos 35 pesa o comportamento (dirigir cansado, moto, bebida, o crime) e vem depois de um sinal. Sem comportamento de risco, a chance cai. **A conferir** a taxa de morte por idade contra a fonte antes de mexer.
- A aposentadoria chega com a entrada da travessia quando o requisito fecha.

**Medida:** simulação de 500 vidas com a mortalidade por faixa de idade antes e depois, contra a tábua da fonte; simulação de 20 empresas por ramo (quantas fecham no ano 1).

---

# Lote C — A família enxerga a casa

**Modelos:** Laço (cônjuge e filho adulto) e Criação (o filho que cresce). Tudo aqui lê a conta única da 57 (`v57/dinheiro/contas57.ts`).

## Fase 10 — A posse da casa, numa leitura só

Itens 5, 6, 8.

**O que achei:**
- A classe da casa sai só da renda por pessoa (`filhos.ts:255–258`). Um multimilionário aposentado tem renda baixa e cai em classe baixa.
- A pneumonia do filho lê só o plano de saúde (`conteudo/adulto.ts:340`).
- O pedido de dinheiro do filho tem teto de 60 mil (`familia57.ts:105`).
- O padrão de vida nasce "modesto" (`criacao.ts:298`) e só muda à mão.

**O que muda:**
- Uma função "a casa pode" com cinco faixas, de patrimônio líquido e renda, por país e época.
- Todos os textos e sorteios de família passam a ler essa função: saúde, escola, emprego, aperto.
- O padrão de vida sobe com aviso quando a faixa muda, e o jogador pode recusar.
- Preços de imóvel, reforma, joia e casamento ganham a faixa de luxo, com fonte.
- A agência e a empresa aceitam capital próprio.

**Medida:** teste de que, na faixa mais alta, nenhum texto de família fala em hospital público sem escolha, aluguel atrasado ou desemprego sem conversa antes; tabela de preços por faixa contra a fonte.

## Fase 11 — O cônjuge com vontade e com saída

Itens 1, 2.

**O que muda:**
- Conversas novas: parar de trabalhar, reduzir, estudar, trocar de carreira, abrir o próprio negócio com o dinheiro da casa. O cônjuge aceita, recusa ou negocia, pelo jeito dele.
- Parar tem efeito que dura: alívio, tédio ou crise, conforme a pessoa.
- Ao abrir empresa, o jogador escolhe sócio e gerente entre cônjuge, filho adulto, parente ou alguém de fora. Cada um com competência e conflito.
- Cônjuge de casa rica não trabalha "porque o dinheiro apertou".

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| O cônjuge para de trabalhar | A semana da casa com ele nela | Enquanto durar |
| O cônjuge abre negócio | A fachada do negócio dele em Pessoas | Enquanto existir |
| Parente na empresa | O rosto dele atrás do balcão | Enquanto trabalhar lá |

**Medida:** teste de cada conversa com as três respostas; 30 anos de casamento rico sem texto de aperto.

## Fase 12 — O filho com futuro negociável

Itens 3, 4, 5.

**O que achei:** o filho decide a faculdade por sorteio que lê só a renda por pessoa (`filhos.ts:318–322`). A conversa conta 12 pontos (`:320`) e não há oferta.

**O que muda:**
- Na infância: escola pública, particular ou bilíngue, babá, plano. Com custo e efeito.
- Aos 17: a conversa sobre o futuro vira decisão. Você sugere, oferece pagar, oferece intercâmbio; ele aceita, recusa ou propõe outra coisa. O temperamento pesa.
- Adulto: capital para começar, montar o consultório ou a loja, um lugar na sua empresa.
- Ele lembra do que foi oferecido e negado, e isso pesa na relação e na herança.
- Filho de casa rica em aperto procura você antes de atrasar o aluguel.

**Medida:** simulação de 200 filhos por faixa da casa: quantos fazem faculdade, o que viram; teste de que a oferta recusada também fica na memória.

## Fase 13 — O modo rápido respeita a família

Item 7.

**O que muda:** a escolha da escola, a conversa dos 17, o pedido de dinheiro e a crise do cônjuge entram na lista do que pesa. A medida de paradas da 57 (15 a 36 por vida) é refeita.

---

# Lote D — O jogo que se deixa navegar

## Fase 14 — Voltar, endereço e rolagem

Itens 23, 24, 25, 32.

**O que achei:**
- Toda a navegação mora em estado da tela (`ui/telas/Jogo.tsx:88–116`, `ui/useVida.ts:45`). Não há uso de histórico nem de endereço em nenhuma tela.
- A rolagem só volta ao topo em parte das trocas (`Jogo.tsx:155–160`); abrir uma pessoa, voltar ao início de uma área e trocar de tela ficam de fora.
- A tela final só mostra saída depois de encerrar a história (`ui/telas/Fim.tsx:137`).
- Na inicial, o espaço em uso mostra "Espaço vazio" enquanto o jogo carrega, e o botão já responde (`ui/telas/Inicio.tsx:34–39`).
- O aviso de substituição existe só na inicial (`Inicio.tsx:56`).

**O que muda:**
- Cada lugar do jogo tem endereço. O voltar do navegador e do celular anda dentro do jogo.
- Botão Voltar em toda tela, incluídas a criação e a tela final ("Voltar ao início" sem encerrar nada).
- Rolagem no topo em toda troca de lugar.
- Os espaços só respondem depois de carregar, com esqueleto no lugar do texto.
- A criação diz qual vida será substituída, e o botão final diz "Nascer e substituir Heloísa".
- O modo rápido sai de perto do "Viver mais um ano" e pede confirmação.

**Medida:** teste que percorre o mapa de intenções, vai e volta, e confere o lugar e a rolagem; teste da inicial antes de carregar.

## Fase 15 — Uma taxonomia só

Itens 26, 27, 28.

**O que muda** (proposta das sugestões, a decidir no fim):
- Abas: Hoje · Eu · Pessoas · Carreira · Semana · Dinheiro e lugares. Os destinos antigos continuam aceitos.
- Carreira reúne Estudos, Trabalho, Vida pública, esporte, arte e fé. "Outros caminhos" some.
- "No mundo" entra em Fama. Biografia e Retrospectiva viram História.
- O Celular fica com mensagens e notificações.
- O Menu ganha rótulo visível e a busca vai para o topo.
- Um nome só para cada coisa (Eu, e não Você; uma palavra só para sair).
- Cartões do Hoje e Vidas passadas passam a levar a algum lugar.

**Medida:** teste de que todo rótulo de destino existe na barra ou no Menu com o mesmo nome; teste de que nenhum cartão com cara de botão fica sem ação.

## Fase 16 — Limpeza e entrada certa

Itens 29, 30, 31, 33.

**O que muda:** cabeçalho compacto nas partes do Eu; uma lista de destinos por área; números de Fama e Patrimônio uma vez por tela; selos de pendência em todas as abas; Aparência abre em Corpo, Redes em Perfil, Tatuagens em "As suas", Hoje em Agora; rótulos que não cortam; fileira horizontal com indicação de que rola; a inicial usa a largura da mesa e respeita o tema.

**Medida:** capturas de antes e depois em 1366 e 390 px de cada área; teste de que nenhuma tela tem rolagem lateral.

---

## Fechamento

1. A busca e os portões recebem o que cada lote criou.
2. Notas da versão, vidas de teste (o jogador milionário e a caminhoneira refeitos) e capturas.
3. Bateria completa depois do último commit. Na 57 ela não foi repetida depois dos quatro últimos acertos.
4. Fontes em `docs/VIDA58-FONTES.md` para preço de luxo, metrô por cidade, mortalidade por idade e renda do frete.
5. Relatório na estrutura da seção 15 do Manual.
6. Publicação e conferência do site pelo conteúdo.

## Decisões do dono do jogo (18/12/2026)

| # | Decisão | Resposta |
|---|---|---|
| 1 | Uma publicação ou duas | **Uma publicação só**, ao fim do lote D. Os lotes são a ordem do desenvolvimento. |
| 2 | As seis abas novas e o fim de "Outros caminhos" | Aprovado como está nas sugestões. |
| 3 | O Celular só com mensagens e notificações | Sim, com atalhos nele na primeira versão. |
| 4 | O padrão de vida sobe sozinho | Sobe com aviso e botão de recusar. |
| 5 | A morte jovem pesa o comportamento | Sim, mantendo a taxa total da fonte. |
| 6 | Os arquivos de `docs/Sugestoes` | Commitar a remoção dos quatro antigos junto dos dois novos. |
# VIDA 57 — Plano: o mundo ligado, a vida longa e a vida para fora

- **Base:** a versão 56 (`claude/vida56-profissoes`, `5f6e9eeb`).
- **Pedido do dono do jogo (17/12/2026):** os 22 itens de `docs/Sugestoes/vida-proxima-atualizacao.md`, mais a escolha de clube pelo jogador e o modo dev de `docs/Sugestoes/vida-modo-dev-secreto.md`.
- **Situação deste documento:** plano aprovado pelo dono do jogo em 17/12/2026, com as decisões no fim. O que está escrito sobre o código de hoje foi lido no código; o que não foi conferido está marcado como "a conferir".
- **Execução:** um agente só, sem subagentes (Manual, seção 4). Antes da fase 1, reler as seções 4 e 15 do Manual (o relatório da 56 admite que não foram relidas no fim).

## O tamanho do pedido e a ordem que eu recomendo

São 23 frentes. A 56 teve 9 fases e já foi grande. Recomendo três lotes, cada um publicável sozinho:

| Lote | Nome | O que entra | Por que nessa ordem |
|---|---|---|---|
| A (57) | O mundo ligado | Dinheiro com fonte única, portões, busca, modo dev, empresas, caminhão e ônibus, viagens, Copa e Olimpíadas, escolher clube, fama e patrocínio | As três primeiras são base das outras. O modo dev é pequeno e destrava os vídeos. O resto são os pedidos diretos. |
| B (58) | A vida longa | Saúde com histórico, relação longa, filho adulto, velhice, cidade, fé, crime com consequência longa | Todos tratam dos anos depois dos 40 e se cruzam (a doença pesa na velhice, o filho na herança, a ficha no emprego). |
| C (59) | A vida para fora | Compartilhar, desafio da semana, modo rápido | Dependem da tela final certa (lote A) e do meio da vida mais cheio (lote B). |

**Decidido:** uma publicação só, ao fim do lote C. Os lotes são a ordem do desenvolvimento.

---

# Lote A — O mundo ligado

## Fase 1 — Dinheiro com fonte única

**O que existe:** o patrimônio sai de `sistemas/dinheiro` (`balanco(v).liquido`). O cartão da vida lê esse número. A partilha lê `sistemas/sucessao`. A fortuna do berço (`berco56`), o caixa da agência (`agente56`), o caixa do negócio e o das empresas (`empresa43`) têm contas próprias. A lista de bugs aponta 8 itens de "dinheiro que não fecha" e 13 de tela final que contradiz valores (68, 102: "Deixou 88,6 mi" contra partilha de 78,2 mi).

**O que muda** (`v57/dinheiro/contas57.ts`):
- **Uma conta só, por partes:** dinheiro na mão, aplicações, bens, a sua parte em cada empresa, o caixa da agência (a sua parte), o que a família guarda para você (berço), dívidas. Cada parte diz de qual sistema vem.
- **Todas as telas leem dela:** Vida › Dinheiro, Patrimônio, o berço, a empresa, a agência, a tela final, a partilha e o cartão.
- **O extrato do ano fecha:** saldo de janeiro + entradas − saídas = saldo de dezembro. A diferença, se houver, aparece como linha "sem origem" nos testes (nunca na tela).
- **O que não é seu fica dito:** o caixa da empresa e a fortuna dos pais aparecem ao lado, com a etiqueta "da empresa" e "da família".
- **Ponte entre os dois sistemas de empresa** (itens 100 e 101): o negócio aberto em Caminhos aparece em Patrimônio › Minhas empresas.

**Medida:** teste que joga 20 vidas sorteadas e confere, em cada ano, que as seis telas dão o mesmo número; teste de que tela final, partilha e cartão dão o mesmo valor deixado; as vidas 7, 11 e 15 da lista de bugs refeitas.

## Fase 2 — O limiar visível em todo portão

**O que existe:** 14 funções de "o que falta", cada uma com um formato (`faltaParaHosp56`, `faltaParaDirigir55`, `faltaNoCrime55`, `faltaParaAposentar55` e outras). Portões sem nada: a acreditação do hospital, o edital (Vida pública diz só "nenhum edital para você este ano"), a convocação da seleção, o diretor-geral, o banqueiro do bicho, a presidência da torcida.

**O que muda** (`v57/portoes/portao57.ts`):
- **Um formato só:** o que se pede, quanto você tem, quanto precisa, onde se resolve. Exemplo: "Reputação no mercado: 52 de 68. Sobe com temporada boa na Série A."
- **Um registro de portões:** cada sistema inscreve os seus. A tela de qualquer cargo, edital ou convocação mostra a lista.
- **Três estados ditos:** falta requisito (com número), requisito cumprido e à espera de data (com a data: "o edital abre em março de 2031"), não existe aqui ou nesta época (com o motivo).
- **Portões novos cobertos:** acreditação, edital de concurso, convocação, diretor-geral, banqueiro e cúpula do bicho, diretoria da torcida, viver de arte, convite de direção.

**Medida:** teste que percorre o registro e falha se algum portão fechado devolver lista vazia; teste das vidas de astronauta (itens 76 e 83) dizendo a data ou o motivo.

## Fase 3 — A busca que acha o sistema

**O que existe:** buscas separadas (Caminhos, Menu, Trabalho, compras). `buscaParecida55` corrige palavra errada e tem 26 grupos de palavras iguais, quase todos de compras e de profissões. Oito itens da lista de bugs são de "busca não acha" (bicho, samba, torcida, astronauta, estelionato, diretor).

**O que muda** (`v57/busca/indice57.ts`):
- **Um índice de tudo o que se pode abrir:** cada sistema, carreira, tela e loja com nome, nomes populares e sinônimos. Exemplos: "agente", "agência", "empresário de jogador"; "futebol feminino"; "geladeira"; "bicho", "banca", "apontador"; "crime", "traficante"; "samba", "carnaval"; "INSS", "aposentar".
- **A busca do Menu vira a principal** e as outras consultam o mesmo índice.
- **O resultado diz o estado:** aberto (leva lá), fechado (mostra o portão da fase 2), cedo demais ("a partir dos 16"), fora de época.
- **Sem resultado, a busca sugere** as três entradas mais próximas.

**Medida:** tabela de 150 palavras de jogador (as 30 que falharam nos testes, mais as populares) com a entrada esperada; o teste falha se alguma não achar.

## Fase 4 — O modo dev

**Regra combinada:** pular o grind, não inventar resultado. A largada tem de ser um estado que se alcança jogando.

**O que muda** (`v57/dev/dev57.ts`, `ui/v57/Dev57.tsx`):
- **Entrada:** `?dev=1` no endereço. Nenhum botão na interface.
- **Painel:** nome, país e cidade, ano de nascimento, berço, idade de largada (18, 20, 25, 30), dinheiro e dívida, atributos (até o teto do jogo normal), escolaridade, carreira e cargo, fama.
- **Seis largadas prontas:** jogador profissional aos 20, dono do esquema aos 26, político com mandato, médico formado, agente com sede, berço bilionário aos 18.
- **Como a vida é montada:** pelas mesmas funções que o jogo usa (formar, contratar, eleger, abrir a agência), e não escrevendo campos soltos. No fim passa pela conferência de save.
- **A marca:** a vida guarda que nasceu no modo dev. A tela final e o cartão dizem "vida montada".
- **A fazer na fase:** conferir como as vidas de teste da 56 (`docs/vida56-qa/`) foram montadas e reaproveitar.

**Medida:** teste de cada largada (carrega, joga 10 anos sem erro, a conta da fase 1 fecha); teste de que a marca aparece na tela final e no cartão.

## Fase 5 — As empresas

**Modelo principal:** Mesa. **Apoio:** Escada (o porte) e Grupo (a gente da empresa).

**O que está errado, conferido no código:** a mesa do dono tem 13 casos (6 em `mesa43`, 7 em `mesa53b`) e todos valem para qualquer empresa. Só o valor muda, por porcentagem do faturamento. O MEI e a montadora recebem o mesmo gerente de banco, a mesma ação trabalhista, a mesma franquia. Os cinco marcos do ano (`empresa43`) também são iguais para todos. Existem três catálogos: 16 negócios pequenos, 10 empresas de público e 10 ramos grandes.

**O que muda** (`v57/empresa/mesa57.ts`, `dados57/ramos57.ts`):
- **Cada caso passa a ter porte e ramo.** Os cinco degraus já existem (por conta própria, microempresa, pequena, média, S.A.).
- **Os 13 casos são reescritos por porte.** Exemplo do crédito: no pequeno, a maquininha que antecipa e o cartão pessoal; na média, o banco com garantia; na S.A., a emissão de dívida e o conselho.
- **Casos próprios de cada porte:** 10 ou mais por degrau. Pequeno: o fiado, o ponto que o dono quer de volta, o parente no caixa. Média: a auditoria, o gerente que leva a carteira. Grande: o conselho, o sindicato, a oferta de compra, a CPI.
- **Casos próprios de cada ramo:** 4 ou mais. Restaurante: cardápio, vigilância, cozinheiro que sai. Loja: estoque parado, furto. Transportadora: rota, frota, roubo de carga.
- **Os marcos do ano ganham o verbo do ramo** (o restaurante troca o cardápio; a loja faz a compra da estação).
- **Funcionário com nome e pedido** (aumento, folga, demissão), com memória de um ano para o outro.
- **Ramos novos (12):** transportadora, empresa de ônibus, padaria, mercado, farmácia, posto de combustível, bar, pet shop, autoescola, agência de viagens, revenda de veículos, confecção. Cada um com data de início quando for o caso.
- **A conferir:** se o custo do primeiro ano (item 95: custo 4 vezes o faturamento) foi acertado na 55.

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Subir de porte | A fachada cresce (a porta, a loja, o prédio, a sede) | Enquanto o porte durar |
| Contratar ou perder alguém | Uma pessoa a mais ou a menos atrás do balcão | Enquanto trabalhar lá |
| Caso à espera | O envelope na mesa | Até a resposta ou a virada do ano |
| Crise do ramo | A faixa na porta (greve, interdição, liquidação) | Enquanto durar |

**Medida:** teste de que duas empresas de portes diferentes, no mesmo ano, não recebem o mesmo texto; contagem de casos por porte e por ramo; teste de que nenhum caso de S.A. chega ao pequeno; simulação de 20 anos por ramo (quantos fecham no ano 1, lucro médio).

## Fase 6 — Caminhão e ônibus

**Modelo principal:** Temporada (o ano de estrada). **Apoio:** Campo (o veículo que se cuida).

**O que existe:** as ocupações caminhoneiro, motorista de caminhão e motorista de ônibus são empregos comuns. A garagem tem carro, moto, utilitário e picape; não tem caminhão nem ônibus.

**O que muda** (`dados57/pesados57.ts`, `v57/estrada/estrada57.ts`):
- **Na garagem:** caminhão leve, toco, truck, cavalo com carreta; van, micro-ônibus, ônibus urbano, ônibus rodoviário. Modelos por época e por país. Pedem a habilitação certa (C, D, E), com o portão da fase 2.
- **O veículo tem estado:** quilometragem, pneus, motor, revisão vencida, parcela. Quebra na estrada custa o frete.
- **O caminhoneiro autônomo:** escolhe o frete (carga, rota, prazo, valor, risco). A conta do frete aparece antes: diesel, pedágio, pneu, comida, parcela, o que sobra.
- **O ônibus:** empregado de linha (escala, passageiro, assalto, greve) ou dono (van escolar, fretamento, turismo, linha com concessão).
- **A estrada tem casos:** fila no porto, carga roubada, balança, chapa, noite sem dormir, família longe.
- **Regras de época (Brasil), a confirmar nas fontes:** a lei do descanso, a tabela do frete e a paralisação de 2018, o tacógrafo, o vale-pedágio.
- **Integração:** o caminhão próprio é o primeiro degrau da transportadora (fase 5); o ônibus de turismo liga às viagens (fase 7).

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Comprar ou trocar | O veículo na garagem, com a carroceria certa | Enquanto for seu |
| Pegar um frete | O mapa com a rota do ano | Até a entrega |
| Atrasar a revisão | A luz no painel | Até revisar ou quebrar |
| Quebrar | O veículo no acostamento | Até o conserto |

**Medida:** teste da conta do frete (o anunciado é o pago); teste de que a revisão atrasada aumenta a quebra; simulação de 15 anos de autônomo com e sem manutenção em dia.

## Fase 7 — Viagens

**Modelo principal:** Projeto em etapas (decidir, ir, voltar). **Apoio:** Laço (com quem se vai).

**O que existe:** 12 destinos no Brasil e 11 fora (`experiencias`), mais 35 da versão 14 (negócios, cultura, evento, lugares conhecidos, luxo). A Copa do ano já é destino. No celular a aba apareceu vazia aos 34 anos (item 134).

**O que muda** (`dados57/destinos57.ts`, `v57/viagem/viagem57.ts`):
- **Mais lugares:** de 58 para cerca de 150. Brasil por região (litoral, serra, interior, capitais), América do Sul, América do Norte, Europa, África, Ásia, Oceania.
- **Viagem com motivo:** férias, trabalho, evento (Copa, Olimpíada, festival), visita à família que mora longe, romaria (liga à fé, fase 16). Cada motivo muda custo, tempo e efeito.
- **A época manda no meio:** navio e trem, depois ônibus e carro, depois avião caro, depois avião barato. O preço e os dias mudam com o meio.
- **Destino fechado:** guerra, ditadura, pandemia, visto. A tela diz o motivo e a data em que reabre.
- **A viagem deixa marca:** a foto na fita, uma pessoa conhecida lá (que continua existindo), a vontade de voltar ou de morar.
- **Ir com o seu veículo:** de carro, de moto ou de ônibus de excursão.
- **A aba nunca fica vazia:** sem dinheiro ou sem idade, diz o que falta.

**Medida:** teste de que todo ano e todo país têm pelo menos 8 destinos possíveis; teste dos destinos fechados por data; teste da aba em 390 px.

## Fase 8 — A Copa do Mundo e as Olimpíadas

**Modelo principal:** Temporada (o ciclo de quatro anos). **Apoio:** Mesa (os casos do ciclo) e Grupo (a seleção).

**O que existe:** `sistemas/selecao` convoca pelo mérito e resolve o torneio numa conta só: uma linha na história ("caiu nas quartas"). Nas provas individuais, um sorteio decide a medalha. Os jogos do ano com decisão (`temporada42`) são do clube. O técnico de seleção já tem sistema (`selecao53`).

**O que muda** (`v57/selecao/ciclo57.ts`, `v57/selecao/jogos57.ts`):
- **O ciclo aparece:** uma faixa de quatro anos com eliminatórias, amistosos, torneio continental, a lista e a Copa.
- **A convocação com corte:** a pré-lista com nomes, os concorrentes da sua posição, o seu número contra o deles (portão da fase 2), o dia da lista.
- **A Copa jogo a jogo:** três jogos de grupo e o mata-mata, cada um com decisão antes e narração depois. Pênaltis com escolha. Reserva entra ou não entra.
- **A volta para casa:** a recepção ou a cobrança. Mexe na fama, nos contratos (fase 10), no clube e na família.
- **As Olimpíadas:** o índice com número, a seletiva, a vila, a prova única (eliminatória, semifinal, final), uma decisão em cada. Para natação, atletismo, luta, tênis, vôlei, basquete e futebol.
- **Regras de época:** os Jogos que não aconteceram (1940, 1944), os boicotes (1980, 1984), 2020 em 2021, a fase do amadorismo, o futebol olímpico com limite de idade, a Copa feminina desde 1991 e o futebol feminino olímpico desde 1996.
- **Os resultados são do jogo:** as sedes e as datas são as reais; o placar é o da sua vida, como já é hoje.
- **Integração:** o técnico de seleção (53) joga o mesmo torneio pelo banco; o agente (56) vê o agenciado valorizar; a viagem de torcedor (fase 7) vai ao mesmo torneio.

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Entrar no radar | O seu nome na pré-lista | Até a lista final |
| Ser convocado | A camisa da seleção no armário | Enquanto for convocado |
| Avançar de fase | A chave do torneio preenchida | Até o fim do torneio |
| Medalha ou título | A medalha ou a estrela na ficha | Para sempre |
| Voltar | A rua com festa ou o muro pichado | No ano da volta |

**Medida:** teste do calendário (anos de Copa e de Jogos, com as exceções); teste de que a campanha jogada e a história contam o mesmo resultado; simulação de 200 carreiras: quantos são convocados, quantos ganham.

## Fase 9 — Escolher o clube

**Modelo principal:** Mesa (a negociação).

**O que existe:** as propostas vêm do mundo. O clube sai de um sorteio fixo pela vida e pela data (`criarProposta`). `procurarClube` só serve a quem está sem clube. O jogador não aponta um clube.

**O que muda** (`v57/esporte/alvo57.ts`):
- **A ação "Quero jogar em...":** a lista de clubes por país e divisão. Antes de pedir, cada clube mostra o interesse provável e o motivo.
- **O clube responde:**
  - sim, com proposta (salário, prazo, titular ou reserva);
  - agora não, com o que falta em número ("reputação 52 de 68", "têm três na sua posição", "a taxa do seu clube é alta");
  - não, com o motivo (rival, idade, janela fechada, limite de estrangeiros).
- **O que pesa:** valor de mercado, porte do clube, posição carente no elenco, idade, as duas últimas temporadas, o contrato atual, a taxa.
- **Pedir tem custo:** o clube atual fica sabendo, a torcida reage, e o mesmo clube só ouve de novo na janela seguinte.
- **Vale para:** futebol, futsal, basquete e vôlei, e para a peneira da base. E-sports fica para depois.
- **Com agente bom** (56), a resposta vem mais precisa e a chance sobe.

**Medida:** teste de que a resposta negativa sempre traz motivo; teste de que a proposta aceita é a executada; simulação: atleta de Série B pedindo um grande (quase nunca), atleta de seleção pedindo um médio (quase sempre).

## Fase 10 — A fama e os patrocínios

**Modelo principal:** Campo (o nome, que se cuida). **Apoio:** Mesa (os contratos e as cobranças).

**O que existe:** sete camadas escritas em versões diferentes: a notoriedade, a ficha da fama (10.5), o núcleo de reconhecimento (13), o reconhecimento local (21), a agenda de convites (22), o meio dos famosos (30) e o alcance do nome (53). O patrocínio é uma renda mensal passiva (`rendaDeImagem`) e uma decisão solta a cada três anos (`f13_patrocinio`). Não há contrato, exigência nem multa. Contrato de material só existe para os agenciados do agente (56).

**O que muda** (`v57/fama/nome57.ts`, `v57/fama/contratos57.ts`):
- **Uma leitura só do nome:** quatro camadas (bairro, cidade, país, mundo), a origem, a imagem. As sete camadas antigas continuam como fonte; todas as telas e sistemas passam a ler a mesma função.
- **A tela diz como subir de camada**, com número (portão da fase 2).
- **Patrocínio vira contrato:**
  - a marca (da vida real, por categoria: material esportivo, banco, bebida, carro, moda, tecnologia, aposta), só na época e no país em que existe;
  - o valor por ano e o prazo;
  - o que pede: publicações, aparições, usar o produto;
  - as cláusulas: exclusividade na categoria, imagem (polêmica dá multa ou rescisão), bônus por título, Copa ou medalha;
  - a renovação só vem para quem entregou.
- **Categorias por época:** cigarro e bebida no esporte até a proibição, aposta depois da liberação, rede social depois que existe.
- **A fama cobra:** o pedido de foto, o fotógrafo, a família exposta, o golpe com o seu nome, o parente que pede dinheiro.
- **A fama ativa:** lançar, aparecer, dar entrevista, fazer parceria. O seguidor deixa de subir sozinho (item 126).
- **Ligações com o resto:**
  - Copa e Olimpíada (fase 8) mudam a camada e disparam o bônus;
  - o patrocinador do clube pode conflitar com o seu (fase 9);
  - crime e processo acionam a cláusula de imagem;
  - a política converte fama em voto com limiar visível (item 112);
  - a empresa ganha freguesia com o nome do dono (fase 5).
- **A renda passiva antiga** passa a ser a soma dos contratos, para não contar duas vezes (fase 1).

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Subir de camada | O mapa do nome: o bairro, a cidade, o país, o mundo acesos | Enquanto a camada durar |
| Assinar contrato | A marca na camisa, no boné ou no painel da entrevista | Enquanto o contrato valer |
| Descumprir | O aviso no contrato | Até cumprir ou romper |
| Polêmica | A manchete na banca | No ano |

**Medida:** teste de que todas as telas mostram a mesma camada; teste do contrato (entrega, multa, renovação); teste de que a renda de imagem não é contada duas vezes; as vidas 13 e 15 da lista de bugs refeitas.

---

# Lote B — A vida longa

## Fase 11 — Saúde com histórico

**Modelo:** Travessia (a doença longa) e Campo (o corpo).

**O que existe:** `sistemas/saude` tem sinal, diagnóstico, tratamento e controle. O plano de saúde aumenta o check-up. Há cirurgias (17), lesões com sequela e o exame que lê o corpo (55).

**O que muda:**
- **O prontuário:** a lista com data de exames, diagnósticos, internações, cirurgias e remédios em uso.
- **Tratamento longo:** etapas de meses ou anos, com adesão. Largar no meio tem preço dito antes.
- **Plano contra sistema público:** a fila (em meses), o que cobre, a carência, o reajuste por idade, a negativa. Antes de 1990 no Brasil, só quem tem carteira é atendido (a regra já está na 56, no hospital).
- **Sequela que limita:** o joelho tira o atleta, a coluna tira o pedreiro, a voz tira a cantora. O portão da carreira diz isso.
- **A mesma lesão não volta como nova** (item 25): a lesão tem estado.

**Medida:** teste da fila com e sem plano; teste da sequela fechando o portão; teste de que a lesão curada não reaparece igual.

## Fase 12 — A relação longa

**Modelo:** Laço.

**O que existe:** o casamento em etapas (`casamento`), o estado conjugal, as cinco dimensões da relação (28). O namoro repete (itens 28, 70, 108).

**O que muda:**
- **Fases com nome:** namoro, morar junto, casamento, os anos de rotina, a crise, o recomeço ou o fim.
- **A rotina a dois:** quem paga o quê (meio a meio, proporcional, um só), quem cuida da casa e dos filhos. A escolha fica e é lembrada.
- **O ciúme e a confiança:** casos com a outra pessoa tendo vontade própria.
- **A separação com partilha:** o regime de bens escolhido no casamento, a divisão, a guarda, a pensão. Lê a conta única (fase 1).
- **O ex não continua aparecendo como par** (item 70).

**Medida:** teste do regime de bens na partilha; teste de que o status não some sem evento; teste de 30 anos de casamento sem texto repetido em menos de 6 anos.

## Fase 13 — O filho adulto

**Modelo:** Laço.

**O que existe:** `filhos.processarDescendentes` dá a trajetória inteira; as vidas próprias (19) dão bolso, meta e união aos outros. O filho entra na empresa pela mesa (43).

**O que muda:**
- **A carreira do filho aparece:** o que ele faz, onde mora, com quem vive, com idade certa em todas as telas (item 107).
- **O pedido de ajuda:** dinheiro, moradia de volta, cuidar do neto, um emprego na sua empresa. Dizer sim ou não muda a relação por anos.
- **O conflito de herança:** entre irmãos, com o segundo casamento, com o filho que cuidou de você. Liga ao testamento (fase 14).
- **O filho também cuida:** na sua velhice, ele decide vir ou não.
- **A relação não cai só por falta de clique** (item 109).

**Medida:** teste das idades iguais em todas as telas; teste de que o pedido negado é lembrado; teste do conflito mudando a partilha.

## Fase 14 — A velhice jogável

**Modelo:** Travessia, com Campo (a rotina).

**O que existe:** a travessia da velhice (47) e 14 momentos a mais (53), um por ano. `faltaParaAposentar55` diz o que falta para aposentar.

**O que muda:**
- **A rotina do aposentado:** escolher com o que os dias se enchem (neto, bico, viagem, igreja, clube, horta, estudo, voluntariado). Cada escolha mexe em saúde, humor, dinheiro e relações.
- **O neto com nome:** uma relação inteira, da tarde na sua casa à formatura.
- **A doença crônica tratável:** liga à fase 11.
- **O testamento:** escrito, mudado, contestado. Quem fica com o quê, o que vai para a causa, a carta. A tela final cumpre.
- **O dinheiro da velhice:** a aposentadoria, o aluguel, o filho que ajuda, o selo certo quando não há renda (item 17).
- **Sinais antes do fim:** um ou dois, sem tirar a surpresa.

**Medida:** teste de que nenhuma vida fica 5 anos sem escolha depois dos 65; teste do testamento cumprido na partilha; contagem de anos vazios na fita antes e depois.

## Fase 15 — A cidade muda com você

**Modelo:** Campo (a cidade como algo que muda).

**O que existe:** o mapa da cidade (17), a ajuda à cidade (38), as obras do prefeito, do reitor e do diretor do hospital, a tabela dos clubes que sobem e descem.

**O que muda:**
- **O bairro tem estado:** valoriza, decai, ganha asfalto, metrô, shopping, violência. O valor do seu imóvel acompanha e a tela diz o motivo (item 8).
- **O que você fez fica no mapa:** a escola, o posto, a praça, a sua loja, a sede da sua empresa, o prédio que a sua construtora levantou.
- **O time da cidade:** sobe, cai, some. A cidade comenta.
- **A cidade lembra:** o filho da terra que foi à Copa, o prefeito que deixou a obra parada.
- **Voltar depois de anos:** a cidade mudou, e o texto diz o quê.

**Medida:** teste do valor do imóvel seguindo o bairro; teste das obras aparecendo no mapa e continuando lá; teste da volta à cidade natal.

## Fase 16 — Religião e fé

**Modelo:** Grupo (a comunidade).

**O que existe:** a carreira religiosa (16) e as crenças (14). A vida do fiel comum é rasa.

**O que muda:**
- **Frequentar:** a comunidade com gente de nome, o lugar que você ocupa nela.
- **A promessa:** feita num aperto, paga ou não. A romaria é uma viagem (fase 7).
- **A comunidade ajuda:** na doença, no desemprego, no luto, na saída da prisão.
- **A comunidade cobra:** a presença, a contribuição, o comportamento, o casamento, o filho.
- **Mudar de fé ou sair:** tem custo na família e no grupo.
- **Cada tradição com as suas palavras** (o catálogo da 16), sem tratar uma como padrão. Regras de época: a perseguição aos terreiros, o crescimento de cada tradição.

**Medida:** teste da promessa lembrada; teste da ajuda chegando a quem frequenta; revisão dos textos de cada tradição.

## Fase 17 — Crime com consequência longa

**Modelo:** Travessia (a volta).

**O que existe:** os antecedentes ficam guardados (`justica`). A ficha barra as ocupações que pedem idoneidade (`trabalho.ts`). Há pena alternativa.

**O que muda:**
- **A ficha visível:** o que consta, por quanto tempo, quando se apaga.
- **A tornozeleira e o regime:** horário, lugar proibido, apresentação mensal. Descumprir volta para a cela.
- **O emprego depois:** a entrevista que pergunta, a vaga que some, quem dá uma chance (a igreja, o parente, a cooperativa).
- **A vida em volta:** o crédito, o aluguel, a guarda do filho, o visto para viajar (fase 7), o cargo público.
- **A tela final reconhece o crime** (itens 50, 123).
- **A pena tem número** (item 119).

**Medida:** teste da ficha fechando e reabrindo portões com a data; teste da pena com início e fim; simulação de 10 anos depois da prisão: quantos conseguem emprego.

---

# Lote C — A vida para fora

## Fase 18 — Compartilhar a vida

**O que existe:** o cartão da vida é uma imagem feita no aparelho. O jogo não tem servidor.

**O que muda:**
- **O link da vida:** o resumo da tela final vai dentro do próprio endereço, compactado. Quem abre vê a tela final e a fita, só para leitura. Sem servidor e sem conta.
- **O desafio da semana:** todo mundo nasce igual naquela semana (mesmo lugar, ano e família, pela data) com um objetivo ("chegue à seleção", "morra sem dívida"). O cartão mostra o resultado.
- **Vida do modo dev** vai marcada (fase 4).

**Limite:** sem servidor não há placar geral. A comparação é entre quem troca o link.

**Medida:** teste do link (gera, abre, mostra o mesmo); teste de tamanho do endereço; teste de que o desafio dá a mesma largada em dois aparelhos.

## Fase 19 — O modo rápido

**O que muda:**
- **Uma vida em cerca de 15 minutos:** o jogo anda sozinho até a próxima decisão que pesa. O que é pequeno se resolve pelo caminho mais comum, como já acontece com os marcos da empresa.
- **Cerca de 30 paradas por vida:** nascer, escola, primeira escolha, carreira, par, filho, crise, velhice, testamento.
- **O resumo do trecho:** a cada parada, três linhas do que aconteceu.
- **Dá para sair do modo** a qualquer momento e continuar a mesma vida no ritmo normal.
- **A vida fica marcada** como rápida na tela final.

**Medida:** tempo medido em 10 vidas; teste de que o mesmo motor roda (nenhum sistema desligado); teste em 390 px com o botão sempre visível (itens 131 e 132).

---

## Fechamento de cada lote

1. A busca (fase 3) e os portões (fase 2) recebem tudo o que o lote criou.
2. A tela final conta o que é novo.
3. Notas da versão, vidas de teste e capturas em 1366 e 390 px.
4. Bateria completa depois do último commit (na 56 ela não foi repetida depois do fechamento).
5. Fontes (`docs/VIDA57-FONTES.md`) para toda regra de época.
6. Relatório na estrutura da seção 15 do Manual.
7. Publicação e conferência do site pelo conteúdo.

## Decisões do dono do jogo (17/12/2026)

| # | Decisão | Resposta |
|---|---|---|
| 1 | Uma publicação ou três lotes | **Uma publicação só.** O desenvolvimento segue em lotes (A, B, C), um depois do outro, sem publicar no meio. |
| 2 | Marcas dos patrocínios | **Marcas da vida real**, como as lojas do jogo já usam. Cada marca entra só na época e no país em que existe. |
| 3 | Renda passiva de imagem | Acaba: vira a soma dos contratos. Save antigo de famoso recebe contratos equivalentes na migração. |
| 4 | Link da vida sem servidor | Sim. Sem placar geral. |
| 5 | Os 12 ramos novos de empresa | Aprovados como estão na fase 5. |
| 6 | E-sports na escolha de clube e Paralimpíadas | Ficam fora desta versão. |
| 7 | Os pontos "a conferir" | Conferir todos antes da publicação final: o custo do primeiro ano da empresa pequena (item 95), como as vidas de teste da 56 foram montadas, e as fontes das regras de época do caminhoneiro. |

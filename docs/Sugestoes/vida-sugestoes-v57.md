# VIDA — sugestões v57

## Padrões gerais
- A família precisa enxergar o patrimônio: o jogo simula muito bem a ascensão do jogador, mas ainda não simula uma família multimilionária. Cônjuge, filho, preços e padrão de vida escalando com a fortuna da casa.
- Rework de UX/UI e navegação (pedido do Daniel em 2026-12-18): tá muito bagunçado tudo, desde a tela de criação até o final.

## Família / cônjuge (Guilherme Machado, 7/10)
- Família com agência: cônjuge poder parar de trabalhar se a casa tem dinheiro (com reação dele/dela — alívio, tédio, crise de identidade), ou pedir grana pra fundar empresa própria com risco e retorno.
- Escolher sócio/gerente da família ao abrir empresa, em vez de sorteado — esposa, filho adulto ou parente, com competência e conflito próprios.
- Financiar curso/faculdade do cônjuge e mudar a carreira dele/dela com o dinheiro da casa.

## Filho / futuro (Guilherme Machado)
- Filho com futuro negociável: sugerir faculdade/carreira (ele aceita, recusa ou negocia), pagar faculdade/intercâmbio, dar capital inicial e montar clínica/escritório/negócio pra ele.
- Escola particular/bilíngue, babá e plano de saúde particular como escolhas reais pra filho de rico, com custo e efeito.
- Filho adulto lembrando do que foi oferecido/negado e reagindo a isso na relação e na herança.

## Patrimônio / escala (Guilherme Machado)
- Emprego e dificuldade da família escalando com o patrimônio: rico não vira catador, vira dono da reciclagem (sugestão do grupo do jogo); desemprego e aluguel atrasado não combinam com dezenas de milhões na conta dos pais sem uma conversa antes.
- Preços acompanhando a escala da fortuna: mansão, reforma, anel "caro", casamento de luxo e agência pós-carreira com valores e opção de injetar capital próprio.
- Padrão de vida acompanhando a fortuna automaticamente (com aviso), em vez de "Modesto" com € 45 milhões até mudar à mão.

## Modo rápido (Guilherme Machado)
- Modo rápido não resolver decisão pesada de família: faculdade/carreira do filho, pedido de dinheiro de filho adulto e crise de cônjuge param o jogo como decisão que pesa.
- O que o modo rápido resolveu sozinho não contar como decisão do jogador na tela final ("pesou o que você negou" quando quem negou foi o modo rápido).

## UX/UI e navegação (Daniel, 2026-12-18; teste de navegação completo)
- Rework da navegação inteira, da tela de criação até a tela final: onde cada sistema mora, quantos cliques até ele e como voltar. Criação, abas principais e telas de fim de vida no mesmo padrão visual e de fluxo.

### Hierarquia
- Promover o Menu a navegação principal (é a melhor taxonomia, 11 grupos) ou alinhar as 6 abas a ele. Sugestão de abas: **Hoje · Eu · Pessoas · Carreira · Semana · Dinheiro e lugares** — Carreira reúne Trabalho + Estudos + Vida pública + carreiras, sem "Outros caminhos" (esporte/arte/fé viram grupos dentro de Carreira); "Dinheiro e lugares" renomeia a aba "Vida" (Casa/Cidade/Campo/Viagens em "Lugares", Dinheiro/Compras/Patrimônio em "Dinheiro").
- Fundir "No mundo" em Fama; fundir Biografia + Retrospectiva numa "História" só, com filtros e uma linha do tempo.
- Celular virar só notificações/mensagens, sem duplicar Banco/Agenda/Fama — hoje são três taxonomias (abas, Menu, Celular) nomeando a mesma coisa diferente.

### Nomes
- "Resumo" → "Atributos e cabeça", ou fazer um resumo de verdade, de uma tela.
- "Agenda" separar "Semana" de "Ano" (hoje esconde o calendário do ano inteiro).
- "A vida deles" → "Novidades deles"; "Nossa história" → "História da família"; ficha de pessoa "Vocês dois" → "A relação".
- Padronizar Eu/Você e os nomes de saída (Trocar de vida / Salvar e sair / Voltar ao início são três nomes pra sair; a aba "Vida" volta como "← Minha vida").

### Volta, estado e atalhos
- Histórico de verdade: URL por tela, voltar do navegador funcionando dentro do jogo, botão Voltar fixo em toda tela (inclusive tela final e criação).
- Rolagem sempre no topo ao trocar de tela; selos de pendência consistentes em todas as abas (Fama inclusive, não só Saúde).
- Cartões do Hoje clicáveis com caminho real (Eu›Fama); Vidas passadas clicáveis abrindo o legado/link da vida.
- Busca visível no topo (não só dentro do Menu), mantendo o deep-link atual que já acerta; logo com rótulo "Menu" visível.
- Modo rápido longe do botão de avançar ano e com confirmação ("avançar até a próxima decisão?").

### Limpeza e defaults
- Cabeçalho de perfil compacto nas subabas do Eu; uma única lista de destinos por hub (cortar "Agora/Próximos passos/Explorar" triplicados e os números repetidos de Fama/Patrimônio).
- Defaults certos: Aparência abre em Corpo, Redes em Perfil/Feed, Tatuagens em "As suas", Hoje em Agora.
- Inicial sem piscar "Espaço vazio" antes de carregar (esqueleto de carregamento) e usando a largura do desktop, com o tema respeitado.
- Aviso de substituição também dentro da criação e no botão final ("Nascer e substituir Heloísa").

## Estrada / ônibus (Rita Camargo, 7,5/10)
- Ônibus jogável de verdade: categoria D citada no portão da vaga, rota/linha/passageiro como verbo próprio (diferente do frete), e caminho claro de curso D → vaga → dirigir.
- Frete com limite por ano/tempo de estrada, pra conta não inflar repetindo frete no mesmo ano; marco de km/fretes contando o que foi feito.

## Viagens (Rita Camargo)
- Viagem com motivo escolhido (férias, trabalho, evento, família) com custo, transporte e efeito próprios — inclusive na viagem de negócios, que hoje não escolhe transporte.
- Custo real de passagem (ônibus a R$ 0 quebra a conta) e retrospectiva contando as viagens que aconteceram, com dias certos.

## Filho adulto (Rita Camargo)
- Pedido de filho adulto com botão de resposta: aceitar, negar ou negociar (faculdade, voltar pra casa, dinheiro de casamento) — lembrar sem poder responder frustra; a resposta entra na memória dele.

## Dinheiro / conta única (Rita Camargo)
- Renda da dona/caminhoneira aparecendo na conta única com nome próprio, em vez de R$ 0 e tudo em "da parceria"; imobiliária lendo a mesma renda (sem parcela de "94.000% da renda").
- Salto de conta e dívida sempre com origem nomeada no extrato.

## Busca (Rita Camargo)
- Busca sem ruído: "caminhão" trazendo caminhão primeiro, não dezenas de carreiras; filtro ativo ("ao alcance") avisado quando o resultado é zero.

## Crime / consequência longa (Rita Camargo)
- Condicional e tornozeleira como etapa jogável entre processo e absolvição/cumprimento, com regra e risco próprios.
- Ficha pesando em emprego de idoneidade (e reabilitação reabrindo), em vez de não bloquear nada; histórico da ficha contando o que houve.

## Empresas (Rita Camargo)
- Empresa reconhecendo experiência do ramo: caminhoneira abrindo transportadora não é "sem conhecer o ramo" — experiência vira vantagem inicial e texto próprio.
- Fechamento menos abrupto: prejuízo grande virando crise jogável (cortar custo, vender parte, pedir crédito) antes de fechar no 1º ano.

## Morte abrupta jovem (Henry Andrade, 1ª tentativa)
- Morte abrupta jovem com alguma agência ou aviso: sinal de risco antes (cansaço, estrada, imprudência), escolha que pesa no risco, ou pelo menos a vida registrando o que levou até ali — morrer aos 19 sem decisão nenhuma impede a vida inteira.

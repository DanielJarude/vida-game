# VIDA 40 · relatório da entrega

Base: `origin/main` em 6ffe668 (VIDA 39). Branch: `claude/vida40-crime-clubes-empresas`. Notas: `src/ui/novidades.ts` (versão 40).
Diretrizes seguidas: `docs/VIDA_Manual_Mestre_de_Diretrizes.docx`. Design do crime (Claude Docs): https://claude.ai/artifact/47Z11UnTStE1vvFUwgow34
Trabalho feito por um agente só, em sequência, sem subagentes.

## 1. Escopo pedido e interpretação

Pedido em 4/12/2026, numa única atualização:
1. Bebida e cigarro apareciam para crianças desde os 8 anos.
2. O futebol não tinha cartão amarelo nem vermelho.
3. A torcida organizada era um botão sem significado. Pedido: nomes reais das torcidas e progressão até a liderança, com gestão.
4. O dono de clube contratava jogador a jogador. Pedido: diretoria (futebol, saúde etc.), também no e-sports.
5. Empresas: vendidas automaticamente na morte, sem sucessor; crescimento "de milhão para bilhão em poucos anos"; sem histórico (por exemplo, de quando foi comprada).
6. Mais coisas para fazer na vida no campo.
7. Mais cortes de cabelo e barbas; cor da barba diferente da do cabelo.
8. Reformulação total do crime, com carreiras (assaltante, matador de aluguel e outras) com peso, perigo e profundidade.
9. Acrescentado durante o trabalho: a profissão de espião e equipamentos especiais (armas e outros), para o crime e para o dia a dia.
10. Acrescentado antes da publicação: torcidas reais de outros países e casas diferentes em cada lugar. Antes, os mesmos 13 tipos de moradia, com o mesmo desenho e a mesma descrição, apareciam em toda parte.

Decisões do usuário sobre o crime: sequestro e milícia entram; furtos a partir dos 14 e carreiras violentas a partir dos 18; o crime não é totalmente punitivo (morte rara); gírias reais; o crime segue as eras históricas, com acontecimentos reais cujo desfecho a vida pode mudar; contratos podem mirar conhecidos e famosos (quanto mais importante o alvo, mais paga).

Regras adotadas (aceitas pelo usuário):
- Os alvos de contrato são sempre gente do mundo do jogo. Figuras históricas reais aparecem só como contexto, e crimes reais recentes não viram evento jogável.
- As organizações criminosas têm nomes fictícios. Há uma lista de bloqueio de grupos reais, e um teste confere que nenhum nome gerado bate com ela.

## 2. Áreas, arquivos e fluxos auditados

`sistemas/vicios38`, `conteudo/escolhas` e `adolescencia` (hábitos); `sistemas/esporte` (`fecharTemporada`, `linhaDaTemporada`); `sistemas/cotidiano38` (a torcida antiga); `v20/clubes/clubes20` e `v31/esports/org31` (o ano do clube e da organização, o mercado); `sistemas/sucessao` (inventário, partilha, `continuarComo`); `sistemas/empresas`, `empresas129` e `empresas13` e `dados14/empresas/valuation` (receita, avaliação, decisões); `v18/rural/*` (a fazenda); `ui/avatar/cabelos` e `Retrato` (desenho), `sistemas/estilo` e `identidade` (regras e genes); `sistemas/ilicito`, `submundo`, `faccoes`, `conflitosCriminais`, `justica`, `porFora` e `corpo` (o Submundo inteiro); `dados/ocupacoes`, `dados/carreiras` e `sistemas/concurso` (profissões); `vite.config.ts` (pacotes).

## 3. Problemas encontrados (por gravidade)

| Gravidade | Problema | Causa |
|---|---|---|
| Alta | Criança podia beber e fumar | `disponibilidadeVicio38` não olhava a idade |
| Alta | Empresas sempre vendidas na morte | `inventario` convertia a parte em dinheiro, a 85%, sem atribuição possível |
| Alta | Crescimento das empresas sem limite | Receita linear no número de unidades (pequenas). Comprar a concorrente custava 30% do valor da sua empresa e trazia a cópia da melhor linha, todo ano |
| Média | Nomes de organizações de brincadeira e um apelido ofensivo | `submundo.nomeDeOrganizacao` e `faccoes.nomeNovo` |
| Média | Facção brasileira saía ao acaso | `faccoes.estiloDe` comparava o país com `'br'`, e o jogo usa `'BR'` |
| Média | Torcida sem conteúdo; cartões inexistentes; dono sem diretoria | Funcionalidade ausente |
| Baixa | O histórico das empresas existia nos dados, mas não aparecia na tela | Funcionalidade parcial |

Não reproduzido: "de milhão para bilhão em poucos anos". Na simulação com donos ativos, nem antes da mudança a mediana passava de 15 anos para chegar ao bilhão. Os mecanismos sem limite foram corrigidos. Para confirmar o caso do usuário, preciso de um save em que isso tenha acontecido.

## 4. Correções e implementações

- **Item 1 · Bebida e cigarro** (`sistemas/vicios38`): antes dos 14, nada (o botão some). Até a idade legal do lugar (beber: a da vida noturna; fumar: a maioridade, no mínimo 18), só escondido: 30% de chance de os pais descobrirem (tensão, confiança, estresse), e o vício pega mais rápido. Os hábitos (`corpo.habitos`) acompanham o nível. O apelido ofensivo saiu.
- **Item 2 · Cartões** (`sistemas/cartoes40`, ligado em `fecharTemporada`):
  - Amarelos e vermelhos por posição, temperamento (impulsividade) e perfil Marrento.
  - Suspensão: 3 amarelos = 1 jogo; vermelho = 1 ou 2 jogos.
  - Os cartões entram nos totais da carreira, na linha da temporada e na biografia (o primeiro vermelho, quem coleciona).
  - Sorteio próprio, sem mexer no acaso da temporada.
- **Item 3 · Torcida organizada** (`sistemas/torcida40`, `dados40/torcidas40`, `ui/v40/Torcida40`):
  - O time do coração e o grupo real da época, com fonte. Os de ano de fundação incerto só aparecem a partir de 2000.
  - Antes do grupo real existir, uma uniformizada sem nome próprio; antes de 1940, nenhuma.
  - Seis cargos, até a presidência por eleição.
  - Amigos da torcida, caravanas, sede, confusão (lesão, afastamento do estádio).
  - O resultado do clube na tabela do país mexe no humor.
  - Gestão anual do presidente (6 prioridades): caixa, sócios, humor, relação com a diretoria, punições, oposição.
  - Integração com o atleta e com o dono do clube.
- **Item 4 · Aparência** (`dados40/aparencia40`, `ui/avatar/cabelos`, `Retrato`, `sistemas/estilo`, `identidade`):
  - 19 cortes e 10 barbas e bigodes, todos desenhados com as peças do retrato (textura, idade, calvície).
  - Cor da barba separada da do cabelo (`Visual.corBarba`); não vai para os genes.
  - As barbas novas também aparecem na gente do mundo, sem mudar o sorteio da vida.
- **Item 5 · Empresas** (`sistemas/empresas40`, `sucessao`, `empresas`, `empresas129`, `ui/v40/HistoriaDaEmpresa40`, `Legado`):
  - Sucessor escolhido em vida entre quem herda.
  - A empresa entra no inventário como bem: passa em espécie (inteira, ou na parte que o quinhão cobre; o resto é vendido) e segue com quem continua a história (`Posses.empresas40`).
  - Na tela de herança, pode ser atribuída como os imóveis.
  - A linha do tempo da empresa aparece na tela, com marcos de valor e recorde.
  - Crescimento:
    - a terceira unidade em diante na mesma cidade rende menos;
    - o produto sem ciclo próprio envelhece depois de 8 anos;
    - de 5 linhas em diante, cada nova linha reduz um pouco a receita das outras;
    - nenhuma linha passa de cerca de 30% do mercado do produto;
    - a concorrente custa o que traz, mais 20%.
- **Item 6 · Diretoria** (`v40/diretoria40`, `clubes20`, `org31`, `ui/v40/Diretoria40`):
  - Cinco cargos no clube e cinco na organização de e-sports.
  - Candidatos com nome, competência (revelada depois de um ano), salário e estilo.
  - O pedido do dono (setor ou função, perfil, verba) é executado no mercado no fim da temporada.
  - Efeitos na receita, no custo, na torcida e nos fãs, na força e na base ou academy.
  - Relatório anual e aba "Diretoria".
- **Item 7 · Campo** (`v40/campo40`, `ui/v40/Campo40` na tela do Campo):
  - 8 lidas conforme a propriedade. A caça só aparece onde é legal: o controle do javali com o Ibama no Brasil, e a temporada com licença nos EUA e no Canadá.
  - Provas de rodeio, laço, tambor e vaquejada (no Nordeste), com montaria, prêmio e queda.
  - Compadres de verdade.
  - 6 situações do ano com escolhas e custo.
- **Item 8 · Crime** (`v40/crime/{dados40,crime40}`, `dados/crimeNomes40`, `submundo`, `faccoes`, `ui/v40/Crime40`):
  - 15 carreiras (12 atuais e 3 de época) com 4 degraus e gíria.
  - A porta por contato (que pode ser da polícia).
  - Trabalhos com alvo (conhecido ou famoso), plano, confronto, equipe e investigação prévia.
  - O peso: calor, medo (cabeça e casa), inimigos com nome, dívidas cobradas, código pessoal, ficha, saída com custo.
  - Nas épocas: o sequestro do embaixador Elbrick (1969), com o desfecho da vida e o registro do que aconteceu de verdade; a Anistia de 1979; o fim da carreira de época com a época.
  - Integração: a exposição do envolvimento alimenta a investigação e o processo de sempre; o flagrante prende e abre processo; a morte rara usa `morteNoCrime`; o dinheiro entra "por fora".
  - Nomes críveis e títulos de hierarquia novos; as organizações com nome antigo são renomeadas no ano.
- **Item 10 · Espião** (`dados/ocupacoes`, `v40/espiao40`, `ui/v40/Espiao40` no Trabalho):
  - Oficial de inteligência (concurso), agente de campo e chefe de estação.
  - A agência do país e da época.
  - 6 missões, fontes, cobertura, expulsão (com cobertura diplomática) ou prisão no exterior, o segredo em casa, a proposta de agente duplo e a descoberta.
- **Item 11 · Equipamentos** (`v40/equipamentos40`, na Casa e no Submundo):
  - 9 itens com a lei do país: arma registrada no Brasil a partir dos 25 anos e sem antecedentes; nos EUA, a partir dos 21; fora disso, não há compra legal.
  - Arma e colete ilegais só por quem tem contato com o crime.
  - Efeitos reais no crime: arma, colete, rádio, descartáveis, câmeras, blindagem.
  - O cofre faz a busca policial levar menos dinheiro.
- **Item 12 · Casas de cada lugar** (`dados/moradias40`, `dados/bens`, `sistemas/mercado`, `ui/v14/fachadas/casas14`, `leituraMaterial`, `Desenhos`):
  - 20 tipos regionais, cada um com onde e quando existe, descrição e desenho próprio (forma, material, cor, vigas do enxaimel, água sob a palafita, vizinhos colados, mansarda, escadaria, coqueiro, chaminé).
  - A escolha de fachada do jogador vence o estilo.
  - Os regionais entram no fim da lista de ofertas, então as ofertas de sempre continuam iguais.
- **Item 13 · Torcidas de outros países:** Itália (Fossa dei Leoni 1968, Boys SAN 1969, Irriducibili 1987–2019, Drughi), Espanha (Biris Norte 1975, Ultras Sur 1980, Boixos Nois 1981, Frente Atlético), Alemanha (Schickeria 2002, The Unity, Commando Cannstatt), Uruguai (La Barra Ámsterdam 1970) e Argentina (La Guardia Imperial, La Barra del Rojo). Fontes em `dados40/torcidas40`. O grupo que se dissolve vira a torcida sem nome.
- **Build:** pacote próprio `motor-extras40` para os módulos novos. O `motor` ficou em 798 kB (limite de 800 kB).

## 5. Preservado e integrações verificadas

- Saves antigos: só campos opcionais novos. Sem normalizador obrigatório; a torcida antiga (`fatos['torcida:ativa']`) é aproveitada ao escolher o time.
- O Submundo de sempre (contatos, organizações vivas, Justiça, confisco) segue funcionando; os 120 testes antigos do crime passam.
- Os testes antigos de empresas e herança (194), clube e org (30), fazenda (40), cabelo e barba (20) e esporte (fora da falha que já existia) passam.

## 6. Testes executados e resultados reais

- Novos: `vida40Vicios` (5), `vida40Cartoes` (4), `vida40Torcida` (6), `vida40Aparencia` (3), `vida40Empresas` (5), `vida40Diretoria` (4), `vida40Campo` (4), `vida40Crime` (10), `vida40EspiaoEquip` (6), `vida40Casas` (4); `vida40Torcida` passou a ter 7 testes.
- Teste antigo ajustado à intenção: `ui/__tests__/casas.test.tsx`. Os tipos regionais usam a forma de base com estilo próprio; os de sempre continuam com uma forma cada.
- Simulações:
  - Empresas: `docs/vida40-crescimento-antes.txt` e `-depois.txt`, com o mesmo agente na base e na versão nova.
  - Crime: `docs/vida40-crime-simulacao.txt`. Em 10 anos de atividade, de 15% a 30% são presos (flagrante) e de 0% a 4,7% morrem (só nas carreiras violentas).
- Falha que já existia: `rework11Esportes` (7 testes, "Município desconhecido: es:barcelona"), que também falha em 6ffe668.
- **Suíte completa** (Node 22, `--maxWorkers=3`, ext4):
  - 1ª rodada: 3.569 passaram e 5 falharam. Três eram desta versão e foram corrigidas: o botão de contato duplicado, o papel de aba e os nomes sem artigo.
  - 2ª rodada: 3.576 passaram e 3 falharam, todas por estouro de limite de tempo fixo no próprio teste: `fechamentoMundo` #4 (60 s), `motor` "regra de agência" (60 s) e `profissao` "treinar dobrado" (90 s). São as mesmas que o relatório da VIDA 39 registra falhando também na base.
  - Os 30 erros são `EnvironmentTeardownError` (carregamento preguiçoso no jsdom depois do fim do teste), um problema de ambiente que já existia.
- **Typecheck** (`tsc --noEmit`): limpo.
- **Build:** `motor` com 798.246 bytes (limite de 800 kB); `motor-textos` 795 kB; `motor-extras40` 57 kB. Os mesmos 9 avisos de ciclo entre pacotes de antes.
- **Smoke** (`scripts/itch/smoke.mjs`): 37/37.
- **Conferência visual no build de produção** (`scripts/qa40/tour.mjs` com saves gerados pelo motor em `scripts/qa40/saves.ts`): as 9 telas novas (trabalhos, carreiras e equipamentos do crime; torcida; casa; equipamentos da casa; história da empresa; diretoria do clube; vida na roça), em 1440 e 390 px, sem erro de página e sem rolagem horizontal. Imagens em `docs/vida40/`.
- **Defeitos que a conferência visual pegou:**
  - os equipamentos estavam num componente que o jogo não usa; foram movidos para a tela real (`VidaConcreta`);
  - os dois trabalhos do ano saíam iguais no primeiro degrau; agora nunca se repetem, com teste.
  - Nas folhas de desenho: a franja do corte "emo" e o coque baixo; as casas vizinhas desenhadas por cima da casa e sem janelas.

## 7. Pendências e pontos de decisão

- O "bilhão em poucos anos" não foi reproduzido: preciso de um save em que aconteceu.
- As torcidas de ano de fundação não confirmado (Young Flu, Os Fanáticos, Bamor, TUI, Império Alviverde, Inferno Coral, Cearamor, Camisa 12, Fúria Independente) só aparecem a partir de 2000. Com fonte, o ano pode ser corrigido.
- O crime não tem tela de "grande trabalho" em etapas separadas. O plano, a equipe, o confronto e a investigação prévia são escolhidos numa só tela.

## 8. Publicação

- Publicado em 4/12/2026: `main` e `claude/fix-pos-rework3-playtest` (o ramo de produção do Cloudflare Pages) avançaram de 6ffe668 para 234922d, sem mesclagem. O ramo `claude/vida40-crime-clubes-empresas` também foi enviado.
- Produção conferida: https://vida-game.pages.dev/ passou a servir `index-DPB-8NzB.js`, o mesmo arquivo do build local, cerca de 5 minutos depois do envio.
- Navegação real no site publicado (`scripts/qa40/tour.mjs` com `URL=https://vida-game.pages.dev/`): as 9 telas novas em 1440 e 390 px, todas abertas e sem erro de página.

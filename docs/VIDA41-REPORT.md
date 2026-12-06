# VIDA 41 · relatório da entrega

Base: 06db90d (VIDA 40.4, publicada). Worktree: `~/vida-trabalho/v41`. Notas: `src/ui/novidades.ts` (versão 41). Pesquisa com fontes: `docs/VIDA41-PESQUISA.md`.
O trabalho foi feito por um agente só, em sequência, sem subagentes. Segue o *VIDA_Manual_Mestre_de_Diretrizes*, que ganhou nesta entrega a seção 9 "Padrão de profundidade de um caminho (modelo Campo)".

## 1. Pedido

1. **Política mais viva.**
   - Poder fundar partido.
   - Ir além dos cargos eletivos: cargos dentro do partido, ministérios, presidência da Câmara e do Senado, STF.
   - Na ditadura, o partido é clandestino, com risco real e explicado.
2. **Clube.**
   - Ser dono era difícil e repetitivo. A queixa principal: "quase sempre é impossível contratar por causa do fair-play financeiro".
   - Criar também o caminho de presidente, com a trajetória inteira no clube associativo.
3. **Torcida organizada.**
   - Era repetitiva, e as ações não tinham peso.
   - Seguir o plano aprovado: jogos de verdade, rivais com memória, alas, caravana em etapas, consequências que ficam e eleição com campanha.
4. **O modelo do Campo** (representação visual, abas, diagnóstico, livro do período, situações com escolha) vira regra no manual.
5. **Tudo numa atualização só.**

## 2. A causa do "impossível contratar"

`clubes20.ts` bloqueava toda contratação quando a folha mais o salário novo passava de 70% da receita do ano anterior.

- O bloqueio valia em qualquer país e em qualquer época, até em 1950.
- O aporte do dono não contava como receita.
- Todo ano, o motor cortava a folha sozinho quando ela passava de 55–60%.

Com isso, quem tinha dinheiro não conseguia usá-lo, e o ano se repetia: corte, bloqueio, corte.

## 3. O que foi feito

### Clube (`motor/v41/clube/*`, `ui/v41/Clube41.tsx`)

- **O controle financeiro da época** (`financas41.ts`):

  | Onde | Regra |
  |---|---|
  | Brasil, antes de 2026 | Nada. |
  | Brasil, 2026–2027 | Fase educativa da CBF: 80%, só advertência. |
  | Brasil, 2028 | 80%. |
  | Brasil, de 2029 | 70% na Série A, 80% na Série B. |
  | UEFA, 2011–2022, só quem joga as copas | Equilíbrio de três anos; o aporte do dono conta, com teto de 30% da receita. |
  | UEFA, depois de 2022 | 90%, 80% e depois 70% do custo do elenco. |

  - Passar do limite pune no fim do ano, numa escada: advertência, multa, proibição de registrar jogadores e perda de pontos.
  - A compra não é mais bloqueada. Só a proibição de registrar impede contratar.
  - O corte automático da folha só acontece numa crise de verdade: caixa zerado e dívida acima de 1,5 vez a receita.
- **Outras formas de contratar:**
  - Compra parcelada: 40% agora, o resto em duas temporadas.
  - Jogador sem clube: só as luvas.
  - Empréstimo: até 24 anos, com taxa de 10%, e o jogador volta no fim da temporada.
- **A dívida renegociada:**
  - Timemania (2006): 6% ao ano.
  - Profut (2015): 5% ao ano. A folha precisa ficar até 80% da receita, ou o benefício cai.
  - Fora disso, um acordo com os credores: 7% ao ano, com perda de reputação.
- **A aba Finanças e controle** mostra:
  - o regime da época;
  - a barra do custo do elenco, com a marca do teto;
  - o demonstrativo linha a linha da última temporada;
  - o que já está contratado para os próximos anos;
  - a dívida;
  - as punições.
- **No mercado:**
  - o botão de compra parcelada e a prévia de como fica o custo do elenco;
  - as seções de jogadores sem clube e de emprestados.
- **A temporada em fases**, no painel: pré-temporada, janela, estadual, campeonato, copa e balanço, com os assuntos da mesa em cada fase.
- **A mesa** ganhou cerca de 33 assuntos novos (`mesa41.ts`). Alguns viram arcos de vários anos:
  - salários atrasados → processo trabalhista → penhora;
  - a joia assediada → a estreia;
  - o vestiário rachado → o motim;
  - a comissão por fora → o escândalo;
  - rendas de vários anos: naming rights, patrocínio de apostas, cota de TV, sócio-torcedor.
- **O sócio até a presidência** (`socio41.ts`):
  - Só em clube associativo: Brasil, Argentina, Portugal, Alemanha, Uruguai, Chile e Paraguai. Na Espanha, só os quatro clubes que continuaram associativos depois de 1992.
  - O caminho é sócio → conselheiro → diretor (com uma pasta) → vice → presidente, sempre por eleição, a cada três anos, com campanha.
  - O conselho aparece desenhado num semicírculo.
  - O presidente:
    - não aporta, não tira dividendo e não vende o clube;
    - não tem o clube no patrimônio;
    - presta contas todo ano; duas reprovações abrem o impeachment.
  - A SAF (Brasil, 2021 em diante) pode ir para um investidor de fora ou para você.

### Torcida (`motor/v41/torcida/torcida41.ts`, `ui/v41/Torcida41.tsx`, `ui/v40/Torcida40.tsx` em abas)

- **Jogos de verdade:**
  - Oito por temporada, incluindo os clássicos, em casa e fora, contra os rivais da cidade (ou do estado).
  - Cada jogo tem placar e um modo de torcer: cantar, festa, protesto ou provocar.
- **Os rivais têm memória:** o ódio, as brigas ganhas e perdidas, o último episódio e o pacto de paz. A organizada rival aparece com o nome real do ano.
- **As alas:**
  - Bateria, velha guarda, a ala do bairro, a pista e os radicais.
  - Cada uma tem líder, tamanho e apoio a você.
  - Dá para se aproximar de uma ala ou enfrentar o líder dela.
  - Na presidência, uma ala grande que não apoia você racha e leva gente.
- **A caravana em quatro escolhas** (saída, parada, chegada, volta). Cada escolha muda o risco e a festa.
- **As marcas que ficam**, pela lei da época:

  | Época | O que pode acontecer |
  |---|---|
  | Antes de 2003 | Delegacia. |
  | Estatuto do Torcedor (2003) | Afastamento individual. |
  | Lei 12.299/2010 | Responsabilidade civil da organizada (indenização paga pelo caixa e, em parte, por quem organizou); a torcida inteira banida por até 3 anos; cadastro obrigatório. |
  | Lei Geral do Esporte (2023) | A torcida banida por até 5 anos. |

  O processo criminal é o de verdade do jogo (`abrirProcesso`). Dá para recorrer com advogado.
- **A eleição** é nos anos pares, com campanha: visitar as alas, o debate, a promessa e o acordo com os radicais, que cobram depois.
- **Na tela:**
  - a arquibancada desenhada: as cabeças por ala, o bandeirão quando há festa, a faixa de protesto e o setor interditado;
  - a sede desenhada;
  - cinco abas: jogos e caravanas, o cargo, alas e rivais, a lei e as marcas, sede e história.

### Política (`motor/v41/politica/*`, `ui/v41/Politica41.tsx`)

- **Fundar partido pela época** (`partido41.ts`):

  | Época | Regra |
  |---|---|
  | Estado Novo (1937–1945) | Só clandestino. |
  | 1945–1965 | Registro com eleitores em cinco estados (10 mil; 50 mil de 1950). |
  | AI-2 até a reforma de 1979 | Só clandestino. |
  | 1947–1985, partido comunista | Clandestino. |
  | Reforma de 1979 | Os não comunistas podem se registrar. |
  | EC 25/1985 | Todos. |
  | Lei 9.096/1995 | Assinaturas de 0,5% dos votos da Câmara (490 mil em 2020), em 9 estados, em dois anos. |

  Fora do Brasil, Portugal, Espanha, Chile e Argentina na ditadura também.
- **A clandestinidade:**
  - Ações: células, jornal, cautela e a frente legal pelo MDB.
  - A repressão chega conforme a exposição, mais forte de 1969 a 1974. O risco aparece na tela em porcentagem.
  - Consequências: ser fichado; a prisão, com meses de interrogatório; a ameaça com a escolha entre ficar e o exílio.
  - A anistia de 1979 traz o exilado de volta, e depois vem a legalização.
- **O partido registrado:**
  - filiados, diretórios e o mapa dos estados;
  - a bancada nas eleições gerais e municipais;
  - o fundo partidário a partir de 1995;
  - a cláusula de barreira (EC 97/2017): 1,5% em 2018, 2% em 2022, 2,5% em 2026 e 3% depois; quem não passa perde o fundo, o tempo de TV e parte da bancada;
  - a federação, a partir de 2022;
  - a fusão, a expulsão, o racha e a reunificação.
  - Antes de 2016, criar partido é justa causa e o mandato fica com você. Depois, vale a regra da janela.
- **A direção partidária:**
  - Em qualquer partido, de militante a presidente nacional, pela convenção anual.
  - O cargo soma na base partidária, que é o que pesa na escolha de quem encabeça a chapa.
- **O governo** (`poder41.ts`):
  - O convite chega (ou você pede) para uma pasta no ministério ou numa secretaria estadual ou municipal.
  - Ministro precisa ter mais de 21 anos (CF, art. 87).
  - O deputado e o senador se licenciam e o mandato fica (CF, art. 56); quem ocupa cargo executivo não pode aceitar.
  - Na pasta: verba, entregas, a confiança de quem nomeou, cinco tipos de crise com escolha e a reforma ministerial.
  - O cargo tem salário.
- **A Mesa:**
  - A eleição é a cada dois anos, por maioria absoluta: 257 de 513 na Câmara, 41 de 81 no Senado.
  - A campanha tem quatro movimentos (as bancadas, o governo, os cargos, a pauta).
  - A recondução é vedada dentro da mesma legislatura (CF, art. 57, §4º).
  - Quem preside pode pautar ou engavetar.
- **O STF:**
  - Só no Brasil, para quem é formado em Direito.
  - Idade de indicação: de 35 a 65 anos incompletos, ou 70 desde a EC 122/2022.
  - A cotação do nome decide a indicação.
  - O caminho: o convite, a sabatina com três respostas e a votação no Senado, que exige 41 votos.
  - Quem toma posse deixa o partido (CF, art. 95).
  - Cada ano traz um caso para votar. A presidência da Corte vem por antiguidade.
  - A aposentadoria é compulsória: aos 70 anos, ou aos 75 desde a EC 88/2015.
- **O mandato por dentro** (`mandato41.ts`):
  - Projetos com tramitação: protocolo → comissões → plenário → a outra casa (no Congresso) → sanção ou veto. A urgência pula as comissões.
  - CPI: um terço da casa assina e quem preside decide se instala.
  - Emendas: impositivas desde a EC 86/2015; antes, dependiam de o governo liberar.
  - O gabinete, técnico ou político.
  - Base, oposição ou independente.
  - Pesquisas encomendadas, com gráfico.
- **Na tela:** sete abas (o partido, a direção, o mandato, o governo, a Mesa, o Supremo, pesquisas), o mapa dos 27 estados em ladrilhos, o plenário da Câmara com a bancada, a contagem da Mesa no plenário, as onze cadeiras do STF e o gráfico das pesquisas.

### Os caminhos se tocam (`motor/v41/integracoes41.ts`)

- A organizada banida esvazia o clube que você comanda.
- A briga da sua organizada chama o STJD na mesa do clube.
- Quem dirige a organizada ganha base eleitoral todo ano.
- Presidir o clube dá nome e base na política.
- A sua CPI da violência nos estádios racha a sua própria organizada.

### Engenharia

- O código novo fica num pacote próprio, `motor-extras41`, carregado com o motor.
- O pacote `motor` (790 kB) ganhou folga quando `v32` saiu dele.
- Ganchos pequenos ligam o código novo ao motor de base, sem trazê-lo para o pacote base: `GANCHOS_CLUBE41`, `GANCHOS_TORCIDA41`, `GANCHOS_POLITICA41`, `registrarModelos31` e `PARTIDOS_FUNDADOS41`.

## 4. Verificação

- **Tipos:** `tsc --noEmit` sem erros.
- **Pacotes do build** (o limite de 800 kB ficou intacto):

  | Pacote | Tamanho |
  |---|---|
  | motor-textos | 795,4 kB |
  | motor | 790,3 kB (era 798,8 kB) |
  | motor-dados | 789,6 kB |
  | motor-carreira | 771,4 kB |
  | motor-extras41 (novo) | 154,8 kB |
  | Politica41 (tela, sob demanda) | 30,1 kB |

- **Testes novos:** `vida41Torcida` (8), `vida41Politica` (8), `vida41Clube` (4, tela), `vida41Politica` (2, tela). Todos passam, junto com as notas (`vida30Novidades`, `rework106`) e a auditoria de CSS (`fixPosPlaytestHumano`).
- **A suíte inteira:** 3.657 testes, 9 falharam, todos por tempo. Rodando os arquivos de novo:
  - Com o tempo padrão, 7 testes passaram do limite. Na base 06db90d (a 40.4 publicada), os mesmos 7 testes passam do limite, com as mesmas durações. São lentos nesta máquina; não foi a VIDA 41.
  - Com mais tempo, 4 deles passam. Os outros 3 têm o tempo-limite dentro do próprio teste:
    - motor: "linguagem de escolha";
    - profissão: "treinar dobrado";
    - fechamento do mundo: "bom gênio".
- **Simulação** (`scripts/sim/vida41.ts`, 12 vidas por caminho, ações sorteadas entre as possíveis):

  | Caminho | Anos | Quedas | Números inválidos | O que se alcançou |
  |---|---|---|---|---|
  | Dono (2012–2027) | 180 | 0 | 0 | 12 de 12 ainda donos; 12 renegociaram a dívida; 11 com histórias de várias temporadas; 176 contratações |
  | Sócio (1995–2025) | 360 | 0 | 0 | 6 chegaram a presidente; 5 levaram o clube à SAF |
  | Torcida (2003–2028) | 300 | 0 | 0 | 10 chegaram à presidência; 9 lesões, 7 afastamentos, 10 cadastros; 2 rachas |
  | Partido (1966–2000) | 406 | 0 | 0 | 12 de 12 registrados no fim; 21 fichamentos, 14 prisões, 8 exílios, 8 voltas com a anistia |
  | Deputado (2011–2027) | 172 | 0 | 0 | 12 com lei aprovada; 8 presidiram a casa; 9 foram do governo; 12 na direção estadual ou acima; 2 CPIs com relatório |

  O STF não aparece na simulação: o convite exige uma cotação alta, que não chega em poucos anos. O caminho é coberto pelos testes do motor (indicação, sabatina, Senado, compulsória).
- **Smoke** (`scripts/itch/smoke.mjs`): 36 de 36.
- **Conferência visual** (`scripts/qa41/saves41.ts` + `tour41.mjs`):
  - O que foi conferido:
    - o clube do dono: painel, calendário, finanças, mercado;
    - o presidente: painel e conselho;
    - as cinco abas da torcida e a arquibancada;
    - o partido clandestino em 1970;
    - as sete abas da política de um deputado.
  - Em 1440 e 390 px, nos temas claro e escuro: sem erro de página, sem NaN ou undefined na tela, sem rolagem horizontal.
  - Corrigido na conferência:
    - o texto do regime aparecia duas vezes em Finanças (o veredito neutro de "sem controle" repetia o cabeçalho, com outro ano);
    - o STF aparecia com uma cadeira solta no meio (agora as onze cadeiras ficam num arco só);
    - o gráfico de pesquisas misturava corridas diferentes, como vereador e deputado (agora mostra só a corrida atual, com o nome dela).

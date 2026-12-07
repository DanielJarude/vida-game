# VIDA 44–48 · a vida pessoal (e o trabalho de todo dia): relatório da entrega

Base: 503e50c (VIDA 43, publicada). Worktree: `~/vida-trabalho/v41`, ramo `claude/vida44-vida-pessoal`. Notas: `src/ui/novidades.ts` (versões 44 a 48).

O trabalho foi feito por um agente só, em sequência, sem subagentes. Segue o *VIDA_Manual_Mestre_de_Diretrizes*, seção 9, "Modelos de caminho". O commit 7d1e8d1 incluiu no manual três modelos novos, próprios da vida pessoal:

- **o Laço:** uma relação que muda de fase e guarda memória;
- **a Criação:** alguém que cresce e vira uma pessoa;
- **a Travessia:** uma fase da vida com entrada, meio e saída.

Também incluiu a regra de que os modelos do trabalho (Temporada, Mesa, Escada, Grupo, Campo) só entram como apoio nessas áreas.

## 1. Pedido

1. "Aprovo / Faça / Pode fazer as 5 em sequência … ao final publicar no site, seguindo as diretrizes."
2. As cinco áreas, nesta ordem:

| Versão | Área | Modelo principal | Apoio |
|---|---|---|---|
| 44 | Os filhos | Criação | Grupo (os irmãos), Laço |
| 45 | Os relacionamentos | Laço | Campo (as datas) |
| 46 | A faculdade | Travessia | Grupo (a turma) |
| 47 | A velhice | Travessia | Laço, Campo (a roda) |
| 48 | As profissões comuns | Mesa | Escada, Grupo |

## 2. O que faltava (auditoria)

- **Filhos:** havia a relação, a escola e os eventos soltos. Não havia uma criação com idades, um jeito da criança, nem "quem virou" aos 18.
- **Relacionamentos:** havia o estágio do namoro ou casamento e os números de proximidade e confiança. A outra pessoa não queria nada, as datas não pesavam e nada ficava guardado.
- **Faculdade:** havia a matrícula, o desempenho e a formatura automática. Não havia a turma, nem momentos, nem o que se leva.
- **Velhice:** havia a aposentadoria e a saúde que cai. Não havia a fase vivida: o primeiro dia sem trabalhar, os netos, a roda que diminui, a aceitação.
- **Profissões comuns:** caixa, cozinheiro, motoboy, pedreiro, doméstica, operário, auxiliar, vigia e trabalhador rural só tinham o desempenho do ano e a promoção automática. Os oito ofícios com pasta própria (VIDA 16) ficaram de fora.

## 3. O que foi feito

### VIDA 44 · a criação dos filhos (`motor/v44/criacao/*`, `ui/v44/Criacao44.tsx`)

- **A aba "A criação"** fica na ficha de cada filho ou enteado até os 17 anos. Mostra as quatro idades: bebê, pequena infância, os anos de escola e a adolescência.
- **O jeito da criança** aparece com a idade: agitado ou quieto, carinhoso ou genioso, caprichoso ou desligado, curioso ou de rotina, sensível ou tranquilo. A mesma resposta tem efeito diferente em cada jeito.
- **Os momentos do ano, com escolha:**
  - as noites sem dormir e a birra;
  - a tela, conforme a época: TV, videogame ou tablet;
  - a nota vermelha, a mentira e a mesada;
  - o primeiro celular, a festa e a bebida;
  - o vestibular ou o ENEM.
- **Soltar:** a partir dos 15, parte das decisões é do filho.
- **O rumo em palavras, sem nota.** O ano sem decisão segue o jeito da casa. Aos 18 aparece quem o filho virou: traços que mudam o temperamento, a confiança e a vontade de estudar.

### VIDA 45 · o laço (`motor/v44/laco/*`, `ui/v44/Laco44.tsx`)

- **A aba "O laço"** existe para o par, a mãe, o pai, os irmãos, o melhor amigo e os filhos adultos.
- **As fases vão e voltam.**
  - Com o par: conhecer, namoro, noivado, morar junto, casamento, rotina, crise e reconciliação.
  - Com os outros: na mesma casa, cada um na sua, de longe, o cuidado, brigados e reaproximação.
- **As vontades da outra pessoa** (16 tipos): atender, negar ou deixar para depois. Deixar duas vezes conta como silêncio. "Quero um filho" muda o plano de filhos e "vamos casar" abre o noivado.
- **As datas:** o aniversário, os anos de namoro, as bodas, o Dia das Mães (BR, desde 1932) e o Dia dos Pais (desde 1953). Os gestos são presente, programa, viagem ou ligação. Esquecer a data deixa uma ferida.
- **O álbum** guarda o que vocês viveram e, à parte, o que ficou aberto. Os pedidos aparecem em "Pedem atenção", no início de Pessoas.
- **Os custos da criação e do laço** passaram a ser calculados em salários mínimos do país e da época (`sm44`).

### VIDA 46 · a faculdade (`motor/v44/travessia/{travessia44,faculdade44}.ts`, `ui/v44/Travessia44.tsx`)

- **A Travessia genérica** (`travessia44.ts`) é reaproveitada pela velhice. Ela traz:
  - os momentos por ano e os rituais de entrada e saída;
  - os eixos lidos em palavras;
  - o ano que fecha pelo padrão;
  - o livro;
  - a saída e "o que se leva".
- **A faculdade em Estudos:**
  - a entrada é o trote, com o trote solidário a partir de 1999;
  - momentos com época: a greve (pública, 1980–2016), o movimento estudantil (com a ditadura entre 1964 e 1984), o intercâmbio (a partir de 1988), a IC, o estágio e o TCC;
  - a turma tem nome;
  - a saída é a formatura (baile, colação ou nem ir) ou o abandono.
- **O eixo do estudo pesa no desempenho do curso** (`escola.ts`). Um TCC comprado, se descoberto, custa mais um semestre.

### VIDA 47 · a velhice (`motor/v44/travessia/velhice44.ts`)

- **Onde aparece:** em Eu, no Resumo. Começa no primeiro dia de aposentadoria (a partir dos 55) ou aos 65.
- **Um momento por ano, com efeito real:**
  - o corpo (saúde e forma);
  - o neto;
  - os anos a dois;
  - o testamento (`fatos.testamento44`);
  - as memórias;
  - a casa perto dos filhos;
  - o celular (a partir de 2010);
  - a viagem, começar algo novo e a aposentadoria que não fecha a conta.
- **A roda** tem quatro pessoas: o dominó, a vizinha, o amigo antigo e o grupo de convivência. Ela diminui com os anos: há um enterro com a escolha de ir ou não.
- **A aceitação:** fazer as pazes, juntar a família ou ficar em silêncio. Aparece em "Pedem atenção", no início de Eu.

### VIDA 48 · as profissões comuns por dentro (`motor/v44/oficio/*`, `ui/v44/Oficio48.tsx`)

- **Onde aparece:** em Caminhos → Trabalho, abaixo do crachá.
- **As famílias:** a trilha da ocupação define a família (balcão, cozinha, estrada, obra, casa dos outros, fábrica, escritório, salão, portaria, campo, rua).
- **A Mesa:** dois casos por ano. Primeiro vêm os do ofício: o cliente que grita, o caixa que não fecha, o sábado lotado, a vigilância sanitária, o prazo, a carga suspeita, o andaime, a patroa, a planilha, a ronda da madrugada, a colheita, o fiscal. Depois, os de todo emprego: a hora extra, a promessa do chefe, o erro, a greve, o colega demitido, o chefe novo, o novato. O que fica sem resposta até o fim do ano segue o padrão.
- **As respostas mexem no que o motor de sempre lê:**
  - o desempenho, que é uma média móvel;
  - o clima com a chefia e os feitos;
  - o pedido de promoção;
  - o estresse, a saúde, o dinheiro (em salários mínimos) e a reputação;
  - algumas respostas têm risco.
- **A Escada:** os degraus reais da trilha (`degrausAcima`) e o que falta para o próximo (tempo no posto, desempenho, chefia). O rival tem nome e, num ano fraco, pode ficar com a vaga.
- **O Grupo:** a chefia, o parceiro, o rival e o novato. Para quem trabalha por conta: o cliente fiel, o concorrente, o fornecedor e o ajudante.
- **O livro do ofício** guarda a avaliação de cada ano e as promoções.

## 4. Simulações (`scripts/sim/vida44..48.ts`, N=3, salvo indicação)

Todas terminaram com **0 quedas e 0 números inválidos**.

- **Criação (44)**, até os 22 anos do filho, em 1972, 1998 e 2012, comparando conversa × firmeza × aleatório × controle:

| Indicador | Conversa | Firmeza | Controle |
|---|---|---|---|
| Rumo da confiança | +59 a +67 | −46 a −66 | ≈0 |
| Rumo do limite | — | +53 a +57 | −5 a −11 |
| Confiança aos 22 | 72–73 | 54–57 | — |
| Traços aos 22 | "conta as coisas para você", "acredita que dá conta" | "guarda a vida para si", "duvida de si" | "se vira sozinho" |

- **Laço (45)**, 1975, 1998 e 2012, comparando atende × nega × aleatório × controle:

| Indicador | Atende | Nega | Controle |
|---|---|---|---|
| Álbum (por laço) | 11–19 | 2–3 | 2–3 |
| Feridas (por laço) | 0–0,1 | 0,7–1,4 | 3,1–3,7 (o silêncio pesa) |
| Silêncio | 0 | 0 | 36–48 |

  A confiança do par no fim é ruidosa: 72 e 84 com "atende" em 1975 e 2012, contra 38 e 40 no controle. Em 1998, um par em crise derrubou a média de "atende" para 24.

- **Faculdade (46):**
  - o modo "estudo" leva o eixo estudo a +27–29 (controle ≈0) e dá +3 a +4 de desempenho na formatura em 1995 e 2012;
  - em 1972 o controle ficou à frente, com ruído de N=3 e desempenho alto em todos os modos;
  - o modo "turma" deixa 1,7–3 amizades que ficam, contra 0–1,3 no controle.
- **Velhice (47):**

| Indicador | Cuidar do corpo | Controle |
|---|---|---|
| Vivos ao fim, em 1975 | 2/3 | 0/3 |
| Idade ao fim, em 1998 | 79 | 76 |
| Idade ao fim, em 2015 | 82 | 75 |

  - O testamento só aparece quando alguém decide fazê-lo.
  - A aceitação acontece em quem passa dos 85 ou fica com a saúde frágil.
  - A roda perde de 0,7 a 2 pessoas.
- **Profissões comuns (48)**, com N=2, 8 ocupações e 12 anos, em 1985 e 2012:
  - 1,9 caso por ano; todas as famílias testadas receberam os seus casos.
  - **Desempenho:** "pelo serviço" chega a 80,3 em 1985, contra 74,6 no controle.
  - **Clima com a chefia:** "pela paz" chega a 61,4 e 60,3, contra 53,9 e 55,1 no controle. "Aleatório" é o pior (46,8 e 49,8).
  - **Promoções:** quase iguais entre os modos (9 a 11 em 16), porque a promoção também depende do tempo no posto e da vaga.
  - **O rival passou na frente:** raro (0–1 por modo), porque o desempenho médio fica alto.
  - O efeito das escolhas é real, mas moderado: o motor de carreira já fazia média móvel, e preservei isso para não desequilibrar as carreiras.

## 5. Testes e QA

- **Testes novos** (todos passam):
  - `vida44Criacao` (6);
  - `vida45Laco` (6);
  - `vida46Faculdade` (6);
  - `vida47Velhice` (4);
  - `vida48Oficio` (6).
- **Suíte completa** (`vitest --maxWorkers=3`, 30 min):
  - 3.705 testes passaram e 13 estouraram o tempo, todos por timeout;
  - repetidos sozinhos com mais tempo, os 13 passam, incluindo os 3 que têm timeout fixo no código (o "bom gênio", a "linguagem de escolha" e o "treinar dobrado");
  - a máquina estava lenta: os mesmos arquivos na base publicada 503e50c estouraram os mesmos testes e levaram 260 s, contra 190 s neste ramo. Os timeouts não são uma regressão.
- **QA visual** (`scripts/qa44/saves44.ts` + `tour44.mjs`):
  - **saves:** criação (2016, 1981, quem virou), laço (2015, 1985), faculdade (2014, 1978, formatura), velhice (2016, 1985, aceitação) e ofício (balcão 2015, obra 1985, estrada 2019);
  - **cobertura:** tema claro e escuro, 1440 px e 390 px;
  - **resultado:** sem rolagem horizontal, sem NaN ou undefined na tela, sem erro de página.
- **Ajustes durante a conferência:**
  - preços com espaço inseparável;
  - botões de escolha alinhados à esquerda;
  - gesto da data para quem mora junto;
  - "uma amizade que ficou";
  - palavras da roda diferentes das da turma;
  - o save da aceitação, que tinha emigrado para Medellín no `adulto()`, foi trocado de semente para ficar no Brasil.
- **Build:**
  - os maiores chunks são `motor-textos` (795.400 B) e `motor` (790.809 B), abaixo do limite de 800 kB, que não foi alterado;
  - o código novo fica no chunk `motor-extras44` e nos chunks de tela, carregados sob demanda;
  - smoke: 36/36.

## 6. Commits

- 7d1e8d1 · manual com os três modelos da vida pessoal.
- cb9c1f3 · VIDA 44, a criação.
- 4300f0c · VIDA 45, o laço.
- c4bb539 · VIDA 46, a faculdade.
- d628dad · VIDA 47, a velhice. Inclui o motor, as ops e a tela da VIDA 48.
- 18dcdd0 · VIDA 48, as profissões comuns (testes, simulação, saves, tour e notas).
- Este relatório.

## 7. Publicação

- **Push em 2026-12-07:** o ramo `claude/vida44-vida-pessoal` avançou `main` e `claude/fix-pos-rework3-playtest` de 503e50c para 89a6237, sem conflito (fast-forward).
- **Produção** (vida-game.pages.dev): `index-h2V8Lz26.js`. Os 237 arquivos de `dist/assets` têm o mesmo sha256 do build local.

## 8. Pendências e ideias

- **Profissões:** o efeito das escolhas é moderado. Se a pessoa quiser que pesem mais, o caminho é dar mais peso aos `feitos` e ao `clima` na promoção, e não mexer na média móvel.
- **Criação:** os netos ainda não têm a aba "A criação" (só os filhos e os enteados).
- **Laço:** os ex (fim de namoro ou divórcio) não têm laço próprio. Uma "reaproximação" com o ex seria um próximo passo.
- **Travessia:** o mesmo mecanismo serve para outras fases, como o serviço militar, a gravidez e a migração.

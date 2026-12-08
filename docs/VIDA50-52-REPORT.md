# VIDA 50–52 · a temporada que decide, a torcida viva, vidas diferentes (e menus, e o cartão da vida): relatório da entrega

- **Base:** b205fdf (VIDA 49, publicada).
- **Onde:** worktree `~/vida-trabalho/v41`, ramo `claude/vida50-plano`.
- **Notas:** `src/ui/novidades.ts`, versão 52. É uma publicação só, como o usuário pediu.

Um agente só fez o trabalho, sem subagentes, seguindo o manual: auditoria, plano, motor, telas, testes, simulação, QA visual, notas, relatório.

## 1. Pedido

O usuário disse que, depois dos reworks, as ações perderam peso e se repetem:

- **Futebol:** os 5 jogos do ano não mudam nada, porque a temporada já está simulada.
- **Torcida organizada:** é sempre a mesma coisa.
- **Acontecimentos da vida:** são sempre os mesmos (o passeio da escola, o primeiro celular).

Decisões dele:

1. "Todos estão com o mesmo problema": todas as modalidades e o técnico.
2. Rodízio entre vidas: sim.
3. "Faça só uma publicação".
4. Atualizar os menus: o "o que fazer agora" e o de carreiras.
5. No meio da entrega, ele pediu mais uma coisa: "uma tela na morte em que a pessoa pudesse compartilhar tipo um card da vida dela com as informações, dinheiro e etc".

## 2. Auditoria (o que estava errado)

### Temporada do atleta

Os cinco jogos da VIDA 42 eram cenas à parte. A liga era fechada pelo motor de sempre (`esporte.fecharTemporada`), e os jogos só mexiam na nota do ano, por um gancho. A copa era sorteada inteira no fim. O clássico nem sempre existia, então havia anos com só 3 ou 4 jogos de liga.

### Torcida

- Os jogos da torcida eram sorteados e não batiam com a tabela da liga.
- A caravana tinha sempre as mesmas etapas.
- As situações do ano eram poucas e não deixavam marcas.

### Variedade

Na simulação `scripts/sim/variedade50.ts`, 10 acontecimentos apareciam em 80% ou mais das vidas, e 13 em 50% ou mais. Eram 170 ids distintos.

Havia ainda dois problemas:

- O primeiro celular (`ado_celular`) não checava a época.
- Dois acontecimentos do mesmo momento podiam cair na mesma vida, por exemplo dois "primeiro celular" (`inf15_celular` e `ado_celular`) ou duas excursões.

### Menus

O mapa de intenções (`ui/navegacao.ts`) parou na VIDA 26.1. Faltavam a torcida, o clube, o dono, o técnico, a política, a vida pessoal (VIDA 44–48) e o resto.

O explorador de carreiras tinha esportes, e-sports, pistas e as famílias de profissões. Não tinha técnico, dono, sócio, torcida, inteligência nem submundo.

## 3. O que foi feito

### VIDA 50: a temporada que decide (fee7ab1)

Arquivos: `v42/esporte/temporada42.ts`, `sistemas/competicoes.ts`, `esporte.ts`, `provas.ts`, `v43/tecnico/tecnico43.ts`.

**Liga.** Sempre são cinco jogos de liga. Quando não há ex-clube, o quarto é o jogo da "virada", e a final pesa mais (`pesoDaLiga50`). O resultado de cada jogo entra na tabela e na nota.

**Copa.** É jogada fase a fase contra o adversário de verdade. A fase que fecha a copa é a do último jogo de copa jogado, e os pênaltis são contados.

**Mudança de clube.** Quem é transferido no meio do ano joga o resto da temporada pelo clube novo.

**Tênis, natação, atletismo, lutas e e-sports.** Os torneios e as lutas jogados entram na temporada.

**Técnico.** "Os cinco jogos que decidem", com o mesmo peso na liga e na copa.

### VIDA 51: a torcida viva (eb6e050)

Arquivos: `v41/torcida/torcida41.ts`, `torcida51.ts`, `caravana51.ts`.

**Os jogos.** Os jogos da torcida vêm do calendário real da liga (`calendario`/`placarDaPartida`, a mesma fórmula da tabela, das apostas e da Loteca):

- os clássicos, em casa e fora;
- o clássico do estadual, quando o rival está em outra divisão;
- jogos espalhados pelo ano;
- a última rodada.

O placar é o da tabela.

**O momento do clube.** Mostra a posição, os últimos jogos, os pontos e a rodada.

**A caravana.** São 20 imprevistos em quatro etapas. Cada etapa tem 60% de chance de trazer um, preferindo os que não apareceram nos últimos 3 anos. Cada imprevisto tem opções com risco, custo e efeito.

**As situações.** São 46, conforme o momento, o cargo, o rival e a época. Algumas têm sequência:

- câmbio → operação;
- político → escândalo;
- tráfico → operação na sede;
- vídeo → processo;
- o menino → o menino cresceu;
- o acordo → a diretoria cobra;
- a emboscada → a vingança.

Ignorar uma situação também tem consequência na virada do ano.

**Tela.** A primeira aba da torcida passou a ser "O ano da torcida".

### VIDA 52: variedade e rodízio (13fe198)

**Acontecimentos novos.** São 117 (`conteudo/acontecimentos52.ts`), ligados ao contexto: interior ou cidade grande, a casa, a fé, a época, o país.

| Fase | Quantos |
|---|---|
| 0–5 anos | 35 |
| 6–11 anos | 54 |
| 12–17 anos | 20 |
| 18 anos ou mais | 8 |

**Versões das cenas repetidas.** Ganharam versões os primeiros passos, aprender a ler, o professor que marcou, o primeiro celular (pela época), a excursão (o destino pela região e a volta) e a excursão da infância.

- `variante52` escolhe a versão que as últimas vidas não viram.
- `variante52d` faz o mesmo sem consumir o sorteio da vida.

As listas de versões ficam em `conteudo/acontecimentosVariantes52.ts`.

**Rodízio entre vidas.** As últimas vidas do aparelho (2 recomeçadas e 3 do histórico) alimentam `memoriaContagem52`. O que foi visto em mais vidas recentes pesa menos:

| Vidas recentes em que apareceu | Peso (infância / depois) |
|---|---|
| 1 | 0,3 / 0,45 |
| 2 | 0,2 / 0,3 |
| 3 ou mais | 0,1 / 0,18 |

Os acontecimentos "garantidos" podem ser pulados: 50% de chance, ou 65% depois de vistos em 3 vidas.

**Mesmo momento, uma vez só.** `GRUPO_DO_MARCO52` agrupa os acontecimentos de um mesmo momento (o celular, o primeiro dia de aula, a excursão, as festas da infância), e só um de cada grupo acontece na vida.

**Correção.** O primeiro celular agora respeita a época.

### Menus (e150282)

**"O que fazer agora".** Ganhou 19 entradas, cada uma com o lugar real e as palavras de busca:

- esporte: os jogos que decidem, o técnico, dono de clube ou de organização, sócio do clube, a torcida;
- trabalho: a arte, o ofício, a empresa;
- vida pública: a farda, a inteligência, a campanha e o mandato;
- pessoas: o casamento, a criação dos filhos, ajudar a cidade;
- o resto: a faculdade, a velhice, os vícios, as tatuagens, o clube de tiro.

As descrições das áreas foram atualizadas.

**Explorador de carreiras.** Ganhou o grupo "Clubes, comando e outros rumos" (`v26/carreira/outrosRumos52.ts`), com 7 caminhos:

- técnico e comissão;
- dono de clube;
- dono de organização de e-sports;
- do sócio à presidência;
- a torcida organizada;
- o serviço de inteligência;
- o submundo.

Cada caminho mostra o estado desta vida e onde dar o próximo passo. Os cargos repetem os dos sistemas, e um teste confere que continuam iguais.

**Teste de navegação.** O teste "cada intenção leva a um lugar" já falhava antes desta entrega. A aba "Saúde" ganha um contador quando há sinais de saúde, e o teste procurava o nome exato. Agora ele aceita o contador.

### Auditoria dos menus antes da publicação (e273d8a)

O usuário pediu, antes da publicação: "Faça uma auditoria de coisas que podem entrar tanto em carreira como em o que fazer agora". Comparei todas as ações registradas no motor (`acoes.ts` e `registrarExtra38`) com as telas onde cada uma aparece e com os dois menus.

**"O que fazer agora": mais 18 entradas.** Todas são coisas que já existiam em alguma tela e não tinham entrada no menu:

- **Dinheiro e compras:** a carteira de motorista (Compras · Veículos); colecionar (Patrimônio); investir, empréstimo e financiamento (o banco); o plano de saúde.
- **Casa e campo:** um bicho de estimação (Compras · Serviços e bichos); mobiliar a casa; cavalo, rodeio, vaquejada e haras (Vida · Campo).
- **Pessoas:** adotar uma criança; cartas e presentes.
- **Trabalho e estudos:** pedir aumento ou demissão; um bico; trancar a faculdade.
- **Fé e Justiça:** a fé e a vida religiosa (Caminhos · Outros); um processo na Justiça (Vida · Dinheiro).
- **Rotina e lazer:** passear; o trajeto de todo dia; os gostos (Eu · Gostos e cultura); os objetivos (Eu · Objetivos).

Para as duas últimas, o destino passou a aceitar as partes "gostos" e "objetivos" de Eu.

**Menu de carreiras: mais 4 caminhos**, e o grupo "Clubes, comando e outros rumos" ficou com 11:

- **Empresário:** lê as empresas ativas.
- **Dono de terra:** lê a propriedade ou o arrendamento rural.
- **Criador de conteúdo:** lê as contas e os seguidores (degraus de 10 mil, 100 mil e 1 milhão).
- **Vida religiosa:** a carreira religiosa da VIDA 16 já existia em Caminhos · Outros, mas não aparecia em nenhum dos dois menus.

**O que ficou de fora:**

- **Aposentar:** acontece sozinho, e não há botão para apontar.
- **A aba Fama:** só existe para quem é famoso.

**Corrigido junto:**

- Numa relação fria, o carinho a um parceiro "carinhoso" voltava "em dobro". Agora o retorno exige que a relação não esteja fria (`convivio126.falaDoJeito`).
- A ficha da torcida dizia "1 jogos". Agora diz "1 jogo".

### O cartão da vida (d591dcd)

Fica na tela do fim, logo abaixo do cabeçalho: "Compartilhar esta vida" (`ui/v52/cartao52.ts`, `CartaoDaVida52.tsx`, carregado sob demanda, 11,5 kB).

**Como a imagem é feita.** A imagem é gerada no próprio aparelho (canvas, 1080 × 1350, PNG). O retrato é o mesmo desenho da tela, copiado com as cores calculadas. Se o rosto não carrega em 2 s, o cartão sai sem ele.

**O que o cartão mostra:**

- o nome e os anos;
- onde nasceu, a idade, a causa e onde morreu;
- a profissão em que trabalhou mais anos;
- os números: anos vividos, patrimônio final, filhos, mudanças de cidade;
- o dinheiro deixado (ou a dívida) e a família;
- até 4 marcas da vida;
- "Lembrado/Lembrada como…", com a concordância de gênero.

**Como sai do aparelho.** Pelo compartilhar do sistema (Web Share com arquivo). Onde não há, pelo botão de baixar. Nada sai do aparelho por outro caminho, e não há serviço externo.

## 4. Números

### Variedade

Medida com `scripts/sim/variedade50.ts`; `MEM=1` simula a memória do aparelho.

| | Antes | Depois, sem memória | Depois, com memória |
|---|---|---|---|
| ids em 80% ou mais das vidas | 10 | 7 | 6 |
| a mesma cena (id e versão) em 80% ou mais | — | 5 | 5 |
| ids distintos | 170 | 211 | — |

O que ainda aparece em quase toda vida é estrutural: a primeira paixão, a recessão e a recuperação da economia, a entrevista de emprego, a situação da carreira.

### Pacotes

Nenhum pacote passa de 800 kB, e o limite não foi mexido.

| Pacote | Tamanho |
|---|---|
| motor-textos | 797,5 kB |
| motor | 791,6 kB |
| motor-dados | 791,0 kB |
| motor-carreira | 771,7 kB |

As listas de versões da VIDA 52 levaram o motor-textos a 800,22 kB. Por isso foram movidas para o pacote dos acontecimentos.

O `scripts/itch/smoke.mjs` no build de produção passou 36/36.

## 5. Testes

**Testes novos:**

| Arquivo | Testes |
|---|---|
| vida50Temporada | 5 |
| vida51Torcida | 7 |
| vida52Variedade | 7 |
| vida52Menus | 3 |
| vida52Cartao | 5 |

O teste do cartão desenha num canvas falso e clica em criar e baixar na tela do fim.

**Testes ajustados à intenção (comentados no código):**

- **vida42Esporte:** agora são sempre 5 jogos de liga.
- **vida41Torcida:** a caravana usa as opções do imprevisto.
- **rework105 e rework11Eventos:** o limite de vistos subiu para 260.
- **vida26 e vida261:** os rumos têm degraus como as profissões.
- **navegacao:** a aba com contador.
- **motor.test e rework115Esportes:** prazos maiores, porque o catálogo cresceu e a máquina está lenta.

**Suíte completa** (344 arquivos, cerca de 29 min, `--maxWorkers=3`): 19 falhas na primeira passada. Separadas assim:

- **Tempo esgotado sob carga (8):** `att3`, `fechamentoMundo`, `fixPosPlaytestHumano`, `politica`, `profissao` (2), `vida40Armas`, `vida40Crime`.
  - Rodados sozinhos, `att3`, `politica` e `fixPosPlaytestHumano` passam; o de `fixPosPlaytestHumano` ganhou 60 s de prazo.
  - Os outros 5 levam 55–77 s e têm prazo de 20–90 s. A medida na base (b205fdf) dá os mesmos tempos (crime 54,7 s contra 54,8 s; armas 77,5 s contra 75,8 s), então não há perda de desempenho. Estouram nesta máquina também na base.
- **Falhas reais (9), todas causadas por esta entrega.** Os 6 arquivos passam na base: 117 de 117. Os acontecimentos novos mudam o sorteio das vidas de teste, então:
  - **`rework` (3):** a semente 77 agora morre aos 18 de infarto. O teste passou a pegar a primeira semente que chega viva à idade pedida.
  - **`social` e `vida15Aborto` (2):** a vida sorteada chega grávida. O cenário passou a começar sem gestação.
  - **`rework75`:** o carinho "em dobro" numa relação fria era um defeito antigo que só apareceu agora. Foi corrigido no motor, não no teste.
  - **`vida41Clube`:** os jogos estão na aba "Jogos e caravanas".
  - **`vida42Telas`:** são 5 jogos de liga mais a fase da copa.
  - **`vida261`:** a busca por "dinheiro" punha o bico na frente. O texto do bico foi reescrito.
- **`navegacao`:** passou a clicar em 37 entradas a mais e ganhou 120 s de prazo.

Depois das correções, os 11 arquivos afetados passam: 193 de 193.

## 6. QA visual

Roteiro: `scripts/qa52/cartao52.mjs`, com os saves de `scripts/qa52/saves52.ts`: uma vida rica aos 83 anos e uma morte aos 47 num acidente. O roteiro cria o cartão, baixa o PNG e fotografa a seção.

O roteiro `scripts/qa52/telas52.mjs` percorreu 6 cenas, cada uma nos temas claro e escuro e nas larguras 1440 e 390 (24 capturas):

- o ano da torcida;
- a temporada do atleta;
- o menu central;
- a área de esporte do menu;
- os rumos do explorador;
- o cartão na tela do fim.

Em todas, o texto esperado apareceu, nada vazou da tela (largura do documento igual à da janela), não houve erro de página nem clique que faltasse. As capturas de página inteira da torcida e do atleta foram conferidas de olho.

## 7. Publicação

Publicada em 2026-12-08, de uma vez só, como foi pedido:

- **Ramos:** `claude/fix-pos-rework3-playtest` (produção) avançou de bbd57f3 para 4c3770e; `main` avançou de b205fdf para 4c3770e. Os dois avançaram direto, sem mesclar nada. O ramo `claude/vida50-plano` também foi enviado.
- **Site:** https://vida-game.pages.dev/ serve `assets/index-BLSPHZz-.js`, igual ao build local.
- **Arquivos:** os 239 de `dist/assets` têm sha256 idêntico ao do site.
- **Navegação no site publicado:** `scripts/qa52/telas52.mjs` com `URL=` do site. As 24 capturas (6 cenas × 2 temas × 2 larguras) encontraram o texto esperado, sem erro de página.
- Este registro da publicação é um commit de documentação só em `main`.

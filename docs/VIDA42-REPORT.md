# VIDA 42 · relatório da entrega

Base: 30b697c (VIDA 41, publicada). Worktree: `~/vida-trabalho/v41`, ramo `claude/vida42-esportes-artes`. Notas: `src/ui/novidades.ts` (versão 42).
O trabalho foi feito por um agente só, em sequência, sem subagentes. Segue o *VIDA_Manual_Mestre_de_Diretrizes*, seção 9, "Modelos de caminho": o modelo principal é a **Temporada**; os de apoio são o **Projeto em etapas** (a obra), a **Mesa** (os assuntos da carreira), a **Escada** (os degraus e o rival) e o **Grupo** (o vestiário, a banda).

## 1. Pedido

1. **Os empregos mais jogados, nesta ordem:** esporte, arte, política, donos. Esta entrega cobre os dois primeiros.
2. **Esporte e arte, os dois a fundo** (opção B).
3. **Cinco jogos marcantes por temporada**; o resto é simulado.
4. **Todas as modalidades** (futebol, futsal, basquete, vôlei, tênis, natação, atletismo, lutas, e-sports) e **todas as artes** (música, atuação, dança, escrita).
5. **Acrescentado no meio do trabalho:** "a relação do jogador com a torcida".

## 2. O que faltava

Na auditoria, os painéis do atleta e do artista eram só de leitura: o ano passava, e as ações eram genéricas. A fila de situações do ano tem um teto de quatro (uma por família), e os assuntos da carreira se perdiam nela. Os donos de clube e de org estavam em situação melhor (mesa, mercado, calendário), por isso ficaram para depois.

## 3. O que foi feito

### A temporada vivida do atleta (`motor/v42/esporte/*`, `ui/v42/Esporte42.tsx`)

- **Os cinco marcantes**, no calendário de cada família:
  - **Coletivo** (futebol, futsal, basquete, vôlei):
    - a estreia;
    - o clássico, contra os rivais reais da cidade, ou o jogo contra o líder;
    - a copa ou os playoffs;
    - a volta ao ex-clube, ou o jogo da pressão;
    - a final, ou o jogo do acesso.
  - Em casa ou fora.
  - **Circuito** (tênis, natação, atletismo), com as provas da época:
    - Grand Slams;
    - Masters desde 1990;
    - Diamond League desde 2010;
    - Troféu Brasil, Sul-Americano, Pan e Mundial;
    - Olimpíada (o tênis desde 1988).
  - **Luta:**
    - cinco lutas, contra adversários com cartel;
    - o card principal;
    - a luta pelo cinturão, para quem está entre os três primeiros do ranking;
    - o rival na última.
  - **E-sports:** a estreia do split, o clássico do cenário, a semifinal, a final e o Mundial (ou a promoção).
- **Escolhas por família:**
  - **Coletivo:** arriscar, jogar para o time, provocar (com risco de expulsão), poupar o corpo, e jogar no sacrifício se estiver machucado.
  - **Circuito:** atacar, jogar consistente, só passar de fase.
  - **Luta:** pressionar, contra-atacar, levar para o chão (se o estilo deixa), lutar por pontos.
  - **E-sports:** draft agressivo, jogar seguro, assumir as calls, confiar no plano.
- **Só pesa o que foge do esperado.**
  - Cada jogo tem uma nota esperada: o ofício contra o degrau, a forma, a moral, a confiança do técnico e o grupo.
  - A temporada soma só a diferença entre a nota e o esperado, pesada pelo tamanho do jogo, até ±1 ponto. Assim, um craque não ganha ponto só por ser craque.
  - O que não se jogou é simulado no fim do ano e fica anotado "sem você decidir".
  - A soma entra pela nota da temporada do motor (`GANCHOS_ESPORTE42`) e, no e-sports, pela força da line (`GANCHOS_ESPORTS42`).
- **O pico e o corte:**
  - **Circuito:** o pico da preparação é escolhido antes da primeira prova. Rende mais no evento escolhido e menos nos outros.
  - **Luta:** o corte de peso: forte, moderado ou subir de categoria.
- **O vestiário (Grupo):**
  - **Pessoas com nome, papel, traço e relação:**
    - coletivo: técnico, capitão, veterano, craque, jovem da base, concorrente;
    - circuito: técnico, preparador, fisioterapeuta, psicólogo;
    - luta: córner, parceiro, empresário, nutricionista;
    - e-sports: coach, IGL, estrela, dupla, analista.
  - **Ações, uma de cada por ano:** chegar junto de alguém, cobrar o grupo, conversa franca com o técnico, defender o jovem da base, treino extra, descanso.
  - **O grupo muda com os anos:**
    - o técnico cai depois de um ano ruim;
    - o veterano se aposenta;
    - o jovem que você defendeu vira titular.
- **A carreira (Escada):**
  - os degraus de cada família e o que falta para o próximo;
  - o rival de geração, com o confronto direto contado;
  - **as regras da época:**
    - a Lei do Passe e a Lei Pelé (1998, com a mudança de 2001);
    - Bosman (1995);
    - o amadorismo olímpico;
    - a Bolsa Atleta;
    - as regras unificadas do MMA;
    - a profissionalização do e-sports.

### A relação com a torcida (`motor/v42/esporte/torcida42.ts`)

- **Cinco estados:** ídolo, querido, respeitado, cobrado e vaiado. Aparecem num medidor desenhado, com o texto do que cada um significa.
- **O ídolo:**
  - ganha um apelido da arquibancada, com variantes no feminino;
  - ganha uma música com o seu nome;
  - fica como marco na biografia e soma ao nome.
- **Memória por clube:**
  - Cada torcida por onde você passou guarda a relação, os gritos e as vaias.
  - Contra um ex-clube, a torcida aplaude (se você era querido) ou vaia (se saiu mal), e isso pesa na nota do jogo.
  - **Beijou o escudo e saiu em menos de dois anos:** a relação com a torcida antiga cai 30 pontos, e você vira traidor.
- **Provocar nos clássicos** cria ódio na torcida rival. O ódio pesa contra você no clássico seguinte.
- **Ações com a torcida:** comemorar com ela, beijar o escudo, responder às vaias, visitar a organizada, pedir desculpas, ficar para os autógrafos.
- **No individual e no e-sports:** a relação é com o público do país ou com a comunidade, sem as ações de escudo e organizada.
- **Na mesa:** "a torcida pede a renovação" (para quem é querido ou ídolo) e "protesto no CT" (para quem é vaiado).
- **A despedida:** quando a carreira acaba, cada torcida lembra:
  - o ídolo ganha o jogo de despedida, com o apelido;
  - o traidor continua vaiado;
  - os outros saem com respeito.

### A arte a fundo (`motor/v42/arte/*`, `ui/v42/Arte42.tsx`)

- **Cinco datas marcantes por ano, por linguagem:**
  - **Música:**
    - o show de lançamento;
    - o festival da época: o festival da canção da TV (1965–72), o Rock in Rio (nos anos em que houve) ou um grande festival em São Paulo;
    - a noite na maior casa que o público permite (do bar ao estádio);
    - a estrada;
    - o fim de ano.
  - **Atuação:**
    - **sem produção em andamento,** os testes: série de TV ou de streaming, comercial, leitura de longa, festival de curtas, novela. Um teste bom vira proposta de verdade no audiovisual (aceitar, negociar ou recusar). O teste de comercial paga.
    - **com produção em andamento,** os momentos dela: a leitura, a cena difícil, a estreia, a coletiva, o último capítulo.
  - **Dança:** a estreia, o Festival de Joinville (desde 1983), a turnê, o municipal e a gala.
  - **Escrita:** a noite de autógrafos, a Bienal (desde 1970), a Flip (desde 2003), a escola que adotou o livro e a entrevista (rádio, TV ou podcast, conforme a época).
- **Escolhas por linguagem:**
  - música: tocar os sucessos, mostrar as novas, improvisar, chamar um convidado;
  - atuação: estudar o papel, ir como você é, pedir indicação, ousar;
  - dança: precisão técnica, arriscar na interpretação, poupar o corpo;
  - escrita: ler um trecho, dizer o que pensa, ouvir os leitores, focar em vender.
- **O que cada data move:** a lotação, a bilheteria, o público, os fãs e o nome. A noite memorável vira marco.
- **O projeto em etapas:**
  - O álbum, a peça, o espetáculo, o livro ou o papel, com até duas etapas por ano.
  - Cada etapa tem opções que só existem na época certa, por exemplo:
    - gravar em casa, a partir de 2000;
    - o rádio, até 2015;
    - a TV, entre 1960 e 2010;
    - a internet, a partir de 2005;
    - a playlist, a partir de 2014;
    - o viral, a partir de 2017;
    - o agente literário, a partir de 1995;
    - a autopublicação, a partir de 2010.
  - Cada opção tem custo e um efeito na crítica e no público.
  - **No fim:**
    - a obra sai pelo sistema de obras do jogo (`lancarObra`), com o que as etapas somaram;
    - o contrato e o suporte da época mudam a renda: o CD foi o auge; o download, a pirataria; o streaming, centavos por audição;
    - o papel entra na crítica e no público da produção do audiovisual (`GANCHOS_AV42`).
  - O projeto pode ser engavetado; o grupo lembra.
- **O grupo:**
  - **Música:**
    - a banda, com guitarra, baixo, bateria, produtor e empresário;
    - na orquestra, o maestro, a spalla e o naipe.
  - **Atuação:** o agente, o diretor, a colega de elenco, a preparadora e o ator da mesma geração.
  - **Dança:** a diretora, o coreógrafo, o parceiro, a ensaiadora e a rival dos papéis.
  - **Escrita:** a editora, o agente, o primeiro leitor e o livreiro.
  - **Ações:**
    - ouvir o grupo ou decidir sozinho;
    - dividir os créditos e os direitos (o grupo se une; a sua parte diminui);
    - ensaiar mais;
    - um encontro com os fãs;
    - descansar.
  - **Quem fica mal com você sai e é substituído.** Na banda, sai alegando "diferença criativa".
- **Fãs e fã-clube:** o fã-clube nasce quando os fãs passam de 75; na escrita, é um clube de leitura.
- **Contratos (pela mesa):** selo ou gravadora, editora pequena ou grande, companhia ou emissora. Cada um tem adiantamento, parte nos direitos, prazo e o quanto a casa manda no trabalho.
- **A carreira (Escada):**
  - **os degraus de cada linguagem:**
    - música: do bar à carreira internacional;
    - atuação: da figuração à estrela;
    - dança: da escola ao coreógrafo;
    - escrita: do inédito ao cânone.
  - **o rival de geração**, com o que ele fez no ano.
  - **as regras da época:**
    - a censura prévia (AI-5) e a Censura Federal, de 1968 a 1988;
    - o suporte do disco;
    - o direito autoral e o ECAD (Lei 5.988/1973, Lei 9.610/1998);
    - a novela;
    - a Lei Sarney (1986) e a Lei Rouanet (1991);
    - as feiras e a Flip.

### A mesa da carreira (`motor/v42/mesa42.ts`)

- **Fora da fila geral do ano:** dois a quatro assuntos por temporada, para quem joga ou cria. São 20 modelos no esporte e 20 na arte.
- **Exemplos de assuntos:**
  - **Esporte:**
    - a renovação pedida pela torcida, o protesto no CT, a homenagem (o mural);
    - a pergunta da coletiva, o patrocínio pessoal, a convocação;
    - a infiltração, o vídeo da festa, a provocação do rival;
    - o garoto da base, a oferta para manipular resultado, o salário atrasado;
    - a luta de última hora, o técnico de fora, o contrato de streaming, o burnout no bootcamp;
    - os ataques nas redes, o projeto social.
  - **Arte:**
    - o contrato, a censura, a Lei Rouanet, o jabá;
    - a música na novela, o dueto, o músico que quer sair da banda;
    - a crítica feroz, a campanha publicitária, o reality show, as aulas;
    - a tradução, o vilão da novela, a cena íntima (com coordenação de intimidade);
    - a lesão do bailarino, a audição numa companhia estrangeira;
    - o fã que passou do limite, a campanha do prêmio.
- **As histórias de vários anos (arcos):**
  - a proposta de fora: a sondagem num ano, a proposta no outro;
  - o documentário: as câmeras num ano, a estreia no outro;
  - os direitos do livro para o cinema: a venda agora, o filme dois anos depois;
  - a turnê internacional.
- **O que fica para a próxima temporada:** a preparação muda a nota dos jogos; a metáfora contra o censor, o dueto e a novela mudam a obra.
- **O que ficou sem resposta** se resolve pela última opção (a de deixar para lá) e vai para o livro do ano.

### As telas

- **Duas seções com abas,** montadas sob demanda no Trabalho:
  - atleta: a temporada, o vestiário, a torcida, a carreira, a mesa e os anos;
  - artista: a agenda, o projeto, o grupo, a carreira, a mesa e os anos.
  - Cada seção some sozinha para quem não compete ou não cria.
- **Desenhos que mudam com o estado:**
  - **a linha do ano:** os cinco marcos nos meses certos, do tamanho do peso, coloridos pelo resultado, tracejados quando simulados; o próximo pulsa, exceto com movimento reduzido.
  - **o medidor em meia-lua** da torcida ou dos fãs;
  - **o trilho do projeto:** as etapas, com a escolha embaixo das feitas;
  - **o grupo**, com a barra de relação de cada um;
  - **a escada**, com o próximo degrau tracejado.

### Engenharia

- **Pacote próprio:** o código novo fica em `motor-extras42`, de 112 kB, carregado com o motor. As telas `Esporte42` (13 kB) e `Arte42` (12 kB) vêm sob demanda.
- **Ganchos pequenos** ligam o código novo ao motor de base, sem trazê-lo para o pacote base:
  - `GANCHOS_ESPORTE42.nota`;
  - `GANCHOS_ESPORTS42.forca`;
  - o ajuste opcional de `lancarObra`;
  - `GANCHOS_AV42`.
- **As ações** entram por `personalizar`, nos registros `esporte42`, `arte42` e `mesa42`. O ano fecha por `registrarGanchoDoAno39`.

## 4. Verificação

(preenchida ao fim)

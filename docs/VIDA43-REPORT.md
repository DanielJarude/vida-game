# VIDA 43 · relatório da entrega

Base: b788a46 (VIDA 42, publicada). Worktree: `~/vida-trabalho/v41`, ramo `claude/vida43-politica-tecnico-donos`. Notas: `src/ui/novidades.ts` (versão 43).
O trabalho foi feito por um agente só, em sequência, sem subagentes. Segue o *VIDA_Manual_Mestre_de_Diretrizes*, seção 9, "Modelos de caminho":

- **o modelo principal é a Temporada:** os cinco jogos do técnico, as cinco datas da campanha e os cinco marcos do ano da empresa;
- **os modelos de apoio:**
  - **o Grupo:** o elenco e a comissão, a equipe de campanha, a gente da empresa;
  - **a Mesa:** os assuntos da carreira;
  - **a Escada:** a carreira do técnico, o tamanho da empresa, as regras da época.

## 1. Pedido

1. "Junto da política faça a de técnico e a de donos": a terceira e a quarta áreas da ordem pedida na VIDA 42 (esporte, arte, política, donos), na mesma entrega.
2. O mesmo fundo da VIDA 42:
   - cinco momentos marcantes por ano;
   - o resto simulado;
   - a relação com a torcida, no caso do técnico.

## 2. O que faltava

Na auditoria:

- **O técnico** tinha a passagem, a pressão, o vestiário e a temporada simulada (VIDA 31/32), mas nenhum jogo era decidido por você.
- **A campanha** era uma nota única, formada pelas ações genéricas do ano.
- **O negócio e as empresas** fechavam o ano numa conta só. Não havia gente com nome, nem decisões no meio do ano.
- **O dono de clube** já tinha a mesa do presidente (VIDA 31.1), mas não tinha a torcida cobrando o técnico que ele contratou.

## 3. O que foi feito

### O técnico a fundo (`motor/v43/tecnico/*`, `ui/v43/Tecnico43.tsx`)

- **Os cinco jogos marcantes:**
  1. a estreia do estadual;
  2. o clássico, contra os rivais reais;
  3. o mata-mata da copa;
  4. o jogo da pressão;
  5. o jogo do ano.
- **Antes do jogo, o plano:**
  - as opções: ir para cima, equilibrado, retranca, marcar lá em cima, lançar o garoto da base e poupar os titulares;
  - o plano que combina com o jogo (de favorito, de azarão ou parelho) rende mais.
- **O intervalo, com o placar na frente:**
  - as opções: manter, pôr um atacante, fechar, mexer no desenho, trocar os cansados, dar a bronca ou falar com calma;
  - as substituições seguem a época: nenhuma antes de 1970, duas, três desde 1995 e cinco desde 2020.
- **O placar:**
  - os gols vêm de uma conta de Poisson, pela força dos dois lados: a liga, o trabalho, o vestiário, o elenco, o mando e a torcida;
  - **só pesa no ano o desvio** em relação ao saldo esperado, até ±1 na temporada do motor. Assim, ganhar do lanterna com o time grande não conta ponto.
- **O elenco com nome:**
  - **a formação:** 18 atletas (o capitão, o craque, dois garotos da base, o veterano e o encrenqueiro), mais o auxiliar, o preparador, o diretor de futebol e o presidente;
  - **as ações:** conversar, dar a braçadeira, barrar, subir o garoto e reunir o grupo;
  - **a cada ano:** o elenco envelhece, o veterano para, o craque pode ser vendido, quem fica no banco pede para sair e a base sobe um garoto.
- **A torcida com o técnico:**
  - as faixas vão do "fica, professor!" ao grito de "burro";
  - é uma relação por clube, que fica guardada para a volta;
  - as ações são a coletiva, dedicar a vitória e responder à torcida.
- **A escada da carreira e as regras da época:**
  - a escada vai até a seleção;
  - as regras: os cartões, o recuo ao goleiro, os três pontos, os pontos corridos, a Lei Pelé e o VAR.

### A campanha vivida (`motor/v43/politica/*`, `ui/v43/Campanha43.tsx`)

- **As cinco datas:**
  1. a convenção;
  2. o primeiro debate (o comício, antes do debate na TV, que começa em 1982);
  3. o horário eleitoral (com a Lei Falcão entre 1976 e 1984);
  4. o ataque do adversário;
  5. o último debate, ou a rua para quem não é de cargo majoritário.
- **Cada escolha tem média e risco.** A nota da data:
  - soma o jeito de falar (a liderança, que é só bônus, o traço social e a reputação) e a confiança da equipe;
  - entra na nota da campanha do motor, com teto de ±8: a trajetória ainda pesa mais.
- **A pesquisa anda depois de cada data:**
  - é a mesma conta da apuração, lida como intenção de voto (majoritário) ou como chance na pesquisa interna (proporcional);
  - aparece num gráfico, data a data.
- **A equipe com nome:**
  - quem é: o coordenador, o marqueteiro, a tesoureira, o cabo eleitoral e a assessoria;
  - o que dá para fazer: jantar com cada um, revisar as contas e trocar o marqueteiro.
- **As regras da época:**
  - a Lei Falcão, o debate na TV e a urna eletrônica;
  - a reeleição e a Ficha Limpa;
  - o fim da doação de empresas, o fundo eleitoral e o fim das coligações;
  - as redes.
- **O livro das campanhas:** cada eleição apurada vira uma página, com as datas, a última pesquisa e o resultado. Virar uma eleição perdida na pesquisa vira marca na biografia.

### O ano da empresa (`motor/v43/empresa/*`, `ui/v43/Empresa43.tsx`)

- **Onde aparece:** no negócio de dono (Trabalho) e em cada empresa do patrimônio em que você manda (não no papel de investidor), dentro do cartão da empresa.
- **Os cinco marcos do ano:**
  1. o plano;
  2. a gente: o aumento, a proposta do concorrente, o erro com o cliente, a primeira contratação;
  3. a fiscalização: a vigilância sanitária, o fiscal do trabalho ou a Receita;
  4. a oportunidade: o cliente grande, o aplicativo, o ponto ao lado, a feira;
  5. o fim de ano (a Black Friday e o Natal, no Brasil desde 2010).
- **Cada decisão mexe na hora** no movimento, na reputação e no caixa (pelo caixa de verdade do negócio). A tela mostra o efeito.
- **A gente com nome:**
  - **quem é:** o braço direito, que é o funcionário de verdade do negócio, mais o contador, o fornecedor e o gerente do banco;
  - **as ações:** o café, renegociar com o fornecedor e trocar de contador.
- **A escada do tamanho:** MEI (desde 2009), ME (desde 1984), EPP (desde 1996), média e grande S.A., pelo faturamento do ano. Subir para EPP ou além vira marca.
- **As regras da época:** a inflação antes do Real, o Simples, o MEI, a nota eletrônica, a reforma trabalhista e o Pix.

### A mesa (`motor/v43/mesa43.ts`)

- **Os assuntos:** de um a dois por área ativa por ano, com três anos de intervalo antes de um modelo voltar. Alguns são arcos, que voltam no ano seguinte.
- **Técnico:**
  - a diretoria que oferece um reforço;
  - a polêmica na imprensa;
  - o ultimato do presidente (arco);
  - o craque vaidoso;
  - o garoto assediado por empresário;
  - a organizada;
  - a proposta do rival;
  - o estágio fora.
- **Campanha:**
  - o marqueteiro ousado;
  - o doador que volta depois (arco);
  - a pesquisa ruim;
  - a cadeira vazia no debate;
  - a notícia falsa;
  - o partido que cobra.
- **Dono:**
  - o banco que oferece crédito (arco);
  - a ação trabalhista (arco);
  - o cliente famoso;
  - a crise;
  - o filho que quer entrar;
  - a franquia;
  - para o dono de clube, **a torcida que pede a cabeça do técnico que você contratou**, mostrada no painel do clube.

### As telas

- **Técnico:** em Trabalho, as abas são:
  - A temporada (a linha do ano com o placar, o jogo com o placar grande);
  - O elenco;
  - A torcida;
  - A carreira;
  - A mesa;
  - Os anos.
- **Campanha:** em Trabalho, quando a política é o principal ou um caminho paralelo, e na Vida pública. As abas são:
  - As datas (com o gráfico da pesquisa);
  - A equipe;
  - As regras da época;
  - A mesa;
  - As campanhas.
- **Empresa:** em Trabalho (o negócio) e em Patrimônio → Empresas (um "O ano de …" em cada empresa em que você manda). As abas são:
  - O ano;
  - A gente;
  - O tamanho e a época;
  - A mesa;
  - Os anos.
- **A linha do ano** (o componente da VIDA 42) mostra, no lugar de uma nota inventada:
  - o placar, no técnico;
  - a pesquisa em %, na campanha;
  - ✓, na empresa.

### Engenharia

- **O pacote novo:** `motor-extras43`, com 91,5 kB, carregado com os extras das versões anteriores.
- **O gancho novo, `registrarGanchoAntesDoAno43`:** roda logo depois de o ano andar, antes da política, do negócio, do técnico e das empresas. Nele:
  - o que não se decidiu é jogado pelo caminho mais seguro;
  - a apuração, a conta da empresa e o julgamento da diretoria veem o ano inteiro.
- **O técnico entra na conta da temporada** por um gancho no motor (`GANCHOS_TECNICO43`), sem alterar a fórmula antiga.
- **O que vai no save:** `c43`, que fica vazio para quem não tem nenhuma das três carreiras.

## 4. Verificação

- **Tipos:** `tsc --noEmit` sem erros.
- **Pacotes do build** (o limite de 800 kB ficou intacto; nenhum pacote antigo cresceu):

  | Pacote | Tamanho |
  |---|---|
  | motor-textos | 795,4 kB |
  | motor | 790,6 kB |
  | motor-dados | 789,7 kB |
  | motor-extras43 (novo) | 91,8 kB |
  | Tecnico43 (tela, sob demanda) | 12,5 kB |
  | Campanha43 (tela, sob demanda) | 7,9 kB |
  | Empresa43 (tela, sob demanda) | 7,5 kB |

- **Testes novos:**
  - `vida43Tecnico` (6):
    - a temporada, o elenco e a comissão;
    - o plano antes do intervalo, e um jogo por vez;
    - o ano simulado vira livro, e a soma tem teto;
    - as regras da época;
    - a conta do jogo e as faixas da torcida;
    - a mesa.
  - `vida43Campanha` (5):
    - as datas em ordem;
    - a pesquisa e o teto;
    - a apuração com o livro;
    - a época (o debate na TV, a Lei Falcão);
    - a mesa.
  - `vida43Empresa` (5):
    - os marcos e a gente;
    - a decisão que vale uma vez, e o livro;
    - a empresa do patrimônio;
    - a escada e a época;
    - a mesa por empresa.
  - `vida43Telas` (3): o técnico, a campanha e a empresa, com cliques.
  - Todos passam, junto com a auditoria de CSS (`fixPosPlaytestHumano`) e as notas da versão (`vida30Novidades`).
- **A suíte inteira:** 3.691 testes; 22 falharam, todos por tempo. Outra sessão pesada rodava na máquina ao mesmo tempo.
  - Rodando os 16 arquivos de novo, com mais tempo, sobraram 2.
  - Os 2 têm o tempo-limite de 60 s dentro do próprio teste, e já constavam nos relatórios da VIDA 41 e da VIDA 42:
    - motor: "linguagem de escolha";
    - fechamento do mundo: "bom gênio".
  - Já existiam antes desta entrega.
- **Smoke** (`scripts/itch/smoke.mjs`): SMOKE43
- **Simulação** (`scripts/sim/vida43.ts`):
  - **Como:** 8 vidas por caso, 8 anos, ações sorteadas entre as possíveis. Os casos:
    - técnico de clube grande e de clube comum;
    - campanha (vereador e prefeito);
    - dono (negócio e empresa).
  - **Os anos:** 1968, 1996 e 2021, mais um grupo de controle por área que não decide nada.
  - **Quedas e números:** 0 quedas e 0 números inválidos em todos os casos.
  - **Técnico:** a soma do ano fica perto de zero em todas as épocas, de −0,03 (controle) a +0,17, com cada ano variando entre −0,9 e +1. Ser técnico de clube grande não dá ponto: só o desvio do esperado conta.
  - **Campanha:** com as datas sorteadas, a média é de +0,8 a +1,2; no controle, +0,19. As vitórias ficam na faixa do controle: de 3 a 7 eleitos em 24 eleições com decisão, 4 no controle.
  - **Dono:** os livros fecham todos os anos, as marcas da escada aparecem e o fechamento de negócios fica na faixa do controle.
  - **Ajustes feitos com a simulação e os testes:**
    - **a campanha descontava quem não tem a frente de liderança.** A média do controle era −1,95, ou seja, a VIDA 43 tirava voto de todo candidato. Agora a liderança é só bônus, o jeito de falar tem teto, e a nota é centrada;
    - **o técnico demitido no meio do ano perdia o livro do ano.** Agora os jogos que faltam são jogados antes de a diretoria julgar, e o livro fecha mesmo depois da saída;
    - **a primeira simulação da campanha escolhia sempre a primeira opção,** e isso subia a chance de todo mundo. Agora o caminho de quem não decide é o de menor risco.
- **Conferência visual** (`scripts/qa43/saves43.ts` + `tour43.mjs`):
  - **Os saves:**
    - técnico em 2021 e em 1966;
    - campanha de vereador (2020) e de prefeito (1976);
    - negócio (2021) e empresa (1990).
  - **O conferido:** 44 capturas por tema, em 1440 e 390 px, nos temas claro e escuro. Sem erro de página, sem NaN ou undefined na tela, sem rolagem horizontal.
  - **Corrigido na conferência:**
    - **o elenco em 390 px:** os botões de cada atleta quebravam letra por letra. Agora ficam numa linha, abaixo do nome;
    - **a novidade da versão** cobria a tela no primeiro acesso: a versão atual passou a ser '43';
    - **a linha do ano** mostrava uma nota inventada. Agora mostra o placar, a pesquisa e ✓;
    - **o gráfico da pesquisa** tinha espaço vazio demais no alto;
    - **a legenda da torcida** saía sem pontuação, e aparecia "em 0 jogos".
  - **A observar:** no save de 1976, o adversário era "o PRD". O save é uma vida de hoje levada para trás. Numa vida histórica de verdade, os partidos vêm do mês (ARENA e MDB), pela mesma conta que a campanha usa.

## 5. O que não entrou

- **Os jogos da seleção:** o técnico da seleção continua com a temporada do motor (sem os cinco jogos).
- **A campanha para presidente** ficou de fora: ela tem outra escala (o segundo turno nacional, o debate em rede, a coligação de partidos).
- **O dono de org de e-sports** não ganhou assuntos novos na mesa. A org já tem a casa, o equipamento e a academy (VIDA 35).
- **A história da empresa que fecha:** quando a empresa fecha, é vendida ou o negócio vira passivo, o livro "Os anos" dela é apagado do save. A biografia guarda as marcas.

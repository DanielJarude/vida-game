# VIDA 53 · menos repetição, mais ofício e carreiras novas: relatório da entrega

- **Base:** a versão 52 publicada (ramo `main`).
- **Onde:** ramo `claude/vida53`.
- **Plano:** `docs/VIDA53-PLANO.md`, com as decisões do dono do jogo de 13/12/2026.
- **Fontes:** `docs/VIDA53-FONTES.md`, com as datas do astronauta, do jogo do bicho e do carnaval, registradas antes de implementar.
- **Notas:** `src/ui/novidades.ts`, versão 53. Foi feita uma publicação só, como o usuário pediu.

Um agente só fez o trabalho, sem subagentes, como manda o §4 do Manual Mestre.

## 1. Decisões do dono do jogo

1. Tudo é publicado de uma vez, como VIDA 53.
2. Futebol: 30 a 35% de convocados entre quem tenta de propósito.
3. Seguidores: a escala proposta foi aprovada.
4. Bicheiro: o mesmo tom do resto do crime. O jogador não aposta no jogo do bicho.
5. Carnaval: só no Rio e em São Paulo.
6. Empresas: o dono bom sobrevive 5 anos em 60 a 70% dos casos.

## 2. O que foi feito, por commit

| Commit | Fases | O que entrou |
|---|---|---|
| `2400c73d` | 0, 1, 2 e 9 | Memória contra repetição; "o que mudou" depois de cada escolha; fama com alcance e redes; futebol mais difícil (simulação: 32% de convocados); técnico de seleção; salários; garagem (consertar e revisar todos, plano de manutenção, mecânico, garantia, seguro que paga, teto da idade). |
| `95cb1062` | 3 (equilíbrio) | O dono com a casa cheia tira perto do salário do ofício; ganho de escala; o aperto mostra o efeito de cada saída; o concorrente pede resposta. |
| `81f986dc` | 3 (identidade) | Oito assuntos por ramo nos quinze negócios; o indicador de cada ramo; os dez grandes setores com assuntos próprios. |
| `df409461` | 0.3 | Calendários com vagas variáveis para o atleta, o artista, o técnico e a empresa. |
| `f5e4aeb0` | 4 | O partido por dentro e as 14 pastas do governo. |
| `a674f3ed` | 5.1 | O laço que você move: ações por fase, cerca de 60 pedidos novos, assuntos que voltam. |
| `efa1dc37` | 5.2 | A torcida de todo dia: 50 situações novas, marcos e arcos de vários anos. |
| `482f1ae9` | 5.3, 6, 7, 8 | Ver abaixo. |

### 5.3: os pools pequenos

- **Mesa do e-sports:** 17 assuntos novos, entre eles o arco do rival no chat. A escrita ganhou 5 e as lutas 4.
- **Mesa do técnico, da campanha e do dono:** 8, 6 e 7 assuntos novos. O fiscal do dono volta no ano seguinte.
- **Fazenda:** 14 situações novas (praga, geada, incêndio, abigeato, mineradora, ITR, seca, certificação...). Vem uma por ano, e nenhuma volta antes de seis anos.
- **Ofício:** 27 casos novos, os de todo emprego e dois ou três por família.
- **Velhice:** 14 momentos novos antes do ritual final.
- **Presidência:** os fatos históricos passaram de 8 para 22.
- **Fama de rua:** sem proposta, espera 24 meses.

### 6: a obra das artes

- **Cada perfil tem a sua obra e a sua escada:**
  - escrita: o livro, do manuscrito ao lançamento;
  - dança e orquestra: a temporada;
  - produtor: o disco com um artista;
  - artes visuais: a encomenda e a exposição;
  - cinema: o filme em seis etapas.
- **Diretor de cinema (ocupação nova):** o convite vem para o ator com estrada, o fotógrafo, o produtor audiovisual ou o escritor com dois livros.
- **A captação do filme depende da época e do país:** Embrafilme (1970–89), lei de incentivo (de 1993), edital, streaming (de 2016, para quem já fez longa), produtora ou o próprio bolso.
- **Caminhos especiais:**
  - o concurso da orquestra;
  - a dança independente ou na companhia, e coreografar depois do fim do corpo;
  - o estúdio das artes visuais;
  - a oficina de escrita.
- **Fora do ciclo de palco do cantor:** o músico de orquestra e o produtor musical.

### 7.1: o astronauta

- **Programa:** só existe nos países e nas épocas que tiveram programa (EUA de 1959; ESA de 1978; Canadá de 1983; Japão de 1985; China de 1998, só pilotos até 2010; Índia de 2019, só pilotos). O Brasil entra de 1998, por cooperação e com uma vaga de voo.
- **Seleção:** podem tentar o piloto da Aeronáutica (5 anos ou mais) e o cientista ou engenheiro com curso superior, entre 26 e 46 anos. A chance é pequena e aparece antes da escolha.
- **Escada:** em treinamento (2 anos), qualificado, especialista de missão ou comandante (para o piloto), chefe dos astronautas.
- **Missão em cinco etapas:** preparação, lançamento, órbita, caminhada espacial e retorno. Cada escolha mostra o risco em mil. O acidente aborta a missão e cobra da saúde, mas não mata.
- **Situações do ano:** a missão cancelada pelo orçamento, a tragédia com colegas, a fama do primeiro voo (maior para quem voa por cooperação).

### 7.2: a escola de samba (Rio e São Paulo)

- **Convite:** "A escola do bairro", para moradores do Rio ou de São Paulo entre 12 e 75 anos.
- **O ciclo do ano:** enredo, disputa de samba, barracão, ensaios técnicos e desfile. A apuração vem depois, nos nove quesitos.
- **Resultado:** a colocação entre 12 ou 14 escolas, com subida e queda de grupo.
- **Cargos:** bateria, casal de mestre-sala e porta-bandeira, ala dos compositores e presidência. Cada um com requisito e chance.
- **As escolas são inventadas.**

### 7.3: o bicho por dentro

- **A banca:** bancas com ponto e apontador com nome e lealdade, a tabela dos 25 bichos e o milhar do ano.
- **O prêmio:** consome de 55 a 65% do que entra. Às vezes, a banca quebra.
- **As ações:** abrir banca, acertar a polícia e o político, patrocinar a escola de samba (nas cidades do carnaval), fazer acordo ou guerra com a cúpula, sacar o caixa.
- **Os marcos históricos aparecem quando chegam:** 1946, 1993, 2005 e 2007.
- **Não existe aposta para o jogador.** O teste confere isso.

### 8: os cargos vazios

- **Registro único** (`src/motor/v53/registroOficios53.ts`): para cada trilha, o que ela tem por dentro. Juntam-se a mesa do ofício, as situações próprias e os módulos de carreira. O teste `vida53_fase8` falha se alguma trilha ficar sem nada. Ao rodar pela primeira vez, ele achou seis trilhas pós-carreira sem registro. Elas já tinham o ofício da VIDA 30 e foram registradas.
- **Famílias novas na mesa do ofício, com 4 a 6 casos cada:**
  - o consultório: nutrição, fisioterapia, farmácia, radiologia, agente de saúde, veterinária e odontologia;
  - a prancheta: arquitetura;
  - a repartição: o servidor público;
  - a aula: o professor de idiomas, música, dança e curso técnico;
  - o apito: o árbitro, com o vídeo a partir de 2018 nos quadros nacional e FIFA;
  - a comissão: o técnico principal de basquete, vôlei, natação, atletismo, lutas e futsal.
- **Ficaram como estavam:** o técnico de futebol continua com a mesa própria; o auxiliar e a escolinha, com o ofício da VIDA 30.
- **Carreiras que ficam para uma versão própria:** juiz, promotor, defensor, reitor, sindicalista, empresário de atletas e diretor de hospital.

## 3. Testes

- **Novos:** `vida53_pools` (5), `vida53_obra` (6), `vida53_fase7` (7) e `vida53_fase8` (3). Todos passam.
- **Regressão das áreas tocadas:** fama, vida30, vida42, vida43, vida45 laço, vida47, vida48 ofício, presidência, 12.9 e rework11 artes. Todos passam.
- **Teste corrigido:** em `vida30Vida`, a vida reserva era refeita sempre com a mesma semente. Quando ela também morria antes da idade pedida, o teste entrava em laço sem fim. Foi isso que travou a primeira bateria por mais de uma hora. Agora a semente muda a cada tentativa.
- **Sorteio comum:** a primeira bateria completa mostrou 27 falhas. A maior parte vinha de uma vida de teste de tela (semente 7, Recife) que passou a morrer aos 20 anos num acidente de trânsito. A causa: os ganchos anuais do bicho e do astronauta gastavam um número do sorteio comum de todas as vidas, mesmo de quem não era bicheiro nem astronauta. Agora só rodam para quem está nessas carreiras, com sorteio próprio (`22de4e79`).
- **Boatos (defeito antigo, da VIDA 29):** a frase sobre a família saía como "A notícia de que você sua avó morreu…". Agora sai "que sua avó morreu", no texto do ano e na ficha da pessoa. Tentei também impedir que a frase sobre outra pessoa ("Sua mãe perdeu o emprego") virasse notícia sua. Isso mexia nas relações de todas as vidas e quebrava as vidas fixas de testes antigos, então foi desfeito (`9658e065`) e fica para uma versão própria.
- **Ajustes de teste:** a vida de `vida13Tatuagens` não depende mais da saúde sorteada (o teste é de tatuagem). O espalhar dos boatos é conferido em três vidas, porque espalhar é sorteio.
- **Bateria completa:** ver a seção 5.

## 4. Pendências conhecidas (não bloqueiam a publicação)

- **`rework106` K8 (a janela de novidades) falha só no Windows, e já falhava antes desta versão.** Num disco que não diferencia maiúsculas, `import('./Novidades')` acha `novidades.ts` antes de `Novidades.tsx`, e a janela sai vazia. No servidor de build (Linux) o arquivo certo é encontrado. A correção é renomear um dos dois arquivos, numa versão própria.
- **Tempo esgotado também no commit anterior:** `fechamentoMundo` (teste 4) e o "clima péssimo" de `Profissao`.
- **Empresas:** a clínica veterinária passou da faixa (20 a 30% sobrevivem 5 anos). As empresas passivas rendem mais que os ~40% do plano.
- **Política:** as crises do legislativo já eram 12 ou mais na fase 0.

## 5. Bateria completa

Commit `31303785`. A bateria rodou em duas partes, porque a sessão caiu no meio da primeira: 84 arquivos na rodada inteira e os 271 restantes em seis lotes.

- **3825 testes, 3821 passam, 1 ignorado.** As 3 falhas são as antigas da seção 4 (rework122, fechamentoMundo e a janela de novidades no Windows).
- **Avisos:** os lotes de tela mostram avisos de CSS carregado depois que o ambiente de teste fechou (EnvironmentTeardownError). Nenhum teste falha por isso.
- **Correção no meio do caminho:** o laço podia abrir um segundo assunto no mesmo ano depois de o primeiro ser respondido ou adiado. Agora é um assunto por ano com cada pessoa (`31303785`).
- **Build de produção:** passou (`vite build`, 248 arquivos no pré-cache do PWA).

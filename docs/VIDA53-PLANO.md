# VIDA 53 — Plano

Base: `main` em `dc9e5f2` (VIDA 52). Nada aqui está implementado.

Cada frente segue o padrão do Manual Mestre: declara o **modelo principal** e o **modelo de apoio**, diz o que está errado (com o lugar no código), o que muda e como vamos medir que ficou bom.

---

## Visão geral: as causas que se repetem no jogo inteiro

As queixas parecem diferentes, mas quase todas saem de cinco causas comuns.

1. **Os sistemas novos não usam a memória do jogo.** Os 1.900 acontecimentos antigos (`conteudo/motor.ts`) acontecem no máximo uma vez por vida e lembram de vidas anteriores. Os sistemas mais novos (mesas, laço, torcida, campo, poder, empresa, e-sports, ofício, velhice) têm uma memória própria de 1 a 4 anos ou nenhuma, e sorteiam de 2 a 4 situações por ano de listas com 5 a 8. **Daí a sensação de que tudo se repete.**
2. **Os painéis dos caminhos só mostram, não agem.** As ações vêm de uma lista genérica (`profissao.acoesDoTrabalho`), que a tela desenha **abaixo** do painel temático (`AcoesVivas`, `comum.tsx:253`). **Daí os botões soltos**, na política e em quase todo caminho.
3. **Os textos são curtos e poucos.** Cada resultado tem de 1 a 4 frases que se alternam. Mesmo uma situação diferente parece igual.
4. **Os calendários têm vagas fixas.** Técnico, atleta, artista e empresa têm todo ano as mesmas 5 datas com os mesmos títulos.
5. **O equilíbrio nunca foi medido nas camadas novas.** Nenhuma simulação mede a carreira de futebol com a VIDA 50 ligada, nem empresas com dono ativo, nem seguidores ao longo da vida.

Por isso o plano começa por **fundações** que resolvem essas causas para todo mundo e depois aprofunda cada caminho.

---

## Fase 0 — Fundações (valem para o jogo todo)

### 0.1 Memória única de situações
- **Novo serviço** `vistos53` com o estado `v.vistosPool[pool][id] = ano`. Cada pool declara:
  - um tempo de espera mínimo (padrão de **6 anos**, contra 1 a 4 hoje);
  - quais situações são `unicaNaVida`;
  - um peso de novidade que cai depois de repetir.
- O serviço alimenta `vistosDaVida` (`save.ts:1477`), para a **memória entre vidas** valer nos sistemas novos também.
- **Quem passa a usar:**
  - as mesas `mesa31`, `mesa41`, `mesa42`, `mesa43` e `org31`;
  - os sistemas `laco44`, `oficio48`, `torcida51`, `campo40`, `poder41` (crises e STF) e `velhice44`;
  - as crises do mandato (`politica.ts:1165`) e os históricos da presidência (`presidencia129.ts:523`).
- **Fim do sorteio sem memória:** troca de todo `r.pick` sem memória nesses pools.
- **Quando a lista acaba**, o jogo não repete a situação: mostra uma **variação** (outro personagem, outro lugar, outro desfecho) ou deixa a vaga vazia.

### 0.2 Textos com variação
- **Molde de texto** com lacunas (nome, clube, cidade, rival, ano, cargo) e de 3 a 6 versões por resultado, em vez de 1 frase fixa.
- **Começa pelos pools mais vistos:** torcida, laço, mesas e crises.

### 0.3 Calendários com vagas variáveis
- Técnico (`tecnico43.ts:140`), atleta (`temporada42.ts:141`), artista (`arte42.ts:88`) e empresa (`empresa43.ts:98`) passam a montar o ano a partir de um **banco de datas**.
- **O que fica fixo** é só o que é estrutural (estreia e decisão).
- **O que sorteia** com memória são os outros jogos ou datas: o clássico contra rivais diferentes, a viagem, a data de imprensa, a lesão do colega, etc.

### 0.4 As ações moram dentro do painel
- Cada painel temático recebe as próprias ações já agrupadas: `PlenarioDoPolitico`, `PainelPresidencial`, `Politica41`, `AcoesDoTecnico32`, `Arte42`, `Esporte42`, a garagem, o dossiê do crime e `Farda403`.
- **A lista genérica exclui o que já foi para o painel.** Ela continua existindo, mas só com o que é de fato genérico e sempre com um título visível.
- **Correções pontuais que a auditoria achou:**
  - **Política:**
    - "Renunciar" sumido da Vida pública: `saidas` não é filtrado.
    - Botão vazio "Mais ações (0)" (`Trabalho.tsx:307`).
    - Quatro ações duplicadas entre `mandato.ts` e `Politica41`: projeto, CPI, emenda e gabinete.
    - "Ver concursos" aparece no meio da política.
  - **Prisão e crime:** o painel da pena aparece 3 vezes; "Entregar-se" e "Largar isso" aparecem repetidos.
  - **Garagem:** o conserto aparece em 3 lugares. As ações vão para a vitrine e os cartões genéricos de veículos saem.
  - **Técnico:** ações espalhadas em 3 lugares. As ações `banco_*` vão para a prancheta.
  - **Atleta, e-sports e automobilismo:** painéis duplicados em duas abas e dois blocos "dia a dia".
  - **Artes:** as ações de artista caem em "Outras". Cria-se o grupo ARTE e a banda tocada por fora ganha um lugar próprio.
  - **Atalhos que levam ao lugar errado:**
    - bico, voluntariado e TAF caem na Agenda;
    - dono de clube, sócio e empresa abrem o resumo do Patrimônio;
    - ser sócio do clube fica escondido em "Comprar um clube".
  - **Código morto:** os ramos `!div` do `Trabalho.tsx` nunca são executados e saem.
- **Teste novo:** falha se uma ação de um caminho com painel aparecer fora dele.

### 0.5b Toda escolha mostra o que mudou (pedido do dono do jogo, 13/12)
- **O problema:** "Em situações importantes, eu clico numa opção e parece que ela não muda."
- **O que muda:** depois de cada decisão, aparece um retorno que fica na tela até o jogador fechar. Ele mostra:
  - o texto do que aconteceu;
  - **o que mudou em números**: dinheiro, relação com a pessoa, reputação, aprovação, desgaste, saúde, fama, seguidores.
- **Como:** a diferença é calculada comparando o estado antes e depois da ação, num ponto só por onde todas as ações passam. Assim vale para todos os sistemas de uma vez.
- **Antes de escolher:** cada opção diz o efeito provável (o Manual exige isso). Os sistemas que ainda não dizem passam a dizer.
- **Opções sem efeito perceptível ganham peso de verdade:** as que só mexem ±1 num número escondido.

### 0.5 Simulação de 1.000 vidas (o "termômetro")
- **O script:** um `scripts/sim/vida53.ts` que carrega **todas** as camadas (incluindo `extrasCarregar42`).
- **O que ele mede:**
  - títulos por carreira de futebol;
  - seguidores por faixa de fama;
  - sobrevivência e retorno de empresas por modo (passivo, dono ativo, dono bom);
  - repetição: quantas vezes a mesma situação aparece por vida.
- **Para que serve:** os números-alvo de cada fase abaixo são conferidos aqui antes de publicar.

---

## Fase 1 — Fama e redes sociais

**Modelo:** Temporada (o ano público) + Campo (a conta como algo que se cuida).

**O que está errado:**
- **Seguidores só sobem quando a fama está *subindo*** (`redes.ts:1001-1043`). No topo, título novo rende zero.
- **A maioria dos títulos não conta** para a fama de quem está na ativa: Libertadores, Champions, Copa do Brasil e seleção (`notoriedade.ts:64-70`). O bônus de conquistas tem teto de 10.
- **Conta criada depois da fama começa pequena:** 1/30 do público possível (`redes.ts:404`).
- **Cada post rende no máximo 4%** do público atual (`redes.ts:457`).
- **Conta parada perde todo ano:** 10% no Instagram e 30% no TikTok.
- **O teto é de uns 5 milhões** (`publicoDoNome`, `redes.ts:994`).
- **Pouca coisa acontece nas redes:**
  - de 2 a 4 textos por tema;
  - comentários só de conhecidos;
  - nenhum post de convocação, transferência ou título;
  - não existe cancelamento;
  - viralizar não faz efeito para quem já é famoso.

**O que muda:**
1. **Público que acompanha a fama.**
   - Todo ano a conta anda em direção ao "público do nome", não só no ano em que a fama sobe.
   - Conta nova começa com uma fração justa desse público: 25 a 40% se a pessoa já é famosa.
2. **Escala real.**
   - O público do nome passa a depender também do **alcance** da fama (local, nacional, continental ou mundial).
   - O alcance vem de onde a pessoa brilhou: a liga, a seleção, o mercado.
   - **Referências-alvo:**

     | Perfil | Seguidores |
     |---|---|
     | Craque mundial | 20 a 150 milhões |
     | Campeão continental titular | 2 a 15 milhões |
     | Ídolo nacional | 500 mil a 3 milhões |

   - A saturação sobe junto com o teto.
3. **Títulos que contam.**
   - Copa nacional, título continental, Mundial de clubes, seleção, Bola de Ouro e transferência grande dão um **salto de fama** no ano e um **pico de seguidores** na semana.
   - **O post do momento** fica pronto com legenda: a taça, a convocação, a apresentação no clube novo.
4. **Esquecimento mais suave** para quem é famoso de verdade. A fama residual mantém a conta mesmo com poucos posts.
5. **Redes vivas:**
   - comentários de **fãs e haters desconhecidos**, que dependem da fase (derrota, título, polêmica);
   - DMs de fãs, marcas e outros famosos;
   - publis no tamanho da conta, com marca, valor e exigência;
   - um arco de **cancelamento** em etapas (a fala, a repercussão, a resposta, o desfecho), no modelo Projeto;
   - viralizar volta a ter efeito para quem já é famoso, para o bem ou para o mal;
   - notificações de crescimento entre posts.
6. **Mais textos:** de 6 a 10 por tema, com molde (0.2).

**Medida:** na simulação (0.5), o jogador multicampeão internacional termina com **mais de 10 milhões** na mediana, e um jogador comum da Série B fica abaixo de 300 mil.

---

## Fase 2 — Futebol mais difícil; técnico de seleção; salários

**Modelo:** Temporada + Escada (base, profissional, seleção).

### 2.1 Carreira de jogador
**O que está errado:**
- **Os 5 "jogos que decidem" pesam 1,49 na força do time** (`temporada42.ts:136-144`, `pesoDaLiga50`). Isso pode tirar um time do meio da tabela e fazer campeão.
- **Nas copas, cada fase das quartas em diante é decidida pela nota de um único jogador** (`temporada42.ts:479`). Por isso dá de 25 a 30% de título por copa por ano.
- **A convocação para a seleção é sorteada de novo todo ano**, com teto de 92% (`selecao.ts:184`).
- **Lesão é rara** (`esporte.ts:1564`).
- **Quem tenta de propósito chega longe demais:** 49% são convocados para a seleção.

**O que muda:**
- **Liga:** os jogos decisivos passam a pesar no máximo cerca de 0,5 no total. O peso de cada jogo depende do momento (meio de tabela pesa menos).
- **Copas:** cada fase é resolvida pela **força dos dois times**. A nota do jogador entra como uma parte, de 20 a 30%, e mais se ele é o craque do time.
- **Seleção:**
  - disputa com **concorrentes de nome** na mesma posição;
  - quem é convocado tende a continuar, mas cai com fase ruim ou idade;
  - a convocação tem jogos e escolhas.
- **Lesões:** chance um pouco maior, ligada ao desgaste do ano (jogos seguidos, idade, a escolha de "forçar").
- **Rebaixamento real** do clube e risco de perder a vaga de titular para um rival da base ou um reforço.

**Medida (simulação):**

| Indicador | Hoje | Alvo |
|---|---|---|
| Convocados entre quem tenta de propósito | 49% | 15 a 20% |
| Títulos continentais numa carreira inteira (mediana) | — | 0 |
| Faixa de títulos dos 10% melhores | — | 1 a 3 |

### 2.2 Técnico de seleção
**O que está errado:**
- **A temporada do técnico mais nova desliga para a seleção** (`tecnico43.ts:35-38`).
- **Não há convocação nem eliminatórias.**
- **O técnico pesa cerca de 1/10 da força do país** no torneio.

**O que muda (modelo Temporada em ciclo de 4 anos):**
- **O ciclo em fases:** amistosos → eliminatórias (ou Copa América/Euro) → convocação final → Copa do Mundo.
- **A convocação de verdade:** uma lista de jogadores com nome, posição, forma e clube. A pressão da imprensa existe ("por que não chamou fulano?").
- **Jogos decisivos com plano e escolha no intervalo**, como no técnico de clube.
- **A mesa da seleção:** a federação, a imprensa, o craque insatisfeito, o veterano que quer a última Copa, o calendário com os clubes.
- **O peso do técnico** no resultado sobe para algo próximo do de um técnico de clube.

### 2.3 Salários
**O que está errado:**
- **O técnico de clube não tem fator de país** (`tecnico.ts:277-281`).
- **Os demais cargos de comissão** (auxiliar, preparador, treinador de goleiros) e **os técnicos de outros esportes** têm valor fixo (`ocupacoes.ts:138-146`, `:201`, `:424-426`).
- **Outros salários fora de escala:**
  - governador ganha menos que deputado estadual;
  - prefeito e vereador não variam com o tamanho da cidade;
  - o soldado ganha abaixo do salário mínimo;
  - ator reconhecido ganha 5 mil;
  - escritor e pesquisador ganham abaixo do nível;
  - árbitro é um cargo de degrau único.

**O que muda:**
- **Técnico de clube:**
  - recebe o fator de mercado da liga (o mesmo dos jogadores, mais suave);
  - o técnico de elite fica entre **15 e 40%** do salário do craque do mesmo clube.
- **Seleção:** o salário escala com o país.
- **Comissão técnica:** escala com a divisão e o tamanho do clube. Auxiliar de elite: cerca de 25 a 30% do técnico principal.
- **Técnico de outros esportes:** a mesma lógica, com base no salário dos jogadores daquele esporte.
- **Os outros salários fora de escala:**
  - os cargos políticos passam a seguir a hierarquia;
  - o prefeito escala com a cidade;
  - o soldado com o mínimo;
  - o ator reconhecido passa a ganhar por cachê;
  - o árbitro ganha uma escada (estadual → nacional → FIFA).
- **Teste novo:** verifica cada cargo contra a própria escada e contra o custo de vida.

---

## Fase 3 — Empresas que podem dar certo, cada uma do seu jeito

**Modelo:** Campo + Mesa (os assuntos do ano).

**O que está errado (equilíbrio):**
- **Negócio próprio:**
  - a clientela inicial é de 20 a 25;
  - com 50 de clientela, o dono tira menos que um empregado;
  - o custo cresce mais rápido que a margem;
  - 18 de 24 negócios fecham em até 5 anos.
- **Empresas de patrimônio** (`empresas.ts`):
  - o imposto de 3% sobre o faturamento é cobrado mesmo no prejuízo;
  - a qualidade cai 1,5 por ano;
  - o golpe do concorrente tira de 8 a 18 pontos;
  - o gerente contratado vem por padrão e custa muito;
  - mediana de retorno: 0,13 a 0,63 vezes o capital no modo passivo.

**O que está errado (identidade):** os 15 negócios e os 10 grandes setores são o mesmo molde com outros números. Só `setores.ts` (VIDA 12.2) tem mecânica própria por setor, e mesmo assim só para alguns.

**O que muda (equilíbrio):**
- **Negócio próprio:**
  - clientela inicial maior para quem tem experiência no ramo;
  - a retirada do dono fica competitiva com o salário a partir de uma clientela de cerca de 45;
  - crescer passa a ter **ganho de escala** de verdade (a margem cresce um pouco mais que o custo, quando a gestão é boa).
- **Empresas de patrimônio:**
  - o imposto sobre o faturamento entra só no regime certo (Simples) e não aparece no prejuízo de empresa grande;
  - a qualidade só cai sem investimento;
  - o golpe do concorrente vira uma **situação com resposta**, e não uma perda seca;
  - o dono pode **gerir pessoalmente** (sem o custo do gerente).
- **Falência:** o caminho até ela fica visível, com sinais e escolhas ("cortar, vender parte, pegar empréstimo, fechar com dignidade").

**O que muda (identidade, cada tipo com coisas próprias):**
- **Motor do ramo para os 15 negócios**, no molde de `setores.ts`. Cada ramo ganha:
  1. um **indicador próprio** (a agenda do salão, a fila da oficina, a nota no app da lanchonete, as obras em andamento da empreiteira, a carteira de clientes da contabilidade);
  2. um **modelo de receita próprio** (por serviço, por pedido, por contrato, por mensalidade);
  3. de 3 a 5 **ações do ramo**;
  4. de 8 a 12 **situações do ramo**, com memória (0.1).
- **Os 10 grandes setores ganham o mesmo tratamento:**
  - montadora: lançamento de modelo e recall;
  - banco: inadimplência e regulação;
  - aérea: rotas, combustível e acidente;
  - construtora: lançamento, distrato e embargo;
  - os demais setores, no mesmo espírito.
- **Calendário anual da empresa** com vagas variáveis (0.3), deixando de ser o mesmo todo ano.

**Medida (simulação):**

| Modo | Sobrevivência em 5 anos | Retorno |
|---|---|---|
| Dono bom e presente | 60 a 70% | mediana acima de 1,3 vezes o capital |
| Passivo | ~40% | — |

---

## Fase 4 — Política: partido por dentro e pasta do governo

**Modelo:** Escada + Grupo (o partido por dentro) e Mesa (os casos da pasta).

**O que está errado:**
- **Quase todas as ações de partido exigem ter *fundado* um partido** (`partido41.ts:149`). Um filiado só tem "Disputar o próximo cargo". Nem um presidente nacional escolhe candidatos, divide o fundo partidário ou fecha coligação.
- **A pasta não muda nada:** ministro da Saúde e secretário municipal de Esportes têm os mesmos 3 botões e 5 crises (`poder41.ts:54`, `:117`).

**O que muda:**
- **Partido por dentro (Grupo):**
  - **as alas do partido**, com líder de nome, tamanho e apoio a você;
  - **ações por degrau da direção:**
    - militante: panfletar, organizar núcleo, formar base;
    - secretário: organizar diretório, filiar gente;
    - tesoureiro: dividir o fundo;
    - presidente: escolher candidatos, fechar coligação, expulsar, fazer acordo com outro partido;
  - **convenção com campanha**, e não um sorteio de nível;
  - **situações do partido** com memória: racha, denúncia contra correligionário, troca de legenda em massa, fundo eleitoral disputado.
- **As mesmas ações valem em partido existente**, não só no fundado.
- **Pasta do governo (Mesa):**
  - cada uma das 14 pastas ganha de 3 a 4 **ações próprias**:
    - Saúde: campanha de vacinação, mutirão de cirurgias;
    - Educação: programa de alfabetização, concurso de professores;
    - Fazenda: corte, imposto, renegociação;
    - Segurança: operação, concurso de polícia;
    - as outras pastas, na mesma linha;
  - de 6 a 10 **casos por pasta**, que mudam com o nível (municipal, estadual, federal) e a época;
  - **escolher a equipe**: o secretário executivo e indicações;
  - **audiência no Congresso ou na Câmara**;
  - crises por pasta com memória (0.1), não as 5 genéricas.
- **Também:**
  - as crises do vereador e do deputado: de 3 tipos para cerca de 12;
  - os casos do STF passam a ter memória;
  - tudo isso dentro do painel da política (0.4).

---

## Fase 5 — Variedade nas relações e nos grupos

**Modelo:** Laço (relações) e Grupo (torcida).

### 5.1 O laço (relações)
**O que está errado:**
- **A fase da relação só aparece na tela:** não muda nenhuma ação.
- **Os pedidos são poucos:** 17 no total, e o parceiro casado com filhos fica só com "mais tempo juntos".
- **Os gestos de data são sempre os mesmos 3.**
- **Não há ação que o jogador possa começar.**
- **A aba "Agora" sugere sempre a mesma lista** (`interacoes.ts:1725`).

**O que muda:**
- **Ações que o jogador começa, por fase da relação:**
  - conhecer: chamar para sair, apresentar aos amigos;
  - namoro: viajar junto, conhecer a família;
  - rotina: quebrar a rotina, planejar algo a dois;
  - crise: conversar sério, terapia de casal, dar um tempo;
  - reconciliação: renovar os votos, recomeçar em outro lugar.
- **Pedidos da outra pessoa:**
  - de 15 a 20 por tipo de laço;
  - dependem da fase, da idade, da personalidade e da época;
  - têm memória.
- **Gestos nas datas** que mudam com a pessoa (o que ela gosta, quanto vocês têm) e com a fase.
- **Situações do laço com memória:**
  - o ciúme, a sogra, a proposta de emprego em outra cidade, a dívida escondida, a doença do sogro;
  - as que ficam sem resolver **voltam** depois.
- **Pais, irmãos, amigos e filho adulto:** pedidos e ações próprios na mesma escala.
- **A aba "Agora" passa a ler a fase do laço.**

### 5.2 Torcida organizada
**O que está errado:**
- **Um membro comum de hoje tem só de 10 a 14 situações possíveis.**
- **Com 3 por ano, cada uma volta a cada 3 ou 4 anos**, com o texto igual.
- **O menu da torcida do atleta tem 6 botões fixos** (`torcida42.ts:150`).

**O que muda:**
- **Mais situações:** de 46 para cerca de 100, com **mais da metade liberada para o membro comum**.
- **Variação:** molde de texto (0.2) e memória (0.1).
- **Unicidade:** situações "uma vez na vida" para os marcos.
- **Arcos de vários anos:**
  - a rixa com uma torcida rival que escala;
  - o processo depois da briga;
  - o amigo da arquibancada que some.
- **Menu da torcida do atleta** que muda com a fase: ídolo, contestado, recém-chegado, o que voltou.

### 5.3 Os demais pools pequenos
Expansão com memória, na ordem da auditoria:
1. **Mesa das e-sports:** de 7 para cerca de 25.
2. **Fazenda:** de 6 para cerca de 20.
3. **Mesa do atleta e do artista:** mais modelos para perfis com poucas opções (escritor, lutador).
4. **Mesa do técnico, da política e do dono.**
5. **Ofício.**
6. **Histórico da presidência.**
7. **Velhice.**
8. **Fama na rua.** Deixa de ser `repetir: 0` e passa a ter espera.

---

## Fase 6 — Artes: cada carreira única, e o diretor de cinema

**Modelo:** Temporada + Projeto (a obra).

**O que está errado:**
- **Dança e escrita são o molde da VIDA 42 só com outros dados.**
- **Músico de orquestra e produtor musical recebem o ciclo de artista de palco** (show de lançamento, álbum).
- **Sete profissões visuais não têm ciclo nenhum:** designer, diretor de arte, ilustrador, tatuador, fotógrafo, produtor audiovisual e artesão.

**O que muda:**
- **Dança:**
  - o corpo como ferramenta: a lesão encerra a carreira cedo;
  - companhia × independente;
  - temporadas de espetáculo e turnê;
  - a transição para coreógrafo.
- **Escrita:**
  - manuscrito → agente ou editora → recusas → lançamento → vendas e prêmios → adaptação;
  - bloqueio criativo;
  - as ligações com a fama do autor.
- **Orquestra:**
  - concurso para a vaga;
  - naipe → spalla → maestro;
  - temporada de concertos;
  - turnê internacional.
- **Produtor musical:** produz artistas NPC, que podem estourar ou fracassar, e recebe crédito e royalties.
- **Profissões visuais:** um ciclo de **portfólio** (encomendas, clientes, exposição ou estúdio próprio), com casos próprios de cada uma.

**Carreira nova: diretor de cinema**
- **Modelo:** Temporada + Projeto.
- **As etapas do filme**, cada uma com escolha, custo e risco:
  1. roteiro (próprio ou adaptado);
  2. captação (edital, Ancine e lei de incentivo, produtora, streaming), de acordo com a época e o país;
  3. elenco (atores NPC, ou o jogador ator, que passa a ser escalado);
  4. filmagem (atraso, orçamento estourado, briga no set);
  5. montagem;
  6. festival ou lançamento (bilheteria, crítica, prêmios).
- **A escada:**
  - curta;
  - assistente de direção;
  - primeiro longa;
  - diretor estabelecido;
  - autor reconhecido ou diretor de blockbuster.
- **Reaproveita:**
  - `producoes.ts` (os títulos e os prêmios);
  - `audiovisual.ts` (o elenco e os contratos);
  - o convite para dirigir que hoje existe para o ator (`situacoes.ts:1804`), que vira a porta de entrada.
- **Ligações:** fama, redes e os atores com quem o jogador trabalhou, que lembram dele.

---

## Fase 7 — Carreiras novas: astronauta, carnaval, bicheiro

### 7.1 Astronauta
**Modelo:** Escada + Projeto (a missão).

- **Entradas:**
  - piloto militar (a Aeronáutica que já existe em `farda403`);
  - cientista ou engenheiro, pela academia ou pesquisa.
- **Depende de época e país:**
  - não existe antes de 1961;
  - brasileiro só com cooperação internacional;
  - EUA e Rússia com programa próprio;
  - agências como ESA, JAXA e CNSA a partir das datas reais.
  - Antes da implementação, registrar as fontes, como pede o Manual.
- **A escada:**
  - candidato;
  - seleção da agência, muito concorrida;
  - treinamento;
  - astronauta qualificado;
  - especialista de missão ou comandante;
  - chefe de astronautas.
- **A missão (Projeto):**
  - preparação;
  - lançamento;
  - o tempo em órbita;
  - caminhada espacial;
  - retorno.
  - O risco é dito em cada etapa.
- **Situações:**
  - a missão cancelada;
  - o acidente com colegas;
  - a família durante a missão;
  - a fama depois do voo, que entra no alcance mundial da Fase 1.
- **Um detalhe técnico:** evitar o id `astronauta_lunar`, já usado em um teste como ocupação desconhecida.

### 7.2 Carnaval (escola de samba)
**Modelo:** Grupo + Temporada (o ciclo do carnaval) e Escada (os cargos).

- **Base:** a torcida organizada (`torcida41`/`torcida51`), que já tem alas, eleição, rivais e uma ponte com a bateria.
- **Os cargos:**
  - componente de ala;
  - passista;
  - ritmista → mestre de bateria;
  - puxador de samba;
  - mestre-sala ou porta-bandeira;
  - compositor (disputa de samba-enredo);
  - carnavalesco;
  - presidente da escola.
- **O ciclo do ano:**
  - escolha do enredo;
  - disputa de samba;
  - barracão (dinheiro, atraso, incêndio);
  - ensaios técnicos;
  - **o desfile**, com escolhas na avenida;
  - **a apuração**, nota por quesito;
  - acesso ou rebaixamento entre os grupos.
- **Situações:**
  - o patrono;
  - a rival de bairro;
  - a homenagem polêmica;
  - o enredo patrocinado;
  - a ponte com o bicheiro.
- **Abrangência:** começa pelo Rio e por São Paulo. Outras cidades ficam como opção.

### 7.3 Bicheiro e jogo do bicho
**Modelo:** Projeto (as jogadas) + Grupo (a cúpula) e Escada.

- **O que já existe:** a carreira existe em `crime40` (apontador → gerente de banca → banqueiro → cúpula), mas é totalmente genérica.
- **O que muda:**
  - **as bancas como território:** pontos de aposta, apontadores com nome e o resultado do dia;
  - **a economia própria:** arrecadação, prêmios pagos e a "banca quebrar" num milhar muito jogado;
  - **a proteção:** polícia, políticos e a ligação com escola de samba (o patrono, ligado à 7.2) e com o futebol;
  - **a cúpula:** divisão de território, guerra de sucessão e acordos;
  - **marcos históricos:** a proibição (1946), as operações e as CPIs.
- **Apostar no bicho como jogador comum:** uma nova modalidade em `apostas.ts`, com os grupos e os animais, dezena, centena e milhar, e o resultado sorteado.

---

## Fase 8 — Cargos vazios ou rasos (geral)

**O problema:** a auditoria classificou cada ocupação como profunda, rasa ou vazia.

**Os vazios e rasos que devem ganhar ações e situações próprias:**
- **árbitro:** a escada do estadual à FIFA, a partida polêmica, o VAR e a pressão;
- **técnico principal de basquete, vôlei, natação, atletismo, luta e futsal:** hoje tem menos ações que o próprio auxiliar;
- **saúde sem módulo:** nutrição, fisioterapia, farmácia, radiologia, agente de saúde, veterinária e odontologia;
- **arquitetura;**
- **servidor público genérico;**
- **professor livre.**

**Os que não são jogáveis e podem virar carreira depois, em uma versão própria:** juiz, promotor, defensor, reitor, sindicalista, empresário de atletas e diretor de hospital.

**O que muda:**
- **Um registro único** que liga cada trilha a um módulo de ofício e a uma trajetória de situações.
- **Um teste** que falha quando uma ocupação não tem nem um nem outro.

---

## Fase 9 — Veículos

**Modelo:** Campo (a garagem é algo que se cuida).

**O que está errado:**
- **Cada veículo tem de 10 a 35% de chance de quebrar por ano**, e o termo da idade cresce sem limite (`veiculos.ts:199`).
- **Revisão e conserto são por veículo e por clique.**
- **O seguro só cobra:** não paga conserto.
- **Não há garantia, mecânico nem plano de manutenção.**

**O que muda:**
- **"Consertar todos" e "Revisar todos"**, com o custo total mostrado antes de confirmar.
- **Plano de manutenção anual:**
  - um valor fixo por ano;
  - revisão automática de todos;
  - chance de quebra menor;
  - desgaste mais lento.
- **Mecânico particular ou motorista**, para quem tem muitos veículos ou é rico: cuida de tudo e fica como custo mensal.
- **Garantia de carro novo:** 3 anos com chance de quebra menor e conserto pago.
- **Seguro que cobre:** conserto pago com franquia nos problemas graves.
- **Teto no termo da idade.** A garagem coberta reduz o desgaste.
- **Tudo dentro da vitrine da garagem** (0.4).

---

## Ordem sugerida de entrega

Cada entrega é uma versão publicável, com testes, notas da versão e relatório, como nas anteriores.

| Entrega | Conteúdo | Por quê nesta ordem |
|---|---|---|
| **53.0** | Fase 0 (memória, textos, botões dentro dos painéis, simulação) + Fase 9 (veículos) + salários (2.3) | Melhora o jogo todo de uma vez e dá o termômetro para as próximas |
| **53.1** | Fase 1 (fama e redes) + Fase 2.1 (futebol mais difícil) | As duas mexem no mesmo jogador e se calibram juntas |
| **53.2** | Fase 2.2 (técnico de seleção) + Fase 4 (política por dentro) | Dois caminhos de "cargo" que hoje não têm o que fazer |
| **53.3** | Fase 3 (empresas) | Grande e isolada |
| **53.4** | Fase 5 (laço, torcida, pools pequenos) | Muito conteúdo, mas apoiado na memória da 53.0 |
| **53.5** | Fase 6 (artes + diretor de cinema) | |
| **53.6** | Fase 7 (astronauta, carnaval, bicheiro e jogo do bicho) | |
| **53.7** | Fase 8 (cargos vazios) | |

---

## Decisões do dono do jogo (13/12/2026)

1. **Ordem:** aprovada. **Tudo é feito e publicado no site de uma vez só**, como uma única versão (VIDA 53), em vez de entregas separadas.
2. **Futebol:** 15 a 20% de convocados fica difícil demais. **O alvo passa a ser 30 a 35% de convocados** entre quem tenta de propósito (hoje são 49%). Títulos continentais ficam possíveis, mas não automáticos. A simulação confere que não fica frustrante.
3. **Seguidores:** a escala proposta está aprovada.
4. **Bicheiro:** fica no mesmo tom do resto do crime. **Não existe aposta no jogo do bicho para o jogador comum:** a parte de `apostas.ts` sai da Fase 7.3.
5. **Carnaval:** só Rio e São Paulo na primeira versão.
6. **Empresas:** a meta de 60 a 70% de sobrevivência em 5 anos para o dono bom está aprovada.

## Quanto conteúdo novo entra

Cerca de **1.000 situações novas**:

| De onde vêm | Aproximado |
|---|---|
| Empresas (25 ramos e setores × 8 a 12 situações cada) | ~250 |
| Pastas do governo, partido e crises de mandato | ~140 |
| Artes e diretor de cinema | ~130 |
| Cargos vazios | ~100 |
| Mesas pequenas | ~90 |
| Laço | ~80 |
| Carreiras novas (astronauta, carnaval, bicheiro) | ~70 |
| Torcida | ~55 |
| Redes, fama e técnico de seleção | ~35 |

Além disso, de 3 a 6 versões de texto por resultado, e a memória única da Fase 0.1.

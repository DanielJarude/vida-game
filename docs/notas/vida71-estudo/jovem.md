# Estudo: adolescência e intercâmbio (caminhos a partir de `src/motor/`)

## 1. Adolescência
**Já existe**
- A turma da infância: `v70/infancia70.ts`. Aos 13, `fimDaInfancia` (chamada em `anoDaInfancia70`) fecha a turma; até dois com proximidade 55+ viram amigos. As marcas voltam na vida adulta (`voltas`), no máximo uma a cada 48 meses.
- A Travessia pronta: `v44/travessia/travessia44.ts` (`registrarTipoTrav44`, `montarAno44`, `decidirTrav44`, `fecharAnoTrav44`, `sair44`). Tipos de hoje: faculdade, velhice, crise (`v44/tipos44.ts:120`). O grupo dela (`membro44`) é só nome e relação, sem `Pessoa`.
- Cartas soltas que tratam dos mesmos assuntos:
  - festa e hora: `conteudo/acontecimentos10.ts:172` (ado10_festa), `acontecimentos30Vida.ts:251` (ado30_primeira_festa) e `:285` (ado30_hora), `adolescencia.ts:33` (ado_festa) e `:78` (ado_briga_pais);
  - banda: `acontecimentos1241.ts:67` (ado1241_banda, fato `banda_adolescencia`, que nada mais lê) e `acontecimentos52.ts:326` (v52_banda_garagem);
  - namoro e cola: `acontecimentos52.ts:375` e `:400`; prova: `vivida.ts:52`; rival: `adolescencia.ts:118`.
- Amor: `conteudo/sistemicos.ts:135` (rom_alguem_especial, desde os 13) e `:194` (pedido de namoro, desde os 14), com `romance.estagio` no vínculo.
- Fim do médio: `sistemicos.ts:357` (garantido) e a frase da formatura em `sistemas/composicao.ts:51`.
- Para o filho, a Criação já tem confiança e autonomia (`v44/tipos44.ts:16-18`). Para a própria pessoa, há só proximidade, confiança e tensão no vínculo com os pais.

**Falta**: turma que atravessa os anos, confiança com consequência, mentira que fica pendente, ensaio que muda o festival, formatura com quem ficou.

**Modelo**: Travessia + Grupo. Os pais entram como Laço. Sem nota na tela: a confiança aparece como hora de voltar.

**Estado novo** `v.jovem71?`: `{ desde, turma: {id, jeito, toca}[], conf, mentiras: {id, t, sabe: pessoaId}[], banda?: {lugares, musica, pronta, nome}, gosta?: {id, passo, gestos}, briga?: [id, id], feitas[], marcas[], fim? }`. Turma com `Pessoa` de verdade, como em `juntarTurma`: primeiro quem veio da infância, depois `P.genteDe('escola')`, depois gente nova.

**Onde mora**: Semana · Hobbies, na parte que hoje é "Brincar" (`ui/jogo/Tempo.tsx:389`); dos 13 aos 17 ela vira "Turma". Porta em `sistemas/portas70.ts` (`portaInfancia70` vai até os 12). Aviso na Agenda quando houver decisão.

**Tempo**: o jogo anda de ano em ano; a prévia mostra oito semanas de UM ano. Proposta: o festival acontece uma vez (aos 15 ou 16), jogado dentro do ano sem passar o tempo, como as paradas da viagem 70. Nos outros anos, duas situações e uma tarde. A formatura vem com `esc_fim_do_medio`.

**Ligações**: `caminhos.frentes.musica` (ensaio treina), `educacao.basica.desempenho` (estudar e prova), `romance` (o namoro usa o estágio que existe), `marcas` da infância (quem "assume o que faz" pode ter opção própria), Livro da vida (`v70/livro70.ts:62`, capítulo da infância, ganha o da adolescência), lista de desejos (`v70/dadosLista70.ts:30`).

**Época e país**: banda elétrica só de ~1960 em diante; antes, coral, fanfarra ou regional. Telefone, foto em filme e "lista de músicas" mudam com o ano (fita, disco, lista). Escola mista, idade de sair e série variam por país: usar `mundo` e `rotuloSerie`. Quem não está na escola (trabalha, largou, área rural) precisa da turma sem escola: rua ou trabalho, sem festival. Amor segue a orientação da pessoa e fica no bilhete e na mão dada.

**Riscos**
- Contar duas vezes: enquanto `jovem71` existir, silenciar as cartas listadas acima (sem apagar, por causa dos saves).
- Romance em dobro: a prévia não pode criar um segundo namoro; o último passo chama o estágio normal.
- Saves com pessoa de 13 a 17: a turma começa no ano em que estiver; adultos nunca veem a tela.
- Sucessão: apagar em `sistemas/legado70.ts:46` (`passarA70`) ou no equivalente da 71. Quem continua a vida com 13 a 17 começa a própria turma.
- Ano passado sem jogar: situações se resolvem sozinhas, sem marca e sem mentira criada pelo jogo.
- Mudança de cidade ou país: a turma fica; `turmaDe70` já filtra por município.

## 2. Intercâmbio
**Já existe: sete lugares que falam da mesma coisa, sem se conhecerem**
| Onde | O que faz |
|---|---|
| `conteudo/acontecimentos1241.ts:47` | seis meses, família paga ou bolsa; fato `fez_intercambio` (nada mais lê) |
| `conteudo/acontecimentos52.ts:344` | uma frase, sem escolha |
| `v56/familia/berco56.ts:170` | famílias abastadas, 15 e 16 anos; reserva −90 mil; fato próprio |
| `v44/travessia/faculdade44.ts:93` | um semestre na faculdade, de 1988 em diante |
| `conteudo/acontecimentos59.ts:143` | mandar o filho: um semestre, um ano ou não |
| `v65/vontades65.ts:289` | o filho passou na seleção (o texto mais perto da ideia) |
| `v54/criacao/criacao54.ts:271` | a viagem da escola: um mês |

(E uma menção solta: `sistemas/origem.ts:476`.) Uma vida pode hoje fazer intercâmbio duas ou três vezes e mandar o mesmo filho duas.

- **Língua**: `v.mundo.idiomas` guarda as faladas (`tipos.ts:4547`); `linguasDaPessoa` em `mundo/vida.ts:50`. É sim ou não, sem grau. O texto do intercâmbio diz que voltou falando, mas `idiomas` não muda. A frente `idiomas` é uma só, da língua estrangeira da escola (`dados/frentes.ts:98`), e liga o fato `fala_ingles` (`sistemas/rotinas.ts:317`).
- **Estar longe**: `sistemas/estrada70.ts` já bloqueia o que pede estar em casa e deixa passar mortes e nascimentos. Só olha `viagem70`.
- **Visto e destino fechado**: `v57/viagem/viagem57.ts:74` e `:145`. `v53/vistos53.ts` NÃO é visto de viagem: é a memória do que a vida já viu; serve para não repetir cenas.
- **Migrar** (`sistemas/migracao.ts:210`) troca moeda, casa e escola. Não serve: quem faz intercâmbio não se mudou.

**Falta**: a família de lá como gente, a língua aos poucos, a saudade, a volta.

**Modelo**: Travessia + Laço. No caso do filho, Criação ("soltar").

**Estado novo** `v.fora71?`: `{ atual?: {pais, cidade, familia: ids[], amigos: ids[], mala[], etapa, lingua, saudade, casa, regras[], feitos[]}, feitos: {pais, ano, como}[], filho?: {id, etapa, viu[], soma} }`. O grau da língua fica em `lingua` durante o ano; ao voltar com grau alto, entra em `mundo.idiomas`; com grau médio, soma na frente `idiomas` só se for a língua dela.

**A fala pela metade**: a frase é escrita uma vez, em português, e cada palavra leva um número (o quanto de língua pede). A tela cobre as que passam do grau de hoje. Serve para qualquer um dos 59 países sem traduzir nada. Se a pessoa já fala a língua, tudo aparece e a cena muda de graça: precisa de um segundo motivo (sotaque, gíria). Leitor de tela ouve "palavra que você não entendeu". A mesma peça pode servir depois à mudança de país.

**Onde mora**: Carreira · Formação (seleção, ida e o ano). Durante o ano, a Agenda abre nele. Mandar um filho: a página do filho em Pessoas · Família. Na prévia os dois estão juntos só para ver.

**Época e país**: ida própria a partir de ~1950 (programas de família anfitriã são do pós-guerra: suposição a conferir em fonte). Antes, internato ou casa de parente. Carta até os anos 80, telefone caro até os 90, vídeo de ~2008 em diante: a parte do filho vira carta, e o que se repara é a letra, o selo, o que falta. Respeitar país fechado, guerra e visto. Destinos por língua e distância, sem ser o próprio país. Ano escolar muda de hemisfério (sai em agosto ou em janeiro). Neve só onde neva.

**Riscos**
- Oferta dupla: uma regra só, `podeIntercambio71`, lida pelos sete lugares; quem tiver `fez_intercambio` ou `berco56_intercambio` já foi.
- Dupla cobrança: hoje a família, a reserva e a conta pagam em lugares diferentes. Um pagador, dito antes; adolescente nunca paga da própria conta.
- Escola: o ano fora conta como ano feito; não chamar `trocarDeSistemaEscolar`, que tira 14 do desempenho e abre histórico.
- Rotinas, trabalho de aprendiz, clube e namoro esperam: estender `estrada70` em vez de criar outro bloqueio.
- Turma da 71: o ano fora tira a pessoa do festival; a proximidade cai sem punição dobrada com a saudade.
- Morte na família durante o ano: precisa chegar por telefone e permitir voltar.
- Pessoas criadas lá: no máximo cinco, para o save não crescer. Barba: `Retrato.tsx:416` já mostra a barba do adulto aos 16.
- Sucessão: apagar `atual`; se quem morre tem filho fora, o filho volta. Ano sem jogar: cinco etapas resolvidas em texto, sempre com volta em junho.

## Para decidir com o usuário
1. Festival: uma vez na adolescência (proposta) ou todo ano?
2. O intercâmbio do jogo passa a ser um só, e as versões curtas viram portas para ele (proposta), ou as antigas continuam ao lado?
3. A fala pela metade vale também para quem se muda de país adulto? (Proposta: fica para uma próxima.)

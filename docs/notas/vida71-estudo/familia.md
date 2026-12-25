# Estudo do código: Duas casas (3) e O desastre de perto (13)
Caminhos relativos a `src/motor`. "Suposição" marca o que não foi conferido no código.

## 3. Duas casas (Laço, com apoio da Criação)
**O que já existe**
- `sistemas/romance.ts:398` `dividirVida`: na separação, o filho menor fica com quem pode gestar. Se não for você, perde `convivio: 'casa'`, muda de município e ganha `fatos.guarda_outro_<id>`. Por filho, tudo ou nada.
- `v57/casal/casal57.ts:59, 345-440, 485-497`: `casal57.guarda = {ex, t}` nasce na virada do ano. É uma decisão só: deixar, pedir na Justiça (R$ 9.000, chance em `chanceDaGuarda`) ou ceder. Some sozinha em 36 meses. **Será substituída.**
- Pensão: paga em `sistemas/dinheiro.ts:310-316` (15% da renda por filho, piso de 30% do mínimo, teto de 45%) e recebida em `:175` (`pensaoRecebida`). O mês na estrada tem conta própria em `:226`. A decisão da 57 repete a fórmula em `pensaoPorFilho`.
- Partilha: `sistemas/partilha.ts:90` (plano), `:142` (resumo), `:230` (aplica). Fica como está.
- Criação: `v44/criacao/criacao44.ts:362` dá dois marcos por ano a quem mora junto e um a quem não mora. `sistemas/filhos.ts:225` calcula presença e proximidade pelo mesmo sim ou não.
- O filho já sente a separação: `romance.ts:386` grava `aperto = {tipo:'separacao'}` entre 6 e 24 anos.
- O ex pode namorar, juntar e casar: `v19/npcs/vidas19.ts:590-615` (`npc19.uniao`, `parceiroId`).
- Tradições: `v69/tradicoes69.ts:56` `aMesa69` diz quem está à mesa.
- `enteado`, `padrasto` e `madrasta` existem em `tipos.ts:431-434`, no save, nas leituras e na sucessão (`sucessao.ts:1061`), mas **não achei nenhum lugar que crie um `enteado`** durante a vida. O filho que o par traz não existe hoje.

**O que falta**: a semana dividida, o ex com vontades sobre os filhos, o acordo e as datas, os pares novos em contato com as crianças, os enteados.

**Estado novo**: `Vida.casas71?: { ex; desde; semana: Record<filhoId, ('m'|'r')[]>; origem: 'acordo'|'juiz'|'costume'; dinheiro: 'deposito'|'dividido'|'folha'; tom; datas; caso?; vistos; fim? }[]`, uma por ex com filho menor. O enteado é `Pessoa` com vínculo `enteado` e `genitores` do par.

**Onde mora**: Pessoas › Família, bloco "Duas casas" (só com filho menor de um ex vivo). Atalhos na ficha do ex e na do filho; a pendência entra na fila pelo `ESPERAS58` já usado em `casal57.ts:544`.

**Ligações**
- Presença proporcional às noites em `filhos.ts:225` e nos marcos da Criação. O `convivio: 'casa'` fica com quem tem mais noites, para não mexer em quartos (`imoveis.ts:175`), domicílio e mudança.
- Pensão calculada num lugar só, lida pelos dois pontos de `dinheiro.ts` e pela tela.
- O fim do arco grava lembrança no filho e pesa em "quem virou" aos 18.

**Época e país**: `eras/base/leis.ts:36` já tem o texto do divórcio (desquite antes de 1977) e `regraVigente('divorcio')` para outros países. Suposição: guarda dividida como regra só nas últimas décadas; antes, a semana começa com um dia de visita e o juiz concede menos. Precisa de fonte por país.

**Riscos**
- Pensão em dobro se a regra antiga e a nova valerem juntas; `guarda` da 57 e `casas71` abertas ao mesmo tempo.
- Save antigo: criar `casas71` a partir de `convivio` e `guarda_outro_`, sem abrir decisão velha.
- Mudança de cidade ou país, prisão e a grande viagem precisam suspender a semana. Morte do ex encerra.
- Sucessão: quem continua como o filho tem as duas casas do outro lado. Proposta: encerrar com uma linha na biografia.
- Modo rápido: o que não se decide segue o costume, com texto.
- Dois ex com filhos: uma semana para cada, sem somar as cenas do ano.

**Decidir com o usuário**: o par novo pode chegar com filho (primeiro enteado do jogo)? O juiz pode impor a semana contra a sua vontade?

## 13. O desastre de perto (Travessia)
**O que já existe**
- `v14/mundo/mundo14.ts` (`futuro`): depois do último ano histórico, 6% ao ano de desastre no país e 35% desses na região de casa. Perigos por país em `dados14/mundo/catalogo.ts:138` (`PERIGOS_DO_PAIS`), textos em `TEXTO_PERIGO`.
- `mundo14.ts:334`: o desastre na região dá +5 de estresse e um conserto de cerca de R$ 1.200 vezes o custo local, limitado ao que há na conta. **É o efeito a substituir quando a travessia acontecer.**
- Desastre histórico entra por outro caminho, `eras/ano.ts:185-198` e `eras/v3/anoPais.ts:216` (ex.: enchentes no RS, 2024, `eras/dados/acontecimentosBR.ts:123`). Esses caminhos não passam pelo conserto da linha 334: até 2025 o desastre histórico não custa nada à casa (`ANO_FUTURO14` = 2026, `mundo14.ts:42`).
- Frases soltas que falam de água em casa sem ligação com o mundo: `conteudo/infancia.ts:349` (`inf_enchente`, 3 a 70 anos, cobra cerca de R$ 2.500) e `conteudo/acontecimentos52.ts:169`.
- `v18/rural/fazenda18.ts:261` já lê o desastre da região para a safra.
- Imóvel tem `estado`, `problema`, `historia` (`tipos.ts:1317`); coisas têm `estado`, `local`, `comodo` (`:1434`); objetos de família têm donos e o que viram (`v69/reliquias69.ts:21`).
- Seguro: só de veículo (`v66/dinheiro/seguro66.ts`). A busca por seguro de casa não achou nada.

**O que falta**: a noite em etapas, o que salvar, a vizinha, o abrigo, o seguro da casa, a obra, a rua depois e a volta do rio.

**Estado novo**: `Vida.desastre71?: { evento; perigo; fase; relogio; salvos; perdidos; vizinho?; abrigo; obra?; rua?; medo }` e `passados[]`. No imóvel, `seguro71?` e `elevada71?`; a marca da água fica no desenho da casa.

**Onde mora**: abre pelo Hoje quando o mundo registra desastre na região e a casa é atingida. Depois fica em Vida › Casa até a obra acabar. O seguro da casa entra em Vida › Casa, no imóvel, e em Dinheiro.

**Ligações**: itens reais da casa e as relíquias da pessoa (não uma lista fixa); quem mora junto e os bichos; um vizinho de verdade; `processarImoveis` para o valor; a biografia e o álbum.

**Época e país**: o perigo vem de `PERIGOS_DO_PAIS`. Enchente e furacão têm aviso e relógio; terremoto não tem aviso, e o jogo começa depois do tremor (quem procurar, voltar ou não para dentro). Rádio, sirene, auxílio e seguro dependem do ano: antes deles, vizinhos, igreja e parentes fazem esse papel. Datas por país precisam de fonte.

**Riscos**
- Cobrar o conserto do `mundo14` e a obra: a travessia precisa ocupar o lugar da linha 334. Tirar `inf_enchente` do ano em que houver travessia, e da fazenda não descontar a sede duas vezes.
- Frequência: com 6% x 35%, são cerca de 2% ao ano na região. Se toda ocorrência atingir a casa, uma vida longa teria uma ou duas. Proposta: no máximo uma travessia completa a cada 20 anos; as outras, em texto.
- Aluguel: a perda é das coisas, a obra é do dono. Quem mora com os pais joga a noite, sem a conta.
- Bem financiado, perdido ou vendido: manter a dívida coerente. Coisa perdida some da casa e do armário uma vez só.
- Criança como protagonista: as escolhas são de criança (o que pôr na mochila), sem dinheiro.
- Sucessão no meio da obra: o herdeiro recebe a casa no estado em que está. Modo rápido: resolver com texto e perda média, sem tirar relíquia sem perguntar.

**Decidir com o usuário**: alguém pode morrer no desastre? (na prévia, ninguém). Enchente primeiro e os outros perigos em versão curta, ou os seis completos? Desastre histórico conhecido também abre a travessia para quem morava lá?

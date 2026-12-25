# Estudo: posses (carro antigo e parque)

Caminhos a partir de `C:\Daniel\vida-game\src`. "Suposição" marca o que não foi confirmado no código.

## 10. Restaurar um carro antigo · Projeto em etapas (Manual §9, modelo 6)

**Já existe e será aproveitado**
- Classe `classico` (carro) em `motor/dados/bens.ts:131` e `moto_classica` em `motor/dados/motosClassicas1291.ts`. Só existem usados; o valor não deprecia, anda com o índice de clássicos e o estado (`motor/sistemas/mercado.ts:231` e `:247`; `motor/sistemas/veiculos.ts:81`).
- Bem `Veiculo` com `estado`, `historia`, `precoPago`, `parado`, `cor`, `mods` (`motor/tipos.ts:1264`).
- Garagem de colecionador, só em metrópole e capital (`mercado.ts:183`, `:201`).
- "Um colecionador bate à porta": oferta pelo clássico com estado 70 ou mais e dois anos de posse (`motor/conteudo/acontecimentos12.ts:25` e `:159`). O texto já cita um encontro de antigos, que não existe como lugar.
- Desenho: `montarPerfil` (`ui/ilustracao/carros.ts:44`) e `carro` (`:103`) devolvem peças com `marca` (lataria, vidro, farol, roda, cromado). A prévia usa esse gerador de verdade e tira ou troca peças pela marca. Entra no jogo sem desenho novo de carro.
- Negociação e test drive do usado: `motor/v69/carro69.ts` (modelo de conversa sobre preço e defeito).
- Objetos de família com donos e fatos: `motor/v69/reliquias69.ts` (o formato `donos` e `viu` serve para a ficha do carro).

**Será substituído**
- "Restaurar" de um clique: paga e o estado vira 94 (`veiculos.ts:320` custo, `:357` condição, `:411` efeito). Proposta: para carro e moto clássicos com estado abaixo de 60, o botão abre o projeto; acima disso, continua o serviço rápido.

**Falta**: carro parado para achar, estado por parte, peça original ou adaptada, quem trabalha, pintura escolhida, primeira partida, encontro com jurados, valor que dependa disso.

**Estado novo**: `Vida.restauro71?: { fase, bemId, origem, partes: { lataria, motor, eletrica, interior }, mao, pai, etiquetas, achado, gasto, tInicio }` (um por vez) e `Veiculo.restauro71?: { ano, original, nota, quem[], trofeu? }`, que fica no carro. A habilidade nas mãos deve virar a `manual` que já existe (usada por `mecanico` em `motor/dados/ocupacoes.ts:384`), sem número novo.

**Onde mora**: Vida, Patrimônio, Garagem (`ui/jogo/Patrimonio.tsx:85`, `:239`), como cartão no alto quando há projeto. Chega-se por: carro clássico em mau estado na Garagem; loja do colecionador; um acontecimento raro (celeiro, garagem de alguém, leilão).

**Ligações**: dinheiro (`vereditoDePagar`); pai ou mãe vivos e perto (vínculo sobe, e a conversa vira lembrança); par (reclamação aos seis sábados); filho; morte do pai no meio do projeto (texto e escolha próprios); mecânico de profissão trabalha melhor e mais depressa.

**Época e país**
- "Antigo" deve ser relativo: carro com 25 anos ou mais no ano da vida. Antes de uns 1930, a frente não aparece.
- Os modelos têm de vir de `motor/eras/base/veiculos.ts:23` e `veiculosMundo.ts`, com `epoca`. O jogo já usa marcas reais no catálogo; os nomes da prévia (Andorinha, Barão, Tropeira) são fictícios.
- Importar clássico já tem regra por país em `custoDeTrazer` (`veiculos.ts:300`). Moeda sempre pela conversão da vida.
- Encontro: antes dos anos 1960, melhor como desfile da cidade. Suposição histórica, a confirmar.

**Riscos**
- Contar duas vezes: o que se gasta não pode somar ao patrimônio; só `valorDeMercadoDoVeiculo` conta. O carro em obra vale pelo estado baixo.
- Dupla cobrança: em obra, `parado` precisa cortar combustível, seguro, quebra (`processarVeiculos`, `veiculos.ts:203`), plano e mecânico da casa (`garagem53`).
- "Consertar todos" e "Revisar todos" (`motor/v53/garagem53.ts:43`) devem pular o carro em obra.
- Vender, perder ou ter o carro bloqueado pela Justiça no meio: encerrar `restauro71` pelo `bemId`.
- Lucro certo: na prévia o valor cai com peça adaptada e nota baixa. No jogo, manter o índice de clássicos e a comissão de 12% (`veiculos.ts:423`).
- Sucessão: o inventário parte de `f.bens` (`motor/sistemas/sucessao.ts:104`). Conferir se `Veiculo.restauro71` e `historia` passam inteiros; projeto aberto deve passar a quem herda.
- Ritmo: a prévia anda por meses e o jogo fecha por ano. Proposta: três a quatro passos por ano, com o encontro no fim. No modo rápido (`motor/v57/rapido/rapido57.ts`), a obra fica parada e avisa uma vez.
- Saves antigos: campos opcionais, nada a migrar.

## 12. Parque de diversões seu · Campo (Manual §9, modelo 1)

**Já existe e será aproveitado**
- `Empresa` com caixa separado do seu, sócio, reputação, equipe, gestor e avaliação (`motor/tipos.ts:1720`); contas do ano em `contasDoAno` (`motor/sistemas/empresas.ts:318`), abertura em `:145` e `:191`, falência em `:471`, venda em `:524`.
- O zoológico é o parente mais próximo: recintos, visitantes, preço, bem-estar (`motor/dados/empresas.ts:114`; `motor/sistemas/setores.ts:111`, `:230`, `:251`, `:373`). O modelo de `setor.zoo` serve para `setor.parque71`.
- Mesa do dono com casos por família de ramo (`motor/v57/empresa/ramo57.ts`, `casosRamo57.ts`, `mesa57.ts:75`). Zoológico e museu são da família `cultura`.
- Paisagem desenhada só com o que existe na propriedade: `ui/v18/campo/Paisagem18.tsx`. A prévia segue a mesma regra, com lotes tocáveis.

**Não existe**: a busca por "parque de divers", "montanha-russa" no motor só achou um texto de viagem (`motor/dados57/destinos57.ts`). Nenhum negócio do jogo depende de disposição no terreno.

**Falta**: tipo de empresa, mapa, filas, desgaste por brinquedo, semanas da temporada, situações próprias (seis a dez por ano-tipo), desenhos (os onze da prévia podem ir direto).

**Estado novo**: `TipoEmpresa` ganha `'parque'` (`tipos.ts:1572`) e `Empresa.setor.parque71?: { linhas, itens: [{ id, t, x, y, d, fechado, lacrado }], preco, semana, hist, paradas }`. Tudo dentro da empresa, sem campo solto em `Vida`.

**Onde mora**: Carreira, Negócios. Chega-se por "abrir empresa" (já há catálogo) e, com sorte, por um parque antigo à venda. O tamanho inicial deve ser pequeno: o zoológico pede 22 milhões, e o parque da prévia começa com 330 mil.

**Ligações**: gestor (Rita é `gestao.quem === 'contratada'`); sócio; leilão e venda; férias da própria família no parque; carreira de mecânico ou engenharia ajuda na segurança; a frente do circo (8) pode se apresentar numa semana parada.

**Época e país**
- 1900 a 1920: carrossel a vapor, roda pequena, balanços. Montanha-russa de madeira em cidade grande. Bate-bate depois de uns 1930, trem fantasma idem. Suposição, a conferir com fonte antes de escrever.
- A alta temporada segue o hemisfério: dezembro a fevereiro no Sul, junho a agosto no Norte. Países sem calor forte trocam a onda de calor por frio e vento.
- Guerra, epidemia e racionamento fecham ou esvaziam (as eras já têm contexto por década).

**Riscos**
- Contar duas vezes: ou as cinco semanas formam a receita do ano, ou `contasDoAno` forma. Proposta: o parque entrega o público e o custo à `contasDoAno` por `efeitosDoSetor`, uma fonte só.
- Brinquedo comprado sai do caixa e entra em `ativos`; não pode entrar também em `avaliacao` por fora.
- Imposto e distribuição de lucro continuam na empresa; nada vai direto para a conta da pessoa.
- Segurança: parada, susto, lacre e multa. Sem acidente com ferido.
- Modo rápido e quem delega: sem mexer, a gerente roda a temporada com resultado médio e revisa o que está em "Precisa parar".
- Mudança de cidade e sucessão: usar `empresasNaMudanca` (`empresas.ts:697`) e a sucessão de empresas que já existe.
- `POR_TIPO` de `ramo57.ts` precisa do tipo novo, senão cai em `servico`. Conferir também telas com `switch` por tipo.

## Para decidir com o usuário
1. Restauro: vale também para moto clássica já na 71? (Proponho sim, com três partes em vez de quatro.)
2. Nomes: modelos reais do catálogo do jogo ou fictícios? (Proponho os reais que já existem.)
3. Parque: cinco semanas jogadas por ano ou só uma preparação anual, com as semanas resolvidas de uma vez? (Proponho a escolha na tela: jogar semana a semana ou deixar com a gerente.)
4. O parque pode falir e levar só o que é dele, como as outras empresas? (Proponho sim.)

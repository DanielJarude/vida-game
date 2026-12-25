# Estudo: chef, humor, circo (caminhos a partir de `vida-game/src/motor`)

## 5. Chef e restaurante
**Já existe**
- Cargos: `dados/ocupacoes.ts:267-273` (auxiliar, garçom, cozinheiro, chef, dono de lanchonete). Frente "cozinha": `dados/carreiras.ts:85`.
- Mesa do ofício: `v44/oficio/oficio48.ts:31-33` (família cozinha), casos em `:166-173` (sábado lotado, vigilância).
- Restaurante próprio: `dados/empresas.ts:71`; estado em `tipos.ts:1856` (conceito, culinária, ingredientes, fornecedor, chef, até três pratos, ambiente, atendimento, prestígio, nota).
- Contas do ramo: `sistemas/setores.ts:154` (cozinha), `:163` (nota), `:411` (ano), `:660-680` (decisões), `:839` (prato sorteado). Casos do dono: `v57/empresa/casosRamo57.ts:16-46`, só nas faixas pequena e média (`v57/empresa/mesa57.ts:75`).
- Distinção: `setores.ts:428` já põe a casa no "guia gastronômico" com prestígio 80. É uma frase, sem disputa.
- Tela do ramo: `ui/jogo/NegocioDoRamo.tsx:61`, chamada por `ui/jogo/Patrimonio.tsx:31`.
**Falta**: prato montado, equipe com nome além do chef, noite jogável, crítico, visita do guia.
**Modelo**: Mesa + Campo. **Estado**: `chef71?: { empresaId?, cardapio, equipe, noite?, critica?, guia, passado }`.
**Mora em**: Carreira › Negócios (dono); Carreira › Trabalho (chef empregado). A noite é a mesma; o empregado não vê aluguel nem define preço (proposta).
**Substitui**: o prato sorteado (`setores.ts:839`) pelo prato montado; a frase do guia (`:428`) pela visita.
**Ligações**: `notaDoRestaurante` lê o resultado das noites; vínculos (equipe); festa da 70 no salão; fama.
**Riscos**
- Dupla cobrança: a empresa já fecha receita, folha e insumo no ano. A noite deve mexer em nota, prestígio e movimento, com só os imprevistos no caixa. O extrato semanal da prévia vira leitura do ano, e não lançamento.
- Chef contado duas vezes: `x.chef` (salário em `setores.ts:269`) e a equipe nova. O chef vira um dos três.
- Saves antigos: `pratos: string[]` precisa continuar legível. Sucessão: a estrela fica com a casa; a equipe pode sair.
- Modo rápido (`v57/rapido/rapido57.ts:58`) e ano sem jogar: noite resolvida pela média do cardápio e da equipe.
**Época e país**: ingredientes por região e década; crítico em jornal, depois televisão e internet; o caso do aplicativo já tem `desde: 2016`. O guia fictício precisa de data por país (a definir).

## 7. Humor
**Já existe**
- Nenhuma ocupação de humorista em `dados/ocupacoes*.ts`. A palavra só aparece em famosos: `sistemas/redes.ts:232`, `v30/fama/rede30.ts:115`, `v15/celular/celular15.ts:390`.
- Molde de carreira nova: `dados/ocupacoes70.ts`, `v70/detetive70.ts`, `v53/registroOficios53.ts:28`, tela em `ui/jogo/Trabalho.tsx:275`.
- Frente "palco": `dados/carreiras.ts:136`. Renda por apresentação: `sistemas/palco.ts:96-121`; só música, teatro e dança (`:36`).
- Ciclo do artista: `v42/arte/arte42.ts:36,88,200`. Etapas de obra: `v42/arte/projeto42.ts`. Gravação e contrato: `sistemas/audiovisual.ts:106,230`.
**Falta**: tudo do ofício: repertório, plateia, ordem, desgaste da piada, preço em casa, processo cível por piada.
**Modelo**: Temporada + Escada. **Estado**: `humor71?: { caderno, lapidadas, vistas, licencas, temporada, rivais, especiais }`; a piada guarda só id e variáveis.
**Mora em**: Carreira › Trabalho. Entra pelo palco aberto (qualquer adulto; ideal também com teatro ou escrita praticados).
**Degraus propostos**: palco aberto → humorista da noite → humorista em turnê → nome do humor (`entrada: 'oportunidade'`).
**Ligações**: as piadas nascem da vida real (filho, mãe, parceria, trabalho, mudança), escolhidas pelos fatos que a vida tem; vínculos e mágoas (`sistemas/magoas.ts:31`); fama; reality da 70.
**Riscos**
- Pagar duas vezes: o cachê da noite, o salário da ocupação e `palco.ts` não podem somar. Fonte única: as datas do ano. O aviso de `palco.ts` sobre o ator (pago três ou quatro vezes) descreve esse defeito.
- Piada sobre quem morreu, se separou ou não existe: cada modelo precisa de condição, e o caderno revisa a lista a cada ano.
- Repetição: 19 piadas na prévia. Para uma carreira de 30 anos, estimo umas 120 com variações (estimativa minha).
- Processo: `sistemas/tribunal.ts` é criminal pelo que vi; o cível por piada seria caso próprio, resolvido na tela.
- Sucessão: o herdeiro recebe os especiais como lembrança, sem o caderno.
**Época e país**: até a televisão, circo, teatro de variedades e rádio (o pacote britânico já tem o music hall: `eras/paises/gb/pacote.ts:138`). O palco aberto em bar é recente (datar por país). Em país com censura, a piada ousada tem outro risco. Áudio, senha e grupo do prédio pedem `desde`.

## 8. Circo e mágica
**Já existe**
- Só lembrança de infância: `conteudo/primeiros.ts:37-41`. Nenhuma ocupação, trupe ou número de mágica.
- Aproveitável: lesão (`sistemas/lesoes.ts:51`, origem `'trabalho'` em `tipos.ts:753`), estrada (`v57/estrada/estrada57.ts:72`), a vida fora de casa na viagem da 70 (`v70/viagem70.ts`), grupo artístico (`arte42.ts:70,274`).
**Falta**: trupe com caixa comum, praças, lona, os dois números.
**Modelo**: Grupo + Temporada. **Estado**: `circo71?: { nome, lona, caixa, trupe, treino, rota, numero?, feitos }`.
**Mora em**: Carreira › Trabalho. Entrada: o circo passa na sua cidade e você pede para ir; ou nascer em família de circo (proposta).
**Ocupações propostas**: aprendiz de circo → artista de circo → dono do circo; mágico como saída própria (festa, teatro), com a mesma mecânica da caixa.
**Os dois números**: trapézio é parar ou arriscar mais (balanço, força, chance dita). A mágica é desviar olhares: doze pessoas, cinco lugares, quatro segredos em ordem que muda por praça.
**Ligações**: casa e família ficam para trás (como na viagem da 70); escola dos filhos; amor na trupe; humor (o palhaço vai ao palco aberto).
**Riscos**
- Caixa do circo separado do bolso; só a parte da pessoa entra no extrato.
- Moradia: quem viaja não pode seguir pagando nem morando na casa antiga (defeito aberto da viagem 70).
- Morte: sugiro que a queda nunca mate; vira lesão grave, com `lesionar`.
- Sucessão: o circo pode passar ao filho, como empresa. Modo rápido: três praças resolvidas pelo treino.
**Época e país**: 1900 a 1960 é o auge, com trem e carroça; caminhão depois; animais em cena até a proibição de cada lugar (pesquisar; proponho circo sem animais além da pomba, em qualquer época). Menor de idade só treina, com a família.

## Decidir com o usuário
1. Chef: a noite vale só para o dono ou também para o chef empregado?
2. Humor: as piadas podem usar nomes e fatos da vida do jogador?
3. Circo: a queda sem rede pode encerrar a carreira de vez? E pode matar?
4. Quantas noites, shows e praças jogáveis por ano: três, quatro e três na prévia; no jogo proponho no máximo duas de cada por ano, com o resto resumido.

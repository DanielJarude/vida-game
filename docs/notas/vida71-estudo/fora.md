# Estudo do código: fora (reality, Vidas Desafio, cópia de tudo)

Lido em 25/12/2026, só leitura. "Suposição" marca o que não foi visto no código.

## 13. Reality, formatos novos. Modelo: Temporada + Grupo
**Já existe**
- `motor/v70/reality70.ts`: inscrição, convite, temporada, propostas, quem fica na vida. Motor único: prova do líder, casa, berlinda, final.
- `motor/v70/dados/reality70dados.ts:5`: CINCO formatos, e três já são Maré Alta (ilha), Primeira Nota (música, desde 2003) e Fogo Baixo (cozinha, desde 2010). Mudam só o nome, as provas e algumas situações: a semana é a mesma da casa. A prévia usa esses nomes e troca o miolo dos três. Porta Trancada e Dois na Chuva ficam como estão.
- Porta: `sistemas/portas70.ts:31` (18 anos, 2001 em diante, fora de dez países, sem prisão). Telas: `ui/v70/Reality70.tsx`, em Carreira (`jogo/DivisoesCaminhos.tsx:173`) e em Você, Fama (`jogo/Voce.tsx:250`).
- Emprego (`empregoNoReality70`, linha 79), convite a artistas (`v42/mesa42.ts:453`) e propostas (linha 297): aproveitar inteiros.

**Falta**: três motores (relógio e jurados; recursos, tribos e conselho; curva da voz e público), dados de pratos, provas e músicas por país, mais casos por noite (a prévia tem 3 ou 4 por noite), três desenhos.

**Estado**: não mexer na forma de `Temporada70`. Campo `reality71?: { cozinha? | mata? | musica? }` com a temporada em curso; ao acabar, escrever em `reality70.passado`, `ficou` e `propostas`, para a fama e a biografia terem uma fonte só.
**Ligações**: habilidade `cozinha`, `musica`, `natacao`, `manual` pesa (`habilidade()`, já usada na linha 122); saúde e forma na ilha; chef (frente 5) recebe o 1º e o 2º lugar da cozinha; carreira artística (contrato) recebe os da música.
**Época e país**: datas do dado atual (2002, 2003, 2010). Pratos e músicas precisam de lista por país; sem lista, usar a base neutra. As datas são do jogo, não conferi em fonte.
**Riscos**
- Fama em dobro: `somarAoNome` só no fim, por um caminho só.
- Save com temporada antiga aberta em ilha, música ou cozinha: terminar no motor velho; só a próxima usa o novo.
- O ano que passa com temporada aberta: hoje há gancho que a termina sozinho (`reality70.ts:494`). O novo precisa do mesmo, e do modo rápido.
- Sucessão: apagar em `sistemas/legado70.ts:60`.
- Sorteio com `rngDe`, nunca `Math.random` (a prévia usa).
- Sorte gravada na vida, para recarregar não trocar o resultado.

**Medido na prévia** (jogador automático, no navegador, com os valores atuais): jogando bem, cozinha 24 vitórias em 60 (40%), ilha 37 em 90 (41%), música 22 em 60 (37%); ao acaso, em 30 de cada, cozinha 1, ilha 2, música 0. "Jogar bem" é uma estratégia fixa, não a melhor possível; medir de novo ao levar para o jogo.

**Imprevistos da cozinha**: um por noite, sorteado entre 3 ou 4 (14 ao todo). Dois têm condição: o do sal só com a Dirce no programa, o do creme não aparece com a costela.
**Decidir**: trocar o miolo dos três formatos (proposta) ou manter os antigos ao lado.

## 14. Vidas Desafio, segunda leva
**Já existe**
- Dados: `dados/desafios70.ts` (oito desafios a partir da linha 16, oito peças a partir da 39). Montagem: `v70/desafios70.ts`, vive ano a ano até a idade e põe a situação. Conferência: `sistemas/desafio70.ts` (`andamento70`, um caso por desafio), chamada a cada passo em `useVida.aplicar`.
- Prêmio: `registrarDesbloqueio70` (`save.ts:1548`) grava em `Estatisticas.desbloqueios`, no aparelho; `comPecas70` (`useVida.ts:45`) põe em `vida.exclusivos70`.
- Trava de venda, dois caminhos só: roupa em `eras/base/moda.ts:69` + `sistemas/lojas.ts:62 e 124`; veículo em `dados/bens.ts:330` + `sistemas/mercado.ts:338`. Desenho: `ui/ilustracao/exclusivos70.tsx`; roupa também precisa da peça no corpo (`ui/avatar/pecas.ts:214`).
- Textos com o número 8 fixo: `telas/Inicio.tsx:63`.

**As oito novas** (id: idade, peça): enderecos 15, casaco; junho 17, violão; galpao 24, carro; estrela 31, fogão; agua 38, carro anfíbio; patente 45, triciclo; verba 52, colar; parque 58, abajur.
**Falta**
- Quatro tipos novos de peça. Violão, fogão e abajur são `Coisa` (`dados/coisas.ts:26`, lojas `instrumentos` e `casa`): `lojas.ts:117` só barra coisa pela época (`motivoSemCoisa`, `eras/base/coisas.ts:89`); a trava por peça entra ali e em `produtosDaCategoria`. O colar é joia: definir se vai em `estilo.ts` (veste, recomendado) ou `colecionaveis.ts`. O triciclo é veículo de classe de moto; não vi classe de triciclo (escolher a mais próxima).
- Oito casos em `montar` e oito em `andamento70`. Cada objetivo tem de ser lido do estado das frentes novas, então esta parte entra DEPOIS delas.
- Escolher o espaço antes de começar: hoje começa por cima da vida do espaço em uso, só com uma nota (`Desafios70.tsx`). A prévia pergunta, e confirma quando já há vida.

**Diferença da prévia**: três decisões por vida resumem a história. No jogo, o desafio é a vida inteira, com o andamento no Hoje (`NoDesafio70.tsx`); a silhueta que ganha cor pode ir para essa faixa.
**Riscos**: `pecasValidas70` descarta id desconhecido, então um app antigo que ler estatística nova perde as peças novas (ver 15); sementes precisam ser testadas uma a uma; o herdeiro não continua (`sucessao.ts:958`); a conferência não vale em `dev57` e no "E se?" (`ramo69`); testes de catálogo quebram com peça nova (aconteceu na 70). Dificuldade "Fácil/Difícil" só vale depois de medida com jogador automático.
**Época e país**: as da 70 começam em 2026 no Brasil (`ANO_DO_DESAFIO70`); manter. "junho" depende do intercâmbio na Irlanda.

## 15. Cópia de tudo
**Já existe**: `exportarVida` e `importarVida` (`save.ts:887 e 900`), uma vida; `ImportarVida.tsx`; no app, `scripts/android/baixar-no-app.js` + `VidaPlugin.java` gravam em Downloads qualquer `<a download>` com blob (serve sem mudar nada).
**Onde está cada coisa**
| O quê | Onde |
|---|---|
| 3 vidas (principal e anterior), backup, estatísticas com as peças e as vidas passadas | IndexedDB, com localStorage de reserva (`persistencia/armazens.ts:26`) |
| Espaço em uso | localStorage `VIDA_ESPACO` |
| Estante, até 12 livros | localStorage `VIDA_ESTANTE_V1` (`estante70.ts`) |
| Preferências | localStorage: `VIDA_APARENCIA`, `vida.acessibilidade.v1`, `VIDA_SOM`, `VIDA_campo29_modo`, tutorial e novidades vistas |
| Momentos do "E se?" | outro banco, `VIDA_ESE` (4 vidas, 24 momentos cada): grande; fica de fora |

**Formato**: `{ formato: 'vida-copia', versao, jogo, exportadoEm, vidas: [3], estatisticas, estante, preferencias }`. Preferências por lista fechada de chaves, nunca o localStorage inteiro.
**Regras propostas**
- Ler e mostrar não muda nada. Cada vida passa por `interpretar` (migra saves velhos); uma que não abre não derruba as outras.
- `importarVida` recusa vida que terminou e limita a 12 MB: a cópia precisa aceitar o legado em aberto e ter limite próprio (três vidas mais a estante).
- Mesma vida: comparar `id` + `eu.tNasc` (como `chaveDaVida69`), dizer quem está à frente. Padrão: só entra sozinha em espaço vazio.
- Peças e livros juntam, nunca tiram. Vidas passadas: juntar sem repetir por `id`; recordes pelo maior; `vidasJogadas` e anos NÃO somam (trazer duas vezes contaria em dobro).
- Antes de trocar, guardar os três espaços numa gaveta nova (`antesDaCopia`), que o Desfazer lê e o próximo ano apaga. O `anterior` de cada espaço não serve: some no primeiro save.
- Gravar com o jogo parado (`aguardarGravacoes`), as três vidas na mesma transação; falta de espaço desfaz tudo. Hoje `gravarSave` grava só no espaço em uso: falta um "gravar nestes espaços".
- Trazer com a vida aberta: sair ao início antes, senão o autosave escreve por cima.
- Estante no limite de 12: ao juntar, pode passar. Subir para 24 ou perguntar quais ficam.

**Aviso de versão nova no app**
- Site: `https://vida-game.pages.dev/` (Cloudflare Pages). Conferido hoje com `Origin: https://localhost`: responde `Access-Control-Allow-Origin: *` em tudo que testei, então o app pode buscar por `fetch`, sem plugin.
- Não existe arquivo de versão. ATENÇÃO: endereço que não existe devolve a página inicial com status 200 e tipo HTML. É preciso ler como JSON e conferir a forma, senão um erro parece versão.
- Proposta: a build escreve `versao.json` `{ "versao": "71", "apk": "71" }` a partir de `VERSAO_ATUAL` (`ui/novidadesVersao.ts:6`). O aviso compara com `apk`, que só muda quando o APK novo está junto; assim ele nunca chama para um arquivo velho.
- `versao.json` cai no `globPatterns` do service worker (`vite.config.ts:82`): excluir. Buscar o endereço completo, `cache: 'no-store'`, uma vez por dia, em silêncio se falhar. Comparar por partes ("70.1" < "71").
- Só dentro do app (`window.Capacitor`), no lugar do `AvisoAtualizacao` (que no app não roda). O botão abre o site no navegador do aparelho; que um link externo saia do WebView é suposição, testar no emulador.
- Quem está na 70 não recebe o aviso: ele só existe a partir do APK da 71.
- Quem tem o app antigo (`br.vida.jogo`) não atualiza por cima: aviso à parte no site.

**Onde mora**: tela inicial (no lugar de "Importar uma vida") e Menu do jogo. `ImportarVida` vira esta tela e continua lendo o arquivo de uma vida só.
**Privacidade**: o arquivo é texto aberto; a tela diz isso.

## Decidir com o usuário
1. Os três formatos antigos (ilha, música, cozinha) são trocados pelos novos?
2. Estante: 12 ou 24 livros?
3. As peças da cópia valem no aparelho novo sem cumprir o desafio lá? (Proposta: sim; é o motivo da frente. Hoje, importar uma vida não libera nada.)

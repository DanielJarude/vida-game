# VIDA 59 — Relatório

Este relatório foi escrito por mim (o agente), numa sessão só, sem subagentes. O dono do jogo pediu "faça tudo" sobre a lista de pendências da 58 e pediu uma publicação única no fim, sem perguntas no caminho. Onde digo "feito", digo o que foi testado; onde não testei na tela, digo.

## 1. Escopo

- **Pedido:** tudo o que a 58 deixou: os itens abertos e em parte da lista de 50 bugs da v57, a fase 16 inteira, o resto das fases 6 a 9, 11, 12 e 15, e as medidas não feitas.
- **Plano:** `docs/VIDA59-PLANO.md` (quatro lotes e o fechamento). O plano foi escrito por mim; o dono aprovou o conteúdo com "faça tudo", não o texto.
- **Ramo:** `claude/vida59`, a partir de `e9444560` (VIDA 58). Um commit só.
- **Fontes e abstrações:** `docs/VIDA59-FONTES.md`. Nenhuma fonte externa foi consultada; os dois artigos da CLT citados estão marcados como não conferidos.
- **Capturas:** `docs/vida59-capturas/` (ver a seção 6).

## 2. O que foi auditado antes de mexer

Relatório e plano da 58, a lista de bugs e a de sugestões da v57, o backlog, e o código de cada ponto antes da mudança: o fecho do negócio (`sistemas/negocio.ts`), a trajetória do crime na tela final (`v55/legado`), a estrada e a ficha (`v57`), a posse da casa e as conversas da 58, a agência de atletas (`v54`, `v56`), o histórico do navegador (`ui/v58`), o Celular, a área Eu e a barra de avançar.

## 3. Problemas encontrados no caminho, por gravidade

**Altos**

- **O negócio fechava sem pergunta** quando o prejuízo passava do que o dono cobria (item 42). Causa: o fecho era chamado direto dentro da conta do ano. Agora abre uma crise com quatro saídas.
- **O clube da base era gravado errado** (item 9): a opção "ficar" apagava o convite antes de ler de qual clube ele era. Corrigido na causa.
- **A carta da aposentadoria só chegava a quem tinha emprego** (item 38): quem vivia por conta ou estava parado nunca era avisado.

**Médios**

- "Há N anos" arredondava de jeitos diferentes em cada tela (itens 10, 22, 45, 49). Uma função só, por anos completos.
- O patamar da fortuna comparava com um número diferente do que a tela mostrava (item 15).
- A Saúde dizia "nada pedindo atenção" com uma doença sem tratamento (item 30): a regra olhava só as crônicas.
- A carreira do crime nunca "largada" corria até a morte na tela final (item 49).
- O anel caro e a reforma não acompanhavam a casa (item 8).

**Baixos**

- Parente pescador em cidade sem água (44), casa com "andar alto" (17), homônimo no elenco (13), torneio datado no ano seguinte (14), "bicos" no prontuário (48), "Contratado" sem flexão (43), entrevista de escritório para vaga de volante (46), a primeira viagem de avião repetida (36).

**Defeitos meus, achados e corrigidos nesta sessão**

- O ano do ônibus não fechava para quem não escolhia nada (o estado nascia já no ano corrente). Corrigido; há teste.
- Um teste meu usava `.at()`, que o alvo do projeto não tem. Corrigido.
- A troca de "Você" por "Eu" nos cartões usava uma expressão que falha com letra acentuada. Corrigido; há teste.
- Mudei o atalho da busca "fama" para a parte Fama e quebrei o teste de quem ainda não tem fama. Desfiz.
- **O jogo abria em branco no pacote servido** ("Cannot access … before initialization"), e nenhum teste via: os módulos de `motor/v59/` não tinham regra na divisão do pacote (`vite.config.ts`) e o empacotador os espalhou entre pacotes que dependem uns dos outros. Achei ao tirar as capturas, antes de publicar. Correção: pacote próprio (`motor-extras59`), como os da 54, 56 e 57, e as leituras da família que o conteúdo usa foram para um módulo-folha (`sistemas/familiaDaCasa59.ts`). Conferido abrindo o pacote servido no navegador, sem erro de página.
- **O filho que esfriava devagar virava "sem contato"** (achado pela bateria completa, teste da 57): com a conversa do curso no catálogo, a sequência de uma vida mudou e mostrou um buraco que já existia na regra da 55 (o parente só "ligava" com proximidade de 55 ou mais; um filho que caía de 74 para 53 em onze anos, sem briga, parava de ligar). Baixei o limite para 45 em `sistemas/desgaste.ts`. É mudança de regra, pequena, e vale para pais e irmãos também.
- A carreira do crime sem nenhuma marca (ficha ou ganho) era encurtada para um ano na tela final pela minha própria mudança. Agora, sem marca, fica como era. Achado pelo teste da 55.
- Três testes antigos mudaram de expectativa por desenho, e ajustei dizendo por quê no próprio teste: o negócio que afunda entra em crise na primeira vez e fecha na segunda (`profissao.test`); a decisão depois da licença tem a opção da babá (`trajetorias.test`); o teste da ajuda na velhice afirmava "ninguém ajuda" quando o que queria dizer era "o filho a quem você negou não ajuda" (`vida57_velhice.test`).
- Mudar a entrada de Aparência para "Corpo" quebrou três testes que supunham a entrada antiga e um quarto que dependia, sem dizer, de outro teste ter carregado a figura. Ajustei os quatro para abrir a categoria certa e esperar a figura; o que eles verificam não mudou.

## 4. O que mudou

**Lote A — texto, datas e dinheiro**

- `sistemas/anos59.ts`: anos completos e o começo da relação. Usado em romance, casal, leitura, interações e retrospectiva.
- Clube da base, data do torneio, homônimo no elenco, prontuário sem assunto de trabalho, entrevista de transporte, "A vaga é sua".
- `sistemas/oficioNoLugar59.ts`: o ofício de água vira o de terra quando a cidade não tem água, depois do sorteio (as vidas que já existem não mudam de sorteio).
- Patamar da fortuna na moeda da tela; imobiliária com título certo e mensagem que distingue "o preço cabe, mas nada serve"; casa sem "andar alto"; a renda dos fretes na legenda do mês.
- A carreira do crime acaba, na tela final, no último ano com ficha ou ganho, quando há três anos sem nada.

**Lote B — sistemas**

- **Ônibus** (`v59/onibus59`, tela `ui/v59/Onibus59`): linha e escala, o painel, o livro dos anos, o extra no extrato.
- **Viagens:** o motivo é a primeira escolha; a primeira viagem de avião não se repete; a tela final conta todas.
- **Ficha:** "O que consta na ficha" no histórico do submundo.
- **Empresa** (`v59/crise59`, tela `ui/v59/Crise59`, no Hoje e na tela do negócio): crédito, enxugar, sócio (da família ou de fora), fechar. A crise conta como coisa que espera resposta (para o modo rápido). O caso da quebra fala do que o ramo tem.
- **Aposentadoria:** a carta chega com ou sem emprego, e cada opção diz o que muda.
- **Busca de carreiras:** o nome antes da área; aviso quando o filtro "ao alcance" esconde resultados.

**Lote C — a família da casa que tem** (`v59/familia59`, `conteudo/acontecimentos59`, tela `ui/v59/Familia59`)

- Seis conversas: a escola do filho, o curso, o intercâmbio, o consultório do filho formado, a faculdade de quem vive com você, os parentes em aperto. Toda opção diz antes o que muda e, quando há sorteio, a chance.
- As contas de todo mês entram no orçamento com nome e podem ser encerradas em Dinheiro.
- A babá como opção quando a licença acaba; o texto de reduzir a jornada não fala mais em aperto numa casa rica.
- Gerente da família no negócio (entra na folha), sócio preferido ao abrir, e o sócio que é da casa não traz dinheiro de fora.
- Capital próprio na agência de atletas.
- Anel caro e acabamento na escala da casa.
- A conversa dos parentes para o modo rápido.

**Lote D — navegar e limpar**

- Recarregar a página reabre a vida e o lugar.
- Menu com nome; Celular com atalhos no lugar de Agenda, Mapas, Banco e Fama.
- A barra de avançar numa linha só.
- Eu: cabeçalho inteiro só no Resumo; "No mundo" sem a fama repetida para quem tem a parte Fama; selo de convites na aba Fama.
- Entradas: Aparência em Corpo, Redes no Perfil, Tatuagens em "As suas", Hoje no Agora.
- "O que falta" leva ao lugar e diz "Eu"; Vidas passadas diz que é um registro e tem voltar no topo.
- Fileiras que rolam mostram a barra; a fita da vida não corta o nome da fase; a inicial no tema escuro e mais larga na mesa.

**Arquivos novos:** `motor/sistemas/anos59.ts`, `oficioNoLugar59.ts`, `ganchos59.ts`, `extrasCarregar59.ts`; `motor/v59/onibus59.ts`, `crise59.ts`, `familia59.ts`; `motor/conteudo/acontecimentos59.ts`; `ui/v59/Onibus59.tsx`, `Crise59.tsx`, `Familia59.tsx`, `v59.css`; seis arquivos de teste `vida59_*`; `scripts/playtest/capturas59.mjs`; os três documentos da 59.

## 5. O que foi preservado

- Os saves: todo estado novo é opcional (`onibus59`, `familia59`, e dois campos opcionais no negócio).
- A sequência de sorteios das vidas que já existem: as trocas de ofício e de detalhe do imóvel são feitas depois do sorteio.
- As conversas e a posse da casa da 58, sem mudança de regra.
- O gatilho do fecho do negócio é o mesmo; o que mudou é o que acontece na primeira vez.

## 6. Testes e medidas — o que rodou de verdade

**Rodado de verdade, nesta máquina, nesta sessão:**

- **Checagem de tipos** (`tsc --noEmit`): sem erro, depois da última mudança de código.
- **Bateria completa, rodada 1** (limite padrão de 20 s por teste): 437 arquivos, 4.573 testes: 418 arquivos passaram, 14 falharam, 5 foram pulados; 18 testes falharam. Desses, **5 eram falha real** (os cinco arquivos da seção 3: o contato do filho, a ajuda na velhice, a carreira do crime sem marca, e os testes de negócio e da licença, que mudaram por desenho) e **13 eram estouro de tempo** em testes que criam muitas vidas.
- Os cinco arquivos corrigidos, mais `vida59_fecho`, rodaram de novo: 6 arquivos, 127 testes, todos passaram. Os nove arquivos dos estouros de tempo rodaram com limite de 180 s: 9 arquivos, 225 testes, todos passaram.
- **Pacote do jogo** (`vite build`) montado e servido; abri no navegador (Chrome, via Playwright). A primeira montagem abria em branco (seção 3); depois da correção, abre sem erro de página em todas as capturas.
- **Bateria completa, rodada 2**, depois de todas as mudanças de código (limite de 60 s por teste): 437 arquivos, 4.573 testes: **431 arquivos passaram, 1 falhou, 5 pulados; 4.567 testes passaram, 1 falhou, 5 pulados.** O único que falhou é `vida58_casa › vira conversa…`, que cria 60 vidas e estourou o limite de 60 s sob a carga da bateria. Rodado sozinho com limite de 180 s, o arquivo inteiro passou (17 de 17, 212 s). **Não é uma falha de comportamento, mas a bateria completa não ficou 100% verde no limite que usei**; o mesmo teste já estourava o limite de 20 s na 58 nesta máquina.
- **Testes novos da 59:** `vida59_textos` (5), `vida59_onibus` (6), `vida59_crise` (7), `vida59_familia` (10), `vida59_fecho` (4). Testes antigos mexidos: `profissao`, `trajetorias`, `vida57_velhice`, `vida15Celular`, `navegacao`, `barbas`, `cabelos`, `vida24`, `rework7`, `vida59_onibus`.
- **Capturas** (`docs/vida59-capturas/`, 1366 px e 390 px, pacote servido, vidas de teste da 58): inicial, Hoje com a barra, Eu em Resumo e em Saúde, Celular, Dinheiro, recarregar a página. Medi: rolagem lateral 0 em todas, nenhum erro de página; o Menu aparece como "Menu"; "Viver mais um ano" e "Modo rápido" na mesma linha (barra de 66 a 68 px); o cabeçalho do Eu tem 403 px (mesa) e 521 px (celular) no Resumo e 114 e 107 px em Saúde; recarregar em Pessoas volta a Pessoas; o Celular lista só os aplicativos do aparelho e três atalhos (Semana, Cidade, Dinheiro).
- **O que as capturas não mostram:** as contas da família (a vida de teste não tem filho na escola), a crise do negócio, a babá, o ônibus e as conversas novas. Estas só passaram pelos testes de motor; nenhuma foi vista na tela. O atalho "Fama" do Celular não apareceu porque a vida de teste não é famosa (o esperado).
- **Não rodado:** o `pacotes-ciclo` indica ciclos entre pacotes (existem também antes da 59; não comparei com a 58 pacote a pacote), e o jogo abre; não investiguei além disso.

## 7. A conta dos itens (a classificação é minha; nenhum item foi rejogado pelo testador)

Dos 18 que a 58 deixou **abertos**:

- **Resolvidos no código, com teste:** 48, 49.
- **Resolvidos no código, sem teste próprio:** 9, 13, 14, 15, 40 (a busca é de tela; conferida só pela checagem de tipos).
- **Só o primeiro passo, com teste:** 38 (a carta chega a quem não tem emprego; ver a seção 8).
- **Em parte:** 10 (o rótulo diz "desde o ano"; a contagem dupla não foi reproduzida), 26 ("O que falta" leva ao lugar; Vidas passadas continua sem detalhe, porque o jogo guarda só o resumo), 29 (o cabeçalho do Eu e a fama em "No mundo"; Patrimônio, Biografia/Retrospectiva e os destinos repetidos dos hubs não), 30 (Saúde e Resumo, e o selo da Fama; os filtros e o centro do círculo de Pessoas e o app de namoro não), 31 (a fita, as fileiras, Tatuagens, a inicial; os avisos cortados em Corpo e mente e o filtro inicial de Caminhos de carreira não), 33 (as quatro entradas; o "celular dentro de Redes" e as subabas quase vazias não), 43 (só "Contratado"; os outros três casos não foram achados), 44 (o pescador; os parentes sem apresentação não).
- **Não reproduzidos, sem mudança:** 17 (o financiamento que continua listado), 18.

Dos 19 **em parte**:

- **Fechados:** 1, 3, 35, 42.
- **Avançaram e seguem em parte:** 2 (o texto; "o trabalho apertou" aos 80 não foi revisto), 5 (escola e babá; pediatra particular não), 6 (a conversa dos parentes e do genro; o emprego deles não lê a casa sozinho), 8 (anel, reforma, agência; o preço da mansão é o do catálogo), 22 e 45 (os anos; "Dinheiro seu, ainda não há" e a vaga de aprendiz repetida não), 25 (uma linha só; a barra continua fixa no fim da tela), 27 (Menu e Celular; os nomes dos grupos do Menu não foram revistos contra as abas), 36 (o motivo e o avião), 41 (a ficha no histórico; condicional e tornozeleira não), 46 (a entrevista; o marco de fretes não), 47 (não achei o salto nem a dívida sem origem).
- **Sem mudança:** 16 ("Detran" na Alemanha), 24, 39 ("seu trabalho +R$ 0" ganhou a linha dos fretes na legenda; não conferi na tela da caminhoneira).

## 8. O que não foi feito

- **A aposentadoria como travessia** (item 38): fiz só a carta chegar a todos. A velhice jogável da 57 já abre para quem se aposenta; não criei etapa nova.
- **As medidas do plano:** 500 vidas de mortalidade contra a tábua, empresas por ramo no primeiro ano, 15 anos de autônomo contra a fonte, 30 vidas varrendo a tela final, paradas do modo rápido por vida. Nenhuma foi feita.
- **Vidas de teste novas:** não refiz o milionário nem a caminhoneira; as capturas usam as vidas da 58.
- **Fase 16, o resto:** números repetidos em Patrimônio e em Fama, Biografia contra Retrospectiva, selos em todas as abas, o círculo de Pessoas.
- **Fontes** para preço de luxo e mensalidade de escola.
- Nenhuma das conversas novas foi jogada por uma pessoa; os textos passaram só pelos meus testes.

## 9. Publicação

Publicada em um commit só (`2fff7cfe`) em `main`, `claude/fix-pos-rework3-playtest` e `claude/vida59`. O site passou a servir o pacote novo (conferido pelo conteúdo: o pacote `motor-extras59` no `sw.js` e os textos "Atalhos para o jogo" e "entrou em crise"). Defeito achado depois, na 60: as ações `crise59`, `familia59` e `onibus59` não tinham rota no despacho e a tela delas não abria; corrigido na 60.

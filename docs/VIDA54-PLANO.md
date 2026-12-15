# VIDA 54 — Plano

Base: `main` em `612a78b3` (VIDA 53 publicada). Ramo: `claude/vida54`.

Decisões do dono do jogo (14/12/2026):

1. Tudo numa publicação só, como VIDA 54.
2. Entram: o acabamento, o equilíbrio, a saúde mental, a criação dos filhos, a aparência, a torcida (a sede, o samba, a política do clube), a auditoria visual, a Justiça (juiz, promotor, defensor) e o empresário de atletas.
3. Fica para depois: a carreira de atleta (o teste do lutador e a escolha de clube na base e no profissional).
4. Regra nova no Manual Mestre (seção 9): **a ação aparece no mundo**; nenhum desenho parece clicável sem ser; o plano diz o que muda na tela em cada ação nova e o relatório confere com capturas.
5. Um agente só, sem subagentes (Manual, §4).

Cada frente declara o **modelo principal** e o **de apoio** (Manual, seção 9), o que está errado (com o lugar no código), o que muda, **o que muda na tela** e como medir.

---

## Fase 1 — Acabamento (feito no começo, antes de mexer em conteúdo)

| Item | Causa | Correção |
|---|---|---|
| A janela de novidades saía vazia no Windows | `import('./Novidades')` achava `novidades.ts` num disco que não diferencia maiúsculas | O componente virou `NotasDaVersao.tsx` (o nome `JanelaDeNovidades` também colidia com `janelaDeNovidades.ts`) |
| `rework122`: "acelerar expõe mais" falhava | O negócio por fora no ritmo cauteloso não dá lucro; o sócio desconfiado "saía levando R$ 0" e falava (+12 de exposição) | Sem caixa para levar, o sócio desiste e sai reclamando (+3); a traição só acontece quando há o que levar |
| `fechamentoMundo` 4 e `profissao` "clima péssimo" estouravam o tempo | Montavam a mesma vida fixa 240 e 60 vezes | A vida é montada uma vez e copiada (a regra testada é a mesma) |
| Boatos: a notícia sobre outra pessoa virava sua | `tipoDaNoticia29` lia "Sua mãe perdeu o emprego" como demissão sua | A frase cujo sujeito é outra pessoa não vira notícia sua; as vidas fixas dos testes que mudarem são regravadas no fechamento |

## Fase 2 — Equilíbrio

- **Clínica veterinária:** a profissão estava no setor `agro`; a clientela de quem trabalha por conta segue a força do setor na cidade (`trabalho.ts:810`) e na metrópole o agro vale 0,45. A clínica atende os bichos da cidade: setor `saude`. Medido: de 2/16 para 11/24 abertas em 5 anos (os outros consultórios ficam entre 44% e 56%).
- **Empresas passivas contra o dono:** em 5 anos, o restaurante passivo rende mais (o dono ainda paga o que investiu); em 10 anos o dono passa à frente (1,82 contra 1,29). Não é defeito; fica registrado.
- **Crises do legislativo:** já eram 12 ou mais antes da 53 (a meta "de 3 para cerca de 12" estava cumprida). Nada a fazer.

---

## Fase 3 — Saúde mental: a travessia da crise

**Modelo principal:** Travessia (a crise tem entrada, meio e saída, e o que se leva dela). **Apoio:** Laço (quem está perto percebe e ajuda).

**O que existe:** `v27/mente/mente27.ts` lê o que pesa e o que protege, decide a fase (fase difícil, crise, crise grave), quem percebe e a recuperação; depressão e ansiedade são condições do corpo (`corpo.ts:110`); a terapia é rotina com progressão (VIDA 38). Na tela, `SaudeMental27.tsx` é um painel de leitura (27 linhas) e há duas cenas (a crise e quem percebe).

**O que está errado:** dentro de um episódio, o ano não tem nada para decidir. Não há remédio (com ajuste, efeito colateral e a vontade de parar), não há afastamento do trabalho, a recaída não é lida (os sinais de antes), o burnout não existe, e o estado não tem desenho.

**O que muda:**
- **A travessia do episódio** (`v54/mente/travessia54.ts`): a entrada (o que disparou, dito com os fatores reais), o meio (um momento por ano, com escolha) e a saída (a remissão, e o que ficou).
- **Cerca de 40 momentos**, lidos do contexto: a insônia, faltar ao trabalho, contar ao chefe, o primeiro psiquiatra, o remédio que demora a fazer efeito, o efeito colateral, parar o remédio por conta, a crise de pânico no ônibus, a família que diz "é frescura", o amigo que some, o filho que percebe, o burnout (o trabalho como causa), o afastamento pelo médico, a volta ao trabalho, o aniversário da crise, os sinais da recaída. Com a memória contra repetição da 53 (`vistos53`).
- **O tratamento:** o psiquiatra (já existe o campo), o remédio (o ajuste nas primeiras semanas, o efeito colateral, parar cedo aumenta a recaída), o atendimento público por época e país (o CAPS no Brasil a partir de 2002), o custo no particular.
- **O afastamento:** com atestado, o emprego CLT entra em licença (a renda cai para o auxílio por incapacidade, nas regras do país quando o jogo as tem); o autônomo perde clientela.
- **A recaída:** quem já teve um episódio tem os sinais lidos ("já aconteceu antes"); cuidar cedo encurta.
- **Responsabilidade:** as regras da VIDA 27 continuam (nenhuma ação de morte, nenhum método, a ajuda sempre apontada).

**O que muda na tela:** um desenho do estado, o "tempo por dentro": céu limpo, nublado, chuva e tempestade conforme a fase. Ele clareia quando o tratamento começa a fazer efeito e mostra o caminho da travessia (entrada, os anos do meio, a saída). Cada momento escolhido entra na linha da travessia.

**Medida:** simulação de vidas com episódio: duração mediana do episódio com e sem cuidado (com cuidado precisa ser menor); recaída de quem parou o remédio contra quem não parou; nenhum momento repetido na mesma vida.

---

## Fase 4 — A criação dos filhos: o jeito que muda o que acontece

**Modelo principal:** Criação. **Apoio:** Laço.

**O que está errado:**
- São 21 situações (`criacao44.ts:109`) para 18 anos, duas por ano: repete.
- O jeito da criança (cinco traços) só muda o **efeito** da escolha, nunca **o que acontece**.
- Cada quadradinho do jeito mostra só três estados: o polo de cima, o de baixo ou "?" (`Criacao44.tsx:30`).

**O que muda:**
- **Cinco graus por traço,** com nome próprio. Por exemplo, na extroversão: elétrico, agitado, sociável, quieto, retraído. Nos outros quatro traços, o mesmo.
- **Traços novos que aparecem com a idade:**
  - o talento (aparece entre 5 e 9 anos): música, desenho, bola, números, palavras, as mãos, o palco;
  - o medo (entre 2 e 5): o escuro, a água, ficar sozinho, o médico, os bichos;
  - o gosto da fase (muda a cada idade e respeita a época): dinossauros, bonecas, futebol, videogame, celular, um ídolo;
  - a saúde da criança (das condições que ela já tem): a asma, a alergia, os óculos.
- **Cerca de 90 situações novas,** muitas exigindo um jeito: o agitado que se machuca e é chamado na diretoria; o quieto que não quer ir à festa; o genioso que bate no colega; o desligado que perde o material; o curioso que desmonta o rádio; o sensível que chora com a bronca; o talento que pede aula; o medo do escuro; o filho que pede o celular (só depois de 2008).
- **Também pela casa:** os pais separados, o irmão que nasce, a mudança de cidade, o dinheiro curto.
- **Sem repetição:** usam a memória da criação e a da 53.

**O que muda na tela:**
- Os quadradinhos mostram o grau (uma régua de cinco pontos com o nome) e os traços novos.
- A ilustração da criança muda com o jeito e o gosto: o brinquedo da fase, o objeto do talento (o violão, o caderno de desenho, a bola) e o ursinho do medo do escuro.

**Medida:**
- Simulação de 18 anos de criação em 40 vidas: situações diferentes por filho (meta: 30 ou mais em 18 anos) e nenhuma repetida antes de 6 anos.
- Dois filhos de jeito oposto precisam ter situações diferentes em pelo menos metade dos anos.

---

## Fase 5 — A aparência: escolher o rosto e o corpo

**Modelo:** não é caminho; é a criação do personagem (Manual, seções 8 e 9).

**O que está errado:** o retrato já desenha a forma dos olhos, o nariz, a boca, o rosto, a sobrancelha, o tamanho e a distância dos olhos, a largura da boca, o queixo, as orelhas, a linha do cabelo, as sardas e a constituição do corpo (`identidade.ts:40`, `UNIVERSAIS`, `corpo23`). Na criação (`Criacao.tsx:255`), só a pele e as cores do cabelo e dos olhos podem ser escolhidas, e mesmo assim escondidas atrás de "puxar os traços dos pais".

**O que muda:**
- **Uma etapa "Rosto e corpo"** na criação, com uma seção para cada traço. As opções aparecem como miniaturas do próprio retrato, com aquele traço trocado.
- **Os traços:**
  - pele, cor do cabelo e cor dos olhos, sempre visíveis;
  - forma, tamanho e distância dos olhos;
  - nariz, boca (forma e largura), rosto, queixo, orelhas e sobrancelha (espessura e forma);
  - linha do cabelo e sardas (só em pele clara, como hoje);
  - a constituição do corpo.
- **Botões:** "Sortear tudo" e "Voltar ao que veio dos pais".
- **Herança:** os traços escolhidos valem como os genes da pessoa, e os filhos herdam deles.

**O que muda na tela:** o retrato grande se atualiza na hora a cada escolha, e cada opção mostra o próprio rosto com o traço aplicado.

**Medida:** teste de que cada traço escolhido chega ao `visual` e aos `genes` da vida criada, e de que o filho pode herdá-lo. Capturas de antes e depois.

---

## Fase 6 — A torcida organizada: a sede, a arquibancada, o samba e a política do clube

**Modelo principal:** Grupo. **Apoio:** Escada (cargos no clube) e Projeto em etapas (o desfile da ala).

**O que está errado:**
- **A sede é só desenho:** `Sede41` (`Torcida41.tsx:77`) desenha a quadra, o depósito, a loja e a sala da diretoria, sem ação nenhuma.
- **O que se faz não aparece:** o mosaico, a festa, a faixa e a bateria nova mudam números e texto, mas a arquibancada (`Arquibancada41`) só lê o humor.
- **Samba e clube não se ligam à torcida:** o samba só aparece no texto, sem ligação com a escola de samba da 53 (`v53/carnaval`). A diretoria do clube é um número de relação; não há como entrar na política do clube.

**O que muda:**
- **A sede funciona.** Cada cômodo é um botão que abre as ações dele:
  - **quadra:** o ensaio, a festa, alugar para eventos, a feijoada;
  - **depósito:** as faixas e o bandeirão (fazer, consertar, guardar do roubo da rival), o mosaico do clássico;
  - **loja:** a camisa da torcida, o preço, a pirataria;
  - **sala da diretoria:** o caixa, as contas, a reunião, a eleição.

  As ações que já existem vão para os cômodos.
- **As marcas da torcida** (`v54/torcida/marcas54.ts`): o que se faz deixa marca com prazo, e a arquibancada e a sede desenham.
  - **Arquibancada:** o mosaico no próximo clássico, a faixa nova (com o texto escolhido), o bandeirão, a bateria maior, os sinalizadores.
  - **Sede:** a quadra cheia na festa, a loja reformada, o depósito com o bandeirão novo, a pichação da rival.
- **A torcida e a escola de samba** (Rio e São Paulo, como o carnaval da 53):
  - a torcida pode montar uma ala numa escola, ou fundar a própria agremiação;
  - o integrante desfila com a ala;
  - o desfile usa o ciclo e a apuração que já existem na 53.
- **A política do clube** (`v54/torcida/clubePolitica54.ts`):
  - o caminho: sócio, conselheiro (eleito com os votos da torcida), chapa e presidente do clube;
  - o presidente: os acordos (ingressos, ônibus, a sala no estádio) e a briga quando o acordo acaba;
  - o líder da torcida pode virar conselheiro; o presidente eleito com a torcida deve a ela.

  As regras são inventadas e assumidas como abstração. O jogo não afirma nada sobre o estatuto de clube real.

**O que muda na tela:**
- os cômodos da sede são botões;
- o mosaico, a faixa, o bandeirão e a bateria aparecem na arquibancada pelo tempo do efeito;
- a sede mostra o estado de cada cômodo;
- a ala na escola aparece na tela do carnaval;
- a cadeira no conselho e a chapa aparecem num desenho próprio, o plenário do conselho.

**Medida:**
- Teste: o mosaico feito marca a arquibancada no próximo clássico e some depois.
- Teste: cada cômodo tem pelo menos duas ações.
- Teste: o caminho de conselheiro a presidente existe, com eleição.

---

## Fase 7 — Auditoria visual (a regra nova do manual)

**O que se faz:** percorrer as áreas com desenho próprio e listar as ações que não mudam nada nele:
- a casa;
- a garagem;
- a empresa e o negócio;
- o palco (artes);
- a fazenda;
- o clube do dono;
- a prisão.

As mais visíveis são corrigidas nesta versão; o resto vai para a lista do relatório.

**Medida:** a tabela da auditoria no relatório, com o que foi corrigido e o que ficou.

---

## Fase 8 — A Justiça: juiz, promotor e defensor

**Modelo principal:** Escada (o concurso, as entrâncias, a promoção). **Apoio:** Mesa (os casos que chegam).

**O que existe:**
- o concurso público (`concurso.ts`), com edital, preparo e prova;
- os juízes e promotores da comarca como personagens (`atoresJudiciais.ts`);
- a família da justiça de cada país (`mundo/justicaPorPais.ts`).

**O que está errado:** nenhuma das três carreiras é jogável.

**O que muda:**
- **As ocupações e o concurso** (no Brasil):
  - **magistratura:** juiz substituto, juiz titular (entrâncias inicial, intermediária e final) e desembargador;
  - **Ministério Público:** promotor substituto, promotor de justiça (pelas entrâncias) e procurador de justiça;
  - **Defensoria:** defensor público (classes) e defensor de categoria especial.
  - **Requisitos:** direito, OAB não obrigatória e três anos de atividade jurídica depois de 2004 (EC 45). A Defensoria só existe onde e desde quando foi criada.
  - **Fora do Brasil:** só onde o jogo tem a família de justiça e a regra de entrada confirmada. Sem fonte, a carreira não aparece.
- **A mesa do juiz, do promotor e do defensor** (`v54/justica/mesaJustica54.ts`), com cerca de 30 casos por carreira e memória contra repetição:
  - juiz: a audiência de custódia (desde 2015), o pedido de prisão, a liminar contra o governo, o júri, a pressão da imprensa, a carga de processos, a correição;
  - promotor: a denúncia, o acordo de não persecução (desde 2019), o inquérito civil, a operação com a polícia;
  - defensor: o réu sem dinheiro, a fila de atendimento, o habeas corpus, a mãe presa.
- **O estado de cada um:** a pilha de processos (que cresce se não for julgada), a reputação no tribunal, a imprensa, as promoções por antiguidade e merecimento.
- **Integração:** o personagem processado pode cair na vara de um colega; o juiz famoso entra na fama; a política pode convidar.

**O que muda na tela:** a pilha de processos desenhada (cresce e diminui com o que se julga), a sala de audiência na hora do júri e a escada das entrâncias.

**Medida:**
- Teste de concurso e posse com os requisitos e a data da EC 45.
- Teste dos casos sem repetição.
- Simulação de 30 anos de carreira: promoções e pilha estável para quem julga.

---

## Fase 9 — O empresário de atletas

**Modelo principal:** Campo (a carteira de atletas, que se cuida). **Apoio:** Mesa (as negociações).

**O que muda:**
- **A entrada** (`v54/empresario/empresario54.ts`): o ex-atleta, o advogado ou o administrador com contatos no futebol. A licença segue a época:
  - antes de 2001 (Lei Pelé e o fim do passe): o jogador era do clube e o empresário fazia menos;
  - de 2015 a 2022: o intermediário, sem prova da FIFA;
  - a partir de 2023: a licença com prova.

  As datas ficam nas fontes, com o grau de certeza.
- **A carteira:** de 3 a 15 atletas com nome, idade, posição, força, potencial, clube, salário, contrato e confiança em você. Cada ano eles evoluem (ou não), mudam de clube e podem deixar você.
- **As negociações:** a renovação, a transferência (com taxa e a sua comissão), o empréstimo, a proposta de fora. A comissão tem teto pela regra da época.
- **A mesa:** cerca de 25 casos (o pai do garoto, o clube que atrasa salário, a promessa de 15 anos, o atleta que quer voltar, o rival que oferece mais).
- **Integração:** os clubes são os do jogo; o atleta da carteira pode jogar no clube do dono ou do técnico.

**O que muda na tela:** a carteira como um quadro de cartões, um por atleta (a foto em silhueta, o clube, a força e o contrato). A negociação aparece como uma mesa com os dois lados.

**Medida:**
- Simulação de 20 anos de empresário: renda mediana plausível contra o salário de referência, e atletas que sobem e caem.
- Teste de que a comissão respeita o teto da época.

---

## Fase 10 — Fechamento

1. Bateria completa (em lotes) e regravação das vidas fixas dos testes que mudaram por causa dos boatos (cada uma explicada no relatório).
2. Build de produção.
3. Notas da versão 54 (`src/ui/novidades.ts`), saves de QA e capturas de antes e depois das ações que mudam a tela.
4. `docs/VIDA54-REPORT.md` na estrutura da seção 15 do manual.
5. Publicação no site e conferência pelo conteúdo (os textos novos nos arquivos do `sw.js`).

## Fontes

As datas e regras reais usadas (CAPS, EC 45, Lei Pelé, a licença da FIFA, a audiência de custódia, o acordo de não persecução, as Defensorias por estado) ficam em `docs/VIDA54-FONTES.md`, com o grau de certeza de cada uma, registradas antes de implementar.

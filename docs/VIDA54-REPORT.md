# VIDA 54 · a Justiça, o empresário, o rosto escolhido e a ação que aparece no desenho: relatório da entrega

- **Base:** a versão 53 publicada (`main` em `612a78b3`).
- **Onde:** ramo `claude/vida54`.
- **Plano:** `docs/VIDA54-PLANO.md`, com as decisões do dono do jogo de 14/12/2026.
- **Fontes:** `docs/VIDA54-FONTES.md`. As datas da Justiça, das licenças de agente e do samba foram registradas antes de implementar, cada uma com o grau de certeza.
- **Notas:** `src/ui/novidades.ts`, versão 54. Uma publicação só, como o usuário pediu.
- **Capturas:** `docs/vida54-capturas/`, desenhos de antes e depois em SVG, gerados por `scripts/capturas54.tsx`.
- **Saves de QA:** `docs/vida54-qa/` (juíza, promotor, defensora, empresário e torcedor), gerados por `scripts/qa54.ts`.

Um agente só fez o trabalho, sem subagentes, como manda o §4 do Manual Mestre.

## 1. Decisões do dono do jogo

1. Tudo entra numa publicação só, como VIDA 54.
2. Entram nove frentes:
   - acabamento;
   - equilíbrio;
   - saúde mental;
   - criação dos filhos;
   - aparência;
   - torcida (a sede, o samba e a política do clube);
   - auditoria visual;
   - Justiça (juiz, promotor e defensor);
   - empresário de atletas.
3. A carreira de atleta fica para depois (o teste do lutador e a escolha de clube).
4. Regra nova no Manual Mestre (seção 9): **a ação aparece no mundo**.
   - Nenhum desenho pode parecer clicável sem ser.
   - O plano diz o que muda na tela.
   - O relatório confere com capturas.

## 2. O que foi feito, por commit

| Commit | Fase | O que entrou |
|---|---|---|
| `95dee2c7` | Manual | A seção 9 ganhou a regra da ação que aparece no mundo. |
| `42d12fa4` | 1 | Acabamento, em três partes: a janela de novidades com nome próprio (`NotasDaVersao`; no Windows ela saía vazia); o sócio sem caixa para levar desiste em vez de "sair levando R$ 0"; os testes de vida fixa montam a vida uma vez só (antes, estouravam o tempo). |
| `9168c880` | 1 | Boatos: uma frase sobre outra pessoa ("Sua mãe perdeu o emprego", "Roberta foi presa") não vira mais notícia sua. |
| `fdaa4719` | 2 | A clínica veterinária passou para o setor de saúde. No agro, ela encolhia todo ano na cidade grande (2 de 16 abertas sobreviviam 5 anos; agora são 11 de 24). |
| `6653b7ad` | — | Plano e fontes. |
| `300d5783`, `62611a26` | 3 | A crise como travessia: 27 momentos e a remissão; o tratamento entra na conta da VIDA 27; o tempo por dentro desenhado. |
| `35437227` | 4 | A criação mais funda: cinco graus por traço; o gosto, o medo e o talento; 55 marcos novos; o quarto da criança desenhado. |
| `d5555f99` | 5 | Rosto e corpo escolhidos traço por traço, cada opção em miniatura com o próprio rosto. |
| `7c58f495`, `4eb8d737` | 6 | A sede da torcida com salas clicáveis e 18 ações; as marcas na arquibancada e na sede; o samba; a torcida na política do clube. |
| `b3e0dce7` | 7 | Auditoria visual: o ponto do negócio desenhado. |
| `c963d860` | 8 | A Justiça: juiz, promotor e defensor. |
| `93b55d28` | 9 | O empresário de atletas. |

### Fase 3 · a crise (saúde mental)

- **A entrada:** o dia em que não deu para levantar, o esgotamento e o "de novo".
- **27 momentos do contexto**, entre eles:
  - a insônia, as faltas, o afastamento e a volta;
  - o primeiro psiquiatra e o CAPS;
  - as semanas do remédio, o efeito colateral e parar o remédio;
  - o pânico e o "é frescura";
  - o filho que percebe e a parceria cansada.
- **O tratamento pesa no sofrimento da VIDA 27:** o remédio protege; parar por conta própria pesa por dois anos; o afastamento alivia.
- **Na tela:** o céu desenhado muda com o estado. Aparece o guarda-chuva do cuidado e quem está do lado. A tela da crise mostra o CVV (188).
- **Medida** (`scripts/sim/vida54_crise.ts`, 24 vidas, 10 anos): com cuidado, **0,92 ano em crise**; sozinho, **2,13**.

### Fase 4 · a criação dos filhos ("O laço")

- **Cada traço tem cinco graus:** elétrico, agitado, na medida, quieto e tímido.
- **Cada criança tem gosto, medo e talento.** O talento é puxado pelo jeito e cultivado pelas escolhas. Aos 17, ele pesa no curso.
- **55 marcos novos** que dependem do jeito e da casa, como o bilhete da professora, o recreio sozinho, o rádio desmontado e os fins de semana na outra casa.
- **Medida** (`scripts/sim/vida54_criacao.ts`):
  - antes, havia 21 modelos e dois irmãos dividiam **97%** dos marcos;
  - agora, são 76 modelos e dois irmãos dividem **35%**;
  - de 31,8 marcos por criança, 22,5 vêm do jeito.
- **Na tela:** o quarto da criança muda com o gosto, o talento e o medo, que sai do quarto quando passa. A régua de cinco pontos mostra o grau de cada traço.

### Fase 5 · a aparência

- **Ao nascer, duas opções:**
  - "Puxar os pais", como antes;
  - "Escolher o rosto", que começa do bebê dos pais.
- **O que dá para escolher:** pele, cor dos olhos e do cabelo, tipo de cabelo, formato do rosto e dos olhos, tamanho e distância dos olhos, sobrancelhas, nariz, lábios, largura da boca, queixo, orelhas, linha do cabelo e sardas.
- **Cada opção aparece em miniatura** com o próprio rosto. Há os botões "Sortear tudo" e "Voltar ao dos pais".
- O rosto escolhido é de nascença e passa aos filhos.

### Fase 6 · a torcida

- **A sede:** a quadra, o depósito, a loja e a sala da diretoria, com 18 ações no total (antes, nenhuma sala tinha ação). Cada sala é clicável e acessível pelo teclado.
- **As marcas no desenho:**
  - na arquibancada: o mosaico certo ou torto, a faixa, a faixa contra o rival, o bandeirão, a festa, a bateria, a camisa nova e o protesto;
  - na sede: a quadra cheia, o mural, o carro do carnaval e a bancada no conselho;
  - cada marca dura um tempo e depois sai do desenho.
- **O samba:** em qualquer cidade do Brasil, a ala numa escola do bairro. Em São Paulo, a escola da própria torcida, que sobe e desce de grupo com o desfile.
- **O clube:**
  - apoiar a situação ou a oposição mexe nos grupos do conselho;
  - o sócio que é da torcida leva a bancada à assembleia;
  - o plenário aparece desenhado.

### Fase 7 · auditoria visual

Ações e telas que existiam sem que o desenho mudasse:

| Área | Situação | O que foi feito |
|---|---|---|
| Torcida (as ações e a sede) | O mosaico e as outras ações não mudavam nada | **Corrigido:** as marcas na arquibancada e as salas desenhadas |
| Criação (o laço) | Só texto | **Corrigido:** o quarto da criança e a régua dos traços |
| Crise | Só texto | **Corrigido:** o céu do tempo por dentro |
| Negócio próprio | Contratar, ampliar e mudar o jeito de vender não mudavam a tela | **Corrigido:** o ponto desenhado (o tamanho, a fila, a equipe, as estrelas, a promoção, o toldo, o letreiro, a moto, as outras frentes, o concorrente, a liquidação) |
| Justiça (nova) | — | **Feito com desenho:** a pilha, a escada e o júri |
| Empresário (novo) | — | **Feito com desenho:** os cartões e a mesa da negociação |
| Casa, fazenda, garagem, clube do dono | Já tinham desenho que muda (`CenaDaCasa`, `Paisagem18`, garagem da v53, a camisa do clube) | Sem mudança |
| Submundo, estudos, ofício (v16), decisões das empresas (v12.9), técnico (v43), e-sports (v25) | Decisões que ainda mudam pouco ou nada no desenho | **Pendente**, para as próximas versões, seguindo a regra nova |

### Fase 8 · a Justiça

- **As carreiras:**
  - juiz: substituto, as entrâncias inicial, intermediária e final, e o tribunal;
  - promotor: substituto, as três entrâncias e a procuradoria;
  - defensor: as classes da Defensoria;
  - cada uma começa por concurso e curso de formação.
- **As regras da época:**
  - desde a EC 45/2004, o concurso de juiz e de promotor pede três anos de atividade jurídica (a regra vale a partir de 2005);
  - a Defensoria só existe no estado depois de criada: São Paulo em 2006, Santa Catarina em 2012, Paraná em 2011 e Goiás em 2005. Nos demais estados, desde 1990, por abstração.
- **A pilha:**
  - o gabinete recebe e despacha processos todo ano;
  - a pilha que cresce cansa e pesa na corregedoria;
  - no desenho, são pastas até 2011 e a tela do processo eletrônico depois;
  - o mutirão derruba a pilha em 30%.
- **A mesa: 74 casos no total**, com 25 do juiz, 20 do promotor, 20 do defensor e os comuns. Os casos seguem a época:
  - a custódia desde 2015;
  - o acordo de não persecução desde 2020;
  - a medida protetiva desde 2006;
  - a guarda compartilhada como regra desde 2014;
  - o caso não decidido no ano a pilha engole.
- **O júri:** os sete jurados votam, e o desenho mostra os votos. Desde 2008, a leitura para no quarto voto igual. A clemência da defesa depende do ano.
- **A promoção:** por antiguidade, ou por merecimento para quem se inscreve e tem bom nome. O tribunal pede 18 anos de juiz de direito, ou merecimento depois dos 45.
- **Medida** (`scripts/sim/vida54_justica.ts`, 30 vidas, a partir de 2004):
  - 2,3 a 2,4 casos por ano;
  - **26 a 29 casos distintos** em 20 anos;
  - **nenhuma repetição antes de 8 anos**;
  - 2 júris por carreira em 20 anos;
  - em 20 anos, 3 de 10 juízes chegaram ao tribunal; em 30 anos, todos.

### Fase 9 · o empresário de atletas

- **A entrada:** abre a agência o ex-atleta, quem trabalhou no esporte, ou quem se formou em direito, administração ou educação física e tem um pé no futebol (joga bem, é de torcida organizada ou é sócio de clube). Sem esse laço, a porta nem aparece na aba de trabalho.
- **A licença de cada época:**
  - livre antes de 1991;
  - a prova da FIFA até março de 2015;
  - o intermediário registrado na federação até setembro de 2023;
  - a prova de novo depois disso (quem tinha a licença antiga segue com ela);
  - sem licença, a venda passa por um advogado e a comissão cai pela metade.
- **O dinheiro:**
  - desde outubro de 2023, a comissão pelo atleta tem teto: 5% do salário anual, ou 3% acima de 200 mil dólares;
  - antes da Lei Pelé (março de 2001), o passe é do clube: não dá para ir ao mercado livre, e a parte do empresário na venda é pequena.
- **A carteira:** de 3 a 15 atletas, que crescem, envelhecem, mudam de clube, se aposentam e trocam de empresário quando falta atenção.
- **As negociações:** renovar, vender ou aceitar a proposta de fora. O empresário pode fechar, pedir mais, recusar ou levar ao mercado livre. A mesa tem 24 casos.
- **Na tela:** a carteira é um quadro de cartões, com a camisa do clube, as barras de força, potencial e confiança e o contrato. A negociação aparece como uma mesa com os dois lados.
- **Medida** (`scripts/sim/vida54_empresario.ts`, 24 vidas, 20 anos desde 2003):

| Política | Renda anual mediana | Comparação com o advogado pleno | Faixa | Carteira final mediana |
|---|---|---|---|---|
| Presente | 161.876 | 1,65× | de 0,16× a 5,6× | 14 |
| Ausente | 27.691 | 0,28× | — | 0 (a carteira se perde) |

## 3. Testes

- **Novos, todos passando:**
  - `vida54_crise` (7);
  - `vida54_criacao` (5);
  - `vida54_rosto`;
  - `vida54_torcida` (5);
  - `vida54_visual` (2);
  - `vida54_justica` (7);
  - `vida54_empresario` (6).
- **Ajustados:**
  - `vida27Mente`: a vida base apaga a crise e o tratamento da v54;
  - os testes de barba, de cabelo e o `fixPosPlaytestHumano` agora clicam em "Escolher o rosto".
- **Regressão das áreas tocadas, toda passando:** vida40 e vida41 (torcida), vida44 (criação), vida46 e vida47 (travessias), caminhos, motor, rework e rework11 carreiras.
- **Bateria completa:** ver a seção 5.

## 4. Pendências conhecidas

- **Auditoria visual:** submundo, estudos, ofício, decisões das empresas, técnico e e-sports ainda têm decisões que não mudam o desenho (ver a tabela da fase 7).
- **Justiça:**
  - a mesa do ano nasce na virada do ano: quem toma posse no meio do ano vê a mensagem "a mesa começa com o ano novo";
  - fora do Brasil, as três carreiras não existem ainda.
- **Empresário:** o atleta da carteira ainda não aparece no elenco do clube do dono nem no do técnico (a integração do plano ficou para depois).
- **Empresas passivas:** em 5 anos, o restaurante passivo rende mais que o do dono, porque o dono ainda paga o que investiu. Em 10 anos, o dono passa à frente (1,82 contra 1,29). Não é defeito.

## 5. Bateria completa

(preenchida no fechamento)

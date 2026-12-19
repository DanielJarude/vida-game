# VIDA 61 · relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito, rodado e visto; o que não foi está dito como não feito. Um agente só, uma publicação no fim.

## 1. Escopo

Pedido do dono do jogo: "fazer tudo junto, uma única publicação" sobre o que ficou pendente na 60 e o que dava para acrescentar. Entrou: a varredura do jogo servido (o que pega defeitos como o da 59), as sobras da fase 16, a aposentadoria como travessia, as medições adiadas (mortalidade, empresas, autônomo, telas finais) e a revisão do limiar de contato 55→45.

## 2. O que foi auditado

- **Varredura do pacote servido** (`scripts/playtest/varredura61.mjs`): abre cada vida de teste de `docs/vida54-qa` a `docs/vida60-qa` (36 vidas, 2 delas encerradas), resolve a decisão que estiver aberta, percorre as seis seções e as abas de cada uma e falha em "Esta parte não abriu", erro de página ou erro de console do jogo. Em 1366 px: **476 partes abertas em 36 vidas, nenhuma quebrou**. Em 390 px, na versão final: **506 partes em 38 vidas, nenhuma quebrou** (uma primeira rodada de celular falhou por defeito do meu script, que procurava o nome longo da aba; corrigido e repetido inteiro).
- Telas de Pessoas, Dinheiro e lugares, Biografia e Retrospectiva, vistas por captura.
- A regra de contato da família (`familiaLiga55`), por leitura.

## 3. Problemas encontrados, por gravidade

**Nenhum defeito novo de abertura de tela** na varredura (o da 59 já tinha sido corrigido na 60). Houve falso alarme meu: a "queda de página" que apareceu no começo da varredura vinha das vidas de teste abrirem com uma decisão na frente da navegação; o clique expirava e a espera era de minutos. Não consegui reproduzir uma queda do navegador no jogo normal.

**Média (repetição e sobreposição, fase 16):** nomes por cima uns dos outros no círculo de Pessoas; o mesmo destino repetido em "Agora" e "Explorar" nos inícios de área; fileira de fases repetida na Retrospectiva.

**Para decisão do dono (não alterei):**
- **Mortalidade do protagonista.** `eras/base/mortalidade.ts` zera a mortalidade infantil do protagonista e corta pela metade o excesso adulto da época. Medido em 504 vidas no Brasil (56 por coorte, 1920 a 2000): idade média da morte entre 66,2 e 69,9 em **todas** as coortes, e só 1 vida das 504 morreu antes dos 5 anos, enquanto o `e0` do próprio jogo vai de 32 (1920) a 69,6 (2000). Ou seja, quem nasce em 1920 vive em média o mesmo que quem nasce em 2000. Pode ser a intenção (ninguém quer jogar uma vida que acaba aos 2 anos), mas o efeito da época sobre a vida adulta quase não aparece. Não mexi.
- **Empresas quase não fecham.** 1.120 negócios (28 ramos × 40 vidas, com a estrada do ramo e só 40% de reserva acima do custo de abrir): **0 fecharam e 0 entraram em crise no primeiro ano; 10 (0,9%) estavam fechados no quinto**. Com dono experiente é favorável, mas é muito pouco; a crise da 59 quase nunca dispara. Não mexi: é calibração.

## 4. O que mudou

- **Aposentadoria como travessia** (`conteudo/acontecimentos61.ts`): `apos61_vazio` (3 a 18 meses depois de aposentar: voluntariar, cuidar dos netos, viajar, bico ou ficar em casa) e `apos61_conta` (12 a 36 meses depois, benefício abaixo de 70% do último salário e a conta apertada: cortar gastos, voltar a trabalhar, pedir aos filhos ou aguentar). Cada opção diz o efeito antes e faz exatamente isso.
- **Círculo de Pessoas** (`afastarPontos61`): quem ficava por cima de outro ou de você é afastado; todos dentro do quadro; determinístico.
- **Inícios de área** (`Inicio31`): o que está em "Agora" não repete em "Explorar" (a busca continua varrendo tudo; a tela diz onde foi parar).
- **Retrospectiva:** saiu a fileira de botões das fases.
- **Pessoas:** selo no Círculo com quantas pessoas pedem atenção.
- Notas da versão 61 e `VERSAO_ATUAL = '61'`.
- Ferramentas novas: `varredura61.mjs`, `ver61.mjs` (captura de qualquer tela), testes de medição (`vida61_mortalidade`, `vida61_empresas`, `vida61_telasFinais`), vidas de teste da aposentadoria (`vida61_qa`).

## 5. O que foi preservado

Todo o conteúdo e as regras de antes: nada de motor foi alterado além do catálogo (duas decisões novas). Formato do save sem migração. Divisão de pacotes igual.

## 6. Testes (resultados reais)

- `tsc --noEmit`: limpo, rodado depois da última mudança de código.
- Testes novos: `vida61_aposentadoria` (5), `vida61_circulo` (3): passam. As medições (`vida61_mortalidade`, `vida61_empresas`, `vida61_telasFinais`) e as vidas de teste (`vida61_qa`) só rodam sob pedido e foram rodadas à parte (seção 7).
- **Interface:** os 143 arquivos de teste de interface (1.017 testes) passaram com a mudança dos inícios de área, antes das últimas edições; a suíte completa abaixo cobre tudo de novo.
- **Suíte completa** (`vitest run --testTimeout=700000`, na versão final do código, ~55 min): **437 arquivos passaram, 11 pulados; 4.604 testes passaram, 0 falharam, 12 pulados.**
- Pacote: `vite build` sem erro e `npm run smoke:pacote` aprovado (o jogo abre, um ano passa, nenhum erro de rede de pacote).
- **Varredura do pacote servido:** 1366 px, 476 partes em 36 vidas, nenhuma quebrou (rodada antes das últimas edições; a de celular, depois). 390 px: **506 partes em 38 vidas, nenhuma quebrou** (na versão final).

## 7. Medições

- **Mortalidade** (504 vidas, Brasil, 9 coortes): ver seção 3. Arquivo: `docs/vida61-qa/medida-mortalidade.json`.
- **Empresas por ramo** (1.120 negócios) e **15 anos de autônomo** (12 vidas, ramo salão): arquivos `medida-empresas.json` e `medida-autonomo.json`. No autônomo, 4 das 12 fecharam antes dos 15 anos (aos 1, 5, 5 e 6 anos); as outras 8 chegaram aos 15, com saldo final entre R$ 0 e R$ 224 mil.
- **Telas finais:** 30 vidas levadas à morte no modo rápido, tela do fim aberta em cada uma: **30 abriram sem erro**, sem texto vazio nem "undefined", "NaN" ou "[object" (`medida-telas-finais.json`). Cobre a tela, não a leitura do texto por uma pessoa.
- **Paradas do modo rápido** (30 vidas, medido na 60): média de 32,4 por vida, máximo 83.

## 8. Capturas

`docs/vida61-capturas/`: as duas conversas da aposentadoria (1366 e 390 px), o círculo de Pessoas, o hub de Dinheiro e a Retrospectiva (1366 px). Vistas por mim: a conversa do vazio e o círculo; as outras não passaram pelo meu olho.

## 9. Pendências (não feito)

- **Fase 16, o que sobrou:** números repetidos em Patrimônio (3 vezes na mesma tela), Biografia contra Retrospectiva (continuam duas visões com conteúdo parecido; só retirei a fileira de fases), selos em todas as abas (só pus o do Círculo; as outras abas não têm pendência definida), filtros de Pessoas que somam mais que o círculo.
- **Casos antigos não reproduzidos:** Detran na Alemanha e os números 24, 39, 47, 17, 18, 43 e 44 da lista da v57: não revistos.
- **Limiar de contato 55→45:** revisado por leitura, não medido em vidas inteiras. Só mantém o contato automático de pais, mães, filhos e irmãos sem tensão (< 40), sem ruptura e sem distância; quem esfria abaixo de 45 continua perdendo contato.
- **Conteúdo novo do que propus** (seletivas com mais variações, a torcida como alvo da emboscada, negócios com concorrência e franquia, a casa rica com netos, saúde com tratamento longo): **não feito**. Só a aposentadoria entrou.
- **Decisões para o dono:** mortalidade do protagonista e calibração de falência das empresas (seção 3).
- O texto das duas conversas da aposentadoria é abstração do jogo; valores (R$ 14 mil de viagem, R$ 6 mil de bico, R$ 9 mil de trabalho, R$ 5 mil dos filhos, em preço local) e os pontos de ânimo/estresse são ajuste de jogo, sem fonte.

## 10. Publicação

PUBLICACAO_AQUI

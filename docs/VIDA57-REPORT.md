# VIDA 57 · a estrada, a Copa, o nome, a família que envelhece e a vida em quinze minutos: relatório da entrega

- **Base:** a versão 56 publicada.
- **Onde:** ramo `claude/vida57`. Uma publicação só, ao fim, como o dono do jogo pediu (seção 9).
- **Plano:** `docs/VIDA57-PLANO.md`. **Fontes:** `docs/VIDA57-FONTES.md`.
- **Vidas de teste:** `docs/vida57-qa/` (jogador, caminhoneiro, velhice, egresso, vida rápida do desafio até o fim, e o link dela). **Capturas:** `docs/vida57-capturas/` (mesa de 1366 px e celular de 390 px).

Um agente só fez o trabalho, sem subagentes (§4).

## 1. Escopo

O dono do jogo pediu 23 frentes. Elas viraram 19 fases em três lotes, numa versão só.

| Fase | O que é | Situação |
|---|---|---|
| 1 | Dinheiro com fonte única | Feita |
| 2 | O limiar visível em todo portão | Feita; ver pendências (alguns portões novos sem leitor) |
| 3 | A busca que acha o sistema | Feita |
| 4 | O modo dev (`?dev=1`) | Feita |
| 5 | As empresas (porte, ramo, 12 ramos novos) | Feita |
| 6 | Caminhão e ônibus | Feita |
| 7 | Viagens (148 destinos novos) | Feita |
| 8 | A Copa e as Olimpíadas | Feita; integrações de fora ficaram (pendências) |
| 9 | Escolher o clube | Feita em parte (pendências) |
| 10 | A fama e os patrocínios | Feita em parte (pendências) |
| 11 | Saúde com histórico | Feita |
| 12 | A relação longa | Feita em parte (pendências) |
| 13 | O filho adulto | Feita |
| 14 | A velhice jogável | Feita |
| 15 | A cidade muda com você | Feita |
| 16 | Religião e fé | Feita |
| 17 | Crime com consequência longa | Feita |
| 18 | Compartilhar a vida (link e desafio da semana) | Feita |
| 19 | O modo rápido | Feita |

## 2. O que mudou, por pedido

O detalhe de cada fase está no plano, com a tabela do que cada ação muda no desenho. Aqui, o que o jogador encontra.

- **"As empresas em A mesa passam as mesmas situações"**: cada caso tem porte e ramo. O pequeno não recebe caso de S.A.
- **Caminhão e ônibus como ferramenta de trabalho**: oito veículos, habilitação C, D e E, frete com a conta antes, manutenção que quebra na estrada.
- **Mais lugares para viajar**: 148 destinos novos, com motivo, meio de transporte da época e destinos fechados com a data em que reabrem.
- **Copa e Olimpíadas**: o ciclo, a pré-lista, cada jogo com decisão, a volta para casa.
- **Escolher o clube**: a resposta vem com proposta ou com o motivo em número.
- **Fama e patrocínios**: contratos com marca real, valor, prazo e cláusulas; a renda de imagem é a soma dos contratos.
- **Dinheiro**: uma conta só, lida por todas as telas.
- **Portões e busca**: todo portão fechado diz o que falta; a busca acha por sinônimo.
- **Saúde, casal, filho adulto, velhice, cidade, fé, crime**: cada um com estado que dura, escolha com o efeito dito antes e desenho que muda.
- **Compartilhar a vida**: o resumo e a fita vão dentro do endereço (2.300 a 2.500 letras nas vidas medidas; limite de 3.600). Quem abre vê a vida, só para ler, e o jogo nem é carregado. O desafio da semana sai da data: dois aparelhos chegam à mesma largada.
- **Modo rápido**: o jogo anda sozinho até a decisão que pesa, resume o trecho em três linhas e deixa sair. É o mesmo motor.
- **Modo dev secreto**: `?dev=1`, seis largadas montadas pelas funções do próprio jogo; a vida fica marcada.

## 3. Problemas encontrados no caminho, por gravidade

**Graves (corrigidos antes de publicar)**
- **O pacote de produção não abria.** Os módulos da 57 não tinham regra de empacotamento; o empacotador os espalhou pelos pacotes do motor e o navegador parava com "Cannot access … before initialization". Nenhum teste pegou: só a abertura no navegador, na hora das capturas. Corrigido em `vite.config.ts` com pacotes próprios (`dados57`, `link57`, `motor-extras57`; o modo rápido vai com a fachada). Depois disso `scripts/pacotes-ciclo.mjs` acusa só os dois ciclos antigos.
- **A ficha criminal fechava para sempre os cargos que pedem idoneidade.** A reabilitação já existia, mas o portão do trabalho não a lia. Agora reabre.

**Médios**
- **Na mesa, o botão do modo rápido era texto solto por cima do conteúdo** (visto na captura). Virou botão com fundo.
- **A página "Ficha" do Submundo dizia "Nada ainda" para quem tinha condenação.** Agora aponta para a ficha da Justiça.
- **Erros de ambiente na bateria** (72 na 56): testes de tela terminavam antes de uma tela sob demanda carregar. O carregador passou a registrar as cargas em andamento e cada arquivo de teste de tela espera por elas. Na bateria completa desta versão: nenhum erro de ambiente.
- **A conferência das fontes mudou uma regra:** a China dispensa o visto de brasileiros desde junho de 2025 (prorrogado até o fim de 2028). O jogo passou a dispensar de 2025 em diante.
- **O modo rápido parava demais em algumas vidas** (de 12 a 51 paradas na primeira medida). As situações de rotina do trabalho e da casa deixaram de parar, e a saúde passou a parar: de 15 a 36.

**Leves:** a parada por idade do modo rápido se perdia quando o ano trazia uma decisão pequena; o compactador do link reservava mal o código de reinício do dicionário (pego antes do primeiro teste rodar).

**Já estavam resolvidos e não precisaram de obra:** os itens 17, 50, 109 e 123 da lista de bugs (tratados na 55).

## 4. O que muda na tela

Cada sistema novo tem um desenho com atributos que os testes leem (`cenaDa…57`). Das fases 13 a 19:

| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Escrever ou mudar o testamento | A folha no cartório, com as partes | Enquanto valer |
| Escolher a rotina da velhice | A semana desenhada, com as ocupações | Enquanto a rotina durar |
| O bairro muda | A rua com o que chegou (metrô, praça, enchente) e o valor do imóvel | Fica na história do imóvel |
| Entrar numa comunidade de fé | O salão com a gente de lá e o seu lugar | Enquanto frequentar |
| Sair da prisão | A linha da pena, a condicional e a tornozeleira | Até a reabilitação |
| Abrir um link de vida | A fita: a linha do nascimento à morte, um ponto por marco | — |
| Parar no modo rápido | O trecho andado, uma marca por ano | Até seguir ou sair |

**O que ficou só no texto:** o desafio da semana (um cartão na tela inicial, sem desenho) e o aviso de vida rápida na tela final.

## 5. Testes

- **Bateria completa** com o código parado: 423 arquivos, **4.471 testes passaram, 12 estouraram o limite de 20 segundos, 4 pulados**. Nenhum erro de ambiente.
- **As 12 falhas eram só de tempo.** Rodei a bateria sem o limite que as versões anteriores usam na linha de comando (`--testTimeout=200000`; o relatório da 55 já registra cerca de 11 testes antigos acima de 20 s nesta máquina). Os nove arquivos, repetidos com esse limite: **212 testes passaram, nenhum falhou**. Oito desses testes são antigos e não foram alterados; quatro são simulações da 57 (200 a 300 vidas), que ganharam limite próprio no arquivo.
- **Depois da bateria** entraram: o empacotamento, o botão do modo rápido, o apontamento da ficha e o roteiro de capturas. Rodaram de novo os arquivos ligados a isso (17 testes, todos passaram), o TypeScript e o pacote. **A bateria completa não foi repetida depois desses quatro acertos.**
- **Medidas das fases 13 a 19:**
  - filho que cuida: veio em 131 de 150 vidas de quem ajudou e em 55 de 150 de quem negou;
  - velhice: em 41 anos depois dos 66, o maior intervalo sem escolha nova foi de 2 anos;
  - bairro: 47 fatos em 400 anos de imóvel; a casa de 278 mil vai a 308 mil com metrô e a 255 mil com violência;
  - condicional com tornozeleira: quem descumpre é pego em 121 de 200;
  - dez anos depois da prisão (10 vidas, pedindo uma chance por ano): as 10 com trabalho, nenhuma de volta à Justiça;
  - modo rápido (10 vidas do berço à morte): média de 24,4 paradas, de 15 a 36; o motor leva de 1 a 2 segundos por vida inteira; uma vida de 40 anos deu 188 entradas iguais, uma a uma, no modo rápido e ano a ano;
  - link: uma vida de 74 anos coube em 2.484 letras.
- **O tempo de 15 minutos por vida não foi medido com gente jogando.** O que está medido é o número de paradas; com meio minuto por parada dá cerca de 12 minutos. É estimativa.
- **Navegador (pacote de produção, 1366 e 390 px):** a tela inicial com o desafio, a vida aberta pelo link, a tela final da vida rápida, o modo rápido parado, a estrada, o jogador, a velhice e a ficha abriram sem erro e sem rolagem lateral. No celular, "Viver mais um ano" e o botão do modo rápido ficam na barra fixa.
- **TypeScript:** sem erros. **Pacote de produção:** montado.

**Testes antigos alterados, e por quê**
- `mundo.setup.ts`: os arquivos de teste de tela passam a esperar as cargas sob demanda antes de fechar.
- `profissao`, `sucessao`, `navegacao`: alterados nas fases 1 a 12 (a fonte única do dinheiro, a partilha com testamento, as entradas novas da busca). Nenhum critério foi baixado.

## 6. Arquivos antigos alterados

52 arquivos que já existiam foram tocados (482 linhas a mais, 81 a menos). Os de comportamento:

- **Motor:** `ano.ts` (a morte cumpre o testamento), `acoes.ts` (carência do plano), `criacao.ts` (a marca do desafio), `fachada.ts`, `tipos.ts`, `sistemas/trabalho.ts` (corpo e ficha nos portões), `sistemas/dinheiro.ts`, `sistemas/sucessao.ts`, `sistemas/legado.ts`, `sistemas/romance.ts`, `sistemas/selecao.ts`, `sistemas/negocio.ts`, `sistemas/gestao.ts`, `sistemas/notoriedade.ts`, `sistemas/perseguir.ts`, `sistemas/autoescola.ts`, `sistemas/personalizacao.ts`, `conteudo/sistemicos.ts`, `conteudo/acontecimentos53Negocios.ts`, `dados/negocios.ts`, `dados/ocupacoes.ts`, `v43/empresa/empresa43.ts`, `v55/ponte/ponte55.ts`.
- **Tela:** `App.tsx` (a porta do link), `useVida.ts`, `telas/Jogo.tsx` (a barra do modo rápido), `telas/Fim.tsx`, `telas/Inicio.tsx`, `telas/Legado.tsx`, `jogo/Momento.tsx`, `jogo/Dinheiro.tsx`, `jogo/Margem.tsx`, `jogo/Pessoas.tsx`, `jogo/Tempo.tsx`, `jogo/Trabalho.tsx`, `jogo/VidaConcreta.tsx`, `jogo/Voce.tsx`, `navegacao.ts`, `novidades.ts`, `novidadesVersao.ts`, `util/sobDemanda.tsx`, `v15/celular/Celular.tsx`, `v40/Concursos404.tsx`, `v40/CentralDoCrime404.tsx`, `v43/Empresa43.tsx`, `v52/cartao52.ts`.
- **Montagem:** `vite.config.ts`.

## 7. Fontes

As 31 linhas que estavam marcadas para conferência foram revistas em 18/12/2026: 13 por busca em fonte pública naquele dia, 18 relidas contra o que se sabe da lei ou do fato, sem busca própria (o documento diz qual é qual). Ressalvas que ficaram escritas:

- o decreto baiano de 15/01/1976 que liberou os terreiros aparece com dois números em fontes diferentes (25.095 e 1.202); o jogo não cita o número;
- a lei da tornozeleira de 2010 valia para saída temporária e prisão domiciliar; usá-la na condicional é abstração do jogo;
- o prazo de reabilitação dos outros países vem das versões anteriores e não foi refeito;
- os anos de início dos ramos de negócio e de chegada de várias marcas são aproximados.

## 8. Pendências conhecidas

- **Fase 2:** os portões da acreditação do hospital e os números do bicho e da torcida; os sistemas das fases 11 a 17 ainda não inscrevem os seus portões no registro (cada tela diz o que falta, mas não pelo formato único).
- **Fase 8:** o técnico de seleção jogando o mesmo torneio pelo banco, o agente vendo o agenciado valorizar e a viagem de torcedor ao mesmo torneio.
- **Fase 9:** escolher a peneira da base; o conflito entre o patrocinador do clube e o do atleta.
- **Fase 10:** todas as telas lendo a mesma leitura do nome (com teste); o seguidor que sobe sozinho (item 126); o limiar da política (item 112); as vidas 13 e 15 da lista de bugs.
- **Fase 12:** guarda compartilhada (o filho mora numa casa só) e o custo da ajuda paga em casa.
- **Fase 15:** o time da cidade só comenta onde a tabela da liga já está viva.
- **Fase 18:** sem servidor não há placar do desafio; compara quem troca o link. O desafio usa a mesma lista de 12 cidades brasileiras.
- **Fase 19:** o modo rápido responde o que é pequeno pela primeira opção livre; não aprende o gosto do jogador.
- **Capturas:** a vida do jogador abre em Caminhos › Trabalho sem um desenho da 57 na primeira dobra; não fotografei a Copa em andamento.
- **Bateria completa** não repetida depois dos quatro últimos acertos (seção 5).

## 9. Publicação

- **Commit** `364c0f96`, enviado em 18/12/2026 para `main`, `claude/vida57` e `claude/fix-pos-rework3-playtest` (o ramo que o site acompanha; o envio só para `main` não atualiza o site).
- **Site** (https://vida-game.pages.dev/), conferido pelo conteúdo num navegador de 390 px: o desafio da semana aparece na tela inicial; o link da vida de teste abriu a vida certa, com os 24 pontos da fita, e "Jogar a minha vida" levou à tela inicial; nenhum erro de página; o texto das notas da versão 57 está no arquivo de notas publicado.
- **Não conferido no site:** a janela de novidades abrindo sozinha para quem já jogava (no navegador de teste, sem vida salva, ela não apareceu na tela inicial) e uma vida jogada no modo rápido do começo ao fim.

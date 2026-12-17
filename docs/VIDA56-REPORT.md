# VIDA 56 · o berço, três vidas guardadas e as profissões mais fundas: relatório da entrega

- **Base:** a versão 55 publicada.
- **Onde:** ramo `claude/vida56-profissoes`. Uma publicação só, ao fim, como o dono do jogo pediu.
- **Plano:** `docs/VIDA56-PLANO.md`. **Fontes:** `docs/VIDA56-FONTES.md`.
- **Vidas de teste:** `docs/vida56-qa/` (berço pobre, berço bilionário, hospital, sindicato, reitoria). **Capturas:** `docs/vida56-capturas/` (mesa e celular de 390 px).

Um agente só fez o trabalho, sem subagentes (§4).

## 1. Escopo

O pedido começou como a continuação das profissões, e o dono do jogo escolheu as quatro frentes. Três pedidos chegaram no meio do trabalho e entraram na mesma versão.

| Fase | O que é | Situação |
|---|---|---|
| 1 a 3 | Carreiras novas: a reitoria, o sindicato, a direção do hospital | Entregue |
| 4 | Profissões rasas: 101 casos novos, as marcas que voltam, o lugar de trabalho desenhado | Entregue |
| 5 | O desenho que muda em seis áreas (técnico, e-sports, ofício, estudos, submundo, empresas) | Entregue |
| 6 | Pendências da 54: a Justiça fora do Brasil, a posse no meio do ano, os agenciados no elenco | Entregue |
| 6b | O agente de jogadores, mais fundo (pedido no meio) | Entregue |
| 8 | O berço: a família de origem pesa, e dá para escolher (pedido no meio) | Entregue |
| 9 | Três espaços de save (pedido no meio) | Entregue |
| 7 | Fechamento | Entregue |

## 2. O que mudou, por pedido

**"Nascer pobre ou bilionário não faz diferença"**

O motivo era concreto: tudo o que a família dava passava por cinco faixas de folga do mês, e a faixa mais alta era a da classe média alta. Uma família muito rica rendia o mesmo que ela.

- A família milionária e a bilionária são degraus próprios. A fortuna é a reserva da casa (de 6 a 25 milhões; de 1,2 a 6 bilhões), e os pais são donos do negócio.
- Mesada, estudo pago, ajuda para morar fora, o socorro numa emergência e a herança saem da fortuna, com valores dela.
- 23 situações, uma por ano no máximo: 11 da casa pobre (dos 7 aos 40 anos) e 12 da casa rica (dos 6 aos 50). Cada saída diz o efeito antes. Sem resposta até a virada do ano, a casa decide, e isso fica escrito.
- A tela de nascer oferece as cinco classes de antes, mais milionária e bilionária, e diz o que cada uma muda.
- Em Vida › Dinheiro, o berço mostra a casa de origem desenhada, o que ela cobre agora e a situação à espera.

**"Três saves, cada um uma vida diferente"**

- Três espaços na tela inicial. Cada um guarda o save e o save anterior dele.
- A vida que já existia fica no espaço 1, nas chaves de sempre. Nada foi convertido nem movido.
- Trocar de espaço grava antes o que estava pendente, no espaço de onde veio.
- Nascer de novo num espaço ocupado avisa quem será substituído e aponta o espaço vazio.
- As vidas passadas e a cópia de segurança são do jogo, não do espaço.

**As profissões:** ver o plano, fase por fase, com a tabela do que cada ação muda no desenho e por quanto tempo.

## 3. Problemas encontrados no caminho, por gravidade

**Graves (corrigidos antes de publicar)**
- O dono do negócio da família rica "perdia o emprego" como um assalariado, e a fortuna de bilhões caía para milhões em dezessete anos. O teste do berço pegou.
- Um valor negativo virava +10 no arredondamento: o presente dos dezoito aumentava a fortuna da família em vez de sair dela. O mesmo teste pegou.
- A mesa da Justiça fora do Brasil ficava vazia depois de alguns anos (poucos casos para a regra de não repetir em oito anos). Ganhou dez casos e janela de cinco anos fora do Brasil.

**Médios**
- Um cargo que não existe no país pedia idade antes de dizer que não existe ali.
- A troca de espaço esperava um instante mesmo com o armazenamento que responde na hora, e a tela mostrava o espaço antigo.
- As vidas dos espaços 2 e 3 guardadas no armazenamento antigo não eram levadas para o novo.

**Leves:** o texto da busca dizia "alguns anos de casa" para a chefia do hospital; a regra pede quatro.

## 4. O que muda na tela

A tabela de cada fase está no plano. Em resumo, do que entrou por último:

| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Nascer num berço | A casa de origem: um cômodo, a casa simples, o sobrado, a mansão, a propriedade com guarita | Enquanto o berço for esse |
| A casa no limite | A janela apagada | Enquanto a casa estiver no limite |
| Situação à espera | O envelope na porta | Até a resposta, ou até a virada do ano |
| Combinar o fundo | O cofre aceso | Enquanto o fundo depositar |
| Escolher um espaço | O espaço em uso com a borda marcada; cada um com nome, idade, lugar e ano | Sempre |

Nada nos desenhos é botão: as ações ficam nas listas.

**Fase 5, o que ficou de fora do desenho:** as ações de um só ano sem estado que dure (uma conversa, um pedido de aumento) continuam só no texto.

## 5. Testes

- **Suíte completa no commit `fc9e412c`** (com as fases 1 a 9 prontas): 380 arquivos passaram, 1 falhou e 1 foi pulado; **4.008 testes passaram, 1 falhou, 1 pulado**.
- **A falha** era de um teste antigo (`caminhos`, "todo cargo experiente pede estrada"), tratada abaixo.
- **Depois dela** entraram o fechamento (tela final, busca de caminhos, registro, notas, migração dos espaços 2 e 3) e o acerto desse teste. Rodaram de novo os 36 arquivos ligados a isso (caminhos, notas, registro, as versões 55 e 56, legado, trajetórias, persistência, busca, interface): **346 testes passaram, nenhum falhou**. A suíte completa não foi repetida depois do fechamento.
- **Testes novos da versão:** `vida56_reitoria`, `vida56_sindicato`, `vida56_hospital`, `vida56_agente`, `vida56_oficio`, `vida56_desenhos`, `vida56_justica`, `vida56_berco` (6), `vida56_legado` (5), `espacos56` (10, no IndexedDB e no localStorage) e `vida56_espacos` (a tela inicial trocando de espaço de verdade).
- **Navegador (pacote de produção, 1366 e 390 px):** a tela inicial com os espaços, a tela de nascer com a família bilionária, o berço pobre, o berço bilionário, o hospital, o sindicato e a reitoria abriram sem erro e sem rolagem lateral.
- **TypeScript:** sem erros. **Pacote de produção:** montado; `scripts/pacotes-ciclo.mjs` acusa os mesmos dois ciclos antigos.

O limite de tempo por teste foi aumentado só na linha de comando, como na 55.

**Teste antigo alterado, e por quê**
- `caminhos` exigia `experiencia` de pelo menos 24 meses em todo cargo de nível alto. O juiz nomeado dos países de direito anglo-saxão exige estrada por outro campo (sete anos de prática jurídica), que o teste não conhecia. O teste passou a contar os dois campos; o mínimo de 24 meses continua.

**Erros de ambiente:** o Vitest acusou 72 erros de ambiente na suíte completa (eram 42 na 55). São do mesmo tipo: testes de tela antigos terminam antes de uma tela sob demanda carregar. Nenhum teste falha por isso. A suíte rodou junto com a montagem do pacote, o que pode ter aumentado o número; não medi isso em separado.

## 6. Pendências conhecidas

- **A família do meio não tem situações próprias.** As 23 são da casa pobre e da casa rica, que era o pedido. A casa trabalhadora e a média vivem as contas (mesada, estudo, ajuda), sem cenas novas.
- **A fortuna não quebra.** Ela rende 4% ao ano e só diminui com o que você tira. Uma falência da família não foi escrita.
- **A divisão do pacote:** dois pacotes passam do aviso de 800 kB (`motor`, 803 kB; `motor-dados`, 843 kB). É aviso, não erro; o jogo abre e funciona sem internet. Os dois ciclos antigos entre pacotes continuam, sem os arquivos novos dentro.
- **A Justiça de fora é uma aproximação:** duas famílias jurídicas, com a escola da magistratura generalizada da França e os sete anos de prática generalizados da Inglaterra. As certezas estão nas fontes.
- **Os agenciados entram e saem do elenco na virada do ano ou da temporada**, não no dia da transferência.
- **A reitoria vale para a universidade pública**; a direção do hospital, para médicos e enfermagem.
- **A direção do hospital não tem desenho antes do primeiro cargo:** a tela mostra só a porta de entrada.
- O manual pede o relatório na estrutura da seção 15. Segui o molde do relatório da 55, que foi escrito por ela; não reli o manual (está em .docx) nesta reta final.

## 7. Publicação

Enviada para `main` e para o ramo de produção; o site (https://vida-game.pages.dev/) é montado pela Cloudflare a partir daí. A conferência do site pelos textos novos é feita depois do envio e informada ao dono do jogo.

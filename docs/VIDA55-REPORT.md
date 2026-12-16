# VIDA 55 · a vida contada até o fim: relatório da entrega

- **Base:** a versão 54 publicada (`71e32d1e`).
- **Onde:** ramo `claude/vida55-bugs`. Uma publicação só, como o dono do jogo pediu.
- **Plano e registro dos 138 itens:** `docs/VIDA55-PLANO.md`. **Fontes:** `docs/VIDA55-FONTES.md`.
- **Vidas de teste:** `docs/vida55-qa/`. **Capturas:** `docs/vida55-capturas/` (mesa e celular de 390 px).

Um agente só fez o trabalho, sem subagentes (§4).

## 1. Escopo

Entraram os 138 bugs da lista e as sugestões 1 a 18. Ficaram de fora, por decisão do dono do jogo, as sugestões 19 a 21: vaga de astronauta garantida, relações que nunca esfriam e proibição do carro a gasolina em 2050.

## 2. Os 138 itens

| Situação | Itens |
|---|---|
| Corrigido | 124 |
| Não reproduzido | 8 |
| Intencional, com explicação | 5 |
| Já resolvido antes | 1 |

## 3. Problemas por gravidade

**Graves**
- **O pacote de produção abria em branco** ("Cannot access before initialization"). Os módulos da 55 não tinham lugar na divisão do pacote e fechavam um ciclo. Nenhum teste via; a conferência no navegador viu. Corrigido antes de publicar, e `scripts/pacotes-ciclo.mjs` passa a medir isso. Os ciclos que restam são os mesmos da versão 54.
- Um erro num cartão da criação dos filhos apagava a tela inteira.
- O jogo do bicho por dentro estava sem tela desde a 53.
- Trocar de ofício apagava as obras, e a tela final não via o crime, o samba, a torcida e as empresas.

**Médios:** idades e anos contados no fim do ano, calendário eleitoral, extrato sem nome, limites que a tela não dizia, textos fora da época.

**Leves:** repetição de frases, concordância, botões no celular.

## 4. As sugestões e o que muda na tela

| Sugestão | Na tela |
|---|---|
| 1 Tela final | O legado com todas as trajetórias, as medidas do último ano e as conquistas |
| 2 Busca e "o que falta" | A mesma lista nas três buscas, com os requisitos. Sem resultado exato, a busca corrige a palavra (`v55/buscaParecida55.ts`): lojas, carros, faculdade, catálogos, vinhos, carreiras e Menu |
| 3 Extrato | Cada entrada e saída com o seu nome |
| 4 Cotidiano | Frases em rodízio, filtradas por ano e país |
| 5 Celular | Faixa do botão, "Nascer" à vista, fechar maior |
| 6 e 17 Bicho e crime | A tela do bicho, o trabalho grande, a sua parte, o informante |
| 7 e 9 Samba e torcida | As notas, o acesso, a queda e o que falta para subir |
| 8 Cinema | A porta de entrada à vista (o filme em seis etapas já existia) |
| 10 Aposentadoria | Os anos que faltam |
| 11 Técnico | O desenho do time e a escalação |
| 12 e 16 Política | A pesquisa explicada, o legado em fatos, o fim do partido clandestino |
| 13 Guerra | Racionamento, chamado, frente e volta |
| 14 Música | O que falta para viver disso e os lançamentos |
| 15 Empresa | O negócio em Minhas empresas e a passagem |
| 18 Criação | Para onde a escolha puxou |

## 5. Testes

- **Suíte completa no commit `3cf593f5`:** 371 arquivos passaram e 1 foi pulado; **3.936 testes passaram, nenhum falhou, 1 pulado**. O Vitest acusa ainda 42 erros de ambiente (ver Pendências).
- **Depois dela** só mudaram uma linha das notas da versão e os documentos; os testes das notas rodaram de novo.
- **Rodada anterior, antes dos últimos acertos (`1d6878a1`):** 9 falhas, todas tratadas.
- **Navegador (pacote de produção, 1366 e 390 px):** técnico, música, negócio, empresa, guerra e fim abriram sem erro e sem rolagem lateral.
- **TypeScript:** sem erros.

O limite de tempo por teste foi aumentado só na linha de comando (`--testTimeout=200000`): nesta máquina, cerca de 11 testes antigos passam de 20 segundos, também na 54.

**Testes antigos alterados, e por quê**
- O texto mudou de propósito: `rework7` ("na semana há 3 anos") e `vida43Campanha` (aceita o feminino).
- O CSS do botão no celular mudou de formato: `rework6`.
- O cenário sorteado mudou: `profissao`, `rework1241`, `vida30Vida`, `vida38Cotidiano`, `fixPosPlaytestHumano` (motor e tela) e `fechamentoMundo` (a vida já tinha outra filha).
- A vida do teste se passa em 2056, quando a loja tem menos carros a combustão: `vida21Catalogo` e `veiculos4` passaram a rodar em 2030; `att3` compra o zero mais barato.

## 6. Pendências conhecidas

- Datas sem fonte confirmada estão marcadas em `docs/VIDA55-FONTES.md`.
- `navegacao.test.tsx` termina antes de telas sob demanda carregarem, e o Vitest acusa erros de ambiente. Já acontecia na 54; os testes passam.
- Dois ciclos antigos entre pacotes continuam, sem efeito no jogo aberto.

- A correção de palavras não vale nas buscas menores (contatos, clubes, armas, tatuagens). Carros, catálogos e vinhos usam a mesma regra, sem teste próprio de palavra errada.

## 7. Publicação

Enviada para `main` e para o ramo de produção; o site (https://vida-game.pages.dev/) é montado pela Cloudflare a partir daí. A conferência do site pelos textos novos é feita depois do envio e informada ao dono do jogo.

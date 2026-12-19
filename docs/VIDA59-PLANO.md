# VIDA 59 — Plano: fechar o que a 58 deixou aberto

- **Base:** a versão 58 publicada (`claude/vida58`, `e9444560`). Ramo de trabalho: `claude/vida59`.
- **Pedido do dono do jogo (19/12/2026):** "faça tudo" sobre a lista de pendências da 58 (seção 8 de `docs/VIDA58-REPORT.md`): os 18 itens abertos e os 19 em parte de `docs/Sugestoes/vida-lista-de-bugs-v57.md`, a fase 16 inteira, o resto das fases 6 a 9, 11, 12 e 15, e as medidas que ficaram por fazer.
- **Situação deste documento:** escrito por mim a partir do pedido; o dono do jogo aprovou o conteúdo ("faça tudo"), não este texto. As decisões da 58 continuam valendo (uma publicação só, as seis abas, o Celular só com mensagens e atalhos).
- **Execução:** um agente só, sem subagentes (Manual, seção 4).
- **Ordem:** a da seção 16 do Manual: corrigir o que contradiz, completar o parcial, integrar, e só então a interface.

O que cada item pede está na lista de bugs e no plano da 58 (`docs/VIDA58-PLANO.md`); este plano só diz o que falta de cada fase.

## Lote A — O que ainda se contradiz

| Fase | Itens | O que falta |
|---|---|---|
| A1. Datas e idades | 10, 14, 18, 22, 45, 49 | Uma função de "há N anos"; o torneio com o ano em que foi disputado; a idade da pessoa igual no perfil e no match; trajetória que fecha na saída; os anos de casamento com uma conta só. |
| A2. Texto no contexto | 9, 13, 43, 44, 46, 48 | Gênero nos textos antigos; parente novo apresentado; elenco sem homônimo; o convite com o clube certo; "bicos" fora do prontuário; entrevista da estrada; o marco de fretes contando o que foi feito. |
| A3. Dinheiro | 15, 17, 39, 45, 47 | O marco de patrimônio lendo o patrimônio mostrado; a imobiliária (títulos, orçamento, financiamento quitado); "seu trabalho" de quem vive de frete; "dinheiro seu, ainda não há"; os saltos de conta e a dívida sem origem. |

## Lote B — A 57 fechada

| Fase | Itens | O que falta | Modelo |
|---|---|---|---|
| B1. Ônibus e van | 35 | O ano do motorista de ônibus (linha, escala, lotação, atraso); o serviço do dono de van. | Temporada |
| B2. Viagens | 36 | O motivo como primeira escolha; "primeira viagem de avião" e a retrospectiva lendo as viagens da 57. | Projeto |
| B3. Pena e ficha | 41 | Condicional e tornozeleira depois da confissão; a ficha fechando cargos de idoneidade; o histórico listando o que consta. | Travessia |
| B4. Empresa | 42 | A crise do primeiro ano com saídas; os casos da mesa por ramo. | Campo |
| B5. Aposentadoria | 38 | A entrada da travessia quando o requisito fecha. | Travessia |
| B6. Busca | 40 | O ofício exato primeiro; o filtro "ao alcance" avisado quando zera o resultado. | — |

## Lote C — A família enxerga a casa

| Fase | Itens | O que falta | Modelo |
|---|---|---|---|
| C1. Cônjuge | 1, 2 | Sócio ou gerente da família na empresa; financiar o estudo dele; o texto de reduzir a jornada em casa rica. | Laço |
| C2. Filho | 3, 5 | Escolher o curso, intercâmbio, montar o consultório ou a loja; escola particular e babá na infância. | Criação |
| C3. Escala | 6, 8 | Genro e parentes lendo a posse da casa; preços de luxo na faixa mais alta; capital próprio na agência. | — |

## Lote D — O jogo que se deixa navegar

| Fase | Itens | O que falta |
|---|---|---|
| D1. Resto da 14 | 24, 25 | O endereço reabre o lugar ao recarregar; os botões fixos não cobrem conteúdo. |
| D2. Resto da 15 | 26, 27, 28 | O Menu com rótulo visível; o Celular com mensagens, notificações e atalhos; "No mundo" dentro de Fama; os cartões do Hoje e das Vidas passadas com destino; Eu e não Você. |
| D3. Fase 16 | 29, 30, 31, 33 | Cabeçalho compacto no Eu; números uma vez por tela; selos de pendência em todas as abas; contradições da Saúde e do círculo de Pessoas; rótulos que não cortam; fileira que mostra que rola; a inicial na largura da mesa e no tema; as entradas certas (Aparência, Redes, Tatuagens, Hoje). |

**O que muda na tela (lotes B e C):**

| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Escolher a linha do ônibus | O painel do ano com a linha e a lotação | O ano |
| Parente na empresa | O nome dele na ficha da empresa | Enquanto trabalhar lá |
| Montar o consultório do filho | A linha na ficha do filho | Para sempre |
| Cumprir condicional | A ficha com o regime e a data do fim | Até o fim da pena |

## Fechamento

1. As medidas devidas: mortalidade (500 vidas), empresas por ramo no ano 1, renda de 15 anos de autônomo, textos da tela final (30 vidas), paradas do modo rápido.
2. Notas da versão, capturas em 1366 e 390 px.
3. Bateria completa depois do último commit de código.
4. Fontes em `docs/VIDA59-FONTES.md`.
5. Relatório na estrutura da seção 15 do Manual, com a conta item a item.
6. Uma publicação só, e a conferência do site pelo conteúdo.

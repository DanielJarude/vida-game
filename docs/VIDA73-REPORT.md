# VIDA 73 · Do seu jeito: os nomes, o estilo e a compra rápida

Pedido em 27/12/2026. Feito em 27 e 28/12/2026, no ramo `claude/vida73`, por um agente só e num núcleo só.

## 1. Escopo e interpretação

| Pedido | Como foi entendido |
|---|---|
| Demora para comprar o que se quer | Menos toques, sem perder o desenho da loja que agradou |
| Viagens em duas partes | Uma lista só; nenhuma viagem, regra ou preço retirado |
| Conversas mal escritas | Reescrever as falas da VIDA 72 com frase cortada, resposta sem sentido ou fato inventado |
| A mesma mensagem ao clicar | Respostas que variam nas relações e nas ações, como assinar contrato |
| Nome do filho ou da filha | Escrever o nome no nascimento, também de gêmeos e na adoção |
| Mais tatuagens, projetos, cortes | Conteúdo novo desenhado, nas mesmas telas |
| Nome dos pais "e etc." | Mãe, pai, avós e irmãos, na criação da vida |
| Olimpíada sem medalha, e outras competições | Corrigir e conferir todas as competições |

## 2. O que foi auditado

Lojas e busca (`v69/loja`, `jogo/material`), viagens (`v14`, `v57`, `experiencias`), conversas (`v72/dados`), respostas das
ações, criação e nascimento, aparência e tatuagens, esporte profissional, escola, tiro, farda e a galeria. No navegador: o
jogo empacotado, no celular (390 px, claro) e no computador (1280 px, escuro); a criação, só no celular.

## 3. Problemas achados

**Altos**
- Títulos e medalhas da temporada não ficavam registrados: o ouro olímpico não aparecia em lugar nenhum. O mesmo valia
  para outros campeonatos, a olimpíada da escola, o tiro e a farda.
- Tocar em "Continuar" enquanto o jogo carregava não fazia nada, e nada avisava. Estava no ar na 72: o primeiro toque se
  perdeu e o segundo, 26 segundos depois, entrou. Achado na conferência desta versão.
- Num celular lento, a vida salva podia aparecer como "Espaço vazio": se o banco do aparelho não abria em 4 segundos, o
  jogo desistia e mostrava a reserva, vazia. Os dados continuavam no aparelho. Achado no emulador, ao instalar a 73 por
  cima da 72; já existia. É a causa provável da pendência da 71.1 ("uma vida sumiu ao reabrir").

**Médios**
- Três catálogos de viagem na mesma tela; Paris aparecia em três lugares.
- 28 botões repetiam a mesma resposta em mais da metade dos usos.
- Cerca de 500 falas com defeito de texto.

**Baixos**
- O ouro saía marrom no tema claro.
- Regiões de viagem "desde R$ 0", por causa de lugares fechados (criado e corrigido nesta versão, não foi ao ar).
- Um projeto de tatuagem com nome repetido.

## 4. O que mudou

- **Loja.** A busca fica no alto; o setor abre direto nas seções com os produtos de todas as lojas; "Comprar" está no
  cartão. "Por loja" continua ao lado.
- **Viagens.** `src/motor/v73/viagens73.ts` junta os três catálogos por lugar (238 na vida testada). Na página do lugar
  escolhem-se motivo, companhia e dias.
- **Conversas.** 13 arquivos de `v72/dados` revisados.
- **Respostas.** 91% de respostas diferentes em 5.735 usos de 49 botões (antes, 65%). Nenhum botão abaixo da metade.
- **Nomes.** Campos na criação ("Família") e no nascimento. Campo vazio fica com o nome sorteado.
- **Estilo.** 40 tatuagens, 26 projetos, 16 cortes, 8 barbas e bigodes, 6 tintas, mais sombras, batons e blushes.
- **Medalhas.** Registro no currículo esportivo, na galeria e, no Brasil a partir de 2016, o prêmio em dinheiro do comitê
  olímpico. Vidas salvas recuperam o que já tinham ganhado.
- **Continuar.** O toque fica guardado, aparece "Abrindo a sua vida…" e a vida abre sozinha.
- **Vida salva em celular lento.** O jogo espera o banco por até 90 segundos (20 na primeira vez). Se ainda assim não
  abrir, avisa que as vidas não foram apagadas e pede para abrir de novo antes de começar outra.

## 5. Navegação e medidas (celular)

| Tela | De onde se chega | Toques | Como volta | Altura antes | Altura agora |
|---|---|---|---|---|---|
| Comprar um casaco | Dinheiro → Compras → Moda → Casacos → Comprar | 5 (antes 7: loja, seção e produto) | "← Seções" | 3,8 telas (Moda) | 2,9 (Moda); 4,8 (lista) |
| Comprar pela busca | Dinheiro → Compras → escrever → Comprar | 3 e a palavra | "Limpar busca" | – | 1,6 |
| Viagens | Dinheiro → Viagens | 2 | "← Dinheiro e lugares" | 4,1 | 3,2 |
| Nomes da família | Nascer → Família | 2 | "← Voltar" | – | 2,3 |
| Tatuagens | Eu → Aparência → Tatuagens | 3 | "← Eu" | – | 4,2 |
| Galeria | Carreira → Trabalho → Minha carreira | 3 | "← Carreira" | 3,3 | 3,5 |

Duas telas passam da meta de cerca de 4 alturas do manual: a lista de casacos (4,8, com 16 produtos) e as tatuagens (4,2).
Sem rolagem lateral, sem letra abaixo de 13 px e sem erro de console nas telas abertas.

Capturas em `docs/vida73-capturas/` (`antes-*` é a 72 no ar; `depois-*`, esta versão).

## 6. Preservado

Regras, preços e efeitos das viagens; a loja por loja; os desejos e a comparação; o sorteio das vidas (texto não gasta
sorteio); as vidas salvas. A tela antiga de viagens (`v14/viagens/Viagens14.tsx`), que mais ninguém usava, foi apagada.

## 7. Testes e resultados

Rodada completa em 28/12/2026, 40 partes: 5.786 passaram, 13 pulados, 7 falharam. O que se fez com as 7:

- 4 esperavam o jogo de antes (as barbas novas, duas; a tela antiga de viagens; a frase fixa do e-mail). Testes
  atualizados e repetidos: todos passam (um deles precisou de uma segunda
  correção, porque a tela nova carrega sob demanda).
- 1 (`vida40Armas`, o susto com a arma em casa) estourou o tempo com duas filas no mesmo núcleo. Sozinho, passou (7 de 7).
- **2 continuam falhando** (`vida71_lida`: a renda do trabalhador rural e o desempenho do pescador). Já falhavam na
  rodada da VIDA 72. Medido nas duas versões: os números são iguais, vida por vida. Cada teste olha uma vida só; em 12
  vidas rurais, 2 passam do limite de 1,3 (a mediana é 1,09). Os testes não foram afrouxados.

Antes da rodada, seis testes das lojas ganharam o toque novo ("Filtrar", "Por loja") e passaram (43 de 43 nos três
arquivos). Depois dela: o toque em "Continuar" (10 de 10 nos dois arquivos) e o banco lento (54 testes de
armazenamento, com 3 novos; um antigo foi ajustado à marca nova).

Tipos: sem erro. Build: 54 pacotes na abertura, o mesmo número da 72. Simulação de títulos (futebol, basquete, vôlei,
futsal, lutas, tênis; 4 vidas de 8 anos em cada): todos registrados e na galeria.

## 8. Pendências e limites

- O prêmio em dinheiro da medalha só existe para o Brasil, de 2016 em diante.
- Títulos de times e copas entram na galeria no fechamento da temporada.
- Nos e-sports, só o Mundial vira troféu (decisão da VIDA 37). A conferência simulada não cobriu os e-sports.
- Os dois testes de `vida71_lida`, acima: decidir o limite de renda do trabalhador rural e do desempenho do pescador.
- As barbas novas são só para quem joga escolher; as pessoas do mundo não as usam ainda.
- O build ainda avisa 7 ciclos entre pacotes.

## 9. Publicação

App do Android: VIDA 73, código 7300. No emulador, sem internet, instalou por cima da 72 com a vida mantida, entrou nela,
fechou à força e reabriu. Não testado em aparelho real.

Site: publicação autorizada em 27/12/2026, só para esta versão. O estado no ar é conferido depois do envio, fora deste
arquivo.

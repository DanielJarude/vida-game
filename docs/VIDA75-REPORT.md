# VIDA 75 · Mais para vestir, dirigir, morar e fabricar

Data: 29/12/2026. Ramo `claude/vida75`. Base: VIDA 74.

## 1. O pedido e o que foi entregue

| Pedido | Entregue |
|---|---|
| Expandir os cabelos | 24 cortes novos |
| Melhorar a interface de barba e cabelo | Tela nova, com a prévia aprovada antes |
| Expandir as roupas | 36 peças e calçados |
| Expandir os carros e veículos | 58 modelos: carros, motos, bicicletas, barcos e aviões |
| Expandir as moradias | 24 tipos, cada um no seu país ou região |
| Expandir os produtos das lojas | 28 coisas, cada uma com o que fazer |
| Expandir os produtos das empresas | 87: 48 nos dez ramos grandes e 39 nos negócios menores |

## 2. A tela de barba e cabelo

Antes, a figura ocupava a primeira tela e as opções ficavam embaixo: escolher um corte escondia o rosto. Agora o rosto fica
à vista no alto enquanto se escolhe, com o "antes" pequeno ao lado, e as escolhas se dividem em Corte, Cor e fio, Barba e
Maquiagem. Os cortes se separam por comprimento.

## 3. O que cada item novo respeita

- **Época:** o que tem data de chegada só aparece a partir dela.
- **Lugar:** moradias e parte dos veículos só existem onde existem de verdade; máscara de mergulho só perto da água.
- **Desenho próprio:** cada item foi visto em imagem; sete veículos e o slackline foram redesenhados depois disso.
- **Agroindústria e laticínio** não tinham produto nenhum para lançar: ganharam cinco cada.

Ficam de fora dos produtos novos o museu, o zoológico, o parque e os negócios próprios (salão, oficina e outros): o jogo não
usa lançamento de produtos neles.

## 4. Defeito antigo achado e corrigido

A casa de praia e a palafita, da VIDA 40, nunca apareciam à venda no Brasil: as cidades brasileiras não traziam o dado
"litoral", só as de fora. Agora aparecem em 18 e em 13 cidades. Um teste cobra que todo tipo de casa exista em alguma cidade.

## 5. Telas

| Tela | Aparelho | Altura |
|---|---|---|
| Corte | celular, claro e escuro | 3,0 a 3,9 telas |
| Cor e fio, Barba, Maquiagem | celular, claro e escuro | 2,6 a 3,4 |
| As mesmas | computador, claro | 1,8 a 2,3 |

Sem rolagem lateral, sem letra abaixo de 13 px, sem erro de console. Capturas e folhas de desenho em `docs/vida75-capturas/`.

Defeitos achados ao abrir no navegador, todos corrigidos:

- A versão montada não abria: os dados novos caíram num pacote que fechava um ciclo. Os testes não pegam isso.
- Ao rolar, a linha de abas cobria o rosto.
- As abas presas no alto não tinham fundo em "Eu", "Pessoas" e nos bens, e a página aparecia por trás. Era anterior à 75.

## 6. Testes

5.930 testes: 5.909 passaram, 8 falharam e 13 são pulados de propósito. Depois das correções, resta 1 falha.

Uma rodada completa, em 40 partes. Cada falha foi investigada e corrigida, e só o arquivo dela foi repetido:

- **Defeitos da 75:** sete produtos novos da loja da casa estavam sem ambiente, e quatro deles sem tipo e sem categoria nos
  filtros; a bicicleta Ceci saía igual à Andes, e ganhou a garupa.
- **Testes que não conheciam os itens novos:** a busca por "óculos" agora acha também os de realidade virtual (o primeiro
  resultado continua sendo da ótica); os dois ternos novos entraram na conferência dos cortes.
- **Auditoria dos retratos:** a tela de barba e cabelo passou a escrever a semente do rosto como o resto do jogo.
- **Uma continua falhando, sem ajuste:** a renda do ator, na seção 7.

## 7. Pendências e limites

- **Renda do ator, à espera de decisão.** O teste `rework11Artes` pede ao menos R$ 30 mil no décimo ano, e o jogo paga cerca
  de R$ 23 mil. Já era assim na 73, e a 75 não mexe nisso. Nem o teste nem a renda foram mudados.
- App não testado em aparelho real.

## 8. Publicação

Publicação autorizada em 29/12/2026, só para esta versão: site e app do Android (VIDA 75, código 7500). No emulador, sem
internet, o app instalou por cima do da 74 com a vida mantida, entrou nela, fechou à força e reabriu.

O estado no ar é conferido depois do envio, fora deste arquivo.

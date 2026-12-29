# VIDA 74 · Cada empresa é um mundo

Pedido em 28/12/2026. Feito em 28 e 29/12/2026, no ramo `claude/vida74`, por um agente só e num núcleo só.

## 1. Escopo e interpretação

| Pedido | Como foi entendido |
|---|---|
| Telas de empresa ruins e textos genéricos | Cada um dos 49 tipos com lugares, obras, equipe e histórias só dele |
| "A gente" e "A casa" sem nada para fazer | Toda pessoa e todo lugar mostrado tem ação, com o efeito dito antes |
| Vinte anos sem repetir | Situações, ideias e pedidos usados não voltam; algumas continuam anos depois |
| Muitas ações | Sem teto geral por ano: o limite é o caixa e "uma vez por ano" de cada ação |
| Vidas Desafio genéricas | O passado, as pessoas e os problemas que cada história conta |
| Intercâmbio escondido e com textos de casa | Página própria, com a cidade em que se está |
| Infância repetida | Mais acontecimentos, sem repetir os já vividos |
| Base em outra cidade | Quem troca de clube passa a morar lá |

O desenho foi aprovado na terceira prévia; as duas primeiras foram recusadas. O pedido final foi melhorar o desenho, sem
nova prévia.

## 2. O que mudou

- **Empresas.** `src/motor/v74/empresa/` (motor, formato e um arquivo por tipo) e `src/ui/v74/` (tela e desenhos). Cinco
  abas: Hoje, Os lugares, A equipe, O tamanho, Os anos. Cada tipo tem 5 lugares, 25 obras ou mais, 80 ideias, 20 pedidos
  à equipe, 6 jeitos de ser e 26 situações ou mais. As obras feitas mudam o desenho do lugar.
- **Época.** O que ainda não existia não aparece. Os tipos que nasceram com o computador têm menos história antes dele.
- **Dinheiro.** Os valores são uma fração do que a empresa fatura. As obras somam de 2 a 3% por ano ao longo de vinte
  anos; todas prontas, rendem até 5% ao ano. O ganho direto de caixa pelas ações não passa de 8% por ano.
- **Vidas Desafio, intercâmbio, infância e base** em `v74/desafios74.ts`, `v74/passadoDesafio74.ts`, `v71/dados/lugares74.ts`,
  `conteudo/acontecimentos74*.ts` e `sistemas/alojamento74.ts`.

## 3. Defeitos achados e corrigidos durante a obra

- Nas dez grandes empresas a equipe do save fica sempre em zero: a aba "A equipe" abriria vazia. Achado pelo teste de vinte
  anos; o cenário do teste chegou a esconder o defeito e foi refeito.
- As obras das grandes custariam até quatro vezes as das outras, na proporção.
- Três opções diziam custar caro e somavam dinheiro.
- Barragem, pista de testes, linhas de energia e rotas apareciam dentro de uma sala.
- Um valor fixo em reais num texto das Vidas Desafio.
- "A inauguração de a academia": o artigo do negócio de quem você conhece.
- O texto do bezerro no sítio dizia que você escolheu o nome dele, sem ter escolhido.
- A ficha da Herdeira, nas Vidas Desafio, tinha um tom de pele diferente do da família montada.
- Na festa, a mesa avisava da sua briga e a cena muitas vezes não aparecia (13 de 18). Agora ela tem a primeira vaga.

## 4. Telas (celular, tema claro ou escuro; computador)

| Vida | Aparelho | Altura das cinco abas |
|---|---|---|
| Banco | celular, claro | 1,7 a 2,8 telas |
| Oficina | celular, escuro | 1,2 a 2,2 |
| Hotel | computador, claro | 1,3 a 2,1 |

Sem rolagem lateral, sem letra abaixo de 13 px, sem erro de console. Capturas em `docs/vida74-capturas/` (`antes-*` é a 73
no ar). Não foram abertas no navegador as telas dos outros 46 tipos: as cenas de doze deles foram vistas em folha.

## 5. Testes

5.922 testes: 5.886 passaram, 23 falharam e 13 são pulados de propósito. Depois das correções, resta 1 falha.

Uma rodada completa, em 40 partes. Cada falha foi investigada, corrigida e só o arquivo dela repetido:

- **Quatro eram do jogo:** o artigo da inauguração, o texto do bezerro, a ficha da Herdeira e a cena da festa.
- **Uma cobrava a regra antiga:** quem treina longe agora mora no alojamento. O teste passou a cobrar a regra nova.
- **As outras eram do cenário:** a vida simulada mudou com a infância nova, e o teste dependia de um sorteio (alguém que
  morreu, uma amostra pequena). Onde o limite foi mantido com amostra maior, o jogo foi medido antes: ocupação mais comum
  em 26% de 88 vidas; investigação policial em 198 de 200.
- **Uma continua falhando, sem ajuste:** ver a seção 6.

Os 49 tipos foram jogados por vinte anos cada um: ao menos 8 ações por ano e nenhuma história repetida (138 de 138).

## 6. Pendências e limites

- **Renda do ator, à espera de decisão.** O teste `rework11Artes` pede ao menos R$ 30 mil no décimo ano de um ator ativo. O
  jogo paga cerca de R$ 23 mil (mediana de 60 carreiras: 23,2 mil na 74 e 23,6 mil na 73, que já estava no ar). A 74 não
  mudou isso. Nem o teste nem a renda foram mexidos.
- Os dois testes de `vida71_lida` que falhavam desde a 72 passaram nesta rodada, sem ajuste no limite deles.
- A tela antiga (`EmpresaAntes43`) e os marcos da 57 ficaram só como reserva: nenhum tipo atual os usa.
- O jogo baixado passou de 20,7 para 22,3 MB; cada empresa só é carregada ao abrir a dela.

## 7. Publicação

Publicação autorizada em 29/12/2026, só para esta versão: site e app do Android (VIDA 74, código 7400). No emulador, sem
internet, o app instalou por cima do da 73 com a vida mantida, entrou nela, fechou à força e reabriu. Não testado em
aparelho real.

O estado no ar é conferido depois do envio, fora deste arquivo.

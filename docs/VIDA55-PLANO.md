# VIDA 55 — Plano

Base: `claude/vida54` em `71e32d1e`. Ramo: `claude/vida55-bugs`.
Origem: `docs/Sugestoes/vida-lista-de-bugs.md` (138 itens) e `docs/Sugestoes/vida-sugestoes-por-carreira.md`.

## Decisões (15/12/2026)

1. Entram os 138 itens da lista de bugs. Cada um termina como corrigido, já resolvido, não reproduzido ou comportamento intencional, com o motivo.
2. Entram as sugestões 1 a 18, aprovadas pelo dono do jogo: tela final; busca e "o que falta"; extrato que fecha; cotidiano por época e país; celular; bicheiro; samba; diretor; torcida; aposentadoria; técnico; política (1 a 12); guerra jogável; música; ponte da empresa; desfecho da clandestinidade; golpes repetíveis, X9 e entrada explicada; efeito visível da criação (13 a 18).
3. Uma publicação só, com tudo, no final.
4. Fora: garantir a vaga de astronauta (a seleção aparece, mas pode reprovar); relação que nunca cai; proibir carro a gasolina em 2050.
5. Publicar no site ao terminar tudo. Um agente só (Manual, §4).

## Blocos (pela causa, não pela vida)

| Bloco | Itens |
|---|---|
| 1. Tela final | 19, 35, 36, 44, 50, 51, 60, 68, 80, 89, 90, 100, 102, 105, 117, 123, 130 |
| 2. Idade, ano e duplicação | 1–4, 7, 21–24, 26, 37, 38, 52, 61, 69, 81, 86, 92, 103, 107, 110, 114, 133, 136, 138 |
| 3. Busca, portas e "o que falta" | 5, 12, 29, 31, 34, 41, 54, 55, 62, 71, 75–79, 83–85, 93, 94, 98, 104, 118, 125 |
| 4. Dinheiro | 8, 11, 17, 30, 46, 57, 65, 73, 82, 87, 95, 96, 120, 127, 129, 135 |
| 5. Época e país | 10, 42, 43, 48, 49, 59, 67, 74, 88, 97 |
| 6. Samba, bicho, torcida, técnico, cinema | 53, 56, 58, 63, 64, 66, 72, 91, 99, 101, 128 |
| 7. Relações, saúde e repetição | 6, 9, 13–16, 18, 20, 25, 27, 28, 32, 33, 70, 108, 109, 115, 121, 122, 124, 126 |
| 8. Política | 39, 40, 45, 47, 111–113, 116 |
| 9. Falha grave e celular | 106, 119, 131, 132, 134, 137 |

## Blocos das sugestões 13 a 18 (depois dos bugs da mesma área)

| Bloco | Sugestão | Modelo principal | Apoio |
|---|---|---|---|
| 10. Guerra jogável | 13 | Travessia | Mesa |
| 11. Música | 14 | Temporada | Projeto (o álbum) |
| 12. Ponte da empresa | 15 | Campo | Mesa |
| 13. Desfecho da clandestinidade | 16 | Grupo | Escada |
| 14. Golpes, X9 e entrada | 17 | Projeto em etapas | Grupo |
| 15. Efeito visível da criação | 18 | Criação | Laço |

Antes de cada bloco, registrar aqui o que muda na tela e por quanto tempo (Manual, seção 9) e as fontes dos fatos históricos.

## Registro por item

Preenchido conforme cada bloco fecha (item, causa, correção, teste).

### Fechados até agora

Situação: **C** corrigido e testado · **R** já resolvido · **N** não reproduzido · **I** intencional.

| Item | Situação | O que foi feito |
|---|---|---|
| 1, 26, 86 | C | a notícia de uma perda sai uma vez só e sem "você o cachorro morreu" |
| 4 | C | dos 12 aos 17, o rótulo é "adolescente" |
| 7 | C | "N capítulos" no lugar de "N anos com história" |
| 22, 37, 61, 69, 103 | C | a idade e os anos juntos contam até a data do acontecimento |
| 23, 38, 81 | C | o título do ano mostra os dois anos do calendário ("1968–69") |
| 35 | C | o total do namoro e os anos de casamento são ditos separados |
| 36, 50, 60, 68, 80, 100, 102, 123, 130 | C em parte | a tela final conta o ofício e o que a vida teve; faltam 80 (a tentativa do espaço) e a conferência no navegador |
| 29, 54, 62, 75, 84, 93, 98, 104 (busca), 118 | C | as três buscas usam a mesma lista, com samba, cinema, astronauta, bicho e cada carreira do crime |
| 31, 55 (limites) | C | os degraus do crime pedem anos de casa e a tela diz o que falta |
| 63 | C | o ciclo do samba se joga todo ano (a virada jogava sozinha o ano novo) |
| 64 | C | as rivais foram medidas de novo: há título, meio de tabela, acesso e queda |
| 65 | C | a fantasia é debitada; cargos têm cachê; o samba vencedor paga direitos |
| 66 | C | os cargos ficam no currículo; porta-bandeira e mestre-sala separados |
| 76, 83 | C | quem cabe na seleção de astronautas a recebe no ano em que abre (a cada quatro); passar segue raro |
| 77, 78 | C | a ficha diz a porta certa, o país, a época, a idade e o que falta |
| 79 | C | "Forças Armadas" e "Polícia" dizem o motivo de cada concurso estar fechado |
| 104 (progressão) | C | um ano parado não derruba mais abaixo do cargo, a casa conta e a tela diz o que falta |

Pendência de teste (já existia na VIDA 54, medida no commit `71e32d1e`): `navegacao.test.tsx` termina antes de telas sob demanda carregarem e o Vitest acusa erros de ambiente; os 129 testes do grupo passam.

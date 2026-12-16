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

| Item | Nome | Situação | O que foi feito ou medido |
|---|---|---|---|
| 1 | Morte do cachorro Faísca repetida na biografia | C | A notícia de uma perda sai uma vez só. |
| 2 | Morte da avó Cleusa duplicada e com ano errado | N | Dez vidas inteiras jogadas e lidas: nenhuma morte anunciada duas vezes e nenhuma com ano errado. A repetição da notícia por parente, que era parecida, foi corrigida (item 1). |
| 3 | Morte da Andreia duplicada | N | Dez vidas inteiras jogadas e lidas: nenhuma morte anunciada duas vezes e nenhuma com ano errado. A repetição da notícia por parente, que era parecida, foi corrigida (item 1). |
| 4 | Rótulo "Criança" aos 17 | C | Dos 12 aos 17 o rótulo é "adolescente". |
| 5 | Requisito de faculdade desatualizado | N | A tela lê a escolaridade do momento, gravada quando o médio termina; lido no código, sem caso em que fique atrás. |
| 6 | Renata casa no mesmo ano do reencontro romântico | C | Quem acabou de reencontrar você não aparece casando com outra pessoa no mesmo ano. |
| 7 | Off-by-one nos marcos de idade | C | "N capítulos" no lugar de "N anos com história". |
| 8 | Casa herdada muda de valor | I | Imóvel sem cuidado perde valor. Agora o jogo avisa quando passa do ponto. |
| 9 | Lacunas na fita da vida | I | Medido: 21 anos vazios em 1.695, 16 deles antes dos 10 anos de idade. |
| 10 | Slider de década/ano dessincronizado na criação | C | A tela de criação diz que a década abre no meio e que vale o ano marcado. |
| 11 | Mesada negativa sem consequência | N | Quatorze infâncias com cinco atividades pagas: nenhum saldo negativo em 196 anos. |
| 12 | Estágio aprovado sem saída | C | Se nenhum turno cabe com a escola, a vaga não abre. |
| 13 | CNH reprovada apesar de respostas seguras | I | Teórica e prática são provas diferentes. A reprovação agora explica: pesam as aulas e os nervos. |
| 14 | Saúde divergente na mesma tela | N | Todas as telas leem o mesmo número; a diferença não se repetiu. |
| 15 | Felicidade salta dentro do mesmo ano | I | Casamento muda a felicidade no próprio ano. Nas dez vidas, nenhuma variação passou de 30 pontos entre dois anos. |
| 16 | Check-up contradiz o atributo | C | O exame fala da saúde de hoje, e não só de doença com nome. |
| 17 | Selo "Dinheiro: Seguro" sem renda | C | Sem renda e com o guardado descendo, a leitura diz quanto tempo falta, e não "seguro". |
| 18 | Inteligência congelada | C | Estudar levanta o teto da inteligência; sem uso, ela perde fio depois dos 50. |
| 19 | Tela de morte sem atributos finais nem conquistas | C | A tela final mostra as medidas do último ano e as conquistas. |
| 20 | Empregos da Antonella sem transição narrada | C | A troca de emprego depois de sair de casa é contada. |
| 21 | Escolaridade não linear | N | Dez vidas inteiras: a série nunca andou para trás. A concordância do texto foi corrigida. |
| 22 | Paçoca: idade × tempo juntos | C | A idade e os anos juntos contam até a data do acontecimento. |
| 23 | Blocos de ano atrasados | C | O título do ano mostra os dois anos do calendário. |
| 24 | Hobby com dois tempos | C | O cartão diz que o tempo é "na semana". |
| 25 | Mesma lesão reciclada | C | A lesão nova não repete a de há pouco. |
| 26 | Notícia entregue repetida | C | A notícia de uma perda sai uma vez só. |
| 27 | Troca de facção sem entrada | C | A entrada é registrada, e a expulsão diz desde quando você estava lá. |
| 28 | Status de relacionamento some | C | O fim das saídas é dito, e o tempo de namoro não conta os anos separados. |
| 29 | Entrada no submundo escondida | C | As três buscas usam a mesma lista e dizem o que falta. |
| 30 | Valores de trabalho não reconciliam | C | A sua parte aparece antes, com a mesma conta do pagamento, também no plano em etapas. |
| 31 | Promoção rápida demais / estágio pulado | C | Os degraus do crime pedem anos de casa, e a tela diz o que falta. |
| 32 | Causa da morte desconectada | C | A causa da morte vem do que gastou o corpo. |
| 33 | Sem evento de X9/informante | C | O informante na equipe: os sinais e a desconfiança. |
| 34 | Jovem aprendiz reprovado após aceitar | C | A vaga que não cabe com a escola não abre. |
| 35 | Tela final do Luiz contradiz os anos de casamento | C | O total do namoro e os anos de casamento são ditos separados. |
| 36 | Tela final da Lourdes contraditória sobre filhos e herança | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 37 | Idade errada na maternidade da Lourdes | C | A idade e os anos juntos contam até a data do acontecimento. |
| 38 | Evento fora do bloco de ano | C | O título do ano mostra os dois anos do calendário. |
| 39 | Pré-candidatura some sem desfecho | C | A pré-candidatura tem desfecho. |
| 40 | Histórico de mandatos contraditório + loop eleitoral | C | Quem disse "não" não é chamado a cada dois anos; pedir a candidatura reabre. |
| 41 | Guerra não é jogável (Luiz) | C | A guerra virou decisões: racionamento, chamado, frente e volta. |
| 42 | Painel eleitoral desligado do regime (Luiz) | C | O calendário eleitoral é o do país e da época (sem a municipal de 1980). |
| 43 | Eleição municipal geral em 1980 (Lourdes) | C | O calendário eleitoral é o do país e da época (sem a municipal de 1980). |
| 44 | Retrospectiva trunca e omite eventos históricos | C | O álbum tem os acontecimentos do país; o trecho citado subiu de 56 para 110 letras. |
| 45 | RES sem desfecho narrativo (Lourdes) | C | O partido clandestino tem desfecho. |
| 46 | Dinheiro não recompensa trajetória política | I | O mandato paga como emprego e o gasto da casa acompanha a renda; quem não guarda não deixa herança. O extrato agora mostra isso. |
| 47 | Texto-placeholder visível (Lourdes, 1968) | C | O texto do conflito de horário foi trocado. |
| 48 | Vida do Luiz | C | Textos fora do tempo corrigidos: vestibular no lugar do Enem, cidades só depois de existir, e os demais da leitura de trinta vidas. |
| 49 | Vida da Lourdes | C | Textos fora do tempo corrigidos: vestibular no lugar do Enem, cidades só depois de existir, e os demais da leitura de trinta vidas. |
| 50 | Tela final apaga a carreira | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 51 | Fatos depois da morte na retrospectiva | C | O que estava marcado para depois da morte não aparece. |
| 52 | Rótulos e escolaridade desencontrados | C | A prova de fim de etapa é de quem está na última série; "na 1ª série". |
| 53 | Medidores com rótulo atrasado | C | Há um degrau entre "ninguém" e "começando a ter nome". |
| 54 | Descoberta da carreira escondida | C | As três buscas usam a mesma lista e dizem o que falta. |
| 55 | Sem banca de verdade | C | Os degraus do crime pedem anos de casa, e a tela diz o que falta. |
| 56 | Trabalhos genéricos com nome autêntico | C | Cada carreira do crime tem o próprio texto de informação e de trabalho. |
| 57 | Dinheiro opaco | C | O extrato dá nome ao que entra e sai; menos de 1% fica sem nome. |
| 58 | Rivais de outro crime | C | A disputa de ponto é do bicho. |
| 59 | Compras e cotidiano fora de época | C | Textos, marcas e lojas filtrados por ano (trinta vidas lidas). |
| 60 | Tela final apaga a escola | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 61 | Idades/anos trocados | C | A idade e os anos juntos contam até a data do acontecimento. |
| 62 | Entrada invisível | C | As três buscas usam a mesma lista e dizem o que falta. |
| 63 | Ciclo manual só no primeiro ano | C | O ciclo do samba se joga todo ano. |
| 64 | Sem promoção nem rebaixamento | C | Há título, meio de tabela, acesso e queda. |
| 65 | Escola paga zero e custa zero | C | Fantasia, cachê e direitos do samba entram na conta. |
| 66 | Cargos substituem sem acumular | C | Os cargos ficam no currículo. |
| 67 | Cotidiano fora de época | C | Textos, marcas e lojas filtrados por ano (trinta vidas lidas). |
| 68 | Tela final com valores divergentes | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 69 | Off-by-one e contagens erradas | C | A idade e os anos juntos contam até a data do acontecimento. |
| 70 | Felipe nunca termina | C | A mesma história não volta a cada poucos anos, e quem foi par não oferece o sofá. |
| 71 | Entrada duplicada | C | "Começar a praticar" começa no próprio cartão. |
| 72 | Técnico é emprego genérico | C | O técnico escolhe o desenho e quem joga. |
| 73 | Escala de dinheiro explode | C | O extrato dá nome ao que entra e sai; menos de 1% fica sem nome. |
| 74 | Futuro é colagem de manchetes | C | O carro a combustão rareia e encarece; o elétrico barateia. A parte da "zebra no Mundial" não procede: 2058 é ano de Copa. |
| 75 | Entrada invisível | C | As três buscas usam a mesma lista e dizem o que falta. |
| 76 | Requisitos atendidos, porta nunca abre | C | A seleção de astronautas aparece para quem cabe, no ano em que abre. |
| 77 | Restrição de país/era não explicada | C | A ficha diz o país, a época, a idade e o que falta; cada concurso fechado diz o motivo. |
| 78 | Templates de outra categoria | C | A ficha diz o país, a época, a idade e o que falta; cada concurso fechado diz o motivo. |
| 79 | Forças Armadas também inalcançável sem explicação | C | A ficha diz o país, a época, a idade e o que falta; cada concurso fechado diz o motivo. |
| 80 | Tela final apaga a ambição | C | A tentativa de ir ao espaço entra na tela final. |
| 81 | Eventos datados deslocados em um ano | C | O título do ano mostra os dois anos do calendário. |
| 82 | Moedas e divergências na vida nos EUA | N | Nenhuma moeda brasileira em 1.820 trechos de vidas nos EUA. A moeda da linha do tempo passou a ser a do país de cada ano. |
| 83 | Portão "por oportunidade" nunca abre, também em 2026 | C | A seleção de astronautas aparece para quem cabe, no ano em que abre. |
| 84 | Texto manda para onde não existe | C | As três buscas usam a mesma lista e dizem o que falta. |
| 85 | Sem curso aeroespacial | C | Curso de Engenharia Aeronáutica e Aeroespacial. |
| 86 | Duplicações na retrospectiva | C | A notícia de uma perda sai uma vez só. |
| 87 | Dinheiro oscila sem explicação | C | O extrato dá nome ao que entra e sai; menos de 1% fica sem nome. |
| 88 | Cotidiano brasileiro em Nova York | C | Kombi, "passo o ponto" e farofa saíram dos textos comuns a todos os países. |
| 89 | Tela final apaga o escritor | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 90 | Atuação "desde 1982" | C | O grupo de bairro e a profissão têm datas separadas. |
| 91 | Grupo resetado e recriado com o mesmo nome | C | O grupo novo não repete o nome e herda parte do público. |
| 92 | Duplicações de idade/estado | C | As bodas contam do casamento; as idades, da data. A morte dupla não se repetiu em dez vidas (item 2). |
| 93 | Diretor de cinema inalcançável/descobrível zero | C | As três buscas usam a mesma lista e dizem o que falta. |
| 94 | Prêmios nunca vêm | C | Há prêmio do voto popular. |
| 95 | Empresa própria: estrutura real, economia que mata | C | O custo de contratar é dito antes. |
| 96 | Salário de escritor incompatível | C | O salário do anúncio é o do contrato. |
| 97 | Cotidiano fora de época | C | Textos, marcas e lojas filtrados por ano (trinta vidas lidas). |
| 98 | Diretor de cinema não existe no Menu/Outros Caminhos | C | As três buscas usam a mesma lista e dizem o que falta. |
| 99 | Direção é peça em 4 etapas, não filme em seis | R | Dirigir filme tem seis etapas desde a 53; o que faltava era achar a porta (item 93). A peça de teatro segue em quatro. |
| 100 | Empresa grande do Patrimônio invisível na timeline e na tela final | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 101 | Sistemas de empresa separados sem ponte | C | O negócio aparece em Minhas empresas e pode virar empresa. |
| 102 | Tela final contradiz partilha e apaga carreira | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 103 | Duplicações/idades | C | A idade e os anos juntos contam até a data do acontecimento. |
| 104 | Progressão da torcida travada | C | Um ano parado não derruba, e a tela diz o que falta. |
| 105 | Tela final apaga a torcida | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 106 | Crash em A criação | C | Um erro num cartão não apaga mais a tela. |
| 107 | Idades dos filhos oscilam | N | As idades lidas em dez vidas bateram. A conta até a data (item 22) fecha a diferença de um ano. |
| 108 | Casamento combinado aos 21 só clicável aos 34 | C | Quem combinou e não casou é perguntado um ano depois. |
| 109 | Pessoas somem do círculo | C | Quem tem ficha não some da lista; parente próximo também liga. |
| 110 | Duplicações/economia | C | A busca acha a camisa do clube. Remissão e AVC no mesmo ano são independentes. |
| 111 | Pesquisas internas opacas | C | A pesquisa explica do que é feita. |
| 112 | Fama pouco conversível | C | Ver 125 e 126: o que se lança faz o nome e o público. |
| 113 | Governo executivo raso | C | O legado do governo é contado em fatos. |
| 114 | Gênero/idades erradas | C | Cargo no feminino e "derrotada no Senado". |
| 115 | Repetições | C | A segunda vez sai com outras palavras; quem encerrou a vida pública não é chamado; a doença que volta é dita como volta. |
| 116 | Fluxo eleitoral furável | C | Quem disse "não" não é chamado a cada dois anos; pedir a candidatura reabre. |
| 117 | Tela final apaga a Presidência | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 118 | Entrada invisível | C | As três buscas usam a mesma lista e dizem o que falta. |
| 119 | Pena confusa | C | A pena curta é dita em meses. |
| 120 | Dinheiro não fecha | C | O extrato dá nome ao que entra e sai; menos de 1% fica sem nome. |
| 121 | Levantar informação genérico | C | Cada carreira do crime tem o próprio texto de informação e de trabalho. |
| 122 | Repetição pós-topo | C | Cada carreira do crime tem o próprio texto de informação e de trabalho. |
| 123 | Tela final apaga o crime | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 124 | Luto sem explicação | C | O luto diz por quem é. |
| 125 | Escada opaca | C | O que falta para viver da arte, e os lançamentos que fazem o nome. |
| 126 | Fama passiva/genérica | C | O que falta para viver da arte, e os lançamentos que fazem o nome. |
| 127 | Edital inflado/repetível | C | O edital paga o projeto, e a parte de quem assina é menor. |
| 128 | Reset ao remontar banda | C | O grupo novo não repete o nome e herda parte do público. |
| 129 | Dinheiro/renda não fecha | C | O extrato dá nome ao que entra e sai; menos de 1% fica sem nome. |
| 130 | Tela final apaga a música | C | A tela final conta o ofício, as obras e a partilha que a vida teve. |
| 131 | CTA fixo cobre conteúdo | C | No celular, o botão de passar o ano é uma faixa; "Nascer" acompanha a tela; o fechar cresceu. |
| 132 | Nascimento longo | C | No celular, o botão de passar o ano é uma faixa; "Nascer" acompanha a tela; o fechar cresceu. |
| 133 | Modal fechar pequeno + gênero | C | No celular, o botão de passar o ano é uma faixa; "Nascer" acompanha a tela; o fechar cresceu. |
| 134 | Viagens vazia | C | A aba Viagens diz por que está vazia. |
| 135 | Salário anunciado ≠ contratado | C | O salário do anúncio é o do contrato. |
| 136 | João inconsistente | C | O ano da viuvez é o da morte. |
| 137 | “Seu carro” sem CNH | C | O texto só fala do seu carro se ele existe e você dirige. |
| 138 | Repetição | C | A segunda vez sai com outras palavras; quem encerrou a vida pública não é chamado; a doença que volta é dita como volta. |

Pendência de teste (já existia na VIDA 54, medida no commit `71e32d1e`): `navegacao.test.tsx` termina antes de telas sob demanda carregarem e o Vitest acusa erros de ambiente; os 129 testes do grupo passam.

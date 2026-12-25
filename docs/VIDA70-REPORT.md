# VIDA 70 — relatório

Estrutura do Manual Mestre §15. Só consta o que foi feito e rodado; o que falta está em "Limites conhecidos". Publicação autorizada pelo usuário em 25/12/2026.

## 1. Escopo
Quinze frentes escolhidas pelo usuário em 24/12/2026, com prévia navegável aprovada em 25/12/2026, e três arrumações. Decisões dele: o prêmio do desafio sai na hora; o herdeiro não continua o desafio; os livros das vidas encerradas ficam numa estante; a memória que falha vem ligada, com opção no Menu. Recusados: golpe, mistério de família, reputação no bairro, promoções de época. Vários agentes autorizados só para esta versão.

## 2. O que mudou
### 2.1 Vidas Desafio (`motor/v70/desafios70`, `sistemas/desafio70`, `dados/desafios70`)
Substitui o desafio da semana. Situações prontas, inclusive já adulto. Cumprir libera uma peça exclusiva (quatro carros e quatro roupas, com desenho próprio) para comprar nesta vida e nas próximas, neste aparelho.

### 2.2 Livro da vida e estante (`sistemas/livroDaVida70`, `conquistas70`, `ui/persistencia/estante70`)
Substitui o cartão. Capa, capítulos por fase, conquistas (uma conta só no jogo inteiro), imagem e link. A estante guarda até doze livros fora do save.

### 2.3 Detetive e reality show (`motor/v70/{detetive70,reality70}`, `dados/ocupacoes70`)
- Detetive: quatro degraus, curso, casos por pistas, suspeitos e provas, casos curtos e pastas antigas. Carreira › Trabalho.
- Reality: inscrição ou convite, provas, convivência, alianças, votação, e as propostas depois. Carreira › Arte e universidade.

### 2.4 Família (`motor/v70/{gemeos70,origem70,album70}`)
- Gêmeos: na gravidez e no próprio nascimento; decisões por idade; a comparação pesa aos 18.
- O nome do filho pode ser escrito até o primeiro aniversário, com ou sem gêmeo (`sistemas/autoria`).
- Busca pela origem e exame de DNA. Álbum da família: árvore, o que passou de mão, fotos.

### 2.5 Fases (`motor/v70/{infancia70,memoria70,lista70,livro70}`)
Infância com turma, clubinho, figurinhas e amigo imaginário; a memória que falha; a lista antes de morrer; a autobiografia.

### 2.6 Casa, festa e estrada (`motor/v70/{casa70,padrao70,festa70,viagem70}`)
- Dividir a casa: quartos, combinados, contas, 27 situações. A parte do aluguel sai de quem mora de verdade.
- Quem trabalha aqui: sete funções, com nome, história e salário no mês; cortar gastos tem reação.
- Festa: motivo, lugar, convidados, mesas e o dia (22 cenas).
- A grande viagem: 13 rotas de cinco paradas, caixa própria, casa e emprego resolvidos na partida.

### 2.7 Arrumações
- Viagens, Biografia, Dinheiro e Sair e ver gente em partes.
- Serviço militar por país (26 países) e dados revistos na fonte (`docs/notas/FONTES-PAISES-*.md`).
- "Onde fica cada coisa" leva às novidades.

## 3. Achado e corrigido no caminho
- Processo e cobrança de empresa chegavam a quem não tinha empresa (defeito antigo).
- O retrato no alto de "Eu" aparecia espremido no celular.
- A segunda linha dos botões escolhidos na festa e na viagem ficava ilegível.
- Os pais se ofendiam por não ir ao reencontro da turma; agora só se ofende quem caberia na lista.
- A janela do prêmio saía sem fundo e por cima do resultado de uma decisão.
- "A grande viagem" ficava como parte inicial para sempre depois da primeira.
- A tela do detetive dizia que não havia cargo acima.
- O Hoje não avisava que o ano da viagem tinha acabado; agora avisa, e também dos casos da casa dividida e da equipe.

## 4. Verificação
- Suíte completa em 36 partes: 5.174 testes passaram, nenhum falhou, 13 pulados. Depois dela entraram dois ajustes pequenos (os avisos da viagem e da casa no Hoje; uma frase da viagem), conferidos com 421 testes do assunto, todos aprovados. A suíte completa não foi repetida depois deles.
- Na primeira rodada, 13 testes falharam: doze de catálogo, que não conheciam as peças exclusivas (testes ajustados), e um que pegou a falta do atalho para o Patrimônio em Dinheiro (corrigido na tela).
- Tipos sem erro. Build com os mesmos três grupos de ciclo entre pacotes da 69. A pasta de pacotes foi de 16,6 para 17,3 MB.
- Chrome, na versão montada: desafios, livro, estante, prêmio, loja com a peça, infância, memória, lista, autobiografia, gêmeos, adoção (círculo e árvore), álbum, detetive, reality (convite e primeira prova), casa dividida, equipe, festa e a viagem (plano, primeiras paradas e a virada do ano). Computador e celular; claro e escuro na maioria delas. Sem erro no console nem sobra de largura.
- Dificuldade medida com um jogador automático. Estrada (Fácil): 5 de 6 cumprem. Fazenda (Difícil), com a dívida em R$ 480 mil: parada, 2 de 8; vendendo parte do gado e abatendo a dívida, 4 de 8.
- Simulações dos agentes, sem erro: 200 festas, 291 anos de casa com equipe, 79 partidas de viagem.

## 5. Limites conhecidos
- Não vistos no navegador: as últimas paradas da viagem, os passos da busca pela origem depois da primeira tela, um caso de detetive até o fim e o reality depois da primeira prova. São cobertos por testes.
- Planejar a viagem é uma página só, comprida no celular.
- Na viagem, quem entregou a casa ainda vê a casa antiga até voltar. Negócio que depende da pessoa impede a partida.
- Clubes, fama e política não foram filtrados um a um durante a viagem.
- Países: o que não foi conferido na fonte, e o mínimo do Iraque (fontes divergem), está nas notas.
- Peças e estante valem só para o aparelho em que se jogou.

## 6. Teste local
`C:\Daniel\vida-teste-70\ABRIR-TESTE.cmd` (porta 5175). Não toca no site.

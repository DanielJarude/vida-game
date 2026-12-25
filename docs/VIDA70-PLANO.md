# VIDA 70 — plano

Escopo fechado pelo usuário em 24/12/2026. Vários agentes autorizados só para esta versão. Publicar pede autorização própria.

## Entra
| Nº | Frente | Modelo do manual |
|---|---|---|
| 1 | Padrão de vida: funcionários com nome e história; cortar gastos tem reação em casa. O preço das lojas não muda | Campo + Laço |
| 2 | Gêmeos: na gravidez e no seu nascimento | Criação + Laço |
| 3 | A memória que falha: nos pais, na parceria ou em você; opção no Menu para desligar | Travessia + Laço |
| 4 | Autobiografia: capítulos, o que contar e o que esconder; a família reage | Projeto em etapas |
| 5 | Dividir casa com amigos | Grupo + Laço |
| 6 | A busca pela origem: adoção, DNA, irmão desconhecido | Projeto em etapas + Laço |
| 7 | Festas que você organiza: convidados, mesas, orçamento | Projeto em etapas |
| 8 | Álbum da família: a árvore com todas as gerações | Laço |
| 9 | Detetive: PROFISSÃO, com vários casos investigados por pistas. Não é mistério de família | Mesa + Escada |
| 10 | Reality show, profundo: muitas ações e situações, alianças, votação, fama depois | Temporada + Grupo |
| 11 | A grande viagem: um ano na estrada | Travessia |
| 12 | Infância com mais jogo | Travessia + Grupo |
| 13 | Lista do que fazer antes de morrer | Projeto em etapas |
| 14 | Vidas Desafio, no lugar do desafio da semana: situações prontas (inclusive já adulto); cumprir libera uma peça exclusiva (carro, roupa) para COMPRAR nas outras vidas | — |
| 15 | Livro da vida, no lugar do cartão compartilhado de hoje: conquistas, capítulos, imagem para guardar e mandar | — |

## Arruma
- Telas compridas: Viagens, Biografia, Dinheiro, Sair e ver gente.
- Dados não conferidos dos países da 68 e da 69.
- Duração do serviço militar por país.

## Não entra
O golpe (recusado); mistério de família; reputação no bairro; promoções de época; mais países; críquete.

## Ordem
1. Manual e plano. 2. Arrumações sem tela nova. 3. Prévia navegável das telas novas, para aprovação. 4. Família. 5. Dinheiro, infância e estrada. 6. Detetive e reality. 7. Memória, autobiografia, livro da vida e Vidas Desafio. 8. Teste local do usuário e pedido de publicação.

## Estudo do código (24/12/2026)
### Vidas Desafio, livro, telas compridas
- Vida adulta pronta: extrair o miolo de `v57/dev/dev57.ts` (`montarVida57`), viver com `caminhoComum57`, semente fixa por desafio, conta fatiada por ano como no E se?. Não gravar `dev57`.
- Conferência em `aplicar` (`ui/useVida.ts:155`). Vidas de `ramo69` e `dev57` não premiam. Continuar lendo `desafio57` (links antigos).
- Prêmio: `desbloqueios` em `Estatisticas` (ler também em `lerEstatisticas`, senão some) e `v.exclusivos70` copiado ao abrir. A peça fica sempre no catálogo; trava-se só a venda (`versoesNoPais`, `itemDeEstiloAVenda`), e também usados, presentes e desejos.
- Conquistas: hoje há três leituras que não batem (`LinhaDaVida`, `fim55`, álbum). Criar uma só.
- Livro: reusar o canvas de `cartao52.ts`; capítulos de `memoriasDaVida` e `trajetoriasDaVida`; o link fica dentro do livro.
- Autobiografia: `memoriasDaVida`, `segredos69`, `cartas69`, `reliquias69`. Não usar `momentos69`.
- Partes: Viagens (Para onde ir, Eventos e programas, Experiências, Passaporte); Biografia (Ano a ano, Suas escolhas, Conquistas); Dinheiro (O mês, As contas, Família, Justiça); Sair (Com quem, Atividades, Ajudar a cidade).
### Decisões propostas, a confirmar na prévia
- O prêmio sai na hora em que o desafio é cumprido. O herdeiro não continua o desafio. Importar uma vida não libera a peça no aparelho. Os livros das vidas encerradas ficam guardados, com limite.

### Família, infância e memória
- Gêmeos: `bebes?: 2` e `identicos?` em `gestacao`; extrair `criarBebe()` de `processarGestacoes`; laço em `gemeoDe?` (na sucessão, trocar id por `'eu'`). UMA decisão para os dois nomes: `montarFila` só aceita uma por família de id. Nascer com gêmeo em `criarVida`, sempre com `rngDe` próprio, para não mudar as vidas por semente. `abalar`, perda de saúde e lembranças do parto uma vez só.
- Dividir casa: estado `casa70` com moradores de nome; `divide` sai do número de moradores. Hoje o amigo não mora na casa e o desconto continua mesmo se ele morre ou se muda: corrigir. Não usar convívio `'casa'` sem ajustar o orçamento.
- Origem: `Pessoa.biologicos?` e `Vida.origem70?`; nunca pôr biológicos em `genitores`. O jogador passa a poder nascer adotado. O herdeiro adotado perde a informação hoje: corrigir na sucessão. O adotado herda hoje risco de doença dos adotivos (`corpo.ts`): corrigir. DNA com data mínima.
- Festas: `festa70` em etapas, molde de `sistemas/casamento.ts`, convidados de `convidaveis`; não cobrar duas vezes nas bodas; tratar convidado que morre entre etapas.
- Álbum: `familia?` em `Geracao`, gravado antes de `reconciliarParentescos`, com limite. Gerações antigas ficam sem parentes, sem inventar. Mora em Pessoas (a `Linhagem` sai do fim de Você).
- Infância: dos 3 aos 5 quase não há ação; molde `travessia44`, com `GOSTOS54` e `MEDOS54`.
- Memória: estado próprio `memoria70`, não condição de saúde. Nunca apagar a biografia, só esconder ao mostrar. A opção do Menu precisa ser copiada para a vida, porque o motor não lê o navegador. Decisão tomada por outro é sempre dita na tela.
- Lista antes de morrer: itens com `feito(v)`, no formato de `progresso14`; o mesmo verificador serve às Vidas Desafio. Mora em Você, Objetivos.
- Os ganchos do ano rodam depois dos partos: bebês do ano ainda sem nome, filtrar por `p.nome`.

### Detetive, reality, viagem e padrão de vida
- Encaixe comum: `registrarExtra38` + `registrarGanchoDoAno39` / `registrarGanchoAntesDoAno43`, `extrasCarregar70.ts` importado em `ui/motor.ts`. Molde de etapas para reality, viagem e caso longo: `v53/carnaval/carnaval53.ts` (um padrão só, não três).
- Detetive: não existe investigação por pistas hoje. Trilha `investigacao` em `ocupacoes70.ts`, módulo `v70/detetive`, registrada em `registroOficios53`. A resposta do caso é fixada quando ele nasce. Separado do investigador concursado (`farda403`).
- Reality: o convite sorteado de `v42/mesa42.ts:451` vira a porta de entrada (não ficam dois). Sem reality antes de 2000. O que faltar jogar se resolve antes de o ano andar. O emprego precisa de regra (licença ou demissão). Só vira pessoa da vida quem ficar amigo, par ou rival.
- Viagem: não usar `migrar`. Estado `viagem70`, sem mudar a cidade; emprego encerrado ou em pausa; casa alugada, entregue ou com alguém. Maior risco técnico: `viverAno` supõe você em casa; filtrar os acontecimentos. Vistos e países fechados de `viagem57`.
- Padrão de vida: funcionário é pessoa com vínculo próprio, molde do gerente de `v59/familia59.ts`; não conta como família, amigo nem morador. A babá que hoje é só custo passa para a pessoa, sem cobrar duas vezes. Mora em Casa, parte "Quem trabalha aqui".
- Telas novas carregadas só ao abrir: o pacote do Jogo está no limite.

## Prévia
`C:\Daniel\vida-prototipo-70` (abrir `ABRIR-PROTOTIPO.cmd`, porta 5174). As 15 novidades, com os componentes do jogo. Aguarda aprovação do usuário; nenhuma tela nova entrou no jogo.

## Andamento
- 25/12/2026: duração do serviço militar por país (26 países) no motor e na tela de Trabalho. Corrigidos na fonte: Paraguai (dupla nacionalidade), Bolívia (idade para governador), Egito (escola obrigatória). Tipos sem erros; 123 testes do assunto aprovados. Suíte completa ainda não rodada.
- Fontes fracas, a melhorar: Colômbia (em conflito), Alemanha antes de 2010 (sem fonte lida), Noruega (só busca), vários só em Wikipédia ou imprensa. Lista em `docs/notas/FONTES-PAISES-*.md`.
- Divergências a resolver: salário mínimo do Iraque; mínimos de HR, GR, IL, NL e BE com ano diferente do catálogo; aposentadoria de IR, IQ e AE; idade mínima de trabalho em PY, CI e EG.

## Aprovação (25/12/2026)
O usuário aprovou a prévia e mandou pôr no jogo (sem publicar). Decisões: o prêmio do desafio sai na hora; o herdeiro NÃO continua o desafio (quem quiser, recomeça); os livros das vidas encerradas ficam numa estante; a memória que falha vem ligada, com opção de desligar no Menu.

## Estado
- 25/12/2026: as 15 frentes estão no jogo, só no computador. Relatório em `docs/VIDA70-REPORT.md`; teste em `C:\Daniel\vida-teste-70`. O usuário autorizou a publicação em 25/12/2026.

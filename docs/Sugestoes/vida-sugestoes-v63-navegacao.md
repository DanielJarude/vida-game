# VIDA — sugestões v63 (rodada de navegação)

## Padrões gerais
- O conteúdo é o ativo; o que sobra é a camada de índice repetida. A dinâmica boa (mesa da agência, ficha de pessoa, modal do ano, Dinheiro por dentro) está enterrada atrás de telas-índice iguais entre si — por isso o rework de navegação não mudou a sensação. Não é enxugar conteúdo, é criar a fila.
- Critério de aceite pra navegação nova: em 5 segundos, um jogador novo aponta o próximo passo e ele é o mais urgente da vida dele (no Samuel: fechar venda/contratos, não autoescola).

## Fila única / Hoje (Samuel 34–38, Pietra, Lívia)
- Fila única "Agora" no Hoje, no máximo 3 itens, ranqueados entre todas as áreas (mesa da carreira, pessoas, celular, semana, dinheiro), cada um resolvível ali mesmo ou em 1 clique direto na decisão, sem passar por tela-índice. Item de passado (mortes, notícias) nunca entra nessa fila; vai pro resumo do ano.
- Hoje em três tempos separados e rotulados: "Agora" (decidir, máx. 3), "O ano que passou" (resumo em até 3 linhas, com link pra biografia) e "Horizonte" só com metas que o jogador escolheu — astronauta/aposentadoria/fama só aparecem se adotadas, com botão "não me interessa" que aposenta o tema (idem eleições após duas recusas).
- Contradições do Hoje resolvidas por fonte única: moradia é uma só, rótulo do dinheiro é um só, e o valor do pedido é o mesmo no modal e no painel.

## Carreira / áreas (Samuel, Lívia)
- Carreira abre no loop da profissão: mesa/decisões na primeira dobra, com selo numérico na aba (ex.: Carreira • 6). Vida política, mudar de trabalho, candidaturas e "outras carreiras" descem pra "Outros caminhos". Meta: ação principal da carreira em 1 clique e zero rolagem, em qualquer profissão.
- Enxugar o molde das áreas: tirar "Próximos passos" genéricos e o "Explorar" + busca da primeira dobra (busca fica no Menu); cada área mostra 1 próximo passo real derivado do estado — felicidade 30 puxa pessoa/semana, caixa da agência puxa captar/fechar, forma 49 puxa corpo — e o restante vira lista recolhida "Mais nesta área".
- Dinheiro abre no dinheiro: saldo e entra/sai na entrada, não "Casa em [cidade]" repetida 3 vezes. Casos do trabalho e aposentadoria visíveis na primeira dobra de quem está naquela fase.

## Uma taxonomia só (Samuel, Pietra)
- Menu passa a listar as mesmas 6 áreas das abas (ou some, virando só busca); retirar as contagens de ações ("21 ações"); celular vira só mensagens/notificações sincronizadas com Pessoas (responder num canal limpa o outro), sem atalhos que duplicam abas; remover a estrela de atalhos ou fundi-la ao Menu.
- Selos somando de verdade: número do celular = soma das notificações reais; abrir uma lista não derruba selo sem responder.

## Pendências / ENEM (Lívia)
- **Prioridade máxima: ENEM disparar.** Quem mira faculdade e faz cursinho tem botão de prova visível, data e resultado; busca "ENEM" acha a prova. Cursinho sem prova à vista não pode existir.
- Nenhuma pendência só no texto da linha do tempo: tudo que pede decisão entra na fila "Agora" com prazo visível; pendência que já foi resolvida (vaga de aprendiz já empregada) some.
- Nota de desenvolvedor nunca vaza pro texto do jogo ("Muda no desenho…" na luz cortada).

## Busca (Samuel, Pietra, Lívia)
- Busca entende sinônimo e palavra do jogador: "zap" → mensagens, "pix" → dinheiro/transferência, "grana" → dinheiro (não lavador de dinheiro primeiro), "brinquedo"/"material" acham o sistema na infância. Destino certo: "tatuagem" cai na aba Tatuagens, "aposentadoria" na seção de aposentadoria.

## Idade / travas (Lívia, Pietra)
- Trava de idade consistente: bebê sem sugestão de tatuagem/piercing e sem aba de apostas; Aparência de bebê ou some ou mostra o que cabe; celular e apps sociais com idade mínima coerente com o resto (hoje surge aos 10 com tudo).
- Abrir app não pune: Namoro casada avisa antes ("abrir isso pode dar problema") ou só pune ao usar de verdade.

## Modo rápido (Lívia)
- Modo rápido nunca decide sozinho sociedade em negócio, entrada na política, dívida ou pedido de família — para e pergunta, como já faz nas decisões que pesam (repete v57/v59). O que ele resolver sozinho fica registrado como resolvido pelo modo rápido.

## Celular / apps (Pietra, Lívia)
- Apps sociais com identidade própria ou um app só bem feito: hoje Instagram/TikTok/YouTube/X/Facebook são o mesmo criar-conta → postar. E-mail ou funciona (convites, contas, spam com golpe) ou sai; Mensagens sem backlog de décadas — conversa antiga arquiva.
- Responder mensagem em 2–3 cliques, não 5–6.

## Repetição / memória do ciclo (Pietra, Lívia, Samuel)
- Recusa aposenta tema: eleição recusada duas vezes, associação de moradores, telhado em casa alugada — o jogo aprende e para de oferecer, ou oferece com variação que reconhece o histórico ("de novo?").
- Pessoa que volta lembra do ciclo: Henry na terceira vez, traição pela segunda vez, diarista pela terceira vez — o texto reconhece que já aconteceu.
- Roupas com conteúdo ou aba some; tatuagem aparece no avatar; passaporte ganha carimbo ao viajar.

## Coerência de estado (Pietra, Lívia)
- Fonte única pra: pessoa viva/morta, casamento e tempo de casado, formatura, viagens, testamento (quantas vezes mudou), pacientes/procedimentos, salário da vaga = salário do contrato, CNH mostra as perguntas que diz ter, carro só quebra se existir, conta não volta do nada.
- Criação explica a troca: ao trocar o país, nome e cidade novos aparecem como escolha, não como surpresa. Primeira palavra registrada é a escolhida. Boletim com média que bate com as matérias.
- Título de Acessibilidade sem corte na borda.

## Rework por área (pedido de Daniel em 2026-12-20: todas as áreas, não só o Hoje)
- **Carreira**: abrir no loop da profissão, selo de decisões, casos e aposentadoria na primeira dobra, não lembrar sub-aba de forma confusa, Vida política fora do topo de quem não escolheu política.
- **Dinheiro**: abrir no saldo e entra/sai, pendência nunca abaixo da dobra sem entrar na fila Agora, sem manchete repetida, sem apostas pra criança.
- **Pessoas**: conhecer alguém sem rolar até o fim, círculo legível sem nomes sobrepostos, testamento achável, aniversário abre a pessoa certa.
- **Semana**: hobbies sem "Explorar outras 20", destaque por idade/fase, sem próximo passo próprio brigando com o Hoje.
- **Celular**: apps com identidade ou um só, E-mail funciona ou sai, Mensagens sem backlog, Namoro não pune ao abrir, selo soma, sem atalho duplicando aba, responder em 2–3 cliques.
- **Eu/Aparência**: trava de idade, tatuagem no avatar, Roupas com conteúdo ou some.
- **Menu/busca**: uma taxonomia, sem contagem de ações, busca por sinônimo caindo no destino certo.
- **Hoje**: fila única Agora, três tempos rotulados, horizonte só meta escolhida, fonte única sem contradição.
- **Molde geral**: tirar manchete + Agora + Próximos passos genéricos + Explorar da primeira dobra de toda área; cada área mostra 1 próximo passo real do estado e o resto recolhido.

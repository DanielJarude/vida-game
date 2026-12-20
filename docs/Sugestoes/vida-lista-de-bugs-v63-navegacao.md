# VIDA — lista de bugs v63 (rodada de navegação)

## Vidas testadas

1. **Samuel Almeida — empresário de atletas, diagnóstico de navegação** (34–38 anos, 2038–2042; agência, pessoas, celular, Menu e eventos de cada ano) · itens 1–9
2. **Pietra Dias — velhice até o fim** (São Luís, 69–90 anos, morta aos 90 em 2094 dormindo; casamento com Davi, aposentadoria, viagem, voluntariado, testamento) · itens 10–20
3. **Lívia Miranda — vida completa do 0** (Manaus, 2026–2112, morta aos 86 de infarto; jovem aprendiz, diarista, aposentadoria aos 62; manual 0–27 e nas paradas, modo rápido entre fases) · itens 21–44

**Nota geral da navegação: 6/10** — a ação principal é excelente, mas filas concorrentes, pendências escondidas e repetições pesam a vida inteira.

## Padrões repetidos (bugs-mãe em várias vidas)

- **Filas concorrentes sem ranking** — itens 1, 5, 6, 12, 13
- **Pendência escondida fora do fluxo, expirando sozinha** — itens 2, 7, 25, 26, 30, 32
- **Busca só acerta o termo exato** — itens 11, 23, 25, 38, 43
- **Contradição entre telas sobre o mesmo estado** — itens 4, 14, 20, 40
- **Modo rápido decide coisa material sozinho** — item 42 (repete v57 itens 7/22 e v59 item 8)
- **Evento repetido sem aprender com a recusa** — itens 8, 17, 34, 35
- **Trava de idade inconsistente** — itens 15, 22, 27
- **Contador/selo que não soma** — itens 13, 14, 40

## Bugs, sugestões e o que funcionou — por vida

### 1. Samuel Almeida — navegação 34–38 · itens 1–9
1. **Hoje não diz o que fazer agora:** retrato, ONDE/AGORA/NO CORAÇÃO, quem importa, 5 medidores, fita, abas Agora/Biografia/Retrospectiva, coluna "O que pede você", celular com novidades e "Viver mais um ano" competem; nenhum é marcado como próximo passo. O destaque era "Começar a autoescola" enquanto a agência perdia ~R$ 32 mil/ano (custo ~R$ 55 mil contra comissão ~R$ 22 mil), contratos venciam, felicidade 42 e dinheiro no limite — nada disso no Hoje.
2. **Ação principal da carreira enterrada:** 2 cliques + ~2 rolagens na primeira vez (Hoje → Carreira → Trabalho → passar Vida política, 4 cartões genéricos e "A situação" até "Na mesa em 2038", onde estavam as 6 decisões reais). Depois lembra a subpágina (1 clique), mas a primeira dobra continua sendo Vida política. Aba Carreira sem selo numérico de decisões esperando; o celular tem selo.
3. **Hoje mistura três tempos sem hierarquia:** presente acionável quase nada; passado ("Helena se foi em 2040", notícias) e futuro não escolhido ("O que falta": seleção de astronautas, aposentadoria aos 65, fama 12/28) ocupando a coluna nobre ano após ano, sem botão de "não me interessa".
4. **Hoje se contradiz:** ONDE diz "mora numa república, dividindo a casa" e a coluna diz "mora sozinho"; medidor Dinheiro "No limite/Apertado", área diz "Seguro" faltando R$ 1.909/mês (entram R$ 1.953, saem R$ 3.862).
5. **Três taxonomias brigando:** 6 abas no topo; Menu com 11 categorias diferentes e 131 ações anunciadas por contagem ("Trabalho 21 ações" etc., o que por si só comunica coisa demais); celular com atalhos Semana/Cidade/Dinheiro/Fama duplicando abas; estrela de atalhos na ficha da pessoa como quarto sistema. Dentro de cada área, sub-abas próprias (Trabalho 6, Dinheiro 8).
6. **Quatro filas de atenção sem ranking:** Hoje pedia 1 coisa (CNH), Pessoas "Pedem atenção 4", mesa da carreira ~6 decisões, celular 5 novidades, Semana com seu próprio "PRÓXIMO PASSO" (arrumar hobbies). Canais dessincronizados: mensagem pra Jaqueline pela ficha em Pessoas baixou a fila de 4 pra 3, mas no celular ela continuou "Esperando você há 5 anos".
7. **Molde de índice repetido em toda área:** manchete + "Agora" + "Próximos passos" genéricos + "Explorar" com busca empurram o loop real pra baixo da dobra — Carreira sugere vagas/cursos/concursos pra quem já tem agência; Dinheiro e lugares repete "Casa em São Paulo" 3 vezes e o saldo nem aparece na entrada (dinheiro de verdade = 2 cliques, aba abre em Casa).
8. **Recusa não aposenta tema:** recusou concorrer em 2040, o jogo voltou a perguntar em 2042, com "Vida política" no topo da carreira nos dois anos.
9. **Responder no celular custa 5–6 cliques** (celular → Mensagens → pessoa → resposta → Continuar → guardar), contra 1 clique de "Viver mais um ano" e 2 de uma decisão.
**Funcionou:** botão flutuante "Viver mais um ano" sempre visível; modal de decisão do ano com consequências legíveis; ficha de pessoa ("Como reagir" + "O que faz sentido agora" é o melhor padrão do jogo); mesa de negociações com valores e prazo (venda do Pedro Rodrigues, renovações de Kauã e Lara, parcelamento com clube que não pagava); tela interna de Dinheiro (entra/sai/falta/meses de fôlego).

### 2. Pietra Dias — 69–90 · itens 10–20
10. Modal de pedido de casamento bloqueava "Viver mais um ano" até responder — decisão pesada bloquear é certo, mas sem saída de "decidir depois" trava a navegação inteira.
11. Busca "tatuagem" caiu em Corpo, não na aba Tatuagens (tatuagem pelo Menu = 4 cliques); busca "vestido" funcionou ótima — a busca acerta uns termos e erra o destino de outros.
12. Apps do celular todos iguais: Instagram/TikTok/YouTube/X/Facebook = criar conta → postar, temas repetidos (Instagram integrou as fotos da viagem, ponto positivo). Não há Banco/Música/Mapas/Loja/Jogos/Galeria/Ajustes.
13. **Selos não somam:** celular 6 com 3 notificações; apps somavam 9 e o cabeçalho dizia 6; abrir Mensagens derrubou o selo de 3 pra 1 sem responder nada.
14. Mesmo pedido, valores diferentes: Heloísa pediu dinheiro no modal (R$ 28.350) e no painel (R$ 56.500) no mesmo ano.
15. **Namoro casada puniu só de abrir:** abrir o app rendeu "Davi descobriu", −9 de felicidade, sem aviso prévio.
16. E-mail morto (caixa vazia a vida toda) e Mensagens com backlog de décadas; Notícias só leitura com duplicatas.
17. Repetições na velhice: telhado pago duas vezes (74 e 82) morando de aluguel; associação de moradores repetida aos 75, 82 e 87; Heloísa pedindo dinheiro quase todo ano.
18. Roupas vazio (também na Lívia) — aba existe sem conteúdo nas duas vidas.
19. Testamento enterrado em Pessoas; cartão de aniversário abre ficha genérica em vez da ação.
20. Contradições acumuladas: Clínica Moura fechou aos 60 e ela foi demitida dela aos 67; "sem trabalho, por escolha" após demissão; casada "há 1 ano" no ano do casamento; plano de saúde "faixa dos cinquenta" aos 70; noivado 2073 listado antes de morar juntos 2072; 161 mil pacientes vs 10 mil procedimentos; Heloísa saiu de casa aos 64 e de novo aos 66; formou-se em Medicina aos 30 e aos 31; tela final diz 1 viagem (fez Lençóis e outra com Davi) e testamento mudado 1 vez (foram 2).
**Funcionou:** aposentadoria pelo INSS (R$ 6.300/mês aos 71), depressão diagnosticada e indo embora com voluntariado, viagem aos Lençóis integrada ao Instagram, testamento refeito por igual, cartão da vida e link de compartilhamento, 119 decisões registradas, herança de R$ 407.340 dividida entre Heloísa e Davi. Nenhuma nota/score é exibida no fim.

### 3. Lívia Miranda — 0–86 · itens 21–44
21. Criação: padrão Victoria/Los Angeles; "Trocar o país" + busca "Brasil" funcionou, mas nome e cidade viraram Lívia/Manaus sem explicação.
22. **Trava de idade inconsistente no bebê:** aos 0, Eu sugere "tatuagem, piercing", Aparência abre em branco, Dinheiro mostra aba de apostas pra bebê. Carreira bloqueia bem (trabalho 14+, vida pública 16+) e sem celular aos 0 é certo — o resto não acompanha.
23. Busca "brinquedo" não acha nada na infância.
24. Primeira palavra: escolhi "Vó", a linha do tempo registrou "mamãe".
25. **Pendência escondida expira sozinha:** "lista de material" (9 anos) só aparecia no texto da linha do tempo, busca "material" em Dinheiro não achou, e expirou como "você não decidiu".
26. "Luz cortada" estava em Dinheiro › Dinheiro abaixo da dobra, com nota de desenvolvedor vazando no texto ("Muda no desenho…").
27. Celular surge aos 10 com todos os apps sociais, sem trava de idade.
28. Boletim: média 7,0 não bate com as matérias e diz "Ciências parou há 3 anos" aos 6.
29. Pendência "vaga de aprendiz" aos 15 mesmo já empregada de jovem aprendiz desde os 14; aba Carreira lembra a última sub-aba e confunde.
30. Hobbies escondidos atrás de "Explorar outras 20" na Semana, com torcida/tiro em destaque em qualquer idade; casos do trabalho escondidos em Meu trabalho; aposentadoria idem (item 38).
31. E-mail só duplica as "portas abertas" (17 anos) — mesmo vazio da Pietra, outra forma.
32. **ENEM nunca disparou — a mecânica mais quebrada da vida:** mirou Enfermagem, fez cursinho, e aos 20 o cursinho "ficou para trás, sem prova à vista"; busca "ENEM" nos cursos retorna 0, não há botão de prova em lugar nenhum.
33. Conhecer alguém fica no fim de Pessoas (rolagem longa, círculo com nomes sobrepostos).
34. Mesma pessoa voltando sem memória do ciclo: Henry aos 24, 29 e 35; Noah recusou, voltou aos 83 e virou namoro aos 84; traição repetida igual aos 54 (Luan) e 74 (Lucas).
35. Festa repetida na infância/adolescência; mãe perdendo emprego repetidamente; diarista pela terceira vez (31, 36, 42) sem o jogo reconhecer o padrão.
36. Viagem a Alter do Chão e passaporte continuou "nenhum carimbo".
37. "5.000 turnos de cuidado" aos 52 sendo diarista — contador fora de escala; diarista reclassificada como "cuidado de pessoas" por 27 anos.
38. Busca "aposentadoria" no Menu funciona mas cai em Meu trabalho, não na seção; texto da aposentadoria diz "20 anos de idade (é aos 62)".
39. MEI formalizado com botão duplicado: o caso já dizia registrada e o botão continuava lá.
40. Contradições: mãe Amanda viva após morta (textos aos 42 e 45); avós com "anos de casados" com avôs mortos; salário da vaga R$ 3.130, contrato R$ 2.930; CNH "5 de 5" mostrando só 3 perguntas; motor do carro R$ 13 mil aos 62 sem nunca ter comprado carro; conta de R$ 2.060 voltou do nada aos 79; geladeira no carnê e conta R$ 0 aos 80; despejo de novo aos 82.
41. Tatuagem de capivara (busca ótima, R$ 1.120) não aparece no avatar.
42. **Modo rápido decidiu coisa material sozinho:** fez a Lívia sócia de negócio de amigo (−R$ 15 mil ao fechar) e a pôs na vida política aos 65–67 sem perguntar. O próprio jogo registrou "58 anos andaram sozinhos, com 33 paradas" — as paradas não cobriram essas duas.
43. Busca por sinônimo falha: "zap" traz beleza/cuidado/juiz, "pix" nada, "grana" traz primeiro "Lavador de dinheiro", "material"/"ENEM"/"brinquedo" nada. Termo exato acerta ("tatuagem", "médico", "aposentadoria").
44. Acessibilidade (texto maior/contraste/menos movimento) funciona, mas o título "Acessibilidade" é cortado pela borda.
**Funcionou:** "Viver mais um ano" fixo = 1 clique da infância à velhice, o melhor da interface; decisão = 2 cliques; dinheiro infantil (tarefas pagas, brigadeiros, pedir aos responsáveis 1x/ano, cofrinho); entrevista de jovem aprendiz em 2 perguntas e de emprego em 3; inglês integrando o Henry; golpe do banco evitado; aposentadoria aos 62 (R$ 2.032/mês, 36 anos de contribuição); voluntariado, grupo de apoio, universidade da terceira idade, homenagens na velhice; Novidades v63.

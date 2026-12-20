# VIDA 63 · relatório

Pedido do dono do jogo: acrescentar ao Manual Mestre que todo sistema novo segue o mesmo UX/UI e é de fácil navegação; fazer os quatro pontos da lista (fechar o que estava aberto, sobras da fase 16, itens não reproduzidos, conteúdo novo); o que não passar na auditoria muda já; publicar ao fim, sem pendência.

## 1. O que foi inspecionado

- O Manual Mestre (`docs/VIDA_Manual_Mestre_de_Diretrizes.docx`), §9.
- Uma **auditoria de UX/UI e de navegação** nova (`scripts/playtest/auditoriaUx63.mjs`, `npm run auditoria:ux`): abre as 38 vidas de teste no pacote servido, percorre as seis seções e todas as abas, e mede em cada parte: rolagem horizontal, alvo de toque pequeno (aba ou botão de navegação abaixo de 32 px), parte vazia, controle sem nome, valor em dinheiro repetido três vezes ou mais na mesma tela. Toques até chegar: seção 1, aba 2 (por construção da navegação, não medido).
- As telas de Patrimônio, Biografia e Retrospectiva, Pessoas, Cartas e presentes e o mês do Dinheiro, por captura e por leitura do código.
- Os itens da 58 e da 59 que ficaram sem reprodução.

## 2. O que mudou

**Manual Mestre (§9)**: três regras novas: mesmo padrão de UX/UI (componentes, hierarquia, botões, abas, cartões, estados e textos), navegação fácil (entrada clara, poucos toques, volta previsível, rolagem preservada, celular e tela larga) e conferência da navegação no relatório antes de dar o sistema por concluído.

**O que a auditoria achou e foi corrigido**
- *Patrimônio, Resumo:* o dinheiro disponível, o bruto, as dívidas e o líquido apareciam em até quatro blocos. Agora cada número aparece uma vez: o Raio-x mostra só o que os outros blocos não mostram (à mão em dias, renda recorrente, fluxo de caixa), e o balanço "O que você tem e o que deve" deixa de repetir o líquido, a evolução e a frase de segurança no Patrimônio (continua completo em Dinheiro). O teste `material` passou a conferir que o líquido do motor aparece uma vez.
- *Biografia e Retrospectiva:* cada uma diz o que é (ano a ano / em álbum, só o que marcou) e leva à outra.
- *Pessoas:* quando a soma dos filtros passa do total do círculo, uma nota explica que uma pessoa pode estar em mais de um filtro.
- *Cartas e presentes:* se todos os presentes estão barrados pelo mesmo motivo (falta de dinheiro), o motivo sai uma vez, e não uma por pessoa (oito vezes na vida de teste). O botão continua apagado. Novo `semMotivo` em `BotaoAcao`.
- *Dinheiro (item 39 da 58):* a conta do mês não mostra mais origem de renda zerada ("Seu trabalho + R$ 0").
- *Aprovado/Aprovada (item 43):* três mensagens masculinas fixas (recusa de concurso e de matrícula, avaliação de clube) agora concordam com o gênero de quem joga, inclusive em tratamento neutro.

**Conteúdo novo (ponto 4)**
- *Torcida:* `t63_alas` (as alas radicais e velha guarda se pegam na sede: reunir, ficar com uma ou com a outra), `t63_politico` (em ano de eleição, o vereador pede a torcida no comício: aceitar, aceitar por escrito, recusar) e `t63_politico_cobra` (no ano seguinte ele cobra: mandar delegação ou devolver). Cada opção traz o que muda, e o texto confere com o código.
- *Franquia:* quem aceitou passa a receber royalties da unidade de fora, uma vez por ano, em agosto, no caixa do negócio (valor cheio em três de quatro anos; a metade, num ano fraco), enquanto tiver o negócio. O texto da opção "aceitar" foi atualizado.
- *Limiar de contato 55 → 45 (medido):* `vida63_contato` (96 vidas, 1.554 leituras de laços próximos entre 30 e 70 anos). 7% dos laços estão na faixa 45–54 (a que o corte mudou) e todos têm contato; com o corte antigo, esses perderiam contato. Abaixo de 45 (4% dos laços), só 37% têm contato: a regra não virou "todo mundo liga sempre". O corte de 45 fica. É medida de 96 vidas geradas pelo piloto automático, não de jogadores.

## 3. Itens não reproduzidos

- **16 (Detran na Alemanha):** o caminho inteiro da carteira (matrícula, estudo, prova) rodou na Alemanha, no Japão e nos EUA (`vida63_cnhPais`); nenhum texto fala de Detran. Não reproduzi o relato; o teste cobre o caminho, que antes só era coberto pelo teste de conteúdo por país (que não tira a carteira).
- **17 (financiamento que continua listado):** nas 38 vidas de teste não há dívida órfã (com bem sumido) nem dívida quitada ainda listada. O código tem várias saídas que removem um bem (venda, partilha, crime, desastre); só as que passam por `dividas.filter(bemId)` levam a dívida junto. Não achei o caso; não mudei regra.
- **18, 24 (Vidas passadas sem detalhe), 44 (parentes sem apresentação), 47 (outros saltos):** continuam sem reprodução. A lista original de 50 itens não está no repositório; não tenho o texto do relato para reproduzir, e não alterei nada por palpite. Para fechar, preciso do texto de cada um.

## 4. Selos nas abas (fase 16)

Decidido não fazer em todas as abas. Onde o jogo tem uma pendência contada, a aba já tem selo (Círculo, Saúde, Fama, Atividades e Justiça do submundo, e as contagens do Patrimônio). Nas outras, não há pendência definida: um selo contaria nada e seria ruído, que o §9 manda evitar. Se uma aba nova ganhar uma pendência contada, o selo entra com ela.

## 5. Falsos positivos da auditoria (registrados, não corrigidos)

- Nove controles "sem nome" em Hobbies: eram botões dentro de uma área recolhida ("Ver o que ainda está fora de alcance"); o nome existe (o script lia `innerText`, que vem vazio em área recolhida; passou a ler `textContent`).
- "R$ 210 x5" na Biografia: são presentes de aniversário de anos diferentes, cada um uma lembrança. Biografia, Retrospectiva, Agenda e "Sair e ver gente" (preço de cada saída) saíram da checagem de repetição, porque repetem valor de propósito.
- Uma aba de Biografia que não aceitou o clique em 390 px sob carga; abriu normalmente rodada sozinha.
- A Agenda do aposentado mostrava uma lembrança duas vezes: era a própria vida de teste, que já trazia a lembrança e teve a decisão respondida de novo pela varredura. Não é defeito do jogo.

## 6. Testes e medidas, o que foi de fato rodado

- `tsc --noEmit`: limpo.
- Novos: `vida63_cnhPais` (3), `vida63_conteudo` (5), `vida63_cartas` (1); `vida63_contato` (medida; roda com `VIDA63_CONTATO=<n>`). Alterado: `material` (a linha do líquido).
- Auditoria de UX: 1366 px, 506 partes em 38 vidas, nenhum achado; 390 px, 506 partes, achados todos explicados na seção 5.
- `vite build` e `smoke:pacote`: passaram.
- Capturas: `docs/vida63-capturas/` (Patrimônio em 1366 e 390 px; Biografia em 390 px). Vistas só as de Patrimônio e Biografia; não fotografei Pessoas, Cartas e presentes nem as telas novas da torcida.

## 7. Estado

- **Bateria completa** (limite de 700 s por teste, nada mais rodando em paralelo): 457 arquivos, 4.645 testes: 444 arquivos passaram, 12 pulados, **1 falhou**; 4.631 testes passaram, 13 pulados, 1 falhou. A falha é `rework106 › quem jogava a versão anterior vê as notas uma vez…`: não achou a janela "Novidades da atualização" no tempo padrão de 1 s do teste, com a máquina sob carga. Rodado sozinho, o arquivo passa (11 de 11). Trato como estouro de tempo, não como defeito de comportamento, mas **a bateria completa não ficou 100% verde**.
- A bateria e a auditoria rodaram depois da última mudança de código (as mudanças depois da auditoria foram só texto de notas e a medida).
- Publicação: ver a mensagem final (commit, três refs e conferência do site pelo conteúdo).

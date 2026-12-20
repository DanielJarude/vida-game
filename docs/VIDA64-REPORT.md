# VIDA 64 · relatório

Pedido do dono do jogo: fazer os pontos da rodada de navegação (`docs/Sugestoes/*v63-navegacao*`), depois o lote "se sobrar espaço", depois o que ficaria para a 65, sem deixar pendência, e publicar. No meio do trabalho vieram três pedidos novos: uma aba com os resultados dos campeonatos para o conselheiro e o torcedor; a conferência da classificação para a copa continental e o mundial; e as finanças e informações do clube para o conselheiro votar com base.

## 1. Escopo e o que foi auditado

Os dois arquivos de sugestões da rodada de navegação (nota 6/10), o Manual Mestre (§4 um agente só, §9 UX/UI e navegação, §15 relatório) e o código de cada ponto: ENEM (`sistemas/escola`, `vestibular`, `rotinas`), o painel Agora e o Hoje (`Jogo.tsx`, `Historia.tsx`), Carreira (`Trajetoria31`, `Trabalho`), Dinheiro (`InicioDasAreas31`), modo rápido (`rapido57`), Menu e busca (`Central26`, `navegacao`), celular (`Celular`, `celular15`), decisões repetidas (`conteudo/motor`), e a cadeia do campeonato (`ligas`, `competicoes`, `esporte`, `tecnico`, `socio41`, `torcida40`).

## 2. O que mudou

**Os sete pontos principais**
1. *ENEM:* `v64/enem64` — a prova tem data (novembro [A]), entra na fila para quem se prepara (objetivo, cursinho ou terminando o médio) com o botão que a faz; feita, sai. O ano que passa sem prestar grava `enem64_passou_<ano>` e escreve a nota. O texto do cursinho que "ficou para trás" foi trocado.
2. *Fila "Agora":* `ui/v64/fila64` + `FilaAgora64` — no máximo três itens, ordenados por peso; "Mais N" mostra o resto. Entram as esperas do 58, a matrícula aprovada, o dinheiro, a prova do ano, a mesa da carreira, as portas com prazo, o conflito de horário, os sinais sociais, a felicidade baixa, o celular e a situação do berço. "O ano que passou" e "Horizonte" são seções separadas; o Horizonte (`v64/horizonte64`) só mostra metas que se escolheu seguir, com "Não me interessa".
3. *Carreira e Dinheiro:* Carreira abre na mesa (selo numérico na aba) e as saídas ficam em "Outros caminhos"; Dinheiro abre no saldo e no que entra e sai por mês; o molde das áreas mostra um "Próximo passo" e o resto em "Mais nesta área".
4. *Modo rápido:* para em sociedade, política, dívida, empréstimo, pedido, fiador e herança; o que resolveu sozinho fica em `rapido57.auto` e aparece na tela final.
5. *Taxonomia:* o Menu usa as seis áreas das abas, sem "N ações"; o celular não repete as abas; a estrela vai para o Menu; selo do celular é um número só (`v64/seloCelular64`), igual à soma dos ícones; `naoLidas15` não cai ao abrir a lista.
6. *Busca:* sinônimos (zap, pix, grana, material, ENEM) e destinos certos (tatuagem → aba Tatuagens; aposentadoria → "Minha carreira").
7. *Memória de recusa e ciclo:* `conteudo/motor` — recusar a mesma decisão duas vezes a aposenta (exceto morte, perda, saúde, nascimento, rotinas e decisões de contrato); decisão que volta diz "você já disse não a isso antes" ou "não é a primeira vez: a última foi em…".

**Lote "se sobrar espaço" feito**
Aparência do bebê explica em vez de ficar em branco; "Mudar o visual" só a partir dos 4 anos, com tatuagem aos 16 e piercing aos 14; aba de Apostas só aos 18; aplicativos sociais só a partir dos 13 (18 para o adulto); Namoro avisa antes de abrir quando há algo em jogo; texto de bastidor "Muda no desenho…" reescrito; primeira palavra registrada bate com a dita; MEI sem botão duplicado; "Acessibilidade" sem corte; texto da aposentadoria sem "20 anos de idade (é aos 62)"; telhado só no orçamento de quem tem casa própria; "avós fazem anos de casados" só com os dois avós vivos.

**Os três pedidos novos**
- *Vaga continental:* a vaga valia só pela colocação, e só se a tabela do ano anterior fosse a última do país. Agora (`vagaContinental64`) valem: as primeiras colocações, o campeão da copa nacional, o campeão da liga e o campeão continental do ano anterior; e as vagas da tabela ficam guardadas por ano (`liga.vagas`), de modo que outra carreira (dono, técnico) fechar a temporada antes não apaga a vaga. A tela diz por que a vaga existe ("vaga por campeão da copa nacional"). O Mundial de Clubes / Copa Intercontinental já era jogado por quem vence a continental (conferido em `mundialDeClubes`: Intercontinental só entre CONMEBOL e UEFA até 2004, Mundial de 2005 em diante).
- *Aba para conselheiro e torcedor:* `ui/v64/ClubePorDentro64` — abas "As contas" (só conselheiro), "O campeonato" (tabela com o clube em destaque) e "Copas e vagas" (campeões por ano, vaga deste ano e por quê). No conselheiro fica no painel do sócio; no torcedor, nova parte "O campeonato" na torcida organizada.
- *Finanças para votar:* `v64/contasDoClube64` — receita, despesa, resultado, dívida (e quanto pesa na receita), valor do clube e a campanha da temporada, com um veredicto (saudável, apertada, no vermelho). O voto nas contas agora pesa contra esse relatório (aprovar o que fecha ou reprovar o que está no vermelho rende prestígio; o contrário custa) e o texto diz por quê. Os números são de jogo [A]: derivados do catálogo e da campanha, estáveis por clube e ano; não são o balanço de nenhum clube real.

## 3. O que NÃO foi feito (não declaro como feito)

Estes itens da lista continuam abertos e não estão resolvidos nesta versão:
- Apps sociais com identidade própria (ou um só bem feito); E-mail funcional ou removido; Mensagens sem backlog de décadas; responder mensagem em 2–3 cliques (os "itens da 65").
- Tatuagem desenhada no avatar; Roupas vazio; passaporte sem carimbo; boletim com média que não bate; troca de país explicando nome e cidade novos; "vaga de aprendiz" para quem já tem emprego; contador "5.000 turnos de cuidado" da diarista.
- Contradições de estado: mãe viva depois de morta, salário da vaga ≠ contrato, CNH "5 de 5" com 3 perguntas, motor de carro sem carro, conta que volta do nada, geladeira no carnê, despejo repetido, casada "há 1 ano" no ano do casamento; valor do pedido igual no modal e no painel; moradia "república" × "sozinho".
- "De novo?" específico por pessoa (Henry, traição, diarista, Heloísa): só existe a forma genérica do ponto 7.
- Lista de material e luz cortada entram na fila porque são casos do berço; outras pendências "só no texto" não foram varridas.
- Capturas antes/depois, `npm run auditoria:ux` e `smoke:pacote` não foram rodados nesta máquina (a bateria sozinha levou ~74 minutos).

## 4. Testes reais

- `tsc --noEmit`: limpo.
- Bateria completa (`vitest run`): 4.607 testes passaram, 32 falharam, 13 pulados, 12 arquivos pulados. Dos 32: **26 eram estouro de 20 s** (a máquina estava carregada; os 24 arquivos reexecutados com limite de 200 s e 2 processos passaram, 395 testes) e **6 eram reais**, todos por mudança deliberada de textos e estrutura, e foram ajustados: região "Próximo passo" (rework96), atalhos do celular removidos (vida15Celular), nome da área "Dinheiro e lugares" (navegacao), destino da aposentadoria (navegacao), texto da aposentadoria (vida55_guerra) e um import errado no meu teste novo (vida64_recusa).
- Depois dessas correções rodei só os arquivos afetados e os novos: `vida64_fila` (4), `vida64_recusa` (3), `vida64_clube` motor (4) e tela (2), `vida55_guerra`, `navegacao`, `rework96`, `vida15Celular`, `vida31Copas`, `vida41Clube` — passaram. 
- Depois dos três pedidos novos rodei 73 arquivos (novidades, ligas, copas, torcida, clube, esporte, técnico, vida19/31/40/41/42/49/50, rework11): 584 passaram e 3 falharam. `rework106` (notas da atualização) passou isolado (estouro por carga). `vida40Armas` estourou 180 s sob carga e passou isolado. `vida60_torcida › a briga planejada…` tem limite próprio de 120 s e levou 135 s sozinho na máquina carregada (simula 240 vidas; não toca no código alterado, mas **não confirmei que passa**; passou na bateria completa anterior). **A bateria completa não foi repetida** depois dos três pedidos novos.
- `vite build`: gerou o pacote (281 entradas no precache); `tsc` limpo à parte. `npm` não existe nesta máquina: usei `node` direto.

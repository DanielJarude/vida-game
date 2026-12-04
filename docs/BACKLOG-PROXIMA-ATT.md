# Backlog — próxima att

Lista de temas levantados em conversa com o dono do jogo. Nada aqui está implementado. Itens sem prioridade fechada.

## Status verificado (VIDA 39, sobre origin/main f832b5f)

- **Já em `main` (VIDA 38):** terapia com progressão; dependências (álcool e cigarro); fé e valores com peso.
- **Vida 33+ já existe em boa parte:** pós-carreira com portas próprias (`v26/carreira/posCarreira26.ts`), comentarista e escolinha depois de competir, técnico interino e pressão da torcida (`conteudo/acontecimentos30Pos.ts`), treinador de escolinha (`dados/ocupacoes.ts`). A análise anterior, que falava em vazio grande, estava errada.
- **VIDA 39, publicada (6ffe668, em `main` e no branch de produção):** preconceito do dia a dia por país (`motor/sistemas/preconceito39.ts`, `motor/dados39/preconceito.ts`), incluindo a dimensão racial como leitura de ascendência; respostas do celular com fala, tom e efeito na relação. Relatório em `docs/VIDA39-LOTE-REPORT.md`.
- **Ainda falta de verdade:** consequências visíveis antes de decidir fora do celular; eixo próprio de saúde mental; aprofundar saúde reprodutiva; novo sistema para eventos externos de grande escala; a dimensão racial como categoria autodeclarada (hoje é só ascendência, precisa de revisão de conteúdo se mudar).

## 1. Lacunas de sistemas

- **Saúde mental como sistema próprio.** Ansiedade, depressão, terapia, tratamento e recaída com consequências ao longo dos anos. Hoje há `saude.ts`, `desgaste.ts`, `estresseProlongado.ts`, mas não um eixo de saúde mental.
- **Vícios e dependências.** Álcool e outras substâncias com escalada, controle e recuperação. Hoje há `apostas.ts`, e "vício" aparece em só 2 arquivos (a confirmar).
- **Preconceito e discriminação como mecânica.** Consequências dinâmicas no trabalho, na escola, na polícia e nos vínculos. Hoje não há termos como "racismo" ou "discriminação" no motor; `identidade.ts` existe.
- **Saúde reprodutiva e decisões de família.** Aborto aparece em só 5 arquivos; gravidez está bem coberta (26). A confirmar se é lacuna ou escolha de escopo.
- **Eventos externos de grande escala.** Desastres naturais, crises sanitárias, choques econômicos atravessando todas as vidas. Não verificado; `mundoVivo.ts` e `economia.ts` podem cobrir parte.

## 2. Vida 33+ (depois da carreira esportiva)

Contexto no código: `posAposentadoria` (`src/motor/tipos.ts:933`) marcado em `compromissos.ts:743` reduz o peso em oportunidades (`carreira.ts:61`), bloqueia proposta CLT (`oportunidades.ts:197`), bloqueia escalação (`equipe.ts:23`) e zera parte das chances (`carreira.ts:173`). Os caminhos pós-carreira hoje são técnico e auxiliar técnico, mais a renda de aposentadoria.

1. **Ponte de transição (1–3 anos).** Estado novo no lugar da flag binária, com caminhos: comentarista, empresário de atletas, gestor de clube, dono de escolinha, preparador físico, político esportivo, investidor, dono de negócio. Prioridade alta.
2. **Corpo que cobra depois.** Lesões antigas viram dor crônica, cirurgias e perda de mobilidade depois dos 35–40. Liga com `saude.ts` e `lesoes.ts`.
3. **Dinheiro depois do pico.** Contrato acabou, patrimônio vira vida de investimento. Ex-atleta falido, golpes, direito de imagem, dívida com parentes, decisões ruins de quem ganhou cedo. Liga com `investimentos.ts`, `dinheiro.ts`, `divida`.
4. **Identidade de ex.** Reconhecimento como "o ex-jogador", convites por nostalgia, dificuldade de deixar de ser isso. A fama residual decai numa curva (`fama.ts`, `notoriedade.ts`) e vira peso social. Prioridade alta, alimenta o item 1.
5. **Tentação de voltar.** Retorno a categorias de veteranos, masters, futevôlei, ou um último contrato pequeno. Pode dar certo ou virar humilhação.
6. **Formação tardia.** Vestibular, EAD, curso técnico aos 30–40. Liga com `vestibular.ts` e `ensinoTecnico.ts`.
7. **Família em outra fase.** Filhos adolescentes ou adultos, pais idosos para cuidar, netos, separação depois de anos de carreira. Liga com `familia.ts` e `casamento.ts`.
8. **Legado e memória.** Homenagens, camisa aposentada, biografia, museu do clube, escolinha com o nome da pessoa. Liga com `legado.ts`.
9. **Reavaliação de meia-idade.** Arrependimento, comparação com colegas, crise de sentido. Pode virar arco narrativo com escolhas.

## 3. Respostas visuais às ações

Problema observado pelo dono do jogo: o jogo tem muito texto, e as ações parecem genéricas. No celular, é possível responder de várias maneiras, mas ao clicar em qualquer uma o resultado é só "Respondido".

Evidência no código: o estado de convite já respondido ou encerrado mostra só "Esse convite já foi respondido (ou fechou)" (`src/ui/jogo/Alcance.tsx:74`). Não reproduzido no celular nesta conversa; confirmar antes de mexer.

Direção proposta:
- Cada resposta mostra a consequência concreta: o que mudou em relação, dinheiro, reputação, saúde ou caminho, com um indicador visual (barra, seta, ícone) em vez de só texto.
- Respostas diferentes têm feedback diferente. "Respondido" nunca aparece como resultado final.
- Reação visual rápida na cena (expressão, gesto, pequena animação do personagem ou do rosto da outra pessoa) antes do texto longo.
- Resumo curto no topo, texto completo recolhido.
- Revisar onde o texto pode virar ícone ou gráfico, começando pelas telas de convite, conversa e decisão.

## Ordem sugerida

1. Respostas visuais (item 3), por ser o que mais muda a sensação do jogo hoje.
2. Ponte de transição e identidade de ex (2.1 e 2.4).
3. Saúde mental (1) e os demais itens da seção 1 e da seção 2.

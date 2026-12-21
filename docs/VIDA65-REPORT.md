# VIDA 65 — relatório (honesto)

## Feito e verificado
- **Hoje**: astronauta só aparece com piloto militar ou cientista diplomado; ENEM não chama adulto de 30 anos com ensino médio. (teste `vida65`)
- **Caminhões e ônibus** em Compras › Ir e vir (entrada nova). Verificado só por tipos/build; a tela não foi percorrida no navegador.
- **Selo do Instagram** some ao abrir a rede (op `rede_vista`). (teste)
- **Gol/assistência bonitos** não saem em 0 a 0 ou sem gol do seu time. (teste)
- **Renovação no esporte**: pedir mais, pedir prazo, cláusula, usar proposta. Só esporte; emprego comum e arte não ganharam negociação.
- **Animais**: 10 ações novas. **Diretor e vice**: 8 rotinas cada. **Presidente**: painel (caixa, dívida, receita/despesa, torcida com tendência, conselho, prestígio) + 10 rotinas + efeito de título/queda/déficit no fim do ano.
- **Laço**: filhos menores com situações próprias, 46 vontades novas, 10 ações; **mesa do atleta** +21 assuntos; **torcida** +7 ações.
- **Regra das 3 vidas parecidas**: a memória entre vidas passou a valer por tipo de situação (antes por pessoa, o que a anulava) e o peso cai a 0,3 / 0,12 / 0,05. As ações de diretoria/presidência/bichos usam rodízio de texto. Não há teste que jogue 3 vidas completas; o que existe é o teste do peso.
- **Pendências da v64 feitas**: boletim com média que bate; passaporte explica a falta de carimbo; troca de país explica nome/cidade; aba Roupas vazia explica; "vaga de aprendiz" não repete para quem já é aprendiz; diarista deixou de ser "cuidado" (sem "5.000 turnos").
- **Site**: o pacote da v65 fechava um ciclo de módulos (`motor-patrimonio → motor → motor-extras44`) e o site abria em branco. Corrigido no `vite.config.ts` (v64/v65 vão para `motor-extras53`) e em `pets65`. Conferido no Chrome: abre, nasce uma vida, sem erro de JS.
- Testes: `tsc` limpo; 15 arquivos / 98 testes passando. A bateria completa (~74 min) **não** foi rodada.

## Não feito (fica para a v66)
Apps sociais com identidade própria; E-mail funcional; Mensagens sem backlog de décadas; responder mensagem em 2–3 cliques; tatuagem no avatar; contradições de estado (mãe viva após morta, salário da vaga ≠ contrato, CNH "5 de 5", motor de carro sem carro, conta que volta, geladeira no carnê, despejo repetido, "casada há 1 ano" no ano do casamento, valor do pedido modal × painel, república × sozinho); "de novo?" específico por pessoa; medições (auditoria:ux, smoke:pacote, capturas).

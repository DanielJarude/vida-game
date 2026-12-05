# VIDA 40 · progresso (log de trabalho)

Base: origin/main 6ffe668 (VIDA 39). Branch: claude/vida40-crime-clubes-empresas. Design do crime: https://claude.ai/artifact/47Z11UnTStE1vvFUwgow34
Diretrizes: docs/VIDA_Manual_Mestre_de_Diretrizes.docx

| # | Item | Estado |
|---|------|--------|
| 1 | Bebida/cigarro por idade; apelido ofensivo | implementado e testado (vida40Vicios 5/5, vida38Vicios 4/4) |
| 2 | Cartões amarelo/vermelho | implementado e testado (vida40Cartoes 4/4; 10 arquivos de esporte passam; rework11Esportes tem 7 falhas que já existem na base 6ffe668 — "Município desconhecido: es:barcelona") |
| 3 | Torcida organizada | implementado e testado (vida40Torcida 6/6; vida38Cotidiano ok). Nomes reais com fonte em dados40/torcidas40.ts; anos incertos só a partir de 2000. Falta: QA visual |
| 4 | Cabelo/barba | implementado e testado: 19 cortes + 10 barbas desenhados (folha visual conferida em scripts/qa40), cor da barba separada (vida40Aparencia 3/3, barbas+cabelos 20/20) |
| 5 | Empresas | implementado e testado: sucessor em vida + herança em espécie (inteira ou em parte) + empresa segue com quem continua; história visível na tela (+ marcos de valor e recorde); crescimento: saturação local das unidades, erosão de produto sem ciclo, carteira, teto de mercado da linha, concorrente com preço justo (sim antes/depois em docs/vida40-crescimento-*.txt). vida40Empresas 5/5; 13 arquivos antigos 194/194. Não reproduzi o "bilhão em poucos anos": pedir save ao usuário |
| 6 | Diretoria (clube + e-sports) | implementado e testado: 5 cargos em cada domínio (v40/diretoria40.ts), candidatos com nome/competência/salário/estilo, pedido do dono executado no mercado, efeitos (receita, despesa, torcida/fãs, força, base/academy), relatório anual; aba Diretoria no clube e na org. vida40Diretoria 4/4; vida31Clube, vida32Esports, vida37Esports ok |
| 7 | Vida no campo | implementado e testado (v40/campo40.ts): 8 lidas conforme a propriedade (ordenha, cavalgada, pesca no açude, horta/pomar, cerca e gado, mutirão com compadres, feira do produtor, caça só onde é legal: javali com Ibama no BR, licença US/CA), provas (rodeio, laço, tambor, vaquejada no NE) com montaria/prêmio/queda, 6 situações do ano com escolhas (geada, seca, onça protegida, divisa, granizo, enchente). vida40Campo 4/4; testes rurais antigos ok |
| 8 | Crime | implementado e testado: 15 carreiras (12 atuais + cangaceiro, Lei Seca, militante 1966–79 com o sequestro de Elbrick em 1969 e a Anistia de 1979), porta por contato, degraus com gíria, trabalhos com alvo (conhecido/famoso), plano/confronto/equipe/investigar, calor, medo, inimigos, dívidas, código pessoal, ficha, saída com custo; nomes críveis sem grupo real; integração com envolvimento/Justiça/morteNoCrime. vida40Crime 10/10; 120 testes antigos do crime ok. Sim: docs/vida40-crime-simulacao.txt |
| 9 | Notas, suíte, build, publicação | — |
| 10 | Espião (profissão) | implementado e testado: 3 ocupações de inteligência por concurso (trilha segurança), agência por país e época (SFICI/SNI/ABIN, CIA, MI6...), 6 missões com risco, fontes, cobertura e expulsão x prisão no exterior, segredo em casa, proposta de agente duplo e descoberta |
| 11 | Equipamentos especiais | implementado e testado: 9 itens (arma registrada pela lei do país — BR 25+ e sem antecedentes, US 21+; arma e colete ilegais só via crime; colete, blindagem, câmeras, cofre, rádios, descartáveis) com efeitos reais no crime e na busca policial; na Casa (legal) e no Submundo (tudo). vida40EspiaoEquip 6/6 |
| 12 | Casas de cada lugar | implementado e testado: 20 tipos regionais (BR e outros países) com onde/quando, descrição e estilo de desenho próprio (folha conferida); ofertas de sempre inalteradas. vida40Casas 4/4; casas.test ajustado à intenção |
| 13 | Torcidas de outros países | implementado e testado: IT, ES, DE, UY (+AR), com fonte; grupo dissolvido (Irriducibili) |

# VIDA 49 · dono de verdade: relatório da entrega

Base: 01ed15d (VIDA 44–48, publicada). Worktree: `~/vida-trabalho/v41`, ramo `claude/vida49-dono-de-verdade`. Notas: `src/ui/novidades.ts` (versão 49).

O trabalho foi feito por um agente só, sem subagentes, seguindo o manual: auditoria, plano, motor, telas, testes, sim, QA visual, notas, relatório.

## 1. Pedido

"Eu testei dono de clube e de empresa, em ambos parece que ao contratar diretores e outras coisas não muda em nada, além disso como dono de clube parece que só ganha o titulo nacional e não os outros como copas e etc. Além disso a navegação na empresa está meio bagunçado, precisamos arrumar."

O pedido tem três partes:

1. Contratar diretores (clube e empresa) precisa mudar algo, e de um jeito que se veja.
2. O clube do dono precisa disputar e poder ganhar as copas, não só a liga.
3. A navegação da empresa precisa ser reorganizada.

## 2. O que estava errado (auditoria)

- **Copas:** o clube do dono só jogava a liga, em `processarClube20`. As funções de copa (`copaNacional`, `copaContinental`, `mundialDeClubes`) existiam, mas eram usadas só pelo atleta e pelo técnico. A tabela "Os campeões" sorteava os campeões das copas sem saber do clube do dono.
- **Diretoria do clube:** os efeitos existiam, mas eram pequenos:
  - financeiro e marketing mexiam pouco na receita;
  - o médico e a base mal apareciam;
  - o diretor de futebol, sem um pedido do dono, não fazia nada.

  Nenhuma tela mostrava o efeito. Clubes recém-fundados pagavam salário de diretor calculado com uma receita padrão.
- **Executivos da empresa:** os multiplicadores de perfil eram quase neutros. Nada mostrava se um executivo se pagava.
- **Navegação da empresa:** um cartão longo, com tudo aberto em sequência:
  - indicadores, decisões, o painel do ramo, a diretoria e a história;
  - dois botões duplicados ("Trocar o gestor" e "Trocar a gestão").

## 3. O que foi feito

### Copas do clube do dono (`motor/v20/clubes/clubes20.ts`, `copasDoDono49`)

- **Quais copas:** todo ano, a copa nacional. A continental entra só quando a liga do ano anterior classificou (divisão de elite, posição até o número de vagas do país). O Mundial de Clubes entra quando o clube ganha o continente.
- **Força:** é a do elenco que o dono montou, comparada à força padrão do clube na liga.
- **Premiação** (fração da receita-base):

  | Copa | Campeão | Vice |
  |---|---|---|
  | Nacional | 12% | 6% |
  | Continental | 25% | 12% |
  | Mundial | 15% | 7% |

  Fases anteriores pagam menos. A premiação entra na receita do ano como linha própria ("Premiação das copas").
- **Torcida e reputação:** sobem com a conquista. Título e final viram registro na biografia.
- **Tabela de campeões coerente** (`anotarCopaNoHistorico`):
  - se o clube do dono ganha, ele é o campeão;
  - se perde a final, o campeão é quem o venceu;
  - se cai antes, não pode ser sorteado campeão.
- **Tela (aba Campeonato):** as copas da última temporada (fase, final, premiação) e "A sala de troféus", com contagem e anos. O painel ganhou o atalho "Títulos como dono", e a linha de temporadas mostra "campeão/vice da …".

### Diretoria do clube e da organização de e-sports

- **Financeiro e marketing:** até +8% e +5% na receita. O financeiro corta até 8% da operação. O marketing soma até +3 de torcida por ano.
- **Médico:** até +3 de média no elenco e menos lesões. **Base:** até +6 de potencial e às vezes um garoto a mais.
- **Diretor de futebol:** sem pedido, ele reforça o setor mais fraco com uma verba prudente (até metade do caixa ou 10% da receita). O dono ainda pode fazer o pedido.
- **Salário em clube novo:** a receita estimada vem da divisão e do porte (antes vinha de um padrão).
- **Tela da Diretoria, "O que a diretoria entregou em <ano>":** dinheiro, força do elenco, lesões evitadas, base, torcida e reforços, contra o que custou, com uma nota dizendo se ela se paga. O relatório do ano traz números por diretor.
- **Org de e-sports:**
  - o comercial vale até +8%;
  - a saúde pesa mais na força;
  - o conteúdo soma fãs;
  - o desempenho reforça sem pedido.

### Executivos da empresa (`dados/empresas129.ts`, `sistemas/empresas129.ts`)

- **Perfis:** os multiplicadores de `PERFIL_NO_CARGO` ficaram mais fortes, e cada perfil tem um cargo onde rende. Exemplos:
  - CFO de finanças: juros a 60%;
  - COO de eficiência: custo variável a 90%;
  - CTO inovador: projetos 40% mais rápidos.
- **`entregaDoExecutivo49`:** estima o que o executivo entregou no último ano (receita, custo variável, fixo e juros) e compara com o salário anual. A tela mostra:
  - "se paga";
  - "paga em parte";
  - "custa mais do que traz";
  - "ainda é cedo", com menos de 12 meses no cargo.

  Cada perfil diz onde rende.

### Navegação da empresa (`ui/jogo/Patrimonio.tsx`, `Empresas129.tsx`, `NegocioDoRamo.tsx`)

- **Abas:** cada empresa tem as abas Resumo · O ano · Por dentro · Decidir · Gestão e diretoria · Números e história. "Vender ou fechar…" fica sempre no pé.
- **Decidir:** as escolhas ficam agrupadas (Crescer e cuidar · Preço e lucro · Quando aperta). Uma nota diz se contratar mais gente ajuda, conforme quanto da capacidade a equipe usa.
- **Quem toca:** só a troca que faz sentido: assumir, ou contratar alguém para tocar.

## 4. Verificação

- **tsc:** limpo.
- **Build:** o maior pedaço tem 795,4 kB (limite de 800 kB).
- **`vida49Dono.test.ts`:** 7 testes:
  - copa nacional sempre e continental só classificado;
  - campeão gravado na tabela do país;
  - quem caiu antes não sai campeão;
  - a diretoria entrega e a receita tem as linhas novas;
  - o diretor de futebol age sem pedido;
  - executivo competente se paga, e o fraco ou recém-chegado não.
- **Testes de tela atualizados para as abas:** `rework12`, `rework122`.
- **Relacionados:** 68 arquivos (empresas, clube, diretoria, e-sports, VIDA 40 e 41, rework 12), 626 passaram. Três estouraram o tempo (crime, armas, confronto), que são as mesmas lentidões de máquina já vistas na base. Os testes de tela da diretoria e do clube: 61 de 61.
- **Suíte completa:** 3717 passaram e 8 falharam, todas por tempo esgotado (20 s ou 60 s), em testes pesados fora desta área: crime, armas, cirurgia, romance pelo aplicativo, profissão, copas de basquete e vôlei, linguagem dos acontecimentos, relações. Rodados de novo à parte, 6 passaram direto. Os 2 com 60 s fixos no código passaram com o limite aumentado só na cópia local, sem commit.
- **Sim `scripts/sim/vida49.ts`** (10 temporadas, 2 vidas): sem quebras. Com a diretoria inteira, a força sobe de 4,4 para 4,7, a receita sobe 100–150 mi por ano e os títulos de copa, continental e Mundial aparecem.
- **Saves de QA (`scripts/qa49/saves49.ts`):**
  - São Paulo desde 2008: Libertadores e Mundial 2011, vice da Libertadores 2013. A tabela mostra o São Paulo em 2011 e o Atlético Mineiro, que o venceu na final, em 2013.
  - Cruzeiro 1994: Libertadores 1997.
  - Bistrô com dois executivos fracos: aparece "custa mais do que traz".
- **QA visual:** claro e escuro, 1440 e 390 px, nas telas:
  - aba Campeonato;
  - Diretoria do clube;
  - abas da empresa (Decidir, Gestão e diretoria).

  Foram corrigidos:
  - o alinhamento da lista de diretores;
  - a repetição "final … final";
  - a força exibida como "+0,09" (agora em pontos de média do elenco).

## 5. Commits

- `1a878e0`: copas do dono, tabela coerente, diretoria do clube e da org com números.
- `888ddc7`: empresa em abas, entrega do executivo, perfis.
- `8514095`: testes, sim, saves de QA, notas.

## 6. Publicação

Autorizada pelo usuário ("Pode"), em 2026-12-07. `claude/fix-pos-rework3-playtest` (produção) e `main` avançaram direto de 01ed15d para bbd57f3.

- **Arquivos:** vida-game.pages.dev serve `index-DtZOXut7.js`. A raiz e os 229 JS/CSS são idênticos (sha256) ao build local.
- **Teste funcional em produção** (`olhar49.mjs` com `URL=`):
  - aba Campeonato do clube: copas, sala de troféus e tabela de campeões coerente;
  - aba Gestão e diretoria da empresa.

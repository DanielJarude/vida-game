# VIDA 40.4 · relatório da entrega

Base: 01381bb (VIDA 40.3, publicada). Branch: `claude/vida40.4-crime-torcida-concursos`. Worktree: `~/vida-trabalho/v40`. Notas: `src/ui/novidades.ts` (versão 40.4).
Trabalho feito por um agente só, em sequência, sem subagentes. Segue o *VIDA_Manual_Mestre_de_Diretrizes*.

## 1. Pedido

1. O crime não tinha sido reformulado de verdade: as mensagens continuavam genéricas ("aceitar um serviço pequeno") e o visual estava ruim.
2. Melhorar a navegação nas lojas de armas.
3. A torcida organizada tinha poucas ações, e eram as mesmas em todos os cargos.
4. Reformular os concursos, porque a navegação e a visualização eram ruins.

## 2. O que foi feito

### Crime

- **Uma central só** (`ui/v40/CentralDoCrime404.tsx`):
  - Substitui as duas telas que antes ficavam empilhadas (Crime40 + Submundo).
  - A navegação tem quatro grupos:
    - Você no crime: visão geral, carreiras, trabalhos.
    - Gente e poder: equipe, contatos, organização.
    - O negócio: negócios, pedidos por fora, equipamentos.
    - Perigo e lei: perigos e código, justiça, ficha.
  - No topo fica o dossiê, com Calor, Cabeça, Exposição e Nome no meio, e os atalhos do que pede atenção.
- **Fim dos textos genéricos:**
  - Os 32 nomes vagos das encomendas ("serviço pequeno", "um trabalho") viraram ações concretas, como "levar o salve do comando" ou "combinar o preço numa licitação".
  - As carreiras têm agora 240 trabalhos com nome, quatro por degrau.
  - Cada trabalho só aparece a partir do ano em que existia (golpe por aplicativo, cripto, consignado, carro-forte, metrô...).
  - Cada carreira tem o ano em que surgiu. O hacker, por exemplo, começa em 1995.
- **A ficha de cada trabalho** mostra onde é, quem encomenda e por quê, quanto paga, a violência e um selo de risco.
- **Nova carreira, Ladrão (furtos):**
  - Sem violência, a partir dos 14 anos.
  - Degraus: ladrão de oportunidade, batedor de carteira, arrombador e ladrão de casa grande.
- **O trabalho grande se planeja em cinco etapas:**
  1. Informação.
  2. Equipe.
  3. Plano.
  4. O dia: madrugada, feriado ou horário comercial. Cada um muda o que paga, o risco e o calor.
  5. A partilha: igual, ou maior para você. A maior custa lealdade e, se a lealdade já estiver baixa, pode virar traição.
- **A equipe tem gente com nome:**
  - Cada parceiro tem ofício, competência, lealdade e um estado: ativo, preso, morto, traiu ou afastado.
  - O limite da equipe acompanha o degrau, até 4 pessoas.
  - Dá para recrutar, agradar, visitar quem foi preso e afastar.
  - Todo ano:
    - quem está preso e não recebe visita pode delatar;
    - quem não recebe agrado perde lealdade;
    - nas carreiras violentas, há uma chance pequena de um parceiro morrer.
  - No flagrante, o primeiro parceiro é preso, e quem tem pouca lealdade fala.
- A partir do 3º degrau chegam três propostas por ano, e a terceira é de um degrau acima.
- **Saves antigos:** as frentes antigas viram carreiras com nome. Isso acontece sozinho na virada do ano ou com o botão "Assumir as carreiras", que diz antes o que vai acontecer.

### Loja de armas

Arquivo: `Arsenal40.tsx`, componente `VitrineDeArmas404`.

- Busca por nome ou calibre, sem diferença por acento.
- Filtros:
  - tipo: Curtas, Longas, Pressão, Coleção, cada um com a contagem;
  - uso: Defesa, Caça, Esporte, Coleção;
  - "Só o que posso comprar agora".
- Ordem: preço (crescente ou decrescente), nome ou época.
- Mostra quantas armas sobraram e tem o botão "limpar filtros".
- A loja lembra a aba e os filtros.
- **Cartão de cada arma:**
  - preço no topo;
  - selos "Você tem" e "Não pode comprar";
  - o ano desde quando a arma existe;
  - "Mais detalhes" recolhível.

### Torcida organizada

Arquivo: `motor/v40/torcida404.ts`. Cada ação pode ser feita uma vez por ano.

| Cargo | Ações |
|---|---|
| Integrante | rifa; teste da bateria (pode promover a ritmista) |
| Ritmista | ensaio; compor música; evento |
| Organizador de caravana | escoltar caravana; caravana própria (18+, custo, lucro ou prejuízo, risco de confusão); ingressos; recrutar |
| Diretor | mosaico; reunião com a PM; apaziguar briga interna; punir |
| Vice-presidente | diretoria do clube; Ministério Público; montar chapa |
| Presidente | aniversário (pago com o caixa); cota; cadastro dos sócios (só a partir de 2003); loja (dá renda todo ano); aliança; afastar diretor |

- As ações têm efeito no sistema que já existia:
  - a reunião com a PM baixa o risco de confusão;
  - a chapa aumenta a chance de ganhar a eleição;
  - o cadastro e o Ministério Público baixam a chance de punição.
- Cada ação feita conta como atividade, então o prestígio não cai.
- Algumas ações de base deixam de aparecer para quem subiu de cargo: caravana comum a partir de organizador, sede a partir de diretor.
- A tela mostra:
  - "Na arquibancada";
  - "O que é de {cargo}", com os cartões das ações;
  - uma prévia das ações do próximo cargo;
  - a história da torcida, recolhida.

### Concursos

Arquivo: `ui/v40/Concursos404.tsx`. A central tem quatro partes:

- **Editais:**
  - Filtros por área e esfera, mostrando só as que têm edital aberto.
  - O cartão de cada edital mostra:
    - o órgão que abriu (do Brasil e da época; Polícia Penal só a partir de 2020);
    - vagas, inscritos, inscritos por vaga e salário inicial;
    - as matérias da prova;
    - uma régua de preparo de 5 passos;
    - "O que pesa";
    - "Inscrever-se", com a dificuldade.
  - Os editais abertos que ainda não cabem no seu perfil ficam à parte, com o motivo.
- **Preparação:** o painel de estudo, o mesmo de Estudos, e o mapa de cargos por área com o seu preparo e se o edital está aberto ou não.
- **Inscrições:** as provas pendentes e o cadastro reserva.
- **Resultados:** as tentativas, com colocação e o que pesou.

As contas de chance e preparo não mudaram (`sistemas/concurso`). Muda só o que se vê e onde.

## 3. Fontes

- Lei 10.671/2003 (Estatuto do Torcedor), que trouxe o cadastro de torcidas.
- Lei 12.299/2010, que trata da responsabilidade das organizadas.
- Os anos dos golpes e crimes são os de chegada da tecnologia no Brasil:
  - celular popular, por volta de 1996;
  - internet comercial, 1995;
  - crédito consignado, Lei 10.820/2003;
  - bitcoin no Brasil, por volta de 2013.
- Os órgãos dos concursos usam os nomes oficiais das carreiras. A Polícia Penal é da EC 104/2019.

## 4. Abstrações assumidas

Os números abaixo são valores de jogo, não estatísticas:
- competência e lealdade;
- a chance de delação;
- a chance de um parceiro morrer, 1,2% ao ano nas carreiras violentas;
- quanto o dia escolhido muda o que paga e o risco;
- o lucro e o prejuízo das ações da torcida.

## 5. Verificação

- **Testes novos** (todos passam):
  - `motor/vida404` (12);
  - `ui/vida404` (4), com cliques de verdade na central do crime, no plano em etapas, na vitrine da loja e na central de concursos.
  - `rework125` foi atualizado para as abas da nova central.
- **Testes relacionados:** 23 arquivos, 186 testes.
  - Dois estouraram o tempo: "a morte é rara" (`vida40Crime`) e "a arma em casa com criança" (`vida40Armas`).
  - Os dois já estouravam o tempo na base 01381bb.
  - Com um prazo maior, os dois passam (18/18).
- **Verificação visual:** `scripts/qa404/tour404.mjs`, com os saves de `scripts/qa404/saves404.ts`.
  - 13 telas em 1440 e em 390 px.
  - Sem rolagem horizontal, e nenhum texto genérico antigo apareceu.
  - Problemas encontrados e corrigidos:
    - o atalho do dossiê era ilegível sobre o fundo escuro;
    - a equipe do plano quebrava a linha de forma desigual no celular;
    - os editais fora do perfil eram uma lista sem forma.
- **Typecheck:** limpo.
- **Build:** todos os pacotes abaixo de 800 kB. O maior, `motor`, tem 798,8 kB e continua no limite.
- **Smoke de produção:** 37/37.

## 6. Pendências

- Publicar no site, depois de o usuário aprovar.
- Antes da próxima versão, dividir o pacote `motor`, que tem 798,8 kB.
- `ui/v40/Crime40.tsx` não é mais usado. Ficou no repositório e pode ser apagado.

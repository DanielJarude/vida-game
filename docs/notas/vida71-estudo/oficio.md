# Estudo do código: arqueologia, agência de detetive, inventor
Caminhos a partir de `C:\Daniel\vida-game\src`. "[S]" marca suposição ou proposta minha, não vista no código.

## Comum às três
- Encaixe de mecânica nova: `registrarExtra38` (motor/sistemas/extras38.ts:13), virada do ano em `registrarGanchoAntesDoAno43` (sistemas/ganchosDoAno39.ts:26), aviso do Hoje e parada do modo rápido em `ESPERAS58` (sistemas/ganchos58.ts), carga em `sistemas/extrasCarregar70.ts` [S: um `extrasCarregar71`]. O detetive da 70 usa os três e serve de molde (v70/detetive70.ts:370-400).
- Preço por época e país: `preco70` e `gastar70` (v70/efeitos70.ts:24 e 47). Moedas antigas já existem (eras/base/moedas.ts, com o cifrão do mil-réis na linha 42): a tela usa o formatador do jogo; os formatos da prévia são só da prévia.
- Pessoas de história: `rosto70` (v70/dados/molde70.ts:41). `registroOficios53.ts` reprova trilha sem módulo de ofício (o cabeçalho cita o teste `vida53_fase8`).
- Sucessão: `passarA70` (sistemas/legado70.ts:39) zera o que é só de quem morreu (`detetive70` na linha 59). As três precisam de linha própria.
- Em `ui/navegacao.ts:95-97` ficam os atalhos das partes; a tela do trabalho é `ui/jogo/Trabalho.tsx`. As seções reais de Carreira são Estudos, Trabalho, Vida pública, Esporte/arte/fé (navegacao.ts:141-148). "Negócios" na prévia vem da base e NÃO é uma seção hoje.

## 6. Arqueologia
- **Já existe**: museu próprio com tema `arqueologia` e obras (dados/setores.ts:185; compra em sistemas/setores.ts:887; ceder peça em sistemas/empresas.ts:682); peça de coleção com procedência, inclusive `sem_procedencia` (tipos.ts:1514); pesquisador, professor universitário e pesquisador de instituto (dados/ocupacoes.ts:371, 370 e 228), todos com doutorado em área `qualquer`; reitoria com casos de pesquisa (v56/reitoria/reitoria56.ts:195). Excursão escolar a sítio arqueológico (conteudo/acontecimentosVariantes52.ts:44).
- **Falta**: curso, trilha e ocupação de arqueologia (a busca por "arqueolog" só achou o que está acima); expedição; terreno; interpretação; disputa.
- **Modelo §9**: Projeto em etapas (6), com Escada (3).
- **Estado** `arqueologia71?`: `{ desde, nome, exp?: { sitio, etapa, verba, licenca, equipe[], dias, total, fundo[], cego[], tem{}, comunidade, hipoteses, ouvidos, destino, t }, feitas[], sitios{ id: confianca } }`. O mapa do sítio é catálogo puro mais semente; não se grava.
- **Onde**: Carreira › Trabalho, para quem tem o ofício, como `Detetive70` em Trabalho.tsx:275. Porta: graduação nova ou História e pós [S].
- **Ligações**: museu do jogador recebe EMPRÉSTIMO, nunca posse; colecionador da coleção particular pode ter peça sem procedência (vira caso de devolução); universidade paga edital; filho ou aluno como voluntário [S].
- **Época e país**: antes da metade do século XX, poucas licenças e a comunidade raramente ouvida; mostrar isso como decisão, com custo [S]. No Brasil, Lei 3.924/1961 e Constituição (art. 20, X, e 216) fazem do achado patrimônio público: conheço, FALTA conferir na fonte. Fora do Brasil, regra geral "pertence ao país", salvo pesquisa por país.
- **Riscos**: o achado virar bem à venda (não criar `Colecionavel`); dias da expedição e jornada do emprego contarem duas vezes; salário e verba (a verba é da expedição, nunca entra na conta); modo rápido precisa fechar a expedição sozinho com texto; restos humanos sempre com escolha respeitosa e nunca em vitrine.
- **Tamanho**: a prévia tem 2 sítios (Barra do Cesto e Serra Fria), com 11 achados, evento e três perguntas próprios em cada um. Para o jogo, 6 a 8 sítios, cada um com história, camadas e três perguntas; senão as expedições se repetem.

## 9. Agência de detetive
- **Já existe e continua**: os quatro degraus (dados/ocupacoes70.ts; `DEGRAUS70`, detetive70.ts:65); dono de agência com dois casos por ano (linha 73); caso por pistas, 5 dias (linha 35); casos curtos (143); pastas antigas de cinco passos (curtos70.ts:61); informantes pagos por ano (43, 183); livro do ano (44, 378); abrir a agência pede 6 casos resolvidos (227-236).
- **Falta**: equipe com cargo, jeito, cansaço e confiança; distribuir gente; caso de vários anos que dependa da equipe; folha de pagamento. Informante não é funcionário: ajuda uma vez por caso.
- **Modelo §9**: Campo (1), com Mesa (2).
- **Estado** `agencia71?`: `{ desde, caixa, gente: [{ id, nome, genero, idade, sabe[3], jeito, cansaco, confianca, desde, saiu? }], semestre, mesa[2], onde{}, grande?: { id, cap, pts[3], provas, cartas[], escolhas[] }, eventos[], erroGuardado?, feitos[], livros[] }`. `detetive70` segue dono de reputação e casos resolvidos.
- **Onde**: a mesma tela do detetive, só no degrau 3: partes O semestre, O caso grande, Equipe, Contas; o caso por pistas fica como "o seu caso". Assim ninguém perde o que a 70 deu.
- **Substitui**: no degrau 3, um dos dois casos por pistas do ano passa a ser distribuído à equipe; a contratação de informante passa a contratar gente.
- **Ligações**: ex-colega da polícia ou amigo com talento pode ser contratado [S]; Justiça para o processo do erro (sem duplicar com `v.justica`); jornal e fama quando o caso grande fecha.
- **Época e país**: já resolvido na 70 (fora de CN, KP, CU; dono de agência desde 1938 como aproximação). O caso grande precisa de versões: antes de 1990 sem câmera nem celular; microfilme e cartório servem bem.
- **Riscos**: dupla cobrança, o maior: a ocupação `detetive_agencia` já paga salário de 11.500 e cobra sala em `custosDoTrabalho` (detetive70.ts:378-383). Ou o salário vira a retirada da agência, ou a folha é só informativa. Também: `clientela` e `rep` já sobem com caso resolvido; agência não pode virar `Empresa` ao mesmo tempo; saves no degrau 3 entram com equipe vazia e contratam; prisão ou saída da profissão fecha a equipe com texto (a 70 já faz isso com informantes, linha 398).
- **Na prévia** o ano tem dois semestres; no jogo, que anda em anos, proponho UMA rodada por ano com 3 casos, e o caso grande durando de 4 a 8 anos.
- **Tamanho**: cerca de 40 casos de uma linha, 3 ou 4 casos grandes de quatro capítulos, 8 jeitos de funcionário, 10 situações de equipe.

## 11. Inventor
- **Já existe**: abrir negócio pequeno com sócio, empréstimo ou horas vagas (sistemas/negocio.ts:148), empresa (sistemas/empresas.ts:191), empresa grande com projeto e capital (sistemas/empresas129.ts:1255); casos de empresa por faixa e família (v57/empresa/mesa57.ts:75; `industria` e `oficina` em ramo57.ts:14); marcos da empresa (v43/empresa/empresa43.ts:97); um caso de patente do reitor (reitoria56.ts:435) e uma pasta política (v53/politica/pastas53.ts:378). O traço "inventor" da criança (v44/criacao/criacao44.ts:59; v54/criacao/criacao54.ts:261).
- **Falta**: tudo o mais: projeto, protótipo, prova, proteção, licença com renda anual.
- **Modelo §9**: Projeto em etapas (6). Se vira empresa, passa ao Campo que já existe.
- **Estado** `inventor71?`: `{ proj?: { problema, pecas[3], consertos[], vistos[], provas, publico?, direito?, etapa, gasto, t }, licencas: [{ invencao, porAno, ate, forca }], estante: [{ problema, pecas, consertos, ano, fim, total }], licoes }`.
- **Onde**: Tempo › Hobbies como porta (oficina em casa) e a página do projeto em Carreira [S]. A prévia mostra em Negócios. Não exige emprego: qualquer adulto, e adolescente até a prova em família.
- **Ligações**: habilidade `manual` e exatas somam (o domínio `manual` já existe nos negócios, dados/negocios.ts:59); criança de traço inventor ajuda; empresa criada a partir da patente nasce como negócio `oficina` ou empresa `industria`, com a invenção no nome e bônus de reputação, sem segundo sistema de anos.
- **Época**: cada problema tem `desde` e `ate`, e as peças também (motor elétrico depende de haver luz em casa; bateria, de década). A prévia mostra 1931, 1974 e 2026. Patente no Brasil: prazos de 15 anos nas leis antigas e 20 anos para invenção na Lei 9.279/1996, 15 para modelo de utilidade: FALTA conferir na fonte. Países sem propriedade privada: prêmio e diploma em vez de licença [S].
- **Riscos**: renda contada duas vezes (licença E lucro da empresa pela mesma ideia); dinheiro fácil repetindo vendas, daí um projeto por vez e o mesmo problema só uma vez por vida; licença na herança (a patente em vigor passa ao herdeiro, o projeto aberto não); modo rápido não abre projeto sozinho; invenção plausível e sem marca real.
- **Desenho**: três vagas com três peças dão 27 combinações por invenção com 9 traços desenhados, mais 9 consertos. Para o jogo, 10 a 12 problemas ao longo do século.

## Para decidir com o usuário
1. Agência: a folha sai do caixa da agência e o salário fixo de dono acaba (proposta), ou fica como está e a folha só aparece no papel?
2. Arqueologia: curso próprio de graduação ou entrada por História e pós? Proposta: curso próprio, com História também valendo.
3. Inventor: aberto a qualquer adulto como projeto de casa (proposta), ou também um cargo na carreira?

# VIDA 56 — Plano: as profissões, continuação

- **Base:** a versão 55 publicada (`7c2d9216`). **Ramo:** `claude/vida56-profissoes`.
- **Pedido do dono do jogo (16/12/2026):** continuar as atualizações das profissões, nas quatro frentes que os relatórios da 53 e da 54 deixaram em aberto.
- **Fontes:** `docs/VIDA56-FONTES.md`. Um agente só, sem subagentes (Manual, seção 4).

## As quatro frentes

| Frente | De onde vem | Fases |
|---|---|---|
| Carreiras novas | As três que restam em `CARREIRAS_FUTURAS53`: reitor, sindicalista e diretor de hospital | 1, 2 e 3 |
| Profissões rasas | As famílias que a 53 abriu com 4 a 6 casos cada (consultório, prancheta, repartição, aula, apito, comissão) | 4 |
| Desenho que muda | A pendência da auditoria visual da 54 (submundo, estudos, ofício da v16, decisões das empresas, técnico, e-sports) | 5 |
| Pendências da 54 | A Justiça fora do Brasil, a mesa de quem toma posse no meio do ano, o atleta do empresário no elenco | 6 |
| Agente de jogadores | Pedido do dono do jogo durante a execução: aprofundar a carreira do empresário de atletas | 6b |

Uma decisão vale para as três carreiras novas: **o emprego de base continua** (o professor segue professor, o médico segue médico, o trabalhador segue na empresa). O cargo novo fica num estado próprio, com gratificação somada ao salário enquanto dura. Assim a pesquisa do professor, o plantão do médico e a escada do emprego não se perdem, e o fim do mandato devolve a pessoa ao que ela era.

---

## Fase 1 — A reitoria

**Modelo principal:** Escada (chefe de departamento, diretor da unidade, pró-reitor, reitor). **Apoio:** Mesa (os casos do cargo) e Grupo (os três segmentos: docentes, técnicos e estudantes).

**O que existe:** o professor universitário concursado, com a vida acadêmica (`sistemas/academia`, `sistemas/paralelas`). Nenhum cargo de direção.

**O que muda** (`v56/reitoria/reitoria56.ts`):
- **A escada, por eleição ou indicação:**
  - chefe de departamento: os colegas votam; pede 3 anos de casa;
  - diretor da unidade: a consulta à unidade; pede ter chefiado o departamento;
  - pró-reitor: o reitor (com nome) convida quem tem bom nome;
  - reitor: a consulta à comunidade, a lista do conselho e a nomeação.
- **A regra de cada época (Brasil):**
  - até 1977, a lista do conselho universitário, sem consulta (abstração);
  - de 1977 a 1995, lista sêxtupla, mandato de quatro anos sem recondução;
  - de 1996 em diante, lista tríplice, peso mínimo de 70% dos docentes na consulta, uma recondução;
  - quem nomeia pode escolher outro nome da lista: a chance aparece na tela e cresce nos anos de exceção (1964–1984).
- **Fora do Brasil:** duas formas, por abstração: a eleição pela comunidade ou pelo senado acadêmico (Argentina, Alemanha e os demais de tradição continental) e a escolha por um conselho (Estados Unidos, Reino Unido, Japão). O título muda com o país.
- **Os indicadores:** o apoio de cada segmento, o caixa da universidade (em meses de custeio), o nome acadêmico, as obras entregues.
- **A mesa:** cerca de 30 casos, com data de início e de fim: a greve, o corte de verba, a reitoria ocupada, o trote, o plágio do titular, a fundação de apoio, as cotas (2012), a expansão (2007), a seleção unificada (2010), o hospital universitário (2011), as aulas remotas (2020–2021), o decreto que expulsa estudantes (1969–1979), a polícia no campus.
- **As ações do cargo:** lançar a candidatura, fazer campanha em cada segmento, entregar uma obra (com o caixa da universidade), reunir o conselho.
- **Integração:** a greve do sindicato dos docentes (fase 2) chega à mesa; o hospital universitário liga a reitoria ao hospital (fase 3); o reitor com nome público recebe convite da política.

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Entregar uma obra | Um prédio a mais no campus | Para sempre |
| Greve na mesa | A faixa na fachada da reitoria | Enquanto a greve durar |
| Reitoria ocupada | As barracas na porta | Até o caso ser decidido |
| Campanha num segmento | A bancada daquele segmento no conselho muda de cor | Até a eleição |
| Subir de cargo | O degrau aceso na escada | Enquanto durar o mandato |

**Medida:** teste da regra de cada época (sêxtupla, tríplice, recondução); teste dos casos sem repetição; simulação de 30 anos de professor: quantos chegam à reitoria tentando e sem tentar.

---

## Fase 2 — O sindicato

**Modelo principal:** Grupo (a diretoria, a oposição, a base). **Apoio:** Escada (filiado, delegado, diretor, presidente, federação) e Projeto em etapas (a campanha salarial do ano).

**O que existe:** a greve como caso solto na mesa do ofício (`oficio48`); o sindicato citado em textos de época e na política.

**O que muda** (`v56/sindicato/sindicato56.ts`):
- **A entrada:** filiar-se, para quem tem emprego com patrão (ou é servidor, depois de 1988). Para votar e ser votado: dois anos na categoria e seis meses de filiado.
- **A categoria** sai do emprego: metalúrgicos, comerciários, bancários, professores, rodoviários, construção, saúde, servidores, rurais e as demais.
- **A escada:** delegado de base (os colegas escolhem), diretor (entrar numa chapa), presidente (encabeçar a chapa e vencer a eleição do sindicato, com mandato de três anos), federação.
- **O grupo:** três alas com líder de nome (a situação, a oposição, os independentes), cada uma com tamanho e apoio a você; o patrão do outro lado da mesa, com memória.
- **A campanha salarial (projeto):** a pauta, a assembleia, a mesa de negociação, a greve (se a assembleia aprovar) e o desfecho (acordo, dissídio no tribunal ou derrota). Cada etapa diz antes o que muda no risco e no resultado.
- **A regra de cada época (Brasil):**
  - de 1943 a 1988: sindicato único, tutelado pelo Ministério do Trabalho, sustentado pelo imposto sindical;
  - de 1964 a 1978: a greve é ilegal na prática; a diretoria que para pode sofrer intervenção e o dirigente pode ser preso;
  - de 1978 a 1988: as greves voltam, ainda com risco de intervenção;
  - de 1989 em diante: a greve é direito, com aviso de 48 horas (72 nos serviços essenciais);
  - de novembro de 2017 em diante: a contribuição deixa de ser obrigatória e o caixa depende dos filiados;
  - o dirigente não pode ser demitido, da candidatura até um ano depois do mandato.
- **Fora do Brasil:** regras gerais (sem imposto, sem sindicato único) e uma tabela de quando o sindicato livre é legal em cada país do jogo.
- **Integração:** a greve da mesa do ofício passa a ser a do seu sindicato; o presidente de sindicato ganha base para a política; o aumento conquistado entra no salário.

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Filiar gente, panfletar | A assembleia na porta da empresa cresce | Enquanto a base durar |
| Aprovar a pauta | As faixas com a pauta | Até o fim da campanha |
| Entrar em greve | Os portões fechados e o piquete | Enquanto a greve durar |
| Vencer ou perder uma ala | A sede do sindicato, com as três alas e o tamanho de cada uma | Sempre |
| Intervenção | A sede lacrada | Até a intervenção acabar |

**Medida:** teste das regras de época (greve antes e depois de 1989, o caixa depois de 2017, a estabilidade); teste da campanha em etapas; simulação de 20 anos: reajuste médio com e sem direção ativa.

---

## Fase 3 — A direção do hospital

**Modelo principal:** Escada (chefe de serviço, diretor clínico, diretor técnico, diretor-geral). **Apoio:** Campo (o hospital é algo que se cuida) e Mesa.

**O que existe:** o plantão do médico e a escala da enfermagem (v16), sem direção.

**O que muda** (`v56/hospital/hospital56.ts`):
- **A escada:**
  - chefe de serviço: o médico experiente do hospital;
  - diretor clínico: eleito pelo corpo clínico (voto direto e secreto);
  - diretor técnico: nomeado pela direção, sempre médico, responde pelo hospital perante o conselho;
  - diretor-geral: médico, ou a enfermeira-chefe que fez a gestão.
- **O hospital** (três tipos: público, filantrópico e particular): leitos, ocupação, fila do pronto-socorro, caixa, qualidade, moral da equipe.
- **As ações (cada uma custa do caixa do hospital):** abrir leitos, abrir a UTI, comprar o tomógrafo, contratar plantonistas, fazer o mutirão de cirurgias, reformar o pronto-socorro, buscar a acreditação.
- **A mesa:** cerca de 30 casos com data: a última vaga da UTI, o surto de infecção, a greve da enfermagem, o plantonista que falta, a glosa do plano de saúde (1998), a tabela do sistema público (1990), o político que quer furar a fila, a epidemia nova (1983), a pandemia (2020–2021), o prontuário eletrônico, o ataque ao sistema (2017), a organização social (1998), a empresa dos hospitais universitários (2011), o piso da enfermagem (2022).
- **A regra de cada época (Brasil):** antes de 1990, o hospital público atende pelo instituto da previdência (só quem tem carteira); depois, pelo sistema único. A acreditação só existe a partir de 1999.
- **Integração:** o hospital universitário responde ao reitor (fase 1); a greve da saúde é a do sindicato (fase 2).

**O que muda na tela:**
| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Abrir leitos | Mais um andar no prédio | Para sempre |
| Abrir a UTI | A ala com a placa | Para sempre |
| Comprar o tomógrafo | A sala de imagem acesa | Para sempre |
| Contratar plantonistas, reformar o pronto-socorro | A fila de ambulâncias e de gente na porta diminui | Enquanto a fila durar |
| Acreditação | O selo na fachada | Enquanto a qualidade se mantiver |
| Greve | A faixa na porta | Enquanto durar |
| Pandemia | A tenda de campanha no pátio | 2020 e 2021 |

**Medida:** teste da escada (o diretor clínico eleito, o técnico só médico); teste das ações mudando o desenho; simulação de 15 anos de direção: fila, caixa e qualidade com direção presente e ausente.

---

## Fase 4 — As profissões rasas

**Modelo:** Mesa, com Escada e Grupo (o da `oficio48`), agora com o lugar de trabalho desenhado.

**O que está errado:** as seis famílias da 53 têm de 4 a 6 casos. Em oito anos de carreira, o jogador vê tudo. Não há história de mais de um ano nem desenho do lugar.

**O que muda** (`v56/oficio/oficio56.ts`, `ui/v56/Lugar56.tsx`):
- **Casos novos, de cada profissão e de cada época:** cada família passa a ter 14 ou mais; as sete profissões do consultório ganham casos só delas.
- **Histórias que voltam:** uma escolha pode deixar uma marca no ofício, e um caso posterior só aparece para quem tem a marca (o paciente que volta, o processo no conselho, a obra que rachou).
- **O lugar desenhado:** o consultório, a prancheta, a repartição, a sala de aula, o campo do árbitro e a quadra da comissão. O desenho muda com o degrau da carreira, com os feitos (os diplomas e as fotos na parede), com o clima (a fila, a pilha) e com a época (a ficha de papel e o computador).

**Medida:** teste que conta os casos por família e por profissão; teste da marca que traz o caso de volta; teste do desenho mudando com os feitos.

---

## Fase 5 — O desenho que muda

Para cada área, primeiro a lista das ações que hoje só mudam número e texto; depois o desenho.

| Área | O que se audita |
|---|---|
| Submundo | As ações da central do crime |
| Estudos | As escolhas do ano letivo e da faculdade |
| Ofício (v16) | Os painéis do médico, do advogado, do professor, do programador, do engenheiro e os demais |
| Empresas (v12.9) | As decisões de gestão |
| Técnico (v43) | As decisões de treino, elenco e diretoria |
| E-sports (v25) | As decisões de treino e de equipe |

A lista de cada área entra no relatório, com o que foi desenhado e o que ficou de fora.

---

## Fase 6 — As pendências da 54

- **A Justiça fora do Brasil:** as três carreiras nos países do jogo, pela família jurídica (`mundo/justicaPorPais`): concurso nos de direito continental, nomeação depois de anos de advocacia nos de direito anglo-saxão. Os casos presos a uma lei brasileira ficam só no Brasil.
- **A posse no meio do ano:** quem toma posse assume o gabinete na hora, com a pilha herdada e os casos do ano.
- **O empresário:** o atleta da carteira aparece no elenco do clube do dono e no do técnico, quando joga lá.

---

## Fase 6b — O agente de jogadores (pedido do dono do jogo, 16/12/2026, no meio do trabalho)

**Modelo principal:** Campo (a carteira, que se cuida). **Apoio:** Mesa (as negociações e os casos) e Escada (o tamanho da agência).

**A auditoria do que a 54 entregou, contra o padrão do manual:**

| Elemento | Na 54 | Na 56 |
|---|---|---|
| Desenho do estado | Os cartões dos atletas e a mesa da negociação | A sede da agência, que cresce; as marcas no cartão |
| Diagnóstico | Não havia | "O que a carteira pede agora" |
| Conta do período | Só o total do ano anterior | Por partes: salários, vendas, outros, custos |
| Efeito dito antes | "Pedir mais (o outro lado pode sair)" | A chance em número; cada plano e cada pessoa da equipe com a conta que muda |
| Histórias de vários anos | Não havia | Cinco casos que voltam com o mesmo atleta |
| Ações personalizadas | Só "ir ver" | O plano de carreira de cada atleta (um por ano) e "liberar" (que não tinha botão) |
| Progressão | Não havia | A escada da sede (6, 10, 15, 22 atletas) e a equipe |
| Época | Licenças, passe, fundos | Passaporte comunitário, menor de 18, solidariedade, janela, imagem, clube-empresa, futebol feminino |
| Custos | A agência não custava nada | A sede e a equipe custam todo ano |

**O que muda na tela:**

| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Mudar de sede | O prédio cresce e a parede ganha mais molduras | Para sempre |
| Contratar alguém | Uma janela acesa com o nome do setor | Enquanto trabalhar na agência |
| Captar ou perder um atleta | Um retrato a mais ou a menos na parede | Enquanto estiver na carteira |
| Escolher o plano do atleta | Um selo no cartão; "na vitrine" na faixa | Até o fim do ano |
| Decidir um caso (lesão, suspensão, empréstimo, seleção, sem jogar) | Uma faixa colorida no cartão, e a atadura na lesão | Até o ano em que o estado acaba |
| Fechar contrato de material | Uma etiqueta na camisa do cartão | Enquanto o atleta estiver na agência |
| Vender parte dos direitos a um fundo | O sinal de porcentagem no cartão | Até a venda ou a recompra |

---

## Fase 7 — Fechamento

1. O registro dos ofícios (`registroOficios53`) com as três carreiras e a lista das futuras vazia.
2. As três buscas de carreira acham as novas e dizem o que falta.
3. A tela final conta a reitoria, o sindicato e a direção do hospital.
4. Notas da versão 56, vidas de teste e capturas de antes e depois.
5. Bateria completa, build de produção e conferência no navegador.
6. `docs/VIDA56-REPORT.md` na estrutura da seção 15 do manual.
7. Publicação e conferência do site pelo conteúdo.

## Decisões tomadas sem consulta (para o dono do jogo rever)

1. **As centrais sindicais não têm nome real.** O jogo diz "a central", como faz com as organizações do crime.
2. **A reitoria vale para a universidade pública.** Na faculdade particular, quem nomeia é a mantenedora; fica para depois.
3. **A direção do hospital vale para médicos e para a enfermagem.** O administrador hospitalar de formação fica para depois.

## Fase 8 — O berço (pedido do dono do jogo, 16/12/2026, no meio do trabalho)

O pedido: nascer numa família pobre ou numa bilionária não fazia diferença; e o jogador quer escolher.

Modelo de caminho: **Mesa** (uma situação por ano, da idade e do berço) com o desenho da casa de origem.

| Elemento | Antes | Na 56 |
|---|---|---|
| Degraus | Cinco classes; a "rica" rendia o mesmo que a média alta | A família milionária e a bilionária são degraus próprios, com a fortuna como reserva da casa |
| Escolha | Cinco classes ou o acaso | As cinco, mais milionária e bilionária; a tela diz o que cada uma muda antes de escolher |
| Contas | Mesada, estudo, ajuda e pedido paravam no teto da folga do mês | Cada conta tem o valor da fortuna; a herança é a própria fortuna |
| Situações | As mesmas para todos | 11 da casa pobre e 12 da casa rica, cada saída com o efeito dito antes |

| Ação | O que o desenho mostra | Por quanto tempo |
|---|---|---|
| Nascer num berço | A casa de origem: um cômodo, a casa simples, o sobrado, a mansão, a propriedade com guarita | Enquanto o berço for esse |
| A casa no limite | A janela apagada (a luz cortada) | Enquanto a casa estiver no limite |
| Situação à espera | O envelope na porta | Até você responder, ou até a virada do ano |
| Combinar o fundo | O cofre aceso | Enquanto o fundo depositar |

## Fase 9 — Três espaços de save (pedido do dono do jogo, 16/12/2026)

Três espaços na tela inicial, cada um com uma vida inteira (o save e o anterior dele). O espaço 1 usa as chaves de sempre: a vida que já existia não é convertida nem movida. As vidas passadas e a cópia de segurança são do jogo, não do espaço. Trocar de espaço grava antes o que estava pendente, no espaço de onde veio.

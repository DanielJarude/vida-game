# VIDA 71 · o exame das profissões

Pedido: ver se outras profissões têm os mesmos problemas de ator e diretor de cinema (fracas e com defeito) e corrigir.

**O que foi examinado.** Por código, todas as trilhas de `OCUPACOES`: porta de entrada, degraus, datas, empregador, cenas do ofício e ações oferecidas. Por simulação, uma vida por trilha, em São Paulo, a partir de 2022, com o perfil que a profissão pede, por 22 anos, com escolhas ao acaso. Mais catorze trilhas em Chicago (a partir de 2022) e catorze em São Paulo a partir de 1945, por 15 anos.

**O que ficou fora.** Ator, diretor de cinema, humorista, circo, chef, arqueologia, detetive, inventor e a política (outros agentes, ou módulo grande demais para este exame). As telas de cada profissão não foram abertas uma a uma. Uma vida por trilha mostra defeito, não mede média: os números da tabela são de uma vida só. O atleta, o piloto, o jogador de e-sports e o produtor rural entraram sem a equipe ou a terra que o jogo monta antes; por isso aparecem sem salário ou parados, e a tabela não os julga.

## Portas de entrada

| profissão | antes | agora |
|---|---|---|
| escritor | só com um prêmio literário, que vem uma vez na vida | manda o original às editoras, uma vez por ano (técnica 72 e um original); a partir de 16% por ano, e sobe com a insistência |
| comissão técnica (futebol, futsal, basquete, vôlei, natação, atletismo, lutas) | só ex-atleta | quem ensina ou prepara atletas há 3 anos pede uma chance na base: 16% a 60% |
| treinador de tenistas | só ex-tenista | professor de tênis há 4 anos: 18% a 55% |
| analista de desempenho | só ex-atleta | manda uma análise pronta a um clube: 20% a 55% |
| comentarista esportivo | só ex-atleta | teste na rádio ou na TV, para quem vem do jornalismo, da comissão ou do apito: 14% a 60% |
| gerente esportivo | só ex-atleta | projeto à diretoria, para quem vem da comissão ou da gestão: 10% a 45% |
| analista e narrador de e-sports | só ex-jogador | estudo dos adversários, ou narração de campeonato aberto: 20% a 55% |
| criador de conteúdo | convite de 25% ao ano, com 50 mil seguidores | também procura uma agência, com 30 mil e a conta paga: 35% a 70% |

As chances são por ano, com o que falta escrito na tela. O sim vira um convite, aceito pelo caminho de sempre.

Já tinham porta própria, conferida no código: músico (3% a 40% ao ano, pela banda e pelo público) e bailarino (a mesma conta, até os 27 anos), pesquisador (6% a 60%, seleção de pós-doutorado), produtor rural (comprar ou arrendar terra), empresário de atletas (abrir a agência), e-sports e piloto (carreira própria), astronauta (seleção). Atleta, futebol, basquete e tênis entram pela peneira. Defensor, juiz, promotor, policial, bombeiro e militares entram por concurso ou alistamento; o convite é só para subir, o que é normal.

## Defeitos achados e corrigidos

**Os mesmos de ator e diretor**

- **Ação de outra profissão.** Tatuador, ilustrador, fotógrafo, produtor audiovisual, dublador e criador recebiam "Cair na estrada (uma turnê)" e "Estrear um trabalho novo"; o produtor de discos, "Fazer um show numa casa pequena". O livro que repercutia chamava o escritor para subir ao palco num festival.
- **Direitos que paravam.** O livro, o disco produzido e a exposição deixavam de pagar quando a pessoa trocava de trabalho. Agora pagam até o prazo. Os livros e prêmios de antes também voltaram a contar na lista de sonhos e na porta do cinema.
- **O ofício que sumia com trabalho andando.** Escritor, bailarino e empresário de atletas podiam "minguar" (3% ao ano) no meio de um livro, de uma temporada ou com a carteira cheia; a bolsa de pesquisa minguava antes do prazo.
- **Aumento que evaporava.** O degrau do portfólio e do estúdio dava 25% a mais, e a virada do ano recalculava tudo sem ele. Quem saía da companhia de dança perdia metade do salário só por um ano, e a volta dobrava o que já tinha voltado.
- **Tela que se contradizia.** Escritor, bailarina de companhia e músico de orquestra viam o medidor "Trabalhos: pouca" para sempre e a frase "é o topo da carreira" ainda no primeiro degrau; o músico concursado aparecia como "por conta própria".
- **O mesmo de sempre.** Os dez títulos de livro e os oito de dança se repetiam.
- **Época.** O site em 1955, a ONG em 1960, o áudio às onze da noite em 1970. O cachê de um show em 1930 era o de hoje.
- **Os primeiros anos por conta própria.** Em ano de crise, quem começava com dez fregueses perdia oito e fechava em dois anos (4% chegavam ao sexto ano; agora, sete em cada dez). Pescador, produtor rural e agrônomo sumiam por morar em cidade, onde "não há agro": de cada cinco pescadores, um chegava ao sexto ano; agora, quatro.
- **A agenda do criador** lotava sem nenhum seguidor. Agora segue o público dele.

**Outros**

- **Cena do ofício errado.** Psicólogo, árbitro, dublador, guia, corretor, pescador e criador recebiam "um condomínio pede orçamento"; juíza, comissário e barman apresentavam "à diretoria"; o professor particular fazia chamada; o entregador socorria "passageiro"; o nutricionista esperava a rendição do plantão; "Causa direito criminal: uma costureira demitida sem acerto".
- **Cena que nunca chegava.** O escritor não tinha nenhuma; as da PM e dos bombeiros estavam escritas e não eram sorteadas.
- **Ofício sem nenhuma cena.** Aviação, trilhos, bar, brigada, serviço social, biologia, orquestra, comissão técnica, análise, gestão, agro, ambulante, escola de línguas e outros. Entraram cenas próprias (`sistemas/situacoes71.ts`), cada uma com duas saídas ou mais e quatro desfechos.
- **Degrau que a tela negava.** Cozinheiro → chef, auxiliar de creche → professora. Quando o degrau de cima é outra vaga, a tela diz qual.
- **Fora do Brasil.** A carreira pública dos Estados Unidos dizia "mudar de cargo é outro concurso"; escritora e bailarina recebiam "mesma mesa, mesmo crachá".
- **Demissão em 1946** pagava FGTS (de 1966) e seguro-desemprego (de 1986). Agora vale a lei de cada época: nada até 1935, um mês por ano de casa até 1966, o fundo a partir de 1967. A chefia "mandava mensagem às dez da noite" em 1950.
- **Data.** Analista de e-sports, comentarista de TV, soldador e outras 40 existiam em 1905.
- **Texto.** "na Lojas Zenit", "em por conta própria", "Dez anos de o espaço", "Rafaela, autoritário", "você tem nenhuma"; o servidor que ia "para outra empresa"; "a equipe ganhou outra chefia" para quem trabalha só; "você já disse não a isso" numa cena em que ninguém disse não; "uma empresa" como nome da emissora, do clube e da prefeitura.

## A tabela

"Cenas" são os acontecimentos de trabalho com escolha: total / textos diferentes. "Anos sem nada" são os anos sem cena nem notícia de trabalho. "Renda ÷ salário" perto de 1 quer dizer pago uma vez (0,7 a 0,9 é o imposto; 0 é o ano em que perdeu o emprego). As partes rodaram durante as correções, então a tabela mostra o estado do meio do caminho, não o final.

| trilha | entrada | subida em 22 anos | salário (primeiro → último) | renda ÷ salário | cenas / textos distintos | anos sem nada | saídas | o que tem de próprio |
|---|---|---|---|---|---|---|---|---|
| academia | porta:oportunidade | pesquisador | 5960 → 7210 | 1.0–1.0 | 4/4 | 6 | 10 | a vida acadêmica; a reitoria |
| administrativo | permitido | jovem_aprendiz → aux_adm (acima: assistente_adm: permitido) | 1300 → 2600 | 0.9–1.0 | 8/8 | 2 | 8 | a mesa do ofício: escritorio |
| agente_esportivo | porta:oportunidade | empresario_atletas | 1930 → 2470 | 0.9–1.0 | 11/11 | 10 | 0 | a agência de atletas; a sede, a equipe e o plano de cada atleta |
| agro | permitido | trabalhador_rural → operador_maquinas (acima: operador_drone: permitido; tecnico_agricola: permitido; agronomo: permitido) | 2190 → 4880 | 0.9–1.0 | 11/11 | 5 | 1 | a mesa do ofício: campo |
| alimentacao | permitido | aux_cozinha → padeiro | 2140 → 3380 | 1.0–1.0 | 17/15 | 0 | 1 | a mesa do ofício: cozinha |
| analise_esportiva | porta:oportunidade | analista_desempenho → coordenador_analise | 8070 → 14690 | 0.9–0.9 | 10/10 | 8 | 1 | a comissão |
| arbitragem | permitido | arbitro → arbitro_nacional (acima: arbitro_fifa: permitido) | 2350 → 12260 | 0.9–0.9 | 4/4 | 15 | 1 | o apito; a mesa do ofício: apito |
| arquitetura | permitido | arquiteto | 4160 → 10070 | 0.9–0.9 | 9/9 | 7 | 0 | a mesa do ofício: prancheta |
| artesanato | permitido | artesao | 1730 → 3710 | 0.9–1.0 | 8/8 | 9 | 0 | a obra |
| atendimento | permitido | operador_telemarketing → supervisor_atendimento | 2090 → 3680 | 1.0–1.0 | 2/2 | 2 | 0 | a mesa do ofício: balcao |
| atleta | porta:oportunidade | jogador_futebol | 4170 → 6020 | 1.0–1.0 | 2/2 | 12 | 0 | a temporada do atleta |
| automobilismo | porta:oportunidade | piloto_corrida | sem salário |  | 3/3 | 15 | 0 | a temporada do piloto |
| aviacao_cabine | permitido | comissario_voo → chefe_cabine | 5620 → 9010 | 0.9–1.0 | 7/7 | 1 | 2 | a mesa do ofício: voo |
| aviacao_voo | permitido | instrutor_voo → copiloto → comandante → comandante_internacional | 5130 → 49860 | 0.9–1.0 | 8/8 | 5 | 1 | a mesa do ofício: voo |
| bar | permitido | ajudante_bar → barman → chefe_bar (acima: gerente_bar: permitido) | 2210 → 4700 | 1.0–1.0 | 8/8 | 3 | 3 | a mesa do ofício: bar |
| beleza | permitido | manicure → cabeleireiro | 1290 → 5220 | 0.9–0.9 | 18/17 | 1 | 1 | a mesa do ofício: salao |
| biologia | permitido | biologo → biologo_coordenador → gerente_ambiental | 5620 → 16080 | 0.9–1.0 | 9/9 | 5 | 2 | a mesa do ofício: campo_bio |
| bombeiro | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | bombeiro → sargento_bombeiro | 6220 → 11870 | 0.8–0.9 | 13/13 | 3 | 0 | a farda |
| bombeiro_civil | permitido | bombeiro_civil → bombeiro_civil_lider → bombeiro_civil_mestre | 3650 → 11150 | 0.9–1.0 | 5/5 | 3 | 2 | a mesa do ofício: brigada |
| campo | porta:oportunidade | produtor_rural | 2400 → 6480 | 0.9–0.9 | 5/5 | 10 | 2 | a mesa do ofício: campo |
| comercio | permitido | atendente → vendedor → supervisor_loja (acima: gerente_loja: permitido) | 2190 → 4890 | 1.0–1.0 | 15/14 | 0 | 2 | a mesa do ofício: balcao |
| comissao_esports | porta:oportunidade | analista_esports (acima: tecnico_esports: permitido) | 5060 → 7200 | 0.9–1.0 | 6/6 | 8 | 0 | a comissão |
| comunicacao | permitido | jornalista → editor | 5790 → 12570 | 0.9–1.0 | 17/16 | 1 | 0 | o jornalismo |
| confeitaria | permitido | confeiteiro | 1700 → 4510 | 0.9–0.9 | 20/17 | 2 | 0 | a mesa do ofício: cozinha |
| construcao | permitido | ajudante_obras → pintor | 2570 → 3110 | 0.9–1.1 | 13/12 | 2 | 0 | a mesa do ofício: obra |
| contabil | permitido | contador → coordenador_contabil | 6650 → 13760 | 0.9–1.0 | 18/18 | 2 | 0 | a carteira |
| conteudo | porta:oportunidade | criador_conteudo | 2620 → 7510 | 0.9–1.0 | 12/12 | 6 | 0 | as redes |
| costura | permitido | operador_confeccao → costureiro_piloto | 2170 → 4510 | 0.9–1.0 | 13/13 | 1 | 0 | a mesa do ofício: fabrica |
| cuidado | permitido | cuidador | 2670 → 3000 | 1.0–1.0 | 9/9 | 2 | 1 | a mesa do ofício: casa |
| dados | permitido | analista_dados → cientista_dados | 8700 → 24060 | 0.8–0.9 | 15/15 | 3 | 0 | o projeto |
| danca | porta:oportunidade | bailarino | 5060 → 6730 | 0.9–1.0 | 9/9 | 5 | 0 | a obra |
| defensoria | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | defensor → defensor_segunda → defensor_especial | 31120 → 64160 | 0.9–0.9 | 5/5 | 7 | 0 | a mesa da Justiça |
| design | permitido | designer_jr → designer → diretor_arte | 4840 → 17100 | 0.9–1.0 | 11/11 | 2 | 0 | a obra |
| direito | permitido | advogado_jr → advogado → socio_advocacia | 6240 → 27170 | 0.9–1.0 | 15/15 | 3 | 0 | os processos |
| docencia_superior | permitido | professor_faculdade → coordenador_curso | 6520 → 15790 | 0.8–1.0 | 14/14 | 1 | 2 | as turmas; a reitoria |
| domestico | permitido | diarista → dono_produtora | 1430 → 2260 | 0.9–174.8 | 11/11 | 7 | 1 | a mesa do ofício: casa |
| dublagem | permitido | dublador → dublador_elenco → diretor_dublagem | 2720 → 18420 | 0.9–1.0 | 9/9 | 6 | 0 | a mesa do ofício: estudio |
| educacao | permitido | aux_creche → professor_infantil → coordenador_ped → diretor_escola | 2340 → 13270 | 0.9–1.0 | 13/13 | 1 | 1 | as turmas |
| educacao_fisica | permitido | personal | 2110 → 7130 | 0.9–0.9 | 6/6 | 13 | 0 | **só as cenas** |
| eletrica | permitido | tecnico_refrigeracao | 2320 → 6650 | 0.9–0.9 | 11/11 | 8 | 0 | a mesa do ofício: obra |
| enfermagem | permitido | tec_enfermagem → enfermeiro → enfermeiro_chefe | 3460 → 11430 | 0.9–1.0 | 15/14 | 3 | 1 | a escala; a direção do hospital |
| eng_industrial | permitido | eng_industrial_jr → eng_industrial → gerente_industrial | 9270 → 23940 | 0.8–0.9 | 13/13 | 3 | 3 | a parada |
| engenharia | permitido | eng_jr → eng_pleno (acima: gerente_obras: permitido) | 9800 → 16760 | 0.9–0.9 | 17/13 | 3 | 1 | a obra |
| ensino_danca | permitido | professor_danca | 2130 → 3260 | 0.9–0.9 | 6/6 | 13 | 1 | a mesa do ofício: aula |
| ensino_musica | permitido | professor_musica | 2440 → 5670 | 0.9–1.0 | 15/15 | 5 | 0 | a mesa do ofício: aula |
| ensino_tecnico | requisito: Pedem 6 anos de experiência na área; você ainda não tem nada. | instrutor_tecnico | 6310 → 9770 | 0.8–1.0 | 11/11 | 3 | 1 | a mesa do ofício: aula |
| espaco | porta:oportunidade | astronauta | 17110 → 26300 | 0.9–1.0 | 6/6 | 7 | 0 | o astronauta |
| esports | porta:oportunidade | jogador_esports | sem salário |  | 7/7 | 13 | 0 | a mesa do e-sports |
| estrada | permitido | motorista_caminhao → caminhoneiro | 4710 → 6590 | 0.9–1.0 | 15/13 | 2 | 0 | a mesa do ofício: estrada |
| eventos | permitido | assistente_eventos → produtor_eventos → produtor_executivo_eventos → diretor_eventos | 3130 → 14710 | 0.9–1.0 | 14/14 | 2 | 0 | a mesa do ofício: eventos |
| exercito_oficial | improvavel | tenente → capitao (acima: tenente_coronel: permitido; coronel: permitido; major: permitido) | 10770 → 14020 | 0.8–0.8 | 11/11 | 2 | 1 | a farda |
| exercito_praca | porta:oportunidade | soldado_ep | 1940 → 2070 | 0.9–0.9 | 7/7 | 0 | 17 | a farda |
| exercito_sargento | improvavel | aluno_sargento → sargento → subtenente | 2480 → 10080 | 0.8–0.9 | 13/13 | 3 | 0 | a farda |
| farmacia | permitido | farmaceutico → farmaceutico_analista | 6610 → 10690 | 0.9–1.0 | 10/10 | 3 | 1 | a mesa do ofício: consultorio |
| federal | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | policial_rodoviario | 13350 → 21390 | 0.9–0.9 | 9/9 | 6 | 0 | **só as cenas** |
| financas | permitido | analista_financeiro → gerente_banco | 7350 → 12630 | 0.9–0.9 | 11/11 | 3 | 1 | a mesa do ofício: escritorio |
| fiscal | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | auditor_fiscal | 28560 → 42770 | 0.9–0.9 | 15/13 | 1 | 1 | **só as cenas** |
| fisioterapia | permitido | fisioterapeuta (acima: fisio_especialista: permitido) | 5730 → 7300 | 0.9–1.0 | 6/6 | 7 | 1 | a mesa do ofício: consultorio |
| gestao_esportiva | porta:oportunidade | gerente_esportivo → diretor_esportivo | 24000 → 43750 | 0.9–0.9 | 11/10 | 2 | 1 | a gestão |
| guarda | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | guarda_municipal | 4380 → 7010 | 0.9–1.0 | 9/9 | 5 | 0 | **só as cenas** |
| hidraulica | permitido | encanador | 2750 → 5970 | 0.9–1.1 | 15/14 | 5 | 0 | a mesa do ofício: obra |
| idiomas | permitido | professor_idiomas | 3990 → 4080 | 1.0–1.0 | 8/8 | 3 | 2 | a mesa do ofício: aula |
| ilustracao | permitido | ilustrador | 3250 → 6020 | 0.9–1.0 | 10/10 | 12 | 0 | a obra |
| imagem | permitido | fotografo_estudio | 3580 → 4000 | 1.0–1.0 | 4/4 | 1 | 0 | a obra |
| industria | permitido | operador_producao → soldador → lider_producao | 3100 → 7700 | 0.8–1.0 | 10/10 | 4 | 1 | a mesa do ofício: fabrica |
| informal | permitido | ambulante → feirante | 1400 → 3940 | 0.9–1.0 | 7/7 | 11 | 0 | a mesa do ofício: rua |
| inteligencia | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | oficial_inteligencia | 23360 → 39120 | 0.7–0.9 | 10/10 | 8 | 0 | o espião |
| judiciario | improvavel | analista_judiciario | 15710 → 25280 | 0.9–0.9 | 9/9 | 4 | 0 | **só as cenas** |
| limpeza | permitido | aux_limpeza → lider_limpeza | 1880 → 3910 | 1.0–1.0 | 8/8 | 1 | 2 | a mesa do ofício: casa |
| literatura | porta:oportunidade | escritor | 4450 → 6010 | 0.9–0.9 | 14/14 | 7 | 0 | a obra |
| logistica | permitido | estoquista → operador_empilhadeira → analista_logistica → coordenador_logistica | 2690 → 11280 | 0.9–1.0 | 9/9 | 3 | 1 | a mesa do ofício: estrada |
| magistratura | requisito: Desde a EC 45/2004, o concurso pede 3 anos de atividade jurídica depois de formado (advocacia, carg | juiz_substituto → juiz_direito → desembargador | 39500 → 79120 | 0.7–0.9 | 5/5 | 4 | 0 | a mesa da Justiça |
| manutencao | permitido | aux_manutencao | 2550 → 2500 | 1.0–1.0 | 10/10 | 5 | 1 | a mesa do ofício: obra |
| marcenaria | permitido | aux_marcenaria → marceneiro_moveleira | 2270 → 4470 | 0.9–1.0 | 12/12 | 2 | 3 | a mesa do ofício: obra |
| mecanica | requisito: Pedem 2 anos de experiência na área; você ainda não tem nada. | mecanico | 3880 → 5110 | 1.0–1.0 | 14/14 | 5 | 1 | a mesa do ofício: obra |
| medicina | permitido | medico → medico_hospital (acima: cirurgiao: requisito Exige título de especialista: Cirurgia Geral (residência).) | 19890 → 30140 | 0.9–0.9 | 15/12 | 1 | 1 | o plantão; a direção do hospital |
| midia_esportiva | porta:oportunidade | comentarista_esportivo → comentarista_tv | 8610 → 21130 | 0.9–1.0 | 5/5 | 4 | 3 | a mídia |
| midia_esports | porta:oportunidade | caster_esports → caster_esports_principal | 3400 → 20680 | 0.9–0.9 | 11/11 | 8 | 0 | a mídia |
| ministerio_publico | requisito: Desde a EC 45/2004, o concurso pede 3 anos de atividade jurídica depois de formado (advocacia, carg | promotor_substituto → promotor → procurador_justica | 39500 → 79120 | 0.9–0.9 | 2/2 | 6 | 0 | a mesa da Justiça |
| musica | permitido | musico_noite | 2220 → 2940 | 0.9–0.9 | 10/9 | 8 | 0 | o palco |
| nutricao | permitido | nutricionista → nutricionista_especialista (acima: coordenador_nutricao: permitido) | 5250 → 8400 | 0.9–1.0 | 9/9 | 2 | 1 | a mesa do ofício: consultorio |
| odontologia | permitido | dentista → dentista_especialista | 4750 → 20680 | 0.9–1.0 | 19/14 | 0 | 0 | a mesa do ofício: consultorio |
| orquestra | permitido | musico_orquestra | 9840 → 15950 | 0.7–0.9 | 7/7 | 4 | 0 | a obra |
| penal | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | policial_penal | 6530 → 11680 | 0.7–1.0 | 9/9 | 6 | 0 | **só as cenas** |
| pericia | improvavel | perito_criminal | 17910 → 24300 | 0.9–0.9 | 9/9 | 6 | 0 | **só as cenas** |
| pesca | requisito: Não há mar nem rio de pesca por perto de São Paulo. | pescador | 1240 → 2170 | 0.9–1.0 | 5/5 | 10 | 3 | a mesa do ofício: campo |
| pesquisa | improvavel | pesquisador_instituto | 12290 → 21020 | 0.9–0.9 | 12/10 | 6 | 0 | **só as cenas** |
| pilotagem | porta:oportunidade | instrutor_pilotagem → treinador_pilotos | 2450 → 16910 | 0.9–0.9 | 5/5 | 7 | 0 | a formação de pilotos |
| pm | improvavel | soldado_pm → cabo_pm → sargento_pm | 5980 → 10930 | 0.8–0.9 | 8/8 | 5 | 0 | a farda |
| pm_oficial | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | aluno_oficial_pm → tenente_pm → capitao_pm | 5040 → 21930 | 0.8–0.9 | 10/10 | 6 | 0 | a farda |
| policia | impossivel: Este cargo não existe no país onde você mora. | policial (acima: sargento_policia: impossivel Este cargo não existe no país onde você mora.) | 5980 → 9720 | 0.9–1.0 | 12/12 | 3 | 0 | **só as cenas** |
| policia_civil | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | policial_civil | 11250 → 16530 | 0.9–0.9 | 9/9 | 5 | 0 | **só as cenas** |
| posto | permitido | frentista | 2110 → 2510 | 1.0–1.0 | 12/11 | 2 | 1 | a mesa do ofício: balcao |
| predial | permitido | porteiro → zelador | 2300 → 4080 | 1.0–1.0 | 11/11 | 3 | 0 | a mesa do ofício: obra |
| psicologia | permitido | psicologo → psicologo_hospitalar | 5690 → 9270 | 0.9–1.0 | 14/14 | 3 | 0 | os pacientes |
| publico | requisito: Pedem 8 anos de experiência na área; você ainda não tem nada. | chefe_setor | 8060 → 13570 | 0.9–0.9 | 11/11 | 4 | 0 | a mesa do ofício: reparticao |
| radiologia | permitido | tec_radiologia | 4490 → 6250 | 1.0–1.0 | 13/13 | 0 | 0 | a mesa do ofício: consultorio |
| reciclagem | permitido | catador → cooperado_reciclagem | 1510 → 2900 | 0.9–1.0 | 9/8 | 9 | 0 | a mesa do ofício: rua |
| reparos | permitido | tecnico_celular | 1640 → 4890 | 0.9–1.0 | 10/10 | 7 | 0 | a mesa do ofício: obra |
| saude_publica | incompativel: Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes. | agente_saude | 4120 → 5910 | 1.0–1.0 | 8/8 | 6 | 0 | a mesa do ofício: consultorio |
| seguranca_trabalho | permitido | tec_seguranca | 5580 → 5640 | 1.0–1.0 | 12/12 | 1 | 3 | a mesa do ofício: fabrica |
| servico_social | permitido | assistente_social → coordenador_social | 5150 → 8370 | 0.9–1.0 | 8/8 | 5 | 1 | a mesa do ofício: assistencia |
| tecnico_industrial | impossivel: Ainda não existe. | tecnico_sistemas_automatizados → supervisor_manutencao | 7000 → 10970 | 0.9–0.9 | 12/12 | 6 | 1 | a mesa do ofício: fabrica |
| ti | permitido | suporte_ti → dev_jr → dev_pleno → dev_senior → tech_lead | 3050 → 22970 | 0.9–1.0 | 14/11 | 1 | 3 | o projeto |
| transporte | requisito: Exige moto ou bicicleta. | entregador_app | 2500 → 3480 | 0.9–0.9 | 14/13 | 3 | 0 | a mesa do ofício: estrada |
| treino | permitido | treinador_escolinha | 1850 → 2970 | 0.9–0.9 | 8/8 | 9 | 1 | o técnico de futebol; a escolinha e a comissão; o técnico dos outros esportes |
| trilhos | permitido | agente_estacao → operador_trem (acima: controlador_trafego: permitido) | 3880 → 7280 | 0.6–1.0 | 8/8 | 4 | 3 | a mesa do ofício: trilhos |
| turismo | permitido | guia_turismo (acima: guia_internacional: permitido) | 1520 → 3350 | 0.9–1.1 | 6/6 | 8 | 0 | a mesa do ofício: turismo |
| vendas | requisito: Exige carro próprio. | representante | 3500 → 8560 | 0.9–1.6 | 14/14 | 4 | 1 | a mesa do ofício: balcao |
| veterinaria | permitido | veterinario → veterinario_rt | 7420 → 11240 | 0.9–0.9 | 11/11 | 1 | 0 | a mesa do ofício: consultorio |
| vigilancia | permitido | vigilante → supervisor_vigilancia | 3390 → 5980 | 1.0–1.0 | 9/9 | 3 | 1 | a mesa do ofício: portaria |

## Parte 3 · as fracas, na ordem em que um jogador as escolheria

Sem defeito, mas com pouco para jogar. "Casos" são os da mesa do ofício escritos para aquela família, além dos 16 que servem a qualquer emprego. A ordem é uma estimativa, não uma medida.

1. **Policial civil, delegado e investigador (e a polícia de fora):** só cenas. Falta o inquérito que dura meses, com pista, suspeito e parceiro.
2. **Personal e professor de academia:** só cenas; 13 de 22 anos sem nada. Faltam os alunos com nome, objetivo e progresso.
3. **Cozinheiro, padeiro e confeiteiro:** 4 casos. O chef ganhou a cozinha dele; estes, não. Falta a receita própria e o caminho até a casa.
4. **Tatuador, ilustrador, fotógrafo, artesão:** têm o portfólio, com dois tipos de obra; 9 a 12 anos sem nada. Faltam clientes com nome e um estilo que se escolhe.
5. **Perito criminal:** só cenas. Falta o laudo: o que examinar, o que a prova aguenta, o dia no tribunal.
6. **Mecânico:** 3 casos, divididos com outras 7 profissões de obra. Falta a oficina: o diagnóstico, a peça, o carro que se restaura.
7. **Caminhoneiro e motorista de ônibus:** 2 casos. Falta a estrada: rota, frete, caminhão próprio, saudade de casa.
8. **Professor de dança e de música, treinador de escolinha:** 9 a 13 anos sem nada. Falta a turma que cresce com você.
9. **Corretor de imóveis e representante:** 3 casos. Falta a carteira: o imóvel difícil, o cliente que volta, a comissão grande.
10. **Costureiro:** 2 casos. Falta a encomenda e um caminho até a moda.
11. **Cabeleireiro, barbeiro e manicure:** 3 casos. Falta a clientela com nome e a cadeira alugada antes do salão.
12. **Policial rodoviário, guarda municipal e policial penal:** só cenas. Falta o plantão jogável; dá para usar a farda da PM como base.
13. **Pescador, agrônomo e trabalho rural:** 2 casos. Falta o ano da safra e do mar para quem não é dono da terra.
14. **Bancário e analista financeiro:** 2 casos. Falta a decisão com o dinheiro dos outros.
15. **Escritório (do aprendiz ao gerente):** 2 casos. É o emprego mais comum e um dos mais iguais; falta o projeto e a disputa interna.
16. **Auditor fiscal e analista judiciário:** só cenas. Falta a fiscalização de uma empresa do começo ao fim.
17. **Pesquisador de instituto:** só cenas. Falta a linha de pesquisa, que o professor universitário já tem.
18. **Marceneiro, pedreiro, eletricista, encanador:** 3 casos. Falta a obra própria, com cliente e prazo.
19. **Vigilante, porteiro, limpeza, doméstica, cuidador, babá:** 2 a 3 casos. Falta gente com nome: o morador, a família, o idoso.
20. **Loja, telemarketing, posto, logística, fábrica, ambulante, catador:** 2 a 3 casos. São empregos de passagem; bastam mais casos.

Com bastante para jogar: medicina, enfermagem, psicologia, direito, ensino, tecnologia, engenharia, Justiça, farda militar e PM, astronauta, inteligência, e-sports, árbitro, aviação, dublagem, música, dança, escrita, jornalismo.

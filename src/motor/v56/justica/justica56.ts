/**
 * VIDA 56 · a Justiça fora do Brasil (pendência da 54). As três carreiras passam a existir nos outros países do jogo,
 * pela família jurídica (`mundo/justicaPorPais`):
 *   direito continental   juiz e procurador entram jovens, por concurso, e fazem a escola da magistratura (dois anos);
 *   direito anglo-saxão   o juiz é nomeado depois de sete anos de prática jurídica; promotoria e defensoria contratam advogados;
 *   a defesa pública      só tem carreira nos países de direito anglo-saxão e na América Latina.
 * Os casos da 54 são presos à lei brasileira (as datas, o júri de sete, o CNJ) e ficam no Brasil. Aqui estão os casos de
 * fora: sem lei de um país só, e os que dependem da família jurídica (a fiança e o acordo de culpa, o dossiê e o
 * colegiado) marcados com ela. Modelo de caminho: MESA (casos do ano) + ESCADA (os degraus do cargo).
 */
import { AJUDA_JUS54, ANOS_PRONTO54, CASOS54, ESCADA_FORA54, PROX54, type Caso54 } from '../../v54/justica/justica54';
import { VERBOS_MESA42 } from '../../v42/mesa42';
import { abalar } from '../../sistemas/abalo';

const { pilha, rep, imp, cabeca, alma, seguir, feito, op } = AJUDA_JUS54;

/* ------------------------------------------------------------------ as escadas */

const escada = (nomes: string[], ids: (string | undefined)[]) => ids.forEach((id, k) => { if (id) ESCADA_FORA54[id] = { nomes, degrau: k }; });
escada(['Escola da magistratura', 'Primeira instância', 'Tribunal de apelação'], ['magistrado_escola', 'juiz_tribunal', 'juiz_apelacao']);
escada(['Escola do Ministério Público', 'Procurador', 'Procurador-geral adjunto'], ['procurador_escola', 'procurador_tribunal', 'procurador_adjunto']);
escada(['Anos de advocacia', 'Juiz nomeado', 'Tribunal de recursos'], [undefined, 'juiz_nomeado', 'juiz_recursos']);
escada(['Promotor assistente', 'Promotor sênior', 'Promotor-chefe'], ['promotor_assistente', 'promotor_senior', 'promotor_chefe']);
escada(['Defensor assistente', 'Defensor sênior', 'Defensor-chefe'], ['defensor_assistente', 'defensor_senior', 'defensor_chefe']);
Object.assign(PROX54, { juiz_tribunal: 'juiz_apelacao', procurador_tribunal: 'procurador_adjunto', juiz_nomeado: 'juiz_recursos', promotor_assistente: 'promotor_senior', promotor_senior: 'promotor_chefe', defensor_assistente: 'defensor_senior', defensor_senior: 'defensor_chefe' });
Object.assign(ANOS_PRONTO54, { juiz_tribunal: 8, procurador_tribunal: 8, juiz_nomeado: 6, promotor_assistente: 3, promotor_senior: 6, defensor_assistente: 3, defensor_senior: 6 });

/* ------------------------------------------------------------------ os casos */

const JUIZ: Caso54[] = [
  { id: 'f_j_fianca', quem: ['juiz'], fora: true, familia: 'common', titulo: 'A fiança',
    texto: c => `${c.nome}, 22 anos, preso por furtar uma bicicleta. A fiança de tabela é mais do que ele ganha em três meses. Sem pagar, espera o julgamento preso.`,
    opcoes: [
      op('condicoes', 'Soltar sem fiança, com condições', 'Apresentar-se toda semana. Se ele faltar, a culpa é sua.', c => { feito(c); if (c.r.chance(0.2)) { rep(c, -4); imp(c, 5); return 'Ele não apareceu na audiência. O jornal local publicou o seu nome ao lado do dele.'; } alma(c, 4); return 'Ele apareceu em todas as datas, e manteve o emprego enquanto esperava.'; }),
      op('baixa', 'Fixar uma fiança que ele consiga pagar', 'O meio do caminho.', c => { feito(c); return 'A mãe pagou com o dinheiro do aluguel. Ele respondeu solto.'; }),
      op('tabela', 'Manter a fiança da tabela', 'A tabela existe para todos.', c => { feito(c); alma(c, -5); return 'Ele ficou quatro meses preso esperando o julgamento de um furto de bicicleta. Perdeu o emprego.'; })
    ] },
  { id: 'f_j_dossie', quem: ['juiz'], fora: true, familia: 'civil', titulo: 'O dossiê e a testemunha',
    texto: c => `Você conduz a audiência a partir do dossiê da investigação. A testemunha ${c.nome}, que no dossiê reconhecia o acusado, agora diz que não tem certeza.`,
    opcoes: [
      op('ouvir', 'Interrogar de novo, com calma, e mandar refazer a diligência', 'O processo atrasa meses.', c => { pilha(c, 25); feito(c); alma(c, 4); rep(c, 1); return 'A nova diligência mostrou que o reconhecimento tinha sido feito com uma foto só. O acusado foi absolvido.'; }),
      op('dossie', 'Ficar com o que está escrito no dossiê', 'O depoimento antigo foi dado mais perto do fato.', c => { feito(c); if (c.r.chance(0.35)) { rep(c, -5); alma(c, -6); return 'O tribunal de apelação anulou a condenação: a dúvida da testemunha devia ter pesado.'; } return 'Condenado. A apelação manteve.'; })
    ] },
  { id: 'f_j_guarda', quem: ['juiz'], fora: true, titulo: 'A guarda',
    texto: c => `${c.nome} e ${c.nome2} disputam a guarda do filho de 8 anos. Cada um traz um laudo que diz o contrário do outro. Um deles vai se mudar de cidade.`,
    opcoes: [
      op('ouvir', 'Ouvir a criança, com uma psicóloga', 'Mais uma audiência. Uma voz a mais: a dele.', c => { pilha(c, 15); feito(c); alma(c, 5); return 'Ele disse, baixinho, com quem dormia melhor. Você decidiu com isso na cabeça, sem escrever a frase na sentença.'; }),
      op('cuida', 'Deixar com quem já cuida no dia a dia', 'Não muda a rotina dele.', c => { feito(c); return 'Ficou onde estava. O outro vê nos fins de semana, quando a estrada deixa.'; }),
      op('alternada', 'Guarda alternada, uma semana com cada um', 'Parece justo com os adultos.', c => { feito(c); if (c.r.chance(0.5)) { alma(c, -3); return 'Com duzentos quilômetros entre as casas, ele trocou de escola duas vezes em um ano. O pedido de revisão chegou logo.'; } return 'Funcionou enquanto os dois moraram perto.'; })
    ] },
  { id: 'f_j_despejo', quem: ['juiz'], fora: true, titulo: 'O despejo no inverno',
    texto: c => `${c.nome} deve oito meses de aluguel e tem três filhos. O proprietário é um aposentado que vive desse aluguel. O despejo está pronto para assinar, em pleno inverno.`,
    opcoes: [
      op('prazo', 'Dar três meses de prazo e chamar a assistência social', 'O aposentado espera mais três meses sem receber.', c => { feito(c); alma(c, 3); return 'A assistência social achou uma moradia. O proprietário recebeu só uma parte do que lhe deviam.'; }),
      op('acordo', 'Marcar uma audiência para tentar um acordo', 'Pode não dar em nada.', c => { pilha(c, 10); feito(c); if (c.r.chance(0.5)) { alma(c, 5); return 'Saíram com um parcelamento. Ele ainda paga em dia.'; } return 'Não houve acordo. Você assinou o despejo um mês depois.'; }),
      op('assinar', 'Assinar o despejo', 'A lei está do lado do proprietário.', c => { feito(c); alma(c, -6); imp(c, 4); return 'A foto da família na calçada, com os colchões, saiu no jornal.'; })
    ] },
  { id: 'f_j_imprensa', quem: ['juiz'], fora: true, titulo: 'O repórter na porta',
    texto: c => `O julgamento de ${c.nome} está em todos os jornais. Um repórter espera na porta do tribunal com o microfone aberto.`,
    opcoes: [
      op('silencio', 'Passar sem falar', 'Juiz fala na sentença.', c => { rep(c, 2); return 'Disseram que você era frio. A sentença, quando saiu, falou por você.'; }),
      op('geral', 'Explicar só como o processo funciona', 'Sem tocar no caso.', c => { imp(c, 8); if (c.r.chance(0.3)) { rep(c, -4); return 'Cortaram a fala, e pareceu que você comentava o caso. A defesa pediu o seu afastamento.'; } return 'Uma explicação clara, em dois minutos. Passou no jornal da noite.'; })
    ] },
  { id: 'f_j_conhecido', quem: ['juiz'], fora: true, titulo: 'O advogado conhecido',
    texto: c => `O advogado de uma das partes é ${c.nome}, com quem você dividiu apartamento na faculdade. Ninguém no tribunal sabe.`,
    opcoes: [
      op('afastar', 'Declarar o vínculo e se afastar do caso', 'O processo vai para outro juiz e atrasa.', c => { rep(c, 3); alma(c, 3); return 'Outro juiz assumiu. Ninguém pôde dizer nada.'; }),
      op('julgar', 'Julgar: você sabe ser imparcial', 'Se ninguém descobrir.', c => { feito(c); if (c.r.chance(0.3)) { rep(c, -8); imp(c, 6); return 'A outra parte achou uma foto antiga dos dois. A sentença foi anulada.'; } return 'Você julgou contra o seu amigo, e ele entendeu.'; })
    ] },
  { id: 'f_j_terceira', quem: ['juiz'], fora: true, titulo: 'A terceira vez',
    texto: c => `${c.nome}, 34 anos, terceira condenação por furto em loja. Todas as vezes para comprar droga. A acusação pede prisão.`,
    opcoes: [
      op('tratamento', 'Tratamento obrigatório, com acompanhamento', 'Se houver vaga, e se ele for.', c => { feito(c); if (c.r.chance(0.45)) { alma(c, 6); return 'Dois anos depois, ele te escreveu: está limpo e trabalha numa oficina.'; } return 'Ele largou o tratamento no segundo mês. Voltou à sua sala no ano seguinte.'; }),
      op('prisao', 'Prisão', 'Tira ele da rua por um tempo.', c => { feito(c); alma(c, -3); return 'Um ano e meio. Saiu igual, com mais contatos.'; }),
      op('comunitario', 'Trabalho comunitário e reparação à loja', 'Ele paga com as mãos.', c => { feito(c); return 'Cumpriu metade das horas. A loja recebeu de volta parte do prejuízo.'; })
    ] },
  { id: 'f_j_juri', quem: ['juiz'], fora: true, familia: 'common', titulo: 'O júri dividido',
    texto: c => `Julgamento de ${c.nome} por homicídio. Depois de dois dias de deliberação, os doze jurados mandam um bilhete: não chegam a um veredito.`,
    opcoes: [
      op('mais', 'Mandar deliberar mais um dia', 'Insistir pode destravar, ou pode forçar alguém a ceder.', c => { feito(c); if (c.r.chance(0.5)) { imp(c, 5); return 'No fim do terceiro dia, veio o veredito: culpado. A defesa vai recorrer dizendo que você pressionou o júri.'; } pilha(c, 20); return 'Mais um dia, e o mesmo bilhete. Você declarou o impasse; o julgamento recomeça com outro júri.'; }),
      op('impasse', 'Declarar o impasse e marcar novo julgamento', 'Meses de trabalho perdidos.', c => { pilha(c, 20); rep(c, 1); return 'Novo júri, daqui a oito meses. A família da vítima chorou no corredor.'; })
    ] },
  { id: 'f_j_colegiado', quem: ['juiz'], fora: true, familia: 'civil', titulo: 'O voto vencido',
    texto: () => 'No colegiado de três juízes, os dois colegas querem condenar. Você acha que a prova não basta. A deliberação é secreta, e a sentença sai em nome dos três.',
    opcoes: [
      op('insistir', 'Pedir mais uma sessão e tentar convencer', 'Os colegas têm pressa.', c => { pilha(c, 10); if (c.r.chance(0.4)) { alma(c, 6); rep(c, 2); return 'Um deles mudou de ideia depois de reler um depoimento. Absolvido, por dois a um.'; } alma(c, -3); return 'Não convenceu ninguém. A sentença saiu com a sua assinatura embaixo.'; }),
      op('assinar', 'Assinar com a maioria', 'É assim que um colegiado funciona.', c => { feito(c); alma(c, -5); return 'Você assinou. Ainda pensa naquele processo.'; })
    ] },
  { id: 'f_j_fabrica', quem: ['juiz'], fora: true, titulo: 'A fábrica da cidade',
    texto: () => 'A maior fábrica da região pediu proteção contra os credores: novecentos empregos. Os bancos dizem que ela não tem salvação.',
    opcoes: [
      op('plano', 'Dar o prazo para um plano de recuperação', 'Seis meses de fôlego.', c => { imp(c, 6); feito(c); if (c.r.chance(0.5)) { alma(c, 6); return 'Os credores aprovaram o plano. A fábrica encolheu, mas está aberta.'; } return 'O plano não se cumpriu. A liquidação veio um ano depois, com menos para dividir.'; }),
      op('liquidar', 'Decretar a liquidação', 'Os credores recebem o que sobrar.', c => { feito(c); alma(c, -4); imp(c, 8); return 'Novecentas demissões numa semana. Houve um ato na porta do tribunal.'; })
    ] },
  { id: 'f_j_telefonema', quem: ['juiz'], fora: true, titulo: 'O telefonema',
    texto: () => 'Alguém importante do governo local ligou para o seu gabinete "só para saber" de um processo que envolve um amigo dele.',
    opcoes: [
      op('registrar', 'Registrar a ligação nos autos e avisar a presidência do tribunal', 'Guerra aberta com quem manda na cidade.', c => { rep(c, 4); cabeca(c, 5); alma(c, 5); return 'A ligação ficou registrada. Ele nunca mais telefonou. O orçamento do seu tribunal demorou a sair naquele ano.'; }),
      op('ignorar', 'Desligar com educação e julgar como julgaria', 'Sem escândalo.', c => { feito(c); return 'Você julgou pelo que estava no processo. Ninguém soube da ligação.'; }),
      op('atender', 'Dar a "atenção" pedida', 'Um favor que alguém vai lembrar.', c => { rep(c, 5); alma(c, -12); return 'O processo andou do jeito que ele queria. Você passou a dever a quem te deve.'; })
    ] }
];

const PROMOTOR: Caso54[] = [
  { id: 'f_p_acordo', quem: ['promotor'], fora: true, familia: 'common', titulo: 'O acordo de culpa',
    texto: c => `Contra ${c.nome} a prova é razoável, não perfeita. Se ele se declarar culpado de um crime menor, pega dois anos. No julgamento, pode pegar dez, ou sair livre.`,
    opcoes: [
      op('acordo', 'Oferecer o acordo', 'Condenação certa, pena menor, um julgamento a menos.', c => { feito(c); pilha(c, -15); if (c.r.chance(0.2)) { alma(c, -6); return 'Ele aceitou. Meses depois, apareceu uma prova de que talvez não fosse ele. Já estava cumprindo a pena.'; } return 'Ele aceitou. Dois anos, sem julgamento.'; }),
      op('julgamento', 'Levar a julgamento', 'Tudo ou nada, na frente do júri.', c => { feito(c); pilha(c, 15); if (c.r.chance(0.5)) { rep(c, 4); return 'Culpado. Dez anos.'; } rep(c, -3); return 'Absolvido. A família da vítima não entendeu por que você não aceitou o acordo.'; })
    ] },
  { id: 'f_p_pequena', ela: true, quem: ['promotor'], fora: true, familia: 'civil', titulo: 'A queixa pequena',
    texto: c => `${c.nome}, 70 anos, levou do mercado duas latas de comida sem pagar. O mercado apresentou queixa. A regra manda acusar todo crime de que se tem notícia.`,
    opcoes: [
      op('arquivar', 'Arquivar por ser um dano mínimo', 'Você vai ter de justificar por escrito.', c => { feito(c); alma(c, 4); if (c.r.chance(0.25)) { rep(c, -3); return 'O mercado reclamou ao seu superior. Você respondeu com três páginas.'; } return 'Arquivado. Ninguém recorreu.'; }),
      op('acusar', 'Acusar', 'A regra é a regra.', c => { feito(c); alma(c, -4); return 'Uma multa que ela não tem como pagar. O juiz te olhou por cima dos óculos.'; }),
      op('mediacao', 'Mandar para a mediação, com reparação', 'Ela paga as latas e acabou.', c => { feito(c); alma(c, 3); return 'Ela pagou as duas latas com moedas. O gerente ficou sem graça.'; })
    ] },
  { id: 'f_p_foto', quem: ['promotor'], fora: true, titulo: 'O reconhecimento por foto',
    texto: c => `A investigação contra ${c.nome}, por um assalto a um posto, tem uma prova só: a vítima o apontou numa foto, de madrugada, dias depois.`,
    opcoes: [
      op('mais', 'Devolver à polícia e pedir mais prova', 'A polícia não gosta de investigação devolvida.', c => { pilha(c, 10); rep(c, 1); if (c.r.chance(0.5)) { alma(c, 5); return 'As câmeras de outro posto mostraram ele a quarenta quilômetros dali, na mesma hora.'; } return 'A polícia achou as roupas do assalto na casa dele. Agora a acusação fica de pé.'; }),
      op('acusar', 'Acusar com o que há', 'A vítima tem certeza.', c => { feito(c); if (c.r.chance(0.5)) { rep(c, -3); alma(c, -3); return 'Absolvido: o reconhecimento não se sustentou no tribunal.'; } return 'Condenado. Você nunca teve certeza.'; }),
      op('arquivar', 'Arquivar', 'Sem prova, sem acusação.', c => { feito(c); return 'Arquivado. A vítima te escreveu uma carta zangada.'; })
    ] },
  { id: 'f_p_relatorio', quem: ['promotor'], fora: true, titulo: 'O relatório que não fecha',
    texto: c => `O relatório policial diz que ${c.nome} resistiu à prisão e caiu. O vídeo de um vizinho mostra outra coisa.`,
    opcoes: [
      op('investigar', 'Abrir investigação contra os policiais', 'Você depende deles em todos os outros casos.', c => { feito(c); alma(c, 5); rep(c, 1); seguir(c, 'f_p_relatorio_volta', 1); return 'Dois policiais afastados. Os colegas deles passaram a te cumprimentar de longe.'; }),
      op('retirar', 'Retirar a acusação de resistência e seguir com o resto', 'Não mexe com a polícia.', c => { feito(c); alma(c, -3); return 'A resistência saiu do processo. O vídeo ficou numa pasta.'; })
    ] },
  { id: 'f_p_relatorio_volta', quem: ['promotor'], fora: true, peso: 0, titulo: 'As investigações que não chegam',
    texto: () => 'Desde que você investigou os policiais, as investigações chegam incompletas, atrasadas, com erros que ninguém cometia antes.',
    opcoes: [
      op('chefia', 'Levar à chefia da polícia, por escrito', 'Guerra aberta.', c => { cabeca(c, 5); rep(c, 1); return 'O chefe da delegacia foi trocado em seis meses. O seguinte trabalha direito.'; }),
      op('paciencia', 'Refazer você mesmo o que vier errado', 'O dobro de trabalho.', c => { pilha(c, 60); cabeca(c, 6); return 'Você virou investigador nas horas vagas. A pilha cresceu.'; })
    ] },
  { id: 'f_p_mae', quem: ['promotor'], fora: true, titulo: 'A mãe da vítima',
    texto: c => `A mãe de ${c.nome}, morto num assalto, quer falar com você antes do julgamento. Traz uma pasta de fotos.`,
    opcoes: [
      op('receber', 'Receber, com tempo', 'Uma tarde inteira.', c => { alma(c, 4); cabeca(c, 3); return 'Você viu todas as fotos. No julgamento, falou dele pelo nome.'; }),
      op('breve', 'Receber por dez minutos, entre duas audiências', 'É o tempo que há.', c => { alma(c, -2); return 'Ela agradeceu, e levou a pasta de volta quase sem abrir.'; })
    ] },
  { id: 'f_p_rio', quem: ['promotor'], fora: true, desde: 1975, titulo: 'O rio que mudou de cor',
    texto: () => 'Pescadores trouxeram fotos: o rio amanheceu cinza, abaixo de uma fábrica que emprega metade da cidade.',
    opcoes: [
      op('acao', 'Processar a fábrica', 'A cidade pode ficar contra você.', c => { feito(c); imp(c, 8); if (c.r.chance(0.5)) { alma(c, 6); return 'A fábrica instalou o tratamento para não fechar. O rio demorou três anos para voltar.'; } return 'O processo se arrasta. A fábrica ameaça demitir e põe a culpa em você.'; }),
      op('acordo', 'Negociar um prazo para a fábrica se adequar', 'Sem processo, sem manchete.', c => { feito(c); return 'Um ano de prazo. Cumpriram a metade.'; })
    ] },
  { id: 'f_p_contrato', quem: ['promotor'], fora: true, titulo: 'O contrato da prefeitura',
    texto: () => 'A merenda das escolas custa o triplo da cidade vizinha. A empresa é do cunhado de quem assinou o contrato.',
    opcoes: [
      op('investigar', 'Investigar a fundo', 'Meses de planilhas, e inimigos com poder.', c => { pilha(c, 30); feito(c); imp(c, 6); rep(c, 2); return 'O contrato foi anulado. Dois condenados; o terceiro tinha bons amigos.'; }),
      op('aviso', 'Mandar um aviso formal para corrigirem o preço', 'Rápido, e ninguém é punido.', c => { feito(c); return 'O preço caiu pela metade no contrato seguinte. O cunhado continua fornecendo.'; })
    ] },
  { id: 'f_p_medo', ela: true, quem: ['promotor'], fora: true, titulo: 'A testemunha com medo',
    texto: c => `${c.nome} viu tudo e é a sua única testemunha. Na véspera, liga: recebeu um recado, e não vai depor.`,
    opcoes: [
      op('protecao', 'Pedir proteção para ela e a família', 'Ela muda de vida para o seu processo andar.', c => { feito(c); cabeca(c, 4); if (c.r.chance(0.6)) { rep(c, 3); return 'Ela depôs atrás de um biombo. Condenado. A família dela mora hoje em outra cidade.'; } alma(c, -4); return 'A proteção demorou. Ela sumiu antes, por conta própria.'; }),
      op('liberar', 'Não insistir', 'O processo provavelmente cai.', c => { feito(c); alma(c, 2); rep(c, -2); return 'Sem ela, o caso foi arquivado. Ela continua viva, na mesma casa.'; })
    ] },
  { id: 'f_p_retira', ela: true, quem: ['promotor'], fora: true, titulo: 'Ela quer retirar a queixa',
    texto: c => `${c.nome} quer retirar a queixa contra o companheiro, que a agrediu. Diz que ele mudou. É a terceira ocorrência.`,
    opcoes: [
      op('seguir', 'Seguir com o processo com as outras provas', 'O laudo e os vizinhos falam por ela, contra a vontade dela.', c => { feito(c); alma(c, 2); if (c.r.chance(0.5)) return 'Condenado, com afastamento. Ela não fala com você. Está viva.'; return 'Sem o depoimento dela, o tribunal absolveu.'; }),
      op('apoio', 'Suspender e encaminhar os dois a um serviço de acompanhamento', 'Aposta em que ele mudou.', c => { feito(c); if (c.r.chance(0.4)) { alma(c, -8); return 'A quarta ocorrência veio em cinco meses, pior que as outras.'; } return 'Não houve nova ocorrência, que você saiba.'; })
    ] },
  { id: 'f_p_quinze', quem: ['promotor'], fora: true, titulo: 'O menino de quinze',
    texto: c => `${c.nome}, 15 anos, participou de um assalto em que um homem morreu. Não foi ele quem atirou. A cidade quer que seja tratado como adulto.`,
    opcoes: [
      op('menor', 'Mantê-lo na justiça de menores', 'A pena é curta. A cidade vai reclamar.', c => { feito(c); imp(c, 6); alma(c, 4); return 'Internação e escola. O jornal escreveu que a justiça é branda. Ele saiu aos dezenove, com um ofício.'; }),
      op('adulto', 'Pedir o máximo que a lei permitir', 'É o que pedem na rua.', c => { feito(c); imp(c, 4); alma(c, -6); rep(c, 2); return 'A pena mais dura possível. Ele vai sair com mais de trinta anos, sem ter conhecido outra coisa.'; })
    ] }
];

const DEFENSOR: Caso54[] = [
  { id: 'f_d_carga', quem: ['defensor'], fora: true, titulo: 'Cento e cinquenta casos',
    texto: () => 'Você tem cento e cinquenta casos abertos ao mesmo tempo. Hoje conheceu três clientes cinco minutos antes da audiência de cada um.',
    opcoes: [
      op('limite', 'Pedir formalmente um limite de casos', 'A chefia vai dizer que não há quem pegue o resto.', c => { rep(c, -2); alma(c, 4); if (c.r.chance(0.35)) { pilha(c, -150); return 'O pedido virou notícia e obrigou a contratar dois defensores. A sua pilha caiu.'; } return 'Negado, "por ora". Ficou registrado.'; }),
      op('triagem', 'Dar o seu tempo aos casos mais graves', 'Os pequenos andam sozinhos.', c => { feito(c, 30); alma(c, -3); return 'Os casos graves tiveram defesa de verdade. Nos pequenos, muita gente aceitou o que ofereceram.'; }),
      op('tudo', 'Tentar dar conta de tudo', 'Noites e fins de semana.', c => { feito(c, 60); cabeca(c, 10); pilha(c, -60); return 'Você deu conta, por uns meses.'; })
    ] },
  { id: 'f_d_corredor', quem: ['defensor'], fora: true, familia: 'common', titulo: 'Cinco minutos no corredor',
    texto: c => `A promotoria oferece a ${c.nome} um acordo: um ano, se ele se declarar culpado agora. No julgamento, arrisca seis. Ele diz que não fez, e pergunta o que você faria.`,
    opcoes: [
      op('tempo', 'Pedir uma semana para ver a prova', 'A oferta pode não estar de pé na semana que vem.', c => { pilha(c, 10); if (c.r.chance(0.5)) { alma(c, 6); rep(c, 2); return 'Na prova havia um buraco. Com ele na mão, a promotoria retirou a acusação.'; } return 'A prova era melhor do que ele dizia. A oferta seguinte foi de dois anos.'; }),
      op('aceitar', 'Aconselhar a aceitar', 'Um ano certo contra seis possíveis.', c => { feito(c); alma(c, -5); return 'Ele assinou olhando para o chão. Um ano, e uma condenação no nome para sempre.'; }),
      op('julgamento', 'Aconselhar a ir a julgamento', 'Se ele não fez, não deve assinar.', c => { feito(c); pilha(c, 15); if (c.r.chance(0.45)) { alma(c, 8); rep(c, 3); return 'Absolvido. Ele te abraçou na saída.'; } alma(c, -8); return 'Culpado. Seis anos. Ele não te culpou, e isso foi pior.'; })
    ] },
  { id: 'f_d_alibi', quem: ['defensor'], fora: true, titulo: 'O álibi',
    texto: c => `${c.nome} diz que na hora do crime estava num bar do outro lado da cidade. Confirmar isso pede um investigador que a sua repartição não tem.`,
    opcoes: [
      op('ir', 'Ir você, à noite, atrás do bar e das testemunhas', 'Fora do seu horário e da sua função.', c => { cabeca(c, 5); if (c.r.chance(0.55)) { alma(c, 8); rep(c, 2); feito(c); return 'O dono do bar lembrava dele, e tinha a conta assinada daquela noite. Ele foi solto.'; } return 'Ninguém no bar lembrava daquela noite. Você tentou.'; }),
      op('verba', 'Pedir verba para um investigador', 'A resposta demora mais que o processo.', c => { pilha(c, 5); if (c.r.chance(0.3)) { alma(c, 5); feito(c); return 'A verba saiu a tempo, por milagre. O álibi se confirmou.'; } alma(c, -4); return 'A verba foi aprovada depois do julgamento.'; }),
      op('sem', 'Defender com o que há', 'É a palavra dele contra o resto.', c => { feito(c); alma(c, -4); return 'O tribunal não acreditou no álibi sem prova.'; })
    ] },
  { id: 'f_d_confissao', quem: ['defensor'], fora: true, titulo: 'A confissão reservada',
    texto: c => `Na conversa reservada, ${c.nome} te diz que fez, sim. Na audiência, pretende negar.`,
    opcoes: [
      op('tecnica', 'Fazer a defesa técnica: cobrar a prova, sem afirmar nada falso', 'Todo mundo tem direito a defesa.', c => { feito(c); alma(c, 1); return 'Você não disse uma mentira: apontou o que a acusação não provou. O resto era com o tribunal.'; }),
      op('convencer', 'Tentar convencê-lo a admitir e negociar a pena', 'Ele pode trocar de defensor.', c => { if (c.r.chance(0.5)) { feito(c); alma(c, 3); return 'Ele admitiu. A pena saiu pela metade.'; } rep(c, -1); return 'Ele pediu outro defensor. Disse que você não acreditava nele.'; })
    ] },
  { id: 'f_d_odiado', quem: ['defensor'], fora: true, titulo: 'O réu que a cidade odeia',
    texto: c => `${c.nome} é acusado de um crime que revoltou a cidade. Ninguém quis defendê-lo; o processo caiu com você.`,
    opcoes: [
      op('inteira', 'Fazer a defesa inteira, como a de qualquer um', 'Vão te confundir com ele.', c => { feito(c); imp(c, 8); alma(c, 4); cabeca(c, 5); return 'Picharam o muro da repartição. A defesa foi feita, e o julgamento foi limpo.'; }),
      op('minimo', 'Fazer o mínimo que a função exige', 'Ninguém vai reclamar.', c => { feito(c); alma(c, -8); return 'Ninguém reclamou. Você sabe o que deixou de fazer.'; })
    ] },
  { id: 'f_d_esquecido', quem: ['defensor'], fora: true, titulo: 'O preso esquecido',
    texto: c => `Numa visita à prisão, ${c.nome} te mostra as contas num papel: espera julgamento há mais tempo do que a pena máxima do crime de que é acusado.`,
    opcoes: [
      op('urgente', 'Largar tudo e pedir a soltura hoje', 'As audiências do dia ficam para outro.', c => { pilha(c, 15); feito(c); alma(c, 8); return 'Solto em quarenta e oito horas. Ninguém soube explicar como ele foi esquecido.'; }),
      op('fila', 'Pôr o pedido na fila da semana', 'Mais alguns dias, depois de tanto tempo.', c => { feito(c); alma(c, -3); return 'Saiu em duas semanas. Ele contou os dias.'; })
    ] },
  { id: 'f_d_interprete', quem: ['defensor'], fora: true, titulo: 'Sem intérprete',
    texto: c => `${c.nome} não fala a língua do tribunal. O intérprete não veio. O juiz quer seguir "com o que der": um primo dele traduz.`,
    opcoes: [
      op('adiar', 'Exigir o adiamento', 'O juiz se irrita; o cliente fica preso mais um mês.', c => { rep(c, -1); alma(c, 3); feito(c); return 'Adiado. No mês seguinte, com intérprete, ficou claro que ele nem tinha entendido a acusação.'; }),
      op('seguir', 'Seguir com o primo traduzindo', 'Acaba hoje.', c => { feito(c); if (c.r.chance(0.4)) { alma(c, -6); return 'O primo traduziu errado uma resposta. Custou caro, e ninguém percebeu a tempo.'; } return 'Deu certo, por sorte.'; })
    ] },
  { id: 'f_d_entende', quem: ['defensor'], fora: true, titulo: 'O cliente que não entende',
    texto: c => `${c.nome} conversa com alguém que não está na sala. Uma avaliação psiquiátrica pode mudar tudo, e leva meses, que ele passa preso.`,
    opcoes: [
      op('avaliar', 'Pedir a avaliação', 'Meses de espera numa cela.', c => { pilha(c, 10); feito(c); alma(c, 4); return 'O laudo veio em cinco meses. Ele foi para um hospital, não para a prisão.'; }),
      op('rapido', 'Negociar uma saída rápida', 'Ele sai antes, com uma condenação.', c => { feito(c); alma(c, -5); return 'Saiu em três semanas, com uma condenação no nome e sem tratamento. Voltou no ano seguinte.'; })
    ] },
  { id: 'f_d_video', quem: ['defensor'], fora: true, desde: 2008, titulo: 'A abordagem filmada',
    texto: c => `${c.nome} apanhou numa abordagem policial. Há um vídeo de celular. Ele tem medo de denunciar.`,
    opcoes: [
      op('denunciar', 'Levar o vídeo à promotoria, com ele', 'Ele mora no mesmo bairro em que os policiais trabalham.', c => { feito(c); imp(c, 5); alma(c, 4); return 'Abriram investigação. Ele se mudou para a casa de uma tia.'; }),
      op('guardar', 'Guardar o vídeo e respeitar o medo dele', 'A decisão é dele.', c => { alma(c, -2); return 'O vídeo ficou numa pasta com o nome dele.'; })
    ] },
  { id: 'f_d_escritorio', quem: ['defensor'], fora: true, titulo: 'O escritório grande',
    texto: () => 'Um escritório de advocacia criminal ofereceu o triplo do seu salário. Os clientes de lá pagam; os seus, não.',
    opcoes: [
      op('ficar', 'Ficar', 'Você sabe por que escolheu isto.', c => { alma(c, 6); return 'Você recusou. Na segunda-feira, a sala de espera estava cheia como sempre.'; }),
      op('pensar', 'Pedir um mês para pensar', 'A dúvida fica com você.', c => { cabeca(c, 4); return 'Um mês pensando nisso em cada audiência. As vagas de advocacia continuam abertas, se você quiser sair.'; })
    ] }
];

const TODOS: Caso54[] = [
  { id: 'f_s_cansaco', quem: ['juiz', 'promotor', 'defensor'], fora: true, quando: c => c.x.pilha > 1500, titulo: 'O corpo cobra',
    texto: () => 'Faz meses que você leva processo para casa. A dor de cabeça virou rotina.',
    opcoes: [
      op('ferias', 'Tirar as férias atrasadas, inteiras', 'A pilha cresce; você volta.', c => { pilha(c, 120); abalar(c.v, 'as férias', 10, -15); return 'Trinta dias sem abrir um processo. Você voltou outra pessoa, para uma pilha maior.'; }),
      op('seguir', 'Seguir, só até baixar a pilha', 'Ela nunca baixa.', c => { pilha(c, -80); cabeca(c, 12); return 'A pilha baixou um pouco. Você, também.'; })
    ] },
  { id: 'f_s_corte', quem: ['juiz', 'promotor', 'defensor'], fora: true, titulo: 'O corte no orçamento',
    texto: () => 'O orçamento da Justiça foi cortado. O seu assistente, que conhecia cada processo, não teve o contrato renovado.',
    opcoes: [
      op('reclamar', 'Assinar a carta coletiva contra o corte', 'O seu nome fica na lista.', c => { rep(c, -2); imp(c, 4); if (c.r.chance(0.35)) { pilha(c, -60); return 'A carta saiu no jornal. Metade das vagas voltou.'; } pilha(c, 80); return 'A carta saiu no jornal e mais nada mudou.'; }),
      op('absorver', 'Absorver o trabalho dele', 'Em silêncio.', c => { pilha(c, 120); cabeca(c, 6); return 'Você aprendeu a fazer o que ele fazia, mais devagar.'; })
    ] },
  { id: 'f_s_bilhete', quem: ['juiz', 'promotor'], fora: true, titulo: 'O bilhete',
    texto: c => `Depois do caso de ${c.nome}, alguém deixou um bilhete embaixo da sua porta, com o seu endereço e o horário em que você sai de casa.`,
    opcoes: [
      op('protecao', 'Pedir proteção e seguir no caso', 'Um carro na porta, por meses.', c => { cabeca(c, 10); rep(c, 3); return 'Seis meses com escolta. Você reaprendeu a variar o caminho.'; }),
      op('sair', 'Pedir para sair do caso', 'Ninguém pode exigir mais de você.', c => { cabeca(c, 4); alma(c, -6); rep(c, -2); return 'Outro assumiu. O bilhete funcionou, e quem o escreveu sabe disso.'; })
    ] },
  { id: 'f_s_video', quem: ['juiz', 'promotor', 'defensor'], fora: true, desde: 2020, ate: 2022, titulo: 'A audiência na tela',
    texto: c => `Pandemia: a audiência é por vídeo. ${c.nome}, a testemunha principal, mora longe, e o sinal cai a cada dois minutos.`,
    opcoes: [
      op('adiar', 'Adiar até poder ser presencial', 'Meses de atraso.', c => { pilha(c, 40); return 'Adiado. Quando aconteceu, na sala, a testemunha falou por uma hora sem cair.'; }),
      op('seguir', 'Seguir do jeito que der', 'A pilha não espera.', c => { feito(c); if (c.r.chance(0.4)) { rep(c, -3); return 'Metade do depoimento ficou inaudível na gravação. Tiveram de repetir.'; } return 'Deu certo, entre uma queda e outra.'; })
    ] },
  { id: 'f_s_aula', quem: ['juiz', 'promotor', 'defensor'], fora: true, titulo: 'O convite da faculdade',
    texto: () => 'A faculdade de direito da cidade te convidou para dar uma disciplina, uma noite por semana.',
    opcoes: [
      op('aceitar', 'Aceitar', 'Um dinheiro a mais; uma noite a menos.', c => { cabeca(c, 4); imp(c, 4); VERBOS_MESA42.din(c.v, VERBOS_MESA42.escala(c.v, 1800 * 12)); return 'Sessenta alunos, às quintas. Alguns vieram te procurar anos depois, já formados.'; }),
      op('recusar', 'Recusar', 'A noite é sua.', c => { alma(c, 2); return 'Você recusou. As quintas continuaram sendo de casa.'; })
    ] },
  { id: 'f_s_assedio', quem: ['juiz', 'promotor', 'defensor'], fora: true, titulo: 'O funcionário antigo',
    texto: c => `Uma estagiária te contou, chorando, que ${c.nome}, funcionário antigo da casa, a assedia há meses.`,
    opcoes: [
      op('procedimento', 'Abrir o procedimento e afastá-lo já', 'O serviço vai parar uns dias.', c => { pilha(c, 30); alma(c, 6); rep(c, 2); return 'Afastado no mesmo dia. Mais três estagiárias apareceram para depor.'; }),
      op('conversar', 'Conversar com ele primeiro', 'Ouvir os dois lados.', c => { alma(c, -4); if (c.r.chance(0.5)) { rep(c, -4); return 'Ele negou e contou a todo mundo quem tinha falado. A estagiária pediu para sair.'; } return 'Ele negou. Você abriu o procedimento do mesmo jeito, uma semana depois.'; })
    ] }
];

const MAIS: Caso54[] = [
  { id: 'f_j_heranca', quem: ['juiz'], fora: true, titulo: 'A casa da mãe',
    texto: c => `Três irmãos disputam a casa da mãe. ${c.nome} cuidou dela nos últimos dez anos e mora lá; os outros dois querem vender e dividir em três.`,
    opcoes: [
      op('lei', 'Dividir em três, como manda a lei', 'Quem cuidou não recebe nada a mais.', c => { feito(c); alma(c, -3); return 'A casa foi vendida. Ele saiu com um terço e nenhum lugar para morar.'; }),
      op('acordo', 'Chamar os três para uma audiência de acordo', 'Irmãos numa sala, com dez anos de mágoa.', c => { pilha(c, 10); feito(c); if (c.r.chance(0.5)) { alma(c, 5); return 'Combinaram que ele fica na casa por cinco anos antes da venda. Saíram sem se falar, mas assinaram.'; } return 'Gritaram por duas horas. Você dividiu em três no mês seguinte.'; })
    ] },
  { id: 'f_j_acidente', quem: ['juiz'], fora: true, titulo: 'O acidente de trabalho',
    texto: c => `${c.nome} perdeu a mão numa prensa sem proteção. A empresa oferece um acordo baixo, e ele precisa do dinheiro agora. O processo inteiro leva três anos.`,
    opcoes: [
      op('homologar', 'Homologar o acordo', 'Ele quer; é adulto; precisa comer.', c => { feito(c); pilha(c, -5); alma(c, -3); return 'Ele recebeu em trinta dias. O dinheiro durou um ano.'; }),
      op('adiantar', 'Recusar o acordo e mandar a empresa adiantar uma parte já', 'Mais trabalho, e a empresa recorre.', c => { pilha(c, 15); feito(c); rep(c, 1); alma(c, 5); return 'Ele recebeu um adiantamento e, três anos depois, quatro vezes o que tinham oferecido.'; })
    ] },
  { id: 'f_p_idoso', quem: ['promotor'], fora: true, titulo: 'O lar de idosos',
    texto: () => 'Uma denúncia anônima: vinte e dois idosos num casarão sem licença, dormindo em colchões no chão. Se fechar, não há para onde levá-los esta semana.',
    opcoes: [
      op('fechar', 'Pedir o fechamento imediato', 'Vinte e duas pessoas para realocar em dias.', c => { feito(c); cabeca(c, 6); imp(c, 5); return 'Fechado. Você passou três dias ao telefone até achar lugar para todos. Dois foram para longe da família.'; }),
      op('prazo', 'Dar trinta dias para regularizar, com fiscalização semanal', 'Eles ficam mais um mês lá.', c => { feito(c); if (c.r.chance(0.35)) { alma(c, -8); imp(c, 6); return 'Na segunda semana, um deles morreu de uma queda. O seu prazo de trinta dias saiu no jornal.'; } return 'Camas, uma enfermeira, a licença. Não ficou bom; ficou aceitável.'; })
    ] },
  { id: 'f_p_superior', quem: ['promotor'], fora: true, titulo: 'A ordem de cima',
    texto: c => `O seu superior manda arquivar a investigação contra ${c.nome}, um empresário conhecido: "não há interesse público". Você acha que há prova.`,
    opcoes: [
      op('escrito', 'Pedir a ordem por escrito, com os motivos', 'Ele não vai gostar de assinar.', c => { rep(c, -3); alma(c, 5); if (c.r.chance(0.5)) return 'A ordem escrita nunca veio. A investigação continuou.'; return 'Ele assinou, e tirou o caso de você. Ficou no arquivo, com o nome dele embaixo.'; }),
      op('cumprir', 'Arquivar', 'A hierarquia existe.', c => { feito(c); alma(c, -6); rep(c, 2); return 'Arquivado. O seu superior te indicou para um curso no exterior.'; })
    ] },
  { id: 'f_d_familia', quem: ['defensor'], fora: true, titulo: 'A família na sala de espera',
    texto: c => `A mãe de ${c.nome} vem toda semana saber do processo. Você não tem novidade, e tem quarenta pessoas esperando.`,
    opcoes: [
      op('receber', 'Receber sempre, cinco minutos', 'Cinco minutos de quarenta pessoas.', c => { cabeca(c, 3); alma(c, 4); return 'Ela passou a trazer bolo. No dia da sentença, estava na primeira fila.'; }),
      op('carta', 'Combinar que você avisa por carta quando houver algo', 'Ela vai achar que você não liga.', c => { alma(c, -2); return 'Ela parou de vir. Você mandou a carta, no dia em que houve o que contar.'; })
    ] },
  { id: 'f_d_prisao', quem: ['defensor'], fora: true, titulo: 'A cela para seis',
    texto: () => 'Visita à prisão: catorze homens numa cela para seis, um com tuberculose. O diretor diz que não tem para onde mandar ninguém.',
    opcoes: [
      op('acao', 'Entrar com um pedido coletivo ao tribunal', 'Semanas de trabalho; o diretor fecha a porta para você.', c => { pilha(c, 25); feito(c); imp(c, 5); if (c.r.chance(0.5)) { alma(c, 6); return 'O tribunal mandou soltar os presos sem condenação por crimes leves. A cela ficou com oito.'; } return 'O tribunal pediu um relatório, e depois outro.'; }),
      op('doente', 'Tirar pelo menos o doente de lá, hoje', 'Um, e não catorze.', c => { feito(c); alma(c, 3); return 'Ele foi para a enfermaria. Os outros treze ficaram.'; })
    ] },
  { id: 'f_s_estatistica', quem: ['juiz', 'promotor', 'defensor'], fora: true, desde: 1995, titulo: 'A planilha do ministério',
    texto: () => 'O ministério passou a medir cada gabinete pelo número de processos encerrados por mês. O seu está abaixo da média, porque você ouve as pessoas.',
    opcoes: [
      op('numero', 'Encurtar as audiências', 'O número sobe.', c => { pilha(c, -100); feito(c, 100); alma(c, -5); rep(c, 3); return 'O número subiu. As pessoas passaram a sair da sala sem entender o que foi decidido.'; }),
      op('jeito', 'Continuar do seu jeito', 'O número fica.', c => { rep(c, -3); alma(c, 4); return 'Você ficou no fim da lista. Quase ninguém recorreu das suas decisões.'; })
    ] },
  { id: 'f_s_novato', quem: ['juiz', 'promotor', 'defensor'], fora: true, titulo: 'Quem acabou de chegar',
    texto: c => `${c.nome} acabou de entrar na carreira e pede para acompanhar o seu trabalho por um mês. É mais um mês explicando tudo o que você faz sem pensar.`,
    opcoes: [
      op('aceitar', 'Aceitar', 'Tudo fica mais lento.', c => { pilha(c, 30); alma(c, 4); rep(c, 2); return 'No fim do mês, ele fazia perguntas que você tinha parado de se fazer.'; }),
      op('recusar', 'Indicar um colega com menos processos', 'A pilha não permite.', () => 'Ele foi com outro. Vocês se cruzam no corredor.')
    ] },
  { id: 'f_s_mudanca', quem: ['juiz', 'promotor', 'defensor'], fora: true, titulo: 'A vaga na capital',
    texto: () => 'Abriu uma vaga na capital: mais visibilidade, casos maiores, e a família inteira mudando de cidade.',
    opcoes: [
      op('pedir', 'Pedir a transferência', 'A resposta depende do seu nome.', c => { if (c.x.rep >= 60) { rep(c, 4); cabeca(c, 5); return 'Aprovada. Seis meses de caixas e escola nova para as crianças.'; } rep(c, -1); return 'Negada: "há candidatos com melhores números".'; }),
      op('ficar', 'Ficar onde está', 'A sua vida é aqui.', c => { alma(c, 3); return 'Você ficou. A vaga foi para um colega mais novo.'; })
    ] },
  { id: 'f_s_erro', quem: ['juiz', 'promotor', 'defensor'], fora: true, titulo: 'O seu erro',
    texto: c => `Relendo um processo encerrado, você acha um erro seu: um prazo contado errado, que prejudicou ${c.nome}. Ninguém percebeu.`,
    opcoes: [
      op('corrigir', 'Comunicar o erro e pedir a correção', 'Fica no seu registro.', c => { rep(c, -4); alma(c, 8); return 'Corrigido. O registro tem uma anotação com o seu nome. Você dorme.'; }),
      op('calar', 'Deixar como está', 'Ninguém percebeu.', c => { alma(c, -10); return 'Ninguém percebeu. Você sabe.'; })
    ] }
];

export const CASOS_FORA56: Caso54[] = [...JUIZ, ...PROMOTOR, ...DEFENSOR, ...TODOS, ...MAIS];
CASOS54.push(...CASOS_FORA56);

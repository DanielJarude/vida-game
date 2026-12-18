/**
 * VIDA 57 · fase 5: a mesa da empresa grande (S.A.). O dono responde a um conselho, a acionistas, a sindicato e à
 * imprensa; o dinheiro vem do mercado, e o erro aparece no jornal. Nenhum destes assuntos chega à empresa pequena.
 * Dinheiro em % do faturamento do ano; o efeito de cada resposta está escrito nela.
 */
import { O, type Caso57 } from './caso57';

export const CASOS_GRANDE57: Caso57[] = [
  { id: 'g57_divida', faixa: ['g'], t: 'A emissão de dívida',
    x: k => `O diretor financeiro de ${k.nome} levou ao conselho a proposta: captar no mercado, com ${k.br ? 'debêntures' : 'títulos de dívida'}, para pagar os empréstimos caros e financiar a expansão. As agências de risco vão olhar tudo.`,
    o: [
      O('emitir', 'Aprovar a emissão', 'Entra 7% do faturamento, já descontado o primeiro ano de juros. Os credores passam a ter voz.', 'A emissão saiu com procura maior que a oferta. O caixa encheu, com as cláusulas que os credores quiseram.', { caixa: 7, rep: 2 }),
      O('acoes', 'Emitir ações em vez de dívida', 'Entra 8% sem juros. A sua fatia diminui, e o conselho ganha um nome novo.', 'A oferta de ações saiu. Não há juros a pagar, e você tem um acionista a mais para convencer.', { caixa: 8 }),
      O('nada', 'Crescer só com o próprio caixa', 'Sem custo. A expansão anda mais devagar que a do concorrente.', 'O conselho votou por não captar. O concorrente captou.', { mov: -2 })
    ] },
  { id: 'g57_conselho', faixa: ['g'], t: 'O conselho quer outro presidente',
    x: k => `Dois conselheiros de ${k.nome} procuraram os outros, um a um: acham que a empresa precisa de um executivo de mercado no comando, e de você apenas na presidência do conselho.`,
    o: [
      O('ceder', 'Aceitar e ficar só no conselho', 'A gestão passa a um executivo. O mercado gosta (o nome sobe).', 'Você passou a cadeira. A ação subiu no dia do anúncio.', { rep: 5, mov: 2 }),
      O('votar', 'Levar a voto e defender o cargo', 'Metade de chance: vence e sai fortalecido, ou perde e sai enfraquecido.', 'Você venceu a votação por um voto. Os dois conselheiros renunciaram.', { rep: 2 }, [0.5, 'Você perdeu a votação e foi afastado da gestão. A imprensa contou cada detalhe.', { rep: -6 }]),
      O('trocar', 'Trocar os conselheiros na assembleia', 'Funciona, porque os votos são seus. O mercado lê como dono que não aceita controle (o nome cai).', 'A assembleia trocou os dois nomes. Os analistas rebaixaram a nota de governança.', { rep: -4 })
    ] },
  { id: 'g57_greve', faixa: ['g'], t: 'A greve',
    x: k => `O sindicato parou ${k.nome}: assembleia na porta, carro de som, piquete. Pedem reajuste, participação nos lucros e a volta dos demitidos do ano passado.`,
    o: [
      O('negociar', 'Sentar e negociar de verdade', 'Custa 2% do faturamento por ano. A greve acaba em dias.', 'Três noites de negociação. A greve acabou com reajuste parcelado e participação nos lucros.', { caixa: -2, rep: 2 }),
      O('esperar', 'Esperar a greve cansar', 'Perde produção (3%). Metade de chance de o movimento rachar; metade de endurecer (6% e o nome).', 'Na terceira semana, metade voltou ao trabalho. O sindicato aceitou a proposta antiga.', { caixa: -3 }, [0.5, 'A greve durou quarenta dias e virou notícia nacional. Você pagou o reajuste e mais os quarenta dias.', { caixa: -6, rep: -5 }]),
      O('justica', 'Pedir à Justiça que declare a greve abusiva', 'Custa 1%. Dois terços de chance de liminar; nos dois casos, a relação com a fábrica azeda.', 'A liminar mandou voltar. Voltaram, e passaram a cumprir só o que está escrito.', { caixa: -1, rep: -3, mov: -2 }, [0.33, 'O tribunal julgou a greve legal e mandou pagar os dias parados.', { caixa: -4, rep: -3 }])
    ] },
  { id: 'g57_oferta', faixa: ['g'], t: 'A oferta de compra',
    x: k => `Um concorrente maior fez uma oferta pública por ${k.nome}, com prêmio sobre o preço de mercado. Parte dos acionistas quer vender. A decisão passa por você.`,
    o: [
      O('resistir', 'Recusar e convencer os acionistas', 'Custa 1% em assessores. Metade de chance de segurar; senão, a oferta sobe e passa (você recebe pela sua parte e ganha um chefe).', 'Os acionistas ficaram com você. O concorrente retirou a oferta.', { caixa: -1, rep: 3 }, [0.5, 'O concorrente aumentou a oferta e levou a maioria. Você ficou com a sua parte e um chefe.', { caixa: -1, bolso: 6, rep: -3 }]),
      O('negociar', 'Negociar um preço maior e vender uma parte', 'Entra 8% do faturamento no seu bolso. Você deixa de mandar sozinho.', 'O preço subiu na negociação. Você vendeu uma parte e ficou no conselho.', { bolso: 8 }),
      O('fundir', 'Propor fusão em vez de venda', 'Metade de chance de aceitarem: a empresa cresce, com comando dividido.', 'A fusão saiu, com duas marcas e uma diretoria em que você tem metade dos votos.', { mov: 6, rep: 3 }, [0.5, 'Queriam comprar a empresa, e fusão não interessava. A oferta ficou de pé, mais hostil.', { rep: -2 }])
    ] },
  { id: 'g57_comissao', faixa: ['g'], t: 'A convocação para depor',
    x: k => `${k.br && k.ano >= 1946 ? 'Uma CPI' : 'Uma comissão do parlamento'} investiga o setor de ${k.nome} e convocou você a depor. ${k.ano >= 1990 ? 'O depoimento é transmitido ao vivo.' : 'Os jornais mandaram repórteres.'} Os advogados divergem sobre o que fazer.`,
    o: [
      O('depor', 'Ir e responder tudo', 'Dois terços de chance de sair bem; um terço de uma resposta virar manchete.', 'Cinco horas de perguntas, respostas diretas. No dia seguinte, o assunto era outro depoente.', { rep: 3 }, [0.33, 'Uma resposta sua, cortada, abriu todos os jornais. As explicações vieram depois, e pouca gente leu.', { rep: -7, mov: -3 }]),
      O('silencio', 'Ir e usar o direito de ficar calado', 'Sem risco jurídico. A imagem sofre.', 'Você repetiu a mesma frase quarenta vezes. Juridicamente, deu certo. Para quem assistiu, pareceu culpa.', { rep: -4 }),
      O('colaborar', 'Entregar documentos antes de ser chamado', 'Custa 1% em auditoria. A comissão passa a tratar a empresa como fonte.', 'A empresa abriu os arquivos antes da convocação. O depoimento durou quarenta minutos.', { caixa: -1, rep: 4 })
    ] },
  { id: 'g57_balanco', faixa: ['g'], t: 'O resultado veio abaixo',
    x: k => `O resultado de ${k.nome} ficou abaixo do que os analistas esperavam. A ação abriu em queda, e o telefone do diretor que fala com os investidores não parou.`,
    o: [
      O('explicar', 'Reunir os analistas e explicar número por número', 'Sem custo. Metade de chance de o mercado aceitar.', 'Você mesmo respondeu às perguntas. A ação recuperou metade da queda na semana.', { rep: 2 }, [0.5, 'A explicação não convenceu. Dois bancos cortaram a recomendação.', { rep: -4 }]),
      O('recomprar', 'Anunciar recompra de ações', 'Custa 3% do faturamento. A ação reage na hora.', 'A recompra segurou o preço. Esse dinheiro deixou de ir para a fábrica nova.', { caixa: -3, rep: 2 }),
      O('cortar', 'Anunciar corte de custos', 'O mercado gosta (o caixa melhora 2%). A empresa perde gente boa.', 'O plano de corte agradou a quem investe. Dentro da empresa, os melhores começaram a procurar outro emprego.', { caixa: 2, rep: -2, mov: -2 })
    ] },
  { id: 'g57_corte', faixa: ['g'], peso: 3, t: 'Cortar um décimo do quadro',
    x: k => `As encomendas de ${k.nome} despencaram. A diretoria trouxe o plano: desligar um em cada dez funcionários. São milhares de famílias, e o anúncio vai ser a notícia do dia.`,
    o: [
      O('cortar', 'Aprovar o corte', 'O caixa respira (3%). O nome da empresa na cidade cai.', 'As cartas saíram numa sexta-feira. A empresa sobreviveu ao ano. A cidade guardou a data.', { caixa: 3, rep: -6 }),
      O('jornada', 'Reduzir jornada e salário de todos', 'Economiza menos (1%). Ninguém sai.', 'O sindicato aceitou: quatro dias por semana, todo mundo empregado. Na retomada, a equipe estava inteira.', { caixa: 1, rep: 4 }),
      O('segurar', 'Segurar todo mundo e queimar caixa', 'Custa 4% do faturamento.', 'Você bancou a folha inteira. O caixa sentiu.', { caixa: -4, rep: 3 })
    ] },
  { id: 'g57_fornecedor', faixa: ['g'], t: 'O fornecedor único',
    x: k => `Um insumo de que ${k.nome} depende vem de um fornecedor só. Ele sabe disso e pediu reajuste de um quinto, com contrato de exclusividade por dez anos.`,
    o: [
      O('aceitar', 'Aceitar', 'Custa 2% do faturamento por ano. A operação não para.', 'Contrato assinado. A operação não parou, e a margem ficou menor.', { caixa: -2 }),
      O('segundo', 'Desenvolver um segundo fornecedor', 'Custa 3% agora. Em dois terços das vezes funciona; senão, você paga isso e mais o reajuste (5%).', 'O segundo fornecedor foi aprovado em um ano. O primeiro retirou o reajuste.', { caixa: -3, rep: 2 }, [0.33, 'O segundo fornecedor não passou na qualidade. Você pagou o desenvolvimento e o reajuste.', { caixa: -5 }]),
      O('comprar', 'Comprar o fornecedor', 'Custa 6% do faturamento. O insumo passa a ser seu.', 'A empresa comprou o fornecedor. O problema do insumo virou o de administrar mais uma fábrica.', { caixa: -6, rep: 3, mov: 2 })
    ] },
  { id: 'g57_cartel', faixa: ['g'], t: 'O convite para combinar preço',
    x: k => `Num jantar do setor, o presidente de um concorrente de ${k.nome} sugeriu, sem dizer com todas as letras, que a guerra de preços não interessa a ninguém e que os três maiores podiam se entender.`,
    o: [
      O('recusar', 'Recusar e seguir na briga', 'A guerra de preços custa 2% do faturamento. Nenhum risco.', 'Você mudou de assunto. A guerra de preços continuou.', { caixa: -2, mov: 2 }),
      O('aceitar', 'Entender-se', 'A margem sobe 4%. Uma chance em três de alguém delatar: multa de 10% e o seu nome no processo.', 'Os preços subiram juntos, sem nada escrito.', { caixa: 4 }, [0.33, 'Um diretor do concorrente fez acordo com as autoridades e entregou a correspondência. Multa recorde, e você virou réu.', { caixa: -10, rep: -10 }]),
      O('denunciar', 'Denunciar às autoridades de concorrência', 'Você fica protegido. O setor inteiro passa a tratar a empresa como inimiga.', 'A denúncia abriu uma investigação. Nos jantares do setor, o seu lugar ficou vazio.', { rep: 2, mov: -2 })
    ] },
  { id: 'g57_autuacao', faixa: ['g'], t: 'A autuação',
    x: k => `O fisco autuou ${k.nome}: discorda da forma como a empresa lançou a compra de uma concorrente. O valor, com multa e juros, é do tamanho do lucro de um ano.`,
    o: [
      O('discutir', 'Discutir até a última instância', 'Custa 1% por ano em advogados e garantia. Metade de chance de derrubar a cobrança; senão, paga tudo corrigido (9%).', 'Depois de anos, o tribunal cancelou a autuação.', { caixa: -1, rep: 1 }, [0.5, 'A empresa perdeu em todas as instâncias. Pagou tudo, corrigido.', { caixa: -9 }]),
      O('parcelar', 'Aceitar o parcelamento com desconto', 'Custa 4% do faturamento, parcelado. O assunto acaba.', 'A empresa aderiu ao parcelamento. Sai caro, tem data certa e some do balanço.', { caixa: -4 }),
      O('provisionar', 'Reservar o valor no balanço e esperar', 'O lucro do ano some no papel (o mercado reage). O caixa não sai agora.', 'A reserva engoliu o lucro do ano. A ação caiu, e o dinheiro continuou na conta.', { rep: -3 })
    ] },
  { id: 'g57_ataque', faixa: ['g'], t: 'O golpe por dentro',
    x: k => k.ano >= 2013 ? `Numa madrugada, todos os sistemas de ${k.nome} foram bloqueados por invasores. Na tela, um pedido de resgate e um prazo. As fábricas e o faturamento estão parados.` : `A auditoria de ${k.nome} descobriu que um diretor desviava dinheiro havia anos, por meio de fornecedores de fachada. O valor é alto, e ainda ninguém de fora sabe.`,
    o: [
      O('firme', 'Chamar a polícia e informar o mercado', 'Custa 3% do faturamento. O caso vem a público, e a empresa sai dele limpa.', 'A empresa chamou a polícia e contou ao mercado. Foram semanas ruins. Depois, o caso virou exemplo de como agir.', { caixa: -3, rep: 3 }),
      O('quieto', 'Resolver em silêncio', 'Custa 2%. Uma chance em três de vazar: aí custa 5% e a confiança.', 'Resolvido sem comunicado. Ninguém soube.', { caixa: -2 }, [0.33, 'A história vazou por um ex-funcionário. Além do prejuízo, a empresa passou a responder por ter escondido.', { caixa: -5, rep: -8 }]),
      O('seguro', 'Acionar o seguro e os auditores', 'Recupera parte (custa 1,5%). Demora, e a operação sofre enquanto isso.', 'O seguro cobriu uma parte, depois de meses de perícia.', { caixa: -1.5, mov: -2 })
    ] },
  { id: 'g57_diretor', faixa: ['g'], t: 'O diretor foi para o concorrente',
    x: k => `O diretor mais importante de ${k.nome} aceitou convite do maior concorrente. Leva o que sabe e, pelo que se comenta, metade da equipe.`,
    o: [
      O('reter', 'Pagar para a equipe ficar', 'Custa 2% do faturamento em bônus de permanência. A equipe fica.', 'Os bônus seguraram quem importava. O diretor foi sozinho.', { caixa: -2, rep: 1 }),
      O('quarentena', 'Fazer valer a cláusula de não concorrência', 'Custa 1%. Dois terços de chance de ele ficar um ano parado.', 'O juiz aplicou a cláusula: um ano sem trabalhar no setor.', { caixa: -1, rep: 1 }, [0.33, 'O juiz considerou a cláusula abusiva. Ele começou na segunda-feira.', { caixa: -1, mov: -4 }]),
      O('promover', 'Promover alguém de dentro e seguir', 'Sem custo. Metade de chance de o substituto estar à altura.', 'A substituta conhecia a casa melhor que ele. Em um ano, ninguém falava do antigo.', { rep: 2, mov: 2 }, [0.5, 'O substituto não segurou a área. Foram dois anos para recompor.', { mov: -5 }])
    ] },
  { id: 'g57_sucessao', faixa: ['g'], t: 'Quem vem depois de você',
    x: k => `Os investidores de ${k.nome} querem saber o que nenhum fundador gosta de responder: se você faltar amanhã, quem assume? O conselho pede um plano de sucessão por escrito.`,
    o: [
      O('plano', 'Escolher e preparar um sucessor', 'Sem custo. O mercado se acalma (o nome sobe). Quem não foi escolhido pode sair.', 'O nome foi anunciado com dois anos de transição. Um dos preteridos pediu demissão.', { rep: 5, mov: -1 }),
      O('familia', 'Indicar alguém da família', 'Fica em casa. O mercado desconfia até ver resultado (o nome cai).', 'O sobrenome continua na porta. Os analistas escreveram que esperam para ver.', { rep: -3 }),
      O('adiar', 'Dizer que ainda é cedo', 'O nome cai um pouco. A pergunta volta, mais dura.', 'Você disse que tem saúde para vinte anos. A pergunta ficou no ar.', { rep: -1 })
    ] },
  { id: 'g57_ambiental', faixa: ['g'], fam: ['industria', 'combustivel', 'obra', 'veiculos', 'campo', 'transporte', 'comida'], t: 'O acidente',
    x: k => `Um acidente numa unidade de ${k.nome} atingiu o entorno. Há gente desalojada, o caso está em todos os noticiários, e a pergunta vai ser feita a você, pelo nome.`,
    o: [
      O('assumir', 'Ir ao local, assumir e pagar antes de ser cobrado', 'Custa 6% do faturamento. A empresa sai menor e de pé.', 'Você foi no primeiro dia, pediu desculpas e abriu o caixa. Os processos vieram mesmo assim, e menores.', { caixa: -6, rep: -2 }),
      O('tecnico', 'Soltar nota e esperar o laudo', 'Custa 2% agora. Duas chances em três de o laudo apontar a empresa: aí custa 9% e o nome.', 'O laudo apontou causa externa. A empresa ajudou por vontade própria.', { caixa: -2 }, [0.67, 'O laudo apontou falha de manutenção. A nota fria dos primeiros dias virou prova de descaso.', { caixa: -9, rep: -10 }]),
      O('terceira', 'Apontar a empresa contratada', 'Custa 5% e o nome: a Justiça cobra das duas, e fica a marca de quem tentou fugir.', 'A contratada não tinha patrimônio. A conta voltou para a empresa, com a manchete de quem tentou fugir.', { caixa: -5, rep: -6 })
    ] },
  { id: 'g57_minoritarios', faixa: ['g'], t: 'Os minoritários',
    x: k => `Um grupo de acionistas minoritários de ${k.nome} contesta um contrato da empresa com outra firma sua. Dizem que o preço favorece você. Pediram assembleia.`,
    o: [
      O('desfazer', 'Desfazer o contrato', 'A outra firma perde o cliente (sai 2% do faturamento do seu bolso). O assunto acaba.', 'O contrato foi desfeito antes da assembleia.', { bolso: -2, rep: 3 }),
      O('laudo', 'Contratar avaliação independente', 'Custa 0,5%. Metade de chance de o laudo confirmar o preço; senão, você devolve a diferença (3% do seu bolso).', 'O laudo confirmou: preço de mercado. Os minoritários retiraram o pedido.', { caixa: -0.5, rep: 2 }, [0.5, 'O laudo deu razão aos minoritários. A empresa cobrou a diferença de você.', { bolso: -3, rep: -3 }]),
      O('maioria', 'Vencer na assembleia com os seus votos', 'Sem custo em dinheiro. O nome cai: quem fiscaliza o mercado costuma olhar esses casos.', 'A assembleia aprovou. O grupo levou a reclamação a quem fiscaliza o mercado.', { rep: -5 })
    ] },
  { id: 'g57_ranking', faixa: ['g'], t: 'A lista das melhores',
    x: k => `${k.nome} entrou na lista das empresas mais admiradas do país. A revista quer você na capa, e o departamento de propaganda quer fazer disso uma campanha.`,
    o: [
      O('campanha', 'Fazer a campanha', 'Custa 1,5% do faturamento. O nome e as vendas sobem.', 'A capa virou cartaz. As vendas subiram, e qualquer deslize passou a render mais notícia.', { caixa: -1.5, rep: 5, mov: 3 }),
      O('capa', 'Dar a entrevista, sem campanha', 'Sem custo. Ganho menor.', 'A entrevista saiu. Quem é do setor leu.', { rep: 2 }),
      O('recusar', 'Agradecer e não aparecer', 'Nada muda.', 'A revista pôs o segundo colocado na capa.', {})
    ] },
  { id: 'g57_rosto', faixa: ['g'], desde: 1960, t: 'O rosto da marca se meteu em escândalo',
    x: k => `A pessoa famosa que faz a propaganda de ${k.nome} está no centro de um escândalo. O contrato tem cláusula de imagem. A campanha nova estreia em dez dias.`,
    o: [
      O('romper', 'Romper o contrato hoje', 'Perde a campanha pronta (2% do faturamento). A marca se afasta do caso.', 'A empresa rompeu em nota de três linhas. A campanha foi para o arquivo.', { caixa: -2, rep: 1 }),
      O('esperar', 'Suspender e esperar os fatos', 'Custa 1%. Metade de chance de o caso murchar e a campanha voltar; metade de romper tarde (3% e o nome).', 'Em um mês ficou claro que a acusação era falsa. A campanha estreou, e a marca ganhou fama de leal.', { caixa: -1, rep: 4 }, [0.5, 'O caso piorou. A empresa rompeu tarde e apanhou junto.', { caixa: -3, rep: -5 }]),
      O('manter', 'Manter a campanha', 'Sem custo. Uma chance em três de dar certo; senão, boicote.', 'Parte do público admirou a coragem.', { rep: 2 }, [0.67, 'Veio o boicote: gente jogando o produto fora diante das câmeras.', { rep: -7, mov: -5 }])
    ] }
];

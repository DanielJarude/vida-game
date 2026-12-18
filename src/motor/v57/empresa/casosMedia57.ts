/**
 * VIDA 57 · fase 5: a mesa da empresa média (pequeno porte e média). Já há gerentes, contador de verdade, banco que
 * atende pelo nome da firma; o dono não vê mais tudo, e os problemas são de quem delegou.
 * Dinheiro em % do faturamento do ano; o efeito de cada resposta está escrito nela.
 */
import { O, type Caso57 } from './caso57';

export const CASOS_MEDIA57: Caso57[] = [
  { id: 'm57_auditoria', faixa: ['m'], t: 'O banco pediu balanço auditado',
    x: k => `Para renovar o limite de ${k.nome}, o banco agora quer balanço assinado por auditor de fora. O contador da casa avisa que há lançamentos que não vão passar.`,
    o: [
      O('auditar', 'Contratar a auditoria e arrumar a casa', 'Custa 1,5% do faturamento. O nome da firma sobe.', 'A auditoria achou erros de anos. Corrigidos, o banco baixou a taxa.', { caixa: -1.5, rep: 4 }),
      O('minimo', 'Entregar só o que a lei obriga', 'Sem custo. O limite encolhe (o caixa perde 2% de folga).', 'O banco recebeu o mínimo e respondeu com um limite menor.', { caixa: -2 }),
      O('maquiar', 'Ajeitar os números antes de mostrar', 'Uma chance em três de o analista do banco perceber: crédito cortado (5%) e nome queimado.', 'Os números ajeitados passaram.', { caixa: 1 }, [0.33, 'O analista do banco cruzou as notas com o balanço. O limite foi cortado e a história correu entre os bancos.', { caixa: -5, rep: -8 }])
    ] },
  { id: 'm57_carteira', faixa: ['m'], equipe: 3, t: 'O gerente saiu e levou os clientes',
    x: k => `O gerente comercial de ${k.nome} pediu demissão na segunda-feira. Na sexta, três dos maiores clientes avisaram que vão com ele para a firma que ele abriu.`,
    o: [
      O('visitar', 'Visitar cada cliente pessoalmente', 'Metade de chance de segurar dois dos três; senão, perde os três.', 'Você foi a cada um. Dois ficaram: compravam da firma, e não do gerente.', { mov: -2, rep: 2 }, [0.5, 'Você foi a cada um. Ouviu elogios e perdeu os três.', { mov: -8 }]),
      O('preco', 'Cobrir a oferta com desconto', 'Segura os clientes; a margem cai (3% do faturamento).', 'Com desconto, ficaram. Os outros clientes souberam e pediram o mesmo.', { caixa: -3 }),
      O('justica', 'Processar por concorrência desleal', 'Custa 1% em advogado. Uma chance em três de ganhar indenização; os clientes vão de qualquer jeito.', 'O processo corre. Os clientes foram.', { caixa: -1, mov: -8 }, [0.33, 'O contrato dele tinha cláusula de não concorrência, e o juiz a aplicou. Veio indenização. Os clientes não voltaram.', { caixa: 3, mov: -8 }])
    ] },
  { id: 'm57_filial', faixa: ['m'], t: 'A segunda unidade',
    x: k => `${k.nome} não cabe mais onde está. Há um imóvel bom em outro bairro, e uma dúvida: a firma funciona sem você olhando?`,
    o: [
      O('abrir', 'Abrir a segunda unidade', 'Custa 8% do faturamento. Dois terços de chance de dar certo (o movimento cresce); um terço de a segunda puxar a primeira para baixo.', 'A segunda unidade encheu em seis meses, com gente que nunca tinha vindo à primeira.', { caixa: -8, mov: 8, rep: 3 }, [0.33, 'A segunda unidade abriu e você se dividiu. A primeira piorou sem você, e a segunda ainda não se paga.', { caixa: -10, mov: -3, rep: -3 }]),
      O('ampliar', 'Ampliar a que existe', 'Custa 4% do faturamento. Cresce menos, sem dividir a atenção.', 'A obra dobrou o espaço. O movimento cresceu no que a obra permitiu.', { caixa: -4, mov: 4 }),
      O('esperar', 'Ficar do tamanho que está', 'Sem custo. Parte de quem espera desiste.', 'Você deixou como está. Quem não quis esperar foi para o concorrente.', { mov: -1 })
    ] },
  { id: 'm57_sistema', faixa: ['m'], desde: 1988, t: 'O sistema novo',
    x: k => k.ano >= 2005 ? `O sistema de gestão de ${k.nome} é do tempo em que a firma tinha um terço do tamanho. O estoque não conversa com o financeiro, e o fechamento do mês leva quinze dias.` : `${k.nome} ainda controla estoque e contas em fichas e cadernos. Um vendedor de computadores garante que a firma se paga em um ano se informatizar.`,
    o: [
      O('trocar', 'Trocar tudo de uma vez', 'Custa 3% do faturamento. Uma chance em três de a virada travar a operação por semanas (6% e o nome).', 'A virada foi num fim de semana. Na segunda, o estoque batia com o financeiro.', { caixa: -3, rep: 2, mov: 2 }, [0.33, 'A virada travou o faturamento por três semanas. Cliente ficou sem nota, e entrega ficou parada.', { caixa: -6, rep: -4 }]),
      O('aos_poucos', 'Trocar por partes, em dois anos', 'Custa 2% do faturamento. Sem risco de parar.', 'Uma parte por vez. Demora, e a firma não parou.', { caixa: -2, rep: 1 }),
      O('ficar', 'Ficar com o que funciona', 'Sem custo. Os erros de estoque continuam (1% por ano).', 'Ficou como está. O inventário do fim do ano mostrou o preço disso.', { caixa: -1 })
    ] },
  { id: 'm57_regime', faixa: ['m'], br: true, desde: 2007, t: 'Fora do Simples',
    x: k => `O faturamento de ${k.nome} vai passar do limite do Simples Nacional. O contador trouxe duas contas: o lucro presumido, mais simples e mais caro, e o lucro real, mais barato para quem tem margem apertada e mais trabalhoso.`,
    o: [
      O('presumido', 'Lucro presumido', 'O imposto sobe 2% do faturamento. Pouca burocracia.', 'A firma saiu do Simples pelo caminho mais curto. O imposto subiu como o contador disse.', { caixa: -2 }),
      O('real', 'Lucro real, com contabilidade de verdade', 'Metade de chance de economizar 1% de imposto; metade de a estrutura custar mais do que rende (2,5%).', 'A margem era mesmo apertada: no lucro real, o imposto caiu.', { caixa: 1 }, [0.5, 'O lucro real exigiu mais gente no financeiro do que rendeu em imposto.', { caixa: -2.5 }]),
      O('dividir', 'Abrir outra firma para dividir o faturamento', 'Fica no Simples. Uma chance em três de a Receita entender como fraude: multa de 8%.', 'Duas firmas, dois limites. Por enquanto, ninguém questionou.', { caixa: 1 }, [0.33, 'A Receita juntou as duas firmas, que têm o mesmo endereço e o mesmo dono. Veio a exclusão do Simples, com multa.', { caixa: -8, rep: -4 }])
    ] },
  { id: 'm57_giro', faixa: ['m'], t: 'Noventa dias para receber, trinta para pagar',
    x: k => `O maior cliente de ${k.nome} passou a pagar em noventa dias. A folha vence todo dia cinco. Há venda, há lucro no papel, e falta dinheiro na conta.`,
    o: [
      O('descontar', 'Descontar as duplicatas no banco', 'Custa 2% do faturamento em juros. A folha sai em dia.', 'O banco adiantou o que o cliente deve. Os juros ficaram com parte da margem.', { caixa: -2 }),
      O('negociar', 'Exigir prazo menor do cliente', 'Metade de chance de ele aceitar; metade de reduzir as compras.', 'O cliente aceitou sessenta dias. Respeitou quem pediu.', { rep: 2 }, [0.5, 'O cliente não gostou do tom e dividiu o pedido com outro fornecedor.', { mov: -5 }]),
      O('atrasar', 'Atrasar os fornecedores', 'Sem juros. O nome da firma na praça cai.', 'Os fornecedores esperaram, e passaram a pôr a firma no fim da fila de entrega.', { rep: -5 })
    ] },
  { id: 'm57_convencao', faixa: ['m'], equipe: 3, t: 'A data-base',
    x: k => `Chegou a data-base da categoria. O sindicato pede reajuste acima da inflação e auxílio-alimentação maior. Os funcionários de ${k.nome} acompanham a negociação ${k.ano >= 2010 ? 'pelo celular' : 'pelo boletim que circula no refeitório'}.`,
    o: [
      O('acima', 'Dar acima do que a convenção fechar', 'Custa 2% do faturamento por ano. A equipe fica, e trabalha melhor.', 'Você deu mais do que o sindicato conseguiu. Ninguém pediu as contas este ano.', { caixa: -2, rep: 3, mov: 2 }),
      O('convencao', 'Pagar o que a convenção fechar', 'Custa 1% do faturamento. Nada muda.', 'Veio o que foi assinado, no mês certo.', { caixa: -1 }),
      O('segurar', 'Segurar e parcelar o reajuste', 'Sem custo este ano. Uma chance em três de paralisação (2,5% e o nome).', 'A equipe aceitou o parcelamento, de cara fechada.', { rep: -1 }, [0.33, 'A equipe parou dois dias na porta. O reajuste saiu inteiro, e os dois dias também custaram.', { caixa: -2.5, rep: -4 }])
    ] },
  { id: 'm57_investidor', faixa: ['m'], desde: 1995, t: 'Um fundo quer entrar de sócio',
    x: k => `Um fundo de investimento estudou ${k.nome} por meses e fez a proposta: dinheiro para triplicar de tamanho, em troca de um terço da firma e de um lugar na mesa onde se decide.`,
    o: [
      O('aceitar', 'Aceitar o sócio', 'Entra 12% do faturamento no caixa. Daqui em diante, toda decisão grande passa por ele.', 'O dinheiro entrou junto com as metas e uma reunião mensal em que você presta contas.', { caixa: 12, rep: 3 }),
      O('menos', 'Aceitar, vendendo uma parte menor', 'Metade de chance de o fundo topar (entra 6%); metade de ele desistir.', 'O fundo aceitou uma fatia menor. Entra menos dinheiro, e quem manda continua sendo você.', { caixa: 6, rep: 2 }, [0.5, 'O fundo só entrava com um terço. Agradeceu e foi estudar o concorrente.', {}]),
      O('recusar', 'Recusar', 'Nada muda. O fundo pode pôr o dinheiro no concorrente.', 'Você recusou. A firma continua sua por inteiro.', {})
    ] },
  { id: 'm57_acidente', faixa: ['m'], equipe: 4, t: 'O acidente de trabalho',
    x: k => `Um funcionário de ${k.nome} se machucou em serviço e está afastado. A família pergunta quem paga o tratamento, e os colegas esperam para ver o que a firma faz.`,
    o: [
      O('assumir', 'Assumir tudo e rever a segurança', 'Custa 2% do faturamento. A equipe confia mais.', 'Tratamento pago, salário mantido, equipamento novo para todos. A equipe viu.', { caixa: -2, rep: 4 }),
      O('lei', 'Fazer o que a lei manda, e só', 'Custa 0,5%. Metade de chance de virar ação na Justiça (3,5%).', 'Comunicado feito, afastamento pelo seguro. A família não entrou na Justiça.', { caixa: -0.5 }, [0.5, 'A família entrou na Justiça por falta de equipamento de proteção. A firma perdeu.', { caixa: -3.5, rep: -3 }]),
      O('acordo', 'Propor um acordo rápido à família', 'Custa 1,5%. Encerra o assunto; os colegas comentam.', 'A família assinou o acordo. No refeitório, o assunto durou mais.', { caixa: -1.5, rep: -1 })
    ] },
  { id: 'm57_marca', faixa: ['m'], t: 'Registraram o seu nome',
    x: k => `Chegou uma notificação: outra empresa registrou a marca ${k.nome} antes de você, em outra região. Ela quer que você pare de usar o nome, ou que pague para continuar usando.`,
    o: [
      O('comprar', 'Comprar a marca', 'Custa 3% do faturamento. O nome fica seu de vez.', 'Você pagou, e o registro agora está no nome da firma.', { caixa: -3, rep: 1 }),
      O('brigar', 'Provar que usava o nome antes', 'Custa 1% em advogado. Metade de chance de ganhar; senão, troca de nome (4% e parte da clientela).', 'Notas de dez anos atrás provaram o uso anterior. A marca ficou com você.', { caixa: -1, rep: 2 }, [0.5, 'Faltou prova do uso antigo. A firma trocou de nome, de fachada e de embalagem.', { caixa: -4, mov: -6, rep: -3 }]),
      O('mudar', 'Mudar de nome por conta própria', 'Custa 2% do faturamento. Parte dos clientes demora a reconhecer.', 'Nome novo, fachada nova. Levou um ano para o cliente parar de chamar pelo antigo.', { caixa: -2, mov: -3 })
    ] },
  { id: 'm57_calote', faixa: ['m'], t: 'O cliente grande quebrou',
    x: k => `Um dos maiores clientes de ${k.nome} pediu ${k.br && k.ano >= 2005 ? 'recuperação judicial' : k.br ? 'concordata' : 'proteção contra credores'}. Deve três meses de fornecimento.`,
    o: [
      O('habilitar', 'Entrar na fila dos credores', 'Perde 4% do faturamento agora. Com sorte, recebe uma parte em anos.', 'O crédito está habilitado. O advogado fala em receber um terço, em dez anos.', { caixa: -4 }),
      O('vender', 'Vender o crédito com desconto', 'Perde 3%: recebe um quarto do valor já.', 'Um investidor comprou a dívida por um quarto. O dinheiro é pouco e está na conta.', { caixa: -3 }),
      O('continuar', 'Continuar fornecendo, só à vista', 'Perde os 4%. Metade de chance de ele se recuperar e você virar fornecedor preferido; metade de perder também a venda.', 'O cliente saiu do buraco e não esqueceu quem ficou.', { caixa: -4, mov: 5, rep: 3 }, [0.5, 'O cliente faliu de vez. Ficou a dívida velha, sem a venda nova.', { caixa: -4, mov: -3 }])
    ] },
  { id: 'm57_licitacao', faixa: ['m'], t: 'Vender para o governo',
    x: k => `A prefeitura abriu concorrência para o que ${k.nome} faz. É contrato de um ano, volume grande, preço apertado, e pagamento que todo fornecedor diz que atrasa.`,
    o: [
      O('entrar', 'Entrar para ganhar', 'Metade de chance de ganhar: o movimento cresce bastante, com o caixa apertado pelo atraso (2%).', 'A firma ganhou. O volume veio, e o pagamento chegou com noventa dias de atraso, como avisaram.', { mov: 8, caixa: -2, rep: 2 }, [0.5, 'Um concorrente deu preço abaixo do custo e levou. Ficou a despesa da proposta.', { caixa: -0.5 }]),
      O('consorcio', 'Entrar junto com outra firma', 'Dois terços de chance de ganhar; divide o contrato (metade do ganho, metade do aperto).', 'O consórcio levou. Metade do contrato, metade do risco.', { mov: 4, caixa: -1, rep: 1 }, [0.33, 'O consórcio perdeu por documentação da outra firma.', { caixa: -0.5 }]),
      O('fora', 'Ficar de fora', 'Nada muda.', 'Você leu o edital até o fim e deixou passar.', {})
    ] },
  { id: 'm57_familia', faixa: ['m'], t: 'A firma cresceu mais que a família',
    x: k => `Metade da diretoria de ${k.nome} é parente. Foi assim que a firma começou. O consultor diz o que ninguém da família quer ouvir: há cargos maiores que as pessoas que os ocupam.`,
    o: [
      O('profissionalizar', 'Trazer gente de fora para os cargos', 'Custa 2% em salários. A firma melhora; o almoço de domingo piora.', 'Dois diretores de fora, dois parentes em cargos menores. Os números melhoraram, e um irmão parou de falar com você.', { caixa: -2, rep: 4, mov: 3 }),
      O('formar', 'Pagar formação para os parentes', 'Custa 1%. Metade de chance de funcionar.', 'O curso e um mentor resolveram: o cunhado virou um bom diretor.', { caixa: -1, rep: 2 }, [0.5, 'O diploma chegou, e a competência ficou onde estava.', { caixa: -1 }]),
      O('manter', 'Deixar como está', 'Sem custo. Os erros de gestão custam 1,5% por ano.', 'Ficou em família. O consultor foi dispensado.', { caixa: -1.5 })
    ] },
  { id: 'm57_estoque', faixa: ['m'], fam: ['loja', 'comida', 'industria', 'oficina', 'veiculos', 'combustivel', 'campo', 'online'], equipe: 3, t: 'O inventário não bate',
    x: k => `O inventário de ${k.nome} fechou com um buraco: falta mercadoria que o controle diz estar na prateleira. Pode ser erro de lançamento ou gente levando.`,
    o: [
      O('investigar', 'Investigar com conferência dobrada no recebimento', 'Custa 1% do faturamento. Acha a causa.', 'Era desvio no recebimento, com um funcionário e um motorista do fornecedor. Os dois saíram.', { caixa: -1, rep: 1 }),
      O('trocar', 'Trocar a equipe do estoque inteira', 'Custa 1,5% em rescisão. Acaba com o problema se era gente; pune quem não tinha culpa.', 'A equipe do estoque foi trocada. O buraco parou. Dois inocentes foram junto.', { caixa: -1.5, rep: -2 }),
      O('provisao', 'Lançar como perda e seguir', 'Perde 2% do faturamento este ano.', 'Virou linha no balanço: perdas de estoque.', { caixa: -2 })
    ] }
];

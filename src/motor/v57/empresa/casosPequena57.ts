/**
 * VIDA 57 · fase 5: a mesa da empresa pequena (por conta própria e microempresa). O dono é o caixa, o balcão e o
 * contador; o dinheiro da firma e o da casa se misturam; o banco só empresta no nome da pessoa.
 * Dinheiro em % do faturamento do ano; o efeito de cada resposta está escrito nela.
 */
import { O, type Caso57, type K57 } from './caso57';

/** VIDA 59: o que sustenta a firma, em cada ramo (para o caso da quebra). */
export const OQUE_QUEBRA59: Partial<Record<K57['familia'], string>> = {
  transporte: 'O veículo', comida: 'O forno', loja: 'A câmara fria', saude: 'O aparelho', servico: 'O equipamento', oficina: 'O elevador da oficina', obra: 'A betoneira',
  online: 'O servidor', industria: 'A máquina', hospedagem: 'A caldeira', veiculos: 'O guincho', combustivel: 'A bomba', campo: 'O trator', cultura: 'A mesa de som', financa: 'O sistema'
};
export const CASOS_PEQUENA57: Caso57[] = [
  { id: 'p57_credito', faixa: ['p'], t: 'Dinheiro para girar',
    x: k => k.ano >= 2012 ? `A maquininha de cartão de ${k.nome} oferece adiantar as vendas do mês: o dinheiro cai amanhã, com desconto. O banco, para uma firma deste tamanho, só empresta no seu nome.` : k.ano >= 1970 ? `Falta dinheiro para repor a mercadoria de ${k.nome}. O banco pede avalista e garantia; a saída do pequeno é descontar os cheques pré-datados dos clientes ou pedir prazo ao fornecedor.` : `Falta dinheiro para repor a mercadoria de ${k.nome}. Banco não empresta a firma pequena: há o prestamista da praça, a juro alto, e o fornecedor, a prazo curto.`,
    o: [
      O('adiantar', 'Adiantar o que tem a receber', 'Entra 3,5% do faturamento agora, já descontada a taxa. A prateleira enche.', 'O dinheiro entrou e a prateleira encheu. A taxa comeu um pedaço de cada venda do mês seguinte.', { caixa: 3.5, mov: 2 }),
      O('pessoal', 'Pôr dinheiro seu', 'Sai 4% do faturamento do seu bolso para o caixa. Sem juros.', 'Você tirou da sua conta e pôs na firma. Ninguém cobra juros, e ninguém devolve.', { caixa: 4, bolso: -4 }),
      O('apertar', 'Apertar e esperar', 'Sem custo. Prateleira mais vazia: o movimento cai um pouco.', 'Você comprou menos e vendeu o que tinha. Alguns clientes saíram sem achar o que queriam.', { mov: -4 })
    ] },
  { id: 'p57_crise', faixa: ['p'], peso: 3, t: 'O movimento caiu',
    x: k => `Os tempos apertaram na rua de ${k.nome}: quem comprava toda semana agora passa e só olha. O aluguel e as contas não caíram junto.`,
    o: [
      O('preco', 'Baixar o preço', 'Segura o movimento; a margem cai (perde 3% do faturamento).', 'O preço menor trouxe gente de volta. Sobrou pouco de cada venda.', { caixa: -3, mov: 4 }),
      O('horario', 'Abrir mais horas, você mesmo', 'Sem custo em dinheiro. O movimento sobe um pouco; o cansaço é seu.', 'Você abriu mais cedo e fechou mais tarde. Pegou o cliente que os outros não atendiam.', { mov: 3 }),
      O('reserva', 'Queimar a reserva e esperar passar', 'Sai 4% do faturamento do caixa. Nada mais muda.', 'A reserva pagou os meses ruins. Quando o aperto passar, não há mais colchão.', { caixa: -4 })
    ] },
  { id: 'p57_fornecedor', faixa: ['p'], t: 'O atacadista só vende à vista',
    x: k => `O atacadista que abastece ${k.nome} cortou o prazo: daqui para a frente, só à vista. Diz que tomou calote de muita firma pequena.`,
    o: [
      O('avista', 'Pagar à vista', 'O caixa fica curto (sai 2% do faturamento); o atacadista dá desconto.', 'À vista, o atacadista deu desconto. O caixa ficou curto no começo do mês.', { caixa: -2 }),
      O('trocar', 'Procurar outro fornecedor', 'Uma chance em três de a qualidade cair e o cliente notar.', 'O fornecedor novo dá trinta dias e entrega certo.', { rep: 1 }, [0.33, 'O fornecedor novo dá prazo, mas a mercadoria é pior. Dois clientes antigos reclamaram.', { rep: -4, mov: -2 }]),
      O('juntar', 'Comprar junto com outros comerciantes', 'Dá trabalho de combinar; o preço cai (ganha 1% do faturamento).', 'Três comerciantes da rua passaram a comprar juntos. O volume dobrou e o preço caiu.', { caixa: 1, rep: 1 })
    ] },
  { id: 'p57_fiado', faixa: ['p'], fam: ['comida', 'loja', 'oficina', 'combustivel', 'servico'], t: 'O caderno do fiado',
    x: k => `O caderno do fiado de ${k.nome} passou do que você fatura numa semana. A maior parte é de gente conhecida, que paga quando pode.`,
    o: [
      O('cobrar', 'Cobrar um por um', 'Recupera 2% do faturamento; alguns clientes se ofendem e somem.', 'Metade pagou na hora. Uns poucos passaram a comprar na concorrência.', { caixa: 2, mov: -3 }),
      O('limite', 'Pôr limite e manter', 'Recupera pouco (1%); ninguém sai.', 'Você combinou um teto com cada um. O caderno parou de crescer.', { caixa: 1, rep: 1 }),
      O('acabar', 'Acabar com o fiado', 'O movimento cai; do que está no caderno, volta 1% do faturamento.', 'A placa na parede diz: fiado só amanhã. O caixa agora fecha certo, com menos gente no balcão.', { mov: -5, caixa: 1 })
    ] },
  { id: 'p57_ponto', faixa: ['p'], t: 'O dono do imóvel quer o ponto',
    x: k => `O contrato do ponto de ${k.nome} vence este ano. O dono do imóvel avisou: ou o aluguel sobe bastante, ou ele põe ali o filho, que quer abrir negócio.`,
    o: [
      O('pagar', 'Aceitar o aumento', 'Custa 3% do faturamento por ano. O ponto e a freguesia ficam.', 'Você assinou por mais cinco anos, pagando mais. A freguesia nem soube.', { caixa: -3 }),
      O('mudar', 'Mudar de ponto', 'A mudança custa 2%; parte da freguesia não acompanha.', 'O ponto novo é mais barato e fica duas quadras adiante. Nem todo mundo andou as duas quadras.', { caixa: -2, mov: -6 }),
      O('brigar', 'Pedir a renovação na Justiça', 'Metade de chance: ganha e fica com reajuste pequeno, ou perde e paga o aumento e o advogado (4%).', 'O juiz renovou o contrato com reajuste pequeno: quem está no ponto há anos tem esse direito.', { caixa: -0.5 }, [0.5, 'O juiz entendeu que o prazo para pedir tinha passado. Você ficou com o aumento e a conta do advogado.', { caixa: -4 }])
    ] },
  { id: 'p57_parente', faixa: ['p'], t: 'O parente no caixa',
    x: k => `Quem fica no caixa de ${k.nome} nos dias de folga é da família. Nas últimas semanas, o caixa desses dias fecha com falta, sempre pouca.`,
    o: [
      O('conversar', 'Conversar em casa, sem acusar', 'Dois terços de chance de resolver; um terço de virar briga de família e você ficar sem a ajuda.', 'A conversa foi curta e sem acusação. A falta parou.', { caixa: 0.5 }, [0.33, 'A conversa virou briga no almoço de domingo. A falta parou, e a ajuda também.', { mov: -2 }]),
      O('tirar', 'Tirar do caixa e pôr outra pessoa', 'Custa um salário a mais (1,5% do faturamento). A falta acaba.', 'Você contratou alguém de fora para os dias de folga. O caixa fecha.', { caixa: -1.5 }),
      O('deixar', 'Deixar como está', 'A falta continua: 1% do faturamento por ano.', 'Você preferiu não mexer. A falta virou parte da conta.', { caixa: -1 })
    ] },
  { id: 'p57_teto', faixa: ['p'], br: true, desde: 2009, t: 'Passou do teto do MEI',
    x: k => `As vendas de ${k.nome} passaram do limite do microempreendedor individual. O contador avisa: ou a firma muda de categoria e paga mais imposto, ou fica irregular.`,
    o: [
      O('migrar', 'Virar microempresa', 'O imposto sobe (2% do faturamento); pode contratar mais e vender mais.', 'A firma virou microempresa. O boleto do imposto cresceu, e agora dá para contratar.', { caixa: -2, rep: 2 }),
      O('segurar', 'Segurar as vendas até o fim do ano', 'O movimento cai de propósito. Nada a pagar.', 'Você recusou encomenda em dezembro para não estourar. Cliente que ouviu o não deixou de voltar em janeiro.', { mov: -4 }),
      O('esconder', 'Vender sem nota', 'Uma chance em três de a Receita cruzar com o cartão: multa de 5%.', 'O que passou do teto ficou fora da nota. Ninguém perguntou.', {}, [0.33, 'A Receita cruzou as vendas no cartão com o que foi declarado. Veio o desenquadramento, com multa.', { caixa: -5, rep: -2 }])
    ] },
  { id: 'p57_doenca', faixa: ['p'], t: 'Você adoeceu',
    x: k => `Uma semana de cama, por ordem médica. ${k.equipe >= 1 ? `Em ${k.nome}, quem fica não sabe fazer tudo o que você faz.` : `${k.nome} é você: sem você, a porta não abre.`}`,
    o: [
      O('fechar', 'Fechar a semana', 'Perde uma semana de venda (2% do faturamento).', 'A porta ficou fechada com um aviso. A semana não volta.', { caixa: -2 }),
      O('ir', 'Ir trabalhar doente', 'Não perde a semana. Metade de chance de piorar e ficar duas semanas fora (4%).', 'Você foi, à base de remédio. Deu para passar.', {}, [0.5, 'Você foi trabalhar e piorou. Foram duas semanas de porta fechada.', { caixa: -4 }]),
      O('alguem', 'Pagar alguém de confiança para abrir', 'Custa 1% do faturamento; o atendimento não é o seu.', 'Alguém de confiança abriu por você. Vendeu menos, e a porta não fechou.', { caixa: -1 })
    ] },
  // VIDA 59: o que quebra tem o nome do ramo (a transportadora recebia "a máquina quebrou").
  { id: 'p57_maquina', faixa: ['p'], t: 'Quebrou o que sustenta a firma',
    x: k => `${OQUE_QUEBRA59[k.familia] ?? 'O equipamento'} de que ${k.nome} depende parou. ${k.familia === 'transporte' || k.familia === 'veiculos' ? 'A oficina' : 'O técnico'} deu dois preços: o conserto, sem garantia, e a troca por um novo.`,
    o: [
      O('consertar', 'Consertar', 'Custa 1% do faturamento. Uma chance em três de quebrar de novo no mesmo ano (aí são 5%).', 'O conserto segurou.', { caixa: -1 }, [0.33, 'O conserto durou quatro meses. Você pagou o conserto e depois a troca.', { caixa: -5, mov: -2 }]),
      O('trocar', 'Comprar um novo', 'Custa 4% do faturamento. O serviço melhora.', 'O novo faz o mesmo serviço em metade do tempo. O cliente notou.', { caixa: -4, rep: 2, mov: 2 }),
      O('usado', 'Comprar um usado', 'Custa 2% do faturamento. Sem garantia nem melhora.', 'O usado veio de uma firma que fechou. Funciona.', { caixa: -2 })
    ] },
  { id: 'p57_conta', faixa: ['p'], t: 'A conta da casa e a da firma',
    x: k => `O contador de ${k.nome} não consegue fechar o ano: a compra do mercado, a escola e o combustível saem da mesma conta que paga o fornecedor.`,
    o: [
      O('separar', 'Separar tudo e fixar a sua retirada', 'Você devolve ao caixa 2% do faturamento que tinha tirado a mais; o resultado da firma aparece.', 'Conta separada, retirada fixa. Pela primeira vez deu para ver quanto a firma ganha.', { caixa: 2, bolso: -2, rep: 1 }),
      O('planilha', 'Anotar tudo, sem separar', 'Sem custo. Ajuda pouco.', 'As anotações duraram até março.', {}),
      O('deixar', 'Deixar como está', 'Sem custo agora. Metade de chance de faltar para um imposto (multa de 1,5%).', 'O ano fechou no escuro, sem susto.', {}, [0.5, 'Na hora do imposto, o dinheiro tinha ido para a reforma da casa. Veio multa.', { caixa: -1.5 }])
    ] },
  { id: 'p57_vizinho', faixa: ['p'], fam: ['comida', 'oficina', 'servico', 'loja', 'combustivel'], t: 'O vizinho reclamou na prefeitura',
    x: k => `Um vizinho de ${k.nome} reclamou na prefeitura: barulho, cheiro e carga parada na calçada. O fiscal de posturas deixou uma notificação.`,
    o: [
      O('adequar', 'Fazer o que a notificação pede', 'Custa 1,5% do faturamento. O assunto acaba.', 'Exaustor novo, horário de carga combinado. O fiscal voltou e arquivou.', { caixa: -1.5, rep: 1 }),
      O('vizinho', 'Bater na porta do vizinho', 'Dois terços de chance de resolver na conversa; senão vem a multa (2%).', 'Um café e um pedido de desculpas. O vizinho retirou a reclamação.', { rep: 2 }, [0.33, 'O vizinho não abriu a porta. A multa chegou no mês seguinte.', { caixa: -2 }]),
      O('ignorar', 'Ignorar', 'Multa certa (2%) e o nome arranhado na rua.', 'A notificação virou multa, e a rua inteira ficou sabendo.', { caixa: -2, rep: -3 })
    ] },
  { id: 'p57_assalto', faixa: ['p'], fam: ['comida', 'loja', 'combustivel', 'servico', 'oficina'], t: 'Assaltaram a firma',
    x: k => `Entraram em ${k.nome} no fim do expediente e levaram o caixa do dia. Ninguém se feriu.`,
    o: [
      O('seguranca', 'Pôr grade, alarme e cofre', 'Custa 3% do faturamento, contando o que levaram. Fica difícil repetir.', 'Grade, alarme e cofre com horário. O prejuízo do dia ficou no dia.', { caixa: -3 }),
      O('dinheiro', 'Parar de guardar dinheiro na firma', 'Sem custo. Você leva o caixa ao banco todo dia; perde só o que levaram (1%).', 'Você passou a depositar todo fim de tarde. Sobra pouco para levar.', { caixa: -1 }),
      O('nada', 'Seguir como estava', 'Perde o caixa do dia (1%). Metade de chance de voltarem no mesmo ano (mais 1,5%).', 'Não voltaram.', { caixa: -1 }, [0.5, 'Voltaram em três meses, no mesmo horário.', { caixa: -2.5, mov: -2 }])
    ] },
  { id: 'p57_cliente', faixa: ['p'], t: 'O melhor cliente foi embora',
    x: k => `Um cliente só respondia por boa parte do que ${k.nome} vendia. Ele mudou de cidade, e o mês seguinte mostrou o tamanho do buraco.`,
    o: [
      O('buscar', 'Sair atrás de clientes novos', 'Custa tempo e 1% do faturamento. O movimento volta aos poucos.', 'Dez visitas, três clientes novos. Nenhum do tamanho do que saiu, mas agora são três.', { caixa: -1, mov: 3, rep: 1 }),
      O('cortar', 'Cortar custos até repor', 'Sem gasto. A firma encolhe um pouco.', 'Você reduziu o que comprava e esperou. A firma ficou do tamanho da venda.', { mov: -3, caixa: 1 }),
      O('acompanhar', 'Atender o cliente na cidade nova', 'Frete e viagem custam 2% do faturamento; o cliente fica.', 'Você passou a entregar na outra cidade. Dá menos lucro por venda, e o cliente ficou.', { caixa: -2, mov: 2 })
    ] },
  { id: 'p57_ferias', faixa: ['p'], t: 'Faz anos que você não para',
    x: k => `Em casa cobram: desde que ${k.nome} abriu, não houve uma semana inteira de folga. A dúvida é o que acontece com a firma se a porta fechar dez dias.`,
    o: [
      O('fechar', 'Fechar dez dias e viajar', 'Perde dez dias de venda (3% do faturamento). Você descansa.', 'Dez dias fora. Na volta, a freguesia estava lá, com uma ou outra queixa.', { caixa: -3, mov: -1 }),
      O('revezar', 'Deixar alguém abrindo meio período', 'Custa 1,5% do faturamento. Vende menos nesses dias.', 'Meio período aberto, com alguém de confiança. Você foi chamado duas vezes no meio da folga.', { caixa: -1.5 }),
      O('adiar', 'Adiar mais um ano', 'Sem custo em dinheiro.', 'Ficou para o ano que vem. Em casa, ninguém acreditou.', {})
    ] },
  { id: 'p57_alvara', faixa: ['p'], t: 'A licença de funcionamento venceu',
    x: k => `A licença de ${k.nome} venceu há meses e ninguém percebeu. Para renovar, a prefeitura pede vistoria${k.ano >= 1975 ? ' dos bombeiros' : ''} e algumas adequações.`,
    o: [
      O('regular', 'Regularizar tudo', 'Custa 2% do faturamento entre taxas e obra.', 'Extintor, saída sinalizada, taxa paga. A licença nova está na parede.', { caixa: -2, rep: 1 }),
      O('despachante', 'Pagar um despachante para resolver', 'Custa 1%. Uma chance em quatro de a vistoria vir mesmo assim e reprovar (4% e três dias fechado).', 'O despachante resolveu em duas semanas.', { caixa: -1 }, [0.25, 'O despachante cobrou e a vistoria veio do mesmo jeito. A firma ficou três dias lacrada.', { caixa: -4, rep: -3 }]),
      O('esperar', 'Esperar alguém cobrar', 'Sem custo agora. Uma chance em três de multa e lacre (4%).', 'Ninguém cobrou este ano.', {}, [0.33, 'A fiscalização passou na rua inteira. Multa e três dias de porta lacrada.', { caixa: -4, rep: -3 }])
    ] },
  { id: 'p57_comprovante', faixa: ['p'], desde: 2021, br: true, t: 'O comprovante era falso',
    x: k => `Um cliente de ${k.nome} mostrou na tela o comprovante da transferência e levou a mercadoria. O dinheiro nunca entrou: era imagem montada.`,
    o: [
      O('conferir', 'Passar a conferir no aplicativo do banco antes de entregar', 'Perde esta venda (0,5%). A fila anda mais devagar.', 'Agora ninguém leva nada antes de o dinheiro aparecer na conta. A fila reclama um pouco.', { caixa: -0.5 }),
      O('maquina', 'Só aceitar pela maquininha', 'Paga taxa em toda venda (1,5% do faturamento, com a venda perdida). O golpe acaba.', 'Tudo pela maquininha. A taxa come um pouco, e o golpe acabou.', { caixa: -1.5 }),
      O('policia', 'Registrar a ocorrência e seguir igual', 'Perde esta venda. Metade de chance de cair de novo (2%).', 'Boletim feito. Não aconteceu de novo.', { caixa: -0.5 }, [0.5, 'Boletim feito. Dois meses depois, outro comprovante falso, de valor maior.', { caixa: -2 }])
    ] }
];

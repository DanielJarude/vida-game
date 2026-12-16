/**
 * VIDA 53 · Fase 3 — mais assuntos de cada ramo (cinco por ramo, somados aos três de `acontecimentos53Negocios`: oito
 * por ramo). Cada um é próprio do ofício — o carro de cliente que fica na oficina, a encomenda que o salão não esperava,
 * a auditoria do escritório de contabilidade —, aparece uma vez por vida (memória da Fase 0) e diz o efeito de cada
 * saída antes da escolha. `desde`: o ano em que o assunto passa a existir (o aplicativo, o pagamento pelo celular).
 */
import type { SitRamo53 } from './acontecimentos53Negocios';

export const RAMOS53_MAIS: Record<string, SitRamo53[]> = {
  salao: [
    { id: 'formatura', titulo: 'A formatura do colégio', texto: 'O colégio do bairro forma oitenta alunos no mesmo sábado, e as mães querem pacote para a turma inteira.', saidas: [
      { id: 'pacote', texto: 'Fazer o pacote, com preço de turma', consequencia: 'Um dia de salão lotado e caixa bom; as meninas viram clientes.', efeito: { caixa: 2800, clientela: 4, estresse: 5 } },
      { id: 'normal', texto: 'Atender só quem marcar, pelo preço de sempre', consequencia: 'Menos gente, nenhuma correria.', efeito: { caixa: 900 } }] },
    { id: 'alergia', titulo: 'A reação à tinta', texto: 'Uma cliente teve reação à coloração: couro cabeludo vermelho e uma postagem furiosa.', saidas: [
      { id: 'cuidar', texto: 'Pagar o dermatologista e pedir desculpas', consequencia: 'Custa a consulta e o tratamento; a cliente conta que foi bem cuidada.', efeito: { caixa: -1200, fama: 2 } },
      { id: 'teste', texto: 'Explicar que o teste de mecha foi recusado por ela', consequencia: 'Não custa nada; a história que fica é a dela.', efeito: { fama: -4 } }] },
    { id: 'cadeira', titulo: 'O aluguel da cadeira', texto: 'Uma cabeleireira boa, sem salão, quer alugar uma cadeira por mês e trazer as clientes dela.', saidas: [
      { id: 'alugar', texto: 'Alugar a cadeira', consequencia: 'Entra um aluguel certo todo mês; o salão fica mais cheio.', efeito: { caixa: 2400, clientela: 3 } },
      { id: 'nao', texto: 'Manter só a sua equipe', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'curso', titulo: 'A técnica nova', texto: 'Um curso de fim de semana ensina a técnica de mechas que todo mundo está pedindo.', saidas: [
      { id: 'fazer', texto: 'Fazer o curso', consequencia: 'Custa o curso e um sábado fechado; o salão passa a fazer o que se pede.', custo: 1800, efeito: { clientela: 5, fama: 2 } },
      { id: 'nao', texto: 'Ficar com o que já sabe', consequencia: 'Nada muda; algumas clientes vão procurar em outro lugar.', efeito: { clientela: -2 } }] },
    { id: 'agua', titulo: 'O cano estourado', texto: 'Estourou um cano atrás dos lavatórios na sexta à noite. O sábado está cheio.', saidas: [
      { id: 'urgente', texto: 'Chamar o encanador de madrugada', consequencia: 'Custa o dobro; o sábado acontece.', efeito: { caixa: -900, fieis: 2 } },
      { id: 'remarcar', texto: 'Remarcar o sábado inteiro', consequencia: 'O conserto sai barato; as clientes remarcam — nem todas.', efeito: { caixa: -300, clientela: -3 } }] },
  ],
  oficina: [
    { id: 'abandonado', titulo: 'O carro que ninguém busca', texto: 'Um carro está há cinco meses no pátio. O dono não atende, e o serviço não foi pago.', saidas: [
      { id: 'justica', texto: 'Cobrar na Justiça e guardar o carro', consequencia: 'Demora e ocupa vaga; no fim, o dinheiro costuma vir.', efeito: { caixa: 1200, estresse: 4 } },
      { id: 'desistir', texto: 'Ligar mais uma vez e desistir do serviço', consequencia: 'Perde o serviço; o pátio libera.', efeito: { caixa: -900, clientela: 1 } }] },
    { id: 'peca', titulo: 'A peça paralela', texto: 'O cliente quer o conserto mais barato possível. A peça paralela custa um terço da original — e dura menos.', saidas: [
      { id: 'original', texto: 'Explicar e pôr a original', consequencia: 'O cliente paga mais e reclama; o carro não volta.', efeito: { fama: 3 } },
      { id: 'paralela', texto: 'Pôr a paralela, como ele pediu', consequencia: 'Cliente satisfeito hoje; se quebrar de novo, a culpa vira da oficina.', efeito: { clientela: 2, fama: -2 } }] },
    { id: 'frota', titulo: 'A frota da transportadora', texto: 'Uma transportadora pequena quer a oficina cuidando dos doze caminhões dela, com prioridade.', saidas: [
      { id: 'pegar', texto: 'Pegar a frota', consequencia: 'Serviço certo o ano inteiro; o cliente particular espera mais.', efeito: { clientela: 7, caixa: 2000, estresse: 4 } },
      { id: 'nao', texto: 'Recusar: a oficina é de carro de passeio', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'scanner', titulo: 'O scanner de injeção', texto: 'Carro novo só se conserta com o computador ligado nele. O scanner bom é caro.', desde: 1998, saidas: [
      { id: 'comprar', texto: 'Comprar o scanner', consequencia: 'Custa agora; a oficina pega o carro que outras devolvem.', custo: 5000, efeito: { clientela: 6 } },
      { id: 'nao', texto: 'Mandar o diagnóstico para fora', consequencia: 'Sem gasto; cada serviço demora mais e rende menos.', efeito: { caixa: -1000 } }] },
    { id: 'ajudante', titulo: 'O ajudante que sabe mais', texto: 'O ajudante mais novo aprende rápido e já resolve o que você demora. Quer virar sócio de uma baia.', saidas: [
      { id: 'socio', texto: 'Dar a baia em sociedade', consequencia: 'Ele fica e a oficina cresce; o lucro da baia se divide.', efeito: { clientela: 4, caixa: -1000, feliz: 2 } },
      { id: 'aumento', texto: 'Dar um aumento, sem sociedade', consequencia: 'Custa mais folha; ele fica por enquanto.', efeito: { caixa: -1800 } }] },
  ],
  lanchonete: [
    { id: 'fornecedor', titulo: 'O pão que acabou', texto: 'A padaria que fornecia o pão fechou de uma semana para outra.', saidas: [
      { id: 'proprio', texto: 'Comprar um forno e fazer o próprio pão', consequencia: 'Custa o forno; o lanche fica melhor e mais barato de fazer.', custo: 3500, efeito: { fama: 3, caixa: 1500 } },
      { id: 'outro', texto: 'Procurar outro fornecedor', consequencia: 'Uns dias sem o lanche principal; depois, tudo volta.', efeito: { clientela: -2 } }] },
    { id: 'obra', titulo: 'A obra na rua', texto: 'A prefeitura fechou a rua para obra por quatro meses. Ninguém passa na porta.', saidas: [
      { id: 'entrega', texto: 'Fazer entrega no quarteirão', consequencia: 'Dá trabalho; segura parte do movimento.', efeito: { clientela: -2, estresse: 5 } },
      { id: 'ferias', texto: 'Dar férias para todo mundo no pior mês', consequencia: 'Economiza o mês parado; parte da freguesia acostuma com outro lugar.', efeito: { caixa: 1500, clientela: -5 } }] },
    { id: 'operarios', titulo: 'Os operários da obra', texto: 'Uma construtora vai erguer um prédio em frente e quer marmita para quarenta operários, todo dia.', saidas: [
      { id: 'aceitar', texto: 'Fechar as marmitas', consequencia: 'Um ano de venda garantida; a cozinha trabalha dobrado.', efeito: { caixa: 4500, estresse: 6 } },
      { id: 'nao', texto: 'Recusar: a cozinha não dá conta', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'gas', titulo: 'O gás que subiu', texto: 'O botijão subiu de novo, e o lanche já está no limite do que a freguesia paga.', saidas: [
      { id: 'repassar', texto: 'Repassar o aumento', consequencia: 'A margem fica; alguns clientes somem.', efeito: { clientela: -3 } },
      { id: 'segurar', texto: 'Segurar o preço', consequencia: 'A freguesia fica; o mês rende menos.', efeito: { caixa: -1500, fieis: 2 } }] },
    { id: 'receita', titulo: 'O lanche que viralizou', texto: 'Um cliente postou o lanche da casa e o vídeo rodou a cidade. A fila começa às onze.', desde: 2016, saidas: [
      { id: 'aproveitar', texto: 'Contratar gente e abrir mais cedo', consequencia: 'O caixa do ano sobe; a moda pode passar.', efeito: { caixa: 3500, clientela: 6, estresse: 5 } },
      { id: 'calma', texto: 'Seguir no seu ritmo', consequencia: 'A fila espera; uma parte desiste e não volta.', efeito: { clientela: 3, fama: 2 } }] },
  ],
  comercio: [
    { id: 'mercado', titulo: 'O mercado grande', texto: 'Uma rede de supermercados abriu a três quadras, com estacionamento e oferta no jornal.', saidas: [
      { id: 'vizinhanca', texto: 'Apostar no fiado e na entrega do bairro', consequencia: 'O que o mercado não faz segura a freguesia antiga.', efeito: { fieis: 5, caixa: -1000 } },
      { id: 'nicho', texto: 'Trocar parte do estoque pelo que o mercado não tem', consequencia: 'Custa o estoque novo; atrai outro público.', custo: 3000, efeito: { clientela: 4, fama: 2 } }] },
    { id: 'validade', titulo: 'O lote vencendo', texto: 'Um lote grande vence no fim do mês, e não vai dar tempo de vender.', saidas: [
      { id: 'promocao', texto: 'Fazer promoção e vender abaixo do custo', consequencia: 'Perde um pouco; recupera parte e não joga nada fora.', efeito: { caixa: -800, clientela: 2 } },
      { id: 'doar', texto: 'Doar para a creche do bairro antes de vencer', consequencia: 'Perde o lote; o bairro fica sabendo.', efeito: { caixa: -1600, fama: 4, feliz: 2 } }] },
    { id: 'caderneta', titulo: 'A caderneta que cresceu', texto: 'A caderneta do fiado passou de dois meses de venda. Uns pagam, outros somem.', saidas: [
      { id: 'cobrar', texto: 'Cobrar um por um e suspender quem deve', consequencia: 'Entra parte do dinheiro; alguns fregueses não voltam.', efeito: { caixa: 2500, clientela: -3 } },
      { id: 'manter', texto: 'Deixar como está', consequencia: 'A freguesia fica; o caixa continua furado.', efeito: { caixa: -1500, fieis: 2 } }] },
    { id: 'sobrinho', titulo: 'O sobrinho no caixa', texto: 'Um parente pede emprego para o filho, que acabou de sair da escola.', saidas: [
      { id: 'contratar', texto: 'Dar o emprego', consequencia: 'Mais uma folha; a família agradece — e cobra se der errado.', efeito: { caixa: -1500, feliz: 2 } },
      { id: 'nao', texto: 'Explicar que não dá agora', consequencia: 'O almoço de domingo fica estranho por um tempo.', efeito: { estresse: 2 } }] },
    { id: 'reforma', titulo: 'A fachada', texto: 'A fachada está desbotada e a placa, apagada. Quem passa de carro nem vê a loja.', saidas: [
      { id: 'reformar', texto: 'Pintar e trocar a placa', consequencia: 'Custa agora; mais gente entra.', custo: 2500, efeito: { clientela: 4 } },
      { id: 'nao', texto: 'Deixar para o ano que vem', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  loja_online: [
    { id: 'marketplace', titulo: 'O marketplace', texto: 'O grande marketplace convida a loja: muito tráfego, comissão alta e regras que mudam sem aviso.', desde: 2012, saidas: [
      { id: 'entrar', texto: 'Vender lá também', consequencia: 'Muitos pedidos novos; cada um rende menos, e a loja fica na mão deles.', efeito: { clientela: 8, caixa: -2000 } },
      { id: 'proprio', texto: 'Ficar só no site próprio', consequencia: 'Menos pedidos; o cliente é seu.', efeito: { fama: 2 } }] },
    { id: 'transportadora', titulo: 'A greve dos correios', texto: 'A entrega parou na semana de mais venda, e os pedidos se acumulam.', saidas: [
      { id: 'particular', texto: 'Mandar por transportadora particular', consequencia: 'Custa mais caro; os pedidos chegam.', efeito: { caixa: -1800, fieis: 3 } },
      { id: 'avisar', texto: 'Avisar os clientes e esperar', consequencia: 'Não custa; parte dos pedidos é cancelada.', efeito: { clientela: -4 } }] },
    { id: 'copia', titulo: 'A cópia', texto: 'Uma loja de fora começou a vender cópia do seu produto mais vendido, pela metade do preço, com as suas fotos.', desde: 2010, saidas: [
      { id: 'denunciar', texto: 'Denunciar na plataforma e registrar a marca', consequencia: 'Custa o registro e algum tempo; o anúncio cai.', custo: 1500, efeito: { fama: 2 } },
      { id: 'melhorar', texto: 'Melhorar o produto e contar a história dele', consequencia: 'Quem compra pelo preço vai; quem fica, fica fiel.', efeito: { clientela: -2, fieis: 4 } }] },
    { id: 'estoque', titulo: 'O estoque parado', texto: 'Uma cor encalhou: são trezentas peças paradas, e o dinheiro está preso nelas.', saidas: [
      { id: 'kit', texto: 'Fazer kit com o que vende', consequencia: 'Gira devagar e recupera quase tudo.', efeito: { caixa: 1200 } },
      { id: 'liquidar', texto: 'Liquidar a preço de custo', consequencia: 'O dinheiro volta logo, sem lucro.', efeito: { caixa: 800, clientela: 2 } }] },
    { id: 'fraude', titulo: 'O pedido estranho', texto: 'Chegaram cinco pedidos grandes, para o mesmo endereço, com cartões diferentes.', desde: 2005, saidas: [
      { id: 'segurar', texto: 'Segurar e conferir antes de mandar', consequencia: 'Se for golpe, você escapou; se não for, um cliente bom fica irritado.', efeito: { estresse: 2 } },
      { id: 'mandar', texto: 'Mandar tudo: venda é venda', consequencia: 'Se for golpe, o estorno vem e a mercadoria não volta.', efeito: { caixa: -2500 } }] },
  ],
  empreiteira: [
    { id: 'distrato', titulo: 'O cliente que desistiu', texto: 'No meio da reforma, o cliente perdeu o emprego e quer parar a obra.', saidas: [
      { id: 'acordo', texto: 'Fazer um acordo e fechar o que dá', consequencia: 'Recebe parte; o cliente indica a empreiteira depois.', efeito: { caixa: -1500, fama: 3 } },
      { id: 'contrato', texto: 'Cobrar o contrato inteiro', consequencia: 'Se pagar, o caixa fica; o nome na rua, não.', efeito: { caixa: 1500, fama: -3, estresse: 3 } }] },
    { id: 'acidente', titulo: 'O tombo do andaime', texto: 'Um pedreiro caiu do andaime. Quebrou o braço, e está assustado.', saidas: [
      { id: 'amparar', texto: 'Pagar o tratamento e manter o salário', consequencia: 'Custa; a equipe vê como a empreiteira trata os seus.', efeito: { caixa: -3000, fieis: 4 } },
      { id: 'minimo', texto: 'Fazer só o que a lei manda', consequencia: 'Custa menos; a equipe comenta.', efeito: { caixa: -1200, fama: -2 } }] },
    { id: 'licenca', titulo: 'O alvará', texto: 'O fiscal da prefeitura parou a obra: falta alvará da reforma estrutural.', saidas: [
      { id: 'regularizar', texto: 'Regularizar com projeto e engenheiro', consequencia: 'Custa e atrasa três semanas; tudo fica em ordem.', custo: 2500, efeito: { fama: 2 } },
      { id: 'jeitinho', texto: 'Oferecer um "agrado" ao fiscal', consequencia: 'A obra volta amanhã — e você fica na mão de alguém.', efeito: { estresse: 8, caixa: -1000 } }] },
    { id: 'galpao', titulo: 'O galpão de depósito', texto: 'O material está espalhado nas obras e some. Um galpão pequeno está para alugar perto.', saidas: [
      { id: 'alugar', texto: 'Alugar o galpão', consequencia: 'Mais um aluguel; o material para de sumir e dá para comprar no atacado.', efeito: { caixa: 1000, clientela: 2 } },
      { id: 'nao', texto: 'Seguir como está', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'indicacao', titulo: 'O arquiteto', texto: 'Um escritório de arquitetura quer indicar a empreiteira para as obras dele, em troca de uma comissão.', saidas: [
      { id: 'aceitar', texto: 'Aceitar a parceria', consequencia: 'Obra boa o ano todo; a comissão sai de cada uma.', efeito: { clientela: 7, caixa: -1000 } },
      { id: 'nao', texto: 'Seguir com a indicação de boca', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  marcenaria: [
    { id: 'serra', titulo: 'A serra esquadrejadeira', texto: 'A serra velha está desalinhando as peças. A nova, com segurança, custa o lucro de meses.', saidas: [
      { id: 'comprar', texto: 'Comprar a serra nova', consequencia: 'Custa agora; as peças saem perfeitas e mais rápido.', custo: 6000, efeito: { fama: 3, clientela: 3 } },
      { id: 'consertar', texto: 'Mandar consertar a velha', consequencia: 'Sai barato; dura mais um tempo.', efeito: { caixa: -800 } }] },
    { id: 'cliente_muda', titulo: 'O cliente que mudou de ideia', texto: 'O guarda-roupa está pronto, e o cliente decidiu que queria outra cor.', saidas: [
      { id: 'refazer', texto: 'Refazer, cobrando o material', consequencia: 'Uma semana perdida; o cliente vira propaganda.', efeito: { caixa: -1200, fama: 3 } },
      { id: 'recusar', texto: 'Entregar como foi combinado', consequencia: 'O contrato está do seu lado; o cliente reclama por aí.', efeito: { fama: -2 } }] },
    { id: 'feira', titulo: 'A feira de design', texto: 'Uma feira de móveis autorais tem um estande sobrando, caro, na semana que vem.', saidas: [
      { id: 'expor', texto: 'Levar as melhores peças', consequencia: 'Custa o estande; o nome chega a quem paga caro por peça boa.', custo: 3500, efeito: { fama: 6, clientela: 3 } },
      { id: 'nao', texto: 'Ficar na oficina', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'po', titulo: 'O pó', texto: 'O vizinho reclamou do pó e do barulho na prefeitura.', saidas: [
      { id: 'exaustor', texto: 'Instalar exaustor e isolamento', consequencia: 'Custa; o vizinho para, e a oficina fica melhor de trabalhar.', custo: 3000, efeito: {} },
      { id: 'horario', texto: 'Mudar o horário das máquinas barulhentas', consequencia: 'Não custa; o trabalho rende menos.', efeito: { clientela: -2 } }] },
    { id: 'restauro', titulo: 'O restauro', texto: 'Uma igreja antiga quer o altar de madeira restaurado. Trabalho de meses, de quem tem paciência.', saidas: [
      { id: 'aceitar', texto: 'Aceitar o restauro', consequencia: 'Paga pouco pelo tempo; o trabalho fica na cidade por cem anos.', efeito: { fama: 7, caixa: 1000, feliz: 3 } },
      { id: 'nao', texto: 'Recusar: não dá para parar a oficina', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  produtora: [
    { id: 'diaria', titulo: 'A diária que estourou', texto: 'Choveu na externa. Ou a equipe volta amanhã, ou a cena muda para dentro.', saidas: [
      { id: 'voltar', texto: 'Pagar mais um dia', consequencia: 'Custa a diária de todo mundo; a cena sai como foi escrita.', custo: 3000, efeito: { fama: 3 } },
      { id: 'dentro', texto: 'Reescrever para dentro', consequencia: 'Não custa; ninguém vai saber — a não ser você.', efeito: { estresse: 3 } }] },
    { id: 'direito', titulo: 'A música do filme', texto: 'A canção que amarra o filme custa caro para usar.', saidas: [
      { id: 'pagar', texto: 'Pagar os direitos', consequencia: 'Sai do caixa; o filme fica inteiro.', custo: 3500, efeito: { fama: 4 } },
      { id: 'trocar', texto: 'Encomendar uma parecida', consequencia: 'Barato; parecida não é igual.', efeito: { caixa: -600 } }] },
    { id: 'ator', titulo: 'O protagonista que quer mais', texto: 'A duas semanas da filmagem, o ator principal pediu o dobro do combinado.', saidas: [
      { id: 'pagar', texto: 'Pagar a diferença', consequencia: 'Sai do caixa; o elenco fica, e os outros vão ficar sabendo.', custo: 4000, efeito: { fama: 2 } },
      { id: 'trocar', texto: 'Dar o papel a quem ninguém conhece', consequencia: 'Não custa; o cartaz perde um nome e o filme ganha uma descoberta.', efeito: { fama: -1, estresse: 4 } }] },
    { id: 'salas', titulo: 'As salas', texto: 'O exibidor oferece uma semana em três salas, no horário da tarde. Ou nada.', saidas: [
      { id: 'aceitar', texto: 'Aceitar as três salas', consequencia: 'Pouca bilheteria, mas o filme entra em cartaz e a crítica vê.', efeito: { caixa: 1500, fama: 4 } },
      { id: 'mostra', texto: 'Levar para mostras e cineclubes', consequencia: 'Não entra dinheiro; o público é pequeno e volta.', efeito: { fieis: 4, fama: 2 } }] },
    { id: 'tecnico', titulo: 'A montadora convidada', texto: 'A montadora que está com você desde o primeiro filme recebeu convite de uma produtora grande.', saidas: [
      { id: 'socia', texto: 'Dar a ela uma parte de cada filme', consequencia: 'A sua fatia diminui; a equipe continua inteira.', efeito: { caixa: -2500, clientela: 3 } },
      { id: 'deixar', texto: 'Deixar ir, com festa', consequencia: 'O próximo filme atrasa até achar alguém; ela indica trabalho.', efeito: { estresse: 5, clientela: 2 } }] },
  ],
  estudio: [
    { id: 'arquivo', titulo: 'O HD que morreu', texto: 'O disco com as fotos de um casamento ainda não entregue parou de funcionar.', desde: 2005, saidas: [
      { id: 'recuperar', texto: 'Pagar a recuperação de dados', consequencia: 'Custa caro; as fotos voltam quase todas.', efeito: { caixa: -2500 } },
      { id: 'contar', texto: 'Contar aos noivos e devolver o dinheiro', consequencia: 'Perde o trabalho; a sinceridade conta, mas a história corre.', efeito: { caixa: -3000, fama: -3 } }] },
    { id: 'banco', titulo: 'O banco de imagens', texto: 'Um site paga por foto vendida no banco de imagens. O seu arquivo tem milhares de fotos paradas.', desde: 2008, saidas: [
      { id: 'subir', texto: 'Separar e subir o arquivo', consequencia: 'Semanas de trabalho; depois, um dinheiro pequeno e constante.', efeito: { caixa: 1500, estresse: 3 } },
      { id: 'nao', texto: 'Deixar parado', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'aniversario', titulo: 'Os aniversários infantis', texto: 'Um bufê infantil quer o estúdio em todas as festas do fim de semana.', saidas: [
      { id: 'aceitar', texto: 'Aceitar os sábados', consequencia: 'Dinheiro certo; os sábados do estúdio deixam de ser seus.', efeito: { caixa: 3000, clientela: 3, estresse: 4 } },
      { id: 'nao', texto: 'Ficar com os trabalhos maiores', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'premio', titulo: 'O concurso de fotografia', texto: 'Um concurso nacional abriu inscrições. A taxa é salgada.', saidas: [
      { id: 'inscrever', texto: 'Inscrever as três melhores', consequencia: 'Custa a taxa; se ficar entre os finalistas, o nome corre.', custo: 800, efeito: { fama: 4 } },
      { id: 'nao', texto: 'Não inscrever', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'direitos', titulo: 'A foto usada sem pagar', texto: 'Uma loja grande usou uma foto sua num anúncio, sem crédito e sem pagar.', saidas: [
      { id: 'cobrar', texto: 'Cobrar os direitos, com advogado', consequencia: 'Demora; costuma terminar em acordo.', efeito: { caixa: 2500, estresse: 4 } },
      { id: 'credito', texto: 'Pedir só o crédito', consequencia: 'Não entra dinheiro; o nome aparece.', efeito: { fama: 2 } }] },
  ],
  consultoria_ti: [
    { id: 'escopo', titulo: 'O escopo que cresceu', texto: 'O cliente pede "só mais uma tela" toda semana. O projeto já passou do prazo.', saidas: [
      { id: 'aditivo', texto: 'Parar e propor um aditivo', consequencia: 'O cliente torce o nariz; paga o que pediu a mais.', efeito: { caixa: 3000, fama: -1 } },
      { id: 'absorver', texto: 'Fazer sem cobrar', consequencia: 'O cliente adora; a equipe trabalha de graça.', efeito: { fieis: 3, estresse: 6, caixa: -2000 } }] },
    { id: 'nuvem', titulo: 'A conta da nuvem', texto: 'A fatura dos servidores na nuvem triplicou, e ninguém sabe o porquê.', desde: 2012, saidas: [
      { id: 'auditar', texto: 'Parar uma semana e auditar tudo', consequencia: 'Uma semana sem entrega; a conta cai pela metade.', efeito: { caixa: 2000, clientela: -1 } },
      { id: 'repassar', texto: 'Repassar ao cliente', consequencia: 'O cliente paga — e começa a olhar outros fornecedores.', efeito: { clientela: -3 } }] },
    { id: 'produto', titulo: 'O produto próprio', texto: 'Um sistema feito para um cliente serviria para dezenas de empresas iguais.', saidas: [
      { id: 'produto', texto: 'Transformar em produto', consequencia: 'Meses de investimento; se pegar, vira renda que não depende de hora.', custo: 6000, efeito: { clientela: 6, fama: 3 } },
      { id: 'nao', texto: 'Seguir vendendo hora', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'estagio', titulo: 'Os estagiários', texto: 'A faculdade da cidade quer mandar estagiários para a consultoria.', saidas: [
      { id: 'aceitar', texto: 'Receber dois estagiários', consequencia: 'Tempo de ensinar no começo; em um ano, gente boa e barata.', efeito: { clientela: 3, estresse: 3 } },
      { id: 'nao', texto: 'Não ter tempo para ensinar agora', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'lgpd', titulo: 'A lei dos dados', texto: 'A lei de proteção de dados entrou em vigor, e os clientes querem saber se estão em dia.', desde: 2020, saidas: [
      { id: 'servico', texto: 'Criar um serviço de adequação', consequencia: 'Custa a formação; vira um serviço vendido para todos os clientes.', custo: 2500, efeito: { caixa: 4000, clientela: 3 } },
      { id: 'indicar', texto: 'Indicar um escritório de advocacia', consequencia: 'Não ganha nada; o cliente agradece.', efeito: { fama: 1 } }] },
  ],
  escritorio_contabil: [
    { id: 'fiscalizacao', titulo: 'A fiscalização de um cliente', texto: 'A Receita intimou um cliente sobre um ano em que os números foram feitos pelo escritório.', saidas: [
      { id: 'defender', texto: 'Montar a defesa sem cobrar', consequencia: 'Semanas de trabalho; se o erro foi do escritório, é o certo.', efeito: { caixa: -2500, fieis: 3 } },
      { id: 'cobrar', texto: 'Cobrar a defesa como serviço novo', consequencia: 'Entra dinheiro; o cliente pensa duas vezes antes de renovar.', efeito: { caixa: 2500, clientela: -2 } }] },
    { id: 'abertura', titulo: 'A onda de microempresas', texto: 'Depois da lei nova, metade do bairro quer abrir CNPJ, e todo mundo pergunta por onde começa.', desde: 2009, saidas: [
      { id: 'pacote', texto: 'Criar um pacote barato de abertura', consequencia: 'Muitos clientes pequenos; alguns crescem e ficam.', efeito: { clientela: 7, estresse: 3 } },
      { id: 'nao', texto: 'Ficar com as empresas que já atende', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'erro', titulo: 'A guia paga errada', texto: 'Um funcionário gerou a guia de imposto de um cliente com o código errado. Veio multa.', saidas: [
      { id: 'pagar', texto: 'O escritório paga a multa', consequencia: 'Dói no caixa; o cliente nem fica sabendo do susto.', efeito: { caixa: -1500, fama: 1 } },
      { id: 'dividir', texto: 'Contar ao cliente e dividir', consequencia: 'Custa menos; o cliente fica desconfiado.', efeito: { caixa: -700, clientela: -1 } }] },
    { id: 'digital', titulo: 'O certificado digital', texto: 'Tudo agora se entrega pelo computador, com certificado. A equipe mais antiga apanha.', desde: 2008, saidas: [
      { id: 'treinar', texto: 'Pagar treinamento para todos', consequencia: 'Custa; a entrega fica mais rápida e sem erro.', custo: 2000, efeito: { clientela: 3 } },
      { id: 'jovem', texto: 'Contratar alguém novo para isso', consequencia: 'Mais uma folha; os antigos se sentem deixados de lado.', efeito: { caixa: -1800, clientela: 2 } }] },
    { id: 'heranca', titulo: 'O inventário', texto: 'Uma família rica pede ajuda com o inventário do pai: anos de papel, irmãos brigados.', saidas: [
      { id: 'aceitar', texto: 'Aceitar o trabalho', consequencia: 'Honorário bom; reuniões difíceis durante meses.', efeito: { caixa: 4000, estresse: 6 } },
      { id: 'nao', texto: 'Indicar um colega', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  consultorio_psicologia: [
    { id: 'empresa', titulo: 'A empresa que quer palestras', texto: 'Uma empresa quer palestras sobre saúde mental para os funcionários, uma vez por mês.', desde: 2010, saidas: [
      { id: 'aceitar', texto: 'Aceitar as palestras', consequencia: 'Dinheiro bom e certo; alguns funcionários viram pacientes.', efeito: { caixa: 3000, clientela: 3 } },
      { id: 'nao', texto: 'Ficar só na clínica', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'falta', titulo: 'As faltas', texto: 'Um terço dos pacientes falta sem avisar, e o horário fica perdido.', saidas: [
      { id: 'cobrar', texto: 'Passar a cobrar a falta não avisada', consequencia: 'O caixa melhora; um ou outro paciente sai.', efeito: { caixa: 1800, clientela: -1 } },
      { id: 'lista', texto: 'Fazer lista de espera para encaixe', consequencia: 'Dá trabalho; o horário raramente fica vazio.', efeito: { clientela: 2, estresse: 2 } }] },
    { id: 'pericia', titulo: 'A perícia', texto: 'O fórum chama para uma perícia psicológica numa disputa de guarda.', saidas: [
      { id: 'aceitar', texto: 'Aceitar a nomeação', consequencia: 'Paga pouco e pesa; o nome entra na lista do fórum.', efeito: { caixa: 1200, estresse: 5, fama: 2 } },
      { id: 'recusar', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'grupo', titulo: 'O grupo terapêutico', texto: 'Vários pacientes vivem o mesmo luto. Um grupo semanal ajudaria — e caberia no orçamento deles.', saidas: [
      { id: 'abrir', texto: 'Abrir o grupo', consequencia: 'Uma noite por semana; atende mais gente pelo preço de uma sessão.', efeito: { clientela: 4, feliz: 2 } },
      { id: 'nao', texto: 'Seguir só com atendimento individual', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'sala', titulo: 'A sala compartilhada', texto: 'Uma colega quer sublocar a sala nos dias em que você não atende.', saidas: [
      { id: 'sublocar', texto: 'Sublocar', consequencia: 'O aluguel fica mais leve; a agenda fica menos flexível.', efeito: { caixa: 2000 } },
      { id: 'nao', texto: 'Manter a sala só sua', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  consultorio_odonto: [
    { id: 'implante', titulo: 'O curso de implante', texto: 'A especialização em implante leva dois anos de fins de semana — e o implante é o que mais paga.', saidas: [
      { id: 'fazer', texto: 'Fazer a especialização', consequencia: 'Custa caro e toma os sábados; o consultório passa a fazer o serviço mais caro.', custo: 9000, efeito: { clientela: 5, fama: 4, estresse: 4 } },
      { id: 'parceiro', texto: 'Trazer um implantodontista parceiro', consequencia: 'Não custa nada; o lucro do implante é dividido.', efeito: { clientela: 3 } }] },
    { id: 'esterilizacao', titulo: 'A autoclave', texto: 'A autoclave quebrou numa segunda-feira de agenda cheia.', saidas: [
      { id: 'nova', texto: 'Comprar uma nova, na hora', consequencia: 'Custa; a agenda acontece.', custo: 3500, efeito: {} },
      { id: 'remarcar', texto: 'Remarcar a semana e consertar', consequencia: 'Sai mais barato; alguns pacientes não remarcam.', efeito: { caixa: -800, clientela: -3 } }] },
    { id: 'crianca', titulo: 'A criança com medo', texto: 'As mães do bairro reclamam que não há dentista que saiba atender criança com medo.', saidas: [
      { id: 'odontoped', texto: 'Montar um canto infantil e fazer um curso', consequencia: 'Custa a sala; as famílias inteiras passam a vir.', custo: 3000, efeito: { clientela: 6, fama: 2 } },
      { id: 'nao', texto: 'Indicar um colega', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'protetico', titulo: 'O protético que atrasa', texto: 'O laboratório de prótese atrasou três trabalhos, e os pacientes estão sem dente.', saidas: [
      { id: 'trocar', texto: 'Trocar de laboratório', consequencia: 'O novo cobra mais; entrega no prazo.', efeito: { caixa: -1200, fama: 2 } },
      { id: 'esperar', texto: 'Cobrar e esperar', consequencia: 'Não custa; os pacientes reclamam.', efeito: { fama: -2 } }] },
    { id: 'estetica', titulo: 'A lente de contato dental', texto: 'Todo mundo quer o sorriso da televisão. As lentes pagam bem, e muita gente faz sem precisar.', desde: 2015, saidas: [
      { id: 'fazer', texto: 'Fazer, com indicação certa', consequencia: 'Entra um dinheiro bom; você recusa quem não precisa.', efeito: { caixa: 4000, fama: 1 } },
      { id: 'tudo', texto: 'Fazer em quem pedir', consequencia: 'Caixa cheio agora; em alguns anos, aparecem os problemas.', efeito: { caixa: 7000, fama: -3 } }] },
  ],
  escritorio_advocacia: [
    { id: 'trabalhista', titulo: 'A empresa que quer um advogado fixo', texto: 'Uma empresa média quer o escritório cuidando de todas as ações trabalhistas por um valor mensal.', saidas: [
      { id: 'aceitar', texto: 'Fechar o contrato mensal', consequencia: 'Renda certa; muita audiência pequena.', efeito: { caixa: 4000, clientela: 4, estresse: 4 } },
      { id: 'nao', texto: 'Seguir com as causas avulsas', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'dativo', titulo: 'A defesa dativa', texto: 'O juiz nomeou o escritório para defender um réu sem dinheiro. Paga a tabela do Estado.', saidas: [
      { id: 'aceitar', texto: 'Aceitar e defender a sério', consequencia: 'Paga pouco; os colegas e o fórum reparam.', efeito: { caixa: 600, fama: 3 } },
      { id: 'recusar', texto: 'Pedir dispensa', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'socio', titulo: 'O sócio que quer sair', texto: 'O advogado mais antigo do escritório vai montar banca própria e quer levar os clientes que ele trouxe.', saidas: [
      { id: 'acordo', texto: 'Fazer um acordo de saída', consequencia: 'Uns clientes vão; a relação fica boa, e ele indica casos.', efeito: { clientela: -4, fama: 2 } },
      { id: 'disputar', texto: 'Disputar os clientes um a um', consequencia: 'Fica com mais clientes; a cidade é pequena para brigas.', efeito: { clientela: -1, estresse: 6, fama: -2 } }] },
    { id: 'processo_eletronico', titulo: 'O processo eletrônico', texto: 'O tribunal passou a aceitar só processo pelo computador.', desde: 2010, saidas: [
      { id: 'adaptar', texto: 'Comprar o equipamento e treinar a equipe', consequencia: 'Custa agora; os prazos ficam mais fáceis de controlar.', custo: 2500, efeito: { clientela: 2 } },
      { id: 'terceirizar', texto: 'Pagar alguém para protocolar', consequencia: 'Custa todo mês; nada muda no escritório.', efeito: { caixa: -1500 } }] },
    { id: 'imprensa', titulo: 'A entrevista', texto: 'A rádio da cidade quer um advogado para explicar uma lei nova, ao vivo.', saidas: [
      { id: 'ir', texto: 'Ir à rádio', consequencia: 'Uma manhã; a cidade inteira escuta o nome do escritório.', efeito: { fama: 4, clientela: 2 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  clinica_fisio: [
    { id: 'domiciliar', titulo: 'O atendimento em casa', texto: 'Pacientes idosos que não conseguem sair pedem atendimento em casa.', saidas: [
      { id: 'abrir', texto: 'Montar um horário domiciliar', consequencia: 'Cobra mais por sessão; o trânsito come a tarde.', efeito: { caixa: 2500, clientela: 3, estresse: 3 } },
      { id: 'nao', texto: 'Atender só na clínica', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'aparelho', titulo: 'O aparelho de ondas de choque', texto: 'O aparelho novo trata tendinite em poucas sessões. É caro, e os ortopedistas da cidade começaram a pedir.', desde: 2008, saidas: [
      { id: 'comprar', texto: 'Comprar o aparelho', consequencia: 'Custa bastante; os ortopedistas passam a mandar pacientes.', custo: 8000, efeito: { clientela: 7, fama: 3 } },
      { id: 'nao', texto: 'Seguir com o que tem', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'estagiario', titulo: 'O estagiário que atende sozinho', texto: 'Um paciente reclamou que foi atendido o tempo todo pelo estagiário.', saidas: [
      { id: 'regra', texto: 'Mudar a regra: estagiário só acompanha', consequencia: 'A agenda anda mais devagar; o paciente volta a confiar.', efeito: { clientela: -2, fama: 3 } },
      { id: 'explicar', texto: 'Explicar que ele é supervisionado', consequencia: 'Nada muda; o paciente não volta.', efeito: { clientela: -1 } }] },
    { id: 'corrida', titulo: 'A corrida de rua', texto: 'A corrida da cidade tem três mil inscritos e quer uma tenda de fisioterapia na chegada.', saidas: [
      { id: 'tenda', texto: 'Montar a tenda', consequencia: 'Um domingo inteiro de trabalho; corredores viram pacientes.', efeito: { clientela: 5, fama: 3, estresse: 3 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'avc', titulo: 'O paciente do AVC', texto: 'Um paciente que teve AVC precisa de três sessões por semana por um ano. A família não pode pagar tudo.', saidas: [
      { id: 'desconto', texto: 'Fazer um preço que a família consiga pagar', consequencia: 'Rende pouco; a família não esquece.', efeito: { caixa: -1000, fama: 3, feliz: 3 } },
      { id: 'tabela', texto: 'Manter a tabela e oferecer parcelamento', consequencia: 'O caixa fica; a família faz o que pode.', efeito: { caixa: 1000 } }] },
  ],
  clinica_vet: [
    { id: 'vacina', titulo: 'A campanha de vacina', texto: 'A prefeitura quer clínicas parceiras para a campanha de vacinação contra raiva.', saidas: [
      { id: 'aderir', texto: 'Entrar na campanha', consequencia: 'Paga pouco por dose; o bairro inteiro conhece a clínica.', efeito: { clientela: 6, fama: 3, estresse: 3 } },
      { id: 'nao', texto: 'Ficar de fora', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'exotico', titulo: 'O animal exótico', texto: 'Chegou uma iguana doente. Ninguém na clínica atende réptil.', saidas: [
      { id: 'curso', texto: 'Estudar e atender exóticos', consequencia: 'Custa o curso; a clínica vira a única da região.', custo: 2500, efeito: { clientela: 4, fama: 4 } },
      { id: 'encaminhar', texto: 'Encaminhar para a capital', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'castracao', titulo: 'A castração em mutirão', texto: 'Uma ONG quer castrar cem gatos de rua e procura clínica com preço de custo.', saidas: [
      { id: 'aceitar', texto: 'Fazer o mutirão', consequencia: 'Quase não rende; a cidade fala bem da clínica por anos.', efeito: { caixa: -500, fama: 6, feliz: 3 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'ultrassom', titulo: 'O ultrassom', texto: 'Os exames de imagem vão todos para um laboratório da capital e demoram uma semana.', saidas: [
      { id: 'comprar', texto: 'Comprar o ultrassom', consequencia: 'Custa bastante; o diagnóstico sai na hora e o exame é cobrado.', custo: 9000, efeito: { clientela: 6, caixa: 2500 } },
      { id: 'nao', texto: 'Seguir mandando para fora', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'eutanasia', titulo: 'A decisão da família', texto: 'Um cachorro velho, muito doente, e uma família que não consegue decidir.', saidas: [
      { id: 'acompanhar', texto: 'Explicar com calma e acompanhar a família', consequencia: 'Uma tarde inteira; a família volta com o próximo bicho.', efeito: { fieis: 3, estresse: 4 } },
      { id: 'tratar', texto: 'Seguir tratando enquanto pagarem', consequencia: 'Entra dinheiro; você pensa nisso à noite.', efeito: { caixa: 1500, estresse: 5 } }] },
  ],
};

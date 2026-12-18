/**
 * VIDA 57 · fase 5: os assuntos do ano dos doze ramos novos (oito por ramo, a mesma régua dos ramos de antes em
 * `acontecimentos53Negocios` e `acontecimentos53Ramos`). Cada um é do ofício, aparece uma vez por vida e diz o efeito
 * de cada saída antes da escolha. São outros assuntos que não os da mesa do dono (`v57/empresa/casosRamo57`).
 * `desde`: o ano em que o assunto passa a existir.
 */
import type { SitRamo53 } from './acontecimentos53Negocios';

type Ef = NonNullable<SitRamo53['saidas'][number]['efeito']>;
type Sai = [id: string, texto: string, consequencia: string, efeito: Ef, custo?: number];
const S = (id: string, titulo: string, texto: string, saidas: Sai[], desde?: number): SitRamo53 =>
  ({ id, titulo, texto, ...(desde ? { desde } : {}), saidas: saidas.map(([sid, t, consequencia, efeito, custo]) => ({ id: sid, texto: t, consequencia, efeito, ...(custo ? { custo } : {}) })) });

export const RAMOS57_MAIS: Record<string, SitRamo53[]> = {
  transportadora: [
    S('balanca', 'A balança na estrada', 'O cliente quer mandar mais carga do que o caminhão pode levar. Há balança no caminho, e a multa é de quem transporta.', [
      ['recusar', 'Levar só o peso permitido', 'O cliente reclama; nada de multa nem de eixo quebrado.', { fama: 2, clientela: -2 }],
      ['levar', 'Levar o excesso', 'Rende mais nesta viagem; se a balança estiver aberta, a multa é sua.', { caixa: 1500, estresse: 4 }]]),
    S('volta_vazia', 'A volta vazia', 'O frete de ida paga bem. A volta, quase sempre, é com a carroceria vazia.', [
      ['agenciador', 'Pagar um agenciador de carga para a volta', 'Custa uma comissão; o caminhão volta rendendo.', { caixa: 2500, clientela: 3 }, 600],
      ['esperar', 'Esperar carga no posto, um ou dois dias', 'Sem comissão; o caminhão fica parado e o motorista, longe de casa.', { caixa: 800, estresse: 5 }]]),
    S('porto', 'A fila do porto', 'Três dias de fila para descarregar. O cliente não paga a estadia, e o motorista dorme na cabine.', [
      ['cobrar', 'Cobrar a estadia do cliente', 'A lei dá o direito; o cliente pode procurar outro transportador.', { caixa: 1800, clientela: -3 }],
      ['absorver', 'Absorver desta vez', 'Perde os três dias; o cliente fica.', { caixa: -1500, fama: 2 }]]),
    S('rastreador', 'O rastreador', 'A seguradora só renova a apólice da carga com rastreador em todos os veículos.', [
      ['instalar', 'Instalar em toda a frota', 'Custa a instalação e a mensalidade; a apólice renova e o cliente grande confia.', { fama: 4, clientela: 3 }, 4000],
      ['sem', 'Rodar sem seguro de carga', 'Economiza agora; um roubo sai inteiro do seu bolso.', { estresse: 6 }]], 1998),
    S('motorista_bom', 'O motorista que conhece a serra', 'O seu melhor motorista recebeu proposta de uma transportadora grande: carteira assinada e caminhão novo.', [
      ['cobrir', 'Cobrir a proposta', 'A folha sobe; ele fica, e as entregas difíceis continuam saindo.', { fama: 2 }, 3000],
      ['deixar', 'Deixar ir', 'Sem custo; a rota da serra passa a atrasar.', { clientela: -4, estresse: 3 }]]),
    S('pneus', 'Os pneus', 'Os pneus de dois veículos estão no limite. Trocar todos de uma vez pesa; recapar é mais barato e dura menos.', [
      ['novos', 'Comprar pneus novos', 'Custa caro agora; rodam o dobro.', { fama: 1 }, 7000],
      ['recapar', 'Recapar', 'Custa menos da metade; a chance de estourar na estrada é maior.', { estresse: 3 }, 2800]]),
    S('contrato_fixo', 'O contrato fixo', 'Uma indústria da região oferece contrato de um ano: carga toda semana, preço abaixo do frete avulso.', [
      ['fechar', 'Fechar o contrato', 'O caminhão nunca fica parado; cada viagem rende menos.', { clientela: 9, caixa: -1500 }],
      ['avulso', 'Ficar no frete avulso', 'Meses bons pagam mais; meses ruins não pagam a parcela.', { estresse: 4 }]]),
    S('acidente_leve', 'A batida na marginal', 'Um veículo da firma bateu num carro de passeio. Ninguém se feriu. O motorista jura que o outro avançou.', [
      ['seguro', 'Acionar o seguro', 'Paga a franquia; o prêmio do ano que vem sobe.', { fama: 1 }, 2500],
      ['acordo', 'Acertar direto com o dono do carro', 'Resolve na hora, em dinheiro; sem registro, a palavra dele pode mudar.', { caixa: -1800, estresse: 3 }]])
  ],
  empresa_onibus: [
    S('linha', 'A linha que não se paga', 'Uma das linhas roda meio vazia fora do horário de pico. Cortar viagens economiza diesel e deixa gente esperando.', [
      ['cortar', 'Cortar as viagens do meio do dia', 'O custo cai; quem depende do horário reclama.', { caixa: 2500, fama: -4 }],
      ['manter', 'Manter todas', 'O passageiro confia no horário; o prejuízo da linha continua.', { fama: 3, caixa: -1500 }]]),
    S('escolar', 'O transporte escolar', 'A prefeitura procura quem leve os alunos da zona rural. Paga pouco, paga atrasado e paga o ano inteiro.', [
      ['pegar', 'Pegar o contrato', 'Receita certa o ano todo; o dinheiro chega com meses de atraso.', { clientela: 8, estresse: 4 }],
      ['nao', 'Não entrar', 'Nada muda.', {}]]),
    S('ar', 'O ar-condicionado', 'Os passageiros reclamam do calor. A concorrente pôs ar-condicionado em metade da frota.', [
      ['por', 'Instalar nos veículos', 'Custa caro e gasta mais combustível; o passageiro volta.', { clientela: 6, fama: 4 }, 9000],
      ['janela', 'Ficar com a janela aberta', 'Sem custo; no verão, perde passageiro.', { clientela: -4 }]], 1995),
    S('assalto', 'O assalto no ônibus', 'Dois assaltos na mesma linha em um mês. O motorista pede para trocar de horário, e os passageiros, para mudar o ponto final.', [
      ['camera', 'Pôr câmeras e mudar o itinerário à noite', 'Custa a instalação; a linha fica mais longa e mais segura.', { fama: 4 }, 3500],
      ['policia', 'Pedir policiamento e seguir igual', 'Sem custo; depende de a polícia aparecer.', { estresse: 5, clientela: -2 }]]),
    S('tarifa', 'O reajuste da tarifa', 'O diesel e os salários subiram. A tarifa é a mesma há dois anos, e quem autoriza o aumento é a prefeitura.', [
      ['pedir', 'Pedir o reajuste com a planilha na mão', 'Pode sair; o seu nome vai para o jornal como quem aumentou a passagem.', { caixa: 4000, fama: -4 }],
      ['segurar', 'Segurar mais um ano', 'O passageiro agradece; a conta do ano fecha no limite.', { fama: 3, caixa: -3000 }]]),
    S('turismo', 'A excursão', 'Um grupo de romeiros quer fretar dois ônibus para uma viagem de três dias, no fim de semana em que a linha mais enche.', [
      ['fretar', 'Fretar e reforçar a linha com os reservas', 'O frete paga bem; se um reserva quebrar, a linha falha.', { caixa: 4500, estresse: 4 }],
      ['recusar', 'Recusar', 'A linha roda inteira; o frete vai para outra empresa.', { fama: 1 }]]),
    S('cobrador', 'O fim do cobrador', 'A bilhetagem eletrônica permite rodar sem cobrador. São pessoas que estão na casa há anos.', [
      ['tirar', 'Tirar os cobradores', 'A folha cai muito; o motorista passa a fazer dois serviços.', { caixa: 5000, fama: -5, estresse: 3 }],
      ['manter', 'Manter, mudando de função aos poucos', 'Custa o treinamento, e a economia é menor; ninguém vai para a rua.', { fama: 4 }, 1500]], 2005),
    S('quebra', 'O ônibus quebrou com passageiros', 'Um veículo quebrou no meio da estrada, com cinquenta pessoas dentro e chuva.', [
      ['socorro', 'Mandar outro ônibus e devolver a passagem', 'Custa a viagem e o guincho; os passageiros lembram de como foram tratados.', { fama: 4 }, 2000],
      ['esperar', 'Mandar o mecânico e pedir que esperem', 'Sai mais barato; a espera de quatro horas vai parar no rádio.', { fama: -6 }, 600]])
  ],
  padaria: [
    S('madrugada', 'O forno das quatro da manhã', 'O padeiro que abre a madrugada avisou que não aguenta mais o horário. Sem ele, o pão das seis não sai.', [
      ['revezar', 'Contratar um segundo padeiro e revezar', 'A folha sobe; o pão sai, e ninguém adoece.', { fama: 2 }, 3000],
      ['voce', 'Assumir você a madrugada', 'Sem custo em dinheiro; o seu sono vai junto.', { estresse: 8 }]]),
    S('farinha', 'A farinha subiu', 'O trigo disparou. O pão é o produto que o freguês sabe o preço de cor.', [
      ['repassar', 'Subir o preço do pão', 'A margem volta; o freguês reclama no balcão.', { caixa: 2000, clientela: -4 }],
      ['segurar', 'Segurar o pão e ganhar no resto', 'O pão vira chamariz; a margem do mês aperta.', { clientela: 3, caixa: -1500 }]]),
    S('sobra', 'O pão que sobra', 'Toda noite sobra pão. Jogar fora dói; vender no dia seguinte, o freguês percebe.', [
      ['doar', 'Doar para a creche do bairro', 'Nada entra; o bairro fica sabendo.', { fama: 5 }],
      ['torrada', 'Transformar em torrada e farinha de rosca', 'Vira produto; dá trabalho todo dia.', { caixa: 1200, estresse: 2 }]]),
    S('cafe', 'As mesas de café', 'Sobra espaço na frente do balcão. Meia dúzia de mesas viraria um café da manhã.', [
      ['mesas', 'Pôr as mesas e servir café', 'Custa mobília e uma pessoa a mais; o tíquete de cada freguês dobra.', { clientela: 6, caixa: 1500 }, 6000],
      ['balcao', 'Ficar só no balcão', 'Nada muda.', {}]]),
    S('encomenda', 'A encomenda de mil salgados', 'Uma empresa quer mil salgados para sexta. O forno é o mesmo que faz o pão.', [
      ['aceitar', 'Aceitar e virar a noite', 'Entra um bom dinheiro; o pão da manhã pode atrasar.', { caixa: 3000, estresse: 5 }],
      ['recusar', 'Recusar', 'O pão sai na hora; a encomenda vai para a concorrente.', { fama: 1 }]]),
    S('rede', 'A padaria de rede', 'Abriu a duas quadras uma padaria de rede, com estacionamento e pão a preço de promoção.', [
      ['qualidade', 'Apostar no pão melhor e no nome do freguês', 'Não se ganha no preço; ganha-se em quem volta.', { fama: 4, clientela: -2 }],
      ['preco', 'Acompanhar a promoção', 'Segura o movimento; a margem some.', { caixa: -2500, clientela: 2 }]]),
    S('gas', 'O forno a gás ou a lenha', 'O forno velho gasta demais. O novo, elétrico, custa caro e assa igual todo dia.', [
      ['trocar', 'Trocar o forno', 'Custa caro agora; a conta de energia cai e o pão sai mais regular.', { fama: 3, caixa: 800 }, 12000],
      ['consertar', 'Consertar o velho', 'Custa pouco; continua gastando e falhando.', { estresse: 3 }, 1500]]),
    S('domingo', 'Abrir no domingo', 'O domingo de manhã é o melhor movimento da semana, e o único dia em que a família está em casa.', [
      ['abrir', 'Abrir todo domingo', 'O caixa do mês cresce; a folga acaba.', { caixa: 2500, estresse: 6, feliz: -3 }],
      ['fechar', 'Fechar aos domingos', 'Perde o melhor dia; ganha o dia.', { feliz: 4, clientela: -2 }]])
  ],
  mercado: [
    S('atacarejo', 'O atacado que vende ao público', 'Abriu um atacado na entrada da cidade. O freguês faz a compra do mês lá e só completa no seu mercado.', [
      ['frescos', 'Virar referência em carne, pão e verdura', 'Perde a compra do mês; ganha a de todo dia.', { fama: 4, clientela: 2 }, 4000],
      ['preco', 'Brigar no preço dos básicos', 'Segura parte da compra grande; a margem encolhe.', { caixa: -2500, clientela: 3 }]]),
    S('quebra', 'A quebra da verdura', 'Um quinto da verdura vai para o lixo toda semana. Comprar menos é faltar no sábado.', [
      ['produtor', 'Comprar direto do produtor, três vezes por semana', 'Dá trabalho; a verdura chega fresca e sobra menos.', { caixa: 1500, fama: 2, estresse: 3 }],
      ['promocao', 'Fazer promoção do que vai vencer', 'Recupera parte; o freguês passa a esperar a promoção.', { caixa: 600 }]]),
    S('acougue', 'O açougueiro', 'O açougueiro é o motivo de metade da freguesia. Quer sociedade no balcão de carne.', [
      ['parceria', 'Dar uma parte do resultado do açougue', 'Você divide a melhor seção; ele fica e cuida como dono.', { fama: 3, caixa: -1200 }],
      ['salario', 'Oferecer só aumento', 'Custa menos; ele pode ir para o concorrente.', { estresse: 4 }, 1500]]),
    S('entrega', 'A entrega em casa', 'Os mais velhos do bairro pedem pelo telefone. Entregar custa um funcionário e uma moto.', [
      ['entregar', 'Montar a entrega', 'Custa um salário e a moto; o freguês antigo não troca de mercado.', { clientela: 5, fama: 3 }, 5000],
      ['nao', 'Só balcão', 'Nada muda.', {}]]),
    S('energia', 'A conta de luz das geladeiras', 'As câmaras e os balcões refrigerados são velhos. A conta de luz passou do aluguel.', [
      ['trocar', 'Trocar os equipamentos', 'Custa caro agora; a conta cai pela metade.', { caixa: 1500 }, 14000],
      ['manter', 'Manter e torcer', 'Sem custo; uma quebra no verão perde a carne toda.', { estresse: 4 }]]),
    S('caixa_rapido', 'A fila do sábado', 'Sábado de manhã a fila dá a volta na gôndola. Há quem largue o carrinho e vá embora.', [
      ['caixa', 'Abrir mais um caixa nos fins de semana', 'Custa um salário de fim de semana; a fila anda.', { clientela: 4, fama: 2 }, 2500],
      ['igual', 'Deixar como está', 'Sem custo; alguns não voltam.', { clientela: -3 }]]),
    S('marca_propria', 'O arroz com o seu nome', 'Um beneficiador oferece empacotar arroz e feijão com a marca do mercado, mais baratos que os de marca.', [
      ['lancar', 'Lançar a marca própria', 'Custa o primeiro lote; a margem é melhor, e se a qualidade falhar, o nome na embalagem é o seu.', { caixa: 2000, fama: 1 }, 3000],
      ['nao', 'Vender só as marcas conhecidas', 'Nada muda.', {}]]),
    S('funcionario_furto', 'A sacola que saiu sem passar', 'Uma operadora de caixa deixou a compra da cunhada passar sem registrar. Está na casa há oito anos.', [
      ['conversa', 'Conversar e dar uma segunda chance', 'Ela fica; se os outros souberem, a regra enfraquece.', { fama: 1, estresse: 3 }],
      ['demitir', 'Demitir', 'Custa a rescisão; a regra fica clara, e a equipe sente a falta e o exemplo.', { fama: -1 }, 2500]])
  ],
  farmacia: [
    S('rede', 'A rede na esquina', 'Uma rede de farmácias abriu na esquina, com desconto em tudo e cartão de fidelidade.', [
      ['atendimento', 'Ganhar no atendimento: medir pressão, entregar, conhecer o cliente', 'Custa o aparelho e a moto da entrega; não se ganha no preço, e o cliente idoso fica.', { fama: 5, clientela: 1 }, 1500],
      ['desconto', 'Dar os mesmos descontos', 'Segura o movimento; quase não sobra margem.', { caixa: -3000, clientela: 3 }]]),
    S('receita', 'O remédio sem receita', 'Um cliente antigo pede, mais uma vez, um remédio controlado sem a receita. Diz que o médico está viajando.', [
      ['negar', 'Negar', 'O cliente se ofende; a farmácia não corre risco.', { fama: 1, clientela: -1 }],
      ['vender', 'Vender', 'O cliente agradece; se houver fiscalização, a multa é pesada e o farmacêutico responde.', { caixa: 300, estresse: 6 }]]),
    S('generico', 'O genérico', 'O laboratório do genérico dá margem maior. O cliente pede o de marca que o médico receitou.', [
      ['oferecer', 'Oferecer o genérico, explicando', 'O cliente economiza e a margem melhora; alguns desconfiam.', { caixa: 1800, fama: 1 }],
      ['marca', 'Entregar o que foi pedido', 'Nada muda.', {}]], 1999),
    S('plantao', 'O plantão', 'O sindicato das farmácias organiza o plantão noturno. A sua vez é uma semana por mês.', [
      ['fazer', 'Fazer o plantão', 'Vende pouco e cansa; a cidade sabe que pode contar.', { fama: 4, estresse: 5 }],
      ['pagar', 'Pagar outra farmácia para cobrir', 'Custa uma taxa; a noite é sua.', { feliz: 2 }, 1200]]),
    S('vacina', 'A sala de vacina', 'A lei passou a permitir que a farmácia aplique vacinas. A sala exige obra, geladeira própria e treinamento.', [
      ['montar', 'Montar a sala', 'Custa a obra; traz cliente novo todo outono.', { clientela: 6, fama: 3 }, 9000],
      ['nao', 'Não entrar nisso', 'Nada muda.', {}]], 2018),
    S('validade', 'O estoque que vence', 'Uma prateleira inteira vence em dois meses. O distribuidor não aceita de volta.', [
      ['promocao', 'Vender com desconto, avisando a validade', 'Recupera uma parte; o cliente agradece o aviso.', { caixa: 1200, fama: 1 }],
      ['descartar', 'Descartar do jeito certo', 'Perde tudo; não corre risco nenhum.', { caixa: -2500 }]]),
    S('convenio', 'O convênio da fábrica', 'A fábrica da cidade quer convênio: os funcionários compram e ela desconta na folha, pagando em sessenta dias.', [
      ['fechar', 'Fechar o convênio', 'Muitos clientes novos; o dinheiro demora dois meses.', { clientela: 8, caixa: -2000 }],
      ['nao', 'Só à vista', 'Nada muda.', {}]]),
    S('aplicacao', 'A injeção que deu reação', 'Um cliente teve reação depois de uma aplicação feita na farmácia. Está bem. A família quer saber quem aplicou.', [
      ['acompanhar', 'Ir à casa do cliente e acompanhar', 'Custa tempo; a família vê que a farmácia não se escondeu.', { fama: 3, estresse: 3 }],
      ['protocolo', 'Responder com o registro da aplicação', 'Está tudo certo no papel; a família esperava outra coisa.', { fama: -3 }]])
  ],
  posto: [
    S('preco', 'A guerra de centavos', 'O posto da frente baixou o preço em alguns centavos. A fila mudou de lado na mesma tarde.', [
      ['acompanhar', 'Acompanhar', 'A fila volta; a margem do mês some.', { caixa: -3000, clientela: 3 }],
      ['manter', 'Manter o preço e a qualidade', 'Perde quem só olha a placa; fica quem confia.', { clientela: -4, fama: 2 }]]),
    S('falta', 'Faltou combustível na cidade', 'Os caminhões-tanque não chegaram. Você tem estoque para dois dias, e a fila já dobra a esquina.', [
      ['limite', 'Limitar por carro e manter o preço', 'Todo mundo abastece um pouco; ninguém esquece.', { fama: 6 }],
      ['subir', 'Subir o preço', 'O caixa de dois dias vale um mês; a cidade lembra por anos.', { caixa: 6000, fama: -8 }]]),
    S('lavagem', 'O lava-rápido', 'Um rapaz propõe montar um lava-rápido no canto do pátio, pagando aluguel.', [
      ['alugar', 'Alugar o espaço', 'Entra um aluguel todo mês; o pátio fica mais apertado.', { caixa: 1500, clientela: 2 }],
      ['nao', 'Manter o pátio livre', 'Nada muda.', {}]]),
    S('noite', 'O turno da madrugada', 'A madrugada vende pouco e já teve dois assaltos. Fechar à noite perde os caminhoneiros.', [
      ['fechar', 'Fechar da meia-noite às cinco', 'Perde a venda da madrugada; ninguém corre risco.', { caixa: -1500, feliz: 2 }],
      ['aberto', 'Manter aberto, com vigilante', 'Custa o vigilante; o posto continua sendo o da estrada.', { fama: 2 }, 2500]]),
    S('tanque', 'O tanque antigo', 'A vistoria ambiental quer teste de vazamento nos tanques, que têm mais de vinte anos.', [
      ['trocar', 'Trocar os tanques', 'Custa muito e fecha o posto por semanas; resolve por décadas.', { fama: 3 }, 20000],
      ['teste', 'Fazer só o teste', 'Custa pouco; se acusar vazamento, a obra vem de qualquer jeito, com multa.', { estresse: 5 }, 2000]], 2000),
    S('frota', 'A frota da prefeitura', 'A prefeitura quer abastecer a frota no seu posto, com pagamento em noventa dias.', [
      ['aceitar', 'Aceitar', 'Volume garantido; o dinheiro demora, e às vezes atrasa mais.', { clientela: 8, caixa: -2500 }],
      ['nao', 'Só à vista', 'Nada muda.', {}]]),
    S('cartao', 'A taxa do cartão', 'Quase ninguém paga mais em dinheiro. A taxa do cartão é maior que a sua margem no litro.', [
      ['desconto', 'Dar desconto para quem paga em dinheiro', 'A margem respira; a fila anda mais devagar.', { caixa: 1800, clientela: -1 }],
      ['igual', 'Cobrar igual', 'Sem atrito; a taxa continua comendo o lucro.', { caixa: -1200 }]], 2005),
    S('frentista_velho', 'O frentista de vinte anos de casa', 'O frentista mais antigo já não aguenta doze horas em pé. Todo cliente pergunta por ele.', [
      ['caixa', 'Passar para o caixa da loja', 'Ele fica na casa, sentado; a pista perde o rosto conhecido.', { fama: 3 }],
      ['aposentar', 'Combinar a saída com um acerto generoso', 'Custa o acerto; ele sai bem.', { fama: 1 }, 5000]])
  ],
  bar: [
    S('barulho', 'A música e a vizinhança', 'A música ao vivo enche a casa na sexta. O prédio ao lado ligou para a fiscalização.', [
      ['acustica', 'Fazer o tratamento acústico', 'Custa a obra; a música continua.', { fama: 3 }, 8000],
      ['hora', 'Parar a música às dez', 'Sem custo; a casa esvazia mais cedo.', { clientela: -4 }]]),
    S('conta', 'A conta pendurada', 'Um freguês de todos os dias deve o equivalente a dois meses de consumo. É também quem traz a turma.', [
      ['cobrar', 'Cobrar e suspender até pagar', 'Recebe uma parte; a turma dele pode ir junto.', { caixa: 1500, clientela: -4 }],
      ['parcelar', 'Combinar parcelas e seguir servindo', 'Recebe devagar; a mesa continua cheia.', { caixa: 500, fama: 1 }]]),
    S('briga', 'A briga no salão', 'Dois fregueses brigaram, cadeira voou, alguém chamou a polícia. Sábado que vem, os dois vão querer voltar.', [
      ['proibir', 'Proibir a entrada dos dois', 'Perde dois bons pagadores; as outras mesas respiram.', { fama: 3, clientela: -1 }],
      ['conversar', 'Conversar e deixar voltar', 'Ninguém se ofende; pode acontecer de novo.', { estresse: 4 }]]),
    S('petisco', 'O petisco da casa', 'A cozinheira inventou um petisco que os fregueses pedem pelo nome. Ela quer pôr no cardápio com o nome dela.', [
      ['nome', 'Pôr no cardápio com o nome dela', 'Ela fica orgulhosa e na casa; se sair, o prato sai junto.', { clientela: 5, fama: 3 }],
      ['casa', 'Pôr como prato da casa', 'O prato é do bar; ela engole seco.', { clientela: 4, estresse: 2 }]]),
    S('menor', 'O documento', 'Um grupo de rapazes pede cerveja. Dois parecem ter menos de dezoito.', [
      ['pedir', 'Pedir o documento de todos', 'A mesa vai embora; o bar não corre risco.', { fama: 1, caixa: -200 }],
      ['servir', 'Servir', 'A mesa consome bem; se houver fiscalização, é multa e porta fechada.', { caixa: 400, estresse: 6 }]]),
    S('jogo', 'O jogo no telão', 'Dia de decisão. Um telão encheria a casa, e a transmissão em lugar público tem taxa.', [
      ['telao', 'Alugar o telão e pagar a taxa', 'Casa cheia numa noite; trabalho até de madrugada.', { caixa: 2500, clientela: 3, estresse: 4 }, 1200],
      ['normal', 'Noite normal', 'Nada muda.', {}]]),
    S('cervejaria', 'A exclusividade da cervejaria', 'Uma cervejaria oferece mesas, geladeiras e um dinheiro adiantado em troca de vender só as marcas dela.', [
      ['assinar', 'Assinar', 'Entra dinheiro e equipamento; o freguês que pedia outra marca reclama.', { caixa: 5000, clientela: -2 }],
      ['livre', 'Continuar vendendo de todas', 'Sem dinheiro adiantado; o balcão é seu.', { fama: 2 }]]),
    S('saideira', 'A saideira do dono', 'Fechar o bar com os fregueses virou hábito. Em casa, reclamam da hora e do estado em que você chega.', [
      ['parar', 'Parar de beber no serviço', 'Os fregueses estranham; a casa agradece.', { feliz: 3, clientela: -1 }],
      ['seguir', 'É parte do ofício', 'O balcão gosta; o corpo e a casa cobram.', { clientela: 1, estresse: 5, feliz: -3 }]])
  ],
  pet_shop: [
    S('tosa', 'O corte que deu errado', 'Um cachorro saiu da tosa com um machucado. O tutor publicou a foto.', [
      ['assumir', 'Pagar o veterinário e pedir desculpas em público', 'Custa a consulta; a resposta fica embaixo da foto.', { fama: 2 }, 600],
      ['negar', 'Dizer que o bicho já chegou assim', 'Sem custo; a foto continua circulando.', { fama: -6 }]], 2010),
    S('racao', 'A ração pela internet', 'O cliente olha o preço da ração no celular diante do balcão. Na internet é mais barato, com entrega.', [
      ['assinatura', 'Criar a entrega programada, todo mês', 'A margem é menor; o cliente para de procurar.', { clientela: 5, caixa: -800 }],
      ['servico', 'Ganhar no banho, na tosa e na conversa', 'Perde a venda da ração; ganha em quem vem toda semana.', { fama: 3 }]], 2012),
    S('filhote', 'Vender filhotes', 'Um criador oferece filhotes para a vitrine. Vendem muito. Há criadores e criadores.', [
      ['adocao', 'Fazer feira de adoção com um abrigo', 'Não se ganha na venda; a loja enche e o nome sobe.', { fama: 6, clientela: 3 }],
      ['vender', 'Vender os filhotes', 'Dá dinheiro; se a origem for ruim, a queixa vem para a loja.', { caixa: 3000, estresse: 4 }]]),
    S('hotel', 'O hotelzinho', 'Nas férias, os clientes perguntam se a loja fica com o bicho. Há um quarto vazio nos fundos.', [
      ['abrir', 'Montar o hotel', 'Custa a adaptação e alguém à noite; enche em dezembro e julho.', { caixa: 2500, clientela: 4 }, 6000],
      ['nao', 'Não ficar com bicho de ninguém', 'Nada muda.', {}]]),
    S('fuga', 'O gato que fugiu', 'Um gato escapou da caixa na hora do banho e sumiu pelo telhado. A dona chega em uma hora.', [
      ['procurar', 'Fechar a loja e procurar com a equipe toda', 'Perde a tarde; mostra o que a loja faz quando erra.', { fama: 3, caixa: -500, estresse: 5 }],
      ['avisar', 'Ligar para a dona e esperar', 'A loja não fecha; a dona não esquece.', { fama: -4 }]]),
    S('veterinario', 'O veterinário parceiro', 'Um veterinário recém-formado quer atender dentro da loja, dividindo o que cobrar.', [
      ['parceria', 'Ceder a sala', 'Custa adaptar a sala; a loja vira lugar de resolver tudo, e a sala deixa de ser estoque.', { clientela: 6, fama: 3 }, 2500],
      ['nao', 'Indicar a clínica da outra rua', 'Nada muda.', {}]]),
    S('produto', 'O xampu que dá alergia', 'Três bichos voltaram com alergia na mesma semana. O xampu novo é mais barato que o antigo.', [
      ['voltar', 'Voltar ao antigo e avisar os tutores', 'Custa mais por banho; os tutores confiam.', { fama: 3, caixa: -800 }],
      ['testar', 'Continuar e ver se foi coincidência', 'Economiza; se não for coincidência, a fama vai junto.', { estresse: 4 }]]),
    S('banhista', 'A banhista que os bichos conhecem', 'A melhor banhista vai abrir um atendimento em casa. Metade dos clientes pede por ela.', [
      ['comissao', 'Oferecer comissão por bicho', 'Ela ganha mais e fica; a margem do banho cai.', { fama: 2, caixa: -1000 }],
      ['deixar', 'Deixar ir', 'Sem custo; parte dos clientes vai com ela.', { clientela: -5 }]])
  ],
  autoescola: [
    S('reprovacao', 'A turma que reprovou', 'Oito de dez alunos reprovaram no exame de rua. Os pais dizem que as aulas foram poucas.', [
      ['reforco', 'Dar aulas de reforço sem cobrar', 'Custa combustível e hora de instrutor; os alunos passam e indicam.', { fama: 5 }, 2500],
      ['regra', 'Cobrar as aulas extras, como está no contrato', 'Entra dinheiro; a fama de reprovar fica.', { caixa: 1500, fama: -4 }]]),
    S('facilitar', 'O pedido para facilitar', 'Um aluno oferece dinheiro para "garantir" a aprovação. Diz que em outra autoescola é assim.', [
      ['negar', 'Negar e mandar treinar', 'Perde o aluno; o registro da escola não corre risco.', { fama: 2, clientela: -1 }],
      ['aceitar', 'Aceitar', 'Entra dinheiro fácil; se vier à tona, é o fim do credenciamento.', { caixa: 2000, estresse: 8 }]]),
    S('carro', 'O carro de aula', 'Os carros de aula estão velhos. O aluno aprende num e faz a prova em outro, mais novo.', [
      ['trocar', 'Trocar a frota', 'Custa caro; a aprovação sobe.', { fama: 4, clientela: 3 }, 15000],
      ['manter', 'Manter enquanto andarem', 'Sem custo; a oficina leva um pouco todo mês.', { caixa: -800 }]]),
    S('instrutor', 'O instrutor que grita', 'Três alunas trocaram de horário para não ter aula com o mesmo instrutor. Ele é o que mais aprova.', [
      ['conversar', 'Conversar e acompanhar as aulas dele', 'Dá trabalho; ou ele muda, ou você fica sabendo.', { fama: 2, estresse: 3 }],
      ['demitir', 'Demitir', 'Custa a rescisão; as alunas voltam.', { fama: 3 }, 3500]]),
    S('simulador', 'O simulador obrigatório', 'A regra nova exige aulas em simulador. O aparelho custa quase um carro.', [
      ['comprar', 'Comprar o simulador', 'Custa caro; a escola fica em dia e passa a atender alunos de outras.', { clientela: 4 }, 18000],
      ['alugar', 'Mandar os alunos para o simulador de outra escola', 'Custa por aluno; o aluno conhece a concorrente.', { caixa: -1200, clientela: -2 }]], 2014),
    S('moto', 'As aulas de moto', 'Metade de quem procura a escola quer carteira de moto. A escola só tem carro.', [
      ['abrir', 'Montar a pista e comprar as motos', 'Custa a pista e as motos; abre a outra metade da clientela.', { clientela: 8 }, 10000],
      ['nao', 'Ficar só no carro', 'Nada muda.', {}]]),
    S('medo', 'A aluna que tem medo', 'Uma senhora de sessenta anos quer aprender a dirigir e trava toda vez que entra no carro.', [
      ['paciencia', 'Montar um pacote de aulas no ritmo dela', 'Rende pouco por hora; ela conta para as amigas.', { fama: 4, clientela: 2 }],
      ['normal', 'Tratar como qualquer aluno', 'Sem prejuízo; ela desiste na quarta aula.', { fama: -1 }]]),
    S('acidente_aula', 'A batida na aula', 'Um aluno bateu o carro da escola num poste, com o instrutor ao lado. Ninguém se feriu.', [
      ['seguro', 'Acionar o seguro e não cobrar do aluno', 'Paga a franquia; o aluno volta a ter aula.', { fama: 3 }, 2000],
      ['cobrar', 'Cobrar o conserto do aluno', 'Não gasta; o aluno larga o curso e conta a história.', { fama: -4 }]])
  ],
  agencia_viagens: [
    S('cancelou', 'A companhia cancelou o voo', 'A companhia aérea cancelou o voo de um grupo seu na véspera. Os clientes ligam para você, e não para ela.', [
      ['resolver', 'Passar a noite remarcando um por um', 'Custa a noite e algumas diferenças de tarifa; é por isso que compram com agência.', { fama: 6, estresse: 5 }, 1500],
      ['companhia', 'Mandar procurar a companhia', 'Sem custo; os clientes passam a comprar direto.', { fama: -6, clientela: -3 }]]),
    S('pacote', 'O pacote que não fechou', 'Você reservou quarenta lugares para uma excursão e vendeu vinte e cinco. Faltam dez dias.', [
      ['promocao', 'Vender o resto a preço de custo', 'Não se ganha nada nos últimos; a viagem sai cheia.', { caixa: -800, clientela: 3 }],
      ['cancelar', 'Cancelar e devolver', 'Perde o sinal do hotel; vinte e cinco pessoas ficam sem viagem.', { caixa: -2500, fama: -4 }]]),
    S('lua_de_mel', 'A lua de mel', 'Um casal quer a viagem da vida com o dinheiro que não tem. Dá para montar algo bonito pela metade.', [
      ['montar', 'Montar o roteiro que cabe no bolso', 'Rende pouco; eles voltam nas bodas e mandam os padrinhos.', { fama: 4, clientela: 2 }],
      ['caro', 'Vender o pacote caro, parcelado', 'Rende bem agora; a dívida fica com o seu nome na lembrança.', { caixa: 2000, fama: -2 }]]),
    S('guia', 'O guia que não apareceu', 'O guia contratado no destino não apareceu no aeroporto. O grupo está lá, com as malas.', [
      ['ir', 'Resolver por telefone e pagar outro guia', 'Custa o dobro; o grupo nem percebe o tamanho do problema.', { fama: 3 }, 2000],
      ['desculpa', 'Pedir desculpas e reembolsar o passeio', 'Custa o passeio; o grupo fica um dia parado.', { fama: -3 }, 1200]]),
    S('empresa', 'A conta da empresa', 'Uma empresa quer que você cuide de todas as viagens dos funcionários. Paga em sessenta dias e pede atendimento a qualquer hora.', [
      ['pegar', 'Pegar a conta', 'Volume o ano todo; o telefone toca de madrugada.', { clientela: 8, estresse: 5 }],
      ['nao', 'Ficar no turismo', 'Nada muda.', {}]]),
    S('destino', 'O destino da moda', 'Todo mundo pergunta pelo mesmo lugar, que você nunca vendeu e não conhece.', [
      ['conhecer', 'Ir conhecer antes de vender', 'Custa a viagem; você passa a vender sabendo o que diz.', { fama: 4, clientela: 4 }, 5000],
      ['catalogo', 'Vender pelo catálogo da operadora', 'Sem custo; se algo for diferente do folheto, você não sabia.', { clientela: 3, estresse: 3 }]]),
    S('passaporte', 'O documento vencido', 'Um cliente descobriu no balcão do aeroporto que o documento venceu. Diz que a agência devia ter avisado.', [
      ['ajudar', 'Remarcar e ajudar com a papelada', 'Custa a remarcação; ele reconhece que o erro era dele.', { fama: 4 }, 800],
      ['contrato', 'Mostrar o contrato: documento é com o viajante', 'Sem custo; tem razão e perde o cliente.', { fama: -2 }]]),
    S('seguro', 'O seguro que ninguém quer', 'Quase ninguém compra o seguro de viagem. Quando alguém adoece lá fora, a família liga para você.', [
      ['incluir', 'Incluir o seguro em todo pacote', 'O preço sobe um pouco; ninguém mais viaja descoberto.', { fama: 3, clientela: -1 }],
      ['opcional', 'Manter opcional e explicar melhor', 'Vende um pouco mais de seguro; o risco continua.', { caixa: 400 }]])
  ],
  revenda_veiculos: [
    S('troca', 'O carro na troca', 'O cliente quer dar o carro dele na troca por um valor que o carro não vale. Sem a troca, não compra.', [
      ['aceitar', 'Aceitar pelo valor que ele quer', 'Vende um; fica com outro que vai demorar a sair.', { caixa: -1500, clientela: 2 }],
      ['valor', 'Oferecer o valor de mercado', 'Metade desiste; a que fica fecha um negócio limpo.', { fama: 1 }]]),
    S('hodometro', 'A quilometragem', 'O preparador oferece "ajustar" a quilometragem de um veículo rodado. Venderia em uma semana.', [
      ['nao', 'Vender com a quilometragem real', 'Demora mais e sai por menos; ninguém volta para reclamar.', { fama: 3, caixa: -1000 }],
      ['ajustar', 'Ajustar', 'Vende rápido e caro; é crime, e o histórico do veículo guarda a verdade.', { caixa: 3000, estresse: 8 }]]),
    S('consignado', 'O consignado', 'Um senhor quer deixar o carro para vender, sem pressa. Não ocupa capital e ocupa uma vaga.', [
      ['aceitar', 'Aceitar em consignação', 'Comissão sem investir; a vaga fica presa.', { caixa: 1500 }],
      ['comprar', 'Comprar dele abaixo do preço', 'Imobiliza dinheiro; a margem é toda sua.', { caixa: 2500 }, 8000]]),
    S('laudo', 'O laudo de vistoria', 'Os compradores passaram a pedir laudo de procedência. Dois veículos do pátio não passariam.', [
      ['todos', 'Fazer laudo de todos e devolver os dois', 'Custa os laudos e o prejuízo dos dois; o pátio fica limpo.', { fama: 5 }, 4000],
      ['pedido', 'Fazer só quando pedirem', 'Economiza; os dois ficam esperando um comprador distraído.', { estresse: 4 }]], 2005),
    S('anuncio', 'O portal de anúncios', 'Quem compra carro pesquisa primeiro na internet. O portal cobra por anúncio e põe o seu ao lado do concorrente.', [
      ['anunciar', 'Anunciar tudo, com boas fotos', 'Custa a mensalidade; chega gente de outras cidades.', { clientela: 7 }, 2500],
      ['placa', 'Ficar na placa e no boca a boca', 'Sem custo; o movimento encolhe ano a ano.', { clientela: -3 }]], 2003),
    S('vendedor', 'O vendedor que promete demais', 'O seu melhor vendedor fecha negócio prometendo o que a loja não dá: garantia longa, revisão de graça.', [
      ['regra', 'Pôr as promessas no papel e cobrar dele', 'Vende um pouco menos; o cliente não volta bravo.', { fama: 3, clientela: -1 }],
      ['deixar', 'Deixar vender', 'O mês fecha bem; as reclamações chegam depois.', { caixa: 1500, fama: -3 }]]),
    S('leilao', 'O lote do leilão', 'Um leilão de frota oferece dez veículos por um preço muito bom. Não se pode ligar o motor antes do lance.', [
      ['arrematar', 'Arrematar o lote', 'Se metade estiver boa, é o melhor negócio do ano; se não, é oficina.', { caixa: 2000, estresse: 5 }, 9000],
      ['nao', 'Ficar com quem você conhece', 'Nada muda.', {}]]),
    S('multa', 'As multas do antigo dono', 'Um cliente recebeu multas do veículo de antes da compra. A transferência atrasou na sua mão.', [
      ['pagar', 'Pagar as multas e resolver a transferência', 'Custa as multas; o cliente não tem do que reclamar.', { fama: 2 }, 1500],
      ['dono', 'Mandar cobrar o antigo dono', 'Sem custo; o cliente fica entre os dois.', { fama: -4 }]])
  ],
  confeccao: [
    S('uniforme', 'O pedido de uniformes', 'Uma escola quer uniforme para quinhentos alunos até fevereiro. As máquinas dão conta de trezentos.', [
      ['faccao', 'Passar parte para costureiras de fora', 'Entrega tudo; a qualidade do que vem de fora é outra.', { caixa: 3500, estresse: 4 }],
      ['parte', 'Aceitar só os trezentos', 'Entrega bem feito; a escola busca o resto em outro lugar.', { caixa: 2000, fama: 2 }]]),
    S('tecido', 'O tecido veio errado', 'O rolo de tecido chegou num tom diferente da amostra. A coleção já está cortada pela metade.', [
      ['devolver', 'Devolver e atrasar a entrega', 'A cor sai certa; o lojista recebe com duas semanas de atraso.', { fama: 1, caixa: -1200 }],
      ['usar', 'Usar assim mesmo', 'Entrega no prazo; quem conhece percebe os dois tons.', { fama: -3 }]]),
    S('moda', 'O modelo que a novela lançou', 'Uma peça apareceu na televisão e todo lojista quer igual para ontem.', [
      ['correr', 'Parar a linha e fazer a peça', 'Vende tudo se chegar a tempo; se a moda passar, sobra estoque.', { caixa: 3000, estresse: 5 }],
      ['linha', 'Seguir com a coleção planejada', 'Não ganha com a onda; não encalha com ela.', { fama: 1 }]]),
    S('costureira', 'A costureira e a filha doente', 'A sua melhor costureira falta toda semana para levar a filha ao tratamento. A produção sente.', [
      ['casa', 'Mandar máquina e peças para a casa dela', 'Ela produz no horário que pode; você perde o controle do ritmo.', { fama: 3 }, 800],
      ['faltas', 'Descontar as faltas, como manda a regra', 'A conta fecha; ela procura outro emprego.', { fama: -3, clientela: -1 }]]),
    S('marca', 'A etiqueta de outra marca', 'Uma marca conhecida quer que você costure para ela, com a etiqueta dela. Paga pouco por peça e pede muito.', [
      ['aceitar', 'Costurar para a marca', 'As máquinas não param; o nome na roupa não é o seu.', { clientela: 8, caixa: -1000 }],
      ['propria', 'Investir na própria etiqueta', 'Custa a coleção e a etiqueta; vende menos e ganha mais por peça.', { fama: 4 }, 3000]]),
    S('retalho', 'O retalho', 'O corte deixa sacos de retalho por semana. Uma cooperativa de artesãs quer buscar.', [
      ['doar', 'Doar para a cooperativa', 'Nada entra; o lixo some e o bairro fica sabendo.', { fama: 4 }],
      ['vender', 'Vender por quilo', 'Entra um trocado todo mês.', { caixa: 500 }]]),
    S('feira', 'A feira de moda', 'A feira do setor reúne os lojistas do país inteiro. O estande custa o lucro de dois meses.', [
      ['ir', 'Montar o estande', 'Custa caro; um pedido grande paga o ano.', { clientela: 7, fama: 3 }, 7000],
      ['visitar', 'Ir como visitante, com o mostruário na mala', 'Custa só a viagem; quem está de pé no corredor vende menos.', { clientela: 2 }, 1200]]),
    S('fiscal_trabalho', 'O fiscal na oficina', 'O fiscal do trabalho encontrou duas costureiras sem registro, que você chamou para a encomenda grande.', [
      ['registrar', 'Registrar as duas e pagar o atrasado', 'Custa os encargos; as duas ficam, com direitos.', { fama: 3 }, 3500],
      ['dispensar', 'Dispensar as duas e pagar a multa', 'Sai mais barato agora; faltam duas na próxima encomenda.', { fama: -2, clientela: -2 }, 1800]])
  ]
};

/**
 * VIDA 57 · fase 5: os assuntos da mesa do dono que são do ramo. O restaurante discute o cardápio e a vigilância; a
 * loja, o estoque parado e o furto; a transportadora, a rota, a frota e a carga roubada. Quatro por ramo, em doze
 * ramos. Valem para a empresa pequena e a média (a grande tem os assuntos de S.A. em `casosGrande57`), salvo onde dito.
 * Dinheiro em % do faturamento do ano; o efeito de cada resposta está escrito nela.
 */
import { O, type Caso57 } from './caso57';
import type { Faixa57 } from './ramo57';

const PM: Faixa57[] = ['p', 'm'];
const TODAS: Faixa57[] = ['p', 'm', 'g'];

export const CASOS_RAMO57: Caso57[] = [
  /* ------------------------------------------------------------------ comida e bebida */
  { id: 'r57_comida_cardapio', faixa: PM, fam: ['comida'], t: 'O prato que não sai',
    x: k => `Metade do cardápio de ${k.nome} quase não vende, e é para ela que vai boa parte da compra que estraga. A cozinha quer cortar; os clientes antigos pedem justamente esses pratos.`,
    o: [
      O('cortar', 'Cortar o que não vende', 'O desperdício cai (ganha 2% do faturamento). Alguns clientes antigos reclamam.', 'O cardápio ficou com a metade do tamanho. A compra parou de estragar.', { caixa: 2, mov: -2 }),
      O('renovar', 'Trocar por pratos novos', 'Custa 1% em testes. Metade de chance de um prato novo pegar.', 'Um dos pratos novos virou o mais pedido da casa.', { caixa: -1, mov: 4, rep: 2 }, [0.5, 'Os pratos novos saíram tão pouco quanto os antigos.', { caixa: -1 }]),
      O('manter', 'Manter tudo', 'O desperdício continua (1% por ano). Ninguém reclama.', 'O cardápio ficou como sempre foi.', { caixa: -1 })
    ] },
  { id: 'r57_comida_vigilancia', faixa: PM, fam: ['comida'], t: 'A denúncia de comida estragada',
    x: k => `Um cliente passou mal depois de comer em ${k.nome} e denunciou. A vigilância sanitária vem amanhã, e a notícia já corre pelo bairro.`,
    o: [
      O('fechar', 'Fechar dois dias e limpar tudo antes', 'Perde dois dias de venda (1,5%). A inspeção passa.', 'A cozinha foi lavada do teto ao ralo. A inspeção não achou nada.', { caixa: -1.5, rep: 1 }),
      O('abrir', 'Abrir normalmente e receber a inspeção', 'Metade de chance de passar; metade de interdição de uma semana (4% e o nome).', 'A inspeção achou tudo em ordem.', { rep: 1 }, [0.5, 'A inspeção achou alimento fora da temperatura. Uma semana de interdição, com o aviso na porta.', { caixa: -4, rep: -6, mov: -4 }]),
      O('cliente', 'Procurar o cliente e pagar o tratamento', 'Custa 0,5%. O cliente pode retirar a queixa; a inspeção vem de qualquer jeito.', 'O cliente aceitou as desculpas e contou isso a quem perguntou. A inspeção veio e passou com ressalvas.', { caixa: -1, rep: 2 })
    ] },
  { id: 'r57_comida_cozinheiro', faixa: PM, fam: ['comida'], equipe: 1, t: 'Quem cozinha vai abrir o próprio negócio',
    x: k => `A pessoa que faz a comida de ${k.nome} avisou: vai sair para abrir o próprio negócio, a três quadras. As receitas que o cliente conhece saem com ela.`,
    o: [
      O('socio', 'Oferecer uma parte do negócio para ficar', 'Você divide o lucro (2% do faturamento por ano). A cozinha fica.', 'Com uma parte do negócio, ficou. Passou a cuidar da cozinha como coisa sua.', { caixa: -2, rep: 3 }),
      O('treinar', 'Deixar ir e treinar outra pessoa', 'Custa 1%. Metade de chance de a comida continuar a mesma.', 'A pessoa nova aprendeu depressa. Pouca gente notou a troca.', { caixa: -1 }, [0.5, 'A comida mudou, e a freguesia notou. Parte foi comer a três quadras.', { caixa: -1, mov: -6, rep: -3 }]),
      O('aumento', 'Cobrir com aumento', 'Custa 1,5% do faturamento. Dois terços de chance de ficar.', 'O aumento adiou o plano. Por enquanto, ficou.', { caixa: -1.5 }, [0.33, 'Agradeceu o aumento e saiu do mesmo jeito, três meses depois.', { caixa: -1, mov: -5 }])
    ] },
  { id: 'r57_comida_entrega', faixa: PM, fam: ['comida'], desde: 2016, t: 'O aplicativo subiu a comissão',
    x: k => `O aplicativo de entrega que traz um terço dos pedidos de ${k.nome} aumentou a comissão e passou a cobrar para aparecer no alto da lista.`,
    o: [
      O('pagar', 'Pagar e continuar', 'Custa 2% do faturamento. Os pedidos continuam.', 'Você pagou. Os pedidos continuaram chegando, com menos sobra em cada um.', { caixa: -2 }),
      O('proprio', 'Montar entrega própria', 'Custa 1,5%. Metade dos clientes do aplicativo migra; a outra metade some.', 'Entregador próprio e pedido por mensagem. Quem migrou paga menos, e você ganha mais.', { caixa: -1.5, mov: -3, rep: 2 }),
      O('preco', 'Subir o preço só no aplicativo', 'Sem custo. Parte dos pedidos cai.', 'O preço do aplicativo subiu. Vieram menos pedidos, com a margem de antes.', { mov: -2 })
    ] },

  /* ------------------------------------------------------------------ comércio */
  { id: 'r57_loja_encalhe', faixa: PM, fam: ['loja'], t: 'O estoque parado',
    x: k => `Um terço do que está no depósito de ${k.nome} não gira há um ano. É dinheiro parado em prateleira, e a mercadoria nova não tem onde ficar.`,
    o: [
      O('liquidar', 'Fazer liquidação', 'Vende abaixo do custo (perde 2%). O depósito esvazia e a loja enche de gente.', 'A faixa de liquidação lotou a loja. Saiu quase tudo, com prejuízo.', { caixa: -2, mov: 4 }),
      O('lote', 'Vender o lote a um atacadista', 'Recebe pouco (perde 3%), de uma vez e sem trabalho.', 'Um atacadista levou tudo num caminhão, por um quarto do preço.', { caixa: -3 }),
      O('esperar', 'Esperar a época certa', 'Uma chance em três de vender pelo preço cheio; senão, perde tudo o que encalhou (4%).', 'A moda voltou, e o encalhe saiu pelo preço cheio.', { caixa: 1 }, [0.67, 'A mercadoria saiu de linha de vez. Foi para o lixo e para o balanço.', { caixa: -4 }])
    ] },
  { id: 'r57_loja_furto', faixa: PM, fam: ['loja'], t: 'Some mercadoria da loja',
    x: k => `Em ${k.nome}, some mercadoria da prateleira todo mês. Um pouco é cliente, um pouco pode ser de dentro. O valor já pesa no fim do ano.`,
    o: [
      O('vigiar', 'Pôr vigilância e marcar os produtos', 'Custa 1,5% do faturamento. O sumiço cai bastante.', 'Com espelho, etiqueta e uma pessoa de olho, o sumiço caiu a quase nada.', { caixa: -1.5, rep: 1 }),
      O('revistar', 'Passar a revistar bolsas na saída', 'Sem custo. O sumiço cai; o cliente se ofende.', 'A revista na porta reduziu o furto e a freguesia.', { caixa: 1, mov: -4, rep: -3 }),
      O('aceitar', 'Aceitar como custo', 'Perde 2% do faturamento por ano.', 'Entrou na conta como perda.', { caixa: -2 })
    ] },
  { id: 'r57_loja_shopping', faixa: PM, fam: ['loja'], desde: 1975, t: 'Abriu um centro comercial perto',
    x: k => `Um centro comercial grande abriu a dez minutos de ${k.nome}. Tem estacionamento, ar-condicionado e as redes que vendem mais barato. A rua esvaziou aos sábados.`,
    o: [
      O('mudar', 'Alugar um ponto lá dentro', 'O aluguel é caro (4% do faturamento). O movimento cresce.', 'A loja abriu lá dentro. Vende mais e paga um aluguel que assusta.', { caixa: -4, mov: 7 }),
      O('atendimento', 'Ficar na rua e ganhar no atendimento', 'Sem custo. O movimento cai menos do que cairia.', 'Você passou a conhecer cada cliente pelo nome e a entregar em casa. A rua ficou menor e fiel.', { mov: -2, rep: 3 }),
      O('nicho', 'Mudar a linha para o que as redes não vendem', 'Custa 2% em estoque novo. Dois terços de chance de dar certo.', 'A linha nova trouxe gente que vem de longe procurar.', { caixa: -2, mov: 3, rep: 3 }, [0.33, 'A linha nova não achou comprador. Ficou o estoque.', { caixa: -3, mov: -3 }])
    ] },
  { id: 'r57_loja_validade', faixa: PM, fam: ['loja'], t: 'O produto vencido na prateleira',
    x: k => `Uma cliente achou produto com a validade vencida em ${k.nome}${k.ano >= 2010 ? ', fotografou e publicou' : ' e contou no bairro'}. O órgão de defesa do consumidor pode aparecer.`,
    o: [
      O('assumir', 'Pedir desculpas em público e conferir a loja inteira', 'Custa 1% do faturamento. O caso vira ponto a favor.', 'Você mesmo respondeu, trocou o produto e conferiu prateleira por prateleira. O assunto morreu bem.', { caixa: -1, rep: 2 }),
      O('quieto', 'Trocar o produto e não falar no assunto', 'Sem custo. Metade de chance de a história crescer.', 'A cliente aceitou a troca e esqueceu.', {}, [0.5, 'O silêncio pareceu descaso. Veio a fiscalização, com multa.', { caixa: -2, rep: -5 }]),
      O('funcionario', 'Demitir quem cuidava da prateleira', 'Custa 0,5%. O problema de conferência continua.', 'Alguém foi demitido. A conferência continuou sendo de ninguém.', { caixa: -0.5, rep: -2 })
    ] },

  /* ------------------------------------------------------------------ transporte */
  { id: 'r57_transp_roubo', faixa: TODAS, fam: ['transporte'], t: 'Roubaram a carga',
    x: k => `Um veículo de ${k.nome} foi parado na estrada e a carga, levada. O motorista foi solto horas depois, bem. O cliente quer saber quem paga.`,
    o: [
      O('seguro', 'Acionar o seguro e mudar a rota', 'A franquia custa 1,5%. A rota nova é mais longa.', 'O seguro pagou o cliente. A rota nova acrescenta uma hora e evita o trecho.', { caixa: -1.5 }),
      O('escolta', 'Contratar rastreamento e escolta nas cargas caras', 'Custa 3% do faturamento por ano. O cliente grande exige isso para ficar.', 'Com rastreamento e escolta, o cliente renovou o contrato.', { caixa: -3, rep: 3, mov: 2 }),
      O('bolso', 'Pagar o cliente do caixa e seguir igual', 'Custa 4%. Metade de chance de repetir no ano.', 'Você pagou a carga. Não houve outro roubo este ano.', { caixa: -4, rep: 1 }, [0.5, 'Você pagou a carga. Três meses depois, levaram outra no mesmo trecho.', { caixa: -8, rep: -3 }])
    ] },
  { id: 'r57_transp_combustivel', faixa: TODAS, fam: ['transporte'], t: 'O combustível subiu no meio do contrato',
    x: k => `O combustível subiu um quinto em poucos meses. Os contratos de ${k.nome} têm preço fechado até o fim do ano.`,
    o: [
      O('repassar', 'Pedir reajuste aos clientes', 'Metade aceita; a outra metade procura outro (o movimento cai).', 'Os clientes maiores aceitaram o reajuste. Dois pequenos saíram.', { caixa: 1, mov: -3 }),
      O('absorver', 'Cumprir o contrato e absorver', 'Custa 4% do faturamento. Os clientes ficam e lembram.', 'Você cumpriu o preço até o fim. Na renovação, ninguém discutiu o reajuste.', { caixa: -4, rep: 4 }),
      O('economia', 'Treinar os motoristas e rever as rotas', 'Custa 1%. Recupera parte do aumento.', 'Menos rotação, menos volta vazia. O consumo caiu, e a conta fechou apertada.', { caixa: -2, rep: 1 })
    ] },
  { id: 'r57_transp_frota', faixa: PM, fam: ['transporte'], t: 'A frota envelheceu',
    x: k => `Metade dos veículos de ${k.nome} passou da idade em que a oficina custa mais que a parcela de um novo. Toda semana um fica parado.`,
    o: [
      O('renovar', 'Financiar veículos novos', 'A parcela custa 4% do faturamento por ano. As quebras acabam e o cliente nota.', 'Os veículos novos chegaram. Acabou a entrega atrasada por quebra.', { caixa: -4, rep: 4, mov: 3 }),
      O('reformar', 'Reformar os que valem a pena', 'Custa 2%. Uma chance em três de continuar quebrando.', 'A reforma deu mais alguns anos à frota.', { caixa: -2, rep: 1 }, [0.33, 'A reforma não resolveu. Os mesmos veículos voltaram à oficina.', { caixa: -4, rep: -3 }]),
      O('agregar', 'Vender os velhos e contratar autônomos', 'Entra 2% com a venda. A margem cai, e o controle da entrega também.', 'A frota virou de terceiros. Menos oficina, menos margem, e a entrega depende de quem aceita o frete.', { caixa: 2, rep: -2 })
    ] },
  { id: 'r57_transp_jornada', faixa: TODAS, fam: ['transporte'], equipe: 2, t: 'O motorista que dirige demais',
    x: k => `Para cumprir os prazos, os motoristas de ${k.nome} dirigem mais horas do que deviam. Um deles dormiu ao volante e saiu da pista, sem ferir ninguém.`,
    o: [
      O('cumprir', 'Respeitar o descanso e refazer os prazos', 'As viagens rendem menos (custa 3% do faturamento). O risco de acidente cai.', 'Os prazos ficaram mais longos e os motoristas passaram a dormir. Um cliente reclamou e ficou.', { caixa: -3, rep: 3 }),
      O('dupla', 'Pôr dois motoristas nas rotas longas', 'Custa 4%. O prazo se mantém, sem ninguém virar a noite.', 'Em dupla, a carga não para e ninguém vira a noite.', { caixa: -4, rep: 4, mov: 2 }),
      O('seguir', 'Deixar como está', 'Sem custo. Uma chance em três de um acidente sério no ano (8% e o nome).', 'O ano passou sem outro susto.', {}, [0.33, 'Houve um acidente grave. Processo, veículo perdido e o nome da empresa no noticiário.', { caixa: -8, rep: -10 }])
    ] },

  /* ------------------------------------------------------------------ saúde */
  { id: 'r57_saude_convenio', faixa: PM, fam: ['saude'], desde: 1970, t: 'O convênio paga pouco e atrasa',
    x: k => `O plano de saúde que manda metade dos pacientes de ${k.nome} paga um terço do preço particular, com noventa dias de atraso, e ainda recusa parte das contas.`,
    o: [
      O('sair', 'Descredenciar e ficar só com particular', 'A agenda esvazia no começo (o movimento cai bastante); cada atendimento rende mais.', 'A agenda caiu pela metade. Quem ficou paga o preço cheio, na hora.', { mov: -8, caixa: 3, rep: 2 }),
      O('negociar', 'Negociar reajuste com o plano', 'Metade de chance de conseguir; metade de ser descredenciado por ele.', 'O plano aceitou reajustar a tabela.', { caixa: 2 }, [0.5, 'O plano respondeu descredenciando. Metade dos pacientes foi junto.', { mov: -8 }]),
      O('volume', 'Ficar e atender mais gente por hora', 'O faturamento se mantém. O atendimento piora.', 'Consultas mais curtas, agenda cheia. As queixas apareceram.', { caixa: 1, rep: -4 })
    ] },
  { id: 'r57_saude_erro', faixa: PM, fam: ['saude'], t: 'O paciente diz que houve erro',
    x: k => `Um paciente de ${k.nome} teve uma complicação e culpa o atendimento. Fala em denúncia ao conselho profissional e em processo.`,
    o: [
      O('acolher', 'Receber, explicar e tratar sem cobrar', 'Custa 1% do faturamento. Dois terços de chance de o caso acabar ali.', 'O paciente foi ouvido e tratado até o fim. Não houve denúncia.', { caixa: -1, rep: 2 }, [0.33, 'Mesmo tratado, o paciente processou. O prontuário bem feito pesou a favor.', { caixa: -2 }]),
      O('advogado', 'Passar o caso ao advogado', 'Custa 1%. O paciente, sem resposta, vai ao conselho e às pessoas.', 'O advogado respondeu por escrito. O paciente contou a história a quem quis ouvir.', { caixa: -1, rep: -4 }),
      O('acordo', 'Propor acordo com sigilo', 'Custa 3%. Encerra o assunto.', 'O acordo foi assinado. Ninguém mais soube.', { caixa: -3 })
    ] },
  { id: 'r57_saude_equipamento', faixa: PM, fam: ['saude'], t: 'O aparelho novo',
    x: k => `Saiu um aparelho que faz em ${k.nome} o que hoje você manda o paciente fazer fora. É caro, e o concorrente da outra rua já encomendou.`,
    o: [
      O('comprar', 'Comprar', 'Custa 5% do faturamento. Dois terços de chance de se pagar com os exames que hoje saem.', 'O aparelho encheu a agenda. Os exames que iam para fora passaram a ficar.', { caixa: -5, mov: 6, rep: 3 }, [0.33, 'O aparelho ficou meio parado: o plano de saúde não cobre o exame.', { caixa: -5, rep: 1 }]),
      O('alugar', 'Alugar por um ano para testar', 'Custa 2%. Ganho menor, sem dívida.', 'Um ano de aluguel mostrou quanto o aparelho rende.', { caixa: -2, mov: 3 }),
      O('parceria', 'Fechar parceria com quem já tem', 'Sem custo. Você recebe uma parte pequena de cada exame.', 'O paciente continua saindo, agora com desconto combinado e uma comissão para a clínica.', { caixa: 0.5 })
    ] },
  { id: 'r57_saude_agenda', faixa: PM, fam: ['saude'], t: 'O paciente que marca e não vem',
    x: k => `Um em cada cinco horários de ${k.nome} fica vazio: o paciente marca e não aparece. A cadeira parada custa o mesmo que a ocupada.`,
    o: [
      O('confirmar', 'Pôr alguém para confirmar na véspera', 'Custa 0,5% do faturamento. As faltas caem pela metade.', 'A confirmação na véspera encheu os buracos.', { caixa: 1.5 }),
      O('cobrar', 'Cobrar a falta', 'As faltas quase acabam. Alguns pacientes se ofendem e trocam de clínica.', 'Quem falta paga. Faltam menos, e alguns não voltaram.', { caixa: 2, mov: -3, rep: -2 }),
      O('encaixe', 'Marcar a mais e encaixar', 'Sem custo. A sala de espera enche nos dias em que todos vêm.', 'Com encaixe, não sobra horário. Em alguns dias, a espera passa de uma hora.', { caixa: 2, rep: -3 })
    ] },

  /* ------------------------------------------------------------------ serviços */
  { id: 'r57_serv_cliente', faixa: PM, fam: ['servico'], t: 'O cliente que exige demais',
    x: k => `Um cliente de ${k.nome} paga em dia e toma o tempo de três: liga fora de hora, refaz o pedido, reclama do que aprovou. A equipe não quer mais atender.`,
    o: [
      O('limites', 'Pôr as regras por escrito e cobrar o que passar', 'Metade de chance de ele aceitar e pagar mais; metade de ir embora.', 'Com as regras no papel, o cliente passou a pagar pelo que pedia a mais.', { caixa: 2, rep: 1 }, [0.5, 'O cliente não aceitou regras e saiu falando mal.', { mov: -4, rep: -2 }]),
      O('dispensar', 'Dispensar o cliente', 'Perde a receita dele (o movimento cai). A equipe respira.', 'Você encerrou o contrato com educação. A equipe voltou a render.', { mov: -4, rep: 2 }),
      O('aguentar', 'Aguentar', 'A receita fica. Uma chance em três de alguém bom da equipe pedir as contas.', 'A equipe aguentou mais um ano.', {}, [0.33, 'A melhor pessoa da equipe pediu demissão, e disse o motivo.', { rep: -3, mov: -3 }])
    ] },
  { id: 'r57_serv_preco', faixa: PM, fam: ['servico'], t: 'Faz tempo que o preço não sobe',
    x: k => `A tabela de ${k.nome} é a mesma há anos. Os custos subiram, e a agenda está cheia de gente que paga o preço antigo.`,
    o: [
      O('todos', 'Reajustar para todos', 'A receita sobe (3% do faturamento). Parte dos clientes sai.', 'O reajuste valeu para todo mundo. Alguns saíram; a conta fechou melhor.', { caixa: 3, mov: -3 }),
      O('novos', 'Reajustar só para os novos', 'A receita sobe devagar (1%). Ninguém sai.', 'Cliente novo paga a tabela nova. Os antigos nem souberam.', { caixa: 1 }),
      O('manter', 'Manter o preço', 'Sem risco. A margem encolhe 1% por ano.', 'A tabela ficou. A agenda segue cheia, com sobra cada vez menor.', { caixa: -1, rep: 1 })
    ] },
  { id: 'r57_serv_socio', faixa: PM, fam: ['servico'], equipe: 1, t: 'Quer virar sócio',
    x: k => `A pessoa mais capaz da equipe de ${k.nome} pediu uma conversa: quer deixar de ser empregada e virar sócia. Se não der, vai abrir a própria firma.`,
    o: [
      O('socio', 'Dar uma parte pequena', 'Você divide o lucro (2% do faturamento por ano). Ela fica e traz clientes.', 'Com uma parte da firma, passou a buscar cliente como dona.', { caixa: -2, mov: 4, rep: 2 }),
      O('bonus', 'Oferecer participação no resultado, sem sociedade', 'Custa 1%. Metade de chance de bastar.', 'A participação no resultado bastou, por ora.', { caixa: -1 }, [0.5, 'Ela agradeceu e abriu a própria firma. Dois clientes foram junto.', { mov: -5 }]),
      O('negar', 'Negar', 'Sem custo. Ela sai e leva clientes.', 'Ela saiu no fim do mês, e alguns clientes a acompanharam.', { mov: -5 })
    ] },
  { id: 'r57_serv_reclamacao', faixa: PM, fam: ['servico'], desde: 2009, t: 'A avaliação ruim',
    x: k => `Alguém deixou uma avaliação de uma estrela para ${k.nome}, com um texto longo e em parte injusto. É a primeira coisa que aparece para quem procura a firma.`,
    o: [
      O('responder', 'Responder com educação e oferecer refazer', 'Custa pouco (0,5%). Quem lê vê a resposta.', 'A resposta calma ficou embaixo da queixa. Vários clientes novos disseram que foi isso que os convenceu.', { caixa: -0.5, rep: 3 }),
      O('pedir', 'Pedir aos clientes satisfeitos que avaliem', 'Sem custo. A nota sobe aos poucos.', 'Vinte avaliações boas empurraram a ruim para baixo.', { rep: 2 }),
      O('brigar', 'Responder à altura', 'Uma chance em três de o cliente apagar; senão, a briga vira o assunto.', 'O cliente apagou a avaliação.', { rep: 1 }, [0.67, 'A troca de acusações foi copiada e espalhada. Agora é isso que aparece.', { rep: -6, mov: -3 }])
    ] },

  /* ------------------------------------------------------------------ oficina */
  { id: 'r57_ofic_garantia', faixa: PM, fam: ['oficina'], t: 'O serviço voltou',
    x: k => `Um serviço feito em ${k.nome} voltou com defeito. O cliente diz que é erro da oficina; quem fez o serviço garante que o defeito é outro, que já estava lá.`,
    o: [
      O('refazer', 'Refazer sem cobrar e sem discutir', 'Custa 1% do faturamento. O cliente fica e fala bem.', 'Refeito sem discussão. O cliente trouxe o cunhado na semana seguinte.', { caixa: -1, rep: 3, mov: 1 }),
      O('dividir', 'Mostrar o defeito e dividir o custo', 'Custa 0,5%. Metade de chance de o cliente aceitar.', 'Com a peça velha na mão, o cliente entendeu e pagou a metade.', { caixa: -0.5, rep: 1 }, [0.5, 'O cliente pagou a metade e nunca mais voltou.', { caixa: -0.5, rep: -2, mov: -1 }]),
      O('cobrar', 'Cobrar o serviço novo', 'Sem custo. O cliente vai embora e conta para os outros.', 'Você cobrou. O cliente pagou e fez questão de contar a história.', { caixa: 0.5, rep: -4 })
    ] },
  { id: 'r57_ofic_peca', faixa: PM, fam: ['oficina'], t: 'A peça barata',
    x: k => `Um vendedor oferece a ${k.nome} peças pela metade do preço: paralelas, sem marca e sem nota. A original quase não deixa margem.`,
    o: [
      O('original', 'Só trabalhar com peça de procedência', 'A margem fica apertada (custa 1%). O serviço não volta.', 'Peça com nota e garantia. Ganha-se menos em cada serviço, e nenhum volta.', { caixa: -1, rep: 3 }),
      O('escolha', 'Oferecer as duas e deixar o cliente escolher', 'A margem melhora (1%). O risco da barata fica dito ao cliente.', 'Com os dois preços na mesa, a maioria escolheu a barata sabendo o que comprava.', { caixa: 1 }),
      O('paralela', 'Usar a barata e cobrar como original', 'A margem sobe 3%. Uma chance em três de uma falhar feio: processo e nome.', 'As peças aguentaram. A margem do ano foi a melhor em muito tempo.', { caixa: 3 }, [0.33, 'Uma peça falhou e causou um acidente. O laudo mostrou a origem.', { caixa: -6, rep: -10 }])
    ] },
  { id: 'r57_ofic_tecnologia', faixa: PM, fam: ['oficina'], desde: 1995, t: 'O que chega já não se conserta como antes',
    x: k => `Cada vez mais serviço chega a ${k.nome} pedindo aparelho de diagnóstico e curso que a oficina não tem. Hoje esse cliente é mandado embora.`,
    o: [
      O('investir', 'Comprar o equipamento e fazer o curso', 'Custa 4% do faturamento. O movimento cresce com o serviço novo.', 'Com o aparelho e o curso, a oficina passou a pegar o que as outras recusam.', { caixa: -4, mov: 6, rep: 4 }),
      O('parceiro', 'Mandar para um parceiro e ficar com uma parte', 'Sem custo. Ganho pequeno; o cliente conhece outra oficina.', 'O serviço vai para o parceiro. Alguns clientes ficaram por lá.', { caixa: 0.5, mov: -1 }),
      O('ficar', 'Ficar no que sabe fazer', 'Sem custo. A clientela envelhece junto com o que ela traz.', 'A oficina ficou no que sempre fez. Todo ano há um pouco menos disso.', { mov: -3 })
    ] },
  { id: 'r57_ofic_residuo', faixa: PM, fam: ['oficina'], desde: 1985, t: 'O óleo no bueiro',
    x: k => `A fiscalização ambiental passou por ${k.nome}: quer saber para onde vão o óleo usado, os solventes e as sobras. Até hoje, foi para onde era mais fácil.`,
    o: [
      O('adequar', 'Contratar coleta e fazer a caixa separadora', 'Custa 2% do faturamento. Fica em ordem.', 'Coleta contratada e caixa separadora instalada. O fiscal voltou e assinou.', { caixa: -2, rep: 2 }),
      O('prazo', 'Pedir prazo e fazer aos poucos', 'Custa 1% este ano. Metade de chance de o prazo ser aceito; senão, multa (3%).', 'O prazo foi aceito, com cronograma.', { caixa: -1 }, [0.5, 'O prazo foi negado. Veio a multa, e a obra teve de ser feita do mesmo jeito.', { caixa: -4, rep: -2 }]),
      O('nada', 'Limpar para a vistoria e seguir igual', 'Uma chance em duas de ser pego: multa alta (5%) e interdição.', 'A vistoria não achou nada.', {}, [0.5, 'A fiscalização voltou sem avisar. Multa e uma semana de interdição.', { caixa: -5, rep: -5, mov: -3 }])
    ] },

  /* ------------------------------------------------------------------ construção */
  { id: 'r57_obra_atraso', faixa: PM, fam: ['obra'], t: 'A obra atrasou',
    x: k => `A obra maior de ${k.nome} está dois meses atrasada: choveu, o material demorou, faltou gente. O contrato prevê multa por dia.`,
    o: [
      O('turno', 'Pôr um segundo turno para recuperar', 'Custa 3% do faturamento. A obra sai no prazo.', 'Com gente à noite e no sábado, a obra foi entregue na data.', { caixa: -3, rep: 3 }),
      O('negociar', 'Negociar prazo novo com o cliente', 'Metade de chance de ele aceitar sem multa; senão, multa (4%).', 'O cliente viu os registros de chuva e aceitou o prazo novo.', { rep: 1 }, [0.5, 'O cliente cobrou a multa até o último dia.', { caixa: -4, rep: -3 }]),
      O('correr', 'Apertar o ritmo com a mesma equipe', 'Sem custo. Uma chance em três de serviço malfeito, refeito depois da entrega (4% e o nome).', 'A equipe correu e entregou.', { rep: 1 }, [0.33, 'Na pressa, um serviço ficou errado e teve de ser refeito depois da entrega.', { caixa: -4, rep: -5 }])
    ] },
  { id: 'r57_obra_material', faixa: PM, fam: ['obra'], t: 'O material subiu depois do orçamento',
    x: k => `O preço do aço e do cimento subiu bastante depois que ${k.nome} fechou o orçamento. O contrato é de preço fixo.`,
    o: [
      O('reequilibrio', 'Pedir o reequilíbrio do contrato', 'Metade de chance de o cliente dividir o aumento; senão, você absorve tudo (4%).', 'O cliente aceitou dividir a diferença.', { caixa: -2 }, [0.5, 'O cliente apontou a cláusula de preço fixo. A diferença ficou com você.', { caixa: -4 }]),
      O('trocar', 'Trocar por material equivalente mais barato', 'Reduz a perda (1%). Precisa da aprovação do cliente; a obra não fica igual.', 'O cliente aprovou a troca de marca. A obra ficou um degrau abaixo do projeto.', { caixa: -1, rep: -1 }),
      O('absorver', 'Cumprir o contrato como está', 'Custa 4% do faturamento. O nome sobe.', 'Você entregou o que prometeu pelo preço que prometeu. O cliente indicou a firma para outras duas obras.', { caixa: -4, rep: 4, mov: 3 })
    ] },
  { id: 'r57_obra_embargo', faixa: PM, fam: ['obra'], t: 'A obra foi embargada',
    x: k => `A prefeitura embargou uma obra de ${k.nome}: o projeto executado não é o que foi aprovado. O cliente diz que pediu as mudanças de boca.`,
    o: [
      O('regularizar', 'Parar e aprovar o projeto novo', 'A obra fica parada dois meses (custa 3%). Sai regular.', 'O projeto novo foi aprovado. A obra voltou dois meses depois, em ordem.', { caixa: -3, rep: 1 }),
      O('demolir', 'Desfazer o que saiu do projeto', 'Custa 2%. O cliente fica contrariado.', 'O que não estava no projeto foi desfeito. O embargo caiu, e o cliente ficou de cara fechada.', { caixa: -2, rep: -2 }),
      O('continuar', 'Continuar à noite', 'Uma chance em duas de ser pego: multa pesada (6%) e o seu registro em risco.', 'Ninguém viu. A obra terminou.', {}, [0.5, 'A fiscalização voltou e achou a obra andando. Multa, processo e o nome no jornal.', { caixa: -6, rep: -8 }])
    ] },
  { id: 'r57_obra_mestre', faixa: PM, fam: ['obra'], equipe: 2, t: 'O mestre de obras e a equipe dele',
    x: k => `O mestre de obras de ${k.nome} recebeu proposta de outra construtora. Se ele for, a equipe inteira vai atrás: é a ele que seguem.`,
    o: [
      O('cobrir', 'Cobrir a proposta', 'Custa 2% do faturamento por ano. A equipe fica.', 'Você cobriu. O mestre ficou, e a equipe nem soube.', { caixa: -2, rep: 1 }),
      O('obra', 'Prometer a ele a próxima obra grande', 'Sem custo agora. Metade de chance de ele esperar.', 'A promessa segurou o mestre até a obra chegar.', { rep: 1 }, [0.5, 'Ele não quis esperar. Saiu com sete homens.', { mov: -6, rep: -2 }]),
      O('deixar', 'Deixar ir e montar outra equipe', 'Custa 1,5% em contratação. As obras atrasam até a equipe nova pegar o ritmo.', 'A equipe nova levou seis meses para render o que a antiga rendia.', { caixa: -1.5, mov: -3 })
    ] },

  /* ------------------------------------------------------------------ venda on-line */
  { id: 'r57_online_frete', faixa: PM, fam: ['online'], desde: 2000, t: 'O frete que mata a venda',
    x: k => `Metade dos carrinhos de ${k.nome} é abandonada na hora em que aparece o frete. O concorrente grande entrega de graça.`,
    o: [
      O('gratis', 'Dar frete grátis acima de um valor', 'Custa 3% do faturamento. As vendas sobem.', 'Com frete grátis acima de um valor, o cliente passou a pôr mais um item para chegar lá.', { caixa: -3, mov: 6 }),
      O('retirada', 'Abrir pontos de retirada', 'Custa 1%. Ajuda só nas cidades onde há ponto.', 'Os pontos de retirada resolveram o frete nas cidades maiores.', { caixa: -1, mov: 2 }),
      O('embutir', 'Embutir o frete no preço', 'Sem custo. O preço parece mais alto na busca.', 'O frete sumiu da última tela e apareceu no preço. Menos abandono, menos clique.', { mov: 1 })
    ] },
  { id: 'r57_online_bloqueio', faixa: PM, fam: ['online'], desde: 2010, t: 'A plataforma bloqueou a conta',
    x: k => `A plataforma onde ${k.nome} vende bloqueou a conta sem explicar. Dois terços da receita passam por ali. O atendimento responde com mensagem automática.`,
    o: [
      O('advogado', 'Notificar por advogado', 'Custa 1%. Dois terços de chance de a conta voltar em semanas; senão, perde o mês inteiro (5%).', 'A notificação chegou a uma pessoa de verdade. A conta voltou em duas semanas.', { caixa: -2 }, [0.33, 'A conta só voltou depois de dois meses.', { caixa: -5, mov: -4 }]),
      O('loja', 'Pôr o dinheiro na loja própria', 'Custa 3% em anúncios. A dependência diminui para sempre.', 'A loja própria passou a vender um terço do total. A plataforma virou um canal entre outros.', { caixa: -3, rep: 3, mov: 2 }),
      O('esperar', 'Esperar o suporte', 'Perde alguns dias de venda (1%). Metade de chance de demorar meses (6%).', 'A conta voltou em dez dias, sem explicação.', { caixa: -1 }, [0.5, 'O suporte levou três meses. O estoque ficou parado.', { caixa: -6, mov: -5 }])
    ] },
  { id: 'r57_online_devolucao', faixa: PM, fam: ['online'], desde: 2000, t: 'A devolução virou hábito',
    x: k => `Um em cada seis pedidos de ${k.nome} volta. Parte é arrependimento, que a lei permite; parte é gente que usa e devolve.`,
    o: [
      O('fotos', 'Melhorar as fotos e as medidas', 'Custa 1% do faturamento. As devoluções por engano caem.', 'Com medida certa e foto de verdade, voltou bem menos coisa.', { caixa: 1, rep: 2 }),
      O('dificultar', 'Dificultar a devolução', 'Volta menos. As queixas sobem, e o órgão do consumidor pode multar.', 'Devolver ficou trabalhoso. Voltou menos pedido, e a nota da loja caiu.', { caixa: 1, rep: -5 }),
      O('aceitar', 'Aceitar e pôr no preço', 'O preço sobe um pouco (as vendas caem levemente).', 'A devolução entrou na conta do preço.', { mov: -1 })
    ] },
  { id: 'r57_online_copia', faixa: PM, fam: ['online'], desde: 2005, t: 'Copiaram o produto',
    x: k => `Um vendedor copiou o produto que mais sai de ${k.nome}, com as mesmas fotos, e vende pela metade do preço.`,
    o: [
      O('denunciar', 'Denunciar à plataforma e registrar a marca', 'Custa 1%. Dois terços de chance de derrubar o anúncio.', 'O anúncio copiado caiu. Com a marca registrada, os próximos caem mais rápido.', { caixa: -1, rep: 2 }, [0.33, 'O anúncio caiu e voltou com outro nome na semana seguinte.', { caixa: -1, mov: -3 }]),
      O('novo', 'Lançar uma versão melhor', 'Custa 2%. A cópia fica com o produto velho.', 'A versão nova deixou a cópia para trás.', { caixa: -2, mov: 3, rep: 2 }),
      O('preco', 'Baixar o preço para competir', 'A margem cai (3%). As vendas se mantêm.', 'O preço baixou até perto do da cópia. Vende-se o mesmo, ganhando menos.', { caixa: -3 })
    ] },

  /* ------------------------------------------------------------------ indústria e confecção */
  { id: 'r57_ind_encomenda', faixa: PM, fam: ['industria'], t: 'A encomenda grande demais',
    x: k => `Uma rede grande quer de ${k.nome} uma encomenda do tamanho de seis meses de produção, para entregar em dois. O preço é apertado, e a multa por atraso é pesada.`,
    o: [
      O('aceitar', 'Aceitar e contratar para dar conta', 'Custa 3% antes de receber. Dois terços de chance de entregar (o movimento cresce muito); senão, multa (5%).', 'A fábrica virou noites e entregou. A rede fez o segundo pedido.', { caixa: -1, mov: 8, rep: 3 }, [0.33, 'Faltou uma semana. A multa levou o lucro da encomenda, e a rede não voltou.', { caixa: -5, rep: -4 }]),
      O('parte', 'Aceitar só a parte que consegue fazer bem', 'Sem risco. Ganho menor.', 'A rede aceitou um terço do volume. Entregue no prazo, sem susto.', { mov: 3, rep: 2 }),
      O('recusar', 'Recusar', 'Nada muda. A rede procura outro fornecedor.', 'Você recusou. A encomenda foi para o concorrente.', {})
    ] },
  { id: 'r57_ind_importado', faixa: TODAS, fam: ['industria'], desde: 1990, t: 'O importado chegou mais barato',
    x: k => `O produto que ${k.nome} fabrica passou a chegar de fora pela metade do preço. Os clientes mostram a cotação e pedem desconto.`,
    o: [
      O('qualidade', 'Subir de nível e vender o que o importado não entrega', 'Custa 3% do faturamento. Dois terços de chance de achar esse cliente.', 'A fábrica passou a fazer sob medida, com prazo curto. O importado não acompanha isso.', { caixa: -3, rep: 4, mov: 2 }, [0.33, 'O cliente que paga pela qualidade é menor do que você pensava.', { caixa: -3, mov: -3 }]),
      O('importar', 'Passar a importar também', 'A margem volta (2%). A fábrica encolhe, e gente é demitida.', 'Metade do que você vende agora vem pronta de fora. A fábrica ficou menor.', { caixa: 2, rep: -3 }),
      O('preco', 'Acompanhar o preço cortando custo', 'A margem cai (3%). As vendas se mantêm.', 'O preço desceu. A fábrica continua cheia, quase sem lucro.', { caixa: -3 })
    ] },
  { id: 'r57_ind_terceirizada', faixa: TODAS, fam: ['industria'], t: 'O que acontece na oficina contratada',
    x: k => `Parte da produção de ${k.nome} é feita por oficinas contratadas. Uma delas foi fiscalizada: gente sem registro, jornada sem fim. O nome da sua marca estava nas etiquetas.`,
    o: [
      O('auditar', 'Romper com ela e passar a auditar as outras', 'Custa 2% do faturamento. O nome sai protegido.', 'A empresa rompeu, pagou o que os trabalhadores tinham a receber e passou a visitar cada oficina.', { caixa: -2, rep: 3 }),
      O('trazer', 'Trazer a produção para dentro', 'Custa 4%. O controle é total.', 'A costura voltou para dentro. Sai mais caro, e você sabe quem faz cada peça.', { caixa: -4, rep: 4 }),
      O('negar', 'Dizer que não sabia', 'Sem custo. A lei costuma responsabilizar quem encomenda: metade de chance de multa e de lista pública (5% e o nome).', 'A fiscalização aceitou a explicação.', { rep: -1 }, [0.5, 'A empresa foi responsabilizada junto com a oficina, e o nome saiu na lista.', { caixa: -5, rep: -9 }])
    ] },
  { id: 'r57_ind_maquina', faixa: PM, fam: ['industria'], t: 'Trocar gente por máquina',
    x: k => `Um fabricante oferece a ${k.nome} uma máquina que faz o trabalho de seis pessoas. Paga-se em três anos. As seis pessoas estão na firma há muito tempo.`,
    o: [
      O('comprar', 'Comprar e demitir', 'Custa 4% agora; economiza daqui para a frente. O clima na fábrica piora.', 'A máquina chegou e seis pessoas saíram. Quem ficou trabalha olhando para ela.', { caixa: -2, rep: -3 }),
      O('realocar', 'Comprar e mudar as pessoas de função', 'Custa 5%. A produção cresce, sem demitir.', 'A máquina faz o serviço pesado, e as seis pessoas foram para o acabamento. A produção cresceu.', { caixa: -5, mov: 5, rep: 3 }),
      O('nao', 'Não comprar', 'Sem custo. O concorrente que comprar vende mais barato.', 'A fábrica ficou como está. O concorrente comprou a máquina.', { mov: -2 })
    ] },

  /* ------------------------------------------------------------------ hospedagem e viagens */
  { id: 'r57_hosp_temporada', faixa: PM, fam: ['hospedagem'], t: 'A temporada fraca',
    x: k => `A alta temporada de ${k.nome} veio pela metade: choveu, o câmbio mudou, o destino saiu de moda. A conta do ano inteiro depende desses meses.`,
    o: [
      O('promocao', 'Fazer pacote com desconto', 'Enche a casa; a margem cai (2%).', 'Com pacote e desconto, a ocupação subiu. Entrou dinheiro, com pouca sobra.', { caixa: -2, mov: 5 }),
      O('eventos', 'Buscar eventos e grupos de empresa', 'Custa 1%. Metade de chance de fechar contrato para a baixa temporada.', 'Uma convenção de empresa encheu a casa no mês mais fraco.', { caixa: 2, mov: 3, rep: 2 }, [0.5, 'As propostas foram enviadas e ninguém fechou.', { caixa: -1 }]),
      O('enxugar', 'Reduzir a equipe temporária', 'Economiza 2%. O serviço piora com a casa cheia.', 'Menos gente contratada. Nos fins de semana cheios, faltou braço.', { caixa: 2, rep: -3 })
    ] },
  { id: 'r57_hosp_cancelamento', faixa: PM, fam: ['hospedagem'], t: 'O grupo cancelou em cima da hora',
    x: k => `Um grupo grande cancelou a reserva em ${k.nome} a uma semana da data. O contrato dá a você o direito de ficar com o sinal. O organizador pede o dinheiro de volta.`,
    o: [
      O('reter', 'Ficar com o sinal, como está no contrato', 'Fica com 2% do faturamento. O organizador não volta.', 'Você ficou com o sinal. O organizador não volta, e disse isso a quem trabalha com ele.', { caixa: 2, rep: -3 }),
      O('credito', 'Transformar o sinal em crédito para outra data', 'Sem ganho agora. O cliente fica.', 'O grupo veio três meses depois, maior.', { rep: 3, mov: 2 }),
      O('devolver', 'Devolver tudo', 'Perde a data (1%). O nome sobe.', 'Você devolveu. O organizador passou a mandar todos os grupos dele.', { caixa: -1, rep: 4, mov: 3 })
    ] },
  { id: 'r57_hosp_intermediario', faixa: PM, fam: ['hospedagem'], desde: 1998, t: 'O cliente compra direto pela internet',
    x: k => `Quem comprava com ${k.nome} agora compara preço na internet e fecha sozinho. Os grandes sites ficam com uma parte de cada venda e com o contato do cliente.`,
    o: [
      O('especializar', 'Especializar-se no que o site não faz', 'Custa 2% do faturamento. Dois terços de chance de achar esse público.', 'Roteiro montado sob medida e alguém que atende quando dá errado. Há quem pague por isso.', { caixa: -2, rep: 4, mov: 3 }, [0.33, 'O público que paga pelo atendimento é pequeno demais para a firma.', { caixa: -2, mov: -3 }]),
      O('entrar', 'Vender também pelos sites', 'As vendas sobem; cada uma deixa menos (a comissão custa 2%).', 'Você entrou nos sites. Vende mais, e uma parte de cada venda fica com eles.', { caixa: -2, mov: 5 }),
      O('fidelizar', 'Cuidar de quem já é cliente', 'Custa 1%. Segura o que tem.', 'Carta, lembrança e desconto para quem volta. A base antiga ficou.', { caixa: -1, rep: 2 })
    ] },
  { id: 'r57_hosp_acidente', faixa: TODAS, fam: ['hospedagem'], t: 'O hóspede se machucou',
    x: k => `Um cliente de ${k.nome} se machucou durante a estada. A família diz que faltava sinalização. Está longe de casa e sem saber a quem recorrer.`,
    o: [
      O('cuidar', 'Cuidar de tudo: hospital, acompanhante, volta', 'Custa 1,5% do faturamento. A família costuma não processar.', 'A empresa pagou o hospital e a volta, e alguém ficou ao lado da família. Veio uma carta de agradecimento.', { caixa: -1.5, rep: 4 }),
      O('seguro', 'Encaminhar ao seguro', 'Custa pouco (0,5%). A família fica com a burocracia; metade de chance de processo (3%).', 'O seguro pagou, depois de muita papelada. A família não levou adiante.', { caixa: -0.5 }, [0.5, 'A família processou, e o juiz deu razão.', { caixa: -3.5, rep: -4 }]),
      O('negar', 'Dizer que a culpa foi do cliente', 'Sem custo agora. Duas chances em três de processo (4%) e de a história se espalhar.', 'A família desistiu de discutir.', { rep: -1 }, [0.67, 'A história saiu com fotos do local sem sinalização.', { caixa: -4, rep: -8 }])
    ] },

  /* ------------------------------------------------------------------ veículos */
  { id: 'r57_veic_patio', faixa: PM, fam: ['veiculos'], t: 'O pátio cheio',
    x: k => `O pátio de ${k.nome} está cheio de veículo que não sai. Cada mês parado é juro, seguro e desvalorização.`,
    o: [
      O('feirao', 'Fazer um feirão', 'Vende abaixo da tabela (perde 2%). O pátio gira.', 'O feirão vendeu em um fim de semana o que não saía em três meses.', { caixa: -2, mov: 5 }),
      O('repasse', 'Repassar o lote a outro lojista', 'Perde 3%. Resolve de uma vez.', 'Um lojista de outra cidade levou o lote inteiro, com desconto.', { caixa: -3 }),
      O('segurar', 'Segurar o preço', 'Metade de chance de o mercado virar a favor; senão, perde mais (4%).', 'Faltou veículo novo no mercado, e o usado subiu. Saiu tudo pelo preço cheio.', { caixa: 2 }, [0.5, 'Os modelos mudaram de ano e o pátio perdeu valor de uma vez.', { caixa: -4 }])
    ] },
  { id: 'r57_veic_procedencia', faixa: PM, fam: ['veiculos'], t: 'O veículo com história',
    x: k => `Chegou a ${k.nome} um veículo muito abaixo do preço. A documentação parece em ordem. O vendedor tem pressa e não quer explicar por que vende.`,
    o: [
      O('pericia', 'Mandar fazer perícia antes de comprar', 'Custa pouco (0,3%). Você fica sabendo o que está comprando.', 'A perícia achou o que o vendedor não disse. Você não comprou.', { caixa: -0.3, rep: 1 }),
      O('comprar', 'Comprar e revender logo', 'Lucro alto (3%). Uma chance em três de ter problema de origem: prejuízo e delegacia.', 'O veículo estava em ordem. Foi o melhor negócio do ano.', { caixa: 3 }, [0.33, 'O veículo tinha origem irregular. Foi apreendido já na mão do cliente, que voltou com advogado.', { caixa: -5, rep: -8 }]),
      O('recusar', 'Recusar sem olhar', 'Nada muda.', 'Você agradeceu e não quis saber.', {})
    ] },
  { id: 'r57_veic_garantia', faixa: PM, fam: ['veiculos'], t: 'Quebrou na semana seguinte',
    x: k => `Um veículo vendido por ${k.nome} quebrou dias depois. O cliente quer o dinheiro de volta. A lei dá garantia mesmo ao usado.`,
    o: [
      O('consertar', 'Consertar por conta da loja', 'Custa 1% do faturamento. O cliente fica satisfeito.', 'A loja consertou sem discutir. O cliente indicou dois compradores.', { caixa: -1, rep: 3, mov: 1 }),
      O('desfazer', 'Desfazer o negócio', 'Custa 1,5%. O veículo volta para o pátio.', 'Negócio desfeito, dinheiro devolvido. O veículo voltou ao pátio, consertado.', { caixa: -1.5, rep: 2 }),
      O('negar', 'Dizer que foi vendido no estado', 'Sem custo. Duas chances em três de perder na Justiça (3% e o nome).', 'O cliente desistiu de brigar.', { rep: -2 }, [0.67, 'O juiz mandou devolver o dinheiro, com indenização.', { caixa: -3, rep: -5 }])
    ] },
  { id: 'r57_veic_financeira', faixa: PM, fam: ['veiculos'], desde: 1965, t: 'A financeira cortou o crédito',
    x: k => `A financeira que aprova os clientes de ${k.nome} apertou as regras: de cada dez fichas, passam quatro. Quem não passa vai embora sem comprar.`,
    o: [
      O('outras', 'Trabalhar com mais financeiras', 'Dá trabalho; as aprovações voltam em parte.', 'Com três financeiras, uma delas sempre aprova. As vendas voltaram em parte.', { mov: 2 }),
      O('propria', 'Financiar direto, com o caixa da loja', 'As vendas sobem bastante. Uma chance em três de calote pesar (5%).', 'O crediário próprio vendeu o que as financeiras recusavam, e quase todos pagaram.', { mov: 6, caixa: 1 }, [0.33, 'O crediário próprio vendeu muito. Um quarto parou de pagar.', { mov: 4, caixa: -5 }]),
      O('vista', 'Focar em quem compra à vista', 'O movimento cai. Sem risco.', 'A loja passou a vender menos, para quem tem o dinheiro.', { mov: -3 })
    ] },

  /* ------------------------------------------------------------------ combustível */
  { id: 'r57_comb_bandeira', faixa: PM, fam: ['combustivel'], t: 'A distribuidora aperta',
    x: k => `O contrato de ${k.nome} com a distribuidora obriga a comprar só dela, pelo preço que ela põe. O posto sem bandeira da esquina vende mais barato.`,
    o: [
      O('renovar', 'Renovar com a bandeira', 'A margem fica apertada (custa 1%). A marca traz o cliente que confia nela.', 'Contrato renovado, com reforma do posto paga pela distribuidora.', { caixa: -1, rep: 2 }),
      O('branca', 'Tirar a bandeira e comprar de quem vender mais barato', 'A margem sobe (2%). Parte dos clientes desconfia do combustível.', 'Sem bandeira, você compra onde está mais barato. Alguns clientes passaram a abastecer adiante.', { caixa: 2, mov: -3 }),
      O('negociar', 'Ameaçar sair para negociar', 'Metade de chance de conseguir desconto; metade de a distribuidora endurecer.', 'A distribuidora deu desconto para não perder o ponto.', { caixa: 2 }, [0.5, 'A distribuidora respondeu cobrando o que o contrato previa.', { caixa: -2 }])
    ] },
  { id: 'r57_comb_bomba', faixa: PM, fam: ['combustivel'], t: 'A fiscalização nas bombas',
    x: k => `A fiscalização mediu as bombas de ${k.nome} e recolheu amostra do combustível. O resultado sai em dias. Você confia no fornecedor, mas não tem como garantir.`,
    o: [
      O('testar', 'Passar a testar cada carga que chega', 'Custa 0,5% por ano. Você fica sabendo antes da fiscalização.', 'O laudo veio limpo. O teste de cada carga virou rotina.', { caixa: -0.5, rep: 2 }),
      O('esperar', 'Esperar o laudo', 'Uma chance em quatro de o combustível estar fora do padrão: multa e bomba lacrada (5%).', 'O laudo veio dentro do padrão.', {}, [0.25, 'O combustível estava fora do padrão. Bomba lacrada, multa e o aviso preso na entrada.', { caixa: -5, rep: -8, mov: -5 }]),
      O('fornecedor', 'Trocar de fornecedor por segurança', 'O preço de compra sobe (1%). O risco some.', 'Você passou a comprar de quem dá laudo junto com a carga.', { caixa: -1, rep: 1 })
    ] },
  { id: 'r57_comb_loja', faixa: PM, fam: ['combustivel'], desde: 1990, t: 'A loja do posto',
    x: k => `O combustível de ${k.nome} quase não deixa margem. Quem ganha dinheiro no ramo ganha na loja de conveniência, na troca de óleo e na lavagem.`,
    o: [
      O('loja', 'Abrir a loja de conveniência', 'Custa 4% do faturamento. Dois terços de chance de virar a melhor parte do negócio.', 'A loja passou a dar mais lucro que as bombas.', { caixa: -4, mov: 5, rep: 2 }, [0.33, 'A loja abriu num ponto em que ninguém desce do carro.', { caixa: -4 }]),
      O('servicos', 'Investir em troca de óleo e lavagem', 'Custa 2%. Ganho firme e menor.', 'Troca de óleo e lavagem trouxeram um dinheiro certo todo mês.', { caixa: -1, mov: 2 }),
      O('so', 'Ficar só no combustível', 'Sem custo. A margem continua mínima.', 'O posto continuou vendendo só combustível.', {})
    ] },
  { id: 'r57_comb_frentista', faixa: PM, fam: ['combustivel'], equipe: 2, t: 'A diferença no caixa da pista',
    x: k => `O que as bombas de ${k.nome} marcam e o que entra no caixa não batem no turno da noite. A diferença é pequena e constante.`,
    o: [
      O('controle', 'Fechar o caixa a cada troca de turno', 'Custa 0,5% em controle. A diferença aparece ou acaba.', 'Com fechamento por turno, a diferença sumiu na primeira semana.', { caixa: 1 }),
      O('trocar', 'Trocar a equipe da noite', 'Custa 1% em rescisão. Resolve se era gente; pune quem não devia.', 'A equipe da noite foi trocada. A diferença acabou, e um inocente saiu junto.', { caixa: 0.5, rep: -2 }),
      O('deixar', 'Deixar como está', 'Perde 1,5% do faturamento por ano.', 'A diferença continuou.', { caixa: -1.5 })
    ] }
];

/**
 * VIDA 66 — AS CARREIRAS NOVAS POR DENTRO. Modelo: Mesa (os casos do ano, no motor da `v44/oficio/oficio48`) + Escada (os
 * degraus de `v66/dados/ocupacoes66`).
 *
 * Cada ofício tem casos que só existem nele, e uma decisão que deixa MARCA: o objeto aparece no desenho do lugar
 * (`ui/v66/Cenas66`) enquanto vale, e um caso posterior cobra ou devolve o que foi decidido.
 */
import { CASOS48, conta48, VERBOS_OFICIO48, type ModeloCaso48, type Resposta48 } from '../v44/oficio/oficio48';
import { MARCAS56 } from '../v56/oficio/oficio56';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { paisDaVida } from '../mundo/vida';
import type { Oficio48 } from '../v44/tipos44';
import type { Vida } from '../tipos';

const { ano, nomeCol } = VERBOS_OFICIO48;
const oc = (v: Vida) => ocupacaoOuNula(v.trabalho.atual?.ocupacaoId ?? '');
const cabine = (v: Vida) => oc(v)?.trilha === 'aviacao_cabine';
const pilota = (v: Vida) => oc(v)?.trilha === 'aviacao_voo';
const conduz = (v: Vida) => ['copiloto', 'comandante', 'comandante_internacional'].includes(oc(v)?.id ?? '');
const comanda = (v: Vida) => ['comandante', 'comandante_internacional'].includes(oc(v)?.id ?? '');
const nivel = (v: Vida) => oc(v)?.nivel ?? 0;
const tem = (o: Oficio48, id: string, a: number) => (o.marcas?.[id] ?? -1) >= a;
/** A marca já tem `n` anos e ainda vale: é hora de a decisão voltar. */
const madura = (v: Vida, o: Oficio48, id: string, n: number) => tem(o, id, ano(v)) && ano(v) - (o.marcasDesde?.[id] ?? ano(v)) >= n;

type R = Resposta48;
const caso = (tipo: string, fam: string, titulo: string, intro: string | ((v: Vida, o: Oficio48) => string), respostas: R[], x: Partial<Pick<ModeloCaso48, 'quando' | 'chefia'>> = {}): ModeloCaso48 =>
  ({ tipo: `v66_${tipo}`, fam: [fam], titulo: () => titulo, intro: typeof intro === 'string' ? () => intro : intro, respostas: () => respostas, ...x });

export const FAMILIAS66 = ['voo', 'trilhos', 'turismo', 'eventos', 'bar', 'brigada', 'estudio', 'assistencia', 'campo_bio'];

/** O que cada decisão deixa no lugar de trabalho. */
export const MARCAS66: Record<string, { fam: string; desenho: string; legenda: string }> = {
  parto_bordo: { fam: 'voo', desenho: 'foto_bebe', legenda: 'a foto do bebê que nasceu a bordo' },
  arremeteu: { fam: 'voo', desenho: 'carta_voo', legenda: 'a carta de um passageiro, agradecendo a volta que o avião deu' },
  salvou_plataforma: { fam: 'trilhos', desenho: 'placa_trem', legenda: 'a placa de reconhecimento da estação' },
  relatou_sinal: { fam: 'trilhos', desenho: 'relatorio_trem', legenda: 'a cópia do relatório do sinal com defeito' },
  roteiro_proprio: { fam: 'turismo', desenho: 'mapa', legenda: 'o mapa do roteiro que você inventou' },
  plano_b: { fam: 'eventos', desenho: 'tenda', legenda: 'a tenda reserva, dobrada no canto' },
  drinque: { fam: 'bar', desenho: 'taca', legenda: 'o drinque da casa, com o nome que você deu' },
  porta_livre: { fam: 'brigada', desenho: 'saida', legenda: 'a saída de emergência, desobstruída e acesa' },
  voz_famosa: { fam: 'estudio', desenho: 'boneco', legenda: 'o boneco do personagem que tem a sua voz' },
  caso_familia: { fam: 'assistencia', desenho: 'desenho_crianca', legenda: 'o desenho que uma criança deixou para você' },
  especie: { fam: 'campo_bio', desenho: 'quadro_bicho', legenda: 'a foto do bicho que ninguém tinha registrado ali' }
};

export const CASOS66: ModeloCaso48[] = [
  /* ================================================================ o voo: a cabine */
  caso('cab_medo', 'voo', 'O passageiro da 14C', 'A porta fechou e o homem da 14C começou a suar. Diz que não consegue, que precisa descer. O avião já está na fila da pista.', [
    { id: 'sentar', rotulo: 'Sentar ao lado e conversar até passar', sobre: 'Dez minutos que você não tem. Costuma bastar.', estresse: 3, rep: 2, feito: true, padrao: true },
    { id: 'avisar', rotulo: 'Avisar o comandante e voltar ao portão', sobre: 'Quarenta minutos de atraso para todo mundo. Ele desce respirando.', clima: -4, rep: 1 },
    { id: 'firme', rotulo: 'Dizer que agora não dá mais para descer', sobre: 'É quase verdade. Resolve, ou piora.', risco: { chance: 0.4, texto: 'Ele se levantou na decolagem. O avião voltou, e o relatório tem o seu nome.', clima: -8, estresse: 8 } }
  ], { quando: cabine }),
  caso('cab_parto', 'voo', 'Há médico a bordo?', 'Três horas de voo, e a passageira da fileira 22 entrou em trabalho de parto. Você perguntou no alto-falante: ninguém é médico. Há uma veterinária.', [
    { id: 'assumir', rotulo: 'Fazer o parto com a veterinária e o manual aberto', sobre: 'O curso ensinou, em duas aulas. É agora.', estresse: 9, feito: true, rep: 4, marca: { id: 'parto_bordo', anos: 8 }, padrao: true },
    { id: 'pousar', rotulo: 'Pedir o pouso no aeroporto mais próximo', sobre: 'O certo pelo manual. São cinquenta minutos até lá.', estresse: 5, rep: 2, feito: true }
  ], { quando: (v, o) => cabine(v) && !tem(o, 'parto_bordo', ano(v)) }),
  caso('cab_parto_volta', 'voo', 'A menina da fileira 22', 'Uma mãe parou você no corredor de embarque com uma criança pela mão. "É a pessoa da foto. Foi neste avião." A menina tem o nome da veterinária e, no meio, o seu sobrenome.', [
    { id: 'foto', rotulo: 'Tirar uma foto nova, com ela na poltrona 22', sobre: 'O embarque atrasa quatro minutos.', estresse: -10, feito: true, padrao: true },
    { id: 'asas', rotulo: 'Dar a ela o broche do uniforme', sobre: 'O broche novo desconta do salário.', din: -0.05, estresse: -12, rep: 1 }
  ], { quando: (v, o) => cabine(v) && madura(v, o, 'parto_bordo', 3) }),
  caso('cab_bebado', 'voo', 'A terceira garrafinha', 'O passageiro da executiva pediu a quarta dose e falou alto com a colega mais nova. O voo ainda tem seis horas.', [
    { id: 'cortar', rotulo: 'Cortar a bebida e trocar o atendimento', sobre: 'Ele vai reclamar com a companhia. A colega respira.', estresse: 3, colega: { papel: 'parceiro', d: 10 }, rep: 1, padrao: true },
    { id: 'policia', rotulo: 'Pedir a polícia no desembarque', sobre: 'Depoimento, papel, três horas a mais de trabalho.', estresse: 6, rep: 2, colega: { papel: 'parceiro', d: 14 } },
    { id: 'servir', rotulo: 'Servir e torcer para ele dormir', sobre: 'Às vezes dormem.', risco: { chance: 0.45, texto: 'Não dormiu. Empurrou a sua colega no corredor, e todo mundo sabe quem serviu a última.', clima: -9, estresse: 9 } }
  ], { quando: cabine }),
  caso('cab_escala', 'voo', 'A escala do Natal', (_v, o) => `Saiu a escala: você voa na noite de 24. ${nomeCol(o, 'parceiro', 'Um colega')} tem filho pequeno e pegou o dia 31. Pediu para trocar.`, [
    { id: 'trocar', rotulo: 'Trocar', sobre: 'Você janta em casa no Natal e vê o ano virar a onze mil metros.', colega: { papel: 'parceiro', d: 14 }, estresse: 2, padrao: true },
    { id: 'dobrar', rotulo: 'Ficar com as duas datas', sobre: 'As diárias somam. A cadeira vazia em casa também.', din: 1.1, colega: { papel: 'parceiro', d: 20 }, estresse: 9, clima: 4 },
    { id: 'manter', rotulo: 'Manter a escala', sobre: 'Escala é escala.', colega: { papel: 'parceiro', d: -8 } }
  ], { quando: cabine, chefia: true }),
  caso('cab_costas', 'voo', 'A coluna e o fuso', 'Você dormiu em quatro camas na semana e acordou sem saber em que cidade estava. As costas doem desde a turbulência de terça.', [
    { id: 'medico', rotulo: 'Ir ao médico e aceitar uma semana no chão', sobre: 'Sem diária de voo. Com coluna.', din: -0.4, saude: 3, estresse: -6, padrao: true },
    { id: 'remedio', rotulo: 'Tomar um remédio e seguir a escala', sobre: 'A mala do passageiro da 9A pesa dezenove quilos.', saude: -4, din: 0.3, clima: 2 },
    { id: 'base', rotulo: 'Pedir para voar só trechos curtos por uns meses', sobre: 'Dorme em casa. Ganha menos.', din: -0.8, saude: 2, estresse: -8, clima: -2 }
  ], { quando: cabine }),
  caso('cab_treino', 'voo', 'Noventa segundos', 'Na simulação de abandono, a sua equipe esvaziou a cabine em cento e quatro segundos. O limite é noventa.', [
    { id: 'repetir', rotulo: 'Repetir até dar o tempo, mesmo fora do horário', sobre: 'Joelho ralado e a turma inteira de cara feia.', desemp: 6, estresse: 5, feito: true, padrao: true },
    { id: 'mudar', rotulo: 'Trocar quem fica em cada porta', sobre: 'Alguém vai se sentir rebaixado.', desemp: 5, colega: { papel: 'parceiro', d: -6 }, rep: 1 },
    { id: 'registrar', rotulo: 'Registrar o tempo como "próximo do limite"', sobre: 'Todo mundo vai para casa mais cedo.', risco: { chance: 0.35, texto: 'A auditoria pediu o vídeo. Cento e quatro segundos, contados na tela.', desemp: -9, clima: -8 } }
  ], { quando: v => cabine(v) && nivel(v) >= 3 }),

  /* ================================================================ o voo: a cadeira da frente */
  caso('voo_tempestade', 'voo', 'A pista sumiu', v => (comanda(v) ? 'A duzentos metros do chão, a chuva engoliu as luzes da pista. São oito da noite, o voo já tem uma hora de atraso, e o copiloto olha para você.' : 'A duzentos metros do chão, a chuva engoliu as luzes da pista. O comandante continua descendo. O manual diz que qualquer um dos dois pode mandar arremeter.'), [
    { id: 'arremeter', rotulo: 'Arremeter e tentar de novo', sobre: 'Vinte minutos a mais, combustível a mais, e gente rezando lá atrás.', estresse: 6, feito: true, rep: 3, marca: { id: 'arremeteu', anos: 7 }, padrao: true },
    { id: 'alternar', rotulo: 'Ir para o outro aeroporto', sobre: 'Cento e oitenta pessoas em ônibus até de madrugada. A companhia paga.', clima: -5, rep: 2, estresse: 3 },
    { id: 'descer', rotulo: 'Continuar mais um pouco', sobre: 'Ela costuma aparecer.', risco: { chance: 0.45, texto: 'Apareceu torta. O pouso saiu duro, o trem de pouso foi para a oficina, e você para uma sala com três investigadores.', desemp: -14, estresse: 16, clima: -10 } }
  ], { quando: (v, o) => conduz(v) && !tem(o, 'arremeteu', ano(v)) }),
  caso('voo_carta', 'voo', 'A carta', 'Chegou pela companhia, com dois anos de atraso. Um passageiro daquela noite de chuva escreve que foi o voo mais assustador da vida dele, e que só depois entendeu o que a volta significava.', [
    { id: 'responder', rotulo: 'Responder à mão', sobre: 'Quatro linhas. Você levou uma hora para escrever.', estresse: -9, rep: 1, padrao: true },
    { id: 'aula', rotulo: 'Ler a carta para a turma nova de copilotos', sobre: 'Vale mais que o capítulo do manual.', feito: true, rep: 2, estresse: -5 }
  ], { quando: (v, o) => conduz(v) && madura(v, o, 'arremeteu', 2) }),
  caso('voo_combustivel', 'voo', 'O recado sobre o combustível', 'A chefia mandou um quadro: o consumo de cada tripulação, em ordem. Você está entre os que mais levam reserva. "Só uma conversa", diz o recado.', [
    { id: 'manter', rotulo: 'Continuar levando a reserva que acha certa', sobre: 'Quem assina o plano de voo é a tripulação.', clima: -5, rep: 2, padrao: true },
    { id: 'caso', rotulo: 'Decidir voo a voo, com o tempo do destino na mão', sobre: 'Dá mais trabalho. O quadro melhora.', desemp: 5, estresse: 3 },
    { id: 'minimo', rotulo: 'Voar com o mínimo legal', sobre: 'Sai do quadro. Fica sem folga para nada.', clima: 5, risco: { chance: 0.25, texto: 'Meia hora de espera sobre o aeroporto fechado, com o ponteiro caindo. Declarou emergência de combustível.', desemp: -10, estresse: 14 } }
  ], { quando: v => conduz(v) && ano(v) >= 1975, chefia: true }),
  caso('voo_cansaco', 'voo', 'A quinta madrugada', 'A quinta decolagem de madrugada em seis dias. No carro, a caminho do aeroporto, você não se lembra do último farol.', [
    { id: 'declarar', rotulo: 'Declarar fadiga e não voar', sobre: 'É um direito e um dever. A escala inteira se mexe por sua causa.', clima: -6, saude: 2, estresse: -5, rep: 1, padrao: true },
    { id: 'cafe', rotulo: 'Dois cafés e a cabine gelada', sobre: 'Já deu certo quatro vezes nesta semana.', saude: -3, risco: { chance: 0.3, texto: 'Você e quem voava ao lado cochilaram ao mesmo tempo. Foram onze minutos, segundo a caixa-preta.', desemp: -12, estresse: 14 } },
    { id: 'combinar', rotulo: 'Combinar com a outra cadeira um descanso controlado', sobre: 'Um fecha os olhos por vinte minutos, o outro voa. Previsto em norma.', estresse: 2, colega: { papel: 'parceiro', d: 6 } }
  ], { quando: v => conduz(v) && ano(v) >= 1970 }),
  caso('voo_pane', 'voo', 'A luz âmbar', 'No meio da subida, uma luz âmbar no painel: a pressão hidráulica de um dos sistemas. Há outros dois. O destino fica a três horas.', [
    { id: 'lista', rotulo: 'Ler a lista de verificação, item por item', sobre: 'Nove minutos. Era um sensor.', desemp: 5, feito: true, padrao: true },
    { id: 'voltar', rotulo: 'Voltar já', sobre: 'Ninguém é demitido por voltar. O pátio inteiro pergunta por quê.', estresse: 4, rep: 1, clima: -2 },
    { id: 'seguir', rotulo: 'Reiniciar o sistema e seguir', sobre: 'A luz apagou. Talvez fique apagada.', risco: { chance: 0.3, texto: 'Voltou a acender no pouso, com o freio pela metade. O avião parou a cinquenta metros do fim da pista.', desemp: -10, estresse: 15 } }
  ], { quando: conduz }),
  caso('voo_filha', 'voo', 'A visita à cabine', 'Um menino de sete anos para na porta da cabine, no embarque, e não consegue falar. A mãe diz que ele decorou o painel inteiro por fotografia.', [
    { id: 'sentar', rotulo: 'Pôr o quepe nele e deixar apertar um botão que não faz nada', sobre: 'Três minutos. Ele vai contar isso aos oitenta.', estresse: -8, feito: true, padrao: true },
    { id: 'depois', rotulo: 'Prometer para o desembarque', sobre: 'Ele espera, sentado, até o último passageiro sair.', estresse: -4 }
  ], { quando: conduz }),
  caso('voo_aluno', 'voo', 'O primeiro voo solo', 'O aluno tem as horas, passou na teoria e pousa bem — quando você está ao lado. Hoje seria o dia de descer do avião e deixá-lo ir.', [
    { id: 'deixar', rotulo: 'Descer e deixar', sobre: 'São os sete minutos mais longos da semana. Ele volta gritando no rádio.', estresse: 5, feito: true, rep: 3, padrao: true },
    { id: 'esperar', rotulo: 'Fazer mais cinco horas com ele', sobre: 'Ele fica calado. O aeroclube fatura.', din: 0.4, rep: -1 },
    { id: 'sincero', rotulo: 'Dizer que ele trava quando está sozinho', sobre: 'Verdade dura, dita no pátio.', rep: 1, risco: { chance: 0.4, texto: 'Ele largou o curso na mesma semana. O pai ligou para a diretoria.', clima: -6 } }
  ], { quando: v => oc(v)?.id === 'instrutor_voo' }),
  caso('voo_aeroclube', 'voo', 'O avião velho', 'O monomotor do aeroclube falhou no aquecimento e depois pegou. O mecânico só vem na quinta; há quatro aulas marcadas para hoje.', [
    { id: 'cancelar', rotulo: 'Cancelar as quatro aulas', sobre: 'Você recebe por hora voada: hoje não recebe.', din: -0.3, rep: 2, padrao: true },
    { id: 'teste', rotulo: 'Fazer um voo de teste, sem aluno', sobre: 'Só você e a dúvida.', estresse: 6, risco: { chance: 0.2, texto: 'O motor parou a trezentos metros. Você pousou no pasto do vizinho, inteiro, com as pernas tremendo.', estresse: 14, saude: -2 } },
    { id: 'voar', rotulo: 'Dar as aulas', sobre: 'Pegou, não pegou?', din: 0.3, risco: { chance: 0.25, texto: 'Falhou com o aluno a bordo. Pousaram, mas o pai dele já chamou um advogado.', clima: -10, estresse: 12, desemp: -8 } }
  ], { quando: v => oc(v)?.id === 'instrutor_voo' }),
  caso('voo_horas', 'voo', 'A caderneta de horas', 'Faltam quarenta horas para a seleção da companhia. Um conhecido oferece assinar a sua caderneta "de uns voos que ninguém vai conferir".', [
    { id: 'nao', rotulo: 'Voar as quarenta horas', sobre: 'Reboque de faixa na praia, aula às seis da manhã, dois meses.', estresse: 5, rep: 2, feito: true, padrao: true },
    { id: 'aceitar', rotulo: 'Aceitar as horas de papel', sobre: 'A seleção é na semana que vem.', promo: true, risco: { chance: 0.4, texto: 'Conferiram. O avião daquelas horas estava desmontado no hangar.', desemp: -16, clima: -14, estresse: 14 } }
  ], { quando: v => pilota(v) && !conduz(v) }),

  /* ================================================================ os trilhos */
  caso('tri_plataforma', 'trilhos', 'Alguém na via', v => (oc(v)?.id === 'operador_trem' ? 'Na entrada da estação, o farol pega um vulto entre os trilhos. Faltam cento e vinte metros.' : 'Um grito na plataforma: um rapaz caiu na via, distraído. Falta um minuto para o próximo trem.'), [
    { id: 'emergencia', rotulo: 'Freio de emergência e corte da energia', sobre: 'Trezentas pessoas no chão do vagão, a linha inteira parada — e ele vivo.', estresse: 9, feito: true, rep: 4, marca: { id: 'salvou_plataforma', anos: 8 }, padrao: true },
    { id: 'descer', rotulo: 'Pular na via e puxar com as mãos', sobre: 'O manual proíbe. O manual não estava olhando para ele.', estresse: 12, rep: 5, feito: true, risco: { chance: 0.25, texto: 'Saíram os dois. Você, com o ombro fora do lugar e uma advertência.', saude: -8, clima: -4 } }
  ], { quando: (v, o) => ano(v) >= 1940 && nivel(v) <= 2 && !tem(o, 'salvou_plataforma', ano(v)) }),
  caso('tri_plataforma_volta', 'trilhos', 'O rapaz da via', 'Um homem de terno espera você no fim do turno. Demora a reconhecer: é o rapaz que caiu na via. Veio mostrar a foto do filho.', [
    { id: 'cafe', rotulo: 'Tomar um café com ele', sobre: 'Ele conta que até hoje não chega perto da faixa amarela.', estresse: -11, feito: true, padrao: true },
    { id: 'turno', rotulo: 'Apertar a mão e voltar: há outro trem', sobre: 'Sempre há outro trem.', estresse: -5 }
  ], { quando: (v, o) => madura(v, o, 'salvou_plataforma', 3) }),
  caso('tri_porta', 'trilhos', 'A porta do terceiro carro', 'A porta do terceiro carro abre e fecha sozinha. São seis e dez da tarde e a plataforma está três fileiras funda.', [
    { id: 'recolher', rotulo: 'Esvaziar e recolher o trem', sobre: 'Mil pessoas furiosas descem ao mesmo tempo.', clima: -2, estresse: 6, rep: 2, padrao: true },
    { id: 'isolar', rotulo: 'Travar a porta e seguir com ela isolada', sobre: 'Previsto, com aviso ao controle. O trem anda devagar.', desemp: 4, estresse: 3 },
    { id: 'seguir', rotulo: 'Seguir e avisar no fim da linha', sobre: 'São onze estações.', risco: { chance: 0.35, texto: 'A porta abriu no túnel. Ninguém caiu. A foto saiu em todos os jornais.', desemp: -10, clima: -8, estresse: 10 } }
  ]),
  caso('tri_sinal', 'trilhos', 'O sinal que mente', 'O sinal da curva mostrou verde com a via ocupada. Aconteceu duas vezes, por dois segundos. A manutenção testou e não achou nada.', [
    { id: 'relatar', rotulo: 'Escrever um relatório e protocolar', sobre: 'Com hora, número do sinal e testemunha.', clima: -4, estresse: 3, rep: 2, feito: true, marca: { id: 'relatou_sinal', anos: 5 }, padrao: true },
    { id: 'colegas', rotulo: 'Avisar os colegas, de boca', sobre: 'Todo mundo passa devagar por ali. Ninguém escreve por quê.', colega: { papel: 'parceiro', d: 8 } },
    { id: 'esquecer', rotulo: 'Acreditar no teste', sobre: 'Dois segundos não são nada.', risco: { chance: 0.25, texto: 'Dois trens pararam a nove metros um do outro. Na investigação, perguntaram quem já sabia.', estresse: 14, desemp: -8 } }
  ], { quando: (v, o) => !tem(o, 'relatou_sinal', ano(v)) }),
  caso('tri_sinal_volta', 'trilhos', 'A comissão pediu o relatório', 'O sinal falhou de novo, desta vez por meio minuto. A direção jura que ninguém nunca avisou. A sua cópia está protocolada.', [
    { id: 'entregar', rotulo: 'Entregar a cópia à comissão', sobre: 'Trocam os sinais da linha inteira. Alguém lá em cima perde o cargo.', rep: 5, clima: -8, feito: true, padrao: true },
    { id: 'chefia', rotulo: 'Mostrar primeiro à chefia', sobre: 'Dá a eles a chance de se explicar.', clima: 8, promo: true, rep: 1 }
  ], { quando: (v, o) => madura(v, o, 'relatou_sinal', 1), chefia: true }),
  caso('tri_vendedor', 'trilhos', 'O menino das balas', 'Um menino de uns doze anos vende bala no vagão. É proibido, e a segurança vem vindo pelo carro de trás.', [
    { id: 'avisar', rotulo: 'Fazer sinal para ele descer agora', sobre: 'Ele some na escada com a caixa inteira.', estresse: -1, rep: 1, padrao: true },
    { id: 'conselho', rotulo: 'Chamar o serviço que cuida de criança na rua', sobre: 'Demora duas horas. Ele chora nas duas.', estresse: 5, feito: true },
    { id: 'regra', rotulo: 'Entregar à segurança', sobre: 'A mercadoria fica retida. É a norma.', desemp: 3, estresse: 4 }
  ]),
  caso('tri_controle', 'trilhos', 'O painel vermelho', 'Um trem parado no túnel, outros sete atrás dele, e o painel do controle todo vermelho. Lá embaixo, sem luz, há gente começando a abrir as portas.', [
    { id: 'energia', rotulo: 'Cortar a energia da linha antes que desçam', sobre: 'Para tudo por duas horas. Ninguém toca no trilho eletrificado.', estresse: 8, rep: 3, feito: true, padrao: true },
    { id: 'rebocar', rotulo: 'Mandar o trem de trás empurrar', sobre: 'Doze minutos, se der certo.', desemp: 6, risco: { chance: 0.35, texto: 'O engate falhou. Ficaram dois trens parados em vez de um.', desemp: -9, estresse: 10 } },
    { id: 'falar', rotulo: 'Falar com os passageiros pelo rádio, a cada dois minutos', sobre: 'Não anda nada. Mas ninguém desce.', estresse: 4, rep: 2 }
  ], { quando: v => nivel(v) >= 3 }),
  caso('tri_ultimo', 'trilhos', 'O último trem', 'Meia-noite e dezoito. A plataforma vazia, e uma moça descendo a escada correndo, de sapato na mão. A porta já apitou.', [
    { id: 'segurar', rotulo: 'Segurar a porta quinze segundos', sobre: 'Quinze segundos no relatório. Para ela, a noite toda.', estresse: -4, feito: true, padrao: true },
    { id: 'horario', rotulo: 'Fechar no horário', sobre: 'Se segurar para um, segura para todos.', desemp: 2 }
  ], { quando: v => nivel(v) <= 2 }),
  caso('tri_madrugada', 'trilhos', 'O turno da madrugada', 'Dobraram o turno da madrugada na escala nova. O adicional é bom. O corpo não acha.', [
    { id: 'ficar', rotulo: 'Ficar com ele por um ano', sobre: 'Dorme de dia, com cortina preta e campainha desligada.', din: 1.2, saude: -4, estresse: 5 },
    { id: 'rodizio', rotulo: 'Propor um rodízio entre todos', sobre: 'Reunião, planilha e um voto apertado.', colega: { papel: 'parceiro', d: 6 }, rep: 1, estresse: 2, padrao: true },
    { id: 'recusar', rotulo: 'Pedir para sair', sobre: 'Alguém mais novo fica no lugar.', clima: -4, saude: 1 }
  ], { chefia: true }),

  /* ================================================================ o turismo */
  caso('tur_onibus', 'turismo', 'O ônibus não veio', 'Quarenta e dois turistas na calçada do hotel, às sete da manhã. O ônibus fretado não veio, e o telefone do dono só chama.', [
    { id: 'pagar', rotulo: 'Fretar outro com o seu dinheiro e cobrar depois', sobre: 'Saem com uma hora de atraso. A cobrança leva meses.', din: -1.2, rep: 4, feito: true, risco: { chance: 0.6, texto: 'Ele pagou de volta, com desculpas e um desconto para o ano inteiro.', din: 1.5 } },
    { id: 'pe', rotulo: 'Trocar o dia: o centro histórico, a pé', sobre: 'Você conhece cada porta dali. Eles não sabem que era o plano B.', estresse: 4, rep: 3, padrao: true },
    { id: 'esperar', rotulo: 'Esperar com eles e pedir paciência', sobre: 'Quarenta e dois rostos.', estresse: 7, rep: -2 }
  ]),
  caso('tur_roteiro', 'turismo', 'A rua que ninguém mostra', 'Todo guia faz o mesmo caminho. Você conhece uma doceira, um luthier e um pátio com uma árvore de duzentos anos que não estão em nenhum folheto.', [
    { id: 'criar', rotulo: 'Montar um roteiro seu, com essas pessoas', sobre: 'Dois meses de conversa, e parte do que entrar fica com elas.', din: -0.4, rep: 4, feito: true, marca: { id: 'roteiro_proprio', anos: 6 } },
    { id: 'encaixar', rotulo: 'Encaixar a doceira no caminho de sempre', sobre: 'Uma parada a mais, e quem prova volta.', rep: 2, padrao: true },
    { id: 'folheto', rotulo: 'Ficar no roteiro do folheto', sobre: 'É o que vende.', din: 0.3 }
  ], { quando: (v, o) => !tem(o, 'roteiro_proprio', ano(v)) }),
  caso('tur_roteiro_volta', 'turismo', 'Copiaram o seu roteiro', 'Uma agência grande lançou "a rota secreta", com a sua doceira na foto. Ela não recebeu nada e não sabia.', [
    { id: 'doceira', rotulo: 'Voltar lá com ela e pedir a parte que é dela', sobre: 'A agência não esperava duas pessoas na recepção.', estresse: 4, rep: 4, feito: true, padrao: true },
    { id: 'parceria', rotulo: 'Oferecer-se para guiar o roteiro deles', sobre: 'Se é para usarem, que paguem.', din: 1.6, rep: -1 },
    { id: 'outro', rotulo: 'Inventar outro', sobre: 'A cidade tem mais ruas que eles.', rep: 2, estresse: -2 }
  ], { quando: (v, o) => madura(v, o, 'roteiro_proprio', 2) }),
  caso('tur_comissao', 'turismo', 'A loja do primo', 'O dono de uma loja de lembranças oferece um quinto de tudo o que o seu grupo gastar lá. A pedra "semipreciosa" é vidro.', [
    { id: 'recusar', rotulo: 'Recusar e tirar a loja do caminho', sobre: 'Ninguém fica sabendo do que você os livrou.', rep: 2, padrao: true },
    { id: 'avisar', rotulo: 'Levar, avisando que é vidro', sobre: 'Eles riem e compram assim mesmo. O dono não ri.', rep: 3, din: 0.2 },
    { id: 'aceitar', rotulo: 'Levar o grupo e ficar com a comissão', sobre: 'Dinheiro fácil, toda semana.', din: 1.4, risco: { chance: 0.35, texto: 'Uma turista era joalheira. A reclamação dela tem quatro páginas.', desemp: -9, estresse: 6 } }
  ]),
  caso('tur_perdido', 'turismo', 'Faltou um', 'Na contagem da volta, faltou um: o senhor Osvaldo, setenta e nove anos, viajando sem a esposa pela primeira vez.', [
    { id: 'procurar', rotulo: 'Mandar o ônibus na frente e ficar para procurar', sobre: 'Estava sentado diante do mar. Era ali que tinham passado a lua de mel.', estresse: 4, rep: 4, feito: true, padrao: true },
    { id: 'todos', rotulo: 'Segurar o ônibus e procurar com o grupo', sobre: 'Quarenta pessoas gritando "seu Osvaldo" na avenida.', estresse: 6, rep: 2 },
    { id: 'hotel', rotulo: 'Voltar e avisar o hotel', sobre: 'Ele é adulto e tem o endereço.', risco: { chance: 0.4, texto: 'Encontraram-no de madrugada, a pé, com frio e com medo. A família soube antes de você ligar.', desemp: -10, estresse: 10 } }
  ]),
  caso('tur_historia', 'turismo', 'O que não está na placa', 'Na frente do casarão, a placa fala do barão e do café. Uma turista pergunta quem construiu as paredes.', [
    { id: 'contar', rotulo: 'Contar quem construiu, e em que condições', sobre: 'O grupo fica em silêncio. Dois se afastam. Uma senhora pega na sua mão.', rep: 3, feito: true, estresse: 1, padrao: true },
    { id: 'placa', rotulo: 'Ficar com a placa', sobre: 'Ninguém se incomoda.', estresse: 2 },
    { id: 'levar', rotulo: 'Levar o grupo aos fundos, onde ficava a senzala', sobre: 'Não estava no preço. É o que vão lembrar.', rep: 4, risco: { chance: 0.25, texto: 'O dono do casarão reclamou e proibiu a sua entrada por um mês.', din: -0.5 } }
  ], { quando: v => paisDaVida(v) === 'BR' }),
  caso('tur_baixa', 'turismo', 'O mês sem ninguém', 'Agosto: chuva, hotel vazio, quatro reservas no mês inteiro.', [
    { id: 'escola', rotulo: 'Oferecer passeio às escolas da cidade', sobre: 'Paga pouco, e as crianças perguntam tudo.', din: 0.4, rep: 2, padrao: true },
    { id: 'estudar', rotulo: 'Estudar uma língua a sério', sobre: 'Quem fala mais uma recebe outro grupo.', din: -0.3, rep: 2, desemp: 4 },
    { id: 'preco', rotulo: 'Baixar o preço pela metade', sobre: 'Enche agosto. Em setembro querem igual.', din: 0.7, rep: -2 }
  ], { quando: conta48 }),
  caso('tur_fronteira', 'turismo', 'O passaporte', 'No balcão da imigração, uma passageira do seu grupo descobre que o passaporte venceu anteontem.', [
    { id: 'consulado', rotulo: 'Ficar com ela no consulado e mandar o grupo com o guia local', sobre: 'Um dia inteiro numa cadeira de plástico. Vocês embarcam no seguinte.', estresse: 6, rep: 4, feito: true, padrao: true },
    { id: 'explicar', rotulo: 'Explicar o caminho e seguir com o grupo', sobre: 'São trinta contra uma.', rep: -1, estresse: 4 },
    { id: 'jeito', rotulo: 'Tentar "conversar" com o agente', sobre: 'Em alguns lugares se conversa.', risco: { chance: 0.6, texto: 'Aqui não se conversava. Foram quatro horas numa sala, os dois.', estresse: 14, desemp: -8 } }
  ], { quando: v => oc(v)?.id === 'guia_internacional' }),

  /* ================================================================ os eventos */
  caso('eve_chuva', 'eventos', 'A nuvem', 'Casamento ao ar livre, duzentos convidados, e uma nuvem preta parada em cima da serra. São três da tarde; a cerimônia é às cinco.', [
    { id: 'tenda', rotulo: 'Montar a tenda agora, contra a vontade da noiva', sobre: 'Ela chora de raiva às três e de alívio às cinco e dez.', estresse: 6, rep: 4, feito: true, marca: { id: 'plano_b', anos: 5 }, padrao: true },
    { id: 'antecipar', rotulo: 'Antecipar a cerimônia para as quatro', sobre: 'Duzentos telefonemas. Metade chega.', estresse: 8, rep: 1 },
    { id: 'rezar', rotulo: 'Deixar como está', sobre: 'A previsão dava trinta por cento.', risco: { chance: 0.5, texto: 'Choveu durante os votos. O bolo desceu a mesa.', desemp: -10, estresse: 10, clima: -6 } }
  ], { quando: (v, o) => !tem(o, 'plano_b', ano(v)) }),
  caso('eve_chuva_volta', 'eventos', 'A empresa que leva a própria tenda', 'Virou fama: a sua equipe é "a que leva a própria tenda". Um festival de três dias quer fechar com vocês por causa disso.', [
    { id: 'fechar', rotulo: 'Fechar o festival', sobre: 'O maior trabalho da sua vida, em junho.', din: 1.8, estresse: 8, desemp: 8, feito: true, padrao: true },
    { id: 'parte', rotulo: 'Pegar só a estrutura de um dos palcos', sobre: 'Menos dinheiro, e você dorme.', din: 0.8, desemp: 4 }
  ], { quando: (v, o) => madura(v, o, 'plano_b', 2) }),
  caso('eve_artista', 'eventos', 'O camarim', 'A atração principal não sobe ao palco: pediram toalhas brancas, e as toalhas são bege. Há oito mil pessoas lá fora.', [
    { id: 'toalha', rotulo: 'Mandar alguém comprar toalhas brancas correndo', sobre: 'Vinte e cinco minutos e um motoqueiro muito bem pago.', din: -0.2, estresse: 5, padrao: true },
    { id: 'conversar', rotulo: 'Ir ao camarim e perguntar o que houve de verdade', sobre: 'Não eram as toalhas. Era o pai, internado naquela tarde.', estresse: 2, rep: 4, feito: true },
    { id: 'contrato', rotulo: 'Ler a cláusula da multa em voz alta', sobre: 'Subiu ao palco. Não olhou para você.', desemp: 3, risco: { chance: 0.4, texto: 'O empresário avisou as outras produtoras: com vocês, não tocam mais.', desemp: -8 } }
  ]),
  caso('eve_orcamento', 'eventos', 'A conta não fecha', (_v, o) => `Faltam três semanas e o orçamento estourou em um quinto. ${nomeCol(o, 'chefe', 'A direção')} quer uma sugestão até o fim do dia.`, [
    { id: 'flores', rotulo: 'Cortar flores, brindes e a mesa de doces', sobre: 'Só quem fez a lista percebe.', desemp: 5, padrao: true },
    { id: 'seguranca', rotulo: 'Cortar metade da segurança e a ambulância', sobre: 'Ninguém nota — se nada acontecer.', clima: 4, risco: { chance: 0.35, texto: 'Aconteceu. Um desmaio, vinte minutos sem socorro, e a pergunta de quem cortou.', desemp: -14, estresse: 14 } },
    { id: 'patrocinio', rotulo: 'Achar um patrocinador em três semanas', sobre: 'Setenta telefonemas e uma roupa emprestada.', estresse: 7, risco: { chance: 0.55, texto: 'Uma marca de cerveja topou. Sobrou dinheiro.', desemp: 9, din: 0.6 } }
  ], { chefia: true }),
  caso('eve_montagem', 'eventos', 'A equipe da montagem', 'São duas da manhã e a equipe que ergue o palco está no segundo turno seguido. Um deles cochilou em pé, segurando um cabo.', [
    { id: 'parar', rotulo: 'Parar tudo até as sete', sobre: 'O ensaio atrasa. Ninguém cai lá de cima.', clima: -4, rep: 3, feito: true, padrao: true },
    { id: 'reforco', rotulo: 'Chamar outra equipe às pressas', sobre: 'Sai caro, e sai.', din: -0.2, desemp: 4, estresse: 5 },
    { id: 'cafe', rotulo: 'Servir café e pedir só mais duas horas', sobre: 'Falta tão pouco.', risco: { chance: 0.3, texto: 'Um deles caiu de quatro metros. Quebrou as duas pernas, e você assinou o turno.', desemp: -14, estresse: 16, clima: -8 } }
  ], { quando: v => nivel(v) >= 2 }),
  caso('eve_convidado', 'eventos', 'Lista de convidados', 'Um vereador chegou com nove pessoas e um convite para dois. Fala alto. A fila olha.', [
    { id: 'dois', rotulo: 'Deixar entrar dois', sobre: 'O nome dele é grande. A lotação do salão também tem limite.', rep: 2, estresse: 4, padrao: true },
    { id: 'mesa', rotulo: 'Improvisar uma mesa nos fundos', sobre: 'Todo mundo sorri. O bombeiro conta cabeças.', clima: 4, estresse: 3 },
    { id: 'todos', rotulo: 'Liberar os dez', sobre: 'Evita a cena.', clima: 2, rep: -2 }
  ]),
  caso('eve_vazio', 'eventos', 'O salão vazio', 'Oito da noite, abertura do congresso, quatrocentas cadeiras e sessenta pessoas. O patrocinador chega em quinze minutos.', [
    { id: 'cadeiras', rotulo: 'Tirar trezentas cadeiras e juntar todo mundo na frente', sobre: 'De longe, parece cheio. De perto, parece íntimo.', desemp: 6, feito: true, estresse: 4, padrao: true },
    { id: 'funcionarios', rotulo: 'Sentar a equipe inteira na plateia, sem crachá', sobre: 'O cozinheiro aplaude com vontade.', desemp: 4, risco: { chance: 0.3, texto: 'O patrocinador reconheceu o garçom.', clima: -6 } },
    { id: 'verdade', rotulo: 'Contar ao patrocinador antes que ele veja', sobre: 'Ninguém gosta. Ninguém esquece quem avisou.', clima: -2, rep: 3 }
  ]),

  /* ================================================================ o bar */
  caso('bar_chave', 'bar', 'A chave do carro', 'O freguês pagou, levantou-se, errou a porta e está com a chave do carro na mão.', [
    { id: 'tirar', rotulo: 'Pegar a chave e chamar alguém para levá-lo', sobre: 'Ele xinga hoje. Volta amanhã, sem graça, buscar o carro.', rep: 2, estresse: 3, feito: true, padrao: true },
    { id: 'agua', rotulo: 'Servir água e puxar conversa até passar', sobre: 'Duas horas de futebol e um divórcio.', estresse: 2, rep: 1 },
    { id: 'nada', rotulo: 'Não é da sua conta', sobre: 'Ele mora perto, disse.', risco: { chance: 0.35, texto: 'Saiu no rádio, de manhã. Era a rua de trás.', estresse: 18, clima: -4 } }
  ]),
  caso('bar_drinque', 'bar', 'O drinque da casa', 'Sobrou uma garrafa boa, há um pé de limão no quintal e três noites sem movimento para testar.', [
    { id: 'criar', rotulo: 'Criar um drinque seu', sobre: 'Vinte e seis tentativas. A vigésima sétima tem nome.', din: -0.1, desemp: 6, rep: 3, feito: true, marca: { id: 'drinque', anos: 7 }, padrao: true },
    { id: 'classico', rotulo: 'Acertar de vez os clássicos', sobre: 'Ninguém fotografa. Todo mundo pede outro.', desemp: 5, rep: 1 },
    { id: 'promocao', rotulo: 'Fazer promoção de dose dupla', sobre: 'O bar enche. O banheiro também.', din: 0.4, estresse: 4, clima: 3 }
  ], { quando: (v, o) => nivel(v) >= 1 && !tem(o, 'drinque', ano(v)) }),
  caso('bar_drinque_volta', 'bar', 'O nome do drinque', 'Uma revista elegeu o seu drinque o melhor da cidade. Na foto está o dono, com a taça na mão, e a legenda diz que a receita é dele.', [
    { id: 'falar', rotulo: 'Falar com ele, com a revista na mesa', sobre: 'Ele fica vermelho. A segunda edição sai corrigida.', rep: 4, clima: -2, padrao: true },
    { id: 'aumento', rotulo: 'Pedir aumento em vez da legenda', sobre: 'Ele topa na hora. Rápido demais.', din: 1.4, clima: 3, promo: true },
    { id: 'concurso', rotulo: 'Inscrever a receita num concurso, com o seu nome', sobre: 'A resposta vem em copo.', din: -0.3, risco: { chance: 0.5, texto: 'Segundo lugar nacional, com o seu nome bordado no avental.', desemp: 10, din: 1.5 } }
  ], { quando: (v, o) => madura(v, o, 'drinque', 2), chefia: true }),
  caso('bar_moca', 'bar', 'O pedido que não está no cardápio', 'Uma moça se encosta no balcão e pergunta, baixo demais, se a sua irmã já saiu do trabalho. Você não tem irmã trabalhando ali. O homem da mesa dela olha para cá.', [
    { id: 'entender', rotulo: 'Dizer que ela está lá dentro, e levar a moça para a cozinha', sobre: 'Um táxi na porta dos fundos. Ele ainda espera dez minutos.', rep: 4, feito: true, estresse: 5, padrao: true },
    { id: 'policia', rotulo: 'Pedir à segurança que fique com ele enquanto chama a polícia', sobre: 'Barulho, cadeira no chão, boletim.', estresse: 8, rep: 3 },
    { id: 'nao', rotulo: 'Responder que ali não trabalha nenhuma irmã sua', sobre: 'Ela agradece e volta para a mesa.', estresse: 4, risco: { chance: 0.5, texto: 'Você só entendeu em casa, deitado, às quatro da manhã.', estresse: 12 } }
  ]),
  caso('bar_conta', 'bar', 'O fiado do Peixoto', 'O Peixoto bebe ali há onze anos e deve quatro meses. Perdeu o emprego e ainda não contou em casa. O caderno está na sua mão.', [
    { id: 'suco', rotulo: 'Congelar a conta e passar a servir refrigerante', sobre: 'Ele entende o recado e fica até fechar.', rep: 2, estresse: -2, padrao: true },
    { id: 'pagar', rotulo: 'Pagar do seu bolso e rasgar a folha', sobre: 'Ninguém viu. Ele viu.', din: -0.5, feito: true, rep: 3 },
    { id: 'cobrar', rotulo: 'Cobrar', sobre: 'Está certo. Ele não volta.', clima: 5, estresse: 3 }
  ]),
  caso('bar_noite', 'bar', 'Quatro da manhã', 'O bar fecha às duas, você sai às quatro e dorme às seis. O médico pediu exames; o corpo já tinha pedido.', [
    { id: 'dia', rotulo: 'Pedir dois turnos de almoço por semana', sobre: 'A gorjeta do almoço é um cafezinho.', din: -0.6, saude: 3, estresse: -6, padrao: true },
    { id: 'seguir', rotulo: 'Seguir assim mais um ano', sobre: 'A noite paga melhor.', din: 0.6, saude: -4 },
    { id: 'parar', rotulo: 'Parar de beber em serviço', sobre: 'Os fregueses estranham. O fígado, não.', saude: 4, estresse: 1, feito: true }
  ]),
  caso('bar_garrafa', 'bar', 'A garrafa de rótulo caro', (_v, o) => `${nomeCol(o, 'chefe', 'O dono')} manda encher as garrafas importadas com a bebida da distribuidora. "Depois da segunda dose, ninguém sabe."`, [
    { id: 'recusar', rotulo: 'Recusar', sobre: 'Quem serve é você. Quem olha nos olhos, também.', clima: -8, rep: 3, padrao: true },
    { id: 'avisar', rotulo: 'Servir, mas sugerir outra coisa a quem pedir', sobre: '"Hoje eu iria de cerveja."', estresse: 4, rep: 1 },
    { id: 'encher', rotulo: 'Encher', sobre: 'Ordem é ordem.', clima: 5, risco: { chance: 0.3, texto: 'A bebida da distribuidora era adulterada. Três internados, e a fiscalização perguntou quem servia.', desemp: -14, estresse: 18, clima: -6 } }
  ], { chefia: true }),
  caso('bar_equipe', 'bar', 'O caixa de sexta', (_v, o) => `Faltou dinheiro no caixa de sexta pela terceira vez. Só duas pessoas mexem nele, e uma é ${nomeCol(o, 'novato', 'o ajudante novo')}.`, [
    { id: 'conferir', rotulo: 'Fazer o fechamento a dois, todo dia', sobre: 'Meia hora a mais por noite. Parou de faltar.', estresse: 2, desemp: 5, padrao: true },
    { id: 'conversar', rotulo: 'Chamar num canto e perguntar', sobre: 'Era o aluguel da mãe. Vai devolver aos poucos.', rep: 2, colega: { papel: 'novato', d: 16 }, feito: true },
    { id: 'mandar', rotulo: 'Mandar embora no ato', sobre: 'Resolvido. Talvez.', risco: { chance: 0.4, texto: 'Na sexta seguinte, faltou de novo.', clima: -5, estresse: 6 } }
  ], { quando: v => nivel(v) >= 2 }),

  /* ================================================================ a brigada */
  caso('bri_saida', 'brigada', 'A porta trancada', 'A saída de emergência do segundo andar está com cadeado e dezoito caixas de panetone na frente. "É só até o Natal", diz o gerente.', [
    { id: 'exigir', rotulo: 'Exigir a porta livre hoje, por escrito', sobre: 'O gerente assina com raiva. As caixas saem.', clima: -6, rep: 3, feito: true, marca: { id: 'porta_livre', anos: 5 }, padrao: true },
    { id: 'carregar', rotulo: 'Tirar você as dezoito caixas', sobre: 'Uma hora de carrinho. Ninguém discute.', saude: -1, clima: 2, rep: 1, marca: { id: 'porta_livre', anos: 2 } },
    { id: 'natal', rotulo: 'Esperar o Natal passar', sobre: 'Faltam cinco semanas.', risco: { chance: 0.3, texto: 'Um princípio de incêndio na cozinha, no sábado antes. As pessoas empurraram uma porta que não abria. Ninguém morreu, e ninguém dormiu.', desemp: -14, estresse: 18 } }
  ], { quando: (v, o) => !tem(o, 'porta_livre', ano(v)) }),
  caso('bri_saida_volta', 'brigada', 'Às 19h42', 'Fumaça no depósito, setecentas pessoas no prédio. A porta do segundo andar abriu no primeiro empurrão. O último saiu em seis minutos.', [
    { id: 'contar', rotulo: 'Contar as cabeças na calçada, duas vezes', sobre: 'Setecentas e onze. Faltava ninguém.', estresse: 6, rep: 6, desemp: 10, feito: true, padrao: true },
    { id: 'gerente', rotulo: 'Procurar o gerente do panetone', sobre: 'Ele abraçou você antes que dissesse alguma coisa.', clima: 14, rep: 4, estresse: 2 }
  ], { quando: (v, o) => madura(v, o, 'porta_livre', 1) }),
  caso('bri_infarto', 'brigada', 'O homem no corredor 7', 'Um homem caiu no corredor de massas. Não respira. A ambulância diz onze minutos.', [
    { id: 'massagem', rotulo: 'Massagem no peito, sem parar', sobre: 'Nove minutos contando em voz alta. O coração voltou no oitavo.', saude: -1, estresse: 8, rep: 5, feito: true, padrao: true },
    { id: 'revezar', rotulo: 'Ensinar um cliente ali mesmo e revezar', sobre: 'O rapaz do açougue conta com você. Os braços aguentam mais.', estresse: 6, rep: 4, feito: true }
  ]),
  caso('bri_simulado', 'brigada', 'O simulado que ninguém leva a sério', 'Dia de simulado de abandono. Metade ficou na mesa: "se fosse de verdade, eu levantava".', [
    { id: 'fumaca', rotulo: 'Repetir na semana seguinte, sem aviso e com fumaça de teatro', sobre: 'Saíram todos. Alguns, de sapato na mão.', desemp: 6, clima: -3, feito: true, padrao: true },
    { id: 'video', rotulo: 'Mostrar o tempo de cada andar no telão', sobre: 'O terceiro andar perdeu para o quinto. Virou competição.', desemp: 5, rep: 2 },
    { id: 'relatorio', rotulo: 'Escrever que correu bem', sobre: 'Correu, para quem saiu.', risco: { chance: 0.25, texto: 'A seguradora cruzou o relatório com as câmeras.', desemp: -9, clima: -6 } }
  ], { quando: v => ano(v) >= 1990 }),
  caso('bri_extintor', 'brigada', 'Cento e doze extintores', 'Na vistoria, trinta e um dos cento e doze extintores estão vencidos. A empresa que recarrega é do cunhado do diretor e já recebeu.', [
    { id: 'documento', rotulo: 'Fotografar as etiquetas e mandar a lista à direção', sobre: 'Trinta e uma fotos. Ninguém pode dizer que não viu.', clima: -5, rep: 3, feito: true, padrao: true },
    { id: 'quieto', rotulo: 'Falar só com o cunhado', sobre: 'Ele recarrega, sem graça, e fica devendo uma.', clima: 2, desemp: 2 },
    { id: 'etiqueta', rotulo: 'Trocar as etiquetas', sobre: 'Foi o que pediram.', din: 0.6, risco: { chance: 0.4, texto: 'O Corpo de Bombeiros testou um. Saiu um chiado e nada mais.', desemp: -14, estresse: 12 } }
  ]),
  caso('bri_plantao', 'brigada', 'Doze por trinta e seis', 'A escala dá um dia inteiro livre a cada dois. Uma casa de shows oferece cobrir as noites de folga.', [
    { id: 'descansar', rotulo: 'Usar a folga para descansar', sobre: 'O corpo agradece no próximo plantão.', saude: 2, estresse: -6, padrao: true },
    { id: 'uma', rotulo: 'Aceitar uma noite por semana', sobre: 'Dá para o aluguel.', din: 1, estresse: 3 },
    { id: 'todas', rotulo: 'Aceitar todas', sobre: 'Vinte e quatro horas em pé, dia sim, dia não.', din: 2.4, saude: -6, estresse: 9, risco: { chance: 0.3, texto: 'Dormiu em pé na ronda. Quem achou foi o supervisor.', clima: -10, desemp: -6 } }
  ], { chefia: true }),
  caso('bri_elevador', 'brigada', 'Presos entre o quarto e o quinto', 'Cinco pessoas presas no elevador, uma delas passando mal. O técnico chega em uma hora. Você tem a chave da casa de máquinas.', [
    { id: 'manual', rotulo: 'Fazer o nivelamento manual, com um colega na porta', sobre: 'Vinte minutos de alavanca. Foi treinado para isso.', estresse: 5, desemp: 5, rep: 3, feito: true, padrao: true },
    { id: 'voz', rotulo: 'Ficar na porta, conversando com eles até o técnico', sobre: 'Você aprende o nome dos cinco e o de um cachorro.', rep: 2, estresse: 3 },
    { id: 'forcar', rotulo: 'Forçar a porta e puxar um por um', sobre: 'O vão é de meio metro. O elevador pode andar.', risco: { chance: 0.25, texto: 'Andou um palmo. O pé da última ficou preso, e sarou.', desemp: -10, estresse: 14 } }
  ]),

  /* ================================================================ o estúdio */
  caso('dub_heroi', 'estudio', 'O teste para o desenho', 'Um estúdio procura a voz de um personagem de desenho: um tatu medroso que vira herói. São sessenta episódios. Você tem três falas para convencer.', [
    { id: 'gaguejar', rotulo: 'Dar a ele uma gagueira que some quando fica corajoso', sobre: 'Não estava no texto. A sala ficou quieta e depois riu.', rep: 4, feito: true, din: 1.2, marca: { id: 'voz_famosa', anos: 10 }, padrao: true },
    { id: 'original', rotulo: 'Imitar a voz do original', sobre: 'Perfeito. Igual a outros onze.', risco: { chance: 0.4, texto: 'Ficaram com você: combinava com o original.', din: 1.4 } },
    { id: 'recusar', rotulo: 'Passar a vez: a semana já tem um filme de guerra', sobre: 'Doze horas gritando "abaixem-se".', din: 0.5, saude: -1 }
  ], { quando: (v, o) => ano(v) >= 1960 && !tem(o, 'voz_famosa', ano(v)) }),
  caso('dub_heroi_volta', 'estudio', 'A voz da infância', 'No caixa do mercado, você disse "débito, por favor", e a moça levantou os olhos devagar. "Fala uma coisa do tatu?"', [
    { id: 'falar', rotulo: 'Falar com a voz do tatu', sobre: 'Ela chorou em cima da balança. A fila aplaudiu.', estresse: -12, rep: 3, feito: true, padrao: true },
    { id: 'evento', rotulo: 'Dizer que domingo tem encontro de fãs', sobre: 'Trezentas pessoas, e a mesma frase trezentas vezes.', din: 1.2, saude: -1, rep: 3 }
  ], { quando: (v, o) => madura(v, o, 'voz_famosa', 3) }),
  caso('dub_grito', 'estudio', 'Quarenta gritos', 'Videogame: quarenta gritos de morte, por queda, fogo, espada e afogamento. A garganta já arranha no décimo segundo.', [
    { id: 'dividir', rotulo: 'Pedir para dividir em três sessões', sobre: 'O estúdio reclama da agenda. A voz fica.', clima: -3, saude: 1, padrao: true },
    { id: 'tudo', rotulo: 'Fazer tudo hoje', sobre: 'Paga dobrado. Amanhã você fala por bilhete.', din: 0.9, risco: { chance: 0.35, texto: 'Um calo na corda vocal. Dois meses em silêncio, sem gravar.', saude: -6, din: -1.5, estresse: 10 } },
    { id: 'tecnica', rotulo: 'Aprender com uma fonoaudióloga a gritar sem rasgar', sobre: 'Existe técnica. Quase ninguém procura.', din: -0.4, desemp: 6, feito: true }
  ], { quando: v => ano(v) >= 1995 }),
  caso('dub_texto', 'estudio', 'A piada que não traduz', 'A piada depende de um trocadilho que só existe na outra língua. A boca do ator mexe por quatro segundos, e a tradução tem dois.', [
    { id: 'recriar', rotulo: 'Inventar outra piada que caiba na boca', sobre: 'Virou bordão em três estados.', rep: 3, desemp: 5, feito: true, padrao: true },
    { id: 'literal', rotulo: 'Gravar a tradução ao pé da letra', sobre: 'Fiel. Ninguém ri.', desemp: -1 },
    { id: 'riso', rotulo: 'Preencher com uma risada', sobre: 'Truque antigo da casa.', desemp: 2 }
  ]),
  caso('dub_ia', 'estudio', 'A cláusula', 'Na página onze do contrato novo, em letra pequena: a empresa pode usar a sua voz para "treinar e gerar conteúdo sintético, por prazo indeterminado".', [
    { id: 'riscar', rotulo: 'Riscar a cláusula e devolver', sobre: 'Alguns estúdios aceitam. Outros não ligam mais.', din: -0.5, rep: 3, padrao: true },
    { id: 'juntos', rotulo: 'Levar aos colegas: ou todos riscam, ou ninguém grava', sobre: 'Uma semana de estúdio parado e um grupo que não dorme.', estresse: 6, din: -0.8, rep: 5, feito: true, risco: { chance: 0.6, texto: 'Tiraram a cláusula do contrato de todo mundo.', din: 1.4 } },
    { id: 'assinar', rotulo: 'Assinar', sobre: 'O aluguel não lê contrato.', din: 1.2, risco: { chance: 0.45, texto: 'Você se ouviu num comercial que nunca gravou.', estresse: 12, din: -0.8 } }
  ], { quando: v => ano(v) >= 2022 }),
  caso('dub_vozerio', 'estudio', 'O vozerio', 'Hoje você é a multidão: feira, briga de bar, torcida e enterro, tudo no mesmo filme. Oito pessoas em volta de um microfone, e ninguém vai saber que você esteve ali.', [
    { id: 'historia', rotulo: 'Dar uma história a cada voz da multidão', sobre: 'O vendedor de peixe tinha uma filha. A direção pediu para subir o som dele.', rep: 3, desemp: 4, feito: true, padrao: true },
    { id: 'cache', rotulo: 'Fazer o serviço e receber', sobre: 'Quatro enterros por dia pagam a conta de luz.', din: 0.4 },
    { id: 'nome', rotulo: 'Pedir o nome nos créditos', sobre: 'Nunca puseram. Alguém tinha de ser o primeiro a pedir.', rep: 1, risco: { chance: 0.4, texto: 'Puseram. Letra miúda, três segundos, o seu nome inteiro.', estresse: -6 } }
  ]),
  caso('dub_gripe', 'estudio', 'A voz que não veio', 'Você acordou com meia voz. A sessão das dez é o último capítulo da novela estrangeira, e vai ao ar na sexta.', [
    { id: 'avisar', rotulo: 'Ligar às sete e avisar', sobre: 'Remarcaram para a noite, com chá, mel e cara feia.', rep: 1, estresse: 3, padrao: true },
    { id: 'usar', rotulo: 'Ir assim e propor que o personagem esteja rouco de chorar', sobre: 'Combinou com a cena. Teve quem achasse que era técnica.', desemp: 5, feito: true, risco: { chance: 0.3, texto: 'A voz acabou no meio do capítulo. Outra pessoa terminou o seu personagem.', din: -0.6, estresse: 8 } },
    { id: 'colega', rotulo: 'Indicar um colega de timbre parecido', sobre: 'Ele agradece. Você torce para ele não ser bom demais.', din: -0.4, rep: 2 }
  ], { quando: v => ano(v) >= 1965 }),
  caso('dub_conta', 'estudio', 'O estúdio que paga em noventa dias', 'Três trabalhos entregues, nenhum pago. O estúdio liga oferecendo o quarto, com urgência.', [
    { id: 'receber', rotulo: 'Só entrar no estúdio com o atrasado na conta', sobre: 'Reclamaram, e pagaram na mesma tarde.', din: 0.9, rep: 1, padrao: true },
    { id: 'gravar', rotulo: 'Gravar e cobrar tudo junto depois', sobre: 'Noventa dias. Depois, mais trinta.', estresse: 6, risco: { chance: 0.35, texto: 'O estúdio fechou. A chave está com o senhorio e o seu dinheiro, com ninguém.', din: -1.2, estresse: 8 } },
    { id: 'juntar', rotulo: 'Descobrir quem mais está sem receber', sobre: 'Eram dezenove. Dezenove vozes numa sala de espera se ouvem bem.', rep: 3, din: 0.7, feito: true }
  ]),
  caso('dub_original', 'estudio', 'O ator que você dubla', 'O ator que você dubla há anos morreu. Pedem uma mensagem para o telejornal, na voz que o país conhece como dele.', [
    { id: 'gravar', rotulo: 'Gravar, falando de si, e não por ele', sobre: '"Emprestei a ele a minha voz. Ele me emprestou o resto."', estresse: -2, rep: 4, feito: true, padrao: true },
    { id: 'recusar', rotulo: 'Recusar: a voz era dele, você só traduzia', sobre: 'Entenderam. Você ficou ouvindo as fitas em casa.', estresse: 3, rep: 1 }
  ], { quando: v => nivel(v) >= 3 }),
  caso('dub_direcao', 'estudio', 'A estrela no microfone', 'Para o filme do verão, o estúdio impôs uma celebridade que nunca dublou. A primeira fala saiu lida como bula de remédio. Você dirige.', [
    { id: 'ensinar', rotulo: 'Apagar a luz do estúdio e atuar com ela, cena por cena', sobre: 'Três dias a mais. No quarto, ela se esqueceu do papel.', estresse: 6, desemp: 7, feito: true, padrao: true },
    { id: 'cortar', rotulo: 'Reduzir as falas dela ao mínimo', sobre: 'O cartaz continua com o rosto. O filme melhora.', desemp: 4, rep: -1 },
    { id: 'trocar', rotulo: 'Dizer ao estúdio que não serve', sobre: 'Alguém tinha que dizer.', rep: 2, risco: { chance: 0.5, texto: 'Tiraram a direção de você, não a estrela.', din: -1.8, estresse: 8 } }
  ], { quando: v => oc(v)?.id === 'diretor_dublagem' }),

  /* ================================================================ a assistência */
  caso('soc_acolher', 'assistencia', 'Três irmãos', 'O juiz pede o seu parecer sobre três irmãos encontrados sozinhos em casa há dois dias. A mãe apareceu: trabalhava em duas casas e a vizinha que cuidava deles adoeceu.', [
    { id: 'apoio', rotulo: 'Parecer pela família: creche, renda e visita toda semana', sobre: 'Dá dez vezes mais trabalho que o abrigo. A mãe dorme na cadeira da sua sala.', estresse: 8, rep: 4, feito: true, marca: { id: 'caso_familia', anos: 8 }, padrao: true },
    { id: 'avo', rotulo: 'Procurar a avó no interior e pedir a guarda provisória', sobre: 'Ficam juntos, longe da mãe.', estresse: 5, rep: 2 },
    { id: 'abrigo', rotulo: 'Parecer pelo abrigo, até a mãe se organizar', sobre: 'Ninguém pode culpar você. Os três ficam em lugares diferentes.', estresse: 7, risco: { chance: 0.4, texto: 'O do meio parou de falar por quatro meses.', estresse: 12 } }
  ], { quando: (v, o) => !tem(o, 'caso_familia', ano(v)) }),
  caso('soc_acolher_volta', 'assistencia', 'A mais velha', 'A mais velha dos três irmãos está na sua porta, com o uniforme do primeiro emprego. Quer saber que faculdade você fez.', [
    { id: 'contar', rotulo: 'Fechar a porta e contar tudo, inclusive o salário', sobre: 'Ela anotou. O salário não a assustou.', estresse: -12, feito: true, padrao: true },
    { id: 'inscrever', rotulo: 'Fazer a inscrição com ela, ali mesmo', sobre: 'No campo do motivo, ela escreveu o seu nome.', estresse: -10, rep: 2 }
  ], { quando: (v, o) => madura(v, o, 'caso_familia', 4) }),
  caso('soc_cadastro', 'assistencia', 'Um item da lista', 'A renda da família passa do limite do benefício por uma diferença que paga dois quilos de arroz. O sistema não deixa. Você preenche o sistema.', [
    { id: 'norma', rotulo: 'Procurar na norma a despesa que pode ser descontada', sobre: 'Existe: o remédio contínuo do avô. Página 84.', desemp: 5, rep: 3, feito: true, padrao: true },
    { id: 'arredondar', rotulo: 'Digitar um pouco menos', sobre: 'Dois quilos de arroz.', rep: 1, risco: { chance: 0.25, texto: 'A auditoria cruzou os dados. Perderam o benefício e você respondeu a uma sindicância.', desemp: -12, estresse: 12 } },
    { id: 'negar', rotulo: 'Negar', sobre: 'É a regra. Ela agradece, o que é pior.', estresse: 7 }
  ], { quando: v => ano(v) >= 1995 }),
  caso('soc_rua', 'assistencia', 'A noite mais fria', 'Cinco graus. Um homem de uns sessenta anos não quer ir ao abrigo: lá não entra a cachorra.', [
    { id: 'cachorra', rotulo: 'Convencer o abrigo a aceitar a cachorra', sobre: 'Quatro ligações e um favor antigo. Dormiram os dois.', estresse: 4, rep: 4, feito: true, padrao: true },
    { id: 'cobertor', rotulo: 'Trazer cobertor, sopa e voltar às três da manhã', sobre: 'Você voltou. Ele riu do seu gorro.', saude: -1, estresse: 3, rep: 2 },
    { id: 'proximo', rotulo: 'Registrar a recusa e ir ao próximo', sobre: 'Há mais nove na lista.', estresse: 6, risco: { chance: 0.25, texto: 'De manhã, a cachorra estava sozinha.', estresse: 16 } }
  ]),
  caso('soc_politico', 'assistencia', 'A foto da entrega', (_v, o) => `Às vésperas da eleição, ${nomeCol(o, 'chefe', 'a coordenação')} avisa que as cestas só serão entregues na sexta, com o candidato e um fotógrafo. São para famílias que não têm o que comer hoje, terça.`, [
    { id: 'entregar', rotulo: 'Entregar na terça', sobre: 'Sexta, o candidato tirou foto com caixas vazias.', clima: -10, rep: 5, feito: true },
    { id: 'metade', rotulo: 'Entregar hoje às mais urgentes e guardar o resto', sobre: 'Uma lista que ninguém devia ter de fazer.', clima: -3, rep: 2, estresse: 4, padrao: true },
    { id: 'sexta', rotulo: 'Esperar a sexta', sobre: 'Ordem de cima.', clima: 6, estresse: 6 }
  ], { chefia: true }),
  caso('soc_ameaca', 'assistencia', 'O marido no portão', 'O marido da mulher que você encaminhou à casa protegida está no portão do trabalho. Só quer saber "onde ela foi".', [
    { id: 'policia', rotulo: 'Não dizer nada, chamar a polícia e trocar o seu trajeto', sobre: 'Um mês saindo por outra porta.', estresse: 8, rep: 3, padrao: true },
    { id: 'equipe', rotulo: 'Descer com a equipe inteira', sobre: 'Sete pessoas de crachá. Ele olha para cada uma e vai embora.', estresse: 4, colega: { papel: 'parceiro', d: 12 }, feito: true },
    { id: 'conversar', rotulo: 'Conversar com ele', sobre: 'Às vezes há um homem ali para ouvir.', risco: { chance: 0.35, texto: 'Quebrou o vidro do seu carro e os seus óculos.', saude: -4, estresse: 14, din: -0.4 } }
  ], { quando: v => ano(v) >= 1986 }),
  caso('soc_cansaco', 'assistencia', 'Levar para casa', 'Você sonhou de novo com um caso. Na mesa há cento e dez pastas; o recomendado são quarenta.', [
    { id: 'grupo', rotulo: 'Montar uma roda quinzenal com a equipe, para falar dos casos', sobre: 'Na primeira, ninguém fala. Na terceira, ninguém sai.', estresse: -10, colega: { papel: 'parceiro', d: 10 }, feito: true, padrao: true },
    { id: 'recusar', rotulo: 'Recusar pasta nova enquanto não fechar uma', sobre: 'A fila anda para o lado.', clima: -6, estresse: -6 },
    { id: 'levar', rotulo: 'Levar pastas para casa', sobre: 'O domingo também tem problemas.', desemp: 5, estresse: 10, saude: -2 }
  ]),
  caso('soc_projeto', 'assistencia', 'A verba do edital', 'Saiu um edital que paga um projeto por dois anos. Dá para reabrir a cozinha comunitária ou o reforço das crianças. Não os dois.', [
    { id: 'perguntar', rotulo: 'Perguntar ao bairro, numa assembleia', sobre: 'Três horas, e ganhou a cozinha — com uma mesa para o reforço.', rep: 4, feito: true, estresse: 3, padrao: true },
    { id: 'cozinha', rotulo: 'Escolher a cozinha', sobre: 'Quem tem fome não faz lição.', desemp: 4 },
    { id: 'reforco', rotulo: 'Escolher o reforço', sobre: 'A fome volta amanhã. A série perdida, não.', desemp: 4 }
  ], { quando: v => nivel(v) >= 4 }),

  /* ================================================================ a biologia */
  caso('bio_especie', 'campo_bio', 'O bicho da armadilha fotográfica', 'Entre quatrocentas fotos de folha e de galho, uma: um gato-do-mato que não se via naquela região havia trinta anos.', [
    { id: 'confirmar', rotulo: 'Voltar por mais dois meses, até ter certeza', sobre: 'Carrapato, chuva e, na nona semana, ele de novo, de frente.', saude: -1, estresse: 2, rep: 5, feito: true, marca: { id: 'especie', anos: 9 }, padrao: true },
    { id: 'publicar', rotulo: 'Publicar já, com a foto que tem', sobre: 'A imagem é tremida. A manchete, não.', rep: 3, risco: { chance: 0.35, texto: 'Um especialista jura que é um gato doméstico molhado. A discussão dura o ano todo.', desemp: -6, estresse: 6 } },
    { id: 'guardar', rotulo: 'Anotar e não contar o lugar a ninguém', sobre: 'Caçador também lê artigo.', rep: 1, estresse: -2 }
  ], { quando: (v, o) => ano(v) >= 1990 && !tem(o, 'especie', ano(v)) }),
  caso('bio_especie_volta', 'campo_bio', 'O decreto', 'A mata onde você fotografou o bicho vai virar área protegida. No texto do decreto, no segundo parágrafo, está a sua foto.', [
    { id: 'ir', rotulo: 'Ir à assinatura, com a bota suja de lama', sobre: 'Ninguém mais ali tinha estado na mata.', estresse: -10, rep: 4, feito: true, padrao: true },
    { id: 'mata', rotulo: 'Ir para a mata nesse dia', sobre: 'Ele não apareceu. Estava tudo bem.', estresse: -14 }
  ], { quando: (v, o) => madura(v, o, 'especie', 3) }),
  caso('bio_laudo', 'campo_bio', 'O laudo do loteamento', (_v, o) => `A empresa que pagou o estudo quer que o laudo diga "nascente intermitente". Você viu a água correr na seca. ${nomeCol(o, 'chefe', 'A chefia')} pede "um pouco de boa vontade".`, [
    { id: 'perene', rotulo: 'Escrever o que viu, com data e foto', sobre: 'O loteamento recua cinquenta metros. A empresa não volta a contratar.', clima: -7, rep: 5, feito: true, padrao: true },
    { id: 'segunda', rotulo: 'Pedir uma segunda vistoria, com outro profissional', sobre: 'Dois nomes embaixo da mesma verdade.', estresse: 3, rep: 2, clima: -2 },
    { id: 'intermitente', rotulo: 'Escrever "intermitente"', sobre: 'Uma palavra.', clima: 8, din: 1, risco: { chance: 0.35, texto: 'As primeiras casas alagaram. O conselho profissional abriu processo com o seu registro na capa.', desemp: -14, estresse: 14 } }
  ], { quando: v => ano(v) >= 1986, chefia: true }),
  caso('bio_escola', 'campo_bio', 'A cobra no pátio', 'Uma escola liga: há uma cobra no pátio e o zelador está com a enxada na mão. Não é venenosa, e está com mais medo que todos.', [
    { id: 'aula', rotulo: 'Ir e transformar em aula', sobre: 'Quarenta crianças e uma cobra calma. A diretora ficou no carro.', estresse: -3, rep: 3, feito: true, padrao: true },
    { id: 'buscar', rotulo: 'Recolher e soltar na mata', sobre: 'Vinte minutos, uma caixa e um buraco na tampa.', rep: 1 },
    { id: 'telefone', rotulo: 'Explicar por telefone que não é venenosa', sobre: 'O zelador não estava na linha.', risco: { chance: 0.5, texto: 'A enxada chegou antes.', estresse: 6 } }
  ]),
  caso('bio_campo', 'campo_bio', 'Vinte e um dias no mato', 'A coleta da estação seca são três semanas de barraca, sem sinal de telefone. Em casa, há um aniversário no meio.', [
    { id: 'ir', rotulo: 'Ir as três semanas', sobre: 'A série de dados fica completa. O bolo, em foto.', desemp: 6, estresse: 3, din: 0.5 },
    { id: 'metade', rotulo: 'Dividir a campanha com outra pessoa da equipe', sobre: 'Dez dias cada um. A planilha estranha a letra.', colega: { papel: 'parceiro', d: 8 }, desemp: 2, padrao: true },
    { id: 'ficar', rotulo: 'Ficar para o aniversário', sobre: 'A seca volta no ano que vem. A idade, não.', estresse: -8, clima: -4 }
  ]),
  caso('bio_mancha', 'campo_bio', 'Peixe boiando', 'O rio amanheceu com peixe morto por dois quilômetros. Rio acima há uma fábrica. A sua coleta de amanhã vai dizer o que foi — e a fábrica é cliente.', [
    { id: 'hoje', rotulo: 'Coletar hoje, antes que a água limpe a prova', sobre: 'De lanterna, com água na cintura. O laudo não deixou dúvida.', saude: -1, estresse: 6, rep: 6, clima: -5, feito: true, padrao: true },
    { id: 'orgao', rotulo: 'Avisar o órgão ambiental e entregar o caso', sobre: 'Quem coleta não é quem recebe da fábrica.', rep: 3 },
    { id: 'amanha', rotulo: 'Coletar amanhã, como estava marcado', sobre: 'Choveu à noite. O laudo deu normal.', clima: 4, estresse: 8 }
  ]),
  caso('bio_museu', 'campo_bio', 'A gaveta de 1911', 'Na coleção do museu, uma gaveta que ninguém abre desde 1911: borboletas, com etiqueta à mão. Metade não existe mais em lugar nenhum.', [
    { id: 'catalogar', rotulo: 'Catalogar nas horas vagas', sobre: 'Um ano de noites. Oitocentos nomes.', estresse: -4, rep: 3, feito: true, padrao: true },
    { id: 'verba', rotulo: 'Escrever um projeto e pedir verba', sobre: 'A resposta vem no ano que vem, se vier.', estresse: 2, risco: { chance: 0.45, texto: 'Aprovaram. A gaveta ganhou climatização, e você, dois bolsistas.', desemp: 8 } },
    { id: 'fechar', rotulo: 'Fechar com cuidado', sobre: 'Quem abriu por último também deve ter pensado nisso.', estresse: -1 }
  ]),
  caso('bio_equipe', 'campo_bio', 'A foto do estagiário', 'O estagiário publicou uma foto abraçado a um bicho da pesquisa. Teve quarenta mil curtidas. É contra tudo o que a licença permite.', [
    { id: 'apagar', rotulo: 'Mandar apagar e explicar por quê, com a norma na mesa', sobre: 'Ele chorou e entendeu. Os curtidores, não.', rep: 1, colega: { papel: 'novato', d: 4 }, padrao: true },
    { id: 'usar', rotulo: 'Fazê-lo gravar outro vídeo, contando o erro', sobre: 'Setenta mil. Desta vez, com a distância certa.', rep: 4, feito: true },
    { id: 'desligar', rotulo: 'Encerrar o estágio', sobre: 'O órgão ambiental aprova. A equipe fica muda.', clima: -3, colega: { papel: 'novato', d: -30 } }
  ], { quando: v => nivel(v) >= 4 && ano(v) >= 2012 })
];

CASOS48.push(...CASOS66);
Object.assign(MARCAS56, MARCAS66);

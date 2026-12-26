/**
 * VIDA 57 · fase 6: os casos da estrada. Aparecem no meio de um frete (o dono do caminhão, da van, do ônibus) ou no ano
 * de quem dirige o veículo dos outros (o motorista empregado). Cada saída diz o efeito antes da escolha, com o tamanho
 * do risco quando há risco. Só dados: quem aplica é `estrada57`, pela mão `Mao57`.
 */
import type { Rng } from '../../rng';
import { dinheiro } from '../../texto';

/** O que um caso pode fazer (a mão do motor). Os valores em dinheiro são reais e ditos no texto da saída. */
export interface Mao57 {
  /** Entra (positivo) ou sai (negativo) da conta. */
  dinheiro(valor: number): void;
  /** Muda o que o frete paga, em fração do valor bruto (0.06 = seis por cento a mais; -1 = o frete não é pago). */
  frete(fracao: number): void;
  estresse(d: number): void;
  feliz(d: number): void;
  saude(d: number): void;
  /** O desempenho no emprego (só para quem é empregado). */
  desempenho(d: number): void;
  /** Desgasta o veículo: pontos de motor e de pneu. */
  motor(d: number): void;
  pneus(d: number): void;
  /** O veículo fica parado até pagar o conserto. */
  quebrar(custo: number): void;
}
export interface CtxCaso57 { ano: number; br: boolean; bruto: number; salario: number; revisao: number; pneus: number; carga?: string; uso?: 'carga' | 'gente' }
export interface SaidaCaso57 { id: string; r: string; e: (c: CtxCaso57) => string; fazer: (m: Mao57, c: CtxCaso57, r: Rng) => string }
export interface CasoEstrada57 {
  id: string;
  para: 'carga' | 'gente' | 'emp_onibus' | 'emp_caminhao';
  desde?: number; ate?: number; br?: boolean;
  /** Só com estas cargas ou serviços. */
  cargas?: string[];
  t: string;
  x: (c: CtxCaso57) => string;
  o: SaidaCaso57[];
}

const R = dinheiro;
const pc = (c: CtxCaso57, f: number) => Math.round(c.bruto * f / 10) * 10;
const S = (id: string, r: string, e: string | ((c: CtxCaso57) => string), fazer: SaidaCaso57['fazer']): SaidaCaso57 => ({ id, r, e: typeof e === 'string' ? () => e : e, fazer });

export const CASOS_ESTRADA57: CasoEstrada57[] = [
  /* ------------------------------------------------------------ o dono do caminhão, no meio do frete */
  { id: 'e57_fila_porto', para: 'carga', cargas: ['conteiner', 'graos'], t: 'A fila do porto',
    x: () => 'Três dias parado na fila para descarregar. O pátio não tem sombra nem banheiro, e o contrato não fala em estadia.',
    o: [
      S('cobrar', 'Cobrar a estadia de quem contratou', c => `Metade de chance de receber ${R(pc(c, 0.05))} a mais; na outra metade, nada muda e o cliente fica contrariado.`, (m, _c, r) => { if (r.chance(0.5)) { m.frete(0.05); return 'A estadia veio na nota, depois de duas ligações.'; } return 'Disseram que estadia não estava combinada. Você descarregou e foi embora.'; }),
      S('esperar', 'Esperar calado', () => `Custa ${R(330)} de comida e de banho pagos no pátio. Sem risco.`, m => { m.dinheiro(-330); m.estresse(4); return 'Três dias de cadeira de praia ao lado do pneu. A carga desceu na quarta de manhã.'; }),
      S('despachante', 'Pagar o despachante que "agiliza"', () => `Custa ${R(400)}. Descarrega no mesmo dia.`, m => { m.dinheiro(-400); return 'O caminhão entrou por outro portão. Ninguém explicou, e você não perguntou.'; })
    ] },
  { id: 'e57_serra', para: 'carga', cargas: ['eletronicos', 'seca', 'frigorifica', 'combustivel'], t: 'A serra à noite',
    x: () => 'O posto avisou pelo rádio: nesta semana roubaram dois caminhões na serra, depois de escurecer. Você chega lá às oito da noite.',
    o: [
      S('posto', 'Dormir no posto com vigia e subir de manhã', () => `Custa ${R(300)} de pátio e de atraso. Sem risco.`, m => { m.dinheiro(-300); return 'Você subiu a serra com sol. Passou pelo lugar onde os outros foram parados.'; }),
      S('seguir', 'Subir à noite para ganhar o prazo', c => `Três em quatro: chega antes e recebe ${R(pc(c, 0.05))} de prêmio. Uma em quatro: a carga é levada, e o frete não é pago.`, (m, _c, r) => { if (r.chance(0.75)) { m.frete(0.05); return 'A serra estava vazia. Você entregou com meio dia de folga.'; } m.frete(-1); m.estresse(18); return 'Dois carros fecharam o caminhão na terceira curva. Deixaram você no acostamento, sem a carga e sem o celular.'; }),
      S('comboio', 'Esperar outros caminhões e subir em comboio', () => `Custa ${R(220)} de espera. O risco cai para quase nada.`, m => { m.dinheiro(-220); return 'Subiram seis juntos, de farol alto. Ninguém parou.'; })
    ] },
  { id: 'e57_balanca', para: 'carga', t: 'O peso a mais',
    x: () => 'Na hora de carregar, o encarregado oferece pôr mais carga do que o caminhão pode levar. "Todo mundo leva."',
    o: [
      S('levar', 'Levar o excesso', c => `Paga ${R(pc(c, 0.08))} a mais. Uma em três: a balança está aberta, e a multa de ${R(1500)} é sua. Gasta mais pneu e mais motor.`, (m, _c, r) => { m.frete(0.08); m.pneus(-5); m.motor(-3); if (r.chance(0.33)) { m.dinheiro(-1500); return 'A balança estava aberta. Multa, e duas horas descarregando o excesso no pátio.'; } return 'A balança estava fechada. O caminhão subiu a serra gemendo.'; }),
      S('recusar', 'Levar só o que o caminhão pode', 'Nada muda. O encarregado reclama.', () => 'Você carregou o peso certo. O encarregado anotou alguma coisa na prancheta.')
    ] },
  { id: 'e57_chapa', para: 'carga', cargas: ['seca', 'hortifruti', 'mudanca', 'frigorifica'], t: 'A descarga',
    x: () => 'O cliente não tem ninguém para descarregar. Na esquina, três homens esperam serviço: os chapas.',
    o: [
      S('chapa', 'Pagar os chapas', () => `Custa ${R(350)}. Descarrega em duas horas.`, m => { m.dinheiro(-350); return 'Em duas horas o baú estava vazio. Um deles conhecia a cidade inteira e ensinou o caminho de volta.'; }),
      S('sozinho', 'Descarregar sozinho', 'Não custa dinheiro. Custa as costas e o dia.', m => { m.estresse(6); m.saude(-2); return 'Você descarregou sozinho até escurecer. As costas avisaram por uma semana.'; })
    ] },
  { id: 'e57_sem_dormir', para: 'carga', ate: 2011, t: 'O prazo e o sono',
    x: () => 'Para entregar no prazo, só rodando a noite inteira. No balcão do posto vendem o comprimido que tira o sono: o rebite.',
    o: [
      S('rodar', 'Rodar a noite com o rebite', c => `Entrega no prazo e recebe ${R(pc(c, 0.06))} de prêmio. Uma em seis: você dorme ao volante. Faz mal à saúde.`, (m, c, r) => { m.saude(-4); if (r.chance(0.17)) { m.frete(-0.5); m.quebrar(c.revisao * 2.5); m.saude(-10); return 'Você acordou com o barulho do acostamento. O caminhão parou no barranco. Metade da carga se salvou.'; } m.frete(0.06); return 'Entregou no prazo, com os olhos ardendo e o coração disparado.'; }),
      S('dormir', 'Parar e dormir', 'Perde o prêmio do prazo. Sem risco.', m => { m.estresse(-2); return 'Você dormiu seis horas na cabine. Entregou com meio dia de atraso; ninguém morreu por isso.'; })
    ] },
  { id: 'e57_descanso', para: 'carga', desde: 2012, t: 'A hora de parar',
    x: c => `O cliente quer a carga amanhã cedo. ${c.br ? 'A lei manda parar onze horas a cada dia, e o tacógrafo registra tudo.' : 'A regra de descanso manda parar, e o registrador marca tudo.'}`,
    o: [
      S('rodar', 'Rodar direto', c => `Recebe ${R(pc(c, 0.06))} de prêmio. Uma em três: a fiscalização lê o tacógrafo, e a multa de ${R(1200)} é sua. Uma em oito: o sono vence.`, (m, c, r) => { if (r.chance(0.125)) { m.frete(-0.5); m.quebrar(c.revisao * 2.5); m.saude(-10); return 'Você cochilou numa reta. O caminhão saiu da pista devagar, e isso salvou a sua vida.'; } m.frete(0.06); if (r.chance(0.33)) { m.dinheiro(-1200); return 'Entregou no prazo. No posto fiscal, leram o disco: multa por jornada.'; } return 'Entregou no prazo. O corpo cobrou no dia seguinte.'; }),
      S('parar', 'Parar as onze horas', 'Perde o prêmio. Sem risco, e sem multa.', () => 'Você parou. O cliente reclamou ao telefone e recebeu a carga à tarde.')
    ] },
  { id: 'e57_casa', para: 'carga', t: 'A data em casa',
    x: () => 'A rota passa a cento e vinte quilômetros de casa, justo no dia de uma data da família. Desviar custa diesel e meio dia.',
    o: [
      S('desviar', 'Desviar e passar em casa', () => `Custa ${R(600)} de diesel e de atraso. Faz bem a você e a quem espera.`, m => { m.dinheiro(-600); m.feliz(6); m.estresse(-4); return 'Você estacionou o caminhão na rua de casa e ficou até a hora do bolo.'; }),
      S('ligar', 'Ligar do posto', 'Não custa nada. A saudade pesa.', m => { m.estresse(3); m.feliz(-3); return 'Você ligou do posto, com o barulho da pista atrás. Cantaram os parabéns pelo telefone.'; })
    ] },
  { id: 'e57_paralisacao', para: 'carga', desde: 2018, ate: 2018, br: true, t: 'A paralisação',
    x: () => 'Maio de 2018. Os caminhoneiros pararam o país por causa do preço do diesel. Há bloqueio na estrada à frente, e a sua carga tem prazo.',
    o: [
      S('parar', 'Parar junto', c => `O frete atrasa dez dias: você perde ${R(pc(c, 0.3))}. Fica entre os seus.`, (m) => { m.frete(-0.3); m.feliz(3); return 'Dez dias de acostamento, panela coletiva e rádio ligado. Quando abriu, o governo tinha prometido o piso do frete.'; }),
      S('furar', 'Tentar passar', () => `Recebe o frete inteiro. Uma em três: o caminhão é apedrejado, e o conserto de ${R(2500)} é seu.`, (m, _c, r) => { if (r.chance(0.33)) { m.dinheiro(-2500); m.estresse(10); return 'Passou, com o para-brisa quebrado e o retrovisor pendurado.'; } m.estresse(5); return 'Passou de madrugada, por uma estrada de terra. Ninguém viu.'; })
    ] },
  { id: 'e57_tacografo', para: 'carga', desde: 1998, br: true, t: 'O tacógrafo vencido',
    x: () => 'A aferição do tacógrafo venceu no mês passado. Regularizar toma uma manhã; a fiscalização na divisa é certa em alguns dias e ausente em outros.',
    o: [
      S('aferir', 'Aferir antes de sair', () => `Custa ${R(280)}. Sem risco.`, m => { m.dinheiro(-280); return 'Selo novo no aparelho. Na divisa, o fiscal olhou e mandou seguir.'; }),
      S('seguir', 'Seguir assim', () => `Uma em três: multa de ${R(900)}.`, (m, _c, r) => { if (r.chance(0.33)) { m.dinheiro(-900); return 'O fiscal pediu o certificado. Multa.'; } return 'A divisa estava sem fiscal.'; })
    ] },
  { id: 'e57_pneu', para: 'carga', t: 'O pneu no acostamento',
    x: () => 'Um pneu estourou no meio do nada. O estepe está careca. O borracheiro mais perto cobra o que quer.',
    o: [
      S('borracheiro', 'Comprar um pneu do borracheiro', c => `Custa ${R(c.pneus * 0.14)}. Sem risco.`, (m, c) => { m.dinheiro(-c.pneus * 0.14); return 'O borracheiro tinha um pneu de meia-vida pelo preço de um novo. Você pagou.'; }),
      S('estepe', 'Seguir com o estepe careca', 'Não custa nada agora. Uma em três: estoura de novo, e o guincho e o atraso levam um quinto do frete.', (m, _c, r) => { m.pneus(-4); if (r.chance(0.33)) { m.frete(-0.2); return 'O estepe durou oitenta quilômetros. Guincho, e a carga chegou um dia depois.'; } return 'O estepe aguentou até a cidade.'; })
    ] },
  /* ------------------------------------------------------------ o dono da van, do micro e do ônibus */
  { id: 'e57_passageiro_mal', para: 'gente', t: 'O passageiro passou mal',
    x: () => 'No meio do caminho, um passageiro idoso ficou pálido e parou de responder direito. O hospital mais perto fica a quarenta quilômetros, fora da rota.',
    o: [
      S('desviar', 'Desviar para o hospital', () => `Custa ${R(300)} de diesel e de atraso. Os outros esperam.`, m => { m.dinheiro(-300); m.feliz(3); return 'Você deixou o senhor no pronto-socorro e esperou a filha chegar. O resto do grupo não reclamou.'; }),
      S('seguir', 'Seguir até o destino', 'Não custa nada. Três em dez: era grave, e o peso é seu.', (m, _c, r) => { if (r.chance(0.3)) { m.estresse(14); m.feliz(-6); return 'No destino, a ambulância já esperava. O senhor ficou internado. A família perguntou por que não pararam antes.'; } return 'Era pressão baixa. No destino, ele já pedia café.'; })
    ] },
  { id: 'e57_lotacao', para: 'gente', t: 'Mais gente do que lugares',
    x: () => 'Apareceram mais passageiros do que poltronas. Dizem que vão em pé, sem problema, e pagam.',
    o: [
      S('levar', 'Levar em pé', c => `Paga ${R(pc(c, 0.08))} a mais. Uma em quatro: fiscalização, e a multa de ${R(1200)} é sua.`, (m, _c, r) => { m.frete(0.08); if (r.chance(0.25)) { m.dinheiro(-1200); return 'O posto da polícia rodoviária contou as cabeças. Multa, e os de pé desceram ali mesmo.'; } return 'Foram em pé, segurando nos bancos. Ninguém parou o veículo.'; }),
      S('sentado', 'Só quem tem lugar', 'Nada muda.', () => 'Você fechou a porta com todo mundo sentado. Os que ficaram reclamaram na calçada.')
    ] },
  { id: 'e57_licenca', para: 'gente', cargas: ['turismo', 'fretamento', 'romaria'], t: 'A autorização de viagem',
    x: () => 'A autorização para fretamento entre cidades venceu. Tirar outra custa e demora uma semana; a viagem é depois de amanhã.',
    o: [
      S('tirar', 'Pagar a taxa de urgência', () => `Custa ${R(900)}. Sem risco.`, m => { m.dinheiro(-900); return 'O papel saiu na véspera. Ficou no porta-luvas, e ninguém pediu para ver.'; }),
      S('sem', 'Viajar sem o papel', () => `Uma em três: o veículo é retido, a multa é de ${R(3000)} e o frete não é pago.`, (m, _c, r) => { if (r.chance(0.33)) { m.dinheiro(-3000); m.frete(-1); m.estresse(12); return 'A fiscalização parou o veículo na saída da cidade. Os passageiros voltaram de táxi, por sua conta.'; } return 'Ninguém parou. Você tirou o papel na semana seguinte.'; })
    ] },
  { id: 'e57_crianca', para: 'gente', cargas: ['escolar'], t: 'A criança que ninguém buscou',
    x: () => 'Última parada da tarde. A casa está fechada, e ninguém atende o telefone. A menina de sete anos olha para você.',
    o: [
      S('esperar', 'Esperar com ela até alguém chegar', 'Custa a sua noite. Os pais não esquecem.', m => { m.estresse(4); m.feliz(4); return 'A mãe chegou às oito, de uniforme, pedindo desculpas. No dia seguinte, três vizinhos pediram vaga na van.'; }),
      S('escola', 'Voltar e deixar na escola', 'Segue a regra. Sem custo.', () => 'A diretora ficou com a menina e ligou para a avó. Você fez o que estava no contrato.')
    ] },
  { id: 'e57_ar', para: 'gente', desde: 1990, t: 'O ar-condicionado parou',
    x: () => 'Verão, estrada, e o ar-condicionado parou na segunda hora de viagem. As janelas não abrem.',
    o: [
      S('consertar', 'Parar numa oficina de beira de estrada', () => `Custa ${R(1200)} e duas horas.`, m => { m.dinheiro(-1200); return 'Duas horas de sombra de posto. O ar voltou, e a viagem seguiu.'; }),
      S('seguir', 'Seguir com as saídas de teto abertas', c => `Não custa agora. Os passageiros pedem desconto: você devolve ${R(pc(c, 0.05))}.`, m => { m.frete(-0.05); return 'Chegaram suados e irritados. Você devolveu parte da passagem sem discutir.'; })
    ] },
  { id: 'e57_assalto_estrada', para: 'gente', cargas: ['turismo', 'rodoviaria', 'linha'], t: 'A parada da madrugada',
    x: () => 'Os passageiros querem parar para comer. O único lugar aberto a esta hora é um posto sem movimento, numa região com histórico de assalto a ônibus.',
    o: [
      S('parar', 'Parar ali mesmo', 'Uma em cinco: assalto. Ninguém se fere, e você devolve um décimo do frete aos passageiros.', (m, _c, r) => { if (r.chance(0.2)) { m.frete(-0.1); m.estresse(12); return 'Três homens entraram pelo corredor. Levaram carteiras e celulares em quatro minutos.'; } return 'O posto estava vazio e a comida era ruim. Só isso.'; }),
      S('adiante', 'Seguir uma hora até o posto grande', 'Sem risco. Os passageiros reclamam da fome.', m => { m.estresse(2); return 'Uma hora de reclamação. No posto grande, havia polícia na porta e pão de queijo quente.'; })
    ] },
  /* ------------------------------------------------------------ o motorista empregado */
  { id: 'e57_dobra', para: 'emp_onibus', t: 'A dobra',
    x: () => 'Faltou um colega. O fiscal pede que você dobre o turno: dezesseis horas ao volante, com hora extra.',
    o: [
      S('dobrar', 'Dobrar', c => `Entra ${R(c.salario * 0.4)} de hora extra. O corpo sente.`, (m, c) => { m.dinheiro(c.salario * 0.4); m.estresse(8); m.desempenho(3); return 'Você rodou até meia-noite. O fiscal anotou o favor.'; }),
      S('recusar', 'Dizer que não aguenta', 'Sem dinheiro a mais. O fiscal não gosta.', m => { m.desempenho(-4); return 'O fiscal fechou a cara e foi procurar outro.'; })
    ] },
  { id: 'e57_assalto_linha', para: 'emp_onibus', t: 'O assalto na linha',
    x: () => 'Segundo assalto no mês, na mesma curva. Levaram o dinheiro da roleta e o seu relógio. A empresa pergunta se você continua na linha.',
    o: [
      S('ficar', 'Continuar na linha', 'Nada muda no emprego. O medo vai junto todo dia.', m => { m.estresse(10); m.desempenho(2); return 'Você continuou. Passou a olhar o retrovisor de dentro mais do que o de fora.'; }),
      S('trocar', 'Pedir outra linha', 'O chefe atende, de má vontade. A cabeça descansa.', m => { m.desempenho(-2); m.estresse(-3); return 'Deram a linha do centro, a do trânsito parado. Ninguém assalta ônibus parado.'; })
    ] },
  { id: 'e57_greve', para: 'emp_onibus', t: 'A greve',
    x: () => 'A assembleia votou greve por reajuste. A empresa avisou que desconta os dias e anota quem parou.',
    o: [
      S('parar', 'Parar com os colegas', c => `Você perde ${R(c.salario * 0.3)} de dias descontados. Metade de chance de o reajuste sair.`, (m, c, r) => { m.dinheiro(-c.salario * 0.3); m.desempenho(-2); if (r.chance(0.5)) { m.dinheiro(c.salario * 0.5); m.feliz(5); return 'No quinto dia, a empresa cedeu. O reajuste veio com o retroativo.'; } return 'A Justiça mandou voltar. Os dias foram descontados, e o reajuste não veio.'; }),
      S('trabalhar', 'Sair com o ônibus', 'Sem desconto. A empresa anota a favor; os colegas, contra.', m => { m.desempenho(4); m.feliz(-4); m.estresse(5); return 'Você saiu da garagem escoltado. No vestiário, pararam de falar com você.'; })
    ] },
  { id: 'e57_passagem', para: 'emp_onibus', t: 'A senhora sem a passagem',
    x: () => 'Uma senhora sobe com a sacola da feira e diz baixo que só tem dinheiro para o remédio. A câmera filma a roleta.',
    o: [
      S('pagar', 'Pagar a passagem dela do seu bolso', () => `Custa ${R(6)}.`, m => { m.dinheiro(-6); m.feliz(3); return 'Você passou o seu cartão. Ela desceu no posto de saúde e acenou da calçada.'; }),
      S('cobrar', 'Explicar que não pode', 'Segue a regra.', m => { m.feliz(-2); return 'Ela desceu no ponto seguinte, sem discutir.'; })
    ] },
  { id: 'e57_jornada', para: 'emp_caminhao', t: 'A entrega para ontem',
    x: c => `A transportadora quer a carga entregue amanhã às seis. Só rodando a noite toda.${c.ano >= 2012 && c.br ? ' A lei do descanso proíbe, e o tacógrafo registra.' : ''}`,
    o: [
      S('rodar', 'Rodar a noite', c => `A empresa paga ${R(c.salario * 0.35)} por fora. Faz mal à saúde.`, (m, c) => { m.dinheiro(c.salario * 0.35); m.saude(-3); m.estresse(8); m.desempenho(3); return 'Entregou às cinco e meia. O encarregado deu o dinheiro num envelope.'; }),
      S('recusar', 'Parar para dormir', 'Sem dinheiro a mais. A empresa não gosta.', m => { m.desempenho(-4); return 'Você dormiu. A carga chegou ao meio-dia, e o encarregado ligou três vezes.'; })
    ] },
  { id: 'e57_nota', para: 'emp_caminhao', t: 'A nota que não bate',
    x: () => 'A nota fiscal diz uma coisa; o que puseram no baú é outra. O encarregado diz para não se preocupar: "é só levar".',
    o: [
      S('levar', 'Levar', () => `Uma em quatro: a fiscalização abre o baú, você passa a noite explicando e paga ${R(800)} de despesas.`, (m, _c, r) => { m.desempenho(2); if (r.chance(0.25)) { m.dinheiro(-800); m.estresse(14); return 'Abriram o baú na barreira. Quem assinava a carga era você.'; } return 'A carga chegou. Ninguém abriu o baú.'; }),
      S('recusar', 'Só sair com a nota certa', 'A empresa atrasa a carga e reclama. Você dorme tranquilo.', m => { m.desempenho(-3); return 'Refizeram a nota, contrariados. Você saiu quatro horas depois.'; })
    ] }
];

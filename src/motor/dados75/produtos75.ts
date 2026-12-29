/**
 * VIDA 75 · MAIS PRODUTOS PARA AS EMPRESAS (dados puros). Quarenta e oito linhas novas nos dez ramos grandes e trinta e
 * nove nas pequenas, incluindo a agroindústria e o laticínio, que só tinham "um produto novo" genérico. Entram depois dos
 * que já havia: o primeiro produto de cada item continua sendo o neutro (a economia de quem não escolhe não muda).
 * Valores em reais de uma economia brasileira (ESTIMATIVAS na escala dos vizinhos de cada ramo).
 */
import type { TipoEmpresa } from '../tipos';
import type { Posicionamento13, ProdutoDoSetor13, ProdutoPequeno13 } from '../dados/produtos13';

type Extra = Partial<Pick<ProdutoDoSetor13, 'capex' | 'meses' | 'receita' | 'margem' | 'usa' | 'risco' | 'ciclo'>>;
const P = (setor: TipoEmpresa, item: string, familia: string, marcas: string) =>
  (id: string, nome: string, curto: string, descricao: string, publico: string, pos: Posicionamento13, conc: number, cresc: number, elast: number, mercado: number, extra: Extra): ProdutoDoSetor13 =>
    ({ id, setor, item, familia, nome, curto, descricao, publico, pos, conc, cresc, elast, mercado, marcas, ...extra });
const M = 1e6, B = 1e9;

const ali = P('industria', 'alimentos', 'Alimentos e bebidas', 'alimento');
const hig = P('industria', 'higiene', 'Higiene, limpeza e beleza', 'higiene');
const emb = P('industria', 'embalagens', 'Embalagens', 'industrial');
const qui = P('industria', 'quimica', 'Química', 'industrial');
const ent = P('montadora', 'popular', 'Carros de entrada e utilitários', 'veiculo');
const mot = P('montadora', 'popular', 'Motos', 'moto');
const sed = P('montadora', 'sedan', 'Sedãs e familiares', 'veiculo');
const suv = P('montadora', 'suv_premium', 'SUVs e picapes', 'veiculo');
const elp = P('montadora', 'eletrico_premium', 'Elétricos e híbridos', 'veiculo');
const app = P('tecnologia', 'app', 'Aplicativos e serviços digitais', 'app');
const sof = P('tecnologia', 'saas', 'Software e sistemas', 'tech');
const hw = P('tecnologia', 'ia', 'Aparelhos e hardware', 'tech');
const ia = P('tecnologia', 'ia', 'Inteligência artificial', 'tech');
const sat = P('aeroespacial', 'satelites_governo', 'Satélites e ciência', 'espaco');
const con = P('aeroespacial', 'constelacao', 'Serviços em órbita', 'espaco');
const cpop = P('construtora', 'popular', 'Residencial econômico', 'imovel');
const cmed = P('construtora', 'medio', 'Residencial médio', 'imovel');
const calt = P('construtora', 'alto', 'Alto padrão', 'imovel');
const ccom = P('construtora', 'comercial', 'Comercial e logística', 'imovel');
const bp = P('banco', 'pessoal', 'Crédito às pessoas', 'banco');
const be = P('banco', 'empresas', 'Crédito às empresas', 'banco');
const bv = P('banco', 'investimentos', 'Investimentos', 'banco');
const ar = P('aerea', 'regional', 'Rotas domésticas', 'aerea');
const ai = P('aerea', 'internacional', 'Rotas internacionais', 'aerea');
const ac = P('aerea', 'carga', 'Carga', 'aerea');
const sm = P('semicondutores', 'maduros', 'Chips de tecnologia madura', 'chip');
const sa = P('semicondutores', 'avancados', 'Chips avançados', 'chip');
const es = P('energia', 'solar', 'Solar', 'energia');
const et = P('energia', 'termica', 'Térmica', 'energia');
const etr = P('energia', 'transmissao', 'Rede e armazenamento', 'energia');
const ir = P('infraestrutura', 'rodovia', 'Transporte', 'infra');
const ip = P('infraestrutura', 'porto', 'Portos', 'infra');
const is = P('infraestrutura', 'saneamento', 'Saneamento', 'infra');

export const PRODUTOS_75: readonly ProdutoDoSetor13[] = [
  ali('sorvetes', 'Sorvetes e picolés', 'Sorvete', 'O verão paga o ano, e o freezer na padaria é a sua vitrine.', 'todo mundo, de novembro a março', 'popular', 4, 0.02, 1.5, 9 * B, { capex: 14 * M, meses: 14, receita: 44 * M, margem: 0.34 }),
  ali('agua_mineral', 'Água mineral', 'Água', 'A fonte é sua; o que custa é o caminhão.', 'todo mundo', 'popular', 4, 0.03, 1.1, 8 * B, { capex: 9 * M, receita: 34 * M, margem: 0.26 }),
  ali('temperos', 'Molhos, temperos e conservas', 'Molho', 'Um pote que dura meses na porta da geladeira: a segunda compra demora, mas vem.', 'quem cozinha em casa', 'intermediario', 3, 0.02, 1.1, 7 * B, { capex: 8 * M, receita: 32 * M, margem: 0.33 }),
  ali('energeticos', 'Energéticos e isotônicos', 'Energético', 'Lata pequena, preço grande e patrocínio em tudo que se mexe.', 'jovens e atletas de fim de semana', 'intermediario', 5, 0.07, 1.4, 9 * B, { capex: 17 * M, receita: 54 * M, margem: 0.38, risco: 1.2, ciclo: 5 }),
  ali('vegetais', 'Carnes e leites vegetais', 'Vegetal', 'A curiosidade vende o primeiro pacote. O sabor vende o segundo.', 'quem reduziu a carne', 'premium', 3, 0.08, 1.4, 3 * B, { capex: 15 * M, meses: 16, receita: 34 * M, margem: 0.35, risco: 1.3, ciclo: 5 }),
  hig('protetor_solar', 'Protetor solar', 'Solar', 'Fórmula registrada, teste demorado e um país inteiro de sol.', 'famílias e quem trabalha na rua', 'intermediario', 3, 0.05, 1.1, 4 * B, { capex: 13 * M, meses: 16, receita: 40 * M, margem: 0.42 }),
  hig('papel_higienico', 'Papel higiênico e lenços', 'Papel', 'Ninguém deixa de comprar, e ninguém paga dez centavos a mais.', 'todo mundo', 'popular', 4, 0.01, 1.3, 12 * B, { capex: 16 * M, receita: 58 * M, margem: 0.24 }),
  emb('vidro', 'Garrafas e potes de vidro', 'Vidro', 'O forno não pode apagar nunca: volume ou nada.', 'cervejarias e conservas', 'intermediario', 2, 0.02, 0.9, 7 * B, { capex: 48 * M, meses: 20, receita: 95 * M, margem: 0.22 }),
  emb('compostavel', 'Embalagens compostáveis', 'Embalagem', 'Prato e copo que viram terra: mais caros, com cliente à espera da lei.', 'restaurantes e aplicativos', 'premium', 2, 0.09, 1.3, 3 * B, { capex: 24 * M, receita: 46 * M, margem: 0.27, risco: 1.2 }),
  qui('adesivos', 'Colas e adesivos', 'Cola', 'Está na caixa, no sapato e na janela: pouco visível, muito pedido.', 'indústrias e lojas de material', 'intermediario', 2, 0.03, 0.9, 6 * B, { capex: 28 * M, receita: 62 * M, margem: 0.32, usa: 1 }),
  qui('medicamentos_genericos', 'Medicamentos genéricos', 'Genérico', 'A patente venceu, o registro demora, e depois a farmácia pede toda semana.', 'farmácias e hospitais', 'popular', 4, 0.05, 1.3, 30 * B, { capex: 70 * M, meses: 30, receita: 130 * M, margem: 0.36, risco: 1.3 }),

  ent('kei', 'Subcompacto urbano', 'Mini', 'Três metros e meio de carro: estaciona onde os outros desistem.', 'quem mora no centro', 'popular', 3, 0.03, 1.5, 20 * B, { capex: 1 * B, meses: 34, receita: 2.3 * B, margem: 0.13, ciclo: 7 }),
  ent('onibus_urbano', 'Ônibus urbano', 'Ônibus', 'Licitação de prefeitura: demora, mas compra duzentos de uma vez.', 'empresas de transporte', 'intermediario', 2, 0.02, 0.8, 12 * B, { capex: 1.1 * B, meses: 36, receita: 2.4 * B, margem: 0.18 }),
  mot('scooter', 'Scooter', 'Scooter', 'Sem marcha, com baú: a moto de quem nunca quis ter moto.', 'quem foge do trânsito', 'popular', 4, 0.05, 1.3, 9 * B, { capex: 380 * M, meses: 24, receita: 1.1 * B, margem: 0.2, usa: 0.15, ciclo: 6 }),
  mot('moto_eletrica', 'Moto elétrica de entrega', 'Moto', 'Bateria que se troca no posto em um minuto: o entregador faz a conta.', 'entregadores e frotas', 'intermediario', 2, 0.1, 1.3, 5 * B, { capex: 520 * M, meses: 28, receita: 950 * M, margem: 0.18, usa: 0.15, risco: 1.3, ciclo: 4 }),
  sed('perua', 'Perua familiar', 'Station', 'O carro que os jornalistas pedem e quase ninguém compra. Quase.', 'famílias que não querem SUV', 'intermediario', 1, -0.01, 1.2, 5 * B, { capex: 1.1 * B, receita: 1.7 * B, margem: 0.18, ciclo: 8 }),
  suv('jipe', 'Jipe de verdade (4x4)', 'Trilha', 'Chassi, reduzida e comprador que faz fila no lançamento.', 'quem sai do asfalto', 'premium', 2, 0.03, 0.9, 12 * B, { capex: 1.3 * B, meses: 38, receita: 2.6 * B, margem: 0.27, ciclo: 10 }),
  elp('picape_eletrica', 'Picape elétrica', 'Volt', 'Força desde a largada, e a dúvida de quem carrega peso longe da tomada.', 'empresas e entusiastas', 'premium', 2, 0.09, 1.2, 12 * B, { capex: 2.8 * B, receita: 3.6 * B, margem: 0.18, risco: 1.3, ciclo: 6 }),

  app('app_namoro', 'Aplicativo de encontros', 'Par', 'O único negócio que perde o cliente quando funciona.', 'solteiros', 'popular', 4, 0.03, 1.3, 4 * B, { capex: 3 * M, receita: 8 * M, margem: 0.72, risco: 1.2, ciclo: 4 }),
  app('ensino_online', 'Plataforma de cursos on-line', 'Aula', 'Gravar uma vez, vender dez mil. O difícil é o aluno terminar.', 'quem quer mudar de profissão', 'intermediario', 4, 0.06, 1.2, 10 * B, { capex: 4 * M, receita: 11 * M, margem: 0.66, ciclo: 5 }),
  app('telemedicina', 'Aplicativo de telemedicina', 'Saúde', 'Consulta em dez minutos, do sofá: médico, receita e regra de sobra.', 'famílias e planos de saúde', 'intermediario', 3, 0.08, 1, 9 * B, { capex: 6 * M, meses: 18, receita: 15 * M, margem: 0.55, risco: 1.1, ciclo: 5 }),
  sof('jogo_console', 'Jogo de grande orçamento', 'Saga', 'Quatro anos, trezentas pessoas e uma semana de lançamento que decide tudo.', 'jogadores dedicados', 'premium', 4, 0.04, 1.1, 12 * B, { capex: 9 * M, meses: 30, receita: 26 * M, margem: 0.7, risco: 1.6, ciclo: 3 }),
  hw('casa_conectada', 'Aparelhos para casa conectada', 'Lar', 'Lâmpada, fechadura e tomada que obedecem à voz. Quase sempre.', 'quem gosta de novidade', 'intermediario', 4, 0.06, 1.3, 8 * B, { capex: 35 * M, meses: 16, receita: 110 * M, margem: 0.3, usa: 2, ciclo: 3 }),
  hw('drones', 'Drones para lavoura e inspeção', 'Drone', 'Pulveriza, filma, mede: o piloto fica na sombra.', 'produtores e empresas de energia', 'premium', 3, 0.1, 1, 6 * B, { capex: 55 * M, meses: 20, receita: 130 * M, margem: 0.36, usa: 2, risco: 1.1, ciclo: 3 }),
  ia('traducao_ia', 'Tradução e legendas por IA', 'Voz', 'Filme, reunião e aula em trinta línguas, no tempo em que se fala.', 'produtoras e escolas', 'intermediario', 4, 0.08, 1.3, 6 * B, { capex: 90 * M, meses: 18, receita: 120 * M, margem: 0.55, usa: 3, ciclo: 2 }),

  sat('sat_navegacao', 'Satélites de navegação', 'Satélite', 'O relógio mais preciso que existe, para dizer onde está cada caminhão.', 'governos e defesa', 'premium', 1, 0.03, 0.6, 8 * B, { capex: 1.8 * B, meses: 50, receita: 1.6 * B, margem: 0.27, risco: 1.3 }),
  sat('telescopio_espacial', 'Telescópio espacial', 'Observatório', 'Um espelho dobrado como origami. Ninguém pode subir para consertar.', 'agências e universidades', 'premium', 1, 0.01, 0.5, 5 * B, { capex: 2.2 * B, meses: 66, receita: 1.7 * B, margem: 0.24, risco: 1.6 }),
  con('limpeza_orbital', 'Remoção de lixo espacial', 'Órbita', 'Buscar o que os outros deixaram lá em cima: o cliente está começando a existir.', 'governos e operadoras', 'premium', 1, 0.1, 0.7, 6 * B, { capex: 4.5 * B, meses: 48, receita: 1.7 * B, margem: 0.45, risco: 1.4 }),

  cpop('moradia_estudantil', 'Moradia estudantil', 'Residência', 'Quarto pequeno, cozinha grande e fila todo mês de fevereiro.', 'estudantes de fora', 'intermediario', 2, 0.05, 1.1, 6 * B, { capex: 46 * M, receita: 36 * M, margem: 0.82 }),
  cmed('residencial_senior', 'Residencial para a terceira idade', 'Residencial', 'Enfermagem no térreo, baile na sexta e corredor largo.', 'quem se aposentou e não quer morar só', 'premium', 1, 0.07, 0.9, 7 * B, { capex: 95 * M, receita: 74 * M, margem: 0.81, risco: 1.1 }),
  cmed('madeira_engenheirada', 'Prédio de madeira engenheirada', 'Edifício', 'Chega em peças, sobe em semanas e pesa um quinto do concreto.', 'quem compra pela novidade', 'premium', 1, 0.08, 1.1, 3 * B, { capex: 90 * M, meses: 18, receita: 68 * M, margem: 0.8, risco: 1.4 }),
  calt('resort_residencial', 'Resort residencial na praia', 'Resort', 'Segunda casa com hotel junto: vende no verão, e a maré manda na obra.', 'famílias ricas', 'premium', 2, 0.02, 1.2, 9 * B, { capex: 320 * M, meses: 38, receita: 230 * M, margem: 0.83, risco: 1.3 }),
  ccom('hospital', 'Hospital sob encomenda', 'Hospital', 'O cliente assina antes de a obra começar; em troca, nada pode atrasar.', 'redes de saúde', 'premium', 2, 0.04, 0.7, 10 * B, { capex: 340 * M, meses: 32, receita: 62 * M, margem: 0.77, usa: 2 }),

  bp('credito_estudantil', 'Crédito estudantil', 'Estudo', 'Empresta para quem ainda não ganha e espera que passe a ganhar.', 'universitários', 'popular', 2, 0.03, 1.1, 20 * B, { capex: 400 * M, receita: 180 * M, margem: 0.5, risco: 1.3 }),
  be('antecipacao', 'Antecipação de recebíveis', 'Antecipa', 'A venda de dezembro na conta em julho, com desconto.', 'lojistas', 'intermediario', 4, 0.05, 1.3, 40 * B, { capex: 700 * M, receita: 360 * M, margem: 0.55 }),
  bv('previdencia', 'Previdência privada', 'Futuro', 'Dinheiro que entra todo mês e só sai daqui a trinta anos.', 'quem pensa na velhice', 'intermediario', 4, 0.04, 0.9, 20 * B, { capex: 260 * M, receita: 240 * M, margem: 0.56 }),

  ar('taxi_aereo', 'Táxi aéreo e fretamento', 'Fretado', 'O passageiro escolhe a hora, e paga por isso.', 'executivos e artistas em turnê', 'premium', 2, 0.03, 0.8, 4 * B, { capex: 50 * M, receita: 300 * M, margem: 0.5, usa: 2 }),
  ai('rotas_africa', 'Rotas para a África', 'Rotas', 'Pouca concorrência, negócios, estudo e família dos dois lados do oceano.', 'comerciantes, estudantes e famílias', 'intermediario', 1, 0.06, 1, 6 * B, { capex: 300 * M, receita: 1.2 * B, margem: 0.45, usa: 5, risco: 1.2 }),
  ac('carga_viva', 'Transporte de animais', 'Cargo', 'Cavalo de corrida, peixe ornamental e o cachorro de quem se mudou.', 'criadores e famílias', 'premium', 1, 0.03, 0.7, 2 * B, { capex: 70 * M, receita: 260 * M, margem: 0.55 }),

  sm('chips_medicos', 'Chips para aparelhos médicos', 'Bio', 'Marca-passo e monitor: poucas peças, nenhum erro permitido.', 'fabricantes de equipamento médico', 'premium', 1, 0.06, 0.7, 30 * B, { capex: 1.5 * B, receita: 6 * B, margem: 0.52, risco: 1.1 }),
  sm('chips_cartao', 'Chips de cartão e identidade', 'Chave', 'Um por bolso, aos bilhões, a centavos.', 'bancos e governos', 'popular', 3, 0.02, 1.2, 25 * B, { capex: 1.1 * B, receita: 5 * B, margem: 0.4 }),
  sa('processador_grafico', 'Processadores gráficos', 'Gráfico', 'Jogo, filme e simulação: quem compra compara cada quadro por segundo.', 'jogadores e estúdios', 'premium', 3, 0.07, 1.1, 120 * B, { capex: 13 * B, meses: 48, receita: 24 * B, margem: 0.54, ciclo: 2 }),

  es('solar_flutuante', 'Solar flutuante em represa', 'Usina', 'Painel sobre a água: rende mais e a represa evapora menos.', 'o mercado de energia', 'intermediario', 1, 0.08, 0.8, 5 * B, { capex: 420 * M, meses: 14, receita: 98 * M, margem: 0.72, risco: 1.1 }),
  et('biogas', 'Biogás de aterro e fazenda', 'Biogás', 'O lixo e o esterco acendem a luz. O cheiro fica do lado de lá.', 'indústrias e fazendas', 'intermediario', 1, 0.07, 0.8, 4 * B, { capex: 260 * M, meses: 18, receita: 88 * M, margem: 0.55 }),
  etr('recarga_rodoviaria', 'Rede de recarga em rodovias', 'Recarga', 'Vinte minutos de tomada e um café: o posto do carro elétrico.', 'motoristas de elétricos', 'intermediario', 3, 0.14, 1.2, 6 * B, { capex: 380 * M, meses: 14, receita: 95 * M, margem: 0.55, risco: 1.3 }),

  ir('vlt', 'Bonde moderno (VLT)', 'VLT', 'Trilho no asfalto, silêncio na rua e a prefeitura como sócia.', 'quem mora no centro expandido', 'intermediario', 1, 0.03, 0.6, 6 * B, { capex: 4 * B, meses: 48, receita: 700 * M, margem: 0.5, risco: 1.2 }),
  ip('terminal_cruzeiros', 'Terminal de cruzeiros', 'Terminal', 'Três mil turistas de uma vez, e nenhum na quarta-feira.', 'companhias de turismo', 'premium', 1, 0.03, 1, 4 * B, { capex: 2.2 * B, receita: 480 * M, margem: 0.48 }),
  is('residuos', 'Coleta e reciclagem de resíduos', 'Coleta', 'Caminhão toda noite, contrato longo e uma usina que separa o que vale.', 'prefeituras', 'intermediario', 3, 0.04, 0.6, 12 * B, { capex: 900 * M, meses: 20, receita: 340 * M, margem: 0.4 })
];

const Q = (tipo: TipoEmpresa) => (id: string, nome: string, descricao: string, publico: string, pos: Posicionamento13, capex: number, meses: number, ganho: number, conc: number, cresc: number, variavel?: number): ProdutoPequeno13 =>
  ({ id, tipo, item: 'produto', nome, descricao, publico, pos, capex, meses, ganho, conc, cresc, ...(variavel ? { variavel } : {}) });
const rest = Q('restaurante'), cli = Q('clinica'), aca = Q('academia'), est = Q('estudio'), hot = Q('hotel'), loj = Q('loja'), agr = Q('agroindustria'), lat = Q('laticinio');

export const PRODUTOS_PEQUENOS_75: readonly ProdutoPequeno13[] = [
  rest('cardapio_infantil', 'Cardápio infantil', 'Prato pequeno, papel e giz de cera: quem escolhe o restaurante tem seis anos.', 'famílias', 'popular', 0.02, 2, 0.08, 2, 0),
  rest('vegetariano', 'Cardápio vegetariano', 'Um prato bem pensado, e a mesa de oito deixa de ir ao concorrente.', 'quem não come carne e os amigos', 'intermediario', 0.03, 4, 0.1, 2, 0.05, 0.98),
  rest('noite_musica', 'Noite de música ao vivo', 'Quinta vira sexta. O vizinho de cima também percebe.', 'casais e grupos', 'intermediario', 0.04, 3, 0.11, 3, 0.01),
  rest('buffet_festas', 'Buffet para festas', 'A cozinha vai até o salão: segunda-feira de panela, sábado de casamento.', 'noivos e empresas', 'premium', 0.07, 6, 0.14, 3, 0.02, 1.03),
  rest('molhos_casa', 'Molhos da casa em vidro', 'O pedido que todo cliente fazia na saída, agora com rótulo.', 'clientes fiéis', 'intermediario', 0.03, 5, 0.06, 2, 0.03),
  cli('pediatria', 'Pediatria', 'Agenda cheia no outono e uma parede que vai precisar de desenhos.', 'famílias com crianças', 'intermediario', 0.06, 6, 0.15, 3, 0.01),
  cli('oftalmologia', 'Oftalmologia', 'Exame de vista, catarata e a ótica da esquina agradecida.', 'todas as idades', 'intermediario', 0.12, 8, 0.18, 3, 0.03),
  cli('saude_mental', 'Psicologia e psiquiatria', 'Sala silenciosa, sessão semanal, fila de espera.', 'adultos e adolescentes', 'intermediario', 0.04, 4, 0.14, 3, 0.06),
  cli('teleconsulta', 'Consulta por vídeo', 'O retorno que não precisa de estacionamento.', 'pacientes que moram longe', 'popular', 0.03, 3, 0.1, 4, 0.05, 0.97),
  cli('domiciliar', 'Atendimento em casa', 'Médico e enfermagem na sala do paciente: caro por hora, raro na cidade.', 'idosos e recém-operados', 'premium', 0.05, 5, 0.12, 2, 0.05, 1.04),
  aca('funcional', 'Treino funcional ao ar livre', 'Cone, corda e praça: a academia sem paredes.', 'quem não gosta de academia', 'popular', 0.02, 2, 0.09, 3, 0.02),
  aca('danca', 'Aulas de dança', 'Turma das sete lotada, e ninguém chama de exercício.', 'adultos', 'popular', 0.02, 3, 0.11, 3, 0.02),
  aca('personal', 'Treino individual', 'Um professor, um aluno, uma mensalidade que vale por quatro.', 'quem tem pressa ou lesão', 'premium', 0.03, 4, 0.1, 3, 0.03),
  aca('nutricao', 'Nutrição e avaliação física', 'A balança, o plano e a conversa franca sobre domingo.', 'alunos da casa', 'intermediario', 0.03, 4, 0.09, 2, 0.04),
  aca('escalada', 'Parede de escalada', 'Obra alta, colchão grosso, fila de gente nova.', 'jovens e famílias', 'intermediario', 0.12, 8, 0.15, 1, 0.04),
  est('casamentos', 'Cobertura de casamentos', 'Doze horas de pé e um só beijo para acertar.', 'noivos', 'premium', 0.05, 4, 0.14, 4, 0.01),
  est('audiolivros', 'Gravação de audiolivros', 'Uma voz boa, muita água e trezentas páginas.', 'editoras', 'intermediario', 0.03, 4, 0.1, 2, 0.07),
  est('transmissao', 'Transmissão de eventos ao vivo', 'Quatro câmeras, uma internet reserva e nenhuma segunda chance.', 'empresas e igrejas', 'intermediario', 0.09, 6, 0.15, 3, 0.05),
  est('retratos', 'Retratos profissionais', 'Vinte minutos, três fundos e a foto que a pessoa enfim gosta.', 'profissionais e famílias', 'popular', 0.02, 2, 0.08, 3, 0.01),
  hot('pet', 'Quartos que aceitam animais', 'Tigela, cama e uma taxa de limpeza justa: a família vem inteira.', 'quem viaja com cachorro', 'intermediario', 0.02, 3, 0.09, 2, 0.05),
  hot('trabalho', 'Sala de trabalho por dia', 'Mesa, café e internet que funciona: o hotel vazio das duas da tarde.', 'quem trabalha à distância', 'intermediario', 0.04, 4, 0.09, 3, 0.05),
  hot('passeios', 'Passeios guiados', 'Alguém que conhece a cidade e não só o mapa.', 'turistas', 'intermediario', 0.03, 3, 0.1, 3, 0.02),
  hot('cafe_colonial', 'Café colonial aberto ao público', 'Quarenta itens na mesa e fila de carro no domingo.', 'famílias da região', 'intermediario', 0.05, 4, 0.12, 3, 0.02),
  hot('retiros', 'Retiros de silêncio e bem-estar', 'Três dias sem telefone, com diária de quatro estrelas.', 'gente cansada', 'premium', 0.05, 5, 0.11, 2, 0.06),
  loj('conserto', 'Conserto e ajuste na loja', 'Barra, costura, regulagem: quem vem buscar olha a vitrine de novo.', 'clientes do bairro', 'popular', 0.02, 3, 0.08, 2, 0.02),
  loj('presentes', 'Listas e embalagens para presente', 'O laço custa um real e resolve o aniversário de alguém.', 'quem compra para os outros', 'intermediario', 0.02, 2, 0.08, 3, 0),
  loj('infantil', 'Linha infantil', 'Tamanho pequeno, troca frequente: criança cresce no meio da estação.', 'pais e avós', 'popular', 0.05, 5, 0.12, 4, 0.01),
  loj('usados', 'Seminovos com garantia', 'Compra de quem enjoou, revê, vende para quem esperava.', 'quem procura preço e história', 'popular', 0.04, 4, 0.12, 3, 0.05, 0.97),
  loj('artesanato', 'Peças de artesãos da região', 'Poucas, assinadas, cada uma diferente da outra.', 'turistas e quem presenteia', 'premium', 0.03, 4, 0.09, 1, 0.03, 1.03),
  agr('polpas', 'Polpas de fruta congeladas', 'A safra que ia se perder dorme no freezer até o verão.', 'padarias, escolas e mercados', 'popular', 0.06, 6, 0.16, 3, 0.03),
  agr('geleias', 'Geleias e doces em compota', 'Tacho, açúcar e rótulo bonito: o preço está no vidro.', 'empórios e turistas', 'premium', 0.04, 5, 0.12, 3, 0.02),
  agr('farinhas', 'Farinhas especiais', 'Mandioca, milho crioulo, arroz: moído fino, vendido por nome.', 'padeiros e quem não come glúten', 'intermediario', 0.07, 6, 0.13, 2, 0.04),
  agr('cafe_especial', 'Café especial torrado', 'Grão escolhido a dedo, torra da semana, nota na embalagem.', 'cafeterias', 'premium', 0.08, 7, 0.15, 4, 0.05),
  agr('sucos', 'Sucos integrais', 'Fruta, garrafa e nada mais. A validade curta é a propaganda.', 'famílias e restaurantes', 'intermediario', 0.09, 7, 0.17, 4, 0.03, 1.02),
  lat('queijo_curado', 'Queijo curado', 'Seis meses na tábua: o leite de hoje é o dinheiro do ano que vem.', 'empórios e restaurantes', 'premium', 0.07, 9, 0.16, 2, 0.04),
  lat('iogurtes', 'Iogurtes', 'Copinho, fruta e geladeira de supermercado: giro rápido.', 'famílias', 'popular', 0.08, 6, 0.17, 4, 0.02, 1.02),
  lat('manteiga', 'Manteiga e requeijão', 'O creme que sobrava virou o produto mais pedido.', 'padarias e casas', 'intermediario', 0.05, 5, 0.13, 3, 0.02),
  lat('doce_leite', 'Doce de leite', 'Tacho no fogo por quatro horas e um cheiro que faz a propaganda.', 'turistas e confeitarias', 'intermediario', 0.04, 4, 0.12, 3, 0.02),
  lat('sem_lactose', 'Linha sem lactose', 'A mesma vaca, uma enzima a mais, um cliente que não tinha opção.', 'quem passa mal com leite', 'premium', 0.06, 6, 0.13, 2, 0.06)
];

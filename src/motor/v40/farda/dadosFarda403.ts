/**
 * VIDA 40.3 · A FARDA VIVA — catálogo puro (sem lógica): as corporações de cada país, as UNIDADES em que se serve
 * (patrulha, trânsito, força tática, choque, operações especiais, homicídios, entorpecentes, resgate, guarda-vidas,
 * fuzileiros, submarinos, piloto de caça...), as MISSÕES de cada uma (com as escolhas que pesam) e os ENVIOS da carreira
 * militar por país e época (missões de paz e guerras reais). O jogo conta o que acontece, nunca o como: nenhuma missão
 * descreve procedimento, tática ou técnica.
 *
 * Fontes consultadas (5/12/2026) e de referência:
 *   - Brasil: CF art. 144 (PM, Polícia Civil, PF, PRF, Polícia Penal — EC 104/2019 —, Guardas Municipais); ROTA (PMESP,
 *     1970); GATE (PMESP, 1988); BOPE (PMERJ; núcleo de 1978); COT da Polícia Federal (1987); a primeira Delegacia de Defesa
 *     da Mulher (São Paulo, 1985); a Lei Seca (Lei 11.705/2008); o CIGS (curso de operações na selva, Manaus, 1964);
 *     Brigada de Infantaria Paraquedista; Fuzileiros Navais; a Esquadrilha da Fumaça (1952); o Correio Aéreo Nacional
 *     (1931); o PROANTAR e a Estação Comandante Ferraz (1982/1984); a FEB na Itália (1944–1945); o Batalhão Suez na UNEF
 *     (1957–1967); a MINUSTAH no Haiti (2004–2017); a Força-Tarefa Marítima da UNIFIL no Líbano (2011–2020); a Operação
 *     Acolhida (Roraima, 2018); a Medalha Militar por tempo de serviço (10, 20 e 30 anos).
 *   - EUA: SWAT (Los Angeles, fim dos anos 1960); Coreia, Vietnã, Golfo (1990–1991), Afeganistão (2001–2021), Iraque
 *     (2003–2011). Reino Unido: Malvinas (1982); Operation Banner na Irlanda do Norte (1969–2007). Argentina: Malvinas
 *     (1982). Portugal: Guerra Colonial (1961–1974) e o 25 de Abril de 1974 (o MFA, dentro dos quartéis). França: GIGN
 *     (1974), RAID (1985), Argélia (1954–1962), Operação Serval/Barkhane (2013–2022). Espanha: GEO (1978). Itália: NOCS
 *     (1978), GIS dos Carabinieri (1978). Alemanha: SEK dos estados; GSG 9 (1972). Japão: SAT; a resposta ao terremoto de
 *     Tōhoku (2011) com as Forças de Autodefesa. México: Plano DN-III-E (apoio em desastres, 1966).
 * Abstrações: as chances, os riscos e os limites por ano são do jogo; os nomes de unidade de cada estado brasileiro
 * foram resumidos (São Paulo: ROTA e GATE; os demais: Força Tática e BOPE).
 */

export type Corp403 = 'ostensiva' | 'investigativa' | 'federal' | 'municipal' | 'penal' | 'pericia' | 'bombeiros' | 'exercito' | 'marinha' | 'aeronautica';
export type TipoEscolha403 = 'corrupcao' | 'excesso' | 'heroi' | 'cauteloso' | 'normal';

export interface Escolha403 { id: string; texto: string; dica: string; /** Somado ao risco da missão. */ risco: number; tipo?: TipoEscolha403 }
export interface Missao403 {
  id: string;
  nome: string;
  sobre: string;
  /** 0..1: o quanto pode dar errado. */
  risco: number;
  /** Chance de sair ferido quando dá errado. */
  ferir: number;
  escolhas?: Escolha403[];
  desde?: number;
  sucesso: string[];
  falha: string[];
}
export interface Unidade403 {
  id: string;
  corp: Corp403[];
  /** O nome genérico; `nomeDaUnidade403` troca pelo do país quando há um. */
  nome: string;
  sobre: string;
  /** A unidade em que todo mundo começa na corporação. */
  inicial?: boolean;
  /** Anos de corporação antes de pedir. */
  anos?: number;
  /** Só para oficiais (Forças) ou para os postos de comando. */
  oficial?: boolean;
  /** Curso de seleção (a chance base de passar; a forma física pesa). */
  curso?: { nome: string; chance: number };
  desde?: number;
  /** Só para algumas ocupações (a PRF, as rodovias). */
  ocupacoes?: string[];
  missoes: string[];
}

const E = (id: string, texto: string, dica: string, risco: number, tipo?: TipoEscolha403): Escolha403 => ({ id, texto, dica, risco, tipo });

/* ================================================================ MISSÕES */

const LISTA: Missao403[] = [
  // ---------------------------------------------------------------- Polícia de rua: patrulha
  { id: 'ronda', nome: 'Ronda no setor', sobre: 'Doze horas de viatura pelo mesmo bairro: o comércio, a praça, a saída da escola.', risco: 0.15, ferir: 0.2,
    sucesso: ['Uma ronda sem tiro e sem sirene: um furto evitado na porta da padaria e um idoso levado para casa.', 'O dono da banca agradeceu: desde que a viatura passa, ninguém mexe mais.'],
    falha: ['A ronda acabou numa discussão feia com um motorista; a corregedoria pediu explicações.', 'Um chamado atrás do outro e nenhum resolvido: o setor é grande demais para uma viatura.'] },
  { id: 'domestica', nome: 'Chamado de briga em casa', sobre: 'Gritos no apartamento do terceiro andar. A vizinha que ligou não quer se identificar.', risco: 0.3, ferir: 0.25,
    escolhas: [E('mediar', 'Conversar e separar os dois', 'Pode acalmar. Pode voltar a acontecer amanhã.', 0), E('conduzir', 'Conduzir o agressor à delegacia', 'O caminho da lei. A vítima precisa confirmar.', 0.05)],
    sucesso: ['A vítima registrou a ocorrência e saiu com o encaminhamento para a medida protetiva. Ela agradeceu baixinho.', 'Os dois foram separados; a assistência social passou no dia seguinte.'],
    falha: ['Ela não quis registrar. Uma semana depois, outro chamado no mesmo endereço.', 'O agressor reagiu na porta; foi preciso chamar reforço.'] },
  { id: 'perseguicao', nome: 'Carro roubado pelo rádio', sobre: 'O rádio passa a placa de um carro levado há dez minutos. Ele cruza na sua frente.', risco: 0.45, ferir: 0.35,
    escolhas: [E('seguir', 'Ir atrás, com a sirene', 'Rápido. Rua cheia é rua perigosa.', 0.1, 'heroi'), E('cercar', 'Acompanhar de longe e cercar com outras viaturas', 'Mais lento. Mais seguro para quem está na rua.', -0.1, 'cauteloso')],
    sucesso: ['O carro foi recuperado e o dono chorou ao ver a cadeirinha do filho ainda no banco de trás.', 'O cerco fechou duas quadras depois. Ninguém se feriu.'],
    falha: ['O carro sumiu num beco sem saída que não era sem saída.', 'Na curva, a viatura bateu num poste. Ninguém morreu; a viatura, sim.'] },
  { id: 'propina', nome: 'A blitz e o envelope', sobre: 'Motorista sem documento, carro irregular — e uma nota dobrada estendida pela janela.', risco: 0.1, ferir: 0,
    escolhas: [E('autuar', 'Recusar e autuar', 'O certo. O motorista vai reclamar de você na internet.', 0, 'normal'), E('aceitar', 'Pegar o "café" e liberar', 'Dinheiro fácil. A corregedoria existe.', 0, 'corrupcao')],
    sucesso: ['Auto de infração lavrado, carro guinchado. No fim do turno, o sargento comentou: "é assim".'],
    falha: ['O motorista fez escândalo e filmou tudo. A abordagem foi correta, mas o vídeo rodou.'] },
  { id: 'parto', nome: 'Parto na viatura', sobre: 'Uma mulher em trabalho de parto no ponto de ônibus, e a ambulância a vinte minutos.', risco: 0.15, ferir: 0,
    sucesso: ['O bebê nasceu no banco de trás da viatura, a caminho da maternidade. A mãe quis saber o seu nome — e deu ao menino.', 'Mãe e filha chegaram bem ao hospital. A foto da viatura com o balão rosa saiu no jornal do bairro.'],
    falha: ['Chegaram a tempo, por pouco; a equipe do hospital assumiu. O susto ficou no uniforme.'] },
  // ---------------------------------------------------------------- Trânsito
  { id: 'alcoolemia', nome: 'Operação de alcoolemia', sobre: 'Bloqueio de madrugada na saída da balada: bafômetro e paciência.', risco: 0.15, ferir: 0.1,
    sucesso: ['Dezenas de motoristas parados, quinze carros recolhidos. Alguém chegou vivo em casa por causa disso.'],
    falha: ['Um motorista furou o bloqueio e quase levou um colega junto.'] },
  { id: 'acidente_via', nome: 'Acidente grave na avenida', sobre: 'Três carros e uma moto no cruzamento. O trânsito parou a cidade.', risco: 0.25, ferir: 0.1,
    sucesso: ['Via isolada, socorro chegando, trânsito desviado: o trabalho que ninguém vê e que salva quem está no chão.'],
    falha: ['O desvio travou meio bairro e as buzinas não pararam. O motoqueiro foi levado em estado grave.'] },
  { id: 'escolta', nome: 'Escolta', sobre: 'Escoltar um comboio (uma autoridade, uma carga de valor, um órgão para transplante).', risco: 0.2, ferir: 0.15,
    sucesso: ['O órgão chegou ao hospital doze minutos antes do previsto. Alguém, numa maca, ganhou outra vida.', 'Comboio entregue, sem incidente.'],
    falha: ['Um motorista distraído entrou no meio do comboio. Susto, papelada e atraso.'] },
  // ---------------------------------------------------------------- Força tática e choque
  { id: 'abordagem', nome: 'Abordagem a suspeitos', sobre: 'Quatro rapazes numa esquina conhecida. O comando quer "presença".', risco: 0.35, ferir: 0.3,
    escolhas: [E('procedimento', 'Abordagem pelo procedimento', 'Mais lento. Ninguém pode reclamar depois.', 0), E('susto', 'Dar um susto neles', 'Rápido. Pode virar vídeo, denúncia e processo.', 0.05, 'excesso')],
    sucesso: ['Abordagem feita, documentos conferidos, nada encontrado — e ninguém humilhado.', 'Um deles tinha mandado de prisão em aberto. Conduzido sem um empurrão.'],
    falha: ['A abordagem esquentou e a esquina inteira se juntou. A viatura saiu sob vaias.', 'Alguém filmou tudo. O vídeo chegou à corregedoria antes de você chegar ao batalhão.'] },
  { id: 'roubo_banco', nome: 'Cerco a um roubo em andamento', sobre: 'Alarme numa agência; dentro, gente armada e funcionários.', risco: 0.55, ferir: 0.4,
    escolhas: [E('cercar', 'Fechar o cerco e esperar o negociador', 'Demora. Costuma terminar sem sangue.', -0.1, 'cauteloso'), E('entrar', 'Entrar antes que fujam', 'Pode acabar logo. Pode acabar mal.', 0.15, 'heroi')],
    sucesso: ['Os assaltantes se renderam na porta, com as mãos na cabeça. Nenhum funcionário ferido.', 'O cerco segurou a fuga; a negociação fez o resto.'],
    falha: ['Fugiram por uma saída que ninguém conhecia. Troca de tiros na rua de trás.', 'Um colega levou um tiro no colete. Viveu. Você não esqueceu.'] },
  { id: 'incursao', nome: 'Operação numa área dominada', sobre: 'Mandados de busca num território que o crime controla. Escola fechada, comércio fechado.', risco: 0.6, ferir: 0.45,
    escolhas: [E('planejada', 'Seguir o planejamento à risca', 'Mais lento. Menos surpresas.', -0.05, 'cauteloso'), E('avancar', 'Avançar além do previsto atrás de um alvo', 'Pode render a prisão do ano. Pode render a pior noite da vida.', 0.15, 'heroi')],
    sucesso: ['Mandados cumpridos, armas apreendidas, ninguém da comunidade ferido. Raro — e contado no batalhão.', 'O alvo principal foi preso dormindo. A operação terminou antes do almoço.'],
    falha: ['Tiroteio por horas. Moradores no chão de casa. Ninguém ganhou.', 'A operação vazou: o alvo saiu na véspera. Ficaram as marcas nas paredes.'] },
  { id: 'manifestacao', nome: 'Manifestação no centro', sobre: 'Milhares na avenida. Uma parte quer quebrar vitrines; a maioria, não.', risco: 0.4, ferir: 0.3,
    escolhas: [E('proporcao', 'Conter só quem quebra', 'O difícil: separar no meio da multidão.', 0.05), E('dispersar', 'Dispersar todo mundo', 'Rápido. Atinge quem só estava ali.', 0, 'excesso')],
    sucesso: ['A manifestação seguiu; os três que quebravam foram detidos. No dia seguinte, ninguém falava da polícia.', 'Uma noite tensa que terminou sem feridos.'],
    falha: ['Uma bomba de efeito moral atingiu quem não devia. A foto rodou o país.', 'Pedrada no capacete. A noite ficou na memória e no ombro.'] },
  { id: 'estadio', nome: 'Policiamento de clássico', sobre: 'Duas torcidas organizadas, um estádio, a saída pela mesma avenida.', risco: 0.35, ferir: 0.3,
    sucesso: ['As organizadas saíram em horários separados; nenhuma briga registrada. Clássico de paz.', 'Uma emboscada entre torcidas foi desfeita antes de começar, num posto de estrada.'],
    falha: ['A briga começou longe do estádio, onde ninguém esperava. Feridos dos dois lados.'] },
  { id: 'reintegracao', nome: 'Reintegração de posse', sobre: 'Cumprir a ordem do juiz num terreno ocupado por famílias.', risco: 0.4, ferir: 0.25,
    escolhas: [E('negociar', 'Negociar a saída, dar prazo', 'Mais horas. Menos trauma.', -0.05, 'cauteloso'), E('cumprir', 'Cumprir no horário marcado', 'A ordem é a ordem.', 0.05)],
    sucesso: ['As famílias saíram com as coisas no caminhão da prefeitura. Ninguém se feriu; ninguém comemorou.'],
    falha: ['Pneus queimados, pedras, choro. A ordem foi cumprida e ninguém dormiu direito.'] },
  // ---------------------------------------------------------------- Operações especiais
  { id: 'refens', nome: 'Ocorrência com reféns', sobre: 'Um homem armado com a família dentro de casa. A cidade inteira assistindo pela TV.', risco: 0.6, ferir: 0.3,
    escolhas: [E('negociar', 'Negociar por horas', 'A ferramenta que mais salva.', -0.1, 'cauteloso'), E('invadir', 'Entrar no momento certo', 'Quando a negociação acaba.', 0.15, 'heroi')],
    sucesso: ['Depois de catorze horas, ele saiu de mãos para cima. Todos os reféns vivos.', 'A entrada durou segundos. Os reféns saíram nos braços da equipe.'],
    falha: ['Terminou mal, e você ainda pensa em cada minuto daquela tarde.'] },
  { id: 'alto_risco', nome: 'Mandado de alto risco', sobre: 'Prender um homem que jurou não ser preso vivo.', risco: 0.55, ferir: 0.4,
    sucesso: ['Preso sem um tiro disparado, às cinco da manhã, de pijama.', 'Ele tentou fugir pelo telhado; a equipe já estava lá.'],
    falha: ['Troca de tiros. A equipe voltou inteira; o mandado, não.'] },
  { id: 'artefato', nome: 'Suspeita de artefato explosivo', sobre: 'Uma mochila abandonada na rodoviária lotada.', risco: 0.4, ferir: 0.2, desde: 1970,
    sucesso: ['A rodoviária foi evacuada em minutos; a mochila tinha roupa suja e um livro. Melhor assim.', 'Era de verdade. Foi neutralizada; ninguém soube o quanto chegou perto.'],
    falha: ['A evacuação virou correria e houve feridos na escada. A mochila era de um turista distraído.'] },
  // ---------------------------------------------------------------- Ambiental, montada, canil, aviação
  { id: 'desmatamento', nome: 'Fiscalização de desmatamento', sobre: 'Toras empilhadas numa estrada de terra, longe de qualquer licença.', risco: 0.35, ferir: 0.2,
    sucesso: ['Caminhões apreendidos, área embargada. O dono "não sabia de nada".', 'Uma serraria clandestina fechada no meio do mato.'],
    falha: ['Chegaram e o acampamento estava vazio, ainda quente. Alguém avisou.'] },
  { id: 'animais', nome: 'Tráfico de animais silvestres', sobre: 'Uma denúncia: aves engaioladas num porta-malas na rodovia.', risco: 0.2, ferir: 0.05,
    sucesso: ['Cento e doze passarinhos soltos depois de semanas no centro de triagem. Você viu a revoada.'],
    falha: ['O carro era outro; o porta-malas, vazio. A denúncia era velha.'] },
  { id: 'montado', nome: 'Policiamento montado', sobre: 'O cavalo, o parque, o jogo de domingo: a polícia vista de cima.', risco: 0.15, ferir: 0.2,
    sucesso: ['As crianças fizeram fila para fazer carinho no cavalo. Um batedor de carteira desistiu do domingo.'],
    falha: ['O cavalo se assustou com um rojão. Queda feia, mas sem nada quebrado.'] },
  { id: 'faro', nome: 'O cão de faro', sobre: 'Rodoviária, aeroporto, encomendas: o cão trabalha, você interpreta.', risco: 0.15, ferir: 0.05,
    sucesso: ['O cão sentou ao lado de uma mala azul. Dentro, a maior apreensão do mês.', 'Um menino perdido no parque, achado pelo faro em meia hora.'],
    falha: ['Uma tarde inteira e nada. O cão também tem dias ruins.'] },
  { id: 'helicoptero', nome: 'Apoio aéreo', sobre: 'O helicóptero: resgate em enchente, perseguição vista do alto, transporte de ferido.', risco: 0.35, ferir: 0.15,
    sucesso: ['Uma família tirada de cima de um telhado, com a água subindo. A imagem foi a mais vista do dia.', 'Do alto, o carro em fuga não tinha para onde ir.'],
    falha: ['Vento demais, visibilidade de menos. O pouso de emergência foi num campo de futebol.'] },
  // ---------------------------------------------------------------- Investigação
  { id: 'plantao', nome: 'Plantão na delegacia', sobre: 'Vinte e quatro horas de balcão: furtos, brigas, flagrantes, gente desesperada.', risco: 0.1, ferir: 0.05,
    sucesso: ['Uma senhora roubada saiu com o boletim e com a sensação de ter sido ouvida.', 'Um flagrante bem lavrado, que o juiz não vai derrubar.'],
    falha: ['Um flagrante mal lavrado na madrugada: o juiz soltou o preso na audiência de custódia.'] },
  { id: 'cena_crime', nome: 'Um homicídio no bairro', sobre: 'O corpo, a rua, os vizinhos que não viram nada.', risco: 0.3, ferir: 0.05,
    escolhas: [E('metodo', 'Investigar com calma, prova por prova', 'Meses. Condena.', -0.05, 'cauteloso'), E('pressao', 'Pressionar o suspeito óbvio por uma confissão', 'Rápido. A confissão arrancada cai no tribunal.', 0.05, 'excesso')],
    sucesso: ['Três meses depois, o inquérito fechou com prova técnica e testemunha. O júri condenou.', 'A câmera de uma farmácia mostrou o que ninguém tinha visto.'],
    falha: ['O caso esfriou. A mãe da vítima liga todo mês.', 'A defesa derrubou a confissão: o suspeito saiu e o caso voltou para a estaca zero.'] },
  { id: 'caso_frio', nome: 'Um caso antigo', sobre: 'Uma pasta amarelada de outro delegado, e uma família que nunca parou de perguntar.', risco: 0.25, ferir: 0,
    sucesso: ['Um exame novo numa prova velha: depois de onze anos, um nome.'],
    falha: ['Nenhuma pista nova. A pasta voltou para o armário.'] },
  { id: 'quadrilha', nome: 'Desmontar uma quadrilha de roubos', sobre: 'Escutas autorizadas, campanas, um mapa de fotos na parede.', risco: 0.35, ferir: 0.2,
    sucesso: ['Doze presos na mesma manhã. O delegado deu a entrevista; você sabe quem fez o trabalho.'],
    falha: ['O chefe fugiu na véspera. Os presos eram os pequenos.'] },
  { id: 'informante', nome: 'O informante', sobre: 'Alguém de dentro quer falar — e quer alguma coisa em troca.', risco: 0.3, ferir: 0.15,
    escolhas: [E('formal', 'Formalizar a colaboração com o promotor', 'Mais lento. Vale em juízo.', 0), E('arrego', 'Pagar com parte do que foi apreendido', 'Funciona. É crime.', 0, 'corrupcao')],
    sucesso: ['A informação valeu: um depósito inteiro de drogas, num endereço que ninguém suspeitava.'],
    falha: ['O informante sumiu. Do outro lado, alguém descobriu que ele falava.'] },
  { id: 'golpe', nome: 'Golpe pela internet', sobre: 'Dezenas de vítimas do mesmo golpe, cada uma achando que foi só ela.', risco: 0.2, ferir: 0, desde: 1997,
    sucesso: ['O rastro levou a um apartamento com quarenta celulares numa mesa. Parte do dinheiro voltou.'],
    falha: ['As contas eram de laranjas; o dinheiro, já em outro país.'] },
  { id: 'protetiva', nome: 'Medida protetiva', sobre: 'Uma mulher na delegacia, de madrugada, com o filho no colo.', risco: 0.2, ferir: 0.05,
    sucesso: ['Medida protetiva pedida e concedida no mesmo dia; ela foi para a casa da irmã em segurança.'],
    falha: ['O agressor descumpriu a medida. Foi preso — depois de mais um susto.'] },
  { id: 'cativeiro', nome: 'Sequestro', sobre: 'Um empresário sumido, uma ligação pedindo dinheiro, uma família sem dormir.', risco: 0.55, ferir: 0.3,
    escolhas: [E('negociar', 'Negociar e rastrear', 'Tempo é o que mais falta — e o que mais salva.', -0.05, 'cauteloso'), E('estourar', 'Estourar o cativeiro assim que achado', 'Rápido. Lá dentro, tudo pode acontecer.', 0.15, 'heroi')],
    sucesso: ['O cativeiro foi encontrado numa chácara. Ele saiu vivo, magro e chorando.', 'A família pagou menos do que pediram; a quadrilha caiu na entrega.'],
    falha: ['Os sequestradores mudaram de lugar na véspera. A negociação recomeçou do zero.'] },
  // ---------------------------------------------------------------- Federal
  { id: 'contrabando', nome: 'Fronteira', sobre: 'A ponte, a estrada de terra, o rio: o que passa sem passar pela alfândega.', risco: 0.35, ferir: 0.2,
    sucesso: ['Uma carreta de cigarros e eletrônicos apreendida no posto. O motorista "só dirigia".', 'Armas escondidas num fundo falso de caminhão. Não chegaram a ninguém.'],
    falha: ['O barco cruzou o rio de noite, sem luz. Ninguém viu nada a tempo.'] },
  { id: 'lavagem', nome: 'Operação contra lavagem de dinheiro', sobre: 'Meses de planilhas. Na ponta, gente com sobrenome e advogado caro.', risco: 0.3, ferir: 0.05,
    escolhas: [E('ate_o_fim', 'Seguir o dinheiro até o fim', 'Chega mais alto. Atrai pressão.', 0.05), E('engavetar', 'Aceitar o "conselho" de parar onde está', 'A carreira fica tranquila. O dinheiro chega por fora.', 0, 'corrupcao')],
    sucesso: ['A operação foi deflagrada às seis da manhã: busca e apreensão em sete endereços e um nome conhecido no jornal da noite.'],
    falha: ['A operação vazou. Os documentos estavam picados quando a equipe chegou.'] },
  { id: 'aeroporto', nome: 'Imigração no aeroporto', sobre: 'Passaportes falsos, gente traficada, mulas com cápsulas no estômago.', risco: 0.2, ferir: 0.05,
    sucesso: ['Três jovens enganadas com promessa de emprego lá fora, tiradas da fila de embarque a tempo.'],
    falha: ['O passaporte falso era bom demais. Passou.'] },
  { id: 'rodovia', nome: 'Rodovia federal', sobre: 'Quilômetros de asfalto, caminhão com excesso de peso, acidente de madrugada.', risco: 0.25, ferir: 0.15,
    sucesso: ['Uma carga roubada recuperada no posto de pesagem.', 'Um caminhoneiro que dormia ao volante parado a tempo — e um café pago do seu bolso.'],
    falha: ['Um acidente com cinco carros no nevoeiro. O dia mais longo do ano.'] },
  // ---------------------------------------------------------------- Guarda municipal
  { id: 'escola', nome: 'Ronda escolar', sobre: 'A entrada e a saída das escolas do bairro: drogas no portão, brigas, pais aflitos.', risco: 0.1, ferir: 0.05,
    sucesso: ['Os alunos passaram a cumprimentar pelo nome. A venda no portão mudou de esquina — e depois sumiu.'],
    falha: ['Uma briga na saída virou vídeo. A guarda chegou quando já tinha acabado.'] },
  { id: 'ambulante', nome: 'Comércio irregular', sobre: 'A ordem é recolher as mercadorias dos camelôs da praça.', risco: 0.2, ferir: 0.15,
    escolhas: [E('orientar', 'Orientar e dar prazo', 'Mais conversa. A chefia quer números.', 0), E('apreender', 'Apreender tudo', 'Cumpre a ordem. A praça não esquece.', 0.05)],
    sucesso: ['A feira foi para o lugar autorizado. Os camelôs reclamaram — e ficaram.'],
    falha: ['A apreensão virou confusão. Mercadoria no chão, gente chorando, foto no jornal.'] },
  { id: 'patrimonio', nome: 'O patrimônio da cidade', sobre: 'Praças, postos de saúde, a fiação do semáforo que some toda semana.', risco: 0.15, ferir: 0.1,
    sucesso: ['Pegaram em flagrante quem cortava os cabos do semáforo. O cruzamento voltou a funcionar.'],
    falha: ['O posto de saúde foi arrombado de novo, na noite em que você estava em outra ronda.'] },
  // ---------------------------------------------------------------- Polícia penal
  { id: 'revista', nome: 'Revista nas celas', sobre: 'Celulares, facas improvisadas, bilhetes. Na galeria, todo mundo sabe que você vem.', risco: 0.3, ferir: 0.25,
    escolhas: [E('rigor', 'Revista completa', 'O trabalho. A galeria fica tensa.', 0.05), E('vista_grossa', 'Fazer vista grossa em troca de "ajuda"', 'Dinheiro e paz na galeria. É crime.', 0, 'corrupcao')],
    sucesso: ['Trinta celulares apreendidos numa manhã. Uma ordem de fora deixou de chegar.'],
    falha: ['A revista virou empurra-empurra na galeria. Um colega saiu com o braço cortado.'] },
  { id: 'rebeliao', nome: 'Motim', sobre: 'Colchões queimando, agentes no corredor, presos no telhado.', risco: 0.6, ferir: 0.4,
    escolhas: [E('negociar', 'Negociar com as lideranças', 'Demora. Costuma salvar vidas dos dois lados.', -0.1, 'cauteloso'), E('retomar', 'Retomar o pavilhão à força', 'Rápido. O preço vem depois.', 0.15, 'excesso')],
    sucesso: ['Depois de dezoito horas, os reféns foram soltos e o pavilhão foi entregue. Nenhuma morte.'],
    falha: ['Ninguém morreu, mas a cena não sai da cabeça. E o processo administrativo chegou.'] },
  { id: 'escolta_preso', nome: 'Escolta de preso', sobre: 'Do presídio ao fórum, do fórum ao hospital: o momento em que a fuga é mais fácil.', risco: 0.3, ferir: 0.2,
    sucesso: ['Audiência feita, preso de volta, sem incidente.'],
    falha: ['Uma tentativa de resgate no caminho do hospital. Repelida — por pouco.'] },
  // ---------------------------------------------------------------- Perícia
  { id: 'local_crime', nome: 'Local de crime', sobre: 'Isolar, fotografar, coletar: a prova que fala quando ninguém fala.', risco: 0.15, ferir: 0,
    sucesso: ['Uma marca no batente que mudou o inquérito inteiro.', 'O laudo derrubou a versão do suspeito no júri.'],
    falha: ['O local foi mexido antes da perícia chegar. Metade da prova se perdeu.'] },
  { id: 'dna', nome: 'Exame de DNA', sobre: 'Um vestígio pequeno, um banco de dados, uma resposta que demora.', risco: 0.15, ferir: 0, desde: 1995,
    sucesso: ['O DNA inocentou um homem preso havia seis anos. Você assinou o laudo.'],
    falha: ['A amostra estava contaminada. Não houve segunda chance.'] },
  { id: 'laudo', nome: 'O laudo que incomoda', sobre: 'O resultado complica alguém importante. Um telefonema pede "cuidado".', risco: 0.2, ferir: 0,
    escolhas: [E('tecnico', 'Assinar o laudo como é', 'A ciência não negocia. A pressão também não.', 0.05), E('ajustar', 'Suavizar a conclusão', 'Fica todo mundo tranquilo. Menos a verdade.', 0, 'corrupcao')],
    sucesso: ['O laudo segurou no tribunal. O telefonema não voltou a tocar.'],
    falha: ['Transferido para uma cidade pequena "por necessidade do serviço". O laudo ficou.'] },
  // ---------------------------------------------------------------- Bombeiros
  { id: 'incendio_casa', nome: 'Incêndio numa casa', sobre: 'Fumaça preta, uma família na calçada e alguém gritando que o avô ficou lá dentro.', risco: 0.45, ferir: 0.35,
    escolhas: [E('entrar', 'Entrar para buscar o avô', 'É para isso que se veste a roupa.', 0.1, 'heroi'), E('fora', 'Atacar o fogo de fora e esperar a ventilação', 'Mais seguro para a equipe. O tempo corre.', -0.05, 'cauteloso')],
    sucesso: ['Você saiu da fumaça com o avô nos ombros. A neta não largou a sua mão até a ambulância.', 'O fogo foi controlado antes de chegar aos quartos. A casa fica; as fotos de família também.'],
    falha: ['O teto cedeu antes. A equipe saiu a tempo; a casa, não.', 'Uma queimadura no braço, a roupa derretida no ombro. Vai cicatrizar.'] },
  { id: 'incendio_predio', nome: 'Incêndio em prédio', sobre: 'Andares altos, escada de emergência cheia de fumaça, gente na janela.', risco: 0.6, ferir: 0.4,
    sucesso: ['Quarenta pessoas descidas pela escada e pela plataforma. O prédio queimou; ninguém ficou.'],
    falha: ['Nem todos saíram. O luto de uma cidade inteira — e o seu, em silêncio.'] },
  { id: 'florestal', nome: 'Incêndio florestal', sobre: 'Dias seguidos de linha de fogo, vento virando, folga nenhuma.', risco: 0.4, ferir: 0.3,
    sucesso: ['O fogo parou a duzentos metros das casas. A comunidade fez almoço para a guarnição.'],
    falha: ['O vento virou e a linha recuou. Hectares perdidos, a pele ardendo por semanas.'] },
  { id: 'ferragens', nome: 'Vítima presa nas ferragens', sobre: 'Um carro dobrado contra o poste e alguém consciente lá dentro.', risco: 0.3, ferir: 0.15,
    sucesso: ['Quarenta minutos cortando lata. Ela saiu viva e perguntou pelo cachorro — que também estava bem.'],
    falha: ['Saiu das ferragens a tempo, mas não resistiu no hospital. Você foi ao enterro sem farda.'] },
  { id: 'enchente', nome: 'Enchente', sobre: 'A água subiu de madrugada. Bote, corda, gente no telhado.', risco: 0.45, ferir: 0.3,
    sucesso: ['Trinta e sete pessoas e um papagaio tirados do bairro alagado em uma noite.', 'Uma criança passada de mão em mão até o bote. A foto correu o mundo.'],
    falha: ['A correnteza levou o bote. A equipe voltou nadando, machucada e inteira.'] },
  { id: 'desabamento', nome: 'Desabamento', sobre: 'Um sobrado caiu depois da chuva. Debaixo, vozes.', risco: 0.5, ferir: 0.35,
    sucesso: ['Doze horas de escombros e um homem tirado vivo. O bairro aplaudiu às três da manhã.'],
    falha: ['Uma parede cedeu durante a busca. Você saiu com a perna presa e o capacete rachado.'] },
  { id: 'cardiaca', nome: 'Parada cardíaca na rua', sobre: 'Um senhor caído na fila do banco. Cada minuto conta.', risco: 0.3, ferir: 0,
    sucesso: ['O coração voltou na terceira tentativa. Ele mandou uma carta de agradecimento ao quartel meses depois.'],
    falha: ['Foi feito tudo. Não deu.'] },
  { id: 'engasgo', nome: 'Bebê engasgado', sobre: 'Uma mãe correndo para o quartel com o filho roxo nos braços.', risco: 0.2, ferir: 0,
    sucesso: ['O choro do bebê foi o som mais alto que o quartel ouviu naquele ano.'],
    falha: ['Ele voltou a respirar a caminho do hospital. O susto foi seu também.'] },
  { id: 'afogamento', nome: 'Afogamento', sobre: 'Bandeira vermelha, mar puxando, um banhista que não ouviu o apito.', risco: 0.35, ferir: 0.15,
    sucesso: ['Ele foi tirado da corrente de retorno e devolvido à areia, tossindo e pedindo desculpas.'],
    falha: ['O mar estava mais forte que você. O resgate deu certo com o reforço; você saiu de lá exausto e assustado.'] },
  { id: 'mergulho', nome: 'Mergulho de busca', sobre: 'Água escura, visibilidade zero, uma família esperando na margem.', risco: 0.4, ferir: 0.2,
    sucesso: ['Você achou o que a família precisava achar para poder se despedir.'],
    falha: ['Três dias de mergulho e nada. A correnteza decide.'] },
  { id: 'altura', nome: 'Resgate em altura', sobre: 'Um trabalhador pendurado no andaime do décimo quinto andar.', risco: 0.4, ferir: 0.2,
    sucesso: ['Descido de corda, amarrado a você, os dois olhando para cima. Ele não largou o capacete.'],
    falha: ['O andaime cedeu no meio do resgate. Ninguém caiu — por um nó bem dado.'] },
  { id: 'trilha', nome: 'Busca na montanha', sobre: 'Um grupo de trilheiros perdido, a noite chegando, a temperatura caindo.', risco: 0.35, ferir: 0.2,
    sucesso: ['Achados ao amanhecer numa gruta, com frio e com fome. Todos vivos.'],
    falha: ['A neblina fechou a busca por dois dias. Acharam todos — com hipotermia.'] },
  { id: 'vistoria', nome: 'Vistoria de casa noturna', sobre: 'Saída de emergência trancada, extintor vencido, mil pessoas na sexta.', risco: 0.1, ferir: 0,
    escolhas: [E('interditar', 'Interditar até corrigir', 'O certo. O dono tem amigos.', 0.05), E('liberar', 'Liberar com um "agrado"', 'Dinheiro na mão. Se pegar fogo, o nome é o seu.', 0, 'corrupcao')],
    sucesso: ['A casa abriu um mês depois, com saídas desobstruídas. Talvez você nunca saiba o que evitou.'],
    falha: ['O dono foi à imprensa dizer que era perseguição. A interdição ficou.'] },
  { id: 'bicho', nome: 'Resgate de animal', sobre: 'Um gato no alto da árvore, uma cobra na cozinha, um cavalo no buraco.', risco: 0.1, ferir: 0.1,
    sucesso: ['A jiboia foi devolvida ao mato. A dona da cozinha jurou nunca mais abrir o armário.', 'O gato desceu no colo, arranhando o seu braço inteiro. A menina dona dele fez um desenho para o quartel.'],
    falha: ['O cavalo assustado deu um coice no colega. Saiu do buraco; o colega, da escala.'] },
  // ---------------------------------------------------------------- Forças Armadas: Exército
  { id: 'campo', nome: 'Exercício no campo', sobre: 'Duas semanas no mato: barraca, ração fria, chuva, marcha.', risco: 0.15, ferir: 0.15,
    sucesso: ['A companhia terminou a marcha inteira. O capitão citou o seu nome na formatura.'],
    falha: ['Torceu o tornozelo no terceiro dia e voltou de caminhão.'] },
  { id: 'defesa_civil', nome: 'Apoio em desastre', sobre: 'Chuva, deslizamento, estrada cortada: a tropa vai onde a cidade não chega.', risco: 0.3, ferir: 0.15,
    sucesso: ['Uma ponte provisória montada em dois dias reabriu a estrada para o socorro.', 'Cestas, água e remédio levados de caminhão até o último bairro isolado.'],
    falha: ['A lama venceu a máquina. O trabalho continuou a pá, por semanas.'] },
  { id: 'selva', nome: 'Patrulha na selva', sobre: 'Dias na floresta, rio por estrada, a fronteira sem cerca.', risco: 0.35, ferir: 0.25,
    sucesso: ['Uma pista de pouso clandestina encontrada e inutilizada perto da fronteira.', 'A patrulha voltou inteira depois de doze dias. Na comunidade ribeirinha, ganharam peixe e farinha.'],
    falha: ['Malária no oitavo dia. Evacuado de barco, ardendo de febre.'] },
  { id: 'salto', nome: 'Salto de paraquedas', sobre: 'A porta aberta do avião, o vento, o comando.', risco: 0.25, ferir: 0.25,
    sucesso: ['Salto perfeito na área de lançamento. Mais um na caderneta.'],
    falha: ['Pouso ruim numa cerca de arame. O joelho lembra até hoje.'] },
  { id: 'especial', nome: 'Operação especial', sobre: 'Poucos, em silêncio, longe: o tipo de missão que nunca sai no jornal.', risco: 0.55, ferir: 0.35,
    sucesso: ['Missão cumprida. Ninguém em casa vai saber o que foi; você sabe.'],
    falha: ['Algo deu errado lá. A equipe voltou; não do jeito que foi.'] },
  { id: 'ponte', nome: 'Obra da engenharia', sobre: 'Uma estrada no meio do nada, uma ponte onde só havia balsa, um poço no sertão.', risco: 0.2, ferir: 0.15,
    sucesso: ['A ponte foi inaugurada com banda e pipoca. A balsa virou passeio.', 'O poço jorrou água no terceiro dia. As crianças dançaram na lama.'],
    falha: ['A chuva levou o aterro. Recomeçar faz parte da engenharia.'] },
  { id: 'blindados', nome: 'Manobra de blindados', sobre: 'Os carros de combate no campo de instrução, poeira e barulho.', risco: 0.2, ferir: 0.15,
    sucesso: ['A manobra foi a melhor da brigada no ano.'],
    falha: ['Um blindado atolou e a manobra parou por horas. A culpa sobrou para você.'] },
  { id: 'fronteira_mil', nome: 'Operação de fronteira', sobre: 'Postos de bloqueio na fronteira: contrabando, armas, drogas.', risco: 0.35, ferir: 0.2,
    sucesso: ['Uma carga de armas apreendida num caminhão de soja. Não chegaram às ruas.'],
    falha: ['Um barco passou à noite pelo rio. O posto estava no lugar errado.'] },
  // ---------------------------------------------------------------- Marinha
  { id: 'patrulha_mar', nome: 'Patrulha da costa', sobre: 'Semanas embarcado, mar grosso, pesca ilegal e contrabando no radar.', risco: 0.25, ferir: 0.15,
    sucesso: ['Um barco de pesca ilegal apreendido em águas protegidas.', 'Um veleiro à deriva rebocado até o porto, com a família inteira enjoada e viva.'],
    falha: ['Tempestade de três dias. O navio aguentou; o estômago, não.'] },
  { id: 'busca_mar', nome: 'Busca e salvamento no mar', sobre: 'Um pesqueiro sem rádio desde ontem.', risco: 0.35, ferir: 0.15,
    sucesso: ['Os cinco pescadores foram achados agarrados ao casco virado. Todos vivos.'],
    falha: ['Acharam só o barco. A busca foi encerrada depois de uma semana.'] },
  { id: 'fuzileiros', nome: 'Desembarque anfíbio', sobre: 'Do navio para a praia, de madrugada, com água pela cintura.', risco: 0.35, ferir: 0.25,
    sucesso: ['O desembarque foi o mais rápido do exercício. O almirante veio apertar mãos.'],
    falha: ['Uma onda virou o bote de desembarque. Ninguém se perdeu; o equipamento, sim.'] },
  { id: 'submarino', nome: 'Patrulha no submarino', sobre: 'Semanas debaixo d’água, sem sol, sem notícia, sem espaço.', risco: 0.25, ferir: 0.05,
    sucesso: ['Quarenta dias submersos. Na volta, o sol doeu nos olhos e a família esperava no cais.'],
    falha: ['Uma pane obrigou a subir antes. Nada grave; o susto, sim.'] },
  { id: 'helicoptero_navio', nome: 'Voo de helicóptero embarcado', sobre: 'Decolar e pousar num convés que balança.', risco: 0.35, ferir: 0.15,
    sucesso: ['Um tripulante ferido de um navio mercante foi levado ao hospital a tempo.'],
    falha: ['Um pouso duro no convés. A aeronave ficou no hangar por meses.'] },
  { id: 'antartica', nome: 'Viagem à Antártica', sobre: 'Meses no navio de apoio à estação de pesquisa: gelo, vento e ciência.', risco: 0.25, ferir: 0.1, desde: 1982,
    sucesso: ['Você viu pinguins, auroras e um céu que não existe em mais lugar nenhum. E levou a estação o que ela precisava.'],
    falha: ['O gelo fechou a baía e o navio esperou três semanas. A saudade, também.'] },
  // ---------------------------------------------------------------- Aeronáutica
  { id: 'guarda_base', nome: 'Guarda da base aérea', sobre: 'Noites no portão e na pista, hangares e aeronaves que valem fortunas.', risco: 0.1, ferir: 0.05,
    sucesso: ['Um invasor curioso com um drone foi pego perto da pista antes de um pouso.'],
    falha: ['Uma noite gelada, um cochilo — e o oficial de dia passou bem na hora.'] },
  { id: 'manutencao_av', nome: 'Manutenção de aeronave', sobre: 'Um avião no hangar e um prazo para voltar a voar.', risco: 0.15, ferir: 0.05,
    sucesso: ['Você achou a trinca que ninguém tinha visto. O avião voou seguro.'],
    falha: ['A peça não chegou e o avião ficou parado. A culpa, como sempre, foi da manutenção.'] },
  { id: 'radar', nome: 'Turno no controle de tráfego aéreo', sobre: 'Dezenas de aviões na tela, um céu de tempestade.', risco: 0.25, ferir: 0,
    sucesso: ['Um avião com pane foi guiado até o pouso. O comandante agradeceu pelo rádio.'],
    falha: ['Duas aeronaves mais perto do que deviam. Nada aconteceu — e houve inquérito.'] },
  { id: 'interceptacao', nome: 'Interceptação', sobre: 'Um avião sem plano de voo entrando no espaço aéreo, perto da fronteira.', risco: 0.4, ferir: 0.1,
    sucesso: ['O avião foi obrigado a pousar. Na cabine, a carga que se suspeitava.'],
    falha: ['Ele cruzou de volta a fronteira a tempo. Voltou para a base sem nada.'] },
  { id: 'demonstracao', nome: 'Voo de demonstração', sobre: 'A esquadrilha da Força Aérea sobre a orla, a cidade olhando para cima.', risco: 0.3, ferir: 0.1, desde: 1952,
    sucesso: ['A fumaça desenhou o céu e uma criança na praia, ali, sonhou com o que vai ser.'],
    falha: ['Um pássaro no motor e a apresentação cancelada. Pousou bem — que é o que importa.'] },
  { id: 'transporte', nome: 'Missão de transporte', sobre: 'Remédio, vacina, urna eletrônica, órgão para transplante: o avião que liga o país.', risco: 0.2, ferir: 0.05,
    sucesso: ['Vacinas entregues numa aldeia sem estrada, numa pista de terra no meio da floresta.', 'Um órgão chegou a tempo a outro estado. Alguém acordou da cirurgia.'],
    falha: ['Pista alagada, pouso abortado. A carga esperou mais um dia.'] },
  { id: 'sar', nome: 'Busca e salvamento aéreo', sobre: 'Um avião pequeno sumiu do radar sobre a serra.', risco: 0.35, ferir: 0.1,
    sucesso: ['Os destroços foram achados no segundo dia — e o piloto, vivo, acenando com a camisa.'],
    falha: ['Dez dias de busca. O mato fechou de novo.'] }
];
export const MISSOES403: Record<string, Missao403> = Object.fromEntries(LISTA.map(m => [m.id, m]));

/* ================================================================ UNIDADES */

export const UNIDADES403: Unidade403[] = [
  // Polícia de rua (PM no Brasil, a polícia do país fora dele)
  { id: 'patrulha', corp: ['ostensiva'], nome: 'radiopatrulha', sobre: 'A viatura no bairro: o chamado do rádio, a ronda, a ocorrência de cada dia.', inicial: true, missoes: ['ronda', 'domestica', 'perseguicao', 'propina', 'parto'] },
  { id: 'transito', corp: ['ostensiva'], nome: 'policiamento de trânsito', sobre: 'Blitz, acidente, escolta: a rua vista do asfalto.', anos: 1, missoes: ['alcoolemia', 'acidente_via', 'escolta', 'propina'] },
  { id: 'tatica', corp: ['ostensiva'], nome: 'força tática', sobre: 'A tropa que chega quando a patrulha não dá conta.', anos: 3, curso: { nome: 'estágio de força tática', chance: 0.55 }, missoes: ['abordagem', 'roubo_banco', 'incursao', 'perseguicao'] },
  { id: 'choque', corp: ['ostensiva'], nome: 'tropa de choque', sobre: 'Estádio, manifestação, reintegração: a multidão é o trabalho.', anos: 3, curso: { nome: 'curso de controle de distúrbios', chance: 0.6 }, missoes: ['manifestacao', 'estadio', 'reintegracao'] },
  { id: 'especial', corp: ['ostensiva', 'investigativa', 'federal'], nome: 'operações especiais', sobre: 'Reféns, mandado de alto risco, artefato suspeito: o chamado que ninguém quer receber.', anos: 5, curso: { nome: 'curso de operações especiais', chance: 0.22 }, desde: 1968, missoes: ['refens', 'alto_risco', 'artefato', 'incursao'] },
  { id: 'ambiental', corp: ['ostensiva'], nome: 'policiamento ambiental', sobre: 'Mata, rio, bicho: o crime que acontece longe da cidade.', anos: 2, desde: 1970, missoes: ['desmatamento', 'animais', 'ronda'] },
  { id: 'montada', corp: ['ostensiva'], nome: 'cavalaria (policiamento montado)', sobre: 'O cavalo, o parque, o estádio: a polícia vista de cima.', anos: 2, missoes: ['montado', 'estadio'] },
  { id: 'canil', corp: ['ostensiva', 'federal', 'penal'], nome: 'canil (cães de faro e de busca)', sobre: 'Um parceiro de quatro patas e um faro que não se engana.', anos: 2, missoes: ['faro'] },
  { id: 'aviacao', corp: ['ostensiva', 'federal', 'bombeiros'], nome: 'aviação (helicópteros)', sobre: 'O resgate na enchente, a perseguição vista do alto.', anos: 6, curso: { nome: 'curso de tripulante de helicóptero', chance: 0.35 }, desde: 1980, missoes: ['helicoptero'] },
  // Investigação
  { id: 'distrito', corp: ['investigativa'], nome: 'delegacia de bairro', sobre: 'O plantão, o boletim, o inquérito que se acumula.', inicial: true, missoes: ['plantao', 'cena_crime', 'protetiva'] },
  { id: 'homicidios', corp: ['investigativa'], nome: 'homicídios', sobre: 'A pergunta mais antiga: quem fez isso.', anos: 2, missoes: ['cena_crime', 'caso_frio', 'informante'] },
  { id: 'roubos', corp: ['investigativa'], nome: 'roubos e quadrilhas', sobre: 'Escutas, campanas, um mapa de fotos na parede.', anos: 2, missoes: ['quadrilha', 'informante'] },
  { id: 'entorpecentes', corp: ['investigativa', 'federal'], nome: 'entorpecentes', sobre: 'A droga, o dinheiro, quem manda e quem só carrega.', anos: 2, missoes: ['informante', 'quadrilha', 'faro'] },
  { id: 'ciber', corp: ['investigativa', 'federal'], nome: 'crimes cibernéticos', sobre: 'O golpe que chega pelo celular e some em outro país.', anos: 1, desde: 1998, missoes: ['golpe'] },
  { id: 'mulher', corp: ['investigativa'], nome: 'atendimento à mulher', sobre: 'A violência que acontece dentro de casa.', anos: 1, desde: 1985, missoes: ['protetiva', 'plantao'] },
  { id: 'antissequestro', corp: ['investigativa'], nome: 'antissequestro', sobre: 'A família sem dormir, o telefone, o relógio.', anos: 4, missoes: ['cativeiro', 'quadrilha'] },
  // Federal
  { id: 'fronteira', corp: ['federal'], nome: 'fronteira', sobre: 'A ponte, a estrada de terra, o rio.', inicial: true, missoes: ['contrabando', 'aeroporto'] },
  { id: 'financeiro', corp: ['federal'], nome: 'crimes financeiros', sobre: 'Planilhas, contas no exterior, sobrenomes conhecidos.', anos: 2, missoes: ['lavagem', 'golpe'] },
  { id: 'imigracao', corp: ['federal'], nome: 'imigração', sobre: 'Aeroporto, porto, passaporte: quem entra e quem é trazido.', anos: 1, missoes: ['aeroporto'] },
  { id: 'rodovias', corp: ['federal'], nome: 'rodovias federais', sobre: 'O asfalto entre os estados.', inicial: true, ocupacoes: ['policial_rodoviario'], missoes: ['rodovia', 'alcoolemia', 'propina', 'acidente_via'] },
  // Guarda municipal
  { id: 'guarda_bairro', corp: ['municipal'], nome: 'ronda do bairro', sobre: 'Praças, postos, escolas: a cidade de perto.', inicial: true, missoes: ['patrimonio', 'ambulante', 'escola'] },
  { id: 'guarda_escolar', corp: ['municipal'], nome: 'ronda escolar', sobre: 'A entrada e a saída das escolas.', anos: 1, missoes: ['escola', 'patrimonio'] },
  // Polícia penal
  { id: 'galeria', corp: ['penal'], nome: 'galeria', sobre: 'Os corredores, as celas, a contagem.', inicial: true, missoes: ['revista', 'rebeliao'] },
  { id: 'escolta_penal', corp: ['penal'], nome: 'escolta', sobre: 'Do presídio ao fórum, do fórum ao hospital.', anos: 2, missoes: ['escolta_preso', 'revista'] },
  { id: 'intervencao', corp: ['penal'], nome: 'grupo de intervenção', sobre: 'O motim, a revista geral, a retomada.', anos: 4, curso: { nome: 'curso de intervenção prisional', chance: 0.4 }, missoes: ['rebeliao', 'revista'] },
  // Perícia
  { id: 'local', corp: ['pericia'], nome: 'local de crime', sobre: 'A prova que fala quando ninguém fala.', inicial: true, missoes: ['local_crime', 'laudo'] },
  { id: 'genetica', corp: ['pericia'], nome: 'genética forense', sobre: 'O DNA que inocenta e o que condena.', anos: 2, desde: 1995, missoes: ['dna', 'laudo'] },
  // Bombeiros
  { id: 'incendio', corp: ['bombeiros'], nome: 'combate a incêndio', sobre: 'A sirene, a mangueira, a fumaça.', inicial: true, missoes: ['incendio_casa', 'incendio_predio', 'florestal', 'bicho'] },
  { id: 'resgate', corp: ['bombeiros'], nome: 'resgate e salvamento', sobre: 'Ferragens, desabamento, enchente.', anos: 1, missoes: ['ferragens', 'desabamento', 'enchente', 'bicho'] },
  { id: 'aph', corp: ['bombeiros'], nome: 'atendimento pré-hospitalar', sobre: 'A ambulância: o coração que para, o bebê engasgado.', anos: 1, missoes: ['cardiaca', 'engasgo', 'ferragens'] },
  { id: 'aquatico', corp: ['bombeiros'], nome: 'salvamento aquático e mergulho', sobre: 'A praia, o rio, a represa: guarda-vidas e mergulhadores.', anos: 2, curso: { nome: 'curso de salvamento aquático', chance: 0.5 }, missoes: ['afogamento', 'mergulho', 'enchente'] },
  { id: 'altura', corp: ['bombeiros'], nome: 'salvamento em altura e montanha', sobre: 'Andaime, penhasco, trilha perdida.', anos: 3, curso: { nome: 'curso de salvamento em altura', chance: 0.45 }, missoes: ['altura', 'trilha'] },
  { id: 'prevencao', corp: ['bombeiros'], nome: 'prevenção e vistorias', sobre: 'O incêndio que não acontece: saídas, extintores, alvarás.', anos: 4, missoes: ['vistoria'] },
  // Exército
  { id: 'infantaria', corp: ['exercito'], nome: 'infantaria', sobre: 'A tropa a pé: marcha, campo, guarda.', inicial: true, missoes: ['campo', 'defesa_civil', 'fronteira_mil'] },
  { id: 'cavalaria_bl', corp: ['exercito'], nome: 'cavalaria blindada', sobre: 'Os carros de combate.', anos: 2, missoes: ['blindados', 'campo'] },
  { id: 'engenharia', corp: ['exercito'], nome: 'engenharia', sobre: 'Pontes, estradas, poços: a obra onde ninguém mais chega.', anos: 2, missoes: ['ponte', 'defesa_civil'] },
  { id: 'selva', corp: ['exercito'], nome: 'tropa de selva', sobre: 'A floresta, o rio, a fronteira sem cerca.', anos: 2, curso: { nome: 'curso de operações na selva', chance: 0.35 }, missoes: ['selva', 'fronteira_mil'] },
  { id: 'paraquedista', corp: ['exercito'], nome: 'infantaria paraquedista', sobre: 'A porta do avião aberta.', anos: 1, curso: { nome: 'curso básico de paraquedista', chance: 0.55 }, missoes: ['salto', 'campo'] },
  { id: 'forcas_especiais', corp: ['exercito'], nome: 'forças especiais', sobre: 'Poucos, em silêncio, longe.', anos: 5, curso: { nome: 'curso de forças especiais', chance: 0.15 }, missoes: ['especial', 'selva', 'salto'] },
  // Marinha
  { id: 'esquadra', corp: ['marinha'], nome: 'navios da esquadra', sobre: 'Embarcado: mar, turno e saudade.', inicial: true, missoes: ['patrulha_mar', 'busca_mar'] },
  { id: 'fuzileiros', corp: ['marinha'], nome: 'fuzileiros navais', sobre: 'Do navio para a praia.', anos: 1, curso: { nome: 'curso de fuzileiro naval', chance: 0.45 }, missoes: ['fuzileiros', 'defesa_civil'] },
  { id: 'submarinos', corp: ['marinha'], nome: 'força de submarinos', sobre: 'Semanas debaixo d’água.', anos: 3, curso: { nome: 'curso de submarinista', chance: 0.4 }, missoes: ['submarino'] },
  { id: 'aviacao_naval', corp: ['marinha'], nome: 'aviação naval', sobre: 'O helicóptero no convés que balança.', anos: 4, oficial: true, curso: { nome: 'curso de aviação naval', chance: 0.3 }, missoes: ['helicoptero_navio', 'busca_mar'] },
  { id: 'antartica', corp: ['marinha'], nome: 'navios de apoio à pesquisa e hidrografia', sobre: 'Cartas náuticas, ciência e — para alguns — a Antártica.', anos: 3, missoes: ['antartica', 'busca_mar'] },
  // Aeronáutica
  { id: 'base_aerea', corp: ['aeronautica'], nome: 'base aérea', sobre: 'Hangar, pista, portão: o que faz o avião voar.', inicial: true, missoes: ['guarda_base', 'manutencao_av'] },
  { id: 'controle', corp: ['aeronautica'], nome: 'controle de tráfego aéreo', sobre: 'Dezenas de aviões numa tela.', anos: 2, curso: { nome: 'curso de controlador de voo', chance: 0.5 }, missoes: ['radar'] },
  { id: 'transporte_aereo', corp: ['aeronautica'], nome: 'aviação de transporte', sobre: 'O avião que liga o país: carga, gente, vacina.', anos: 3, oficial: true, curso: { nome: 'curso de piloto de transporte', chance: 0.4 }, missoes: ['transporte', 'sar'] },
  { id: 'caca', corp: ['aeronautica'], nome: 'aviação de caça', sobre: 'O avião de combate: interceptação, defesa aérea.', anos: 2, oficial: true, curso: { nome: 'curso de piloto de caça', chance: 0.2 }, missoes: ['interceptacao', 'demonstracao'] },
  { id: 'sar_unidade', corp: ['aeronautica'], nome: 'busca e salvamento', sobre: 'Achar quem sumiu do radar.', anos: 3, curso: { nome: 'curso de busca e salvamento', chance: 0.45 }, missoes: ['sar', 'transporte'] }
];

/* ================================================================ NOMES DO PAÍS */

/** O nome local de uma unidade (as tropas de elite e as unidades que têm nome próprio). */
export function nomeDaUnidade403(u: Unidade403, corp: Corp403, pais: string, municipioId: string, ano: number): string {
  const sp = /-sp$/.test(municipioId), rj = /-rj$/.test(municipioId);
  if (pais === 'BR') {
    if (u.id === 'tatica' && corp === 'ostensiva') return sp && ano >= 1970 ? 'ROTA (Rondas Ostensivas Tobias de Aguiar)' : 'Força Tática';
    if (u.id === 'especial' && corp === 'ostensiva') return sp && ano >= 1988 ? 'GATE (Grupo de Ações Táticas Especiais)' : rj && ano >= 1991 ? 'BOPE (Batalhão de Operações Policiais Especiais)' : 'BOPE (operações especiais da PM)';
    if (u.id === 'especial' && corp === 'federal') return ano >= 1987 ? 'COT (Comando de Operações Táticas da PF)' : 'grupo tático da PF';
    if (u.id === 'especial' && corp === 'investigativa') return rj ? 'CORE (Coordenadoria de Recursos Especiais)' : sp ? 'GOE (Grupo de Operações Especiais)' : 'grupo de operações especiais da Polícia Civil';
    if (u.id === 'mulher') return 'Delegacia de Defesa da Mulher';
    if (u.id === 'selva') return 'tropa de selva (curso no CIGS, Manaus)';
    if (u.id === 'paraquedista') return 'Brigada de Infantaria Paraquedista';
    if (u.id === 'caca' && ano >= 1952) return 'aviação de caça (e, para poucos, a Esquadrilha da Fumaça)';
    if (u.id === 'antartica' && ano >= 1982) return 'apoio ao Programa Antártico (PROANTAR)';
    if (u.id === 'transporte_aereo' && ano >= 1931) return 'aviação de transporte (o Correio Aéreo Nacional)';
  }
  if (u.id === 'especial') {
    const elite: Record<string, Partial<Record<Corp403, string>>> = {
      US: { ostensiva: 'SWAT', federal: 'equipe de resgate de reféns do FBI (HRT)' },
      GB: { ostensiva: 'comando de armas especializadas (firearms unit)' },
      FR: { ostensiva: ano >= 1985 ? 'RAID' : 'brigada de intervenção', federal: ano >= 1974 ? 'GIGN (Gendarmerie)' : 'Gendarmerie' },
      DE: { ostensiva: 'SEK (unidade especial da polícia do estado)', federal: ano >= 1972 ? 'GSG 9' : 'polícia federal de fronteiras' },
      IT: { ostensiva: ano >= 1978 ? 'NOCS' : 'reparto speciale', federal: ano >= 1978 ? 'GIS dos Carabinieri' : 'Carabinieri' },
      ES: { ostensiva: ano >= 1978 ? 'GEO (Grupo Especial de Operaciones)' : 'unidade especial' },
      PT: { ostensiva: 'GOE (Grupo de Operações Especiais da PSP)' },
      JP: { ostensiva: 'SAT (Special Assault Team)' },
      CL: { ostensiva: 'GOPE (Carabineros)' }
    };
    const x = elite[pais]?.[corp];
    if (x) return x;
  }
  if (u.id === 'fuzileiros') return ({ US: 'Corpo de Fuzileiros Navais (Marines)', GB: 'Royal Marines', FR: 'fuzileiros navais (fusiliers marins)', PT: 'Corpo de Fuzileiros', ES: 'Infantaria de Marinha' } as Record<string, string>)[pais] ?? u.nome;
  if (u.id === 'forcas_especiais') return ({ US: 'forças especiais (Green Berets)', GB: 'SAS', FR: '1º RPIMa (forças especiais)', PT: 'Comandos', AR: 'Companhia de Comandos' } as Record<string, string>)[pais] ?? u.nome;
  return u.nome;
}

/** O nome da corporação no país (com artigo). */
export function nomeDaCorporacao403(corp: Corp403, pais: string, policiaDoPais: string, ocupacaoId?: string): string {
  if (pais === 'BR') {
    return ({
      ostensiva: 'a Polícia Militar', investigativa: 'a Polícia Civil', federal: ocupacaoId === 'policial_rodoviario' ? 'a Polícia Rodoviária Federal' : 'a Polícia Federal',
      municipal: 'a Guarda Municipal', penal: 'a Polícia Penal', pericia: 'a Polícia Científica', bombeiros: 'o Corpo de Bombeiros Militar'
    } as Record<string, string>)[corp] ?? 'a corporação';
  }
  if (corp === 'ostensiva') return policiaDoPais;
  if (corp === 'bombeiros') {
    return ({
      US: 'o corpo de bombeiros da cidade (fire department)', GB: 'o serviço de bombeiros e resgate', FR: 'os sapadores-bombeiros', DE: 'os bombeiros profissionais (Berufsfeuerwehr)',
      IT: 'os Vigili del Fuoco', PT: 'os bombeiros sapadores', ES: 'os bombeiros', CL: 'os Bomberos de Chile', AR: 'os bombeiros', JP: 'o corpo de bombeiros municipal'
    } as Record<string, string>)[pais] ?? 'o corpo de bombeiros';
  }
  return ({ investigativa: 'a polícia de investigação', federal: 'a polícia federal do país', municipal: 'a guarda da cidade', penal: 'o sistema prisional', pericia: 'a perícia criminal' } as Record<string, string>)[corp] ?? 'a corporação';
}

/** As três Forças, para quem vai prestar concurso ou servir: o que cada uma é. */
export const SOBRE_A_FORCA403: Record<'exercito' | 'marinha' | 'aeronautica', string> = {
  exercito: 'A Força terrestre: quartéis no país inteiro, selva, fronteira, engenharia, paraquedistas, forças especiais.',
  marinha: 'O mar e os rios: navios, submarinos, fuzileiros navais, aviação embarcada, hidrografia — e a Antártica.',
  aeronautica: 'O céu: bases aéreas, controle de tráfego, transporte, busca e salvamento — e, para poucos, o avião de caça.'
};

/* ================================================================ ENVIOS (Forças) */

export interface Envio403 {
  id: string;
  paises: string[];
  forcas: ('exercito' | 'marinha' | 'aeronautica')[];
  de: number;
  ate: number;
  /** Chance por ano de quem serve na Força ser enviado. */
  chance: number;
  /** Guerra de verdade (feridas e trauma possíveis) ou missão de paz/humanitária. */
  guerra?: boolean;
  nome: string;
  texto: string;
}
export const ENVIOS403: Envio403[] = [
  { id: 'feb', paises: ['BR'], forcas: ['exercito'], de: 1944, ate: 1945, chance: 0.35, guerra: true, nome: 'a FEB na Itália', texto: 'Embarcou com a Força Expedicionária Brasileira para a Itália: o frio dos Apeninos, a neve que nunca tinha visto, Monte Castello. "A cobra está fumando."' },
  { id: 'suez', paises: ['BR'], forcas: ['exercito'], de: 1957, ate: 1967, chance: 0.06, nome: 'o Batalhão Suez', texto: 'Um ano com o Batalhão Suez, a força de paz da ONU na faixa de Gaza: deserto, patrulha na linha de armistício e cartas que levavam um mês.' },
  { id: 'haiti', paises: ['BR'], forcas: ['exercito', 'marinha'], de: 2004, ate: 2017, chance: 0.1, nome: 'a missão de paz no Haiti', texto: 'Seis meses no Haiti com a missão de paz da ONU (MINUSTAH): patrulha em Porto Príncipe, crianças correndo atrás do blindado — e, para quem estava lá em 2010, o terremoto.' },
  { id: 'libano', paises: ['BR'], forcas: ['marinha'], de: 2011, ate: 2020, chance: 0.1, nome: 'a força-tarefa marítima no Líbano', texto: 'Meses embarcado na Força-Tarefa Marítima da ONU no Líbano, que o Brasil comandou: o Mediterrâneo, o radar e a costa que não se pode tirar do olho.' },
  { id: 'acolhida', paises: ['BR'], forcas: ['exercito', 'aeronautica'], de: 2018, ate: 2026, chance: 0.06, nome: 'a Operação Acolhida', texto: 'Uma temporada em Roraima na Operação Acolhida: abrigos, vacina e documentos para quem chegava a pé da Venezuela.' },
  { id: 'us_golfo', paises: ['US'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 1990, ate: 1991, chance: 0.4, guerra: true, nome: 'a Guerra do Golfo', texto: 'Enviado ao Golfo Pérsico: meses de espera no deserto, depois cem horas de guerra terrestre.' },
  { id: 'us_afeg', paises: ['US'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 2001, ate: 2021, chance: 0.12, guerra: true, nome: 'o Afeganistão', texto: 'Um período de serviço no Afeganistão: montanhas, poeira, uma base cercada de muros de areia.' },
  { id: 'us_iraque', paises: ['US'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 2003, ate: 2011, chance: 0.18, guerra: true, nome: 'o Iraque', texto: 'Um ano de serviço no Iraque: comboios, calor de cinquenta graus, a estrada que podia explodir.' },
  { id: 'gb_malvinas', paises: ['GB'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 1982, ate: 1982, chance: 0.25, guerra: true, nome: 'as Falklands', texto: 'Embarcou na força-tarefa para as Falklands (Malvinas): três semanas de mar, depois o frio, o vento e a guerra.' },
  { id: 'gb_banner', paises: ['GB'], forcas: ['exercito'], de: 1969, ate: 2007, chance: 0.12, guerra: true, nome: 'a Irlanda do Norte', texto: 'Uma temporada na Irlanda do Norte (Operation Banner): patrulha em ruas onde a guerra não tinha nome de guerra.' },
  { id: 'gb_iraque', paises: ['GB'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 2003, ate: 2009, chance: 0.12, guerra: true, nome: 'o Iraque', texto: 'Meses em Basra, no sul do Iraque: calor, comboios e a sensação de estar sempre sendo olhado.' },
  { id: 'ar_malvinas', paises: ['AR'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 1982, ate: 1982, chance: 0.4, guerra: true, nome: 'as Malvinas', texto: 'Mandado para as Malvinas: o frio que atravessa a roupa, a comida que não chegava, a guerra contra uma potência — e a volta, calada.' },
  { id: 'pt_colonial', paises: ['PT'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 1961, ate: 1974, chance: 0.4, guerra: true, nome: 'a Guerra Colonial', texto: 'Embarcou para a guerra em África — Angola, Moçambique ou Guiné: dois anos de mato, aerogramas para casa e amigos que não voltaram.' },
  { id: 'pt_abril', paises: ['PT'], forcas: ['exercito'], de: 1974, ate: 1974, chance: 0.6, nome: 'o 25 de Abril', texto: 'Na madrugada de 25 de abril de 1974, o seu quartel saiu à rua com o Movimento das Forças Armadas. Cravos nos canos das armas, o povo na rua, a ditadura caindo num só dia.' },
  { id: 'fr_argelia', paises: ['FR'], forcas: ['exercito', 'aeronautica'], de: 1954, ate: 1962, chance: 0.4, guerra: true, nome: 'a Argélia', texto: 'Mandado para a Argélia: uma guerra que em casa não se chamava de guerra.' },
  { id: 'fr_sahel', paises: ['FR'], forcas: ['exercito', 'aeronautica'], de: 2013, ate: 2022, chance: 0.12, guerra: true, nome: 'o Sahel', texto: 'Quatro meses no Sahel (Operação Serval, depois Barkhane): areia, distâncias enormes, bases no meio do nada.' },
  { id: 'es_unifil', paises: ['ES', 'IT', 'FR'], forcas: ['exercito'], de: 2006, ate: 2026, chance: 0.07, nome: 'a missão no Líbano', texto: 'Seis meses no sul do Líbano com os capacetes azuis da ONU (UNIFIL): patrulha na Linha Azul e escolas reconstruídas.' },
  { id: 'it_iraque', paises: ['IT'], forcas: ['exercito'], de: 2003, ate: 2006, chance: 0.1, guerra: true, nome: 'o Iraque', texto: 'Uma temporada em Nassíria, no Iraque: a missão chamada de paz numa terra em guerra.' },
  { id: 'de_isaf', paises: ['DE', 'ES', 'IT', 'CA', 'AU', 'NZ'], forcas: ['exercito', 'aeronautica'], de: 2002, ate: 2021, chance: 0.08, guerra: true, nome: 'o Afeganistão', texto: 'Um período no Afeganistão com a força internacional (ISAF): a base, o comboio, a poeira.' },
  { id: 'mx_dn3', paises: ['MX'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 1966, ate: 2026, chance: 0.15, nome: 'o Plano DN-III-E', texto: 'Mobilizado pelo Plano DN-III-E, o apoio das Forças Armadas à população em desastre: furacão, enchente, terremoto.' },
  { id: 'jp_tohoku', paises: ['JP'], forcas: ['exercito', 'marinha', 'aeronautica'], de: 2011, ate: 2011, chance: 0.7, nome: 'Tōhoku', texto: 'Depois do terremoto e do tsunami de março de 2011, meses no litoral de Tōhoku com as Forças de Autodefesa: buscas, abrigos, banhos de campanha. Ninguém esquece.' },
  { id: 'onu', paises: ['*'], forcas: ['exercito'], de: 1948, ate: 2026, chance: 0.025, nome: 'uma missão de paz da ONU', texto: 'Seis meses com os capacetes azuis da ONU, num país que só conhecia pelo jornal.' }
];

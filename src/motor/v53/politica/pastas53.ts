/**
 * VIDA 53 · Fase 4 — A PASTA DO GOVERNO. Modelo: Mesa (os casos da pasta) + Escada (as entregas).
 *
 * Antes, o ministro da Saúde e o secretário municipal de Esportes tinham os mesmos três botões e as mesmas cinco crises.
 * Agora cada uma das 14 pastas tem:
 *   AS AÇÕES     três próprias (a campanha de vacinação, o concurso de professores, o corte de gastos, a operação
 *                policial...), cada uma com o custo em verba e a chance ditos antes
 *   OS CASOS     seis por pasta, que falam do município, do estado ou do país conforme o nível, e da época; sorteados com
 *                memória (o mesmo caso não volta na mesma passagem); cada saída diz o efeito antes
 *   A EQUIPE     o secretário executivo: um técnico de carreira, um nome do partido ou alguém da sua confiança
 *   A AUDIÊNCIA  a convocação para explicar a pasta na casa legislativa (a Câmara Municipal, a Assembleia, o Congresso)
 *
 * Os casos entram pelo gancho da crise da pasta (`GANCHOS_PODER53`, em `poder41`): sete em cada dez crises do ano são da
 * pasta; as outras, as gerais (a greve, o contrato suspeito, o corte).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { ge } from '../../texto';
import { GANCHOS_PODER53, nomeDoGoverno41 } from '../../v41/politica/poder41';
import { marca41, pol41De } from '../../v41/politica/partido41';
import type { Governo41 } from '../../v41/politica/tipos41';
import { sortear53 } from '../vistos53';

/* ------------------------------------------------------------------ tipos */

export interface Ef53 { confianca?: number; rep?: number; verba?: number; entregas?: number; desgaste?: number; apoio?: number }
export interface AcaoPasta53 { id: string; nome: string; sobre: string; verba: number; chance: number; bom: Ef53; ruim: Ef53; tBom: string; tRuim: string; desde?: number }
export interface OpcaoCaso53 { id: string; nome: string; sobre: string; ef: Ef53; chance?: number; falha?: Ef53; tBom: string; tRuim?: string }
export interface CasoPasta53 { id: string; titulo: string; texto: string; desde?: number; ate?: number; niveis?: Governo41['nivel'][]; opcoes: OpcaoCaso53[] }

/** O lugar, o chefe e a casa do nível do cargo (os textos usam {lugar}, {chefe}, {casa}, {cidade}). */
export function ondeDo53(nivel: Governo41['nivel']): { lugar: string; chefe: string; casa: string } {
  return nivel === 'ministerio' ? { lugar: 'o país', chefe: 'o presidente', casa: 'o Congresso' }
    : nivel === 'secretaria_estadual' ? { lugar: 'o estado', chefe: 'o governador', casa: 'a Assembleia' }
      : { lugar: 'a cidade', chefe: 'o prefeito', casa: 'a Câmara Municipal' };
}
const preencher = (s: string, nivel: Governo41['nivel']) => { const o = ondeDo53(nivel); return s.replace(/\{lugar\}/g, o.lugar).replace(/\{chefe\}/g, o.chefe).replace(/\{casa\}/g, o.casa); };

/* ------------------------------------------------------------------ as ações de cada pasta */

const A = (id: string, nome: string, sobre: string, verba: number, chance: number, bom: Ef53, ruim: Ef53, tBom: string, tRuim: string, desde?: number): AcaoPasta53 => ({ id, nome, sobre, verba, chance, bom, ruim, tBom, tRuim, desde });

export const ACOES_PASTA53: Record<string, AcaoPasta53[]> = {
  'Saúde': [
    A('vacinacao', 'Campanha de vacinação', 'Postos abertos no sábado, carro de som, escola: a cobertura sobe. Custa pouca verba.', 8, 0.7, { entregas: 1, rep: 3, confianca: 3 }, { rep: -1 }, 'A meta de vacinação foi batida em dois meses. O gráfico foi para o jornal.', 'A vacina chegou atrasada e a fila deu a volta no quarteirão.'),
    A('mutirao', 'Mutirão de cirurgias', 'Zera parte da fila de cirurgias eletivas. Custa verba e médico fazendo hora extra.', 15, 0.55, { entregas: 1, rep: 5, apoio: 3 }, { confianca: -3, verba: -5 }, 'Três mil cirurgias em seis fins de semana: gente que esperava havia anos.', 'Faltou anestesista: o mutirão andou pela metade.'),
    A('upa', 'Abrir um pronto-atendimento novo', 'Uma obra que se vê e um custo que fica para sempre na folha.', 20, 0.45, { entregas: 1, rep: 4, confianca: 4 }, { confianca: -4, desgaste: 4 }, 'O pronto-atendimento abriu com fila na porta — de quem não tinha onde ir.', 'A obra parou na metade: a construtora pediu aditivo.')
  ],
  'Educação': [
    A('alfabetizacao', 'Programa de alfabetização na idade certa', 'Formação de professores e material: o resultado aparece em dois anos.', 10, 0.6, { entregas: 1, rep: 3 }, { confianca: -2 }, 'Na avaliação seguinte, a proporção de crianças lendo aos oito anos subiu.', 'O material chegou em agosto. O ano letivo já estava pela metade.'),
    A('concurso_prof', 'Concurso para professores', 'Acaba com o contrato temporário; a folha cresce para sempre.', 15, 0.65, { entregas: 1, apoio: 4, rep: 2 }, { confianca: -3 }, 'Quatro mil professores efetivos tomaram posse em fevereiro.', 'O concurso foi suspenso por uma questão anulada na Justiça.'),
    A('integral', 'Escola em tempo integral', 'Almoço, oficinas e reforço: caro, e muda a vida das famílias.', 18, 0.5, { entregas: 1, rep: 5, apoio: 3 }, { verba: -5, desgaste: 3 }, 'Cem escolas passaram ao tempo integral. As mães contam nas filas.', 'Faltou cozinha: metade das escolas voltou ao meio período no segundo mês.')
  ],
  'Fazenda': [
    A('corte', 'Programa de corte de gastos', 'Revisa contratos e corta o que sobra: a verba das outras pastas sente, e o chefe gosta.', 0, 0.65, { confianca: 7, verba: 10 }, { apoio: -3, desgaste: 4 }, 'Os contratos revistos economizaram o que se esperava — e um pouco mais.', 'O corte bateu em programa que dava voto. Os colegas de governo reclamaram com o chefe.'),
    A('imposto', 'Mexer num imposto', 'Mais arrecadação (ou menos, para aquecer): a conta fecha, o contribuinte reclama.', 5, 0.55, { confianca: 5, verba: 8, desgaste: 3 }, { rep: -3, desgaste: 5 }, 'A arrecadação subiu sem quebrar ninguém. Os números foram para a coletiva.', 'A mudança virou campanha contra o governo nas redes e na rádio.'),
    A('renegociar', 'Renegociar a dívida', 'Prazo maior com os credores: alivia o caixa de agora, a conta fica para depois.', 3, 0.6, { confianca: 5, verba: 12 }, { confianca: -3 }, 'O acordo com os credores liberou o caixa do ano.', 'Os credores não aceitaram: o caixa continuou apertado.')
  ],
  'Justiça': [
    A('operacao', 'Operação contra o crime organizado', 'Planejamento, inteligência e manchete. Se der errado, a manchete é outra.', 10, 0.55, { entregas: 1, rep: 5, confianca: 3 }, { rep: -4, desgaste: 5 }, 'A operação prendeu a cúpula da quadrilha sem um tiro disparado.', 'A operação vazou na véspera: prendeu os pequenos e virou crítica.'),
    A('concurso_policia', 'Concurso para a polícia', 'Mais efetivo na rua em dois anos; a folha cresce.', 14, 0.65, { entregas: 1, apoio: 3, rep: 2 }, { confianca: -2 }, 'Duas mil vagas, e a formação começou no segundo semestre.', 'O edital foi impugnado e o concurso ficou para o ano que vem.'),
    A('prisional', 'Mutirão carcerário', 'Revisa as prisões provisórias com a Defensoria: esvazia celas, e a oposição chama de "soltura".', 6, 0.6, { entregas: 1, rep: 2 }, { rep: -2, desgaste: 4 }, 'Mil presos provisórios tiveram o caso revisto; as celas respiraram.', 'Um dos soltos foi preso de novo em uma semana. A foto foi para todos os jornais.')
  ],
  'Trabalho': [
    A('qualificacao', 'Programa de qualificação profissional', 'Cursos com as escolas técnicas: devagar e para sempre.', 10, 0.6, { entregas: 1, rep: 3, apoio: 2 }, { confianca: -2 }, 'Vinte mil formados; a metade empregada em seis meses.', 'As turmas abriram pela metade: o curso não era o que as empresas procuravam.'),
    A('feirao', 'Feirão do emprego', 'Um fim de semana de vagas reunidas num ginásio: foto, fila e algumas contratações.', 4, 0.7, { rep: 3, apoio: 2 }, { rep: -1 }, 'Fila desde as quatro da manhã — e três mil contratados.', 'Havia mais gente que vaga. A fila virou reportagem.'),
    A('fiscalizacao', 'Força-tarefa contra o trabalho escravo', 'Fiscais e polícia nas fazendas e oficinas denunciadas.', 8, 0.55, { entregas: 1, rep: 4 }, { confianca: -3, desgaste: 3 }, 'Cento e vinte trabalhadores resgatados. O nome das empresas foi para a lista.', 'A força-tarefa chegou a um galpão vazio: alguém avisou.', 1995)
  ],
  'Agricultura': [
    A('credito_rural', 'Crédito para a agricultura familiar', 'Juros baixos para quem planta pouco: o interior agradece.', 12, 0.65, { entregas: 1, apoio: 4, rep: 2 }, { confianca: -2 }, 'O crédito chegou antes do plantio. No interior, o nome é lembrado.', 'O banco travou metade dos contratos por papelada.'),
    A('sanidade', 'Campanha contra a febre aftosa', 'Vacinação do rebanho: o mercado de fora olha esse número.', 8, 0.65, { entregas: 1, confianca: 4 }, { rep: -2 }, 'O rebanho vacinado abriu a porta para a exportação de carne.', 'Um foco apareceu numa fazenda vizinha. O mercado de fora fechou por meses.'),
    A('estradas_rurais', 'Programa de estradas vicinais', 'Cascalho e ponte de madeira: a safra chega à cidade.', 14, 0.55, { entregas: 1, apoio: 3 }, { verba: -4 }, 'A safra deste ano saiu pela estrada nova.', 'A chuva levou metade do cascalho antes da colheita.')
  ],
  'Cidades': [
    A('habitacao', 'Programa de moradia popular', 'Casas para quem mora em área de risco: a obra mais disputada de todas.', 20, 0.5, { entregas: 1, rep: 5, apoio: 5 }, { desgaste: 5, confianca: -4 }, 'A entrega das chaves teve choro e foto. Mil famílias saíram da área de risco.', 'As casas ficaram prontas sem água nem luz: a entrega foi adiada.'),
    A('saneamento', 'Obra de saneamento', 'Cano não aparece na foto, mas muda a saúde de um bairro inteiro.', 16, 0.55, { entregas: 1, rep: 2, confianca: 4 }, { desgaste: 3 }, 'O esgoto do bairro deixou de correr a céu aberto.', 'A obra abriu a rua e não fechou: virou buraco com placa.'),
    A('regularizacao', 'Regularização fundiária', 'A escritura para quem mora há trinta anos no mesmo lugar.', 6, 0.65, { entregas: 1, apoio: 4 }, { confianca: -1 }, 'Duas mil escrituras entregues num ginásio lotado.', 'O cartório e o tribunal emperraram: as escrituras ficaram para o ano que vem.')
  ],
  'Esporte': [
    A('nucleos', 'Núcleos de esporte nas periferias', 'Quadra, professor e uniforme: pouca verba, muita gente atendida.', 7, 0.7, { entregas: 1, apoio: 3, rep: 2 }, { rep: -1 }, 'Cinquenta núcleos abertos. Dez mil crianças no contraturno.', 'Os professores foram contratados, as quadras não ficaram prontas.'),
    A('evento', 'Trazer um evento esportivo', 'Uma etapa internacional: hotel cheio, foto boa, conta alta.', 16, 0.5, { rep: 5, confianca: 3 }, { desgaste: 5, verba: -5 }, 'O evento lotou os hotéis e passou na televisão do mundo inteiro.', 'O evento deu prejuízo, e a auditoria quer ver as contas.'),
    A('bolsa_atleta', 'Bolsa para atletas', 'Uma ajuda mensal para quem compete: medalha daqui a quatro anos.', 8, 0.65, { entregas: 1, rep: 2 }, { confianca: -1 }, 'Quinhentos atletas com bolsa; dois deles no pódio do campeonato seguinte.', 'A bolsa atrasou três meses: os atletas foram à imprensa.', 2005)
  ],
  'Cultura': [
    A('edital', 'Edital de cultura', 'Dinheiro para grupos de teatro, música e cinema escolhidos por comissão.', 8, 0.65, { entregas: 1, rep: 3, apoio: 2 }, { desgaste: 3 }, 'Trezentos projetos contemplados, em todas as regiões.', 'Um projeto premiado virou polêmica nas redes. O edital inteiro foi junto.'),
    A('patrimonio', 'Restaurar um patrimônio histórico', 'O teatro antigo, a igreja tombada: obra lenta e bonita.', 14, 0.55, { entregas: 1, rep: 4 }, { verba: -4 }, 'O teatro reabriu com a plateia de pé.', 'Os restauradores acharam mais estrago que o previsto: a obra dobrou de prazo.'),
    A('festival', 'Festival de rua', 'Três dias de palco aberto: a cidade inteira na rua.', 10, 0.65, { rep: 4, apoio: 3 }, { desgaste: 2 }, 'Trezentas mil pessoas em três dias, sem incidente grave.', 'A chuva cancelou o último dia — e o cachê já estava pago.')
  ],
  'Meio Ambiente': [
    A('fiscalizar', 'Operação contra o desmatamento', 'Fiscais e satélite: o número do desmatamento cai, e quem lucrava com ele se mexe.', 10, 0.55, { entregas: 1, rep: 4 }, { confianca: -4, desgaste: 4 }, 'A taxa de desmatamento caiu pelo segundo ano seguido.', 'Os fiscais foram recebidos a tiro; a operação recuou.'),
    A('parque', 'Criar uma área de proteção', 'Uma reserva nova: o mapa muda, os vizinhos reclamam.', 6, 0.6, { entregas: 1, rep: 3 }, { apoio: -2 }, 'A reserva saiu no diário oficial; a ONG internacional elogiou.', 'Os fazendeiros da região foram à Justiça e travaram o decreto.'),
    A('residuos', 'Fim dos lixões', 'Aterro sanitário e coleta seletiva: obra cara e invisível.', 15, 0.5, { entregas: 1, confianca: 3, rep: 2 }, { desgaste: 3 }, 'O último lixão a céu aberto foi fechado.', 'O aterro novo não teve licença a tempo: o lixão continuou.', 2010)
  ],
  'Transportes': [
    A('asfalto', 'Recuperar estradas e avenidas', 'Tapa-buraco não basta: recapeamento de verdade.', 15, 0.6, { entregas: 1, apoio: 3, rep: 2 }, { desgaste: 3 }, 'Quinhentos quilômetros de asfalto novo.', 'A primeira chuva abriu os buracos de novo: o asfalto era fino.'),
    A('onibus', 'Licitar as linhas de ônibus', 'Contratos novos, frota nova, tarifa em jogo.', 6, 0.5, { entregas: 1, rep: 3, confianca: 3 }, { desgaste: 5 }, 'Ônibus novos com ar-condicionado; a tarifa não subiu.', 'As empresas de sempre foram as únicas a disputar. A licitação virou inquérito.'),
    A('ciclovia', 'Rede de ciclovias', 'Barata e polêmica: o comércio reclama, quem pedala agradece.', 7, 0.6, { entregas: 1, rep: 2 }, { apoio: -2 }, 'Cem quilômetros de ciclovia; o número de ciclistas dobrou.', 'O comércio da avenida fez abaixo-assinado e a obra parou.', 2000)
  ],
  'Desenvolvimento Social': [
    A('cadastro', 'Busca ativa de quem tem direito', 'Equipes batem de porta em porta para achar quem não recebe o que deveria.', 8, 0.65, { entregas: 1, apoio: 4, rep: 2 }, { confianca: -2 }, 'Vinte mil famílias entraram nos programas sociais.', 'As equipes acharam também fraudes: a manchete foi sobre elas.'),
    A('restaurante', 'Restaurante popular', 'Almoço a preço simbólico: fila no primeiro dia.', 12, 0.65, { entregas: 1, apoio: 4, rep: 3 }, { verba: -4 }, 'Mil refeições por dia, a um real.', 'O fornecedor atrasou e o restaurante fechou na segunda semana.'),
    A('abrigo', 'Abrigos para a população de rua', 'Vagas, banho e encaminhamento: o problema que todo mundo vê.', 10, 0.55, { entregas: 1, rep: 3 }, { desgaste: 3 }, 'Os abrigos novos encheram no primeiro frio.', 'Os vizinhos do abrigo fizeram protesto; a obra ficou parada.')
  ],
  'Ciência e Tecnologia': [
    A('bolsas', 'Bolsas de pesquisa', 'Mais bolsas para mestrado e doutorado: o resultado aparece em dez anos.', 10, 0.65, { entregas: 1, rep: 3 }, { confianca: -2 }, 'Cinco mil bolsas novas. As universidades agradeceram por escrito.', 'O corte do meio do ano pegou as bolsas já anunciadas.'),
    A('conectividade', 'Internet nas escolas', 'Fibra e roteador em todas as escolas públicas.', 14, 0.55, { entregas: 1, rep: 3, apoio: 2 }, { verba: -4 }, 'Três mil escolas conectadas.', 'A fibra chegou; os computadores, não.', 2005),
    A('parque_tec', 'Parque tecnológico', 'Universidade e empresas no mesmo terreno: aposta de longo prazo.', 16, 0.45, { entregas: 1, rep: 4, confianca: 3 }, { desgaste: 4 }, 'As primeiras vinte empresas se instalaram no parque.', 'O parque ficou pronto e vazio: nenhuma empresa grande veio.', 1990)
  ],
  'Relações Exteriores': [
    A('acordo', 'Fechar um acordo comercial', 'Anos de negociação: abre mercado, assusta quem compete com o de fora.', 6, 0.45, { entregas: 1, rep: 5, confianca: 4 }, { rep: -2 }, 'O acordo foi assinado depois de três rodadas que varavam a madrugada.', 'A rodada final terminou sem acordo. A imprensa falou em fracasso.'),
    A('resgate', 'Operação de retorno de brasileiros', 'Aviões para trazer de volta quem ficou preso numa crise lá fora.', 10, 0.65, { entregas: 1, rep: 4, apoio: 3 }, { rep: -3 }, 'Os aviões pousaram com quatrocentos brasileiros e muitos abraços na pista.', 'O espaço aéreo fechou: o resgate atrasou uma semana.'),
    A('cupula', 'Sediar uma cúpula internacional', 'Chefes de Estado na capital: prestígio e uma conta de segurança enorme.', 16, 0.55, { rep: 6, confianca: 3 }, { desgaste: 4 }, 'A cúpula terminou com uma declaração assinada por todos.', 'A cúpula terminou com protesto na rua e sem declaração final.')
  ]
};

/* ------------------------------------------------------------------ os casos de cada pasta */

const O = (id: string, nome: string, sobre: string, ef: Ef53, tBom: string, chance?: number, falha?: Ef53, tRuim?: string): OpcaoCaso53 => ({ id, nome, sobre, ef, tBom, chance, falha, tRuim });

export const CASOS_PASTA53: Record<string, CasoPasta53[]> = {
  'Saúde': [
    { id: 'surto', titulo: 'O surto', texto: 'Os casos de dengue triplicaram em {lugar}. Os hospitais lotaram, e a imprensa conta os mortos.', opcoes: [
      O('mutirao', 'Montar tendas de hidratação e um mutirão contra o mosquito', 'Custa verba; se der certo, os casos caem antes do pico.', { verba: -8, confianca: 4, rep: 4 }, 'As tendas seguraram o pico. Os casos caíram em seis semanas.', 0.65, { verba: -8, rep: -2 }, 'O mosquito ganhou a corrida: o pico veio mesmo assim.'),
      O('emergencia', 'Decretar emergência e pedir ajuda', 'Libera compra sem licitação e verba de fora; a oposição fala em descontrole.', { verba: 5, desgaste: 3 }, 'A emergência destravou a compra de insumos.')] },
    { id: 'falta_remedio', titulo: 'O remédio que acabou', texto: 'Faltou insulina na rede pública: o fornecedor atrasou a entrega.', opcoes: [
      O('emergencial', 'Comprar emergencialmente, mais caro', 'Resolve em dias; o tribunal de contas pergunta pelo preço.', { verba: -6, confianca: 3, desgaste: 2 }, 'A insulina chegou em quatro dias.'),
      O('multar', 'Multar o fornecedor e esperar a entrega', 'Não gasta mais; duas semanas sem remédio.', { rep: -4, apoio: -2 }, 'O fornecedor pagou a multa; os pacientes esperaram duas semanas.')] },
    { id: 'medicos', titulo: 'Os médicos que não vão', texto: 'Metade dos postos do interior não tem médico. Ninguém quer ir.', opcoes: [
      O('bonus', 'Pagar um adicional para quem for', 'Custa verba todo mês; os postos enchem.', { verba: -8, entregas: 1, apoio: 3 }, 'Os postos do interior abriram com médico.'),
      O('telemedicina', 'Atender por vídeo com um enfermeiro no posto', 'Barato; funciona para o simples.', { verba: -2, rep: 1 }, 'Funcionou para a consulta de rotina — e só para ela.', 0.7, { rep: -2 }, 'A conexão caía. O vídeo virou piada no jornal local.')], desde: 2015 },
    { id: 'plano', titulo: 'O hospital filantrópico', texto: 'O hospital filantrópico que atende metade de {lugar} ameaça fechar as portas por dívida.', opcoes: [
      O('socorrer', 'Socorrer com verba da pasta', 'Mantém o hospital; outras obras esperam.', { verba: -10, apoio: 4, confianca: 2 }, 'O hospital continuou aberto. As freiras mandaram um bilhete.'),
      O('intervir', 'Intervir na gestão do hospital', 'Assume o comando; a dívida vira sua.', { verba: -5, desgaste: 4, entregas: 1 }, 'A intervenção pôs as contas em ordem em um ano.', 0.55, { desgaste: 4, rep: -3 }, 'A intervenção achou mais dívida que o previsto.')] },
    { id: 'fila', titulo: 'A fila do câncer', texto: 'Uma reportagem mostra pacientes com câncer esperando meses pelo primeiro tratamento.', opcoes: [
      O('contratar', 'Contratar a rede particular para zerar a fila', 'Caro e rápido.', { verba: -10, rep: 4 }, 'A fila caiu para trinta dias.'),
      O('regular', 'Criar uma central de regulação', 'Barato; o efeito leva meses.', { verba: -3, entregas: 1 }, 'A central organizou a fila. Em seis meses, o prazo caiu pela metade.')] },
    { id: 'epidemia', titulo: 'O vírus novo', texto: 'Um vírus novo chegou a {lugar}. Os especialistas pedem fechar escolas e comércio; o comércio pede o contrário.', desde: 2020, ate: 2022, opcoes: [
      O('fechar', 'Seguir os especialistas e fechar', 'Salva vidas; o comércio e parte da base não perdoam.', { rep: 4, apoio: -4, desgaste: 5 }, 'Os hospitais não colapsaram. O comércio guardou mágoa.'),
      O('meio', 'Fechar só o que aglomera', 'Um meio-termo: nenhum dos lados fica satisfeito.', { desgaste: 3, confianca: 2 }, 'O meio-termo segurou os números, mais ou menos.'),
      O('abrir', 'Manter tudo aberto', 'O comércio agradece; se os hospitais lotarem, a culpa tem nome.', { apoio: 3 }, 'Os hospitais aguentaram — por pouco.', 0.35, { rep: -10, desgaste: 10 }, 'As UTIs lotaram. As fotos dos corredores vão ficar.')] }
  ],
  'Educação': [
    { id: 'merenda', titulo: 'A merenda', texto: 'A merenda de cem escolas chegou estragada. As mães postaram as fotos.', opcoes: [
      O('trocar', 'Romper o contrato e contratar outro fornecedor', 'Uma semana sem merenda; o problema acaba.', { rep: 3, verba: -3 }, 'O fornecedor novo começou na segunda seguinte.'),
      O('advertir', 'Advertir o fornecedor', 'Não para a merenda; se acontecer de novo, a culpa é sua.', { }, 'O fornecedor prometeu. Cumpriu — por um tempo.', 0.6, { rep: -5, desgaste: 4 }, 'Aconteceu de novo, numa escola de periferia. A foto rodou o estado.')] },
    { id: 'greve_prof', titulo: 'A greve dos professores', texto: 'Os professores entraram em greve pelo piso salarial. Os pais não sabem onde deixar os filhos.', opcoes: [
      O('piso', 'Pagar o piso, em parcelas', 'A greve acaba; a folha cresce para sempre.', { verba: -10, apoio: 4, confianca: -2 }, 'A greve acabou na assembleia seguinte.'),
      O('ponto', 'Cortar o ponto dos grevistas', 'O caixa agradece; a greve pode endurecer.', { confianca: 3 }, 'A greve acabou em três semanas.', 0.45, { rep: -5, desgaste: 5 }, 'A greve durou três meses. O ano letivo virou reposição aos sábados.')] },
    { id: 'avaliacao', titulo: 'A nota da avaliação', texto: 'A avaliação nacional saiu, e {lugar} caiu no ranking.', opcoes: [
      O('assumir', 'Assumir e anunciar um plano', 'Dói na hora; o plano é cobrado no ano seguinte.', { rep: 2, desgaste: 2, entregas: 1 }, 'O plano de reforço saiu do papel em março.'),
      O('contestar', 'Contestar a metodologia', 'Ninguém entende a discussão; a manchete fica.', { rep: -2 }, 'A discussão técnica morreu no segundo dia.')] },
    { id: 'transporte_escolar', titulo: 'O ônibus escolar', texto: 'O ônibus escolar da zona rural quebrou de vez. As crianças andam oito quilômetros a pé.', opcoes: [
      O('comprar', 'Comprar ônibus novos', 'Custa verba; o problema some.', { verba: -8, apoio: 3, entregas: 1 }, 'Os ônibus novos chegaram com laço de fita.'),
      O('alugar', 'Alugar enquanto isso', 'Resolve logo; custa mais no longo prazo.', { verba: -4, confianca: 1 }, 'As vans alugadas começaram a rodar na semana seguinte.')] },
    { id: 'escola_civica', titulo: 'A escola de gestão militar', texto: 'Um grupo de pais pede que a escola do bairro passe a ser administrada por militares.', desde: 2019, opcoes: [
      O('aceitar', 'Aceitar o modelo na escola', 'Agrada parte dos pais; os professores e o sindicato não.', { apoio: 2, desgaste: 3 }, 'A escola mudou de uniforme e de regra.'),
      O('recusar', 'Manter a gestão civil e reforçar a segurança', 'Os professores ficam do seu lado; parte dos pais, não.', { verba: -3, rep: 1 }, 'A ronda escolar chegou; a escola continuou como era.')] },
    { id: 'evasao', titulo: 'Os que saem da escola', texto: 'Um em cada cinco jovens do ensino médio abandonou a escola para trabalhar.', opcoes: [
      O('bolsa', 'Pagar uma poupança para quem concluir', 'Caro; a evasão cai.', { verba: -10, entregas: 1, rep: 3 }, 'A evasão caiu pela metade em dois anos.'),
      O('noturno', 'Abrir turmas à noite', 'Barato; atende quem trabalha.', { verba: -3, apoio: 2 }, 'As turmas da noite encheram.')] }
  ],
  'Fazenda': [
    { id: 'salarios', titulo: 'O 13º dos servidores', texto: 'Não há caixa para pagar o 13º dos servidores em dezembro.', opcoes: [
      O('parcelar', 'Parcelar o 13º', 'O caixa sobrevive; os servidores protestam.', { desgaste: 5, confianca: 2 }, 'O 13º foi pago em três vezes. Os servidores fizeram ato na porta.'),
      O('emprestimo', 'Tomar um empréstimo para pagar', 'Paga em dia; a dívida cresce.', { verba: -6, apoio: 2 }, 'O 13º saiu em dia. A conta ficou para o ano seguinte.')] },
    { id: 'guerra_fiscal', titulo: 'A fábrica que quer incentivo', texto: 'Uma montadora promete uma fábrica em {lugar} — se não pagar imposto por quinze anos.', opcoes: [
      O('dar', 'Dar o incentivo', 'Empregos e foto; a arrecadação dos próximos anos encolhe.', { apoio: 4, rep: 3, verba: -4 }, 'A pedra fundamental teve banda e discurso.'),
      O('negociar', 'Negociar um incentivo menor', 'Pode perder a fábrica para o vizinho.', { confianca: 3 }, 'A montadora aceitou cinco anos em vez de quinze.', 0.5, { apoio: -3 }, 'A montadora foi para o estado vizinho.')] },
    { id: 'previdencia', titulo: 'O rombo da previdência', texto: 'A previdência dos servidores vai consumir metade da receita em dez anos.', opcoes: [
      O('reforma', 'Mandar uma reforma para {casa}', 'Resolve o futuro; o presente fica difícil.', { confianca: 5, desgaste: 6, entregas: 1 }, 'A reforma passou, por três votos.', 0.55, { desgaste: 6, rep: -2 }, 'A reforma foi derrotada em plenário.'),
      O('adiar', 'Deixar para o próximo governo', 'Nada muda agora.', { confianca: -2 }, 'O rombo ficou para quem vier.')] },
    { id: 'sonegador', titulo: 'O grande devedor', texto: 'A maior empresa de {lugar} deve uma fortuna de imposto e propõe um acordo com desconto.', opcoes: [
      O('acordo', 'Aceitar o acordo', 'O dinheiro entra agora, menor.', { verba: 8, rep: -2 }, 'O acordo pôs dinheiro no caixa do ano.'),
      O('cobrar', 'Cobrar tudo na Justiça', 'Pode levar dez anos; o recado é dado.', { rep: 3 }, 'A ação está no tribunal. O recado foi entendido.')] },
    { id: 'lei_responsabilidade', titulo: 'O limite da folha', texto: 'A folha de pagamento passou do limite da Lei de Responsabilidade Fiscal.', desde: 2001, opcoes: [
      O('cortar', 'Cortar comissionados e horas extras', 'Volta ao limite; os aliados perdem cargos.', { confianca: 5, apoio: -3 }, 'Seiscentos cargos comissionados a menos. A folha voltou ao limite.'),
      O('maquiar', 'Reclassificar despesas para caber no limite', 'Passa no papel; o tribunal de contas pode não aceitar.', { confianca: 2 }, 'O tribunal aceitou as contas.', 0.5, { desgaste: 8, rep: -4 }, 'O tribunal rejeitou as contas e apontou "contabilidade criativa".')] },
    { id: 'inflacao', titulo: 'A inflação que voltou', texto: 'Os preços disparam todo mês, e os salários dos servidores perdem valor.', ate: 1994, opcoes: [
      O('gatilho', 'Dar o reajuste pelo índice', 'Protege os servidores; alimenta a inflação.', { apoio: 4, verba: -6 }, 'O reajuste segurou o poder de compra por um trimestre.'),
      O('arrocho', 'Segurar os reajustes', 'Ajuda o caixa; o servidor empobrece.', { confianca: 3, desgaste: 4 }, 'O caixa fechou o ano. Os servidores, não.')] }
  ],
  'Justiça': [
    { id: 'rebeliao', titulo: 'A rebelião no presídio', texto: 'Presos tomaram um presídio superlotado e fizeram agentes reféns.', opcoes: [
      O('negociar', 'Negociar com mediação', 'Demora; a chance de ninguém morrer é maior.', { rep: 3, confianca: 2 }, 'Depois de trinta horas, os reféns saíram vivos.', 0.7, { rep: -5, desgaste: 5 }, 'A negociação fracassou no segundo dia.'),
      O('invadir', 'Mandar a tropa entrar', 'Rápido; se houver mortes, a conta é sua.', { confianca: 3 }, 'A tropa entrou sem mortes.', 0.45, { rep: -10, desgaste: 10 }, 'Houve mortes. O caso foi parar na corte internacional.')] },
    { id: 'chacina', titulo: 'A chacina', texto: 'Uma chacina numa comunidade de {lugar}. As famílias acusam a polícia.', opcoes: [
      O('investigar', 'Afastar os policiais e investigar', 'A tropa reclama; as famílias confiam.', { rep: 4, apoio: -2 }, 'A corregedoria indiciou os responsáveis.'),
      O('defender', 'Defender a operação', 'A tropa agradece; se a perícia contradisser, é escândalo.', { apoio: 2 }, 'A perícia confirmou a versão da polícia.', 0.4, { rep: -8, desgaste: 8 }, 'A perícia contradisse a versão oficial.')] },
    { id: 'faccao', titulo: 'A ordem de dentro do presídio', texto: 'Uma facção ordenou ataques a ônibus de dentro do presídio. A cidade parou.', desde: 2000, opcoes: [
      O('transferir', 'Transferir os líderes para presídio federal', 'Resposta rápida; os ataques podem continuar uns dias.', { rep: 4, confianca: 4 }, 'Os líderes foram transferidos de madrugada. Os ataques pararam.'),
      O('acordo', 'Conversar com intermediários', 'Os ataques param logo; se vazar, o escândalo é enorme.', { confianca: 2 }, 'Os ataques pararam em dois dias.', 0.5, { rep: -12, desgaste: 12 }, 'A conversa vazou. A manchete falou em acordo com o crime.')] },
    { id: 'delegado', titulo: 'O delegado que investiga o governo', texto: 'Um delegado abriu inquérito sobre um aliado de {chefe}. Pedem que você o tire do caso.', opcoes: [
      O('manter', 'Manter o delegado', 'A independência fica; {chefe} anota.', { rep: 5, confianca: -6 }, 'O inquérito seguiu. A imprensa elogiou a independência.'),
      O('trocar', 'Trocar o delegado', 'Agrada o chefe; se vazar, é interferência.', { confianca: 5 }, 'A troca passou como "rodízio de rotina".', 0.45, { rep: -10, desgaste: 10 }, 'A troca vazou como interferência. Virou CPI.')] },
    { id: 'drogas', titulo: 'A cracolândia', texto: 'A concentração de usuários de crack no centro de {lugar} cresceu. Os comerciantes pedem remoção.', opcoes: [
      O('acolher', 'Abordagem de saúde e acolhimento', 'Lento; os comerciantes reclamam.', { rep: 2, verba: -4, desgaste: 2 }, 'Trezentas pessoas aceitaram tratamento.'),
      O('remover', 'Operação policial de remoção', 'O centro esvazia; o grupo muda de rua.', { apoio: 3, rep: -2 }, 'O centro esvaziou. Duas ruas depois, a cena se repetiu.')], desde: 1995 },
    { id: 'violencia_domestica', titulo: 'A delegacia da mulher', texto: 'Os casos de violência contra a mulher subiram, e a única delegacia especializada fecha às 18h.', opcoes: [
      O('24h', 'Abrir a delegacia 24 horas', 'Custa equipe; salva vidas.', { verba: -5, rep: 4, entregas: 1 }, 'A delegacia passou a funcionar dia e noite.'),
      O('campanha', 'Fazer uma campanha de conscientização', 'Barato; o atendimento continua igual.', { verba: -1, rep: 1 }, 'A campanha passou na TV e no rádio.')], desde: 1985 }
  ],
  'Trabalho': [
    { id: 'fabrica_fecha', titulo: 'A fábrica que fecha', texto: 'A maior fábrica de {lugar} anunciou que vai fechar: duas mil demissões.', opcoes: [
      O('mediar', 'Mediar com a empresa e o sindicato', 'Pode salvar parte dos empregos.', { rep: 3 }, 'O acordo salvou metade dos empregos.', 0.5, { rep: -2 }, 'A empresa fechou mesmo assim.'),
      O('requalificar', 'Abrir um programa para os demitidos', 'Custa verba; ajuda quem saiu.', { verba: -6, apoio: 3, entregas: 1 }, 'Os demitidos ganharam curso e prioridade nas vagas da região.')] },
    { id: 'aplicativo', titulo: 'Os entregadores', texto: 'Os entregadores de aplicativo pararam a cidade pedindo direitos.', desde: 2018, opcoes: [
      O('mesa', 'Abrir uma mesa de negociação com as plataformas', 'Demora; pode sair um acordo.', { rep: 3 }, 'Saiu um acordo de seguro contra acidentes.', 0.55, { rep: -1 }, 'As plataformas não vieram à mesa.'),
      O('lei', 'Mandar um projeto de lei', 'O debate fica longo e barulhento.', { desgaste: 3, rep: 2 }, 'O projeto entrou na pauta de {casa}.')] },
    { id: 'acidente', titulo: 'O acidente na obra', texto: 'Um andaime caiu numa obra pública e matou três operários.', opcoes: [
      O('interditar', 'Interditar as obras da empreiteira e investigar', 'As obras param; a responsabilidade aparece.', { rep: 4, desgaste: 2 }, 'A investigação apontou a falta de equipamento de segurança.'),
      O('nota', 'Lamentar e deixar a investigação com a polícia', 'Não para nada; parece pouco.', { rep: -3 }, 'A nota saiu no fim da tarde.')] },
    { id: 'sine', titulo: 'A fila do seguro-desemprego', texto: 'O sistema do seguro-desemprego caiu, e a fila dobra a esquina há uma semana.', opcoes: [
      O('mutirao', 'Mutirão de atendimento no fim de semana', 'Resolve a fila.', { verba: -3, apoio: 3 }, 'A fila acabou no domingo à noite.'),
      O('sistema', 'Contratar um sistema novo', 'Resolve de vez, em seis meses.', { verba: -6, entregas: 1 }, 'O sistema novo pôs o pedido no celular.', 0.6, { desgaste: 4 }, 'O sistema novo travou na primeira semana.')] },
    { id: 'salario_minimo', titulo: 'O piso regional', texto: 'Os sindicatos pedem um piso salarial regional acima do mínimo nacional.', niveis: ['secretaria_estadual'], opcoes: [
      O('criar', 'Mandar o piso para {casa}', 'Os trabalhadores agradecem; o comércio reclama.', { apoio: 4, desgaste: 3 }, 'O piso foi aprovado.'),
      O('nao', 'Recusar', 'O comércio agradece.', { confianca: 2, apoio: -2 }, 'O piso ficou para outro governo.')] },
    { id: 'greve_geral', titulo: 'A greve geral', texto: 'As centrais sindicais convocaram greve geral contra uma reforma do governo.', opcoes: [
      O('dialogo', 'Receber as centrais', 'O governo parece fraco; a greve pode esvaziar.', { rep: 2, confianca: -2 }, 'A conversa esvaziou parte da greve.'),
      O('firme', 'Defender a reforma na televisão', 'O chefe gosta; a rua não.', { confianca: 4, apoio: -3 }, 'A greve foi grande, e a reforma seguiu.')] }
  ],
  'Agricultura': [
    { id: 'seca', titulo: 'A seca', texto: 'A pior seca em décadas. O gado morre no pasto e a safra se perdeu.', opcoes: [
      O('carro_pipa', 'Carro-pipa e crédito de emergência', 'Socorre agora; custa caro.', { verba: -10, apoio: 5 }, 'A água chegou e o crédito foi renegociado.'),
      O('cisternas', 'Programa de cisternas', 'Resolve a próxima seca, não esta.', { verba: -6, entregas: 1, rep: 2 }, 'Mil cisternas prontas antes da próxima estiagem.')] },
    { id: 'agrotoxico', titulo: 'O agrotóxico no rio', texto: 'Peixes mortos num rio perto de lavouras. O laudo aponta agrotóxico.', opcoes: [
      O('multar', 'Multar e investigar as fazendas', 'O setor reclama.', { rep: 4, apoio: -3 }, 'Três fazendas multadas; o rio se recuperou em um ano.'),
      O('orientar', 'Orientar e dar prazo', 'O setor agradece; os ambientalistas, não.', { apoio: 2, rep: -2 }, 'O prazo foi cumprido — por quase todos.')] },
    { id: 'invasao', titulo: 'A ocupação da fazenda', texto: 'Um movimento de sem-terra ocupou uma fazenda considerada improdutiva.', opcoes: [
      O('mediar', 'Mediar com o órgão da reforma agrária', 'Lento; pode virar assentamento.', { rep: 2, desgaste: 2 }, 'A fazenda foi desapropriada e virou assentamento.'),
      O('reintegrar', 'Apoiar a reintegração de posse', 'O dono agradece; a desocupação pode ser violenta.', { apoio: 3 }, 'A desocupação foi pacífica.', 0.6, { rep: -8, desgaste: 6 }, 'A desocupação terminou em confronto.')] },
    { id: 'praga', titulo: 'A praga', texto: 'Uma praga nova ataca as lavouras de soja de {lugar}.', opcoes: [
      O('pesquisa', 'Financiar a pesquisa e o controle biológico', 'Lento e duradouro.', { verba: -6, entregas: 1 }, 'A pesquisa achou o predador natural da praga.'),
      O('veneno', 'Liberar um defensivo de emergência', 'Rápido; o debate ambiental vem junto.', { apoio: 3, desgaste: 3 }, 'A praga foi contida na safra.')] },
    { id: 'preco', titulo: 'O preço do leite', texto: 'O preço pago ao produtor de leite despencou. Os pequenos jogam leite na estrada.', opcoes: [
      O('compra', 'Comprar o excedente para a merenda', 'Custa verba; segura o preço.', { verba: -6, apoio: 4 }, 'O leite foi para as escolas; o preço se segurou.'),
      O('mercado', 'Deixar o mercado se ajustar', 'Não gasta; muitos pequenos quebram.', { apoio: -4 }, 'Os grandes sobreviveram; muitos pequenos, não.')] },
    { id: 'exportacao', titulo: 'O mercado fechado', texto: 'Um grande comprador estrangeiro suspendeu a compra da carne de {lugar} por suspeita sanitária.', opcoes: [
      O('missao', 'Mandar uma missão técnica', 'Mostra os dados; pode reabrir.', { verba: -3, rep: 3 }, 'O mercado reabriu em três meses.', 0.6, { rep: -2 }, 'O mercado continuou fechado o ano inteiro.'),
      O('retaliar', 'Pedir retaliação comercial', 'Agrada o setor; complica a diplomacia.', { apoio: 2, confianca: -3 }, 'A ameaça de retaliação ficou no ar.')] }
  ],
  'Cidades': [
    { id: 'deslizamento', titulo: 'O deslizamento', texto: 'A chuva derrubou casas numa encosta. Há desaparecidos.', opcoes: [
      O('remover', 'Remover as famílias das áreas de risco', 'Salva vidas na próxima chuva; as famílias resistem.', { verba: -6, rep: 3, desgaste: 2 }, 'Mil famílias saíram das encostas para o aluguel social.'),
      O('conter', 'Obras de contenção', 'Caro; as famílias ficam.', { verba: -10, entregas: 1, apoio: 3 }, 'O muro de contenção ficou pronto antes do verão.')] },
    { id: 'aluguel', titulo: 'O aluguel social', texto: 'O aluguel social de duas mil famílias está atrasado há três meses.', opcoes: [
      O('pagar', 'Tirar a verba de outra obra e pagar', 'Resolve; a outra obra para.', { verba: -6, apoio: 3 }, 'O aluguel foi pago no mesmo mês.'),
      O('negociar', 'Pedir prazo e prometer', 'Não gasta; as famílias protestam na porta.', { rep: -3, desgaste: 3 }, 'As famílias acamparam em frente à secretaria.')] },
    { id: 'enchente_rua', titulo: 'A avenida que alaga', texto: 'A avenida principal alaga toda vez que chove forte. Os carros boiam.', opcoes: [
      O('piscinao', 'Construir um reservatório', 'Obra grande e demorada.', { verba: -10, entregas: 1 }, 'O reservatório segurou a chuva do verão seguinte.'),
      O('limpar', 'Limpar os bueiros e as galerias', 'Barato e rápido; ajuda pouco na chuva grande.', { verba: -2, rep: 1 }, 'Os bueiros limpos aguentaram as chuvas menores.')] },
    { id: 'predio', titulo: 'O prédio ocupado', texto: 'Um prédio abandonado no centro foi ocupado por famílias. A estrutura é precária.', opcoes: [
      O('regularizar', 'Reformar e transformar em moradia', 'Caro; vira exemplo.', { verba: -8, entregas: 1, rep: 3 }, 'O prédio virou moradia popular, com elevador.'),
      O('desocupar', 'Desocupar por segurança', 'Evita uma tragédia; as famílias vão para a rua.', { rep: -2, desgaste: 3 }, 'As famílias saíram com a polícia na porta.')] },
    { id: 'plano_diretor', titulo: 'O plano diretor', texto: 'As construtoras querem mudar o plano diretor para prédios mais altos perto do metrô.', opcoes: [
      O('apoiar', 'Apoiar, com contrapartida de moradia popular', 'Agrada as construtoras; os bairros reclamam.', { confianca: 3, apoio: -2 }, 'O plano passou com a cota de moradia popular.'),
      O('barrar', 'Barrar a mudança', 'Os moradores agradecem.', { apoio: 3, confianca: -2 }, 'O plano ficou como estava.')], niveis: ['secretaria_municipal', 'secretaria_estadual'] },
    { id: 'tarifa_agua', titulo: 'A conta de água', texto: 'A companhia de saneamento quer reajuste de tarifa acima da inflação.', opcoes: [
      O('aceitar', 'Aceitar o reajuste com investimento garantido', 'A conta sobe; a obra vem.', { verba: 4, apoio: -3 }, 'O reajuste veio, e a obra da adutora também.'),
      O('segurar', 'Segurar a tarifa', 'O usuário agradece; a companhia para de investir.', { apoio: 3, confianca: -2 }, 'A tarifa ficou; as obras da companhia, também.')] }
  ],
  'Esporte': [
    { id: 'estadio', titulo: 'O estádio público', texto: 'O estádio público de {lugar} está caindo aos pedaços. Os clubes querem reforma; a oposição quer privatizar.', opcoes: [
      O('reformar', 'Reformar com verba pública', 'Caro; os clubes e as torcidas agradecem.', { verba: -10, apoio: 4 }, 'O estádio reabriu com a torcida cantando.'),
      O('conceder', 'Conceder à iniciativa privada', 'Não gasta; o ingresso fica mais caro.', { confianca: 4, apoio: -2 }, 'O consórcio assumiu o estádio por trinta anos.')] },
    { id: 'violencia', titulo: 'A briga de torcidas', texto: 'Uma briga entre torcidas organizadas terminou com um morto.', opcoes: [
      O('torcida_unica', 'Decretar torcida única nos clássicos', 'Reduz o risco; a festa acaba.', { rep: 2, apoio: -2 }, 'Os clássicos seguintes foram de torcida única, sem incidentes.'),
      O('cadastro', 'Cadastro e biometria nos estádios', 'Demora; ataca o problema.', { verba: -4, entregas: 1 }, 'A biometria identificou os brigões no jogo seguinte.', 0.6, { rep: -1 }, 'O sistema falhou na estreia e a fila deu confusão.')] },
    { id: 'olimpico', titulo: 'O atleta sem patrocínio', texto: 'Um atleta de {lugar}, finalista mundial, anuncia que vai parar por falta de patrocínio.', opcoes: [
      O('bolsa', 'Dar a bolsa e uma estrutura de treino', 'Pouca verba; muita foto.', { verba: -2, rep: 3 }, 'O atleta voltou a treinar — e foi ao pódio no ano seguinte.'),
      O('nao', 'Explicar que há edital para isso', 'Correto; parece frio.', { rep: -2 }, 'O atleta foi treinar em outro país.')] },
    { id: 'quadras', titulo: 'As quadras abandonadas', texto: 'Metade das quadras públicas de {lugar} está sem rede, sem luz e sem professor.', opcoes: [
      O('reformar', 'Reformar as quadras', 'Custa verba; a molecada volta.', { verba: -6, apoio: 3, entregas: 1 }, 'Cem quadras reformadas, com luz para jogar à noite.'),
      O('adotar', 'Programa "adote uma quadra" com empresas', 'Não custa; depende das empresas.', { rep: 1 }, 'Trinta empresas adotaram quadras.', 0.6, { rep: -1 }, 'Só cinco empresas apareceram.')] },
    { id: 'doping', titulo: 'O doping', texto: 'Um atleta do programa de bolsas da pasta foi pego no antidoping.', opcoes: [
      O('cortar', 'Cortar a bolsa e reforçar o controle', 'Firme.', { rep: 3 }, 'O programa ganhou um protocolo antidoping.'),
      O('esperar', 'Esperar o julgamento', 'Prudente; parece conivência.', { rep: -1 }, 'O julgamento levou um ano.')], desde: 1990 },
    { id: 'jogos_escolares', titulo: 'Os jogos escolares', texto: 'Os jogos escolares de {lugar} perderam o patrocínio e podem não acontecer.', opcoes: [
      O('bancar', 'Bancar os jogos com a verba da pasta', 'Custa; milhares de crianças competem.', { verba: -4, apoio: 3 }, 'Os jogos aconteceram com recorde de inscritos.'),
      O('cancelar', 'Cancelar este ano', 'Economiza; os professores de educação física protestam.', { apoio: -3 }, 'Os jogos ficaram para o ano seguinte.')] }
  ],
  'Cultura': [
    { id: 'censura', titulo: 'A exposição polêmica', texto: 'Uma exposição num museu público virou alvo de protesto: um grupo exige o fechamento.', opcoes: [
      O('manter', 'Manter a exposição aberta', 'A liberdade fica; o grupo vira contra você.', { rep: 3, apoio: -3 }, 'A exposição bateu recorde de público.'),
      O('fechar', 'Fechar a exposição', 'O grupo comemora; os artistas, não.', { apoio: 2, rep: -4 }, 'A exposição fechou; o caso foi parar na imprensa internacional.')], desde: 1985 },
    { id: 'incendio', titulo: 'O museu sem brigada', texto: 'Um laudo diz que o principal museu de {lugar} não tem sistema contra incêndio.', opcoes: [
      O('obra', 'Fechar para a obra de segurança', 'Custa verba e meses fechado.', { verba: -8, entregas: 1, rep: 2 }, 'O museu reabriu com brigada e sprinklers.'),
      O('depois', 'Deixar para o próximo orçamento', 'Não gasta; o risco continua.', { }, 'O museu continuou aberto como estava.', 0.85, { rep: -15, desgaste: 10 }, 'O museu pegou fogo. O acervo de dois séculos virou cinza.')] },
    { id: 'carnaval', titulo: 'O dinheiro do carnaval', texto: 'As escolas de samba e os blocos pedem a verba do carnaval; a oposição diz que há outras prioridades.', opcoes: [
      O('dar', 'Manter a verba', 'O carnaval acontece; o debate fica.', { verba: -6, apoio: 3 }, 'O carnaval lotou os hotéis da cidade.'),
      O('cortar', 'Cortar e mandar para a saúde', 'Discurso fácil; o setor cultural protesta.', { confianca: 2, apoio: -2 }, 'O corte foi para a manchete; o carnaval aconteceu menor.')] },
    { id: 'cinema', titulo: 'O último cinema de rua', texto: 'O último cinema de rua de {lugar} vai virar estacionamento.', opcoes: [
      O('tombar', 'Tombar e comprar o prédio', 'Caro; o centro ganha um lugar.', { verba: -8, rep: 4 }, 'O cinema virou centro cultural.'),
      O('deixar', 'Deixar o mercado decidir', 'Não gasta.', { rep: -2 }, 'O cinema virou estacionamento.')] },
    { id: 'lei_incentivo', titulo: 'O projeto do artista famoso', texto: 'Um artista famoso conseguiu incentivo fiscal enorme para um projeto; artistas pequenos reclamam.', desde: 1991, opcoes: [
      O('revisar', 'Revisar as regras do incentivo', 'Os pequenos agradecem; os grandes reclamam.', { rep: 3, desgaste: 2 }, 'O teto por projeto caiu; mais projetos foram aprovados.'),
      O('manter', 'Defender as regras', 'Nada muda.', { }, 'As regras ficaram.')] },
    { id: 'biblioteca', titulo: 'As bibliotecas', texto: 'As bibliotecas públicas de {lugar} estão com o acervo parado há dez anos.', opcoes: [
      O('acervo', 'Comprar acervo e abrir à noite', 'Custa; os estudantes agradecem.', { verba: -5, entregas: 1, apoio: 2 }, 'As bibliotecas passaram a abrir até as 22h.'),
      O('digital', 'Biblioteca digital', 'Barato; depende de internet.', { verba: -2, rep: 1 }, 'O aplicativo teve dez mil leitores no primeiro mês.')], desde: 2010 }
  ],
  'Meio Ambiente': [
    { id: 'queimadas', titulo: 'As queimadas', texto: 'As queimadas cobriram {lugar} de fumaça. O satélite mostra os focos.', opcoes: [
      O('brigadas', 'Mandar brigadas e aviões', 'Caro; apaga o fogo.', { verba: -8, rep: 4 }, 'Os focos caíram pela metade em duas semanas.'),
      O('multar', 'Multar os responsáveis pelos focos', 'Barato; o fogo continua uns dias.', { rep: 2, apoio: -2 }, 'As multas chegaram. O fogo, também, por mais uns dias.')] },
    { id: 'barragem', titulo: 'A barragem de rejeitos', texto: 'Um laudo aponta risco numa barragem de mineração em {lugar}.', desde: 1990, opcoes: [
      O('interditar', 'Interditar a mina e remover os moradores', 'A mineradora reclama; vidas são salvas.', { rep: 4, apoio: -2, desgaste: 2 }, 'A mina parou; a barragem foi esvaziada.'),
      O('prazo', 'Dar prazo para a mineradora', 'A empresa agradece; o risco continua.', { confianca: 2 }, 'A mineradora fez a obra no prazo.', 0.75, { rep: -15, desgaste: 15 }, 'A barragem rompeu. A lama desceu o rio.')] },
    { id: 'licenca', titulo: 'A licença da obra grande', texto: 'Uma obra que {chefe} quer inaugurar depende de licença ambiental que os técnicos recusaram.', opcoes: [
      O('tecnicos', 'Seguir os técnicos', 'Quem nomeou você fica irritado.', { rep: 4, confianca: -6 }, 'A licença foi negada. A obra foi redesenhada.'),
      O('liberar', 'Liberar com condicionantes', 'O chefe gosta; o Ministério Público pode questionar.', { confianca: 5, rep: -2 }, 'A licença saiu com condicionantes.', 0.6, { desgaste: 6 }, 'O Ministério Público suspendeu a licença na Justiça.')] },
    { id: 'oleo', titulo: 'O óleo na praia', texto: 'Manchas de óleo apareceram nas praias de {lugar}. Ninguém sabe a origem.', desde: 1980, opcoes: [
      O('mutirao', 'Mutirão de limpeza com equipamento', 'Custa; as praias voltam.', { verba: -6, rep: 3 }, 'As praias foram limpas em um mês.'),
      O('investigar', 'Concentrar na investigação da origem', 'Barato; as praias ficam sujas mais tempo.', { rep: -1 }, 'A investigação apontou um navio estrangeiro.')] },
    { id: 'animais', titulo: 'O tráfico de animais', texto: 'Uma operação encontrou mil aves silvestres numa feira de {lugar}.', opcoes: [
      O('centro', 'Abrir um centro de triagem', 'Custa; os animais voltam à natureza.', { verba: -4, entregas: 1, rep: 2 }, 'As aves foram soltas depois de tratadas.'),
      O('zoologico', 'Mandar para o zoológico', 'Não gasta; os veterinários reclamam.', { }, 'O zoológico ficou superlotado.')] },
    { id: 'clima', titulo: 'A meta do clima', texto: 'A conferência internacional pede metas de emissão. O setor produtivo reclama.', niveis: ['ministerio'], desde: 1997, opcoes: [
      O('ambiciosa', 'Apresentar uma meta ambiciosa', 'O mundo aplaude; o setor reclama.', { rep: 5, apoio: -2 }, 'A meta foi aplaudida na conferência.'),
      O('modesta', 'Meta modesta', 'O setor agradece.', { confianca: 2, rep: -2 }, 'A meta passou sem manchete.')] }
  ],
  'Transportes': [
    { id: 'ponte', titulo: 'A ponte condenada', texto: 'Um laudo condenou uma ponte por onde passam milhares de carros por dia.', opcoes: [
      O('interditar', 'Interditar e reformar', 'O trânsito vira caos por meses.', { verba: -8, rep: 3, desgaste: 2 }, 'A ponte reabriu reforçada.'),
      O('limitar', 'Limitar o peso e monitorar', 'Não para o trânsito; o risco continua.', { }, 'A ponte aguentou até a reforma.', 0.8, { rep: -15, desgaste: 15 }, 'A ponte caiu numa madrugada.')] },
    { id: 'tarifa', titulo: 'O aumento da passagem', texto: 'As empresas de ônibus querem aumento de tarifa. Estudantes prometem protesto.', opcoes: [
      O('subsidio', 'Segurar a tarifa com subsídio', 'Custa verba; a rua fica calma.', { verba: -8, apoio: 4 }, 'A tarifa ficou congelada.'),
      O('reajuste', 'Dar o reajuste', 'O caixa agradece; a rua, não.', { confianca: 2, apoio: -4, desgaste: 4 }, 'Os protestos duraram uma semana.')] },
    { id: 'acidente_rodovia', titulo: 'O trecho da morte', texto: 'Um trecho de rodovia de {lugar} soma dezenas de mortes por ano.', opcoes: [
      O('duplicar', 'Duplicar o trecho', 'Caro e demorado.', { verba: -10, entregas: 1, apoio: 3 }, 'A duplicação foi entregue.'),
      O('radar', 'Radares e lombadas', 'Barato; reduz os acidentes.', { verba: -2, rep: 1, apoio: -1 }, 'As mortes caíram pela metade.')] },
    { id: 'metro', titulo: 'O metrô atrasado', texto: 'A obra do metrô está quatro anos atrasada e custou o dobro.', niveis: ['secretaria_estadual', 'ministerio'], opcoes: [
      O('auditar', 'Auditar e renegociar o contrato', 'Pode atrasar mais; o dinheiro aparece.', { rep: 3, desgaste: 2 }, 'A auditoria achou o sobrepreço e o contrato foi renegociado.'),
      O('acelerar', 'Pagar o aditivo para acelerar', 'A obra anda; a conta cresce.', { verba: -8, entregas: 1 }, 'A primeira estação abriu antes da eleição.')] },
    { id: 'caminhoneiros', titulo: 'A greve dos caminhoneiros', texto: 'Os caminhoneiros pararam as estradas. Falta combustível e comida no mercado.', opcoes: [
      O('negociar', 'Negociar o preço do diesel', 'Custa; a greve acaba.', { verba: -8, confianca: -2 }, 'A greve acabou em quatro dias.'),
      O('desobstruir', 'Desobstruir as estradas com a polícia', 'Rápido; pode endurecer.', { confianca: 3 }, 'As estradas foram liberadas.', 0.5, { rep: -5, desgaste: 6 }, 'A greve endureceu e durou duas semanas.')] },
    { id: 'aplicativo_transporte', titulo: 'O transporte por aplicativo', texto: 'Os taxistas protestam contra os carros de aplicativo.', desde: 2015, opcoes: [
      O('regular', 'Regulamentar os aplicativos', 'Os dois lados reclamam um pouco.', { rep: 2 }, 'A regulamentação saiu com taxa por quilômetro.'),
      O('proibir', 'Proibir', 'Os taxistas agradecem; os usuários, não.', { apoio: -3 }, 'A proibição caiu na Justiça em um mês.')] }
  ],
  'Desenvolvimento Social': [
    { id: 'fraude', titulo: 'A fraude no programa', texto: 'Uma auditoria achou gente que não precisa recebendo o benefício.', opcoes: [
      O('recadastrar', 'Recadastrar todo mundo', 'Corrige; quem precisa também fica meses sem receber.', { rep: 2, apoio: -2 }, 'O recadastramento cortou as fraudes.'),
      O('cruzar', 'Cruzar dados e cortar só os irregulares', 'Mais lento e preciso.', { verba: -3, rep: 3 }, 'Os cruzamentos cortaram os irregulares sem atingir quem precisa.')], desde: 2003 },
    { id: 'frio', titulo: 'A onda de frio', texto: 'Uma onda de frio matou pessoas em situação de rua em {lugar}.', opcoes: [
      O('abrigos', 'Abrir abrigos emergenciais e cobertores', 'Custa; salva vidas.', { verba: -4, rep: 3 }, 'Nenhuma morte nas noites seguintes.'),
      O('rotina', 'Manter a rotina dos abrigos', 'Não gasta; a manchete fica.', { rep: -4 }, 'Os abrigos lotaram.')] },
    { id: 'fome', titulo: 'A fome que voltou', texto: 'Uma pesquisa mostra a fome crescendo em {lugar}.', opcoes: [
      O('cestas', 'Distribuir cestas básicas', 'Rápido; foto boa.', { verba: -6, apoio: 4 }, 'Cem mil cestas entregues.'),
      O('cozinhas', 'Cozinhas comunitárias com os bairros', 'Mais duradouro.', { verba: -5, entregas: 1, rep: 2 }, 'Duzentas cozinhas comunitárias abertas.')] },
    { id: 'idosos', titulo: 'O asilo irregular', texto: 'Uma fiscalização achou idosos em condições degradantes num asilo conveniado.', opcoes: [
      O('interditar', 'Interditar e transferir os idosos', 'Custa; resolve.', { verba: -4, rep: 4 }, 'Os idosos foram transferidos.'),
      O('prazo', 'Dar prazo para o asilo se adequar', 'Não gasta.', { rep: -2 }, 'O asilo prometeu melhorar.')] },
    { id: 'creche', titulo: 'A fila da creche', texto: 'Vinte mil crianças na fila da creche em {lugar}.', opcoes: [
      O('conveniar', 'Conveniar creches particulares', 'Rápido; o controle é menor.', { verba: -6, apoio: 4 }, 'A fila caiu pela metade em um ano.'),
      O('construir', 'Construir creches públicas', 'Demorado.', { verba: -8, entregas: 1 }, 'As primeiras dez creches ficaram prontas.')] },
    { id: 'imigrantes', titulo: 'Os refugiados', texto: 'Centenas de refugiados chegaram a {lugar} em poucas semanas.', desde: 2015, opcoes: [
      O('acolher', 'Montar acolhimento e documentação', 'Custa; o mundo vê.', { verba: -4, rep: 4 }, 'Os refugiados foram acolhidos e documentados.'),
      O('interiorizar', 'Interiorizar para outras cidades', 'Divide o peso.', { rep: 2 }, 'Os refugiados foram para cidades com vagas de trabalho.')] }
  ],
  'Ciência e Tecnologia': [
    { id: 'fuga', titulo: 'A fuga de cérebros', texto: 'Os melhores pesquisadores de {lugar} estão indo embora para fora.', opcoes: [
      O('repatriar', 'Programa para trazer pesquisadores de volta', 'Custa; alguns voltam.', { verba: -6, rep: 3 }, 'Cinquenta pesquisadores voltaram com laboratórios novos.'),
      O('nada', 'Sem verba agora', 'Nada muda.', { rep: -2 }, 'Os pesquisadores continuaram indo.')] },
    { id: 'hacker', titulo: 'O ataque hacker', texto: 'Um ataque hacker derrubou os sistemas do governo.', desde: 2005, opcoes: [
      O('pagar', 'Pagar o resgate', 'Os sistemas voltam; o crime compensa.', { verba: -5, rep: -3 }, 'Os sistemas voltaram em dois dias.'),
      O('reconstruir', 'Reconstruir sem pagar', 'Semanas fora do ar; o recado é dado.', { verba: -6, rep: 3, desgaste: 3 }, 'Os sistemas voltaram mais seguros, três semanas depois.')] },
    { id: 'satelite', titulo: 'O satélite', texto: 'Um consórcio propõe um satélite próprio para monitorar o território.', niveis: ['ministerio'], opcoes: [
      O('investir', 'Investir', 'Caro; soberania.', { verba: -10, entregas: 1, rep: 4 }, 'O satélite foi lançado e mandou as primeiras imagens.'),
      O('comprar', 'Comprar imagens de fora', 'Barato.', { verba: -2 }, 'As imagens chegaram, com atraso.')] },
    { id: 'universidade', titulo: 'O laboratório interditado', texto: 'O principal laboratório da universidade de {lugar} foi interditado por falta de manutenção.', opcoes: [
      O('reformar', 'Reformar com verba da pasta', 'Custa; a pesquisa volta.', { verba: -5, rep: 3 }, 'O laboratório reabriu.'),
      O('parceria', 'Buscar uma empresa parceira', 'Não custa; a empresa quer a patente.', { rep: 1 }, 'A empresa bancou a reforma e ficou com parte das patentes.')] },
    { id: 'startup', titulo: 'As startups', texto: 'Jovens empresários pedem um fundo público para startups.', desde: 2012, opcoes: [
      O('fundo', 'Criar o fundo', 'Arriscado; algumas dão certo.', { verba: -6, rep: 3 }, 'Uma das startups do fundo virou empresa grande.', 0.5, { rep: -2 }, 'Quase todas as startups do fundo fecharam.'),
      O('nao', 'Recusar', 'Nada muda.', { }, 'Os jovens foram buscar dinheiro em outro lugar.')] },
    { id: 'vacina_pesquisa', titulo: 'A vacina nacional', texto: 'Um instituto público pede verba para desenvolver uma vacina própria.', opcoes: [
      O('financiar', 'Financiar', 'Caro e lento; se der certo, é história.', { verba: -8, entregas: 1, rep: 4 }, 'A vacina entrou na fase de testes.'),
      O('importar', 'Importar a vacina de fora', 'Barato e rápido.', { verba: -3 }, 'A vacina importada chegou.')] }
  ],
  'Relações Exteriores': [
    { id: 'presos', titulo: 'O brasileiro preso lá fora', texto: 'Um brasileiro foi condenado à morte num país estrangeiro por tráfico.', opcoes: [
      O('pressionar', 'Pressão diplomática pública', 'A família agradece; o outro país endurece.', { rep: 3, confianca: -2 }, 'A pena foi comutada em prisão perpétua.', 0.5, { rep: -2 }, 'A execução aconteceu mesmo assim.'),
      O('discreto', 'Diplomacia discreta', 'Menos manchete.', { confianca: 2 }, 'A negociação seguiu em silêncio.')] },
    { id: 'golpe_vizinho', titulo: 'O golpe no vizinho', texto: 'Houve um golpe militar num país vizinho.', opcoes: [
      O('condenar', 'Condenar e chamar o embaixador', 'Firme.', { rep: 4 }, 'A condenação foi acompanhada por outros países.'),
      O('esperar', 'Esperar para ver', 'Prudente; parece conivência.', { rep: -3 }, 'O governo esperou. A imprensa cobrou.')] },
    { id: 'espionagem', titulo: 'A espionagem', texto: 'Documentos vazados mostram que uma potência espionou o governo.', desde: 2000, opcoes: [
      O('cancelar', 'Cancelar a visita de Estado', 'Soberania; o comércio sente.', { rep: 5, confianca: 2 }, 'A visita foi cancelada. O país foi elogiado.'),
      O('explicacao', 'Pedir explicação formal', 'Morno.', { }, 'A explicação veio, protocolar.')] },
    { id: 'refugiados_crise', titulo: 'A crise humanitária', texto: 'Uma crise humanitária num país amigo pede ajuda.', opcoes: [
      O('ajudar', 'Mandar ajuda humanitária', 'Custa; prestígio.', { verba: -5, rep: 4 }, 'Os aviões da ajuda humanitária pousaram.'),
      O('nota', 'Nota de solidariedade', 'Barato.', { rep: -1 }, 'A nota saiu.')] },
    { id: 'conselho', titulo: 'A cadeira no conselho', texto: 'Há uma campanha para uma cadeira no conselho de um organismo internacional.', opcoes: [
      O('campanha', 'Fazer campanha nos outros países', 'Custa; a cadeira pode vir.', { verba: -4, rep: 4 }, 'A cadeira veio, na segunda votação.', 0.5, { rep: -2 }, 'A cadeira foi para outro país.'),
      O('nao', 'Não concorrer', 'Nada muda.', { }, 'Outro país concorreu.')] },
    { id: 'tarifa', titulo: 'A tarifa contra o aço', texto: 'Uma potência impôs uma tarifa sobre o aço exportado.', opcoes: [
      O('omc', 'Recorrer ao organismo de comércio', 'Lento; o direito está do seu lado.', { rep: 3 }, 'O painel deu razão ao país, dois anos depois.'),
      O('negociar', 'Negociar uma cota', 'Rápido; parte das vendas continua.', { confianca: 3 }, 'A cota garantiu metade das exportações.')], desde: 1995 }
  ]
};

/* ------------------------------------------------------------------ o estado e os efeitos */

const ano = (v: Vida) => anoDe(v.t);
function aplicar(v: Vida, g: Governo41, e: Ef53): void {
  const p = v.caminhos.politica;
  if (e.confianca) g.confianca = clamp(g.confianca + e.confianca);
  if (e.verba) g.verba = clamp(g.verba + e.verba);
  if (e.entregas) g.entregas += e.entregas;
  if (p && e.rep) p.reputacao = clamp(p.reputacao + e.rep);
  if (p && e.apoio) p.apoio = clamp(p.apoio + e.apoio);
  if (p && e.desgaste) p.desgaste = clamp(p.desgaste + e.desgaste);
}
const equipeBonus = (g: Governo41) => (g.equipe53 === 'tecnico' ? 0.1 : g.equipe53 === 'partido' ? -0.03 : g.equipe53 === 'aliado' ? 0.03 : 0);
export const acoesDaPasta53 = (g: Governo41, a: number) => (ACOES_PASTA53[g.pasta] ?? []).filter(x => !x.desde || a >= x.desde);
export const chanceDaAcao53 = (g: Governo41, x: AcaoPasta53) => clamp(x.chance + (g.verba - 50) / 250 + (g.confianca - 50) / 300 + equipeBonus(g), 0.1, 0.92);
export const casosDaPasta53 = (g: Governo41, a: number) => (CASOS_PASTA53[g.pasta] ?? []).filter(c => (!c.desde || a >= c.desde) && (!c.ate || a <= c.ate) && (!c.niveis || c.niveis.includes(g.nivel)));
export const textoDoCaso53 = (g: Governo41, s: string) => preencher(s, g.nivel);

/* ------------------------------------------------------------------ as ações (op) */

export type OpPasta53 =
  | { o: 'pasta53'; acao: 'agir'; id: string }
  | { o: 'pasta53'; acao: 'equipe'; escolha: 'tecnico' | 'partido' | 'aliado' }
  | { o: 'pasta53'; acao: 'audiencia'; postura: 'preparada' | 'confronto' | 'evasiva' };

export const AUDIENCIA53 = {
  preparada: { nome: 'Ir preparado, com números e respostas', sobre: 'A chance depende do preparo; se der certo, o nome sobe e a confiança também.' },
  confronto: { nome: 'Enfrentar a oposição', sobre: 'A base aplaude; quem nomeou pode achar barulho demais.' },
  evasiva: { nome: 'Responder o mínimo e sair cedo', sobre: 'Sem risco grande; o nome não sobe.' }
} as const;
export const EQUIPE53 = {
  tecnico: { nome: 'Um técnico de carreira', sobre: 'As ações da pasta dão mais certo; o partido queria o cargo.' },
  partido: { nome: 'Um nome do partido', sobre: 'Quem nomeou e o partido ficam satisfeitos; o técnico some da pasta.' },
  aliado: { nome: 'Alguém da sua confiança', sobre: 'A base é sua; se der problema, o problema é seu.' }
} as const;

export function dispPasta53(v: Vida, op: OpPasta53): Veredito {
  const g = v.pol41?.governo;
  if (!g) return bloqueio('requisito', 'Você não está no governo.');
  const a = ano(v);
  if (op.acao === 'agir') {
    const x = acoesDaPasta53(g, a).find(y => y.id === op.id);
    if (!x) return bloqueio('impossivel', 'Essa ação não é desta pasta (ou desta época).');
    if (v.fatos[`pasta53:${op.id}`] === a) return bloqueio('incompativel', 'Já foi feito este ano.');
    const feitas = Object.keys(v.fatos).filter(k => k.startsWith('pasta53:') && v.fatos[k] === a).length;
    if (feitas >= 2) return bloqueio('incompativel', 'Duas frentes por ano é o que a pasta dá conta.');
    if (g.verba < x.verba) return bloqueio('requisito', `A verba da pasta não cobre (precisa de ${x.verba}).`);
    return PERMITIDO;
  }
  if (op.acao === 'equipe') return g.equipe53 ? bloqueio('incompativel', 'A equipe já está formada.') : PERMITIDO;
  if (v.fatos['pasta53_audiencia'] === a) return bloqueio('incompativel', 'Já houve audiência este ano.');
  return PERMITIDO;
}

export function fazerPasta53(v: Vida, op: OpPasta53): string {
  const g = v.pol41!.governo!;
  const a = ano(v);
  const r = rngDe(v.id, 'pasta53', op.acao, a, v.t);
  if (op.acao === 'agir') {
    const x = acoesDaPasta53(g, a).find(y => y.id === op.id)!;
    v.fatos[`pasta53:${op.id}`] = a;
    g.verba = clamp(g.verba - x.verba);
    const deu = r.chance(chanceDaAcao53(g, x));
    aplicar(v, g, deu ? x.bom : x.ruim);
    if (deu && x.bom.entregas) escrever(v, { texto: `${nomeDoGoverno41(g, ge(v)).replace(/^./, c => c.toUpperCase())}: ${x.nome.toLowerCase()}. ${x.tBom}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    marca41(v, `${x.nome}: ${deu ? 'deu certo' : 'travou'}.`, deu ? 'bom' : 'ruim');
    return deu ? x.tBom : x.tRuim;
  }
  if (op.acao === 'equipe') {
    g.equipe53 = op.escolha;
    const p = v.caminhos.politica;
    if (op.escolha === 'tecnico') { g.confianca = clamp(g.confianca + 1); if (p) p.apoio = clamp(p.apoio - 2); return 'Você trouxe uma técnica de carreira para secretária executiva. O partido reclamou no corredor; a pasta passou a andar.'; }
    if (op.escolha === 'partido') { g.confianca = clamp(g.confianca + 6); if (p) p.apoio = clamp(p.apoio + 3); return 'O secretário executivo veio da indicação do partido. Quem nomeou você gostou; a pasta perdeu um pouco de rumo técnico.'; }
    if (p) p.apoio = clamp(p.apoio + 4);
    return 'Você pôs na secretaria executiva alguém da sua confiança. A pasta fala a sua língua — e o que der errado é seu.';
  }
  v.fatos['pasta53_audiencia'] = a;
  const casa = ondeDo53(g.nivel).casa;
  if (op.postura === 'preparada') {
    const deu = r.chance(clamp(0.45 + (v.mente.cognicao - 50) / 100 + (g.entregas > 0 ? 0.1 : 0), 0.15, 0.85));
    aplicar(v, g, deu ? { rep: 4, confianca: 4 } : { rep: -1 });
    return deu ? `Na audiência em ${casa}, você tinha o número de cada pergunta. A oposição saiu sem a manchete que queria.` : `Na audiência em ${casa}, uma pergunta sobre um contrato antigo pegou você sem resposta. O vídeo circulou.`;
  }
  if (op.postura === 'confronto') {
    const deu = r.chance(0.5);
    aplicar(v, g, deu ? { apoio: 4, rep: 2, confianca: -2 } : { apoio: 2, desgaste: 4, confianca: -4 });
    return deu ? `Em ${casa}, você devolveu cada ataque. A base cortou os vídeos e espalhou.` : `Em ${casa}, o bate-boca passou do ponto. Quem nomeou você ligou à noite.`;
  }
  aplicar(v, g, { rep: -1 });
  return `Em ${casa}, respostas curtas e uma saída antes do fim. Ninguém lembrou da audiência no dia seguinte.`;
}

/* ------------------------------------------------------------------ o caso do ano (pelo gancho da crise da pasta) */

GANCHOS_PODER53.caso = (v: Vida, g: Governo41, r: Rng, a: number) => {
  if (!r.chance(0.7)) return undefined;
  const c = sortear53(v, `pasta53_${g.pasta}`, casosDaPasta53(g, a), x => x.id, r, a);
  if (!c) return undefined;
  return { ano: a, id: `p53:${c.id}`, titulo: c.titulo, texto: textoDoCaso53(g, c.texto), opcoes: c.opcoes.map(o => ({ id: o.id, nome: textoDoCaso53(g, o.nome), sobre: textoDoCaso53(g, o.sobre) })) };
};

GANCHOS_PODER53.resolver = (v: Vida, g: Governo41, id: string, opcao: string) => {
  const c = (CASOS_PASTA53[g.pasta] ?? []).find(x => `p53:${x.id}` === id);
  const o = c?.opcoes.find(x => x.id === opcao);
  if (!c || !o) return 'A crise passou.';
  const deu = o.chance === undefined || rngDe(v.id, 'pasta53_caso', c.id, ano(v)).chance(o.chance);
  aplicar(v, g, deu ? o.ef : o.falha ?? {});
  const t = textoDoCaso53(g, deu ? o.tBom : o.tRuim ?? o.tBom);
  if (!deu || (o.ef.rep ?? 0) >= 4) escrever(v, { texto: `${c.titulo}: ${t}`, relevancia: 'biografia', tema: 'trabalho', tom: deu ? 'bom' : 'ruim' });
  marca41(v, `${c.titulo}: ${o.nome.toLowerCase()}.`, deu ? 'neutro' : 'ruim');
  return t;
};

registrarExtra38(['pasta53'], dispPasta53 as never, fazerPasta53 as never);
export { pol41De as pol41De53 };

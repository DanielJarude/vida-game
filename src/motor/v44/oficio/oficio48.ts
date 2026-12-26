/**
 * VIDA 48 · AS PROFISSÕES COMUNS POR DENTRO — o balcão, a cozinha, a estrada, a obra, a casa dos outros, a fábrica, o
 * escritório, o salão, a portaria, o campo e a rua: o trabalho da maioria, que até aqui só tinha o desempenho do ano.
 *
 *   MESA (principal)  os casos que o ofício traz no ano (dois), cada um com escolha: o cliente que grita, o caixa que não
 *                     fecha, o sábado lotado, o andaime sem trava, a carga suspeita, a patroa que pede além do combinado,
 *                     a máquina com defeito — e os de todo emprego (a hora extra, a promessa do chefe, o erro, a greve,
 *                     o colega que vai ser demitido, o chefe novo, o novato). Sem resposta até o fim do ano, o padrão.
 *   ESCADA (apoio)    os degraus da trilha de verdade (`trabalho.degrausAcima`), o que falta para o próximo (os anos no
 *                     posto, o desempenho, o clima) e quem disputa a vaga com você — com nome, e lembra.
 *   GRUPO (apoio)     os colegas com nome: a chefia, o parceiro de todo dia, o que quer a mesma vaga, o novato (ou, por
 *                     conta, o cliente fiel, o concorrente, o fornecedor, o ajudante).
 *
 * As escolhas mexem no que o motor de sempre já lê: o desempenho do emprego (média móvel: metade fica), o clima com a
 * chefia (que pesa no desempenho e na promoção), os feitos (que somam no desempenho), o pedido de promoção (que põe na
 * frente), o estresse, a saúde, o dinheiro e o nome no ofício. Os ofícios com pasta própria (VIDA 16) ficam de fora.
 */
import type { Emprego, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { concordarVoce, flex, ge } from '../../texto';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { degrausAcima, nomeOcupacaoId } from '../../sistemas/trabalho';
import { anoTemporada42, mudar, nome42 } from '../../v42/comum42';
import { sm44, vp44De } from '../criacao/criacao44';
import type { Caso48, Oficio48 } from '../tipos44';
import { ESPERA_MIN53, marcarVisto53, pesoDaNovidade53, podeVoltar53 } from '../../v53/vistos53';

/* ------------------------------------------------------------------ as famílias */

export const FAMILIA_DA_TRILHA: Record<string, string> = {
  comercio: 'balcao', vendas: 'balcao', atendimento: 'balcao', posto: 'balcao',
  alimentacao: 'cozinha', confeitaria: 'cozinha',
  transporte: 'estrada', logistica: 'estrada', estrada: 'estrada',
  construcao: 'obra', marcenaria: 'obra', hidraulica: 'obra', eletrica: 'obra', reparos: 'obra', predial: 'obra', manutencao: 'obra', mecanica: 'obra',
  limpeza: 'casa', domestico: 'casa', cuidado: 'casa',
  industria: 'fabrica', tecnico_industrial: 'fabrica', costura: 'fabrica', seguranca_trabalho: 'fabrica',
  administrativo: 'escritorio', financas: 'escritorio',
  beleza: 'salao', vigilancia: 'portaria', agro: 'campo', campo: 'campo', pesca: 'campo', informal: 'rua', reciclagem: 'rua',
  // VIDA 66: as carreiras novas (os casos em `v66/oficio66`)
  aviacao_cabine: 'voo', aviacao_voo: 'voo', trilhos: 'trilhos', turismo: 'turismo', eventos: 'eventos', bar: 'bar', bombeiro_civil: 'brigada', dublagem: 'estudio', servico_social: 'assistencia', biologia: 'campo_bio'
};
/** VIDA 53 · Fase 8: a família por ocupação (vence a da trilha): o técnico principal dos outros esportes. */
// VIDA 71: quem costura por conta não para a linha da fábrica: os casos vêm dos clientes (`v71/atelie71`).
export const FAMILIA_DA_OCUPACAO48: Record<string, string> = { costureiro: '' };
export const NOME_FAMILIA48: Record<string, string> = {
  balcao: 'O balcão', cozinha: 'A cozinha', estrada: 'A estrada', obra: 'A obra', casa: 'A casa dos outros', fabrica: 'A fábrica',
  escritorio: 'O escritório', salao: 'O salão', portaria: 'A portaria', campo: 'O campo', rua: 'A rua',
  voo: 'O voo', trilhos: 'Os trilhos', turismo: 'O roteiro', eventos: 'A produção', bar: 'O bar', brigada: 'A brigada', estudio: 'O estúdio', assistencia: 'O atendimento', campo_bio: 'A pesquisa de campo'
};

const porConta = (e: Emprego) => e.contrato === 'autonomo' || ocupacaoOuNula(e.ocupacaoId)?.contrato === 'autonomo';

/** A família do emprego de agora (ou nenhuma: sem emprego, estágio, ofício com pasta própria, menor de idade). */
export function familia48(v: Vida): string | undefined {
  const e = v.trabalho.atual;
  if (!e || e.formacaoAte || e.posAposentadoria || e.contrato === 'estagio' || e.contrato === 'aprendiz' || idade(v) < 16 || v.justica?.prisao) return undefined;
  const o = ocupacaoOuNula(e.ocupacaoId);
  return o ? FAMILIA_DA_OCUPACAO48[o.id] ?? FAMILIA_DA_TRILHA[o.trilha] : undefined;
}

/* ------------------------------------------------------------------ os casos */

/** VIDA 56: a marca que a resposta deixa no emprego (aparece no desenho do lugar e abre a continuação), por quantos anos além deste. */
export interface Marca56 { id: string; anos: number }
export interface Risco48 { chance: number; texto: string; desemp?: number; clima?: number; saude?: number; din?: number; estresse?: number; marca?: Marca56 }
export interface Resposta48 {
  id: string;
  rotulo: string;
  sobre: string;
  desemp?: number;
  clima?: number;
  estresse?: number;
  /** Em salários mínimos (+ recebe, − paga). */
  din?: number;
  feito?: boolean;
  rep?: number;
  colega?: { papel: string; d: number };
  promo?: boolean;
  saude?: number;
  risco?: Risco48;
  padrao?: boolean;
  marca?: Marca56;
}
export interface ModeloCaso48 {
  tipo: string;
  /** As famílias em que cabe (ausente: qualquer uma). */
  fam?: string[];
  /** Só para quem tem chefe (empregado). */
  chefia?: boolean;
  quando?: (v: Vida, o: Oficio48) => boolean;
  titulo: (v: Vida, o: Oficio48) => string;
  intro: (v: Vida, o: Oficio48) => string;
  respostas: (v: Vida, o: Oficio48) => Resposta48[];
}

const ano = (v: Vida) => anoTemporada42(v);
const col = (o: Oficio48, papel: string) => o.colegas.find(c => c.papel === papel);
const nomeCol = (o: Oficio48, papel: string, alt: string) => col(o, papel)?.nome.split(' ')[0] ?? alt;
const ele = (o: Oficio48, papel: string) => (col(o, papel)?.genero === 'feminino' ? 'ela' : 'ele');
const proximo48 = (v: Vida) => { const e = v.trabalho.atual; const oc = e ? ocupacaoOuNula(e.ocupacaoId) : undefined; return oc ? degrausAcima(oc)[0] : undefined; };

export const CASOS48: ModeloCaso48[] = [
  /* --- de todo emprego (com chefe) --- */
  { tipo: 'hora_extra', chefia: true, titulo: () => 'O fim de semana', intro: (_v, o) => `${nomeCol(o, 'chefe', 'O chefe')} precisa de alguém no sábado e no domingo. Olhou para você primeiro.`,
    respostas: () => [
      { id: 'aceitar', rotulo: 'Aceitar', sobre: 'Hora extra no bolso, fim de semana perdido.', desemp: 4, clima: 5, estresse: 6, din: 0.3 },
      { id: 'jeito', rotulo: 'Recusar com jeito', sobre: '"Desta vez não dá." Ninguém morre.', clima: -2, padrao: true },
      { id: 'nao', rotulo: 'Dizer que fim de semana é sagrado', sobre: 'Verdade. E fica anotado.', clima: -7, estresse: -3 }
    ] },
  { tipo: 'promessa', chefia: true, quando: v => !!proximo48(v),
    titulo: v => `A vaga de ${nomeOcupacaoId(v, proximo48(v)!.id)}`, intro: (v, o) => `${nomeCol(o, 'chefe', 'O chefe')} chama no canto: a vaga de ${nomeOcupacaoId(v, proximo48(v)!.id)} vai abrir. "Segura as pontas este ano e ela é sua." ${o.rival ? `${o.rival.nome.split(' ')[0]} ouviu a mesma coisa.` : ''}`,
    respostas: () => [
      { id: 'puxar', rotulo: 'Acreditar e dar tudo', sobre: 'Chegar antes, sair depois. A vaga passa a ser sua de tanto querer.', desemp: 7, estresse: 8, promo: true },
      { id: 'escrito', rotulo: 'Pedir um prazo e um compromisso', sobre: 'Desconfortável — e honesto.', clima: -2, promo: true },
      { id: 'nao_conta', rotulo: 'Não contar com isso', sobre: 'Promessa de chefe… você já viu esse filme.', padrao: true }
    ] },
  { tipo: 'erro', titulo: () => 'O erro', intro: v => { const f = familia48(v); return f === 'balcao' ? 'O troco errado, a mercadoria trocada: o erro foi seu, e o cliente percebeu.' : f === 'cozinha' ? 'O pedido saiu errado para a mesa mais importante da noite. Foi você.' : f === 'estrada' ? 'Você entregou no endereço errado. Já assinaram o recebimento.' : 'Um erro seu, pequeno, mas que alguém vai descobrir.'; },
    respostas: (_v, o) => [
      { id: 'assumir', rotulo: 'Assumir na hora', sobre: 'Vergonha de um dia. Confiança de anos.', clima: 3, rep: 1, padrao: true },
      { id: 'esconder', rotulo: 'Consertar calado', sobre: 'Se ninguém notar, ninguém notou.', risco: { chance: 0.35, texto: 'Notaram. O problema agora não é o erro, é o silêncio.', clima: -10, desemp: -6 } },
      { id: 'culpar', rotulo: `Deixar cair no colo de ${nomeCol(o, 'parceiro', 'um colega')}`, sobre: 'Funciona. Uma vez.', colega: { papel: 'parceiro', d: -25 }, risco: { chance: 0.4, texto: 'A verdade apareceu. Ninguém esquece.', clima: -12, desemp: -4 } }
    ] },
  { tipo: 'greve', chefia: true, quando: v => ano(v) >= 1979 && !(v.sind56 && v.sind56.chave === v.trabalho.atual?.tInicio && ['diretor', 'presidente', 'federacao'].includes(v.sind56.cargo)),
    titulo: () => 'A greve da categoria', intro: () => 'O sindicato chamou greve. Na porta, metade quer parar e metade tem conta para pagar.',
    respostas: (_v, o) => [
      { id: 'aderir', rotulo: 'Parar com a categoria', sobre: 'Dias sem salário, e um aumento — se der certo.', clima: -5, din: -0.3, colega: { papel: 'parceiro', d: 8 }, risco: { chance: 0.5, texto: 'Deu certo: a categoria conquistou o reajuste.', din: 1.2 } },
      { id: 'furar', rotulo: 'Trabalhar mesmo assim', sobre: `A chefia agradece. ${nomeCol(o, 'parceiro', 'O colega')} não.`, clima: 5, colega: { papel: 'parceiro', d: -15 } },
      { id: 'casa', rotulo: 'Ficar em casa, "doente"', sobre: 'Nem lá nem cá.', padrao: true }
    ] },
  { tipo: 'demitido', chefia: true, titulo: (_v, o) => `${nomeCol(o, 'parceiro', 'O colega')} na lista`, intro: (_v, o) => `Vão cortar gente. ${nomeCol(o, 'parceiro', 'Seu colega')} está na lista e pede que você fale com a chefia por ${ele(o, 'parceiro') === 'ela' ? 'ela' : 'ele'}.`,
    respostas: (_v, o) => [
      { id: 'defender', rotulo: 'Defender na frente do chefe', sobre: 'Pode salvar. Pode te pôr na lista também.', clima: -4, colega: { papel: 'parceiro', d: 15 }, rep: 1 },
      { id: 'quieto', rotulo: 'Ficar quieto', sobre: `${nomeCol(o, 'parceiro', 'O colega')} entende. Ou não.`, colega: { papel: 'parceiro', d: -8 }, padrao: true },
      { id: 'indicar', rotulo: 'Indicar para outro emprego', sobre: 'Um telefonema que muda o mês de alguém.', colega: { papel: 'parceiro', d: 10 } }
    ] },
  { tipo: 'chefe_novo', chefia: true, quando: v => !v.chef71?.manda, titulo: () => 'O chefe novo', intro: () => 'Trocaram a chefia. O novo chegou mudando tudo — e observando quem é quem.',
    respostas: (_v, o) => [
      { id: 'mostrar', rotulo: 'Mostrar serviço', sobre: 'O primeiro mês é a vitrine.', desemp: 6, estresse: 5, clima: 4 },
      { id: 'puxar', rotulo: 'Puxar o saco', sobre: `Funciona — e ${nomeCol(o, 'parceiro', 'a turma')} vê.`, clima: 8, colega: { papel: 'parceiro', d: -6 } },
      { id: 'sua', rotulo: 'Ficar na sua', sobre: 'O tempo mostra.', padrao: true }
    ] },
  { tipo: 'novato', chefia: true, titulo: (_v, o) => `${nomeCol(o, 'novato', 'O novato')}, o novato`, intro: (_v, o) => `${nomeCol(o, 'novato', 'O novato')} chegou sem saber por onde começar, e ninguém tem tempo para explicar nada.`,
    respostas: () => [
      { id: 'ensinar', rotulo: 'Ensinar o serviço', sobre: 'Perde tempo agora; ganha um aliado.', desemp: -2, colega: { papel: 'novato', d: 20 }, feito: true },
      { id: 'largar', rotulo: 'Deixar se virar', sobre: 'Todo mundo aprendeu assim.', colega: { papel: 'novato', d: -6 }, padrao: true }
    ] },
  /* --- o balcão --- */
  { tipo: 'cliente', fam: ['balcao', 'salao', 'cozinha'], titulo: () => 'O cliente que grita', intro: () => 'Um cliente começou a gritar no meio de todo mundo. A razão, se tem, é pouca.',
    respostas: () => [
      { id: 'calma', rotulo: 'Manter a calma e resolver', sobre: 'Engolir em seco. Sair por cima.', rep: 2, estresse: 4, desemp: 2, padrao: true },
      { id: 'gerente', rotulo: 'Chamar quem manda', sobre: 'Não é com você.', clima: 1 },
      { id: 'altura', rotulo: 'Responder à altura', sobre: 'Lavou a alma. Sujou a ficha.', clima: -8, estresse: -4, rep: -1 }
    ] },
  { tipo: 'meta', fam: ['balcao'], titulo: () => 'A meta do mês', intro: () => 'A meta subiu de novo. Para bater, só empurrando o que o cliente não precisa.',
    respostas: () => [
      { id: 'empurrar', rotulo: 'Empurrar o produto', sobre: 'Bate a meta. O cliente volta para reclamar.', desemp: 7, rep: -2, din: 0.4 },
      { id: 'honesto', rotulo: 'Vender o que o cliente precisa', sobre: 'Meta quase. Freguês de anos.', desemp: 2, rep: 2, padrao: true },
      { id: 'largar', rotulo: 'Esquecer a meta', sobre: 'O mês acaba igual.', desemp: -4, clima: -3 }
    ] },
  { tipo: 'caixa', fam: ['balcao', 'rua'], titulo: () => 'O caixa que não fecha', intro: () => 'No fim do dia, faltou dinheiro no caixa. Não muito — o suficiente para alguém perguntar.',
    respostas: () => [
      { id: 'repor', rotulo: 'Repor do próprio bolso', sobre: 'Resolve. Dói.', din: -0.2, padrao: true },
      { id: 'contar', rotulo: 'Contar e pedir para recontar', sobre: 'Transparência — e o olhar desconfiado de alguém.', clima: 2, rep: 1 },
      { id: 'calar', rotulo: 'Fingir que fechou', sobre: 'Amanhã talvez apareça.', risco: { chance: 0.4, texto: 'Na conferência da semana, apareceu. E o nome foi o seu.', clima: -12, desemp: -8 } }
    ] },
  /* --- a cozinha --- */
  { tipo: 'lotado', fam: ['cozinha'], titulo: () => 'O sábado lotado', intro: () => 'Casa cheia, dois faltaram, os pedidos não param de chegar.',
    respostas: () => [
      { id: 'segurar', rotulo: 'Segurar a cozinha', sobre: 'A noite em que você virou lenda — e as costas cobram.', desemp: 7, estresse: 8, feito: true, saude: -2 },
      { id: 'ajuda', rotulo: 'Pedir ajuda ao salão', sobre: 'Todo mundo na mesma luta.', desemp: 3, colega: { papel: 'parceiro', d: 6 }, padrao: true },
      { id: 'atraso', rotulo: 'Deixar sair atrasado', sobre: 'Reclamação nas redes no dia seguinte.', desemp: -4, clima: -3 }
    ] },
  { tipo: 'sanitaria', fam: ['cozinha'], quando: v => ano(v) >= 1976, titulo: () => 'A vigilância sanitária', intro: () => 'A vigilância sanitária chegou sem avisar. No fundo da geladeira, tem coisa vencida.',
    respostas: () => [
      { id: 'mostrar', rotulo: 'Abrir tudo e assumir', sobre: 'Multa pequena, consciência limpa.', clima: -2, rep: 2, padrao: true },
      { id: 'sumir', rotulo: 'Sumir com o vencido antes', sobre: 'Rápido, por trás.', risco: { chance: 0.3, texto: 'O fiscal viu. Interdição de três dias.', clima: -8, desemp: -6 }, clima: 3 }
    ] },
  /* --- a estrada --- */
  { tipo: 'prazo', fam: ['estrada'], titulo: () => 'O prazo impossível', intro: () => 'A entrega tem que chegar antes do possível. "Dá um jeito."',
    respostas: () => [
      { id: 'correr', rotulo: 'Correr', sobre: 'Chega. Ou não chega.', desemp: 6, risco: { chance: 0.15, texto: 'A pressa cobrou: um acidente, sem gravidade — só para você.', saude: -12, din: -1 } },
      { id: 'avisar', rotulo: 'Avisar que vai atrasar', sobre: 'Ninguém gosta. Ninguém se machuca.', clima: -2, padrao: true },
      { id: 'recusar', rotulo: 'Recusar a corrida', sobre: 'Menos dinheiro, mais vida.', din: -0.2, desemp: -2 }
    ] },
  { tipo: 'carga', fam: ['estrada'], titulo: () => 'A carga sem nota', intro: () => 'Pedem para levar uma carga "sem nota". Pagam o triplo e não deixam abrir.',
    respostas: () => [
      { id: 'recusar', rotulo: 'Recusar', sobre: 'O triplo fica para outro.', rep: 2, padrao: true },
      { id: 'levar', rotulo: 'Levar sem perguntar', sobre: 'O dinheiro do mês numa viagem.', din: 2, risco: { chance: 0.25, texto: 'A blitz parou o caminhão. O que estava lá dentro virou problema seu.', din: -4, clima: -10, estresse: 15 } }
    ] },
  /* --- a obra --- */
  { tipo: 'andaime', fam: ['obra', 'fabrica', 'campo'], titulo: v => (familia48(v) === 'obra' ? 'O andaime sem trava' : familia48(v) === 'fabrica' ? 'A máquina com defeito' : 'O veneno sem máscara'),
    intro: v => (familia48(v) === 'obra' ? 'O andaime está sem trava e o cinto sumiu. O serviço é para hoje.' : familia48(v) === 'fabrica' ? 'A máquina está fazendo um barulho estranho. Parar a linha atrasa todo mundo.' : 'Mandaram passar o agrotóxico. A máscara rasgou na semana passada.'),
    respostas: () => [
      { id: 'exigir', rotulo: 'Exigir a segurança', sobre: 'Atrasa. Ninguém se machuca.', clima: -3, rep: 2, padrao: true },
      { id: 'seguir', rotulo: 'Fazer assim mesmo', sobre: 'Todo mundo faz.', desemp: 4, risco: { chance: 0.2, texto: 'Não deu certo. Um acidente, e semanas parado.', saude: -18, desemp: -8 } }
    ] },
  { tipo: 'cliente_obra', fam: ['obra', 'casa', 'salao'], titulo: () => 'O cliente que muda tudo', intro: () => 'No meio do serviço, o cliente mudou de ideia — e acha que o preço é o mesmo.',
    respostas: () => [
      { id: 'cobrar', rotulo: 'Cobrar o que mudou', sobre: 'Justo. O cliente torce o nariz.', din: 0.6, rep: -1 },
      { id: 'gratis', rotulo: 'Fazer sem cobrar', sobre: 'Ele vai indicar você para o prédio inteiro.', rep: 3, din: -0.2, feito: true, padrao: true },
      { id: 'largar', rotulo: 'Largar o serviço', sobre: 'Não volta mais. Nem ele.', rep: -3 }
    ] },
  /* --- a casa dos outros --- */
  { tipo: 'patroa', fam: ['casa'], titulo: () => 'Além do combinado', intro: () => 'Pediram para ficar até mais tarde — de novo — e para "dar uma olhada" nas crianças também.',
    respostas: () => [
      { id: 'fazer', rotulo: 'Fazer', sobre: 'Dá para recusar? Dá. Custa.', estresse: 8, clima: 4 },
      { id: 'conversar', rotulo: 'Conversar sobre o combinado (e o pagamento)', sobre: 'Hora extra paga ou hora de ir embora.', clima: -1, din: 0.3, padrao: true },
      { id: 'recusar', rotulo: 'Recusar', sobre: '"Meu horário acaba às cinco."', clima: -6 }
    ] },
  { tipo: 'suspeita', fam: ['casa', 'portaria'], titulo: () => 'A desconfiança', intro: () => 'Sumiu uma coisa de valor e os olhares foram para você.',
    respostas: () => [
      { id: 'mostrar', rotulo: 'Abrir a bolsa e esperar', sobre: 'A coisa aparece no dia seguinte, debaixo do sofá. O pedido de desculpas, não.', clima: -2, estresse: 6, padrao: true },
      { id: 'embora', rotulo: 'Pedir as contas', sobre: 'Dignidade custa um emprego.', clima: -20, estresse: -4 },
      { id: 'enfrentar', rotulo: 'Dizer o que pensa da acusação', sobre: 'Ninguém mais fala no assunto. Ninguém esquece.', clima: -8, rep: 1 }
    ] },
  /* --- o escritório --- */
  { tipo: 'planilha', fam: ['escritorio'], titulo: () => 'O erro na planilha do chefe', intro: (_v, o) => `A planilha que ${nomeCol(o, 'chefe', 'o chefe')} apresentou à diretoria tem um erro grande. Só você viu.`,
    respostas: () => [
      { id: 'avisar', rotulo: 'Avisar em particular', sobre: 'Ele corrige e te deve uma.', clima: 6, desemp: 3 },
      { id: 'calado', rotulo: 'Corrigir calado na próxima versão', sobre: 'Ninguém sabe que foi você.', desemp: 2, padrao: true },
      { id: 'reuniao', rotulo: 'Apontar na reunião', sobre: 'A diretoria repara em você. O chefe, também.', desemp: 5, clima: -12, rep: 1 }
    ] },
  { tipo: 'apresentar', fam: ['escritorio', 'fabrica'], quando: v => !!proximo48(v), titulo: () => 'A apresentação para a diretoria', intro: () => 'Precisam de alguém para apresentar os números do ano. Ninguém quer.',
    respostas: () => [
      { id: 'eu', rotulo: 'Se oferecer', sobre: 'A diretoria vai saber o seu nome.', desemp: 6, estresse: 6, feito: true, promo: true },
      { id: 'rival', rotulo: 'Deixar para quem quer a vaga', sobre: 'O nome que fica é o do outro.', padrao: true }
    ] },
  /* --- o salão --- */
  { tipo: 'curso', fam: ['salao', 'cozinha', 'obra'], titulo: () => 'A técnica nova', intro: () => 'Está todo mundo pedindo a técnica nova. Tem curso — pago, aos fins de semana.',
    respostas: () => [
      { id: 'fazer', rotulo: 'Fazer o curso', sobre: 'Dois meses de sábados. Uma coisa a mais para oferecer.', din: -0.8, desemp: 5, feito: true, rep: 2 },
      { id: 'nao', rotulo: 'Ficar no que já sabe', sobre: 'O que sabe ainda dá conta. Por enquanto.', padrao: true }
    ] },
  /* --- a portaria --- */
  { tipo: 'madrugada', fam: ['portaria'], titulo: () => 'O barulho de madrugada', intro: () => 'Três da manhã. Um barulho no estacionamento. Na guarita, só você.',
    respostas: () => [
      { id: 'ver', rotulo: 'Ir ver', sobre: 'É o seu serviço.', desemp: 4, risco: { chance: 0.15, texto: 'Não era gato. Você levou um susto — e um soco.', saude: -10, estresse: 10 } },
      { id: 'policia', rotulo: 'Chamar a polícia e esperar', sobre: 'Pelo manual.', padrao: true, clima: 1 },
      { id: 'nada', rotulo: 'Fingir que não ouviu', sobre: 'De manhã, um carro arrombado.', clima: -6, desemp: -4 }
    ] },
  /* --- o campo --- */
  { tipo: 'colheita', fam: ['campo'], titulo: () => 'A colheita e a chuva', intro: () => 'A chuva vem aí, e metade da colheita ainda está no pé.',
    respostas: () => [
      { id: 'dobrar', rotulo: 'Dobrar o turno', sobre: 'Salva a colheita. As costas não.', desemp: 6, estresse: 6, din: 0.4, saude: -2 },
      { id: 'normal', rotulo: 'O horário de sempre', sobre: 'Perde-se o que se perder.', padrao: true }
    ] },
  /* --- a rua --- */
  { tipo: 'fiscal', fam: ['rua'], titulo: () => 'O rapa', intro: () => 'A fiscalização está varrendo a rua. A mercadoria está toda no chão.',
    respostas: () => [
      { id: 'correr', rotulo: 'Recolher e correr', sobre: 'Salva o que dá.', din: -0.2, padrao: true },
      { id: 'negociar', rotulo: 'Conversar com o fiscal', sobre: 'Às vezes dá.', risco: { chance: 0.5, texto: 'Não deu: levaram tudo.', din: -1 } },
      { id: 'pagar', rotulo: '"Acertar" por fora', sobre: 'Sai mais barato hoje. E vira costume.', din: -0.3, rep: -1 }
    ] }
];

export function respostas48(v: Vida, o: Oficio48, c: Caso48): Resposta48[] {
  return CASOS48.find(m => m.tipo === c.tipo)?.respostas(v, o) ?? [];
}
export const intro48 = (v: Vida, o: Oficio48, c: Caso48) => CASOS48.find(m => m.tipo === c.tipo)?.intro(v, o) ?? '';

/* ------------------------------------------------------------------ o grupo */

export const PAPEL48: Record<string, (g: 'masculino' | 'feminino', conta: boolean) => string> = {
  chefe: (g, c) => (c ? (g === 'feminino' ? 'a cliente fiel' : 'o cliente fiel') : g === 'feminino' ? 'a chefe' : 'o chefe'),
  parceiro: (g, c) => (c ? (g === 'feminino' ? 'a ajudante' : 'o ajudante') : g === 'feminino' ? 'a parceira de todo dia' : 'o parceiro de todo dia'),
  rival: (g, c) => (c ? (g === 'feminino' ? 'a concorrente da rua' : 'o concorrente da rua') : g === 'feminino' ? 'a que quer a mesma vaga' : 'o que quer a mesma vaga'),
  novato: (g, c) => (c ? (g === 'feminino' ? 'a fornecedora' : 'o fornecedor') : g === 'feminino' ? 'a novata' : 'o novato')
};

function colegas48(v: Vida, chave: string): Oficio48['colegas'] {
  const i = idade(v);
  return ([['chefe', i + 8], ['parceiro', i], ['rival', i - 2], ['novato', Math.max(18, i - 10)]] as [string, number][]).map(([papel, ia], k) => {
    const r = rngDe(v.id, 'ofi48_col', chave, k);
    const genero = r.chance(0.5) ? 'feminino' : 'masculino';
    return { id: `${chave}_c${k}`, nome: nome42(v, `${chave}_c${k}`, ia, genero), genero, papel, relacao: 45 + r.int(0, 15) };
  });
}

/* ------------------------------------------------------------------ o ano */

const chaveDe = (e: Emprego) => `ofi_${e.tInicio}_${e.empregador.replace(/\W+/g, '').slice(0, 16)}`;

/** A mesa do ofício no ano de agora: cria no emprego novo, monta os dois casos e percebe a promoção. */
export function ofi48De(v: Vida): Oficio48 | undefined {
  const fam = familia48(v);
  const e = v.trabalho.atual;
  if (!fam || !e) return undefined;
  const vp = vp44De(v);
  const chave = chaveDe(e);
  let o = vp.ofi;
  if (!o || o.chave !== chave) {
    const cols = colegas48(v, chave);
    const rival = cols.find(c => c.papel === 'rival')!;
    o = vp.ofi = { chave, familia: fam, ocupacaoId: e.ocupacaoId, ano: -1, casos: [], colegas: cols, rival: { nome: rival.nome, genero: rival.genero, desde: ano(v) }, vistos: {}, livro: [] };
  }
  o.familia = fam;
  // VIDA 71: no emprego de chef, os colegas são a equipe da cozinha (e quem manda na casa), e não outras quatro pessoas.
  const eq71 = e.ocupacaoId === 'chef' && v.chef71?.manda ? { chefe: v.chef71.manda, parceiro: v.chef71.eq.a.g, rival: v.chef71.eq.b.g, novato: v.chef71.eq.c.g } as Record<string, { nome: string; sobrenome: string; genero: 'masculino' | 'feminino' }> : undefined;
  if (eq71) for (const g of o.colegas) { const x = eq71[g.papel]; if (x) { g.nome = `${x.nome} ${x.sobrenome}`; g.genero = x.genero; if (g.papel === 'rival' && o.rival && !o.rival.passou) { o.rival.nome = g.nome; o.rival.genero = g.genero; } } }
  const a = ano(v);
  if (o.ano !== a) {
    o.ano = a;
    // A promoção (do motor de sempre) aparece aqui: o rival lembra.
    if (o.ocupacaoId !== e.ocupacaoId) {
      const subiu = ocupacaoOuNula(e.ocupacaoId)?.nivel ?? 0;
      if (subiu > (ocupacaoOuNula(o.ocupacaoId)?.nivel ?? 0) && o.rival) {
        const r = o.colegas.find(c => c.papel === 'rival');
        if (r) r.relacao = mudar(r.relacao, -12);
        o.livro.push({ ano: a - 1, resumo: `Subiu a ${nomeOcupacaoId(v, e.ocupacaoId)}. ${o.rival.nome.split(' ')[0]} ficou para trás — e lembra.`, linhas: [] });
      }
      o.ocupacaoId = e.ocupacaoId;
    }
    const r = rngDe(v.id, 'ofi48', chave, a);
    const conta = porConta(e);
    const cabe = CASOS48.filter(m => (!m.fam || m.fam.includes(fam)) && (!m.chefia || !conta) && (o!.vistos[m.tipo] ?? -99) <= a - ESPERA_MIN53 && podeVoltar53(v, 'oficio48', m.tipo, a) && (!m.quando || m.quando(v, o!)));
    // Primeiro os do ofício; depois os de todo emprego. VIDA 53: a memória da vida (`vistos53`) vale também quando se troca
    // de emprego (nada volta antes de seis anos), e o caso que já veio — nesta vida ou nas últimas — perde a vez.
    const novo = new Map(cabe.map(m => [m.tipo, pesoDaNovidade53(v, 'oficio48', m.tipo)]));
    // VIDA 56: o caso que já veio NESTE emprego vai para o fim da fila: um inédito, mesmo dos de todo emprego, passa na frente.
    const ja = (m: ModeloCaso48) => (o!.vistos[m.tipo] !== undefined ? 10 : 0);
    cabe.sort((x, y) => ja(x) - ja(y) + (x.fam ? -1 : 0) - (y.fam ? -1 : 0) - (novo.get(x.tipo)! - novo.get(y.tipo)!) * 1.5 + (r.next() - 0.5) * 1.6);
    const meses = [r.int(2, 6), r.int(7, 11)];
    o.casos = cabe.slice(0, 2).map((m, k) => ({ id: `${chave}_${m.tipo}_${a}`, tipo: m.tipo, mes: meses[k], titulo: m.titulo(v, o!) })).sort((x, y) => x.mes - y.mes);
    for (const c of o.casos) { o.vistos[c.tipo] = a; marcarVisto53(v, 'oficio48', c.tipo, a); }
  }
  return o;
}

/* ------------------------------------------------------------------ responder */

function aplicar48(v: Vida, o: Oficio48, x: { desemp?: number; clima?: number; estresse?: number; din?: number; saude?: number; rep?: number }, fator = 1) {
  const e = v.trabalho.atual;
  if (e && x.desemp) e.desempenho = Math.round(clamp(e.desempenho + x.desemp * fator, 0, 100));
  if (e && x.clima) e.clima = Math.round(clamp((e.clima ?? 50) + x.clima * fator, 0, 100));
  if (x.estresse) v.mente.estresse = Math.round(clamp(v.mente.estresse + x.estresse * fator, 0, 100));
  if (x.saude) v.corpo.saude = Math.round(clamp(v.corpo.saude + x.saude, 0, 100));
  if (x.din) v.financas.conta += sm44(v, x.din);
  if (x.rep) v.trabalho.reputacao = Math.round(clamp((v.trabalho.reputacao ?? 50) + x.rep * 2 * fator, 0, 100));
  void o;
}

export function responder48(v: Vida, id: string, resposta: string, simulado = false): string {
  const o = v.vp44?.ofi;
  const c = o?.casos.find(x => x.id === id);
  if (!o || !c || c.feito) return 'Esse caso já passou.';
  const rs = respostas48(v, o, c);
  const e = rs.find(x => x.id === resposta) ?? rs.find(x => x.padrao) ?? rs[0];
  if (!e) return '';
  const f = simulado ? 0.6 : 1;
  aplicar48(v, o, e, f);
  const emp = v.trabalho.atual;
  if (e.feito && emp && !simulado) emp.feitos = (emp.feitos ?? 0) + 1;
  if (e.promo && !simulado) v.fatos.promocao_pedida = v.t;
  if (e.colega) for (const g of o.colegas) if (g.papel === e.colega.papel) g.relacao = mudar(g.relacao, e.colega.d * f);
  // VIDA 56: a marca fica no emprego (só quando a decisão foi sua).
  const marcar56 = (m?: Marca56) => { if (!m || simulado) return; const a = ano(v); (o.marcas ??= {})[m.id] = a + m.anos; (o.marcasDesde ??= {})[m.id] = a; };
  marcar56(e.marca);
  let extra = '';
  if (e.risco && rngDe(v.id, 'ofi48_risco', id, e.id).chance(e.risco.chance)) { aplicar48(v, o, e.risco); marcar56(e.risco.marca); extra = ` ${concordarVoce(ge(v), e.risco.texto)}`; }
  const texto = `${e.rotulo}. ${e.sobre}${extra}`;
  c.feito = { escolha: e.id, texto, ...(simulado ? { simulado: true } : {}) };
  if (extra && !simulado) escrever(v, { texto: `${c.titulo}: ${concordarVoce(ge(v), e.risco!.texto)}`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim', chave: `ofi48_${id}` });
  return texto;
}

/** Antes do ano contar: os casos sem resposta vão pelo padrão; o ano vira página (a avaliação do ano). */
export function fecharAnoOfi48(v: Vida, a: number): void {
  const o = v.vp44?.ofi;
  if (!o || o.ano !== a) return;
  for (const c of o.casos) if (!c.feito) responder48(v, c.id, '', true);
  if (!o.casos.length || o.livro.some(l => l.ano === a && l.linhas.length)) return;
  const e = v.trabalho.atual;
  const d = e?.desempenho ?? 50;
  const avaliacao = d >= 75 ? 'um ano para lembrar' : d >= 58 ? 'um bom ano' : d >= 42 ? 'um ano comum' : 'um ano difícil';
  o.livro.push({ ano: a, resumo: `A avaliação: ${avaliacao}.`, linhas: o.casos.map(c => ({ titulo: c.titulo, resultado: `${c.feito!.texto}${c.feito!.simulado ? ' (sem você decidir)' : ''}` })) });
  if (o.livro.length > 20) o.livro.splice(0, o.livro.length - 20);
  // A Escada: quem disputa a vaga às vezes passa na frente (e um novo concorrente aparece).
  const prox = proximo48(v);
  if (prox && o.rival && !o.rival.passou && e) {
    const r = rngDe(v.id, 'ofi48_rival', o.chave, a);
    const rel = o.colegas.find(g => g.papel === 'rival')?.relacao ?? 50;
    if (d < 55 && r.chance(0.18 + (55 - d) / 200)) {
      o.rival.passou = a;
      o.livro.push({ ano: a, resumo: `${o.rival.nome.split(' ')[0]} ficou com a vaga de ${nomeOcupacaoId(v, prox.id)}${rel < 40 ? ' — e fez questão de que você soubesse' : ''}.`, linhas: [] });
      e.clima = Math.round(clamp((e.clima ?? 50) - 3, 0, 100));
    }
  }
}

/* ------------------------------------------------------------------ a escada, para a tela */

export interface Degrau48 { id: string; nome: string; agora: boolean; feito: boolean }

/** Os degraus da trilha: os que já subiu (neste emprego), o de agora e os de cima. */
export function escada48(v: Vida): { degraus: Degrau48[]; falta: string[] } {
  const e = v.trabalho.atual;
  const oc = e ? ocupacaoOuNula(e.ocupacaoId) : undefined;
  if (!e || !oc) return { degraus: [], falta: [] };
  const antes = (e.postos ?? []).map(p => p.ocupacaoId).filter(id => id !== oc.id);
  const acima: string[] = [];
  let x = oc;
  for (let k = 0; k < 4; k++) { const n = degrausAcima(x)[0]; if (!n) break; acima.push(n.id); x = n; }
  const degraus = [...antes.map(id => ({ id, nome: nomeOcupacaoId(v, id), agora: false, feito: true })), { id: oc.id, nome: nomeOcupacaoId(v, oc.id), agora: true, feito: false }, ...acima.map(id => ({ id, nome: nomeOcupacaoId(v, id), agora: false, feito: false }))];
  const falta: string[] = [];
  if (acima.length) {
    const anos = (v.t - (e.tPosto ?? e.tInicio)) / 12;
    const min = oc.promocao === 'antiguidade' ? oc.anosNoPosto ?? 5 : oc.anosNoPosto ?? 2;
    if (anos < min) falta.push(`mais ${Math.ceil(min - anos)} ${Math.ceil(min - anos) === 1 ? 'ano' : 'anos'} no posto`);
    if (oc.promocao !== 'antiguidade' && e.desempenho < 62) falta.push('um desempenho melhor');
    if ((e.clima ?? 50) < 45) falta.push('a chefia do seu lado');
    if (!falta.length) falta.push(oc.promocao === 'antiguidade' ? 'só o tempo: a vez vem pela antiguidade' : 'nada de fora: falta a vaga abrir — e a escolha ser você');
  }
  return { degraus, falta };
}

export const palavraDoClima48 = (c: number) => (c >= 70 ? 'a chefia aposta em você' : c >= 55 ? 'boa relação com a chefia' : c >= 40 ? 'relação morna com a chefia' : 'a chefia anda de olho torto');
export const conta48 = (v: Vida) => { const e = v.trabalho.atual; return !!e && porConta(e); };
export const generoEu48 = (v: Vida) => flex(v.eu.genero, 'o', 'a', 'e');

/** VIDA 53 · 5.3: os auxiliares dos casos, para quem acrescenta casos (`v53/oficio/oficio53`). */
export const VERBOS_OFICIO48 = { ano, nomeCol, ele, proximo48 };

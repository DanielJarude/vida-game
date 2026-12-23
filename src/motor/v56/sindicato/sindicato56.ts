/**
 * VIDA 56 · O SINDICATO: quem tem patrão pode se filiar, virar delegado de base, entrar na diretoria e presidir.
 *
 *   o grupo        três alas com líder de nome (a situação, a oposição, os independentes), cada uma com o seu tamanho e o
 *                  seu apoio a você; do outro lado da mesa, o patrão, com memória;
 *   a escada       filiado, delegado de base, diretor (numa chapa), presidente (encabeçando a chapa), federação. O emprego
 *                  continua: o dirigente não pode ser demitido, da candidatura até um ano depois do mandato;
 *   a campanha     todo ano, a data-base em etapas: a pauta, a assembleia, a mesa de negociação, a greve (se a assembleia
 *                  aprovar) e o desfecho. Cada passo diz antes o que muda no risco e no resultado; o reajuste conquistado
 *                  entra no salário;
 *   a época        no Brasil: sindicato único e imposto sindical desde 1943; a greve "ilegal na prática" de 1964 a 1988,
 *                  com intervenção; a greve como direito desde 1989 (Lei 7.783); o fim da contribuição obrigatória em
 *                  novembro de 2017 (Lei 13.467). Fora do Brasil, uma tabela de quando o sindicato livre é legal.
 *
 * As chances e os números da campanha são regra de jogo. Fontes em `docs/VIDA56-FONTES.md`.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { flex, ge } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { municipio } from '../../dados/lugares';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { abalar } from '../../sistemas/abalo';
import { marcar } from '../../sistemas/marcas';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { nome42 } from '../../v42/comum42';
import type { OpSindicato56 } from '../ops56';

/* ------------------------------------------------------------------ o lugar e a época */

export interface Regime56 {
  /** O sindicato pode existir? (se não, o motivo). */
  proibido?: string;
  /** A greve é um direito (com aviso), ou depende da tolerância de quem manda? */
  greveLegal: boolean;
  /** A chance, por semana de greve, de a repressão chegar (intervenção, prisão, demissões). */
  risco: number;
  /** O caixa vem da contribuição obrigatória de toda a categoria? */
  imposto: boolean;
  /** O Estado pode intervir no sindicato e destituir a diretoria? */
  intervencao: boolean;
  texto: string;
}
/** O sindicato no país e no ano. */
export function regimeSindical56(pais: string, ano: number): Regime56 {
  if (pais === 'BR') {
    if (ano >= 2018) return { greveLegal: true, risco: 0, imposto: false, intervencao: false, texto: 'A greve é direito, com aviso de 48 horas (72 nos serviços essenciais). Desde novembro de 2017 a contribuição não é mais obrigatória: o caixa do sindicato é o que os filiados pagam.' };
    if (ano >= 1989) return { greveLegal: true, risco: 0, imposto: true, intervencao: false, texto: 'A greve é direito, com aviso de 48 horas (72 nos serviços essenciais). O governo não pode mais intervir no sindicato. A contribuição de um dia de salário por ano, de toda a categoria, sustenta o caixa.' };
    if (ano >= 1985) return { greveLegal: false, risco: 0.12, imposto: true, intervencao: true, texto: 'A lei de greve ainda é a de 1964: quase toda greve é ilegal no papel, mas o governo tolera mais.' };
    if (ano >= 1978) return { greveLegal: false, risco: 0.32, imposto: true, intervencao: true, texto: 'As greves voltaram, contra a lei de 1964: o Ministério do Trabalho pode intervir, destituir a diretoria e a polícia pode prender os líderes.' };
    if (ano >= 1964) return { greveLegal: false, risco: 0.6, imposto: true, intervencao: true, texto: 'Pela lei de 1964, a greve é quase impossível de fazer dentro da regra. Quem para arrisca a intervenção no sindicato e a prisão.' };
    if (ano >= 1943) return { greveLegal: false, risco: 0.22, imposto: true, intervencao: true, texto: 'O sindicato é único por categoria e depende do reconhecimento do Ministério do Trabalho, que pode intervir. O imposto sindical sustenta o caixa. A greve é tolerada em alguns setores e reprimida em outros.' };
    return { greveLegal: false, risco: 0.35, imposto: false, intervencao: false, texto: 'Não há lei que organize os sindicatos: a associação vive da mensalidade dos sócios, e a greve é tratada como caso de polícia.' };
  }
  if (pais === 'DE' && ano >= 1933 && ano <= 1945) return { proibido: 'Os sindicatos livres foram dissolvidos em 1933.', greveLegal: false, risco: 1, imposto: false, intervencao: true, texto: '' };
  if (pais === 'JP' && ano < 1946) return { proibido: 'A lei sindical do Japão é de dezembro de 1945.', greveLegal: false, risco: 1, imposto: false, intervencao: true, texto: '' };
  if (pais === 'AR' && ano >= 1976 && ano <= 1983) return { greveLegal: false, risco: 0.6, imposto: false, intervencao: true, texto: 'Os sindicatos estão sob intervenção militar: a greve é proibida e quem a lidera corre risco de vida.' };
  if (pais === 'US' && ano < 1935) return { greveLegal: false, risco: 0.35, imposto: false, intervencao: false, texto: 'Não há lei que obrigue o patrão a negociar: o sindicato existe, e a greve é enfrentada com polícia e demissão.' };
  if (pais === 'GB' && ano < 1871) return { proibido: 'O sindicato só passa a ser legal com a lei de 1871.', greveLegal: false, risco: 1, imposto: false, intervencao: true, texto: '' };
  if (ano < 1950 && pais !== 'GB' && pais !== 'US') return { greveLegal: false, risco: 0.25, imposto: false, intervencao: false, texto: 'O sindicato existe, com pouca proteção da lei: a greve depende da tolerância de quem manda.' };
  return { greveLegal: true, risco: 0, imposto: false, intervencao: false, texto: 'O sindicato é livre e a greve é um direito. O caixa é o que os filiados pagam.' };
}

/** A categoria, pelo emprego. */
const CATEGORIA_DA_TRILHA: Record<string, string> = {
  industria: 'metalurgicos', tecnico_industrial: 'metalurgicos', eng_industrial: 'metalurgicos', mecanica: 'metalurgicos', seguranca_trabalho: 'metalurgicos', costura: 'texteis',
  comercio: 'comerciarios', vendas: 'comerciarios', atendimento: 'comerciarios', posto: 'comerciarios', financas: 'bancarios',
  educacao: 'professores', docencia_superior: 'professores', academia: 'professores', idiomas: 'professores', ensino_tecnico: 'professores', ensino_musica: 'professores', ensino_danca: 'professores',
  transporte: 'rodoviarios', logistica: 'rodoviarios', estrada: 'rodoviarios',
  construcao: 'construcao', marcenaria: 'construcao', hidraulica: 'construcao', eletrica: 'construcao', reparos: 'construcao', predial: 'construcao', manutencao: 'construcao',
  enfermagem: 'saude', medicina: 'saude', radiologia: 'saude', saude_publica: 'saude', fisioterapia: 'saude', nutricao: 'saude', farmacia: 'saude', odontologia: 'saude', psicologia: 'saude',
  publico: 'servidores', judiciario: 'servidores', fiscal: 'servidores', agro: 'rurais', campo: 'rurais', alimentacao: 'hoteis', confeitaria: 'hoteis',
  limpeza: 'asseio', vigilancia: 'vigilantes', ti: 'dados', dados: 'dados', comunicacao: 'jornalistas', administrativo: 'escritorios', contabil: 'escritorios',
  aviacao_cabine: 'aeronautas', aviacao_voo: 'aeronautas', trilhos: 'metroviarios', bar: 'hoteis'
};
export const NOME_CATEGORIA56: Record<string, string> = {
  metalurgicos: 'Sindicato dos Metalúrgicos', texteis: 'Sindicato dos Trabalhadores Têxteis', comerciarios: 'Sindicato dos Comerciários', bancarios: 'Sindicato dos Bancários',
  professores: 'Sindicato dos Professores', rodoviarios: 'Sindicato dos Rodoviários', construcao: 'Sindicato dos Trabalhadores da Construção Civil', saude: 'Sindicato dos Trabalhadores da Saúde',
  servidores: 'Sindicato dos Servidores Públicos', rurais: 'Sindicato dos Trabalhadores Rurais', hoteis: 'Sindicato dos Trabalhadores em Hotéis, Bares e Restaurantes',
  asseio: 'Sindicato dos Trabalhadores em Asseio e Conservação', vigilantes: 'Sindicato dos Vigilantes', dados: 'Sindicato dos Trabalhadores em Processamento de Dados',
  jornalistas: 'Sindicato dos Jornalistas', escritorios: 'Sindicato dos Empregados em Escritórios', geral: 'Sindicato dos Trabalhadores',
  aeronautas: 'Sindicato dos Aeronautas', metroviarios: 'Sindicato dos Metroviários e Ferroviários'
};
/** As categorias dos serviços essenciais (o aviso de greve é de 72 horas; antes de 1989, a greve era proibida por decreto). */
const ESSENCIAL = new Set(['saude', 'rodoviarios', 'servidores', 'vigilantes', 'aeronautas', 'metroviarios']);

/** A categoria do emprego de agora, ou o motivo de não haver sindicato para ele. */
export function categoriaDe56(v: Vida): { categoria?: string; motivo?: string } {
  const e = v.trabalho.atual;
  if (!e || e.formacaoAte) return { motivo: 'O sindicato é de quem tem emprego.' };
  const oc = ocupacaoOuNula(e.ocupacaoId);
  const ano = anoDe(v.t);
  const pais = paisDaVida(v);
  if (e.contrato === 'militar') return { motivo: 'Militar não pode se sindicalizar nem fazer greve.' };
  if (e.contrato === 'servidor') { if (pais === 'BR' && ano < 1988) return { motivo: 'O servidor público só ganha o direito de se sindicalizar com a Constituição de 1988.' }; }
  else if (e.contrato !== 'clt') return { motivo: 'O sindicato é de quem tem patrão e carteira: quem trabalha por conta, em estágio ou por mandato fica de fora.' };
  const cat = e.contrato === 'servidor' && !['professores', 'saude'].includes(CATEGORIA_DA_TRILHA[oc?.trilha ?? ''] ?? '') ? 'servidores' : CATEGORIA_DA_TRILHA[oc?.trilha ?? ''] ?? 'geral';
  if (cat === 'rurais' && pais === 'BR' && ano < 1963) return { motivo: 'O sindicato rural só é reconhecido a partir de 1963.' };
  return { categoria: cat };
}

/* ------------------------------------------------------------------ o estado */

export type CargoSind56 = 'filiado' | 'delegado' | 'diretor' | 'presidente' | 'federacao';
export const ORDEM_SIND56: CargoSind56[] = ['filiado', 'delegado', 'diretor', 'presidente', 'federacao'];
export const NOME_SIND56: Record<CargoSind56, [string, string]> = {
  filiado: ['filiado', 'filiada'], delegado: ['delegado de base', 'delegada de base'], diretor: ['diretor do sindicato', 'diretora do sindicato'],
  presidente: ['presidente do sindicato', 'presidente do sindicato'], federacao: ['presidente do sindicato e diretor da federação', 'presidente do sindicato e diretora da federação']
};
export const nomeSind56 = (v: Vida, c: CargoSind56) => NOME_SIND56[c][ge(v) === 'feminino' ? 1 : 0];

export type IdAla56 = 'situacao' | 'oposicao' | 'independentes';
export interface Ala56 { id: IdAla56; lider: string; genero: 'masculino' | 'feminino'; tamanho: number; apoio: number }
export const NOME_ALA56: Record<IdAla56, string> = { situacao: 'A situação', oposicao: 'A oposição', independentes: 'Os independentes' };

export type Etapa56 = 'pauta' | 'assembleia' | 'mesa' | 'greve' | 'fim';
export const ETAPAS56: { id: Etapa56; nome: string }[] = [{ id: 'pauta', nome: 'A pauta' }, { id: 'assembleia', nome: 'A assembleia' }, { id: 'mesa', nome: 'A mesa de negociação' }, { id: 'greve', nome: 'A greve' }, { id: 'fim', nome: 'O desfecho' }];
export interface Campanha56 {
  ano: number;
  etapa: Etapa56;
  /** O aumento real pedido e o oferecido (pontos percentuais acima da inflação). */
  pedido: number;
  oferta: number;
  /** Quanta gente foi à assembleia (0–100). */
  presenca: number;
  rodadas: number;
  semanas: number;
  resultado?: { reajuste: number; como: 'acordo' | 'dissidio' | 'derrota' | 'repressao' | 'prazo'; texto: string };
  passos: string[];
}
export interface Sind56 {
  /** O emprego a que a filiação pertence (trocar de categoria é filiar-se de novo). */
  chave: number;
  categoria: string;
  nome: string;
  desde: number;
  cargo: CargoSind56;
  cargoDesde: number;
  /** O fim do mandato da diretoria de agora (a eleição do sindicato é nesse ano). */
  eleicaoEm: number;
  mandatos: number;
  /** A chapa em que você está nesta eleição (e se é quem a encabeça). */
  chapa?: { ala: 'situacao' | 'oposicao'; cabeca: boolean };
  /** Quanto a categoria atende ao chamado do sindicato (0–100). */
  base: number;
  /** A parte da categoria que é filiada (0–100). */
  filiados: number;
  /** O caixa do sindicato, em meses de despesa. */
  caixa: number;
  patrao: { nome: string; relacao: number };
  alas: Ala56[];
  campanha?: Campanha56;
  historico: { ano: number; reajuste: number; como: string }[];
  /** A intervenção: até que ano a sede fica lacrada. */
  intervencaoAte?: number;
  /** O dirigente não pode ser demitido até este ano (inclusive). */
  estavelAte?: number;
  feitas: Record<string, number>;
  ano: number;
  casos: string[];
  vistos: Record<string, number>;
  seguir?: { id: string; ano: number }[];
  livro: { ano: number; texto: string }[];
}

const ala = (x: Sind56, id: IdAla56) => x.alas.find(a => a.id === id)!;
const acerta = (x: Sind56) => { const t = x.alas.reduce((s, a) => s + a.tamanho, 0) || 1; for (const a of x.alas) a.tamanho = Math.max(5, Math.round(a.tamanho * 100 / t)); };
const mexeAla = (x: Sind56, id: IdAla56, apoio: number, tamanho = 0) => { const a = ala(x, id); a.apoio = Math.round(clamp(a.apoio + apoio)); if (tamanho) { a.tamanho = Math.max(5, a.tamanho + tamanho); acerta(x); } };
const mais = (x: Sind56, k: 'base' | 'filiados', n: number) => { x[k] = Math.round(clamp(x[k] + n)); };
const dinheiroCx = (x: Sind56, n: number) => { x.caixa = Math.max(0, Math.round((x.caixa + n) * 10) / 10); };
const patrao = (x: Sind56, n: number) => { x.patrao.relacao = Math.round(clamp(x.patrao.relacao + n)); };

/** O estado do sindicato, se a pessoa é filiada no emprego de agora. */
export function sind56De(v: Vida): Sind56 | undefined {
  const x = v.sind56;
  const e = v.trabalho.atual;
  return x && e && x.chave === e.tInicio ? x : undefined;
}
export const dirigente56 = (x: Sind56 | undefined): boolean => !!x && ORDEM_SIND56.indexOf(x.cargo) >= 2;

export const palavraBase56 = (n: number) => (n >= 75 ? 'a categoria para quando o sindicato chama' : n >= 55 ? 'a categoria atende ao chamado' : n >= 38 ? 'a categoria ouve e desconfia' : n >= 20 ? 'pouca gente aparece' : 'o sindicato fala sozinho');
export const palavraPatrao56 = (n: number) => (n >= 70 ? 'conversa fácil (há quem chame de pelego)' : n >= 50 ? 'respeito dos dois lados' : n >= 30 ? 'relação tensa' : 'guerra aberta');
export const palavraCaixaSind56 = (n: number) => (n >= 8 ? 'cheio' : n >= 4 ? 'em ordem' : n >= 2 ? 'curto' : 'quase vazio');

/* ------------------------------------------------------------------ a mesa */

export interface CtxS56 { v: Vida; x: Sind56; ano: number; pais: string; regime: Regime56; nome: string; nome2: string; r: Rng }
type DitoS56 = string | ((c: CtxS56) => string);
export interface OpcaoS56 { id: string; nome: DitoS56; sobre: DitoS56; fazer: (c: CtxS56) => string }
export interface CasoS56 {
  id: string; de: CargoSind56; ate?: CargoSind56; desde?: number; fim?: number; br?: boolean; peso?: number; ela?: boolean;
  quando?: (c: CtxS56) => boolean;
  titulo: string; texto: (c: CtxS56) => string; opcoes: OpcaoS56[];
}
const op = (id: string, nome: DitoS56, sobre: DitoS56, fazer: (c: CtxS56) => string): OpcaoS56 => ({ id, nome, sobre, fazer });
const base = (c: CtxS56, n: number) => mais(c.x, 'base', n);
const fil = (c: CtxS56, n: number) => mais(c.x, 'filiados', n);
const cx = (c: CtxS56, n: number) => dinheiroCx(c.x, n);
const pat = (c: CtxS56, n: number) => patrao(c.x, n);
const sit = (c: CtxS56, n: number, t = 0) => mexeAla(c.x, 'situacao', n, t);
const opo = (c: CtxS56, n: number, t = 0) => mexeAla(c.x, 'oposicao', n, t);
const ind = (c: CtxS56, n: number, t = 0) => mexeAla(c.x, 'independentes', n, t);
const cabeca = (c: CtxS56, n: number) => abalar(c.v, 'o sindicato', -Math.round(n / 2), n);
const alma = (c: CtxS56, n: number) => abalar(c.v, 'a consciência', n, n < 0 ? -n : 0);
const seguir = (c: CtxS56, id: string, anos = 1) => { (c.x.seguir ??= []).push({ id, ano: c.ano + anos }); };
const emprego = (c: CtxS56, clima: number) => { const e = c.v.trabalho.atual; if (e) e.clima = Math.round(clamp((e.clima ?? 50) + clima)); };
const lider = (c: CtxS56, id: IdAla56) => ala(c.x, id).lider;

export const CASOS_SIND56: CasoS56[] = [
  /* --- de quem é da base --- */
  { id: 's_assembleia_vazia', de: 'filiado', ate: 'delegado', titulo: 'A assembleia das dezoito pessoas',
    texto: () => 'A assembleia da campanha salarial foi marcada para as 18h, na sede, do outro lado da cidade. Foram dezoito pessoas. A diretoria aprovou a pauta em dez minutos.',
    opcoes: [
      op('falar', 'Pedir a palavra: assembleia tem que ser na porta da empresa', 'A diretoria anota quem reclama. A base também.', c => { base(c, 3); sit(c, -6); opo(c, 6); ind(c, 5); return 'Você falou três minutos. Na saída, quatro pessoas vieram pedir o seu telefone.'; }),
      op('calar', 'Votar e ir para casa', 'É assim há anos.', c => { sit(c, 2); return 'A pauta passou por dezoito a zero.'; })
    ] },
  { id: 's_colega_demitido', de: 'filiado', ate: 'diretor', titulo: 'O colega mandado embora',
    texto: c => `${c.nome} foi demitido um dia depois de reclamar do banheiro interditado há um mês. Não era filiado. Vem te procurar na saída: "o sindicato faz alguma coisa por mim?"`,
    opcoes: [
      op('levar', 'Levar o caso ao jurídico do sindicato', 'Dá trabalho, e ele nem é sócio.', c => { base(c, 5); fil(c, 2); pat(c, -4); emprego(c, -4); if (c.r.chance(0.5)) return 'O sindicato entrou com a ação. Ele foi reintegrado em quatro meses, e filiou o setor inteiro.'; return 'O sindicato entrou com a ação. Ele recebeu os direitos e não voltou. O setor inteiro soube quem ajudou.'; }),
      op('socio', 'Dizer que o sindicato atende quem é sócio', 'A regra da casa.', c => { base(c, -4); return 'Ele agradeceu com a cabeça e foi embora. No refeitório, a história correu ao contrário.'; })
    ] },
  { id: 's_acidente', de: 'filiado', titulo: 'O acidente',
    texto: c => `${c.nome}, ${c.r.int(22, 45)} anos, perdeu a mão numa máquina que estava com a proteção retirada "para render mais". A empresa quer registrar como descuido do operador.`,
    opcoes: [
      op('denunciar', 'Fotografar a máquina e levar à fiscalização', 'A empresa vai saber quem foi.', c => { base(c, 8); pat(c, -10); emprego(c, -8); alma(c, 5); return 'A fiscalização interditou a linha por três dias. A proteção voltou para todas as máquinas. O seu chefe parou de te dar bom-dia.'; }),
      op('comissao', 'Levar à comissão de prevenção de acidentes', 'O caminho de dentro.', c => { base(c, 2); if (c.r.chance(0.5)) return 'A comissão registrou o acidente como falha da empresa. A proteção voltou em um mês.'; alma(c, -4); return 'A ata registrou "ato inseguro do operador". Ele assinou com a outra mão.'; })
    ] },
  { id: 's_hora_extra', de: 'delegado', ate: 'diretor', titulo: 'A hora que não aparece no holerite',
    texto: () => 'O setor inteiro fica quarenta minutos a mais todo dia "para fechar o turno". Não aparece no cartão de ponto nem no pagamento. Todo mundo sabe; ninguém quer ser o primeiro a falar.',
    opcoes: [
      op('lista', 'Passar uma lista com os horários reais, assinada por todos', 'Ninguém fica sozinho.', c => { base(c, 7); pat(c, -6); emprego(c, -5); if (c.r.chance(0.6)) { fil(c, 4); return 'Quarenta e uma assinaturas. A empresa pagou seis meses de atrasados para não ir à Justiça.'; } return 'Assinaram vinte e duas pessoas. A empresa passou a apitar a saída no horário, e cortou o lanche.'; }),
      op('sozinho', 'Reclamar você, em nome do setor', 'Mais rápido. O alvo é um só.', c => { base(c, 3); emprego(c, -10); return 'O gerente ouviu, anotou e mudou a sua escala para o pior turno.'; })
    ] },
  { id: 's_proposta_patrao', de: 'delegado', titulo: 'A sala do gerente',
    texto: c => `${c.x.patrao.nome}, da empresa, te chama para um café: há uma vaga de encarregado, com o dobro do salário. "Gente como você faz falta do lado de cá."`,
    opcoes: [
      op('recusar', 'Agradecer e recusar', 'O setor fica sabendo, de um jeito ou de outro.', c => { base(c, 6); opo(c, 3); ind(c, 3); alma(c, 4); return 'Você voltou para a linha. A história do café chegou antes de você, e chegou bem.'; }),
      op('aceitar', 'Aceitar', 'Dinheiro é dinheiro. O sindicato acaba aqui.', c => { const e = c.v.trabalho.atual!; e.salario = Math.round(e.salario * 1.5 / 10) * 10; e.clima = Math.round(clamp((e.clima ?? 50) + 15)); alma(c, -8); sair(c.v, c.x, 'Você aceitou a vaga de encarregado e entregou a carteirinha do sindicato.'); return 'Você passou para o lado de lá do vidro. No refeitório, a sua mesa de sempre ficou vazia.'; })
    ] },
  { id: 's_assedio', de: 'delegado', ela: true, titulo: 'O encarregado',
    texto: c => `${c.nome}, da embalagem, conta que o encarregado do turno da noite escolhe quem faz hora extra pelo "jeito" com ele. Três já pediram demissão. Ela tem medo de ser a próxima.`,
    opcoes: [
      op('denuncia', 'Levar as três histórias, por escrito, à empresa e ao sindicato', 'Com nome e data, não dá para engavetar.', c => { base(c, 7); fil(c, 3); pat(c, -4); alma(c, 5); return 'O encarregado foi transferido e, dois meses depois, demitido. As mulheres do turno da noite passaram a ir às assembleias.'; }),
      op('falar', 'Falar com o encarregado, de homem para homem', 'Sem papel.', c => { if (c.r.chance(0.6)) { alma(c, -5); base(c, -3); return 'Ele riu, disse que era brincadeira, e ela foi dispensada no fim do mês.'; } return 'Ele parou. Com ela.'; })
    ] },
  /* --- da diretoria --- */
  { id: 's_contas', de: 'diretor', titulo: 'As contas do sindicato',
    texto: c => `${lider(c, 'oposicao')}, da oposição, distribuiu um panfleto: a diretoria gastou em "viagens e representação" o equivalente a quatro meses de mensalidade. O número é verdadeiro.`,
    opcoes: [
      op('abrir', 'Abrir os livros numa assembleia', 'Vai doer. Depois, ninguém pode dizer que esconderam.', c => { ind(c, 10); opo(c, 4); sit(c, -8); base(c, 4); return 'Três horas de assembleia, nota por nota. Duas viagens não tinham explicação; o tesoureiro devolveu o dinheiro e saiu.'; }),
      op('atacar', 'Responder que é campanha da oposição', 'A turma fecha. O número continua no panfleto.', c => { sit(c, 6); ind(c, -8); base(c, -4); return 'O boletim do sindicato chamou o panfleto de calúnia. Ninguém desmentiu o número.'; })
    ] },
  { id: 's_demissao_massa', de: 'diretor', titulo: 'A lista de cortes',
    texto: c => `A empresa anunciou ${c.r.int(180, 600)} demissões até o fim do mês. Oferece ao sindicato uma saída: reduzir a jornada e o salário de todos em 15% por um ano, sem demitir ninguém.`,
    opcoes: [
      op('acordo', 'Levar a redução à assembleia e defender', 'Todos perdem um pouco. Ninguém perde tudo.', c => { base(c, -3); pat(c, 6); ind(c, 4); opo(c, -6); if (c.r.chance(0.65)) { alma(c, 4); return 'A assembleia aprovou chorando. Um ano depois, a jornada voltou ao normal com todo mundo dentro.'; } base(c, -8); return 'A assembleia aprovou. Seis meses depois, a empresa demitiu metade da lista do mesmo jeito.'; }),
      op('greve', 'Parar a fábrica contra as demissões', 'Tudo ou nada.', c => { pat(c, -14); cx(c, -1.5); if (c.r.chance(0.35 + c.x.base / 250)) { base(c, 10); return 'Onze dias parados. A empresa reduziu a lista a um terço e pagou um plano de saída voluntária.'; } base(c, -8); return 'A greve durou seis dias e rachou. As demissões saíram todas, e mais as dos grevistas.'; }),
      op('negociar', 'Negociar as condições da saída', 'As demissões acontecem. Com indenização maior.', c => { pat(c, 3); base(c, -2); return 'Seis salários a mais para cada demitido e um ano de plano de saúde. Não era o que ninguém queria.'; })
    ] },
  { id: 's_plr', de: 'diretor', desde: 2001, br: true, titulo: 'A participação nos lucros',
    texto: () => 'A empresa propõe trocar parte do aumento por participação nos lucros: um valor maior agora, que não entra no salário, nem nas férias, nem na aposentadoria.',
    opcoes: [
      op('aceitar', 'Aceitar: dinheiro na mão em dezembro', 'A categoria gosta. O salário fica onde está.', c => { base(c, 5); pat(c, 5); opo(c, -5); return 'O pagamento saiu em dezembro e todo mundo comprou alguma coisa. Na aposentadoria, ninguém vai ver esse dinheiro.'; }),
      op('salario', 'Insistir no aumento do salário', 'Menos agora. Mais para sempre.', c => { pat(c, -5); opo(c, 4); if (c.r.chance(0.5)) { base(c, 3); return 'Saiu metade de cada: um pouco no salário, um pouco nos lucros.'; } base(c, -4); return 'A empresa não cedeu, e a fábrica vizinha recebeu o valor cheio. A cobrança veio em cima de você.'; })
    ] },
  { id: 's_banco_horas', de: 'diretor', desde: 1998, br: true, titulo: 'O banco de horas',
    texto: () => 'A empresa quer o banco de horas: a hora extra de hoje vira folga quando a produção cair, em vez de pagamento. Só vale com a assinatura do sindicato.',
    opcoes: [
      op('assinar', 'Assinar, com limite de horas e folga escolhida pelo trabalhador', 'Flexível para os dois lados, no papel.', c => { pat(c, 6); base(c, -2); return 'O banco de horas entrou com teto de duas horas por dia. As folgas, na prática, quem escolhe é o gerente.'; }),
      op('recusar', 'Não assinar', 'Hora extra se paga.', c => { pat(c, -6); base(c, 4); opo(c, 3); return 'Sem assinatura, sem banco. A empresa passou a contratar temporários nos picos.'; })
    ] },
  { id: 's_terceirizacao', de: 'diretor', desde: 1994, titulo: 'A empresa dentro da empresa',
    texto: () => 'A manutenção e o almoxarifado vão passar para uma prestadora. Os mesmos trabalhadores, no mesmo galpão, com dois terços do salário e outro sindicato.',
    opcoes: [
      op('brigar', 'Brigar pela mesma convenção para quem trabalha no galpão', 'Difícil. Se der, vale para sempre.', c => { pat(c, -8); cabeca(c, 5); if (c.r.chance(0.4)) { base(c, 8); fil(c, 5); return 'A Justiça mandou aplicar o mesmo piso. A prestadora desistiu do contrato.'; } base(c, 2); return 'A ação andou quatro anos e perdeu. Os terceirizados almoçam em outro horário.'; }),
      op('aceitar', 'Negociar a transição', 'Ninguém é demitido agora.', c => { pat(c, 4); base(c, -5); fil(c, -4); return 'Ninguém foi demitido: foram todos "transferidos". O sindicato perdeu duzentos sócios numa assinatura.'; })
    ] },
  { id: 's_automacao', de: 'diretor', desde: 1985, titulo: 'As máquinas novas',
    texto: c => `Chegaram ${c.ano >= 2015 ? 'os robôs e o sistema que decide a escala' : 'as máquinas de comando numérico'}. Cada uma faz o trabalho de seis. A empresa garante que "ninguém será demitido por causa disso".`,
    opcoes: [
      op('requalificar', 'Exigir por escrito: curso pago e vaga para quem operar as novas', 'A promessa vira cláusula.', c => { pat(c, -3); base(c, 5); if (c.r.chance(0.6)) return 'A cláusula entrou no acordo. Metade do setor fez o curso; os mais velhos preferiram o plano de saída.'; return 'A empresa assinou e cumpriu pela metade.'; }),
      op('confiar', 'Aceitar a palavra da empresa', 'Sem atrito.', c => { pat(c, 5); if (c.r.chance(0.6)) { base(c, -8); return 'Em dezoito meses, um terço do setor tinha saído, "por outros motivos".'; } return 'Desta vez, cumpriram.'; })
    ] },
  { id: 's_fundo_greve', de: 'diretor', titulo: 'O fundo de greve',
    texto: () => 'O caixa está bom este ano. A tesouraria propõe reformar a colônia de férias. A oposição quer guardar o dinheiro num fundo de greve.',
    opcoes: [
      op('fundo', 'Guardar para a greve', 'Ninguém tira foto de dinheiro guardado.', c => { cx(c, 2); opo(c, 5); sit(c, -3); return 'O dinheiro foi para uma conta separada. Na campanha seguinte, a empresa soube que o sindicato aguentava um mês parado.'; }),
      op('colonia', 'Reformar a colônia', 'Os sócios e as famílias usam todo verão.', c => { cx(c, -1); fil(c, 6); sit(c, 4); opo(c, -4); return 'A colônia reabriu com piscina. A fila de reserva para janeiro dobrou o quarteirão.'; })
    ] },
  { id: 's_infiltrado', de: 'diretor', fim: 1984, br: true, desde: 1964, titulo: 'O homem novo na assembleia',
    texto: c => `Um sujeito que ninguém conhece vem a todas as assembleias, senta no fundo e anota. ${lider(c, 'oposicao')} jura que é da polícia política.`,
    opcoes: [
      op('expulsar', 'Pedir que ele se identifique e saia', 'Se for mesmo, eles sabem que você sabe.', c => { base(c, 4); cabeca(c, 6); if (c.r.chance(0.4)) { seguir(c, 's_depoimento', 1); return 'Ele saiu sem dizer nada. Na semana seguinte, chegou uma intimação no seu nome.'; } return 'Ele mostrou a carteira de trabalho: era da fábrica vizinha, tímido, e nunca mais voltou.'; }),
      op('cuidado', 'Deixar, e cuidar do que se diz', 'A assembleia fica menor por dentro.', c => { base(c, -3); return 'As assembleias passaram a decidir pouco. O que importava era combinado no ponto de ônibus.'; })
    ] },
  { id: 's_depoimento', de: 'diretor', peso: 0, titulo: 'A intimação',
    texto: c => `Você foi ${flex(ge(c.v), 'chamado', 'chamada', 'chamade')}` + ' a "prestar esclarecimentos". Seis horas numa sala, as mesmas perguntas: quem escreve o boletim, quem fala nas assembleias, quem paga.',
    opcoes: [
      op('nada', 'Não dar nome nenhum', 'Eles podem segurar você mais tempo.', c => { alma(c, 6); abalar(c.v, 'o interrogatório', -6, 12); base(c, 6); if (c.r.chance(0.3)) { abalar(c.v, 'os dias preso', -10, 10); return 'Você ficou nove dias. Saiu sem ter dito um nome. A fábrica inteira soube.'; } return 'Soltaram você à noite. Você foi a pé para casa, olhando para trás.'; }),
      op('pouco', 'Dar os nomes que eles já têm', 'Nada que não soubessem. Você acha.', c => { alma(c, -8); return 'Você falou de quem já estava no boletim. Um deles foi chamado na semana seguinte.'; })
    ] },
  { id: 's_eleicao_fraude', de: 'diretor', titulo: 'A urna',
    texto: c => `Véspera da eleição do sindicato. ${lider(c, 'situacao')} mostra a lista de votantes: "tem trezentos aposentados aí que votam com a gente, se alguém levar a cédula até eles. Preenchida."`,
    opcoes: [
      op('recusar', 'Recusar', 'A eleição fica mais apertada.', c => { sit(c, -6); ind(c, 5); alma(c, 4); return 'As cédulas foram levadas em branco, com um fiscal de cada chapa.'; }),
      op('fechar_olho', 'Não perguntar como as cédulas voltam', 'Ganha-se. Enquanto ninguém provar.', c => { sit(c, 6); alma(c, -6); mexeAla(c.x, 'situacao', 0, 8); if (c.r.chance(0.3)) { ind(c, -12); base(c, -8); seguir(c, 's_eleicao_anulada', 1); return 'A oposição filmou um diretor preenchendo cédulas num bar. Foi à Justiça.'; } return 'A situação ganhou com folga. A oposição não conseguiu provar nada.'; })
    ] },
  { id: 's_eleicao_anulada', de: 'diretor', peso: 0, titulo: 'A eleição anulada',
    texto: () => 'A Justiça anulou a eleição do sindicato e nomeou uma junta para organizar outra em noventa dias.',
    opcoes: [
      op('limpa', 'Defender uma eleição limpa, com urna fiscalizada', 'Pode perder. Fica de pé.', c => { ind(c, 8); base(c, 4); c.x.eleicaoEm = c.ano; return 'A eleição nova teve fila na porta. O resultado, ninguém contestou.'; }),
      op('recorrer', 'Recorrer até onde der', 'Ganhar tempo no cargo.', c => { base(c, -6); ind(c, -6); cx(c, -1); return 'Os recursos seguraram a diretoria por um ano. O sindicato passou esse ano falando de si mesmo.'; })
    ] },
  { id: 's_imprensa', de: 'diretor', titulo: 'O microfone',
    texto: () => 'A TV quer você ao vivo, no jornal do meio-dia, para explicar por que os ônibus, as máquinas ou os guichês podem parar na semana que vem.',
    opcoes: [
      op('ir', 'Ir e falar para quem está em casa', 'A cidade passa a conhecer a sua cara.', c => { if (c.r.chance(0.65)) { base(c, 6); c.v.fatos.sindicalista_tv56 = c.v.t; return 'Você falou do preço do aluguel e do valor do vale. O apresentador concordou no ar.'; } base(c, -3); pat(c, -3); return 'Você se enrolou numa pergunta sobre o prejuízo da população. O corte que foi ao ar foi esse.'; }),
      op('nota', 'Mandar uma nota', 'Sem risco. Sem rosto.', () => 'Leram dois parágrafos da nota, com a foto da fachada do sindicato.')
    ] },
  { id: 's_partido', de: 'presidente', quando: c => c.x.base >= 60, titulo: 'O convite do partido',
    texto: () => 'Um partido quer você candidato a vereador: "quem para uma categoria, enche uma urna". A lei manda se afastar da direção do sindicato durante a campanha.',
    opcoes: [
      op('nao', 'Recusar: sindicato não é escada', 'A categoria ouve isso com gosto.', c => { base(c, 5); ind(c, 4); return 'Você disse não numa assembleia, e foi aplaudido.'; }),
      op('pensar', 'Deixar a porta aberta', 'O seu nome passa a circular fora da categoria.', c => { c.v.fatos.sindicalista_cotado56 = c.v.t; opo(c, -5); base(c, -2); return 'Você não disse sim. O partido passou a te convidar para todo palanque, e a oposição passou a dizer que você já foi.'; })
    ] },
  { id: 's_central', de: 'presidente', desde: 1983, br: true, titulo: 'A greve geral',
    texto: () => 'A central convocou greve geral de um dia contra a política econômica do governo. A sua categoria não tem nada a ganhar na data-base com isso, e tem um dia de salário a perder.',
    opcoes: [
      op('aderir', 'Parar junto', 'A categoria entra no mapa. Custa um dia.', c => { pat(c, -5); opo(c, 4); if (c.r.chance(0.3 + c.x.base / 200)) { base(c, 5); return 'A adesão foi quase total. A foto da sua porta vazia saiu no jornal nacional.'; } base(c, -5); return 'Metade entrou para trabalhar. A empresa descontou o dia de quem parou.'; }),
      op('fora', 'Ficar fora: "a nossa briga é a data-base"', 'A central anota.', c => { pat(c, 3); opo(c, -4); sit(c, 3); return 'A categoria trabalhou. Na plenária da central, você ouviu a palavra "corporativista" três vezes.'; })
    ] },
  { id: 's_homologacao', de: 'diretor', desde: 2018, br: true, titulo: 'O balcão vazio',
    texto: () => 'Desde a reforma, a demissão não precisa mais ser conferida no sindicato, e a contribuição não é mais obrigatória. A arrecadação caiu a um décimo. O balcão de atendimento, que já teve oito pessoas, tem duas.',
    opcoes: [
      op('filiar', 'Sair da sede: filiação de porta em porta, setor por setor', 'Trabalho de formiga. Único jeito.', c => { fil(c, 8); base(c, 4); cabeca(c, 6); return 'Seis meses de madrugada na porta das empresas. Entraram novecentos sócios novos; faltam muitos.'; }),
      op('cortar', 'Vender a colônia de férias e cortar o jurídico', 'O caixa fecha. O sindicato encolhe.', c => { cx(c, 3); fil(c, -6); base(c, -4); return 'A colônia foi vendida. O jurídico atende às terças.'; }),
      op('taxa', 'Aprovar em assembleia uma contribuição de todos, com direito de recusa', 'A assembleia decide; a Justiça pode discutir.', c => { if (c.ano >= 2023 || c.r.chance(0.35)) { cx(c, 2); base(c, -2); return 'A contribuição foi aprovada em assembleia. Um em cada cinco mandou a carta de recusa; o resto sustentou a casa.'; } cx(c, -0.5); return 'A empresa não descontou e a Justiça deu razão a ela. O sindicato pagou as custas.'; })
    ] },
  { id: 's_aplicativo', de: 'diretor', desde: 2016, titulo: 'Os que não têm patrão',
    texto: () => 'Metade dos mais jovens da categoria agora trabalha por aplicativo, "por conta": sem carteira, sem data-base, sem sindicato. Um grupo deles procurou a sede depois de um colega morrer num acidente sem seguro.',
    opcoes: [
      op('abrir', 'Abrir o sindicato para eles, mesmo sem carteira', 'A lei não reconhece. Eles, sim.', c => { base(c, 6); fil(c, 4); sit(c, -3); cabeca(c, 4); return 'A primeira paralisação dos entregadores saiu da sua sede. A empresa do aplicativo não tem endereço na cidade para receber a pauta.'; }),
      op('categoria', 'Dizer que o sindicato representa quem é da categoria', 'É o que o estatuto diz.', c => { base(c, -4); return 'Eles fundaram uma associação num grupo de mensagens. Em dois anos, tinha mais gente do que o sindicato.'; })
    ] },
  { id: 's_pandemia', de: 'diretor', desde: 2020, fim: 2021, titulo: 'A fábrica na pandemia',
    texto: c => `${c.pais === 'BR' ? 'Uma medida do governo permite reduzir jornada e salário por acordo individual, direto com cada trabalhador.' : 'O governo permite reduzir jornada e salário enquanto durar a emergência.'} A empresa quer começar na segunda-feira. E quer a linha rodando, com todo mundo junto no refeitório.`,
    opcoes: [
      op('coletivo', 'Exigir acordo coletivo: redução, sim, com garantia de emprego e protocolo de saúde', 'Atrasa uma semana. Protege todo mundo.', c => { base(c, 7); pat(c, -4); if (c.r.chance(0.6)) return 'O acordo saiu em seis dias: redução de 25%, emprego garantido pelo dobro do tempo, refeitório em três turnos.'; return 'A empresa fechou os acordos um por um, por telefone, antes da assembleia acontecer.'; }),
      op('deixar', 'Deixar cada um assinar o seu', 'Ninguém fica sem salário esta semana.', c => { base(c, -6); fil(c, -3); return 'Cada um assinou sozinho, no celular. Três do setor de pintura foram internados no mesmo mês.'; })
    ] },
  { id: 's_trabalho_escravo', de: 'diretor', quando: c => c.x.categoria === 'rurais' || c.x.categoria === 'construcao' || c.x.categoria === 'texteis', titulo: 'O alojamento',
    texto: c => `Um trabalhador fugiu de ${c.x.categoria === 'rurais' ? 'uma fazenda' : c.x.categoria === 'texteis' ? 'uma oficina de costura' : 'um alojamento de obra'} e veio à sede: quarenta pessoas dormindo no chão, documentos retidos, dívida na cantina maior que o salário.`,
    opcoes: [
      op('fiscalizacao', 'Chamar a fiscalização e ir junto', 'Leva dias. Tira todo mundo de lá.', c => { base(c, 6); alma(c, 8); cabeca(c, 5); return 'A fiscalização resgatou trinta e oito pessoas. O sindicato pagou as passagens de volta para casa antes de a indenização sair.'; }),
      op('negociar', 'Procurar o dono e negociar a saída deles', 'Mais rápido. Ele não responde por nada.', c => { alma(c, -3); return 'Ele soltou todos em dois dias, com o salário do mês. No ano seguinte, tinha outros quarenta no mesmo lugar.'; })
    ] },
  { id: 's_pelego', de: 'presidente', quando: c => c.x.patrao.relacao >= 68, titulo: 'A palavra no muro',
    texto: () => 'Picharam o muro da sede: PELEGO. A sua relação com a empresa nunca foi tão boa, e as últimas três campanhas fecharam sem greve e sem ganho real.',
    opcoes: [
      op('mudar', 'Endurecer a próxima campanha', 'A empresa vai estranhar.', c => { pat(c, -12); opo(c, 5); base(c, 4); return 'Você mandou pintar o muro e subiu a pauta. O diretor da empresa ligou perguntando o que tinha acontecido.'; }),
      op('ignorar', 'Mandar pintar o muro', 'Quem negocia apanha de todo lado.', c => { base(c, -6); opo(c, -6, 6); return 'O muro amanheceu pichado de novo, desta vez com o seu nome.'; })
    ] },
  { id: 's_cansaco', de: 'diretor', quando: c => c.v.mente.estresse >= 60, titulo: 'A sede às onze da noite',
    texto: () => 'É a quarta noite da semana na sede. Em casa, já pararam de esperar para jantar. Faz um ano que você não tira um domingo inteiro.',
    opcoes: [
      op('dividir', 'Dividir as tarefas com a diretoria e tirar os domingos', 'Algumas coisas vão sair piores do que você faria.', c => { abalar(c.v, 'os domingos de volta', 8, -14); sit(c, 3); return 'A primeira assembleia sem você na mesa foi uma bagunça. A segunda, menos.'; }),
      op('seguir', 'Seguir', 'A campanha não espera.', c => { cabeca(c, 10); return 'Você seguiu. Em casa, o prato ficou no micro-ondas.'; })
    ] },
  { id: 's_jovens', de: 'delegado', desde: 1995, titulo: 'A turma nova',
    texto: () => 'Os contratados dos últimos anos não se filiam. "Sindicato é coisa do meu pai", disse um deles, sem maldade. Eles reclamam das mesmas coisas, em grupos de mensagem que você não vê.',
    opcoes: [
      op('ouvir', 'Sentar com eles e perguntar o que querem', 'Pode ser que não queiram o que o sindicato oferece.', c => { base(c, 5); fil(c, 4); ind(c, 3, 3); return 'Queriam escala previsível e folga no aniversário. Entrou na pauta. Onze se filiaram no mesmo mês.'; }),
      op('cobrar', 'Explicar que o que eles têm foi conquistado em greve', 'Verdade. Soa como sermão.', c => { base(c, -2); return 'Ouviram com educação e voltaram para o celular.'; })
    ] }
];
const casoS = (id: string) => CASOS_SIND56.find(c => c.id === id);
const dito = (s: DitoS56, c: CtxS56) => (typeof s === 'function' ? s(c) : s);
const ctxDe = (v: Vida, x: Sind56, id: string): CtxS56 => {
  const ano = anoDe(v.t); const pais = paisDaVida(v); const ela = casoS(id)?.ela;
  return { v, x, ano, pais, regime: regimeSindical56(pais, ano), nome: nome42(v, `sind56_${id}_${ano}`, 35, ela ? 'feminino' : 'masculino'), nome2: nome42(v, `sind56_${id}_${ano}_b`, 40), r: rngDe(v.id, 'sind56', id, ano) };
};
export interface CasoVisivelS56 { titulo: string; texto: string; opcoes: { id: string; nome: string; sobre: string }[] }
export function casoVisivelSind56(v: Vida, id: string): CasoVisivelS56 | undefined {
  const x = v.sind56; const c = casoS(id);
  if (!x || !c) return undefined;
  const ctx = ctxDe(v, x, id);
  return { titulo: c.titulo, texto: c.texto(ctx), opcoes: c.opcoes.map(o => ({ id: o.id, nome: dito(o.nome, ctx), sobre: dito(o.sobre, ctx) })) };
}
const cabeS = (c: CasoS56, x: Sind56, ano: number, pais: string) => {
  const i = ORDEM_SIND56.indexOf(x.cargo);
  return i >= ORDEM_SIND56.indexOf(c.de) && (!c.ate || i <= ORDEM_SIND56.indexOf(c.ate)) && (c.desde === undefined || ano >= c.desde) && (c.fim === undefined || ano <= c.fim) && (!c.br || pais === 'BR');
};

/** Os casos do ano: um para quem é da base, dois para a diretoria; nada volta antes de oito anos. */
export function montarAnoSind56(v: Vida, x: Sind56): void {
  const ano = anoDe(v.t);
  if (x.ano === ano) return;
  if (x.casos.length) x.base = Math.round(clamp(x.base - 2 * x.casos.length));
  x.ano = ano; x.casos = [];
  if (x.intervencaoAte !== undefined && ano <= x.intervencaoAte) return;
  const pais = paisDaVida(v);
  const r = rngDe(v.id, 'sind56_ano', ano);
  const voltam = (x.seguir ?? []).filter(s => s.ano <= ano).map(s => s.id);
  x.seguir = (x.seguir ?? []).filter(s => s.ano > ano);
  for (const id of voltam) if (x.casos.length < 2 && casoS(id)) x.casos.push(id);
  const elegiveis = CASOS_SIND56.filter(c => (c.peso ?? 1) > 0 && cabeS(c, x, ano, pais) && (x.vistos[c.id] === undefined || ano - x.vistos[c.id] >= 8) && !x.casos.includes(c.id) && (!c.quando || c.quando(ctxDe(v, x, c.id))));
  const n = dirigente56(x) ? 2 : 1;
  while (x.casos.length < n && elegiveis.length) {
    const c = r.weighted(elegiveis, y => (y.peso ?? 1) * (y.fim !== undefined ? 1.8 : 1));
    if (!c) break;
    elegiveis.splice(elegiveis.indexOf(c), 1);
    x.casos.push(c.id);
  }
}

/* ------------------------------------------------------------------ entrar, subir, sair */

/** O que falta para o degrau (vazio: pode). */
export function faltaParaSind56(v: Vida, x: Sind56, a: CargoSind56): string[] {
  const falta: string[] = [];
  const ano = anoDe(v.t);
  const e = v.trabalho.atual!;
  const naCategoria = Math.floor((v.t - e.tInicio) / 12);
  if (x.intervencaoAte !== undefined && ano <= x.intervencaoAte) return [`o sindicato sair da intervenção, em ${x.intervencaoAte + 1}`];
  if (a === 'delegado') { if (ano - x.desde < 1) falta.push('um ano de filiação'); }
  if (a === 'diretor' || a === 'presidente') {
    if (naCategoria < 2) falta.push(`${2 - naCategoria === 1 ? 'mais um ano' : 'mais dois anos'} na categoria (a lei pede dois)`);
    if (ano - x.desde < 1) falta.push('um ano de filiação (a lei pede seis meses)');
    if (ano < x.eleicaoEm) falta.push(`a eleição do sindicato, em ${x.eleicaoEm}`);
  }
  if (a === 'diretor' && ORDEM_SIND56.indexOf(x.cargo) < 1) falta.push('ter sido delegado de base');
  if (a === 'presidente' && ORDEM_SIND56.indexOf(x.cargo) < 2) falta.push('um mandato na diretoria');
  if (a === 'federacao') {
    if (x.cargo !== 'presidente') falta.push('presidir o sindicato');
    if (x.mandatos < 2) falta.push('dois mandatos de presidente');
    if (x.base < 60) falta.push('uma categoria que atenda ao chamado');
  }
  return falta;
}

function sair(v: Vida, x: Sind56, texto: string): void {
  x.livro.unshift({ ano: anoDe(v.t), texto });
  escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho' });
  if (v.sind56 === x) { (v.passado56 ??= {}).sindicato = { nome: x.nome, cargo: x.cargo, de: x.desde, ate: anoDe(v.t), mandatos: x.mandatos, greves: x.historico.filter(h => h.como !== 'acordo' && h.como !== 'prazo').length }; v.sind56 = undefined; }
}
function assumirSind(v: Vida, x: Sind56, c: CargoSind56): void {
  const ano = anoDe(v.t);
  x.cargo = c; x.cargoDesde = ano;
  if (ORDEM_SIND56.indexOf(c) >= 2) x.estavelAte = x.eleicaoEm + 1;
}

/** A força de cada chapa na eleição do sindicato (a situação e a oposição; os independentes se dividem). */
export function forcaDasChapas56(x: Sind56): { situacao: number; oposicao: number } {
  const s = ala(x, 'situacao'), o = ala(x, 'oposicao'), i = ala(x, 'independentes');
  // Os independentes vão com quem entregou: reajustes ganhos puxam para a situação; o caixa vazio e a base fraca, para a oposição.
  const ganhos = x.historico.slice(-3).reduce((t, h) => t + h.reajuste, 0);
  const paraSituacao = clamp(0.5 + ganhos / 30 + (x.caixa - 4) / 30 + (x.base - 50) / 200, 0.15, 0.85);
  return { situacao: s.tamanho + i.tamanho * paraSituacao, oposicao: o.tamanho + i.tamanho * (1 - paraSituacao) };
}

function eleicaoDoSindicato(v: Vida, x: Sind56): void {
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'sind56_urna', ano);
  const f = forcaDasChapas56(x);
  // Quem encabeça uma chapa pesa com o próprio nome: o apoio das alas a você.
  const meu = x.chapa ? (ala(x, x.chapa.ala).apoio - 50) / 5 + (ala(x, 'independentes').apoio - 50) / 6 + (x.chapa.cabeca ? (x.base - 50) / 8 : 0) : 0;
  const votoSit = clamp(Math.round(f.situacao + (x.chapa?.ala === 'situacao' ? meu : x.chapa ? -meu : 0) + (r.next() - 0.5) * 14), 8, 92);
  const venceu: 'situacao' | 'oposicao' = votoSit >= 50 ? 'situacao' : 'oposicao';
  const placar = `${venceu === 'situacao' ? votoSit : 100 - votoSit}% para ${venceu === 'situacao' ? 'a chapa da situação' : 'a chapa da oposição'}`;
  x.eleicaoEm = ano + 3;
  if (venceu === 'oposicao') {
    // A oposição vira situação: as alas trocam de lugar.
    const s = ala(x, 'situacao'), o = ala(x, 'oposicao');
    [s.lider, o.lider] = [o.lider, s.lider]; [s.genero, o.genero] = [o.genero, s.genero]; [s.tamanho, o.tamanho] = [o.tamanho, s.tamanho]; [s.apoio, o.apoio] = [o.apoio, s.apoio];
    x.patrao.relacao = Math.round(clamp(x.patrao.relacao - 12));
  }
  const eraDirigente = dirigente56(x);
  if (x.chapa) {
    const ganhei = x.chapa.ala === venceu;
    const quero: CargoSind56 = x.chapa.cabeca ? 'presidente' : 'diretor';
    if (ganhei) {
      if (quero === 'presidente') x.mandatos = x.cargo === 'presidente' || x.cargo === 'federacao' ? x.mandatos + 1 : 1;
      const fica = x.cargo === 'federacao' && quero === 'presidente' ? 'federacao' : quero;
      assumirSind(v, x, fica);
      const t = `Eleição do sindicato: ${placar}. Você é ${nomeSind56(v, fica)} até ${x.eleicaoEm}.`;
      x.livro.unshift({ ano, texto: t });
      escrever(v, { texto: `${flex(ge(v), 'Eleito', 'Eleita')} ${nomeSind56(v, quero)} (${x.nome}), com ${placar.split(' ')[0]} dos votos.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      if (quero === 'presidente') marcar(v, 'lideranca', `Presidiu o ${x.nome}.`, 3, {});
    } else {
      x.cargo = 'filiado'; x.cargoDesde = ano; x.mandatos = 0; x.estavelAte = ano + 1;
      const t = `Eleição do sindicato: ${placar}. A sua chapa perdeu; você volta para a base, com um ano de estabilidade.`;
      x.livro.unshift({ ano, texto: t });
      escrever(v, { texto: `Perdeu a eleição do sindicato (${x.nome}).`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      abalar(v, 'a eleição perdida', -5, 4);
    }
    x.chapa = undefined;
  } else if (eraDirigente) {
    x.cargo = 'filiado'; x.cargoDesde = ano; x.mandatos = 0; x.estavelAte = ano + 1;
    x.livro.unshift({ ano, texto: `Eleição do sindicato: ${placar}. Você não entrou em chapa nenhuma: o mandato acabou e você volta para a base.` });
  } else x.livro.unshift({ ano, texto: `Eleição do sindicato: ${placar}.` });
}

/* ------------------------------------------------------------------ a campanha salarial (projeto em etapas) */

export const PAUTAS56: { id: string; nome: string; pedido: number; sobre: string }[] = [
  { id: 'modesta', nome: 'Repor a inflação e mais um ponto', pedido: 1, sobre: 'Fácil de fechar sem greve. Pouca gente sai de casa por um ponto.' },
  { id: 'firme', nome: 'Inflação e mais quatro pontos', pedido: 4, sobre: 'A pauta de quem quer negociar a sério: enche a assembleia e pede mesa dura.' },
  { id: 'ousada', nome: 'Inflação, oito pontos e redução de jornada', pedido: 8, sobre: 'Mobiliza de verdade. Só sai com greve, e a greve pode não sair.' }
];
export const CHAMADAS56: { id: string; nome: string; sobre: string; desde?: number }[] = [
  { id: 'porta', nome: 'Na porta da empresa, na troca de turno', sobre: 'Vem mais gente, e a empresa vê quem veio.' },
  { id: 'sede', nome: 'Na sede, à noite', sobre: 'Vem menos gente, e quem vem fala sem medo.' },
  { id: 'online', nome: 'Votação pelo celular', sobre: 'Vota muita gente. Na hora de parar, voto no celular não segura portão.', desde: 2016 }
];
const fecharCampanha = (v: Vida, x: Sind56, como: NonNullable<Campanha56['resultado']>['como'], reajuste: number, texto: string): string => {
  const c = x.campanha!;
  reajuste = Math.max(-2, Math.round(reajuste * 10) / 10);
  c.etapa = 'fim'; c.resultado = { reajuste, como, texto };
  x.historico.push({ ano: c.ano, reajuste, como });
  if (x.historico.length > 12) x.historico.shift();
  // O reajuste conquistado entra no salário de quem é da categoria: o seu também.
  const e = v.trabalho.atual;
  if (e && reajuste !== 0) e.salario = Math.max(1, Math.round(e.salario * (1 + reajuste / 100) / 10) * 10);
  mais(x, 'base', reajuste >= c.pedido * 0.7 ? 8 : reajuste >= c.pedido * 0.35 ? 2 : -6);
  mexeAla(x, 'independentes', reajuste >= c.pedido * 0.5 ? 6 : -5);
  mexeAla(x, 'oposicao', reajuste >= c.pedido * 0.5 ? 2 : -6);
  x.livro.unshift({ ano: c.ano, texto: `A campanha salarial: ${texto}` });
  if (como !== 'acordo' || reajuste >= 4) escrever(v, { texto: `Na direção do sindicato, fechou a campanha salarial de ${c.ano}: ${texto}`, relevancia: 'biografia', tema: 'trabalho', tom: reajuste > 0 ? 'bom' : 'ruim' });
  return texto;
};
const r1 = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
const pontos = (n: number) => `${r1(n)} ${Math.abs(n) === 1 ? 'ponto' : 'pontos'} acima da inflação`;
/** A pressão que o sindicato põe na mesa (0–100): quem foi à assembleia e quanto a categoria atende. */
export const pressao56 = (x: Sind56) => Math.round((x.campanha?.presenca ?? 0) * 0.6 + x.base * 0.4);

/** O que cada passo da campanha faz (para a tela dizer antes, e para a ação). */
export function passosDaCampanha56(v: Vida, x: Sind56): { id: string; nome: string; sobre: string }[] {
  const c = x.campanha;
  const ano = anoDe(v.t);
  const regime = regimeSindical56(paisDaVida(v), ano);
  if (!c || c.ano !== ano) return PAUTAS56.map(p => ({ id: `pauta:${p.id}`, nome: p.nome, sobre: p.sobre }));
  if (c.etapa === 'assembleia') return CHAMADAS56.filter(h => h.desde === undefined || ano >= h.desde).map(h => ({ id: `chamar:${h.id}`, nome: h.nome, sobre: h.sobre }));
  if (c.etapa === 'mesa') return [
    { id: 'aceitar', nome: `Fechar em ${pontos(c.oferta)}`, sobre: 'Acordo assinado, sem greve.' },
    ...(c.rodadas < 2 ? [{ id: 'insistir', nome: 'Pedir mais uma rodada', sobre: `A oferta pode subir (a pressão de agora é ${pressao56(x)} de 100). A relação com a empresa esfria.` }] : []),
    { id: 'greve', nome: 'Levar a greve à assembleia', sobre: regime.greveLegal ? `A assembleia decide. Com aviso de ${ESSENCIAL.has(x.categoria) ? '72' : '48'} horas, a greve é direito.` : `A assembleia decide. A greve é contra a lei de agora: a cada semana, ${Math.round(regime.risco * 100)}% de chance de repressão.` }
  ];
  if (c.etapa === 'greve') return [
    { id: 'manter', nome: 'Manter a greve mais uma semana', sobre: `Custa do fundo de greve e cansa a base; a oferta (${pontos(c.oferta)}) pode subir.${regime.risco ? ` Risco de repressão: ${Math.round(regime.risco * 100)}% nesta semana.` : ''}` },
    { id: 'aceitar', nome: `Voltar ao trabalho com ${pontos(c.oferta)}`, sobre: 'A greve acaba com o que está na mesa.' },
    ...(paisDaVida(v) === 'BR' && ano >= 1943 ? [{ id: 'dissidio', nome: 'Levar ao tribunal do trabalho (dissídio)', sobre: 'O tribunal decide: algo entre a oferta e o pedido, e pode julgar a greve abusiva.' }] : [])
  ];
  return [];
}

function passoDaCampanha(v: Vida, x: Sind56, passo: string): string {
  const ano = anoDe(v.t);
  const pais = paisDaVida(v);
  const regime = regimeSindical56(pais, ano);
  const r = rngDe(v.id, 'sind56_camp', ano, passo, x.campanha?.rodadas ?? 0, x.campanha?.semanas ?? 0);
  const [acao, arg] = passo.split(':');
  if (acao === 'pauta') {
    const p = PAUTAS56.find(y => y.id === arg)!;
    x.campanha = { ano, etapa: 'assembleia', pedido: p.pedido, oferta: 0, presenca: 0, rodadas: 0, semanas: 0, passos: [`A pauta: ${p.nome.charAt(0).toLowerCase()}${p.nome.slice(1)}.`] };
    if (p.id === 'ousada') { mais(x, 'base', 3); mexeAla(x, 'oposicao', 4); patrao(x, -4); }
    if (p.id === 'modesta') { mexeAla(x, 'oposicao', -5); patrao(x, 3); }
    return x.campanha.passos[0];
  }
  const c = x.campanha!;
  const diz = (t: string) => { c.passos.push(t); return t; };
  if (acao === 'chamar') {
    const bonus = arg === 'porta' ? 10 : arg === 'online' ? 18 : -6;
    c.presenca = Math.round(clamp(x.base * 0.55 + x.filiados * 0.35 + bonus + (c.pedido >= 8 ? 8 : c.pedido <= 1 ? -8 : 0) + (r.next() - 0.5) * 12));
    if (arg === 'online') c.presenca = Math.round(c.presenca * 0.75);
    if (arg === 'sede') mexeAla(x, 'independentes', 3);
    c.etapa = 'mesa';
    c.oferta = Math.round(c.pedido * clamp(0.12 + pressao56(x) / 170 + (x.patrao.relacao - 50) / 400, 0.05, 0.85) * 10) / 10;
    return diz(`A assembleia aprovou a pauta: ${c.presenca >= 60 ? 'a rua ficou cheia' : c.presenca >= 35 ? 'veio gente o bastante para a empresa notar' : 'veio pouca gente'}. Na primeira rodada, ${x.patrao.nome} ofereceu ${pontos(c.oferta)}.`);
  }
  if (acao === 'insistir') {
    c.rodadas += 1; patrao(x, -4);
    if (r.chance(0.35 + pressao56(x) / 220)) { c.oferta = Math.min(c.pedido, Math.round((c.oferta + c.pedido * 0.14) * 10) / 10); return diz(`Mais uma rodada: a oferta subiu para ${pontos(c.oferta)}.`); }
    return diz('Mais uma rodada: a empresa não mexeu um décimo.');
  }
  if (acao === 'aceitar') {
    const emGreve = c.etapa === 'greve';
    if (emGreve) patrao(x, -3); else patrao(x, 4);
    return fecharCampanha(v, x, 'acordo', c.oferta, emGreve ? `depois de ${c.semanas} ${c.semanas === 1 ? 'semana' : 'semanas'} de greve, acordo de ${pontos(c.oferta)} (o pedido era de ${r1(c.pedido)}).` : `acordo de ${pontos(c.oferta)}, sem greve (o pedido era de ${r1(c.pedido)}).`);
  }
  if (acao === 'greve') {
    // A assembleia decide a greve: precisa de gente.
    if (pressao56(x) < 38 || !r.chance(0.3 + pressao56(x) / 110)) {
      mais(x, 'base', -4);
      return fecharCampanha(v, x, 'derrota', Math.max(0, c.oferta - 0.5), `a assembleia não aprovou a greve, e a empresa fechou em ${pontos(Math.max(0, c.oferta - 0.5))}.`);
    }
    c.etapa = 'greve'; c.semanas = 0; patrao(x, -10);
    return diz(regime.greveLegal ? `Greve aprovada. O aviso foi entregue com ${ESSENCIAL.has(x.categoria) ? '72' : '48'} horas; os portões amanheceram fechados.` : 'Greve aprovada, contra a lei de agora. Os portões amanheceram fechados, com a polícia do outro lado da rua.');
  }
  if (acao === 'manter') {
    c.semanas += 1;
    dinheiroCx(x, -0.8); mais(x, 'base', x.caixa <= 0 ? -14 : -5); abalar(v, 'a greve', -2, 6);
    // A repressão, onde a greve não é direito.
    if (regime.risco && r.chance(regime.risco)) {
      const preso = regime.intervencao && r.chance(0.5);
      if (regime.intervencao) { x.intervencaoAte = ano + 1; x.cargo = 'filiado'; x.cargoDesde = ano; x.mandatos = 0; x.chapa = undefined; x.casos = []; }
      if (preso) abalar(v, 'a prisão', -14, 16);
      marcar(v, 'lideranca', `Liderou uma greve e sofreu a repressão (${x.nome}, ${ano}).`, 3, {});
      mexeAla(x, 'oposicao', 8); mais(x, 'base', 6);
      return fecharCampanha(v, x, 'repressao', 0, regime.intervencao
        ? `a greve foi declarada ilegal na ${c.semanas}ª semana: o governo interveio no sindicato e destituiu a diretoria${preso ? ', e você passou dias preso' : ''}. Sem reajuste.`
        : `a polícia desfez o piquete na ${c.semanas}ª semana e a empresa demitiu os que estavam na frente. Sem reajuste.`);
    }
    if (x.base < 22 || c.semanas >= 6) return fecharCampanha(v, x, 'derrota', Math.max(0, c.oferta - 1), `a greve se esvaziou na ${c.semanas}ª semana, e a volta foi com ${pontos(Math.max(0, c.oferta - 1))}.`);
    if (r.chance(0.3 + pressao56(x) / 260 + c.semanas * 0.06)) { c.oferta = Math.min(c.pedido, Math.round((c.oferta + c.pedido * 0.2) * 10) / 10); return diz(`${c.semanas}ª semana de greve: a empresa subiu a oferta para ${pontos(c.oferta)}.`); }
    return diz(`${c.semanas}ª semana de greve: a empresa não se mexeu, e o fundo de greve encolheu.`);
  }
  // o dissídio
  const abusiva = (!regime.greveLegal && r.chance(0.6)) || (ESSENCIAL.has(x.categoria) && r.chance(0.3));
  const dado = abusiva ? c.oferta * 0.8 : c.oferta + (c.pedido - c.oferta) * (0.2 + r.next() * 0.5);
  if (abusiva) dinheiroCx(x, -1.5);
  return fecharCampanha(v, x, 'dissidio', dado, abusiva ? `o tribunal julgou a greve abusiva, multou o sindicato e fixou ${pontos(dado)}.` : `o tribunal fixou ${pontos(dado)}, entre o que a empresa oferecia e o que a categoria pedia.`);
}

/* ------------------------------------------------------------------ o trabalho de base */

export const FRENTES56: { id: string; nome: string; sobre: string; de: CargoSind56; fazer: (v: Vida, x: Sind56, r: Rng) => string }[] = [
  { id: 'panfletar', nome: 'Panfletar na porta, às cinco da manhã', sobre: 'A categoria passa a atender mais ao chamado. Você dorme menos.', de: 'filiado', fazer: (v, x) => { mais(x, 'base', 5); mais(x, 'filiados', 2); abalar(v, 'a madrugada na porta', 0, 4); return 'Três madrugadas de panfleto e conversa na fila do ponto. Tem gente que só te conhece dali, e te conhece.'; } },
  { id: 'filiar', nome: 'Fazer uma campanha de filiação', sobre: 'Mais sócios: mais gente na assembleia e mais dinheiro no caixa.', de: 'delegado', fazer: (_v, x, r) => { const n = 4 + r.int(0, 4); mais(x, 'filiados', n); dinheiroCx(x, 0.5); return `Ficha na mão, setor por setor: a filiação subiu ${n} pontos.`; } },
  { id: 'independentes', nome: 'Conversar com os independentes', sobre: 'São eles que decidem a eleição do sindicato.', de: 'filiado', fazer: (_v, x) => { mexeAla(x, 'independentes', 9); return `Você procurou ${ala(x, 'independentes').lider} e o pessoal que não fecha com ninguém. Ouviu mais do que falou.`; } },
  { id: 'situacao', nome: 'Aproximar-se da situação', sobre: 'A diretoria de agora abre espaço. A oposição anota.', de: 'filiado', fazer: (_v, x) => { mexeAla(x, 'situacao', 10); mexeAla(x, 'oposicao', -6); return `${ala(x, 'situacao').lider} passou a te chamar para as reuniões de quinta.`; } },
  { id: 'oposicao', nome: 'Aproximar-se da oposição', sobre: 'A oposição conta com você. A diretoria de agora fecha a porta.', de: 'filiado', fazer: (_v, x) => { mexeAla(x, 'oposicao', 10, 2); mexeAla(x, 'situacao', -7); return `${ala(x, 'oposicao').lider} te passou os panfletos da oposição para distribuir no seu setor.`; } },
  { id: 'contas', nome: 'Prestar contas em assembleia', sobre: 'Os independentes gostam de ver os números. Dá trabalho e expõe erros.', de: 'diretor', fazer: (_v, x) => { mexeAla(x, 'independentes', 8); mais(x, 'base', 3); return 'Balancete projetado na parede, pergunta por pergunta. Saiu gente dizendo que nunca tinha visto isso.'; } },
  { id: 'servicos', nome: 'Abrir o dentista e o advogado para a família do sócio', sobre: 'Mais gente se filia. O caixa paga, e a base não se mobiliza por dentista.', de: 'diretor', fazer: (_v, x) => { mais(x, 'filiados', 6); dinheiroCx(x, -1); mais(x, 'base', -2); return 'A fila do dentista dá a volta na sede. A da assembleia, não.'; } }
];

/* ------------------------------------------------------------------ as ações */

export function dispSindicato56(v: Vida, o: OpSindicato56): Veredito {
  const ano = anoDe(v.t);
  const pais = paisDaVida(v);
  const regime = regimeSindical56(pais, ano);
  if (o.acao === 'filiar') {
    if (sind56De(v)) return bloqueio('incompativel', 'Você já é do sindicato.');
    if (idade(v) < 16) return bloqueio('requisito', 'Só a partir dos 16 anos.');
    const c = categoriaDe56(v);
    if (!c.categoria) return bloqueio('incompativel', c.motivo!);
    return regime.proibido ? bloqueio('impossivel', regime.proibido) : PERMITIDO;
  }
  const x = sind56De(v);
  if (!x) return bloqueio('incompativel', 'Você não é do sindicato da sua categoria.');
  const sobIntervencao = x.intervencaoAte !== undefined && ano <= x.intervencaoAte;
  if (o.acao === 'sair') return PERMITIDO;
  if (o.acao === 'caso') {
    if (!o.id || !x.casos.includes(o.id)) return bloqueio('incompativel', 'Este caso não está com você.');
    return casoS(o.id)?.opcoes.some(y => y.id === o.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.');
  }
  if (sobIntervencao) return bloqueio('incompativel', `O sindicato está sob intervenção até ${x.intervencaoAte}: a sede está lacrada.`);
  if (o.acao === 'frente') {
    const f = FRENTES56.find(y => y.id === o.id);
    if (!f) return bloqueio('impossivel', 'Isso não existe.');
    if (ORDEM_SIND56.indexOf(x.cargo) < ORDEM_SIND56.indexOf(f.de)) return bloqueio('requisito', `Isso é para ${nomeSind56(v, f.de)} em diante.`);
    if (x.feitas[f.id] === ano) return bloqueio('incompativel', 'Isso já foi feito este ano.');
    return Object.values(x.feitas).filter(a => a === ano).length >= 3 ? bloqueio('incompativel', 'O ano não tem mais noites livres: foram três frentes.') : PERMITIDO;
  }
  if (o.acao === 'subir') {
    const a = o.id as CargoSind56;
    if (!ORDEM_SIND56.includes(a) || a === 'filiado') return bloqueio('impossivel', 'Esse cargo não existe.');
    if (a === 'diretor' || a === 'presidente') {
      if (x.chapa) return bloqueio('incompativel', 'Você já está numa chapa para a eleição deste ano.');
      if (o.escolha !== 'situacao' && o.escolha !== 'oposicao') return bloqueio('impossivel', 'A chapa é da situação ou da oposição.');
      const falta = faltaParaSind56(v, x, a);
      if (falta.length) return bloqueio('requisito', `Falta: ${falta.join('; ')}.`);
      const al = ala(x, o.escolha);
      return al.apoio < (a === 'presidente' ? 60 : 50) ? bloqueio('requisito', `${NOME_ALA56[al.id]} ainda não ${a === 'presidente' ? 'aceita você na cabeça da chapa' : 'abre vaga para você na chapa'}: falta apoio de ${al.lider}.`) : PERMITIDO;
    }
    if (ORDEM_SIND56.indexOf(a) <= ORDEM_SIND56.indexOf(x.cargo)) return bloqueio('incompativel', 'Você já passou desse degrau.');
    const falta = faltaParaSind56(v, x, a);
    return falta.length ? bloqueio('requisito', `Falta: ${falta.join('; ')}.`) : PERMITIDO;
  }
  if (o.acao === 'campanha') {
    if (!dirigente56(x)) return bloqueio('requisito', 'A campanha salarial é conduzida pela diretoria do sindicato.');
    if (x.campanha?.ano === ano && x.campanha.etapa === 'fim') return bloqueio('incompativel', 'A campanha deste ano já fechou.');
    return passosDaCampanha56(v, x).some(p => p.id === o.id) ? PERMITIDO : bloqueio('incompativel', 'Esse passo não cabe nesta etapa da campanha.');
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerSindicato56(v: Vida, o: OpSindicato56): string {
  const ano = anoDe(v.t);
  if (o.acao === 'filiar') {
    const e = v.trabalho.atual!;
    const cat = categoriaDe56(v).categoria!;
    const r = rngDe(v.id, 'sind56_novo', e.tInicio);
    const regime = regimeSindical56(paisDaVida(v), ano);
    const lid = (k: string, i: number) => { const g = rngDe(v.id, 'sind56_lider', k, e.tInicio).chance(ano >= 1985 ? 0.3 : 0.08) ? 'feminino' as const : 'masculino' as const; return { lider: nome42(v, `sind56_${k}_${e.tInicio}`, i, g), genero: g }; };
    const cidade = municipio(e.municipioId).nome;
    const x: Sind56 = {
      chave: e.tInicio, categoria: cat, nome: `${NOME_CATEGORIA56[cat]} de ${cidade}`, desde: ano, cargo: 'filiado', cargoDesde: ano, eleicaoEm: ano + r.int(1, 3), mandatos: 0,
      base: 38 + r.int(0, 16), filiados: (regime.imposto ? 22 : 30) + r.int(0, 16), caixa: regime.imposto ? 5 + r.int(0, 4) : 2 + r.int(0, 3),
      patrao: { nome: nome42(v, `sind56_patrao_${e.tInicio}`, 52), relacao: 42 + r.int(0, 16) },
      alas: [{ id: 'situacao', ...lid('sit', 52), tamanho: 45, apoio: 45 + r.int(0, 10) }, { id: 'oposicao', ...lid('opo', 38), tamanho: 25, apoio: 45 + r.int(0, 10) }, { id: 'independentes', ...lid('ind', 45), tamanho: 30, apoio: 48 + r.int(0, 8) }],
      historico: [], feitas: {}, ano: 0, casos: [], vistos: {}, livro: []
    };
    v.sind56 = x;
    const t = `Você se filiou ao ${x.nome}. ${regime.texto}`;
    x.livro.unshift({ ano, texto: t });
    escrever(v, { texto: `Filiou-se ao ${x.nome}.`, relevancia: 'biografia', tema: 'trabalho' });
    return t;
  }
  const x = sind56De(v)!;
  const nota = (t: string) => { x.livro.unshift({ ano, texto: t }); if (x.livro.length > 30) x.livro.length = 30; return t; };
  if (o.acao === 'sair') { sair(v, x, `Você deixou o ${x.nome}${dirigente56(x) ? ', e o cargo junto' : ''}.`); return x.livro[0].texto; }
  if (o.acao === 'caso') {
    const c = casoS(o.id!)!;
    const ctx = ctxDe(v, x, c.id);
    const texto = c.opcoes.find(y => y.id === o.escolha)!.fazer(ctx);
    x.casos = x.casos.filter(id => id !== c.id);
    x.vistos[c.id] = ano;
    escrever(v, { texto: `${c.titulo}. ${texto}`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
    return v.sind56 === x ? nota(`${c.titulo}: ${texto}`) : texto;
  }
  if (o.acao === 'frente') {
    const f = FRENTES56.find(y => y.id === o.id)!;
    x.feitas[f.id] = ano;
    return nota(f.fazer(v, x, rngDe(v.id, 'sind56_frente', f.id, ano)));
  }
  if (o.acao === 'subir') {
    const a = o.id as CargoSind56;
    if (a === 'delegado') { assumirSind(v, x, 'delegado'); mais(x, 'base', 3); escrever(v, { texto: `Os colegas do setor escolheram você para ${nomeSind56(v, 'delegado')}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); return nota('Votação de mão levantada, na hora do almoço: você é quem fala pelo setor.'); }
    if (a === 'federacao') { assumirSind(v, x, 'federacao'); escrever(v, { texto: `Entrou para a diretoria da federação da categoria, sem deixar o ${x.nome}.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); return nota('A federação abriu uma cadeira para você: a sua voz passa a pesar nas mesas do estado inteiro.'); }
    x.chapa = { ala: o.escolha as 'situacao' | 'oposicao', cabeca: a === 'presidente' };
    x.estavelAte = Math.max(x.estavelAte ?? 0, ano + 1);
    return nota(`Você ${a === 'presidente' ? 'encabeça' : 'entrou n'}a chapa d${o.escolha === 'situacao' ? 'a situação' : 'a oposição'} para a eleição do sindicato, no fim de ${x.eleicaoEm}. Desde o registro da candidatura, a empresa não pode te demitir.`);
  }
  return nota(passoDaCampanha(v, x, o.id!));
}

/* ------------------------------------------------------------------ o ano */

function anoDoSindicato56(v: Vida): void {
  const x = v.sind56;
  if (!x) return;
  const ano = anoDe(v.t);
  // Quem saiu do emprego saiu da categoria.
  if (!sind56De(v) || categoriaDe56(v).categoria !== x.categoria) { sair(v, x, `Fora da categoria, a filiação ao ${x.nome} acabou.`); return; }
  const r = rngDe(v.id, 'sind56_fecho', ano);
  const regime = regimeSindical56(paisDaVida(v), ano);
  // A campanha que ficou no meio fecha pelo que estava na mesa.
  const c = x.campanha;
  if (c && c.etapa !== 'fim') fecharCampanha(v, x, 'prazo', c.etapa === 'greve' || c.etapa === 'mesa' ? c.oferta : 0, c.etapa === 'greve' ? `a greve entrou pelo ano e acabou no cansaço, com ${pontos(c.oferta)}.` : c.etapa === 'mesa' ? `a data-base passou e a empresa aplicou o que tinha oferecido: ${pontos(c.oferta)}.` : 'a pauta ficou no papel: a data-base passou sem negociação.');
  else if (dirigente56(x) && (!c || c.ano < ano - 1) && !(x.intervencaoAte !== undefined && ano - 1 <= x.intervencaoAte)) { mais(x, 'base', -5); mexeAla(x, 'oposicao', 4, 3); x.livro.unshift({ ano: ano - 1, texto: 'A diretoria deixou a data-base passar sem campanha. A oposição fez um panfleto só com isso.' }); }
  // A eleição do sindicato.
  if (ano > x.eleicaoEm || (ano === x.eleicaoEm && x.chapa)) eleicaoDoSindicato(v, x);
  if (x.intervencaoAte !== undefined && ano > x.intervencaoAte) { x.intervencaoAte = undefined; x.eleicaoEm = ano; x.livro.unshift({ ano, texto: 'A intervenção acabou: a sede foi reaberta e há eleição este ano.' }); }
  // O caixa: a contribuição de toda a categoria, ou só a dos filiados.
  dinheiroCx(x, (regime.imposto ? 1.1 : 0.2 + x.filiados / 45) - 1 + (r.next() - 0.5) * 0.4);
  mais(x, 'base', (48 - x.base) * 0.06);
  if (!regime.imposto && x.caixa < 1) mais(x, 'filiados', -2);
  if (dirigente56(x) && x.estavelAte !== undefined) x.estavelAte = Math.max(x.estavelAte, x.eleicaoEm + 1);
}

/** O emprego de agora está protegido de demissão pelo mandato sindical? (CLT, art. 543, § 3º.) */
export const estavel56 = (v: Vida): boolean => { const x = sind56De(v); return !!x && x.estavelAte !== undefined && anoDe(v.t) <= x.estavelAte && v.trabalho.atual?.contrato === 'clt'; };

registrarExtra38(['sindicato56'], dispSindicato56 as never, fazerSindicato56 as never);
registrarGanchoDoAno39(v => { anoDoSindicato56(v); const x = sind56De(v); if (x) montarAnoSind56(v, x); });

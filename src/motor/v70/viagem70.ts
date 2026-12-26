/**
 * VIDA 70 · A GRANDE VIAGEM: um ano na estrada. O dinheiro sai da conta para uma caixa contada; o emprego fica para trás
 * (ou de licença); a casa se aluga, se deixa com alguém ou se entrega; e a rota anda em cinco paradas, com escolhas,
 * trabalho no caminho, imprevistos e gente que vira contato.
 *
 * O tempo: parte-se num ano, jogam-se as paradas, e o ano passa com a pessoa fora (`sistemas/estrada70` diz ao motor o que
 * espera a volta). Quando o ano vira, a viagem chega ao fim: voltar, ficar (a mudança de país de sempre) ou mais um ano.
 * O que não se jogou se resolve sozinho, com texto. Estado: `v.viagem70` (opcional).
 */
import type { Emprego, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, moraCom, parceiro, vinculosVivos } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { ocupacao } from '../dados/ocupacoes';
import { capitalDoPais, paisDaCidade } from '../dados/lugares';
import type { Destino57 } from '../dados57/destinos57';
import { existePais, nomeDoPais, paisDoCatalogo } from '../mundo/registro';
import { anoDe } from '../tempo';
import { dinheiro as fmt, listaNatural } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { moraComFamiliaDeOrigem } from '../sistemas/domicilio';
import { avaliarMigracao, migrar } from '../sistemas/migracao';
import { alugar, custoDeEntrada, opcoesDeAluguel } from '../sistemas/moradia';
import { registrarViagem } from '../sistemas/passaporte';
import { seusPets } from '../sistemas/pets';
import { eDasForcas, encerrarEmprego, nomeOcupacao } from '../sistemas/trabalho';
import { fechado57, pedeVisto57, portaDaViagem57, temVisto57 } from '../v57/viagem/viagem57';
import { IMPREVISTOS70, ROTAS70, type CtxEstrada70, type OpViagemDado70, type Rota70 } from './dadosViagem70';
import { dizer70, gastar70, humor70, laco70, podePagar70, preco70, redondo70, semRepetir70, viva70 } from './efeitos70';
import { moradores70 } from '../sistemas/divide70';

export type Casa70v = 'esperar' | 'manter' | 'deixar' | 'entregar' | 'alugar';
export type Trabalho70v = 'nada' | 'sair' | 'licenca';
export interface GenteDaEstrada70 { p: Pessoa; sobre: string; onde: string }
export interface NaEstrada70 {
  desde: number; rota: string; etapa: number;
  /** O dinheiro da viagem, fora da conta. */
  caixa: number;
  quem: string[];
  casa: Casa70v; comQuem?: string;
  /** Quanto o aluguel da sua casa rende por mês. */
  rende?: number;
  trabalho: Trabalho70v; vaga?: Emprego;
  /** O imprevisto que espera resposta. */
  imprevisto?: string; imprevistos: string[];
  gente: GenteDaEstrada70[];
  diario: { t: number; texto: string }[];
  /** Os anos seguidos na estrada (1, 2, 3). */
  anos: number;
  /** O ano virou: é hora de decidir. */
  chegou?: true;
}
export interface Viagem70 {
  desde: number;
  atual?: NaEstrada70;
  passadas: { t: number; rota: string; anos: number; fim: string; pessoas: string[]; diario: string[] }[];
  /** Os imprevistos já vividos (nada se repete enquanto houver outro). */
  vistos: string[];
}
export type OpViagem70 =
  | { o: 'viagem70'; acao: 'partir'; rota: string; quem: string[]; casa: Casa70v; comQuem?: string; trabalho: Trabalho70v; verba: number }
  | { o: 'viagem70'; acao: 'etapa' | 'imprevisto'; opcao: number }
  | { o: 'viagem70'; acao: 'reforco' }
  | { o: 'viagem70'; acao: 'voltar' | 'ficar' }
  | { o: 'viagem70'; acao: 'mais'; rota: string };

const estado = (v: Vida): Viagem70 => (v.viagem70 ??= { desde: v.t, passadas: [], vistos: [] });
export const rotaDe70 = (id: string): Rota70 => ROTAS70.find(r => r.id === id) ?? ROTAS70[0];
const pais70 = (v: Vida) => paisDaCidade(v.moradia.municipioId);
const nomePais = (id: string) => (existePais(id) ? nomeDoPais(id) : id);

/* ------------------------------------------------------------------ as rotas */

export interface RotaNaTela70 { r: Rota70; passagem: number; nao?: string; visto?: string }
/** As rotas de perto primeiro; de longe, duas por vez, que mudam com os anos. */
export function rotas70(v: Vida): RotaNaTela70[] {
  const casa = pais70(v), regiao = existePais(casa) ? paisDoCatalogo(casa).regiao : 'america_sul', ano = anoDe(v.t);
  const naEpoca = ROTAS70.filter(r => r.desde <= ano && (r.ate ?? 9999) >= ano), perto = naEpoca.filter(r => r.regiao.includes(regiao)), longe = naEpoca.filter(r => !perto.includes(r));
  const k = longe.length ? Math.floor(rngDe(v.id, 'viagem70', 'longe', Math.floor(v.t / 36)).next() * longe.length) : 0;
  const duas = longe.length > 2 ? [longe[k], longe[(k + 1) % longe.length]] : longe;
  return [...perto, ...duas].map(r => {
    const paises = [...new Set(r.etapas.map(x => x.pais))], fechado = paises.map(p => ({ p, f: fechado57(v, { pais: p } as Destino57) })).find(x => x.f), visto = paises.find(p => pedeVisto57(v, { pais: p } as Destino57) && !temVisto57(v, p));
    return {
      r, passagem: perto.includes(r) ? 0 : preco70(v, 4200),
      ...(fechado ? { nao: `${nomePais(fechado.p)} está de fora agora: ${fechado.f!.motivo}.` } : visto ? { nao: `Falta o visto: ${nomePais(visto)}.`, visto } : {})
    };
  });
}

/* ------------------------------------------------------------------ quem vai */

export interface QuemPode70 { p: Pessoa; sobre: string; nao?: string }
const daCasa = (v: Vida) => moraCom(v).filter(p => !p.especie);
const gravida = (v: Vida, id: string) => v.processos.some(p => p.tipo === 'gestacao' && p.gestanteId === id && p.descoberta);
export function companhia70(v: Vida): QuemPode70[] {
  const out: QuemPode70[] = [], par = parceiro(v), idF = new Set(filhos(v).map(p => p.id));
  const por = (p: Pessoa, sobre: string, nao?: string) => { if (!out.some(x => x.p.id === p.id)) out.push({ p, sobre, nao }); };
  if (par) por(par.p, 'Vai com você, se a ideia for dos dois', gravida(v, par.p.id) ? 'Espera um bebê' : par.vin.proximidade < 45 || par.vin.ruptura ? 'Não quer ir assim, do jeito que vocês andam' : undefined);
  for (const p of daCasa(v)) if (idF.has(p.id) && idadePessoa(v, p) < 18 && p.nome) por(p, `Tem ${idadePessoa(v, p)} anos; estuda no caminho`, idadePessoa(v, p) < 4 ? 'É cedo demais para um ano de estrada' : undefined);
  const amigos = vinculosVivos(v).filter(({ p, vin }) => !p.especie && !vin.romance && !vin.ruptura && (vin.estagio === 'amigo' || vin.estagio === 'amigo_proximo' || vin.parentesco === 'irmao') && idadePessoa(v, p) >= 18 && idadePessoa(v, p) < 72 && vin.proximidade >= 50)
    .sort((a, b) => b.vin.proximidade - a.vin.proximidade).slice(0, 4);
  for (const { p, vin } of amigos) {
    const topa = rngDe(v.id, 'viagem70', 'topa', p.id, anoDe(v.t)).next() < 0.25 + vin.proximidade / 160;
    por(p, vin.parentesco ? 'Já falava em viajar com você' : 'Topou antes de você terminar a frase', gravida(v, p.id) ? 'Espera um bebê' : topa ? undefined : 'Este ano não consegue largar tudo');
  }
  return out;
}
const adultos = (v: Vida, quem: string[]) => quem.filter(id => v.pessoas[id] && idadePessoa(v, v.pessoas[id]) >= 12).length;
/** O que custa um ano magro nesta companhia. */
export const verbaMinima70 = (v: Vida, quem: string[] = []): number => preco70(v, 14000 + 6000 * adultos(v, quem) + 3000 * (quem.length - adultos(v, quem)));
export const verbas70 = (v: Vida, quem: string[]): { id: string; nome: string; sobre: string; valor: number }[] => {
  const m = verbaMinima70(v, quem);
  return [{ id: 'contado', nome: 'Contado', sobre: 'Vai precisar trabalhar no caminho', valor: m }, { id: 'folga', nome: 'Com alguma folga', sobre: 'Dá para escolher', valor: redondo70(m * 1.8) }, { id: 'tranquilo', nome: 'Tranquilo', sobre: 'Quase tudo cabe', valor: redondo70(m * 3) }];
};
/** Comida, cama e combustível de uma parada. */
export const porParada70 = (v: Vida, quem: string[]): number => preco70(v, 1500 + 700 * adultos(v, quem) + 350 * (quem.length - adultos(v, quem)));

/* ------------------------------------------------------------------ a casa e o trabalho */

/** Quem fica na casa quando você sai com esta gente (a família e quem divide). */
const ficam = (v: Vida, quem: string[]): Pessoa[] => [...daCasa(v), ...moradores70(v)].filter((p, k, l) => p.nome && !quem.includes(p.id) && l.findIndex(x => x.id === p.id) === k);
export function cuidadores70(v: Vida, quem: string[]): Pessoa[] {
  const l = [...ficam(v, quem).filter(p => idadePessoa(v, p) >= 18), ...vinculosVivos(v).filter(({ p, vin }) => !p.especie && !vin.ruptura && idadePessoa(v, p) >= 18 && p.saude > 30 && p.municipioId === v.moradia.municipioId && vin.proximidade >= 45 && (!!vin.parentesco || !!vin.estagio?.startsWith('amigo') || !!vin.romance)).sort((a, b) => b.vin.proximidade - a.vin.proximidade).map(x => x.p)];
  return l.filter((p, k) => !quem.includes(p.id) && l.findIndex(x => x.id === p.id) === k).slice(0, 5);
}
export interface OpcaoCasa70 { id: Casa70v; nome: string; sobre: string; nao?: string; porMes?: number }
const semCasaSua = (v: Vida) => moraComFamiliaDeOrigem(v) || ['pais', 'parente', 'cedida'].includes(v.moradia.tipo);
const imovelDaCasa = (v: Vida) => v.financas.bens.find(b => b.id === v.moradia.imovelId);
export function casas70(v: Vida, quem: string[]): OpcaoCasa70[] {
  if (semCasaSua(v)) return [{ id: 'esperar', nome: 'O quarto espera', sobre: 'A casa segue com quem mora nela' }];
  const f = ficam(v, quem), nomes = listaNatural(f.slice(0, 3).map(p => p.nome)), preso = f.length ? `${nomes} ${f.length > 1 ? 'continuam morando' : 'continua morando'} lá` : undefined;
  const cuida = cuidadores70(v, quem).length ? undefined : 'Falta alguém de confiança na cidade';
  if (v.moradia.tipo === 'propria') {
    const rende = redondo70((imovelDaCasa(v)?.valor ?? preco70(v, 250000)) * 0.004);
    return [{ id: 'alugar', nome: 'Alugar por um ano', sobre: `Entram ${fmt(rende)} por mês`, porMes: rende, nao: preso }, { id: 'deixar', nome: 'Deixar com alguém', sobre: 'Você paga só o imposto; a casa pode voltar com surpresas', nao: cuida }, { id: 'manter', nome: f.length ? 'Fica com a família' : 'Fechar e levar a chave', sobre: f.length ? `${nomes} ${f.length > 1 ? 'cuidam' : 'cuida'} dela` : 'Ninguém mexe em nada' }];
  }
  return [{ id: 'deixar', nome: 'Deixar com alguém', sobre: `Quem fica paga metade: ${fmt(v.moradia.aluguel / 2)} por mês para você`, nao: cuida }, { id: 'entregar', nome: 'Entregar as chaves', sobre: 'Sem aluguel. Na volta, procura-se outro lugar', nao: preso }, { id: 'manter', nome: 'Continuar pagando', sobre: `${fmt(v.moradia.aluguel)} por mês, e a casa espera igual` }];
}
export interface OpcaoTrabalho70 { id: Trabalho70v; nome: string; sobre: string; nao?: string }
export function trabalhos70(v: Vida): OpcaoTrabalho70[] {
  const t = v.trabalho.atual;
  if (!t) return [{ id: 'nada', nome: v.trabalho.aposentadoria ? 'A aposentadoria continua' : 'Nada para largar', sobre: v.trabalho.aposentadoria ? 'Cai na conta todo mês' : 'Você está sem emprego agora' }];
  const anos = Math.floor((v.t - t.tInicio) / 12);
  const licenca = t.contrato === 'servidor' ? undefined : t.contrato === 'clt' && anos >= 5 ? undefined : t.contrato === 'clt' ? `Só para quem tem 5 anos de casa. Você tem ${anos || 'menos de um'}` : 'Este tipo de trabalho não guarda a vaga';
  return [{ id: 'licenca', nome: 'Pedir um ano de licença', sobre: 'Sem salário, e a vaga espera um ano', nao: licenca }, { id: 'sair', nome: 'Pedir demissão', sobre: 'Na volta, começa outra procura' }];
}

/* ------------------------------------------------------------------ o que impede */

/** O que precisa se resolver antes de partir (tudo de uma vez, para a tela mostrar). */
export function impede70(v: Vida, quem: string[] = [], casa?: Casa70v): string[] {
  const out: string[] = [], porta = portaDaViagem57(v), t = v.trabalho.atual;
  if (porta) return [porta];
  if (v.justica?.processo || v.justica?.alternativa || v.justica?.foragido) out.push('A Justiça espera você por aqui: com processo ou pena em curso, não dá para sumir por um ano.');
  if (v.caminhos.politica?.mandato || t?.contrato === 'eletivo') out.push('O mandato não acaba por carta: só depois dele.');
  else if (v.caminhos.politica?.campanha || v.caminhos.politica?.posse) out.push(v.caminhos.politica.posse ? 'A posse está marcada: quem foi eleito não some por um ano.' : 'A campanha está na rua: a eleição vem antes da estrada.');
  if (t?.contrato === 'militar' || (t && eDasForcas(ocupacao(t.ocupacaoId)))) out.push('O serviço militar não dá um ano de folga.');
  if (gravida(v, 'eu')) out.push('Com um bebê a caminho, um ano de estrada espera.');
  const par = parceiro(v);
  if (par && gravida(v, par.p.id)) out.push(`${par.p.nome} espera um bebê. A estrada pode esperar também.`);
  if (v.corpo.saude < 25) out.push('A saúde não aguenta um ano fora agora.');
  if (v.educacao.matricula && !v.educacao.matricula.trancado) out.push('Você está num curso: tranque a matrícula antes.');
  else if (idade(v) < 20 && v.educacao.basica && !v.educacao.evadiu && ['nenhuma', 'fundamental_incompleto', 'fundamental', 'medio_incompleto'].includes(v.educacao.escolaridade)) out.push('A escola ainda não terminou.');
  if (v.trabalho.pausa) out.push('Alguém depende do seu cuidado todos os dias. Combine isso antes.');
  const n = v.caminhos.negocio;
  if (n && n.estado !== 'fechado' && !n.passivo) out.push(`${n.nome} precisa de você todo dia. Feche ou deixe andar sem você antes.`);
  if (v.financas.negativado) out.push('Com o nome sujo, primeiro a dívida.');
  else if ((v.moradia.atraso ?? 0) > 0) out.push('O aluguel está atrasado: acerte antes de partir.');
  const cartao = v.financas.dividas.filter(d => d.parcela <= 0 && d.saldo > 0).reduce((s, d) => s + d.saldo, 0);
  if (cartao > preco70(v, 6000)) out.push(`Há ${fmt(cartao)} de dívida em aberto. Ela cresceria um ano inteiro sem você.`);
  const miudos = filhos(v).filter(p => p.nome && p.vivo && idadePessoa(v, p) < 18 && v.vinculos[p.id]?.convivio.includes('casa') && !quem.includes(p.id));
  if (miudos.length && !ficam(v, quem).some(p => idadePessoa(v, p) >= 18) ) out.push(`${listaNatural(miudos.map(p => p.nome))} ${miudos.length > 1 ? 'precisam' : 'precisa'} ir junto ou ficar com um adulto em casa.`);
  const bichos = seusPets(v);
  if (bichos.length && casa && (casa === 'manter' || casa === 'alugar' || casa === 'entregar') && !ficam(v, quem).some(p => idadePessoa(v, p) >= 18) && bichos.length > 2) out.push(`São ${bichos.length} bichos: precisam de alguém na casa.`);
  return out;
}

/* ------------------------------------------------------------------ a estrada */

const ctxDe = (v: Vida, a: NaEstrada70): CtxEstrada70 => { const r = rotaDe70(a.rota), p = a.quem.map(id => viva70(v, id)).find(x => x && idadePessoa(v, x) >= 18); return { veiculo: r.transporte, lugar: r.etapas[Math.min(r.etapas.length - 1, Math.max(0, a.etapa - 1))].nome, A: p?.nome }; };
const custoDa = (v: Vida, o: OpViagemDado70) => preco70(v, o.e.custo ?? 0) * Math.sign(o.e.custo ?? 0);
export interface PassoNaTela70 { chave: string; titulo: string; texto: string; imprevisto: boolean; opcoes: { rotulo: string; efeito: string; nao?: string }[] }
const nomesDe = (v: Vida, a: NaEstrada70) => ({ todos: a.quem.length === 1 ? v.pessoas[a.quem[0]]?.nome : 'quem foi junto', laco: 'O laço com' });
function opcoesDoPasso(v: Vida, a: NaEstrada70): readonly OpViagemDado70[] {
  if (a.imprevisto) return IMPREVISTOS70.find(i => i.id === a.imprevisto)!.ops(ctxDe(v, a));
  return rotaDe70(a.rota).etapas[a.etapa]?.ops ?? [];
}
export function passo70(v: Vida): PassoNaTela70 | undefined {
  const a = v.viagem70?.atual;
  if (!a || a.chegou) return undefined;
  const ops = opcoesDoPasso(v, a), parada = a.imprevisto ? 0 : porParada70(v, a.quem);
  if (!ops.length) return undefined;
  const im = a.imprevisto ? IMPREVISTOS70.find(i => i.id === a.imprevisto)! : undefined, et = rotaDe70(a.rota).etapas[a.etapa];
  return {
    chave: `${a.desde}-${a.etapa}-${im?.id ?? 'e'}`, titulo: im ? im.titulo : `${et.nome}, ${nomePais(et.pais)}`, texto: im ? im.texto(ctxDe(v, a)) : et.intro, imprevisto: !!im,
    opcoes: ops.map(o => { const c = custoDa(v, o), e = a.quem.length ? o.e : { ...o.e, todos: undefined }, d = dizer70(e, nomesDe(v, a), Math.abs(c)); return { rotulo: o.rotulo, efeito: `${o.sobre}. ${d === 'Nada muda agora.' ? '' : d}`.trim(), nao: c > 0 && c + parada > a.caixa ? 'O dinheiro da viagem não dá' : undefined }; })
  };
}
export const mesDaViagem70 = (a: NaEstrada70): number => (a.chegou ? 12 : Math.min(12, 1 + Math.round((a.etapa / rotaDe70(a.rota).etapas.length) * 11)));

function conhecer(v: Vida, a: NaEstrada70, r: Rng, o: OpViagemDado70, onde: string, pais: string): string {
  if (!o.gente) return o.conto;
  const [ele, ela, anos, sobre] = o.gente, lugar = capitalDoPais(pais)?.id ?? v.moradia.municipioId;
  const p = criarPessoa(v, r, { idade: anos + r.int(-3, 3), genero: r.chance(0.5) ? 'feminino' : 'masculino', municipioId: lugar });
  delete v.pessoas[p.id];
  p.ocupacao = p.genero === 'feminino' ? ela : ele;
  a.gente.push({ p, sobre, onde });
  return o.conto.replace(/\{G\}/g, p.nome);
}
function andar(v: Vida, a: NaEstrada70, k: number): string {
  const x = estado(v), r = rngDe(v.id, 'viagem70', a.desde, a.etapa, a.imprevisto ?? 'e'), rota = rotaDe70(a.rota), o = opcoesDoPasso(v, a)[k], et = rota.etapas[Math.min(a.etapa, rota.etapas.length - 1)];
  a.caixa = Math.max(0, a.caixa - custoDa(v, o));
  humor70(v, o.e);
  if (o.e.todos) for (const id of a.quem) if (viva70(v, id)) laco70(v, id, o.e.todos);
  let texto = conhecer(v, a, r, o, et.nome, et.pais);
  if (a.imprevisto) { a.imprevistos.push(a.imprevisto); x.vistos = [...x.vistos, a.imprevisto].slice(-60); a.imprevisto = undefined; }
  else {
    // A parada custa comida, cama e combustível. Sem caixa, aperta-se.
    const parada = porParada70(v, a.quem);
    if (a.caixa < parada) { humor70(v, { estresse: 4, feliz: -2 }); texto += ' O dinheiro acabou antes da parada, e o resto foi pão, favor e banco de estação.'; }
    a.caixa = Math.max(0, a.caixa - parada);
    for (const id of a.quem) if (viva70(v, id)) laco70(v, id, 1);
    a.etapa++;
    const c = ctxDe(v, a), proprio = /motorhome|carro|van|jipe/.test(rota.transporte);
    const cabem = IMPREVISTOS70.filter(i => (!i.com || c.A) && (!i.proprio || proprio) && !a.imprevistos.includes(i.id));
    if (a.etapa < rota.etapas.length && a.imprevistos.length < 3 && cabem.length && r.chance(0.6)) a.imprevisto = r.pick(semRepetir70(cabem, x.vistos)).id;
  }
  a.diario.unshift({ t: v.t, texto });
  return texto;
}

/* ------------------------------------------------------------------ o fim */

/** Fecha a viagem: a caixa volta, as pessoas viram contato, o passaporte fica. */
function encerrar(v: Vida, a: NaEstrada70, fim: string): void {
  const x = estado(v), rota = rotaDe70(a.rota);
  if (a.caixa > 0) gastar70(v, 'O que sobrou da viagem', -a.caixa);
  a.caixa = 0;
  const r = rngDe(v.id, 'viagem70', 'gente', a.desde), novos = a.gente.filter(g => !v.pessoas[g.p.id]);
  for (const g of novos.slice(-4)) {
    v.pessoas[g.p.id] = { ...g.p };
    vincular(v, v.pessoas[g.p.id], { origem: 'apresentado', proximidade: 34 + r.int(0, 12), estagio: 'conhecido' });
    lembrarCom(v, g.p.id, `Conheceu você na estrada, em ${g.onde}.`, 'apoio', 2);
  }
  x.passadas.push({ t: v.t, rota: rota.nome, anos: a.anos, fim, pessoas: [...a.quem, ...novos.slice(-4).map(g => g.p.id)], diario: a.diario.slice(0, 10).map(d => d.texto) });
  if (x.passadas.length > 6) x.passadas.shift();
  x.atual = undefined;
}
function voltar(v: Vida): string {
  const a = v.viagem70!.atual!, r = rngDe(v.id, 'viagem70', 'volta', v.t), falas: string[] = [];
  const dono = viva70(v, a.comQuem);
  encerrar(v, a, 'Voltou para casa.');
  if (a.casa === 'deixar') {
    const ruim = r.chance(dono && v.vinculos[dono.id].proximidade >= 65 ? 0.15 : 0.4);
    if (ruim) { const c = preco70(v, 1900); gastar70(v, 'Consertos na casa, na volta da viagem', c); laco70(v, dono?.id, -5); falas.push(`A casa estava de pé, com ${dono?.nome ?? 'alguém'} e mais três morando nela. O conserto custou ${fmt(c)}.`); }
    else { laco70(v, dono?.id, 5); falas.push(`${dono?.nome ?? 'Quem ficou'} cuidou de tudo. Até as plantas cresceram.`); }
  } else if (a.casa === 'alugar') {
    if (r.chance(0.2)) { const c = preco70(v, 1500); gastar70(v, 'Pintura da casa, na volta da viagem', c); falas.push(`Quem alugou devolveu a casa com a parede furada. A pintura custou ${fmt(c)}.`); } else falas.push('A casa voltou limpa, com um bilhete de agradecimento na geladeira.');
  } else if (a.casa === 'entregar') {
    const antes = v.moradia.aluguel, l = opcoesDeAluguel(v).filter(o => o.o.modeloId !== v.moradia.modeloId || o.o.bairro !== v.moradia.bairro);
    const paga = (al: number) => custoDeEntrada(v, al) <= Math.max(0, v.financas.conta), perto = (o: { aluguel: number }) => Math.abs(o.aluguel - antes);
    const boas = l.filter(o => o.aluguel <= antes * 1.15 && paga(o.aluguel) && (o.o.aceitaPet || !seusPets(v).length)), o = boas.sort((p, q) => perto(p) - perto(q))[0] ?? [...l].sort((p, q) => p.aluguel - q.aluguel)[0];
    if (o) { alugar(v, o.o, 'na volta da viagem', true); falas.push(`Sem a casa de antes, você achou outra${v.moradia.bairro ? `, em ${v.moradia.bairro}` : ''}.`); }
  } else falas.push('Tudo estava igual. Menos você.');
  if (a.vaga && a.trabalho === 'licenca') {
    v.trabalho.historico = v.trabalho.historico.filter(h => !(h.tInicio === a.vaga!.tInicio && h.ocupacaoId === a.vaga!.ocupacaoId && h.motivo === 'licença para viajar'));
    if (!v.trabalho.atual) { v.trabalho.atual = { ...a.vaga }; v.trabalho.desempregadoDesde = undefined; falas.push(`A vaga de ${nomeOcupacao(v, ocupacao(a.vaga.ocupacaoId))} esperou.`); }
  } else if (!v.trabalho.atual && !v.trabalho.aposentadoria && a.trabalho === 'sair') { v.trabalho.desempregadoDesde = v.t; falas.push('Agora é procurar trabalho.'); }
  const texto = `Voltou da estrada depois de ${a.anos > 1 ? `${a.anos} anos` : 'um ano'}. ${falas.join(' ')}`;
  escrever(v, { texto, relevancia: 'marco', tema: 'escolha', tom: 'bom', escolha: true, pessoas: a.quem.filter(id => v.pessoas[id]) });
  return texto;
}

/** Onde a viagem parou, para quem quer ficar: a melhor porta que a migração de sempre abre lá. */
export function ficar70(v: Vida): { nome: string; municipioId?: string; motivo?: 'oportunidade' | 'trabalho' | 'pessoal' | 'relacionamento'; custo: number; nao?: string } {
  const a = v.viagem70?.atual, et = a && rotaDe70(a.rota).etapas.slice(-1)[0], alvo = et ? capitalDoPais(et.pais) : undefined, nome = et ? nomePais(et.pais) : '';
  if (!a || !et) return { nome, custo: 0, nao: 'A viagem ainda não chegou ao fim.' };
  if (et.pais === pais70(v)) return { nome, custo: 0, nao: 'É o seu país: para morar em outra cidade, primeiro a volta.' };
  if (!alvo) return { nome, custo: 0, nao: `Morar em ${nome} ainda não dá.` };
  const nu = structuredClone(v); nu.financas.conta += a.caixa; nu.viagem70 = undefined;
  let nao = '';
  for (const motivo of ['oportunidade', 'pessoal', 'trabalho', 'relacionamento'] as const) {
    const av = avaliarMigracao(nu, alvo.id, motivo), paga = av.veredito.grau === 'permitido' ? podePagar70(nu, av.custo) : av.veredito;
    if (paga.grau === 'permitido') return { nome, municipioId: alvo.id, motivo, custo: av.custo };
    nao ||= paga.motivo ?? 'O país não dá a entrada.';
  }
  return { nome, custo: 0, nao };
}

/* ------------------------------------------------------------------ as ações */

const partida = (v: Vida, op: Extract<OpViagem70, { acao: 'partir' }>) => rotas70(v).find(r => r.r.id === op.rota);
export const REFORCO70 = 5000;
export function dispViagem70(v: Vida, op: OpViagem70): Veredito {
  const a = v.viagem70?.atual;
  if (op.acao === 'partir') {
    if (a) return bloqueio('incompativel', 'Você já está na estrada.');
    if (v.viagem70?.passadas.some(p => v.t - p.t < 24)) return bloqueio('incompativel', 'A última viagem acabou há pouco. A estrada espera um ou dois anos.');
    const quem = [...new Set(op.quem)], podem = companhia70(v);
    const im = impede70(v, quem, op.casa);
    if (im.length) return bloqueio('requisito', im[0]);
    if (v.fila?.length) return bloqueio('incompativel', 'Há um assunto deste ano esperando resposta. Resolva antes de partir.');
    const r = partida(v, op);
    if (!r) return bloqueio('impossivel', 'Essa rota não existe agora.');
    if (r.nao) return bloqueio('requisito', r.nao);
    for (const id of quem) { const q = podem.find(x => x.p.id === id); if (!q) return bloqueio('impossivel', 'Essa pessoa não pode ir.'); if (q.nao) return bloqueio('impossivel', `${q.p.nome}: ${q.nao.charAt(0).toLowerCase()}${q.nao.slice(1)}.`); }
    if (quem.length > 5) return bloqueio('requisito', 'Seis pessoas é o limite.');
    const c = casas70(v, quem).find(x => x.id === op.casa), t = trabalhos70(v).find(x => x.id === op.trabalho);
    if (!c || !t) return bloqueio('requisito', 'Falta decidir a casa e o trabalho.');
    if (c.nao) return bloqueio('requisito', `${c.nome}: ${c.nao.charAt(0).toLowerCase()}${c.nao.slice(1)}.`);
    if (t.nao) return bloqueio('requisito', `${t.nome}: ${t.nao.charAt(0).toLowerCase()}${t.nao.slice(1)}.`);
    if (op.casa === 'deixar' && !cuidadores70(v, quem).some(p => p.id === op.comQuem)) return bloqueio('requisito', 'Escolha com quem fica a casa.');
    if (!(op.verba >= verbaMinima70(v, quem))) return bloqueio('requisito', `Com menos de ${fmt(verbaMinima70(v, quem))}, a viagem para na metade.`);
    return podePagar70(v, op.verba + r.passagem * (1 + quem.length));
  }
  if (!a) return bloqueio('impossivel', 'Você não está na estrada.');
  if (v.justica?.prisao) return bloqueio('impossivel', 'Não enquanto cumpre pena.');
  if (op.acao === 'etapa' || op.acao === 'imprevisto') {
    const p = passo70(v);
    if (!p || p.imprevisto !== (op.acao === 'imprevisto')) return bloqueio('incompativel', 'Essa parada já passou.');
    const o = p.opcoes[op.opcao];
    return !o ? bloqueio('impossivel', 'Essa escolha não existe.') : o.nao ? bloqueio('requisito', `${o.nao}.`) : PERMITIDO;
  }
  if (op.acao === 'reforco') return a.chegou ? bloqueio('incompativel', 'O ano já acabou.') : podePagar70(v, preco70(v, REFORCO70));
  if (!a.chegou) return bloqueio('requisito', 'O ano ainda não acabou.');
  if (op.acao === 'ficar') { const f = ficar70(v); return f.nao ? bloqueio('requisito', f.nao) : PERMITIDO; }
  if (op.acao === 'mais') {
    if (a.anos >= 3) return bloqueio('requisito', 'Três anos é muito tempo longe. É hora de parar.');
    const im = impede70(v, a.quem);
    if (im.length) return bloqueio('requisito', im[0]);
    const r = rotas70(v).find(x => x.r.id === op.rota);
    if (!r || op.rota === a.rota) return bloqueio('impossivel', 'Essa rota não serve agora.');
    if (r.nao) return bloqueio('requisito', r.nao);
    const min = verbaMinima70(v, a.quem) + r.passagem * (1 + a.quem.length);
    return a.caixa >= min ? PERMITIDO : bloqueio('requisito', `O dinheiro não dá: restam ${fmt(a.caixa)} e outro ano pede ${fmt(min)}.`);
  }
  return PERMITIDO;
}

export function fazerViagem70(v: Vida, op: OpViagem70): string {
  const x = estado(v);
  if (op.acao === 'partir') {
    const r = partida(v, op)!, quem = [...new Set(op.quem)], t = v.trabalho.atual, passagem = r.passagem * (1 + quem.length);
    if (passagem) gastar70(v, `Passagem: ${r.r.nome}`, passagem);
    gastar70(v, `Dinheiro da viagem: ${r.r.nome}`, op.verba);
    const a: NaEstrada70 = { desde: v.t, rota: r.r.id, etapa: 0, caixa: op.verba, quem, casa: op.casa, trabalho: op.trabalho, imprevistos: [], gente: [], diario: [], anos: 1 };
    if (op.casa === 'deixar') a.comQuem = op.comQuem;
    if (op.casa === 'alugar') a.rende = casas70(v, quem).find(c => c.id === 'alugar')?.porMes;
    if (t && op.trabalho !== 'nada') { if (op.trabalho === 'licenca') a.vaga = { ...t }; encerrarEmprego(v, op.trabalho === 'licenca' ? 'licença para viajar' : 'saiu para viajar'); v.trabalho.desempregadoDesde = undefined; }
    x.atual = a;
    const nomes = quem.map(id => v.pessoas[id].nome), pets = seusPets(v), bichos = pets.length && !semCasaSua(v) && op.casa !== 'deixar' && !ficam(v, quem).length ? ` ${listaNatural(pets.map(p => p.nome))} ${pets.length > 1 ? 'foram' : 'foi'} junto.` : '';
    const texto = `Partiu para um ano na estrada${nomes.length ? ` com ${listaNatural(nomes)}` : ''}: ${r.r.sobre.charAt(0).toLowerCase()}${r.r.sobre.slice(1)}.${bichos}`;
    escrever(v, { texto, relevancia: 'marco', tema: 'escolha', tom: 'bom', escolha: true, pessoas: quem });
    a.diario.unshift({ t: v.t, texto: `A partida: ${fmt(op.verba)} no bolso e a primeira parada em ${r.r.etapas[0].nome}.` });
    return texto;
  }
  const a = x.atual!;
  switch (op.acao) {
    case 'etapa': case 'imprevisto': return andar(v, a, op.opcao);
    case 'reforco': { const n = preco70(v, REFORCO70); gastar70(v, 'Reforço para a viagem', n); a.caixa += n; return `O dinheiro chegou. Agora são ${fmt(a.caixa)}.`; }
    case 'voltar': return voltar(v);
    case 'ficar': {
      const f = ficar70(v);
      encerrar(v, a, `Ficou: ${f.nome}.`);
      migrar(v, rngDe(v.id, 'viagem70', 'ficar', v.t), f.municipioId!, f.motivo!);
      return `A viagem virou mudança. ${v.biografia[v.biografia.length - 1]?.texto ?? ''}`;
    }
    case 'mais': {
      const r = rotas70(v).find(k => k.r.id === op.rota)!, passagem = r.passagem * (1 + a.quem.length);
      a.caixa -= passagem; a.rota = op.rota; a.etapa = 0; a.desde = v.t; a.anos++; a.chegou = undefined; a.imprevisto = undefined; a.imprevistos = [];
      const perdeu = a.vaga ? ' A licença venceu, e a vaga foi para outra pessoa.' : '';
      if (a.vaga) { a.vaga = undefined; a.trabalho = 'sair'; }
      const texto = `Ficou mais um ano na estrada: ${r.r.sobre.charAt(0).toLowerCase()}${r.r.sobre.slice(1)}.${perdeu}`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', tom: 'bom', escolha: true });
      a.diario.unshift({ t: v.t, texto });
      return texto;
    }
  }
}
registrarExtra38(['viagem70'], dispViagem70 as never, fazerViagem70 as never);

/* ------------------------------------------------------------------ o ano */

/** Antes do ano: quem não decidiu volta; as paradas que faltam se resolvem. */
export function antesDoAno70(v: Vida): void {
  const a = v.viagem70?.atual;
  if (!a) return;
  if (v.justica?.prisao) { encerrar(v, a, 'A viagem acabou antes da hora.'); return; }
  if (a.chegou) { voltar(v); return; }
  a.quem = a.quem.filter(id => viva70(v, id));
  const r = rngDe(v.id, 'viagem70', 'sozinha', v.t);
  for (let k = 0; k < 12; k++) {
    const p = passo70(v);
    if (!p) break;
    const cabem = p.opcoes.map((o, i) => (o.nao ? -1 : i)).filter(i => i >= 0);
    andar(v, a, cabem.length ? r.pick(cabem) : 0);
  }
}
/** Depois do ano: os carimbos, a frase do ano e a hora de decidir. */
export function anoDaViagem70(v: Vida): void {
  const a = v.viagem70?.atual;
  if (!a || a.chegou || v.t <= a.desde) return;
  const rota = rotaDe70(a.rota);
  registrarViagem(v, { destino: rota.nome, paises: [...new Set(rota.etapas.map(e => e.pais))], via: 'viagens', dias: 360 });
  a.chegou = true;
  v.mente.estresse = clamp(v.mente.estresse - 4);
  escrever(v, { texto: `Um ano na estrada: ${listaNatural(rota.etapas.map(e => e.nome))}.${a.gente.length ? ` No caminho ${Math.min(3, a.gente.length) > 1 ? 'ficaram' : 'ficou'} ${listaNatural(a.gente.slice(-3).map(g => g.p.nome))}.` : ''}`, relevancia: 'biografia', tema: 'escolha', tom: 'bom', pessoas: a.quem.filter(id => v.pessoas[id]) });
}
registrarGanchoAntesDoAno43(v => antesDoAno70(v));
registrarGanchoDoAno39(v => anoDaViagem70(v));

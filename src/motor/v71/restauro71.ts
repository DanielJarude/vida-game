/**
 * VIDA 71 · A RESTAURAÇÃO DO CARRO E DA MOTO ANTIGOS. Um parado aparece por uma história da sua vida; você desmonta, decide
 * a peça e quem faz cada parte, pinta, dá a primeira partida e leva ao encontro. No fim, vende, guarda ou promete a alguém.
 *
 * O tempo do projeto anda em meses, doze por ano jogado (`limite`): passou disso, continua no ano seguinte. O dinheiro sai
 * da conta de sempre (`gastar70`). O que fica no bem (`Veiculo.restauro71`) entra no valor de mercado, uma vez só.
 * Estado: `v.restauro71` (opcional). As histórias e as falas moram em `dados/restauro71`; aqui ficam ids e números.
 */
import type { Pessoa, Veiculo, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, moraCom, novoId, parceiro, parentes, tirarBem, vinculosVivos } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { modeloVeiculo, nomeDaVersao, versaoVeiculo, type VersaoVeiculo } from '../dados/bens';
import { sortearNome } from '../dados/nomes';
import { municipio } from '../dados/lugares';
import { VERSOES_DA_EPOCA } from '../eras/base/veiculos';
import { VERSOES_DA_EPOCA_MUNDO } from '../eras/base/veiculosMundo';
import { paisDaVida } from '../mundo/vida';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { versoesNoPais } from '../sistemas/mercado';
import { fatorDeImportado } from '../sistemas/precos';
import { naEstrada70 } from '../sistemas/estrada70';
import { valorDeMercadoDoVeiculo, valorDeVenda } from '../sistemas/veiculos';
import { rodizio53, sortear53 } from '../v53/vistos53';
import { dizer70, gastar70, laco70, humor70, podePagar70, preco70, presoOuMenor70 } from '../v70/efeitos70';
import { ESCONDIDOS71, FALAS71, MEIOS71, ORIGENS71, PECAS71, quem71, sabe71, type Ctx71, type Lugar71, type OpAchado71, type OpMeio71, type P71, type Papel71 } from './dados/restauro71';
import { retrato71, sortear71 } from './retrato71';

export type { P71 } from './dados/restauro71';
export interface Parte71 { est: number; visto?: boolean; fora?: boolean; peca?: 'orig' | 'adapt'; chega?: number; q?: number; quem?: string }
/** Um parado que apareceu neste ano. */
export interface Parado71 { origem: string; quem?: string; vend: string; versao: string; ano: number; preco: number; olhadas: number; est: Partial<Record<P71, number>>; visto: P71[]; cor: number }
export type Fase71 = 'desmonte' | 'obra' | 'pintura' | 'partida' | 'encontro' | 'premio';
export interface Nota71 { n: 'originalidade' | 'estilo' | 'acabamento' | 'mecanica' | 'historia'; v: number }
export interface Obra71 {
  bemId: string; origem?: string; quem?: string; vend?: string; fase: Fase71; t: number;
  /** Os meses do projeto: o de agora e até onde este ano vai. */
  m: number; limite: number;
  partes: Partial<Record<P71, Parte71>>; pressa?: boolean; sobras: number; gasto: number; mao: number; hist: number;
  achado?: { id: string; op?: string }; meios: { id: string; op?: string; quem?: string }[];
  ajudou: string[]; orig: number; cor?: number; dois?: boolean; pintura?: number;
  bat: number; afogou?: number; quase?: boolean; terra?: boolean; som?: string; ligou?: 'chave' | 'empurrao';
  cat?: 'orig' | 'jeito'; ida?: string; quebrou?: boolean; notas?: Nota71[]; total?: number; lugar?: number; rival?: string;
  log: { m: number; x: string }[];
}
export interface Restauro71 {
  desde: number;
  /** Quantas partes você já fez com as próprias mãos na vida. */
  mao: number;
  achados?: { t: number; lista: Parado71[] };
  obra?: Obra71;
  feitos: { t: number; nome: string; ano: number; total: number; lugar: number; fim: 'vendeu' | 'guardou' | 'prometeu' | 'desistiu'; quem: string[] }[];
}
export type OpRestauro71 =
  | { o: 'restauro71'; acao: 'procurar' | 'contas' | 'empurrar' | 'encontro_ir' | 'desistir' | 'vender' | 'guardar' }
  | { o: 'restauro71'; acao: 'olhar'; k: number; parte: P71 } | { o: 'restauro71'; acao: 'comprar'; k: number } | { o: 'restauro71'; acao: 'abrir'; bem: string }
  | { o: 'restauro71'; acao: 'jeito'; pressa: boolean } | { o: 'restauro71'; acao: 'tirar'; parte: P71 } | { o: 'restauro71'; acao: 'achado' | 'meio'; op: string }
  | { o: 'restauro71'; acao: 'peca'; parte: P71; tipo: 'orig' | 'adapt' } | { o: 'restauro71'; acao: 'fazer'; parte: P71; quem: string }
  | { o: 'restauro71'; acao: 'pintar'; cor: number; dois: boolean; onde: 'cabine' | 'casa' } | { o: 'restauro71'; acao: 'chave'; pis: number; afog: 'puxado' | 'meio' | 'solto' }
  | { o: 'restauro71'; acao: 'encontro'; cat: 'orig' | 'jeito'; ida: string } | { o: 'restauro71'; acao: 'prometer'; quem: string };

/* ------------------------------------------------------------------ a máquina */

export const NOME_PARTE71 = (k: P71, moto: boolean): string => (moto ? { lataria: 'Tanque e quadro', motor: 'Motor', eletrica: 'Elétrica', interior: '' } : { lataria: 'Lataria', motor: 'Motor', eletrica: 'Elétrica', interior: 'Interior' })[k];
export const partesDe71 = (moto: boolean): P71[] => (moto ? ['lataria', 'motor', 'eletrica'] : ['lataria', 'motor', 'eletrica', 'interior']);
export const CORES71: [string, string][] = [['creme', '#e8d9b0'], ['azul-celeste', '#7fa9c9'], ['verde-água', '#86bcab'], ['amarelo', '#e2a53a'], ['vermelho', '#b9372c'], ['vinho', '#7a2230'], ['cinza-chumbo', '#54575c'], ['branco', '#ecebe6'], ['preto', '#26262a'], ['verde-escuro', '#2f5a45']];
/** Os que rodaram o mundo: existem parados em qualquer país do jogo. */
const DO_MUNDO = new Set(['epm_ford_t', 'epm_ford_a', 'epm_vw_beetle', 'epm_vespa', 'epm_honda_supercub']);
type Candidato = { x: VersaoVeiculo; de: number; ate: number };
/** O que pode estar parado por aí: modelos do catálogo com vinte e dois anos ou mais, do mercado deste país. */
export function candidatos71(v: Vida): Candidato[] {
  const ano = anoDe(v.t), pais = paisDaVida(v), out: Candidato[] = [];
  const tem = new Set<string>();
  const por = (x: VersaoVeiculo, de: number, ate: number) => { const fim = Math.min(ate, ano - 22); if (fim >= de && !tem.has(x.id)) { tem.add(x.id); out.push({ x, de, ate: fim }); } };
  for (const x of versoesNoPais(pais)) if (x.ano !== undefined && (x.classe === 'classico' || x.classe === 'moto_classica')) por(x, x.ano, x.ano);
  for (const x of [...(pais === 'BR' ? VERSOES_DA_EPOCA : []), ...VERSOES_DA_EPOCA_MUNDO]) {
    const c = modeloVeiculo(x.classe).categoria;
    if ((c === 'carro' || c === 'moto') && ((x.mercados as readonly string[] | undefined)?.includes(pais) || DO_MUNDO.has(x.id))) por(x, x.epoca[0], Math.min(x.epoca[1], x.epoca[0] + 30));
  }
  return out;
}
export const ehMoto71 = (versaoId?: string): boolean => { const x = versaoVeiculo(versaoId); return !!x && modeloVeiculo(x.classe).categoria === 'moto'; };
/** Quanto vale um igual, pronto, aqui: a régua de todos os preços da obra. */
export const regua71 = (v: Vida, versaoId?: string): number => Math.max(4000, (versaoVeiculo(versaoId)?.preco ?? 60000) * fatorDeImportado(paisDaVida(v), 0.6));
/** A obra de um caro custa mais, sem acompanhar o preço dele de ponta a ponta. */
const escala = (v: Vida, versaoId?: string) => Math.pow(regua71(v, versaoId) / 78000, 0.85);
const red = (n: number) => { const p = n >= 10000 ? 500 : n >= 1000 ? 50 : 10; return Math.max(p, Math.round(n / p) * p); };
const BASE: Record<P71, { orig: number; espera: number }> = { lataria: { orig: 17000, espera: 2 }, motor: { orig: 21000, espera: 4 }, eletrica: { orig: 7000, espera: 1 }, interior: { orig: 12000, espera: 3 } };
const falta = (p: Parte71) => (100 - p.est) / 80;

/* ------------------------------------------------------------------ ler o projeto */

const estado = (v: Vida): Restauro71 => (v.restauro71 ??= { desde: v.t, mao: 0, feitos: [] });
export const obra71 = (v: Vida): Obra71 | undefined => v.restauro71?.obra;
export const carroDaObra71 = (v: Vida): Veiculo | undefined => { const o = obra71(v); return o && v.financas.bens.find((b): b is Veiculo => b.tipo === 'veiculo' && b.id === o.bemId); };
export const precoPeca71 = (v: Vida, k: P71, t: 'orig' | 'adapt'): number => { const o = obra71(v)!, b = carroDaObra71(v); return red(BASE[k].orig * falta(o.partes[k]!) * (t === 'orig' ? 1 : 0.35) * escala(v, b?.versaoId)); };
export const precoOficina71 = (v: Vida, k: P71): number => { const o = obra71(v)!, b = carroDaObra71(v); return red((BASE[k].orig * 0.55 + 2500) * falta(o.partes[k]!) * escala(v, b?.versaoId)); };
export const precoPintura71 = (v: Vida, onde: 'cabine' | 'casa'): number => red((onde === 'cabine' ? 6500 : 1800) * escala(v, carroDaObra71(v)?.versaoId));
export const esperaDaPeca71 = (k: P71) => BASE[k].espera;
const nomeCurto = (versaoId?: string) => versaoVeiculo(versaoId)?.modelo ?? 'antigo';
const art = (versaoId?: string): 'o' | 'a' => versaoVeiculo(versaoId)?.artigo ?? 'o';

function ctx(v: Vida, x: { origem?: string; quem?: string; vend?: string; versao?: string; ano?: number }, o?: Obra71): Ctx71 {
  return { v, r: retrato71(v), ano: anoDe(v.t), nome: nomeCurto(x.versao), art: art(x.versao), anoCarro: x.ano ?? anoDe(v.t) - 40, moto: ehMoto71(x.versao), q: x.quem ? v.pessoas[x.quem] : undefined, vend: x.vend ?? '', origem: x.origem ?? 'seu', gasto: o?.gasto ?? 0, ajudou: o?.ajudou ?? [] };
}
export function ctxDaObra71(v: Vida): Ctx71 { const o = obra71(v)!, b = carroDaObra71(v); return ctx(v, { origem: o.origem, quem: o.quem, vend: o.vend, versao: b?.versaoId, ano: b?.anoFabricacao }, o); }
const dizMeses = (n: number) => `${n} ${n === 1 ? 'mês' : 'meses'}`;
export const falarMeses71 = dizMeses;

/* ------------------------------------------------------------------ procurar */

export interface ParadoNaTela71 extends Parado71 { titulo: string; historia: string; onde: Lugar71; nome: string; moto: boolean; barganha: boolean; pista: Partial<Record<P71, string>>; pessoa?: Pessoa }
const PISTA: Record<P71, (n: number, moto: boolean, k: number) => string> = {
  lataria: (n, moto, k) => (n < 25 ? [`Dá para pôr a mão ${moto ? 'por dentro do tanque, pelo lado de fora' : 'pelo assoalho e sentir o chão'}.`, 'A ferrugem está segurando a tinta, e não o contrário.'] : n < 45 ? ['Ferrugem só por fora. A estrutura está inteira.', 'Bolhas na pintura, do tamanho de moedas.'] : ['Uns furinhos embaixo e a marca de um poste.', 'Amassados de estacionamento e mais nada.'])[k % 2],
  motor: (n, _m, k) => (n < 25 ? ['Travado. Não gira nem com duas pessoas e um palavrão.', 'Saiu água de onde devia sair óleo.'] : n < 45 ? ['Gira com má vontade e range no fim da volta.', 'Falta uma vela, e há um ninho de vespa no lugar.'] : ['Gira pesado. Dormiu muito, mas dormiu inteiro.', 'O óleo está escuro e no nível.'])[k % 2],
  eletrica: (n, _m, k) => (n < 25 ? ['Um rato morou aqui e comeu tudo que era fio.', 'Os fios esfarelam na mão.'] : n < 45 ? ['Emenda com fita isolante. Muita fita isolante.', 'O farol acende quando se pisa no freio.'] : ['Buzina sozinha de vez em quando. O resto funciona.', 'Só os fusíveis queimados, todos eles.'])[k % 2],
  interior: (n, _m, k) => (n < 25 ? ['Do banco sobraram as molas. Uma delas quase pegou você.', 'O teto forrado desceu e virou cortina.'] : n < 45 ? ['O tecido rasga só de olhar.', 'Cheira a porão e a cachorro molhado.'] : ['O estofado rachou, mas está todo lá.', 'O painel perdeu dois botões e a paciência.'])[k % 2]
};
export function pista71(origem: string | undefined, k: P71, est: number, moto: boolean): string {
  return ORIGENS71.find(o => o.id === origem)?.pista?.[k] ?? PISTA[k](est, moto, est + k.length);
}
export function paradosNaTela71(v: Vida): ParadoNaTela71[] {
  const a = v.restauro71?.achados;
  if (!a || a.t !== v.t) return [];
  return a.lista.flatMap(x => {
    const o = ORIGENS71.find(y => y.id === x.origem), ver = versaoVeiculo(x.versao);
    if (!o || !ver || (x.quem && !v.pessoas[x.quem])) return [];
    const c = ctx(v, x), moto = c.moto;
    return [{ ...x, titulo: o.titulo(c), historia: o.historia(c), onde: o.onde, nome: nomeDaVersao(ver), moto, barganha: o.barganha, pista: Object.fromEntries(partesDe71(moto).map(k => [k, pista71(x.origem, k, x.est[k]!, moto)])), pessoa: c.q }];
  });
}
function procurar(v: Vida): string {
  const s = estado(v), r = rngDe(v.id, 'restauro71', v.t), ano = anoDe(v.t), ret = retrato71(v), cands = candidatos71(v), lista: Parado71[] = [], usados = new Set<string>();
  // O bolso puxa: quem tem pouco ouve falar dos baratos; o raro só aparece para quem pode pensar nele.
  const teto = Math.max(45000, ret.dinheiro * 2.5);
  const serve = (o: (typeof ORIGENS71)[number], q?: Pessoa) => { const [a, b] = o.anos?.(v, q) ?? [1900, 9999]; return cands.filter(c => !usados.has(c.x.id) && Math.max(a, c.de) <= Math.min(b, c.ate)).map(c => ({ ...c, de: Math.max(a, c.de), ate: Math.min(b, c.ate) })); };
  for (let n = 0; n < 3; n++) {
    const pool = ORIGENS71.flatMap(o => {
      if (lista.some(l => l.origem === o.id) || (o.cabe && !o.cabe(v, ret))) return [];
      const q = o.quem ? o.quem(v) : undefined;
      if (o.quem && !q) return [];
      if (q && lista.some(l => l.quem === q.id)) return [];
      const m = serve(o, q ?? undefined);
      return m.length ? [{ id: o.id, peso: o.peso, o, q: q ?? undefined, m }] : [];
    });
    const e = sortear53(v, '71origem', pool, x => x.id, r, ano, { peso: x => x.peso, regra: { espera: 8 } });
    if (!e) break;
    const c = r.weighted(e.m, y => (y.x.pesoUsado ?? 1) * (regua71(v, y.x.id) <= teto ? 1 : 0.02) * ((v.restauro71?.feitos ?? []).some(f => f.nome === nomeDaVersao(y.x)) ? 0.2 : 1))!;
    usados.add(c.x.id);
    const moto = modeloVeiculo(c.x.classe).categoria === 'moto', est: Partial<Record<P71, number>> = {};
    for (const k of partesDe71(moto)) est[k] = Math.round(clamp(r.int(14, 50) + (e.o.estado?.[k] ?? 0), 8, 64));
    const media = partesDe71(moto).reduce((t, k) => t + est[k]!, 0) / partesDe71(moto).length, P = regua71(v, c.x.id);
    const mun = municipio(v.moradia.municipioId), g = r.pick(['masculino', 'feminino'] as const);
    lista.push({ origem: e.id, quem: e.q?.id, vend: sortearNome(r, g, ano - r.int(35, 70), mun.pais, mun.pais === 'BR' ? mun.uf : undefined), versao: c.x.id, ano: r.int(c.de, c.ate), preco: red(P * 0.12 * Math.pow(P / 78000, 0.25) * (0.6 + media / 60) * e.o.preco), olhadas: moto ? Math.min(2, e.o.olhadas) : e.o.olhadas, est, visto: [], cor: r.int(0, CORES71.length - 1) });
  }
  s.achados = { t: v.t, lista };
  return lista.length ? `Você perguntou por aí, e ${lista.length === 1 ? 'apareceu um' : `apareceram ${lista.length}`}.` : 'Ninguém sabe de nenhum parado por aqui neste ano.';
}

/* ------------------------------------------------------------------ quem pode ajudar */

export interface Ajudante71 { id: string; p?: Pessoa; nome: string; papel: Papel71; meses: number; nota: number; custo: number; porque: string; laco: number }
const PESADO: P71[] = ['lataria', 'motor'];
/** A nota de um trabalho feito em casa: a mão que você já tem e o que a companhia sabe. */
const notaDe = (v: Vida, o: Obra71, saber: number) => Math.min(92, Math.round(57 + Math.min(4, o.mao + Math.min(2, (v.restauro71?.mao ?? 0) / 4)) * 7 + saber + (v.trabalho.atual?.ocupacaoId === 'mecanico' ? 14 : 0)));
export function ajudantes71(v: Vida, k: P71): Ajudante71[] {
  const o = obra71(v)!, eu = retrato71(v), extra = Math.max(0, (o.partes[k]!.chega ?? 0) - o.m) + (o.sobras > 0 ? 1 : 0) + (k === 'eletrica' && o.partes.interior?.q !== undefined ? 1 : 0);
  const pesado = PESADO.includes(k), casa = new Set(moraCom(v).map(p => p.id)), par = parceiro(v)?.p.id, out: (Ajudante71 & { peso: number })[] = [];
  for (const { p, vin } of vinculosVivos(v)) {
    const i = idadePessoa(v, p);
    if (p.especie || !p.nome || i < 7 || vin.ruptura || vin.tensao >= 65 || (p.municipioId !== v.moradia.municipioId && !casa.has(p.id))) continue;
    if (!vin.parentesco && p.id !== par && vin.proximidade < 45) continue;
    if (vin.romance?.secreto || (vin.romance && p.id !== par)) continue;
    const doente = p.saude < 35 || p.condicoes?.some(c => c.diagnosticada && c.gravidade >= 3);
    if ((pesado && (i < 12 || i >= 76 || doente)) || o.ajudou.filter(x => x === p.id).length >= 2) continue;
    const s = sabe71(p), saber = s.parte[k], px = vin.parentesco;
    const papel: Papel71 = s.papel && saber >= 10 ? s.papel : i < 12 ? 'crianca' : px === 'pai' || px === 'mae' ? 'pais' : px === 'avo' ? 'avo' : p.id === par ? 'par' : i < 20 ? 'jovem' : px === 'irmao' || px === 'meio_irmao' ? 'irmao' : 'amigo';
    const meses = (i >= 70 || i < 12 ? 3 : 2) + extra;
    const porque = s.porque && saber > 0 ? s.porque : i < 12 ? 'cabe onde ninguém cabe' : i >= 70 ? 'devagar, com tempo para conversar' : casa.has(p.id) ? 'já está em casa' : vin.parentesco ? 'vem aos sábados' : 'topa por amizade';
    out.push({ id: p.id, p, nome: px ? quem71(v, p) : p.nome, papel, meses, nota: notaDe(v, o, saber - (i < 12 ? 4 : 0)), custo: 0, porque, laco: vin.parentesco || p.id === par ? 6 : 4, peso: saber * 3 + vin.proximidade / 4 + (px === 'pai' || px === 'mae' ? 12 : 0) + (p.id === o.quem ? 25 : 0) + (casa.has(p.id) ? 6 : 0) - o.ajudou.filter(x => x === p.id).length * 22 });
  }
  const lista: Ajudante71[] = out.sort((a, b) => b.peso - a.peso).slice(0, 3).map(({ peso: _p, ...x }) => x);
  if (!(pesado && (eu.fragil || eu.idade >= 76))) lista.push({ id: 'eu', nome: 'Você', papel: 'so', meses: 3 + extra, nota: notaDe(v, o, 0), custo: 0, porque: 'no seu ritmo', laco: 0 });
  lista.push({ id: 'oficina', nome: 'Oficina', papel: 'oficina', meses: 1 + extra, nota: 93, custo: precoOficina71(v, k), porque: '', laco: 0 });
  return lista;
}

/* ------------------------------------------------------------------ o escondido e o meio */

export function escondido71(v: Vida): { texto: string; ops: OpAchado71[]; feito?: string } | undefined {
  const o = obra71(v), d = o?.achado && ESCONDIDOS71.find(x => x.id === o.achado!.id);
  if (!o || !d || (!o.achado!.op && o.quem && !v.pessoas[o.quem])) return undefined;
  const c = ctxDaObra71(v);
  if (o.achado!.op) return { texto: '', ops: [], feito: o.achado!.op };
  return { texto: d.t(c), ops: d.ops(c) };
}
export function meio71(v: Vida): { id: string; titulo: string; texto: string; pessoa?: Pessoa; ops: (OpMeio71 & { efeito: string; custoReal: number })[] } | undefined {
  const o = obra71(v), a = o?.meios.find(x => !x.op), d = a && MEIOS71.find(x => x.id === a.id);
  if (!o || !a || !d) return undefined;
  const c = ctxDaObra71(v), p = a.quem ? v.pessoas[a.quem] : undefined;
  if (a.quem && !p?.vivo) return undefined;
  const pp = p ?? ({ nome: '' } as Pessoa);
  return { id: a.id, titulo: d.titulo, texto: d.t(c, pp), pessoa: p, ops: d.ops(c, pp).filter(x => x.quando !== false).map(x => {
    const custoReal = x.custo ? preco70(v, x.custo) * Math.sign(x.custo) : 0;
    const t = [x.meses ? `Leva ${dizMeses(x.meses)}` : '', x.custo || x.laco || x.feliz || x.estresse ? dizer70({ custo: x.custo, a: x.laco, feliz: x.feliz, estresse: x.estresse }, { a: p?.nome ?? '', laco: 'o laço com' }, Math.abs(custoReal)).replace(/\.$/, '') : '', x.capricho ? (x.capricho > 0 ? 'A lataria fica melhor' : 'A lataria perde capricho') : '', x.mao ? 'Sua mão melhora' : '', x.hist ? (x.hist > 0 ? 'Conta na história' : 'Perde um pedaço da história') : ''].filter(Boolean).join('. ');
    return { ...x, custoReal, efeito: t ? `${t}.` : 'Nada muda agora.' };
  }) };
}
function sortearMeio(v: Vida): void {
  const o = obra71(v)!, c = ctxDaObra71(v), r = rngDe(v.id, 'meio71', o.bemId, o.meios.length, v.t);
  const pool = MEIOS71.flatMap(m => { if (m.quando && !m.quando(c)) return []; const p = m.quem?.(c); if (m.quem && !p) return []; return [{ ...m, quando: undefined, pid: p?.id }]; });
  const e = sortear71(v, 'meio', pool.map(x => ({ ...x, regra: { espera: 10 } })), c, r);
  if (e) o.meios.push({ id: e.id, quem: e.pid });
}

/* ------------------------------------------------------------------ a primeira partida */

/** Depois de uns 1988, o ar e a gasolina quem mede é a máquina: no lugar do afogador, a bomba. */
export const injetado71 = (v: Vida): boolean => (carroDaObra71(v)?.anoFabricacao ?? 1960) >= 1988;
const precisaPisar = (o: Obra71) => (o.partes.motor!.q! < 65 ? 3 : 2);
export const cargaDaBateria71 = (o: Obra71) => o.bat;

/* ------------------------------------------------------------------ o encontro */

export interface Ida71 { id: string; rotulo: string; efeito: string; custo: number; p?: Pessoa }
const mecanica = (o: Obra71) => (o.partes.motor!.q! + o.partes.eletrica!.q!) / 2;
export function idas71(v: Vida): Ida71[] {
  const o = obra71(v)!, moto = ehMoto71(carroDaObra71(v)?.versaoId), fraco = mecanica(o) < 70, risco = fraco ? 'O motor ainda falha: não deve aguentar a estrada' : 'Chegar rodando conta pontos';
  const ids: string[] = [];
  const quer = (id?: string) => { const p = id ? v.pessoas[id] : undefined; if (p?.vivo && v.vinculos[p.id] && !v.vinculos[p.id].ruptura && !ids.includes(p.id) && idadePessoa(v, p) >= (moto ? 12 : 5) && idadePessoa(v, p) < (moto ? 75 : 101) && (p.municipioId === v.moradia.municipioId || moraCom(v).includes(p))) ids.push(p.id); };
  quer(o.quem); for (const id of [...new Set(o.ajudou)]) quer(id); quer(parceiro(v)?.p.id); for (const f of filhos(v)) quer(f.id);
  const gente = ids.slice(0, 3).map(id => { const p = v.pessoas[id]; return { id, rotulo: moto ? `Rodando, com ${quem71(v, p)} na garupa` : `Rodando, com ${quem71(v, p)} do lado`, efeito: `${risco}${id === o.quem ? '. A história é também de quem vai junto' : ''}. O laço melhora`, custo: 0, p }; });
  return [...gente, { id: 'so', rotulo: gente.length ? 'Rodando, sem companhia' : 'Rodando', efeito: risco, custo: 0 }, { id: 'caminhao', rotulo: 'De caminhão', efeito: 'Chega limpo e inteiro. Chega sem história', custo: preco70(v, 900) }];
}
/** Antes dos anos 1960, a festa é o desfile da cidade. */
export const nomeDoEncontro71 = (v: Vida): string => (anoDe(v.t) < 1960 ? 'o desfile da cidade' : 'o encontro de antigos');
/** Quanto a restauração mexe no valor de mercado (o `estado` já conta o acabamento). */
export function fatorDaObra71(o: Obra71): number { const k = Object.values(o.partes), n = k.filter(p => p!.peca === 'orig').length / k.length; return Math.round((0.75 + 0.2 * n) * (o.lugar === 1 ? 1.1 : 1) * 1000) / 1000; }
const caixas = (o: Obra71) => o.gasto * 0.42;

/* ------------------------------------------------------------------ o que dá para fazer */

const cheio = (o: Obra71) => o.m >= o.limite;

const cabeAno = (o: Obra71): Veredito => (o.m < o.limite ? PERMITIDO : bloqueio('requisito', 'Os doze meses deste ano já foram para a obra. Ela continua no ano que vem.'));
export const dispRestauro71 = (v: Vida, op: OpRestauro71): Veredito => {
  const nao = presoOuMenor70(v, idade(v), 18);
  if (nao) return nao;
  if (naEstrada70(v)) return bloqueio('incompativel', 'Você está na estrada: isso espera a volta.');
  const s = v.restauro71, o = s?.obra;
  if (op.acao === 'procurar') return o ? bloqueio('incompativel', 'Uma obra de cada vez.') : s?.achados?.t === v.t ? bloqueio('incompativel', 'Você já procurou neste ano.') : PERMITIDO;
  if (op.acao === 'olhar' || op.acao === 'comprar') {
    const x = s?.achados?.t === v.t ? s.achados.lista[op.k] : undefined;
    if (!x || o) return bloqueio('impossivel', o ? 'Uma obra de cada vez.' : 'Já não está mais à venda.');
    if (op.acao === 'olhar') return x.visto.includes(op.parte) || x.est[op.parte] === undefined ? bloqueio('incompativel', 'Você já olhou.') : x.visto.length >= x.olhadas ? bloqueio('requisito', 'Não deixam olhar mais.') : PERMITIDO;
    return podePagar70(v, x.preco);
  }
  if (op.acao === 'abrir') {
    const b = v.financas.bens.find((y): y is Veiculo => y.tipo === 'veiculo' && y.id === op.bem);
    if (!b || modeloVeiculo(b.modeloId).segmento !== 'classico') return bloqueio('impossivel', 'Só um clássico seu.');
    if (o) return bloqueio('incompativel', 'Uma obra de cada vez.');
    if (b.local || b.garagem) return bloqueio('incompativel', 'Está guardado longe: primeiro, trazer.');
    if (b.bloqueio) return bloqueio('incompativel', 'A Justiça bloqueou este bem.');
    return b.estado < 60 ? PERMITIDO : bloqueio('incompativel', 'Está bom demais para desmontar inteiro.');
  }
  const b = carroDaObra71(v);
  if (!o || !b) return bloqueio('impossivel', 'Não há obra aberta.');
  if (b.bloqueio) return bloqueio('incompativel', 'A Justiça bloqueou este bem: a obra espera.');
  if (b.local) return bloqueio('incompativel', `Ficou em ${municipio(b.local).nome}. Para continuar, traga pela garagem.`);
  if (op.acao === 'desistir') return o.fase === 'premio' ? bloqueio('impossivel', 'Já está pronto.') : PERMITIDO;
  if (op.acao === 'meio') { const m = meio71(v)?.ops.find(x => x.id === op.op); return m ? podePagar70(v, Math.max(0, m.custoReal)) : bloqueio('impossivel', 'Isso já passou.'); }
  if (o.meios.some(x => !x.op) && meio71(v)) return bloqueio('requisito', 'Primeiro, responda ao que está esperando.');
  const p = 'parte' in op ? o.partes[op.parte] : undefined, fase = (f: Fase71) => (o.fase === f ? undefined : bloqueio('impossivel', 'Essa etapa já passou.'));
  switch (op.acao) {
    case 'jeito': return fase('desmonte') ?? (o.pressa !== undefined ? bloqueio('incompativel', 'Já começou.') : PERMITIDO);
    case 'tirar': return fase('desmonte') ?? (o.pressa === undefined ? bloqueio('requisito', 'Primeiro, decida como desmontar.') : !p || p.fora ? bloqueio('incompativel', 'Já está fora.') : PERMITIDO);
    case 'achado': return escondido71(v)?.ops.some(x => x.id === op.op) ? PERMITIDO : bloqueio('impossivel', 'Isso já foi decidido.');
    case 'contas': return fase('desmonte') ?? (Object.values(o.partes).some(x => !x!.fora) ? bloqueio('requisito', 'Falta tirar alguma parte.') : escondido71(v)?.ops.length ? bloqueio('requisito', 'Falta decidir o que fazer com o que apareceu.') : PERMITIDO);
    case 'peca': return fase('obra') ?? (!p || p.peca ? bloqueio('incompativel', 'A peça já foi escolhida.') : podePagar70(v, precoPeca71(v, op.parte, op.tipo)));
    case 'fazer': { const a = p?.peca && p.q === undefined ? ajudantes71(v, op.parte).find(x => x.id === op.quem) : undefined; return fase('obra') ?? (!a ? bloqueio('impossivel', 'Assim não dá mais.') : cheio(o) ? cabeAno(o) : podePagar70(v, a.custo)); }
    case 'pintar': return fase('pintura') ?? (!CORES71[op.cor] ? bloqueio('impossivel', 'Essa cor não existe.') : cheio(o) ? cabeAno(o) : podePagar70(v, precoPintura71(v, op.onde)));
    case 'chave': return fase('partida') ?? (o.ligou ? bloqueio('incompativel', 'Já está funcionando.') : o.bat <= 0 ? bloqueio('requisito', 'A bateria acabou.') : PERMITIDO);
    case 'empurrar': return fase('partida') ?? (o.ligou || o.bat > 0 ? bloqueio('incompativel', 'Ainda há bateria.') : PERMITIDO);
    case 'encontro_ir': return fase('partida') ?? (o.ligou ? PERMITIDO : bloqueio('requisito', 'Primeiro, precisa pegar.'));
    case 'encontro': { const i = idas71(v).find(x => x.id === op.ida); return fase('encontro') ?? (i ? podePagar70(v, i.custo) : bloqueio('impossivel', 'Essa companhia não pode ir.')); }
    case 'vender': case 'guardar': return fase('premio') ?? PERMITIDO;
    case 'prometer': return fase('premio') ?? (prometidos71(v).some(x => x.id === op.quem) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não pode receber.'));
  }
};
/** Quem pode ficar com ele um dia. */
export const prometidos71 = (v: Vida): Pessoa[] => [...filhos(v), ...parentes(v, 'neto')].filter(p => p.vivo && idadePessoa(v, p) >= 4 && !v.vinculos[p.id]?.ruptura).slice(0, 4);

/* ------------------------------------------------------------------ fazer */

const nota = (o: Obra71, x: string) => { o.log = [{ m: o.m, x }, ...o.log].slice(0, 8); };
/** O que o bem vale enquanto está em pedaços: o que alguém pagaria pelas caixas. */
const reavaliar = (v: Vida, o: Obra71) => { const b = carroDaObra71(v); if (b?.restauro71?.aberto !== undefined) { b.restauro71.aberto = Math.round(caixas(o)); b.valor = b.restauro71.aberto; } };
const pagarObra = (v: Vida, o: Obra71, rotulo: string, valor: number) => { gastar70(v, rotulo, valor); o.gasto += valor; reavaliar(v, o); };
function abrirObra(v: Vida, b: Veiculo, x: Partial<Parado71>, gasto: number): Obra71 {
  const moto = ehMoto71(b.versaoId) || modeloVeiculo(b.modeloId).categoria === 'moto', s = estado(v), r = rngDe(v.id, 'obra71', b.id);
  const partes: Obra71['partes'] = {};
  for (const k of partesDe71(moto)) partes[k] = { est: x.est?.[k] ?? Math.round(clamp(b.estado + r.int(-14, 8), 8, 64)), ...(x.visto?.includes(k) ? { visto: true } : {}) };
  const o: Obra71 = { bemId: b.id, origem: x.origem, quem: x.quem, vend: x.vend, fase: 'desmonte', t: v.t, m: 0, limite: 12, partes, sobras: 0, gasto, mao: 0, hist: ORIGENS71.find(y => y.id === x.origem)?.hist ?? 58, meios: [], ajudou: [], orig: x.cor ?? r.int(0, CORES71.length - 1), bat: 4, log: [] };
  s.obra = o; s.achados = undefined;
  b.parado = true; b.problema = undefined;
  b.restauro71 = { aberto: Math.round(caixas(o)) }; b.valor = b.restauro71.aberto!;
  return o;
}
/** A obra acaba sem festa: o carro foi vendido, perdido ou levado. */
function encerrar(v: Vida, fim: 'vendeu' | 'guardou' | 'prometeu' | 'desistiu', b?: Veiculo): void {
  const s = estado(v), o = s.obra; if (!o) return;
  s.feitos = [...s.feitos, { t: v.t, nome: b ? nomeDaVersao(versaoVeiculo(b.versaoId) ?? { marca: '', modelo: b.nome } as VersaoVeiculo).trim() : 'um antigo', ano: b?.anoFabricacao ?? 0, total: o.total ?? 0, lugar: o.lugar ?? 0, fim, quem: [...new Set(o.ajudou)] }].slice(-12);
  s.mao += Object.values(o.partes).filter(p => p!.quem && p!.quem !== 'oficina').length;
  s.obra = undefined;
}
const media = (l: number[]) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);

function julgar(v: Vida, o: Obra71, cat: 'orig' | 'jeito', ida: string): string {
  const p = o.partes, ks = Object.values(p) as Parte71[], mec = mecanica(o), quebrou = ida !== 'caminhao' && mec < 70, q = ida !== 'caminhao' && ida !== 'so' ? v.pessoas[ida] : undefined;
  const orig = clamp(media(ks.map(x => (x.peca === 'orig' ? 100 : 38))) - (o.cor !== o.orig ? 16 : 0) - (o.dois ? 10 : 0));
  const acab = media([p.lataria!.q!, o.pintura!, ...(p.interior ? [p.interior.q!] : [])]);
  const hist = clamp(o.hist + Math.min(9, new Set(o.ajudou).size * 3) + (q ? (q.id === o.quem ? 12 : 5) : 0) + (ida !== 'caminhao' && !quebrou ? 5 : 0));
  const l: Nota71[] = [cat === 'orig' ? { n: 'originalidade', v: orig } : { n: 'estilo', v: clamp(acab + (o.dois ? 6 : 0) + (o.cor !== o.orig ? 5 : 0)) }, { n: 'acabamento', v: acab }, { n: 'mecanica', v: clamp(mec - (quebrou ? 22 : 0)) }, { n: 'historia', v: hist }];
  for (const x of l) x.v = Math.round(x.v);
  o.cat = cat; o.ida = ida; o.quebrou = quebrou || undefined; o.notas = l; o.total = Math.round(media(l.map(x => x.v)));
  o.lugar = o.total >= 86 ? 1 : o.total >= 79 ? 2 : o.total >= 72 ? 3 : 4 + (100 - o.total) % 7;
  const r = rngDe(v.id, 'rival71', o.bemId), c = candidatos71(v).filter(x => x.x.id !== carroDaObra71(v)?.versaoId && (modeloVeiculo(x.x.classe).categoria === 'moto') === ehMoto71(carroDaObra71(v)?.versaoId));
  o.rival = c.length ? r.weighted(c, x => x.x.pesoUsado ?? 1)!.x.id : undefined;
  o.fase = 'premio';
  const b = carroDaObra71(v)!, nome = `${art(b.versaoId)} ${nomeCurto(b.versaoId)}`;
  b.estado = Math.min(97, o.total + 4); b.tRevisao = v.t;
  b.restauro71 = { ano: anoDe(v.t), nota: o.total, lugar: o.lugar, fator: fatorDaObra71(o), quem: [...new Set(o.ajudou)], ...(o.achado?.op ? { achado: o.achado.id } : {}) };
  b.cor = CORES71[o.cor!][1]; b.corNome = CORES71[o.cor!][0]; b.parado = false; b.precoPago = Math.round(o.gasto);
  b.valor = valorPronto71(v, b);
  (b.historia ??= []).push({ t: v.t, texto: `Restaurad${art(b.versaoId)}${o.lugar < 4 ? `, ${o.lugar}º lugar ${anoDe(v.t) < 1960 ? 'no desfile' : 'no encontro'}` : ''}. ${o.ajudou.length ? `Trabalharam ${[...new Set(o.ajudou)].map(id => v.pessoas[id]?.nome).filter(Boolean).join(', ')} e você.` : 'Feito por você.'}` });
  if (quebrou) pagarObra(v, o, `Guincho: ${nome.slice(2)}`, preco70(v, 600));
  if (q) { laco70(v, q.id, 4); lembrarCom(v, q.id, `Foi com você no ${nomeCurto(b.versaoId)}, ${b.anoFabricacao}, para ${nomeDoEncontro71(v)}.`, 'ritual', 2); }
  humor70(v, { feliz: o.lugar === 1 ? 10 : o.lugar < 4 ? 7 : 4, estresse: -4 });
  escrever(v, { texto: `Restaurou ${nome}, de ${b.anoFabricacao}${o.lugar === 1 ? `, e ganhou ${nomeDoEncontro71(v)}` : o.lugar < 4 ? `, e ficou em ${o.lugar}º n${nomeDoEncontro71(v)}` : ''}.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom', pessoas: [...new Set([...(q ? [q.id] : []), ...o.ajudou])].slice(0, 6), escolha: true });
  return quebrou ? 'No meio do caminho o motor ferveu. O guincho chegou buzinando.' : o.lugar === 1 ? 'Chamaram o seu nome.' : o.lugar < 4 ? `Uma fita de ${o.lugar}º lugar e uma fila de gente perguntando da tinta.` : 'Sem troféu desta vez. Um menino pediu para sentar nele.';
}
/** O valor de mercado depois de pronto: a mesma conta de `valorDeMercadoDoVeiculo`, que lê `restauro71.fator`. */
const valorPronto71 = (v: Vida, b: Veiculo) => valorDeMercadoDoVeiculo(v, b);

export const fazerRestauro71 = (v: Vida, op: OpRestauro71): string => {
  const s = estado(v);
  if (op.acao === 'procurar') return procurar(v);
  if (op.acao === 'olhar') {
    const x = s.achados!.lista[op.k], og = ORIGENS71.find(y => y.id === x.origem)!, e = x.est[op.parte]!;
    x.visto.push(op.parte);
    if (og.barganha && e < 38) x.preco = red(x.preco * 0.92);
    return `${pista71(x.origem, op.parte, e, ehMoto71(x.versao))}${og.barganha && e < 38 ? ' O preço baixou um pouco.' : ''}`;
  }
  if (op.acao === 'comprar') {
    const x = s.achados!.lista[op.k], ver = versaoVeiculo(x.versao)!, moto = ehMoto71(x.versao);
    gastar70(v, `Compra: ${nomeDaVersao(ver)}, ${x.ano}`, x.preco);
    const b: Veiculo = { id: novoId(v, 'b'), tipo: 'veiculo', modeloId: moto ? 'moto_classica' : 'classico', versaoId: ver.id, nome: nomeDaVersao(ver), valor: 0, tCompra: v.t, estado: Math.round(media(Object.values(x.est) as number[]) * 0.6), anoFabricacao: x.ano, usado: true, precoPago: x.preco, parado: true, cor: CORES71[x.cor][1], corNome: CORES71[x.cor][0], historia: [{ t: v.t, texto: `Comprad${ver.artigo} parad${ver.artigo}: ${ORIGENS71.find(y => y.id === x.origem)!.titulo(ctx(v, x)).replace(/^./, y => y.toLowerCase())} (${fmt(x.preco)}).` }] };
    v.financas.bens.push(b);
    const o = abrirObra(v, b, x, x.preco);
    nota(o, rodizio53(v, 'compra71', [`Você comprou ${ver.artigo} ${ver.modelo} por ${fmt(x.preco)}. O guincho perguntou se era para o ferro-velho.`, `Seu${ver.artigo === 'a' ? '' : ''} por ${fmt(x.preco)}. No caminho, caiu uma peça. Você voltou para buscar.`.replace('Seu ', ver.artigo === 'a' ? 'Sua ' : 'Seu '), `Negócio fechado por ${fmt(x.preco)}. A rua inteira saiu para ver o que o guincho trazia.`]));
    return `${ver.artigo.toUpperCase()} ${ver.modelo} está na sua garagem. Do jeito que está.`;
  }
  if (op.acao === 'abrir') {
    const b = v.financas.bens.find((y): y is Veiculo => y.tipo === 'veiculo' && y.id === op.bem)!, valor = Math.round(b.valor);
    abrirObra(v, b, {}, valor);
    return `Você cobriu o chão com jornal e pôs ${art(b.versaoId)} ${nomeCurto(b.versaoId)} no meio.`;
  }
  const o = s.obra!, b = carroDaObra71(v)!, c = ctxDaObra71(v), nome = nomeCurto(b.versaoId);
  switch (op.acao) {
    case 'jeito':
      o.pressa = op.pressa;
      if (op.pressa) { o.sobras = 2; nota(o, 'Domingo à noite havia três baldes de parafusos, todos misturados.'); return 'Tudo no chão num fim de semana. Três baldes de parafusos.'; }
      o.m += 1; nota(o, rodizio53(v, 'etiqueta71', ['Cada parafuso ganhou uma etiqueta. A letra foi piorando, mas dá para ler.', 'Você etiquetou tudo, inclusive, sem querer, a caixa de etiquetas.', 'Potes de geleia, lado a lado, cada um com o seu pedaço da máquina.'])); return 'Um mês de etiqueta e fita. Nada vai se perder.';
    case 'tirar': {
      const p = o.partes[op.parte]!; p.fora = true; p.visto = true;
      if (Object.values(o.partes).every(x => x!.fora) && !o.achado) { const e = sortear71(v, 'escondido', ESCONDIDOS71.map(x => ({ ...x, regra: { espera: 12 } })), c, rngDe(v.id, 'escondido71', b.id)); if (e) o.achado = { id: e.id }; }
      return `${NOME_PARTE71(op.parte, c.moto)}: ${pista71(o.origem, op.parte, p.est, c.moto)}`;
    }
    case 'achado': {
      const a = escondido71(v)!.ops.find(x => x.id === op.op)!;
      o.hist = clamp(o.hist + a.hist); humor70(v, { feliz: a.feliz });
      if (a.laco) laco70(v, op.op === 'par' ? parceiro(v)?.p.id : o.quem, a.laco);
      if (a.dinheiro) gastar70(v, 'Venda: moedas antigas', -preco70(v, a.dinheiro));
      if (op.op === 'esperar') o.m += 1;
      if (op.op === 'usar') o.mao += 0.5;
      o.achado!.op = op.op; nota(o, a.diz); return a.diz;
    }
    case 'contas': o.fase = 'obra'; return `Atrás do painel apareceu a plaqueta de fábrica. A cor original era ${CORES71[o.orig][0]}.`;
    case 'peca': {
      const p = o.partes[op.parte]!, valor = precoPeca71(v, op.parte, op.tipo);
      pagarObra(v, o, `${op.tipo === 'orig' ? 'Peça de época' : 'Peça adaptada'}: ${nome}`, valor);
      p.peca = op.tipo; p.chega = o.m + (op.tipo === 'orig' ? BASE[op.parte].espera : 0);
      const x = rodizio53(v, `peca71_${op.parte}`, PECAS71[op.parte])[op.tipo === 'orig' ? 0 : 1];
      nota(o, x); return op.tipo === 'orig' ? `${x} Chega em ${dizMeses(BASE[op.parte].espera)}.` : x;
    }
    case 'fazer': {
      const p = o.partes[op.parte]!, a = ajudantes71(v, op.parte).find(x => x.id === op.quem)!;
      if (a.custo) pagarObra(v, o, `Oficina: ${nome}`, a.custo);
      let extra = '';
      if (o.sobras > 0) { o.sobras--; extra += ' Foi um mês a mais procurando parafuso nos baldes.'; }
      if (op.parte === 'eletrica' && o.partes.interior?.q !== undefined) extra += ' O carpete novo teve que sair e voltar.';
      o.m += a.meses; p.q = a.nota; p.quem = a.id;
      if (a.id !== 'oficina') o.mao += 1;
      const falas = FALAS71[a.papel].filter(f => f[op.parte]), f = rodizio53(v, `fala71_${a.papel}_${op.parte}`, falas.length ? falas : FALAS71.amigo)[op.parte]!;
      const texto = `${f(a.p?.nome ?? '', c)}${extra}`;
      if (a.p) { o.ajudou.push(a.id); laco70(v, a.id, a.laco); lembrarCom(v, a.id, `Trabalhou com você n${art(b.versaoId)} ${nome}.`, 'ritual', 1); }
      nota(o, texto);
      const prontas = Object.values(o.partes).filter(x => x!.q !== undefined).length, total = Object.keys(o.partes).length;
      if (prontas === total) o.fase = 'pintura';
      else if ((prontas === 1 || prontas === total - 1) && o.meios.length < 2 && !o.meios.some(x => !x.op)) sortearMeio(v);
      return texto;
    }
    case 'meio': {
      const a = o.meios.find(x => !x.op)!, m = meio71(v)!, e = m.ops.find(x => x.id === op.op)!;
      if (e.custoReal) { gastar70(v, `${nome}: ${m.titulo.toLowerCase()}`, e.custoReal); }
      o.m += e.meses ?? 0; humor70(v, e); laco70(v, a.quem, e.laco); o.hist = clamp(o.hist + (e.hist ?? 0)); o.mao += e.mao ?? 0;
      if (e.capricho) { const l = o.partes.lataria!; if (l.q !== undefined) l.q = clamp(l.q + e.capricho, 40, 96); else l.est = clamp(l.est + e.capricho, 5, 70); }
      a.op = e.id; nota(o, e.diz); return e.diz;
    }
    case 'pintar':
      pagarObra(v, o, `Pintura: ${nome}`, precoPintura71(v, op.onde));
      o.m += op.onde === 'cabine' ? 1 : 2; o.cor = op.cor; o.dois = op.dois || undefined; o.pintura = op.onde === 'cabine' ? 95 : 70; o.fase = 'partida'; o.bat = 4;
      nota(o, op.onde === 'cabine' ? rodizio53(v, 'cabine71', ['Voltou da cabine embrulhado em papel. Você desembrulhou como presente.', 'A tinta secou sem um grão de poeira. Ninguém respira perto.']) : rodizio53(v, 'quintal71', ['Duas demãos, um vento e um mosquito. O mosquito ganhou nome.', 'Escorreu num canto só. Você decidiu que é charme.']));
      return 'A garagem ficou em silêncio. Falta virar a chave.';
    case 'chave': return virar(v, o, op.pis, op.afog, c.moto);
    case 'empurrar': {
      o.ligou = 'empurrao'; const gente = [...moraCom(v).filter(p => !p.especie && idadePessoa(v, p) >= 10 && idadePessoa(v, p) < 75), ...o.ajudou.map(id => v.pessoas[id]).filter(p => p?.vivo && idadePessoa(v, p) < 75)].map(p => p.nome);
      o.som = 'No fim da ladeira tossiu, pulou e pegou.';
      nota(o, `A primeira partida foi no empurrão, ${gente.length ? `com ${[...new Set(gente)].slice(0, 3).join(', ')} e metade da rua` : 'com a ajuda de quem passava na rua'}.`);
      return 'Pegou! Você deu a volta no quarteirão com medo de parar.';
    }
    case 'encontro_ir': o.fase = 'encontro'; return `Falta pouco para ${nomeDoEncontro71(v)}.`;
    case 'encontro': { const i = idas71(v).find(x => x.id === op.ida)!; if (i.custo) pagarObra(v, o, `Caminhão: ${nome}`, i.custo); const t = julgar(v, o, op.cat, op.ida); nota(o, t); return t; }
    case 'vender': {
      const valor = valorDeVenda(b, v); gastar70(v, `Venda: ${nomeDaVersao(versaoVeiculo(b.versaoId)!)}`, -valor); tirarBem(v.financas, b.id);
      const q = o.quem ? v.pessoas[o.quem] : undefined, magoa = q?.vivo && v.vinculos[q.id] && ['avo', 'primeiro_do_pai', 'casamento_dos_pais', 'sogros', 'filho_achou', 'neto'].includes(o.origem ?? '');
      if (magoa) laco70(v, q!.id, -5);
      escrever(v, { texto: `Vendeu ${art(b.versaoId)} ${nome} que restaurou, por ${fmt(valor)}.`, relevancia: 'cotidiano', tema: 'dinheiro', escolha: true });
      encerrar(v, 'vendeu', b); return `Vendido por ${fmt(valor)}.${magoa ? ` ${q!.nome} disse que entendia. Disse rápido demais.` : ' Você ficou na calçada até o som sumir na esquina.'}`;
    }
    case 'guardar': encerrar(v, 'guardou', b); if (!b.papel) b.papel = 'colecao'; return 'Não está à venda. Você disse isso três vezes naquele dia.';
    case 'prometer': {
      const p = v.pessoas[op.quem]; b.restauro71!.para = p.id; b.papel = 'colecao'; laco70(v, p.id, 8); lembrarCom(v, p.id, `Você prometeu ${art(b.versaoId)} ${nome}, de ${b.anoFabricacao}, para um dia.`, 'promessa', 3);
      encerrar(v, 'prometeu', b); return `${p.nome} já escolheu onde pôr a chave.`;
    }
    case 'desistir': {
      const valor = red(Math.max(500, caixas(o))); gastar70(v, `Venda em caixas: ${nome}`, -valor); tirarBem(v.financas, b.id); humor70(v, { feliz: -4, estresse: -3 });
      if (o.quem && v.pessoas[o.quem]?.vivo) laco70(v, o.quem, -3);
      escrever(v, { texto: `Desistiu da obra d${art(b.versaoId)} ${nome} e vendeu tudo em caixas.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'ruim', escolha: true });
      encerrar(v, 'desistiu', b); return `As caixas foram embora por ${fmt(valor)}. Ficou uma mancha de óleo no chão.`;
    }
  }
};

function virar(v: Vida, o: Obra71, pis: number, afog: 'puxado' | 'meio' | 'solto', moto: boolean): string {
  const precisa = precisaPisar(o), inj = injetado71(v), diz = (x: string) => { o.som = x; return x; };
  o.bat -= 1;
  const pegou = () => { o.ligou = 'chave'; nota(o, `A primeira partida: ${moto ? 'pegou no pedal' : 'pegou na chave'}.`); return diz(rodizio53(v, 'pegou71', ['Pegou! Engasgou, pensou melhor e ficou. A garagem inteira vibrou junto.', 'Pegou! Primeiro um tiro, depois outro, depois uma conversa.', 'Pegou! O chão tremeu, um pote caiu da prateleira, e ninguém ligou.'])); };
  if (o.partes.eletrica!.q! < 65 && !o.terra) { o.terra = true; return diz('Clic. Nem um suspiro. Era o fio terra solto; agora está apertado.'); }
  if (inj) { if (pis > precisa + 2) return diz('A bomba zumbiu demais e afogou. Cheiro de gasolina na garagem.'); if (pis < precisa) return diz('Rodou, rodou e nada. A gasolina não teve tempo de chegar lá na frente.'); if (!o.quase) { o.quase = true; return diz('Pegou! E morreu. Faltou só pressão na linha.'); } return pegou(); }
  if (o.quase && afog === 'meio') return pegou();
  if (pis > precisa + 1) { if (afog === 'solto') return diz('Rodou limpando a gasolina que sobrava. Dá para começar de novo.'); return diz('Cheiro forte de gasolina e fumaça preta. Afogou.'); }
  if (o.quase) return diz(afog === 'puxado' ? 'Pegou, tossiu fumaça preta e morreu. Gasolina demais para motor morno.' : 'Pegou e apagou na hora. Ainda está frio para soltar tudo.');
  if (afog === 'puxado' && pis >= precisa) { o.quase = true; return diz('Pegou! E morreu. Já esquentou um pouquinho.'); }
  return diz(pis < precisa ? 'Rodou, rodou e nada. Não chegou gasolina lá em cima.' : 'Tossiu uma vez. Motor frio pede o afogador puxado.');
}

/* ------------------------------------------------------------------ o ano e a espera */

registrarGanchoDoAno39(v => {
  const s = v.restauro71, o = s?.obra;
  if (!s) return;
  if (s.achados && s.achados.t < v.t) s.achados = undefined;
  if (!o) return;
  const b = carroDaObra71(v);
  if (!b) { encerrar(v, 'desistiu'); escrever(v, { texto: 'A obra acabou antes da hora: o antigo não é mais seu.', relevancia: 'cotidiano', tema: 'lazer', tom: 'neutro' }); return; }
  o.m = Math.max(o.m, o.limite); o.limite += 12;
  const a = o.meios.find(x => !x.op);
  if (a) { a.op = 'passou'; const d = MEIOS71.find(x => x.id === a.id); if (d) nota(o, d.passou); }
  // Quem puxava a história se foi no meio da obra.
  const q = o.quem ? v.pessoas[o.quem] : undefined;
  if (q && !q.vivo && q.tMorte !== undefined && v.t - q.tMorte <= 12 && q.tMorte > o.t) nota(o, `${q.nome} não chegou a ver ${art(b.versaoId)} ${nomeCurto(b.versaoId)} andar. A obra ficou parada um tempo, com a lona por cima.`);
});
ESPERAS58.push(v => { const o = obra71(v), m = o && !v.justica?.prisao ? meio71(v) : undefined; return m ? { id: `restauro71:${o!.bemId}:${m.id}`, titulo: m.titulo, onde: 'Patrimônio › Garagem' } : undefined; });
ESPERAS58.push(v => { const o = obra71(v), b = o && carroDaObra71(v); return o && b && !v.justica?.prisao && !b.local ? { id: `restauro71:${o.bemId}`, titulo: `${art(b.versaoId).toUpperCase()} ${nomeCurto(b.versaoId)} está em obra na garagem`, onde: 'Patrimônio › Garagem' } : undefined; });
registrarExtra38(['restauro71'], dispRestauro71 as never, fazerRestauro71 as never);

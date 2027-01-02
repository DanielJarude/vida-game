/**
 * VIDA 71 · O INTERCÂMBIO, o seu e o de um filho.
 *
 *   o convite   um só: a escola, a faculdade, a família e as cartas antigas chegam aqui (`sistemas/fora71`).
 *   quem paga   a família (da reserva da casa), a bolsa, a cidade que se junta; na faculdade, a sua conta. Dito antes.
 *   lá          cinco etapas jogadas dentro do ano, na casa de gente de verdade: uma cena que só acontece naquele lugar e
 *               um tempo livre. Você entende o que a língua de hoje deixa, e decide com o que entendeu.
 *   a volta     quando o ano vira. O que não se jogou se resolve sozinho, sem castigo.
 *   o filho     vai como você iria; daqui, chegam três notícias dele.
 *
 * Estado: `v.intercambio71` (opcional). O laço com a casa de lá é o do vínculo; a língua de agora fica no ano fora.
 */
import type { Pessoa, Vida } from '../tipos';
import type { Destino57 } from '../dados57/destinos57';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, irmaos, lembrarCom, moraCom, parceiro, vinculosVivos } from '../nucleo';
import { flex, listaNatural } from '../texto';
import { anoDe } from '../tempo';
import { temAcesso } from '../eras/base/contexto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { cidadesDoPais, municipio } from '../dados/lugares';
import { criarPessoa, vincular } from '../pessoas';
import { linguasDaPessoa, paisDaVida, paisNatal } from '../mundo/vida';
import { doPais, nomeDoPais, perfilDoPais, temPerfil } from '../mundo/registro';
import { habilidade, praticar } from '../sistemas/frentes';
import { recursosDaFamilia } from '../sistemas/origem';
import { registrarViagem } from '../sistemas/passaporte';
import { encerrarEmprego } from '../sistemas/trabalho';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { cabeConvite71, convidar71, convidarFilho71, filhoPode71, fora71, negarFilho71, podeIntercambio71, recusar71 } from '../sistemas/fora71';
import { fechado57 } from '../v57/viagem/viagem57';
import { reliquias69De } from '../v69/reliquias69';
import { gastar70, podePagar70, preco70 } from '../v70/efeitos70';
import { sortear71 } from './retrato71';
import { LUGARES74, type Tipo74 } from './dados/lugares74';
import { cap71, chama71, cuidam71, dita71, lar71, outroLado71 } from './dados/jovemBase71';
import { comecoDaLingua71, destino71, DESTINOS71, entende71, palavras71, pegaDaLingua71, type Cena71, type Destino71, type EfFora71, type OpFora71 } from './dados/destinos71';
import { CONTATOS71, VOLTA_FILHO71, type CtxFilho71, type OpFilho71 } from './dados/filhoFora71';

export type Via71 = 'escola' | 'faculdade';
export type Paga71 = 'familia' | 'bolsa' | 'clube' | 'conta';
export interface AnoFora71 {
  t: number; via: Via71; dest: string; paga: Paga71; mala: string[];
  et: number; /** A cena de cada etapa ('' quando não há). */ cenas: string[];
  feitas: { id: string; op: string; bem: boolean; texto: string }[];
  ouviu?: true; livre: { oque: string; texto: string; /** VIDA 74: a época em que foi (antes, uma saída por época). */ et?: number }[];
  L: number; sau: number;
  /** Os adultos da casa, quem tem a sua idade e a amizade de fora. */
  gente: string[]; pronto?: true;
}
export interface FilhoFora71 { id: string; dest: string; t: number; paga: string; la: [string, string, string]; contatos: { id: string; feito?: { op: string; texto: string } }[]; soma: number }
export interface Intercambio71 {
  convite?: { t: number; via: Via71; sim?: Paga71[]; nao?: Paga71[] };
  disseNao?: number;
  atual?: AnoFora71;
  feitos: { t: number; dest: string; via: Via71; L: number; cedo?: true; gente: string[]; voltou?: number; /** VIDA 77: a língua que não chegou a virar fluência, mas ficou. */ lingua77?: string }[];
  conviteFilho?: { t: number; id: string };
  naoFilhos?: string[]; filho?: FilhoFora71; foram?: string[];
}
export type OpIntercambio71 =
  | { o: 'intercambio71'; acao: 'pedir' | 'recusar' | 'repetir' | 'voltar' | 'filho_nao' }
  | { o: 'intercambio71'; acao: 'tentar'; como: 'bolsa' | 'clube' }
  | { o: 'intercambio71'; acao: 'partir'; dest: string; paga: Paga71; mala: string[] }
  | { o: 'intercambio71'; acao: 'cena'; op: string }
  | { o: 'intercambio71'; acao: 'livre'; oque: string }
  | { o: 'intercambio71'; acao: 'filho_abrir'; id: string }
  | { o: 'intercambio71'; acao: 'filho_mandar'; dest: string; paga: 'conta' | 'metade' | 'dividir' | 'bolsa' }
  | { o: 'intercambio71'; acao: 'filho_contato'; op: string };

/** VIDA 74: em cada época cabem duas saídas (eram uma, e só quatro frases para o mundo todo). */
export const ETAPAS71 = 5, MALA71 = 3, SAIDAS74 = 2;
export const saidasNaEpoca74 = (a: AnoFora71, et = a.et): AnoFora71['livre'] => a.livre.filter((l, i) => (l.et ?? i) === et);
const NORTE = ['Agosto', 'Outubro', 'Dezembro', 'Março', 'Junho'], SUL = ['Fevereiro', 'Abril', 'Junho', 'Setembro', 'Dezembro'];
export const meses71 = (d: Destino71): string[] => (d.sul ? SUL : NORTE);
export const cidadeDe71 = (d: Destino71) => cidadesDoPais(d.pais).find(m => m.nome === d.cidade);
const naturalDe = (v: Vida) => { const p = paisNatal(v); return temPerfil(p) ? perfilDoPais(p).idiomas[0] : 'português'; };

/* ------------------------------------------------------------------ para onde */

/** O destino existe para esta vida: não é o próprio país, os programas já iam até lá, e nada o fecha neste ano. */
export function destinosAbertos71(v: Vida, ano = anoDe(v.t)): Destino71[] {
  const casa = paisDaVida(v), natal = paisNatal(v);
  return DESTINOS71.filter(d => {
    if (d.pais === casa || d.pais === natal || !cidadeDe71(d)) return false;
    // As trocas começaram com os Estados Unidos numa ponta (1947 em diante; 1950 para quem sai de lá). Entre outros países, 1971.
    if (ano < (d.pais === 'US' ? 1948 : casa === 'US' ? 1950 : 1971)) return false;
    return !fechado57(v, { pais: d.pais } as Destino57);
  });
}
export const comeco71 = (v: Vida, d: Destino71): number => comecoDaLingua71(linguasDaPessoa(v), naturalDe(v), d.lingua, anoDe(v.t), habilidade(v, 'idiomas'));
export const palavraDaLingua71 = (L: number, l: string): string => (L < 20 ? `Pega uma palavra ou outra de ${l}` : L < 42 ? `Entende ${l} se falarem devagar` : L < 60 ? `Conversa em ${l}, com as mãos junto` : L < 78 ? `Fala ${l} e tropeça na gíria` : `Já sonha em ${l}`);
export const palavraDaSaudade71 = (s: number): string => (s >= 75 ? 'A saudade não deixa dormir' : s >= 50 ? 'A saudade vem de noite' : s >= 28 ? 'A saudade vem aos domingos' : 'A saudade está quieta');
export const palavraDaCasa71 = (c: number): string => (c >= 66 ? 'Gente da casa' : c >= 48 ? 'Quase da casa' : c >= 32 ? 'Visita que lava a louça' : 'Visita');

/* ------------------------------------------------------------------ quem paga */

export interface Pagador71 { id: Paga71; rotulo: string; valor: number; diz: string; veredito: Veredito; tentar?: boolean }
export function pagadores71(v: Vida, d: Destino71): Pagador71[] {
  const c = v.intercambio71?.convite, via = c?.via ?? 'escola', lar = lar71(v), out: Pagador71[] = [], cheio = preco70(v, d.preco), valor = via === 'faculdade' ? preco70(v, d.preco * 0.45) : cheio;
  const rec = recursosDaFamilia(v), sim = c?.sim ?? [], nao = c?.nao ?? [], quem = cuidam71(v)[0];
  if (lar !== 'acolhimento' && rec.existe && (via === 'escola' ? lar !== 'so' : true)) out.push({ id: 'familia', rotulo: 'A família paga', valor, diz: quem ? `Sai da reserva da casa, e ${chama71(v, quem)} sabe quanto custou juntar` : 'Sai da reserva da casa', veredito: rec.reserva >= valor ? PERMITIDO : bloqueio('requisito', 'A reserva da casa não chega a isso.') });
  if (via === 'faculdade') out.push({ id: 'conta', rotulo: 'Você paga', valor, diz: 'A bolsa cobre a universidade; a vida lá, não. Sai da sua conta', veredito: podePagar70(v, valor) });
  const nota = v.educacao.basica?.desempenho ?? v.educacao.matricula?.desempenho ?? 0;
  const bolsa: Veredito = sim.includes('bolsa') ? PERMITIDO : nao.includes('bolsa') ? bloqueio('incompativel', 'A bolsa deste ano ficou com outra pessoa.') : bloqueio('requisito', 'Precisa concorrer antes.');
  out.push({ id: 'bolsa', rotulo: 'Uma bolsa inteira', valor: 0, diz: lar === 'acolhimento' ? 'A equipe da casa escreve a carta de recomendação, e o juiz assina a viagem' : nota >= 78 ? 'As suas notas ajudam muito' : nota >= 62 ? 'As suas notas dão uma chance' : 'Com as notas de hoje, é difícil', veredito: bolsa, tentar: !sim.includes('bolsa') && !nao.includes('bolsa') });
  if (via === 'escola' && (rec.folga <= 2 || lar === 'acolhimento' || lar === 'so')) {
    const clube: Veredito = sim.includes('clube') ? PERMITIDO : nao.includes('clube') ? bloqueio('incompativel', 'A rifa não chegou ao valor deste ano.') : bloqueio('requisito', 'Precisa juntar antes.');
    const m = municipio(v.moradia.municipioId);
    out.push({ id: 'clube', rotulo: m.perfil === 'pequena' ? `${m.nome} se junta` : 'O bairro se junta', valor: 0, diz: 'Rifa, bingo, jantar e uma lista na padaria. Muita gente vai saber', veredito: clube, tentar: !sim.includes('clube') && !nao.includes('clube') });
  }
  return out;
}
/** De quem depende o "pode ir": para menor de idade, as assinaturas da casa. */
export function assinatura71(v: Vida): Veredito {
  if (idade(v) >= 18) return PERMITIDO;
  const lar = lar71(v);
  if (lar === 'so') return PERMITIDO;
  if (lar === 'acolhimento') return (v.jovem71?.conf ?? 55) < 25 ? bloqueio('incompativel', 'Depois das últimas saídas sem avisar, a equipe não recomendou a viagem ao juiz.') : PERMITIDO;
  const cs = cuidam71(v), nega = cs.find(p => (v.vinculos[p.id]?.confianca ?? 50) < 25);
  if (nega) return bloqueio('incompativel', `${cap71(chama71(v, nega))} não assina enquanto a confiança estiver assim.`);
  const o = lar === 'duas' ? outroLado71(v) : undefined;
  return o && (v.vinculos[o.id]?.confianca ?? 50) < 20 ? bloqueio('incompativel', `Precisa da assinatura das duas casas, e ${chama71(v, o)} não assinou.`) : PERMITIDO;
}

/* ------------------------------------------------------------------ a mala */

export interface Objeto71 { id: string; nome: string; faz: string }
/** O que esta pessoa tem para levar. Nada que não seja da vida dela. */
export function objetos71(v: Vida, d: Destino71): Objeto71[] {
  const out: Objeto71[] = [{ id: 'dic', nome: anoDe(v.t) >= 2010 ? 'Um caderno só para palavras' : 'Dicionário de bolso', faz: 'A língua começa um pouco melhor' }];
  const amigos = (v.jovem71?.turma ?? []).map(x => v.pessoas[x.id]).filter((p): p is Pessoa => !!p?.vivo && (v.vinculos[p.id]?.proximidade ?? 0) >= 35);
  const outros = amigos.length ? amigos : vinculosVivos(v).filter(x => !x.p.especie && !x.vin.parentesco && ['amigo', 'amigo_proximo'].includes(x.vin.estagio ?? '')).map(x => x.p);
  if (outros.length) out.push({ id: 'foto', nome: outros.length > 1 ? `Uma foto com ${listaNatural(outros.slice(0, 2).map(p => p.nome))}` : `Uma foto com ${outros[0].nome}`, faz: 'A saudade aperta menos' });
  if (habilidade(v, 'musica') >= 18) out.push({ id: 'som', nome: 'O seu instrumento', faz: 'Alguém vai pedir para você tocar' });
  const c = cuidam71(v)[0];
  if (c) out.push({ id: 'casaco', nome: `O casaco ${flex(c.genero, 'do', 'da', 'de')} ${chama71(v, c).replace(/^[oa] /, '')}`, faz: d.frio ? 'O inverno de lá não derruba você' : 'Tem cheiro de casa' });
  const av = vinculosVivos(v).find(x => x.vin.parentesco === 'avo') ?? (c ? { p: c } : undefined);
  if (av) out.push({ id: 'receita', nome: `Uma receita de ${av.p.nome}`, faz: 'Um dia você cozinha para eles' });
  const r = reliquias69De(v)[0];
  if (r) out.push({ id: 'reliquia', nome: `${cap71(r.nome)} de ${r.donos[0].nome}`, faz: 'Tem história para contar na mesa' });
  const alb = v.infancia70?.albuns?.length;
  if (alb) out.push({ id: 'album', nome: 'O álbum de figurinhas completo', faz: 'Abre conversa com qualquer pessoa' });
  if (habilidade(v, 'futebol') >= 25) out.push({ id: 'bola', nome: 'A sua bola', faz: 'Não precisa de língua nenhuma' });
  const m = municipio(v.moradia.municipioId);
  out.push({ id: 'doce', nome: `Um doce de ${m.nome}`, faz: 'Um presente para a casa' });
  return out;
}

/* ------------------------------------------------------------------ o que a tela lê */

export const noExterior71 = (v: Vida): { a: AnoFora71; d: Destino71 } | undefined => { const a = fora71(v), d = a ? destino71(a.dest) : undefined; return a && d ? { a, d } : undefined; };
/** O quanto você é da casa: o laço com os adultos de lá. */
export const casaDeLa71 = (v: Vida, a: AnoFora71): number => { const xs = a.gente.slice(0, 2).map(id => v.vinculos[id]?.proximidade).filter((x): x is number => x !== undefined); return xs.length ? Math.round(xs.reduce((s, x) => s + x, 0) / xs.length) : 0; };
/** Como se fala com quem está longe: carta, depois o telefone de quem tem telefone, depois o vídeo de quem tem rede. */
export const meioFora71 = (v: Vida): 'carta' | 'telefone' | 'video' => { const ano = anoDe(v.t); return ano < 1975 || !temAcesso(v, 'telefone_fixo') && !temAcesso(v, 'celular') ? 'carta' : ano < 2008 || !temAcesso(v, 'internet') ? 'telefone' : 'video'; };
/** Até o fim dos anos 60, os programas levavam os estudantes de navio (docs/notas/FONTES-71-jovem.md). */
export const DE_NAVIO71 = 1970;
const semAviao = (v: Vida, t: string): string => (anoDe(v.t) >= DE_NAVIO71 ? t : t.replace(/No aeroporto pequeno/g, 'Na estação pequena').replace(/No aeroporto/g, 'Na estação').replace(/do aeroporto/g, 'da estação').replace(/Você treinou no avião/g, 'Você treinou no navio').replace(/o painel dos voos/g, 'o quadro dos horários').replace(/Dezesseis horas de cuidado/g, 'Duas semanas de cuidado').replace(/há vinte horas/g, 'desde ontem'));
export const frase71 = (v: Vida, a: AnoFora71, texto: string): string => {
  const n = (k: number) => v.pessoas[a.gente[k]]?.nome ?? 'a casa', c = cuidam71(v)[0];
  return cap71(semAviao(v, texto).replace(/\{m\}/g, n(0)).replace(/\{p\}/g, n(1)).replace(/\{f\}/g, n(2)).replace(/\{x\}/g, n(3)).replace(/\{o\}/g, flex(v.eu.tratamento ?? v.eu.genero, 'o', 'a', 'e')).replace(/\{eu\}/g, v.eu.nome).replace(/\{terra\}/g, municipio(v.moradia.municipioId).nome)
    .replace(/(^|[.!?] )\{cria\}/g, (_m, x: string) => `${x}${c ? cap71(chama71(v, c)) : 'Quem ficou'}`).replace(/de \{cria\}/g, c ? `de ${chama71(v, c)}`.replace(/^de o /, 'do ').replace(/^de a /, 'da ') : 'de casa').replace(/\{cria\}/g, c ? chama71(v, c) : 'quem ficou'));
};
export const cenaDe71 = (d: Destino71, id: string): Cena71 | undefined => (d.porta.id === id ? d.porta : d.antes?.porta.id === id ? d.antes.porta : d.adeus.id === id ? d.adeus : d.cenas.find(c => c.id === id));
export interface VistaCena71 { c: Cena71; s: string; p: string; quem: Pessoa | undefined; L: number; bem: boolean; ops: (OpFora71 & { sobre: string })[]; feita?: AnoFora71['feitas'][number] }
export function cenaAgora71(v: Vida): VistaCena71 | undefined {
  const x = noExterior71(v), c = x ? cenaDe71(x.d, x.a.cenas[x.a.et]) : undefined;
  if (!x || !c) return undefined;
  const L = x.a.L + (x.a.ouviu ? 16 : 0), s = frase71(v, x.a, c.s), bem = entende71(s, L);
  return { c, s, p: frase71(v, x.a, c.p), quem: v.pessoas[x.a.gente[c.q]], L, bem, feita: x.a.feitas.find(f => f.id === c.id), ops: c.ops.filter(o => !o.se || x.a.mala.includes(o.se)).map(o => ({ ...o, r: frase71(v, x.a, o.r), sobre: frase71(v, x.a, bem ? o.bem : o.mal) })) };
}

/* ---- o tempo livre */
export interface Livre71 { id: string; r: string; sobre: string; ef: EfFora71; laco?: number; t: string; lugar?: { nome: string; tipo: Tipo74; vezes: number } }
const DIZ74: [keyof EfFora71, string][] = [['l', 'a língua melhora'], ['casa', 'aproxima da casa'], ['ami', 'aproxima da turma'], ['sau', 'a saudade alivia']];
/** O que uma saída muda, dito antes (do que mais muda para o que menos muda). */
export const efeito74 = (e: EfFora71): string => cap71(listaNatural(DIZ74.filter(([k]) => (k === 'sau' ? (e.sau ?? 0) < 0 : (e[k] ?? 0) > 0)).sort((x, y) => Math.abs(e[y[0]]!) - Math.abs(e[x[0]]!)).map(([, t]) => t)));
export function livres71(v: Vida): Livre71[] {
  const x = noExterior71(v);
  if (!x) return [];
  const { a, d } = x, n = (k: number) => v.pessoas[a.gente[k]]?.nome ?? '', cs = cuidam71(v), c = cs[0], ja = new Set(a.livre.map(l => l.oque)), et = a.et, naEpoca = new Set(saidasNaEpoca74(a).map(l => l.oque));
  const meio = meioFora71(v);
  const menor = irmaos(v).find(p => p.vivo && idadePessoa(v, p) <= 11 && moraCom(v).includes(p)), bicho = vinculosVivos(v).find(y => y.p.especie && y.vin.convivio.includes('casa'))?.p, amigo = (v.jovem71?.turma ?? []).map(y => v.pessoas[y.id]).find(p => p?.vivo);
  // As notícias de casa saem da casa: quem ficou nela, e não outra pessoa.
  const noticias = [
    c && `${cap71(chama71(v, c))} ${meio === 'carta' ? 'escreveu nas margens também, porque o papel acabou antes do assunto' : 'falou o tempo todo e, no fim, perguntou se você estava comendo'}.`,
    menor && `${menor.nome} ${meio === 'carta' ? 'desenhou a casa com você na janela' : 'contou que está dormindo na sua cama e que ela é melhor'}.`,
    bicho && `${bicho.nome} ${meio === 'carta' ? 'deixou uma pata suja no canto da folha' : 'ouviu a sua voz e foi procurar atrás do sofá'}.`,
    cs[1] && `${cap71(chama71(v, cs[1]))} disse que não tinha novidade nenhuma, e levou meia hora para contar.`,
    amigo && `${amigo.nome} mandou dizer que a turma guardou o seu lugar, e que alguém sentou nele.`,
    !cs.length && (v.moradia.acolhimento ? 'A casa inteira assinou o cartão. Um dos pequenos assinou duas vezes.' : 'Uma vizinha contou da rua, das obras e do preço do pão, que era exatamente o que você queria saber.')
  ].filter((t): t is string => !!t);
  const out: Livre71[] = [
    ...(naEpoca.has('casa') ? [] : [{ id: 'casa', r: meio === 'carta' ? 'Escrever para casa' : meio === 'telefone' ? 'Ligar para casa' : 'Chamar a casa por vídeo', sobre: meio === 'carta' ? 'A resposta leva semanas' : meio === 'telefone' ? 'Três minutos, que é o que dá para pagar' : 'Lá é outra hora do dia', ef: { sau: -14 }, laco: 3, t: noticias[et % noticias.length] ?? 'Ninguém disse nada de importante, e foi ótimo.' }]),
    ...(LUGARES74[d.id] ?? []).map((g): Livre71 | undefined => {
      const vezes = a.livre.filter(l => l.oque === g.id).length;
      return vezes < g.t.length ? { id: g.id, r: frase71(v, a, g.r), sobre: `${vezes === 1 ? 'De novo. ' : vezes === 2 ? 'Mais uma vez. ' : ''}${efeito74(g.ef)}`, ef: g.ef, t: frase71(v, a, g.t[vezes]), lugar: { nome: frase71(v, a, g.nome), tipo: g.tipo, vezes } } : undefined;
    }).filter((l): l is Livre71 => !!l && !naEpoca.has(l.id)),
  ];
  if (a.mala.includes('receita') && !ja.has('receita')) out.push({ id: 'receita', r: 'Cozinhar a receita que você trouxe', sobre: 'Falta metade dos ingredientes', ef: { casa: 13, sau: -8 }, laco: 2, t: `Você trocou quatro coisas e rezou. ${n(1)} raspou a panela. Não ficou igual. Ficou de vocês.` });
  if (a.mala.includes('som') && !ja.has('som')) out.push({ id: 'som', r: 'Tocar na sala depois do jantar', sobre: 'Só você e a casa', ef: { casa: 11, sau: -8 }, t: `${n(2)} abaixou o que estava fazendo. ${n(0)} pediu a mesma outra vez, cantarolando errado.` });
  if (a.mala.includes('bola') && !ja.has('bola')) out.push({ id: 'bola', r: 'Levar a bola para o pátio', sobre: 'Alguém sempre aparece', ef: { ami: 14, sau: -4 }, t: 'Eram três, depois nove. Ninguém sabia o nome de ninguém, e todo mundo sabia de quem era a vez.' });
  if (a.mala.includes('reliquia') && !ja.has('reliquia')) { const r = reliquias69De(v)[0]; if (r) out.push({ id: 'reliquia', r: `Contar a história de ${r.donos[0].nome}`, sobre: `Com ${r.nome.toLowerCase()} em cima da mesa`, ef: { casa: 11, l: 6 }, t: `Faltaram verbos, sobraram gestos. ${n(1)} segurou o objeto com as duas mãos e contou outra história, parecida.` }); }
  if (a.mala.includes('album') && !ja.has('album')) out.push({ id: 'album', r: 'Mostrar o álbum de figurinhas', sobre: 'Completo, com prova', ef: { ami: 11, l: 3 }, t: `${n(3)} também tinha um, com nove faltando. Vocês passaram a tarde discutindo figurinhas de dois países.` });
  return out;
}

/* ------------------------------------------------------------------ as ações */

const conviteDe = (v: Vida) => { const c = v.intercambio71?.convite; return c && podeIntercambio71(v) ? c : undefined; };
export const conviteAberto71 = conviteDe;
export function impedimento71(v: Vida): Veredito {
  if (idade(v) >= 18 && filhos(v).some(p => p.vivo && idadePessoa(v, p) < 18 && v.vinculos[p.id].convivio.includes('casa'))) return bloqueio('incompativel', 'Com filho pequeno em casa, não dá para passar um ano fora.');
  if (v.processos.some(g => g.tipo === 'gestacao' && g.gestanteId === 'eu')) return bloqueio('incompativel', 'Com um bebê a caminho, isso fica para depois.');
  if (v.jovem71?.fest && v.jovem71.fest.t === v.t && v.jovem71.fest.fase !== 'fim' && v.jovem71.fest.inscrito) return bloqueio('incompativel', 'A apresentação é este ano, e a turma conta com você. Primeiro, o palco.');
  return assinatura71(v);
}
export function dispIntercambio71(v: Vida, op: OpIntercambio71): Veredito {
  const x = v.intercambio71, fora = noExterior71(v);
  switch (op.acao) {
    case 'pedir': return podeIntercambio71(v) ? (x?.convite ? bloqueio('incompativel', 'O folheto já está com você.') : PERMITIDO) : fora ? bloqueio('incompativel', 'Você já está fora.') : bloqueio('impossivel', idade(v) < 15 ? 'A partir dos 15 anos, na escola.' : 'O intercâmbio é uma vez na vida, na escola ou na faculdade.');
    case 'recusar': return conviteDe(v) ? PERMITIDO : bloqueio('impossivel', 'Não há convite.');
    case 'tentar': { const p = conviteDe(v) && destinosAbertos71(v)[0] ? pagadores71(v, destinosAbertos71(v)[0]).find(y => y.id === op.como) : undefined; return !p ? bloqueio('impossivel', 'Isso não cabe agora.') : p.tentar ? PERMITIDO : bloqueio('incompativel', 'A resposta deste ano já saiu.'); }
    case 'partir': {
      if (!conviteDe(v)) return bloqueio('impossivel', 'Não há convite.');
      const d = destinosAbertos71(v).find(y => y.id === op.dest);
      if (!d) return bloqueio('impossivel', 'Esse destino não está aberto.');
      const im = impedimento71(v); if (!podeTentar(im)) return im;
      const p = pagadores71(v, d).find(y => y.id === op.paga);
      if (!p) return bloqueio('impossivel', 'Falta decidir quem paga.');
      if (!podeTentar(p.veredito)) return p.veredito;
      const tem = new Set(objetos71(v, d).map(o => o.id)), alvo = Math.min(MALA71, tem.size);
      return op.mala.length === alvo && new Set(op.mala).size === alvo && op.mala.every(m => tem.has(m)) ? PERMITIDO : bloqueio('incompativel', 'Falta fechar a mala.');
    }
    case 'cena': { const c = cenaAgora71(v); return !c || fora!.a.pronto ? bloqueio('impossivel', 'Isso já passou.') : c.feita ? bloqueio('incompativel', 'Isso já foi resolvido.') : c.ops.some(o => o.id === op.op) ? PERMITIDO : bloqueio('impossivel', 'Isso não cabe agora.'); }
    case 'repetir': { const c = cenaAgora71(v); return !c || c.feita ? bloqueio('impossivel', 'Isso já passou.') : fora!.a.ouviu ? bloqueio('incompativel', 'Já repetiram, com as mãos e tudo.') : c.bem ? bloqueio('incompativel', 'Você entendeu o bastante.') : PERMITIDO; }
    case 'livre': { if (!fora || fora.a.pronto) return bloqueio('impossivel', 'Isso já passou.'); const c = cenaAgora71(v); if (c && !c.feita) return bloqueio('incompativel', 'Primeiro, a conversa que está esperando.'); return livres71(v).some(l => l.id === op.oque) ? PERMITIDO : bloqueio('impossivel', 'Isso não cabe agora.'); }
    case 'voltar': return fora ? PERMITIDO : bloqueio('impossivel', 'Você está em casa.');
    case 'filho_abrir': return filhoPode71(v, v.pessoas[op.id]) ? (x?.conviteFilho ? bloqueio('incompativel', 'Já há um folheto na mesa.') : PERMITIDO) : bloqueio('impossivel', 'Dos 15 aos 17 anos, na escola e em casa, uma vez.');
    case 'filho_nao': return x?.conviteFilho ? PERMITIDO : bloqueio('impossivel', 'Não há folheto na mesa.');
    case 'filho_mandar': { const p = filhoDoConvite71(v), d = p && destinosAbertos71(v).find(y => y.id === op.dest); if (!p || !d) return bloqueio('impossivel', 'Isso não cabe agora.'); return formasDoFilho71(v, p, d).find(f => f.id === op.paga)?.veredito ?? bloqueio('impossivel', 'Isso não cabe agora.'); }
    case 'filho_contato': return contatoAgora71(v)?.ops.some(o => o.id === op.op) ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.');
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

function mexe(v: Vida, id: string | undefined, n: number): void {
  const vin = id ? v.vinculos[id] : undefined;
  if (!vin || !n) return;
  vin.proximidade = clamp(vin.proximidade + n); vin.confianca = clamp(vin.confianca + n * 0.5); vin.tUltimoContato = v.t;
}
function aplicar(v: Vida, a: AnoFora71, d: Destino71, e: EfFora71, q?: number): void {
  if (e.l) a.L = clamp(a.L + e.l * pegaDaLingua71(naturalDe(v), d.lingua) * (1.2 - a.L / 100));
  if (e.casa) { mexe(v, a.gente[0], e.casa); mexe(v, a.gente[1], e.casa); mexe(v, a.gente[2], Math.round(e.casa / 2)); }
  if (e.ami) { mexe(v, a.gente[3], q === 2 ? Math.round(e.ami / 2) : e.ami); if (q === 2) mexe(v, a.gente[2], e.ami); }
  if (e.sau) a.sau = clamp(a.sau + e.sau);
}
function sorteiaCenas(v: Vida, d: Destino71): string[] {
  const r = rngDe(v.id, 'fora71', d.id, v.t), ano = anoDe(v.t), livres = d.cenas.filter(c => ano >= (c.desde ?? 0)), out: (string | undefined)[] = [(d.antes && ano < d.antes.ate ? d.antes.porta : d.porta).id, undefined, undefined, undefined, d.adeus.id];
  const cabe = (k: number) => livres.filter(c => (!c.em || c.em.includes(k)) && !out.includes(c.id));
  for (const k of [1, 2, 3].sort((x, y) => cabe(x).length - cabe(y).length)) { const xs = cabe(k); out[k] = xs.length ? r.pick(xs).id : ''; }
  return out.map(x => x ?? '');
}
function partir(v: Vida, op: Extract<OpIntercambio71, { acao: 'partir' }>): string {
  const x = v.intercambio71!, via = x.convite!.via, d = destino71(op.dest)!, m = cidadeDe71(d)!, r = rngDe(v.id, 'fora71', 'casa', v.t), pg = pagadores71(v, d).find(p => p.id === op.paga)!;
  if (op.paga === 'familia') v.origem.reserva = Math.max(0, (v.origem.reserva ?? 0) - Math.round(pg.valor / Math.max(0.0001, recursosDaFamilia(v).reserva / Math.max(1, v.origem.reserva ?? 1))));
  if (op.paga === 'conta') gastar70(v, `O ano fora, em ${d.cidade}`, pg.valor);
  if (v.trabalho.atual) encerrarEmprego(v, 'a ida para o intercâmbio');
  const gente = [...d.casa.map((g, k) => ({ g: g.g, i: g.idade, p: k < 2 ? 26 : 24 })), { g: d.x, i: idade(v) + r.int(-1, 1), p: 22 }].map(q => {
    const p = criarPessoa(v, r, { genero: q.g, idade: q.i, municipioId: m.id, ocupacao: q.i <= 18 ? 'estudante' : undefined });
    vincular(v, p, { origem: 'apresentado', proximidade: q.p, estagio: 'colega' });
    return p.id;
  });
  // A casa tem o mesmo sobrenome (menos a vizinha e a amizade de fora).
  for (const id of gente.slice(1, d.id === 'dunedin' || d.id === 'freiburg' ? 1 : 3)) v.pessoas[id].sobrenome = v.pessoas[gente[0]].sobrenome;
  const a: AnoFora71 = { t: v.t, via, dest: d.id, paga: op.paga, mala: [...op.mala], et: 0, cenas: sorteiaCenas(v, d), feitas: [], livre: [], L: Math.min(100, comeco71(v, d) + (op.mala.includes('dic') ? 6 : 0)), sau: op.mala.includes('foto') ? 14 : 24, gente };
  x.atual = a; x.convite = undefined;
  if (op.mala.includes('doce')) { mexe(v, gente[0], 6); mexe(v, gente[1], 6); }
  if (v.jovem71 && v.jovem71.fim === undefined) { v.jovem71.hoje = undefined; if (!v.jovem71.fest?.inscrito) v.jovem71.fest = undefined; }
  escrever(v, { texto: `Embarcou para ${d.cidade}, ${nomeDoPais(d.pais)}, para um ano na casa de ${v.pessoas[gente[0]].nome}. ${{ familia: 'A família pagou.', bolsa: 'Foi com bolsa inteira.', clube: 'Meia cidade ajudou a pagar.', conta: 'Pagou do próprio bolso.' }[op.paga]}`, relevancia: 'marco', tema: 'lugar', tom: 'bom', pessoas: gente.slice(0, 1) });
  return op.mala.includes('doce') ? `${v.pessoas[gente[1]].nome} abriu o doce na porta e provou com o dedo.` : 'Na porta, ninguém sabia se era abraço ou aperto de mão. Foram os dois.';
}

export function fazerIntercambio71(v: Vida, op: OpIntercambio71): string {
  switch (op.acao) {
    case 'pedir': convidar71(v, idade(v) >= 18 ? 'faculdade' : 'escola'); return 'Você trouxe o folheto. Falta o país, falta quem paga e falta uma mala.';
    case 'recusar': recusar71(v); return 'Você ficou. O folheto virou marcador de livro.';
    case 'tentar': {
      const c = v.intercambio71!.convite!, r = rngDe(v.id, 'fora71', op.como, v.t), lar = lar71(v);
      let passou: boolean;
      if (op.como === 'bolsa') { const n = v.educacao.basica?.desempenho ?? v.educacao.matricula?.desempenho ?? 0; passou = n + r.int(0, 24) + (lar === 'acolhimento' ? 8 : 0) + (v.jovem71?.marcas.some(m => m.id === 'estudo') ? 6 : 0) >= 82; }
      else passou = r.chance(clamp(0.35 + turmaPerto(v) * 0.09 + (municipio(v.moradia.municipioId).perfil === 'pequena' ? 0.15 : 0), 0, 0.85));
      (passou ? (c.sim ??= []) : (c.nao ??= [])).push(op.como);
      return op.como === 'bolsa' ? (passou ? 'O seu nome estava na lista, o terceiro de cima para baixo. Você leu quatro vezes.' : 'A bolsa ficou com outra pessoa da escola. Você deu parabéns e foi a pé para casa.')
        : passou ? `Foram onze sábados de bingo. O total passou do valor por quatro moedas, ${turmaPerto(v) ? 'e a turma jura que as quatro eram dela' : 'e ninguém quis de volta'}.` : 'Deu para pagar a passagem de ida. Você devolveu, casa por casa, e ganhou café em todas.';
    }
    case 'partir': return partir(v, op);
    case 'repetir': { const { a, d } = noExterior71(v)!; a.ouviu = true; aplicar(v, a, d, { l: 3 }); return `${cenaAgora71(v)!.quem?.nome ?? 'A pessoa'} falou de novo, devagar, com as mãos ajudando.`; }
    case 'cena': {
      const { a, d } = noExterior71(v)!, k = cenaAgora71(v)!, o = k.ops.find(y => y.id === op.op)!, texto = frase71(v, a, k.bem ? o.tb : o.tm);
      aplicar(v, a, d, k.bem ? o.eb : o.em, k.c.q);
      a.feitas.push({ id: k.c.id, op: o.id, bem: k.bem, texto }); a.ouviu = undefined;
      const e = k.bem ? o.eb : o.em, q = v.pessoas[a.gente[k.c.q]];
      if (q && (e.casa ?? e.ami ?? 0) >= 11) lembrarCom(v, q.id, texto.length > 150 ? `${texto.slice(0, 149).replace(/\s+\S*$/, '')}…` : texto, 'amizade', 2);
      if (a.et >= ETAPAS71 - 1) a.pronto = true;
      return texto;
    }
    case 'livre': {
      const { a, d } = noExterior71(v)!, l = livres71(v).find(y => y.id === op.oque)!;
      aplicar(v, a, d, l.ef); if (l.laco) for (const p of cuidam71(v)) mexe(v, p.id, l.laco);
      a.livre.push({ oque: l.id, texto: l.t, et: a.et }); a.ouviu = undefined;
      if (saidasNaEpoca74(a).length < SAIDAS74) return l.t;
      a.et++;
      let extra = '';
      if (a.et === 3 && d.frio && !a.mala.includes('casaco')) { v.corpo.saude = clamp(v.corpo.saude - 3); aplicar(v, a, d, { casa: 4 }); extra = ` Em janeiro você passou uma semana de cama, e ${v.pessoas[a.gente[0]].nome} aprendeu a fazer a sopa que você descreveu.`; }
      a.sau = clamp(a.sau + (saidasNaEpoca74(a, a.et - 1).some(y => y.oque === 'casa') ? 6 : 13));
      if (a.et === 3 && d.sul && extra) extra = extra.replace('Em janeiro', 'Em julho');
      return `${l.t}${extra}`;
    }
    case 'voltar': return voltarDe(v, true);
    case 'filho_abrir': convidarFilho71(v, v.pessoas[op.id]); return `Você pôs o folheto na mesa, do lado de ${v.pessoas[op.id].nome}, e foi lavar um copo limpo.`;
    case 'filho_nao': { const x = v.intercambio71!, p = v.pessoas[x.conviteFilho!.id]; negarFilho71(v, p); mexe(v, p.id, -3); return `${p.nome} guardou o folheto na mochila e não tocou mais no assunto.`; }
    case 'filho_mandar': return mandarFilho(v, op);
    default: {
      const k = contatoAgora71(v)!, f = v.intercambio71!.filho!, o = k.ops.find(y => y.id === op.op)!, p = v.pessoas[f.id];
      if (o.custo) gastar70(v, `Para ${p.nome}, em ${k.c.onde}`, preco70(v, o.custo));
      mexe(v, f.id, o.laco); if (o.laco < 0) v.vinculos[f.id].tensao = clamp(v.vinculos[f.id].tensao - o.laco);
      f.soma += o.soma; k.item.feito = { op: o.id, texto: o.t };
      if (Math.abs(o.laco) >= 8) lembrarCom(v, f.id, o.t.length > 150 ? `${o.t.slice(0, 149).replace(/\s+\S*$/, '')}…` : o.t, 'apoio', 2);
      if (o.volta) { voltaDoFilho(v, true); }
      return o.t;
    }
  }
}
const turmaPerto = (v: Vida) => (v.jovem71?.turma ?? []).filter(x => (v.vinculos[x.id]?.proximidade ?? 0) >= 50).length;

/* ------------------------------------------------------------------ a volta */

function voltarDe(v: Vida, cedo: boolean): string {
  const x = v.intercambio71!, a = x.atual!, d = destino71(a.dest)!, natal = naturalDe(v), sabia = linguasDaPessoa(v).includes(d.lingua), casa = casaDeLa71(v, a);
  x.atual = undefined; x.convite = undefined;
  x.feitos.push({ t: v.t, dest: a.dest, via: a.via, L: Math.round(a.L), ...(!sabia && a.L >= 35 && a.L < 60 ? { lingua77: d.lingua } : {}), ...(cedo ? { cedo: true as const } : {}), gente: a.gente });
  v.fatos['fez_intercambio'] = v.t;
  const r = rngDe(v.id, 'fora71', 'volta', a.t);
  if (!sabia && a.L >= 60) { (v.mundo ??= { migracoes: [], adaptacao: 100, idiomas: [] }).idiomas.push(d.lingua); }
  if (d.lingua === 'inglês' && natal !== 'inglês') praticar(v, r, 'idiomas', cedo ? 0.6 : 1.5, 1.4);
  v.mente.felicidade = clamp(v.mente.felicidade + (cedo ? 0 : 5));
  registrarViagem(v, { destino: `${d.cidade}, ${nomeDoPais(d.pais)}`, paises: [d.pais], via: 'experiencia', dias: cedo ? 60 + a.et * 55 : 300 });
  const quem = a.gente.map(id => v.pessoas[id]).filter((p): p is Pessoa => !!p?.vivo).sort((p, q) => v.vinculos[q.id].proximidade - v.vinculos[p.id].proximidade)[0];
  if (quem && !cedo) lembrarCom(v, quem.id, `Um ano na mesma ${quem.id === a.gente[3] ? 'turma' : 'casa'}, em ${d.cidade}.`, 'distancia', 3);
  for (const id of a.gente) { const vin = v.vinculos[id]; if (vin && vin.proximidade >= 50) vin.estagio = vin.proximidade >= 70 ? 'amigo_proximo' : 'amigo'; }
  for (const t of v.jovem71?.turma ?? []) mexe(v, t.id, -4);
  const lingua = sabia ? 'Voltou com outro sotaque.' : a.L >= 60 ? `Voltou falando ${d.lingua}.` : a.L >= 35 ? `Voltou entendendo ${d.lingua}, se falarem devagar.` : `De ${d.lingua}, voltou com umas trinta palavras, todas de comida.`;
  const perdeu = Object.values(v.pessoas).find(p => !p.vivo && p.tMorte !== undefined && p.tMorte > a.t && !p.especie && ['mae', 'pai', 'avo', 'irmao', 'meio_irmao'].includes(v.vinculos[p.id]?.parentesco ?? ''));
  const texto = cedo ? `Voltou de ${d.cidade} antes da hora, em ${meses71(d)[a.et].toLowerCase()}. ${quem ? `${quem.nome} levou você ${anoDe(v.t) < DE_NAVIO71 ? 'à estação' : 'ao aeroporto'} e não perguntou por quê.` : 'Ninguém perguntou por quê.'} ${lingua}`
    : `Voltou de um ano em ${d.cidade}. ${casa >= 62 ? `Na casa de ${v.pessoas[a.gente[0]].nome}, a sua cadeira continua no lugar.` : quem ? `${quem.nome} é quem ficou desse ano.` : ''} ${lingua}${perdeu ? ` ${perdeu.nome} morreu enquanto você estava fora: a notícia chegou ${meioFora71(v) === 'carta' ? 'por telegrama, e o papel tinha onze palavras' : 'por telefone, num corredor'}.` : ''}`;
  escrever(v, { texto: texto.replace(/\s+/g, ' '), relevancia: 'marco', tema: 'lugar', tom: cedo ? 'neutro' : 'bom', pessoas: quem ? [quem.id] : [] });
  return cedo ? 'Na chegada, a sua rua parecia menor, e exatamente do tamanho certo.' : texto;
}
/** Anos depois, a casa de lá dá notícia. */
function lembranca(v: Vida): void {
  const f = v.intercambio71?.feitos.slice(-1)[0];
  if (!f || f.voltou !== undefined || v.t - f.t < 84) return;
  const r = rngDe(v.id, 'fora71', 'anos', v.t), d = destino71(f.dest)!;
  if (!r.chance(0.14)) return;
  const p = f.gente.map(id => v.pessoas[id]).filter((q): q is Pessoa => !!q?.vivo && (v.vinculos[q.id]?.proximidade ?? 0) >= 30).sort((a, b) => v.vinculos[b.id].proximidade - v.vinculos[a.id].proximidade)[0];
  if (!p) { f.voltou = v.t; return; }
  const k = f.gente.indexOf(p.id), casado = parceiro(v)?.p.nome;
  const texto = k <= 1 ? `Chegou uma caixa de ${d.cidade}: ${p.nome} estava arrumando o quarto que foi seu e mandou o que você esqueceu lá.` : k === 2 ? `${p.nome}, da casa de ${d.cidade}, escreveu para contar que vai se casar. No convite, o seu nome está na lista da família.` : `${p.nome}, de ${d.cidade}, passou pela sua cidade e ficou dois dias. ${casado ? `${casado} ouviu histórias que não conhecia.` : 'Vocês riram das mesmas três coisas.'}`;
  f.voltou = v.t; mexe(v, p.id, 10); v.mente.felicidade = clamp(v.mente.felicidade + 4);
  lembrarCom(v, p.id, `Deu notícia, anos depois de ${d.cidade}.`, 'antigo', 2);
  escrever(v, { texto, relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: [p.id] });
}

/* ------------------------------------------------------------------ o filho */

export const filhoDoConvite71 = (v: Vida): Pessoa | undefined => { const c = v.intercambio71?.conviteFilho, p = c ? v.pessoas[c.id] : undefined; return filhoPode71(v, p) ? p : undefined; };
const outroGenitor = (v: Vida, p: Pessoa): Pessoa | undefined => { const par = parceiro(v)?.p.id; return (p.genitores ?? []).filter(id => id !== 'eu' && id !== par).map(id => v.pessoas[id]).find(q => q?.vivo && !!v.vinculos[q.id] && !moraCom(v).includes(q)); };
export function formasDoFilho71(v: Vida, p: Pessoa, d: Destino71): { id: 'conta' | 'metade' | 'dividir' | 'bolsa'; rotulo: string; valor: number; diz: string; veredito: Veredito }[] {
  const c = preco70(v, d.preco), o = outroGenitor(v, p), e = dita71(v, p), apt = p.vida?.aptidao ?? 0;
  return [
    { id: 'conta', rotulo: 'Pagar tudo', valor: c, diz: 'Sai da sua conta', veredito: podePagar70(v, c) },
    { id: 'metade', rotulo: `Pagar metade; a outra ${e.ele} junta`, valor: Math.round(c / 2), diz: `${p.nome} vende a bicicleta, faz rifa e lava carros da rua inteira`, veredito: podePagar70(v, Math.round(c / 2)) },
    ...(o ? [{ id: 'dividir' as const, rotulo: `Dividir com ${o.nome}`, valor: Math.round(c / 2), diz: `${o.nome} e você pagam metade cada`, veredito: o.renda <= 0 ? bloqueio('incompativel', `${o.nome} não tem renda para isso.`) : (v.vinculos[o.id].tensao ?? 0) > 70 ? bloqueio('incompativel', `Hoje, ${o.nome} nem atende.`) : podePagar70(v, Math.round(c / 2)) }] : []),
    { id: 'bolsa', rotulo: 'A bolsa da escola', valor: 0, diz: 'Para quem vai muito bem nos estudos', veredito: apt >= 0.35 ? PERMITIDO : bloqueio('requisito', `As notas de ${p.nome} não chegam à bolsa.`) }
  ];
}
function ctxFilho(v: Vida, f: FilhoFora71): CtxFilho71 {
  const p = v.pessoas[f.id], d = destino71(f.dest)!, casa = moraCom(v), par = parceiro(v)?.p, o = outroGenitor(v, p);
  const velho = casa.find(q => !q.especie && q.id !== par?.id && idadePessoa(v, q) >= 70);
  return { v, f: dita71(v, p), d, onde: d.cidade, meio: meioFora71(v), n: f.contatos.length, la: f.la, irmaos: filhos(v).filter(q => q.id !== p.id && q.vivo && !!q.nome && casa.includes(q) && idadePessoa(v, q) >= 5).map(q => dita71(v, q)), velho: velho ? dita71(v, velho) : undefined, bicho: vinculosVivos(v).find(q => q.p.especie && q.vin.convivio.includes('casa'))?.p, outro: o ? dita71(v, o) : undefined, parceiro: par ? dita71(v, par) : undefined, t: p.temperamento, paga: f.paga };
}
export function contatoAgora71(v: Vida): { item: FilhoFora71['contatos'][number]; c: CtxFilho71; t: string; p: string; sinais: string[]; ops: OpFilho71[] } | undefined {
  const f = v.intercambio71?.filho, item = f?.contatos.find(x => !x.feito);
  if (!f || !item || !v.pessoas[f.id]?.vivo) return undefined;
  const k = CONTATOS71.find(x => x.id === item.id), c = { ...ctxFilho(v, f), n: f.contatos.indexOf(item) };
  if (!k || (k.quando && !k.quando(c))) return undefined;
  return { item, c, t: k.t(c), p: k.p(c), sinais: k.sinais(c), ops: k.ops(c).filter(o => !o.custo || podeTentar(podePagar70(v, preco70(v, o.custo)))) };
}
function mandarFilho(v: Vida, op: Extract<OpIntercambio71, { acao: 'filho_mandar' }>): string {
  const x = v.intercambio71!, p = v.pessoas[x.conviteFilho!.id], d = destino71(op.dest)!, forma = formasDoFilho71(v, p, d).find(f => f.id === op.paga)!, r = rngDe(v.id, 'fora71', 'filho', p.id);
  if (forma.valor) gastar70(v, `O ano de ${p.nome} em ${d.cidade}`, forma.valor);
  // A família de lá só tem nome: quem convive com ela é o filho, não você.
  const la = d.casa.map((g): string => { const q = criarPessoa(v, r, { genero: g.g, idade: g.idade, municipioId: cidadeDe71(d)!.id }); delete v.pessoas[q.id]; return q.nome; }) as [string, string, string];
  x.conviteFilho = undefined;
  const f: FilhoFora71 = { id: p.id, dest: d.id, t: v.t, paga: op.paga, la, contatos: [], soma: 0 };
  x.filho = f;
  for (let k = 0; k < 3; k++) { const c = ctxFilho(v, f), s = sortear71(v, 'filhofora', CONTATOS71.filter(y => !f.contatos.some(z => z.id === y.id)), c, rngDe(v.id, 'fora71', 'contato', p.id, k)); if (s) f.contatos.push({ id: s.id }); }
  mexe(v, p.id, op.paga === 'metade' ? 5 : 6);
  lembrarCom(v, p.id, op.paga === 'bolsa' ? (anoDe(v.t) < DE_NAVIO71 ? 'Você me levou ao porto e ficou até o navio sumir.' : 'Você me levou ao aeroporto e ficou até o avião sumir.') : 'O ano fora foi presente seu.', 'apoio', 3);
  escrever(v, { texto: `${p.nome} foi passar um ano em ${d.cidade}, ${nomeDoPais(d.pais)}, na casa de ${la[0]} e ${la[1]}.`, relevancia: 'biografia', tema: 'filhos', tom: 'bom', pessoas: [p.id] });
  return anoDe(v.t) < DE_NAVIO71 ? `${p.nome} subiu a escada do navio sem olhar para trás. No último degrau, olhou.` : `${p.nome} passou pela fila sem olhar para trás. No último portão, olhou.`;
}
function voltaDoFilho(v: Vida, cedo = false): void {
  const x = v.intercambio71!, f = x.filho!, p = v.pessoas[f.id];
  x.filho = undefined; (x.foram ??= []).push(f.id);
  if (!p?.vivo || !v.vinculos[f.id]) return;
  const c = ctxFilho(v, f), feitos = f.contatos.filter(k => k.feito).length;
  if (p.vida) p.vida.aptidao = clamp(p.vida.aptidao + (cedo ? 0.03 : 0.08 + Math.min(0.08, f.soma * 0.008)), -1, 1);
  if (cedo) { escrever(v, { texto: `${p.nome} voltou de ${c.onde} antes do combinado, e a cama ${c.f.dele} já estava feita.`, relevancia: 'biografia', tema: 'filhos', tom: 'neutro', pessoas: [p.id] }); return; }
  const tom = f.soma >= 7 ? 'bom' : f.soma >= 3 || !feitos ? 'meio' : 'ruim';
  mexe(v, p.id, tom === 'bom' ? 6 : tom === 'meio' ? 2 : -2);
  escrever(v, { texto: VOLTA_FILHO71[tom](c), relevancia: 'biografia', tema: 'filhos', tom: tom === 'ruim' ? 'neutro' : 'bom', pessoas: [p.id] });
}

registrarExtra38(['intercambio71'], dispIntercambio71 as never, fazerIntercambio71 as never);

/* ------------------------------------------------------------------ o ano */
export function anoDoIntercambio71(v: Vida): void {
  const x = v.intercambio71;
  if (!x || v.morte) return;
  if (x.atual) voltarDe(v, false);
  if (x.filho && x.filho.t < v.t) voltaDoFilho(v);
  if (x.convite && x.convite.t < v.t) { x.convite = undefined; x.disseNao = v.t - 1; }
  if (x.conviteFilho && x.conviteFilho.t < v.t) x.conviteFilho = undefined;
  lembranca(v);
}
registrarGanchoDoAno39(v => anoDoIntercambio71(v));
// O modo rápido para na sua viagem e na notícia do filho; o convite passa, como sempre passou.
ESPERAS58.push(v => { const x = noExterior71(v); return x && !x.a.pronto && x.a.feitas.length > 0 ? { id: `fora71_${x.a.t}`, titulo: `O seu ano em ${x.d.cidade}`, onde: 'Carreira › Formação' } : undefined; });

export { cabeConvite71, destino71, DESTINOS71, doPais, entende71, filhoPode71, palavras71, podeIntercambio71 };
export type { Destino71, OpFora71 };

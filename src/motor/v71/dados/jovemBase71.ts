/**
 * VIDA 71 · a adolescência: quem cria esta pessoa, como é a vida dela, e as palavras com que as situações falam disso.
 * Uma situação lê daqui (`CtxJ71`) quem está em casa, quem é a turma, se há escola ou trabalho, o dinheiro, o lugar e a época.
 */
import type { Pessoa, Vida, Vinculo } from '../../tipos';
import { avos, idade, irmaos, mae, moraCom, pai, idadePessoa } from '../../nucleo';
import { comPreposicao, flex, ge, listaNatural } from '../../texto';
import { municipio, pertoDaAgua } from '../../dados/lugares';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { recursosDaFamilia } from '../../sistemas/origem';
import { noAlojamento74 } from '../../sistemas/domicilio';
import { ladoDaVida, paisNatal } from '../../mundo/vida';
import { temAcesso } from '../../eras/base/contexto';
import { perfilDoPais, temPerfil } from '../../mundo/registro';
import { retrato71, type Caso71, type Retrato71 } from '../retrato71';

/** Quem cria. `duas`: mãe e pai separados, na mesma cidade, os dois presentes. `so`: ninguém mais velho em casa. */
export type Lar71 = 'dois' | 'um' | 'padrasto' | 'duas' | 'avos' | 'irmao' | 'parente' | 'acolhimento' | 'alojamento' | 'so';
export type TipoJ71 = 'festa' | 'casa' | 'escola' | 'trabalho' | 'amigo' | 'rua' | 'amor' | 'volta';
export type MarcaJ71 = 'assume' | 'mente' | 'junta' | 'segredo' | 'chave' | 'cuida' | 'ganha' | 'leal' | 'coragem' | 'estudo';
export const MARCAS_J71: Record<MarcaJ71, string> = {
  assume: 'Conta antes que descubram', mente: 'Mente sem piscar', junta: 'Junta quem brigou', segredo: 'Guarda segredo dos outros', chave: 'Tem a chave de casa',
  cuida: 'Cuida de quem mora com você', ganha: 'Já ganhou o próprio dinheiro', leal: 'Fica do lado de quem precisa', coragem: 'Vai na frente', estudo: 'Estudou quando era difícil'
};
export interface Mentira71 { disse: string; verdade: string }
export interface EfeitoJ71 {
  /** O laço com a primeira e a segunda pessoa da situação, com a turma toda e com quem cria (a confiança à parte). */
  a?: number; b?: number; turma?: number; laco?: number; conf?: number;
  feliz?: number; estr?: number; nota?: number; musica?: number;
  marca?: MarcaJ71; briga?: true; paz?: true; mentira?: Mentira71; limpa?: true;
  /** O que a família gasta, em valor de base; `ganho`: o que entra para você. */
  familia?: number; ganho?: number;
}
export interface OpcaoJ71 { id: string; r: string; ef: EfeitoJ71; t: string; /** Por que não dá, quando não dá. */ nao?: string; /** O que se sabe antes e o efeito não diz. */ sobre?: string }
export interface SituacaoJ71 extends Caso71<CtxJ71> {
  tipo: TipoJ71;
  /** Quantos da turma entram. */
  n?: 0 | 1 | 2;
  /** Quem pode ser a primeira pessoa, quando não é qualquer um da turma. */
  quem?: (c: CtxJ71) => Pessoa[];
  t: (c: CtxJ71) => string; p: (c: CtxJ71) => string; ops: (c: CtxJ71) => OpcaoJ71[];
}

const PAIS = new Set(['mae', 'pai', 'madrasta', 'padrasto']);
const vinDe = (v: Vida, p: Pessoa): Vinculo | undefined => v.vinculos[p.id];

/** Os adultos que respondem por você na casa onde você mora. */
export function cuidam71(v: Vida): Pessoa[] {
  if (v.moradia.acolhimento) return [];
  const adultos = moraCom(v).filter(p => !p.especie && idadePessoa(v, p) >= 18);
  const par = (p: Pessoa) => vinDe(v, p)?.parentesco ?? '';
  const ps = adultos.filter(p => PAIS.has(par(p)));
  const ordem = (p: Pessoa) => ['mae', 'pai', 'madrasta', 'padrasto'].indexOf(par(p));
  if (ps.length) return ps.sort((a, b) => ordem(a) - ordem(b));
  const vs = adultos.filter(p => par(p) === 'avo');
  if (vs.length) return vs;
  const resp = adultos.filter(p => p.id === v.moradia.anfitriaoId || p.id === v.origem.responsavelId);
  if (resp.length) return resp;
  return adultos.filter(p => ['tio', 'irmao', 'meio_irmao', 'primo'].includes(par(p))).slice(0, 1);
}
/** Mãe ou pai vivo que mora em outra casa. */
export function outroLado71(v: Vida): Pessoa | undefined {
  const aqui = new Set(moraCom(v).map(p => p.id));
  return [mae(v), pai(v)].find(p => !!p?.vivo && !aqui.has(p.id) && !v.vinculos[p.id]?.ruptura);
}
export function lar71(v: Vida): Lar71 {
  if (v.moradia.acolhimento) return 'acolhimento';
  if (noAlojamento74(v)) return 'alojamento';
  const cs = cuidam71(v);
  if (!cs.length) return 'so';
  const pars = cs.map(p => vinDe(v, p)?.parentesco ?? '');
  if (pars.some(x => x === 'mae' || x === 'pai')) {
    if (pars.includes('padrasto') || pars.includes('madrasta')) return 'padrasto';
    if (pars.includes('mae') && pars.includes('pai')) return 'dois';
    const o = outroLado71(v);
    return o && o.municipioId === v.moradia.municipioId && (v.vinculos[o.id]?.proximidade ?? 0) >= 30 ? 'duas' : 'um';
  }
  if (pars.some(x => x === 'padrasto' || x === 'madrasta')) return 'padrasto';
  if (pars.includes('avo')) return 'avos';
  return pars.some(x => x === 'irmao' || x === 'meio_irmao') ? 'irmao' : 'parente';
}

/** "a sua mãe", "o seu avô", ou o nome (tia, irmã mais velha, quem acolheu). */
export function chama71(v: Vida, p: Pessoa): string {
  const x = vinDe(v, p)?.parentesco;
  if (x === 'mae' || x === 'pai') return flex(p.genero, 'o seu pai', 'a sua mãe', p.nome);
  if (x === 'avo') return flex(p.genero, 'o seu avô', 'a sua avó', p.nome);
  return p.nome;
}
export const cap71 = (x: string): string => x.charAt(0).toUpperCase() + x.slice(1);

export interface PessoaDita71 { p: Pessoa; n: string; o: string; ele: string; dele: string; Ele: string; idade: number }
export interface CtxJ71 {
  v: Vida; casa: Retrato71; i: number; ano: number; lar: Lar71; conf: number;
  cuida: Pessoa[];
  /** Quem responde por você, dito na frase: `q` "a sua mãe", `Q` no começo, `dq` "da sua mãe", `eq` "ela". `qn`: só o nome. */
  q: string; Q: string; dq: string; eq: string; dele: string; qo: string; aq: string;
  /** A segunda pessoa que cria, quando há. */
  q2?: string;
  escola: boolean; particular: boolean; nota: number; trabalho?: string; folga: number;
  pequena: boolean; metropole: boolean; agua: boolean; cidade: string;
  turma: Pessoa[]; a: PessoaDita71; b: PessoaDita71;
  menores: { p: Pessoa; idade: number }[]; velhos: { p: Pessoa; idade: number }[]; irmao?: Pessoa; outro?: Pessoa;
  /** Você, na concordância ("sozinho", "sozinha"). */
  o: string;
  marcas: ReadonlySet<string>; mentiras: Mentira71[]; briga: boolean; amor?: Pessoa; amorPasso: number;
  /** O que há em casa neste ano (hoje, tudo): telefone, rádio, televisão, luz elétrica, toca-fitas. */
  tel: boolean; radio: boolean; tv: boolean; luz: boolean; fita: boolean;
  /** Moças e rapazes na mesma sala? E o lado leste da Alemanha dividida. */
  mista: boolean; leste: boolean;
  /** Mora em país de outra língua, com família que veio de fora. */
  deFora: boolean;
  /** Escolhe pela época: `[até este ano, o que se diz]`. */
  ep: (...xs: [number, string][]) => string;
}
export const dita71 = (v: Vida, p: Pessoa): PessoaDita71 => ({ p, n: p.nome, o: flex(p.genero, 'o', 'a', 'e'), ele: flex(p.genero, 'ele', 'ela', 'elu'), Ele: flex(p.genero, 'Ele', 'Ela', 'Elu'), dele: flex(p.genero, 'dele', 'dela', 'delu'), idade: idadePessoa(v, p) });

/** A sala é mista neste país, neste ano e nesta escola? (docs/notas/FONTES-71-jovem.md) */
export function mista71(pais: string, ano: number, particular: boolean, pequena: boolean, leste = false): boolean {
  if (pais === 'JP') return ano >= 1947;
  if (pequena) return true;
  if (pais === 'BR') return ano >= (particular ? 1965 : 1950);
  if (pais === 'DE') return ano >= (leste ? 1945 : 1960);
  if (pais === 'US') return !particular || ano >= 1970;
  return (pais !== 'GB' && pais !== 'AR') || ano >= 1965;
}

export interface FioJ71 { conf: number; turma: Pessoa[]; marcas: string[]; mentiras: Mentira71[]; briga: boolean; amor?: Pessoa; amorPasso: number }
export function ctxJ71(v: Vida, f: FioJ71, a?: string, b?: string): CtxJ71 {
  const casa = retrato71(v), lar = lar71(v), cuida = cuidam71(v), m = municipio(v.moradia.municipioId), basica = v.educacao.evadiu ? undefined : v.educacao.basica;
  const p0 = cuida[0], q = p0 ? chama71(v, p0) : lar === 'acolhimento' ? (casa.ano < 1975 ? 'a encarregada da casa' : 'a educadora de plantão') : lar === 'alojamento' ? 'o monitor do alojamento' : 'ninguém';
  const g = p0?.genero ?? 'feminino', leste = casa.pais === 'DE' && casa.ano < 1991 && ladoDaVida(v) === 'leste', nada: Pessoa = f.turma[0] ?? p0 ?? casa.mora[0]?.p ?? ({ id: '', nome: 'alguém', genero: 'feminino', tNasc: v.eu.tNasc, vivo: true } as Pessoa);
  const irm = new Set(irmaos(v).map(p => p.id)), emp = v.trabalho.atual;
  const natal = paisNatal(v), aqui = casa.pais, falaDaCasa = temPerfil(natal) ? perfilDoPais(natal).idiomas[0] : undefined;
  return {
    v, casa, i: idade(v), ano: casa.ano, lar, conf: f.conf, cuida,
    q, Q: cap71(q), dq: comPreposicao('de', q), aq: q.startsWith('a ') ? `à ${q.slice(2)}` : q.startsWith('o ') ? `ao ${q.slice(2)}` : `a ${q}`, eq: flex(g, 'ele', 'ela', 'elu'), dele: flex(g, 'dele', 'dela', 'delu'), qo: flex(g, 'o', 'a', 'e'),
    q2: cuida[1] ? chama71(v, cuida[1]) : undefined,
    escola: !!basica, particular: basica?.rede === 'privada', nota: basica?.desempenho ?? 0,
    trabalho: emp ? ocupacaoOuNula(emp.ocupacaoId)?.nome[ge(v) === 'feminino' ? 1 : 0].toLowerCase() : undefined,
    folga: lar === 'acolhimento' || lar === 'so' ? 0 : recursosDaFamilia(v).folga,
    pequena: m.perfil === 'pequena', metropole: m.perfil === 'metropole' || m.perfil === 'metropolitana', agua: pertoDaAgua(m.id), cidade: m.nome,
    turma: f.turma, a: dita71(v, (a && v.pessoas[a]) || nada), b: dita71(v, (b && v.pessoas[b]) || f.turma[1] || nada),
    menores: casa.mora.filter(x => irm.has(x.p.id) && x.idade >= 2 && x.idade <= 11 && !!x.p.nome), velhos: casa.mora.filter(x => (x.idoso || x.fragil) && x.idade >= 18),
    irmao: irmaos(v).filter(p => p.vivo && moraCom(v).includes(p) && idadePessoa(v, p) >= 13 && idadePessoa(v, p) <= 24 && !cuida.includes(p)).sort((x, y) => x.tNasc - y.tNasc)[0],
    outro: outroLado71(v), o: flex(ge(v), 'o', 'a', 'e'),
    marcas: new Set(f.marcas), mentiras: f.mentiras, briga: f.briga, amor: f.amor, amorPasso: f.amorPasso,
    deFora: natal !== aqui && !!falaDaCasa && temPerfil(aqui) && !perfilDoPais(aqui).idiomas.includes(falaDaCasa) && cuida.length > 0,
    tel: temAcesso(v, 'telefone_fixo'), radio: temAcesso(v, 'radio'), tv: temAcesso(v, 'tv'), luz: temAcesso(v, 'eletricidade'), fita: temAcesso(v, 'toca_fitas'),
    mista: mista71(casa.pais, casa.ano, basica?.rede === 'privada', m.perfil === 'pequena', leste), leste,
    ep: (...xs) => (xs.find(x => casa.ano < x[0]) ?? xs[xs.length - 1])[1]
  };
}
export const temAvos71 = (v: Vida): boolean => avos(v).some(p => p.vivo);

/* ------------------------------------------------------------------ a hora de voltar */

export interface Hora71 { /** 24 é meia-noite; 0, sem sair; ausente, ninguém marca. */ h?: number; de: string; porque: string }
export const horaT71 = (h?: number): string => (h === undefined ? 'Sem hora' : h === 0 ? 'Sem sair' : h >= 24 ? 'Meia-noite' : `${h} horas`);
const base = (conf: number) => (conf < 25 ? 0 : conf < 42 ? 20 : conf < 62 ? 21 : conf < 80 ? 22 : 23);
export function horaDe71(c: CtxJ71, conf = c.conf): Hora71[] {
  const idadeMuda = c.i <= 13 ? -1 : c.i >= 17 ? 1 : 0, epoca = c.ano < 1940 ? -2 : c.ano < 1965 ? -1 : 0, moca = c.o === 'a' && c.ano < 1960 ? -1 : 0;
  const por = (d: number) => { const b = base(conf); return b === 0 ? 0 : Math.max(18, Math.min(24, b + d + idadeMuda + epoca + moca)); };
  if (c.ano < 1965 && c.cuida.length && conf < 25) return [{ h: 0, de: c.Q, porque: c.escola ? 'Da escola para casa, sem parar na esquina. Domingo, só a visita aos parentes.' : 'Do serviço para casa. Nem portão, nem praça, até segunda ordem.' }];
  switch (c.lar) {
    case 'so': return [{ de: 'Você', porque: 'Ninguém fica acordado esperando. Às vezes você gostaria.' }];
    case 'acolhimento': return [{ h: conf < 25 ? 0 : c.i >= 16 ? 21 : 20, de: 'A regra da casa', porque: c.ano < 1975 ? 'Vale para todos. Depois dessa hora, o portão tem cadeado.' : 'Vale para todos. Mais tarde que isso, só com autorização assinada antes.' }];
    case 'alojamento': return [{ h: conf < 25 ? 0 : c.i >= 16 ? 22 : 21, de: 'A regra do alojamento', porque: 'O monitor confere os quartos. Véspera de jogo, uma hora antes.' }];
    case 'avos': return [{ h: por(-1), de: c.Q, porque: `${c.Q} não dorme enquanto a porta não bate.` }];
    case 'irmao': return [{ h: por(1), de: c.Q, porque: `${c.Q} já teve a sua idade há pouco tempo.` }];
    case 'duas': return [{ h: por(0), de: c.Q, porque: 'Na casa da semana.' }, ...(c.outro ? [{ h: Math.min(24, Math.max(18, base(Math.max(42, c.v.vinculos[c.outro.id]?.confianca ?? 50)) + 1 + idadeMuda + epoca + moca)), de: cap71(chama71(c.v, c.outro)), porque: 'Na outra casa, a regra é outra.' }] : [])];
    case 'parente': return [{ h: por(0), de: c.Q, porque: 'A casa não é sua, e a regra também não.' }];
    default: return [{ h: por(0), de: c.cuida.length > 1 ? 'Em casa' : c.Q, porque: c.cuida.length > 1 ? `${cap71(listaNatural(c.cuida.slice(0, 2).map(p => chama71(c.v, p))))} já conversaram sobre isso.` : `${c.Q} decide sem ter com quem dividir.` }].map(h => (moca && h.h ? { ...h, porque: `${h.porque} Para moça, o relógio anda mais depressa.` } : h));
  }
}

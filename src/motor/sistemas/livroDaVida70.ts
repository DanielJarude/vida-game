/**
 * VIDA 70 · O LIVRO DA VIDA: a vida inteira em capítulos, com o rosto de cada fase, e as conquistas. Lido das memórias
 * que o save já tem; nada é inventado. O livro pronto é pequeno e não depende da vida: é ele que fica na estante.
 */
import type { Genero, Vida, Visual } from '../tipos';
import { anoDe } from '../tempo';
import { idade } from '../nucleo';
import { flex } from '../texto';
import { nomeLugar } from '../dados/lugares';
import { memoriasDaVida, type Memoria } from './albumDaVida';
import { conquistasDaVida70 } from './conquistas70';
import { trajetoriasDaVida } from './legado';
import { desafio70 } from '../dados/desafios70';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { oficioDaVida55 } from '../v55/legado/legado55';

export interface Rosto70 { visual?: Visual; genero: Genero; semente: string; idade: number; nome: string }
export interface Capitulo70 { titulo: string; periodo: string; textos: string[]; legenda: string; rosto: Rosto70; com?: Rosto70 }
export interface LivroDaVida70 {
  id: string; nome: string; anos: string; idade: number; linha: string; rosto: Rosto70;
  capitulos: Capitulo70[]; conquistas: { texto: string; ano: number; de: string }[]; fim: string; causa?: string; desafio?: { titulo: string; cumprido: boolean };
}
export const CAPITULOS_NO_MAXIMO70 = 8;
const FASES: [number, number, string][] = [[0, 12, 'A infância'], [13, 19, 'A juventude'], [20, 29, 'Os vinte anos'], [30, 44, 'O meio do caminho'], [45, 59, 'A vida feita'], [60, 74, 'Depois dos sessenta'], [75, 140, 'Os últimos anos']];
const corta = (t: string, n: number) => (t.length <= n ? t : `${t.slice(0, n - 1).replace(/[\s,;.—-]+\S*$/, '')}…`);
/** A despedida de avô ou avó pesa menos: numa família grande, seriam o livro inteiro. */
const deAvo = (m: Memoria) => /^(Sua avó|Seu avô|Sua bisavó|Seu bisavô) .*morreu/.test(m.texto);
const generico = (t: string) => /^(A|O|Uma|Um) \S+$/.test(t);
const GRUPO: Partial<Record<Memoria['categoria'], string>> = { familia: 'gente', relacionamentos: 'gente', carreira: 'trabalho', educacao: 'estudo', esportes: 'feito', conquistas: 'feito' };
const grupo = (m: Memoria) => GRUPO[m.categoria] ?? 'resto';
/** As cinco que contam a fase: a melhor de cada assunto primeiro, depois as mais fortes. */
function escolher(fortes: Memoria[]): Memoria[] {
  const out: Memoria[] = [], gs = new Set<string>();
  for (const m of fortes) if (!deAvo(m) && !gs.has(grupo(m))) { gs.add(grupo(m)); out.push(m); }
  for (const m of fortes) if (out.length < 5 && !out.includes(m) && !(deAvo(m) && out.some(deAvo))) out.push(m);
  return out.slice(0, 5).sort((a, b) => a.t - b.t);
}
const valor = (m: Memoria) => (deAvo(m) ? -4 : 0) + m.destaque * 3 + (m.tom === 'neutro' || !m.tom ? 0 : 1) + (m.pessoaId ? 1 : 0);

/** Os trabalhos que duraram viram uma frase só ("Foi pedreiro por 17 anos"), no lugar do dia em que começaram. */
function comTrabalhos(v: Vida, ms: Memoria[]): Memoria[] {
  const fim = v.morte?.t ?? v.t;
  const longos = [...v.trabalho.historico, ...(v.trabalho.atual ? [{ ...v.trabalho.atual, tFim: fim }] : [])].filter(e => e.tFim - e.tInicio >= 36 && ocupacaoOuNula(e.ocupacaoId));
  const novos = longos.map((e, k): Memoria => {
    const n = Math.floor((e.tFim - e.tInicio) / 12), nome = ocupacaoOuNula(e.ocupacaoId)!.nome[v.eu.genero === 'feminino' ? 1 : 0];
    return { id: `trab${k}`, t: e.tInicio, idade: Math.max(0, Math.floor((e.tInicio - v.eu.tNasc) / 12)), ano: anoDe(e.tInicio), categoria: 'carreira', tipo: 'trabalho70', titulo: `${n} anos como ${nome}`,
      texto: `Trabalhou ${n} anos como ${nome}, de ${anoDe(e.tInicio)} a ${anoDe(e.tFim)}.`, destaque: n >= 10 ? 2 : 1, tom: 'bom' };
  });
  return [...ms.filter(m => !((m.tipo === 'emprego' || m.tipo === 'primeiro_emprego') && longos.some(e => Math.abs(e.tInicio - m.t) <= 12))), ...novos].sort((a, b) => a.t - b.t);
}

export function livroDaVida70(v: Vida): LivroDaVida70 {
  const i = idade(v), g = v.eu.tratamento ?? v.eu.genero;
  const eu = (n: number): Rosto70 => ({ visual: v.eu.visual, genero: v.eu.genero, semente: v.eu.semente ?? 'eu', idade: Math.max(0, Math.min(i, n)), nome: v.eu.nome });
  const ms = comTrabalhos(v, memoriasDaVida(v).filter(m => !/^Morreu aos \d/.test(m.texto)));
  const usados = new Set<string>();
  const capitulos: Capitulo70[] = [];
  for (const [de, ate, nome] of FASES) {
    if (de > i) break;
    const da = ms.filter(m => m.idade >= de && m.idade <= ate);
    if (!da.length) continue;
    const fortes = [...da].sort((a, b) => valor(b) - valor(a) || a.t - b.t);
    const forte = fortes[0];
    const textos: string[] = [];
    for (const m of escolher(fortes)) if (!usados.has(m.texto)) { usados.add(m.texto); textos.push(corta(m.texto, 190)); }
    if (!textos.length) continue;
    const p = forte.pessoaId ? v.pessoas[forte.pessoaId] : undefined;
    const t0 = v.eu.tNasc + de * 12, t1 = Math.min(v.t, v.eu.tNasc + (ate + 1) * 12 - 1);
    const titulo = de === 0 ? nome : forte.destaque >= 1 && !deAvo(forte) && !generico(forte.titulo) && forte.titulo.length <= 44 ? forte.titulo : nome;
    capitulos.push({
      titulo, periodo: `${titulo === nome ? '' : `${nome} · `}${anoDe(t0) === anoDe(t1) ? anoDe(t0) : `${anoDe(t0)} a ${anoDe(t1)}`}`,
      textos, legenda: de === 0 && forte.idade === 0 ? 'Nos primeiros anos' : generico(forte.titulo) ? `Aos ${forte.idade} anos` : corta(forte.titulo, 60), rosto: eu(de === 0 ? Math.max(6, forte.idade) : forte.idade),
      ...(p?.nome && !p.especie ? { com: { visual: p.visual, genero: p.genero, semente: p.id, idade: Math.max(0, Math.floor((forte.t - p.tNasc) / 12)), nome: p.nome } } : {})
    });
  }
  // O crime não vira o título da capa: o que ele deixou está nos capítulos.
  const oficio0 = oficioDaVida55(v, trajetoriasDaVida(v)), oficio = oficio0 && !/ficha/i.test(oficio0) ? oficio0 : undefined;
  const cs = conquistasDaVida70(v);
  const melhores = [...cs].sort((a, b) => b.peso - a.peso || a.t - b.t).slice(0, 14).sort((a, b) => a.t - b.t);
  return {
    id: `${v.id}~${v.eu.tNasc}`, nome: `${v.eu.nome} ${v.eu.sobrenome}`.trim(), anos: `${anoDe(v.eu.tNasc)} a ${anoDe(v.morte?.t ?? v.t)}`, idade: i, rosto: eu(i),
    linha: oficio ? `${oficio.charAt(0).toUpperCase()}${oficio.slice(1)}, de ${nomeLugar(v.eu.municipioNatal)}` : `${flex(g, 'Nascido', 'Nascida', 'Nascide')} em ${nomeLugar(v.eu.municipioNatal)}`,
    capitulos: capitulos.slice(0, CAPITULOS_NO_MAXIMO70), conquistas: melhores.map(c => ({ texto: corta(c.texto, 90), ano: c.ano, de: c.de })),
    fim: `O que ${flex(g, 'ele', 'ela', 'elu')} deixou feito`, ...(v.morte ? { causa: `Morreu aos ${i} ${i === 1 ? 'ano' : 'anos'}, em ${nomeLugar(v.moradia.municipioId)} (${v.morte.causa}).` } : {}),
    ...(v.desafio70 && desafioDe(v) ? { desafio: { titulo: desafioDe(v)!, cumprido: v.desafio70.cumprido !== undefined } } : {})
  };
}
const desafioDe = (v: Vida) => desafio70(v.desafio70?.id)?.titulo;

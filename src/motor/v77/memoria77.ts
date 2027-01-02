/**
 * VIDA 77 · O QUE VOCÊ JÁ FEZ POR CADA UM. Antes de alguém pedir, o jogo olha o que existe de verdade: a casa, o carro e os
 * estudos que a pessoa já tem (os que você deu, os que ela comprou, os de quem mora com ela) e as vezes em que você já
 * ajudou ou disse não. O pedido que não faz mais sentido não chega; o que volta, diz que se lembra.
 * Estado: `v.feitos77` (opcional). Nas vidas de antes, a história da relação conta o que foi dado.
 */
import type { Bem, Pessoa, Vida } from '../tipos';

export type Coisa77 = 'casa' | 'carro' | 'estudo' | 'divida' | 'dinheiro';
export type Como77 = 'deu' | 'emprestou' | 'negou' | 'comprou';
export interface Feito77 { o: Coisa77; como: Como77; t: number }
const GUARDA = 16;

export function lembrar77(v: Vida, pessoaId: string, o: Coisa77, como: Como77, t = v.t): void {
  const m = (v.feitos77 ??= {});
  m[pessoaId] = [...(m[pessoaId] ?? []).filter(x => !(x.o === o && x.como === como && x.t === t)), { o, como, t }].slice(-GUARDA);
}

const DA_HISTORIA: [RegExp, Coisa77, Como77][] = [
  [/^A entrada do apartamento|^Você deu a entrada de um imóvel/, 'casa', 'deu'], [/^Você deu um carro de presente/, 'carro', 'deu'], [/^Você deu (o pagar|pagar) os estudos/, 'estudo', 'deu'], [/^Você deu quitar a dívida/, 'divida', 'deu'],
  [/^Você emprestou dinheiro/, 'dinheiro', 'emprestou'], [/^Pediu dinheiro, e você deu/, 'dinheiro', 'deu'], [/^Pediu dinheiro, e você negou/, 'dinheiro', 'negou']
];
/** Tudo o que se sabe, do mais antigo para o mais novo: o registro, os presentes grandes e a história da relação. */
export function feitos77(v: Vida, pessoaId: string): Feito77[] {
  const out = [...(v.feitos77?.[pessoaId] ?? [])];
  const por = (x: Feito77) => { if (!out.some(y => y.o === x.o && y.como === x.como && Math.abs(y.t - x.t) < 12)) out.push(x); };
  for (const d of v.presentes711?.dados ?? []) if (d.para === pessoaId && d.tipo !== 'peca') por({ o: d.tipo === 'imovel' ? 'casa' : d.tipo === 'veiculo' ? 'carro' : 'dinheiro', como: 'deu', t: d.t });
  for (const h of v.vinculos[pessoaId]?.historia ?? []) for (const [rx, o, como] of DA_HISTORIA) if (rx.test(h.texto)) por({ o, como, t: h.t });
  if (v.fatos[`estudo_pago_${pessoaId}`] !== undefined) por({ o: 'estudo', como: 'deu', t: v.fatos[`estudo_pago_${pessoaId}`] });
  return out.filter(x => x.t <= v.t).sort((a, b) => a.t - b.t);
}

/* ------------------------------------------------------------------ o que a pessoa tem */

const bens = (p: Pessoa): Bem[] => p.posses?.bens ?? [];
const doMundo = (p: Pessoa, rx: RegExp) => (p.npc19?.posses ?? []).some(x => rx.test(x.tipo));
/** Devolveu, vendeu: o presente que já não está com a pessoa. */
const perdido = (v: Vida, id: string, tipo: 'imovel' | 'veiculo') => { const l = (v.presentes711?.dados ?? []).filter(d => d.para === id && d.tipo === tipo); return l.length > 0 && l.every(d => d.fim); };
const comQuem = (v: Vida, p: Pessoa): Pessoa[] => { const par = p.parceiroId ? v.pessoas[p.parceiroId] : undefined; return par?.vivo ? [p, par] : [p]; };

/** A pessoa (ou quem vive com ela) já tem casa própria? */
export const temCasa77 = (v: Vida, p: Pessoa): boolean => comQuem(v, p).some(x => bens(x).some(b => b.tipo === 'imovel') || doMundo(x, /^(casa|apartamento)$/)
  || (!perdido(v, x.id, 'imovel') && feitos77(v, x.id).some(f => f.o === 'casa' && f.como !== 'negou')));
export const temCarro77 = (v: Vida, p: Pessoa): boolean => bens(p).some(b => b.tipo === 'veiculo') || doMundo(p, /^(carro|moto)$/)
  || (!perdido(v, p.id, 'veiculo') && feitos77(v, p.id).some(f => f.o === 'carro' && f.como !== 'negou' && v.t - f.t < 180));

/* ------------------------------------------------------------------ os pedidos */

interface Pedido77 {
  papel: string;
  /** O que o pedido supõe que falta à pessoa (quem já tem não pede). */
  falta?: 'casa' | 'carro' | 'estudo';
  o: Coisa77;
  /** O que cada opção quer dizer, para lembrar depois. */
  opcoes: Record<string, Como77>;
}
/** Todo pedido de alguém a você. Um pedido novo entra aqui: o teste confere que nenhum ficou de fora. */
export const PEDIDOS_77: Record<string, Pedido77> = {
  adu1241_filho_entrada: { papel: 'filho', falta: 'casa', o: 'casa', opcoes: { dar: 'deu', emprestar: 'emprestou', negar: 'negou' } },
  din10_fiador: { papel: 'parente', falta: 'casa', o: 'casa', opcoes: { recusar: 'negou' } },
  fil10_volta: { papel: 'filho', falta: 'casa', o: 'dinheiro', opcoes: { aluguel: 'deu', nao: 'negou' } },
  neto66_morar: { papel: 'neto', falta: 'casa', o: 'dinheiro', opcoes: { aluguel: 'deu', nao: 'negou' } },
  adu_amigo_emprestimo: { papel: 'amigo', falta: 'casa', o: 'dinheiro', opcoes: { emprestar: 'emprestou', parte: 'deu', negar: 'negou' } },
  din123_emprestimo_amigo: { papel: 'amigo', o: 'dinheiro', opcoes: { emprestar: 'emprestou', parte: 'emprestou', nao: 'negou' } },
  ami10_emprestimo: { papel: 'amigo', o: 'dinheiro', opcoes: { emprestar: 'emprestou', metade: 'emprestou', recusar: 'negou' } },
  fam10_ajuda: { papel: 'parente', o: 'dinheiro', opcoes: { dinheiro: 'deu', nao_poder: 'negou' } },
  fil58_futuro: { papel: 'filho', falta: 'estudo', o: 'estudo', opcoes: { pagar: 'deu' } }
};
/** O mesmo assunto não volta com a mesma pessoa antes disto (em meses), por qualquer caminho. */
const DESCANSO = 36;

/** O pedido ainda faz sentido para ESTA pessoa? (Quem escolhe a situação pergunta por cada candidato.) */
export function cabePedido77(v: Vida, situacaoId: string, papel: string, p: Pessoa): boolean {
  const q = PEDIDOS_77[situacaoId];
  if (!q || q.papel !== papel) return true;
  if (q.falta === 'casa' && temCasa77(v, p)) return false;
  if (q.falta === 'carro' && temCarro77(v, p)) return false;
  const l = feitos77(v, p.id);
  if (q.falta === 'estudo' && l.some(x => x.o === 'estudo' && x.como === 'deu')) return false;
  return !l.some(x => x.o === q.o && x.como !== 'comprou' && v.t - x.t < DESCANSO);
}

export function guardarEscolha77(v: Vida, situacaoId: string, papeis: Record<string, string>, opcaoId: string): void {
  const q = PEDIDOS_77[situacaoId], id = q && papeis[q.papel], como = q?.opcoes[opcaoId];
  if (!id || !como) return;
  lembrar77(v, id, q.o, como);
  // "Comprou dois anos depois, sem contar a ninguém": então comprou.
  if (situacaoId === 'adu1241_filho_entrada' && como === 'negou') lembrar77(v, id, 'casa', 'comprou', v.t + 24);
}

const DISSE: Record<Coisa77, Partial<Record<Como77, string>>> = {
  dinheiro: { deu: 'você já ajudou com dinheiro', emprestou: 'você já emprestou dinheiro', negou: 'você disse não a um pedido de dinheiro' },
  casa: { deu: 'você ajudou com a casa', emprestou: 'você emprestou o dinheiro da casa', negou: 'você disse não quando o assunto foi a casa' },
  carro: { deu: 'você deu um carro' }, estudo: { deu: 'você pagou os estudos' }, divida: { deu: 'você quitou uma dívida' }
};
/** A frase de quem se lembra: o que você fez por esta pessoa da última vez, mesmo que o pedido de agora seja outro. */
export function recordacao77(v: Vida, pessoaId: string): string {
  const l = feitos77(v, pessoaId).filter(x => DISSE[x.o][x.como] && v.t - x.t >= 1), x = l[l.length - 1], p = v.pessoas[pessoaId];
  if (!x || !p) return '';
  const vezes = l.filter(y => y.o === x.o && y.como === x.como).length;
  return ` Em ${Math.floor(x.t / 12)}, ${DISSE[x.o][x.como]} ${x.como === 'negou' ? 'de' : 'a'} ${p.nome}${vezes > 2 ? `, e não foi a única vez` : ''}.`;
}
export const recordarPedido77 = (v: Vida, situacaoId: string, papeis: Record<string, Pessoa>): string => { const q = PEDIDOS_77[situacaoId], p = q && papeis[q.papel]; return p ? recordacao77(v, p.id) : ''; };

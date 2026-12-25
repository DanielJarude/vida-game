/**
 * VIDA 69 · E SE? No fim da vida, escolher um momento marcante e decidir diferente.
 *
 * O que se guarda (fora do save: `ui/persistencia/momentos69`): a vida como estava em cada decisão que pesa, e o diário do
 * que você fez. A OUTRA VIDA é a mesma pessoa, com a mesma sorte de partida, vivida pelo MESMO motor a partir dali:
 *   · a decisão daquele dia é a outra;
 *   · as suas ações de cada ano se repetem quando ainda cabem (a pessoa existe, a regra deixa);
 *   · uma decisão que você já tinha enfrentado recebe a mesma resposta; uma inédita segue o caminho mais comum.
 * Nada na vida real muda. É uma vida possível, não uma previsão.
 */
import type { Entrada, Momento, Tema, Vida } from '../tipos';
import type { Acao } from '../acoes';
import { executar } from '../acoes';
import { avancarAno } from '../ano';
import { filhos, idade, parceiro, transacao } from '../nucleo';
import { anoDe } from '../tempo';
import { nomeLugar } from '../dados/lugares';
import { patrimonio } from '../sistemas/dinheiro';
import { trajetoriasDaVida } from '../sistemas/legado';
import { oficioDaVida55 } from '../v55/legado/legado55';
import { caminhoComum57, pesa57 } from '../v57/rapido/rapido57';

export interface Momento69 {
  id: string; vidaId: string; ramo: string; t: number; idade: number; ano: number;
  titulo: string; texto: string; tema: Tema; peso: number;
  opcoes: { id: string; texto: string; detalhe?: string; bloqueio?: string }[];
  escolha: string;
  vida: Vida;
}
/** Uma linha do diário: o que você fez, quando, e com quem (o nome confere a pessoa na outra vida). */
export interface Passo69 { t: number; a: Acao; situacao?: string; quem?: string }

const PESO: Partial<Record<Tema, number>> = { amor: 5, filhos: 5, estudo: 4, trabalho: 4, casa: 3, saude: 3, perda: 2, morte: 1 };
/** A vida e o ramo (uma vida jogada a partir de um "E se?" guarda os momentos dela à parte). */
export const ramoDe69 = (v: Vida): string => v.ramo69 ?? '';

/** O momento a guardar quando esta decisão é respondida (undefined: não pesa ou não havia escolha). */
export function momentoDe69(v: Vida, a: Acao): Momento69 | undefined {
  const m = v.momento;
  if (!m || a.tipo !== 'decidir' || v.desfecho13 || !pesa57(m) || m.opcoes.filter(o => !o.bloqueio).length < 2) return undefined;
  return {
    id: `${v.id}|${ramoDe69(v)}|${v.t}|${m.id}`, vidaId: v.id, ramo: ramoDe69(v), t: v.t, idade: idade(v), ano: anoDe(v.t),
    titulo: m.titulo.replace(/ · .*$/, ''), texto: m.texto, tema: m.tema, peso: (PESO[m.tema] ?? 2) + (idade(v) >= 16 ? 1 : 0),
    opcoes: m.opcoes.map(o => ({ id: o.id, texto: o.texto, ...(o.detalhe ? { detalhe: o.detalhe } : {}), ...(o.bloqueio ? { bloqueio: o.bloqueio } : {}) })), escolha: a.opcaoId, vida: v
  };
}
export function passoDe69(v: Vida, a: Acao): Passo69 {
  const id = 'pessoaId' in a && typeof a.pessoaId === 'string' ? a.pessoaId : undefined;
  return { t: v.t, a, ...(a.tipo === 'decidir' && v.momento ? { situacao: v.momento.situacaoId } : {}), ...(id && v.pessoas[id] ? { quem: v.pessoas[id].nome } : {}) };
}

/** A vida no instante da outra escolha, já com ela feita. */
export function ramificar69(m: Momento69, opcaoId: string): Vida | undefined {
  const base = transacao(m.vida, x => { x.ramo69 = `${m.t}-${opcaoId}`; delete x.rapido57; }).vida;
  const r = executar(base, { tipo: 'decidir', opcaoId });
  return r.vida === base ? undefined : r.vida;
}

/** As ações por ano e as respostas de sempre, tiradas do diário. */
export interface Guia69 { porAno: Map<number, Passo69[]>; respostas: Map<string, string> }
export function guiaDe69(diario: Passo69[], desde: number): Guia69 {
  const porAno = new Map<number, Passo69[]>(), respostas = new Map<string, string>();
  for (const p of diario) {
    if (p.a.tipo === 'decidir') { if (p.situacao) respostas.set(p.situacao, p.a.opcaoId); continue; }
    if (p.t < desde) continue;
    const l = porAno.get(p.t) ?? [];
    if (l.length < 40) l.push(p);
    porAno.set(p.t, l);
  }
  return { porAno, respostas };
}

const respostaPara = (m: Momento, g: Guia69): string | undefined => {
  const de = g.respostas.get(m.situacaoId);
  return m.opcoes.some(o => o.id === de && !o.bloqueio) ? de : caminhoComum57(m);
};
function responderTudo(v: Vida, g: Guia69): Vida {
  for (let k = 0; k < 24 && v.momento && !v.morte; k++) {
    const id = respostaPara(v.momento, g);
    const r = id ? executar(v, { tipo: 'decidir', opcaoId: id }) : { vida: v };
    // Uma decisão sem saída livre não pode prender a outra vida: ela passa.
    v = r.vida === v ? transacao(v, x => { x.momento = null; }).vida : r.vida;
  }
  return v;
}

/** Vive um ano da outra vida. A tela chama um de cada vez, para não travar. */
export function anoDaOutraVida69(v: Vida, g: Guia69): Vida {
  v = responderTudo(v, g);
  for (const p of g.porAno.get(v.t) ?? []) {
    if (v.morte) return v;
    const id = 'pessoaId' in p.a && typeof p.a.pessoaId === 'string' ? p.a.pessoaId : undefined;
    if (id && v.pessoas[id]?.nome !== p.quem) continue; // na outra vida, essa pessoa é outra (ou nunca apareceu)
    try { v = responderTudo(executar(v, p.a).vida, g); } catch { /* o que a ação procurava não existe nesta vida */ }
  }
  for (let k = 0; k < 4 && !v.morte; k++) {
    const t = v.t, r = avancarAno(v);
    v = responderTudo(r.vida, g);
    if (v.t > t || v.morte) break;
  }
  return v;
}

export interface Resumo69 { idade: number; lugar: string; oficio?: string; patrimonio: number; par?: string; filhos: string[]; felicidade: number; saude: number; marcos: { idade: number; texto: string }[] }
/** A vida em poucas linhas, do momento `desde` em diante. */
export function resumo69(v: Vida, desde: number): Resumo69 {
  const PESO_E: Record<Entrada['relevancia'], number> = { marco: 2, biografia: 1, cotidiano: 0, tecnico: 0 };
  const marcos = v.biografia.filter(e => e.t >= desde && e.relevancia === 'marco' && e.tema !== 'morte').sort((a, b) => PESO_E[b.relevancia] - PESO_E[a.relevancia] || a.t - b.t);
  return {
    idade: idade(v), lugar: nomeLugar(v.moradia.municipioId), oficio: oficioDaVida55(v, trajetoriasDaVida(v)) || undefined, patrimonio: patrimonio(v),
    par: parceiro(v)?.p.nome, filhos: filhos(v).filter(f => f.nome).map(f => f.nome), felicidade: Math.round(v.mente.felicidade), saude: Math.round(v.corpo.saude),
    marcos: marcos.slice(0, 10).map(e => ({ idade: e.idade, texto: e.texto }))
  };
}
/** As pessoas que só existem num dos lados (quem você nunca teria conhecido; quem teria aparecido). */
export function soDeUmLado69(real: Vida, outra: Vida): { perdidas: string[]; novas: string[] } {
  const perto = (v: Vida) => Object.values(v.vinculos).filter(x => v.pessoas[x.pessoaId]?.nome && !v.pessoas[x.pessoaId].especie && (['filho', 'enteado', 'neto'].includes(x.parentesco ?? '') || (x.romance && ['morando_junto', 'casamento'].includes(x.romance.estagio)) || x.estagio === 'amigo_proximo')).map(x => v.pessoas[x.pessoaId]);
  const a = perto(real), b = perto(outra);
  const ch = (p: { nome: string; tNasc: number }) => `${p.nome}|${p.tNasc}`;
  const todosA = new Set(Object.values(real.pessoas).map(ch)), todosB = new Set(Object.values(outra.pessoas).map(ch));
  return { perdidas: [...new Set(a.filter(p => !todosB.has(ch(p))).map(p => p.nome))].slice(0, 6), novas: [...new Set(b.filter(p => !todosA.has(ch(p))).map(p => p.nome))].slice(0, 6) };
}

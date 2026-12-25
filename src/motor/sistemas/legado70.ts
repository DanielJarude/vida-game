/**
 * VIDA 70 · a troca de geração: o que era só de quem se foi termina aqui; o que fica na família passa. Puro e leve (a
 * sucessão é do motor base; as mecânicas, do pacote de extras): só importa tipos e folhas.
 */
import type { ParenteDaGeracao70, Pessoa, Vida } from '../tipos';

/** O que acompanha a pessoa quando ela passa a ser jogada (ou deixa de ser): o gêmeo, a adoção e quem gerou. */
export function camposDeOrigem70(p: Pick<Pessoa, 'gemeoDe' | 'identico70' | 'minutos70' | 'adotado70' | 'biologicos'>): Partial<Pessoa> {
  return {
    ...(p.gemeoDe ? { gemeoDe: p.gemeoDe } : {}), ...(p.identico70 ? { identico70: true } : {}), ...(p.minutos70 !== undefined ? { minutos70: p.minutos70 } : {}),
    ...(p.adotado70 ? { adotado70: true } : {}), ...(p.biologicos?.length ? { biologicos: [...p.biologicos] } : {})
  };
}

const NIVEL70: Record<string, number> = { avo: -2, mae: -1, pai: -1, madrasta: -1, padrasto: -1, irmao: 0, meio_irmao: 0, filho: 1, enteado: 1, neto: 2 };
/** A família de quem se foi, como estava no fim, para o álbum (no máximo 16: os mais próximos na árvore primeiro). */
export function familiaDaGeracao70(v: Vida, meuId: string): ParenteDaGeracao70[] {
  const out: ParenteDaGeracao70[] = [];
  for (const vin of Object.values(v.vinculos)) {
    const p = v.pessoas[vin.pessoaId];
    const casal = vin.romance && ['casamento', 'morando_junto'].includes(vin.romance.estagio);
    const nivel = vin.parentesco ? NIVEL70[vin.parentesco] : casal || vin.romance?.fim === 'morte' ? 0 : undefined;
    if (!p || p.especie || !p.nome || nivel === undefined) continue;
    out.push({
      id: p.id, nome: `${p.nome} ${p.sobrenome}`.trim(), genero: p.genero, tNasc: p.tNasc, ...(p.vivo ? {} : { tMorte: p.tMorte ?? v.t }), ...(p.visual ? { visual: structuredClone(p.visual) } : {}),
      ...(p.genitores?.length ? { genitores: p.genitores.map(g => (g === 'eu' ? meuId : g)) } : {}), nivel, ...(p.ocupacao ? { ocupacao: p.ocupacao } : {})
    });
  }
  const peso = (x: ParenteDaGeracao70) => (x.nivel === -1 ? 0 : x.nivel === 0 || x.nivel === 1 ? 1 : 2);
  return out.sort((a, b) => peso(a) - peso(b) || a.tNasc - b.tNasc).slice(0, 16);
}

/** O que outra pessoa pode terminar, como fica escrito para ela (os itens da lista de quem se foi, `v70/dadosLista70`). */
export const PASSA_NA_LISTA70: Record<string, string> = {
  natal: 'Voltar à cidade onde tudo começou', mar: 'Ir ver o mar', arvore: 'Plantar uma árvore', foto: 'Juntar a família inteira numa foto', tumulo: 'Levar flores ao túmulo dos avós',
  sol: 'Ver o sol nascer do alto', escola: 'Visitar a escola da infância', balao: 'Voar de balão'
};
function herdadaDaLista70(antes: Vida, herdeiroId: string, de: string, t: number): Vida['lista70'] {
  const l = antes.lista70;
  if (!l || l.passa !== herdeiroId) return undefined;
  const itens = l.itens.filter(i => !i.feito && PASSA_NA_LISTA70[i.id]).slice(0, 4).map(i => ({ texto: PASSA_NA_LISTA70[i.id] }));
  return itens.length ? { desde: t, itens: [], herdada: { de, itens } } : undefined;
}

/** `v` já é a vida de quem continua; `antes`, a de quem se foi. */
export function passarA70(v: Vida, antes: Vida, herdeiroId: string, nomeMorto: string, tMorte: number): void {
  v.casa70 = undefined;
  v.festa70 = undefined;
  v.padrao70 = undefined;
  v.viagem70 = undefined;
  // Quem chegou por adoção segue sabendo disso, com o que já tinha procurado; o resto da busca era de quem se foi.
  const busca = antes.origem70?.filhos?.[herdeiroId];
  v.origem70 = v.eu.adotado70
    ? { desde: tMorte, motivo: 'adocao', etapa: 0, sabem: busca ? busca.reacao !== undefined && busca.reacao !== 'segredo' : true, pistas: busca?.fim ? [busca.fim] : [], feitos: {}, achados: [], livro: [] }
    : undefined;
  // O par de gêmeos de quem continua: a cumplicidade e o quanto se sentia visto(a) vêm da infância.
  const par = antes.gemeos70?.pares.find(x => x.a === herdeiroId || x.b === herdeiroId);
  v.gemeos70 = v.eu.gemeoDe ? { pares: [], eu: { laco: par?.laco ?? 60, proprio: par ? (par.a === herdeiroId ? par.va : par.vb) : 55, feitos: {}, ano: tMorte } } : undefined;
  v.detetive70 = undefined;
  v.reality70 = undefined;
  v.infancia70 = undefined;
  // A memória: a escolha do aparelho fica; dos casos, seguem os de quem continua sendo pai, mãe ou avô de quem continua.
  const mem = antes.memoria70, parente = (id: string) => ['mae', 'pai', 'avo'].includes(v.vinculos[id]?.parentesco ?? '') && !!v.pessoas[id]?.vivo;
  const casos = (mem?.casos ?? []).filter(c => c.id !== 'eu' && c.id !== herdeiroId && parente(c.id)).map(c => ({ ...structuredClone(c), dec: {}, dia: undefined, ajudou: undefined }));
  v.memoria70 = mem?.desligada || casos.length ? { desde: tMorte, casos, ...(mem?.desligada ? { desligada: true } : {}) } : undefined;
  // A lista: o que ficou por fazer passa a quem prometeu terminar.
  v.lista70 = herdadaDaLista70(antes, herdeiroId, nomeMorto, tMorte);
  // Os livros da família: os de antes e os de quem se foi.
  const livros = [
    ...(antes.livro70?.familia ?? []).map(l => ({ ...l, li: undefined, leu: undefined })),
    ...(antes.livro70?.livros ?? []).filter(l => l.situacao === 'familia' || l.situacao === 'publicado').map(l => ({ titulo: l.titulo, de: nomeMorto, ano: Math.floor(l.t / 12), caps: l.caps.map(c => ({ titulo: c.titulo, texto: c.texto })), ...(l.situacao === 'publicado' ? { publicado: true } : {}) }))
  ].slice(-6);
  v.livro70 = livros.length ? { desde: tMorte, livros: [], familia: livros } : undefined;
}

/** VIDA 72 · o pedido: duas vidas seguidas, cinquenta anos com a mesma pessoa em cada, e nenhuma conversa voltar. */
import { appendFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar72';
import { adulto, pessoaNova } from './cenarios';
import { limpa } from './palco71';
import { executar } from '../acoes';
import { criarVida } from '../criacao';
import { conversasVistas72, lerEstatisticas, registrarConversas72 } from '../save';
import { passarA71 } from '../sistemas/legado71';
import type { Parentesco, Vida, Vinculo } from '../tipos';
import { assuntos72 } from '../v72/gente72';

const agir = (v: Vida, x: object) => executar(v, { tipo: 'personalizar', op: { o: 'gente72', ...x } } as never).vida;
const ANOS = 50;
const TIPOS: [string, Parentesco | undefined, number, number, Partial<Vinculo>][] = [
  ['par', undefined, 26, 26, { romance: { estagio: 'casamento', tInicio: 0 } as never, convivio: ['casa'] as never }],
  ['irmão', 'irmao', 28, 26, {}], ['amigo', undefined, 26, 26, {}], ['filho', 'filho', 16, 40, {}], ['mãe', 'mae', 44, 18, {}]
];
/** Cinquenta anos, uma conversa por ano, com o que já se viu antes; devolve o que se viu. */
function vida(t: typeof TIPOS[number], semente: number, ano: number, antes?: string[], porAno = 1): { vistas: string[]; fim: Vida } {
  const [, par, ip, eu, x] = t, v = limpa(adulto(eu, { semente })), p = pessoaNova(v, ip), m = ano * 12;
  v.vinculos[p.id] = { pessoaId: p.id, origem: 'familia', tInicio: v.t - 48, proximidade: 65, confianca: 60, tensao: 0, convivio: [], tUltimoContato: v.t, historia: [], ...(par ? { parentesco: par } : { estagio: 'amigo' }), ...x } as Vinculo;
  if (m) { v.t += m; v.eu.tNasc += m; for (const q of Object.values(v.pessoas)) q.tNasc += m; for (const w of Object.values(v.vinculos)) { w.tInicio += m; w.tUltimoContato += m; } }
  if (antes) v.pessoas72 = { antes };
  const vistas: string[] = []; let w = v;
  for (let k = 0; k < ANOS; k++) {
    for (let n = 0; n < porAno; n++) {
      const a = assuntos72(w, p.id)[0]; if (!a) return { vistas, fim: w };
      vistas.push(a.id);
      w = structuredClone(agir(agir(w, { a: 'conversar', p: p.id, r: a.id }), { a: 'sair' }));
    }
    w.t += 12; w.vinculos[p.id].tensao = 0; w.vinculos[p.id].proximidade = 65;
  }
  return { vistas, fim: w };
}
describe('duas vidas longas sem conversa repetida', () => {
  it.each(TIPOS)('%s: duas vidas de cinquenta anos', (...t) => {
    for (const ano of [0, -60]) {
      const a = vida(t, 3, ano), b = vida(t, 8, ano, conversasVistas72(a.fim)), rep = b.vistas.filter(x => a.vistas.includes(x));
      expect([a.vistas.length, b.vistas.length, rep], `${t[0]} ${ano}`).toEqual([ANOS, ANOS, []]);
    }
  });
});
describe('o caso extremo: as duas conversas de todo ano', () => {
  it.each(TIPOS)('%s: uma vida de cinquenta anos', (...t) => {
    const a = vida(t, 3, 0, undefined, 2), b = vida(t, 8, 0, conversasVistas72(a.fim), 2), novas = b.vistas.filter(x => !a.vistas.includes(x)).length;
    if (process.env.VIDA72_MEDE) appendFileSync(process.env.VIDA72_MEDE, `MEDE ${t[0]}: primeira ${a.vistas.length}, segunda ${b.vistas.length}, inéditas na segunda ${novas}\n`);
    expect(new Set(a.vistas).size).toBe(ANOS * 2);
  });
});
describe('a memória entre vidas', () => {
  it('grava no aparelho, nasce com a vida nova e passa para quem herda', () => {
    const m = new Map<string, string>(), s = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, x: string) => void m.set(k, x), removeItem: (k: string) => void m.delete(k) };
    const a = adulto(30, { semente: 2 }); a.pessoas72 = { conv: { x: ['par_louca', 'todos_sopa'] }, ritmo: 2 };
    registrarConversas72(a, s as never); registrarConversas72(a, s as never);
    const l = lerEstatisticas(s as never).conversas72!;
    expect(l).toEqual(['par_louca', 'todos_sopa']);
    const n = criarVida({ nome: 'Ana', sobrenome: 'Lima', genero: 'feminino', municipioId: 'recife-pe', semente: 5, conversas72: l }); expect(n.pessoas72?.antes).toEqual(l);
    const h = structuredClone(a); passarA71(h, a, 'x', 'Fulano', a.t); expect(h.pessoas72).toEqual({ ritmo: 2, antes: l });
  });
});

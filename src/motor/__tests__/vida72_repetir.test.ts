/** VIDA 72 · o pedido: falar quinze anos com a avó (ou com qualquer um) e nenhuma conversa voltar. Medido em três épocas. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar72';
import { adulto, pessoaNova } from './cenarios';
import { limpa } from './palco71';
import { executar } from '../acoes';
import type { Parentesco, Vida, Vinculo } from '../tipos';
import { assuntos72 } from '../v72/gente72';

const agir = (v: Vida, x: object) => executar(v, { tipo: 'personalizar', op: { o: 'gente72', ...x } } as never).vida;
const EPOCAS = [0, -40, -90], ANOS = 15;
const TIPOS: [string, Parentesco | undefined, number, number, Partial<Vinculo>][] = [
  ['avó', 'avo', 64, 8, {}], ['mãe', 'mae', 45, 16, {}], ['irmão', 'irmao', 28, 26, {}], ['primo', 'primo', 27, 26, {}], ['tio', 'tio', 55, 25, {}], ['amigo', undefined, 30, 30, {}],
  ['filho', 'filho', 5, 34, {}], ['sogra', 'sogro', 60, 32, {}], ['colega', undefined, 34, 32, { estagio: 'colega' }], ['rival', undefined, 34, 32, { estagio: 'rival' }],
  ['ex', undefined, 34, 34, { romance: { estagio: 'ex', tInicio: 0 } as never }], ['par', undefined, 31, 31, { romance: { estagio: 'casamento', tInicio: 0 } as never, convivio: ['casa'] as never }]
];
describe('nenhuma conversa volta com a mesma pessoa', () => {
  it.each(TIPOS)('%s: quinze anos', (nome, par, ip, eu, x) => {
    for (const ano of EPOCAS) for (let s = 1; s <= 2; s++) {
      const v = limpa(adulto(eu, { semente: s })), p = pessoaNova(v, ip), m = ano * 12;
      v.vinculos[p.id] = { pessoaId: p.id, origem: 'familia', tInicio: v.t - 240, proximidade: 65, confianca: 60, tensao: 0, convivio: [], tUltimoContato: v.t, historia: [], ...(par ? { parentesco: par } : { estagio: 'amigo' }), ...x } as Vinculo;
      if (m) { v.t += m; v.eu.tNasc += m; for (const q of Object.values(v.pessoas)) q.tNasc += m; for (const w of Object.values(v.vinculos)) { w.tInicio += m; w.tUltimoContato += m; } }
      const vistas = new Set<string>(); let w = v;
      for (let k = 0; k < ANOS; k++) {
        const a = assuntos72(w, p.id)[0]; if (!a) break;
        expect(vistas.has(a.id)).toBe(false); vistas.add(a.id);
        w = structuredClone(agir(agir(w, { a: 'conversar', p: p.id, r: a.id }), { a: 'sair' })); w.t += 12; w.vinculos[p.id].tensao = 0; w.vinculos[p.id].proximidade = 65;
      }
      expect(vistas.size, `${nome} ${ano} semente ${s}`).toBe(ANOS);
    }
  });
});

/** VIDA 71 · o empregador só contrata a partir do seu tempo; a vida de hoje continua com a lista inteira. */
import { afterEach, expect, it } from 'vitest';
import { definirMesHistorico } from '../eras/base/moedas';
import { empregadoresPrivados } from '../sistemas/trabalho';

afterEach(() => definirMesHistorico(null));
const em = (ano: number, trilha: string) => { definirMesHistorico(ano * 12); return empregadoresPrivados(trilha); };

it('startup, banco digital, shopping e portal não aparecem antes de existir', () => {
  expect(em(1960, 'ti')).toEqual(['uma empresa']);
  expect(em(1988, 'ti')).toEqual(['uma empresa de software', 'uma consultoria de tecnologia']);
  expect(em(2016, 'ti')).toContain('um banco digital');
  expect(em(1950, 'comercio')).not.toContain('um supermercado');
  expect(em(1950, 'comercio').length).toBeGreaterThan(1);
  expect(em(1970, 'comunicacao')).toEqual(['uma agência', 'um jornal da região']);
});
it('na vida de hoje nada muda', () => { definirMesHistorico(null); expect(empregadoresPrivados('ti')).toHaveLength(4); });

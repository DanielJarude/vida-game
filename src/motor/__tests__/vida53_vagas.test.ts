/**
 * VIDA 53 · 0.3 — calendários com vagas variáveis: o mesmo ano monta o mesmo calendário (quantas vezes se olhar); anos
 * seguidos não repetem as mesmas vagas do meio; o que é estrutural (a estreia, a decisão) fica.
 */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { vagas53 } from '../v53/vagas53';
import { datasDoAno42 } from '../v42/arte/arte42';

const BANCO = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

describe('VIDA 53 · vagas53', () => {
  it('no mesmo ano, o mesmo resultado (o calendário pode ser montado de novo sem mudar)', () => {
    const v = adulto(30, { semente: 5301 });
    const x = vagas53(v, 'teste', BANCO, s => s, 2030, 3);
    const y = vagas53(v, 'teste', BANCO, s => s, 2030, 3);
    expect(y).toEqual(x);
    expect(new Set(x).size).toBe(3);
  });
  it('no ano seguinte, as vagas do meio não se repetem (memória de três anos)', () => {
    const v = adulto(30, { semente: 5302 });
    const a = vagas53(v, 'teste', BANCO, s => s, 2030, 2);
    const b = vagas53(v, 'teste', BANCO, s => s, 2031, 2);
    expect(b.some(x => a.includes(x))).toBe(false);
  });
  it('com banco pequeno, completa com o que está há mais tempo sem vir (nunca devolve menos que o pedido)', () => {
    const v = adulto(30, { semente: 5303 });
    for (let ano = 2030; ano < 2036; ano++) expect(vagas53(v, 'pouco', ['x', 'y'], s => s, ano, 2)).toHaveLength(2);
  });
  it('o artista: a primeira e a última data ficam; as do meio mudam de um ano para o outro', () => {
    const v = adulto(30, { semente: 5304 });
    const anos = [2030, 2031, 2032, 2033].map(ano => datasDoAno42(v, 'musica', ano));
    for (const ds of anos) { expect(ds).toHaveLength(5); expect(ds[0].tipo).toBe('lancamento'); expect(ds[4].tipo).toBe('fim_de_ano'); }
    const meios = anos.map(ds => ds.slice(1, 4).map(d => d.tipo).join(','));
    expect(new Set(meios).size).toBeGreaterThanOrEqual(3);
  });
});

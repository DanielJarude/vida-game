/**
 * VIDA 58 · o fecho: o metrô só onde há metrô (item 50), a vaga de ônibus que pede a categoria D (item 35) e a
 * estrada do autônomo, que conta como conhecer o ramo (item 42).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import type { Vida } from '../tipos';
import { trilho58 } from '../sistemas/transporte';
import { elegibilidade, experienciaNaTrilha, requisitosDaVaga } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { LICENCA57 } from '../dados57/pesados57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;

describe('VIDA 58 · o metrô só onde há metrô', () => {
  it('Goiânia, Curitiba e Manaus são metrópoles sem metrô; São Paulo tem metrô; Porto Alegre tem trem', () => {
    for (const id of ['goiania-go', 'curitiba-pr', 'manaus-am']) expect(trilho58(id, 'metropole'), id).toBe('');
    expect(trilho58('sao-paulo-sp', 'metropole')).toBe(' e metrô');
    expect(trilho58('rio-de-janeiro-rj', 'metropole')).toBe(' e metrô');
    expect(trilho58('porto-alegre-rs', 'metropole')).toBe(' e trem');
  });
  it('a cidade que não é metrópole nem região metropolitana nunca fala em trilho', () => {
    expect(trilho58('sao-paulo-sp', 'media' as never)).toBe('');
  });
});

describe('VIDA 58 · a vaga de ônibus pede a categoria D', () => {
  const oc = ocupacao('motorista_onibus');
  const base = () => com(adulto(30, { semente: 5835 }), x => { if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh'); x.trabalho.licencas = x.trabalho.licencas.filter(l => l !== LICENCA57.D && l !== LICENCA57.E); });
  it('sem a D, a vaga recusa e diz o que falta e onde se tira', () => {
    const v = base();
    const req = requisitosDaVaga(v, oc).find(r => /categoria D/.test(r.texto));
    expect(req).toBeTruthy();
    expect(req!.ok).toBe(false);
    const e = elegibilidade(v, oc) as unknown as { motivo?: string; texto?: string };
    expect(JSON.stringify(e)).toMatch(/categoria D/);
    expect(JSON.stringify(e)).toMatch(/Compras › Caminhões e ônibus/); // VIDA 66: a loja própria
  });
  it('com a D, o requisito aparece cumprido e a recusa por categoria some', () => {
    const v = com(base(), x => { x.trabalho.licencas.push(LICENCA57.D); });
    expect(requisitosDaVaga(v, oc).find(r => /categoria D/.test(r.texto))!.ok).toBe(true);
    expect(JSON.stringify(elegibilidade(v, oc))).not.toMatch(/Exige a categoria D/);
  });
  it('a vaga que não é de ônibus não ganha a linha da categoria', () => {
    expect(requisitosDaVaga(base(), ocupacao('motorista_app')).some(r => /Habilitação: categoria/.test(r.texto))).toBe(false);
  });
});

describe('VIDA 58 · a estrada do autônomo conta como conhecer o ramo', () => {
  it('quem fez frete por conta própria tem estrada; quem nunca fez, não ganha nada', () => {
    const zero = com(adulto(40, { semente: 5842 }), x => { x.trabalho.experiencia = {}; });
    expect(experienciaNaTrilha(zero, 'estrada')).toBe(0);
    const cam = com(zero, x => {
      x.estrada57 = { veiculos: [], ano: 0, meses: 0, rotas: [], n: 0, livro: [{ ano: 2060, fretes: 7, km: 9000, liquido: 60000, quebras: 0 }, { ano: 2061, fretes: 3, km: 4000, liquido: 20000, quebras: 1 }, { ano: 2062, fretes: 8, km: 9000, liquido: 70000, quebras: 0 }], parcial: { fretes: 2, km: 1000, liquido: 9000, quebras: 0 } } as Vida['estrada57'];
    });
    // 7 fretes = 12 (teto do ano), 3 = 6, 8 = 12, parcial 2 = 4.
    expect(experienciaNaTrilha(cam, 'estrada')).toBe(34);
    expect(experienciaNaTrilha(cam, 'comercio')).toBe(experienciaNaTrilha(zero, 'comercio'));
  });
});

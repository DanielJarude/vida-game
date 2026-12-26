/** VIDA 70 · as Vidas Desafio: cada uma monta a situação que promete; cumprir marca na hora; a peça só vende a quem liberou. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { describe, expect, it } from 'vitest';
import { DESAFIOS70, PECAS70, pecasValidas70 } from '../dados/desafios70';
import { montarDesafio70 } from '../v70/desafios70';
import { andamento70, conferirDesafio70 } from '../sistemas/desafio70';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { idade } from '../nucleo';
import { interpretar } from '../save';
import { ofertasDeVeiculos } from '../sistemas/mercado';
import { itemDeEstiloAVenda } from '../eras/base/moda';
import { ofertasDaLoja } from '../sistemas/lojas';
import { ESTABELECIMENTOS } from '../dados/lojas';
import { versaoVeiculo } from '../dados/bens';
import { itemEstilo } from '../dados/estilo';
import { coisa } from '../dados/coisas';
import type { Vida } from '../tipos';

const viver = (v: Vida): Vida => { for (let k = 0; k < 12 && v.momento && !v.morte; k++) v = executar(v, { tipo: 'decidir', opcaoId: (v.momento.opcoes.find(o => !o.bloqueio) ?? v.momento.opcoes[0]).id }).vida; return v; };

describe('VIDA 70 · as vidas desafio', () => {
  for (const d of DESAFIOS70) it(`${d.titulo}: monta, não nasce cumprida nem perdida, salva e anda`, () => {
    const v = montarDesafio70(d.id);
    expect(idade(v)).toBe(d.idade);
    expect(v.morte).toBeFalsy();
    const a = andamento70(v)!;
    expect(a.feito).toBe(false); expect(a.perdido).toBe(false); expect(a.quanto).toBeLessThan(0.9);
    expect(conferirDesafio70(v)).toBe(v);
    const r = interpretar(JSON.stringify(v));
    expect(r.tipo).toBe('ok');
    if (r.tipo === 'ok') expect(r.vida.desafio70).toEqual(v.desafio70);
    let x = viver(avancarAno(v).vida);
    expect(x.morte || idade(x) === d.idade + 1).toBeTruthy();
    expect(JSON.stringify(montarDesafio70(d.id))).toBe(JSON.stringify(v)); // a mesma vida para todos
    x = conferirDesafio70(x);
    expect(() => andamento70(x)).not.toThrow();
  });
  it('cumprir marca na hora, uma vez, e a biografia conta', () => {
    const v = montarDesafio70('zero');
    v.moradia = { ...v.moradia, tipo: 'propria' };
    const x = conferirDesafio70(v);
    expect(x.desafio70!.cumprido).toBe(v.t);
    expect(x.biografia.some(e => e.chave === 'desafio70')).toBe(true);
    expect(conferirDesafio70(x)).toBe(x);
  });
  it('a peça só está à venda para quem a liberou, e o id sempre existe no catálogo', () => {
    const v = montarDesafio70('zero');
    const temCarro = () => ofertasDeVeiculos(v, 'concessionaria').filter(o => o.versaoId === 'ex70_cometa').length;
    const temRoupa = () => ESTABELECIMENTOS.some(e => ofertasDaLoja(v, e.id).some(o => o.produto.id === 'ex70_retalhos'));
    const antes = ofertasDeVeiculos(v, 'concessionaria').map(o => o.versaoId + o.preco);
    expect(temCarro()).toBe(0); expect(temRoupa()).toBe(false); expect(itemDeEstiloAVenda(v, 'ex70_retalhos')).toBe(false);
    v.exclusivos70 = ['ex70_cometa', 'ex70_retalhos'];
    expect(temCarro()).toBe(1); expect(temRoupa()).toBe(true); expect(itemDeEstiloAVenda(v, 'ex70_constelacao')).toBe(false);
    expect(ofertasDeVeiculos(v, 'concessionaria').map(o => o.versaoId + o.preco).slice(0, antes.length)).toEqual(antes);
    for (const p of PECAS70) expect(p.tipo === 'carro' || p.tipo === 'moto' ? versaoVeiculo(p.id) : p.tipo === 'instrumento' || p.tipo === 'casa' ? coisa(p.id) : itemEstilo(p.id), p.id).toBeTruthy();
    expect(pecasValidas70(['ex70_cometa', 'nada', 3, 'ex70_cometa'])).toEqual(['ex70_cometa']);
  });
});

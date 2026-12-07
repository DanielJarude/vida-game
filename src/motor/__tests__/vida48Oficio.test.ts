/** VIDA 48 · as profissões comuns por dentro: a família do ofício, os casos do ano, as respostas com efeito, a escada e o rival. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { escada48, familia48, fecharAnoOfi48, ofi48De, respostas48 } from '../v44/oficio/oficio48';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));

function empregado(ocId: string, semente = 4801): Vida {
  return transacao(adulto(26, { semente, municipioId: 'sao-paulo-sp' }), x => {
    delete x.vp44; x.trabalho.atual = undefined; x.financas.conta += 20000;
    contratar(x, rngDe(x.id, 't48', ocId), ocupacao(ocId));
  }).vida;
}

describe('VIDA 48 · as profissões comuns por dentro', () => {
  it('cada emprego comum tem a sua família; sem emprego, nada', () => {
    expect(familia48(empregado('caixa'))).toBe('balcao');
    expect(familia48(empregado('aux_cozinha'))).toBe('cozinha');
    expect(familia48(empregado('ajudante_obras'))).toBe('obra');
    expect(familia48(empregado('motoboy'))).toBe('estrada');
    const v = transacao(empregado('caixa'), x => { x.trabalho.atual = undefined; }).vida;
    expect(familia48(v)).toBeUndefined();
    expect(ofi48De(v)).toBeUndefined();
  });

  it('o ano traz dois casos, com colegas de nome e quem disputa a vaga', () => {
    const v = empregado('caixa');
    const o = transacao(v, x => { ofi48De(x); }).vida.vp44!.ofi!;
    expect(o.casos.length).toBe(2);
    expect(o.colegas.length).toBeGreaterThanOrEqual(3);
    expect(o.rival?.nome).toBeTruthy();
    for (const c of o.casos) expect(respostas48(v, o, c).length).toBeGreaterThanOrEqual(2);
  });

  it('a resposta mexe no que o motor lê (desempenho, clima ou estresse) e fica registrada', () => {
    let v = transacao(empregado('vendedor'), x => { ofi48De(x); }).vida;
    const c = v.vp44!.ofi!.casos[0];
    const rs = respostas48(v, v.vp44!.ofi!, c).filter(r => pode(v, { o: 'ofi48', acao: 'caso', id: c.id, resposta: r.id }));
    const r = rs.find(x => (x.desemp ?? 0) > 0 || (x.clima ?? 0) !== 0) ?? rs[0];
    const antes = { d: v.trabalho.atual!.desempenho, c: v.trabalho.atual!.clima ?? 50, s: v.mente.estresse };
    v = executar(v, P({ o: 'ofi48', acao: 'caso', id: c.id, resposta: r.id })).vida;
    const e = v.trabalho.atual!;
    expect(v.vp44!.ofi!.casos[0].feito?.escolha).toBe(r.id);
    expect(e.desempenho !== antes.d || (e.clima ?? 50) !== antes.c || v.mente.estresse !== antes.s).toBe(true);
    expect(pode(v, { o: 'ofi48', acao: 'caso', id: c.id, resposta: r.id })).toBe(false);
  });

  it('sem resposta, o ano fecha pelo padrão e vira página do livro', () => {
    const v = transacao(empregado('aux_cozinha'), x => { const o = ofi48De(x)!; fecharAnoOfi48(x, o.ano); }).vida;
    const o = v.vp44!.ofi!;
    expect(o.casos.every(c => c.feito?.simulado)).toBe(true);
    expect(o.livro.some(l => l.linhas.length === 2 && /avaliação/.test(l.resumo))).toBe(true);
  });

  it('a escada mostra o degrau de agora, os de cima e o que falta', () => {
    const v = empregado('caixa');
    const { degraus, falta } = escada48(v);
    expect(degraus.find(d => d.agora)?.id).toBe('caixa');
    expect(degraus.length).toBeGreaterThan(1);
    expect(falta.length).toBeGreaterThan(0);
  });

  it('com desempenho baixo, o rival pode passar na frente (e fica no livro)', () => {
    let passou = 0;
    for (let s = 0; s < 30 && !passou; s++) {
      const v = transacao(empregado('caixa', 4900 + s), x => { const o = ofi48De(x)!; x.trabalho.atual!.desempenho = 20; fecharAnoOfi48(x, o.ano); }).vida;
      // o padrão pode ter mexido no desempenho; o que importa é que o rival, quando passa, fica registrado
      if (v.vp44!.ofi!.rival?.passou) { passou++; expect(v.vp44!.ofi!.livro.some(l => /ficou com a vaga/.test(l.resumo))).toBe(true); }
    }
    expect(passou).toBe(1);
  });
});

/** VIDA 47 · a velhice como travessia: a entrada (aposentadoria ou 65), os momentos com efeito real, a roda, a aceitação. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comFilho, comNeto, comParceiro } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { decidirTrav44, montarAno44 } from '../v44/travessia/travessia44';
import { velhice44De } from '../v44/travessia/velhice44';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));

function idoso(i: number, o: { aposentado?: boolean; semente?: number } = {}): { v: Vida; neto: string; par: string } {
  let neto = '', par = '';
  // Nasce aos 40 e envelhece a data (viver 80 anos de verdade custa minutos).
  const v = transacao(adulto(Math.min(i, 40), { semente: o.semente ?? 4701, municipioId: 'sao-paulo-sp' }), x => {
    x.eu.tNasc -= Math.max(0, i - 40) * 12;
    delete x.vp44;
    x.financas.conta += 80000;
    if (o.aposentado) x.trabalho.aposentadoria = { t: x.t, beneficio: 3000 };
    par = comParceiro(x, { idade: i - 2, estagio: 'casamento', anos: 35 }).p.id;
    const f = comFilho(x, 34, { genero: 'feminino' }).p;
    neto = comNeto(x, f, 6).p.id;
  }).vida;
  return { v, neto, par };
}

describe('VIDA 47 · a velhice como travessia', () => {
  it('começa na aposentadoria (o primeiro dia sem trabalhar) ou aos 65; antes disso, não', () => {
    expect(velhice44De(idoso(58).v)).toBeUndefined();
    const a = velhice44De(idoso(60, { aposentado: true }).v)!;
    expect(a.momentos.some(m => m.ritual === 'entrada' && m.tipo === 'primeiro_dia')).toBe(true);
    const b = velhice44De(idoso(65, { semente: 4702 }).v)!;
    expect(b.momentos.some(m => m.ritual === 'entrada' && m.tipo === 'sessenta_cinco')).toBe(true);
    expect(b.grupo).toHaveLength(4);
  });

  it('os momentos mexem de verdade: o neto mais próximo; o corpo cuidado', () => {
    const { v, neto } = idoso(70, { semente: 4703 });
    const t = velhice44De(v)!;
    t.momentos = [{ id: `${t.id}_neto_x`, tipo: 'neto', n: 1, mes: 5, titulo: 'A tarde com o neto' }, { id: `${t.id}_corpo_x`, tipo: 'corpo', n: 1, mes: 8, titulo: 'O corpo que pede' }];
    const prox = v.vinculos[neto].proximidade, saude = v.corpo.saude;
    let w = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: `${t.id}_neto_x`, escolha: 'historias' })).vida;
    w = executar(w, P({ o: 'trav44', acao: 'momento', trav: t.id, id: `${t.id}_corpo_x`, escolha: 'cuidar' })).vida;
    expect(w.vinculos[neto].proximidade).toBeGreaterThan(prox);
    expect(w.corpo.saude).toBeGreaterThan(saude);
    expect(w.vp44!.trav![t.id].eixos.legado).toBeGreaterThan(0);
    expect(pode(w, { o: 'trav44', acao: 'momento', trav: t.id, id: `${t.id}_neto_x`, escolha: 'historias' })).toBe(false);
  });

  it('o testamento fica registrado; o que custa é bloqueado sem dinheiro', () => {
    const { v } = idoso(72, { semente: 4704 });
    const t = velhice44De(v)!;
    t.momentos = [{ id: `${t.id}_testamento_x`, tipo: 'testamento', n: 2, mes: 5, titulo: 'O testamento' }];
    v.financas.conta = 0;
    expect(pode(v, { o: 'trav44', acao: 'momento', trav: t.id, id: `${t.id}_testamento_x`, escolha: 'fazer' })).toBe(false);
    v.financas.conta = 50000;
    const w = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: `${t.id}_testamento_x`, escolha: 'fazer' })).vida;
    expect(w.fatos.testamento44).toBeDefined();
  });

  it('a aceitação: a saída da travessia, com o que se leva', () => {
    const { v } = idoso(86, { semente: 4705 });
    const t = velhice44De(v)!;
    t.ano0 -= 5; t.ano = -1;
    montarAno44(v, t, 6, ['saida']);
    const m = t.momentos.find(x => x.ritual === 'saida')!;
    expect(m.tipo).toBe('aceitacao');
    decidirTrav44(v, t.id, m.id, 'paz');
    expect(t.saida?.como).toBe('aceitacao');
    expect(t.leva?.texto).toMatch(/Fez as pazes/);
  });
});

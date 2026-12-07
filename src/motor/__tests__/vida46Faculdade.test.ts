/** VIDA 46 · a faculdade como travessia: a entrada, um momento por ano, a turma, a saída (formatura ou não) e o que se leva. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { escolhasTrav44, fecharAnoTrav44, leituraTrav44 } from '../v44/travessia/travessia44';
import { fac44De } from '../v44/travessia/faculdade44';
import { anoTemporada42 } from '../v42/comum42';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));

function calouro(semente = 4601, meses = 48): Vida {
  return transacao(adulto(18, { semente, municipioId: 'sao-paulo-sp' }), x => {
    delete x.vp44;
    x.financas.conta += 50000;
    x.educacao.matricula = { cursoId: 'administracao', instituicao: 'uma universidade', rede: 'publica', modalidade: 'presencial', tInicio: x.t, mesesRestantes: meses, mensalidade: 0, desempenho: 60, trancado: false, municipioId: x.moradia.municipioId };
  }).vida;
}

describe('VIDA 46 · a faculdade como travessia', () => {
  it('a entrada: o trote no primeiro ano, a turma com quatro nomes e papéis', () => {
    const v = calouro();
    const t = fac44De(v)!;
    expect(t.tipo).toBe('faculdade');
    expect(t.momentos.some(m => m.ritual === 'entrada' && m.tipo === 'trote')).toBe(true);
    expect(t.grupo.map(g => g.papel)).toEqual(['amigo', 'cdf', 'festa', 'veterano']);
    expect(t.grupo.every(g => g.nome.length > 3)).toBe(true);
  });

  it('decidir vale uma vez, mexe nos eixos e na turma', () => {
    const v = calouro(4602);
    const t = fac44De(v)!;
    const m = t.momentos.find(x => x.tipo === 'trote')!;
    const antes = t.grupo.map(g => g.relacao);
    const w = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: 'entrar' })).vida;
    const t2 = w.vp44!.trav![t.id];
    expect(t2.eixos.turma).toBeGreaterThan(0);
    expect(t2.grupo.map(g => g.relacao).some((x, k) => x > antes[k])).toBe(true);
    expect(pode(w, { o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: 'entrar' })).toBe(false);
  });

  it('o ano que fecha: o que não se decidiu vira o padrão e uma página do livro', () => {
    const v = calouro(4603);
    const t = fac44De(v)!;
    fecharAnoTrav44(v, t.ano);
    expect(t.momentos.every(m => m.feito?.simulado)).toBe(true);
    expect(t.livro).toHaveLength(1);
  });

  it('a saída: formado, vem a formatura; decidida, o que se leva (quem virou, a turma, as memórias)', () => {
    let v = calouro(4604, 12);
    for (let k = 0; k < 3; k++) {
      const t = fac44De(v)!;
      for (const m of [...t.momentos]) {
        const e = escolhasTrav44(v, t, m).sort((a, b) => (b.ef.turma ?? 0) - (a.ef.turma ?? 0))[0];
        if (pode(v, { o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id })) v = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id })).vida;
      }
      if (t.leva) break;
      v = viver(v, 1); v.momento = null;
    }
    const t = Object.values(v.vp44!.trav!)[0];
    expect(v.educacao.concluidos.some(c => c.cursoId === 'administracao')).toBe(true);
    expect(t.saida?.como).toBe('formatura');
    expect(t.leva?.texto).toMatch(/Formou-se em Administração/);
    expect(t.leva!.amigos.length).toBeGreaterThan(0);
  });

  it('quem sai antes do fim também sai da travessia (sem formatura)', () => {
    const v = calouro(4605);
    const t = fac44De(v)!;
    v.educacao.matricula = undefined;
    fac44De(v);
    expect(t.saida?.como).toBe('saiu');
    expect(t.leva?.texto).toMatch(/antes do fim/);
  });

  it('o eixo do estudo pesa no desempenho do curso; a leitura é em palavras', () => {
    const a = calouro(4606), b = calouro(4606);
    fac44De(a)!.eixos.estudo = 60;
    fac44De(b)!.eixos.estudo = -60;
    const va = viver(a, 1), vb = viver(b, 1);
    expect(va.educacao.matricula!.desempenho).toBeGreaterThan(vb.educacao.matricula!.desempenho);
    expect(leituraTrav44(fac44De(va)!)[0].texto).toBe('virou alguém que estuda de verdade');
    expect(anoTemporada42(va)).toBeGreaterThan(anoTemporada42(a));
  });
});

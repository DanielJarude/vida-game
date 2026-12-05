/** VIDA 40 — os projetos de tatuagem: os novos são válidos; o projeto montado pelo jogador funciona como os prontos. */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar } from '../acoes';
import { MODELOS_DE_COMPOSICAO, REGIOES_DA_COMPOSICAO, desenhoDeTatuagem } from '../dados/tatuagens';
import { MODELOS_40 } from '../dados/tatuagens40';
import { modeloProprio, planoDaComposicao } from '../sistemas/tatuagens';

describe('VIDA 40 · projetos de tatuagem', () => {
  it('os 31 projetos novos usam desenhos que existem e cabem na região (o tamanho, o motor ajusta ao mais próximo); nenhum id repetido', () => {
    expect(MODELOS_40.length).toBe(31);
    expect(new Set(MODELOS_DE_COMPOSICAO.map(m => m.id)).size).toBe(MODELOS_DE_COMPOSICAO.length);
    for (const m of MODELOS_40) for (const p of m.pecas) {
      const d = desenhoDeTatuagem(p.desenho);
      expect(d, `${m.id}: ${p.desenho}`).toBeTruthy();
      expect(REGIOES_DA_COMPOSICAO[m.tipo], m.id).toContain(p.regiao);
      if (d!.regioes?.length) expect(d!.regioes, `${m.id}: ${p.desenho}`).toContain(p.regiao);
    }
  });

  it('cada projeto novo tem plano possível numa pele limpa', () => {
    const v = adulto(30, { semente: 3 });
    v.eu.tatuagens = [];
    for (const m of MODELOS_40) {
      const p = planoDaComposicao(v, m.id, m.tipo === 'peito' || m.tipo === 'costas' ? undefined : 'd');
      expect(typeof p, `${m.id}: ${typeof p === 'string' ? p : ''}`).toBe('object');
    }
  });

  it('o projeto próprio: valida o desenho na região e faz o conjunto', () => {
    expect(typeof modeloProprio({ tipo: 'meia_manga', pecas: [{ regiao: 'biceps', desenho: 'nao_existe' }], fundo: 'nenhum', cor: 'preta' })).toBe('string');
    expect(typeof modeloProprio({ tipo: 'meia_manga', pecas: [{ regiao: 'coxa', desenho: 'mandala' }], fundo: 'nenhum', cor: 'preta' })).toBe('string');
    let v = adulto(30, { semente: 3 });
    v.eu.tatuagens = []; v.eu.composicoes = []; v.financas.conta = 200000;
    const proprio = { tipo: 'meia_manga' as const, pecas: [{ regiao: 'ombro' as const, desenho: 'mandala' }, { regiao: 'biceps' as const, desenho: 'corvo' }, { regiao: 'triceps' as const, desenho: 'fases_da_lua' }], fundo: 'blackwork' as const, cor: 'preta' as const, nome: 'Meu braço' };
    const a = { tipo: 'compor_tatuagens' as const, modelo: 'proprio', lado: 'e' as const, proprio };
    expect(disponibilidade(v, a).grau).toBe('permitido');
    v = executar(v, a).vida;
    expect(v.eu.composicoes!.some(c => c.nome === 'Meu braço')).toBe(true);
    expect((v.eu.tatuagens ?? []).filter(t => t.conjunto).length).toBe(3);
  });
});

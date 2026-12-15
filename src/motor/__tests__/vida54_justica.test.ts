/**
 * VIDA 54 · a Justiça por dentro: as carreiras (juiz, promotor, defensor), as regras da época (os três anos de atividade
 * jurídica desde a EC 45/2004; a Defensoria só depois de criada no estado), a mesa com casos de cada carreira e de cada
 * época, o júri com os sete votos, a pilha e a promoção por merecimento.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar54';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { contratar, elegibilidade } from '../sistemas/trabalho';
import { defensoriaDesde, editalAberto } from '../sistemas/concurso';
import { CASOS54, jus54De, montarAnoJus54 } from '../v54/justica/justica54';
import { Pilha54 } from '../../ui/v54/Justica54';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function bacharel(ano: number, cidade = 'campinas-sp'): Vida {
  const v = noAno(adulto(30, { semente: 54, municipioId: cidade }), ano);
  v.educacao.concluidos.push({ cursoId: 'direito', nome: 'Direito', nivel: 'superior', area: 'direito', tFim: v.t - 60, instituicao: 'x' });
  return v;
}
function empossado(id: string, ano = 2018): Vida {
  const v = bacharel(ano);
  contratar(v, rngDe('t54j', id), ocupacao(id), 'oportunidade');
  return v;
}

describe('VIDA 54 · a Justiça', () => {
  it('as três carreiras existem, com o curso de formação e a escada', () => {
    for (const id of ['juiz_formacao', 'juiz_substituto', 'juiz_direito', 'desembargador', 'promotor_formacao', 'promotor', 'procurador_justica', 'defensor_formacao', 'defensor', 'defensor_especial']) expect(ocupacao(id).id).toBe(id);
    expect(ocupacao('juiz_formacao').formacaoInicial?.destino).toBe('juiz_substituto');
  });

  it('desde a EC 45/2004, o juiz e o promotor pedem três anos de atividade jurídica; antes, não', () => {
    const recem = bacharel(2018);
    const e = elegibilidade(recem, ocupacao('juiz_formacao'), 'curriculo');
    expect(e.grau).toBe('requisito');
    expect(e.motivo).toMatch(/atividade jurídica/);
    const antigo = bacharel(2001);
    expect(elegibilidade(antigo, ocupacao('juiz_formacao'), 'curriculo').motivo ?? '').not.toMatch(/atividade jurídica/);
    const advogado = bacharel(2018);
    advogado.trabalho.experiencia.direito = 40;
    expect(elegibilidade(advogado, ocupacao('promotor_formacao'), 'curriculo').motivo ?? '').not.toMatch(/atividade jurídica/);
  });

  it('a Defensoria só existe no estado depois de criada (São Paulo, 2006)', () => {
    expect(defensoriaDesde('SP')).toBe(2006);
    expect(defensoriaDesde('SC')).toBe(2012);
    const v = bacharel(2003, 'sao-paulo-sp');
    expect(editalAberto(v, ocupacao('defensor_formacao'))).toBe(false);
    expect(elegibilidade(v, ocupacao('defensor_formacao'), 'curriculo').motivo).toMatch(/ainda não existe/);
  });

  it('a mesa: casos de cada carreira e da época certa, nada se repete antes de oito anos', () => {
    const por = (c: string) => CASOS54.filter(x => x.quem.includes(c as never) && (x.peso ?? 1) > 0).length;
    expect(por('juiz')).toBeGreaterThanOrEqual(25);
    expect(por('promotor')).toBeGreaterThanOrEqual(20);
    expect(por('defensor')).toBeGreaterThanOrEqual(20);
    const v = empossado('juiz_direito', 2010);
    const x = jus54De(v)!;
    const vistos = new Set<string>();
    for (let a = 2010; a < 2018; a++) {
      v.t = a * 12 + 1;
      montarAnoJus54(v, x);
      for (const id of x.casos) {
        const c = CASOS54.find(y => y.id === id)!;
        expect(c.desde === undefined || a >= c.desde, `${id} em ${a}`).toBe(true);
        expect(vistos.has(id), `${id} repetido`).toBe(false);
        vistos.add(id);
        x.vistos[id] = a;
      }
      x.casos = [];
    }
    expect([...vistos].every(id => CASOS54.find(y => y.id === id)!.quem.includes('juiz'))).toBe(true);
  });

  it('decidir um caso de júri preenche os sete votos (e desde 2008 a leitura para no quarto voto igual)', () => {
    const v = empossado('promotor', 2019);
    const x = jus54De(v)!;
    x.ano = 2019; x.casos = ['p_juri'];
    const op = P({ o: 'justica54', acao: 'caso', id: 'p_juri', escolha: 'condenacao' });
    expect(podeTentar(disponibilidade(v, op))).toBe(true);
    const w = executar(v, op).vida;
    const j = w.jus54!.juri!;
    expect(j.votos).toHaveLength(7);
    expect(j.condenou).toBe(j.votos.filter(Boolean).length >= 4);
    if (j.parou) expect(j.parou).toBeLessThanOrEqual(7);
    expect(w.jus54!.casos).not.toContain('p_juri');
    expect(w.jus54!.livro[0].texto).toMatch(/tribuna/i);
  });

  it('o mutirão derruba a pilha, e o desenho muda (papel antes de 2012, tela depois)', () => {
    const v = empossado('juiz_direito', 2008);
    const x = jus54De(v)!; x.pilha = 2400;
    const antes = renderToStaticMarkup(createElement(Pilha54, { pilha: x.pilha, ano: 2008 }));
    const w = executar(v, P({ o: 'justica54', acao: 'mutirao' })).vida;
    expect(w.jus54!.pilha).toBeLessThan(2400);
    const depois = renderToStaticMarkup(createElement(Pilha54, { pilha: w.jus54!.pilha, ano: 2008 }));
    expect(/data-pilha54="(\d+)"/.exec(depois)![1]).not.toBe(/data-pilha54="(\d+)"/.exec(antes)![1]);
    expect(renderToStaticMarkup(createElement(Pilha54, { pilha: 900, ano: 2020 }))).toContain('data-tela54="1"');
    expect(podeTentar(disponibilidade(w, P({ o: 'justica54', acao: 'mutirao' })))).toBe(false);
  });

  it('em formação (ou fora da carreira), não há mesa', () => {
    const v = bacharel(2018);
    expect(podeTentar(disponibilidade(v, P({ o: 'justica54', acao: 'mutirao' })))).toBe(false);
  });
});

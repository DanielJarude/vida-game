/**
 * VIDA 56 · as pendências da 54 na Justiça: as três carreiras fora do Brasil (pela família jurídica), os casos de fora
 * (nenhum preso à lei brasileira), e a posse no meio do ano (assumir o gabinete na hora).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar54';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { existeNoPais, ocupacao } from '../dados/ocupacoes';
import { paisDaVida } from '../mundo/vida';
import { contratar, elegibilidade } from '../sistemas/trabalho';
import { CASOS54, carreiraJus54, casoVisivel54, degrauAtual54, degraus54, dispJustica54, fazerJustica54, jus54De, onde54 } from '../v54/justica/justica54';
import { CASOS_FORA56 } from '../v56/justica/justica56';
import { Justica54 } from '../../ui/v54/Justica54';
import type { Vida } from '../tipos';

const em = (cidade: string, oc?: string): Vida => {
  const v = adulto(34, { semente: 21, municipioId: cidade });
  if (oc) { contratar(v, rngDe('t56j', oc), ocupacao(oc), 'oportunidade'); if (v.trabalho.atual) v.trabalho.atual.formacaoAte = undefined; }
  return v;
};
const A = (acao: string, extra: Record<string, unknown> = {}) => ({ o: 'justica54', acao, ...extra }) as never;

describe('VIDA 56 · a Justiça fora do Brasil e a posse no meio do ano', () => {
  it('cada cargo existe só na família jurídica dele; os do Brasil ficam no Brasil', () => {
    const e = (id: string, pais: string) => existeNoPais(ocupacao(id), pais);
    expect([e('juiz_direito', 'BR'), e('juiz_direito', 'PT'), e('juiz_direito', 'US')]).toEqual([true, false, false]);
    expect([e('juiz_tribunal', 'BR'), e('juiz_tribunal', 'PT'), e('juiz_tribunal', 'FR'), e('juiz_tribunal', 'US')]).toEqual([false, true, true, false]);
    expect([e('juiz_nomeado', 'BR'), e('juiz_nomeado', 'PT'), e('juiz_nomeado', 'US'), e('juiz_nomeado', 'GB')]).toEqual([false, false, true, true]);
    expect([e('promotor_assistente', 'US'), e('procurador_tribunal', 'US'), e('procurador_tribunal', 'DE')]).toEqual([true, false, true]);
    // A defesa pública com carreira: direito anglo-saxão e América Latina; na Europa continental, não.
    expect([e('defensor_assistente', 'US'), e('defensor_assistente', 'AR'), e('defensor_assistente', 'PT'), e('defensor_assistente', 'BR')]).toEqual([true, true, false, false]);
    // Um cargo comum continua existindo em todo lugar.
    expect([e('advogado', 'BR'), e('advogado', 'US')]).toEqual([true, true]);
  });

  it('o juiz anglo-saxão pede anos de prática; no Brasil o cargo não existe', () => {
    const br = em('recife-pe');
    expect(elegibilidade(br, ocupacao('juiz_nomeado'), 'curriculo').motivo).toMatch(/não existe no país/);
    const us = em('us:chicago');
    expect(paisDaVida(us)).toBe('US');
    us.trabalho.experiencia.direito = 12;
    const pouco = elegibilidade(us, ocupacao('juiz_nomeado'), 'curriculo');
    expect(pouco.grau).not.toBe('permitido');
    us.trabalho.experiencia.direito = 120;
    const muito = elegibilidade(us, ocupacao('juiz_nomeado'), 'curriculo');
    expect(muito.motivo ?? '').not.toMatch(/de prática jurídica depois de formado; você tem/);
    // E o cargo brasileiro não é degrau de quem está fora.
    expect(elegibilidade(us, ocupacao('desembargador'), 'promocao').motivo).toMatch(/não existe no país/);
  });

  it('fora do Brasil a mesa só traz casos de fora, da família jurídica do país; no Brasil, nenhum de fora', () => {
    expect(CASOS_FORA56.length).toBeGreaterThanOrEqual(46);
    for (const [cidade, oc, familia] of [['pt:lisboa', 'juiz_tribunal', 'civil'], ['us:chicago', 'juiz_nomeado', 'common'], ['us:chicago', 'promotor_assistente', 'common'], ['us:chicago', 'defensor_assistente', 'common'], ['pt:lisboa', 'procurador_tribunal', 'civil']] as const) {
      const v = em(cidade, oc);
      expect(carreiraJus54(v), oc).toBeTruthy();
      const vistos = new Set<string>();
      for (let k = 0; k < 6; k++) {
        expect(dispJustica54(v, A('assumir')).grau, `${oc} ano ${k}`).toBe('permitido');
        fazerJustica54(v, A('assumir'));
        const x = jus54De(v)!;
        expect(x.casos.length, oc).toBeGreaterThanOrEqual(2);
        for (const id of [...x.casos]) {
          const c = CASOS54.find(y => y.id === id)!;
          expect(c.fora, `${oc}: ${id} é de fora`).toBe(true);
          expect(!c.familia || c.familia === familia, `${oc}: ${id} é da família ${familia}`).toBe(true);
          expect(casoVisivel54(v, id)!.texto.length).toBeGreaterThan(30);
          vistos.add(id);
          fazerJustica54(v, A('caso', { id, escolha: c.opcoes[k % c.opcoes.length].id }));
        }
        v.t += 12;
      }
      expect(vistos.size, `${oc}: variedade em seis anos`).toBeGreaterThanOrEqual(8);
      expect(degraus54(jus54De(v)!.carreira, v).length).toBe(3);
      expect(degrauAtual54(v, jus54De(v)!)).toBeGreaterThanOrEqual(0);
      expect(onde54(v, jus54De(v)!)).not.toMatch(/comarca/);
    }
    const br = em('recife-pe', 'juiz_direito');
    fazerJustica54(br, A('assumir'));
    for (const id of jus54De(br)!.casos) expect(CASOS54.find(y => y.id === id)!.fora, id).toBeFalsy();
    expect(onde54(br, jus54De(br)!)).toMatch(/comarca/);
  }, 120000);

  it('toda saída de todo caso de fora roda e conta o que aconteceu', () => {
    const base = em('us:chicago', 'juiz_nomeado');
    fazerJustica54(base, A('assumir'));
    for (const c of CASOS_FORA56) for (const o of c.opcoes) {
      const v = structuredClone(base);
      const x = v.jus54!;
      x.carreira = c.quem[0];
      x.casos = [c.id];
      const oc = { juiz: 'juiz_nomeado', promotor: 'promotor_assistente', defensor: 'defensor_assistente' }[c.quem[0]];
      v.trabalho.atual!.ocupacaoId = oc;
      expect(o.sobre.length, `${c.id}/${o.id}`).toBeGreaterThan(8);
      const t = fazerJustica54(v, A('caso', { id: c.id, escolha: o.id }));
      expect(t.length, `${c.id}/${o.id}`).toBeGreaterThan(15);
      expect(v.jus54!.casos).not.toContain(c.id);
    }
  }, 120000);

  it('a posse no meio do ano: assumir o gabinete abre a mesa na hora, com a pilha herdada; a tela oferece e depois deixa de oferecer', () => {
    const v = em('recife-pe', 'juiz_direito');
    v.jus54 = undefined;
    const antes = renderToStaticMarkup(createElement(Justica54, { vida: v, agir: () => true }));
    expect(antes).toContain('data-assumir56');
    expect(antes).toContain('Assumir o gabinete agora');
    expect(antes).toMatch(/entre 400 e 1\.650 processos/);
    expect(dispJustica54(v, A('assumir')).grau).toBe('permitido');
    const t = fazerJustica54(v, A('assumir'));
    const x = v.jus54!;
    expect(x.ano).toBe(anoDe(v.t));
    expect(x.casos.length).toBeGreaterThanOrEqual(2);
    expect(x.pilha).toBeGreaterThanOrEqual(400);
    expect(x.pilha).toBeLessThanOrEqual(1650);
    expect(t).toContain(x.pilha.toLocaleString('pt-BR'));
    expect(dispJustica54(v, A('assumir')).grau).not.toBe('permitido');
    const depois = renderToStaticMarkup(createElement(Justica54, { vida: v, agir: () => true }));
    expect(depois).not.toContain('data-assumir56');
    expect(depois).toContain('data-caso54');
    // Quem não é da Justiça não assume nada.
    expect(dispJustica54(em('recife-pe'), A('assumir')).grau).not.toBe('permitido');
  }, 120000);
});

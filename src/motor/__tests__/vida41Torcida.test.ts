/**
 * VIDA 41 · a torcida com peso: os jogos e os clássicos, os rivais com memória, as alas, a caravana em etapas, as marcas
 * que ficam (a lei por época) e a eleição com campanha.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import type { Vida } from '../tipos';
import { anoDaTorcida41, brigar41, ETAPAS_CARAVANA41, jogosDoAno41, opcoesDaEtapa51, regimeTorcida41, rivaisDoClube41, t41De } from '../v41/torcida/torcida41';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'torcida41', ...op } } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const fazer = (v: Vida, a: Acao) => executar(v, a).vida;
function membro(ano = 2016, semente = 5): Vida {
  const v = noAno(adulto(28, { semente, municipioId: 'sao-paulo-sp' }), ano);
  v.financas.conta = 500000;
  return fazer(v, { tipo: 'personalizar', op: { o: 'torcida40', acao: 'entrar', clube: 'Corinthians' } } as Acao);
}

describe('VIDA 41 · a torcida com peso', () => {
  it('o rival é o da cidade (o clássico); o grupo rival tem o nome real do ano', () => {
    const rs = rivaisDoClube41('Corinthians', 'BR');
    expect(rs).toContain('Palmeiras');
    const v = membro();
    const x = t41De(v, v.torcida40!);
    expect(x.rivais.find(r => r.clube === 'Palmeiras')?.grupo).toBe('Mancha Verde');
    expect(x.alas.length).toBe(5);
    expect(x.alas.reduce((s, a) => s + a.peso, 0)).toBeGreaterThanOrEqual(95);
  });

  it('a temporada tem jogos de verdade: clássicos em casa e fora; cada um se vive uma vez', () => {
    let v = membro();
    const jogos = jogosDoAno41(v, v.torcida40!);
    expect(jogos.length).toBe(8);
    expect(jogos.filter(j => j.classico).length).toBeGreaterThanOrEqual(2);
    const casa = jogos.find(j => j.casa && j.classico)!;
    expect(disponibilidade(v, P({ acao: 'jogo', id: casa.id, modo: 'provocar' })).grau).toBe('permitido');
    v = fazer(v, P({ acao: 'jogo', id: casa.id, modo: 'cantar' }));
    const feito = v.torcida40!.t41!.temporada!.jogos.find(j => j.id === casa.id)!.feito;
    expect(feito?.placar).toMatch(/^\d+ a \d+$/);
    expect(disponibilidade(v, P({ acao: 'jogo', id: casa.id, modo: 'cantar' })).grau).toBe('incompativel');
    const normal = jogos.find(j => j.casa && !j.classico);
    if (normal) expect(disponibilidade(v, P({ acao: 'jogo', id: normal.id, modo: 'provocar' })).grau).not.toBe('permitido');
  });

  it('a caravana é uma sequência de escolhas — a saída, a parada, a chegada, a volta — e termina no jogo', () => {
    let v = membro();
    const fora = jogosDoAno41(v, v.torcida40!).find(j => !j.casa)!;
    v = fazer(v, P({ acao: 'caravana', id: fora.id }));
    expect(v.torcida40!.t41!.caravana?.etapa).toBe(0);
    // VIDA 51: cada etapa pode trazer um imprevisto, com as escolhas dele.
    for (let k = 0; k < ETAPAS_CARAVANA41.length; k++) {
      const o = opcoesDaEtapa51(v.torcida40!.t41!.caravana!, k, fora.classico)[0];
      expect(podeTentar(disponibilidade(v, P({ acao: 'etapa', escolha: o.id })))).toBe(true);
      v = fazer(v, P({ acao: 'etapa', escolha: o.id }));
    }
    expect(v.torcida40!.t41!.caravana).toBeUndefined();
    expect(v.torcida40!.t41!.temporada!.jogos.find(j => j.id === fora.id)!.feito).toBeTruthy();
    expect(v.torcida40!.caravanas).toBe(1);
  });

  it('a lei por época: nada próprio antes de 2003; o Estatuto; a Lei 12.299 (até 3 anos); a Lei Geral do Esporte (até 5)', () => {
    expect(regimeTorcida41(1998, 'BR').id).toBe('nenhum');
    expect(regimeTorcida41(2005, 'BR')).toMatchObject({ id: 'estatuto', civil: false });
    expect(regimeTorcida41(2015, 'BR')).toMatchObject({ id: 'lei12299', banGrupo: 3, civil: true });
    expect(regimeTorcida41(2024, 'BR')).toMatchObject({ id: 'lge', banGrupo: 5 });
    expect(regimeTorcida41(2024, 'IT').banGrupo).toBeUndefined();
  });

  it('as brigas deixam marcas: afastamento, indenização, a torcida banida — e o rival lembra', () => {
    const tipos = new Set<string>();
    let lembra = false;
    for (let s = 1; s <= 40; s++) {
      const v = membro(2015, s);
      if (!v.torcida40) continue;
      const t = v.torcida40;
      const x = t41De(v, t);
      Object.assign(t, { cargo: 5, gestao: { caixa: 500000, socios: 5000, humor: 60, diretoria: 0, desde: v.t } });
      const rv = x.rivais[0];
      brigar41(v, t, rv, true, true);
      for (const m of x.marcas) tipos.add(m.tipo);
      if (rv.ultimo && rv.vencidas + rv.perdidas === 1) lembra = true;
      if (x.grupoBanidoAte !== undefined) {
        const casa = jogosDoAno41(v, t).find(j => j.casa)!;
        expect(disponibilidade(v, P({ acao: 'jogo', id: casa.id, modo: 'festa' })).grau).not.toBe('permitido');
      }
      if (t.banidoAte !== undefined && v.t < t.banidoAte) {
        const casa = jogosDoAno41(v, t).find(j => j.casa)!;
        expect(disponibilidade(v, P({ acao: 'jogo', id: casa.id, modo: 'cantar' })).grau).toBe('incompativel');
      }
    }
    expect(lembra).toBe(true);
    for (const k of ['afastado', 'indenizacao', 'grupo_banido']) expect(tipos.has(k)).toBe(true);
  }, 120000);

  it('a eleição é nos anos pares, com campanha; as alas pesam', () => {
    let v = membro(2017);
    const t = v.torcida40!;
    t.cargo = 4; t.reputacao = 80;
    expect(disponibilidade(v, { tipo: 'personalizar', op: { o: 'torcida40', acao: 'candidatar' } } as Acao).grau).toBe('incompativel');
    expect(disponibilidade(v, P({ acao: 'campanha', modo: 'debate' })).grau).toBe('incompativel');
    v = noAno(v, 2018);
    v = fazer(v, P({ acao: 'campanha', modo: 'alas' }));
    v = fazer(v, P({ acao: 'campanha', modo: 'debate' }));
    expect(v.torcida40!.t41!.eleicao?.feitos).toEqual(['alas', 'debate']);
    expect(disponibilidade(v, P({ acao: 'campanha', modo: 'debate' })).grau).toBe('incompativel');
    expect(disponibilidade(v, { tipo: 'personalizar', op: { o: 'torcida40', acao: 'candidatar' } } as Acao).grau).toBe('permitido');
  });

  it('na presidência, a ala que não apoia racha e leva gente; o pacto esfria o ódio', () => {
    let rachou = false;
    for (let s = 1; s <= 10 && !rachou; s++) {
      let v = membro(2016, s);
      if (!v.torcida40) continue;
      const t = v.torcida40;
      const x = t41De(v, t);
      Object.assign(t, { cargo: 5, gestao: { caixa: 100000, socios: 5000, humor: 60, diretoria: 0, desde: v.t } });
      x.alas[2].apoio = 5;
      anoDaTorcida41(v);
      if (x.alas[2].saiu !== undefined) { rachou = true; expect(t.gestao!.socios).toBeLessThan(5000); }
      if (s === 1) {
        const rv = x.rivais[0];
        const antes = rv.odio = 30;
        v = fazer(v, P({ acao: 'rival', clube: rv.clube, modo: 'pacto' }));
        const depois = v.torcida40!.t41!.rivais[0];
        expect(depois.pactoAte === undefined ? depois.odio >= antes : depois.odio < antes).toBe(true);
      }
    }
    expect(rachou).toBe(true);
  });
});

import { integrar41 } from '../v41/integracoes41';
import { entrarNaPolitica } from '../sistemas/politica';
describe('VIDA 41 · os caminhos se tocam', () => {
  it('quem dirige a organizada leva a arquibancada para a urna; a torcida banida esvazia o clube', () => {
    const v = membro(2016);
    if (!v.torcida40) return;
    const t = v.torcida40;
    t.cargo = 4;
    const x = t41De(v, t);
    x.base = 60;
    const p = entrarNaPolitica(v, 'comunidade');
    p.apoio = 20;
    integrar41(v);
    expect(p.apoio).toBeGreaterThan(20);
    x.grupoBanidoAte = 2017;
    v.clube20 = { nome: 'Corinthians', torcida: 60 } as unknown as Vida['clube20'];
    integrar41(v);
    expect(v.clube20!.torcida).toBeLessThan(60);
  });
});

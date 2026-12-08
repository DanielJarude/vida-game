/**
 * VIDA 51 · a torcida viva: os jogos são as partidas de verdade da liga (o mesmo placar da tabela), o momento do clube,
 * as situações do ano (pelo momento, pelo cargo, pela época, pelo que ficou), a espera entre elas e os imprevistos da
 * caravana.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import type { Vida } from '../tipos';
import { inicioDaTemporada19, participantes19, forcaNaTemporada19 } from '../sistemas/ligas';
import { jogarTemporada19 } from '../sistemas/jogosDaLiga';
import { ETAPAS_CARAVANA41, jogosDoAno41, momentoDoClube51, opcoesDaEtapa51, s51De, t41De } from '../v41/torcida/torcida41';
import { contexto51, SITUACOES51, situacoesDoAno51 } from '../v41/torcida/torcida51';
import { INCIDENTES51 } from '../v41/torcida/caravana51';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const fazer = (v: Vida, a: Acao) => executar(v, a).vida;
function membro(ano = 2016, semente = 5, clube = 'Corinthians'): Vida {
  const v = noAno(adulto(28, { semente, municipioId: 'sao-paulo-sp' }), ano);
  v.financas.conta = 500000;
  return fazer(v, P({ o: 'torcida40', acao: 'entrar', clube }));
}
const proximoAno = (v: Vida): Vida => { const c = structuredClone(v); c.t += 12; return c; };

describe('VIDA 51 · a torcida viva', () => {
  it('os jogos da liga são as partidas de verdade: o mesmo placar que a tabela do ano usa', () => {
    let v = membro();
    const jogos = jogosDoAno41(v, v.torcida40!);
    expect(jogos.length).toBe(8);
    const liga = jogos.filter(j => j.fonte === 'liga');
    expect(liga.length).toBeGreaterThanOrEqual(5);
    // O clássico da liga é turno e returno (quando o rival está na mesma divisão).
    const palmeiras = liga.filter(j => j.adversario === 'Palmeiras');
    if (palmeiras.length) expect(new Set(palmeiras.map(j => j.casa)).size).toBe(2);
    // A última rodada está no calendário (o jogo que fecha a tabela).
    expect(liga.some(j => j.emJogo?.includes('última rodada'))).toBe(true);
    for (const j of liga.filter(y => y.casa).slice(0, 2)) v = fazer(v, P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: 'cantar' }));
    const feitos = v.torcida40!.t41!.temporada!.jogos.filter(j => j.feito && j.fonte === 'liga');
    expect(feitos.length).toBe(2);
    // A mesma partida, jogada pela temporada da divisão inteira.
    const j = feitos[0];
    const ini = inicioDaTemporada19(v, 'BR', j.temp!);
    const nomes = participantes19(v, 'BR', j.temp!, j.div!, ini.div);
    const temp = jogarTemporada19(v.id, 'BR', j.temp!, j.div!, nomes, c => forcaNaTemporada19(v, 'BR', j.temp!, j.div!, c, ini.forma));
    const partida = temp.rodadas.flat().find(p => p[0] === 'Corinthians' && p[1] === j.advId)!;
    expect(`${partida[2]} a ${partida[3]}`).toBe(j.feito!.placar);
  });

  it('o momento do clube: a tabela até o último jogo da liga vivido', () => {
    let v = membro();
    expect(momentoDoClube51(v, v.torcida40!)).toBeUndefined();
    const j = jogosDoAno41(v, v.torcida40!).find(y => y.fonte === 'liga' && y.casa)!;
    v = fazer(v, P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: 'cantar' }));
    const m = momentoDoClube51(v, v.torcida40!)!;
    expect(m.rodada).toBe(j.rodada! + 1);
    expect(m.pos).toBeGreaterThanOrEqual(1);
    expect(m.pos).toBeLessThanOrEqual(m.n);
    expect(m.ultimos.length).toBeGreaterThan(0);
  });

  it('as situações chegam por parte do ano; decidir vale uma vez; cada escolha muda alguma coisa', () => {
    let v = membro();
    const t = v.torcida40!;
    expect(situacoesDoAno51(v, t).length).toBeLessThanOrEqual(1);
    const s0 = situacoesDoAno51(v, t)[0];
    if (s0) {
      const o = s0.sit.opcoes.find(y => podeTentar(disponibilidade(v, P({ o: 'torcida51', acao: 'situacao', id: s0.sit.id, escolha: y.id }))))!;
      expect(o).toBeDefined();
      v = fazer(v, P({ o: 'torcida51', acao: 'situacao', id: s0.sit.id, escolha: o.id }));
      expect(s51De(v.torcida40!.t41!).abertas.find(a => a.id === s0.sit.id)?.feita).toBe(o.id);
      expect(disponibilidade(v, P({ o: 'torcida51', acao: 'situacao', id: s0.sit.id, escolha: o.id })).grau).toBe('incompativel');
    }
    // Três jogos vividos abrem o meio do ano.
    for (const j of jogosDoAno41(v, v.torcida40!).filter(y => y.casa).slice(0, 3)) v = fazer(v, P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: 'cantar' }));
    const ab = s51De(v.torcida40!.t41!).abertas;
    situacoesDoAno51(v, v.torcida40!);
    expect(s51De(v.torcida40!.t41!).abertas.some(a => a.slot === 1)).toBe(true);
    expect(ab).toBeDefined();
  });

  it('o que ficou volta: o cambista de um ano vira a operação policial depois', () => {
    const v = membro(2016, 7);
    const t = v.torcida40!;
    t.cargo = 3;
    const x = t41De(v, t);
    s51De(x).flags.cambio = 2015;
    const c = contexto51(v, t);
    const op = SITUACOES51.find(s => s.id === 'operacao_cambio')!;
    expect(op.quando(c)).toBe(true);
    // A espera: uma situação vista não volta no ano seguinte.
    s51De(x).vistas.cambista = 2015;
    situacoesDoAno51(v, t);
    expect(s51De(x).abertas.some(a => a.id === 'cambista')).toBe(false);
  });

  it('o que fica sem resposta cobra o preço no ano seguinte', () => {
    let achou = false;
    for (let k = 0; k < 40 && !achou; k++) {
      let v = membro(2016, 100 + k);
      v.torcida40!.cargo = 5;
      v.torcida40!.gestao = { caixa: -5000, socios: 3000, humor: 50, diretoria: 0, desde: v.t };
      const ab = situacoesDoAno51(v, v.torcida40!);
      const comPreco = ab.find(y => y.sit.ignorar);
      if (!comPreco) continue;
      v = proximoAno(v);
      situacoesDoAno51(v, v.torcida40!);
      const h = s51De(v.torcida40!.t41!).hist.find(y => y.titulo === comPreco.sit.titulo);
      expect(h?.escolha).toBe('sem resposta');
      achou = true;
    }
    expect(achou).toBe(true);
  });

  it('a variedade: em vinte anos de torcida, as situações quase não se repetem', () => {
    let v = membro(1995, 11);
    v.torcida40!.cargo = 3;
    const vistas: string[] = [];
    for (let k = 0; k < 20; k++) {
      // Vive os jogos de casa (abre as três partes do ano).
      for (const j of jogosDoAno41(v, v.torcida40!).filter(y => y.casa && !y.feito)) {
        situacoesDoAno51(v, v.torcida40!);
        const a = P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: 'cantar' });
        if (podeTentar(disponibilidade(v, a))) v = fazer(v, a);
      }
      // Fora de casa também conta para abrir as partes do ano: marca como vivido.
      for (const j of jogosDoAno41(v, v.torcida40!).filter(y => !y.feito)) j.feito = { modo: 'cantar', placar: '0 a 0', texto: '' };
      vistas.push(...situacoesDoAno51(v, v.torcida40!).map(y => y.sit.id));
      v = proximoAno(v);
      v.torcida40!.banidoAte = undefined;
    }
    const unicas = new Set(vistas);
    expect(vistas.length).toBeGreaterThanOrEqual(30);
    expect(unicas.size).toBeGreaterThanOrEqual(20);
    // Nenhuma em mais de um terço dos anos.
    const cont = new Map<string, number>();
    for (const s of vistas) cont.set(s, (cont.get(s) ?? 0) + 1);
    expect(Math.max(...cont.values())).toBeLessThanOrEqual(7);
  }, 120000);

  it('a caravana: imprevistos com escolhas próprias, e a viagem termina no jogo', () => {
    let imprevistos = 0;
    const ids = new Set<string>();
    for (let k = 0; k < 6; k++) {
      let v = membro(2016, 200 + k);
      v.torcida40!.cargo = 2;
      const fora = jogosDoAno41(v, v.torcida40!).find(j => !j.casa)!;
      v = fazer(v, P({ o: 'torcida41', acao: 'caravana', id: fora.id }));
      for (let e = 0; e < ETAPAS_CARAVANA41.length; e++) {
        const c = v.torcida40!.t41!.caravana!;
        if (c.incidentes?.[e]) { imprevistos++; ids.add(c.incidentes[e]!); }
        const o = opcoesDaEtapa51(c, e, fora.classico)[0];
        expect(podeTentar(disponibilidade(v, P({ o: 'torcida41', acao: 'etapa', escolha: o.id })))).toBe(true);
        v = fazer(v, P({ o: 'torcida41', acao: 'etapa', escolha: o.id }));
      }
      expect(v.torcida40!.t41!.caravana).toBeUndefined();
      expect(v.torcida40!.t41!.temporada!.jogos.find(j => j.id === fora.id)!.feito).toBeTruthy();
    }
    expect(imprevistos).toBeGreaterThan(6);
    expect(ids.size).toBeGreaterThan(4);
    expect(INCIDENTES51.length).toBeGreaterThanOrEqual(18);
  });
});

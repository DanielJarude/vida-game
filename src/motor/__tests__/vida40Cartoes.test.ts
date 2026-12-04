/** VIDA 40 · item 2 — cartões no futebol: por posição e temperamento, com suspensão, nos totais e na linha da temporada. */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { garantirFrente } from '../sistemas/frentes';
import { entrarNaBase, fecharTemporada, linhaDaTemporada, profissionalizar } from '../sistemas/esporte';
import { cartoesDaTemporada40, temperamentoEmCampo40 } from '../sistemas/cartoes40';
import type { CarreiraEsportiva, Posicao, Temporada } from '../tipos';

const temporada = (ano: number, posicao: Posicao): Temporada => ({ ano, clube: 'Clube Teste', nivel: 4, posicao, partidas: 36, titular: 34, gols: 0, assistencias: 0, nota: 6.5, colocacao: 8, mesesFora: 0 });
const carreira = (posicao: Posicao): CarreiraEsportiva => ({ modalidade: 'futebol', clube: 'Clube Teste', posicao } as unknown as CarreiraEsportiva);

describe('VIDA 40 · cartões', () => {
  it('o volante leva mais amarelo que o atacante; o goleiro quase nenhum', () => {
    const v = adulto(25, { semente: 7 });
    const soma = (p: Posicao) => { let s = 0; for (let a = 2000; a < 2060; a++) s += cartoesDaTemporada40(v, carreira(p), temporada(a, p)).amarelos; return s / 60; };
    const vol = soma('volante'), ata = soma('atacante'), gol = soma('goleiro');
    expect(vol).toBeGreaterThan(ata);
    expect(ata).toBeGreaterThan(gol);
    // Ordem de grandeza: um volante titular, 36 jogos, leva perto de 9 amarelos por ano.
    expect(vol).toBeGreaterThan(5);
    expect(vol).toBeLessThan(14);
  });

  it('a impulsividade aumenta os cartões', () => {
    const calmo = adulto(25, { semente: 7 }), pavio = adulto(25, { semente: 7 });
    calmo.personalidade.tracos.impulsividade = -60;
    pavio.personalidade.tracos.impulsividade = 80;
    expect(temperamentoEmCampo40(pavio, carreira('zagueiro'))).toBeGreaterThan(temperamentoEmCampo40(calmo, carreira('zagueiro')));
    const total = (v: typeof calmo) => { let s = 0; for (let a = 2000; a < 2040; a++) { const c = cartoesDaTemporada40(v, carreira('zagueiro'), temporada(a, 'zagueiro')); s += c.amarelos + c.vermelhos * 3; } return s; };
    expect(total(pavio)).toBeGreaterThan(total(calmo));
  });

  it('três amarelos dão um jogo de suspensão; vermelho dá um ou dois', () => {
    const v = adulto(25, { semente: 9 });
    for (let a = 2000; a < 2030; a++) {
      const c = cartoesDaTemporada40(v, carreira('volante'), temporada(a, 'volante'));
      expect(c.suspensao).toBeGreaterThanOrEqual(Math.floor(c.amarelos / 3) + c.vermelhos);
      expect(c.suspensao).toBeLessThanOrEqual(Math.floor(c.amarelos / 3) + c.vermelhos * 2);
    }
  });

  it('a temporada fechada guarda os cartões, tira os jogos de suspensão e soma aos totais', () => {
    transacao(structuredClone(adulto(20, { semente: 31, genero: 'masculino', municipioId: 'campinas-sp' })), x => {
      garantirFrente(x, 'futebol');
      Object.assign(x.caminhos.frentes.futebol!, { habilidade: 85, interesse: 90, meses: 140, auge: 90 });
      x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
      x.personalidade.tracos.impulsividade = 90;
      entrarNaBase(x, 'futebol', x.moradia.municipioId, 'a base do Guarani');
      profissionalizar(x, criarRng(1), 3);
      const e = x.caminhos.esporte!;
      e.posicao = 'volante'; e.espaco = 'titular';
      let am = 0, vm = 0, comCartao: Temporada | undefined;
      for (let k = 0; k < 6; k++) {
        x.t += 12;
        const t = fecharTemporada(x, criarRng(70 + k), e);
        am += t.amarelos ?? 0; vm += t.vermelhos ?? 0;
        if (t.amarelos) comCartao = t;
      }
      expect(am).toBeGreaterThan(0);
      expect(e.totais!.amarelos).toBe(am);
      expect(e.totais!.vermelhos ?? 0).toBe(vm);
      expect(linhaDaTemporada(x, comCartao!, 'futebol')).toMatch(/amarelo/);
    });
  });
});

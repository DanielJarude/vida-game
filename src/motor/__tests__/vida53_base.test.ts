/**
 * VIDA 53 · as fundações: a memória única das situações, o rodízio de textos, o "o que mudou" de cada escolha e a
 * oficina da garagem.
 */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar53';
import { adulto } from './cenarios';
import { podeVoltar53, marcarVisto53, rodizio53, sortear53, vistosEntreVidas53, ESPERA_MIN53 } from '../v53/vistos53';
import { comparar53, retrato53 } from '../v53/medidores53';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { disponibilidade, executar } from '../acoes';

describe('vistos53: a memória única', () => {
  it('nada volta antes da espera mínima, e o que é único não volta nunca', () => {
    const v = adulto(30, { semente: 53 });
    const ano = anoDe(v.t);
    marcarVisto53(v, 'teste', 'a', ano);
    expect(podeVoltar53(v, 'teste', 'a', ano + ESPERA_MIN53 - 1)).toBe(false);
    expect(podeVoltar53(v, 'teste', 'a', ano + ESPERA_MIN53)).toBe(true);
    expect(podeVoltar53(v, 'teste', 'a', ano + 40, { unica: true })).toBe(false);
  });

  it('o sorteio prefere o que ainda não veio e não repete dentro da espera', () => {
    const v = adulto(30, { semente: 54 });
    const ano = anoDe(v.t);
    const cands = ['a', 'b', 'c', 'd', 'e', 'f'];
    const vistos = new Set<string>();
    for (let k = 0; k < 6; k++) {
      const x = sortear53(v, 'teste2', cands, c => c, rngDe('t53', k), ano);
      expect(x).toBeDefined();
      expect(vistos.has(x!)).toBe(false);
      vistos.add(x!);
    }
    // Esgotou: no mesmo ano não há o que sortear.
    expect(sortear53(v, 'teste2', cands, c => c, rngDe('t53', 99), ano)).toBeUndefined();
    expect(vistosEntreVidas53(v).some(k => k.startsWith('teste2:'))).toBe(true);
  });
});

describe('rodizio53: o que volta por natureza é contado de outro jeito', () => {
  it('passa por todas as versões antes de repetir uma, e não entra na memória entre vidas', () => {
    const v = adulto(30, { semente: 55 });
    const xs = ['um', 'dois', 'três', 'quatro', 'cinco'];
    const primeira = xs.map(() => rodizio53(v, 'natal_teste', xs));
    expect(new Set(primeira).size).toBe(xs.length);
    expect(vistosEntreVidas53(v).some(k => k.includes('natal_teste'))).toBe(false);
  });
});

describe('medidores53: o que a escolha mexeu, em palavras', () => {
  it('a relação aparece sem número; a direção e o tamanho, sim', () => {
    const v = adulto(30, { semente: 56 });
    const [id, vin] = Object.entries(v.vinculos).find(([pid]) => v.pessoas[pid] && v.pessoas[pid].tMorte === undefined)!;
    const antes = retrato53(v);
    vin.proximidade = Math.min(100, vin.proximidade + 15);
    vin.tensao = Math.min(100, vin.tensao + 6);
    const d = comparar53(antes, v);
    const nome = v.pessoas[id].nome.split(' ')[0];
    const perto = d.find(x => x.texto.includes(nome) && /perto/.test(x.texto));
    expect(perto?.tom).toBe('bom');
    expect(d.find(x => x.texto.startsWith(`Tensão com ${nome}`))?.tom).toBe('ruim');
    for (const x of d) expect(x.texto).not.toMatch(/\d/);
  });

  it('o que mexe pouco (menos de 2) não aparece', () => {
    const v = adulto(30, { semente: 57 });
    const antes = retrato53(v);
    v.mente.felicidade += 1;
    expect(comparar53(antes, v).some(x => /Ânimo/.test(x.texto))).toBe(false);
  });

  it('o resultado de uma ação traz o que mudou (deltas) quando algo escondido mexeu', () => {
    let v = adulto(30, { semente: 21 });
    const alvo = Object.entries(v.vinculos).find(([pid, vin]) => v.pessoas[pid]?.tMorte === undefined && vin.proximidade >= 40);
    if (!alvo) return;
    v.anoAtual = { acoes: [] };
    const a = { tipo: 'pessoa' as const, pessoaId: alvo[0], interacao: 'discordar' };
    if (disponibilidade(v, a).grau === 'impossivel') return;
    const r = executar(v, a);
    v = r.vida;
    const d = r.desfecho?.deltas ?? [];
    // Discordar mexe na relação; se mexeu o bastante, o resultado diz.
    const vinDepois = v.vinculos[alvo[0]];
    if (Math.abs(vinDepois.tensao - alvo[1].tensao) >= 2 || Math.abs(vinDepois.proximidade - alvo[1].proximidade) >= 2) expect(d.length).toBeGreaterThan(0);
  });
});

describe('garagem53: cuidar de todos os veículos de uma vez', () => {
  it('sem veículos, a oficina não deixa consertar nem contratar', () => {
    const v = adulto(30, { semente: 58 });
    v.financas.bens = (v.financas.bens ?? []).filter(b => b.tipo !== 'veiculo');
    for (const acao of ['consertar_todos', 'revisar_todos', 'plano', 'mecanico'] as const) {
      expect(disponibilidade(v, { tipo: 'personalizar', op: { o: 'garagem53', acao } }).grau).not.toBe('permitido');
    }
  });
});

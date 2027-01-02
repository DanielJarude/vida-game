/** VIDA 77 · o segundo prêmio das conquistas: cortes, bichos e começos. */
import { describe, expect, it } from 'vitest';
import { CONQUISTAS76 } from '../dados76/conquistas76';
import { BONUS77, bonusDe77 } from '../dados77/premios77';
import { criarVida } from '../criacao';
import { disponibilidade, executar } from '../acoes';
import { idadePessoa } from '../nucleo';
import { animaisDoAbrigo } from '../sistemas/mercado';
import { abrirCaderneta77 } from '../v77/caderneta77';
import { extratoAberto } from '../sistemas/extrato';
import { contasDoAno77 } from '../../ui/v77/OAno77';
import { adulto } from './cenarios';

const nasce = (semente: number, nascer77?: 'casa_cheia' | 'bicho_de_casa' | 'caderneta' | 'padrinho') => criarVida({ nome: 'Ana', sobrenome: 'Silva', genero: 'feminino', municipioId: 'sao-paulo-sp', semente, ...(nascer77 ? { nascer77 } : {}) });
const irmaos = (v: ReturnType<typeof nasce>) => Object.values(v.vinculos).filter(x => x.parentesco === 'irmao').map(x => idadePessoa(v, v.pessoas[x.pessoaId]));

describe('77 · o segundo prêmio', () => {
  it('doze prêmios, quatro de cada, cada um numa conquista que existe', () => {
    expect(BONUS77).toHaveLength(12);
    for (const t of ['corte', 'bicho', 'nascer']) expect(BONUS77.filter(b => b.tipo === t)).toHaveLength(4);
    expect(BONUS77.every(b => CONQUISTAS76.some(c => c.id === b.conquista))).toBe(true);
    expect(bonusDe77({ casar: {} })).toEqual(['cq77_flores']);
  });
  it('o corte e o bicho só depois da conquista; o bicho, uma vez por vida', () => {
    const v = adulto(30), corte = { tipo: 'aparencia', mudanca: { cabelo: 'cq77_flores' } } as const;
    expect(disponibilidade(v, corte).grau).toBe('impossivel');
    expect(animaisDoAbrigo(v).some(a => a.id.startsWith('cq77'))).toBe(false);
    v.exclusivos70 = ['cq77_flores', 'cq77_meia_lua'];
    expect(executar(v, corte).vida.eu.visual.cabelo).toBe('cq77_flores');
    const x = executar(v, { tipo: 'adotar_pet', animalId: 'cq77_meia_lua' }).vida;
    expect(Object.values(x.pessoas).some(p => p.pet?.semente === 'cq77_meia_lua')).toBe(true);
    expect(animaisDoAbrigo(x).some(a => a.id === 'cq77_meia_lua')).toBe(false);
  });
  it('os começos mudam só o que dizem', () => {
    for (const s of [1, 2, 3, 4, 5, 6]) {
      const normal = nasce(s), cheia = nasce(s, 'casa_cheia');
      expect(cheia.eu.visual).toEqual(normal.eu.visual);
      const is = irmaos(cheia);
      expect(new Set(is).size).toBe(is.length);
      expect(is.length).toBeGreaterThanOrEqual(irmaos(normal).length);
      expect(Object.values(nasce(s, 'bicho_de_casa').pessoas).some(p => p.pet && p.especie === 'cachorro')).toBe(true);
      expect(Object.keys(nasce(s, 'padrinho').pessoas).length).toBe(Object.keys(normal.pessoas).length + 1);
    }
    expect([1, 2, 3, 4, 5, 6].filter(s => irmaos(nasce(s, 'casa_cheia')).length >= 3).length).toBeGreaterThanOrEqual(4);
  });
  it('a caderneta abre aos 18, uma vez, com linha no extrato; o ano fecha a conta', () => {
    const v = adulto(18); v.fatos['caderneta77'] = 0; extratoAberto(v); const antes = v.financas.conta;
    abrirCaderneta77(v); abrirCaderneta77(v);
    const c = contasDoAno77(extratoAberto(v).linhas.filter(l => l.rotulo === 'A caderneta da infância'));
    expect(v.financas.conta - antes).toBeGreaterThan(1000);
    expect(c.entrou).toBeCloseTo(v.financas.conta - antes, 0);
    expect(contasDoAno77([{ rotulo: 'Salário', tipo: 'renda', conta: 100, aplicado: 0 }, { rotulo: 'Imposto de renda', tipo: 'despesa', conta: -30, aplicado: 0 }])).toMatchObject({ entrou: 100, saiu: 30, ficou: 70, taxas: 30 });
  });
});

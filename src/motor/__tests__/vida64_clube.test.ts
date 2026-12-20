/**
 * VIDA 64 · a vaga continental (liga, copa nacional, campeão continental), o relatório de contas do conselheiro e o peso do
 * voto nas contas.
 */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar64';
import { criarVida } from '../criacao';
import { anoDe } from '../tempo';
import { ligaDe } from '../sistemas/ligas';
import { classificadoParaContinental, vagaContinental64 } from '../sistemas/competicoes';
import { pesoDoVotoNasContas64, relatorioDoClube64 } from '../v64/contasDoClube64';

const vida = () => criarVida({ nome: 'Bia', sobrenome: 'Teste', genero: 'feminino', municipioId: 'sao-paulo-sp', semente: 6403 });

describe('VIDA 64 · a vaga continental', () => {
  it('o campeão da copa nacional e o campeão continental do ano anterior jogam a continental, mesmo fora das vagas da tabela', () => {
    const v = vida();
    const liga = ligaDe(v, 'BR');
    const ano = liga.ano + 2;
    liga.historico = [{ ano: ano - 1, liga: 'Palmeiras', copa: 'Santos', cont: 'Grêmio' }];
    liga.vagas = { [ano - 1]: [] };
    expect(classificadoParaContinental(v, 'BR', ano, 'Santos')).toBe(true);
    expect(vagaContinental64(v, 'BR', ano, 'Santos').por).toBe('copa');
    expect(vagaContinental64(v, 'BR', ano, 'Grêmio').por).toBe('continental');
    expect(vagaContinental64(v, 'BR', ano, 'Palmeiras').por).toBe('liga');
    expect(classificadoParaContinental(v, 'BR', ano, 'Clube Que Ninguém Conhece')).toBe(false);
    expect(anoDe(v.t)).toBeGreaterThan(0);
  });

  it('a vaga ganha na tabela fica guardada por ano, ainda que a "última temporada" do país já seja outra', () => {
    const v = vida();
    const liga = ligaDe(v, 'BR');
    const ano = liga.ano + 3;
    liga.vagas = { [ano - 1]: ['Fluminense'] };
    liga.ultima = { ano: ano + 5, campeoes: {}, subiram: [], cairam: [], classificados: [] };
    expect(classificadoParaContinental(v, 'BR', ano, 'Fluminense')).toBe(true);
  });
});

describe('VIDA 64 · as contas do conselheiro', () => {
  it('o relatório é estável e diz receita, despesa, resultado e dívida que fecham as contas', () => {
    const v = vida();
    const a = relatorioDoClube64(v, 'Flamengo', 'BR');
    const b = relatorioDoClube64(v, 'Flamengo', 'BR');
    expect(a).toBeTruthy();
    expect(a).toEqual(b);
    expect(Math.round(a!.receita - a!.despesa)).toBe(a!.resultado);
    expect(['saudavel', 'apertada', 'ruim']).toContain(a!.veredicto);
  });

  it('aprovar contas boas e reprovar contas ruins rende; o contrário custa', () => {
    const base = { ano: 2000, divisao: 4, campeao: false, vagaContinental: false, caiu: false, receita: 1, despesa: 1, resultado: 0, divida: 0, razaoDaDivida: 0, valor: 1, leitura: '' } as const;
    const boas = { ...base, veredicto: 'saudavel' as const };
    const ruins = { ...base, veredicto: 'ruim' as const };
    expect(pesoDoVotoNasContas64(boas, true).delta).toBeGreaterThan(0);
    expect(pesoDoVotoNasContas64(boas, false).delta).toBeLessThan(0);
    expect(pesoDoVotoNasContas64(ruins, false).delta).toBeGreaterThan(0);
    expect(pesoDoVotoNasContas64(ruins, true).delta).toBeLessThan(0);
    expect(pesoDoVotoNasContas64(undefined, true).delta).toBe(0);
  });
});

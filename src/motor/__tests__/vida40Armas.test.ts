/**
 * VIDA 40 · armas na vida legal: a lei de cada lugar e época, a loja, o clube de tiro, o CR, a caça e as consequências.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { cacaDoLugar40, leiDoLugar40 } from '../dados/armas40';
import { anoDasArmas40, armasDeFogo40, temArmaLegal40, type OpArmas40 } from '../v40/armas40';
import { equipamentosDisponiveis40 } from '../v40/equipamentos40';
import type { Vida } from '../tipos';

const Q = (op: OpArmas40): Acao => ({ tipo: 'personalizar', op });
const rico = (i = 30): Vida => { const v = adulto(i, { semente: 4041, municipioId: 'sao-paulo-sp' }); v.financas.conta = 500_000; return v; };
const pode = (v: Vida, op: OpArmas40) => podeTentar(disponibilidade(v, Q(op)));

describe('VIDA 40 · armas na vida legal', () => {
  it('a lei brasileira muda com a época (21 antes do Estatuto, 25 depois; mais armas em 2019–2022)', () => {
    expect(leiDoLugar40('BR', 1980).idadeCurta).toBe(21);
    expect(leiDoLugar40('BR', 2000).regime).toBe('br_sinarm');
    expect(leiDoLugar40('BR', 2010).idadeCurta).toBe(25);
    expect(leiDoLugar40('BR', 2010).porteCivil).toBe(false);
    expect(leiDoLugar40('BR', 2020).limite).toBeGreaterThan(leiDoLugar40('BR', 2024).limite);
    expect(leiDoLugar40('BR', 2024).idadeCr).toBe(18);
    expect(leiDoLugar40('US', 2000).idadeCurta).toBe(21);
    expect(leiDoLugar40('US', 2000).idadeLonga).toBe(18);
    expect(leiDoLugar40('PT', 2000).licencaPrevia).toBe(true);
  });

  it('a caça: proibida no Brasil entre 1967 e o javali (2013), salvo a temporada gaúcha', () => {
    expect(cacaDoLugar40('BR', 'sao-paulo-sp', 1960).pode).toBe(true);
    expect(cacaDoLugar40('BR', 'sao-paulo-sp', 1990).pode).toBe(false);
    expect(cacaDoLugar40('BR', 'porto-alegre-rs', 1990).pode).toBe(true);
    expect(cacaDoLugar40('BR', 'porto-alegre-rs', 2008).pode).toBe(false);
    expect(cacaDoLugar40('BR', 'sao-paulo-sp', 2020).crCacador).toBe(true);
  });

  it('comprar: idade, antecedentes e o limite; a arma comprada conta como arma legal (também para o crime)', () => {
    const jovem = rico(22);
    expect(disponibilidade(jovem, Q({ o: 'armas40', acao: 'comprar', arma: 'pistola' })).grau).toBe('requisito');
    expect(pode(jovem, { o: 'armas40', acao: 'comprar', arma: 'pressao' })).toBe(true);
    let v = rico(30);
    v = executar(v, Q({ o: 'armas40', acao: 'comprar', arma: 'revolver' })).vida;
    expect(armasDeFogo40(v)).toHaveLength(1);
    expect(temArmaLegal40(v)).toBe(true);
    while (pode(v, { o: 'armas40', acao: 'comprar', arma: 'espingarda' })) v = executar(v, Q({ o: 'armas40', acao: 'comprar', arma: 'espingarda' })).vida;
    expect(disponibilidade(v, Q({ o: 'armas40', acao: 'comprar', arma: 'espingarda' })).motivo).toMatch(/máximo/);
    const ficha = rico(30);
    ficha.justica = { ...(ficha.justica ?? {}), antecedentes: [{ desfecho: 'condenacao' } as never] } as never;
    expect(disponibilidade(ficha, Q({ o: 'armas40', acao: 'comprar', arma: 'revolver' })).motivo).toMatch(/antecedentes/);
  });

  it('o clube: associar, treinar sobe a mira, provas pedem mira; o CR pede um ano de clube', () => {
    let v = rico(30);
    expect(pode(v, { o: 'armas40', acao: 'treinar' })).toBe(false);
    v = executar(v, Q({ o: 'armas40', acao: 'associar' })).vida;
    const antes = v.armas40!.mira;
    for (let k = 0; k < 6; k++) v = executar(v, Q({ o: 'armas40', acao: 'treinar' })).vida;
    expect(v.armas40!.mira).toBeGreaterThan(antes + 15);
    expect(pode(v, { o: 'armas40', acao: 'treinar' })).toBe(false); // seis no ano
    expect(pode(v, { o: 'armas40', acao: 'competir', nivel: 'internacional' })).toBe(false);
    expect(pode(v, { o: 'armas40', acao: 'competir', nivel: 'clube' })).toBe(true);
    expect(disponibilidade(v, Q({ o: 'armas40', acao: 'cr', tipo: 'atirador' })).motivo).toMatch(/um ano de clube/);
    v.armas40!.clube!.desde -= 1;
    expect(pode(v, { o: 'armas40', acao: 'cr', tipo: 'atirador' })).toBe(true);
  });

  it('a caça legal pede arma longa e licença do ano; a ilegal pode virar processo', () => {
    let v = rico(30);
    expect(pode(v, { o: 'armas40', acao: 'cacar' })).toBe(false);
    v = executar(v, Q({ o: 'armas40', acao: 'associar' })).vida;
    v.armas40!.clube!.desde -= 1;
    v = executar(v, Q({ o: 'armas40', acao: 'cr', tipo: 'cacador' })).vida;
    v = executar(v, Q({ o: 'armas40', acao: 'comprar', arma: 'carabina' })).vida;
    expect(disponibilidade(v, Q({ o: 'armas40', acao: 'cacar' })).motivo).toMatch(/licença/);
    v = executar(v, Q({ o: 'armas40', acao: 'licenca_caca' })).vida;
    const r = executar(v, Q({ o: 'armas40', acao: 'cacar' }));
    expect(r.vida.armas40!.cacadas).toBe(1);
  });

  it('a arma em casa com criança e sem cofre pode dar susto; com cofre, não', () => {
    let sustos = 0, comCofre = 0;
    for (let s = 0; s < 120; s++) {
      const v = rico(35);
      v.id = `armas-${s}`;
      v.armas40 = { armas: [{ uid: 'x', arma: 'revolver', ano: 2050, lei: 'teste' }], mira: 5, treinos: 0, provas: 0, medalhas: [], cacadas: 0, historico: [] };
      const filho = Object.values(v.pessoas)[0];
      filho.tNasc = v.t - 8 * 12 * 30; filho.vivo = true;
      const vin = v.vinculos[filho.id] ?? (v.vinculos[filho.id] = { convivio: [] } as never);
      vin.convivio = ['casa'];
      const n0 = v.biografia.length;
      anoDasArmas40(v);
      if (v.biografia.length > n0 && /achou a arma/.test(v.biografia[v.biografia.length - 1].texto)) sustos++;
      const w = rico(35); w.id = `armas-${s}`; w.armas40 = structuredClone(v.armas40); w.armas40.historico = []; w.equip40 = { cofre: 1 };
      const f2 = Object.values(w.pessoas)[0]; f2.tNasc = filho.tNasc; f2.vivo = true; (w.vinculos[f2.id] ??= { convivio: [] } as never).convivio = ['casa'];
      const m0 = w.biografia.length; anoDasArmas40(w); if (w.biografia.length > m0 && /achou a arma/.test(w.biografia[w.biografia.length - 1].texto)) comCofre++;
    }
    expect(comCofre).toBe(0);
    expect(sustos).toBeLessThan(15);
  }, 180000); // (VIDA 54: monta 150 a 240 vidas inteiras; na máquina da bateria, passa de 20 s — o motor tem a mesma velocidade da 53)

  it('equipamentos do dia a dia respeitam a época (GPS só depois de 2000) e o lugar (spray só nos EUA)', () => {
    const v = rico(30);
    const ids = equipamentosDisponiveis40(v, false);
    expect(ids).toContain('binoculo');
    expect(ids).not.toContain('spray');
    expect(ids).not.toContain('arma_registrada');
  });
});

/** VIDA 40.3 · as armas: modelos, acabamentos, a lei por modelo, a modalidade conforme a arma, a coleção, a defesa em casa. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { ACABAMENTOS40, ARMAS40, proibidoAqui40, type ArmaId40 } from '../dados/armas40';
import { anoDasArmas40, acabamentosDe40, precoArma40, valorDeRevenda40, type OpArmas40 } from '../v40/armas40';
import { EQUIPAMENTOS40 } from '../v40/equipamentos40';
import { amostraDaArma403 } from '../../ui/ilustracao/armas403';
import type { Vida } from '../tipos';

const A = (o: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'armas40', ...o } as OpArmas40 });
const fazer = (v: Vida, a: Acao) => executar(v, a).vida;
const rico = (i = 30, ano?: number, semente = 4) => { const v = adulto(i, { semente, municipioId: 'sao-paulo-sp' }); if (ano) { const d = ano * 12 + 3 - v.t; v.t += d; v.eu.tNasc += d; } v.financas.conta = 900000; return v; };

describe('VIDA 40.3 · armas', () => {
  it('todo modelo tem acabamento válido, desenho próprio com as cores do acabamento', () => {
    for (const id of Object.keys(ARMAS40) as ArmaId40[]) {
      const x = ARMAS40[id];
      expect(x.acabamentos.length, id).toBeGreaterThan(0);
      for (const a of x.acabamentos) expect(ACABAMENTOS40[a], `${id}:${a}`).toBeTruthy();
      const d = amostraDaArma403(id, x.acabamentos[0]);
      expect(d.pecas.length).toBeGreaterThan(3);
    }
    const preto = JSON.stringify(amostraDaArma403('pistola_9', 'oxidado'));
    const areia = JSON.stringify(amostraDaArma403('pistola_9', 'fde'));
    expect(preto).not.toBe(areia);
    expect(areia).toContain(ACABAMENTOS40.fde.armacao);
    expect(JSON.stringify(amostraDaArma403('carabina'))).toContain('luneta');
  });

  it('a lei por modelo: 9 mm restrito no Brasil fora de 2019–2022 (salvo CR de atirador); Reino Unido sem armas curtas desde 1997; Japão', () => {
    expect(proibidoAqui40('pistola_9', 'BR', 2010, [])).toMatch(/restrito/);
    expect(proibidoAqui40('pistola_9', 'BR', 2020, [])).toBeUndefined();
    expect(proibidoAqui40('pistola_9', 'BR', 2024, [])).toMatch(/restrito/);
    expect(proibidoAqui40('pistola_9', 'BR', 2024, ['atirador'])).toBeUndefined();
    expect(proibidoAqui40('pistola', 'BR', 2010, [])).toBeUndefined();
    expect(proibidoAqui40('fuzil_semi', 'BR', 2024, ['atirador'])).toMatch(/2019 e 2022/);
    expect(proibidoAqui40('revolver', 'GB', 2000, [])).toMatch(/1997/);
    expect(proibidoAqui40('revolver', 'GB', 1990, [])).toBeUndefined();
    expect(proibidoAqui40('espingarda', 'AU', 2000, [])).toMatch(/1996/);
    expect(proibidoAqui40('pistola', 'JP', 2000, [])).toMatch(/Japão/);
    expect(proibidoAqui40('pistola_9', 'BR', 1975, [])).toMatch(/não existe/);
    expect(proibidoAqui40('papo_amarelo', 'BR', 2010, [])).toMatch(/colecionador/);
  });

  it('o acabamento muda o preço e respeita a época (cerakote só depois de 2005)', () => {
    const v = rico(30, 2021);
    expect(precoArma40(v, 'pistola', 'cerakote_azul')).toBeGreaterThan(precoArma40(v, 'pistola', 'oxidado'));
    const antes = rico(40, 1998);
    expect(acabamentosDe40(antes, 'pistola')).not.toContain('cerakote_azul');
    expect(disponibilidade(antes, A({ acao: 'comprar', arma: 'pistola', acab: 'cerakote_azul' })).grau).toBe('impossivel');
  });

  it('comprar guarda o acabamento; a peça de coleção valoriza com os anos; a comum, não', () => {
    let v = rico(35, 2021);
    v = fazer(v, A({ acao: 'comprar', arma: 'pistola', acab: 'bicolor' }));
    expect(v.armas40!.armas[0].acab).toBe('bicolor');
    const comum = { uid: 'x', arma: 'revolver' as ArmaId40, ano: 1990, lei: '' };
    const colecao = { uid: 'y', arma: 'papo_amarelo' as ArmaId40, ano: 1990, lei: '' };
    expect(valorDeRevenda40(v, colecao)).toBeGreaterThan(ARMAS40.papo_amarelo.preco);
    expect(valorDeRevenda40(v, comum)).toBeLessThan(ARMAS40.revolver.preco * 2);
  });

  it('o clube: a arma própria na modalidade rende mais que a do clube nas provas', () => {
    const provas = (comArma: boolean) => {
      let pontos = 0;
      for (let s = 0; s < 20; s++) {
        let v = rico(30, 2021, 50 + s);
        v = fazer(v, A({ acao: 'associar' }));
        v.armas40!.mira = 55; v.armas40!.clube!.desde -= 2;
        if (comArma) { v.armas40!.armas.push({ uid: 'p', arma: 'carabina_22', ano: 2020, lei: '' }); v.equip40 = { kit_limpeza: v.t, luneta: v.t }; }
        v = fazer(v, A({ acao: 'competir', nivel: 'estadual', modalidade: 'precisao' }));
        pontos += v.armas40!.medalhas.length;
      }
      return pontos;
    };
    expect(provas(true)).toBeGreaterThan(provas(false));
  });

  it('a defesa em casa: o combinado existe, e as invasões acontecem e contam', () => {
    let v = rico(35, 2021);
    expect(disponibilidade(v, A({ acao: 'postura', postura: 'reagir' })).grau).not.toBe('permitido');
    v = fazer(v, A({ acao: 'comprar', arma: 'revolver' }));
    v = fazer(v, A({ acao: 'postura', postura: 'reagir' }));
    expect(v.armas40!.postura).toBe('reagir');
    let invasoes = 0;
    for (let k = 0; k < 120; k++) { const w = { ...structuredClone(v), id: `inv${k}` }; anoDasArmas40(w); invasoes += w.armas40!.invasoes ?? 0; }
    expect(invasoes).toBeGreaterThan(0);
    expect(invasoes).toBeLessThan(30);
  });

  it('os equipamentos de tiro dizem o que fazem', () => {
    for (const id of ['luneta', 'red_dot', 'maleta', 'kit_limpeza', 'epi', 'roupa_caca', 'coldre', 'cevador'] as const) {
      expect(EQUIPAMENTOS40[id].tiro, id).toBe(true);
      expect(EQUIPAMENTOS40[id].efeito, id).toBeTruthy();
    }
  });
});

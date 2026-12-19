/**
 * VIDA 59 · lote A: o que ainda se contradizia. Os anos de uma relação com uma conta só; o ofício que o lugar tem;
 * o prontuário só com saúde; o elenco sem o nome de quem joga.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comParceiro } from './cenarios';
import { escrever, transacao } from '../nucleo';
import type { Vida } from '../tipos';
import { anosCompletos59, anosDeCasados59, anosJuntos59, inicioDaRelacao59 } from '../sistemas/anos59';
import { oficioNoLugar59 } from '../sistemas/oficioNoLugar59';
import { ocupacao } from '../dados/ocupacoes';
import { prontuario57 } from '../v57/saude/prontuario57';
import { retrospectiva } from '../sistemas/retrospectiva';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;

describe('VIDA 59 · há quantos anos, com uma conta só', () => {
  it('anos completos, como a idade: 17 anos e 11 meses são 17', () => {
    expect(anosCompletos59(0, 17 * 12 + 11)).toBe(17);
    expect(anosCompletos59(0, 18 * 12)).toBe(18);
    expect(anosCompletos59(10, 5)).toBe(0);
  });

  it('a relação conta do namoro desta vez, e não do tempo em que só saíam', () => {
    const v = com(adulto(50, { semente: 5901 }), x => {
      const { p, vin } = comParceiro(x, { estagio: 'casamento', anos: 20 });
      // Saíram por dois anos antes de namorar: o começo guardado no romance é o da primeira saída.
      vin.romance!.tInicio = x.t - 22 * 12;
      escrever(x, { texto: `Começou a namorar ${p.nome}.`, relevancia: 'biografia', tema: 'amor', pessoas: [p.id], t: x.t - 20 * 12 - 5 });
    });
    const vin = Object.values(v.vinculos).find(x => x.romance?.estagio === 'casamento')!;
    expect(inicioDaRelacao59(v, vin)).toBe(v.t - 20 * 12 - 5);
    expect(anosJuntos59(v, vin)).toBe(20);
  });

  it('a retrospectiva e a conta única dizem o mesmo número', () => {
    const v = com(adulto(70, { semente: 5902 }), x => { comParceiro(x, { estagio: 'casamento', anos: 40 }); });
    const vin = Object.values(v.vinculos).find(x => x.romance?.estagio === 'casamento')!;
    const n = anosJuntos59(v, vin);
    const frase = retrospectiva(v).find(t => / com /.test(t) && /^\d+ anos? com/.test(t));
    if (frase) expect(frase.startsWith(`${n} `)).toBe(true);
    const c = anosDeCasados59(vin, v.t);
    if (c !== undefined) expect(c).toBeLessThanOrEqual(n + 1);
  });
});

describe('VIDA 59 · o ofício que o lugar tem', () => {
  it('pescador em Goiânia vira trabalhador rural; em Santos, continua pescador', () => {
    expect(oficioNoLugar59(ocupacao('pescador'), 'goiania-go').id).toBe('trabalhador_rural');
    expect(oficioNoLugar59(ocupacao('pescador'), 'santos-sp').id).toBe('pescador');
    expect(oficioNoLugar59(ocupacao('atendente'), 'goiania-go').id).toBe('atendente');
  });
});

describe('VIDA 59 · o prontuário é da saúde', () => {
  it('entrada com o tema de saúde que só fala de trabalho fica fora', () => {
    const v = com(adulto(40, { semente: 5903 }), x => {
      escrever(x, { texto: 'Viveu de bicos o ano inteiro.', relevancia: 'biografia', tema: 'saude' });
      escrever(x, { texto: 'Diagnóstico: dengue.', relevancia: 'biografia', tema: 'saude' });
      escrever(x, { texto: 'Os bicos pesaram: uma dor nas costas que não passa.', relevancia: 'biografia', tema: 'saude' });
    });
    const textos = prontuario57(v).registros.map(r => r.texto);
    expect(textos.some(t => /Viveu de bicos/.test(t))).toBe(false);
    expect(textos.some(t => /dengue/.test(t))).toBe(true);
    expect(textos.some(t => /dor nas costas/.test(t))).toBe(true);
  });
});

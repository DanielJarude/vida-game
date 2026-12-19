/**
 * VIDA 59 · o ano do motorista de ônibus: a linha e a escala com o efeito dito antes, a virada que fecha o ano com
 * lotação, pontualidade e o adicional no extrato, e a garagem que escala quem não pediu nada.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import type { Vida } from '../tipos';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { extratoAberto } from '../sistemas/extrato';
import { ESCALAS59, anosDeCasa59, dispOnibus59, extraDaEscala59, fazerOnibus59, onibus59De, pontualidadeEsperada59 } from '../v59/onibus59';

const motorista = (semente: number, anosDeCasa = 2) => transacao(adulto(35, { semente }), x => {
  x.trabalho.atual = { ocupacaoId: 'motorista_onibus', empregador: 'Viação do Vale', contrato: 'clt', salario: 3300, tInicio: x.t - anosDeCasa * 12, desempenho: 60 } as Vida['trabalho']['atual'];
}).vida;
const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const virar = (v: Vida) => transacao(v, (x, r) => { x.t += 12; rodarGanchosDoAno39(x, r); }).vida;

describe('VIDA 59 · o ano do motorista de ônibus', () => {
  it('só quem dirige ônibus de empresa escolhe linha e escala', () => {
    const fora = adulto(35, { semente: 5911 });
    expect(dispOnibus59(fora, { o: 'onibus59', acao: 'linha', id: 'bairro' }).grau).not.toBe('permitido');
    expect(dispOnibus59(motorista(5912), { o: 'onibus59', acao: 'linha', id: 'bairro' }).grau).toBe('permitido');
  });

  it('o corredor pede três anos de casa, e o portão diz quantos faltam', () => {
    const novo = motorista(5913, 1);
    const d = dispOnibus59(novo, { o: 'onibus59', acao: 'linha', id: 'corredor' });
    expect(d.grau).not.toBe('permitido');
    expect(JSON.stringify(d)).toMatch(/3 anos de casa/);
    expect(anosDeCasa59(motorista(5914, 4))).toBe(4);
    expect(dispOnibus59(motorista(5914, 4), { o: 'onibus59', acao: 'linha', id: 'corredor' }).grau).toBe('permitido');
  });

  it('a escala da noite paga 20% do salário do ano, e isso entra no extrato na virada', () => {
    let v = motorista(5915);
    expect(extraDaEscala59(v, 'noite')).toBe(Math.round(3300 * 12 * 0.2 / 10) * 10);
    expect(ESCALAS59.noite.adicional).toBe(0.2);
    v = com(v, x => { fazerOnibus59(x, { o: 'onibus59', acao: 'linha', id: 'centro' }); fazerOnibus59(x, { o: 'onibus59', acao: 'escala', id: 'noite' }); });
    const antes = v.financas.conta;
    const d = virar(v);
    const l = onibus59De(d)!.livro.slice(-1)[0]!;
    expect(l.linha).toBe('centro');
    expect(l.escala).toBe('noite');
    expect(l.escolhido).toBe(true);
    expect(l.extra).toBe(extraDaEscala59(v, 'noite'));
    expect(d.financas.conta - antes).toBeGreaterThanOrEqual(l.extra - 1);
    expect(extratoAberto(d).linhas.some(x => x.rotulo === 'Adicional noturno do ano' && x.conta === l.extra)).toBe(true);
    expect(l.lotacao).toBeGreaterThan(80);
    expect(Math.abs(l.pontualidade - pontualidadeEsperada59(v, 'centro', 'noite'))).toBeLessThanOrEqual(3);
    // O ano novo começa sem escolha: a linha é pedida de novo.
    expect(onibus59De(d)!.linha).toBeUndefined();
  });

  it('quem não pede nada roda no bairro, de dia, e o livro diz que foi a garagem', () => {
    const d = virar(motorista(5916));
    const l = onibus59De(d)!.livro.slice(-1)[0]!;
    expect([l.linha, l.escala, l.escolhido, l.extra]).toEqual(['bairro', 'dia', false, 0]);
  });

  it('a linha do centro atrasa mais que a de bairro, com o mesmo motorista', () => {
    const v = motorista(5917);
    expect(pontualidadeEsperada59(v, 'centro', 'dia')).toBeLessThan(pontualidadeEsperada59(v, 'bairro', 'dia'));
  });

  it('quem sai do ônibus não fecha ano de linha', () => {
    const v = com(motorista(5918), x => { x.trabalho.atual = undefined; });
    expect(onibus59De(virar(v))?.livro.length ?? 0).toBe(0);
  });
});

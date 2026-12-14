/**
 * VIDA 53 · Fase 5.2 — a torcida de todo dia: cerca de 100 situações, mais da metade para o integrante sem cargo; os
 * marcos de uma vez na vida; os arcos de vários anos (a rixa, a intimação e a audiência, o amigo que some); e o menu do
 * atleta que muda com a fase (recém-chegado, ídolo, contestado, o que voltou).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar53';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { executar, type Acao } from '../acoes';
import { criarRng } from '../rng';
import type { Vida } from '../tipos';
import type { Esp42 } from '../v42/tipos42';
import { s51De, t41De } from '../v41/torcida/torcida41';
import { contexto51, SITUACOES51 } from '../v41/torcida/torcida51';
import { SITUACOES53_TORCIDA } from '../v53/torcida/torcida53';
import { acoesDaTorcida42, faseDaTorcida42, trocarDeTorcida42 } from '../v42/esporte/torcida42';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function membro(ano = 2016, semente = 5, clube = 'Corinthians'): Vida {
  const v = noAno(adulto(28, { semente, municipioId: 'sao-paulo-sp' }), ano);
  v.financas.conta = 500000;
  return executar(v, P({ o: 'torcida40', acao: 'entrar', clube })).vida;
}
const sit = (id: string) => SITUACOES51.find(s => s.id === id)!;

describe('VIDA 53 · a torcida de todo dia', () => {
  it('cerca de 100 situações, mais da metade para quem não tem cargo; ids únicos', () => {
    expect(SITUACOES51.length).toBeGreaterThanOrEqual(95);
    const integrante = SITUACOES51.filter(s => !s.cargo).length;
    expect(integrante / SITUACOES51.length).toBeGreaterThan(0.5);
    expect(new Set(SITUACOES51.map(s => s.id)).size).toBe(SITUACOES51.length);
    for (const s of SITUACOES53_TORCIDA) for (const o of s.opcoes) expect(o.sobre, `${s.id}/${o.id}`).toBeTruthy();
  });

  it('o integrante comum de hoje tem bem mais de 14 situações possíveis', () => {
    const v = membro();
    const c = contexto51(v, v.torcida40!);
    const cabem = SITUACOES51.filter(s => !s.cargo && (() => { try { return s.quando(c); } catch { return false; } })());
    expect(cabem.length).toBeGreaterThanOrEqual(25);
  });

  it('o arco da rixa: a provocação abre, a rixa cresce, o acerto de contas fecha', () => {
    const v = membro();
    const t = v.torcida40!;
    const x = t41De(v, t);
    x.rivais[0].odio = 60;
    let c = contexto51(v, t);
    expect(sit('t53_rixa_1').quando(c)).toBe(true);
    sit('t53_rixa_1').opcoes.find(o => o.id === 'responder')!.faz(c, criarRng(1));
    expect(sit('t53_rixa_2').quando(c)).toBe(false);
    s51De(x).flags['rixa53'] = c.ano - 1;
    c = contexto51(v, t);
    expect(sit('t53_rixa_2').quando(c)).toBe(true);
    sit('t53_rixa_2').opcoes.find(o => o.id === 'troco')!.faz(c, criarRng(2));
    s51De(x).flags['rixa53_2'] = c.ano - 1;
    expect(sit('t53_rixa_3').quando(contexto51(v, t))).toBe(true);
  });

  it('a intimação vira audiência; o acordo afasta dos estádios', () => {
    const v = membro();
    const t = v.torcida40!;
    const x = t41De(v, t);
    const c = contexto51(v, t);
    x.marcas.push({ tipo: 'detido', ano: c.ano - 1, texto: 'teste' });
    expect(sit('t53_intimacao').quando(contexto51(v, t))).toBe(true);
    sit('t53_intimacao').opcoes.find(o => o.id === 'sozinho')!.faz(contexto51(v, t), criarRng(3));
    s51De(x).flags['intimado53'] = c.ano - 1;
    const c2 = contexto51(v, t);
    expect(sit('t53_audiencia').quando(c2)).toBe(true);
    sit('t53_audiencia').opcoes.find(o => o.id === 'aceitar')!.faz(c2, criarRng(4));
    expect(t.banidoAte).toBeGreaterThan(v.t);
  });

  it('os marcos são de uma vez na vida', () => {
    for (const id of ['t53_primeira_caravana', 't53_tatuagem', 't53_pai', 't53_despedida']) expect(sit(id).unica, id).toBe(true);
  });

  it('o menu do atleta muda com a fase: recém-chegado, ídolo, contestado, o que voltou', () => {
    const v = adulto(25, { semente: 53 });
    const ano = Math.floor(v.t / 12);
    const x = { familia: 'coletivo', clube: 'Santos', torcida: 50, torcidas: {}, feitas: {} } as unknown as Esp42;
    trocarDeTorcida42(v, x, undefined, 'Santos');
    expect(faseDaTorcida42(x, ano)).toBe('recem');
    expect(acoesDaTorcida42(x, ano)).toContain('apresentacao');
    x.torcida = 90;
    expect(acoesDaTorcida42(x, ano + 2)).toContain('renovacao');
    x.torcida = 25;
    expect(acoesDaTorcida42(x, ano + 2)).toEqual(expect.arrayContaining(['conversa_ct', 'calar']));
    // Sai e volta: a torcida lembra.
    x.torcida = 70;
    trocarDeTorcida42(v, x, 'Santos', 'Palmeiras');
    x.clube = 'Palmeiras';
    trocarDeTorcida42(v, x, 'Palmeiras', 'Santos');
    x.clube = 'Santos';
    expect(faseDaTorcida42(x, ano)).toBe('voltou');
    expect(acoesDaTorcida42(x, ano)).toContain('reencontro');
  });
});

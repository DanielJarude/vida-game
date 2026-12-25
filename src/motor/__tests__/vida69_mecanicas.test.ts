/** VIDA 69 · as lembranças de cada um, os segredos e o ano como outra pessoa: cada escolha faz o que o botão diz. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar69';
import { describe, expect, it } from 'vitest';
import { adulto, comParceiro } from './cenarios';
import { disponibilidade, executar } from '../acoes';
import { parceiro, transacao, vinculosVivos } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { esperas58 } from '../sistemas/ganchos58';
import type { Vida } from '../tipos';
import type { Ops69 } from '../v69/ops69';
import { lembrancasCom69 } from '../v69/lembrancas69';
import { anoDosSegredos69, confidentes69, quemVazou69, risco69, seusSegredos69, vazados69 } from '../v69/segredos69';
import { cenaDeAgora69, comoVeVoce69, quemPodeSer69 } from '../v69/anoDe69';

const pode = (v: Vida, op: Ops69) => podeTentar(disponibilidade(v, { tipo: 'personalizar', op }));
const faz = (v: Vida, op: Ops69) => { expect(pode(v, op), JSON.stringify(op)).toBe(true); return executar(v, { tipo: 'personalizar', op }).vida; };
const casal = (semente: number, fn?: (x: Vida) => void) => transacao(adulto(34, { semente }), x => { comParceiro(x); fn?.(x); }).vida;

describe('VIDA 69 · cada um lembra do seu jeito', () => {
  const base = casal(6901, x => { const p = parceiro(x)!; p.vin.tensao = 50; p.vin.confianca = 50; p.vin.ruptura = undefined; p.vin.historia.push({ t: x.t - 60, texto: 'Brigaram por dinheiro.', tipo: 'conflito', peso: 3 }); });
  const id = parceiro(base)!.p.id;
  it('a versão da pessoa é sempre a mesma, e só do que já tem dois anos', () => {
    const l = lembrancasCom69(base, id).find(x => x.fato === 'Brigaram por dinheiro.')!;
    expect(l.dela.length).toBeGreaterThan(10);
    expect(lembrancasCom69(base, id).find(x => x.t === l.t)!.dela).toBe(l.dela);
    const novo = transacao(base, x => { x.vinculos[id].historia.push({ t: x.t - 6, texto: 'Discutiram ontem.', tipo: 'conflito', peso: 3 }); }).vida;
    expect(lembrancasCom69(novo, id).some(x => x.fato === 'Discutiram ontem.')).toBe(false);
  });
  it('ouvir aproxima, uma vez por lembrança e uma conversa por ano', () => {
    const q = base.t - 60;
    const d = faz(base, { o: 'lembrar69', pessoa: id, quando: q, como: 'ouvir' });
    expect(d.vinculos[id].tensao).toBeLessThan(base.vinculos[id].tensao);
    expect(d.vinculos[id].confianca).toBeGreaterThan(base.vinculos[id].confianca);
    expect(pode(d, { o: 'lembrar69', pessoa: id, quando: q, como: 'quieto' })).toBe(false);
  });
});

describe('VIDA 69 · segredos', () => {
  const base = casal(6902, x => { const p = parceiro(x)!; p.vin.tensao = 60; p.vin.confianca = 60; x.mente.felicidade = 25; x.segredos69 = undefined;
    for (const o of vinculosVivos(x)) if (o.p.id !== p.p.id && !o.p.especie) { o.vin.proximidade = 70; o.vin.ruptura = undefined; } });
  const par = parceiro(base)!.p.id;
  it('só oferece o que é verdade, e nunca a quem não devia saber', () => {
    const r = seusSegredos69(base).find(s => s.tema === 'relacao')!;
    expect(r.naoDevia).toBe(par);
    expect(confidentes69(base, par).some(p => p.id === par)).toBe(false);
    expect(pode(base, { o: 'segredo69', acao: 'contar', pessoa: par, tema: 'relacao' })).toBe(false);
  });
  it('contar alivia; se vaza, pede resposta, e dá para saber por quem saiu', () => {
    const c = confidentes69(base, par)[0];
    let v = faz(base, { o: 'segredo69', acao: 'contar', pessoa: c.id, tema: 'relacao' });
    expect(v.mente.felicidade).toBeGreaterThan(base.mente.felicidade);
    v = transacao(v, x => { const y = x.vinculos[c.id]; y.confianca = 0; y.tensao = 100; x.pessoas[c.id].temperamento = { extroversao: 1, afabilidade: -1, responsabilidade: -1, abertura: 0, estabilidade: 0 }; }).vida;
    expect(risco69(v, c.id)).toBeGreaterThan(0.4);
    for (let k = 0; k < 60 && !vazados69(v).length; k++) v = transacao(v, x => { x.t += 1; anoDosSegredos69(x); }).vida;
    const s = vazados69(v)[0];
    expect(s, 'o segredo vazou').toBeDefined();
    expect(quemVazou69(s)).toBe(c.id);
    expect(esperas58(v).some(e => e.id.startsWith('segredo69:'))).toBe(true);
    const antes = v.vinculos[par].confianca;
    const d = faz(v, { o: 'segredo69', acao: 'responder', id: s.id, como: 'verdade' });
    expect(d.vinculos[par].confianca).toBeGreaterThan(antes);
    expect(vazados69(d)).toHaveLength(0);
  });
});

describe('VIDA 69 · um ano como outra pessoa', () => {
  it('três cenas, o que ela escolhe vale, e depois só cinco anos à frente', () => {
    let v = casal(6903, x => { parceiro(x)!.vin.ruptura = undefined; });
    const p = quemPodeSer69(v)[0];
    expect(comoVeVoce69(v, p).length).toBeGreaterThan(0);
    const t = v.t, conf = v.vinculos[p.id].confianca = 40;
    v = faz(v, { o: 'ano69', acao: 'comecar', pessoa: p.id });
    expect(pode(v, { o: 'ano69', acao: 'escolher', escolha: 'nao_existe' })).toBe(false);
    for (const e of ['cobrar', 'cuidar', 'dizer']) { expect(cenaDeAgora69(v)!.opcoes.some(o => o.id === e)).toBe(true); v = faz(v, { o: 'ano69', acao: 'escolher', escolha: e }); }
    expect(v.ano69!.fim).toBe(true);
    expect(v.vinculos[p.id].confianca).toBeGreaterThan(conf);
    expect(v.t).toBe(t);
    expect(pode(transacao(v, x => { x.t += 12; }).vida, { o: 'ano69', acao: 'comecar', pessoa: p.id })).toBe(false);
  });
});

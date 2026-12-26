/** VIDA 71 · o laudo: todo pedido se responde sem gastar tudo; vinte anos têm assunto; o tribunal cobra o que se escreveu; mudar, sair e pular anos não quebra. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, sozinho } from './cenarios';
import { adotarPet } from '../sistemas/pets';
import { criarRng, rngDe } from '../rng';
import { agirEm, emprego, umAno } from './palco71';
import type { Vida } from '../tipos';
import { encerrarEmprego } from '../sistemas/trabalho';
import { passarA71 } from '../sistemas/legado71';
import { LAUDOS71 } from '../v71/dados/laudos71';
import { chamado71, estragado71, eventoLau71, exames71, fala71, firmeza71, FIRME71 } from '../v71/laudo71';

const op = (v: Vida, o: Record<string, unknown>) => agirEm(v, { o: 'investigar71', de: 'lau', ...o });
const perito = (s: number, i = 28): Vida => { const v = adulto(i, { semente: s, municipioId: 'sao-paulo-sp' }); sozinho(v); v.financas.conta = 40000; emprego(v, 'perito_criminal'); op(v, { acao: 'abrir' }); return v; };
function jogar(v: Vida, dita: (t: string) => void): void {
  const r = rngDe(v.id, 'joga', v.t), j = chamado71(v);
  if (j) { dita(LAUDOS71.find(d => d.id === j.l.id)!.tri[0]); expect(op(v, { acao: 'juri', op: 0 }).ok).toBe(true); }
  const e = eventoLau71(v); if (e) { dita(`${e.titulo} ${e.texto}`); const n = r.int(0, e.ops.length - 1); if (!op(v, { acao: 'evento', op: n }).ok) op(v, { acao: 'evento', op: 0 }); }
  const b = () => v.investigar71!.lau!;
  if (!b().laudo && b().mesa.length) { const id = b().mesa[0]; expect(op(v, { acao: 'pegar', id }).ok).toBe(true); dita(fala71(v, LAUDOS71.find(d => d.id === id)!.ped, b().laudo!.x)); }
  for (let k = 0; k < 5 && b().laudo; k++) {
    const l = b().laudo!, d = LAUDOS71.find(x => x.id === l.id)!; if (firmeza71(l) >= FIRME71) { op(v, { acao: 'concluir', diz: l.sim ? 'sim' : 'nao' }); break; }
    const x = d.ex.filter(e2 => e2.f && !l.feitos.includes(e2.id) && !estragado71(l, e2.id) && e2.custa < l.resta).sort((a, c) => a.custa - c.custa)[0]; if (!x || !exames71(b())) break;
    expect(op(v, { acao: 'exame', id: x.id }).ok).toBe(true); dita(fala71(v, l.sim ? x.sim : x.nao, l.x));
  }
}
/** O salário da mesma pessoa, vinte anos depois, sem nunca abrir a tela nova. */
function semJogar(v0: Vida): number { let v = structuredClone(v0); delete v.investigar71; for (let k = 0; k < 20; k++) v = umAno(v); return v.trabalho.atual?.salario ?? 1; }
it('todo laudo se firma com material de sobra, e todo "estraga" aponta para um exame que existe', () => {
  for (const d of LAUDOS71) {
    expect(d.ex).toHaveLength(5); for (const e of d.ex) if (e.estraga) expect(d.ex.some(x => x.id === e.estraga), `${d.id} ${e.id}`).toBe(true);
    let resta = d.mat[1], f = 0; for (const e of [...d.ex].sort((a, b) => a.custa - b.custa)) if (e.custa < resta) { resta -= e.custa; f += e.f; } expect(f, d.id).toBeGreaterThanOrEqual(FIRME71);
    for (const e of d.ex) if (!e.f) expect(e.sim === e.nao || d.id === 'x', `${d.id} ${e.id}`).toBe(true);
  }
});
it('vinte anos de perícia', () => {
  let v = perito(11), vazios = 0; const sem = semJogar(v); const t: string[] = [];
  for (let k = 0; k < 20; k++) { const n = t.length; jogar(v, x => { if (x) t.push(x); }); if (t.length - n < 2) vazios++; v = umAno(v); }
  const b = v.investigar71!.lau!, dis = new Set(t).size / t.length;
  console.log('perito vazios', vazios, 'textos', t.length, 'distintos', dis.toFixed(2), 'tribunal', b.feitos.length, b.feitos.map(f => f.ok).join(''), 'nome', b.nome, 'renda contra quem não joga', (v.trabalho.atual!.salario / sem).toFixed(2), 'desempenho', v.trabalho.atual?.desempenho, 'salário', v.trabalho.atual?.salario);
  expect(vazios).toBeLessThanOrEqual(4); expect(v.trabalho.atual!.salario / sem).toBeLessThanOrEqual(1.3); expect(dis).toBeGreaterThanOrEqual(0.85); expect(b.feitos.length).toBeGreaterThanOrEqual(8);
});
it('oito vidas, oito anos diferentes', () => {
  const vidas: [string, (v: Vida) => void][] = [['só', () => {}], ['casal', v => { comParceiro(v); }], ['criança', v => { comFilho(v, 9); }], ['cão', v => { adotarPet(v, criarRng(1), { especie: 'cachorro', nome: 'Thor', genero: 'masculino', idade: 3, porte: 'medio', jeito: 'calmo', historia: '' }, 'abrigo'); }], ['avó', v => { comParente(v, 'avo', 80, 'feminino').vin.convivio = ['casa']; }], ['casal e criança', v => { comParceiro(v); comFilho(v, 8); }], ['veterano', v => { v.trabalho.atual!.tInicio -= 240; }], ['só de novo', () => {}]];
  const l = vidas.map(([n, f], k) => { let v = perito(40 + k); f(v); const ids: string[] = []; for (let a = 0; a < 9; a++) { const e = eventoLau71(v); if (e) { ids.push(e.id); expect(`${e.titulo}${e.texto}${e.ops.map(o => o.rotulo + o.ef).join()}`).not.toMatch(/[{}]|undefined/); } jogar(v, () => {}); v = umAno(v); } if (n.startsWith('só')) expect(ids.some(x => ['jantar', 'filho_feira', 'cachorro'].includes(x))).toBe(false); return ids.join(); });
  expect(new Set(l).size).toBe(8);
});
describe('o que se escreve tem preço', () => {
  it('afirmar sem prova ou errado cai; gastar tudo também pesa', () => {
    const fim = (diz: (sim: boolean) => string, gasta: boolean) => { let v = perito(60); const b = () => v.investigar71!.lau!; op(v, { acao: 'pegar', id: b().mesa[0] }); const l = b().laudo!; for (const e of LAUDOS71.find(d => d.id === l.id)!.ex.filter(x => x.f).slice(0, 2)) op(v, { acao: 'exame', id: e.id }); if (gasta) l.resta = 0; op(v, { acao: 'concluir', diz: diz(l.sim) }); for (let k = 0; k < 3 && !chamado71(v); k++) v = umAno(v); expect(chamado71(v)).toBeTruthy(); op(v, { acao: 'juri', op: 0 }); return b().feitos[0].ok; };
    expect(fim(s => (s ? 'nao' : 'sim'), false)).toBe(0); expect(fim(s => (s ? 'sim' : 'nao'), false)).toBe(2); expect(fim(s => (s ? 'sim' : 'nao'), true)).toBeGreaterThanOrEqual(1);
  });
  it('dez anos sem tocar, mudança, saída, sucessão', () => {
    let v = perito(22); const d = v.trabalho.atual!.desempenho; for (let k = 0; k < 10; k++) v = umAno(v); expect(v.investigar71!.lau!.feitos.length).toBeGreaterThan(1); expect(v.trabalho.atual!.desempenho).toBeGreaterThan(d - 25);
    const s = structuredClone(v); encerrarEmprego(s, 'pediu para sair'); expect(umAno(s).investigar71?.lau).toBeUndefined();
    const h = structuredClone(v); passarA71(h, v, 'x', 'Fulano', v.t); expect(h.investigar71).toBeUndefined();
    const m = structuredClone(v); m.moradia.municipioId = 'recife-pe'; const m2 = umAno(m); if (m2.investigar71?.lau) expect(m2.investigar71.lau.ult.join()).toContain('Cidade nova');
    expect(JSON.stringify(v.investigar71).length).toBeLessThan(7000);
  });
});

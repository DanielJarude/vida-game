/** VIDA 71 · o plantão: cada ofício tem o seu; vinte anos têm assunto; o fio acaba conforme as escolhas e quem viveu volta; mudar, sair e pular anos não quebra. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, sozinho } from './cenarios';
import { rngDe } from '../rng';
import { agirEm, emprego, umAno, vidaEm } from './palco71';
import type { Vida } from '../tipos';
import { encerrarEmprego } from '../sistemas/trabalho';
import { passarA71 } from '../sistemas/legado71';
import { CHAMADOS71, DA_UNIDADE71, FIOS71, TRECHOS71 } from '../v71/dados/plantoes71';
import { oficioDoPlantao71 } from '../sistemas/portas71';
import { capitulo71f, noite71 } from '../v71/plantao71';

const OF = { prf: 'policial_rodoviario', gcm: 'guarda_municipal', pen: 'policial_penal' } as const;
const op = (v: Vida, o: Record<string, unknown>) => agirEm(v, { o: 'investigar71', de: 'pla', ...o });
const praca = (s: number, of: keyof typeof OF, i = 26): Vida => { const v = adulto(i, { semente: s, municipioId: 'sao-paulo-sp' }); sozinho(v); v.financas.conta = 40000; emprego(v, OF[of]); op(v, { acao: 'abrir' }); return v; };
function jogar(v: Vida, dita: (t: string) => void, fio = 0): void {
  if (!oficioDoPlantao71(v)) return; // mudou de ofício: a escala fecha
  const r = rngDe(v.id, 'joga', v.t); let n = noite71(v);
  if (n) { dita(`${n.titulo} ${n.texto}`); expect(op(v, { acao: 'chamado', op: r.int(0, 1) }).ok).toBe(true); n = noite71(v)!; dita(n.segue!); expect(op(v, { acao: 'chamado', op: r.int(0, 1) }).ok).toBe(true); expect(noite71(v)!.fim).toBeTruthy(); }
  const c = capitulo71f(v); if (c) { dita(`${c.d.nome} ${c.s}`); expect(op(v, { acao: 'fio', op: fio }).ok).toBe(true); }
}
/** O salário da mesma pessoa, vinte anos depois, sem nunca abrir a tela nova. */
function semJogar(v0: Vida): number { let v = structuredClone(v0); delete v.investigar71; for (let k = 0; k < 20; k++) v = umAno(v); return v.trabalho.atual?.salario ?? 1; }
it('o que se cita existe, e nada fica por preencher', () => {
  const ids = new Set([...CHAMADOS71, ...FIOS71].map(x => x.id)); for (const l of [...Object.values(DA_UNIDADE71), ...TRECHOS71.map(t => t.ids)]) for (const i of l) expect(ids.has(i), i).toBe(true);
  for (const of of ['prf', 'gcm', 'pen'] as const) { expect(CHAMADOS71.filter(c => c.of === of)).toHaveLength(18); expect(FIOS71.filter(c => c.of === of)).toHaveLength(4); }
  for (const f of FIOS71) for (const t of [f.bom, f.mau, f.volta, ...f.caps.flatMap(c => [c.t, c.s, ...c.ops.flatMap(o => [o[0], o[3]])])]) for (const m of t.matchAll(/\{(\w+)[:+}]/g)) expect(['p', 'c', 'eu', ...Object.keys(f.gente)], `${f.id}: ${t}`).toContain(m[1]);
  for (const c of CHAMADOS71) if (JSON.stringify(c.ops).includes('{q}') || c.s.includes('{q}')) expect(c.q, c.id).toBeTruthy();
});
describe('vinte anos', () => {
  it.each(['prf', 'gcm', 'pen'] as const)('%s', of => {
    let v = praca(11, of), vazios = 0; const sem = semJogar(v); const t: string[] = [];
    for (let k = 0; k < 20; k++) { const n = t.length; jogar(v, x => { expect(x).not.toMatch(/[{}]|undefined/); t.push(x); }); if (t.length - n < 2) vazios++; v = umAno(v); }
    const p = v.investigar71!.pla!, dis = new Set(t).size / t.length;
    console.log(of, 'vazios', vazios, 'textos', t.length, 'distintos', dis.toFixed(2), 'fios', p.fios.map(f => `${f.id}${f.bom ? '+' : '-'}${f.voltou ? 'v' : ''}`).join(), 'renda contra quem não joga', (v.trabalho.atual!.salario / sem).toFixed(2), 'desempenho', v.trabalho.atual?.desempenho, 'salário', v.trabalho.atual?.salario);
    expect(vazios).toBeLessThanOrEqual(4); expect(v.trabalho.atual!.salario / sem).toBeLessThanOrEqual(1.3); expect(dis).toBeGreaterThanOrEqual(0.85); expect(p.fios.length).toBeGreaterThanOrEqual(3); expect(p.fios.some(f => f.voltou)).toBe(true);
  });
});
it('oito vidas: anos diferentes, e ninguém recebe quem não tem', () => {
  const vidas: [string, (v: Vida) => void, keyof typeof OF][] = [['só', () => {}, 'gcm'], ['casal', v => { comParceiro(v); }, 'prf'], ['criança', v => { comFilho(v, 9); }, 'gcm'], ['jovem', v => { v.eu.tNasc -= 240; comFilho(v, 19); }, 'gcm'], ['avó', v => { comParente(v, 'avo', 80, 'feminino').vin.convivio = ['casa']; }, 'pen'], ['só na estrada', () => {}, 'prf'], ['só na galeria', () => {}, 'pen'], ['casal na galeria', v => { comParceiro(v); }, 'pen']];
  const l = vidas.map(([n, f, of], k) => { let v = praca(40 + k, of); f(v); const ids: string[] = []; for (let a = 0; a < 8; a++) { const c = noite71(v); if (c) ids.push(c.id); jogar(v, () => {}); v = umAno(v); } if (n.startsWith('só')) expect(ids.some(x => ['g_baile', 'p_multa_primo'].includes(x))).toBe(false); return ids.join(); });
  expect(new Set(l).size).toBe(8);
});
it('o fio acaba bem ou mal conforme as escolhas', () => {
  const fim = (fio: number) => { let v = praca(77, 'pen'); for (let k = 0; k < 3; k++) { jogar(v, () => {}, fio); v = umAno(v); } return v.investigar71!.pla!.fios[0]; };
  expect(fim(0).bom).toBe(true); const m = fim(1); expect(m.bom || FIOS71.find(f => f.id === m.id)!.caps.filter(c => c.ops[1][1]).length < 2).toBe(true);
});
it('o posto da estrada muda os chamados; a época também', () => {
  const de = (id: string) => { let n = 0; for (let s = 0; s < 14; s++) { let v = praca(200 + s, 'prf'); op(v, { acao: 'trecho', id }); v = umAno(v); if ((TRECHOS71.find(t => t.id === 'serra')!.ids as readonly string[]).includes(noite71(v)?.id ?? '')) n++; } return n; };
  expect(de('serra')).toBeGreaterThan(de('cidade') + 2);
  const v = vidaEm(30, 'BR', 1965, 3); emprego(v, 'policial_rodoviario'); op(v, { acao: 'abrir' }); for (let k = 0; k < 6; k++) { expect(['p_multa_primo', 'p_deputado', 'p_ressaca']).not.toContain(noite71(v)?.id); delete v.investigar71; v.t += 12; op(v, { acao: 'abrir' }); }
});
it('dez anos sem tocar, mudança, saída, sucessão', () => {
  let v = praca(22, 'gcm'); const d = v.trabalho.atual!.desempenho; for (let k = 0; k < 10; k++) v = umAno(v); expect(v.investigar71!.pla!.fios.length).toBeGreaterThan(1); expect(v.trabalho.atual!.desempenho).toBeGreaterThan(d - 25);
  const s = structuredClone(v); encerrarEmprego(s, 'pediu para sair'); expect(umAno(s).investigar71?.pla).toBeUndefined();
  const h = structuredClone(v); passarA71(h, v, 'x', 'Fulano', v.t); expect(h.investigar71).toBeUndefined();
  const m = structuredClone(v); m.moradia.municipioId = 'recife-pe'; const m2 = umAno(m); if (m2.investigar71?.pla) expect(m2.investigar71.pla.ult.join()).toContain('Cidade nova');
  expect(JSON.stringify(v.investigar71).length).toBeLessThan(8000);
});

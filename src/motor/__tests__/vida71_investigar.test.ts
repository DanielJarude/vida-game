/** VIDA 71 · o inquérito: todo culpado se alcança; vinte anos têm assunto; a vida, a unidade e o país mudam o que chega; mudar, sair e pular anos não quebra. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, pessoaNova, sozinho } from './cenarios';
import { agirEm, emprego, umAno, vidaEm } from './palco71';
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { encerrarEmprego } from '../sistemas/trabalho';
import { passarA71 } from '../sistemas/legado71';
import { farda403 } from '../v40/farda/farda403';
import { portaInquerito71 } from '../sistemas/portas71';
import { INQUERITOS71 } from '../v71/dados/inqueritos71';
import { abertas71, eventoInq71, falta71i, mesa71, pasta71, peso71, vezes71 } from '../v71/inquerito71';

const op = (v: Vida, o: Record<string, unknown>) => agirEm(v, { o: 'investigar71', de: 'inq', ...o });
const polo = (s: number, id = 'policial_civil', i = 28, mun = 'sao-paulo-sp'): Vida => { const v = adulto(i, { semente: s, municipioId: mun }); sozinho(v); v.financas.conta = 40000; emprego(v, id); op(v, { acao: 'abrir' }); return v; };
/** Joga o ano como quem lê a pasta: faz o que dá, chama quem as folhas apontam, manda o relatório quando se sustenta. */
function jogar(v: Vida, dita: (t: string) => void): number {
  if (!portaInquerito71(v)) return 0; // saiu da polícia (ou foi preso): a tela fecha
  let fez = 0;
  const r = rngDe(v.id, 'joga', v.t);
  const e = eventoInq71(v); if (e) { dita(`${e.titulo} ${e.texto}`); const x = op(v, { acao: 'evento', op: r.int(0, e.ops.length - 1) }); expect(x.ok, `${e.id} ${x.motivo}`).toBe(true); fez++; }
  const pega = () => { const m = mesa71(v)[0]; if (m) { dita(m.abre); expect(op(v, { acao: 'pegar', id: m.id }).ok).toBe(true); fez++; } };
  for (let k = 0; k < 8; k++) {
    if (!v.investigar71!.inq!.caso) pega();
    const c = v.investigar71!.inq!.caso; if (!c) break;
    if (peso71(v, c) >= falta71i(v.investigar71!.inq!) && op(v, { acao: 'relatorio', s: c.ver }).ok) { fez++; continue; }
    const d = abertas71(v, c).sort((a, b) => Number(!!b.vai) - Number(!!a.vai)).find(x => op(v, { acao: 'dil', id: x.id }).ok);
    if (!d) { if (vezes71(v.investigar71!.inq!) && !c.ouvi && peso71(v, c) >= 2) { op(v, { acao: 'chamar', s: c.ver }); fez++; continue; } break; }
    fez++; dita(pasta71(v, v.investigar71!.inq!.caso!).find(f => f.id === d.id)?.texto ?? '');
  }
  return fez;
}

/** O salário da mesma pessoa, vinte anos depois, sem nunca abrir a tela nova. */
function semJogar(v0: Vida): number { let v = structuredClone(v0); delete v.investigar71; for (let k = 0; k < 20; k++) v = umAno(v); return v.trabalho.atual?.salario ?? 1; }
describe('os inquéritos', () => {
  it('cada um dos três pode ser alcançado, com folga, e o que não aponta não acusa', () => {
    for (const d of INQUERITOS71) for (const s of ['a', 'b', 'c'] as const) {
      const p = d.dil.reduce((n, x) => n + (x.t[s] ? (x.tipo === 'ordem' || x.tipo === 'pericia' ? 2 : 1) : 0), 0);
      expect(p, `${d.id} ${s}`).toBeGreaterThanOrEqual(5);
      // Sem a ordem do juiz já há dois indícios: ela nunca fica fora do alcance.
      expect(p - 2, `${d.id} ${s} sem ordem`).toBeGreaterThanOrEqual(2);
      for (const x of d.dil) if (x.t.z === 'Nada.') expect(Object.keys(x.t).length, `${d.id} ${x.id}`).toBe(4);
    }
  });
});

describe('vinte anos de cada carreira', () => {
  const casos: [string, () => Vida][] = [
    ['investigador', () => polo(15)], ['delegado', () => polo(12, 'delegado', 32)],
    ['policial fora', () => { const v = vidaEm(30, 'US', 1985, 6); emprego(v, 'sargento_policia'); op(v, { acao: 'abrir' }); return v; }]
  ];
  it.each(casos)('%s: quase todo ano tem o que decidir, e pouco se repete', (_n, f) => {
    let v = f(), vazios = 0; const sem = semJogar(v); const textos: string[] = [];
    for (let k = 0; k < 20; k++) { const fez = !v.investigar71?.inq ? 0 : jogar(v, t => { if (t && !t.startsWith('O resultado')) textos.push(t); }); if (fez < 2) vazios++; v = umAno(v); }
    const distintos = new Set(textos).size / textos.length;
    console.log(_n, 'vazios', vazios, 'textos', textos.length, 'distintos', distintos.toFixed(2), 'resolvidos', v.investigar71?.inq?.feitos.length, 'gaveta', v.investigar71?.inq?.parados.length, 'renda contra quem não joga', (v.trabalho.atual!.salario / sem).toFixed(2), 'desempenho', v.trabalho.atual?.desempenho, 'cargo', v.trabalho.atual?.ocupacaoId, 'salário', v.trabalho.atual?.salario);
    expect(vazios).toBeLessThanOrEqual(4); expect(v.trabalho.atual!.salario / sem).toBeLessThanOrEqual(1.3); expect(distintos).toBeGreaterThanOrEqual(0.85); expect(v.investigar71!.inq!.feitos.length).toBeGreaterThanOrEqual(5);
  });
});

describe('a vida, a unidade e o país mudam o que chega', () => {
  it('oito vidas recebem decisões diferentes, e nenhuma impossível', () => {
    const vidas: [string, (v: Vida) => void][] = [['só', () => {}], ['casal', v => { comParceiro(v); }], ['criança', v => { comFilho(v, 9); }], ['filho adulto', v => { v.eu.tNasc -= 240; comFilho(v, 20); }], ['avó', v => { comParente(v, 'avo', 80, 'feminino').vin.convivio = ['casa']; }], ['casal e criança', v => { comParceiro(v); comFilho(v, 7); }], ['só, veterano', v => { v.trabalho.atual!.tInicio -= 240; }], ['delegado', v => { emprego(v, 'delegado'); }]];
    const l = vidas.map(([n, f], k) => {
      let v = polo(40 + k); f(v); const ids: string[] = [];
      for (let a = 0; a < 9; a++) { const e = v.investigar71?.inq && eventoInq71(v); if (e) { ids.push(e.id); expect(`${e.titulo}${e.texto}${e.ops.map(o => o.rotulo + o.ef).join()}`).not.toMatch(/[{}]|undefined/); } if (v.investigar71?.inq) jogar(v, () => {}); v = umAno(v); }
      if (n.startsWith('só')) expect(ids.some(x => ['plantao_natal', 'crianca_escola', 'casa_ameaca', 'primo'].includes(x))).toBe(false);
      if (n === 'delegado') expect(ids.some(x => ['duas_pastas', 'greve', 'plantao_natal'].includes(x))).toBe(false); else expect(ids.some(x => ['transferencia', 'coletiva', 'divide'].includes(x))).toBe(false);
      return ids.join();
    });
    expect(new Set(l).size).toBe(8);
  });
  it('a unidade muda as pastas', () => {
    const de = (un: string) => { const n: Record<string, number> = {}; for (let s = 0; s < 14; s++) { const v = polo(100 + s); const f = farda403(v)!; f.unidade = un; delete v.investigar71; delete v.vistos53; op(v, { acao: 'abrir' }); for (const m of mesa71(v)) n[m.id] = (n[m.id] ?? 0) + 1; } return n; };
    const h = de('homicidios'), m = de('mulher'); expect(h.relogio ?? 0).toBeGreaterThan((m.relogio ?? 0) + 4); expect((m.bilhetes ?? 0) + (m.segue ?? 0)).toBeGreaterThan((h.bilhetes ?? 0) + (h.segue ?? 0) + 4);
  });
  it('o caso de internet não chega antes da internet', () => { const v = vidaEm(30, 'GB', 1950, 9); emprego(v, 'policial'); for (let s = 0; s < 6; s++) { delete v.investigar71; v.t += 12; op(v, { acao: 'abrir' }); expect(mesa71(v).some(m => ['praia', 'segue', 'galpao', 'emprestimo'].includes(m.id)), String(anoDe(v.t))).toBe(false); } });
});

describe('o que interrompe', () => {
  it('o nome errado volta com pergunta; a pasta errada não condena ninguém', () => {
    let v = polo(21); op(v, { acao: 'pegar', id: mesa71(v)[0].id }); const c = v.investigar71!.inq!.caso!; for (const d of abertas71(v, c)) if (d.tipo !== 'pericia') op(v, { acao: 'dil', id: d.id });
    const errado = (['a', 'b', 'c'] as const).find(s => s !== c.ver)!; expect(op(v, { acao: 'relatorio', s: errado }).ok).toBe(true); expect(v.investigar71!.inq!.caso).toBeUndefined();
    const fe = v.investigar71!.inq!.mp.fe; v = umAno(v); expect(v.investigar71!.inq!.feitos).toHaveLength(0); expect(v.investigar71!.inq!.caso?.id).toBe(c.id); expect(v.investigar71!.inq!.mp.fe).toBeLessThanOrEqual(fe);
  });
  it('dez anos sem tocar: a carreira segue, sem castigo', () => { let v = polo(22); const d = v.trabalho.atual!.desempenho; for (let k = 0; k < 10; k++) v = umAno(v); expect(v.investigar71).toBeTruthy(); expect(v.trabalho.atual!.desempenho).toBeGreaterThan(d - 25); expect(v.investigar71!.inq!.parados.length + v.investigar71!.inq!.feitos.length).toBeGreaterThan(0); });
  it('mudar de cidade, sair do cargo, ser preso e a sucessão', () => {
    let v = polo(23); op(v, { acao: 'pegar', id: mesa71(v)[0].id }); const par = v.investigar71!.inq!.par.g.nome;
    const m = structuredClone(v); m.moradia.municipioId = 'recife-pe'; const m2 = umAno(m); if (m2.investigar71?.inq) { expect(m2.investigar71.inq.caso).toBeUndefined(); expect(m2.investigar71.inq.ult.join()).toContain(par); }
    const p = structuredClone(v); p.justica = { ...(p.justica ?? {}), prisao: { tInicio: p.t, tFim: p.t + 24 } } as never; expect(op(p, { acao: 'dil', id: 'x' }).ok).toBe(false);
    const s = structuredClone(v); encerrarEmprego(s, 'pediu para sair'); const s2 = umAno(s); expect(s2.investigar71?.inq).toBeUndefined(); expect(s2.biografia.some(b => b.texto.includes(par))).toBe(true);
    const h = structuredClone(v); passarA71(h, v, 'x', 'Fulano', v.t); expect(h.investigar71).toBeUndefined();
    v = umAno(v); expect(JSON.stringify(v.investigar71).length).toBeLessThan(6000); void pessoaNova;
  });
});

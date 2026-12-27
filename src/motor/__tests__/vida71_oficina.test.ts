/** VIDA 71 · o serviço na mão: o carro difícil do mecânico, do diagnóstico à volta do cliente, e o que acontece quando o ofício acaba. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, sozinho } from './cenarios';
import { responderTudo } from './ajuda';
import type { Vida } from '../tipos';
import { criarRng } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { ocupacao } from '../dados/ocupacoes';
import { contratar, encerrarEmprego } from '../sistemas/trabalho';
import { adotarPet } from '../sistemas/pets';
import { passarA71 } from '../sistemas/legado71';
import { caso71, certo71, chegada71, fim71, oficina71De, passo71, provaDita71, RUMOS71, servico71 } from '../v71/oficina71';
import { CARROS71, CASOS_CARRO71 } from '../v71/dados/oficinaCarros71';

const op = (o: object) => ({ tipo: 'personalizar', op: { o: 'oficina71', ...o } } as never);
const agir = (v: Vida, o: object) => executar(v, op(o)).vida;
const pode = (v: Vida, o: object) => ['permitido', 'improvavel', 'irregular'].includes(disponibilidade(v, op(o)).grau);
const mecanico = (s: number, i = 28, extra: { ano?: number; municipioId?: string } = {}): Vida => {
  const v = adulto(i, { semente: s, municipioId: 'sao-paulo-sp', ...extra }); sozinho(v);
  v.momento = null; v.financas.conta = 30000; v.trabalho.experiencia['mecanica'] = 40;
  contratar(v, criarRng(2), ocupacao('mecanico'), 'indicacao' as never); return v;
};
const ano = (v: Vida) => { const t = v.t; for (let k = 0; k < 8 && v.t === t; k++) v = responderTudo(avancarAno(v).vida); expect(v.t).toBeGreaterThan(t); v.momento = null; return v; };
/** Joga tudo o que o ano oferece; `certo` acerta o palpite. Devolve os textos vistos. */
function jogaAno(v: Vida, vistos: string[], certo = true, qual = 0): Vida {
  const tenta = (p: ReturnType<typeof passo71>, acao: string) => { if (!p) return; vistos.push(p.texto); const o = p.ops.filter(x => pode(v, { acao, n: x.i })); const x = o[Math.min(qual, o.length - 1)]; if (x) v = agir(v, { acao, n: x.i }); };
  tenta(caso71(v), 'caso');
  const s = v.oficina71?.serv; if (!s || s.et !== 'prova') return v;
  vistos.push(chegada71(v)!.chega);
  for (let n = 0; n < 4; n++) if (pode(v, { acao: 'prova', n })) { v = agir(v, { acao: 'prova', n }); vistos.push(provaDita71(v, v.oficina71!.serv!, n)); }
  const c = certo71(v.oficina71!.serv!); if (!certo) v = agir(v, { acao: 'palpite', n: (c + 1) % 4 });
  v = agir(v, { acao: 'palpite', n: c });
  tenta(passo71(v), 'op'); tenta(passo71(v), 'op');
  expect(v.oficina71!.serv!.et).toBe('fim'); expect(fim71(v).length).toBe(3);
  return v;
}

describe('os carros difíceis: os dados', () => {
  it('todo carro tem suspeitos, provas que separam os dois defeitos, e escolhas com efeito diferente', () => {
    for (const c of CARROS71) {
      expect(new Set(c.sus).size, c.id).toBe(4);
      expect(c.provas.filter(p => p[2] !== p[3]).length, `${c.id}: provas que separam`).toBeGreaterThanOrEqual(2);
      for (const l of [...c.pecas, c.entrega.ops, c.volta.ops]) { expect(l.filter(o => !o[3]).length, c.id).toBeGreaterThanOrEqual(2); expect(new Set(l.map(o => JSON.stringify(o[1]))).size, c.id).toBe(l.length); }
      for (const l of c.pecas) { const m = Math.max(...l.map(o => o[1].d!)); expect(m).toBeGreaterThanOrEqual(75); }
    }
    expect(new Set(CARROS71.map(c => c.id)).size).toBe(CARROS71.length);
    const t = JSON.stringify([CARROS71, CASOS_CARRO71]); expect(/—|Detran|R\$/.test(t)).toBe(false);
  });
  it('em cada época há o que consertar', () => {
    for (const a of [1920, 1935, 1950, 1975, 1995, 2010, 2024]) expect(CARROS71.filter(c => !c.so && a >= (c.desde ?? 0) && a <= (c.ate ?? 9999)).length, String(a)).toBeGreaterThanOrEqual(a < 1930 ? 4 : 8);
  });
});

describe('um carro, do começo ao fim', () => {
  it('só a mecânica abre; as provas gastam horas; errar custa; a peça e a entrega fecham', () => {
    const outro = adulto(30, { semente: 3 }); expect(pode(outro, { acao: 'comecar' })).toBe(false);
    let v = mecanico(4); expect(oficina71De(v)).toBeUndefined(); v = agir(v, { acao: 'comecar' });
    const s0 = v.oficina71!.serv!; expect(s0.et).toBe('prova');
    v = agir(v, { acao: 'prova', n: 0 }); expect(v.oficina71!.serv!.h).toBeLessThan(s0.h); expect(pode(v, { acao: 'prova', n: 0 })).toBe(false);
    const c = certo71(v.oficina71!.serv!), nota = v.trabalho.atual!.desempenho;
    v = agir(v, { acao: 'palpite', n: (c + 1) % 4 }); expect(v.trabalho.atual!.desempenho).toBeLessThan(nota); expect(v.oficina71!.serv!.et).toBe('prova');
    v = agir(v, { acao: 'palpite', n: c }); expect(v.oficina71!.serv!.et).toBe('peca');
    const conta = v.financas.conta, p = passo71(v)!; v = agir(v, { acao: 'op', n: p.ops[0].i }); expect(v.financas.conta).toBeGreaterThan(conta);
    v = agir(v, { acao: 'op', n: passo71(v)!.ops[0].i }); expect(v.oficina71!.serv!.et).toBe('fim'); expect(pode(v, { acao: 'op', n: 0 })).toBe(false);
    expect(v.oficina71!.voltas.length).toBe(1);
  });
  it('recarregar não muda nada, e o que ficou no meio se resolve sozinho', () => {
    let v = agir(mecanico(5), { acao: 'comecar' }); const w = JSON.parse(JSON.stringify(v)) as Vida;
    expect(JSON.stringify(agir(v, { acao: 'prova', n: 1 }).oficina71)).toBe(JSON.stringify(agir(w, { acao: 'prova', n: 1 }).oficina71));
    const id = v.oficina71!.serv!.id; v = ano(v); if (v.oficina71) { expect(v.oficina71.livro.some(x => x.id === id && x.ok === undefined)).toBe(true); expect(v.oficina71.serv?.id).not.toBe(id); }
  });
  it('o cliente volta: com outra história se aguentou, com a mesma se não aguentou', () => {
    let boa = 0, ma = 0;
    for (let s = 1; s <= 12; s++) for (const qual of [0, 2]) {
      let v = jogaAno(agir(mecanico(s), { acao: 'comecar' }), [], true, qual); const x = v.oficina71!.voltas[0]; if (!x) continue;
      for (let k = 0; k < 4 && v.oficina71 && !v.oficina71.caso?.volta; k++) v = ano(v);
      const p = v.oficina71?.caso?.volta ? caso71(v) : undefined; if (!p) continue;
      expect(p.titulo).toBe(`${x.g.nome} voltou`); if (x.ok) boa++; else ma++;
    }
    expect(boa).toBeGreaterThan(4); expect(ma).toBeGreaterThan(2);
  });
  it('trocar de ofício, a prisão e a troca de geração encerram', () => {
    let v = agir(mecanico(6), { acao: 'comecar' }); encerrarEmprego(v, 'pedido'); expect(oficina71De(v)).toBeUndefined(); v = ano(v); expect(v.oficina71).toBeUndefined();
    const w = agir(mecanico(7), { acao: 'comecar' }); w.justica = { ...(w.justica ?? {}), prisao: { tInicio: w.t, tFim: w.t + 24 } } as never; expect(oficina71De(w)).toBeUndefined(); expect(pode(w, { acao: 'prova', n: 0 })).toBe(false);
    const x = agir(mecanico(8), { acao: 'comecar' }); passarA71(x, structuredClone(x), 'x', 'Fulano', x.t); expect(x.oficina71).toBeUndefined();
  });
  it('o rumo muda o que chega e dá uma hora a mais', () => {
    let v = agir(mecanico(9), { acao: 'comecar' }); expect(pode(v, { acao: 'rumo', r: 'pesados' })).toBe(false); v.oficina71!.n = 2;
    expect(RUMOS71(v).length).toBe(5); v = agir(v, { acao: 'rumo', r: 'pesados' }); expect(v.oficina71!.rumo).toBe('pesados'); expect(pode(v, { acao: 'rumo', r: 'cambio' })).toBe(false);
    let n = 0, t = 0; for (let k = 0; k < 6 && v.oficina71; k++) { v = jogaAno(ano(v), []); const d = v.oficina71 && servico71(v.oficina71); if (d) { t++; if (d.rumo === 'pesados') n++; } }
    expect(n).toBeGreaterThan(0); expect(t).toBeGreaterThan(n - 1);
  });
});

describe('cada vida, a sua oficina', () => {
  it('os casos com gente só aparecem para quem tem aquela gente', () => {
    const vidas: Record<string, (v: Vida) => void> = {
      so: () => {}, casal: v => { comParceiro(v); }, filho: v => { comFilho(v, 9); }, avo: v => { comParente(v, 'avo', 80, 'feminino').vin.convivio = ['casa']; },
      cao: v => { adotarPet(v, criarRng(1), { especie: 'cachorro', nome: 'Thor', genero: 'masculino', idade: 3, porte: 'medio', jeito: 'calmo', historia: '' }, 'abrigo'); }
    };
    for (const [nome, f] of Object.entries(vidas)) for (let s = 20; s < 24; s++) {
      let v = mecanico(s); f(v); v = agir(v, { acao: 'comecar' });
      for (let k = 0; k < 8 && oficina71De(v) && !v.morte; k++) { const p = caso71(v); if (p) { expect(p.ops.length, `${nome} ${p.chave}`).toBeGreaterThan(1); expect(/\{|undefined/.test([p.titulo, p.texto, ...p.ops.flatMap(x => [x.rotulo, x.ef])].join(' ')), `${nome} ${p.chave}`).toBe(false); if (nome === 'so') expect(['caso:cunhado', 'caso:hora_extra'].includes(p.chave)).toBe(false); } v = jogaAno(v, [], k % 3 !== 0, k % 3); v = ano(v); }
    }
  });
});

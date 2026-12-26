/** VIDA 71 · a estrada, a linha e a obra: do começo ao fim, com relógio, segredo e volta. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro } from './cenarios';
import { responderTudo } from './ajuda';
import type { Vida } from '../tipos';
import { criarRng } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { proximo71 } from '../v71/oficina71';
import { andar71, eventoVia71, leiDoDescanso71, prazoVia71, viagem71 } from '../v71/oficinaVia71';
import { conhecidos71, caminho71, linhaDe71 } from '../v71/oficinaLinha71';
import { achou71, OBRAS71, obra71, passoObra71, precos71, prazoObra71 } from '../v71/oficinaObra71';
import { LIGA_ESTRADA71, VIAGENS71, CASOS_CAM71 } from '../v71/dados/oficinaEstrada71';
import { CAMINHO71, CASOS_BUS71, PASSAGEIROS71 } from '../v71/dados/oficinaLinha71';
import { CASOS_OBRA71 } from '../v71/dados/oficinaObra71';
import { CASOS_OFICIO71 } from '../v71/dados/oficinaObra71b';

const op = (o: object) => ({ tipo: 'personalizar', op: { o: 'oficina71', ...o } } as never);
const pode = (v: Vida, o: object) => ['permitido', 'improvavel', 'irregular'].includes(disponibilidade(v, op(o)).grau);
const agir = (v: Vida, o: object): Vida => { expect(pode(v, o), JSON.stringify(o)).toBe(true); return executar(v, op(o)).vida; };
const TRILHA: Record<string, string> = { motorista_caminhao: 'estrada', motorista_onibus: 'estrada', marceneiro: 'marcenaria', pedreiro: 'construcao', eletricista: 'eletrica', encanador: 'hidraulica' };
function gente(oc: string, semente: number, familia = false): Vida {
  const v = adulto(31, { semente, municipioId: 'sao-paulo-sp' }); v.momento = null; v.financas.conta = 30000; v.trabalho.experiencia[TRILHA[oc] as never] = 90 as never; v.trabalho.licencas.push('cnh', 'cnh_c', 'cnh_d', 'cnh_e');
  if (familia) { comParceiro(v); comFilho(v, 9); }
  contratar(v, criarRng(2), ocupacao(oc), 'indicacao' as never); return executar(v, op({ acao: 'comecar' })).vida;
}
const ano = (v: Vida): Vida => { const t = v.t; for (let q = 0; q < 8 && v.t === t; q++) v = responderTudo(avancarAno(v).vida); v.momento = null; return v; };
/** Os textos lidos de um dado, sem os nomes dos campos. */
const textos = (x: unknown): string[] => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(textos) : x && typeof x === 'object' ? Object.values(x).flatMap(textos) : [];

describe('VIDA 71 · a estrada, a linha e a obra', () => {
  it('os dados fecham: paradas, eventos, segredos, opções com efeito diferente e nada de marcador solto', () => {
    for (const d of VIAGENS71) { expect(d.paradas.length).toBeGreaterThan(2); for (const e of d.ev) { expect(e.em, d.id).toBeGreaterThan(0); expect(e.em, d.id).toBeLessThan(d.paradas.length - 1); expect(e.ops.length).toBeGreaterThan(1); } expect(d.ev[0].em, d.id).not.toBe(d.ev[1].em); }
    for (const d of OBRAS71) { expect(d.olhar.length, d.id).toBe(4); for (const k of [0, 1] as const) { const [, a, b] = d.olhar[d.rev[k]]; expect(a, `${d.id} ${k}`).not.toBe(b); expect(d.surp[k].ops.length).toBeGreaterThan(1); } }
    expect(new Set(OBRAS71.map(x => x.id)).size).toBe(OBRAS71.length);
    const tudo = textos([VIAGENS71, LIGA_ESTRADA71, CASOS_CAM71, PASSAGEIROS71, CAMINHO71, CASOS_BUS71, OBRAS71, CASOS_OBRA71, CASOS_OFICIO71]);
    for (const t of tudo) { expect(t.replace(/\{([cmpq]\+?|[cmpq]:[^|{}]*\|[^{}]*)\}/g, ''), t).not.toMatch(/[{}]/); expect(t, t).not.toMatch(/—|undefined/); }
  });
  it('a viagem: seguir sem dormir cansa, dormir gasta relógio, e ela sempre termina', () => {
    for (let s = 1; s <= 12; s++) for (const dorme of [true, false]) {
      let v = gente('motorista_caminhao', s, s % 2 === 0), g = 0; const d = viagem71(v.oficina71!.via!.id)!;
      expect(prazoVia71(v.oficina71!, d)).toBe(d.prazo);
      while (!v.oficina71!.via!.fim && g++ < 40) {
        const o = v.oficina71!, x = o.via!, e = eventoVia71(v, o);
        if (e) { expect(pode(v, { acao: 'andar', n: 0 })).toBe(false); v = agir(v, { acao: 'via', n: e.ops[0].i }); continue; }
        const cama = andar71(x).find(y => y.n === 2);
        if (dorme && cama) { const antes = x.rel; v = agir(v, { acao: 'andar', n: 2 }); expect(v.oficina71!.via!.rel).toBeGreaterThan(antes); expect(v.oficina71!.via!.s).toBeLessThan(4); }
        v = agir(v, { acao: 'andar', n: 0 });
      }
      expect(v.oficina71!.via!.fim, d.id).toBeTruthy(); expect(v.morte).toBeFalsy();
    }
  });
  it('dá para cumprir o prazo de toda viagem sem passar de 11 h sem dormir', () => {
    // O menor tempo possível, escolhendo café (1 h, tira 3 h), cabine (7 h, volta a 3) ou cama (11 h, zera) em cada parada.
    const menor = (d: typeof VIAGENS71[number], at: number, s: number, cafe = false): number => {
      if (at === d.paradas.length - 1) return 0; const h = d.paradas[at + 1][1], cama = d.paradas[at][2], l: number[] = [];
      if (s + h <= 11) l.push(h + menor(d, at + 1, s + h));
      if (at > 0 && !cafe && s >= 3) l.push(1 + menor(d, at, s - 3, true));
      if (at > 0 && cama && s >= 4) l.push(cama === 2 ? 11 + menor(d, at, 0, true) : 7 + menor(d, at, 3, true));
      return Math.min(Infinity, ...l);
    };
    const ruins = VIAGENS71.map(d => [d.id, menor(d, 0, 0), d.prazo] as const).filter(x => x[1] > x[2]); expect(ruins).toEqual([]);
  });
  it('a lei do descanso só aparece onde foi conferida', () => {
    expect(leiDoDescanso71('BR', 2020)).toContain('5 h 30'); expect(leiDoDescanso71('BR', 1980)).toBeUndefined(); expect(leiDoDescanso71('PT', 2020)).toContain('4 h 30'); expect(leiDoDescanso71('JP', 2020)).toBeUndefined();
  });
  it('a ligação de casa depende de quem mora com a pessoa', () => {
    const ids = new Set<string>(), so = new Set<string>();
    for (let s = 1; s <= 14; s++) for (const f of [true, false]) { let v = gente('motorista_caminhao', s, f); v = agir(v, { acao: 'andar', n: 0 }); const l = v.oficina71!.via!.liga; if (!l) continue; (f ? ids : so).add(l.id); const x = LIGA_ESTRADA71.find(y => y.id === l.id)!; if (x.q) expect(v.pessoas[l.q!]).toBeTruthy(); }
    expect(ids.size).toBeGreaterThan(2); expect([...so].some(x => ['l_dente', 'l_prova'].includes(x))).toBe(false);
  });
  it('a linha: um capítulo por ano, a mesma pessoa volta, e a escala diz quem sobe', () => {
    let v = gente('motorista_onibus', 5), viu = 0; const l = linhaDe71(v);
    for (let k = 0; k < 6; k++) {
      if (!v.oficina71?.bus) break; const antes = v.oficina71.bus.gente.map(g => [g.id, g.cap] as const);
      for (const p of conhecidos71(v, v.oficina71)) v = agir(v, { acao: 'linha', g: p.n, n: p.ops[0].i });
      expect(conhecidos71(v, v.oficina71!).length).toBe(0);
      for (let w = caminho71(v, v.oficina71!); w; w = caminho71(v, v.oficina71!)) v = agir(v, { acao: 'caminho', n: w.ops[0].i });
      for (const g of v.oficina71!.bus!.gente) { const d = PASSAGEIROS71.find(x => x.id === g.id)!; if (d.linha && k === 0) expect(d.linha).toContain(l.linha); }
      v = ano(v); if (!v.oficina71?.bus) break;
      for (const [id, cap] of antes) { const g = v.oficina71.bus.gente.find(x => x.id === id); if (g) { expect(g.cap).toBe(cap + 1); viu++; } }
    }
    expect(viu).toBeGreaterThan(1);
  });
  it('a obra: a visita limita o olhar, achar o segredo muda o orçamento, e atrasar desconta', () => {
    let achados = 0, tardes = 0;
    for (const oc of ['marceneiro', 'pedreiro', 'eletricista', 'encanador']) for (let s = 1; s <= 6; s++) {
      let v = gente(oc, s); const x0 = v.oficina71!.obra!, d = obra71(x0.id)!; expect(d.of).toBe(oc);
      expect(pode(v, { acao: 'preco', n: 1 })).toBe(false);
      for (let n = 0; n < x0.olha; n++) v = agir(v, { acao: 'olhar', n }); expect(pode(v, { acao: 'olhar', n: 3 })).toBe(false);
      const x = v.oficina71!.obra!, tem = precos71(v, x).some(p => p.n === 3); expect(tem).toBe(achou71(x)); if (tem) achados++;
      v = agir(v, { acao: 'preco', n: tem ? 3 : 0 });
      const p1 = passoObra71(v, v.oficina71!)!; for (const y of p1.ops) if (y.e.d) expect(y.ef.toLowerCase(), y.rotulo).toContain(y.e.d >= 43 ? 'dura muito' : y.e.d >= 30 ? 'deve durar' : y.e.d >= 20 ? 'pode voltar' : 'volta logo'); if (tem) expect(p1.ops.every(o => !(o.e.k && o.e.k < 0))).toBe(true);
      v = agir(v, { acao: 'obra', n: p1.ops[0].i }); const conta = v.financas.conta; const p2 = passoObra71(v, v.oficina71!)!;
      const gasta = p2.ops[0].e.k ?? 0; v = agir(v, { acao: 'obra', n: p2.ops[0].i });
      const fim = v.oficina71!.obra!; expect(fim.et).toBe('fim'); if (gasta >= 0) expect(v.financas.conta).toBeGreaterThan(conta);
      const z = prazoObra71(fim); expect(!!fim.tarde).toBe(z.gastos > z.prometidos); if (fim.tarde) tardes++;
      expect(v.oficina71!.voltas.length).toBe(1);
    }
    expect(achados).toBeGreaterThan(4); expect(tardes).toBeGreaterThan(0);
  });
  it('o que ficou no meio se resolve sozinho, e trocar de ofício encerra', () => {
    for (const oc of ['motorista_caminhao', 'pedreiro']) {
      let v = gente(oc, 3); v = agir(v, oc === 'pedreiro' ? { acao: 'olhar', n: 0 } : { acao: 'andar', n: 0 }); if (oc === 'pedreiro') v = agir(v, { acao: 'preco', n: 1 });
      const id = (v.oficina71!.via ?? v.oficina71!.obra)!.id; v = ano(v); if (v.oficina71) expect(v.oficina71.livro.some(x => x.id === id)).toBe(true);
      const w = gente(oc, 4); w.trabalho.atual = undefined as never; expect(ano(w).oficina71).toBeUndefined();
    }
  });
  it('quem joga sozinho nunca recebe uma opção impossível', () => {
    for (const oc of Object.keys(TRILHA)) { let v = gente(oc, 9, true); const r = criarRng(4); for (let k = 0; k < 4 && v.oficina71; k++) { for (let g = 0; g < 40; g++) { const p = proximo71(v, r, false); if (!p) break; v = agir(v, p.op); } v = ano(v); } }
  });
});

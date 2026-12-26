/** VIDA 71 · o trabalho que dura (carteira, projeto, dinheiro dos outros, fiscalização, processo, pesquisa): carreira de 20 anos por ofício. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar71';
import { adulto, comParceiro } from './cenarios';
import { disponibilidade, executar } from '../acoes';
import { criarRng } from '../rng';
import type { Vida } from '../tipos';
import { ocupacao } from '../dados/ocupacoes';
import { ocupacaoAindaNaoExiste } from '../eras/base/profissoes';
import { contratar } from '../sistemas/trabalho';
import { OFICIOS_LONGOS71, portaEscritorio71 } from '../sistemas/portas71';
import { rodarGanchosAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { passarA71 } from '../sistemas/legado71';
import { podeTentar } from '../plausibilidade';
import { carregarMundo } from '../mundo/carregar';
import { agora71, estado71, fimDoLivro71, melhor71, mesa71, mesaAberta71, ofertas71, rotulo71, texto71, type OpEscritorio71 } from '../v71/escritorio71';
import { PACOTES71 } from '../v71/dados/escritorio71/pacotes';

type Sem<T> = T extends OpEscritorio71 ? Omit<T, 'o'> : never;
const acao = (x: Sem<OpEscritorio71>) => ({ tipo: 'personalizar', op: { o: 'escritorio71', ...x } } as never);
const base = adulto(30, { semente: 7, genero: 'feminino', municipioId: 'sao-paulo-sp', ano: 1960 });
const em = (oc: string, id = 'x', de = base): Vida => { const v = structuredClone(de); v.id = `esc_${oc}_${id}`; v.trabalho.atual = undefined; contratar(v, criarRng(1), ocupacao(oc), 'oportunidade'); v.financas.conta = 50000; delete v.escritorio71; return v; };
const sujo = (t: string) => /[{}[\]|]|undefined|NaN|\s[.,;]|\.\.(?!\.)|—/.test(t) || !t;
/** Vinte anos: um passo por ano, e a mesa quando abre. Devolve o que se leu. */
function carreira(oc: string, id: string, anos = 20, bem = true, de = base) {
  let v = em(oc, id, de); const lidos: string[] = [], decisoes: string[] = []; let vazios = 0, ganhou = 0;
  const faz = (a: never, o: string) => { expect(podeTentar(disponibilidade(v, a)), `${oc}: ${o}`).toBe(true); const antes = v.financas.conta; v = executar(v, a).vida; ganhou += v.financas.conta - antes; };
  for (let y = 0; y < anos; y++) {
    let houve = false; v.financas.conta = Math.max(v.financas.conta, 50000);
    const ru = PACOTES71.find(p => p.ocupacoes.includes(oc))!.rumos;
    if (y === 2 && ru.length && disponibilidade(v, acao({ acao: 'rumo', id: ru[id.length % ru.length].id })).grau === 'permitido') faz(acao({ acao: 'rumo', id: ru[id.length % ru.length].id }), 'rumo');
    const of = ofertas71(v); if (of.length) { const o = of[0]; const s = estado71(v)!; lidos.push(texto71(v, s, o.c, o.a.abre)); faz(acao({ acao: 'pegar', id: o.a.id }), o.a.id); houve = true; }
    const x = agora71(v); if (x?.passo && x.t) {
      houve = true; const { s, p, t, passo } = x; lidos.push(texto71(v, s, t, passo.x)); decisoes.push(`${x.a!.id}${t.k}`);
      for (const o of passo.ops) { lidos.push(texto71(v, s, t, o[0])); for (const y of [o[3], o[4] ?? o[3], rotulo71(v, p, o, 'Ana')]) expect(sujo(texto71(v, s, t, y)), texto71(v, s, t, y)).toBe(false); }
      const n = passo.ops.map((o, k) => ({ k, n: o[1] * o[2] })).sort((a, b) => (bem ? b.n - a.n : a.n - b.n))[0].k;
      faz(acao({ acao: 'passo', op: n }), `${x.a!.id} ${t.k} ${n}`); lidos.push(estado71(v)!.ult!);
    }
    if (mesaAberta71(v)) { houve = true; const m = mesa71(v, estado71(v)!)!; for (const c of m.cartas) lidos.push(`${c.t} ${c.x}`); const b = melhor71(m); expect(b.nota, m.t).toBeGreaterThan(0); faz(acao({ acao: 'mesa', resp: b.resp }), 'mesa'); }
    if (!houve) vazios++;
    v = structuredClone(v); v.t += 12; rodarGanchosAntesDoAno43(v, criarRng(y));
    if (!v.trabalho.atual) contratar(v, criarRng(1), ocupacao(oc), 'oportunidade');
  }
  return { v, lidos, decisoes, vazios, ganhou };
}
const TODAS = PACOTES71.flatMap(p => p.ocupacoes);

describe('o trabalho que dura', () => {
  it('cada ofício da porta tem o seu pacote, e só um', () => { expect([...OFICIOS_LONGOS71].sort()).toEqual([...TODAS].sort()); });

  it('vinte anos: quase nenhum ano vazio, texto que não se repete e dinheiro na escala do salário', () => {
    for (const oc of TODAS) {
      if (oc === 'jovem_aprendiz' || oc === 'estagio_adm') continue;
      const c = carreira(oc, 'vinte'), dist = new Set(c.lidos).size / c.lidos.length, folha = c.v.trabalho.atual!.salario * 240;
      console.log(oc, 'vazios', c.vazios, 'lidos', c.lidos.length, 'distintos', dist.toFixed(2), 'extra', (c.ganhou / folha).toFixed(3), 'save', JSON.stringify(c.v.escritorio71).length);
      expect(c.vazios, oc).toBeLessThanOrEqual(4); expect(dist, oc).toBeGreaterThanOrEqual(0.85); expect(c.ganhou / folha, oc).toBeLessThan(0.3);
      for (const t of c.lidos) expect(sujo(t), `${oc}: ${t}`).toBe(false);
      for (const l of c.v.escritorio71!.livro) { const f = fimDoLivro71(c.v, c.v.escritorio71!, l)!; expect(sujo(f.texto) || sujo(f.nome) || /\{/.test(f.nome), `${l.id}: ${f.nome} ${f.texto}`).toBe(false); }
      for (const b of c.v.biografia.filter(x => x.chave?.startsWith('esc71_'))) expect(/[{}|]/.test(b.texto), b.texto).toBe(false);
      expect(JSON.stringify(c.v.escritorio71).length, oc).toBeLessThan(9000);
    }
  }, 180000);

  it('oito vidas recebem histórias diferentes', () => {
    for (const p of PACOTES71) { const oc = p.ocupacoes[p.ocupacoes.length - 1], h = Array.from({ length: 8 }, (_, k) => carreira(oc, 'v'.repeat(k + 1), 8).decisoes.join()); expect(new Set(h).size, p.id).toBeGreaterThanOrEqual(7); }
  }, 180000);

  it('todo trabalho escrito fecha por todos os caminhos, sem sobra de molde no texto', () => {
    const v0 = em(TODAS[0]);
    for (const p of PACOTES71) for (const a of p.arcos) {
      expect(a.curto, a.id).not.toMatch(/\{/);
      const g = Object.fromEntries(['a', 'b', 'c', 'p', 'r', 'n', 'x'].map((k, i) => [k, { nome: `Nome${k.toUpperCase()}`, sobrenome: 'Silva', genero: i % 2 ? 'feminino' as const : 'masculino' as const, idade: 40 }]));
      const marcas = a.passos.flatMap(q => q.ops.map(o => o[6]).filter((m): m is string => !!m)), s = { pk: p.id } as never;
      const usa = JSON.stringify(a); for (const m of usa.matchAll(/\[(\w+)\?/g)) expect(marcas, `${a.id}: ${m[1]}`).toContain(m[1]);
      for (const f of a.fins) if (typeof f[0] === 'string') expect(marcas, a.id).toContain(f[0]);
      expect(typeof a.fins[a.fins.length - 1][0], a.id).toBe('number');
      for (const m of [[], marcas]) for (const t of [a.nome, a.curto, a.abre, ...a.passos.flatMap(q => [q.t, q.x, ...q.ops.flatMap(o => [o[0], o[3], o[4] ?? 'x'])]), ...a.fins.map(f => f[1])]) expect(sujo(texto71(v0, s, { g, m }, t)), `${a.id}: ${t}`).toBe(false);
      for (const q of a.passos) for (const o of q.ops) if (o[2] < 1) expect(o[4], `${a.id}: ${o[0]}`).toBeTruthy();
      // O melhor fim por andamento é alcançável.
      const max = a.passos.reduce((n, q) => n + Math.max(...q.ops.map(o => o[1])), 0); for (const f of a.fins) if (typeof f[0] === 'number') expect(max, a.id).toBeGreaterThanOrEqual(f[0]);
    }
    const ids = PACOTES71.flatMap(p => p.arcos.map(a => a.id)); expect(new Set(ids).size).toBe(ids.length);
  });

  it('recarregar não muda o resultado, e o ano sem resposta anda sozinho sem castigo', () => {
    let v = em('corretor_imoveis'); v = executar(v, acao({ acao: 'pegar', id: ofertas71(v)[0].a.id })).vida;
    const a = executar(structuredClone(v), acao({ acao: 'passo', op: 1 })).vida, b = executar(structuredClone(v), acao({ acao: 'passo', op: 1 })).vida;
    expect(a.escritorio71).toEqual(b.escritorio71);
    const conta = v.financas.conta; for (let k = 0; k < 6; k++) { v = structuredClone(v); v.t += 12; rodarGanchosAntesDoAno43(v, criarRng(k)); }
    expect(v.escritorio71!.trab).toBeUndefined(); expect(v.escritorio71!.livro).toHaveLength(1); expect(v.financas.conta).toBeGreaterThanOrEqual(conta - v.trabalho.atual!.salario);
  });

  it('prisão, outro emprego e morte fecham o trabalho com texto; save antigo abre', () => {
    let v = em('corretor_imoveis'); expect(v.escritorio71).toBeUndefined(); expect(portaEscritorio71(v)).toBe(true); expect(ofertas71(v).length).toBe(2);
    v = executar(v, acao({ acao: 'pegar', id: ofertas71(v)[0].a.id })).vida;
    const troca = structuredClone(v); troca.trabalho.atual = undefined; contratar(troca, criarRng(2), ocupacao('vendedor'), 'curriculo'); troca.t += 12; rodarGanchosAntesDoAno43(troca, criarRng(1));
    expect(troca.escritorio71!.trab).toBeUndefined(); expect(troca.escritorio71!.livro[0].fim).toBe(-1); expect(troca.biografia.some(e => /outra pessoa terminou/.test(e.texto))).toBe(true); expect(agora71(troca)).toBeUndefined();
    const morto = structuredClone(v); passarA71(morto, v, 'x', 'Ana', v.t); expect(morto.escritorio71).toBeUndefined();
  });

  it('época e país: em 1932 e fora do Brasil o trabalho também chega', async () => {
    await carregarMundo();
    for (const [mun, ano] of [['sao-paulo-sp', 1902], ['pt-lisboa', 1985], ['jp-toquio', 1990]] as const) {
      let de: Vida; try { de = adulto(30, { semente: 5, municipioId: mun, ano }); } catch { continue; }
      for (const oc of TODAS) { const v = em(oc, mun, de); if (ocupacaoAindaNaoExiste(v, oc) || !v.trabalho.atual) continue; const c = carreira(oc, mun, 6, true, de); expect(c.vazios, `${oc} ${mun}`).toBeLessThanOrEqual(2); }
    }
  }, 180000);

  it('dois colegas com o mesmo nome: um deles aparece com o sobrenome', () => {
    const v = em('assistente_adm', 'xara'), m = (papel: string, nome: string) => ({ id: papel, papel, nome, genero: 'feminino', desde: 0 });
    v.vp44 = { ...v.vp44, ofi: { chave: `ofi_${v.trabalho.atual!.tInicio}_x`, colegas: [m('chefe', 'Rita Lima'), m('parceiro', 'Camila Souza'), m('rival', 'Marta Reis'), m('novato', 'Camila Rocha')] } } as never;
    const nomes = mesa71(v, estado71(v)!)!.cartas[0].ops.map(o => o.r); expect(new Set(nomes).size).toBe(3); expect(nomes).toContain('Camila'); expect(nomes).toContain('Camila Rocha');
  });

  it('quem mora com alguém recebe a história de casa', () => {
    const de = structuredClone(base); comParceiro(de, { estagio: 'casamento', idade: 31 });
    const c = PACOTES71.flatMap(p => p.arcos.filter(a => a.vida)); expect(c.length).toBeGreaterThan(0);
    const v = em('representante', 'casa', de); const vistos = new Set<string>(); for (let k = 0; k < 40; k++) { v.id = `casa${k}`; for (const o of ofertas71(v)) if (o.a.vida) { vistos.add(o.a.id); expect(v.pessoas[o.x!]).toBeTruthy(); } }
    expect(vistos.size).toBeGreaterThan(0);
  });
});

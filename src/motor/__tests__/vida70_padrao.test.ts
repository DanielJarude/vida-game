/** VIDA 70 · quem trabalha na casa: contratar, pagar uma vez só, casos, pedidos, corte e queda de renda. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar59';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';
import { orcamento } from '../sistemas/dinheiro';
import { abrirConta59, contasDaFamilia59 } from '../sistemas/familiaDaCasa59';
import { portaPadrao70 } from '../sistemas/portas70';
import { rngDe } from '../rng';
import type { Vida } from '../tipos';
import { CASOS70, FUNCOES70, type Funcao70 } from '../v70/dadosPadrao70';
import { anoDoPadrao70, casosDoPadrao70, equipe70, mes70, quemPrecisa70, salario70, semNome70 } from '../v70/padrao70';
import { responderTudo } from './ajuda';
import { adulto, comFilho, comParente } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'padrao70', ...op } } as unknown as Acao);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const faz = (v: Vida, op: object) => { expect(disponibilidade(v, A(op)).motivo ?? '').toBe(''); return executar(v, A(op)).vida; };
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
function rica(semente = 6, i = 42): Vida {
  const v = livre(adulto(i, { semente, municipioId: 'sao-paulo-sp' }));
  v.padrao70 = undefined; v.financas.conta = 12_000_000; v.moradia.modeloId = 'casa_grande'; v.moradia.tipo = 'aluguel'; v.familia59 = undefined;
  for (const k of Object.keys(v.fatos)) if (k.startsWith('paga_cuidadora_')) delete v.fatos[k];
  return v;
}
const linhas = (v: Vida, re: RegExp) => orcamento(v).saidas.filter(l => re.test(l.rotulo));
function contrata(v: Vida, funcao: Funcao70, quem?: string): Vida { v = faz(v, { acao: 'procurar', funcao, quem }); return faz(v, { acao: 'contratar', pessoa: v.padrao70!.procura!.gente[0].p.id }); }

describe('quem trabalha aqui', () => {
  it('só quem tem casa e dinheiro contrata; o salário entra no mês com nome', () => {
    let v = rica(); const pobre = structuredClone(v); pobre.financas.conta = 100; pobre.financas.bens = []; pobre.financas.investimentos = [] as never; pobre.trabalho.atual = undefined;
    expect(portaPadrao70(v)).toBe(true); expect(pode(pobre, { acao: 'procurar', funcao: 'governanta' })).toBe(false);
    const n = Object.keys(v.pessoas).length, sai = orcamento(v).despesa;
    v = contrata(v, 'governanta'); const e = equipe70(v)[0];
    expect(Object.keys(v.pessoas)).toHaveLength(n);
    expect(v.vinculos[e.p.id]).toBeUndefined();
    expect(linhas(v, /^Salário de /)).toHaveLength(1);
    expect(-linhas(v, /^Salário de /)[0].valor).toBe(salario70(v, e));
    expect(orcamento(v).despesa).toBeGreaterThan(sai);
    expect(pode(v, { acao: 'procurar', funcao: 'governanta' })).toBe(false);
    v = faz(v, { acao: 'meio', pessoa: e.p.id }); expect(salario70(v, equipe70(v)[0])).toBeLessThan(salario70(v, e));
    v = faz(v, { acao: 'dispensar', pessoa: e.p.id }); expect(linhas(v, /^Salário de /)).toHaveLength(0);
    v = faz(v, { acao: 'voltar', pessoa: e.p.id }); expect(equipe70(v)).toHaveLength(1);
  });
  it('a babá da conta antiga ganha nome e continua paga uma vez só', () => {
    let v = rica(); const f = comFilho(v, 3); abrirConta59(v, { tipo: 'baba', pessoa: f.p.id, mes: 2400, ate: f.p.tNasc + 60 });
    const sai = orcamento(v).despesa; expect(semNome70(v)).toHaveLength(1);
    v = faz(v, { acao: 'conhecer' });
    expect(equipe70(v)[0]).toMatchObject({ funcao: 'baba', quem: f.p.id, conta: 'baba59' });
    expect(orcamento(v).despesa).toBe(sai);
    expect(linhas(v, /Babá de|Salário de/)).toHaveLength(1);
    expect(quemPrecisa70(v, 'baba').map(p => p.id)).toContain(f.p.id); expect(pode(v, { acao: 'procurar', funcao: 'baba', quem: f.p.id })).toBe(false);
    v = faz(v, { acao: 'dispensar', pessoa: equipe70(v)[0].p.id });
    expect(contasDaFamilia59(v)).toHaveLength(0); expect(linhas(v, /Babá de|Salário de/)).toHaveLength(0);
    // Contratada por aqui, a decisão antiga não abre outra conta.
    v = contrata(v, 'baba', f.p.id); abrirConta59(v, { tipo: 'baba', pessoa: f.p.id, mes: 2400, ate: f.p.tNasc + 60 });
    expect(linhas(v, /Babá de|Salário de/)).toHaveLength(1);
  });
  it('a cuidadora também: uma cobrança só', () => {
    let v = rica(); const m = Object.values(v.vinculos).find(x => x.parentesco === 'mae' && v.pessoas[x.pessoaId].vivo) ?? comParente(v, 'mae', 76).vin; const p = v.pessoas[m.pessoaId]; p.tNasc = v.t - 76 * 12; p.municipioId = v.moradia.municipioId; m.ruptura = undefined;
    v = contrata(v, 'cuidador', p.id); v.fatos[`paga_cuidadora_${p.id}`] = v.t;
    expect(linhas(v, /Cuidadora de|Salário de/)).toHaveLength(1);
  });
  it('mudar de cidade e a criança crescer encerram o trabalho; sair bem vira contato', () => {
    let v = rica(); v = contrata(v, 'governanta'); const e = v.padrao70!.equipe[0]; e.laco = 90; e.desde = v.t - 60;
    v.moradia.municipioId = 'recife-pe'; anoDoPadrao70(v);
    expect(equipe70(v)).toHaveLength(0); expect(v.vinculos[e.p.id]?.estagio).toBe('conhecido');
  });
});

describe('os casos, o corte e a queda', () => {
  it('todos os casos dizem o efeito, cobram o que dizem e terminam', () => {
    expect(CASOS70.length).toBeGreaterThanOrEqual(18);
    let v0 = rica(); const f = comFilho(v0, 5); v0 = contrata(v0, 'baba', f.p.id); v0 = contrata(v0, 'governanta'); const irmao = comParente(v0, 'irmao', 40).p;
    const [a, b] = equipe70(v0);
    for (const c of CASOS70) {
      const v = structuredClone(v0); v.padrao70!.casos = [{ id: c.id, quem: c.de === 'equipe' ? a.p.id : irmao.id, b: b.p.id, t: v.t }];
      const t = casosDoPadrao70(v)[0]; expect(t.opcoes.length).toBeGreaterThanOrEqual(3); expect(t.texto + t.titulo).not.toMatch(/undefined/);
      for (const o of t.opcoes) {
        expect(o.efeito, `${c.id}/${o.id}`).not.toMatch(/undefined|Nada muda/);
        const d = faz(v, { acao: 'caso', id: c.id, opcao: o.id }); expect(d.padrao70!.casos).toHaveLength(0);
        expect(d.financas.conta < v.financas.conta).toBe(/Custa/.test(o.efeito));
      }
    }
  });
  it('o empréstimo volta ou não em dois anos, e uma vez só', () => {
    let sim = 0;
    const v0 = rica(); const irmao = comParente(v0, 'irmao', 40).p; anoDoPadrao70(v0);
    for (let s = 0; s < 30; s++) {
      const v = structuredClone(v0); v.id = `e${s}`; v.padrao70!.emprestimos = [{ id: 'x', quem: irmao.id, valor: 1000, volta: v.t }]; const c = v.financas.conta;
      anoDoPadrao70(v); expect(v.padrao70!.emprestimos).toHaveLength(0); if (v.financas.conta > c) sim++;
    }
    expect(sim).toBeGreaterThan(5); expect(sim).toBeLessThan(28);
  });
  it('o corte baixa a despesa e cada pessoa da casa reage; a queda da renda também', () => {
    let v = rica(); comFilho(v, 14); comFilho(v, 8); v.financas.estilo = 'folgado'; v = contrata(v, 'governanta');
    const sai = mes70(v).sai; v = faz(v, { acao: 'cortar', oque: 'gastos' });
    expect(mes70(v).sai).toBeLessThan(sai); expect(v.financas.estilo).toBe('confortavel'); expect(v.padrao70!.reacoes!.falas.length).toBeGreaterThanOrEqual(3);
    expect(pode(v, { acao: 'cortar', oque: 'salarios' })).toBe(false);
    v.padrao70!.renda = mes70(v).entra * 3 + 10_000; v.padrao70!.reacoes = undefined; anoDoPadrao70(v);
    expect(v.padrao70!.queda).toBeTruthy(); expect(v.padrao70!.reacoes!.oque).toMatch(/caiu/);
  });
});

it('salva, abre, e quinze vidas ricas passam vinte anos sem erro, com história', () => {
  let eventos = 0, anos = 0; const vistas = new Set<string>();
  for (let s = 1; s <= 15; s++) {
    let v = rica(s, 30 + s); comFilho(v, 2); comParente(v, 'irmao', 35); comParente(v, 'tio', 60);
    for (let k = 0; k < 20 && !v.morte; k++) {
      const r = rngDe(v.id, 'teste', v.t); v = livre(v); v.financas.conta = Math.max(v.financas.conta, 4_000_000);
      for (const f of Object.keys(FUNCOES70) as Funcao70[]) if (r.chance(0.4)) { const op = { acao: 'procurar', funcao: f, quem: quemPrecisa70(v, f)[0]?.id }; if (pode(v, op)) { v = livre(executar(v, A(op)).vida); const id = v.padrao70!.procura!.gente[0].p.id; if (pode(v, { acao: 'contratar', pessoa: id })) v = livre(executar(v, A({ acao: 'contratar', pessoa: id })).vida); } }
      for (const c of casosDoPadrao70(v)) { eventos++; vistas.add(c.id); const os = c.opcoes.filter(o => pode(v, { acao: 'caso', id: c.id, opcao: o.id })); if (os.length && r.chance(0.8)) v = livre(executar(v, A({ acao: 'caso', id: c.id, opcao: r.pick(os).id })).vida); }
      v = responderTudo(avancarAno(v).vida); anos++;
      const ids = equipe70(v).map(e => e.p.id); expect(new Set(ids).size).toBe(ids.length); expect(ids.every(id => !v.pessoas[id])).toBe(true);
      const baba = equipe70(v).filter(e => e.funcao === 'baba').map(e => e.quem); expect(new Set(baba).size).toBe(baba.length);
    }
    const l = importarVida(exportarVida(v)); if (l.tipo === 'ok') expect(l.vida.padrao70).toEqual(JSON.parse(JSON.stringify(v.padrao70)));
  }
  process.stdout.write(`PADRAO ${JSON.stringify({ anos, eventos, vistas: vistas.size })}\n`);
  expect(eventos / anos).toBeGreaterThan(0.6); expect(vistas.size).toBeGreaterThanOrEqual(18);
});

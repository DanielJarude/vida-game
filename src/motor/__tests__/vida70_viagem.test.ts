/** VIDA 70 · a grande viagem: as rotas, o que impede, a caixa, o ano fora, o fim, e o que a casa não pode supor. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import { conteudoPorId, preparar } from '../conteudo/motor';
import { CATALOGO } from '../conteudo/catalogo';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';
import { orcamento } from '../sistemas/dinheiro';
import { naEstrada70 } from '../sistemas/estrada70';
import { portaViagem70 } from '../sistemas/portas70';
import { capitalDoPais, paisDaCidade } from '../dados/lugares';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { criarRng, rngDe } from '../rng';
import type { Vida } from '../tipos';
import { IMPREVISTOS70, ROTAS70 } from '../v70/dadosViagem70';
import { casas70, companhia70, cuidadores70, ficar70, impede70, passo70, porParada70, rotas70, trabalhos70, verbas70, type OpViagem70 } from '../v70/viagem70';
import { responderTudo } from './ajuda';
import { vincular } from '../pessoas';
import { adulto, comFilho, comParceiro, pessoaNova } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'viagem70', ...op } } as unknown as Acao);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const faz = (v: Vida, op: object) => { expect(disponibilidade(v, A(op)).motivo ?? '').toBe(''); return livre(executar(v, A(op)).vida); };
const comAmigo = (v: Vida) => { const p = pessoaNova(v, 30, 'feminino'); vincular(v, p, { origem: 'escola', proximidade: 75, estagio: 'amigo_proximo' } as never); return p; };
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
function base(i = 32, semente = 5): Vida {
  const v = livre(adulto(i, { semente, municipioId: 'sao-paulo-sp' }));
  v.viagem70 = undefined; v.processos = []; v.financas.conta = 400_000; v.financas.negativado = false; v.financas.dividas = []; v.moradia.atraso = undefined; v.corpo.saude = 85;
  v.educacao.matricula = undefined; v.trabalho.pausa = undefined; v.caminhos.negocio = undefined; v.justica = undefined;
  if (!v.trabalho.atual) contratar(v, criarRng(2), ocupacao('vendedor'), 'indicacao' as never);
  if (v.trabalho.atual && !['clt', 'servidor'].includes(v.trabalho.atual.contrato)) v.trabalho.atual.contrato = 'clt';
  return v;
}
function plano(v: Vida, quem: string[] = [], mais: object = {}): OpViagem70 {
  const casa = casas70(v, quem).find(c => !c.nao)!.id;
  return { o: 'viagem70', acao: 'partir', rota: rotas70(v).find(r => !r.nao)!.r.id, quem, casa, comQuem: casa === 'deixar' ? cuidadores70(v, quem)[0]?.id : undefined, trabalho: trabalhos70(v).find(t => !t.nao)!.id, verba: verbas70(v, quem)[1].valor, ...mais } as OpViagem70;
}
function andarTudo(v: Vida, r = rngDe(v.id, 't', v.t)): Vida {
  for (let k = 0; k < 14; k++) { const p = passo70(v); if (!p) break; const ok = p.opcoes.map((o, i) => (o.nao ? -1 : i)).filter(i => i >= 0); expect(ok.length, p.chave).toBeGreaterThan(0); v = faz(v, { acao: p.imprevisto ? 'imprevisto' : 'etapa', opcao: r.pick(ok) }); }
  return v;
}

describe('os dados', () => {
  it('cinco paradas por rota, mais de quarenta escolhas, e sempre uma que cabe no bolso', () => {
    expect(ROTAS70.flatMap(r => r.etapas.flatMap(e => e.ops)).length).toBeGreaterThanOrEqual(100);
    for (const r of ROTAS70) { expect(r.etapas).toHaveLength(5); for (const e of r.etapas) { expect(e.ops.length).toBeGreaterThanOrEqual(2); expect(Math.min(...e.ops.map(o => o.e.custo ?? 0)), `${r.id}/${e.nome}`).toBeLessThanOrEqual(1400); for (const o of e.ops) expect(/\{G\}/.test(o.conto), `${e.nome}: ${o.rotulo}`).toBe(!!o.gente); } }
    for (const i of IMPREVISTOS70) for (const o of i.ops({ veiculo: 'van', lugar: 'X', A: 'Ana' })) expect(o.conto).not.toMatch(/undefined|\{G\}/);
    for (const regiao of ['america_sul', 'america_norte', 'america_central_caribe', 'europa', 'africa', 'asia', 'oceania']) expect(ROTAS70.some(r => r.regiao.includes(regiao) && r.desde <= 2020), regiao).toBe(true);
  });
  it('a rota respeita a época, o país fechado e o visto', () => {
    const v = base(), ids = (x: Vida) => rotas70(x).map(r => r.r.id);
    expect(ids(v)).toContain('andes');
    const eua = base(); eua.moradia.municipioId = capitalDoPais('PT')!.id; expect(ids(eua)).toContain('mediterraneo');
    const antes = structuredClone(v); antes.t = 1950 * 12; expect(ids(antes)).toEqual([]);
    const pandemia = structuredClone(v); pandemia.t = 2020 * 12 + 6; expect(rotas70(pandemia).filter(r => r.r.etapas.some(e => e.pais !== 'BR')).every(r => !!r.nao)).toBe(true);
  });
});

describe('o que impede', () => {
  it('a cadeia, a condicional, o mandato, a farda, a gravidez, a dívida, o curso e a criança sem ninguém', () => {
    const v = base(); expect(impede70(v)).toEqual([]); expect(portaViagem70(v)).toBe(true);
    const com = (f: (x: Vida) => void) => { const x = structuredClone(v); f(x); return impede70(x).length; };
    expect(com(x => { x.justica = { prisao: { regime: 'fechado' } } as never; })).toBeGreaterThan(0);
    expect(com(x => { x.justica = { processo: {} } as never; })).toBeGreaterThan(0);
    expect(com(x => { x.caminhos.politica = { mandato: { cargo: 'vereador' } } as never; })).toBeGreaterThan(0);
    expect(com(x => { x.trabalho.atual!.contrato = 'militar'; })).toBeGreaterThan(0);
    expect(com(x => { x.processos.push({ tipo: 'gestacao', id: 'g', tConcepcao: x.t, tParto: x.t + 6, gestanteId: 'eu', descoberta: true, planejada: true }); })).toBeGreaterThan(0);
    expect(com(x => { x.financas.negativado = true; })).toBeGreaterThan(0);
    expect(com(x => { x.moradia.atraso = 2; })).toBeGreaterThan(0);
    const f = comFilho(v, 7); expect(impede70(v).join()).toMatch(/ir junto/); expect(impede70(v, [f.p.id])).toEqual([]);
    const bebe = comFilho(v, 1); expect(companhia70(v).find(c => c.p.id === bebe.p.id)?.nao).toBeTruthy();
  });
  it('licença só para quem tem casa; com gente morando lá, a casa não se entrega', () => {
    const v = base(); v.trabalho.atual!.contrato = 'clt'; v.trabalho.atual!.tInicio = v.t - 12; expect(trabalhos70(v).find(t => t.id === 'licenca')!.nao).toBeTruthy();
    v.trabalho.atual!.tInicio = v.t - 80; expect(trabalhos70(v).find(t => t.id === 'licenca')!.nao).toBeUndefined();
    v.moradia.tipo = 'aluguel'; v.moradia.aluguel = 1500; const par = comParceiro(v, { estagio: 'morando_junto' });
    if (casas70(v, []).some(c => c.id === 'entregar')) { expect(casas70(v, []).find(c => c.id === 'entregar')!.nao).toBeTruthy(); expect(casas70(v, [par.p.id]).find(c => c.id === 'entregar')!.nao).toBeUndefined(); }
  });
});

describe('a estrada', () => {
  it('o dinheiro sai da conta, as paradas gastam a caixa, o ano passa e a volta devolve tudo', () => {
    let v = base(); v.moradia.tipo = 'aluguel'; v.moradia.aluguel = 1500; v.trabalho.atual!.contrato = 'clt'; v.trabalho.atual!.tInicio = v.t - 90; const oc = v.trabalho.atual!.ocupacaoId;
    const casa = casas70(v, []).find(c => c.id === 'entregar' && !c.nao) ? 'entregar' : 'manter', op = plano(v, [], { trabalho: 'licenca', casa }), conta = v.financas.conta;
    v = faz(v, op); const a = v.viagem70!.atual!;
    expect(conta - v.financas.conta).toBeGreaterThanOrEqual(a.caixa); expect(v.trabalho.atual).toBeUndefined(); expect(naEstrada70(v)).toBe(true);
    // Em casa, o que é de casa espera.
    expect(podeTentar(disponibilidade(v, { tipo: 'mudar_cidade', municipioId: 'recife-pe' } as Acao))).toBe(false);
    expect(orcamento(v).saidas.some(l => /Mercado|Lazer/.test(l.rotulo))).toBe(false);
    expect(orcamento(v).saidas.some(l => /Aluguel da casa/.test(l.rotulo))).toBe(casa === 'manter');
    const temas = new Set(CATALOGO.filter(c => !!preparar(c, v, criarRng(3))).map(c => c.tema)); for (const t of temas) expect(['perda', 'morte', 'nascimento']).toContain(t);
    const p = passo70(v)!, caixa = a.caixa; v = faz(v, { acao: 'etapa', opcao: 0 });
    expect(v.viagem70!.atual!.caixa).toBeLessThanOrEqual(Math.max(0, caixa + 6000 * 2 - porParada70(v, []))); expect(p.titulo).toMatch(/,/);
    const antes = v.viagem70!.atual!.caixa; v = faz(v, { acao: 'reforco' }); expect(v.viagem70!.atual!.caixa).toBeGreaterThan(antes);
    expect(pode(v, { acao: 'voltar' })).toBe(false);
    v = andarTudo(v); const t = v.t; v = livre(avancarAno(v).vida);
    expect(v.t).toBe(t + 12); expect(v.viagem70!.atual!.chegou).toBe(true); expect(v.viagens14!.registro!.some(k => k.t === v.t && (k.dias ?? 0) > 300)).toBe(true);
    const c = v.financas.conta, sobra = v.viagem70!.atual!.caixa, gente = v.viagem70!.atual!.gente.map(g => g.p.id);
    v = faz(v, { acao: 'voltar' });
    expect(naEstrada70(v)).toBe(false); expect(v.trabalho.atual?.ocupacaoId).toBe(oc); expect(v.viagem70!.passadas).toHaveLength(1);
    if (casa === 'manter') expect(v.financas.conta).toBe(c + sobra);
    for (const id of gente.slice(-4)) expect(v.vinculos[id]?.estagio).toBe('conhecido');
    expect(pode(v, plano(v))).toBe(false);
  });
  it('sem jogar nada, as paradas se resolvem e a volta também', () => {
    let v = faz(base(40, 9), plano(base(40, 9))); const conta = structuredClone(v);
    v = livre(avancarAno(conta).vida); expect(v.viagem70!.atual!.chegou).toBe(true); expect(v.viagem70!.atual!.etapa).toBe(5);
    v = livre(avancarAno(v).vida); expect(v.viagem70!.atual).toBeUndefined(); expect(v.biografia.some(b => /Voltou da estrada/.test(b.texto))).toBe(true);
  });
  it('mais um ano só com dinheiro; ficar passa pela migração de sempre', () => {
    let v = faz(base(), plano(base())); v = livre(avancarAno(v).vida); const a = v.viagem70!.atual!, outra = rotas70(v).find(r => !r.nao && r.r.id !== a.rota)!.r.id;
    a.caixa = 10; expect(disponibilidade(v, A({ acao: 'mais', rota: outra })).motivo).toMatch(/dinheiro não dá/);
    a.caixa = 300_000; const w = faz(v, { acao: 'mais', rota: outra }); expect(w.viagem70!.atual).toMatchObject({ anos: 2, etapa: 0 }); expect(passo70(w)).toBeTruthy();
    const f = ficar70(v); expect(pode(v, { acao: 'ficar' })).toBe(!f.nao);
    a.rota = 'andes'; v.financas.conta = 3_000_000; (v.eu as { nacionalidades?: string[] }).nacionalidades = ['BR', 'CO'];
    if (pode(v, { acao: 'ficar' })) { const z = faz(v, { acao: 'ficar' }); expect(paisDaCidade(z.moradia.municipioId)).toBe('CO'); expect(z.viagem70!.atual).toBeUndefined(); } else expect(ficar70(v).nao).toBeTruthy();
  });
  it('salva e abre no meio; uma vida antiga não tem viagem', () => {
    const v = faz(base(), plano(base())), l = importarVida(exportarVida(v)); if (l.tipo !== 'ok') throw new Error('não abriu');
    expect(l.vida.viagem70).toEqual(JSON.parse(JSON.stringify(v.viagem70))); expect(naEstrada70(l.vida)).toBe(true);
    const velha = base(); delete velha.viagem70; expect(naEstrada70(velha)).toBe(false); expect(() => avancarAno(velha)).not.toThrow(); void conteudoPorId;
  });
});

it('vinte e quatro vidas viajam de seis em seis anos, com e sem gente, sem erro', () => {
  let viagens = 0, passos = 0, gente = 0; const imp = new Set<string>(), rotas = new Set<string>(), fins: Record<string, number> = {};
  for (let s = 1; s <= 24; s++) {
    let v = base(22 + s, s); const r = rngDe(v.id, 'sim'); if (s % 2) comParceiro(v); if (s % 3 === 0) comFilho(v, 8); comAmigo(v);
    for (let k = 0; k < 12 && !v.morte; k++) {
      v = livre(v); v.financas.conta = Math.max(v.financas.conta, 500_000);
      if (v.viagem70?.atual?.chegou) {
        const at = v.viagem70.atual, rs = rotas70(v).filter(q => q.r.id !== at.rota).map(q => ({ acao: 'mais', rota: q.r.id })), ops = [{ acao: 'voltar' }, { acao: 'ficar' }, ...rs].filter(o => pode(v, o)), o = r.pick(ops);
        fins[o.acao] = (fins[o.acao] ?? 0) + 1; v = faz(v, o);
      }
      const quem = companhia70(v).filter(c => !c.nao && r.chance(0.7)).slice(0, 4).map(c => c.p.id);
      if (!v.viagem70?.atual && rotas70(v).some(q => !q.nao) && !impede70(v, quem).length) { const op = plano(v, quem, { rota: r.pick(rotas70(v).filter(q => !q.nao)).r.id }); if (pode(v, op)) { v = faz(v, op); viagens++; rotas.add(v.viagem70!.atual!.rota); } }
      if (v.viagem70?.atual && r.chance(0.7)) v = andarTudo(v, r);
      v = responderTudo(avancarAno(v).vida);
      const a = v.viagem70?.atual; if (a) { expect(a.caixa).toBeGreaterThanOrEqual(0); passos += a.diario.length; gente += a.gente.length; a.imprevistos.forEach(i => imp.add(i)); expect(a.diario.map(d => d.texto).join()).not.toMatch(/undefined|\{G\}/); }
    }
  }
  process.stdout.write(`VIAGEM ${JSON.stringify({ viagens, passos, gente, imprevistos: imp.size, rotas: rotas.size, fins })}\n`);
  expect(viagens).toBeGreaterThan(24); expect(imp.size).toBeGreaterThanOrEqual(10);
});

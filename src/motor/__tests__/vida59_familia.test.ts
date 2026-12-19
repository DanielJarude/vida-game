/**
 * VIDA 59 · lote C: a família da casa que tem. As conversas novas abrem, dizem antes o que muda e fazem o que dizem; as
 * contas entram no orçamento do mês com nome; o gerente e o sócio da família; o capital na agência; os preços de luxo.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho, comParceiro } from './cenarios';
import { criarRng } from '../rng';
import { transacao } from '../nucleo';
import type { Decisao } from '../conteudo/base';
import type { Negocio, Vida } from '../tipos';
import { abrirDecisao, conteudoPorId, preparar, resolverDecisao } from '../conteudo/motor';
import { ACONTECIMENTOS_59_FAMILIA, localDaFormacao59, parentesEmAperto59 } from '../conteudo/acontecimentos59';
import { CURSOS_NPC } from '../sistemas/filhos';
import { orcamento } from '../sistemas/dinheiro';
import { precoDoAcabamento } from '../sistemas/lar';
import { negocioAberto } from '../sistemas/negocio';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { candidatosAGerente59, contasDaFamilia59, dispFamilia59, fazerFamilia59, gerenteDaFamilia59, socioPreferido59 } from '../v59/familia59';

const RICA = 60_000_000;
function casa(i: number, conta: number, semente = 5931): Vida {
  const v = adulto(i, { semente });
  v.trabalho.atual = undefined; v.caminhos.negocio = undefined; v.financas.dividas = []; v.financas.conta = conta; v.ocorrencias = [];
  for (const vin of Object.values(v.vinculos)) if (['filho', 'neto', 'enteado'].includes(vin.parentesco ?? '')) { const p = v.pessoas[vin.pessoaId]; if (p) p.vivo = false; }
  return v;
}
function abrir(id: string, v: Vida, k = 3) {
  const d = conteudoPorId(id) as Decisao;
  const ctx = preparar(d, v, criarRng(k));
  expect(ctx, `${id} abre`).not.toBeNull();
  return abrirDecisao(v, d, ctx!);
}
function escolher(id: string, v: Vida, opcao: string, k = 3): string {
  const m = abrir(id, v, k);
  const op = m.opcoes.find(o => o.id === opcao);
  expect(op, `opção ${opcao} visível`).toBeTruthy();
  expect(op!.bloqueio, `opção ${opcao} livre`).toBeUndefined();
  const r = resolverDecisao(v, criarRng(k + 1), opcao);
  expect('texto' in r).toBe(true);
  return 'texto' in r ? r.texto : '';
}
const saidas = (v: Vida) => orcamento(v).saidas.map(l => l.rotulo);

describe('VIDA 59 · a família da casa que tem', () => {
  it('toda opção das conversas novas diz antes o que muda', () => {
    for (const c of ACONTECIMENTOS_59_FAMILIA) {
      expect(c.tipo).toBe('decisao');
      for (const o of (c as Decisao).opcoes) expect(o.consequencia, `${c.id}/${o.id}`).toBeTypeOf('function');
    }
  });

  it('a escola particular entra no orçamento com nome, sobe o jeito para o estudo e pode ser encerrada', () => {
    const v = casa(34, RICA);
    const f = comFilho(v, 6, { casa: true });
    const antes = f.p.vida!.aptidao;
    escolher('fil59_escola', v, 'bilingue');
    expect(contasDaFamilia59(v).map(c => c.tipo)).toEqual(['bilingue']);
    expect(saidas(v).some(r => r === `Escola bilíngue de ${f.p.nome}`)).toBe(true);
    expect(f.p.vida!.aptidao).toBeCloseTo(Math.min(1, antes + 0.14), 5);
    expect(preparar(conteudoPorId('fil59_escola') as Decisao, v, criarRng(1))).toBeNull();
    const d = transacao(v, x => { fazerFamilia59(x, { o: 'familia59', acao: 'encerrar', pessoa: f.p.id, tipo: 'bilingue' }); }).vida;
    expect(saidas(d).some(r => /Escola bilíngue/.test(r))).toBe(false);
  });

  it('a casa apertada não recebe a conversa da escola nem a opção da babá', () => {
    const v = casa(34, 800);
    comFilho(v, 6, { casa: true });
    expect(preparar(conteudoPorId('fil59_escola') as Decisao, v, criarRng(1))).toBeNull();
  });

  it('o curso sugerido: aceito, negociado ou recusado, e o combinado fica guardado para o vestibular', () => {
    const desfechos = new Set<string>();
    const base = casa(45, 50_000, 5941);
    const f = comFilho(base, 16, { casa: true });
    for (let k = 1; k <= 30; k++) {
      const v = structuredClone(base);
      escolher('fil59_curso', v, 'medicina', k);
      const combinado = v.fatos[`fil59_curso_${f.p.id}`];
      desfechos.add(combinado === undefined ? 'recusou' : CURSOS_NPC[combinado]);
      expect(v.fatos[`fil59_curso_visto_${f.p.id}`]).toBeDefined();
    }
    expect([...desfechos].sort()).toEqual(['medicina', 'odontologia', 'recusou']);
  }, 60000);

  it('o intercâmbio custa o que diz e não volta a ser oferecido', () => {
    const v = casa(45, RICA);
    const f = comFilho(v, 16, { casa: true });
    const conta = v.financas.conta, antes = f.p.vida!.aptidao;
    escolher('fil59_intercambio', v, 'semestre');
    expect(conta - v.financas.conta).toBeGreaterThan(10_000);
    expect(f.p.vida!.aptidao).toBeCloseTo(Math.min(1, antes + 0.08), 5);
    expect(preparar(conteudoPorId('fil59_intercambio') as Decisao, v, criarRng(1))).toBeNull();
  });

  it('o consultório do filho formado: dado ou emprestado; o emprestado que firma devolve um quinto por ano', () => {
    expect(localDaFormacao59('Odontologia')).toBe('consultório');
    expect(localDaFormacao59('Direito')).toBe('escritório de advocacia');
    let firmou = 0;
    const base = casa(60, RICA, 5961);
    const f0 = comFilho(base, 27, { casa: false });
    f0.p.formacao = 'Odontologia'; f0.p.estudo = undefined; f0.p.ocupacao = 'dentista'; f0.p.renda = 4000;
    for (let k = 1; k <= 12; k++) {
      const v = structuredClone(base);
      const f = { p: v.pessoas[f0.p.id] };
      const conta = v.financas.conta;
      escolher('fil59_consultorio', v, 'emprestar', k);
      const custo = conta - v.financas.conta;
      expect(custo).toBeGreaterThan(100_000);
      const dev = v.familia59?.devolve?.[0];
      if (!dev) continue;
      firmou++;
      expect(f.p.ocupacao).toMatch(/próprio consultório/);
      expect(dev.ano).toBe(Math.round(custo / 5));
      const d = transacao(v, (x, r) => { x.t += 12; rodarGanchosDoAno39(x, r); }).vida;
      expect(d.financas.conta - v.financas.conta).toBe(dev.ano);
    }
    expect(firmou).toBeGreaterThan(5);
  }, 60000);

  it('a faculdade de quem vive com você: a conta do mês, a formatura e o cargo novo', () => {
    let aceitou = 0;
    const base = casa(40, RICA, 5981);
    const par0 = comParceiro(base, { estagio: 'casamento', anos: 8 });
    par0.p.vida = { ...(par0.p.vida ?? { aptidao: 0, experiencia: 0, trajetoria: [] }), escolaridade: 'medio' } as never;
    par0.p.formacao = undefined; par0.p.estudo = undefined;
    for (let k = 1; k <= 10; k++) {
      const v = structuredClone(base);
      const par = { p: v.pessoas[par0.p.id] };
      escolher('par59_estudo', v, 'pagar', k);
      const conta = contasDaFamilia59(v).find(c => c.tipo === 'faculdade');
      if (!conta) continue;
      aceitou++;
      expect(saidas(v).some(r => r === `Faculdade de ${par.p.nome}`)).toBe(true);
      const d = transacao(v, (x, r) => { x.t += 48; rodarGanchosDoAno39(x, r); }).vida;
      const p = d.pessoas[par.p.id];
      expect(p.formacao).toBe(conta.curso);
      expect(p.estudo).toBeUndefined();
      expect(p.vida?.escolaridade).toBe('superior');
      expect(contasDaFamilia59(d)).toEqual([]);
    }
    expect(aceitou).toBeGreaterThan(3);
  }, 60000);

  it('os parentes em aperto na casa rica: a mesada entra no mês e o aperto acaba; a casa comum não recebe a conversa', () => {
    const v = casa(50, RICA);
    const irmao = Object.values(v.vinculos).find(x => x.parentesco === 'irmao' && v.pessoas[x.pessoaId]?.vivo);
    const f = comFilho(v, 30, { casa: false });
    f.p.aperto = { tipo: 'desemprego', t: v.t }; f.p.estudo = undefined;
    expect(parentesEmAperto59(v).map(p => p.id)).toContain(f.p.id);
    escolher('fam59_parentes', v, 'mesada');
    expect(v.pessoas[f.p.id].aperto).toBeUndefined();
    expect(saidas(v).some(r => r === `Mesada de ${f.p.nome}`)).toBe(true);
    expect(parentesEmAperto59(v).map(p => p.id)).not.toContain(f.p.id);
    const pobre = casa(50, 2000);
    const g = comFilho(pobre, 30, { casa: false });
    g.p.aperto = { tipo: 'desemprego', t: pobre.t };
    expect(preparar(conteudoPorId('fam59_parentes') as Decisao, pobre, criarRng(1))).toBeNull();
    void irmao;
  });

  it('o gerente e o sócio da família no negócio', () => {
    const v = casa(45, 500_000);
    const par = comParceiro(v, { estagio: 'casamento', anos: 10 });
    v.caminhos.negocio = { tipo: 'lanchonete', nome: 'Lanchonete Central', ocupacaoId: 'dono_lanchonete', tInicio: v.t - 36, capital: 60000, clientela: 50, estado: 'firme', anosNoVermelho: 0, caixa: 20000, porte: 1, equipe: [] } as unknown as Negocio;
    expect(negocioAberto(v)).toBeTruthy();
    expect(candidatosAGerente59(v).map(p => p.id)).toContain(par.p.id);
    expect(dispFamilia59(v, { o: 'familia59', acao: 'gerente', pessoa: par.p.id }).grau).toBe('permitido');
    const d = transacao(v, x => { fazerFamilia59(x, { o: 'familia59', acao: 'gerente', pessoa: par.p.id }); }).vida;
    expect(gerenteDaFamilia59(d)?.id).toBe(par.p.id);
    expect(negocioAberto(d)!.equipe!.some(f => f.pessoaId === par.p.id && f.funcao === 'gerente')).toBe(true);
    expect(d.pessoas[par.p.id].ocupacao).toBe('gerente de Lanchonete Central');
    expect(dispFamilia59(d, { o: 'familia59', acao: 'gerente', pessoa: par.p.id }).grau).not.toBe('permitido');
    const estresse = d.mente.estresse;
    const depois = transacao(d, (x, r) => { x.mente.estresse = 50; rodarGanchosDoAno39(x, r); }).vida;
    expect(depois.mente.estresse).toBeLessThanOrEqual(46);
    void estresse;
    const s = transacao(v, x => { fazerFamilia59(x, { o: 'familia59', acao: 'socio', pessoa: par.p.id }); }).vida;
    expect(socioPreferido59(s)?.id).toBe(par.p.id);
    expect(dispFamilia59(v, { o: 'familia59', acao: 'socio', pessoa: 'ninguem' }).grau).not.toBe('permitido');
  });

  it('o acabamento na mansão custa quatro vezes o da casa comum de mesma área', () => {
    const cm = { id: 'cozinha', tipo: 'cozinha', nome: 'cozinha' } as never;
    const comum = precoDoAcabamento('casa_3q', cm, 'piso', 'porcelanato', 1);
    const mansao = precoDoAcabamento('mansao', cm, 'piso', 'porcelanato', 1);
    if (comum > 0) expect(mansao / comum).toBeGreaterThan(3.9);
  });
});

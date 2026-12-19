/**
 * VIDA 58 · lote C: a família enxerga a casa. A posse lê renda E patrimônio; o filho que não quer faculdade vira
 * conversa (com oferta de pagar, de capital, ou respeito); o cônjuge de uma casa rica pode parar ou abrir o próprio
 * negócio; o padrão de vida sobe com aviso; o hospital do filho lê a posse, não só o plano.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho, comParceiro } from './cenarios';
import { abrirDecisao, conteudoPorId, preparar, resolverDecisao } from '../conteudo/motor';
import type { Acontecimento, Decisao } from '../conteudo/base';
import { ACONTECIMENTOS_58_FAMILIA } from '../conteudo/acontecimentos58';
import { criarRng } from '../rng';
import { processarDescendentes } from '../sistemas/filhos';
import { faixaDaCasa58, pcDaCasa58, posseDaCasa58 } from '../sistemas/posse58';
import { rendaPerCapita } from '../sistemas/domicilio';
import { pesa57 } from '../v57/rapido/rapido57';
import type { Vida } from '../tipos';

const RICA = 60_000_000;

function casa(i: number, conta: number, semente = 5821): Vida {
  const v = adulto(i, { semente });
  v.trabalho.atual = undefined;
  v.caminhos.negocio = undefined;
  v.financas.dividas = [];
  v.financas.conta = conta;
  v.financas.planoDeSaude = undefined as never;
  v.ocorrencias = [];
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

/** Um filho de 17, com o médio feito, na casa do jogador. */
function comAdolescente(v: Vida) {
  const f = comFilho(v, 17, { casa: true, genero: 'feminino' });
  f.p.vida!.escolaridade = 'medio';
  f.p.vida!.aptidao = -0.6;
  v.fatos[`concluiu_medio_${f.p.id}`] = v.t;
  return f;
}

describe('VIDA 58 · a posse da casa', () => {
  it('o patrimônio conta: milhões na conta e renda baixa não é casa apertada', () => {
    const rica = casa(60, RICA);
    expect(faixaDaCasa58(rica)).toBeGreaterThanOrEqual(3);
    expect(posseDaCasa58(rica).patrimonioEmSalarios).toBeGreaterThan(2500);
    // O número que a vida dos filhos lê deixa de ser só a renda.
    expect(pcDaCasa58(rica)).toBeGreaterThan(rendaPerCapita(rica));
    expect(pcDaCasa58(rica)).toBeGreaterThan(6000);
  });

  it('sem patrimônio, a leitura é a da renda (nada muda para a casa comum)', () => {
    const comum = casa(30, 800);
    comum.financas.bens = [];
    expect(faixaDaCasa58(comum)).toBeLessThan(3);
    if (posseDaCasa58(comum).patrimonioEmSalarios < 100) expect(pcDaCasa58(comum)).toBeCloseTo(Math.max(rendaPerCapita(comum), Math.max(0, posseDaCasa58(comum).patrimonioEmSalarios)), -4);
  });
});

describe('VIDA 58 · o filho que não quer faculdade', () => {
  it('toda opção das conversas novas diz antes o que muda', () => {
    const v = casa(50, RICA);
    comAdolescente(v);
    comParceiro(v).p.renda = 3000;
    for (const c of ACONTECIMENTOS_58_FAMILIA) {
      expect(c.tipo).toBe('decisao');
      for (const o of (c as Decisao).opcoes) expect(o.consequencia, `${c.id} · ${o.id}`).toBeTypeOf('function');
    }
  });

  it('vira conversa: o sistema não decide sozinho que ele "foi trabalhar"', () => {
    let conversas = 0;
    for (let s = 1; s <= 60; s++) {
      const v = casa(50, RICA);
      const f = comAdolescente(v);
      processarDescendentes(v, criarRng(s));
      if (v.fatos[`fil_quer_${f.p.id}`] !== 0) continue;
      conversas++;
      expect(v.fatos[`fil58_conversa_${f.p.id}`]).toBe(v.t);
      expect(f.p.vida!.parouDeEstudar).toBeFalsy();
      expect(preparar(conteudoPorId('fil58_futuro')!, v, criarRng(1))).not.toBeNull();
    }
    expect(conversas).toBeGreaterThan(3);
  }, 180000); // cria 60 vidas: com a máquina carregada passa dos 20 s do padrão (a 59 mediu 46 s)

  function naConversa(conta = RICA) {
    const v = casa(50, conta);
    const f = comAdolescente(v);
    v.fatos[`fil_quer_${f.p.id}`] = 0;
    v.fatos[`fil58_conversa_${f.p.id}`] = v.t;
    return { v, f };
  }

  it('oferecer pagar: ele aceita (e a mensalidade passa a sair da casa) ou recusa, e lembra da oferta', () => {
    let aceitou = 0, recusou = 0;
    for (let k = 1; k <= 30; k++) {
      const { v, f } = naConversa();
      escolher('fil58_futuro', v, 'pagar', k);
      expect(v.fatos[`fil58_futuro_${f.p.id}`]).toBeDefined();
      if (f.p.estudo) {
        aceitou++;
        expect(f.p.estudo.paga).toBe('familia');
        expect(v.fatos[`paga_faculdade_${f.p.id}`]).toBeGreaterThan(0);
        expect(v.fatos[`fil_quer_${f.p.id}`]).toBe(1);
      } else { recusou++; expect(f.p.vida!.parouDeEstudar).toBe(true); }
      expect(v.vinculos[f.p.id].historia.some(h => /ofereceu pagar/.test(h.texto))).toBe(true);
    }
    expect(aceitou).toBeGreaterThan(0);
    expect(recusou).toBeGreaterThan(0);
  }, 120000);

  it('o capital de um começo sai da conta, na escala da casa, e só existe para quem tem folga', () => {
    const { v, f } = naConversa();
    const antes = v.financas.conta;
    escolher('fil58_futuro', v, 'capital');
    expect(antes - v.financas.conta).toBeGreaterThanOrEqual(200_000);
    expect(v.vinculos[f.p.id].historia.some(h => /no começo/.test(h.texto))).toBe(true);
    if (v.fatos[`fil58_negocio_${f.p.id}`] !== undefined) { expect(f.p.ocupacao).toMatch(/próprio negócio/); expect(f.p.renda).toBeGreaterThan(0); }

    const pobre = naConversa(500);
    pobre.v.financas.bens = [];
    if (faixaDaCasa58(pobre.v) < 2) {
      const op = abrir('fil58_futuro', pobre.v).opcoes.find(o => o.id === 'capital');
      expect(op?.bloqueio).toBeTruthy();
    }
  });

  it('respeitar fecha a conversa, e ela não volta', () => {
    const { v, f } = naConversa();
    const antes = v.vinculos[f.p.id].proximidade;
    escolher('fil58_futuro', v, 'respeitar');
    expect(v.vinculos[f.p.id].proximidade).toBeGreaterThan(antes);
    expect(f.p.vida!.parouDeEstudar).toBe(true);
    expect(preparar(conteudoPorId('fil58_futuro')!, v, criarRng(2))).toBeNull();
  });

  it('sem resposta em um ano, a vida segue como seguia', () => {
    const { v, f } = naConversa();
    v.fatos[`fil58_conversa_${f.p.id}`] = v.t - 12;
    processarDescendentes(v, criarRng(4));
    expect(f.p.vida!.parouDeEstudar).toBe(true);
    expect(v.fatos[`fil58_futuro_${f.p.id}`]).toBe(v.t);
  });
});

describe('VIDA 58 · o trabalho de quem vive com você', () => {
  function casal(conta: number) {
    const v = casa(50, conta);
    const par = comParceiro(v);
    par.p.renda = 3000; par.p.ocupacao = 'auxiliar administrativo';
    return { v, par };
  }

  it('só abre na casa rica, com a outra pessoa trabalhando', () => {
    expect(preparar(conteudoPorId('par58_trabalho')!, casal(RICA).v, criarRng(1))).not.toBeNull();
    const comum = casal(500); comum.v.financas.bens = [];
    if (faixaDaCasa58(comum.v) < 3) expect(preparar(conteudoPorId('par58_trabalho')!, comum.v, criarRng(1))).toBeNull();
    const parado = casal(RICA); parado.par.p.renda = 0;
    expect(preparar(conteudoPorId('par58_trabalho')!, parado.v, criarRng(1))).toBeNull();
  });

  it('parar: a renda dela sai da casa, e a conversa não volta', () => {
    const { v, par } = casal(RICA);
    escolher('par58_trabalho', v, 'parar');
    expect(par.p.renda).toBe(0);
    expect(par.p.ocupacao).toMatch(/por escolha/);
    expect(v.fatos[`par58_parou_${par.p.id}`]).toBe(v.t);
    v.ocorrencias = [];
    expect(preparar(conteudoPorId('par58_trabalho')!, v, criarRng(1))).toBeNull();
  });

  it('o negócio: o capital sai da conta; firmando, a renda passa a vir dele', () => {
    let firmou = 0;
    for (let k = 1; k <= 20; k++) {
      const { v, par } = casal(RICA);
      const antes = v.financas.conta;
      escolher('par58_trabalho', v, 'negocio', k);
      expect(antes - v.financas.conta).toBeGreaterThanOrEqual(300_000);
      if (v.fatos[`par58_negocio_${par.p.id}`] !== undefined) { firmou++; expect(par.p.ocupacao).toMatch(/próprio negócio/); expect(par.p.renda).toBeGreaterThan(3000); }
      else expect(par.p.renda).toBe(0);
    }
    expect(firmou).toBeGreaterThan(5);
    expect(firmou).toBeLessThan(20);
  });
});

describe('VIDA 58 · o padrão de vida e o hospital', () => {
  it('a casa rica que vive no modesto recebe o aviso; subir muda o padrão, ficar não', () => {
    const v = casa(50, RICA);
    v.financas.estilo = 'modesto';
    const m = abrir('casa58_padrao', v);
    expect(m.texto).toMatch(/custaria/);
    resolverDecisao(v, criarRng(2), 'subir');
    expect(['confortavel', 'folgado']).toContain(v.financas.estilo);

    const fica = casa(50, RICA); fica.financas.estilo = 'modesto';
    escolher('casa58_padrao', fica, 'ficar');
    expect(fica.financas.estilo).toBe('modesto');
    // Recusado, não insiste: só volta daqui a dez anos.
    expect(preparar(conteudoPorId('casa58_padrao')!, fica, criarRng(1))).toBeNull();
  });

  it('o filho doente da casa rica sem plano não vai para o corredor do hospital público', () => {
    const a = conteudoPorId('adu_filho_doente') as Acontecimento;
    const rica = casa(40, RICA);
    comFilho(rica, 5, { casa: true });
    const cr = preparar(a, rica, criarRng(1))!;
    expect(a.narrar(cr)!.texto).toMatch(/hospital particular/);
    expect(a.narrar(cr)!.texto).not.toMatch(/corredor/);

    const comum = casa(40, 300); comum.financas.bens = [];
    comFilho(comum, 5, { casa: true });
    if (faixaDaCasa58(comum) < 2) expect(a.narrar(preparar(a, comum, criarRng(1))!)!.texto).toMatch(/corredor do hospital público/);
  });
});

describe('VIDA 58 · o modo rápido respeita a família', () => {
  it('as conversas novas (o futuro do filho, o trabalho do cônjuge, o padrão da casa) e a faculdade do filho pesam: o modo rápido para nelas', () => {
    const v = casa(50, RICA);
    const f = comAdolescente(v);
    v.fatos[`fil_quer_${f.p.id}`] = 0; v.fatos[`fil58_conversa_${f.p.id}`] = v.t;
    expect(pesa57(abrir('fil58_futuro', v))).toBe(true);

    const c = casa(50, RICA); const par = comParceiro(c); par.p.renda = 3000;
    expect(pesa57(abrir('par58_trabalho', c))).toBe(true);

    const p = casa(50, RICA); p.financas.estilo = 'modesto';
    expect(pesa57(abrir('casa58_padrao', p))).toBe(true);

    const fac = casa(50, RICA); const g = comAdolescente(fac);
    fac.fatos[`fil_vest_privada_${g.p.id}`] = fac.t; fac.fatos[`fil_curso_${g.p.id}`] = 0;
    expect(pesa57(abrir('fil_faculdade', fac))).toBe(true);
  });
});

describe('VIDA 58 · o gênero nas conversas novas', () => {
  it('a filha não vira "ele" nem "dele" em nenhum texto da conversa (título, texto, opções, o que cada uma muda)', () => {
    const v = casa(50, RICA);
    const f = comAdolescente(v); // filha
    v.fatos[`fil_quer_${f.p.id}`] = 0; v.fatos[`fil58_conversa_${f.p.id}`] = v.t;
    const tudo = JSON.stringify(abrir('fil58_futuro', v));
    expect(tudo).not.toMatch(/\b(dele|ele|dono|aliviado)\b/i);
    expect(tudo).toMatch(/\bdela\b/);
  });

  it('o parceiro homem não vira "ela" nem "dela" na conversa do trabalho', () => {
    const v = casa(50, RICA);
    const par = comParceiro(v, { genero: 'masculino' }); par.p.renda = 3000;
    const tudo = JSON.stringify(abrir('par58_trabalho', v));
    expect(tudo).not.toMatch(/\b(dela|ela|bolsa)\b/i);
    expect(tudo).toMatch(/\bdele\b/);
  });

  it('o capital oferecido é um número redondo', () => {
    const v = casa(50, RICA);
    const f = comAdolescente(v);
    v.fatos[`fil_quer_${f.p.id}`] = 0; v.fatos[`fil58_conversa_${f.p.id}`] = v.t;
    const antes = v.financas.conta;
    escolher('fil58_futuro', v, 'capital');
    expect((antes - v.financas.conta) % 10000).toBe(0);
  });
});

/**
 * VIDA 56 · o agente de jogadores, aprofundado: a sede que decide o tamanho da carteira, a equipe que muda as contas, o
 * plano de cada atleta, a conta do ano por partes, o diagnóstico, as histórias que voltam, o futebol feminino pela
 * época, e o desenho que muda (a sede, as janelas da equipe, as marcas no cartão).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar54';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { CASOS_EMP54, CASOS_EXTRA54, ativos54, casoEmp54, chanceDePedir54, fatorDaLicenca54, limiteDaCarteira54, type Emp54 } from '../v54/empresario/empresario54';
import { CASOS_EMP56, EQUIPE56, PLANOS56, SEDES56, contaDoAno56, custoAnual56, diagnostico56, faltaParaSede56 } from '../v56/empresario/agente56';
import { Sede56 } from '../../ui/v56/Agencia56';
import { Cartao54 } from '../../ui/v54/Empresario54';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const A = (acao: string, id?: string, escolha?: string) => P({ o: 'agente56', acao, id, escolha });
const E = (acao: string, id?: string, escolha?: string) => P({ o: 'empresario54', acao, id, escolha });
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function agente(ano: number): Vida {
  const v = noAno(adulto(36, { semente: 77 }), ano);
  v.trabalho.experiencia.atleta = 60;
  v.financas.conta = 5_000_000;
  return executar(v, E('abrir')).vida;
}
const virarAno = (v: Vida): void => { v.t += 12; rodarGanchosDoAno39(v, rngDe('t56a_ano', v.t)); };
const X = (v: Vida): Emp54 => v.emp54!;

describe('VIDA 56 · o agente de jogadores', () => {
  it('a agência nova começa numa sala (6 atletas); a sede maior pede nome, equipe e carteira cheia, e cuida de mais gente', () => {
    let v = agente(2005);
    expect(X(v).estrutura).toEqual({ sede: 0, equipe: {} });
    expect(limiteDaCarteira54(X(v))).toBe(6);
    expect(faltaParaSede56(v, X(v)).join(' ')).toMatch(/nome maior/);
    expect(podeTentar(disponibilidade(v, A('sede')))).toBe(false);
    X(v).rep = 50;
    while (ativos54(X(v)).length < 5) { X(v).captou = undefined; v = executar(v, E('captar')).vida; }
    expect(faltaParaSede56(v, X(v))).toEqual([]);
    const antes = v.financas.conta;
    v = executar(v, A('sede')).vida;
    expect(X(v).estrutura!.sede).toBe(1);
    expect(limiteDaCarteira54(X(v))).toBe(10);
    expect(v.financas.conta).toBeLessThan(antes);
    // A agência de antes da 56 (sem sede registrada) segue com o limite antigo.
    const antiga = agente(2005); X(antiga).estrutura = undefined;
    expect(limiteDaCarteira54(X(antiga))).toBe(15);
  });

  it('a carteira cheia bloqueia a captação, dizendo o motivo', () => {
    let v = agente(2005);
    while (ativos54(X(v)).length < 6) { X(v).captou = undefined; v = executar(v, E('captar')).vida; }
    X(v).captou = undefined;
    expect(disponibilidade(v, E('captar')).motivo ?? '').toMatch(/cheia \(6 atletas: uma sede maior/);
  });

  it('a equipe muda as contas: o advogado na mesa e na venda sem licença; cada um custa por ano e tem data', () => {
    let v = agente(2005);
    const a = ativos54(X(v))[0];
    const semAdv = chanceDePedir54(X(v), a);
    expect(fatorDaLicenca54(v, X(v))).toBe(0.5);
    expect(disponibilidade(v, A('contratar', 'advogado')).motivo ?? '').toMatch(/escritório/);
    X(v).estrutura!.sede = 1;
    const custo0 = custoAnual56(v, X(v));
    v = executar(v, A('contratar', 'advogado')).vida;
    expect(chanceDePedir54(X(v), ativos54(X(v))[0])).toBeCloseTo(semAdv + 0.12, 5);
    expect(fatorDaLicenca54(v, X(v))).toBe(0.8);
    expect(custoAnual56(v, X(v))).toBeGreaterThan(custo0);
    expect(podeTentar(disponibilidade(v, A('contratar', 'advogado')))).toBe(false);
    v = executar(v, A('dispensar', 'advogado')).vida;
    expect(fatorDaLicenca54(v, X(v))).toBe(0.5);
    const cedo = agente(1988); X(cedo).estrutura!.sede = 1;
    expect(podeTentar(disponibilidade(cedo, A('contratar', 'parceiro')))).toBe(false);
    expect(EQUIPE56.every(m => m.sobre.length > 20)).toBe(true);
  });

  it('o plano de carreira: um por atleta por ano, com custo, efeito dito e marca no cartão', () => {
    let v = agente(2005);
    const a0 = ativos54(X(v))[0];
    a0.ate = 2008; a0.forca = 70; a0.pot = 80;
    const conta = v.financas.conta;
    v = executar(v, A('plano', a0.id, 'vitrine')).vida;
    const a = ativos54(X(v)).find(y => y.id === a0.id)!;
    expect(a.plano).toEqual({ id: 'vitrine', ano: 2005 });
    expect(a.estado).toEqual({ tipo: 'vitrine', ate: 2005 });
    expect(v.financas.conta).toBeLessThan(conta);
    expect(disponibilidade(v, A('plano', a.id, 'preparo')).motivo ?? '').toMatch(/já tem um plano/);
    const cartao = renderToStaticMarkup(createElement(Cartao54, { vida: v, a }));
    expect(cartao).toContain('data-estado56="vitrine"');
    expect(cartao).toContain('NA VITRINE');
    expect(cartao).toContain('data-plano56="vitrine"');
    // No ano seguinte, a marca some do cartão.
    const w = structuredClone(v); w.t += 12;
    expect(renderToStaticMarkup(createElement(Cartao54, { vida: w, a: w.emp54!.carteira.find(y => y.id === a.id)! }))).toContain('data-estado56=""');
    // O material esportivo pede um nome conhecido e passa a render todo ano.
    const b = ativos54(X(v))[1];
    b.forca = 50;
    expect(disponibilidade(v, A('plano', b.id, 'material')).motivo ?? '').toMatch(/conhecido/);
    b.forca = 72; b.pot = 80;
    v = executar(v, A('plano', b.id, 'material')).vida;
    expect(ativos54(X(v)).find(y => y.id === b.id)!.patrocinio).toBeGreaterThan(0);
    expect(PLANOS56.every(p => p.sobre.length > 20)).toBe(true);
  });

  it('a vitrine traz a proposta no ano seguinte bem mais vezes do que sem ela', () => {
    const molde = agente(2005);
    const propostas = (comVitrine: boolean) => {
      let n = 0;
      for (let s = 0; s < 30; s++) {
        const v = structuredClone(molde);
        v.id = `${v.id}_v${s}`;
        const a = ativos54(X(v))[0];
        a.forca = 60; a.pot = 60; a.nivel = 2; a.ate = 2009; a.nasc = 2005 - 25; a.confianca = 90; a.cuidado = 2005;
        if (comVitrine) a.plano = { id: 'vitrine', ano: 2005 };
        virarAno(v);
        if (X(v).negs.some(y => y.atleta === a.id && y.tipo !== 'renovacao')) n++;
      }
      return n;
    };
    expect(propostas(true)).toBeGreaterThanOrEqual(propostas(false) + 12);
  }, 120000);

  it('a conta do ano vem por partes, e a sede e a equipe saem dela', () => {
    const v = agente(2005);
    X(v).estrutura = { sede: 1, equipe: { olheiro: 2005, assessoria: 2005 } };
    const custo = custoAnual56(v, X(v));
    const rep = X(v).rep;
    virarAno(v);
    const c = contaDoAno56(X(v), 2006);
    expect(c.custos).toBeGreaterThanOrEqual(custo);
    expect(c.salarios).toBeGreaterThan(0);
    expect(X(v).rep).toBeGreaterThanOrEqual(rep + 1);
  });

  it('o diagnóstico aponta o que a carteira pede', () => {
    const v = agente(2005);
    const [a, b, c] = ativos54(X(v));
    a.confianca = 20; b.clube = undefined; c.ate = 2005;
    const d = diagnostico56(v, X(v)).map(y => y.texto).join(' | ');
    expect(d).toMatch(/quase indo embora/);
    expect(d).toMatch(/sem clube/);
    expect(d).toMatch(/contrato acabando em 2005/);
    expect(d).toMatch(/Sem a licença/);
    X(v).carteira = [];
    expect(diagnostico56(v, X(v))[0].texto).toMatch(/sem atletas/);
  });

  it('as histórias voltam com o mesmo atleta, anos depois', () => {
    const v = agente(2005);
    const a = ativos54(X(v))[0];
    a.confianca = 95; a.cuidado = 2006; a.nasc = 2005 - 24; a.ate = 2012;
    X(v).seguir56 = [{ id: 'e56_recaida', atleta: a.id, ano: 2006 }];
    virarAno(v);
    expect(X(v).casos).toContain(`e56_recaida@${a.id}`);
    expect(casoEmp54(v, `e56_recaida@${a.id}`)!.titulo).toBe('O joelho, de novo');
    expect(X(v).seguir56).toEqual([]);
    // O caso da 54 deixa a continuação marcada: a lesão tratada no clube pode voltar; o cartão mostra o machucado.
    const w = agente(2005);
    const b = ativos54(X(w))[0];
    X(w).casos = [`e_lesao@${b.id}`];
    const r = executar(w, E('caso', `e_lesao@${b.id}`, 'cuidar')).vida;
    expect(r.emp54!.carteira.find(y => y.id === b.id)!.estado).toEqual({ tipo: 'lesao', ate: 2005 });
  });

  it('o futebol feminino segue a época: no Brasil, só a partir de 1983; paga uma fração; os casos delas falam delas', () => {
    expect(disponibilidade(agente(1975), A('captarF')).motivo ?? '').toMatch(/1941 a 1979/);
    let v = agente(2010);
    v = executar(v, A('captarF')).vida;
    const ela = ativos54(X(v)).find(a => a.genero === 'feminino')!;
    expect(ela).toBeTruthy();
    const ele = ativos54(X(v)).find(a => a.genero !== 'feminino' && a.clube)!;
    expect(ela.salario).toBeLessThan(ele.salario / 3);
    // Nos anos seguintes, nenhum caso escrito para um homem cai para ela.
    for (let k = 0; k < 8; k++) {
      for (const a of ativos54(X(v))) { a.confianca = 90; a.cuidado = Math.floor(v.t / 12) + 1; }
      X(v).negs = []; X(v).casos = [];
      virarAno(v);
      for (const id of X(v).casos) {
        const [cid, aid] = id.split('@');
        if (aid !== ela.id) continue;
        expect([...CASOS_EMP54, ...CASOS_EXTRA54].find(c => c.id === cid)!.paraElas, cid).toBe(true);
      }
    }
  });

  it('toda saída de todo caso novo roda e devolve um texto', () => {
    expect(CASOS_EMP56.length).toBeGreaterThanOrEqual(20);
    expect(CASOS_EXTRA54.length).toBe(CASOS_EMP56.length);
    const bases = new Map<number, Vida>();
    for (const c of CASOS_EMP56) for (const o of c.opcoes) {
      const ano = c.ate !== undefined && c.ate < 2012 ? c.ate : Math.max(c.desde ?? 2012, 2012);
      if (!bases.has(ano)) bases.set(ano, agente(ano));
      let v = structuredClone(bases.get(ano)!);
      const a = ativos54(X(v))[0];
      a.forca = 75; a.pot = 85;
      X(v).casos = [`${c.id}@${a.id}`];
      const acao = E('caso', `${c.id}@${a.id}`, o.id);
      expect(podeTentar(disponibilidade(v, acao)), `${c.id}/${o.id}`).toBe(true);
      v = executar(v, acao).vida;
      expect(X(v).livro[0].texto.length, `${c.id}/${o.id}`).toBeGreaterThan(c.titulo.length + 10);
      expect(X(v).casos).toEqual([]);
    }
  }, 120000);

  it('o desenho da sede muda com o degrau, com a equipe e com a carteira; nada nele parece botão', () => {
    const d = (p: Parameters<typeof Sede56>[0]) => renderToStaticMarkup(createElement(Sede56, p));
    const sala = d({ sede: 0, equipe: [], atletas: 3, limite: 6, nome: 'Silva Sports' });
    const inter = d({ sede: 3, equipe: ['olheiro', 'advogado', 'parceiro'], atletas: 18, limite: 22, nome: 'Silva Sports' });
    expect(sala).toContain('data-sede56="0"');
    expect(inter).toContain('data-sede56="3"');
    expect(inter).toContain('JURÍDICO');
    expect(inter).toContain('EXTERIOR');
    expect(sala).not.toContain('JURÍDICO');
    expect(inter).toContain('data-retratos56="18"');
    expect(inter.length).toBeGreaterThan(sala.length);
    expect(inter).not.toMatch(/<button|onclick|cursor:pointer/i);
    expect(SEDES56).toHaveLength(4);
  });
});

import { agenciadosNoClube56, sincronizarAgenciadosNoClube56 } from '../v56/empresario/agente56';
import { AO_MONTAR_ELENCO43 } from '../v43/tecnico/tecnico43';
import { daVidaParaClube } from '../mundo/moeda';
import type { Tec43 } from '../v43/tipos43';

let guardada56: Vida | undefined;
function baseAgente56(): Vida {
  if (!guardada56) { let v = agente(2005); for (let k = 0; k < 3; k++) { X(v).captou = undefined; v = executar(v, E('captar')).vida; } guardada56 = v; }
  return guardada56;
}

describe('VIDA 56 · os agenciados no elenco do seu clube (pendência da 54)', () => {
  it('o atleta da carteira que joga no clube do dono entra no elenco; vendido pelo clube, fica sem contrato na carteira', () => {
    const v = structuredClone(baseAgente56());
    const x = v.emp54!;
    const j = x.carteira.find(a => !a.saiu && !a.genero && a.clube)!;
    v.clube20 = { nome: j.clube!, pais: 'BR', cidade: 'Recife', desde: 2000, preco: 0, caixa: 0, divida: 0, torcida: 50, reputacao: 50, elenco: [], juniores: [], seq: 1, vendas: [] } as unknown as Vida['clube20'];
    expect(agenciadosNoClube56(v, j.clube!).map(a => a.id)).toContain(j.id);
    expect(sincronizarAgenciadosNoClube56(v)).toContain(j.nome);
    const no = v.clube20!.elenco.find(e => e.id === `ag54_${j.id}`)!;
    expect(no.nome).toBe(j.nome);
    expect(no.forca).toBe(j.forca);
    // VIDA 71: no Brasil a folha do clube é a do contrato; fora, o contrato (moeda da vida) entra em valor de tabela, uma vez.
    expect(no.salario).toBe(j.salario * 12);
    const fora = structuredClone(v); fora.moradia.municipioId = 'pt:lisboa'; sincronizarAgenciadosNoClube56(fora); sincronizarAgenciadosNoClube56(fora);
    const la = fora.clube20!.elenco.find(e => e.id === `ag54_${j.id}`)!.salario; expect(la).not.toBe(j.salario * 12); expect(la).toBe(Math.round(daVidaParaClube(j.salario * 12, 'PT')));
    // De novo: não duplica, e acompanha a força.
    j.forca += 3;
    expect(sincronizarAgenciadosNoClube56(v)).toEqual([]);
    expect(v.clube20!.elenco.filter(e => e.id === `ag54_${j.id}`).length).toBe(1);
    expect(v.clube20!.elenco.find(e => e.id === `ag54_${j.id}`)!.forca).toBe(j.forca);
    // O clube (você, na outra cadeira) vendeu: ele fica sem clube na carteira, e a agência anota.
    v.clube20!.elenco = v.clube20!.elenco.filter(e => e.id !== `ag54_${j.id}`);
    sincronizarAgenciadosNoClube56(v);
    expect(j.clube).toBeUndefined();
    expect(x.livro[0].texto).toContain(j.nome);
    expect(x.noClube56).toEqual([]);
  }, 120000);

  it('quem virou técnico encontra no elenco o atleta que agenciou, enquanto durar o contrato; quando ele sai do clube, sai do elenco', () => {
    const v = structuredClone(baseAgente56());
    const j = v.emp54!.carteira.find(a => !a.saiu && !a.genero && a.clube)!;
    const ano = Math.floor(v.t / 12);
    const clube = j.clube!;
    // Fora da agência, só vale o contrato vigente.
    v.trabalho.atual!.ocupacaoId = 'advogado';
    j.ate = ano - 1;
    expect(agenciadosNoClube56(v, clube)).toEqual([]);
    j.ate = ano + 2;
    expect(agenciadosNoClube56(v, clube).map(a => a.id)).toContain(j.id);
    const x = { clube, ano: 0, jogos: [], elenco: [], staff: [], torcida: 50, torcidas: {}, feitas: {}, livro: [] } as Tec43;
    for (const f of AO_MONTAR_ELENCO43) f(v, x);
    const no = x.elenco.find(e => e.id === `ag54_${j.id}`)!;
    expect(no.nome).toBe(j.nome);
    expect(no.traco).toMatch(/agenciado/);
    expect(no.posicao).toBeTruthy();
    expect(x.livro[0].resumo).toContain(j.nome);
    // Outra temporada: não duplica.
    for (const f of AO_MONTAR_ELENCO43) f(v, x);
    expect(x.elenco.filter(e => e.id === `ag54_${j.id}`).length).toBe(1);
    // Ele foi para outro clube: sai do elenco.
    j.clube = 'Outro Clube';
    for (const f of AO_MONTAR_ELENCO43) f(v, x);
    expect(x.elenco.find(e => e.id === `ag54_${j.id}`)!.saiu).toBe(v.t);
  }, 120000);
});

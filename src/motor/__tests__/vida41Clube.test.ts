/**
 * VIDA 41 — o clube por dentro: o controle financeiro da época (no lugar do teto fixo que quase sempre bloqueava), a
 * punição em vez do bloqueio, as outras formas de contratar (parcelada, livre, emprestado), a dívida renegociada, o
 * caminho do sócio até a presidência (o clube associativo) e a mesa que não repete o ano.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { anoDe } from '../tempo';
import type { Vida } from '../tipos';
import { clubesAVenda, mercadoDoAno, montarClube20, processarClube20 } from '../v20/clubes/clubes20';
import { anoDoClube41, emprestaveis41, leituraFinanceira41, livres41, regime41 } from '../v41/clube/financas41';
import { anoDoSocio41, fazerSocio41, type OpSocio41 } from '../v41/clube/socio41';
import { balanco } from '../sistemas/dinheiro';

const C = (oque: unknown) => ({ tipo: 'clube20', oque } as Acao);
const P = (op: unknown) => ({ tipo: 'personalizar', op } as Acao);
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 5; v.eu.tNasc = v.t - i; return v; };
const rico = (ano: number, s = 41) => { const v = noAno(adulto(40, { semente: s, municipioId: 'campinas-sp' }), ano); v.financas.conta = 3e9; return v; };
const comprar = (v: Vida, pais = 'BR', div = 4) => {
  const alvo = clubesAVenda(v, pais).filter(x => x.divisao === div).sort((a, b) => a.preco - b.preco)[0];
  return tenta(v, C({ op: 'comprar', nome: alvo.nome, pais }));
};

describe('VIDA 41 · o controle financeiro da época', () => {
  it('no Brasil antes de 2026 não há teto; 2026–27 é educativo; de 2029, 70% na Série A', () => {
    const v = comprar(rico(2010));
    const c = v.clube20!;
    expect(regime41(v, c, 2010).id).toBe('nenhum');
    expect(regime41(v, c, 2026)).toMatchObject({ id: 'cbf_educativo', punitivo: false, teto: 0.8 });
    expect(regime41(v, c, 2028)).toMatchObject({ id: 'cbf', teto: 0.8 });
    expect(regime41(v, c, 2029)).toMatchObject({ id: 'cbf', teto: 0.7 });
  });

  it('na Europa, só quem joga as copas: equilíbrio de 2011 a 2022, 90/80/70% depois', () => {
    const v = comprar(rico(2015), 'GB');
    const c = v.clube20!;
    c.historico = [{ ano: 2014, divisao: 4, posicao: 3, receita: 300e6, despesa: 280e6, caixa: 0, forca: 4 }];
    expect(regime41(v, c, 2009).id).toBe('nenhum');
    expect(regime41(v, c, 2015).id).toBe('uefa_equilibrio');
    expect(regime41(v, c, 2023).teto).toBe(0.9);
    expect(regime41(v, c, 2024).teto).toBe(0.8);
    expect(regime41(v, c, 2030).teto).toBe(0.7);
    c.historico[0].posicao = 12;
    expect(regime41(v, c, 2030).id).toBe('nenhum');
  });

  it('a folha alta não bloqueia mais a compra (o antigo teto de 70% em qualquer época)', () => {
    let v = comprar(rico(2012));
    const c = v.clube20!;
    c.historico = [{ ano: 2011, divisao: 4, posicao: 10, receita: 50e6, despesa: 50e6, caixa: 0, forca: 4 }];
    for (const j of c.elenco) j.salario = 3e6;
    c.caixa = 1e9;
    const m = mercadoDoAno(v)[0];
    expect(disponibilidade(v, C({ op: 'contratar', id: m.id })).grau).toBe('permitido');
    v = tenta(v, C({ op: 'contratar', id: m.id }));
    expect(v.clube20!.elenco.some(j => j.nome === m.nome)).toBe(true);
  });

  it('a compra parcelada: 40% agora, o resto em duas temporadas', () => {
    let v = comprar(rico(2012));
    v.clube20!.caixa = 0;
    const m = [...mercadoDoAno(v)].sort((a, b) => b.preco - a.preco)[0];
    expect(disponibilidade(v, C({ op: 'contratar', id: m.id })).grau).toBe('requisito');
    v.clube20!.caixa = Math.round(m.preco * 0.45);
    expect(disponibilidade(v, C({ op: 'contratar', id: m.id, parcelar: true })).grau).toBe('permitido');
    v = tenta(v, C({ op: 'contratar', id: m.id, parcelar: true }));
    const f = v.clube20!.fin41!;
    expect(f.parcelas.length).toBe(2);
    expect(f.parcelas.reduce((s, p) => s + p.valor, 0) + Math.round(m.preco * 0.4 / 1e4) * 1e4).toBeCloseTo(m.preco, -4);
    expect(leituraFinanceira41(v, v.clube20!).parcelasFuturas).toBeGreaterThan(0);
  });

  it('o jogador livre (só luvas) e o emprestado (taxa pequena, volta no fim da temporada)', () => {
    let v = comprar(rico(2012));
    v.clube20!.caixa = 50e6;
    const l = livres41(v)[0];
    v = tenta(v, P({ o: 'clube41', acao: 'livre', id: l.id }));
    expect(v.clube20!.elenco.some(j => j.id === l.id)).toBe(true);
    expect(livres41(v).some(x => x.id === l.id)).toBe(false);
    const e = emprestaveis41(v)[0];
    v = tenta(v, P({ o: 'clube41', acao: 'emprestimo', id: e.id }));
    expect(v.clube20!.fin41!.deFora!.length).toBe(1);
    v.t += 24;
    anoDoClube41(v);
    expect(v.clube20!.elenco.some(j => j.id === e.id)).toBe(false);
  });

  it('passar do teto pune no fim do ano — advertência, multa, proibição de registrar (que impede contratar)', () => {
    const v = comprar(rico(2030));
    const c = v.clube20!;
    const dv = (ano: number) => ({ ano, divisao: 4, posicao: 10, receita: 100e6, despesa: 120e6, caixa: 0, forca: 4 });
    for (const j of c.elenco) j.salario = 5e6;
    c.caixa = 500e6;
    const punicoes: string[] = [];
    for (let k = 0; k < 3; k++) {
      c.historico.push(dv(2029 + k));
      v.t = (2030 + k) * 12 + 2;
      anoDoClube41(v);
      punicoes.push(c.fin41!.excessos.slice(-1)[0]?.punicao ?? '');
    }
    expect(punicoes[0]).toMatch(/advertência/);
    expect(punicoes[1]).toMatch(/multa/);
    expect(punicoes[2]).toMatch(/proibição/);
    const m = mercadoDoAno(v)[0];
    expect(disponibilidade(v, C({ op: 'contratar', id: m.id })).motivo).toMatch(/proibido de registrar/);
  });

  it('a dívida renegociada: no Brasil, a Timemania (2006) e o Profut (2015) baixam os juros', () => {
    let v = comprar(rico(2016));
    v.clube20!.divida = 300e6;
    v = tenta(v, P({ o: 'clube41', acao: 'renegociar' }));
    expect(v.clube20!.fin41!.reneg).toMatchObject({ nome: 'o Profut', juros: 0.05, profut: true });
    expect(disponibilidade(v, P({ o: 'clube41', acao: 'renegociar' })).grau).not.toBe('permitido');
  });

  it('o clube do dono não repete o ano: em dez temporadas, muitos assuntos diferentes na mesa', () => {
    let v = comprar(rico(2012, 7));
    const tipos = new Set<string>();
    for (let k = 0; k < 12; k++) {
      for (const s of v.clube20?.mesa31 ?? []) { tipos.add(s.tipo); v = tenta(v, C({ op: 'responder', id: s.id, opcao: s.opcoes[k % s.opcoes.length].id })); }
      v = viver(v, 1);
      if (!v.clube20) break;
    }
    expect(tipos.size).toBeGreaterThanOrEqual(12);
  });
});

describe('VIDA 41 · do sócio ao presidente', () => {
  const S = (acao: string): OpSocio41 => ({ o: 'socio41', acao } as OpSocio41);

  it('só em clube associativo: no Brasil sim; na Inglaterra, não (clubes são empresas)', () => {
    const v = rico(2015);
    expect(disponibilidade(v, P({ o: 'socio41', acao: 'associar', clube: 'Palmeiras', pais: 'BR' })).grau).toBe('permitido');
    expect(disponibilidade(v, P({ o: 'socio41', acao: 'associar', clube: 'Arsenal', pais: 'GB' })).grau).not.toBe('permitido');
  });

  it('o caminho inteiro: sócio, conselheiro, presidente — e o presidente não é dono', () => {
    let v = rico(2015, 9);
    v = tenta(v, P({ o: 'socio41', acao: 'associar', clube: 'Palmeiras', pais: 'BR' }));
    const s = v.socio41!;
    expect(s.cargo).toBe(0);
    s.prestigio = 60; s.grupo = 'situacao'; s.desde -= 36;
    // Um ano de eleição: candidatar ao conselho, fazer campanha; a apuração vem no ano seguinte.
    let tentativas = 0;
    while (s.cargo === 0 && tentativas++ < 12) {
      while ((anoDe(v.t)) % 3 !== s.ciclo) v.t += 12;
      s.prestigio = 70;
      fazerSocio41(v, S('candidatar_conselho'));
      fazerSocio41(v, S('campanha_visitar'));
      v.t += 12; anoDoSocio41(v);
    }
    expect(s.cargo).toBe(1);
    tentativas = 0;
    while (s.cargo < 4 && tentativas++ < 12) {
      while ((anoDe(v.t)) % 3 !== s.ciclo) v.t += 12;
      s.prestigio = 90; s.situacao = 70;
      if (podeTentar(disponibilidade(v, P(S('candidatar_presidente'))))) fazerSocio41(v, S('candidatar_presidente'));
      fazerSocio41(v, S('campanha_debate'));
      v.t += 12; anoDoSocio41(v);
    }
    expect(s.cargo).toBe(4);
    expect(v.clube20?.modo41).toBe('presidente');
    expect(v.clube20?.nome).toBe('Palmeiras');
    // O dinheiro do clube não é do presidente: nem aporte, nem dividendo, nem venda — e não entra no patrimônio.
    for (const op of ['aportar', 'dividendos', 'vender_clube']) expect(disponibilidade(v, C({ op, valor: 1e6 })).grau).toBe('incompativel');
    const antes = balanco(v).empresas;
    v.clube20!.valor += 1e9;
    expect(balanco(v).empresas).toBe(antes);
    // O clube anda no ano como o do dono.
    processarClube20(v);
    expect(v.clube20).toBeDefined();
  });

  it('a SAF: depois de 2021, o conselho vota; o investidor de fora leva o futebol', () => {
    let v = rico(2022, 12);
    v = tenta(v, P({ o: 'socio41', acao: 'associar', clube: 'Palmeiras', pais: 'BR' }));
    const s = v.socio41!;
    s.cargo = 4; s.situacao = 95; s.mandato = { inicio: 2022, fim: 2025, numero: 1 };
    montarClube20(v, 'Palmeiras', 'BR', 0, 'presidente');
    v.clube20!.divida = 900e6;
    let aprovou = false;
    for (let k = 0; k < 8 && !aprovou; k++) {
      const w = structuredClone(v);
      w.t += k * 12;
      fazerSocio41(w, S('saf_externo'));
      if (w.socio41!.saf) { aprovou = true; expect(w.clube20).toBeUndefined(); expect(w.socio41!.cargo).toBe(4); }
    }
    expect(aprovou).toBe(true);
  });
});

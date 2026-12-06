/**
 * VIDA 41 · a política além do voto: fundar partido (a época decide — clandestino na ditadura, assinaturas depois de
 * 1995), a direção partidária, o governo, a Mesa (com a recondução vedada), o STF, os projetos, a CPI, a emenda.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { definirPaisCorrente } from '../mundo/moeda';
import { entrarNaPolitica, basePartidaria } from '../sistemas/politica';
import { partidoDe } from '../dados/partidos';
import type { CargoEletivo, Vida } from '../tipos';
import { anoDoPartido41, barreira41, regimePartidario41 } from '../v41/politica/partido41';
import { anoDoPoder41, aposentadoriaCompulsoria41, idadeMaxIndicacao41, reconducaoVedada41 } from '../v41/politica/poder41';
import { anoDoMandato41 } from '../v41/politica/mandato41';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const fazer = (v: Vida, op: Record<string, unknown>) => executar(v, P(op)).vida;
const grau = (v: Vida, op: Record<string, unknown>) => disponibilidade(v, P(op)).grau;
function politico(ano: number, idade = 40, cargo?: CargoEletivo, semente = 41): Vida {
  definirPaisCorrente('BR');
  const v = structuredClone(adulto(idade, { semente, municipioId: 'sao-paulo-sp' }));
  const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i;
  v.caminhos.politica = undefined; v.anoAtual = { acoes: [] };
  v.financas.conta = 5e6;
  const p = entrarNaPolitica(v, 'comunidade');
  p.partido = 'MDB'; p.tFiliacao = v.t - 60; p.partidos = [{ sigla: 'MDB', tInicio: p.tFiliacao }];
  p.fase = cargo ? 'mandato' : 'filiado'; p.apoio = 50; p.reputacao = 60;
  if (cargo) p.mandato = { cargo, tInicio: v.t, tFim: v.t + 48, aprovacao: 50, feito: 0 };
  return v;
}
const FUNDAR = { o: 'partido41', acao: 'fundar', sigla: 'PNV', nome: 'Partido Nova Voz', bandeira: 'educacao' };

describe('VIDA 41 · a época decide como se funda um partido', () => {
  it('no Brasil: Estado Novo e bipartidarismo, só clandestino; comunista, clandestino até 1985; assinaturas da Lei 9.096', () => {
    expect(regimePartidario41(1940, 'BR').id).toBe('clandestino');
    expect(regimePartidario41(1950, 'BR')).toMatchObject({ id: 'registro1945', assinaturas: 50000, estados: 5 });
    expect(regimePartidario41(1955, 'BR', true).id).toBe('clandestino');
    expect(regimePartidario41(1970, 'BR')).toMatchObject({ id: 'clandestino', legalizaEm: 1980 });
    expect(regimePartidario41(1982, 'BR').id).toBe('reforma1979');
    expect(regimePartidario41(1982, 'BR', true).id).toBe('clandestino');
    expect(regimePartidario41(1986, 'BR', true).id).toBe('ec25');
    const r = regimePartidario41(2020, 'BR');
    expect(r).toMatchObject({ id: 'lei9096', estados: 9, prazo: 2 });
    expect(r.assinaturas).toBe(490000);
    expect(regimePartidario41(1960, 'PT').id).toBe('clandestino');
    expect(regimePartidario41(1990, 'PT').id).toBe('livre');
    expect([barreira41(2014), barreira41(2018), barreira41(2022), barreira41(2030)]).toEqual([0, 1.5, 2, 3]);
  });

  it('na ditadura: o partido nasce clandestino, a repressão vem (e o risco sobe com a exposição); a anistia traz o exilado de volta', () => {
    let v = politico(1970);
    expect(grau(v, FUNDAR)).toBe('permitido');
    v = fazer(v, FUNDAR);
    const p = v.pol41!.partido!;
    expect(p.fase).toBe('clandestino');
    expect(grau(v, { o: 'partido41', acao: 'legalizar' })).toBe('impossivel');
    expect(grau(v, { o: 'partido41', acao: 'coletar_rua' })).not.toBe('permitido');
    p.exposicao = 100;
    let ameacou = false;
    for (let k = 0; k < 6 && !ameacou; k++) { v.t += 12; anoDoPartido41(v); if (v.pol41!.ameaca) ameacou = true; }
    expect(ameacou).toBe(true);
    expect(v.pol41!.marcas.some(m => /polícia política/.test(m.texto))).toBe(true);
    if (v.pol41!.presoAte !== undefined) v.t = Math.max(v.t, v.pol41!.presoAte);
    v.pol41!.ameaca = { ano: Math.floor(v.t / 12), grave: true };
    v = fazer(v, { o: 'partido41', acao: 'exilio' });
    expect(v.pol41!.exilio).toBeTruthy();
    expect(grau(v, { o: 'partido41', acao: 'celula' })).toBe('incompativel');
    while (Math.floor(v.t / 12) < 1979) v.t += 12;
    anoDoPartido41(v);
    expect(v.pol41!.exilio!.volta).toBeDefined();
    while (Math.floor(v.t / 12) < 1980) v.t += 12;
    expect(grau(v, { o: 'partido41', acao: 'legalizar' })).toBe('permitido');
    v = fazer(v, { o: 'partido41', acao: 'legalizar' });
    expect(v.pol41!.partido!.fase).toBe('formacao');
  });

  it('depois de 1995: assinaturas em 9 estados, o registro, a filiação ao partido novo, a bancada e a cláusula de barreira', () => {
    let v = politico(2019);
    v = fazer(v, FUNDAR);
    expect(v.pol41!.partido!.fase).toBe('formacao');
    expect(grau(v, { o: 'partido41', acao: 'registrar' })).toBe('requisito');
    for (let k = 0; k < 6 && v.pol41!.partido!.fase === 'formacao'; k++) {
      for (const a of ['coletar_rua', 'coletar_redes', 'coletar_pagos']) if (grau(v, { o: 'partido41', acao: a }) === 'permitido') v = fazer(v, { o: 'partido41', acao: a });
      if (grau(v, { o: 'partido41', acao: 'registrar' }) === 'permitido') v = fazer(v, { o: 'partido41', acao: 'registrar' });
      v.t += 12;
      if (v.pol41!.partido!.fase === 'formacao') anoDoPartido41(v);
    }
    expect(v.pol41!.partido!.fase).toBe('registrado');
    expect(v.caminhos.politica!.partido).toBe('PNV');
    expect(partidoDe('PNV')?.nome).toBe('Partido Nova Voz');
    while (Math.floor(v.t / 12) % 4 !== 2) v.t += 12;
    anoDoPartido41(v);
    const pt = v.pol41!.partido!;
    expect(pt.votos).toBeGreaterThan(0);
    expect(pt.barreira?.exigido).toBeGreaterThan(0);
    expect(basePartidaria(v)).toBeGreaterThan(20);
  });

  it('a direção do partido: disputar a convenção sobe um degrau por vez', () => {
    let v = politico(2010);
    let nivel = 0;
    for (let k = 0; k < 12; k++) { if (grau(v, { o: 'partido41', acao: 'disputar_interno' }) === 'permitido') v = fazer(v, { o: 'partido41', acao: 'disputar_interno' }); v.t += 12; nivel = Math.max(nivel, v.pol41?.interno?.nivel ?? 0); }
    expect(nivel).toBeGreaterThanOrEqual(2);
    expect(v.pol41!.interno!.nivel).toBeLessThanOrEqual(6);
  });
});

describe('VIDA 41 · o governo, a Mesa e o STF', () => {
  it('o convite para a pasta: o deputado se licencia e o mandato fica; o prefeito não pode', () => {
    let v = politico(2010, 45, 'deputado_federal');
    v.pol41 = { marcas: [], convite: { ano: 2010, nivel: 'ministerio', pasta: 'Saúde', quem: 'o presidente da República' } };
    v = fazer(v, { o: 'poder41', acao: 'aceitar_governo' });
    expect(v.pol41!.governo).toMatchObject({ pasta: 'Saúde', licencaDoMandato: true });
    expect(v.caminhos.politica!.mandato).toBeDefined();
    expect(grau(v, { o: 'mandato41', acao: 'apresentar', tema: 'saude' })).toBe('requisito');
    const w = politico(2010, 45, 'prefeito');
    w.pol41 = { marcas: [], convite: { ano: 2010, nivel: 'ministerio', pasta: 'Saúde', quem: 'x' } };
    expect(grau(w, { o: 'poder41', acao: 'aceitar_governo' })).toBe('incompativel');
    expect(grau(politico(2010, 20), { o: 'poder41', acao: 'pedir_cargo' })).toBe('requisito');
  });

  it('a Mesa: maioria absoluta; dois anos; a recondução é vedada dentro da mesma legislatura', () => {
    let v = politico(2019, 50, 'deputado_federal');
    expect(grau(v, { o: 'poder41', acao: 'mesa_candidatar' })).toBe('permitido');
    v = fazer(v, { o: 'poder41', acao: 'mesa_candidatar' });
    expect(v.pol41!.campanhaMesa).toMatchObject({ precisa: 257, total: 513 });
    for (const a of ['mesa_bancadas', 'mesa_governo', 'mesa_cargos', 'mesa_pauta']) v = fazer(v, { o: 'poder41', acao: a });
    v.pol41!.campanhaMesa!.votos = 400;
    v = fazer(v, { o: 'poder41', acao: 'mesa_votacao' });
    expect(v.pol41!.mesa).toMatchObject({ casa: 'camara', inicio: 2019, fim: 2020 });
    v.t += 24; anoDoPoder41(v);
    expect(v.pol41!.mesa).toBeUndefined();
    expect(reconducaoVedada41(v, 'camara', 2021)).toBe(true);
    expect(reconducaoVedada41(v, 'camara', 2023)).toBe(false);
  });

  it('o STF: Direito, a idade da época, o convite, a sabatina, o Senado, a saída do partido e a compulsória', () => {
    expect(idadeMaxIndicacao41(2020)).toBe(64);
    expect(idadeMaxIndicacao41(2024)).toBe(69);
    expect([aposentadoriaCompulsoria41(2010), aposentadoriaCompulsoria41(2016)]).toEqual([70, 75]);
    let v = politico(2018, 55);
    v.educacao.concluidos.push({ cursoId: 'direito', nome: 'Direito', nivel: 'superior', area: 'direito', tFim: v.t - 300, instituicao: 'USP' });
    v.pol41 = { marcas: [], indicacao: { ano: 2018, etapa: 'convite', nota: 0, respostas: [], vaga: 'X' } };
    v = fazer(v, { o: 'poder41', acao: 'stf_aceitar' });
    expect(grau(v, { o: 'poder41', acao: 'stf_votacao' })).toBe('requisito');
    for (let k = 0; k < 3; k++) v = fazer(v, { o: 'poder41', acao: 'stf_responder', resposta: 'tecnica' });
    v = fazer(v, { o: 'poder41', acao: 'stf_votacao' });
    expect(v.pol41!.stf).toBeTruthy();
    expect(v.caminhos.politica!.partido).toBeUndefined();
    expect(grau(v, FUNDAR)).toBe('incompativel');
    expect(v.pol41!.stf!.aposentaEm).toBe(2018 + 20);
    v.t = 2038 * 12 + 1; anoDoPoder41(v);
    expect(v.pol41!.stf!.aposentado).toBe(2038);
  });
});

describe('VIDA 41 · o mandato por dentro', () => {
  it('o projeto tramita até virar lei (ou ser vetado); a CPI precisa de um terço; a emenda é impositiva depois de 2015', () => {
    let v = politico(2016, 45, 'deputado_federal');
    v = fazer(v, { o: 'mandato41', acao: 'lado', lado: 'base' });
    v = fazer(v, { o: 'mandato41', acao: 'apresentar', tema: 'educacao' });
    const id = v.pol41!.projetos![0].id;
    v = fazer(v, { o: 'mandato41', acao: 'urgencia', id });
    expect(v.pol41!.projetos![0].etapa).toBe(2);
    for (let k = 0; k < 10 && !v.pol41!.projetos![0].resultado; k++) { v.t += 12; v.caminhos.politica!.mandato!.tFim = v.t + 24; anoDoMandato41(v); }
    expect(['sancionado', 'vetado', 'arquivado']).toContain(v.pol41!.projetos![0].resultado);
    v = fazer(v, { o: 'mandato41', acao: 'cpi', tema: 'a violência nos estádios' });
    expect(v.pol41!.cpi!.precisa).toBe(171);
    v = fazer(v, { o: 'mandato41', acao: 'emenda', destino: 'saude' });
    expect(v.pol41!.emendas![0].valor).toBeGreaterThan(1e6);
    v = fazer(v, { o: 'mandato41', acao: 'pesquisa' });
    expect(v.pol41!.pesquisas!.length).toBe(1);
  });
});

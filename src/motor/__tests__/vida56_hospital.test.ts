/**
 * VIDA 56 · a direção do hospital: quem pode entrar, a escada (a eleição do corpo clínico, a nomeação, o que só o médico
 * pode), a gratificação que entra e sai do salário, as obras com data (UTI, tomógrafo, acreditação) e custo no caixa,
 * os casos da época certa, e o desenho que muda.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { CASOS_HOSP56, OBRAS_HOSP56, chanceNaEleicaoClinica56, faltaParaHosp56, hosp56De, montarAnoHosp56, quemOHospitalAtende56 } from '../v56/hospital/hospital56';
import { Fachada56, type Fachada56Props } from '../../ui/v56/Hospital56';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const H = (acao: string, id?: string, escolha?: string) => P({ o: 'hospital56', acao, id, escolha });
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function doHospital(ano: number, oc = 'medico_hospital', anosDeCasa = 8): Vida {
  const v = noAno(adulto(44, { semente: 91, municipioId: 'campinas-sp' }), ano);
  const e = contratar(v, rngDe('t56h', ano), ocupacao(oc), 'oportunidade');
  e.tInicio = v.t - anosDeCasa * 12; e.desempenho = 75;
  return v;
}
const virarAno = (v: Vida): void => { v.t += 12; rodarGanchosDoAno39(v, rngDe('t56h_ano', v.t)); };
const fachada = (p: Partial<Fachada56Props>) => renderToStaticMarkup(createElement(Fachada56, { leitos: 100, ocupacao: 85, fila: 3, obras: {}, mutirao: false, plantao: false, ano: 2005, ...p }));
const attr = (html: string, nome: string) => /="([^"]*)"/.exec(html.slice(html.indexOf(`${nome}=`)))![1];

describe('VIDA 56 · a direção do hospital', () => {
  it('entra na chefia quem tem casa no hospital; o salário ganha a gratificação e a perde na saída', () => {
    const novato = doHospital(2005, 'medico_hospital', 1);
    expect(faltaParaHosp56(novato, 'chefe').join(' ')).toMatch(/de casa/);
    expect(podeTentar(disponibilidade(novato, H('entrar')))).toBe(false);
    const fora = doHospital(2005, 'medico_especialista');
    expect(podeTentar(disponibilidade(fora, H('entrar')))).toBe(false);
    let v = doHospital(2005);
    const antes = v.trabalho.atual!.salario;
    v = executar(v, H('entrar')).vida;
    const x = hosp56De(v)!;
    expect(x.cargo).toBe('chefe');
    expect(v.trabalho.atual!.salario).toBeGreaterThan(antes);
    expect(x.casos.length).toBe(1);
    v = executar(v, H('renunciar')).vida;
    expect(v.hosp56).toBeUndefined();
    expect(v.trabalho.atual!.salario).toBe(antes);
    expect(v.passado56!.hospital!.cargo).toBe('chefe de serviço');
  });

  it('a escada do médico: eleito pelo corpo clínico, nomeado diretor técnico, depois diretor-geral', () => {
    let v = executar(doHospital(2005), H('entrar')).vida;
    expect(disponibilidade(v, H('subir', 'clinico')).motivo ?? '').toMatch(/dois anos na chefia/);
    v.hosp56!.cargoDesde = 2002; v.hosp56!.corpo = 30;
    expect(disponibilidade(v, H('subir', 'clinico')).motivo ?? '').toMatch(/apoio do corpo clínico/);
    v.hosp56!.corpo = 95;
    expect(chanceNaEleicaoClinica56(v.hosp56!)).toBeGreaterThan(85);
    expect(disponibilidade(v, H('subir', 'tecnico')).motivo ?? '').toMatch(/direção clínica/);
    // A eleição é uma por ano: procura-se um ano em que a urna dê o cargo.
    for (let k = 0; k < 6 && v.hosp56!.cargo === 'chefe'; k++) {
      v = executar(v, H('subir', 'clinico')).vida;
      if (v.hosp56!.cargo === 'chefe') { expect(podeTentar(disponibilidade(v, H('subir', 'clinico')))).toBe(false); v.hosp56!.casos = []; virarAno(v); v.hosp56!.corpo = 95; }
    }
    expect(v.hosp56!.cargo).toBe('clinico');
    v.hosp56!.cargoDesde -= 3; v.hosp56!.mantenedora = 40;
    expect(disponibilidade(v, H('subir', 'tecnico')).motivo ?? '').toMatch(/confiança/);
    v.hosp56!.mantenedora = 80;
    v = executar(v, H('subir', 'tecnico')).vida;
    expect(v.hosp56!.cargo).toBe('tecnico');
    v.hosp56!.cargoDesde -= 4; v.hosp56!.qualidade = 70;
    v = executar(v, H('subir', 'geral')).vida;
    expect(v.hosp56!.cargo).toBe('geral');
  });

  it('a enfermagem chega à direção-geral, e nunca à direção clínica nem à técnica', () => {
    let v = executar(doHospital(2005, 'enfermeiro_chefe'), H('entrar')).vida;
    expect(v.hosp56!.ramo).toBe('enfermagem');
    v.hosp56!.cargoDesde = 1990; v.hosp56!.corpo = 95; v.hosp56!.mantenedora = 90; v.hosp56!.qualidade = 80;
    expect(disponibilidade(v, H('subir', 'clinico')).motivo ?? '').toMatch(/ser médico/);
    expect(disponibilidade(v, H('subir', 'tecnico')).motivo ?? '').toMatch(/ser médico/);
    v = executar(v, H('subir', 'geral')).vida;
    expect(v.hosp56!.cargo).toBe('geral');
  });

  it('as obras têm data e custo: sem UTI antes de 1971, sem tomógrafo antes de 1977, sem acreditação antes de 1999', () => {
    const em = (ano: number) => { const v = executar(doHospital(ano), H('entrar')).vida; const x = v.hosp56!; x.cargo = 'tecnico'; x.caixa = 9; x.qualidade = 70; x.obras = {}; return v; };
    expect(podeTentar(disponibilidade(em(1965), H('obra', 'uti')))).toBe(false);
    expect(podeTentar(disponibilidade(em(1972), H('obra', 'uti')))).toBe(true);
    expect(podeTentar(disponibilidade(em(1972), H('obra', 'tomografo')))).toBe(false);
    expect(podeTentar(disponibilidade(em(1990), H('obra', 'acreditacao')))).toBe(false);
    let v = em(2005);
    const leitos = v.hosp56!.leitos;
    v = executar(v, H('obra', 'leitos')).vida;
    expect(v.hosp56!.leitos).toBe(leitos + 30);
    expect(v.hosp56!.caixa).toBe(7);
    v = executar(v, H('obra', 'uti')).vida;
    expect(v.hosp56!.obras.uti).toBe(2005);
    expect(podeTentar(disponibilidade(v, H('obra', 'uti')))).toBe(false);
    v.hosp56!.caixa = 0.2;
    expect(disponibilidade(v, H('obra', 'tomografo')).motivo ?? '').toMatch(/caixa do hospital não cobre/);
    // O chefe de serviço não decide obra do prédio.
    const chefe = executar(doHospital(2005), H('entrar')).vida; chefe.hosp56!.caixa = 9;
    expect(podeTentar(disponibilidade(chefe, H('obra', 'leitos')))).toBe(false);
    expect(podeTentar(disponibilidade(chefe, H('obra', 'plantonistas')))).toBe(true);
    expect(OBRAS_HOSP56.every(o => o.desenho.length > 8)).toBe(true);
  });

  it('os casos são da época e do tipo de hospital certos e não se repetem em oito anos', () => {
    expect(CASOS_HOSP56.filter(c => (c.peso ?? 1) > 0).length).toBeGreaterThanOrEqual(26);
    for (const inicio of [1972, 1994, 2014]) {
      const v = executar(doHospital(inicio), H('entrar')).vida;
      const x = v.hosp56!; x.cargo = 'tecnico';
      x.casos = []; x.ano = 0;
      const vistos = new Set<string>();
      for (let a = inicio; a < inicio + 8; a++) {
        v.t = a * 12 + 1;
        montarAnoHosp56(v, x);
        expect(x.casos.length, `casos em ${a}`).toBe(2);
        for (const id of x.casos) {
          const c = CASOS_HOSP56.find(y => y.id === id)!;
          expect((c.desde === undefined || a >= c.desde) && (c.fim === undefined || a <= c.fim), `${id} em ${a}`).toBe(true);
          expect(!c.tipo || c.tipo.includes(x.tipo), `${id} em hospital ${x.tipo}`).toBe(true);
          expect(vistos.has(id), `${id} repetido`).toBe(false);
          vistos.add(id); x.vistos[id] = a;
        }
        x.casos = [];
      }
    }
    expect(quemOHospitalAtende56('publico', 'BR', 1980)).toMatch(/carteira/);
    expect(quemOHospitalAtende56('publico', 'BR', 1995)).toMatch(/sistema único/);
  });

  it('toda saída de todo caso roda e devolve um texto', () => {
    const bases = new Map<number, Vida>();
    for (const c of CASOS_HOSP56) for (const o of c.opcoes) {
      const ano = c.fim !== undefined && c.fim < 2005 ? c.fim : Math.max(c.desde ?? 2005, 2005);
      if (!bases.has(ano)) bases.set(ano, executar(doHospital(ano), H('entrar')).vida);
      let v = structuredClone(bases.get(ano)!);
      v.hosp56!.cargo = 'geral'; v.hosp56!.casos = [c.id]; v.hosp56!.obras.uti = ano;
      v = executar(v, H('caso', c.id, o.id)).vida;
      expect(v.hosp56!.livro[0].texto.length, `${c.id}/${o.id}`).toBeGreaterThan(c.titulo.length + 10);
      expect(v.hosp56!.casos).not.toContain(c.id);
    }
  }, 120000);

  it('o desenho muda com o que foi feito e com o que está acontecendo', () => {
    expect(Number(attr(fachada({ leitos: 220 }), 'data-andares56'))).toBeGreaterThan(Number(attr(fachada({ leitos: 80 }), 'data-andares56')));
    expect(Number(attr(fachada({ fila: 8 }), 'data-fila56'))).toBeGreaterThan(Number(attr(fachada({ fila: 1 }), 'data-fila56')));
    expect(attr(fachada({ ocupacao: 112 }), 'data-macas56')).not.toBe('0');
    expect(attr(fachada({ ocupacao: 90 }), 'data-macas56')).toBe('0');
    expect(fachada({ obras: { uti: 2001 } })).toContain('>UTI<');
    expect(fachada({})).not.toContain('>UTI<');
    expect(fachada({ obras: { tomografo: 2001 } })).toContain('TOMOGRAFIA');
    expect(attr(fachada({ obras: { acreditacao: 2003 } }), 'data-selo56')).toBe('1');
    expect(fachada({ mutirao: true })).toContain('MUTIRÃO DE CIRURGIAS');
    expect(fachada({ crise: { tipo: 'greve', ate: 2005 } })).toContain('ENFERMAGEM EM GREVE');
    // Nada na fachada parece botão.
    expect(fachada({ obras: { uti: 2001 }, mutirao: true })).not.toMatch(/<button|onclick|cursor:pointer/i);
  });

  it('quem perde a confiança de quem mantém o hospital é trocado; quem sai do emprego perde o cargo', () => {
    const v = executar(doHospital(2005), H('entrar')).vida;
    v.hosp56!.cargo = 'tecnico'; v.hosp56!.mantenedora = 10; v.hosp56!.casos = [];
    virarAno(v);
    expect(v.hosp56).toBeUndefined();
    expect(v.passado56!.hospital).toBeTruthy();
    const w = executar(doHospital(2005), H('entrar')).vida;
    w.trabalho.atual = undefined;
    virarAno(w);
    expect(w.hosp56).toBeUndefined();
  });
});

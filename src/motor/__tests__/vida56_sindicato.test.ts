/**
 * VIDA 56 · o sindicato: quem pode se filiar, a regra de cada época (a greve antes e depois de 1989, o caixa depois de
 * 2017), a escada (delegado, chapa, eleição), a campanha salarial em etapas com o reajuste no salário, a repressão onde a
 * greve não é direito, a estabilidade do dirigente e o desenho que muda (a assembleia, a pauta, a greve, a intervenção).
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
import { contratar, protegidoPeloSindicato56 } from '../sistemas/trabalho';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { CASOS_SIND56, categoriaDe56, montarAnoSind56, passosDaCampanha56, regimeSindical56, sind56De } from '../v56/sindicato/sindicato56';
import { Porta56 } from '../../ui/v56/Sindicato56';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const S = (acao: string, id?: string, escolha?: string) => P({ o: 'sindicato56', acao, id, escolha });
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function operario(ano: number, oc = 'operador_producao'): Vida {
  const v = noAno(adulto(34, { semente: 57, municipioId: 'campinas-sp' }), ano);
  const e = contratar(v, rngDe('t56s', ano), ocupacao(oc), 'oportunidade');
  e.tInicio = v.t - 60; e.contrato = 'clt';
  return v;
}
const virarAno = (v: Vida): void => { v.t += 12; rodarGanchosDoAno39(v, rngDe('t56s_ano', v.t)); };
/** Um dirigente pronto para a campanha: filiado há anos, na diretoria, com base forte. */
function dirigente(ano: number): Vida {
  let v = operario(ano);
  v = executar(v, S('filiar')).vida;
  const x = v.sind56!;
  x.desde = ano - 5; x.cargo = 'presidente'; x.eleicaoEm = ano + 2; x.base = 80; x.filiados = 60; x.caixa = 6;
  return v;
}

describe('VIDA 56 · o sindicato', () => {
  it('a regra de cada época: a greve vira direito em 1989, a contribuição deixa de ser obrigatória em 2018', () => {
    expect(regimeSindical56('BR', 1970).greveLegal).toBe(false);
    expect(regimeSindical56('BR', 1970).risco).toBeGreaterThan(regimeSindical56('BR', 1980).risco);
    expect(regimeSindical56('BR', 1990).greveLegal).toBe(true);
    expect(regimeSindical56('BR', 1990).risco).toBe(0);
    expect(regimeSindical56('BR', 2010).imposto).toBe(true);
    expect(regimeSindical56('BR', 2018).imposto).toBe(false);
    expect(regimeSindical56('BR', 1990).intervencao).toBe(false);
    expect(regimeSindical56('DE', 1938).proibido).toBeTruthy();
    expect(regimeSindical56('DE', 1960).proibido).toBeUndefined();
    expect(regimeSindical56('AR', 1978).risco).toBeGreaterThan(0.5);
  });

  it('filia-se quem tem patrão; o militar nunca, o servidor só depois de 1988, quem trabalha por conta não', () => {
    const v = operario(2005);
    expect(categoriaDe56(v).categoria).toBe(categoriaDe56(v).categoria ?? 'x');
    expect(podeTentar(disponibilidade(v, S('filiar')))).toBe(true);
    const w = executar(v, S('filiar')).vida;
    expect(sind56De(w)!.nome).toMatch(/^Sindicato d.+ de Campinas$/);
    expect(podeTentar(disponibilidade(w, S('filiar')))).toBe(false);
    const servidor = operario(1980); servidor.trabalho.atual!.contrato = 'servidor';
    expect(categoriaDe56(servidor).motivo).toMatch(/1988/);
    servidor.t = 1995 * 12; expect(categoriaDe56(servidor).categoria).toBeTruthy();
    const militar = operario(2005); militar.trabalho.atual!.contrato = 'militar';
    expect(categoriaDe56(militar).motivo).toMatch(/Militar/);
    const conta = operario(2005); conta.trabalho.atual!.contrato = 'autonomo';
    expect(podeTentar(disponibilidade(conta, S('filiar')))).toBe(false);
  });

  it('a escada: delegado depois de um ano; a chapa pede o apoio da ala; a eleição decide, e o dirigente não pode ser demitido', () => {
    let v = executar(operario(2005), S('filiar')).vida;
    expect(disponibilidade(v, S('subir', 'delegado')).motivo ?? '').toMatch(/um ano de filiação/);
    v.sind56!.desde = 2003;
    v = executar(v, S('subir', 'delegado')).vida;
    expect(v.sind56!.cargo).toBe('delegado');
    v.sind56!.eleicaoEm = 2005;
    v.sind56!.alas[0].apoio = 30;
    expect(disponibilidade(v, S('subir', 'diretor', 'situacao')).motivo ?? '').toMatch(/falta apoio/);
    v.sind56!.alas[0].apoio = 80; v.sind56!.alas[0].tamanho = 70; v.sind56!.alas[1].tamanho = 10; v.sind56!.alas[2].tamanho = 20;
    v = executar(v, S('subir', 'diretor', 'situacao')).vida;
    expect(v.sind56!.chapa).toEqual({ ala: 'situacao', cabeca: false });
    expect(protegidoPeloSindicato56(v, v.trabalho.atual!)).toBe(true);
    virarAno(v);
    expect(v.sind56!.cargo).toBe('diretor');
    expect(v.sind56!.eleicaoEm).toBe(2009);
    expect(v.sind56!.estavelAte).toBe(2010);
    expect(protegidoPeloSindicato56(v, v.trabalho.atual!)).toBe(true);
    const fora = operario(2005);
    expect(protegidoPeloSindicato56(fora, fora.trabalho.atual!)).toBe(false);
  });

  it('a campanha salarial anda em etapas, cada passo diz o que muda, e o reajuste entra no salário', () => {
    let v = dirigente(2005);
    const antes = v.trabalho.atual!.salario;
    expect(passosDaCampanha56(v, v.sind56!).map(p => p.id)).toEqual(['pauta:modesta', 'pauta:firme', 'pauta:ousada']);
    v = executar(v, S('campanha', 'pauta:firme')).vida;
    expect(v.sind56!.campanha!.etapa).toBe('assembleia');
    expect(podeTentar(disponibilidade(v, S('campanha', 'aceitar')))).toBe(false);
    v = executar(v, S('campanha', 'chamar:porta')).vida;
    const c = v.sind56!.campanha!;
    expect(c.etapa).toBe('mesa');
    expect(c.presenca).toBeGreaterThan(40);
    expect(c.oferta).toBeGreaterThan(0);
    expect(c.oferta).toBeLessThan(c.pedido);
    const passos = passosDaCampanha56(v, v.sind56!);
    expect(passos.find(p => p.id === 'greve')!.sobre).toMatch(/48 horas/);
    expect(passos.every(p => p.sobre.length > 10)).toBe(true);
    v = executar(v, S('campanha', 'aceitar')).vida;
    expect(v.sind56!.campanha!.etapa).toBe('fim');
    expect(v.sind56!.campanha!.resultado!.como).toBe('acordo');
    expect(v.trabalho.atual!.salario).toBeGreaterThan(antes);
    expect(v.sind56!.historico).toHaveLength(1);
    expect(podeTentar(disponibilidade(v, S('campanha', 'pauta:firme')))).toBe(false);
  });

  it('em 1970, a greve é contra a lei: a tela avisa o risco, e a repressão intervém no sindicato', () => {
    let reprimidas = 0;
    for (let s = 0; s < 12; s++) {
      let v = dirigente(1970);
      v.id = `${v.id}_${s}`;
      v = executar(v, S('campanha', 'pauta:ousada')).vida;
      v = executar(v, S('campanha', 'chamar:porta')).vida;
      expect(passosDaCampanha56(v, v.sind56!).find(p => p.id === 'greve')!.sobre).toMatch(/contra a lei/);
      v = executar(v, S('campanha', 'greve')).vida;
      for (let k = 0; k < 6 && v.sind56!.campanha!.etapa === 'greve'; k++) v = executar(v, S('campanha', 'manter')).vida;
      if (v.sind56!.campanha!.resultado?.como === 'repressao') {
        reprimidas++;
        expect(v.sind56!.intervencaoAte).toBe(1971);
        expect(v.sind56!.cargo).toBe('filiado');
        expect(podeTentar(disponibilidade(v, S('frente', 'panfletar')))).toBe(false);
      }
    }
    expect(reprimidas).toBeGreaterThanOrEqual(4);
    // Em 2005, com a greve como direito, nenhuma campanha termina em repressão.
    for (let s = 0; s < 6; s++) {
      let v = dirigente(2005);
      v.id = `${v.id}_${s}`;
      for (const p of ['pauta:ousada', 'chamar:porta', 'greve']) if (podeTentar(disponibilidade(v, S('campanha', p)))) v = executar(v, S('campanha', p)).vida;
      for (let k = 0; k < 6 && v.sind56!.campanha!.etapa === 'greve'; k++) v = executar(v, S('campanha', 'manter')).vida;
      expect(v.sind56!.campanha!.resultado?.como).not.toBe('repressao');
    }
  });

  it('depois de 2017 o caixa depende dos filiados; antes, o imposto sustenta a casa', () => {
    const caixaDepois = (ano: number, filiados: number) => {
      const v = dirigente(ano);
      v.sind56!.filiados = filiados; v.sind56!.caixa = 4; v.sind56!.campanha = { ano, etapa: 'fim', pedido: 1, oferta: 1, presenca: 50, rodadas: 0, semanas: 0, passos: [] };
      virarAno(v);
      return v.sind56!.caixa;
    };
    expect(caixaDepois(2005, 10)).toBeGreaterThanOrEqual(3.8);
    expect(caixaDepois(2020, 10)).toBeLessThan(3.8);
    expect(caixaDepois(2020, 70)).toBeGreaterThan(caixaDepois(2020, 10));
  });

  it('os casos: um para a base, dois para a diretoria, da época certa e sem repetir em oito anos', () => {
    expect(CASOS_SIND56.filter(c => (c.peso ?? 1) > 0).length).toBeGreaterThanOrEqual(22);
    const v = dirigente(1996);
    const x = v.sind56!;
    const vistos = new Set<string>();
    for (let a = 1996; a < 2003; a++) {
      v.t = a * 12 + 1;
      montarAnoSind56(v, x);
      expect(x.casos.length).toBe(2);
      for (const id of x.casos) {
        const c = CASOS_SIND56.find(y => y.id === id)!;
        expect((c.desde === undefined || a >= c.desde) && (c.fim === undefined || a <= c.fim), `${id} em ${a}`).toBe(true);
        expect(vistos.has(id), `${id} repetido`).toBe(false);
        vistos.add(id); x.vistos[id] = a;
      }
      x.casos = [];
    }
    const base = executar(operario(2005), S('filiar')).vida;
    base.t += 12; montarAnoSind56(base, base.sind56!);
    expect(base.sind56!.casos.length).toBe(1);
  });

  it('toda saída de todo caso roda e devolve um texto', () => {
    const bases = new Map<number, Vida>();
    for (const c of CASOS_SIND56) for (const o of c.opcoes) {
      const ano = c.fim !== undefined && c.fim < 2005 ? c.fim : Math.max(c.desde ?? 2005, 2005);
      if (!bases.has(ano)) bases.set(ano, dirigente(ano));
      let v = structuredClone(bases.get(ano)!);
      v.sind56!.casos = [c.id];
      const r = executar(v, S('caso', c.id, o.id));
      v = r.vida;
      // Só uma saída tira a pessoa do sindicato: aceitar a vaga do outro lado da mesa.
      if (c.id === 's_proposta_patrao' && o.id === 'aceitar') { expect(v.sind56).toBeUndefined(); expect(v.passado56!.sindicato).toBeTruthy(); continue; }
      expect(v.sind56!.livro[0].texto.length, `${c.id}/${o.id}`).toBeGreaterThan(c.titulo.length + 10);
      expect(v.sind56!.casos).not.toContain(c.id);
    }
  }, 120000);

  it('o desenho muda: a assembleia cresce com a base, a pauta vira faixa, a greve fecha os portões, a intervenção lacra a sede', () => {
    const d = (p: Parameters<typeof Porta56>[0]) => renderToStaticMarkup(createElement(Porta56, p));
    const pouca = d({ gente: 20, greve: false, lacrada: false, ano: 2005 });
    const muita = d({ gente: 80, greve: false, lacrada: false, ano: 2005 });
    expect(Number(/data-gente56="(\d+)"/.exec(muita)![1])).toBeGreaterThan(Number(/data-gente56="(\d+)"/.exec(pouca)![1]));
    expect(d({ gente: 60, pauta: '+4% JÁ', greve: false, lacrada: false, ano: 2005 })).toContain('data-pauta56="1"');
    expect(d({ gente: 60, greve: true, lacrada: false, ano: 2005 })).toContain('EM GREVE');
    expect(d({ gente: 0, greve: false, lacrada: true, ano: 1970 })).toContain('SEDE LACRADA');
  });
});

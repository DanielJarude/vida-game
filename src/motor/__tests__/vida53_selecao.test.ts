/**
 * VIDA 53 · Fase 2.2 — o técnico de seleção: o ciclo de quatro anos, a convocação com nome, os jogos que decidem com
 * o plano escolhido (a chance mostrada antes), a mesa da seleção e o peso do técnico na campanha.
 */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import type { Vida } from '../tipos';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { garantirFrente } from '../sistemas/frentes';
import { aceitarPropostaDeTecnico, criarPropostaDeTecnico, passagemAtual, processarTecnico } from '../sistemas/tecnico';
import { disponibilidade, executar } from '../acoes';
import type { Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import '../sistemas/extrasCarregar53';
import {
  CASOS53, casoVisivel53, chanceSel53, faseDoAno53, naLista53, planosSel53, qualidadeDaLista53, sel53De, simularPendentesSel53
} from '../v53/tecnico/selecao53';
import { anoTemporada42 } from '../v42/comum42';
import { salarioDeTecnico } from '../sistemas/tecnico';
import { clubesDoPais } from '../dados/clubes';

let base: Vida | undefined;
const quarenta = (): Vida => structuredClone((base ??= adulto(38, { semente: 78, genero: 'masculino', municipioId: 'recife-pe' })));

function tecnicoDaSelecao(): Vida {
  return transacao(quarenta(), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined; x.caminhos.oportunidades = [];
    garantirFrente(x, 'futebol');
    x.trabalho.experiencia['treino'] = 48;
    contratar(x, r, ocupacao('tecnico_futebol'), 'oportunidade');
    processarTecnico(x, r);
    const pr = x.caminhos.tecnico?.proposta;
    if (!passagemAtual(x) && pr) { aceitarPropostaDeTecnico(x, r, pr.id); processarTecnico(x, r); }
    x.caminhos.tecnico!.reputacao = 90;
    criarPropostaDeTecnico(x, r, x.caminhos.tecnico!, 4, 'selecao');
    aceitarPropostaDeTecnico(x, r, x.caminhos.tecnico!.proposta!.id);
    x.momento = null;
  }).vida;
}

const op = (o: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'sel53', ...o } } as Acao);

describe('VIDA 53 · o técnico de seleção', () => {
  it('a convocação tem nome, posição, clube e forma; a lista pela forma é a melhor possível', () => {
    const v = tecnicoDaSelecao();
    expect(passagemAtual(v)?.selecao).toBe(true);
    const x = sel53De(v)!;
    expect(x).toBeDefined();
    expect(x.pool.length).toBeGreaterThanOrEqual(30);
    expect(new Set(x.pool.map(a => a.nome)).size).toBeGreaterThan(25);
    expect(x.pool.every(a => !!a.clube && a.bola > 0 && a.forma > 0)).toBe(true);
    expect(x.pool.some(a => a.papel === 'o craque')).toBe(true);
    expect(naLista53(x).length).toBe(23);
    expect(naLista53(x).filter(a => a.posicao === 'goleiro').length).toBe(3);
    expect(qualidadeDaLista53(x)).toBe(0);
    expect(x.fase).toBe(faseDoAno53(x.pais, anoTemporada42(v)));
  });

  it('os jogos do ano: o plano mostra a chance antes, e o jogo escolhido acontece', () => {
    let v = tecnicoDaSelecao();
    const x = sel53De(v)!;
    const j = x.jogos[0];
    const planos = planosSel53(x, j);
    expect(planos.length).toBeGreaterThanOrEqual(3);
    for (const p of planos) { const c = chanceSel53(v, x, j, p.id); expect(c).toBeGreaterThan(0); expect(c).toBeLessThan(100); }
    expect(podeTentar(disponibilidade(v, op({ acao: 'plano', id: j.id, plano: 'equilibrado' })))).toBe(true);
    // O segundo jogo espera o primeiro.
    expect(podeTentar(disponibilidade(v, op({ acao: 'plano', id: x.jogos[1].id, plano: 'equilibrado' })))).toBe(false);
    const out = executar(v, op({ acao: 'plano', id: j.id, plano: 'equilibrado' }));
    v = out.vida;
    const f = v.selTec53!.jogos[0].feito!;
    expect(f).toBeDefined();
    expect(['v', 'e', 'd']).toContain(f.resultado);
    expect(f.texto.length).toBeGreaterThan(10);
    expect(podeTentar(disponibilidade(v, op({ acao: 'plano', id: j.id, plano: 'equilibrado' })))).toBe(false);
  });

  it('a lista: tirar o craque vira cobrança da imprensa; a lista tem de 20 a 26 nomes', () => {
    let v = tecnicoDaSelecao();
    const x = sel53De(v)!;
    const craque = naLista53(x).find(a => a.papel === 'o craque')!;
    const antes = x.imprensa;
    v = executar(v, op({ acao: 'lista', id: craque.id, dentro: false })).vida;
    const y = v.selTec53!;
    expect(y.lista).not.toContain(craque.id);
    expect(y.imprensa).toBeGreaterThan(antes);
    expect(qualidadeDaLista53(y)).toBeLessThan(0);
    // Com 20 nomes, não dá para tirar mais.
    let w = v;
    for (const a of naLista53(w.selTec53!).slice(0, 2)) w = executar(w, op({ acao: 'lista', id: a.id, dentro: false })).vida;
    expect(naLista53(w.selTec53!).length).toBe(20);
    expect(podeTentar(disponibilidade(w, op({ acao: 'lista', id: naLista53(w.selTec53!)[0].id, dentro: false })))).toBe(false);
  });

  it('a mesa: os casos têm saídas com o efeito dito antes, e resolver mexe na federação ou no vestiário', () => {
    let v = tecnicoDaSelecao();
    const x = sel53De(v)!;
    expect(x.casos.length).toBeGreaterThan(0);
    const c = x.casos[0];
    const k = casoVisivel53(x, c);
    expect(k.opcoes.every(o => o.sobre.length > 10)).toBe(true);
    const p0 = { ...passagemAtual(v)! };
    v = executar(v, op({ acao: 'caso', id: c.id, opcao: k.opcoes[0].id })).vida;
    const p1 = passagemAtual(v)!;
    expect(v.selTec53!.casos.find(y => y.id === c.id)!.resolvido).toBe(k.opcoes[0].id);
    expect(p1.pressao !== p0.pressao || p1.vestiario !== p0.vestiario || v.selTec53!.imprensa !== x.imprensa || v.selTec53!.lista.join() !== x.lista.join()).toBe(true);
    expect(CASOS53.length).toBeGreaterThanOrEqual(10);
  });

  it('o ciclo: quatro anos fecham no livro, a vaga na Copa é decidida, e J = V + E + D', () => {
    let v = tecnicoDaSelecao();
    let vagaDecidida = false;
    for (let k = 0; k < 4 && passagemAtual(v)?.selecao; k++) {
      v = transacao(v, x => {
        sel53De(x);
        x.t += 12;
        simularPendentesSel53(x, x.selTec53!.ano);
        processarTecnico(x, criarRng(500 + k));
        if (x.selTec53?.vaga) vagaDecidida = true;
        if (passagemAtual(x)?.selecao) sel53De(x);
      }).vida;
    }
    const x = v.selTec53!;
    expect(x.livro.length).toBeGreaterThan(0);
    expect(x.livro.every(l => l.resumo.length > 10)).toBe(true);
    const p = v.caminhos.tecnico!.passagens.find(y => y.selecao)!;
    for (const t of p.temporadas) expect(t.jogos).toBe(t.v + t.e + t.d);
    // Em quatro anos passa sempre um ano de reta da vaga (ou o técnico caiu antes).
    if (p.temporadas.length >= 4) expect(vagaDecidida).toBe(true);
  });
});

describe('VIDA 53 · os salários do banco', () => {
  it('o técnico de clube recebe o mercado da liga (no Brasil, o mesmo de antes); a seleção paga pelo país', () => {
    const gb = clubesDoPais('GB').find(c => c.porte === 'grande')!;
    const br = clubesDoPais('BR').find(c => c.porte === 'grande')!;
    const noBR = salarioDeTecnico(br.nome, 4, 70, 'BR');
    expect(noBR).toBe(Math.round(120000 * 1.5 * (0.8 + 70 / 250) / 100) * 100);
    expect(salarioDeTecnico(gb.nome, 4, 70, 'GB')).toBeGreaterThan(noBR * 3);
    // A seleção de um país pequeno paga menos que a do Brasil.
    expect(salarioDeTecnico('Seleção Costarriquenha', 4, 70, 'CR')).toBeLessThan(salarioDeTecnico('Seleção Brasileira', 4, 70, 'BR'));
  });
});

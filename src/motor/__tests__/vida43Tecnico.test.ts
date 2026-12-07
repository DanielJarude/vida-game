/** VIDA 43 · o técnico a fundo: os cinco jogos (o plano, o intervalo, o placar), o elenco com nome, a torcida, a época e a mesa. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { garantirFrente } from '../sistemas/frentes';
import { aceitarPropostaDeTecnico, passagemAtual, processarTecnico } from '../sistemas/tecnico';
import { contexto43, planos43, regrasDoTecnico43, saldoEsperado43, somaDosJogosTec43, statusTorcidaTec43, tec43De, trocas43, trocasDaEpoca43, vitoriaVale43 } from '../v43/tecnico/tecnico43';
import { garantirMesa43 } from '../v43/mesa43';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

function tecnico(ano: number, s: number): Vida {
  return transacao(noAno(adulto(46, { semente: s, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), ano), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined; x.caminhos.oportunidades = [];
    garantirFrente(x, 'futebol');
    x.trabalho.experiencia['treino'] = 48;
    contratar(x, r, ocupacao('tecnico_futebol'), 'oportunidade');
    processarTecnico(x, r);
    const pr = x.caminhos.tecnico?.proposta;
    if (!passagemAtual(x) && pr) aceitarPropostaDeTecnico(x, r, pr.id);
    Object.assign(passagemAtual(x)!, { clube: 'Flamengo', municipioId: 'rio-de-janeiro-rj', nivel: 4, pressao: 0, vestiario: 62, contratoAte: x.t + 120 });
    x.momento = null;
  }).vida;
}

describe('VIDA 43 · o técnico', () => {
  it('a temporada: cinco jogos, o elenco de dezoito com nome, a comissão e a torcida', () => {
    const v = tecnico(2021, 4331);
    const x = tec43De(v)!;
    expect(x).toBeDefined();
    expect(x.clube).toBe('Flamengo');
    expect(x.jogos).toHaveLength(5);
    expect(x.elenco).toHaveLength(18);
    expect(x.staff.length).toBeGreaterThanOrEqual(4);
    expect(x.capitao).toBeDefined();
    expect(x.elenco.some(a => /garoto/.test(a.papel ?? ''))).toBe(true);
    expect(x.torcida).toBeGreaterThanOrEqual(0);
    expect(x.torcida).toBeLessThanOrEqual(100);
  });

  it('o jogo: primeiro o plano, depois o intervalo; o placar é de futebol e o próximo só depois deste', () => {
    let v = tecnico(2021, 4332);
    const j = tec43De(v)!.jogos[0];
    expect(pode(v, { o: 'tecnico43', acao: 'intervalo', id: j.id, troca: 'manter' })).toBe(false);
    expect(pode(v, { o: 'tecnico43', acao: 'plano', id: tec43De(v)!.jogos[1].id, plano: 'equilibrado' })).toBe(false);
    v = executar(v, P({ o: 'tecnico43', acao: 'plano', id: j.id, plano: 'equilibrado' })).vida;
    const meio = tec43De(v)!.jogos[0];
    expect(meio.meio).toBeDefined();
    expect(pode(v, { o: 'tecnico43', acao: 'plano', id: j.id, plano: 'equilibrado' })).toBe(false);
    v = executar(v, P({ o: 'tecnico43', acao: 'intervalo', id: j.id, troca: trocas43(meio)[0].id })).vida;
    const f = tec43De(v)!.jogos[0].feito!;
    expect(f).toBeDefined();
    expect(f.placar[0]).toBeGreaterThanOrEqual(0);
    expect(f.placar[0]).toBeLessThan(12);
    expect(f.placar[1]).toBeLessThan(12);
    expect(['v', 'e', 'd']).toContain(f.resultado);
    expect(f.texto.length).toBeGreaterThan(10);
  });

  it('o ano sem decidir é jogado sozinho e vira livro de cinco linhas; a soma tem teto', () => {
    let v = tecnico(2021, 4333);
    const x = tec43De(v)!;
    const ano = x.ano;
    v = viver(v, 1);
    const tec = v.c43?.tec;
    expect(tec).toBeDefined();
    const l = tec!.livro.find(y => y.ano === ano);
    expect(l?.linhas).toHaveLength(5);
    expect(Math.abs(l!.soma ?? 0)).toBeLessThanOrEqual(1);
    expect(Math.abs(somaDosJogosTec43(x, ano))).toBeLessThanOrEqual(1);
  });

  it('a época: sem substituição antes de 1970, três depois; a vitória vale três pontos desde 1995', () => {
    expect(trocasDaEpoca43(1966)).toBe(0);
    expect(trocasDaEpoca43(1990)).toBe(2);
    expect(trocasDaEpoca43(2022)).toBe(5);
    expect(vitoriaVale43(1990, 'BR')).toBe(2);
    expect(vitoriaVale43(2000, 'BR')).toBe(3);
    expect(regrasDoTecnico43(1966, 'BR').length).toBeGreaterThan(1);
    const v = tecnico(1966, 4334);
    const x = tec43De(v)!;
    expect(x.jogos).toHaveLength(5);
    const ids = planos43(x, x.jogos[0]).map(p => p.id);
    expect(ids).toContain('equilibrado');
  });

  it('a conta do jogo: favorito marca mais; o contexto e a torcida têm faixas', () => {
    expect(saldoEsperado43(3)).toBeGreaterThan(saldoEsperado43(0));
    expect(saldoEsperado43(-3)).toBeLessThan(0);
    expect(contexto43(2)).toBe('favorito');
    expect(contexto43(-2)).toBe('azarao');
    expect(contexto43(0)).toBe('parelho');
    expect(statusTorcidaTec43(95)).toBe('fica');
    expect(statusTorcidaTec43(5)).toBe('burro');
  });

  it('a mesa do técnico: assuntos com nome, respondidos uma vez', () => {
    let v = tecnico(2021, 4335);
    v = transacao(v, x => garantirMesa43(x)).vida;
    const m = (v.c43?.mesa ?? []).filter(s => s.area === 'tecnico');
    expect(m.length).toBeGreaterThan(0);
    const s = m[0];
    v = executar(v, P({ o: 'mesa43', acao: 'responder', id: s.id, resposta: s.opcoes[0].id })).vida;
    expect(v.c43!.mesa.find(y => y.id === s.id)).toBeUndefined();
    expect(pode(v, { o: 'mesa43', acao: 'responder', id: s.id, resposta: s.opcoes[0].id })).toBe(false);
  });
});

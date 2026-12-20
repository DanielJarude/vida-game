/** VIDA 63 · a torcida (alas que se pegam, o político e a conta dele), os royalties da franquia e a leitura do mês sem linha zerada. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { executar, type Acao } from '../acoes';
import { transacao } from '../nucleo';
import type { Negocio, Vida } from '../tipos';
import { rngDe, criarRng } from '../rng';
import { t41De } from '../v41/torcida/torcida41';
import { contexto51, SITUACOES51 } from '../v41/torcida/torcida51';
import { conteudoPorId } from '../conteudo/motor';
import { contexto as ctxDe, type Acontecimento } from '../conteudo/base';
import { leituraDoMes } from '../../ui/leituraMaterial';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function membro(semente: number, cargo: number): Vida {
  const v = noAno(adulto(28, { semente, municipioId: 'sao-paulo-sp' }), 2016); v.financas.conta = 900000;
  const w = executar(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
  w.torcida40!.cargo = cargo; w.torcida40!.gestao = { caixa: 50000, socios: 4000, humor: 50, diretoria: 0, desde: w.t };
  return w;
}
const sit = (id: string) => SITUACOES51.find(s => s.id === id)!;
const alaDe = (v: Vida, id: string) => t41De(v, v.torcida40!).alas.find(a => a.id === id)!;

describe('VIDA 63 · a torcida', () => {
  it('as alas se pegam quando as duas têm apoio; cada saída muda as alas como o texto diz', () => {
    const v = membro(6301, 3); const x = t41De(v, v.torcida40!);
    alaDe(v, 'radicais').apoio = 60; alaDe(v, 'velha').apoio = 40;
    expect(sit('t63_alas').quando(contexto51(v, v.torcida40!))).toBe(true);
    expect(sit('t63_alas').opcoes.map(o => o.id)).toEqual(['mediar', 'radicais', 'velha']);
    const r0 = alaDe(v, 'radicais').apoio, v0 = alaDe(v, 'velha').apoio;
    sit('t63_alas').opcoes[1].faz(contexto51(v, v.torcida40!), rngDe(v.id, 't', 1));
    expect(alaDe(v, 'radicais').apoio).toBe(r0 + 6); expect(alaDe(v, 'velha').apoio).toBe(v0 - 6);
    expect(sit('t63_alas').quando(contexto51(v, v.torcida40!))).toBe(false); // a flag segura o assunto por uns anos
    const sem = membro(6302, 3); alaDe(sem, 'radicais').apoio = 20;
    expect(sit('t63_alas').quando(contexto51(sem, sem.torcida40!))).toBe(false);
    expect(x.alas.length).toBeGreaterThan(1);
  });
  it('o político só chama em ano de eleição e com a torcida de nome; aceitar põe dinheiro no caixa e abre a cobrança do ano seguinte', () => {
    const v = membro(6303, 3); v.torcida40!.reputacao = 60;
    expect(sit('t63_politico').quando(contexto51(v, v.torcida40!))).toBe(true);
    const impar = noAno(membro(6101, 3), 2017); impar.torcida40!.reputacao = 60;
    expect(sit('t63_politico').quando(contexto51(impar, impar.torcida40!))).toBe(false);
    const fraca = membro(6102, 3); fraca.torcida40!.reputacao = 20;
    expect(sit('t63_politico').quando(contexto51(fraca, fraca.torcida40!))).toBe(false);
    const caixa = v.torcida40!.gestao!.caixa;
    const msg = sit('t63_politico').opcoes[0].faz(contexto51(v, v.torcida40!), rngDe(v.id, 't', 2));
    expect(msg).toMatch(/bateria|ônibus/i); expect(v.torcida40!.gestao!.caixa).toBeGreaterThan(caixa);
    // no ano seguinte, a conta chega; depois de atendida, não volta
    noAno(v, 2017);
    expect(sit('t63_politico_cobra').quando(contexto51(v, v.torcida40!))).toBe(true);
    sit('t63_politico_cobra').opcoes[1].faz(contexto51(v, v.torcida40!), rngDe(v.id, 't', 3));
    expect(sit('t63_politico_cobra').quando(contexto51(v, v.torcida40!))).toBe(false);
    const recusou = membro(6103, 3); recusou.torcida40!.reputacao = 60;
    sit('t63_politico').opcoes[2].faz(contexto51(recusou, recusou.torcida40!), rngDe(recusou.id, 't', 4));
    noAno(recusou, 2017); expect(sit('t63_politico_cobra').quando(contexto51(recusou, recusou.torcida40!))).toBe(false);
  });
});

const dono = (semente: number, fn?: (x: Vida) => void) => transacao(adulto(40, { semente }), x => {
  x.momento = null; x.ocorrencias = [];
  x.caminhos.negocio = { tipo: 'lanchonete', nome: 'Lanchonete Boa Esquina', ocupacaoId: 'dono_negocio', tInicio: x.t - 96, capital: 40000, clientela: 60, estado: 'firme', anosNoVermelho: 0, reputacao: 70, caixa: 20000, resultadoAno: 15000, historico: [14000, 15000] } as unknown as Negocio;
  fn?.(x);
}).vida;

describe('VIDA 63 · royalties da franquia', () => {
  const roy = () => conteudoPorId('neg61_royalties') as Acontecimento;
  it('só quem aceitou a franquia recebe, em agosto, depois de um ano, e enquanto tiver o negócio', () => {
    const naoAceitou = dono(6310, x => { x.t = Math.floor(x.t / 12) * 12 + 7; });
    expect(roy().quando!(ctxDe(naoAceitou, criarRng(1)))).toBe(false);
    const v = dono(6311, x => { x.t = Math.floor(x.t / 12) * 12 + 7; x.fatos['neg61_franquia'] = 1; x.fatos['neg61_franquia_t'] = x.t - 12; });
    expect(roy().quando!(ctxDe(v, criarRng(1)))).toBe(true);
    const recente = dono(6312, x => { x.t = Math.floor(x.t / 12) * 12 + 7; x.fatos['neg61_franquia'] = 1; x.fatos['neg61_franquia_t'] = x.t - 5; });
    expect(roy().quando!(ctxDe(recente, criarRng(1)))).toBe(false);
    const marco = dono(6313, x => { x.t = Math.floor(x.t / 12) * 12 + 2; x.fatos['neg61_franquia'] = 1; x.fatos['neg61_franquia_t'] = x.t - 24; });
    expect(roy().quando!(ctxDe(marco, criarRng(1)))).toBe(false);
    const vendeu = dono(6314, x => { x.t = Math.floor(x.t / 12) * 12 + 7; x.fatos['neg61_franquia'] = 1; x.fatos['neg61_franquia_t'] = x.t - 12; x.caminhos.negocio!.estado = 'fechado'; });
    expect(roy().quando!(ctxDe(vendeu, criarRng(1)))).toBe(false);
  });
  it('o royalty entra no caixa do negócio: o valor cheio ou a metade, como o texto da opção diz', () => {
    const v = dono(6315, x => { x.t = Math.floor(x.t / 12) * 12 + 7; x.fatos['neg61_franquia'] = 1; x.fatos['neg61_franquia_t'] = x.t - 12; });
    const valores = new Set<number>();
    for (let k = 1; k < 30; k++) {
      const w = structuredClone(v); const c = ctxDe(w, criarRng(k)); const n = roy().narrar(c)!;
      const antes = w.caminhos.negocio!.caixa ?? 0; n.efeito!(c); valores.add((w.caminhos.negocio!.caixa ?? 0) - antes);
      expect(n.texto).toMatch(/royalties/);
    }
    expect(valores.size).toBe(2); const [a, b] = [...valores].sort((x, y) => x - y); expect(b).toBeGreaterThan(a); expect(Math.abs(b - 2 * a)).toBeLessThanOrEqual(1);
  });
});

describe('VIDA 63 · o mês', () => {
  it('a leitura do mês não traz origem de renda zerada ("Seu trabalho + R$ 0")', () => {
    for (const s of [6320, 6321, 6322]) for (const anos of [8, 17, 30, 70]) {
      const v = adulto(anos, { semente: s });
      expect(leituraDoMes(v).entradas.every(e => e.valor > 0), `${s}/${anos}`).toBe(true);
    }
  }, 300_000);
});

/** VIDA 61 · a torcida como alvo da emboscada, o ataque surpresa da diretoria e o inquérito. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { executar, type Acao } from '../acoes';
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { brigar41, s51De, t41De } from '../v41/torcida/torcida41';
import { contexto51, SITUACOES51 } from '../v41/torcida/torcida51';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function membro(semente: number, cargo: number): Vida {
  const v = noAno(adulto(28, { semente, municipioId: 'sao-paulo-sp' }), 2016); v.financas.conta = 900000;
  const w = executar(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
  w.torcida40!.cargo = cargo; w.torcida40!.gestao = { caixa: 50000, socios: 4000, humor: 50, diretoria: 0, desde: w.t };
  return w;
}
const sit = (id: string) => SITUACOES51.find(s => s.id === id)!;

describe('VIDA 61 · a torcida', () => {
  it('a emboscada que a torcida sofreu abre a conversa, com as três saídas e o que cada uma faz', () => {
    const v = membro(6101, 4); const t = v.torcida40!; const x = t41De(v, t); x.rivais[0].odio = 70;
    expect(sit('t61_alvo').quando(contexto51(v, t))).toBe(false);
    brigar41(v, t, x.rivais[0], true, true, { tipo: 'emboscada_deles' });
    const c = contexto51(v, t);
    expect(sit('t61_alvo').quando(c)).toBe(true);
    expect(sit('t61_alvo').texto(c)).toMatch(/Esperaram a caravana|emboscada/i);
    expect(sit('t61_alvo').opcoes.map(o => o.id)).toEqual(['registrar', 'escolta', 'surpresa', 'tregua']);
    const caixa = v.financas.conta;
    const msg = sit('t61_alvo').opcoes[1].faz(c, rngDe(v.id, 't', 1));
    expect(v.fatos['torcida60:escolta']).toBe(2016); expect(v.financas.conta).toBeLessThan(caixa); expect(msg).toMatch(/escalados|rota/i);
  });
  it('o ataque surpresa só existe para a vice-presidência, com ódio alto e sem pacto; "mandar" não leva o seu nome ao local', () => {
    const baixo = membro(6102, 3); const tb = baixo.torcida40!; t41De(baixo, tb).rivais[0].odio = 80;
    expect(sit('t61_surpresa').quando(contexto51(baixo, tb))).toBe(false);
    const v = membro(6103, 4); const t = v.torcida40!; const x = t41De(v, t);
    x.rivais[0].odio = 40; expect(sit('t61_surpresa').quando(contexto51(v, t))).toBe(false);
    x.rivais[0].odio = 80; expect(sit('t61_surpresa').quando(contexto51(v, t))).toBe(true);
    const antes = x.brigas60?.length ?? 0;
    const msg = sit('t61_surpresa').opcoes[1].faz(contexto51(v, t), rngDe(v.id, 't', 2));
    expect(msg).toMatch(/ficou em casa/);
    expect(v.fatos['torcida60:mandou']).toBe(2016); expect(v.fatos['torcida60:planejou']).toBe(2016);
    expect(x.brigas60!.length).toBe(antes + 1); expect(x.brigas60!.slice(-1)[0].tipo).toBe('emboscada_nossa');
    expect(sit('t61_surpresa').quando(contexto51(v, t))).toBe(false);
  });
  it('com um processo no ano, o inquérito aparece e as saídas mexem na reputação e nas alas', () => {
    const v = membro(6104, 3); const t = v.torcida40!; const x = t41De(v, t);
    expect(sit('t61_inquerito').quando(contexto51(v, t))).toBe(false);
    x.marcas.push({ tipo: 'processo', ano: 2016, texto: 'Processo por briga.' });
    const c = contexto51(v, t);
    expect(sit('t61_inquerito').quando(c)).toBe(true);
    const msg = sit('t61_inquerito').opcoes[1].faz(c, rngDe(v.id, 't', 3));
    expect(msg).toMatch(/acordo|arquivado/i);
    expect(sit('t61_inquerito').quando(contexto51(v, t))).toBe(false);
    expect(s51De(x).flags['inquerito_aberto']).toBeDefined();
  });
});

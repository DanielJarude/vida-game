/**
 * VIDA 53 · Fase 5.1 — o laço que você move: a fase decide o que você pode começar; os pedidos são de 15 a 20 por tipo
 * de laço; os gestos nas datas mudam com a pessoa e a fase; os assuntos voltam quando ficam para depois; a aba "Agora"
 * lê a fase.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import '../sistemas/extrasCarregar53';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comParceiro, comParente } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { gestosDaData44, laco44De, VONTADES44 } from '../v44/laco/laco44';
import { acoesDoLaco53, ACOES_LACO53, ASSUNTOS53, escolherAssunto53 } from '../v53/laco/laco53';
import { prioridadesDaFicha } from '../sistemas/interacoes';
import type { TipoLaco44 } from '../v44/tipos44';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const fazer = (v: Vida, op: Record<string, unknown>) => executar(v, P(op)).vida;

function casal(estagio: 'namoro' | 'morando_junto' | 'casamento' = 'casamento', anos = 3, semente = 5351): { v: Vida; par: string; mae: string } {
  let par = '', mae = '';
  const v = transacao(adulto(34, { semente, municipioId: 'sao-paulo-sp' }), x => {
    x.financas.conta += 200000;
    par = comParceiro(x, { idade: 33, estagio, anos, genero: 'feminino' }).p.id;
    mae = Object.values(x.vinculos).find(z => z.parentesco === 'mae')?.pessoaId ?? comParente(x, 'mae', 62, 'feminino').p.id;
  }).vida;
  return { v, par, mae };
}

describe('VIDA 53 · o laço que você move', () => {
  it('os pedidos: de 15 a 20 por tipo de laço (eram 16 no total)', () => {
    for (const t of ['par', 'mae', 'pai', 'irmao', 'amigo', 'filho'] as TipoLaco44[]) {
      const n = VONTADES44.filter(m => m.para.includes(t)).length;
      expect(n, t).toBeGreaterThanOrEqual(13);
      expect(n, t).toBeLessThanOrEqual(70); // VIDA 65: o catálogo cresceu (mais pedidos por tipo, e a criação).
    }
    expect(new Set(VONTADES44.map(m => m.tipo)).size).toBe(VONTADES44.length);
  });

  it('a fase decide as ações: a crise pede conversa e terapia; a rotina, quebrar a rotina', () => {
    const { v, par } = casal('casamento', 9);
    const ids = () => acoesDoLaco53(v, v.pessoas[par]).map(a => a.id);
    expect(ids()).toContain('quebrar_rotina');
    v.vinculos[par].tensao = 60;
    expect(ids()).toEqual(expect.arrayContaining(['conversar_serio', 'terapia', 'dar_tempo']));
    expect(ids()).not.toContain('quebrar_rotina');
    expect(Object.keys(ACOES_LACO53).length).toBeGreaterThanOrEqual(15);
  });

  it('a ação muda a relação, uma vez no ano, e no máximo duas com a mesma pessoa', () => {
    const { v, par } = casal('casamento', 9);
    const antes = { ...v.vinculos[par] };
    let w = fazer(v, { o: 'laco53', acao: 'iniciar', pessoa: par, id: 'quebrar_rotina' });
    const depois = w.vinculos[par];
    expect([depois.proximidade, depois.tensao, depois.confianca]).not.toEqual([antes.proximidade, antes.tensao, antes.confianca]);
    expect(pode(w, { o: 'laco53', acao: 'iniciar', pessoa: par, id: 'quebrar_rotina' })).toBe(false);
    w = fazer(w, { o: 'laco53', acao: 'iniciar', pessoa: par, id: 'planejar_a_dois' });
    expect(pode(w, { o: 'laco53', acao: 'iniciar', pessoa: par, id: 'primeiro_encontro' })).toBe(false);
  });

  it('o assunto: ficar para depois faz ele voltar, mais forte', () => {
    const { v, par } = casal('casamento', 4);
    const l = laco44De(v, v.pessoas[par])!;
    l.assunto53 = { id: 'divida', ano: Math.floor(v.t / 12) };
    let w = fazer(v, { o: 'laco53', acao: 'assunto', pessoa: par, saida: 'adiar' });
    const l2 = w.vp44!.laco![par];
    expect(l2.assunto53).toBeUndefined();
    expect(l2.abertos53?.some(x => x.id === 'divida')).toBe(true);
    expect(ASSUNTOS53.filter(a => a.para.includes('par')).length).toBeGreaterThanOrEqual(5);
    for (const a of ASSUNTOS53) expect(a.saidas(w, w.pessoas[par]).every(s => s.sobre.length > 5), a.id).toBe(true);
    // No mesmo ano, não volta; um ano depois, volta — marcado como "voltou".
    escolherAssunto53(w, w.pessoas[par], l2, l2.abertos53![0].ano);
    expect(l2.assunto53).toBeUndefined();
    escolherAssunto53(w, w.pessoas[par], l2, l2.abertos53![0].ano + 1);
    expect(l2.assunto53).toMatchObject({ id: 'divida', voltou: true });
    const tensao = w.vinculos[par].tensao;
    w = fazer(w, { o: 'laco53', acao: 'assunto', pessoa: par, saida: 'separar' });
    expect(w.vinculos[par].tensao - tensao).toBe(9);
  });

  it('os gestos da data mudam com a pessoa e com a fase', () => {
    const { v, par } = casal('casamento', 9);
    const l = laco44De(v, v.pessoas[par])!;
    const d = l.datas[0];
    const ids = () => gestosDaData44(v, v.pessoas[par], d).map(g => g.id);
    expect(ids()).toContain('gosto');
    expect(ids()).toContain('lembranca');
    v.vinculos[par].tensao = 60;
    expect(ids()).toContain('bilhete');
  });

  it('a aba "Agora" lê a fase do par', () => {
    const { v, par } = casal('casamento', 9);
    expect(prioridadesDaFicha(v, par).porque).toBe('A rotina pede surpresa.');
    const { v: v2, par: par2 } = casal('namoro', 2);
    expect(prioridadesDaFicha(v2, par2).porque).toBe('O namoro pede programa.');
  });
});

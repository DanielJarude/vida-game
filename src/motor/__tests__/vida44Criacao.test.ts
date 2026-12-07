/** VIDA 44 · a criação: as idades, o jeito que aparece, os marcos com escolha, o jeito da casa, o soltar e quem virou. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { cria44De, efeitoNoJeito44, escolhasDoMarco44, fase44, leituraDoRumo44, MODELOS44 } from '../v44/criacao/criacao44';
import type { Pessoa, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));

function familia(idadeFilho: number, semente = 4441): { v: Vida; id: string } {
  let id = '';
  const v = transacao(adulto(30 + idadeFilho, { semente, municipioId: 'sao-paulo-sp' }), x => { x.financas.conta += 50000; id = comFilho(x, idadeFilho, { genero: 'feminino' }).p.id; }).vida;
  return { v, id };
}

describe('VIDA 44 · a criação', () => {
  it('as idades e o jeito: aos 8, três traços já apareceram; aos 2, um', () => {
    expect(fase44(1)).toBe('bebe');
    expect(fase44(4)).toBe('pequena');
    expect(fase44(9)).toBe('escola');
    expect(fase44(15)).toBe('adolescencia');
    expect(fase44(18)).toBeUndefined();
    const a = familia(8);
    expect(cria44De(a.v, a.v.pessoas[a.id])!.jeito.map(j => j.id)).toEqual(['extroversao', 'afabilidade', 'responsabilidade']);
    const b = familia(2, 4442);
    expect(cria44De(b.v, b.v.pessoas[b.id])!.jeito).toHaveLength(1);
  });

  it('o ano: até dois momentos da idade; decidir vale uma vez e mexe no rumo', () => {
    const { v, id } = familia(9);
    const c = cria44De(v, v.pessoas[id])!;
    expect(c.marcos.length).toBeGreaterThanOrEqual(1);
    expect(c.marcos.length).toBeLessThanOrEqual(2);
    for (const m of c.marcos) { const mod = MODELOS44.find(x => x.tipo === m.tipo)!; expect(m.idade).toBeGreaterThanOrEqual(mod.de); expect(m.idade).toBeLessThanOrEqual(mod.ate); }
    const m = c.marcos[0];
    const e = escolhasDoMarco44(v, v.pessoas[id], m)[0];
    const antes = { ...c.rumo };
    const w = executar(v, P({ o: 'criacao44', acao: 'marco', pessoa: id, id: m.id, escolha: e.id })).vida;
    const c2 = w.vp44!.cria[id];
    expect(c2.marcos[0].feito?.escolha).toBe(e.id);
    expect(c2.rumo).not.toEqual(antes);
    expect(pode(w, { o: 'criacao44', acao: 'marco', pessoa: id, id: m.id, escolha: e.id })).toBe(false);
  });

  it('o mesmo jeito de responder cai diferente em cada criança', () => {
    const { v, id } = familia(9);
    const p = v.pessoas[id];
    const firme = MODELOS44.find(m => m.tipo === 'nota')!.escolhas(v, p, 2020).find(e => e.estilo === 'firme')!;
    const sens: Pessoa = { ...p, temperamento: { ...p.temperamento, estabilidade: -0.6, responsabilidade: 0 } };
    const tranq: Pessoa = { ...p, temperamento: { ...p.temperamento, estabilidade: 0.6, responsabilidade: 0 } };
    expect(efeitoNoJeito44(sens, firme).autoestima!).toBeLessThan(efeitoNoJeito44(tranq, firme).autoestima!);
  });

  it('o ano sem decidir se resolve pelo jeito da casa, e vira página do livro', () => {
    const { v: v0, id } = familia(5);
    const ano = cria44De(v0, v0.pessoas[id])!.ano;
    const v = viver(v0, 1);
    const c = v.vp44!.cria[id];
    const l = c.livro.find(x => x.ano === ano);
    expect(l).toBeDefined();
    expect(l!.linhas.every(x => /sem você decidir/.test(x.resultado))).toBe(true);
    expect(Object.values(c.estilos).reduce((a, b) => a + (b ?? 0), 0)).toBeGreaterThan(0);
    expect(c.ano).not.toBe(ano);
  });

  it('o soltar: a escolha da profissão é decisão dela; proibir aos 16 costuma sair pela culatra', () => {
    let dele = 0, contra = 0;
    for (let s = 0; s < 8; s++) {
      const { v, id } = familia(16, 4450 + s);
      const c = cria44De(v, v.pessoas[id])!;
      const m = c.marcos.find(x => x.tipo === 'profissao');
      if (!m) continue;
      expect(m.dele).toBe(true);
      dele++;
      const w = executar(v, P({ o: 'criacao44', acao: 'marco', pessoa: id, id: m.id, escolha: 'proibir' })).vida;
      if (/mesmo assim/.test(w.vp44!.cria[id].marcos.find(x => x.id === m.id)!.feito!.texto)) contra++;
    }
    expect(dele).toBeGreaterThan(0);
    expect(contra).toBeGreaterThan(0);
  });

  it('aos 18, quem virou: traços em palavras, e a criação dá lugar ao laço', () => {
    const { v: v0, id } = familia(17);
    cria44De(v0, v0.pessoas[id]);
    v0.vp44!.cria[id].rumo = { confianca: 60, autonomia: 40, limite: -40, autoestima: 10 };
    const confAntes = v0.vinculos[id].confianca;
    const v = viver(v0, 1);
    const c = v.vp44!.cria[id];
    expect(c.quem).toBeDefined();
    expect(c.quem!.tracos).toContain('conta as coisas para você');
    expect(c.quem!.tracos).toContain('vive no improviso');
    expect(v.vinculos[id].confianca).toBeGreaterThanOrEqual(confAntes);
    expect(leituraDoRumo44(c.rumo)[0].eixo).toBe('confianca');
    expect(pode(v, { o: 'criacao44', acao: 'marco', pessoa: id, id: 'x', escolha: 'y' })).toBe(false);
  });
});

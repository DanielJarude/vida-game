/** VIDA 54 · a criação mais funda: cinco graus por traço, o gosto, o medo, o talento, os marcos do jeito e o curso que vem do talento. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar54';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, type Acao } from '../acoes';
import { cria44De, grauDoJeito44, JEITOS44, MODELOS44, tracoDoJeito44 } from '../v44/criacao/criacao44';
import { MODELOS54, quarto54, TALENTOS54, x54De } from '../v54/criacao/criacao54';
import { CURSOS_NPC } from '../sistemas/filhos';
import type { Temperamento, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function familia(idade: number, temp: Partial<Temperamento> = {}, semente = 5441): { v: Vida; id: string } {
  let id = '';
  const v = transacao(adulto(30 + idade, { semente, municipioId: 'sao-paulo-sp' }), x => {
    x.financas.conta += 80000;
    delete x.vp44;
    const p = comFilho(x, idade, { genero: 'feminino' }).p;
    id = p.id;
    p.temperamento = { extroversao: 0, afabilidade: 0, responsabilidade: 0, abertura: 0, estabilidade: 0, ...temp };
  }).vida;
  return { v, id };
}
/** Os tipos de marco que uma criança vive dos 2 aos 17 (refazendo o ano a cada idade). */
function anosDe(temp: Partial<Temperamento>, semente: number): string[] {
  const { v, id } = familia(2, temp, semente);
  const tipos: string[] = [];
  let w = v;
  for (let i = 2; i <= 17; i++) {
    w = transacao(w, x => { x.t += 12; x.pessoas[id].tNasc = x.t - i * 12 - 1; const c = cria44De(x, x.pessoas[id])!; tipos.push(...c.marcos.map(m => m.tipo)); }).vida;
  }
  return tipos;
}

describe('VIDA 54 · a criação mais funda', () => {
  it('cinco graus por traço, com nome em cada um (o meio também)', () => {
    expect([0.8, 0.4, 0, -0.4, -0.8].map(grauDoJeito44)).toEqual([2, 1, 0, -1, -2]);
    const { v, id } = familia(14, { extroversao: 0.8, afabilidade: -0.8, responsabilidade: 0.1 });
    const p = v.pessoas[id];
    const nomes = (['extroversao', 'afabilidade', 'responsabilidade'] as const).map(e => tracoDoJeito44(p, JEITOS44.find(j => j.id === e)!).nome);
    expect(nomes).toEqual(['elétrica', 'brigona', 'faz quando lembra']);
    for (const j of JEITOS44) expect(new Set([j.muitoAlto, j.alto, j.meio, j.baixo, j.muitoBaixo]).size).toBe(5);
  });

  it('o gosto aos 2, o medo aos 3, o talento entre 5 e 8 — e o quarto desenha os três', () => {
    const a = familia(1, {}, 5442);
    expect(quarto54(a.v, a.v.pessoas[a.id]).gosto).toBeUndefined();
    const b = familia(9, { abertura: 0.7 }, 5443);
    cria44De(b.v, b.v.pessoas[b.id]);
    const q = quarto54(b.v, b.v.pessoas[b.id]);
    expect(q.gosto).toBeDefined();
    expect(q.medo).toBeDefined();
    expect(q.talento).toBeDefined();
  });

  it('o jeito decide os anos: a elétrica e a tímida vivem situações diferentes; pouca repetição', () => {
    const eletrica = anosDe({ extroversao: 0.85, afabilidade: -0.5, responsabilidade: -0.7 }, 5450);
    const timida = anosDe({ extroversao: -0.85, afabilidade: 0.6, responsabilidade: 0.8, estabilidade: -0.7 }, 5450);
    const doJeito = (xs: string[]) => xs.filter(t => MODELOS54.some(m => m.tipo === t));
    expect(doJeito(eletrica).length).toBeGreaterThanOrEqual(6);
    expect(doJeito(timida).length).toBeGreaterThanOrEqual(6);
    expect(doJeito(eletrica).some(t => t.startsWith('agitado') || t.startsWith('eletrico'))).toBe(true);
    expect(doJeito(timida).some(t => t.startsWith('timido'))).toBe(true);
    expect(doJeito(timida).some(t => t.startsWith('agitado') || t.startsWith('eletrico'))).toBe(false);
    // Em dezesseis anos, nenhum marco aparece mais de duas vezes.
    for (const xs of [eletrica, timida]) {
      const conta: Record<string, number> = {};
      for (const t of xs) conta[t] = (conta[t] ?? 0) + 1;
      expect(Math.max(...Object.values(conta))).toBeLessThanOrEqual(2);
    }
    expect(MODELOS44.length).toBeGreaterThanOrEqual(21 + 50);
  });

  it('cultivar o talento conta; cultivado, vira o curso que a filha procura', () => {
    const { v, id } = familia(7, { abertura: 0.7 }, 5444);
    const c = cria44De(v, v.pessoas[id])!;
    x54De(c).talento = 'desenho'; x54De(c).cultivo = 0;
    c.marcos = [{ id: `${id}_talento_aparece_2000`, tipo: 'talento_aparece', idade: 7, mes: 4, titulo: 'Um talento aparece' }];
    const w = executar(v, P({ o: 'criacao44', acao: 'marco', pessoa: id, id: `${id}_talento_aparece_2000`, escolha: 'aula' })).vida;
    expect(w.vp44!.cria[id].x54!.cultivo).toBe(2);
    const z = transacao(w, x => { x.vp44!.cria[id].x54!.cultivo = 4; x.vp44!.cria[id].ano = -1; x.pessoas[id].tNasc = x.t - 16 * 12 - 1; cria44De(x, x.pessoas[id]); }).vida;
    const idx = z.fatos[`fil_curso_talento_${id}`];
    expect(idx).toBeDefined();
    expect(TALENTOS54.find(t => t.id === 'desenho')!.cursos).toContain(CURSOS_NPC[idx]);
  });

  it('enfrentar o medo junto pode fazê-lo passar; o quarto tira o medo do desenho', () => {
    let passou = 0;
    for (let s = 0; s < 12; s++) {
      const { v, id } = familia(7, {}, 5460 + s);
      const c = cria44De(v, v.pessoas[id])!;
      x54De(c).medo = 'cachorro'; delete x54De(c).medoFim;
      c.marcos = [{ id: `${id}_medo_enfrentar_2000`, tipo: 'medo_enfrentar', idade: 7, mes: 4, titulo: 'A chance de enfrentar' }];
      const w = executar(v, P({ o: 'criacao44', acao: 'marco', pessoa: id, id: `${id}_medo_enfrentar_2000`, escolha: 'junto' })).vida;
      if (quarto54(w, w.pessoas[id]).medo?.passou) passou++;
    }
    expect(passou).toBeGreaterThanOrEqual(4);
    expect(passou).toBeLessThan(12);
  });
});

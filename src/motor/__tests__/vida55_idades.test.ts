/** VIDA 55 · bloco 2: a idade é a do dia do acontecimento, e o ano do título cobre os dois do calendário (itens 1, 4, 7, 22, 26, 37, 38, 61, 69, 81, 103). */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viverAte } from './ajuda';
import { anoDe, idadeEm } from '../tempo';
import { oQue } from '../sistemas/boatos29';
import { anosDaBiografia } from '../../ui/apresentar';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); });
const vidas: Vida[] = [];
beforeAll(() => { for (let s = 0; s < 14; s++) vidas.push(viverAte(nova({ semente: 8100 + s, municipioId: 'guarulhos-sp' } as never), 60)); });

describe('VIDA 55 · idades e anos', () => {
  it('"pela primeira vez, aos N" usa a idade na data do nascimento', () => {
    let n = 0;
    const olha = (v: Vida) => { for (const e of v.biografia) { const m = /(?:Pai|Mãe) pela primeira vez, aos (\d+)/.exec(e.texto); if (m) { n++; expect(Number(m[1])).toBe(idadeEm(v.eu.tNasc, e.t)); } } };
    vidas.forEach(olha);
    // Quem não tenta raramente tem filhos (7 de 40 vidas): procura até achar um nascimento.
    for (let k = 14; k < 60 && n === 0; k++) olha(viverAte(nova({ semente: 8100 + k, municipioId: 'guarulhos-sp' } as never), 60));
    expect(n).toBeGreaterThan(0);
  });
  it('o bicho não passa mais anos junto do que viveu, nem do que você tem', () => {
    let n = 0;
    for (const v of vidas) for (const e of v.biografia) { const m = /morreu em \w+, aos (\d+) anos.*Foram (\d+) anos juntos/.exec(e.texto); if (m && e.evento?.pessoaId && v.pessoas[e.evento.pessoaId]?.especie) { n++; expect(Number(m[2])).toBeLessThanOrEqual(Number(m[1])); expect(Number(m[2])).toBeLessThanOrEqual(Math.max(1, idadeEm(v.eu.tNasc, e.t))); } }
    expect(n).toBeGreaterThan(0);
  });
  it('a notícia de uma perda não ganha "você", nem se repete por parente', () => {
    expect(oQue({ texto: 'o cachorro Faísca da família morreu' })).toBe('o cachorro Faísca da família morreu');
    for (const v of vidas) { const x = v.biografia.filter(e => /^A notícia de que/.test(e.texto)).map(e => e.texto.replace(/ chegou a .*/, '')); expect(new Set(x).size).toBe(x.length); }
  });
  it('o título do ano cobre o ano em que cada coisa aconteceu', () => {
    for (const v of vidas) for (const a of anosDaBiografia(v)) for (const e of a.entradas) { const [x, y] = a.calendario.split('–'); const de = Number(x), ate = y ? de + 1 : de; expect(anoDe(e.t) >= de && anoDe(e.t) <= ate, `${a.calendario}: ${anoDe(e.t)} ${e.texto}`).toBe(true); }
  });
});

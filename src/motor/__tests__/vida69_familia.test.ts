/** VIDA 69 · o diário e as cartas, as tradições de família e os objetos com história: regras, o passar dos anos e a troca de geração. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar69';
import { disponibilidade, executar, type Acao } from '../acoes';
import { idade, vinculosVivos } from '../nucleo';
import { podeTentar } from '../plausibilidade';

import { continuarComo } from '../sistemas/sucessao';
import type { Pessoa, Vida } from '../tipos';
import { anoDasCartas69, cartasChegadas69 } from '../v69/cartas69';
import { anoDasReliquias69, reliquias69De, valorDaReliquia69, type Reliquia69 } from '../v69/reliquias69';
import { anoDasTradicoes69, tradicoesVivas69, type Tradicao69 } from '../v69/tradicoes69';
import { adulto } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op } as unknown as Acao);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const faz = (v: Vida, op: object) => executar(v, A(op)).vida;
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
const base = (i = 40, semente = 3) => { const v = livre(adulto(i, { semente, municipioId: 'sao-paulo-sp' })); v.tradicoes69 = undefined; v.reliquias69 = undefined; v.cartas69 = undefined; return v; };
function comFilho(v: Vida, id: string, anos: number, casa = true): Pessoa {
  const p = structuredClone(Object.values(v.pessoas).find(x => x.vivo && !x.especie)!); p.nome = id === 'fa' ? 'Lia' : id === 'fb' ? 'Davi' : 'Rosa'; p.parceiroId = undefined;
  p.id = id; p.tNasc = v.t - anos * 12; p.municipioId = v.moradia.municipioId; p.vivo = true;
  v.pessoas[id] = p;
  v.vinculos[id] = { ...structuredClone(Object.values(v.vinculos)[0]), pessoaId: id, parentesco: 'filho', convivio: casa ? ['casa'] : [], proximidade: 80, confianca: 70, tensao: 5, historia: [], romance: undefined, ruptura: undefined } as never;
  return p;
}
const relogio = (de: string): Reliquia69 => ({ id: 'r1', tipo: 'relogio', nome: 'relógio de pulso', preco: 1800, donos: [{ nome: de, de: 1950, ate: 2000 }, { nome: 'Eu', de: 2000 }], viu: [] });

describe('cartas e diário', () => {
  it('a carta fecha hoje, só chega na idade certa e mostra como a vida estava', () => {
    let v = faz(base(20), { o: 'carta69', acao: 'escrever', texto: '  Não esquece do mar.  ', aos: 40 });
    expect(v.cartas69!.cartas[0]).toMatchObject({ texto: 'Não esquece do mar.', aos: 40, foto: { idade: 20 } });
    v = structuredClone(v); v.t += 19 * 12; anoDasCartas69(v);
    expect(cartasChegadas69(v)).toHaveLength(0);
    v.t += 12; anoDasCartas69(v);
    expect(idade(v)).toBe(40);
    const c = cartasChegadas69(v)[0], antes = v.mente.felicidade;
    v = faz(livre(v), { o: 'carta69', acao: 'fim', id: c.id, como: 'guardar' });
    expect(v.mente.felicidade).toBeGreaterThanOrEqual(antes);
    expect(v.cartas69!.cartas[0]).toMatchObject({ lida: 'guardar', texto: 'Não esquece do mar.' });
    expect(cartasChegadas69(v)).toHaveLength(0);
  });
  it('limites: vazio não vale, idade passada não vale, três fechadas no máximo, uma página por ano', () => {
    let v = base(20);
    expect(pode(v, { o: 'carta69', acao: 'escrever', texto: '   ', aos: 40 })).toBe(false);
    expect(pode(v, { o: 'carta69', acao: 'escrever', texto: 'oi', aos: 18 })).toBe(false);
    for (const aos of [30, 40, 50]) v = faz(v, { o: 'carta69', acao: 'escrever', texto: 'x'.repeat(5000), aos });
    expect(v.cartas69!.cartas.every(c => c.texto.length === 800)).toBe(true);
    expect(pode(v, { o: 'carta69', acao: 'escrever', texto: 'oi', aos: 60 })).toBe(false);
    v = faz(v, { o: 'carta69', acao: 'diario', texto: 'Hoje choveu.' });
    expect(pode(v, { o: 'carta69', acao: 'diario', texto: 'De novo.' })).toBe(false);
  });
});

describe('tradições de família', () => {
  it('cresce com gente à mesa, morre com a mesa vazia e é o filho que aprendeu quem leva', () => {
    let v = base(45, 5); comFilho(v, 'fa', 20); comFilho(v, 'fb', 12);
    v = faz(v, { o: 'tradicao69', acao: 'comecar', id: 'domingo' });
    v = faz(v, { o: 'tradicao69', acao: 'ensinar', id: 'domingo', pessoa: 'fa' });
    const f0 = v.tradicoes69![0].forca;
    v.t += 12; anoDasTradicoes69(v);
    expect(v.tradicoes69![0].forca).toBeGreaterThan(f0);
    v.vinculos.fa.convivio = []; v.vinculos.fa.proximidade = 100; v.pessoas.fa.tNasc = v.t - 30 * 12;
    const levou = Array.from({ length: 12 }, (_, k) => { const x = structuredClone(v); x.t += 12 * k; anoDasTradicoes69(x); return x.tradicoes69![0].levaram.includes('fa'); }).filter(Boolean).length;
    expect(levou).toBeGreaterThan(6);
    for (const x of vinculosVivos(v)) { x.vin.convivio = []; x.p.municipioId = 'recife-pe'; }
    for (let k = 0; k < 12; k++) { v.t += 12; anoDasTradicoes69(v); }
    expect(tradicoesVivas69(v)).toHaveLength(0);
    expect(v.biografia.some(e => /mesa foi ficando vazia/.test(e.texto))).toBe(true);
  });
  it('a dos mais velhos: aprendida, fica com você; não aprendida, acaba com quem sabia', () => {
    const v = base(30, 7), av = comFilho(v, 'avo1', 80); v.vinculos.avo1.parentesco = 'avo';
    v.tradicoes69 = [{ id: 'receita', desde: 0, dona: 'avo1', de: av.nome, forca: 65, sabem: ['avo1'], vezes: {}, levaram: [], geracoes: 1 } as Tradicao69];
    const com = structuredClone(faz(v, { o: 'tradicao69', acao: 'aprender', id: 'receita' })), sem = structuredClone(v);
    for (const x of [com, sem]) { x.t += 12; x.pessoas.avo1.vivo = false; x.pessoas.avo1.tMorte = x.t - 1; anoDasTradicoes69(x); }
    expect(com.tradicoes69![0]).toMatchObject({ dona: 'eu', geracoes: 2 });
    expect(sem.tradicoes69![0].fim).toBe(sem.t);
  });
});

describe('objetos com história', () => {
  it('usar guarda os marcos; vender dá o dinheiro e magoa os filhos; entregar passa de mão e volta se quem recebeu morre', () => {
    let v = base(45, 9); comFilho(v, 'fa', 20); v.reliquias69 = [relogio('Avô')];
    v = structuredClone(faz(v, { o: 'reliquia69', acao: 'usar', id: 'r1' }));
    v.t += 12; v.biografia.push({ id: 'x1', t: v.t - 2, texto: 'Mudou de país.', relevancia: 'marco', tema: 'lugar' } as never); anoDasReliquias69(v);
    expect(v.reliquias69![0].viu.slice(-1)[0].texto).toBe('Mudou de país.');
    const valor = valorDaReliquia69(v, v.reliquias69![0]), vendida = faz(v, { o: 'reliquia69', acao: 'vender', id: 'r1' });
    expect(vendida.financas.conta - v.financas.conta).toBeCloseTo(valor, 0);
    expect(vendida.vinculos.fa.tensao).toBeGreaterThan(v.vinculos.fa.tensao);
    expect(reliquias69De(vendida)).toHaveLength(0);
    const e = structuredClone(faz(v, { o: 'reliquia69', acao: 'entregar', id: 'r1', pessoa: 'fa' }));
    expect(reliquias69De(e)).toHaveLength(0);
    e.pessoas.fa.vivo = false; anoDasReliquias69(e);
    expect(reliquias69De(e)[0].donos.map(d => d.nome)).toEqual(['Avô', 'Eu', e.pessoas.fa.nome, e.eu.nome]);
  });
});

describe('a troca de geração', () => {
  it('o relógio, a receita aprendida, a carta fechada e o diário chegam a quem continua; e a vida segue em JSON', () => {
    const v = base(70, 11); comFilho(v, 'fa', 40, false); comFilho(v, 'fb', 38, false);
    v.reliquias69 = [relogio('Avô'), { ...relogio('Avó'), id: 'r2', com: 'fb' }];
    v.tradicoes69 = [{ id: 'receita', desde: 0, dona: 'eu', de: 'Rosa', forca: 70, sabem: ['eu', 'fa'], vezes: {}, levaram: [], geracoes: 2 }, { id: 'jogos', desde: 0, dona: 'eu', forca: 70, sabem: ['eu'], vezes: {}, levaram: [], geracoes: 1 }];
    v.cartas69 = { diario: [{ t: v.t - 24, idade: 68, texto: 'Uma página.' }], cartas: [{ id: 'c', t: v.t - 12, aos: 80, texto: 'Fechada.', foto: { idade: 69, lugar: 'São Paulo', felicidade: 60 } }] };
    v.morte = { t: v.t, causa: 'causa natural' } as never;
    const nome = v.eu.nome, r = continuarComo(v, 'fa');
    expect(r.erro).toBeUndefined();
    const n = r.vida;
    expect(reliquias69De(n).map(x => x.donos.map(d => d.nome))).toEqual([['Avô', 'Eu', n.eu.nome]]);
    expect(tradicoesVivas69(n)).toHaveLength(1);
    expect(tradicoesVivas69(n)[0]).toMatchObject({ id: 'receita', geracoes: 3, dona: 'eu' });
    expect(n.cartas69!.legado![0]).toMatchObject({ de: nome, cartas: [{ texto: 'Fechada.' }], paginas: [{ texto: 'Uma página.' }] });
    expect(n.cartas69!.diario).toHaveLength(0);
    expect(JSON.parse(JSON.stringify(n)).reliquias69).toEqual(n.reliquias69);
    const d = structuredClone(n); d.t += 12; anoDasReliquias69(d);
    expect(d.reliquias69).toHaveLength(1); // quem morreu não "deixa" um segundo objeto que nunca existiu
  });
});

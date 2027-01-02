/** VIDA 76 · o que já foi lido não volta antes do inédito: na mesma vida e de uma vida para a outra. */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { criarVida } from '../criacao';
import { ineditoNoLugar76, preparar } from '../conteudo/motor';
import { CATALOGO } from '../conteudo/catalogo';
import { CENAS76 } from '../dados76/cenas76';
import { FALAS76, RESPOSTAS76 } from '../dados76/falas76';
import { LINHA76 } from '../dados76/linha76';
import { ANIVERSARIO76, CHAMADOS76, CONVITE76, NOTICIAS76, REENCONTRO76, SAUDADE76 } from '../dados76/recados76';
import { FALAS17 } from '../dados17/celular/catalogo17';
import { RESPOSTAS21 } from '../dados21/celular/falas21';
import { criarRng } from '../rng';
import { escrever } from '../nucleo';
import { interpretar, lerEstatisticas, registrarLidos76 } from '../save';
import { variar55 } from '../v55/texto/variar55';
import { escolher76, fatorDaNovidade76, lidosParaAProxima76, marcarLido76, quandoLido76 } from '../v76/lido76';
import { cena76, variar76 } from '../v76/variar76';

const gaveta = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, x: string) => void m.set(k, x), removeItem: (k: string) => void m.delete(k) }; };
const XS = ['a', 'b', 'c', 'd', 'e'];

describe('a memória do que já foi lido', () => {
  it('passa por todas as frases antes de repetir, e a primeira a voltar é a mais antiga', () => {
    const v = adulto(30, { semente: 3 }), saiu = XS.map(() => escolher76(v, 'x', XS));
    expect(new Set(saiu).size).toBe(5);
    expect(escolher76(v, 'x', XS)).toBe(saiu[0]);
  });
  it('a vida seguinte começa pelo que a anterior não leu', () => {
    const a = adulto(30, { semente: 4 }), lidas = [escolher76(a, 'x', XS), escolher76(a, 'x', XS), escolher76(a, 'x', XS)], g = gaveta();
    registrarLidos76(a, g as never); registrarLidos76(a, g as never);
    const antes = lerEstatisticas(g as never).lidos76!;
    expect(new Set(antes).size).toBe(antes.length);
    const b = criarVida({ nome: 'Ana', sobrenome: 'Lima', genero: 'feminino', municipioId: 'recife-pe', semente: 9, lidos76: antes });
    const nova = [escolher76(b, 'x', XS), escolher76(b, 'x', XS)];
    expect(nova.some(x => lidas.includes(x))).toBe(false);
    expect(lidas).toContain(escolher76(b, 'x', XS));
  });
  it('sobrevive ao salvar e abrir; torta, o save é recusado com motivo', () => {
    const v = adulto(30, { semente: 5 }); marcarLido76(v, 'k');
    const r = interpretar(JSON.stringify(v)); expect(r.tipo).toBe('ok');
    if (r.tipo === 'ok') expect(quandoLido76(r.vida, 'k')).toBeGreaterThan(0);
    expect(interpretar(JSON.stringify({ ...v, lidos76: { aqui: [1] } })).tipo).not.toBe('ok');
  });
  it('tem teto', () => {
    const v = adulto(30, { semente: 6 }); for (let k = 0; k < 2000; k++) marcarLido76(v, `k${k}`);
    expect(v.lidos76!.aqui.length).toBeLessThanOrEqual(1500);
    expect(lidosParaAProxima76(v, Array.from({ length: 4000 }, (_, k) => `z${k}`)).length).toBeLessThanOrEqual(3000);
  });
});

describe('as situações', () => {
  it('a que já veio dá a vez a uma do mesmo tipo que nunca veio', () => {
    const v = adulto(35, { semente: 8 }), r = criarRng(2);
    const x = CATALOGO.filter(c => c.tipo === 'decisao' && !c.prioritario && !c.garantido).map(c => ({ c, ctx: preparar(c, v, r)! })).find(y => y.ctx)!;
    expect(ineditoNoLugar76(v, x)).toBe(x);
    v.ocorrencias.push({ id: x.c.id, t: v.t - 120, idade: 25 });
    const y = ineditoNoLugar76(v, x)!;
    expect(y.c.id).not.toBe(x.c.id); expect(y.c.tipo).toBe('decisao');
    expect(v.ocorrencias.some(o => o.id === y.c.id)).toBe(false);
  });
  it('pesa menos a cada volta, e nunca zero', () => {
    const v = adulto(30, { semente: 9 }); expect(fatorDaNovidade76(v, 'q', 0)).toBe(1);
    expect(fatorDaNovidade76(v, 'q', 1)).toBeLessThan(1);
    v.lidos76 = { antes: ['s:q'], aqui: [] }; expect(fatorDaNovidade76(v, 'q', 0)).toBeLessThan(0.2);
    expect(fatorDaNovidade76(v, 'q', 9)).toBeGreaterThan(0);
  });
});

describe('os textos', () => {
  it('a primeira vida lê a frase de sempre na primeira vez; a segunda vida, outra', () => {
    const f = 'Mais uma dívida velha caducou.', a = adulto(40, { semente: 10 }); for (const k of Object.keys(a.fatos)) if (k.startsWith('var55_')) delete a.fatos[k]; delete a.lidos76; // VIDA 77: a vida de teste não pode já ter lido a frase
   
    expect(variar55(a, f)).toBe(f); const depois = [variar55(a, f), variar55(a, f)]; expect(new Set([f, ...depois]).size).toBe(3);
    const b = adulto(40, { semente: 11 }); b.lidos76 = { antes: lidosParaAProxima76(a), aqui: [] };
    expect([f, ...depois]).not.toContain(variar55(b, f));
  });
  it('os nomes passam para a versão nova, e nenhuma marca sobra na tela', () => {
    const v = adulto(40, { semente: 12 });
    for (const x of ['Bia perdeu o emprego e pediu ajuda: uma indicação.', 'Bia chamou você para um show.']) for (let k = 0; k < 6; k++) { const s = variar76(v, 'chamado', CHAMADOS76, x); expect(s).toContain('Bia'); expect(s).not.toMatch(/\$\d|\{/); }
    for (let k = 0; k < 7; k++) { const s = cena76(v, 'luto_despedida', 'O telefone tocou de madrugada. Quando você chegou, já não havia o que fazer por Rui. Ana está na estrada. A despedida é amanhã.'); expect(s).toContain('Rui'); expect(s).toContain('Ana está na estrada. A despedida é amanhã.'); expect(s).not.toMatch(/\$\d/); }
    escrever(v, { texto: 'Reencontrou Bia depois de anos.', relevancia: 'cotidiano', tema: 'amizade' }); expect(v.biografia[v.biografia.length - 1].texto).toContain('Bia');
  });
  it('não há frase dobrada, vazia nem com marca desconhecida', () => {
    const listas: string[][] = [...Object.entries(FALAS76).map(([k, f]) => [...Object.values(f).flat(), ...Object.values(FALAS17[k]).flat()]), ...Object.entries(RESPOSTAS76).flatMap(([k, f]) => Object.entries(f).map(([r, xs]) => [...xs!, ...(RESPOSTAS21[k][r as 'geral'] ?? [])])),
      ...Object.values(SAUDADE76), ...Object.values(CONVITE76), ...Object.values(ANIVERSARIO76) as string[][], REENCONTRO76, ...[...NOTICIAS76, ...CHAMADOS76, ...LINHA76, ...Object.values(CENAS76).flat()].map(x => x.outras)];
    for (const l of listas) {
      expect(new Set(l).size, l[0]).toBe(l.length);
      for (const s of l) { expect(s.trim().length).toBeGreaterThan(0); for (const m of s.match(/\{[^}]*\}/g) ?? []) expect(['{po}', '{o}', '{eu}', '{idade}', '{marco}', '{feito}', '{assunto}', '{programa}', '{v}', '{n}', '{q}', '{de}', '{anos}', '{sv}', '{trat}', '{senhor}', '{sr}', '{nome}'], s).toContain(m); }
    }
  });
});

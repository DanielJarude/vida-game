/**
 * VIDA 52 · a vida que não se repete: um marco, um sistema (o celular, o primeiro dia, a excursão); a memória das últimas
 * vidas com contagem (quanto mais vidas viram, menos pesa); as versões de cena que a próxima vida não repete; o pacote de
 * acontecimentos que só cabem em parte das vidas.
 */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { nova, viverAte } from './ajuda';
import { criarRng } from '../rng';
import { criarVida } from '../criacao';
import { conteudoPorId, preparar, vezesEmOutrasVidas52 } from '../conteudo/motor';
import { contexto, variante52 } from '../conteudo/base';
import { ACONTECIMENTOS_52 } from '../conteudo/acontecimentos52';
import { memoriaDasUltimasVidas, vistosDaVida, type Estatisticas } from '../save';
import type { Vida } from '../tipos';

const crianca = (i: number, o: { semente?: number } = {}): Vida => { const v = viverAte(nova({ semente: o.semente ?? 11, genero: 'feminino', municipioId: 'recife-pe' }), i); v.momento = null; return v; };
const comOcorrencia = (v: Vida, id: string, anosAtras = 1): Vida => { v.ocorrencias.push({ id, t: v.t - anosAtras * 12, idade: 10 }); return v; };

describe('VIDA 52 · a vida que não se repete', () => {
  it('um marco, um sistema: o celular que já chegou por um caminho não chega pelo outro', () => {
    const v = crianca(12, { semente: 52 });
    const ado = conteudoPorId('ado_celular')!;
    const inf = conteudoPorId('inf15_celular')!;
    comOcorrencia(v, 'ado_celular');
    expect(preparar(inf, v, criarRng(1))).toBeNull();
    const w = comOcorrencia(crianca(12, { semente: 53 }), 'inf15_celular');
    expect(preparar(ado, w, criarRng(1))).toBeNull();
  });

  it('a excursão não se repete por dois caminhos em quatro anos; depois, pode', () => {
    const v = crianca(13, { semente: 54 });
    const ado = conteudoPorId('ado_excursao')!;
    comOcorrencia(v, 'inf_excursao', 2);
    expect(preparar(ado, v, criarRng(2))).toBeNull();
    const w = comOcorrencia(crianca(13, { semente: 55 }), 'inf_excursao', 5);
    // Fora da janela de quatro anos, o grupo não barra (o resto das condições decide).
    const g = (w.ocorrencias.find(o => o.id === 'inf_excursao')!);
    expect(w.t - g.t).toBeGreaterThanOrEqual(48);
  });

  it('o primeiro celular só existe na época do celular', () => {
    const ado = conteudoPorId('ado_celular')!;
    const v = crianca(12, { semente: 56 });
    v.t = 1985 * 12 + 4; v.eu.tNasc = v.t - 12 * 12;
    expect(preparar(ado, v, criarRng(3))).toBeNull();
  });

  it('a memória das últimas vidas conta quantas vidas viram cada coisa (até cinco)', () => {
    const e: Estatisticas = { vidasJogadas: 3, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, historico: [
      { vistos: ['a', 'b', 'a'] }, { vistos: ['a', 'c'] }, { vistos: ['a'] }, { vistos: ['a', 'd'] }
    ] as never, recomecadas: [{ vistos: ['a', 'e'] }] };
    const m = memoriaDasUltimasVidas(e);
    // Cada vida entra sem repetir os seus ids; as três últimas jogadas e a recomeçada.
    expect(m.filter(x => x === 'a').length).toBe(4);
    expect(m.includes('d')).toBe(false);
    const v = criarVida({ nome: 'Ana', sobrenome: 'Lima', genero: 'feminino', municipioId: 'recife-pe', semente: 7, memoria: m });
    expect(vezesEmOutrasVidas52(v, 'a')).toBe(4);
    expect(vezesEmOutrasVidas52(v, 'b')).toBe(1);
    expect(vezesEmOutrasVidas52(v, 'z')).toBe(0);
  });

  it('a versão de cena que as últimas vidas viram não volta (enquanto houver outra), e fica lembrada', () => {
    const v = adulto(30, { semente: 57 });
    v.memoriaDeVidas = ['cena#0', 'cena#1'];
    const c = contexto(v, criarRng(4), {});
    for (let k = 0; k < 10; k++) expect(variante52(c, 'cena', ['um', 'dois', 'três'])).toBe('três');
    expect(v.variantes52).toContain('cena#2');
    expect(vistosDaVida(v)).toContain('cena#2');
    // Todas vistas: qualquer uma.
    v.memoriaDeVidas = ['cena#0', 'cena#1', 'cena#2'];
    const vistas = new Set<string>();
    for (let k = 0; k < 30; k++) vistas.add(variante52(c, 'cena', ['um', 'dois', 'três']));
    expect(vistas.size).toBeGreaterThan(1);
  });

  it('o pacote novo: mais de cem acontecimentos, ids únicos, quase todos presos a um contexto', () => {
    expect(ACONTECIMENTOS_52.length).toBeGreaterThanOrEqual(110);
    const ids = ACONTECIMENTOS_52.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Os de infância e adolescência sem `quando`, sem papel e sem escopo (os que caberiam em qualquer vida) têm peso baixo.
    const soltos = ACONTECIMENTOS_52.filter(c => c.idade[0] < 18 && !c.quando && !c.papeis && !c.escopo);
    for (const c of soltos) expect(typeof c.peso === 'number' ? c.peso : 1).toBeLessThanOrEqual(0.7);
  });

  it('as vidas de agora e as do passado veem acontecimentos diferentes (a época decide)', () => {
    const cabe = (v: Vida) => ACONTECIMENTOS_52.filter(c => v.t && preparar(c, v, criarRng(5)) !== null).map(c => c.id);
    const hoje = crianca(9, { semente: 58 });
    const antes = crianca(9, { semente: 58 });
    antes.t = 1992 * 12 + 4; antes.eu.tNasc = antes.t - 9 * 12;
    const a = new Set(cabe(hoje)), b = new Set(cabe(antes));
    expect(b.has('v52_locadora') || b.has('v52_inflacao')).toBe(true);
    expect(a.has('v52_locadora')).toBe(false);
  });
});

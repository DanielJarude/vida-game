/**
 * VIDA 57 · fase 19: o modo rápido. O mesmo motor roda (nenhum sistema desligado): a vida andada no modo rápido é igual,
 * campo por campo, à vida andada ano a ano com as mesmas respostas. Para no que pesa, resume o trecho, deixa sair.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { criarVida } from '../criacao';
import { idade, transacao } from '../nucleo';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import type { Momento, Vida } from '../tipos';
import { IDADES_DE_PARADA57, ROTINA57, TRECHO57, caminhoComum57, correrTrecho57, motivoEmPalavras57, passoRapido57, pesa57, resumoDoTrecho57 } from '../v57/rapido/rapido57';
import { vidaParaLer57 } from '../v57/link/resumo57';

const momento = (o: Partial<Momento>): Momento => ({ id: 'm', situacaoId: 'x', t: 0, titulo: 'T', texto: '', tema: 'lazer', papeis: {}, opcoes: [{ id: 'a', texto: 'A' }, { id: 'b', texto: 'B' }], ...o });
const bebe = (semente: number) => criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: 'feminino', municipioId: 'recife-pe', ano: 1970, semente });
const semMarca = (v: Vida) => { const { rapido57: _r, ...resto } = v; return JSON.stringify(resto); };
/** O jogador responde a decisão que pesa pelo mesmo caminho comum (para a comparação). */
const responder = (v: Vida) => executar(v, { tipo: 'decidir', opcaoId: caminhoComum57(v.momento!) ?? v.momento!.opcoes[0].id }).vida;

describe('VIDA 57 · o modo rápido', () => {
  it('o que pesa para; o dia a dia não; o caminho comum é a primeira opção livre que não manda tirar das aplicações', () => {
    expect(pesa57(momento({ tema: 'amor', situacaoId: 'rom_pedido_casamento' }))).toBe(true);
    expect(pesa57(momento({ tema: 'filhos' }))).toBe(true);
    expect(pesa57(momento({ tema: 'saude', situacaoId: 'sau_tratamento' }))).toBe(true);
    expect(pesa57(momento({ tema: 'trabalho', situacaoId: 'bio_marco_carreira' }))).toBe(true);
    expect(pesa57(momento({ tema: 'trabalho', situacaoId: 'car_situacao_12' }))).toBe(false);
    expect(pesa57(momento({ tema: 'lazer' }))).toBe(false);
    expect(pesa57(momento({ tema: 'amizade' }))).toBe(false);
    expect(ROTINA57.test('rom_crise')).toBe(false);
    expect(caminhoComum57(momento({}))).toBe('a');
    expect(caminhoComum57(momento({ opcoes: [{ id: 'a', texto: 'A', bloqueio: 'não dá' }, { id: 'b', texto: 'B', resgate: 500 }, { id: 'c', texto: 'C' }] }))).toBe('c');
    expect(caminhoComum57(momento({ opcoes: [{ id: 'a', texto: 'A', bloqueio: 'não dá' }, { id: 'b', texto: 'B', resgate: 500 }] }))).toBe('b');
    expect(caminhoComum57(momento({ opcoes: [{ id: 'a', texto: 'A', bloqueio: 'não dá' }] }))).toBeUndefined();
  });

  it('o mesmo motor roda: a vida do modo rápido é igual à vida andada ano a ano com as mesmas respostas', () => {
    let rapida = bebe(57201), normal = bebe(57201);
    expect(semMarca(rapida)).toBe(semMarca(normal));
    // No modo rápido: trechos, com o jogador respondendo o que pesa.
    for (let k = 0; k < 200 && idade(rapida) < 40 && !rapida.morte; k++) {
      const r = correrTrecho57(rapida);
      rapida = r.vida;
      if (r.parou === 'decisao') rapida = responder(rapida);
      expect(r.parou).not.toBe('aviso');
    }
    // Ano a ano, pelo motor de sempre, com as mesmas respostas.
    for (let k = 0; k < 4000 && !normal.morte && !(idade(normal) >= idade(rapida) && !normal.momento === !rapida.momento && normal.t === rapida.t && normal.biografia.length === rapida.biografia.length); k++) {
      if (normal.momento && !normal.desfecho13) { normal = responder(normal); continue; }
      normal = avancarAno(normal).vida;
    }
    expect(idade(rapida)).toBeGreaterThanOrEqual(40);
    expect(normal.t).toBe(rapida.t);
    expect(normal.biografia.map(e => e.texto)).toEqual(rapida.biografia.map(e => e.texto));
    const limpa = (v: Vida) => { const { rapido57: _r, desfecho13: _d, ...resto } = v; return JSON.stringify(resto); };
    expect(limpa(normal)).toBe(limpa(rapida));
    expect(rapida.rapido57!.anos).toBeGreaterThanOrEqual(40);
    expect(normal.rapido57).toBeUndefined();
    console.log(`[VIDA 57 · rápido] 40 anos: ${rapida.biografia.length} entradas iguais nas duas vidas; ${rapida.rapido57!.paradas} paradas no modo rápido`);
  }, 900000);

  it('para nas idades marcadas, nunca passa do trecho, e conta os anos e as paradas', () => {
    let v = bebe(57202);
    const paradas: { motivo: string; aos: number; anos: number }[] = [];
    for (let k = 0; k < 200 && idade(v) < 30 && !v.morte; k++) {
      const antes = v.rapido57?.paradas ?? 0;
      const r = correrTrecho57(v);
      v = r.vida;
      paradas.push({ motivo: r.parou, aos: idade(v), anos: r.anos });
      expect(r.anos).toBeLessThanOrEqual(TRECHO57);
      if (r.parou !== 'morte') expect(v.rapido57!.paradas).toBe(antes + 1);
      if (r.parou === 'decisao') { expect(pesa57(v.momento!)).toBe(true); v = responder(v); }
      if (r.parou === 'idade') { expect(v.momento).toBeFalsy(); expect(v.desfecho13).toBeFalsy(); expect(IDADES_DE_PARADA57).toContain(idade(v)); }
    }
    // Em cada idade marcada o jogo parou (pela idade, ou por uma decisão que pesa naquele ano).
    for (const i of IDADES_DE_PARADA57.filter(x => x < 30)) expect(paradas.some(p => p.aos === i), `parada aos ${i}`).toBe(true);
    expect(v.rapido57!.anos).toBe(paradas.reduce((a, p) => a + p.anos, 0));
    expect(v.rapido57!.anos).toBeGreaterThanOrEqual(30);
  }, 900000);

  it('o resumo do trecho tem até três linhas, só do que entrou no trecho, na ordem em que aconteceu', () => {
    const v = adulto(30, { semente: 57203 });
    const desde = v.biografia.length;
    const com = transacao(v, x => {
      const e = (texto: string, relevancia: 'marco' | 'biografia' | 'cotidiano' | 'tecnico') => x.biografia.push({ id: `e-${x.biografia.length}`, t: x.t, idade: 30, texto, relevancia, tema: 'lazer' });
      e('Um dia comum.', 'cotidiano'); e('Casou.', 'marco'); e('Conta técnica.', 'tecnico'); e('Mudou de emprego.', 'biografia'); e('Nasceu a filha.', 'marco'); e('Viajou.', 'biografia'); e(`Uma frase ${'muito '.repeat(60)}comprida.`, 'marco');
    }).vida;
    const linhas = resumoDoTrecho57(com, desde);
    expect(linhas.length).toBe(3);
    expect(linhas.slice(0, 2)).toEqual(['Casou.', 'Nasceu a filha.']);
    expect(linhas[2].length).toBeLessThanOrEqual(160);
    expect(linhas[2].endsWith('…')).toBe(true);
    expect(resumoDoTrecho57(com, com.biografia.length)).toEqual([]);
    expect(resumoDoTrecho57(transacao(v, x => { x.biografia.push({ id: 'z', t: x.t, idade: 30, texto: 'Conta.', relevancia: 'tecnico', tema: 'dinheiro' }); }).vida, desde)).toEqual([]);
    expect(motivoEmPalavras57('trecho', v)).toContain(`${TRECHO57} anos`);
    expect(motivoEmPalavras57('idade', v)).toBe('Você fez 30 anos: uma boa hora de olhar a vida.');
    expect(motivoEmPalavras57('aviso', v, 'Falta escolher.')).toBe('Falta escolher.');
  });

  it('dá para sair do modo: a mesma vida segue no ritmo normal, e a marca de rápida fica (na vida e no link)', () => {
    let v = adulto(30, { semente: 57204 });
    expect(vidaParaLer57(v).rapida).toBeUndefined();
    const r = correrTrecho57(v, 3);
    v = r.vida;
    expect(v.rapido57!.anos).toBe(r.anos);
    expect(r.anos).toBeGreaterThan(0);
    const marca = { ...v.rapido57! };
    if (v.momento) v = responder(v);
    // Fora do modo: o ano normal anda e não mexe na marca.
    const depois = avancarAno(v);
    expect(depois.vida.t).toBeGreaterThanOrEqual(v.t);
    expect(depois.vida.rapido57).toEqual(marca);
    expect(vidaParaLer57(depois.vida).rapida).toBe(1);
    // Vida terminada: o passo não anda.
    const morta = transacao(v, x => { x.morte = { t: x.t, causa: 'do coração' } as never; }).vida;
    expect(passoRapido57(morta)).toEqual({ vida: morta, parou: 'morte' });
  }, 600000);
});

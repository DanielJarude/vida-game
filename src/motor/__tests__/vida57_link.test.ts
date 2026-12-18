/**
 * VIDA 57 · fase 18: compartilhar a vida. O link gera, abre e mostra o mesmo; o endereço cabe; o que vem de fora é
 * conferido; e o desafio da semana dá a mesma largada em dois aparelhos.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { transacao } from '../nucleo';
import type { Vida } from '../tipos';
import { criarVida } from '../criacao';
import { MUNICIPIOS } from '../dados/lugares';
import { LIMITE_DO_LINK57, codificarNoLimite57, codificarVida57, conferirVidaLida57, decodificarVida57, enderecoDaVida57, vidaDoEndereco57, type VidaLida57 } from '../v57/link/codigo57';
import { CIDADES_DO_DESAFIO57, OBJETIVOS57, desafioDaSemana57, semanaDe57, textoDoObjetivo57 } from '../v57/link/desafio57';
import { cumpriuObjetivo57, vidaParaLer57 } from '../v57/link/resumo57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const EXEMPLO: VidaLida57 = { v: 1, nome: 'Conceição Araújo', nasc: 1950, morte: 2031, idade: 81, causa: 'de velhice, dormindo', natal: 'Juazeiro do Norte, CE', fim: 'São Paulo, SP', deixou: 412000, filhos: 3,
  trajetorias: [['Professora', '1972–2005', 'Trinta e três anos de sala de aula; diretora por seis.']], fita: [[1950, 'Nasceu em Juazeiro do Norte.'], [1972, 'Passou no concurso do estado.'], [2031, 'Morreu aos 81 anos.']] };

describe('VIDA 57 · o link da vida', () => {
  it('gera, abre e mostra o mesmo (com acento, aspas e travessão)', () => {
    const c = codificarVida57(EXEMPLO);
    expect(c).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodificarVida57(c)).toEqual(EXEMPLO);
    const comTudo: VidaLida57 = { ...EXEMPLO, nome: 'José "Zé" d’Ávila — o Moço', dev: 1, rapida: 1, desafio: { semana: '2026-S51', objetivo: 'oitenta', ok: 1 } };
    expect(decodificarVida57(codificarVida57(comTudo))).toEqual(comTudo);
    const url = enderecoDaVida57('https://exemplo.test/vida/index.html#antigo', c);
    expect(url).toBe(`https://exemplo.test/vida/index.html#vida=${c}`);
    expect(vidaDoEndereco57(new URL(url).hash)).toEqual(EXEMPLO);
    expect(vidaDoEndereco57('')).toBeUndefined();
    expect(vidaDoEndereco57('#outra=coisa')).toBeUndefined();
  });

  it('um texto longo e repetido (o dicionário enche e recomeça) volta igual', () => {
    const fita: [number, string][] = Array.from({ length: 40 }, (_, k) => [1950 + k, `Ano ${k}: ${'trabalhou, estudou, mudou de casa e de cidade; '.repeat(4)}${k * 7919}`.slice(0, 230)]);
    const grande: VidaLida57 = { ...EXEMPLO, fita, trajetorias: Array.from({ length: 8 }, (_, k) => [`Ofício ${k}`, '1970–1990', `${'Uma carreira comprida, contada em detalhe. '.repeat(6)}${k}`] as [string, string, string]) };
    expect(decodificarVida57(codificarVida57(grande))).toEqual(grande);
    // Tudo com letras sem repetição também (o pior caso do compactador).
    const ruido: VidaLida57 = { ...EXEMPLO, fita: Array.from({ length: 40 }, (_, k) => [1950 + k, Array.from({ length: 200 }, (_x, j) => String.fromCharCode(33 + ((k * 131 + j * 7919 + j * j) % 90))).join('')] as [number, string]) };
    const c = codificarVida57(ruido);
    // Passa de 4.095 códigos: o dicionário encheu e recomeçou pelo menos uma vez.
    expect(c.length).toBeGreaterThan(4095 * 2);
    expect(decodificarVida57(c)).toEqual(ruido);
  });

  it('o endereço cabe no limite: a fita perde do meio, e o começo e o fim da vida ficam', () => {
    const fita: [number, string][] = Array.from({ length: 40 }, (_, k) => [1950 + k * 2, Array.from({ length: 200 }, (_x, j) => String.fromCharCode(33 + ((k * 131 + j * 7919 + j * j) % 90))).join('')]);
    const grande: VidaLida57 = { ...EXEMPLO, fita };
    const { codigo, vida } = codificarNoLimite57(grande);
    expect(codigo.length).toBeLessThanOrEqual(LIMITE_DO_LINK57);
    expect(vida.fita.length).toBeLessThan(40);
    expect(vida.fita[0]).toEqual(fita[0]);
    expect(vida.fita[vida.fita.length - 1]).toEqual(fita[39]);
    expect(decodificarVida57(codigo)).toEqual(vida);
    expect(codificarNoLimite57(EXEMPLO).vida).toEqual(EXEMPLO);
  });

  it('o que vem de fora é conferido: lixo, versão errada, tipo errado e texto grande demais não abrem', () => {
    expect(decodificarVida57('')).toBeUndefined();
    expect(decodificarVida57('isto não é código!')).toBeUndefined();
    expect(decodificarVida57('AAAA')).toBeUndefined();
    expect(decodificarVida57('A'.repeat(13000))).toBeUndefined();
    const c = codificarVida57(EXEMPLO);
    expect(decodificarVida57(c.slice(0, c.length - 9))).toBeUndefined();
    const torto = (o: Record<string, unknown>) => conferirVidaLida57({ ...EXEMPLO, ...o });
    expect(torto({})).toEqual(EXEMPLO);
    expect(torto({ v: 2 })).toBeUndefined();
    expect(torto({ nome: '' })).toBeUndefined();
    expect(torto({ nome: 'x'.repeat(81) })).toBeUndefined();
    expect(torto({ nome: { toString: () => 'x' } })).toBeUndefined();
    expect(torto({ idade: 'oitenta' })).toBeUndefined();
    expect(torto({ idade: 999 })).toBeUndefined();
    expect(torto({ morte: 1900 })).toBeUndefined();
    expect(torto({ fita: 'nada' })).toBeUndefined();
    expect(torto({ fita: Array.from({ length: 41 }, () => [1960, 'x']) })).toBeUndefined();
    expect(torto({ fita: [[1800, 'antes de nascer']] })).toBeUndefined();
    expect(torto({ fita: [[1960, 'x'.repeat(241)]] })).toBeUndefined();
    expect(torto({ trajetorias: [['a', 'b']] })).toBeUndefined();
    expect(torto({ desafio: { semana: '2026-S01', objetivo: 'oitenta', ok: 2 } })).toBeUndefined();
    // Campo a mais não entra: só o que o jogo conhece vai para a tela.
    expect(torto({ extra: '<script>' })).toEqual(EXEMPLO);
    expect(conferirVidaLida57(null)).toBeUndefined();
    expect(conferirVidaLida57('texto')).toBeUndefined();
  });

  it('uma vida jogada até o fim vira um resumo que abre igual, com o endereço dentro do limite', () => {
    let v = adulto(72, { semente: 6061 });
    for (let k = 0; k < 40 && !v.morte; k++) v = viver(v, 1);
    expect(v.morte).toBeTruthy();
    const r = vidaParaLer57(v);
    expect(r.nome).toBe(`${v.eu.nome} ${v.eu.sobrenome}`);
    expect(r.idade).toBeGreaterThanOrEqual(72);
    expect(r.morte - r.nasc).toBeGreaterThanOrEqual(r.idade - 1);
    expect(r.fita.length).toBeGreaterThan(3);
    expect(r.fita.length).toBeLessThanOrEqual(24);
    for (let k = 1; k < r.fita.length; k++) expect(r.fita[k][0]).toBeGreaterThanOrEqual(r.fita[k - 1][0]);
    expect(conferirVidaLida57(JSON.parse(JSON.stringify(r)))).toEqual(r);
    const { codigo, vida } = codificarNoLimite57(r);
    console.log(`[VIDA 57 · link] vida de ${r.idade} anos: ${r.fita.length} marcos, ${r.trajetorias.length} trajetórias, endereço com ${codigo.length} letras (ficaram ${vida.fita.length} marcos)`);
    expect(codigo.length).toBeLessThanOrEqual(LIMITE_DO_LINK57);
    expect(decodificarVida57(codigo)).toEqual(vida);
    expect(r.dev).toBeUndefined();
    expect(vidaParaLer57(com(v, x => { x.dev57 = { largada: 'x', idade: 30, t: x.t, postos: [] }; x.rapido57 = { anos: 3, paradas: 1 }; }))).toMatchObject({ dev: 1, rapida: 1 });
  }, 900000);
});

describe('VIDA 57 · o desafio da semana', () => {
  it('a semana sai da data (segunda a domingo, em tempo universal)', () => {
    expect(semanaDe57(new Date(Date.UTC(2026, 11, 14)))).toBe('2026-S51');
    expect(semanaDe57(new Date(Date.UTC(2026, 11, 20, 23, 59)))).toBe('2026-S51');
    expect(semanaDe57(new Date(Date.UTC(2026, 11, 21)))).toBe('2026-S52');
    // A virada do ano: 1º de janeiro de 2027 é sexta, ainda da última semana de 2026.
    expect(semanaDe57(new Date(Date.UTC(2027, 0, 1)))).toBe('2026-S53');
    expect(semanaDe57(new Date(Date.UTC(2027, 0, 4)))).toBe('2027-S01');
  });

  it('a mesma semana dá a mesma largada em dois aparelhos: a mesma pessoa, a mesma família, o mesmo objetivo', () => {
    const a = desafioDaSemana57('2026-S51'), b = desafioDaSemana57('2026-S51');
    expect(a).toEqual(b);
    const nascer = (d: typeof a) => criarVida({ nome: d.nome, sobrenome: d.sobrenome, genero: d.genero, municipioId: d.municipioId, classe: d.classe, ano: d.ano, semente: d.semente, desafio57: { semana: d.semana, objetivo: d.objetivo } });
    const va = nascer(a), vb = nascer(b);
    expect(va.desafio57).toEqual({ semana: '2026-S51', objetivo: a.objetivo });
    expect(JSON.stringify(vb)).toBe(JSON.stringify(va));
    expect(Object.values(va.pessoas).map(p => p.nome)).toEqual(Object.values(vb.pessoas).map(p => p.nome));
    // E a vida segue igual enquanto as escolhas forem iguais.
    expect(JSON.stringify(viver(vb, 3))).toBe(JSON.stringify(viver(va, 3)));
    // Outra semana, outra largada.
    const semanas = Array.from({ length: 30 }, (_, k) => desafioDaSemana57(`2027-S${String(k + 1).padStart(2, '0')}`));
    expect(new Set(semanas.map(d => d.semente)).size).toBe(30);
    expect(new Set(semanas.map(d => d.objetivo)).size).toBeGreaterThanOrEqual(5);
    expect(new Set(semanas.map(d => d.municipioId)).size).toBeGreaterThanOrEqual(6);
  }, 600000);

  it('toda cidade do desafio existe, e todo objetivo tem texto e conferência', () => {
    const ids = new Set(MUNICIPIOS.map(m => m.id));
    for (const c of CIDADES_DO_DESAFIO57) expect(ids.has(c), c).toBe(true);
    const v = adulto(40, { semente: 6062 });
    for (const o of OBJETIVOS57) { expect(o.texto.length).toBeGreaterThan(10); expect(typeof cumpriuObjetivo57(v, o.id)).toBe('boolean'); }
    expect(textoDoObjetivo57('oitenta')).toBe('Chegue aos 80 anos.');
    expect(textoDoObjetivo57('inventado')).toBe('Um objetivo de outra versão do jogo.');
    expect(cumpriuObjetivo57(v, 'oitenta')).toBe(false);
    expect(cumpriuObjetivo57(com(v, x => { x.t += 45 * 12; }), 'oitenta')).toBe(true);
    expect(cumpriuObjetivo57(com(v, x => { x.t += 30 * 12; x.justica = undefined; }), 'ficha_limpa')).toBe(true);
    expect(cumpriuObjetivo57(com(v, x => { x.t += 30 * 12; x.justica = { antecedentes: [{ t: x.t - 50, categoria: 'fraude', desfecho: 'prisao', anos: 1 }] } as never; }), 'ficha_limpa')).toBe(false);
    // O resultado vai no resumo do link.
    const d = com(v, x => { x.t += 45 * 12; x.desafio57 = { semana: '2026-S51', objetivo: 'oitenta' }; });
    expect(vidaParaLer57(d).desafio).toEqual({ semana: '2026-S51', objetivo: 'oitenta', ok: 1 });
  });
});

/** VIDA 76 · as conquistas: cinquenta, cada uma com prova e prêmio; o prêmio fica trancado até ela sair, e nada livre foi trancado. */
import { describe, expect, it } from 'vitest';
import { nova as nascida } from './ajuda';
import { CONQUISTAS76, conquistadasValidas76, ehPremio76, GRUPOS76, premiosDe76 } from '../dados76/conquistas76';
import { COISAS_76, DESENHOS_76, ITENS_ESTILO_76 } from '../dados76/premios76';
import { VERSOES_EXCLUSIVAS70 } from '../dados/bens';
import { ITENS_ESTILO, itemEstilo } from '../dados/estilo';
import { desenhoDeTatuagem } from '../dados/tatuagens';
import { itemDeEstiloAVenda } from '../eras/base/moda';
import { lerEstatisticas, registrarConquistas76, registrarVidaPassada, type Armazenamento } from '../save';
import { disponibilidadePedido } from '../sistemas/tatuagens';
import { aparelho76, conquistasDoPassado76, novasConquistas76, type Aparelho76 } from '../v76/conquistas76';
import type { Vida } from '../tipos';

const NADA: Aparelho76 = { vidasJogadas: 0, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, desafios: 0, cedo: false };
const caixa = (): Armazenamento => { const m = new Map<string, string>(); return { getItem: k => m.get(k) ?? null, setItem: (k, x) => { m.set(k, x); }, removeItem: k => { m.delete(k); } }; };
const nova = (x: Partial<Vida> = {}): Vida => Object.assign(nascida({ semente: 7601 }), x);
const comIdade = (v: Vida, n: number): Vida => ({ ...v, t: v.eu.tNasc + n * 12 });
const passada = (id: string, idadeMorte: number, patrimonio = 0, pais = 'BR') => ({ id, nome: id, idadeMorte, lugar: 'x', profissao: 'x', patrimonio, causa: 'x', ano: 2026, pais });

describe('VIDA 76 · as conquistas', () => {
  it('são cinquenta, sem nome nem peça repetida, e todo grupo tem as suas', () => {
    expect(CONQUISTAS76).toHaveLength(50);
    for (const k of ['id', 'nome', 'como'] as const) expect(new Set(CONQUISTAS76.map(x => x[k])).size).toBe(50);
    expect(new Set(CONQUISTAS76.map(x => x.premio.nome)).size).toBe(50);
    expect(GRUPOS76.map(g => CONQUISTAS76.filter(x => x.grupo === g.id).length)).toEqual([8, 5, 8, 8, 6, 7, 4, 4]);
  });

  it('todo prêmio existe no jogo, no tipo que a conquista diz', () => {
    const onde: Record<string, string[]> = { roupa: ITENS_ESTILO_76.map(x => x.id), joia: ITENS_ESTILO_76.map(x => x.id), casa: COISAS_76.map(x => x.id), tatuagem: DESENHOS_76.map(x => x.id), carro: VERSOES_EXCLUSIVAS70.map(x => x.id), moto: VERSOES_EXCLUSIVAS70.map(x => x.id) };
    expect(CONQUISTAS76.filter(x => !onde[x.premio.tipo].includes(x.premio.id)).map(x => x.id)).toEqual([]);
    expect(ITENS_ESTILO_76.length + COISAS_76.length + DESENHOS_76.length + VERSOES_EXCLUSIVAS70.filter(x => ehPremio76(x.id)).length).toBe(50);
  });

  it('a peça só se vende a quem fez a conquista; o que já era livre continua livre', () => {
    const v = comIdade(nova(), 30), dono = { ...v, exclusivos70: premiosDe76({ dezoito: {}, cedo: {} }) };
    expect(itemDeEstiloAVenda(v, 'cq76_dezoito')).toBe(false);
    expect(itemDeEstiloAVenda(dono, 'cq76_dezoito')).toBe(true);
    const pedido = { desenho: 'cq76_cedo', regiao: 'antebraco', tamanho: 2, cor: 'preto' } as unknown as Parameters<typeof disponibilidadePedido>[1];
    expect(JSON.stringify(disponibilidadePedido(v, pedido))).toContain('Cedo demais');
    expect(JSON.stringify(disponibilidadePedido(dono, pedido))).not.toContain('Cedo demais');
    expect(ITENS_ESTILO.filter(x => ehPremio76(x.id) && !x.id.startsWith('cq76_'))).toEqual([]);
    expect(itemEstilo('cq76_dezoito')?.nome).toBe('Jaqueta da Maioridade');
    expect(desenhoDeTatuagem('cq76_cedo')?.nome).toBe('Vaga-lume');
  });

  it('a primeira vida, a idade e a morte saem na hora certa', () => {
    const v = nova();
    expect(novasConquistas76(v, NADA, undefined)).toContain('primeira_vida');
    expect(novasConquistas76(comIdade(v, 17), NADA, undefined)).not.toContain('dezoito');
    expect(novasConquistas76(comIdade(v, 80), NADA, undefined)).toEqual(expect.arrayContaining(['dezoito', 'sessenta', 'oitenta']));
    const morta = { ...comIdade(v, 25), morte: { t: v.t, causa: 'x' } } as unknown as Vida;
    expect(novasConquistas76(morta, { ...NADA, vidasJogadas: 1 }, undefined)).toEqual(expect.arrayContaining(['primeira_morte', 'cedo']));
    expect(novasConquistas76(morta, { ...NADA, vidasJogadas: 1 }, undefined)).not.toContain('segunda_vida');
    expect(novasConquistas76(v, { ...NADA, vidasJogadas: 1 }, undefined)).toContain('segunda_vida');
  });

  it('quem acabou de nascer não ganha o que não viveu, e a mesma conquista não sai duas vezes', () => {
    const v = nova(), n = novasConquistas76(v, NADA, undefined).filter(x => !['fora_do_brasil', 'outra_epoca'].includes(x));
    expect(n).toEqual(['primeira_vida']);
    expect(novasConquistas76(v, NADA, { primeira_vida: {} })).not.toContain('primeira_vida');
  });

  it('o nome limpo pede ter estado sujo; a medalha, o título e o espaço pedem o registro certo', () => {
    const v = comIdade(nova(), 30), sujo = { ...v, financas: { ...v.financas, negativado: true } }, limpo = { ...v, financas: { ...v.financas, negativado: false } };
    expect(novasConquistas76(limpo, NADA, undefined)).not.toContain('nome_limpo');
    expect(novasConquistas76(limpo, NADA, undefined, sujo)).toContain('nome_limpo');
    const com = (texto: string, competicao: string, tipo: string) => novasConquistas76({ ...v, caminhos: { ...v.caminhos, palmares: [{ tipo, ano: 2024, competicao, texto, modalidade: 'natacao', papel: 'protagonista' }] } } as unknown as Vida, NADA, undefined);
    expect(com('Medalha de prata — Jogos Olímpicos', 'Jogos Olímpicos', 'selecao')).toContain('medalha');
    expect(com('Medalha de prata — Jogos Olímpicos', 'Jogos Olímpicos', 'selecao')).not.toContain('mundial');
    expect(com('Medalha de ouro — Campeonato Mundial', 'Campeonato Mundial', 'selecao')).toContain('mundial');
    expect(com('Medalha de bronze — Campeonato Mundial', 'Campeonato Mundial', 'selecao')).not.toContain('mundial');
    const missao = (abortada: boolean) => novasConquistas76({ ...v, astro53: { missoes: [{ nome: 'x', ano: 2024, texto: 'x', abortada }] } } as unknown as Vida, NADA, undefined);
    expect(missao(false)).toContain('espaco'); expect(missao(true)).not.toContain('espaco');
  });

  it('numa Vida Desafio, o que ela já trazia pronto não conta; o que acontece jogando, sim', () => {
    const v = { ...nova(), desafio70: { id: 'x', desde: 0 } } as Vida;
    expect(novasConquistas76(comIdade(v, 60), NADA, undefined)).not.toContain('sessenta');
    expect(novasConquistas76(comIdade(v, 61), NADA, undefined, comIdade(v, 60))).not.toContain('sessenta');
    expect(novasConquistas76(comIdade(v, 60), NADA, undefined, comIdade(v, 59))).toContain('sessenta');
  });

  it('as vidas passadas do aparelho já provam as suas, com o dinheiro em reais', () => {
    const s = caixa();
    registrarVidaPassada(passada('a', 24), s); registrarVidaPassada(passada('b', 101, 2_000_000), s);
    const tem = conquistasDoPassado76(aparelho76(lerEstatisticas(s)));
    expect(tem).toEqual(expect.arrayContaining(['primeira_vida', 'primeira_morte', 'segunda_vida', 'cem', 'cedo', 'milhao']));
    expect(tem).not.toContain('cinco_vidas');
  });

  it('o registro fica com a primeira vez, joga fora o que não é conquista e não mexe no resto', () => {
    const s = caixa();
    registrarVidaPassada(passada('a', 70), s);
    registrarConquistas76(['sessenta', 'inventada'], { quem: 'Ana', idade: 60 }, s); registrarConquistas76(['sessenta', 'dezoito'], { quem: 'Bia', idade: 61 }, s);
    const e = lerEstatisticas(s);
    expect(e.conquistas76).toEqual({ sessenta: { quem: 'Ana', idade: 60 }, dezoito: { quem: 'Bia', idade: 61 } });
    expect(e.vidasJogadas).toBe(1); expect(e.desbloqueios).toBeUndefined();
    expect(conquistadasValidas76({ sessenta: 3, x: {} })).toBeUndefined();
  });
});

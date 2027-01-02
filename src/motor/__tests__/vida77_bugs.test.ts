/** VIDA 77 · os erros das cinco vidas jogadas na 76: anos de casados, a direção da seta, o que espera resposta, reencontros. */
import { describe, expect, it } from 'vitest';
import { adulto, comParceiro, pessoaNova } from './cenarios';
import { casorios77, casou77 } from '../v77/casaram77';
import { anosDeCasados59 } from '../sistemas/anos59';
import { retrospectiva } from '../sistemas/retrospectiva';
import { comparar53, retrato53 } from '../v53/medidores53';
import { esperas58 } from '../sistemas/ganchos58';
import { conteudoPorId, preparar } from '../conteudo/motor';
import { criarRng } from '../rng';
import { pesoDoAluguel77 } from '../../ui/jogo/material/Lugares';
import { painelPatrimonial } from '../../ui/leituraPatrimonio';
import { seguranca } from '../sistemas/dinheiro';

describe('77 · os erros das vidas jogadas', () => {
  it('uma fortuna não paga "3481 anos" de despesas: a tela diz em palavras', () => {
    const v = adulto(45, { semente: 9 }); v.financas.dividas = []; v.financas.negativado = false; v.financas.conta = 400_000_000;
    expect(painelPatrimonial(v).meses).toBeGreaterThan(720);
    expect(painelPatrimonial(v).frase).toBe('O que dá para usar já paga as despesas de uma vida inteira.');
    expect(seguranca(v).texto).not.toMatch(/\d{3,} anos/);
  });
  it('bodas não são casório: quem nunca casou não termina com anos de casamento, e quem casou conta desde o dia', () => {
    const v = adulto(70, { semente: 7 }), { p, vin } = comParceiro(v, { idade: 68, estagio: 'morando_junto', anos: 41 });
    vin.historia = vin.historia.filter(h => h.tipo !== 'casamento');
    vin.historia.push({ t: v.t - 16 * 12, texto: 'Bodas de prata.', tipo: 'casamento', peso: 3 });
    expect(casou77(vin)).toBe(false);
    expect(anosDeCasados59(vin, v.t)).toBeUndefined();
    expect(retrospectiva(v).join(' ')).not.toMatch(new RegExp(`com ${p.nome}[^.]*(casamento|casad)`));
    vin.historia.unshift({ t: v.t - 41 * 12, texto: 'Casaram-se.', tipo: 'casamento', peso: 3 });
    expect(casorios77(vin)).toEqual([v.t - 41 * 12]);
    expect(anosDeCasados59(vin, v.t)).toBe(41);
  });

  it('a seta aponta para onde o número foi; a cor diz se é bom', () => {
    const v = adulto(30, { semente: 8 }); v.mente.estresse = 60; const antes = retrato53(v); v.mente.estresse = 30;
    const d = comparar53(antes, v).find(x => /stresse/.test(x.texto))!;
    expect(d).toMatchObject({ tom: 'bom', sobe: false });
  });

  it('a dependência sem tratamento espera resposta: o modo rápido para nela', () => {
    const v = adulto(40, { semente: 9 });
    v.dependencias14 = { lista: { alcool: { nivel: 60, desde: v.t - 60, tentativas: 0, recaidas: 0 } }, marcos: [] } as unknown as NonNullable<typeof v.dependencias14>;
    const e = esperas58(v).find(x => x.id.startsWith('dep14'));
    expect(e?.onde).toBe('Eu › Saúde');
    (v.dependencias14!.lista.alcool as { tratamento?: unknown }).tratamento = { modo: 'ambulatorial', fim: v.t + 12 };
    expect(esperas58(v).some(x => x.id.startsWith('dep14'))).toBe(false);
  });

  it('"anos sem se ver" só com quem ficou anos sem ver', () => {
    const v = adulto(40, { semente: 10 }), p = pessoaNova(v, 40);
    for (const x of Object.values(v.vinculos)) if (x.estagio === 'afastado') x.estagio = 'conhecido';
    v.pessoas[p.id] = p;
    v.vinculos[p.id] = { ...Object.values(v.vinculos)[0], pessoaId: p.id, parentesco: undefined, romance: undefined, estagio: 'afastado', historia: [{ t: v.t - 100, texto: 'Amigos.' }], tUltimoContato: v.t - 6 } as never;
    const c = conteudoPorId('adu_reencontro')!;
    expect(preparar(c, v, criarRng(1))).toBeNull();
    v.vinculos[p.id].tUltimoContato = v.t - 48;
    expect(preparar(c, v, criarRng(1))).not.toBeNull();
  });

  it('o aluguel perto de uma renda mínima não vira "295600% da renda"', () => {
    expect(pesoDoAluguel77(1500, 5000)).toBe('30% da renda');
    expect(pesoDoAluguel77(295600, 100)).toBe('muito acima da sua renda');
    expect(pesoDoAluguel77(500, 0)).toBe('sem renda no mês');
  });
});

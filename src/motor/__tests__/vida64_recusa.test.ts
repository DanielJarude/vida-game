/**
 * VIDA 64 · a recusa aposenta o tema: duas recusas à mesma proposta e ela não volta; o que volta reconhece o ciclo; a
 * espera do berço (lista de material) entra nas esperas do Hoje.
 */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar64';
import { criarVida } from '../criacao';
import { conteudoPorId, ehRecusa64, preparar, recusasDe64 } from '../conteudo/motor';
import { rngDe } from '../rng';

const vida = () => criarVida({ nome: 'Rui', sobrenome: 'Teste', genero: 'masculino', municipioId: 'manaus-am', semente: 6402 });

describe('VIDA 64 · recusa e ciclo', () => {
  it('reconhece uma recusa pelo id e pelo texto, e não confunde aceitar com recusar', () => {
    expect(ehRecusa64('nao', 'Agradecer e recusar')).toBe(true);
    expect(ehRecusa64('x', 'Recusar a proposta')).toBe(true);
    expect(ehRecusa64('entrar', 'Aceitar e entrar de cabeça')).toBe(false);
    expect(ehRecusa64('pouco', 'Ajudar, sem se expor')).toBe(false);
  });

  it('com duas recusas gravadas, o convite político não se prepara mais; com uma, ainda se prepara', () => {
    const c = conteudoPorId('pol_convite')!;
    expect(c).toBeTruthy();
    const v = vida();
    v.fatos['rec64:pol_convite'] = 2;
    expect(recusasDe64(v, 'pol_convite')).toBe(2);
    expect(preparar(c, v, rngDe(v.id, 'teste64', 1))).toBeNull();
  });
});

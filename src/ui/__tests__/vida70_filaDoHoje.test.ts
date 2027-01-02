/** VIDA 70 · o Hoje avisa da viagem, da casa dividida e dos pedidos da casa, e leva ao lugar certo. */
import { expect, it } from 'vitest';
import { adulto } from '../../motor/__tests__/cenarios';
import type { Vida } from '../../motor/tipos';
import { filaAgora64 } from '../v64/fila64';

const de = (v: Vida, id: string) => filaAgora64(v).find(x => x.id === id);
it('a viagem que acabou pede a decisão; o que é de casa espera a volta', () => {
  const v = structuredClone(adulto(32, { semente: 5 })) as Vida;
  expect(de(v, 'viagem70')).toBeUndefined();
  v.casa70 = { situacoes: [{ id: 'x' }] } as never; v.padrao70 = { casos: [{}, {}] } as never;
  expect(de(v, 'casa70')!.destino).toEqual({ tipo: 'ir', aba: 'casa_dividida' });
  expect(de(v, 'padrao70')!.titulo).toBe('2 pedidos na sua casa');
  v.viagem70 = { passadas: [], atual: { rota: 'andes', etapa: 1, quem: [] } } as never;
  expect(de(v, 'viagem70')!.tom).toBeUndefined(); expect(de(v, 'casa70')).toBeUndefined();
  v.viagem70 = { passadas: [], atual: { rota: 'andes', etapa: 5, chegou: true, quem: [] } } as never;
  expect(de(v, 'viagem70')).toMatchObject({ tom: 'alerta', destino: { tipo: 'ir', aba: 'grande_viagem' } });
});

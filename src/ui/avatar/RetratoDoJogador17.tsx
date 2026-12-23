/** VIDA 17: o retrato do jogador com as tatuagens do rosto (o mesmo `Retrato`, com a camada da pele do rosto). */
import type { ComponentProps, ReactElement } from 'react';
import type { Vida } from '../../motor/tipos';
import { tatuagensNaFigura } from '../../motor/sistemas/tatuagens';
import { Retrato } from './Retrato';
import { TatuagensDoPescoco, TatuagensDoRosto } from './tatuagensNaPele';
import { ehDoRosto } from './rosto17';

export function RetratoDoJogador17({ vida, ...props }: { vida: Vida } & Omit<ComponentProps<typeof Retrato>, 'camadaDoRosto' | 'camadaDoPescoco'>) {
  const todas = (vida.eu.tatuagens ?? []).length ? tatuagensNaFigura(vida) : [];
  const rosto = todas.filter(t => ehDoRosto(t.regiao));
  const pescoco = todas.filter(t => t.regiao === 'pescoco'); // VIDA 66: a nuca só se vê de costas
  return <Retrato {...props} camadaDoPescoco={pescoco.length ? (g, pele, contorno, uid) => <TatuagensDoPescoco lista={pescoco} g={g} pele={pele} pescoco={contorno} uid={uid} /> as ReactElement : undefined} camadaDoRosto={rosto.length ? (g, pele, ro, uid) => <TatuagensDoRosto lista={rosto} g={g} pele={pele} rosto={ro} uid={uid} /> as ReactElement : undefined} />;
}

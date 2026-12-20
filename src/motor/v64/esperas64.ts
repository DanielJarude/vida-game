/**
 * VIDA 64 · esperas que ficavam escondidas. A situação do berço (a lista de material, a luz cortada) só aparecia em Dinheiro
 * (abaixo da dobra) e na linha do tempo, e expirava sozinha ("você não decidiu") com o modo rápido atravessando-a. Agora
 * ela é uma espera do Hoje (`ganchos58`): a fila "Agora" a mostra com as saídas e o modo rápido para nela.
 */
import { ESPERAS58 } from '../sistemas/ganchos58';
import { casoAberto56 } from '../v56/familia/berco56';
import { anoDe } from '../tempo';

ESPERAS58.push(v => {
  const c = casoAberto56(v);
  return c ? { id: `berco:${c.caso.id}:${anoDe(v.t)}`, titulo: c.caso.titulo, onde: 'Dinheiro' } : undefined;
});

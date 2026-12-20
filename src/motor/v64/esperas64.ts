/**
 * VIDA 64 · esperas que ficavam escondidas. A situação do berço (a lista de material, a luz cortada) só aparecia em Dinheiro
 * (abaixo da dobra) e na linha do tempo, e expirava sozinha ("você não decidiu") com o modo rápido atravessando-a. Agora
 * ela é uma espera do Hoje (`ganchos58`): a fila "Agora" a mostra com as saídas e o modo rápido para nela.
 *
 * Não importa `berco56` de propósito: ele puxa fortuna129 → colecao → dinheiro e fecha um ciclo de módulos na carga do
 * pacote (o site não abria). Basta o fato do caso aberto; o texto e as saídas a UI lê em `BercoNaFila`.
 */
import { ESPERAS58 } from '../sistemas/ganchos58';
import { anoDe } from '../tempo';

ESPERAS58.push(v => {
  const id = v.berco56?.caso;
  return id ? { id: `berco:${id}:${anoDe(v.t)}`, titulo: 'Uma situação da família espera sua resposta', onde: 'Dinheiro' } : undefined;
});

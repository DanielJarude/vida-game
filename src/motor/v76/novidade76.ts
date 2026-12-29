/** VIDA 76: o peso da novidade para os sorteios de fora do motor de conteúdo (a montagem das Vidas Desafio segue como era). */
import { montandoDesafio72 } from '../sistemas/ganchosDoAno39';
import type { Vida } from '../tipos';
import { fatorDaNovidade76 } from './lido76';

export const novidade76 = (v: Vida, id: string): number => fatorDaNovidade76(v, id, montandoDesafio72() ? 0 : v.ocorrencias.filter(o => o.id === id).length);

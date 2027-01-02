/** VIDA 77 · a caderneta aberta quando você nasceu (prêmio de conquista): aos 18, o dinheiro é seu. */
import type { Vida } from '../tipos';
import { escrever, idade } from '../nucleo';
import { economiaLocal } from '../dados/lugares';
import { lancar } from '../sistemas/extrato';
import { dinheiro } from '../texto';

export function abrirCaderneta77(v: Vida): void {
  if (v.fatos['caderneta77'] === undefined || idade(v) < 18) return;
  delete v.fatos['caderneta77'];
  const valor = Math.round(18000 * Math.max(0.3, economiaLocal(v.moradia.municipioId).custo) / 100) * 100;
  v.financas.conta += valor;
  lancar(v, 'A caderneta da infância', 'familia', valor);
  escrever(v, { texto: `A caderneta aberta no mês em que você nasceu fez 18 anos junto. Tinha ${dinheiro(valor)}, e agora é sua.`, relevancia: 'biografia', tema: 'familia', tom: 'bom' });
}

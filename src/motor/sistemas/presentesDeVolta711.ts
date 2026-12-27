/**
 * VIDA 71.1 · quando quem ganhou morre. O que você deu a mãe ou pai fica com quem vive com eles; sem ninguém, volta para
 * você. O mesmo para o par e para o filho sem herdeiros. Folha do motor base: só mexe no que está em `presentes711`.
 */
import type { Pessoa, Vida } from '../tipos';
import { escrever } from '../nucleo';
import { paisDaCidade } from '../dados/lugares';
import { converterEntrePaises } from '../mundo/moeda';
import { paisDaVida } from '../mundo/vida';
import { listaNatural } from '../texto';

export function presentesDeVolta711(v: Vida, falecido: Pessoa, ficaCom?: Pessoa): void {
  const pos = falecido.posses, dados = (v.presentes711?.dados ?? []).filter(d => d.para === falecido.id && !d.fim);
  if (!pos || !dados.length) return;
  const ids = new Set(dados.map(d => d.bemId)), bens = pos.bens.filter(b => ids.has(b.id)), pecas = (pos.colecao ?? []).filter(c => ids.has(c.id));
  if (!bens.length && !pecas.length) return;
  pos.bens = pos.bens.filter(b => !ids.has(b.id));
  pos.colecao = pos.colecao?.filter(c => !ids.has(c.id));
  const ficou = dados.filter(d => bens.some(b => b.id === d.bemId) || pecas.some(c => c.id === d.bemId)), nomes = listaNatural(ficou.map(d => d.nome));
  if (ficaCom) {
    const dela = (ficaCom.posses ??= { dinheiro: 0, bens: [], historia: [], so711: true });
    dela.bens.push(...bens); if (pecas.length) (dela.colecao ??= []).push(...pecas);
    for (const d of ficou) d.para = ficaCom.id;
    escrever(v, { texto: `O que você tinha dado a ${falecido.nome} (${nomes}) ficou com ${ficaCom.nome}.`, relevancia: 'cotidiano', tema: 'familia', pessoas: [falecido.id, ficaCom.id] });
    return;
  }
  const k = converterEntrePaises(1, paisDaCidade(falecido.municipioId), paisDaVida(v)), h = { t: v.t, texto: `Voltou para você depois da morte de ${falecido.nome}.` };
  for (const b of bens) v.financas.bens.push({ ...b, valor: Math.round(b.valor * k), dono: 'eu', ...(b.tipo === 'imovel' ? { herdado: true } : {}), historia: [...(b.historia ?? []), h] });
  for (const c of pecas) (v.financas.colecao ??= []).push({ ...c, valor: Math.round(c.valor * k), procedencia: 'herdada', afeto: `era de ${falecido.nome}`, historia: [...(c.historia ?? []), h] });
  for (const d of ficou) d.fim = 'voltou';
  escrever(v, { texto: `O que você tinha dado a ${falecido.nome} voltou para você: ${nomes}.`, relevancia: 'biografia', tema: 'familia', pessoas: [falecido.id] });
}

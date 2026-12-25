/**
 * VIDA 70 · AS CONQUISTAS DE UMA VIDA, numa conta só. Antes havia três listas (a Biografia, a tela final e o álbum), cada
 * uma com um pedaço. Aqui entram os marcos, os títulos e prêmios, os objetivos, os reconhecimentos, a lista cumprida e o
 * desafio. Só o que aconteceu; a mesma coisa contada de dois jeitos fica uma vez.
 */
import type { Vida } from '../tipos';
import { anoDe } from '../tempo';
import { MARCAS_DE_CONQUISTA } from './fechamento';
import { marcaDeTituloSemRegistro } from './esportes129';
import { nomeDoObjetivo14 } from '../v14/conquistas/objetivos';
import { desafio70 } from '../dados/desafios70';
import { ocupacaoOuNula } from '../dados/ocupacoes';

export type FonteDaConquista70 = 'Esporte' | 'Objetivo' | 'Reconhecimento' | 'Marco' | 'Lista cumprida' | 'Vida Desafio' | 'Vida';
export interface Conquista70 { t: number; ano: number; texto: string; de: FonteDaConquista70; peso: number }

const limpo = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function conquistasDaVida70(v: Vida): Conquista70[] {
  const out: Conquista70[] = [];
  const por = (t: number, texto: string, de: FonteDaConquista70, peso: number) => out.push({ t, ano: anoDe(t), texto: texto.replace(/\.$/, ''), de, peso });
  const d = v.desafio70?.cumprido !== undefined ? desafio70(v.desafio70.id) : undefined;
  if (d) por(v.desafio70!.cumprido!, `${d.titulo}: ${d.objetivo.charAt(0).toLowerCase()}${d.objetivo.slice(1)}`, 'Vida Desafio', 4);
  for (const c of v.caminhos.palmares ?? []) if (c.tipo === 'titulo' || c.tipo === 'premio') por(c.t, `${c.tipo === 'titulo' ? 'Título' : 'Prêmio'}: ${c.competicao}`, 'Esporte', 3);
  for (const o of v.conquistas14?.objetivos ?? []) if (o.estado === 'concluido') por((o as { tFim?: number }).tFim ?? v.t, `Objetivo cumprido: ${nomeDoObjetivo14(v, o.tipo).toLowerCase()}`, 'Objetivo', 3);
  for (const r of v.conquistas14?.reconhecimentos ?? []) if (r.peso === 2) por(r.t, r.texto, 'Reconhecimento', 2);
  for (const m of v.caminhos.marcas) if (MARCAS_DE_CONQUISTA.has(m.tipo) && !marcaDeTituloSemRegistro(v, m)) por(m.t, m.texto, 'Marco', m.peso);
  // A vida comum também conquista: o diploma, os anos no mesmo trabalho, os filhos criados.
  const fim = v.morte?.t ?? v.t, f = v.eu.genero === 'feminino';
  const diplomaNoAno = new Set(v.caminhos.marcas.filter(m => m.tipo === 'formacao').map(m => anoDe(m.t)));
  for (const c of v.educacao.concluidos) if (c.nivel !== 'livre' && !diplomaNoAno.has(anoDe(c.tFim))) por(c.tFim, `Diploma: ${c.nome}`, 'Vida', 2);
  for (const e of [...v.trabalho.historico, ...(v.trabalho.atual ? [{ ...v.trabalho.atual, tFim: fim }] : [])]) {
    const n = Math.floor((e.tFim - e.tInicio) / 12), oc = ocupacaoOuNula(e.ocupacaoId);
    if (n >= 10 && oc) por(e.tFim, `${n} anos como ${oc.nome[f ? 1 : 0]}`, 'Vida', n >= 20 ? 2 : 1);
  }
  for (const [id, x] of Object.entries(v.vinculos)) {
    const p = v.pessoas[id], t18 = p ? p.tNasc + 216 : 0;
    if (x.parentesco === 'filho' && p && p.tNasc >= v.eu.tNasc && t18 <= fim && (p.vivo || (p.tMorte ?? 0) >= t18)) por(t18, `Viu ${p.nome} chegar aos 18`, 'Vida', 1);
  }
  const vistos = new Set<string>();
  return out.filter(c => { const k = `${limpo(c.texto)}|${c.ano}`; if (vistos.has(k)) return false; vistos.add(k); return true; }).sort((a, b) => a.t - b.t);
}

/**
 * VIDA 57 · fase 18 · o resumo que vai no link (a parte que lê a vida) e o resultado do desafio da semana.
 */
import type { Vida } from '../../tipos';
import { idade, seusFilhos71 } from '../../nucleo';
import { anoDe } from '../../tempo';
import { formatarDinheiroCheio } from '../../mundo/moeda';
import { paisDaVida } from '../../mundo/vida';
import { nomeLugar } from '../../dados/lugares';
import { balanco } from '../../sistemas/dinheiro';
import { trajetoriasDaVida } from '../../sistemas/legado';
import { herancaDoFim } from '../../sistemas/sucessao';
import type { VidaLida57 } from './codigo57';
import type { Objetivo57 } from './desafio57';

const cortar = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

/** O objetivo do desafio foi cumprido nesta vida? */
export function cumpriuObjetivo57(v: Vida, o: Objetivo57): boolean {
  switch (o) {
    case 'oitenta': return idade(v) >= 80;
    case 'sem_divida': return !!v.morte && !v.financas.negativado && v.financas.conta >= 0 && v.financas.dividas.every(d => d.saldo <= 0);
    case 'milhao': return balanco(v).liquido >= 1000000;
    case 'casa': return v.financas.bens.some(b => b.tipo === 'imovel');
    case 'tres_filhos': return seusFilhos71(v).length >= 3;
    case 'diploma': return v.educacao.concluidos.some(c => /superior|gradua|bachar|licenc|tecnolog/i.test(`${(c as unknown as { nivel?: string }).nivel ?? ''} ${(c as unknown as { tipo?: string }).tipo ?? ''}`));
    case 'ficha_limpa': return idade(v) >= 60 && !(v.justica?.antecedentes ?? []).some(a => a.desfecho === 'prisao' || a.desfecho === 'alternativa');
    case 'selecao': return !!v.caminhos.esporte?.selecao?.torneios.length || (v.caminhos.esporte?.selecao as unknown as { convocacoes?: number } | undefined)?.convocacoes! > 0;
  }
}

/** O resumo da tela final, pronto para ir no endereço. */
export function vidaParaLer57(v: Vida): VidaLida57 {
  const nasc = anoDe(v.eu.tNasc), morte = anoDe(v.morte?.t ?? v.t);
  const marcos = v.biografia.filter(e => e.relevancia === 'marco' && e.t <= (v.morte?.t ?? v.t)).sort((a, b) => a.t - b.t);
  // Até 24 marcos, espalhados pela vida inteira (o primeiro e o último ficam).
  const escolhidos = marcos.length <= 24 ? marcos : Array.from({ length: 24 }, (_, k) => marcos[Math.round(k * (marcos.length - 1) / 23)]);
  const fita = escolhidos.map(e => [Math.min(morte, Math.max(nasc, anoDe(e.t))), cortar(e.texto, 150)] as [number, string]);
  const trajetorias = [...trajetoriasDaVida(v)].sort((a, b) => ((b as unknown as { peso?: number }).peso ?? 0) - ((a as unknown as { peso?: number }).peso ?? 0)).slice(0, 6).sort((a, b) => a.de - b.de)
    .map(t => [cortar(t.titulo, 60), cortar(t.periodo, 24), cortar(t.resumo, 220)] as [string, string, string]);
  const deixou = Math.round(v.morte ? herancaDoFim(v).liquido : balanco(v).liquido), pais = paisDaVida(v);
  const d = v.desafio57;
  return {
    v: 1, nome: cortar(`${v.eu.nome} ${v.eu.sobrenome}`.trim(), 80), nasc, morte, idade: idade(v), causa: cortar(v.morte?.causa ?? '', 160),
    natal: cortar(nomeLugar(v.eu.municipioNatal), 80), fim: cortar(nomeLugar(v.moradia.municipioId), 80),
    deixou, ...(pais !== 'BR' ? { valor: formatarDinheiroCheio(deixou, pais) } : {}), filhos: seusFilhos71(v).length, trajetorias, fita,
    ...(v.dev57 ? { dev: 1 as const } : {}), ...(v.rapido57 && v.rapido57.anos > 0 ? { rapida: 1 as const } : {}),
    ...(d ? { desafio: { semana: d.semana, objetivo: d.objetivo, ok: cumpriuObjetivo57(v, d.objetivo as Objetivo57) ? 1 as const : 0 as const } } : {})
  };
}

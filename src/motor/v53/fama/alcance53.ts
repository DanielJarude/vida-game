/**
 * VIDA 53 · O ALCANCE DO NOME. Modelo: Temporada (o ano público) + Campo (a conta como algo que se cuida).
 *
 * "Sou um jogador multicampeão de títulos internacionais e não passo de 300 mil seguidores." A notoriedade (0–100) diz
 * QUANTO o público conhece a pessoa, mas não ONDE: o ídolo de um clube do interior e o campeão da Champions podiam ter a
 * mesma notoriedade — e o mesmo teto de público nas redes (uns 5 milhões). Agora o nome tem um alcance:
 *
 *   local        quem brilha numa divisão de baixo, numa cidade, num cargo municipal
 *   nacional     a elite do país, a novela, o mandato no Congresso
 *   continental  o título continental, a seleção, a elite de uma liga grande da Europa, a presidência
 *   mundial      a Bola de Ouro, a Copa do Mundo, o mundial de clubes somado a anos de seleção
 *
 * O fator multiplica o "público do nome" de cada rede (`redes.publicoDoNome`). Referências do dono do jogo (13/12/2026):
 * craque mundial 20–150 mi; campeão continental titular 2–15 mi; ídolo nacional 500 mil–3 mi; Série B abaixo de 300 mil.
 */
import type { ConquistaEsportiva, Vida } from '../../tipos';
import { ehElite } from '../../dados/clubes';
import { paisDaCidade } from '../../dados/lugares';

export type Alcance53 = 'local' | 'nacional' | 'continental' | 'mundial';

/** As ligas cujo topo é visto no mundo inteiro (a elite delas já é vitrine continental). */
const LIGAS_VITRINE = new Set(['ES', 'GB', 'EN', 'IT', 'DE', 'FR']);

/**
 * O quanto um feito põe o nome na frente do público (para a notoriedade e para o pico de seguidores). Pelo id estável da
 * competição quando existe; senão, pelo nome.
 */
export function pesoDoFeito53(c: ConquistaEsportiva): number {
  const id = c.competicaoId ?? '';
  const protagonista = c.papel !== 'elenco';
  if (c.tipo === 'premio') {
    if (id === 'premio:bola_de_ouro' || id === 'premio:the_best') return 26;
    if (id.startsWith('premio:')) return 12;
    return 3; // a seleção do campeonato
  }
  if (c.tipo === 'selecao') {
    if (!/^Campe/.test(c.texto)) return /Primeira convocação/.test(c.texto) ? 4 : 0;
    if (id === 'sel:mundial' || /mundial|Copa do Mundo/i.test(c.competicao)) return protagonista ? 30 : 16;
    return protagonista ? 14 : 7;
  }
  if (c.tipo === 'titulo') {
    const k = protagonista ? 1 : 0.5;
    if (id.startsWith('mundial:')) return 16 * k;
    if (id.startsWith('cont:')) return 13 * k;
    if (id.startsWith('copa:')) return 6 * k;
    if (id.startsWith('est:')) return 2 * k;
    if (ehElite(c.competicao)) return 8 * k;
    return 2 * k;
  }
  if (c.tipo === 'final' && (id.startsWith('cont:') || id.startsWith('mundial:'))) return 4;
  return 0;
}

/** O fator de alcance: multiplica o público possível em cada rede. */
export const FATOR_ALCANCE53: Record<Alcance53, number> = { local: 0.35, nacional: 1, continental: 3, mundial: 10 };

/** De onde o nome alcança, e o quanto isso multiplica o público (com os feitos de cada patamar somando). */
export function alcanceDoNome53(v: Vida): { alcance: Alcance53; fator: number } {
  const pal = v.caminhos.palmares ?? [];
  const e = v.caminhos.esporte;
  let mundial = 0, continental = 0;
  for (const c of pal) {
    const id = c.competicaoId ?? '';
    const p = pesoDoFeito53(c);
    if (p >= 16 && (id === 'premio:bola_de_ouro' || id === 'premio:the_best' || id.startsWith('mundial:') || id === 'sel:mundial' || (c.tipo === 'selecao' && /mundial|Copa do Mundo/i.test(c.competicao)))) mundial++;
    else if (p >= 7 && (id.startsWith('cont:') || id.startsWith('sel:') || c.tipo === 'selecao' || id.startsWith('premio:'))) continental++;
  }
  const sel = e?.selecao;
  const jogosSel = sel?.jogos ?? 0;
  const naVitrine = e?.fase === 'profissional' && e.nivel >= 4 && LIGAS_VITRINE.has(paisDaCidade(e.municipioId));
  // Anos de seleção numa vitrine com título continental: o mundo inteiro conhece (sem precisar da Copa).
  if (mundial === 0 && continental >= 2 && jogosSel >= 25 && naVitrine) mundial = 1;
  if (mundial > 0) return { alcance: 'mundial', fator: FATOR_ALCANCE53.mundial + 3 * Math.min(5, mundial - 1) + Math.min(4, continental) * 0.5 };
  if (continental > 0 || jogosSel >= 10 || naVitrine) return { alcance: 'continental', fator: FATOR_ALCANCE53.continental + 0.4 * Math.min(4, continental) + (naVitrine ? 0.5 : 0) };
  // Fora do esporte: o cargo, a obra, o negócio.
  const pol = v.caminhos.politica;
  const cargo = pol && pol.fase !== 'encerrada' ? pol.mandato?.cargo : undefined;
  if (cargo === 'presidente') return { alcance: 'continental', fator: FATOR_ALCANCE53.continental };
  if (cargo === 'vereador' || cargo === 'prefeito') return { alcance: 'local', fator: 0.6 };
  const origem = v.notoriedade?.fonte;
  // O atleta fora da elite (as divisões de baixo, a base): o nome é da cidade.
  if (origem === 'esporte' && e && e.fase === 'profissional' && e.nivel <= 2 && jogosSel === 0) return { alcance: 'local', fator: FATOR_ALCANCE53.local };
  return { alcance: 'nacional', fator: FATOR_ALCANCE53.nacional };
}

/** Os feitos de um período (para o salto do ano e o post do momento), o maior primeiro. */
export function feitosDoPeriodo53(v: Vida, desde: number, ate = v.t): { c: ConquistaEsportiva; peso: number }[] {
  return (v.caminhos.palmares ?? []).filter(c => c.t >= desde && c.t <= ate).map(c => ({ c, peso: pesoDoFeito53(c) })).filter(x => x.peso > 0).sort((a, b) => b.peso - a.peso);
}

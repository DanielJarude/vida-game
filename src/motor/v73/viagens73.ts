/**
 * VIDA 73 — UMA LISTA SÓ DE VIAGENS. O jogo tinha três catálogos na tela ao mesmo tempo (a viagem pelo país e para fora,
 * os destinos por região e "Mais viagens"), e Paris aparecia em três. Aqui cada LUGAR aparece uma vez, com os motivos que
 * esta vida tem para ir; cada motivo segue sendo a viagem do motor dele (nenhuma regra, preço ou efeito mudou). Puro.
 */
import type { Vida } from '../tipos';
import { catalogoDeViagem, experienciasPossiveis } from '../sistemas/experiencias';
import { paisDoCatalogo } from '../mundo/registro';
import { nomeDoPais57, type Destino57, type Regiao57 } from '../dados57/destinos57';
import { contaDaViagem57, destinosDaVida57, fechado57, meios57, motivosDoDestino57, portaDaViagem57, type Motivo57 } from '../v57/viagem/viagem57';
import { catalogoViagens14, destinos14 } from '../v14/viagens/viagens14';
import { idade } from '../nucleo';
import { paisDaVida } from '../mundo/vida';

export type Motivo73 = Motivo57 | 'aprender' | 'famoso' | 'luxo';
export const NOME_MOTIVO73: Record<Motivo73, string> = {
  ferias: 'Férias', trabalho: 'A trabalho', evento: 'Festa ou evento', familia: 'Visitar a família', romaria: 'Romaria', aprender: 'Aprender algo', famoso: 'Lugar famoso', luxo: 'Luxo'
};
export type Programa73 =
  | { via: 'v57'; motivo: Motivo73; nome: string; preco: number }
  | { via: 'experiencia'; motivo: Motivo73; nome: string; preco: number; exp: 'viagem_pais' | 'viagem_exterior'; duracoes: { escolha: string; nome: string; dias: number; custo: number }[] }
  | { via: 'v14'; motivo: Motivo73; nome: string; preco: number; destino: string; dias: readonly number[]; descricao: string; epoca?: string; sozinho: boolean };
export interface Lugar73 {
  id: string; nome: string; pais: string; onde: string; regiao: Regiao57; descricao: string;
  programas: Programa73[];
  /** O destino do catálogo por região, quando existe (o meio de transporte, o visto, a festa). */
  d57?: Destino57;
  fechado?: { motivo: string; reabre?: number };
  conhecido?: boolean; voltar?: boolean;
}

/** O mesmo lugar com ids diferentes nos catálogos: tudo vai para o destino por região. */
const MESMO: Record<string, string> = {
  'e:amazonia': 'br_manaus', 'e:chapada': 'br_chapada_diamantina', 'e:lencois': 'br_lencois_ma', 'e:jeri': 'br_jericoacoara', 'e:noronha': 'br_noronha', 'e:salvador': 'br_salvador', 'e:bonito': 'br_bonito',
  'e:pantanal': 'br_pantanal', 'e:ouro_preto': 'br_ouro_preto', 'e:rio': 'br_rio', 'e:foz': 'br_foz', 'e:gramado': 'br_gramado', 'e:montevideu': 'as_montevideu', 'e:santiago': 'as_santiago', 'e:cusco': 'as_cusco',
  'e:cartagena': 'as_cartagena', 'e:cidade_mexico': 'an_cidade_mexico', 'e:nova_york': 'an_nova_york', 'e:lisboa': 'eu_lisboa', 'e:paris': 'eu_paris', 'e:roma': 'eu_roma', 'e:toquio': 'as_toquio',
  neg_sao_paulo: 'br_sao_paulo', neg_buenos_aires: 'e:buenos_aires', neg_nova_york: 'an_nova_york', neg_las_vegas: 'an_las_vegas', neg_londres: 'eu_londres', neg_lisboa: 'eu_lisboa', neg_dubai: 'as_dubai',
  cul_dublin: 'eu_dublin', cul_buenos_tango: 'e:buenos_aires', cul_marrakech: 'af_marrakech', cul_lisboa_letras: 'eu_lisboa',
  evt_oktoberfest: 'eu_baviera', evt_veneza: 'eu_veneza', evt_muertos: 'an_cidade_mexico', evt_edimburgo: 'eu_escocia', evt_wimbledon: 'eu_londres',
  mar_machu_picchu: 'as_cusco', mar_gize: 'af_cairo', mar_muralha: 'as_pequim', mar_taj_mahal: 'as_india', mar_petra: 'as_petra', mar_acropole: 'eu_atenas', mar_sagrada: 'eu_barcelona', mar_chichen: 'an_cancun', mar_angkor: 'as_camboja',
  lux_maldivas: 'as_maldivas', lux_safari: 'af_serengeti', lux_dubai: 'as_dubai', lux_paris: 'eu_paris', lux_alpes: 'eu_suica'
};
const MOTIVO_14: Record<string, Motivo73> = { negocios: 'trabalho', cultural: 'aprender', evento: 'evento', marco: 'famoso', luxo: 'luxo' };
const REGIAO: Record<string, Regiao57> = { america_sul: 'am_sul', america_norte: 'am_norte', america_central_caribe: 'am_norte', europa: 'europa', africa: 'africa', asia: 'asia', oceania: 'oceania' };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nomeDoPais = (iso: string) => { try { return paisDoCatalogo(iso).nome; } catch { return nomeDoPais57(iso); } };
const regiaoDe = (v: Vida, iso: string): Regiao57 => { if (iso === paisDaVida(v)) return iso === 'BR' ? 'br_capitais' : 'em_casa'; try { return REGIAO[paisDoCatalogo(iso).regiao] ?? 'europa'; } catch { return 'europa'; } };

/** Por que não há para onde ir (ou nada). */
export const portaDasViagens73 = (v: Vida): string | undefined => portaDaViagem57(v);

export function lugaresParaIr73(v: Vida): Lugar73[] {
  const por = new Map<string, Lugar73>();
  if (!portaDaViagem57(v)) for (const d of destinosDaVida57(v)) {
    const fechado = fechado57(v, d);
    const barato = [...meios57(v, d)].sort((a, b) => a.transporte - b.transporte)[0];
    const programas: Programa73[] = fechado ? [] : motivosDoDestino57(v, d).map(m => ({ via: 'v57', motivo: m, nome: NOME_MOTIVO73[m], preco: contaDaViagem57(v, d, d.dias[0], m, barato.meio, 'so')?.total ?? barato.transporte }));
    por.set(d.id, { id: d.id, nome: cap(d.nome), pais: d.pais, onde: d.regiao === 'familia' ? 'Parente que mora longe' : nomeDoPais57(d.pais), regiao: d.regiao, descricao: d.descricao, programas, d57: d, ...(fechado ? { fechado } : {}), ...(v.viagem57?.voltar[d.id] ? { voltar: true } : {}) });
  }
  // A viagem de sempre (pelo país, para fora): só onde o destino por região ainda não oferece férias.
  const possiveis = experienciasPossiveis(v);
  for (const id of ['viagem_pais', 'viagem_exterior'] as const) {
    if (!possiveis.includes(id)) continue;
    for (const g of catalogoDeViagem(v, id).grupos) for (const l of g.lugares) {
      const chave = `e:${l.id}`, ja = por.get(MESMO[chave] ?? chave) ?? [...por.values()].find(x => x.nome === l.nome && x.regiao !== 'familia');
      if (ja) { if (!ja.fechado && !ja.programas.some(p => p.motivo === 'ferias')) ja.programas.unshift({ via: 'experiencia', motivo: 'ferias', nome: 'Férias', preco: l.aPartirDe, exp: id, duracoes: l.duracoes }); continue; }
      const regiao: Regiao57 = id === 'viagem_pais' ? 'em_casa' : REGIAO_DO_NOME(g.secao);
      por.set(chave, { id: chave, nome: l.nome, pais: id === 'viagem_pais' ? paisDaVida(v) : '', onde: g.nome, regiao, descricao: '', programas: [{ via: 'experiencia', motivo: 'ferias', nome: 'Férias', preco: l.aPartirDe, exp: id, duracoes: l.duracoes }] });
    }
  }
  if (idade(v) >= 18) {
    const dados = new Map(destinos14(v).map(d => [d.id, d]));
    for (const g of catalogoViagens14(v)) for (const d of g.destinos) {
      const x = dados.get(d.id)!, motivo = MOTIVO_14[g.tipo];
      const p: Programa73 = { via: 'v14', motivo, nome: `${NOME_MOTIVO73[motivo]}: ${d.nome}`, preco: d.aPartirDe, destino: d.id, dias: d.dias, descricao: d.descricao, ...(d.epoca ? { epoca: d.epoca } : {}), sozinho: g.tipo === 'negocios' };
      const alvo = por.get(MESMO[d.id] ?? '') ?? [...por.values()].find(l => l.nome === cap(d.nome) && l.regiao !== 'familia');
      if (alvo) { if (!alvo.fechado) alvo.programas.push(p); if (d.conhecido) alvo.conhecido = true; continue; }
      por.set(d.id, { id: d.id, nome: cap(d.nome), pais: x.paises[0], onde: d.onde || nomeDoPais(x.paises[0]), regiao: regiaoDe(v, x.paises[0]), descricao: d.descricao, programas: [p], ...(d.conhecido ? { conhecido: true } : {}) });
    }
  }
  return [...por.values()];
}
function REGIAO_DO_NOME(secao?: string): Regiao57 {
  const s = secao ?? '';
  return /do Sul/.test(s) ? 'am_sul' : /América|Caribe/.test(s) ? 'am_norte' : /África/.test(s) ? 'africa' : /Ásia|Oriente/.test(s) ? 'asia' : /Oceania/.test(s) ? 'oceania' : 'europa';
}

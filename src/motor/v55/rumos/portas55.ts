/**
 * VIDA 55 · AS PORTAS QUE NÃO SE VIAM — a regra de entrada do cinema (dirigir) e do espaço (a seleção de astronautas), num
 * lugar só. O acontecimento que abre a porta (`conteudo/acontecimentos53Artes` e `53Espaco`) e o explorador de carreiras
 * (`v55/rumos/rumos55`) leem daqui: o que a tela diz que falta é o que o jogo cobra.
 */
import type { Vida } from '../../tipos';
import { idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { paisDaVida } from '../../mundo/vida';
import { nomePor } from '../../sistemas/notoriedade';
import { programaDoPais53, type Programa53 } from '../../v53/espaco/tiposEspaco53';

export interface Falta55 { ok: boolean; texto: string }

const trilhaDe = (v: Vida) => (v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId)?.trilha : undefined);
const obrasNo = (v: Vida, oc: string) => (v.obra53?.oc === oc ? v.obra53.feitos.length : 0);

/* ------------------------------------------------------------------ o cinema */

export const IDADE_CINEMA55: [number, number] = [20, 62];
const DE_CENA = ['serie', 'novela', 'filme', 'curta', 'teatro'];
export const trabalhosDeCena55 = (v: Vida) => (v.caminhos.curriculo ?? []).filter(x => DE_CENA.includes(x.tipo) && x.papel !== 'direção').length;
export const livros55 = (v: Vida) => [...(v.passado55?.obras ?? []), ...(v.obra53 ? [v.obra53] : [])].filter(o => o.perfil === 'escrita').flatMap(o => o.feitos).filter(f => f.resultado !== 'fracasso').length;

/** Por qual porta esta vida pode ser chamada para dirigir (nenhuma: ninguém liga ainda). */
export function portaDoCinema55(v: Vida): 'ator' | 'imagem' | 'escrita' | undefined {
  const o = v.trabalho.atual?.ocupacaoId;
  const i = idade(v);
  if (!o || o === 'diretor_cinema' || i < IDADE_CINEMA55[0] || i > IDADE_CINEMA55[1]) return undefined;
  if (trilhaDe(v) === 'cena' && (trabalhosDeCena55(v) >= 5 || nomePor(v, 'arte') >= 35)) return 'ator';
  if ((o === 'produtor_audiovisual' || o === 'fotografo') && obrasNo(v, o) >= 3) return 'imagem';
  if (o === 'escritor' && livros55(v) >= 2) return 'escrita';
  return undefined;
}

export function faltaParaDirigir55(v: Vida): Falta55[] {
  const o = v.trabalho.atual?.ocupacaoId ?? '';
  const i = idade(v);
  const cena = trabalhosDeCena55(v), foto = Math.max(obrasNo(v, 'produtor_audiovisual'), obrasNo(v, 'fotografo')), livros = livros55(v);
  return [
    { ok: i >= IDADE_CINEMA55[0] && i <= IDADE_CINEMA55[1], texto: `Ter entre ${IDADE_CINEMA55[0]} e ${IDADE_CINEMA55[1]} anos` },
    { ok: portaDoCinema55(v) === 'ator', texto: `Trabalhar como ator e ter cinco trabalhos de cena (você tem ${cena}) ou um nome conhecido na arte` },
    { ok: portaDoCinema55(v) === 'imagem', texto: `ou trabalhar como fotógrafo ou produtor audiovisual, com três trabalhos entregues (${o === 'fotografo' || o === 'produtor_audiovisual' ? `você tem ${foto}` : 'não é o seu trabalho agora'})` },
    { ok: portaDoCinema55(v) === 'escrita', texto: `ou trabalhar como escritor, com dois livros que deram certo (${o === 'escritor' ? `você tem ${livros}` : 'não é o seu trabalho agora'})` }
  ];
}

/* ------------------------------------------------------------------ o espaço */

export const IDADE_ESPACO55: [number, number] = [26, 46];
/** De quantos em quantos anos a agência abre a seleção (no jogo; as reais variam). Quem cabe nela fica sabendo. */
const INTERVALO_DA_SELECAO = 4;
const TRILHAS_CIENCIA = ['engenharia', 'pesquisa', 'academia', 'medicina', 'tecnologia', 'dados'];
const NIVEIS = ['superior', 'pos', 'mestrado', 'doutorado', 'residencia'];
const pilotoDaForca = (v: Vida) => v.farda403?.corp === 'aeronautica' && (v.t - v.farda403.tCorp) / 12 >= 5;
const diplomado = (v: Vida) => v.educacao.concluidos.some(x => NIVEIS.includes(x.nivel));
const naCiencia = (v: Vida) => TRILHAS_CIENCIA.includes(trilhaDe(v) ?? '');

/** O ano em que a próxima seleção do país abre, a partir de `ano` (o mesmo para todas as vidas do país). */
export function proximaSelecao55(pais: string, ano: number): number {
  const base = [...pais].reduce((s, c) => s + c.charCodeAt(0), 0) % INTERVALO_DA_SELECAO;
  for (let a = ano; a < ano + INTERVALO_DA_SELECAO; a++) if (a % INTERVALO_DA_SELECAO === base) return a;
  return ano;
}

/** Cabe na seleção (a idade, o programa do país, o voo ou a ciência): o edital ainda precisa estar aberto. */
export function cabeNaSelecao55(v: Vida): { p: Programa53; pil: boolean } | undefined {
  const p = programaDoPais53(paisDaVida(v), anoDe(v.t));
  const i = idade(v);
  if (!p || v.astro53 || v.trabalho.atual?.ocupacaoId === 'astronauta' || i < IDADE_ESPACO55[0] || i > IDADE_ESPACO55[1]) return undefined;
  const pil = pilotoDaForca(v);
  if (!pil && (p.soPilotos || !naCiencia(v) || !diplomado(v))) return undefined;
  return { p, pil };
}
export const selecaoAberta55 = (v: Vida) => (proximaSelecao55(paisDaVida(v), anoDe(v.t)) === anoDe(v.t) ? cabeNaSelecao55(v) : undefined);

export function faltaParaOEspaco55(v: Vida): Falta55[] {
  const ano = anoDe(v.t), pais = paisDaVida(v), i = idade(v);
  const p = programaDoPais53(pais, ano);
  const out: Falta55[] = [
    { ok: !!p, texto: p ? `Morar num país com programa espacial (aqui, ${p.agencia})` : 'Morar num país com programa espacial nesta época (Estados Unidos desde 1959; Europa, Canadá, Japão, China, Brasil e Índia, mais tarde)' },
    { ok: i >= IDADE_ESPACO55[0] && i <= IDADE_ESPACO55[1], texto: `Ter entre ${IDADE_ESPACO55[0]} e ${IDADE_ESPACO55[1]} anos` },
    { ok: pilotoDaForca(v), texto: 'Cinco anos na Aeronáutica (a Força Aérea)' }
  ];
  if (p?.soPilotos) out.push({ ok: false, texto: 'Neste programa e nesta época, só entram pilotos militares' });
  else out.push({ ok: diplomado(v) && naCiencia(v), texto: 'ou diploma superior e um trabalho em engenharia, pesquisa, medicina, tecnologia ou dados' });
  if (p && i <= IDADE_ESPACO55[1]) out.push({ ok: proximaSelecao55(pais, ano) === ano, texto: `A seleção aberta: a próxima é em ${proximaSelecao55(pais, ano)}` });
  return out;
}

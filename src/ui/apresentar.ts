/**
 * Apresentação: estado do motor → palavras para a tela.
 * Relações, saúde e humor aparecem como palavras, nunca como números.
 */

import { situacaoProfissional } from '../motor/sistemas/situacaoProfissional';
import { melhorAmigoId } from '../motor/sistemas/lacos';
import { doClubeParaVida, formatarDinheiroCurto } from '../motor/mundo/moeda';
import { nomeDoPais } from '../motor/mundo/registro';
import { capituloDaVida } from '../motor/sistemas/vinculos';
import type { Entrada, Pessoa, Vida, Vinculo } from '../motor/tipos';
import { idade, idadePessoa, moraCom, parceiro } from '../motor/nucleo';
import { anoDe } from '../motor/tempo';
import { flex, rotuloParentesco, listaNatural } from '../motor/texto';
import { moradores70 } from '../motor/sistemas/divide70';
import { foraAgora74 } from './v71/agora74';
import { semCasa70 } from '../motor/sistemas/estrada70';
import { descreverEstagio } from '../motor/sistemas/romance';
import { colegaDeEquipe, descricaoOrigem } from '../motor/sistemas/social';
import { rotuloSerie } from '../motor/sistemas/escola';
import { curso } from '../motor/dados/cursos';
import { nomeOcupacaoId } from '../motor/sistemas/trabalho';
import { municipio, nomeDaDivisao, rotuloPerfil } from '../motor/dados/lugares';

export interface AnoDeVida {
  idade: number;
  ano: number;
  /** VIDA 55: "1966–67": o ano de vida vai de um aniversário ao outro e cruza dois do calendário. */
  calendario: string;
  entradas: Entrada[];
}

export function anosDaBiografia(v: Vida, incluirCotidiano = true): AnoDeVida[] {
  const porIdade = new Map<number, Entrada[]>();
  for (const e of v.biografia) {
    if (e.relevancia === 'tecnico') continue;
    if (!incluirCotidiano && e.relevancia === 'cotidiano') continue;
    const lista = porIdade.get(e.idade) ?? [];
    lista.push(e);
    porIdade.set(e.idade, lista);
  }
  return [...porIdade.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([i, entradas]) => ({
      idade: i,
      ano: anoDe(v.eu.tNasc) + i,
      calendario: calendarioDoAno(anoDe(v.eu.tNasc) + i, entradas),
      // marcos primeiro, depois a ordem em que aconteceram
      entradas: [...entradas].sort((a, b) => peso(b) - peso(a) || a.t - b.t)
    }));
}

/** Só junta o ano seguinte quando algo do bloco aconteceu nele. */
function calendarioDoAno(ano: number, entradas: Entrada[]): string {
  const depois = entradas.some(e => anoDe(e.t) > ano), antes = entradas.some(e => anoDe(e.t) <= ano);
  return !depois ? String(ano) : antes ? `${ano}–${String(ano + 1).slice(2)}` : String(ano + 1);
}

const peso = (e: Entrada) => (e.relevancia === 'marco' ? 2 : e.relevancia === 'biografia' ? 1 : 0);

/* ------------------------------------------------------- REWORK 7.5 — os fios de um ano
   No playtest, a amizade feita no futebol aparecia colada à escolha sobre o vaso quebrado: duas histórias
   independentes, lidas como uma só. Um ano agora se lê em FIOS: o que é da mesma história fica junto (as mesmas
   pessoas; uma consequência e a sua origem), o que é independente ganha distância. Cada acontecimento diz a sua
   NATUREZA — e a natureza vem do motor (escolha do jogador, `segue`, relevância, tema, pessoas), nunca de adivinhar
   pelo texto. */

/** O que um acontecimento é, para a leitura. */
export type Natureza = 'consequencia' | 'escolha' | 'virada' | 'marco' | 'gente' | 'acontecimento' | 'cotidiano';

/** Temas em que um marco muda a trajetória (o rumo da vida, não só o ano): trabalho, estudo, casa, lugar. */
const TEMAS_DE_RUMO = new Set<Entrada['tema']>(['trabalho', 'estudo', 'escola', 'casa', 'lugar']);
/** Acontecimentos sociais que mudam a vida de forma duradoura. */
const EVENTOS_DE_RUMO = new Set(['casamento', 'uniao', 'divorcio', 'viuvez', 'filho_nasceu']);
const TEMAS_DE_GENTE = new Set<Entrada['tema']>(['amor', 'familia', 'filhos', 'amizade', 'perda', 'morte', 'nascimento']);

export function naturezaDe(e: Entrada): Natureza {
  if (e.segue) return 'consequencia';
  if (e.escolha) return 'escolha';
  if (e.relevancia === 'marco' && (TEMAS_DE_RUMO.has(e.tema) || (e.evento && EVENTOS_DE_RUMO.has(e.evento.tipo)))) return 'virada';
  if (e.relevancia === 'marco') return 'marco';
  if (e.relevancia === 'cotidiano') return 'cotidiano';
  if (TEMAS_DE_GENTE.has(e.tema) && e.pessoas?.length) return 'gente';
  return 'acontecimento';
}

export interface Fio {
  /** O id da primeira entrada (chave estável para a tela). */
  id: string;
  entradas: Entrada[];
  /** O peso do fio: o da entrada mais pesada (2 marco · 1 biografia · 0 cotidiano). */
  peso: number;
  /** Fio de miudezas: o cotidiano solto do ano, junto numa linha discreta (não um fio por frase). */
  miudo?: boolean;
}

/**
 * Os fios de um ano. Duas entradas são da mesma história quando o motor as liga: uma é consequência da outra
 * (`segue`), ou falam das mesmas pessoas. O resto é independente. O cotidiano que não se liga a nada vira um fio só,
 * de miudezas, no fim. Ordem: os fios mais pesados primeiro (o marco do ano abre o ano), depois a ordem em que
 * começaram; dentro do fio, a ordem em que aconteceram (a origem antes da consequência).
 */
/**
 * VIDA 28: a ordem em que o motor escreveu (o id das entradas da vida é sequencial, em base 36: "e1a" vem antes de
 * "e1b"). No mesmo mês, é ela que diz o que veio antes — não a relevância (o marco não pula para antes da causa).
 * Ids de outra origem (pessoas do mundo, `q19…`) não têm ordem: ficam onde estavam.
 */
function ordemDeEscrita(e: Entrada): number {
  return /^e[0-9a-z]+$/.test(e.id) ? parseInt(e.id.slice(1), 36) : 0;
}

export function fiosDoAno(entradas: Entrada[]): Fio[] {
  const pai = entradas.map((_, k) => k);
  const raiz = (k: number): number => (pai[k] === k ? k : (pai[k] = raiz(pai[k])));
  const unir = (a: number, b: number) => { const x = raiz(a), y = raiz(b); if (x !== y) pai[Math.max(x, y)] = Math.min(x, y); };
  const porId = new Map(entradas.map((e, k) => [e.id, k]));
  const porPessoa = new Map<string, number>();
  const porFio = new Map<string, number>();
  entradas.forEach((e, k) => {
    if (e.segue && porId.has(e.segue)) unir(k, porId.get(e.segue)!);
    // VIDA 28: a mesma trajetória (o esporte, a escola) é um fio só — lido na ordem em que aconteceu.
    if (e.fio) { const j = porFio.get(e.fio); if (j === undefined) porFio.set(e.fio, k); else unir(k, j); }
    for (const id of e.pessoas ?? []) {
      const j = porPessoa.get(id);
      if (j === undefined) porPessoa.set(id, k); else unir(k, j);
    }
  });
  const grupos = new Map<number, Entrada[]>();
  entradas.forEach((e, k) => { const r = raiz(k); grupos.set(r, [...(grupos.get(r) ?? []), e]); });
  const fios: Fio[] = [];
  const miudezas: Entrada[] = [];
  for (const g of grupos.values()) {
    if (g.length === 1 && g[0].relevancia === 'cotidiano') { miudezas.push(g[0]); continue; }
    const ordem = [...g].sort((a, b) => a.t - b.t || (a.segue === b.id ? 1 : b.segue === a.id ? -1 : 0) || ordemDeEscrita(a) - ordemDeEscrita(b));
    fios.push({ id: ordem[0].id, entradas: ordem, peso: Math.max(...g.map(peso)) });
  }
  fios.sort((a, b) => b.peso - a.peso || a.entradas[0].t - b.entradas[0].t);
  if (miudezas.length) fios.push({ id: miudezas[0].id, entradas: [...miudezas].sort((a, b) => a.t - b.t), peso: 0, miudo: true });
  return fios;
}

/** O capítulo da vida: a mesma tabela do motor (`vinculos.FASES_DA_VIDA`). */
export const faseDaVida = (i: number): string => capituloDaVida(i);

/* -------------------------------------------------------------- Pessoas */

export function rotuloDe(v: Vida, p: Pessoa, vin: Vinculo): string {
  if (vin.romance?.secreto && vin.romance.estagio !== 'ex') return 'alguém que você vê escondido';
  if (vin.romance?.trisal && vin.romance.estagio !== 'ex') return `${descreverEstagio(p.genero, vin.romance.estagio === 'saindo' ? 'namoro' : vin.romance.estagio)}, no trisal`;
  // REWORK 11 · REL-11.4: o vínculo consentido fora da parceria principal (não é segredo).
  if (vin.romance?.paralelo && vin.romance.estagio !== 'ex') return vin.romance.estagio === 'saindo' ? 'saindo juntos, dentro do combinado' : descreverEstagio(p.genero, vin.romance.estagio);
  if (!vin.parentesco && v.fatos[`ex_genro_${p.id}`] !== undefined) return flex(p.genero, 'ex-genro', 'ex-nora', 'ex-genre');
  // VIDA 70: quem gerou você (depois do encontro) e o irmão gêmeo.
  if (!vin.parentesco && v.eu.biologicos?.includes(p.id)) return flex(p.genero, 'pai biológico', 'mãe biológica', 'quem gerou você');
  if (p.gemeoDe === 'eu' && vin.parentesco === 'irmao') return flex(p.genero, 'seu irmão gêmeo', 'sua irmã gêmea', 'sue irmane gêmee');
  if (vin.parentesco) {
    const r = rotuloParentesco(p, vin.parentesco);
    return `${flex(p.genero, 'seu', 'sua', 'sue')} ${r}`;
  }
  if (vin.romance && vin.romance.estagio !== 'interesse' && vin.romance.estagio !== 'ex') {
    const e = descreverEstagio(p.genero, vin.romance.estagio);
    return vin.romance.estagio === 'saindo' ? 'vocês estão saindo' : `${flex(p.genero, 'seu', 'sua', 'sue')} ${e}`;
  }
  if (vin.romance?.estagio === 'ex') return `${flex(p.genero, 'seu', 'sua', 'sue')} ex`;
  // Quem divide um negócio com você é sócio antes de ser colega.
  const n = v.caminhos.negocio;
  if (n && n.estado !== 'fechado' && n.socioId === p.id) return `${flex(p.genero, 'sócio', 'sócia', 'sócie')} ${n.nome.match(/^(Lanchonete|Loja|Marcenaria|Clínica|Auto)/) ? 'na' : 'no'} ${n.nome}`;
  if (n && n.estado !== 'fechado' && n.equipe?.some(f => f.pessoaId === p.id)) return `trabalha ${n.nome.match(/^(Lanchonete|Loja|Marcenaria|Clínica|Auto)/) ? 'na' : 'no'} ${n.nome}`;
  // Sem um lugar de origem conhecido, o tipo fica sozinho ("amiga", não "amiga por aí").
  const origem = descricaoOrigem(v, vin);
  const onde = origem === 'por aí' ? '' : origem;
  // O interesse romântico de agora é isso — não um "conhecido por aí" (Relações 2.0).
  if (vin.romance?.estagio === 'interesse') return onde ? `interesse romântico, ${onde}` : 'interesse romântico';
  const amigo = flex(p.genero, 'amigo', 'amiga', 'amigue');
  switch (vin.estagio) {
    case 'amigo_proximo': return melhorAmigoId(v) === p.id ? `${flex(p.genero, 'melhor amigo', 'melhor amiga', 'melhor amigue')}` : `${amigo} íntim${flex(p.genero, 'o', 'a', 'e')}`;
    case 'amigo': return `${amigo} ${onde}`.trim();
    // REWORK 11 · NPC-11.1: no clube, colega de equipe (e, de um clube anterior, ex-colega de equipe).
    case 'colega': { const eq = colegaDeEquipe(v, vin); return eq ? (eq === 'atual' ? 'colega de equipe' : 'ex-colega de equipe') : `colega ${onde}`.trim(); }
    case 'afastado': return `${amigo} de outros tempos`;
    case 'ex_amigo': return `ex-${amigo}`;
    case 'rival': return `rival ${onde}`.trim();
    default: return `conhecid${flex(p.genero, 'o', 'a', 'e')} ${onde}`.trim();
  }
}

/* -------------------------------------------------------------- Situação */

export function ondeMora(v: Vida): string {
  if (semCasa70(v)) return 'na estrada, sem casa até a volta';
  const la = foraAgora74(v);
  if (la) return `passa o ano em ${la.cidade}${la.casa ? `, na casa de ${la.casa}` : ''}`;
  const m = v.moradia;
  const junto = moraCom(v).filter(p => !p.especie);
  const nomes = junto.map(p => {
    const vin = v.vinculos[p.id];
    if (vin.parentesco === 'mae') return 'a mãe';
    if (vin.parentesco === 'pai') return 'o pai';
    if (vin.parentesco === 'avo') return p.genero === 'feminino' ? 'a avó' : 'o avô';
    return p.nome;
  });
  if (m.tipo === 'pais' || m.tipo === 'parente') {
    const principais = nomes.filter(n => n.startsWith('a ') || n.startsWith('o '));
    return principais.length ? `mora com ${listaNatural(principais)}` : 'mora com a família';
  }
  if (m.alojamento74) return `mora ${m.bairro ?? 'no alojamento do clube'}`;
  const base = m.tipo === 'propria' ? 'em casa própria' : m.tipo === 'republica' ? 'numa república' : m.tipo === 'cedida' ? 'de favor' : 'de aluguel';
  if (!nomes.length && m.tipo === 'republica') return 'mora numa república, dividindo a casa';
  const dividem = moradores70(v);
  if (!nomes.length && dividem.length) return `mora ${base}, dividindo com ${listaNatural(dividem.map(p => p.nome))}`;
  return nomes.length ? `mora ${base} com ${listaNatural(nomes)}` : `mora sozinh${flex(v.eu.tratamento ?? v.eu.genero, 'o', 'a', 'e')}, ${base}`;
}

export function ocupacaoAtual(v: Vida): string {
  const i = idade(v);
  const partes: string[] = [];
  const b = v.educacao.basica, la = foraAgora74(v);
  if (la) return `estuda em ${la.cidade} este ano`;
  if (b) partes.push(b.etapa === 'creche' ? 'vai à creche' : b.etapa === 'pre' ? 'está na pré-escola' : `${rotuloSerie(b)}`);
  const m = v.educacao.matricula;
  if (m) partes.push(`${m.trancado ? 'curso trancado: ' : ''}${curso(m.cursoId).nome}`);
  const e = v.trabalho.atual;
  const esp = v.caminhos?.esporte;
  if (esp?.fase === 'base') partes.push(`${esp.modalidade === 'futebol' ? 'na base' : 'na equipe'} do ${esp.clube}`);
  if (e) partes.push(nomeOcupacaoId(v, e.ocupacaoId));
  // REWORK 11 · Fase B: a carreira especial sem contrato é a carreira ("jogador de futebol sem clube"), não "sem trabalho".
  else if (situacaoProfissional(v).semVinculo) partes.push(situacaoProfissional(v).rotulo.toLowerCase());
  else if (v.trabalho.aposentadoria) partes.push(flex(v.eu.tratamento ?? v.eu.genero, 'aposentado', 'aposentada', 'aposentade'));
  else if (i >= 18 && !m) partes.push('sem trabalho');
  if (partes.length === 0) return i < 2 ? 'bebê' : i < 12 ? 'criança' : i < 18 ? 'adolescente' : 'sem ocupação';
  return partes.join(' · ');
}

export function lugarDescrito(id: string): string {
  const m = municipio(id);
  return m.regiao ? `${m.nome}, ${m.uf} — ${rotuloPerfil(m.perfil)}, ${m.regiao}` : `${m.nome} (${nomeDaDivisao(m)}), ${nomeDoPais(m.pais)} — ${rotuloPerfil(m.perfil)}`;
}

export function palavraSaude(n: number): string {
  if (n >= 85) return 'ótima';
  if (n >= 68) return 'boa';
  if (n >= 50) return 'razoável';
  if (n >= 30) return 'frágil';
  return 'muito frágil';
}

export function palavraHumor(n: number): string {
  if (n >= 80) return 'feliz';
  if (n >= 62) return 'bem';
  if (n >= 45) return 'levando';
  if (n >= 28) return 'para baixo';
  return 'mal';
}

export function palavraEstresse(n: number): string {
  if (n >= 75) return 'no limite';
  if (n >= 55) return 'sob pressão';
  if (n >= 35) return 'normal';
  return 'tranquilo';
}

export function palavraDesempenho(n: number): string {
  if (n >= 80) return 'excelente';
  if (n >= 62) return 'bom';
  if (n >= 45) return 'mediano';
  if (n >= 30) return 'fraco';
  return 'muito fraco';
}

/** VIDA 77: a palavra e o número, por alto ("provável, 7 em 10"). */
export function palavraChance(c?: number): string {
  if (c === undefined) return '';
  if (c >= 0.995) return 'garantido';
  const n = Math.round(c * 10);
  return `${soPalavra77(c)}, ${n < 1 ? 'menos de 1 em 10' : `${Math.min(9, n)} em 10`}`;
}
function soPalavra77(c: number): string {
  if (c >= 0.8) return 'muito provável';
  if (c >= 0.55) return 'provável';
  if (c >= 0.35) return 'possível';
  if (c >= 0.15) return 'difícil';
  return 'muito difícil';
}

/** Por alto, na moeda do país onde a vida está ("R$ 12 mil", "€ 3 mil", "¥ 1,2 mi" — `motor/mundo/moeda`). */
export const dinheiroCurto = (v: number) => formatarDinheiroCurto(v);
/** VIDA 71: um valor das contas de um clube, time ou organização, na moeda da vida. */
export const dinheiroDoClubeCurto = (v: number) => formatarDinheiroCurto(doClubeParaVida(v));

export { idadePessoa, parceiro };

/** O nome de cada tema da biografia e das decisões (uma fonte: o modal e a Linha da Vida). */
export const TEMA_ROTULO: Record<string, string> = {
  infancia: 'Infância', familia: 'Família', amizade: 'Amizade', amor: 'Amor', escola: 'Escola', estudo: 'Estudos',
  trabalho: 'Trabalho', dinheiro: 'Dinheiro', casa: 'Casa', saude: 'Saúde', lugar: 'Lugar', lazer: 'Tempo livre',
  perda: 'Perda', filhos: 'Filhos', morte: 'Fim', escolha: 'Escolha', nascimento: 'Nascimento'
};

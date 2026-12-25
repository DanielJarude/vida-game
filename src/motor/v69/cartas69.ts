/**
 * VIDA 69 · DIÁRIO E CARTAS. Você escreve com as suas palavras. O diário guarda uma página por ano. A carta para você
 * mesmo fica fechada até a idade escolhida; junto dela o jogo guarda como a vida estava naquele dia, e na volta mostra os
 * dois lados. A carta que ninguém abriu chega a quem continua a família, com as últimas páginas do diário.
 *
 * Estado: `v.cartas69` (opcional). O texto é de quem joga: o jogo não o interpreta.
 */
import type { Vida } from '../tipos';
import { clamp } from '../rng';
import { escrever, idade, idadePessoa, parceiro, vinculosVivos } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { municipio } from '../dados/lugares';
import { ocupacaoOuNula } from '../dados/ocupacoes';

export interface Foto69 { idade: number; lugar: string; perto?: string; trabalho?: string; amor?: string; felicidade: number }
export interface Carta69 { id: string; t: number; aos: number; texto: string; foto: Foto69; chegou?: boolean; lida?: 'guardar' | 'rasgar' }
export interface Pagina69 { t: number; idade: number; texto: string }
export interface Cartas69 {
  diario: Pagina69[]; cartas: Carta69[];
  /** O que ficou de quem veio antes: as cartas nunca abertas e as últimas páginas. */
  legado?: { de: string; cartas: Carta69[]; paginas: Pagina69[] }[];
}
export type OpCarta69 = { o: 'carta69'; acao: 'escrever'; texto: string; aos: number } | { o: 'carta69'; acao: 'diario'; texto: string } | { o: 'carta69'; acao: 'fim'; id: string; como: 'guardar' | 'rasgar' };

export const LIMITE_CARTA69 = 800, LIMITE_PAGINA69 = 400, CARTAS_FECHADAS69 = 3;
export const IDADES69 = [18, 21, 25, 30, 40, 50, 60, 70, 80] as const;
const limpar = (x: string, n: number) => String(x ?? '').replace(/[\u0000-\u0009\u000b-\u001f]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
export const idadesDaCarta69 = (v: Vida): number[] => IDADES69.filter(x => x >= idade(v) + 3);
const estado = (v: Vida): Cartas69 => (v.cartas69 ??= { diario: [], cartas: [] });

/** Como a vida está hoje, em poucas linhas. */
export function fotoDeHoje69(v: Vida): Foto69 {
  const perto = vinculosVivos(v).filter(x => !x.p.especie && idadePessoa(v, x.p) >= 3).sort((a, b) => b.vin.proximidade - a.vin.proximidade || (a.p.id < b.p.id ? -1 : 1))[0];
  const oc = v.trabalho.atual && ocupacaoOuNula(v.trabalho.atual.ocupacaoId), par = parceiro(v)?.p;
  return { idade: idade(v), lugar: municipio(v.moradia.municipioId).nome, felicidade: Math.round(v.mente.felicidade), ...(perto ? { perto: perto.p.nome } : {}), ...(oc ? { trabalho: oc.nome[v.eu.genero === 'feminino' ? 1 : 0] } : {}), ...(par ? { amor: par.nome } : {}) };
}

export const cartasChegadas69 = (v: Vida): Carta69[] => (v.cartas69?.cartas ?? []).filter(c => c.chegou && !c.lida);
export const cartasFechadas69 = (v: Vida): Carta69[] => (v.cartas69?.cartas ?? []).filter(c => !c.chegou);

export function dispCarta69(v: Vida, op: OpCarta69): Veredito {
  if (op.acao === 'fim') return cartasChegadas69(v).some(c => c.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Essa carta não está aberta.');
  if (idade(v) < 10) return bloqueio('impossivel', 'A partir dos 10 anos.');
  if (!limpar(op.texto, 5)) return bloqueio('incompativel', 'Escreva alguma coisa antes.');
  if (op.acao === 'diario') return (v.cartas69?.diario ?? []).some(p => p.t === v.t) ? bloqueio('incompativel', 'A página deste ano já está escrita.') : PERMITIDO;
  if (!idadesDaCarta69(v).includes(op.aos)) return bloqueio('impossivel', 'Escolha uma idade mais à frente.');
  if (cartasFechadas69(v).length >= CARTAS_FECHADAS69) return bloqueio('incompativel', 'Você já tem três cartas fechadas.');
  return PERMITIDO;
}

export function fazerCarta69(v: Vida, op: OpCarta69): string {
  const e = estado(v);
  if (op.acao === 'diario') {
    e.diario.push({ t: v.t, idade: idade(v), texto: limpar(op.texto, LIMITE_PAGINA69) });
    v.mente.estresse = clamp(v.mente.estresse - 2);
    return 'A página deste ano está no diário.';
  }
  if (op.acao === 'escrever') {
    e.cartas.push({ id: `c69_${v.t}_${op.aos}_${e.cartas.length}`, t: v.t, aos: op.aos, texto: limpar(op.texto, LIMITE_CARTA69), foto: fotoDeHoje69(v) });
    escrever(v, { texto: `Escreveu uma carta para abrir aos ${op.aos} anos.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' });
    return `Carta fechada. Ela chega quando você fizer ${op.aos} anos.`;
  }
  const c = e.cartas.find(x => x.id === op.id)!;
  c.lida = op.como;
  if (op.como === 'guardar') { v.mente.felicidade = clamp(v.mente.felicidade + 5); escrever(v, { texto: `Abriu a carta escrita aos ${c.foto.idade} anos e guardou de novo, na mesma gaveta.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' }); return 'A carta voltou para a gaveta. Agora são duas pessoas que você conhece bem.'; }
  c.texto = ''; v.mente.estresse = clamp(v.mente.estresse - 6);
  escrever(v, { texto: `Abriu a carta escrita aos ${c.foto.idade} anos e rasgou depois de ler.`, relevancia: 'biografia', tema: 'lazer', tom: 'neutro' });
  return 'Você rasgou a carta. Não devia mais nada a quem a escreveu.';
}

export function anoDasCartas69(v: Vida): void {
  for (const c of v.cartas69?.cartas ?? []) if (!c.chegou && idade(v) >= c.aos) c.chegou = true;
}

registrarExtra38(['carta69'], dispCarta69 as never, fazerCarta69 as never);
registrarGanchoDoAno39(anoDasCartas69);
ESPERAS58.push(v => { const c = cartasChegadas69(v)[0]; return c ? { id: `carta69:${c.id}`, titulo: `Chegou a carta que você escreveu aos ${c.foto.idade}`, onde: 'Hoje › Diário' } : undefined; });

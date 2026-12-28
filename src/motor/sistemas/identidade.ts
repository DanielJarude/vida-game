/**
 * Identidade das pessoas 2.0 (REWORK 4): nome, aparência e família como uma
 * história, não como sorteios independentes.
 *
 *   contexto populacional (só na 1ª geração: `dados/populacoes`)
 *     → ancestralidade da família (proporções; a mistura é contínua)
 *       → os pais
 *         → o nome e o sobrenome (a tradição da família + o costume do lugar)
 *         → a aparência (traços modulares herdados: pele, textura e cor do
 *           cabelo, olhos, forma dos olhos, nariz, boca, rosto, sobrancelha)
 *           → os filhos, os netos (os PAIS são a fonte; a origem só na 1ª).
 *
 * Regras:
 *   - migrar não muda a ancestralidade nem a aparência genética (nada aqui lê
 *     onde a pessoa mora depois de nascer);
 *   - adotar dá a família, não a genética (a criança adotada tem a origem dela);
 *   - irmãos parecem parentes sem serem clones (cada traço puxa um dos pais,
 *     às vezes um avô — a variação da própria ancestralidade);
 *   - o nome não muda com a mudança de país.
 *
 * Sorteios: SEMPRE derivados (`rngDe`, ou um gerador semeado pelos próprios
 * traços já sorteados) — a sequência do gerador da vida não muda, e vidas de
 * testes antigos seguem iguais no resto.
 */

import { TINTAS_73 } from '../dados/aparencia73';
import { cabeloDaDecada } from '../eras/base/moda';
import { mesHistoricoCorrente } from '../eras/base/moedas';
import type { Genero, Genes, Pessoa, Visual } from '../tipos';
import { criarRng, rngDe, type Rng } from '../rng';
import { sortearCorpo23, sortearMarcas23, sortearPelos23 } from '../v23/corpo/corpo23';
import { ORIGENS, PELE_MEDIA, POPULACOES, POPULACOES_POR_REGIAO, TRACOS, type Ancestralidade, type Origem, type PerfilPopulacional } from '../dados/populacoes';
import { paisDoCatalogo, paisesVivenciaveis, existePais, perfilDoPais, temPerfil } from '../mundo/registro';

export type { Ancestralidade };

const PELES = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
export const TEXTURAS = ['liso', 'ondulado', 'cacheado', 'crespo'] as const;
const CORES_CABELO = ['preto', 'castanho_escuro', 'castanho', 'castanho_claro', 'loiro', 'ruivo'];
const CORES_OLHOS = ['castanho_escuro', 'castanho', 'mel', 'verde', 'azul'];
export const FORMAS_OLHOS = ['amendoado', 'redondo', 'caido', 'puxado'] as const;
export const NARIZES = ['fino', 'medio', 'largo', 'arrebitado', 'curvo', 'pequeno'] as const;
export const BOCAS = ['fina', 'media', 'cheia'] as const;
export const ROSTOS = ['oval', 'redondo', 'quadrado', 'longo', 'coracao'] as const;
export const SOBRANCELHAS = ['fina', 'media', 'grossa'] as const;
const LISTAS: Record<string, readonly string[]> = { textura: TEXTURAS, corCabelo: CORES_CABELO, olhos: CORES_OLHOS, olhosForma: FORMAS_OLHOS, nariz: NARIZES, boca: BOCAS, rosto: ROSTOS, sobrancelha: SOBRANCELHAS };
const CAMPO: Record<string, keyof Visual> = { textura: 'textura', corCabelo: 'corCabelo', olhos: 'olhos', olhosForma: 'olhosForma', nariz: 'nariz', boca: 'boca', rosto: 'rosto', sobrancelha: 'sobrancelha' };
const TINTAS = new Set(['platinado', 'vermelho', 'azul', 'rosa', 'grisalho', 'verde', 'roxo', 'cobre', 'mel', 'prata', ...Object.keys(TINTAS_73)]);

/**
 * FIX pós-playtest humano — os traços UNIVERSAIS: variação individual que existe em toda família do mundo, sem peso
 * por origem (nacionalidade, país e "raça" não decidem o tamanho dos olhos, as orelhas ou o queixo). A única exceção
 * física é a sarda, que depende da pele clara (melanina), não da origem. Todos aparecem no retrato.
 */
export const UNIVERSAIS: Record<string, { lista: readonly string[]; pesos: number[] }> = {
  olhosTam: { lista: ['pequenos', 'medios', 'grandes'], pesos: [1.2, 3, 1.2] },
  olhosDist: { lista: ['proximos', 'medios', 'afastados'], pesos: [1, 3, 1] },
  sobrancelhaForma: { lista: ['reta', 'arqueada', 'angulosa'], pesos: [2, 2, 1.2] },
  bocaLarg: { lista: ['estreita', 'media', 'larga'], pesos: [1.2, 3, 1.2] },
  queixo: { lista: ['suave', 'medio', 'marcado'], pesos: [2, 3, 2] },
  orelhas: { lista: ['coladas', 'medias', 'de_abano'], pesos: [2, 4, 1] },
  linhaCabelo: { lista: ['reta', 'bico', 'alta'], pesos: [3, 1.2, 1.4] },
  sardas: { lista: ['nao', 'poucas', 'muitas'], pesos: [10, 0.4, 0.1] },
  calvicie: { lista: ['nao', 'tardia', 'cedo'], pesos: [3, 2, 1.4] }
};
const CHAVES_UNIVERSAIS = Object.keys(UNIVERSAIS) as (keyof Visual)[];
/**
 * O valor padrão de cada traço universal: NÃO vai para o save (o retrato e a herança leem o padrão — `tracoUniversal`).
 * Só quem tem a Aparência 2.0 (a `calvicie`, sempre gravada, é a marca) é lido assim; quem veio de antes, como
 * desconhecido. Economiza o save sem perder nada (medido: ~7 kB por vida → a metade).
 */
const PADRAO: Partial<Record<keyof Visual, string>> = { olhosTam: 'medios', olhosDist: 'medios', bocaLarg: 'media', queixo: 'medio', orelhas: 'medias', linhaCabelo: 'reta', sardas: 'nao' };
export function tracoUniversal(v: Visual | undefined, k: keyof Visual): string | undefined {
  if (!v) return undefined;
  return (v[k] as string | undefined) ?? (v.calvicie !== undefined ? PADRAO[k] : undefined);
}
function compactar(v: Visual): Visual {
  for (const [k, padrao] of Object.entries(PADRAO)) if ((v as unknown as Record<string, unknown>)[k] === padrao) delete (v as unknown as Record<string, unknown>)[k];
  return v;
}
function sortearUniversal(r: Rng, k: string, pele: string): string {
  const u = UNIVERSAIS[k];
  const pesos = k === 'sardas' ? (pele === 'p1' ? [3, 1.4, 0.6] : pele === 'p2' ? [6, 0.8, 0.2] : u.pesos) : u.pesos;
  return r.weighted([...u.lista], x => pesos[u.lista.indexOf(x)]) ?? u.lista[0];
}
/** Os traços universais de alguém sem pais conhecidos (de um gerador próprio — não muda os outros sorteios). */
function universais(r: Rng, pele: string): Partial<Visual> {
  const out: Record<string, string> = {};
  for (const k of CHAVES_UNIVERSAIS) out[k] = sortearUniversal(r, k, pele);
  return out as Partial<Visual>;
}

/**
 * A GENÉTICA de alguém: os traços de nascença (`genes`), ou — para quem nunca mudou nada além do corte — o visual com
 * a cor NATURAL do cabelo. É isto que os filhos herdam: a cirurgia, a tinta e o transplante ficam com a pessoa.
 */
export function geneticaDe(p: { visual?: Visual; genes?: Genes; estilo?: { corNatural?: string } } | undefined): Visual | undefined {
  if (!p?.visual && !p?.genes) return undefined;
  const base: Visual = { ...(p.visual as Visual), ...(p.genes ?? {}) } as Visual;
  const natural = p.genes?.corCabelo ?? p.estilo?.corNatural;
  if (natural && !TINTAS.has(natural)) base.corCabelo = natural;
  delete base.transplante; delete base.lifting;
  // VIDA 13: mechas, maquiagem e piercings são escolha: nunca genética.
  delete base.mechas; delete base.mechasEstilo; delete base.delineado; delete base.sombraOlhos; delete base.batom; delete base.blush; delete base.piercings;
  // VIDA 23: as marcas da pele (a cicatriz, a pinta) são da pessoa: não passam a ninguém.
  delete base.marcas23;
  return base;
}
/** Guarda os genes antes da primeira mudança no corpo (idempotente): depois disso, o visual pode mudar à vontade. */
export function guardarGenes(p: { visual: Visual; genes?: Genes; estilo?: { corNatural?: string } }): void {
  if (!p.genes) p.genes = genesDe(p);
}
/** Os genes como dado (sem o que é escolha: corte, barba, óculos, roupa). */
export function genesDe(p: { visual?: Visual; genes?: Genes; estilo?: { corNatural?: string } }): Genes {
  const g = geneticaDe(p)!;
  const { cabelo: _c, barba: _b, bigode: _bi, corBarba: _cb, oculos: _o, chapeu: _ch, roupa: _r, joia: _j, modeloJoia: _mj, ...genes } = g;
  void _c; void _b; void _bi; void _cb; void _o; void _ch; void _r; void _j; void _mj;
  return genes;
}

/** Os penteados que combinam com cada textura (o estilo é da pessoa; a textura, da família). */
const ESTILOS: Record<Genero, Record<(typeof TEXTURAS)[number], string[]>> = {
  masculino: { liso: ['curto', 'curto_lado', 'raspado', 'topete'], ondulado: ['ondulado', 'curto', 'curto_lado', 'topete', 'raspado'], cacheado: ['cacheado', 'ondulado', 'raspado'], crespo: ['crespo_curto', 'raspado', 'cacheado', 'locs'] },
  feminino: { liso: ['longo_liso', 'chanel', 'rabo', 'coque', 'pixie'], ondulado: ['longo_ondulado', 'chanel', 'rabo', 'coque', 'pixie'], cacheado: ['cacheado_longo', 'longo_ondulado', 'coque', 'trancas'], crespo: ['black', 'trancas', 'cacheado_longo', 'coque', 'locs'] },
  nao_binario: { liso: ['curto', 'chanel', 'rabo', 'pixie'], ondulado: ['ondulado', 'chanel', 'rabo', 'topete'], cacheado: ['cacheado', 'black'], crespo: ['black', 'cacheado', 'curto', 'locs'] }
};

/* ------------------------------------------------------------ Ancestralidade */

export function normalizar(a: Ancestralidade): Ancestralidade {
  const s = ORIGENS.reduce((t, o) => t + (a[o] ?? 0), 0) || 1;
  const out: Ancestralidade = {};
  for (const o of ORIGENS) { const x = (a[o] ?? 0) / s; if (x >= 0.005) out[o] = Math.round(x * 1000) / 1000; }
  return out;
}

/** Filho: metade de cada um (sem o outro, a de quem se conhece). */
export function misturar(a?: Ancestralidade, b?: Ancestralidade): Ancestralidade | undefined {
  if (!a && !b) return undefined;
  const x = a ?? b!, y = b ?? a!;
  const out: Ancestralidade = {};
  for (const o of ORIGENS) { const v = ((x[o] ?? 0) + (y[o] ?? 0)) / 2; if (v) out[o] = v; }
  return normalizar(out);
}

/** A ancestralidade de quem veio de antes do REWORK 4 (sem o campo): uma leitura do tom de pele, só para herdar. */
export function ancestralidadeDe(p: { ancestralidade?: Ancestralidade; visual?: Visual }): Ancestralidade {
  if (p.ancestralidade && Object.keys(p.ancestralidade).length) return p.ancestralidade;
  const k = PELES.indexOf(p.visual?.pele ?? 'p3');
  return k <= 1 ? { eu: 0.85, am: 0.1, af: 0.05 } : k <= 2 ? { eu: 0.55, af: 0.3, am: 0.15 } : k <= 3 ? { eu: 0.35, af: 0.45, am: 0.2 } : { af: 0.8, eu: 0.15, am: 0.05 };
}

/** Os perfis de família que vivem num país (a região, para quem não tem perfil vivível). */
export function populacoesDe(pais: string): PerfilPopulacional[] {
  if (POPULACOES[pais]) return POPULACOES[pais];
  const reg = existePais(pais) ? paisDoCatalogo(pais).regiao : 'america_sul';
  return POPULACOES_POR_REGIAO[reg] ?? POPULACOES_POR_REGIAO.america_sul;
}

/** Um perfil de família para quem nasce (ou chega) num país sem família conhecida. */
export function perfilInicial(r: Rng, pais: string): PerfilPopulacional {
  const lista = populacoesDe(pais);
  return r.weighted(lista, p => p.peso) ?? lista[0];
}

/** A tradição de nomes de um perfil (só países com lista de nomes no jogo). */
export const tradicaoValida = (t?: string) => (t && temPerfil(t) ? t : undefined);

/* --------------------------------------------------------------- Aparência */

function pesoDoTraco(traco: string, anc: Ancestralidade): number[] {
  const n = LISTAS[traco].length;
  const out = new Array(n).fill(0);
  for (const o of ORIGENS) { const w = anc[o] ?? 0; if (!w) continue; const d = TRACOS[traco][o as Origem]; for (let k = 0; k < n; k++) out[k] += w * d[k]; }
  return out;
}
function sortearTraco(r: Rng, traco: string, anc: Ancestralidade): string {
  const pesos = pesoDoTraco(traco, anc);
  const lista = LISTAS[traco];
  return r.weighted([...lista], x => pesos[lista.indexOf(x)] + 0.0001) ?? lista[0];
}
function peleDa(r: Rng, anc: Ancestralidade): string {
  const media = ORIGENS.reduce((s, o) => s + (anc[o] ?? 0) * PELE_MEDIA[o], 0);
  const mistura = 1 - Math.max(...ORIGENS.map(o => anc[o] ?? 0));
  const k = Math.round(media + r.normal() * (0.45 + mistura * 0.6));
  return PELES[Math.max(0, Math.min(5, k))];
}
export function estiloPara(r: Rng, genero: Genero, textura: string): string {
  // ERAS v2: numa vida histórica, parte das pessoas usa o corte que marcou a década (`eras/base/moda`). Vida contemporânea:
  // nenhum sorteio a mais (o acaso segue o de sempre).
  const mh = mesHistoricoCorrente();
  if (mh !== null && mh < 2026 * 12) { const d = cabeloDaDecada(Math.floor(mh / 12), textura); if (d.length && r.chance(0.4)) return r.pick(d); }
  // "encaracolado" (HOTFIX dos cabelos: o tipo que se escolhe ao nascer sem puxar os pais) combina com os cortes do cacheado.
  return r.pick(ESTILOS[genero][textura as (typeof TEXTURAS)[number]] ?? ESTILOS[genero][textura === 'encaracolado' ? 'cacheado' : 'liso']);
}

/** A aparência de quem é gerado sem pais conhecidos: pela ancestralidade (o estilo de cabelo e a barba são da pessoa). */
export function visualDaAncestralidade(r: Rng, genero: Genero, anc: Ancestralidade, base?: Visual): Visual {
  const textura = sortearTraco(r, 'textura', anc);
  const v: Visual = {
    ...(base ?? {}),
    pele: peleDa(r, anc),
    corCabelo: sortearTraco(r, 'corCabelo', anc),
    olhos: sortearTraco(r, 'olhos', anc),
    textura, olhosForma: sortearTraco(r, 'olhosForma', anc), nariz: sortearTraco(r, 'nariz', anc), boca: sortearTraco(r, 'boca', anc),
    rosto: sortearTraco(r, 'rosto', anc), sobrancelha: sortearTraco(r, 'sobrancelha', anc),
    cabelo: estiloPara(r, genero, textura)
  } as Visual;
  if (base?.barba !== undefined) v.barba = base.barba;
  // Os universais saem de um gerador derivado do que já foi sorteado (os sorteios de antes ficam os mesmos).
  const z = String(r.next());
  Object.assign(v, universais(rngDe(v.pele, v.corCabelo, v.olhos, v.nariz ?? '', v.rosto ?? '', z), v.pele));
  corpoENaturais(v, genero, z, base?.corpo23 ? [base.corpo23] : []);
  return compactar(v);
}

/**
 * VIDA 23: a constituição, as marcas naturais e os pelos do corpo de quem aparece — de um gerador próprio, com chave nos
 * traços já sorteados (nenhum sorteio do jogo muda). Com pais, a constituição puxa a média deles; marcas não se herdam.
 */
function corpoENaturais(v: Visual, genero: Genero, z: string, pais: (string | undefined)[]): void {
  const chave = `${z}|${v.pele}|${v.corCabelo}|${v.olhos}|${v.nariz ?? ''}|${v.boca ?? ''}|${v.rosto ?? ''}|${v.olhosForma ?? ''}|${genero}`;
  const c = sortearCorpo23(chave, pais);
  if (c) v.corpo23 = c; else delete v.corpo23;
  const m = sortearMarcas23(chave, v.pele, v.sardas);
  if (m) v.marcas23 = m;
  const p = sortearPelos23(chave, genero);
  if (p) v.pelos23 = p;
}

/** A cor natural do cabelo (tinta não passa para filho). */
const corNatural = (x: Visual, natural?: string) => (natural && !TINTAS.has(natural) ? natural : TINTAS.has(x.corCabelo) ? undefined : x.corCabelo);

/**
 * Filho de A e B: cada traço puxa um dos pais (às vezes volta um traço de mais longe — a variação da própria
 * ancestralidade); a pele mistura; a textura de pais diferentes tende ao meio. Nunca um clone.
 */
export function visualDosPais(r: Rng, genero: Genero, anc: Ancestralidade, a?: Visual, b?: Visual, naturais: [string?, string?] = []): Visual {
  if (!a && !b) return visualDaAncestralidade(r, genero, anc);
  const x = a ?? b!, y = b ?? a!;
  const proprio = visualDaAncestralidade(r, genero, anc);
  const de = (traco: string): string => {
    const campo = CAMPO[traco];
    const px = traco === 'corCabelo' ? corNatural(x, naturais[0]) : (x[campo] as string | undefined);
    const py = traco === 'corCabelo' ? corNatural(y, naturais[1]) : (y[campo] as string | undefined);
    const z = r.next();
    if (z < 0.12 || (!px && !py)) return proprio[campo] as string;
    if (z < 0.56) return px ?? py ?? (proprio[campo] as string);
    return py ?? px ?? (proprio[campo] as string);
  };
  const ix = PELES.indexOf(x.pele), iy = PELES.indexOf(y.pele);
  const pele = PELES[Math.max(0, Math.min(5, Math.round((ix + iy) / 2 + (r.next() - 0.5) * 1.2)))];
  let textura = de('textura');
  const tx = TEXTURAS.indexOf((x.textura ?? textura) as never), ty = TEXTURAS.indexOf((y.textura ?? textura) as never);
  if (tx >= 0 && ty >= 0 && Math.abs(tx - ty) >= 2 && r.chance(0.55)) textura = TEXTURAS[Math.round((tx + ty) / 2)];
  const v: Visual = { pele, corCabelo: de('corCabelo'), olhos: de('olhos'), textura, olhosForma: de('olhosForma'), nariz: de('nariz'), boca: de('boca'), rosto: de('rosto'), sobrancelha: de('sobrancelha'), cabelo: estiloPara(r, genero, textura) } as Visual;
  if (genero === 'masculino' && r.chance(0.35)) v.barba = r.pick(['bigode', 'cavanhaque', 'curta', 'cheia']);
  // FIX pós-playtest humano: os universais também vêm de um dos pais (às vezes, de mais longe) — num gerador derivado.
  const zu = String(r.next());
  const ru = rngDe(v.pele, v.nariz ?? '', v.boca ?? '', v.rosto ?? '', zu);
  for (const k of CHAVES_UNIVERSAIS) {
    const px = tracoUniversal(x, k), py = tracoUniversal(y, k);
    const z = ru.next();
    (v as unknown as Record<string, unknown>)[k] = z < 0.12 || (!px && !py) ? tracoUniversal(proprio, k) : z < 0.56 ? (px ?? py) : (py ?? px);
  }
  corpoENaturais(v, genero, `f${zu}`, [x.corpo23, y.corpo23]);
  return compactar(variarBarba(v));
}

/** O avô e a avó: gente de quem o pai ou a mãe herdou — parecidos com o filho, e um com o outro só pela origem. */
export function visualDeQuemGerou(r: Rng, genero: Genero, anc: Ancestralidade, filho: Visual): Visual {
  const v = visualDaAncestralidade(r, genero, anc);
  // Metade dos traços do filho veio deste lado: leva alguns de volta.
  for (const t of ['corCabelo', 'olhos', 'olhosForma', 'nariz', 'boca', 'rosto', 'sobrancelha', 'textura', ...CHAVES_UNIVERSAIS]) {
    const campo = (CAMPO[t] ?? t) as keyof Visual;
    const doFilho = (CHAVES_UNIVERSAIS as string[]).includes(t) ? tracoUniversal(filho, campo) : filho[campo];
    if (r.chance(0.5) && doFilho && !(t === 'corCabelo' && TINTAS.has(filho.corCabelo))) (v as unknown as Record<string, unknown>)[campo] = doFilho;
  }
  compactar(v);
  const k = PELES.indexOf(filho.pele);
  v.pele = PELES[Math.max(0, Math.min(5, k + Math.round(r.normal() * 0.8)))];
  v.cabelo = estiloPara(r, genero, v.textura ?? 'liso');
  return v;
}

/** Os avós de um lado: duas ancestralidades cuja média dá a do filho (quem é misturado teve pais diferentes entre si). */
export function ancestralidadesDosPais(r: Rng, filho: Ancestralidade): [Ancestralidade, Ancestralidade] {
  const ords = ORIGENS.filter(o => (filho[o] ?? 0) > 0.05);
  if (ords.length <= 1) return [filho, filho];
  const a: Ancestralidade = {}, b: Ancestralidade = {};
  for (const o of ORIGENS) {
    const w = filho[o] ?? 0;
    const desvio = Math.min(w, 1 - w) * (0.4 + r.next() * 0.6) * (r.chance(0.5) ? 1 : -1);
    a[o] = Math.max(0, w + desvio); b[o] = Math.max(0, w - desvio);
  }
  return [normalizar(a), normalizar(b)];
}

/**
 * HOTFIX barbas: o sorteio de sempre escolhe entre bigode, cavanhaque, curta e cheia; daqui sai a variação (longa,
 * bigodão, por fazer, costeletas, cavanhaque sem bigode) — num gerador semeado pelo rosto, sem gastar a sequência da
 * vida e sem mexer no que já foi sorteado a partir da barba de origem. Aplicar duas vezes dá o mesmo resultado.
 */
export function variarBarba(v: Visual): Visual {
  if (!v.barba) return v;
  const r = rngDe('barba', v.pele, v.nariz ?? '', v.rosto ?? '', v.olhos, v.boca ?? '', v.corCabelo);
  const z = r.next();
  // VIDA 13: e as barbas novas (lenhador, bigode fino, guidão, ferradura, desenhada, de queixo, Van Dyke, mosca) — o mesmo
  // gerador do rosto; cada resultado é um tipo sem regra, então aplicar de novo não muda.
  // VIDA 40: e as novas (média, base reta, em ponta, rala, Balbo, âncora, cavanhaque longo, costeletas com bigode,
  // chevron, morsa) — nas faixas que sobravam; a gente de antes não muda (o resultado já estava guardado no save).
  if (v.barba === 'cheia') return z < 0.22 ? { ...v, barba: 'longa' } : z < 0.28 ? { ...v, barba: 'lenhador' } : z < 0.36 ? { ...v, barba: 'quadrada' } : z < 0.42 ? { ...v, barba: 'ponta' } : v;
  if (v.barba === 'bigode') return z < 0.3 ? { ...v, barba: 'bigodao' } : z < 0.4 ? { ...v, barba: 'bigode_fino' } : z < 0.46 ? { ...v, barba: 'bigode_guidao' } : z < 0.51 ? { ...v, barba: 'ferradura' } : z < 0.57 ? { ...v, barba: 'chevron' } : z < 0.61 ? { ...v, barba: 'morsa' } : v;
  if (v.barba === 'curta') return z < 0.25 ? { ...v, barba: 'por_fazer' } : z < 0.32 ? { ...v, barba: 'costeletas' } : z < 0.4 ? { ...v, barba: 'desenhada' } : z < 0.45 ? { ...v, barba: 'queixo' } : z < 0.53 ? { ...v, barba: 'media' } : z < 0.58 ? { ...v, barba: 'falhada' } : z < 0.62 ? { ...v, barba: 'costeletas_bigode' } : v;
  if (v.barba === 'cavanhaque') return z < 0.25 ? { ...v, bigode: false } : z < 0.34 ? { ...v, barba: 'van_dyke' } : z < 0.4 ? { ...v, barba: 'mosca' } : z < 0.46 ? { ...v, barba: 'balbo' } : z < 0.5 ? { ...v, barba: 'ancora' } : z < 0.55 ? { ...v, barba: 'cavanhaque_longo' } : v;
  return v;
}

/** Um gerador semeado pelos traços que o gerador principal já sorteou: dá variação sem gastar a sequência da vida. */
export function rngDosTracos(v: Visual, ...extra: (string | number | undefined)[]): Rng {
  return rngDe(v.pele, v.cabelo, v.corCabelo, v.olhos, v.barba ?? '', ...extra.map(x => x ?? ''));
}

/* ---------------------------------------------------------------- A pessoa */

/** Uma identidade inicial (sem família conhecida): o perfil do lugar → a ancestralidade e a tradição de nomes. */
export function identidadeInicial(id: string, pais: string, genero: Genero, base: Visual): { ancestralidade: Ancestralidade; tradicao?: string; visual: Visual } {
  const r = rngDe(id, 'identidade');
  const perfil = perfilInicial(r, pais);
  return { ancestralidade: normalizar(perfil.mix), tradicao: tradicaoValida(perfil.nomes), visual: visualDaAncestralidade(r, genero, normalizar(perfil.mix), base) };
}

/** A ancestralidade e a tradição de uma pessoa (com fallback para quem veio de antes). */
export function origemDaPessoa(p: Pessoa): { ancestralidade: Ancestralidade; tradicao?: string } {
  return { ancestralidade: ancestralidadeDe(p), tradicao: p.tradicao };
}

/** A tradição de nomes de um filho: a do pai, a da mãe — e o lugar, com o tempo (a terceira geração já é daqui). */
export function tradicaoDoFilho(a?: string, b?: string, geracaoNoLugar = 1): string | undefined {
  const t = a ?? b;
  if (!t) return undefined;
  return geracaoNoLugar >= 3 ? undefined : t;
}

/** A chance de o prenome vir da tradição da família (e não do lugar): mais nas gerações antigas e na 1ª geração. */
export function chanceDoNomeDaTradicao(anoNasc: number, primeiraGeracao: boolean): number {
  const antiga = anoNasc < 1975 ? 0.25 : anoNasc < 2000 ? 0.1 : 0;
  return Math.min(0.85, (primeiraGeracao ? 0.55 : 0.22) + antiga);
}

export { criarRng };

/** A tradição de um sobrenome: a do lugar (nada) ou a do país de onde ele vem (um país com lista de nomes no jogo). */
export function tradicaoDoSobrenome(sobrenome: string, pais: string, paises: string[] = paisesVivenciaveis().map(x => x.id)): string | undefined {
  const partes = sobrenome.split(' ').filter(Boolean);
  const tem = (id: string) => perfilDoPais(id).nomes.grupos.some(g => g.sobrenomes.some(s => partes.includes(s)));
  if (!partes.length || (temPerfil(pais) && tem(pais))) return undefined;
  return paises.find(id => id !== pais && temPerfil(id) && tem(id));
}

/**
 * A família da primeira geração (os pais de quem nasce no começo do jogo): o pai pela tradição do sobrenome que o
 * jogador escolheu (ou pelo lugar); a mãe, quase sempre de uma origem próxima — às vezes de outra (famílias
 * misturadas são comuns).
 */
export function familiaInicial(id: string, pais: string, sobrenome: string, paises?: string[]): { pai: { ancestralidade: Ancestralidade; tradicao?: string }; mae: { ancestralidade: Ancestralidade; tradicao?: string } } {
  const r = rngDe(id, 'familia_inicial');
  const trad = tradicaoDoSobrenome(sobrenome, pais, paises);
  let perfilPai: PerfilPopulacional;
  if (trad) perfilPai = populacoesDe(pais).find(p => p.nomes === trad) ?? { peso: 1, mix: populacoesDe(trad)[0].mix, nomes: trad };
  else { perfilPai = perfilInicial(r, pais); for (let k = 0; k < 6 && perfilPai.nomes; k++) perfilPai = perfilInicial(r, pais); }
  const perfilMae = r.chance(0.6) ? perfilPai : perfilInicial(r, pais);
  const pai = { ancestralidade: normalizar(perfilPai.mix), tradicao: tradicaoValida(perfilPai.nomes) };
  const mae = { ancestralidade: normalizar(perfilMae.mix), tradicao: tradicaoValida(perfilMae.nomes) };
  return { pai, mae };
}

/**
 * A calvície HERDADA (`Visual.calvicie`) ao longo da vida — fonte única do retrato e da clínica: 0 nada, 1 entradas,
 * 2 calvo. O transplante capilar não deixa aparecer. Sem o traço (quem veio de antes), indefinido.
 */
export function estagioDaCalvicie(calvicie: string | undefined, masc: boolean, idade: number, transplante?: boolean): 0 | 1 | 2 | undefined {
  if (calvicie === undefined) return undefined;
  if (!masc || transplante) return 0;
  if (calvicie === 'cedo') return idade >= 44 ? 2 : idade >= 28 ? 1 : 0;
  if (calvicie === 'tardia') return idade >= 66 ? 2 : idade >= 48 ? 1 : 0;
  return 0;
}

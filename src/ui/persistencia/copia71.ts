/**
 * VIDA 71 · A CÓPIA DE TUDO: as três vidas, as peças exclusivas, a estante, as vidas passadas e as preferências num
 * arquivo só. Aqui moram o formato, a leitura (que nunca escreve) e a troca (que ou acontece inteira ou não acontece).
 *
 * O que não vai: os momentos do "E se?" (outro banco, grande) e o backup técnico.
 */
import type { Vida } from '../../motor/tipos';
import type { Estatisticas, VidaPassada } from '../../motor/save';
import type { LivroDaVida70 } from '../../motor/sistemas/livroDaVida70';
import type { Motor } from '../motor';
import type { Persistencia } from './index';
import { abrirSalva } from './abrir';
import { CHAVE_ESTANTE70, lerEstante70, LIVROS_NA_ESTANTE70 } from './estante70';
import { CHAVE_APARENCIA } from '../tema';

export const FORMATO_COPIA71 = 1;
/** Três vidas longas mais a estante passam longe disto. */
export const LIMITE_COPIA71 = 48 * 1024 * 1024;

/** As preferências que viajam: uma lista fechada, cada uma com a sua conferência. Nunca o localStorage inteiro. */
const PREFERENCIAS: Record<string, (x: string) => boolean> = {
  [CHAVE_APARENCIA]: x => /^(claro|horizonte|escuro|atlantico|auto)$/.test(x),
  VIDA_SOM: x => x === '0' || x === '1',
  VIDA_campo29_modo: x => /^[a-z0-9_-]{1,24}$/i.test(x),
  'vida.acessibilidade.v1': x => { try { const d = JSON.parse(x) as unknown; return !!d && typeof d === 'object' && !Array.isArray(d) && x.length < 2000 && Object.values(d).every(y => typeof y === 'boolean'); } catch { return false; } }
};
export type Pref71 = Record<string, string>;
export function lerPref71(): Pref71 {
  const p: Pref71 = {};
  for (const [k, ok] of Object.entries(PREFERENCIAS)) { try { const x = localStorage.getItem(k); if (x !== null && ok(x)) p[k] = x; } catch { /* sem armazenamento */ } }
  return p;
}
/** Em palavras: "Letra maior, tema escuro, som ligado". */
export function dizerPref71(p: Pref71): string {
  let a: Record<string, boolean> = {};
  try { a = JSON.parse(p['vida.acessibilidade.v1'] ?? '{}') as Record<string, boolean>; } catch { /* padrão */ }
  const tema = { claro: 'Memória Clara', horizonte: 'Horizonte Claro', escuro: 'Memória Escura', atlantico: 'Atlântico Noturno' }[p[CHAVE_APARENCIA]];
  return [a.textoMaior ? 'letra maior' : 'letra normal', tema ? `cores ${tema}` : 'cores do aparelho', ...(a.altoContraste ? ['alto contraste'] : []), ...(a.semAnimacao ? ['sem animação'] : []), p.VIDA_SOM === '0' ? 'som desligado' : 'som ligado'].join(', ');
}

/** O que há num espaço: uma vida, nada, ou um texto que não abre (que também se guarda: ninguém perde por isso). */
export type Lugar71 = { vida: Vida; bruto: string } | { ilegivel: string; motivo: string } | null;
export interface Conteudo71 { vidas: Lugar71[]; estatisticas: Estatisticas; livros: LivroDaVida70[]; pref: Pref71 }
export interface Copia71 extends Conteudo71 { em?: string; jogo?: string; /** Um arquivo de uma vida só (o "Exportar esta vida"). */ umaVida?: boolean }
export type Leitura71 = { tipo: 'ok'; copia: Copia71 } | { tipo: 'erro'; motivo: string; /** O arquivo é de um jogo mais novo. */ nova?: boolean };

const comoEstat = (motor: Motor, bruto: string | null): Estatisticas => motor.lerEstatisticas({ getItem: () => bruto, setItem: () => undefined, removeItem: () => undefined });
const texto = (x: unknown): x is string => typeof x === 'string';
const numero = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

/** Tudo o que este aparelho guarda. Com a vida aberta, vale a da memória (a gravação dela pode ter falhado). */
export async function lerAqui71(motor: Motor, p: Persistencia, aberta: Vida | null): Promise<Conteudo71> {
  await p.aguardarGravacoes();
  const gs = await p.gavetasDosEspacos71();
  const vidas = gs.map((g, k): Lugar71 => {
    if (aberta && !aberta.morte?.encerrada && k === p.espacoAtual() - 1) return { vida: aberta, bruto: JSON.stringify(aberta) };
    const r = abrirSalva(g, motor.interpretar);
    if (r.tipo === 'ok') return { vida: r.vida, bruto: JSON.stringify(r.vida) };
    return r.tipo === 'invalido' ? { ilegivel: r.descartado, motivo: r.motivo } : null;
  });
  return { vidas, estatisticas: comoEstat(motor, p.estatisticas()), livros: lerEstante70(), pref: lerPref71() };
}

/** O arquivo, em texto. */
export function escreverCopia71(c: Conteudo71, jogo: string, agora = new Date()): string {
  const vidas = c.vidas.map(x => (!x ? 'null' : 'vida' in x ? x.bruto : JSON.stringify({ ilegivel: x.ilegivel }))).join(',');
  const resto = JSON.stringify({ estatisticas: c.estatisticas, estante: c.livros, preferencias: c.pref });
  return `${JSON.stringify({ formato: 'vida-copia', versao: FORMATO_COPIA71, jogo, exportadoEm: agora.toISOString() }).slice(0, -1)},"vidas":[${vidas}],${resto.slice(1)}`;
}

const versoes = (x: string) => x.split('.').map(n => Number(n) || 0);
/** Maior que zero: `a` é mais nova que `b` ("70.1" < "71"). */
export function compararVersao71(a: string, b: string): number {
  const x = versoes(a), y = versoes(b);
  for (let k = 0; k < Math.max(x.length, y.length); k++) { const d = (x[k] ?? 0) - (y[k] ?? 0); if (d) return d; }
  return 0;
}

const saveNovo = (motor: Motor, x: unknown): boolean => !!x && typeof x === 'object' && Number((x as { versao?: unknown }).versao) > motor.VERSAO_SAVE;
const NOVA = 'Atualize o jogo neste aparelho e abra o arquivo de novo.';
/** Uma vida do arquivo: passa pela mesma porta de um save (validação e migração). */
function lerVida71(motor: Motor, x: unknown): Lugar71 {
  if (x === null || x === undefined) return null;
  const o = x as Record<string, unknown>;
  if (typeof x !== 'object' || Array.isArray(x)) return { ilegivel: JSON.stringify(x), motivo: 'Não é uma vida.' };
  if (texto(o.ilegivel) && !o.eu) return { ilegivel: o.ilegivel, motivo: 'Já não abria no aparelho de onde veio.' };
  const cru = JSON.stringify(x);
  try {
    const r = motor.interpretar(cru);
    if (r.tipo !== 'ok') return { ilegivel: cru, motivo: r.tipo === 'invalido' ? r.motivo : 'Está vazia.' };
    if (!numero(r.vida.rng)) return { ilegivel: cru, motivo: 'Está incompleta.' };
    if (r.vida.morte?.encerrada) return { ilegivel: cru, motivo: 'Essa história já foi encerrada.' };
    return { vida: r.vida, bruto: JSON.stringify(r.vida) };
  } catch { return { ilegivel: cru, motivo: 'Está incompleta.' }; }
}

const rostoSao = (r: unknown): boolean => { const x = r as Record<string, unknown> | undefined; return !!x && typeof x === 'object' && texto(x.nome) && texto(x.semente) && texto(x.genero) && numero(x.idade) && (x.visual === undefined || (typeof x.visual === 'object' && x.visual !== null)); };
const livroSao = (l: LivroDaVida70): boolean => !!l && typeof l === 'object' && [l.id, l.nome, l.anos, l.linha, l.fim].every(texto) && numero(l.idade) && rostoSao(l.rosto) && (l.causa === undefined || texto(l.causa))
  && Array.isArray(l.capitulos) && l.capitulos.every(c => !!c && [c.titulo, c.periodo, c.legenda].every(texto) && Array.isArray(c.textos) && c.textos.every(texto) && rostoSao(c.rosto) && (c.com === undefined || rostoSao(c.com)))
  && Array.isArray(l.conquistas) && l.conquistas.every(c => !!c && texto(c.texto) && texto(c.de) && numero(c.ano));
const passadaSa = (x: VidaPassada): boolean => !!x && typeof x === 'object' && [x.id, x.nome, x.lugar, x.profissao, x.causa].every(texto) && [x.idadeMorte, x.patrimonio, x.ano].every(numero) && (x.pais === undefined || texto(x.pais));

/** Lê um arquivo e diz o que tem dentro. Nada é gravado, e uma vida que não abre não derruba as outras. */
export function lerCopia71(bruto: string, motor: Motor, jogoDaqui: string): Leitura71 {
  const erro = (motivo: string, nova?: boolean): Leitura71 => ({ tipo: 'erro', motivo, ...(nova ? { nova } : {}) });
  if (!bruto.trim()) return erro('O arquivo está vazio.');
  if (bruto.length > LIMITE_COPIA71) return erro('O arquivo é grande demais para ser uma cópia do VIDA.');
  let d: Record<string, unknown>;
  try { d = JSON.parse(bruto.replace(/^\uFEFF/, '')) as Record<string, unknown>; } catch {
    return erro(/^\uFEFF?\s*\{\s*"(formato"\s*:\s*"vida-|versao"\s*:\s*\d)/.test(bruto.slice(0, 80)) ? 'O arquivo está cortado: falta o final. Isso acontece quando o envio cai no meio. Mande de novo do aparelho de onde ele veio.' : 'Este arquivo não é uma cópia do VIDA.');
  }
  if (!d || typeof d !== 'object' || Array.isArray(d)) return erro('Este arquivo não é uma cópia do VIDA.');
  const vazio = { estatisticas: comoEstat(motor, null), livros: [], pref: {} };
  if (d.formato !== 'vida-copia') {
    // O arquivo de uma vida só, ou um save cru de antes.
    const miolo = d.formato === 'vida-save' ? d.vida : d;
    if (!miolo || typeof miolo !== 'object' || !(miolo as { eu?: unknown }).eu) return erro('Este arquivo não é uma cópia do VIDA.');
    if (saveNovo(motor, miolo)) return erro(`Essa vida foi salva numa versão mais nova do jogo. ${NOVA}`, true);
    const l = lerVida71(motor, miolo);
    if (!l || 'ilegivel' in l) return erro(`Essa vida não abriu. ${l ? l.motivo : ''}`.trim());
    return { tipo: 'ok', copia: { ...vazio, vidas: [l], umaVida: true, ...(texto(d.exportadoEm) ? { em: d.exportadoEm } : {}) } };
  }
  const jogo = texto(d.jogo) && /^\d+(\.\d+)*$/.test(d.jogo) ? d.jogo : undefined;
  if (!numero(d.versao) || !Array.isArray(d.vidas)) return erro('O arquivo está incompleto: faltam as vidas.');
  // Uma versão maior pode trazer peças e campos que este jogo jogaria fora sem avisar: melhor não abrir.
  if (d.versao > FORMATO_COPIA71 || d.vidas.some(x => saveNovo(motor, x)) || (jogo && versoes(jogo)[0] > versoes(jogoDaqui)[0])) return erro(`Esta cópia foi feita ${jogo ? `na VIDA ${jogo}` : 'num jogo mais novo'}, e aqui ainda é a ${jogoDaqui}. ${NOVA}`, true);
  const estat = comoEstat(motor, d.estatisticas && typeof d.estatisticas === 'object' ? JSON.stringify(d.estatisticas) : null);
  const pref: Pref71 = {};
  if (d.preferencias && typeof d.preferencias === 'object') for (const [k, x] of Object.entries(d.preferencias)) if (Object.prototype.hasOwnProperty.call(PREFERENCIAS, k) && texto(x) && PREFERENCIAS[k](x)) pref[k] = x;
  return { tipo: 'ok', copia: {
    vidas: d.vidas.slice(0, 3).map(x => lerVida71(motor, x)), estatisticas: { ...estat, historico: estat.historico.filter(passadaSa) },
    livros: Array.isArray(d.estante) ? (d.estante as LivroDaVida70[]).filter(livroSao).slice(0, LIVROS_NA_ESTANTE70) : [], pref,
    ...(texto(d.exportadoEm) && !Number.isNaN(Date.parse(d.exportadoEm)) ? { em: d.exportadoEm } : {}), ...(jogo ? { jogo } : {})
  } };
}

export interface Comparada71 { /** O espaço daqui (0 a 2) com a mesma vida. */ igual?: number; atras?: boolean; texto: string }
/** A vida do arquivo diante das daqui: a mesma pessoa (id, nascimento e ramo), quem viveu mais. */
export function compararVida71(la: Vida, aqui: Lugar71[]): Comparada71 {
  const k = aqui.findIndex(x => x && 'vida' in x && x.vida.id === la.id && x.vida.eu.tNasc === la.eu.tNasc && (x.vida.ramo69 ?? '') === (la.ramo69 ?? ''));
  if (k < 0) {
    const f = aqui.findIndex(x => x && 'vida' in x && x.vida.id === la.id);
    return { texto: f < 0 ? 'Esta vida não existe neste aparelho.' : `É a história da Vida ${f + 1}, mas em outra geração ou em outro caminho.` };
  }
  const d = aqui[k] as { vida: Vida; bruto: string }, m = la.t - d.vida.t, n = Math.floor(Math.abs(m) / 12);
  const quanto = n ? `${n} ${n === 1 ? 'ano' : 'anos'}` : 'alguns meses';
  if (m > 0) return { igual: k, texto: `É a mesma da Vida ${k + 1}, ${quanto} à frente.` };
  if (m < 0) return { igual: k, atras: true, texto: `É a mesma da Vida ${k + 1}, mas ${quanto} atrás. A daqui viveu mais.` };
  return { igual: k, texto: JSON.stringify(la) === d.bruto ? `É igual à Vida ${k + 1}.` : `É a mesma da Vida ${k + 1}, no mesmo ano, com escolhas diferentes.` };
}

const chavePassada = (x: VidaPassada) => `${x.id}|${x.nome}|${x.ano}|${x.idadeMorte}`;
/** As vidas passadas juntam sem repetir; os recordes ficam com o maior; as contagens não somam (trazer duas vezes contaria em dobro). */
export function juntarEstatisticas71(aqui: Estatisticas, la: Estatisticas, o: { pecas: boolean; livros: boolean }): Estatisticas {
  const e: Estatisticas = { ...aqui };
  if (o.pecas) { const xs = [...new Set([...(aqui.desbloqueios ?? []), ...(la.desbloqueios ?? [])])]; if (xs.length) e.desbloqueios = xs; const cs = { ...la.conquistas76, ...aqui.conquistas76 }; if (Object.keys(cs).length) e.conquistas76 = cs; }
  if (o.livros) {
    const tem = new Set(aqui.historico.map(chavePassada));
    e.historico = [...aqui.historico, ...la.historico.filter(x => !tem.has(chavePassada(x)))].slice(0, 50);
    e.vidasJogadas = Math.max(aqui.vidasJogadas, la.vidasJogadas, e.historico.length);
    e.totalAnosVividos = Math.max(aqui.totalAnosVividos, la.totalAnosVividos, e.historico.reduce((n, x) => n + x.idadeMorte, 0));
    e.maiorIdade = Math.max(aqui.maiorIdade, la.maiorIdade); e.maiorPatrimonio = Math.max(aqui.maiorPatrimonio, la.maiorPatrimonio);
  }
  return e;
}

export interface Plano71 { /** Para cada vida do arquivo, o espaço daqui (0 a 2) ou -1. */ vai: number[]; pecas: boolean; livros: boolean; pref: boolean }
export interface Chega71 { pecas: string[]; /** VIDA 76: quantas conquistas de lá não há aqui. */ conquistas: number; livros: LivroDaVida70[]; /** Livros que não cabem na estante daqui. */ sobram: number; passadas: number; pref: boolean }
/** O que há no arquivo e não há aqui. */
export function novidades71(aqui: Conteudo71, c: Copia71): Chega71 {
  const la = c.livros.filter(l => !aqui.livros.some(x => x.id === l.id)), cabem = Math.max(0, LIVROS_NA_ESTANTE70 - aqui.livros.length);
  const passadas = juntarEstatisticas71(aqui.estatisticas, c.estatisticas, { pecas: false, livros: true }).historico.length - aqui.estatisticas.historico.length;
  return { conquistas: Object.keys(c.estatisticas.conquistas76 ?? {}).filter(x => !aqui.estatisticas.conquistas76?.[x]).length, pecas: (c.estatisticas.desbloqueios ?? []).filter(x => !(aqui.estatisticas.desbloqueios ?? []).includes(x)), livros: la.slice(0, cabem), sobram: Math.max(0, la.length - cabem), passadas, pref: Object.keys(c.pref).length > 0 && JSON.stringify(c.pref) !== JSON.stringify(aqui.pref) };
}
/** Só um espaço vazio recebe sem ninguém pedir, e só uma vida que ainda não está aqui. */
export function planoInicial71(aqui: Conteudo71, c: Copia71): Plano71 {
  const usados = new Set<number>();
  const vai = c.vidas.map(x => {
    if (!x || !('vida' in x) || compararVida71(x.vida, aqui.vidas).igual !== undefined) return -1;
    const l = aqui.vidas.findIndex((y, k) => !y && !usados.has(k));
    if (l >= 0) usados.add(l);
    return l;
  });
  return { vai, pecas: true, livros: true, pref: false };
}

const EXTRAS = [CHAVE_ESTANTE70, ...Object.keys(PREFERENCIAS)];
const lerExtras = (): Record<string, string | null> => Object.fromEntries(EXTRAS.map(k => { try { return [k, localStorage.getItem(k)]; } catch { return [k, null]; } }));
function porExtras(x: Record<string, string | null>): void {
  for (const [k, t] of Object.entries(x)) if (EXTRAS.includes(k)) { if (t === null) localStorage.removeItem(k); else localStorage.setItem(k, t); }
}
/** O que esta troca escreveu no localStorage, para desfazer só o que ninguém mudou depois. */
interface Extra71 { antes: Record<string, string | null>; depois: Record<string, string | null> }

/**
 * Faz a troca. Primeiro a estante e as preferências (pequenas, fáceis de devolver), depois as vidas e as estatísticas
 * numa gravação só. Falhou em qualquer ponto: tudo volta e a promessa falha.
 */
export async function trazerCopia71(motor: Motor, p: Persistencia, aqui: Conteudo71, c: Copia71, plano: Plano71): Promise<void> {
  const vidas = plano.vai.flatMap((n, k) => { const x = c.vidas[k]; return n >= 0 && x && 'vida' in x ? [{ n: n + 1, bruto: x.bruto }] : []; });
  // As daqui são relidas agora: nada do que a tela mostrou antes pode apagar o que chegou depois.
  await p.aguardarGravacoes();
  const estatAqui = comoEstat(motor, p.estatisticas()), chega = novidades71({ ...aqui, estatisticas: estatAqui, livros: lerEstante70() }, c);
  const estat = (plano.pecas && chega.pecas.length) || (plano.livros && chega.passadas) ? JSON.stringify(juntarEstatisticas71(estatAqui, c.estatisticas, plano)) : undefined;
  const escreve: Record<string, string> = {};
  if (plano.livros && chega.livros.length) escreve[CHAVE_ESTANTE70] = JSON.stringify([...lerEstante70(), ...chega.livros]);
  if (plano.pref) Object.assign(escreve, c.pref);
  const todos = lerExtras(), antes = Object.fromEntries(Object.keys(escreve).map(k => [k, todos[k] ?? null]));
  try {
    porExtras(escreve);
    await p.trazerCopia71(vidas, estat, Object.keys(escreve).length ? JSON.stringify({ antes, depois: escreve } satisfies Extra71) : undefined);
  } catch (e) { for (const k of Object.keys(antes)) { try { localStorage.removeItem(k); } catch { /* segue */ } } porExtras(antes); throw e; }
}

/** Volta ao que era antes da cópia. O que saiu fica guardado no lugar, então dá para refazer. */
export async function desfazerCopia71(p: Persistencia): Promise<boolean> {
  const a = await p.antesDaCopia71();
  if (!a) return false;
  const x = a.extra ? JSON.parse(a.extra) as Extra71 : null, agora = lerExtras();
  const volta = x ? Object.fromEntries(Object.entries(x.antes).filter(([k]) => agora[k] === (x.depois[k] ?? null))) : {};
  const saem = Object.fromEntries(Object.keys(volta).map(k => [k, agora[k]]));
  try {
    porExtras(volta);
    await p.desfazerCopia71(Object.keys(volta).length ? JSON.stringify({ antes: saem, depois: volta } satisfies Extra71) : undefined);
  } catch (e) { porExtras(saem); throw e; }
  return true;
}

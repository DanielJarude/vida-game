/**
 * VIDA 57 · fase 18 · O LINK DA VIDA (a parte leve: não importa o motor).
 *
 * O resumo da tela final vai DENTRO do endereço, compactado: quem abre o link vê a vida, só para leitura. Não há
 * servidor nem conta. O que chega pelo endereço é texto de fora: tudo é conferido (tipo, tamanho, quantidade) antes de
 * ir para a tela, e a tela só o escreve como texto.
 */

export interface VidaLida57 {
  v: 1;
  nome: string;
  nasc: number;
  morte: number;
  idade: number;
  causa: string;
  natal: string;
  fim: string;
  deixou: number;
  /** O que deixou, já escrito na moeda de onde morava (só fora do Brasil). */
  valor?: string;
  filhos: number;
  /** As trajetórias: título, período e resumo. */
  trajetorias: [string, string, string][];
  /** A fita: o ano e o que aconteceu. */
  fita: [number, string][];
  dev?: 1;
  rapida?: 1;
  desafio?: { semana: string; objetivo: string; ok: 0 | 1 };
}

/* ------------------------------------------------------------------ compactar (LZW de 12 bits) */

function lzw(bytes: Uint8Array): Uint8Array {
  const out: number[] = [];
  let dic = new Map<string, number>();
  let prox = 256;
  let bits = 0, acc = 0;
  const emitir = (c: number) => { acc = (acc << 12) | c; bits += 12; while (bits >= 8) { out.push((acc >> (bits - 8)) & 255); bits -= 8; } acc &= (1 << bits) - 1; };
  let w = '';
  for (const b of bytes) {
    const c = String.fromCharCode(b);
    const wc = w + c;
    if (wc.length === 1 || dic.has(wc)) { w = wc; continue; }
    emitir(w.length === 1 ? w.charCodeAt(0) : dic.get(w)!);
    // O código 4095 fica reservado: é o aviso de que o dicionário encheu e recomeça.
    if (prox < 4095) dic.set(wc, prox++); else { emitir(4095); dic = new Map(); prox = 256; }
    w = c;
  }
  if (w) emitir(w.length === 1 ? w.charCodeAt(0) : dic.get(w)!);
  if (bits > 0) out.push((acc << (8 - bits)) & 255);
  return Uint8Array.from(out);
}

function deslzw(dados: Uint8Array): Uint8Array {
  const codigos: number[] = [];
  let bits = 0, acc = 0;
  for (const b of dados) { acc = (acc << 8) | b; bits += 8; if (bits >= 12) { codigos.push((acc >> (bits - 12)) & 4095); bits -= 12; acc &= (1 << bits) - 1; } }
  const out: number[] = [];
  let dic: number[][] = [];
  let prox = 256;
  let ant: number[] | undefined;
  const de = (c: number): number[] | undefined => (c < 256 ? [c] : dic[c - 256]);
  for (let k = 0; k < codigos.length; k++) {
    const c = codigos[k];
    // O dicionário encheu: o compactador mandou o aviso e recomeçou.
    if (c === 4095) { dic = []; prox = 256; ant = undefined; continue; }
    let e = de(c);
    if (!e) { if (!ant || c !== prox) throw new Error('codigo'); e = [...ant, ant[0]]; }
    for (const b of e) out.push(b);
    if (out.length > 200000) throw new Error('grande');
    if (ant && prox < 4095) { dic[prox - 256] = [...ant, e[0]]; prox++; }
    ant = e;
  }
  return Uint8Array.from(out);
}

const para64 = (b: Uint8Array): string => { let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const de64 = (s: string): Uint8Array => { const t = atob(s.replace(/-/g, '+').replace(/_/g, '/')); const b = new Uint8Array(t.length); for (let k = 0; k < t.length; k++) b[k] = t.charCodeAt(k); return b; };

/* ------------------------------------------------------------------ conferir o que veio de fora */

const texto = (x: unknown, max: number): string | undefined => (typeof x === 'string' && x.length <= max ? x : undefined);
const numero = (x: unknown, min: number, max: number): number | undefined => (typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max ? x : undefined);

/** Confere um resumo vindo de fora: devolve-o limpo, ou nada se algo não bate. */
export function conferirVidaLida57(x: unknown): VidaLida57 | undefined {
  if (!x || typeof x !== 'object') return undefined;
  const o = x as Record<string, unknown>;
  if (o.v !== 1) return undefined;
  const nome = texto(o.nome, 80), causa = texto(o.causa, 200), natal = texto(o.natal, 80), fim = texto(o.fim, 80);
  const nasc = numero(o.nasc, 1000, 3000), morte = numero(o.morte, 1000, 3200), idade = numero(o.idade, 0, 130);
  const deixou = numero(o.deixou, -1e13, 1e13), filhos = numero(o.filhos, 0, 60);
  if (nome === undefined || !nome.trim() || causa === undefined || natal === undefined || fim === undefined || nasc === undefined || morte === undefined || idade === undefined || deixou === undefined || filhos === undefined) return undefined;
  const valor = texto(o.valor, 40)?.trim();
  if (morte < nasc || !Array.isArray(o.trajetorias) || !Array.isArray(o.fita) || o.trajetorias.length > 8 || o.fita.length > 40) return undefined;
  const trajetorias: [string, string, string][] = [];
  for (const t of o.trajetorias) { if (!Array.isArray(t) || t.length !== 3) return undefined; const a = texto(t[0], 80), b = texto(t[1], 30), c = texto(t[2], 320); if (a === undefined || b === undefined || c === undefined) return undefined; trajetorias.push([a, b, c]); }
  const fita: [number, string][] = [];
  for (const f of o.fita) { if (!Array.isArray(f) || f.length !== 2) return undefined; const a = numero(f[0], nasc, morte), b = texto(f[1], 240); if (a === undefined || b === undefined) return undefined; fita.push([Math.round(a), b]); }
  let desafio: VidaLida57['desafio'];
  if (o.desafio !== undefined) {
    const d = o.desafio as Record<string, unknown>;
    const semana = d && typeof d === 'object' ? texto(d.semana, 12) : undefined, objetivo = d && typeof d === 'object' ? texto(d.objetivo, 24) : undefined;
    if (semana === undefined || objetivo === undefined || (d.ok !== 0 && d.ok !== 1)) return undefined;
    desafio = { semana, objetivo, ok: d.ok };
  }
  return { v: 1, nome, nasc: Math.round(nasc), morte: Math.round(morte), idade: Math.round(idade), causa, natal, fim, deixou: Math.round(deixou), ...(valor ? { valor } : {}), filhos: Math.round(filhos), trajetorias, fita, ...(o.dev === 1 ? { dev: 1 as const } : {}), ...(o.rapida === 1 ? { rapida: 1 as const } : {}), ...(desafio ? { desafio } : {}) };
}

/* ------------------------------------------------------------------ o endereço */

export const MARCA_DO_LINK57 = '#vida=';
/** O maior endereço que o jogo gera (cabe em mensagem, e-mail e barra de endereço). */
export const LIMITE_DO_LINK57 = 3600;

export function codificarVida57(r: VidaLida57): string {
  return para64(lzw(new TextEncoder().encode(JSON.stringify(r))));
}
export function decodificarVida57(codigo: string): VidaLida57 | undefined {
  if (!codigo || codigo.length > 12000 || !/^[A-Za-z0-9_-]+$/.test(codigo)) return undefined;
  try { return conferirVidaLida57(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(deslzw(de64(codigo))))); } catch { return undefined; }
}
/** O código que cabe no limite: tira da fita, do meio para as pontas, até caber (o começo e o fim da vida ficam). */
export function codificarNoLimite57(r: VidaLida57, limite = LIMITE_DO_LINK57): { codigo: string; vida: VidaLida57 } {
  let vida = r;
  let codigo = codificarVida57(vida);
  while (codigo.length > limite && (vida.fita.length > 2 || vida.trajetorias.length > 1)) {
    if (vida.fita.length > 2) { const fita = [...vida.fita]; fita.splice(Math.floor(fita.length / 2), 1); vida = { ...vida, fita }; }
    else vida = { ...vida, trajetorias: vida.trajetorias.slice(0, -1) };
    codigo = codificarVida57(vida);
  }
  return { codigo, vida };
}
/** O endereço inteiro, a partir do endereço da página (sem o que já havia depois do #). */
export const enderecoDaVida57 = (pagina: string, codigo: string): string => `${pagina.split('#')[0]}${MARCA_DO_LINK57}${codigo}`;
/** A vida que veio no endereço (o trecho depois do #), ou nada. */
export function vidaDoEndereco57(hash: string): VidaLida57 | undefined {
  const k = hash.indexOf(MARCA_DO_LINK57);
  return k < 0 ? undefined : decodificarVida57(hash.slice(k + MARCA_DO_LINK57.length).split('&')[0]);
}

/**
 * OS CABELOS do retrato — REWORK 6 (reconstrução).
 *
 * Antes, cada corte era um conjunto de peças encaixadas na cabeça (uma calota, painéis retos, círculos soltos,
 * tiras): o cacheado tinha a base quadrada, a trança parecia uma tira rígida, o curto tinha uma coroa em zigue-zague
 * e a calvície era um remendo de pele por cima do cabelo. Agora todo corte é montado do mesmo jeito:
 *
 *   1. a SILHUETA: um contorno só, que sai do crânio (`cabeca`), contorna o volume e volta pela linha do cabelo —
 *      o cabelo da frente é uma peça contínua (topo, franja, mechas que caem ao lado do rosto), não uma tampa;
 *   2. a TEXTURA da borda vem da textura herdada (`Visual.textura`), não do nome do corte: liso = curva lisa,
 *      ondulado = onda larga, cacheado = cachos (arcos), crespo = cachos miúdos e densos. O mesmo rabo de cavalo é liso
 *      numa pessoa e cacheado noutra;
 *   3. a LINHA DO CABELO é uma só (`linhaDaTesta`): herdada (reta, em bico, alta), recua com a calvície (as entradas
 *      são o próprio desenho da testa, não pele pintada por cima) e sobe um pouco na velhice;
 *   4. a IDADE muda o volume e a densidade (o bebê tem penugem com a textura da família; a criança usa a versão
 *      curta dos cortes longos; o idoso perde volume e a linha recua), não só a cor.
 *
 * Camadas: `CabeloAtras` (atrás do corpo e do rosto: o comprimento, o volume de trás, a franja da calvície) e
 * `CabeloFrente` (depois do rosto: topo, franja, mechas da frente). Tudo determinístico (sem sorteio na tela).
 */
import { BASE_77, enfeite77 } from './cabelos77';
import type { ReactElement } from 'react';
import { misturar } from './cores';
export { estagioDaCalvicie } from '../../motor/sistemas/identidade';

export type Fase = 'bebe' | 'crianca' | 'pre' | 'adol' | 'adulto' | 'meia' | 'idoso';
/** As texturas do desenho. `encaracolado` (HOTFIX dos cabelos): cachos largos e soltos, entre o ondulado e o cacheado —
 *  o "tipo" que o jogador pode escolher (Você · Aparência e estilo); a genética continua com as quatro de sempre. */
export type Textura = 'liso' | 'ondulado' | 'encaracolado' | 'cacheado' | 'crespo';
export interface CabeloProps {
  estilo: string; cor: string; cx: number; cy: number; w: number; hh: number; fase: Fase; linha?: string;
  /** A textura herdada; ausente (saves antigos), a do próprio corte. */
  textura?: string;
  /** Calvície herdada: 1 = entradas (a linha recua), 2 = calvo (só a franja de lado e de trás). */
  estagio?: number;
  /** Pele (o brilho do couro cabeludo do calvo). */
  pele?: string;
}

/* ------------------------------------------------------------------ Geometria */

interface Pt { x: number; y: number; t?: number }
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Catmull-Rom → Bézier: uma curva lisa que passa por todos os pontos. */
function curva(pts: Pt[], fechado = true): string {
  const n = pts.length;
  const g = (i: number) => (fechado ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${r1(pts[0].x)} ${r1(pts[0].y)}`;
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += `C${r1(p1.x + (p2.x - p0.x) / 6)} ${r1(p1.y + (p2.y - p0.y) / 6)} ${r1(p2.x - (p3.x - p1.x) / 6)} ${r1(p2.y - (p3.y - p1.y) / 6)} ${r1(p2.x)} ${r1(p2.y)}`;
  }
  return fechado ? d + 'Z' : d;
}

/** A curva amostrada densamente (passo ~0,5), com o peso da textura interpolado. */
function denso(pts: Pt[], fechado: boolean): Pt[] {
  const n = pts.length;
  const g = (i: number) => (fechado ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const out: Pt[] = [];
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }, c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    const k = Math.max(2, Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 0.5));
    for (let j = 0; j < k; j++) {
      const s = j / k, u = 1 - s;
      out.push({
        x: u * u * u * p1.x + 3 * u * u * s * c1.x + 3 * u * s * s * c2.x + s * s * s * p2.x,
        y: u * u * u * p1.y + 3 * u * u * s * c1.y + 3 * u * s * s * c2.y + s * s * s * p2.y,
        t: (p1.t ?? 1) * u + (p2.t ?? 1) * s
      });
    }
  }
  if (!fechado) out.push(pts[n - 1]);
  return out;
}

const ruido = (i: number, s: number) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

/**
 * O contorno com a textura na borda. `t` de cada ponto (0–1) diz quanto daquele trecho é textura: a borda de fora
 * é toda textura; a linha da testa e o lado do rosto, quase nada.
 */
function contorno(pts: Pt[], tex: Textura, o: { esc?: number; sem?: number; fechado?: boolean } = {}): string {
  const fechado = o.fechado ?? true;
  if (tex === 'liso') return curva(pts, fechado);
  const ds = denso(pts, fechado);
  let area = 0;
  for (let i = 0; i < ds.length; i++) { const a = ds[i], b = ds[(i + 1) % ds.length]; area += a.x * b.y - b.x * a.y; }
  const horario = area > 0;
  const esc = o.esc ?? 1, sem = o.sem ?? 0;
  if (tex === 'ondulado') {
    // A onda: o ponto anda para fora e para dentro da borda (amplitude ~1, comprimento ~7).
    let acc = 0;
    const pts2: string[] = [];
    for (let i = 0; i < ds.length; i += 2) {
      const a = ds[Math.max(0, i - 2)], b = ds[Math.min(ds.length - 1, i + 2)], p = ds[i];
      const tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty) || 1;
      const nx = (horario ? ty : -ty) / l, ny = (horario ? -tx : tx) / l;
      const off = Math.sin((acc / (12 * esc)) * Math.PI * 2 + sem) * 0.85 * esc * (p.t ?? 1);
      if (i > 0) acc += Math.hypot(p.x - ds[i - 2].x, p.y - ds[i - 2].y);
      pts2.push(`${r1(p.x + nx * off)} ${r1(p.y + ny * off)}`);
    }
    return `M${pts2.join('L')}${fechado ? 'Z' : ''}`;
  }
  // Cachos: arcos para fora, de tamanho levemente irregular; o trecho sem textura segue a curva.
  const passo = (tex === 'crespo' ? 2.3 : tex === 'encaracolado' ? 5.2 : 3.5) * esc;
  const cum: number[] = [0];
  for (let i = 1; i < ds.length; i++) cum.push(cum[i - 1] + Math.hypot(ds[i].x - ds[i - 1].x, ds[i].y - ds[i - 1].y));
  const total = cum[cum.length - 1] + (fechado ? Math.hypot(ds[0].x - ds[ds.length - 1].x, ds[0].y - ds[ds.length - 1].y) : 0);
  let d = `M${r1(ds[0].x)} ${r1(ds[0].y)}`;
  let i = 0, k = 0;
  while (i < ds.length - 1) {
    const t = ds[i].t ?? 1;
    if (t >= 0.5) {
      const alvo = cum[i] + passo * (0.8 + ruido(k, sem) * 0.45);
      let j = i + 1;
      while (j < ds.length - 1 && cum[j] < alvo) j++;
      if (fechado && total - cum[j] < passo * 0.6) j = ds.length - 1;
      const p = ds[j];
      const corda = Math.hypot(p.x - ds[i].x, p.y - ds[i].y);
      const raio = corda * (tex === 'encaracolado' ? 0.6 + ruido(k + 7, sem) * 0.14 : 0.54 + ruido(k + 7, sem) * 0.2) * (t < 0.8 ? 1.5 : 1);
      d += `A${r1(raio)} ${r1(raio)} 0 0 ${horario ? 1 : 0} ${r1(p.x)} ${r1(p.y)}`;
      i = j; k++;
    } else {
      i++;
      d += `L${r1(ds[i].x)} ${r1(ds[i].y)}`;
    }
  }
  return fechado ? d + 'Z' : d;
}

/** O crânio: um ponto na borda da cabeça (0° = lado direito na altura dos olhos, 90° = o alto), afastado `fora`. */
function cabeca(cx: number, cy: number, w: number, hh: number) {
  const rx = w / 2, ry = hh * 0.4725, n = 2.15;
  return (graus: number, fora = 0, t = 1): Pt => {
    const a = (graus * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    return { x: cx + (rx + fora) * Math.sign(c) * Math.abs(c) ** (2 / n), y: cy - (ry + fora) * Math.sign(s) * Math.abs(s) ** (2 / n), t };
  };
}
/** Um arco do crânio, de `a0` a `a1` graus, com o volume variando pelo ângulo. */
function arco(H: ReturnType<typeof cabeca>, a0: number, a1: number, n: number, fora: (g: number) => number, t = 1): Pt[] {
  return Array.from({ length: n }, (_, k) => { const g = a0 + ((a1 - a0) * k) / (n - 1); return H(g, fora(g), t); });
}
/** Volume que cresce do lado para o alto (o cabelo tem mais corpo em cima). */
const perfil = (lados: number, topo: number, p = 1.4) => (g: number) => lados + (topo - lados) * Math.max(0, Math.sin((g * Math.PI) / 180)) ** p;

/**
 * A linha do cabelo (da têmpora esquerda à direita): herdada (reta, em bico, alta), com as entradas da calvície
 * (os cantos recuam, o meio fica) e a testa que sobe um pouco na velhice. `t`: textura da linha (o crespo e o
 * cacheado mostram um pouco de cacho na testa).
 */
function linhaDaTesta(cx: number, cy: number, w: number, hh: number, o: { linha?: string; entradas?: boolean; idoso?: boolean; t?: number; costeleta?: number; baixa?: number }): Pt[] {
  const ty = cy - hh * (0.215 + (o.linha === 'alta' ? 0.045 : 0) + (o.idoso ? 0.018 : 0)) + (o.baixa ?? 0);
  const L = cx - w / 2, t = o.t ?? 0.2;
  const e = o.entradas ? 1 : 0;
  const cost = o.costeleta ?? 1;
  const meio: Pt[] = o.linha === 'bico'
    ? [{ x: cx - 3.2, y: ty - 0.2 - e, t }, { x: cx, y: ty + 2.4, t: 0 }, { x: cx + 3.2, y: ty - 0.2 - e, t }]
    : [{ x: cx, y: ty + (e ? -0.6 : 0.2), t }];
  const esq: Pt[] = [
    { x: L + 0.9, y: cy + cost, t: 0 },
    { x: L + 1.5 + e * 0.8, y: ty + 5.5 - e * 3, t },
    { x: cx - w * (0.31 - e * 0.1), y: ty + 1.4 - e * 5.2, t },
    ...(e ? [{ x: cx - w * 0.12, y: ty - 3.2, t }] : [])
  ];
  const dir = esq.map(p => ({ ...p, x: 2 * cx - p.x })).reverse();
  return [...esq, ...meio, ...dir];
}

/** O ponto da linha do cabelo na altura `x` (interpolado entre os pontos da linha): onde nasce um cordão do alto. */
function pontoNaLinha(linha: Pt[], x: number): Pt {
  for (let i = 0; i < linha.length - 1; i++) {
    const a = linha[i], b = linha[i + 1];
    if ((x - a.x) * (x - b.x) <= 0 && a.x !== b.x) { const s = (x - a.x) / (b.x - a.x); return { x, y: a.y + (b.y - a.y) * s }; }
  }
  const perto = linha.reduce((m, p) => (Math.abs(p.x - x) < Math.abs(m.x - x) ? p : m), linha[0]);
  return { x, y: perto.y };
}

const TEXTURA_DO_CORTE: Record<string, Textura> = {
  black: 'crespo', crespo_curto: 'crespo', locs: 'crespo', trancas: 'crespo', cacheado: 'cacheado', cacheado_longo: 'cacheado', ondulado: 'ondulado', longo_ondulado: 'ondulado', afro_curto: 'crespo', afro_degrade: 'crespo', bantu: 'crespo', nago: 'crespo', cachos_topo: 'cacheado', twists: 'crespo', trancas_contas: 'crespo', ondas_360: 'crespo', topo_reto: 'crespo'
};
export const texturaDe = (estilo: string, t?: string): Textura => (t === 'liso' || t === 'ondulado' || t === 'encaracolado' || t === 'cacheado' || t === 'crespo' ? t : TEXTURA_DO_CORTE[estilo] ?? 'liso');
/** Com cachos (a borda em arcos, cachinhos dentro da massa). */
const crespa = (t: Textura) => t === 'encaracolado' || t === 'cacheado' || t === 'crespo';
/** O tamanho do cachinho dentro da massa: o encaracolado tem cachos maiores e mais abertos. */
const rCacho = (t: Textura, r: number) => (t === 'encaracolado' ? r * 1.55 : r);

/* ------------------------------------------------------------------ O desenho */

interface Desenho { atras?: ReactElement | null; frente?: ReactElement | null }

/** Fios (traços de brilho ou de sombra) que seguem o caimento do cabelo. */
function Fios({ d, cor, w = 0.6, op = 0.5 }: { d: string[]; cor: string; w?: number; op?: number }) {
  return <g fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" opacity={op}>{d.map((x, k) => <path key={k} d={x} />)}</g>;
}
/** Cachinhos dentro da massa (pequenos arcos de sombra): a textura que a borda sozinha não mostra. */
function Cachinhos({ pts, r, cor, op = 0.4, sem = 0 }: { pts: [number, number][]; r: number; cor: string; op?: number; sem?: number }) {
  return (
    <g fill="none" stroke={cor} strokeWidth={0.65} strokeLinecap="round" opacity={op}>
      {pts.map(([x, y], k) => { const a = Math.PI * (0.15 + ruido(k, sem) * 0.7); const rr = r * (0.8 + ruido(k + 3, sem) * 0.4); return <path key={k} d={`M${r1(x + Math.cos(a) * rr)} ${r1(y + Math.sin(a) * rr)}A${r1(rr)} ${r1(rr)} 0 0 1 ${r1(x + Math.cos(a + 2.6) * rr)} ${r1(y + Math.sin(a + 2.6) * rr)}`} />; })}
    </g>
  );
}
/** Pontos espalhados numa elipse (onde vão os cachinhos). */
function espalhar(cx: number, cy: number, rx: number, ry: number, n: number, sem: number, acima?: number): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; out.length < n && k < n * 6; k++) {
    const a = ruido(k, sem + 1) * Math.PI * 2, d = Math.sqrt(ruido(k + 11, sem + 2));
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    if (acima === undefined || y < acima) out.push([x, y]);
  }
  return out;
}

/**
 * Um cordão (loc ou trança) com caimento natural: uma curva (a quadrática de `x0,y0` a `x1,y1`, puxada por `qx,qy` —
 * ou, sem eles, pelo meio deslocado `curva`), mais fino na ponta, com as marcas da textura ao longo dela.
 * HOTFIX dos cabelos: as marcas são contadas pelo COMPRIMENTO da curva (antes, pela altura — um cordão que sobe pela
 * cabeça ficava sem trama) e seguem a direção do cordão.
 */
function Cordao({ x0, y0, x1, y1, curva: cv = 0, qx, qy, larg, cor, marca, tipo, k, ponta = 0.7 }: { x0: number; y0: number; x1: number; y1: number; curva?: number; qx?: number; qy?: number; larg: number; cor: string; marca: string; tipo: 'loc' | 'tranca'; k: number; ponta?: number }) {
  const mx = qx ?? (x0 + x1) / 2 + cv, my = qy ?? (y0 + y1) / 2;
  const ponto = (s: number) => { const u = 1 - s; return [u * u * x0 + 2 * u * s * mx + s * s * x1, u * u * y0 + 2 * u * s * my + s * s * y1]; };
  const direcao = (s: number) => { const u = 1 - s; const dx = 2 * u * (mx - x0) + 2 * s * (x1 - mx), dy = 2 * u * (my - y0) + 2 * s * (y1 - my); const l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  let comp = 0;
  for (let j = 1, [ax, ay] = ponto(0); j <= 12; j++) { const [bx, by] = ponto(j / 12); comp += Math.hypot(bx - ax, by - ay); ax = bx; ay = by; }
  const n = Math.max(2, Math.floor(comp / (tipo === 'tranca' ? 2.1 : 3.3)));
  // O corpo: a base com a largura cheia e a ponta afinando (dois traços: o de cima cheio, o de baixo mais fino).
  const corte = 0.62;
  const [cxp, cyp] = ponto(corte);
  const d1 = `M${r1(x0)} ${r1(y0)}Q${r1(x0 + (mx - x0) * corte)} ${r1(y0 + (my - y0) * corte)} ${r1(cxp)} ${r1(cyp)}`;
  const q2x = mx + (x1 - mx) * corte, q2y = my + (y1 - my) * corte;
  const d2 = `M${r1(cxp)} ${r1(cyp)}Q${r1(q2x)} ${r1(q2y)} ${r1(x1)} ${r1(y1)}`;
  const gomo = (j: number, l: number, sobe: number, desce: number) => {
    const s = (j + 0.6) / (n + 0.4); const [x, y] = ponto(s); const [dx, dy] = direcao(s); const nx = -dy, ny = dx;
    const lw = l * (s > corte ? 0.8 : 1);
    // Um "V" atravessado no cordão, apontando para a ponta.
    return `M${r1(x + nx * lw - dx * sobe)} ${r1(y + ny * lw - dy * sobe)}L${r1(x + dx * desce)} ${r1(y + dy * desce)}L${r1(x - nx * lw - dx * sobe)} ${r1(y - ny * lw - dy * sobe)}`;
  };
  return (
    <g data-raiz={`${r1(x0)},${r1(y0)}`}>
      <path d={d1} stroke={cor} strokeWidth={larg} strokeLinecap="round" fill="none" />
      <path d={d2} stroke={cor} strokeWidth={larg * ponta} strokeLinecap="round" fill="none" />
      <g stroke={marca} strokeWidth={0.5} strokeLinecap="round" fill="none" opacity={tipo === 'tranca' ? 0.7 : 0.32}>
        {Array.from({ length: n }, (_, j) => tipo === 'tranca'
          ? <path key={j} d={gomo(j, larg * 0.42, 0.7, 0.5)} />
          : (() => { const s = (j + 0.6) / (n + 0.4); const [x, y] = ponto(s); const [dx, dy] = direcao(s); const l = larg * 0.42 * (s > corte ? 0.8 : 1); const o = ((j + k) % 2) * 0.4; return <path key={j} d={`M${r1(x + dy * l + dx * o)} ${r1(y - dx * l + dy * o)}L${r1(x - dy * l + dx * (o + 0.7))} ${r1(y + dx * l + dy * (o + 0.7))}`} />; })())}
      </g>
      {/* Na trança, o alto de cada gomo pega luz: é o que faz a trama aparecer também no cabelo escuro. */}
      {tipo === 'tranca' && (
        <g stroke={misturar(cor, '#ffffff', 0.38)} strokeWidth={0.45} strokeLinecap="round" fill="none" opacity={0.75}>
          {Array.from({ length: n }, (_, j) => <path key={j} d={gomo(j, larg * 0.3, 1.3, -0.3)} />)}
        </g>
      )}
    </g>
  );
}

/**
 * O cabelo inteiro de um corte: o que vai atrás e o que vai na frente. Uma função só para os dois lados — o que
 * aparece atrás e na frente é a mesma forma, não duas peças desenhadas separadamente.
 */
export function desenharCabelo(p: CabeloProps): Desenho {
  // VIDA 77: os cortes das conquistas são um corte daqui com um enfeite por cima.
  const base77 = BASE_77[p.estilo];
  if (base77) { const d = desenharCabelo({ ...p, estilo: base77 }); return { ...d, frente: <g>{d.frente}{enfeite77(p)}</g> }; }
  const { estilo, cor, cx, cy, w, hh, fase, linha } = p;
  const tex = texturaDe(estilo, p.textura);
  const H = cabeca(cx, cy, w, hh);
  const L = cx - w / 2, R = cx + w / 2;
  const infancia = fase === 'crianca' || fase === 'pre';
  const idoso = fase === 'idoso';
  // Densidade: a velhice tira volume; a infância tem menos corpo.
  const dens = idoso ? 0.72 : fase === 'meia' ? 0.9 : infancia ? 0.85 : 1;
  const escuro = misturar(cor, '#000000', 0.2);
  const sombra = misturar(cor, '#000000', 0.38);
  const brilho = misturar(cor, '#ffffff', 0.2);
  const entradas = p.estagio === 1 && fase !== 'bebe';
  const tTesta = tex === 'crespo' ? 0.55 : tex === 'cacheado' ? 0.5 : tex === 'encaracolado' ? 0.4 : 0.2;
  const testa = (o: { costeleta?: number; baixa?: number; t?: number } = {}) => linhaDaTesta(cx, cy, w, hh, { linha, entradas, idoso, t: o.t ?? tTesta, ...o });
  const ty = cy - hh * (0.215 + (linha === 'alta' ? 0.045 : 0) + (idoso ? 0.018 : 0));
  const sem = Math.round(cx * 7 + w * 13 + hh) % 97;
  const ct = (pts: Pt[], esc = 1) => contorno(pts, tex, { esc, sem });
  // Calota: o cabelo que cobre o crânio, contornando o alto e voltando pela testa.
  const calota = (lados: number, topo: number, o: { costeleta?: number; baixa?: number; t?: number; ate?: number } = {}) => {
    const ate = o.ate ?? -6;
    const fora = perfil(lados * dens, topo * dens);
    const borda = arco(H, 180 - ate, ate, 15, fora);
    return [...borda, ...testa(o).reverse()];
  };

  switch (estilo) {
    case 'calvo': {
      // Calvo: a franja que sobra dos lados e de trás (atrás do rosto, aparece dos lados), e o brilho do couro.
      const banda = [
        H(198, 1.2 * dens, 1), H(188, 1.6 * dens), H(178, 1.4 * dens), { x: L + 3, y: cy - hh * 0.2, t: 1 }, { x: cx, y: cy - hh * 0.16, t: 0.2 },
        { x: R - 3, y: cy - hh * 0.2, t: 1 }, H(2, 1.4 * dens), H(-8, 1.6 * dens), H(-18, 1.2 * dens), { x: cx, y: cy + 8, t: 0 }
      ];
      return {
        atras: <path d={ct(banda, 0.8)} fill={cor} />,
        frente: p.pele ? <ellipse cx={cx - w * 0.12} cy={cy - hh * 0.38} rx={w * 0.17} ry={hh * 0.06} fill="#ffffff" opacity={0.16} transform={`rotate(-14 ${cx} ${cy})`} /> : null
      };
    }
    case 'bebe': {
      // Penugem com a textura da família: o crespo e o cacheado já nascem com cachinhos; o liso, fios finos.
      const cap = calota(0.2, 0.9, { baixa: -2.5, costeleta: -2, t: crespa(tex) ? 0.7 : 0.1 });
      return {
        frente: (
          <g>
            <path d={contorno(cap, tex, { esc: 0.55, sem })} fill={cor} opacity={crespa(tex) ? 0.55 : 0.32} />
            {!crespa(tex) && <Fios d={[`M${cx - 3} ${r1(cy - hh * 0.46)}q3 -4.5 6.5 -0.8`, `M${cx + 1} ${r1(cy - hh * 0.465)}q3 -3.5 5 0.4`]} cor={cor} w={1.3} op={0.8} />}
          </g>
        )
      };
    }
    case 'raspado': {
      // Rente: a forma do crânio com a linha do cabelo marcada; a pele aparece por baixo.
      const cap = calota(0.35, 0.6, { costeleta: 0.5, t: 0 });
      return { frente: <path d={curva(cap)} fill={cor} opacity={0.62} stroke={escuro} strokeWidth={0.45} strokeOpacity={0.5} /> };
    }
    case 'curto': {
      // Curto: mais corpo em cima, laterais curtas, costeleta; a borda do alto mostra a textura (no liso, as pontas
      // viram fios de brilho em vez de dentes).
      const cap = calota(1.1, crespa(tex) ? 3.2 : 2.6, { costeleta: 2, t: crespa(tex) ? 0.6 : 0.2 });
      return {
        frente: (
          <g>
            <path d={ct(cap, 0.75)} fill={cor} />
            {!crespa(tex) && <Fios d={[`M${cx - 8} ${r1(ty + 1)}q2 -5 7 -8`, `M${cx - 1} ${r1(ty + 0.5)}q3 -5 8 -7`, `M${cx + 6} ${r1(ty + 1.5)}q2 -3 5 -5`]} cor={brilho} op={0.55} />}
            {crespa(tex) && <Cachinhos pts={espalhar(cx, ty - 4, w * 0.3, 3.5, tex === 'encaracolado' ? 4 : 6, sem)} r={rCacho(tex, 1.1)} cor={sombra} sem={sem} />}
          </g>
        )
      };
    }
    case 'curto_lado': {
      // A risca de um lado e a franja varrida para o outro, caindo um pouco na testa.
      const fora = perfil(1.2 * dens, 3 * dens);
      const borda = arco(H, 186, -6, 15, fora);
      const risca = cx - w * 0.2;
      const frente: Pt[] = [
        ...borda,
        { x: R - 0.9, y: cy + 1.5, t: 0 }, { x: R - 1.6, y: ty + 6.5, t: 0.3 }, { x: cx + w * 0.22, y: ty + 4.2, t: 0.3 },
        { x: cx - w * 0.02, y: ty + 2.2, t: 0.2 }, { x: risca, y: ty - 0.6, t: 0 },
        ...testa({ costeleta: 1.5 }).slice(0, 3).reverse()
      ];
      return {
        frente: (
          <g>
            <path d={ct(frente, 0.8)} fill={cor} />
            {crespa(tex) ? <Cachinhos pts={espalhar(cx + w * 0.05, ty - 3, w * 0.3, 3, 5, sem)} r={rCacho(tex, 1.1)} cor={sombra} sem={sem} op={0.4} /> : <Fios d={[`M${r1(risca + 0.5)} ${r1(ty - 2)}Q${cx + 2} ${r1(ty - 6)} ${r1(R - 2)} ${r1(ty + 3)}`, `M${r1(risca + 2)} ${r1(ty - 5.5)}Q${cx + 5} ${r1(ty - 8)} ${r1(R - 1)} ${r1(ty - 1)}`]} cor={brilho} op={0.6} />}
            <path d={`M${r1(risca)} ${r1(ty - 0.8)}Q${r1(risca - 0.5)} ${r1(ty - 6)} ${r1(risca + 1)} ${r1(cy - hh * 0.47)}`} stroke={sombra} strokeWidth={0.7} fill="none" opacity={0.6} />
          </g>
        )
      };
    }
    case 'topete': {
      // Laterais baixas; o volume levantado na frente, penteado para trás (uma peça só com a cabeça).
      const fora = (g: number) => (g > 40 && g < 150 ? 0.9 + 5 * Math.max(0, Math.sin(((g - 40) / 110) * Math.PI)) ** 1.3 : 0.9) * dens;
      const cap = [...arco(H, 186, -6, 17, fora), ...testa({ costeleta: 1.5 }).reverse()];
      return {
        frente: (
          <g>
            <path d={ct(cap, 0.85)} fill={cor} />
            {crespa(tex) ? <Cachinhos pts={espalhar(cx, ty - 5, w * 0.28, 3.5, 5, sem)} r={rCacho(tex, 1.1)} cor={sombra} sem={sem} op={0.4} /> : <Fios d={[`M${cx - w * 0.28} ${r1(ty + 0.5)}C${cx - w * 0.3} ${r1(ty - 9)} ${cx + w * 0.05} ${r1(ty - 13)} ${cx + w * 0.3} ${r1(ty - 8)}`, `M${cx - w * 0.12} ${r1(ty)}C${cx - w * 0.1} ${r1(ty - 7)} ${cx + w * 0.12} ${r1(ty - 10)} ${cx + w * 0.34} ${r1(ty - 5)}`]} cor={brilho} op={0.6} />}
          </g>
        )
      };
    }
    case 'ondulado': {
      // Até a altura da orelha: o volume de trás, a franja que cai de lado.
      const baixo = cy + 9 * dens;
      const atras = [H(178, 3 * dens), H(150, 4 * dens), H(90, 4 * dens), H(30, 4 * dens), H(2, 3 * dens), { x: R + 3.2 * dens, y: baixo }, { x: cx, y: baixo + 2, t: 0 }, { x: L - 3.2 * dens, y: baixo }];
      const fora = perfil(2.6 * dens, 4 * dens);
      const frente: Pt[] = [
        { x: L - 2.6 * dens, y: cy + 7 }, ...arco(H, 182, -2, 15, fora), { x: R + 2.6 * dens, y: cy + 7 }, { x: R - 1.2, y: cy + 4, t: 0.2 },
        { x: R - 1.4, y: ty + 5, t: 0.3 }, { x: cx + w * 0.18, y: ty + 3.5, t: 0.5 }, { x: cx - w * 0.05, y: ty + 5.2, t: 0.5 }, { x: cx - w * 0.3, y: ty + 2.6, t: 0.4 },
        { x: L + 1.3, y: ty + 5, t: 0.3 }, { x: L + 1.2, y: cy + 4, t: 0.2 }
      ];
      return {
        atras: <path d={ct(atras)} fill={escuro} />,
        frente: (
          <g>
            <path d={ct(frente)} fill={cor} />
            {crespa(tex) ? <Cachinhos pts={espalhar(cx, ty - 3, w * 0.33, 4, 5, sem)} r={rCacho(tex, 1.1)} cor={sombra} sem={sem} op={0.4} /> : <Fios d={[`M${cx - 4} ${r1(ty - 5)}q4 2 7 -1q3 -3 7 0`, `M${L + 1} ${r1(ty + 2)}q-1 4 0.5 8`]} cor={brilho} op={0.45} />}
          </g>
        )
      };
    }
    case 'crespo_curto': {
      // Alto e redondo em cima; as laterais rentes (o degradê), mais claras porque a pele aparece.
      const lados = calota(0.5, 0.8, { costeleta: 1, t: 0 });
      const fora = (g: number) => (g > 25 && g < 155 ? 0.5 + 4.6 * Math.sin(((g - 25) / 130) * Math.PI) ** 0.7 : 0.5) * dens;
      const alto = [...arco(H, 160, 20, 13, fora), { x: R - 3, y: ty - 0.5, t: 0.6 }, ...testa({ t: 0.6 }).slice(2, -2).reverse(), { x: L + 3, y: ty - 0.5, t: 0.6 }];
      return {
        frente: (
          <g>
            <path d={curva(lados)} fill={cor} opacity={0.55} />
            <path d={contorno(alto, 'crespo', { esc: 0.85, sem })} fill={cor} />
            <Cachinhos pts={espalhar(cx, ty - 5, w * 0.32, 3.6, 9, sem)} r={0.9} cor={sombra} sem={sem} />
          </g>
        )
      };
    }
    case 'cacheado': {
      // Cachos em volta da cabeça, caindo um pouco na testa e cobrindo o alto da orelha.
      const baixo = cy + (infancia ? 3 : 5) * dens;
      const atras = [H(182, 5 * dens), H(130, 6.5 * dens), H(90, 6.5 * dens), H(50, 6.5 * dens), H(-2, 5 * dens), { x: R + 4.5 * dens, y: baixo }, { x: cx, y: baixo + 1, t: 0 }, { x: L - 4.5 * dens, y: baixo }];
      const fora = perfil(3.6 * dens, 5.6 * dens);
      const frente = [{ x: L - 3.2 * dens, y: cy + 3 }, ...arco(H, 184, -4, 15, fora), { x: R + 3.2 * dens, y: cy + 3 }, ...testa({ costeleta: 2, baixa: 2.2, t: 0.75 }).reverse()];
      return {
        atras: <path d={contorno(atras, 'cacheado', { esc: 1.05, sem })} fill={escuro} />,
        frente: (
          <g>
            <path d={contorno(frente, tex === 'crespo' || tex === 'encaracolado' ? tex : 'cacheado', { esc: 0.95, sem })} fill={cor} />
            <Cachinhos pts={espalhar(cx, ty - 4, w * 0.36, 5, tex === 'encaracolado' ? 6 : 10, sem)} r={rCacho(tex, 1.4)} cor={sombra} sem={sem} />
          </g>
        )
      };
    }
    case 'black': {
      // O black: a coroa grande e redonda (crespo miúdo na borda), a linha da testa com cachinhos.
      // HOTFIX dos cabelos: a coroa cabe no retrato (o quadro começa em y = 8; com os cachinhos da borda, o black adulto
      // passava do alto e saía com o topo reto, cortado). O volume que não cabe para cima vai para os lados.
      const ccy = cy - (infancia ? 4 : 4.5);
      const ry = Math.min((hh / 2 + (infancia ? 5 : 8)) * dens ** 0.5, ccy - 10.2);
      const rx = (w / 2 + (infancia ? 7 : 10.5)) * dens ** 0.5 + (infancia ? 0 : 0.8);
      const massa = Array.from({ length: 18 }, (_, k) => { const a = (k / 18) * Math.PI * 2; return { x: cx + Math.cos(a) * rx, y: ccy + Math.sin(a) * ry * (Math.sin(a) > 0 ? 0.92 : 1), t: 1 }; });
      const cap = calota(1.2, 2.5, { costeleta: 1, t: 0.7 });
      return {
        atras: (
          <g>
            <path d={contorno(massa, 'crespo', { esc: 1.1, sem })} fill={cor} />
            <Cachinhos pts={espalhar(cx, ccy, rx * 0.88, ry * 0.85, 22, sem)} r={1.3} cor={sombra} sem={sem} op={0.45} />
          </g>
        ),
        frente: <path d={contorno(cap, 'crespo', { esc: 0.8, sem })} fill={cor} />
      };
    }
    case 'locs':
    case 'trancas': {
      // HOTFIX dos cabelos — tranças soltas (box braids) e locs. Antes: uma tampa lisa no alto e seis cordões que
      // nasciam na altura da orelha, os de fora no AR (a até 1,25 × a meia-largura da cabeça) e abrindo em leque — a
      // trança parecia pendurada ao lado da cabeça, sem raiz. Agora a regra é física: TODO cordão nasce dentro de uma
      // área já pintada de cabelo e cai pela gravidade.
      //   · no alto, os próprios cordões saem da linha do cabelo e vão para trás pela cabeça (as repartições entre eles
      //     mostram o couro): é o que liga a testa ao comprimento;
      //   · atrás, uma massa (o volume de todos os cordões de trás) desce da cabeça até o fim, e os cordões visíveis dos
      //     lados nascem NA borda do crânio (debaixo da calota) e descem quase retos, rentes à cabeça;
      //   · na frente, as mechas que caem ao lado do rosto nascem na têmpora, dentro da calota.
      // A idade muda o comprimento (criança: até o queixo), a densidade (idoso: menos cordões, mais finos) e a cor.
      const tipo = estilo === 'locs' ? 'loc' : 'tranca';
      const fim = cy + (infancia ? 16 : tipo === 'tranca' ? 34 : 30) * (idoso ? 0.86 : 1);
      const larg = (tipo === 'loc' ? 3.2 : 2.3) * (idoso ? 0.88 : 1) * (infancia ? 0.9 : 1);
      const marca = misturar(cor, '#000000', 0.45);
      const couro = p.pele ? misturar(p.pele, cor, 0.55) : sombra;
      const nLado = Math.max(3, Math.round((tipo === 'tranca' ? 6 : 4) * dens));
      // Atrás: a massa e os cordões dos lados.
      const abre = (tipo === 'tranca' ? 3.2 : 3.8) * dens;
      const massa: Pt[] = [
        H(178, 1.6), H(140, 2), H(90, 2), H(40, 2), H(2, 1.6),
        { x: R + abre, y: cy + 6 }, { x: R + abre + 0.6, y: fim - 6 }, { x: R + abre - 0.4, y: fim - 1.5 }, { x: cx + w * 0.22, y: fim }, { x: cx - w * 0.22, y: fim },
        { x: L - abre + 0.4, y: fim - 1.5 }, { x: L - abre - 0.6, y: fim - 6 }, { x: L - abre, y: cy + 6 }
      ];
      const lados: ReactElement[] = [];
      for (const l of [-1, 1]) for (let j = 0; j < nLado; j++) {
        const f = j / (nLado - 1); // 0 = o mais de dentro (atrás do pescoço), 1 = o mais de fora
        const g = l < 0 ? 178 - f * 52 : 2 + f * 52; // a raiz: do lado da cabeça (178°/2°) até perto do alto (126°/54°)
        const raiz = H(g, -0.6);
        const xFim = cx + l * (w * 0.2 + f * (w / 2 - w * 0.2 + abre - 0.4));
        const yFim = fim - ((j * 7 + (l > 0 ? 3 : 0)) % 4) * 1.1;
        // A curva encosta na cabeça (o controle fica para fora, na altura da orelha) e depois cai reta.
        const qx = cx + l * (w / 2 + 0.6 + f * (abre - 0.4));
        lados.push(<Cordao key={`${l}${j}`} k={j} tipo={tipo} x0={raiz.x} y0={raiz.y} qx={qx} qy={cy + 2} x1={xFim} y1={yFim} larg={larg} cor={(j + (l > 0 ? 1 : 0)) % 2 ? escuro : cor} marca={marca} />);
      }
      // No alto: a calota (o couro coberto) e os cordões que saem da testa e passam por cima da cabeça.
      const cap = calota(1.1, 1.5, { costeleta: 0.5, t: 0 });
      const linhaTesta = testa({ t: 0 });
      const nTopo = tipo === 'tranca' ? (infancia ? 5 : 6) : (infancia ? 4 : 5);
      const topoCordoes: ReactElement[] = [];
      const reparticoes: string[] = [];
      // A risca no meio: cada cordão sai da linha do cabelo e vai para o lado e para trás, terminando na borda do crânio
      // — exatamente onde nascem os cordões que descem pelos lados. É essa continuidade que liga o alto ao comprimento.
      const fimNoCranio = (u: number) => H(u < 0 ? 96 + (-u / 0.5) * 66 : 84 - (u / 0.5) * 66, -0.4);
      for (let j = 0; j < nTopo; j++) {
        const u = (j + 0.5) / nTopo - 0.5; // −0,5 … 0,5, da esquerda para a direita
        // A raiz na linha do cabelo (a linha herdada: reta, em bico, alta; recua com a calvície).
        const base = pontoNaLinha(linhaTesta, cx + u * w * 0.8);
        const fimC = fimNoCranio(u);
        const q = { x: base.x + (fimC.x - base.x) * 0.15, y: Math.min(base.y, fimC.y) - 4.2 + Math.abs(u) * 4 };
        topoCordoes.push(<Cordao key={j} k={j} tipo={tipo} x0={base.x} y0={base.y - 0.4} qx={q.x} qy={q.y} x1={fimC.x} y1={fimC.y} larg={Math.min(larg, (w * 0.8) / nTopo) * 0.98} cor={j % 2 ? cor : misturar(cor, '#000000', 0.08)} marca={marca} ponta={0.95} />);
        if (j > 0) {
          const ub = j / nTopo - 0.5;
          const b2 = pontoNaLinha(linhaTesta, cx + ub * w * 0.8);
          const f2 = fimNoCranio(ub);
          reparticoes.push(`M${r1(b2.x)} ${r1(b2.y - 0.2)}Q${r1(b2.x + (f2.x - b2.x) * 0.15)} ${r1(Math.min(b2.y, f2.y) - 4.2 + Math.abs(ub) * 4)} ${r1(f2.x)} ${r1(f2.y)}`);
        }
      }
      // As mechas da frente: nascem na têmpora (dentro da calota) e caem ao lado do rosto, por cima da orelha.
      const nFrente = tipo === 'tranca' ? 2 : 1;
      const frente: ReactElement[] = [];
      for (const l of [-1, 1]) for (let j = 0; j < nFrente; j++) {
        const raiz = H(l < 0 ? 166 + j * 8 : 14 - j * 8, -1.2);
        frente.push(<Cordao key={`${l}${j}`} k={j + 3} tipo={tipo} x0={raiz.x} y0={raiz.y} qx={cx + l * (w / 2 + 0.4 + j * 0.6)} qy={cy + 3} x1={cx + l * (w / 2 + 1.2 + j * 1.9)} y1={fim - 2.5 - j * 2} larg={larg} cor={cor} marca={marca} />);
      }
      return {
        atras: (
          <g>
            <path d={contorno(massa, 'crespo', { esc: 0.7, sem })} fill={sombra} />
            {lados}
          </g>
        ),
        frente: (
          <g>
            <path d={curva(cap)} fill={couro} />
            <path d={reparticoes.join('')} stroke={misturar(couro, '#000000', 0.25)} strokeWidth={0.5} fill="none" opacity={0.6} />
            {topoCordoes}
            {frente}
          </g>
        )
      };
    }
    case 'longo_liso':
    case 'longo_ondulado':
    case 'cacheado_longo': {
      // Longos: o volume de trás até o peito e, na frente, UMA peça — o topo, a testa (risca no meio ou de lado) e as
      // mechas que descem ao lado do rosto, cobrindo a orelha e caindo na frente dos ombros.
      const cach = estilo === 'cacheado_longo';
      const fim = cy + (infancia ? 17 : cach ? 26 : 34) * (idoso ? 0.85 : 1);
      const abre = (cach ? 9 : 4.5) * dens; // quanto o cabelo abre embaixo
      const lado = estilo === 'longo_ondulado' ? 3.5 : 0; // a risca de lado
      const t = tex === 'liso' ? 0 : 1;
      const atras: Pt[] = [
        H(176, 2.6 * dens), H(130, 3.2 * dens), H(90, 3.2 * dens), H(50, 3.2 * dens), H(4, 2.6 * dens),
        { x: R + abre * 0.7, y: cy + 12 }, { x: R + abre, y: fim - 4 }, { x: R + abre * 0.8, y: fim + 1, t }, { x: cx + 6, y: fim + 2.5, t }, { x: cx - 6, y: fim + 2.5, t },
        { x: L - abre * 0.8, y: fim + 1, t }, { x: L - abre, y: fim - 4 }, { x: L - abre * 0.7, y: cy + 12 }
      ];
      const fora = perfil((cach ? 4 : 2.2) * dens, (cach ? 5.2 : 3) * dens);
      const mecha = (l: 1 | -1): Pt[] => {
        const x0 = l > 0 ? R : L;
        return [
          { x: x0 - l * 1.4, y: ty + 4, t: 0.15 }, { x: x0 - l * 1.9, y: cy - 1, t: 0.15 }, { x: x0 - l * 1.6, y: cy + 9, t: 0.2 },
          { x: x0 - l * 0.6, y: cy + 18, t: 0.3 }, { x: x0 + l * 0.6, y: fim - 2, t: 0.6 }, { x: x0 + l * abre * 0.45, y: fim + 0.5, t: 1 },
          { x: x0 + l * abre * 0.75, y: fim - 5, t: 1 }, { x: x0 + l * (abre * 0.5 + 1.4), y: cy + 8 }, { x: x0 + l * (cach ? 4 : 2.6) * dens, y: cy - 2 }
        ];
      };
      const meio: Pt[] = cach
        ? testa({ baixa: 2, t: 0.75 }).slice(2, -2)
        : [{ x: cx - w * 0.3 + lado, y: ty + 3.2, t: 0.1 }, { x: cx - 1.2 + lado, y: ty - 0.8, t: 0 }, { x: cx + lado, y: ty - 1.6, t: 0 }, { x: cx + 1.2 + lado, y: ty - 0.8, t: 0 }, { x: cx + w * 0.3 + lado, y: ty + 3.2 + lado * 0.8, t: 0.1 }];
      // Ordem: mecha esquerda (de baixo para cima pelo lado do rosto), a testa, a mecha direita (descendo), por fora, o alto.
      const esq = mecha(-1), dir = mecha(1);
      const frente: Pt[] = [...esq.slice(0, 6).reverse().slice(0, 6), ...meio, ...dir.slice(0, 6), ...dir.slice(6), ...arco(H, 2, 178, 11, fora), ...esq.slice(6).reverse()];
      // Começo e fim da sequência: esq[5]→…→esq[0] (subindo), meio, dir[0]→dir[5] (descendo), dir[6..8] (subindo por fora), o alto, esq[8..6] (descendo por fora).
      const fioX = cx + lado;
      return {
        atras: <path d={contorno(atras, tex, { esc: cach ? 1.3 : 1, sem })} fill={escuro} />,
        frente: (
          <g>
            <path d={contorno(frente, tex, { esc: cach ? 1.15 : 1, sem })} fill={cor} />
            {/* O brilho em fios retos é do liso e do ondulado; com cachos, a massa mostra cachinhos (HOTFIX dos cabelos). */}
            {!cach && !crespa(tex) && <Fios d={[`M${r1(fioX - 1)} ${r1(ty - 2)}Q${r1(L + 3)} ${r1(ty - 2)} ${r1(L - 1)} ${r1(cy + 6)}`, `M${r1(fioX + 1)} ${r1(ty - 3)}Q${r1(R - 2)} ${r1(ty - 3)} ${r1(R + 1)} ${r1(cy + 4)}`, `M${r1(L - 1.5)} ${r1(cy + 10)}L${r1(L - 1)} ${r1(fim - 4)}`]} cor={brilho} op={0.42} />}
            {!cach && !crespa(tex) && <path d={`M${r1(fioX)} ${r1(ty - 1.4)}L${r1(fioX - lado * 0.3)} ${r1(cy - hh * 0.46)}`} stroke={sombra} strokeWidth={0.6} opacity={0.55} />}
            {(cach || crespa(tex)) && <Cachinhos pts={[...espalhar(cx, ty - 4, w * 0.33, 4.5, 6, sem), ...espalhar(L - 1, cy + 12, 2.2, 8, 3, sem + 5), ...espalhar(R + 1, cy + 12, 2.2, 8, 3, sem + 9)]} r={rCacho(tex, 1.4)} cor={sombra} sem={sem} op={0.3} />}
          </g>
        )
      };
    }
    case 'chanel': {
      // O chanel: corte na altura do queixo, a franja reta (a borda com textura fina), as pontas curvando para dentro.
      const corte = cy + hh * 0.4;
      const franja = ty + 6.2;
      const vol = 2.8 * dens;
      const frente: Pt[] = [
        { x: L + 2, y: corte - 1.2, t: 0.6 }, { x: L + 1.6, y: cy + 6, t: 0 }, { x: L + 1.7, y: franja + 1.5, t: 0 }, { x: L + 3, y: franja, t: 0.35 },
        { x: cx - w * 0.15, y: franja + 0.9, t: 0.35 }, { x: cx + w * 0.15, y: franja + 0.9, t: 0.35 }, { x: R - 3, y: franja, t: 0.35 },
        { x: R - 1.7, y: franja + 1.5, t: 0 }, { x: R - 1.6, y: cy + 6, t: 0 }, { x: R - 2, y: corte - 1.2, t: 0.6 }, { x: R + vol * 0.6, y: corte + 0.4, t: 0.6 },
        { x: R + vol + 0.6, y: corte - 4 }, ...arco(H, 0, 180, 11, () => vol), { x: L - vol - 0.6, y: corte - 4 }, { x: L - vol * 0.6, y: corte + 0.4, t: 0.6 }
      ];
      return {
        atras: (() => { const pts: Pt[] = [H(176, vol, 0), H(90, vol + 0.5, 0), H(4, vol, 0), { x: R + vol + 0.8, y: corte - 3 }, { x: R + 1, y: corte + 1 }, { x: cx, y: corte + 1.5 }, { x: L - 1, y: corte + 1 }, { x: L - vol - 0.8, y: corte - 3 }]; return <path d={crespa(tex) ? contorno(pts, tex, { esc: 0.7, sem }) : curva(pts)} fill={escuro} />; })(),
        frente: (
          <g>
            <path d={contorno(frente, tex === 'liso' ? 'liso' : tex, { esc: 0.7, sem })} fill={cor} />
            {crespa(tex)
              ? <Cachinhos pts={espalhar(cx, ty - 4, w * 0.32, 3.5, 5, sem)} r={rCacho(tex, 1.2)} cor={sombra} sem={sem} op={0.35} />
              : <Fios d={[`M${r1(cx - w * 0.36)} ${r1(ty - 4)}Q${cx} ${r1(ty - 9)} ${r1(cx + w * 0.36)} ${r1(ty - 4)}`, `M${r1(L - 0.5)} ${r1(cy)}L${r1(L)} ${r1(corte - 3)}`]} cor={brilho} op={0.45} />}
          </g>
        )
      };
    }
    case 'pixie': {
      // Curtinho: nuca e laterais rentes; a franja longa varrida de lado até a sobrancelha.
      const fora = perfil(1 * dens, 2.6 * dens);
      const frente: Pt[] = [
        ...arco(H, 186, -6, 15, fora), { x: R - 0.9, y: cy + 1, t: 0 }, { x: R - 1.6, y: ty + 3.5, t: 0.2 },
        { x: cx + w * 0.15, y: ty + 2, t: 0.4 }, { x: cx - w * 0.12, y: ty + 5.5, t: 0.5 }, { x: L + 3.2, y: ty + 8.4, t: 0.5 }, { x: L + 1.2, y: ty + 6.5, t: 0.2 }, { x: L + 0.9, y: cy + 1, t: 0 }
      ];
      return {
        frente: (
          <g>
            <path d={ct(frente, 0.7)} fill={cor} />
            {crespa(tex) ? <Cachinhos pts={espalhar(cx, ty - 3, w * 0.3, 3.5, 5, sem)} r={rCacho(tex, 1.1)} cor={sombra} sem={sem} op={0.4} /> : <Fios d={[`M${r1(R - 3)} ${r1(ty - 3)}Q${cx} ${r1(ty - 2)} ${r1(L + 4)} ${r1(ty + 6.5)}`, `M${r1(R - 6)} ${r1(ty - 7)}Q${cx - 3} ${r1(ty - 4)} ${r1(L + 2)} ${r1(ty + 2)}`]} cor={brilho} op={0.5} />}
          </g>
        )
      };
    }
    case 'rabo':
    case 'coque': {
      // Puxado para trás: a calota rente com os fios penteados para o rabo (ou o coque). O rabo e o coque têm a
      // textura da pessoa (o rabo cacheado é um volume de cachos; o coque crespo, um puff).
      const cap = calota(1, 1.6, { costeleta: 0.5, t: crespa(tex) ? 0.4 : 0 });
      const T = cy - hh * 0.4725;
      const elastico = misturar(cor, '#000000', 0.5);
      let atras: ReactElement;
      if (estilo === 'coque') {
        const r = (crespa(tex) ? 8.5 : 7) * dens;
        const bola = Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return { x: cx + Math.cos(a) * r, y: T - r * 0.55 + Math.sin(a) * r * 0.9, t: 1 }; });
        atras = (
          <g>
            <path d={contorno(bola, tex, { esc: 0.8, sem })} fill={cor} />
            {tex === 'liso' || tex === 'ondulado'
              ? <Fios d={[`M${r1(cx - r * 0.7)} ${r1(T - r * 0.6)}Q${cx} ${r1(T - r * 1.5)} ${r1(cx + r * 0.7)} ${r1(T - r * 0.5)}`, `M${r1(cx - r * 0.5)} ${r1(T - r * 0.1)}Q${cx} ${r1(T - r * 0.9)} ${r1(cx + r * 0.6)} ${r1(T)}`]} cor={escuro} op={0.6} />
              : <Cachinhos pts={espalhar(cx, T - r * 0.55, r * 0.7, r * 0.6, 6, sem)} r={1.2} cor={sombra} sem={sem} />}
          </g>
        );
      } else {
        const comp = (infancia ? 16 : 26) * (idoso ? 0.8 : 1);
        const larg = crespa(tex) ? 6 : 4.4;
        // O rabo sai da nuca, aparece por trás de um lado da cabeça e cai até o ombro.
        const rabo: Pt[] = [
          { x: R - 4, y: cy - 8, t: 0 }, { x: R + 2.5, y: cy - 6.5 }, { x: R + 4 + larg * 0.5, y: cy + 1 }, { x: R + 4 + larg * 0.6, y: cy + comp * 0.55 }, { x: R + 2.5, y: cy + comp },
          { x: R + 1 - larg * 0.2, y: cy + comp * 0.6 }, { x: R, y: cy + 4 }, { x: R - 4, y: cy - 2, t: 0 }
        ];
        atras = (
          <g>
            <path d={contorno(rabo, tex, { esc: 0.9, sem })} fill={escuro} />
            <rect x={R + 0.6} y={cy - 7.6} width={3.4} height={2.6} rx={1} fill={elastico} transform={`rotate(20 ${R + 2.3} ${cy - 6.3})`} />
          </g>
        );
      }
      return {
        atras,
        frente: (
          <g>
            <path d={tex === 'liso' || tex === 'ondulado' ? curva(cap) : contorno(cap, tex, { esc: 0.6, sem })} fill={cor} />
            {(estilo === 'coque' ? [-0.3, 0, 0.3] : [-0.25, 0.1, 0.38]).map((f, k) => (
              <path key={k} d={`M${r1(cx + f * w * 1.15)} ${r1(ty + 0.5)}Q${r1(cx + f * w * 0.7)} ${r1(T + 2)} ${r1(estilo === 'coque' ? cx + f * 4 : R - 1)} ${r1(estilo === 'coque' ? T - 0.4 : cy - hh * 0.2)}`} stroke={brilho} strokeWidth={0.6} fill="none" opacity={0.55} />
            ))}
          </g>
        )
      };
    }
    default: {
      const novo = cortes13();
      if (novo) return novo;
      const cap = calota(1.2, 2.4, { costeleta: 1 });
      return { frente: <path d={ct(cap)} fill={cor} /> };
    }
  }

  /**
   * VIDA 13 — os cortes novos, montados com as mesmas peças (o crânio, a linha da testa herdada, a textura da borda): o
   * degradê, o moicano, o undercut, o raspado de um lado, o mullet, o bob com franja reta, o repicado (shag), o longo
   * com franja, o meio preso, os dois coques e a maria-chiquinha. As laterais raspadas mostram a pele (a cor do cabelo
   * transparente); o que cai atrás vai na camada de trás.
   */
  function cortes13(): Desenho | null {
    const T = cy - hh * 0.4725;
    const lateraisRaspadas = (op = 0.42) => <path d={curva(calota(0.35, 0.55, { costeleta: 0.4, t: 0 }))} fill={cor} opacity={op} />;
    const brilhoTopo = (dx = 0) => crespa(tex)
      ? <Cachinhos pts={espalhar(cx + dx, ty - 4, w * 0.26, 3.2, 5, sem)} r={rCacho(tex, 1.05)} cor={sombra} sem={sem} op={0.4} />
      : <Fios d={[`M${r1(cx - w * 0.22 + dx)} ${r1(ty)}q2 -5 6 -7.5`, `M${r1(cx - 1 + dx)} ${r1(ty - 0.5)}q3 -5 7.5 -6.5`]} cor={brilho} op={0.55} />;
    // Os longos com variações (a franja, o comprimento, as camadas): a mesma montagem dos longos de sempre.
    const longo = (o: { fim: number; abre: number; franja: 'reta' | 'cortina' | 'puxado'; camadas?: boolean }): { atras: ReactElement; frente: ReactElement } => {
      const t = tex === 'liso' ? 0 : 1;
      const { fim } = o;
      const abre = o.abre * dens;
      const ombro = Math.min(cy + 12, fim - 6);
      const atras: Pt[] = [
        H(176, 2.6 * dens), H(130, 3.2 * dens), H(90, 3.2 * dens), H(50, 3.2 * dens), H(4, 2.6 * dens),
        { x: R + abre * 0.7, y: ombro }, { x: R + abre, y: fim - 4 }, { x: R + abre * 0.8, y: fim + 1, t },
        ...(o.camadas ? [{ x: cx + w * 0.3, y: fim - 1.5, t: 1 }, { x: cx + w * 0.12, y: fim + 2, t: 1 }, { x: cx - w * 0.12, y: fim + 0.5, t: 1 }, { x: cx - w * 0.3, y: fim + 2, t: 1 }]
          : [{ x: cx + 6, y: fim + 2.5, t }, { x: cx - 6, y: fim + 2.5, t }]),
        { x: L - abre * 0.8, y: fim + 1, t }, { x: L - abre, y: fim - 4 }, { x: L - abre * 0.7, y: ombro }
      ];
      const fora = perfil((o.camadas ? 3 : 2.2) * dens, (o.camadas ? 3.8 : 3) * dens);
      const mecha = (l: 1 | -1): Pt[] => {
        const x0 = l > 0 ? R : L;
        const meioY = (cy + fim) / 2;
        return [
          { x: x0 - l * 1.4, y: ty + 4, t: 0.15 }, { x: x0 - l * 1.9, y: cy - 1, t: 0.15 }, { x: x0 - l * 1.6, y: Math.min(cy + 9, meioY), t: 0.2 },
          { x: x0 - l * 0.6, y: Math.min(cy + 18, fim - 4), t: 0.3 }, { x: x0 + l * 0.6, y: fim - 2, t: 0.6 }, { x: x0 + l * abre * 0.45, y: fim + 0.5, t: 1 },
          ...(o.camadas ? [{ x: x0 + l * abre * 0.95, y: fim - 6, t: 1 }, { x: x0 + l * abre * 0.6, y: meioY, t: 1 }, { x: x0 + l * (abre * 0.85 + 1), y: meioY - 4, t: 1 }] : [{ x: x0 + l * abre * 0.75, y: fim - 5, t: 1 }, { x: x0 + l * (abre * 0.5 + 1.4), y: cy + 8 }]),
          { x: x0 + l * 2.6 * dens, y: cy - 2 }
        ];
      };
      const meio: Pt[] = o.franja === 'reta'
        ? [{ x: L + 2.2, y: ty + 7.4, t: 0.3 }, { x: cx - w * 0.2, y: ty + 7.8, t: 0.3 }, { x: cx, y: ty + 7.9, t: 0.3 }, { x: cx + w * 0.2, y: ty + 7.8, t: 0.3 }, { x: R - 2.2, y: ty + 7.4, t: 0.3 }]
        : o.franja === 'cortina'
          ? [{ x: L + 2.6, y: ty + 7, t: 0.3 }, { x: cx - w * 0.2, y: ty + 4.2, t: 0.3 }, { x: cx - 1, y: ty + 0.6, t: 0.1 }, { x: cx, y: ty - 0.4, t: 0 }, { x: cx + 1, y: ty + 0.6, t: 0.1 }, { x: cx + w * 0.2, y: ty + 4.2, t: 0.3 }, { x: R - 2.6, y: ty + 7, t: 0.3 }]
          : testa({ t: crespa(tex) ? 0.5 : 0.1 }).slice(2, -2);
      const esq = mecha(-1), dir = mecha(1);
      const frente: Pt[] = [...esq.slice(0, 6).reverse(), ...meio, ...dir.slice(0, 6), ...dir.slice(6), ...arco(H, 2, 178, 11, fora), ...esq.slice(6).reverse()];
      return {
        atras: <path d={contorno(atras, tex, { esc: o.camadas ? 1.2 : 1, sem })} fill={escuro} />,
        frente: (
          <g>
            <path d={contorno(frente, tex, { esc: o.camadas ? 1.15 : 1, sem })} fill={cor} />
            {crespa(tex)
              ? <Cachinhos pts={[...espalhar(cx, ty - 4, w * 0.33, 4.5, 6, sem), ...espalhar(L - 1, cy + 10, 2.2, 7, 3, sem + 5), ...espalhar(R + 1, cy + 10, 2.2, 7, 3, sem + 9)]} r={rCacho(tex, 1.3)} cor={sombra} sem={sem} op={0.3} />
              : <Fios d={[`M${r1(cx - 1)} ${r1(ty - 2)}Q${r1(L + 3)} ${r1(ty - 2)} ${r1(L - 1)} ${r1(cy + 6)}`, `M${r1(cx + 1)} ${r1(ty - 3)}Q${r1(R - 2)} ${r1(ty - 3)} ${r1(R + 1)} ${r1(cy + 4)}`, ...(o.camadas ? [`M${r1(L - 1.5)} ${r1(cy + 8)}l-1 4`, `M${r1(R + 1.5)} ${r1(cy + 8)}l1 4`] : [`M${r1(L - 1.5)} ${r1(cy + 10)}L${r1(L - 1)} ${r1(fim - 4)}`])]} cor={brilho} op={0.42} />}
            {o.franja === 'reta' && !crespa(tex) && <Fios d={[-0.25, -0.08, 0.08, 0.25].map(f => `M${r1(cx + f * w)} ${r1(ty - 1)}L${r1(cx + f * w * 1.05)} ${r1(ty + 7)}`)} cor={sombra} op={0.35} w={0.45} />}
          </g>
        )
      };
    };
    const coquinho = (x: number, y: number, r: number) => {
      const bola = Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return { x: x + Math.cos(a) * r, y: y + Math.sin(a) * r * 0.92, t: 1 }; });
      return (
        <g key={`${r1(x)}`}>
          <path d={contorno(bola, tex, { esc: 0.7, sem })} fill={cor} />
          {crespa(tex) ? <Cachinhos pts={espalhar(x, y, r * 0.6, r * 0.55, 4, sem)} r={1} cor={sombra} sem={sem} /> : <Fios d={[`M${r1(x - r * 0.6)} ${r1(y - r * 0.2)}Q${r1(x)} ${r1(y - r * 1.1)} ${r1(x + r * 0.6)} ${r1(y)}`]} cor={escuro} op={0.6} />}
        </g>
      );
    };
    const puxado = (risca?: boolean) => (
      <g>
        <path d={tex === 'liso' || tex === 'ondulado' ? curva(calota(1, 1.6, { costeleta: 0.5, t: 0 })) : contorno(calota(1, 1.6, { costeleta: 0.5, t: 0.4 }), tex, { esc: 0.6, sem })} fill={cor} />
        {risca ? <path d={`M${cx} ${r1(ty - 0.6)}Q${r1(cx - 0.3)} ${r1(T + 4)} ${cx} ${r1(T + 0.4)}`} stroke={sombra} strokeWidth={0.6} fill="none" opacity={0.6} />
          : [-0.3, 0, 0.3].map((f, k) => <path key={k} d={`M${r1(cx + f * w * 1.15)} ${r1(ty + 0.5)}Q${r1(cx + f * w * 0.7)} ${r1(T + 2)} ${r1(cx + f * 4)} ${r1(T - 0.4)}`} stroke={brilho} strokeWidth={0.6} fill="none" opacity={0.55} />)}
      </g>
    );
    switch (estilo) {
      case 'degrade': {
        // Degradê: as laterais batidas (a pele aparece embaixo, o cabelo escurece subindo) e o topo curto, texturizado.
        const meioLado = calota(0.6, 1.1, { costeleta: -1.5, t: 0, ate: 14 });
        const fora = (g: number) => (g > 26 && g < 154 ? 0.6 + 2.6 * Math.sin(((g - 26) / 128) * Math.PI) ** 0.8 : 0.6) * dens;
        const alto = [...arco(H, 160, 20, 13, fora), { x: R - 3, y: ty - 0.3, t: 0.3 }, ...testa({ t: crespa(tex) ? 0.6 : 0.25 }).slice(2, -2).reverse(), { x: L + 3, y: ty - 0.3, t: 0.3 }];
        return {
          frente: (
            <g>
              {lateraisRaspadas(0.3)}
              <path d={curva(meioLado)} fill={cor} opacity={0.4} />
              <path d={contorno(alto, tex, { esc: 0.75, sem })} fill={cor} />
              {brilhoTopo()}
            </g>
          )
        };
      }
      case 'moicano': {
        // Moicano: as laterais raspadas e uma crista no meio, do alto da testa até a nuca, alta e espetada (crespa: arredondada).
        const m = w * 0.15;
        const alt = (crespa(tex) ? 6 : 8) * dens;
        const crista: Pt[] = [
          { x: cx - m, y: ty + 0.6, t: 0 }, { x: cx - m * 1.15, y: T - 1.5, t: 0.4 }, { x: cx - m * 0.8, y: T - alt * 0.8, t: 1 }, { x: cx - m * 0.35, y: T - alt * 0.55, t: 1 },
          { x: cx, y: T - alt, t: 1 }, { x: cx + m * 0.35, y: T - alt * 0.55, t: 1 }, { x: cx + m * 0.8, y: T - alt * 0.8, t: 1 }, { x: cx + m * 1.15, y: T - 1.5, t: 0.4 }, { x: cx + m, y: ty + 0.6, t: 0 }
        ];
        const pontas = `M${r1(cx - m)} ${r1(ty + 0.6)}L${r1(cx - m * 1.15)} ${r1(T - 1.5)}L${r1(cx - m * 0.8)} ${r1(T - alt * 0.9)}L${r1(cx - m * 0.35)} ${r1(T - alt * 0.5)}L${cx} ${r1(T - alt * 1.05)}L${r1(cx + m * 0.35)} ${r1(T - alt * 0.5)}L${r1(cx + m * 0.8)} ${r1(T - alt * 0.9)}L${r1(cx + m * 1.15)} ${r1(T - 1.5)}L${r1(cx + m)} ${r1(ty + 0.6)}Z`;
        return {
          frente: (
            <g>
              {lateraisRaspadas(0.32)}
              <path d={crespa(tex) ? contorno(crista, tex, { esc: 0.8, sem }) : pontas} fill={cor} strokeLinejoin="round" />
              {!crespa(tex) && <Fios d={[`M${r1(cx - m * 0.5)} ${r1(ty)}L${r1(cx - m * 0.7)} ${r1(T - alt * 0.6)}`, `M${r1(cx + m * 0.4)} ${r1(ty)}L${r1(cx + m * 0.6)} ${r1(T - alt * 0.6)}`]} cor={brilho} op={0.55} />}
            </g>
          )
        };
      }
      case 'undercut': {
        // Undercut: os lados raspados e o topo comprido, penteado para trás e para um lado (cai um pouco na testa).
        const fora = (g: number) => (g > 18 && g < 162 ? 0.6 + 4.2 * Math.sin(((g - 18) / 144) * Math.PI) ** 0.9 : 0.6) * dens;
        const topo: Pt[] = [
          ...arco(H, 162, 18, 15, fora), { x: R - 2.2, y: ty - 2.2, t: 0.2 }, { x: cx + w * 0.18, y: ty + 0.8, t: 0.3 }, { x: cx - w * 0.12, y: ty + 3.4, t: 0.3 },
          { x: L + 3.6, y: ty + 4.6, t: 0.3 }, { x: L + 2.4, y: ty + 1, t: 0.2 }
        ];
        return {
          frente: (
            <g>
              {lateraisRaspadas(0.36)}
              <path d={contorno(topo, tex, { esc: 0.8, sem })} fill={cor} />
              {crespa(tex) ? brilhoTopo() : <Fios d={[`M${r1(R - 3)} ${r1(ty - 2)}Q${r1(cx)} ${r1(T - 2)} ${r1(L + 4)} ${r1(ty + 3)}`, `M${r1(R - 5)} ${r1(ty - 4.5)}Q${r1(cx - 2)} ${r1(T - 3)} ${r1(L + 3)} ${r1(ty - 1)}`]} cor={brilho} op={0.55} />}
            </g>
          )
        };
      }
      case 'raspado_lado': {
        // Raspado de um lado (o lado de lá: a orelha furada aparece); do outro, o comprimento varrido por cima até o queixo.
        const fim = cy + (infancia ? 10 : 16) * (idoso ? 0.85 : 1);
        const vol = 3 * dens;
        const frente: Pt[] = [
          { x: R - 2.4, y: ty - 3.5, t: 0 }, ...arco(H, 50, 178, 12, g => vol * (0.5 + 0.5 * Math.sin((g * Math.PI) / 180))), { x: L - vol, y: cy + 4 },
          { x: L - vol * 0.9, y: fim - 2, t: 0.6 }, { x: L + 0.6, y: fim, t: 0.7 }, { x: L + 1.7, y: cy + 6, t: 0 }, { x: L + 1.6, y: ty + 5, t: 0.2 },
          { x: cx - w * 0.12, y: ty + 2.2, t: 0.3 }, { x: cx + w * 0.16, y: ty - 0.8, t: 0.2 }
        ];
        const atras: Pt[] = [H(178, vol * 0.8), H(140, vol), { x: L - vol - 0.6, y: fim - 3 }, { x: L + 1, y: fim + 1 }, { x: cx - 2, y: cy + 6 }];
        return {
          atras: <path d={contorno(atras, tex, { esc: 0.9, sem })} fill={escuro} />,
          frente: (
            <g>
              {lateraisRaspadas(0.36)}
              <path d={contorno(frente, tex, { esc: 0.9, sem })} fill={cor} />
              {crespa(tex) ? <Cachinhos pts={espalhar(cx - w * 0.15, ty - 3, w * 0.24, 4, 6, sem)} r={rCacho(tex, 1.1)} cor={sombra} sem={sem} op={0.4} />
                : <Fios d={[`M${r1(cx + w * 0.12)} ${r1(ty - 2)}Q${r1(cx - w * 0.2)} ${r1(ty - 4)} ${r1(L - 1)} ${r1(cy + 6)}`, `M${r1(cx)} ${r1(T + 1)}Q${r1(L)} ${r1(ty - 6)} ${r1(L - 2)} ${r1(fim - 4)}`]} cor={brilho} op={0.5} />}
            </g>
          )
        };
      }
      case 'mullet': {
        // Mullet: curto em cima e dos lados, comprido atrás (aparece dos dois lados do pescoço até o ombro).
        const cap = calota(1.2, crespa(tex) ? 3 : 2.6, { costeleta: 1.5, t: crespa(tex) ? 0.6 : 0.2 });
        const fim = cy + (infancia ? 16 : 26) * (idoso ? 0.85 : 1);
        const t = tex === 'liso' ? 0.3 : 1;
        const atras: Pt[] = [
          H(192, 2.4 * dens), H(150, 3 * dens), H(90, 3 * dens), H(30, 3 * dens), H(-12, 2.4 * dens),
          { x: R + 2.8 * dens, y: cy + 13 }, { x: R + 3.6 * dens, y: fim - 2, t }, { x: R - 1.5, y: fim, t }, { x: cx + 3, y: cy + 18 }, { x: cx - 3, y: cy + 18 },
          { x: L + 1.5, y: fim, t }, { x: L - 3.6 * dens, y: fim - 2, t }, { x: L - 2.8 * dens, y: cy + 13 }
        ];
        return {
          atras: <path d={contorno(atras, tex, { esc: 1, sem })} fill={escuro} />,
          frente: <g><path d={ct(cap, 0.8)} fill={cor} />{brilhoTopo()}</g>
        };
      }
      case 'bob_franja': {
        // Bob com franja reta: o corte arredondado na altura da boca, as pontas para dentro, e uma franja reta e cheia,
        // na linha da sobrancelha, de têmpora a têmpora (o chanel tem a franja curta e o corte reto no queixo).
        const corte = cy + hh * 0.3;
        const vol = 3.6 * dens;
        const franja = ty + 7.6;
        const frente: Pt[] = [
          { x: L + 1.2, y: corte - 2.2, t: 0.4 }, { x: L + 1.5, y: cy + 3, t: 0 }, { x: L + 1.8, y: franja, t: 0.2 }, { x: cx - w * 0.2, y: franja + 0.4, t: 0.2 }, { x: cx, y: franja + 0.5, t: 0.2 },
          { x: cx + w * 0.2, y: franja + 0.4, t: 0.2 }, { x: R - 1.8, y: franja, t: 0.2 }, { x: R - 1.5, y: cy + 3, t: 0 }, { x: R - 1.2, y: corte - 2.2, t: 0.4 },
          { x: R + vol * 0.4, y: corte + 0.6, t: 0.5 }, { x: R + vol + 0.4, y: corte - 5 }, ...arco(H, 0, 180, 11, () => vol), { x: L - vol - 0.4, y: corte - 5 }, { x: L - vol * 0.4, y: corte + 0.6, t: 0.5 }
        ];
        const atras: Pt[] = [H(176, vol, 0), H(90, vol + 0.5, 0), H(4, vol, 0), { x: R + vol + 0.6, y: corte - 3 }, { x: R, y: corte + 1.5 }, { x: cx, y: corte + 2 }, { x: L, y: corte + 1.5 }, { x: L - vol - 0.6, y: corte - 3 }];
        return {
          atras: <path d={crespa(tex) ? contorno(atras, tex, { esc: 0.7, sem }) : curva(atras)} fill={escuro} />,
          frente: (
            <g>
              <path d={contorno(frente, tex, { esc: 0.65, sem })} fill={cor} />
              {crespa(tex) ? <Cachinhos pts={espalhar(cx, ty - 3, w * 0.34, 4, 6, sem)} r={rCacho(tex, 1.15)} cor={sombra} sem={sem} op={0.35} />
                : <Fios d={[...[-0.28, -0.1, 0.1, 0.28].map(f => `M${r1(cx + f * w)} ${r1(ty)}L${r1(cx + f * w * 1.04)} ${r1(franja - 0.6)}`), `M${r1(L - 1)} ${r1(cy + 2)}Q${r1(L - 2)} ${r1(corte - 4)} ${r1(L + 1)} ${r1(corte - 1)}`]} cor={sombra} op={0.35} w={0.45} />}
            </g>
          )
        };
      }
      case 'shag': return longo({ fim: cy + (infancia ? 13 : 21) * (idoso ? 0.85 : 1), abre: 6.5, franja: 'cortina', camadas: true });
      case 'longo_franja': return longo({ fim: cy + (infancia ? 17 : 32) * (idoso ? 0.85 : 1), abre: 4.5, franja: 'reta' });
      case 'meio_preso': {
        // Meio preso: o comprimento solto embaixo e a parte de cima puxada para trás, presa num coquinho no alto da cabeça.
        const l = longo({ fim: cy + (infancia ? 16 : 30) * (idoso ? 0.85 : 1), abre: 4, franja: 'puxado' });
        return { atras: <g>{l.atras}{coquinho(cx, T - 1.5 * dens, (crespa(tex) ? 4.6 : 3.8) * dens)}</g>, frente: <g>{l.frente}<path d={`M${r1(cx - w * 0.36)} ${r1(cy - hh * 0.3)}Q${cx} ${r1(T - 0.5)} ${r1(cx + w * 0.36)} ${r1(cy - hh * 0.3)}`} stroke={sombra} strokeWidth={0.6} fill="none" opacity={0.5} /></g> };
      }
      case 'dois_coques': {
        // Dois coques no alto, um de cada lado (a risca no meio).
        const r = (crespa(tex) ? 5.6 : 4.6) * dens;
        const a = H(132, r * 0.35), b = H(48, r * 0.35);
        return { atras: <g>{coquinho(a.x, a.y, r)}{coquinho(b.x, b.y, r)}</g>, frente: puxado(true) };
      }
      case 'maria_chiquinha': {
        // Maria-chiquinha: a risca no meio e dois rabos baixos, presos atrás das orelhas, caindo na frente dos ombros.
        const comp = (infancia ? 15 : 22) * (idoso ? 0.8 : 1);
        const larg = crespa(tex) ? 5.6 : 4;
        const elastico = misturar(cor, '#000000', 0.5);
        const rabo = (l: 1 | -1) => {
          const x0 = l > 0 ? R : L;
          const pts: Pt[] = [
            { x: x0 - l * 2, y: cy + 1, t: 0 }, { x: x0 + l * 1.5, y: cy - 0.5 }, { x: x0 + l * (2.5 + larg * 0.5), y: cy + 5 }, { x: x0 + l * (2.8 + larg * 0.55), y: cy + comp * 0.6 },
            { x: x0 + l * 1.8, y: cy + comp, t: 1 }, { x: x0 + l * (1.2 - larg * 0.2), y: cy + comp * 0.6 }, { x: x0 + l * 0.6, y: cy + 6 }, { x: x0 - l * 2, y: cy + 4, t: 0 }
          ];
          return (
            <g key={l}>
              <path d={contorno(pts, tex, { esc: 0.9, sem: sem + (l > 0 ? 3 : 0) })} fill={escuro} />
              <rect x={x0 + l * 1.6 - 1.7} y={cy + 1.4} width={3.4} height={2.4} rx={1} fill={elastico} />
            </g>
          );
        };
        return { atras: <g>{rabo(-1)}{rabo(1)}</g>, frente: puxado(true) };
      }
      /* ---------------- VIDA 40 · item 4: os cortes novos, com as mesmas peças (crânio, linha da testa, textura) */
      case 'social': {
        // Social: curto, com corpo em cima e a risca de lado bem marcada.
        const cap = calota(0.9, crespa(tex) ? 2.4 : 2, { costeleta: 1.2, t: crespa(tex) ? 0.5 : 0.15 });
        const risca = cx - w * 0.22;
        return { frente: <g><path d={ct(cap, 0.7)} fill={cor} />{brilhoTopo(3)}<path d={`M${r1(risca)} ${r1(ty - 0.5)}Q${r1(risca - 0.4)} ${r1(ty - 5)} ${r1(risca + 1)} ${r1(T + 1)}`} stroke={sombra} strokeWidth={0.65} fill="none" opacity={0.6} /></g> };
      }
      case 'militar': {
        // Militar: os lados raspados e o topo rente, quase da mesma altura.
        const fora = (g: number) => (g > 30 && g < 150 ? 0.5 + 1.3 * Math.sin(((g - 30) / 120) * Math.PI) ** 0.8 : 0.5) * dens;
        const alto = [...arco(H, 156, 24, 13, fora), { x: R - 4, y: ty - 0.2, t: 0.2 }, ...testa({ t: 0.2 }).slice(2, -2).reverse(), { x: L + 4, y: ty - 0.2, t: 0.2 }];
        return { frente: <g>{lateraisRaspadas(0.28)}<path d={contorno(alto, tex, { esc: 0.55, sem })} fill={cor} /></g> };
      }
      case 'cesar': {
        // César: curto por igual, a franja curta e reta caindo na testa.
        const fora = perfil(1 * dens, 2.2 * dens);
        const frente: Pt[] = [...arco(H, 186, -6, 15, fora), { x: R - 1.4, y: ty + 3.6, t: 0.3 }, { x: cx + w * 0.18, y: ty + 3.9, t: 0.3 }, { x: cx, y: ty + 4, t: 0.3 }, { x: cx - w * 0.18, y: ty + 3.9, t: 0.3 }, { x: L + 1.4, y: ty + 3.6, t: 0.3 }];
        return { frente: <g><path d={ct(frente, 0.7)} fill={cor} />{!crespa(tex) && <Fios d={[-0.24, -0.08, 0.08, 0.24].map(f => `M${r1(cx + f * w)} ${r1(ty - 1.5)}L${r1(cx + f * w * 1.03)} ${r1(ty + 3.4)}`)} cor={sombra} op={0.35} w={0.45} />}</g> };
      }
      case 'raspado_risco': {
        // Raspado com um risco feito na navalha de um lado (a pele aparece no traço).
        const cap = calota(0.35, 0.6, { costeleta: 0.5, t: 0 });
        const risco = p.pele ?? misturar(cor, '#ffffff', 0.6);
        return { frente: <g><path d={curva(cap)} fill={cor} opacity={0.62} stroke={escuro} strokeWidth={0.45} strokeOpacity={0.5} /><path d={`M${r1(L + 2.6)} ${r1(ty + 1)}Q${r1(L + 4)} ${r1(ty - 4)} ${r1(cx - w * 0.18)} ${r1(T + 2)}`} stroke={risco} strokeWidth={0.75} fill="none" strokeLinecap="round" /></g> };
      }
      case 'degrade_risca': {
        // Degradê com a risca lateral riscada na navalha e o topo penteado para o lado.
        const meioLado = calota(0.6, 1.1, { costeleta: -1.5, t: 0, ate: 14 });
        const fora = (g: number) => (g > 26 && g < 154 ? 0.6 + 2.9 * Math.sin(((g - 26) / 128) * Math.PI) ** 0.8 : 0.6) * dens;
        const alto = [...arco(H, 160, 20, 13, fora), { x: R - 3, y: ty - 0.3, t: 0.3 }, ...testa({ t: crespa(tex) ? 0.6 : 0.25 }).slice(2, -2).reverse(), { x: L + 3, y: ty - 0.3, t: 0.3 }];
        const risca = cx - w * 0.26;
        return { frente: <g>{lateraisRaspadas(0.3)}<path d={curva(meioLado)} fill={cor} opacity={0.4} /><path d={contorno(alto, tex, { esc: 0.75, sem })} fill={cor} />{brilhoTopo(2)}<path d={`M${r1(risca)} ${r1(ty - 0.5)}Q${r1(risca - 0.6)} ${r1(ty - 5)} ${r1(risca + 0.6)} ${r1(T + 2)}`} stroke={p.pele ?? brilho} strokeWidth={0.6} fill="none" opacity={0.85} /></g> };
      }
      case 'pompadour': {
        // Pompadour: o topete alto e arredondado na frente, as laterais batidas.
        const fora = (g: number) => (g > 22 && g < 158 ? 0.6 + 7 * Math.max(0, Math.sin(((g - 22) / 136) * Math.PI)) ** 1.2 : 0.6) * dens;
        const alto = [...arco(H, 160, 20, 17, fora), { x: R - 3, y: ty - 0.5, t: 0.2 }, ...testa({ t: 0.2 }).slice(2, -2).reverse(), { x: L + 3, y: ty - 0.5, t: 0.2 }];
        return { frente: <g>{lateraisRaspadas(0.32)}<path d={contorno(alto, tex, { esc: 0.85, sem })} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[`M${r1(cx - w * 0.26)} ${r1(ty)}C${r1(cx - w * 0.28)} ${r1(ty - 10)} ${r1(cx + w * 0.08)} ${r1(ty - 14)} ${r1(cx + w * 0.3)} ${r1(ty - 9)}`, `M${r1(cx - w * 0.1)} ${r1(ty)}C${r1(cx - w * 0.08)} ${r1(ty - 8)} ${r1(cx + w * 0.14)} ${r1(ty - 11)} ${r1(cx + w * 0.32)} ${r1(ty - 6)}`]} cor={brilho} op={0.6} />}</g> };
      }
      case 'cachos_topo': {
        // Os cachos soltos no alto e as laterais batidas (quem tem fio liso ganha os cachos de química).
        const t2: Textura = crespa(tex) ? tex : 'encaracolado';
        const fora = (g: number) => (g > 24 && g < 156 ? 0.6 + 4.6 * Math.sin(((g - 24) / 132) * Math.PI) ** 0.75 : 0.6) * dens;
        const alto = [...arco(H, 160, 20, 13, fora), { x: R - 3, y: ty, t: 0.7 }, ...testa({ t: 0.7 }).slice(2, -2).reverse(), { x: L + 3, y: ty, t: 0.7 }];
        return { frente: <g>{lateraisRaspadas(0.3)}<path d={contorno(alto, t2, { esc: 0.95, sem })} fill={cor} /><Cachinhos pts={espalhar(cx, ty - 5, w * 0.3, 4, 8, sem)} r={rCacho(t2, 1.3)} cor={sombra} sem={sem} /></g> };
      }
      case 'afro_curto': {
        // O afro curto: redondo e por igual em volta da cabeça.
        const t2: Textura = crespa(tex) ? tex : 'crespo';
        const fora = perfil(2.6 * dens, 4.2 * dens);
        const frente = [{ x: L - 2 * dens, y: cy - 1 }, ...arco(H, 184, -4, 15, fora), { x: R + 2 * dens, y: cy - 1 }, ...testa({ costeleta: 1.5, t: 0.7 }).reverse()];
        return { frente: <g><path d={contorno(frente, t2, { esc: 0.8, sem })} fill={cor} /><Cachinhos pts={espalhar(cx, ty - 5, w * 0.36, 4.5, 10, sem)} r={0.95} cor={sombra} sem={sem} /></g> };
      }
      case 'afro_degrade': {
        // O afro alto em cima, com o degradê dos lados.
        const t2: Textura = crespa(tex) ? tex : 'crespo';
        const meioLado = calota(0.6, 1.1, { costeleta: -1.5, t: 0, ate: 14 });
        const fora = (g: number) => (g > 24 && g < 156 ? 0.6 + 6.2 * Math.sin(((g - 24) / 132) * Math.PI) ** 0.6 : 0.6) * dens;
        const alto = [...arco(H, 160, 20, 15, fora), { x: R - 3, y: ty - 0.5, t: 0.6 }, ...testa({ t: 0.6 }).slice(2, -2).reverse(), { x: L + 3, y: ty - 0.5, t: 0.6 }];
        return { frente: <g>{lateraisRaspadas(0.3)}<path d={curva(meioLado)} fill={cor} opacity={0.4} /><path d={contorno(alto, t2, { esc: 0.85, sem })} fill={cor} /><Cachinhos pts={espalhar(cx, ty - 7, w * 0.3, 4.5, 10, sem)} r={0.9} cor={sombra} sem={sem} /></g> };
      }
      case 'nago': {
        // Tranças nagô: o cabelo rente e trançado em fileiras da testa para a nuca.
        const cap = calota(0.8, 1.2, { costeleta: 0.5, t: 0 });
        const fileiras = [-0.34, -0.17, 0, 0.17, 0.34];
        return {
          frente: (
            <g>
              <path d={curva(cap)} fill={cor} />
              {fileiras.map((f, k) => <path key={k} d={`M${r1(cx + f * w * 1.1)} ${r1(ty + 0.6)}Q${r1(cx + f * w * 0.95)} ${r1(T + 3)} ${r1(cx + f * w * 0.55)} ${r1(T - 0.3)}`} stroke={sombra} strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={0.75} />)}
              {fileiras.map((f, k) => <path key={`b${k}`} d={`M${r1(cx + f * w * 1.1)} ${r1(ty + 0.6)}Q${r1(cx + f * w * 0.95)} ${r1(T + 3)} ${r1(cx + f * w * 0.55)} ${r1(T - 0.3)}`} stroke={brilho} strokeWidth={0.5} strokeDasharray="1.1 0.9" fill="none" opacity={0.7} />)}
            </g>
          )
        };
      }
      case 'bantu': {
        // Bantu knots: coquinhos enrolados espalhados pelo alto da cabeça, com as divisões marcadas.
        const r = (crespa(tex) ? 3 : 2.6) * dens;
        const lugares = [150, 118, 90, 62, 30].map(g => H(g, r * 0.25));
        return { atras: <g>{lugares.map(q => coquinho(q.x, q.y, r))}</g>, frente: puxado(true) };
      }
      case 'emo': {
        // A franja longa varrida de lado, cobrindo um olho; o comprimento até a orelha.
        const fora = perfil(1.8 * dens, 3.2 * dens);
        const frente: Pt[] = [{ x: L - 2 * dens, y: cy + 3 }, ...arco(H, 184, -4, 15, fora), { x: R + 1.6 * dens, y: cy + 2 }, { x: R - 1.2, y: cy - 1, t: 0.2 }, { x: R - 1.5, y: ty + 4, t: 0.3 },
          { x: cx + w * 0.12, y: ty + 5, t: 0.3 }, { x: cx - w * 0.06, y: cy - hh * 0.12, t: 0.3 }, { x: L + 1.6, y: cy - hh * 0.07, t: 0.3 }, { x: L + 1.2, y: cy + 3, t: 0.4 }];
        const atras: Pt[] = [H(178, 2.4 * dens), H(130, 3 * dens), H(50, 3 * dens), H(2, 2.4 * dens), { x: R + 2.6 * dens, y: cy + 6 }, { x: cx, y: cy + 8, t: 0 }, { x: L - 2.6 * dens, y: cy + 6 }];
        return { atras: <path d={ct(atras)} fill={escuro} />, frente: <g><path d={ct(frente, 0.8)} fill={cor} />{!crespa(tex) && <Fios d={[`M${r1(R - 3)} ${r1(ty + 1)}Q${r1(cx)} ${r1(ty + 2)} ${r1(cx - w * 0.06)} ${r1(cy - hh * 0.13)}`, `M${r1(R - 5)} ${r1(ty - 2)}Q${r1(cx - 2)} ${r1(ty)} ${r1(L + 2)} ${r1(cy)}`]} cor={brilho} op={0.5} />}</g> };
      }
      case 'tigela': {
        // Tigelinha: o corte redondo por igual, a franja reta e as laterais na altura da orelha.
        const fora = perfil(1.6 * dens, 2.4 * dens);
        const frente: Pt[] = [...arco(H, 184, -4, 15, fora), { x: R + 1.4 * dens, y: cy - 1 }, { x: R - 1.2, y: cy - 1.2, t: 0.2 }, { x: R - 1.4, y: ty + 6.4, t: 0.2 },
          { x: cx, y: ty + 6.8, t: 0.2 }, { x: L + 1.4, y: ty + 6.4, t: 0.2 }, { x: L + 1.2, y: cy - 1.2, t: 0.2 }, { x: L - 1.4 * dens, y: cy - 1 }];
        return { frente: <g><path d={ct(frente, 0.6)} fill={cor} />{!crespa(tex) && <Fios d={[-0.28, -0.1, 0.1, 0.28].map(f => `M${r1(cx + f * w)} ${r1(ty)}L${r1(cx + f * w * 1.04)} ${r1(ty + 6.2)}`)} cor={sombra} op={0.35} w={0.45} />}</g> };
      }
      case 'surfista': return longo({ fim: cy + (infancia ? 6 : 10) * (idoso ? 0.85 : 1), abre: 3.2, franja: 'cortina', camadas: true });
      case 'lob': return longo({ fim: cy + (infancia ? 11 : 17) * (idoso ? 0.85 : 1), abre: 3.6, franja: 'puxado' });
      case 'longo_camadas': return longo({ fim: cy + (infancia ? 17 : 34) * (idoso ? 0.85 : 1), abre: 6, franja: 'puxado', camadas: true });
      case 'longo_franja_camadas': return longo({ fim: cy + (infancia ? 16 : 30) * (idoso ? 0.85 : 1), abre: 5.5, franja: 'reta', camadas: true });
      case 'coque_samurai': {
        // O meio coque no alto da cabeça: a parte de cima presa, os lados puxados.
        return { atras: coquinho(cx, T - 2.2 * dens, (crespa(tex) ? 3.8 : 3.2) * dens), frente: puxado(false) };
      }
      case 'coque_baixo': {
        // O coque baixo na nuca (aparece de lado, atrás da orelha), a risca no meio.
        const r = (crespa(tex) ? 5 : 4.2) * dens;
        return { atras: coquinho(R + 0.8, cy + 1.5, r * 0.8), frente: puxado(true) };
      }
      /* ---------------- VIDA 73: mais cortes, com as mesmas peças */
      case 'crop_texturizado': {
        const fora = (g: number) => (g > 26 && g < 154 ? 0.6 + 2.2 * Math.sin(((g - 26) / 128) * Math.PI) ** 0.7 : 0.6) * dens;
        const n = 9;
        const franja: Pt[] = Array.from({ length: n }, (_, k) => ({ x: L + 3 + ((w - 6) * k) / (n - 1), y: ty + (k % 2 ? 4.6 : 2), t: 0.3 }));
        const topo = arco(H, 160, 20, 13, fora);
        const reto = `M${topo.map(q => `${r1(q.x)} ${r1(q.y)}`).join('L')}L${franja.slice().reverse().map(q => `${r1(q.x)} ${r1(q.y)}`).join('L')}Z`;
        return { frente: <g>{lateraisRaspadas(0.3)}<path d={crespa(tex) ? contorno([...topo, ...franja.slice().reverse()], tex, { esc: 0.65, sem }) : reto} fill={cor} strokeLinejoin="round" />{crespa(tex) ? brilhoTopo() : <Fios d={[-0.3, -0.12, 0.06, 0.24].map(q => `M${r1(cx + q * w)} ${r1(ty - 5)}l${q < 0 ? -1.4 : 1.2} 6`)} cor={brilho} op={0.55} />}</g> };
      }
      case 'jaca': {
        // O topo baixo e cheio, os lados em degradê e o contorno da testa e da têmpora riscado na navalha.
        const meioLado = calota(0.6, 1.1, { costeleta: -1.5, t: 0, ate: 12 });
        const fora = (g: number) => (g > 22 && g < 158 ? 0.6 + 1.9 * Math.sin(((g - 22) / 136) * Math.PI) ** 0.55 : 0.6) * dens;
        const testaReta: Pt[] = [{ x: R - 2.6, y: ty + 3.8, t: 0 }, { x: R - 4.6, y: ty + 0.7, t: 0 }, { x: cx, y: ty + 0.5, t: 0 }, { x: L + 4.6, y: ty + 0.7, t: 0 }, { x: L + 2.6, y: ty + 3.8, t: 0 }];
        const linhaN = testaReta.map((q, k) => `${k ? 'L' : 'M'}${r1(q.x)} ${r1(q.y)}`).join('');
        return { frente: <g>{lateraisRaspadas(0.24)}<path d={curva(meioLado)} fill={cor} opacity={0.45} /><path d={contorno([...arco(H, 162, 18, 13, fora), ...testaReta], tex, { esc: 0.6, sem })} fill={cor} /><path d={linhaN} stroke={escuro} strokeWidth={0.7} fill="none" strokeLinejoin="round" />{!crespa(tex) && <Fios d={[-0.24, -0.08, 0.08, 0.24].map(q => `M${r1(cx + q * w)} ${r1(ty - 1)}l0.8 -3.4`)} cor={brilho} op={0.6} />}{crespa(tex) && brilhoTopo()}</g> };
      }
      case 'topo_reto': {
        const alto = T - 5.6 * dens;
        const caixa: Pt[] = [{ x: L + 2.6, y: ty + 0.6 }, { x: L + 0.6, y: T + 5 }, { x: L + 1.4, y: alto + 1 }, { x: L + 3, y: alto }, { x: R - 3, y: alto }, { x: R - 1.4, y: alto + 1 }, { x: R - 0.6, y: T + 5 }, { x: R - 2.6, y: ty + 0.6 }];
        return { frente: <g>{lateraisRaspadas(0.42)}<path d={`M${caixa.map(q => `${r1(q.x)} ${r1(q.y)}`).join('L')}Q${cx} ${r1(ty - 0.6)} ${r1(L + 2.6)} ${r1(ty + 0.6)}Z`} fill={cor} stroke={cor} strokeWidth={1} strokeLinejoin="round" />{crespa(tex) ? <Cachinhos pts={espalhar(cx, (alto + ty) / 2, w * 0.36, 4.5, 11, sem)} r={0.9} cor={sombra} sem={sem} /> : <Fios d={[-0.32, -0.16, 0, 0.16, 0.32].map(q => `M${r1(cx + q * w)} ${r1(ty - 1)}V${r1(alto + 1.6)}`)} cor={brilho} op={0.5} />}</g> };
      }
      case 'moicano_baixo': {
        // Os lados curtos (sem raspar) e o meio penteado para o centro.
        const m = w * 0.2, alt = 4.6 * dens;
        const crista: Pt[] = [{ x: cx - m, y: ty + 0.8, t: 0.2 }, { x: cx - m, y: T, t: 0.6 }, { x: cx - m * 0.45, y: T - alt * 0.75, t: 1 }, { x: cx, y: T - alt, t: 1 }, { x: cx + m * 0.45, y: T - alt * 0.75, t: 1 }, { x: cx + m, y: T, t: 0.6 }, { x: cx + m, y: ty + 0.8, t: 0.2 }];
        return { frente: <g><path d={ct(calota(0.7, 1, { costeleta: 1, t: 0.2 }), 0.5)} fill={cor} opacity={0.72} /><path d={ct(crista, 0.7)} fill={cor} />{crespa(tex) ? <Cachinhos pts={espalhar(cx, T + 2, m * 0.8, 5, 6, sem)} r={rCacho(tex, 1)} cor={sombra} sem={sem} op={0.45} /> : <Fios d={[-0.6, 0, 0.6].map(q => `M${r1(cx + q * m)} ${r1(ty)}Q${r1(cx + q * m * 0.8)} ${r1(T)} ${cx} ${r1(T - alt * 0.8)}`)} cor={brilho} op={0.55} />}</g> };
      }
      case 'ondas_360': {
        const cap = calota(0.6, 0.9, { costeleta: 0.5, t: 0 });
        return { frente: <g><path d={curva(cap)} fill={cor} opacity={0.92} stroke={escuro} strokeWidth={0.4} />{[0, 1, 2, 3].map(k => <path key={k} d={`M${r1(L + 3.4 + k * 2.2)} ${r1(ty + 0.4 - k * 0.5)}Q${r1(cx - w * 0.2)} ${r1(ty - 2.4 - k * 2)} ${cx} ${r1(ty - 1.6 - k * 2)}T${r1(R - 3.4 - k * 2.2)} ${r1(ty + 0.4 - k * 0.5)}`} stroke={brilho} strokeWidth={0.7} fill="none" opacity={0.8} />)}</g> };
      }
      case 'para_tras': {
        const cap = calota(1, 2.6, { costeleta: 1.5, baixa: -1.4, t: crespa(tex) ? 0.5 : 0 });
        return { frente: <g><path d={ct(cap, 0.7)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[-0.32, -0.19, -0.06, 0.06, 0.19, 0.32].map(q => `M${r1(cx + q * w * 1.05)} ${r1(ty - 1)}Q${r1(cx + q * w)} ${r1(ty - 6)} ${r1(cx + q * w * 0.72)} ${r1(T - 0.8)}`)} cor={brilho} op={0.6} />}</g> };
      }
      case 'cortina_curta': {
        const fora = perfil(1.6 * dens, 3 * dens);
        const lado = (l: 1 | -1): Pt[] => { const b = l > 0 ? R : L; return [{ x: cx + l * 0.6, y: ty - 2.4, t: 0 }, { x: cx + l * w * 0.2, y: ty + 2.4, t: 0.3 }, { x: b - l * 3.4, y: ty + 7.4, t: 0.4 }, { x: b - l * 1.2, y: ty + 7.8, t: 0.2 }, { x: b - l * 1, y: cy, t: 0.2 }]; };
        const frente: Pt[] = [{ x: L - 1.4 * dens, y: cy + 1 }, ...arco(H, 184, -4, 15, fora), { x: R + 1.4 * dens, y: cy + 1 }, ...lado(1).reverse(), ...lado(-1)];
        return { frente: <g><path d={ct(frente, 0.75)} fill={cor} /><path d={`M${cx} ${r1(ty - 2.4)}V${r1(T - 0.6)}`} stroke={sombra} strokeWidth={0.6} opacity={0.65} />{crespa(tex) ? brilhoTopo() : <Fios d={[-1, 1].flatMap(l => [`M${r1(cx + l * 1.6)} ${r1(T + 2)}Q${r1(cx + l * w * 0.34)} ${r1(T + 3)} ${r1(cx + l * w * 0.42)} ${r1(ty + 5)}`, `M${r1(cx + l * 1.4)} ${r1(ty - 3.4)}Q${r1(cx + l * w * 0.2)} ${r1(ty - 2)} ${r1(cx + l * w * 0.36)} ${r1(ty + 5.4)}`])} cor={brilho} op={0.5} />}</g> };
      }
      case 'twists': {
        // Cordões curtos, com a raiz no crânio: os de cima ficam de pé e os dos lados caem.
        const marca = misturar(cor, '#000000', 0.45);
        const quantos = infancia ? 9 : idoso ? 9 : 11;
        const cordao = (k: number, n: number, dentro: number, comp: number) => { const g = 176 - (172 * k) / (n - 1), a = (g * Math.PI) / 180; const q = H(g, -dentro); const x1 = q.x + Math.cos(a) * comp * 0.95, y1 = q.y - Math.sin(a) * comp * 0.8 + (1 - Math.sin(a)) * comp * 0.7; return <Cordao key={`${dentro}${k}`} k={k} tipo="tranca" x0={q.x} y0={q.y} x1={x1} y1={y1} larg={2.7} cor={k % 2 ? cor : escuro} marca={marca} ponta={0.85} />; };
        return { atras: <g>{Array.from({ length: quantos }, (_, k) => cordao(k, quantos, 0.6, 6 * dens))}</g>, frente: <g><path d={curva(calota(0.8, 1.4, { costeleta: 0, t: 0 }))} fill={cor} />{Array.from({ length: 7 }, (_, k) => { const f0 = (k - 3) / 3; const q = pontoNaLinha(testa({ t: 0 }), cx + f0 * w * 0.36); return <Cordao key={k} k={k} tipo="tranca" x0={cx + f0 * w * 0.24} y0={T + 2.5} x1={q.x + f0 * 1.4} y1={q.y + 1.8} larg={2.6} cor={k % 2 ? cor : escuro} marca={marca} ponta={0.85} />; })}</g> };
      }
      case 'wolf': {
        const l = longo({ fim: cy + (infancia ? 15 : 27) * (idoso ? 0.85 : 1), abre: 5, franja: 'cortina', camadas: true });
        const copa: Pt[] = [...arco(H, 188, -8, 17, perfil(4.6 * dens, 7 * dens)), { x: R - 0.4, y: cy - 4, t: 0.4 }, { x: cx + w * 0.3, y: ty - 2.6, t: 0.4 }, { x: cx, y: ty - 4.6, t: 0 }, { x: cx - w * 0.3, y: ty - 2.6, t: 0.4 }, { x: L + 0.4, y: cy - 4, t: 0.4 }];
        return { atras: l.atras, frente: <g>{l.frente}<path d={ct(copa, 1.25)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[-1, 1].flatMap(s => [`M${r1(cx + s * 2)} ${r1(T - 3)}Q${r1(cx + s * w * 0.42)} ${r1(T - 1)} ${r1(cx + s * (w * 0.5 + 3))} ${r1(cy - 7)}`, `M${r1(cx + s * 3)} ${r1(ty - 6)}Q${r1(cx + s * w * 0.3)} ${r1(ty - 6)} ${r1(cx + s * w * 0.44)} ${r1(cy - 8)}`])} cor={brilho} op={0.5} />}</g> };
      }
      case 'chanel_bico': {
        // Curto na nuca e em ponta na frente, com a risca de lado.
        const bico = cy + hh * 0.46, vol = 3 * dens, risca = cx - w * 0.2;
        const frente: Pt[] = [
          { x: L + 2.4, y: bico, t: 0 }, { x: L + 1.4, y: cy + 4, t: 0 }, { x: L + 1.8, y: ty + 5, t: 0.2 }, { x: risca, y: ty - 1, t: 0 }, { x: cx + w * 0.1, y: ty + 2.6, t: 0.2 }, { x: R - 1.8, y: ty + 6.4, t: 0.2 }, { x: R - 1.4, y: cy + 4, t: 0 }, { x: R - 2.4, y: bico, t: 0 },
          { x: R + 1, y: bico - 2.4, t: 0.3 }, { x: R + vol, y: cy + 5 }, ...arco(H, 0, 180, 11, () => vol), { x: L - vol, y: cy + 5 }, { x: L - 1, y: bico - 2.4, t: 0.3 }
        ];
        const atras: Pt[] = [H(176, vol), H(90, vol), H(4, vol), { x: R + vol, y: cy + 6 }, { x: cx + w * 0.3, y: cy + hh * 0.22 }, { x: cx - w * 0.3, y: cy + hh * 0.22 }, { x: L - vol, y: cy + 6 }];
        return { atras: <path d={ct(atras, 0.6)} fill={escuro} />, frente: <g><path d={ct(frente, 0.6)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[`M${r1(risca + 1)} ${r1(ty - 3)}Q${r1(R - 1)} ${r1(ty - 3)} ${r1(R + 0.8)} ${r1(cy + 8)}`, `M${r1(risca - 1)} ${r1(ty - 3)}Q${r1(L)} ${r1(ty)} ${r1(L - 0.8)} ${r1(cy + 8)}`]} cor={brilho} op={0.5} />}</g> };
      }
      case 'extra_longo': return longo({ fim: cy + (infancia ? 26 : 50) * (idoso ? 0.8 : 1), abre: 5, franja: 'puxado' });
      case 'trancas_contas': {
        // As tranças soltas de sempre, com as contas coloridas na ponta de cada uma dos lados.
        const base = desenharCabelo({ ...p, estilo: 'trancas' });
        const fim = cy + (infancia ? 16 : 34) * (idoso ? 0.86 : 1), nLado = Math.max(3, Math.round(6 * dens)), abre = 3.2 * dens;
        const tons = ['#d9a520', '#b8332e', '#2f8f8a', '#f2ede0'];
        return { ...base, atras: <g>{base.atras}{[-1, 1].flatMap(l => Array.from({ length: nLado }, (_, j) => { const q = j / (nLado - 1); const x = cx + l * (w * 0.2 + q * (w / 2 - w * 0.2 + abre - 0.4)), y = fim - ((j * 7 + (l > 0 ? 3 : 0)) % 4) * 1.1; return [0, 1, 2].map(k => <circle key={`${l}${j}${k}`} cx={r1(x)} cy={r1(y - 3.6 + k * 1.9)} r={1.15} fill={tons[(j + k) % 4]} stroke="#00000055" strokeWidth={0.25} />); }))}</g> };
      }
      case 'trancas_boxeadoras': {
        const marca = misturar(cor, '#000000', 0.45);
        const fim = cy + (infancia ? 17 : 27) * (idoso ? 0.85 : 1);
        return {
          atras: <g>{[-1, 1].map(l => <Cordao key={l} k={l} tipo="tranca" x0={cx + l * (w / 2 - 2)} y0={cy + 2} qx={cx + l * (w / 2 + 3)} qy={cy + 12} x1={cx + l * (w / 2 + 1)} y1={fim} larg={4} cor={cor} marca={marca} />)}</g>,
          frente: <g>{puxado(true)}{[-1, 1].map(l => <Cordao key={l} k={l} tipo="tranca" x0={cx + l * w * 0.2} y0={ty} qx={cx + l * w * 0.24} qy={T + 2} x1={cx + l * w * 0.13} y1={T - 0.4} larg={3.8} cor={escuro} marca={marca} ponta={0.9} />)}</g>
        };
      }
      case 'tranca_lateral': {
        const marca = misturar(cor, '#000000', 0.45), fim = cy + (infancia ? 18 : 31) * (idoso ? 0.85 : 1);
        return { frente: <g>{puxado(false)}<path d={`M${r1(R - 2.4)} ${r1(cy - 6)}Q${r1(R + 3.4)} ${r1(cy)} ${r1(R + 1.4)} ${r1(cy + 9)}L${r1(R - 1.4)} ${r1(cy + 7)}Q${r1(R - 0.6)} ${cy} ${r1(R - 2.4)} ${r1(cy - 6)}Z`} fill={cor} /><Cordao k={0} tipo="tranca" x0={R + 0.2} y0={cy + 7} qx={R + 1.6} qy={cy + 17} x1={R - 4} y1={fim} larg={5} cor={cor} marca={marca} /><rect x={r1(R - 5.6)} y={r1(fim - 1.4)} width={3.4} height={1.7} rx={0.7} fill={misturar(cor, '#000000', 0.5)} /></g> };
      }
      case 'rabo_alto': {
        const comp = (infancia ? 10 : 20) * (idoso ? 0.8 : 1), g = (crespa(tex) ? 5.6 : 4.2) * dens;
        const rabo: Pt[] = [{ x: cx + 1, y: T + 1, t: 0 }, { x: cx + 3, y: T - 6 }, { x: cx + 12, y: T - 6.6 }, { x: R + 3 + g * 0.6, y: T + 5 }, { x: R + 4 + g, y: cy }, { x: R + 3 + g * 0.6, y: cy + comp }, { x: R + 1, y: cy + comp - 4 }, { x: R + 0.6, y: cy - 4 }, { x: cx + 11, y: T + 2 }];
        return { atras: <g><path d={contorno(rabo, tex, { esc: 0.95, sem })} fill={escuro} />{!crespa(tex) && <Fios d={[`M${r1(cx + 5)} ${r1(T - 3.4)}Q${r1(R + 5)} ${r1(T - 2)} ${r1(R + 4)} ${r1(cy + comp - 6)}`]} cor={brilho} op={0.6} />}</g>, frente: <g>{puxado(false)}<rect x={cx - 0.6} y={r1(T - 2.4)} width={4.6} height={2.4} rx={1} fill={misturar(cor, '#000000', 0.5)} transform={`rotate(12 ${cx + 1.6} ${r1(T - 1)})`} /></g> };
      }
      case 'coque_solto': {
        // O coque frouxo no alto, com fios escapando e uma mecha solta de cada lado do rosto.
        const r = (crespa(tex) ? 7.4 : 6.4) * dens, y = T - r * 0.5;
        return {
          atras: <g>{coquinho(cx - 1.8, y, r)}{coquinho(cx + 2.8, y - 1.2, r * 0.78)}<Fios d={[`M${r1(cx - r)} ${r1(y - 1)}q-2.6 -2 -3 -4.6`, `M${r1(cx + r)} ${r1(y - 2)}q2.6 -0.6 3.6 -3.4`, `M${r1(cx + 1)} ${r1(y - r)}q0.6 -2 2.6 -2.6`]} cor={cor} op={1} w={0.7} /></g>,
          frente: <g>{puxado(false)}<Fios d={[-1, 1].map(l => `M${r1(cx + l * w * 0.36)} ${r1(ty + 1)}q${l * 4.4} 7 ${l * 2} 15`)} cor={cor} op={1} w={1.5} /></g>
        };
      }
      /* ---------------- VIDA 75: mais cortes, com as mesmas peças */
      case 'espetado': {
        const n = 9, pontas: Pt[] = [];
        for (let k = 0; k < n; k++) { const g = 160 - (140 * k) / (n - 1), a = H(g, (3.4 + (k % 2) * 1.6 + 2 * Math.sin((k / (n - 1)) * Math.PI)) * dens), b = H(g - 8, 0.8 * dens); pontas.push(a, b); }
        const base = testa({ t: 0 }).slice(2, -2).reverse();
        return { frente: <g>{lateraisRaspadas(0.6)}<path d={crespa(tex) ? contorno([...arco(H, 160, 20, 13, () => 3.6 * dens), ...base], tex, { esc: 0.9, sem }) : `M${[...pontas, ...base].map(q => `${r1(q.x)} ${r1(q.y)}`).join('L')}Z`} fill={cor} stroke={cor} strokeWidth={0.6} strokeLinejoin="round" />{crespa(tex) ? brilhoTopo() : <Fios d={[-0.26, -0.09, 0.09, 0.26].map(q => `M${r1(cx + q * w)} ${r1(ty - 1.5)}L${r1(cx + q * w * 1.25)} ${r1(T + 0.4)}`)} cor={brilho} op={0.55} />}</g> };
      }
      case 'topete_lado': {
        const onda: Pt[] = [{ x: L + 2, y: ty + 2.6, t: 0.2 }, H(166, 1.2), H(140, 2.6 * dens), H(112, 5 * dens), H(84, 7.4 * dens), H(56, 7.6 * dens), H(34, 5 * dens), { x: R - 0.8, y: ty - 1, t: 0.4 }, { x: R - 4.4, y: ty + 1.4, t: 0.4 }, { x: cx + w * 0.12, y: ty - 1.8, t: 0.3 }, { x: cx - w * 0.2, y: ty - 0.4, t: 0.2 }];
        return { frente: <g>{lateraisRaspadas(0.5)}<path d={ct(onda, 0.7)} fill={cor} />{crespa(tex) ? brilhoTopo(3) : <Fios d={[`M${r1(L + 5)} ${r1(ty - 0.6)}Q${r1(cx - 2)} ${r1(T - 1)} ${r1(R - 3)} ${r1(T + 0.6)}`, `M${r1(cx - 6)} ${r1(ty - 1.4)}Q${r1(cx + 4)} ${r1(T + 1)} ${r1(R - 1.6)} ${r1(ty - 3)}`, `M${r1(L + 4)} ${r1(ty - 4)}Q${r1(cx - 3)} ${r1(T - 4)} ${r1(R - 7)} ${r1(T - 3.4)}`]} cor={brilho} op={0.55} />}</g> };
      }
      case 'two_block': {
        const fora = perfil(1.8 * dens, 3.4 * dens);
        const frente: Pt[] = [...arco(H, 172, 8, 13, fora), { x: R - 0.6, y: ty + 4, t: 0.2 }, { x: R - 3, y: ty + 8.4, t: 0.4 }, { x: cx + w * 0.2, y: ty + 7, t: 0.4 }, { x: cx + w * 0.06, y: ty + 4.6, t: 0.3 }, { x: cx - w * 0.1, y: ty + 7.4, t: 0.4 }, { x: L + 3, y: ty + 8, t: 0.4 }, { x: L + 0.6, y: ty + 4, t: 0.2 }];
        return { frente: <g>{lateraisRaspadas(0.5)}<path d={ct(frente, 0.7)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[-0.3, -0.12, 0.16, 0.32].map(q => `M${r1(cx + 1)} ${r1(T + 1)}Q${r1(cx + q * w)} ${r1(ty - 3)} ${r1(cx + q * w * 1.1)} ${r1(ty + 5.6)}`)} cor={brilho} op={0.5} />}</g> };
      }
      case 'executivo': {
        const risca = cx - w * 0.24;
        const topo: Pt[] = [{ x: risca, y: ty - 0.6, t: 0 }, { x: risca - 1.2, y: T + 2.4, t: 0 }, H(104, 2.4 * dens), H(76, 3.4 * dens), H(48, 3 * dens), H(24, 1.6 * dens), { x: R - 0.6, y: ty + 1.6, t: 0.2 }, { x: R - 3.2, y: ty + 0.6, t: 0.2 }, { x: cx + w * 0.14, y: ty - 1.4, t: 0.2 }];
        return { frente: <g><path d={curva(calota(0.5, 0.9, { costeleta: 1.5, t: 0 }))} fill={cor} opacity={0.72} /><path d={ct(topo, 0.55)} fill={cor} /><path d={`M${r1(risca)} ${r1(ty - 0.6)}L${r1(risca - 1.4)} ${r1(T + 2)}`} stroke={sombra} strokeWidth={0.8} fill="none" />{crespa(tex) ? brilhoTopo(3) : <Fios d={[0, 2.4, 4.8].map(q => `M${r1(risca + 1.4 + q * 0.4)} ${r1(ty - 2 - q)}Q${r1(cx + 5)} ${r1(ty - 5 - q)} ${r1(R - 2.4 - q * 0.5)} ${r1(ty - 0.6 - q)}`)} cor={brilho} op={0.55} />}</g> };
      }
      case 'moicano_crespo': {
        const m = w * 0.3, tx: Textura = crespa(tex) ? tex : 'cacheado';
        const crista: Pt[] = [{ x: cx - m, y: ty + 0.8, t: 0.4 }, { x: cx - m - 0.8, y: T + 1, t: 1 }, { x: cx - m * 0.7, y: T - 4.4 * dens, t: 1 }, { x: cx, y: T - 6.4 * dens, t: 1 }, { x: cx + m * 0.7, y: T - 4.4 * dens, t: 1 }, { x: cx + m + 0.8, y: T + 1, t: 1 }, { x: cx + m, y: ty + 0.8, t: 0.4 }];
        return { frente: <g>{lateraisRaspadas(0.28)}<path d={curva(calota(0.5, 0.9, { costeleta: -2, t: 0, ate: 20 }))} fill={cor} opacity={0.4} /><path d={contorno(crista, tx, { esc: 0.9, sem })} fill={cor} /><Cachinhos pts={espalhar(cx, T, m * 0.85, 5.6, 9, sem)} r={rCacho(tx, 1.1)} cor={sombra} sem={sem} op={0.45} /></g> };
      }
      case 'franja_lado': {
        const fora = perfil(1.8 * dens, 3 * dens);
        const frente: Pt[] = [{ x: L - 1.2 * dens, y: cy + 3, t: 0.4 }, ...arco(H, 184, -4, 15, fora), { x: R + 1.2 * dens, y: cy + 4, t: 0.4 }, { x: R - 1, y: cy + 6, t: 0.3 }, { x: R - 3.4, y: ty + 9, t: 0.4 }, { x: cx + w * 0.1, y: ty + 6, t: 0.4 }, { x: cx - w * 0.18, y: ty + 1.6, t: 0.2 }, { x: L + 3, y: ty + 0.6, t: 0.1 }, { x: L + 1, y: cy - 2, t: 0.2 }];
        return { frente: <g><path d={ct(frente, 0.8)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[0, 3, 6].map(q => `M${r1(L + 5 + q)} ${r1(ty - 1 - q * 0.8)}Q${r1(cx + 2 + q)} ${r1(ty - 1 - q * 0.6)} ${r1(R - 3.4 + q * 0.5)} ${r1(ty + 7 - q * 0.8)}`)} cor={brilho} op={0.55} />}</g> };
      }
      case 'joaozinho_longo': {
        const fora = perfil(2 * dens, 3.6 * dens);
        const frente: Pt[] = [{ x: L - 0.6, y: cy + 7, t: 0.6 }, { x: L - 2 * dens, y: cy + 1 }, ...arco(H, 178, 2, 13, fora), { x: R + 2 * dens, y: cy + 1 }, { x: R + 0.6, y: cy + 7, t: 0.6 }, { x: R - 1.6, y: cy + 1, t: 0.4 }, { x: R - 2.6, y: ty + 6, t: 0.4 }, { x: cx + w * 0.16, y: ty + 4.4, t: 0.5 }, { x: cx - w * 0.22, y: ty + 0.4, t: 0.2 }, { x: L + 2.6, y: ty + 4, t: 0.4 }, { x: L + 1.6, y: cy + 1, t: 0.4 }];
        return { frente: <g><path d={ct(frente, 0.9)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[`M${r1(cx - w * 0.2)} ${r1(ty - 2)}Q${r1(cx + 4)} ${r1(ty - 5)} ${r1(R - 2)} ${r1(ty + 4)}`, `M${r1(cx - w * 0.22)} ${r1(ty - 3)}Q${r1(L + 2)} ${r1(ty - 3)} ${r1(L)} ${r1(cy + 2)}`, `M${r1(cx - 2)} ${r1(ty - 5.6)}Q${r1(R - 3)} ${r1(ty - 7)} ${r1(R + 0.8)} ${r1(cy)}`]} cor={brilho} op={0.55} />}</g> };
      }
      case 'locs_curtos': {
        const marca = misturar(cor, '#000000', 0.45), n = 9;
        const loc = (k: number, dentro: number, comp: number) => { const g = 158 - (136 * k) / (n - 1), q = H(g, -dentro), l = k / (n - 1) - 0.5; return <Cordao key={`${dentro}${k}`} k={k} tipo="loc" x0={q.x} y0={q.y} qx={q.x + l * comp * 1.6} qy={q.y - comp * 0.9} x1={q.x + l * comp * 2.4} y1={q.y - comp * (1 - Math.abs(l) * 1.7)} larg={4} cor={cor} marca={marca} />; };
        return { atras: <g>{Array.from({ length: n }, (_, k) => loc(k, 1.6, 5.4 * dens))}</g>, frente: <g>{lateraisRaspadas(0.32)}<path d={curva(calota(0.7, 1.2, { costeleta: -3, t: 0, ate: 22 }))} fill={cor} />{Array.from({ length: 6 }, (_, k) => { const f0 = (k - 2.5) / 2.5, x = cx + f0 * w * 0.33; return <Cordao key={k} k={k} tipo="loc" x0={cx + f0 * w * 0.24} y0={T + 2.4} qx={x} qy={T + 3} x1={x + f0 * 2} y1={ty + 2.6 - Math.abs(f0)} larg={2.5} cor={k % 2 ? cor : escuro} marca={marca} />; })}</g> };
      }
      case 'pontas_fora': {
        const fim = cy + (infancia ? 9 : 14), vol = 3.4 * dens, tx: Textura = tex;
        const lado = (l: 1 | -1): Pt[] => { const b = l > 0 ? R : L; return [{ x: b + l * vol, y: cy }, { x: b + l * 1.4, y: fim - 5 }, { x: b + l * 3.4, y: fim - 1.6 }, { x: b + l * 7.4, y: fim - 3.4, t: 0.4 }, { x: b + l * 4.4, y: fim + 2, t: 0.4 }, { x: b - l * 1.2, y: fim, t: 0.2 }, { x: b - l * 1.6, y: cy + 2, t: 0.1 }, { x: b - l * 2.4, y: ty + 6, t: 0.2 }]; };
        const frente: Pt[] = [...lado(1), { x: cx + w * 0.16, y: ty + 4.6, t: 0.2 }, { x: cx - w * 0.2, y: ty + 0.6, t: 0 }, ...lado(-1).reverse(), ...arco(H, 178, 2, 13, perfil(3.4 * dens, 6.4 * dens))];
        const atras: Pt[] = [H(176, vol), H(90, vol + 1), H(4, vol), { x: R + 1.4, y: fim - 3 }, { x: cx, y: fim - 1 }, { x: L - 1.4, y: fim - 3 }];
        return { atras: <path d={contorno(atras, tx, { esc: 0.7, sem })} fill={escuro} />, frente: <g><path d={contorno(frente, tx, { esc: 0.7, sem })} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[-1, 1].map(l => `M${r1(cx + l * w * 0.3)} ${r1(T + 1)}Q${r1(cx + l * (w / 2 + 2.4))} ${r1(ty + 2)} ${r1(cx + l * (w / 2 + 0.6))} ${r1(fim - 5)}q${l} 3.4 ${l * 5} 2`)} cor={brilho} op={0.6} />}</g> };
      }
      case 'esvoacante': {
        const l = longo({ fim: cy + (infancia ? 15 : 28) * (idoso ? 0.85 : 1), abre: 6.4, franja: 'cortina', camadas: true });
        const asa = (s: 1 | -1): Pt[] => [{ x: cx + s * 1, y: ty - 3, t: 0 }, { x: cx + s * w * 0.3, y: T - 3.4 * dens, t: 0.2 }, { x: cx + s * (w / 2 + 3.6), y: ty - 1, t: 0.4 }, { x: cx + s * (w / 2 + 7), y: cy + 3, t: 0.8 }, { x: cx + s * (w / 2 + 2.6), y: cy + 1, t: 0.6 }, { x: cx + s * (w / 2 - 1), y: ty + 6, t: 0.3 }, { x: cx + s * w * 0.24, y: ty + 1.4, t: 0.2 }];
        return { atras: l.atras, frente: <g>{l.frente}{([-1, 1] as const).map(s => <path key={s} d={ct(asa(s), 0.8)} fill={cor} />)}{!crespa(tex) && <Fios d={([-1, 1] as const).flatMap(s => [`M${r1(cx + s * 2.4)} ${r1(ty - 3.4)}Q${r1(cx + s * w * 0.4)} ${r1(ty - 5)} ${r1(cx + s * (w / 2 + 4.6))} ${r1(cy + 1)}`, `M${r1(cx + s * (w / 2 + 0.6))} ${r1(cy + 6)}q${s * 1} 6 ${s * 5} 8`])} cor={brilho} op={0.6} />}</g> };
      }
      case 'chanel_cheio': {
        const fim = cy + hh * 0.36, vol = 4.6 * dens, risca = cx - w * 0.22;
        const frente: Pt[] = [{ x: L + 0.6, y: fim, t: 0.3 }, { x: L + 1.8, y: cy + 1, t: 0.2 }, { x: L + 2.2, y: ty + 5, t: 0.2 }, { x: risca, y: ty - 0.6, t: 0 }, { x: cx + w * 0.16, y: ty + 3.8, t: 0.2 }, { x: R - 2, y: ty + 8, t: 0.2 }, { x: R - 1.6, y: cy + 3, t: 0.2 }, { x: R - 0.6, y: fim, t: 0.3 }, { x: R + vol * 0.7, y: fim + 0.6, t: 0.4 }, { x: R + vol, y: cy + 2 }, ...arco(H, 6, 174, 11, perfil(3.6 * dens, 4.4 * dens)), { x: L - vol, y: cy + 2 }, { x: L - vol * 0.7, y: fim + 0.6, t: 0.4 }];
        const atras: Pt[] = [H(176, vol), H(90, vol), H(4, vol), { x: R + vol - 0.6, y: fim - 1 }, { x: cx, y: fim + 0.6 }, { x: L - vol + 0.6, y: fim - 1 }];
        return { atras: <path d={ct(atras, 0.7)} fill={escuro} />, frente: <g><path d={ct(frente, 0.7)} fill={cor} />{crespa(tex) ? brilhoTopo() : <Fios d={[`M${r1(risca + 1)} ${r1(ty - 3)}Q${r1(R)} ${r1(ty - 4)} ${r1(R + 2)} ${r1(cy + 4)}`, `M${r1(risca - 1)} ${r1(ty - 3)}Q${r1(L - 1)} ${r1(ty - 1)} ${r1(L - 2)} ${r1(cy + 4)}`]} cor={brilho} op={0.55} />}</g> };
      }
      case 'black_risca': {
        const base = desenharCabelo({ ...p, estilo: 'black' }), x = cx - w * 0.24;
        return { ...base, frente: <g>{base.frente}<path d={`M${r1(x)} ${r1(ty + 0.4)}Q${r1(x - 1)} ${r1(T)} ${r1(x - 3)} ${r1(T - 7 * dens)}`} stroke={misturar(cor, '#000000', 0.5)} strokeWidth={1.5} strokeLinecap="round" fill="none" /></g> };
      }
      case 'princesa': {
        const l = longo({ fim: cy + (infancia ? 20 : 40) * (idoso ? 0.85 : 1), abre: 3.4, franja: 'reta' }), corte = cy + hh * 0.27;
        return { atras: l.atras, frente: <g>{l.frente}{[-1, 1].map(s => <path key={s} d={`M${r1(cx + s * (w / 2 - 3))} ${r1(ty + 5)}L${r1(cx + s * (w / 2 + 2.8))} ${r1(ty + 3)}L${r1(cx + s * (w / 2 + 3.2))} ${r1(corte)}L${r1(cx + s * (w / 2 - 3.6))} ${r1(corte)}Z`} fill={cor} stroke={sombra} strokeWidth={0.5} strokeLinejoin="round" />)}</g> };
      }
      case 'de_lado': {
        const fim = cy + (infancia ? 17 : 32) * (idoso ? 0.85 : 1);
        const queda: Pt[] = [{ x: R - 2.4, y: ty + 6, t: 0.2 }, { x: R + 3.4 * dens, y: ty + 4 }, { x: R + 5.4 * dens, y: cy + 8 }, { x: R + 5 * dens, y: fim - 5, t: 0.8 }, { x: R - 0.4, y: fim + 1, t: 1 }, { x: R - 7, y: fim - 4, t: 1 }, { x: R - 4.4, y: cy + 16, t: 0.5 }, { x: R - 0.8, y: cy + 6, t: 0.2 }];
        const copa: Pt[] = [{ x: L - 1, y: cy - 1, t: 0.2 }, ...arco(H, 176, 0, 13, perfil(2 * dens, 4.6 * dens)), { x: R + 2, y: cy }, { x: R - 1.6, y: ty + 8, t: 0.2 }, { x: cx + w * 0.16, y: ty + 3.4, t: 0.2 }, { x: cx - w * 0.26, y: ty - 0.4, t: 0 }, { x: L + 1.6, y: ty + 4, t: 0.2 }];
        return { atras: <path d={ct([H(150, 1.4), H(60, 3 * dens), H(0, 4 * dens), { x: R + 4.6 * dens, y: cy + 12 }, { x: R - 3, y: cy + 14 }, { x: cx - 2, y: cy + 9 }, { x: L + 1, y: cy + 4 }])} fill={escuro} />, frente: <g><path d={ct(queda)} fill={cor} /><path d={ct(copa, 0.8)} fill={cor} />{crespa(tex) ? <Cachinhos pts={[...espalhar(cx, ty - 4, w * 0.3, 4, 6, sem), ...espalhar(R + 0.6, cy + 14, 3, 9, 6, sem + 5)]} r={rCacho(tex, 1.2)} cor={sombra} sem={sem} op={0.35} /> : <Fios d={[`M${r1(cx - w * 0.22)} ${r1(ty - 2)}Q${r1(R - 1)} ${r1(ty - 6)} ${r1(R + 2.4)} ${r1(cy + 6)}`, `M${r1(R + 3)} ${r1(cy + 8)}Q${r1(R + 3)} ${r1(fim - 12)} ${r1(R - 1)} ${r1(fim - 5)}`, `M${r1(R - 0.4)} ${r1(cy + 10)}Q${r1(R)} ${r1(fim - 14)} ${r1(R - 3.6)} ${r1(fim - 6)}`]} cor={brilho} op={0.55} />}</g> };
      }
      case 'puff': case 'dois_puffs': {
        const tx: Textura = crespa(tex) ? tex : 'cacheado', dois = estilo === 'dois_puffs', r = (dois ? 7 : 10.4) * dens;
        const bola = (x: number, y: number) => <g key={r1(x)}><path d={contorno(Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2; return { x: x + Math.cos(a) * r * 1.12, y: y + Math.sin(a) * r * 0.94, t: 1 }; }), tx, { esc: 0.95, sem })} fill={cor} /><Cachinhos pts={espalhar(x, y, r * 0.72, r * 0.6, dois ? 7 : 12, sem)} r={rCacho(tx, 1.1)} cor={sombra} sem={sem} op={0.45} /></g>;
        const faixa = misturar(cor, '#ffffff', 0.4);
        return { atras: <g>{dois ? [-1, 1].map(l => bola(cx + l * (w * 0.44 + 2), T - r * 0.1)) : bola(cx, T - r * 0.6)}</g>, frente: <g>{puxado(dois)}{dois ? [-1, 1].map(l => <path key={l} d={`M${r1(cx + l * w * 0.24)} ${r1(T + 1.4)}q${l * 2.4} 0.6 ${l * 4} 3`} stroke={faixa} strokeWidth={1.4} fill="none" strokeLinecap="round" />) : <path d={`M${r1(cx - w * 0.24)} ${r1(T + 1.6)}Q${cx} ${r1(T - 1.4)} ${r1(cx + w * 0.24)} ${r1(T + 1.6)}`} stroke={faixa} strokeWidth={1.6} fill="none" strokeLinecap="round" />}</g> };
      }
      case 'rabo_baixo': case 'rabo_lateral': {
        const lateral = estilo === 'rabo_lateral', fim = cy + (infancia ? 17 : lateral ? 27 : 31) * (idoso ? 0.85 : 1), y0 = lateral ? cy - 4 : cy + 8, x0 = lateral ? R + 0.6 : R - 3, g = (crespa(tex) ? 5 : 3.6) * dens;
        const rabo: Pt[] = [{ x: x0 - 1, y: y0, t: 0 }, { x: x0 + 2.4, y: y0 - 0.6, t: 0 }, { x: x0 + 3 + g, y: y0 + 8 }, { x: x0 + 2 + g, y: fim - 6 }, { x: x0 - 0.6, y: fim, t: 1 }, { x: x0 - 2.4, y: fim - 7 }, { x: x0 - 0.4, y: y0 + 8 }];
        const desenho = <g><path d={ct(rabo, 0.95)} fill={lateral ? cor : escuro} />{!crespa(tex) && <Fios d={[`M${r1(x0 + 1.4)} ${r1(y0 + 4)}Q${r1(x0 + 4)} ${r1(y0 + 14)} ${r1(x0 + 1)} ${r1(fim - 5)}`]} cor={brilho} op={0.55} />}<rect x={r1(x0 - 1.4)} y={r1(y0 - 0.4)} width={4.2} height={2.2} rx={1} fill={misturar(cor, '#ffffff', 0.4)} /></g>;
        return lateral ? { frente: <g>{puxado(false)}{desenho}</g> } : { atras: null, frente: <g>{puxado(true)}{desenho}</g> };
      }
      case 'rabo_bolhas': {
        const y0 = T - 1, n = infancia ? 3 : 4, el = misturar(cor, '#ffffff', 0.45);
        const pts = Array.from({ length: n }, (_, k) => ({ x: R + 0.4 + Math.sin((k / n) * Math.PI) * 2.6, y: y0 + 8 + k * 8.6 }));
        return { atras: <g><path d={curva([{ x: cx, y: T + 1 }, { x: cx + 4, y: T - 5 }, { x: R - 2, y: T - 4 }, { x: R + 5, y: y0 + 6 }, { x: R - 1, y: y0 + 8 }, { x: cx + 8, y: T + 2 }])} fill={escuro} />{pts.map((q, k) => <g key={k}><path d={contorno(Array.from({ length: 10 }, (_, z) => { const a = (z / 10) * Math.PI * 2; return { x: q.x + Math.cos(a) * 5 * dens, y: q.y + Math.sin(a) * 5.2, t: 0.6 }; }), tex, { esc: 0.6, sem })} fill={escuro} /><rect x={r1(q.x - 1.8)} y={r1(q.y + 4)} width={3.6} height={1.5} rx={0.7} fill={el} /></g>)}</g>, frente: <g>{puxado(false)}<rect x={cx - 0.6} y={r1(T - 2)} width={4.6} height={2.2} rx={1} fill={el} /></g> };
      }
      case 'duas_trancas': {
        const marca = misturar(cor, '#000000', 0.45), fim = cy + (infancia ? 19 : 32) * (idoso ? 0.85 : 1);
        return { frente: <g>{puxado(true)}{[-1, 1].map(l => <g key={l}><path d={`M${r1(cx + l * (w / 2 - 2.4))} ${r1(cy - 6)}Q${r1(cx + l * (w / 2 + 2.6))} ${r1(cy)} ${r1(cx + l * (w / 2 + 1.4))} ${r1(cy + 7)}L${r1(cx + l * (w / 2 - 1.6))} ${r1(cy + 6)}Z`} fill={cor} /><Cordao k={l} tipo="tranca" x0={cx + l * (w / 2)} y0={cy + 5} qx={cx + l * (w / 2 + 2.6)} qy={cy + 16} x1={cx + l * (w / 2 - 1.4)} y1={fim} larg={4.6} cor={cor} marca={marca} /></g>)}</g> };
      }
      case 'tranca_coroa': {
        const marca = misturar(cor, '#000000', 0.45);
        return { frente: <g>{puxado(false)}{[-1, 1].map(l => <Cordao key={l} k={l} tipo="tranca" x0={cx + l * (w / 2 - 0.4)} y0={cy - 5} qx={cx + l * (w / 2 - 1)} qy={T - 1} x1={cx} y1={T + 0.4} larg={4.8} cor={cor} marca={marca} ponta={1} />)}</g> };
      }
      case 'trancas_coque': {
        const marca = misturar(cor, '#000000', 0.45), y = T - 4.4 * dens, r = 6.6 * dens;
        return { atras: <g><circle cx={cx} cy={r1(y)} r={r1(r)} fill={escuro} />{[0, 1, 2, 3].map(k => <Cordao key={k} k={k} tipo="tranca" x0={cx - r} y0={y + 3 - k * 2.4} qx={cx} qy={y - 3 - k * 2.2} x1={cx + r} y1={y + 3 - k * 2.4} larg={2.6} cor={cor} marca={marca} ponta={1} />)}</g>, frente: <g><path d={curva(calota(0.9, 1.4, { costeleta: 0, t: 0 }))} fill={escuro} />{Array.from({ length: 9 }, (_, k) => { const f0 = (k - 4) / 4; const q = pontoNaLinha(testa({ t: 0 }), cx + f0 * w * 0.42); return <Cordao key={k} k={k} tipo="tranca" x0={q.x} y0={q.y - 0.4} qx={cx + f0 * w * 0.34} qy={(q.y + T) / 2 - 1} x1={cx + f0 * 4} y1={T + 0.4} larg={2.4} cor={cor} marca={marca} ponta={0.9} />; })}</g> };
      }
      case 'coque_bailarina': {
        const r = 5.6 * dens, y = T - r * 0.55;
        return { atras: <g><circle cx={cx} cy={r1(y)} r={r1(r)} fill={cor} /><circle cx={cx} cy={r1(y)} r={r1(r * 0.62)} fill="none" stroke={sombra} strokeWidth={0.7} opacity={0.6} /><path d={`M${r1(cx - r * 0.8)} ${r1(y - 1)}Q${cx} ${r1(y - r * 1.1)} ${r1(cx + r * 0.8)} ${r1(y - 1)}`} stroke={brilho} strokeWidth={0.7} fill="none" opacity={0.6} /></g>, frente: <g>{puxado(false)}<path d={`M${r1(cx - 4.4)} ${r1(T + 0.8)}Q${cx} ${r1(T - 1.4)} ${r1(cx + 4.4)} ${r1(T + 0.8)}`} stroke={misturar(cor, '#ffffff', 0.45)} strokeWidth={1.4} fill="none" strokeLinecap="round" /></g> };
      }
      case 'laco': {
        const l = longo({ fim: cy + (infancia ? 16 : 30) * (idoso ? 0.85 : 1), abre: 4.6, franja: 'puxado' }), y = T - 1.4, fita = '#b5384a';
        return { atras: <g>{l.atras}{[-1, 1].map(s => <path key={s} d={`M${cx} ${r1(y)}Q${r1(cx + s * 5)} ${r1(y - 7)} ${r1(cx + s * 9.4)} ${r1(y - 4)}Q${r1(cx + s * 10)} ${r1(y + 1.6)} ${r1(cx + s * 5)} ${r1(y + 2.4)}Z`} fill={fita} />)}</g>, frente: <g>{l.frente}<ellipse cx={cx} cy={r1(y + 0.4)} rx={2.2} ry={1.8} fill={misturar(fita, '#000000', 0.25)} /></g> };
      }
      default: return null;
    }
  }
}

/** O que fica ATRÁS da cabeça e do corpo (o comprimento, o volume de trás). */
export function CabeloAtras(p: CabeloProps) {
  return desenharCabelo(p).atras ?? null;
}

/** O que fica NA FRENTE (o topo, a franja, as mechas que caem ao lado do rosto). */
export function CabeloFrente(p: CabeloProps) {
  return desenharCabelo(p).frente ?? null;
}

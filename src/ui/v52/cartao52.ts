/**
 * VIDA 52 · O CARTÃO DA VIDA — na tela do fim, a vida inteira num cartão para compartilhar: o nome, os anos, a causa, a
 * profissão, o que deixou em dinheiro, a família, o que marcou. A imagem é feita NO APARELHO (canvas → PNG): nada sai
 * daqui a não ser pelo compartilhar do próprio sistema (ou o download do arquivo). Sem serviço externo, sem rede.
 *
 *   dadosDoCartao52    o que o cartão diz (puro: lido da vida, como o resto da tela do fim)
 *   desenharCartao52   o desenho no canvas (1080 × 1350, o retrato vertical das redes)
 *   imagemDoCartao52   o PNG (com o retrato da pessoa, quando o SVG da tela pode ser copiado)
 *   compartilhar52     o compartilhar do sistema com o arquivo; sem ele, o download
 */
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { nomeLugar } from '../../motor/dados/lugares';
import { patrimonio } from '../../motor/sistemas/dinheiro';
import { fim57 } from '../../motor/v57/dinheiro/contas57';
import { marcaDev57 } from '../../motor/v57/dev/marca57';
import { trajetoriasDaVida } from '../../motor/sistemas/legado';
import { oficioDaVida55 } from '../../motor/v55/legado/legado55';
import { tracosMarcantes } from '../../motor/personalidade';
import { retrospectiva } from '../../motor/sistemas/retrospectiva';
import { flex } from '../../motor/texto';
import { dinheiroCurto } from '../apresentar';

export interface DadosDoCartao52 {
  nome: string;
  anos: string;
  idade: number;
  geracao?: number;
  /** "Nascida em Recife. Morreu aos 81 anos, de infarto, em Lisboa." */
  vida: string;
  profissao?: string;
  /** O dinheiro: o que deixou (ou a dívida, ou nada). */
  dinheiro: string;
  dinheiroValor: number;
  familia: string;
  marcas: string[];
  tracos: string[];
  /** "Lembrado como" / "Lembrada como" (a concordância com quem morreu). */
  lembrado: string;
  /** Os números grandes do cartão (rótulo, valor). */
  numeros: [string, string][];
  /** VIDA 57: a vida montada no modo dev diz isso no rodapé do cartão. */
  montada?: string;
}

const cortar = (t: string, n: number) => (t.length <= n ? t : `${t.slice(0, n - 1).replace(/[\s,;.—-]+\S*$/, '')}…`);

export function dadosDoCartao52(v: Vida): DadosDoCartao52 {
  const g = v.eu.tratamento ?? v.eu.genero;
  const i = idade(v);
  // O ofício da vida (os anos de emprego, o mandato, o crime): a mesma conta da tela do fim.
  const principal = oficioDaVida55(v, trajetoriasDaVida(v));
  const bruto = patrimonio(v);
  // VIDA 57: o mesmo número da tela final e da partilha (o que as pessoas receberam).
  const liq = bruto < -1000 ? bruto : fim57(v).deixou;
  const dinheiro = liq > 1000 ? `Deixou ${dinheiroCurto(liq)}` : liq < -1000 ? `Morreu devendo ${dinheiroCurto(-liq)}` : 'Não deixou bens';
  const vinc = Object.values(v.vinculos);
  const nFilhos = vinc.filter(x => x.parentesco === 'filho').length;
  const netos = vinc.filter(x => x.parentesco === 'neto').length;
  const cidades = new Set(v.biografia.filter(e => e.tema === 'lugar' && /mudou-se/i.test(e.texto)).map(e => e.texto)).size;
  const familia = nFilhos === 0 ? 'Sem filhos' : `${nFilhos} ${nFilhos === 1 ? 'filho' : 'filhos'}${netos ? ` · ${netos} ${netos === 1 ? 'neto' : 'netos'}` : ''}`;
  const causa = v.morte?.causa ? `, ${v.morte.causa}` : '';
  return {
    nome: `${v.eu.nome} ${v.eu.sobrenome}`.trim(),
    anos: `${anoDe(v.eu.tNasc)} — ${anoDe(v.morte?.t ?? v.t)}`,
    idade: i,
    geracao: v.linhagem?.geracoes.length ? v.linhagem.geracoes.length + 1 : undefined,
    ...(marcaDev57(v) ? { montada: marcaDev57(v) } : {}),
    vida: `${flex(g, 'Nascido', 'Nascida', 'Nascide')} em ${nomeLugar(v.eu.municipioNatal)}. Morreu aos ${i} anos${causa}, em ${nomeLugar(v.moradia.municipioId)}.`,
    profissao: principal ? principal.charAt(0).toUpperCase() + principal.slice(1) : undefined,
    dinheiro, dinheiroValor: liq,
    familia,
    marcas: retrospectiva(v).slice(0, 4).map(t => cortar(t, 120)),
    tracos: tracosMarcantes(v).slice(0, 3),
    lembrado: flex(g, 'Lembrado', 'Lembrada', 'Lembrade'),
    numeros: [
      ['anos vividos', String(i)],
      ['patrimônio final', liq > 1000 ? dinheiroCurto(liq) : liq < -1000 ? `−${dinheiroCurto(-liq)}` : '—'],
      ['filhos', String(nFilhos)],
      ['mudanças de cidade', String(cidades)]
    ]
  };
}

// ------------------------------------------------------------------------------------------------ o desenho
export const LARGURA52 = 1080;
export const ALTURA52 = 1350;
const PAPEL = '#f6f1e7', TINTA = '#1f1a14', SUAVE = '#6b5f50', ACENTO = '#9a3b26', LINHA = '#d9cdb8';
const SERIFA = "'Newsreader', Georgia, 'Times New Roman', serif";
const SANS = "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif";

/** Quebra o texto em linhas que cabem na largura (palavra a palavra). */
export function quebrar52(ctx: Pick<CanvasRenderingContext2D, 'measureText'>, texto: string, largura: number, maxLinhas = 99): string[] {
  const out: string[] = [];
  let atual = '';
  for (const p of texto.split(/\s+/).filter(Boolean)) {
    const tenta = atual ? `${atual} ${p}` : p;
    if (ctx.measureText(tenta).width <= largura || !atual) atual = tenta;
    else { out.push(atual); atual = p; }
  }
  if (atual) out.push(atual);
  if (out.length > maxLinhas) { const r = out.slice(0, maxLinhas); r[maxLinhas - 1] = `${r[maxLinhas - 1].replace(/\s+\S*$/, '')}…`; return r; }
  return out;
}

/** Desenha o cartão inteiro; `retrato` (opcional) é a imagem do rosto já carregada. */
export function desenharCartao52(ctx: CanvasRenderingContext2D, d: DadosDoCartao52, retrato?: CanvasImageSource): void {
  const W = LARGURA52, H = ALTURA52, M = 84;
  ctx.fillStyle = PAPEL; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = LINHA; ctx.lineWidth = 3; ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.textBaseline = 'alphabetic';
  // O cabeçalho: VIDA, a geração
  ctx.fillStyle = ACENTO; ctx.font = `600 26px ${SANS}`; ctx.textAlign = 'left';
  ctx.fillText('V I D A', M, 112);
  ctx.textAlign = 'right'; ctx.fillStyle = SUAVE; ctx.font = `500 24px ${SANS}`;
  ctx.fillText(d.geracao ? `${d.geracao}ª geração da família` : 'uma vida', W - M, 112);
  // O retrato (círculo) e o nome
  let y = 150;
  const R = 120, cx = W / 2;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, y + R, R, 0, Math.PI * 2); ctx.closePath();
  ctx.fillStyle = '#e8dcc6'; ctx.fill();
  if (retrato) { ctx.clip(); try { ctx.drawImage(retrato, cx - R, y, R * 2, R * 2); } catch { /* sem o rosto, o círculo fica */ } }
  ctx.restore();
  ctx.strokeStyle = ACENTO; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, y + R, R + 6, 0, Math.PI * 2); ctx.stroke();
  y += R * 2 + 78;
  ctx.textAlign = 'center'; ctx.fillStyle = TINTA;
  let tam = 68; ctx.font = `500 ${tam}px ${SERIFA}`;
  while (ctx.measureText(d.nome).width > W - 2 * M && tam > 40) { tam -= 4; ctx.font = `500 ${tam}px ${SERIFA}`; }
  ctx.fillText(d.nome, cx, y);
  y += 54; ctx.fillStyle = ACENTO; ctx.font = `400 40px ${SERIFA}`; ctx.fillText(d.anos, cx, y);
  y += 48; ctx.fillStyle = SUAVE; ctx.font = `italic 400 29px ${SERIFA}`;
  for (const l of quebrar52(ctx, d.vida, W - 2 * M - 40, 2)) { ctx.fillText(l, cx, y); y += 38; }
  // A profissão
  if (d.profissao) { y += 6; ctx.fillStyle = TINTA; ctx.font = `600 27px ${SANS}`; ctx.fillText(d.profissao, cx, y); y += 20; }
  // Os números (quatro colunas)
  y += 34; ctx.strokeStyle = LINHA; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(M, y); ctx.lineTo(W - M, y); ctx.stroke();
  const col = (W - 2 * M) / d.numeros.length;
  d.numeros.forEach(([rot, val], k) => {
    const x = M + col * k + col / 2;
    let t = 46; ctx.font = `600 ${t}px ${SERIFA}`;
    while (ctx.measureText(val).width > col - 16 && t > 26) { t -= 3; ctx.font = `600 ${t}px ${SERIFA}`; }
    ctx.fillStyle = k === 1 ? (d.dinheiroValor < -1000 ? '#8f2d2d' : ACENTO) : TINTA; ctx.fillText(val, x, y + 70);
    ctx.fillStyle = SUAVE; ctx.font = `500 20px ${SANS}`; ctx.fillText(rot.toUpperCase(), x, y + 104);
  });
  y += 136; ctx.beginPath(); ctx.moveTo(M, y); ctx.lineTo(W - M, y); ctx.stroke();
  // O dinheiro e a família, em frase
  y += 54; ctx.fillStyle = TINTA; ctx.font = `500 30px ${SERIFA}`;
  ctx.fillText(`${d.dinheiro} · ${d.familia}`, cx, y);
  // O que marcou
  y += 62; ctx.textAlign = 'left'; ctx.fillStyle = ACENTO; ctx.font = `600 22px ${SANS}`; ctx.fillText('O QUE MARCOU ESTA VIDA', M, y);
  y += 44; ctx.font = `400 29px ${SERIFA}`;
  const limite = H - 190;
  for (const m of d.marcas) {
    const linhas = quebrar52(ctx, m, W - 2 * M - 34, 3);
    if (y + linhas.length * 38 > limite) break;
    ctx.fillStyle = ACENTO; ctx.fillText('•', M, y);
    ctx.fillStyle = TINTA; linhas.forEach((l, k) => ctx.fillText(l, M + 34, y + k * 38));
    y += linhas.length * 38 + 16;
  }
  // Os traços e o rodapé
  ctx.textAlign = 'center';
  if (d.tracos.length) { ctx.fillStyle = SUAVE; ctx.font = `italic 400 27px ${SERIFA}`; ctx.fillText(`${d.lembrado} como ${d.tracos.join(', ').replace(/, ([^,]*)$/, ' e $1')}.`, cx, H - 128); }
  ctx.fillStyle = SUAVE; ctx.font = `500 21px ${SANS}`; ctx.fillText(d.montada ? 'Uma vida montada no VIDA (modo dev)' : 'Uma vida vivida no VIDA', cx, H - 72);
}

/** Copia o SVG do retrato (com as cores calculadas) para uma imagem que o canvas desenha. */
export function imagemDoSvg52(svg: SVGSVGElement): Promise<HTMLImageElement | undefined> {
  return new Promise(resolve => {
    // Um navegador que não carrega SVG como imagem não segura o cartão: sem o rosto em 2 s, o cartão sai sem ele.
    const limite = setTimeout(() => resolve(undefined), 2000);
    const fim = (x: HTMLImageElement | undefined) => { clearTimeout(limite); resolve(x); };
    try {
      const copia = svg.cloneNode(true) as SVGSVGElement;
      const orig = svg.querySelectorAll('*'), dest = copia.querySelectorAll('*');
      orig.forEach((el, k) => {
        const cs = getComputedStyle(el);
        const alvo = dest[k] as SVGElement | undefined;
        if (!alvo) return;
        for (const p of ['fill', 'stroke', 'opacity', 'stroke-width', 'fill-opacity', 'stroke-opacity'] as const) {
          const val = cs.getPropertyValue(p);
          if (val) alvo.style.setProperty(p, val);
        }
      });
      copia.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      copia.setAttribute('width', '480'); copia.setAttribute('height', '480');
      const txt = new XMLSerializer().serializeToString(copia);
      const img = new Image();
      img.onload = () => fim(img);
      img.onerror = () => fim(undefined);
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(txt)}`;
    } catch { fim(undefined); }
  });
}

/** O PNG do cartão. */
export async function imagemDoCartao52(d: DadosDoCartao52, svg?: SVGSVGElement | null): Promise<Blob> {
  try { await document.fonts?.ready; } catch { /* as fontes do sistema servem */ }
  const rosto = svg ? await imagemDoSvg52(svg) : undefined;
  const c = document.createElement('canvas');
  c.width = LARGURA52; c.height = ALTURA52;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('sem canvas');
  desenharCartao52(ctx, d, rosto);
  return new Promise((ok, erro) => c.toBlob(b => (b ? ok(b) : erro(new Error('sem imagem'))), 'image/png'));
}

export const nomeDoArquivo52 = (d: DadosDoCartao52) =>
  `vida-${d.nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cartao'}.png`;

/** O compartilhar do sistema (com o arquivo); sem ele, baixa o PNG. Devolve o que aconteceu. */
export async function compartilhar52(blob: Blob, d: DadosDoCartao52, soBaixar = false): Promise<'compartilhado' | 'baixado' | 'cancelado'> {
  const arquivo = new File([blob], nomeDoArquivo52(d), { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (x: ShareData) => boolean };
  if (!soBaixar && nav.share && nav.canShare?.({ files: [arquivo] })) {
    try {
      await nav.share({ files: [arquivo], title: `A vida de ${d.nome}`, text: `${d.nome} (${d.anos}) — ${d.dinheiro.toLowerCase()}. Uma vida vivida no VIDA.` });
      return 'compartilhado';
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return 'cancelado';
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = arquivo.name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'baixado';
}

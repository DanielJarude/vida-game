/** VIDA 70 · a imagem do livro (1080 × 1350), feita no aparelho: a capa, a frase, as conquistas. Nada sai daqui sozinho. */
import type { LivroDaVida70 } from '../../motor/sistemas/livroDaVida70';
import { imagemDoSvg52, quebrar52 } from '../v52/cartao52';

const SERIFA = "'Newsreader', Georgia, 'Times New Roman', serif", SANS = "'Inter', system-ui, 'Segoe UI', sans-serif";
export function desenharLivro70(x: CanvasRenderingContext2D, l: LivroDaVida70, rosto?: CanvasImageSource): void {
  const W = 1080, H = 1350, cx = 572;
  x.fillStyle = '#f6efe0'; x.fillRect(0, 0, W, H); x.fillStyle = '#5a2230'; x.fillRect(0, 0, 64, H); x.fillStyle = '#42161f'; x.fillRect(64, 0, 10, H);
  x.textBaseline = 'alphabetic'; x.textAlign = 'center';
  x.save(); x.beginPath(); x.arc(cx, 260, 150, 0, Math.PI * 2); x.closePath(); x.fillStyle = '#e8dcc6'; x.fill();
  if (rosto) { x.clip(); try { x.drawImage(rosto, cx - 150, 110, 300, 300); } catch { /* sem o rosto, o círculo fica */ } }
  x.restore();
  x.fillStyle = '#2b1d1a'; let t = 78; x.font = `600 ${t}px ${SERIFA}`;
  while (x.measureText(l.nome).width > 860 && t > 40) { t -= 4; x.font = `600 ${t}px ${SERIFA}`; }
  x.fillText(l.nome, cx, 510);
  x.fillStyle = '#5a2230'; x.font = `400 40px ${SERIFA}`; x.fillText(l.anos, cx, 566);
  x.fillStyle = '#6a5348'; x.font = `italic 400 32px ${SERIFA}`; let y = 622;
  for (const s of quebrar52(x, l.linha, 840, 2)) { x.fillText(s, cx, y); y += 42; }
  y += 24; x.strokeStyle = '#d6c7a8'; x.lineWidth = 2; x.beginPath(); x.moveTo(150, y); x.lineTo(W - 84, y); x.stroke(); y += 62;
  x.textAlign = 'left'; x.fillStyle = '#5a2230'; x.font = `600 24px ${SANS}`;
  const linhas = l.conquistas.length ? l.conquistas.slice(-7).map(c => `${c.ano}  ${c.texto}`) : l.capitulos.map(c => c.titulo);
  x.fillText(l.conquistas.length ? 'AS CONQUISTAS' : 'OS CAPÍTULOS', 150, y); y += 52;
  x.fillStyle = '#2b1d1a'; x.font = `400 31px ${SERIFA}`;
  for (const s of linhas) { const q = quebrar52(x, s, 840, 2); if (y + q.length * 40 > H - 120) break; for (const k of q) { x.fillText(k, 150, y); y += 40; } y += 16; }
  x.textAlign = 'center'; x.fillStyle = '#6a5348'; x.font = `500 23px ${SANS}`; x.fillText(l.desafio?.cumprido ? `Vida Desafio cumprida: ${l.desafio.titulo}` : 'O livro de uma vida vivida no VIDA', cx, H - 58);
}
export async function imagemDoLivro70(l: LivroDaVida70, svg?: SVGSVGElement | null): Promise<Blob> {
  try { await document.fonts?.ready; } catch { /* as fontes do sistema servem */ }
  const rosto = svg ? await imagemDoSvg52(svg) : undefined;
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const x = c.getContext('2d'); if (!x) throw new Error('sem canvas');
  desenharLivro70(x, l, rosto);
  return new Promise((ok, erro) => c.toBlob(b => (b ? ok(b) : erro(new Error('sem imagem'))), 'image/png'));
}
export async function compartilharArquivo70(blob: Blob, nome: string, soBaixar: boolean): Promise<'compartilhado' | 'baixado' | 'cancelado'> {
  const arq = new File([blob], `livro-${nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'da-vida'}.png`, { type: 'image/png' });
  if (!soBaixar && navigator.share && navigator.canShare?.({ files: [arq] })) {
    try { await navigator.share({ files: [arq], title: `O livro de ${nome}` }); return 'compartilhado'; } catch (e) { if ((e as Error).name === 'AbortError') return 'cancelado'; }
  }
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = arq.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'baixado';
}

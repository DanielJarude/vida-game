/**
 * 12.8.1 — OS VINHOS: o estilo de cada um e o desenho da garrafa. A loja é a da forma comum (`v69/loja/Colecao69`).
 */
import type { OfertaDeColecao } from '../../../motor/sistemas/colecao';
import { pecaDeColecao, type EstiloDeVinho } from '../../../motor/dados/colecionaveis';

export const estiloDoVinho = (o: Pick<OfertaDeColecao, 'pecaId'>): EstiloDeVinho => pecaDeColecao(o.pecaId)?.estilo ?? 'tinto';

/** A garrafa de cada estilo (o vidro, o líquido, o rótulo, a cápsula); a caixa de madeira na frente quando é caixa. */
const GARRAFA: Record<EstiloDeVinho, { vidro: string; capsula: string; rotulo: string; corpo: string; liquido?: string }> = {
  tinto: { vidro: '#2a3a28', capsula: '#7a1f2a', rotulo: '#efe6d2', corpo: 'M24 34c0-8 4-10 4-16V6h4v12c0 6 4 8 4 16v74q0 4-4 4h-4q-4 0-4-4z' },
  branco: { vidro: '#c9d39a', capsula: '#c9a23a', rotulo: '#f6f2e6', corpo: 'M23 44c0-12 5-18 5-26V6h4v12c0 8 5 14 5 26v64q0 4-4 4h-6q-4 0-4-4z', liquido: '#e9dc8e' },
  rose: { vidro: '#f3e3e1', capsula: '#d97a8a', rotulo: '#ffffff', corpo: 'M23 40c0-10 5-14 5-22V6h4v12c0 8 5 12 5 22v68q0 4-4 4h-6q-4 0-4-4z', liquido: '#f0a7ae' },
  espumante: { vidro: '#1f3324', capsula: '#d8b65a', rotulo: '#f2ead8', corpo: 'M21 48c0-14 6-20 6-30V4h6v14c0 10 6 16 6 30v60q0 4-4 4h-10q-4 0-4-4z' },
  fortificado: { vidro: '#3a2416', capsula: '#5b1420', rotulo: '#e8dcc0', corpo: 'M22 40c0-8 5-12 5-20V8h6v12c0 8 5 12 5 20v68q0 4-4 4h-8q-4 0-4-4z' }
};
export function GarrafaDeVinho({ estilo, caixa, rotulo }: { estilo: EstiloDeVinho; caixa?: boolean; rotulo: string }) {
  const g = GARRAFA[estilo];
  const garrafa = (dx: number) => (
    <g transform={`translate(${dx} 0)`}>
      <path d={g.corpo} fill={g.vidro} stroke="#1b1a18" strokeWidth={0.8} strokeOpacity={0.5} />
      {g.liquido && <path d="M25 70h10v38q0 2-2 2h-6q-2 0-2-2z" fill={g.liquido} opacity={0.75} />}
      <path d="M27.4 5h5.2v14h-5.2z" fill={g.capsula} />
      {estilo === 'espumante' && <path d="M26 4h8v24c-2 2-6 2-8 0z" fill={g.capsula} />}
      {estilo === 'fortificado' && <path d="M26 8q4-4 8 0v6q-4 3-8 0z" fill={g.capsula} />}
      <rect x={24.5} y={68} width={11} height={22} rx={1} fill={g.rotulo} />
      <path d="M26.5 74h7M26.5 78h7M27.5 84h5" stroke={g.capsula} strokeWidth={1} />
      <path d="M27 40v22" stroke="#ffffff" strokeWidth={1.4} opacity={0.25} strokeLinecap="round" />
    </g>
  );
  return (
    <svg className="garrafa-vinho" viewBox="0 0 90 120" width={84} height={112} role="img" aria-label={rotulo} data-estilo={estilo}>
      <ellipse cx={45} cy={114} rx={caixa ? 38 : 13} ry={3} fill="#000000" opacity={0.15} />
      {caixa ? <>{garrafa(-3)}{garrafa(15)}{garrafa(33)}<rect x={10} y={84} width={70} height={28} rx={1.5} fill="#b98a5a" stroke="#7a5534" strokeWidth={0.8} /><path d="M10 93h70M10 102h70M33 84v28M57 84v28" stroke="#8f6640" strokeWidth={0.7} /></> : garrafa(15)}
    </svg>
  );
}

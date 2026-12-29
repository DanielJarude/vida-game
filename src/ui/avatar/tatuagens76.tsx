/** VIDA 76 · a arte das tatuagens que as conquistas liberam. Caixa nativa (o lado maior mede 20): contorno em `tinta`, cor por `cor`. */
import type { ReactNode } from 'react';
import { AMARELO, atalhos, AZUL, BRANCO, CELESTE, CREME, estrela, f, LARANJA, noCirculo, OURO, ROXO, VERDE, VERMELHO, type PincelDaTatuagem13 } from './tatuagens13Base';

export function desenho76(id: string, p: PincelDaTatuagem13): ReactNode | undefined {
  if (!id.startsWith('cq76_')) return undefined;
  const { tinta, cor, W, H } = p, { L, C } = atalhos(p), cx = W / 2, cy = H / 2;
  switch (id.slice(5)) {
    case 'cinco_vidas': return <g>
      {[0, 1, 2, 3, 4].map(k => { const x = 2.4 + k * 3.8, h = [6.4, 8, 9.4, 7.4, 5.4][k], y = H - 2 - h; return <g key={k}>
        <rect x={f(x - 1.1)} y={f(y)} width={2.2} height={f(h)} rx={0.4} fill={cor([CREME, VERMELHO, AZUL, VERDE, ROXO][k])} {...C(0.4)} />
        <path d={`M${f(x)} ${f(y)} v-0.8`} {...L(0.35)} /><path d={`M${f(x)} ${f(y - 3.4)} q1.5 1.7 0 2.7 q-1.5 -1 0 -2.7 Z`} fill={cor(AMARELO)} {...C(0.35)} />
      </g>; })}<path d={`M0.4 ${f(H - 1.8)} H19.6`} {...L(0.5)} /></g>;
    case 'cedo': return <g>
      <circle cx={cx} cy={14.4} r={4.6} fill={cor(AMARELO)} opacity={0.35} />{noCirculo(cx, 14.4, 6, 9).map(([x, y], k) => <path key={k} d={`M${f(cx + (x - cx) * 0.86)} ${f(14.4 + (y - 14.4) * 0.86)} L${x} ${y}`} {...L(0.35)} />)}
      <path d="M9.4 7.4 Q2 3.4 1.6 8.4 Q3 12.4 9.2 10.4 Z M10.6 7.4 Q18 3.4 18.4 8.4 Q17 12.4 10.8 10.4 Z" fill={cor(CELESTE)} {...C(0.45)} />
      <ellipse cx={cx} cy={14} rx={2.3} ry={3.8} fill={cor(AMARELO)} {...C(0.5)} /><path d="M7.9 12.8 H12.1 M7.8 14.6 H12.2" {...L(0.35)} /><ellipse cx={cx} cy={8.8} rx={2} ry={2.5} fill={cor(LARANJA)} {...C(0.5)} />
      <circle cx={cx} cy={5.4} r={1.6} fill={tinta} /><path d="M9.2 4.2 Q8 2 6.6 2 M10.8 4.2 Q12 2 13.4 2" {...L(0.4)} /></g>;
    case 'adotar': return <g>
      <path d={`M0.6 2 Q5 1.6 7.4 ${f(cy)} Q10 ${f(H - 1)} 12.6 ${f(cy)} Q10 1.4 7.4 ${f(cy)} Q5 ${f(H - 1.6)} 0.6 ${f(H - 2)}`} fill="none" stroke={cor(VERMELHO)} strokeWidth={1.1 * p.traco} strokeLinecap="round" />
      <path d={`M19.4 2 Q15 1.6 12.6 ${f(cy)} Q10 ${f(H - 2.4)} 7.4 ${f(cy)} Q10 3 12.6 ${f(cy)} Q15 ${f(H - 1.6)} 19.4 ${f(H - 2)}`} fill="none" stroke={cor(AZUL)} strokeWidth={1.1 * p.traco} strokeLinecap="round" />
      <circle cx={0.9} cy={2} r={0.7} fill={tinta} /><circle cx={0.9} cy={H - 2} r={0.7} fill={tinta} /><circle cx={19.1} cy={2} r={0.7} fill={tinta} /><circle cx={19.1} cy={H - 2} r={0.7} fill={tinta} /></g>;
    case 'bicho': return <g>
      <path d={estrela(cx, 4, 3.4, 5, 1.45)} fill={cor(OURO)} {...C(0.5)} />
      <path d={`M${f(cx)} 12.2 Q${f(cx + 2.4)} 12.2 ${f(cx + 3.7)} 15.4 Q${f(cx + 4.4)} 18.6 ${f(cx + 1.4)} 18.2 Q${f(cx)} 17.8 ${f(cx - 1.4)} 18.2 Q${f(cx - 4.4)} 18.6 ${f(cx - 3.7)} 15.4 Q${f(cx - 2.4)} 12.2 ${f(cx)} 12.2 Z`} fill={tinta} />
      {[[-4.9, 13, -24], [-1.9, 10.2, -8], [1.9, 10.2, 8], [4.9, 13, 24]].map(([x, y, g], k) => <ellipse key={k} cx={0} cy={0} rx={1.2} ry={1.7} fill={tinta} transform={`translate(${f(cx + x)} ${y}) rotate(${g})`} />)}</g>;
    case 'obra': return <g>
      <circle cx={9} cy={11} r={8} fill={cor('#2a2a30')} {...C(0.5)} />{[6.6, 5.4, 4.2].map(r => <circle key={r} cx={9} cy={11} r={r} fill="none" stroke={cor(CREME)} strokeWidth={0.25} opacity={0.7} />)}
      <circle cx={9} cy={11} r={2.7} fill={cor(VERMELHO)} {...C(0.4)} /><circle cx={9} cy={11} r={0.5} fill={cor(BRANCO)} />
      <path d="M12.6 8.8 Q13 3 19.4 0.6 Q19 7 13.8 9.6 L11.8 12.4" fill={cor(CREME)} {...C(0.5)} /><path d="M12.4 10.6 Q14.6 5.6 18.6 1.6 M14 7.6 L15.8 7.8 M15.2 5.6 L17.2 5.6" {...L(0.35)} /></g>;
    case 'vinte_paises': return <g>
      <circle cx={cx} cy={cy} r={8} fill={cor(CELESTE)} {...C(0.6)} />
      <path d="M5 6 Q8 3.6 10 5 Q11 7 8.6 8.2 Q8.6 10.4 6.8 10 Q4 9 5 6 Z M12 9 Q15.6 8 16.4 11 Q15 15 12.8 14.6 Q12.8 12 11.6 11 Z M7 13 Q9 12.4 9.6 14.4 Q9 16.6 7.8 16 Z" fill={cor(VERDE)} {...C(0.35)} />
      <path d="M1 13.4 Q10 3.4 19 6.6" fill="none" stroke={cor(VERMELHO)} strokeWidth={0.9 * p.traco} strokeDasharray="1.5 1" strokeLinecap="round" /><path d="M19 6.6 L16.8 5 M19 6.6 L16.9 7.9" {...L(0.5)} /></g>;
    case 'pandemia': return <g>
      <rect x={1.6} y={1.6} width={W - 3.2} height={H - 4} fill={cor(AZUL)} {...C(0.6)} /><rect x={3.2} y={3.2} width={W - 6.4} height={H - 7.2} fill={cor(AMARELO)} {...C(0.4)} />
      <path d={`M${f(cx)} 3.2 V${f(H - 4)} M3.2 ${f(cy - 1)} H${f(W - 3.2)}`} {...L(0.6)} /><path d={`M3.2 3.2 Q5.6 6 4 ${f(cy - 1)} H3.2 Z M${f(W - 3.2)} 3.2 Q${f(W - 5.6)} 6 ${f(W - 4)} ${f(cy - 1)} H${f(W - 3.2)} Z`} fill={cor(VERMELHO)} {...C(0.35)} />
      <circle cx={cx} cy={12.2} r={1.5} fill={tinta} /><path d={`M${f(cx - 2.8)} ${f(H - 4)} q0 -2.6 2.8 -2.6 q2.8 0 2.8 2.6 Z`} fill={tinta} /><path d={`M0.6 ${f(H - 2)} H${f(W - 0.6)}`} {...L(0.9)} /></g>;
    case 'reerguer': return <g>
      <path d={`M${f(cx - 3)} 2 H${f(cx + 3)} L${f(cx + 2.2)} 5.4 Q${f(cx + 7)} 8 ${f(cx + 6)} 12.6 Q${f(cx + 5)} 17 ${f(cx + 2.8)} 18.6 H${f(cx - 2.8)} Q${f(cx - 5)} 17 ${f(cx - 6)} 12.6 Q${f(cx - 7)} 8 ${f(cx - 2.2)} 5.4 Z`} fill={cor(AZUL)} {...C(0.6)} />
      <path d={`M${f(cx - 1)} 2.2 L${f(cx + 0.6)} 6 L${f(cx - 1.4)} 9.4 L${f(cx + 1.6)} 12.6 L${f(cx - 0.4)} 18.4 M${f(cx - 1.4)} 9.4 L${f(cx - 6)} 10.6 M${f(cx + 1.6)} 12.6 L${f(cx + 5.8)} 9.2 M${f(cx + 0.6)} 15.4 L${f(cx + 4.4)} 16`} fill="none" stroke={cor(OURO)} strokeWidth={0.95 * p.traco} strokeLinejoin="round" strokeLinecap="round" /></g>;
  }
  return undefined;
}

/** VIDA 73 — a arte dos desenhos de `motor/dados/tatuagens73`. Caixa nativa (o lado maior mede 20): contorno em `tinta`, cor por `cor`. */
import type { ReactNode } from 'react';
import {
  AMARELO, AREIA, atalhos, AZUL, BRANCO, CELESTE, CINZA1, CINZA2, CINZA3, CREME, estrela, f, LARANJA, MARROM, noCirculo, ondas, OURO, PRATA, ROSA, ROXO, TERRA,
  TURQUESA, VERDE, VERDE_CLARO, VERMELHO, type PincelDaTatuagem13
} from './tatuagens13Base';

/** Coração com o meio em (x, y) e meia largura `r`. */
const coracao = (x: number, y: number, r: number) => `M${f(x)} ${f(y + r)} C${f(x - r * 1.7)} ${f(y - r * 0.1)} ${f(x - r * 0.9)} ${f(y - r * 1.2)} ${f(x)} ${f(y - r * 0.35)} C${f(x + r * 0.9)} ${f(y - r * 1.2)} ${f(x + r * 1.7)} ${f(y - r * 0.1)} ${f(x)} ${f(y + r)} Z`;
const folha = (x: number, y: number, t: number, giro: number) => ({ d: `M0 0 Q${t * 0.5} ${-t * 0.42} ${t} 0 Q${t * 0.5} ${t * 0.42} 0 0 Z`, transform: `translate(${f(x)} ${f(y)}) rotate(${giro})` });

export function desenho73(id: string, p: PincelDaTatuagem13): ReactNode | undefined {
  const { tinta, cor, W, H, texto } = p;
  const { L, C, letra } = atalhos(p);
  const cx = W / 2;
  switch (id) {
    case 'digitais_em_coracao': return <g>{[-1, 1].map(l => <g key={l} transform={`translate(${10 + l * 2.9} 9.8) rotate(${l * 38}) scale(${l} 1)`}>
      {[[4.5, 7.6], [3.6, 6.4], [2.7, 5.1], [1.8, 3.7], [0.9, 2.1]].map(([rx, ry], k) => <ellipse key={k} cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={tinta} strokeWidth={0.5 * p.traco} strokeLinecap="round" strokeDasharray={[`9 0.9 6 0.8`, `7 0.8 5 0.7`, `5 0.7 8 0.6`, `6 0.6 3 0.5`, `4 0.5`][k]} strokeDashoffset={k * 1.7 + (l > 0 ? 2.3 : 0)} />)}
    </g>)}</g>;
    case 'elefanta_e_filhote': {
      const bicho = (k: number) => <g key={k}>
        <path d="M2 11 Q1.6 4.6 7 4.4 Q8.6 2.6 10.8 3.6 Q13 4.6 12.6 7.4 Q12.6 10 13.8 10.6 L13 11.6 Q11 11 11 8.6 L10.4 8.4 L10.2 12.6 H8.2 L8 10 H5 L4.8 12.6 H2.6 Z" {...L(0.5 / (k ? 0.55 : 1))} />
        <path d="M9.4 4.4 Q6.8 4.8 7.4 7.4 Q8.8 8.6 9.8 7" {...L(0.4 / (k ? 0.55 : 1))} /><circle cx={11.2} cy={5.6} r={0.3} fill={tinta} /><path d="M2 8 Q0.8 8.4 0.6 10" {...L(0.35 / (k ? 0.55 : 1))} />
      </g>;
      return <g><g transform="translate(6 0)">{bicho(0)}</g><g transform="translate(-0.4 5.7) scale(0.55)">{bicho(1)}</g><path d={`M0.4 12.8 H19.6`} {...L(0.35)} /></g>;
    }
    case 'coracao_com_nome': return <g>
      <path d={coracao(cx, 7.6, 6.6)} fill={cor(VERMELHO)} {...C(0.6)} /><path d="M6 5.2 Q6.6 3.6 8 3.6" stroke={cor(BRANCO)} strokeWidth={0.7} fill="none" strokeLinecap="round" />
      <path d="M1 7.4 L0.4 11.4 L3 10.6 M19 7.4 L19.6 11.4 L17 10.6" fill={cor(CREME)} {...C(0.4)} /><path d="M2 6.6 Q10 9 18 6.6 V10.4 Q10 12.8 2 10.4 Z" fill={cor(CREME)} {...C(0.5)} />
      {letra((texto || 'Mãe').slice(0, 14), cx, 10.6, 2.9, { larg: Math.min(14, 1.7 * (texto || 'Mãe').slice(0, 14).length) })}
    </g>;
    case 'arvore_de_coracoes': return <g>
      <path d="M9 19 Q9.6 14 8.8 11.6 Q6.8 10.6 5 8.4 M9.1 12.4 Q9.8 9 9.6 5.4 M11 19 Q10.6 14 11.2 11.8 Q13.4 10.4 15 8 M7 9.9 Q6.6 7.6 7 5.8 M13 10.5 Q13.6 8 13 5.6" {...L(0.9)} /><path d="M6 19.4 Q8 18.4 10 19.2 Q12 18.4 14 19.4" {...L(0.5)} />
      {[[4.2, 7.6, VERMELHO], [2.8, 10.4, LARANJA], [6.8, 4.6, ROSA], [9.6, 3.2, VERMELHO], [12.8, 4.2, LARANJA], [15.6, 7, VERMELHO], [17.2, 10, ROSA], [4.6, 4.2, LARANJA], [15.4, 3.8, ROSA], [9.8, 7.4, ROSA], [12.6, 7.6, VERMELHO], [7, 8, VERMELHO]].map(([x, y, c], k) => <path key={k} d={coracao(x as number, y as number, 1.25)} fill={cor(c as string)} {...C(0.3)} />)}
    </g>;
    case 'baloes_soltos': return <g>
      {[[4.4, 6.4, 3, AZUL], [9.6, 6, 3.1, AMARELO], [7, 4, 3.3, VERMELHO]].map(([x, y, r, c], k) => <g key={k}><path d={`M${x} ${(y as number) + (r as number) * 1.25} Q${(x as number) * 0.6 + 2.6} 12 7 15.4`} {...L(0.3)} /><ellipse cx={x as number} cy={y as number} rx={r as number} ry={(r as number) * 1.2} fill={cor(c as string)} {...C(0.45)} /><path d={`M${(x as number) - 1.4} ${(y as number) - 1.6} q0.4 -1 1.3 -1.1`} stroke={cor(BRANCO)} strokeWidth={0.4} fill="none" strokeLinecap="round" /></g>)}
      <path d="M7 15.4 Q4.4 13.8 4.8 16 Q5 17 7 15.4 Q9.6 13.8 9.2 16 Q9 17 7 15.4 M7 15.4 Q6.6 17.6 7.6 19.4" {...L(0.4)} />
    </g>;
    case 'barco_de_papel': return <g>
      <path d="M10 1.6 L4.6 9 H15.4 Z" fill={cor(BRANCO)} {...C(0.5)} /><path d="M10 1.6 L10 9" {...L(0.35)} />
      <path d="M1.4 7.8 L7 9 H13 L18.6 7.8 L14.6 13.4 H5.4 Z" fill={cor(CREME)} {...C(0.5)} /><path d="M7 9 L10 13.4 L13 9" {...L(0.35)} /><path d={ondas(0.8, 19.2, 14.4, 1.2, 4)} {...L(0.5)} stroke={cor(AZUL)} /><path d={ondas(3, 17, 16, 1, 3)} {...L(0.35)} stroke={cor(AZUL)} />
    </g>;
    case 'violao_florido': return <g>
      <rect x={cx - 0.7} y={2.6} width={1.4} height={7.4} fill={cor(MARROM)} {...C(0.4)} /><path d={`M${cx - 1.1} 0.5 H${cx + 1.1} L${cx + 0.8} 2.8 H${cx - 0.8} Z`} fill={cor(TERRA)} {...C(0.4)} />
      <path d={`M${cx} 8.8 Q${cx + 3.6} 8.4 ${cx + 3} 11.4 Q${cx + 2.6} 12.6 ${cx + 3.8} 13.6 Q${cx + 5.6} 19.4 ${cx} 19.4 Q${cx - 5.6} 19.4 ${cx - 3.8} 13.6 Q${cx - 2.6} 12.6 ${cx - 3} 11.4 Q${cx - 3.6} 8.4 ${cx} 8.8 Z`} fill={cor(TERRA)} {...C(0.55)} />
      <circle cx={cx} cy={12.6} r={1.5} fill={tinta} /><path d={`M${cx - 1.6} 16.9 H${cx + 1.6}`} {...L(0.7)} /><path d={`M${cx - 0.35} 1 V16.8 M${cx + 0.35} 1 V16.8`} {...L(0.15)} />
      {[[-1.7, 11.4, ROSA], [1.6, 11.8, AMARELO], [-0.3, 10.7, VERMELHO]].map(([x, y, c], k) => <g key={k}>{noCirculo(cx + (x as number), y as number, 0.7, 5).map(([a, b], j) => <circle key={j} cx={a} cy={b} r={0.5} fill={cor(c as string)} {...C(0.18)} />)}<circle cx={cx + (x as number)} cy={y as number} r={0.35} fill={cor(OURO)} /></g>)}
      <path {...folha(cx + 2.2, 12.6, 1.9, 20)} fill={cor(VERDE)} /><path {...folha(cx - 2.2, 12.4, 1.9, 160)} fill={cor(VERDE)} />
    </g>;
    case 'disco_de_vinil': return <g>
      <circle cx={9} cy={10.6} r={8.4} fill={tinta} />{[7.2, 6.2, 5.2, 4.2].map(r => <circle key={r} cx={9} cy={10.6} r={r} fill="none" stroke={cor(CINZA2)} strokeWidth={0.18} />)}
      <circle cx={9} cy={10.6} r={2.9} fill={cor(VERMELHO)} {...C(0.3)} /><circle cx={9} cy={10.6} r={0.5} fill={cor(BRANCO)} /><path d="M3.6 6.8 A6.6 6.6 0 0 1 6.6 4.4" stroke={cor(BRANCO)} strokeWidth={0.5} fill="none" strokeLinecap="round" />
      <path d="M18.4 1.4 L17 8.6 L13.8 11.6" {...L(0.8)} stroke={cor(PRATA)} /><circle cx={18.3} cy={1.8} r={1.2} fill={cor(CINZA3)} {...C(0.4)} /><path d="M14.4 11 L13 12.4" {...L(0.9)} />
    </g>;
    case 'fita_cassete': return <g>
      <rect x={0.6} y={0.6} width={18.8} height={12.1} rx={1} fill={cor(CINZA1)} {...C(0.5)} /><rect x={2} y={1.8} width={16} height={7} rx={0.5} fill={cor(CREME)} {...C(0.35)} /><rect x={2} y={6.2} width={16} height={0.8} fill={cor(LARANJA)} /><rect x={2} y={7.2} width={16} height={0.8} fill={cor(TURQUESA)} />
      {letra((texto || 'Lado A').slice(0, 16), 10, 4.1, 1.9, { fonte: "'Segoe Script', cursive", peso: 600 })}
      <rect x={5} y={4.9} width={10} height={2.8} rx={1.4} fill={tinta} />{[6.6, 13.4].map(x => <g key={x}><circle cx={x} cy={6.3} r={1.05} fill={cor(BRANCO)} /><path d={estrela(x, 6.3, 0.8, 6, 0.45)} fill={tinta} /></g>)}
      <path d="M4.6 12.7 L5.6 9.8 H14.4 L15.4 12.7" {...L(0.4)} />{[7, 13].map(x => <circle key={x} cx={x} cy={11.4} r={0.4} fill={cor(BRANCO)} />)}
    </g>;
    case 'fone_e_batida': return <g>
      <path d="M3 11.6 Q2.4 1.6 10 1.6 Q17.6 1.6 17 11.6" {...L(0.9)} />{[2.9, 17.1].map((x, k) => <rect key={k} x={x - 1.7} y={9.8} width={3.4} height={6.4} rx={1.5} fill={tinta} />)}
      <path d="M5.6 13 H7 L8 10 L9.4 16 L10.8 8.4 L12 14.6 L12.8 13 H14.4" {...L(0.6)} />
    </g>;
    case 'pandeiro': return <g>
      <path d="M4 14 Q2.4 17 4.4 19.4 M6.4 15.6 Q5.4 17.6 7 19.4" stroke={cor(AMARELO)} strokeWidth={0.9} fill="none" strokeLinecap="round" /><path d="M5 15 Q3.8 17.4 5.6 19.6" stroke={cor(VERDE)} strokeWidth={0.8} fill="none" strokeLinecap="round" />
      <circle cx={10.6} cy={9} r={8.2} fill={cor(TERRA)} {...C(0.55)} /><circle cx={10.6} cy={9} r={6.4} fill={cor(CREME)} {...C(0.45)} />
      {noCirculo(10.6, 9, 7.3, 6, 0.3).map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${f(a * 57.3)})`}><rect x={-0.9} y={-1.4} width={1.8} height={2.8} rx={0.3} fill={tinta} /><ellipse rx={0.45} ry={1.15} fill={cor(OURO)} /></g>)}
      <path d={estrela(10.6, 9, 2.6)} fill={cor(VERMELHO)} {...C(0.3)} />
    </g>;
    case 'sanfona': return <g>
      <path d="M6 1.6 L14 3 V12.4 L6 13.6 Z" fill={cor(CREME)} {...C(0.4)} />{[7.3, 8.6, 9.9, 11.2, 12.5].map((x, k) => <path key={x} d={`M${x} ${1.9 + k * 0.23} V${13.3 - k * 0.2}`} {...L(0.4)} />)}
      <path d="M0.6 1.4 L6 0.6 V14.2 L0.6 13.6 Z" fill={cor(VERMELHO)} {...C(0.55)} /><path d="M14 1.8 L19.4 2.8 V12.4 L14 13.6 Z" fill={cor(VERMELHO)} {...C(0.55)} />
      <rect x={1.2} y={2.4} width={2.2} height={10.2} fill={cor(BRANCO)} {...C(0.3)} />{[3.6, 4.8, 6.6, 7.8, 9, 10.8].map(y => <rect key={y} x={1.2} y={y} width={1.3} height={0.6} fill={tinta} />)}
      {[4.4, 6.4, 8.4, 10.4].flatMap(y => [15.4, 16.8, 18.2].map(x => <circle key={`${x}${y}`} cx={x} cy={y} r={0.42} fill={cor(BRANCO)} />))}<path d="M4.6 2.6 V12.4" stroke={cor(OURO)} strokeWidth={0.6} />
    </g>;
    case 'bola_de_basquete': return <g>
      <path d="M2 11 L4.6 19.2 H11.4 L14 11 M4.4 11.6 L8 19.2 M8 11.6 L5.4 19.2 M8 11.6 L10.8 19.2 M11.8 11.6 L8 19.2 M3 14 H13 M4 16.6 H12" {...L(0.4)} />
      <circle cx={8} cy={5.6} r={4.9} fill={cor(LARANJA)} {...C(0.6)} /><path d="M8 0.7 V10.5 M3.1 5.6 H12.9 M4.4 2.2 Q7.4 5.6 4.4 9 M11.6 2.2 Q8.6 5.6 11.6 9" {...L(0.45)} /><ellipse cx={8} cy={11} rx={6.4} ry={0.9} fill="none" stroke={cor(VERMELHO)} strokeWidth={0.9} />
    </g>;
    case 'luvas_de_boxe': return <g>
      <path d="M6 6.4 Q7.6 1 10 0.8 Q12.4 1 14 6.4" {...L(0.4)} />
      {[-1, 1].map(l => <g key={l} transform={`translate(${10 + l * 4.4} 0) scale(${l} 1)`}>
        <path d="M-2 8.8 V6 H2 V8.8 Q4.6 10 4.4 13 Q4 17.6 0 17.6 Q-3.6 17.4 -3.6 13.6 Q-3.4 10.4 -2 8.8 Z" fill={cor(VERMELHO)} {...C(0.55)} /><path d="M-2.2 10.4 Q-4.4 11 -4 13.4 Q-3.4 15 -1.6 13.8" fill={cor(VERMELHO)} {...C(0.45)} /><rect x={-2.2} y={6} width={4.4} height={2.2} fill={cor(BRANCO)} {...C(0.4)} /><path d="M2.6 11.4 Q3.2 13 2.4 14.6" stroke={cor(BRANCO)} strokeWidth={0.45} fill="none" strokeLinecap="round" />
      </g>)}
    </g>;
    case 'prancha_e_onda': return <g>
      <circle cx={10.4} cy={4.4} r={2.4} fill={cor(AMARELO)} {...C(0.4)} /><path d="M0.6 14.4 Q1.4 7.4 7 8.2 Q10.4 9 9 11.4 Q8 12.6 6.6 11.6 M0.8 17 Q5 13.8 9 16 T13.6 15.6" {...L(0.55)} stroke={cor(AZUL)} />
      <path d="M5.4 0.6 Q9 6 8 14 Q7.4 18.6 5.4 19.4 Q3.4 18.6 2.8 14 Q1.8 6 5.4 0.6 Z" fill={cor(CREME)} {...C(0.55)} /><path d="M5.4 0.8 V19.2" {...L(0.25)} /><path d="M2.6 9 L8.3 6.6 V8.4 L2.6 10.8 Z M2.6 11.6 L8.3 9.2 V10 L2.6 12.4 Z" fill={cor(TURQUESA)} /><path d={ondas(0.6, 13.4, 18.6, 0.8, 3)} {...L(0.45)} />
    </g>;
    case 'skate_de_rua': return <g>
      <path d="M0.8 1.6 Q2 3.4 4 3.4 H16 Q18 3.4 19.2 1.6" {...L(1.2)} /><path d="M1.6 3.1 Q2.6 4.2 4 4.2 H16 Q17.4 4.2 18.4 3.1" stroke={cor(LARANJA)} strokeWidth={0.7} fill="none" />
      {[5, 15].map(x => <g key={x}><path d={`M${x - 1} 4.4 H${x + 1} L${x} 6 Z`} fill={cor(CINZA3)} {...C(0.3)} /><circle cx={x} cy={6.4} r={1.5} fill={cor(TURQUESA)} {...C(0.45)} /><circle cx={x} cy={6.4} r={0.45} fill={cor(BRANCO)} /></g>)}
      <path d="M8 6.8 H12 M7.4 7.8 H10" {...L(0.3)} />
    </g>;
    case 'medalha_no_peito': return <g>
      <path d="M2 0.4 L5 9 L8 9 L5.2 0.4 Z" fill={cor(AZUL)} {...C(0.4)} /><path d="M11 0.4 L8 9 L5 9 L7.8 0.4 Z" fill={cor(VERDE)} {...C(0.4)} /><circle cx={6.5} cy={13.6} r={5.6} fill={cor(OURO)} {...C(0.55)} /><circle cx={6.5} cy={13.6} r={4.4} {...L(0.3)} />
      {letra((texto || '1').slice(0, 4), 6.5, 14.8, (texto || '1').length > 2 ? 2.7 : 4)}{[-1, 1].map(l => <path key={l} d={`M${6.5 + l * 1} 17.2 Q${6.5 + l * 3.6} 16.4 ${6.5 + l * 3.6} 12.6`} {...L(0.4)} />)}
    </g>;
    case 'estetoscopio_coracao': return <g>
      <path d="M10 17.6 C-1.6 9.8 3 1.6 10 6.4 C17 1.6 21.6 9.8 10 17.6" {...L(0.9)} /><path d="M10 6.4 V2.4 M10 2.8 Q8.6 0.8 7 1.2 M10 2.8 Q11.4 0.8 13 1.2" {...L(0.6)} /><circle cx={6.8} cy={1.3} r={0.6} fill={tinta} /><circle cx={13.2} cy={1.3} r={0.6} fill={tinta} />
      <circle cx={10} cy={17.4} r={2.1} fill={cor(CINZA3)} {...C(0.5)} /><path d={coracao(10, 17.4, 0.95)} fill={cor(VERMELHO)} /><path d="M5.4 10.4 H8 L9 8.2 L10.6 12.4 L11.6 10.4 H14.6" {...L(0.4)} stroke={cor(VERMELHO)} />
    </g>;
    case 'pistao_e_chaves': return <g>
      {[-1, 1].map(l => <g key={l} transform={`rotate(${l * 42} 10 10)`}><path d="M9.2 4 H10.8 V16 H9.2 Z" fill={cor(CINZA3)} {...C(0.4)} /><path d="M10 0.4 Q12.8 0.8 12.8 3.2 Q12.4 5 10 5 Q7.6 5 7.2 3.2 Q7.2 0.8 8.8 0.6 L9 2.8 H11 L11.2 0.6" fill={cor(CINZA3)} {...C(0.4)} /><circle cx={10} cy={17} r={2} fill={cor(CINZA3)} {...C(0.4)} /><circle cx={10} cy={17} r={0.9} fill={tinta} /></g>)}
      <rect x={6} y={2.4} width={8} height={6.6} rx={0.7} fill={cor(CINZA2)} {...C(0.6)} /><path d="M6 4 H14 M6 5.4 H14" {...L(0.5)} /><path d="M8.8 9 L8.4 14.4 H11.6 L11.2 9 Z" fill={cor(CINZA3)} {...C(0.5)} /><circle cx={10} cy={7.4} r={0.9} fill={tinta} /><circle cx={10} cy={16.2} r={2.4} fill={cor(CINZA2)} {...C(0.6)} /><circle cx={10} cy={16.2} r={1.1} fill={cor(BRANCO)} {...C(0.35)} />
    </g>;
    case 'camera_antiga': return <g>
      <path d="M7 3 L8 1 H12 L13 3" fill={cor(CINZA2)} {...C(0.45)} /><rect x={0.8} y={3} width={18.4} height={11.6} rx={1.4} fill={cor(TERRA)} {...C(0.6)} /><rect x={0.8} y={3} width={18.4} height={2.6} rx={1.2} fill={cor(CINZA3)} {...C(0.4)} />
      <circle cx={10} cy={9.6} r={4.4} fill={cor(CINZA1)} {...C(0.55)} /><circle cx={10} cy={9.6} r={2.8} fill={tinta} /><circle cx={10} cy={9.6} r={1.6} fill={cor(CELESTE)} /><circle cx={9.2} cy={8.8} r={0.6} fill={cor(BRANCO)} /><rect x={2.4} y={1.9} width={2.6} height={1.1} fill={cor(VERMELHO)} {...C(0.3)} /><rect x={15} y={6.6} width={2.6} height={1.6} fill={cor(CREME)} {...C(0.3)} />
    </g>;
    case 'tesoura_e_linha': return <g>
      <path d="M5.4 1 L8.2 11.4 M9.4 1 L6.4 11.4" stroke={cor(PRATA)} strokeWidth={1.5} strokeLinecap="round" /><path d="M5 0.8 L8.4 11.6 M9.8 0.8 L6.2 11.6" {...L(0.4)} /><circle cx={7.3} cy={9} r={0.55} fill={tinta} />
      <ellipse cx={4.6} cy={14.2} rx={2.1} ry={2.8} fill="none" stroke={cor(VERMELHO)} strokeWidth={1.1} /><ellipse cx={9.8} cy={14.2} rx={2.1} ry={2.8} fill="none" stroke={cor(VERMELHO)} strokeWidth={1.1} />
      <path d="M12.8 3 L11.6 13" {...L(0.4)} /><path d="M12.6 4 Q13.6 8 12 10 Q9 13 11.6 16 Q13.2 18.6 8 18.8 Q3 19 1.4 17" {...L(0.35)} stroke={cor(AZUL)} />
    </g>;
    case 'claquete': return <g>
      <rect x={1} y={7} width={18} height={9.8} rx={0.6} fill={tinta} /><path d="M1 6.6 H19 V4.4 H1 Z" fill={cor(BRANCO)} {...C(0.4)} />{[2.2, 6.2, 10.2, 14.2].map(x => <path key={x} d={`M${x} 6.6 L${x + 1.6} 4.4 H${x + 3.4} L${x + 1.8} 6.6 Z`} fill={tinta} />)}
      <g transform="translate(0.2 0.6) rotate(-9 1.4 4)"><path d="M1 4 H19 V1.8 H1 Z" fill={cor(BRANCO)} {...C(0.4)} />{[2.2, 6.2, 10.2, 14.2].map(x => <path key={x} d={`M${x} 1.8 L${x + 1.6} 4 H${x + 3.4} L${x + 1.8} 1.8 Z`} fill={tinta} />)}</g>
      <path d="M2.6 10 H17.4 M2.6 13.2 H17.4 M8 10 V13.2 M13 10 V13.2" stroke={cor(BRANCO)} strokeWidth={0.35} />
    </g>;
    case 'livro_que_voa': return <g>
      <path d="M10 12 Q6 9.4 1 11 V17 Q6 15.4 10 18 Q14 15.4 19 17 V11 Q14 9.4 10 12 Z" fill={cor(CREME)} {...C(0.55)} /><path d="M10 12 V18 M2.6 12.6 Q6 11.8 8.6 13.4 M2.6 14.2 Q6 13.4 8.6 15 M17.4 12.6 Q14 11.8 11.4 13.4" {...L(0.3)} /><path d="M11.6 11.2 Q13.4 8.6 15.4 8.4 M10.8 10.8 Q11 8.4 12.6 6.6" {...L(0.3)} />
      {[[15.6, 6.6, 1.5], [11.6, 4.8, 1.3], [16.6, 2.6, 1.15], [7.4, 2.4, 1], [12.8, 1.2, 0.8]].map(([x, y, k], j) => <path key={j} d={`M${f(x - 1.6 * k)} ${f(y - 0.5 * k)} Q${f(x - 0.7 * k)} ${f(y - 1.2 * k)} ${x} ${y} Q${f(x + 0.7 * k)} ${f(y - 1.2 * k)} ${f(x + 1.6 * k)} ${f(y - 0.5 * k)} Q${f(x + 0.6 * k)} ${f(y - 0.4 * k)} ${x} ${f(y + 0.6 * k)} Q${f(x - 0.6 * k)} ${f(y - 0.4 * k)} ${f(x - 1.6 * k)} ${f(y - 0.5 * k)} Z`} fill={tinta} />)}
    </g>;
    case 'caminhao_na_estrada': return <g>
      <circle cx={15.4} cy={4.2} r={3} fill={cor(LARANJA)} {...C(0.35)} /><path d="M1 3 H12 V9.8 H1 Z" fill={cor(AREIA)} {...C(0.5)} /><path d="M1 5.2 H12 M1 7.4 H12 M4.6 3 V9.8 M8.4 3 V9.8" {...L(0.3)} /><path d="M12.6 4.6 H16.2 L18.4 7.2 V10 H12.6 Z" fill={cor(VERMELHO)} {...C(0.5)} /><path d="M13.6 5.6 H15.8 L17 7.2 H13.6 Z" fill={cor(CELESTE)} {...C(0.3)} /><circle cx={18} cy={9} r={0.45} fill={cor(AMARELO)} />
      {[3, 5.6, 10, 16].map(x => <g key={x}><circle cx={x} cy={10.4} r={1.25} fill={tinta} /><circle cx={x} cy={10.4} r={0.5} fill={cor(CINZA3)} /></g>)}<path d="M0.4 11.8 H19.6 M1 12.8 H4 M7 12.8 H11 M14 12.8 H18" {...L(0.45)} />
    </g>;
    case 'cafe_e_ramo': return <g>
      <path d="M7 19.4 Q6.2 10 7.4 0.8" {...L(0.65)} />{[[6.8, 16, -1], [6.6, 12.6, 1], [6.6, 9.4, -1], [6.9, 6.2, 1], [7.2, 3.4, -1]].map(([x, y, l], k) => <g key={k}><path {...folha(x, y, 6 - k * 0.6, l > 0 ? -28 : -152)} fill={cor(VERDE)} {...C(0.35)} />{[[0.9, 0.7], [1.9, 0.1], [1.4, -0.9]].map(([a, b], j) => <ellipse key={j} cx={f(x - l * a)} cy={f(y + b)} rx={0.75} ry={0.9} fill={cor(j === 1 && k % 2 ? OURO : VERMELHO)} {...C(0.25)} />)}</g>)}
    </g>;
    case 'fitas_do_bonfim': return <g>
      <path d="M0.6 2 H19.4 M0.6 3.4 H19.4" {...L(0.6)} />{[[3, AZUL], [7.4, VERMELHO], [11.8, AMARELO], [16.2, VERDE]].map(([x, c], k) => { const q = x as number; const d1 = k % 2 ? 1.6 : -1.2; return <g key={k}><path d={`M${q} 3.6 Q${q + d1 - 1.6} 8.6 ${q + d1 - 0.4} 15.6 L${q + d1 + 0.6} 14.8 L${q + d1 + 1.3} 15.8 Q${q + d1 + 0.4} 8.8 ${q + 1.6} 3.6 Z`} fill={cor(c as string)} {...C(0.35)} /><path d={`M${q - 0.8} 1.6 Q${q + 0.8} 0.6 ${q + 2.2} 1.8 V3.8 Q${q + 0.8} 4.8 ${q - 0.8} 3.8 Z`} fill={cor(c as string)} {...C(0.4)} /><path d={`M${q + 0.7} 6 Q${q + d1} 9.6 ${q + d1 + 0.4} 13.4`} stroke={cor(BRANCO)} strokeWidth={0.25} strokeDasharray="0.7 0.5" fill="none" /></g>; })}
    </g>;
    case 'calcadao_em_ondas': return <g>
      <path d={`M0 0.4 H${W} M0 ${f(H - 0.4)} H${W}`} {...L(0.5)} />{[0, 1, 2, 3].map(k => { const x = k * 5; return <path key={k} d={`M${x} ${f(H * 0.5)} Q${x + 1.25} ${f(H * 0.02)} ${x + 2.5} ${f(H * 0.5)} Q${x + 3.75} ${f(H * 0.98)} ${x + 5} ${f(H * 0.5)} V${f(H * 0.72)} Q${x + 3.75} ${f(H * 1.1)} ${x + 2.5} ${f(H * 0.78)} Q${x + 1.25} ${f(H * 0.42)} ${x} ${f(H * 0.72)} Z`} fill={tinta} />; })}{[0, 1, 2, 3].map(k => <path key={`a${k}`} d={`M${k * 5} ${f(H * 0.24)} Q${k * 5 + 1.25} ${f(-H * 0.02)} ${k * 5 + 2.5} ${f(H * 0.24)} T${k * 5 + 5} ${f(H * 0.24)}`} {...L(0.6)} />)}
    </g>;
    case 'mandacaru_em_flor': return <g>
      <circle cx={11} cy={5} r={3.8} fill={cor(LARANJA)} {...C(0.35)} /><path d="M6.8 19 V6 Q8 3.6 9.2 6 V19 Z" fill={cor(VERDE)} {...C(0.5)} /><path d="M6.8 14 H4.6 Q2.4 13.8 2.4 11 V7.4 Q3.5 5.6 4.6 7.4 V11.4 H6.8 Z M9.2 12.4 H11.4 V8.6 Q12.5 6.8 13.6 8.6 V12 Q13.4 14.8 11.2 14.8 H9.2 Z" fill={cor(VERDE)} {...C(0.5)} />
      <path d="M8 6.4 V18.6 M3.5 8 V12 M12.5 9 V12.6" {...L(0.3)} />{[[8, 4], [3.5, 5.8], [12.5, 7]].map(([x, y], k) => <g key={k}>{noCirculo(x, y, 0.9, 5).map(([a, b], j) => <ellipse key={j} cx={a} cy={b} rx={0.6} ry={0.75} fill={cor(ROSA)} {...C(0.2)} />)}<circle cx={x} cy={y} r={0.4} fill={cor(AMARELO)} /></g>)}<path d="M1 19.2 H15" {...L(0.5)} />
    </g>;
    case 'araucaria': return <g>
      <path d="M7.4 19.4 L7.7 6 H8.3 L8.6 19.4 Z" fill={tinta} />{[[8, 4, 7.4], [8, 6.4, 6], [8, 8.8, 4.2]].map(([x, y, r], k) => <g key={k}>{[-1, 1].map(l => <path key={l} d={`M${x} ${y + 1.6} Q${x + l * r * 0.6} ${y + 1.8} ${x + l * r} ${y - 1} Q${x + l * r * 0.9} ${y - 2} ${x + l * r * 0.7} ${y - 0.8} Q${x + l * r * 0.4} ${y + 0.4} ${x} ${y + 0.4} Z`} fill={tinta} />)}</g>)}<path d="M4.6 3.4 Q6 1.4 8 1.2 Q10 1.4 11.4 3.4 Q9.6 4.4 8 4.4 Q6.4 4.4 4.6 3.4 Z" fill={tinta} /><path d="M2 19.4 H14" {...L(0.45)} />
    </g>;
    case 'bandeirinhas_de_festa': {
      const fio = (y: number, b: number, giro: number) => Array.from({ length: 7 }, (_, k) => { const t = (k + 0.5) / 7, x = 0.6 + t * 18.8, yy = y + b * 4 * t * (1 - t); const c = [VERMELHO, AMARELO, AZUL, VERDE, ROSA, LARANJA, TURQUESA][(k + giro) % 7]; return <path key={`${y}${k}`} d={`M${f(x - 0.9)} ${f(yy)} H${f(x + 0.9)} V${f(yy + 2.6)} L${f(x)} ${f(yy + 1.7)} L${f(x - 0.9)} ${f(yy + 2.6)} Z`} fill={cor(c)} {...C(0.3)} />; });
      return <g><path d="M0.4 1 Q10 5 19.6 1 M0.4 6 Q10 10 19.6 6" {...L(0.35)} />{fio(1, 0.55, 0)}{fio(6, 0.55, 3)}<path d="M10 4.4 L12.6 7 L10 9.8 L7.4 7 Z" fill={cor(LARANJA)} {...C(0.45)} /><path d="M10 4.4 V9.8 M7.4 7 H12.6" {...L(0.3)} /></g>;
    }
    case 'figa': return <g>
      <path d="M3.4 19.4 H9.6 L9.8 13.4 Q11.8 11 11.4 7.4 Q11.4 4.6 9.6 4.6 Q9 3 7.4 3.4 Q6 2.4 4.8 3.6 Q2.8 3.4 2.6 5.4 Q1.2 6.2 1.6 8 Q1.4 11.4 3.4 13.4 Z" fill={cor(TERRA)} {...C(0.55)} /><path d="M4.8 3.8 V8.4 M7.4 3.6 V8.2 M9.6 4.8 V8.4 M2.6 8.8 Q6.4 10.4 10.8 8.6" {...L(0.4)} /><path d="M5.4 8.4 Q4.9 5.2 6.2 4.2 Q7.4 5.2 6.9 8.4 Z" fill={cor(AREIA)} {...C(0.4)} /><path d="M3.2 17 H9.8 M3.2 18.2 H9.8" {...L(0.4)} />
    </g>;
    case 'lampiao_a_gas': return <g>
      <path d="M2.6 13 Q0.4 4 6.5 1 Q12.6 4 10.4 13" {...L(0.4)} /><path d="M4.4 4.4 H8.6 L9.2 6 H3.8 Z" fill={cor(CINZA2)} {...C(0.45)} /><path d="M5.4 2.8 H7.6 V4.4 H5.4 Z" fill={cor(CINZA3)} {...C(0.4)} /><path d="M4 6 Q1.8 10 4.2 14 H8.8 Q11.2 10 9 6 Z" fill={cor(CREME)} {...C(0.5)} />
      <path d="M6.5 7.4 Q9 10.4 7.6 12.4 Q6.5 13.6 5.4 12.4 Q4 10.6 6.5 7.4 Z" fill={cor(LARANJA)} {...C(0.3)} /><path d="M6.5 10 Q7.5 11.6 6.5 12.8 Q5.5 11.6 6.5 10 Z" fill={cor(AMARELO)} /><path d="M3.4 14 H9.6 L10.4 18.8 H2.6 Z" fill={cor(VERMELHO)} {...C(0.5)} /><circle cx={10.6} cy={15.4} r={0.8} fill={cor(CINZA3)} {...C(0.35)} />
    </g>;
    case 'dente_de_leao': return <g>
      <path d="M6 7 Q7 13 5 19.4" {...L(0.5)} />{noCirculo(6, 6.4, 4.6, 18).filter((_, k) => k < 3 || k > 6).map(([x, y], k) => <g key={k}><path d={`M6 6.4 L${x} ${y}`} {...L(0.22)} /><path d={`M${f(x - 0.6)} ${f(y - 0.5)} L${x} ${y} L${f(x + 0.6)} ${f(y - 0.5)} M${x} ${y} V${f(y - 0.8)}`} {...L(0.22)} /></g>)}<circle cx={6} cy={6.4} r={0.8} fill={tinta} />
      {[[12.6, 7, 20], [14.4, 3.6, 35], [15.8, 9, 10], [12, 11.4, 25], [16.4, 5.8, 40]].map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 2 V0 M-1 -0.8 L0 0 L1 -0.8 M-0.45 -1.1 L0 0 L0.45 -1.1" {...L(0.26)} /><ellipse cx={0} cy={2.2} rx={0.22} ry={0.45} fill={tinta} /></g>)}
    </g>;
    case 'hibisco': return <g>
      <path {...folha(12, 15, 7, 25)} fill={cor(VERDE)} {...C(0.4)} /><path {...folha(8, 15, 7, 155)} fill={cor(VERDE)} {...C(0.4)} />{[0, 1, 2, 3, 4].map(k => <path key={k} transform={`rotate(${k * 72} 10 9.4)`} d="M10 9.4 Q5.6 6.4 7 2.6 Q8.4 0.8 10 1.8 Q11.6 0.8 13 2.6 Q14.4 6.4 10 9.4 Z" fill={cor(ROSA)} {...C(0.45)} />)}{[0, 1, 2, 3, 4].map(k => <path key={`v${k}`} transform={`rotate(${k * 72} 10 9.4)`} d="M10 8 V4" {...L(0.25)} />)}
      <circle cx={10} cy={9.4} r={1.5} fill={cor(VERMELHO)} /><path d="M10 9.4 Q13 9 15.4 5.4" {...L(0.9)} stroke={cor(AMARELO)} />{[[14, 5.8], [15.8, 4.6], [16, 6.2], [14.6, 7.2]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={0.5} fill={cor(OURO)} {...C(0.18)} />)}
    </g>;
    case 'trevo_de_quatro_folhas': return <g><path d="M8.6 9 Q8 14 11.6 19.2" {...L(0.7)} />{[45, 135, 225, 315].map(a => <g key={a} transform={`rotate(${a} 8.5 8.2)`}><path d={coracao(8.5, 4.6, 3.1)} fill={cor(VERDE)} {...C(0.45)} /><path d="M8.5 7.4 V4.4" stroke={cor(VERDE_CLARO)} strokeWidth={0.4} strokeLinecap="round" /></g>)}</g>;
    case 'pata_com_coracao': return <g>{[[4, 7.6, -22], [7.8, 4, -8], [12.2, 4, 8], [16, 7.6, 22]].map(([x, y, a], k) => <ellipse key={k} cx={x} cy={y} rx={1.9} ry={2.7} transform={`rotate(${a} ${x} ${y})`} fill={tinta} />)}<path d={coracao(10, 13, 5)} fill={cor(VERMELHO)} {...C(0.5)} /></g>;
    case 'salsichinha': return <g>
      <path d="M1 3 Q1.6 5.4 4 5.2 H13 Q14.6 5 14.8 3 Q15 1 17 1 Q18.6 1.2 19.4 2.8 Q19 3.8 17.6 3.8 Q17.2 6.4 15 7 V8.8 H13.8 V7.4 H5.4 V8.8 H4.2 V7.2 Q2.4 6.6 2.6 5 Q1 4.6 1 3 Z" fill={cor(TERRA)} {...C(0.45)} /><path d="M15.6 1.6 Q14.2 2.4 14.6 4.8 Q15.8 5 16.2 2.8 Z" fill={cor(MARROM)} {...C(0.35)} /><circle cx={17.3} cy={2.1} r={0.26} fill={tinta} /><circle cx={19.3} cy={2.8} r={0.36} fill={tinta} /><path d="M14.6 5.8 Q15.6 6 16.8 5.2" stroke={cor(VERMELHO)} strokeWidth={0.6} fill="none" /><path d="M2 9 H18" {...L(0.25)} />
    </g>;
    case 'gato_na_lua': return <g>
      <path d="M12.6 1 A9.4 9.4 0 1 0 17.4 13.6 A7.6 7.6 0 0 1 12.6 1 Z" fill={cor(CREME)} {...C(0.55)} /><path d="M8.4 13.6 Q7.4 10.6 9.4 8.8 Q8.6 7.8 8.8 6.4 L8.9 4.6 L10 5.6 H11.4 L12.4 4.6 L12.6 6.6 Q12.8 7.8 12 8.8 Q14 10.6 13.4 14 Z" fill={tinta} /><path d="M9 13.4 Q6.6 14.4 7.4 17 Q8 18.6 6.6 19.2" {...L(0.9)} /><circle cx={9.9} cy={6.9} r={0.28} fill={cor(AMARELO)} /><circle cx={11.5} cy={6.9} r={0.28} fill={cor(AMARELO)} />
      {[[15.4, 4.6], [16.6, 8.4], [2, 2.4]].map(([x, y], k) => <path key={k} d={estrela(x, y, 0.9, 4, 0.3)} fill={tinta} />)}
    </g>;
    case 'bem_te_vi': return <g>
      <path d="M0.8 15.8 Q10 13.6 19.4 16.2" {...L(0.9)} stroke={cor(MARROM)} /><path d="M12.6 9.6 L19 12.4 L18 13.8 L11 12.4 Z" fill={cor(TERRA)} {...C(0.45)} /><path d="M5.4 6.6 Q4.8 13.8 10.4 14 Q14 13 13.6 9.4 Q11.4 5.6 9.4 5 Z" fill={cor(AMARELO)} {...C(0.5)} /><path d="M9 5.4 Q14.6 7.6 14.4 12 Q11 11.8 9.4 8.8 Z" fill={cor(TERRA)} {...C(0.45)} />
      <circle cx={7.4} cy={4.8} r={3.4} fill={cor(BRANCO)} {...C(0.5)} /><path d="M4 4.6 Q7.4 3 10.8 4.8 L10.6 6 Q7.4 4.8 4.2 5.8 Z M4.8 2.6 Q7.4 0.2 10 2.6 Q7.4 2 4.8 2.6 Z" fill={tinta} /><circle cx={6.2} cy={4.7} r={0.35} fill={cor(BRANCO)} /><path d="M4.2 4.4 L1 5.4 L4.2 6.2 Z" fill={cor(CINZA1)} {...C(0.35)} /><path d="M8.6 13.8 V15.4 M10.4 14 V15.4" {...L(0.4)} /><path {...folha(3, 15.4, 4, -150)} fill={cor(VERDE)} {...C(0.3)} /><path {...folha(16, 15.6, 3.4, -30)} fill={cor(VERDE)} {...C(0.3)} />
    </g>;
    case 'planetas_em_fila': { const m = H / 2; return <g>
      <path d={`M2 ${m} H19.6`} {...L(0.2)} /><path d={`M0.4 ${m - 2.4} Q3 ${m} 0.4 ${m + 2.4} Z`} fill={cor(AMARELO)} {...C(0.4)} />
      {[[3.4, 0.4, CINZA2], [4.8, 0.55, AREIA], [6.3, 0.62, AZUL], [7.7, 0.48, VERMELHO], [10, 1.5, LARANJA], [13.4, 1.2, OURO], [16.2, 0.85, CELESTE], [18.4, 0.85, ROXO]].map(([x, r, c], k) => <g key={k}><circle cx={x as number} cy={m} r={r as number} fill={cor(c as string)} {...C(0.32)} />{k === 4 && <path d={`M8.7 ${m - 0.4} H11.3 M8.7 ${m + 0.5} H11.3`} {...L(0.2)} />}{k === 5 && <ellipse cx={13.4} cy={m} rx={2.1} ry={0.5} transform={`rotate(-18 13.4 ${m})`} {...L(0.35)} />}</g>)}
    </g>; }
    default: return undefined;
  }
}

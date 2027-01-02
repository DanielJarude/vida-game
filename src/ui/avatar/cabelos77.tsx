/** VIDA 77 · os cortes das conquistas: um corte que já existe, com um enfeite preso nele (as flores, o raio, as contas, as estrelas). */
import type { ReactElement } from 'react';
import type { CabeloProps } from './cabelos';

export const BASE_77: Record<string, string> = { cq77_flores: 'longo_ondulado', cq77_raio: 'degrade', cq77_contas: 'duas_trancas', cq77_estrelas: 'esvoacante' };
const n = (x: number) => Math.round(x * 10) / 10;
const estrela = (x: number, y: number, r: number) => `M${Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.45 : r; return `${n(x + Math.cos(a) * q)} ${n(y + Math.sin(a) * q)}`; }).join('L')}Z`;

export function enfeite77({ estilo, cor, cx, cy, w, hh }: CabeloProps): ReactElement | null {
  const alto = (g: number, fora = 0) => { const a = g * Math.PI / 180; return { x: cx + Math.cos(a) * (w / 2 + fora), y: cy - hh * 0.12 - Math.sin(a) * (hh * 0.4 + fora) }; };
  if (estilo === 'cq77_flores') {
    const cores = ['#f4a7b9', '#fff3d6', '#f08a5d', '#fff3d6', '#c79be0', '#fff3d6', '#f4a7b9'];
    return <g data-enfeite77="flores">
      <path d={`M${n(alto(155, 1).x)} ${n(alto(155, 1).y)}Q${n(cx)} ${n(cy - hh * 0.78)} ${n(alto(25, 1).x)} ${n(alto(25, 1).y)}`} fill="none" stroke="#4f7a4a" strokeWidth={1.6} strokeLinecap="round" />
      {cores.map((c, k) => { const p = alto(150 - k * 20, 1.4); return <g key={k}>{[0, 72, 144, 216, 288].map(g => <circle key={g} cx={n(p.x + Math.cos(g * Math.PI / 180) * 1.7)} cy={n(p.y + Math.sin(g * Math.PI / 180) * 1.7)} r={1.35} fill={c} stroke="#5b3a2e" strokeWidth={0.22} />)}<circle cx={n(p.x)} cy={n(p.y)} r={1} fill="#e0a526" /></g>; })}
    </g>;
  }
  if (estilo === 'cq77_raio') {
    const x = cx + w * 0.4, y = cy - hh * 0.3;
    return <path data-enfeite77="raio" d={`M${n(x)} ${n(y)}l3 3.6l-2.4 0.9l2.6 4.6`} fill="none" stroke={/^#?(0|1|2|3)/.test(cor.replace('#', '')) ? '#e9d3bd' : '#5a3d2b'} strokeWidth={1.1} strokeLinejoin="round" strokeLinecap="round" />;
  }
  if (estilo === 'cq77_contas') return <g data-enfeite77="contas">{[-1, 1].flatMap(s => [0, 1, 2].map(k => <ellipse key={`${s}${k}`} cx={n(cx + s * (w * 0.53 + k * 0.5))} cy={n(cy + hh * (0.36 + k * 0.2))} rx={2.4} ry={1.5} fill="#e0b040" stroke="#8a5f12" strokeWidth={0.4} />))}</g>;
  if (estilo === 'cq77_estrelas') return <g data-enfeite77="estrelas" fill="#ffd75e" stroke="#9a6a10" strokeWidth={0.35}>{[[128, 3], [103, 2.3], [80, 1.9]].map(([g, r]) => { const p = alto(g, -1.5); return <path key={g} d={estrela(p.x, p.y, r)} />; })}</g>;
  return null;
}

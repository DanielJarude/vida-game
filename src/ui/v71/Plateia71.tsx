/** VIDA 71 · a plateia: cada pessoa ri, sorri ou cruza os braços conforme a nota da última piada. */
import type { Sala71 } from '../../motor/v71/dados/salas71';
import { CABELO71, PELE71, ROUPA71 } from './pecasPalco71';

const FUNDO: Record<Sala71['cenario'], string> = { bar: '#3a2430', festa: '#1f3040', teatro: '#4a2320', gravacao: '#15233f' };
export function Plateia71({ sala, ano, nota, temp, quem, i }: { sala: Sala71; ano: number; nota?: number; temp: number; quem?: string; i: number }) {
  const porFila = 8, cab = Array.from({ length: sala.gente }, (_, k) => k);
  const est = (k: number) => { if (nota === undefined) return temp > 60 ? 1 : temp < 26 ? -1 : 0; const v = nota + ((k * 37 + i * 53) % 41) - 20; return v > 80 ? 3 : v > 58 ? 2 : v > 40 ? 1 : v > 22 ? 0 : -1; };
  const rindo = cab.filter(k => est(k) > 1).length, tv = sala.cenario === 'gravacao' && ano >= 1955 && sala.id !== 'disco';
  return <svg className="desenho71 plateia71" viewBox="0 0 360 236" role="img" aria-label={nota === undefined ? `A plateia espera, ${temp > 60 ? 'animada' : temp < 26 ? 'fria' : 'séria'}` : `${rindo} de ${sala.gente} pessoas rindo na plateia`}>
    <rect width="360" height="236" rx="12" fill={FUNDO[sala.cenario]} /><path d="M180-20L-10 236H370Z" fill="#fff" opacity={0.04 + temp / 900} />
    {sala.cenario === 'bar' && <>{sala.id === 'bar' ? <><rect x="14" y="10" width="62" height="36" rx="3" fill="#7fae6a" /><circle cx="46" cy="28" r="3" fill="#fff" /><path d="M45 10V46" stroke="#fff" opacity=".6" /></> : <path d="M20 20h26v16a13 13 0 0 1-26 0zM46 24h6a6 6 0 0 1 0 12h-6M27 14q-4-5 0-9M37 14q-4-5 0-9" fill="none" stroke="#e8d5b0" strokeWidth="3" />}<rect x="236" y="30" width="112" height="8" fill="#8b5a34" />{[246, 262, 278, 300, 322].map((x, k) => <rect key={x} x={x} y={14 + (k % 2) * 4} width="7" height={16 - (k % 2) * 4} rx="2" fill={['#7fae6a', '#c98a3a', '#7ea6b8'][k % 3]} />)}</>}
    {sala.cenario === 'festa' && <><path d="M0 14Q45 40 90 14T180 14T270 14T360 14" fill="none" stroke="#d8b24a" strokeWidth="2" />{[30, 80, 130, 230, 280, 330].map((x, k) => <circle key={x} cx={x} cy={24 + (k % 2) * 4} r="6" fill={['#e0705c', '#5fa3a8', '#d8b24a'][k % 3]} />)}</>}
    {sala.cenario === 'teatro' && [0, 1, 2, 3, 4, 5, 6].map(k => <path key={k} d={`M${k * 60 - 30} 0h60q0 30-30 34q-30-4-30-34z`} fill={k % 2 ? '#8c2f2a' : '#a63a33'} />)}
    {sala.cenario === 'gravacao' && [50, 180, 310].map(x => tv ? <g key={x}><rect x={x - 14} y="12" width="28" height="18" rx="3" fill="#0c1322" /><circle cx={x + 8} cy="17" r="3" fill="#e23b2e" /></g> : <g key={x}><path d={`M${x} 0V14`} stroke="#8d99ad" strokeWidth="3" /><rect x={x - 8} y="14" width="16" height="24" rx="8" fill="#8d99ad" /><path d={`M${x - 8} 22h16M${x - 8} 28h16`} stroke="#15233f" strokeWidth="2" /></g>)}
    {cab.map(k => { const fl = Math.floor(k / porFila), c = k % porFila, nesta = Math.min(porFila, sala.gente - fl * porFila), x = 180 + (c - (nesta - 1) / 2) * (38 + fl * 4), y = 76 + fl * 50, r = 13 + fl * 1.8, e = est(k);
      return <g key={k} transform={`translate(${x} ${y})${e === 3 ? ` rotate(${k % 2 ? 14 : -14})` : ''}`}><g className={e > 1 ? 'ri71' : undefined} style={{ animationDelay: `${(k % 5) * 70}ms` }}>
        <path d={`M${-r - 5} ${r + 16}q0-16 ${r + 5}-16t${r + 5} 16z`} fill={ROUPA71[(k * 7) % 6]} /><circle r={r} fill={PELE71[(k * 5 + 2) % 6]} /><path d={`M${-r} -1a${r} ${r} 0 0 1 ${r * 2} 0q-${r}-${k % 3 ? 9 : 3}-${r * 2} 0z`} fill={sala.id === 'clube' ? '#c9c9c9' : CABELO71[(k * 11) % 6]} />
        {e > 1 ? <path d="M-7 1q2-3 4 0M3 1q2-3 4 0" fill="none" stroke="#1d1512" strokeWidth="1.6" /> : <><circle cx="-5" cy="1" r="1.6" fill="#1d1512" /><circle cx="5" cy="1" r="1.6" fill="#1d1512" /></>}
        {e === 3 ? <path d="M-6 5h12q-1 8-6 8t-6-8z" fill="#6b1f1c" /> : e === 2 ? <path d="M-5 5h10q-1 5-5 5t-5-5z" fill="#7a2c26" /> : e === 1 ? <path d="M-4 6q4 4 8 0" fill="none" stroke="#5a2620" strokeWidth="1.7" /> : <path d={e < 0 ? 'M-4 8q4-3 8 0' : 'M-4 7h8'} fill="none" stroke="#5a2620" strokeWidth="1.7" />}
        {e < 0 && k % 2 === 0 && <rect x="-5" y={r + 3} width="10" height="14" rx="2" fill="#bfe0f2" />}</g></g>; })}
    <g transform="translate(180 236)"><path d="M0 0V-26" stroke="#cfd6da" strokeWidth="4" /><ellipse cy="-34" rx="8" ry="11" fill="#4c555b" stroke="#cfd6da" strokeWidth="2" /></g>
    {quem && <text x="348" y="60" textAnchor="end" fontSize="15" fill="#fff" fontWeight="600" stroke={FUNDO[sala.cenario]} strokeWidth="4" paintOrder="stroke">{quem} está na sala</text>}
  </svg>;
}

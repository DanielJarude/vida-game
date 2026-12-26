/** VIDA 71 · o salão visto de cima: os três postos, as dez mesas e quem espera na porta. */
import type { NoiteAberta71, Quem71 } from '../../motor/v71/chef71';
import type { Posto71 } from '../../motor/v71/dados/cozinhas71';
import { CABELO71, PELE71, ROUPA71 } from './pecasPalco71';

const LUG = Array.from({ length: 10 }, (_, k) => [40 + (k % 5) * 70, k < 5 ? 128 : 212]);
export function Salao71({ no, faz, posto, tempo, escuro }: { no?: NoiteAberta71; faz?: Partial<Record<Quem71, number>>; posto: (p: number) => Posto71; tempo: 'chuva' | 'neve' | 'lua'; escuro?: boolean }) {
  const aceso = (p: Posto71) => !!no && Object.values(faz ?? {}).some(f => { const m = no.mesas.find(x => x.m === f); return !!m && posto(m.p) === p; });
  const espera = no ? Math.min(6, no.volta * 2) : 0;
  return <svg className="desenho71" viewBox="0 0 360 290" role="img" aria-label={no ? `O salão: ${no.mesas.length} de 10 mesas ocupadas` : 'O salão vazio, antes de abrir'}>
    <rect width="360" height="290" rx="12" fill="#caa06d" />{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M0 ${84 + k * 24}H360`} stroke="#b58a58" strokeWidth="1.5" />)}
    <rect width="360" height="76" rx="12" fill="#dfe5e3" /><rect y="60" width="360" height="16" fill="#8b9aa0" />
    {(['fogo', 'forno', 'frio'] as const).map((p, k) => { const on = p !== no?.para && aceso(p); return <g key={p} transform={`translate(${18 + k * 82} 12)`} opacity={no?.para === p ? 0.35 : 1}>
      <rect width="70" height="42" rx="5" fill={p === 'frio' ? '#bcd9e4' : '#59646a'} />
      {p === 'fogo' && [18, 50].map(c => <g key={c}><circle cx={c} cy="24" r="12" fill="#2d3438" />{on && <path d={`M${c - 7} 14q-3-9 4-13q0 6 4 7q3-3 2-7q6 6 3 13z`} fill="#f0902d" />}</g>)}
      {p === 'forno' && <><rect x="10" y="9" width="50" height="26" rx="3" fill={on ? '#f2a03c' : '#24292c'} /><path d="M10 22H60" stroke="#59646a" strokeWidth="3" /></>}
      {p === 'frio' && <><path d="M8 28H62" stroke="#fff" strokeWidth="3" />{on && [18, 34, 50].map(c => <circle key={c} cx={c} cy="19" r="6" fill={c === 34 ? '#d8402f' : '#6d9b3e'} />)}</>}</g>; })}
    <g transform="translate(274 6)"><rect width="74" height="48" rx="4" fill="#22304a" />{tempo === 'chuva' ? Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${6 + (k * 17) % 64} ${5 + (k * 11) % 34}l-3 9`} stroke="#9db7d8" strokeWidth="1.6" />) : tempo === 'neve' ? Array.from({ length: 14 }, (_, k) => <circle key={k} cx={5 + (k * 19) % 66} cy={5 + (k * 13) % 40} r="2" fill="#fff" />) : <><circle cx="56" cy="14" r="8" fill="#f4e6b0" /><circle cx="16" cy="12" r="1.5" fill="#fff" /><circle cx="32" cy="24" r="1.5" fill="#fff" /></>}<path d="M37 0V48" stroke="#8b6b45" strokeWidth="4" /></g>
    {LUG.map(([x, y], k) => { const m = no?.mesas.find(a => a.m === k + 1), cor = !m ? '#fff' : m.come ? '#8fc07a' : m.pac >= 3 ? '#fff' : m.pac === 2 ? '#f1cf62' : '#e0705c';
      return <g key={k} transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map(c => { const a = (c * Math.PI) / 2 + Math.PI / 4, cx = Math.cos(a) * 27, cy = Math.sin(a) * 27, h = k * 3 + c; return m && c < m.g ? <g key={c}><circle cx={cx} cy={cy + 3} r="10" fill={ROUPA71[h % 6]} /><circle cx={cx} cy={cy - 1} r="7.5" fill={CABELO71[h % 6]} /><circle cx={cx} cy={cy + 1} r="5.5" fill={PELE71[(h * 5) % 6]} /></g> : <circle key={c} cx={cx} cy={cy} r="7" fill="#7b5636" />; })}
        <circle r="18" fill={cor} stroke="#5b3d24" strokeWidth="1.5" />{m?.come ? <><circle r="11" fill="#fff" stroke="#b9c4bf" /><circle r="5" fill="#c4702f" /></> : <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#3a2716">{k + 1}</text>}{m?.esp === 'critico' && <g transform="translate(14 -22)"><rect width="14" height="17" rx="2" fill="#fffbe9" stroke="#3a2716" /><path d="M3 5h8M3 9h8M3 13h5" stroke="#3a2716" /></g>}</g>; })}
    <rect x="140" y="262" width="80" height="28" fill="#6d4a2c" /><rect x="146" y="266" width="68" height="24" fill="#3a2716" />
    {Array.from({ length: espera }, (_, k) => <g key={k} transform={`translate(${152 + k * 11} 276)`}><circle r="6" cy="4" fill={ROUPA71[k % 6]} /><circle r="4.5" cy="-1" fill={PELE71[k % 6]} /></g>)}
    {escuro && <rect width="360" height="290" rx="12" fill="#10131f" opacity=".6" />}
  </svg>;
}

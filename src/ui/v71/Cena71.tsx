/** VIDA 71 · o desenho do desastre: a casa que a pessoa tem, na hora, na altura ou na distância em que ele está. Só leitura. */
import { memo } from 'react';
import type { Travessia71 } from '../../motor/v71/desastre/tipos71';

export interface Lugar71 { casa: boolean; andar: number; dois: boolean; palafita: boolean; praia: boolean; sitio: boolean; escura: boolean; carro: boolean }
type P = { x: Travessia71; l: Lugar71; /** cm na rua, km do fogo, horas de vento. */ medida: number; rotulo: string };

const CEU = { agua: '#2b3550', ilhado: '#5c6d80', tremor: '#a9c4d6', vento: '#46566a', fogo: '#c4622d', fumaca: '#b98d62', calor: '#f2b84b', seca: '#e6bf74' } as const;
const CHAO = { agua: '#3d4554', ilhado: '#6f6a58', tremor: '#8b8f96', vento: '#5a665f', fogo: '#6b4a34', fumaca: '#8c7c68', calor: '#b99258', seca: '#b98b56' } as const;
const janela = (x: number, y: number, luz: string, k: string, w = 20, h = 20) => <rect key={k} x={x} y={y} width={w} height={h} fill={luz} stroke="#4c3a30" strokeWidth="2" />;

function Casa({ l, luz, torta, fecha }: { l: Lugar71; luz: string; torta: boolean; fecha: boolean }) {
  const topo = l.dois ? 66 : 112, base = l.palafita ? 164 : 196, y = l.palafita ? topo - 32 : topo;
  const tabua = (x: number, yy: number) => fecha && <path key={`t${x}${yy}`} d={`M${x - 3} ${yy + 4}l26 12M${x - 3} ${yy + 16}l26-12`} stroke="#9a6b3c" strokeWidth="5" />;
  return <g>
    {l.palafita && <path d="M128 164v36M168 164v36M208 164v36M248 164v36" stroke="#6b4c33" strokeWidth="6" />}
    {l.sitio && <g><path d="M292 200v-52l24-16 24 16v52z" fill="#9c4a3a" /><path d="M306 200v-26h20v26z" fill="#5d2b22" /></g>}
    <path d={`M110 ${y} 188 ${y - 34} 268 ${y}z`} fill="#8a4436" />
    <rect x="120" y={y} width="138" height={base - y} fill="#e4c9a0" />
    <rect x="176" y={base - 46} width="26" height="46" fill="#6d4632" />
    {[132, 222].map(x => <g key={x}>{janela(x, base - 48, luz, `b${x}`, 24, 22)}{tabua(x, base - 48)}</g>)}
    {l.dois && [132, 178, 222].map(x => <g key={`c${x}`}>{janela(x, y + 14, luz, `a${x}`, 22, 22)}{tabua(x, y + 14)}</g>)}
    {torta && <path d={`M214 ${base}l-9-18 11-14-8-20 9-16`} fill="none" stroke="#3f2f26" strokeWidth="2.500" />}
  </g>;
}
function Predio({ l, luz, torta }: { l: Lugar71; luz: string; torta: boolean }) {
  const n = 10, h = 17;
  return <g>
    <rect x="128" y={196 - n * h - 4} width="112" height={n * h + 4} fill="#cfc4b4" />
    {Array.from({ length: n }, (_, k) => { const y = 196 - (k + 1) * h + 3, meu = k === l.andar; return <g key={k}>{meu && <rect x="124" y={y - 4} width="120" height={h} fill="#d9772b" />}{[136, 160, 184, 208].map(x => <rect key={x} x={x} y={y} width="16" height="9" fill={meu ? luz : '#6d7686'} />)}</g>; })}
    {torta && <path d="M150 196l8-40-10-30 9-34" fill="none" stroke="#4a4038" strokeWidth="2.500" />}
  </g>;
}
export const Cena71 = memo(function Cena71({ x, l, medida, rotulo }: P) {
  const f = x.forma, noite = f === 'agua' && x.fase === 'hora', depois = x.fase === 'volta' || x.fase === 'fora';
  const ceu = depois ? '#b7cbd6' : CEU[f], chao = depois ? '#8f8876' : CHAO[f], luz = l.escura || depois ? '#48505f' : '#ffe2a0';
  const nivel = f === 'agua' ? (depois ? 0 : medida) : f === 'ilhado' && !depois ? 46 : 0, y = 199 - nivel * 0.42;
  return <svg className="cena71" viewBox="0 0 360 224" role="img" aria-label={rotulo}>
    <rect width="360" height="224" fill={ceu} />
    {(f === 'calor' || f === 'seca') && !depois && <circle cx="306" cy="46" r={f === 'calor' ? 30 : 22} fill="#fff0b8" />}
    {f === 'fumaca' && !depois && <circle cx="300" cy="48" r="18" fill="#e4572e" opacity=".8" />}
    <path d="M0 176c60-34 110-30 170-14s120-26 190-20v82H0z" fill={f === 'seca' || f === 'calor' ? '#c49a5c' : f === 'fogo' ? '#4a3528' : noite ? '#26304a' : '#7d9474'} />
    {f === 'fogo' && !depois && <g transform={`translate(${Math.round(-20 + (9 - medida) * 9)} 0)`}>{[0, 22, 44, 66].map((k, i) => <path key={k} d={`M${k} 172c-12-20 4-26 4-46 14 14 20 28 14 46z`} fill={i % 2 ? '#ffb347' : '#ff7a2f'} />)}<path d="M-10 120c40-50 90-30 140-78s110-20 200-42V0H-10z" fill="#3a2c28" opacity=".45" /></g>}
    {f === 'fumaca' && !depois && <path d="M0 90c70-30 120 10 190-14s110 6 170-10v90H0z" fill="#d9c0a0" opacity=".55" />}
    <rect y="196" width="360" height="28" fill={chao} />
    {(f === 'seca') && !depois && <path d="M20 204l18 10 22-8 16 14M96 200l10 16 30-6M250 202l16 12 28-10 20 14" fill="none" stroke="#7d5a34" strokeWidth="1.500" />}
    {l.casa ? <Casa l={l} luz={luz} torta={f === 'tremor' && x.dano >= 20} fecha={x.feito.includes('janelas')} /> : <Predio l={l} luz={luz} torta={f === 'tremor' && x.dano >= 20} />}
    {l.carro && !x.feito.includes('carro') && x.saida !== 'carro' && <g transform="translate(284 178)"><path d="M2 14l3-7h7l6-7h16l7 7h7l2 7z" fill="#3f78b0" stroke="#1e2b3d" /><circle cx="13" cy="16" r="5" fill="#161b26" /><circle cx="39" cy="16" r="5" fill="#161b26" /></g>}
    {f === 'tremor' && x.fase !== 'volta' && <g stroke="#3f3a36" fill="none"><path d="M0 206l40-6 26 9 34-8 30 10 44-9 36 8 40-9 48 9 62-8" strokeWidth="2.500" /><path d="M40 224l12-22M206 224l-8-16M300 224l10-20" strokeWidth="2" /></g>}
    {f === 'vento' && !depois && <g fill="none" stroke="#dfe8ee" strokeWidth="2.500" strokeLinecap="round" opacity={0.35 + Math.min(0.6, medida / 20)}><path d="M10 50h120q18 0 14-12M40 82h200q20 0 16-14M0 120h90q16 0 12-10M250 116h100M270 40h80" /></g>}
    {l.praia && !depois && f !== 'seca' && f !== 'calor' && <path d="M0 196q20-16 40 0t40 0v28H0z" fill="#4c86a5" />}
    {depois && !!x.cota && l.casa && <><rect x="120" y={196 - Math.min(80, x.cota * 0.42)} width="138" height={Math.min(80, x.cota * 0.42)} fill="#7a6140" opacity=".5" /><path d={`M116 ${196 - Math.min(80, x.cota * 0.42)}h146`} stroke="#5b4527" strokeWidth="2.500" /></>}
    {nivel > 0 && <g className="cena71__agua" style={{ transform: `translateY(${y}px)` }}><path d="M0 3q15-6 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V130H0z" fill={noite ? '#6d6248' : '#8d7a55'} opacity=".85" /></g>}
    {(f === 'agua' || f === 'ilhado') && !depois && Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${(i * 47) % 366} ${(i * 71) % 180}l-4 12`} stroke="#aebddc" strokeWidth="1.200" opacity=".6" />)}
  </svg>;
});

/** VIDA 71 · os desenhos do reality: a bancada com o relógio, o acampamento e o palco. Mudam com o que a pessoa faz. */
import type { ReactNode } from 'react';
import type { Mata71 } from '../../motor/v71/realityIlha71';
import { clima71, tribo71 } from '../../motor/v71/realityIlha71';
import { TRECHOS71 } from '../../motor/v71/realityMusica71';
import type { Tres71 } from '../../motor/v71/dados/cozinha71dados';

export const palavra71 = (n: number, a: string, b: string, c: string) => (n < 30 ? a : n < 60 ? b : c);
export const ETAPA_COR71 = ['var(--info, #2f6db0)', 'var(--tom)', 'var(--bom)'];

export function Bancada71({ tempo, pede, cor, total }: { tempo: Tres71; pede: Tres71; cor: string; total: number }) {
  const dF = tempo[1] - pede[1], pedacos = Math.max(1, Math.min(9, Math.round((tempo[0] / pede[0]) * 7))), verdes = Math.max(0, Math.min(8, Math.round((tempo[2] / pede[2]) * 7)));
  const fundo = dF < -4 ? `color-mix(in oklab, ${cor} 55%, #f3c9c0)` : dF > 4 ? `color-mix(in oklab, ${cor} ${Math.max(20, 70 - dF * 2)}%, #1b120c)` : cor;
  const C = 2 * Math.PI * 44, sobra = total - tempo[0] - tempo[1] - tempo[2]; let ini = 0;
  return <svg className="cena71" viewBox="0 0 360 170" role="img" aria-label={`Relógio de ${total} minutos: ${tempo[0]} de preparo, ${tempo[1]} de fogo, ${tempo[2]} de montagem. O prato ${dF < -4 ? 'está cru' : dF > 4 ? 'está passando do ponto' : 'está no ponto'}.`}>
    <rect width="360" height="170" rx="12" fill="color-mix(in oklab, var(--tom) 14%, var(--superficie))" /><path d="M0 128h360v30a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#a9764a" /><path d="M0 128h360v6H0z" fill="#7d5230" />
    <g transform="translate(76 80)"><circle r="56" fill="var(--superficie)" stroke="var(--fio-forte)" strokeWidth="2" /><g transform="rotate(-90)">{tempo.map((t, k) => { const a = ini; ini += t; return <circle key={k} r="44" fill="none" stroke={ETAPA_COR71[k]} strokeWidth="13" strokeDasharray={`${Math.max(0, (t / total) * C - 2)} ${C}`} strokeDashoffset={-(a / total) * C} />; })}</g><text textAnchor="middle" y="4" fontSize="24" fontWeight="700" fill="var(--tinta)">{Math.max(0, sobra)}</text><text textAnchor="middle" y="21" fontSize="13" fill="var(--tinta-2)">de folga</text></g>
    <g transform="translate(250 92)"><ellipse cx="0" cy="26" rx="92" ry="26" fill="#0003" /><ellipse rx="92" ry="42" fill="#fdfcf8" stroke="#c9c4b8" strokeWidth="2" /><ellipse rx="64" ry="27" fill="#eeeae0" />
      <g>{Array.from({ length: pedacos }, (_, k) => { const a = k * 2.4, d = k === 0 ? 0 : 12 + k * 3.6; return <ellipse key={k} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.42 - 5} rx={19 - pedacos * 0.8} ry={12 - pedacos * 0.4} fill={fundo} stroke="#0002" />; })}</g>
      {Array.from({ length: verdes }, (_, k) => { const a = k * 0.9 + 0.4; return <path key={k} transform={`translate(${Math.cos(a) * 52} ${Math.sin(a) * 21}) rotate(${k * 47})`} d="M-6 0q6-7 12 0q-6 7-12 0z" fill={k % 3 === 2 ? '#d9483b' : '#4d8a3a'} />; })}
      {dF > 4 && <path d="M-22-34q-8-12 0-22t0-20M8-38q-8-12 0-22t0-18M32-32q-8-12 0-20t0-16" stroke="#6d6d6d" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".55" />}{Math.abs(dF) <= 4 && <path d="M-14-34q-6-9 0-16M12-36q-6-9 0-16" stroke="#b8b8b8" strokeWidth="3" fill="none" strokeLinecap="round" />}</g>
  </svg>;
}

const CHAO: Record<string, [mar: string, chao: string, folha: string]> = { coral: ['#3fa3b5', '#e6cf9a', '#4b7f3a'], mangue: ['#6d8a5c', '#8a6d4b', '#3f6d3a'], rochedo: ['#4a7c93', '#8f9298', '#6f7d5a'], duna: ['#3d93b8', '#e3bd78', '#a99a56'] };
const PELE = ['#8a5a3c', '#c98f65', '#5e3b26', '#e0ac84'];
/** Uma planta ou pedra de cada lugar, no canto do desenho. */
function Marca({ lugar }: { lugar: string }): ReactNode {
  if (lugar === 'rochedo') return <><path d="M-6 132q4-52 26-58q24 2 34 58z" fill="#6c7078" /><path d="M20 74q10 20 8 58" stroke="#5a5e66" strokeWidth="3" fill="none" /><path d="M58 60q6-7 11 0q6-7 11 0" stroke="#fff" strokeWidth="2.500" fill="none" /></>;
  if (lugar === 'duna') return <><path d="M-4 134q22-40 60-34q-8 14 6 34z" fill="#d1a55f" /><path d="M20 104v-20M20 92h-9v-7M20 98h9v-9" stroke="#4f7f45" strokeWidth="6" fill="none" strokeLinecap="round" /></>;
  if (lugar === 'mangue') return <><path d="M24 104V58M24 100q-20 6-24 34M24 100q-6 12-8 34M24 100q8 12 8 34M24 100q22 6 26 34" stroke="#5c412b" strokeWidth="5" fill="none" /><ellipse cx="24" cy="48" rx="34" ry="21" fill="#3f6d3a" /></>;
  return <><path d="M26 132q8-40-4-76" stroke="#7a5532" strokeWidth="8" fill="none" /><path d="M22 58q-22-12-34 6q18-8 34-6zM22 58q10-26 34-18q-20 4-34 18zM22 58q28-8 36 12q-16-14-36-12zM22 58q-8-22-28-22q20 8 28 22z" fill="#3c7d3f" /></>;
}
export function Acampamento71({ m }: { m: Mata71 }) {
  const c = clima71(m), chove = c === 'chuva', gente = tribo71(m).length + 1, f = m.fogo / 100, [mar, chao, folha] = CHAO[m.lugar] ?? CHAO.coral;
  const nuvem = chove ? '#3f505e' : '#e8f0f2';
  return <svg className="cena71" viewBox="0 0 360 190" role="img" aria-label={`O acampamento: abrigo ${palavra71(m.abrigo, 'sem teto', 'pela metade', 'firme')}, fogo ${palavra71(m.fogo, 'apagado ou quase', 'baixo', 'alto')}, água ${palavra71(m.agua, 'no fim', 'pela metade', 'cheia')}, comida ${palavra71(m.comida, 'pouca', 'alguma', 'bastante')}.`}>
    <rect width="360" height="190" rx="12" fill={chove ? '#5f7384' : c === 'vento' ? '#9fc0c9' : c === 'frio' ? '#b9cbdc' : '#8fd0e6'} />{c === 'sol' && <circle cx="312" cy="36" r="18" fill="#ffd76a" />}{c !== 'sol' && <g fill={nuvem}><ellipse cx="300" cy="34" rx="36" ry="13" /><ellipse cx="272" cy="42" rx="26" ry="10" /><ellipse cx="90" cy="26" rx="34" ry="11" /></g>}
    {chove && <path d="M20 30l-6 18M60 44l-6 18M120 20l-6 18M170 40l-6 18M220 22l-6 18M330 56l-6 18M250 60l-6 18" stroke="#cfe3ee" strokeWidth="2" strokeLinecap="round" />}{c === 'vento' && <path d="M20 60h50q12 0 10-9M100 74h70q12 0 10-9M230 62h50q12 0 10-9" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round" />}
    {c === 'frio' && <g stroke="#fff" strokeWidth="2" strokeLinecap="round">{[[100, 60], [150, 40], [205, 66], [250, 74], [330, 66]].map(([x, y]) => <path key={x} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`} />)}</g>}
    <path d="M0 92h360v30H0z" fill={mar} /><path d="M0 112q90-14 180 0t180-2v68a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill={chao} /><Marca lugar={m.lugar} />
    <g>{m.abrigo <= 5 ? <path d="M70 154l58-7M76 144l50 12M88 158l34-16" stroke="#7a5532" strokeWidth="5" strokeLinecap="round" /> : <><path d="M62 156V104M148 156V104M76 148V92M134 148V92M72 92h68" stroke="#7a5532" strokeWidth="5" strokeLinecap="round" fill="none" />{Array.from({ length: Math.ceil(Math.min(100, m.abrigo) / 20) }, (_, k) => { const n = 4 - k, y = 88 + n * 9.5, x0 = 72 - n * 4.6, w = 68 + n * 9.2, z = 9; return <path key={k} d={`M${x0 - 3} ${y}h${w + 6}l3 9${Array.from({ length: z }, (_, j) => `l${-(w + 12) / z / 2} ${j % 2 ? 6 : 4}l${-(w + 12) / z / 2} ${j % 2 ? -6 : -4}`).join('')}z`} fill={n % 2 ? folha : `color-mix(in oklab, ${folha} 80%, #fff)`} />; })}</>}</g>
    <g transform="translate(196 152)"><path d="M-20 4l40-8M-20-4l40 8" stroke="#5e3d22" strokeWidth="7" strokeLinecap="round" />{m.fogo > 0 ? <><path d={`M0 0C${-20 * f - 6} ${-14 * f - 4} ${-8 * f} ${-34 * f - 8} 0 ${-50 * f - 10}C${8 * f} ${-32 * f - 6} ${20 * f + 6} ${-14 * f - 4} 0 0z`} fill="#f0792c" /><path d={`M0 0C${-9 * f - 3} ${-8 * f} ${-4 * f} ${-18 * f - 4} 0 ${-28 * f - 5}C${5 * f} ${-16 * f - 4} ${10 * f + 3} ${-8 * f} 0 0z`} fill="#ffd45c" /></> : <path d="M-4-8q-8-10 0-18t0-16" stroke="#8a8a8a" strokeWidth="3" fill="none" opacity=".7" />}</g>
    <g transform="translate(246 128)"><rect width="30" height="36" rx="4" fill="#d8e6ea" stroke="#5a6b74" strokeWidth="2" /><rect x="2" y={34 - m.agua * 0.32} width="26" height={m.agua * 0.32} rx="2" fill="#2f8fc4" /></g>
    <g transform="translate(296 122)"><path d="M0 44V4h46v40M0 8h46" stroke="#7a5532" strokeWidth="4" fill="none" />{Array.from({ length: Math.round(m.comida / 25) }, (_, k) => <path key={k} transform={`translate(${7 + k * 11} 12)`} d="M0 0q7 9 0 19q-7-10 0-19zM0 18l-4 6h8z" fill="#6f8fa3" />)}</g>
    {Array.from({ length: gente }, (_, k) => <g key={k} transform={`translate(${150 + (k % 4) * 26 - (k > 3 ? 12 : 0)} ${k > 3 ? 184 : 176})`}><path d="M-8 6q0-17 8-17t8 17z" fill={k === 0 ? 'var(--tom)' : m.junta ? ['#7a4b9a', '#2b5d8a', '#3f7a1c', '#9a5a00'][(k - 1) % 4] : '#2b5d8a'} /><circle cy="-15" r="5.500" fill={PELE[k % 4]} /></g>)}
  </svg>;
}

export function Palco71({ curva, falhas, viradas, cadeiras = 3, guia, rotulo }: { curva: readonly number[]; falhas: number[]; viradas?: number[]; cadeiras?: number; guia?: readonly number[]; rotulo: string }) {
  const X = [52, 137, 222, 307], Y = (n: number) => 122 - n * 27;
  const linha = (c: readonly number[]) => { let d = `M20 ${Y(c[0])}`; c.forEach((n, k) => { const px = k ? X[k - 1] : 20, py = k ? Y(c[k - 1]) : Y(c[0]); d += ` C${px + 38} ${py} ${X[k] - 38} ${Y(n)} ${X[k]} ${Y(n)}`; }); return `${d} L340 ${Y(c[3])}`; };
  return <svg className="cena71" viewBox="0 0 360 180" role="img" aria-label={rotulo}>
    <rect width="360" height="180" rx="12" fill="#1c1533" /><path d="M60 0L10 150h100zM180 0l-55 150h110zM300 0l-50 150h100z" fill="#fff" opacity=".07" /><path d="M0 142h360v26a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#3a2a5e" />
    {[1, 2, 3].map(n => <path key={n} d={`M20 ${Y(n)}h320`} stroke="#fff" opacity=".12" />)}{guia && <path d={linha(guia)} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 6" opacity=".75" />}
    <path d={`${linha(curva)} L340 142 L20 142z`} fill="#ff8a5c" opacity=".22" /><path className="onda71" d={linha(curva)} fill="none" stroke="#ff9d6e" strokeWidth="4" strokeLinecap="round" />
    {curva.map((n, k) => <g key={k}>{falhas.includes(k) ? <path d={`M${X[k] - 9} ${Y(n) - 9}l18 18m0-18l-18 18`} stroke="#ff5a6e" strokeWidth="4" strokeLinecap="round" /> : <circle cx={X[k]} cy={Y(n)} r={5 + n} fill="#ffd45c" />}<text x={X[k]} y="137" textAnchor="middle" fontSize="13" fill="#d9d0f2">{TRECHOS71[k]}</text></g>)}
    {viradas && Array.from({ length: cadeiras }, (_, k) => { const v = viradas.includes(k); return <g key={k} transform={`translate(${90 + k * 90} 160)`}><path d="M-19 16v-26q0-11 11-11h16q11 0 11 11v26z" fill={v ? '#d9483b' : '#59478a'} />{v && <><circle cy="-6" r="8" fill={PELE[(k + 1) % 4]} /><path d="M-11 16q0-13 11-13t11 13z" fill="#1c1533" /></>}</g>; })}
    {!viradas && Array.from({ length: 15 }, (_, k) => <circle key={k} cx={14 + k * 24} cy={172 - (k % 2) * 6} r="8" fill="#120d24" />)}
  </svg>;
}

/** VIDA 71 · o desenho da restauração: a máquina do jogo com o que saiu, o que está podre e o que já ficou pronto, e o lugar. */
import type { ReactNode } from 'react';
import type { Lugar71, P71 } from '../../motor/v71/dados/restauro71';
import { formaDaVersao, versaoVeiculo } from '../../motor/dados/bens';
import { perfilDoCarro, FAMILIAS } from '../ilustracao/carros';
import { amostraDoVeiculo } from '../ilustracao/veiculos';
import { circulo, clarear, escurecer, Ilustracao, misturar, ret, suave, type Amostra, type Peca } from '../ilustracao/nucleo';

export interface Vista71 {
  versaoId: string; semente: string; cor: string; dois?: boolean; pintado: boolean;
  partes: Partial<Record<P71, { fora?: boolean; pronto?: boolean; est: number; orig?: boolean }>>;
}
export type Cenario71 = Lugar71 | 'trabalho' | 'saida' | 'encontro' | 'estrada';

const TIRA_LATARIA = new Set(['para-choque', 'cromado', 'porta', 'macaneta', 'retrovisor', 'grade', 'vinco', 'reflexo', 'riscos', 'ferrugem', 'soleira', 'entrada-de-ar', 'tampa-combustivel', 'borracha-da-cintura', 'moldura', 'estribo', 'antena']);
const LUZ = /^(farol|lanterna|aro-do-farol|casco-do-farol|mascara-do-farol)/;
const MOTO_LATA = /^(tanque|faixa-do-tanque|joelheira|paralama|rabeta|carenagem|escudo|avental|tampa-lateral|carroceria|banco|selim|garupa|grafismo|cabeca-de-indio)/;
const MOTO_MOTOR = /^(motor|carter|cabecote|cilindro|aletas|bloco|coletor|escap|tampa-da-embreagem|tampa-de-valvula|tampa-do|varetas|filtro|eixo-do-comando|saida-de-ar)/;

function desenhar(x: Vista71): Amostra {
  const ver = versaoVeiculo(x.versaoId), forma = formaDaVersao(ver, ver?.classe), p = x.partes, lat = p.lataria!, latOk = !!lat.pronto;
  const cor = x.pintado ? x.cor : latOk ? '#9b9c99' : lat.fora ? misturar(x.cor, '#8d857c', 0.6) : misturar(x.cor, '#94785e', 0.42);
  const fora = (k: P71) => !!p[k]?.fora && !p[k]?.pronto;
  const a = amostraDoVeiculo(forma, cor, x.versaoId, x.semente, x.pintado ? 96 : latOk ? 70 : 30, x.dois ? { tetoCor: '#f0ebdd' } : undefined);
  const out: Peca[] = [], ehCarro = forma in FAMILIAS;
  if (!ehCarro) {
    for (const q of a.pecas) {
      const k = q.marca ?? '';
      if (fora('lataria') && MOTO_LATA.test(k)) continue;
      if (fora('motor') && MOTO_MOTOR.test(k)) continue;
      if (fora('eletrica') && LUZ.test(k)) continue;
      if (fora('eletrica') && q.tipo === 'luz') { out.push({ tipo: 'massa', d: (q as { d: string }).d, cor: '#2a2521', semVolume: true }); continue; }
      out.push(q.tipo === 'pneu' && !lat.fora && !latOk ? { ...q, corAro: '#8c7c6b' } as Peca : q);
    }
    if (!latOk && !fora('lataria')) for (const [ox, oy, r] of [[112, 58, 5], [146, 55, 3.6], [62, 66, 4.4]] as const) out.push({ tipo: 'massa', d: circulo(ox, oy, r), cor: '#92542f', semVolume: true, semContorno: true, opacidade: 0.8 } as Peca);
    if (fora('eletrica')) out.push({ tipo: 'linha', d: 'M150 44q14 4 8 20t10 16', larg: 1.6, cor: '#c0392b' }, { tipo: 'linha', d: 'M148 46q4 12 16 14', larg: 1.6, cor: '#2f6fa8' });
    return { ...a, pecas: out };
  }
  const P = perfilDoCarro(forma as keyof typeof FAMILIAS, x.versaoId, x.semente), estofo = p.interior?.pronto ? (p.interior.orig ? '#a4553c' : '#54575c') : '#6d5b49';
  const vaoE = P.eT + P.r + 9, vaoD = P.eD - P.r - 8, cint = P.cint, solo = P.solo;
  const banco = (bx: number): Peca => ({ tipo: 'massa', d: suave([[bx - 7, solo - 5], [bx - 9, cint - 5], [bx - 4, cint - 7], [bx + 1, solo - 14], [bx + 12, solo - 13], [bx + 13, solo - 5]], true, 0.35), cor: estofo });
  for (const q of a.pecas) {
    const k = q.marca ?? '';
    if (fora('lataria') && TIRA_LATARIA.has(k)) continue;
    if (fora('eletrica') && LUZ.test(k)) { if ('d' in q) out.push({ tipo: 'massa', d: (q as { d: string }).d, cor: '#2a2521', semVolume: true }); continue; }
    if (k === 'vidro' && fora('interior')) { out.push({ tipo: 'massa', d: (q as { d: string }).d, cor: '#2f2a26', semVolume: true }); continue; }
    if (k === 'vidro' && p.interior?.pronto) { out.push({ ...q, claro: true } as Peca); continue; }
    if (q.tipo === 'pneu') { if (!fora('motor')) out.push(!lat.fora && !latOk ? { ...q, cy: q.cy + 1.2, corAro: '#8c7c6b' } : q); continue; }
    if (k === 'faixa-branca' && (fora('motor') || (!latOk && !lat.fora))) continue;
    out.push(q);
  }
  if (fora('lataria') && vaoD - vaoE > 20) {
    out.push({ tipo: 'massa', d: ret(vaoE, cint + 1, vaoD - vaoE, solo - cint - 5, 3), cor: '#2f2a26', semVolume: true });
    if (!fora('interior')) out.push(banco(vaoE + 14), ...(vaoD - vaoE > 52 ? [banco(vaoD - 22)] : []));
  }
  if (!latOk) {
    const L = P.x1 - P.x0, onde: [number, number, number][] = [[P.x0 + 9, solo - 9, 6], [P.x1 - 12, solo - 11, 5], [vaoE - 2, solo - 7, 5], [vaoD + 3, solo - 8, 4.6], [P.x0 + L * 0.13, P.tras + 9, 4], [P.x0 + L * 0.52, cint + 8, 4.4], [P.x1 - 24, P.capo + 9, 4.2]];
    for (const [ox, oy, r] of onde.slice(0, lat.est < 40 ? 7 : 4)) out.push({ tipo: 'massa', d: suave([[ox - r, oy], [ox - r * 0.4, oy - r * 0.8], [ox + r * 0.7, oy - r * 0.5], [ox + r, oy + r * 0.3], [ox + r * 0.1, oy + r * 0.7]], true, 0.5), cor: '#92542f', semVolume: true, semContorno: true, opacidade: 0.9 } as Peca, { tipo: 'massa', d: circulo(ox, oy, r * 0.36), cor: '#5d3320', semVolume: true, semContorno: true } as Peca);
  }
  if (fora('motor')) for (const cx of [P.eT, P.eD]) out.push({ tipo: 'metal', d: `M${cx - 7} 122L${cx - 2} ${solo + 1}H${cx + 2}L${cx + 7} 122H${cx + 4.4}L${cx} ${solo + 8}L${cx - 4.4} 122Z`, cor: '#c0392b' });
  if (fora('eletrica')) out.push({ tipo: 'linha', d: `M${P.x1 - 6} ${P.capo + 9}q8 6 3 14t6 12M${P.x1 - 9} ${P.capo + 10}q3 9 9 11`, larg: 1.6, cor: '#c0392b' }, { tipo: 'linha', d: `M${P.x1 - 8} ${P.capo + 10}q12 2 9 16`, larg: 1.6, cor: '#2f6fa8' });
  return { ...a, pecas: out };
}
function Motor({ x, y, pronto }: { x: number; y: number; pronto: boolean }) {
  const a = pronto ? '#8f969c' : '#7a5b45', b = pronto ? '#c9483a' : '#5e4434';
  return <g transform={`translate(${x} ${y})`} stroke="#241f1b" strokeWidth=".8"><path d="M4 34L10 20H34L40 34M10 20L36 34M34 20L8 34" fill="none" stroke="#4b4f55" strokeWidth="2" /><rect x="8" y="6" width="28" height="15" rx="2" fill={a} /><rect x="10" y="1" width="24" height="6" rx="1.500" fill={b} />{[13, 19, 25].map(k => <rect key={k} x={k} y="9" width="3.500" height="9" fill={escurecer(a, 0.25)} />)}<circle cx="38" cy="15" r="5" fill={escurecer(a, 0.3)} /><circle cx="38" cy="15" r="1.800" fill={clarear(a, 0.4)} /></g>;
}
const Bandeirinhas = () => <g><path d="M0 12Q90 32 180 12T360 12" fill="none" stroke="#5b5148" />{Array.from({ length: 15 }, (_, k) => <path key={k} d={`M${4 + k * 24} ${14 + 9 * Math.abs(Math.sin(k * 0.45))}h10l-5 9z`} fill={['#d9534a', '#efc04a', '#4f93c4', '#6aa860'][k % 4]} />)}</g>;
const FUNDO: Record<Cenario71, ReactNode> = {
  celeiro: <><rect width="360" height="210" fill="#6f5238" />{Array.from({ length: 13 }, (_, k) => <rect key={k} x={k * 28} width="27" height="150" fill={k % 2 ? '#7a5b3e' : '#735439'} />)}<path d="M250 0L360 0L330 150L150 150Z" fill="#f4d48a" opacity=".22" /><rect y="150" width="360" height="60" fill="#8a6a44" /><path d="M0 182q40-12 80 0t90 2 90-3 100 1v28H0z" fill="#c9a452" /><g fill="#d9b65f" stroke="#9c7a33"><rect x="6" y="112" width="50" height="26" rx="3" /><rect x="12" y="86" width="46" height="26" rx="3" /></g></>,
  garagem: <><rect width="360" height="210" fill="#d8cfbd" /><rect y="156" width="360" height="54" fill="#a79c8c" /><rect x="14" y="30" width="92" height="5" fill="#7c6247" /><rect x="14" y="66" width="92" height="5" fill="#7c6247" /><g stroke="#5b4a38" strokeWidth=".8"><rect x="20" y="12" width="24" height="18" fill="#b98d5a" /><rect x="50" y="18" width="16" height="12" fill="#8fa6b0" /><rect x="74" y="10" width="26" height="20" fill="#c9a06b" /><rect x="54" y="48" width="36" height="18" fill="#a86a52" /></g><rect x="236" y="18" width="84" height="62" fill="#bcd6e2" stroke="#8a765c" strokeWidth="4" /><path d="M278 18v62M236 49h84" stroke="#8a765c" strokeWidth="3" /></>,
  subsolo: <><rect width="360" height="210" fill="#6d7278" /><rect width="360" height="30" fill="#5a5f65" /><rect y="150" width="360" height="60" fill="#53585d" /><g fill="#878d93"><rect x="22" y="30" width="34" height="126" /><rect x="304" y="30" width="34" height="126" /></g><g fill="#e0b13c"><rect x="22" y="112" width="34" height="14" /><rect x="304" y="112" width="34" height="14" /></g><path d="M92 14h70M200 14h70" stroke="#f6f2dc" strokeWidth="5" /><path d="M70 204L92 164M292 204L270 164" stroke="#d9dcdf" strokeWidth="4" /></>,
  patio: <><rect width="360" height="210" fill="#c9d9e0" /><path d="M0 78h360v76H0z" fill="#a5a08f" /><path d="M0 78h360" stroke="#7d7868" strokeWidth="3" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 32 + 8} 78v76`} stroke="#8c8775" strokeWidth="2" />)}<rect y="150" width="360" height="60" fill="#b39a78" /><g fill="#3a3a3c">{[[20, 144], [34, 144], [27, 132], [326, 146], [340, 146]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" />)}</g><path d="M0 178q60-8 120 0t120-2 120 2v32H0z" fill="#a48b69" /></>,
  leilao: <><rect width="360" height="210" fill="#4d5560" /><rect y="150" width="360" height="60" fill="#6d747d" /><path d="M70 0L10 160H160ZM290 0L200 160H350Z" fill="#fff4cf" opacity=".16" /><g fill="#2f353d">{[20, 56, 96, 262, 300, 336].map((x, k) => <g key={x}><circle cx={x} cy={124 + (k % 2) * 4} r="8" /><rect x={x - 12} y={132 + (k % 2) * 4} width="24" height="24" rx="8" /></g>)}</g><rect x="140" y="14" width="80" height="34" rx="3" fill="#f3ead2" /><text x="180" y="37" textAnchor="middle" fontSize="17" fontWeight="700" fill="#3a2f22">LOTE 14</text></>,
  trabalho: <><rect width="360" height="210" fill="#c9d0cf" /><rect y="156" width="360" height="54" fill="#9aa09f" /><path d="M0 156h360" stroke="#7f8685" strokeWidth="2" /><rect x="12" y="16" width="104" height="64" rx="3" fill="#b08a5c" stroke="#7c5f3c" strokeWidth="2" /><g stroke="#3d4247" strokeWidth="3.500" strokeLinecap="round"><path d="M26 28v26M26 28l-4-4M26 28l4-4M42 26v30M58 28v20" /><path d="M54 28h8M76 30l14 22M92 28v26M104 28v18" /></g><circle cx="42" cy="58" r="5" fill="none" stroke="#3d4247" strokeWidth="3" /><rect x="238" y="18" width="104" height="58" rx="2" fill="#cfe6ee" stroke="#6d7776" strokeWidth="4" /><path d="M290 18v58" stroke="#6d7776" strokeWidth="3" /><path d="M180 0v18" stroke="#4d5453" strokeWidth="2" /><path d="M164 28q16-22 32 0z" fill="#e0a83a" /><path d="M164 28L130 120H230L196 28Z" fill="#fff3c4" opacity=".28" /></>,
  rua: <><rect width="360" height="210" fill="#bfe0ee" /><rect y="40" width="96" height="112" fill="#e8cfa8" /><path d="M-6 42L48 12L102 42Z" fill="#b2553e" /><rect x="34" y="96" width="26" height="56" fill="#7b5236" /><rect x="8" y="62" width="22" height="22" fill="#9cc6d6" /><rect x="256" y="56" width="110" height="96" fill="#cfdcc4" /><path d="M250 58h116l-10-20H262z" fill="#6f7f8c" /><rect x="282" y="78" width="26" height="24" fill="#9cc6d6" /><circle cx="216" cy="106" r="26" fill="#6aa05b" /><rect x="212" y="124" width="8" height="28" fill="#74563a" /><rect y="150" width="360" height="12" fill="#c9c3b6" /><rect y="162" width="360" height="48" fill="#6f7378" /></>,
  oficina: null, saida: null,
  encontro: <><rect width="360" height="210" fill="#bfe0ee" /><path d="M0 104q70-26 150-8t210-6v60H0z" fill="#8fbd74" /><rect y="140" width="360" height="70" fill="#7db062" /></>,
  estrada: <><rect width="360" height="210" fill="#f2c98f" /><circle cx="276" cy="84" r="24" fill="#fbe7b0" /><path d="M0 112q60-34 128-10t120-8 112 4v60H0z" fill="#9a8a6a" /><path d="M0 132q90-20 180-4t180-6v40H0z" fill="#7f9a58" /><rect y="160" width="360" height="50" fill="#6b655f" /><path d="M0 197h40M70 197h40M140 197h40M210 197h40M280 197h40" stroke="#f0e3b8" strokeWidth="3" /></>
};
FUNDO.oficina = FUNDO.trabalho; FUNDO.saida = FUNDO.rua;

export function Cena71({ x, lugar, rotulo, ligado, fumaca, fita, etiquetas, rival }: { x: Vista71; lugar: Cenario71; rotulo: string; ligado?: boolean; fumaca?: boolean; fita?: number; etiquetas?: boolean; rival?: string }) {
  const p = x.partes, ver = versaoVeiculo(x.versaoId), forma = formaDaVersao(ver, ver?.classe), carro = forma in FAMILIAS, P = perfilDoCarro(carro ? forma as keyof typeof FAMILIAS : 'seda', carro ? x.versaoId : undefined, x.semente);
  const fora = (k: P71) => lugar === 'trabalho' && !!p[k]?.fora && !p[k]?.pronto;
  const outro = rival ? versaoVeiculo(rival) : undefined, fo = outro && formaDaVersao(outro, outro.classe);
  return <svg className="cena71" viewBox="0 0 360 210" role="img" aria-label={rotulo}>{FUNDO[lugar]}
    {lugar === 'encontro' && outro && <><g transform="translate(-14 58) scale(.62)" opacity=".95"><Ilustracao a={amostraDoVeiculo(fo!, '#3f6d8f', outro.id, 'a', 95)} largura={240} /></g><g transform="translate(222 58) scale(.62)" opacity=".95"><Ilustracao a={amostraDoVeiculo(fo!, '#c9772e', outro.id, 'b', 95)} largura={240} /></g></>}
    {lugar === 'encontro' && <><Bandeirinhas /><ellipse cx="180" cy="184" rx="140" ry="11" fill="#6a9c51" /></>}
    <g transform={carro ? 'translate(24 23) scale(1.3)' : 'translate(48 48) scale(1.1)'}><g className={ligado && lugar === 'saida' ? 'treme71' : undefined}><Ilustracao a={desenhar(x)} largura={240} />
      {carro && ligado && (lugar === 'saida' || lugar === 'estrada') && <path d={`M${P.x1 - 2} ${P.capo + 7}L${P.x1 + 58} ${P.capo - 4}V${P.capo + 36}Z`} fill="#fff2b0" opacity=".55" />}
      {carro && lugar === 'celeiro' && <g transform={`translate(${(P.tT + P.tD) / 2 - 8} ${P.teto - 15})`}><path d="M2 9q0-7 8-6q2-6 6-4q3 1 2 5q0 9-8 10q-7 1-8-5z" fill="#f3ede0" stroke="#5a4b3a" strokeWidth=".8" /><path d="M14-1q2-3 4 0z" fill="#c0392b" /><path d="M18 2l4 1-4 1z" fill="#e0a030" /></g>}
      {carro && lugar === 'garagem' && <path d={`M${P.x0 - 3} ${P.solo - 4}L${P.x0 + 2} ${P.tras - 2}Q${P.tT - 6} ${P.teto - 6} ${(P.tT + P.tD) / 2} ${P.teto - 3}L${(P.tT + P.tD) / 2 + 5} ${P.cint + 6}Q${P.eT + 30} ${P.solo - 14} ${P.eT + 16} ${P.solo}Z`} fill="#c8bda6" stroke="#8b7f69" />}
      {fita && fita < 4 ? <g transform={carro ? `translate(${P.pb + 6} ${P.capo - 12})` : 'translate(196 20)'}><path d="M-4 8l-4 14 8-4 8 4-4-14z" fill={fita === 1 ? '#2f6fa8' : '#a33a34'} /><circle r="10" fill={fita === 1 ? '#3f86c4' : '#c5493f'} stroke="#f4e9cc" strokeWidth="2" /><text textAnchor="middle" y="4.500" fontSize="12" fontWeight="700" fill="#fff">{fita}º</text></g> : null}
      {(fumaca || (ligado && lugar === 'saida')) && <g className="fumo71" fill={fumaca ? '#4b4744' : '#e9ecee'}><circle cx={P.x0 - 8} cy="112" r="6" /><circle cx={P.x0 - 20} cy="106" r="9" /><circle cx={P.x0 - 36} cy="98" r="12" /></g>}</g></g>
    {(fora('motor') || (lugar === 'trabalho' && p.motor?.pronto && !p.lataria?.pronto)) && <Motor x={3} y={150} pronto={!!p.motor?.pronto} />}
    {fora('interior') && <g stroke="#2b241d" strokeWidth=".8"><path d="M306 202q-3-26 4-34h10l1 24h24v10z" fill="#7a634c" /><path d="M314 176l5 6M328 194l8 3" stroke="#d9c79a" strokeWidth="2" /></g>}
    {fora('lataria') && carro && <g stroke="#2b241d" strokeWidth=".8"><path d="M306 114q22-3 30 2l3 38h-34z" fill={misturar(x.cor, '#8d857c', 0.5)} /></g>}
    {lugar === 'trabalho' && etiquetas && <g fill="#f3e3a4" stroke="#8a7a45" strokeWidth=".6">{[0, 1, 2, 3].map(k => <g key={k}><rect x={236 + k * 24} y="84" width="19" height="14" rx="1" fill="#a8b7bd" /><rect x={239 + k * 24} y="88" width="13" height="6" /></g>)}</g>}
  </svg>;
}

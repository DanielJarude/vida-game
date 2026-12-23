/**
 * VIDA 56 · o lugar de trabalho desenhado, para as seis famílias de ofício que a 53 criou sem desenho (o consultório, a
 * prancheta, a repartição, a aula, o apito, a comissão técnica). O desenho lê o estado do emprego:
 *   os feitos            um quadro na parede para cada trabalho de que você se orgulha (até oito), enquanto durar o emprego;
 *   o clima com a chefia a figura da chefia, de frente (boa relação) ou de braços cruzados (relação ruim);
 *   o cansaço            a pilha de pendências sobre a mesa, do tamanho do estresse de agora;
 *   as marcas            o objeto que cada decisão deixou (o cartão, a planta riscada, o troféu...), até o ano em que vale.
 * Nada aqui é botão: as decisões ficam na lista de casos, logo abaixo.
 */
import type { Vida } from '../../motor/tipos';
import type { Oficio48 } from '../../motor/v44/tipos44';
import { conta48 } from '../../motor/v44/oficio/oficio48';
import { FAMILIAS56, MARCAS56, marcasVivas56 } from '../../motor/v56/oficio/oficio56';
import { CENA66, Cenario66, Objeto66 } from '../v66/Cenas66';
import { FAMILIAS66 } from '../../motor/v66/oficio66';
import './vida56.css';

export interface Lugar56Props { familia: string; feitos: number; clima: number; estresse: number; marcas: string[]; conta: boolean }

const CENA: Record<string, string> = { consultorio: 'o consultório', prancheta: 'o escritório de projetos', reparticao: 'a repartição', aula: 'a sala de aula', apito: 'o vestiário da arbitragem', comissao: 'a sala da comissão técnica' };

/** O objeto de cada marca. */
function Objeto({ d }: { d: string }) {
  switch (d) {
    case 'cartao': return <g><rect x="250" y="30" width="22" height="16" fill="#fff" stroke="#c2185b" /><path d="M257 36 q4 -5 4 1 q0 -6 4 -1 q0 4 -4 7 q-4 -3 -4 -7" fill="#c2185b" /></g>;
    case 'aparelho': return <g><rect x="296" y="62" width="34" height="46" rx="3" fill="#eceff1" stroke="#455a64" /><rect x="301" y="68" width="24" height="14" fill="#80cbc4" /><circle cx="313" cy="95" r="4" fill="#455a64" /></g>;
    case 'maleta': return <g><rect x="20" y="92" width="26" height="16" rx="2" fill="#6d4c41" /><path d="M28 92 v-5 h10 v5" fill="none" stroke="#3e2723" strokeWidth="2" /><path d="M31 100 h4 M33 98 v4" stroke="#fff" strokeWidth="1.5" /></g>;
    case 'planta_riscada': return <g><rect x="244" y="26" width="46" height="32" fill="#e3f2fd" stroke="#1565c0" /><path d="M250 34 h34 M250 42 h34 M250 50 h34" stroke="#90caf9" /><path d="M248 54 L286 30 M248 30 L286 54" stroke="#c62828" strokeWidth="2" /></g>;
    case 'premio': return <g><rect x="296" y="52" width="40" height="3" fill="#8d6e63" /><path d="M308 52 v-8 h-4 q-3 -12 12 -12 q15 0 12 12 h-4 v8 Z" fill="#c9a227" stroke="#8a6d1b" /></g>;
    case 'casarao': return <g><rect x="244" y="26" width="40" height="30" fill="#fff" stroke="#5d4037" /><path d="M250 52 v-14 l14 -8 l14 8 v14 Z" fill="#d7ccc8" stroke="#5d4037" /><rect x="261" y="42" width="6" height="10" fill="#5d4037" /></g>;
    case 'pilha': return <g>{[0, 1, 2, 3, 4, 5, 6].map(k => <rect key={k} x={236 + (k % 2) * 3} y={84 - k * 5} width="34" height="4" fill={k % 2 ? '#ffe0b2' : '#fff3e0'} stroke="#a1887f" strokeWidth="0.6" />)}<text x="254" y="46" textAnchor="middle" fontSize="6" fill="#c62828">PARADOS</text></g>;
    case 'oficio': return <g><rect x="246" y="92" width="30" height="12" fill="#8d6e63" stroke="#4e342e" /><rect x="250" y="86" width="20" height="8" fill="#fff" stroke="#999" /><circle cx="261" cy="98" r="1.5" fill="#ffd54f" /></g>;
    case 'elogio': return <g><rect x="248" y="26" width="30" height="24" fill="#fffde7" stroke="#c9a227" strokeWidth="2" /><path d="M254 34 h18 M254 39 h18 M254 44 h10" stroke="#999" /></g>;
    case 'cadeira': return <g><rect x="292" y="96" width="14" height="4" fill="#2e7d32" /><path d="M292 96 v-14 M294 100 v10 M304 100 v10" stroke="#2e7d32" strokeWidth="2" /></g>;
    case 'cartaz': return <g><rect x="248" y="24" width="28" height="38" fill="#fff8e1" stroke="#ef6c00" /><circle cx="262" cy="38" r="6" fill="#ef6c00" /><path d="M253 52 h18 M253 57 h12" stroke="#999" /></g>;
    case 'tala': return <g><rect x="150" y="80" width="12" height="6" rx="2" fill="#fff" stroke="#c62828" /><path d="M153 80 v6 M157 80 v6" stroke="#c62828" strokeWidth="0.8" /></g>;
    case 'jornal': return <g><rect x="246" y="92" width="36" height="12" fill="#eeeeee" stroke="#616161" /><rect x="249" y="94" width="12" height="8" fill="#9e9e9e" /><path d="M264 96 h14 M264 100 h14" stroke="#616161" /></g>;
    case 'geladeira': return <g><rect x="244" y="24" width="44" height="34" fill="#fff" stroke="#555" /><text x="266" y="33" textAnchor="middle" fontSize="5" fill="#555">ESCALA</text><path d="M249 39 h34 M249 45 h34" stroke="#bbb" /><path d="M249 51 h34" stroke="#c62828" strokeWidth="2" /></g>;
    case 'medalha': return <g><path d="M300 30 l6 16 l6 -16" fill="none" stroke="#1565c0" strokeWidth="3" /><circle cx="306" cy="52" r="7" fill="#c9a227" stroke="#8a6d1b" /></g>;
    case 'garoto': return <g><circle cx="300" cy="88" r="5" fill="#8d6e63" /><rect x="295" y="93" width="10" height="13" rx="3" fill="#fdd835" /><circle cx="316" cy="80" r="6" fill="#5d4037" /><rect x="310" y="86" width="12" height="20" rx="3" fill="#1565c0" /></g>;
    case 'trofeu': return <g><rect x="296" y="52" width="40" height="3" fill="#8d6e63" /><path d="M309 52 h14 v-4 h-4 v-5 q9 -2 8 -14 h-22 q-1 12 8 14 v5 h-4 Z" fill="#c9a227" stroke="#8a6d1b" /></g>;
    case 'racha': return <g><path d="M290 60 V108" stroke="#c62828" strokeWidth="2" strokeDasharray="4 3" />{[0, 1, 2].map(k => <circle key={`a${k}`} cx={272 - k * 9} cy={100} r="4" fill="#1565c0" />)}{[0, 1, 2].map(k => <circle key={`b${k}`} cx={302 + k * 9} cy={100} r="4" fill="#ef6c00" />)}</g>;
    default: return <Objeto66 d={d} />;
  }
}

/** O cenário de cada família (o que há na sala, sem depender do estado). */
function Cenario({ f }: { f: string }) {
  if (FAMILIAS66.includes(f)) return <Cenario66 f={f} />;
  if (f === 'consultorio') return <g><rect x="60" y="86" width="70" height="8" rx="3" fill="#b3e5fc" stroke="#0277bd" /><path d="M66 94 v14 M124 94 v14" stroke="#0277bd" strokeWidth="2" /><rect x="60" y="80" width="16" height="6" rx="3" fill="#fff" stroke="#0277bd" /></g>;
  if (f === 'prancheta') return <g><path d="M56 104 L80 70 H140 L128 104 Z" fill="#fff" stroke="#455a64" /><path d="M84 76 h46 M80 84 h44 M76 92 h44" stroke="#90a4ae" /><path d="M60 108 v-4 M126 108 v-4" stroke="#455a64" strokeWidth="2" /></g>;
  if (f === 'reparticao') return <g><rect x="52" y="84" width="96" height="6" fill="#8d6e63" /><rect x="52" y="90" width="96" height="18" fill="#a1887f" /><rect x="60" y="64" width="80" height="20" fill="#e0f2f1" stroke="#00695c" opacity="0.7" /><text x="100" y="62" textAnchor="middle" fontSize="6" fill="#00695c">ATENDIMENTO</text></g>;
  if (f === 'aula') return <g><rect x="56" y="30" width="96" height="40" fill="#2e4a3a" stroke="#5d4037" strokeWidth="2" /><path d="M64 44 h40 M64 54 h60" stroke="#e8f5e9" strokeWidth="1.5" />{[0, 1, 2].map(k => <g key={k}><rect x={62 + k * 30} y="96" width="20" height="4" fill="#bcaaa4" /><circle cx={72 + k * 30} cy="88" r="4.5" fill="#6d4c41" /></g>)}</g>;
  if (f === 'apito') return <g>{[0, 1, 2].map(k => <rect key={k} x={56 + k * 30} y="40" width="26" height="68" fill="#cfd8dc" stroke="#546e7a" />)}<rect x="66" y="52" width="6" height="9" fill="#fdd835" /><rect x="96" y="52" width="6" height="9" fill="#c62828" /><circle cx="129" cy="57" r="4" fill="#212121" /></g>;
  return <g><rect x="56" y="30" width="96" height="46" fill="#1b5e20" stroke="#fff" strokeWidth="1.5" /><path d="M104 30 v46" stroke="#fff" /><circle cx="104" cy="53" r="8" fill="none" stroke="#fff" />{[[72, 44], [80, 62], [128, 44], [136, 62]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.5" fill={k < 2 ? '#fdd835' : '#e53935'} />)}</g>;
}

export function Lugar56({ familia, feitos, clima, estresse, marcas, conta }: Lugar56Props) {
  const quadros = Math.max(0, Math.min(8, feitos));
  const pilha = estresse >= 75 ? 3 : estresse >= 55 ? 2 : estresse >= 35 ? 1 : 0;
  const humor = clima >= 58 ? 'bem' : clima >= 40 ? 'morno' : 'mal';
  const partes = [
    quadros ? `${quadros} ${quadros === 1 ? 'quadro' : 'quadros'} na parede, um por trabalho de que você se orgulha` : 'a parede ainda vazia',
    conta ? '' : humor === 'bem' ? 'a chefia de frente para você' : humor === 'morno' ? 'a chefia de lado' : 'a chefia de braços cruzados',
    pilha === 0 ? 'a mesa limpa' : pilha === 1 ? 'algumas pendências na mesa' : pilha === 2 ? 'uma pilha de pendências' : 'pendências até o alto',
    ...marcas.map(m => MARCAS56[m]?.legenda ?? '')
  ].filter(Boolean);
  const rotulo = `${CENA[familia] ?? CENA66[familia] ?? 'o lugar de trabalho'}: ${partes.join('; ')}`;
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-lugar56={familia} data-quadros56={quadros} data-pilha56={pilha} data-chefia56={conta ? '' : humor} data-marcas56={marcas.join(' ')}>
        <rect width="360" height="110" fill="#f3efe7" />
        <rect y="110" width="360" height="40" fill="#cdbfa8" />
        <path d="M0 110 H360" stroke="#a89880" />
        {/* os feitos na parede */}
        {Array.from({ length: quadros }, (_, k) => <g key={k}><rect x={164 + (k % 4) * 18} y={22 + Math.floor(k / 4) * 20} width="13" height="15" fill="#fff" stroke="#8a6d4b" strokeWidth="1.2" /><path d={`M${167 + (k % 4) * 18} ${29 + Math.floor(k / 4) * 20} h7 M${167 + (k % 4) * 18} ${32 + Math.floor(k / 4) * 20} h5`} stroke="#bbb" strokeWidth="0.8" /></g>)}
        <Cenario f={familia} />
        {/* você, e a mesa com as pendências */}
        <rect x="150" y="92" width="62" height="5" fill="#8d6e63" /><path d="M154 97 v13 M208 97 v13" stroke="#6d4c41" strokeWidth="2" />
        <circle cx="181" cy="74" r="7" fill="#7a5a43" /><rect x="173" y="81" width="16" height="12" rx="3" fill="#37474f" />
        {Array.from({ length: pilha * 3 }, (_, k) => <rect key={k} x={196 + (k % 2) * 2} y={88 - k * 3.2} width="13" height="2.6" fill={k % 2 ? '#fff' : '#ffe0b2'} stroke="#a1887f" strokeWidth="0.4" />)}
        {/* a chefia */}
        {!conta && (
          <g transform="translate(26 0)">
            <circle cx="0" cy="62" r="7" fill="#5d4b3c" /><rect x="-9" y="69" width="18" height="34" rx="4" fill={humor === 'bem' ? '#2e7d32' : humor === 'morno' ? '#757575' : '#b03a2e'} />
            {humor === 'mal' ? <path d="M-9 80 h18 M-7 84 h14" stroke="#fff" strokeWidth="2" /> : humor === 'bem' ? <path d="M-4 64 q4 4 8 0" stroke="#fff" strokeWidth="1.2" fill="none" /> : null}
            <text x="0" y="118" textAnchor="middle" fontSize="6" fill="#555">chefia</text>
          </g>
        )}
        {marcas.map(m => <Objeto key={m} d={MARCAS56[m]?.desenho ?? ''} />)}
      </svg>
      <figcaption>{rotulo.charAt(0).toUpperCase() + rotulo.slice(1)}.</figcaption>
    </figure>
  );
}

/** O lugar do emprego de agora (só para as famílias que a 56 desenhou). */
export function LugarDoOficio56({ vida, o }: { vida: Vida; o: Oficio48 }) {
  const e = vida.trabalho.atual;
  if (!e || !(FAMILIAS56.includes(o.familia) || FAMILIAS66.includes(o.familia))) return null;
  return <Lugar56 familia={o.familia} feitos={e.feitos ?? 0} clima={e.clima ?? 50} estresse={vida.mente.estresse} marcas={marcasVivas56(vida, o)} conta={conta48(vida)} />;
}

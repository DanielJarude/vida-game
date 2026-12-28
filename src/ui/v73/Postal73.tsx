/** VIDA 73 · o cartão-postal de cada destino: a cena do lugar (praia, serra, cidade, templo…) nas cores do jogo. */
import type { ReactNode } from 'react';
import type { Lugar73 } from '../../motor/v73/viagens73';

type Cena = 'praia' | 'serra' | 'neve' | 'cidade' | 'templo' | 'deserto' | 'mata' | 'casario' | 'barco' | 'casa' | 'ruina';
const REGRAS: [RegExp, Cena][] = [
  [/^a casa de/i, 'casa'], [/cruzeiro|veleiro|galápagos|veneza|amsterd/i, 'barco'], [/pirâmide|cairo|machu|cusco|atenas|acrópole|roma|petra|angkor|chichén|cancún|páscoa|missões|teotihuac/i, 'ruina'],
  [/bariloche|ushuaia|suíça|moritz|alpes|noruega|islândia|torres del paine|vancouver|nepal|joaquim/i, 'neve'], [/deserto|marrakech|atacama|uyuni|uluru|petra|jalapão|lençóis|moçambique|serengeti|kruger|quênia|safári/i, 'deserto'],
  [/amazônia|manaus|floresta|pantanal|bonito|foz|gorilas|parintins|alter|costa rica|belém/i, 'mata'],
  [/fátima|lourdes|santiago d|caminho|jerusalém|varanasi|aparecida|lapa|trindade|juazeiro|luján|kyoto|tailândia|índia|taj|istambul|vietnã|japão|pequim|muralha/i, 'templo'],
  [/praia|mar\b|ilha|litoral|noronha|porto de g|maragogi|búzios|guarujá|bombinhas|fiji|taiti|maldivas|bali|havaí|punta|miami|corais|cabo verde|natal|fortaleza|recife|rio de janeiro|florian|paraty|dubrovnik|amalfi|provença|sydney/i, 'praia'],
  [/serra|chapada|montanha|pico|itatiaia|petrópolis|gramado|campos do jordão|monte verde|bento|ibitipoca|escócia|zelândia|mendoza/i, 'serra'],
  [/ouro preto|tiradentes|são luís|salvador|cartagena|havana|praga|cracóvia|toscana|florença|lisboa|porto|holambra|dublin|irlanda|edimburgo|baviera|viena|budapeste/i, 'casario']
];
const cenaDe = (x: Lugar73): Cena => REGRAS.find(([r]) => r.test(x.nome))?.[1] ?? (x.regiao === 'br_litoral' ? 'praia' : x.regiao === 'br_serra' ? 'serra' : x.regiao === 'br_interior' ? 'mata' : REGRAS.find(([r]) => r.test(x.descricao))?.[1] ?? 'cidade');

const CEU: Record<Cena, [string, string]> = {
  praia: ['#8fcbd9', '#f3e3bf'], serra: ['#a9c8d6', '#e9dcc0'], neve: ['#9fb8cf', '#e6edf2'], cidade: ['#6d7fa8', '#e8b98d'], templo: ['#e2a56b', '#f4ddb4'], deserto: ['#e0a468', '#f6dfae'],
  mata: ['#9cc7b0', '#e4e6bd'], casario: ['#8fb4cf', '#f2dcbc'], barco: ['#7fb0cc', '#f0dcc0'], casa: ['#a7c4d6', '#f1dfc2'], ruina: ['#d99c67', '#f4dcae']
};
function desenho(c: Cena, k: number): ReactNode {
  switch (c) {
    case 'praia': return <><path d="M0 66H160V96H0Z" fill="#3f93a8" /><path d="M0 72q20-4 40 0t40 0t40 0t40 0v28H0Z" fill="#2f7f97" /><path d="M0 96q50-18 160-6V110H0Z" fill="#ecd3a0" /><path d="M124 92c-2-18 2-32 10-44" stroke="#7a5634" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M134 48c-12-8-22-4-26 4 10-3 18-3 26-4zM134 48c12-9 22-5 24 3-9-3-16-3-24-3zM134 48c-4-12-14-15-20-12 8 3 14 7 20 12zM134 48c3-12 12-16 19-13-8 3-14 8-19 13zM134 48c-8 0-14 7-13 14 4-6 8-10 13-14z" fill="#3c7a4e" /></>;
    case 'serra': return <><path d="M0 92L34 44l20 24 26-38 34 42 16-16 30 36v18H0Z" fill="#6f8f7e" /><path d="M0 104l30-30 24 18 30-30 30 28 18-12 28 22v10H0Z" fill="#3f6b52" />{[22, 48, 104, 136].map(x => <path key={x} d={`M${x} 82l7 14h-14zM${x} 90l9 15h-18z`} fill="#2d5140" />)}</>;
    case 'neve': return <><path d="M0 98L38 34l24 36 22-44 42 58 12-14 22 28v12H0Z" fill="#6d87a0" /><path d="M38 34l11 17-7 5-6-4-8 5zM84 26l15 21-8 6-7-5-9 6-4-9z" fill="#fff" /><path d="M0 98q40-14 80-4t80-4v20H0Z" fill="#eef3f6" />{[24, 134].map(x => <path key={x} d={`M${x} 74l8 14h-16zM${x} 82l11 17h-22z`} fill="#40616b" />)}</>;
    case 'cidade': return <><circle cx={k % 2 ? 122 : 40} cy="40" r="11" fill="#f7e2b4" />{[[4, 54, 18], [24, 38, 16], [42, 60, 20], [64, 26, 14], [80, 46, 20], [102, 34, 16], [120, 58, 18], [140, 44, 18]].map(([x, y, w], j) => <g key={x}><rect x={x} y={y} width={w} height={110 - y} fill={j % 2 ? '#3f4c70' : '#515f86'} />{Array.from({ length: Math.floor((100 - y) / 9) }, (_, r) => <g key={r} fill="#f3cf87" opacity={(r + j + k) % 3 ? 0.85 : 0.25}><rect x={x + 3} y={y + 5 + r * 9} width="3.5" height="4" /><rect x={x + w - 7} y={y + 5 + r * 9} width="3.5" height="4" /></g>)}</g>)}</>;
    case 'templo': return <><circle cx="80" cy="46" r="26" fill="#f7e7c0" opacity="0.8" /><path d="M58 104V66h44v38z" fill="#a85b41" /><path d="M48 68q32-10 64 0l-8-14H56zM56 54q24-8 48 0l-8-12H64zM74 42h12l-6-14z" fill="#7a3a34" /><path d="M74 104V84a6 6 0 0 1 12 0v20z" fill="#4c2a28" /><path d="M0 104h160v6H0z" fill="#8a6a45" />{[24, 136].map(x => <g key={x}><path d={`M${x} 104V84`} stroke="#5d432e" strokeWidth="3" /><circle cx={x} cy="78" r="11" fill="#7f9a57" /></g>)}</>;
    case 'deserto': return <><circle cx="120" cy="36" r="12" fill="#fbeec4" /><path d="M0 84q40-26 80-6t80-10v42H0Z" fill="#d99a55" /><path d="M0 98q50-22 90-4t70-6v22H0Z" fill="#c07f3f" /><path d="M34 88V62M34 76h-9V66M34 72h9V60" stroke="#4f7a4c" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
    case 'mata': return <><path d="M0 70q20-22 40-8t36-6 40 4 44-4v54H0Z" fill="#5f9670" /><path d="M0 84q18-18 36-6t34-6 38 4 52-4v38H0Z" fill="#3c7452" /><path d="M66 110q-4-14 12-20t2-18" stroke="#8fd0dc" strokeWidth="11" fill="none" strokeLinecap="round" />{[20, 118, 142].map(x => <g key={x}><path d={`M${x} 104V78`} stroke="#4b3826" strokeWidth="4" /><circle cx={x} cy="70" r="13" fill="#2c5c41" /></g>)}</>;
    case 'casario': return <>{[['#d9825b', 6], ['#e8c56d', 34], ['#7fa9b8', 62], ['#d6a0a0', 90], ['#9dbb82', 118]].map(([c1, x], j) => <g key={x as number}><rect x={x as number} y={58 - (j % 2) * 6} width="27" height="50" fill={c1 as string} /><path d={`M${(x as number) - 2} ${59 - (j % 2) * 6}l15.500-15 15.500 15z`} fill="#9a4a36" /><rect x={(x as number) + 5} y="66" width="6" height="9" fill="#fff6e2" /><rect x={(x as number) + 16} y="66" width="6" height="9" fill="#fff6e2" /><rect x={(x as number) + 10} y="88" width="8" height="20" fill="#5e3d2e" /></g>)}<path d="M0 106h160v4H0z" fill="#8b7a68" /></>;
    case 'barco': return <><path d="M0 74h160v36H0z" fill="#33809b" /><path d="M42 80h72l-10 17H54z" fill="#f4efe4" /><path d="M42 80h72l-2 4H44z" fill="#b4503d" /><path d="M78 78V32l28 42zM74 78V42L52 74z" fill="#fff8e8" stroke="#8b7a68" strokeWidth="1" /><path d="M0 98q20-5 40 0t40 0 40 0 40 0v12H0z" fill="#28708a" /></>;
    case 'casa': return <><path d="M0 92q80-14 160 0v18H0z" fill="#7da467" /><rect x="50" y="58" width="60" height="42" fill="#f3e3c6" /><path d="M42 60l38-28 38 28z" fill="#b4593f" /><rect x="74" y="76" width="13" height="24" fill="#6a4532" /><rect x="56" y="68" width="12" height="11" fill="#8dbccb" /><rect x="93" y="68" width="12" height="11" fill="#8dbccb" /></>;
    default: return <><path d="M20 104L76 40l56 64z" fill="#cf9150" /><path d="M76 40l56 64H92z" fill="#a96d38" /><path d="M96 104l28-32 30 32z" fill="#d9a363" /><path d="M124 72l30 32h-18z" fill="#b47a43" /><path d="M0 102h160v8H0z" fill="#dcb274" />{[10, 24].map(x => <rect key={x} x={x} y="72" width="7" height="32" fill="#e9d3a4" />)}<rect x="6" y="67" width="29" height="6" fill="#f0dfb8" /></>;
  }
}
export function Postal73({ lugar, largura = 160 }: { lugar: Lugar73; largura?: number }) {
  const c = cenaDe(lugar), id = `ceu73-${c}`;
  const k = [...lugar.id].reduce((s, x) => s + x.charCodeAt(0), 0);
  return (
    <svg viewBox="0 0 160 110" width={largura} height={Math.round(largura * 110 / 160)} aria-hidden="true" className="postal73" data-cena73={c}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={CEU[c][0]} /><stop offset="1" stopColor={CEU[c][1]} /></linearGradient></defs>
      <rect width="160" height="110" fill={`url(#${id})`} />
      <g transform={k % 2 && c !== 'cidade' ? 'translate(160 0) scale(-1 1)' : undefined}>{desenho(c, k)}</g>
    </svg>
  );
}

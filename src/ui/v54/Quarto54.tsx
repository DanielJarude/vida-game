/**
 * VIDA 54 · O QUARTO DA CRIANÇA (a criação, desenhada): o tamanho dela pela idade, o brinquedo de que mais gosta no
 * chão, o talento no canto (a pasta de desenho, o violão, a bola — maior e com troféu quando foi cultivado; um esboço
 * apagado quando foi deixado de lado) e o medo na sombra do canto, que some do desenho quando passa.
 * E a régua dos cinco graus de cada traço do jeito.
 */
import type { Pessoa, Vida } from '../../motor/tipos';
import { nomeDoMedo54, quarto54 } from '../../motor/v54/criacao/criacao54';
import './vida54.css';

const TINTA = '#2e3440';

function Gosto({ id }: { id: string }) {
  switch (id) {
    case 'bola': return <g><circle cx="0" cy="-9" r="9" fill="#f2f2f2" stroke={TINTA} /><path d="M-4 -12 L0 -15 L4 -12 L3 -7 L-3 -7 Z" fill={TINTA} /></g>;
    case 'bonecos': return <g><circle cx="0" cy="-20" r="5" fill="#e8b48a" /><rect x="-5" y="-15" width="10" height="13" rx="3" fill="#c2413b" /><rect x="-4" y="-3" width="3" height="4" fill={TINTA} /><rect x="1" y="-3" width="3" height="4" fill={TINTA} /></g>;
    case 'carrinhos': return <g><rect x="-14" y="-12" width="28" height="8" rx="3" fill="#3b7dd8" /><rect x="-8" y="-17" width="14" height="6" rx="2" fill="#7fb2f0" /><circle cx="-8" cy="-3" r="3" fill={TINTA} /><circle cx="8" cy="-3" r="3" fill={TINTA} /></g>;
    case 'blocos': return <g><rect x="-14" y="-10" width="10" height="10" fill="#e5a50a" /><rect x="-3" y="-10" width="10" height="10" fill="#2a9d8f" /><rect x="-9" y="-20" width="10" height="10" fill="#c2413b" /></g>;
    case 'livros': return <g><rect x="-12" y="-6" width="24" height="6" fill="#7b5ea7" /><rect x="-10" y="-12" width="20" height="6" fill="#e5a50a" /><rect x="-11" y="-18" width="22" height="6" fill="#2a9d8f" /></g>;
    case 'videogame': return <g><rect x="-14" y="-12" width="28" height="11" rx="5" fill="#4c566a" /><circle cx="-7" cy="-6.5" r="2" fill="#fff" /><circle cx="7" cy="-8" r="1.5" fill="#c2413b" /><circle cx="10" cy="-5" r="1.5" fill="#e5a50a" /></g>;
    case 'bicicleta': return <g fill="none" stroke={TINTA} strokeWidth="1.6"><circle cx="-11" cy="-8" r="7" /><circle cx="11" cy="-8" r="7" /><path d="M-11 -8 L-2 -18 L8 -18 L11 -8 M-2 -18 L0 -8 L-11 -8" stroke="#c2413b" /></g>;
    case 'pipa': return <g><path d="M0 -34 L10 -22 L0 -8 L-10 -22 Z" fill="#e5a50a" stroke={TINTA} strokeWidth="0.8" /><path d="M0 -8 Q6 -2 0 4 Q-6 10 2 14" fill="none" stroke={TINTA} strokeWidth="0.8" /></g>;
    case 'tablet': return <g><rect x="-10" y="-18" width="20" height="16" rx="2" fill={TINTA} /><rect x="-8" y="-16" width="16" height="12" fill="#7fb2f0" /></g>;
    default: return null;
  }
}

function Talento({ id }: { id: string }) {
  switch (id) {
    case 'desenho': return <g><path d="M-10 0 L0 -40 L10 0 M0 -40 L0 -46" stroke="#8b5e3c" strokeWidth="2" fill="none" /><rect x="-12" y="-38" width="24" height="20" fill="#fff" stroke={TINTA} strokeWidth="0.8" /><circle cx="-4" cy="-30" r="4" fill="#e5a50a" /><path d="M-10 -21 L-2 -27 L4 -23 L10 -29" stroke="#2a9d8f" strokeWidth="1.5" fill="none" /></g>;
    case 'musica': return <g><ellipse cx="0" cy="-10" rx="9" ry="10" fill="#c27c3b" /><circle cx="0" cy="-12" r="3" fill={TINTA} /><rect x="-2" y="-44" width="4" height="26" fill="#8b5e3c" /></g>;
    case 'bola': return <g><circle cx="0" cy="-9" r="9" fill="#f2f2f2" stroke={TINTA} /><path d="M-9 -9 L9 -9 M0 -18 L0 0" stroke={TINTA} strokeWidth="0.8" /><rect x="-6" y="-34" width="12" height="10" fill="#2a9d8f" /><text x="0" y="-27" fontSize="7" textAnchor="middle" fill="#fff">10</text></g>;
    case 'contas': return <g><rect x="-12" y="-30" width="24" height="28" fill="#4c566a" rx="2" /><rect x="-9" y="-27" width="18" height="7" fill="#a3be8c" />{[0, 1, 2].map(i => [0, 1, 2].map(j => <rect key={`${i}${j}`} x={-9 + j * 6.5} y={-17 + i * 5} width="5" height="4" fill="#eceff4" />))}</g>;
    case 'palavras': return <g><rect x="-12" y="-16" width="24" height="16" fill="#fff" stroke={TINTA} strokeWidth="0.8" /><path d="M0 -16 L0 0" stroke={TINTA} strokeWidth="0.8" />{[0, 1, 2].map(i => <line key={i} x1="-10" x2="-2" y1={-12 + i * 4} y2={-12 + i * 4} stroke="#999" strokeWidth="0.8" />)}<path d="M6 -30 L14 -38 L16 -36 L8 -28 Z" fill="#3b7dd8" /></g>;
    case 'maos': return <g><rect x="-14" y="-12" width="28" height="12" fill="#c2413b" rx="2" /><rect x="-6" y="-16" width="12" height="4" fill="none" stroke={TINTA} strokeWidth="1.5" /><path d="M-8 -30 L6 -16" stroke="#9aa5b1" strokeWidth="3" /><circle cx="-9" cy="-31" r="4" fill="none" stroke="#9aa5b1" strokeWidth="2" /></g>;
    case 'bichos': return <g><ellipse cx="0" cy="-7" rx="11" ry="7" fill="#c9a26b" /><circle cx="10" cy="-14" r="5" fill="#c9a26b" /><path d="M8 -19 L9 -23 L12 -18" fill="#8b5e3c" /><path d="M-11 -9 Q-17 -14 -15 -18" stroke="#c9a26b" strokeWidth="2" fill="none" /></g>;
    case 'cuidar': return <g><rect x="-12" y="-18" width="24" height="18" rx="3" fill="#fff" stroke={TINTA} strokeWidth="0.8" /><rect x="-2.5" y="-15" width="5" height="12" fill="#c2413b" /><rect x="-6" y="-11.5" width="12" height="5" fill="#c2413b" /></g>;
    case 'palco': return <g><path d="M-16 -46 Q-8 -40 -10 0 M16 -46 Q8 -40 10 0" stroke="#c2413b" strokeWidth="5" fill="none" /><circle cx="0" cy="-26" r="4" fill={TINTA} /><rect x="-1" y="-22" width="2" height="22" fill={TINTA} /></g>;
    default: return null;
  }
}

function Medo({ id }: { id: string }) {
  switch (id) {
    case 'escuro': return <g><path d="M0 0 Q-4 -40 14 -46 Q34 -40 30 0 Z" fill="#1f2430" opacity="0.8" /><circle cx="10" cy="-30" r="2.4" fill="#f6e27a" /><circle cx="20" cy="-30" r="2.4" fill="#f6e27a" /></g>;
    case 'agua': return <path d="M0 -6 Q7 -14 14 -6 T28 -6 L28 0 L0 0 Z" fill="#3b7dd8" opacity="0.75" />;
    case 'cachorro': return <g fill="#1f2430" opacity="0.75"><ellipse cx="14" cy="-10" rx="12" ry="7" /><circle cx="26" cy="-18" r="6" /><path d="M24 -24 L22 -30 L28 -24 Z" /><rect x="4" y="-6" width="3" height="6" /><rect x="20" y="-6" width="3" height="6" /></g>;
    case 'altura': return <g stroke="#1f2430" strokeWidth="2" opacity="0.7"><line x1="4" y1="0" x2="10" y2="-46" /><line x1="20" y1="0" x2="26" y2="-46" />{[0, 1, 2, 3, 4].map(i => <line key={i} x1={5 + i * 1.2} y1={-8 - i * 9} x2={21 + i * 1.2} y2={-8 - i * 9} />)}</g>;
    case 'medico': return <g opacity="0.75"><rect x="4" y="-26" width="22" height="7" fill="#9aa5b1" /><rect x="26" y="-24" width="8" height="3" fill="#9aa5b1" /><line x1="34" y1="-22.5" x2="42" y2="-22.5" stroke="#1f2430" /><rect x="0" y="-25" width="4" height="5" fill="#1f2430" /></g>;
    case 'trovao': return <g opacity="0.85"><ellipse cx="16" cy="-40" rx="16" ry="7" fill="#4c566a" /><path d="M16 -34 L10 -20 L16 -20 L11 -6 L24 -24 L17 -24 L21 -34 Z" fill="#f6e27a" /></g>;
    case 'sozinho': return <g opacity="0.75"><rect x="4" y="-46" width="22" height="46" fill="#1f2430" /><rect x="6" y="-44" width="18" height="44" fill="#3b4252" /></g>;
    case 'palco_medo': return <g fill="#1f2430" opacity="0.7">{[0, 1, 2, 3].map(i => <g key={i}><circle cx={4 + i * 8} cy="-14" r="3" /><circle cx={4 + i * 8} cy="-15" r="0.8" fill="#fff" /></g>)}</g>;
    default: return null;
  }
}

export function Quarto54({ vida, p }: { vida: Vida; p: Pessoa }) {
  const q = quarto54(vida, p);
  const altura = Math.min(64, 22 + q.idade * 2.6);
  const cult = q.talento?.cultivo ?? 0;
  const escala = q.talento ? (cult >= 3 ? 1.25 : cult >= 1 ? 1 : cult < 0 ? 0.8 : 0.9) : 1;
  const partes = [
    q.gosto ? `o brinquedo preferido, ${q.gosto.nome}` : undefined,
    q.talento ? `${cult >= 3 ? 'o talento cultivado' : cult < 0 ? 'o talento deixado de lado' : 'o talento'}: ${q.talento.t.nome}` : undefined,
    q.medo ? (q.medo.passou ? `o medo de ${nomeDoMedo54(p, q.medo.m)} já passou` : `o medo de ${nomeDoMedo54(p, q.medo.m)}, na sombra do canto`) : undefined
  ].filter(Boolean);
  return (
    <figure className="quarto54">
      <svg viewBox="0 0 320 130" role="img" aria-label={`O quarto de ${p.nome}${partes.length ? ': ' + partes.join('; ') : ''}.`}>
        <rect x="0" y="0" width="320" height="100" fill="#f3ead8" />
        <rect x="0" y="100" width="320" height="30" fill="#c9a77c" />
        <rect x="120" y="18" width="56" height="40" fill="#bfe0f2" stroke="#8b5e3c" strokeWidth="3" />
        <line x1="148" y1="18" x2="148" y2="58" stroke="#8b5e3c" strokeWidth="2" />
        {/* o medo, na sombra do canto (some quando passa) */}
        {q.medo && !q.medo.passou && <g transform="translate(270 100)"><Medo id={q.medo.m.id} /></g>}
        {/* o talento, no canto */}
        {q.talento && (
          <g transform={`translate(56 100) scale(${escala})`} opacity={cult < 0 ? 0.4 : 1}>
            <Talento id={q.talento.t.id} />
            {cult >= 3 && <g transform="translate(24 -8)"><path d="M-5 -14 L5 -14 L4 -6 Q0 -2 -4 -6 Z" fill="#e5a50a" /><rect x="-1" y="-4" width="2" height="3" fill="#e5a50a" /><rect x="-4" y="-1" width="8" height="2" fill="#8b5e3c" /></g>}
          </g>
        )}
        {/* a criança (do tamanho da idade) */}
        <g transform={`translate(176 ${100 - altura})`}>
          <circle cx="0" cy={altura * 0.14} r={altura * 0.14} fill="#e8b48a" />
          <rect x={-altura * 0.12} y={altura * 0.28} width={altura * 0.24} height={altura * 0.42} rx="4" fill="#3b7dd8" />
          <rect x={-altura * 0.11} y={altura * 0.7} width={altura * 0.09} height={altura * 0.3} fill={TINTA} />
          <rect x={altura * 0.02} y={altura * 0.7} width={altura * 0.09} height={altura * 0.3} fill={TINTA} />
        </g>
        {/* o brinquedo preferido, no chão */}
        {q.gosto && <g transform="translate(214 112)"><Gosto id={q.gosto.id} /></g>}
      </svg>
      {partes.length > 0 && <figcaption className="quarto54__legenda">{partes.map((x, k) => <span key={k}>{x!.charAt(0).toUpperCase() + x!.slice(1)}.</span>)}</figcaption>}
    </figure>
  );
}

/** A régua dos cinco graus (o ponto marcado; os nomes dos dois polos). */
export function Regua54({ grau, baixo, alto }: { grau: number; baixo: string; alto: string }) {
  return (
    <span className="regua54" aria-hidden="true">
      <small>{baixo}</small>
      {[-2, -1, 0, 1, 2].map(g => <i key={g} className={g === grau ? 'regua54__ponto regua54__ponto--aqui' : 'regua54__ponto'} />)}
      <small>{alto}</small>
    </span>
  );
}

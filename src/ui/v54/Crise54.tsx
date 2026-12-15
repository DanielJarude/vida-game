/**
 * VIDA 54 · A CRISE como TRAVESSIA, na tela: "o tempo por dentro" — o céu que é o sofrimento de agora (lido do mesmo
 * cálculo da VIDA 27: limpo, nublado, chuva, tempestade), o guarda-chuva que aparece quando há cuidado (a terapia, o
 * psiquiatra, o remédio), alguém ao lado quando houve apoio, e o caminho com o ponto da travessia — e, embaixo, a
 * travessia (a entrada, os momentos do ano com a escolha, a saída e o que se leva). O desenho muda com o que se escolhe.
 */
import type { Vida } from '../../motor/tipos';
import { sofrimento27 } from '../../motor/v27/mente/mente27';
import { crise54 } from '../../motor/v54/mente/crise54';
import type { Travessia44 } from '../../motor/v44/tipos44';
import { TravessiaView44 } from '../v44/Travessia44';
import type { Agir } from '../v42/Comum42';
import './vida54.css';

const PALAVRA = (s: number) => (s >= 62 ? 'tempestade' : s >= 40 ? 'chuva' : s >= 20 ? 'nublado' : 'céu aberto');

/** Onde está na travessia: 0 a entrada, 1 o meio, 2 a saída. */
const ponto = (t: Travessia44) => (t.saida || t.momentos.some(m => m.ritual === 'saida') ? 2 : t.momentos.some(m => m.ritual === 'entrada') ? 0 : 1);

export function TempoPorDentro54({ vida, t }: { vida: Vida; t?: Travessia44 }) {
  const s = sofrimento27(vida);
  const c = vida.mente.crise27;
  const ativa = !!c && c.fim === undefined && c.nivel > 0;
  const tr = vida.mente.trat54;
  const cuidado = vida.rotinas.some(r => r.id === 'terapia') || c?.psiquiatra !== undefined || (!!tr?.remedio && tr.remedio.parou === undefined);
  const apoio = (c?.apoio ?? []).some(a => vida.t - a.t <= 24 && a.via === 'pessoa');
  const nuvens = s >= 62 ? 5 : s >= 40 ? 4 : s >= 20 ? 2 : 0;
  const chuva = s >= 40;
  const raio = s >= 62 && (c?.nivel ?? 0) >= 2;
  const sol = s < 40;
  const k = t ? ponto(t) : 2;
  const marcador = [40, 160, 280][k];
  const legenda = `O tempo por dentro: ${PALAVRA(s)}${cuidado ? ', com guarda-chuva (o cuidado de agora)' : ''}${apoio ? ', com alguém do lado' : ''}${t ? `; na travessia, ${['a entrada', 'o meio', 'a saída'][k]}` : ''}.`;
  return (
    <figure className="tempo54" data-tempo={PALAVRA(s)}>
      <svg viewBox="0 0 320 150" role="img" aria-label={legenda}>
        <defs>
          <linearGradient id="tempo54-ceu" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={s >= 62 ? '#3b4252' : s >= 40 ? '#6b7586' : s >= 20 ? '#a9b8c9' : '#9fd0ef'} />
            <stop offset="1" stopColor={s >= 62 ? '#5d6675' : s >= 40 ? '#94a0b0' : s >= 20 ? '#d5dee8' : '#e6f4fb'} />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="320" height="150" fill="url(#tempo54-ceu)" />
        {sol && <circle cx="262" cy="34" r={s < 20 ? 16 : 11} fill="#f6c445" opacity={s < 20 ? 1 : 0.55} />}
        {Array.from({ length: nuvens }, (_, i) => {
          const x = 30 + i * 62 + (i % 2) * 14; const y = 22 + (i % 2) * 14;
          return <g key={i} fill={s >= 62 ? '#2e3440' : s >= 40 ? '#5f6a7a' : '#ffffff'} opacity="0.92"><ellipse cx={x} cy={y} rx="26" ry="11" /><ellipse cx={x + 14} cy={y - 7} rx="16" ry="10" /><ellipse cx={x - 12} cy={y - 4} rx="13" ry="8" /></g>;
        })}
        {chuva && Array.from({ length: 26 }, (_, i) => <line key={i} x1={8 + i * 12} y1={46 + (i % 3) * 9} x2={4 + i * 12} y2={58 + (i % 3) * 9} stroke="#cfd8e3" strokeWidth="1.2" opacity="0.8" />)}
        {raio && <path d="M150 34 L140 58 L150 58 L142 80 L162 50 L151 50 L158 34 Z" fill="#f6e27a" />}
        {/* o chão e o caminho da travessia */}
        <rect x="0" y="112" width="320" height="38" fill={s >= 40 ? '#55624f' : '#7fa16b'} />
        <path d="M20 128 Q160 116 300 128" fill="none" stroke="#e9e1cf" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
        {[40, 160, 280].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? 121 : 126} r="3.5" fill={i < k ? '#e9e1cf' : i === k ? '#ffffff' : '#b8b2a3'} stroke="#2e3440" strokeWidth="0.8" />)}
        {/* a pessoa (e quem está do lado) */}
        <g transform={`translate(${marcador - 6} 86)`}>
          <circle cx="6" cy="6" r="5" fill="#2e3440" />
          <rect x="2" y="12" width="8" height="18" rx="3" fill="#2e3440" />
          {cuidado && <g><path d="M-10 0 Q6 -16 22 0 Z" fill="#c2413b" /><line x1="6" y1="-6" x2="6" y2="22" stroke="#2e3440" strokeWidth="1.2" /></g>}
          {apoio && <g transform="translate(16 0)"><circle cx="6" cy="6" r="5" fill="#4c566a" /><rect x="2" y="12" width="8" height="18" rx="3" fill="#4c566a" /></g>}
        </g>
      </svg>
      <figcaption className="tempo54__legenda">
        <span><b>{PALAVRA(s).charAt(0).toUpperCase() + PALAVRA(s).slice(1)}</b> por dentro{ativa ? '' : c ? ' — a crise passou' : ''}.</span>
        <span>{cuidado ? 'O guarda-chuva é o cuidado de agora.' : ativa ? 'Sem guarda-chuva: nenhum cuidado em curso.' : ''}{apoio ? ' Alguém está do seu lado.' : ''}</span>
      </figcaption>
    </figure>
  );
}

/** A travessia da crise (em Eu → Saúde, abaixo da saúde mental). Some dois anos depois da saída. */
export function Crise54({ vida, agir }: { vida: Vida; agir: Agir }) {
  const t = crise54(vida);
  if (!t) return null;
  if (t.saida && t.saida.ano < Math.floor((vida.t + 6) / 12) - 2) return null;
  const ep = Number(t.sobre?.episodio ?? 1);
  return (
    <div className="crise54">
      <TempoPorDentro54 vida={vida} t={t} />
      <TravessiaView44 vida={vida} agir={agir} t={t} titulo={ep >= 2 ? `A travessia da crise (${ep}ª vez)` : 'A travessia da crise'} nomes={['A entrada', 'Os dias pesados', 'A saída']} grupo="Quem está perto" papel={p => p} />
      <p className="nota44">Pedir ajuda funciona. Fora do jogo, no Brasil: CVV, 188 (24 horas, de graça).</p>
    </div>
  );
}
export default Crise54;

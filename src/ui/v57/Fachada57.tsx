/**
 * VIDA 57 · fase 5: a fachada da empresa. O desenho muda com o que o jogador fez: o porte (a porta, a loja, a loja
 * de duas portas, o prédio, a sede), a equipe (uma pessoa por funcionário, até oito), o assunto à espera (o envelope na
 * mesa) e o aperto (a faixa na porta). É só desenho: nada nele é botão, e a legenda embaixo diz o mesmo em palavras.
 */
import type { Vida } from '../../motor/tipos';
import { degrauAtual43, ESCADA43, type Alvo43 } from '../../motor/v43/empresa/empresa43';
import { equipe57, familia57, faixa57, NOME_FAIXA57, NOME_FAMILIA57 } from '../../motor/v57/empresa/ramo57';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import './fachada57.css';

export interface Cena57 { degrau: number; gente: number; envelope: boolean; faixa?: string; legenda: string; porte: string }

/** O que o desenho mostra, em dados (o teste confere isto; o SVG só desenha). */
export function cenaDaFachada57(vida: Vida, a: Alvo43, abertos: number): Cena57 {
  const degrau = degrauAtual43(vida, a);
  const equipe = equipe57(a);
  const gente = Math.min(8, equipe);
  const apertado = a.n ? a.n.estado === 'apertado' : (a.e?.caixa ?? 0) < 0;
  const faixa = apertado ? 'Contas apertadas' : vida.economia?.fase === 'crise' ? 'Tempo de crise' : undefined;
  const nomePorte = ESCADA43(anoDe(vida.t), paisDaVida(vida))[degrau]?.nome ?? '';
  const legenda = [
    // O nome do degrau ("Microempresa") fica no rótulo do desenho: a escada, na mesma tela, já o mostra por extenso.
    `Empresa ${NOME_FAIXA57[faixa57(vida, a)]} · ${NOME_FAMILIA57[familia57(a)]}`,
    equipe === 0 ? 'só você' : equipe === 1 ? 'uma pessoa na equipe' : `${equipe} pessoas na equipe`,
    abertos > 0 ? (abertos === 1 ? 'um assunto à espera na mesa' : `${abertos} assuntos à espera na mesa`) : '',
    faixa ? faixa.toLowerCase() : ''
  ].filter(Boolean).join(' · ');
  return { degrau, gente, envelope: abertos > 0, faixa, legenda, porte: nomePorte };
}

const Pessoa = ({ x, y }: { x: number; y: number }) => (
  <g className="fachada57__pessoa"><circle cx={x} cy={y} r={4} /><path d={`M${x - 5} ${y + 14} v-5 a5 5 0 0 1 10 0 v5 z`} /></g>
);

export function Fachada57({ vida, alvo, abertos }: { vida: Vida; alvo: Alvo43; abertos: number }) {
  const c = cenaDaFachada57(vida, alvo, abertos);
  // A largura e a altura do prédio crescem com o degrau; o chão é o mesmo.
  const L = [54, 84, 124, 150, 150][c.degrau], A = [46, 54, 58, 92, 132][c.degrau];
  const x0 = 100 - L / 2, chao = 150, y0 = chao - A;
  const andares = c.degrau >= 4 ? 5 : c.degrau === 3 ? 2 : 0;
  const portas = c.degrau === 0 ? 1 : c.degrau === 1 ? 1 : 2;
  return (
    <figure className="fachada57" data-fachada57 data-degrau57={c.degrau} data-gente57={c.gente} data-envelope57={c.envelope ? 1 : 0} data-faixa57={c.faixa ? 1 : 0}>
      <svg viewBox="0 0 200 160" role="img" aria-label={`${alvo.nome}, ${c.porte}: ${c.legenda}`}>
        <line className="fachada57__chao" x1="6" y1={chao} x2="194" y2={chao} />
        <rect className="fachada57__parede" x={x0} y={y0} width={L} height={A} rx="2" />
        {/* os andares de cima (o prédio e a sede) */}
        {Array.from({ length: andares }, (_, k) => (
          <g key={k}>{Array.from({ length: Math.floor(L / 22) }, (_, j) => <rect key={j} className="fachada57__janela" x={x0 + 9 + j * 22} y={y0 + 8 + k * 18} width="12" height="10" rx="1" />)}</g>
        ))}
        {/* o letreiro: da tabuleta do ambulante ao letreiro largo */}
        <rect className="fachada57__letreiro" x={x0 + 6} y={chao - 44} width={L - 12} height={c.degrau === 0 ? 6 : 9} rx="1.5" />
        {/* a vitrine (da microempresa em diante) e as portas */}
        {c.degrau >= 1 && <rect className="fachada57__vitrine" x={x0 + 8} y={chao - 30} width={L - 16 - portas * 18} height="20" rx="1" />}
        {Array.from({ length: portas }, (_, k) => <rect key={k} className="fachada57__porta" x={x0 + L - 8 - (k + 1) * 16 - k * 2} y={chao - 30} width="14" height="30" rx="1" />)}
        {/* a equipe: uma pessoa por funcionário, na calçada diante da vitrine */}
        {Array.from({ length: c.gente }, (_, k) => <Pessoa key={k} x={x0 + 14 + k * ((L - 60) / Math.max(1, c.gente - 1 || 1))} y={chao - 16} />)}
        {/* o envelope: há assunto à espera */}
        {c.envelope && <g className="fachada57__envelope" transform={`translate(${x0 + L + 6} ${chao - 22})`}><rect width="18" height="12" rx="1.5" /><path d="M0 1 L9 8 L18 1" /></g>}
        {/* a faixa na porta: o aperto */}
        {c.faixa && <g className="fachada57__faixa"><rect x={x0 - 4} y={chao - 58} width={L + 8} height="9" rx="1" /><text x="100" y={chao - 51} textAnchor="middle">{c.faixa.toUpperCase()}</text></g>}
      </svg>
      <figcaption className="fachada57__legenda">{c.legenda}</figcaption>
    </figure>
  );
}
export default Fachada57;

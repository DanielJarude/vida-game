/**
 * VIDA 43 · o que o técnico, a campanha e a empresa mostram igual: a mesa (os assuntos da área) e o gráfico da pesquisa.
 * O resto (a linha do ano, o medidor, o grupo, a escada, o livro) é o mesmo da VIDA 42 (`v42/Comum42`).
 */
import type { Vida } from '../../motor/tipos';
import type { Area43 } from '../../motor/v43/tipos43';
import { BotaoAcao } from '../comum';
import { garantirMesa43, montarAssunto43 } from '../../motor/v43/mesa43';
import { MES42 } from '../../motor/v42/comum42';
import { P42, type Agir } from '../v42/Comum42';
import '../v42/vida42.css';
import './vida43.css';

/** A mesa de uma área (no dono, só os assuntos daquela empresa — ou do clube, com a chave `clube`). */
export function Mesa43({ vida, agir, area, chave }: { vida: Vida; agir: Agir; area: Area43; chave?: string }) {
  garantirMesa43(vida);
  const lista = (vida.c43?.mesa ?? []).filter(s => s.area === area && (chave === undefined || s.dados?.chave === chave));
  if (!lista.length) return <p className="vazio42">Nada na mesa agora. Os assuntos chegam no começo de cada ano — e o que ficar sem resposta se resolve sozinho, pelo caminho de deixar para lá.</p>;
  return (
    <div className="mesa42">
      {lista.map(s => {
        const m = montarAssunto43(vida, s);
        return (
          <article key={s.id} className="mesa42__assunto">
            <h4>{s.titulo}{(s.fase ?? 0) > 0 && <span className="mesa42__arco">a história continua</span>}</h4>
            <p>{m?.texto ?? s.texto}</p>
            <div className="mesa42__opcoes">
              {s.opcoes.map(o => (
                <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'mesa43', acao: 'responder', id: s.id, resposta: o.id })}>
                  {o.rotulo}<small className="mesa42__efeito">{o.efeito}</small>
                </BotaoAcao>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** A pesquisa ao longo da campanha: os pontos (um por data), a linha, o número de cada um. */
export function Pesquisa43({ pontos, rotulo }: { pontos: { mes: number; valor: number; rotulo: string }[]; rotulo: string }) {
  if (!pontos.length) return null;
  const W = 340, H = 120, x0 = 30, x1 = 320;
  const mes = pontos.map(p => p.mes);
  const de = Math.min(...mes, 6), ate = Math.max(...mes, 10);
  const X = (m: number, k: number) => x0 + ((m - de) / Math.max(1, ate - de)) * (x1 - x0) + k * 3;
  const max = Math.max(30, ...pontos.map(p => p.valor + 10));
  const Y = (v: number) => 100 - (v / max) * 80;
  const pts = pontos.map((p, k) => `${X(p.mes, k).toFixed(1)},${Y(p.valor).toFixed(1)}`).join(' ');
  return (
    <figure className="pesquisa43">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${rotulo}: ${pontos.map(p => `${p.rotulo}, ${p.valor}%`).join('; ')}`}>
        <line x1={x0} y1="100" x2={x1} y2="100" stroke="var(--fio)" />
        {[25, 50].filter(g => g < max).map(g => <g key={g}><line x1={x0} y1={Y(g)} x2={x1} y2={Y(g)} stroke="var(--fio)" strokeDasharray="2 3" /><text x={x0 - 4} y={Y(g) + 3} textAnchor="end" fontSize="8" fill="var(--tinta-2)">{g}%</text></g>)}
        <polyline points={pts} fill="none" stroke="var(--acao)" strokeWidth="2" />
        {pontos.map((p, k) => <g key={k}><circle cx={X(p.mes, k)} cy={Y(p.valor)} r="4" fill="var(--acao)" /><text x={X(p.mes, k)} y={Y(p.valor) - 7} textAnchor="middle" fontSize="9" fill="var(--tinta)">{p.valor}</text></g>)}
        {[...new Set(mes)].map(m => <text key={m} x={X(m, 0)} y="114" textAnchor="middle" fontSize="8" fill="var(--tinta-2)">{MES42[m - 1]}</text>)}
      </svg>
      <figcaption>{rotulo}</figcaption>
    </figure>
  );
}

/** O placar (nós × eles), grande, com o intervalo embaixo. */
export function Placar43({ nos, eles, a, b, meio }: { nos: string; eles: string; a: number; b: number; meio?: string }) {
  return (
    <div className="placar43" role="group" aria-label={`${nos} ${a}, ${eles} ${b}${meio ? `; ${meio}` : ''}`}>
      <span className="placar43__time">{nos}</span>
      <span className="placar43__gols">{a}<i>–</i>{b}</span>
      <span className="placar43__time">{eles}</span>
      {meio && <small className="placar43__meio">{meio}</small>}
    </div>
  );
}

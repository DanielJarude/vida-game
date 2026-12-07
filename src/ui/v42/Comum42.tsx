/**
 * VIDA 42 · o que o painel do atleta e o do artista mostram igual: a linha do ano (os cinco marcantes no calendário), o
 * medidor (a torcida, os fãs), o grupo com a relação de cada um, a mesa da carreira e o livro das temporadas.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import type { Livro42, Pessoa42 } from '../../motor/v42/tipos42';
import { MES42 } from '../../motor/v42/comum42';
import { garantirMesa42, montarAssunto42 } from '../../motor/v42/mesa42';

export type Agir = (a: Acao) => boolean;
export const P42 = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
export const cap42 = (s: string) => s.replace(/^./, c => c.toUpperCase());

export interface Ponto42 { id: string; mes: number; titulo: string; peso: 1 | 2 | 3; nota?: number; bom?: boolean; ruim?: boolean; simulado?: boolean; proximo?: boolean; rotulo?: string; /** VIDA 43: já aconteceu, sem nota (o placar, a pesquisa vão no rótulo). */ feito?: boolean }

/** A linha do ano: doze meses, os cinco marcantes como marcos (o tamanho é o peso; a cor, como foi); o próximo pulsa. */
export function LinhaDoAno42({ pontos, rotulo }: { pontos: Ponto42[]; rotulo: string }) {
  const X = (m: number) => 20 + (m - 1) * (300 / 11);
  return (
    <figure className="linha42">
      <svg viewBox="0 0 340 92" role="img" aria-label={`${rotulo}: ${pontos.map(p => `${p.titulo} (${MES42[p.mes - 1]})${p.nota !== undefined ? `, nota ${p.nota.toFixed(1)}` : p.feito && p.rotulo ? `, ${p.rotulo}` : p.proximo ? ', o próximo' : ''}`).join('; ')}`}>
        <line x1="20" y1="46" x2="320" y2="46" stroke="var(--fio)" strokeWidth="3" strokeLinecap="round" />
        {MES42.map((m, i) => <text key={m} x={X(i + 1)} y="86" textAnchor="middle" fontSize="8" fill="var(--tinta-2)">{m}</text>)}
        {pontos.map((p, i) => {
          const r = 6 + p.peso * 2.5;
          const cor = p.nota === undefined && !p.feito ? 'var(--bg-inset)' : p.bom ? 'var(--bom)' : p.ruim ? 'var(--ruim)' : 'var(--tom)';
          const y = i % 2 ? 58 : 34;
          return (
            <g key={p.id}>
              <line x1={X(p.mes)} y1="46" x2={X(p.mes)} y2={y} stroke="var(--fio)" />
              {p.proximo && <circle cx={X(p.mes)} cy={y} r={r + 4} fill="none" stroke="var(--acao)" strokeWidth="2" className="linha42__pulso" />}
              <circle cx={X(p.mes)} cy={y} r={r} fill={cor} stroke={p.simulado ? 'var(--tinta-2)' : 'var(--tinta)'} strokeWidth="1" strokeDasharray={p.simulado ? '2 2' : undefined} />
              <text x={X(p.mes)} y={y + 3} textAnchor="middle" fontSize="8" fill="var(--tinta)">{p.nota !== undefined ? (p.nota >= 10 ? '10' : p.nota.toFixed(1)) : p.rotulo ?? ''}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

/** O medidor em meia-lua (a torcida, os fãs): a agulha no valor, as faixas nomeadas. */
export function Medidor42({ valor, faixas, rotulo, legenda }: { valor: number; faixas: { ate: number; nome: string; cor: string }[]; rotulo: string; legenda?: string }) {
  const ang = (x: number) => Math.PI * (1 - x / 100);
  const pt = (x: number, r: number) => `${(110 + r * Math.cos(ang(x))).toFixed(1)} ${(100 - r * Math.sin(ang(x))).toFixed(1)}`;
  let de = 0;
  const atual = faixas.find(f => valor <= f.ate) ?? faixas[faixas.length - 1];
  return (
    <figure className="medidor42">
      <svg viewBox="0 0 220 116" role="img" aria-label={`${rotulo}: ${Math.round(valor)} de 100 — ${atual.nome}`}>
        {faixas.map(f => { const a = de; de = f.ate; return <path key={f.nome} d={`M ${pt(a, 80)} A 80 80 0 0 1 ${pt(f.ate, 80)}`} stroke={f.cor} strokeWidth="16" fill="none" opacity={f === atual ? 1 : 0.35} />; })}
        <line x1="110" y1="100" x2={(110 + 66 * Math.cos(ang(valor))).toFixed(1)} y2={(100 - 66 * Math.sin(ang(valor))).toFixed(1)} stroke="var(--tinta)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="110" cy="100" r="6" fill="var(--tinta)" />
        <text x="110" y="82" textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--tinta)">{cap42(atual.nome)}</text>
      </svg>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

/** O grupo: cada pessoa com o papel e a relação (a barra), quem saiu riscado. */
export function Grupo42({ grupo, acao }: { grupo: Pessoa42[]; acao?: (p: Pessoa42) => React.ReactNode }) {
  const vivos = grupo.filter(p => p.saiu === undefined);
  const foram = grupo.filter(p => p.saiu !== undefined).slice(-4);
  return (
    <div className="grupo42">
      <ul className="grupo42__lista">
        {vivos.map(p => (
          <li key={p.id} className="grupo42__pessoa">
            <span className="grupo42__avatar" aria-hidden style={{ background: p.relacao >= 65 ? 'var(--bom)' : p.relacao <= 35 ? 'var(--ruim)' : 'var(--tom)' }}>{p.nome.split(' ').map(s => s[0]).slice(0, 2).join('')}</span>
            <span className="grupo42__nome"><b>{p.nome}</b><small>{p.papel}{p.traco ? ` · ${p.traco}` : ''}</small></span>
            <span className="grupo42__rel" aria-label={`Relação ${p.relacao} de 100`}><i style={{ width: `${p.relacao}%` }} /></span>
            {acao?.(p)}
          </li>
        ))}
      </ul>
      {foram.length > 0 && <p className="grupo42__foram">Saíram: {foram.map(p => `${p.nome} (${p.papel})`).join(', ')}.</p>}
    </div>
  );
}

/** A mesa da carreira: os assuntos do ano, com as respostas (o que cada uma mexe, dito antes). */
export function Mesa42({ vida, agir, area }: { vida: Vida; agir: Agir; area: 'esporte' | 'arte' }) {
  garantirMesa42(vida);
  const lista = (vida.c42?.mesa ?? []).filter(s => s.area === area);
  if (!lista.length) return <p className="vazio42">Nada na mesa agora. Os assuntos chegam no começo de cada temporada — e o que ficar sem resposta se resolve sozinho, pelo caminho de deixar para lá.</p>;
  return (
    <div className="mesa42">
      {lista.map(s => {
        const m = montarAssunto42(vida, s);
        return (
          <article key={s.id} className="mesa42__assunto">
            <h4>{s.titulo}{(s.fase ?? 0) > 0 && <span className="mesa42__arco">a história continua</span>}</h4>
            <p>{m?.texto ?? s.texto}</p>
            <div className="mesa42__opcoes">
              {s.opcoes.map(o => (
                <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'mesa42', acao: 'responder', id: s.id, resposta: o.id })}>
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

/** O livro das temporadas: o que cada ano teve (os marcantes, a mesa), do mais novo para o mais velho. */
export function Livro42View({ livro, vazio }: { livro: Livro42[]; vazio: string }) {
  if (!livro.length) return <p className="vazio42">{vazio}</p>;
  const anos = [...new Set(livro.map(l => l.ano))].sort((a, b) => b - a);
  return (
    <div className="livro42">
      {anos.slice(0, 12).map(a => {
        const ls = livro.filter(l => l.ano === a);
        const principal = ls.find(l => l.linhas.length);
        return (
          <details key={a} open={a === anos[0]}>
            <summary><b>{a}</b> {principal?.resumo ?? ls[0].resumo}</summary>
            {principal && <ol className="livro42__linhas">{principal.linhas.map((l, k) => <li key={k}><span>{l.titulo}</span><span>{l.resultado}</span>{l.nota !== undefined && <b>{l.nota.toFixed(1)}</b>}</li>)}</ol>}
            {ls.filter(l => !l.linhas.length && l !== (principal ?? ls[0])).map((l, k) => <p key={k} className="livro42__nota">{l.resumo}</p>)}
          </details>
        );
      })}
    </div>
  );
}

/** A escada (os degraus da carreira, o que falta para o próximo) e as regras da época. */
export function Escada42({ degraus, regras }: { degraus: { nome: string; feito: boolean; falta?: string }[]; regras: { titulo: string; texto: string }[] }) {
  const prox = degraus.find(d => !d.feito);
  return (
    <div className="escada42">
      <ol className="escada42__degraus">
        {degraus.map((d, k) => <li key={k} className={`escada42__degrau${d.feito ? ' escada42__degrau--feito' : ''}${d === prox ? ' escada42__degrau--proximo' : ''}`} style={{ marginLeft: `${k * 10}px` }}>{d.nome}</li>)}
      </ol>
      {prox?.falta && <p className="escada42__falta"><b>Para o próximo degrau:</b> {prox.falta}</p>}
      {regras.length > 0 && (
        <div className="escada42__epoca">
          <h4>As regras da época</h4>
          <dl>{regras.map(r => <div key={r.titulo}><dt>{r.titulo}</dt><dd>{r.texto}</dd></div>)}</dl>
        </div>
      )}
    </div>
  );
}

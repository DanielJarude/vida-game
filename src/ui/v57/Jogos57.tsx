/**
 * VIDA 57 · fase 8: a Copa do Mundo e os Jogos Olímpicos na tela. O CICLO (os quatro anos à frente, com a Copa e os
 * Jogos marcados), A PRÉ-LISTA (os nomes da sua vaga, o número de cada um contra o seu, a linha de corte), A CAMISA no
 * armário enquanto se é convocado, A CHAVE do torneio preenchida fase a fase, a decisão antes de cada jogo com o risco
 * dito, as MEDALHAS na ficha e A VOLTA para casa (a rua com festa ou o muro pichado), no ano da volta.
 */
import type { Acao } from '../../motor/acoes';
import type { CarreiraEsportiva, Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { ciclo57, escolhasDaFase57, jogos57De, numerosDaFase57, preLista57, torneioAberto57, type Torneio57 } from '../../motor/v57/selecao/jogos57';
import './jogos57.css';

type Agir = (a: Acao) => boolean;
const P = (escolha: string): Acao => ({ tipo: 'personalizar', op: { o: 'jogos57', escolha } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** O que o desenho mostra, em dados (o teste confere isto). */
export function cenaDosJogos57(vida: Vida, e: CarreiraEsportiva): { camisa: boolean; preLista: boolean; chave: ('ok' | 'caiu' | 'agora' | 'depois')[]; medalhas: string[]; rua?: 'festa' | 'aplauso' | 'cobranca' } {
  const x = jogos57De(vida), t = x?.torneio && x.torneio.modalidade === e.modalidade ? x.torneio : undefined;
  const sel = e.selecao;
  const convocado = !!sel && sel.tUltima !== undefined && vida.t - sel.tUltima <= 15;
  return {
    camisa: convocado,
    preLista: !!sel && !!preLista57(vida, e),
    chave: t ? t.fases.map((f, k) => (f.feito ? (f.feito.ok ? 'ok' : 'caiu') : !t.fim && k === t.i ? 'agora' : 'depois')) : [],
    medalhas: (sel?.torneios ?? []).filter(q => /^medalha|campeã/.test(q.campanha)).map(q => `${q.campanha} · ${q.ano}`),
    ...(x?.volta && x.volta.ano === anoDe(vida.t) ? { rua: x.volta.tipo } : {})
  };
}

function Chave({ t }: { t: Torneio57 }) {
  return (
    <ol className="jogos57__chave" aria-label="A chave do torneio">
      {t.fases.map((f, k) => {
        const estado = f.feito ? (f.feito.ok ? 'ok' : 'caiu') : !t.fim && k === t.i ? 'agora' : 'depois';
        return (
          <li key={f.id} data-fase57={f.id} data-estado57={estado} className={`jogos57__fase jogos57__fase--${estado}`}>
            <b>{f.nome}</b>{f.adversario ? <span> · {f.adversario}</span> : null}
            {f.feito ? <small>{f.feito.texto}</small> : null}
          </li>
        );
      })}
    </ol>
  );
}

function Rua({ tipo, texto }: { tipo: 'festa' | 'aplauso' | 'cobranca'; texto: string }) {
  return (
    <figure className="jogos57__rua" data-rua57={tipo}>
      <svg viewBox="0 0 200 60" role="img" aria-label={tipo === 'festa' ? 'A rua de casa com bandeirinhas' : tipo === 'cobranca' ? 'O muro pichado' : 'A rua de casa'}>
        <rect x="0" y="44" width="200" height="16" className="jogos57__chao" />
        <rect x="20" y="18" width="40" height="26" className="jogos57__casa" /><path d="M16 18 L40 4 L64 18 Z" className="jogos57__telhado" />
        <rect x="90" y="24" width="96" height="20" className="jogos57__muro" />
        {tipo === 'festa' && <g className="jogos57__bandeiras"><path d="M4 8 Q100 26 196 8" fill="none" />{[20, 44, 68, 92, 116, 140, 164].map(x => <path key={x} d={`M${x} ${11 + (100 - Math.abs(100 - x)) * 0.09} l5 9 l5 -9 z`} />)}</g>}
        {tipo === 'cobranca' && <g className="jogos57__picho"><path d="M98 38 l8 -10 l6 10 M118 28 l0 10 l8 0 M132 28 l10 10 M142 28 l-10 10 M152 28 q10 5 0 10" fill="none" /></g>}
      </svg>
      <figcaption>{texto}</figcaption>
    </figure>
  );
}

export function Jogos57({ vida, agir, carreira }: { vida: Vida; agir: Agir; carreira: CarreiraEsportiva }) {
  const e = carreira, x = jogos57De(vida);
  const cena = cenaDosJogos57(vida, e);
  const aberto = torneioAberto57(vida);
  const t = aberto && aberto.modalidade === e.modalidade ? aberto : undefined;
  const ultimo = !t && x?.torneio?.fim && x.torneio.modalidade === e.modalidade && anoDe(vida.t) - x.torneio.ano <= 1 ? x.torneio : undefined;
  const ciclo = ciclo57(vida, e);
  const lista = preLista57(vida, e);
  if (!e.selecao && !ciclo.some(c => c.grande)) return null;
  return (
    <section className="jogos57" data-jogos57={t ? 'torneio' : 'ciclo'} aria-label="A Copa e os Jogos">
      <h4>Pelo país</h4>
      <ol className="jogos57__ciclo" aria-label="Os próximos quatro anos">
        {ciclo.map(c => <li key={c.ano} data-ano57={c.ano} className={`${c.grande ? 'jogos57__ano--grande' : ''} ${c.agora ? 'jogos57__ano--agora' : ''}`}><b>{c.ano}</b><span>{cap(c.oque)}</span></li>)}
      </ol>
      {cena.camisa && (
        <p className="jogos57__camisa" data-camisa57="1">
          <svg viewBox="0 0 40 36" width="40" height="36" aria-hidden="true"><path d="M12 3 L4 9 L8 16 L11 14 L11 33 L29 33 L29 14 L32 16 L36 9 L28 3 Q20 9 12 3 Z" /></svg>
          A camisa da seleção está no armário: {e.selecao!.convocacoes} {e.selecao!.convocacoes === 1 ? 'convocação' : 'convocações'}, {e.selecao!.jogos} {e.selecao!.jogos === 1 ? 'jogo' : 'jogos'}.
        </p>
      )}
      {cena.medalhas.length > 0 && <ul className="jogos57__medalhas" aria-label="Medalhas e títulos pelo país">{cena.medalhas.map(m => <li key={m} data-medalha57={m}>{cap(m)}</li>)}</ul>}
      {lista && !t && (
        <div className="jogos57__lista" data-prelista57="1">
          <h5>A pré-lista da sua vaga</h5>
          <p className="jogos57__nota">Entram os {lista.vagas} primeiros. A linha de convocação está em {lista.corte}; perto dela, a lista é disputa.</p>
          <ol>
            {lista.nomes.map((n, k) => <li key={k} data-voce57={n.voce ? '1' : undefined} className={`${n.voce ? 'jogos57__voce' : ''} ${n.dentro ? 'jogos57__dentro' : ''}`}><span>{n.voce ? `${n.nome} (você)` : n.nome}</span><b>{n.numero}</b><small>{n.dentro ? 'hoje, dentro' : 'hoje, fora'}</small></li>)}
          </ol>
        </div>
      )}
      {t && (() => {
        const f = t.fases[t.i], n = numerosDaFase57(t);
        return (
          <div className="jogos57__torneio" data-torneio57={t.id}>
            <h5>{cap(t.nome)} de {t.ano} · {t.sede}</h5>
            <Chave t={t} />
            <div className="jogos57__agora">
              <p><b>{t.penaltis ? 'Os pênaltis' : f.nome}{f.adversario && !t.penaltis ? `: contra ${f.adversario}` : ''}.</b> {f.id === 'vila' ? 'Faltam poucos dias para a prova.' : t.equipe
                ? `Força da sua seleção: ${n.seu}. Força do adversário: ${n.corte}.${t.titular ? ' Você é titular.' : ' Você começa no banco.'}`
                : `O seu número hoje: ${n.seu} pontos. ${f.id === 'final' && t.modalidade !== 'tenis' ? `O bronze pede ${n.corte}, a prata 80, o ouro 88.` : `O corte desta fase: ${n.corte}.`}`}</p>
              <div className="jogos57__escolhas">
                {escolhasDaFase57(t).map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P(o.id)}>{o.r}<small className="mesa42__efeito">{o.e}</small></BotaoAcao>)}
              </div>
              <p className="jogos57__nota">O que ficar sem jogar se resolve sozinho na virada do ano, pelo caminho mais comum.</p>
            </div>
          </div>
        );
      })()}
      {ultimo && <div className="jogos57__torneio" data-torneio57={ultimo.id}><h5>{cap(ultimo.nome)} de {ultimo.ano}</h5><Chave t={ultimo} /><p>{ultimo.fim!.texto}</p></div>}
      {cena.rua && <Rua tipo={cena.rua} texto={x!.volta!.texto} />}
    </section>
  );
}

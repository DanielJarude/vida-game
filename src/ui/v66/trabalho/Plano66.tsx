/** VIDA 66 · o plano combinado com a chefia, em Trabalho: a meta, o que falta, o prazo e o que cada desfecho traz. */
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { anoDe } from '../../../motor/tempo';
import { cap66, emDez66 } from '../../../motor/v66/esporte/comum66';
import { verbosDoOficio } from '../../../motor/sistemas/noOficio';
import { METAS66, VERBOS, aberto66, chanceDaVaga66, lembrete66, nomeDoAlvo66, passos66, planoDe66 } from '../../../motor/v66/trabalho/plano66';
import type { MetaPlano66 } from '../../../motor/v66/trabalho/tiposPlano66';
import { P42, type Agir } from '../../v42/Comum42';
import '../../v42/vida42.css';
import '../esporte/esporte66.css';

export function PlanoDePromocao66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const p = planoDe66(vida), e = vida.trabalho.atual;
  if (!p || !e) return null;
  if (!aberto66(p)) return p.fim ? <p className="esp66__volta" data-plano66={p.estado}><b>O plano de {anoDe(p.t)}:</b> {p.fim.texto}</p> : null;
  return (
    <section className="esp66" data-plano66={p.estado} aria-labelledby="plano66-titulo">
      <h3 id="plano66-titulo" className="subtitulo">O plano com a chefia · {nomeDoAlvo66(vida, p)}</h3>
      <p className="nota42">{cap66(lembrete66(vida, p))} Prazo: a virada para {anoDe(p.prazo)}{p.esticou ? ', o último' : ''}.</p>
      {p.meta ? (
        <>
          <p><b>{METAS66[p.meta].nome}</b></p>
          <ul className="esp66__passos">{passos66(vida, p, p.meta).map(x => <li key={x.texto} data-ok={x.ok}><span aria-hidden>{x.ok ? '✓' : '○'}</span><span>{x.texto}<span className="sr-only">{x.ok ? ' (feito)' : ' (falta)'}</span></span></li>)}</ul>
          {!passos66(vida, p, p.meta)[0].ok && <div className="mesa42__opcoes">{verbosDoOficio(vida).filter(x => VERBOS[p.meta!].includes(x.oque)).map(x => <BotaoAcao key={x.oque} vida={vida} agir={agir} acao={{ tipo: 'oficio', oque: x.oque }}>{x.rotulo}<small className="mesa42__efeito">{x.porque}</small></BotaoAcao>)}</div>}
          <p className="nota42">Com os dois prontos: {emDez66(chanceDaVaga66(vida, e, p.meta))} de a vaga sair na virada; se não sair, aumento de 5% e prioridade por dois anos. Com um só, mais um ano{p.esticou ? ' já foi dado' : ''}. Sem nenhum, o clima cai.</p>
        </>
      ) : (
        <div className="mesa42__opcoes">
          {(Object.keys(METAS66) as MetaPlano66[]).map(m => (
            <BotaoAcao key={m} vida={vida} agir={agir} acao={P42({ o: 'plano66', acao: 'meta', meta: m })}>{METAS66[m].nome}<small className="mesa42__efeito">{passos66(vida, p, m).map(x => x.texto).join('. ')}. {METAS66[m].sobre} Vaga: {emDez66(chanceDaVaga66(vida, e, m))}.</small></BotaoAcao>
          ))}
        </div>
      )}
      <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'plano66', acao: 'desistir' })} variante="discreto">Avisar que este ano não vai dar<small className="mesa42__efeito">O clima cai um pouco; menos do que falhar no prazo.</small></BotaoAcao>
    </section>
  );
}

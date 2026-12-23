/** VIDA 66 · o empréstimo em Trabalho: a meta de jogos, a ligação do clube dono e o pedido de voltar ou ficar. */
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { anoDe } from '../../../motor/tempo';
import { doClube, oClube } from '../../../motor/dados/clubes';
import { cap66, emDez66 } from '../../../motor/v66/esporte/comum66';
import { METAS_EMPRESTIMO66, jogosDaMeta66, leituraEmprestimo66, type Ligacao66 } from '../../../motor/v66/esporte/emprestimo66';
import type { Meta66 } from '../../../motor/v66/esporte/tipos66';
import { P42, type Agir } from '../../v42/Comum42';

const LIGACAO: Record<Ligacao66, [string, string]> = {
  sincero: ['Contar como está, sem enfeite', 'A reputação sobe um pouco. A volta fica um pouco mais fácil.'],
  prometer: ['Prometer mais jogos do que o combinado', 'Reputação +3 agora; a meta sobe, e falhar custa mais.'],
  reclamar: ['Reclamar do tempo em campo', 'A volta fica mais provável; o técnico daqui se afasta.']
};

export function Emprestimo66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const l = leituraEmprestimo66(vida);
  if (!l) return null;
  if (!('e' in l) || !l.e) return <p className="esp66__volta" data-emprestimo66="fim"><b>O empréstimo:</b> {l.fim!.texto}</p>;
  const { e, x } = l, dono = oClube(x.dono);
  return (
    <section className="esp66" data-emprestimo66="aberto" aria-labelledby="emprestimo66-titulo">
      <h3 id="emprestimo66-titulo" className="subtitulo">O empréstimo</h3>
      <p className="nota42">O contrato é {doClube(x.dono)}; a volta é em {anoDe(e.emprestimo!.ate)}. {x.meta ? <>Meta combinada: <b>{x.meta.jogos} jogos como titular</b>, de {x.meta.de}. A conta sai no fim da temporada.</> : 'Sem meta combinada, ninguém cobra e ninguém elogia.'}</p>
      {!x.meta && l.cedo && (
        <section className="esp42__bloco">
          <h4>Combinar a meta de jogos</h4>
          <div className="mesa42__opcoes">
            {(Object.keys(METAS_EMPRESTIMO66) as Meta66[]).map(m => { const j = jogosDaMeta66(e, m); return <BotaoAcao key={m} vida={vida} agir={agir} acao={P42({ o: 'emprestimo66', acao: 'meta', meta: m })}>{METAS_EMPRESTIMO66[m].nome}: {j.jogos} de {j.de}<small className="mesa42__efeito">{METAS_EMPRESTIMO66[m].sobre}</small></BotaoAcao>; })}
          </div>
        </section>
      )}
      <section className="esp42__bloco">
        <h4>A ligação do clube dono</h4>
        {x.ligou ? <p className="esp66__volta">{x.ligou.texto}</p> : l.cedo ? <p className="nota42">{cap66(dono)} costuma ligar no meio do ano, depois do segundo jogo marcante ({l.jogados} de 2). Aí também dá para pedir para voltar ou para ficar.</p> : (
          <>
            <p>{cap66(dono)} ligou: quer saber como você está. {l.media >= 6.3 ? 'Já viram os seus jogos e gostaram.' : 'Viram os seus jogos e têm perguntas.'}</p>
            <div className="mesa42__opcoes">
              {(Object.keys(LIGACAO) as Ligacao66[]).map(r => <BotaoAcao key={r} vida={vida} agir={agir} acao={P42({ o: 'emprestimo66', acao: 'ligacao', resposta: r })}>{LIGACAO[r][0]}<small className="mesa42__efeito">{LIGACAO[r][1]}</small></BotaoAcao>)}
            </div>
          </>
        )}
      </section>
      {x.pedido ? <p className="esp66__volta">{x.pedido.texto}</p> : !l.cedo && (
        <section className="esp42__bloco">
          <h4>Voltar já, ou ficar de vez</h4>
          <p className="nota42">Um pedido só neste empréstimo.</p>
          <div className="mesa42__opcoes">
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'emprestimo66', acao: 'pedir', pedido: 'voltar' })}>Pedir para voltar agora<small className="mesa42__efeito">Aceitam: {emDez66(l.voltar)}. Se negarem, o técnico daqui se afasta.</small></BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'emprestimo66', acao: 'pedir', pedido: 'ficar' })}>Pedir para ficar de vez<small className="mesa42__efeito">Com nota 6,5 ou mais e mercado para esta divisão, 8 em dez de virar proposta no fim do prazo (sem pedir: 4 em dez, com nota 6,8).</small></BotaoAcao>
          </div>
        </section>
      )}
    </section>
  );
}

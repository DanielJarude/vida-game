/**
 * VIDA 48 · AS PROFISSÕES COMUNS POR DENTRO, na tela: a Mesa (os casos do ano, com a escolha), a Escada (os degraus da
 * trilha, o de agora marcado, o que falta para o próximo e quem disputa a vaga) e o Grupo (os colegas com nome).
 */
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { conta48, escada48, intro48, NOME_FAMILIA48, ofi48De, PAPEL48, palavraDoClima48, respostas48 } from '../../motor/v44/oficio/oficio48';
import { salarioMinimoDoPais } from '../../motor/mundo/economia';
import { paisDaVida } from '../../motor/mundo/vida';
import { dinheiro as fmt } from '../../motor/texto';
import { Livro42View, P42, type Agir } from '../v42/Comum42';
import { LugarDoOficio56 } from '../v56/Lugar56';
import '../v42/vida42.css';
import './vida44.css';

const dinheiro = (x: number) => fmt(x).replace(/ /g, ' ');

export function Oficio48({ vida, agir }: { vida: Vida; agir: Agir }) {
  const o = ofi48De(vida);
  const e = vida.trabalho.atual;
  if (!o || !e) return null;
  const conta = conta48(vida);
  const { degraus, falta } = escada48(vida);
  const sm = salarioMinimoDoPais(paisDaVida(vida));
  return (
    <section className="ofi48" aria-labelledby="ofi48-t">
      <h3 id="ofi48-t" className="subtitulo">{NOME_FAMILIA48[o.familia] ?? 'O trabalho'}, por dentro</h3>
      <p className="nota44">{conta ? 'Por conta: a freguesia é o seu chefe.' : `${palavraDoClima48(e.clima ?? 50).charAt(0).toUpperCase()}${palavraDoClima48(e.clima ?? 50).slice(1)}.`}</p>

      <LugarDoOficio56 vida={vida} o={o} />
      <h4 className="cria44__sub">Os casos do ano</h4>
      {o.casos.length ? (
        <ol className="jogos42">
          {o.casos.map(c => (
            <li key={c.id} className={`jogos42__jogo${c.feito ? ' jogos42__jogo--feito' : ' jogos42__jogo--proximo'}`}>
              <header><span className="jogos42__mes">{MES42[c.mes - 1]}</span><b>{c.titulo}</b></header>
              <p className="jogos42__contra">{intro48(vida, o, c)}</p>
              {c.feito ? <p className="jogos42__feito">{c.feito.texto}{c.feito.simulado && <small> (sem você decidir)</small>}</p> : (
                <div className="jogos42__escolhas">
                  {respostas48(vida, o, c).map(r => (
                    <BotaoAcao key={r.id} vida={vida} agir={agir} acao={P42({ o: 'ofi48', acao: 'caso', id: c.id, resposta: r.id })}>
                      {r.rotulo}<small className="mesa42__efeito">{r.sobre}{r.din ? ` · ${r.din > 0 ? '+' : '−'}${dinheiro(Math.round(Math.abs(r.din) * sm))}` : ''}{r.risco ? ` · ${Math.round(r.risco.chance * 100)}% de chance de: ${r.risco.texto}` : ''}{r.marca ? ' · fica marcado no desenho do lugar' : ''}</small>
                    </BotaoAcao>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      ) : <p className="nota44">Um ano sem nada fora do comum.</p>}

      {degraus.length > 1 && (
        <>
          <h4 className="cria44__sub">A escada</h4>
          <ol className="laco44__trilho" aria-label="Os degraus da carreira">
            {degraus.map(d => <li key={d.id} className={`laco44__passo${d.agora ? ' laco44__passo--agora' : ''}`} aria-current={d.agora ? 'step' : undefined}><b>{d.nome}</b><small>{d.agora ? 'agora' : d.feito ? 'já foi' : 'acima'}</small></li>)}
          </ol>
          {falta.length > 0 && <p className="nota44">Para o próximo degrau: {falta.join(', ')}.</p>}
          {o.rival && <p className="nota44">{o.rival.passou ? `${o.rival.nome} ficou com a vaga em ${o.rival.passou}.` : `Na disputa pela mesma vaga: ${o.rival.nome}.`}</p>}
        </>
      )}

      <h4 className="cria44__sub">{conta ? 'Quem anda com você' : 'Os colegas'}</h4>
      <ul className="trav44__grupo">
        {o.colegas.map(g => (
          <li key={g.id} className="trav44__membro">
            <b>{g.nome}</b>
            <small>{PAPEL48[g.papel]?.(g.genero, conta) ?? g.papel}</small>
            <span className={`trav44__rel trav44__rel--${g.relacao >= 60 ? 'bom' : g.relacao < 30 ? 'ruim' : 'meio'}`}>{g.relacao >= 70 ? 'do seu lado' : g.relacao >= 55 ? 'parceria' : g.relacao < 30 ? 'contra você' : 'cordial'}</span>
          </li>
        ))}
      </ul>

      {o.livro.length > 0 && (
        <details className="cria44__anos">
          <summary>Os anos neste trabalho</summary>
          <Livro42View livro={o.livro} vazio="" />
        </details>
      )}
    </section>
  );
}
export default Oficio48;

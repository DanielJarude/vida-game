/**
 * VIDA 53 · O TÉCNICO DE SELEÇÃO, na tela: o ciclo de quatro anos (a fase do ano e os jogos que decidem, com o plano
 * escolhido antes e a chance mostrada), a convocação com nome (quem está na lista, quem ficou fora, a cobrança da
 * imprensa), a mesa da seleção (cada saída diz o que mexe) e os anos.
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { aSelecao, nomeDaSelecao } from '../../motor/dados/clubes';
import {
  NOME_FASE53, POS_SEL53, SOBRE_FASE53, casoVisivel53, chanceSel53, cobradoDaVez53, naLista53, planosSel53, qualidadeDaLista53, sel53De, tecnicoDeSelecao53, torneioDoAnoSel53
} from '../../motor/v53/tecnico/selecao53';
import type { Convocavel53, SelTec53 } from '../../motor/v53/tecnico/tiposSel53';
import { Grupo42, Livro42View, P42, cap42, type Agir } from '../v42/Comum42';
import '../v42/vida42.css';

type Parte = 'ciclo' | 'lista' | 'mesa' | 'anos';

const forma = (f: number) => (f >= 80 ? 'em grande fase' : f >= 65 ? 'em boa fase' : f >= 45 ? 'forma regular' : 'em má fase');
const sel = (pais: string) => cap42(aSelecao(nomeDaSelecao(pais)));
const OP = (op: Record<string, unknown>) => P42({ o: 'sel53', ...op });

function Ciclo({ vida, agir, x }: { vida: Vida; agir: Agir; x: SelTec53 }) {
  const prox = x.jogos.find(j => !j.feito);
  const torneio = torneioDoAnoSel53(x);
  const foraDaCopa = x.fase === 'copa' && x.vaga?.copa === x.ano && !x.vaga.ok;
  return (
    <div>
      <p className="nota42"><b>{NOME_FASE53[x.fase]} · {x.ano}.</b> {foraDaCopa ? 'A seleção ficou fora da Copa: o ano é de amistosos, e a sua cadeira balança.' : SOBRE_FASE53[x.fase]}{torneio && !foraDaCopa ? ` O torneio do ano: ${torneio}.` : ''}</p>
      {x.vaga && x.vaga.copa > x.ano - 1 && <p className="nota42">{x.vaga.ok ? `A vaga na Copa de ${x.vaga.copa} está garantida.` : `Fora da Copa de ${x.vaga.copa}.`}</p>}
      <ol className="jogos42">
        {x.jogos.map(j => (
          <li key={j.id} className={`jogos42__jogo${j === prox ? ' jogos42__jogo--proximo' : ''}${j.feito ? ' jogos42__jogo--feito' : ''}`}>
            <header>
              <span className="jogos42__mes">{MES42[j.mes - 1]}</span>
              <b>{j.titulo}</b>
              <span className="jogos42__tags">
                {(j.tipo === 'vaga' || j.tipo === 'grupo') && <em>decisivo</em>}
                <em>{j.casa ? 'em casa' : 'fora'}</em>
                {!j.feito && <em>{j.dif >= 0.3 ? 'favorito' : j.dif <= -0.3 ? 'azarão' : 'jogo parelho'}</em>}
              </span>
            </header>
            <p className="jogos42__contra">contra {aSelecao(nomeDaSelecao(j.adversario))}</p>
            {j.feito && <p className="jogos42__feito">{j.feito.texto}{j.feito.simulado ? ' (sem você decidir)' : ''}</p>}
            {j === prox && (
              <>
                <p className="nota42">O plano (a chance de vencer, pela força dos dois e pelo que você acrescenta):</p>
                <div className="jogos42__escolhas">
                  {planosSel53(x, j).map(o => (
                    <BotaoAcao key={o.id} vida={vida} agir={agir} acao={OP({ acao: 'plano', id: j.id, plano: o.id })}>
                      {o.rotulo}<small className="mesa42__efeito">{o.sobre} Vencer: {chanceSel53(vida, x, j, o.id)}%.</small>
                    </BotaoAcao>
                  ))}
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Lista({ vida, agir, x }: { vida: Vida; agir: Agir; x: SelTec53 }) {
  const l = naLista53(x);
  const ids = new Set(l.map(a => a.id));
  const fora = x.pool.filter(a => a.saiu === undefined && !ids.has(a.id)).sort((a, b) => b.forma - a.forma);
  const q = qualidadeDaLista53(x);
  const cobrado = cobradoDaVez53(x);
  const pessoa = (a: Convocavel53) => ({ id: a.id, nome: a.nome, papel: `${cap42(POS_SEL53[a.posicao])}, ${a.idade} anos, ${a.clube} · bola ${a.bola}`, traco: `${forma(a.forma)}${a.papel ? ` · ${a.papel}` : ''}`, relacao: a.relacao, desde: x.desde });
  return (
    <div>
      <p className="nota42">
        A lista tem <b>{l.length}</b> nomes (de 20 a 26). {q >= -0.05 ? 'É a melhor que o país pode montar agora.' : q >= -0.2 ? 'Ficou gente um pouco melhor de fora: a seleção perde um pouco de força.' : 'Ficou gente bem melhor de fora: a seleção perde força de verdade.'}
        {x.mexeu !== x.ano && x.mexeu !== x.ano - 1 ? ' Sem você mexer, a comissão monta a lista pela forma de cada um.' : ''}
      </p>
      {cobrado && <p className="nota42">A imprensa cobra: <b>“por que não chamou {cobrado.nome}?”</b></p>}
      <section className="esp42__bloco">
        <h4>Na lista</h4>
        <Grupo42 grupo={l.map(pessoa)} acao={pp => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={OP({ acao: 'lista', id: pp.id, dentro: false })}>Tirar</BotaoAcao>} />
      </section>
      <section className="esp42__bloco">
        <h4>Fora da lista</h4>
        <Grupo42 grupo={fora.map(pessoa)} acao={pp => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={OP({ acao: 'lista', id: pp.id, dentro: true })}>Chamar</BotaoAcao>} />
      </section>
    </div>
  );
}

function Mesa({ vida, agir, x }: { vida: Vida; agir: Agir; x: SelTec53 }) {
  const abertos = x.casos.filter(c => !c.resolvido);
  if (!abertos.length) return <p className="vazio42">Nada na mesa agora. Os assuntos da seleção chegam no começo de cada ano.</p>;
  return (
    <div className="mesa42">
      {abertos.map(c => {
        const k = casoVisivel53(x, c);
        return (
          <article key={c.id} className="mesa42__assunto">
            <h4>{k.titulo}</h4>
            <p>{k.texto}</p>
            <div className="mesa42__opcoes">
              {k.opcoes.map(o => (
                <BotaoAcao key={o.id} vida={vida} agir={agir} acao={OP({ acao: 'caso', id: c.id, opcao: o.id })}>
                  {o.rotulo}<small className="mesa42__efeito">{o.sobre}</small>
                </BotaoAcao>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}


export function Selecao53({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [parte, setParte] = useState<Parte>('ciclo');
  const p = tecnicoDeSelecao53(vida);
  const x = p ? sel53De(vida) : undefined;
  if (!p || !x) return null;
  const itens: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'ciclo', rotulo: `O ciclo · ${x.ano}`, conta: x.jogos.filter(j => !j.feito).length },
    { id: 'lista', rotulo: 'A convocação' },
    { id: 'mesa', rotulo: 'A mesa', conta: x.casos.filter(c => !c.resolvido).length },
    { id: 'anos', rotulo: 'Os anos' }
  ];
  return (
    <section className="tec43" aria-labelledby="sel53-titulo">
      <h3 id="sel53-titulo" className="subtitulo">O banco · {sel(x.pais)}</h3>
      <div className="esp42__barras">
        <span>O vestiário <b>{p.vestiario}</b><s><i style={{ width: `${p.vestiario}%` }} /></s></span>
        <span>A cobrança da imprensa <b>{x.imprensa >= 70 ? 'alta' : x.imprensa >= 45 ? 'média' : 'baixa'}</b><s><i style={{ width: `${x.imprensa}%` }} /></s></span>
      </div>
      <Subnav rotulo="Partes do ano na seleção" prefixo="sel53" itens={itens} atual={parte} aoMudar={setParte} />
      <div id="sel53-painel" role="tabpanel" aria-labelledby={`sel53-aba-${parte}`}>
        {parte === 'ciclo' && <Ciclo vida={vida} agir={agir} x={x} />}
        {parte === 'lista' && <Lista vida={vida} agir={agir} x={x} />}
        {parte === 'mesa' && <Mesa vida={vida} agir={agir} x={x} />}
        {parte === 'anos' && <Livro42View livro={x.livro} vazio="Os anos começam a contar quando o primeiro ano na seleção fechar." />}
      </div>
    </section>
  );
}
export default Selecao53;

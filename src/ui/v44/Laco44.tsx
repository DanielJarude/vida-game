/**
 * VIDA 45 · O LAÇO, na tela (manual, seção 9, modelo 7): a fase de agora e as que vieram antes (não é escada: volta),
 * como vocês estão (em palavras, sem nota), o que a outra pessoa quer (a vontade dela, com as suas respostas), as datas
 * do ano (lembrar ou deixar passar) e o álbum — o que ficou de bom e as feridas que seguem abertas.
 */
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { album44, comoEstamos44, faseDoLaco44, gestosDaData44, introDaVontade44, laco44De, NOME_FASE_LACO44, respostasDaVontade44, tipoDoLaco44 } from '../../motor/v44/laco/laco44';
import { P42, type Agir } from '../v42/Comum42';
import { dinheiro as fmt } from '../../motor/texto';
import { acoesDoLaco53, assuntoPorId53, chanceDaAcaoLaco53, efeitoDaAcaoLaco53, efeitoDaSaida53, saidasDoAssunto53, textoDoAssunto53 } from '../../motor/v53/laco/laco53';

/** O preço não quebra entre o símbolo e o número. */
const dinheiro = (x: number) => fmt(x).replace(/ /g, '\u00a0');
import '../v42/vida42.css';
import './vida44.css';

export function Laco44({ vida, agir, pessoa }: { vida: Vida; agir: Agir; pessoa: string }) {
  const p = vida.pessoas[pessoa];
  const vin = vida.vinculos[pessoa];
  const tipo = p ? tipoDoLaco44(vida, p) : undefined;
  const l = p ? laco44De(vida, p) : undefined;
  if (!p || !vin || !l) return null;
  const fase = tipo ? faseDoLaco44(vida, p, vin, tipo) : undefined;
  const { lembrancas, feridas } = album44(vida, vin, l);
  const w = l.vontade;
  return (
    <section className="laco44" aria-labelledby={`laco44-${p.id}`}>
      <h3 id={`laco44-${p.id}`} className="subtitulo">O laço com {p.nome}</h3>
      {fase && (
        <div className="laco44__fase">
          <b>{fase.nome}</b>
          <span>{fase.sobre}</span>
        </div>
      )}
      {l.fases.length > 1 && (
        <ol className="laco44__trilho" aria-label="As fases que vocês já viveram">
          {l.fases.map((f, k) => <li key={`${f.fase}${k}`} className={k === l.fases.length - 1 ? 'laco44__passo laco44__passo--agora' : 'laco44__passo'}><b>{NOME_FASE_LACO44[f.fase] ?? f.fase}</b><small>{f.ano}</small></li>)}
        </ol>
      )}
      <h4 className="cria44__sub">Como vocês estão</h4>
      <ul className="laco44__como">{comoEstamos44(vida, p, vin, l).map((t, k) => <li key={k}>{t}</li>)}</ul>

      {l.assunto53 && (() => {
        const as = assuntoPorId53(l.assunto53.id);
        return as ? (
          <>
            <h4 className="cria44__sub">O assunto entre vocês</h4>
            <div className="jogos42__jogo jogos42__jogo--proximo laco44__vontade">
              <header><b>{as.titulo}</b>{l.assunto53.voltou ? <span className="jogos42__tags"><em>voltou</em></span> : null}</header>
              <p className="jogos42__contra">{textoDoAssunto53(vida, p, l)}</p>
              <div className="jogos42__escolhas">
                {saidasDoAssunto53(vida, p, l).map(s => (
                  <BotaoAcao key={s.id} vida={vida} agir={agir} acao={P42({ o: 'laco53', acao: 'assunto', pessoa: p.id, saida: s.id })}>
                    {s.rotulo}<small className="mesa42__efeito">{s.sobre}{s.custo ? ` · ${dinheiro(s.custo(vida))}` : ''}{efeitoDaSaida53(s) ? ` (${efeitoDaSaida53(s)}${l.assunto53!.voltou ? ', mais forte porque voltou' : ''})` : ''}</small>
                  </BotaoAcao>
                ))}
              </div>
              <p className="nota44">Sem resposta até o fim do ano, o assunto fica para depois — e volta.</p>
            </div>
          </>
        ) : null;
      })()}

      {(() => {
        const acoes = acoesDoLaco53(vida, p);
        return acoes.length ? (
          <>
            <h4 className="cria44__sub">O que fazer nesta fase</h4>
            <div className="jogos42__escolhas">
              {acoes.map(a => {
                const ch = chanceDaAcaoLaco53(vin, a);
                const c = a.custo?.(vida) ?? 0;
                return (
                  <BotaoAcao key={a.id} vida={vida} agir={agir} acao={P42({ o: 'laco53', acao: 'iniciar', pessoa: p.id, id: a.id })}>
                    {a.rotulo(p, vida, tipo!)}<small className="mesa42__efeito">{a.sobre}{c ? ` · ${dinheiro(c)}` : ''} ({efeitoDaAcaoLaco53(a)}{a.chance !== undefined ? ` · chance ${Math.round(ch * 100)}%` : ''})</small>
                  </BotaoAcao>
                );
              })}
            </div>
            <p className="nota44">Duas coisas por ano com cada pessoa.</p>
          </>
        ) : null;
      })()}

      <h4 className="cria44__sub">O que {p.nome} quer</h4>
      {w ? (
        <div className="jogos42__jogo jogos42__jogo--proximo laco44__vontade">
          <header><b>{w.titulo}</b>{w.adiada ? <span className="jogos42__tags"><em>adiada uma vez</em></span> : null}</header>
          <p className="jogos42__contra">{introDaVontade44(vida, p, w)}</p>
          <div className="jogos42__escolhas">
            {respostasDaVontade44(vida, p, w).map(e => (
              <BotaoAcao key={e.id} vida={vida} agir={agir} acao={P42({ o: 'laco44', acao: 'vontade', pessoa: p.id, resposta: e.id })}>
                {e.rotulo}<small className="mesa42__efeito">{e.sobre}{e.custo ? ` · ${dinheiro(e.custo)}` : ''}</small>
              </BotaoAcao>
            ))}
          </div>
          <p className="nota44">Sem resposta até o fim do ano, fica adiada. Duas vezes, e o silêncio responde.</p>
        </div>
      ) : (
        <p className="nota44">Nada pedido este ano.{l.vontades.length ? ` Da última vez: ${l.vontades[l.vontades.length - 1].feito?.texto ?? ''}` : ''}</p>
      )}

      <h4 className="cria44__sub">As datas do ano</h4>
      {l.datas.length ? (
        <ol className="jogos42">
          {l.datas.map(d => (
            <li key={d.id} className={`jogos42__jogo${d.feito ? ' jogos42__jogo--feito' : ''}`}>
              <header>
                <span className="jogos42__mes">{MES42[d.mes - 1]}</span>
                <b>{d.titulo}</b>
                {d.grande && <span className="jogos42__tags"><em>data redonda</em></span>}
              </header>
              {d.feito ? <p className="jogos42__feito">{d.feito.texto}{d.feito.simulado && d.feito.gesto !== 'esqueceu' && <small> (sem você decidir)</small>}</p> : (
                <div className="jogos42__escolhas">
                  {gestosDaData44(vida, p, d).map(g => (
                    <BotaoAcao key={g.id} vida={vida} agir={agir} acao={P42({ o: 'laco44', acao: 'data', pessoa: p.id, id: d.id, gesto: g.id })}>
                      {g.rotulo}<small className="mesa42__efeito">{g.sobre}{g.custo ? ` · ${dinheiro(g.custo)}` : ''}</small>
                    </BotaoAcao>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      ) : <p className="nota44">Nenhuma data marcada este ano.</p>}

      {(lembrancas.length > 0 || feridas.length > 0) && (
        <>
          <h4 className="cria44__sub">O álbum</h4>
          {lembrancas.length > 0 && <ul className="laco44__album">{lembrancas.map((x, k) => <li key={k}><small>{x.ano}</small> {x.texto}</li>)}</ul>}
          {feridas.length > 0 && (
            <div className="laco44__feridas">
              <b>O que ficou aberto</b>
              <ul>{feridas.map((x, k) => <li key={k}><small>{x.ano}</small> {x.texto}</li>)}</ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
export default Laco44;

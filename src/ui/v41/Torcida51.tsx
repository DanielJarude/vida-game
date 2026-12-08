/**
 * VIDA 51 · a torcida viva, na tela: o momento do clube (a tabela de verdade até o último jogo vivido), as situações do ano
 * (uma no começo, uma no meio, uma na reta final) com as escolhas, e o que ficou das escolhas de antes.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import type { Torcida40 } from '../../motor/sistemas/torcida40';
import { momentoDoClube51, s51De, t41De } from '../../motor/v41/torcida/torcida41';
import { contexto51, parteDoAno51, situacoesDoAno51, type OpTorcida51 } from '../../motor/v41/torcida/torcida51';
import './vida41.css';

type Agir = (a: Acao) => boolean;
const P = (op: OpTorcida51): Acao => ({ tipo: 'personalizar', op } as Acao);
const PARTES = ['O começo da temporada', 'O meio da temporada', 'A reta final'];
const LETRA = { v: 'V', e: 'E', d: 'D' } as const;

/** O momento do clube: a posição, os pontos e os últimos resultados (a mesma tabela que fecha o ano). */
export function Momento51({ vida, t }: { vida: Vida; t: Torcida40 }) {
  const m = momentoDoClube51(vida, t);
  if (!m) return <p className="nota">A tabela do ano começa com o primeiro jogo da liga que você viver com a torcida.</p>;
  const zona = m.pos > m.n - 4;
  const topo = m.pos <= (m.div === 4 ? 4 : 4);
  return (
    <div className={`mom51${zona ? ' mom51--ruim' : topo ? ' mom51--bom' : ''}`} role="group" aria-label={`O clube na tabela: ${m.pos}º de ${m.n}, ${m.pontos} pontos em ${m.jogos} jogos, rodada ${m.rodada} de ${m.total}`}>
      <strong className="mom51__pos">{m.pos}º</strong>
      <span className="nota">{m.pontos} pts em {m.jogos} jogos · rodada {m.rodada} de {m.total}{m.div < 4 ? ` · ${5 - m.div}ª divisão` : ''}</span>
      <span className="mom51__ultimos" aria-label="Os últimos resultados">
        {m.ultimos.map((r, k) => <i key={k} className={`mom51__r mom51__r--${r}`}>{LETRA[r]}</i>)}
      </span>
    </div>
  );
}

export function Ano51({ vida, agir, t }: { vida: Vida; agir: Agir; t: Torcida40 }) {
  const lista = situacoesDoAno51(vida, t);
  const parte = parteDoAno51(vida, t);
  const x = t41De(vida, t);
  const s = s51De(x);
  const ano = anoDe(vida.t);
  const c = contexto51(vida, t);
  const antes = s.hist.filter(h => h.ano < ano).slice(-6).reverse();
  return (
    <div className="tor41">
      <section aria-labelledby="ano51-mom">
        <h4 id="ano51-mom">O clube em {ano}</h4>
        <Momento51 vida={vida} t={t} />
        {c.ult && <p className="nota">No ano passado: {c.ult.pos}º lugar{c.ult.campeao ? ' — campeão' : c.ult.caiu ? ' — rebaixado' : c.ult.subiu ? ' — subiu de divisão' : ''}.</p>}
      </section>
      <section aria-labelledby="ano51-sit">
        <h4 id="ano51-sit">O que o ano trouxe</h4>
        <p className="nota">Cada parte da temporada traz uma situação, tirada do momento do clube, do seu cargo, do rival e da época. A do meio chega depois de três jogos vividos; a da reta final, depois de seis. O que ficar sem resposta no fim do ano cobra o preço de quem não decidiu.</p>
        <ol className="sit51">
          {[0, 1, 2].map(slot => {
            const item = lista.find(y => y.aberta.slot === slot);
            if (slot > parte) return <li key={slot} className="sit51__item sit51__item--fechada"><span className="sit51__parte">{PARTES[slot]}</span><span className="nota">Chega {slot === 1 ? 'depois de três jogos vividos' : 'depois de seis jogos vividos'}.</span></li>;
            if (!item) return <li key={slot} className="sit51__item sit51__item--calma"><span className="sit51__parte">{PARTES[slot]}</span><span className="nota">Nada fora do comum nesta parte do ano.</span></li>;
            const { sit, aberta } = item;
            return (
              <li key={slot} className={`sit51__item${aberta.feita ? ' sit51__item--feita' : ''}`}>
                <span className="sit51__parte">{PARTES[slot]}</span>
                <strong>{sit.titulo}</strong>
                <p>{sit.texto(c)}</p>
                {aberta.feita ? <p className="nota">{aberta.texto}</p> : (
                  <div className="grupo-acoes grupo-acoes--linha">
                    {sit.opcoes.map(o => (
                      <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P({ o: 'torcida51', acao: 'situacao', id: sit.id, escolha: o.id })} variante="secundario" ocultarImpossivel>
                        {o.nome}{o.preco ? ` · ${dinheiro(o.preco(c))}` : ''}
                      </BotaoAcao>
                    ))}
                  </div>
                )}
                {!aberta.feita && sit.opcoes.some(o => o.sobre) && <ul className="sit51__sobre">{sit.opcoes.filter(o => o.sobre).map(o => <li key={o.id} className="nota">{o.nome}: {o.sobre}</li>)}</ul>}
              </li>
            );
          })}
        </ol>
      </section>
      {antes.length > 0 && (
        <section aria-labelledby="ano51-hist">
          <h4 id="ano51-hist">Dos anos anteriores</h4>
          <ul className="socio41__hist">{antes.map((h, k) => <li key={k}><span>{h.ano}</span><b>{h.titulo}</b> · {h.escolha === 'sem resposta' ? 'sem resposta' : h.escolha.toLowerCase()} — {h.texto}</li>)}</ul>
        </section>
      )}
    </div>
  );
}

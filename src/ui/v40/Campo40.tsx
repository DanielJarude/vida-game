/** VIDA 40 · item 7 — a vida no campo: a lida do dia a dia, as provas, os compadres e as situações do ano. */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { LIDAS40, PROVAS40, lidasPossiveis40, provasPossiveis40, vivenoCampo40 } from '../../motor/v40/campo40';

const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const palavraDaMontaria = (n: number) => (n >= 75 ? 'de peão de rodeio' : n >= 50 ? 'firme' : n >= 25 ? 'aprendendo' : 'de quem cai fácil');

export function Campo40({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  if (!vivenoCampo40(vida)) return null;
  const c = vida.campo40;
  const lidas = lidasPossiveis40(vida);
  const provas = provasPossiveis40(vida);
  return (
    <section className="campo40" aria-labelledby="campo40-titulo">
      <h3 id="campo40-titulo" className="secao-fio">A vida na roça</h3>
      {(c?.situacoes ?? []).map(s => (
        <div key={s.id} className="campo40__situacao" role="status">
          <strong>{s.titulo}</strong>
          <p className="nota">{s.texto}</p>
          <div className="grupo-acoes">
            {s.opcoes.map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P({ o: 'campo40', acao: 'responder', id: s.id, opcao: o.id })} variante="secundario">{o.texto}<span className="campo40__dica"> — {o.dica}</span></BotaoAcao>)}
          </div>
        </div>
      ))}
      <p className="nota">Cada lida, uma vez por ano. {c ? `A montaria é ${palavraDaMontaria(c.montaria)}${c.compadres.length ? `; compadres: ${c.compadres.map(id => vida.pessoas[id]?.nome).filter(Boolean).join(', ')}` : ''}.` : ''}</p>
      <div className="grupo-acoes grupo-acoes--linha">
        {lidas.map(l => <BotaoAcao key={l} vida={vida} agir={agir} acao={P({ o: 'campo40', acao: 'lida', lida: l })} variante="secundario">{LIDAS40[l].nome}</BotaoAcao>)}
      </div>
      {provas.length > 0 && (
        <>
          <h4 className="campo40__sub">As provas{c && c.provas ? ` · ${c.provas} disputadas, ${c.premios} prêmios, ${c.quedas} quedas` : ''}</h4>
          <div className="grupo-acoes grupo-acoes--linha">
            {provas.map(p => <BotaoAcao key={p} vida={vida} agir={agir} acao={P({ o: 'campo40', acao: 'competir', prova: p })} variante="secundario">{PROVAS40[p].nome}</BotaoAcao>)}
          </div>
        </>
      )}
    </section>
  );
}

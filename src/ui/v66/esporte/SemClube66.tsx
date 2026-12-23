/**
 * VIDA 66 · o cartão de quem está sem clube, em Trabalho: a forma, o interesse e o prazo primeiro; depois o que dá para fazer
 * (treinar por conta, teste, divisão menor com cláusula). Com contrato, mostra só a cláusula de saída, se houver.
 */
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { anoDe } from '../../../motor/tempo';
import { dinheiro } from '../../../motor/texto';
import { municipio, paisDaCidade } from '../../../motor/dados/lugares';
import { oClube } from '../../../motor/dados/clubes';
import { clubeAtual, divisaoDe } from '../../../motor/sistemas/esporte';
import { cap66, emDez66 } from '../../../motor/v66/esporte/comum66';
import { TREINOS66, leituraSemClube66, precoDoTreino66, semClubeDe66, type Treino66 } from '../../../motor/v66/esporte/semClube66';
import { P42, type Agir } from '../../v42/Comum42';
import { SalarioAtrasado66 } from './Capitao66';
import { Emprestimo66 } from './Emprestimo66';
import '../../v42/vida42.css';
import './esporte66.css';

/** O que é de agora na carreira do atleta, antes da temporada. */
export function AtletaAgora66({ vida, agir }: { vida: Vida; agir: Agir }) {
  return <><SalarioAtrasado66 vida={vida} agir={agir} /><SemClube66 vida={vida} agir={agir} /><Emprestimo66 vida={vida} agir={agir} /><Clausula66 vida={vida} /></>;
}

export function SemClube66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const l = leituraSemClube66(vida);
  if (!l) return null;
  const e = semClubeDe66(vida)!.e, pais = paisDaCidade(e.municipioId);
  const porta = l.porta;
  return (
    <section className="esp66" data-semclube66="aberto" aria-labelledby="semclube66-titulo">
      <h3 id="semclube66-titulo" className="subtitulo">O ano sem clube</h3>
      <dl className="esp66__placar">
        <div><dt>Forma de jogo</dt><dd><b>{l.forma}</b> de 100<span className="esp66__barra" aria-hidden><i style={{ width: `${l.forma}%` }} /></span></dd></div>
        <div><dt>Interesse</dt><dd>{l.oferta >= 1 ? <><b>{cap66(l.divisao!)}</b> <small>{emDez66(l.chance)} de o empresário achar clube</small></> : <><b>Nenhum hoje</b> <small>pela última temporada e pela idade</small></>}</dd></div>
        <div><dt>Prazo</dt><dd><b>{l.prazo}</b> <small>{l.esticou ? 'a forma segurou mais um ano' : 'com forma 55 ou mais, ganha outro ano'}</small></dd></div>
      </dl>
      <p className="nota42">Sem proposta até o prazo, a carreira acaba. Assumir outro trabalho também a encerra. Um ano sem treinar tira 28 da forma.</p>
      {l.ultimo && <p className="esp66__volta" role="status"><b>{anoDe(l.ultimo.t)}:</b> {l.ultimo.texto}</p>}
      {l.proposta && porta && (
        <article className="mesa42__assunto" data-proposta66>
          <h4>Proposta na mesa</h4>
          <p>{porta.texto} Vale até {anoDe(l.proposta.validaAte)}.{l.proposta.saida66 ? ' Se a temporada for de nota 6,5 ou mais e houver procura de cima, você sai sem taxa.' : ''}</p>
          <div className="mesa42__opcoes">
            <BotaoAcao vida={vida} agir={agir} acao={{ tipo: 'oportunidade', id: porta.id, aceitar: true }} variante="principal">Ler o contrato</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={{ tipo: 'oportunidade', id: porta.id, aceitar: false }}>Deixar passar<small className="mesa42__efeito">A espera continua, com o mesmo prazo.</small></BotaoAcao>
          </div>
        </article>
      )}
      <section className="esp42__bloco">
        <h4>Treinar por conta</h4>
        <p className="nota42">{l.treinou ? 'O treino deste ano já está escolhido.' : 'Uma escolha por ano.'}</p>
        {!l.treinou && <div className="mesa42__opcoes">
          {(Object.keys(TREINOS66) as Treino66[]).map(m => (
            <BotaoAcao key={m} vida={vida} agir={agir} acao={P42({ o: 'semclube66', acao: 'treinar', modo: m })}>{TREINOS66[m].nome}<small className="mesa42__efeito">{precoDoTreino66(vida, m) ? `${dinheiro(precoDoTreino66(vida, m))}. ` : ''}{TREINOS66[m].sobre}</small></BotaoAcao>
          ))}
        </div>}
      </section>
      {!l.proposta && l.testes.length > 0 && (
        <section className="esp42__bloco">
          <h4>Fazer teste</h4>
          <p className="nota42">Até dois por ano. O teste olha a técnica e a forma, não o nome. Quem passa recebe contrato de um ano.</p>
          <div className="mesa42__opcoes">
            {l.testes.map(t => (
              <BotaoAcao key={`${t.clube}${t.nivel}`} vida={vida} agir={agir} acao={P42({ o: 'semclube66', acao: 'teste', clube: t.clube, nivel: t.nivel })}>
                {cap66(oClube(t.clube))}<small className="mesa42__efeito">{divisaoDe(e.modalidade, t.nivel, pais)} · {municipio(t.municipioId).nome} · chance: {emDez66(t.chance)}{t.preco ? ` · viagem: ${dinheiro(t.preco)}` : ''}</small>
              </BotaoAcao>
            ))}
          </div>
        </section>
      )}
      {!l.proposta && l.descida && (
        <section className="esp42__bloco">
          <h4>Descer de divisão, com porta de saída</h4>
          <div className="mesa42__opcoes">
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'semclube66', acao: 'descer' })}>Pedir contrato com cláusula de saída<small className="mesa42__efeito">{cap66(divisaoDe(e.modalidade, l.descida.nivel, pais))}, como titular, salário 15% menor. Com nota 6,5 ou mais e procura de cima, você sai sem taxa.</small></BotaoAcao>
          </div>
        </section>
      )}
    </section>
  );
}

/** Com contrato: a cláusula de saída que está valendo. */
export function Clausula66({ vida }: { vida: Vida }) {
  const e = vida.caminhos.esporte;
  if (!e?.saida66 || clubeAtual(vida, e) !== e.saida66.clube || e.emprestimo) return null;
  return <p className="nota42" data-clausula66>Cláusula de saída {e.contratoAte ? `até ${anoDe(e.contratoAte)}` : 'em vigor'}: com temporada de nota 6,5 ou mais e procura de divisão acima, {oClube(e.clube)} libera você sem taxa.</p>;
}

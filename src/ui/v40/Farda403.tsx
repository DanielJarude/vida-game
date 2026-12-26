/**
 * VIDA 40.3 · a farda viva no Trabalho: a corporação e a unidade, as missões (com as escolhas), os cursos de seleção,
 * as medalhas e os envios — e, para quem ainda vai servir, a escolha da Força.
 */
import type { Acao } from '../../motor/acoes';
import type { Forca, Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { BotaoAcao } from '../comum';
import { forcaExisteAgora, nomeDaForca } from '../../motor/dados/forcas';
import { paisDaCidade } from '../../motor/dados/lugares';
import { SOBRE_A_FORCA403 } from '../../motor/v40/farda/dadosFarda403';
import {
  corpAtual403, emFormacao403, enviosPossiveis403, estado403, unidadeAtual403, missoesDaUnidade403, nomeCorporacao403, nomeUnidade403, palavraDoRisco403, preferencia403, unidadesDaCorp403
} from '../../motor/v40/farda/farda403';

type Props = { vida: Vida; agir: (a: Acao) => boolean; /** VIDA 71: a escolha da Força vem fechada (no Trabalho em partes). */ fechada?: boolean };
const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const FORCAS: Forca[] = ['exercito', 'marinha', 'aeronautica'];
const maiuscula = (s: string) => s.replace(/^./, c => c.toUpperCase());

function EscolhaDaForca({ vida, agir, fechada }: Props) {
  const pais = paisDaCidade(vida.moradia.municipioId).toUpperCase();
  const pref = preferencia403(vida);
  return (
    <details className="farda403__forca" open={!pref && !fechada}>
      <summary>Se for servir: {pref ? maiuscula(nomeDaForca(pref, pais)) : 'qual Força?'}</summary>
      <p className="nota">A escolha vale para o alistamento e para o concurso de carreira (escola de sargentos, academia).</p>
      <ul className="farda403__cartoes">
        {FORCAS.filter(f => forcaExisteAgora(f)).map(f => (
          <li key={f} className={`farda403__cartao${pref === f ? ' farda403__cartao--atual' : ''}`}>
            <strong>{maiuscula(nomeDaForca(f, pais))}</strong>
            <span className="nota">{SOBRE_A_FORCA403[f]}</span>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'farda403', acao: 'forca', forca: f })} variante="discreto" ocultarBloqueado>Escolher</BotaoAcao>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Farda403({ vida, agir, fechada }: Props) {
  const corp = corpAtual403(vida);
  const i = idade(vida);
  const m = vida.caminhos.militar;
  const querServir = i >= 15 && i <= 30 && (vida.caminhos.concurso?.foco === 'policial' || (i >= 17 && i <= 20) || m?.quadro === 'temporario');
  if (!corp) return querServir ? <section className="farda403" aria-label="A escolha da Força"><EscolhaDaForca vida={vida} agir={agir} fechada={fechada} /></section> : null;
  const f = estado403(vida);
  const u = unidadeAtual403(vida);
  const nomeCorp = nomeCorporacao403(vida, corp);
  const formacao = emFormacao403(vida);
  const missoes = missoesDaUnidade403(vida);
  const ano = anoDe(vida.t);
  const feitas = f?.feito?.ano === ano ? f.feito.ids.length : 0;
  const outras = unidadesDaCorp403(vida, corp).filter(x => x.id !== u?.id);
  const forcas = corp === 'exercito' || corp === 'marinha' || corp === 'aeronautica';
  const paz = forcas ? enviosPossiveis403(vida).filter(x => !x.guerra) : [];
  return (
    <section className="farda403" aria-labelledby="titulo-farda403">
      <h2 id="titulo-farda403" className="secao-fio">{maiuscula(nomeCorp)}</h2>
      {formacao ? <p className="nota">Na formação: as missões começam depois do curso.</p> : (
        <>
          <div className="crime40__estado">
            {u && <span>Unidade: <strong>{nomeUnidade403(vida, u, corp)}</strong></span>}
            {f && <span>{f.missoes} ocorrências marcantes · {f.elogios} {f.elogios === 1 ? 'elogio' : 'elogios'}</span>}
            {f?.feridas ? <span>{f.feridas} {f.feridas === 1 ? 'ferimento' : 'ferimentos'} em serviço</span> : null}
            {f?.pad ? <span className="farda403__alerta">{f.pad} {f.pad === 1 ? 'processo administrativo' : 'processos administrativos'}</span> : null}
            {f?.afastadoAte !== undefined && vida.t < f.afastadoAte && <span className="farda403__alerta">afastado para se recuperar</span>}
          </div>
          {u && <p className="nota">{u.sobre} Até 8 ocorrências marcantes por ano ({feitas} este ano); o resto do serviço é rotina.</p>}
          <ul className="farda403__missoes">
            {missoes.map(x => (
              <li key={x.id} className="farda403__missao" data-risco={x.risco >= 0.55 ? 'alto' : x.risco >= 0.35 ? 'medio' : 'baixo'}>
                <div className="farda403__cabeca"><strong>{x.nome}</strong><span className="farda403__risco">{palavraDoRisco403(x.risco)}</span></div>
                <p className="nota">{x.sobre}</p>
                <div className="grupo-acoes grupo-acoes--linha">
                  {x.escolhas ? x.escolhas.map(e => (
                    <BotaoAcao key={e.id} vida={vida} agir={agir} acao={P({ o: 'farda403', acao: 'missao', missao: x.id, escolha: e.id })} variante={e.tipo === 'corrupcao' || e.tipo === 'excesso' ? 'discreto' : 'secundario'}>
                      {e.texto}<span className="farda403__dica"> — {e.dica}</span>
                    </BotaoAcao>
                  )) : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'farda403', acao: 'missao', missao: x.id })} variante="secundario">Atender</BotaoAcao>}
                </div>
              </li>
            ))}
          </ul>
          {outras.length > 0 && (
            <details className="farda403__unidades">
              <summary>Outras unidades {nomeCorp.replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^os /, 'dos ').replace(/^as /, 'das ')} ({outras.length})</summary>
              <ul className="farda403__cartoes">
                {outras.map(x => (
                  <li key={x.id} className="farda403__cartao">
                    <strong>{maiuscula(nomeUnidade403(vida, x, corp))}</strong>
                    <span className="nota">{x.sobre}</span>
                    <span className="nota">{[x.anos ? `${x.anos} ${x.anos === 1 ? 'ano' : 'anos'} de corporação` : undefined, x.oficial ? 'só oficiais' : undefined, x.curso && !f?.cursos.includes(x.id) ? `${x.curso.nome} (poucos passam)` : undefined].filter(Boolean).join(' · ') || 'transferência simples'}</span>
                    <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'farda403', acao: 'unidade', unidade: x.id })} variante="discreto">{x.curso && !f?.cursos.includes(x.id) ? 'Tentar o curso' : 'Pedir transferência'}</BotaoAcao>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {forcas && paz.length > 0 && (
            <p className="grupo-acoes grupo-acoes--linha">
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'farda403', acao: 'voluntariar' })} variante="discreto" ocultarBloqueado>{`Pôr o nome na lista: ${paz[0].nome}`}</BotaoAcao>
            </p>
          )}
        </>
      )}
      {f && f.medalhas.length > 0 && <p className="nota farda403__medalhas">Medalhas: {f.medalhas.map(x => `${x.nome} (${x.ano})`).join(' · ')}.</p>}
      {f && f.envios.length > 0 && <p className="nota">Envios: {f.envios.map(x => `${x.nome} (${x.ano})`).join(' · ')}.</p>}
      {m?.quadro === 'temporario' && forcas && <EscolhaDaForca vida={vida} agir={agir} />}
    </section>
  );
}

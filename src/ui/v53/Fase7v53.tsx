/**
 * VIDA 53 · Fase 7 — as telas das carreiras novas: o bicho por dentro (as bancas, o resultado, a proteção, a cúpula), a
 * escola de samba (o ciclo do ano, os cargos, a apuração) e o astronauta (a escada e a missão, com o risco dito antes).
 * Cada uma some sozinha para quem não está ali.
 */
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { acoesDoBicho53, bicho53De, LIMITE_BANCAS53 } from '../../motor/v53/bicho/bicho53';
import { CARGOS53, CICLO53, NOME_CARGO53, NOME_GRUPO53, QUESITOS53, cacheDoCarnaval55, carnaval53De, cargosPossiveis53, custoDaSaida53, saidasDaEtapa53 } from '../../motor/v53/carnaval/carnaval53';
import { ESCADA_ASTRO53, ETAPAS_MISSAO53, astro53De, escolhasDaMissao53, faltaParaSubir53 } from '../../motor/v53/espaco/astronauta53';
import { dinheiro } from '../../motor/texto';
import { Escada42, P42, type Agir } from '../v42/Comum42';
import '../v42/vida42.css';

/* ------------------------------------------------------------------ o bicho */

export function Bicho53({ vida, agir }: { vida: Vida; agir: Agir }) {
  const b = bicho53De(vida);
  const d = vida.crime40?.carreiras.bicheiro?.degrau;
  if (!b || d === undefined) return null;
  const ultimo = b.resultados[b.resultados.length - 1];
  return (
    <section className="tec43" aria-labelledby="bicho53-titulo">
      <h4 id="bicho53-titulo">O bicho por dentro</h4>
      <p className="nota42">
        {d === 0 ? 'Você anota para a banca de alguém: as bancas próprias vêm com o degrau de gerente.' : `Bancas: ${b.bancas.length} de ${LIMITE_BANCAS53[d]}. Caixa da banca: ${dinheiro(b.caixa)}.`}
        {b.protecao.policia > 0 && ' A polícia da área está acertada neste ano.'}
        {b.protecao.politico > 0 && ' Um político deve favores.'}
        {b.patrono && ` Patrono da ${b.patrono.escola} desde ${b.patrono.desde}.`}
        {b.cupula?.acordo && ' Há acordo de território com a cúpula.'}
      </p>
      {ultimo && <p className="nota42"><b>O último resultado ({ultimo.ano}):</b> {ultimo.texto}</p>}
      {b.bancas.length > 0 && (
        <ul className="livro42__linhas">
          {b.bancas.map(x => (
            <li key={x.id}>
              <span>{x.ponto} · {x.apontador}</span>
              <span>{dinheiro(x.arrecada)} por ano · {x.lealdade >= 70 ? 'fiel' : x.lealdade >= 45 ? 'de confiança' : 'pode sumir com o dinheiro'}</span>
              <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'bicho53', acao: 'fechar', banca: x.id })} variante="discreto">Fechar</BotaoAcao>
            </li>
          ))}
        </ul>
      )}
      <div className="jogos42__escolhas">
        {acoesDoBicho53(vida).map(a => (
          <BotaoAcao key={JSON.stringify(a.op)} vida={vida} agir={agir} acao={P42(a.op as never)}>{a.rotulo}<small className="mesa42__efeito">{a.sobre}</small></BotaoAcao>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ a escola de samba */

export function Carnaval53({ vida, agir }: { vida: Vida; agir: Agir }) {
  const c = carnaval53De(vida);
  if (!c?.ciclo) return null;
  const ci = c.ciclo;
  const etapa = CICLO53[ci.etapa];
  const ultimo = c.historico[c.historico.length - 1];
  return (
    <section className="tec43" aria-labelledby="carnaval53-titulo">
      <h2 id="carnaval53-titulo" className="secao-fio">A {c.escola}</h2>
      <p className="nota42">Você é {NOME_CARGO53[c.cargo](vida)}, desde {c.desde} na escola. A escola desfila em {NOME_GRUPO53(c)}.{ultimo ? ` O último carnaval: ${ultimo.texto}` : ''}{cacheDoCarnaval55(vida, c) ? ` O cachê do cargo: ${dinheiro(cacheDoCarnaval55(vida, c))} por carnaval.` : ''}</p>
      {!!c.cargos?.length && <p className="nota42"><b>Na escola você já foi:</b> {[...new Set(c.cargos.map(x => NOME_CARGO53[x.cargo](vida)))].join(', ')}.</p>}
      {ultimo?.notas && (
        <details className="apuracao55">
          <summary>A apuração de {ultimo.ano}: {ultimo.colocacao}º lugar, {ultimo.nota.toLocaleString('pt-BR')} pontos</summary>
          <table className="apuracao55__tabela"><tbody>{QUESITOS53.map((q, k) => <tr key={q}><th scope="row">{q}</th><td>{ultimo.notas![k].toLocaleString('pt-BR', { minimumFractionDigits: 1 })}</td></tr>)}</tbody></table>
        </details>
      )}
      <ol className="jogos42">
        {[...CICLO53.map(e => e.titulo), 'A apuração'].map((t, k) => (
          <li key={t} className={`jogos42__jogo${k === ci.etapa ? ' jogos42__jogo--proximo' : ''}${k < ci.etapa ? ' jogos42__jogo--feito' : ''}`}>
            <header><b>{t}</b>{k < ci.etapa && <span className="jogos42__tags"><em>feito</em></span>}</header>
            {k === ci.etapa && etapa && (
              <>
                <p className="jogos42__contra">{etapa.texto(vida, c)}</p>
                <div className="jogos42__escolhas">
                  {saidasDaEtapa53(vida, c).map(s => {
                    const p = custoDaSaida53(vida, s);
                    return (
                      <BotaoAcao key={s.id} vida={vida} agir={agir} acao={P42({ o: 'carnaval53', acao: 'etapa', saida: s.id })}>
                        {s.rotulo}<small className="mesa42__efeito">{s.sobre}{p ? ` Custa ${dinheiro(p)}.` : ''}{s.chance !== undefined ? ` Chance: ${Math.round(s.chance * 100)}%.` : ''}</small>
                      </BotaoAcao>
                    );
                  })}
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
      {ci.etapa >= CICLO53.length && <p className="nota42">O carnaval deste ano acabou. O próximo começa com o enredo, no ano que vem.</p>}
      <details>
        <summary>Os cargos da escola</summary>
        <div className="jogos42__escolhas">
          {cargosPossiveis53(vida, c).map(k => (
            <BotaoAcao key={k.id} vida={vida} agir={agir} acao={P42({ o: 'carnaval53', acao: 'cargo', cargo: k.id })} mostrarChance>
              {k.id === 'presidente' ? 'Concorrer à presidência' : `Tentar ser ${NOME_CARGO53[k.id](vida)}`}<small className="mesa42__efeito">{CARGOS53.find(x => x.id === k.id)!.sobre}</small>
            </BotaoAcao>
          ))}
          <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'carnaval53', acao: 'sair' })} variante="discreto">Sair da escola</BotaoAcao>
        </div>
      </details>
    </section>
  );
}

/* ------------------------------------------------------------------ o astronauta */

export function Astro53({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = astro53De(vida);
  if (!x) return null;
  const esc = ESCADA_ASTRO53(vida, x);
  const m = x.missao;
  return (
    <section className="tec43" aria-labelledby="astro53-titulo">
      <h3 id="astro53-titulo" className="subtitulo">O espaço · {esc[x.degrau]}</h3>
      <p className="nota42">Com {x.agencia}{x.cooperacao ? `, por cooperação com ${x.cooperacao} (uma vaga de voo)` : ''}. Missões: {x.missoes.filter(y => !y.abortada).length}{x.missoes.some(y => y.caminhada) ? ', com caminhada espacial' : ''}.</p>
      {m ? (
        <ol className="jogos42">
          {ETAPAS_MISSAO53.map((e, k) => (
            <li key={e.titulo} className={`jogos42__jogo${k === m.etapa ? ' jogos42__jogo--proximo' : ''}${k < m.etapa ? ' jogos42__jogo--feito' : ''}`}>
              <header><b>{e.titulo}</b>{k === 0 && <span className="jogos42__tags"><em>missão {m.nome}</em></span>}</header>
              {k === m.etapa && (
                <>
                  <p className="jogos42__contra">{e.texto(vida, x)} Risco somado da missão: {m.risco} em mil.</p>
                  <div className="jogos42__escolhas">
                    {escolhasDaMissao53(vida, x).map(o => (
                      <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'astro53', acao: 'etapa', escolha: o.id })}>
                        {o.rotulo}<small className="mesa42__efeito">{o.sobre} {o.risco > 0 ? `Risco: +${o.risco} em mil.` : o.risco < 0 ? `Risco: ${o.risco} em mil.` : 'Sem risco a mais.'}</small>
                      </BotaoAcao>
                    ))}
                  </div>
                </>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="nota42">{x.degrau === 0 ? 'O treinamento segue: piscina, centrífuga, russo, sobrevivência na selva.' : 'Sem missão escalada neste ano. A escala sai no começo de cada ano.'}</p>
      )}
      <Escada42 degraus={esc.map((n, k) => ({ nome: n, feito: k <= x.degrau, ...(k === x.degrau + 1 ? { falta: faltaParaSubir53(vida, x) } : {}) }))} regras={[]} />
    </section>
  );
}

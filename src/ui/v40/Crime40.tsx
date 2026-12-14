/**
 * VIDA 40 · item 8 — as carreiras do crime, no topo do Submundo: a porta, as carreiras (com o degrau e o nome no meio), os
 * trabalhos do ano (o quê, o quem, o pagamento e o risco ditos antes; o plano), os perigos (o calor, o medo, os inimigos,
 * as dívidas), o código pessoal e a ficha. Nada aqui ensina coisa alguma: o jogo conta o depois.
 */
import { lazy, Suspense, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { BotaoAcao } from '../comum';
import { dinheiro as fmt } from '../../motor/texto';
import { CODIGOS40, carreirasDoLugar40, degrauDe40, palavraDaRep40, palavraDoCalor40, palavraDoMedo40, temPorta40, type Codigo40, type OpCrime40, type Plano40, type Proposta40 } from '../../motor/v40/crime/crime40';
import { ORGANIZACOES_DA_LUTA40, carreira40 } from '../../motor/v40/crime/dados40';
import { Equipamentos40 } from './Equipamentos40';
// VIDA 53 · 7.3: o bicho por dentro, sob demanda.
const Bicho53 = lazy(() => import('../v53/Fase7v53').then(m => ({ default: m.Bicho53 })));

const P = (op: OpCrime40): Acao => ({ tipo: 'personalizar', op });
type Aba = 'carreira' | 'trabalhos' | 'perigos' | 'equipamentos' | 'ficha';
const palavraDoRisco = (r: number) => (r >= 0.5 ? 'muito arriscado' : r >= 0.35 ? 'arriscado' : r >= 0.22 ? 'algum risco' : 'pouco risco');

export function Crime40({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const c = vida.crime40;
  const [aba, setAba] = useState<Aba>('trabalhos');
  if (idade(vida) < 14) return null;
  const porta = temPorta40(vida);
  const ativas = Object.values(c?.carreiras ?? {}).filter(Boolean);
  const possiveis = carreirasDoLugar40(vida).filter(k => !c?.carreiras[k.id]);
  return (
    <section className="crime40" aria-labelledby="crime40-titulo">
      <h3 id="crime40-titulo" className="secao-fio">Carreiras do crime</h3>
      {!porta ? (
        <>
          <p className="nota">Ninguém entra no crime sozinho: é preciso conhecer quem faz. As carreiras aparecem aqui depois que a porta abre (logo abaixo) — e procurar já é um risco.</p>
        </>
      ) : (
        <>
          {c && (
            <p className="crime40__estado">
              <span>Calor: <b>{palavraDoCalor40(c.calor)}</b></span>
              <span>Cabeça: <b>{palavraDoMedo40(c.medo)}</b></span>
              {c.inimigos.length > 0 && <span>Inimigos: <b>{c.inimigos.length}</b></span>}
              {c.dividas.length > 0 && <span>Dívidas: <b>{fmt(c.dividas.reduce((s, d) => s + d.valor, 0))}</b></span>}
            </p>
          )}
          <div className="crime40__abas" role="group" aria-label="Carreiras do crime">
            {(['trabalhos', 'carreira', 'perigos', 'equipamentos', 'ficha'] as Aba[]).map(a => <button key={a} type="button" aria-pressed={aba === a} className={`crime40__aba${aba === a ? ' crime40__aba--atual' : ''}`} onClick={() => setAba(a)}>{a === 'trabalhos' ? 'Trabalhos' : a === 'carreira' ? 'Carreiras' : a === 'perigos' ? 'Perigos e código' : a === 'equipamentos' ? 'Equipamentos' : 'Ficha'}</button>)}
          </div>
          {aba === 'trabalhos' && <Trabalhos vida={vida} agir={agir} />}
          {aba === 'carreira' && (
            <div>
              {/* VIDA 53 · 7.3: o bicho por dentro (as bancas, o resultado, a proteção, a cúpula). */}
              {vida.crime40?.carreiras.bicheiro && <Suspense fallback={null}><Bicho53 vida={vida} agir={agir} /></Suspense>}
              {ativas.length > 0 && (
                <ul className="crime40__lista">
                  {ativas.map(ca => {
                    const k = carreira40(ca!.id)!;
                    return (
                      <li key={ca!.id} className="crime40__cartao">
                        <strong>{k.nome}</strong> · {degrauDe40(ca!)}{ca!.org ? ` · ${ca!.org}` : ''} · {palavraDaRep40(ca!.rep)} · {ca!.trabalhos} trabalhos
                        <p className="nota">{k.perigo} Os degraus: {k.degraus.join(' → ')}.</p>
                        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'parar', carreira: ca!.id })} variante="discreto">Parar com isso</BotaoAcao>
                      </li>
                    );
                  })}
                </ul>
              )}
              {possiveis.length > 0 && <h4 className="crime40__sub">Outros caminhos que existem aqui{anoDe(vida.t) < 1980 ? ', nesta época' : ''}</h4>}
              <ul className="crime40__lista">
                {possiveis.map(k => (
                  <li key={k.id} className="crime40__cartao">
                    <strong>{k.nome}</strong> · começa como {k.degraus[0]}{k.violenta ? ' · violento (a partir dos 18)' : ''}
                    <p className="nota">{k.perigo}</p>
                    {k.id === 'militante'
                      ? ORGANIZACOES_DA_LUTA40.slice(0, 3).map(o => <BotaoAcao key={o} vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'entrar', carreira: k.id, org: o })} variante="secundario">Entrar na {o.split(' (')[0]}</BotaoAcao>)
                      : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'entrar', carreira: k.id })} variante="secundario">Começar</BotaoAcao>}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {aba === 'perigos' && c && (
            <div>
              <h4 className="crime40__sub">Quem quer o seu mal</h4>
              {c.inimigos.length === 0 ? <p className="nota">Ninguém, que você saiba.</p> : <ul className="crime40__lista">{c.inimigos.map(x => <li key={x.pessoaId}>{vida.pessoas[x.pessoaId]?.nome ?? 'Alguém'}: {x.motivo}{x.raiva >= 70 ? ' — não esqueceu' : ''}.</li>)}</ul>}
              <h4 className="crime40__sub">O que você deve</h4>
              {c.dividas.length === 0 ? <p className="nota">Nada.</p> : (
                <ul className="crime40__lista">{c.dividas.map((d, k) => <li key={k}>{fmt(d.valor)} a {d.credor} ({d.motivo}){d.cobrada ? ' — já cobrada' : ''} <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'pagar', divida: k })} variante="secundario">Pagar</BotaoAcao></li>)}</ul>
              )}
              <h4 className="crime40__sub">As suas regras</h4>
              <ul className="crime40__lista">
                {(Object.keys(CODIGOS40) as Codigo40[]).map(r => {
                  const tem = c.codigo.includes(r);
                  return <li key={r}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'codigo', regra: r, ativo: !tem })} variante={tem ? 'secundario' : 'discreto'}>{tem ? '✓ ' : ''}{CODIGOS40[r]}</BotaoAcao></li>;
                })}
              </ul>
            </div>
          )}
          {aba === 'equipamentos' && <Equipamentos40 vida={vida} agir={agir} noCrime titulo="O que se consegue (e o que a lei deixa)" />}
          {aba === 'ficha' && c && (
            <ol className="crime40__ficha">
              {[...c.ficha].reverse().slice(0, 30).map((f, k) => <li key={k} className={f.grave ? 'crime40__grave' : undefined}><span className="crime40__data">{anoDe(f.t)}</span> {f.texto}</li>)}
              {(c.historia ?? []).map((h, k) => <li key={`h${k}`} className="crime40__grave"><span className="crime40__data">{anoDe(h.t)}</span> {h.titulo}: {h.desfecho} <em>{h.real}</em></li>)}
              {c.ficha.length === 0 && <li>Nada ainda.</li>}
            </ol>
          )}
        </>
      )}
    </section>
  );
}

function Trabalhos({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const c = vida.crime40;
  const props = (c?.propostas ?? []).filter(p => c?.carreiras[p.carreira]);
  if (!props.length) return <p className="nota">{Object.keys(c?.carreiras ?? {}).length ? 'Nenhum trabalho de pé agora. O meio chama de novo no ano que vem.' : 'Escolha uma carreira (em Carreiras) para os trabalhos aparecerem.'}</p>;
  return <ul className="crime40__lista">{props.map(p => <Proposta key={p.id} vida={vida} agir={agir} p={p} />)}</ul>;
}

function Proposta({ vida, agir, p }: { vida: Vida; agir: (a: Acao) => boolean; p: Proposta40 }) {
  const [plano, setPlano] = useState<Plano40>('cuidadoso');
  const [confronto, setConfronto] = useState(false);
  const [equipe, setEquipe] = useState(true);
  const k = carreira40(p.carreira)!;
  return (
    <li className={`crime40__cartao${p.grande ? ' crime40__cartao--grande' : ''}`}>
      <strong>{p.nome}</strong>{p.grande ? ' · trabalho grande' : ''}
      <p className="nota">
        {k.nome} · {p.paga ? `paga uns ${fmt(p.paga)}` : 'não é por dinheiro'} · {palavraDoRisco(p.risco)}
        {p.alvo ? ` · alvo: ${p.alvo.nome}${p.alvo.quem ? `, ${p.alvo.quem}` : ''}` : ''}
        {p.detalhe ? ` · ${p.detalhe}` : ''}{p.real ? ' · aconteceu de verdade' : ''}
      </p>
      <div className="grupo-acoes grupo-acoes--linha">
        <label className="campo"><span className="campo__rotulo">Plano</span>
          <select value={plano} onChange={e => setPlano(e.target.value as Plano40)}><option value="cuidadoso">Com cuidado (menos calor, paga um pouco menos)</option><option value="rapido">Rápido (paga mais, deixa mais rastro)</option></select>
        </label>
        {k.violenta && <label className="marcar"><input type="checkbox" checked={confronto} onChange={e => setConfronto(e.target.checked)} /> Aceitar o confronto, se vier</label>}
        <label className="marcar"><input type="checkbox" checked={equipe} onChange={e => setEquipe(e.target.checked)} /> Levar a equipe (divide o dinheiro)</label>
      </div>
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'trabalho', proposta: p.id, plano, confronto, equipe })} variante="secundario">Fazer</BotaoAcao>
        {!p.investigada && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'investigar', proposta: p.id })} variante="discreto">Levantar informação antes</BotaoAcao>}
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'crime40', acao: 'recusar', proposta: p.id })} variante="discreto">Recusar</BotaoAcao>
      </div>
    </li>
  );
}

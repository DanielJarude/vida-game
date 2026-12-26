/** VIDA 71 · a tela de quem investiga: a pasta aberta (os três nomes, as folhas, o que ainda dá para fazer) e o arquivo. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import { anoDe } from '../../motor/tempo';
import { abertas71, eventoInq71, falta71i, mesa71, papel71, pasta71, peso71, porConta71, saiu71, texto71, vezes71, type CasoInq71, type Inquerito71 as Inv, type OpInquerito71 } from '../../motor/v71/inquerito71';
import { JEITOS71 } from '../../motor/v71/dados/delegacia71';
import { inquerito71, type Sus71, type TipoDil71 } from '../../motor/v71/dados/inqueritos71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Bloco71, useNoLugar71 } from './pecas71';
import { RostoG71, type Extras71, type P71 } from './pecasPalco71';
import './oficio71.css';
import './investigar71.css';

type SemO<T> = T extends unknown ? Omit<T, 'o' | 'de'> : never;
const A = (op: SemO<OpInquerito71>): Acao => ({ tipo: 'personalizar', op: { o: 'investigar71', de: 'inq', ...op } } as Acao);
const ONDE: Record<TipoDil71, string> = { rua: 'Na rua', fala: 'Depoimento', papel: 'Papéis', ordem: 'Com ordem do juiz', pericia: 'Perícia: responde no ano que vem' };

export function TelaInquerito71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const i = vida.investigar71?.inq;
  return <Partes67 chave="inquerito71" nivel={3} rotulo="Partes da investigação" padrao="pasta" partes={[
    { id: 'pasta' as const, rotulo: 'O inquérito', oque: 'A pasta aberta e o que falta', conta: i?.ev ? 1 : 0, ver: () => <Mesa vida={vida} agir={agir} /> },
    ...(i && (i.hist.length || i.feitos.length || i.parados.length) ? [{ id: 'arquivo' as const, rotulo: 'O arquivo', oque: 'Os casos de antes e quem ficou', ver: () => <Arquivo vida={vida} i={i} /> }] : []),
    ...extras
  ]} />;
}

function Mesa({ vida, agir }: P71) {
  const i = vida.investigar71?.inq, { agirAqui, texto } = useNoLugar71(agir);
  if (!i) return <Bloco71 titulo="A sua mesa"><p>Um inquérito leva meses: ouvir gente, procurar papel, pedir ordem ao juiz, esperar a perícia. No fim, um nome vai para o Ministério Público.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">Sentar e ver as pastas</BotaoAcao></Bloco71>;
  const e = eventoInq71(vida), m = mesa71(vida);
  return <div className="inq71">
    {e && <Decisoes68 vida={vida} agir={agir} titulo="Aconteceu na delegacia" itens={[{ id: `${e.id}-${i.n}`, titulo: e.titulo, corpo: <p>{e.texto}</p>, opcoes: e.ops.map((o, k) => ({ id: String(k), rotulo: o.rotulo, efeito: o.ef, acao: A({ acao: 'evento', op: k }) })) }]} />}
    {i.ult.length > 0 && <Bloco71 titulo="O que o ano trouxe"><ul className="conclui70">{i.ult.map((x, k) => <li key={k}>{x}</li>)}</ul></Bloco71>}
    {texto && <p className="achou71" role="status">{texto}</p>}
    {i.caso ? <Pasta key={i.caso.id} vida={vida} agir={agirAqui} i={i} c={i.caso} /> : <>
      {i.fora.map(f => <Bloco71 key={f.c.id} titulo={inquerito71(f.c.id)?.nome}><p>O relatório está com {i.mp.g.nome}, do Ministério Público. A resposta vem no ano que vem.</p></Bloco71>)}
      {m.length > 0 && <section><h3>{i.fora.length ? 'Enquanto isso, outra pasta' : 'Qual pasta você abre?'}</h3><div className="pilha71">{m.map(x => <article key={x.id} className="pasta71"><h4>{x.nome}</h4><p>{x.abre}</p>{x.velho && <p><b>Parado desde {x.velho}.</b> Apareceu uma folha nova.</p>}<BotaoAcao vida={vida} agir={agirAqui} acao={A({ acao: 'pegar', id: x.id })}>Abrir esta</BotaoAcao></article>)}</div></section>}
      {!m.length && !i.fora.length && <p className="nota">Nenhuma pasta nova neste ano.</p>}
    </>}
  </div>;
}

function Pasta({ vida, agir, i, c }: P71 & { i: Inv; c: CasoInq71 }) {
  const d = inquerito71(c.id)!, [s, setS] = useState<Sus71>(), fs = pasta71(vida, c), n = vezes71(i), p = peso71(vida, c), falta = falta71i(i), js = JEITOS71.find(j => j.id === i.par.jeito);
  const contatos = i.feitos.map((f, k) => ({ f, k })).filter(x => !x.f.ligou).slice(-2);
  const T = (t: string) => texto71(vida, t, c), livre = !i.parUsou && i.par.conf >= 25;
  return <>
    <article className="pasta71 pasta71--aberta"><h3>{d.nome}</h3><p>{T(d.abre)}</p>
      <h4>Três nomes</h4>
      <div className="nomes71" role="group" aria-label="Os três nomes">{(['a', 'b', 'c'] as const).map(k => <button type="button" key={k} aria-pressed={s === k} onClick={() => setS(s === k ? undefined : k)}><RostoG71 vida={vida} g={c.gente[k]} chave={`${c.id}-${k}`} t={52} /><span><b>{c.gente[k].nome} {c.gente[k].sobrenome}</b><small>{papel71(d.sus[k], c.gente[k])}</small></span></button>)}</div>
      {s ? <div className="fala71"><p>"{d.sus[s][3]}"</p><ListaDeAcoes68 vida={vida} agir={agir} itens={[
        { id: 'chamar', rotulo: `Chamar ${c.gente[s].nome} com a pasta na mesa`, sobre: 'Gasta uma diligência. Quem não fez sai avisando os outros', acao: A({ acao: 'chamar', s }) },
        { id: 'rel', rotulo: `Mandar o relatório com o nome de ${c.gente[s].nome}`, sobre: `${i.mp.g.nome} responde no ano que vem`, acao: A({ acao: 'relatorio', s }) }]} /></div>
        : <p className="nota">Toque num nome para chamar a pessoa ou fechar o relatório.</p>}
      {fs.length > 0 && <><h4>O que há na pasta</h4><ul className="folhas71">{fs.map(f => <li key={f.id} className={f.espera ? 'espera' : undefined}><b>{f.r}</b>{f.texto}</li>)}</ul></>}
      <p className="peso71"><span className="peso71__b" aria-hidden="true">{Array.from({ length: falta }, (_, k) => <i key={k} className={k < p ? 'tem' : undefined} />)}</span>{p >= falta ? `A pasta se sustenta. ${i.mp.g.nome} costuma aceitar com isso, se o nome estiver certo.` : `${i.mp.g.nome} vai querer mais: a pasta tem ${p} de ${falta}. Busca com ordem e perícia valem 2; o resto vale 1.`}{c.suja ? ' E há uma folha que ninguém pode perguntar de onde veio.' : ''}</p>
    </article>
    <section><h3>O próximo passo</h3>
      <p className="ao71"><RostoG71 vida={vida} g={i.par.g} chave={`par-${i.par.t}`} t={44} /><span><b>{n === 0 ? 'Você já usou as suas diligências do ano.' : n === 1 ? 'Você tem mais 1 diligência neste ano.' : `Você tem ${n} diligências neste ano.`}</b><small>{i.par.g.nome} {livre ? `trabalha com você. ${js?.txt}` : i.parUsou ? 'já fez a parte dele neste ano.'.replace('dele', i.par.g.genero === 'feminino' ? 'dela' : 'dele') : 'não está de bem com você e só faz o que está na escala.'}</small></span></p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[...abertas71(vida, c).map(x => ({ id: x.id, rotulo: T(x.r), sobre: `${ONDE[x.tipo]}${porConta71(i, x.tipo) ? `. ${i.par.g.nome} faz sem gastar a sua vez` : ''}${x.vai && vida.t - c.t < 12 ? '. Só neste ano' : ''}`, acao: A({ acao: 'dil', id: x.id }) })),
        ...contatos.map(({ f, k }) => ({ id: `ct${k}`, rotulo: `Ligar para ${f.v.nome}, de "${inquerito71(f.id)?.nome}"`, sobre: 'Não gasta diligência. Só dá para pedir uma vez', acao: A({ acao: 'ligar', k }), ocultarBloqueado: true })),
        { id: 'parar', rotulo: 'Pôr na gaveta', sobre: 'O caso para. Daqui a uns quatro anos, pode voltar', acao: A({ acao: 'parar' }) }]} />
    </section>
  </>;
}

function Arquivo({ vida, i }: { vida: P71['vida']; i: Inv }) {
  return <>
    <Bloco71 titulo="Quem está em volta"><ul className="lista71">
      <li><RostoG71 vida={vida} g={i.par.g} chave={`par-${i.par.t}`} t={48} /><span><b>{i.par.g.nome} {i.par.g.sobrenome}</b><small>{i.par.conf >= 70 ? 'Entraria com você em qualquer lugar' : i.par.conf >= 40 ? 'Trabalha com você' : 'Anda falando pouco com você'}, desde {anoDe(i.par.t)}</small></span></li>
      <li><RostoG71 vida={vida} g={i.chefe} chave="chefe-inq" t={48} /><span><b>{i.chefe.nome} {i.chefe.sobrenome}</b><small>Chefia</small></span></li>
      <li><RostoG71 vida={vida} g={i.mp.g} chave="mp-inq" t={48} /><span><b>{i.mp.g.nome} {i.mp.g.sobrenome}</b><small>Do Ministério Público. {i.mp.fe >= 70 ? 'Aceita as suas pastas com um pouco menos' : i.mp.fe >= 35 ? 'Lê os seus relatórios com atenção' : 'Lê os seus relatórios duas vezes'}</small></span></li></ul></Bloco71>
    {i.feitos.length > 0 && <Bloco71 titulo={i.feitos.length === 1 ? 'Um caso resolvido' : `${i.feitos.length} casos resolvidos`}><ul className="conclui70">{[...i.feitos].reverse().map((f, k) => <li key={k}><b>{inquerito71(f.id)?.nome}, {anoDe(f.t)}.</b> Foi {f.x.nome} {f.x.sobrenome}. {f.v.nome} {f.ligou ? 'já ajudou você uma vez.' : 'atende se você ligar.'}</li>)}</ul></Bloco71>}
    {i.parados.length > 0 && <Bloco71 titulo="Na gaveta"><ul className="conclui70">{i.parados.map(c => <li key={c.id}><b>{inquerito71(c.id)?.nome}</b>, parado desde {anoDe(c.t)}, com {c.feitas.filter(f => saiu71(vida, c, f[0])).length} folhas.</li>)}</ul></Bloco71>}
    {i.hist.length > 0 && <details className="detalhes"><summary>O caderno dos últimos anos</summary><ul className="conclui70">{i.hist.map((h, k) => <li key={k}><b>{anoDe(h.t)}.</b> {h.texto}</li>)}</ul></details>}
  </>;
}

/** VIDA 71 · a tela do perito: a bancada (o material que acaba, os exames, a conclusão), o tribunal e os laudos de antes. */
import type { Acao } from '../../motor/acoes';
import { anoDe } from '../../motor/tempo';
import { chamado71, estragado71, eventoLau71, exames71, fala71, firmeza71, FIRME71, pessoaDoLaudo71, type Bancada71, type LaudoAberto71, type OpLaudo71 } from '../../motor/v71/laudo71';
import { laudo71, RUMOS71, type Rumo71 } from '../../motor/v71/dados/laudos71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Bloco71, useNoLugar71 } from './pecas71';
import { RostoG71, type Extras71, type P71 } from './pecasPalco71';
import './oficio71.css';
import './investigar71.css';

type SemO<T> = T extends unknown ? Omit<T, 'o' | 'de'> : never;
const A = (op: SemO<OpLaudo71>): Acao => ({ tipo: 'personalizar', op: { o: 'investigar71', de: 'lau', ...op } } as Acao);
const minus = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
const porcoes = (n: number) => (n === 1 ? '1 porção' : `${n} porções`);

export function TelaLaudo71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const b = vida.investigar71?.lau;
  return <Partes67 chave="laudo71" nivel={3} rotulo="Partes da perícia" padrao="bancada" partes={[
    { id: 'bancada' as const, rotulo: 'A bancada', oque: 'O laudo aberto e o tribunal', conta: b ? (b.ev ? 1 : 0) + (chamado71(vida) ? 1 : 0) : 0, ver: () => <Mesa vida={vida} agir={agir} /> },
    ...(b ? [{ id: 'laudos' as const, rotulo: 'Laudos e área', oque: 'O que você assinou e a sua especialidade', ver: () => <Antes vida={vida} agir={agir} b={b} /> }] : []),
    ...extras
  ]} />;
}

function Mesa({ vida, agir }: P71) {
  const b = vida.investigar71?.lau, { agirAqui, texto } = useNoLugar71(agir);
  if (!b) return <Bloco71 titulo="A sua bancada"><p>Cada pedido traz uma pergunta e um pouco de material. Você escolhe os exames, escreve o quanto a prova garante e, um dia, explica tudo no tribunal.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">Escolher a bancada</BotaoAcao></Bloco71>;
  const e = eventoLau71(vida), j = chamado71(vida), itens: Decisao68[] = [];
  if (j) { const d = laudo71(j.l.id)!, T = (t: string) => fala71(vida, t, j.l.x);
    itens.push({ id: `juri-${d.id}-${j.t}`, titulo: `No tribunal: ${minus(d.nome)}`, sobre: `Quem pergunta é ${b.adv.nome} ${b.adv.sobrenome}`, corpo: <><div className="ao71"><RostoG71 vida={vida} g={b.adv} chave="adv-lau" t={64} /><p><b>{T(d.tri[0])}</b></p></div><p>{T(d.per)} O seu laudo, de {anoDe(j.t)}, {j.diz === 'duvida' ? 'diz que a prova não garante' : `afirma que ${j.diz === 'sim' ? 'sim' : 'não'}`}. {j.l.resta > 0 ? 'Há material guardado.' : 'O material acabou nos exames.'}</p></>,
      opcoes: [T(d.tri[1]), T(d.tri[2]), T(d.tri[3])].map((r, k) => ({ id: String(k), rotulo: r, efeito: ['Nunca atrapalha', 'Só se sustenta com prova muito firme', 'Bom se a prova for fraca'][k], acao: A({ acao: 'juri', op: k }) })) }); }
  if (e) itens.push({ id: `${e.id}-${b.n}`, titulo: e.titulo, corpo: <p>{e.texto}</p>, opcoes: e.ops.map((o, k) => ({ id: String(k), rotulo: o.rotulo, efeito: o.ef, acao: A({ acao: 'evento', op: k }) })) });
  return <div className="inq71">
    {itens.length > 0 && <Decisoes68 vida={vida} agir={agir} titulo="Esperam por você" itens={itens} />}
    {b.ult.length > 0 && <Bloco71 titulo="O que o ano trouxe"><ul className="conclui70">{b.ult.map((x, k) => <li key={k}>{x}</li>)}</ul></Bloco71>}
    {texto && !b.laudo && <p className="achou71" role="status">{texto}</p>}
    {b.laudo ? itens.length ? <details className="detalhes"><summary>Na bancada: {laudo71(b.laudo.id)!.nome}</summary><Laudo vida={vida} agir={agirAqui} b={b} l={b.laudo} /></details> : <Laudo vida={vida} agir={agirAqui} b={b} l={b.laudo} /> : b.mesa.length > 0 ? <section><h3>Dois pedidos na fila. Qual vem para a bancada?</h3><div className="pilha71">{b.mesa.map(id => { const d = laudo71(id)!, x = pessoaDoLaudo71(vida, id); return <article key={id} className="folha71"><h4>{d.nome}</h4><p>{fala71(vida, d.ped, x)}</p><p className="nota">{RUMOS71[d.rumo].nome}</p><BotaoAcao vida={vida} agir={agirAqui} acao={A({ acao: 'pegar', id })}>Receber {d.mat[0]}</BotaoAcao></article>; })}</div></section> : <p className="nota">A fila está vazia neste ano.</p>}
    {b.juri.some(x => !x.chamou) && <p className="nota">Esperam o dia do tribunal: {b.juri.filter(x => !x.chamou).map(x => minus(laudo71(x.l.id)!.nome)).join(', ')}.</p>}
  </div>;
}

function Laudo({ vida, agir, b, l }: P71 & { b: Bancada71; l: LaudoAberto71 }) {
  const d = laudo71(l.id)!, T = (t: string) => fala71(vida, t, l.x), n = exames71(b), f = firmeza71(l), per = T(d.per);
  const quanto = f >= 5 ? 'Muito firme' : f >= FIRME71 ? 'Firme' : f === 0 ? 'Ainda nada' : 'Fraca para afirmar';
  return <article className="folha71 folha71--aberta">
    <p className="folha71__cab">{d.nome}. Pedido de {b.quem.nome} {b.quem.sobrenome}, {anoDe(l.t)}</p>
    <h3>{per}</h3><p>{T(d.ped)}</p>
    <div className="bandeja71" role="img" aria-label={`Material: ${l.resta} de ${d.mat[1]} porções`}><span>{d.mat[0]}</span><span className="bandeja71__v">{Array.from({ length: d.mat[1] }, (_, k) => <i key={k} className={k < l.resta ? 'tem' : undefined} />)}</span></div>
    <p className="nota">{l.resta === 0 ? 'Não sobrou nada. Se alguém quiser repetir o exame, não vai poder.' : `${l.resta === 1 ? 'Resta 1 porção' : `Restam ${l.resta} porções`}. O que sobrar fica guardado para quem quiser conferir.`}</p>
    {l.feitos.length > 0 && <><h4 id="medidas71">O que os exames mostraram</h4><table className="medidas71" aria-labelledby="medidas71"><tbody>{l.feitos.map(id => { const e = d.ex.find(x => x.id === id)!; return <tr key={id}><th scope="row">{T(e.r)}<small>{['Não prova nada sozinho', 'Prova um pouco', 'Prova muito'][e.f]}</small></th><td>{T(l.sim ? e.sim : e.nao)}</td></tr>; })}</tbody></table></>}
    <h4>{n === 0 ? 'A bancada já está cheia neste ano' : n === 1 ? 'Cabe mais 1 exame neste ano' : `Cabem ${n} exames neste ano`}</h4>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={d.ex.filter(e => !l.feitos.includes(e.id)).map(e => { const o = e.estraga && !l.feitos.includes(e.estraga) && !estragado71(l, e.estraga) ? d.ex.find(x => x.id === e.estraga) : undefined;
      return { id: e.id, rotulo: T(e.r), sobre: `${e.custa ? `Gasta ${porcoes(e.custa)}` : 'Não gasta material'}${o ? `. Depois dele, não dá mais para ${minus(T(o.r))}` : ''}`, acao: A({ acao: 'exame', id: e.id }) }; })} />
    <section className="conclusao71"><h4>A conclusão</h4><p>A prova até aqui: <b>{quanto.toLowerCase()}</b>.{l.feitos.length ? '' : ' Faça ao menos um exame.'}</p>
      {l.feitos.length > 0 && <div className="opcoes68">
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'concluir', diz: 'sim' })}><b>Escrever que sim</b><small>{per}</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'concluir', diz: 'nao' })}><b>Escrever que não</b><small>{per}</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'concluir', diz: 'duvida' })}><b>Escrever que a prova não garante</b><small>{f >= FIRME71 ? 'Vão perguntar por que, com esses exames' : 'Com o que há, é o que se pode dizer'}</small></BotaoAcao></div>}
    </section>
  </article>;
}

function Antes({ vida, agir, b }: P71 & { b: Bancada71 }) {
  return <>
    <Bloco71 titulo="Quem está em volta"><ul className="lista71">
      <li><RostoG71 vida={vida} g={b.par.g} chave={`parlau-${b.par.t}`} t={48} /><span><b>{b.par.g.nome} {b.par.g.sobrenome}</b><small>Divide a bancada desde {anoDe(b.par.t)}. {b.par.conf >= 70 ? 'Confia em você de olhos fechados' : b.par.conf >= 40 ? 'Trabalha bem com você' : 'Anda conferindo o que você faz'}</small></span></li>
      <li><RostoG71 vida={vida} g={b.quem} chave="quem-lau" t={48} /><span><b>{b.quem.nome} {b.quem.sobrenome}</b><small>Da delegacia. Pede tudo para ontem</small></span></li>
      <li><RostoG71 vida={vida} g={b.adv} chave="adv-lau" t={48} /><span><b>{b.adv.nome} {b.adv.sobrenome}</b><small>Advoga. {b.nome >= 70 ? 'Escolhe bem as perguntas quando é você' : b.nome >= 30 ? 'Pergunta de tudo no tribunal' : 'Gosta quando é você que vai depor'}</small></span></li></ul></Bloco71>
    <Bloco71 titulo="A sua área"><p>{b.rumo ? `${RUMOS71[b.rumo].nome}. ${RUMOS71[b.rumo].diz}.` : 'Você ainda recebe de tudo.'} Quem escolhe uma área recebe mais pedidos dela.</p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={(Object.keys(RUMOS71) as Rumo71[]).filter(r => r !== b.rumo).map(r => ({ id: r, rotulo: RUMOS71[r].nome, sobre: RUMOS71[r].diz, acao: A({ acao: 'rumo', r }), ocultarImpossivel: true }))} /></Bloco71>
    {b.feitos.length > 0 && <Bloco71 titulo="No tribunal"><ul className="conclui70">{[...b.feitos].reverse().map((f, k) => <li key={k}><b>{laudo71(f.id)?.nome}, {anoDe(f.t)}.</b> {f.ok === 2 ? 'O laudo ficou de pé.' : f.ok === 1 ? 'Aceito com ressalva.' : 'Mandaram refazer.'}</li>)}</ul></Bloco71>}
    {b.hist.length > 0 && <details className="detalhes"><summary>O caderno dos últimos anos</summary><ul className="conclui70">{b.hist.map((h, k) => <li key={k}><b>{anoDe(h.t)}.</b> {h.texto}</li>)}</ul></details>}
  </>;
}

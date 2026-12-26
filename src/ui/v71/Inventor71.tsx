/** VIDA 71 · a tela: a oficina do inventor. Quem reclama, o desenho, a decisão de agora; a estante e o caderno ao lado. */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { abertas71, custoPecas71, lancadaNoAno71, direitos71, doEstado71, evento71, mercados71, naoServe71, ctx71, ofertas71, PROVAS_ANO71, provas71, provasNoAno71, qualidade71, quemE71, renda71, rendendo71, texto71, un71, type OpInventor71, type Proj71 } from '../../motor/v71/inventor71';
import { invento71, type Invento71 } from '../../motor/v71/dados/inventos71';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Partes67 } from '../v67/Partes67';
import { Diario70, Passos70, Rosto70 } from '../v70/pecasLar70';
import { Prancha71 } from './Prancha71';
import './oficio71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'inventor71', ...op } as OpInventor71 } as Acao);

export function Inventor71({ vida, agir }: P) {
  const e = vida.inventor71, x = e?.proj, n = e?.feitos.length ?? 0;
  return <Partes67 chave="oficina71" nivel={3} rotulo="Partes da oficina" padrao="bancada" partes={[
    { id: 'bancada' as const, rotulo: 'A bancada', ver: () => <><Chegou vida={vida} agir={agir} />{x ? <Projeto vida={vida} agir={agir} x={x} /> : <Problemas vida={vida} agir={agir} />}</> },
    ...(n ? [{ id: 'estante' as const, rotulo: 'A estante', conta: n, ver: () => <Estante vida={vida} /> }] : []),
    ...(e?.log.length ? [{ id: 'caderno' as const, rotulo: 'O caderno', ver: () => <Caderno vida={vida} /> }] : [])
  ]} />;
}

function Chegou({ vida, agir }: P) {
  const l = rendendo71(vida).filter(f => f.ev);
  return l.length ? <Decisoes68 vida={vida} agir={agir} titulo="Chegou sobre a sua invenção" itens={l.map(f => { const v = evento71(vida, f)!; return { id: `${f.id}-${f.ev}`, titulo: v.titulo, sobre: v.sobre, corpo: <p>{v.texto}</p>, opcoes: v.ops.map((o, k) => ({ id: String(k), rotulo: o.rotulo, efeito: o.ef, acao: A({ acao: 'evento', id: f.id, op: k }) })) }; })} /> : null;
}

function Problemas({ vida, agir }: P) {
  const l = ofertas71(vida), saiu = lancadaNoAno71(vida);
  if (saiu) return <p className="vazio">{invento71(saiu.id)?.nome}: saiu da sua bancada neste ano. A casa pediu uma folga, e a próxima ideia fica para o ano que vem.</p>;
  if (!l.length) return <p className="vazio">Hoje nada em casa pede invenção. Um incômodo novo aparece quando a vida muda: um bebê, um bicho, outra casa, outro trabalho.</p>;
  return <>
    <p className="nota">{l.length > 1 ? 'O que incomoda na sua casa hoje. Cabe um projeto por vez.' : 'O que incomoda na sua casa hoje.'}</p>
    <div className="ofertas71">{l.map(o => <section className="bloco71" key={o.inv.id}>
      <h3>{o.prob}</h3>
      <div className="quem71" style={{ margin: 0 }}>{o.quem && <Rosto70 vida={vida} p={o.quem} t={56} />}<p>{o.cena}</p></div>
      <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'comecar', id: o.inv.id })} variante="principal">Inventar um jeito</BotaoAcao></div>
    </section>)}</div>
  </>;
}

function Projeto({ vida, agir, x }: P & { x: Proj71 }) {
  const inv = invento71(x.id); if (!inv) return null;
  const q = quemE71(vida, x.quem);
  const vistas = abertas71(x).filter(p => x.vistos.includes(p.id));
  return <>
    <Passos70 passos={['Protótipo', doEstado71(vida) ? 'Certificado' : 'Proteção', 'Mercado']} atual={x.et - 1} />
    <div className="quem71">{q && <Rosto70 vida={vida} p={q} t={44} />}<p><b>{inv.nome}</b><small>{texto71(vida, inv.prob, x.quem)}, desde {anoDe(x.t)}. Já custou {dinheiroCheio(x.gasto)}.</small></p></div>
    <Prancha71 id={x.id} pec={x.pec} fix={x.fix} vistos={x.vistos} treme={vistas.length ? x.testes : 0} />
    {x.msg && <p className="aviso70" role="status">{x.msg}</p>}
    {x.et === 1 ? <Bancada vida={vida} agir={agir} x={x} inv={inv} /> : x.et === 2 ? <Papel vida={vida} agir={agir} x={x} /> : <Mercado vida={vida} agir={agir} x={x} />}
    <details className="detalhes"><summary>Guardar este projeto</summary><p>O desenho vai para a estante, e esse problema não volta. O que você gastou não volta também.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'gaveta' })} variante="discreto">Pôr na gaveta</BotaoAcao></details>
  </>;
}

function Bancada({ vida, agir, x, inv }: P & { x: Proj71; inv: Invento71 }) {
  const c = ctx71(vida), vistas = abertas71(x).filter(p => x.vistos.includes(p.id)), falta = PROVAS_ANO71 - provasNoAno71(vida);
  const pecas = <section className="bloco71"><h3>As peças</h3>{inv.vagas.map(([t, l], k) => {
    const at = l[x.pec[k]];
    return <fieldset className="vaga71" key={t}><legend>{t}</legend><div>{l.map((p, j) => {
      const m = naoServe71(c, p); if (m?.some) return null;
      if (j === x.pec[k]) return <button type="button" key={p.id} className="botao botao--secundario" aria-pressed="true">{p.n}</button>;
      return <BotaoAcao key={p.id} vida={vida} agir={agir} acao={A({ acao: 'peca', vaga: k, k: j })}>{p.n}{x.montado ? `, ${dinheiroCheio(un71(vida, p.custo))}` : ''}</BotaoAcao>;
    })}</div><small>{at.s}. {x.fix.includes(at.id) ? `Consertado: ${at.cons.charAt(0).toLowerCase()}${at.cons.slice(1)}.` : x.montado ? '' : `Custa ${dinheiroCheio(un71(vida, at.custo))}.`}</small></fieldset>;
  })}{!x.montado && <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'montar' })} variante="principal">Montar o protótipo, {dinheiroCheio(custoPecas71(vida, x))}</BotaoAcao></div>}</section>;
  if (!x.montado) return pecas;
  const testes = <section className="bloco71"><h3>{x.testes ? 'Testar de novo' : 'Testar'}</h3><p className="nota">{falta > 0 ? `${falta === 1 ? 'Cabe mais uma prova' : `Cabem mais ${falta} provas`} neste ano.` : 'As provas deste ano acabaram. No ano que vem tem mais.'}</p>
    {falta > 0 && <ListaDeAcoes68 vida={vida} agir={agir} itens={provas71(vida).map(p => ({ id: p.id, rotulo: p.rotulo, sobre: `${dinheiroCheio(un71(vida, p.custo))}; ${p.ef}`, acao: A({ acao: 'testar', prova: p.id }) }))} />}</section>;
  return <>
    {vistas.length > 0 && <section className="bloco71"><h3>O que a prova mostrou</h3>{vistas.map(p => <div className="falha71" key={p.id}><div><b>{p.n}</b><small>{texto71(vida, p.falha, x.quem)}</small></div><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'consertar', id: p.id })}>{p.cons}, {dinheiroCheio(un71(vida, 5))}</BotaoAcao></div>)}</section>}
    {x.ok ? <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'papel' })} variante="principal">Está pronto: tratar do papel</BotaoAcao></div> : null}
    {testes}{pecas}
    {!x.ok && x.testes > 0 && <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'papel' })}>Ir em frente assim mesmo</BotaoAcao></div>}
  </>;
}

function Papel({ vida, agir, x }: P & { x: Proj71 }) {
  return <section className="bloco71"><h3>{doEstado71(vida) ? 'O papel da invenção' : 'Proteger a ideia'}</h3>
    {!doEstado71(vida) && <p>{x.busca ? 'Você já procurou: o caminho está livre.' : 'Se existir uma parecida, a patente completa é recusada. Procurar antes evita isso.'}</p>}
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[
      ...(!x.busca && !doEstado71(vida) ? [{ id: 'busca', rotulo: 'Procurar se alguém já inventou', sobre: `Custa ${dinheiroCheio(un71(vida, 8))}; evita a recusa`, acao: A({ acao: 'busca' }) }] : []),
      ...direitos71(vida).map(d => ({ id: d.id, rotulo: d.rotulo, sobre: d.custo ? `Custa ${dinheiroCheio(un71(vida, d.custo))}; ${d.ef.charAt(0).toLowerCase()}${d.ef.slice(1)}` : d.ef, acao: A({ acao: 'direito', dir: d.id }) }))
    ]} />
    <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'voltar' })} variante="discreto">Voltar à bancada</BotaoAcao></div>
  </section>;
}

function Mercado({ vida, agir, x }: P & { x: Proj71 }) {
  const q = qualidade71(x);
  return <section className="bloco71"><h3>O que fazer com ela</h3><p>{q > 0.9 ? 'Nas demonstrações, ela não falhou nenhuma vez.' : q > 0.6 ? 'Ela funciona quase sempre. O comprador reparou no "quase".' : 'Na demonstração, ela fez de novo aquilo.'}</p>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={mercados71(vida).map(m => ({ id: m.id, rotulo: m.rotulo, sobre: m.ef, acao: A({ acao: 'mercado', como: m.id }) }))} /></section>;
}

const COMO: Record<string, string> = { venda: 'Vendida', licenca: 'Uma fábrica produz', fabrica: 'Feita em casa', negocio: 'No seu negócio', premio: 'Do Estado', gaveta: 'Na gaveta' };
function Estante({ vida }: { vida: Vida }) {
  return <div className="estante71">{[...vida.inventor71!.feitos].reverse().map((f, k) => {
    const i = invento71(f.id); if (!i) return null;
    return <section className="bloco71" key={k}><Prancha71 id={f.id} pec={f.pec} fix={f.fix} /><b>{i.nome}, {anoDe(f.t)}</b>
      <p>{f.fim ?? `${COMO[f.como]}. No próximo ano, perto de ${dinheiroCheio(renda71(vida, f))}${f.ate ? `; até ${f.ate}` : ''}.`}</p>
      <small>{f.herdado ? `Invenção de ${f.herdado}. ` : ''}{f.total < 0 ? `Custou ${dinheiroCheio(-f.total)} até aqui` : `Deixou ${dinheiroCheio(f.total)} até aqui`}</small></section>;
  })}</div>;
}
const Caderno = ({ vida }: { vida: Vida }) => <Diario70 titulo="Do mais novo ao mais antigo" itens={vida.inventor71!.log} />;

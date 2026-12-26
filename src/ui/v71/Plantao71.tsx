/** VIDA 71 · a tela do plantão: a noite que se conta (a hora, a cena, a escolha), o fio que dura anos e quem ficou. */
import type { Acao } from '../../motor/acoes';
import { anoDe } from '../../motor/tempo';
import { capitulo71f, fala71p, fio71, noite71, type OpPlantao71, type Plantao71 } from '../../motor/v71/plantao71';
import { TRECHOS71, type Oficio71 } from '../../motor/v71/dados/plantoes71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Passos70 } from '../v70/pecasLar70';
import { Bloco71, useNoLugar71 } from './pecas71';
import { RostoG71, type Extras71, type P71 } from './pecasPalco71';
import './oficio71.css';
import './investigar71.css';

type SemO<T> = T extends unknown ? Omit<T, 'o' | 'de'> : never;
const A = (op: SemO<OpPlantao71>): Acao => ({ tipo: 'personalizar', op: { o: 'investigar71', de: 'pla', ...op } } as Acao);
const NOME: Record<Oficio71, [rotulo: string, abre: string]> = {
  prf: ['Na estrada', 'A estrada não fecha. Cada ano tem uma noite que se conta depois, e algumas histórias levam três anos para acabar.'],
  gcm: ['Na praça', 'A cidade conhece você pelo nome. Cada ano tem um chamado que se conta depois, e algumas histórias levam três anos para acabar.'],
  pen: ['Na galeria', 'Lá dentro, o tempo é outro. Cada ano tem um plantão que se conta depois, e algumas histórias levam três anos para acabar.']
};

export function TelaPlantao71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const p = vida.investigar71?.pla, of = p?.of ?? (vida.trabalho.atual?.ocupacaoId === 'policial_rodoviario' ? 'prf' : vida.trabalho.atual?.ocupacaoId === 'guarda_municipal' ? 'gcm' : 'pen');
  return <Partes67 chave="plantao71" nivel={3} rotulo="Partes do plantão" padrao="noite" partes={[
    { id: 'noite' as const, rotulo: NOME[of][0], oque: 'O chamado do ano e a história em andamento', conta: capitulo71f(vida) ? 1 : 0, ver: () => <Noite vida={vida} agir={agir} of={of} /> },
    ...(p && (p.of === 'prf' || p.hist.length > 0) ? [{ id: 'gente' as const, rotulo: 'Quem ficou', oque: 'As histórias que acabaram e a sua dupla', ver: () => <Gente vida={vida} agir={agir} p={p} /> }] : []),
    ...extras
  ]} />;
}

function Noite({ vida, agir, of }: P71 & { of: Oficio71 }) {
  const p = vida.investigar71?.pla, um = useNoLugar71(agir);
  if (!p) return <Bloco71 titulo="A escala"><p>{NOME[of][1]}</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">Ver a escala</BotaoAcao></Bloco71>;
  const n = noite71(vida), c = capitulo71f(vida), f = p.fio, d = f && fio71(f.id);
  return <div className="inq71">
    {p.ult.length > 0 && <Bloco71 titulo="Notícias do ano"><ul className="conclui70">{p.ult.map((x, k) => <li key={k}>{x}</li>)}</ul></Bloco71>}
    {n && <article className={`noite71 noite71--${of}${+n.hora.split('h')[0] >= 6 && +n.hora.split('h')[0] < 18 ? ' noite71--dia' : ''}`} aria-label="O chamado">
      <p className="noite71__hora"><b>{n.hora.replace('h00', 'h')}</b><span>Você e {p.par.g.nome}</span></p>
      <h3>{n.titulo}</h3><p>{n.texto}</p>
      <div aria-live="polite">{n.segue && <p className="noite71__segue">{n.segue}</p>}{n.fim && <p className="noite71__segue noite71__fim">{n.fim}</p>}</div>
      {n.ops.length > 0 && <div className="opcoes68" key={n.segue ? 2 : 1}>{n.ops.map((o, k) => <BotaoAcao key={k} vida={vida} agir={um.agirAqui} acao={A({ acao: 'chamado', op: k })}><b>{o.r}</b>{o.ef && <small>{o.ef}</small>}</BotaoAcao>)}</div>}
    </article>}
    {!n && <p className="nota">Um ano sem uma noite que valha contar.</p>}
    {f && d && <section className="bloco71"><h3>{d.nome}</h3><Passos70 passos={d.caps.map(x => fala71p(vida, x.t, f.g))} atual={f.cap} />
      <div className="ao71">{Object.entries(f.g).slice(0, 1).map(([k, g]) => <RostoG71 key={k} vida={vida} g={g} chave={`fio-${d.id}-${k}`} t={44} />)}<span><b>{f.g.a.nome} {f.g.a.sobrenome}</b><small>{d.gente.a[f.g.a.genero === 'feminino' ? 1 : 0]}{f.g.b ? `. Também: ${f.g.b.nome}, ${d.gente.b[f.g.b.genero === 'feminino' ? 1 : 0]}` : ''}</small></span></div>
      {f.log.length > 0 && <p className="nota">{f.log[f.log.length - 1]}</p>}
      {c ? <><p>{c.s}</p><div className="opcoes68">{c.ops.map((o, k) => <BotaoAcao key={k} vida={vida} agir={agir} acao={A({ acao: 'fio', op: k })}><b>{o.r}</b><small>{o.ef}</small></BotaoAcao>)}</div></> : <p>A história continua no ano que vem.</p>}</section>}
  </div>;
}

function Gente({ vida, agir, p }: P71 & { p: Plantao71 }) {
  return <>
    <Bloco71 titulo="A escala"><ul className="lista71"><li><RostoG71 vida={vida} g={p.par.g} chave={`parpla-${p.par.t}`} t={48} /><span><b>{p.par.g.nome} {p.par.g.sobrenome}</b><small>Sua dupla desde {anoDe(p.par.t)}. {p.par.conf >= 70 ? 'Atende antes de você chamar' : p.par.conf >= 40 ? 'Está sempre por perto' : 'Só fala o que o rádio pede'}</small></span></li>
      <li><RostoG71 vida={vida} g={p.chefe} chave="chefepla" t={48} /><span><b>{p.chefe.nome} {p.chefe.sobrenome}</b><small>Monta a escala</small></span></li></ul></Bloco71>
    {p.of === 'prf' && <Bloco71 titulo="O seu posto"><p>{TRECHOS71.find(t => t.id === p.trecho)?.nome ?? 'Você cobre a folga de todos, e vai para onde mandam'}.</p><ListaDeAcoes68 vida={vida} agir={agir} itens={TRECHOS71.filter(t => t.id !== p.trecho).map(t => ({ id: t.id, rotulo: t.nome, sobre: t.diz, acao: A({ acao: 'trecho', id: t.id }) }))} /></Bloco71>}
    {p.fios.length > 0 && <Bloco71 titulo="Histórias que acabaram"><ul className="lista71">{[...p.fios].reverse().map(f => { const d = fio71(f.id)!; return <li key={`${f.id}-${f.t}`}><RostoG71 vida={vida} g={f.g.a} chave={`fio-${d.id}-a`} t={48} /><span><b>{d.nome}, {anoDe(f.t)}</b><small>{fala71p(vida, f.bom ? d.bom : d.mau, f.g)}</small></span></li>; })}</ul></Bloco71>}
    {p.hist.length > 0 && <details className="detalhes"><summary>O livro de ocorrências</summary><ul className="conclui70">{p.hist.map((h, k) => <li key={k}><b>{anoDe(h.t)}.</b> {h.texto}</li>)}</ul></details>}
  </>;
}

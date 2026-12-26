/** VIDA 71 · a tela da casa dos outros: a fachada com quem mora ali nas janelas, o que o ano pede, o que falta no combinado e as casas de antes. */
import type { Acao } from '../../motor/acoes';
import { anoDe } from '../../motor/tempo';
import { capCasa71, casaDosOutros71, direito71, dizCasa71, falaCasa71, sitCasa71, type LidaCasa71, type OpLidaCasa71 } from '../../motor/v71/lidaCasa71';
import { RECADO71, type OfCasa71 } from '../../motor/v71/dados/casasDosOutros71';
import { lidaDeCasa71 } from '../../motor/sistemas/portas71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Passos70 } from '../v70/pecasLar70';
import { Bloco71, useNoLugar71 } from './pecas71';
import { Botoes71, Caderno71, Noticias71, Situacao71 } from './pecasLida71';
import { RostoG71, type Extras71, type P71 } from './pecasPalco71';

type SemO<T> = T extends unknown ? Omit<T, 'o' | 'de'> : never;
const A = (op: SemO<OpLidaCasa71>): Acao => ({ tipo: 'personalizar', op: { o: 'lida71', de: 'casa', ...op } } as Acao);
const DIZ: Record<OfCasa71, [aba: string, abre: string]> = {
  ido: ['A casa', 'Uma família procura alguém para ficar com quem já não pode ficar sozinho. São uns quatro anos em cada casa.'],
  bab: ['A casa', 'Uma criança precisa de alguém enquanto os pais trabalham. São uns quatro anos em cada casa. Depois, ela cresce.'],
  dom: ['A casa', 'Quem limpa uma casa sabe dela o que as visitas não sabem. São uns quatro anos em cada uma.']
};
const palavra = (x: number, l: [string, string, string, string]) => l[x >= 72 ? 3 : x >= 52 ? 2 : x >= 32 ? 1 : 0];

export function TelaLidaCasa71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const l = vida.lida71?.casa, of = l?.of ?? lidaDeCasa71(vida) ?? 'dom';
  return <Partes67 chave="lidacasa71" nivel={3} rotulo="Partes do trabalho" padrao="casa" partes={[
    { id: 'casa' as const, rotulo: DIZ[of][0], oque: 'Quem mora ali e o que o ano pede', conta: capCasa71(vida) ? 1 : 0, ver: () => <Casa vida={vida} agir={agir} of={of} /> },
    ...(l && l.hist.length > 0 ? [{ id: 'antes' as const, rotulo: l.feitas.length ? 'Casas de antes' : 'O caderno', oque: 'As portas por onde você passou', ver: () => <Antes vida={vida} l={l} /> }] : []),
    ...extras
  ]} />;
}
function Casa({ vida, agir, of }: P71 & { of: OfCasa71 }) {
  const l = vida.lida71?.casa, um = useNoLugar71(agir);
  if (!l) return <Bloco71 titulo="Os endereços"><p>{DIZ[of][1]}</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">Ver os endereços</BotaoAcao></Bloco71>;
  const h = l.casa, d = casaDosOutros71(h?.id), c = capCasa71(vida), s = sitCasa71(vida), f = direito71(h?.falta), fala = (t: string) => falaCasa71(vida, t);
  if (!h || !d) return <div className="lida71"><Noticias71 l={l.ult} />
    <Bloco71 titulo="Dois endereços"><p>Você só pode ir a um.</p><div className="portas71">{l.mesa.map(id => { const x = casaDosOutros71(id)!; return <article key={id} className="porta71" data-cor={cor(id)}><i aria-hidden="true" /><div><h4>{x.nome}</h4><p>{RECADO71[id]}</p>
      <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'escolher', id })} variante="principal">Tocar a campainha</BotaoAcao></div></article>; })}</div></Bloco71></div>;
  return <div className="lida71">
    <Noticias71 l={l.ult} />
    <article className="fachada71" data-cor={cor(h.id)} aria-label={d.nome}><h3>{d.nome}</h3>
      <ul className="janelas71">{Object.entries(h.g).map(([k, g]) => <li key={k}><span><RostoG71 vida={vida} g={g} chave={`casa-${h.id}-${k}-${h.t}`} t={64} /></span><b>{g.nome}</b><small>{papel(d.gente[k][g.genero === 'feminino' ? 1 : 0], g.idade)}, {g.idade} {g.idade === 1 ? 'ano' : 'anos'}</small></li>)}</ul>
      <p>{h.g.d.nome} {palavra(h.c, ['confere tudo o que você faz', 'ainda observa você', 'confia em você', 'deixou uma chave com você'])}. {h.g.a.nome} {palavra(h.p, ['mal olha para você', 'está se acostumando', 'procura você pela casa', 'pergunta a que horas você chega'])}.</p>
    </article>
    <Bloco71 titulo={c ? fala(c.cap.t) : 'Este ano'}><Passos70 passos={d.caps.map((_, k) => `${k + 1}º ano`)} atual={h.cap} />
      <div aria-live="polite">{h.log.length > 0 && <p className={h.feito ? 'fim71' : 'nota'}>{h.log[h.log.length - 1]}</p>}</div>
      {c ? <><p>{fala(c.cap.s)}</p><Botoes71 vida={vida} agir={um.agirAqui} ops={c.cap.ops} fala={fala} diz={e => dizCasa71(vida, e)} acao={k => A({ acao: 'cap', op: k })} /></> : <p>{h.cap >= 4 ? 'No fim do ano, vocês se despedem.' : 'A vida desta casa continua no ano que vem.'}</p>}</Bloco71>
    {s && <Situacao71 vida={vida} agir={um.agirAqui} d={s} fim={l.sit?.fim} fala={fala} diz={e => dizCasa71(vida, e)} acao={k => A({ acao: 'sit', op: k })} />}
    {f && <Bloco71 titulo={`Falta acertar: ${f.nome}`}><p>{fala(f.falta)}</p><div className="opcoes68">{h.cobrou
      ? <BotaoAcao vida={vida} agir={um.agirAqui} acao={A({ acao: 'orientar' })}><b>Procurar quem entende da lei</b><small>O dinheiro vem. A confiança de {h.g.d.nome} cai muito</small></BotaoAcao>
      : <BotaoAcao vida={vida} agir={um.agirAqui} acao={A({ acao: 'cobrar' })}><b>{f.pede}</b><small>Quanto mais {h.g.d.nome} confia em você, maior a chance de um sim</small></BotaoAcao>}</div></Bloco71>}
  </div>;
}
/** O bebê do anúncio cresce. */
const papel = (x: string, i: number) => (x === 'bebê' && i >= 2 ? 'criança' : x);
const cor = (id: string) => [...id].reduce((s, x) => s + x.charCodeAt(0), 0) % 5;
function Antes({ vida, l }: { vida: P71['vida']; l: LidaCasa71 }) {
  return <>{l.feitas.length > 0 && <Bloco71 titulo="Casas em que você trabalhou"><ul className="lista71">{[...l.feitas].reverse().map(f => { const d = casaDosOutros71(f.id)!; return <li key={`${f.id}${f.t}`}><RostoG71 vida={vida} g={f.g.a} chave={`casa-${f.id}-a-0`} t={48} /><span><b>{d.nome}, até {anoDe(f.t)}</b><small>{falaCasa71(vida, f.bom ? d.bom : d.mau, f.g)}</small></span></li>; })}</ul></Bloco71>}
    <Caderno71 nome="O seu caderno" hist={l.hist} aberto /></>;
}

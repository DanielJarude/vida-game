/** VIDA 71 · a tela do prédio dos outros: o painel com dois chamados acesos, quem você conhece ali e o turno. */
import type { Acao } from '../../motor/acoes';
import { anoDe } from '../../motor/tempo';
import { lidaDePredio71 } from '../../motor/sistemas/portas71';
import { chamados71l, conhecido71, dizPredio71, falaPredio71, sitPredio71, type LidaPredio71, type OpLidaPredio71 } from '../../motor/v71/lidaPredio71';
import type { OfPredio71 } from '../../motor/v71/dados/predios71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Bloco71, useNoLugar71 } from './pecas71';
import { Botoes71, Caderno71, Noticias71, Situacao71 } from './pecasLida71';
import { RostoG71, type Extras71, type P71 } from './pecasPalco71';

type SemO<T> = T extends unknown ? Omit<T, 'o' | 'de'> : never;
const A = (op: SemO<OpLidaPredio71>): Acao => ({ tipo: 'personalizar', op: { o: 'lida71', de: 'predio', ...op } } as Acao);
const DIZ: Record<OfPredio71, [aba: string, abre: string, painel: string, gente: string]> = {
  por: ['A portaria', 'Um prédio inteiro passa pela sua mesa, com as chaves, as cartas e as brigas.', 'O interfone', 'Moradores que você conhece'],
  vig: ['A ronda', 'Um centro comercial com vinte e três portas, uma doca e uma escada rolante. De noite, tudo é seu.', 'O rádio', 'Gente que você conhece'],
  lim: ['Os andares', 'Antes de o prédio acordar, você já sabe quem dormiu lá, quem chorou e quem comeu na mesa.', 'O corredor', 'Gente dos andares']
};

export function TelaLidaPredio71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const l = vida.lida71?.predio, of = l?.of ?? lidaDePredio71(vida) ?? 'por';
  return <Partes67 chave="lidapredio71" nivel={3} rotulo="Partes do turno" padrao="turno" partes={[
    { id: 'turno' as const, rotulo: DIZ[of][0], oque: 'Quem chama agora', conta: l && (l.chama ? !l.chama.foi : l.sit && !l.sit.fim) ? 1 : 0, ver: () => <Turno vida={vida} agir={agir} of={of} /> },
    ...(l ? [{ id: 'gente' as const, rotulo: 'Quem você conhece', oque: 'As pessoas dali e o seu turno', ver: () => <Gente vida={vida} agir={agir} l={l} /> }] : []),
    ...extras
  ]} />;
}
function Turno({ vida, agir, of }: P71 & { of: OfPredio71 }) {
  const l = vida.lida71?.predio, um = useNoLugar71(agir);
  if (!l) return <Bloco71 titulo="As chaves"><p>{DIZ[of][1]}</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">Receber as chaves</BotaoAcao></Bloco71>;
  const cs = chamados71l(vida), k = l.chama, s = sitPredio71(vida), foi = k?.foi ? conhecido71(k.foi) : undefined, outro = k?.ids.find(x => x !== k.foi);
  return <div className="lida71">
    <Noticias71 l={l.ult} />
    {k && <section className={`painel71 painel71--${of}`} aria-label={DIZ[of][2]}>
      <h3>{foi ? foi.nome : cs.length > 1 ? 'Dois chamados. Você só chega a um' : 'Um chamado'}</h3>
      <div aria-live="polite">{foi && <><p className="fim71">{k.fim}</p>{k.sem && outro && <p><b>{conhecido71(outro)?.nome}.</b> {k.sem}</p>}</>}</div>
      {!foi && cs.map(x => <article key={x.m.id} className="chamado71"><header><i aria-hidden="true" /><b>{x.d.onde}</b><time>{x.k.h}</time></header>
        <div className="ao71"><RostoG71 vida={vida} g={x.m.g} chave={`predio-${x.m.id}`} t={48} /><span><b>{x.m.g.nome} {x.m.g.sobrenome}</b><small>{x.d.quem[x.m.g.genero === 'feminino' ? 1 : 0]}</small></span></div>
        <p>{falaPredio71(vida, x.k.s, x.m.g)}</p>
        <Botoes71 vida={vida} agir={um.agirAqui} ops={x.k.ops} fala={t => falaPredio71(vida, t, x.m.g)} diz={e => dizPredio71(vida, e, x.m.g)} acao={op => A({ acao: 'atender', id: x.m.id, op })} /></article>)}
    </section>}
    {s && <Situacao71 vida={vida} agir={um.agirAqui} d={s} fim={l.sit?.fim} fala={t => falaPredio71(vida, t)} diz={e => dizPredio71(vida, e)} acao={op => A({ acao: 'sit', op })} />}
    {!k && !s && <p className="nota">Um ano quieto. Acontece, e ninguém agradece.</p>}
  </div>;
}
function Gente({ vida, agir, l }: P71 & { l: LidaPredio71 }) {
  const outro = l.turno === 'noite' ? 'dia' : 'noite';
  return <>
    <Bloco71 titulo={DIZ[l.of][3]}><ul className="lista71">{l.gente.map(m => { const d = conhecido71(m.id)!; return <li key={m.id}><RostoG71 vida={vida} g={m.g} chave={`predio-${m.id}`} t={48} /><span><b>{m.g.nome} {m.g.sobrenome}</b><small>{d.quem[m.g.genero === 'feminino' ? 1 : 0]}. {m.cap === 0 ? 'Vocês se cumprimentam' : m.foi === 0 ? 'Chamou, e você não pôde ir' : m.foi === m.cap ? 'Você atendeu sempre que chamou' : 'Você atendeu uma vez e faltou em outra'}</small></span></li>; })}</ul></Bloco71>
    <Bloco71 titulo={`Turno ${l.turno === 'noite' ? 'da noite' : 'do dia'}`}><p>{l.p.nome} cobre o outro turno. Quem manda é {l.c.nome} {l.c.sobrenome}.</p>
      <div className="opcoes68"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'turno' })}><b>Pedir o turno {outro === 'noite' ? 'da noite' : 'do dia'}</b><small>{outro === 'dia' ? 'Outras pessoas chamam, e o estresse cai' : 'Outras pessoas chamam, e o estresse sobe um pouco'}</small></BotaoAcao></div></Bloco71>
    {l.feitos.length > 0 && <Bloco71 titulo="Quem passou por ali"><ul className="lista71">{[...l.feitos].reverse().slice(0, 6).map(f => { const d = conhecido71(f.id)!; return <li key={`${f.id}${f.t}`}><RostoG71 vida={vida} g={f.g} chave={`predio-${f.id}`} t={48} /><span><b>{d.nome}, {anoDe(f.t)}</b><small>{falaPredio71(vida, f.bom ? d.bom : d.mau, f.g)}</small></span></li>; })}</ul></Bloco71>}
    <Caderno71 nome="O livro de ocorrências" hist={l.hist} />
  </>;
}

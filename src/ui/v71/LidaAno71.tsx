/** VIDA 71 · a tela do ano do mar e da terra: o horizonte com os sinais, o plano da temporada e a parada; para a agronomia, o caderno de campo. */
import type { Acao } from '../../motor/acoes';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { lidaDoAno71 } from '../../motor/sistemas/portas71';
import { emDinheiro71 } from '../../motor/v71/lidaBase71';
import { CUSTO_BARCO71, dizAno71, falaAno71, lavoura71, paradas71, planos71, RUMOS71, sitAno71, type LidaAno71, type OpLidaAno71 } from '../../motor/v71/lidaAno71';
import { SINAIS71, type Lavoura71, type OfAno71 } from '../../motor/v71/dados/anoDaLida71';
import { BotaoAcao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Bloco71, useNoLugar71 } from './pecas71';
import { Caderno71, Noticias71, Situacao71 } from './pecasLida71';
import { RostoG71, type Extras71, type P71 } from './pecasPalco71';

type SemO<T> = T extends unknown ? Omit<T, 'o' | 'de'> : never;
const A = (op: SemO<OpLidaAno71>): Acao => ({ tipo: 'personalizar', op: { o: 'lida71', de: 'ano', ...op } } as Acao);
const DIZ: Record<OfAno71, [aba: string, abre: string, botao: string]> = {
  pes: ['A temporada', 'O mar abre e fecha quando quer. Há meses de rede cheia, meses de proibição e um barco que é de outra pessoa.', 'Ir ao cais'],
  rur: ['A safra', 'A terra é dos outros, e o ano é seu: a colheita, a entressafra e o que se combina na porteira.', 'Ir à porteira'],
  agr: ['O campo', 'Três produtores esperam a sua opinião. A lavoura responde no ano seguinte, sem rodeios.', 'Calçar as botas']
};

export function TelaLidaAno71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const l = vida.lida71?.ano, of = l?.of ?? lidaDoAno71(vida) ?? 'rur';
  return <Partes67 chave="lidaano71" nivel={3} rotulo="Partes do ano" padrao="ano" partes={[
    { id: 'ano' as const, rotulo: DIZ[of][0], oque: of === 'agr' ? 'Quem pediu conselho' : 'O tempo, o plano e a parada', conta: l && (of === 'agr' ? l.lav && l.lav.op === undefined : !l.plano) ? 1 : 0, ver: () => <Ano vida={vida} agir={agir} of={of} /> },
    ...(l ? [{ id: 'gente' as const, rotulo: of === 'agr' ? 'Produtores' : 'O combinado', oque: of === 'agr' ? 'Quem confia em você e o seu caminho' : 'Quem manda e o que é seu', ver: () => <Gente vida={vida} agir={agir} l={l} /> }] : []),
    ...extras
  ]} />;
}
const Horizonte = ({ of }: { of: OfAno71 }) => (
  <svg viewBox="0 0 320 92" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    {of === 'pes' ? <><path className="h1" d="M0 58h320v34H0z" /><path className="h2" d="M0 70q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v22H0z" /><path className="h3" d="M196 60h58l-9 13h-38zM222 58V26l22 30zM218 58V34l-14 22z" /></>
      : <><path className="h1" d="M0 60q60-34 130-10t190-8v50H0z" /><path className="h2" d="M0 72q80-16 160-4t160-4v28H0z" /><path className="h3" d="M14 92l34-20h5l-20 20zM64 92l26-21h5L83 92zM118 92l14-21h5l-4 21zM170 92l1-22h5l12 22zM222 92l-12-22h5l25 22zM276 92l-26-22h5l39 22z" /></>}
  </svg>
);
function Ano({ vida, agir, of }: P71 & { of: OfAno71 }) {
  const l = vida.lida71?.ano, um = useNoLugar71(agir);
  if (!l) return <Bloco71 titulo={DIZ[of][0]}><p>{DIZ[of][1]}</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">{DIZ[of][2]}</BotaoAcao></Bloco71>;
  const s = sitAno71(vida), fala = (t: string) => falaAno71(vida, t);
  return <div className="lida71">
    <Noticias71 l={l.ult} />
    {of === 'agr' ? <Conselho vida={vida} agir={um.agirAqui} l={l} /> : <>
      <article className={`horizonte71 horizonte71--${of}`}><Horizonte of={of} /><div><h3>O que dizem do ano</h3><ul>{l.sinais.map(id => <li key={id}>{fala(SINAIS71.find(x => x.id === id)!.s)}</li>)}</ul><p>Os sinais quase sempre acertam.</p></div></article>
      <Bloco71 titulo={of === 'pes' ? 'A temporada' : 'A colheita'}><div aria-live="polite">{l.plano && <p className="fim71">{l.plano.fim}</p>}</div>
        {!l.plano && <div className="opcoes68">{planos71(of).map(p => <BotaoAcao key={p.id} vida={vida} agir={um.agirAqui} acao={A({ acao: 'plano', id: p.id })}><b>{fala(p.r)}</b><small>{p.sobre}</small></BotaoAcao>)}</div>}</Bloco71>
      {l.plano && <Bloco71 titulo={of === 'pes' ? 'O defeso' : 'A entressafra'}>{!l.parada && <p>{of === 'pes' ? 'É tempo de desova, e a pesca para.' : 'A colheita acabou, e o serviço também.'}</p>}<div aria-live="polite">{l.parada && <p className="fim71">{l.parada.fim}</p>}</div>
        {!l.parada && <div className="opcoes68">{paradas71(vida).map(p => <BotaoAcao key={p.id} vida={vida} agir={um.agirAqui} acao={A({ acao: 'parada', id: p.id })}><b>{p.r}</b><small>{p.sobre}</small></BotaoAcao>)}</div>}</Bloco71>}
    </>}
    {s && <Situacao71 vida={vida} agir={um.agirAqui} d={s} fim={l.sit?.fim} fala={fala} diz={e => dizAno71(vida, e)} acao={op => A({ acao: 'sit', op })} />}
  </div>;
}
function Conselho({ vida, agir, l }: P71 & { l: LidaAno71 }) {
  const k = l.lav, d = lavoura71(k?.id), p = k && l.prods[k.p];
  if (!k || !d || !p) return <p className="nota">Este ano ninguém pediu conselho sobre a lavoura.</p>;
  return <article className="campo71"><h3>{d.nome}</h3>
    <div className="ao71"><RostoG71 vida={vida} g={p.g} chave={`prod-${p.t}-${p.g.nome}`} t={48} /><span><b>{p.g.nome} {p.g.sobrenome}</b><small>{confia(p.conf)}</small></span></div>
    <p>{falaAno71(vida, d.ve, p.g)}</p>
    {k.cavou ? <p className="campo71__cava"><b>De perto:</b> {falaAno71(vida, d.cava, p.g)}</p> : k.op === undefined && <div className="opcoes68"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'cavar' })}><b>Agachar e olhar de perto</b><small>Mostra a causa. O estresse sobe um pouco</small></BotaoAcao></div>}
    <h4>{k.op === undefined ? 'O que você recomenda?' : 'Você recomendou'}</h4>
    {k.op === undefined ? <div className="opcoes68">{d.ops.map((o, op) => <BotaoAcao key={op} vida={vida} agir={agir} acao={A({ acao: 'indicar', op })}><b>{o[0]}</b></BotaoAcao>)}</div> : <p className="fim71">{d.ops[k.op][0]}. A resposta vem com a colheita, no ano que vem.</p>}
  </article>;
}
const confia = (x: number) => (x >= 75 ? 'Faz o que você diz antes de você terminar' : x >= 50 ? 'Confia em você' : x >= 30 ? 'Escuta, com os braços cruzados' : 'Já perguntou a outra pessoa');
function Gente({ vida, agir, l }: P71 & { l: LidaAno71 }) {
  return <>
    {l.of === 'agr' ? <>
      <Bloco71 titulo="Os seus produtores">{l.certos + l.erros > 0 && <p>{l.certos} de {l.certos + l.erros} conselhos deram certo.</p>}<ul className="lista71">{l.prods.map(p => <li key={`${p.t}${p.g.nome}`}><RostoG71 vida={vida} g={p.g} chave={`prod-${p.t}-${p.g.nome}`} t={48} /><span><b>{p.g.nome} {p.g.sobrenome}</b><small>{confia(p.conf)}. Desde {anoDe(p.t)}</small></span></li>)}</ul></Bloco71>
      <Bloco71 titulo={l.rumo ? `O seu caminho: ${RUMOS71[l.rumo][0].toLowerCase()}` : 'O seu caminho'}><p>{l.rumo ? 'Os recados que chegam são quase todos daí.' : 'Você atende de tudo. Escolher um caminho muda os recados que chegam.'}</p>
        <div className="opcoes68">{(Object.keys(RUMOS71) as Lavoura71['rumo'][]).filter(r => r !== l.rumo).map(r => <BotaoAcao key={r} vida={vida} agir={agir} acao={A({ acao: 'rumo', id: r })}><b>{RUMOS71[r][0]}</b><small>{RUMOS71[r][1]}</small></BotaoAcao>)}</div></Bloco71>
    </> : <Bloco71 titulo={l.of === 'pes' ? 'O barco' : 'A terra'}>
      <ul className="lista71"><li><RostoG71 vida={vida} g={l.c} chave={`chefelida-${l.c.nome}`} t={48} /><span><b>{l.c.nome} {l.c.sobrenome}</b><small>{l.of === 'pes' ? (l.firme ? 'Navega com você' : 'Mestre do barco') : l.of === 'rur' ? 'Dá o serviço' : ''}. {l.conf >= 75 ? 'Confia em você de olhos fechados' : l.conf >= 60 ? 'Confia em você' : l.conf >= 30 ? 'Ainda está medindo você' : 'Anda procurando outra pessoa'}</small></span></li></ul>
      {l.firme ? <p>{l.of === 'pes' ? 'O barco é seu. No tempo bom, a sua parte é maior.' : 'O combinado está no papel. O trabalho por dia rende mais.'}</p>
        : <div className="opcoes68"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'firmar' })}><b>{l.of === 'pes' ? `Comprar o barco velho de ${l.c.nome}` : 'Pedir o combinado no papel'}</b><small>{l.of === 'pes' ? `Custa ${dinheiro(emDinheiro71(vida, CUSTO_BARCO71))}. No tempo bom, a sua parte é maior` : 'O trabalho por dia passa a render mais'}</small></BotaoAcao></div>}
    </Bloco71>}
    <Caderno71 nome={l.of === 'pes' ? 'O caderno do mar' : l.of === 'agr' ? 'Os cadernos de campo' : 'O caderno da roça'} hist={l.hist} />
  </>;
}

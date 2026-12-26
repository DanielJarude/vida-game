/** VIDA 71 · a tela de quem vive do fogão e do forno: quem pede, o jogo do ano (o caderno, a fornada, o sábado) e o rumo. */
import { useState } from 'react';
import { cfgForno71, chanceMostrar71, chanceSabado71, encomenda71, fornoDe71, horasDoPao71, horasDoSabado71, nomeReceita71, notaReceita71, pagaEncomenda71, provouReceita71, telaPedido71, type Forno71 as EstadoF, type OpForno71 } from '../../motor/v71/forno71';
import { ofForno71, type OfForno71 } from '../../motor/sistemas/portas71';
import { cozinha71 } from '../../motor/v71/dados/cozinhas71';
import { GOSTO71, HORAS_MADRUGADA71, PAES71, VAGAS_FORNO71 } from '../../motor/v71/dados/pao71';
import { HORAS_NOITE71, HORAS_SABADO71 } from '../../motor/v71/dados/bolo71';
import { dizFio71 } from '../../motor/v71/fio71';
import { anoDe } from '../../motor/tempo';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { acao71, Bloco71, cap71, RostoG71, type Extras71, type P71 } from './pecasPalco71';
import { Gente71, Rumo71 } from './pecasFio71';

const op = (x: OpForno71 extends infer T ? T extends OpForno71 ? Omit<T, 'o'> : never : never) => ({ o: 'forno71', ...x } as OpForno71);
const horas = (n: number) => `${n} ${n === 1 ? 'hora' : 'horas'}`;
const TX: Record<OfForno71, { ano: string; oque: string; gente: string; abre: string; bot: string; x: string }> = {
  fogao: { ano: 'O caderno', oque: 'Os pratos que são seus', gente: 'As receitas de alguém', abre: 'O avental', bot: 'Pôr o avental', x: 'A cozinha é dos outros. O caderno no bolso é seu: o que você criar aqui vai junto para a casa que um dia for sua.' },
  pao: { ano: 'A fornada', oque: 'O que assar nesta madrugada', gente: 'Quem depende do seu pão', abre: 'Duas da manhã', bot: 'Acender a luz da padaria', x: 'A rua dorme, a massa não. Até as nove, três pessoas vão passar na porta querendo coisas diferentes.' },
  bolo: { ano: 'O sábado', oque: 'As encomendas do dia mais cheio', gente: 'As festas de alguém', abre: 'O livro de encomendas', bot: 'Abrir o livro', x: 'Todo mundo faz anos no sábado. O livro tem doze horas e três pedidos.' }
};
export function Forno71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const of = ofForno71(vida), h = fornoDe71(vida);
  if (!of) return null;
  const t = TX[of], cfg = h && cfgForno71(h), J = { fogao: Caderno, pao: Fornada, bolo: Sabado }[of];
  const convite = <Bloco71 t={t.abre}><p>{t.x}</p>{of === 'pao' && !h && vida.forno71?.fermento !== undefined && <p>O seu fermento veio junto, no vidro.</p>}{of === 'fogao' && !!vida.forno71?.caderno.length && <p>O caderno antigo ainda serve.</p>}<BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'comecar' }))}>{t.bot}</BotaoAcao></Bloco71>;
  return <div className="palco71"><Partes67 chave="forno71" rotulo="Partes do trabalho na cozinha" padrao="gente" nivel={3} partes={[
    { id: 'gente' as const, rotulo: 'Quem pede', oque: 'As histórias de agora', conta: h ? h.fios.filter(x => vida.t >= x.tp).length : 0, ver: () => !h ? convite : <Gente71 vida={vida} agir={agir} h={h} cfg={cfg!} titulo={t.gente} op={(i, k) => op({ acao: 'aluno', i, op: k })} /> },
    ...(h ? [
      { id: 'ano' as const, rotulo: t.ano, oque: t.oque, conta: of === 'fogao' ? 0 : h.feito ? 0 : 1, ver: () => <J key={`${anoDe(vida.t)}`} vida={vida} agir={agir} h={h} /> },
      { id: 'rumo' as const, rotulo: 'O rumo', oque: 'Para onde vai o seu trabalho', ver: () => <Rumo71 vida={vida} agir={agir} h={h} cfg={cfg!} op={id => op({ acao: 'rumo', id })}
        porta={of === 'fogao' ? <p className="nota71f">Quem vira chef, ou abre um restaurante, começa com os melhores pratos do caderno no cardápio.</p> : undefined}>
        {h.casa.length > 0 && <Bloco71 t="Quem não troca o seu balcão"><ul className="fiogente71">{h.casa.map(x => <li key={x.id}><RostoG71 vida={vida} g={x.g} chave={`reg-${x.id}`} t={56} desde={x.t} /><div><b>{x.g.nome}</b><small>{x.n === 1 ? `Desde ${anoDe(x.t)}.` : `Já saiu daqui ${x.n} vezes com o que queria.`}</small></div></li>)}</ul></Bloco71>}
        {h.feitos.length > 0 && <Bloco71 t={{ fogao: 'Os seus pratos no cardápio', pao: 'As fornadas', bolo: 'Os sábados' }[of]}><ul className="falas71">{h.feitos.slice(0, 6).map((x, k) => <li key={k}><b>{x.ano}</b>: {x.t}</li>)}</ul></Bloco71>}
      </Rumo71> }
    ] : []),
    ...extras
  ]} /></div>;
}
type T = P71 & { h: EstadoF };

/** As horas que cabem: cada quadrado é uma hora. */
const Horas = ({ usa, tem, noite = 0 }: { usa: number; tem: number; noite?: number }) => <><div className="cabe71" aria-hidden="true">{Array.from({ length: tem + noite }, (_, i) => <i key={i} className={`${i < usa ? 'on' : ''}${i >= tem ? ' noite' : ''}`} />)}</div><p className="nota71f">{usa} de {tem + noite} horas{noite ? ', com a noite' : ''}.</p></>;

function Caderno({ vida, agir, h }: T) {
  const z = cozinha71(h.coz), [b, setB] = useState(0), [j, setJ] = useState(0), [t, setT] = useState(0), u = h.ultima;
  const grupo = (n: string, l: { n: string }[], on: number, por: (k: number) => void) => <fieldset className="regra71"><legend>{n}</legend><div className="fichas71">{l.map((x, k) => <button key={x.n} type="button" aria-pressed={on === k} onClick={() => por(k)}>{cap71(x.n)}</button>)}</div></fieldset>;
  return <>
    <Bloco71 t="Criar um prato">
      {u && <div className="contou71" role="status"><p>"{provouReceita71(h, u)}"</p><footer>Quem provou {nomeReceita71(h, u).toLowerCase()}</footer>{!h.caderno.some(x => x.b === u.b && x.j === u.j && x.t === u.t) && <div className="acoes71f"><BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'guardar' }))}>Pôr no caderno</BotaoAcao></div>}</div>}
      {h.provas > 0 ? <>
        {grupo('O principal', z.bases, b, setB)}{grupo('Com', z.juntos, j, setJ)}{grupo('E um toque de', z.toques, t, setT)}
        <BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'provar', b, j, t }))}>Cozinhar e dar para provar</BotaoAcao>
        <p className="nota71f">{h.provas === 1 ? 'Resta uma prova neste ano.' : `Restam ${h.provas} provas neste ano.`}</p>
      </> : <p>As três provas do ano já foram. A chefia pediu a panela de volta.</p>}
    </Bloco71>
    <Bloco71 t="O seu caderno">
      {h.mostrou && <p role="status">{h.mostrou}</p>}
      {h.caderno.length ? <div className="caderno71">{h.caderno.map((x, k) => <div key={`${x.b}${x.j}${x.t}`}><b>{nomeReceita71(h, x)}</b><small>{x.casa ? `No cardápio desde ${x.casa}.` : notaReceita71(h, x) >= 80 ? 'Quem provou pediu mais.' : notaReceita71(h, x) >= 62 ? 'Quem provou limpou o prato.' : 'Quem provou deixou um pouco.'}</small>
        {!x.casa && <div className="acoes71f">{!h.mostrou && <BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'mostrar', k }))}><b>Mostrar à chefia</b><small>{Math.round(chanceMostrar71(vida, h, x) * 100)}% de chance de entrar no cardápio</small></BotaoAcao>}<BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'riscar', k }))} variante="discreto">Riscar</BotaoAcao></div>}</div>)}</div> : <p>Nenhum prato ainda. Os primeiros costumam ser ruins, e servem para isso.</p>}
    </Bloco71>
  </>;
}
function Fornada({ vida, agir, h }: T) {
  const [on, setOn] = useState<string[]>([]), usa = PAES71.filter(p => on.includes(p.id)).reduce((s, p) => s + horasDoPao71(vida, h, p), 0);
  const gente = <ul className="fiogente71">{h.pedidos.map((x, k) => { const p = telaPedido71(vida, x); return <li key={x.id}><RostoG71 vida={vida} g={x.g} chave={`reg-${x.id}`} t={56} /><div><b>{p.nome}</b><small>{h.feito ? h.feito.linhas[k] : p.texto}</small>{!h.feito && <span className="quer71">Quer {p.quer}.</span>}</div></li>; })}</ul>;
  if (h.feito) return <Bloco71 t={['Um balcão comprido', 'Um cliente feliz', 'Dois sacos cheios', 'Não sobrou farelo'][h.feito.bem]}><Boca quais={h.feito.quais} /><div role="status">{gente}</div></Bloco71>;
  return <Bloco71 t="A fornada desta madrugada">
    <Boca quais={on} />{gente}
    <fieldset className="regra71"><legend>Até {VAGAS_FORNO71} pães, em {HORAS_MADRUGADA71} horas</legend><div className="caderno71">{PAES71.map(p => { const sem = !!p.lento && h.fermento === undefined; return <button key={p.id} type="button" aria-pressed={on.includes(p.id)} disabled={sem || (!on.includes(p.id) && on.length >= VAGAS_FORNO71)} onClick={() => setOn(on.includes(p.id) ? on.filter(y => y !== p.id) : [...on, p.id])}><b>{p.n}</b><small>{horas(horasDoPao71(vida, h, p))}. {sem ? 'Pede um fermento seu.' : `${cap71(p.g.map(g => GOSTO71[g]).join(' e '))}.`}</small></button>; })}</div></fieldset>
    <Horas usa={usa} tem={HORAS_MADRUGADA71} />
    {on.length > 0 && <BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'fornada', quais: on }))}>Pôr no forno</BotaoAcao>}
    {h.fermento === undefined ? <div className="acoes71f"><BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'fermento' }))} variante="discreto">Começar um fermento seu</BotaoAcao></div> : <p className="nota71f">O seu fermento {vida.t - h.fermento >= 12 ? `tem ${Math.floor((vida.t - h.fermento) / 12)} ${vida.t - h.fermento < 24 ? 'ano' : 'anos'}` : 'nasceu neste ano'}{vida.t - h.fermento >= 60 ? '. Já cresce sozinho: o pão rústico leva uma hora a menos.' : ' e come todo dia.'}</p>}
  </Bloco71>;
}
const COR: Record<string, string> = { frances: '#e0a458', forma: '#d99a4e', leite: '#edbf73', rustico: '#a8672f', centeio: '#6b4427', milho: '#e8bd4a', rosca: '#cf8a3c', sonho: '#e6b06a', semente: '#7f5530', dormido: '#b98a55' };
/** A boca do forno, com o que foi escolhido. */
function Boca({ quais }: { quais: string[] }) {
  return <svg className="ofi71" viewBox="0 0 360 130" role="img" aria-label={quais.length ? `No forno: ${quais.map(q => PAES71.find(p => p.id === q)!.n.toLowerCase()).join(', ')}` : 'O forno vazio'}>
    <rect width="360" height="130" rx="8" fill="#8d4a34" /><g stroke="#6f3625" strokeWidth="2">{[26, 52, 78, 104].map(y => <path key={y} d={`M0 ${y}h360`} />)}</g><path d="M50 118V72q0-54 130-54t130 54v46z" fill="#2a1712" /><path d="M66 118q114-34 228 0z" fill="#e8772e" opacity="0.55" />
    {quais.map((q, i) => { const x = 180 + (i - (quais.length - 1) / 2) * 74; return <g key={q}><ellipse cx={x} cy="96" rx="31" ry="17" fill={COR[q]} /><path d={`M${x - 15} 90l8 9M${x - 3} 87l8 10M${x + 9} 87l7 9`} stroke="#5d3316" strokeWidth="2.500" strokeLinecap="round" /></g>; })}
  </svg>;
}
function Sabado({ vida, agir, h }: T) {
  const [on, setOn] = useState<string[]>([]), [noite, setNoite] = useState(false), [cap, setCap] = useState<string>();
  const usa = horasDoSabado71(on, cap), tem = HORAS_SABADO71 + (noite ? HORAS_NOITE71 : 0);
  if (h.feito) return <Bloco71 t={h.feito.bem === h.feito.quais.length ? 'Tudo entregue, tudo de pé' : h.feito.bem ? 'Um sábado de chinelo e correria' : 'Um sábado para esquecer'}><Bolo quais={h.feito.quais} /><ul className="falas71" role="status">{h.feito.linhas.map(x => <li key={x}>{x}</li>)}</ul></Bloco71>;
  return <Bloco71 t="O sábado mais cheio do ano">
    <Bolo quais={on} />
    <div className="caderno71">{h.pedidos.map(x => { const e = encomenda71(x.id); return <button key={x.id} type="button" aria-pressed={on.includes(x.id)} onClick={() => { setOn(on.includes(x.id) ? on.filter(y => y !== x.id) : [...on, x.id]); if (cap === x.id) setCap(undefined); }}><b>{e.t}</b><small>{dizFio71(vida, x, e.x)}</small><span>{horas(e.h)}, {dinheiroCheio(pagaEncomenda71(vida, e))}</span></button>; })}</div>
    {on.length > 0 && <fieldset className="regra71"><legend>Uma delas com capricho dobrado: leva uma hora a mais e não dá errado</legend><div className="fichas71">{on.map(id => <button key={id} type="button" aria-pressed={cap === id} onClick={() => setCap(cap === id ? undefined : id)}>{encomenda71(id).t.split(',')[0]}</button>)}</div></fieldset>}
    <div className="fichas71"><button type="button" aria-pressed={noite} onClick={() => setNoite(!noite)}>Virar a noite: mais {HORAS_NOITE71} horas, e o estresse sobe</button></div>
    <Horas usa={usa} tem={HORAS_SABADO71} noite={noite ? HORAS_NOITE71 : 0} />
    {on.length > 0 && (usa > tem ? <p className="nota71f">Não cabe. Recuse uma{noite ? '' : ' ou vire a noite'}.</p> : <BotaoAcao vida={vida} agir={agir} acao={acao71(op({ acao: 'sabado', quais: on, noite, ...(cap ? { capricho: cap } : {}) }))}><b>Aceitar e ligar a batedeira</b><small>{Math.round(chanceSabado71(vida, usa, noite) * 100)}% de chance em cada uma. A que sair errada paga metade.</small></BotaoAcao>)}
  </Bloco71>;
}
const ANDAR = ['#e79aa8', '#f3ddb3', '#a5c9b6', '#b99ad0'];
/** O bolo do sábado: um andar por encomenda. */
function Bolo({ quais }: { quais: string[] }) {
  return <svg className="ofi71" viewBox="0 0 360 130" role="img" aria-label={quais.length ? `Um andar para cada encomenda: ${quais.map(q => encomenda71(q).t.split(',')[0].toLowerCase()).join(', ')}` : 'O prato do bolo, vazio'}>
    <rect width="360" height="130" rx="8" fill="#f4e9e1" /><ellipse cx="180" cy="116" rx="110" ry="8" fill="#c9b7a8" /><rect x="70" y="106" width="220" height="8" rx="4" fill="#fff" />
    {quais.map((q, i) => { const w = 190 - i * 38, y = 82 - i * 24; return <g key={q}><rect x={180 - w / 2} y={y} width={w} height="24" rx="5" fill={ANDAR[i % 4]} /><path d={`M${180 - w / 2} ${y + 6}${Array.from({ length: 8 }, () => `q${w / 16} 9 ${w / 8} 0`).join('')}`} fill="none" stroke="#fff" strokeWidth="4" /></g>; })}
  </svg>;
}

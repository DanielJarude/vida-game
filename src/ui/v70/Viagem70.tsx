/** VIDA 70 · a tela: a grande viagem. O plano mora aqui até a partida; depois, a estrada, parada por parada, e a volta. */
import { useRef, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { listaNatural } from '../../motor/texto';
import { idadePessoa } from '../../motor/nucleo';
import { casas70, companhia70, cuidadores70, ficar70, impede70, mesDaViagem70, passo70, porParada70, REFORCO70, rotaDe70, rotas70, trabalhos70, verbas70, type Casa70v, type NaEstrada70, type OpViagem70, type Trabalho70v } from '../../motor/v70/viagem70';
import type { Rota70 } from '../../motor/v70/dadosViagem70';
import { preco70 } from '../../motor/v70/efeitos70';
import { nomeDoPais57 } from '../../motor/dados57/destinos57';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Decisoes68 } from '../v68/Decisoes68';
import { AindaNao68, ListaDeAcoes68, type AcaoDaLista68 } from '../v68/Acoes68';
import { acao70, Diario70, Linha70, Passos70, Rosto70 } from './pecasLar70';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const A = (op: object) => acao70({ o: 'viagem70', ...op } as OpViagem70);
const PONTOS = [[40, 62], [155, 32], [270, 92], [385, 40], [500, 78]] as const;
const CAMINHO = 'M40 62C80 24 115 20 155 32S230 92 270 92 345 40 385 40 460 70 500 78';

export function Viagem70({ vida, agir, abrirPessoa }: P) {
  const x = vida.viagem70, a = x?.atual;
  return <>
    {a ? <NaEstrada vida={vida} agir={agir} abrirPessoa={abrirPessoa} a={a} /> : <Planejar key={vida.t} vida={vida} agir={agir} />}
    {!a && (x?.passadas.length ?? 0) > 0 && <section className="diario70"><h3>As viagens que você fez</h3>{[...x!.passadas].reverse().map((p, k) => (
      <details key={k} className="detalhes" open={k === 0}><summary>{p.rota}, até {anoDe(p.t)}</summary>
        <p>{p.fim}</p><ul>{p.diario.slice(0, 6).map((d, j) => <li key={j}>{d}</li>)}</ul>
        <ul className="linhas70">{p.pessoas.map(id => vida.pessoas[id]).filter(q => q && vida.vinculos[q.id]).map(q => <Linha70 key={q.id} vida={vida} p={q} sub={q.ocupacao} abrir={abrirPessoa} />)}</ul>
      </details>))}</section>}
  </>;
}

function Mapa({ r, etapa }: { r: Rota70; etapa: number }) {
  return <>
    <svg className="rota70" viewBox="0 0 540 135" role="img" aria-label={`A rota: ${r.etapas.map(e => e.nome).join(', ')}`}>
      <path className="rota70__linha" d={CAMINHO} />
      {PONTOS.map(([x, y], k) => <g key={k}><circle cx={x} cy={y} r={k === etapa ? 11 : 8} className={k < etapa ? 'rota70--foi' : k === etapa ? 'rota70--aqui' : undefined} /><text x={Math.min(480, Math.max(60, x))} y={y + 32} textAnchor="middle">{r.etapas[k].nome}</text></g>)}
    </svg>
    <ol className="rota70__lista">{r.etapas.map((e, k) => <li key={e.nome} aria-current={k === etapa ? 'step' : undefined}>{e.nome}{k < etapa ? ' (já passou)' : ''}</li>)}</ol>
  </>;
}

function Marcar({ on, ao, titulo, sub, nao, rosto }: { on: boolean; ao: () => void; titulo: string; sub: string; nao?: string; rosto?: React.ReactNode }) {
  return <button type="button" className={`botao ${on ? 'botao--principal' : 'botao--secundario'}`} aria-pressed={on} disabled={!!nao} onClick={ao}><span className="convida70__dentro">{rosto}<span><b>{titulo}</b><small>{nao ?? sub}</small></span></span></button>;
}

const Falta = ({ itens }: { itens: { id: string; rotulo: string; porque: string }[] }) => (
  <AindaNao68 n={itens.length}><ul className="falta68">{itens.map(i => <li key={i.id}><b>{i.rotulo}</b><small className="falta68__motivo">{i.porque}</small></li>)}</ul></AindaNao68>
);

/** VIDA 71: o plano em quatro partes (antes, uma página de sete telas no celular). Nada se perde ao ir e voltar. */
const PARTES = ['A rota', 'Quem vai', 'A casa e o trabalho', 'O dinheiro'];
function Planejar({ vida, agir }: P) {
  const [parte, setParte] = useState(0), topo = useRef<HTMLDivElement>(null);
  const rotas = rotas70(vida), [rota, setRota] = useState(rotas.find(r => !r.nao)?.r.id ?? rotas[0]?.r.id);
  const [quem, setQuem] = useState<string[]>([]), [casa, setCasa] = useState<Casa70v>(), [com, setCom] = useState<string>(), [trab, setTrab] = useState<Trabalho70v>(), [verba, setVerba] = useState('folga');
  const R = rotas.find(r => r.r.id === rota) ?? rotas[0];
  if (!R) return null;
  const impede = impede70(vida, quem), firme = impede.filter(t => !/ir junto ou ficar/.test(t));
  const lede = <p className="lede">Um ano na estrada. O dinheiro é contado, o emprego fica para trás e a casa precisa de alguém.</p>;
  if (firme.length) return <>{lede}<Mapa r={R.r} etapa={-1} /><section><h3>Antes de partir</h3><ul className="diario70">{firme.map(t => <li key={t}>{t}</li>)}</ul></section></>;
  const gente = companhia70(vida), podem = gente.filter(g => !g.nao), casas = casas70(vida, quem), cuida = cuidadores70(vida, quem), trabs = trabalhos70(vida), verbas = verbas70(vida, quem);
  const C = casas.find(c => c.id === casa && !c.nao) ?? casas.find(c => !c.nao), T = trabs.find(t => t.id === trab && !t.nao) ?? trabs.find(t => !t.nao), V = verbas.find(k => k.id === verba)!, dono = cuida.find(p => p.id === com) ?? cuida[0];
  const total = V.valor + R.passagem * (1 + quem.length);
  const vistos: AcaoDaLista68[] = [...new Set(rotas.flatMap(r => (r.visto ? [r.visto] : [])))].map(p => ({ id: p, rotulo: `Pedir o visto: ${nomeDoPais57(p)}`, sobre: 'O pedido pode ser negado. Aprovado, vale por anos', acao: acao70({ o: 'viagem57', acao: 'visto', pais: p } as never) }));
  const ir = (k: number) => { setParte(k); topo.current?.scrollIntoView?.({ block: 'start' }); topo.current?.focus({ preventScroll: true }); };
  const nomes = quem.map(id => vida.pessoas[id]?.nome).filter(Boolean);
  const resumo = [
    { k: 0, rotulo: 'A rota', valor: R.r.nome },
    ...(gente.length ? [{ k: 1, rotulo: 'Quem vai', valor: nomes.length ? `Você e ${listaNatural(nomes)}` : 'Só você' }] : []),
    { k: 2, rotulo: 'A casa', valor: C ? `${C.nome}${C.id === 'deixar' && dono ? `: ${dono.nome}` : ''}` : 'Falta escolher' },
    { k: 2, rotulo: 'O trabalho', valor: T?.nome ?? 'Falta escolher' }
  ];
  return <div ref={topo} tabIndex={-1} className="plano71" role="group" aria-label={`O plano da viagem, parte ${parte + 1} de 4: ${PARTES[parte]}`}>
    {parte === 0 && lede}
    <Passos70 passos={PARTES} atual={parte} />
    {parte === 0 && <><Mapa r={R.r} etapa={-1} />
    <section><h3>A rota</h3>
      <div className="convida70">{rotas.filter(r => !r.nao).map(r => <Marcar key={r.r.id} on={r.r.id === R.r.id} ao={() => setRota(r.r.id)} titulo={r.r.nome} sub={`${r.r.sobre}. De ${r.r.transporte}${r.passagem ? `; passagem de ${dinheiroCheio(r.passagem)} por pessoa` : ''}`} />)}</div>
      <Falta itens={rotas.filter(r => r.nao).map(r => ({ id: r.r.id, rotulo: r.r.nome, porque: r.nao! }))} />
      {vistos.length > 0 && <ListaDeAcoes68 vida={vida} agir={agir} itens={vistos} />}
    </section></>}
    {parte === 1 && (gente.length === 0 ? <section><h3>Quem vai</h3><p>Desta vez, só você.</p></section> : <section><h3>Quem vai</h3>
      {podem.length > 0 ? <div className="convida70">{podem.map(g => <Marcar key={g.p.id} on={quem.includes(g.p.id)} ao={() => setQuem(quem.includes(g.p.id) ? quem.filter(id => id !== g.p.id) : [...quem, g.p.id])} titulo={`${g.p.nome}, ${idadePessoa(vida, g.p)}`} sub={quem.includes(g.p.id) ? 'Vai' : g.sobre} rosto={<Rosto70 vida={vida} p={g.p} t={44} />} />)}</div> : <p>Desta vez, só você.</p>}
      <Falta itens={gente.filter(g => g.nao).map(g => ({ id: g.p.id, rotulo: g.p.nome, porque: g.nao! }))} />
    </section>)}
    {parte === 2 && <><section><h3>A casa</h3>
      <div className="convida70">{casas.filter(c => !c.nao).map(c => <Marcar key={c.id} on={c.id === C?.id} ao={() => setCasa(c.id)} titulo={c.nome} sub={c.sobre} />)}</div>
      {C?.id === 'deixar' && cuida.length > 0 && <><p>Com quem?</p><div className="convida70">{cuida.map(p => <Marcar key={p.id} on={p.id === dono?.id} ao={() => setCom(p.id)} titulo={p.nome} sub={(vida.vinculos[p.id]?.proximidade ?? 0) >= 65 ? 'Vai regar as plantas e abrir as janelas' : 'Vai dar uma olhada de vez em quando'} rosto={<Rosto70 vida={vida} p={p} t={44} />} />)}</div></>}
      <Falta itens={casas.filter(c => c.nao).map(c => ({ id: c.id, rotulo: c.nome, porque: c.nao! }))} />
    </section>
    <section><h3>O trabalho</h3>
      <div className="convida70">{trabs.filter(t => !t.nao).map(t => <Marcar key={t.id} on={t.id === T?.id} ao={() => setTrab(t.id)} titulo={t.nome} sub={t.sobre} />)}</div>
      <Falta itens={trabs.filter(t => t.nao).map(t => ({ id: t.id, rotulo: t.nome, porque: t.nao! }))} />
    </section></>}
    {parte === 3 && <><section><h3>O dinheiro</h3>
      <div className="convida70">{verbas.map(k => <Marcar key={k.id} on={k.id === verba} ao={() => setVerba(k.id)} titulo={`${k.nome}: ${dinheiroCheio(k.valor)}`} sub={k.sobre} />)}</div>
      <p className="nota">Cada parada leva {dinheiroCheio(porParada70(vida, quem))} de comida, cama e combustível. O que sobrar volta para a conta.</p>
    </section>
    <section><h3>O plano</h3><ul className="resumo71">{resumo.map(x => <li key={x.rotulo}><span><small>{x.rotulo}</small><b>{x.valor}</b></span><button type="button" className="link" aria-label={`Mudar: ${x.rotulo.toLowerCase()}`} onClick={() => ir(x.k)}>Mudar</button></li>)}</ul></section></>}
    {(parte === 1 || parte === 3) && impede.map(t => <p key={t} className="aviso70">{t}</p>)}
    <div className="grupo-acoes grupo-acoes--linha">
      {parte > 0 && <button type="button" className="botao botao--discreto" onClick={() => ir(parte - 1)}>Voltar: {PARTES[parte - 1].toLowerCase()}</button>}
      {parte < 3 ? <button type="button" className="botao botao--principal" onClick={() => ir(parte + 1)}>Seguir: {PARTES[parte + 1].toLowerCase()}</button> : <BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'partir', rota: R.r.id, quem, casa: C?.id, comQuem: C?.id === 'deixar' ? dono?.id : undefined, trabalho: T?.id, verba: V.valor })}>{`Partir com ${dinheiroCheio(V.valor)}${total > V.valor ? `, mais ${dinheiroCheio(total - V.valor)} de passagem` : ''}`}</BotaoAcao>}
    </div>
  </div>;
}

function NaEstrada({ vida, agir, a }: P & { a: NaEstrada70 }) {
  const r = rotaDe70(a.rota), p = passo70(vida), junto = a.quem.map(id => vida.pessoas[id]).filter(q => q?.vivo);
  return <>
    <Mapa r={r} etapa={a.chegou ? r.etapas.length : a.etapa} />
    <p className="saldo70"><span>Mês {mesDaViagem70(a)} de 12{a.anos > 1 ? `, ano ${a.anos}` : ''}</span><b>{dinheiroCheio(a.caixa)}</b></p>
    {p && <Decisoes68 vida={vida} agir={agir} itens={[{
      id: p.chave, titulo: p.titulo, sobre: p.imprevisto ? 'Um imprevisto no caminho' : `Parada ${a.etapa + 1} de ${r.etapas.length}`,
      corpo: <><p>{p.texto}</p>{junto.length > 0 && <div className="comodo70__rostos">{junto.map(q => <Rosto70 key={q.id} vida={vida} p={q} t={48} />)}</div>}</>,
      opcoes: p.opcoes.map((o, k) => ({ id: String(k), rotulo: o.rotulo, efeito: o.efeito, acao: A({ acao: p.imprevisto ? 'imprevisto' : 'etapa', opcao: k }) }))
    }]} />}
    {!p && !a.chegou && <p className="aviso70">A última parada ficou para trás. Quando o ano virar, você decide: voltar, ficar ou seguir.</p>}
    {!a.chegou && p && <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'reforco', rotulo: `Mandar buscar ${dinheiroCheio(preco70(vida, REFORCO70))}`, sobre: 'Sai da sua conta e entra no dinheiro da viagem', acao: A({ acao: 'reforco' }) }]} />}
    {a.chegou && <Chegada vida={vida} agir={agir} a={a} />}
    {a.gente.length > 0 && <section><h3>{a.chegou ? 'O que você leva' : 'Quem você conheceu'}</h3><ul className="linhas70">{a.gente.slice(-6).map(g => <Linha70 key={g.p.id} vida={vida} p={g.p} sub={`${g.sobre}.`} />)}</ul></section>}
    <Diario70 itens={a.diario} titulo="O diário da viagem" />
  </>;
}

function Chegada({ vida, agir, a }: P & { a: NaEstrada70 }) {
  const f = ficar70(vida), outras = rotas70(vida).filter(r => r.r.id !== a.rota), par = a.quem.map(id => vida.pessoas[id]).find(q => q?.vivo);
  return <Decisoes68 vida={vida} agir={agir} itens={[{
    id: `fim-${vida.t}`, titulo: 'O ano acabou', sobre: 'Voltar, ficar ou seguir',
    corpo: <p>{par ? `${par.nome} olhou para o mapa e depois para você.` : 'O mapa está aberto na mesa. A próxima dobra ainda não tem marca nenhuma.'} Se ninguém decidir até o ano virar, a viagem termina em casa.</p>,
    opcoes: [
      { id: 'voltar', rotulo: 'Voltar para casa', efeito: `${a.caixa > 0 ? `${dinheiroCheio(a.caixa)} voltam para a conta. ` : ''}${a.vaga ? 'A vaga do trabalho espera.' : 'O trabalho se procura de novo.'}`, acao: A({ acao: 'voltar' }) },
      { id: 'ficar', rotulo: `Ficar por aqui: ${f.nome}`, efeito: f.nao ? 'Mudança de país de verdade, com visto e tudo' : `Mudança de país de verdade, com visto e tudo. Custa ${dinheiroCheio(f.custo)}`, acao: A({ acao: 'ficar' }) },
      ...outras.slice(0, 2).map(r => ({ id: `mais-${r.r.id}`, rotulo: `Mais um ano: ${r.r.nome}`, efeito: `Restam ${dinheiroCheio(a.caixa)}. ${r.r.sobre}${a.vaga ? '. A vaga do trabalho se perde' : ''}`, acao: A({ acao: 'mais', rota: r.r.id }) }))
    ]
  }]} />;
}

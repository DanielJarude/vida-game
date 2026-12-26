/** VIDA 71 · a tela de quem dirige: o filme de agora (um passo por vez), o que há fora do set, e os filmes que ficaram. */
import { useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { idade } from '../../motor/nucleo';
import { dinheiro } from '../../motor/texto';
import { portaCinema71, portasDoOficio71 } from '../../motor/sistemas/portas71';
import {
  bolsas71, casosDiretor71, diaVisto71, dirige71, elencos71, estreias71, historias71, PASSOS71, type Dir71, type Filme71, type FilmeFeito71, type OpDir71
} from '../../motor/v71/diretor71';
import { nomeDoDegrau53, proximoDegrau53 } from '../../motor/v53/arte/obra53';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Linha70, Passos70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, Opcoes71, RostoG71, useTopo71, type Extras71, type P71 } from './pecasPalco71';
import { BotaoAcao } from '../comum';

const op = (x: OpDir71 extends infer T ? T extends OpDir71 ? Omit<T, 'o'> : never : never) => ({ o: 'dir71', ...x } as OpDir71);
const A = (x: Parameters<typeof op>[0]) => acao71(op(x));
type T = P71 & { d: Dir71 | undefined };

export function Diretor71({ vida, agir, abrirPessoa, extras = [] }: P71 & { abrirPessoa?: (id: string) => void; extras?: Extras71 }) {
  if (!portaCinema71(vida)) return null;
  const d = vida.dir71, casos = casosDiretor71(vida), m = d?.filme, pede = m && m.de <= anoDe(vida.t) ? 1 : 0;
  return <div className="palco71">
    <Partes67 chave="dir71" rotulo="Partes da vida de quem dirige" padrao="filme" nivel={3} partes={[
      { id: 'filme' as const, rotulo: 'O filme', oque: 'O passo de agora', conta: pede, ver: () => m ? <Filme vida={vida} agir={agir} m={m} /> : <Comecar vida={vida} agir={agir} d={d} /> },
      { id: 'fora' as const, rotulo: 'Fora do set', oque: 'O que acontece entre um filme e outro', conta: casos.filter(c => !c.feito).length, ver: () => casos.length ? <Decisoes68 vida={vida} agir={agir} titulo="Neste ano" itens={casos.map(c => ({ id: `${c.id}-${anoDe(vida.t)}`, titulo: c.t, corpo: <>{c.x && <p>{c.x}</p>}{c.q && <ul className="linhas70"><Linha70 vida={vida} p={c.q} abrir={abrirPessoa} /></ul>}</>, ...(c.feito ? { feito: c.feito } : {}), opcoes: c.ops.map(o => ({ id: String(o.op), rotulo: o.r, efeito: o.ef, acao: A({ acao: 'caso', id: c.id, op: o.op }) })) }))} /> : <p>O telefone não tocou neste ano.</p> },
      { id: 'filmes' as const, rotulo: 'Os filmes', oque: 'O que você já fez, e o próximo degrau', ver: () => <Filmes vida={vida} d={d} /> },
      ...extras
    ]} />
  </div>;
}

function Comecar({ vida, agir, d }: T) {
  const u = d?.feitos[d.feitos.length - 1], vive = dirige71(vida), portas = portasDoOficio71(vida), abre = portas.some(p => p.ok);
  return <>
    {u && anoDe(vida.t) - u.ano <= 1 && <div className="folha71 papel71"><b>{u.titulo}</b><p>{u.dc}</p><p>{u.dp}</p></div>}
    <Bloco71 t={vive ? 'Qual é o próximo?' : u ? 'Mais um?' : 'O primeiro filme'}>
      {!vive && !u && <p>Dez minutos, uma câmera emprestada e gente que topa. Não precisa de convite.</p>}
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[
        ...(vive ? [{ id: 'longa', rotulo: 'Começar um longa', sobre: 'Dois ou três anos, do roteiro à estreia', acao: A({ acao: 'comecar', tam: 'longa' }) }] : []),
        { id: 'curto', rotulo: 'Fazer um curta', sobre: 'Cabe num ano e no seu bolso', acao: A({ acao: 'comecar', tam: 'curto' }) },
        ...(!vive ? [{ id: 'assistir', rotulo: 'Trabalhar de assistente num set', sobre: 'Paga pouco e ensina o resto', acao: A({ acao: 'assistir' }) }] : [])]} />
    </Bloco71>
    {!vive && idade(vida) >= 18 && <details className="ainda68" open={abre}><summary>Viver de dirigir</summary><ul className="pesou71">{portas.map(p => <li key={p.texto} className={p.ok ? 'sim' : undefined}><i aria-hidden="true">{p.ok ? '✓' : '·'}</i><span>{p.texto}</span></li>)}</ul>
      {abre && <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'oficio' })} variante="principal">Viver disso</BotaoAcao>}{abre && vida.trabalho.atual && <p className="nota">Você deixa o trabalho de agora.</p>}</details>}
  </>;
}

const pct = (n: number) => `${Math.round(n * 100)}%`;
function Filme({ vida, agir, m }: P71 & { m: Filme71 }) {
  const passo = PASSOS71.findIndex(p => p.id === m.passo), topo = useTopo71<HTMLDivElement>(`${m.passo}${m.dias.filter(x => x.op !== undefined).length}${m.mont.filter(x => x.op !== undefined).length}`), espera = m.de > anoDe(vida.t);
  return <div ref={topo}>
    <Passos70 passos={PASSOS71.map(p => p.rotulo)} atual={passo} />
    {m.titulo && <p className="saldo70"><span>"{m.titulo}"</span><b>{m.passo === 'dinheiro' ? `${pct(Math.min(1, m.verba / m.orc))} do dinheiro` : m.verba > 0 ? `${dinheiro(m.verba)} no caixa do filme` : 'Caixa do filme vazio'}</b></p>}
    {m.dito && <p className="fala70" role="status">{m.dito}</p>}
    {espera ? <p>{m.passo === 'filmagem' ? `A filmagem começa em ${m.de}. Até lá, procuram casa, cadeira e caminhão.` : `A estreia é em ${m.de}. O filme está pronto numa prateleira, e você olha para ela.`}</p>
      : m.passo === 'roteiro' ? <Roteiro vida={vida} agir={agir} /> : m.passo === 'dinheiro' ? <Dinheiro vida={vida} agir={agir} m={m} /> : m.passo === 'elenco' ? <Elenco vida={vida} agir={agir} />
      : m.passo === 'estreia' ? <Bloco71 t="Onde ele aparece primeiro?"><Opcoes71 vida={vida} agir={agir} itens={estreias71(vida, m).map(x => ({ id: x.id, r: x.r, ef: x.ef, op: op({ acao: 'estrear', onde: x.id }) }))} /></Bloco71>
      : <Dia vida={vida} agir={agir} m={m} />}
    <details className="ainda68"><summary>Largar este filme</summary><ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'largar', rotulo: 'Largar', sobre: m.meu > 0 ? `Os ${dinheiro(m.meu)} que você pôs não voltam` : 'O que foi feito fica no caderno', acao: A({ acao: 'largar' }) }]} /></details>
  </div>;
}
function Roteiro({ vida, agir }: P71) {
  const l = useMemo(() => historias71(vida), [vida]);
  return <Bloco71 t="Sobre o quê?"><Opcoes71 vida={vida} agir={agir} itens={l.map(x => ({ id: x.h.id, r: x.r, ef: x.s, op: op({ acao: 'roteiro', id: x.h.id }) }))} /></Bloco71>;
}
function Dinheiro({ vida, agir, m }: P71 & { m: Filme71 }) {
  const l = bolsas71(vida), da = m.verba >= m.orc * 0.65;
  return <Bloco71 t={`Custa ${dinheiro(m.orc)}`}><p>{m.verba ? `Já há ${dinheiro(m.verba)}.` : 'Ainda não há nada.'} {da && m.verba < m.orc ? 'Dá para filmar com menos, e o filme sente.' : da ? 'Está pago.' : `Com ${dinheiro(Math.round(m.orc * 0.065) * 10)} já se filma, apertado.`}</p>
    {da && <div className="lh71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'fechar' })} variante="principal">Fechar a conta e escolher o elenco</BotaoAcao></div>}
    {m.verba < m.orc && <ListaDeAcoes68 vida={vida} agir={agir} itens={l.map(x => ({ id: x.b.id, rotulo: x.b.r, sobre: `${x.b.s} ${x.b.bolso ? `Saem ${dinheiro(x.valor)}.` : `${pct(x.chance)} de chance de ${dinheiro(x.valor)}.`}`, acao: A({ acao: 'dinheiro', id: x.b.id }) }))} />}</Bloco71>;
}
function Elenco({ vida, agir }: P71) {
  const l = elencos71(vida);
  return <Bloco71 t="Quem faz o papel principal?"><div className="elenco71">{l.map(x => <div key={x.tipo}>{x.g.pid && vida.pessoas[x.g.pid] ? null : <RostoG71 vida={vida} g={x.g} chave={x.g.cid ?? `el-${x.tipo}-${x.g.nome}`} t={52} />}<BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'elenco', tipo: x.tipo })}><b>{x.r}</b><small>{x.ef}{x.custo > 0 ? `. Custa ${dinheiro(Math.round((vida.dir71!.filme!.orc * x.custo) / 10) * 10)}` : ''}</small></BotaoAcao></div>)}</div></Bloco71>;
}
function Dia({ vida, agir, m }: P71 & { m: Filme71 }) {
  const x = diaVisto71(vida, m), filma = m.passo === 'filmagem', l = filma ? m.dias : m.mont, n = l.filter(y => y.op !== undefined).length + 1;
  return x ? <Bloco71 t={x.t}><p>{x.x}</p><Opcoes71 vida={vida} agir={agir} itens={x.ops.map(o => ({ id: String(o.op), r: o.r, ef: o.ef, op: op({ acao: filma ? 'dia' : 'montar', op: o.op }) }))} /><p className="nota">{filma ? `Dia ${n} de ${m.nd} que contam.` : `Decisão ${n} de ${m.nm} na montagem.`}</p></Bloco71> : null;
}
function Filmes({ vida, d }: { vida: Vida; d: Dir71 | undefined }) {
  const o = vida.obra53?.perfil === 'cinema' ? vida.obra53 : undefined, f: FilmeFeito71[] = [...(d?.feitos ?? [])].reverse(), velhos = (o?.feitos ?? []).filter(x => !f.some(y => y.titulo === x.titulo)), [pg, setPg] = useState(0), prox = o && proximoDegrau53(vida, o), n = Math.ceil(f.length / 3);
  return <>
    {o && <p><b>{nomeDoDegrau53(vida, o)}.</b> {prox ? `O próximo degrau é "${prox.nome.toLowerCase()}". ${prox.falta}` : 'Mais alto que isso, só o próximo filme.'}</p>}
    {!f.length && !velhos.length && <p>Nenhum filme ainda. O primeiro é o que ninguém pede.</p>}
    {f.length > 0 && <ul className="caderno71">{f.slice(pg * 3, pg * 3 + 3).map(x => <li key={`${x.ano}${x.titulo}`} className="feito71"><b>{x.titulo}, {x.ano}</b><small>{x.curto ? 'Curta' : 'Longa'}{x.a ? `, com ${x.a.tipo === 'voce' ? 'você' : x.a.nome} no papel principal` : ''}.{x.curto ? '' : ` Custou ${dinheiro(x.custo)} e deixou ${dinheiro(x.caixa)}.`}{x.premio ? ` Levou ${x.premio}.` : ''}</small><span>{x.dc} {x.dp}</span>{x.pr && <small className="pr71">{x.pr}</small>}</li>)}</ul>}
    {n > 1 && <div className="lh71"><button type="button" className="botao botao--secundario" onClick={() => setPg((pg + 1) % n)}>Mais antigos ({pg + 1} de {n})</button></div>}
    {velhos.length > 0 && <Bloco71 t="Os de antes"><ul className="notas71">{velhos.slice(-4).reverse().map(x => <li key={`${x.ano}${x.titulo}`}><b>{x.titulo}, {x.ano}</b><small>{x.texto}</small></li>)}</ul></Bloco71>}
  </>;
}

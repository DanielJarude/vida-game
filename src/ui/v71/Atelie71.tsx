/** VIDA 71 · a tela de quem vive de cliente com nome: a encomenda (quem pede, o que decidir, como ficou), os clientes e o rumo. */
import { useState } from 'react';
import { anoDe } from '../../motor/tempo';
import { negocioAberto } from '../../motor/sistemas/negocio';
import type { Vida } from '../../motor/tipos';
import type { Gente70 } from '../../motor/v70/dados/molde70';
import {
  aluguel71, cadeiras71, casoAberto71, clienteA71, daCasa71, efeito71, esperaDoEstilo71, estilos71, fala71, idadeDoCliente71, lerAtelie71, naModa71, nomeDoTrabalho71, pagamento71, PASSOS_NO_ANO71, passoAtual71, pessoaDoCliente71, quao71,
  type Atelie71 as EstadoA, type OpAtelie71
} from '../../motor/v71/atelie71';
import { encomendaA71, oficioDeId71, TEM_CADEIRA71 } from '../../motor/v71/dados/atelie71';
import type { Cliente71, Oficio71 } from '../../motor/v71/dados/atelieTipos71';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Diario70, Medida70, Passos70, Rosto70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, Opcoes71, RostoG71, useTopo71, type Extras71, type P71 } from './pecasPalco71';

const op = (x: OpAtelie71 extends infer T ? T extends OpAtelie71 ? Omit<T, 'o'> : never : never) => ({ o: 'atelie71', ...x } as OpAtelie71);
const A = (x: Parameters<typeof op>[0]) => acao71(op(x));
type T = P71 & { a: EstadoA; of: Oficio71 };

const Gente = ({ vida, g, t, desde }: { vida: Vida; g: Gente70; t: number; desde?: number }) => <RostoG71 vida={vida} g={g} chave={`at-${g.nome}-${g.sobrenome}`} t={t} desde={desde} />;
function RostoC({ vida, c, t }: { vida: Vida; c: Cliente71; t: number }) {
  const p = pessoaDoCliente71(vida, c);
  return p ? <Rosto70 vida={vida} p={p} t={t} /> : <Gente vida={vida} g={c.g} t={t} desde={c.t} />;
}

export function Atelie71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const a = lerAtelie71(vida), of = a && oficioDeId71(a.of);
  if (!a || !of) return null;
  const p = { vida, agir, a, of }, espera = (a.obra && a.andou < PASSOS_NO_ANO71 ? 1 : 0) + (a.caso && !a.caso.texto ? 1 : 0);
  return <div className="palco71">
    <Partes67 chave="atelie71" rotulo="Partes do ofício" padrao="trabalho" nivel={3} partes={[
      { id: 'trabalho' as const, rotulo: 'Encomendas', oque: 'O que está na mesa e quem espera', conta: espera, ver: () => <Mesa {...p} /> },
      { id: 'clientes' as const, rotulo: 'Clientes', oque: 'Quem volta e o que já levou', ver: () => <Clientes {...p} /> },
      { id: 'rumo' as const, rotulo: 'O rumo', oque: 'O estilo e o lugar de trabalho', ver: () => <Rumo {...p} /> },
      ...extras
    ]} />
  </div>;
}

const COMO = ['Ficou ótimo', 'Ficou bom', 'Não ficou'];
function Mesa({ vida, agir, a, of }: T) {
  const w = a.obra, passo = passoAtual71(a), topo = useTopo71<HTMLDivElement>(`${w?.id ?? ''}${w?.passo ?? ''}${a.n}`), c = clienteA71(a, w?.c), e = w && encomendaA71(of, w.id), fim = a.fim, cf = clienteA71(a, fim?.c);
  return <div ref={topo}>
    {a.aviso && <p className="aviso70">{a.aviso}</p>}
    {w && e && c && <section className="bl71" aria-label="A encomenda na mesa">
      <div className="cena70"><RostoC vida={vida} c={c} t={72} />{w.b && <Gente vida={vida} g={w.b} t={56} />}<div><h3>{nomeDoTrabalho71(vida, a, w)}</h3><p>{c.g.nome}{w.b ? ` e ${w.b.nome}` : ''}</p></div></div>
      <Passos70 passos={e.passos.map(x => fala71(vida, a, w, x.t))} atual={w.passo} />
      {w.ult && <p className="fala70" aria-live="polite">{w.ult}</p>}
      {passo && (a.andou >= PASSOS_NO_ANO71 ? <p className="nota">O próximo passo fica para o ano que vem: {fala71(vida, a, w, passo.t).toLowerCase()}.</p>
        : <><p>{fala71(vida, a, w, passo.x)}</p><Opcoes71 vida={vida} agir={agir} itens={passo.ops.map((x, i) => ({ id: `${w.passo}${i}`, r: fala71(vida, a, w, x.r), ef: efeito71(vida, a, w, x), op: op({ acao: 'passo', op: i }) }))} /></>)}
    </section>}
    {fim && cf && <section className="bl71" aria-label="O último trabalho" aria-live="polite">
      <div className="cena70"><RostoC vida={vida} c={cf} t={72} /><div><h3>{COMO[quao71(fim.nota)]}: {nomeDoTrabalho71(vida, a, fim)}</h3><p>{fala71(vida, a, fim, encomendaA71(of, fim.id)?.fim[quao71(fim.nota)] ?? '')}</p></div></div>
      <Medida70 valor={fim.nota} rotulo="Como ficou" /><p className="nota">{cf.g.nome} pagou {dinheiroCheio(fim.ganho)}.</p>
    </section>}
    <Caso vida={vida} agir={agir} a={a} of={of} />
    {!w && <Pedidos vida={vida} agir={agir} a={a} of={of} />}
    {w && a.pedidos.length > 0 && <p className="nota">Na fila: {a.pedidos.map(p => clienteA71(a, p.c)?.g.nome).filter(Boolean).join(' e ')}.</p>}
  </div>;
}

function Caso({ vida, agir, a }: T) {
  const k = a.caso, x = casoAberto71(a);
  if (!k || !x) return null;
  const c = clienteA71(a, k.c), quem = a.cadeira && k.id.startsWith('cad_') && k.c === undefined ? a.cadeira.dono : undefined;
  return <section className="bl71" aria-label="O que aconteceu este ano">
    <div className="cena70">{c && <RostoC vida={vida} c={c} t={64} />}{k.b && <Gente vida={vida} g={k.b} t={52} desde={k.t} />}{quem && <Gente vida={vida} g={quem} t={64} desde={a.cadeira!.desde} />}
      <div><h3>{fala71(vida, a, k, x.t)}</h3><p>{fala71(vida, a, k, x.x)}</p></div></div>
    {k.texto ? <p className="fala70" aria-live="polite">{k.texto}</p> : <Opcoes71 vida={vida} agir={agir} itens={x.ops.map((y, i) => ({ id: `${k.id}${i}`, r: fala71(vida, a, k, y.r), ef: efeito71(vida, a, k, y), op: op({ acao: 'caso', op: i }) }))} />}
  </section>;
}

function Pedidos({ vida, agir, a, of }: T) {
  if (!a.pedidos.length) return <p className="nota">Ninguém à porta agora. No ano que vem aparece gente.</p>;
  return <section aria-label="Quem espera"><h3>{of.chamada}</h3><div className="duas71">
    {a.pedidos.map(p => { const c = clienteA71(a, p.c)!, e = encomendaA71(of, p.id)!, por = clienteA71(a, c.por), da = pessoaDoCliente71(vida, c); return <section key={p.id} className="bl71 pedido71">
      <div className="cena70"><RostoC vida={vida} c={c} t={60} /><div><h4>{nomeDoTrabalho71(vida, a, p)}</h4><small>{c.g.nome}, {idadeDoCliente71(vida, c)} anos{c.n ? '. Já é cliente' : por && !da ? `. Veio por ${por.g.nome}` : ''}</small></div></div>
      <p>{fala71(vida, a, p, e.x)}</p>
      <div className="opcoes68"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'aceitar', id: p.id })}><b>Aceitar</b><small>Paga {dinheiroCheio(pagamento71(vida, e))}, na entrega{daCasa71(vida.trabalho.atual!.ocupacaoId) ? '. A casa fica com a parte dela' : ''}</small></BotaoAcao></div>
    </section>; })}
  </div></section>;
}

const laco = (n: number) => (n >= 80 ? 'Não troca você por ninguém' : n >= 60 ? 'Cliente de verdade' : n >= 40 ? 'Voltaria' : 'Dificilmente volta');
function Clientes({ vida, a, of }: T) {
  const [todos, setTodos] = useState(false), l = a.clientes.filter(c => c.n > 0).sort((x, y) => y.laco - x.laco), vis = todos ? l : l.slice(0, 5);
  if (!l.length) return <p className="nota">Quem levar uma encomenda sua aparece aqui, e pode voltar anos depois.</p>;
  return <>
    <ul className="linhas70">{vis.map(c => { const f = [...a.feitos].reverse().find(x => x.c === c.k), por = clienteA71(a, c.por); return <li key={c.k} className="linha70"><div className="linha70__a"><RostoC vida={vida} c={c} t={48} /><span className="linha70__t"><b>{c.g.nome} {c.g.sobrenome}</b><small>{f ? `${nomeDoTrabalho71(vida, a, f)}, ${anoDe(f.t)}. ` : ''}{por ? `Veio por ${por.g.nome}. ` : ''}{laco(c.laco)}.</small><Medida70 valor={c.laco} rotulo={`O laço com ${c.g.nome}`} /></span></div></li>; })}</ul>
    {l.length > 5 && <button type="button" className="botao botao--secundario" aria-expanded={todos} onClick={() => setTodos(x => !x)}>{todos ? 'Mostrar menos' : `Ver todos (${l.length})`}</button>}
    <Diario70 titulo="Trabalhos entregues" itens={[...a.feitos].reverse().map(f => ({ t: f.t, texto: `${nomeDoTrabalho71(vida, a, f)}. ${COMO[quao71(f.nota)]}.` }))} />
    {of.id === 'costureiro' && a.feitos.length > 0 && <p className="nota">{a.feitos.length === 1 ? 'Uma roupa sua anda pela cidade.' : `${a.feitos.length} roupas suas andam pela cidade.`}</p>}
  </>;
}

function Rumo({ vida, agir, a, of }: T) {
  const ests = estilos71(vida, a), atual = ests.find(s => s.id === a.est), oc = vida.trabalho.atual!.ocupacaoId, moda = naModa71(a), espera = esperaDoEstilo71(vida, a);
  return <>
    <Bloco71 t={of.rumo}>
      <p>{atual ? <><b>{atual.nome}</b>, desde {anoDe(a.tEst!)}. {atual.quem}</> : 'Você ainda faz de tudo. Escolher um estilo muda quem bate à porta, e a mão melhora com os anos.'}</p>
      {espera ? <p className="nota">Dá para mudar a partir de {espera}: {ests.filter(s => s.id !== a.est).map(s => s.nome.toLowerCase()).join(', ')}.</p> : <Opcoes71 vida={vida} agir={agir} itens={ests.filter(s => s.id !== a.est).map(s => ({ id: s.id, r: s.nome, ef: s.quem, op: op({ acao: 'estilo', id: s.id }) }))} />}
    </Bloco71>
    {of.id === 'costureiro' && <Bloco71 t="Até a sua marca"><ul className="escada71">
      {([['Quatro roupas bem-feitas', 'Depois delas, dá para escolher a sua marca.', a.feitos.filter(f => quao71(f.nota) < 2).length >= 4], ['Doze peças suas', 'A primeira arara com o seu nome.', moda >= 1], ['A segunda coleção', 'Trinta peças, e gente para costurar com você.', moda >= 2], ['O desfile', 'Onze minutos, quatrocentas cadeiras.', moda >= 3]] as const).map(([t, s, ok]) => <li key={t} className={ok ? 'feito' : undefined}><b>{t}{ok && <span className="sr-only"> (feito)</span>}</b><small>{s}</small></li>)}
    </ul>{moda > 0 && <p className="nota">O seu preço subiu {moda * 8}% com isso.</p>}</Bloco71>}
    {TEM_CADEIRA71.has(of.id) && !daCasa71(oc) && <Cadeira vida={vida} agir={agir} a={a} of={of} />}
    {daCasa71(oc) && <Bloco71 t="Sair por conta própria"><p>Aqui, parte do que você faz fica com a casa. Quem gosta do seu trabalho iria com você.</p><div className="opcoes68"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'por_conta' })}><b>Trabalhar por conta</b><small>Sem salário fixo: a renda passa a vir da freguesia</small></BotaoAcao></div></Bloco71>}
  </>;
}

function Cadeira({ vida, agir, a, of }: T) {
  const d = a.cadeira, fieis = a.clientes.filter(c => c.laco >= 60 && c.n > 0).length;
  const oferta = (modo: 'fixo' | 'parte') => (modo === 'fixo' ? `Custa ${dinheiroCheio(aluguel71(vida))} por mês, e o que entrar é seu. Rua cheia: o preço sobe um pouco` : `Sem conta fixa: uma parte de cada trabalho fica com ${of.id === 'barbeiro' ? 'a casa' : 'o salão'}`);
  return <Bloco71 t={d ? `A cadeira ${of.id === 'barbeiro' ? 'na barbearia' : 'no salão'} de ${d.dono.nome}` : 'Alugar uma cadeira'}>
    {d ? <><div className="dica71" style={{ margin: '0 0 12px' }}><Gente vida={vida} g={d.dono} t={52} desde={d.desde} /><p style={{ margin: 0 }}>Desde {anoDe(d.desde)}. <small>{oferta(d.modo)}.</small></p></div>
      <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'sair_cadeira' })} variante="discreto">Devolver a chave</BotaoAcao></>
      : <><p>Você atende em casa. Numa cadeira alugada, passa gente na porta: a freguesia cresce todo ano.</p>
        <Opcoes71 vida={vida} agir={agir} itens={cadeiras71(vida).map((x, i) => ({ id: String(i), r: `Com ${x.dono.nome} ${x.dono.sobrenome}`, ef: oferta(x.modo), op: op({ acao: 'cadeira', i }) }))} /></>}
    <p className="nota">{negocioAberto(vida) ? 'O seu negócio já está aberto.' : `O seu próprio salão começa em Procurar trabalho, Negócio próprio.${fieis > 0 ? ` ${fieis === 1 ? 'Uma pessoa iria' : `${fieis} pessoas iriam`} com você.` : ''}`}</p>
  </Bloco71>;
}

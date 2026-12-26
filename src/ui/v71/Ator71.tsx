/** VIDA 71 · a tela de quem atua: em cena (o papel, de onde ele vem, a cena de hoje), os convites, a vida fora dela e a carreira. */
import { useMemo, useState } from 'react';
import type { ContratoAV } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { idade } from '../../motor/nucleo';
import { dinheiro, contrair } from '../../motor/texto';
import {
  casosAtor71, cena71, colegaDe71, contratoDe, dizerCena71, escrito71, grudou71, idadeDoColega71, opcoesDaCena71, preparos71, rotuloDoTipo71, viveDaCena71, type Ator71 as EstadoA, type EmCena71, type OpAtor71
} from '../../motor/v71/ator71';
import { premioGrande71 } from '../../motor/sistemas/producoes';
import { JEITOS71 } from '../../motor/v71/dados/cenasAtor71';
import { ASSINAR71 } from '../../motor/v71/dados/casosMirim71';
import { MIRIM71 } from '../../motor/v71/dados/estreias71';
import { art42De, artistaAtivo42, escadaDaArte42, escolhasDaData42 } from '../../motor/v42/arte/arte42';
import { MES42 } from '../../motor/v42/comum42';
import { contaDoContrato, impactoDoContrato, NOME_DO_TIPO } from '../../motor/sistemas/audiovisual';
import { BotaoAcao } from '../comum';
import { Mesa42, P42 } from '../v42/Comum42';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Diario70, Linha70, Medida70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, cap71, Opcoes71, RostoG71, useTopo71, type Extras71, type P71 } from './pecasPalco71';
import { DinheiroDaCena71 } from './DinheiroDaCena71';

const op = (x: OpAtor71 extends infer T ? T extends OpAtor71 ? Omit<T, 'o'> : never : never) => ({ o: 'ator71', ...x } as OpAtor71);
const A = (x: Parameters<typeof op>[0]) => acao71(op(x));
const Q = (oque: string, valor?: string) => ({ tipo: 'perseguir', oque, ...(valor ? { valor } : {}) }) as never;
const NIVEL = ['não aconteceu', 'morna', 'boa', 'grande'];
type T = P71 & { a: EstadoA | undefined };

export function Ator71({ vida, agir, abrirPessoa, extras = [] }: P71 & { abrirPessoa?: (id: string) => void; extras?: Extras71 }) {
  const a = vida.ator71, vive = viveDaCena71(vida), prop = (vida.caminhos.audiovisual?.contratos ?? []).filter(c => c.status === 'proposta'), casos = casosAtor71(vida);
  const mesa = vive ? (vida.c42?.mesa ?? []).filter(s => s.area === 'arte').length : 0;
  const x = vive && artistaAtivo42(vida)?.ling === 'cena' ? art42De(vida) : undefined, testes = x?.datas.filter(d => !d.feito).length ?? 0, falta = (a?.em ?? []).filter(e => !e.prep || e.cenas.some(c => c.op === undefined)).length;
  const comeca = falta || !(prop.length || testes) ? 'cena' : 'convites';
  return <div className="palco71">
    <Partes67 chave="ator71" rotulo="Partes da vida de quem atua" padrao={comeca} nivel={3} partes={[
      { id: 'cena' as const, rotulo: 'Em cena', oque: 'O papel de agora e a cena de hoje', conta: falta, ver: () => <EmCena vida={vida} agir={agir} a={a} /> },
      { id: 'convites' as const, rotulo: 'Convites', oque: 'Os testes do ano e o que está na mesa', conta: prop.length + testes, ver: () => <Convites vida={vida} agir={agir} prop={prop} /> },
      { id: 'fora' as const, rotulo: 'Fora de cena', oque: 'O que o ofício faz com o resto', conta: casos.filter(c => !c.feito).length + mesa, ver: () => <Fora vida={vida} agir={agir} a={a} abrirPessoa={abrirPessoa} /> },
      { id: 'carreira' as const, rotulo: 'Carreira', oque: 'Os papéis feitos, a crítica, o dinheiro', ver: () => <Carreira vida={vida} a={a} /> },
      ...extras
    ]} />
  </div>;
}

function EmCena({ vida, agir, a }: T) {
  const [qual, setQual] = useState<string | null>(null), l = a?.em ?? [], em = l.find(e => e.cid === qual) ?? l.find(e => !e.prep || e.cenas.some(c => c.op === undefined)) ?? l[0], m = a?.mirim, mx = m && (!m.texto || m.assina || !em) ? MIRIM71.find(x => x.id === m.id) : undefined;
  return <>
    {mx && <Bloco71 t={mx.t}><p>{mx.x}</p>{m!.texto ? <><p className="fala70" role="status">{m!.texto}</p>{m!.assina && <Opcoes71 vida={vida} agir={agir} itens={ASSINAR71.map((o, k) => ({ id: String(k), r: o.r, ef: o.ef, op: op({ acao: 'assinar', op: k }) }))} />}</> : <Opcoes71 vida={vida} agir={agir} itens={mx.ops.map((o, k) => ({ id: String(k), r: o.r, ef: o.ef, op: op({ acao: 'mirim', op: k }) }))} />}</Bloco71>}
    {l.length > 1 && <div className="fichas71" role="group" aria-label="Os trabalhos em curso">{l.map(e => <button type="button" key={e.cid} aria-pressed={e === em} onClick={() => setQual(e.cid)}>{contratoDe(vida, e)?.titulo}</button>)}</div>}
    {em ? <Papel key={em.cid} vida={vida} agir={agir} em={em} /> : !mx && <p>{viveDaCena71(vida) ? 'Nenhum papel agora. Os testes e as propostas estão em Convites.' : 'Nenhum papel agora.'}</p>}
  </>;
}

function Papel({ vida, agir, em }: P71 & { em: EmCena71 }) {
  const c = contratoDe(vida, em), prep = useMemo(() => (em.prep ? [] : preparos71(vida, em)), [vida, em]), topo = useTopo71<HTMLDivElement>(`${em.prep}${em.cenas.length}`);
  if (!c) return null;
  const d = colegaDe71(vida, em.d), p = colegaDe71(vida, em.c), feitas = em.cenas.filter(x => x.op !== undefined), cena = em.cenas.find(x => x.op === undefined), k = cena && cena71(cena.id), u = feitas[feitas.length - 1], uc = u && cena71(u.id)!.ops[u.op!], escrito = escrito71(vida, c);
  return <div ref={topo}>
    <div className="folha71 papel71"><b>{c.personagem ?? c.papel}</b><span>{cap71(c.papel)} em "{c.titulo}", {contrair(`de ${c.casa}`)}{c.tFim ? `, até ${anoDe(c.tFim)}` : ''}</span><p>{escrito.x}</p>
      {em.prepT && <p className="de71">{em.prepT}</p>}</div>
    {!em.prep && prep.length > 0 && <Bloco71 t="De onde você tira essa pessoa?"><Opcoes71 vida={vida} agir={agir} itens={prep.map(x => ({ id: x.p.id, r: x.r, ef: [x.s, x.casa && 'É o que este papel pede.', x.custo > 0 && `Custa ${dinheiro(x.custo)}.`].filter(Boolean).join(' '), op: op({ acao: 'preparar', cid: em.cid, id: x.p.id }) }))} /></Bloco71>}
    {u && uc && <p className="fala70" role="status">{dizerCena71(vida, em, u.ok ? uc.t : uc.f ?? uc.t)}</p>}
    {k ? <Bloco71 t={dizerCena71(vida, em, k.t)}><p>{dizerCena71(vida, em, k.x)}</p>
      <div className="dupla71">{[d, p].map(g => g && <div key={g.id}><RostoG71 vida={vida} g={g} chave={g.id} t={40} desde={g.t} /><span><b>{g.nome}</b><small>{g.f === 'd' ? `Dirige; ${JEITOS71[g.jeito].nome}` : g.n ? 'Em cena com você, de novo' : 'Em cena com você'}</small></span></div>)}</div>
      <Opcoes71 vida={vida} agir={agir} itens={opcoesDaCena71(vida, em).map(o => ({ id: String(o.op), r: o.r, ef: o.ef, op: op({ acao: 'cena', cid: em.cid, op: o.op }) }))} /></Bloco71>
      : <p className="nota">As suas cenas estão feitas. Falta a estreia{c.tFim ? `, em ${anoDe(c.tFim)}` : ''}.</p>}
    <details className="ainda68"><summary>Deixar esta produção</summary><ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'romper', rotulo: `Romper o contrato de "${c.titulo}"`, sobre: 'Custa multa, e quem dirige não esquece', acao: Q('romper_contrato', c.id) }]} /></details>
  </div>;
}

function Convites({ vida, agir, prop }: P71 & { prop: ContratoAV[] }) {
  const x = viveDaCena71(vida) && artistaAtivo42(vida)?.ling === 'cena' ? art42De(vida) : undefined, prox = x?.datas.find(d => !d.feito), feitas = x?.datas.filter(d => d.feito) ?? [], u = feitas[feitas.length - 1], ag = vida.caminhos.audiovisual?.agente, preso = grudou71(vida.ator71);
  return <>
    {prop.length > 0 && <Decisoes68 vida={vida} agir={agir} titulo="Na mesa" itens={prop.map(c => { const e = escrito71(vida, c); return {
      id: c.id, titulo: `"${c.titulo}"`, sobre: `${cap71(c.papel)}, ${NOME_DO_TIPO[c.tipo] ?? c.tipo}${c.convite ? ', convite direto' : ''}`, dados: { 'data-proposta': c.id },
      corpo: <><p>{c.sinopse}</p>{c.tipo !== 'publicidade' && <p>{!!c.personagem && !e.x.includes(c.personagem) && <b>{c.personagem}: </b>}{e.x}{preso === e.tp && ` É mais um papel de ${rotuloDoTipo71(vida, e.tp).replace(/^(o|a) /, '')}.`}</p>}<p className="nota">{c.meses ? `${c.meses} ${c.meses === 1 ? 'mês' : 'meses'}${c.integral ? ', sem tempo para outro trabalho' : ', em parte da semana'}` : 'Um dia de gravação'}{c.longe71 ? ', longe de casa' : ''}. {contaDoContrato(c)}. {cap71(impactoDoContrato(c))}.</p></>,
      opcoes: [{ id: 'sim', rotulo: 'Aceitar', acao: Q('aceitar_contrato', c.id) }, { id: 'mais', rotulo: 'Pedir mais', efeito: ag ? 'Quem cuida da sua agenda negocia; podem chamar outra pessoa' : 'Podem subir, ou chamar outra pessoa', acao: Q('negociar_contrato', c.id) }, { id: 'nao', rotulo: 'Recusar', efeito: c.tipo === 'publicidade' ? 'Outra pessoa faz' : 'Outra pessoa faz o papel, e você vai saber', acao: Q('recusar_contrato', c.id) }]
    }; })} />}
    {x && (prox ? <Bloco71 t={`${cap71(MES42[prox.mes - 1])}: ${prox.titulo}`}><p>{cap71(prox.lugar)}{prox.peso === 3 ? '. É o que mais conta neste ano.' : '.'}</p>
      <div className="opcoes68">{escolhasDaData42('cena', prox).map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'arte42', acao: 'data', id: prox.id, escolha: o.id })}><b>{o.rotulo}</b><small>{o.sobre}</small></BotaoAcao>)}</div></Bloco71> : <p className="nota">A agenda deste ano acabou. A próxima abre em {x.ano + 1}.</p>)}
    {u?.feito && <p className="nota"><b>{u.titulo}:</b> {u.feito.texto}</p>}
    {!x && !prop.length && <p>Ninguém chamou neste ano.</p>}
    <p className="nota">{ag ? `${ag.nome} cuida da sua agenda e fica com ${Math.round(ag.comissao * 100)}%.` : 'Sem agente: os testes são menores, e tudo é seu.'}</p>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={ag ? [{ id: 'deixar', rotulo: `Deixar ${ag.nome}`, sobre: 'Sem comissão, e sem quem ligue por você', acao: Q('deixar_agente') }] : [{ id: 'agente', rotulo: 'Procurar agente', sobre: 'Testes maiores, em troca de uma parte', acao: Q('buscar_agente') }]} />
  </>;
}

function Fora({ vida, agir, a, abrirPessoa }: T & { abrirPessoa?: (id: string) => void }) {
  const casos = casosAtor71(vida), perto = [...(a?.gente ?? [])].filter(g => g.n > 0).sort((x, y) => y.laco - x.laco).slice(0, 4), mesa = viveDaCena71(vida) && (vida.c42?.mesa ?? []).some(s => s.area === 'arte');
  return <>
    <Decisoes68 vida={vida} agir={agir} titulo="Neste ano" itens={casos.map(c => ({ id: `${c.id}-${anoDe(vida.t)}`, titulo: c.t, corpo: <>{c.x && <p>{c.x}</p>}{c.q && <ul className="linhas70"><Linha70 vida={vida} p={c.q} abrir={abrirPessoa} /></ul>}</>, ...(c.feito ? { feito: c.feito } : {}), opcoes: c.ops.map(o => ({ id: String(o.op), rotulo: o.r, efeito: o.ef, acao: A({ acao: 'caso', id: c.id, op: o.op }) })) }))} />
    {mesa && <Mesa42 vida={vida} agir={agir} area="arte" />}
    {!casos.length && !mesa && <p>Um ano sem recado de ninguém.</p>}
    {perto.length > 0 && <Bloco71 t="Com quem você já trabalhou"><ul className="linhas70">{perto.map(g => <li key={g.id} className="linha70"><div className="linha70__a"><RostoG71 vida={vida} g={g} chave={g.id} t={44} desde={g.t} /><span className="linha70__t"><b>{g.nome} {g.sobrenome}, {idadeDoColega71(vida, g)} anos</b><small>{g.f === 'd' ? `Dirigiu você ${g.n === 1 ? 'uma vez' : `${g.n} vezes`}; ${JEITOS71[g.jeito].nome}` : `Em cena com você ${g.n === 1 ? 'uma vez' : `${g.n} vezes`}`}</small><Medida70 valor={g.laco} rotulo={`Como você e ${g.nome} andam`} /></span></div></li>)}</ul></Bloco71>}
  </>;
}

function Carreira({ vida, a }: Omit<T, 'agir'>) {
  const cv = vida.caminhos.curriculo ?? [], grandes = cv.filter(x => x.premio?.venceu && premioGrande71(x.premio)).length, pequenos = cv.filter(x => x.premio?.venceu).length - grandes, indicado = cv.filter(x => x.premio && !x.premio.venceu).length, preso = grudou71(a), f = [...(a?.feitos ?? [])].reverse(), [pg, setPg] = useState(0), lista = f.slice(pg * 3, pg * 3 + 3), x = viveDaCena71(vida) && artistaAtivo42(vida)?.ling === 'cena' ? art42De(vida) : undefined, esc = x ? escadaDaArte42(vida, x) : [], falta = esc.find(e => !e.feito);
  return <>
    <p>{cv.length ? `${cv.length} ${cv.length === 1 ? 'trabalho' : 'trabalhos'}${[grandes && `${grandes} ${grandes === 1 ? 'prêmio grande' : 'prêmios grandes'}`, pequenos && `${pequenos} ${pequenos === 1 ? 'prêmio pequeno' : 'prêmios pequenos'}`, indicado && `${indicado} ${indicado === 1 ? 'indicação' : 'indicações'}`].filter(Boolean).map(x => `, ${x}`).join('')}.` : 'Ainda nenhum trabalho no currículo.'}{preso ? ` Quando leem "${rotuloDoTipo71(vida, preso).replace(/^(o|a) /, '')}" num roteiro, pensam em você. Recusar um desses, ou aceitar outra coisa, desgruda.` : ''}</p>
    {falta && <p className="nota">O próximo degrau: {falta.nome.toLowerCase()}. {falta.falta}</p>}
    {lista.length > 0 && <ul className="caderno71">{lista.map(e => <li key={`${e.t}${e.titulo}`} className="feito71"><b>{e.titulo}, {anoDe(e.t)}</b><small>{e.personagem}. Crítica {NIVEL[e.critica]}, público {['ausente', 'morno', 'bom', 'grande'][e.publico]}</small><span>{e.dc} {e.dp}</span>{e.pr && <small className="pr71">{e.pr}</small>}</li>)}</ul>}
    {f.length > 3 && <div className="lh71"><button type="button" className="botao botao--secundario" onClick={() => setPg((pg + 1) % Math.ceil(f.length / 3))}>Mais antigos ({pg + 1} de {Math.ceil(f.length / 3)})</button></div>}
    <Bloco71 t="O dinheiro"><DinheiroDaCena71 vida={vida} /></Bloco71>
    {(a?.rec.length ?? 0) > 0 && <Diario70 titulo="Os papéis que você não quis" itens={[...a!.rec].reverse().slice(0, 3).map(r => ({ t: r.t, texto: vida.t - r.t < 12 ? `"${r.titulo}" ficou com ${r.quem}.` : `"${r.titulo}" ficou com ${r.quem}. ${r.deu ? 'Deu muito certo.' : 'Pouca gente viu.'}` }))} />}
    {!!a?.cofre && <p className="nota">Guardado em seu nome até os 18 anos: {dinheiro(a.cofre)}.</p>}
    {!viveDaCena71(vida) && idade(vida) >= 16 && <p className="nota">Você ainda não vive disso. Os testes grandes chegam para quem vive.</p>}
  </>;
}

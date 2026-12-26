/** VIDA 71 · a tela: a agência de detetives. A decisão que chegou, quem vai para onde, o caso grande, a equipe e as contas. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import { candidatos71, capitulo71, EQUIPE_MAX71, eventoAg71, falta71, finais71, folhaAno71, grandeNaPorta71, HABS71, oQueFalta71, PRAZO71, prazoGrande71, RETIRADAS71, salaAno71, textoCaso71, textoGrande71, time71, type Agencia71 as Ag, type Membro71, type OpAgencia71 } from '../../motor/v71/agencia71';
import { casoAno71, grande71, MANIAS71, type Hab71 } from '../../motor/v71/dados/agencia71dados';
import { preco70 } from '../../motor/v70/efeitos70';
import { dizer70, rosto70 } from '../../motor/v70/dados/molde70';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Passos70, Placar70, Rosto70 } from '../v70/pecasLar70';
import './oficio71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'agencia71', ...op } as OpAgencia71 } as Acao);

function RostoM({ vida, m, t }: { vida: Vida; m: Membro71; t: number }) {
  const p = m.p ? vida.pessoas[m.p] : undefined;
  if (p) return <Rosto70 vida={vida} p={p} t={t} />;
  return <Retrato especie={undefined} visual={rosto70(`${vida.id}-${m.id}`, m.g.genero, paisDaVida(vida))} genero={m.g.genero} idade={m.g.idade} semente={`${vida.id}-${m.id}`} tamanho={t} rotulo={m.g.nome} />;
}
const Eu = ({ vida, t }: { vida: Vida; t: number }) => <Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={Math.floor((vida.t - vida.eu.tNasc) / 12)} semente={vida.id} tamanho={t} rotulo="Você" />;

export function Agencia71({ vida, agir }: P) {
  const a = vida.agencia71;
  if (!a) return <section className="bloco71"><h3>A agência só tem você</h3>
    <p>Com caixa próprio, ela passa a ter equipe: até {EQUIPE_MAX71} pessoas, três casos por ano só dela e, com o tempo, um caso grande que leva anos.</p>
    <p>A sala e os salários passam a sair do caixa. O seu salário de dono acaba, e você escolhe quanto tirar por mês. Os seus casos continuam seus.</p>
    <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir' })} variante="principal">Abrir o caixa, com {dinheiroCheio(preco70(vida, 20000))} seus</BotaoAcao></section>;
  return <>
    <Placar70 itens={[{ rotulo: 'No caixa', valor: dinheiroCheio(a.caixa), tom: a.caixa < 0 ? 'ruim' : undefined }, { rotulo: 'Sai por ano', valor: dinheiroCheio(folhaAno71(a) + salaAno71(vida) + a.ret * 12) }, { rotulo: 'Na equipe', valor: `${a.eq.length} de ${EQUIPE_MAX71}` }]} />
    <Prazo vida={vida} a={a} />
    <Chegou vida={vida} agir={agir} a={a} />
    {a.rodou ? <Ultimo a={a} titulo="Como foi o ano da agência" /> : <><Rodada key={`${vida.t}-${a.eq.length}`} vida={vida} agir={agir} a={a} />{a.ult.length > 0 && <details className="detalhes"><summary>Como foi o ano passado</summary><Lista l={a.ult} /></details>}</>}
    <CasoGrande vida={vida} agir={agir} a={a} />
    <Equipe vida={vida} agir={agir} a={a} />
    <Contas vida={vida} agir={agir} a={a} />
  </>;
}
const Lista = ({ l }: { l: string[] }) => <ul className="conclui70">{l.map((x, k) => <li key={k}>{x}</li>)}</ul>;
const Ultimo = ({ a, titulo }: { a: Ag; titulo: string }) => <section className="bloco71"><h3>{titulo}</h3><Lista l={a.ult} /><p className="nota">A próxima rodada chega no ano que vem.</p></section>;

const anos = (n: number) => (n === 1 ? '1 ano' : `${n} anos`), caps = (n: number) => (n === 1 ? '1 capítulo' : `${n} capítulos`);
/** O prazo do caso grande, à vista antes de acabar: quanto falta e o que fazer. */
function Prazo({ vida, a }: { vida: Vida; a: Ag }) {
  const p = prazoGrande71(vida), d = a.grande && grande71(a.grande.id); if (!p || !d || !p.aperta) return null;
  const quem = a.grande!.gente.x.nome;
  const [t, s] = p.folga < 0 ? [`${d.nome}: não dá mais tempo`, `${p.faltam === 1 ? 'Falta' : 'Faltam'} ${caps(p.faltam)}, e ${p.rodadas === 0 ? 'o prazo acaba agora' : `só ${p.rodadas === 1 ? 'resta' : 'restam'} ${anos(p.rodadas)}`}. No fim de ${p.fim}, ${quem} vem buscar a caixa. A equipe rende mais nos casos do ano.`]
    : p.rodadas === 1 ? [`${d.nome}: este é o último ano`, `Falta 1 capítulo. Se ele não fechar na rodada de ${p.fim}, ${quem} leva a caixa embora. Mande para o caso grande quem sabe o que falta.`]
    : [`${d.nome}: o prazo acaba em ${p.fim}`, `${p.faltam === 1 ? 'Falta' : 'Faltam'} ${caps(p.faltam)} e ${p.rodadas === 1 ? 'resta' : 'restam'} ${anos(p.rodadas)}. ${p.folga === 0 ? 'Nenhum ano pode falhar daqui em diante' : p.folga === 1 ? 'Só um ano pode falhar' : `Até ${p.folga} anos podem falhar`}. ${a.rodou ? 'Na próxima rodada, mande' : 'Mande'} gente para o caso grande.`];
  return <section className="prazo71" role="note"><b>{t}</b><p>{s}</p></section>;
}

function Chegou({ vida, agir, a }: P & { a: Ag }) {
  const e = eventoAg71(vida), g = a.grande, d = g && grande71(g.id), itens: Decisao68[] = [];
  if (g?.pronto && d) itens.push(g.cap === 3
    ? { id: `cap-${g.id}-3`, titulo: `${d.nome}: ${d.caps[3].t.toLowerCase()}`, sobre: `Último capítulo. Provas fortes: ${g.provas}`, corpo: <p>{textoGrande71(vida, g, d.caps[3].fecha)}</p>, opcoes: finais71(vida).map((f, k) => ({ id: String(k), rotulo: f.rotulo, efeito: f.ef, acao: A({ acao: 'cap', op: k }) })) }
    : { id: `cap-${g.id}-${g.cap}`, titulo: `${d.nome}: ${d.caps[g.cap].t.toLowerCase()}`, sobre: `Capítulo ${g.cap + 1} de 4 fechado`, corpo: <p>{textoGrande71(vida, g, d.caps[g.cap].fecha)}</p>, opcoes: d.caps[g.cap].ops.map((o, k) => ({ id: String(k), rotulo: textoGrande71(vida, g, o.r), efeito: [o.custo ? `Sai do caixa ${dinheiroCheio(preco70(vida, o.custo))}` : 'De graça', o.prova ? 'prova forte' : 'prova fraca', o.rep ? 'o nome da agência sobe' : '', o.conf ? 'a equipe gosta' : ''].filter(Boolean).join('; '), acao: A({ acao: 'cap', op: k }) })) });
  if (e) itens.push({ id: `${a.ev!.id}-${a.n}-${a.rodou ? 1 : 0}`, titulo: e.titulo, sobre: e.sobre, corpo: <div className="quem71" style={{ margin: 0 }}>{e.m && <RostoM vida={vida} m={e.m} t={64} />}<p>{e.texto}</p></div>, opcoes: e.ops.map((o, k) => ({ id: String(k), rotulo: o.rotulo, efeito: o.ef, acao: A({ acao: 'evento', op: k }) })) });
  return itens.length ? <Decisoes68 vida={vida} agir={agir} titulo="A agência espera você" itens={itens} /> : null;
}

function Pede({ pede, tem, antes = [0, 0, 0] }: { pede: Hab71; tem: Hab71; antes?: Hab71 }) {
  return <ul className="pede71">{pede.map((n, k) => (n ? <li key={k} aria-label={`${HABS71[k]}: ${Math.min(n, tem[k] + antes[k])} de ${n}`}>{HABS71[k]}<span aria-hidden="true">{Array.from({ length: n }, (_, j) => <i key={j} className={j < antes[k] ? 'antes' : j < antes[k] + tem[k] ? 'tem' : ''} />)}</span></li> : null))}</ul>;
}

function Rodada({ vida, agir, a }: P & { a: Ag }) {
  const [onde, setOnde] = useState<Record<string, string>>({});
  const x: Ag = { ...a, onde }, cap = capitulo71(a), g = a.grande;
  const nome = (id: string) => (id === 'eu' ? 'Você' : a.eq.find(m => m.id === id)?.g.nome ?? '');
  const manda = (id: string, k: string) => setOnde(o => { const n = { ...o }; if (n[id] === k) delete n[id]; else n[id] = k; return n; });
  const cartao = (k: string, t: string, s: string, pede: Hab71, extra: string, noite?: boolean, antes?: Hab71) => {
    const { tot, gente, briga, dorme } = time71(x, k, noite), f = falta71(pede, tot, antes), gr = k === 'gr';
    const v = !gente.length ? '' : f === 0 ? (gr ? 'Fecha o capítulo neste ano' : 'Dá conta') : gr ? `Anda, mas ainda falta ${oQueFalta71(pede, tot, antes)}` : f === 1 ? `Por pouco: falta ${oQueFalta71(pede, tot)}. Paga metade` : `Não vai dar: falta ${oQueFalta71(pede, tot)}`;
    return <article className={`caso71${gr ? ' caso71--grande' : ''}`} key={k}><div className="caso71__cab"><h3>{t}</h3><small>{extra}</small></div><p>{s}{noite ? ' Só de noite.' : ''}</p><Pede pede={pede} tem={tot} antes={antes} />
      <div className="rostos71" role="group" aria-label={`Quem vai: ${t}`}>{['eu', ...a.eq.map(m => m.id)].map(id => <button type="button" key={id} aria-pressed={onde[id] === k} onClick={() => manda(id, k)}>{id === 'eu' ? <Eu vida={vida} t={40} /> : <RostoM vida={vida} m={a.eq.find(m => m.id === id)!} t={40} />}{nome(id)}</button>)}</div>
      {v && <p className={`vered71${f === 0 ? ' vered71--bom' : f > 1 && !gr ? ' vered71--ruim' : ''}`} aria-live="polite">{v}{briga ? `. ${briga.map(nome).join(' e ')} juntos rendem menos` : ''}{dorme.length ? `. ${dorme.map(nome).join(' e ')} não trabalha de noite` : ''}</p>}</article>;
  };
  const cansados = [...(a.eu.cans >= 3 ? ['Você'] : []), ...a.eq.filter(m => m.cans >= 3).map(m => m.g.nome)];
  return <section><h3>Quem vai para onde?</h3><p className="nota">Cada pessoa cabe em um lugar só. Quem fica de fora descansa.{cansados.length ? ` ${cansados.join(', ')} sem folga há três anos: rende menos.` : ''}</p>
    {a.casos.map((c, k) => { const d = casoAno71(c.id); return d ? cartao(`c${k}`, textoCaso71(vida, k, 't'), textoCaso71(vida, k, 's'), d.pede, `Paga ${dinheiroCheio(c.paga)}`, d.noite) : null; })}
    {g && cap && cartao('gr', `${grande71(g.id)!.nome}: ${cap.t.toLowerCase()}`, textoGrande71(vida, g, cap.s), cap.pede, `Capítulo ${g.cap + 1} de 4`, false, g.pts)}
    <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'rodar', onde })} variante="principal">Fechar o ano da agência</BotaoAcao></div>
  </section>;
}

function CasoGrande({ vida, agir, a }: P & { a: Ag }) {
  const novo = grandeNaPorta71(vida), n = novo ? grande71(novo) : undefined, g = a.grande, d = g && grande71(g.id);
  if (n) return <section className="caso71 caso71--grande"><h3>Um caso grande na porta: {n.nome}</h3><p>{dizer70(n.abre, { gente: { x: { nome: 'Quem trouxe', sobrenome: '', genero: 'masculino', idade: 60 } }, ano: anoDe(vida.t) }).replace(/Quem trouxe(?! )/g, 'quem trouxe')}</p><p className="nota">São quatro capítulos, um por ano no máximo, e {PRAZO71} anos de prazo.</p><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'grande' })} variante="principal">Aceitar o caso grande</BotaoAcao></section>;
  return <>
    {g && d && <section><h3>{d.nome}</h3><p>{textoGrande71(vida, g, d.abre)}</p><Passos70 passos={d.caps.map(c => c.t)} atual={g.cap} />
      <details className="detalhes abre71"><summary>A cortiça, com {d.abertura.length + g.cartas.length} papéis</summary><ul className="cortica71">{d.abertura.map(([t, s]) => <li key={t} className="cartao71"><b>{textoGrande71(vida, g, t)}</b>{textoGrande71(vida, g, s)}</li>)}{g.cartas.map(([c, o]) => { const x = d.caps[c].ops[o].c; return <li key={c} className={`cartao71${x[2] ? ` cartao71--${x[2]}` : ''}`}><b>{textoGrande71(vida, g, x[0])}</b>{textoGrande71(vida, g, x[1])}</li>; })}</ul></details>
      <p className="nota">{g.provas === 0 ? 'Nenhuma prova forte ainda.' : g.provas === 1 ? 'Uma prova forte. Sozinha, cai.' : `${g.provas} provas fortes. Uma segura a outra.`} O prazo vai até o fim de {prazoGrande71(vida)?.fim}.</p></section>}
    {a.grandes.length > 0 && <details className="detalhes"><summary>Os casos grandes de antes</summary>{[...a.grandes].reverse().map(x => <p key={x.id}><b>{grande71(x.id)?.nome}, {anoDe(x.t)}.</b> {x.texto}</p>)}</details>}
  </>;
}

const sabe = (h: Hab71) => HABS71.map((n, k) => `${n.toLowerCase()} ${h[k]}`).join(', ').replace(/^./, c => c.toUpperCase());
function Equipe({ vida, agir, a }: P & { a: Ag }) {
  const vagas = EQUIPE_MAX71 - a.eq.length, l = vagas ? candidatos71(vida) : [], [aberta] = useState(a.eq.length < 2);
  return <details className="detalhes abre71" open={aberta}><summary>A equipe: você e mais {a.eq.length}</summary>
    <ul className="linhas70 linhas71"><li className="linha70"><div className="linha70__a"><Eu vida={vida} t={44} /><span className="linha70__t"><b>Você</b><small>Rua 2, papel 2, conversa 2. {a.eu.cans >= 3 ? 'Sem folga há três anos.' : ''}</small></span></div></li>
      {a.eq.map(m => <li key={m.id} className="linha70"><div className="linha70__a"><RostoM vida={vida} m={m} t={44} /><span className="linha70__t"><b>{m.g.nome}</b><small>{sabe(m.hab)}. {MANIAS71.find(x => x.id === m.mania)?.txt}</small><small>{m.conf >= 70 ? 'Confia em você' : m.conf >= 45 ? 'Trabalha bem com você' : 'Anda de cara fechada'}{m.cans >= 3 ? ', e precisa de folga' : ''}. {dinheiroCheio(m.sal)} por ano.</small></span></div><div className="linha70__acoes"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'dispensar', id: m.id })} variante="discreto">Dispensar <span className="sr-only">{m.g.nome}</span></BotaoAcao></div></li>)}</ul>
    {vagas > 0 && <details className="detalhes abre71" open={a.eq.length < 2}><summary>{vagas === 1 ? 'Há uma mesa vazia' : `Há ${vagas} mesas vazias`}: quem aceitaria</summary><ul className="linhas70 linhas71">{l.map(c => <li key={c.id} className="linha70"><div className="linha70__a"><RostoM vida={vida} m={c} t={44} /><span className="linha70__t"><b>{c.g.nome}</b><small>{c.de}.</small><small>{sabe(c.hab)}. {MANIAS71.find(x => x.id === c.mania)?.txt}</small></span></div><div className="linha70__acoes"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'contratar', id: c.id })}>Contratar por {dinheiroCheio(c.sal)} ao ano</BotaoAcao></div></li>)}</ul></details>}
  </details>;
}

function Contas({ vida, agir, a }: P & { a: Ag }) {
  const sala = salaAno71(vida), folha = folhaAno71(a), x = preco70(vida, 20000);
  return <details className="detalhes abre71"><summary>As contas e a sua retirada</summary>
    <table className="conta71"><tbody><tr><th scope="row">Casos deste ano</th><td>{dinheiroCheio(a.entrou)}</td></tr><tr><th scope="row">Sala e telefone</th><td>− {dinheiroCheio(sala)}</td></tr><tr><th scope="row">Salários da equipe</th><td>− {dinheiroCheio(folha)}</td></tr><tr><th scope="row">A sua retirada</th><td>− {dinheiroCheio(a.ret * 12)}</td></tr><tr><th scope="row">O caixa no fim do ano, se nada mais entrar</th><td>{dinheiroCheio(a.caixa - sala - folha - a.ret * 12)}</td></tr></tbody></table>
    <h4>Quanto você tira por mês</h4>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={RETIRADAS71.flatMap((r, n) => (n === a.nivel ? [] : [{ id: String(n), rotulo: r ? `${dinheiroCheio(preco70(vida, r))} por mês` : 'Nada por enquanto', sobre: `Sai do caixa ${dinheiroCheio(preco70(vida, r) * 12)} por ano`, acao: A({ acao: 'retirada', n }) }]))} />
    <p className="nota">Hoje: {a.ret ? `${dinheiroCheio(a.ret)} por mês` : 'nada'}.</p>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'por', rotulo: `Pôr ${dinheiroCheio(x)} no caixa`, sobre: 'Sai da sua conta', acao: A({ acao: 'por' }) }, { id: 'tirar', rotulo: `Tirar ${dinheiroCheio(x)} do caixa`, sobre: 'Entra na sua conta', acao: A({ acao: 'tirar' }) }]} />
    {a.livros.length > 0 && <><h4>Como fechou cada ano</h4><ul className="conclui70">{[...a.livros].reverse().map(l => <li key={l.ano}>{l.ano}: entraram {dinheiroCheio(l.entrou)}, saíram {dinheiroCheio(l.folha + l.sala + l.ret)}. Caixa: {dinheiroCheio(l.saldo)}.</li>)}</ul></>}
  </details>;
}

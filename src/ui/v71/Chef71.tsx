/** VIDA 71 · a tela do restaurante: a noite (quem faz qual mesa), o cardápio, a equipe e o guia. */
import { useState } from 'react';
import { anoDe } from '../../motor/tempo';
import { portaChef71 } from '../../motor/sistemas/portas71';
import {
  casosChef71, chefDe71, chegam71, COZINHA71, custoPrato71, dizPreco71, empresa71, equipe71, eventoChef71, guiaPodeVir71, noPreco71, nomeDaCasa71, nomePrato71, notaPrato71, NIVEL_GUIA71, NOME_GUIA71, POSTOS71, pratoDoGuia71, provou71, sabe71, SALAO71, temGuia71, tipo71, turno71,
  type Chef71 as EstadoC, type OpChef71, type Prato71, type Quem71, type Resumo71
} from '../../motor/v71/chef71';
import { cozinha71, type Posto71 } from '../../motor/v71/dados/cozinhas71';
import { paisDaVida } from '../../motor/mundo/vida';
import { cap70 } from '../../motor/v70/efeitos70';
import { idade } from '../../motor/nucleo';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { Medida70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, Opcoes71, RostoG71, useTopo71, type Extras71, type P71 } from './pecasPalco71';
import { Salao71 } from './Salao71';

type SemO<T> = T extends OpChef71 ? Omit<T, 'o'> : never;
const op = (x: SemO<OpChef71>) => ({ o: 'chef71', ...x } as OpChef71);
const A = (x: SemO<OpChef71>) => acao71(op(x));
const POSTO: Record<Posto71, string> = { fogo: 'Fogão', forno: 'Forno', frio: 'Frios' };
const vezes = (n: number, um: string, mais: string) => `${n} ${n === 1 ? um : mais}`;
const comida = (x: number) => (x >= 80 ? 'memorável' : x >= 72 ? 'muito boa' : x >= 55 ? 'correta' : 'fraca');
const tempo = (h: EstadoC, d?: number) => { const t = d === undefined ? '' : h.datas[d]?.tipo; return t === 'chuva' ? 'chuva' as const : t === 'nevasca' ? 'neve' as const : 'lua' as const; };
type T = P71 & { h: EstadoC };

export function Chef71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const h = chefDe71(vida);
  if (!portaChef71(vida)) return null;
  const convite = <section className="palco71" aria-label="A cozinha"><Bloco71 t="Comandar uma noite">
    <p>{empresa71(vida) ? `${cap70(nomeDaCasa71(vida))} abre toda noite sem você na cozinha. Dá para entrar, montar o cardápio e dizer quem faz qual mesa.` : 'A cozinha é sua, a casa não. Você monta o cardápio e diz quem faz qual mesa.'}</p>
    <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'comecar' })}>Entrar na cozinha</BotaoAcao></Bloco71></section>;
  if (!h) return extras.length ? <div className="palco71"><Partes67 chave="chef71" rotulo="Partes do restaurante" padrao="hoje" nivel={3} partes={[{ id: 'hoje' as const, rotulo: 'A noite', oque: 'A primeira noite', ver: () => convite }, ...extras]} /></div> : convite;
  if (h.noite) return <div className="palco71"><Noite key={`${h.n}-${h.noite.leva}-${h.noite.ev ?? ''}`} vida={vida} agir={agir} h={h} /></div>;
  const casos = casosChef71(vida, h);
  return <div className="palco71"><Partes67 chave="chef71" rotulo="Partes do restaurante" padrao="hoje" nivel={3} partes={[
    { id: 'hoje' as const, rotulo: 'A noite', oque: 'Antes de abrir, e a próxima noite', conta: h.datas.filter(d => d.nota === undefined).length, ver: () => <Hoje vida={vida} agir={agir} h={h} casos={casos} /> },
    { id: 'cardapio' as const, rotulo: 'Cardápio', oque: 'Os três pratos', ver: () => <Cardapio vida={vida} agir={agir} h={h} /> },
    { id: 'equipe' as const, rotulo: 'Equipe', oque: 'Quem está com você', ver: () => <Equipe vida={vida} h={h} /> },
    { id: 'guia' as const, rotulo: 'Guia', oque: 'A estrela e o que já escreveram', ver: () => <Guia vida={vida} h={h} /> },
    ...extras
  ]} /></div>;
}

const postoDe = (h: EstadoC) => (p: number): Posto71 => cozinha71(h.coz).bases[h.pratos[p].b].posto;
function Hoje({ vida, agir, h, casos }: T & { casos: ReturnType<typeof casosChef71> }) {
  const [qual, setQual] = useState<number | null>(null), livres = h.datas.map((d, k) => ({ d, k })).filter(x => x.d.nota === undefined), k = livres.some(x => x.k === qual) ? qual! : livres[0]?.k, z = cozinha71(h.coz);
  const [seguiu, setSeguiu] = useState(-1), topo = useTopo71<HTMLDivElement>(`${h.n}${seguiu}`), fraco = h.pratos.map((p, i) => ({ p, i, n: notaPrato71(z, p) })).sort((a, b) => a.n - b.n)[0], cheia = k === undefined ? 0 : chegam71(vida, h, k).reduce((a, b) => a + b, 0);
  if (h.ultimo && k !== undefined && seguiu !== h.n) return <div ref={topo}><Depois vida={vida} h={h} u={h.ultimo} /><button type="button" className="botao botao--primario" onClick={() => setSeguiu(h.n)}>Preparar a próxima noite</button></div>;
  return <div ref={topo}>
    {h.ano && <p className="aviso70">{h.ano}</p>}
    {h.ultimo && k === undefined && <Depois vida={vida} h={h} u={h.ultimo} />}
    <Decisoes68 vida={vida} agir={agir} titulo="Antes de abrir" itens={casos.map(c => ({ id: `${c.id}-${vida.t}`, titulo: c.t, sobre: c.sobre, corpo: <p>{c.x}</p>, ...(c.feito ? { feito: c.feito } : {}), opcoes: c.ops.map(o => ({ id: String(o.op), rotulo: o.r, efeito: o.ef, acao: A({ acao: 'caso', id: c.id, op: o.op }) })) }))} />
    {k === undefined ? <p className="nota">As duas noites deste ano já foram. Até o ano que vem, a casa anda com o que você montou.</p> : <>
      {livres.length > 1 && <div className="fichas71" role="group" aria-label="As noites do ano">{livres.map(x => <button type="button" key={x.k} aria-pressed={x.k === k} onClick={() => setQual(x.k)}>{tipo71(x.d.tipo).t}</button>)}</div>}
      <div className="duas71"><Salao71 posto={postoDe(h)} tempo={tempo(h, k)} /><div>
        <p className="saldo70"><span>{tipo71(h.datas[k].tipo).t}</span><b>{cheia >= 17 ? 'Vai lotar' : cheia >= 11 ? 'Bom movimento' : 'Poucas mesas'}</b></p>
        {fraco.n < 62 && <p className="aviso70">{h.eq.a.g.nome} provou {z.bases[fraco.p.b].n}: "{provou71(z, fraco.p)}"</p>}
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'abrir', d: k })} variante="principal">Abrir a casa</BotaoAcao></div></div></>}
  </div>;
}

const Pontos = ({ n }: { n: number }) => <span className="pac71" role="img" aria-label={`Paciência ${n} de 3`}>{[1, 2, 3].map(k => <i key={k} className={k <= n ? (n === 1 ? 'mal' : 'on') : ''} />)}</span>;
function Noite({ vida, agir, h }: T) {
  const no = h.noite!, z = cozinha71(h.coz), turno = turno71(no), ev = eventoChef71(vida, h), nome = (q: Quem71) => (q === 'v' ? 'Você' : h.eq[q].g.nome);
  const [faz, setFaz] = useState<Partial<Record<Quem71, number>>>({}), [ativo, setAtivo] = useState<Quem71 | ''>(turno[0]);
  const topo = useTopo71<HTMLDivElement>('x');
  const dar = (alvo: number) => { if (!ativo) return; const f = { ...faz, [ativo]: alvo }; setFaz(f); setAtivo(turno.find(q => f[q] === undefined) ?? ''); };
  const soltar = (q: Quem71) => { const f = { ...faz }; delete f[q]; setFaz(f); setAtivo(q); };
  const espera = no.mesas.filter(m => !m.come).sort((a, b) => a.pac - b.pac), vagos = turno.filter(q => faz[q] === undefined);
  return <div ref={topo}>
    <p className="saldo70"><span>{tipo71(h.datas[no.d].tipo).n}, {no.leva + 1}ª leva</span><b>{no.foram ? `${vezes(no.foram, 'mesa foi', 'mesas foram')} embora` : 'Ninguém foi embora'}</b></p>
    <div className="duas71 gruda71"><Salao71 no={no} faz={faz} posto={postoDe(h)} tempo={tempo(h, no.d)} escuro={no.ev === 'luz'} /><div>
      {ev ? <Bloco71 t={ev.t}><p>{ev.x}</p><Opcoes71 vida={vida} agir={agir} itens={ev.ops.map(o => ({ id: String(o.op), r: o.r, ef: o.ef, op: op({ acao: 'evento', op: o.op }) }))} /></Bloco71> : <>
        <div className="brig71" role="group" aria-label="A cozinha">{turno.map(q => { const f = faz[q]; return <button type="button" key={q} aria-pressed={ativo === q} onClick={() => (f !== undefined ? soltar(q) : setAtivo(q))}>
          {q === 'v' ? <Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.eu.semente ?? 'eu'} tamanho={46} /> : <RostoG71 vida={vida} g={h.eq[q].g} chave={`chef-${q}-${h.eq[q].t0}`} t={46} desde={h.eq[q].t0} />}<b>{nome(q)}</b><small>{f === SALAO71 ? 'No salão' : f ? `Mesa ${f}` : sabe71(vida, h, q).length === 3 ? 'Faz tudo' : sabe71(vida, h, q).map(p => POSTO[p]).join(', ')}</small><Medida70 valor={no.e[q]} rotulo={`Fôlego de ${nome(q)}`} /></button>; })}</div>
        <h3 className="pede71">{ativo === 'v' ? 'E você, faz qual mesa?' : ativo ? `${nome(ativo)} faz qual mesa?` : 'Todo mundo com serviço'}</h3>
        <div className="comandas71">{espera.map(m => { const posto = postoDe(h)(m.p), dono = COZINHA71.find(q => faz[q] === m.m), parada = posto === no.para; return <button type="button" key={m.m} className={dono ? 'pega' : ''} disabled={parada || (!ativo && !dono)} onClick={() => (dono ? soltar(dono) : dar(m.m))}>
          <span><b>Mesa {m.m}{m.esp === 'critico' ? `, ${h.critico.nome}` : ''}</b><Pontos n={Math.min(3, m.pac)} /></span><span>{m.g} × {z.bases[h.pratos[m.p].b].n}</span><small>{dono ? `Com ${dono === 'v' ? 'você' : nome(dono)}` : parada ? 'Forno parado' : POSTO[posto]}{m.esp === 'guia' ? '. Pediu água e olhou embaixo do prato' : ''}</small></button>; })}</div>
        {!espera.length && <p className="nota">Nenhum pedido esperando. Dá tempo de beber água.</p>}
        <div className="lh71">{ativo === 'v' && espera.length > 0 && <button type="button" className="botao botao--secundario" onClick={() => dar(SALAO71)}>Ir ao salão: ninguém perde a paciência</button>}<BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'mandar', faz })} variante="principal">{vagos.length === turno.length ? espera.length ? 'Deixar todos descansarem' : 'Esperar a próxima leva' : 'Soltar os pratos'}</BotaoAcao></div>
        {vagos.length > 0 && vagos.length < turno.length && <p className="nota">Quem fica sem mesa descansa.</p>}</>}
    </div></div>
    <ul className="falas71" aria-live="polite">{no.log.map((l, k) => <li key={no.leva + '-' + k}>{l}</li>)}</ul>
  </div>;
}

function textoCritica(h: EstadoC, c: NonNullable<Resumo71['critica']>): string {
  const z = cozinha71(h.coz), p = c.base >= 0 ? h.pratos[c.base] : undefined;
  return `${!p ? 'Esperei. A mesa ao lado chegou depois, comeu e pediu a conta. O pão estava bom.' : `${cap70(z.bases[p.b].n)} com ${z.juntos[p.j].n}. ${c.q >= 80 ? 'Fazia tempo que eu não esquecia de anotar.' : c.q >= 65 ? 'Tudo no lugar, e a cozinha sabe o que quer. Falta coragem no tempero.' : c.q >= 50 ? 'Um prato correto, servido por gente gentil, que esqueci no caminho de casa.' : 'Há uma boa ideia ali, soterrada.'}`}${c.bajulou ? ' Mandaram uma entrada que eu não pedi. Descobri que tinham me reconhecido.' : ''}${c.pac === 1 ? ' Leve um livro: demora.' : ''}`;
}
function Depois({ vida, h, u }: { vida: P71['vida']; h: EstadoC; u: Resumo71 }) {
  const dono = !!empresa71(vida);
  return <section aria-label="Como foi a noite">
    <dl className="placar70"><div className={u.nota >= 72 ? 'placar70--bom' : u.nota < 55 ? 'placar70--ruim' : ''}><dt>A comida</dt><dd>{cap70(comida(u.nota))}</dd></div><div className={u.foram ? 'placar70--ruim' : 'placar70--bom'}><dt>Desistiram</dt><dd>{vezes(u.foram, 'mesa', 'mesas')}</dd></div><div className={u.casa < 0 ? 'placar70--ruim' : u.casa > 0 ? 'placar70--bom' : ''}><dt>{dono ? 'O nome da casa' : 'O seu trabalho'}</dt><dd>{u.casa > 0 ? 'Subiu' : u.casa < 0 ? 'Caiu' : 'Ficou igual'}</dd></div></dl>
    {u.volta > 0 && <p className="nota">{vezes(u.volta, 'grupo voltou', 'grupos voltaram')} da porta por falta de mesa.</p>}
    {dono && (u.custo > 0 || u.dif !== 0) && <p className="nota">{[u.custo > 0 && 'Os imprevistos saíram do caixa da casa', u.dif !== 0 && `os seus preços ${u.dif > 0 ? 'deixaram' : 'tiraram'} ${dinheiroCheio(Math.abs(u.dif))} ${u.dif > 0 ? 'a mais' : 'do que a noite podia render'}`].filter(Boolean).map((x, k) => (k ? x : cap70(x as string))).join('; ')}.</p>}
    {u.critica && <Bloco71 t={`No jornal de domingo: ${u.critica.nota.toLocaleString('pt-BR')} de 10`}><div className="cena70"><RostoG71 vida={vida} g={h.critico} chave="critico71" t={72} desde={h.desde} /><p className="fala70">{textoCritica(h, u.critica)}</p></div></Bloco71>}
    {u.guia && <VisitaDoGuia vida={vida} h={h} g={u.guia} />}
  </section>;
}
function VisitaDoGuia({ vida, h, g }: { vida: P71['vida']; h: EstadoC; g: NonNullable<Resumo71['guia']> }) {
  const x = g.visita, bom = pratoDoGuia71(x), z = cozinha71(h.coz), nivel = g.niveis.reduce((a, b) => a + b, 0) / g.niveis.length >= NIVEL_GUIA71, p = x.p === undefined ? undefined : h.pratos[x.p];
  const linhas: [boolean, string, string][] = [
    [bom, 'O prato da visita', !p ? 'A pessoa cansou de esperar e saiu sem comer.' : `${cap70(z.bases[p.b].n)}, ${x.quem === 'v' ? 'feito por você' : `feito por ${h.eq[x.quem as 'a'].g.nome}`}. ${bom ? 'Chegou no ponto.' : x.pac <= 1 ? 'Demorou demais para chegar à mesa.' : x.fora ? 'Saiu das mãos de quem não é daquele posto.' : x.canso ? 'Quem fez já estava sem fôlego, e o prato mostrou.' : notaPrato71(z, p) < 84 ? `A receita ainda não chega lá: ${h.eq.a.g.nome} tem palpites.` : 'Saiu um pouco abaixo do que essa cozinha sabe fazer.'}`],
    [nivel, 'Três noites no mesmo nível', nivel ? 'Três noites, a mesma casa.' : `A comida foi ${g.niveis.map(comida).join(', depois ')}.`],
    [g.foram <= 3, 'Ninguém vai embora com fome', g.foram <= 3 ? (g.foram ? `${vezes(g.foram, 'mesa desistiu', 'mesas desistiram')}. O guia perdoa até três.` : 'Nenhuma mesa desistiu.') : `${g.foram} mesas desistiram de esperar. O guia perdoa até três.`]];
  return <Bloco71 t={g.estrela ? (g.tinha ? 'A estrela ficou' : 'A estrela é sua') : g.tinha ? 'A estrela foi embora' : 'A carta do guia: "ainda não"'}>
    <p>{g.estrela ? `${h.eq.a.g.nome} leu a carta do ${NOME_GUIA71} em voz alta, duas vezes, e foi cortar cebola.` : `${h.eq.b.g.nome} grudou a carta na parede, do lado da lista de compras.`}</p>
    <ul className="pesou71">{linhas.map(([ok, a, b]) => <li key={a} className={ok ? 'sim' : 'nao'}><i aria-hidden="true">{ok ? '✓' : '×'}</i><span><b>{a}</b><small>{ok ? '' : 'Faltou. '}{b}</small></span></li>)}</ul>
    {!g.estrela && <p className="nota">Voltam daqui a uns dois anos, sem avisar. Hoje é {anoDe(vida.t)}.</p>}
  </Bloco71>;
}

function Cardapio({ vida, agir, h }: T) {
  const [ed, setEd] = useState(0), z = cozinha71(h.coz), p = h.pratos[ed], dono = !!empresa71(vida), R = (x: number) => dinheiroCheio(noPreco71(vida, x));
  const troca = (x: Partial<Prato71>) => { agir(A({ acao: 'prato', i: ed, ...p, ...x })); };
  const carga = POSTOS71.map(x => h.pratos.filter(a => z.bases[a.b].posto === x).length), torto = carga.findIndex(x => x > 1);
  const grupos = [['A base', z.bases, 'b'], ['Vem com', z.juntos, 'j'], ['O toque', z.toques, 't']] as const;
  return <>
    <div className="menu71">{h.pratos.map((a, k) => <button type="button" key={k} aria-pressed={ed === k} onClick={() => setEd(k)}><b>{nomePrato71(z, a)}</b>{dono && <span>{R(a.preco)}</span>}<small>{POSTO[z.bases[a.b].posto]}</small></button>)}</div>
    <Bloco71 t="Mexer neste prato">
      <p className="dica71"><RostoG71 vida={vida} g={h.eq.a.g} chave={`chef-a-${h.eq.a.t0}`} t={44} desde={h.eq.a.t0} /><span aria-live="polite">"{provou71(z, p)}"</span></p>
      {grupos.map(([t, itens, c]) => <fieldset className="regra71" key={c}><legend>{t}</legend><div className="fichas71">{itens.map((x, i) => { const usado = c === 'b' && h.pratos.some((a, k) => k !== ed && a.b === i); return <button type="button" key={x.n} aria-pressed={p[c] === i} disabled={usado} onClick={() => troca({ [c]: i })}>{cap70(x.n)}{usado ? ' (já tem)' : ''}</button>; })}</div></fieldset>)}
      {dono && <div className="preco71"><button type="button" className="botao botao--secundario" aria-label="Baixar o preço" disabled={p.preco <= 14} onClick={() => troca({ preco: p.preco - 4 })}>−</button><span><b>{R(p.preco)}</b><small>{dizPreco71(z, p)}. Custa {R(custoPrato71(z, p))}</small></span><button type="button" className="botao botao--secundario" aria-label="Subir o preço" disabled={p.preco >= 236} onClick={() => troca({ preco: p.preco + 4 })}>+</button></div>}
    </Bloco71>
    <p className={torto >= 0 ? 'aviso70' : 'nota'}>{torto >= 0 ? `Dois pratos saem do mesmo posto (${POSTO[POSTOS71[torto]].toLowerCase()}). Numa noite cheia, vira fila.` : 'Um prato para cada posto. A cozinha agradece.'}</p>
  </>;
}
const JEITO = { a: ['Muitos anos de fogão, nenhum de elogio', 'Tempera sem provar e acerta', 'Fala com as panelas, não com as pessoas'], b: ['Sabe o ponto pelo cheiro', 'Abre o forno uma vez só', 'Conta os minutos em voz baixa'], c: ['Aprende depressa e corta o dedo', 'Anota tudo num caderno pequeno', 'Chega antes de todo mundo'] };
function Equipe({ vida, h }: Omit<T, 'agir'>) {
  return <Bloco71 t="Quem está com você"><ul className="linhas70">{(['a', 'b', 'c'] as const).map(q => { const g = equipe71(vida, h, q), c = h.eq[q].c; return <li key={q} className="linha70"><div className="linha70__a"><RostoG71 vida={vida} g={h.eq[q].g} chave={`chef-${q}-${h.eq[q].t0}`} t={56} desde={h.eq[q].t0} /><span className="linha70__t"><b>{g.nome} {g.sobrenome}, {g.agora} anos</b><small>{h.eq[q].sabe.map(p => POSTO[p]).join(' e ')}. {JEITO[q][(h.eq[q].g.nome.length + h.eq[q].t0) % 3]}.</small><small>{c >= 70 ? 'Confia em você' : c >= 48 ? 'Está com você, por enquanto' : 'Olha os classificados'}</small><Medida70 valor={c} rotulo={`Quanto ${g.nome} confia em você`} /></span></div></li>; })}
    {h.manda && <li className="linha70"><div className="linha70__a"><RostoG71 vida={vida} g={h.manda} chave="manda71" t={56} desde={h.desde} /><span className="linha70__t"><b>{h.manda.nome} {h.manda.sobrenome}</b><small>{h.manda.genero === 'feminino' ? 'Dona' : 'Dono'} da casa. {h.dono >= 65 ? 'Deixa a cozinha em paz.' : h.dono >= 40 ? 'Passa para ver, e olha a conta.' : 'Conta até o sal.'}</small><Medida70 valor={h.dono} rotulo={`A paciência de ${h.manda.nome}`} /></span></div></li>}</ul></Bloco71>;
}
function Guia({ vida, h }: Omit<T, 'agir'>) {
  const ult = h.noites.slice(-3), nivel = ult.length > 0 && ult.reduce((a, x) => a + x.nota, 0) / ult.length >= NIVEL_GUIA71, foram = ult.reduce((a, x) => a + x.foram, 0), tem = temGuia71(paisDaVida(vida), anoDe(vida.t));
  return <>
    {!tem ? <p className="nota">Ainda não há guia de restaurantes por aqui. O que vale é o jornal, e a fila.</p> : <Bloco71 t={h.estrela ? `Uma estrela desde ${anoDe(h.estrela)}` : `A estrela do ${NOME_GUIA71}`}>
      <p>Alguém do guia janta sem companhia, paga e não diz quem é. {h.estrela ? 'A cada três anos, volta para conferir.' : guiaPodeVir71(vida, h) ? 'Pode ser este ano.' : h.noites.length < 2 ? 'Primeiro, a casa precisa de duas noites suas.' : h.rep < 48 ? 'Por enquanto, a casa ainda não chama a atenção deles.' : 'Este ano não deve ser.'}</p>
      <ol className="escada71">{([['Comida que se lembra', ult.length ? `Suas últimas noites: ${ult.map(x => comida(x.nota)).join(', ')}` : 'Nenhuma noite ainda', nivel], ['Ninguém desiste da mesa', `${vezes(foram, 'desistência', 'desistências')} nas últimas três noites. O guia perdoa três`, ult.length > 0 && foram <= 3], ['O prato da visita', 'Tem que sair sem demora, de quem é do posto e ainda tem fôlego', false]] as const).map(([a, b, c]) => <li key={a} className={c ? 'feito' : ''}><b>{a}</b><small>{b}</small></li>)}</ol></Bloco71>}
    {h.critica !== undefined && <p>{h.critico.nome} {h.critico.sobrenome}, no jornal, deu {h.critica.toLocaleString('pt-BR')} de 10.</p>}
    {h.noites.length > 0 && <Bloco71 t="As suas noites"><ul className="falas71">{[...h.noites].reverse().slice(0, 6).map((x, k) => <li key={k}><b>{anoDe(x.t)}</b> {tipo71(x.tipo).t}: comida {comida(x.nota)}{x.foram ? `, ${vezes(x.foram, 'mesa desistiu', 'mesas desistiram')}` : ''}.</li>)}</ul></Bloco71>}
  </>;
}

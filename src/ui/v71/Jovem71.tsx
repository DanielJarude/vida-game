/** VIDA 71 · a tela da adolescência: o que aconteceu, a tarde, o festival, a turma no pátio e a hora de voltar. */
import { useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { idade, idadePessoa } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import { cap71, chama71, cuidam71, dita71, horaT71, type CtxJ71 } from '../../motor/v71/dados/jovemBase71';
import { nivel71 } from '../../motor/v71/dados/jovemTurma71';
import {
  ajudaEmCasa71, ato71, casosDoAno71, confianca71, conjunto71, contextoJ71, dizerJ71, ensaio71, festaDe71, festival71, GESTOS71, horaDe71, jeitoJ71, MARCAS_J71, MUSICAS71, ondeEnsaia71, sabe71, saida71, SEMANAS71, turmaJ71, verCaso71,
  type Festival71, type Gesto71, type Vista71
} from '../../motor/v71/jovem71';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao, Secao } from '../comum';
import { Partes67, type Parte67 } from '../v67/Partes67';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68, type AcaoDaLista68 } from '../v68/Acoes68';
import './jovem71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'jovem71', ...x } } as Acao);
export const Rosto71 = ({ vida, p, t = 52, exp }: { vida: Vida; p?: Pessoa; t?: number; exp?: 'neutro' | 'bem' }) => (p
  ? <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} especie={p.especie} tamanho={t} rotulo={p.nome} expressao={exp} />
  : <Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.id} tamanho={t} rotulo="Você" expressao={exp} />);
/** O que a escolha no palco faz com o show e com você: os mesmos números que o motor soma. */
const dizAto = (c: CtxJ71, o: { pts: number; ef?: Parameters<typeof dizerJ71>[1]; sobre?: string }) => [o.sobre, o.pts >= 7 ? 'O show cresce' : o.pts >= 5 ? 'O show segue firme' : 'O show perde força', o.ef && dizerJ71(c, o.ef)].filter(Boolean).join('. ');
const palavraPerto = (x: number) => (x >= 72 ? 'Vocês não se largam' : x >= 55 ? 'Perto de você' : x >= 38 ? 'Da turma' : 'Ainda longe');

function Relogio71({ h }: { h?: number }) {
  const pt = (x: number, r: number) => { const a = ((x % 12) / 12) * Math.PI * 2 - Math.PI / 2; return `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; };
  return (
    <svg viewBox="0 0 100 100" width="76" height="76" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="var(--superficie)" stroke="var(--tinta-3)" strokeWidth="3" />
      {h !== undefined && h > 18 && <path d={`M50 50L${pt(18, 40)}A40 40 0 0 1 ${pt(h, 40)}Z`} fill="var(--tom)" opacity=".28" />}
      {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${pt(k, 43)}L${pt(k, k % 3 ? 39 : 35)}`} stroke="var(--tinta-2)" strokeWidth={k % 3 ? 1.5 : 3} strokeLinecap="round" />)}
      {h ? <><path d={`M50 50L${pt(h, 25)}`} stroke="var(--tinta)" strokeWidth="5" strokeLinecap="round" /><path d="M50 50V17" stroke="var(--tom)" strokeWidth="3" strokeLinecap="round" /><circle cx="50" cy="50" r="4" fill="var(--tinta)" /></>
        : h === 0 ? <path d="M34 47h32v23H34zM40 47v-8a10 10 0 0 1 20 0v8" fill="none" stroke="var(--ruim)" strokeWidth="5" strokeLinejoin="round" /> : null}
    </svg>
  );
}
function Horas({ c }: { c: CtxJ71 }) {
  return <>{horaDe71(c).map(h => <div className="linha71" key={h.de}><Relogio71 h={h.h} /><div><small>{h.de}</small><b>{h.h === undefined ? 'Ninguém marca a sua hora' : h.h === 0 ? 'Sem sair, por enquanto' : `Em casa até ${h.h >= 24 ? 'a meia-noite' : `as ${horaT71(h.h)}`}`}</b><small>{h.porque}</small></div></div>)}</>;
}

/** Quem está perto de você fica perto de você. */
function Patio71({ vida }: { vida: Vida }) {
  const t = turmaJ71(vida).slice(0, 5), j = vida.jovem71!, lados: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1.15]];
  const pos = (k: number): [number, number] => { const d = 1 - t[k].perto / 100, [sx, sy] = lados[k]; return [50 + sx * (22 + d * 16), 49 + sy * (25 + d * 9)]; };
  const b = j.briga?.map(id => t.findIndex(x => x.p.id === id));
  return (
    <div className="patio71" role="group" aria-label="A turma, mais perto ou mais longe de você">
      <svg viewBox="0 0 340 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h340v260H0z" fill="color-mix(in oklab, var(--tom) 9%, var(--superficie))" /><g fill="none" stroke="color-mix(in oklab, var(--tom) 28%, var(--superficie))" strokeWidth="3"><circle cx="170" cy="128" r="58" /><path d="M170 0v70M170 186v74M0 60h34v136H0M340 60h-34v136h34" /></g></svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {t.map((x, k) => { const [px, py] = pos(k); return x.perto >= 38 && <path key={x.p.id} d={`M50 49L${px} ${py}`} stroke="var(--tom)" strokeWidth={x.perto >= 72 ? 6 : x.perto >= 55 ? 4 : 2} vectorEffect="non-scaling-stroke" opacity=".55" />; })}
        {b && b[0] >= 0 && b[1] >= 0 && <path d={`M${pos(b[0]).join(' ')}L${pos(b[1]).join(' ')}`} stroke="var(--ruim)" strokeWidth="4" strokeDasharray="5 7" vectorEffect="non-scaling-stroke" />}
      </svg>
      <div className="patio71__q" style={{ left: '50%', top: '49%' }}><Rosto71 vida={vida} t={54} /><b>Você</b></div>
      {t.map((x, k) => { const [px, py] = pos(k); return <div key={x.p.id} className={`patio71__q${x.perto < 38 ? ' patio71__q--longe' : ''}`} style={{ left: `${px}%`, top: `${py}%` }}><Rosto71 vida={vida} p={x.p} t={48} /><b>{x.p.nome}</b></div>; })}
    </div>
  );
}

const DESENHOS: Record<string, ReactNode> = {
  voz: <path d="M14 8a5 5 0 0 1 10 0v7a5 5 0 0 1-10 0zM10 15a9 9 0 0 0 18 0M19 24v8M13 32h12" />,
  corda: <path d="M27 5l6 6M30 8L18 20M18 17c-3-3-7-1-7 3-5 0-7 5-4 9s8 3 10-2c4 0 6-4 3-7z" />,
  tambor: <path d="M8 17h22v13H8zM8 22h22M5 11h10M24 9h10M10 11v6M29 9v8" />,
  sopro: <path d="M6 24c10 4 16-2 20-12l5 2c-5 14-14 20-25 16zM27 6l6 3M14 24v-5M20 20v-5" />
};
const desenhoDe = (i: { id: string; canta?: true }) => DESENHOS[i.canta ? 'voz' : /bat|ritmo|tambor|pandeiro|surdo|perc|caixa/.test(i.id) ? 'tambor' : /flauta|gaita|sanfona|sopro|trompete|teclad|piano/.test(i.id) ? 'sopro' : 'corda'];
function Palco71({ vida, f, p, sel, tocar, luz = 0 }: { vida: Vida; f: Festival71; p: string[]; sel?: number; tocar?: (k: number) => void; luz?: number }) {
  const inst = conjunto71(anoDe(f.t), paisDaVida(vida)).i;
  return (
    <div className="palco71">
      <svg className="palco71__luz" viewBox="0 0 340 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h340v170H0z" fill="#241d33" />{[40, 128, 212, 300].map((x, k) => k < luz && <path key={x} d={`M${x} 0L${x - 48} 170H${x + 48}Z`} fill={['#ffd97a', '#ff9ec2', '#8fd3ff', '#b8f29b'][k]} opacity=".3" />)}<path d="M0 138h340v32H0z" fill="#5b4030" /></svg>
      <div className="palco71__g">{inst.map((i, k) => {
        const quem = p[k] === 'eu' ? undefined : vida.pessoas[p[k]], nome = p[k] === 'eu' ? 'Você' : quem?.nome ?? '';
        const d = <><Rosto71 vida={vida} p={quem} t={50} /><svg viewBox="0 0 38 36" width="32" height="30" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{desenhoDe(i)}</svg><span>{nome}</span><small>{i.nome}</small></>;
        return tocar ? <button type="button" key={i.id} aria-pressed={sel === k} onClick={() => tocar(k)}>{d}</button> : <div key={i.id}>{d}</div>;
      })}</div>
    </div>
  );
}

function Formar({ vida, agir, f }: P & { f: Festival71 }) {
  const t = turmaJ71(vida), inst = conjunto71(anoDe(f.t), paisDaVida(vida)).i, c = contextoJ71(vida), todos = ['eu', ...t.map(x => x.p.id)], jeito = (id: string) => t.find(x => x.p.id === id)?.jeito;
  // Começa com quem toca melhor cada coisa: dá para entregar assim, ou mexer.
  const [p, setP] = useState<string[]>(() => { const usados = new Set<string>(); return inst.map(i => { const id = todos.filter(x => !usados.has(x)).sort((a, b) => sabe71(vida, b, i.id, jeito(b)) - sabe71(vida, a, i.id, jeito(a)))[0]; usados.add(id); return id; }); });
  const [sel, setSel] = useState(0), [mus, setMus] = useState<'cover' | 'nossa'>('cover');
  const por = (id: string) => setP(a => { const m = [...a], de = m.indexOf(id); if (de >= 0) m[de] = m[sel]; m[sel] = id; return m; });
  const fora = todos.filter(id => !p.includes(id)), nome = (id: string) => (id === 'eu' ? 'Você' : vida.pessoas[id].nome);
  return (
    <Secao titulo="Quem toca o quê">
      <Palco71 vida={vida} f={f} p={p} sel={sel} tocar={setSel} luz={2} />
      <fieldset className="escolhe71"><legend>{inst[sel].nome}: quem fica?</legend>
        {todos.map(id => <button type="button" key={id} aria-pressed={p[sel] === id} onClick={() => por(id)}><b>{nome(id)}</b><small>{nivel71(sabe71(vida, id, inst[sel].id, jeito(id)), inst[sel].canta)}</small></button>)}
      </fieldset>
      <fieldset className="escolhe71"><legend>A música</legend>
        {(['cover', 'nossa'] as const).map(k => <button type="button" key={k} aria-pressed={mus === k} onClick={() => setMus(k)}><b>{MUSICAS71[k].t(c)}</b><small>{MUSICAS71[k].s}</small></button>)}
      </fieldset>
      {fora.length > 0 && <p className="nota">{fora[0] === 'eu' ? `Você fica fora do palco e cuida ${c.ano < 1950 ? 'das cadeiras' : 'do som'}, do cartaz e das brigas.` : `${nome(fora[0])} fica de fora e vai se lembrar disso.`}</p>}
      <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'banda', p, mus })} variante="principal">Entregar a inscrição</BotaoAcao>
    </Secao>
  );
}

const cartao = (vida: Vida, x: Vista71, antes: string): Decisao68 => {
  const c = contextoJ71(vida, x.caso.a, x.caso.b), quem = x.caso.a ? vida.pessoas[x.caso.a] : undefined;
  return {
    id: `${vida.t}-${antes}${x.caso.id}`, titulo: x.t, feito: x.caso.feito?.texto,
    corpo: quem ? <div className="falas71"><Rosto71 vida={vida} p={quem} t={56} /><div><p>{x.p}</p></div></div> : <p>{x.p}</p>,
    opcoes: x.ops.map(o => ({ id: o.id, rotulo: o.r, efeito: dizerJ71(c, o.ef, o.sobre), acao: op({ acao: 'caso', id: x.caso.id, op: o.id }) }))
  };
};

/** O que dá para fazer com a tarde (a única do ano, ou a da semana do festival). */
function Tarde({ vida, agir, f }: P & { f?: Festival71 }) {
  const [ver, setVer] = useState<'' | 'gente' | 'amor'>('');
  const j = vida.jovem71!, c = contextoJ71(vida), am = j.amor ? vida.pessoas[j.amor.id] : undefined, t = turmaJ71(vida);
  if (ver === 'gente') return <Secao titulo="Com quem?"><ListaDeAcoes68 vida={vida} agir={a => { setVer(''); return agir(a); }} itens={t.map(x => ({ id: x.p.id, rotulo: x.p.nome, sobre: `${palavraPerto(x.perto)}. ${cap71(jeitoJ71(x.jeito).f(dita71(vida, x.p)))}`, acao: op({ acao: 'tarde', oque: 'gente', com: x.p.id }) }))} /><div className="botoes71"><button type="button" className="botao botao--discreto" onClick={() => setVer('')}>Pensar em outra coisa</button></div></Secao>;
  if (ver === 'amor' && am) return <Secao titulo={`Chegar perto de ${am.nome}`}><p>{cap71(jeitoJ71(t.find(x => x.p.id === am.id)?.jeito ?? '').f(dita71(vida, am)))}.</p><ListaDeAcoes68 vida={vida} agir={a => { setVer(''); return agir(a); }} itens={(Object.keys(GESTOS71) as Gesto71[]).filter(g => !j.amor!.gestos.includes(g)).map(g => ({ id: g, rotulo: GESTOS71[g].r(c), sobre: GESTOS71[g].sobre, acao: op({ acao: 'tarde', oque: 'gesto', gesto: g }) }))} /><div className="botoes71"><button type="button" className="botao botao--discreto" onClick={() => setVer('')}>Hoje, não</button></div></Secao>;
  const casa = ajudaEmCasa71(c), sai = saida71(c), e = f?.banda ? ensaio71(vida) : undefined, itens: AcaoDaLista68[] = [
    ...(e ? [{ id: 'ensaiar', rotulo: `Ensaiar ${ondeEnsaia71(c)}`, sobre: e.falta ? `${e.falta.nome} anda longe e deve faltar` : e.meio ? 'Você sai no meio, por causa da hora' : e.briga ? 'Dois da banda não se falam' : 'A música melhora', acao: op({ acao: 'tarde', oque: 'ensaiar' }) }] : []),
    ...(c.escola ? [{ id: 'estudar', rotulo: 'Estudar', sobre: 'A escola melhora; cansa um pouco', acao: op({ acao: 'tarde', oque: 'estudar' }) }] : []),
    ...(casa ? [{ id: 'casa', rotulo: casa.r, sobre: dizerJ71(casa.ef.a && c.outro ? { ...c, a: { ...c.a, n: chama71(vida, c.outro) } } : c, casa.ef), acao: op({ acao: 'tarde', oque: 'casa' }) }] : []),
    { id: 'saida', rotulo: sai.r, sobre: 'A turma toda se aproxima', acao: op({ acao: 'tarde', oque: 'saida' }) }
  ];
  return (
    <Secao titulo={f ? 'A sua tarde desta semana' : 'Uma tarde deste ano'}>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={itens} />
      <div className="botoes71">
        <button type="button" className="botao botao--secundario" onClick={() => setVer('gente')}>Passar a tarde com uma pessoa</button>
        {am && <button type="button" className="botao botao--secundario" onClick={() => setVer('amor')}>Chegar perto de {am.nome}</button>}
      </div>
    </Secao>
  );
}

function NoFestival({ vida, agir, f }: P & { f: Festival71 }) {
  const c = contextoJ71(vida), fe = festaDe71(vida);
  if (f.fase === 'formar') return <Formar vida={vida} agir={agir} f={f} />;
  if (f.fase === 'palco') {
    const a = ato71(vida);
    if (!f.banda || !a) return <Secao titulo={`Hoje é ${fe.o} ${fe.curto}`}><p>Você está na plateia, com a turma. Alguém guardou um lugar com o casaco.</p><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'ato', op: 'ver' })} variante="principal">{c.ano < 1961 ? 'Ver as apresentações' : 'Ver as bandas'}</BotaoAcao></Secao>;
    const antes = f.atos.filter(x => x.texto).slice(-1)[0]?.texto;
    return <>
      <Palco71 vida={vida} f={f} p={f.banda.p} luz={f.atos.length + 1} />
      {antes && <p className="dito71" role="status">{antes}</p>}
      <Decisoes68 key={a.a.id} vida={vida} agir={agir} titulo="No palco" itens={[{ id: `${f.t}-ato-${a.a.id}`, titulo: typeof a.a.t === 'string' ? a.a.t : a.a.t(a.c), sobre: undefined, corpo: <p>{a.a.p(a.c)}</p>, opcoes: a.a.ops(a.c).map(o => ({ id: o.id, rotulo: o.r, efeito: dizAto(a.c, o), acao: op({ acao: 'ato', op: o.id }) })) }]} />
    </>;
  }
  if (f.sem === 1 && f.inscrito === undefined) return (
    <Secao titulo={fe.nome}>
      <p>{turmaJ71(vida)[0]?.p.nome} pôs o seu nome na lista antes de perguntar. A inscrição fecha hoje. São oito semanas até lá, e só acontece uma vez.</p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[
        { id: 'sim', rotulo: 'Entrar com a turma', sobre: 'Você monta o conjunto, ensaia nas tardes e decide no palco', acao: op({ acao: 'inscrever', vai: true }) },
        { id: 'nao', rotulo: 'Ficar na plateia', sobre: `As oito semanas são suas; ${turmaJ71(vida)[0]?.p.nome} se afasta um pouco`, acao: op({ acao: 'inscrever', vai: false }) }]} />
    </Secao>
  );
  const caso = verCaso71(vida, f.caso), pede = f.banda ? MUSICAS71[f.banda.mus].pede : 0, falta = SEMANAS71 - f.sem;
  return <>
    <div className="linha71"><div><b>{falta === 1 ? `${cap71(fe.o)} ${fe.curto} é na semana que vem` : `Faltam ${falta} semanas para ${fe.o} ${fe.curto}`}</b>
      {f.banda ? <><small>A música está {f.pronta >= pede ? 'pronta' : f.pronta >= pede - 20 ? 'quase lá' : 'crua'}</small><div className="barra71" aria-hidden="true"><i style={{ width: `${Math.min(100, (f.pronta / pede) * 100)}%` }} /></div></> : <small>Você vai ver da plateia.</small>}</div></div>
    {caso && <Decisoes68 key={`s${f.sem}`} vida={vida} agir={agir} titulo="Nesta semana" itens={[cartao(vida, caso, `s${f.sem}-`)]} />}
    {(!caso || caso.caso.feito) && <Tarde key={f.sem} vida={vida} agir={agir} f={f} />}
  </>;
}

function Foto({ vida, agir }: P) {
  const j = vida.jovem71!;
  if (idade(vida) !== 17 || j.foto) return null;
  const esc = !!vida.educacao.basica;
  return <Secao titulo={esc ? 'A foto da formatura' : 'A foto dos dezessete'} extra={<small className="nota">Uma só, com uma pessoa</small>}>
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[...turmaJ71(vida).map(x => ({ id: x.p.id, rotulo: x.p.nome, sobre: palavraPerto(x.perto), acao: op({ acao: 'foto', com: x.p.id }) })), ...cuidam71(vida).slice(0, 2).map(p => ({ id: p.id, rotulo: cap71(chama71(vida, p)), sobre: p.nome, acao: op({ acao: 'foto', com: p.id }) })), { id: 'ninguem', rotulo: 'Só você', sobre: 'Também é uma foto', acao: op({ acao: 'foto', com: 'ninguem' }) }]} />
  </Secao>;
}

function Agora({ vida, agir, abrirPessoa }: P) {
  const j = vida.jovem71;
  if (!j || !turmaJ71(vida).length) return <Secao titulo="A turma"><p>{vida.educacao.basica ? (anoDe(vida.t) < 1950 ? 'No recreio, sobrou lugar num banco do pátio.' : 'Na hora do intervalo, sobrou lugar numa mesa.') : vida.trabalho.atual ? 'Na saída do serviço, tem sempre um grupo na mesma esquina.' : 'Tem gente da sua idade na rua de baixo, quase toda tarde.'}</p><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'comecar' })} variante="principal">Chegar perto</BotaoAcao></Secao>;
  const f = festival71(vida), c = contextoJ71(vida), casos = casosDoAno71(vida), show = j.fest?.fase === 'fim' && j.fest.t === vida.t ? j.fest : undefined;
  if (f) return <><NoFestival vida={vida} agir={agir} abrirPessoa={abrirPessoa} f={f} />{f.fase === 'semana' && f.inscrito !== undefined && <Horas c={c} />}{f.diario.length > 0 && f.fase !== 'palco' && <Secao titulo="Até aqui"><ul className="diario71">{f.diario.slice(0, 4).map(x => <li key={x}>{x}</li>)}</ul></Secao>}</>;
  return <>
    {show && <p className="dito71" role="status">{show.diario[0]}</p>}
    {casos.length > 0 && <Decisoes68 vida={vida} agir={agir} titulo="Este ano" itens={casos.map(x => cartao(vida, x, ''))} />}
    {j.hoje?.t === vida.t && j.hoje.tarde ? <p className="dito71" role="status">{j.hoje.tarde}</p> : !show && <Tarde vida={vida} agir={agir} />}
    <Foto vida={vida} agir={agir} />
    <Horas c={c} />
  </>;
}
function Turma({ vida, agir, abrirPessoa }: P) {
  const t = turmaJ71(vida), j = vida.jovem71!, b = j.briga?.map(id => vida.pessoas[id]?.nome);
  return <>
    <Patio71 vida={vida} />
    <ul className="gente71">{t.map(x => { const d = <><Rosto71 vida={vida} p={x.p} t={48} /><span><b>{x.p.nome}{j.amor?.id === x.p.id ? ', de quem você gosta' : ''}</b><small>{cap71(jeitoJ71(x.jeito).f(dita71(vida, x.p)))}</small><small>{palavraPerto(x.perto)}</small></span></>; return <li key={x.p.id}>{abrirPessoa ? <button type="button" className="gente71__um" onClick={() => abrirPessoa(x.p.id)}>{d}</button> : <span className="gente71__um">{d}</span>}</li>; })}</ul>
    {b && <p className="dito71">{b[0]} e {b[1]} estão sem se falar.</p>}
    {t.length < 3 && <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'comecar' })} variante="secundario">Conhecer mais gente</BotaoAcao>}
  </>;
}
function EmCasa({ vida }: P) {
  const c = contextoJ71(vida), j = vida.jovem71!, conf = confianca71(vida), cs = cuidam71(vida);
  return <>
    <Horas c={c} />
    {cs.length > 0 && <ul className="gente71">{cs.slice(0, 2).map(p => { const x = vida.vinculos[p.id]?.confianca ?? conf; return <li key={p.id}><span className="gente71__um"><Rosto71 vida={vida} p={p} t={48} /><span><b>{cap71(chama71(vida, p))}</b><small>{x < 25 ? (c.ano < 1965 ? 'Confere o bolso e o barro do sapato' : 'Confere a mochila e o bolso') : x < 45 ? 'Pergunta com quem, onde e até que horas' : x < 65 ? 'Pergunta com quem' : x < 82 ? 'Dorme antes de você chegar, ou finge bem' : 'Pede a sua opinião sobre as coisas da casa'}</small></span></span></li>; })}</ul>}
    <Secao titulo="O que acham que aconteceu">{j.mentiras.length ? <ul className="diario71">{j.mentiras.map(m => <li key={m.disse}><b>{cap71(m.disse)}</b>A verdade: {m.verdade}.</li>)}</ul> : <p>A verdade. Você não está escondendo nada.</p>}</Secao>
    {j.marcas.length > 0 && <Secao titulo="O que vai com você"><ul className="diario71">{j.marcas.map(m => <li key={m.id}>{MARCAS_J71[m.id]}</li>)}</ul></Secao>}
  </>;
}

export function Jovem71(p: P) {
  const i = idade(p.vida);
  if (i < 13 || i > 17) return null;
  const comecou = !!p.vida.jovem71 && turmaJ71(p.vida).length > 0;
  const partes: Parte67<string>[] = [{ id: 'agora', rotulo: festival71(p.vida) ? `${cap71(festaDe71(p.vida).o)} ${festaDe71(p.vida).curto}` : 'Agora', ver: () => <Agora {...p} /> },
    ...(comecou ? [{ id: 'turma', rotulo: 'A turma', ver: () => <Turma {...p} /> }, { id: 'casa', rotulo: 'A confiança', ver: () => <EmCasa {...p} /> }] : [])];
  return <div className="jovem71"><Partes67 chave="jovem71" rotulo="A turma" partes={partes} padrao="agora" nivel={3} /></div>;
}

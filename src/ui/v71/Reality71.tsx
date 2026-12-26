/**
 * VIDA 71 · a tela dos três programas novos do reality: a cozinha (relógio e jurados), a ilha (acampamento e conselho) e a
 * música (curva da voz e público). Mora dentro de `v70/Reality70`, no lugar da semana antiga. Só desenho: as regras são do
 * motor, e os minutos e a curva da voz ficam aqui até a pessoa mandar.
 */
import { useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Genero, Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { paisDaVida } from '../../motor/mundo/vida';
import { rosto70 } from '../../motor/v70/dados/molde70';
import type { OpReality71, Reality71 as Temporada } from '../../motor/v71/reality71';
import { depois71, dizerFora71, lista71, nome71, vivos71, type Comum71, type Gente71 } from '../../motor/v71/reality71base';
import { casoAtual71, dizNoite71, falaDoJurado71, noite71, pede71, pratoAtual71, pratos71, type Coz71 } from '../../motor/v71/realityCozinha71';
import { JURADOS71, RIVAIS71, type Tres71 } from '../../motor/v71/dados/cozinha71dados';
import { bagagem71, cansa71, chance71, clima71, dia71, jeito71, jurados71, oficio71, PARA_ALIAR71, prova71, sitAtual71, tribo71, type Mata71 } from '../../motor/v71/realityIlha71';
import { CEU71, FORCA71, LUGARES71, TIPOS71I } from '../../motor/v71/dados/ilha71dados';
import { curvaQueCabe71, ensaios71, folego71, limpo71, musica71, somaDaCurva71, TRECHOS71, volta71, type Jeito71, type Mus71 } from '../../motor/v71/realityMusica71';
import { RIVAIS71M, TECNICOS71, type Curva71, type Pub71 } from '../../motor/v71/dados/musica71dados';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ResultadoNoLugar68, useNoAr68 } from '../v68/contexto68';
import { Medida70, Passos70 } from '../v70/pecasLar70';
import { Partes67 } from '../v67/Partes67';
import { Acampamento71, Bancada71, ETAPA_COR71, Palco71, palavra71 } from './cenas71';
import './reality71.css';

type Agir = (a: Acao) => boolean;
type P = { vida: Vida; agir: Agir };
type SemO<T> = T extends OpReality71 ? Omit<T, 'o'> : never;
const A = (op: SemO<OpReality71>): Acao => ({ tipo: 'personalizar', op: { o: 'reality71', ...op } } as Acao);
const coz = (op: Extract<OpReality71, { acao: 'cozinha' }>['op']) => A({ acao: 'cozinha', op });
const ilha = (op: Extract<OpReality71, { acao: 'ilha' }>['op']) => A({ acao: 'ilha', op });
const mus = (op: Extract<OpReality71, { acao: 'musica' }>['op']) => A({ acao: 'musica', op });
const n1 = (n: number) => n.toFixed(1).replace('.', ',');
const pes = (n: number) => `${n} ${n === 1 ? 'pessoa' : 'pessoas'}`;

/** O resultado aparece na própria tela do programa: a folha por cima não abre. */
function useNoLugar(agir: Agir): Agir {
  const lugar = useContext(ResultadoNoLugar68), noAr = useNoAr68(lugar), [n, setN] = useState(0);
  useEffect(() => { if (n) { noAr.current = false; lugar?.soltar(); } /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [n]);
  return a => { lugar?.capturar(); const deu = agir(a); if (deu) { noAr.current = true; setN(x => x + 1); } else lugar?.soltar(); return deu; };
}

const Rosto = ({ vida, t, g, tam }: { vida: Vida; t: Comum71; g: Gente71; tam: number }) => <Retrato especie={undefined} visual={rosto70(`${vida.id}-r${t.n}-${t.ano}-${g.id}`, g.genero as Genero, paisDaVida(vida))} genero={g.genero} idade={g.idade} semente={`${vida.id}-r${t.n}-${t.ano}-${g.id}`} tamanho={tam} rotulo={g.nome} />;
const Eu = ({ vida, tam }: { vida: Vida; tam: number }) => <Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente="eu" tamanho={tam} rotulo="Você" />;
const Cara = ({ vida, t, id, tam }: { vida: Vida; t: Comum71; id: string; tam: number }) => { const g = t.elenco.find(p => p.id === id); return g ? <Rosto vida={vida} t={t} g={g} tam={tam} /> : <Eu vida={vida} tam={tam} />; };
const Bloco = ({ t, extra, children }: { t?: string; extra?: ReactNode; children: ReactNode }) => <section className="bloco71">{(t || extra) && <header>{t && <h3>{t}</h3>}{extra}</header>}{children}</section>;
const Alto = ({ a, b }: { a: string; b: string }) => <div className="saldo70 alto71"><span>{a}</span>{b && <b>{b}</b>}</div>;
const Grade = ({ children, uma }: { children: ReactNode; uma?: boolean }) => <div className={`opcoes68${uma ? ' opcoes71--uma' : ''}`}>{children}</div>;
function Op({ vida, agir, r, ef, acao, rosto }: P & { r: string; ef?: ReactNode; acao: Acao; rosto?: ReactNode }) {
  return <BotaoAcao vida={vida} agir={agir} acao={acao}>{rosto ? <span className="comrosto71">{rosto}<span><b>{r}</b>{ef && <small>{ef}</small>}</span></span> : <><b>{r}</b>{ef && <small>{ef}</small>}</>}</BotaoAcao>;
}
const Segue = ({ vida, agir, acao, children }: P & { acao: Acao; children: ReactNode }) => <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={acao} variante="principal">{children}</BotaoAcao></div>;
const Medidas = ({ itens }: { itens: [string, number, string][] }) => <dl className="medes71">{itens.map(([n, v, s]) => <div key={n}><dt>{n}{s && <small className={v < 30 ? 'ruim71' : undefined}>{s}</small>}</dt><dd><Medida70 valor={v} rotulo={n} /></dd></div>)}</dl>;
const Fila = ({ children }: { children: ReactNode }) => <div className="fila71">{children}</div>;

/* ------------------------------------------------------------------ a moldura */

/** O que a VIDA 70 cuida depois de qualquer programa: as propostas da fama e quem pode ficar na vida. */
export interface Sobra71 { propostas: Decisao68[]; ficam: ReactNode; gente: number }
export function Reality71({ vida, agir: fora, sobra }: P & { sobra?: Sobra71 }) {
  const t = vida.reality71, agir = useNoLugar(fora), alto = useRef<HTMLDivElement>(null), etapa = t ? `${t.f}-${t.fase}-${t.r}` : '', antes = useRef(etapa);
  useEffect(() => { if (antes.current !== etapa) { antes.current = etapa; alto.current?.scrollIntoView?.({ block: 'start' }); } }, [etapa]);
  if (!t) return null;
  if (t.fim) return <Fim vida={vida} agir={fora} t={t} sobra={sobra} />;
  return <div className="reality71" ref={alto}>
    {t.fase === 'fora' ? <DeFora vida={vida} agir={agir} t={t} /> : t.f === 'cozinha' ? <Cozinha vida={vida} agir={agir} t={t} /> : t.f === 'ilha' ? <Ilha vida={vida} agir={agir} t={t} /> : <Musica vida={vida} agir={agir} t={t} />}
    <details className="mais71"><summary>O programa até aqui</summary>
      {t.log.length > 0 && <ul>{t.log.slice(0, 8).map((l, k) => <li key={k}>{l}</li>)}</ul>}
      <div className="saidas70"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'correr' })} variante="discreto">Deixar esta etapa correr</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'resto' })} variante="discreto">Ver como termina, sem jogar</BotaoAcao></div>
    </details>
  </div>;
}

function DeFora({ vida, agir, t }: P & { t: Temporada }) {
  const d = dizerFora71(vida, t);
  if (!d) return <Segue vida={vida} agir={agir} acao={A({ acao: 'correr' })}>Seguir</Segue>;
  const p = vida.pessoas[t.fora!.p ?? ''], antes = d.caso.onde === 'antes';
  return <>
    <Alto a={antes ? 'Antes de entrar' : 'Chegou de fora'} b="" />
    <Bloco t={d.dizer(d.caso.t)}>
      <div className="cena-p71">{p && <Retrato visual={p.visual} genero={p.genero} idade={Math.floor((vida.t - p.tNasc) / 12)} semente={p.id} especie={p.especie} tamanho={72} rotulo={p.nome} />}<p>{d.dizer(d.caso.x)}</p></div>
      {t.fora!.feito ? <><p className="dito71" role="status">{t.fora!.feito}</p><Segue vida={vida} agir={agir} acao={A({ acao: 'depois' })}>{antes ? 'Entrar no programa' : 'Voltar ao programa'}</Segue></>
        : <Grade>{d.ops.map(o => <Op key={o.k} vida={vida} agir={agir} r={o.r} ef={o.efeito} acao={A({ acao: 'fora', op: o.k })} />)}</Grade>}
    </Bloco>
  </>;
}

/** Três partes, para nenhuma passar de três telas: como terminou, o que fica na vida e o que pede resposta. */
function Fim({ vida, agir, t, sobra }: P & { t: Temporada; sobra?: Sobra71 }) {
  const f = t.fim!;
  const itens: Decisao68[] = [...depois71(vida, t).map(x => ({ id: `d71-${t.n}-${x.id}`, titulo: x.t, corpo: <p>{x.x}</p>, ...(x.feito ? { feito: x.feito } : {}), opcoes: x.ops.map(o => ({ id: String(o.k), rotulo: o.r, efeito: o.efeito, acao: A({ acao: 'apos', id: x.id, op: o.k }) })) })), ...(sobra?.propostas ?? [])], pedem = itens.filter(x => !x.feito).length;
  return <div className="reality71">
    <Partes67 nivel={3} chave={`fim71-${t.n}`} rotulo="Depois do programa" padrao="resultado" partes={[
      { id: 'resultado' as const, rotulo: 'O resultado', ver: () => <>
        <div className="cena-p71"><Eu vida={vida} tam={96} /><div><h3>{f.lugar === 1 ? 'Você venceu' : `${f.lugar}º lugar entre ${f.de}`}</h3><p role="status">{f.texto}</p></div></div>
        {t.f === 'ilha' && t.juri.length > 0 && <Bloco t="Os votos do júri"><Fila>{t.juri.map(v => <div key={v.q}><Cara vida={vida} t={t} id={v.q} tam={52} /><b>{nome71(t, v.q)}</b><small>votou em {nome71(t, v.em)}</small></div>)}</Fila></Bloco>}
        {t.f !== 'ilha' && t.fase === 'fim' && <Placar vida={vida} t={t} />}
        <details className="mais71"><summary>Como foi a temporada</summary><ul>{t.log.map((l, k) => <li key={k}>{l}</li>)}</ul></details>
      </> },
      { id: 'vida' as const, rotulo: 'O que fica', ...(sobra?.gente ? { conta: sobra.gente } : {}), ver: () => <>
        <h3>O que mudou</h3><ul className="conclui70">{f.mudou.map(m => <li key={m}>{m}</li>)}</ul>
        {sobra?.ficam}
      </> },
      ...(itens.length ? [{ id: 'propostas' as const, rotulo: 'As propostas', ...(pedem ? { conta: pedem } : {}), ver: () => <>
        <Decisoes68 vida={vida} agir={agir} titulo="Depois do programa" itens={itens} />
      </> }] : [])
    ]} />
  </div>;
}
function Placar({ vida, t }: { vida: Vida; t: Coz71 | Mus71 }) {
  const xs = t.f === 'cozinha' ? t.notas : t.votos, max = Math.max(1, ...xs.map(x => x.n)), porcento = t.f === 'musica' && t.r > 0;
  if (!xs.length) return null;
  return <ol className="placar71">{xs.map((x, k) => <li key={x.q} className={x.q === 'eu' ? 'eu71' : undefined}><span>{k + 1}</span><Cara vida={vida} t={t} id={x.q} tam={44} /><b>{x.q === 'eu' ? 'Você' : nome71(t, x.q)}</b><Medida70 valor={t.f === 'cozinha' ? x.n * 10 : (x.n / max) * 100} rotulo={nome71(t, x.q)} /><b>{t.f === 'cozinha' ? n1(x.n) : porcento ? `${x.n}%` : x.n}</b>{t.f === 'cozinha' && x.q === t.sai && <small className="ruim71">Sai hoje</small>}</li>)}</ol>;
}

/* ------------------------------------------------------------------ a cozinha */

const ETAPAS = [['Preparo', 'Cortar, temperar, deixar pronto'], ['Fogo', 'Nem menos, nem mais'], ['Montagem', 'O que o jurado vê primeiro']];
function Cozinha({ vida, agir, t }: P & { t: Coz71 }) {
  const N = noite71(t), diz = dizNoite71(vida, t), p = pratoAtual71(vida, t), vs = vivos71(t);
  return <>
    <Alto a={`Noite ${t.r + 1} de 4: ${N.t}`} b={`${vs.length + 1} na disputa`} />
    <Passos70 passos={['Prato', 'Relógio', 'Imprevisto', 'Jurados']} atual={{ fora: 0, dupla: 0, prato: 0, tempo: 1, caso: 2, notas: 3, fim: 3 }[t.fase]} />
    {t.fase === 'dupla' && <Bloco t="A dupla"><p>{diz} Com quem você divide a bancada?</p><Grade>{vs.map(q => <Op key={q.id} vida={vida} agir={agir} r={q.nome} ef={<>{RIVAIS71[q.tipo].diz}.{q.conf < 35 ? ' Não confia em você: ajuda pela metade.' : ''}</>} rosto={<Rosto vida={vida} t={t} g={q} tam={52} />} acao={coz({ acao: 'dupla', quem: q.id })} />)}</Grade></Bloco>}
    {t.fase === 'prato' && <>
      <Bloco t={t.dupla ? `Você e ${nome71(t, t.dupla)}. O que sai?` : 'O prato'}>{!t.dupla && <p>{diz}</p>}<Grade uma>{pratos71(vida, t).map((x, k) => { const q = pede71(t, x), tot = q[0] + q[1] + q[2]; return <Op key={k} vida={vida} agir={agir} r={x.n} ef={<>{x.d}<span className={tot > t.mins ? 'aperta71' : undefined}>Pede {tot} minutos. Você tem {t.mins}{tot > t.mins ? ': vai faltar em algum lugar' : tot <= t.mins - 10 ? ': sobra folga' : ''}.</span></>} acao={coz({ acao: 'prato', k })} />; })}</Grade></Bloco>
      <Bloco t="Quem prova"><div className="dois71">{t.jurados.map(j => <div className="pes71" key={j.id}><Rosto vida={vida} t={t} g={j} tam={48} /><span><b>{j.nome}</b><small>{JURADOS71[j.tipo].s}</small></span></div>)}</div></Bloco>
      {t.r === 0 && <Bloco t="Quem cozinha com você"><Fila>{vs.map(q => <div key={q.id}><Rosto vida={vida} t={t} g={q} tam={56} /><b>{q.nome}</b><small>{RIVAIS71[q.tipo].s}</small></div>)}</Fila></Bloco>}
    </>}
    {t.fase === 'tempo' && p && <Relogio key={`${t.r}-${t.prato}`} vida={vida} agir={agir} t={t} />}
    {t.fase === 'caso' && p && <Caso vida={vida} agir={agir} t={t} />}
    {t.fase === 'notas' && <Notas vida={vida} agir={agir} t={t} />}
  </>;
}
function Relogio({ vida, agir, t }: P & { t: Coz71 }) {
  const p = pratoAtual71(vida, t)!, pede = pede71(t, p), [m, setM] = useState<Tres71>(t.t), soma = m[0] + m[1] + m[2], sobra = t.mins - soma;
  const mexe = (k: number, d: number) => setM(x => x.map((y, j) => (j === k ? y + d : y)) as Tres71);
  return <><Bancada71 tempo={m} pede={pede} cor={p.cor} total={t.mins} />
    <Bloco t={p.n} extra={<small>{t.mins} minutos{t.mins > 60 ? ', com os que você ganhou' : t.mins < 60 ? ', menos os que você perdeu' : ''}</small>}>
      {ETAPAS.map(([n, s], k) => { const x = m[k], q = pede[k], bom = k === 1 ? x === q : x >= q; return <div className="passo71" key={n}>
        <span className="passo71__t"><i style={{ background: ETAPA_COR71[k] }} /><b>{n}</b><small>{s}. Pede {q}.</small></span>
        <span className="passo71__c"><button type="button" className="botao" aria-label={`Menos 5 minutos de ${n}`} disabled={x <= 5} onClick={() => mexe(k, -5)}>−</button><b aria-live="polite">{x}</b><button type="button" className="botao" aria-label={`Mais 5 minutos de ${n}`} disabled={sobra < 5} onClick={() => mexe(k, 5)}>+</button></span>
        <small className={bom ? 'bom71' : 'ruim71'}>{k === 1 ? (x < q ? `Cru: faltam ${q - x}` : x > q ? `Passa do ponto: ${x - q} a mais` : 'No ponto') : bom ? 'Dá e sobra' : `Corrido: faltam ${q - x}`}</small></div>; })}
      <p className="nota">{sobra > 0 ? `${sobra} minutos de folga. Se algo der errado, eles pagam.` : 'Sem folga. Se algo der errado, sai da montagem.'}</p>
      <div className="segue71"><BotaoAcao vida={vida} agir={agir} acao={coz({ acao: 'trocar' })}>Trocar de prato</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={coz({ acao: 'tempo', t: m })} variante="principal">Valendo</BotaoAcao></div>
    </Bloco></>;
}
function Caso({ vida, agir, t }: P & { t: Coz71 }) {
  const c = casoAtual71(vida, t), p = pratoAtual71(vida, t)!;
  if (!c) return null;
  return <><Bancada71 tempo={t.t} pede={pede71(t, p)} cor={p.cor} total={t.mins} /><Bloco t={c.t}><Grade>{c.ops.map(o => <Op key={o.k} vida={vida} agir={agir} r={o.r} ef={o.nao ? undefined : o.ef} acao={coz({ acao: 'caso', op: o.k })} />)}</Grade></Bloco></>;
}
function Notas({ vida, agir, t }: P & { t: Coz71 }) {
  const eu = t.notas.find(x => x.q === 'eu')!, final = t.r === 3;
  return <>
    {t.caso?.feito && <p className="dito71" role="status">{t.caso.feito}</p>}
    <Bloco>{t.jurados.map((j, k) => <div className="pes71" key={j.id}><Rosto vida={vida} t={t} g={j} tam={56} /><span><b>{j.nome}: {n1(k ? eu.b! : eu.a!)}</b><span>"{falaDoJurado71(t, k as 0 | 1)}"</span></span></div>)}</Bloco>
    <Bloco t={final ? 'O resultado' : 'A noite'}><Placar vida={vida} t={t} />
      <p>{t.sai === 'eu' ? `A sua nota foi a menor. ${t.jurados[1].nome} apertou a sua mão, o que quase nunca acontece.` : final ? '' : t.salvou && t.notas[t.notas.length - 1].q === 'eu' ? `A sua nota foi a menor, mas o público votou para você ficar. ${nome71(t, t.sai)} sai. Isso só acontece uma vez.` : t.notas[0].q === 'eu' ? `${nome71(t, t.sai)} sai. Você venceu a noite e ganha cinco minutos na próxima.` : `${nome71(t, t.sai)} sai. Você fica.`}</p>
      <Segue vida={vida} agir={agir} acao={coz({ acao: 'seguir' })}>{t.sai === 'eu' ? 'Tirar o avental' : final ? 'Ouvir o nome' : 'Seguir'}</Segue></Bloco>
  </>;
}

/* ------------------------------------------------------------------ a ilha */

function Ilha({ vida, agir, t }: P & { t: Mata71 }) {
  const gente = tribo71(t), L = LUGARES71[t.lugar], pv = prova71(t);
  const med: [string, number, string][] = [['Água', t.agua, palavra71(t.agua, 'pouca', 'média', 'boa')], ['Fogo', t.fogo, palavra71(t.fogo, 'fraco', 'médio', 'bom')], ['Comida', t.comida, palavra71(t.comida, 'pouca', 'média', 'boa')], ['Abrigo', t.abrigo, palavra71(t.abrigo, 'fraco', 'médio', 'bom')], ['Corpo', t.en, palavra71(t.en, 'no limite', 'cansaço', 'forte')]];
  const s = sitAtual71(vida, t);
  return <>
    <Alto a={`Dia ${dia71(t)} de 15`} b={t.junta ? `Uma tribo só, ${pes(gente.length + 1)}` : `Sua tribo: ${gente.length + 1}. A outra: ${t.outra.length}`} />
    <Acampamento71 m={t} />
    {t.r === 0 && t.fase === 'campo' && t.feitas.length === 0 && t.ac === 3 && <><p><b>{L.t}.</b> {L.s}</p><p className="nota">{bagagem71(vida, t).join(' ')}</p></>}
    {['campo', 'sit', 'noite', 'prova'].includes(t.fase) && <Medidas itens={med} />}
    {t.fase === 'sit' && s && <Bloco t={s.t}><div className="cena-p71"><Cara vida={vida} t={t} id={t.sit!.k} tam={60} /><p>{s.x}</p></div><Grade>{s.ops.map(o => <Op key={o.k} vida={vida} agir={agir} r={o.r} ef={o.ef} acao={ilha({ acao: 'sit', op: o.k })} />)}</Grade></Bloco>}
    {t.fase === 'campo' && <Campo vida={vida} agir={agir} t={t} />}
    {t.fase === 'noite' && <Bloco t="A noite"><ul className="conclui70">{t.aviso.map(a => <li key={a}>{a}</li>)}</ul><Segue vida={vida} agir={agir} acao={ilha({ acao: 'irprova' })}>Ir para a prova</Segue></Bloco>}
    {t.fase === 'prova' && <Bloco t={pv.t}><p>{pv.s} Aqui {FORCA71[pv.forca].diz}, {jeito71(vida, t)}.</p><Grade>
      <Op vida={vida} agir={agir} r="Dar tudo" ef={`Chance de ${chance71(vida, t, 16)}%. Cansa muito.`} acao={ilha({ acao: 'prova', como: 'tudo' })} />
      <Op vida={vida} agir={agir} r="Ir no ritmo" ef={`Chance de ${chance71(vida, t, 0)}%. Cansa pouco.`} acao={ilha({ acao: 'prova', como: 'calma' })} />
      <Op vida={vida} agir={agir} r={t.junta ? 'Soltar logo, com cara de pena' : 'Deixar os outros na frente'} ef={t.junta ? 'Sem chance hoje. Ninguém vê você como ameaça.' : `Chance de ${chance71(vida, t, -14)}%. Você se poupa.`} acao={ilha({ acao: 'prova', como: 'poupar' })} />
    </Grade></Bloco>}
    {t.fase === 'resultado' && <Bloco t={t.imune === 'tribo' ? 'Vocês dormem tranquilos' : 'Hoje tem conselho'}><p role="status">{t.aviso[0]}</p>{t.imune === 'tribo' ? <Segue vida={vida} agir={agir} acao={ilha({ acao: 'adiante' })}>Mais três dias</Segue> : <Segue vida={vida} agir={agir} acao={ilha({ acao: 'conselho' })}>Pegar a tocha</Segue>}</Bloco>}
    {t.fase === 'conselho' && <Conselho vida={vida} agir={agir} t={t} />}
    {t.fase === 'votos' && <Bloco t={t.sai === 'eu' ? 'A sua tocha se apaga' : `${nome71(t, t.sai)} sai da ilha`}>
      <ul className="votos71">{t.votos.map((x, k) => <li key={x.de} style={{ animationDelay: `${k * 0.35}s` }}><Cara vida={vida} t={t} id={x.de} tam={40} /><span>{x.de === 'eu' ? 'Você' : nome71(t, x.de)}</span><b className={x.em === 'eu' ? 'ruim71' : undefined}>{x.em === 'eu' ? 'Você' : nome71(t, x.em)}{x.em === 'eu' && t.anulou ? ' (não vale)' : ''}</b></li>)}</ul>
      {t.anulou && <p>{t.votos.some(x => x.em === 'eu') ? 'O amuleto anulou os votos contra você. Fez-se um silêncio enorme.' : 'Você usou o amuleto e ninguém tinha votado em você. Todos viram.'}</p>}
      <Segue vida={vida} agir={agir} acao={ilha({ acao: 'adiante' })}>{t.sai === 'eu' ? 'Sair pela trilha' : 'Voltar ao acampamento'}</Segue></Bloco>}
    {t.fase === 'juri' && <Bloco t={`Diante do júri: ${lista71(['você', ...gente.map(p => p.nome)])}`}><p>Quem saiu agora decide, e espera o que você tem a dizer.</p>
      <Fila>{jurados71(t).map(q => <div key={q.id}><Rosto vida={vida} t={t} g={q} tam={52} /><b>{q.nome}</b><small>{q.conf > 55 ? 'Olha para você' : q.conf < 36 ? 'Olha para o chão' : 'Escuta'}</small></div>)}</Fila>
      <Grade><Op vida={vida} agir={agir} r="Assumir o jogo que fez" ef="Pesa cada prova vencida e cada aliança" acao={ilha({ acao: 'juri', tom: 'assume' })} /><Op vida={vida} agir={agir} r="Agradecer a cada um, pelo nome" ef="Aquece um pouco todo mundo" acao={ilha({ acao: 'juri', tom: 'agradece' })} /><Op vida={vida} agir={agir} r="Apontar o erro dos outros finalistas" ef="Funciona com quem já gosta de você" acao={ilha({ acao: 'juri', tom: 'acusa' })} /></Grade></Bloco>}
  </>;
}
function Campo({ vida, agir, t }: P & { t: Mata71 }) {
  const [tribo, setTribo] = useState(false);
  const L = LUGARES71[t.lugar], o = oficio71(vida, t), T = (que: Parameters<typeof ilha>[0] extends infer X ? X extends { acao: 'tarefa'; que: infer Q } ? Q : never : never) => ilha({ acao: 'tarefa', que });
  return <>
    <Bloco t="O que você faz" extra={<small>{t.ac > 0 ? `${t.ac} ${t.ac > 1 ? 'tarefas' : 'tarefa'} antes da noite` : 'Anoiteceu'}</small>}>
      {t.aviso[0] && <p className="dito71" role="status">{t.aviso[0]}</p>}<p className="nota">{CEU71[clima71(t)]}.{t.ac > 0 && !tribo && ` Cada trabalho ${cansa71(vida, t).toLowerCase()}`}</p>
      {t.ac > 0 && <div className="modos71" role="group" aria-label="Trabalho ou conversa"><button type="button" className="ficha71" aria-pressed={!tribo} onClick={() => setTribo(false)}>Trabalhar</button><button type="button" className="ficha71" aria-pressed={tribo} onClick={() => setTribo(true)}>Falar com a tribo</button></div>}
      {t.ac > 0 ? !tribo && <div className="opcoes68 tarefas71">
        <Op vida={vida} agir={agir} r="Buscar água" ef="Enche boa parte do balde" acao={T('agua')} />
        <Op vida={vida} agir={agir} r={t.fogo > 0 ? 'Juntar lenha' : 'Acender o fogo'} ef={t.fogo > 0 ? 'O fogo dura a noite' : 'Ferve a água e junta as pessoas'} acao={T('fogo')} />
        <Op vida={vida} agir={agir} r={L.pesca} ef={L.comida[0] < 10 ? 'Pode vir muito ou nada' : 'Quase sempre vem alguma coisa'} acao={T('pescar')} />
        <Op vida={vida} agir={agir} r="Reforçar o abrigo" ef="Protege da chuva e do vento" acao={T('abrigo')} />
        <Op vida={vida} agir={agir} r="Dormir um pouco" ef={t.en < 45 ? 'Recupera o corpo' : 'Recupera; os outros reparam'} acao={T('dormir')} />
        {!t.amuleto && <Op vida={vida} agir={agir} r="Procurar o amuleto" ef="Livra de um conselho. 38% de achar" acao={T('amuleto')} />}
        {o && !t.feitas.includes('oficio') && <Op vida={vida} agir={agir} r={o.r} ef={o.ef} acao={T('oficio')} />}
      </div> : <Segue vida={vida} agir={agir} acao={ilha({ acao: 'noite' })}>Deixar a noite cair</Segue>}
      {t.amuleto && <p className="nota">Você tem o amuleto, {L.amuleto}. Ninguém sabe.</p>}
    </Bloco>
    {t.ac > 0 && tribo && <Bloco t={t.junta ? 'A tribo' : 'A sua tribo'} extra={<small>Conversar gasta uma tarefa</small>}>{tribo71(t).map(q => { const a = t.ali.includes(q.id); return <div className="pes71 pes71--acao" key={q.id}><Rosto vida={vida} t={t} g={q} tam={48} /><span><b>{q.nome}</b><small>{TIPOS71I[q.tipo].s}. {a ? 'Vota com você' : q.conf >= PARA_ALIAR71 ? 'Confia em você' : q.conf < 36 ? 'Votaria em você' : 'Não decidiu'}</small><Medida70 valor={q.conf} rotulo={`Quanto ${q.nome} confia em você`} /></span>{!a && <BotaoAcao vida={vida} agir={agir} acao={ilha(q.conf >= PARA_ALIAR71 ? { acao: 'aliar', quem: q.id } : { acao: 'conversar', quem: q.id })}>{q.conf >= PARA_ALIAR71 ? 'Aliar' : 'Conversar'}<span className="so-leitor71"> com {q.nome}</span></BotaoAcao>}</div>; })}</Bloco>}
  </>;
}
function Conselho({ vida, agir, t }: P & { t: Mata71 }) {
  const [usa, setUsa] = useState(false), gente = tribo71(t), contra = gente.filter(q => q.conf < 36 && !t.ali.includes(q.id)), pode = t.amuleto && t.imune !== 'eu';
  return <Bloco t="Em quem você vota?">
    <p>{contra.length ? `${lista71(contra.map(q => q.nome))} ${contra.length > 1 ? 'evitam' : 'evita'} o seu olhar.` : 'Ninguém parece ter você na cabeça. Parece.'}{t.imune === 'eu' ? ' Você está imune.' : t.imune ? ` ${nome71(t, t.imune)} está imune.` : ''}</p>
    {pode && <button type="button" className="ficha71" aria-pressed={usa} onClick={() => setUsa(x => !x)}>Usar o amuleto hoje: votos em você não valem</button>}
    <Grade>{gente.filter(q => q.id !== t.imune).map(q => <Op key={q.id} vida={vida} agir={agir} r={q.nome} ef={t.ali.includes(q.id) ? 'É da sua aliança' : TIPOS71I[q.tipo].s} rosto={<Rosto vida={vida} t={t} g={q} tam={52} />} acao={ilha({ acao: 'votar', quem: q.id, usa: usa && pode })} />)}</Grade>
    {t.ali.length > 0 && <p className="nota">{lista71(t.ali.map(q => nome71(t, q)))} {t.ali.length > 1 ? 'votam' : 'vota'} com você.</p>}
  </Bloco>;
}

/* ------------------------------------------------------------------ a música */

const NIVEIS: [1 | 2 | 3, string][] = [[1, 'Baixinho'], [2, 'Voz cheia'], [3, 'Agudo']], PUBLICO: Record<Pub71, string> = { jov: 'os jovens', fam: 'as famílias', ent: 'quem entende' };
const JEITOS: [Jeito71, string, string][] = [['dividir', 'Dividir os versos', 'Justo com as duas vozes.'], ['tomar', 'Tomar o refrão', 'Impressiona quem julga; o público torce o nariz.'], ['abrir', 'Fazer a segunda voz', 'Pontua menos; o público ama, e a outra pessoa não esquece.']];
function Musica({ vida, agir, t }: P & { t: Mus71 }) {
  const u = t.ultima, V = volta71(t), rival = t.elenco[0], tec = t.jurados.find(j => j.id === t.tecnico), aud = t.fase === 'audicao' || t.fase === 'viraram';
  const estado = t.tecnico ? <Medidas itens={[['Voz', t.voz, palavra71(t.voz, 'rouca', 'gasta', 'inteira')], ['Técnica', t.tec, palavra71(t.tec, 'crua', 'boa', 'afiada')], ['Jovens', t.p3.jov, ''], ['Famílias', t.p3.fam, ''], ['Quem entende', t.p3.ent, '']]} /> : null;
  const mostra = u && <Palco71 curva={u.curva} falhas={u.falhas} {...(aud ? { viradas: t.jurados.flatMap((j, k) => (t.virou.includes(j.id) ? [k] : [])) } : {})} rotulo={aud ? `${t.virou.length} de 3 cadeiras viraram.` : 'Como saiu a sua voz.'} />;
  const sai = t.votos[t.votos.length - 1]?.q;
  return <>
    <Alto a={aud ? 'Audição às cegas' : t.fase === 'treino' ? ['Antes da batalha', 'Antes da semifinal', 'Antes da final'][t.r] : V?.t ?? 'A batalha'} b={tec ? `Time de ${tec.nome}` : 'Três cadeiras de costas'} />
    <Passos70 passos={['Audição', 'Batalha', 'Semifinal', 'Final']} atual={aud ? 0 : t.r + 1} />
    {t.fase === 'audicao' && <Cantar key={`a${t.usadas.length}`} vida={vida} agir={agir} t={t} titulo={t.segunda ? 'A segunda chance' : 'O que você canta?'} bot="Cantar" antes={<><Bloco t="Quem está de costas"><Fila>{t.jurados.map(j => <div key={j.id}><Rosto vida={vida} t={t} g={j} tam={56} /><b>{j.nome}</b><small>{TECNICOS71[j.tipo].gosta}</small></div>)}</Fila></Bloco></>} />}
    {t.fase === 'viraram' && <>{mostra}<Bloco t={t.virou.length ? `${t.virou.length} ${t.virou.length > 1 ? 'cadeiras viraram' : 'cadeira virou'}` : 'Nenhuma cadeira virou'}><p role="status">{t.aviso}</p>
      {t.virou.length ? <><p>Agora quem escolhe é você.</p><Grade>{t.jurados.filter(j => t.virou.includes(j.id)).map(j => <Op key={j.id} vida={vida} agir={agir} r={j.nome} ef={`${TECNICOS71[j.tipo].s}. ${TECNICOS71[j.tipo].diz}.`} rosto={<Rosto vida={vida} t={t} g={j} tam={56} />} acao={mus({ acao: 'tecnico', quem: j.id })} />)}</Grade></>
        : <Grade>{!t.segunda && <Op vida={vida} agir={agir} r="Cantar outra, à capela" ef="É a última chance, e a voz já está mais gasta" acao={mus({ acao: 'segunda' })} />}<Op vida={vida} agir={agir} r="Agradecer e sair" ef="O programa termina aqui para você" acao={mus({ acao: 'sair' })} /></Grade>}</Bloco></>}
    {t.fase === 'treino' && <>{estado}<Bloco t="A semana de ensaio" extra={<small>{t.ac > 0 ? `Você ainda faz ${t.ac} ${t.ac > 1 ? 'coisas' : 'coisa'}` : 'É hoje'}</small>}>{t.aviso && <p className="dito71" role="status">{t.aviso}</p>}
      {t.ac > 0 ? <Grade>{ensaios71(vida, t).filter(e => !t.feitos.includes(e.id)).map(e => <Op key={e.id} vida={vida} agir={agir} r={e.r} ef={e.ef} acao={mus({ acao: 'ensaio', id: e.id })} />)}</Grade> : <><p>{t.r === 0 ? `Você e ${rival.nome}, no mesmo palco, com a mesma música.` : V?.s}</p><Segue vida={vida} agir={agir} acao={mus({ acao: 'subir' })}>{t.r === 0 ? 'Subir ao palco' : 'Entrar ao vivo'}</Segue></>}</Bloco></>}
    {t.fase === 'batalha' && <Cantar vida={vida} agir={agir} t={t} titulo="Que música vocês dividem?" bot={`Cantar com ${rival.nome}`} dupla={rival} antes={<Bloco><div className="pes71"><Rosto vida={vida} t={t} g={rival} tam={56} /><span><b>Contra {rival.nome}</b><small>{RIVAIS71M[rival.tipo].s}. Só uma pessoa segue no time.</small></span></div></Bloco>} />}
    {t.fase === 'vivo' && <Cantar vida={vida} agir={agir} t={t} titulo={t.r === 2 ? 'A última música' : 'O que você canta ao vivo?'} bot="Cantar ao vivo" antes={<>{estado}<p>{V?.s}</p></>} />}
    {t.fase === 'resBat' && <>{mostra}<Bloco t={t.venceu ? 'Você fica' : t.salvo ? `${tec!.nome} apertou o botão` : `${rival.nome} fica`}><p role="status">{t.aviso}</p><Placar vida={vida} t={t} />
      <p>{t.venceu ? `${rival.nome} abraçou você antes de sair do palco.` : t.salvo ? `Você perdeu a batalha, mas ${tec!.nome}, que já tinha virado a cadeira na audição, levou você para o outro time.` : 'Ninguém mais tinha virado a cadeira para você. Não houve quem salvasse.'}</p>
      <Segue vida={vida} agir={agir} acao={mus(t.venceu || t.salvo ? { acao: 'seguir' } : { acao: 'sair' })}>{t.venceu || t.salvo ? 'Seguir no programa' : 'Sair do palco'}</Segue></Bloco></>}
    {t.fase === 'resVivo' && <>{mostra}<Bloco t={t.r === 2 ? 'O país votou' : 'Uma das quatro pessoas sai'}><p role="status">{t.aviso}</p><Placar vida={vida} t={t} /><Segue vida={vida} agir={agir} acao={mus({ acao: 'seguir' })}>{t.r === 2 ? 'Ouvir o resultado' : sai === 'eu' ? 'Despedir-se' : `${nome71(t, sai)} sai. Ir para a final`}</Segue></Bloco></>}
  </>;
}
function Cantar({ vida, agir, t, titulo, bot, antes, dupla }: P & { t: Mus71; titulo: string; bot: string; antes: ReactNode; dupla?: Gente71 }) {
  const [m, setM] = useState<number | null>(null), [curva, setCurva] = useState<Curva71>([1, 1, 1, 1]), [jeito, setJeito] = useState<Jeito71 | ''>('');
  const tem = folego71(t), gasto = somaDaCurva71(curva), tec = t.jurados.find(j => j.id === t.tecnico);
  if (m === null) return <>{antes}<Bloco t={titulo} extra={<small>Cada música, uma vez só</small>}><div className="escolhas71">{t.musicas.map((_, k) => k).filter(k => !t.usadas.includes(k)).map(k => { const M = musica71(t, k); return <button type="button" key={k} onClick={() => { setM(k); setCurva([1, 1, 1, 1]); }}><b>{M.n}</b><small>{M.g[0].toUpperCase() + M.g.slice(1)}. Agrada {lista71((Object.keys(M.pub) as Pub71[]).map(x => PUBLICO[x]))}</small></button>; })}</div></Bloco></>;
  const M = musica71(t, m);
  return <><Palco71 curva={curva} falhas={[]} {...(t.fase === 'audicao' ? { viradas: [] } : {})} {...(t.tecnico ? { guia: M.pede } : {})} rotulo={`A curva da sua voz em ${M.n}: ${curva.map((n, k) => `${TRECHOS71[k]} ${NIVEIS[n - 1][1]}`).join(', ')}.`} />
    <Bloco t={`"${M.n}"`} extra={<button type="button" className="ficha71" onClick={() => setM(null)}>Trocar de música</button>}>
      <p>{M.diz}{tec ? ` ${tec.nome} riscou o caminho no palco.` : ''}</p>
      {dupla && <div className="trecho71" role="group" aria-label={`Com ${dupla.nome}`}><b>Com {dupla.nome}</b><div>{JEITOS.map(([i, r]) => <button type="button" className="ficha71" key={i} aria-pressed={jeito === i} onClick={() => setJeito(i)}>{r}</button>)}</div>{jeito && <small>{JEITOS.find(j => j[0] === jeito)![2]}</small>}</div>}
      {TRECHOS71.map((x, k) => <div className="trecho71" key={x} role="group" aria-label={x}><b>{x}</b><div>{NIVEIS.map(([n, r]) => <button type="button" className="ficha71" key={n} aria-pressed={curva[k] === n} disabled={curva[k] !== n && gasto - curva[k] + n > tem} onClick={() => setCurva(c => c.map((y, j) => (j === k ? n : y)) as Curva71)}>{r}</button>)}</div></div>)}
      <div className="saldo70"><span>Fôlego: {gasto} de {tem}</span><small>Cada agudo sai limpo em {limpo71(t)}% das vezes</small></div>
      <div className="segue71">{t.tecnico && <button type="button" className="ficha71" onClick={() => setCurva(curvaQueCabe71(t, m))}>Seguir o caminho riscado</button>}<BotaoAcao vida={vida} agir={agir} acao={mus({ acao: 'cantar', m, curva, ...(jeito ? { jeito } : {}) })} variante="principal">{bot}</BotaoAcao></div>
    </Bloco></>;
}

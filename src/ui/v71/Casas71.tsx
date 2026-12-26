/** VIDA 71 · a tela: as duas casas. A decisão primeiro; a noite de cada um no desenho; a semana, o dinheiro, as datas, a gente nova. */
import { useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import { disponibilidade } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { podeTentar } from '../../motor/plausibilidade';
import { idade, idadePessoa, parceiro } from '../../motor/nucleo';
import { listaNatural } from '../../motor/texto';
import { nomeLugar } from '../../motor/dados/lugares';
import { cap70 } from '../../motor/v70/efeitos70';
import type { Visita71 } from '../../motor/sistemas/pensao71';
import { DIA71, DIAL71, DIAS71, noitesCa71, trocas71 } from '../../motor/v71/casasSemana71';
import { arcos71, assuntosParaConversar71, casosNaTela71, contaDoArco71, contexto71, conversa71, conversouNesteAno71, festas71, frasesDaSemana71, lugaresParaConversar71, menores71, modoDe71, NOME_VISITA71, PERTO71, semJuiz71, sente71, tom71, tomEmPalavras71, vezDoAno71, visitasDoModo71 } from '../../motor/v71/casas71';
import type { Arco71, C71, Data71, Dinheiro71, OpCasas71, Proposta71, QualData71 } from '../../motor/v71/casasTipos71';
import { leiDaGuarda71 } from '../../motor/v71/dados/casasLeis71';
import { paisDaVida } from '../../motor/mundo/vida';
import { anoDe } from '../../motor/tempo';
import { enteados71 } from '../../motor/v71/enteados71';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Decisoes68 } from '../v68/Decisoes68';
import { Diario70, Linha70, Rosto70 } from '../v70/pecasLar70';
import './casas71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const A = (op: OpCasas71 extends infer T ? (T extends OpCasas71 ? Omit<T, 'o'> : never) : never): Acao => ({ tipo: 'personalizar', op: { o: 'casas71', ...op } } as unknown as Acao);
const anos = (n: number) => (n < 1 ? 'bebê' : `${n} ${n === 1 ? 'ano' : 'anos'}`);
const noites = (n: number) => `${n} ${n === 1 ? 'noite' : 'noites'}`;
const nomes = (ps: { nome: string }[]) => (ps.length ? listaNatural(ps.map(p => p.nome)) : 'nenhuma criança');

/* ------------------------------------------------------------------ o desenho */

/** As duas casas numa noite da semana, com a gente de verdade; entre elas, como os dois adultos se dão. */
function DuasCasas({ vida, a, p, dia }: { vida: Vida; a: Arco71; p: Proposta71; dia: number }) {
  const ex = vida.pessoas[a.ex], fs = menores71(vida, a), c = contexto71(vida, a, fs[0]), tom = c.tom, par = tom >= 66, guerra = tom < 36, longe = c.modo !== 'semana';
  const meuPar = c.par && vida.vinculos[c.par.id]?.convivio.includes('casa') ? c.par : undefined;
  const cima = (h: 'c' | 'l') => [...fs.filter(f => (p.semana[f.id] ?? a.semana[f.id])[dia] === h), ...(h === 'c' ? [c.bebeMeu, c.enteado] : [c.bebeEx]).filter((x): x is Pessoa => !!x)].slice(0, 3);
  const fora = !longe && c.plantaoEx.includes(dia), euFora = !longe && c.plantao.includes(dia);
  const baixo = (h: 'c' | 'l'): (Pessoa | 'eu')[] => (h === 'c' ? [...(euFora ? [] : ['eu' as const]), ...(meuPar ? [meuPar] : [])] : [...(fora ? [] : [ex]), ...(c.parExMora && c.parEx ? [c.parEx] : [])]);
  const lugar = (q: Pessoa | 'eu', t: number) => (q === 'eu' ? <Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.id} tamanho={t} rotulo="Você" /> : <Rosto70 vida={vida} p={q} t={t} />);
  const casa = (h: 'c' | 'l', x: number, cor: string, telha: string) => {
    const s = cima(h), b = baixo(h);
    return (
      <g transform={`translate(${x} 0)`}>
        <path d="M-7 66 72 24 151 66Z" fill={telha} /><rect y="66" width="144" height="136" fill={cor} />
        <rect x="5" y="70" width="134" height="62" fill={s.length ? '#ffe9b8' : '#5b6275'} /><rect x="5" y="137" width="134" height="65" fill={b.length ? '#ffdf9c' : '#6b7084'} />
        {!s.length && [14, 78].map(q => <rect key={q} x={q} y="114" width="50" height="14" rx="3" fill="#8790a6" />)}
        {s.map((q, i) => <g key={q.id} transform={`translate(${8 + i * 43} 78)`}>{lugar(q, 42)}<rect y="37" width="42" height="17" rx="4" fill={['#5d8fc4', '#d9759a', '#7fae6a'][i]} /></g>)}
        {b.map((q, i) => <g key={q === 'eu' ? 'eu' : q.id} transform={`translate(${12 + i * 54} 153)`}>{lugar(q, 48)}</g>)}
        {!b.length && <text x="72" y="174" textAnchor="middle" fontSize="13" fill="#fff">No trabalho</text>}
      </g>
    );
  };
  const nomeCa = longe ? nomeLugar(vida.moradia.municipioId) : 'Sua casa', nomeLa = longe ? nomeLugar(ex.municipioId) : `Casa de ${ex.nome}`;
  const curto = (s: string) => (s.length > 21 ? `${s.slice(0, 20)}…` : s);
  return (
    <svg className="casas71" viewBox="0 0 360 232" role="img" aria-label={`${longe ? 'As duas casas' : `Noite de ${DIAL71[dia]}`}. Na sua casa: ${nomes(cima('c'))}. Na casa de ${ex.nome}: ${nomes(cima('l'))}.${fora ? ` ${ex.nome} trabalha nesta noite.` : ''} Entre vocês: ${tomEmPalavras71(tom).toLowerCase()}.`}>
      <rect width="360" height="232" fill={guerra ? '#2b3040' : par ? '#3c4f7d' : '#33405f'} />
      {guerra
        ? <><g fill="#59607a"><ellipse cx="180" cy="26" rx="44" ry="12" /><ellipse cx="205" cy="18" rx="28" ry="12" /></g>{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${(i * 53) % 360} ${34 + ((i * 37) % 160)}l-3 9`} stroke="#8b95b3" strokeWidth="1.2" />)}</>
        : <><circle cx="180" cy="26" r="11" fill="#fdf3d0" />{[[20, 18], [58, 34], [118, 12], [236, 16], [300, 30], [342, 14]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.4" fill="#fff" />)}</>}
      {longe && <path d="M152 202 172 150 184 172 196 140 210 202Z" fill="#26304a" />}
      <rect y="202" width="360" height="30" fill={par ? '#4c7a4f' : '#4a5247'} />
      {casa('c', 9, '#c96f5a', '#7b3b32')}{casa('l', 207, '#6f93b8', '#3b4f6b')}
      {!longe && (par
        ? <><path d="M81 213h198" stroke="#e8d6a4" strokeWidth="8" strokeLinecap="round" />{[166, 194].map(x => <g key={x}><path d={`M${x} 202v-34`} stroke="#29314a" strokeWidth="3" /><circle cx={x} cy="164" r="6" fill="#ffe08a" /></g>)}</>
        : guerra ? <path d="M160 202v-52h7v52m4 0v-52h7v52m4 0v-52h7v52m4 0v-52h7v52M156 164h48M156 188h48" fill="#7c5b42" stroke="#7c5b42" strokeWidth="3" />
          : <><path d="M180 202v-42" stroke="#29314a" strokeWidth="3" /><circle cx="180" cy="156" r="6" fill={tom >= 52 ? '#ffe08a' : '#77809c'} /></>)}
      {[[81, nomeCa], [279, nomeLa]].map(([x, t]) => <text key={x} x={x} y="224" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff" stroke="#263026" strokeWidth="3" paintOrder="stroke">{curto(String(t))}</text>)}
    </svg>
  );
}

/** O desenho que uma criança de cinco a onze anos fez: o retrato de como as duas casas ficaram. */
function DesenhoDaCrianca({ f, tom, irmaos, idade: i }: { f: Pessoa; tom: number; irmaos: number; idade: number }) {
  const como = tom >= 62 ? 'par' : tom < 36 ? 'guerra' : 'meio';
  const gente = (x: number, y: number, cor: string, h = 26) => <g key={x} stroke={cor} strokeWidth="3" fill="none" strokeLinecap="round"><circle cx={x} cy={y - h} r="6" /><path d={`M${x} ${y - h + 6}V${y - 9}l-5 9M${x} ${y - 9}l5 9M${x - 9} ${y - h + 13}h18`} /></g>;
  const casa = (x: number, cor: string) => <g stroke={cor} strokeWidth="3.5" fill="none" strokeLinejoin="round"><path d={`M${x} 168v-52l36-28 37 28-1 53z`} /><path d={`M${x + 28} 168v-26h15v26M${x + 9} 124h13v12h-13z`} /></g>;
  return (
    <svg className="papelzinho71" viewBox="0 0 360 206" role="img" aria-label={`O desenho de ${f.nome}: ${{ par: 'duas casas ligadas por um caminho, todo mundo de mãos dadas e um sol grande', meio: `duas casas, uma em cada ponta, e ${irmaos ? 'as crianças' : 'uma criança'} no meio`, guerra: 'um carro numa estrada, e nenhuma casa' }[como]}.`}>
      {como !== 'guerra' && <g stroke="#e8a21c" strokeWidth="3.5" fill="none" strokeLinecap="round"><circle cx="180" cy="34" r={como === 'par' ? 17 : 9} /><path d="M152 34h-9M217 34h-9M160 12l-6-6M200 12l6-6" /></g>}
      {como === 'par' && <>{casa(14, '#c0432f')}{casa(272, '#2f64a8')}<path d="M52 171c60 22 200 22 256 0" stroke="#8a6a3a" strokeWidth="4" fill="none" />{gente(118, 174, '#a02c5c', 38)}{gente(180, 176, '#3b7a35', 26)}{irmaos > 0 && gente(208, 177, '#d0588a', 20)}{gente(240, 174, '#2f64a8', 38)}</>}
      {como === 'meio' && <>{casa(14, '#c0432f')}{casa(272, '#2f64a8')}<path d="M92 172h174" stroke="#8a6a3a" strokeWidth="4" strokeDasharray="14 9" />{gente(180, 170, '#3b7a35', 30)}{irmaos > 0 && gente(206, 170, '#d0588a', 21)}</>}
      {como === 'guerra' && <><path d="M6 178h346" stroke="#555" strokeWidth="4" /><g stroke="#333" strokeWidth="4" fill="none" strokeLinejoin="round"><path d="M92 164v-28h30l22-32h84l26 32h26v28z" /><path d="M186 104v32M122 136h132" /><circle cx="130" cy="166" r="13" fill="#fffdf4" /><circle cx="242" cy="166" r="13" fill="#fffdf4" /></g><circle cx="164" cy="124" r="7" stroke="#3b7a35" strokeWidth="3" fill="none" />{irmaos > 0 && <circle cx="208" cy="125" r="6" stroke="#d0588a" strokeWidth="3" fill="none" />}</>}
      <text x="346" y="199" textAnchor="end" fontSize="15" fill="#555">{f.nome}, {anos(i)}</text>
    </svg>
  );
}

const Pilula = ({ on, children, ...r }: { on: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" className="pilula71" aria-pressed={on} {...r}>{children}</button>;

/* ------------------------------------------------------------------ o que elas dizem */

function Criancas({ vida, a, p, abrir }: { vida: Vida; a: Arco71; p?: Proposta71; abrir?: (id: string) => void }) {
  const ditas = new Set<string>();
  return (
    <section>
      <h3>{p ? 'O que diriam desta semana' : 'O que cada um diz'}</h3>
      {menores71(vida, a).map(f => {
        const s = sente71(vida, a, f, p, ditas), i = idadePessoa(vida, f);
        return (
          <div className="crianca71" key={f.id}>
            <Retrato visual={f.visual} genero={f.genero} idade={i} semente={f.id} especie={f.especie} tamanho={48} rotulo={f.nome} />
            <div><b>{abrir ? <button type="button" className="nome71" onClick={() => abrir(f.id)}>{f.nome}</button> : f.nome}, {anos(i)}</b>{s.fala && (s.bebe ? <p>{s.fala}</p> : <q>{s.fala.replace(/^"|"$/g, '')}</q>)}<small>{s.como}</small></div>
          </div>
        );
      })}
    </section>
  );
}

/* ------------------------------------------------------------------ a semana */

/** O que a vida de cada um pede da semana: o que está escrito aqui é o que a resposta vai pesar. */
function avisosDaSemana(cs: C71[]): string[] {
  const c = cs[0], out: string[] = [], dias = (d: number[]) => listaNatural(d.map(k => DIAL71[k]));
  if (c.plantaoEx.length) out.push(`${c.X} trabalha à noite: ${dias(c.plantaoEx)}.${c.avoEx ? ` ${c.avoEx.nome} pode ficar com as crianças.` : ''}`);
  if (c.plantao.length) out.push(`Você trabalha à noite: ${dias(c.plantao)}.${c.avo ? ` ${c.avo.nome} pode ficar com as crianças.` : ''}`);
  for (const x of cs) if (x.mama) out.push(`${x.F} ainda mama ${x.mama === 'c' ? 'em você' : `em ${x.X}`}.`);
  for (const x of cs) if (x.doenca) out.push(`${x.F} precisa do remédio nas duas casas (${x.doenca.toLowerCase()}).`);
  if (c.quartosEx === 1) out.push(`Na casa de ${c.X} há um quarto só.`);
  return out.slice(0, 4);
}
function Semana({ vida, agir, a, p, mexer, dia, verDia }: P & { a: Arco71; p: Proposta71; mexer: (p: Proposta71 | undefined, dia?: number) => void; dia: number; verDia: (d: number) => void }) {
  const ex = vida.pessoas[a.ex], fs = menores71(vida, a), cs = fs.map(f => contexto71(vida, a, f)), modo = modoDe71(a.perto), r = a.resp;
  const mudou = fs.some(f => p.semana[f.id] !== a.semana[f.id] || p.visita?.[f.id] !== a.visita?.[f.id]);
  const ORIGEM: Record<Arco71['origem'], string> = { costume: 'Ninguém combinou nada: ficou assim.', acordo: 'Combinada entre vocês.', imposta: `Do seu jeito. ${ex.nome} não concordou.`, juiz: 'Fixada pelo juiz.' };
  if (r) {
    const alvo = r.contra ?? r.pede, lei = leiDaGuarda71(paisDaVida(vida), anoDe(vida.t)).texto;
    return (
      <>
        <DuasCasas vida={vida} a={a} p={alvo} dia={dia} />
        <div className="fala71"><Rosto70 vida={vida} p={ex} t={48} /><p>{r.fala}</p></div>
        {r.contra && <><h3>A semana que {ex.nome} propõe</h3><ul className="lista71">{frasesDaSemana71(vida, a, r.contra).map(x => <li key={x}>{x}.</li>)}</ul></>}
        <ListaDeAcoes68 vida={vida} agir={agir} itens={[
          { id: 'fechar', rotulo: r.contra ? `Aceitar a troca de ${ex.nome}` : 'Fechar esta semana', sobre: 'Começa a valer, e o clima entre vocês melhora', acao: A({ acao: 'responder', ex: a.ex, como: 'fechar' }), ocultarImpossivel: true },
          { id: 'insistir', rotulo: 'Fazer do meu jeito assim mesmo', sobre: `Vale a sua, sem o acordo de ${ex.nome}. O clima piora muito, e pode ir parar na Justiça`, acao: A({ acao: 'responder', ex: a.ex, como: 'insistir' }), ocultarImpossivel: true },
          { id: 'juiz', rotulo: 'Levar ao juiz', sobre: 'Ele decide pelos dois, e pode decidir contra você. O clima piora', acao: A({ acao: 'responder', ex: a.ex, como: 'juiz' }), ocultarImpossivel: true },
          { id: 'largar', rotulo: r.tipo === 'sim' ? 'Pensar melhor' : 'Deixar para depois', sobre: 'Continua a semana de antes', acao: A({ acao: 'responder', ex: a.ex, como: 'largar' }) }
        ]} />
        {r.tipo !== 'sim' && !semJuiz71(vida, a) && lei && <p className="nota">Se for ao juiz: {lei}</p>}
        <Criancas vida={vida} a={a} p={alvo} />
      </>
    );
  }
  const vira = (f: Pessoa, k: number) => mexer({ ...p, semana: { ...p.semana, [f.id]: [...p.semana[f.id]].map((x, q) => (q === k ? (x === 'c' ? 'l' : 'c') : x)).join('') } }, k);
  const avisos = avisosDaSemana(cs);
  return (
    <>
      <p className="nota">{ORIGEM[a.origem]} {ex.nome} mora {PERTO71[a.perto]}{modo !== 'semana' ? `, em ${nomeLugar(ex.municipioId)}` : ''}.</p>
      {modo === 'semana' ? <>
        <DuasCasas vida={vida} a={a} p={p} dia={dia} />
        <p className="quem71"><span><i />Aqui</span><span><i />Com {ex.nome}</span><span>Toque numa noite para trocar</span></p>
        <div className="semana71">
          {fs.map(f => (
            <div className="linha71" key={f.id} role="group" aria-label={`A semana de ${f.nome}`}>
              <span><Rosto70 vida={vida} p={f} t={34} />{f.nome}<small>{noites(7 - noitesCa71(p.semana[f.id]))} lá, {trocas71(p.semana[f.id])} trocas</small></span>
              <div className="dias71">{DIAS71.map((d, k) => <button key={d} type="button" className={`noite71${p.semana[f.id][k] === 'l' ? ' noite71--la' : ''}`} aria-label={`${DIA71[k]}, ${f.nome} dorme ${p.semana[f.id][k] === 'c' ? 'aqui' : `com ${ex.nome}`}. Trocar`} onClick={() => vira(f, k)} onFocus={() => verDia(k)}>{d}</button>)}</div>
            </div>
          ))}
        </div>
      </> : <>
        <DuasCasas vida={vida} a={a} p={p} dia={0} />
        {fs.map(f => (
          <fieldset className="longe71" key={f.id}><legend>{f.nome}, {anos(idadePessoa(vida, f))}</legend>
            <div className="pilulas71" role="group" aria-label={`Onde ${f.nome} mora`}>{(['c', 'l'] as const).map(h => <Pilula key={h} on={p.semana[f.id][0] === h} onClick={() => mexer({ ...p, semana: { ...p.semana, [f.id]: h.repeat(7) } })}>{h === 'c' ? 'Mora com você' : `Mora com ${ex.nome}`}</Pilula>)}</div>
            <label>{p.semana[f.id][0] === 'c' ? `Com ${ex.nome}` : 'Com você'}<select value={p.visita?.[f.id] ?? 'nada'} onChange={e => mexer({ ...p, visita: { ...p.visita, [f.id]: e.target.value as Visita71 } })}>{visitasDoModo71(modo).map(x => <option key={x} value={x}>{NOME_VISITA71[x]}</option>)}</select></label>
          </fieldset>
        ))}
      </>}
      {avisos.length > 0 && <ul className="lista71">{avisos.map(x => <li key={x}>{x}</li>)}</ul>}
      {mudou && <div className="propor71">
        <BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'propor', ex: a.ex, semana: Object.fromEntries(fs.map(f => [f.id, p.semana[f.id]])), ...(p.visita ? { visita: p.visita } : {}) })}>Propor a {ex.nome}</BotaoAcao>
        <button type="button" className="botao botao--discreto" onClick={() => mexer(undefined)}>Desfazer</button>
      </div>}
      <Criancas vida={vida} a={a} p={mudou ? p : undefined} />
    </>
  );
}

/* ------------------------------------------------------------------ o ano: o que pede decisão, a conversa */

function Conversa({ vida, agir, a }: P & { a: Arco71 }) {
  const ex = vida.pessoas[a.ex], [assunto, setAssunto] = useState<string>(), c = conversa71(vida, a), doAno = conversouNesteAno71(vida, a);
  if (c && doAno) return (
    <section>
      <h3>{c.titulo}</h3>
      <div aria-live="polite">{c.falas.slice(-5).map((x, k) => <div className={`fala71${x.eu ? ' fala71--eu' : ''}`} key={`${c.falas.length}-${k}`}>{!x.eu && <Rosto70 vida={vida} p={ex} t={44} />}<p>{x.texto}</p></div>)}</div>
      {c.fim
        ? <p className="nota">{c.fim === 'acordo' ? 'Terminou em acordo.' : c.fim === 'depois' ? 'Ficou para outro dia.' : 'Terminou em porta batida.'}</p>
        : <><p className="calor71" role="img" aria-label={`Tensão ${c.calor} de 5`}><span>Tensão</span>{[1, 2, 3, 4, 5].map(k => <i key={k} className={k <= c.calor ? 'on' : ''} />)}</p>
          <ListaDeAcoes68 vida={vida} agir={agir} itens={c.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, sobre: o.efeito, acao: A({ acao: 'dizer', ex: a.ex, como: o.id }) }))} /></>}
    </section>
  );
  const as = assuntosParaConversar71(vida, a);
  if (!as.length || doAno) return null;
  return (
    <section>
      <h3>Uma conversa com {ex.nome}</h3>
      <p className="nota">Uma por ano. Escolha o assunto, depois o lugar.</p>
      <div className="pilulas71" role="group" aria-label="O assunto">{as.map(x => <Pilula key={x.id} on={assunto === x.id} onClick={() => setAssunto(y => (y === x.id ? undefined : x.id))}>{x.titulo}</Pilula>)}</div>
      {assunto && <ListaDeAcoes68 vida={vida} agir={agir} itens={lugaresParaConversar71(vida, a).map(l => ({ id: l.id, rotulo: l.rotulo, sobre: `${l.sobre}${l.custo ? `. Custa ${dinheiroCheio(l.custo)}` : ''}`, acao: A({ acao: 'conversar', ex: a.ex, assunto, onde: l.id }) }))} />}
    </section>
  );
}
function OAno({ vida, agir, a, abrirPessoa }: P & { a?: Arco71 }) {
  const casos = casosNaTela71(vida).filter(k => !k.ex || !a || k.ex.id === a.ex), ex = a && vida.pessoas[a.ex], pr = a?.processo;
  const itens = [
    ...(a && ex && pr ? [{
      id: `proc-${pr.t}`, titulo: `${ex.nome} foi à Justiça pela semana ${menores71(vida, a).length > 1 ? 'das crianças' : `de ${menores71(vida, a)[0].nome}`}`, sobre: 'Sem resposta, o juiz decide na virada do ano',
      corpo: <><p>O que {ex.nome} pede:</p><ul className="lista71">{frasesDaSemana71(vida, a, pr.pede).map(x => <li key={x}>{x}.</li>)}</ul></>,
      opcoes: [
        { id: 'aceitar', rotulo: 'Aceitar o que pede', efeito: 'A semana muda, sem audiência. O clima melhora', acao: A({ acao: 'processo', ex: a.ex, como: 'aceitar' }) },
        { id: 'advogado', rotulo: 'Ir com advogado', efeito: 'O juiz decide pelos dois. Com defesa, você tem mais chance', acao: A({ acao: 'processo', ex: a.ex, como: 'advogado' }) },
        { id: 'sozinho', rotulo: 'Ir sem advogado', efeito: 'O juiz decide pelos dois. Não custa nada, e você tem menos chance', acao: A({ acao: 'processo', ex: a.ex, como: 'sozinho' }) }
      ]
    }] : []),
    ...casos.map(k => ({ id: `${k.id}-${k.f.id}-${vida.t}`, titulo: k.titulo, sobre: `${k.f.nome}, ${anos(idadePessoa(vida, k.f))}`, corpo: <div className="cena71"><Rosto70 vida={vida} p={k.f} t={64} /><p>{k.texto}</p></div>, opcoes: k.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: A({ acao: 'caso', id: k.id, f: k.f.id, opcao: o.id }) })) }))
  ];
  const fs = a ? menores71(vida, a) : [], artista = a && vida.t - a.desde >= 12 ? fs.find(f => idadePessoa(vida, f) >= 5 && idadePessoa(vida, f) <= 11) : undefined, tom = a ? tom71(vida, a.ex) : 50;
  return (
    <>
      {itens.length > 0 && <Decisoes68 vida={vida} agir={agir} itens={itens} />}
      {a && ex && <p className="tom71"><Rosto70 vida={vida} p={ex} t={44} /><span>Entre você e {ex.nome}: <b>{tomEmPalavras71(tom).toLowerCase()}</b></span><meter min={0} max={100} value={tom} aria-label={`O clima com ${ex.nome}: ${tomEmPalavras71(tom)}`} /></p>}
      {a && <Conversa key={a.ex} vida={vida} agir={agir} a={a} />}
      {a && <Criancas vida={vida} a={a} abrir={abrirPessoa} />}
      {a && artista && <DesenhoDaCrianca f={artista} idade={idadePessoa(vida, artista)} tom={tom} irmaos={fs.length - 1} />}
      <Diario70 itens={(vida.casas71?.diario ?? []).filter(d => !d.ex || !a || d.ex === a.ex)} />
    </>
  );
}

/* ------------------------------------------------------------------ o dinheiro, as datas, quem mora onde */

const NOME_DINHEIRO: Record<Dinheiro71, { r: string; s: string }> = {
  deposito: { r: 'Depósito todo mês', s: 'O valor inteiro, na mão de quem fica mais com as crianças. Depende de lembrar' },
  dividido: { r: 'Cada um paga uma parte das coisas', s: 'Escola de um lado, saúde do outro. Sobra um acerto pequeno' },
  folha: { r: 'Desconto direto no salário', s: 'Não atrasa. O outro lado não gosta' }
};
function Dinheiro({ vida, agir, a }: P & { a: Arco71 }) {
  const ex = vida.pessoas[a.ex], c = contaDoArco71(vida, a);
  const linha = (m: Dinheiro71) => { const x = contaDoArco71(vida, a, m), n = x.entra - x.sai; return n === 0 ? 'ninguém deposita nada' : n > 0 ? `você recebe ${dinheiroCheio(n)} por mês` : `você paga ${dinheiroCheio(-n)} por mês`; };
  return (
    <>
      <p className="saldo70"><span>{c.entra >= c.sai ? `${ex.nome} deposita por mês` : `Você deposita para ${ex.nome} por mês`}</span><b>{dinheiroCheio(Math.abs(c.entra - c.sai))}</b></p>
      <p>Hoje: <b>{NOME_DINHEIRO[a.dinheiro].r.toLowerCase()}</b>. {c.entra + c.sai === 0 ? 'Sem renda do outro lado, não há o que depositar. ' : ''}O valor sai da renda de quem paga e das noites que cada criança dorme em cada casa.</p>
      {!!a.atraso && <p className="aviso70">{ex.nome} deve {a.atraso} {a.atraso === 1 ? 'mês' : 'meses'}. O número acima já conta com o que não entrou.</p>}
      <ListaDeAcoes68 vida={vida} agir={agir} itens={(Object.keys(NOME_DINHEIRO) as Dinheiro71[]).filter(m => m !== a.dinheiro).map(m => ({ id: m, rotulo: NOME_DINHEIRO[m].r, sobre: `${NOME_DINHEIRO[m].s}. ${cap70(linha(m))}`, acao: A({ acao: 'dinheiro', ex: a.ex, valor: m }) }))} />
    </>
  );
}
function Datas({ vida, agir, a }: P & { a: Arco71 }) {
  const ex = vida.pessoas[a.ex], fe = festas71(vida, ex), longe = modoDe71(a.perto) !== 'semana';
  const quem = (q: QualData71) => (vezDoAno71(vida, a, q, vida.t + 6) === 'c' ? 'com você' : `com ${ex.nome}`);
  const DATAS: { id: QualData71; t: string; s: string }[] = [
    { id: 'festa', t: fe.mesma ? cap70(fe.sua.replace(/^os? |^as? /, '')) : 'As festas de cada casa', s: fe.mesma ? `É a mesma festa nas duas casas, na mesma noite.` : `Aqui é ${fe.sua}; com ${ex.nome}, ${fe.dele}. Alternando, cada casa fica com a sua.` },
    { id: 'aniversario', t: 'Os aniversários', s: 'Um bolo, dois bolos ou uma mesa só.' },
    ...(longe ? [] : [{ id: 'ferias' as const, t: 'As férias da escola', s: 'Quem viaja com as crianças.' }])
  ];
  return (
    <>{DATAS.map(d => {
      const hoje = a.datas[d.id] ?? 'alterna', ops: [Data71, string][] = [['alterna', d.id === 'festa' && !fe.mesma ? 'Cada casa a sua' : 'Um ano cada'], ['c', 'Sempre com você'], ['l', `Sempre com ${ex.nome}`], ['juntos', 'Todo mundo junto']];
      const trava = disponibilidade(vida, A({ acao: 'data', ex: a.ex, qual: d.id, valor: 'juntos' }));
      return (
        <section className="data71" key={d.id}>
          <h3>{d.t}</h3>
          <p>{d.s}{hoje === 'alterna' && !(d.id === 'festa' && !fe.mesma) ? ` Na próxima vez, ${quem(d.id)}.` : ''}</p>
          <div className="pilulas71" role="group" aria-label={d.t}>{ops.map(([id, r]) => { const op = A({ acao: 'data', ex: a.ex, qual: d.id, valor: id }), on = hoje === id; return <Pilula key={id} on={on} disabled={!on && !podeTentar(disponibilidade(vida, op))} onClick={() => { if (!on) agir(op); }}>{r}</Pilula>; })}</div>
          {hoje !== 'juntos' && !podeTentar(trava) && trava.motivo && <small className="nota">Todo mundo junto: {trava.motivo}</small>}
        </section>
      );
    })}</>
  );
}
function QuemMora({ vida, a, abrirPessoa }: { vida: Vida; a?: Arco71; abrirPessoa?: (id: string) => void }) {
  const par = parceiro(vida)?.p, ent = enteados71(vida), x = vida.casas71, cs = a ? menores71(vida, a).map(f => contexto71(vida, a, f)) : [], c = cs[0];
  const deFora = par ? (x?.pares[par.id]?.filhos ?? []).filter(f => !f.id || !vida.vinculos[f.id]) : [];
  const la: [Pessoa, string][] = c ? [[c.ex, c.ex.renda <= 0 ? 'Sem trabalho agora' : c.ex.ocupacao ? cap70(c.ex.ocupacao) : 'Trabalha'], ...(c.parEx ? [[c.parEx, c.parExMora ? `Mora com ${c.X}` : `Namora ${c.X}`] as [Pessoa, string]] : []), ...(c.bebeEx ? [[c.bebeEx, `Filho ou filha de ${c.X}, ${anos(idadePessoa(vida, c.bebeEx))}`.replace('Filho ou filha', c.bebeEx.genero === 'feminino' ? 'Filha' : 'Filho')] as [Pessoa, string]] : []), ...(c.avoEx ? [[c.avoEx, 'Ajuda com as crianças'] as [Pessoa, string]] : [])] : [];
  const ca: [Pessoa, string][] = [...(par ? [[par, vida.vinculos[par.id].convivio.includes('casa') ? 'Mora com você' : 'Ainda não mora com você'] as [Pessoa, string]] : []), ...ent.map(e => [e.e, `${anos(e.i)}. ${e.noites >= 7 ? 'Mora aqui' : e.noites >= 4 ? `Dorme aqui ${noites(e.noites)} por semana` : 'Vem nos fins de semana'}. ${e.laco >= 65 ? 'Já conta as coisas para você' : e.laco >= 40 ? 'Está se acostumando com você' : 'Ainda fala pouco com você'}`] as [Pessoa, string]), ...(c?.bebeMeu ? [[c.bebeMeu, anos(idadePessoa(vida, c.bebeMeu))] as [Pessoa, string]] : []), ...(c?.avo ? [[c.avo, 'Ajuda com as crianças'] as [Pessoa, string]] : [])];
  const lista = (xs: [Pessoa, string][]) => <ul className="linhas70">{xs.map(([p, s]) => <Linha70 key={p.id} vida={vida} p={p} abrir={abrirPessoa} sub={s} />)}</ul>;
  return (
    <>
      <section><h3>Na sua casa</h3><p>{listaNatural(['Você', ...cs.filter(x => x.n >= 4).map(x => x.F)])}.</p>{ca.length > 0 && lista(ca)}
        {deFora.length > 0 && par && <p className="nota">{par.nome} tem {listaNatural(deFora.map(f => `${f.nome}, de ${anos(Math.floor((vida.t - f.tNasc) / 12))}`))}. {vida.vinculos[par.id].convivio.includes('casa') ? '' : `Se vocês forem morar juntos, ${deFora.length > 1 ? 'eles vêm' : `${deFora[0].nome} vem`} também.`}</p>}
      </section>
      {c && <section><h3>Na casa de {c.X}</h3>{lista(la)}<p className="nota">{c.quartosEx === 1 ? `Um quarto só: ${cs.length > 1 ? 'as crianças dormem' : `${c.F} dorme`} na sala.` : c.apertadoLa ? 'Dois quartos: as crianças dividem um.' : `${nomes(cs.map(x => x.f))} ${cs.length > 1 ? 'têm' : 'tem'} quarto lá.`}{a?.bicho && vida.pessoas[a.bicho]?.vivo ? ` ${vida.pessoas[a.bicho].nome} vai e volta junto.` : ''}</p></section>}
      {!!x?.antigos.length && <details className="detalhes"><summary>Outros combinados que já acabaram ({x.antigos.length})</summary><ul>{x.antigos.map((q, k) => <li key={k}>{q.texto}</li>)}</ul></details>}
    </>
  );
}

/* ------------------------------------------------------------------ a tela */

export function Casas71({ vida, agir, abrirPessoa }: P) {
  const as = arcos71(vida), [qual, setQual] = useState<string>(), a = as.find(x => x.ex === qual) ?? as.find(x => x.processo || vida.casas71?.casos.some(k => k.ex === x.ex)) ?? as[0];
  const [rascunho, setRascunho] = useState<{ ex: string; t: number; p: Proposta71 }>(), [dia, setDia] = useState(4);
  if (!a) return <section className="painel71"><h2>Quem veio junto</h2><OAno vida={vida} agir={agir} abrirPessoa={abrirPessoa} /><QuemMora vida={vida} abrirPessoa={abrirPessoa} /></section>;
  const p: Proposta71 = rascunho && rascunho.ex === a.ex && rascunho.t === a.tSemana ? rascunho.p : { semana: a.semana, visita: a.visita };
  const mexer = (n: Proposta71 | undefined, d?: number) => { setRascunho(n && { ex: a.ex, t: a.tSemana, p: n }); if (d !== undefined) setDia(d); };
  const pendentes = casosNaTela71(vida).length + (a.processo ? 1 : 0);
  return (
    <section className="painel71" aria-label="Duas casas">
      {as.length > 1 && <div className="pilulas71" role="group" aria-label="Com quem">{as.map(x => <Pilula key={x.ex} on={x.ex === a.ex} onClick={() => setQual(x.ex)}>{vida.pessoas[x.ex].nome}: {nomes(menores71(vida, x))}</Pilula>)}</div>}
      {a.suspensa ? <p>Você está em regime de prisão: {nomes(menores71(vida, a))} {menores71(vida, a).length > 1 ? 'ficam' : 'fica'} com {vida.pessoas[a.ex].nome} até a sua saída.</p> : (
        <Partes67 chave="casas71" rotulo="As duas casas" padrao={a.resp || !pendentes ? 'semana' : 'ano'} partes={[
          { id: 'ano', rotulo: 'O ano', oque: 'O que pede decisão, a conversa, o que cada um diz', conta: pendentes || undefined, ver: () => <OAno key={a.ex} vida={vida} agir={agir} a={a} abrirPessoa={abrirPessoa} /> },
          { id: 'semana', rotulo: 'A semana', oque: 'Onde cada um dorme', ver: () => <Semana key={a.ex} vida={vida} agir={agir} a={a} p={p} mexer={mexer} dia={dia} verDia={setDia} /> },
          { id: 'dinheiro', rotulo: 'Dinheiro', oque: 'Quem paga o quê', ver: () => <Dinheiro vida={vida} agir={agir} a={a} /> },
          { id: 'datas', rotulo: 'Datas', oque: 'As festas, os aniversários, as férias', ver: () => <Datas vida={vida} agir={agir} a={a} /> },
          { id: 'quem', rotulo: 'Quem mora onde', oque: 'A gente de cada casa', ver: () => <QuemMora vida={vida} a={a} abrirPessoa={abrirPessoa} /> }
        ]} />
      )}
    </section>
  );
}

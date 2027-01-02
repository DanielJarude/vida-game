/** VIDA 71 · a tela do intercâmbio: escolher (país, quem paga, mala), viver o ano na casa de lá, e o ano do filho. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { podeTentar } from '../../motor/plausibilidade';
import { dinheiro } from '../../motor/texto';
import { nomeDoPais } from '../../motor/mundo/registro';
import {
  casaDeLa71, cenaAgora71, comeco71, contatoAgora71, conviteAberto71, destino71, destinosAbertos71, ETAPAS71, filhoPode71, formasDoFilho71, impedimento71, MALA71, meses71, noExterior71, objetos71,
  pagadores71, palavraDaCasa71, palavraDaLingua71, palavraDaSaudade71, palavras71, podeIntercambio71, saidasNaEpoca74, type AnoFora71, type Destino71, type Paga71
} from '../../motor/v71/intercambio71';
import { BotaoAcao, Secao } from '../comum';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Rosto71 } from './Jovem71';
import { Cidade74 } from './Cidade74';
import { useNoLugar71 } from './pecas71';
import './jovem71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'intercambio71', ...x } } as Acao);
const PONTO = /^[.,:!?…]$/;

/** A frase de lá, com o que você ainda não entende coberto. */
export function Fala71({ s, L, quem }: { s: string; L: number; quem?: string }) {
  const p = palavras71(s, L);
  return (
    <p className="ouve71">{quem && <b>{quem}: </b>}{p.map((w, k) => {
      if (PONTO.test(w.t)) return null;
      const fim = p[k + 1] && PONTO.test(p[k + 1].t) ? p[k + 1].t : '';
      return <span key={k}>{k > 0 && ' '}<span className="palavra71">{w.sabe ? w.t : <i className="borrao71" style={{ width: `${Math.max(2, w.t.length * 0.56)}em` }}><span>palavra que você não entendeu</span></i>}{fim}</span></span>;
    })}</p>
  );
}

/** O quarto emprestado: a estação na janela, o que você foi pondo na parede, a mala que se abre e se fecha. */
function Quarto71({ a, d, casa, amizade }: { a: AnoFora71; d: Destino71; casa: number; amizade: number }) {
  const e = Math.min(4, a.et), ceu = ['#8fd2f2', '#e9c39b', '#3a4668', '#b9cfe0', '#8fd2f2'][e], neve = !!d.frio && (e === 2 || (e === 3 && d.id === 'quebec')), copa = ['#5f9e56', '#cf7a34', d.frio ? '' : '#7d9a62', '#a9c98b', '#4f9a4b'][e], fotos = Math.max(0, Math.min(5, a.feitas.length + (amizade >= 45 ? 1 : 0) - 1)), decasa = casa >= 48;
  return (
    <svg className="quarto71" viewBox="0 0 360 190" role="img" aria-label={`O seu quarto em ${d.cidade}, em ${meses71(d)[e].toLowerCase()}`}>
      <path d="M0 0h360v190H0z" fill="color-mix(in oklab, var(--tom) 20%, var(--superficie))" /><path d="M0 152h360v38H0z" fill="color-mix(in oklab, #8a6242 60%, var(--superficie))" />
      <path d="M28 18h112v98H28z" fill={ceu} />
      {d.janela === 'monte' && <path d="M28 98l30-46 20 26 22-34 40 54v18H28z" fill={neve ? '#e9eff6' : '#6f8aa0'} />}
      {d.janela === 'sol' && e !== 2 && <circle cx="56" cy="42" r="12" fill="#ffd97a" />}
      <path d="M96 116V74" stroke="#6d5138" strokeWidth="7" />{copa ? <circle cx="96" cy="64" r="23" fill={copa} /> : <path d="M96 78L78 54M96 72l18-22M96 64V44" stroke="#6d5138" strokeWidth="4" strokeLinecap="round" />}
      {neve && <><path d="M28 104q56-14 112 0v12H28z" fill="#f4f7fb" />{[[44, 34], [66, 58], [52, 82], [124, 38], [82, 30], [130, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#f4f7fb" />)}</>}
      {d.janela === 'chuva' && !neve && [[42, 40], [58, 64], [48, 90], [70, 36], [126, 46], [132, 88]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-4 11`} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />)}
      <path d="M28 18h112v98H28zM84 18v98M28 66h112" fill="none" stroke="#fff" strokeWidth="6" />
      {[0, 1, 2, 3, 4].map(k => k < fotos && <g key={k} transform={`translate(${168 + (k % 3) * 38} ${20 + Math.floor(k / 3) * 44}) rotate(${[-4, 3, -2, 5, -3][k]})`}><path d="M0 0h30v36H0z" fill="#fff" /><path d="M4 4h22v20H4z" fill={['#f0b8a4', '#a8cfe6', '#f3d98a', '#b9d9a6', '#d3bfe8'][k]} /><circle cx="11" cy="16" r="4" fill="#5c4436" /><circle cx="19" cy="16" r="4" fill="#8a5a3a" /></g>)}
      {a.mala.includes('foto') && <g><path d="M300 22h44v34h-44z" fill="#fff" stroke="#8a6242" strokeWidth="4" />{[310, 319, 328, 336].map(x => <circle key={x} cx={x} cy="41" r="4" fill="#5c4436" />)}</g>}
      <path d="M186 124h164v34H186z" fill={decasa ? '#c9574a' : '#7f97b3'} /><path d="M186 116h38v18h-38z" fill="#fff" /><path d="M182 104v66M350 124v46" stroke="#6d5138" strokeWidth="7" strokeLinecap="round" />
      {decasa && [212, 244, 276, 308].map(x => <path key={x} d={`M${x} 142l10 8 10-8`} fill="none" stroke="#fff" strokeWidth="3" />)}
      <path d="M22 134h54v7H22zM30 141v32M68 141v32" fill="#6d5138" stroke="#6d5138" strokeWidth="6" /><path d="M40 122h20v12H40z" fill="#c98a4b" /><path d="M40 122h20" stroke="#fff" strokeWidth="3" />
      {a.mala.includes('som') && <g fill="none" stroke="#8a4b22" strokeWidth="6" strokeLinecap="round"><path d="M158 108v28" /><circle cx="158" cy="146" r="7" fill="#c98a4b" /><circle cx="158" cy="160" r="11" fill="#c98a4b" /></g>}
      {a.mala.includes('bola') && <circle cx="112" cy="166" r="10" fill="#fff" stroke="#39424f" strokeWidth="3" />}
      <path d={e === 4 || e === 0 ? 'M72 150h40v24H72zM84 150v-6h16v6' : 'M236 162h44v14h-44z'} fill="#a8683a" stroke="#6b3f20" strokeWidth="3" />
    </svg>
  );
}

/** VIDA 77: o país, quem paga e a mala ficam como estavam ao sair da tela e voltar (moravam só na tela, e zeravam). */
interface Escolha77 { id: string; paga: Paga71 | ''; mala: string[] }
const escolhas77 = new Map<string, Escolha77>();
function useEscolha77(chave: string, inicial: string): [Escolha77, (x: Partial<Escolha77>) => void] {
  const [e, setE] = useState<Escolha77>(() => escolhas77.get(chave) ?? { id: inicial, paga: '', mala: [] });
  return [e, x => setE(o => { const n = { ...o, ...x }; escolhas77.set(chave, n); return n; })];
}

function Escolher({ vida, agir }: P) {
  const abertos = destinosAbertos71(vida), [{ id, paga, mala }, guardar] = useEscolha77(`${vida.id}:${vida.intercambio71?.convite?.t ?? 0}`, abertos[0]?.id ?? ''), d = abertos.find(x => x.id === id) ?? abertos[0];
  const setId = (x: string) => guardar({ id: x }), setPaga = (x: Paga71) => guardar({ paga: x }), setMala = (x: string[]) => guardar({ mala: x });
  if (!d) return <Secao titulo="Um ano fora"><p>Neste ano, nenhum país está recebendo estudantes daqui.</p></Secao>;
  const formas = pagadores71(vida, d), livre = formas.filter(p => podeTentar(p.veredito)), forma = livre.find(p => p.id === paga) ?? livre[0], coisas = objetos71(vida, d), tem = mala.filter(m => coisas.some(c => c.id === m)), alvo = Math.min(MALA71, coisas.length), im = impedimento71(vida);
  const c0 = comeco71(vida, d);
  return (
    <>
      <Secao titulo="Para onde">
        <fieldset className="escolhe71" aria-label="O país">{abertos.map(x => <button type="button" key={x.id} aria-pressed={x.id === d.id} onClick={() => setId(x.id)}><b>{x.cidade}, {nomeDoPais(x.pais)}</b><small>{x.porque}</small></button>)}</fieldset>
        <div className="linha71"><div><small>Quem mora na casa</small>{d.casa.map(g => <b key={g.faz}>{g.faz}, {g.idade} anos</b>)}<small>{palavraDaLingua71(c0, d.lingua)}, hoje.</small></div></div>
      </Secao>
      <Secao titulo="Quem paga">
        <fieldset className="escolhe71" aria-label="Quem paga">{formas.map(p => <button type="button" key={p.id} aria-pressed={forma?.id === p.id} disabled={!podeTentar(p.veredito)} onClick={() => setPaga(p.id)}><b>{p.rotulo}{p.valor ? `: ${dinheiro(p.valor)}` : ''}</b><small>{p.diz}</small>{!podeTentar(p.veredito) && <small>{p.veredito.motivo}</small>}</button>)}</fieldset>
        <div className="botoes71">{formas.filter(p => p.tentar).map(p => <BotaoAcao key={p.id} vida={vida} agir={agir} acao={op({ acao: 'tentar', como: p.id })}>{p.id === 'bolsa' ? 'Concorrer à bolsa' : 'Fazer rifa e bingo'}</BotaoAcao>)}</div>
      </Secao>
      <Secao titulo={`Cabem ${alvo} coisas na mala`} extra={<small className="nota">{tem.length} de {alvo}</small>}>
        <fieldset className="escolhe71" aria-label="A mala">{coisas.map(x => { const on = tem.includes(x.id); return <button type="button" key={x.id} aria-pressed={on} disabled={!on && tem.length >= alvo} onClick={() => setMala(on ? tem.filter(m => m !== x.id) : [...tem, x.id])}><b>{x.nome}</b><small>{x.faz}</small></button>; })}</fieldset>
        {!podeTentar(im) && <p className="dito71">{im.motivo}</p>}
        <div className="botoes71">
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'partir', dest: d.id, paga: forma?.id ?? '', mala: tem })} variante="principal">Embarcar para {d.cidade}</BotaoAcao>
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'recusar' })}>Ficar</BotaoAcao>
        </div>
        <p className="nota">São dez meses. Você vive o ano lá, em cinco épocas, e volta quando o ano virar.{vida.trabalho.atual ? ' O emprego não espera.' : ''}</p>
      </Secao>
    </>
  );
}

function La({ vida, agir: agirFora, abrirPessoa }: P) {
  const agir = useNoLugar71(agirFora).agirAqui; // VIDA 74: o resultado fica na página (uma janela repetia o mesmo texto por cima)
  const { a, d } = noExterior71(vida)!, k = cenaAgora71(vida), casa = casaDeLa71(vida, a), ms = meses71(d), gente = a.gente.map(id => vida.pessoas[id]).filter((p): p is Pessoa => !!p?.vivo), ultimo = a.livre[a.livre.length - 1];
  const amizade = vida.vinculos[a.gente[3]]?.proximidade ?? 0, fim = !!a.pronto, espera = !!k && !k.feita && !fim, daEpoca = saidasNaEpoca74(a);
  const agora = () => <>
    {espera && ultimo && <p className="dito71" role="status">{ultimo.texto}</p>}
    {espera && k && <Secao titulo={k.c.id === d.porta.id ? 'Na porta' : k.c.id === d.adeus.id ? 'A despedida' : ms[a.et]}>
      <div className="falas71"><Rosto71 vida={vida} p={k.quem} t={64} /><div><small>{k.p}</small><Fala71 s={k.s} L={k.L} quem={k.quem?.nome} />{k.L < 60 && <small>O que está coberto é o que você ainda não entende em {d.lingua}. Dá para adivinhar, ou pedir de novo.</small>}</div></div>
      <div style={{ marginTop: 12 }}><ListaDeAcoes68 vida={vida} agir={agir} itens={[...k.ops.map(o => ({ id: o.id, rotulo: o.r, sobre: o.sobre, acao: op({ acao: 'cena', op: o.id }) })), ...(!k.bem && !a.ouviu ? [{ id: 'repetir', rotulo: 'Pedir para falar de novo, devagar', sobre: 'Você entende mais palavras', acao: op({ acao: 'repetir' }) }] : [])]} /></div>
    </Secao>}
    {!espera && (daEpoca.length ? <p className="dito71" role="status">{daEpoca[daEpoca.length - 1].texto}</p> : k?.feita && <p className="dito71" role="status">{k.feita.texto}</p>)}
    {fim ? <Secao titulo="O ano acabou"><p>A mala está na porta, e pesa mais que na ida. Quando o ano virar, você está em casa.</p></Secao>
      : !espera && <Secao titulo={`${d.cidade}, em ${ms[a.et].toLowerCase()}`}><Cidade74 vida={vida} a={a} agir={agir} /></Secao>}
    <Quarto71 a={a} d={d} casa={casa} amizade={amizade} />
    <div className="linha71"><div><b>{palavraDaLingua71(a.L, d.lingua)}</b><div className="barra71" aria-hidden="true"><i style={{ width: `${a.L}%` }} /></div><small>{palavraDaSaudade71(a.sau)}</small></div></div>
  </>;
  const deLa = () => <>
    <p><b>{palavraDaCasa71(casa)}</b></p>
    <ul className="gente71">{gente.map((p, i) => { const x = <><Rosto71 vida={vida} p={p} t={48} /><span><b>{p.nome}</b><small>{i < 3 ? d.casa[i].faz : 'Da escola. Fala rápido e espera você'}</small></span></>; return <li key={p.id}>{abrirPessoa ? <button type="button" className="gente71__um" onClick={() => abrirPessoa(p.id)}>{x}</button> : <span className="gente71__um">{x}</span>}</li>; })}</ul>
    {!fim && <Voltar vida={vida} agir={agir} />}
  </>;
  const diario = () => (a.feitas.length ? <ul className="diario71">{a.feitas.map(f => <li key={f.id}><b>{ms[a.cenas.indexOf(f.id)] ?? ''}</b>{f.texto}{saidasNaEpoca74(a, a.cenas.indexOf(f.id)).map((l, j) => <span key={j}> {l.texto}</span>)}</li>)}</ul> : <p className="nota">A primeira página está em branco.</p>);
  return <>
    <ol className="meses71" aria-label="As épocas do ano">{ms.slice(0, ETAPAS71).map((m, i) => <li key={m} className={i < a.et ? 'meses71__foi' : undefined} aria-current={i === a.et ? 'step' : undefined}>{m}</li>)}</ol>
    <Partes67 chave="fora71" rotulo="O ano fora" padrao="agora" nivel={3} partes={[{ id: 'agora', rotulo: 'Agora', ver: agora }, { id: 'casa', rotulo: 'A casa de lá', ver: deLa }, { id: 'diario', rotulo: 'O diário', ver: diario }]} />
  </>;
}
function Voltar({ vida, agir }: P) {
  const [certeza, setCerteza] = useState(false);
  return certeza ? <Secao titulo="Voltar antes da hora"><p>O ano fora acaba aqui. O que você já viveu fica, e o que falta não volta.</p><div className="botoes71"><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'voltar' })}>Voltar para casa agora</BotaoAcao><button type="button" className="botao botao--discreto" onClick={() => setCerteza(false)}>Ficar mais um pouco</button></div></Secao>
    : <button type="button" className="botao botao--discreto" onClick={() => setCerteza(true)}>Voltar para casa antes da hora</button>;
}

/** Em Formação. `convite`: também mostra como pedir (em Oportunidades). */
export function Intercambio71({ pedir, ...p }: P & { pedir?: boolean }) {
  const { vida, agir } = p, x = noExterior71(vida);
  if (x) return <section className="jovem71" aria-label="O intercâmbio"><h2 className="secao__titulo">O seu ano em {x.d.cidade}</h2><La {...p} /></section>;
  if (conviteAberto71(vida)) return <section className="jovem71" aria-label="O intercâmbio"><h2 className="secao__titulo">Um ano fora</h2><Escolher {...p} /></section>;
  if (!pedir || !podeIntercambio71(vida) || !destinosAbertos71(vida).length) return null;
  return <section className="jovem71" aria-label="O intercâmbio"><Secao titulo="Um ano fora"><p>Dez meses noutro país, na casa de uma família, uma vez na vida.</p><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'pedir' })}>Pedir o folheto</BotaoAcao></Secao></section>;
}

/** Na ficha do filho: o convite, as notícias de lá, ou a possibilidade de oferecer. */
export function FilhoFora71({ vida, agir, p }: P & { p: Pessoa }) {
  const x = vida.intercambio71, abertos = destinosAbertos71(vida), [id, setId] = useState(abertos[0]?.id ?? '');
  if (x?.filho?.id === p.id) {
    const f = x.filho, d = destino71(f.dest)!, k = contatoAgora71(vida), feitos = f.contatos.filter(c => c.feito);
    return (
      <section className="jovem71" aria-label={`O ano de ${p.nome} fora`}>
        <h3 className="secao__titulo">{p.nome} em {d.cidade}</h3>
        {k && <Decisoes68 key={k.item.id} vida={vida} agir={agir} titulo="Chegou notícia" itens={[{ id: `${f.t}-${k.item.id}`, titulo: k.t, corpo: <><div className={`video71${k.c.meio === 'carta' ? ' video71--carta' : ''}`}><Rosto71 vida={vida} p={p} t={72} /><p>{k.p}</p></div><p><b>O que dá para reparar</b></p><ul className="sinais71">{k.sinais.map(s => <li key={s}>{s}</li>)}</ul></>, opcoes: k.ops.map(o => ({ id: o.id, rotulo: o.r, efeito: o.sobre, acao: op({ acao: 'filho_contato', op: o.id }) })) }]} />}
        {feitos.length > 0 && <ul className="diario71">{feitos.map(c => <li key={c.id}>{c.feito!.texto}</li>)}</ul>}
        <p className="nota">Mora com {f.la[0]} e {f.la[1]}. Volta quando o ano virar.</p>
      </section>
    );
  }
  if (!filhoPode71(vida, p) || !abertos.length) return null;
  if (x?.conviteFilho?.id !== p.id) return x?.conviteFilho ? null : <section className="jovem71" aria-label="Intercâmbio"><Secao titulo="Um ano fora"><p>{p.nome} pode passar dez meses na casa de uma família de outro país.</p><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'filho_abrir', id: p.id })}>Pôr o folheto na mesa</BotaoAcao></Secao></section>;
  const d = abertos.find(y => y.id === id) ?? abertos[0];
  return (
    <section className="jovem71" aria-label="Intercâmbio">
      <h3 className="secao__titulo">O ano fora de {p.nome}</h3>
      <fieldset className="escolhe71"><legend>Para onde</legend>{abertos.map(y => <button type="button" key={y.id} aria-pressed={y.id === d.id} onClick={() => setId(y.id)}><b>{y.cidade}, {nomeDoPais(y.pais)}</b><small>{y.porque}</small></button>)}</fieldset>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[...formasDoFilho71(vida, p, d).map(f => ({ id: f.id, rotulo: f.valor ? `${f.rotulo} (${dinheiro(f.valor)})` : f.rotulo, sobre: f.diz, acao: op({ acao: 'filho_mandar', dest: d.id, paga: f.id }) })), { id: 'nao', rotulo: 'Dizer que não', sobre: `${p.nome} se afasta um pouco`, acao: op({ acao: 'filho_nao' }) }]} />
    </section>
  );
}

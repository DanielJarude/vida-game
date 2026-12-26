/** VIDA 71 · a tela do humorista: a noite (a ordem, a sala, o que acontece), a casa (o caderno, as licenças) e a carreira. */
import { useMemo, useState } from 'react';
import { anoDe } from '../../motor/tempo';
import { idade } from '../../motor/nucleo';
import { portaHumor71 } from '../../motor/sistemas/portas71';
import {
  assuntos71, cache71, casosHumor71, comNome71, evento71, forca71, nivelHumor71, nomeNaPraca71, PEDE71, presente71, sala71, semLicenca71, TETO_LAP71, textoDaPiada71, VAIA71, vale71, viveDoHumor71,
  type Caderno71, type Humor71 as EstadoH, type OpHumor71
} from '../../motor/v71/humor71';
import { fatos71, type Fatos71 } from '../../motor/v71/dados/contexto71';
import { alvo71, piada71, TEMAS71 } from '../../motor/v71/dados/piadas71';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Diario70, Linha70, Medida70, Passos70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, Opcoes71, RostoG71, useTopo71, type Extras71, type P71 } from './pecasPalco71';
import { Plateia71 } from './Plateia71';

const op = (x: OpHumor71 extends infer T ? T extends OpHumor71 ? Omit<T, 'o'> : never : never) => ({ o: 'humor71', ...x } as OpHumor71);
const A = (x: Parameters<typeof op>[0]) => acao71(op(x));
const vezes = (n: number, um: string, mais: string) => `${n} ${n === 1 ? um : mais}`;

export function Humor71({ vida, agir, abrirPessoa, extras = [] }: P71 & { abrirPessoa?: (id: string) => void; extras?: Extras71 }) {
  const h = vida.humor71;
  const f = useMemo(() => fatos71(vida), [vida]);
  if (!portaHumor71(vida)) return null;
  const convite = (
    <section className="palco71" aria-label="O palco do humor"><Bloco71 t="Fazer rir">
      <p>{anoDe(vida.t) >= 1985 ? 'Há palco aberto na cidade: três piadas, um microfone e gente que não veio por sua causa.' : 'Procuram quem faça rir entre um número e outro.'} As piadas saem da sua vida.</p>
      <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'comecar' })}>Pôr o nome na lista</BotaoAcao>
    </Bloco71></section>
  );
  if (!h) return extras.length ? <div className="palco71"><Partes67 chave="humor71" rotulo="Partes da vida de humorista" padrao="noites" nivel={3} partes={[{ id: 'noites' as const, rotulo: 'As noites', oque: 'O primeiro palco', ver: () => convite }, ...extras]} /></div> : convite;
  const casos = casosHumor71(vida, f), livres = h.livres, abertas = h.datas.filter(d => d.nota === undefined).length + (h.show ? 1 : 0);
  if (h.show) return <div className="palco71"><Noite vida={vida} agir={agir} h={h} f={f} /></div>;
  return <div className="palco71">
    <Partes67 chave="humor71" rotulo="Partes da vida de humorista" padrao="noites" nivel={3} partes={[
      { id: 'noites' as const, rotulo: 'As noites', oque: 'As datas do ano e a ordem das piadas', conta: abertas, ver: () => <Noites vida={vida} agir={agir} h={h} f={f} /> },
      { id: 'casa' as const, rotulo: 'Em casa', oque: 'O caderno e quem aparece nele', conta: casos.filter(c => !c.feito).length, ver: () => <EmCasa vida={vida} agir={agir} h={h} f={f} abrirPessoa={abrirPessoa} livres={livres} /> },
      { id: 'carreira' as const, rotulo: 'Carreira', oque: 'Os degraus e o seu nome', ver: () => <Carreira vida={vida} agir={agir} h={h} /> },
      ...extras
    ]} />
  </div>;
}
type T = P71 & { h: EstadoH; f: Fatos71 };

/** O que a piada é, em poucas palavras. */
function marcas(h: EstadoH, f: Fatos71, c: Caderno71): string {
  const p = piada71(c.k)!, quem = p.cita ? alvo71(f, c.k) : undefined;
  return [p.tema, p.longa ? 'comprida' : 'curta', p.ousa && 'pode irritar alguém', quem && !h.lic.includes(quem.id) && `${quem.nome} não sabe`, p.pede && `só depois de "${piada71(p.pede[0])!.t}" e "${piada71(p.pede[1])!.t}"`, c.v > 0 && `contada ${vezes(c.v, 'vez', 'vezes')}`, c.lap >= 7 && 'lapidada'].filter(Boolean).join(', ');
}

function Noites({ vida, agir, h, f }: T) {
  const [qual, setQual] = useState<number | null>(null);
  const livre = h.datas.map((d, k) => ({ d, k })).filter(x => x.d.nota === undefined), k = livre.some(x => x.k === qual) ? qual! : livre[livre.length - 1]?.k;
  const [seguiu, setSeguiu] = useState(-1), topo = useTopo71<HTMLDivElement>(`${h.n}${seguiu}`);
  // Uma coisa por vez: primeiro como foi, depois a próxima ordem.
  if (h.ultimo && k !== undefined && seguiu !== h.n) return <div ref={topo}><Depois vida={vida} agir={agir} h={h} f={f} /><button type="button" className="botao botao--primario" onClick={() => setSeguiu(h.n)}>Preparar a próxima noite</button></div>;
  return <div ref={topo}>
    {h.ano && <p className="aviso70">{h.ano}</p>}
    {h.ultimo && k === undefined && <Depois vida={vida} agir={agir} h={h} f={f} />}
    {livre.length > 1 && <div className="fichas71" role="group" aria-label="As datas do ano">{livre.map(x => <button type="button" key={x.k} aria-pressed={x.k === k} onClick={() => setQual(x.k)}>{x.d.nome}</button>)}</div>}
    {k !== undefined ? <Ordem key={`${h.n}-${k}`} vida={vida} agir={agir} h={h} f={f} k={k} /> : <p className="nota">As noites deste ano já foram. {viveDoHumor71(vida) ? 'O resto da agenda corre sozinho.' : 'No ano que vem chamam de novo.'}</p>}
  </div>;
}

function Ordem({ vida, agir, h, f, k }: T & { k: number }) {
  const d = h.datas[k], s = sala71(d.s), cad = h.caderno.filter(c => vale71(f, c)), [ids, setIds] = useState<string[]>([]), temas = TEMAS71.filter(t => cad.some(c => piada71(c.k)!.tema === t));
  const [filtro, setFiltro] = useState<string>('Todas'), [pg, setPg] = useState(0), quem = presente71(vida, d);
  const vis = cad.filter(c => filtro === 'Todas' || piada71(c.k)!.tema === filtro), pags = Math.ceil(vis.length / 3), p1 = Math.min(pg, Math.max(0, pags - 1)), paga = cache71(vida, s), falta = s.quer - ids.length;
  const alterna = (c: string) => setIds(l => l.includes(c) ? l.filter(x => x !== c) : l.length < s.quer ? [...l, c] : l);
  return <>
    <div className="duas71">
      <div><h3>{d.nome}</h3><p className="nota">{s.sobre}</p><Plateia71 sala={s} ano={f.ano} temp={s.n0} i={0} quem={quem?.nome} />
        <div className="dica71"><RostoG71 vida={vida} g={h.mestre} chave="mestre71" t={44} desde={h.desde} /><p style={{ margin: 0 }}>{s.dica} <small>{paga ? `Paga ${dinheiroCheio(paga)}` : 'Paga um lanche'}</small></p></div></div>
      <div className="folha71"><b>A ordem de hoje</b>
        {Array.from({ length: s.quer }, (_, i) => { const id = ids[i], p = id ? piada71(id) : undefined; return <div key={i} className={p ? undefined : 'vazia'}><i>{i + 1}</i><span>{p ? p.t : i === 0 ? 'Quem abre?' : i === s.quer - 1 ? 'Quem fecha?' : ''}</span>
          {p && i > 0 && <button type="button" className="mini71" aria-label={`Subir ${p.t}`} onClick={() => setIds(l => { const x = [...l]; [x[i - 1], x[i]] = [x[i], x[i - 1]]; return x; })}>↑</button>}
          {p && <button type="button" className="mini71" aria-label={`Tirar ${p.t}`} onClick={() => alterna(id)}>×</button>}</div>; })}
        {falta > 0 ? <p style={{ margin: '12px 0 0' }}>{falta === 1 ? 'Falta 1 piada.' : `Faltam ${falta} piadas.`}</p> : <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'subir', d: k, ids })} variante="principal">Subir no palco</BotaoAcao>}
      </div>
    </div>
    <Bloco71 t="Escolha no caderno">
      <div className="fichas71" role="group" aria-label="Assunto">{['Todas', ...temas].map(t => <button type="button" key={t} aria-pressed={filtro === t} onClick={() => { setFiltro(t); setPg(0); }}>{t}</button>)}</div>
      <div className="caderno71">{vis.map((c, i) => { const n = ids.indexOf(c.k); return <button type="button" key={c.k} className={Math.floor(i / 4) === p1 ? undefined : 'longe71'} aria-pressed={n >= 0} disabled={n < 0 && falta === 0} onClick={() => alterna(c.k)}><b>{n >= 0 && <i>{n + 1}</i>}{piada71(c.k)!.t}</b><span>{textoDaPiada71(f, c)}</span><small>{marcas(h, f, c)}</small></button>; })}</div>
      {pags > 1 && <div className="lh71 mais71"><button type="button" className="botao botao--secundario" onClick={() => setPg((p1 + 1) % pags)}>Virar a página ({p1 + 1} de {pags})</button></div>}
    </Bloco71>
  </>;
}

const REAGE: [number, string[]][] = [[82, ['A sala veio abaixo.', 'Teve gente batendo na mesa.', 'Riram, pararam e riram de novo.']], [66, ['Risada aberta, até do fundo.', 'Riram alto.', 'Uma mulher enxugou o olho.']], [50, ['Risada boa, das que passam logo.', 'Metade riu, metade gostou.', 'Sorrisos e duas gargalhadas.']], [34, ['Alguém riu por educação.', 'Uma tosse, um copo.', 'Riram no lugar errado.']], [-1, ['Deu para ouvir o gelo derreter.', 'Alguém pediu a conta.', 'Um silêncio com eco.']]];
function Noite({ vida, agir, h, f }: T) {
  const sh = h.show!, d = h.datas[sh.d], s = sala71(d.s), u = sh.res[sh.res.length - 1], cu = u && h.caderno.find(c => c.k === u.k), falta = sh.ids.length - sh.i, ev = sh.ev ? evento71(vida, d) : undefined, quem = presente71(vida, d);
  const topo = useTopo71<HTMLDivElement>(`${sh.i}${sh.ev ? 'e' : ''}`), t = (k: string) => piada71(k)?.t ?? '';
  return <div ref={topo}>
    <p className="saldo70"><span>{d.nome}, {sh.i} de {sh.ids.length}</span><b>{sh.temp >= 68 ? 'Sala na mão' : sh.temp >= 48 ? 'Sala morna' : sh.temp >= 30 ? 'Sala fria' : 'Sala perdida'}</b></p>
    <div className="duas71 gruda71"><Plateia71 sala={s} ano={f.ano} temp={sh.temp} nota={sh.dito ? sh.temp : u?.nota} i={sh.i} quem={quem?.nome} /><div aria-live="polite">
      {cu && !sh.dito && <blockquote className="contou71"><p>{textoDaPiada71(f, cu)}</p><footer>{REAGE.find(([n]) => u.nota >= n)![1][sh.i % 3]}</footer></blockquote>}
      {sh.dito && <p className="fala70">{sh.dito}</p>}
      {sh.vaia ? <Bloco71 t="Vaia"><p>Começou no fundo e veio andando para a frente.</p><Opcoes71 vida={vida} agir={agir} itens={VAIA71.map((x, i) => ({ id: String(i), r: x.r, ef: i === 1 && s.paga ? 'Metade do cachê; a noite acaba aqui' : x.ef, op: op({ acao: 'vaia', op: i }) }))} /></Bloco71>
        : ev ? <Bloco71 t={comNome71(vida, d, ev.t)}><p>{comNome71(vida, d, ev.x)}</p><Opcoes71 vida={vida} agir={agir} itens={ev.ops.map((x, i) => ({ id: String(i), r: comNome71(vida, d, x.r), ef: x.ef, op: op({ acao: 'evento', op: i }) }))} /></Bloco71>
        : falta > 0 ? <Bloco71 t={sh.i === 0 ? 'A luz acendeu em você' : 'A próxima'}><p><b>{t(sh.ids[sh.i])}</b></p>
          <div className="lh71"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'contar' })} variante="principal">Contar</BotaoAcao>{sh.i > 0 && falta > 1 && <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'trocar' })}>Trocar por "{t(sh.ids[sh.i + 1])}"</BotaoAcao>}</div></Bloco71>
        : <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'fechar' })} variante="principal">Boa noite, gente</BotaoAcao>}
    </div></div>
  </div>;
}

function Depois({ vida, h, f }: T) {
  const u = h.ultimo!, pior = [...u.res].sort((a, b) => a.nota - b.nota)[0], melhor = [...u.res].sort((a, b) => b.nota - a.nota)[0];
  const quem = [...new Set(u.res.map(r => piada71(r.k)?.cita ? alvo71(f, r.k) : undefined).filter((p): p is NonNullable<typeof p> => !!p && !h.lic.includes(p.id)))];
  return <section aria-label="A última noite">
    <div className="cena70"><RostoG71 vida={vida} g={h.mestre} chave="mestre71" t={88} desde={h.desde} /><div><h3>{h.mestre.nome}, na porta dos fundos</h3><p>{u.saiu ? `"Já me vaiaram em dez cidades. Come alguma coisa."` : u.nota >= 70 ? '"Você ouviu a sala hoje. Isso ninguém ensina."' : u.nota >= 52 ? '"Teve noite aí dentro. Não a noite toda."' : '"Piada boa, ordem ruim. Ou o contrário. Vai para casa e descobre."'}</p></div></div>
    <Bloco71 t="Piada a piada"><ul className="notas71">{u.res.map((r, k) => <li key={k}><b>{piada71(r.k)?.t}</b><Medida70 valor={r.nota} rotulo={`Como a sala recebeu "${piada71(r.k)?.t}"`} />{(r === pior || r === melhor) && <small>{r.p}</small>}</li>)}</ul></Bloco71>
    <p className="nota">{u.ganho ? `Entraram ${dinheiroCheio(u.ganho)}. ` : 'Pagaram com um lanche. '}{quem.length > 0 && `${quem.map((p, i) => (i ? (i === quem.length - 1 ? ' e ' : ', ') : '') + p.nome).join('')} ${quem.length === 1 ? 'virou piada sem saber' : 'viraram piada sem saber'}.`}</p>
  </section>;
}

function EmCasa({ vida, agir, h, f, abrirPessoa, livres }: T & { abrirPessoa?: (id: string) => void; livres: number }) {
  const assuntos = assuntos71(vida, f), contadas = h.caderno.filter(c => c.v > 0 && c.lap < TETO_LAP71 && vale71(f, c)).sort((a, b) => forca71(a) - forca71(b)).slice(0, 4), gente = semLicenca71(vida, f).slice(0, 4), casos = casosHumor71(vida, f), escreveu = h.caderno.find(c => c.k === h.escreveu);
  const [ver, setVer] = useState(false);
  return <>
    <p className="saldo70"><span>Este ano, em casa</span><b>{livres ? vezes(livres, 'noite livre', 'noites livres') : 'Sem noites livres'}</b></p>
    <Decisoes68 vida={vida} agir={agir} titulo="O que aconteceu fora do palco" itens={casos.map(c => ({ id: `${c.id}-${vida.t}`, titulo: c.t, sobre: c.sobre, corpo: <p>{c.x}</p>, ...(c.feito ? { feito: c.feito } : {}), opcoes: c.ops.map(o => ({ id: String(o.op), rotulo: o.r, efeito: o.ef, acao: A({ acao: 'caso', id: c.id, op: o.op }) })) }))} />
    {escreveu && <blockquote className="contou71"><p>{textoDaPiada71(f, escreveu)}</p><footer>"{piada71(escreveu.k)!.t}" entrou no caderno.</footer></blockquote>}
    {assuntos.map(a => <Bloco71 key={a.s + livres} t={a.deixa}><Opcoes71 vida={vida} agir={agir} itens={a.ks.map(k => { const p = piada71(k)!; return { id: k, r: p.t, ef: [p.longa ? 'Comprida' : 'Curta', p.f >= 72 ? 'forte' : p.pede ? 'fecha a noite, depois das outras duas' : undefined, p.ousa && 'pode irritar alguém', p.cita && 'expõe quem aparece'].filter(Boolean).join('; '), op: op({ acao: 'escrever', k }) }; })} /></Bloco71>)}
    {livres > 0 && contadas.length > 0 && <Bloco71 t="Cortar palavras"><p>Uma noite livre, e a piada fica mais forte.</p><div className="lh71">{contadas.map(c => <BotaoAcao key={c.k} vida={vida} agir={agir} acao={A({ acao: 'cortar', k: c.k })}>{piada71(c.k)!.t}</BotaoAcao>)}</div></Bloco71>}
    {livres > 0 && gente.length > 0 && <Bloco71 t="Contar antes para quem aparece"><ul className="linhas70">{gente.map(p => <Linha70 key={p.id} vida={vida} p={p} abrir={abrirPessoa} sub="Ainda não sabe que é piada."><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'licenca', quem: p.id })}>Contar antes <span className="sr-only">para {p.nome}</span></BotaoAcao></Linha70>)}</ul></Bloco71>}
    <button type="button" className="botao botao--secundario" aria-expanded={ver} onClick={() => setVer(x => !x)}>{ver ? 'Fechar o caderno' : `Abrir o caderno (${h.caderno.length})`}</button>
    {ver && <div className="caderno71" style={{ marginTop: 12 }}>{h.caderno.map(c => { const bom = vale71(f, c); return <div key={c.k}><b>{piada71(c.k)?.t}</b>{bom && <span>{textoDaPiada71(f, c)}</span>}<small>{bom ? marcas(h, f, c) : 'Guardada: a vida mudou, e ela não serve mais.'}</small><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'riscar', k: c.k })} variante="discreto" ocultarBloqueado>Riscar <span className="sr-only">{piada71(c.k)?.t}</span></BotaoAcao></div>; })}</div>}
  </>;
}

const NOMES = ['Palco aberto', 'Festas', 'Turnê', 'A gravação'];
function Carreira({ vida, agir, h }: Omit<T, 'f'>) {
  const n = nivelHumor71(h), boas = [...h.noites].sort((a, b) => b.nota - a.nota)[0];
  return <>
    <Passos70 passos={NOMES} atual={n} />
    <section><h3>Seu nome</h3><p>{nomeNaPraca71(h.rep)}. {h.noites.length === 0 ? 'Ainda sem nenhuma noite.' : `${vezes(h.noites.length, 'noite', 'noites')} de palco.`}</p><Medida70 valor={h.rep} rotulo="Seu nome" />
      {n < 3 && <p className="nota">Para o próximo degrau: {[h.rep < PEDE71[n + 1].rep && 'mais nome', h.noites.length < PEDE71[n + 1].n && `${vezes(PEDE71[n + 1].n - h.noites.length, 'noite', 'noites')} de palco`].filter(Boolean).join(' e ')}.</p>}
      {boas && <p>A melhor noite: {sala71(boas.s).sobre.toLowerCase()}, em {anoDe(boas.t)}.</p>}</section>
    <Bloco71 t="Quem você conheceu nas salas"><ul className="linhas70">{([['mestre', 'Ensina sem dizer que está ensinando'], ['rival', 'Conta na mesma noite que você']] as const).map(([k, sub]) => <li key={k} className="linha70"><div className="linha70__a"><RostoG71 vida={vida} g={h[k]} chave={`${k}71`} t={44} desde={h.desde} /><span className="linha70__t"><b>{h[k].nome} {h[k].sobrenome}</b><small>{sub}</small></span></div></li>)}</ul></Bloco71>
    <Diario70 titulo="O que ficou gravado" itens={h.gravou.map(g => ({ t: g.t, texto: `${g.nome}. ${g.nota >= 74 ? 'Repetem até hoje.' : g.nota >= 62 ? 'Foi bem.' : 'Passou tarde da noite.'}` })).reverse()} />
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[
      ...(!viveDoHumor71(vida) ? [{ id: 'viver', rotulo: 'Viver disso', sobre: vida.trabalho.atual ? 'Você deixa o trabalho de agora; a agenda do ano passa a ser o seu salário' : 'A agenda do ano passa a ser o seu salário', acao: A({ acao: 'viver' }) }] : []),
      ...(vida.trabalho.atual?.ocupacaoId === 'humorista' ? [{ id: 'estrada', rotulo: 'Viver em turnê', sobre: 'Paga mais e deixa menos noites em casa', acao: A({ acao: 'estrada' }) }] : []),
      { id: 'parar', rotulo: 'Guardar o caderno', sobre: `Você para de subir no palco${idade(vida) >= 60 ? ', de cabeça erguida' : ''}`, acao: A({ acao: 'parar' }) }
    ]} />
  </>;
}

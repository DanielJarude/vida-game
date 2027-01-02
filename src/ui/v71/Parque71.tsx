/** VIDA 71 · a tela do parque de diversões: o mapa, a semana, o que acontece com os portões abertos e as contas do ano. */
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Empresa, Vida } from '../../motor/tipos';
import type { Ops70 } from '../../motor/v70/ops70';
import { anoDe } from '../../motor/tempo';
import {
  caixaDoParque71, custoRevisao71, EMPRESTIMO71, estadoDoItem71, existe71, funciona71, livre71, ocupa71, ORDEM71, PECAS_PARQUE71 as PC, SALARIO71, SEMANAS_DO_ANO71, somarAno71, temporadaViva71, TERRENO71, u71, zona71,
  type Item71, type Parque71 as Estado, type Temporada71, type Tipo71
} from '../../motor/sistemas/parqueConta71';
import {
  antecipado71, aperto71, custoDaSemana71, equipe71, jeitos71, leitura71, longe71, nomeDaSemana71, origemP71, relatoDoAno71, situacao71, temporadaDaqui71, textoDaQueixa71, valor71, type OpParque71
} from '../../motor/v71/parque71';
import { custoLocal, custosFixos } from '../../motor/sistemas/empresas';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { acao70, Rosto70 } from '../v70/pecasLar70';
import { Desenho71, Mapa71 } from './MapaParque71';
import { CenaParada77 } from '../Movimento77';
import { Bloco71, Fichas71, Opcoes71, useFoco71, useNoLugar71, type Op71 } from './pecas71';
import '../v70/casos70.css';
import './posses71.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; e: Empresa };
type SemO<T> = T extends unknown ? Omit<T, 'o' | 'em'> : never;
const feliz = (n: number) => (n >= 72 ? 'Contentes' : n >= 52 ? 'Nem tanto' : 'Reclamando');
const tom = (n: number) => (n < 0 ? 'neg71' : undefined);
const mais = (n: number) => n.toLocaleString('pt-BR');

export function Parque71({ vida, agir, e }: P) {
  const p = e.setor!.parque71!, t = temporadaViva71(p), foco = useFoco71(), topo = useRef<HTMLDivElement>(null);
  const { agirAqui, texto } = useNoLugar71(agir), passo = `${t?.fase ?? '-'}${t?.k ?? ''}`, antes = useRef(passo);
  useEffect(() => { if (antes.current !== passo) { antes.current = passo; topo.current?.scrollIntoView?.({ block: 'start' }); } }, [passo]);
  const A = (op: SemO<OpParque71>): Acao => acao70({ o: 'parque71', em: e.id, ...op } as unknown as Ops70), M = (base: number) => dinheiroCheio(valor71(vida, e, base));
  const comum = { vida, agir: agirAqui, e, p, A, M, fala: texto };
  return <div className="parque71" {...foco}><div ref={topo} className="topo71">{!t ? <Escolha {...comum} /> : t.fase === 'plano' ? <Plano {...comum} t={t} /> : t.fase === 'fim' ? <Fim {...comum} t={t} /> : <Aberto {...comum} t={t} />}</div></div>;
}
interface C extends P { p: Estado; A: (op: SemO<OpParque71>) => Acao; M: (base: number) => string; fala?: string }
const curto = (e: Empresa) => { const x = e.nome.replace(/^(Luna Parque|Parque de Diversões|Parque|Diversões)\s*/i, '').replace(/^(d[aeo]s?)\s+/i, '') || e.nome; return (x.length <= 13 ? x : x.split(' ')[0].slice(0, 13)).toUpperCase(); };
const seco = (e: Empresa) => zona71(e.municipioId) === 'seco';
const Cab = ({ vida, e, titulo, sub }: { vida: Vida; e: Empresa; titulo: string; sub: string }) => { const c = caixaDoParque71(vida, e); return <p className="saldo70 saldo71"><span><b>{titulo}</b><small>{sub}</small></span><span className="dir71"><small>Caixa do parque</small><b className={tom(c)}>{dinheiroCheio(c)}</b></span></p>; };

/* ------------------------------------------------------------------ o ano: como vai ser */
function Escolha({ vida, agir, e, p, A }: C) {
  const g = equipe71(vida, e).ger, ult = p.hist[p.hist.length - 1], l = leitura71(vida, e), longe = longe71(vida, e), aperto = aperto71(e);
  return <>
    <Cab vida={vida} e={e} titulo={p.n ? `Temporada ${p.n + 1}` : 'A primeira temporada'} sub={`Cinco semanas: ${temporadaDaqui71(e)}`} />
    <Mapa71 p={p} l={{ ...l, filas: {} }} clima="sol" nome={curto(e)} seco={seco(e)} cheio={false} />
    <CenaParada77 />
    {!p.n && <p>{origemP71(vida, e)}</p>}
    <Bloco71 titulo="Como vai ser este ano?">
      <Opcoes71 vida={vida} agir={agir} ops={[...(longe ? [] : [{ id: 's', r: 'Semana a semana, com você', ef: 'Monta, conserta, põe preço e responde ao que acontece. O que faltar no fim do ano fica com quem está lá', acao: A({ acao: 'semanas' }) }]),
        ...jeitos71(e).map(j => ({ id: j.id, r: `O ano todo com ${g?.n ?? 'quem gerencia'}: ${j.r.charAt(0).toLowerCase()}${j.r.slice(1)}`, ef: j.ef, acao: A({ acao: 'ano', jeito: j.id }) }))]} />
      {aperto && <p className="nota">Mais um ano assim e o caixa acaba: {aperto}. {p.itens.filter(i => PC[i.t].atrai).length < 3 ? 'Com menos de três brinquedos, a bilheteria não paga a folha.' : 'Dá para vender um brinquedo parado, pôr dinheiro seu na empresa ou trocar quem gerencia.'}</p>}
      {longe && <p className="nota">O parque fica em outra cidade: daqui, só deixando o ano com quem gerencia.</p>}
      {p.n - p.novo >= 3 && <p className="nota">Faz {p.n - p.novo} temporadas que não chega brinquedo novo, e o público já conhece todos.</p>}
    </Bloco71>
    {ult && <Bloco71 titulo="As temporadas"><ul className="pistas71">{[...p.hist].reverse().slice(0, 5).map(h => <li key={h.t}><b>{anoDe(h.t)}</b>: {mais(h.vis)} visitantes, {h.res < 0 ? 'faltaram' : 'sobraram'} {dinheiroCheio(Math.abs(h.res))} depois do imposto</li>)}</ul></Bloco71>}
  </>;
}

/* ------------------------------------------------------------------ entre uma semana e outra */
type Parte = 'montar' | 'cuidar' | 'casa' | 'frente';
function Plano({ vida, agir, e, p, t, A, M, fala }: C & { t: Temporada71 }) {
  const [comprando, setCompra] = useState<Tipo71>(), [sel, setSel] = useState<number>(), [movendo, setMove] = useState(false), [serv, setServ] = useState(false), [parte, setParte] = useState<Parte>('montar'), [aviso, setAviso] = useState<string>();
  const caixa = useRef<HTMLDivElement>(null), l = leitura71(vida, e), clima = t.climas[t.k], sem = nomeDaSemana71(t, t.k), it = p.itens.find(i => i.id === sel), g = equipe71(vida, e), u = u71(vida, e), tem = caixaDoParque71(vida, e) / u, custo = custoDaSemana71(l, t);
  const solta = () => { setCompra(undefined); setSel(undefined); setMove(false); setAviso(undefined); };
  const noMapa = (k?: number) => requestAnimationFrame(() => { const bs = caixa.current?.querySelectorAll<HTMLElement>('[data-mapa] button'), b = k === undefined ? caixa.current?.querySelector<HTMLElement>('[data-mapa] button[tabindex="0"]') : bs?.[k]; b?.focus({ preventScroll: true }); b?.scrollIntoView?.({ block: 'center' }); });
  const sobe = () => caixa.current?.scrollIntoView?.({ block: 'start' });
  const tocar = (x: number, y: number) => {
    setAviso(undefined); const i = p.itens.find(z => ocupa71(z).some(([a, b]) => a === x && b === y));
    if (movendo && it) { if (!livre71(p, it.t, x, y, it.id)) setAviso(PC[it.t].larg ? 'Precisa de dois lotes livres lado a lado.' : 'Esse lote está ocupado.'); else if (agir(A({ acao: 'mover', i: it.id, x, y }))) setMove(false); return; }
    if (i) { setCompra(undefined); setSel(sel === i.id ? undefined : i.id); return; }
    if (!comprando) { setAviso('Lote vazio. Escolha abaixo o que montar.'); return; }
    if (!livre71(p, comprando, x, y)) { setAviso('Precisa de dois lotes livres lado a lado.'); return; }
    if (tem < PC[comprando].preco) { setAviso(`Faltam ${M(PC[comprando].preco - tem)}.`); return; }
    if (agir(A({ acao: 'montar', t: comprando, x, y })) && tem - PC[comprando].preco < PC[comprando].preco) setCompra(undefined);
  };
  const velhos = p.itens.filter(i => PC[i.t].atrai).sort((a, b) => Number(!!b.lacrado) - Number(!!a.lacrado) || b.d - a.d), nomes = (xs: Item71[]) => xs.map(i => PC[i.t].n.toLowerCase()).join(', '), lac = velhos.filter(i => i.lacrado), mal = velhos.filter(i => !i.lacrado && !i.fechado && i.d >= 75 && funciona71(i.t, clima));
  const falas = [...(mal.length ? [`Se abrir sem revisar, vai parar com gente: ${nomes(mal)}.`] : []), ...(lac.length ? [`A fiscalização só tira o lacre com revisão completa: ${nomes(lac)}.`] : []), ...l.queixas.map(q => textoDaQueixa71(vida, e, q))];
  const aperto = tem < custo, sobra = l.bilhete + l.lanche - custo, brinq = velhos.length > 1 ? [...velhos].sort((a, b) => PC[b.t].preco - PC[a.t].preco)[0] : undefined, quem = g.ger ?? g.mec;
  const conserto = (i: Item71, tudo: boolean): Op71 => ({ id: tudo ? 'tudo' : 'pouco', r: `${tudo ? 'Revisão completa' : 'Apertar e lubrificar'}, ${M(custoRevisao71(i, tudo))}`, ef: i.lacrado ? 'Tira o lacre. Reabre já nesta semana' : tudo ? 'Fica como novo. Fechado nesta semana' : 'Melhora um pouco. Abre normalmente', acao: A({ acao: 'revisar', i: i.id, tudo }) });
  const fechar = (ev: MouseEvent) => { const k = it ? it.y * 6 + it.x : 0; solta(); if (ev.detail === 0) noMapa(k); };
  return <div ref={caixa} className="topo71">
    <Cab vida={vida} e={e} titulo={sem.n} sub={`Semana ${t.k + 1} de ${SEMANAS_DO_ANO71}. ${sem.t}`} />
    <Mapa71 p={p} l={l} clima={clima} nome={curto(e)} seco={seco(e)} cheio={false} sel={sel} onde={movendo ? it?.t : comprando} tocar={tocar} sair={solta} />
    <CenaParada77 />
    {(aviso ?? fala) && <p className="fala71" role="status">{aviso ?? fala}</p>}
    <div className="prev71"><span><b>{mais(l.vis)}</b><small>devem vir</small></span><span><b>{feliz(l.ale)}</b><small>é como vão sair</small></span><span><b className={tom(sobra)}>{M(sobra)}</b><small>{sobra < 0 ? 'deve faltar' : 'deve sobrar'}</small></span></div>
    {it ? <Bloco71 titulo={PC[it.t].n} lado={<button type="button" className="botao botao--discreto" onClick={fechar}>Fechar</button>}>
      {movendo ? <p>Toque num lote marcado no mapa.</p> : <>
        {PC[it.t].atrai > 0 && <p>{it.lacrado ? 'Lacrado pela fiscalização.' : `${estadoDoItem71(it.d)}. ${!funciona71(it.t, clima) ? 'Com o tempo desta semana, não abre.' : it.fechado ? 'Em revisão nesta semana.' : `Fila prevista: ${l.filas[it.id] ?? 0} minutos.`}`}</p>}
        {PC[it.t].atrai > 0 && <Opcoes71 vida={vida} agir={agir} ops={[conserto(it, true), conserto(it, false)]} />}
        <div className="grupo-acoes grupo-acoes--linha"><button type="button" className="botao botao--secundario" onClick={ev => { setMove(true); if (ev.detail === 0) noMapa(); else sobe(); }}>Mudar de lugar, {M(1500)}</button><BotaoAcao vida={vida} agir={a => { const ok = agir(a); if (ok) solta(); return ok; }} acao={A({ acao: 'vender', i: it.id })}>Vender por {M(PC[it.t].preco * 0.5)}</BotaoAcao></div></>}
    </Bloco71> : <>
      <Bloco71><div className="abre71"><p>{falas.length ? <><b>{quem.n}:</b> “{falas.slice(0, 2).join(' ')}”</> : <><b>{quem.n}:</b> “Por mim, pode abrir.”</>}</p><BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'abrir' })}>Abrir os portões</BotaoAcao></div></Bloco71>
      {aperto ? <p className="aviso70" role="status"><b>O caixa não paga a semana.</b> Abrir custa {M(custo)}. Se vier pouca gente, o parque fica devendo; três anos seguidos fechando no vermelho, e ele quebra.</p> : tem < custo * 2 ? <p className="aviso70" role="status">Cada semana custa {M(custo)}, com gente ou sem. O caixa garante só esta.</p> : null}
      {tem < custo * 1.5 && !comprando && <Bloco71 titulo="De onde tirar dinheiro"><Opcoes71 vida={vida} agir={agir} ops={[
        { id: 'banco', r: `Pegar ${M(EMPRESTIMO71.pega)} no banco`, ef: `Devolve ${M(EMPRESTIMO71.devolve)}: ${M(EMPRESTIMO71.parcela)} por semana. O que faltar sai do caixa no fim do ano`, acao: A({ acao: 'emprestimo' }) },
        { id: 'antes', r: `Vender ingresso antecipado, ${M(antecipado71(vida, e))}`, ef: 'Entra hoje. Nas próximas duas semanas, a bilheteria rende um terço a menos', acao: A({ acao: 'antecipado' }) },
        { id: 'bolso', r: 'Pôr dinheiro seu', ef: 'Sai da sua conta para o caixa do parque', acao: { tipo: 'empresa', empresaId: e.id, decisao: 'aportar' } as Acao },
        ...(brinq ? [{ id: 'vende', r: `Vender: ${PC[brinq.t].n.toLowerCase()}, ${M(PC[brinq.t].preco * 0.5)}`, ef: 'Metade do que custou. Vem menos gente', acao: A({ acao: 'vender', i: brinq.id }) }] : [])]} /></Bloco71>}
      <Fichas71<Parte> rotulo="Preparar a semana" valor={parte} aoMudar={x => { setParte(x); setCompra(undefined); }} itens={[['montar', 'Montar'], ['cuidar', velhos.some(i => i.d >= 75 || i.lacrado) ? 'Revisar (!)' : 'Revisar'], ['casa', 'Preço e equipe'], ['frente', 'Semanas']]} />
      {parte === 'montar' && <Bloco71><p className="nota">{comprando ? `${PC[comprando].n}: toque num lote marcado no mapa.` : 'Escolha e toque num lote vazio.'} Guarde {M(custo)} para cada semana aberta.{p.itens.filter(i => PC[i.t].atrai > 0).length >= 4 ? ' A partir daqui, cada brinquedo novo também encarece o seguro e a luz do parque todo.' : ''}</p>
        <Fichas71 rotulo="O que montar" valor={serv ? 's' : 'b'} itens={[['b', 'Brinquedos'], ['s', 'Comida, banheiro e sombra']]} aoMudar={x => { setServ(x === 's'); setCompra(undefined); }} />
        <div className="loja71" role="group" aria-label="O que montar">{ORDEM71.filter(x => existe71(x, anoDe(vida.t)) && !PC[x].atrai === serv).map(x => <button type="button" key={x} className="cartao71 peca71" aria-pressed={comprando === x} disabled={tem < PC[x].preco} onClick={ev => { setSel(undefined); setAviso(undefined); if (comprando === x) { setCompra(undefined); return; } setCompra(x); if (ev.detail === 0) noMapa(); else sobe(); }}><svg viewBox={PC[x].larg ? '-60 -58 120 62' : '-34 -68 68 72'} aria-hidden="true"><Desenho71 t={x} chuva /></svg><span><b>{PC[x].n}</b><small>{M(PC[x].preco)}. {PC[x].ef}{p.itens.some(i => i.t === x) && PC[x].atrai ? '. Você já tem: um segundo atrai menos' : ''}</small></span></button>)}</div>
        {p.linhas < 6 && <Opcoes71 vida={vida} agir={agir} ops={[{ id: 'terreno', r: `Comprar o terreno do lado, ${M(TERRENO71)}`, ef: 'Seis lotes a mais', acao: A({ acao: 'terreno' }) }]} />}</Bloco71>}
      {parte === 'cuidar' && <Bloco71><div className="lista71">{velhos.map(i => <button type="button" key={i.id} onClick={() => { setSel(i.id); sobe(); }}><span><b>{PC[i.t].n}</b><small>{i.lacrado ? 'Lacrado pela fiscalização' : i.fechado ? 'Em revisão nesta semana' : estadoDoItem71(i.d)}</small></span><meter min={0} max={100} low={26} high={50} optimum={100} value={100 - i.d} aria-label={`Estado: ${estadoDoItem71(i.d)}`} /></button>)}</div><p className="nota">Quem trabalha muito gasta mais. Se está “Precisa parar” e abre assim mesmo, para sozinho.</p></Bloco71>}
      {parte === 'casa' && <Bloco71><div className="passo71"><span><b>Ingresso: {M(p.preco)}</b><small>{p.preco > l.justo * 1.25 ? 'Caro para o que o parque tem' : p.preco < l.justo * 0.8 ? 'Barato: enche, e as filas crescem' : 'Preço justo para o parque de hoje'}</small></span><span className="grupo-acoes grupo-acoes--linha"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'preco', d: -5 })}>Baixar {M(5)}</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'preco', d: 5 })}>Subir {M(5)}</BotaoAcao></span></div>
        <div className="passo71"><span><b>Equipe: {p.equipe} pessoas</b><small>{p.equipe < l.precisa ? `O certo seriam ${l.precisa}. Com menos, as filas andam devagar` : p.equipe > l.precisa + 1 ? `${l.precisa} bastariam` : 'Do tamanho certo'}. {M(SALARIO71)} por pessoa, por semana</small></span><span className="grupo-acoes grupo-acoes--linha"><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'equipe', d: -1 })}>Uma a menos</BotaoAcao><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'equipe', d: 1 })}>Uma a mais</BotaoAcao></span></div>
        <p className="nota">Quem está sempre por aqui: {g.mec.n}, na manutenção; {g.bil.n}, na bilheteria; {g.ani.n}, no mascote.</p></Bloco71>}
      {parte === 'frente' && <Bloco71><ol className="semanas71">{t.climas.map((_, k) => { const s = nomeDaSemana71(t, k), h = t.sems[k]; return <li key={k} aria-current={k === t.k ? 'step' : undefined}><b>{s.n}</b><small>{h ? `${mais(h.vis)} visitantes, ${h.res >= 0 ? 'sobraram' : 'faltaram'} ${M(Math.abs(h.res))}` : s.t}</small></li>; })}</ol>
        {g.ger && <details className="detalhes"><summary>Deixar o resto do ano com {g.ger.n}</summary><Opcoes71 vida={vida} agir={agir} ops={jeitos71(e).map(j => ({ id: j.id, r: j.r, ef: j.ef, acao: A({ acao: 'ano', jeito: j.id }) }))} /></details>}</Bloco71>}
    </>}
  </div>;
}

/* ------------------------------------------------------------------ portões abertos e a conta da semana */
const Linhas = ({ itens, total }: { itens: [string, number, string][]; total: [string, number, string] }) => <dl className="conta71">{itens.filter(x => Math.abs(x[1]) >= 1).map(([n, x, s]) => <div key={n}><dt>{n}</dt><dd className={tom(x)}>{s}</dd></div>)}<div className="conta71__total"><dt>{total[0]}</dt><dd className={tom(total[1])}>{total[2]}</dd></div></dl>;
function Aberto({ vida, agir, e, p, t, A, M }: C & { t: Temporada71 }) {
  const l = leitura71(vida, e), sem = nomeDaSemana71(t, t.k), s = situacao71(vida, e), clima = t.climas[t.k], h = t.sems[t.k];
  const linha = (n: string, x: number): [string, number, string] => [n, x, M(x)];
  return <>
    <Cab vida={vida} e={e} titulo={sem.n} sub={`Semana ${t.k + 1} de ${SEMANAS_DO_ANO71}. ${t.fase === 'aberto' ? 'Portões abertos' : 'Portões fechados'}`} />
    <Mapa71 p={p} l={h ? { ...l, vis: h.vis } : l} clima={clima} nome={curto(e)} seco={seco(e)} cheio />
    <CenaParada77 />
    {t.fase === 'aberto' ? s ? <Bloco71 titulo={clima === 'noite' ? 'No meio da noite' : 'No meio do dia'}><div className="historia71">{s.q && <Rosto70 vida={vida} p={s.q} t={56} />}<p>{s.texto}</p></div><Opcoes71 vida={vida} agir={agir} ops={s.ops.map(o => ({ id: o.id, r: o.r, ef: o.ef, acao: A({ acao: 'responder', op: o.id }) }))} /></Bloco71>
      : <BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'seguir' })}>Fechar a semana</BotaoAcao>
      : h && <>
        {t.avisos.map(x => <p key={x} className="aviso70" role="alert">{x}</p>)}
        <Bloco71 titulo="Portões fechados" lado={<b className={`valor71 ${tom(h.res) ?? ''}`}>{M(h.res)}</b>}>
          {s?.op && <p role="status">{s.op.diz}</p>}
          <p>{mais(h.vis)} visitantes. {h.ale >= 72 ? 'Saíram contentes, com criança dormindo no colo.' : h.ale >= 52 ? 'Saíram mais ou menos.' : 'Saíram reclamando.'}</p>
          <meter className="ale71" min={0} max={100} low={52} high={72} optimum={100} value={h.ale} aria-label="Como o público saiu" />
          {l.queixas.length > 0 && <><h4>No livro de visitas</h4><ul className="pistas71">{l.queixas.slice(0, 3).map(q => <li key={`${q.k}${q.t ?? ''}`}>{textoDaQueixa71(vida, e, q)}</li>)}</ul></>}
          <Linhas itens={[linha('Ingressos', h.bilhete), linha('Lanchonete', h.lanche), linha('Equipe', -h.folha), linha('Luz, seguro e limpeza', -h.fixo), linha('Parcela do banco', -h.parcela), linha('O que aconteceu na semana', h.extra)]} total={linha('A semana', h.res)} />
          <BotaoAcao vida={vida} agir={agir} variante="principal" acao={A({ acao: 'seguir' })}>{t.k >= SEMANAS_DO_ANO71 - 1 ? 'Fechar a temporada' : `Preparar: ${nomeDaSemana71(t, t.k + 1).n.toLowerCase()}`}</BotaoAcao>
        </Bloco71></>}
  </>;
}

/* ------------------------------------------------------------------ o fim da temporada */
function Fim({ vida, e, p, t, M, fala }: C & { t: Temporada71 }) {
  const c = somarAno71(vida, e), s = (k: 'vis' | 'bilhete' | 'lanche' | 'folha' | 'fixo' | 'extra') => t.sems.reduce((a, x) => a + x[k], 0), g = equipe71(vida, e).ger;
  const cidade = custosFixos(vida, e).reduce((a, x) => a + x.valor, 0) / custoLocal(e.municipioId), res = c.receita - c.custos - cidade, linha = (n: string, x: number): [string, number, string] => [n, x, M(x)];
  const melhor = t.sems.reduce((a, x, k) => (x.res > t.sems[a].res ? k : a), 0), relato = t.modo === 'gerente' ? relatoDoAno71(t) : [];
  return <>
    <Cab vida={vida} e={e} titulo="Fim da temporada" sub="Portões fechados. No resto do ano, só fins de semana" />
    <Mapa71 p={p} l={{ ...leitura71(vida, e), filas: {} }} clima="sol" nome={curto(e)} seco={seco(e)} cheio={false} />
    <CenaParada77 />
    {fala && <p className="fala71" role="status">{fala}</p>}
    <Bloco71 titulo={res > 90000 ? 'Um ano bom' : res > 0 ? 'Deu para pagar tudo' : 'Um ano no vermelho'}>
      <p>{mais(s('vis'))} pessoas passaram pelo portão na temporada. A melhor semana foi: {nomeDaSemana71(t, melhor).n.toLowerCase()}.</p>
      {relato.length > 0 && <><h4>O que {g?.n ?? 'quem gerencia'} contou</h4><ul className="pistas71">{relato.map(x => <li key={x}>{x}</li>)}</ul></>}
      <Linhas itens={[linha('Ingressos', s('bilhete')), linha('Lanchonete', s('lanche')), linha('Ingresso antecipado', t.antec?.v ?? 0), linha('Fins de semana no resto do ano', c.fds), linha('Equipe da temporada', -s('folha')), linha('Luz, seguro e limpeza', -s('fixo')), linha('Revisões e mudanças', -t.consertos), linha('Juros do banco', t.pegou ? EMPRESTIMO71.pega - EMPRESTIMO71.devolve : 0), linha('O que aconteceu nas semanas', s('extra')), linha('Terreno, gerência e equipe fixa do ano', -cidade)]} total={linha('O ano, antes do imposto', res)} />
      <p className="nota">{t.obras > 0 ? `Em obras e brinquedos novos foram ${M(t.obras)}, fora desta conta. ` : t.obras < 0 ? `A venda de brinquedos rendeu ${M(-t.obras)}, fora desta conta. ` : ''}Tudo entra no caixa quando o ano virar. A fama do parque está em {e.reputacao} de 100{t.antes !== e.reputacao ? `; começou o ano em ${t.antes}` : ''}.</p>
    </Bloco71>
  </>;
}

/**
 * VIDA 69 · A LOJA. Todas as lojas têm a mesma forma, em três passos: as SEÇÕES (com desenho), a LISTA (cartão limpo:
 * desenho, nome, marca e preço) e a PÁGINA do produto, onde moram os detalhes e as escolhas. Um botão só para filtrar,
 * com os filtros ligados à vista; o dinheiro sempre no alto; o coração guarda na lista de desejos.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import type { Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import { disponivel } from '../../../motor/sistemas/dinheiro';
import { FAIXAS_DE_PRECO, normalizarBusca } from '../../../motor/sistemas/lojas';
import { filtrarComCorrecao55 } from '../../../motor/v55/buscaParecida55';
import { desejado69, type TipoDeDesejo69 } from '../../../motor/v69/desejos69';
import { dinheiroCurto } from '../../leituraMaterial';
import { BotaoAcao } from '../../comum';
import { comecarDoAlto69, useAltura69 } from '../voltar69';
import { LIMPO69, POR_PAGINA69, useEstadoDaLoja69, type EstadoLoja69 } from './estado69';
import './loja69.css';

export type Agir69 = (a: Acao) => boolean;
export interface Oferta69 { marca?: string; preco: number; atr?: Record<string, string> }
export interface Item69 {
  id: string;
  /** As seções em que aparece (um móvel pode estar em dois ambientes). */
  secoes: string[];
  nome: string;
  /** A linha de baixo do nome, quando não é a marca. */
  sub?: string;
  /** O que a busca lê além do nome e das marcas. */
  busca?: string;
  ofertas: Oferta69[];
  atr?: Record<string, string>;
  niveis?: (string | undefined)[];
  /** Os números que ordenam ("qualidade", "nova", "conforto"): do maior para o menor. */
  ordem?: Record<string, number>;
  img: (largura: number, marca?: string) => ReactNode;
  /** "É seu", "Em uso". */
  meu?: string;
  selo?: string;
  /** O que vai no lugar do preço ("Adoção"). */
  preco?: string;
  desejo?: { tipo: TipoDeDesejo69; id: string; loja?: string; marca?: string; variante?: string };
  dados?: Record<string, string | number>;
}
export interface Secao69 { id: string; nome: string; img?: (largura: number) => ReactNode; nota?: string }
export interface Filtro69 { id: string; rotulo: string; todos?: string; opcoes: { id: string; rotulo: string }[] }

interface Props {
  vida: Vida; agir: Agir69; loja: string; itens: Item69[]; secoes: Secao69[];
  /** "peça/peças", "veículo/veículos". */
  um: string; varios: string;
  nomeDaMarca?: (id: string) => string;
  filtros?: Filtro69[];
  niveis?: { rotulo: string; nome: (id: string) => string }[];
  ordens?: { id: string; rotulo: string }[];
  /** As faixas de preço (a de carros é outra). */
  precos?: typeof FAIXAS_DE_PRECO;
  /** O que cabe no bolso (o carro cabe com a entrada). */
  cabe?: (preco: number) => boolean; notaDoBolso?: string;
  /** O filtro com que a loja abre (a de usados, nos usados). */
  inicial?: Record<string, string>;
  /** Na entrada, antes das seções; e na lista. */
  intro?: ReactNode; extra?: (secao: string) => ReactNode;
  noCartao?: (x: Item69, o: Oferta69) => ReactNode;
  /** VIDA 73: comprar sem abrir a página (a oferta que o cartão mostra). Quem pede escolha antes não tem. */
  comprar?: (x: Item69, o: Oferta69) => Acao | undefined;
  /** Nada tem preço (o abrigo): sem filtro nem ordem de preço. */
  semPreco?: boolean;
  classe?: string; cartao?: string;
  pagina: (x: Item69, ofertas: Oferta69[], voltar: () => void) => ReactNode;
  lado?: ReactNode;
  comparar?: (ids: string[], tirar: (id: string) => void) => ReactNode;
}

export function Coracao69({ vida, agir, d, nome }: { vida: Vida; agir: Agir69; d: NonNullable<Item69['desejo']>; nome: string }) {
  const on = desejado69(vida, d.tipo, d.id);
  const { tipo, id } = d;
  return (
    <button type="button" className="coracao69" aria-pressed={on} aria-label={on ? `Tirar dos desejos: ${nome}` : `Guardar nos desejos: ${nome}`} title={on ? 'Está na lista de desejos' : 'Guardar na lista de desejos'}
      onClick={() => agir({ tipo: 'personalizar', op: on ? { o: 'desejo69', fazer: 'tirar', tipo, id } : { o: 'desejo69', fazer: 'guardar', ...d } })}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20s-7.5-4.700-7.5-10.200A4.300 4.300 0 0 1 12 7.300a4.300 4.300 0 0 1 7.500 2.500C19.500 15.300 12 20 12 20Z" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" /></svg>
    </button>
  );
}

const ORDENS = [{ id: 'menor', rotulo: 'Menor preço' }, { id: 'maior', rotulo: 'Maior preço' }, { id: 'nome', rotulo: 'Nome (A–Z)' }, { id: 'marca', rotulo: 'Marca (A–Z)' }];

/** "Todos os produtos", "Todas as peças". */
const todosOs = (varios: string) => (/^(armas|peças|joias|obras|motos|bicicletas)/.test(varios) ? `Todas as ${varios}` : `Todos os ${varios}`);

export function Loja69(p: Props) {
  const { vida, agir, itens } = p;
  // Uma loja de uma seção só, ou de poucos produtos, vai direto à lista.
  const semSecoes = p.secoes.length < 2 || itens.length <= 8;
  const [e, mudar] = useEstadoDaLoja69(vida.id, p.loja, { ...(semSecoes ? { vista: 'lista', secao: 'tudo' } : {}), atr: p.inicial ?? {} });
  const raiz = useRef<HTMLDivElement>(null);
  const aberto = e.vista === 'produto' ? itens.find(x => x.id === e.produto) : undefined;
  const vista = aberto ? 'produto' : e.vista === 'secoes' && !semSecoes ? 'secoes' : 'lista';
  const secao = p.secoes.some(s => s.id === e.secao) ? e.secao : 'tudo';
  const chave = `${p.loja}|${vista}|${vista === 'secoes' ? '' : secao}|${aberto?.id ?? ''}`;
  useAltura69(raiz, chave);
  // Quem usa teclado ou leitor de tela chega ao título da tela nova (menos na primeira, que é da folha).
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  useEffect(() => { if (primeira.current) { primeira.current = false; return; } titulo.current?.focus({ preventScroll: true }); }, [chave]);

  const bolso = Math.max(0, disponivel(vida));
  const cabe = p.cabe ?? ((x: number) => x <= bolso);
  const nomeDaMarca = (o: Oferta69) => (o.marca ? p.nomeDaMarca?.(o.marca) ?? o.marca : 'Sem marca');
  const faixa = (p.precos ?? FAIXAS_DE_PRECO).find(f => f.id === e.preco);
  const passa = (x: Item69) => x.ofertas.filter(o => (!e.marca || o.marca === e.marca) && (faixa?.min === undefined || o.preco >= faixa.min) && (faixa?.max === undefined || o.preco <= faixa.max) && (!e.bolso || cabe(o.preco))
    && (p.filtros ?? []).every(f => !e.atr[f.id] || (o.atr?.[f.id] ?? x.atr?.[f.id]) === e.atr[f.id]));
  const abrirSecao = (id: string) => { comecarDoAlto69(`${p.loja}|lista|${id}|`); mudar({ vista: 'lista', secao: id, ...(id === e.secao ? { texto: '' } : { ...LIMPO69, niveis: [], painel: false, atr: daEntrada }) }); };
  // O filtro com que a loja abre (novo ou usado) vale também para as seções; os outros são da lista em que se estava.
  const daEntrada = Object.fromEntries(Object.keys(p.inicial ?? {}).map(k => [k, e.atr[k] ?? '']));
  const naEntrada = (x: Item69) => Object.entries(daEntrada).every(([k, v]) => !v || x.atr?.[k] === v || x.ofertas.some(o => o.atr?.[k] === v));
  const abrirProduto = (id: string) => { comecarDoAlto69(`${p.loja}|produto|${secao}|${id}`); mudar({ vista: 'produto', produto: id, painel: false }); };

  if (aberto) {
    const ofertas = passa(aberto);
    const voltar = () => mudar({ vista: 'lista', produto: undefined });
    return (
      <div className={`loja69 ${p.classe ?? ''}`} ref={raiz} data-loja={p.loja} data-vista69="produto">
        <Topo vida={vida} voltar={voltar} rotulo={p.secoes.find(s => s.id === secao)?.nome ?? todosOs(p.varios)} />
        <article className="produto69" data-produto={aberto.id} {...dados(aberto)}>
          <header className="produto69__cab"><h2 ref={titulo} tabIndex={-1}>{aberto.nome}</h2>{aberto.desejo && !aberto.meu && <Coracao69 vida={vida} agir={agir} d={aberto.desejo} nome={aberto.nome} />}</header>
          {p.pagina(aberto, ofertas.length ? ofertas : aberto.ofertas, voltar)}
        </article>
      </div>
    );
  }
  if (vista === 'secoes') {
    const aqui = itens.filter(naEntrada);
    const busca = (texto: string) => { if (texto) mudar({ ...LIMPO69, atr: daEntrada, texto, vista: 'lista', secao: 'tudo', niveis: [] }); };
    return (
      <div className={`loja69 ${p.classe ?? ''}`} ref={raiz} data-loja={p.loja} data-vista69="secoes">
        <Topo vida={vida} />
        {p.intro}
        <h2 className="sr-only" ref={titulo} tabIndex={-1}>Seções da loja</h2>
        <label className="loja69__busca"><span className="sr-only">Buscar nesta loja</span><input type="search" value="" onChange={ev => busca(ev.target.value)} placeholder={`Buscar em ${aqui.length} ${p.varios}`} autoComplete="off" /></label>
        {(p.filtros ?? []).filter(f => f.id in daEntrada && f.opcoes.every(o => itens.some(x => x.atr?.[f.id] === o.id || x.ofertas.some(y => y.atr?.[f.id] === o.id)))).map(f => (
          <div key={f.id} className="fichas69" role="radiogroup" aria-label={f.rotulo}>{[...f.opcoes, { id: '', rotulo: f.todos ?? 'Todos' }].map(o => <button key={o.id} type="button" role="radio" aria-checked={daEntrada[f.id] === o.id} className="ficha69" onClick={() => mudar({ atr: { ...e.atr, [f.id]: o.id } })}>{o.rotulo}</button>)}</div>
        ))}
        <ul className="secoes69">
          {p.secoes.map(s => {
            const xs = aqui.filter(x => x.secoes.includes(s.id));
            if (!xs.length) return null;
            // VIDA 73: o que tem aviso no lugar do preço (lugar fechado) não entra na conta do "desde".
            const comPreco = xs.filter(x => !x.preco), min = Math.min(...(comPreco.length ? comPreco : xs).flatMap(x => x.ofertas.map(o => o.preco)));
            return <li key={s.id}><button type="button" data-secao69={s.id} onClick={() => abrirSecao(s.id)}><span className="secoes69__img" aria-hidden="true">{(s.img ?? xs[0]?.img)?.(150)}</span><b>{s.nome}</b><small>{s.nota ?? `${xs.length} ${xs.length === 1 ? p.um : p.varios}, desde ${dinheiroCurto(min)}`}</small></button></li>;
          })}
        </ul>
        <button type="button" className="botao botao--secundario loja69__tudo" onClick={() => abrirSecao('tudo')}>Ver tudo ({aqui.length} {p.varios})</button>
      </div>
    );
  }

  const daSecao = itens.filter(x => secao === 'tudo' || x.secoes.includes(secao));
  // As fichas de dentro da seção: só quando há mais de uma escolha, e cada nível depende do de cima.
  const linhas: { k: number; rotulo: string; atual: string; opcoes: { id: string; nome: string; n: number }[] }[] = [];
  let recorte = daSecao;
  for (const [k, n] of (p.niveis ?? []).entries()) {
    const conta = new Map<string, number>();
    for (const x of recorte) { const v = x.niveis?.[k]; if (v) conta.set(v, (conta.get(v) ?? 0) + 1); }
    const atual = conta.has(e.niveis[k] ?? '') ? e.niveis[k] : '';
    if (conta.size > 1) linhas.push({ k, rotulo: n.rotulo, atual, opcoes: [...conta].map(([id, q]) => ({ id, nome: n.nome(id), n: q })) });
    if (atual) recorte = recorte.filter(x => x.niveis?.[k] === atual); else if (conta.size > 1) break;
  }
  const q = normalizarBusca(e.texto);
  const textoDe = (x: Item69) => normalizarBusca(`${x.nome} ${x.busca ?? ''} ${x.ofertas.map(nomeDaMarca).join(' ')}`);
  const minimo = (x: { os: Oferta69[] }) => Math.min(...x.os.map(o => o.preco));
  const lista = filtrarComCorrecao55(recorte, q, textoDe, x => !q || q.split(/\s+/).every(t => textoDe(x).includes(t)))
    .filter(x => !e.meus || !!x.meu).map(x => ({ x, os: passa(x) })).filter(y => y.os.length)
    .sort((a, b) => e.ordem === 'menor' ? minimo(a) - minimo(b) : e.ordem === 'maior' ? Math.max(...b.os.map(o => o.preco)) - Math.max(...a.os.map(o => o.preco)) : e.ordem === 'nome' ? a.x.nome.localeCompare(b.x.nome) : e.ordem === 'marca' ? nomeDaMarca(a.os[0]).localeCompare(nomeDaMarca(b.os[0])) || minimo(a) - minimo(b) : e.ordem ? (b.x.ordem?.[e.ordem] ?? 0) - (a.x.ordem?.[e.ordem] ?? 0) || minimo(a) - minimo(b) : 0);
  const comparados = (e.comparar ?? []).filter(id => itens.some(x => x.id === id));
  const alternar = (id: string) => mudar({ comparar: comparados.includes(id) ? comparados.filter(x => x !== id) : comparados.length < 3 ? [...comparados, id] : comparados });
  return (
    <div className={`loja69 ${p.classe ?? ''}${p.lado ? ' loja69--lado' : ''}`} ref={raiz} data-loja={p.loja} data-vista69="lista">
      <Topo vida={vida} voltar={semSecoes ? undefined : () => mudar({ vista: 'secoes', painel: false })} rotulo="Seções" />
      <div className="loja69__corpo">
        <div className="loja69__lista">
          {semSecoes && p.intro}
          <h2 ref={titulo} tabIndex={-1}>{p.secoes.find(s => s.id === secao)?.nome ?? todosOs(p.varios)}</h2>
          {linhas.map(l => (
            <div key={l.k} className="fichas69" role="radiogroup" aria-label={l.rotulo}>
              {[{ id: '', nome: 'Tudo', n: 0 }, ...l.opcoes].map(o => <button key={o.id} type="button" role="radio" aria-checked={l.atual === o.id} className="ficha69" onClick={() => mudar({ niveis: [...e.niveis.slice(0, l.k), o.id], quantos: POR_PAGINA69 })}>{o.nome}{o.n ? ` (${o.n})` : ''}</button>)}
            </div>
          ))}
          {p.extra?.(secao)}
          <Barra p={p} e={e} mudar={mudar} itens={recorte} total={lista.length} nomeDaMarca={nomeDaMarca} comparar={!!p.comparar} />
          {e.bolso && p.notaDoBolso && <p className="nota">{p.notaDoBolso}</p>}
          {p.comparar && comparados.length > 1 && p.comparar(comparados, alternar)}
          {!lista.length && <div className="loja69__nada"><p>Nada com esses filtros.</p><button type="button" className="botao botao--secundario" onClick={() => mudar({ ...LIMPO69, niveis: [], atr: Object.fromEntries(Object.keys(daEntrada).map(k => [k, ''])) })}>Limpar os filtros</button></div>}
          <ul className={`grade69 ${p.cartao ?? ''}`}>
            {lista.slice(0, e.quantos).map(({ x, os }) => {
              const o = os[0];
              const outras = new Set(os.map(y => y.marca)).size - 1;
              return (
                <li key={x.id} className="cartao69" data-produto={x.id} data-estado={x.meu === 'Em uso' ? 'em-uso' : x.meu ? 'seu' : 'disponivel'} {...dados(x)}>
                  {x.desejo && !x.meu && <Coracao69 vida={vida} agir={agir} d={{ ...x.desejo, ...(o.marca && x.desejo.tipo !== 'veiculo' ? { marca: o.marca } : {}) }} nome={x.nome} />}
                  <button type="button" className="cartao69__abre" onClick={() => abrirProduto(x.id)}>
                    <span className="cartao69__img">{x.img(140, o.marca)}</span>
                    <b className="cartao69__nome">{x.nome}</b>
                    <small>{x.sub ?? `${nomeDaMarca(o)}${outras > 0 ? ` e mais ${outras}` : ''}`}</small>
                    {x.selo && <small className="cartao69__selo">{x.selo}</small>}
                    <strong className="cartao69__preco">{x.meu ?? x.preco ?? dinheiroCurto(o.preco)}</strong>
                    {!x.meu && !x.preco && o.preco > bolso && p.comprar && <small className="cartao69__falta">faltam {dinheiroCurto(o.preco - bolso)}</small>}
                  </button>
                  {(() => { const a = p.comprar?.(x, o); return a && <div className="cartao69__comprar"><BotaoAcao vida={vida} agir={agir} acao={a} variante="principal" semMotivo={!x.meu}>Comprar</BotaoAcao></div>; })()}
                  {p.noCartao?.(x, o)}
                  {p.comparar && e.comparar && <label className="cartao69__comparar"><input type="checkbox" checked={comparados.includes(x.id)} disabled={comparados.length >= 3 && !comparados.includes(x.id)} onChange={() => alternar(x.id)} /> Comparar</label>}
                </li>
              );
            })}
          </ul>
          {lista.length > e.quantos && <button type="button" className="botao botao--secundario loja69__tudo" onClick={() => mudar({ quantos: e.quantos + POR_PAGINA69 })}>Ver mais ({lista.length - e.quantos})</button>}
        </div>
        {p.lado}
      </div>
    </div>
  );
}
const dados = (x: Item69) => Object.fromEntries(Object.entries(x.dados ?? {}).map(([k, v]) => [`data-${k}`, v]));

/** O alto da loja: a volta e o dinheiro, sempre à vista. */
export function Topo({ vida, voltar, rotulo }: { vida: Vida; voltar?: () => void; rotulo?: string }) {
  return (
    <div className="topo69">
      {voltar ? <button type="button" className="topo69__volta" onClick={voltar}><span aria-hidden="true">←</span> {rotulo ?? 'Voltar'}</button> : <span />}
      <span className="topo69__saldo"><small>Para gastar</small> <b>{dinheiroCurto(Math.max(0, disponivel(vida)))}</b></span>
    </div>
  );
}

function Barra({ p, e, mudar, itens, total, nomeDaMarca, comparar }: { p: Props; e: EstadoLoja69; mudar: (x: Partial<EstadoLoja69>) => void; itens: Item69[]; total: number; nomeDaMarca: (o: Oferta69) => string; comparar: boolean }) {
  const m = (x: Partial<EstadoLoja69>) => mudar({ ...x, quantos: POR_PAGINA69 });
  const marcas = [...new Map(itens.flatMap(x => x.ofertas).filter(o => o.marca).map(o => [o.marca!, nomeDaMarca(o)])).entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const existe = (f: Filtro69, id: string) => itens.some(x => x.atr?.[f.id] === id || x.ofertas.some(o => o.atr?.[f.id] === id));
  const filtros = (p.filtros ?? []).map(f => ({ ...f, opcoes: f.opcoes.filter(o => existe(f, o.id) || e.atr[f.id] === o.id) })).filter(f => f.opcoes.length > 1 || e.atr[f.id]);
  const ordens = [...(p.ordens ?? []), ...ORDENS.filter(o => (o.id !== 'marca' || marcas.length > 1) && !(p.semPreco && (o.id === 'menor' || o.id === 'maior')))];
  const ligados: { rotulo: string; tirar: Partial<EstadoLoja69> }[] = [
    ...filtros.filter(f => e.atr[f.id]).map(f => ({ rotulo: f.opcoes.find(o => o.id === e.atr[f.id])?.rotulo ?? '', tirar: { atr: { ...e.atr, [f.id]: '' } } })),
    ...(e.marca ? [{ rotulo: marcas.find(x => x[0] === e.marca)?.[1] ?? e.marca, tirar: { marca: '' } }] : []),
    ...(e.preco ? [{ rotulo: (p.precos ?? FAIXAS_DE_PRECO).find(f => f.id === e.preco)?.rotulo ?? '', tirar: { preco: '' } }] : []),
    ...(e.meus ? [{ rotulo: 'Só o que já é meu', tirar: { meus: false } }] : []),
    ...(e.ordem ? [{ rotulo: ordens.find(o => o.id === e.ordem)?.rotulo ?? '', tirar: { ordem: '' } }] : [])
  ];
  const Lista = ({ rotulo, valor, vazio, opcoes, ao }: { rotulo: string; valor: string; vazio: string; opcoes: { id: string; rotulo: string }[]; ao: (x: string) => void }) => (
    <label className="campo campo--compacto"><span className="campo__rotulo">{rotulo}</span><select value={valor} onChange={ev => ao(ev.target.value)}><option value="">{vazio}</option>{opcoes.map(o => <option key={o.id} value={o.id}>{o.rotulo}</option>)}</select></label>
  );
  return (
    <div className="barra69">
      <div className="barra69__linha">
        <label className="loja69__busca"><span className="sr-only">Buscar nesta seção</span><input type="search" value={e.texto} onChange={ev => m({ texto: ev.target.value })} placeholder={marcas.length > 1 ? 'Produto ou marca' : `Buscar ${p.varios}`} autoComplete="off" /></label>
        <button type="button" className="botao botao--secundario" aria-expanded={!!e.painel} onClick={() => mudar({ painel: !e.painel })}>Filtrar{ligados.length ? ` (${ligados.length})` : ''}</button>
      </div>
      {e.painel && (
        <div className="barra69__painel" role="group" aria-label="Filtros">
          {Lista({ rotulo: 'Ordenar', valor: e.ordem, vazio: 'Como na loja', opcoes: ordens, ao: ordem => m({ ordem }) })}
          {!p.semPreco && Lista({ rotulo: 'Preço', valor: e.preco, vazio: 'Qualquer', opcoes: (p.precos ?? FAIXAS_DE_PRECO).filter(f => f.id), ao: preco => m({ preco }) })}
          {marcas.length > 1 && Lista({ rotulo: 'Marca', valor: e.marca, vazio: 'Todas', opcoes: marcas.map(([id, rotulo]) => ({ id, rotulo })), ao: marca => m({ marca }) })}
          {filtros.map(f => <span key={f.id}>{Lista({ rotulo: f.rotulo, valor: e.atr[f.id] ?? '', vazio: f.todos ?? 'Todos', opcoes: f.opcoes, ao: x => m({ atr: { ...e.atr, [f.id]: x } }) })}</span>)}
          {itens.some(x => x.meu) && <label className="barra69__marca"><input type="checkbox" checked={!!e.meus} onChange={ev => m({ meus: ev.target.checked })} /> Só o que já é meu</label>}
          {comparar && <label className="barra69__marca"><input type="checkbox" checked={!!e.comparar} onChange={ev => mudar({ comparar: ev.target.checked ? [] : undefined })} /> Comparar modelos (até 3)</label>}
          <button type="button" className="botao botao--principal" onClick={() => mudar({ painel: false })}>Ver {total} {total === 1 ? p.um : p.varios}</button>
        </div>
      )}
      <div className="barra69__ligados">
        {!p.semPreco && <button type="button" className="ficha69" aria-pressed={!!e.bolso} onClick={() => m({ bolso: !e.bolso })}>Cabe no meu bolso</button>}
        {ligados.map(l => <button key={l.rotulo} type="button" className="ficha69 ficha69--ligada" aria-label={`Tirar o filtro ${l.rotulo}`} onClick={() => m(l.tirar)}>{l.rotulo} <span aria-hidden="true">×</span></button>)}
        <span className="nota" role="status">{total} {total === 1 ? p.um : p.varios}</span>
      </div>
    </div>
  );
}

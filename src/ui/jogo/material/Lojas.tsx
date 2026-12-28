/**
 * 12.4.1 — A LOJA POR DENTRO: uma linha por produto, com a marca escolhida no próprio produto (o preço muda com ela) e o
 * desenho do que é — o objeto, ou a peça vestida em você (a mesma figura de Você · Aparência). Comprar muda só aquela
 * linha ("É seu"): a lista não se reordena, os filtros e a página continuam onde estavam (as escolhas de cada linha
 * moram na linha, chaveada pelo produto).
 */
import { categoriaDeJoia, NOME_CATEGORIA_DE_JOIA, ORDEM_DAS_JOIAS, subcategoriaDeJoia, type CategoriaDeJoia } from '../../../motor/dados/categoriasDeJoia29';
import { useMemo, useState } from 'react';
import { joia20, METAIS20, PEDRAS20 } from '../../../motor/dados20/joias20';
import { leituraDoMetal } from '../../avatar/joias23';
import type { Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import { idade } from '../../../motor/nucleo';
import { coisa } from '../../../motor/dados/coisas';
import { itemEstilo, lugaresDoItem, nivelDoItem, TIPOS_DE_PECA, tipoDePeca } from '../../../motor/dados/estilo';
import { segmentoDoNivel } from '../../../motor/dados/lar';
import { categoriaDaCasa, nomeDaCategoriaDaCasa } from '../../../motor/dados/categoriasDaCasa';
import { nomeDoTipoDeMovel, tipoDeMovel } from '../../../motor/dados14/moveis/catalogo';
import { AMBIENTES22, ambientesDoProduto, nomeDoAmbiente } from '../../../motor/dados22/moveis/ambientes22';
import { Conjuntos14, EncaixeNaLoja14, FuncaoNaLoja17 } from '../../v14/moveis/Moveis14';
import { funcaoDe17 } from '../../../motor/v14/moveis/funcoes17';
import { leituraDaMarca, segmentoDaMarca } from '../../../motor/sistemas/perfilDaMarca';
import { NOME_SEGMENTO_DE_MARCA, NOME_QUALIDADE, type SegmentoDeMarca } from '../../../motor/dados/perfisDeMarca';
import { MiniaturaDaPeca, visualComPecaDoRosto } from '../../avatar/MiniaturaDaPeca';
import { estabelecimento, marca as marcaPorId, NOME_CATEGORIA, type CategoriaDeProduto } from '../../../motor/dados/lojas';
import { categoriaDoProduto, indiceDeCompras, nomeDoProduto, ofertasDaLoja, SEGMENTOS, type Oferta } from '../../../motor/sistemas/lojas';
import { Loja69, type Item69 } from '../../v69/loja/Loja69';
import { contaDoLook69 } from '../../../motor/v69/look69';
import { temCoisa } from '../../../motor/sistemas/coisas';
import { nivelDaCoisa } from '../../../motor/sistemas/lar';
import type { CoisaTida } from '../../../motor/tipos';
import { sementeDaPeca, temItem } from '../../../motor/sistemas/estilo';
import { construcaoDaPeca, coresDoItem, corPrincipalDa, nomesDasCores, varianteDaCor, varianteDaVitrine } from '../../avatar/pecas';
import { corpoDaFigura } from '../../../motor/sistemas/silhueta';
import { variantesDaCoisa } from '../../../motor/dados/pertences';
import { municipio } from '../../../motor/dados/lugares';
import { BotaoAcao } from '../../comum';
import { dinheiroCurto } from '../../leituraMaterial';
import { DesenhoObjeto } from './Objetos';
import { Figura } from '../../avatar/Figura';
import { LARGURA_DE_REFERENCIA } from '../../avatar/referencia';
import { focoDaJoiaNoRosto } from '../../avatar/identidade13';
import { zonaDoFuro } from '../../../motor/dados/piercings13';
import { tatuagensNaFigura } from '../../../motor/sistemas/tatuagens';
import '../../catalogo.css';
import { furoDaJoia, furoFeito } from '../../../motor/v14/aparencia/piercings14';
import { irAosPiercings } from '../../v14/aparencia/irAosPiercings';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

interface Linha { chave: string; produto: Oferta['produto']; ofertas: (Oferta & { loja?: string })[]; categoria: CategoriaDeProduto }
/** VIDA 73: "todas:moda" não é uma loja: é o setor inteiro, com cada produto e cada marca pelo menor preço entre as lojas. */
export const lojaDeTudo73 = (segmento: string) => `todas:${segmento}`;
const setorDe73 = (lojaId: string) => (lojaId.startsWith('todas:') ? SEGMENTOS.find(s => s.id === lojaId.slice(6)) : undefined);
const DE_VESTIR: CategoriaDeProduto[] = ['vestuario', 'calcados', 'acessorios', 'otica', 'relogios', 'joias'];
const DA_CASA: CategoriaDeProduto[] = ['moveis', 'eletrodomesticos'];
const segDe = (marca?: string) => String(marca ? segmentoDaMarca(marca) ?? 1 : 1);

/**
 * VIDA 69: a loja na forma comum (`v69/loja/Loja69`): as seções com desenho (o tipo de peça, o ambiente da casa, a
 * categoria da joia), a lista de cartões limpos e a página do produto, com o provador ao lado da lista.
 */
export function LojaDaVida({ vida, agir, lojaId }: { vida: Vida; agir: (a: Acao) => boolean; lojaId: string }) {
  const setor = setorDe73(lojaId);
  const e = setor ? undefined : estabelecimento(lojaId)!;
  const i = idade(vida);
  const [provador, setProvador] = useState<ItemDoProvador[]>([]);
  // As ofertas dependem da cidade e do mercado (não do saldo): calculadas uma vez por cidade — a compra não as recria.
  const linhas = useMemo<Linha[]>(() => {
    if (setor) return indiceDeCompras(vida).filter(x => setor.categorias.includes(x.categoria)).map(x => ({
      chave: `${x.produto.tipo}:${x.produto.id}`, produto: x.produto, categoria: x.categoria,
      // As ofertas já vêm da mais barata para a mais cara: a primeira de cada marca é a melhor dela.
      ofertas: x.ofertas.filter((o, k) => x.ofertas.findIndex(y => y.marca === o.marca) === k)
    }));
    const por = new Map<string, Linha>();
    for (const o of ofertasDaLoja(vida, lojaId)) {
      const chave = `${o.produto.tipo}:${o.produto.id}`;
      const l = por.get(chave) ?? { chave, produto: o.produto, ofertas: [], categoria: categoriaDoProduto(o.produto)! };
      l.ofertas.push(o);
      por.set(chave, l);
    }
    for (const l of por.values()) l.ofertas.sort((a, b) => a.preco - b.preco);
    return [...por.values()];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lojaId, vida.moradia.municipioId]);

  // Na loja só de joias, as seções são as categorias da joalheria; na que tem roupa, os tipos de peça.
  const soJoias = linhas.every(l => l.categoria === 'joias' || l.categoria === 'relogios');
  const joiaCat = (l: Linha) => { const it = l.produto.tipo === 'item' ? itemEstilo(l.produto.id) : undefined; return it ? categoriaDeJoia(it as never) : undefined; };
  const joiaSub = (l: Linha) => { const it = l.produto.tipo === 'item' ? itemEstilo(l.produto.id) : undefined; return it ? subcategoriaDeJoia(l.produto.id, it, joia20(l.produto.id)) : undefined; };
  const daCasa = (l: Linha) => l.produto.tipo === 'coisa' && DA_CASA.includes(l.categoria);
  const secoesDe = (l: Linha): string[] => {
    if (soJoias && joiaCat(l)) return [`joia:${joiaCat(l)}`];
    if (l.produto.tipo === 'item' && DE_VESTIR.includes(l.categoria)) return [`tipo:${tipoDePeca(itemEstilo(l.produto.id)!)}`];
    if (daCasa(l)) { const xs = ambientesDoProduto(l.produto.id); return xs.length ? xs.map(a => `amb:${a}`) : [`cat:${l.categoria}`]; }
    return [`cat:${l.categoria}`];
  };
  const SECOES: { id: string; nome: string }[] = [
    ...ORDEM_DAS_JOIAS.map(c => ({ id: `joia:${c}`, nome: NOME_CATEGORIA_DE_JOIA[c] })), ...TIPOS_DE_PECA.map(t => ({ id: `tipo:${t.id}`, nome: t.nome })),
    ...AMBIENTES22.map(a => ({ id: `amb:${a.id}`, nome: a.nome })), ...(Object.keys(NOME_CATEGORIA) as CategoriaDeProduto[]).map(c => ({ id: `cat:${c}`, nome: NOME_CATEGORIA[c] }))
  ];
  const usadas = new Set(linhas.flatMap(secoesDe));
  const secoes = SECOES.filter(s => usadas.has(s.id));

  const itens: Item69[] = linhas.map(l => {
    const p = l.produto;
    const it = p.tipo === 'item' ? itemEstilo(p.id) : undefined;
    const joia = it ? joia20(p.id) : undefined;
    const meu = it ? vida.eu.estilo?.itens.find(y => y.itemId === p.id) : undefined;
    const tem = it ? temItem(vida, p.id) : temCoisa(vida, p.id) && p.id !== 'discos';
    const nivel = it ? nivelDoItem(it) : Math.round(nivelDaCoisa({ coisaId: p.id, marca: l.ofertas[0].marca } as CoisaTida));
    const vitrine = meu ? sementeDaPeca(meu) : it ? varianteDaVitrine(p.id) : '';
    const nome = cap(nomeDoProduto(p));
    return {
      id: p.id, nome, secoes: secoesDe(l), busca: it?.descricao ?? coisa(p.id)?.descricao ?? '',
      ofertas: l.ofertas.map(o => ({ marca: o.marca, preco: o.preco, atr: { segmento: segDe(o.marca) } })),
      atr: { ...(joia ? { metal: joia.metal, pedra: joia.pedra ?? 'sem' } : {}) },
      niveis: soJoias ? [joiaSub(l)] : daCasa(l) ? [tipoDeMovel(p.id, l.categoria === 'eletrodomesticos') as string] : [joiaCat(l), joiaSub(l)],
      ordem: { qualidade: nivel },
      img: (largura, marca) => it ? <MiniaturaDaPeca vida={vida} itemId={p.id} id={vitrine} largura={largura} rotulo={`${nome}, como fica em você`} marca={meu?.marca ?? marca} /> : <DesenhoObjeto coisaId={p.id} cor={variantesDaCoisa(p.id)[0].cor} tamanho={largura} rotulo={nome} marca={marca} />,
      meu: meu?.usando ? 'Em uso' : tem ? 'É seu' : undefined,
      selo: joia ? `${cap(leituraDoMetal(joia.metal))}${joia.pedra ? ` · ${PEDRAS20[joia.pedra].nome}` : ''}` : undefined,
      desejo: { tipo: p.tipo, id: p.id, loja: l.ofertas[0].loja ?? lojaId, ...(it ? { variante: vitrine } : {}) },
      dados: { nivel, ...(joia ? { material: joia.metal } : {}), ...(p.id ? { tipo: p.tipo } : {}) }
    };
  });
  const provar = (x: ItemDoProvador, trocar = false) => setProvador(l => {
    const ja = l.find(y => y.itemId === x.itemId);
    const sem = l.filter(y => y.itemId !== x.itemId);
    return ja && !trocar ? sem : [...sem, x].slice(-6);
  });
  const crianca = i < 12;
  const vestiveis = !crianca && linhas.some(l => l.produto.tipo === 'item');
  const lojaDaPeca = (id: string, marca?: string) => { const l = linhas.find(y => y.produto.id === id), x = l && setor ? lojaDaOferta(l, marca) : undefined; return x ? { loja: x } : {}; };
  const metais = [...new Set(itens.map(x => x.atr?.metal).filter(Boolean))] as (keyof typeof METAIS20)[];
  const pedras = [...new Set(itens.map(x => x.atr?.pedra).filter(x => x && x !== 'sem'))] as (keyof typeof PEDRAS20)[];
  return (
    <Loja69 vida={vida} agir={agir} loja={lojaId} itens={itens} secoes={secoes} um="produto" varios="produtos" classe="loja-vida"
      nomeDaMarca={id => marcaPorId(id)?.nome ?? id}
      niveis={soJoias ? [{ rotulo: 'Tipo', nome: x => x }] : linhas.some(daCasa) ? [{ rotulo: 'Tipo de móvel', nome: x => nomeDoTipoDeMovel(x as never) }] : [{ rotulo: 'Categoria', nome: x => NOME_CATEGORIA_DE_JOIA[x as CategoriaDeJoia] }, { rotulo: 'Tipo', nome: x => x }]}
      ordens={[{ id: 'qualidade', rotulo: 'Melhor qualidade' }]}
      filtros={[
        { id: 'segmento', rotulo: 'Segmento da marca', opcoes: ([1, 2, 3, 4, 5] as SegmentoDeMarca[]).map(f => ({ id: String(f), rotulo: cap(NOME_SEGMENTO_DE_MARCA[f]) })) },
        { id: 'metal', rotulo: 'Material', opcoes: metais.map(x => ({ id: x, rotulo: METAIS20[x].nome })) },
        { id: 'pedra', rotulo: 'Pedra', todos: 'Todas', opcoes: [{ id: 'sem', rotulo: 'Sem pedra' }, ...pedras.map(x => ({ id: x as string, rotulo: PEDRAS20[x].nome }))] }
      ]}
      intro={!e ? undefined : <p className="nota">{e.tipo === 'online' ? `Pela internet: ${e.prazo ?? 'chega em dias'}, com frete. Marca que não tem loja em ${municipio(vida.moradia.municipioId).nome} vem importada, mais cara.`
        : e.tipo === 'departamento' ? 'Uma loja grande, com várias seções e as marcas de preço médio que o país tem.' : 'O que se compra aqui fica com você: dá para usar, guardar e vender usado.'}</p>}
      extra={s => (linhas.some(daCasa) && i >= 18 && (s === 'tudo' || s.startsWith('amb:')) ? <Conjuntos14 vida={vida} agir={agir} /> : null)}
      comprar={(x, o) => {
        if (x.meu) return undefined;
        const l = linhas.find(y => y.produto.id === x.id)!;
        // O móvel com função escolhe a vaga, e a joia de furo, o furo: esses se decidem na página.
        if (l.produto.tipo === 'coisa') return funcaoDe17(x.id) && coisa(x.id)?.daCasa && !crianca ? undefined : { tipo: 'comprar_coisa', coisaId: x.id, loja: lojaDaOferta(l, o.marca) ?? lojaId, ...(o.marca ? { marca: o.marca } : {}) };
        const furo = itemEstilo(x.id)?.piercing ? furoDaJoia(x.id) : undefined;
        return furo && !furoFeito(vida, furo) ? undefined : { tipo: 'comprar_item', itemId: x.id, loja: lojaDaOferta(l, o.marca) ?? lojaId, ...(o.marca ? { marca: o.marca } : {}), variante: varianteDaVitrine(x.id) };
      }}
      noCartao={(x, o) => {
        if (!vestiveis || x.dados?.tipo !== 'item' || x.meu) return null;
        const no = provador.some(y => y.itemId === x.id);
        return <button type="button" className="botao botao--discreto cartao69__provar" aria-pressed={no} onClick={() => provar({ itemId: x.id, variante: varianteDaVitrine(x.id), marca: o.marca, ...lojaDaPeca(x.id, o.marca) })}>{no ? 'Tirar' : 'Experimentar'}</button>;
      }}
      lado={provador.length > 0 ? <Provador vida={vida} agir={agir} loja={lojaId} itens={provador} tirar={k => setProvador(l => l.filter((_, j) => j !== k))} aoFechar={() => setProvador([])} /> : undefined}
      pagina={(x, ofertas, voltar) => { const l = linhas.find(y => y.produto.id === x.id)!; return <PaginaDoProduto key={x.id} vida={vida} agir={agir} linha={l} marcas={ofertas.map(o => o.marca)} lojaId={lojaId} crianca={crianca} provar={y => { provar({ ...y, ...lojaDaPeca(y.itemId, y.marca) }, true); voltar(); }} />; }} />
  );
}

/**
 * 12.7 — o provador: você, com o que está usando, e a peça escolhida no lugar da que ocupa o mesmo lugar do corpo. Nada é
 * comprado nem trocado: é só ver.
 */
interface ItemDoProvador { itemId: string; variante: string; marca?: string; loja?: string }
const lojaDaOferta = (l: Linha, marca?: string) => (l.ofertas.find(y => y.marca === marca) ?? l.ofertas[0]).loja;

/**
 * 12.7 — o provador: você, com o que está usando, e a peça escolhida no lugar da que ocupa o mesmo lugar do corpo. Nada é
 * comprado nem trocado: é só ver.
 *
 * VIDA 22: o provador junta peças — experimentar uma blusa e depois uma calça monta a COMBINAÇÃO (cada uma no seu lugar
 * do corpo); experimentar duas peças do mesmo lugar (duas camisetas) mostra as ALTERNATIVAS lado a lado, cada uma com a
 * construção em palavras (modelagem, tecido, gola, manga, detalhes), para ver a diferença. Ao lado, "como você está".
 * Cada peça é a do cartão: o produto, a cor e a marca escolhidos (o acabamento da marca aparece no desenho).
 */
function Provador({ vida, agir, loja, itens, tirar, aoFechar }: { vida: Vida; agir: (a: Acao) => boolean; loja: string; itens: ItemDoProvador[]; tirar: (k: number) => void; aoFechar: () => void }) {
  const i = idade(vida);
  const conta = contaDoLook69(vida, loja, itens);
  const comprar = conta.faltam.length > 0 && <BotaoAcao vida={vida} acao={{ tipo: 'personalizar', op: { o: 'look69', loja, pecas: conta.faltam } }} agir={a => { const ok = agir(a); if (ok) aoFechar(); return ok; }} variante="principal">{`${conta.faltam.length > 1 ? 'Comprar o look' : 'Comprar'} · ${dinheiroCurto(conta.total)}`}</BotaoAcao>;
  const usandoAgora = (vida.eu.estilo?.itens ?? []).filter(x => x.usando);
  const meus = usandoAgora.map(x => ({ itemId: x.itemId, id: x.id, variante: x.variante, marca: x.marca }));
  const lugares = (id: string) => lugaresDoItem(itemEstilo(id)!);
  // As peças do provador por lugar do corpo: a última de cada lugar entra na combinação; as outras do mesmo lugar são alternativas.
  const porLugar = new Map<string, ItemDoProvador[]>();
  for (const x of itens) { const k = lugares(x.itemId).join('+'); porLugar.set(k, [...(porLugar.get(k) ?? []), x]); }
  const combinacao = [...porLugar.values()].map(l => l[l.length - 1]);
  // A peça de cima experimentada aparece sem o casaco que se está usando por cima (senão o casaco a esconde).
  const semCasaco = itens.some(x => lugares(x.itemId).some(l => l === 'tronco' || l === 'corpo')) && !itens.some(x => lugares(x.itemId).includes('casaco')) && meus.some(x => lugares(x.itemId).includes('casaco'));
  const vestir = (escolhidas: ItemDoProvador[]) => {
    const la = [...escolhidas.flatMap(x => lugares(x.itemId)), ...(semCasaco ? ['casaco'] : [])];
    return [...meus.filter(x => !lugares(x.itemId).some(l => la.includes(l))), ...escolhidas.map(x => ({ itemId: x.itemId, id: x.variante, variante: x.variante, marca: x.marca }))];
  };
  const unico = itens.length === 1 ? itemEstilo(itens[0].itemId) : undefined;
  const rosto = !!unico && (unico.categoria === 'oculos' || unico.categoria === 'chapeu' || unico.lugar === 'orelha' || !!unico.piercing) && unico.piercing?.regiao !== 'umbigo';
  // VIDA 23: todas as figuras do provador na MESMA escala (a de referência, a mesma da Aparência) — a peça nova e o "como
  // você está" comparáveis: a mesma pessoa, o mesmo tamanho, o mesmo nível de detalhe.
  const L = LARGURA_DE_REFERENCIA;
  const corpo = corpoDaFigura(vida);
  if (rosto) {
    const visual = { ...visualComPecaDoRosto(vida.eu.visual, unico!.id), ...(unico!.categoria !== 'oculos' && vida.eu.visual.oculos ? { oculos: vida.eu.visual.oculos, modeloOculos: vida.eu.visual.modeloOculos } : {}), ...(unico!.categoria !== 'chapeu' && vida.eu.visual.chapeu ? { chapeu: vida.eu.visual.chapeu, modeloChapeu: vida.eu.visual.modeloChapeu } : {}) };
    // Brinco e piercing: a lupa no lugar da joia (a orelha, o nariz, a boca, a sobrancelha) — a peça do catálogo, de perto, no seu rosto.
    const zona = unico!.lugar === 'orelha' ? 'orelha' : unico!.piercing ? zonaDoFuro(unico!.lugar!) : undefined;
    // A figura inteira é a pessoa como ela é (o cabelo dela); só a lupa prende o cabelo atrás da orelha para a joia aparecer.
    const inteira = { ...visual, cabelo: vida.eu.visual.cabelo };
    return (
      <section className="provador provador22" aria-label={`Provador: ${unico!.nome}`}>
        <div className="provador22__figuras">
          <figure className="provador22__fig" data-provador="com"><Figura visual={inteira} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpo} pecas={meus} tatuagens={tatuagensNaFigura(vida)} largura={L} semFundo rotulo={`Você com ${unico!.nome.toLowerCase()}`} /><figcaption>Com a peça</figcaption></figure>
          <figure className="provador22__fig provador22__fig--agora" data-provador="agora"><Figura visual={vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpo} pecas={meus} tatuagens={tatuagensNaFigura(vida)} largura={L} semFundo rotulo="Você como está agora" /><figcaption>Como você está</figcaption></figure>
          {zona && zona !== 'umbigo' && <figure className="provador22__fig" data-provador="perto"><Figura visual={visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpo} pecas={[]} largura={L} foco={focoDaJoiaNoRosto(zona, i)} rotulo={`${unico!.nome}, de perto`} /><figcaption>De perto</figcaption></figure>}
        </div>
        <div className="provador__texto"><p className="provador__titulo">No provador: {unico!.nome.toLowerCase()}</p>{comprar}<button type="button" className="botao botao--discreto" onClick={aoFechar}>Sair do provador</button></div>
      </section>
    );
  }
  const umbigo = unico?.piercing?.regiao === 'umbigo';
  const alternativas = [...porLugar.values()].find(l => l.length > 1);
  const fig = (pecas: ReturnType<typeof vestir>, rotulo: string, comPeca = true) => <Figura visual={umbigo && comPeca ? { ...vida.eu.visual, piercings: [...(vida.eu.visual.piercings ?? []), unico!.id] } : vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpo} pecas={umbigo ? [] : pecas} semCima={umbigo} tatuagens={tatuagensNaFigura(vida)} largura={L} semFundo rotulo={rotulo} />;
  const nomeDe = (x: ItemDoProvador) => `${itemEstilo(x.itemId)!.nome}${x.marca ? ` (${marcaPorId(x.marca)?.nome ?? x.marca})` : ''}`;
  return (
    <section className="provador provador22" aria-label="Provador">
      <div className="provador22__figuras">
        {alternativas
          ? alternativas.slice(-3).map(alt => <figure key={alt.itemId + alt.variante} className="provador22__fig" data-alternativa={alt.itemId}>{fig(vestir([...combinacao.filter(c => !lugares(c.itemId).some(l => lugares(alt.itemId).includes(l))), alt]), `Você com ${itemEstilo(alt.itemId)!.nome.toLowerCase()}`)}<figcaption><strong>{itemEstilo(alt.itemId)!.nome}</strong><span className="nota">{construcaoDaPeca(alt.itemId).join(' · ')}</span></figcaption></figure>)
          : <figure className="provador22__fig" data-combinacao={combinacao.length} data-provador="com">{fig(vestir(combinacao), `Você com ${combinacao.map(x => itemEstilo(x.itemId)!.nome.toLowerCase()).join(', ')}`)}<figcaption>Com {combinacao.length === 1 ? 'a peça' : `as ${combinacao.length} peças`}</figcaption></figure>}
        {/* Ao lado (depois): como você está agora, para comparar — na mesma escala. */}
        <figure className="provador22__fig provador22__fig--agora" data-provador="agora">{fig(meus, 'Você como está agora', false)}<figcaption>Como você está</figcaption></figure>
      </div>
      <div className="provador__texto">
        <p className="provador__titulo">No provador{alternativas ? ': comparando' : ''}</p>
        <ul className="provador22__lista">
          {itens.map((x, k) => <li key={x.itemId + x.variante}><span><strong>{nomeDe(x)}</strong>{!alternativas && construcaoDaPeca(x.itemId).length > 0 && <span className="nota"> — {construcaoDaPeca(x.itemId).join(' · ')}</span>}</span><button type="button" className="link" onClick={() => tirar(k)}>Tirar</button></li>)}
        </ul>
        {semCasaco && <p className="nota">Sem o casaco que você está usando, para a peça aparecer inteira.</p>}
        {comprar}
        <p className="nota provador22__dica">Junte peças para montar a combinação; duas do mesmo lugar aparecem lado a lado. Experimentar não compra nada.</p>
        <button type="button" className="botao botao--discreto" onClick={aoFechar}>Sair do provador</button>
      </div>
    </section>
  );
}

function PaginaDoProduto({ vida, agir, linha, lojaId, marcas, crianca, provar }: { vida: Vida; agir: (a: Acao) => boolean; linha: Linha; lojaId: string; marcas: (string | undefined)[]; crianca: boolean; provar: (x: ItemDoProvador) => void }) {
  const [escolhida, setEscolhida] = useState(marcas[0] ?? '');
  // 12.9: a cor escolhida (a variante) — a página, o provador e a compra usam a mesma.
  const [corEscolhida, setCorEscolhida] = useState<string | undefined>(undefined);
  const o = linha.ofertas.find(x => (x.marca ?? '') === escolhida) ?? linha.ofertas[0];
  const p = linha.produto;
  // No setor inteiro, cada oferta diz de que loja é.
  const daLoja = o.loja ?? lojaId;
  const it = p.tipo === 'item' ? itemEstilo(p.id) : undefined;
  const c = p.tipo === 'coisa' ? coisa(p.id) : undefined;
  const nome = cap(it?.nome ?? c?.nome ?? p.id);
  const tem = p.tipo === 'item' ? temItem(vida, p.id) : temCoisa(vida, p.id) && p.id !== 'discos';
  const meu = p.tipo === 'item' ? vida.eu.estilo?.itens.find(y => y.itemId === p.id) : undefined;
  const meuCoisa = p.tipo === 'coisa' ? vida.financas.coisas?.find(y => y.coisaId === p.id) : undefined;
  const marcaDoMeu = meu?.marca ?? meuCoisa?.marca;
  const cores = it ? coresDoItem(p.id) : [];
  const furo = it?.piercing ? furoDaJoia(p.id) : undefined;
  const joia = it ? joia20(p.id) : undefined;
  // O que se vê: a peça que você tem (a cor dela), ou a variante escolhida para comprar.
  const variante = meu ? sementeDaPeca(meu) : corEscolhida ? varianteDaCor(p.id, corEscolhida) : varianteDaVitrine(p.id);
  const cor = it ? corPrincipalDa(p.id, variante) : undefined;
  const acao: Acao = p.tipo === 'item' ? { tipo: 'comprar_item', itemId: p.id, loja: daLoja, ...(o.marca ? { marca: o.marca } : {}), variante } : { tipo: 'comprar_coisa', coisaId: p.id, loja: daLoja, ...(o.marca ? { marca: o.marca } : {}) };
  const lm = o.marca ? leituraDaMarca(o.marca) : undefined;
  // VIDA 17: o móvel com função (cama, sofá, geladeira…) mostra a vaga e a troca no lugar do "comprar" simples.
  const comFuncao = !!c?.daCasa && !!funcaoDe17(c.id) && !crianca && !furo;
  const nivel = it ? nivelDoItem(it) : c ? Math.round(nivelDaCoisa({ coisaId: c.id, marca: o.marca } as CoisaTida)) : 2;
  const edicao = it?.edicao ?? c?.edicao;
  const onde = c && DA_CASA.includes(linha.categoria) ? (ambientesDoProduto(c.id).length ? ambientesDoProduto(c.id).map(nomeDoAmbiente).join(', ') : nomeDaCategoriaDaCasa(categoriaDaCasa(c.id, linha.categoria === 'eletrodomesticos'))) : undefined;
  const fatos = [
    ['Segmento', cap(segmentoDoNivel(nivel))], ['Coleção', it?.colecao], ['Edição', edicao],
    ['Material', joia ? `${cap(leituraDoMetal(joia.metal))}${joia.pedra ? ` · ${PEDRAS20[joia.pedra].nome}` : ''}` : undefined],
    ['Tecido e corte', it && construcaoDaPeca(p.id).length ? cap(construcaoDaPeca(p.id).join(' · ')) : undefined], ['Combina com', onde]
  ].filter((x): x is [string, string] => !!x[1]);
  return (
    <div className="produto69__corpo" data-nivel={nivel}>
      <div className="produto69__img">
        {c && <DesenhoObjeto coisaId={c.id} cor={variantesDaCoisa(c.id)[0].cor} tamanho={260} rotulo={c.nome} marca={o.marca} />}
        {it && <MiniaturaDaPeca vida={vida} itemId={p.id} id={variante} largura={260} rotulo={`${nome}, como fica em você`} marca={meu?.marca ?? o.marca} />}
      </div>
      <div className="produto69__texto">
        <p className="produto69__preco">{tem ? `É seu${marcaDoMeu ? ` (${marcaPorId(marcaDoMeu)?.nome ?? marcaDoMeu})` : ''}${meu ? (meu.usando ? ', em uso' : ', guardado') : ''}` : dinheiroCurto(o.preco)}</p>
        <p>{it?.descricao ?? c?.descricao ?? ''}</p>
        {cores.length > 1 && !tem && (
          <fieldset className="produto69__escolha"><legend>Cor{cor ? `: ${nomesDasCores(cores)[cores.indexOf(cor)] ?? ''}` : ''}</legend>
            <span className="produto69__cores" role="radiogroup" aria-label="Cor">{cores.map((x, k) => <button key={x} type="button" role="radio" aria-checked={x === cor} className="produto69__cor" style={{ background: x }} title={nomesDasCores(cores)[k]} aria-label={nomesDasCores(cores)[k]} onClick={() => setCorEscolhida(x)} />)}</span>
          </fieldset>
        )}
        {linha.ofertas.length > 1 && !tem && (
          <fieldset className="produto69__escolha"><legend>Marca</legend>
            <span className="fichas69" role="radiogroup" aria-label="Marca">{linha.ofertas.map(x => <button key={x.marca ?? '-'} type="button" role="radio" aria-checked={x === o} className="ficha69" onClick={() => setEscolhida(x.marca ?? '')}>{x.marca ? marcaPorId(x.marca)!.nome : 'Sem marca'} · {dinheiroCurto(x.preco)}{x.importado ? ' (importado)' : ''}</button>)}</span>
          </fieldset>
        )}
        {o.loja && !tem && <p className="nota" data-loja73={o.loja}>O melhor preço desta marca é na {estabelecimento(o.loja)!.nome}{estabelecimento(o.loja)!.tipo === 'online' ? ` (pela internet, ${estabelecimento(o.loja)!.prazo ?? 'chega em dias'})` : ''}.</p>}
        {lm && <p className="nota" data-segmento-marca={lm.segmento}>{marcaPorId(o.marca!)!.nome}, {lm.segmento}{lm.fama ? `, conhecida por ${NOME_QUALIDADE[lm.fama]}` : ''}.{lm.frase ? ` ${lm.frase}` : ''}{efeitoDaMarca(lm.notas, c?.id)}</p>}
        {c?.daCasa && !tem && <EncaixeNaLoja14 vida={vida} coisaId={c.id} marca={o.marca} />}
        {/* VIDA 17: a função do móvel (a vaga, o que já é seu, a troca). */}
        {comFuncao && acao.tipo === 'comprar_coisa' && <FuncaoNaLoja17 vida={vida} agir={agir} coisaId={c!.id} acao={acao} />}
        <div className="produto69__acoes">
          {comFuncao ? null : tem ? meu && <BotaoAcao vida={vida} acao={{ tipo: 'usar_item', itemId: p.id, id: meu.id, usar: !meu.usando }} agir={agir} variante="secundario">{meu.usando ? 'Guardar' : 'Usar'}</BotaoAcao>
            : furo && !furoFeito(vida, furo) ? <button type="button" className="botao botao--principal" onClick={() => irAosPiercings(furo)}>Furar e comprar no painel</button>
              : <BotaoAcao vida={vida} acao={acao} agir={agir} variante="principal" ocultarImpossivel={crianca}>Comprar</BotaoAcao>}
          {it && !crianca && !tem && <button type="button" className="botao botao--secundario" onClick={() => provar({ itemId: p.id, variante, marca: o.marca })}>Levar ao provador</button>}
          {/* VIDA 14: joia de furo — o painel de piercings (Você · Aparência) mostra o furo, as joias que cabem e o resultado no rosto. */}
          {furo && <button type="button" className="link" onClick={() => irAosPiercings(furo)}>Ver no painel de piercings →</button>}
        </div>
        {fatos.length > 0 && <dl className="produto69__fatos">{fatos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
      </div>
    </div>
  );
}

/** O que a marca muda de fato nesta coisa (só o que o jogo aplica: o desgaste, o usado, o conforto). */
const CONFORTO_CONTA = new Set(['colchao', 'cama_box', 'cama_king', 'colchao_hotel', 'sofa', 'sofa_retratil', 'sofa_couro', 'sofa_designer']);
function efeitoDaMarca(n: Record<string, number>, coisa: string | undefined): string {
  if (!coisa) return '';
  const partes: string[] = [];
  if (n.durabilidade >= 5) partes.push('dura bem mais que a média'); else if (n.durabilidade <= 2) partes.push('gasta mais rápido');
  if (n.revenda >= 4) partes.push('conserva valor no usado'); else if (n.revenda <= 1) partes.push('vale pouco usado');
  if (CONFORTO_CONTA.has(coisa) && n.conforto >= 4) partes.push('mais conforto em casa'); else if (CONFORTO_CONTA.has(coisa) && n.conforto <= 2) partes.push('menos conforto');
  return partes.length ? ` Na prática: ${partes.join(', ')}.` : '';
}

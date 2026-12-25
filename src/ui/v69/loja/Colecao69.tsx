/**
 * VIDA 69 · AS LOJAS DE LUXO E COLEÇÃO (relojoaria, alta joalheria, galeria, antiquário, memorabilia, vinhos, leilões) na
 * forma comum. A venda privada e o leilão especial são seções; o que se verifica antes de comprar mora na página da peça.
 */
import type { CategoriaColecao, Vida } from '../../../motor/tipos';
import { LOJAS_DE_COLECAO, NOME_CATEGORIA_COLECAO, NOME_RARIDADE, pecaDeColecao, type EstiloDeVinho, type LojaDeColecao } from '../../../motor/dados/colecionaveis';
import { colecao, lojaDeColecaoNaCidade, ofertasDeColecao, temAdega, type OfertaDeColecao } from '../../../motor/sistemas/colecao';
import { dinheiroCurto } from '../../leituraMaterial';
import { BotaoAcao } from '../../comum';
import { estiloDoVinho, GarrafaDeVinho } from '../../jogo/material/Vinhos';
import { Loja69, type Agir69, type Item69 } from './Loja69';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const VINHOS: Record<EstiloDeVinho, string> = { tinto: 'Tintos', branco: 'Brancos', rose: 'Rosés', espumante: 'Espumantes', fortificado: 'Fortificados e de sobremesa' };
const CORES = ['#8c4a3f', '#3f6480', '#5d7a4a', '#8a6d3b', '#6a5480'];

/** O desenho de cada categoria: a forma diz o que é; a cor, qual delas. */
function Peca({ o, l }: { o: OfertaDeColecao; l: number }) {
  if (o.categoria === 'vinho') return <GarrafaDeVinho estilo={estiloDoVinho(o)} caixa={/^caixa/.test(o.nome)} rotulo={o.nome} />;
  const cor = CORES[[...o.pecaId].reduce((s, c) => s + c.charCodeAt(0), 0) % CORES.length];
  const formas: Record<Exclude<CategoriaColecao, 'vinho'>, React.ReactNode> = {
    arte: <><rect x="14" y="18" width="92" height="84" fill="#c9a45c" /><rect x="22" y="26" width="76" height="68" fill="#f4efe4" /><path d="M22 94V70l20-18 18 16 14-10 24 20v16z" fill={cor} /><circle cx="78" cy="44" r="8" fill="#d9a441" /></>,
    relogio: <><path d="M46 8h28l-3 26H49zM49 86h22l3 26H46z" fill={cor} /><circle cx="60" cy="60" r="30" fill="#c9ccd1" /><circle cx="60" cy="60" r="24" fill="#fbfaf6" /><path d="M60 42v18l12 8" fill="none" stroke="#22262e" strokeWidth="3.500" strokeLinecap="round" /><rect x="89" y="56" width="6" height="8" rx="2" fill="#aeb2b9" /></>,
    joia: <><circle cx="60" cy="76" r="27" fill="none" stroke="#d3aa4c" strokeWidth="7" /><path d="M44 24h32l12 14-28 26-28-26z" fill={cor} /><path d="M44 24l-12 14h56L76 24M48 38l12 26 12-26-12-14z" fill="none" stroke="#ffffff" strokeOpacity=".6" strokeWidth="2" /></>,
    antiguidade: <><path d="M46 16h28v8c-4 8-2 12 8 22 14 14 8 44-8 54H46c-16-10-22-40-8-54 10-10 12-14 8-22z" fill={cor} /><path d="M35 58c16 8 34 8 50 0M36 72c16 8 32 8 48 0" fill="none" stroke="#f1e6cf" strokeWidth="4" /><rect x="42" y="100" width="36" height="6" rx="2" fill="#5b4632" /></>,
    memorabilia: <><rect x="12" y="12" width="96" height="96" fill="#4a3a2c" /><rect x="20" y="20" width="80" height="80" fill="#f4efe4" /><path d="M46 32l-18 10 7 14 8-4v38h34V52l8 4 7-14-18-10c-6 8-22 8-28 0z" fill={cor} /></>
  };
  return <svg viewBox="0 0 120 120" width={l} height={l} role="img" aria-label={o.nome}>{formas[o.categoria]}</svg>;
}

const doCanal = (s?: string) => (s === 'privada' ? <p className="nota">Venda privada: a casa liga para quem pode comprar. Peças com histórico de donos, sem a margem da vitrine e com o prêmio de quem vende.</p> : s === 'especial' ? <p className="nota">As peças históricas e únicas: uma de cada no mundo. Quem arremata entra na lista de donos, e ela não volta tão cedo.</p> : null);

export function Colecao69({ vida, agir, loja }: { vida: Vida; agir: Agir69; loja: LojaDeColecao }) {
  const todas = ofertasDeColecao(vida, loja);
  const l = LOJAS_DE_COLECAO[loja];
  const vinhos = loja === 'vinhos';
  const secaoDe = (o: OfertaDeColecao): string => o.canal ?? (vinhos ? `v:${estiloDoVinho(o)}` : `c:${o.categoria}`);
  const tenho = new Map<string, number>();
  for (const c of colecao(vida)) tenho.set(c.pecaId, (tenho.get(c.pecaId) ?? 0) + 1);
  if (!todas.length) return <div className="loja-estilo pat-loja"><p className="nota">{l.frase}</p><p className="nota">{lojaDeColecaoNaCidade(vida.moradia.municipioId, loja) ? 'Nada à venda este ano.' : 'Não há uma destas na cidade: só nas metrópoles e capitais.'}</p></div>;
  const itens: Item69[] = todas.map(o => ({
    id: o.id, nome: cap(o.nome), secoes: [secaoDe(o)], sub: [o.fabricante, o.periodo].filter(Boolean).join(' · ') || cap(NOME_CATEGORIA_COLECAO[o.categoria].um), selo: o.canal === 'privada' ? 'Sob consulta' : o.canal === 'especial' ? 'Leilão especial' : o.raridade === 'rara' || o.raridade === 'unica' ? cap(NOME_RARIDADE[o.raridade]) : undefined,
    busca: [o.material, pecaDeColecao(o.pecaId)?.descricao].filter(Boolean).join(' '), ofertas: [{ preco: o.preco }], atr: { raridade: o.raridade }, img: w => <Peca o={o} l={w} />, dados: { peca: o.pecaId }
  }));
  const usadas = new Set(todas.map(secaoDe));
  const altas = ['relojoaria', 'joalheria', 'galeria', 'antiquario'].includes(loja) && !todas.some(o => o.canal === 'privada');
  const secoes = [...(Object.keys(VINHOS) as EstiloDeVinho[]).map(e => ({ id: `v:${e}`, nome: VINHOS[e] })), ...(Object.keys(NOME_CATEGORIA_COLECAO) as CategoriaColecao[]).map(c => ({ id: `c:${c}`, nome: NOME_CATEGORIA_COLECAO[c].varios })),
    { id: 'privada', nome: 'Sob consulta · venda privada' }, { id: 'especial', nome: 'Leilão especial da temporada' }].filter(s => usadas.has(s.id));
  return (
    <Loja69 vida={vida} agir={agir} loja={`colecao:${loja}`} itens={itens} secoes={secoes} um="peça" varios="peças"
      filtros={[{ id: 'raridade', rotulo: 'Raridade', todos: 'Todas', opcoes: (['comum', 'incomum', 'rara', 'unica'] as const).map(r => ({ id: r, rotulo: cap(NOME_RARIDADE[r]) })) }]}
      intro={<><p className="nota">{l.frase}</p>{vinhos && !temAdega(vida) && <p className="nota">Sem adega em casa, o vinho de guarda envelhece mal: perde valor todo ano. A adega climatizada se compra na loja da casa.</p>}{altas && <p className="nota">As peças acima de alguns milhões não ficam na vitrine: a casa oferece sob consulta a clientes com patrimônio que ela reconheça.</p>}</>}
      extra={doCanal}
      pagina={x => {
        const o = todas.find(y => y.id === x.id)!;
        const leilao = loja === 'leilao' || o.canal === 'especial';
        const fatos = [['Peça', cap(NOME_CATEGORIA_COLECAO[o.categoria].um)], ['Raridade', cap(NOME_RARIDADE[o.raridade])], ['Autenticidade', o.autenticidade === 'verificada' ? 'Verificada' : o.autenticidade === 'presumida' ? 'Presumida' : 'Sem procedência'], ['Quem fez', o.fabricante], ['Época', o.periodo], [vinhos ? 'Uva' : 'Material', o.material],
          ['Estado', o.estado >= 100 ? 'Nova' : o.estado >= 85 ? 'Ótimo' : o.estado >= 70 ? 'Bom' : 'Marcado pelo tempo'], ['Donos antes', o.donos?.join(', depois ')], ['Revenda', o.liquidez === 'alta' ? 'Rápida' : o.liquidez === 'media' ? 'Em semanas' : 'Lenta, e com desconto se tiver pressa'], ['Deve valer na revenda', `uns ${dinheiroCurto(o.valorEstimado)}, sem promessa`]].filter((f): f is [string, string] => !!f[1]);
        const n = tenho.get(o.pecaId) ?? 0;
        return (
          <div className="produto69__corpo">
            <div className="produto69__img"><Peca o={o} l={260} /></div>
            <div className="produto69__texto">
              <p className="produto69__preco">{dinheiroCurto(o.preco)}{leilao && <small className="nota"> com a comissão da casa</small>}</p>
              <p>{pecaDeColecao(o.pecaId)?.descricao ?? ''}</p>
              {doCanal(o.canal)}
              {n > 0 && <p className="nota">{vinhos ? 'Na sua adega' : 'Na sua coleção'}: {n}.</p>}
              <div className="produto69__acoes"><BotaoAcao vida={vida} acao={{ tipo: 'colecao_comprar', ofertaId: o.id }} agir={agir} variante="principal">{leilao ? 'Dar o lance' : 'Comprar'}</BotaoAcao></div>
              <dl className="produto69__fatos">{fatos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
          </div>
        );
      }} />
  );
}

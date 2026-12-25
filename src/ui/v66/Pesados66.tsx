/**
 * VIDA 66 · OS CAMINHÕES E OS ÔNIBUS NA LOJA E NA GARAGEM. Antes, a loja abria numa porta ("trabalhar com…"), pedia mais
 * dois toques, vendia por nome, sem desenho, e o que se comprava não aparecia na garagem: parecia que não dava para ter
 * um só por gosto. Agora a loja abre nos veículos, diz que dá para ter sem a categoria e sem trabalhar com ele, e a
 * garagem mostra o que é seu, com o estado e o que fazer.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { CATEGORIA57, PESADOS57, modeloPesado57, type Cat57 } from '../../motor/dados57/pesados57';
import {
  chanceDaCat57, custoDaCat57, custoDaRevisao57, faltasDaCat57, ofertaDeCompra57, pesados57, revisaoVencida57, temCat57, valorDoPesado57,
  custoDosPneus57
} from '../../motor/v57/estrada/estrada57';
import { BotaoAcao } from '../comum';
import { DesenhoPesado66 } from './DesenhoPesado66';
import '../v57/estrada57.css';
import './pesados66.css';

type Agir = (a: Acao) => boolean;
export const acaoDaEstrada = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'estrada57', ...op } } as unknown as Acao);
const P = acaoDaEstrada;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const emDez = (p: number) => { const n = Math.round(p * 10); return n <= 0 ? 'menos de uma em dez' : n === 1 ? 'uma em dez' : `${n} em dez`; };

/** Os tipos que já existem à venda no ano da vida, do mais barato ao mais caro. */
export const pesadosAVenda66 = (vida: Vida) => PESADOS57.filter(m => m.desde <= anoDe(vida.t)).sort((a, b) => a.preco - b.preco);
/** O preço mais baixo da loja (o usado mais antigo que já existe). */
export function menorPrecoDePesado66(vida: Vida): number | undefined {
  const ano = anoDe(vida.t);
  const l = pesadosAVenda66(vida).flatMap(m => ([0, 6, 14] as const).filter(a => ano - a >= m.desde).map(a => ofertaDeCompra57(vida, m.id, a).preco));
  return l.length ? Math.min(...l) : undefined;
}

export function Habilitacao66({ vida, agir }: { vida: Vida; agir: Agir }) {
  return (
    <ul className="estrada57__cats">
      {(['C', 'D', 'E'] as Cat57[]).map(c => {
        const k = CATEGORIA57[c], faltas = faltasDaCat57(vida, c);
        return (
          <li key={c} data-cat57={c}>
            <b>{cap(k.nome)}</b> <span>({k.serve})</span>
            {temCat57(vida, c) ? <em> · você tem</em> : faltas.length ? (
              <small className="estrada57__falta">Falta: {faltas.map(f => `${f.o}${f.tem !== undefined ? ` (${f.tem} de ${f.precisa})` : ''}`).join('; ')}.</small>
            ) : (
              <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'tirar', cat: c })}>
                Fazer o curso e a prova<small className="mesa42__efeito">Custa {dinheiro(custoDaCat57(vida, c))}. Passam de primeira {emDez(chanceDaCat57(vida))}; quem reprova paga de novo.</small>
              </BotaoAcao>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Os caminhões e os ônibus na garagem: cada um com o desenho, o estado e o que fazer com ele. */
export function GaragemDePesados66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const lista = pesados57(vida);
  if (!lista.length) return null;
  return (
    <section className="pesados66 pesados66--garagem" aria-label="Caminhões e ônibus" data-garagem66={lista.length}>
      <h3 className="subtitulo">Caminhões e ônibus</h3>
      <ul>
        {lista.map(p => {
          const m = modeloPesado57(p.modelo), vencida = revisaoVencida57(vida, p);
          return (
            <li key={p.id} data-pesado66-id={p.id}>
              <DesenhoPesado66 modelo={p.modelo} semente={p.id} anoFab={p.anoFab} largura={260} />
              <div>
                <h4>{cap(m.nome)} {p.anoFab}</h4>
                <p>Vale {dinheiro(valorDoPesado57(vida, p))} · {Math.round(p.km).toLocaleString('pt-BR')} km</p>
                <p className="nota">Motor em {Math.round(p.motor)}% · pneus em {Math.round(p.pneus)}% · {p.quebrado ? <strong>parad{m.artigo}, à espera do conserto</strong> : vencida ? <strong>revisão vencida</strong> : 'revisão em dia'}{temCat57(vida, m.cat) ? '' : ` · para dirigir, falta a ${CATEGORIA57[m.cat].nome}`}</p>
                <div className="esp42__linha">
                  {p.quebrado && <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'consertar', id: p.id })}>Pagar o conserto<small className="mesa42__efeito">{dinheiro(p.quebrado.custo)}</small></BotaoAcao>}
                  <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'revisar', id: p.id })}>Fazer a revisão<small className="mesa42__efeito">{dinheiro(custoDaRevisao57(vida, p))}</small></BotaoAcao>
                  <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'pneus', id: p.id })}>Trocar os pneus<small className="mesa42__efeito">{dinheiro(custoDosPneus57(vida, p))}</small></BotaoAcao>
                  <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P({ acao: 'vender', id: p.id })}>Vender<small className="mesa42__efeito">Por {dinheiro(valorDoPesado57(vida, p))}</small></BotaoAcao>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

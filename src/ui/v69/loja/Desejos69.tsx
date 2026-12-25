/** VIDA 69 · A LISTA DE DESEJOS: o que falta para cada um, o caminho até a loja e a dica à família. */
import type { Vida } from '../../../motor/tipos';
import { disponibilidade, type Acao } from '../../../motor/acoes';
import { podeTentar } from '../../../motor/plausibilidade';
import { disponivel } from '../../../motor/sistemas/dinheiro';
import { coisa } from '../../../motor/dados/coisas';
import { itemEstilo } from '../../../motor/dados/estilo';
import { formaDaVersao, modeloVeiculo, nomeDaVersao, versaoVeiculo } from '../../../motor/dados/bens';
import { catalogoDeVeiculos, ofertaDeVeiculo, type LojaDeVeiculo } from '../../../motor/sistemas/mercado';
import { lojasDaVida } from '../../../motor/sistemas/lojas';
import { marca as marcaPorId } from '../../../motor/dados/lojas';
import { variantesDaCoisa } from '../../../motor/dados/pertences';
import { desejosDe69, precoDoDesejo69, type Desejo69 } from '../../../motor/v69/desejos69';
import { dinheiroCurto } from '../../leituraMaterial';
import { varianteDaVitrine } from '../../avatar/pecas';
import { MiniaturaDaPeca } from '../../avatar/MiniaturaDaPeca';
import { DesenhoObjeto } from '../../jogo/material/Objetos';
import { DesenhoVeiculo } from '../../jogo/material/Desenhos';
import type { QualLugar } from '../../jogo/material/Lugares';
import { abrirNoProduto69 } from './estado69';
import type { Agir69 } from './Loja69';
import './loja69.css';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** O nome, o preço de hoje e onde comprar. Sem `lugar`: não está à venda agora. */
function ler(vida: Vida, d: Desejo69): { nome: string; preco?: number; lugar?: QualLugar; loja?: string; produto?: string } {
  if (d.tipo === 'veiculo') {
    const v = versaoVeiculo(d.id);
    const nome = v ? nomeDaVersao(v) : cap(modeloVeiculo(d.id).nome);
    const lugar = d.loja as LojaDeVeiculo;
    const o = catalogoDeVeiculos(vida, lugar).filter(x => (x.versaoId ?? x.modeloId) === d.id).map(x => ofertaDeVeiculo(vida, x.id) ?? x).sort((a, b) => a.preco - b.preco)[0];
    return o ? { nome, preco: o.preco, lugar, loja: `veiculos:${lugar}`, produto: o.id } : { nome };
  }
  const nome = cap((d.tipo === 'item' ? itemEstilo(d.id)?.nome : coisa(d.id)?.nome) ?? d.id);
  const aberta = !!d.loja && lojasDaVida(vida).some(l => l.id === d.loja);
  return { nome, preco: precoDoDesejo69(vida, d), ...(aberta ? { lugar: `loja:${d.loja}` as QualLugar, loja: d.loja, produto: d.id } : {}) };
}
function Desenho({ vida, d }: { vida: Vida; d: Desejo69 }) {
  if (d.tipo === 'item') return <MiniaturaDaPeca vida={vida} itemId={d.id} id={d.variante ?? varianteDaVitrine(d.id)} largura={132} rotulo="" marca={d.marca} />;
  if (d.tipo === 'coisa') return <DesenhoObjeto coisaId={d.id} cor={variantesDaCoisa(d.id)[0].cor} tamanho={92} rotulo="" marca={d.marca} />;
  return <DesenhoVeiculo forma={formaDaVersao(versaoVeiculo(d.id), versaoVeiculo(d.id)?.classe ?? d.id)} semente={d.id} versaoId={d.id} cor={d.variante} largura={110} />;
}

export function Desejos69({ vida, agir, abrir }: { vida: Vida; agir: Agir69; abrir: (l: QualLugar) => void }) {
  const lista = desejosDe69(vida);
  const bolso = Math.max(0, disponivel(vida));
  return (
    <section className="desejos69" aria-labelledby="desejos69-titulo">
      <h2 id="desejos69-titulo" className="vitrines__titulo">Lista de desejos</h2>
      {!lista.length ? <p className="vazio">Nada guardado ainda. Nas lojas, toque no coração de uma peça, de um móvel ou de um carro.</p> : <>
        <p className="nota">Para gastar hoje: {dinheiroCurto(bolso)}. Uma dica à família pode virar presente de aniversário.</p>
        <ul>
          {lista.map(d => {
            const x = ler(vida, d);
            const falta = (x.preco ?? 0) - bolso;
            const op = (fazer: 'tirar' | 'dica'): Acao => ({ tipo: 'personalizar', op: { o: 'desejo69', fazer, tipo: d.tipo, id: d.id } });
            const dica = disponibilidade(vida, op('dica'));
            return (
              <li key={`${d.tipo}:${d.id}`} data-desejo69={d.id}>
                <span className="desejos69__img" aria-hidden="true"><Desenho vida={vida} d={d} /></span>
                <div>
                  <b>{x.nome}</b>{d.marca && <small> {marcaPorId(d.marca)?.nome}</small>}
                  {x.preco === undefined ? <p className="nota">Não está à venda este ano.</p> : <>
                    <p className={falta <= 0 ? 'desejos69__da' : 'nota'}>{dinheiroCurto(x.preco)} · {falta <= 0 ? 'já dá para comprar' : `faltam ${dinheiroCurto(falta)}`}</p>
                    <span className="desejos69__medidor" aria-hidden="true"><i style={{ width: `${Math.max(2, Math.min(100, (bolso / x.preco) * 100))}%` }} /></span>
                  </>}
                  <div className="produto69__acoes">
                    {x.lugar && <button type="button" className="botao botao--secundario" onClick={() => { abrirNoProduto69(vida.id, x.loja!, x.produto!); abrir(x.lugar!); }}>Ver na loja</button>}
                    {d.tipo !== 'veiculo' && (podeTentar(dica) ? <button type="button" className="botao botao--discreto" onClick={() => agir(op('dica'))}>Dar a dica à família</button> : <span className="nota">{dica.motivo}</span>)}
                    <button type="button" className="link" aria-label={`Tirar da lista: ${x.nome}`} onClick={() => agir(op('tirar'))}>Tirar</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </>}
    </section>
  );
}

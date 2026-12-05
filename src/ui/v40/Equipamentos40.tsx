/** VIDA 40 · item 11 — os equipamentos especiais: o que a lei do lugar deixa (e, para quem está no crime, o mercado ilegal). */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro as fmt } from '../../motor/texto';
import { EQUIPAMENTOS40, equipamentosDisponiveis40, precoEquip40, temEquip40 } from '../../motor/v40/equipamentos40';

const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });

export function Equipamentos40({ vida, agir, noCrime, titulo = 'Segurança e equipamentos', so }: { vida: Vida; agir: (a: Acao) => boolean; noCrime: boolean; titulo?: string; so?: 'dia' | 'seguranca' | 'tiro' }) {
  // VIDA 40 (armas): os do dia a dia ficam na loja de equipamentos; a casa mostra a segurança.
  const ids = equipamentosDisponiveis40(vida, noCrime).filter(id => (so === 'dia' ? EQUIPAMENTOS40[id].dia : so === 'tiro' ? EQUIPAMENTOS40[id].tiro : so === 'seguranca' ? !EQUIPAMENTOS40[id].dia && !EQUIPAMENTOS40[id].tiro : !EQUIPAMENTOS40[id].tiro));
  if (!ids.length) return null;
  return (
    <section className="equip40" aria-label={titulo}>
      <h4 className="crime40__sub">{titulo}</h4>
      <ul className="crime40__lista">
        {ids.map(id => {
          const x = EQUIPAMENTOS40[id];
          const tem = temEquip40(vida, id);
          return (
            <li key={id} className="crime40__cartao">
              <strong>{x.nome}</strong>{x.ilegal ? ' · ilegal' : ''}{tem ? ' · você tem' : ` · ${fmt(precoEquip40(vida, id))}`}
              <p className="nota">{x.sobre}</p>
              {x.efeito && <p className="nota equip40__efeito">No jogo: {x.efeito}</p>}
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'equip40', acao: tem ? 'desfazer' : 'comprar', item: id })} variante={tem ? 'discreto' : 'secundario'}>{tem ? 'Desfazer-se' : 'Comprar'}</BotaoAcao>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

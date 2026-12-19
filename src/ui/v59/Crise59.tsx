/**
 * VIDA 59 · a crise do negócio na tela: o que aconteceu, quanto falta, e as saídas com o efeito dito antes. Aparece no
 * Hoje (o que espera resposta) e na tela do negócio.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro } from '../../motor/texto';
import { anoDe } from '../../motor/tempo';
import { criseAberta59, saidasDaCrise59, sociosDaFamilia59 } from '../../motor/v59/crise59';
import './v59.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'crise59', ...op } } as unknown as Acao);

export function Crise59({ vida, agir }: { vida: Vida; agir: Agir }) {
  const c = criseAberta59(vida);
  const [socio, setSocio] = useState('');
  if (!c) return null;
  const familia = sociosDaFamilia59(vida);
  return (
    <section className="crise59" aria-labelledby="crise59-titulo" data-crise59={c.n.nome}>
      <h4 id="crise59-titulo">{c.n.nome} em crise</h4>
      <p>O ano fechou com {dinheiro(c.falta)} de prejuízo além do caixa, e a sua conta não cobre. Sem resposta até o fim de {anoDe(c.t) + 1}, fornecedores e banco fecham a porta.</p>
      <div className="jogos42__escolhas">
        {saidasDaCrise59(vida).map(s => s.id === 'socio' ? (
          <div key={s.id} className="crise59__socio">
            {familia.length > 0 && (
              <label className="campo"><span className="campo__rotulo">Quem entra de sócio</span>
                <select value={socio} onChange={e => setSocio(e.target.value)}>
                  <option value="">Alguém de fora</option>
                  {familia.map(p => <option key={p.id} value={p.id}>{p.nome} (da família)</option>)}
                </select>
              </label>
            )}
            <BotaoAcao vida={vida} agir={agir} acao={P({ saida: 'socio', ...(socio ? { socio } : {}) })}>{s.rotulo}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>
          </div>
        ) : (
          <BotaoAcao key={s.id} vida={vida} agir={agir} variante={s.id === 'fechar' ? 'discreto' : undefined} acao={P({ saida: s.id })}>{s.rotulo}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>
        ))}
      </div>
    </section>
  );
}
export default Crise59;

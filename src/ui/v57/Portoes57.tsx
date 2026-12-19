/**
 * VIDA 57 · o que falta, dito com número: os portões que esta vida tem à frente (`motor/v57/portoes`). Um formato só para
 * a convocação, o cargo, o edital: o que se pede, quanto se tem, quanto se precisa e como se resolve. Não é botão: é
 * leitura (a ação fica na tela de cada coisa, dita em "onde").
 */
import type { Vida } from '../../motor/tipos';
import { portoes57 } from '../../motor/v57/portoes/registro57';
import { NOME_ESTADO57, type Portao57 } from '../../motor/v57/portoes/portao57';
import './portoes57.css';

export function Portao57Linha({ p, ir }: { p: Portao57; ir?: (onde: string) => void }) {
  return (
    <li className={`portao57 portao57--${p.estado}`} data-portao57={p.id}>
      <div className="portao57__cabeca"><strong>{p.nome}</strong><span className="portao57__selo">{NOME_ESTADO57[p.estado]}</span></div>
      {p.estado === 'espera' && p.quando && <p className="portao57__nota">Os requisitos estão cumpridos. Abre {p.quando}.</p>}
      {p.estado === 'nao_existe' && p.motivo && <p className="portao57__nota">{p.motivo}</p>}
      {p.faltas.length > 0 && (
        <ul className="portao57__faltas">
          {p.faltas.map((f, k) => {
            const num = typeof f.tem === 'number' && typeof f.precisa === 'number' && f.precisa > 0;
            return (
              <li key={k}>
                <span>{f.o}{f.tem !== undefined && f.precisa !== undefined ? <>: <b>{f.tem}</b> de <b>{f.precisa}</b></> : null}</span>
                {num && <span className="portao57__barra" aria-hidden><i style={{ width: `${Math.max(4, Math.min(100, Math.round((f.tem as number) / (f.precisa as number) * 100)))}%` }} /></span>}
                {f.como && <small>{f.como.charAt(0).toUpperCase() + f.como.slice(1)}.</small>}
              </li>
            );
          })}
        </ul>
      )}
      {/* VIDA 59: o cartão leva ao lugar que cita (antes, parecia botão e não ia a lugar nenhum), e a área tem o nome que
          a aba tem ("Eu", não "Você"). */}
      {ir ? <button type="button" className="portao57__ir59" onClick={() => ir(p.onde)} data-ir59={p.onde}>Ir para {ondeNoJogo59(p.onde)} →</button> : <p className="portao57__onde">Onde: {ondeNoJogo59(p.onde)}</p>}
    </li>
  );
}

/** Os portões fechados desta vida (todos, ou só os de uma área). Nada a mostrar: nada na tela. */
/** VIDA 59: o nome do lugar como as abas o chamam. */
export const ondeNoJogo59 = (onde: string): string => onde.replace(/^Você(?= |$)/, 'Eu');
/** VIDA 59: a aba a que o "onde" de um portão leva. */
export function abaDoOnde59(onde: string): 'voce' | 'prontuario' | 'trabalho' | 'dinheiro' | 'pertences' | 'pessoas' {
  if (/^Você › Saúde/.test(onde)) return 'prontuario';
  if (/^Você/.test(onde)) return 'voce';
  if (/^Dinheiro/.test(onde)) return 'dinheiro';
  if (/^Patrimônio/.test(onde)) return 'pertences';
  if (/^Pessoas/.test(onde)) return 'pessoas';
  return 'trabalho';
}

export function Portoes57({ vida, area, titulo = 'O que falta', limite, ir }: { vida: Vida; area?: string; titulo?: string; limite?: number; ir?: (onde: string) => void }) {
  const lista = portoes57(vida).filter(p => p.estado !== 'aberto' && (!area || p.area === area)).slice(0, limite ?? 99);
  if (!lista.length) return null;
  return (
    <section className="portoes57" aria-label={titulo}>
      <h3 className="portoes57__titulo">{titulo}</h3>
      <ul className="portoes57__lista">{lista.map(p => <Portao57Linha key={p.id} p={p} ir={ir} />)}</ul>
    </section>
  );
}

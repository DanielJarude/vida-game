/** VIDA 74 · a cidade do intercâmbio: os lugares daquele destino, quantas saídas cabem na época e o que cada uma muda. */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { livres71, SAIDAS74, saidasNaEpoca74, type AnoFora71 } from '../../motor/v71/intercambio71';
import type { Tipo74 } from '../../motor/v71/dados/lugares74';

const TRACO: Record<Tipo74 | 'casa' | 'mala', string> = {
  escola: 'M4 20V9l8-5 8 5v11zM9 20v-6h6v6M12 4V1h4',
  agua: 'M2 13q3-3 5 0t5 0 5 0 5 0M2 18q3-3 5 0t5 0 5 0 5 0M8 9l4-6 4 6z',
  mesa: 'M3 10h18M5 10v10M19 10v10M8 7q0-3 2-3M13 7q0-3 2-3',
  jogo: 'M12 3a9 9 0 100 18 9 9 0 000-18M12 3v18M3 12h18',
  monte: 'M2 20l7-13 4 7 3-4 6 10z',
  som: 'M9 18V5l10-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0M19 16a3 3 0 11-6 0 3 3 0 016 0',
  trabalho: 'M3 8h18v12H3zM9 8V4h6v4M3 13h18',
  rua: 'M4 21V8h6v13M10 21V3h10v18M13 7h4M13 11h4M13 15h4',
  casa: 'M4 5h16v11H9l-5 4z',
  mala: 'M4 8h16v12H4zM9 8V4h6v4M9 12v5M15 12v5'
};
export function Cidade74({ vida, a, agir }: { vida: Vida; a: AnoFora71; agir: (x: Acao) => boolean }) {
  const feitas = saidasNaEpoca74(a).length, falta = SAIDAS74 - feitas;
  return (
    <>
      <p className="nota">{falta === 1 ? 'Cabe mais uma saída antes da próxima época.' : `Cabem ${falta} saídas nesta época. Voltar ao mesmo lugar continua a história dele.`}</p>
      <div className="cidade74" role="group" aria-label="Aonde ir">
        {livres71(vida).map(l => (
          <button key={l.id} type="button" className="lugar74" data-lugar74={l.id} onClick={() => agir({ tipo: 'personalizar', op: { o: 'intercambio71', acao: 'livre', oque: l.id } } as Acao)}>
            <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d={TRACO[l.lugar?.tipo ?? (l.id === 'casa' ? 'casa' : 'mala')]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>{l.lugar && <small>{l.lugar.nome}</small>}<b>{l.r}</b><small>{l.sobre}</small></span>
          </button>))}
      </div>
    </>
  );
}

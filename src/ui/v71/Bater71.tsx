/** VIDA 71 · as portas em que dá para bater: as profissões que antes só chegavam por convite, com o que cada uma pede. */
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { nomeOcupacao } from '../../motor/sistemas/trabalho';
import { portaPedida71, portasQueAbrem71, type Bater71 as Porta, type OpBater71, type Pedido71 } from '../../motor/v71/bater71';
import { BotaoAcao, Secao } from '../comum';
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export const acaoBater71 = (oc: string): Acao => ({ tipo: 'personalizar', op: { o: 'bater71', acao: 'tentar', oc } satisfies OpBater71 } as unknown as Acao);

const Lista = ({ l }: { l: Pedido71[] }) => l.length === 0 ? null : (
  <ul className="anuncio__requisitos" aria-label="O que você já tem e o que falta">
    {l.map((x, k) => <li key={k} className={`anuncio__req anuncio__req--${x.ok ? 'ok' : 'falta'}`}><span aria-hidden>{x.ok ? '✓' : '○'}</span><span className="sr-only">{x.ok ? 'Tem: ' : 'Falta: '}</span><span>{x.texto}</span></li>)}
  </ul>
);

const Botao = ({ vida, agir, p }: { vida: Vida; agir: (a: Acao) => boolean; p: Porta }) => <BotaoAcao vida={vida} agir={agir} acao={acaoBater71(p.oc)} mostrarChance>{p.rotulo}</BotaoAcao>;

/** Na ficha da profissão (o catálogo de vagas): como se entra, o que falta e o botão. */
export function ComoEntra71({ vida, agir, oc }: { vida: Vida; agir: (a: Acao) => boolean; oc: string }) {
  const p = portaPedida71(vida, oc);
  if (!p) return null;
  return <><p><strong>Como se entra:</strong> {p.como}</p><Lista l={[...p.pede, ...p.ou]} /><Botao vida={vida} agir={agir} p={p} /></>;
}

/** Em Oportunidades: só as que já dá para tentar hoje. */
export function PortasParaBater71({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const l = portasQueAbrem71(vida);
  if (!l.length) return null;
  const portas = ({ l }: { l: Porta[] }) => (
      <ul className="lista-vagas">
        {l.map(p => (
          <li key={p.oc} className="vaga">
            <div className="vaga__texto"><strong>{cap(nomeOcupacao(vida, ocupacao(p.oc)))}</strong><span>{cap(p.como)}</span></div>
            <Botao vida={vida} agir={agir} p={p} />
          </li>
        ))}
      </ul>
  );
  // As duas primeiras à vista; as outras, com o nome no título de quem recolhe.
  const resto = l.slice(2).map(p => cap(nomeOcupacao(vida, ocupacao(p.oc))));
  return (
    <Secao titulo="Portas em que dá para bater">
      {portas({ l: l.slice(0, 2) })}
      {resto.length > 0 && <details className="ainda68 recolhido71"><summary><span><strong>{resto.length === 1 ? 'Mais uma porta' : `Mais ${resto.length} portas`}</strong><small>{resto.join(', ')}</small></span></summary>{portas({ l: l.slice(2) })}</details>}
    </Secao>
  );
}

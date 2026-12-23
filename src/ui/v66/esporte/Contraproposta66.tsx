/** VIDA 66 · a contraproposta dentro do cartão da proposta de e-sports: um pedido, com a chance e o risco ditos antes. */
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { emDez66 } from '../../../motor/v66/esporte/comum66';
import { chances66, mesaEsports66, pedido66, type Pedido66 } from '../../../motor/v66/esporte/contraproposta66';
import { P42, type Agir } from '../../v42/Comum42';
import '../../v42/vida42.css';
import './esporte66.css';

export function Contraproposta66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const m = mesaEsports66(vida);
  if (!m) return null;
  if (m.p.contra66) return <p className="nota42" data-contra66={m.p.contra66.resposta}>{m.p.contra66.resposta === 'sim' ? 'A equipe topou o seu pedido: os números acima já são os novos.' : 'A equipe não cedeu; a proposta vale como estava.'}</p>;
  return (
    <div className="esp66" data-contra66="aberta">
      <p className="nota42">Ou peça mais, uma vez só. Se não toparem nem desistirem, a proposta fica como está.</p>
      <div className="mesa42__opcoes">
        {(['salario', 'prazo', 'vaga'] as Pedido66[]).map(q => { const c = chances66(m.e, m.p, q); return <BotaoAcao key={q} vida={vida} agir={agir} ocultarImpossivel acao={P42({ o: 'contra66', pede: q })}>{pedido66(m.p, q).rotulo}<small className="mesa42__efeito">Topam: {emDez66(c.sim)}. Desistem de você: {emDez66(c.desiste)}.</small></BotaoAcao>; })}
      </div>
    </div>
  );
}

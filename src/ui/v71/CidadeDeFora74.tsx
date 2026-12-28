import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { municipio } from '../../motor/dados/lugares';
import { cenaAgora71 } from '../../motor/v71/intercambio71';
import { fora71 } from '../../motor/sistemas/fora71';
import { Folio, Secao } from '../comum';
import { foraAgora74 } from './agora74';
import { Cidade74 } from './Cidade74';
import { useNoLugar71 } from './pecas71';
import './jovem71.css';

/** VIDA 74: no ano de intercâmbio, a cidade é a de lá: os lugares dela, e nada das lojas e do aluguel de casa. */
export default function CidadeDeFora74({ vida, agir: agirFora }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const { agirAqui: agir } = useNoLugar71(agirFora), la = foraAgora74(vida)!, a = fora71(vida)!, espera = cenaAgora71(vida), ultima = a.livre[a.livre.length - 1];
  return (
    <div className="cidade material">
      <Folio compacto kicker={<>onde você está · {la.pais}</>} titulo={la.cidade} lede={`Você passa este ano aqui${la.casa ? `, na casa de ${la.casa}` : ''}. ${municipio(vida.moradia.municipioId).nome} espera a volta.`} />
      {ultima && <p role="status">{ultima.texto}</p>}
      {a.pronto ? <p className="nota">O ano fora terminou. A volta acontece quando o ano passar.</p>
        : espera && !espera.feita ? <p className="nota">Antes de sair, há uma conversa à espera em Estudos, no intercâmbio.</p>
          : <Secao titulo="Aonde ir"><Cidade74 vida={vida} a={a} agir={agir} /></Secao>}
    </div>
  );
}

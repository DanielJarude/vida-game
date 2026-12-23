/** VIDA 66 · o caminhão, a van e o ônibus desenhados (na loja, na garagem e no cartão da estrada). */
import { modeloPesado57, type Carroceria57 } from '../../motor/dados57/pesados57';
import { Ilustracao } from '../ilustracao/nucleo';
import { amostraDoPesado66, corDoPesado66 } from '../ilustracao/pesados66';

export function DesenhoPesado66({ modelo, semente, anoFab, largura = 160 }: { modelo: Carroceria57; semente?: string; anoFab?: number; largura?: number }) {
  return <Ilustracao a={amostraDoPesado66(modelo, corDoPesado66(modelo, semente), anoFab)} largura={largura} rotulo={modeloPesado57(modelo).nome} className="pesado66__desenho" dados={{ 'data-pesado66': modelo }} />;
}

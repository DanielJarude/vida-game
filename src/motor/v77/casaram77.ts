/**
 * VIDA 77 · QUANDO SE CASARAM. As bodas, a lua de mel e a cerimônia dos três entram na história como assunto "casamento",
 * e oito leituras tomavam qualquer uma delas pela data do casório: quem nunca casou terminava a vida com "16 anos de
 * casamento" (contados das bodas de prata), e quem casou tinha os anos contados de novo a partir da festa.
 */
import type { Vinculo } from '../tipos';

const FESTA = /^(Bodas|Renovaram os votos|A lua de mel|A cerimônia dos três|Vinte e cinco anos|Cinquenta anos|Cinquent|25 anos|50 anos)/;
export const casorios77 = (vin: Pick<Vinculo, 'historia'>, ate = Infinity): number[] =>
  vin.historia.filter(h => (h.tipo === 'casamento' || h.texto === 'Casaram-se.') && h.t <= ate && !FESTA.test(h.texto)).map(h => h.t);
export const casou77 = (vin: Pick<Vinculo, 'historia'>, ate = Infinity): boolean => casorios77(vin, ate).length > 0;

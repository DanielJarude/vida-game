/**
 * O motor, carregado sob demanda (um pacote à parte). Depois da primeira
 * carga, `motorCarregado()` devolve o módulo de forma síncrona.
 *
 * PWA: além da fachada, vem o `interpretar` do save — a validação e a
 * migração de um save cru, que a camada de persistência (ui/persistencia)
 * usa para abrir o que leu do IndexedDB. Os dois moram no mesmo pacote do
 * motor: nenhum pedido a mais.
 *
 * MUNDO: os pacotes de países (um por região, `motor/mundo/carregar`) chegam
 * junto, antes de o motor ser dado como pronto — um save de alguém que mora
 * em Lisboa só abre com Portugal no registro. O service worker guarda todos
 * eles: sem internet, vêm do cache. Uma região que falhe não impede o jogo
 * (o Brasil está sempre presente); `regioesQueFaltam` diz quais.
 */
export type Motor = typeof import('../motor/fachada') & Pick<typeof import('../motor/save'), 'interpretar'>;

let cache: Motor | null = null;
/** As regiões do mundo que não carregaram (sem rede e sem cache). */
export let regioesQueFaltam: string[] = [];
let promessa: Promise<Motor> | null = null;

export const motorCarregado = (): Motor | null => cache;
export function carregarMotor(): Promise<Motor> {
  // VIDA 57: em duas etapas. Primeiro o motor (a fachada, o save, o mundo); depois os sistemas extras, que se registram
  // nele ao carregar. Tudo de uma vez, um extra podia ser avaliado com um módulo do motor ainda pela metade.
  return (promessa ??= Promise.all([import('../motor/fachada'), import('../motor/save'), import('../motor/mundo/carregar').then(m => m.carregarMundo())])
    .then(async ([f, s, falhas]) => {
      await Promise.all([import('../motor/sistemas/extrasCarregar38'), import('../motor/sistemas/extrasCarregar39'), import('../motor/sistemas/extrasCarregar40'), import('../motor/sistemas/extrasCarregar41'), import('../motor/sistemas/extrasCarregar42'), import('../motor/sistemas/extrasCarregar43'), import('../motor/sistemas/extrasCarregar44'), import('../motor/sistemas/extrasCarregar53'), import('../motor/sistemas/extrasCarregar54'), import('../motor/sistemas/extrasCarregar56'), import('../motor/sistemas/extrasCarregar57'), import('../motor/sistemas/extrasCarregar59'), import('../motor/sistemas/extrasCarregar64'), import('../motor/sistemas/extrasCarregar66'), import('../motor/sistemas/extrasCarregar69'), import('../motor/sistemas/extrasCarregar70'), import('../motor/sistemas/extrasCarregar71')]);
      regioesQueFaltam = falhas;
      return (cache = { ...f, interpretar: s.interpretar });
    }));
}

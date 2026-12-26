/** VIDA 71 · os ofícios de cliente com nome, juntos; e o que acontece com quem aluga uma cadeira no salão de outra pessoa (`{d}`). */
import { ARTESAO71 } from './atelieArtesao71';
import { BARBEIRO71, CABELEIREIRO71, MANICURE71 } from './atelieBeleza71';
import { COSTUREIRO71 } from './atelieCostura71';
import { ILUSTRADOR71 } from './atelieDesenho71';
import { FOTOGRAFO71 } from './atelieFoto71';
import { TATUADOR71 } from './atelieTatuagem71';
import { K, o, type Caso71, type Encomenda71, type Oficio71 } from './atelieTipos71';

export const OFICIOS_A71: readonly Oficio71[] = [TATUADOR71, ILUSTRADOR71, FOTOGRAFO71, ARTESAO71, CABELEIREIRO71, BARBEIRO71, MANICURE71, COSTUREIRO71];
export const oficioA71 = (oc?: string): Oficio71 | undefined => (oc ? OFICIOS_A71.find(x => x.ocs.includes(oc)) : undefined);
export const oficioDeId71 = (id: string): Oficio71 | undefined => OFICIOS_A71.find(x => x.id === id);
export const encomendaA71 = (of: Oficio71 | undefined, id: string): Encomenda71 | undefined => of?.encomendas.find(e => e.id === id);
/** Os três da beleza passam por uma cadeira alugada antes da casa própria. */
export const TEM_CADEIRA71 = new Set(['cabeleireiro', 'barbeiro', 'manicure']);

/** Quantos anos esperam as voltas em que alguém cresceu (as outras, três). */
export const ANOS_DA_VOLTA71: Readonly<Record<string, number>> = { rabisco: 9, formatura: 19, brinquedo: 9, medo: 7, primeiro: 16, raio: 8, adolescente: 4, quinze: 8, teatro: 18, brigados: 4, noiva: 5, alfabeto: 11, bebe: 16, figurinhas: 9, berco: 4, doenca: 1, fabrica: 4, entrevista: 5, importante: 5 };
/** As voltas em que quem encomendou já não está. */
export const DESPEDIDA71: ReadonlySet<string> = new Set(['sextas']);

const cad: Caso71['quando'] = c => c.lugar === 'cadeira';
export const CASOS_CADEIRA71: readonly Caso71[] = [
  K('cad_agua', 'A conta de água', '{d} pôs um relógio na torneira e um caderno ao lado. Cada lavagem, um risquinho.', [o('Fazer os risquinhos', 'No fim do mês, os seus risquinhos batiam. Os de {d}, não.', { f: 3, cl: 1 }), o('Propor um valor fixo pela água', '{d} fez contas por dois dias e aceitou.', { d: -0.05, e: -2 }), o('Lavar menos', 'Uma cliente reparou.', { cl: -2 })], cad),
  K('cad_cliente', 'De quem é a cliente', '{c} entrou procurando você. {d} já tinha sentado {c} na outra cadeira.', [o('Acenar para {c} e esperar', '{c} levantou, com a capa no pescoço, e veio.', { l: 8, f: 2 }), o('Combinar com {d}: quem pede pelo nome é de quem pediu', '{d} escreveu isso na parede. Vale para os dois lados, descobriu {d}.', { cl: 3, e: 1 }), o('Deixar passar', '{c} olhou para você pelo espelho o tempo todo.', { l: -7 })], cad),
  K('cad_folga', 'O feriado', '{d} quer abrir no feriado e precisa de alguém com a chave.', [o('Abrir', 'Vieram três pessoas e um cachorro. As três voltaram na semana seguinte.', { d: 0.06, cl: 3, e: 2 }), o('Trocar por uma segunda livre', 'A cidade é outra numa segunda-feira.', { e: -4, f: 3 })], cad),
  K('cad_chave', 'A porta de aço', '{d} anda com cansaço e deixou escapar que um dia quer vender tudo e ir para perto da irmã.', [o('Pedir para ser a primeira pessoa a saber', '{d} fez que sim. Desde então, explica a você onde fica cada registro.', { f: 5, cl: 2 }), o('Perguntar quanto custa manter a porta aberta', '{d} abriu o caderno das contas. Era o que você precisava ver antes de sonhar.', { f: 2, e: 1, cl: 1 })], c => c.lugar === 'cadeira' && c.anos >= 3)
];

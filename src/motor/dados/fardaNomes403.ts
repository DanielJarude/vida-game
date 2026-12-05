/**
 * VIDA 40.3 · OS NOMES DA FARDA EM CADA PAÍS — folha pura (sem lógica de jogo), lida por `nomeOcupacao`.
 *
 * A Polícia Militar é brasileira (e continua só no Brasil). Fora dele, a polícia de rua é a carreira `policia`
 * (`dados/ocupacoes`: aluno → policial → sargento → inspetor → comissário), com o nome do posto e da corporação de cada
 * país. Os bombeiros, que no Brasil são militares, fora dele são civis (e, no Chile, na Argentina, em Portugal e na
 * Alemanha, em boa parte voluntários).
 *
 * Fontes (estrutura geral das corporações, consultadas em 5/12/2026, e conhecimento de referência):
 *   - EUA: polícia municipal (police department) e xerifado; postos officer → sergeant → lieutenant → captain.
 *   - Reino Unido, Austrália, Nova Zelândia: constable → sergeant → inspector → chief inspector.
 *   - França: Police nationale (gardien de la paix → brigadier-chef → lieutenant → commandant) e Gendarmerie.
 *   - Alemanha: polícia dos estados (Landespolizei): Polizeimeister → Polizeihauptmeister → Polizeikommissar.
 *   - Itália: Polizia di Stato (agente → sovrintendente → ispettore → commissario) e Carabinieri.
 *   - Espanha: Policía Nacional (escola em Ávila): policía → oficial → subinspector → inspector.
 *   - Portugal: PSP (agente → agente principal → chefe → subcomissário → comissário).
 *   - Chile: Carabineros de Chile. Japão: polícia da província (junsa → junsa-buchō → keibu → keishi).
 * Abstração assumida: a escada do jogo tem cinco degraus; o nome é o do posto mais próximo de cada país.
 */
import { paisCorrente } from '../mundo/moeda';

type Par = [string, string];
type Escada = Record<'aluno_policia' | 'policial' | 'sargento_policia' | 'inspetor_policia' | 'comissario_policia', Par>;

const IGUAL = (s: string): Par => [s, s];
const GENERICA: Escada = {
  aluno_policia: ['aluno da academia de polícia', 'aluna da academia de polícia'],
  policial: ['policial', 'policial'],
  sargento_policia: IGUAL('sargento de polícia'),
  inspetor_policia: ['inspetor de polícia', 'inspetora de polícia'],
  comissario_policia: ['comissário de polícia', 'comissária de polícia']
};
const ANGLO: Escada = {
  aluno_policia: ['aluno de polícia (student officer)', 'aluna de polícia (student officer)'],
  policial: ['agente de polícia (constable)', 'agente de polícia (constable)'],
  sargento_policia: IGUAL('sargento de polícia (sergeant)'),
  inspetor_policia: ['inspetor de polícia (inspector)', 'inspetora de polícia (inspector)'],
  comissario_policia: ['inspetor-chefe (chief inspector)', 'inspetora-chefe (chief inspector)']
};
const ESCADAS: Record<string, Escada> = {
  US: {
    aluno_policia: ['recruta da academia de polícia', 'recruta da academia de polícia'],
    policial: ['policial de patrulha (police officer)', 'policial de patrulha (police officer)'],
    sargento_policia: IGUAL('sargento de polícia (sergeant)'),
    inspetor_policia: ['tenente de polícia (lieutenant)', 'tenente de polícia (lieutenant)'],
    comissario_policia: ['capitão de polícia (captain)', 'capitã de polícia (captain)']
  },
  GB: ANGLO, AU: ANGLO, NZ: ANGLO, CA: ANGLO, ZA: ANGLO, KE: ANGLO, NG: ANGLO, IN: ANGLO,
  FR: {
    aluno_policia: ['aluno da escola de polícia', 'aluna da escola de polícia'],
    policial: ['guarda da paz (gardien de la paix)', 'guarda da paz (gardienne de la paix)'],
    sargento_policia: IGUAL('brigadeiro-chefe de polícia'),
    inspetor_policia: IGUAL('tenente de polícia'),
    comissario_policia: IGUAL('comandante de polícia')
  },
  DE: {
    aluno_policia: ['aspirante da polícia (Anwärter)', 'aspirante da polícia (Anwärterin)'],
    policial: ['policial (Polizeimeister)', 'policial (Polizeimeisterin)'],
    sargento_policia: ['policial sênior (Polizeihauptmeister)', 'policial sênior (Polizeihauptmeisterin)'],
    inspetor_policia: ['comissário de polícia (Polizeikommissar)', 'comissária de polícia (Polizeikommissarin)'],
    comissario_policia: ['comissário-chefe (Polizeihauptkommissar)', 'comissária-chefe (Polizeihauptkommissarin)']
  },
  IT: {
    aluno_policia: ['aluno agente da Polícia de Estado', 'aluna agente da Polícia de Estado'],
    policial: IGUAL('agente da Polícia de Estado'),
    sargento_policia: IGUAL('superintendente da Polícia de Estado'),
    inspetor_policia: ['inspetor da Polícia de Estado', 'inspetora da Polícia de Estado'],
    comissario_policia: ['comissário da Polícia de Estado', 'comissária da Polícia de Estado']
  },
  ES: {
    aluno_policia: ['aluno da escola de polícia de Ávila', 'aluna da escola de polícia de Ávila'],
    policial: IGUAL('policial da Polícia Nacional'),
    sargento_policia: IGUAL('oficial da Polícia Nacional'),
    inspetor_policia: ['subinspetor da Polícia Nacional', 'subinspetora da Polícia Nacional'],
    comissario_policia: ['inspetor da Polícia Nacional', 'inspetora da Polícia Nacional']
  },
  PT: {
    aluno_policia: ['aluno da escola da PSP', 'aluna da escola da PSP'],
    policial: IGUAL('agente da PSP'),
    sargento_policia: IGUAL('chefe da PSP'),
    inspetor_policia: ['subcomissário da PSP', 'subcomissária da PSP'],
    comissario_policia: ['comissário da PSP', 'comissária da PSP']
  },
  CL: {
    aluno_policia: ['aluno da escola de carabineiros', 'aluna da escola de carabineiros'],
    policial: ['carabineiro', 'carabineira'],
    sargento_policia: IGUAL('sargento de carabineiros'),
    inspetor_policia: IGUAL('tenente de carabineiros'),
    comissario_policia: ['capitão de carabineiros', 'capitã de carabineiros']
  },
  JP: {
    aluno_policia: ['aluno da academia de polícia da província', 'aluna da academia de polícia da província'],
    policial: IGUAL('policial (junsa)'),
    sargento_policia: IGUAL('sargento de polícia (junsa-buchō)'),
    inspetor_policia: ['inspetor de polícia (keibu)', 'inspetora de polícia (keibu)'],
    comissario_policia: IGUAL('superintendente de polícia (keishi)')
  },
  AR: { ...GENERICA, aluno_policia: ['cadete da escola de polícia', 'cadete da escola de polícia'], policial: IGUAL('agente de polícia'), inspetor_policia: IGUAL('oficial de polícia') },
  MX: { ...GENERICA, aluno_policia: ['cadete da academia de polícia', 'cadete da academia de polícia'], sargento_policia: IGUAL('suboficial de polícia'), inspetor_policia: IGUAL('oficial de polícia'), comissario_policia: ['inspetor de polícia', 'inspetora de polícia'] }
};

/** Bombeiros fora do Brasil: civis (o "militar" é do Brasil). */
const BOMBEIROS: Record<string, Partial<Record<'aluno_bombeiro' | 'bombeiro' | 'sargento_bombeiro', Par>>> = {
  US: { bombeiro: ['bombeiro (firefighter)', 'bombeira (firefighter)'], sargento_bombeiro: ['tenente bombeiro (fire lieutenant)', 'tenente bombeira (fire lieutenant)'] },
  FR: { aluno_bombeiro: ['aluno sapador-bombeiro', 'aluna sapadora-bombeira'], bombeiro: ['sapador-bombeiro (sapeur-pompier)', 'sapadora-bombeira (sapeur-pompier)'], sargento_bombeiro: ['sargento sapador-bombeiro', 'sargento sapadora-bombeira'] },
  DE: { bombeiro: ['bombeiro profissional (Berufsfeuerwehr)', 'bombeira profissional (Berufsfeuerwehr)'], sargento_bombeiro: ['chefe de guarnição de bombeiros', 'chefe de guarnição de bombeiros'] },
  PT: { aluno_bombeiro: ['aluno de bombeiro sapador', 'aluna de bombeira sapadora'], bombeiro: ['bombeiro sapador', 'bombeira sapadora'], sargento_bombeiro: ['chefe de equipa dos sapadores', 'chefe de equipa dos sapadores'] },
  IT: { bombeiro: ['bombeiro dos Vigili del Fuoco', 'bombeira dos Vigili del Fuoco'], sargento_bombeiro: ['chefe de equipe dos Vigili del Fuoco', 'chefe de equipe dos Vigili del Fuoco'] }
};
const BOMBEIRO_CIVIL: Record<'aluno_bombeiro' | 'bombeiro' | 'sargento_bombeiro', Par> = {
  aluno_bombeiro: ['aluno do curso de bombeiros', 'aluna do curso de bombeiros'],
  bombeiro: ['bombeiro', 'bombeira'],
  sargento_bombeiro: ['chefe de equipe de bombeiros', 'chefe de equipe de bombeiros']
};

/** O nome do posto na corporação do país (ou nada: vale o nome do catálogo). */
export function nomeDaFarda403(ocupacaoId: string, feminino: boolean, pais = paisCorrente()): string | undefined {
  const k = feminino ? 1 : 0;
  if (ocupacaoId in GENERICA) return (ESCADAS[pais] ?? GENERICA)[ocupacaoId as keyof Escada][k];
  if (pais !== 'BR' && ocupacaoId in BOMBEIRO_CIVIL) {
    const id = ocupacaoId as keyof typeof BOMBEIRO_CIVIL;
    return (BOMBEIROS[pais]?.[id] ?? BOMBEIRO_CIVIL[id])[k];
  }
  return undefined;
}

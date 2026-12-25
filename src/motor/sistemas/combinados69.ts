/**
 * VIDA 69 · os combinados de uma relação aberta e o papel igual das três pessoas do trisal (folha: só o núcleo).
 *
 * Num trisal, as duas pessoas são parceria (`Romance.trisal`): os mesmos rótulos, as mesmas ações, o mesmo peso. O campo
 * `paralelo` continua numa delas só para `parceiro()` ter uma resposta única (a casa, a conta e a guarda da lei).
 * Numa relação aberta existe um casal e os combinados dele: o que vale é o que se disse; quebrar é que conta como traição.
 */
import type { Vida, Vinculo } from '../tipos';
import { parceiro } from '../nucleo';

export interface Combinados69 { contar: boolean; casa: boolean; conhecidos: boolean; prioridade: boolean; mudou?: number }
/** Sem nada dito, vale o que o jogo sempre supôs: contar um ao outro, e o casal primeiro. */
export const COMBINADOS_PADRAO69: Combinados69 = { contar: true, casa: false, conhecidos: true, prioridade: true };
export const combinadosDe69 = (v: Vida): Combinados69 => ({ ...COMBINADOS_PADRAO69, ...(parceiro(v)?.vin.romance?.combinados69 ?? {}) });

/** É alguém do círculo (amizade, trabalho, escola): conta como "amigo em comum". */
export const doCirculo69 = (vin: Vinculo): boolean => vin.estagio === 'amigo' || vin.estagio === 'amigo_proximo' || !!vin.parentesco;
/** Sair com esta pessoa quebra um combinado? */
export const quebraCombinado69 = (v: Vida, vin: Vinculo): boolean => !!parceiro(v)?.vin.romance?.acordo && !combinadosDe69(v).conhecidos && doCirculo69(vin);

/** As duas pessoas do trisal com o mesmo papel (e o mesmo acordo). Também conserta as vidas salvas antes da 69. */
export function igualarTrisal69(v: Vida): void {
  const ids = v.trisal ? [v.trisal.a, v.trisal.b] : [];
  for (const vin of Object.values(v.vinculos ?? {})) {
    if (!vin.romance) continue;
    if (ids.includes(vin.pessoaId) && vin.romance.estagio !== 'ex') { vin.romance.trisal = true; vin.romance.acordo ??= 'poliamor'; }
    else if (vin.romance.trisal) { delete vin.romance.trisal; if (vin.romance.paralelo) delete vin.romance.acordo; }
  }
}

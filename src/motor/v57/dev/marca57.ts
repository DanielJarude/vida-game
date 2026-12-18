/**
 * VIDA 57 · fase 4: a marca da vida montada no modo dev, para a tela final e o cartão. Arquivo à parte, sem o resto do
 * modo dev: a tela final não precisa carregar a montagem para dizer que a vida foi montada.
 */
import type { Vida } from '../../tipos';

const NOMES: Record<string, string> = {
  jogador: 'jogador profissional', esquema: 'dono do esquema', politico: 'vereador com mandato', medico: 'médico formado', agente: 'agente de atletas', bilionario: 'berço bilionário'
};

/** "Vida montada: começou a ser jogada aos 20 (jogador profissional)." Sem marca, `undefined`. */
export function marcaDev57(v: Vida): string | undefined {
  const d = v.dev57;
  if (!d) return undefined;
  if (d.largada === 'herdou') return 'Continua uma vida montada: a herança veio de uma largada do modo dev.';
  return `Vida montada: começou a ser jogada aos ${d.idade}${NOMES[d.largada] ? ` (${NOMES[d.largada]})` : ''}.`;
}

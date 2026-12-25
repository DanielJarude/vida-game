/** VIDA 69 · os atalhos dos perfis da leva das Américas, da África e da Ásia (`americas-69`, `africa-69`, `asia-69`). */
import type { ClubeDoPais, Divisao, Geracao } from '../tipos';

/** "Ana, Bia" → ['Ana', 'Bia'] */
export const n = (s: string): string[] => s.split(',').map(x => x.trim()).filter(Boolean);
/** Os prenomes das três gerações. */
export const g = (antiga: string, meio: string, nova: string): Record<Geracao, string[]> => ({ antiga: n(antiga), meio: n(meio), nova: n(nova) });
export const d = (codigo: string, nome: string, custo?: number, salario?: number): Divisao => ({ codigo, nome, ...(custo ? { custo } : {}), ...(salario ? { salario } : {}) });
/** "Clube@Cidade, a:Clube@Cidade" → os clubes de um porte (o artigo é "o" quando não diz). */
export const k = (porte: ClubeDoPais['porte'], s: string): ClubeDoPais[] => n(s).map(x => {
  const [, artigo, nome, cidade] = /^(?:(o|a|os|as):)?(.+)@(.+)$/.exec(x)!;
  return { nome, artigo: (artigo ?? 'o') as ClubeDoPais['artigo'], porte, cidade };
});

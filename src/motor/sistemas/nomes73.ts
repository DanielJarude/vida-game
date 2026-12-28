/**
 * VIDA 73 — O NOME DO FILHO, escrito pelo jogador: ao nascer (a decisão "Como vai se chamar?", de um bebê ou de dois) e
 * na adoção, no primeiro ano em casa. As três sugestões de sempre continuam; escrever é uma quarta saída, que resolve a
 * mesma decisão (nenhuma opção nova é sorteada, então as vidas por semente não mudam).
 */
import type { Pessoa, Vida } from '../tipos';
import { limparNome73 } from '../dados73/nomes73';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever, lembrarCom } from '../nucleo';
import { flex } from '../texto';

const DECISAO = 'fam_nome_bebe';

/** Os bebês que esperam nome agora, na ordem em que a decisão pergunta (um, ou os dois gêmeos). */
export function bebesParaNomear73(v: Vida): Pessoa[] {
  if (v.momento?.situacaoId !== DECISAO) return [];
  const b = v.pessoas[v.momento.papeis.bebe];
  if (!b) return [];
  const o = Object.values(v.pessoas).find(p => p.id !== b.id && p.vivo && p.nome === '' && (b.gemeoDe === p.id || p.gemeoDe === b.id));
  if (!o) return [b];
  return (b.minutos70 ?? 0) <= (o.minutos70 ?? 0) ? [b, o] : [o, b];
}

/** Por que um nome não serve (ou nada): vazio, ou igual ao de outro filho vivo — dois com o mesmo nome confundem a história. */
export function problemaDoNome73(v: Vida, nome: string, fora: string[] = []): string | undefined {
  const n = limparNome73(nome);
  if (!n) return 'Escreva um nome.';
  const igual = Object.values(v.vinculos).some(x => x.parentesco === 'filho' && !fora.includes(x.pessoaId) && v.pessoas[x.pessoaId]?.vivo && v.pessoas[x.pessoaId].nome.toLocaleLowerCase('pt-BR') === n.toLocaleLowerCase('pt-BR'));
  return igual ? `Você já tem ${n} em casa: escolha outro nome.` : undefined;
}

export function bloqueioDosNomes73(v: Vida, nomes: string[]): Veredito {
  const bebes = bebesParaNomear73(v);
  if (!bebes.length || nomes.length !== bebes.length) return bloqueio('incompativel', 'Não há bebê esperando nome.');
  for (const n of nomes) { const p = problemaDoNome73(v, n); if (p) return bloqueio('requisito', p); }
  if (nomes.length === 2 && limparNome73(nomes[0]).toLocaleLowerCase('pt-BR') === limparNome73(nomes[1]).toLocaleLowerCase('pt-BR')) return bloqueio('requisito', 'Os dois precisam de nomes diferentes.');
  return PERMITIDO;
}

/** Leva os nomes escritos para a decisão aberta (o texto da escolha passa a dizer o nome de verdade). */
export function nomearNoMomento73(v: Vida, opcaoId: string, nomes: string[]): void {
  const limpos = nomes.map(limparNome73);
  v.momento!.nomes73 = limpos;
  const o = v.momento!.opcoes.find(x => x.id === opcaoId);
  if (o) o.texto = limpos.join(' e ');
}

/** Adotou há menos de um ano: a sentença pode mudar o prenome da criança (no Brasil, ECA, art. 47, § 5º). */
export function podeMudarNome73(v: Vida, id: string): Veredito {
  const p = v.pessoas[id], vin = v.vinculos[id];
  if (!p?.vivo || vin?.parentesco !== 'filho' || v.fatos[`adotado_${id}`] === undefined) return bloqueio('incompativel', 'Só na adoção de um filho ou de uma filha.');
  if (v.t - v.fatos[`adotado_${id}`] > 12) return bloqueio('incompativel', 'O nome só muda no primeiro ano depois da adoção.');
  if (v.fatos[`nome73_${id}`] !== undefined) return bloqueio('incompativel', 'O nome já foi mudado na sentença.');
  return PERMITIDO;
}
export function mudarNome73(v: Vida, id: string, nome: string): string {
  const p = v.pessoas[id], antes = p.nome, novo = limparNome73(nome);
  p.nome = novo;
  v.fatos[`nome73_${id}`] = v.t;
  escrever(v, { texto: `A sentença da adoção saiu com o nome que vocês escolheram: ${antes} agora é ${novo}.`, relevancia: 'biografia', tema: 'filhos', tom: 'bom', pessoas: [id], escolha: true });
  lembrarCom(v, id, `Passou a se chamar ${novo}, ${flex(p.genero, 'registrado', 'registrada', 'registrade')} por você.`, 'filho', 2);
  return `Na certidão nova está escrito ${novo} ${p.sobrenome}.`;
}

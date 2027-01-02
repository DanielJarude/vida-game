/**
 * VIDA 77 · O QUE CADA PRODUTO DÁ. O motor já vendia linha por linha (`receitaAno`), mas a sobra de cada uma se perdia na
 * soma: aqui ela fica guardada, ano a ano, e vira a leitura que a tela usa para decidir continuar ou parar.
 *   SOBRA   o que entrou menos o que custou fazer AQUELE produto. As contas da casa (equipe, aluguel, juros, imposto)
 *           são de todos e ficam fora: a tela diz as duas coisas.
 */
import type { Empresa, ProjetoDaEmpresa } from '../tipos';

export interface AnoDoProduto77 { a: number; r: number; l: number }
const GUARDA = 8;

export function registrarProduto77(p: ProjetoDaEmpresa, ano: number, receita: number, sobra: number): void {
  p.anos77 = [...(p.anos77 ?? []).filter(x => x.a !== ano), { a: ano, r: Math.round(receita), l: Math.round(sobra) }].slice(-GUARDA);
}

export type Rumo77 = 'obra' | 'novo' | 'parado' | 'forte' | 'bem' | 'caindo' | 'aperto' | 'perda' | 'fora';
export const PALAVRA_77: Record<Rumo77, string> = { obra: 'Ficando pronto', novo: 'Acabou de sair', parado: 'Não vendeu nada', forte: 'Vende cada vez mais', bem: 'Vai bem', caindo: 'Está vendendo menos', aperto: 'Mal se paga', perda: 'Dá prejuízo', fora: 'Fora de linha' };

/** Como o produto vai, pelo que ele de fato vendeu. */
export function rumo77(p: ProjetoDaEmpresa): Rumo77 {
  if (p.estado === 'desenvolvimento') return 'obra';
  if (p.estado !== 'ativo') return 'fora';
  const l = p.anos77 ?? [], u = l[l.length - 1], ant = l[l.length - 2];
  if (!u) return 'novo';
  if (u.r === 0 && u.l >= 0) return 'parado';
  if (u.l < 0) return 'perda';
  if (u.l < u.r * 0.05) return 'aperto';
  if (ant && ant.r > 0 && u.r < ant.r * 0.94) return 'caindo';
  if (ant && ant.r > 0 && u.r > ant.r * 1.08) return 'forte';
  return 'bem';
}

/** O que pensar em fazer: uma frase, só quando há o que dizer. */
export function conselho77(p: ProjetoDaEmpresa, envelhece = 1): string {
  const r = rumo77(p);
  if (r === 'perda') return 'Cada ano com ele custa dinheiro. Melhorar pode virar o jogo; parar estanca a perda.';
  if (r === 'parado') return 'Falta onde produzir: veja se há obra por terminar ou espaço ocupado por outro produto.';
  if (r === 'aperto') return 'Quase tudo que entra paga o próprio produto.';
  if (envelhece < 0.97) return 'Está ficando velho: uma versão nova recomeça a contagem.';
  if (r === 'caindo') return (p.aceitacao ?? 50) < 42 ? 'O público não gostou muito. Uma versão nova pode mudar isso.' : 'Vendeu menos que no ano anterior.';
  if (r === 'novo') return 'As primeiras vendas aparecem no fechamento do ano.';
  return '';
}

/** A soma do último ano dos produtos à venda. */
export function somaDosProdutos77(e: Empresa): { vendas: number; sobra: number; n: number } {
  const l = [...(e.corp?.projetos ?? []), ...(e.projetos ?? [])].filter(p => p.estado === 'ativo').map(p => p.anos77?.[p.anos77.length - 1]).filter((x): x is AnoDoProduto77 => !!x);
  return { vendas: l.reduce((s, x) => s + x.r, 0), sobra: l.reduce((s, x) => s + x.l, 0), n: l.length };
}

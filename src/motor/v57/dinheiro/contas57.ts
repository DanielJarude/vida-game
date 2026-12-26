/**
 * VIDA 57 · O DINHEIRO COM FONTE ÚNICA. Antes havia duas contas do que é seu: o balanço de quem vive (`dinheiro.balanco`) e o
 * inventário de quem morreu (`sucessao.inventario`). Elas discordavam — o negócio valia só o caixa em vida e o caixa mais
 * o ponto na morte; o clube, o time de quadra e a organização de e-sports contavam em vida e sumiam do inventário — e a
 * tela final dizia "deixou" um número que a partilha, logo abaixo, não mostrava.
 *
 * Aqui mora a leitura que todas as telas usam:
 *
 *   contas57(v)   o que é seu hoje, parte por parte, com o sistema de onde cada parte vem; o que NÃO é seu e anda ao lado
 *                 (o caixa da empresa em que você manda, a fortuna da família), com a etiqueta; as dívidas; o líquido.
 *                 O líquido é o mesmo de `balanco(v)` — a conta é uma só, aqui só se abre em linhas.
 *   fim57(v)      o que havia no dia da morte, o que as dívidas e a transmissão levaram, e o que ficou para as pessoas.
 *                 "Deixou" é sempre o que as pessoas (e a causa, e o poder público) receberam: a tela final, a partilha
 *                 e o cartão dizem o mesmo número.
 *
 * Só lê a vida. Nada novo no save.
 */
import { credito71 } from '../../eras/base/credito71';
import type { Vida } from '../../tipos';
import { doClubeParaVida } from '../../mundo/moeda';
import { paisDaVida } from '../../mundo/vida';
import { balanco, clubesDoPatrimonio57, pesadosDoPatrimonio57 } from '../../sistemas/dinheiro';
import { totalAplicado } from '../../sistemas/investimentos';
import { herancaDoFim } from '../../sistemas/sucessao';
import { valorDoNegocio } from '../../sistemas/negocio';
import { fortunaDaFamilia56, recursosDaFamilia } from '../../sistemas/origem';

export type Grupo57 = 'dinheiro' | 'aplicacoes' | 'imoveis' | 'veiculos' | 'negocio' | 'empresas' | 'colecao';
export interface Parte57 { id: string; grupo: Grupo57; nome: string; valor: number; /** O sistema de onde o número vem (para a tela dizer onde se mexe nele). */ onde: string }
export interface AoLado57 { id: string; nome: string; valor: number; etiqueta: 'da empresa' | 'da família' | 'do clube' | 'da comunidade'; nota: string }
export interface Contas57 { partes: Parte57[]; ativos: number; dividas: { nome: string; valor: number }[]; obrigacoes: number; liquido: number; aoLado: AoLado57[] }

export const NOME_GRUPO57: Record<Grupo57, string> = { dinheiro: 'Na conta', aplicacoes: 'Aplicado', imoveis: 'Imóveis', veiculos: 'Veículos', negocio: 'O negócio', empresas: 'Empresas e clubes', colecao: 'Coleção' };

export function contas57(v: Vida): Contas57 {
  const f = v.financas;
  const b = balanco(v);
  const partes: Parte57[] = [];
  if (f.conta > 0) partes.push({ id: 'conta', grupo: 'dinheiro', nome: 'Dinheiro na conta', valor: Math.round(f.conta), onde: 'Dinheiro' });
  const aplicado = Math.round(totalAplicado(v));
  if (aplicado > 0) partes.push({ id: 'aplicacoes', grupo: 'aplicacoes', nome: 'Aplicações', valor: aplicado, onde: 'Dinheiro › Investir' });
  for (const x of f.bens) if (x.tipo === 'imovel' || x.tipo === 'veiculo') partes.push({ id: x.id, grupo: x.tipo === 'imovel' ? 'imoveis' : 'veiculos', nome: x.nome, valor: Math.round(x.valor), onde: x.tipo === 'imovel' ? 'Patrimônio › Imóveis' : 'Garagem' });
  const n = v.caminhos?.negocio;
  const aoLado: AoLado57[] = [];
  if (n && n.estado !== 'fechado') {
    const caixa = Math.max(0, Math.round(n.caixa ?? 0));
    const ponto = valorDoNegocio(v, n);
    if (ponto > 0) partes.push({ id: 'negocio:ponto', grupo: 'negocio', nome: `${n.nome} (o que pagariam pela sua parte)`, valor: ponto, onde: 'Carreira › Negócio próprio' });
    if (caixa > 0) partes.push({ id: 'negocio:caixa', grupo: 'negocio', nome: `O caixa de ${n.nome}`, valor: caixa, onde: 'Carreira › Negócio próprio' });
  }
  for (const e of f.empresas ?? []) {
    if (e.estado === 'encerrada') continue;
    const valor = Math.round(Math.max(0, e.avaliacao ?? 0) * e.parte);
    if (valor > 0) partes.push({ id: `empresa:${e.id}`, grupo: 'empresas', nome: `${Math.round(e.parte * 100) === 100 ? '' : `${Math.round(e.parte * 100)}% de `}${e.nome}`, valor, onde: 'Patrimônio › Minhas empresas' });
    if (e.papel !== 'investidor' && Math.abs(e.caixa ?? 0) >= 1000) aoLado.push({ id: `caixa:${e.id}`, nome: `O caixa de ${e.nome}`, valor: Math.round(e.caixa), etiqueta: 'da empresa', nota: 'Já está dentro da avaliação da empresa. Vira seu quando a empresa distribui lucro.' });
  }
  for (const c of pesadosDoPatrimonio57(v)) partes.push({ id: c.id, grupo: 'veiculos', nome: c.nome, valor: Math.round(c.valor), onde: 'Trabalho › A estrada' });
  for (const c of clubesDoPatrimonio57(v)) partes.push({ id: c.id, grupo: 'empresas', nome: c.nome, valor: Math.round(c.valor), onde: 'Esporte › Meus times' });
  const colecao = Math.round((f.colecao ?? []).reduce((s, c) => s + c.valor, 0));
  if (colecao > 0) partes.push({ id: 'colecao', grupo: 'colecao', nome: 'A coleção', valor: colecao, onde: 'Patrimônio › Coleção' });
  if (v.clube20?.modo41 === 'presidente') aoLado.push({ id: 'clube', nome: `O caixa ${v.clube20.nome ? `de ${v.clube20.nome}` : 'do clube'}`, valor: Math.round(doClubeParaVida(v.clube20.caixa, paisDaVida(v))), etiqueta: 'do clube', nota: 'Você preside; o clube é dos sócios.' });
  const fam = fortunaDaFamilia56(v);
  const rec = fam ? recursosDaFamilia(v) : undefined;
  const reserva = rec?.existe ? rec.reserva : 0;
  if (fam && reserva > 0) aoLado.push({ id: 'familia', nome: 'A fortuna da família', valor: reserva, etiqueta: 'da família', nota: 'É dos seus pais. Dela saem a mesada, o estudo e a ajuda; vira sua na herança.' });
  const dividas = [
    { nome: 'Financiamentos', valor: Math.round(b.financiamentos) }, { nome: 'Empréstimos e acordos', valor: Math.round(b.emprestimos) }, { nome: credito71(v).descricao, valor: Math.round(b.cartao) },
    { nome: 'Conta no vermelho', valor: Math.max(0, -b.conta) }, { nome: 'Aluguel atrasado', valor: Math.round((v.moradia.atraso ?? 0) * v.moradia.aluguel) }
  ].filter(d => d.valor > 0);
  return { partes, ativos: b.ativos, dividas, obrigacoes: b.obrigacoes, liquido: b.liquido, aoLado };
}

/** A soma das partes por grupo (a tela mostra o grupo e abre as linhas). */
export function gruposDasContas57(c: Contas57): { grupo: Grupo57; nome: string; valor: number; partes: Parte57[] }[] {
  const ordem: Grupo57[] = ['dinheiro', 'aplicacoes', 'imoveis', 'veiculos', 'negocio', 'empresas', 'colecao'];
  return ordem.map(g => { const partes = c.partes.filter(p => p.grupo === g); return { grupo: g, nome: NOME_GRUPO57[g], valor: partes.reduce((s, p) => s + p.valor, 0), partes }; }).filter(x => x.partes.length);
}

export interface Fim57 {
  /** O que havia no dia (o inventário, a preço de venda). */
  havia: number;
  dividasPagas: number;
  /** O imposto e as custas da transmissão. */
  custos: number;
  /** O que as pessoas, a causa e o poder público receberam: havia − dívidas pagas − custos. */
  deixou: number;
  /** Dívida que o patrimônio não cobriu (extingue-se). */
  naoCoberto: number;
  paraQuem: { pessoaId: string; valor: number }[];
  doacao?: { valor: number; destino: string };
  vacante: number;
}

export function fim57(v: Vida): Fim57 {
  const h = herancaDoFim(v);
  const partes = h.partes.filter(p => p.valor > 0);
  const recebido = partes.reduce((s, p) => s + p.valor, 0) + (h.doacao?.valor ?? 0) + (h.vacante ?? 0);
  // Os registros de antes da sucessão completa não têm o bruto: vale o líquido que guardaram.
  const havia = h.bruto ?? h.liquido + h.dividas;
  const deixou = h.bruto !== undefined ? recebido : Math.max(0, h.liquido);
  const porPessoa = new Map<string, number>();
  for (const p of partes) porPessoa.set(p.pessoaId, (porPessoa.get(p.pessoaId) ?? 0) + p.valor);
  return { havia, dividasPagas: h.dividas, custos: h.custos ?? 0, deixou, naoCoberto: h.naoCoberto ?? 0, paraQuem: [...porPessoa].map(([pessoaId, valor]) => ({ pessoaId, valor })), ...(h.doacao ? { doacao: h.doacao } : {}), vacante: h.vacante ?? 0 };
}

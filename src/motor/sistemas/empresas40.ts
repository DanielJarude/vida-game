/**
 * VIDA 40 · item 5 — A EMPRESA QUE FICA E A EMPRESA QUE TEM HISTÓRIA.
 *
 *   SUCESSOR   em vida, o dono escolhe quem fica com a empresa (um herdeiro: filho, cônjuge, neto, pai ou mãe, irmão —
 *              quem a lei chama). Na herança, a empresa passa em espécie para essa pessoa (`sucessao.partilhar`); se vale
 *              mais do que o quinhão dela, ela fica com a parte que o quinhão cobre e o resto é vendido. Se essa pessoa
 *              continuar a história, a empresa segue na vida dela.
 *   MARCOS     o histórico de cada empresa ganha os marcos de valor (o primeiro milhão, os dez, os cem, o bilhão) e o ano
 *              recorde de faturamento — junto com o que já se registrava (abertura, compra, aportes, sócios, crises, venda).
 */
import type { Empresa, Vida } from '../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever } from '../nucleo';
import { dinheiro as fmt } from '../texto';
import { conjugeSobrevivente, herdeirosLegais } from './sucessao';

export type OpEmpresa40 = { o: 'empresa_sucessor40'; empresaId: string; pessoaId: string };

const empresaDe = (v: Vida, id: string) => (v.financas.empresas ?? []).find(e => e.id === id && e.estado !== 'encerrada');

/** Quem pode ser escolhido: quem a lei chama para a herança, e o cônjuge. */
export function candidatosASucessor40(v: Vida): { id: string; nome: string; laco: string }[] {
  const ids = new Map<string, string>();
  const conj = conjugeSobrevivente(v);
  if (conj) ids.set(conj.id, 'cônjuge');
  for (const h of herdeirosLegais(v)) ids.set(h.pessoaId, h.papel === 'filho' ? 'filho ou filha' : h.papel === 'neto' ? 'neto ou neta' : h.papel === 'ascendente' ? 'pai ou mãe' : h.papel === 'irmao' ? 'irmão ou irmã' : 'cônjuge');
  return [...ids].map(([id, laco]) => ({ id, nome: v.pessoas[id]?.nome ?? '—', laco })).filter(x => v.pessoas[x.id]?.vivo !== false);
}

export function disponibilidadeEmpresa40(v: Vida, op: OpEmpresa40): Veredito {
  const e = empresaDe(v, op.empresaId);
  if (!e) return bloqueio('impossivel', 'Essa empresa não existe mais.');
  if (op.pessoaId === '') return e.sucessor40 ? PERMITIDO : bloqueio('incompativel', 'Ninguém foi escolhido ainda.');
  if (e.sucessor40 === op.pessoaId) return bloqueio('incompativel', 'Essa pessoa já é a sucessora.');
  if (!candidatosASucessor40(v).some(c => c.id === op.pessoaId)) return bloqueio('impossivel', 'Só quem tem direito à herança pode ser o sucessor.');
  return PERMITIDO;
}

export function fazerEmpresa40(v: Vida, op: OpEmpresa40): string {
  const e = empresaDe(v, op.empresaId)!;
  if (op.pessoaId === '') {
    delete e.sucessor40;
    (e.historia ??= []).push({ t: v.t, texto: 'A sucessão voltou a ficar em aberto.' });
    return `${e.nome} não tem mais sucessor: na herança, a parte é vendida.`;
  }
  e.sucessor40 = op.pessoaId;
  const nome = v.pessoas[op.pessoaId]?.nome ?? 'alguém';
  (e.historia ??= []).push({ t: v.t, texto: `Escolheu ${nome} para suceder no comando.` });
  escrever(v, { texto: `Você decidiu: quando chegar a hora, ${e.nome} fica com ${nome}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
  return `${nome} vai suceder você em ${e.nome}. Na herança, a empresa passa para essa pessoa em vez de ser vendida.`;
}

const MARCOS = [1e6, 1e7, 1e8, 1e9, 1e10];

/** Os marcos do ano: o valor que a empresa passou a ter e o faturamento recorde. */
export function marcosDoAno40(v: Vida): void {
  for (const e of v.financas.empresas ?? []) {
    if (e.estado === 'encerrada') continue;
    const valor = e.avaliacao ?? 0;
    const ja = e.marco40 ?? 0;
    const novo = MARCOS.filter(m => valor >= m && m > ja).pop();
    if (novo) {
      e.marco40 = novo;
      (e.historia ??= []).push({ t: v.t, texto: `Passou a valer mais de ${fmt(novo)}.` });
      if (novo >= 1e8) escrever(v, { texto: `${e.nome} passou a valer mais de ${fmt(novo)}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    }
    const receita = e.ultimo?.receita ?? 0;
    if (receita > 0 && receita > (e.recorde40 ?? 0) * 1.05 && (e.recorde40 ?? 0) > 0) (e.historia ??= []).push({ t: v.t, texto: `Ano recorde: ${fmt(receita)} de faturamento.` });
    if (receita > (e.recorde40 ?? 0)) e.recorde40 = receita;
  }
}

/** A linha do tempo da empresa, do mais novo para o mais antigo (para a tela). */
export function linhaDoTempoDaEmpresa40(e: Empresa): { t: number; texto: string }[] {
  return [...(e.historia ?? [])].sort((a, b) => b.t - a.t);
}

import { registrarExtra38 } from './extras38';
import { registrarGanchoDoAno39 } from './ganchosDoAno39';
registrarExtra38(['empresa_sucessor40'], disponibilidadeEmpresa40 as never, fazerEmpresa40 as never);
registrarGanchoDoAno39(v => marcosDoAno40(v));

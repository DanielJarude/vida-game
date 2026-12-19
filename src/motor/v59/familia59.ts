/**
 * VIDA 59 · lote C · A FAMÍLIA DA CASA QUE TEM (o que a 58 deixou em parte). Modelos Laço e Criação.
 *
 *   as contas da família   a escola particular ou bilíngue do filho, a babá, a faculdade de quem vive com você, a mesada
 *                          dos parentes: cada uma é uma linha do orçamento do mês, com nome, até a data dita.
 *   o gerente da família   alguém da família posto para tocar o dia a dia do seu negócio: entra na folha, tira peso de
 *                          você, mexe no movimento pelo jeito dele, e de vez em quando há atrito.
 *   o sócio escolhido      quem você chamaria de sócio ao abrir um negócio (antes, o jogo sorteava um amigo).
 *   o capital na agência   quem tem dinheiro põe capital próprio na agência de atletas: nome maior e atletas firmados.
 *   a devolução            o filho que recebeu o consultório emprestado devolve em cinco anos.
 *
 * As conversas que criam essas contas estão em `conteudo/acontecimentos59`. Os valores (mensalidades, salário do gerente,
 * capital da agência) são abstração do jogo: `docs/VIDA59-FONTES.md`. Estado: `v.familia59` (opcional).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt, flex } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { GASTOS_DO_MES, pagar } from '../sistemas/dinheiro';
import { lancar } from '../sistemas/extrato';
import { empregarNaFormacao59 } from '../sistemas/filhos';
import { ambienteDoNegocio, EQUIPE_MAXIMA, negocioAberto, salarioDaFuncao, tamanhoDaEquipe, tipoDoNegocio } from '../sistemas/negocio';
import { empresario54De, novoAtleta, limiteDaCarteira54, ativos54 } from '../v54/empresario/empresario54';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { contasDaFamilia59, estadoDaFamilia59, fecharConta59, ROTULO_DA_CONTA59, sociosDaFamilia59, type TipoDeConta59 } from '../sistemas/familiaDaCasa59';

export { abrirConta59, contasDaFamilia59, fecharConta59, PRECO_DA_CONTA59, ROTULO_DA_CONTA59, socioPreferido59 } from '../sistemas/familiaDaCasa59';
export type { Conta59, Familia59, TipoDeConta59 } from '../sistemas/familiaDaCasa59';
const st = estadoDaFamilia59;

GASTOS_DO_MES.push((v, c) => contasDaFamilia59(v).map(k => ({ rotulo: ROTULO_DA_CONTA59[k.tipo](v.pessoas[k.pessoa].nome), valor: Math.round(k.mes * c / 10) * 10, grupo: k.tipo === 'faculdade' ? 'educacao' as const : k.tipo === 'mesada' ? 'outros' as const : 'filhos' as const })));

/* ------------------------------------------------------------------ o gerente da família */

type ComGerente = { gerente59?: string };
export const gerenteDaFamilia59 = (v: Vida): Pessoa | undefined => {
  const n = negocioAberto(v) as (ReturnType<typeof negocioAberto> & ComGerente) | undefined;
  const p = n?.gerente59 ? v.pessoas[n.gerente59] : undefined;
  return p?.vivo && n!.equipe?.some(f => f.pessoaId === p.id) ? p : undefined;
};
export const candidatosAGerente59 = (v: Vida): Pessoa[] => { const n = negocioAberto(v); return n ? sociosDaFamilia59(v).filter(p => p.id !== n.socioId && !n.equipe?.some(f => f.pessoaId === p.id)) : []; };
export const salarioDoGerente59 = (v: Vida): number => { const n = negocioAberto(v); const t = n && tipoDoNegocio(n); return t ? Math.round(salarioDaFuncao(v, t) * 1.6 / 10) * 10 : 0; };
/** O que o gerente muda no movimento, por ano, pelo jeito dele (−3 a +3). */
export const jeitoDoGerente59 = (p: Pessoa): number => Math.round((p.vida?.aptidao ?? 0) * 3);

/* ------------------------------------------------------------------ o capital na agência */

export const custoDoAporte59 = (v: Vida): number => { const x = empresario54De(v); return x ? Math.round(250000 * ((x.estrutura?.sede ?? 0) + 1) * economiaLocal(v.moradia.municipioId).custo / 1000) * 1000 : 0; };

/* ------------------------------------------------------------------ as operações */

export type OpFamilia59 =
  | { o: 'familia59'; acao: 'socio'; pessoa?: string }
  | { o: 'familia59'; acao: 'gerente'; pessoa: string }
  | { o: 'familia59'; acao: 'encerrar'; pessoa: string; tipo: TipoDeConta59 }
  | { o: 'familia59'; acao: 'aporte' };

export function dispFamilia59(v: Vida, op: OpFamilia59): Veredito {
  if (op.acao === 'socio') return !op.pessoa || sociosDaFamilia59(v).some(p => p.id === op.pessoa) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não pode ser sócia agora.');
  if (op.acao === 'encerrar') return contasDaFamilia59(v).some(k => k.pessoa === op.pessoa && k.tipo === op.tipo) ? PERMITIDO : bloqueio('impossivel', 'Essa conta não existe.');
  if (op.acao === 'gerente') {
    const n = negocioAberto(v);
    if (!n) return bloqueio('impossivel', 'Não há negócio aberto.');
    if (gerenteDaFamilia59(v)) return bloqueio('incompativel', `${gerenteDaFamilia59(v)!.nome} já toca o dia a dia.`);
    if (!candidatosAGerente59(v).some(p => p.id === op.pessoa)) return bloqueio('impossivel', 'Essa pessoa não pode assumir a gerência agora.');
    if (tamanhoDaEquipe(n) >= EQUIPE_MAXIMA[n.porte ?? 1]) return bloqueio('requisito', 'A equipe está completa: pede uma vaga (ou um negócio maior).');
    return PERMITIDO;
  }
  const x = empresario54De(v);
  if (!x) return bloqueio('impossivel', 'Não há agência aberta.');
  if (st(v).aporte === anoDe(v.t)) return bloqueio('incompativel', 'Um aporte por ano.');
  const custo = custoDoAporte59(v);
  return v.financas.conta >= custo ? PERMITIDO : bloqueio('requisito', `O aporte é de ${fmt(custo)}, e você tem ${fmt(Math.max(0, v.financas.conta))} na conta.`);
}

export function fazerFamilia59(v: Vida, op: OpFamilia59): string {
  const x = st(v);
  if (op.acao === 'socio') { x.socio = op.pessoa; return op.pessoa ? `Quando for abrir um negócio com sócio, a conversa é com ${v.pessoas[op.pessoa].nome}.` : 'Sem preferência: o jogo volta a propor o amigo em quem você mais confia.'; }
  if (op.acao === 'encerrar') {
    const nome = v.pessoas[op.pessoa].nome;
    fecharConta59(v, op.pessoa, op.tipo);
    if (op.tipo === 'faculdade') { const p = v.pessoas[op.pessoa]; p.estudo = undefined; }
    return `${ROTULO_DA_CONTA59[op.tipo](nome)}: encerrada. Sai do orçamento a partir deste mês.`;
  }
  if (op.acao === 'gerente') {
    const n = negocioAberto(v)!, p = v.pessoas[op.pessoa], salario = salarioDoGerente59(v);
    const funcao = flex(p.genero, 'gerente', 'gerente', 'gerente');
    (n.equipe ??= []).push({ pessoaId: p.id, tInicio: v.t, funcao, salario });
    (n as ComGerente).gerente59 = p.id;
    p.ocupacaoId = undefined; p.ocupacao = `gerente de ${n.nome}`; p.renda = Math.round(salario * 0.9); p.aperto = undefined;
    const vin = v.vinculos[p.id];
    if (vin) { if (!vin.convivio.includes('trabalho')) vin.convivio.push('trabalho'); vin.ambiente ??= ambienteDoNegocio(n); }
    escrever(v, { texto: `Pôs ${p.nome} para tocar o dia a dia de ${n.nome}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true, pessoas: [p.id] });
    const j = jeitoDoGerente59(p);
    return `${p.nome} assumiu a gerência, por ${fmt(salario)} ao mês na folha. Por ano: o seu estresse cai 4, e o movimento ${j > 0 ? `sobe ${j}` : j < 0 ? `cai ${-j}` : 'não muda'} pelo jeito de ${p.nome}.`;
  }
  const e = empresario54De(v)!, custo = custoDoAporte59(v), a = anoDe(v.t);
  pagar(v, custo);
  lancar(v, `Capital próprio na agência (${e.agencia})`, 'escolha', -custo);
  x.aporte = a;
  e.rep = clamp(e.rep + 10);
  const r = rngDe(v.id, 'aporte59', a);
  const cabem = Math.max(0, Math.min(2, limiteDaCarteira54(e) - ativos54(e).length));
  const novos = Array.from({ length: cabem }, () => { const n = novoAtleta(v, e, r, { idade: [22, 27], forca: [58, 74] }); e.carteira.push(n); return n.nome; });
  e.livro.push({ ano: a, texto: `Você pôs ${fmt(custo)} do seu bolso na agência.${novos.length ? ` Vieram ${novos.join(' e ')}.` : ''}` });
  return `${fmt(custo)} postos na agência: o nome no mercado subiu 10${novos.length ? `, e ${novos.join(' e ')} ${novos.length > 1 ? 'assinaram' : 'assinou'} com você` : ' (a carteira está cheia: não coube atleta novo)'}.`;
}
registrarExtra38(['familia59'], dispFamilia59 as never, fazerFamilia59 as never);

/* ------------------------------------------------------------------ a virada */

registrarGanchoDoAno39((v, r) => {
  const x = v.familia59;
  // As contas que venceram: a faculdade termina em formatura e em carreira nova.
  for (const k of x?.contas ?? []) {
    const p = v.pessoas[k.pessoa];
    if (!p?.vivo || v.t < k.ate || k.tipo !== 'faculdade' || !k.curso) continue;
    p.estudo = undefined; p.formacao = k.curso;
    if (p.vida) p.vida.escolaridade = 'superior';
    const oc = v.fatos[`par58_parou_${p.id}`] === undefined ? empregarNaFormacao59(p, k.curso) : undefined;
    escrever(v, { texto: `${p.nome} se formou em ${k.curso}, com a faculdade paga pela casa${oc && p.ocupacaoId === oc.id ? `, e começou como ${p.ocupacao}` : ''}.`, relevancia: 'marco', tema: 'familia', tom: 'bom', pessoas: [p.id] });
  }
  if (x?.contas) x.contas = x.contas.filter(k => v.t < k.ate && v.pessoas[k.pessoa]?.vivo);
  // O que o filho devolve.
  for (const d of x?.devolve ?? []) {
    const p = v.pessoas[d.pessoa];
    if (!p?.vivo || v.t >= d.ate) continue;
    v.financas.conta += d.ano;
    lancar(v, `Devolução de ${p.nome} (o empréstimo do começo)`, 'familia', d.ano);
  }
  if (x?.devolve) x.devolve = x.devolve.filter(d => v.t < d.ate && v.pessoas[d.pessoa]?.vivo);
  // O gerente da família: um ano de casa.
  const g = gerenteDaFamilia59(v), n = negocioAberto(v);
  if (g && n) {
    n.clientela = clamp(n.clientela + jeitoDoGerente59(g));
    v.mente.estresse = clamp(v.mente.estresse - 4);
    const vin = v.vinculos[g.id];
    if (vin && r.chance(jeitoDoGerente59(g) < 0 ? 0.3 : 0.15)) {
      vin.tensao = clamp(vin.tensao + 8);
      escrever(v, { texto: `${g.nome} e você discordaram sobre ${r.pick(['um desconto dado a um cliente antigo', 'a contratação de um conhecido', 'o horário de fechar', 'um fornecedor trocado sem aviso'])} em ${n.nome}. Família e firma na mesma mesa.`, relevancia: 'cotidiano', tema: 'trabalho', pessoas: [g.id] });
    }
  }
});

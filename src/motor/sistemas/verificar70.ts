/**
 * VIDA 70 · O VERIFICADOR: conferências reutilizáveis sobre o estado de uma vida (a lista antes de morrer e as Vidas
 * Desafio). Folha: só lê; nunca escreve, nunca sorteia. Cada função responde pelo que aconteceu de verdade.
 */
import type { Dominio, Parentesco, Pessoa, Vida, Vinculo } from '../tipos';
import { idade, idadePessoa, parceiro, seusFilhos71, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { paisDaVida, paisNatal } from '../mundo/vida';
import { patrimonio } from './dinheiro';

/* ---- casa e dinheiro */
export const casaPropria70 = (v: Vida): boolean => v.moradia.tipo === 'propria';
/** Mora no que é seu e não deve nada por ele. */
export const casaQuitada70 = (v: Vida): boolean => casaPropria70(v) && !v.financas.dividas.some(d => d.tipo === 'financiamento_imovel');
export const imoveis70 = (v: Vida): number => v.financas.bens.filter(b => b.tipo === 'imovel').length;
export const totalDaDivida70 = (v: Vida): number => v.financas.dividas.reduce((s, d) => s + Math.max(0, d.saldo), 0);
export const dividasZeradas70 = (v: Vida): boolean => totalDaDivida70(v) < 1 && v.financas.conta >= 0;
export const patrimonio70 = (v: Vida): number => patrimonio(v);
export const temNegocio70 = (v: Vida): boolean => (!!v.caminhos.negocio && v.caminhos.negocio.estado !== 'fechado') || (v.financas.empresas ?? []).some(e => e.estado !== 'encerrada' && e.papel !== 'investidor');

/* ---- o mundo */
/** Os países (ISO) de fora em que a vida esteve: viagens e mudanças. */
export function paisesVisitados70(v: Vida): string[] {
  const s = new Set<string>([...Object.keys(v.viagens14?.paises ?? {}), ...(v.mundo?.migracoes ?? []).flatMap(m => [m.de, m.para]).map(x => (x.includes(':') ? x.slice(0, x.indexOf(':')).toUpperCase() : x.length === 2 ? x.toUpperCase() : 'BR')), paisDaVida(v)]);
  s.delete(paisNatal(v));
  return [...s];
}
export const viagens70 = (v: Vida): number => Math.max(v.viagens14?.n ?? 0, v.viagens14?.registro?.length ?? 0);
export const moraNaCidadeNatal70 = (v: Vida): boolean => v.moradia.municipioId === v.eu.municipioNatal;

/* ---- a lei */
/** O último ato contra a lei de que há registro (o instante), ou nada. */
export function ultimoCrime70(v: Vida): number | undefined {
  const ts = [...(v.justica?.antecedentes ?? []).filter(a => a.desfecho !== 'absolvicao').map(a => a.t), ...(v.crime40?.ficha ?? []).map(x => x.t), ...(v.justica?.prisao ? [v.t] : []), ...(v.justica?.foragido ? [v.t] : []), ...(v.justica?.processo ? [v.justica.processo.tInicio] : [])];
  return ts.length ? Math.max(...ts) : undefined;
}
/** Há quantos anos sem crime. Quem nunca teve conta desde os 12 anos. */
export const anosSemCrime70 = (v: Vida): number => Math.max(0, Math.floor((v.t - (ultimoCrime70(v) ?? v.eu.tNasc + 144)) / 12));
export const nomeLimpo70 = (v: Vida): boolean => !v.financas.negativado && !v.justica?.processo && !v.justica?.prisao && !v.justica?.foragido;

/* ---- a obra e o nome */
export const titulosEsportivos70 = (v: Vida): number => (v.caminhos.palmares ?? []).filter(c => c.tipo === 'titulo').length;
export const tituloEsportivo70 = (v: Vida): boolean => titulosEsportivos70(v) > 0;
/** VIDA 71: as obras de agora e as dos ofícios de antes (quem trocava de trabalho perdia os livros e os prêmios desta conta). */
const feitosDaObra71 = (v: Vida, perfil?: string) => [...(v.passado55?.obras ?? []), ...(v.obra53 ? [v.obra53] : [])].filter(o => !perfil || o.perfil === perfil).flatMap(o => o.feitos);
export const premios70 = (v: Vida): number => (v.caminhos.palmares ?? []).filter(c => c.tipo === 'premio').length + (v.caminhos.obras ?? []).filter(o => o.premio?.venceu).length + feitosDaObra71(v).filter(f => !!f.premio).length;
export const livrosPublicados70 = (v: Vida): number => (v.livro70?.livros ?? []).filter(l => l.situacao === 'publicado').length + feitosDaObra71(v, 'escrita').filter(f => f.tipo !== 'memorias').length + (v.caminhos.obras ?? []).filter(o => o.linguagem === 'escrita').length;
export const notoriedade70 = (v: Vida): number => Math.round(v.notoriedade?.valor ?? 0);
export const eleito70 = (v: Vida): boolean => (v.caminhos.politica?.historico ?? []).some(h => h.resultado === 'eleito');

/* ---- estudo e trabalho */
export const temDiploma70 = (v: Vida, nivel?: string): boolean => v.educacao.concluidos.some(c => (nivel ? c.nivel === nivel : c.nivel !== 'livre'));
export const cursosConcluidos70 = (v: Vida): number => v.educacao.concluidos.length;
/** A habilidade de agora numa frente, 0..100. */
export const habilidade70 = (v: Vida, d: Dominio): number => Math.round(v.caminhos.frentes[d]?.habilidade ?? 0);
export const mesesDePratica70 = (v: Vida, d: Dominio): number => Math.round(v.caminhos.frentes[d]?.meses ?? 0);
export const rotinasDeVida70 = (v: Vida): string[] => v.rotinas.map(r => r.id);
export const aposentado70 = (v: Vida): boolean => !!v.trabalho.aposentadoria;
/** Os anos no emprego mais longo. */
export const anosNoMesmoEmprego70 = (v: Vida): number => Math.max(0, ...v.trabalho.historico.map(e => Math.floor(((e.tFim ?? v.t) - e.tInicio) / 12)), v.trabalho.atual ? Math.floor((v.t - v.trabalho.atual.tInicio) / 12) : 0);

/* ---- gente */
export const parentesVivos70 = (v: Vida, ...tipos: Parentesco[]): { p: Pessoa; vin: Vinculo }[] => vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && !!x.vin.parentesco && tipos.includes(x.vin.parentesco));
export const nFilhos70 = (v: Vida): number => seusFilhos71(v).filter(p => !!p.nome).length;
export const nNetos70 = (v: Vida): number => parentesVivos70(v, 'neto').length;
export const casado70 = (v: Vida): boolean => parceiro(v)?.vin.romance?.estagio === 'casamento';
export const anosDeCasamento70 = (v: Vida): number => { const r = parceiro(v)?.vin.romance; return r?.estagio === 'casamento' ? Math.floor((v.t - r.tEstagio) / 12) : 0; };
export const amigosProximos70 = (v: Vida): number => vinculosVivos(v).filter(x => !x.vin.parentesco && x.vin.estagio === 'amigo_proximo').length;
/** Vocês estão brigados: ruptura, conflito aberto ou muita tensão. */
export const brigados70 = (v: Vida, id: string): boolean => { const x = v.vinculos[id]; return !!x && (!!x.ruptura || !!x.conflito || x.tensao >= 55); };
/** As pazes: a pessoa está viva, sem ruptura nem conflito, com a tensão baixa. */
export const emPaz70 = (v: Vida, id: string): boolean => { const x = v.vinculos[id]; return !!v.pessoas[id]?.vivo && !!x && !x.ruptura && !x.conflito && x.tensao < 35 && x.proximidade >= 35; };
export const temBicho70 = (v: Vida): boolean => vinculosVivos(v).some(x => !!x.p.especie && x.p.pet?.tutor !== 'familia' && x.p.pet?.fugiu === undefined);
export const filhoMaisVelho70 = (v: Vida): Pessoa | undefined => seusFilhos71(v).filter(p => !!p.nome).sort((a, b) => a.tNasc - b.tNasc)[0];

/* ---- corpo e tempo */
export const idade70 = (v: Vida): number => idade(v);
export const ano70 = (v: Vida): number => anoDe(v.t);
export const saude70 = (v: Vida): number => Math.round(v.corpo.saude);
export const semVicio70 = (v: Vida): boolean => !v.corpo.habitos.fuma && v.corpo.habitos.bebe !== 'muito';
/** Doença grave com nome: a que muda os planos. */
export const doencaGrave70 = (v: Vida): boolean => v.corpo.condicoes.some(c => c.diagnosticada !== false && c.gravidade >= 3 && !c.lesao);
export const idadeDe70 = (v: Vida, id: string): number | undefined => (v.pessoas[id] ? idadePessoa(v, v.pessoas[id]) : undefined);

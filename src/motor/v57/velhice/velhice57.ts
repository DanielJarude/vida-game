/**
 * VIDA 57 · fase 14 · A VELHICE JOGÁVEL. Modelo: Travessia (a que já existe, um momento por ano) com Campo (a rotina).
 *
 * A travessia da velhice (versões 44, 47 e 53) fica como está. Aqui entra o que faltava entre um momento e outro:
 *
 *   a rotina          com o que os dias se enchem: neto, bico, viagem, igreja, clube, horta, estudo, voluntariado.
 *                     Até duas ocupações por vez; cada uma diz antes o que mexe em saúde, humor, dinheiro e relações.
 *                     A cada quatro anos a rotina pede revisão (manter também é resposta).
 *   o neto com nome   um neto escolhido: a tarde na sua casa, o primeiro dia de escola, os quinze anos, a formatura.
 *   o dinheiro        de onde vem (aposentadoria, aluguel, bico, filho) numa linha só; o filho próximo ajuda quando
 *                     o mês não fecha e não há reserva.
 *   os sinais         um ou dois, antes do fim, sem data: o médico que pede para pôr as coisas em ordem.
 *
 * O testamento e os filhos adultos estão em `v57/familia/familia57`. Estado: `v.velhice57` (opcional).
 */
import type { Pessoa, Vida } from '../../tipos';
import { clamp } from '../../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro, vinculosVivos } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { lancar } from '../../sistemas/extrato';
import { orcamento } from '../../sistemas/dinheiro';
import { liquidezImediata } from '../../sistemas/investimentos';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import type { OpVelhice57 } from '../ops57';

export type Ocupacao57 = 'neto' | 'bico' | 'viagem' | 'igreja' | 'clube' | 'horta' | 'estudo' | 'voluntariado';
export interface Velhice57 {
  rotina: Ocupacao57[];
  /** O ano em que a rotina foi escolhida ou confirmada pela última vez. */
  desde?: number;
  /** Quantos anos de cada ocupação (para a história e para a tela final). */
  anos?: Partial<Record<Ocupacao57, number>>;
  /** O neto com nome. */
  neto?: string;
  marcos?: string[];
  /** Os anos em que vieram os sinais (no máximo dois). */
  sinais?: number[];
  /** O ano em que um filho mandou dinheiro pela última vez, e quanto. */
  ajuda?: { ano: number; filho: string; valor: number };
}

const st = (v: Vida): Velhice57 => (v.velhice57 ??= { rotina: [] });

export interface Rotina57 { id: Ocupacao57; nome: string; oQue: string; efeito: string; custo: number; renda: number; saude: number; forma: number; humor: number; estresse: number }
export const ROTINAS57: Rotina57[] = [
  { id: 'neto', nome: 'Ficar com o neto', oQue: 'Três tardes por semana, a casa cheia.', efeito: 'Proximidade +6 com o neto e +3 com o pai ou a mãe dele; humor +3; estresse +1.', custo: 0, renda: 0, saude: 0, forma: 0, humor: 3, estresse: 1 },
  { id: 'bico', nome: 'Um bico', oQue: 'Um trabalho de meio período, do que você sabe fazer.', get efeito() { return `${dinheiro(9600)} por ano; humor +1; estresse +3; a partir dos 75, saúde −1.`; }, custo: 0, renda: 9600, saude: 0, forma: 0, humor: 1, estresse: 3 },
  { id: 'viagem', nome: 'Viajar', oQue: 'Uma viagem por ano, na baixa temporada.', get efeito() { return `${dinheiro(6000)} por ano; humor +5; estresse −2; com par, proximidade +3.`; }, custo: 6000, renda: 0, saude: 0, forma: 0, humor: 5, estresse: -2 },
  { id: 'igreja', nome: 'A igreja', oQue: 'O culto ou a missa, o grupo, a quermesse.', efeito: 'Humor +2; estresse −3; gente conhecida toda semana.', custo: 0, renda: 0, saude: 0, forma: 0, humor: 2, estresse: -3 },
  { id: 'clube', nome: 'O clube', oQue: 'A hidroginástica, o baralho, o baile.', get efeito() { return `${dinheiro(1800)} por ano; forma +3; saúde +1; humor +2.`; }, custo: 1800, renda: 0, saude: 1, forma: 3, humor: 2, estresse: 0 },
  { id: 'horta', nome: 'A horta', oQue: 'O canteiro no quintal, a terra debaixo da unha.', efeito: 'Forma +2; saúde +1; estresse −3.', custo: 0, renda: 0, saude: 1, forma: 2, humor: 0, estresse: -3 },
  { id: 'estudo', nome: 'Voltar a estudar', oQue: 'Um curso por ano: idioma, história, informática.', get efeito() { return `${dinheiro(2400)} por ano; humor +3; estresse +1.`; }, custo: 2400, renda: 0, saude: 0, forma: 0, humor: 3, estresse: 1 },
  { id: 'voluntariado', nome: 'O voluntariado', oQue: 'Duas manhãs por semana onde precisam de gente.', efeito: 'Humor +4; estresse +1; a cidade passa a conhecer você.', custo: 0, renda: 0, saude: 0, forma: 0, humor: 4, estresse: 1 }
];
export const rotinaDe57 = (id: Ocupacao57) => ROTINAS57.find(r => r.id === id)!;

const netosDe = (v: Vida): Pessoa[] => vinculosVivos(v).filter(x => x.vin.parentesco === 'neto').map(x => x.p).sort((a, b) => (v.vinculos[b.id].proximidade - v.vinculos[a.id].proximidade) || a.tNasc - b.tNasc);
/** A rotina é de quem tem 60 anos ou mais e já não trabalha em tempo integral. */
export const temRotina57 = (v: Vida): boolean => idade(v) >= 60 && !v.morte && (!!v.trabalho.aposentadoria || !v.trabalho.atual);
/** Quantas ocupações cabem: duas; com a saúde abaixo de 25, uma só. */
export const vagasDaRotina57 = (v: Vida): number => (v.corpo.saude < 25 ? 1 : 2);
/** A rotina pede resposta: quando está vazia, ou a cada quatro anos. */
export function rotinaPedeResposta57(v: Vida): boolean {
  if (!temRotina57(v)) return false;
  const x = v.velhice57;
  return !x?.rotina.length || x.desde === undefined || anoDe(v.t) - x.desde >= 4;
}
/** O neto com nome: o escolhido, ou o mais próximo. */
export function netoDaVez57(v: Vida): Pessoa | undefined {
  const n = v.velhice57?.neto ? v.pessoas[v.velhice57.neto] : undefined;
  return n?.vivo ? n : netosDe(v)[0];
}

export function podeOcupacao57(v: Vida, id: Ocupacao57): Veredito {
  const r = rotinaDe57(id);
  if (id === 'neto' && !netosDe(v).some(n => idadePessoa(v, n) < 16)) return bloqueio('requisito', 'Não há neto com menos de 16 anos para ficar com você.');
  if ((id === 'bico' || id === 'viagem') && v.corpo.saude < 25) return bloqueio('requisito', `Pede saúde de 25 ou mais, e a sua está em ${Math.round(v.corpo.saude)}.`);
  if (r.custo > 0 && v.financas.conta < r.custo) return bloqueio('requisito', `Custa ${dinheiro(r.custo)} por ano, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
  return PERMITIDO;
}

export function dispVelhice57(v: Vida, op: OpVelhice57): Veredito {
  if (!temRotina57(v)) return bloqueio('requisito', idade(v) < 60 ? 'A rotina do aposentado começa aos 60 anos.' : 'Com trabalho em tempo integral, os dias já estão cheios.');
  if (op.acao === 'manter') return v.velhice57?.rotina.length ? PERMITIDO : bloqueio('impossivel', 'Ainda não há rotina para manter.');
  if (op.acao === 'neto') { const n = v.pessoas[op.pessoaId]; return n?.vivo && v.vinculos[n.id]?.parentesco === 'neto' ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não é um neto seu.'); }
  const r = ROTINAS57.find(q => q.id === op.id);
  if (!r) return bloqueio('impossivel', 'Essa ocupação não existe.');
  const tem = v.velhice57?.rotina.includes(op.id) ?? false;
  if (!op.liga) return tem ? PERMITIDO : bloqueio('impossivel', 'Isso não está na sua rotina.');
  if (tem) return bloqueio('impossivel', 'Isso já está na sua rotina.');
  if ((v.velhice57?.rotina.length ?? 0) >= vagasDaRotina57(v)) return bloqueio('requisito', vagasDaRotina57(v) === 1 ? `Com a saúde em ${Math.round(v.corpo.saude)}, cabe uma ocupação só: tire a outra antes.` : 'Cabem duas ocupações: tire uma antes.');
  return podeOcupacao57(v, op.id);
}

export function fazerVelhice57(v: Vida, op: OpVelhice57): string {
  const x = st(v);
  const ano = anoDe(v.t);
  if (op.acao === 'manter') { x.desde = ano; return `A rotina segue: ${x.rotina.map(id => rotinaDe57(id).nome.toLowerCase()).join(' e ')}.`; }
  if (op.acao === 'neto') { x.neto = op.pessoaId; return `${v.pessoas[op.pessoaId].nome} é quem você mais acompanha.`; }
  const r = rotinaDe57(op.id);
  if (!op.liga) { x.rotina = x.rotina.filter(q => q !== op.id); x.desde = ano; return `${r.nome}: saiu da rotina.`; }
  x.rotina.push(op.id); x.desde = ano;
  if (op.id === 'neto' && !x.neto) x.neto = netosDe(v).find(n => idadePessoa(v, n) < 16)?.id;
  escrever(v, { texto: `Aos ${idade(v)} anos, pôs na rotina: ${r.nome.toLowerCase()}.`, relevancia: 'biografia', tema: 'lazer', escolha: true, chave: `velhice57:${op.id}:${ano}` });
  return `${r.nome} entrou na rotina. ${r.efeito}`;
}

/* ------------------------------------------------------------------ o dinheiro da velhice */

export interface DinheiroDaVelhice57 { fontes: { nome: string; mes: number }[]; despesa: number; sobra: number; reservaMeses: number; frase: string }
/** De onde vem o dinheiro de quem envelheceu, por mês, numa conta só (a de `orcamento`), mais o bico e o filho. */
export function dinheiroDaVelhice57(v: Vida): DinheiroDaVelhice57 {
  const o = orcamento(v);
  const fontes = o.entradas.filter(e => e.valor > 0).map(e => ({ nome: e.rotulo, mes: Math.round(e.valor) }));
  if (v.velhice57?.rotina.includes('bico')) fontes.push({ nome: 'O bico', mes: Math.round(rotinaDe57('bico').renda / 12) });
  const a = v.velhice57?.ajuda;
  if (a && anoDe(v.t) - a.ano <= 1 && v.pessoas[a.filho]) fontes.push({ nome: `Ajuda de ${v.pessoas[a.filho].nome}`, mes: Math.round(a.valor / 12) });
  const entra = fontes.reduce((s, f) => s + f.mes, 0);
  const sobra = entra - o.despesa;
  const reservaMeses = Math.round(liquidezImediata(v) / Math.max(1, o.despesa));
  const frase = !fontes.length ? `Não entra renda nenhuma: você vive do guardado, que paga ${reservaMeses >= 24 ? `uns ${Math.floor(reservaMeses / 12)} anos` : `${reservaMeses} meses`} de despesa.`
    : sobra >= 0 ? `Entra ${dinheiro(entra)} por mês e sai ${dinheiro(o.despesa)}: o mês fecha.`
      : `Entra ${dinheiro(entra)} por mês e sai ${dinheiro(o.despesa)}: faltam ${dinheiro(-sobra)} por mês, e o guardado cobre ${reservaMeses >= 24 ? `uns ${Math.floor(reservaMeses / 12)} anos` : `${reservaMeses} meses`}.`;
  return { fontes, despesa: Math.round(o.despesa), sobra: Math.round(sobra), reservaMeses, frase };
}

/* ------------------------------------------------------------------ os sinais */

export const SINAIS57 = [
  'O médico olhou os exames por mais tempo do que de costume e disse, com cuidado, que era bom pôr as coisas em ordem.',
  'Você passou a cansar no meio da escada. O corpo avisou que o tempo ficou curto, sem dizer quanto.'
];
export const sinaisDoFim57 = (v: Vida): { ano: number; texto: string }[] => (v.velhice57?.sinais ?? []).map((ano, k) => ({ ano, texto: SINAIS57[k] ?? SINAIS57[1] }));

/* ------------------------------------------------------------------ o neto com nome */

const MARCOS_DO_NETO: { idade: number; id: string; texto: (n: Pessoa) => string }[] = [
  { idade: 6, id: 'escola', texto: n => `O primeiro dia de escola de ${n.nome}: foi você quem levou até o portão.` },
  { idade: 11, id: 'segredo', texto: n => `${n.nome} contou a você, antes de contar em casa, o que queria ser quando crescesse.` },
  { idade: 15, id: 'quinze', texto: n => `Os quinze anos de ${n.nome}. Na hora da foto, chamou você para o lado.` },
  { idade: 18, id: 'formatura', texto: n => `A formatura de ${n.nome} no colégio. Você estava na terceira fila, de roupa nova.` },
  { idade: 23, id: 'adulto', texto: n => `${n.nome} recebeu o primeiro salário e levou você para almoçar. Não deixou você pagar.` }
];

/* ------------------------------------------------------------------ o ano */

export function viradaDaVelhice57(v: Vida): void {
  const i = idade(v);
  if (i < 60) return;
  const ano = anoDe(v.t);
  // Os sinais: aos 70 ou mais, quando a saúde cai abaixo de 35 e depois abaixo de 20. No máximo dois, sem data.
  if (i >= 70) {
    const x = st(v);
    const n = x.sinais?.length ?? 0;
    if ((n === 0 && v.corpo.saude < 35) || (n === 1 && v.corpo.saude < 20 && ano - x.sinais![0] >= 1)) {
      (x.sinais ??= []).push(ano);
      escrever(v, { texto: SINAIS57[n], relevancia: 'marco', tema: 'saude', tom: 'ruim', chave: `velhice57:sinal:${n}` });
    }
  }
  // O neto com nome: os marcos chegam pela idade dele, para quem é próximo ou fica com ele.
  const neto = netoDaVez57(v);
  if (neto && v.vinculos[neto.id]) {
    const x = st(v);
    const vin = v.vinculos[neto.id];
    const perto = x.rotina.includes('neto') || vin.proximidade >= 55;
    const m = MARCOS_DO_NETO.find(q => q.idade === idadePessoa(v, neto));
    const chave = m ? `${neto.id}:${m.id}` : '';
    if (m && perto && !x.marcos?.includes(chave)) {
      (x.marcos ??= []).push(chave);
      if (!x.neto) x.neto = neto.id;
      vin.proximidade = clamp(vin.proximidade + 4);
      lembrarCom(v, neto.id, m.texto(neto), 'apoio', 2);
      escrever(v, { texto: m.texto(neto), relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [neto.id], chave: `velhice57:neto:${chave}` });
    }
  }
  if (!temRotina57(v)) return;
  const x = st(v);
  // A rotina do ano.
  for (const id of [...x.rotina]) {
    const r = rotinaDe57(id);
    if (podeOcupacao57(v, id).grau !== 'permitido') {
      x.rotina = x.rotina.filter(q => q !== id);
      escrever(v, { texto: id === 'neto' ? 'O neto cresceu: as tardes na sua casa acabaram.' : r.custo > v.financas.conta ? `${r.nome}: o dinheiro não deu, e saiu da rotina.` : `${r.nome}: o corpo não deixou mais, e saiu da rotina.`, relevancia: 'cotidiano', tema: 'lazer' });
      continue;
    }
    (x.anos ??= {})[id] = (x.anos[id] ?? 0) + 1;
    if (r.custo) { v.financas.conta -= r.custo; lancar(v, r.nome, 'despesa', -r.custo); }
    if (r.renda) { v.financas.conta += r.renda; lancar(v, r.nome, 'renda', r.renda); }
    v.corpo.saude = clamp(v.corpo.saude + r.saude - (id === 'bico' && i >= 75 ? 1 : 0));
    v.corpo.forma = clamp(v.corpo.forma + r.forma);
    v.mente.felicidade = clamp(v.mente.felicidade + r.humor);
    v.mente.estresse = clamp(v.mente.estresse + r.estresse);
    if (id === 'neto') {
      const n = netoDaVez57(v);
      if (n && v.vinculos[n.id]) { v.vinculos[n.id].proximidade = clamp(v.vinculos[n.id].proximidade + 6); v.vinculos[n.id].tUltimoContato = v.t; for (const g of n.genitores ?? []) if (v.vinculos[g]) v.vinculos[g].proximidade = clamp(v.vinculos[g].proximidade + 3); }
    }
    if (id === 'viagem') { const par = parceiro(v); if (par) par.vin.proximidade = clamp(par.vin.proximidade + 3); }
  }
  // O filho que ajuda: o mês não fecha, a reserva é de menos de três meses, e há filho próximo com renda.
  const o = orcamento(v);
  if (o.sobra < 0 && liquidezImediata(v) < o.despesa * 3 && (!x.ajuda || ano - x.ajuda.ano >= 1)) {
    const f = vinculosVivos(v).filter(q => q.vin.parentesco === 'filho' && idadePessoa(v, q.p) >= 25 && q.vin.proximidade >= 55 && !q.vin.ruptura && q.p.renda >= 3000 && !(v.familia57?.memoria?.[q.p.id]?.negados.length)).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0];
    if (f) {
      const valor = Math.round(Math.min(-o.sobra * 12, f.p.renda * 12 * 0.08) / 100) * 100;
      if (valor >= 600) {
        v.financas.conta += valor; lancar(v, `Ajuda de ${f.p.nome}`, 'familia', valor);
        x.ajuda = { ano, filho: f.p.id, valor };
        escrever(v, { texto: `${f.p.nome} passou a mandar ${dinheiro(Math.round(valor / 12))} por mês, sem você pedir.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [f.p.id], chave: `velhice57:ajuda:${f.p.id}` });
      }
    }
  }
}

registrarExtra38(['velhice57'], dispVelhice57 as never, fazerVelhice57 as never);
registrarGanchoDoAno39(v => viradaDaVelhice57(v));

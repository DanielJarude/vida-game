/**
 * VIDA 71 · ONDE CADA FILHO DORME E QUANTO ISSO CUSTA. O único lugar da conta da pensão: o orçamento
 * (`sistemas/dinheiro`), a tela das duas casas e a conversa com o juiz leem daqui.
 *
 * Folha: só lê a vida, não importa `v71/`. Sem arco aberto (vida salva antes, ou ninguém separado), a conta é a de
 * sempre: quem mora com você custa inteiro, quem mora do outro lado recebe a pensão inteira.
 */
import type { Pessoa, Vida } from '../tipos';
import type { Arco71 } from '../v71/casasTipos71';
import { idadePessoa } from '../nucleo';
import { SALARIO_MINIMO } from './renda';

const naCasa = (v: Vida, id: string) => !!v.vinculos[id]?.convivio.includes('casa');
export const arcoDoFilho71 = (v: Vida, id: string): Arco71 | undefined => v.casas71?.arcos.find(a => a.semana[id] !== undefined);

/** Os dias do ano em cada casa quando a distância não deixa dividir a semana. */
export const FERIAS71 = { nada: 0, julho: 15, metade: 45, inteiras: 75 } as const;
export const FDS71 = { nada: 0, mes: 2, quinze: 4, todo: 8 } as const;
export type Visita71 = keyof typeof FERIAS71 | keyof typeof FDS71;
const parteDaVisita = (x: Visita71): number => (x in FERIAS71 ? FERIAS71[x as keyof typeof FERIAS71] / 365 : FDS71[x as keyof typeof FDS71] / 30);

/**
 * As noites por semana com você (0 a 7). A semana combinada vale enquanto diz a mesma coisa que a vida: quem tem quatro
 * noites ou mais com você mora com você. Se outra parte do jogo mudou a casa da criança, vale a casa.
 */
export function noitesComVoce71(v: Vida, id: string): number {
  const casa = naCasa(v, id), a = arcoDoFilho71(v, id);
  if (!a || a.suspensa) return casa ? 7 : 0;
  const visita = a.visita?.[id];
  if (visita !== undefined) { const fora = Math.round(parteDaVisita(visita) * 70) / 10; return casa ? 7 - fora : fora; }
  const n = [...a.semana[id]].filter(x => x === 'c').length;
  return (n >= 4) === casa ? n : casa ? 7 : 0;
}
/** Quanto do custo da criança cai na sua casa (comida, roupa, remédio): 1 é tudo. */
export const fracao71 = (v: Vida, id: string): number => (arcoDoFilho71(v, id) ? Math.round(noitesComVoce71(v, id) / 7 * 100) / 100 : naCasa(v, id) ? 1 : 0);

/** O outro lado: com quem é o combinado; senão, quem a criança conhece como o outro genitor. */
export function outroLado71(v: Vida, f: Pessoa): Pessoa | undefined {
  const id = arcoDoFilho71(v, f.id)?.ex ?? f.reconhecidoPor ?? f.genitores?.find(g => g !== 'eu');
  return id ? v.pessoas[id] : undefined;
}
/** Com a semana quase no meio (três ou quatro noites em cada casa), os dois já gastam todo dia: a pensão é menor. */
const peso = (v: Vida, id: string) => {
  const a = arcoDoFilho71(v, id);
  if (!a) return 1;
  const n = noitesComVoce71(v, id);
  return (n >= 3 && n <= 4 ? 0.6 : 1) * (a.dinheiro === 'dividido' ? 0.35 : 1);
};

export interface Pensao71 { ex: string; valor: number; filhos: string[] }
export interface Pensoes71 { recebe: Pensao71[]; paga: number; /** Por filho que mora do outro lado. */ porFilho: { id: string; valor: number }[] }

/** `naEstrada`: em viagem longa vale o piso, porque a renda está parada. */
export function pensoes71(v: Vida, propria: number, naEstrada = false): Pensoes71 {
  const recebe: Pensao71[] = [], porFilho: Pensoes71['porFilho'] = [];
  for (const x of Object.values(v.vinculos)) {
    const f = v.pessoas[x.pessoaId];
    if (!f?.vivo || (x.parentesco !== 'filho' && x.parentesco !== 'enteado') || idadePessoa(v, f) >= 18) continue;
    const outro = outroLado71(v, f);
    if (naCasa(v, f.id)) {
      if (naEstrada || !outro?.vivo || naCasa(v, outro.id) || outro.renda <= 0) continue;
      const r = recebe.find(q => q.ex === outro.id);
      if (r) r.filhos.push(f.id); else recebe.push({ ex: outro.id, valor: 0, filhos: [f.id] });
    } else if (x.parentesco === 'filho' && !(arcoDoFilho71(v, f.id) && !outro?.vivo)) {
      porFilho.push({ id: f.id, valor: (naEstrada ? SALARIO_MINIMO * 0.3 : Math.max(SALARIO_MINIMO * 0.3, propria * 0.15)) * peso(v, f.id) });
    }
  }
  for (const r of recebe) {
    const p = v.pessoas[r.ex], n = r.filhos.length, medio = r.filhos.reduce((s, id) => s + peso(v, id), 0) / n;
    const atraso = arcoDoFilho71(v, r.filhos[0])?.atraso ?? 0;
    r.valor = Math.round(Math.max(SALARIO_MINIMO * 0.3 * n, p.renda * Math.min(0.3, 0.15 * n)) * medio * (1 - Math.min(12, atraso) / 12) / 10) * 10;
  }
  const soma = porFilho.reduce((s, x) => s + x.valor, 0), teto = naEstrada ? Infinity : propria * 0.45;
  if (soma > teto) for (const x of porFilho) x.valor *= teto / soma;
  return { recebe: recebe.filter(r => r.valor > 0), paga: Math.min(soma, teto), porFilho };
}

/** Com quem você tem filhos menores e não mora: quem está do outro lado (vivo, na sua vida, sem ser o par de hoje). */
export function outrosLados71(v: Vida): { ex: Pessoa; filhos: Pessoa[] }[] {
  const out: { ex: Pessoa; filhos: Pessoa[] }[] = [];
  for (const x of Object.values(v.vinculos)) {
    const f = v.pessoas[x.pessoaId];
    if (x.parentesco !== 'filho' || !f?.vivo || !f.nome || idadePessoa(v, f) >= 18) continue;
    const ex = outroLado71(v, f), vin = ex && v.vinculos[ex.id];
    if (!ex?.vivo || !vin || vin.convivio.includes('casa') || (vin.romance && vin.romance.estagio !== 'ex' && !vin.romance.secreto && !vin.romance.paralelo)) continue;
    const g = out.find(q => q.ex.id === ex.id);
    if (g) g.filhos.push(f); else out.push({ ex, filhos: [f] });
  }
  for (const g of out) g.filhos.sort((a, b) => a.tNasc - b.tNasc);
  return out;
}
/** Os filhos de quem mora com você, na sua casa ou de passagem. */
export const enteadosDaCasa71 = (v: Vida): Pessoa[] => Object.entries(v.casas71?.pares ?? {}).flatMap(([par, x]) => {
  const rom = v.vinculos[par]?.romance;
  return x.filhos.flatMap(f => { const p = f.id ? v.pessoas[f.id] : undefined; return p?.vivo && idadePessoa(v, p) < 18 && (v.vinculos[p.id]?.convivio.includes('casa') || (rom && rom.estagio !== 'ex' && v.pessoas[par]?.vivo)) ? [p] : []; });
});

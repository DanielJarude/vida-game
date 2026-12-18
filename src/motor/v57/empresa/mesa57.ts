/**
 * VIDA 57 · fase 5: a mesa do dono por porte e por ramo.
 *
 * Antes, os 13 assuntos do dono valiam para qualquer empresa: o microempreendedor e a montadora recebiam o mesmo gerente
 * de banco. Agora cada assunto diz para que faixa de porte serve (pequena, média, grande) e, quando for o caso, para
 * que ramo. Os antigos ficam com a faixa em que o texto faz sentido (`FAIXA_DOS_ANTIGOS`); os novos estão em
 * `casosPequena57`, `casosMedia57`, `casosGrande57` e `casosRamo57`.
 *
 * O dinheiro é sempre uma parte do faturamento do ano (a mesma régua da mesa de antes), para valer em qualquer época.
 * Todo efeito é dito na opção antes da escolha, com o risco quando há risco.
 *
 * Como `v53/mesa/mesa53b`, este arquivo acrescenta os assuntos a `MODELOS43` ao ser carregado (`extrasCarregar57`).
 */
import { lancar } from '../../sistemas/extrato';
import '../../v53/mesa/mesa53b';
import type { Rng } from '../../rng';
import { MODELOS43, VERBOS_MESA43, type Ctx, type Dados, type Modelo43, type Resposta43 } from '../../v43/mesa43';
import type { Alvo43 } from '../../v43/empresa/empresa43';
import { equipe57, faixa57, familia57, type Faixa57, type Familia57 } from './ramo57';
import type { Caso57, K57, Saida57 } from './caso57';
import { CASOS_PEQUENA57 } from './casosPequena57';
import { CASOS_MEDIA57 } from './casosMedia57';
import { CASOS_GRANDE57 } from './casosGrande57';
import { CASOS_RAMO57 } from './casosRamo57';
import { PEDIDO57 } from './pedidos57';

const { op, caixa, repEmp, movEmp } = VERBOS_MESA43;

const serve = (c: Ctx, k: Caso57, a: Alvo43): boolean =>
  k.faixa.includes(faixa57(c.v, a)) && (!k.fam || k.fam.includes(familia57(a))) && equipe57(a) >= (k.equipe ?? 0);
const naEpoca = (c: Ctx, k: Caso57): boolean => c.ano >= (k.desde ?? -9999) && c.ano <= (k.ate ?? 9999) && (!k.br || c.br);
const kDe = (c: Ctx, d: Dados): K57 => {
  const a = c.emps.find(x => x.chave === String(d.chave));
  return { nome: a?.nome ?? String(d.nome ?? 'a empresa'), ano: c.ano, br: c.br, faixa: (d.faixa as Faixa57) ?? (a ? faixa57(c.v, a) : 'p'), familia: (d.familia as Familia57) ?? (a ? familia57(a) : 'servico'), equipe: a ? equipe57(a) : 0 };
};

function aplicar(c: Ctx, d: Dados, s: Saida57): string {
  const [texto, ef] = s;
  if (ef.caixa) caixa(c, d, ef.caixa);
  if (ef.rep) repEmp(c, d, ef.rep);
  if (ef.mov) movEmp(c, d, ef.mov);
  if (ef.bolso) {
    // O bolso do dono, na mesma régua do caixa (o `caixa` devolve o valor; aqui ele vai para a conta e volta ao caixa).
    const n = caixa(c, d, ef.bolso);
    caixa(c, d, -ef.bolso);
    c.v.financas.conta += n;
    // VIDA 58 · fase 3: o que sai do caixa da empresa para o bolso do dono tem linha no extrato.
    lancar(c.v, 'Da empresa para o seu bolso', n >= 0 ? 'renda' : 'despesa', n);
  }
  return texto;
}

/** O assunto da mesa feito de um caso (a faixa e o ramo ficam gravados no assunto: o texto não muda se a empresa crescer no meio do ano). */
export function modeloDoCaso57(k: Caso57): Modelo43 {
  return {
    id: k.id, area: 'dono', peso: k.peso ?? 2,
    quando: c => naEpoca(c, k) && c.emps.some(a => serve(c, k, a)),
    dados: (c, r: Rng) => { const a = r.pick(c.emps.filter(x => serve(c, k, x))); return { chave: a.chave, nome: a.nome, faixa: faixa57(c.v, a), familia: familia57(a) }; },
    montar: (c, d) => ({
      titulo: k.t, texto: k.x(kDe(c, d)),
      opcoes: k.o.map((o): Resposta43 => op(o.id, o.r, o.e, (c2, d2, r) => aplicar(c2, d2, o.risco && r.chance(o.risco[0]) ? o.risco[1] : o.s)))
    })
  };
}

/**
 * Os assuntos de antes e a faixa em que cada um continua valendo. O texto deles fala de gerente de banco, de fiscal na
 * porta, de boleto: é a empresa pequena e a média. A grande tem os seus em `casosGrande57`.
 */
export const FAIXA_DOS_ANTIGOS57: Record<string, Faixa57[]> = {
  banco_credito: ['m'], acao_trabalhista: ['p', 'm'], cliente_famoso: ['p', 'm'], crise: ['m'], filho_entra: ['p', 'm'], franquia: ['m'],
  d53_fornecedor: ['m'], d53_concorrente: ['p', 'm'], d53_fiscal: ['p', 'm'], d53_socio: ['m'], d53_golpe: ['p', 'm'], d53_premio: ['p', 'm'], d53_funcionario: ['p', 'm']
};

export const CASOS57: Caso57[] = [...CASOS_PEQUENA57, ...CASOS_MEDIA57, ...CASOS_GRANDE57, ...CASOS_RAMO57];

/** Acrescenta os casos e põe a faixa nos antigos. Chamar duas vezes não repete nada. */
export function instalarMesa57(): void {
  for (const k of CASOS57) if (!MODELOS43.some(m => m.id === k.id)) MODELOS43.push(modeloDoCaso57(k));
  if (!MODELOS43.some(m => m.id === PEDIDO57.id)) MODELOS43.push(PEDIDO57);
  for (const m of MODELOS43) {
    const faixas = FAIXA_DOS_ANTIGOS57[m.id];
    if (!faixas || (m as { faixa57?: boolean }).faixa57) continue;
    (m as { faixa57?: boolean }).faixa57 = true;
    const quando = m.quando, dados = m.dados;
    const so = (c: Ctx): Ctx => ({ ...c, emps: c.emps.filter(a => faixas.includes(faixa57(c.v, a))) });
    m.quando = c => { const c2 = so(c); return c2.emps.length > 0 && quando(c2); };
    if (dados) m.dados = (c, r) => dados(so(c), r);
  }
}

instalarMesa57();

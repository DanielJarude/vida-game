/**
 * VIDA 74 · O ECOSSISTEMA DE CADA EMPRESA: o formato do conteúdo. Cada tipo é um arquivo em `dados/`, escrito em linhas
 * (`campo|campo`), carregado só quando a tela daquela empresa abre. Cada linha acontece UMA VEZ por empresa.
 *
 *   obras     lugar|objeto|id|precisa de|o que fazer|custo|resultado|efeitos
 *   ano       lugar → "título" e linhas: o que fazer|resultado|efeitos
 *   tarefas   o que pedir|resultado|efeitos            ({n}: a pessoa)
 *   personas  jeito|conversa|conversa|conversa|o que pede|botão|custo|efeitos|depois
 *   sit       id[>depois:anos][@ano mínimo]|título|texto|opção|efeitos|resultado|…   ("<id": só vem como continuação)
 *             {a} {b} {c}: gente da equipe
 *
 * Efeitos: cx (caixa), fama, mov (movimento), qual (qualidade), renda (todo ano), t (a equipe), eu (a pessoa), hab.
 * O resto (q s apelo sempre qf sf mesas perdaf perda) são nomes antigos do mesmo: somam no movimento ou na qualidade.
 * Só ACRESCENTE linhas ao fim de uma lista: o save guarda a posição das que já aconteceram.
 */
export interface Obra74 { lugar: string; obj: string; id: string; pre: string; r: string; c: number; res: string; ef: string }
export interface Linha74 { r: string; res: string; ef: string }
export interface Persona74 { jeito: string; fala: string[]; pede: string; botao: string; custo: number; ef: string; depois: string }
export interface Sit74 { id: string; cont?: string; em?: number; so?: boolean; min: number; tit: string; txt: string; ops: Linha74[] }
export interface Eco74 {
  tipo: string; lugares: [id: string, nome: string, cena: string][]; papeis: [string, string, string]; treino: string[];
  obras: Obra74[]; ano: Record<string, { nome: string; l: Linha74[] }>; tarefas: Linha74[]; personas: Persona74[]; papo: string[]; sit: Sit74[];
}
export interface Bruto74 {
  /** id|nome|cena (as peças do desenho: `ui/v74/desenho74`) */
  lugares: string; papeis: [string, string, string]; treino: string; obras: string; ano: Record<string, [string, string]>; tarefas: string; personas: string; papo: string; sit: string;
}
const linhas = (t: string) => t.trim().split('\n').map(x => x.split('|').map(y => y.trim())).filter(x => x[0]);
const l3 = (x: string[]): Linha74 => ({ r: x[0], res: x[1] ?? '', ef: x[2] ?? '' });

export function lerEco74(tipo: string, b: Bruto74): Eco74 {
  return {
    tipo, papeis: b.papeis, treino: b.treino.split('|').map(x => x.trim()),
    lugares: linhas(b.lugares).map(x => [x[0], x[1], x[2] ?? ''] as [string, string, string]),
    obras: linhas(b.obras).map(x => ({ lugar: x[0], obj: x[1], id: x[2], pre: x[3], r: x[4], c: Number(x[5]) || 0, res: x[6] ?? '', ef: x[7] ?? '' })),
    ano: Object.fromEntries(Object.entries(b.ano).map(([k, [nome, l]]) => [k, { nome, l: linhas(l).map(l3) }])),
    tarefas: linhas(b.tarefas).map(l3),
    personas: linhas(b.personas).map(x => ({ jeito: x[0], fala: x.slice(1, 4), pede: x[4], botao: x[5], custo: Number(x[6]) || 0, ef: x[7] ?? '', depois: x[8] ?? '' })),
    papo: linhas(b.papo).map(x => x[0]),
    sit: linhas(b.sit).map(x => {
      const m = /^(<?)([a-z0-9_]+)(?:>([a-z0-9_]+):(\d+))?(?:@(\d+))?$/.exec(x[0]);
      if (!m) throw new Error(`situação mal escrita em ${tipo}: ${x[0]}`);
      const ops: Linha74[] = [];
      for (let k = 3; k + 2 < x.length + 0.5; k += 3) ops.push({ r: x[k], ef: x[k + 1], res: x[k + 2] });
      return { id: m[2], ...(m[3] ? { cont: m[3], em: Number(m[4]) } : {}), ...(m[1] ? { so: true } : {}), min: Number(m[5] ?? 0), tit: x[1], txt: x[2], ops };
    })
  };
}

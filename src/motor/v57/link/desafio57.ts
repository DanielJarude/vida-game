/**
 * VIDA 57 · fase 18 · O DESAFIO DA SEMANA (a parte leve: não importa o motor).
 *
 * Todo mundo nasce igual naquela semana: a mesma pessoa, no mesmo lugar, no mesmo ano, na mesma família. A largada sai
 * só da data (a semana do calendário), então dois aparelhos chegam à mesma sem conversar com ninguém. O objetivo é um
 * só, e o resultado vai no link da vida. Sem servidor não há placar: compara quem troca o link.
 */

export type Objetivo57 = 'oitenta' | 'sem_divida' | 'milhao' | 'casa' | 'tres_filhos' | 'diploma' | 'ficha_limpa' | 'selecao';
export const OBJETIVOS57: { id: Objetivo57; texto: string }[] = [
  { id: 'oitenta', texto: 'Chegue aos 80 anos.' },
  { id: 'sem_divida', texto: 'Morra sem dívida e sem nome sujo.' },
  { id: 'milhao', texto: 'Deixe um milhão ou mais.' },
  { id: 'casa', texto: 'Morra com casa própria.' },
  { id: 'tres_filhos', texto: 'Tenha três filhos ou mais.' },
  { id: 'diploma', texto: 'Conclua um curso superior.' },
  { id: 'ficha_limpa', texto: 'Passe dos 60 sem nunca ser condenado.' },
  { id: 'selecao', texto: 'Seja convocado para a seleção.' }
];
export const textoDoObjetivo57 = (id: string): string => OBJETIVOS57.find(o => o.id === id)?.texto ?? 'Um objetivo de outra versão do jogo.';

export interface Desafio57 {
  semana: string; semente: number; municipioId: string; ano: number;
  classe: 'vulneravel' | 'trabalhadora' | 'media_baixa' | 'media';
  genero: 'feminino' | 'masculino'; nome: string; sobrenome: string; objetivo: Objetivo57;
}

/** As cidades do desafio (ids de `dados/lugares`; o teste confere cada um). */
export const CIDADES_DO_DESAFIO57 = ['sao-paulo-sp', 'salvador-ba', 'recife-pe', 'manaus-am', 'belem-pa', 'fortaleza-ce', 'belo-horizonte-mg', 'porto-alegre-rs', 'cuiaba-mt', 'campina-grande-pb', 'juazeiro-do-norte-ce', 'santarem-pa'];
const ANOS = [1940, 1955, 1968, 1980, 1992, 2004, 2016, 2026];
const CLASSES: Desafio57['classe'][] = ['vulneravel', 'trabalhadora', 'media_baixa', 'media'];
const NOMES_F = ['Maria', 'Ana', 'Teresa', 'Luzia', 'Helena', 'Rita', 'Joana', 'Clara'];
const NOMES_M = ['José', 'João', 'Antônio', 'Pedro', 'Francisco', 'Luís', 'Paulo', 'Miguel'];
const SOBRENOMES = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Lima', 'Ferreira', 'Almeida'];

/** A semana do calendário (ISO 8601: começa na segunda; a semana 1 é a da primeira quinta do ano), em tempo universal. */
export function semanaDe57(d: Date): string {
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dia = x.getUTCDay() || 7;
  x.setUTCDate(x.getUTCDate() + 4 - dia);
  const inicio = Date.UTC(x.getUTCFullYear(), 0, 1);
  const n = Math.ceil(((x.getTime() - inicio) / 86400000 + 1) / 7);
  return `${x.getUTCFullYear()}-S${String(n).padStart(2, '0')}`;
}

function hash(s: string): number { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/** O desafio de uma semana: o mesmo em qualquer aparelho. */
export function desafioDaSemana57(semana: string): Desafio57 {
  const h = (parte: string, n: number) => hash(`${semana}:${parte}`) % n;
  const genero = h('genero', 2) ? 'feminino' as const : 'masculino' as const;
  return {
    semana, semente: hash(`vida57:${semana}`) % 2147483647,
    municipioId: CIDADES_DO_DESAFIO57[h('cidade', CIDADES_DO_DESAFIO57.length)], ano: ANOS[h('ano', ANOS.length)], classe: CLASSES[h('classe', CLASSES.length)],
    genero, nome: (genero === 'feminino' ? NOMES_F : NOMES_M)[h('nome', 8)], sobrenome: SOBRENOMES[h('sobrenome', 8)],
    objetivo: OBJETIVOS57[h('objetivo', OBJETIVOS57.length)].id
  };
}

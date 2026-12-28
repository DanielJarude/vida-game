/**
 * VIDA 73 — a resposta que não se repete. O jogo escreve o desfecho de sempre; aqui ele ganha outra redação, na ordem de
 * um rodízio que a vida lembra (`ditas73`) e que começa num ponto diferente em cada vida. Não usa o sorteio da vida: o
 * que acontece, os números e as Vidas Desafio ficam iguais.
 */
import type { Pessoa, Vida } from '../tipos';
import { RESPOSTAS73 } from '../dados73/respostas73';
import { hashMisturado } from '../rng';
import { anoDe } from '../tempo';

interface Bloco { id: string; re: RegExp; frases: string[] }
let mapa: Map<string, Bloco[]> | undefined;
function blocos(botao: string): Bloco[] {
  if (!mapa) {
    mapa = new Map();
    let xs: Bloco[] = [], nome = '';
    for (const l of RESPOSTAS73.split('\n')) {
      const s = l.trim();
      if (!s) continue;
      if (s[0] === '@') { nome = s.slice(1); mapa.set(nome, (xs = [])); }
      else if (s[0] === '/' && s.endsWith('/')) xs.push({ id: `${nome}.${xs.length}`, re: new RegExp(s.slice(1, -1)), frases: [] });
      else xs[xs.length - 1].frases.push(s);
    }
  }
  return mapa.get(botao) ?? [];
}
/** Para o teste: todos os blocos, por botão. */
export const todosOsBlocos73 = (): Bloco[] => { blocos('acao'); return [...mapa!.values()].flat(); };

/** A frase que diz de um jeito de época o que ainda não existia fica fora do rodízio. */
const MODERNO = /televisão|currículo|carteirinha|tabela|terapia/i;

export function variar73(v: Vida, botao: string, texto: string, p?: Pessoa): string {
  const base = p ? texto.split(p.nome).join('{n}') : texto;
  for (const b of blocos(botao)) {
    const m = b.re.exec(base);
    if (!m) continue;
    const frases = anoDe(v.t) < 1970 ? b.frases.filter(f => !MODERNO.test(f)) : b.frases;
    const ditas = (v.ditas73 ??= {});
    const n = ditas[b.id] ?? 0;
    ditas[b.id] = n + 1;
    const total = frases.length + 1;
    const k = (Math.floor(hashMisturado(`${v.id}:${b.id}`) * total) + n) % total;
    if (k === 0) return texto;
    const fem = p?.genero === 'feminino', eu = v.eu.genero === 'feminino';
    const nova = frases[k - 1].replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, a, f) => (fem ? f : a)).replace(/<([^|>]*)\|([^>]*)>/g, (_, a, f) => (eu ? f : a)).replace(/\$(\d)/g, (_, d) => m[Number(d)] ?? '');
    const out = `${base.slice(0, m.index)}${nova}${base.slice(m.index + m[0].length)}`;
    return p ? out.split('{n}').join(p.nome) : out;
  }
  return texto;
}

/** Junta a abertura e o resto da frase com a pontuação certa ("olhou de lado e esperou", não "olhou de lado. e esperou"). */
export function juntar73(abre: string, corpo: string, feminino: boolean): string {
  if (!/^[a-zà-ú]/.test(corpo) || !abre.endsWith('.')) return `${abre} ${corpo}`;
  const a = abre.slice(0, -1);
  if (/^e /.test(corpo)) return `${a}${/[,"]/.test(abre) ? ',' : ''} ${corpo}`;
  if (/^(mas|com|sem|para|meio|anotando) /.test(corpo)) return `${a}, ${corpo}`;
  // O corpo com verbo e sem dono: ganha o sujeito.
  return `${abre} ${feminino ? 'Ela' : 'Ele'} ${corpo}`;
}

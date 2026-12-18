/**
 * VIDA 57 · O LIMIAR VISÍVEL EM TODO PORTÃO. Cada sistema dizia "o que falta" do seu jeito (uma frase, uma lista, um par
 * nome/falta, itens com ok) — e vários portões não diziam nada: a convocação da seleção, o edital, o convite para dirigir.
 *
 * Aqui há um formato só e um registro. Um PORTÃO é algo que se quer alcançar (um cargo, uma convocação, um edital) e
 * está em um de quatro estados:
 *
 *   aberto       já dá para entrar — a tela leva lá
 *   falta        há requisito por cumprir, dito com o que se tem e o que se pede (em número, quando é número)
 *   espera       os requisitos estão cumpridos; falta a data (dita)
 *   nao_existe   não existe neste país ou nesta época (com o motivo)
 *
 * A lista de quem tem portão fica em `registro57` (`portoes57(v)`): a tela, a busca (fase 3) e os testes leem de lá.
 * Só lê a vida. Nada novo no save. Folha: não importa sistema nenhum.
 */

export type Estado57 = 'aberto' | 'falta' | 'espera' | 'nao_existe';

export interface Falta57 {
  /** O que se pede, em palavras ("Nome no mercado"). */
  o: string;
  /** O que você tem hoje e o que se pede — número ou palavra. Sem os dois, `o` já diz tudo. */
  tem?: string | number;
  precisa?: string | number;
  /** Como se resolve ("sobe com temporada boa na Série A"). */
  como?: string;
}

export interface Portao57 {
  id: string;
  /** O que se alcança ("Convocação para a seleção", "Diretor-geral do hospital"). */
  nome: string;
  area: string;
  estado: Estado57;
  faltas: Falta57[];
  /** `espera`: quando abre. `nao_existe`: por quê. */
  quando?: string;
  motivo?: string;
  /** A tela onde se resolve. */
  onde: string;
}

/** A falta numa linha: "Nome no mercado: 52 de 68. Sobe com temporada boa." */
export function linhaDaFalta57(f: Falta57): string {
  const num = f.tem !== undefined && f.precisa !== undefined ? `: ${f.tem} de ${f.precisa}` : f.precisa !== undefined ? `: ${f.precisa}` : '';
  return `${f.o}${num}${f.como ? `. ${f.como.charAt(0).toUpperCase()}${f.como.slice(1)}` : ''}`.replace(/\.+$/, '') + '.';
}

/** O estado em palavras, para o selo. */
export const NOME_ESTADO57: Record<Estado57, string> = { aberto: 'Aberto', falta: 'Falta', espera: 'À espera da data', nao_existe: 'Não existe aqui' };

/** Um portão é bem dito quando quem está fechado diz por quê (o teste da fase 2 cobra isso de todo o registro). */
export function portaoBemDito57(p: Portao57): boolean {
  if (p.estado === 'aberto') return true;
  if (p.estado === 'falta') return p.faltas.length > 0 && p.faltas.every(f => f.o.trim().length > 3);
  if (p.estado === 'espera') return !!p.quando;
  return !!p.motivo;
}

/* ------------------------------------------------------------------ ajudas para quem se inscreve */

/** De uma lista de frases (os `faltaPara...` de antes): vazia é aberto. */
export function deFrases57(id: string, nome: string, onde: string, frases: string[], area = ''): Portao57 {
  return { id, nome, area, onde, estado: frases.length ? 'falta' : 'aberto', faltas: frases.map(f => ({ o: f.charAt(0).toUpperCase() + f.slice(1) })) };
}
/** De itens com ok (os `Falta55`). */
export function deItens57(id: string, nome: string, onde: string, itens: { ok: boolean; texto: string }[], area = ''): Portao57 {
  const faltas = itens.filter(x => !x.ok).map(x => ({ o: x.texto }));
  return { id, nome, area, onde, estado: faltas.length ? 'falta' : 'aberto', faltas };
}
/** Uma falta de número: só entra se o que se tem é menor do que o que se pede. */
export const numero57 = (o: string, tem: number, precisa: number, como?: string): Falta57[] => (tem >= precisa ? [] : [{ o, tem: Math.round(tem), precisa: Math.round(precisa), ...(como ? { como } : {}) }]);

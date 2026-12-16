/**
 * VIDA 55 · a busca que entende palavra errada. Só entra quando a busca exata não achou nada: cada palavra que não existe
 * na lista vira a mais próxima que existe (o som igual, letras trocadas, a mais ou a menos) ou uma equivalente.
 * Folha: não importa nada do jogo.
 */
const limpa = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const palavras = (s: string) => limpa(s).split(/[^a-z0-9]+/).filter(Boolean);

/** Como se fala: "xuteira" e "chuteira", "geladera" e "geladeira", "caza" e "casa". */
const som = (p: string) => p.replace(/ph/g, 'f').replace(/ch|sh/g, 'x').replace(/qu(?=[ei])/g, 'k').replace(/gu(?=[ei])/g, 'g').replace(/g(?=[ei])/g, 'j').replace(/c(?=[ei])/g, 's').replace(/[cq]/g, 'k')
  .replace(/h/g, '').replace(/z/g, 's').replace(/y/g, 'i').replace(/w/g, 'v').replace(/ei(?=r)/g, 'e').replace(/ou/g, 'o').replace(/n(?=[pb])/g, 'm').replace(/(.)\1+/g, '$1');

/** Trocas, letras a mais, a menos e vizinhas invertidas entre duas palavras. */
function distancia(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

const IGUAIS: string[][] = [
  ['geladeira', 'refrigerador'], ['tv', 'televisao', 'televisor', 'televisoes'], ['celular', 'smartphone', 'telefone'], ['notebook', 'laptop', 'computador'], ['videogame', 'console'],
  ['tenis', 'sneaker'], ['bone', 'chapeu'], ['anel', 'alianca'], ['violao', 'guitarra'], ['sofa', 'poltrona'], ['blusa', 'camiseta', 'camisa'], ['casaco', 'jaqueta', 'agasalho'],
  ['moto', 'motocicleta'], ['caminhonete', 'picape', 'pickup'], ['advogado', 'advogada', 'advocacia', 'direito'], ['medico', 'medica', 'medicina'], ['dentista', 'odontologia'],
  ['programador', 'programadora', 'programacao', 'computacao', 'software'], ['psicologo', 'psicologa', 'psicologia'], ['veterinario', 'veterinaria'], ['professor', 'professora', 'pedagogia'],
  ['engenheiro', 'engenheira', 'engenharia'], ['arquiteto', 'arquiteta', 'arquitetura'], ['enfermeiro', 'enfermeira', 'enfermagem'], ['jornalista', 'jornalismo'], ['contador', 'contadora', 'contabilidade', 'contabeis']
];

/** A busca com as palavras desconhecidas trocadas pelas mais próximas da lista; `undefined` se não há o que trocar. */
export function corrigirBusca55(busca: string, textos: Iterable<string>): string | undefined {
  const vocabulario = new Set<string>();
  for (const t of textos) for (const p of palavras(t)) vocabulario.add(p);
  const existe = (p: string) => { for (const w of vocabulario) if (w.startsWith(p)) return true; return false; };
  // A palavra errada também pode ser uma equivalente mal escrita ("televizao" → televisão → TV).
  const candidatas = new Set([...vocabulario, ...IGUAIS.filter(g => g.some(w => vocabulario.has(w))).flat()]);
  let mudou = false;
  const saida: string[] = [];
  for (const p of palavras(busca)) {
    if (existe(p)) { saida.push(p); continue; }
    const igual = IGUAIS.find(g => g.includes(p))?.find(w => w !== p && vocabulario.has(w));
    if (igual) { saida.push(igual); mudou = true; continue; }
    if (/^(de|do|da|dos|das|para|com|e|o|a|um|uma)$/.test(p)) { mudou = true; continue; }
    if (p.length < 4) return undefined;
    // Quanto mais comprida a palavra, mais erro cabe: uma letra até sete, duas daí em diante.
    const s = som(p), limite = p.length >= 8 ? 2 : 1;
    let melhor: string | undefined, menor = Infinity;
    for (const w of candidatas) {
      if (w.length < 4 || Math.abs(w.length - p.length) > limite + 1) continue;
      const n = Math.min(distancia(p, w), distancia(s, som(w)) + 0.5);
      if (n <= limite + 0.5 && n < menor && (n <= 1 || w[0] === p[0] || som(w)[0] === s[0])) { menor = n; melhor = w; }
    }
    if (!melhor) return undefined;
    saida.push(vocabulario.has(melhor) ? melhor : IGUAIS.find(g => g.includes(melhor!))!.find(w => vocabulario.has(w))!); mudou = true;
  }
  return mudou && saida.length ? saida.join(' ') : undefined;
}

/** Filtra pela busca exata; sem nenhum resultado, tenta de novo com as palavras corrigidas. */
export function filtrarComCorrecao55<T>(lista: readonly T[], busca: string, texto: (x: T) => string, exata: (x: T) => boolean): T[] {
  const certos = lista.filter(exata);
  if (certos.length || !busca.trim()) return certos;
  const c = corrigirBusca55(busca, lista.map(texto));
  if (!c) return certos;
  const ps = c.split(' ');
  return lista.filter(x => { const ws = palavras(texto(x)); return ps.every(p => ws.some(w => w.startsWith(p))); });
}

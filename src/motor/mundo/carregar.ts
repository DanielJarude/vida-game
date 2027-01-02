/**
 * Os pacotes do mundo, sob demanda: um por região, cada um um arquivo à
 * parte no build (o mundo não engorda o motor). `carregarMundo` traz todos —
 * a interface o chama junto com o motor (e o service worker os guarda para
 * jogar sem internet); um teste ou uma simulação chama antes de viver fora
 * do Brasil. O Brasil já vem registrado.
 */

import { registrarPerfis } from './registro';
import { carregarEras } from '../eras/paises/carregar';
import type { PerfilDePais, RegiaoMundial } from './tipos';

type Pacote = () => Promise<{ PAISES: PerfilDePais[] }>;

const PACOTES: Partial<Record<RegiaoMundial, Pacote>> = {
  america_sul: async () => { const [a, b] = await Promise.all([import('./paises/america-sul'), import('./paises/americas-69')]); return { PAISES: [...a.PAISES, ...b.PAISES_AMERICA_SUL69] }; },
  america_norte: () => import('./paises/america-norte'),
  america_central_caribe: async () => { const [a, b, c] = await Promise.all([import('./paises/america-central-caribe'), import('./paises/americas-69'), import('./paises/asia-americas-77')]); return { PAISES: [...a.PAISES, ...b.PAISES_CARIBE69, ...c.PAISES_CARIBE77] }; },
  europa: async () => { const [a, b, c, e] = await Promise.all([import('./paises/europa'), import('./paises/europa-68'), import('./paises/europa-68b'), import('./paises/europa-77')]); return { PAISES: [...a.PAISES, ...b.PAISES_EUROPA68, ...c.PAISES_EUROPA68B, ...e.PAISES_EUROPA77] }; },
  // VIDA 68: o Oriente Médio é um arquivo só; o Egito, da África no catálogo, chega com a região dele.
  africa: async () => { const [a, o, b, e] = await Promise.all([import('./paises/africa'), import('./paises/oriente-medio'), import('./paises/africa-69'), import('./paises/africa-77')]); return { PAISES: [...a.PAISES, o.EGITO, ...b.PAISES_AFRICA69, ...e.PAISES_AFRICA77] }; },
  asia: async () => { const [a, o, b, e] = await Promise.all([import('./paises/asia'), import('./paises/oriente-medio'), import('./paises/asia-69'), import('./paises/asia-americas-77')]); return { PAISES: [...a.PAISES, ...o.PAISES_DA_ASIA_OCIDENTAL, ...b.PAISES_ASIA69, ...e.PAISES_ASIA77] }; },
  oceania: () => import('./paises/oceania')
};

const carregadas = new Map<RegiaoMundial, Promise<void>>();

/** Carrega o pacote de uma região (uma vez). */
export function carregarRegiao(r: RegiaoMundial): Promise<void> {
  let p = carregadas.get(r);
  if (!p) {
    const f = PACOTES[r];
    p = f ? f().then(m => registrarPerfis(m.PAISES)) : Promise.resolve();
    // Uma falha (sem rede, sem cache) não fica gravada: a próxima tentativa tenta de novo.
    p = p.catch(e => { carregadas.delete(r); throw e; });
    carregadas.set(r, p);
  }
  return p;
}

/** Carrega o mundo inteiro. Falhas de uma região não impedem as outras; devolve as que faltaram. */
export async function carregarMundo(): Promise<RegiaoMundial[]> {
  const regioes = Object.keys(PACOTES) as RegiaoMundial[];
  // ERAS v3: os pacotes de época dos países vêm junto (pequenos; o service worker os guarda para jogar sem internet).
  // VIDA 71: os arquivos chegam na ordem da rede; os países entram SEMPRE na ordem daqui. A lista de países vive nos sorteios, e
  // sem isto a mesma semente dava uma vida em cada aparelho.
  const eras = carregarEras().catch(() => []);
  await Promise.allSettled(regioes.map(r => PACOTES[r]!()));
  const r: PromiseSettledResult<void>[] = [];
  for (const x of regioes) r.push(...await Promise.allSettled([carregarRegiao(x)]));
  await eras;
  return regioes.filter((_, i) => r[i].status === 'rejected');
}

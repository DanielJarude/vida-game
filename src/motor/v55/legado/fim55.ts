/** VIDA 55 · como a pessoa estava no fim (só a tela final lê). */
import type { Vida } from '../../tipos';
import { conquistasDaVida70 } from '../../sistemas/conquistas70';

/* ------------------------------------------------------------------ como a pessoa estava no fim */

export interface FimDaVida55 { medidas: { id: string; rotulo: string; valor: number; texto: string }[]; conquistas: string[] }

/** VIDA 55: os atributos do último ano e o que foi conquistado (a tela final contava a história, não o estado). */
export function comoEstava55(v: Vida): FimDaVida55 {
  const n = (x: number) => Math.max(0, Math.min(100, Math.round(x)));
  const medidas = [
    { id: 'saude', rotulo: 'Saúde', valor: n(v.corpo.saude) }, { id: 'forma', rotulo: 'Forma', valor: n(v.corpo.forma) },
    { id: 'felicidade', rotulo: 'Felicidade', valor: n(v.mente.felicidade) }, { id: 'estresse', rotulo: 'Estresse', valor: n(v.mente.estresse) },
    { id: 'inteligencia', rotulo: 'Inteligência', valor: n(v.mente.cognicao) }
  ].map(x => ({ ...x, texto: String(x.valor) }));
  // VIDA 70: a mesma conta da Biografia e do Livro da vida (as de mais peso, em ordem de tempo).
  const conquistas = conquistasDaVida70(v).map((c, k) => ({ c, k })).sort((x, y) => y.c.peso - x.c.peso || x.k - y.k).slice(0, 12).sort((x, y) => x.k - y.k)
    .map(({ c }) => (c.de === 'Objetivo' ? c.texto : `${c.texto} (${c.ano})`));
  return { medidas, conquistas: [...new Set(conquistas)] };
}

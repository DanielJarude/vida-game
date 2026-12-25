/**
 * VIDA 69 · o que passa de uma geração a outra: as cartas nunca abertas e as últimas páginas do diário, as tradições que a
 * pessoa sabe manter e os objetos de família. Puro e leve (a sucessão é do motor base; as mecânicas, do pacote de extras).
 */
import { anoDe } from '../tempo';
import { clamp } from '../rng';
import type { Cartas69 } from '../v69/cartas69';
import type { Tradicao69 } from '../v69/tradicoes69';
import type { Reliquia69 } from '../v69/reliquias69';

/** O que passa a quem continua a família: as cartas que ninguém abriu e as últimas doze páginas. No máximo três gerações. */
export function legadoDasCartas69(antes: Cartas69 | undefined, de: string): Cartas69 | undefined {
  if (!antes) return undefined;
  const cartas = antes.cartas.filter(c => !c.lida), paginas = antes.diario.slice(-12);
  const legado = [...(cartas.length || paginas.length ? [{ de, cartas, paginas }] : []), ...(antes.legado ?? [])].slice(0, 3);
  return legado.length ? { diario: [], cartas: [], legado } : undefined;
}

/** Na troca de geração: fica o que a pessoa sabe, já levou ou viveu por bastante tempo; o resto termina com quem se foi. */
export function legadoDasTradicoes69(antes: Tradicao69[] | undefined, herdeiroId: string, de: string, t: number, idadeDela: number): Tradicao69[] | undefined {
  const out = (antes ?? []).filter(x => x.fim === undefined && (x.dona === 'eu' || x.sabem.includes('eu'))).map((x): Tradicao69 => {
    const base = { ...x, de: x.de ?? de, desde: x.desde, sabem: ['eu'], vezes: {}, levaram: [], dona: 'eu' };
    const fica = x.sabem.includes(herdeiroId) || x.levaram.includes(herdeiroId) || ((x.vezes[herdeiroId] ?? 0) >= 6 && x.forca >= 40);
    return fica && idadeDela >= 12 ? { ...base, geracoes: x.geracoes + 1, forca: clamp(x.forca - 10, 25, 90) } : { ...base, fim: t, motivo: `Terminou com ${de}.` };
  });
  return out.length ? out : undefined;
}

/** Na troca de geração: o que estava com quem morreu e o que já era de quem continua. O entregue a outro filho segue com ele. */
export function legadoDasReliquias69(antes: Reliquia69[] | undefined, herdeiroId: string, nome: string, t: number): Reliquia69[] | undefined {
  const ano = anoDe(t);
  const out = (antes ?? []).filter(x => x.vendida === undefined && (!x.com || x.com === herdeiroId)).map((x): Reliquia69 => {
    const donos = x.donos.map(d => ({ ...d }));
    if (!x.com) { donos[donos.length - 1].ate = ano; donos.push({ nome, de: ano }); }
    return { ...x, donos, viu: [...x.viu], com: undefined, usando: undefined };
  });
  return out.length ? out : undefined;
}

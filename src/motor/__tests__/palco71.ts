/** VIDA 71 · ajudas dos testes do palco (humor, restaurante e circo): agir na própria vida e dez vidas bem diferentes. */
import { adulto, comFilho, comNeto, comParceiro, comParente, pessoaNova, semPais } from './cenarios';
import { nova, viverAte } from './ajuda';
import { avancarAno } from '../ano';
import { cidadesDoPais } from '../dados/lugares';
import type { Vida } from '../tipos';
import { executar } from '../acoes';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { rngDe } from '../rng';

export const limpa = (v: Vida) => { v.momento = null; delete v.fila; delete v.desfecho13; v.caminhos.pendente = undefined; return v; };
const por = (v: Vida, nova: Vida): Vida => { for (const k of Object.keys(v)) delete (v as unknown as Record<string, unknown>)[k]; Object.assign(v, nova); return limpa(v); };
/** Um ano na mesma referência (`avancarAno` devolve outra vida). */
/** Passa o ano. Se o sorteio mata a pessoa, sorteia o ano de novo: estes testes seguem uma carreira, não uma morte. */
export const umAno = (v: Vida): Vida => { const t = v.t; let n = avancarAno(limpa(v)).vida; for (let k = 1; n.morte && k < 6; k++) n = avancarAno({ ...structuredClone(v), rng: v.rng + k * 7919 }).vida; if (n.t === t) throw new Error('o ano não andou'); return por(v, n); };
/** Uma vida adulta em outro país e outra época. */
export function vidaEm(anos: number, pais: string, ano: number, semente: number): Vida { const ms = cidadesDoPais(pais); for (let s = semente; ; s += 1000) { const v = viverAte(nova({ semente: s, municipioId: ms[s % ms.length].id, ano: ano - anos }), anos); if (!v.morte) return limpa(v); } }
/** Executa e põe o resultado na mesma vida (os testes seguem com a mesma referência). */
export function agirEm(v: Vida, op: Record<string, unknown>): { ok: boolean; motivo?: string } {
  const r = executar(v, { tipo: 'personalizar', op } as never);
  if (r.vida === v) return { ok: false, motivo: r.aviso?.texto };
  por(v, r.vida);
  return { ok: true };
}
export const emprego = (v: Vida, id: string) => contratar(v, rngDe(v.id, id), ocupacao(id), 'oportunidade');
export function vidas71(): [string, Vida][] {
  const L: [string, Vida][] = [], mk = (n: string, i: number, s: number, f: (v: Vida) => void = () => {}, o: object = {}) => { const v = limpa(adulto(i, { semente: s, ...o })); f(v); L.push([n, v]); };
  mk('jovem com os pais', 20, 11, v => { v.moradia = { ...v.moradia, tipo: 'pais' }; for (const x of Object.values(v.vinculos)) if (['mae', 'pai'].includes(x.parentesco ?? '') && v.pessoas[x.pessoaId].vivo) x.convivio = ['casa']; });
  // A vida já foi vivida até aqui: quem veio no caminho (filho, enteado, neto) não combina com o nome destas duas.
  const semFilhos = (v: Vida) => { for (const [id, x] of Object.entries(v.vinculos)) if (/^(filh|entead|net|bisnet)/.test(x.parentesco ?? '')) delete v.vinculos[id]; };
  mk('sozinho sem pais', 34, 12, v => { semPais(v); semFilhos(v); });
  mk('casal sem filhos', 31, 13, v => { semFilhos(v); comParceiro(v, { idade: 30, estagio: 'morando_junto', anos: 4 }); });
  mk('família grande', 39, 14, v => { const { p } = comParceiro(v, { idade: 38, estagio: 'casamento', anos: 14 }); for (const i of [13, 9, 1]) comFilho(v, i, { casa: true, outroId: p.id }); });
  mk('avó com neto', 66, 15, v => { const { p } = comFilho(v, 38); comNeto(v, p, 7); }, { genero: 'feminino' });
  mk('quem cuida da avó', 27, 16, v => { comParente(v, 'avo' as never, 81, 'feminino', 75); });
  mk('com cachorro', 29, 17, v => { const p = pessoaNova(v, 4, 'masculino', { especie: 'cachorro' } as never); v.vinculos[p.id] = { ...Object.values(v.vinculos)[0], pessoaId: p.id, parentesco: undefined, papeis: ['pet'], convivio: ['casa'], proximidade: 80 } as never; });
  mk('empregado', 36, 18, v => { emprego(v, 'professor_fund'); });
  mk('cidade pequena', 41, 19, () => {}, { municipioId: 'ouro-preto-mg' });
  mk('desempregada com filho adolescente', 45, 20, v => { v.trabalho.atual = undefined as never; comFilho(v, 16, { casa: true }); }, { genero: 'feminino' });
  return L;
}
export const embaralhar = <T,>(r: { next(): number }, l: readonly T[]): T[] => l.map(x => [r.next(), x] as const).sort((a, b) => a[0] - b[0]).map(x => x[1]);

/**
 * VIDA 54 · a criação: a medida da repetição. N crianças com temperamento sorteado, dos 2 aos 17 anos (o ano refeito a
 * cada idade). Mede: marcos por criança, quantos tipos diferentes, quantos vêm do jeito dela, quantos se repetem, e
 * quanto duas crianças de jeitos opostos dividem. ANTES=1 tira os marcos da VIDA 54 (a criação da VIDA 44).
 */
import '../../src/motor/sistemas/extrasCarregar44';
import '../../src/motor/sistemas/extrasCarregar54';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { adulto, comFilho } from '../../src/motor/__tests__/cenarios';
import { transacao } from '../../src/motor/nucleo';
import { criarRng } from '../../src/motor/rng';
import { cria44De, MODELOS44 } from '../../src/motor/v44/criacao/criacao44';
import { MODELOS54 } from '../../src/motor/v54/criacao/criacao54';

await carregarMundo();
const N = Number(process.env.N ?? 40);
if (process.env.ANTES) MODELOS44.splice(MODELOS44.length - MODELOS54.length, MODELOS54.length);
const r = criarRng('sim54c');
const vidas: string[][] = [];
let total = 0, distintos = 0, repetidos = 0, doJeito = 0;
for (let s = 0; s < N; s++) {
  let id = '';
  let v = transacao(adulto(32, { semente: 5400 + s, municipioId: 'sao-paulo-sp' }), x => {
    delete x.vp44;
    const p = comFilho(x, 2).p; id = p.id;
    const z = () => Math.max(-1, Math.min(1, r.normal() * 0.5));
    p.temperamento = { extroversao: z(), afabilidade: z(), responsabilidade: z(), abertura: z(), estabilidade: z() };
  }).vida;
  const tipos: string[] = [];
  for (let i = 2; i <= 17; i++) v = transacao(v, x => { x.t += 12; x.pessoas[id].tNasc = x.t - i * 12 - 1; tipos.push(...cria44De(x, x.pessoas[id])!.marcos.map(m => m.tipo)); }).vida;
  vidas.push(tipos);
  total += tipos.length;
  distintos += new Set(tipos).size;
  repetidos += tipos.length - new Set(tipos).size;
  doJeito += tipos.filter(t => MODELOS54.some(m => m.tipo === t)).length;
}
// Quanto duas crianças quaisquer dividem (Jaccard médio dos tipos vividos).
let jac = 0, pares = 0;
for (let a = 0; a < vidas.length; a++) for (let b = a + 1; b < vidas.length; b++) {
  const A = new Set(vidas[a]), B = new Set(vidas[b]);
  const inter = [...A].filter(x => B.has(x)).length;
  jac += inter / (A.size + B.size - inter); pares++;
}
console.log(`${process.env.ANTES ? 'antes (VIDA 44)' : 'agora (VIDA 54)'} · ${N} crianças · ${MODELOS44.length} marcos possíveis`);
console.log(`  marcos por criança ${(total / N).toFixed(1)} · tipos diferentes ${(distintos / N).toFixed(1)} · repetidos ${(repetidos / N).toFixed(1)} · do jeito dela ${(doJeito / N).toFixed(1)}`);
console.log(`  duas crianças dividem, em média, ${(100 * jac / pares).toFixed(0)}% dos marcos`);

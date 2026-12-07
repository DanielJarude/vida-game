/**
 * VIDA 44 · simulação da criação: um filho do nascimento aos 22, em três épocas, com quatro jeitos de criar (sempre
 * conversa e colo, sempre firme, aleatório e um controle que não decide nada). Conta quedas, números inválidos, os
 * marcos por ano, o rumo aos 18, a relação (proximidade, confiança, tensão) e quantos entraram numa faculdade.
 *
 *   npx esbuild scripts/sim/vida44.ts --bundle --platform=node --outfile=<scratch>/v44.cjs && N=8 node <scratch>/v44.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto, comFilho } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { cria44De, escolhasDoMarco44 } from '../../src/motor/v44/criacao/criacao44';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 8);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function invalidos(x: unknown, c: string, e: string[]) { if (typeof x === 'number') { if (!Number.isFinite(x)) e.push(c); return; } if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) invalidos(y, `${c}.${k}`, e); }

type Modo = 'conversa' | 'firme' | 'aleatorio' | 'controle';
const media = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : NaN);

function rodar(modo: Modo, ano: number) {
  const out = { quedas: [] as string[], inval: 0, marcos: [] as number[], rumo: { confianca: [] as number[], autonomia: [] as number[], limite: [] as number[], autoestima: [] as number[] }, prox: [] as number[], conf: [] as number[], tens: [] as number[], facul: 0, largou: 0, quem: 0, tracos: {} as Record<string, number>, feitos: 0 };
  for (let s = 1; s <= N; s++) {
    let v = transacao(noAno(adulto(30, { semente: 4400 + s * 7 + ano, municipioId: s % 2 ? 'sao-paulo-sp' : 'recife-pe' }), ano), x => { x.financas.conta += 60000; }).vida;
    let id = '';
    v = transacao(v, x => { id = comFilho(x, 0, { genero: s % 2 ? 'feminino' : 'masculino' }).p.id; }).vida;
    const r = criarRng(`v44_${modo}_${ano}_${s}`);
    try {
      for (let k = 0; k < 22; k++) {
        const p = v.pessoas[id];
        if (!p?.vivo) break;
        const c = cria44De(v, p);
        if (c && c.ano === undefined) break;
        if (c && !c.quem) {
          out.marcos.push(c.marcos.length);
          if (modo !== 'controle') for (const m of [...c.marcos]) {
            const es = escolhasDoMarco44(v, p, m);
            const e = modo === 'aleatorio' ? r.pick(es) : es.find(x => (modo === 'firme' ? x.estilo === 'firme' : x.estilo === 'conversar' || x.estilo === 'acolher')) ?? es[0];
            const a = P({ o: 'criacao44', acao: 'marco', pessoa: id, id: m.id, escolha: e.id });
            if (podeTentar(disponibilidade(v, a))) { v = executar(v, a).vida; out.feitos++; }
          }
        }
        v = viver(v, 1);
        v.momento = null;
      }
      const p = v.pessoas[id];
      const c = v.vp44?.cria[id];
      const e: string[] = []; invalidos(v.vp44, 'vp44', e); out.inval += e.length;
      if (c?.quem) { out.quem++; for (const t of c.quem.tracos) out.tracos[t] = (out.tracos[t] ?? 0) + 1; }
      if (c) for (const k of Object.keys(out.rumo) as (keyof typeof out.rumo)[]) out.rumo[k].push(c.rumo[k]);
      const vin = v.vinculos[id];
      if (vin) { out.prox.push(vin.proximidade); out.conf.push(vin.confianca); out.tens.push(vin.tensao); }
      if (p?.estudo?.nivel === 'superior' || /superior/.test(p?.vida?.escolaridade ?? '') || (p?.formacao && !/Técnico/.test(p.formacao))) out.facul++;
      if (p?.vida?.parouDeEstudar) out.largou++;
    } catch (err) { out.quedas.push(`${s}: ${(err as Error).stack?.split('\n').slice(0, 3).join(' | ')}`); }
  }
  console.log(`\n== ${modo}_${ano}: ${N} vidas · quedas ${out.quedas.length} · inválidos ${out.inval} · marcos/ano ${media(out.marcos)} · decididos ${out.feitos}`);
  console.log(`  rumo: confiança ${media(out.rumo.confianca)} · autonomia ${media(out.rumo.autonomia)} · limite ${media(out.rumo.limite)} · autoestima ${media(out.rumo.autoestima)}`);
  console.log(`  aos 22: proximidade ${media(out.prox)} · confiança ${media(out.conf)} · tensão ${media(out.tens)} · faculdade ${out.facul}/${N} · largou ${out.largou} · quem virou ${out.quem}`);
  console.log(`  traços: ${JSON.stringify(out.tracos)}`);
  for (const q of out.quedas.slice(0, 3)) console.log('  QUEDA', q);
  return out.quedas.length + out.inval;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  let erros = 0;
  for (const ano of [1972, 1998, 2012]) for (const m of ['conversa', 'firme', 'aleatorio', 'controle'] as Modo[]) erros += rodar(m, ano);
  console.log(`\nTOTAL erros ${erros}`);
}
main().catch(e => { console.error(e); process.exit(1); });

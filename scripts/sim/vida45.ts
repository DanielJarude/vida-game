/**
 * VIDA 45 · simulação do laço: um adulto de 28 anos com par (namoro), pais vivos e um irmão, por 25 anos, em três
 * épocas, com quatro jeitos de cuidar dos laços (atende tudo, nega tudo, aleatório e um controle que não responde nem
 * lembra de nada). Conta quedas, números inválidos, vontades e datas por ano, o que o silêncio respondeu, e a relação
 * ao fim (proximidade, confiança, tensão, se o par ainda está junto).
 *
 *   npx esbuild scripts/sim/vida45.ts --bundle --platform=node --outfile=<scratch>/v45.cjs && N=6 node <scratch>/v45.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto, comParceiro, comParente } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { parceiro, transacao } from '../../src/motor/nucleo';
import { comLaco44, gestosDaData44, laco44De, respostasDaVontade44 } from '../../src/motor/v44/laco/laco44';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 6);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function invalidos(x: unknown, c: string, e: string[]) { if (typeof x === 'number') { if (!Number.isFinite(x)) e.push(c); return; } if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) invalidos(y, `${c}.${k}`, e); }

type Modo = 'atende' | 'nega' | 'aleatorio' | 'controle';
const media = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : NaN);

function rodar(modo: Modo, ano: number) {
  const out = { quedas: [] as string[], inval: 0, vontades: 0, datas: 0, anos: 0, feitos: 0, silencio: 0, tipos: {} as Record<string, number>, fases: {} as Record<string, number>, prox: [] as number[], conf: [] as number[], tens: [] as number[], juntos: 0, feridas: [] as number[], album: [] as number[] };
  for (let s = 1; s <= N; s++) {
    let v = transacao(noAno(adulto(28, { semente: 4500 + s * 11 + ano, municipioId: s % 2 ? 'sao-paulo-sp' : 'recife-pe' }), ano), x => { delete x.vp44; x.financas.conta += 80000; }).vida;
    let par = '';
    v = transacao(v, x => { par = comParceiro(x, { idade: 27, estagio: 'namoro', anos: 2, genero: s % 2 ? 'feminino' : 'masculino' }).p.id; comParente(x, 'irmao', 25, 'feminino', 60); }).vida;
    const r = criarRng(`v45_${modo}_${ano}_${s}`);
    try {
      const eu = v.eu.tNasc;
      for (let k = 0; k < 25; k++) {
        if (v.eu.tNasc !== eu || v.morte) break;
        for (const { p } of comLaco44(v)) {
          const l = laco44De(v, p);
          if (!l) continue;
          if (l.vontade && !l.vontade.adiada) { out.vontades++; out.tipos[l.vontade.tipo] = (out.tipos[l.vontade.tipo] ?? 0) + 1; }
          out.datas += l.datas.length;
          if (modo === 'controle') continue;
          if (l.vontade) {
            const rs = respostasDaVontade44(v, p, l.vontade);
            const ok = (x: { id: string }) => podeTentar(disponibilidade(v, P({ o: 'laco44', acao: 'vontade', pessoa: p.id, resposta: x.id })));
            const e = modo === 'aleatorio' ? r.pick(rs) : modo === 'atende' ? rs.find(x => x.sim && ok(x)) ?? rs.find(ok) ?? rs[0] : rs.find(x => !x.sim) ?? rs[0];
            const a = P({ o: 'laco44', acao: 'vontade', pessoa: p.id, resposta: e.id });
            if (podeTentar(disponibilidade(v, a))) { v = executar(v, a).vida; out.feitos++; }
          }
          for (const d of [...(laco44De(v, v.pessoas[p.id])?.datas ?? [])]) {
            if (d.feito || modo === 'nega') continue;
            const gs = gestosDaData44(v, p, d);
            const g = modo === 'aleatorio' ? r.pick(gs) : gs[1];
            const a = P({ o: 'laco44', acao: 'data', pessoa: p.id, id: d.id, gesto: g.id });
            if (podeTentar(disponibilidade(v, a))) { v = executar(v, a).vida; out.feitos++; }
          }
        }
        out.anos++;
        v = viver(v, 1);
        v.momento = null;
      }
      const e: string[] = []; invalidos(v.vp44, 'vp44', e); out.inval += e.length;
      for (const l of Object.values(v.vp44?.laco ?? {})) {
        out.silencio += l.vontades.filter(w => w.feito?.resposta === 'silencio').length;
        for (const f of l.fases) out.fases[f.fase] = (out.fases[f.fase] ?? 0) + 1;
        out.feridas.push(l.album.filter(x => x.ferida).length); out.album.push(l.album.filter(x => !x.ferida).length);
      }
      const vin = v.vinculos[par];
      if (vin) { out.prox.push(vin.proximidade); out.conf.push(vin.confianca); out.tens.push(vin.tensao); }
      if (parceiro(v)?.p.id === par) out.juntos++;
    } catch (err) { out.quedas.push(`${s}: ${(err as Error).stack?.split('\n').slice(0, 3).join(' | ')}`); }
  }
  console.log(`\n== ${modo}_${ano}: ${N} vidas · quedas ${out.quedas.length} · inválidos ${out.inval} · vontades/ano ${media([out.vontades / out.anos])} · datas/ano ${media([out.datas / out.anos])} · decididos ${out.feitos} · silêncio ${out.silencio}`);
  console.log(`  o par ao fim: proximidade ${media(out.prox)} · confiança ${media(out.conf)} · tensão ${media(out.tens)} · ainda juntos ${out.juntos}/${N}`);
  console.log(`  álbum ${media(out.album)} · feridas ${media(out.feridas)} por laço`);
  console.log(`  vontades: ${JSON.stringify(out.tipos)}`);
  console.log(`  fases: ${JSON.stringify(out.fases)}`);
  for (const q of out.quedas.slice(0, 3)) console.log('  QUEDA', q);
  return out.quedas.length + out.inval;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  let erros = 0;
  for (const ano of [1975, 1998, 2012]) for (const m of ['atende', 'nega', 'aleatorio', 'controle'] as Modo[]) erros += rodar(m, ano);
  console.log(`\nTOTAL erros ${erros}`);
}
main().catch(e => { console.error(e); process.exit(1); });

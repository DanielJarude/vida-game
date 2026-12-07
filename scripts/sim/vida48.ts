/**
 * VIDA 48 · simulação das profissões comuns por dentro: um adulto de 25 anos contratado numa ocupação de cada família
 * (o balcão, a cozinha, a estrada, a obra, a casa, a fábrica, o escritório, o salão, a portaria), por 12 anos, em duas
 * épocas, com quatro jeitos de responder (sempre pelo serviço, sempre pela paz, aleatório e um controle que não responde).
 * Conta quedas, números inválidos, casos por ano, promoções, o desempenho, o clima e quem passou na frente.
 *
 *   npx esbuild scripts/sim/vida48.ts --bundle --platform=node --outfile=<scratch>/v48.cjs && N=3 node <scratch>/v48.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng, rngDe } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { ofi48De, respostas48 } from '../../src/motor/v44/oficio/oficio48';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 3);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function invalidos(x: unknown, c: string, e: string[]) { if (typeof x === 'number') { if (!Number.isFinite(x)) e.push(c); return; } if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) invalidos(y, `${c}.${k}`, e); }

const OCUPACOES = ['atendente', 'aux_cozinha', 'motoboy', 'ajudante_obras', 'caixa', 'garcom', 'vendedor', 'cozinheiro'];
type Modo = 'servico' | 'paz' | 'aleatorio' | 'controle';
const media = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : NaN);
const servico = (x: { desemp?: number; feito?: boolean; promo?: boolean }) => (x.desemp ?? 0) + (x.feito ? 3 : 0) + (x.promo ? 3 : 0);
const paz = (x: { clima?: number; estresse?: number; colega?: { d: number }; risco?: unknown }) => (x.clima ?? 0) - (x.estresse ?? 0) + (x.colega?.d ?? 0) / 3 - (x.risco ? 5 : 0);

function rodar(modo: Modo, ano: number) {
  const out = { quedas: [] as string[], inval: 0, casos: [] as number[], feitos: 0, promovidos: 0, demitidos: 0, desemp: [] as number[], clima: [] as number[], passou: 0, sem: 0, tipos: {} as Record<string, number> };
  for (let s = 1; s <= N; s++) for (const ocId of OCUPACOES) {
    let v = transacao(noAno(adulto(25, { semente: 4800 + s * 19 + ano + ocId.length, municipioId: s % 2 ? 'sao-paulo-sp' : 'recife-pe' }), ano), x => {
      delete x.vp44; x.trabalho.atual = undefined; x.financas.conta += 20000;
      contratar(x, rngDe(x.id, 'sim48', ocId), ocupacao(ocId));
    }).vida;
    const r = criarRng(`v48_${modo}_${ano}_${s}_${ocId}`);
    const nivel0 = ocupacao(ocId).nivel;
    try {
      for (let k = 0; k < 12; k++) {
        const o = ofi48De(v);
        if (!o) { out.sem++; v = viver(v, 1); v.momento = null; continue; }
        out.casos.push(o.casos.length);
        for (const c of [...o.casos]) {
          out.tipos[c.tipo] = (out.tipos[c.tipo] ?? 0) + 1;
          if (modo === 'controle') continue;
          const rs = respostas48(v, o, c).filter(x => podeTentar(disponibilidade(v, P({ o: 'ofi48', acao: 'caso', id: c.id, resposta: x.id }))));
          if (!rs.length) continue;
          const e = modo === 'aleatorio' ? r.pick(rs) : rs.slice().sort((a, b) => (modo === 'servico' ? servico(b) - servico(a) : paz(b) - paz(a)))[0];
          v = executar(v, P({ o: 'ofi48', acao: 'caso', id: c.id, resposta: e.id })).vida;
          out.feitos++;
        }
        v = viver(v, 1); v.momento = null;
      }
      const e: string[] = []; invalidos(v.vp44, 'vp44', e); out.inval += e.length;
      const emp = v.trabalho.atual;
      if (emp) { out.desemp.push(emp.desempenho); out.clima.push(emp.clima ?? 50); if ((ocupacao(emp.ocupacaoId).nivel ?? 0) > nivel0) out.promovidos++; } else out.demitidos++;
      if (v.vp44?.ofi?.rival?.passou) out.passou++;
    } catch (err) { out.quedas.push(`${s}/${ocId}: ${(err as Error).stack?.split('\n').slice(0, 3).join(' | ')}`); }
  }
  const total = N * OCUPACOES.length;
  console.log(`\n== ${modo}_${ano}: ${total} vidas · quedas ${out.quedas.length} · inválidos ${out.inval} · casos/ano ${media(out.casos)} · decididos ${out.feitos} · anos sem mesa ${out.sem}`);
  console.log(`  ao fim: promovidos ${out.promovidos} · sem emprego ${out.demitidos} · desempenho ${media(out.desemp)} · clima ${media(out.clima)} · o rival passou na frente ${out.passou}`);
  console.log(`  casos: ${JSON.stringify(out.tipos)}`);
  for (const q of out.quedas.slice(0, 3)) console.log('  QUEDA', q);
  return out.quedas.length + out.inval;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  let erros = 0;
  for (const ano of [1985, 2012]) for (const m of ['servico', 'paz', 'aleatorio', 'controle'] as Modo[]) erros += rodar(m, ano);
  console.log(`\nTOTAL erros ${erros}`);
}
main().catch(e => { console.error(e); process.exit(1); });

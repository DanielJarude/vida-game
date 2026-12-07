/**
 * VIDA 49 · o dono de clube de verdade: compra um clube e vive 10 temporadas, com e sem diretoria (os cinco diretores,
 * o melhor dos candidatos). Conta as copas (nacional, continental, Mundial) e os títulos, a receita, a força, o caixa —
 * e o que a diretoria entregou contra o que custou.
 *
 *   npx esbuild scripts/sim/vida49.ts --bundle --platform=node --outfile=<scratch>/v49.cjs && N=3 node <scratch>/v49.cjs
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
import { candidatosDiretoria40, clubesAVenda } from '../../src/motor/v20/clubes/clubes20';
import { CARGOS_CLUBE40 } from '../../src/motor/v40/diretoria40';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 3);
const C = (oque: Record<string, unknown>): Acao => ({ tipo: 'clube20', oque } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const media = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : NaN);

function rodar(ano: number, diretoria: boolean, porte: 'grande' | 'medio') {
  const titulos: Record<string, number> = {}, finais: Record<string, number> = {};
  const forca: number[] = [], receita: number[] = [], caixa: number[] = [], entregue: number[] = [], folha: number[] = [], contratados: number[] = [];
  let quedas = 0;
  for (let s = 1; s <= N; s++) {
    let v = noAno(adulto(40, { semente: 4900 + s * 7 + ano, municipioId: 'sao-paulo-sp' }), ano); v.financas.conta = 2e9;
    const lista = clubesAVenda(v, 'BR').filter(x => x.divisao === 4).sort((a, b) => b.preco - a.preco);
    const alvo = porte === 'grande' ? lista[s % 3] : lista[Math.floor(lista.length * 0.6) + s];
    if (!alvo) continue;
    v = executar(v, C({ op: 'comprar', nome: alvo.nome, pais: 'BR' })).vida;
    try {
      for (let k = 0; k < 10; k++) {
        if (diretoria && v.clube20) for (const cg of CARGOS_CLUBE40) if (!v.clube20.diretoria40?.diretores[cg.id]) {
          const cs = candidatosDiretoria40(v, v.clube20, cg.id); const i = cs.map((x, j) => [x.competencia, j]).sort((a, b) => b[0] - a[0])[0][1];
          v = tenta(v, C({ op: 'diretoria', sub: { acao: 'contratar', cargo: cg.id, i } }));
        }
        for (const m of v.clube20?.mesa31 ?? []) v = tenta(v, C({ op: 'responder', id: m.id, opcao: m.opcoes[0].id }));
        v = viver(v, 1); v.momento = null;
        const e = v.clube20?.diretoria40?.entregue49;
        if (e && e.ano >= ano) { entregue.push(e.receita + e.economia); folha.push(e.folha); contratados.push(e.contratados); }
      }
      const c = v.clube20!;
      for (const h of c.historico) {
        if (h.titulo) titulos.liga = (titulos.liga ?? 0) + 1;
        if (h.estadual === 'campeão') titulos.estadual = (titulos.estadual ?? 0) + 1;
        for (const x of h.copas49 ?? []) { const k = x.id.split(':')[0]; if (x.fase === 'campeão') titulos[k] = (titulos[k] ?? 0) + 1; if (x.fase === 'campeão' || x.fase === 'vice') finais[k] = (finais[k] ?? 0) + 1; }
        forca.push(h.forca); receita.push(h.receita / 1e6); caixa.push(h.caixa / 1e6);
      }
    } catch (err) { quedas++; console.log('QUEDA', (err as Error).stack?.split('\n').slice(0, 3).join(' | ')); }
  }
  console.log(`== ${ano} ${porte} ${diretoria ? 'COM diretoria' : 'sem diretoria'}: quedas ${quedas} · força ${media(forca)} · receita ${media(receita)} mi · caixa ${media(caixa)} mi`);
  console.log(`  títulos ${JSON.stringify(titulos)} · finais ${JSON.stringify(finais)}`);
  if (diretoria) console.log(`  a diretoria por ano: entregou ${media(entregue.map(x => x / 1e6))} mi (receita+economia) · folha ${media(folha.map(x => x / 1e6))} mi · reforços ${media(contratados)}`);
  return quedas;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  let q = 0;
  for (const ano of [1995, 2012]) for (const porte of ['grande', 'medio'] as const) for (const d of [false, true]) q += rodar(ano, d, porte);
  console.log(`\nTOTAL quedas ${q}`);
}
main().catch(e => { console.error(e); process.exit(1); });

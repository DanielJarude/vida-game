/**
 * VIDA 54 · a Justiça: a medida. N vidas empossadas como juiz, promotor e defensor (um terço cada) vivem ANOS anos
 * decidindo cada caso da mesa (uma saída sorteada). Mede: casos por ano, casos distintos na carreira, repetições
 * (devem ser zero antes de oito anos), júris, a pilha média, o degrau ao fim e quantas promoções por merecimento.
 *
 *   bash sim.sh scripts/sim/vida54_justica.ts N=30 ANOS=20
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import '../../src/motor/sistemas/extrasCarregar53';
import '../../src/motor/sistemas/extrasCarregar54';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { avancarAno } from '../../src/motor/ano';
import { executar, type Acao } from '../../src/motor/acoes';
import { rngDe } from '../../src/motor/rng';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { CASOS54, degrauAtual54, jus54De } from '../../src/motor/v54/justica/justica54';
import type { Vida } from '../../src/motor/tipos';

await carregarMundo();
const N = Number(process.env.N ?? 30);
const ANOS = Number(process.env.ANOS ?? 20);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const CARGOS = ['juiz_substituto', 'promotor_substituto', 'defensor'];
const res: Record<string, { casos: number[]; distintos: number[]; repet: number; juris: number[]; pilha: number[]; degrau: number[]; merito: number[]; vidas: number }> = {};

for (let i = 0; i < N; i++) {
  const cargo = CARGOS[i % 3];
  let v: Vida = adulto(28, { semente: 5400 + i, municipioId: 'campinas-sp' });
  const i0 = v.t - v.eu.tNasc; v.t = 2004 * 12 + 2; v.eu.tNasc = v.t - i0;
  v.educacao.concluidos.push({ cursoId: 'direito', nome: 'Direito', nivel: 'superior', area: 'direito', tFim: v.t - 60, instituicao: 'x' });
  contratar(v, rngDe('sim54j', i), ocupacao(cargo), 'oportunidade');
  const r = rngDe('sim54j_esc', i);
  const st = (res[cargo] ??= { casos: [], distintos: [], repet: 0, juris: [], pilha: [], degrau: [], merito: [], vidas: 0 });
  st.vidas++;
  const vistos = new Map<string, number>();
  let casos = 0, juris = 0, merito = 0, pilhaSoma = 0, anosNa = 0;
  for (let a = 0; a < ANOS; a++) {
    v = avancarAno(v).vida;
    if (v.morte) break;
    for (let g = 0; v.momento && g < 10; g++) v = executar(v, { tipo: 'decidir', opcaoId: v.momento.opcoes.find(o => !o.bloqueio)?.id ?? v.momento.opcoes[0].id }).vida;
    const x = jus54De(v);
    if (!x) continue;
    anosNa++;
    pilhaSoma += x.pilha;
    if (a % 3 === 0) v = executar(v, P({ o: 'justica54', acao: 'merecimento' })).vida;
    const antesLivro = v.jus54!.livro.filter(l => /merecimento/.test(l.texto) && /Promo/.test(l.texto)).length;
    for (const id of [...v.jus54!.casos]) {
      const c = CASOS54.find(y => y.id === id)!;
      const ano = Math.floor(v.t / 12);
      if (vistos.has(id) && ano - vistos.get(id)! < 8) { st.repet++; if (process.env.DBG) console.log("repete", cargo, id, ano, vistos.get(id)); }
      vistos.set(id, ano);
      casos++; if (c.juri) juris++;
      const ret = executar(v, P({ o: 'justica54', acao: 'caso', id, escolha: c.opcoes[r.int(0, c.opcoes.length - 1)].id }));
      if (process.env.DBG && ret.vida.jus54!.casos.includes(id)) console.log('falhou', cargo, id, ano, JSON.stringify({ ...ret, vida: undefined }).slice(0, 300), ret.vida.fim ? 'FIM' : '', ret.vida.momento ? 'MOMENTO' : '');
      v = ret.vida;
      if (/terminou/.test(ret.aviso?.texto ?? '')) break;
    }
    merito = Math.max(merito, antesLivro);
  }
  const x = v.jus54;
  st.casos.push(casos / Math.max(1, anosNa));
  st.distintos.push(vistos.size);
  st.juris.push(juris);
  st.pilha.push(pilhaSoma / Math.max(1, anosNa));
  st.degrau.push(x ? degrauAtual54(v, x) : -1);
  st.merito.push(merito);
}
const m = (a: number[]) => (a.reduce((s, x) => s + x, 0) / Math.max(1, a.length)).toFixed(1);
for (const [cargo, s] of Object.entries(res)) {
  console.log(`${cargo} (${s.vidas} vidas, ${ANOS} anos desde 2004): casos/ano ${m(s.casos)} · distintos ${m(s.distintos)} · repetições <8 anos ${s.repet} · júris ${m(s.juris)} · pilha média ${m(s.pilha)} · degrau final ${m(s.degrau)} · promoções por merecimento ${m(s.merito)}`);
  console.log(`   degraus: ${JSON.stringify(s.degrau)}`);
}

/** VIDA 40 · item 8 — as taxas do crime por carreira (dez anos de atividade, dois trabalhos por ano). */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { anoDoCrime40, carreirasDoLugar40, fazerCrime40 } from '../../src/motor/v40/crime/crime40';
import type { CarreiraId40 } from '../../src/motor/v40/crime/dados40';
const N = Number(process.argv[2] ?? 150);
const ids: CarreiraId40[] = ['assaltante', 'matador', 'traficante', 'estelionatario', 'hacker', 'sequestrador', 'miliciano', 'agiota'];
for (const id of ids) {
  let mortes = 0, presos = 0, topo = 0, dinheiro = 0, n = 0, inimigos = 0;
  for (let s = 0; s < N; s++) {
    const v = adulto(25, { semente: 500 + s, municipioId: 'rio-de-janeiro-rj' });
    v.crime40 = { carreiras: {}, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [], contato: 'x' };
    if (!carreirasDoLugar40(v).some(k => k.id === id)) continue;
    fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: id }); n++;
    const conta0 = v.financas.conta;
    let morreu = false, preso = false;
    for (let a = 0; a < 10 && !morreu && !preso; a++) {
      for (const p of [...(v.crime40!.propostas)]) {
        if (!v.crime40!.carreiras[id] || v.justica?.prisao) break;
        fazerCrime40(v, { o: 'crime40', acao: 'trabalho', proposta: p.id, plano: 'cuidadoso', confronto: false, equipe: true });
        if (v.caminhos.envolvimento?.morteNoCrime) { morreu = true; break; }
        if (v.justica?.prisao) { preso = true; break; }
      }
      v.t += 12; anoDoCrime40(v);
    }
    if (morreu) mortes++; if (preso) presos++;
    if ((v.crime40!.carreiras[id]?.degrau ?? 0) >= 3) topo++;
    dinheiro += v.financas.conta - conta0; inimigos += v.crime40!.inimigos.length;
  }
  console.log(id.padEnd(15), JSON.stringify({ n, morte: `${(100 * mortes / n).toFixed(1)}%`, presoEm10anos: `${(100 * presos / n).toFixed(0)}%`, chegouAoTopo: `${(100 * topo / n).toFixed(0)}%`, ganhoMedio: Math.round(dinheiro / n), inimigosMedio: (inimigos / n).toFixed(1) }));
}

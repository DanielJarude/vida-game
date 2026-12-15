/**
 * VIDA 54 · o empresário de atletas: a medida. N ex-atletas abrem a agência em ANO0 e vivem ANOS anos: fecham toda
 * negociação, decidem cada caso (uma saída sorteada), visitam os atletas quando cabe no bolso e rodam a base todo ano.
 * Política "ausente": nunca visita, nunca roda a base. Mede: a renda anual mediana (contra o salário de referência de um
 * advogado pleno, em valores de base), o tamanho da carteira, as vendas e quantos atletas saíram por cada motivo.
 *
 *   bash sim.sh scripts/sim/vida54_empresario.ts N=24 ANOS=20 ANO0=2003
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
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { rngDe } from '../../src/motor/rng';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { CASOS_EMP54, ativos54 } from '../../src/motor/v54/empresario/empresario54';
import type { Vida } from '../../src/motor/tipos';

await carregarMundo();
const N = Number(process.env.N ?? 24);
const ANOS = Number(process.env.ANOS ?? 20);
const ANO0 = Number(process.env.ANO0 ?? 2003);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const med = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };

for (const politica of ['presente', 'ausente']) {
  const rendas: number[] = [], carteiras: number[] = [], vendas: number[] = []; const saidas: Record<string, number> = {}; let vidas = 0;
  for (let i = 0; i < N; i++) {
    let v: Vida = adulto(33, { semente: 7700 + i, municipioId: 'sao-paulo-sp' });
    const i0 = v.t - v.eu.tNasc; v.t = ANO0 * 12 + 2; v.eu.tNasc = v.t - i0;
    v.trabalho.experiencia.atleta = 120; v.financas.conta = 80000;
    v = executar(v, P({ o: 'empresario54', acao: 'abrir' })).vida;
    if (!v.emp54) continue;
    vidas++;
    const r = rngDe('sim54e', i);
    let nVendas = 0;
    for (let a = 0; a < ANOS; a++) {
      v = avancarAno(v).vida;
      if (v.morte) break;
      for (let g = 0; v.momento && g < 10; g++) v = executar(v, { tipo: 'decidir', opcaoId: v.momento.opcoes.find(o => !o.bloqueio)?.id ?? v.momento.opcoes[0].id }).vida;
      if (v.trabalho.atual?.ocupacaoId !== 'empresario_atletas' || !v.emp54) break;
      for (const op of [{ acao: 'registrar' }, { acao: 'prova' }]) if (pode(v, { o: 'empresario54', ...op })) v = executar(v, P({ o: 'empresario54', ...op })).vida;
      if (politica === 'presente') {
        if (pode(v, { o: 'empresario54', acao: 'captar' })) v = executar(v, P({ o: 'empresario54', acao: 'captar' })).vida;
        for (const at of ativos54(v.emp54!)) if (at.confianca < 70 && pode(v, { o: 'empresario54', acao: 'cuidar', id: at.id })) v = executar(v, P({ o: 'empresario54', acao: 'cuidar', id: at.id })).vida;
      }
      for (const n of [...v.emp54!.negs]) { if (n.tipo !== 'renovacao') nVendas++; v = executar(v, P({ o: 'empresario54', acao: 'neg', id: n.id, escolha: 'aceitar' })).vida; }
      for (const id of [...v.emp54!.casos]) { const c = CASOS_EMP54.find(y => y.id === id.split('@')[0])!; v = executar(v, P({ o: 'empresario54', acao: 'caso', id, escolha: c.opcoes[r.int(0, c.opcoes.length - 1)].id })).vida; }
    }
    const x = v.emp54!;
    const anos = x.renda.filter(y => y.ano > ANO0);
    rendas.push(anos.reduce((s, y) => s + y.valor, 0) / Math.max(1, anos.length));
    carteiras.push(ativos54(x).length);
    vendas.push(nVendas);
    for (const a of x.carteira) if (a.saiu) saidas[a.saiu.porque] = (saidas[a.saiu.porque] ?? 0) + 1;
  }
  const ref = ocupacao('advogado_pleno').salario * 12;
  console.log(`${politica} (${vidas} vidas, ${ANOS} anos desde ${ANO0}): renda anual mediana ${Math.round(med(rendas))} (referência: advogado pleno ${ref}/ano, ${(med(rendas) / ref).toFixed(2)}×) · min ${Math.round(Math.min(...rendas))} · máx ${Math.round(Math.max(...rendas))} · carteira final mediana ${med(carteiras)} · vendas por vida ${(vendas.reduce((s, x) => s + x, 0) / Math.max(1, vidas)).toFixed(1)}`);
  console.log(`   saídas: ${JSON.stringify(saidas)}`);
}

/**
 * VIDA 50 · auditoria da VARIEDADE: em quantas vidas cada acontecimento aparece (o que "sempre tem"), quantos
 * acontecimentos distintos uma vida vê por fase, e quanto do catálogo nunca aparece.
 *   npx esbuild scripts/sim/variedade50.ts --bundle --platform=node --outfile=<scratch>/v50.cjs && N=4 ATE=40 node <scratch>/v50.cjs
 */
import { criarVida } from '../../src/motor/criacao';
import { avancarAno } from '../../src/motor/ano';
import { executar, disponibilidade } from '../../src/motor/acoes';
import { idade } from '../../src/motor/nucleo';
import { podeTentar } from '../../src/motor/plausibilidade';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { conteudoPorId } from '../../src/motor/conteudo/motor';
import { criarRng } from '../../src/motor/rng';
import type { Vida } from '../../src/motor/tipos';
import { agente } from './agentes';
import { memoriaDasUltimasVidas, vistosDaVida, type Estatisticas } from '../../src/motor/save';

const N = Number(process.env.N ?? 4), ATE = Number(process.env.ATE ?? 40);
const PERFIS = (process.env.PERFIS ?? 'estudioso,trabalhador,esportista,familiar,social,equilibrado,arriscado,aleatorio').split(',');
const fase = (i: number) => i < 6 ? '0-5' : i < 12 ? '6-11' : i < 18 ? '12-17' : i < 30 ? '18-29' : '30+';

async function principal() {
  await carregarMundo();
  const vidasCom = new Map<string, number>(); const vezes = new Map<string, number>();
  const sitVidas = new Map<string, number>();
  const porFase: Record<string, { anos: number; ev: number; dist: number }> = {};
  let vidas = 0;
  // VIDA 52: MEM=1 simula o aparelho — as vidas em sequência, cada uma nascendo com a memória das anteriores.
  const est: Estatisticas = { vidasJogadas: 0, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, historico: [] };
  const variantesVidas = new Map<string, number>();
  for (const perfil of PERFIS) for (let k = 0; k < N; k++) {
    const semente = 500000 + PERFIS.indexOf(perfil) * 1000 + k;
    const memoria = process.env.MEM ? memoriaDasUltimasVidas(est) : [];
    let v: Vida = criarVida({ nome: 'Ana', sobrenome: 'Silva', genero: k % 2 ? 'feminino' : 'masculino', municipioId: ['recife-pe', 'sao-paulo-sp', 'porto-alegre-rs', 'belo-horizonte-mg'][k % 4], semente, ...(memoria.length ? { memoria } : {}) });
    const ag = agente(perfil); const r = criarRng(semente);
    const decidir = () => { for (let j = 0; j < 20 && v.momento && !v.morte; j++) v = executar(v, { tipo: 'decidir', opcaoId: ag.decidir(v, v.momento!, r) }).vida; };
    try {
      while (!v.morte && idade(v) < ATE) {
        for (const a of ag.agir(v, r)) { if (!podeTentar(disponibilidade(v, a))) continue; v = executar(v, a).vida; decidir(); }
        decidir(); v = avancarAno(v).vida; decidir();
      }
    } catch (e) { console.error(perfil, k, (e as Error).message); continue; }
    vidas++;
    est.historico.unshift({ nome: 'x', idade: idade(v), profissao: '', patrimonio: 0, causa: '', ano: 0, vistos: vistosDaVida(v) } as never);
    for (const x of new Set(v.variantes52 ?? [])) variantesVidas.set(x, (variantesVidas.get(x) ?? 0) + 1);
    const vistos = new Set<string>();
    for (const o of v.ocorrencias) { vistos.add(o.id); vezes.set(o.id, (vezes.get(o.id) ?? 0) + 1); const f = (porFase[fase(o.idade)] ??= { anos: 0, ev: 0, dist: 0 }); f.ev++; }
    for (const id of vistos) vidasCom.set(id, (vidasCom.get(id) ?? 0) + 1);
    const sits = new Set(Object.keys((v.caminhos as { situacoes?: Record<string, unknown> }).situacoes ?? {}));
    for (const id of sits) sitVidas.set(id, (sitVidas.get(id) ?? 0) + 1);
    for (const f of ['0-5', '6-11', '12-17', '18-29', '30+']) {
      const lim = { '0-5': [0, 6], '6-11': [6, 12], '12-17': [12, 18], '18-29': [18, 30], '30+': [30, 200] }[f]!;
      const anos = Math.max(0, Math.min(idade(v), lim[1]) - lim[0]);
      const x = (porFase[f] ??= { anos: 0, ev: 0, dist: 0 }); x.anos += anos;
      x.dist += new Set(v.ocorrencias.filter(o => o.idade >= lim[0] && o.idade < lim[1]).map(o => o.id)).size;
    }
  }
  console.log(`vidas: ${vidas} (até ${ATE} anos)`);
  for (const [f, x] of Object.entries(porFase)) console.log(`fase ${f.padEnd(6)} acontecimentos/ano ${(x.ev / Math.max(1, x.anos)).toFixed(2)} · distintos por vida ${(x.dist / vidas).toFixed(1)}`);
  const ord = [...vidasCom.entries()].sort((a, b) => b[1] - a[1]);
  console.log(`ids distintos vistos: ${ord.length}`);
  console.log('OS QUE "SEMPRE TÊM" (% das vidas · tipo · idade típica):');
  for (const [id, n] of ord.slice(0, 45)) console.log(`  ${String(Math.round(n / vidas * 100)).padStart(3)}%  ${id.padEnd(34)} ${conteudoPorId(id)?.tipo ?? '?'}  x${vezes.get(id)}`);
  console.log(`em ≥50% das vidas: ${ord.filter(([, n]) => n / vidas >= 0.5).length}; em ≥80%: ${ord.filter(([, n]) => n / vidas >= 0.8).length}`);
  // VIDA 52: a mesma CENA (o id com a versão do texto, quando ele tem versões): o que o jogador de fato lê igual.
  const comVersao = new Map<string, number>();
  for (const [id, n] of vidasCom) if (![...variantesVidas.keys()].some(x => x.startsWith(id.replace(/^(inf_|ado_|bb_|esc123_)/, '')))) comVersao.set(id, n);
  const cenas = [...comVersao.entries(), ...variantesVidas.entries()].sort((a, b) => b[1] - a[1]);
  console.log(`a mesma cena (id ou id#versão) em ≥80% das vidas: ${cenas.filter(([, n]) => n / vidas >= 0.8).length} · em ≥50%: ${cenas.filter(([, n]) => n / vidas >= 0.5).length}`);
  for (const [id, n] of cenas.slice(0, 12)) console.log(`  ${String(Math.round(n / vidas * 100)).padStart(3)}%  ${id}`);
}
principal();

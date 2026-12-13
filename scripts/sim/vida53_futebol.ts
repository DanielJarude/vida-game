/**
 * VIDA 53 · Fase 2.1 — o futebol mais difícil (simulação de calibração).
 *
 * Vidas do esportista de futebol (estratégia `esportista`, desde a infância) até os 36. Mede, entre quem chegou a
 * profissional: quantos foram convocados para a seleção (alvo 30–35%), os títulos continentais na carreira (mediana 0;
 * os 10% melhores, 1 a 3), os títulos de liga e as quedas.
 *
 *   node scratchpad/bundle.cjs scripts/sim/vida53_futebol.ts out.cjs && VIDAS=40 node out.cjs
 */
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { criarVida } from '../../src/motor/criacao';
import { avancarAno } from '../../src/motor/ano';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { criarRng, type Rng } from '../../src/motor/rng';
import type { Temporada, Vida } from '../../src/motor/tipos';
import { idade } from '../../src/motor/nucleo';
import { podeTentar } from '../../src/motor/plausibilidade';
import { estrategia } from './estrategias';

const VIDAS = Number(process.env.VIDAS ?? 30);
const SEMENTE = Number(process.env.SEMENTE ?? 7000);

function responder(v: Vida, r: Rng, decidir?: ReturnType<typeof estrategia>['decidir']): Vida {
  for (let k = 0; k < 14 && v.momento && !v.morte; k++) {
    const m = v.momento;
    const livres = m.opcoes.filter(o => !o.bloqueio);
    let id = decidir ? decidir(v, m, r) : r.pick(livres.length ? livres : m.opcoes).id;
    if (m.situacaoId === 'esp_doping') id = 'recusar';
    if (!m.opcoes.some(o => o.id === id && !o.bloqueio)) id = (livres[0] ?? m.opcoes[0]).id;
    v = executar(v, { tipo: 'decidir', opcaoId: id }).vida;
  }
  return v;
}

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const quantil = (xs: number[], q: number) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : 0; };

async function main() {
  await carregarMundo();
  const t0 = Date.now();
  const esportista = estrategia('esportista');
  const tenta = (v: Vida, a: Acao) => podeTentar(disponibilidade(v, a));
  let pros = 0, convocados = 0, elite = 0;
  const conts: number[] = [], ligas: number[] = [], quedas: number[] = [], copas: number[] = [], lesoes: number[] = [];
  for (let s = 0; s < VIDAS; s++) {
    const r = criarRng(SEMENTE + s * 31);
    let v = criarVida({ nome: 'Sim', sobrenome: 'Bola', genero: s % 2 ? 'masculino' : 'feminino', municipioId: s % 3 ? 'sao-paulo-sp' : 'recife-pe', semente: SEMENTE + s });
    const temporadas = new Map<number, Temporada>();
    let pro = false, conv = false, lesao = 0;
    while (!v.morte && idade(v) < 36) {
      for (const a of esportista.agir(v, r)) { if (v.morte || v.momento) break; if (tenta(v, a)) { v = executar(v, a).vida; v = responder(v, r, esportista.decidir); } }
      v = avancarAno(v).vida;
      v = responder(v, r, esportista.decidir);
      const e = v.caminhos.esporte;
      if (e?.modalidade === 'futebol' && e.fase === 'profissional') pro = true;
      if (e?.modalidade === 'futebol') { for (const t of e.temporadas ?? []) temporadas.set(t.ano, t); if ((e.selecao?.convocacoes ?? 0) > 0) conv = true; lesao = Math.max(lesao, e.lesoes ?? 0); }
    }
    if (!pro) continue;
    pros++;
    if (conv) convocados++;
    const ts = [...temporadas.values()];
    if (ts.some(t => t.nivel === 4)) elite++;
    conts.push(ts.reduce((n, t) => n + (t.copas ?? []).filter(c => c.id.startsWith('cont:') && c.fase === 'campeão').length, 0));
    copas.push(ts.reduce((n, t) => n + (t.copas ?? []).filter(c => c.id.startsWith('copa:') && c.fase === 'campeão').length, 0));
    ligas.push(ts.filter(t => t.colocacao === 1).length);
    quedas.push(ts.filter((t, k) => k > 0 && t.nivel < ts[k - 1].nivel && t.clube === ts[k - 1].clube).length);
    lesoes.push(lesao);
  }
  console.log(JSON.stringify({
    segundos: Math.round((Date.now() - t0) / 1000),
    vidas: VIDAS,
    profissionais: pros,
    convocados_pct: pct(convocados, pros),
    jogaram_elite_pct: pct(elite, pros),
    continental: { mediana: quantil(conts, 0.5), p90: quantil(conts, 0.9), max: Math.max(0, ...conts), algum_pct: pct(conts.filter(x => x > 0).length, pros) },
    copa_nacional: { mediana: quantil(copas, 0.5), p90: quantil(copas, 0.9) },
    titulos_liga: { mediana: quantil(ligas, 0.5), p90: quantil(ligas, 0.9) },
    quedas_com_o_clube: { total: quedas.reduce((a, b) => a + b, 0) },
    lesoes_na_carreira: { mediana: quantil(lesoes, 0.5), p90: quantil(lesoes, 0.9) },
  }, null, 1));
}

main();

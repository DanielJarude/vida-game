/**
 * VIDA 53 · Fase 3 — o negócio próprio do dono bom e presente, nos 15 ramos (simulação de calibração).
 *
 * Cada vida abre o negócio com estrada no ramo (um ano além do exigido), o ofício acima do mínimo e capital no bolso;
 * toca em tempo integral; contrata quando a casa enche e há caixa; no aperto, insiste uma vez e fecha na segunda.
 * Mede, por ramo: aberto depois de 5 anos (alvo 60–70%), a retirada do dono contra o salário de referência do ofício,
 * a clientela no fim e o múltiplo (o que o dono tirou + o valor da parte dele no fim) ÷ o capital (alvo: mediana > 1,3).
 *
 *   node scratchpad/bundle.cjs scripts/sim/vida53_negocios.ts out.cjs && N=16 node out.cjs
 */
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { avancarAno } from '../../src/motor/ano';
import { executar } from '../../src/motor/acoes';
import { abrirNegocio, contratarFuncionario, tetoDoMovimento, valorDoNegocio } from '../../src/motor/sistemas/negocio';
import { NEGOCIOS } from '../../src/motor/dados/negocios';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { salarioLocal } from '../../src/motor/sistemas/renda';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 16);
const ANOS = Number(process.env.ANOS ?? 5);
const SO = process.env.TIPO;

function responder(v: Vida, insistiu: { x: boolean }): Vida {
  for (let guard = 0; v.momento && guard < 8; guard++) {
    const m = v.momento as unknown as { conteudoId?: string; id?: string; decisao?: { id: string; opcoes?: { id: string; bloqueio?: unknown }[] }; opcoes?: { id: string; bloqueio?: unknown }[] };
    const id = m.conteudoId ?? m.decisao?.id ?? m.id ?? '';
    const ops = (m.decisao?.opcoes ?? m.opcoes ?? []).filter(o => !o.bloqueio).map(o => o.id);
    let op = ops[0];
    if (/neg_aperto/.test(id)) { op = !insistiu.x && ops.includes('insistir') ? 'insistir' : ops.includes('fechar') ? 'fechar' : ops[0]; insistiu.x = true; }
    if (!op) { v = transacao(v, x => { x.momento = null; }).vida; break; }
    v = executar(v, { tipo: 'decidir', opcaoId: op }).vida;
  }
  return v;
}

const mediana = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : 0; };

async function main() {
  await carregarMundo();
  const t0 = Date.now();
  let totalAbertos = 0, total = 0;
  const multiplos: number[] = [];
  for (const t of NEGOCIOS.filter(x => !SO || x.id === SO)) {
    let abertos = 0;
    const ret: number[] = [], cli: number[] = [], mult: number[] = [];
    for (let k = 0; k < N; k++) {
      let v: Vida = adulto(32, { semente: 5300 + k * 7, municipioId: k % 3 === 2 ? 'recife-pe' : 'sao-paulo-sp' });
      v = transacao(v, x => {
        x.momento = null;
        x.financas.conta = Math.round(t.capital * 1.6);
        for (const tr of t.trilhas) x.trabalho.experiencia[tr] = t.meses + 12;
        if (t.dominio) {
          const fr = x.caminhos.frentes as Record<string, { habilidade: number; interesse: number; meses: number; tInicio: number; tUltimo: number; retomadas: number; auge: number }>;
          const h = (t.habilidade ?? 55) + 8;
          fr[t.dominio] = { habilidade: h, interesse: 70, meses: 60, tInicio: x.t - 60, tUltimo: x.t, retomadas: 0, auge: h };
        }
        abrirNegocio(x, criarRng(k + 1), t.id);
      }).vida;
      const capital = v.caminhos.negocio!.capital;
      const ref = salarioLocal(ocupacao(t.ocupacaoId), v.moradia.municipioId);
      const insistiu = { x: false };
      let tirou = 0;
      let vivo = true;
      for (let a = 0; a < ANOS && !v.morte; a++) {
        v = responder(v, insistiu);
        // O dono presente: a casa enche e há caixa, contrata alguém experiente.
        v = transacao(v, (x, r) => {
          const n = x.caminhos.negocio;
          if (n && n.estado !== 'fechado' && (n.equipe?.length ?? 0) < 1 && n.clientela >= tetoDoMovimento(n, x) - 6 && (n.caixa ?? 0) + x.financas.conta > ref * 8) contratarFuncionario(x, r, 'experiente');
        }).vida;
        v = avancarAno(v).vida;
        v = responder(v, insistiu);
        const n = v.caminhos.negocio;
        if (!n || n.estado === 'fechado') { vivo = false; break; }
        tirou += n.retiradaAno ?? 0;
        ret.push((n.retiradaAno ?? 0) / 12 / ref);
      }
      const n = v.caminhos.negocio;
      if (vivo && n && n.estado !== 'fechado') { abertos++; cli.push(n.clientela); }
      const fim = vivo && n && n.estado !== 'fechado' ? valorDoNegocio(v, n) : 0;
      mult.push((tirou + fim) / capital);
    }
    totalAbertos += abertos; total += N;
    multiplos.push(...mult);
    console.log(`${t.id.padEnd(24)} aberto em ${ANOS}a ${String(abertos).padStart(2)}/${N} · retirada/ref ${mediana(ret).toFixed(2)} · clientela ${Math.round(mediana(cli))} · múltiplo ${mediana(mult).toFixed(2)}`);
  }
  console.log(`TOTAL aberto em ${ANOS}a ${Math.round((totalAbertos / total) * 100)}% · múltiplo mediano ${mediana(multiplos).toFixed(2)} · ${Math.round((Date.now() - t0) / 1000)}s`);
}

main();
